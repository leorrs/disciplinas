/* ============================================================
   UAI-FI, corpo.js
   O motor de personagem, desenhado em 240×360 e entregue em 48×72.

   POR QUE DESENHAR DEZ VEZES MAIOR.
   O sprite original tinha 24×36. Em 48×72 já cabia rosto e dobra de
   roupa, mas ainda era pixel colocado à mão: cada traço custava um
   pixel inteiro, e detalhe fino simplesmente não existia. Em 240×360
   o desenho deixa de ser pixel e passa a ser DESENHO: curva, gradiente,
   fio de cabelo, costura, cadarço, cílio, ruga de tecido. Um traço de
   2 px aqui vale 0,4 px na tela, o que na prática é meio-tom, e é
   disso que sai a impressão de acabamento.

   COMO O TAMANHO NÃO EXPLODE.
   O personagem continua ocupando 48×72 no palco, porque é o que cabe
   ao lado de um tile de 32. O desenho grande é feito num canvas de
   rascunho REAPROVEITADO e reduzido UMA vez, com filtragem de
   qualidade, para o cache no tamanho exato do dispositivo
   (48·ESCALA × 72·ESCALA). Guardar o quadro grande seria pesado, e
   redesenhar a cada quadro seria lento: guarda-se só o reduzido.
   Reduzir de 240 para 96 é supersampling, e é o que dá a borda limpa
   que pixel art na marra não alcança.

   ANIMAÇÃO.
   Ciclo de caminhada de OITO quadros (contato, baixo, passagem, alto,
   e o espelho dos quatro), com o corpo subindo e descendo pela POSE e
   o pé cravado no chão: a perna encurta e estica para compensar. Sem
   isso a figura sobe e desce inteira e a passada vira pulo. Parada tem
   quatro tempos de respiração, e cabelo comprido e saia atrasam em
   relação ao corpo, que é o movimento secundário.
   ============================================================ */
