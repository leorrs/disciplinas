/* ============================================================
   UAI-FI — luz.js

   A CAMADA DE ACABAMENTO do mapa: uma passada de luz por cima do quadro
   já desenhado (tiles, móveis, marcadores e gente). Não redesenha nada,
   não sabe o que tem embaixo, e é a última coisa a rodar no quadro.

   Por que ela existe: os tiles e o corpo.js já trazem rampa de valores e
   sombra própria, mas cada um enxerga só a si. Faltava a luz da CENA, que
   é o que dá profundidade e clima: uma poça quente onde o gestor está e
   um recuo frio nas bordas. É o mesmo princípio da direção de arte do
   Apolândia: sombra puxando para o azul-violeta, luz puxando para o
   dourado, e a mesma dupla de cores em toda a arte para as peças
   parecerem do mesmo jogo. Portado do pack de Análise de Falhas, onde
   nasceu em 05/09/2026.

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
     Uma dupla só para o jogo inteiro: sombra fria e luz quente. A luz é o
     bronze claro do HUD (#e8b87b), para o mapa não brigar com a moldura; a
     sombra é azul-violeta, que é o que faz o bronze parecer quente. */
  var FRIO = "26,32,58";        // azul-violeta da sombra
  var QUENTE = "232,184,123";   // bronze da luz

  var grao = null;              // textura de ruído, feita uma vez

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
     op = {x, y}      onde está o foco da luz, em pixels de tela (o gestor)
          {forca}     0 a 1, quanto a borda escurece (padrão 1)
          {quente}    0 a 1, quanto a poça de luz esquenta (padrão 1)
          {grao}      false desliga a textura
          {raio}      raio da poça, em px (padrão 190)
          {rect}      retângulo da cena, para a luz não cair na tarja */
  function rgba(cor, a) { return "rgba(" + cor + "," + (Math.round(a * 1000) / 1000) + ")"; }

  function atmosfera(ctx, op) {
    op = op || {};
    var W = w.JOGO ? w.JOGO.W : ctx.canvas.width;
    var H = w.JOGO ? w.JOGO.H : ctx.canvas.height;
    var fx = op.x === undefined ? W / 2 : op.x;
    var fy = op.y === undefined ? H / 2 : op.y;
    var forca = op.forca === undefined ? 1 : op.forca;
    var quente = op.quente === undefined ? 1 : op.quente;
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

    /* 1. poça quente em volta do gestor: presença de luz, não holofote */
    if (quente > 0) {
      g = ctx.createRadialGradient(fx, fy - 10, 6, fx, fy - 10, raio);
      g.addColorStop(0, rgba(QUENTE, 0.10 * quente));
      g.addColorStop(0.45, rgba(QUENTE, 0.045 * quente));
      g.addColorStop(1, rgba(QUENTE, 0));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }

    /* 2. recuo frio: a vinheta nasce no foco, então o setor escurece na
          direção contrária à do gestor, e não sempre nas bordas da tela */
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
    if (op.grao !== false && w.document) {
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

  /* ---------- moldura ----------
     Mapa mais estreito (ou mais baixo) que a tela deixava uma tarja preta em volta. Ela vira um desfoque escuro da
     própria sala: uma cópia minúscula do quadro, refeita a cada segundo e ampliada. rect = onde o mapa está. */
  var mini = null, miniT = -9, miniChave = "";
  function moldura(ctx, rect, t, chave) {
    var W = w.JOGO.W, H = w.JOGO.H, k = ctx.canvas.width / W;
    var x0 = Math.max(0, rect.x), y0 = Math.max(0, rect.y), x1 = Math.min(W, rect.x + rect.w), y1 = Math.min(H, rect.y + rect.h);
    if ((x0 < 2 && y0 < 2 && x1 > W - 2 && y1 > H - 2) || x1 <= x0 || y1 <= y0) return;
    if (!mini) { mini = w.document.createElement("canvas"); mini.width = 40; mini.height = 22; }
    if (chave !== miniChave || Math.abs(t - miniT) > 1) {
      var m = mini.getContext("2d");
      m.imageSmoothingEnabled = true; m.imageSmoothingQuality = "high";
      m.drawImage(ctx.canvas, x0 * k, y0 * k, (x1 - x0) * k, (y1 - y0) * k, 0, 0, 40, 22);
      miniT = t; miniChave = chave;
    }
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip("evenodd");
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
    ctx.drawImage(mini, 1, 1, 38, 20, 0, 0, W, H);
    ctx.fillStyle = "rgba(12,11,10,.66)"; ctx.fillRect(0, 0, W, H);
    ctx.restore();
    ctx.save();
    ctx.lineWidth = 6; ctx.strokeStyle = "rgba(8,7,6,.75)"; ctx.strokeRect(x0 - 3, y0 - 3, x1 - x0 + 6, y1 - y0 + 6);
    ctx.lineWidth = 2; ctx.strokeStyle = "#8c6230"; ctx.strokeRect(x0 - 1, y0 - 1, x1 - x0 + 2, y1 - y0 + 2);
    ctx.restore();
  }

  w.Luz = {
    moldura: moldura,
    FRIO: FRIO,
    QUENTE: QUENTE,
    atmosfera: atmosfera,
    sombraContato: sombraContato
  };
})(window);
