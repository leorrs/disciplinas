/* ============================================================
   Chrono Prognóstico — luz.js

   A CAMADA DE ACABAMENTO do mapa: uma passada de luz por cima do quadro
   já desenhado (tiles, objetos, marcadores e gente). Não redesenha nada,
   não sabe o que tem embaixo, e é a última coisa a rodar no quadro.

   Por que ela existe: os tiles e o corpo.js já trazem rampa de valores e
   sombra própria, mas cada um enxerga só a si. Faltava a luz da CENA, que
   é o que dá profundidade e clima: uma poça quente onde o perito está e
   um recuo frio nas bordas. É o mesmo princípio da direção de arte do
   Apolândia: sombra puxando para o azul-violeta, luz puxando para o
   dourado, e a mesma dupla de cores em toda a arte para as peças
   parecerem do mesmo jogo.

   Custo: três preenchimentos por quadro, dois deles gradiente. Não há
   leitura de pixel, não há filtro, não há sombra de canvas (`shadowBlur`
   custa caro e some no WebView antigo). O grão é uma textura de 64×64
   feita uma vez e repetida, que é o que tira o "chapado" de área grande
   sem custo por quadro.

   Zero arquivo de imagem, como o resto do jogo: tudo sai de gradiente e
   de fillRect, para o jogo continuar abrindo por file:// sem sujar o
   contexto do canvas.
   ============================================================ */
(function (w) {
  "use strict";

  /* ---------- paleta mestra ----------
     Uma dupla só para o jogo inteiro: sombra fria e luz quente. Os valores
     são os mesmos do fundo do pack (#111418 puxado para o azul) e do
     dourado do HUD (#f0c46c), para o mapa não brigar com a moldura. */
  var FRIO = "26,32,58";        // azul-violeta da sombra
  var QUENTE = "240,206,124";   // dourado da luz

  var grao = null;              // textura de ruído, feita uma vez
  var FATOR_PINTADA = 0.5;      // força da passada em sala pintada

  /* ---------- grão ----------
     Ruído fino, monocromático e simétrico (metade claro, metade escuro),
     para não mudar o brilho médio da cena. Serve para quebrar o degradê em
     banda e dar textura a parede e piso grandes. */
  function textura(d) {
    if (grao) return grao;
    var cv = d.createElement("canvas");
    cv.width = 64; cv.height = 64;
    var c = cv.getContext("2d");
    var img = c.createImageData(64, 64), px = img.data, i, v;
    /* gerador determinístico: o mesmo grão em toda máquina e em todo
       recarregamento, senão a textura "ferve" entre sessões */
    var s = 1234567;
    for (i = 0; i < px.length; i += 4) {
      s = (s * 1103515245 + 12345) & 0x7fffffff;
      v = (s >> 16) & 255;
      px[i] = px[i + 1] = px[i + 2] = v < 128 ? 0 : 255;
      px[i + 3] = v < 96 || v > 160 ? 26 : 0;    // só os extremos marcam
    }
    c.putImageData(img, 0, 0);
    grao = cv;
    return grao;
  }

  /* ---------- a passada ----------
     op = {x, y}      onde está o foco da luz, em pixels de tela (o perito)
          {forca}     0 a 1, quanto a borda escurece (padrão 1)
          {quente}    0 a 1, quanto a poça de luz esquenta (padrão 1)
          {grao}      false desliga a textura
          {raio}      raio da poça, em px (padrão 210) */
  function rgba(cor, a) { return "rgba(" + cor + "," + (Math.round(a * 1000) / 1000) + ")"; }

  function atmosfera(ctx, op) {
    op = op || {};
    var W = w.JOGO ? w.JOGO.W : ctx.canvas.width;
    var H = w.JOGO ? w.JOGO.H : ctx.canvas.height;
    var fx = op.x === undefined ? W / 2 : op.x;
    var fy = op.y === undefined ? H / 2 : op.y;
    var forca = op.forca === undefined ? 1 : op.forca;
    var quente = op.quente === undefined ? 1 : op.quente;
    /* sala pintada: a luz fixa já está na pintura; a passada só acompanha o
       perito, mais fraca e sem grão (a pintura tem textura própria) */
    if (op.pintada) { forca *= FATOR_PINTADA; quente *= FATOR_PINTADA; }
    var raio = op.raio || 190;
    var g;

    ctx.save();
    /* A passada vale só onde há cena. Sem este recorte a luz e o grão caem
       também na tarja preta que sobra quando o mapa é menor que a tela, e
       o quadro fica com um halo boiando no vazio. */
    if (op.rect) {
      ctx.beginPath();
      ctx.rect(op.rect.x, op.rect.y, op.rect.w, op.rect.h);
      ctx.clip();
    }

    /* 1. poça quente em volta do perito: presença de luz, não holofote */
    if (quente > 0) {
      g = ctx.createRadialGradient(fx, fy - 10, 6, fx, fy - 10, raio);
      g.addColorStop(0, rgba(QUENTE, 0.10 * quente));
      g.addColorStop(0.45, rgba(QUENTE, 0.045 * quente));
      g.addColorStop(1, rgba(QUENTE, 0));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }

    /* 2. recuo frio: a vinheta nasce no foco, então a sala escurece na
          direção contrária à do perito, e não sempre nas bordas da tela */
    if (forca > 0) {
      var maior = Math.sqrt(W * W + H * H);
      g = ctx.createRadialGradient(fx, fy, maior * 0.16, fx, fy, maior * 0.60);
      g.addColorStop(0, rgba(FRIO, 0));
      g.addColorStop(0.55, rgba(FRIO, 0.16 * forca));
      g.addColorStop(1, rgba(FRIO, 0.40 * forca));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }

    /* 3. grão, por último, para pegar também os gradientes acima */
    if (op.grao !== false && !op.pintada && w.document) {
      var p = ctx.createPattern(textura(w.document), "repeat");
      if (p) {
        /* O grão é desenhado em PIXEL DE TELA, não em pixel lógico: com a
           ESCALA acompanhando a tela, um grão em coordenada lógica viraria
           quadradinhos de 2×2 ou 3×3, e grão grosso lê como sujeira. Encolher
           o espaço do padrão por 1/k faz cada ponto valer um pixel real. */
        var k = (w.JOGO && w.JOGO.ESCALA) || 1;
        ctx.save();
        ctx.scale(1 / k, 1 / k);
        ctx.globalAlpha = 0.35;
        ctx.fillStyle = p;
        ctx.fillRect(0, 0, W * k, H * k);
        ctx.restore();
      }
    }

    ctx.restore();
  }

  /* ---------- sombra de contato solta ----------
     O corpo.js já põe a dele em quem anda. Esta é para objeto ou marcador
     que precise assentar no chão sem ter desenho próprio de sombra. */
  function sombraContato(ctx, x, y, rx, ry, alfa) {
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0," + (alfa === undefined ? 0.28 : alfa) + ")";
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry === undefined ? rx * 0.3 : ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  w.Luz = {
    FRIO: FRIO,
    QUENTE: QUENTE,
    FATOR_PINTADA: FATOR_PINTADA,
    atmosfera: atmosfera,
    sombraContato: sombraContato
  };
})(window);