(function (w) {
  "use strict";

  /* tamanho na TELA, em pixels lógicos do jogo */
  var LARG = 48, ALT = 72;
  /* resolução NATIVA de desenho */
  var NAT_LARG = 240, NAT_ALT = 360;
  var K = NAT_LARG / LARG;                 // 5, o fator entre as duas

  var CX = 120;                            // eixo do corpo, na escala nativa
  /* CHAO e a linha do TORNOZELO; PISO e onde a sola do sapato encosta.
     As duas moram aqui em cima porque o quadro da cadeira de rodas as usa, e
     a cadeira e definida ANTES do ciclo de caminhada: declaradas la embaixo,
     PISO nasce NaN e a roda simplesmente nao desenha. */
  var CHAO = 335, PISO = 345;
  var CONTORNO = "rgba(20,13,6,0.85)";

  /* ---------- paletas ----------
     cada material traz base, sombra, luz e um realce, para os gradientes */
  var PELE = [
    { b: "#f6dcc6", s: "#d9b394", l: "#fff2e6", r: "#e9a894", d: "#b98d6e" },
    { b: "#eec9a4", s: "#cfa178", l: "#fbe3ca", r: "#dc9a80", d: "#ac7e56" },
    { b: "#d8a066", s: "#b07a46", l: "#eebd8a", r: "#c07a54", d: "#8f6135" },
    { b: "#b07a4a", s: "#8a5730", l: "#cb9668", r: "#9a5f42", d: "#6d4322" },
    { b: "#8a5a33", s: "#653d1f", l: "#a4733f", r: "#7a4530", d: "#4d2d15" },
    { b: "#5f3d22", s: "#3f2611", l: "#7a512f", r: "#54321f", d: "#2c1a0b" }
  ];
  var CABELO = [
    { b: "#221f24", s: "#0d0c10", l: "#4a4753" },
    { b: "#3f2c1f", s: "#241811", l: "#664c35" },
    { b: "#6f4b30", s: "#432c1a", l: "#9a6d47" },
    { b: "#a5713c", s: "#6e4923", l: "#cb945c" },
    { b: "#d8b25a", s: "#9c7a33", l: "#f0d38c" },
    { b: "#e8e0d0", s: "#b0a795", l: "#fbf7ee" },
    { b: "#8b8f99", s: "#5c6069", l: "#b7bbc4" },
    { b: "#b04a3a", s: "#75281a", l: "#d1775f" }
  ];
  var HIJAB = [
    { b: "#4a5a8a", s: "#2b3760", l: "#6f81b4" },
    { b: "#7a4a6a", s: "#4d2b41", l: "#a2718f" },
    { b: "#3a6a5a", s: "#20463a", l: "#5d9483" },
    { b: "#8a5a3a", s: "#5b3720", l: "#b28058" }
  ];
  var ROUPAS = {
    social:       { b: "#e8edf2", s: "#b9c2ce", l: "#ffffff", cos: "#a9b3c0",
                    c: "#3a4350", cs: "#232a34", cl: "#4f5a69",
                    sap: "#2a231b", det: "#3d5a80" },
    polo:         { b: "#3f6b8a", s: "#28495f", l: "#6c9cba", cos: "#2f5871",
                    c: "#4a4438", cs: "#2f2b22", cl: "#5d5645",
                    sap: "#2a231b", det: "#e8b87b" },
    jaleco_esd:   { b: "#aed2df", s: "#7fa3b3", l: "#d8eef6", cos: "#8fb4c3",
                    c: "#3a4350", cs: "#232a34", cl: "#4f5a69",
                    sap: "#e6e2d8", det: "#3d5a80" },
    uniforme_fab: { b: "#3d6b52", s: "#254936", l: "#5e9a78", cos: "#2d5540",
                    c: "#2d5540", cs: "#1b3527", cl: "#3d6b52",
                    sap: "#2a231b", det: "#c9c2b0" },
    terno:        { b: "#6d5231", s: "#43301a", l: "#946f45", cos: "#543d24",
                    c: "#43301a", cs: "#2a1d10", cl: "#5b422a",
                    sap: "#22190f", det: "#e8edf2" },
    vestido:      { b: "#8a5566", s: "#5c3542", l: "#b17b8d", cos: "#6d4351",
                    c: "#8a5566", cs: "#5c3542", cl: "#b17b8d",
                    sap: "#2a231b", det: "#e8dcc4" }
  };
  var METAL = { b: "#a3acb4", s: "#666e76", l: "#dfe5ea" };

  var ESTILOS = ["raspado", "careca", "curto", "crespo", "cacheado",
                 "longo", "coque", "trancas", "afro", "ondulado"];

  /* ---------- ajudantes de desenho ---------- */
  function curva(c, pts, fechar) {
    /* passa uma curva suave pelos pontos, usando o ponto médio como
       âncora: é o que evita bico em silhueta orgânica */
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length - 1; i++) {
      var mx = (pts[i][0] + pts[i + 1][0]) / 2;
      var my = (pts[i][1] + pts[i + 1][1]) / 2;
      c.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    var u = pts[pts.length - 1];
    c.lineTo(u[0], u[1]);
    if (fechar) c.closePath();
  }

  function elipse(c, x, y, rx, ry, cor) {
    c.fillStyle = cor;
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill();
  }

  function traco(c, pts, larg, cor, alfa) {
    c.save();
    if (alfa !== undefined) c.globalAlpha = alfa;
    c.strokeStyle = cor; c.lineWidth = larg;
    c.lineCap = "round"; c.lineJoin = "round";
    curva(c, pts, false);
    c.stroke();
    c.restore();
  }

  /* Contorna o caminho ATUAL. Quem chama precisa ter acabado de montar um
     caminho: depois de fillRect, que não cria caminho nenhum, isto sai
     contornando a última linha desenhada, e foi assim que apareceu um risco
     preto atravessado nas costas da camisa. */
  function contorno(c, larg) {
    c.strokeStyle = CONTORNO;
    c.lineWidth = larg || 3;
    c.lineJoin = "round";
    c.stroke();
  }
  function retangulo(c, x, y, larg, alt, cor, traco) {
    c.beginPath(); c.rect(x, y, larg, alt);
    c.fillStyle = cor; c.fill();
    if (traco) contorno(c, traco);
  }

  /* volume de um corpo cilíndrico: claro à esquerda, escuro à direita */
  function cilindro(c, x0, x1, y0, y1, m) {
    var g = c.createLinearGradient(x0, 0, x1, 0);
    g.addColorStop(0, m.l);
    g.addColorStop(0.32, m.b);
    g.addColorStop(0.78, m.s);
    g.addColorStop(1, m.cos || m.s);
    return g;
  }

  /* ---------- cabeça ----------
     Marcos verticais, na escala nativa: topo do crânio em `topo`, olhos a
     55% da altura, queixo 90 abaixo do topo. */
  var CAB_ALT = 90, CAB_RX = 42;

  function cabeca(c, av, topo, vista, exp) {
    var p = PELE[av.pele || 0];
    var cy = topo + 40;
    var rx = vista === "perfil" ? CAB_RX - 5 : CAB_RX;
    var olhoY = topo + 50;
    var queixo = topo + CAB_ALT;

    /* Silhueta. De frente é um crânio que afunila no queixo. De perfil NÃO
       é a mesma forma com o rosto virado, que foi o primeiro erro: é outra
       linha, com testa, entalhe entre sobrancelha e nariz, ponta do nariz,
       filtro, lábio e queixo. Sem esse recorte a vista lateral continua
       lendo como vista de frente com um olho só. */
    var bx = CX - 5;
    c.save();
    if (vista === "perfil") {
      curva(c, [
        [bx - 36, cy - 2], [bx - 35, cy - 26], [bx - 16, topo - 2],
        [bx + 12, topo + 2], [bx + 28, cy - 20],
        [bx + 32, cy - 8],                       // arco da sobrancelha
        [bx + 28, cy - 1], [bx + 29, cy + 2],    // entalhe, raso
        [bx + 39, cy + 12], [bx + 38, cy + 15],  // ponta do nariz
        [bx + 28, cy + 18],                      // base do nariz
        [bx + 31, cy + 23],                      // lábio de cima
        [bx + 26, cy + 28],                      // boca
        [bx + 30, cy + 33],                      // lábio de baixo
        [bx + 27, queixo - 7], [bx + 9, queixo + 2],   // queixo
        [bx - 14, cy + 34], [bx - 32, cy + 14], [bx - 36, cy - 2]
      ], true);
    } else {
      curva(c, [
        [CX - rx, cy - 6], [CX - rx - 2, cy - 26], [CX - rx * 0.72, topo + 2],
        [CX, topo - 4], [CX + rx * 0.72, topo + 2], [CX + rx + 2, cy - 26],
        [CX + rx, cy - 6], [CX + rx * 0.86, cy + 22], [CX + rx * 0.5, queixo - 6],
        [CX, queixo + 2], [CX - rx * 0.5, queixo - 6], [CX - rx * 0.86, cy + 22],
        [CX - rx, cy - 6]
      ], true);
    }
    var gp = c.createRadialGradient(CX - rx * 0.42, cy - 26, 6, CX, cy, rx * 1.75);
    gp.addColorStop(0, p.l); gp.addColorStop(0.42, p.b);
    gp.addColorStop(0.82, p.s); gp.addColorStop(1, p.d);
    c.fillStyle = gp; c.fill();
    contorno(c, 3);
    c.clip();

    /* maçã do rosto e sombra sob o queixo, dentro do recorte da cabeça */
    /* de frente a sombra fica do lado oposto à luz; de perfil ela fica na
       NUCA, senão escurece justamente a face que se quer ver */
    c.globalAlpha = 0.26;
    if (vista === "perfil") {
      c.globalAlpha = 0.2;
      elipse(c, bx - 30, cy + 4, 11, 30, p.s);
      c.globalAlpha = 0.24;
      elipse(c, bx + 4, queixo - 8, 16, 7, p.s);
    } else {
      elipse(c, CX + rx * 0.72, cy + 10, rx * 0.4, 24, p.s);
      elipse(c, CX, queixo - 2, rx * 0.5, 9, p.s);
    }
    c.globalAlpha = 1;
    c.restore();

    /* orelhas */
    c.save();
    if (vista === "frente") {
      elipse(c, CX - rx + 3, cy + 5, 4.5, 9, p.s);
      elipse(c, CX + rx - 3, cy + 5, 4.5, 9, p.b);
      elipse(c, CX + rx - 3, cy + 5, 2, 5, p.s);
      if (av.brinco) {
        elipse(c, CX - rx + 3, cy + 14, 3, 3, "#e8c46c");
        elipse(c, CX + rx - 3, cy + 14, 3, 3, "#e8c46c");
      }
    } else if (vista === "perfil") {
      /* De perfil a orelha NÃO é um disco com contorno: nesta escala isso
         vira uma mancha clara com anel escuro no meio da bochecha, que foi
         exatamente o que apareceu. É um "C" de sombra e um vinco por dentro,
         encostado na altura dos olhos, como numa cabeça de verdade. */
      c.save();
      c.lineCap = "round"; c.strokeStyle = p.s;
      c.globalAlpha = 0.6; c.lineWidth = 3.2; c.strokeStyle = p.d;
      c.beginPath();
      c.arc(CX - 17, cy + 3, 7, -Math.PI * 0.7, Math.PI * 0.8);
      c.stroke();
      c.globalAlpha = 0.3; c.lineWidth = 1.8; c.strokeStyle = p.s;
      c.beginPath();
      c.arc(CX - 16, cy + 3, 3.2, -Math.PI * 0.55, Math.PI * 0.6);
      c.stroke();
      c.restore();
      if (av.brinco) elipse(c, CX - 17, cy + 11, 2.6, 2.6, "#e8c46c");
    }
    c.restore();

    if (vista === "costas") {
      /* De costas não há rosto para dar profundidade, então a nuca precisa
         de sombra: sem ela o crânio e o pescoço lêem como uma mancha clara
         única, do tamanho de um rosto virado. */
      c.save();
      c.globalAlpha = 0.42;
      elipse(c, CX, queixo - 6, rx * 0.7, 12, p.s);
      c.globalAlpha = 0.28;
      elipse(c, CX, queixo - 14, rx * 0.5, 8, p.d);
      c.restore();
      return;
    }

    var cab = CABELO[(av.cabelo && av.cabelo.cor) || 0];
    if (vista === "frente") {
      olho(c, CX - 15, olhoY, p, exp, 1);
      olho(c, CX + 15, olhoY, p, exp, 1);
      sobrancelha(c, CX - 16, olhoY - 14, cab, 1);
      sobrancelha(c, CX + 16, olhoY - 14, cab, -1);
      nariz(c, CX, olhoY + 15, p);
      boca(c, CX, olhoY + 22, p, exp);
      /* rubor, bem de leve */
      c.save(); c.globalAlpha = 0.2;
      elipse(c, CX - 24, olhoY + 12, 10, 6, p.r);
      elipse(c, CX + 24, olhoY + 12, 10, 6, p.r);
      c.restore();
    } else {
      olho(c, CX + 8, olhoY, p, exp, 0.7);
      sobrancelha(c, CX + 9, olhoY - 14, cab, -1);
      /* asa do nariz e canto da boca, o resto do rosto já está na silhueta */
      c.save(); c.globalAlpha = 0.35;
      traco(c, [[CX + 14, olhoY + 11], [CX + 18, olhoY + 14]], 2.2, p.s);
      c.restore();
      traco(c, [[CX + 8, olhoY + 21], [CX + 17, olhoY + 22]], 2.4, "#7a4038", 0.75);
    }
  }

  function olho(c, x, y, p, exp, escala) {
    var rx = 8.6 * escala, ry = 6.4;
    if (exp === "fechado") {
      traco(c, [[x - rx, y], [x, y + 3], [x + rx, y]], 3, p.d, 0.9);
      return;
    }
    c.save();
    /* branco do olho */
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = "#f7f3ea"; c.fill();
    c.clip();
    /* íris com gradiente, pupila e brilho */
    var g = c.createRadialGradient(x - 2, y - 2, 1, x, y, 7);
    g.addColorStop(0, "#6b4a2a"); g.addColorStop(1, "#2b1c10");
    c.fillStyle = g;
    c.beginPath(); c.arc(x, y + 1, 5, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#140d06";
    c.beginPath(); c.arc(x, y + 1, 2.3, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#ffffff";
    c.beginPath(); c.arc(x - 2, y - 1.8, 1.6, 0, Math.PI * 2); c.fill();
    /* sombra da pálpebra por dentro */
    c.globalAlpha = 0.28; c.fillStyle = p.d;
    c.fillRect(x - rx, y - ry, rx * 2, 3.2);
    c.restore();
    /* linha dos cílios, mais grossa em cima */
    traco(c, [[x - rx, y - 1.5], [x, y - ry + 0.5], [x + rx, y - 1.5]], 2.6, "#2b1c10", 0.92);
    traco(c, [[x - rx * 0.7, y + ry - 1], [x + rx * 0.7, y + ry - 1]], 1.3, p.d, 0.5);
  }

  function sobrancelha(c, x, y, k, lado) {
    c.save();
    c.strokeStyle = k.s; c.lineWidth = 3.6; c.lineCap = "round";
    c.beginPath();
    c.moveTo(x - 10 * lado, y + 3);
    c.quadraticCurveTo(x, y - 3, x + 10 * lado, y + 1);
    c.stroke();
    /* alguns fios soltos, que é o que só existe nesta resolução */
    c.lineWidth = 1.4; c.globalAlpha = 0.75; c.strokeStyle = k.l;
    for (var i = -2; i <= 2; i++) {
      c.beginPath();
      c.moveTo(x + i * 4 * lado, y + 2);
      c.lineTo(x + i * 4 * lado + 1.6 * lado, y - 1.6);
      c.stroke();
    }
    c.restore();
  }

  function nariz(c, x, y, p) {
    c.save();
    c.globalAlpha = 0.42;
    traco(c, [[x - 4, y - 8], [x - 5.5, y + 1], [x - 7, y + 6]], 2.4, p.s);
    c.globalAlpha = 0.3;
    traco(c, [[x + 3, y - 8], [x + 4.5, y + 3]], 2, p.l);
    c.globalAlpha = 0.7;
    elipse(c, x - 4.5, y + 6, 1.8, 1.2, p.d);
    elipse(c, x + 4.5, y + 6, 1.8, 1.2, p.d);
    c.restore();
  }

  function boca(c, x, y, p, exp) {
    var lab = "#9a5a52", esc = "#6f3a35";
    c.save();
    if (exp === "feliz") {
      c.fillStyle = esc;
      c.beginPath();
      c.moveTo(x - 14, y - 2);
      c.quadraticCurveTo(x, y + 11, x + 14, y - 2);
      c.quadraticCurveTo(x, y + 2, x - 14, y - 2);
      c.fill();
      c.fillStyle = "#f6efe0";
      c.beginPath();
      c.moveTo(x - 10, y + 1);
      c.quadraticCurveTo(x, y + 6, x + 10, y + 1);
      c.quadraticCurveTo(x, y + 2, x - 10, y + 1);
      c.fill();
    } else if (exp === "triste") {
      traco(c, [[x - 11, y + 4], [x, y - 1], [x + 11, y + 4]], 2.6, esc);
    } else {
      traco(c, [[x - 11, y], [x, y + 2.5], [x + 11, y]], 2.8, esc, 0.95);
      c.globalAlpha = 0.22;
      traco(c, [[x - 8, y + 5], [x, y + 6], [x + 8, y + 5]], 3, lab);
    }
    c.restore();
  }

  /* ---------- cabelo ----------
     O plano de trás é volume; o da frente é calota, franja e FIOS. Os fios
     individuais são o detalhe que só a resolução nativa alta permite. */
  /* ---------- a silhueta do cabelo DE PERFIL ----------
     O crânio de perfil é outra forma: nasce em bx-36 (nuca), sobe até topo e
     desce pela testa até a sobrancelha, em bx+31. Até 08/09/2026 o cabelo era
     desenhado centrado em CX nas três vistas, então de lado ele inchava para os
     dois lados e AVANÇAVA SOBRE O ROSTO, cobrindo testa, olho e maçã. Esta
     função devolve o caminho que acompanha o crânio: `folga` é o quanto o
     penteado infla além dele (0 no colado, 18 no afro), e a frente sempre morre
     na linha da testa, nunca depois. Portado do pack de Análise de Falhas. */
  function perfilCalota(c, topo, folga, ateNuca) {
    var cy = topo + 40, testa = topo + 30, bx = CX - 5;
    var f = folga || 0;
    var pts = [
      [bx - 36 - f, cy + 2],                 // nuca, na altura da orelha
      [bx - 39 - f, cy - 26],                // curva de trás do crânio
      [bx - 16, topo - 4 - f],               // alto de trás
      [bx + 12, topo - f],                   // alto da frente
      [bx + 25 + f * 0.35, cy - 22],         // testa
      [bx + 21, testa - 8],                  // ponta da franja, antes do olho
      [bx + 2, testa - 16],                  // volta para dentro
      [bx - 16, cy - 10]
    ];
    if (ateNuca) {                           // desce pela nuca, atrás da orelha
      pts.push([bx - 26, cy + 20], [bx - 34 - f, cy + 16], [bx - 36 - f, cy + 2]);
    } else {
      pts.push([bx - 30, cy + 6], [bx - 36 - f, cy + 2]);
    }
    curva(c, pts, true);
  }

  function cabeloTras(c, av, topo, vista, bal) {
    if (av.hijab) { hijabTras(c, av, topo, vista); return; }
    var e = ESTILOS[(av.cabelo && av.cabelo.estilo) || 0];
    var k = CABELO[(av.cabelo && av.cabelo.cor) || 0];
    var cy = topo + 40;
    var sw = (bal || 0) * 7;
    var bxp = CX - 5;                        // eixo do crânio de perfil
    if (e === "careca" || e === "raspado" || e === "curto") return;

    c.save();
    /* De perfil a massa de cachos é uma bola ATRÁS da linha do rosto, e não
       um círculo centrado no corpo: encolhe, recua e ganha altura.
       Quem manda no número é a testa, em bx+28, ou seja CX+23: a borda
       direita da bola tem de morrer antes dela, senão sobra cabelo boiando
       à frente do nariz, que é o defeito que esta volta corrige. */
    if (vista === "perfil" && (e === "afro" || e === "crespo" || e === "cacheado")) {
      var cxp = e === "afro" ? CX - 20 : (e === "cacheado" ? CX - 18 : CX - 16);
      var rxp = e === "afro" ? 46 : (e === "cacheado" ? 40 : 35);
      var ryp = e === "afro" ? 44 : (e === "cacheado" ? 38 : 34);
      var cyp = e === "afro" ? cy - 14 : (e === "cacheado" ? cy - 12 : cy - 10);
      volumeCacho(c, cxp, cyp, rxp, ryp, k);
    } else if (e === "afro") {
      volumeCacho(c, CX, cy - 12, 66, 58, k);
    } else if (e === "crespo") {
      volumeCacho(c, CX, cy - 6, 50, 46, k);
    } else if (e === "cacheado") {
      volumeCacho(c, CX, cy, 56, 52, k);
    } else if (e === "ondulado") {
      /* mesma regra do cacho: de lado a massa recua para trás da testa */
      elipse(c, vista === "perfil" ? bxp - 11 : CX, cy + 6,
             vista === "perfil" ? 36 : 50, 50, k.b);
    } else if (e === "longo") {
      c.fillStyle = k.b;
      if (vista === "perfil") {
        /* de lado a massa é estreita e fica ATRÁS, não dos dois lados */
        curva(c, [
          [CX - 44, cy - 30], [CX - 50 + sw, cy + 20], [CX - 44 + sw * 1.4, cy + 78],
          [CX - 8, cy + 84], [CX + 10 + sw, cy + 40],
          [CX + 16, cy - 20], [CX - 12, cy - 44], [CX - 44, cy - 30]
        ], true);
      } else {
        curva(c, [
          [CX - 48, cy - 30], [CX - 54 + sw, cy + 20], [CX - 50 + sw * 1.4, cy + 78],
          [CX, cy + 92], [CX + 50 + sw * 1.4, cy + 78], [CX + 54 + sw, cy + 20],
          [CX + 48, cy - 30], [CX, cy - 46], [CX - 48, cy - 30]
        ], true);
      }
      c.fill(); contorno(c, 3);
      c.save(); c.clip(); fios(c, CX, cy, 48, 80, k, sw); c.restore();
    } else if (e === "coque") {
      /* de perfil o coque fica ATRÁS do alto da cabeça, não em cima dela */
      var qx = vista === "perfil" ? bxp - 22 : CX;
      var qy = vista === "perfil" ? topo - 4 : topo - 12;
      c.beginPath(); c.ellipse(qx, qy, 26, 22, 0, 0, Math.PI * 2);
      c.fillStyle = k.b; c.fill(); contorno(c, 3);
      c.save(); c.clip(); fios(c, qx, qy, 22, 14, k, 0); c.restore();
    } else if (e === "trancas" && vista === "perfil") {
      /* DE PERFIL as tranças são um feixe de quatro, todo atrás da cabeça.
         Espalhá-las em nove colunas, como na vista de frente, punha metade
         delas por cima do rosto e a outra metade voando para fora do corpo,
         que era o efeito de leque do editor. */
      var stp = (bal || 0) * 9;
      for (var j = -1; j <= 2; j++) {
        var xj = bxp - 24 + j * 9;
        c.save();
        c.strokeStyle = k.b; c.lineWidth = 10; c.lineCap = "round";
        c.beginPath();
        c.moveTo(xj, cy - 24);
        c.quadraticCurveTo(xj - 6 + stp * 0.4, cy + 34, xj - 2 + stp, cy + 82);
        c.stroke();
        c.strokeStyle = k.s; c.lineWidth = 2.4; c.globalAlpha = 0.7;
        for (var tj = 0; tj < 5; tj++) {
          var yj = cy - 8 + tj * 20 + (j % 2 ? 7 : 0);
          c.beginPath();
          c.moveTo(xj - 3, yj); c.lineTo(xj + 3, yj + 2.5);
          c.stroke();
        }
        c.restore();
        elipse(c, xj - 2 + stp, cy + 84, 3.2, 3.2, "#c9962e");
      }
      /* A mecha da frente NÃO mora aqui. Desenhada neste plano ela caía
         atrás do crânio e sumia inteira, porque de lado o rosto ocupa toda
         a faixa em que ela desce. De perfil as tranças se dizem pelo feixe
         atrás, pelos sulcos na calota e pela costeleta (cabeloFrente). */
    } else if (e === "trancas") {
      var st = (bal || 0) * 9;
      c.fillStyle = k.b;
      for (var i = -4; i <= 4; i++) {
        /* A trança tem de NASCER NO COURO. Com todas partindo da mesma
           altura, as duas das pontas começavam em CX±44, fora do crânio, e
           apareciam como dois tufos espetados nos cantos de cima da cabeça.
           Agora a linha de partida acompanha a curva: quanto mais para
           fora, mais baixo o ponto de saída. */
        var x = CX + i * 10;
        var y0 = cy - 26 + Math.abs(i) * Math.abs(i) * 1.9;
        c.save();
        c.strokeStyle = k.b; c.lineWidth = 9; c.lineCap = "round";
        c.beginPath();
        c.moveTo(x, y0);
        c.quadraticCurveTo(x * 0.55 + CX * 0.45 + st * 0.4, cy + 34,
                           x * 0.7 + CX * 0.3 + st, cy + 82);
        c.stroke();
        c.strokeStyle = k.s; c.lineWidth = 2.4; c.globalAlpha = 0.7;
        /* os traços da trança precisam de altura DESENCONTRADA: alinhados,
           nove tranças viram uma linha horizontal atravessando a cabeça */
        for (var t = 0; t < 5; t++) {
          var yy = y0 + 16 + t * 20 + (i % 2 ? 7 : 0);
          c.beginPath();
          c.moveTo(x - 3, yy); c.lineTo(x + 3, yy + 2.5);
          c.stroke();
        }
        c.restore();
      }
      for (i = -4; i <= 4; i++) {
        elipse(c, (CX + i * 10) * 0.7 + CX * 0.3 + st, cy + 84, 3.2, 3.2, "#c9962e");
      }
    }
    c.restore();
  }

  /* Massa de cachos: círculos sobrepostos com semente fixa, e não ruído.
     `semAro` desliga o contorno da elipse. Vale para a massa que entra
     DENTRO de outra já contornada, como a nuca do afro visto de costas:
     com o aro ligado a elipse de dentro risca um arco preto no meio do
     penteado, que lê como emenda de duas peças. */
  function volumeCacho(c, x, y, rx, ry, k, semAro) {
    var s = 12345;
    function r() { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }
    c.save();
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = k.b; c.fill();
    if (!semAro) contorno(c, 3);
    c.clip();                       // sem isto, o cacho vira espinho
    for (var i = 0; i < 46; i++) {
      var a = r() * Math.PI * 2, d = Math.sqrt(r());
      var px = x + Math.cos(a) * rx * d * 0.92;
      var py = y + Math.sin(a) * ry * d * 0.92;
      c.globalAlpha = 0.5;
      elipse(c, px, py, 7 + r() * 5, 7 + r() * 5,
             (px - x) + (py - y) < -10 ? k.l : k.s);
    }
    c.restore();
  }

  /* Fios, o detalhe que separa cabelo de capacete. Quem chama TEM de
     recortar antes: solto, o fio sai da cabeça e vira espinho de porco. */
  function fios(c, x, y, larg, alt, k, sw) {
    c.save();
    c.globalAlpha = 0.4;
    c.strokeStyle = k.l; c.lineWidth = 1.2; c.lineCap = "round";
    /* muitos fios finos e curtos lêem como cabelo; poucos e longos lêem
       como risco de caneta, que foi o que apareceu na primeira volta */
    for (var i = -13; i <= 13; i++) {
      c.beginPath();
      c.moveTo(x + i * larg / 15, y - alt * 0.5);
      c.quadraticCurveTo(x + i * larg / 13 + sw * 0.5, y - alt * 0.05,
                         x + i * larg / 11 + sw, y + alt * 0.45);
      c.stroke();
    }
    c.restore();
  }

  function cabeloFrente(c, av, topo, vista, bal) {
    if (av.hijab) { hijabFrente(c, av, topo, vista); return; }
    var e = ESTILOS[(av.cabelo && av.cabelo.estilo) || 0];
    var k = CABELO[(av.cabelo && av.cabelo.cor) || 0];
    if (e === "careca") return;
    var cy = topo + 40, testa = topo + 30;
    var rx = vista === "perfil" ? CAB_RX - 4 : CAB_RX + 2;

    c.save();

    /* ---------- DE PERFIL o cabelo tem silhueta própria ----------
       Recuar 5 px a calota de frente não resolvia: a meia elipse continuava
       centrada no corpo e larga como a vista frontal, então avançava sobre
       testa, olho e maçã. Aqui o penteado é recortado pelo crânio de perfil
       (perfilCalota), com a frente morrendo na linha da testa. Cada família
       de estilo só escolhe quanto inflar e que textura vai por dentro. */
    if (vista === "perfil") {
      var folga = { afro: 18, cacheado: 11, crespo: 8, ondulado: 5, longo: 4,
                    curto: 2, raspado: 0, careca: 0, coque: 3, trancas: 6 }[e];
      if (folga === undefined) folga = 3;
      var ateNuca = e !== "raspado" && e !== "curto";
      perfilCalota(c, topo, folga, ateNuca);
      var gp = c.createLinearGradient(CX - 45, 0, CX + 30, 0);
      gp.addColorStop(0, k.s); gp.addColorStop(0.45, k.b); gp.addColorStop(1, k.l);
      c.fillStyle = gp; c.fill(); contorno(c, 3);
      c.save();
      perfilCalota(c, topo, folga, ateNuca); c.clip();
      if (e === "afro" || e === "crespo" || e === "cacheado") {
        volumeCacho(c, CX - 15, cy - 16, 46 + folga, 42 + folga, k);
      } else if (e === "trancas") {
        /* de lado a trança não é textura de fio, é sulco: linhas grossas
           correndo da testa para a nuca, que é como a trança rente ao couro
           realmente se lê de perfil */
        c.strokeStyle = k.s; c.lineWidth = 3.4; c.lineCap = "round";
        c.globalAlpha = 0.75;
        for (var tr = 0; tr < 5; tr++) {
          var ty = topo + 2 + tr * 11;
          c.beginPath();
          c.moveTo(CX - 48, ty + 16);
          c.quadraticCurveTo(CX - 12, ty - 6, CX + 24, ty + 6);
          c.stroke();
        }
        c.globalAlpha = 1;
      } else {
        fios(c, CX - 12, topo + 14, 60, 40, k, 0);
        /* mecha de luz correndo do alto para a testa, que é o que dá direção
           ao penteado visto de lado */
        c.globalAlpha = 0.5; c.fillStyle = k.l;
        c.beginPath();
        c.moveTo(CX - 26, topo + 4);
        c.quadraticCurveTo(CX - 2, topo - 6, CX + 16, topo + 12);
        c.quadraticCurveTo(CX - 6, topo + 10, CX - 26, topo + 4);
        c.fill();
        c.globalAlpha = 1;
      }
      c.restore();
      /* Costeleta, a ponta de cabelo que desce à FRENTE DA ORELHA.
         O rosto de perfil é apertado: a orelha está em CX-15 e o olho em
         CX+13, com a sobrancelha logo acima. Qualquer peça posta entre 0 e
         +20 cai em cima do olho. A faixa livre é a do couro, de CX-11 a
         CX-5, colada na borda da orelha. */
      if (e !== "raspado" && e !== "careca") {
        c.fillStyle = k.s;
        c.beginPath();
        c.moveTo(CX - 11, cy - 10);
        c.quadraticCurveTo(CX - 5, cy + 1, CX - 8, cy + 12);
        c.quadraticCurveTo(CX - 12, cy + 1, CX - 11, cy - 10);
        c.fill();
      }
      c.restore();
      return;
    }

    if (e === "afro" || e === "crespo" || e === "cacheado") {
      var raio = e === "afro" ? 60 : (e === "cacheado" ? 52 : 47);
      /* Só o que cobre a testa, SEM contorno: a massa e o contorno já
         vieram do plano de trás, e somar os dois desenha um anel preto em
         volta da cabeça, que lê como capacete. */
      c.beginPath();
      if (vista === "costas") {
        /* DE COSTAS não há testa para o cabelo morrer: a meia elipse deixava
           a metade de baixo do crânio em cor de pele, e aquele oval claro
           lia como um rosto virado para trás. Aqui a massa fecha na nuca. */
        c.ellipse(CX, cy - 14, raio, raio * 0.86, 0, Math.PI, Math.PI * 2);
        c.lineTo(CX + raio, cy + 16);
        c.quadraticCurveTo(CX, cy + 46, CX - raio, cy + 16);
      } else {
        c.ellipse(CX, cy - 14, raio, raio * 0.86, 0, Math.PI, Math.PI * 2);
        c.quadraticCurveTo(CX, testa + 8, CX - raio, testa - 6);
      }
      c.closePath();
      c.fillStyle = k.b; c.fill();
      c.save(); c.clip();
      volumeCacho(c, CX, cy - 26, raio - 4, raio * 0.6, k, vista === "costas");
      if (vista === "costas") volumeCacho(c, CX, cy + 6, raio - 6, raio * 0.6, k, true);
      c.restore();
    } else {
      /* Calota: meia elipse que morre na linha da testa. A franja cai
         torta de propósito, com o lado da risca mais baixo: reta dos dois
         lados vira tigela, e tigela é o que faz cabelo virar capacete. */
      var calota = function () {
        c.beginPath();
        c.ellipse(CX, cy - 8, rx, 46, 0, Math.PI, Math.PI * 2);
        if (vista === "costas") {
          /* De costas não há testa: o cabelo desce até a nuca. Parava em
             cy+33 e deixava um crescente de pele entre ele e o pescoço, que
             de longe lia como um rosto virado para trás. */
          c.lineTo(CX + rx, cy + 32);
          c.quadraticCurveTo(CX, cy + 56, CX - rx, cy + 32);
        } else {
          c.lineTo(CX + rx, testa - 4);
          c.quadraticCurveTo(CX + 8, testa + (e === "raspado" ? 2 : 12),
                             CX - rx, testa - 10);
        }
        c.closePath();
      };
      calota();
      var gc = c.createLinearGradient(CX - rx, 0, CX + rx, 0);
      gc.addColorStop(0, k.l); gc.addColorStop(0.4, k.b); gc.addColorStop(1, k.s);
      c.fillStyle = gc; c.fill(); contorno(c, 3);

      if (e === "curto" || e === "ondulado") {
        /* Mecha de cima, pintada como LUZ e sem contorno. Com contorno ela
           virava um risco atravessado no cabelo, lendo como penteado colado. */
        c.save(); c.globalAlpha = 0.55;
        c.fillStyle = k.l;
        c.beginPath();
        c.moveTo(CX - 26, topo + 6);
        c.quadraticCurveTo(CX - 10, topo - 12, CX + 12, topo + 1);
        c.quadraticCurveTo(CX - 6, topo + 8, CX - 26, topo + 6);
        c.fill();
        c.restore();
      }
      if (e === "longo" || e === "ondulado") {
        c.fillStyle = k.b;
        var sw = (bal || 0) * 6;
        c.beginPath();
        c.moveTo(CX - rx + 2, cy - 20);
        c.quadraticCurveTo(CX - rx - 8 + sw, cy + 30, CX - rx + 2 + sw, cy + 66);
        c.lineTo(CX - rx + 16 + sw, cy + 62);
        c.quadraticCurveTo(CX - rx + 14, cy + 20, CX - rx + 14, cy - 18);
        c.closePath(); c.fill(); contorno(c, 2.5);
        /* de perfil a mecha da frente cairia em cima do rosto */
        if (vista !== "perfil") {
          c.beginPath();
          c.moveTo(CX + rx - 2, cy - 20);
          c.quadraticCurveTo(CX + rx + 8 + sw, cy + 30, CX + rx - 2 + sw, cy + 66);
          c.lineTo(CX + rx - 16 + sw, cy + 62);
          c.quadraticCurveTo(CX + rx - 14, cy + 20, CX + rx - 14, cy - 18);
          c.closePath(); c.fill(); contorno(c, 2.5);
        }
      }
      if (e === "trancas") {
        c.strokeStyle = k.s; c.lineWidth = 2.6; c.globalAlpha = 0.8;
        for (var i = -3; i <= 3; i++) {
          c.beginPath();
          c.moveTo(CX + i * 11, topo - 2);
          c.lineTo(CX + i * 12, testa);
          c.stroke();
        }
        c.globalAlpha = 1;
      }
      c.save(); calota(); c.clip();
      fios(c, CX, topo + 10, rx * 1.4, 30, k, 0);
      c.restore();
    }
    c.restore();
  }

  /* Monta um caminho fechado passando suave pelos pontos. Serve para o anel
     do hijab, em que o contorno de fora e a abertura do rosto precisam estar
     no MESMO caminho, para o preenchimento par-ímpar abrir o buraco. */
  function caminhoDe(c, pts) {
    c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length - 1; i++) {
      c.quadraticCurveTo(pts[i][0], pts[i][1],
        (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
    }
    c.closePath();
  }

  function hijabTras(c, av, topo, vista) {
    var h = HIJAB[av.corHijab || 0];
    var cy = topo + 44;
    c.save();
    c.beginPath();
    if (vista === "perfil") {
      /* de lado o volume fica ATRÁS da cabeça, não dos dois lados */
      caminhoDe(c, [
        [CX - 50, cy - 20], [CX - 56, cy + 26], [CX - 48, cy + 74],
        [CX - 10, cy + 82], [CX + 12, cy + 40], [CX + 16, cy - 16],
        [CX - 12, cy - 44], [CX - 50, cy - 20]
      ]);
    } else {
      caminhoDe(c, [
        [CX - 52, cy - 20], [CX - 58, cy + 30], [CX - 52, cy + 78],
        [CX, cy + 88], [CX + 52, cy + 78], [CX + 58, cy + 30],
        [CX + 52, cy - 20], [CX, cy - 46], [CX - 52, cy - 20]
      ]);
    }
    c.fillStyle = h.s; c.fill(); contorno(c, 3);
    c.restore();
  }

  function hijabFrente(c, av, topo, vista) {
    var h = HIJAB[av.corHijab || 0];
    var cy = topo + 40, queixo = topo + CAB_ALT;
    var bx = CX - 5;                       // eixo do crânio no perfil
    c.save();

    /* De costas não há rosto: o pano cobre a cabeça inteira. Sem este caso,
       sobrava um oval de pele no lugar da nuca. */
    if (vista === "costas") {
      c.beginPath();
      caminhoDe(c, [
        [CX - 50, cy + 16], [CX - 52, cy - 24], [CX - 30, topo - 14],
        [CX, topo - 20], [CX + 30, topo - 14], [CX + 52, cy - 24],
        [CX + 50, cy + 16], [CX + 44, queixo + 8], [CX, queixo + 20],
        [CX - 44, queixo + 8], [CX - 50, cy + 16]
      ]);
      var gc = c.createLinearGradient(CX - 50, 0, CX + 50, 0);
      gc.addColorStop(0, h.b); gc.addColorStop(0.5, h.s); gc.addColorStop(1, h.s);
      c.fillStyle = gc; c.fill(); contorno(c, 3);
      traco(c, [[CX - 16, topo + 6], [CX, topo + 2], [CX + 16, topo + 6]],
            3, h.l, 0.3);
      c.restore();
      return;
    }

    /* PERFIL: aqui o pano NÃO é anel. Um anel de regra par-ímpar depende de
       a abertura casar com o rosto, e a abertura da vista de frente, colada
       no perfil, corta a cara no meio e deixa a pessoa embrulhada. De lado
       basta uma forma SÓLIDA cobrindo nuca, coroa e a faixa sob o queixo: o
       rosto fica livre por não ser coberto, já que o pano vem depois dele. */
    if (vista === "perfil") {
      c.beginPath();
      caminhoDe(c, [
        [bx + 20, cy - 26],                 // pano começa acima da testa
        [bx + 12, topo + 8],                // borda descendo na frente
        [bx - 4, cy + 10],                  // passa à frente da orelha
        [bx + 2, cy + 34],
        [bx + 24, queixo + 4],              // fecha sob o queixo
        [bx - 6, queixo + 20],              // desce para o pescoço
        [bx - 44, queixo + 2],              // nuca
        [bx - 50, cy - 18],
        [bx - 28, topo - 16],               // alto do crânio
        [bx + 2, topo - 18],
        [bx + 20, cy - 26]
      ]);
      var gp2 = c.createLinearGradient(bx - 50, 0, bx + 24, 0);
      gp2.addColorStop(0, h.s); gp2.addColorStop(0.55, h.b);
      gp2.addColorStop(1, h.l);
      c.fillStyle = gp2; c.fill(); contorno(c, 3);
    } else {
      /* De frente o pano é um ANEL: contorno de fora e abertura do rosto no
         MESMO caminho, com preenchimento par-ímpar. Recortar a abertura
         depois, com `destination-out`, apagava o rosto de baixo. */
      c.beginPath();
      caminhoDe(c, [
        [CX - 50, cy + 20], [CX - 52, cy - 22], [CX - 30, topo - 12],
        [CX, topo - 18], [CX + 30, topo - 12], [CX + 52, cy - 22],
        [CX + 50, cy + 20], [CX + 44, queixo + 6], [CX, queixo + 18],
        [CX - 44, queixo + 6], [CX - 50, cy + 20]
      ]);
      caminhoDe(c, [
        [CX - 34, cy + 4], [CX - 32, topo + 16], [CX, topo + 8],
        [CX + 32, topo + 16], [CX + 34, cy + 4], [CX + 26, queixo - 6],
        [CX, queixo + 2], [CX - 26, queixo - 6], [CX - 34, cy + 4]
      ]);
      var gh = c.createLinearGradient(CX - 50, 0, CX + 50, 0);
      gh.addColorStop(0, h.l); gh.addColorStop(0.42, h.b); gh.addColorStop(1, h.s);
      c.fillStyle = gh;
      c.fill("evenodd");
      contorno(c, 3);
    }

    /* vinco na testa e dobra caindo sobre o ombro */
    if (vista === "perfil") {
      traco(c, [[bx - 24, topo + 4], [bx - 2, topo - 6], [bx + 14, topo + 8]],
            3, h.l, 0.4);
      c.beginPath();
      c.moveTo(bx - 42, cy + 26);
      c.quadraticCurveTo(bx - 58, cy + 56, bx - 46, cy + 84);
      c.lineTo(bx - 26, cy + 76);
      c.quadraticCurveTo(bx - 34, cy + 52, bx - 32, cy + 28);
      c.closePath();
      c.fillStyle = h.s; c.fill(); contorno(c, 2.5);
    } else {
      traco(c, [[CX - 40, topo + 14], [CX, topo + 2], [CX + 40, topo + 14]],
            3, h.l, 0.45);
      c.beginPath();
      c.moveTo(CX - 50, cy + 30);
      c.quadraticCurveTo(CX - 68, cy + 60, CX - 54, cy + 86);
      c.lineTo(CX - 34, cy + 78);
      c.quadraticCurveTo(CX - 42, cy + 54, CX - 38, cy + 32);
      c.closePath();
      c.fillStyle = h.s; c.fill(); contorno(c, 2.5);
    }
    c.restore();
  }

  /* Barba CURTA, e não a faixa de maxilar que saiu daqui a pedido do
     professor. A diferença é o método: aquela era uma forma preenchida, que
     em qualquer tom de pele virava uma máscara escura colada no rosto; esta é
     uma sombra de baixa opacidade seguindo a mandíbula, com fios curtos por
     cima. Existe para o chefe, que é o professor, e cujo retrato no balão de
     diálogo tem barba: sem ela o boneco do mapa não seria ele. */
  function barbaCurta(c, av, topo, vista) {
    if (!av.barbaCurta || vista === "costas") return;
    var k = CABELO[(av.cabelo && av.cabelo.cor) || 0];
    var p = PELE[av.pele || 0];
    var cy = topo + 40, queixo = topo + CAB_ALT, rx = CAB_RX;
    c.save();
    c.globalAlpha = 0.34;
    c.fillStyle = k.b;
    c.beginPath();
    if (vista === "frente") {
      c.moveTo(CX - rx + 4, cy + 8);
      c.quadraticCurveTo(CX - rx + 6, cy + 32, CX, queixo - 1);
      c.quadraticCurveTo(CX + rx - 6, cy + 32, CX + rx - 4, cy + 8);
      c.quadraticCurveTo(CX + 16, cy + 26, CX, cy + 27);
      c.quadraticCurveTo(CX - 16, cy + 26, CX - rx + 4, cy + 8);
    } else {
      c.moveTo(CX - 4, cy + 8);
      c.quadraticCurveTo(CX + 2, cy + 32, CX + 20, queixo - 6);
      c.quadraticCurveTo(CX + 28, cy + 22, CX + 16, cy + 12);
      c.quadraticCurveTo(CX + 8, cy + 24, CX - 4, cy + 8);
    }
    c.closePath(); c.fill();
    /* bigode, mais leve ainda, e ACIMA do lábio */
    c.globalAlpha = 0.3;
    c.beginPath();
    if (vista === "frente") {
      c.moveTo(CX - 13, cy + 25);
      c.quadraticCurveTo(CX, cy + 21, CX + 13, cy + 25);
      c.quadraticCurveTo(CX, cy + 29, CX - 13, cy + 25);
    } else {
      c.moveTo(CX + 8, cy + 24);
      c.quadraticCurveTo(CX + 18, cy + 21, CX + 24, cy + 25);
      c.quadraticCurveTo(CX + 16, cy + 28, CX + 8, cy + 24);
    }
    c.closePath(); c.fill();
    /* fios curtos: é o que faz ler barba por fazer, e não sombra */
    c.globalAlpha = 0.3;
    c.strokeStyle = k.s; c.lineWidth = 1.3; c.lineCap = "round";
    for (var i = 0; i < 26; i++) {
      var a = Math.PI * (0.08 + 0.84 * (i / 25));
      var raio = vista === "perfil" ? 15 : 26;
      var ox = vista === "perfil" ? CX + 10 : CX;
      var px = ox + Math.cos(a) * raio * -1;
      var py = cy + 18 + Math.sin(a) * 16;
      c.beginPath(); c.moveTo(px, py); c.lineTo(px + 1.2, py + 4); c.stroke();
    }
    c.restore();
  }

  function oculos(c, av, topo, vista) {
    if (!av.oculos || vista === "costas") return;
    var olhoY = topo + 50;
    c.save();
    c.strokeStyle = "#2f3640"; c.lineWidth = 2.6; c.lineJoin = "round";
    c.fillStyle = "rgba(190,222,238,0.2)";
    function lente(x) {
      c.beginPath();
      c.roundRect ? c.roundRect(x - 13, olhoY - 10, 26, 20, 6)
                  : c.rect(x - 13, olhoY - 10, 26, 20);
      c.fill(); c.stroke();
      c.save(); c.globalAlpha = 0.4;
      c.strokeStyle = "#ffffff"; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(x - 9, olhoY + 5); c.lineTo(x - 1, olhoY - 6); c.stroke();
      c.restore();
    }
    if (vista === "frente") {
      lente(CX - 15); lente(CX + 15);
      c.beginPath(); c.moveTo(CX - 3, olhoY - 5); c.lineTo(CX + 3, olhoY - 5); c.stroke();
      c.beginPath(); c.moveTo(CX - 28, olhoY - 6); c.lineTo(CX - 38, olhoY - 3); c.stroke();
      c.beginPath(); c.moveTo(CX + 28, olhoY - 6); c.lineTo(CX + 38, olhoY - 3); c.stroke();
    } else {
      lente(CX + 8);
      c.beginPath(); c.moveTo(CX - 5, olhoY - 6); c.lineTo(CX - 20, olhoY - 3); c.stroke();
    }
    c.restore();
  }

  /* ---------- tronco ---------- */
  var TORSO_ALT = 90;

  function torso(c, av, topo, vista) {
    var o = ROUPAS[av.roupa || "social"] || ROUPAS.social;
    var p = PELE[av.pele || 0];
    var ombro = (av.corpo === "B") ? 36 : 41;
    if (vista === "perfil") ombro -= 10;
    var cint = ombro - 8;
    var base = topo + TORSO_ALT;

    /* pescoço */
    c.save();
    retangulo(c, CX - 12, topo - 18, 24, 26, vista === "costas" ? p.d : p.s);
    c.globalAlpha = 0.45; c.fillStyle = p.d;
    c.fillRect(CX - 12, topo - 18, 24, 9);
    c.restore();

    /* silhueta do tronco: ombro caído, cintura marcada */
    c.save();
    curva(c, [
      [CX - ombro, topo + 22], [CX - ombro - 2, topo + 8], [CX - ombro * 0.62, topo - 6],
      [CX, topo - 12], [CX + ombro * 0.62, topo - 6], [CX + ombro + 2, topo + 8],
      [CX + ombro, topo + 22], [CX + cint, base - 18], [CX + cint + 2, base],
      [CX - cint - 2, base], [CX - cint, base - 18], [CX - ombro, topo + 22]
    ], true);
    c.fillStyle = cilindro(c, CX - ombro, CX + ombro, topo, base, o);
    c.fill(); contorno(c, 3);
    c.clip();

    /* dobras do tecido, que é o detalhe que a resolução nova permite */
    c.globalAlpha = 0.3;
    traco(c, [[CX - cint, base - 30], [CX - 10, base - 22], [CX + 6, base - 30]], 4, o.cos);
    traco(c, [[CX + 8, base - 14], [CX + cint, base - 24]], 3.5, o.cos);
    traco(c, [[CX - ombro + 6, topo + 34], [CX - 16, topo + 46]], 3, o.cos);
    c.globalAlpha = 1;

    if (vista === "costas") {
      c.globalAlpha = 0.35;
      traco(c, [[CX, topo + 6], [CX, base - 6]], 3, o.cos);
      traco(c, [[CX - ombro + 6, topo + 26], [CX + ombro - 6, topo + 26]], 3, o.cos);
      c.globalAlpha = 1;
    } else if (vista === "perfil") {
      /* de lado o peito era um bloco liso: falta a gola, a barra da frente e
         a ponta do colarinho, que é o que diz que aquilo é uma camisa */
      c.fillStyle = o.l;
      c.beginPath();
      c.moveTo(CX + 2, topo - 10); c.lineTo(CX + 16, topo + 1);
      c.lineTo(CX + 11, topo + 9); c.lineTo(CX - 3, topo - 2);
      c.closePath(); c.fill();
      c.globalAlpha = 0.6; contorno(c, 1.6); c.globalAlpha = 1;
      c.strokeStyle = o.cos; c.lineWidth = 2.4; c.globalAlpha = 0.55;
      c.beginPath();
      c.moveTo(CX + ombro - 6, topo + 16); c.lineTo(CX + ombro - 8, base - 12);
      c.stroke();
      c.globalAlpha = 1;
      if (av.roupa === "terno" || av.roupa === "social") {
        c.fillStyle = o.det;
        c.beginPath();
        c.moveTo(CX + 10, topo + 10); c.lineTo(CX + 17, topo + 12);
        c.lineTo(CX + 15, base - 26); c.lineTo(CX + 9, base - 22);
        c.closePath(); c.fill(); contorno(c, 1.6);
      }
    } else if (vista === "frente") {
      /* gola em V e carcela */
      c.strokeStyle = o.cos; c.lineWidth = 3; c.globalAlpha = 0.75;
      c.beginPath();
      c.moveTo(CX - 16, topo - 8); c.lineTo(CX, topo + 16); c.lineTo(CX + 16, topo - 8);
      c.stroke();
      c.globalAlpha = 1;
      c.fillStyle = o.s;
      c.beginPath();
      c.moveTo(CX - 17, topo - 8); c.lineTo(CX - 3, topo + 13);
      c.lineTo(CX - 11, topo + 14); c.lineTo(CX - 21, topo - 3);
      c.closePath(); c.fill(); contorno(c, 1.8);
      c.beginPath();
      c.moveTo(CX + 17, topo - 8); c.lineTo(CX + 3, topo + 13);
      c.lineTo(CX + 11, topo + 14); c.lineTo(CX + 21, topo - 3);
      c.closePath(); c.fill(); contorno(c, 1.8);
      c.strokeStyle = o.l; c.lineWidth = 1.6; c.globalAlpha = 0.8;
      c.beginPath();
      c.moveTo(CX - 20, topo - 5); c.lineTo(CX - 4, topo + 12);
      c.moveTo(CX + 20, topo - 5); c.lineTo(CX + 4, topo + 12);
      c.stroke(); c.globalAlpha = 1;
      /* botões */
      c.globalAlpha = 0.6; c.fillStyle = o.cos;
      for (var by = topo + 30; by < base - 12; by += 22) elipse(c, CX, by, 2.6, 2.6, o.cos);
      c.globalAlpha = 1;

      if (av.roupa === "terno" || av.roupa === "social") {
        c.fillStyle = o.det;
        c.beginPath();
        c.moveTo(CX - 7, topo + 14); c.lineTo(CX + 7, topo + 14);
        c.lineTo(CX + 9, base - 24); c.lineTo(CX, base - 14);
        c.lineTo(CX - 9, base - 24);
        c.closePath(); c.fill(); contorno(c, 2);
        c.save(); c.globalAlpha = 0.3; c.fillStyle = "#ffffff";
        c.fillRect(CX - 6, topo + 16, 4, base - 44); c.restore();
      }
      if (av.roupa === "polo" || av.roupa === "uniforme_fab") {
        elipse(c, CX + 20, topo + 34, 7, 5, o.det);
      }
      if (av.roupa === "jaleco_esd") {
        c.strokeStyle = o.cos; c.lineWidth = 2.5; c.globalAlpha = 0.8;
        c.strokeRect(CX - ombro + 8, topo + 44, 24, 20);
        c.globalAlpha = 1;
        c.fillStyle = o.det; c.fillRect(CX - ombro + 12, topo + 38, 14, 10);
        c.fillStyle = "#f2f6f8"; c.fillRect(CX - ombro + 14, topo + 40, 10, 6);
      }
    }
    c.restore();

    /* cinto, por fora do recorte */
    c.save();
    retangulo(c, CX - cint - 2, base - 10, cint * 2 + 4, 12, o.cs, 2);
    retangulo(c, CX - 5, base - 9, 10, 10, "#9a7f34", 1.6);
    retangulo(c, CX - 2, base - 6, 4, 4, "#6b5520");
    c.restore();
  }

  function braco(c, av, ombroY, lado, balanco, vista, sentado) {
    var o = ROUPAS[av.roupa || "social"] || ROUPAS.social;
    var p = PELE[av.pele || 0];
    var ombro = (av.corpo === "B") ? 36 : 41;
    if (vista === "perfil") ombro -= 10;
    var x = CX + lado * (ombro - 3);
    /* Sentado, a mão não balança ao lado do corpo: ela vai para o aro de
       impulso, e o que oscila é o empurrão, curto. */
    var dy = sentado ? balanco * 7 : balanco * 14;
    var dx = sentado ? lado * 11 + balanco * lado * 5 : balanco * lado * -8;
    var cotov = ombroY + (sentado ? 40 : 44);
    var pulso = ombroY + (sentado ? 88 : 96) + dy;
    /* braço erguido: o gesto de quem está explicando algo no quadro. Vale só
       para o braço do lado direito, para o outro continuar caído. */
    var erguido = av.aponta && lado === 1;
    if (erguido) { dx = lado * 16; cotov = ombroY + 6; pulso = ombroY - 34; }
    var esc = lado > 0 ? 0.82 : 1;

    c.save();
    c.globalAlpha = esc;
    /* manga e antebraço, um traço grosso com cotovelo */
    /* A manga afina do ombro ao punho: largura constante lê como tubo.
       São três traços sobrepostos, do mais grosso ao mais fino. */
    var larguras = [17, 14.5, 12];
    var pontos = [0.34, 0.66, 1];
    for (var m = 0; m < 3; m++) {
      c.strokeStyle = o.b; c.lineWidth = larguras[m];
      c.lineCap = "round"; c.lineJoin = "round";
      c.beginPath();
      c.moveTo(x, ombroY + 12);
      if (erguido) {
        c.quadraticCurveTo(x + lado * 20, cotov,
          x + dx * pontos[m] * 1.6, ombroY + 12 + (pulso - ombroY - 12) * pontos[m]);
      } else {
        c.quadraticCurveTo(x + lado * 4, cotov,
          x + dx * pontos[m], ombroY + 12 + (pulso - 20 - ombroY) * pontos[m]);
      }
      c.stroke();
    }
    /* sombra do lado de dentro do braço */
    c.strokeStyle = o.s; c.lineWidth = 4.5; c.globalAlpha = esc * 0.45;
    c.beginPath();
    c.moveTo(x + lado * 5, ombroY + 18);
    c.quadraticCurveTo(x + lado * 8, cotov, x + dx + lado * 3, pulso - 22);
    c.stroke();
    c.globalAlpha = esc;
    /* punho */
    var px = erguido ? x + dx * 1.6 : x + dx;
    var py = erguido ? pulso + 16 : pulso;
    c.strokeStyle = o.l; c.lineWidth = 12.5; c.lineCap = "butt";
    c.beginPath();
    c.moveTo(px, py - 22); c.lineTo(px, py - 16);
    c.stroke();
    c.strokeStyle = o.cos; c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(px - 6, py - 22); c.lineTo(px + 6, py - 22);
    c.stroke();
    /* mão: palma oval, polegar de fora e três vincos de dedo */
    c.fillStyle = p.b;
    c.beginPath();
    c.ellipse(px, py - 6, 7, 10, 0, 0, Math.PI * 2);
    c.ellipse(px - lado * 6, py - 10, 3.4, 5, lado * 0.5, 0, Math.PI * 2);
    c.fill(); contorno(c, 2.2);
    c.globalAlpha = esc * 0.45; c.strokeStyle = p.d; c.lineWidth = 1.2;
    for (var i = -1; i <= 1; i++) {
      c.beginPath();
      c.moveTo(px + i * 3.4, py - 3); c.lineTo(px + i * 3.8, py + 3);
      c.stroke();
    }
    /* ponteiro na mão erguida, que é o que diz "está dando aula" */
    if (erguido && av.ponteiro) {
      c.globalAlpha = 1;
      c.strokeStyle = "#c9b28a"; c.lineWidth = 4; c.lineCap = "round";
      c.beginPath();
      c.moveTo(px + 2, py - 10); c.lineTo(px + 16, py - 46);
      c.stroke();
      c.strokeStyle = "#5a4a33"; c.lineWidth = 4;
      c.beginPath();
      c.moveTo(px + 14, py - 40); c.lineTo(px + 17, py - 48);
      c.stroke();
    }
    c.restore();
  }

  function pernas(c, av, quadrilY, vista, p) {
    var o = ROUPAS[av.roupa || "social"] || ROUPAS.social;
    var saia = av.roupa === "vestido";
    var perfil = vista === "perfil";

    /* De frente as pernas quase não abrem de lado: o que se vê de uma pessoa
       vindo na sua direção é o pé subindo, não a perna escancarando. De
       perfil o passo é para a frente e para trás, e aí sim aparece. */
    var amp = perfil ? 18 : 7;
    var levanta = 10;

    if (saia) {
      var bal = (p.passoD - p.passoE) * 5;
      c.save();
      c.fillStyle = cilindro(c, CX - 52, CX + 52, quadrilY, quadrilY + 52, o);
      curva(c, [
        [CX - 34, quadrilY - 4], [CX - 46 + bal, quadrilY + 26],
        [CX - 54 + bal, quadrilY + 52], [CX, quadrilY + 58],
        [CX + 54 + bal, quadrilY + 52], [CX + 46 + bal, quadrilY + 26],
        [CX + 34, quadrilY - 4], [CX - 34, quadrilY - 4]
      ], true);
      c.fill(); contorno(c, 3);
      c.globalAlpha = 0.28;
      for (var i = -2; i <= 2; i++) {
        traco(c, [[CX + i * 16, quadrilY + 4],
                  [CX + i * 19 + bal * 0.6, quadrilY + 52]], 3.5, o.cos);
      }
      c.restore();
      quadrilY += 54;
    }

    /* Abaixo da saia é PERNA, não tecido. Pintar com a cor do vestido dava
       uma calça cor-de-rosa saindo da saia, que foi o que apareceu. */
    var mat = o;
    if (saia) {
      var pl = PELE[av.pele || 0];
      mat = { b: o.b, s: o.s, l: o.l, cos: o.cos, det: o.det,
              c: pl.b, cs: pl.s, cl: pl.l, sap: o.sap };
    }

    /* Cada perna é esticada até o chão, e só encurta o tanto que estiver
       levantada. É isso que trava o pé, em vez de um seno somado por fora. */
    var eixo = perfil ? CX - 9 : CX;
    /* 13 e não 11: com a calça de 19 px de largura, 11 deixa 3 px entre as
       duas pernas e elas lêem como uma coluna só */
    var lado = perfil ? 0 : 13;
    var esq = { x: eixo - lado + p.passoE * amp,
                alt: CHAO - quadrilY - p.subeE * levanta,
                passo: p.passoE };
    var dir = { x: eixo + lado + p.passoD * amp,
                alt: CHAO - quadrilY - p.subeD * levanta,
                passo: p.passoD };

    /* quem está atrás desenha primeiro. De frente as duas aparecem igual, e
       escurecer uma delas faria a perna desgrudar da figura. */
    var atras = esq.passo <= dir.passo ? esq : dir;
    var frente = atras === esq ? dir : esq;
    perna(c, atras.x, quadrilY, atras.alt, mat, perfil, perfil, atras.passo > 0);
    perna(c, frente.x, quadrilY, frente.alt, mat, false, perfil, frente.passo > 0);
  }

  function perna(c, x, y, alt, o, tras, perfil, avancando) {
    c.save();
    /* A perna de trás não fica preta, fica um degrau mais escura: preta
       demais e ela desgruda da figura em vez de recuar. */
    if (tras) c.globalAlpha = 0.92;
    c.strokeStyle = tras ? o.c : o.c;
    c.lineWidth = 19; c.lineCap = "butt"; c.lineJoin = "round";
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + 2, y + alt * 0.55, x, y + alt);
    c.stroke();
    if (tras) {
      c.strokeStyle = "rgba(0,0,0,0.34)"; c.lineWidth = 19;
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + 2, y + alt * 0.55, x, y + alt);
      c.stroke();
    }
    if (!tras) {
      c.strokeStyle = o.cl; c.lineWidth = 3; c.globalAlpha = 0.4;
      c.beginPath();
      c.moveTo(x - 3, y + 6); c.lineTo(x - 3, y + alt - 6);
      c.stroke();
      c.globalAlpha = 1;
    }
    /* Sapato. De perfil ele aponta para onde a pessoa anda; de frente é
       simétrico, porque um pé apontando para o lado numa figura que vem na
       sua direção lê como pé torto. */
    var sy = y + alt;
    c.fillStyle = tras ? "#1d1811" : o.sap;
    c.beginPath();
    if (perfil) {
      var pta = avancando ? 21 : 15;
      c.moveTo(x - 10, sy - 6);
      c.quadraticCurveTo(x - 12, sy + 8, x + pta, sy + 9);
      c.quadraticCurveTo(x + pta + 2, sy - 2, x + 9, sy - 8);
    } else {
      c.moveTo(x - 11, sy - 7);
      c.quadraticCurveTo(x - 13, sy + 8, x, sy + 9);
      c.quadraticCurveTo(x + 13, sy + 8, x + 11, sy - 7);
      c.quadraticCurveTo(x, sy - 11, x - 11, sy - 7);
    }
    c.closePath(); c.fill(); contorno(c, 2.5);
    if (perfil) retangulo(c, x - 10, sy + 7, (avancando ? 31 : 25), 2.5, "#8e887a");
    else retangulo(c, x - 11, sy + 7, 22, 2.5, "#8e887a");
    if (!tras) {
      c.strokeStyle = "#e6e2d8"; c.lineWidth = 1.6; c.globalAlpha = 0.8;
      for (var i = 0; i < 3; i++) {
        c.beginPath();
        c.moveTo(x - (perfil ? 4 : 5), sy - 5 + i * 3);
        c.lineTo(x + (perfil ? 6 : 5), sy - (perfil ? 7 : 5) + i * 3);
        c.stroke();
      }
    }
    c.restore();
  }

  /* ---------- cadeira de rodas ----------
     Três defeitos resolvidos aqui, todos de ORDEM e de MEDIDA:

     1. A roda vinha depois das pernas e o cubo era um disco opaco, então a
        roda apagava a perna e a pessoa parecia um tronco sentado no ar. A
        cadeira agora vem em duas partes: o que fica ATRÁS do corpo (rodas,
        quadro, encosto) e o que fica NA FRENTE (apoio de pés, e de perfil o
        aro da roda de perto, vazado para a perna aparecer entre os raios).

     2. A roda não chegava ao chão: o pneu terminava 55 px acima da linha em
        que o pé de quem anda encosta, e a cadeira flutuava. Agora o centro
        do eixo sai do CHAO, e a base do pneu cai exatamente nele.

     3. A perna de quem senta não é a perna de quem anda. Tem coxa curta,
        encurtada pela perspectiva, joelho marcado, canela descendo e pé
        pousado na chapa. Sem o joelho vira um tubo. */

  var CAD = {
    raio: 62,          // pneu grande: o topo passa um pouco do assento
    eixoX: 48,         // meia distância entre as duas rodas
    apoio: 96          // do assento até a chapa do apoio de pés
  };

  function cadeiraAtras(c, av, assentoY, vista, fase) {
    var cy = PISO - CAD.raio;
    var perfil = vista === "perfil";
    c.save();
    c.lineCap = "round";
    if (perfil) {
      /* De lado a cadeira é OUTRO desenho: um montante de encosto atrás, o
         assento indo para a frente e a haste do apoio de pés lá na ponta.
         Repetir o quadro de frente aqui punha dois montantes simétricos em
         volta do tronco, que de perfil não existem. */
      c.strokeStyle = METAL.s; c.lineWidth = 7;
      c.beginPath();
      c.moveTo(CX - 42, assentoY - 2); c.lineTo(CX - 42, assentoY - 92);
      c.stroke();
      retangulo(c, CX - 44, assentoY - 88, 13, 66, "#2f3640");
      c.strokeStyle = "#1e2226"; c.lineWidth = 9;
      c.beginPath();
      c.moveTo(CX - 42, assentoY - 92); c.lineTo(CX - 54, assentoY - 100);
      c.stroke();
      retangulo(c, CX - 46, assentoY - 6, 78, 12, "#3a424b", 2);
      c.strokeStyle = METAL.b; c.lineWidth = 6;
      c.beginPath();
      c.moveTo(CX + 28, assentoY + 2); c.lineTo(CX + 52, assentoY + CAD.apoio - 6);
      c.stroke();
    } else {
      c.strokeStyle = METAL.s; c.lineWidth = 7;
      c.beginPath();
      c.moveTo(CX - 44, assentoY - 2); c.lineTo(CX - 44, assentoY - 88);
      c.moveTo(CX + 44, assentoY - 2); c.lineTo(CX + 44, assentoY - 88);
      c.stroke();
      retangulo(c, CX - 44, assentoY - 84, 88, 62, "#2f3640");
      c.strokeStyle = "#1e2226"; c.lineWidth = 9;
      c.beginPath();
      c.moveTo(CX - 50, assentoY - 88); c.lineTo(CX - 44, assentoY - 98);
      c.moveTo(CX + 50, assentoY - 88); c.lineTo(CX + 44, assentoY - 98);
      c.stroke();
      retangulo(c, CX - 46, assentoY - 6, 92, 12, "#3a424b", 2);
      c.strokeStyle = METAL.b; c.lineWidth = 6;
      c.beginPath();
      c.moveTo(CX - 46, assentoY + 4); c.lineTo(CX - 34, assentoY + CAD.apoio - 8);
      c.moveTo(CX + 46, assentoY + 4); c.lineTo(CX + 34, assentoY + CAD.apoio - 8);
      c.stroke();
    }
    c.restore();

    if (perfil) {
      /* a roda de longe fica apagada, senão as duas somam e viram um
         emaranhado de raios onde deveria haver perna */
      c.save(); c.globalAlpha = 0.4;
      roda(c, CX - 32, cy, CAD.raio, fase, true);
      c.restore();
    } else {
      roda(c, CX - CAD.eixoX, cy, CAD.raio, fase, true);
      roda(c, CX + CAD.eixoX, cy, CAD.raio, fase, true);
    }
  }

  function cadeiraFrente(c, av, assentoY, vista, fase) {
    var cy = PISO - CAD.raio;
    var perfil = vista === "perfil";
    if (perfil) {
      retangulo(c, CX + 38, assentoY + CAD.apoio, 52, 9, "#39414a", 2);
      var rp = 13;
      elipse(c, CX + 72, PISO - rp, rp, rp, "#1b1f23");
      elipse(c, CX + 72, PISO - rp, 4.5, 4.5, METAL.s);
      /* a roda de perto passa NA FRENTE da perna, vazada e de leve, para a
         perna aparecer por entre os raios em vez de sumir atrás deles */
      /* O eixo fica ATRÁS do assento, como numa cadeira de verdade, e é
         isso que abre espaço para a perna sair na frente do pneu em vez de
         sumir atrás dos raios. */
      c.save(); c.globalAlpha = 0.85;
      roda(c, CX - 20, cy, CAD.raio, fase, false);
      c.restore();
    } else {
      retangulo(c, CX - 34, assentoY + CAD.apoio, 68, 9, "#39414a", 2);
      var rr = 13;
      elipse(c, CX, PISO - rr, rr, rr, "#1b1f23");
      elipse(c, CX, PISO - rr, 4.5, 4.5, METAL.s);
    }
  }

  /* perna de quem senta: coxa encurtada, joelho, canela e pé na chapa */
  function pernaSentada(c, av, assentoY, vista, lado) {
    var o = ROUPAS[av.roupa || "social"] || ROUPAS.social;
    var saia = av.roupa === "vestido";
    var pl = PELE[av.pele || 0];
    var perfil = vista === "perfil";
    /* 20 e não 17: com a coxa de 22 px, 17 deixava 12 px entre as duas e
       elas liam como um bloco escuro só */
    /* De perfil o joelho fica LÁ NA FRENTE, passando da borda da roda:
       deixado no eixo do corpo, ele some atrás dos raios e a pessoa vira um
       tronco sentado. De frente, 20 px de cada lado, senão as duas coxas
       lêem como um bloco escuro só. */
    var x = perfil ? CX + 40 : CX + lado * 20;
    var joelhoY = assentoY + (perfil ? 22 : 42);
    var peY = assentoY + CAD.apoio;

    c.save();
    /* coxa: curta e grossa, porque vem na direção de quem olha */
    c.strokeStyle = o.c;
    c.lineWidth = 19; c.lineCap = "round"; c.lineJoin = "round";
    c.beginPath();
    if (perfil) {
      c.moveTo(CX - 20, assentoY - 2);
      c.quadraticCurveTo(CX + 16, assentoY + 4, x, joelhoY);
    } else {
      c.moveTo(CX + lado * 15, assentoY - 4);
      c.quadraticCurveTo(x, assentoY + 18, x, joelhoY);
    }
    c.stroke();
    /* joelho, um degrau mais claro, que é o que marca a dobra */
    c.globalAlpha = 0.45; c.strokeStyle = o.cl; c.lineWidth = 17;
    c.beginPath();
    c.moveTo(x - 1, joelhoY - 9); c.lineTo(x, joelhoY - 3);
    c.stroke();
    c.globalAlpha = 1;
    /* canela: abaixo da saia é perna, não tecido */
    c.strokeStyle = saia ? pl.b : o.c; c.lineWidth = saia ? 15 : 17;
    c.beginPath();
    c.moveTo(x, joelhoY - 2);
    c.lineTo(x + (perfil ? 16 : 0), peY - 10);
    c.stroke();
    if (!saia) {
      c.strokeStyle = o.cl; c.lineWidth = 3; c.globalAlpha = 0.32;
      c.beginPath();
      c.moveTo(x - 4, joelhoY + 4); c.lineTo(x + (perfil ? 12 : -3), peY - 14);
      c.stroke();
      c.globalAlpha = 1;
    }
    /* pé pousado na chapa */
    c.fillStyle = o.sap;
    c.beginPath();
    if (perfil) {
      c.moveTo(x + 9, peY - 14);
      c.quadraticCurveTo(x + 5, peY + 1, x + 36, peY + 2);
      c.quadraticCurveTo(x + 38, peY - 9, x + 22, peY - 15);
    } else {
      c.moveTo(x - 11, peY - 13);
      c.quadraticCurveTo(x - 13, peY + 2, x, peY + 3);
      c.quadraticCurveTo(x + 13, peY + 2, x + 11, peY - 13);
      c.quadraticCurveTo(x, peY - 17, x - 11, peY - 13);
    }
    c.closePath(); c.fill(); contorno(c, 2.5);
    c.restore();
  }

  function pernasSentadas(c, av, assentoY, vista) {
    if (vista === "perfil") { pernaSentada(c, av, assentoY, vista, 1); return; }
    /* a de trás primeiro, para a da frente cobrir a emenda */
    pernaSentada(c, av, assentoY, vista, -1);
    pernaSentada(c, av, assentoY, vista, 1);
  }

  /* cheia = com cubo opaco. Vazada, dá para ver a perna entre os raios, que
     é o que se enxerga de uma cadeira vista de lado. */
  function roda(c, x, y, raio, fase, cheia) {
    c.save();
    c.strokeStyle = "#1b1f23"; c.lineWidth = 9;
    c.beginPath(); c.arc(x, y, raio, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = "#2a3036"; c.lineWidth = 1.8;
    c.globalAlpha = cheia ? 0.75 : 0.4;
    for (var t = 0; t < 24; t++) {
      var a = (t / 24) * Math.PI * 2 + fase * 0.09;
      c.beginPath();
      c.moveTo(x + Math.cos(a) * (raio - 4), y + Math.sin(a) * (raio - 4));
      c.lineTo(x + Math.cos(a) * (raio + 3), y + Math.sin(a) * (raio + 3));
      c.stroke();
    }
    c.globalAlpha = 1;
    /* Aro de impulso. Em branco puro ele virava o elemento mais claro da
       tela inteira e roubava a atenção da pessoa; fica num cinza médio. */
    c.strokeStyle = METAL.b; c.lineWidth = 2.6;
    c.beginPath(); c.arc(x, y, raio - 11, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = "#4a525a"; c.lineWidth = 1.4;
    c.beginPath(); c.arc(x, y, raio - 14, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = cheia ? "#4e565e" : "#6f7880";
    c.lineWidth = cheia ? 1.5 : 1.9;
    for (var k = 0; k < 12; k++) {
      var ang = (k / 12) * Math.PI * 2 + fase * 0.2;
      c.beginPath();
      c.moveTo(x + Math.cos(ang) * 8, y + Math.sin(ang) * 8);
      c.lineTo(x + Math.cos(ang) * (raio - 13), y + Math.sin(ang) * (raio - 13));
      c.stroke();
    }
    if (cheia) {
      elipse(c, x, y, 8, 8, METAL.s);
      elipse(c, x - 2, y - 2, 3, 3, METAL.b);
    } else {
      c.strokeStyle = METAL.s; c.lineWidth = 3;
      c.beginPath(); c.arc(x, y, 7, 0, Math.PI * 2); c.stroke();
    }
    c.restore();
  }

  /* ============================================================
     Ciclo de caminhada, oito quadros
     ============================================================ */
  /* O ciclo tem uma fase POR PERNA, defasadas de meia volta, e não uma
     "abertura" comum às duas. Com abertura comum as pernas afastavam juntas
     e voltavam juntas, o que lê como polichinelo, não como caminhada.

     Para a perna de fase f:
       passo = -cos(2πf)          atrás no contato, à frente na metade
       sobe  = max(0, sen(2πf))   só levanta enquanto avança; pisando, é zero

     O corpo desce no contato e sobe na passagem, ou seja, dois sobe-e-desce
     por passada, daí o cos(4πf). A perna que está no chão NÃO muda de
     comprimento por conta própria: ela é esticada até a linha do chão, o que
     mantém o pé cravado mesmo com o quadril subindo e descendo. */
  var CICLO = (function () {
    var tau = Math.PI * 2, c = [];
    for (var i = 0; i < 8; i++) {
      var f = i / 8;
      c.push({
        passoD: -Math.cos(tau * f),
        subeD: Math.max(0, Math.sin(tau * f)),
        passoE: -Math.cos(tau * (f + 0.5)),
        subeE: Math.max(0, Math.sin(tau * (f + 0.5))),
        altura: Math.cos(2 * tau * f),
        braco: Math.cos(tau * f)
      });
    }
    return c;
  })();
  var RESPIRA = [0, 0, 1, 0];

  function poseDe(quadro) {
    if (typeof quadro === "number") {
      var f = ((quadro % 8) + 8) % 8;
      return { andando: true, fase: f, p: CICLO[f] };
    }
    if (quadro === "passo") return { andando: true, fase: 0, p: CICLO[0] };
    if (quadro === "passo2") return { andando: true, fase: 4, p: CICLO[4] };
    var i = quadro === "parado1" ? 1 : (quadro === "parado2" ? 2 : 0);
    return { andando: false, fase: i,
             p: { passoD: 0.3, passoE: -0.3, subeD: 0, subeE: 0,
                  altura: RESPIRA[i] * 0.5, braco: 0 } };
  }

  /* ---------- montagem de um quadro, na escala nativa ---------- */
  function spriteDe(av) {
    if (!av || !av.sprite || !w.Arte) return null;
    // roupa escolhida (Trajes): sem ela, ou antes de carregar, fica a arte aprovada
    return (av.traje && w.Trajes && w.Trajes.vestido(av.sprite, av.traje)) || w.Arte.personagem(av.sprite);
  }

  function pintarSprite(c, arte, av, vista, quadro, largura, altura) {
    var linha = vista === "costas" ? 2 : (vista === "perfil" ? 1 : 0);
    c.drawImage(arte.folha, w.Arte.coluna(arte.tipo, quadro, av) * 96, linha * 144,
                96, 144, 0, 0, largura, altura);
  }

  function montarEm(c, av, vista, quadro, exp) {
    var arte = spriteDe(av);
    if (arte) {
      c.save();
      c.imageSmoothingEnabled = false;
      pintarSprite(c, arte, av, vista, quadro, NAT_LARG, NAT_ALT);
      c.restore();
      return;
    }
    var pose = poseDe(quadro);
    var cadeirante = av.mobilidade === "cadeira";
    var sobe = cadeirante ? 0 : pose.p.altura;
    var topoCabeca = 20 + sobe * 5;
    var ombroY = 120 + sobe * 5;
    var quadrilY = 210 + sobe * 5;
    if (cadeirante) { topoCabeca = 30; ombroY = 130; quadrilY = 218; }

    c.save();
    c.lineCap = "round";
    cabeloTras(c, av, topoCabeca, vista, pose.p.braco);
    /* A cadeira ABRAÇA o corpo: parte atrás, parte na frente. Desenhá-la
       inteira antes fazia a roda apagar a perna. */
    var giro = pose.andando ? pose.fase : 0;
    if (cadeirante) cadeiraAtras(c, av, quadrilY, vista, giro);
    else pernas(c, av, quadrilY, vista, pose.p);
    if (cadeirante) pernasSentadas(c, av, quadrilY, vista);
    if (vista === "perfil") braco(c, av, ombroY, 1, -pose.p.braco, vista, cadeirante);
    torso(c, av, ombroY, vista);
    braco(c, av, ombroY, -1, pose.p.braco, vista, cadeirante);
    if (vista !== "perfil") braco(c, av, ombroY, 1, -pose.p.braco, vista, cadeirante);
    if (cadeirante) cadeiraFrente(c, av, quadrilY, vista, giro);
    cabeca(c, av, topoCabeca, vista, exp || "neutro");
    barbaCurta(c, av, topoCabeca, vista);
    cabeloFrente(c, av, topoCabeca, vista, pose.p.braco);
    oculos(c, av, topoCabeca, vista);
    c.restore();
  }

  /* ---------- rascunho reaproveitado + cache reduzido ----------
     O quadro grande nasce sempre no MESMO canvas de rascunho e morre ali;
     o que fica guardado é a redução, no tamanho exato do dispositivo. */
  var rascunho = null;
  function daRascunho() {
    if (!rascunho) {
      rascunho = w.document.createElement("canvas");
      rascunho.width = NAT_LARG; rascunho.height = NAT_ALT;
    }
    return rascunho;
  }

  /* Quantas vezes o quadro de 48×72 é cunhado: segue a ESCALA do jogo, que
     desde 08/09/2026 acompanha a tela (1 a 4). O teto é 5, que é o nativo
     de 240×360: acima disso não há mais desenho para mostrar. */
  function escalaTela() {
    return Math.min(5, Math.max(1, Math.round((w.JOGO && w.JOGO.ESCALA) || 2)));
  }

  /* ---------- cache dos quadros ----------
     Duas decisões que parecem detalhe e não são.

     1. A CHAVE ignora o que não pinta pixel. Ela era o avatar inteiro em JSON,
        e isso incluía o `nome`: cada tecla digitada no editor de crachá cunhava
        um jogo novo de quadros do mesmo desenho. A lista aqui é de EXCLUSÃO, e
        não de inclusão, de propósito: campo novo entra na chave sozinho, que é
        o lado seguro. Enumerar o que entra faria o oposto, e um campo novo
        passaria a devolver silenciosamente o quadro errado do cache.

     2. Há TETO, com despejo do menos usado. Sem ele o cache só crescia: varrer
        as 480 combinações do editor retinha 480 telas, o que a 3× de densidade
        passa de 50 MB num aparelho que costuma ter menos folga que o desktop. */
  var IGNORA_NA_CHAVE = { nome: 1, apelido: 1, matricula: 1 };
  /* O teto sobe com a escala: cada quadro pesa 48e×72e×4 bytes, 14 KB em e=1,
     124 KB em e=3 e 221 KB em e=4. Com 16 MB, e=4 guardaria 74 quadros, e uma
     cena com o gestor andando (8 quadros × 4 direções) e seis pessoas paradas
     (4 tempos cada) passa disso: o cache recunharia quadro a cada passo. 32 MB
     a partir de e=3 é o que o pack de Análise de Falhas aceitou (~30 MB). */
  function tetoCache() {                  // bytes de bitmap, não de arquivo
    return escalaTela() >= 3 ? 32 * 1024 * 1024 : 16 * 1024 * 1024;
  }

  function chaveAv(av) {
    var limpo = {}, k;
    for (k in av) {
      if (!av.hasOwnProperty(k) || IGNORA_NA_CHAVE[k] || k.charAt(0) === "_") continue;
      limpo[k] = av[k];
    }
    return JSON.stringify(limpo);
  }

  var cache = {};
  var ordem = [];          // do menos ao mais usado
  var bytesCache = 0;

  function usar(chave) {
    var i = ordem.indexOf(chave);
    if (i >= 0) ordem.splice(i, 1);
    ordem.push(chave);
  }

  function despejar() {
    while (bytesCache > tetoCache() && ordem.length > 1) {
      var velha = ordem.shift();
      var cv = cache[velha];
      if (cv) {
        bytesCache -= cv.width * cv.height * 4;
        delete cache[velha];
      }
    }
  }

  function quadroCv(av, vista, quadro, exp) {
    var e = escalaTela();
    var imagem = spriteDe(av);
    var chave = (imagem ? av.sprite : "") + "|" + chaveAv(av) + "|" + vista + "|" + quadro + "|" + (exp || "") + "|" + e;
    if (cache[chave]) { usar(chave); return cache[chave]; }

    var cv = w.document.createElement("canvas");
    cv.width = LARG * e; cv.height = ALT * e;
    var c = cv.getContext("2d");
    c.imageSmoothingEnabled = true;
    if ("imageSmoothingQuality" in c) c.imageSmoothingQuality = "high";
    if (imagem) {
      c.imageSmoothingEnabled = false;
      pintarSprite(c, imagem, av, vista, quadro, cv.width, cv.height);
    } else {
      var big = daRascunho(), bc = big.getContext("2d");
      bc.setTransform(1, 0, 0, 1, 0, 0);
      bc.clearRect(0, 0, NAT_LARG, NAT_ALT);
      montarEm(bc, av, vista, quadro, exp);
      c.drawImage(big, 0, 0, NAT_LARG, NAT_ALT, 0, 0, cv.width, cv.height);
    }
    cache[chave] = cv;
    bytesCache += cv.width * cv.height * 4;
    usar(chave);
    despejar();
    return cv;
  }

  /* ---------- API ---------- */
  function desenharAvatar(ctx, avatar, x, y, quadro, dir) {
    var vista = dir === 3 ? "costas" : (dir === 0 ? "frente" : "perfil");
    var cv = quadroCv(avatar || {}, vista, quadro === undefined ? "parado" : quadro);
    var cx = x - 8, cy = y - 20;
    ctx.save();
    /* sombra de contato, que não acompanha o balanço do corpo */
    ctx.fillStyle = "rgba(0,0,0,.34)";
    ctx.beginPath();
    ctx.ellipse(x + 16, y + 48, 12, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.imageSmoothingEnabled = true;
    if ("imageSmoothingQuality" in ctx) ctx.imageSmoothingQuality = "high";
    if (dir === 2) {
      ctx.translate(cx + LARG, cy); ctx.scale(-1, 1);
      ctx.drawImage(cv, 0, 0, LARG, ALT);
    } else {
      ctx.drawImage(cv, cx, cy, LARG, ALT);
    }
    ctx.restore();
  }

  /* retrato do balão: a cabeça, desenhada de novo em tamanho grande e
     reduzida, o que aproveita a resolução nativa inteira */
  function retratoAvatar(avatar, exp, tam) {
    /* 256 por padrão (era 128): o balão mostra o retrato em até 112 px de
       CSS, que numa tela DPR 2 são 224 pixels reais, e o recorte da fonte
       tem 160 px de desenho vetorial para dar. Quem quiser menor passa tam. */
    tam = tam || 256;
    var arte = spriteDe(avatar);
    if (arte) {
      var retrato = w.document.createElement("canvas");
      retrato.width = retrato.height = tam;
      retrato.getContext("2d").drawImage(arte.retrato, 0, 0, tam, tam);
      return retrato;
    }
    var big = daRascunho(), bc = big.getContext("2d");
    bc.setTransform(1, 0, 0, 1, 0, 0);
    bc.clearRect(0, 0, NAT_LARG, NAT_ALT);
    montarEm(bc, avatar || {}, "frente", "parado", exp);
    var cv = w.document.createElement("canvas");
    cv.width = tam; cv.height = tam;
    var c = cv.getContext("2d");
    c.fillStyle = "#171412"; c.fillRect(0, 0, tam, tam);
    c.imageSmoothingEnabled = true;
    if ("imageSmoothingQuality" in c) c.imageSmoothingQuality = "high";
    /* recorte da cabeça na fonte: x 40..200, y 0..160 */
    c.drawImage(big, 40, 0, 160, 160, 0, 0, tam, tam);
    return cv;
  }

  w.Corpo = {
    LARG: LARG, ALT: ALT, NAT_LARG: NAT_LARG, NAT_ALT: NAT_ALT, K: K,
    CICLO: CICLO, ESTILOS: ESTILOS,
    PELE: PELE, CABELO: CABELO, HIJAB: HIJAB, ROUPAS: ROUPAS,
    desenharAvatar: desenharAvatar, retratoAvatar: retratoAvatar,
    quadroCv: quadroCv, montarEm: montarEm,
    /* só para conferência: quantos quadros e quantos bytes o cache retém */
    _cache: function () { return { itens: ordem.length, bytes: bytesCache,
                                   teto: tetoCache() }; },
    /* devolve o quadro em tamanho NATIVO, para conferência e folha de contato */
    nativoCv: function (av, vista, quadro, exp) {
      var cv = w.document.createElement("canvas");
      cv.width = NAT_LARG; cv.height = NAT_ALT;
      montarEm(cv.getContext("2d"), av || {}, vista, quadro, exp);
      return cv;
    }
  };
})(window);
