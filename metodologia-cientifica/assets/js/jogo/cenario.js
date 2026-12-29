/* ============================================================
   Chrono Método — cenario.js

   PORTADO do pack de Gestão da Produção (UAI-FI), como o corpo.js. Lá
   nasceram o motor de rampas, o dither e, sobretudo, os OBJETOS
   MULTI-TILE: uma máquina é um desenho inteiro de 3×2 tiles, não o mesmo
   tile de 32 px repetido num bloco, que é o que fazia o cenário parecer
   papel de parede. Melhoria daqui deve voltar para lá.

   Os tiles do mundo do Análise de Falhas (ponte, casco, ferrugem, água,
   grama, guindaste…) foram trazidos do antigo sprites.js e vivem no mesmo
   switch, com o mesmo contrato: 32×32, 4 variantes por posição e 4 fases
   de animação.
   ============================================================
   Arte de cenário em pixel art procedural: os tiles que ladrilham
   (chão, parede, superfícies) e os OBJETOS multi-tile, cada um um
   desenho inteiro em vez do mesmo tile de 32 px repetido num bloco.
   Regras visuais, as mesmas dos personagens: luz principal no alto à
   esquerda, preenchimento suave à direita, sem sombra projetada;
   contorno escuro (#221710) só nos objetos, nunca no chão; rampas de
   3 a 4 valores com dither xadrez na transição; variação por v para o
   piso não repetir, sempre discreta.
   Zero arquivo de imagem: tudo sai de fillRect, e é isso que mantém o
   jogo rodando por file:// sem sujar o contexto do canvas.

   ESCALA (08/09/2026). O desenho continua descrito em 32 px, mas o tile e o
   objeto são CUNHADOS em 32×K pixels reais, com K igual à ESCALA do jogo
   (1 a 4, seguindo a tela). Os ajudantes de pixel (P, xadrez, volume,
   elipse, traço, cabo, faixas, dither, rebite) olham para K: em 1 pintam
   o pixel art de sempre; acima de 1 o xadrez vira meia transparência, a
   banda vira degradê, a curva ganha antisserrilhado e o contorno da
   silhueta ganha K pixels de espessura. É o que faz a mesma arte render
   nítida num projetor Full HD sem uma linha de desenho nova. A bancada
   _preview_arte.html mostra cada peça nos dois modos, lado a lado.
   ============================================================ */
