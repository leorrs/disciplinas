/* ============================================================
   Chrono Prognóstico — corpo.js
   O motor de personagem, desenhado em 240×360 e entregue em 48×72.

   PORTADO do pack de Gestão da Produção (UAI-FI, assets/js/jogo/corpo.js),
   onde ele nasceu. O modelo de avatar é o mesmo dos dois packs (pele,
   cabelo, hijab, mobilidade, roupa, óculos, barba, brinco), então o port é
   a tabela ROUPAS trocada pelas seis peças daqui e mais nada. Melhoria que
   sair aqui deve voltar para lá, e vice-versa.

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
    campo:    { b: "#7a6a4a", s: "#5a4d36", l: "#9a8a66", cos: "#6a5c40",
                c: "#3a4250", cs: "#262c37", cl: "#4d5768",
                sap: "#2a2018", det: "#d8a23a" },
    jaleco:   { b: "#e2e6ea", s: "#b8c0cc", l: "#f6f8fa", cos: "#cdd4dc",
                c: "#3a4250", cs: "#262c37", cl: "#4d5768",
                sap: "#2a2018", det: "#7aa7c7" },
    macacao:  { b: "#4a5a8a", s: "#37436a", l: "#6a7cb0", cos: "#404e78",
                c: "#4a5a8a", cs: "#37436a", cl: "#6a7cb0",
                sap: "#2a2018", det: "#d8a23a" },
    terno:    { b: "#33383f", s: "#22262b", l: "#4a515b", cos: "#2b3037",
                c: "#33383f", cs: "#22262b", cl: "#4a515b",
                sap: "#1a1512", det: "#c2cad6" },
    /* TERNO MARROM, o figurino do professor, e só dele: a paleta é a do
       `terno` do pack de Gestão da Produção, onde ele nasceu. Entra como peça
       PRÓPRIA, e não trocando a cor do `terno` daqui, porque o `terno` está na
       lista do editor: repintá-lo mudaria, sem avisar, o boneco de todo aluno
       que já escolheu "Terno". Não aparece no editor (a lista dele é fixa em
       editor.js), então continua exclusivo. */
    professor: { b: "#6d5231", s: "#43301a", l: "#946f45", cos: "#543d24",
                c: "#43301a", cs: "#2a1d10", cl: "#5b422a",
                sap: "#22190f", det: "#e8edf2" },
    vestido:  { b: "#7a4a5a", s: "#5d3644", l: "#a06a7c", cos: "#6b4050",
                c: "#7a4a5a", cs: "#5d3644", cl: "#a06a7c",
                sap: "#2a2018", det: "#e8dcc4" },
    uniforme: { b: "#5a6a55", s: "#42503f", l: "#7b8f74", cos: "#4e5c4a",
                c: "#42503f", cs: "#2f3a2d", cl: "#5a6a55",
                sap: "#2a2018", det: "#c9c2b0" }
  };
  var METAL = { b: "#a3acb4", s: "#666e76", l: "#dfe5ea" };

  var ESTILOS = ["raspado", "careca", "curto", "crespo", "cacheado",
                 "longo", "coque", "trancas", "afro", "ondulado"];

  /* ---------- escolha segura de paleta ----------
     O motor veio do pack de origem com `ROUPAS[av.roupa || "social"]`, e
     "social" é peça de LÁ: aqui a tabela é campo/jaleco/macacao/terno/
     vestido/uniforme. Com um avatar sem roupa, ou vindo de um save antigo,
     os dois lados do || davam undefined e o primeiro uso de `o.c` derrubava
     a cena inteira, DEPOIS do editor, num ponto sem saída. O mesmo valia
     para índice de pele, cabelo e hijab fora da faixa: nada era limitado.
     Aparência errada é aceitável, cena derrubada não. */
  function daLista(lista, i, padrao) {
    var n = parseInt(i, 10);
    if (!isFinite(n) || n < 0 || n >= lista.length) n = padrao || 0;
    return lista[n];
  }
  function daRoupa(nome) { return ROUPAS[nome] || ROUPAS.campo; }
  function daPele(av) { return daLista(PELE, av && av.pele, 0); }
  function daCabelo(av) { return daLista(CABELO, av && av.cabelo && av.cabelo.cor, 0); }
  function daHijab(av) { return daLista(HIJAB, av && av.corHijab, 0); }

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
    var p = daPele(av);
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
        [bx + 31, cy - 8],                       // arco da sobrancelha
        [bx + 28, cy - 1], [bx + 29, cy + 3],    // entalhe, raso
        [bx + 36, cy + 12], [bx + 35, cy + 14],  // ponta do nariz
        [bx + 28, cy + 17],                      // base do nariz
        [bx + 30, cy + 23],                      // lábio de cima
        [bx + 26, cy + 28],                      // boca
        [bx + 29, cy + 33],                      // lábio de baixo
        [bx + 24, queixo - 6], [bx + 8, queixo + 2],   // queixo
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
    c.globalAlpha = 0.26;
    elipse(c, CX + rx * 0.72, cy + 10, rx * 0.4, 24, p.s);
    elipse(c, CX, queixo - 2, rx * 0.5, 9, p.s);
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
      /* A orelha estava preenchida com o MESMO tom da face e fechada por um
         aro escuro, no meio da bochecha: lia como um buraco, não como
         orelha. Agora vai um pouco mais para trás, preenchida com o tom de
         sombra, aro fino, e uma hélice em C por dentro. */
      c.beginPath(); c.ellipse(CX - 15, cy + 6, 5.4, 9.4, -0.12, 0, Math.PI * 2);
      c.fillStyle = p.s; c.fill();
      c.strokeStyle = CONTORNO; c.lineWidth = 1.7; c.stroke();
      traco(c, [[CX - 17, cy + 1], [CX - 11.5, cy + 5], [CX - 13, cy + 11]], 1.8, p.d, 0.8);
      if (av.brinco) elipse(c, CX - 15, cy + 17, 3, 3, "#e8c46c");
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

    var cab = daCabelo(av);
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
      /* De perfil o olho NÃO é o de frente encolhido: aquele traz esclera
         redonda dos dois lados e lê como rosto virado com um olho só. Aqui
         é uma amêndoa com o canto agudo apontado para o nariz, a íris
         encostada na frente, e a sobrancelha curta acompanhando a testa. */
      var exf = CX + 13;
      c.save();
      c.beginPath();
      c.moveTo(exf - 7, olhoY - 1);
      c.quadraticCurveTo(exf - 1, olhoY - 6, exf + 7, olhoY - 0.5);
      c.quadraticCurveTo(exf - 1, olhoY + 5.5, exf - 7, olhoY - 1);
      c.closePath();
      c.fillStyle = "#f7f3ea"; c.fill();
      c.clip();
      var gi = c.createRadialGradient(exf + 1, olhoY - 1, 1, exf + 2, olhoY, 5.5);
      gi.addColorStop(0, "#6b4a2a"); gi.addColorStop(1, "#2b1c10");
      c.fillStyle = gi;
      c.beginPath(); c.arc(exf + 2.5, olhoY + 0.5, 4.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#140d06";
      c.beginPath(); c.arc(exf + 3, olhoY + 0.5, 1.9, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#ffffff";
      c.beginPath(); c.arc(exf + 1, olhoY - 1.6, 1.2, 0, Math.PI * 2); c.fill();
      c.restore();
      traco(c, [[exf - 7, olhoY - 1.5], [exf - 1, olhoY - 5.5], [exf + 7.5, olhoY - 1]],
            2.4, "#2b1c10", 0.92);
      traco(c, [[exf - 6, olhoY - 12], [exf + 1, olhoY - 15.5], [exf + 8, olhoY - 12.5]],
            3.4, cab.s, 1);
      /* asa do nariz e canto da boca, encostados no lábio da silhueta */
      c.save(); c.globalAlpha = 0.32;
      traco(c, [[CX + 19, olhoY + 10], [CX + 24, olhoY + 13]], 2.2, p.s);
      c.restore();
      traco(c, [[CX + 14, olhoY + 21], [CX + 25, olhoY + 22]], 2.4, "#7a4038", 0.8);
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
     desce pela testa até a sobrancelha, em bx+31. Até 06/09/2026 o cabelo era
     desenhado centrado em CX nas três vistas, então de lado ele inchava para os
     dois lados e AVANÇAVA SOBRE O ROSTO, cobrindo testa, olho e maçã. Esta
     função devolve o caminho que acompanha o crânio: `folga` é o quanto o
     penteado infla além dele (0 no colado, 18 no afro), e a frente sempre morre
     na linha da testa, nunca depois. */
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
    var k = daCabelo(av);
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
         a faixa em que ela desce. Ela está no cabeloFrente, junto da
         costeleta, que é onde uma trança à frente da orelha aparece. */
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
    var k = daCabelo(av);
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
         +20 cai em cima do olho, e foi assim que a primeira tentativa virou
         um risco preto na maçã do rosto. A faixa livre é a do couro, de
         CX-11 a CX-5, colada na borda da orelha. */
      if (e !== "raspado" && e !== "careca") {
        c.fillStyle = k.s;
        c.beginPath();
        c.moveTo(CX - 11, cy - 10);
        c.quadraticCurveTo(CX - 5, cy + 1, CX - 8, cy + 12);
        c.quadraticCurveTo(CX - 12, cy + 1, CX - 11, cy - 10);
        c.fill();
      }

      /* Uma mecha solta caindo à frente da orelha foi tentada e descartada:
         entre a orelha (CX-15) e o olho (CX+13) não há largura que a
         acomode, e em qualquer posição ela lia como alça de capacete
         atravessada no rosto. De perfil as tranças se dizem pelo feixe
         atrás, pelos sulcos na calota e pela costeleta. */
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

  function hijabTras(c, av, topo, vista) {
    var h = daHijab(av);
    var cy = topo + 44, bx = CX - 5;
    c.save();
    if (vista === "perfil") {
      /* De lado o volume do pano fica ATRÁS da cabeça. A forma frontal,
         larga de CX-58 a CX+58, passava do rosto e aparecia como tecido na
         frente do nariz, mesmo estando atrás na ordem de desenho. */
      curva(c, [
        [bx - 54, cy - 18], [bx - 60, cy + 30], [bx - 52, cy + 78],
        [bx - 12, cy + 88], [bx + 16, cy + 70], [bx + 20, cy + 20],
        [bx + 10, cy - 30], [bx - 24, cy - 46], [bx - 54, cy - 18]
      ], true);
    } else {
      curva(c, [
        [CX - 52, cy - 20], [CX - 58, cy + 30], [CX - 52, cy + 78],
        [CX, cy + 88], [CX + 52, cy + 78], [CX + 58, cy + 30],
        [CX + 52, cy - 20], [CX, cy - 46], [CX - 52, cy - 20]
      ], true);
    }
    c.fillStyle = h.s; c.fill(); contorno(c, 3);
    c.restore();
  }

  function hijabFrente(c, av, topo, vista) {
    var h = daHijab(av);
    var cy = topo + 40, queixo = topo + CAB_ALT, bx = CX - 5;
    c.save();

    function contornoDe(pts) {
      c.moveTo(pts[0][0], pts[0][1]);
      for (var i = 1; i < pts.length - 1; i++) {
        c.quadraticCurveTo(pts[i][0], pts[i][1],
          (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
      }
      c.closePath();
    }
    var gh = c.createLinearGradient(CX - 50, 0, CX + 50, 0);
    gh.addColorStop(0, h.l); gh.addColorStop(0.42, h.b); gh.addColorStop(1, h.s);

    if (vista === "perfil") {
      /* DE LADO o pano não é anel: é uma meia-lua que cobre a nuca e o alto
         da cabeça, avança até a têmpora (à frente da orelha, que fica
         coberta) e passa por baixo do queixo. O rosto fica de fora pela
         FRENTE, não por um buraco. Desenhar aqui o anel frontal era o que
         punha a abertura no lugar errado e escondia o rosto atrás do pano. */
      c.beginPath();
      contornoDe([
        [bx + 8, topo - 4], [bx + 6, cy - 18], [bx + 2, cy + 6],
        [bx + 4, cy + 26], [bx + 12, queixo + 4], [bx - 18, queixo + 14],
        [bx - 44, queixo + 2], [bx - 52, cy + 10], [bx - 50, cy - 24],
        [bx - 24, topo - 16], [bx + 8, topo - 4]
      ]);
      c.fillStyle = gh; c.fill(); contorno(c, 3);
      traco(c, [[bx - 34, topo + 6], [bx - 10, topo - 6], [bx + 4, topo + 4]], 3, h.l, 0.4);
    } else if (vista === "costas") {
      /* DE COSTAS não há abertura nenhuma: o pano cobre a cabeça inteira.
         Com a abertura do rosto desenhada aqui, aparecia um oval de pele na
         nuca, como se a pessoa estivesse de frente. */
      c.beginPath();
      contornoDe([
        [CX - 50, cy + 20], [CX - 52, cy - 22], [CX - 30, topo - 12],
        [CX, topo - 18], [CX + 30, topo - 12], [CX + 52, cy - 22],
        [CX + 50, cy + 20], [CX + 44, queixo + 6], [CX, queixo + 18],
        [CX - 44, queixo + 6], [CX - 50, cy + 20]
      ]);
      c.fillStyle = gh; c.fill(); contorno(c, 3);
      traco(c, [[CX - 40, topo + 14], [CX, topo + 2], [CX + 40, topo + 14]], 3, h.l, 0.45);
      /* costura central da nuca, que é o que dá leitura de tecido por trás */
      traco(c, [[CX, topo + 6], [CX + 2, cy + 30], [CX, queixo + 10]], 2.4, h.s, 0.55);
    } else {
      /* DE FRENTE o pano é um ANEL: contorno de fora e abertura do rosto no
         MESMO caminho, preenchido com regra par-ímpar. Recortar a abertura
         depois, com `destination-out`, apagava o rosto que já estava
         desenhado embaixo e o hijab virava uma rosca com buraco escuro. */
      c.beginPath();
      contornoDe([
        [CX - 50, cy + 20], [CX - 52, cy - 22], [CX - 30, topo - 12],
        [CX, topo - 18], [CX + 30, topo - 12], [CX + 52, cy - 22],
        [CX + 50, cy + 20], [CX + 44, queixo + 6], [CX, queixo + 18],
        [CX - 44, queixo + 6], [CX - 50, cy + 20]
      ]);
      contornoDe([
        [CX - 34, cy + 4], [CX - 32, topo + 16], [CX, topo + 8],
        [CX + 32, topo + 16], [CX + 34, cy + 4], [CX + 26, queixo - 6],
        [CX, queixo + 2], [CX - 26, queixo - 6], [CX - 34, cy + 4]
      ]);
      c.fillStyle = gh; c.fill("evenodd"); contorno(c, 3);
      traco(c, [[CX - 40, topo + 14], [CX, topo + 2], [CX + 40, topo + 14]], 3, h.l, 0.45);
    }

    /* dobra caindo sobre o ombro, comum às três vistas */
    c.beginPath();
    c.moveTo(CX - 50, cy + 30);
    c.quadraticCurveTo(CX - 68, cy + 60, CX - 54, cy + 86);
    c.lineTo(CX - 34, cy + 78);
    c.quadraticCurveTo(CX - 42, cy + 54, CX - 38, cy + 32);
    c.closePath();
    c.fillStyle = h.s; c.fill(); contorno(c, 2.5);
    c.restore();
  }

  /* ---------- barba ----------
     O motor veio do UAI-FI sem barba, e aqui ela é obrigatória: o avatar
     do Chrono Prognóstico tem a chave `barba` e o elenco usa. Desenhada no mesmo
     idioma do resto: massa preenchida com gradiente, contorno, e fio por
     cima — o fio é o que separa "mancha no queixo" de barba.

     Geometria de referência (escala nativa): CX 120, cy = topo+40,
     olho = topo+50, queixo = topo+90, raio da cabeça 42 (37 de perfil).
     A massa cobre a mandíbula de orelha a orelha e o queixo, e a borda de
     dentro MERGULHA abaixo da boca, para a boca continuar visível: barba
     que engole a boca lê como focinho. */
  /* ---------------------------------------------------------------
     BARBA CURTA, portada do pack de Gestão da Produção (20/08).
     Convive com a barba() daqui, não a substitui: aquela é a peça do
     EDITOR, massa de mandíbula que o aluno escolhe; esta é sombra de
     baixa opacidade seguindo a mandíbula, com fios curtos por cima, e
     existe para o PROFESSOR, cujo retrato no balão tem barba, e sem ela
     o boneco do mapa não seria ele.
     --------------------------------------------------------------- */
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

  function barba(c, av, topo, vista) {
    if (!av.barba || vista === "costas") return;
    var k = daCabelo(av);
    var cy = topo + 40, olhoY = topo + 50, queixo = topo + CAB_ALT;
    var rx = vista === "perfil" ? CAB_RX - 5 : CAB_RX;
    var bx = CX - 5;

    c.save();
    if (vista === "perfil") {
      /* de perfil a barba é uma cunha: sobe até a costeleta, desce pela
         mandíbula e fecha na ponta do queixo, que na silhueta do rosto
         está em (bx+8, queixo+2) */
      curva(c, [
        [CX - 17, cy + 2], [CX - 15, cy + 24], [CX - 6, cy + 42],
        [bx + 10, queixo + 4], [bx + 27, queixo - 7], [bx + 32, cy + 33],
        [bx + 24, cy + 34], [bx + 8, cy + 36], [CX - 6, cy + 28],
        [CX - 17, cy + 2]
      ], true);
    } else {
      curva(c, [
        [CX - rx - 1, cy + 2], [CX - rx + 2, cy + 24], [CX - 24, queixo - 6],
        [CX, queixo + 5], [CX + 24, queixo - 6], [CX + rx - 2, cy + 24],
        [CX + rx + 1, cy + 2],
        /* volta pela borda de dentro, mergulhando abaixo da boca */
        [CX + 30, olhoY + 16], [CX + 18, olhoY + 28], [CX, olhoY + 31],
        [CX - 18, olhoY + 28], [CX - 30, olhoY + 16],
        [CX - rx - 1, cy + 2]
      ], true);
    }
    var g = c.createLinearGradient(CX - rx, cy, CX + rx, queixo);
    g.addColorStop(0, k.b); g.addColorStop(0.55, k.s); g.addColorStop(1, k.b);
    c.fillStyle = g; c.fill();
    contorno(c, 2.6);
    c.clip();
    /* fio: curto e para baixo, que é como pelo de barba cai */
    c.globalAlpha = 0.34;
    c.strokeStyle = k.l; c.lineWidth = 1.1; c.lineCap = "round";
    var i, x0;
    for (i = -16; i <= 16; i++) {
      x0 = CX + i * (rx / 15);
      c.beginPath();
      c.moveTo(x0, cy + 10);
      c.quadraticCurveTo(x0 + 1.5, cy + 30, x0 - 1, queixo + 2);
      c.stroke();
    }
    c.globalAlpha = 0.22;
    c.strokeStyle = k.s; c.lineWidth = 1.6;
    for (i = -10; i <= 10; i += 2) {
      x0 = CX + i * (rx / 11);
      c.beginPath();
      c.moveTo(x0, cy + 18);
      c.quadraticCurveTo(x0 - 2, cy + 36, x0 + 1, queixo);
      c.stroke();
    }
    c.restore();

    /* bigode: um traço grosso acima da boca, no idioma da sobrancelha */
    c.save();
    if (vista === "perfil") {
      traco(c, [[CX + 6, olhoY + 15], [CX + 15, olhoY + 13], [bx + 29, olhoY + 15]],
            5, k.b, 1);
      traco(c, [[CX + 9, olhoY + 14], [bx + 27, olhoY + 14]], 1.6, k.l, 0.3);
    } else {
      traco(c, [[CX - 17, olhoY + 12], [CX, olhoY + 16], [CX + 17, olhoY + 12]],
            5, k.b, 1);
      traco(c, [[CX - 12, olhoY + 13], [CX, olhoY + 15], [CX + 12, olhoY + 13]],
            1.6, k.l, 0.32);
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
    var o = daRoupa(av.roupa);
    var p = daPele(av);
    var ombro = (av.corpo === "B") ? 36 : 41;
    if (vista === "perfil") ombro -= 14;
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

  function braco(c, av, ombroY, lado, balanco, vista) {
    var o = daRoupa(av.roupa);
    var p = daPele(av);
    var ombro = (av.corpo === "B") ? 36 : 41;
    if (vista === "perfil") ombro -= 14;
    var x = CX + lado * (ombro - 3);
    var dy = balanco * 14, dx = balanco * lado * -8;
    var cotov = ombroY + 44;
    var pulso = ombroY + 96 + dy;
    /* Braço ERGUIDO: o gesto de quem está explicando algo no quadro. Vale só
       para o braço do lado direito, senão o boneco levanta os dois e vira
       rendição. Portado do pack de Gestão da Produção junto com `ponteiro`,
       que é o que faz a pose "ensinar" do professor ler como aula. */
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
      c.quadraticCurveTo(x + lado * 4, cotov,
        x + dx * pontos[m], ombroY + 12 + (pulso - 20 - ombroY) * pontos[m]);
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
    c.strokeStyle = o.l; c.lineWidth = 12.5; c.lineCap = "butt";
    c.beginPath();
    c.moveTo(x + dx, pulso - 22); c.lineTo(x + dx, pulso - 16);
    c.stroke();
    c.strokeStyle = o.cos; c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(x + dx - 6, pulso - 22); c.lineTo(x + dx + 6, pulso - 22);
    c.stroke();
    /* mão: palma oval, polegar de fora e três vincos de dedo */
    c.fillStyle = p.b;
    c.beginPath();
    c.ellipse(x + dx, pulso - 6, 7, 10, 0, 0, Math.PI * 2);
    c.ellipse(x + dx - lado * 6, pulso - 10, 3.4, 5, lado * 0.5, 0, Math.PI * 2);
    c.fill(); contorno(c, 2.2);
    c.globalAlpha = esc * 0.45; c.strokeStyle = p.d; c.lineWidth = 1.2;
    for (var i = -1; i <= 1; i++) {
      c.beginPath();
      c.moveTo(x + dx + i * 3.4, pulso - 3); c.lineTo(x + dx + i * 3.8, pulso + 3);
      c.stroke();
    }
    /* ponteiro na mão erguida, que é o que diz "está dando aula" */
    if (erguido && av.ponteiro) {
      c.globalAlpha = 1;
      c.strokeStyle = "#c9b28a"; c.lineWidth = 4; c.lineCap = "round";
      c.beginPath();
      c.moveTo(x + dx + 2, pulso - 10); c.lineTo(x + dx + 16, pulso - 46);
      c.stroke();
      c.strokeStyle = "#5a4a33"; c.lineWidth = 4;
      c.beginPath();
      c.moveTo(x + dx + 14, pulso - 40); c.lineTo(x + dx + 17, pulso - 48);
      c.stroke();
    }
    c.restore();
  }

  function pernas(c, av, quadrilY, vista, p) {
    var o = daRoupa(av.roupa);
    var saia = av.roupa === "vestido";
    var perfil = vista === "perfil";

    /* De frente as pernas quase não abrem de lado: o que se vê de uma pessoa
       vindo na sua direção é o pé subindo, não a perna escancarando. De
       perfil o passo é para a frente e para trás, e aí sim aparece. */
    var amp = perfil ? 15 : 7;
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
      var pl = daPele(av);
      mat = { b: o.b, s: o.s, l: o.l, cos: o.cos, det: o.det,
              c: pl.b, cs: pl.s, cl: pl.l, sap: o.sap };
    }

    /* Cada perna é esticada até o chão, e só encurta o tanto que estiver
       levantada. É isso que trava o pé, em vez de um seno somado por fora. */
    var eixo = perfil ? CX - 9 : CX;
    var lado = perfil ? 0 : 11;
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
    perna(c, atras.x, quadrilY, atras.alt, mat, perfil, atras.passo > 0);
    perna(c, frente.x, quadrilY, frente.alt, mat, false, frente.passo > 0);
  }

  function perna(c, x, y, alt, o, tras, frente) {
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
      c.strokeStyle = "rgba(0,0,0,0.26)"; c.lineWidth = 19;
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
    /* sapato: sola clara, peito do pé e cadarço */
    var sy = y + alt;
    c.fillStyle = tras ? "#1d1811" : o.sap;
    c.beginPath();
    c.moveTo(x - 10, sy - 6);
    c.quadraticCurveTo(x - 12, sy + 8, x + (frente ? 20 : 12), sy + 9);
    c.quadraticCurveTo(x + (frente ? 22 : 14), sy - 2, x + 9, sy - 8);
    c.closePath(); c.fill(); contorno(c, 2.5);
    retangulo(c, x - 10, sy + 7, (frente ? 30 : 24), 2.5, "#8e887a");
    if (!tras) {
      c.strokeStyle = "#e6e2d8"; c.lineWidth = 1.6; c.globalAlpha = 0.8;
      for (var i = 0; i < 3; i++) {
        c.beginPath();
        c.moveTo(x - 4, sy - 5 + i * 3); c.lineTo(x + 6, sy - 7 + i * 3);
        c.stroke();
      }
    }
    c.restore();
  }

  /* ---------- cadeira de rodas ---------- */
  function cadeira(c, av, assentoY, vista, fase) {
    var o = daRoupa(av.roupa);
    c.save();
    /* pernas dobradas sobre o apoio */
    c.strokeStyle = o.c; c.lineWidth = 19; c.lineCap = "round";
    [[-22], [12]].forEach(function (p) {
      c.beginPath();
      c.moveTo(CX + p[0], assentoY);
      c.quadraticCurveTo(CX + p[0] + 4, assentoY + 26, CX + p[0] + 2, assentoY + 42);
      c.stroke();
    });
    c.fillStyle = o.sap;
    c.fillRect(CX - 34, assentoY + 40, 26, 12);
    c.fillRect(CX + 4, assentoY + 40, 26, 12);
    /* quadro */
    c.strokeStyle = METAL.b; c.lineWidth = 7; c.lineCap = "round";
    c.beginPath();
    c.moveTo(CX - 56, assentoY - 6); c.lineTo(CX + 56, assentoY - 6);
    c.moveTo(CX - 58, assentoY - 2); c.lineTo(CX - 44, assentoY + 46);
    c.moveTo(CX + 58, assentoY - 2); c.lineTo(CX + 44, assentoY + 46);
    c.stroke();
    c.strokeStyle = METAL.l; c.lineWidth = 2.5;
    c.beginPath();
    c.moveTo(CX - 54, assentoY - 9); c.lineTo(CX + 54, assentoY - 9);
    c.stroke();
    /* encosto */
    c.strokeStyle = METAL.s; c.lineWidth = 7;
    c.beginPath();
    c.moveTo(CX - 46, assentoY - 6); c.lineTo(CX - 46, assentoY - 76);
    c.moveTo(CX + 46, assentoY - 6); c.lineTo(CX + 46, assentoY - 76);
    c.stroke();
    c.fillStyle = "#2f3640";
    c.fillRect(CX - 46, assentoY - 78, 92, 16);
    c.restore();

    if (vista === "perfil") {
      roda(c, CX - 4, assentoY + 26, 40, fase);
    } else {
      roda(c, CX - 50, assentoY + 26, 38, fase);
      roda(c, CX + 50, assentoY + 26, 38, fase);
    }
    /* rodinha da frente */
    c.save();
    elipse(c, CX + 58, assentoY + 50, 11, 11, "#1e2226");
    elipse(c, CX + 58, assentoY + 50, 4, 4, METAL.b);
    c.restore();
  }

  function roda(c, x, y, raio, fase) {
    c.save();
    /* pneu, com banda de rodagem */
    c.strokeStyle = "#1b1f23"; c.lineWidth = 8;
    c.beginPath(); c.arc(x, y, raio, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = "#2a3036"; c.lineWidth = 1.6; c.globalAlpha = 0.8;
    for (var t = 0; t < 20; t++) {
      var a = (t / 20) * Math.PI * 2 + fase * 0.11;
      c.beginPath();
      c.moveTo(x + Math.cos(a) * (raio - 3), y + Math.sin(a) * (raio - 3));
      c.lineTo(x + Math.cos(a) * (raio + 2), y + Math.sin(a) * (raio + 2));
      c.stroke();
    }
    c.globalAlpha = 1;
    /* aro de impulso */
    c.strokeStyle = METAL.s; c.lineWidth = 2.4;
    c.beginPath(); c.arc(x, y, raio - 9, 0, Math.PI * 2); c.stroke();
    /* raios finos, que só existem nesta resolução */
    c.strokeStyle = "#565e66"; c.lineWidth = 1.4;
    for (var k = 0; k < 10; k++) {
      var ang = (k / 10) * Math.PI * 2 + fase * 0.2;
      c.beginPath();
      c.moveTo(x + Math.cos(ang) * 7, y + Math.sin(ang) * 7);
      c.lineTo(x + Math.cos(ang) * (raio - 9), y + Math.sin(ang) * (raio - 9));
      c.stroke();
    }
    elipse(c, x, y, 6.5, 6.5, METAL.s);
    elipse(c, x - 1.5, y - 1.5, 2.4, 2.4, METAL.b);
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

  /* onde o pé encosta, na escala nativa */
  var CHAO = 335;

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
    if (cadeirante) {
      cadeira(c, av, quadrilY, vista, pose.andando ? pose.fase : 0);
    } else {
      pernas(c, av, quadrilY, vista, pose.p);
    }
    if (vista === "perfil") braco(c, av, ombroY, 1, -pose.p.braco, vista);
    torso(c, av, ombroY, vista);
    braco(c, av, ombroY, -1, pose.p.braco, vista);
    if (vista !== "perfil") braco(c, av, ombroY, 1, -pose.p.braco, vista);
    cabeca(c, av, topoCabeca, vista, exp || "neutro");
    barba(c, av, topoCabeca, vista);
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

  /* ---------- chave do cache: SÓ o que pinta pixel ----------
     A chave saía de JSON.stringify(av) inteiro, e o avatar carrega campos que
     não desenham nada: `nome`, sobretudo. No editor de perito, o preview
     redesenha a cada 120 ms e o aluno digita o nome do perito enquanto olha
     para ele; cada tecla inventava um avatar "novo", recunhava os doze quadros
     do preview e abandonava os doze anteriores, que ficavam presos no cache
     para sempre. Doze teclas custavam 108 quadros, 5,7 MB no desktop e 12,8 MB
     num celular DPR 3, sem um pixel de diferença na tela. */
  function chaveAv(av) {
    var c = (av && av.cabelo) || {};
    return (av.corpo === "B" ? "B" : "A") +
      (av.pele | 0) + ":" + (c.estilo | 0) + "," + (c.cor | 0) +
      ":" + (av.hijab ? "h" + (av.corHijab | 0) : "-") +
      ":" + (av.mobilidade === "cadeira" ? "c" : "p") +
      ":" + (av.roupa || "") +
      ":" + (av.oculos ? 1 : 0) + (av.barba ? 1 : 0) + (av.brinco ? 1 : 0) +
      /* `barbaCurta`, `aponta` e `ponteiro` MUDAM O DESENHO e por isso entram
         na chave. Ficaram de fora quando a chave foi enxugada, e o efeito era
         mudo: a pose "ensinar" do professor devolvia o quadro "parado" já em
         cache, de braço baixo, porque a única diferença entre as duas está em
         campos que a chave ignorava. */
      (av.barbaCurta ? 1 : 0) + (av.aponta ? 1 : 0) + (av.ponteiro ? 1 : 0);
  }

  /* ---------- teto do cache, com despejo do menos usado ----------
     Sem teto, o cache só crescia: varrer os 80 combos de cabelo do editor
     (10 estilos × 8 cores) retinha 720 quadros, 38 MB no desktop e 85 MB num
     celular DPR 3, e nada disso era liberado ao sair do editor. 240 quadros é
     folga larga para o pior caso real de uma cena (o perito com os seus doze
     quadros mais uma dúzia de NPCs parados), e é o que sobra em memória.
     LRU simples: cada acerto carimba o uso, o despejo leva o carimbo mais
     antigo. Zerar o canvas devolve o backing store na hora, sem esperar o
     coletor. */
  /* O teto cai com a escala: cada quadro pesa 48e×72e×4 bytes, 14 KB em e=1,
     124 KB em e=3 e 221 KB em e=4. Em e=4, 240 quadros seriam 53 MB, então o
     teto vale 240 até e=3 e 135 em e=4, o que segura a memória perto de 30 MB. */
  function limiteCache() { return escalaTela() >= 4 ? 135 : 240; }
  var cache = {}, nCache = 0, usoAtual = 0;

  function despejarVelho() {
    var pior = null, piorUso = Infinity, k;
    for (k in cache) if (cache[k].uso < piorUso) { piorUso = cache[k].uso; pior = k; }
    /* contador e cache não podem divergir: se o cache está vazio e o contador
       diz que não, o `while` do teto giraria para sempre e travaria o jogo */
    if (pior === null) { nCache = 0; return; }
    var v = cache[pior].cv;
    v.width = 0; v.height = 0;
    delete cache[pior];
    nCache--;
  }

  function quadroCv(av, vista, quadro, exp) {
    var e = escalaTela();
    av = av || {};
    var arte = spriteDe(av);
    var chave = (av.sprite || "") + (arte ? "!" : "") + "|" + chaveAv(av) + "|" + vista + "|" + quadro + "|" + (exp || "") + "|" + e;
    var achou = cache[chave];
    if (achou && achou.arte === arte) { achou.uso = ++usoAtual; return achou.cv; }
    if (achou) {
      achou.cv.width = 0; achou.cv.height = 0;
      delete cache[chave]; nCache--;
    }

    var cv = w.document.createElement("canvas");
    cv.width = LARG * e; cv.height = ALT * e;
    var c = cv.getContext("2d");
    c.imageSmoothingEnabled = !arte || e < 2;
    if ("imageSmoothingQuality" in c) c.imageSmoothingQuality = "high";
    if (arte) {
      pintarSprite(c, arte, av, vista, quadro, cv.width, cv.height);
    } else {
      var big = daRascunho(), bc = big.getContext("2d");
      bc.setTransform(1, 0, 0, 1, 0, 0);
      bc.clearRect(0, 0, NAT_LARG, NAT_ALT);
      montarEm(bc, av, vista, quadro, exp);
      c.drawImage(big, 0, 0, NAT_LARG, NAT_ALT, 0, 0, cv.width, cv.height);
    }
    while (nCache >= limiteCache()) despejarVelho();
    cache[chave] = { cv: cv, arte: arte, uso: ++usoAtual };
    nCache++;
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
     reduzida só até 128, o que aproveita a resolução nativa inteira */
  function retratoAvatar(avatar, exp, tam) {
    /* 256 por padrão (era 128): o balão mostra o retrato em até 112 px de
       CSS, que numa tela DPR 2 são 224 pixels reais, e o recorte da fonte
       tem 160 px de desenho vetorial para dar. Quem quiser menor passa tam. */
    tam = tam || 256;
    var arte = spriteDe(avatar);
    if (arte) {
      var retrato = w.document.createElement("canvas");
      retrato.width = tam; retrato.height = tam;
      var rc = retrato.getContext("2d");
      rc.imageSmoothingEnabled = tam < 256;
      rc.drawImage(arte.retrato, 0, 0, tam, tam);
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
    /* diagnóstico do cache: quantos quadros e quantos bytes de canvas
       eles retêm. É por aqui que a bancada mede o custo do editor. */
    cacheInfo: function () {
      var n = 0, bytes = 0, k;
      for (k in cache) { n++; bytes += cache[k].cv.width * cache[k].cv.height * 4; }
      return { n: n, bytes: bytes, limite: limiteCache() };
    },
    /* devolve o quadro em tamanho NATIVO, para conferência e folha de contato */
    nativoCv: function (av, vista, quadro, exp) {
      var cv = w.document.createElement("canvas");
      cv.width = NAT_LARG; cv.height = NAT_ALT;
      montarEm(cv.getContext("2d"), av || {}, vista, quadro, exp);
      return cv;
    }
  };
})(window);