(function (w) {
  "use strict";

  var T = 32;
  var PAD = 5;                    // folga do objeto para o contorno e a sombra
  /* K é a escala em que o tile ou o objeto está sendo cunhado AGORA (1 a 4,
     ver ESCALA no nucleo.js). O contexto já vem multiplicado por K, então
     todo desenho continua falando em coordenadas de 32 px; o que muda é COMO
     os ajudantes pintam: acima de 1, o meio-tom xadrez vira meia
     transparência, as bandas viram degradê, a elipse e o traço ganham
     antisserrilhado. É o que faz o mesmo desenho render bem em 32, 64, 96 ou
     128 pixels sem uma linha de arte nova. */
  var K = 1;

  /* ---------- rampas de 5 valores: [luz, claro, médio, escuro, base] ----------
     A luz vem do alto à esquerda, então o índice 0 é a aresta iluminada e o
     índice 4 é a base, onde o volume encosta no chão. */
  var R = {
    maquina:  ["#dcdfe2", "#c2c7cc", "#a7adb3", "#8a9097", "#6c727a"],
    inox:     ["#e6eaee", "#ccd2d8", "#b0b7bf", "#939aa2", "#757c85"],
    aco:      ["#aab1b8", "#909aa2", "#777f87", "#606870", "#4a5158"],
    grafite:  ["#5c636b", "#4c525a", "#3e444b", "#32373d", "#262a2f"],
    escuro:   ["#3c424a", "#31363d", "#282d33", "#20242a", "#191c21"],
    madeira:  ["#c99e69", "#ab8150", "#8c663b", "#6d4e2b", "#50381e"],
    papelao:  ["#dcb489", "#c2966c", "#a57c54", "#856340", "#644a2f"],
    bronze:   ["#f2d3a8", "#e8b87b", "#c98f4f", "#9c6c39", "#6d4a26"],
    verdeesd: ["#5da07c", "#468064", "#356249", "#284a38", "#1c3528"],
    papel:    ["#f8f2e4", "#efe6d3", "#ddd2ba", "#c2b69b", "#9d9179"],
    laminado: ["#ece0c6", "#dccbab", "#c4b391", "#a69476", "#82735a"],
    plastico: ["#8fbcd8", "#6e9db9", "#547f9a", "#41667d", "#314f62"]
  };

  /* ---------- utilitários de pixel ---------- */
  function P(c, cor, x, y, larg, alt) {
    c.fillStyle = cor;
    c.fillRect(x | 0, y | 0, (larg === undefined ? 1 : larg) | 0,
               (alt === undefined ? 1 : alt) | 0);
  }
  /* meio-tom xadrez: a transição entre dois valores da rampa */
  function xadrez(c, cor, x, y, larg, alt, par) {
    if (K > 1) {
      /* em alta resolução o xadrez de 1 px viraria uma grade de K px, que é
         o que lê como tela de arame: vale a mistura de 50%, que é o que o
         xadrez queria dizer desde o começo */
      c.save(); c.globalAlpha *= 0.5;
      P(c, cor, x, y, larg, alt);
      c.restore();
      return;
    }
    c.fillStyle = cor;
    for (var yy = y; yy < y + alt; yy++)
      for (var xx = x + ((yy + (par || 0)) & 1); xx < x + larg; xx += 2)
        c.fillRect(xx, yy, 1, 1);
  }
  /* ruído determinístico, 0..1; a semente muda com a variante, senão o mesmo
     salpicado aparece em todo tile e o chão fica com cara de carimbo */
  function ru(x, y, s) {
    var n = (x * 374761393 + y * 668265263 + (s || 0) * 2246822519) | 0;
    n = (n ^ (n >> 13)) | 0;
    n = (n * 1274126177) | 0;
    return ((n ^ (n >> 16)) >>> 0) / 4294967296;
  }
  /* volume padrão: 4 bandas da rampa, dither nas transições, aresta clara
     em cima e à esquerda, base e lado direito escurecidos */
  function volume(c, x, y, larg, alt, r) {
    var b = [0, Math.max(1, Math.round(alt * 0.30)), Math.max(2, Math.round(alt * 0.58)),
             Math.max(3, Math.round(alt * 0.82)), alt];
    var i;
    if (K > 1) {
      /* as quatro bandas viram um degradê pelos mesmos quatro valores: o
         meio-tom existia para amarrar bandas em 32 px, e ampliado ele vira
         grade; o degradê é o que a rampa sempre quis ser */
      var g = c.createLinearGradient(0, y, 0, y + alt);
      for (i = 0; i < 4; i++) g.addColorStop(Math.min(1, (b[i] + b[i + 1]) / (2 * alt)), r[i + 1]);
      c.fillStyle = g; c.fillRect(x, y, larg, alt);
    } else {
      for (i = 0; i < 4; i++) P(c, r[i + 1], x, y + b[i], larg, b[i + 1] - b[i]);
      for (i = 1; i < 4; i++)
        if (b[i] - 2 > b[i - 1]) xadrez(c, r[i + 1], x, y + b[i] - 2, larg, 2, i);
    }
    P(c, r[0], x, y, larg, 1);
    P(c, r[0], x, y, 1, alt);
    P(c, r[4], x, y + alt - 1, larg, 1);
    P(c, r[4], x + larg - 1, y, 1, alt);
  }
  /* elipse cheia por varredura de linha: sem antisserrilhado, porque o
     contorno automático depende de alfa 0 ou 255 para achar a silhueta */
  function elipse(c, cor, cx, cy, rx, ry) {
    c.fillStyle = cor;
    if (K > 1) {
      /* com pixel de sobra a elipse pode ter antisserrilhado: o contorno
         automático trata qualquer alfa acima de zero como silhueta */
      c.beginPath();
      c.ellipse(cx, cy, Math.max(0.05, rx), Math.max(0.05, ry), 0, 0, Math.PI * 2);
      c.fill();
      return;
    }
    for (var y = -ry; y <= ry; y++) {
      var k = 1 - (y * y) / (ry * ry);
      if (k <= 0) continue;
      var hw = Math.round(rx * Math.sqrt(k));
      if (hw < 1) continue;
      c.fillRect(Math.round(cx - hw), Math.round(cy + y), hw * 2, 1);
    }
  }
  /* elipse em meio-tom: amarra dois valores da rampa sem degrau duro */
  function elipseXadrez(c, cor, cx, cy, rx, ry, par) {
    if (K > 1) {
      c.save(); c.globalAlpha *= 0.5;
      elipse(c, cor, cx, cy, rx, ry);
      c.restore();
      return;
    }
    c.fillStyle = cor;
    for (var y = -ry; y <= ry; y++) {
      var k = 1 - (y * y) / (ry * ry);
      if (k <= 0) continue;
      var hw = Math.round(rx * Math.sqrt(k)), y0 = Math.round(cy + y);
      for (var x = Math.round(cx - hw) + ((y0 + (par || 0)) & 1); x < cx + hw; x += 2)
        c.fillRect(x, y0, 1, 1);
    }
  }
  /* garrancho ilegível: sobe e desce sem nunca formar letra */
  function rabisco(c, cor, x, y, larg, semente) {
    var yy = y, i;
    for (i = 0; i < larg; i++) {
      var d = ru(i, semente, semente + 7);
      if (d > 0.72 && yy > y - 2) yy--;
      else if (d < 0.28 && yy < y + 2) yy++;
      P(c, cor, x + i, yy, 1, 1);
      if (d > 0.9) P(c, cor, x + i, yy + 1, 1, 1);
    }
  }
  /* números ilegíveis: sete segmentos ligados a esmo. De longe lê "tem número
     aqui", de perto não fecha nenhum dígito, que é exatamente o que se quer */
  var SEG = [[0, 0, 3, 1], [2, 0, 1, 3], [2, 2, 1, 3], [0, 4, 3, 1],
             [0, 2, 1, 3], [0, 0, 1, 3], [0, 2, 3, 1]];
  function numeros(c, cor, x, y, quantos, s) {
    for (var d = 0; d < quantos; d++) {
      var liga = [], n = 0, i;
      for (i = 0; i < 7; i++) { liga[i] = ru(d + x, i + y, s) > 0.44; if (liga[i]) n++; }
      if (n < 3) { liga[0] = true; liga[3] = true; liga[6] = true; }
      for (i = 0; i < 7; i++)
        if (liga[i]) P(c, cor, x + d * 4 + SEG[i][0], y + SEG[i][1], SEG[i][2], SEG[i][3]);
    }
  }
  /* linha reta grossa entre dois pontos, para haste e perna de tripé */
  function traco(c, cor, x0, y0, x1, y1, esp) {
    if (K > 1) {
      var e2 = (esp || 1) / 2;
      c.save();
      c.strokeStyle = cor; c.lineWidth = esp || 1; c.lineCap = "round";
      c.beginPath(); c.moveTo(x0 + e2, y0 + e2); c.lineTo(x1 + e2, y1 + e2); c.stroke();
      c.restore();
      return;
    }
    var dx = x1 - x0, dy = y1 - y0;
    var n = Math.max(Math.abs(dx), Math.abs(dy));
    for (var i = 0; i <= n; i++)
      P(c, cor, Math.round(x0 + dx * i / n), Math.round(y0 + dy * i / n),
        esp || 1, esp || 1);
  }
  /* cabo com barriga: uma curva simples entre dois pontos */
  function cabo(c, cor, luz, x0, y0, x1, y1, barriga) {
    var n = Math.abs(x1 - x0) + Math.abs(y1 - y0), i, u, x, y;
    if (K > 1) {
      c.save();
      c.lineCap = "round"; c.lineJoin = "round";
      c.beginPath();
      for (i = 0; i <= n; i++) {
        u = i / n;
        x = x0 + (x1 - x0) * u + 1;
        y = y0 + (y1 - y0) * u + Math.sin(u * Math.PI) * barriga + 1;
        if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.strokeStyle = cor; c.lineWidth = 2; c.stroke();
      if (luz) { c.translate(-0.5, -0.5); c.strokeStyle = luz; c.lineWidth = 0.8; c.stroke(); }
      c.restore();
      return;
    }
    for (i = 0; i <= n; i++) {
      u = i / n;
      x = x0 + (x1 - x0) * u;
      y = y0 + (y1 - y0) * u + Math.sin(u * Math.PI) * barriga;
      P(c, cor, Math.round(x), Math.round(y), 2, 2);
      if (luz) P(c, luz, Math.round(x), Math.round(y), 1, 1);
    }
  }

  /* ---------- contorno automático da silhueta ----------
     Todo pixel transparente encostado num opaco vira tinta escura #221710.
     É o mesmo truque do sprites.js, e é ele que descola o objeto do chão. */
  function contornar(cv, k) {
    /* Em vez de varrer pixel a pixel, a silhueta é carimbada em tinta escura
       e desenhada POR BAIXO do objeto, deslocada em oito direções por k
       pixels reais: é o mesmo traço de 1 px lógico em qualquer escala, sai
       antisserrilhado onde a borda é curva, e custa oito drawImage em vez de
       um laço sobre 300 mil pixels. */
    k = k || 1;
    var c = cv.getContext("2d");
    var tmp = w.document.createElement("canvas");
    tmp.width = cv.width; tmp.height = cv.height;
    var t2 = tmp.getContext("2d");
    t2.drawImage(cv, 0, 0);
    t2.globalCompositeOperation = "source-in";
    t2.fillStyle = "#221710";
    t2.fillRect(0, 0, tmp.width, tmp.height);
    c.save();
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalCompositeOperation = "destination-over";
    var passos = [[k, 0], [-k, 0], [0, k], [0, -k], [k, k], [-k, k], [k, -k], [-k, -k]];
    for (var i = 0; i < passos.length; i++) c.drawImage(tmp, passos[i][0], passos[i][1]);
    c.restore();
  }
  /* sombra de contato elíptica, em três degraus, POR BAIXO de tudo */
  function sombraContato(cv, cx, cy, rx, ry, k) {
    k = k || 1;
    var tmp = w.document.createElement("canvas");
    tmp.width = cv.width; tmp.height = cv.height;
    var t2 = tmp.getContext("2d");
    t2.scale(k, k);
    var KA = K; K = k;                   // acima de 1 as elipses saem antisserrilhadas
    elipse(t2, "rgba(10,7,4,.13)", cx, cy, rx, ry);
    elipse(t2, "rgba(10,7,4,.16)", cx, cy, rx * 0.78, ry * 0.78);
    elipse(t2, "rgba(10,7,4,.22)", cx, cy, rx * 0.5, ry * 0.52);
    K = KA;
    var c = cv.getContext("2d");
    c.save();
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalCompositeOperation = "destination-over";
    c.drawImage(tmp, 0, 0);
    c.restore();
  }

  /* ============================================================
     TILES que ladrilham
     A borda direita continua na esquerda e a de baixo no topo: nada de
     gradiente vertical no chão (vira listra a cada 32 px) e nada de linha
     de junta desenhada só de um lado.
     ============================================================ */
  function tileCarpete(c, v) {
    var x, y, n, s = 3 + v * 57;
    P(c, "#38322a", 0, 0, 32, 32);
    for (y = 0; y < 32; y++)
      for (x = 0; x < 32; x++) {
        n = ru(x, y, s);
        if (n > 0.88) P(c, "#4a4237", x, y, 1, 1);
        else if (n > 0.68) P(c, "#403830", x, y, 1, 1);
        else if (n < 0.10) P(c, "#2c2721", x, y, 1, 1);
        else if (n < 0.28) P(c, "#322d25", x, y, 1, 1);
      }
    /* laçada do tecido: pares curtos de orientação alternada, sem ritmo de 32 */
    for (y = 1; y < 32; y += 2)
      for (x = (y & 2) ? 0 : 2; x < 32; x += 4)
        if (ru(x, y, s + 11) > 0.42) P(c, "#443c32", x, y, 2, 1);
    if (v === 1) {                                        // fiapo claro
      P(c, "#4f473b", 9, 11, 4, 1); P(c, "#4f473b", 12, 12, 3, 1);
      P(c, "#4f473b", 20, 22, 3, 1);
    }
    if (v === 2)                                          // marca de passagem
      for (y = 10; y < 22; y++)
        for (x = 6; x < 26; x++)
          if (ru(x, y, 5) > 0.5) P(c, "#332d26", x, y, 1, 1);
    if (v === 3)                                          // mancha antiga
      for (y = 17; y < 25; y++)
        for (x = 15; x < 26; x++)
          if (ru(x, y, 19) > 0.6) P(c, "#352c22", x, y, 1, 1);
  }

  function tilePisoEpoxi(c, v) {
    var x, y, n, s = 23 + v * 131;
    P(c, "#363a39", 0, 0, 32, 32);
    for (y = 0; y < 32; y++)                              // flocos do epóxi
      for (x = 0; x < 32; x++) {
        n = ru(x, y, s);
        if (n > 0.962) P(c, "#454a47", x, y, 1, 1);
        else if (n > 0.84) P(c, "#3d4240", x, y, 1, 1);
        else if (n < 0.10) P(c, "#2e3231", x, y, 1, 1);
        else if (n < 0.26) P(c, "#323636", x, y, 1, 1);
      }
    if (v === 1) { P(c, "#2b302f", 6, 21, 13, 1); P(c, "#414644", 6, 22, 11, 1); }
    if (v === 2)                                          // mancha de óleo
      for (y = 8; y < 17; y++)
        for (x = 17; x < 28; x++)
          if (ru(x, y, 41) > 0.6) P(c, "#2f3233", x, y, 1, 1);
    if (v === 3) {                                        // sujeira de roda
      for (x = 5; x < 24; x++)
        if (ru(x, 3, 53) > 0.45) P(c, "#303436", x, 6 + (x & 1), 1, 1);
      P(c, "#2c3032", 11, 25, 5, 1);
    }
  }

  function tileParede(c, v) {
    /* bloco de concreto pintado, 16×8, fiada alternada: os limites caem em
       0/16/32 e em -8/8/24/40, os dois múltiplos de 32, então emenda certo */
    var linha, x, y, i;
    P(c, "#413a31", 0, 0, 32, 32);
    for (linha = 0; linha < 4; linha++) {
      y = linha * 8;
      for (x = (linha & 1) ? -8 : 0; x < 32; x += 16) {
        volume(c, x, y, 16, 7, ["#564d41", "#4b433a", "#443c33", "#3c352d", "#342e27"]);
        for (i = 0; i < 6; i++) {                         // poro do concreto
          var px2 = x + 2 + Math.floor(ru(i, linha * 3 + i, 61 + v * 17) * 12);
          var py2 = y + 1 + Math.floor(ru(i, linha, 67 + v * 17) * 5);
          P(c, ru(i, linha, 71) > 0.5 ? "#3a332b" : "#514839", px2, py2, 1, 1);
        }
      }
      P(c, "#2f2a23", 0, y + 7, 32, 1);                   // rejunte da fiada
      xadrez(c, "#383129", 0, y + 6, 32, 1, linha);
    }
    if (v === 1)                                          // escorrido do tempo
      for (y = 9; y < 22; y++) P(c, "#3b342c", 21 + (y & 1), y, 2, 1);
    if (v === 2) { P(c, "#544a3e", 6, 17, 5, 3); P(c, "#332d26", 6, 20, 5, 1); }
    if (v === 3)
      for (var k = 0; k < 8; k++)
        P(c, "#3a332b", 3 + Math.floor(ru(k, 1, 71) * 26),
          2 + Math.floor(ru(k, 2, 73) * 28), 2, 1);
  }

  function tileEsteira(c, fase) {
    var i, x;
    /* correia de borracha entre duas guias de aço; a travessa anda com a fase */
    volume(c, 0, 4, 32, 24, ["#3e4548", "#343a3c", "#2e3335", "#282d2f", "#212527"]);
    for (i = 0; i < 4; i++) {                             // travessa que anda
      x = ((i * 8) + fase * 2) % 32;
      P(c, "#4a5154", x, 5, 3, 22);
      P(c, "#5a6265", x, 5, 1, 22);
      P(c, "#202426", x + 3, 5, 1, 22);
    }
    xadrez(c, "#2b3032", 0, 20, 32, 7, 0);                // desgaste do centro
    volume(c, 0, 0, 32, 5, R.grafite);                    // guia de cima
    volume(c, 0, 27, 32, 5, R.grafite);
    P(c, "#8b939b", 0, 0, 32, 1);
    P(c, "#22262a", 0, 31, 32, 1);
    for (x = 3; x < 32; x += 8) {                         // parafuso das guias
      P(c, "#2b3037", x, 2, 2, 2); P(c, "#8b939b", x, 2, 1, 1);
      P(c, "#2b3037", x + 4, 29, 2, 2); P(c, "#8b939b", x + 4, 29, 1, 1);
    }
  }

  function tileMesa(c, v) {
    /* tampo contínuo: nada de pé nem de sombra por tile, senão um bloco de
       mesa vira quadriculado. O veio corre na horizontal e emenda dos dois
       lados; o relevo fica por conta da sombra que o mapa joga na borda. */
    var x, y, i;
    P(c, "#6b573c", 0, 0, 32, 32);
    for (y = 0; y < 32; y++)
      for (x = 0; x < 32; x++) {
        var n = ru(x, y, 83 + v * 29);
        if (n > 0.90) P(c, "#745f42", x, y, 1, 1);
        else if (n < 0.12) P(c, "#614e36", x, y, 1, 1);
      }
    for (i = 0; i < 4; i++) {                             // veio da madeira
      y = 3 + i * 8 + (v & 1);
      for (x = 0; x < 32; x++) {
        var d = Math.round(Math.sin((x + i * 11 + v * 5) * 0.28) * 1.4);
        P(c, "#55442b", x, (y + d + 32) % 32, 1, 1);
        P(c, "#7e6748", x, (y + d + 31) % 32, 1, 1);
        if (ru(x, i, 179 + v) > 0.66) P(c, "#604d33", x, (y + d + 34) % 32, 1, 1);
      }
    }
    xadrez(c, "#6f5b3f", 0, 0, 32, 32, 1);                // acetinado do verniz
    /* nada de objeto sobre o tampo: como v só tem 4 valores, qualquer papel
       aqui vira o MESMO papel repetido numa treliça, e o bloco de mesa volta a
       parecer quadriculado. O que enfeita a mesa é o objeto mesa_reuniao. */
  }

  function tileQuadro(c, v) {
    /* quadro branco de parede que atravessa vários tiles: perfil só em cima e
       embaixo, conteúdo contínuo na horizontal, parede aparecendo nas pontas */
    var i, x, y;
    tileParede(c, v);
    P(c, "#241f19", 0, 4, 32, 24);                        // sombra na parede
    volume(c, 0, 5, 32, 2, R.aco);                        // perfil de cima
    P(c, "#dde1de", 0, 7, 32, 16);
    for (x = 0; x < 32; x++)
      for (y = 7; y < 23; y++)
        if (ru(x, y, 97) > 0.94) P(c, "#cfd5d1", x, y, 1, 1);
    P(c, "#c4ccc7", 0, 7, 32, 1);                         // sujeira do topo
    P(c, "#c9d1cd", 0, 14, 32, 1);                        // pauta a marcador
    if (v === 0) numeros(c, "#5f6b74", 2, 9, 3, 101);
    if (v === 1) { numeros(c, "#ef6b5e", 3, 9, 2, 103); rabisco(c, "#5f6b74", 3, 18, 22, 109); }
    if (v === 2) { numeros(c, "#5f6b74", 2, 17, 3, 107); rabisco(c, "#c98f4f", 3, 10, 24, 113); }
    if (v === 3)
      for (i = 0; i < 30; i++)                            // curva subindo
        P(c, "#34d07f", 1 + i, 21 - Math.round(i * 0.36), 1, 2);
    volume(c, 0, 23, 32, 3, R.aco);                       // calha dos marcadores
    P(c, "#c98f4f", 6, 24, 7, 1);
    P(c, "#241f19", 0, 26, 32, 2);
  }

  function tilePortaVidro(c, v) {
    var i;
    tileParede(c, v);
    P(c, "#1b1812", 2, 0, 28, 32);
    volume(c, 3, 0, 26, 32, ["#c4a173", "#a4855c", "#866a46", "#6b5336", "#4f3c26"]);
    for (i = 0; i < 26; i++)                              // vidro, claro no alto
      P(c, i < 9 ? "#79a2b9" : (i < 18 ? "#63879e" : "#4d6c83"), 5, 2 + i, 22, 1);
    for (i = 0; i < 26; i += 2) xadrez(c, "#6c93aa", 5, 2 + i, 22, 1, i);
    P(c, "#aed0e2", 6, 3, 5, 26);                         // reflexo alto
    P(c, "#8fb6cc", 12, 3, 2, 26);
    P(c, "#3d5f76", 5, 27, 22, 3);                        // penumbra do rodapé
    P(c, "#866a46", 15, 2, 2, 28);                        // montante central
    P(c, "#a4855c", 15, 2, 1, 28);
    P(c, "#d6d0c0", 12, 13, 2, 8); P(c, "#f0ebdd", 12, 13, 1, 8);   // puxadores
    P(c, "#d6d0c0", 18, 13, 2, 8); P(c, "#f0ebdd", 18, 13, 1, 8);
    P(c, "#efe6d3", 7, 8, 7, 1); P(c, "#efe6d3", 7, 10, 4, 1);      // adesivo
  }

  /* ============================================================
     OBJETOS multi-tile: um desenho inteiro, não um tile repetido
     ============================================================ */
  var OBJETOS = {
    smt:          { w: 3, h: 2 },
    forno:        { w: 4, h: 2 },
    camara_rf:    { w: 2, h: 3 },
    bancada:      { w: 3, h: 1 },
    palete:       { w: 2, h: 2 },
    prateleira:   { w: 3, h: 1 },
    mesa_reuniao: { w: 6, h: 3 },
    flip:         { w: 1, h: 1 },
    quadro_ind:   { w: 3, h: 1 },
    bebedouro:    { w: 1, h: 1 },
    cadeira:      { w: 1, h: 1 }
  };
  var OBJ_ANIMADO = { smt: 1, forno: 1, camara_rf: 1, bebedouro: 1 };
  /* sombra de contato de cada objeto: centro x, centro y, raio x, raio y */
  var SOMBRA = {
    smt: [48, 60, 44, 6], forno: [64, 61, 58, 6], camara_rf: [32, 91, 30, 5],
    bancada: [48, 30, 46, 4], palete: [32, 61, 31, 5], prateleira: [48, 31, 46, 4],
    mesa_reuniao: [96, 84, 88, 10], flip: [16, 31, 12, 3], quadro_ind: [48, 31, 44, 4],
    bebedouro: [16, 31, 12, 3], cadeira: [16, 29, 12, 3]
  };

  /* ---------- máquina de montagem de componentes (3×2) ---------- */
  function objSmt(c, f) {
    var i, k, x;
    /* trilhos de entrada e de saída */
    for (i = 0; i < 2; i++) {
      x = i ? 88 : 0;
      volume(c, x, 30, 8, 14, R.grafite);
      P(c, "#1c2024", x, 33, 8, 8);
      for (k = 0; k < 3; k++) P(c, "#4d545b", x + ((k * 4 + f) % 8), 33, 1, 8);
      P(c, "#8b939b", x, 30, 8, 1);
    }
    /* corpo e capô */
    volume(c, 6, 6, 84, 40, R.maquina);
    P(c, "#eceff1", 6, 6, 84, 1);
    P(c, "#8a9097", 6, 12, 84, 1);
    volume(c, 6, 46, 84, 9, R.grafite);                   // rodapé
    volume(c, 10, 53, 13, 7, R.escuro);                   // pés
    volume(c, 73, 53, 13, 7, R.escuro);
    /* janela de segurança */
    P(c, "#2a2f35", 11, 14, 54, 30);
    P(c, "#666e77", 11, 14, 54, 1); P(c, "#666e77", 11, 14, 1, 30);
    P(c, "#55788f", 13, 16, 50, 26);                      // vidro
    for (i = 0; i < 26; i += 2) xadrez(c, "#658ba3", 13, 16 + i, 50, 1, i);
    /* por dentro: carretéis, esteira e o pórtico que anda por cima deles */
    for (i = 0; i < 3; i++) {
      var cx = 22 + i * 16, cy = 32;
      elipse(c, "#1e2226", cx, cy, 8, 8);
      elipse(c, "#4c525a", cx, cy, 7, 7);
      elipse(c, "#727a83", cx - 1, cy - 1, 6, 6);
      elipse(c, "#39424a", cx, cy, 4, 4);
      elipse(c, "#c98f4f", cx, cy, 3, 3);
      elipse(c, "#8d959d", cx, cy, 2, 2);
      P(c, "#dfe4e9", cx - 1, cy - 2, 1, 1);
    }
    P(c, "#284a38", 13, 40, 50, 3);                       // esteira interna
    for (i = 0; i < 10; i++) P(c, "#c98f4f", 15 + i * 5, 41, 2, 1);
    P(c, "#39424a", 13, 17, 50, 4);                       // trilho do pórtico
    P(c, "#5e6871", 13, 17, 50, 1);
    P(c, "#262a2f", 13, 20, 50, 1);
    x = 15 + ((f * 7) % 34);
    P(c, "#3a4149", x + 4, 22, 4, 7);                     // ponte do carro
    P(c, "#6d757d", x + 4, 22, 1, 7);
    volume(c, x, 15, 12, 7, R.maquina);                   // carro
    P(c, "#2f353b", x + 4, 29, 4, 3);                     // bico de sucção
    P(c, "#e8b87b", x + 5, 32, 2, 2);
    P(c, "#9ec4da", 14, 17, 3, 25);                       // reflexo do vidro
    P(c, "#7fa9c1", 18, 17, 1, 25);
    /* telinha com leitura verde */
    P(c, "#22262b", 68, 16, 20, 16);
    P(c, "#0e1316", 70, 18, 16, 12);
    for (i = 0; i < 7; i++) {
      var h = 2 + ((i * 3 + f) % 8);
      P(c, i === (f % 7) ? "#8ff0b6" : "#34d07f", 71 + i * 2, 28 - h, 1, h);
    }
    P(c, "#1d6b45", 71, 19, 13, 1); P(c, "#34d07f", 71, 21, 8, 1);
    /* painel de botões */
    volume(c, 68, 34, 20, 10, R.grafite);
    for (i = 0; i < 3; i++) {
      P(c, "#20242a", 70 + i * 6, 36, 5, 5);
      P(c, ["#ef6b5e", "#e8b87b", "#7aa7c7"][i], 70 + i * 6, 36, 4, 4);
      P(c, "#f7f2e6", 70 + i * 6, 36, 1, 1);
    }
    /* torre de sinalização sobre o capô: âmbar em cima, verde embaixo */
    P(c, "#20242a", 69, 0, 13, 13);
    P(c, f % 4 < 2 ? "#f0c98a" : "#8a6a3a", 70, 1, 11, 5);
    P(c, f % 4 < 2 ? "#fbe6bf" : "#a5814a", 70, 1, 11, 1);
    P(c, "#34d07f", 70, 7, 11, 5); P(c, "#8ff0b6", 70, 7, 11, 1);
    P(c, "#3a4149", 67, 12, 17, 3); P(c, "#6d757d", 67, 12, 17, 1);
    /* etiqueta discreta */
    P(c, "#c98f4f", 12, 48, 17, 4); P(c, "#f2d3a8", 12, 48, 17, 1);
    P(c, "#2f353b", 34, 48, 13, 4);
  }

  /* ---------- forno de refluxo (4×2) ---------- */
  function objForno(c, f) {
    var i;
    volume(c, 4, 10, 120, 40, R.inox);
    for (i = 1; i < 5; i++) {                             // emenda das chapas
      P(c, "#8e959d", 4 + i * 24, 10, 1, 40);
      P(c, "#d9dfe4", 5 + i * 24, 10, 1, 40);
    }
    P(c, "#f2f5f8", 4, 10, 120, 1);
    volume(c, 4, 50, 120, 8, R.grafite);                  // rodapé
    volume(c, 12, 56, 13, 6, R.escuro);                   // pés
    volume(c, 103, 56, 13, 6, R.escuro);
    /* boca do túnel: o vão recua mais pelo alto que pela base, e é isso que
       faz o olho ler um túnel em vez de um quadrado laranja */
    var quente = ["#e8942f", "#f2a641", "#f7bd6a", "#f2a641"][f % 4];
    P(c, "#100c09", 8, 16, 32, 32);
    var brasa = ["#5c2c0c", "#8c4a12", "#c9702a", quente];
    for (i = 0; i < 4; i++)
      P(c, brasa[i], 10 + i * 3, 18 + i * 4, 28 - i * 6, 27 - i * 5);
    P(c, "#fbdcaa", 20, 33, 8, 9);                        // núcleo incandescente
    xadrez(c, "#f7bd6a", 18, 30, 12, 12, f);
    for (i = 0; i < 4; i++) P(c, "#4a2810", 13 + i * 6, 22, 2, 22);   // grelha
    P(c, "#20140b", 10, 43, 28, 4);                       // esteira lá dentro
    for (i = 0; i < 7; i++) P(c, "#8c4a12", 11 + ((i * 4 + f) % 26), 43, 1, 4);
    /* lábio da boca aquecido pelo que sai de dentro */
    P(c, "#f7bd6a", 8, 15, 32, 1); P(c, "#d98c3a", 8, 14, 32, 1);
    P(c, "#a86a2c", 8, 13, 32, 1);
    xadrez(c, "#8c5a28", 8, 12, 32, 1, 0);
    P(c, "#e8942f", 7, 16, 1, 32); P(c, "#b3611f", 40, 16, 1, 32);
    P(c, "#c9702a", 8, 48, 32, 1); P(c, "#96551d", 8, 49, 32, 1);
    /* correia que entra na boca */
    P(c, "#22262b", 0, 40, 8, 8);
    for (i = 0; i < 3; i++) P(c, "#4d545b", ((i * 4 + f) % 8), 40, 1, 8);
    P(c, "#8e959d", 0, 38, 8, 2);
    /* duto de ventilação */
    volume(c, 58, 0, 20, 12, R.maquina);
    for (i = 0; i < 3; i++) {
      P(c, "#8a9097", 58, 3 + i * 3, 20, 1);
      P(c, "#dcdfe2", 58, 4 + i * 3, 20, 1);
    }
    volume(c, 54, 0, 28, 4, R.inox);                      // flange
    for (i = 0; i < 4; i++) {
      P(c, "#7d848b", 57 + i * 6, 2, 2, 1);
      P(c, "#eff3f6", 57 + i * 6, 1, 2, 1);
    }
    /* painel de comando */
    volume(c, 88, 15, 34, 28, R.grafite);
    P(c, "#0e1316", 91, 18, 17, 12);
    numeros(c, "#34d07f", 93, 20, 3, 113 + f);
    P(c, "#1d6b45", 92, 27, 15, 1);
    elipse(c, "#c9a23a", 114, 24, 8, 8);                  // botão de emergência
    elipse(c, "#8b1f16", 114, 24, 6, 6);
    elipse(c, "#ef6b5e", 114, 23, 5, 5);
    elipse(c, "#f79a90", 113, 22, 2, 2);
    for (i = 0; i < 3; i++) {
      P(c, "#20242a", 92 + i * 6, 33, 5, 5);
      P(c, ["#7aa7c7", "#e8b87b", "#34d07f"][i], 92 + i * 6, 33, 4, 4);
    }
    P(c, "#c98f4f", 50, 44, 22, 4); P(c, "#f2d3a8", 50, 44, 22, 1);
  }

  /* ---------- câmara de teste blindada (2×3) ---------- */
  function objCamaraRf(c, f) {
    var i, k, x, y;
    /* corpo blindado */
    volume(c, 10, 6, 34, 82, R.aco);
    P(c, "#c6ccd2", 10, 6, 34, 1);
    for (i = 0; i < 4; i++) {                             // parafuso da blindagem
      P(c, "#4a5158", 40, 10 + i * 24, 3, 3);
      P(c, "#c6ccd2", 40, 10 + i * 24, 1, 1);
    }
    /* interior: espuma anecoica piramidal */
    P(c, "#12171b", 14, 12, 26, 68);
    for (y = 0; y < 13; y++)
      for (x = 0; x < 6; x++) {
        var bx = 15 + x * 4, by = 13 + y * 5;
        P(c, "#404b57", bx, by, 4, 5);
        P(c, "#5a6a7d", bx, by, 2, 2);                    // faceta iluminada
        P(c, "#6d8098", bx, by, 1, 1);                    // ponta da pirâmide
        P(c, "#2b343d", bx + 2, by + 1, 2, 3);            // faceta na sombra
        P(c, "#1b2128", bx, by + 4, 4, 1);
      }
    P(c, "#0d1114", 14, 12, 26, 2);
    /* antena de corneta e o aparelho em teste, lá dentro */
    P(c, "#20262b", 23, 46, 6, 24);
    P(c, "#8d959d", 25, 46, 2, 24); P(c, "#c6ccd2", 25, 46, 1, 24);
    P(c, "#6d4a26", 19, 38, 14, 9);                       // corneta
    P(c, "#9c6c39", 20, 39, 12, 7); P(c, "#e8b87b", 20, 39, 12, 1);
    P(c, "#2b2015", 23, 41, 6, 4);
    P(c, "#284a38", 19, 70, 14, 5); P(c, "#468064", 19, 70, 14, 1);
    for (i = 0; i < 4; i++) P(c, "#e8b87b", 21 + i * 3, 72, 1, 2);
    /* porta grossa entreaberta, dobradiça à esquerda */
    for (y = 0; y < 72; y++) {
      var sh = Math.round(y * 0.055);
      P(c, "#7f8790", sh, 10 + y, 8, 1);                  // face externa
      P(c, "#b4bbc2", sh, 10 + y, 2, 1);                  // aresta iluminada
      P(c, "#525a62", 8 + sh, 10 + y, 4, 1);              // espessura da porta
      P(c, "#3a4148", 11 + sh, 10 + y, 1, 1);
    }
    P(c, "#d5dae0", 0, 10, 12, 1);
    P(c, "#2f353b", 2, 40, 5, 14);                        // manípulo
    P(c, "#aab1b8", 3, 41, 3, 12);
    for (i = 0; i < 2; i++) {                             // dobradiças por cima
      var hy = 18 + i * 44, hs = Math.round((hy - 10) * 0.055);
      P(c, "#20242a", 6 + hs, hy, 10, 6);
      P(c, "#8d959d", 7 + hs, hy + 1, 8, 4);
      P(c, "#d5dae0", 7 + hs, hy + 1, 8, 1);
    }
    /* rack de instrumentos ao lado */
    volume(c, 46, 8, 18, 80, R.grafite);
    P(c, "#767e86", 46, 8, 18, 1);
    for (i = 0; i < 4; i++) {
      y = 12 + i * 19;
      volume(c, 48, y, 14, 17, R.escuro);
      P(c, "#0d1114", 49, y + 2, 12, 8);
      if (i % 2 === 0)
        for (k = 0; k < 5; k++)
          P(c, "#7aa7c7", 50 + k * 2, y + 9 - ((k * 2 + f) % 6), 1, 1 + ((k * 2 + f) % 6));
      else numeros(c, "#34d07f", 50, y + 4, 2, 127 + i);
      P(c, (f + i) % 4 < 2 ? "#34d07f" : "#1d6b45", 49, y + 12, 2, 2);
      P(c, (f + i) % 4 < 2 ? "#2f4e63" : "#7aa7c7", 53, y + 12, 2, 2);
      elipse(c, "#8d959d", 59, y + 13, 3, 3);
      P(c, "#20242a", 59, y + 11, 1, 2);
    }
    /* conectores e cabos coaxiais */
    for (i = 0; i < 2; i++) {
      P(c, "#9c6c39", 41, 30 + i * 24, 4, 4);
      P(c, "#e8b87b", 41, 30 + i * 24, 4, 1);
    }
    cabo(c, "#241f19", "#4a4237", 46, 34, 43, 31, 6);
    cabo(c, "#241f19", "#4a4237", 46, 58, 43, 55, 7);
    cabo(c, "#2b241c", "#574d3f", 46, 80, 30, 84, 5);
  }

  /* ---------- bancada de eletrônica (3×1) ---------- */
  function objBancada(c) {
    var i, x;
    /* estrutura embaixo do tampo */
    volume(c, 6, 16, 7, 14, R.grafite);                   // perna esquerda
    volume(c, 83, 16, 7, 14, R.grafite);                  // perna direita
    volume(c, 10, 24, 76, 5, R.escuro);                   // prateleira baixa
    volume(c, 20, 16, 46, 12, R.grafite);                 // gaveteiro
    for (i = 0; i < 2; i++) {
      volume(c, 22, 17 + i * 5, 42, 4, R.escuro);
      P(c, "#9aa1a9", 37, 18 + i * 5, 12, 2);
      P(c, "#d5dae0", 37, 18 + i * 5, 12, 1);
    }
    /* tampo de inox arranhado */
    volume(c, 0, 7, 96, 7, R.aco);
    P(c, "#dbe0e5", 0, 7, 96, 1);
    for (i = 0; i < 22; i++) {                            // arranhões do uso
      x = Math.floor(ru(i, 3, 131) * 88);
      P(c, "#c3cad1", x, 9 + Math.floor(ru(i, 5, 137) * 4), 4 + (i & 3), 1);
      P(c, "#5f676f", x + 1, 10 + Math.floor(ru(i, 9, 139) * 3), 3, 1);
    }
    P(c, "#606870", 0, 14, 96, 2);                        // borda frontal
    P(c, "#8d959d", 0, 14, 96, 1);
    /* tapete antiestático */
    P(c, "#284a38", 22, 8, 44, 6);
    P(c, "#468064", 22, 8, 44, 1);
    xadrez(c, "#356249", 22, 9, 44, 4, 0);
    P(c, "#c98f4f", 22, 11, 2, 2);                        // botão de aterramento
    cabo(c, "#241f19", "#4a4237", 23, 12, 12, 16, 3);
    /* placa em teste sobre o tapete */
    P(c, "#2f5b45", 32, 9, 17, 5);
    P(c, "#468064", 32, 9, 17, 1);
    for (i = 0; i < 5; i++) P(c, "#e8b87b", 34 + i * 3, 11, 1, 2);
    P(c, "#c6ccd2", 44, 10, 3, 3);
    /* estação de solda */
    volume(c, 68, 0, 21, 14, R.maquina);
    P(c, "#0d1114", 70, 2, 11, 7);
    numeros(c, "#ef6b5e", 72, 3, 2, 149);
    elipse(c, "#8d959d", 85, 5, 4, 4); P(c, "#20242a", 85, 2, 1, 3);
    P(c, "#5d646b", 69, 10, 19, 2);
    P(c, "#3a4149", 74, 11, 14, 3);                       // suporte do ferro
    traco(c, "#20242a", 76, 11, 88, 7, 2);                // ferro de solda
    P(c, "#c98f4f", 87, 6, 3, 3);
    cabo(c, "#241f19", "#4a4237", 70, 12, 62, 14, 3);
    /* lupa articulada */
    P(c, "#4c525a", 10, 8, 4, 7); P(c, "#8d959d", 10, 8, 1, 7);
    traco(c, "#5d646b", 11, 9, 13, 3, 2);
    traco(c, "#5d646b", 13, 3, 24, 2, 2);
    P(c, "#8d959d", 12, 3, 3, 2);
    elipse(c, "#20242a", 30, 4, 7, 5);
    elipse(c, "#8d959d", 30, 4, 6, 4);
    elipse(c, "#7099b1", 30, 4, 4, 3);
    elipse(c, "#bfdcec", 29, 3, 3, 2);
    P(c, "#eef7fc", 28, 3, 2, 1);
    /* caixa de peças */
    volume(c, 4, 3, 12, 5, R.bronze);
    P(c, "#20242a", 6, 4, 8, 2);
  }

  /* ---------- palete com caixas e filme stretch (2×2) ---------- */
  function objPalete(c) {
    var i, x;
    /* estrado */
    volume(c, 0, 48, 64, 6, R.madeira);
    for (i = 0; i < 3; i++)
      volume(c, 2 + i * 21, 54, 15, 8, ["#a37c4c", "#8c663b", "#75542f", "#5d4325", "#46321b"]);
    P(c, "#4e381e", 0, 53, 64, 1);
    for (i = 0; i < 6; i++) P(c, "#75542f", 1 + i * 11, 49, 1, 4);
    /* camada de baixo e camada de cima */
    volume(c, 2, 26, 30, 23, R.papelao);
    volume(c, 32, 26, 30, 23, R.papelao);
    volume(c, 6, 6, 26, 21, R.papelao);
    volume(c, 32, 6, 26, 21, R.papelao);
    P(c, "#c2966c", 2, 36, 60, 2);                        // fita de emenda
    P(c, "#dcb489", 2, 36, 60, 1);
    P(c, "#856340", 32, 26, 1, 23); P(c, "#856340", 32, 6, 1, 21);
    P(c, "#a57c54", 6, 16, 26, 1); P(c, "#a57c54", 32, 16, 26, 1);
    var eti = [[8, 31], [38, 31], [11, 11], [37, 11]];
    for (i = 0; i < 4; i++) {
      P(c, "#efe6d3", eti[i][0], eti[i][1], 14, 9);
      P(c, "#f8f2e4", eti[i][0], eti[i][1], 14, 1);
      P(c, "#c98f4f", eti[i][0] + 2, eti[i][1] + 2, 8, 1);
      for (x = 0; x < 10; x += 2) P(c, "#3e3a33", eti[i][0] + 2 + x, eti[i][1] + 4, 1, 4);
      P(c, "#3e3a33", eti[i][0] + 5, eti[i][1] + 4, 1, 4);
    }
    /* filme stretch: leitoso, com brilho vertical e um vinco solto */
    c.save();
    c.globalAlpha = 0.15;
    P(c, "#dfeef7", 2, 6, 60, 43);
    c.globalAlpha = 0.22;
    P(c, "#eef7fc", 5, 6, 4, 43);
    P(c, "#eef7fc", 45, 6, 3, 43);
    c.globalAlpha = 0.18;
    for (i = 0; i < 4; i++) traco(c, "#f4fbff", 6 + i * 16, 48, 14 + i * 16, 7, 1);
    c.restore();
    P(c, "#9fb6c2", 2, 6, 60, 1);
  }

  /* ---------- estante de aço com caixas e bandejas (3×1) ---------- */
  function objPrateleira(c) {
    var i, k, y;
    volume(c, 0, 0, 7, 32, R.grafite);                    // montantes
    volume(c, 89, 0, 7, 32, R.grafite);
    for (i = 0; i < 6; i++) {
      P(c, "#262a2f", 2, 3 + i * 5, 3, 2);
      P(c, "#262a2f", 91, 3 + i * 5, 3, 2);
    }
    var cores = [R.plastico, R.verdeesd, R.bronze];
    for (i = 0; i < 3; i++) {
      y = 3 + i * 12;
      volume(c, 5, y, 86, 3, R.aco);                      // balda
      P(c, "#cdd3d9", 5, y, 86, 1);
      P(c, "#343a40", 5, y + 3, 86, 1);
      if (i < 2)
        for (k = 0; k < 3; k++) {                         // caixas plásticas
          var bx = 8 + k * 27;
          volume(c, bx, y - 8, 24, 8, cores[(k + i) % 3]);
          P(c, cores[(k + i) % 3][0], bx + 1, y - 8, 22, 1);
          P(c, "#20242a", bx + 8, y - 6, 8, 2);           // pega
          P(c, "#efe6d3", bx + 3, y - 5, 6, 3);           // etiqueta
        }
      else
        for (k = 0; k < 4; k++) {                         // bandejas rasas
          volume(c, 8 + k * 20, y - 5, 18, 5, R.grafite);
          P(c, "#8d959d", 9 + k * 20, y - 5, 16, 1);
          P(c, "#c98f4f", 12 + k * 20, y - 3, 10, 2);
        }
    }
    P(c, "#efe6d3", 70, 21, 12, 6);                       // pasta esquecida
    P(c, "#c98f4f", 71, 22, 10, 1);
  }

  /* ---------- mesa oval de reunião (6×3) ---------- */
  function objMesaReuniao(c, f) {
    var i, x, y;
    elipse(c, "#4f4432", 96, 48, 92, 42);                 // aresta da borda
    elipse(c, "#7d6c4d", 96, 46, 90, 40);                 // faixa da borda
    elipse(c, "#a8946a", 96, 45, 86, 37);                 // tampo
    elipseXadrez(c, "#bba87b", 96, 45, 86, 37, 0);
    elipse(c, "#bba87b", 95, 44, 81, 34);
    elipseXadrez(c, "#cdb98b", 95, 44, 81, 34, 1);
    elipse(c, "#cdb98b", 92, 42, 73, 30);
    elipseXadrez(c, "#dcc99b", 92, 42, 73, 30, 0);
    elipse(c, "#dcc99b", 89, 39, 62, 25);                 // luz do alto à esquerda
    elipseXadrez(c, "#e9d8ae", 89, 39, 62, 25, 1);
    elipse(c, "#e9d8ae", 84, 35, 45, 17);
    for (y = 8; y < 84; y++)                              // grão do laminado
      for (x = 6; x < 186; x++)
        if (ru(x, y, 151) > 0.962) P(c, "#f2e3bd", x, y, 1, 1);
    /* telefone de conferência no centro */
    for (i = 0; i < 3; i++) {                             // braços do microfone
      var a = (i * 2 * Math.PI / 3) - Math.PI / 2;
      traco(c, "#3e444b", 96, 46, 96 + Math.cos(a) * 17, 46 + Math.sin(a) * 10, 4);
    }
    elipse(c, "#20242a", 96, 48, 14, 8);
    elipse(c, "#4c525a", 96, 46, 13, 7);
    elipse(c, "#767e86", 94, 44, 10, 5);
    elipse(c, "#262a2f", 96, 45, 5, 3);
    for (i = 0; i < 3; i++) {
      var b = (i * 2 * Math.PI / 3) - Math.PI / 2;
      P(c, (f + i) % 3 === 0 ? "#34d07f" : "#1d6b45",
        Math.round(96 + Math.cos(b) * 16), Math.round(45 + Math.sin(b) * 9), 3, 2);
    }
    /* garrafa térmica */
    volume(c, 119, 16, 16, 25, R.aco);
    P(c, "#dbe0e5", 121, 16, 3, 25);
    P(c, "#909aa2", 120, 13, 14, 3); P(c, "#c6ccd2", 120, 13, 14, 1);
    volume(c, 122, 7, 10, 7, R.grafite);                  // tampa
    P(c, "#767e86", 122, 7, 10, 1);
    P(c, "#9c6c39", 119, 27, 16, 4); P(c, "#e8b87b", 119, 27, 16, 1);
    P(c, "#4c525a", 135, 19, 5, 11); P(c, "#20242a", 136, 21, 3, 7);
    /* caneca */
    elipse(c, "#8b8067", 56, 44, 9, 5);
    elipse(c, "#efe6d3", 56, 41, 9, 6);
    P(c, "#f8f2e4", 50, 39, 4, 1);
    elipse(c, "#c2b69b", 56, 39, 7, 4);
    elipse(c, "#4e3520", 56, 39, 6, 3);
    elipse(c, "#6d4a2b", 55, 38, 4, 2);
    P(c, "#efe6d3", 64, 39, 5, 2); P(c, "#c2b69b", 65, 41, 3, 1);
    /* papéis espalhados */
    var pap = [[26, 52], [142, 52], [58, 66], [112, 20]];
    for (i = 0; i < 4; i++) {
      x = pap[i][0]; y = pap[i][1];
      P(c, "#b3a892", x + 2, y + 2, 24, 16);
      P(c, "#efe6d3", x, y, 24, 16);
      P(c, "#f8f2e4", x, y, 24, 1);
      rabisco(c, "#8b95a5", x + 3, y + 4, 18, 157 + i);
      rabisco(c, "#8b95a5", x + 3, y + 8, 14, 163 + i);
      rabisco(c, "#8b95a5", x + 3, y + 12, 16, 167 + i);
      if (i === 1)
        for (var k = 0; k < 14; k++)
          P(c, "#34d07f", x + 4 + k, y + 13 - Math.round(k * 0.55), 1, 1);
    }
    /* canetas */
    traco(c, "#20242a", 82, 70, 95, 73, 2);
    P(c, "#c98f4f", 93, 72, 4, 2);
    traco(c, "#284a38", 106, 32, 117, 30, 2);
    P(c, "#c6ccd2", 116, 30, 3, 2);
  }

  /* ---------- flip chart de tripé (1×1) ---------- */
  function objFlip(c) {
    var i;
    traco(c, "#3e3a33", 6, 31, 12, 20, 2);                // tripé
    traco(c, "#3e3a33", 26, 31, 20, 20, 2);
    P(c, "#4a453c", 9, 24, 14, 2);
    P(c, "#2c2822", 15, 20, 2, 10);
    P(c, "#c2b69b", 5, 3, 23, 22);                        // sombra do papel
    P(c, "#efe6d3", 4, 2, 23, 22);
    P(c, "#f8f2e4", 4, 2, 23, 1);
    volume(c, 3, 0, 25, 3, R.aco);                        // presilha
    rabisco(c, "#c98f4f", 7, 7, 15, 173);
    rabisco(c, "#57606b", 7, 12, 17, 179);
    rabisco(c, "#57606b", 7, 16, 12, 181);
    for (i = 0; i < 9; i++) P(c, "#34d07f", 7 + i, 22 - Math.round(i * 0.6), 1, 1);
    P(c, "#ef6b5e", 19, 19, 5, 4);
  }

  /* ---------- quadro branco de indicadores (3×1) ---------- */
  function objQuadroInd(c) {
    var i, x, y;
    volume(c, 0, 0, 96, 31, R.grafite);                   // moldura
    P(c, "#dde1de", 3, 3, 90, 21);
    for (y = 3; y < 24; y++)
      for (x = 3; x < 93; x++)
        if (ru(x, y, 191) > 0.95) P(c, "#cfd5d1", x, y, 1, 1);
    P(c, "#c4ccc7", 3, 3, 90, 1);
    /* cabeçalho a marcador */
    P(c, "#cbd3ce", 3, 3, 90, 6);
    rabisco(c, "#c98f4f", 6, 5, 30, 217);
    P(c, "#ef6b5e", 84, 4, 5, 4);
    P(c, "#8f9aa2", 3, 9, 90, 1);
    /* grade dos indicadores à esquerda */
    for (i = 1; i < 3; i++) P(c, "#a9bac4", 3 + i * 15, 9, 1, 15);
    P(c, "#a9bac4", 3, 16, 45, 1);
    for (i = 0; i < 3; i++) numeros(c, i === 1 ? "#ef6b5e" : "#57606b", 6 + i * 15, 11, 2, 193 + i);
    for (i = 0; i < 3; i++) numeros(c, "#57606b", 6 + i * 15, 18, 2, 199 + i);
    /* gráfico de linha subindo, à direita */
    P(c, "#a9bac4", 49, 9, 1, 15); P(c, "#a9bac4", 49, 23, 44, 1);
    for (i = 0; i < 41; i++) {
      var yy = 22 - Math.round(i * 0.26) - Math.round(Math.sin(i / 5) * 1.4);
      P(c, "#34d07f", 51 + i, yy, 1, 2);
      if (i % 10 === 0) P(c, "#1d6b45", 51 + i, yy - 1, 2, 3);
    }
    volume(c, 0, 24, 96, 6, R.aco);                       // calha
    P(c, "#cdd3d9", 0, 24, 96, 1);
    P(c, "#ef6b5e", 12, 26, 13, 2); P(c, "#f79a90", 12, 26, 13, 1);
    P(c, "#34d07f", 31, 26, 13, 2); P(c, "#8ff0b6", 31, 26, 13, 1);
    P(c, "#20242a", 62, 26, 11, 2);
  }

  /* ---------- bebedouro (1×1) ---------- */
  function objBebedouro(c, f) {
    var i;
    /* garrafão: ombro, corpo com água e gargalo */
    P(c, "#3f6178", 13, 0, 6, 1);
    P(c, "#4a6f86", 11, 1, 10, 1);
    P(c, "#4a6f86", 9, 2, 14, 9);
    P(c, "#7099b1", 10, 3, 12, 7);                        // água
    P(c, "#a9cee2", 11, 3, 3, 6);                         // brilho
    P(c, "#d6ecf7", 11, 3, 1, 4);
    for (i = 0; i < 3; i++) P(c, "#93b8cd", 15 + i * 2, 5 + (i & 1) * 3, 2, 1);
    P(c, "#3f6178", 9, 10, 14, 3);
    P(c, "#8d959d", 13, 12, 6, 3); P(c, "#c6ccd2", 13, 12, 1, 3);   // gargalo
    /* corpo */
    volume(c, 5, 14, 22, 15, R.maquina);
    P(c, "#eceff1", 5, 14, 22, 1);
    P(c, "#20242a", 8, 21, 16, 6);                        // bacia
    P(c, "#3e444b", 9, 22, 14, 4);
    P(c, "#586069", 10, 25, 12, 1);
    /* duas torneiras */
    for (i = 0; i < 2; i++) {
      P(c, "#4c525a", 10 + i * 9, 16, 4, 5);
      P(c, "#aab1b8", 10 + i * 9, 16, 1, 5);
      P(c, "#20242a", 11 + i * 9, 21, 2, 1);
      P(c, i ? "#ef6b5e" : "#7aa7c7", 9 + i * 9, 15, 6, 2);
      P(c, i ? "#f79a90" : "#a9cee2", 9 + i * 9, 15, 6, 1);
    }
    P(c, f % 4 < 2 ? "#a9cee2" : "#5b7f96", 11, 21 + (f % 4), 1, 2);
    P(c, "#c98f4f", 6, 28, 20, 1);
  }

  /* ---------- cadeira de escritório giratória (1×1) ---------- */
  function objCadeira(c) {
    var i, y;
    /* base cromada de cinco pontas */
    var ang = [Math.PI * 0.5, Math.PI * 0.88, Math.PI * 1.32, Math.PI * 1.68, Math.PI * 0.12];
    for (i = 0; i < 5; i++) {
      var ex = 16 + Math.cos(ang[i]) * 11, ey = 26 + Math.sin(ang[i]) * 5;
      traco(c, "#767e86", 16, 26, ex, ey, 2);
      P(c, "#c6ccd2", Math.round(16 + Math.cos(ang[i]) * 5),
        Math.round(26 + Math.sin(ang[i]) * 2), 1, 1);
      P(c, "#262a2f", Math.round(ex) - 1, Math.round(ey), 3, 3);
      P(c, "#5d646b", Math.round(ex) - 1, Math.round(ey), 3, 1);
    }
    P(c, "#8d959d", 14, 20, 5, 7);                        // coluna a gás
    P(c, "#d5dae0", 14, 20, 1, 7);
    /* assento */
    elipse(c, "#20242a", 16, 20, 11, 6);
    elipse(c, "#3e444b", 16, 18, 11, 6);
    elipse(c, "#4c525a", 15, 17, 9, 4);
    P(c, "#5c636b", 10, 15, 5, 1);
    /* encosto de tela */
    P(c, "#2f353b", 7, 0, 18, 15);
    P(c, "#5c636b", 7, 0, 18, 1); P(c, "#5c636b", 7, 0, 1, 15);
    P(c, "#191c21", 9, 2, 14, 11);
    for (y = 2; y < 13; y++) xadrez(c, "#454c55", 9, y, 14, 1, y);
    P(c, "#6d757d", 9, 2, 14, 1);
    P(c, "#3e444b", 11, 13, 10, 3);                       // apoio lombar
    P(c, "#5c636b", 11, 13, 10, 1);
  }

  var DESENHOS = {
    smt: objSmt, forno: objForno, camara_rf: objCamaraRf, bancada: objBancada,
    palete: objPalete, prateleira: objPrateleira, mesa_reuniao: objMesaReuniao,
    flip: objFlip, quadro_ind: objQuadroInd, bebedouro: objBebedouro,
    cadeira: objCadeira
  };

  /* ============================================================
     Cache e API
     ============================================================ */
  /* Ids que ESTE motor desenha. Os três que existiam nos dois packs
     (parede, mesa, quadro) ficaram com o desenho do Análise de Falhas, que é
     grafite e casa com o resto do pack; os do pack de origem, marrons de
     tijolo e madeira, entram com id próprio e servem às épocas antigas
     (escritório de 1943, superintendência de 1967). */
  var UAI = { carpete: 1, piso_epoxi: 1, esteira: 1, porta_vidro: 1,
              parede_tijolo: 1, mesa_madeira: 1, quadro_ind: 1 };
  var IDS = Object.keys(UAI).concat(["chao_lab", "parede", "mesa", "console",
    "maquina", "porta", "grama", "terra", "asfalto", "agua", "mar",
    "ponte_pista", "ponte_pista_piso", "guarda_corpo", "torre", "aco_chapa", "casco", "casco_piso", "grua",
    "caixote", "ferrugem", "tapete", "quadro"]);
  var ANIMADO = { esteira: 1, console: 1, maquina: 1, agua: 1, mar: 1 };
  var cacheTile = {}, cacheObj = {};


  /* ---------- tiles do mundo do Análise de Falhas ----------
     Vieram do antigo sprites.js sem mudança de desenho: ponte, casco,
     ferrugem, água, grama, guindaste, torre. Três ids que existem nos dois
     (parede, mesa, quadro) ficam com o desenho DESTE motor, que é mais
     detalhado; o resto é o daqui. */
  function px(c, cor, x, y, w_, h_) { c.fillStyle = cor; c.fillRect(x, y, w_ || 1, h_ || 1); }
  function faixas(c, cores) {           // gradiente vertical em bandas duras
    var h = Math.ceil(32 / cores.length), i;
    if (K > 1) {                        // com pixel de sobra, as bandas viram degradê
      var g = c.createLinearGradient(0, 0, 0, 32);
      for (i = 0; i < cores.length; i++) g.addColorStop(Math.min(1, (i + 0.5) * h / 32), cores[i]);
      c.fillStyle = g; c.fillRect(0, 0, 32, 32);
      return;
    }
    for (i = 0; i < cores.length; i++) px(c, cores[i], 0, i * h, 32, h);
  }
  function dither(c, cor, y0, y1, par) { // meio-tom xadrez entre duas bandas
    if (K > 1) { c.save(); c.globalAlpha *= 0.5; px(c, cor, 0, y0, 32, y1 - y0); c.restore(); return; }
    c.fillStyle = cor;
    for (var y = y0; y < y1; y++)
      for (var x = (y + (par || 0)) % 2; x < 32; x += 2) c.fillRect(x, y, 1, 1);
  }
  function rebite(c, x, y) {
    if (K > 1) {                        // rebite redondo, com o brilho no alto à esquerda
      elipse(c, "#2b3138", x + 1, y + 1, 1.15, 1.15);
      elipse(c, "#8b97a6", x + 0.7, y + 0.7, 0.5, 0.5);
      return;
    }
    px(c, "#2b3138", x, y, 2, 2); px(c, "#8b97a6", x, y, 1, 1);
  }

  function tileAF(c, id, fase, v) {
    var i, x, y;
    switch (id) {
      case "chao_lab":
        faixas(c, ["#262c34", "#242a31", "#22272e", "#20252b"]);
        px(c, "#2b323b", 0, 0, 16, 16); px(c, "#2b323b", 16, 16, 16, 16);      // xadrez
        dither(c, "#313a44", 0, 3, v);                                          // brilho do topo
        px(c, "#1a1f24", 31, 0, 1, 32); px(c, "#1a1f24", 0, 31, 32, 1);        // juntas
        px(c, "#333c46", 0, 0, 32, 1); px(c, "#333c46", 0, 0, 1, 32);
        if (v === 2) px(c, "#39434e", 8, 20, 3, 1);                             // risco de uso
        if (v === 1) {                                                          // grade de ventilação
          px(c, "#1a1f24", 22, 22, 8, 6);
          for (i = 0; i < 3; i++) px(c, "#39434e", 23, 23 + i * 2, 6, 1);
        }
        break;
      case "parede":
        faixas(c, ["#3d454e", "#39414a", "#343c44", "#2e353c"]);
        for (y = 0; y < 32; y += 8)
          for (x = ((y / 8) % 2) * 8 - 8; x < 32; x += 16) {
            var bx = Math.max(0, x), bw = Math.min(15, 32 - bx);
            px(c, "#434c56", bx, y + 1, bw, 6);
            px(c, "#4d5762", bx, y + 1, bw, 1);                                 // luz do tijolo
            px(c, "#262c31", bx, y + 7, bw, 1);                                 // rejunte
          }
        px(c, "#20262b", 0, 31, 32, 1);
        break;
      case "mesa":
        px(c, "#2a2119", 0, 26, 32, 6);                                         // sombra ao chão
        faixas(c, ["#6b563b", "#5d4a33", "#523f2a", "#463523"]);
        px(c, "#7d6647", 0, 0, 32, 3);                                          // tampo iluminado
        for (i = 0; i < 4; i++) px(c, "#4a3a28", 0, 6 + i * 6, 32, 1);          // veios
        px(c, "#33281c", 0, 24, 32, 2);
        px(c, "#33281c", 2, 10, 3, 16); px(c, "#33281c", 27, 10, 3, 16);        // pés
        px(c, "#241b12", 2, 24, 3, 2); px(c, "#241b12", 27, 24, 3, 2);
        if (v === 1) {                                                          // papel sobre a mesa
          px(c, "#ece6d4", 8, 4, 9, 7); px(c, "#c9c2ae", 8, 10, 9, 1);
          px(c, "#8b95a5", 10, 6, 6, 1); px(c, "#8b95a5", 10, 8, 4, 1);
        }
        if (v === 3) {                                                          // ferramenta
          px(c, "#7d8894", 20, 5, 8, 2); px(c, "#565f6a", 26, 4, 3, 4); px(c, "#3a424b", 21, 7, 5, 1);
        }
        break;
      case "console":
        faixas(c, ["#333c47", "#2c343e", "#262d36", "#20262e"]);
        px(c, "#12161c", 3, 3, 26, 13); px(c, "#0c0f13", 4, 4, 24, 11);         // moldura + tela
        px(c, "#123c2e", 5, 5, 22, 9);                                          // fundo da tela
        for (i = 0; i < 5; i++)                                                 // gráfico de barras vivo
          px(c, i === fase % 5 ? "#8fe0aa" : "#3f8a5f", 7 + i * 4, 12 - (2 + ((i * 3 + fase) % 5)), 3, 2 + ((i * 3 + fase) % 5));
        px(c, fase % 2 ? "#f0c46c" : "#8a6a2a", 24, 5, 2, 2);                   // led
        px(c, "#31383f", 2, 18, 28, 11);                                        // painel
        for (i = 0; i < 4; i++) px(c, "#454f5a", 4 + i * 7, 20, 5, 2);
        for (i = 0; i < 4; i++) px(c, fase % 4 === i ? "#6b9cc8" : "#3a4652", 4 + i * 7, 24, 5, 3);
        px(c, "#161b21", 0, 30, 32, 2);
        break;
      case "maquina":
        faixas(c, ["#161b21", "#141920", "#12161c", "#101419"]);
        c.strokeStyle = fase % 2 ? "#e6b850" : "#9a7a30"; c.lineWidth = 2;
        c.beginPath(); c.arc(16, 16, 12, 0, Math.PI * 2); c.stroke();
        c.strokeStyle = fase % 2 ? "#9a7a30" : "#e6b850";
        c.beginPath(); c.arc(16, 16, 7, 0, Math.PI * 2); c.stroke();
        px(c, "#ffe9a8", 14, 14, 4, 4); px(c, "#f0c46c", 13, 13, 2, 2);
        for (i = 0; i < 8; i++) {                                               // faíscas orbitais
          var a = (fase / 4 + i / 8) * Math.PI * 2;
          px(c, "#7fd4ff", Math.round(15 + Math.cos(a) * 14), Math.round(15 + Math.sin(a) * 14), 2, 2);
        }
        break;
      case "porta":
        faixas(c, ["#3d454e", "#39414a", "#343c44", "#2e353c"]);
        px(c, "#20262b", 4, 2, 24, 30);
        px(c, "#465059", 6, 4, 20, 26); px(c, "#525d68", 6, 4, 20, 2);          // folha + luz
        px(c, "#39434c", 8, 8, 16, 9); px(c, "#39434c", 8, 20, 16, 8);          // almofadas
        px(c, "#2b333a", 8, 16, 16, 1);
        px(c, "#f0c46c", 22, 17, 3, 3); px(c, "#8a6a2a", 23, 19, 1, 1);         // maçaneta
        break;
      case "grama":
        faixas(c, ["#46583a", "#415236", "#3a4a30", "#35442c"]);
        for (i = 0; i < 10; i++) {                                              // tufos determinísticos
          x = (i * 13 + v * 7) % 30; y = (i * 11 + v * 5) % 28;
          px(c, "#54683f", x, y, 2, 1); px(c, "#54683f", x + 1, y - 1, 1, 1);
        }
        for (i = 0; i < 6; i++) px(c, "#2c3823", (i * 17 + v * 9) % 31, (i * 7 + 13) % 29, 2, 1);
        if (v === 3) { px(c, "#d8c26c", 9, 9, 2, 2); px(c, "#8a5a3a", 10, 11, 1, 2); }  // flor rara
        break;
      case "terra":
        faixas(c, ["#57493a", "#4f4234", "#473b2d", "#3e3326"]);
        for (i = 0; i < 7; i++) px(c, "#5f5140", (i * 11 + v * 3) % 29, (i * 13 + v * 7) % 30, 2 + (i % 2), 1);
        for (i = 0; i < 5; i++) px(c, "#352b1f", (i * 17 + v * 5) % 30, (i * 9 + 4) % 29, 2, 1);
        break;
      case "asfalto":
        faixas(c, ["#3a3f46", "#373c42", "#33373d", "#2f3339"]);
        dither(c, "#42474f", 0, 2, v);
        for (i = 0; i < 5; i++) px(c, "#282c31", (i * 13 + v * 11) % 30, (i * 17 + v * 3) % 30, 2, 1);
        if (v % 2) px(c, "#23262b", 6, 22, 8, 1);                               // trinca fina
        if (v === 3) {                                                          // bueiro
          px(c, "#22262b", 20, 18, 9, 9); px(c, "#3a4046", 21, 19, 7, 7);
          for (i = 0; i < 3; i++) px(c, "#22262b", 22, 20 + i * 2, 5, 1);
        }
        break;
      case "agua": case "mar":
        faixas(c, ["#1d3d52", "#1b394c", "#193546", "#173140"]);
        for (i = 0; i < 4; i++) {                                               // ondas com espuma
          y = 4 + i * 8 + (i % 2 ? 2 : 0);
          x = ((fase * 3 + i * 9 + v * 4) % 24);
          px(c, "#2a5570", x, y, 10, 2);
          px(c, "#3f7396", x + 1, y, 8, 1);
          px(c, "#9fc6dd", x + 2, y - 1, 3, 1);
        }
        dither(c, "#25506a", 28, 32, fase % 2);
        px(c, "#cfe6f2", (7 + fase * 5 + v * 3) % 28, (6 + v * 7) % 26, 2, 1);   // brilho especular
        break;
      case "ponte_pista_piso":
      case "ponte_pista":
        faixas(c, ["#57503f", "#524b3b", "#4d4638", "#454034"]);
        for (i = 0; i < 4; i++) {                                               // tábuas
          px(c, "#5f5843", 0, i * 8, 32, 2);
          px(c, "#38332a", 0, i * 8 + 6, 32, 1);
        }
        px(c, "#e6b850", 14, 2, 4, 2); px(c, "#e6b850", 14, 28, 4, 2);          // faixa central
        rebite(c, 3, 4); rebite(c, 27, 12); rebite(c, 3, 20); rebite(c, 27, 28);
        break;
      case "guarda_corpo":
        px(c, "#525d68", 0, 10, 32, 2); px(c, "#39434c", 0, 12, 32, 2);         // corrimão
        px(c, "#313a42", 4, 14, 3, 18); px(c, "#313a42", 25, 14, 3, 18);        // montantes
        px(c, "#434c56", 4, 14, 1, 18); px(c, "#434c56", 25, 14, 1, 18);
        px(c, "#39434c", 0, 22, 32, 2);                                         // travessa
        break;
      case "torre":
        px(c, "#39414a", 12, 0, 8, 32); px(c, "#4d5762", 12, 0, 2, 32);         // fuste + luz
        px(c, "#262d33", 18, 0, 2, 32);
        px(c, "#2e353c", 2, 4, 28, 3); px(c, "#2e353c", 5, 16, 22, 3);          // travessas
        px(c, "#20262b", 2, 6, 28, 1); px(c, "#20262b", 5, 18, 22, 1);
        rebite(c, 13, 8); rebite(c, 17, 22);
        break;
      case "aco_chapa":
        faixas(c, ["#6b7581", "#636c78", "#5a636e", "#525a64"]);
        px(c, "#79838f", 0, 0, 32, 2); px(c, "#454d56", 0, 29, 32, 3);
        px(c, "#4a525c", 0, 15, 32, 1);                                         // emenda
        rebite(c, 5, 6); rebite(c, 24, 6); rebite(c, 5, 22); rebite(c, 24, 22);
        if (v === 1) px(c, "#7a5a3a", 20, 10, 4, 2);                            // mancha
        break;
      case "casco_piso":
      case "casco":
        faixas(c, ["#796255", "#6e574d", "#61493f", "#523d34"]);
        px(c, "#86705f", 0, 0, 32, 2);
        px(c, "#463630", 0, 14, 32, 2);                                         // costura de chapas
        rebite(c, 4, 5); rebite(c, 15, 5); rebite(c, 26, 5);
        rebite(c, 9, 22); rebite(c, 20, 22); rebite(c, 29, 22);
        if (v === 2) { px(c, "#8a5a3a", 12, 18, 5, 2); px(c, "#6b3d26", 13, 20, 3, 1); }  // escorrido
        break;
      case "grua":
        px(c, "#8a6a2a", 12, 0, 8, 32); px(c, "#c29a44", 12, 0, 2, 32);         // torre amarela
        px(c, "#5c4418", 18, 0, 2, 32);
        px(c, "#6b5220", 0, 6, 32, 3); px(c, "#8a6a2a", 0, 6, 32, 1);           // lança
        px(c, "#6b5220", 8, 18, 18, 3);
        px(c, "#2b3138", 4, 9, 1, 8); px(c, "#2b3138", 4, 17, 3, 2);            // cabo + gancho
        break;
      case "caixote":
        px(c, "#241a10", 2, 28, 30, 3);                                         // sombra
        faixas(c, ["#7d6340", "#74593a", "#6b5334", "#5c452a"]);
        px(c, "#8d7350", 2, 2, 28, 3);
        px(c, "#54401f", 0, 0, 32, 1); px(c, "#54401f", 0, 15, 32, 2);          // cintas
        px(c, "#54401f", 15, 0, 2, 32);
        px(c, "#3d2e15", 0, 30, 32, 2);
        rebite(c, 3, 3); rebite(c, 27, 3); rebite(c, 3, 26); rebite(c, 27, 26);
        break;
      case "ferrugem":
        faixas(c, ["#6b7581", "#636c78", "#5a636e", "#525a64"]);
        px(c, "#7a4a30", 8, 8, 14, 12); px(c, "#8a5a3a", 10, 9, 11, 8);
        px(c, "#9a6a44", 12, 10, 7, 4); px(c, "#6b3d26", 16, 18, 8, 6);
        dither(c, "#7a4a30", 20, 26, v);
        px(c, "#5c3520", 12, 24, 4, 3);
        break;
      case "tapete":
        faixas(c, ["#4a3a44", "#44353e", "#3e3039", "#382b33"]);
        px(c, "#5a4653", 2, 2, 28, 28); px(c, "#3a2c34", 5, 5, 22, 22);
        px(c, "#4a3a44", 8, 8, 16, 16); px(c, "#d8a23a", 15, 15, 2, 2);         // medalhão
        break;
      case "quadro":
        faixas(c, ["#3d454e", "#39414a", "#343c44", "#2e353c"]);
        px(c, "#161b21", 3, 3, 26, 22); px(c, "#f2ead6", 5, 5, 22, 18);         // papel
        px(c, "#6b9cc8", 7, 7, 8, 6); px(c, "#d8a23a", 17, 8, 8, 2);            // figura + título
        px(c, "#8b95a5", 7, 16, 18, 1); px(c, "#8b95a5", 7, 19, 14, 1);         // linhas de texto
        px(c, "#b8552e", 22, 17, 3, 3);                                         // carimbo
        break;
      default:
        faixas(c, ["#2b323b", "#272d35", "#242a31", "#20252b"]);
    }
  }

  function desenharTileEm(c, id, fase, v) {
    if (!UAI[id]) return tileAF(c, id, fase, v);
    switch (id) {
      case "carpete":     tileCarpete(c, v); break;
      case "piso_epoxi":  tilePisoEpoxi(c, v); break;
      case "parede_tijolo": tileParede(c, v); break;
      case "esteira":     tileEsteira(c, fase); break;
      case "mesa_madeira": tileMesa(c, v); break;
      case "quadro_ind":  tileQuadro(c, v); break;
      case "porta_vidro": tilePortaVidro(c, v); break;
    }
  }
  /* escala em que o cenário é cunhado: a do jogo (1 a 4), inteira */
  function escalaAtual() {
    var e = (w.JOGO && w.JOGO.ESCALA) || 1;
    return Math.min(4, Math.max(1, Math.round(e)));
  }
  /* O tile é cunhado em T×k pixels reais, com o contexto multiplicado por k:
     o desenho continua em coordenadas de 32, e os ajudantes decidem o que
     fazer com o pixel extra (ver K). A chave do cache leva k, porque a
     escala muda quando a janela muda. */
  function tileCv(id, fase, v, k) {
    k = k || escalaAtual();
    var chave = id + "|" + (fase || 0) + "|" + (v || 0) + "|" + k;
    if (cacheTile[chave]) return cacheTile[chave];
    var cv = w.document.createElement("canvas");
    cv.width = T * k; cv.height = T * k;
    var c = cv.getContext("2d");
    c.scale(k, k);
    K = k;
    desenharTileEm(c, id, fase || 0, v || 0);
    K = 1;
    cacheTile[chave] = cv;
    return cv;
  }
  /* o destino continua T×T lógicos: como o contexto do jogo está em ESCALA,
     a fonte de T×k cai 1:1 no pixel real */
  function desenharTile(ctx, id, x, y, t, v) {
    var fase = ANIMADO[id] ? Math.floor((t || 0) * 3) % 4 : 0;
    ctx.drawImage(tileCv(id, fase, (v || 0) % 4), x, y, T, T);
  }

  function objCv(id, fase, k) {
    k = k || escalaAtual();
    var chave = id + "|" + fase + "|" + k;
    if (cacheObj[chave]) return cacheObj[chave];
    var d = OBJETOS[id];
    var cv = w.document.createElement("canvas");
    cv.width = (d.w * T + PAD * 2) * k;
    cv.height = (d.h * T + PAD * 2) * k;
    var c = cv.getContext("2d");
    c.save();
    c.scale(k, k);
    c.translate(PAD, PAD);
    K = k;
    DESENHOS[id](c, fase);
    K = 1;
    c.restore();
    contornar(cv, k);                    // silhueta antes da sombra: a sombra
    var s = SOMBRA[id];                  // é translúcida e não pode ser contornada
    if (s) sombraContato(cv, s[0] + PAD, s[1] + PAD, s[2], s[3], k);
    cacheObj[chave] = cv;
    return cv;
  }
  /* x,y é o canto superior esquerdo do objeto EM PIXELS, alinhado ao tile:
     o contorno e a sombra moram na folga e não deslocam nada */
  function desenharObjeto(ctx, id, x, y, t) {
    if (!OBJETOS[id]) return;
    var fase = OBJ_ANIMADO[id] ? Math.floor((t || 0) * 3) % 4 : 0;
    var k = escalaAtual();
    var cv = objCv(id, fase, k);
    var suave = ctx.imageSmoothingEnabled;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(cv, x - PAD, y - PAD, cv.width / k, cv.height / k);
    ctx.imageSmoothingEnabled = suave;
  }

  w.Cenario = {
    T: T,
    desenharTile: desenharTile,
    tileCv: tileCv,
    desenharObjeto: desenharObjeto,
    objCv: objCv,
    OBJETOS: OBJETOS,
    IDS: IDS,
    escala: escalaAtual
  };
})(window);
