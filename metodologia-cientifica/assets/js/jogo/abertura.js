/* ============================================================
   Chrono Método — abertura.js
   A VINHETA de abertura, no formato do UAI-FI: quatro planos de
   estabelecimento com cartões de elenco, fechando no logotipo, sobre o
   tema-assinatura do audio.js.

   Os quatro planos contam a premissa sem uma linha de texto: a sala de
   aula (de onde o aluno sai), a oficina da Epoch (a máquina do tempo do
   professor), o Portão do Tempo (a travessia) e a ideia que ninguém
   ouviu (o que se vai mudar). O corte cai no tempo forte: cada plano dura um compasso do
   tema, e o logotipo entra na cabeça do compasso 5.

   Nada aqui reproduz ativo, marca, personagem ou trilha de obra
   existente. A homenagem é ao FORMATO, e todos os planos são desenhados
   por código, sem um arquivo de imagem sequer (o professor vem da folha
   em base64 do prof_arte.js, que não suja o canvas em file://).
   ============================================================ */
(function (w, d) {
  "use strict";

  var CHAVE_SESSAO = "mc_jogo_vinheta";
  var API = { _fundo: null };
  var W = 960, H = 540;
  /* 150 BPM no tema "abertura": um compasso = 1,6 s. Quatro planos de um
     compasso e o logotipo em dois e meio fecham em 10,4 s. */
  var DUR_PLANO = 1.6;
  var DUR_LOGO = 4.0;
  var DURACAO = 4 * DUR_PLANO + DUR_LOGO;

  var reduzido = false;
  try {
    reduzido = !!(w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches);
  } catch (e) {}

  /* ---------- utilitários de desenho ---------- */

  var ESTRELAS = [];
  (function () {
    var s = 20260815;
    function r() { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }
    for (var i = 0; i < 70; i++) ESTRELAS.push({ x: r() * W, y: r() * 300, b: 0.3 + r() * 0.7, v: 0.6 + r() * 2 });
  })();

  function ceuNoite(c, t, y0, y1) {
    var g = c.createLinearGradient(0, 0, 0, y1 || H);
    g.addColorStop(0, "#060915"); g.addColorStop(0.62, "#0b1230"); g.addColorStop(1, "#151c46");
    c.fillStyle = g; c.fillRect(0, 0, W, y1 || H);
    for (var i = 0; i < ESTRELAS.length; i++) {
      var e = ESTRELAS[i];
      if (e.y > (y0 || 300)) continue;
      c.fillStyle = "rgba(226,232,245," + (e.b * (0.5 + 0.5 * Math.sin(t * e.v + i))).toFixed(3) + ")";
      c.fillRect(e.x, e.y, 2, 2);
    }
  }

  /* relógio-órbita: órbitas elípticas e um planeta em marcha, o relógio
     natural da história da ciência (o pêndulo do título é o de Galileu).
     Respeita o globalAlpha corrente, para o logotipo poder surgir em fade. */
  function orbitas(c, cx, cy, R, t) {
    c.save();
    var ga = c.globalAlpha;
    c.globalAlpha = ga * 0.92;
    c.fillStyle = "#0d1322";
    c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.fill();
    var inc = -0.35;
    for (var k = 1; k <= 4; k++) {
      var rx = R * 0.22 * k, ry = rx * 0.42;
      c.strokeStyle = "rgba(212,175,55," + (0.72 - k * 0.12).toFixed(2) + ")";
      c.lineWidth = k === 4 ? 1 : 2;
      c.beginPath(); c.ellipse(cx, cy, rx, ry, inc, 0, Math.PI * 2); c.stroke();
    }
    var gs = c.createRadialGradient(cx, cy, 2, cx, cy, 14);
    gs.addColorStop(0, "#fff3c4"); gs.addColorStop(1, "#d4af37");
    c.fillStyle = gs; c.beginPath(); c.arc(cx, cy, 11, 0, Math.PI * 2); c.fill();
    var a = t * 0.9, rx3 = R * 0.66, ry3 = rx3 * 0.42;
    var ex = Math.cos(a) * rx3, ey = Math.sin(a) * ry3;
    var px = cx + ex * Math.cos(inc) - ey * Math.sin(inc);
    var py = cy + ex * Math.sin(inc) + ey * Math.cos(inc);
    c.fillStyle = "#5a96dd"; c.beginPath(); c.arc(px, py, 6, 0, Math.PI * 2); c.fill();
    c.globalAlpha = ga;
    c.strokeStyle = "#d4af37"; c.lineWidth = 4;
    c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.stroke();
    c.restore();
  }


  /* o desenho de giz no quadro (476×212 na escala 1, canto em qx,qy): a
     tríade do método, caixa a caixa, feita na hora */
  function giz(c, p, qx, qy, k) {
    var av = Math.min(1, p * 1.7);
    c.save();
    c.translate(qx, qy); c.scale(k, k);
    c.textAlign = "center";
    c.font = "700 20px 'IBM Plex Mono', monospace";
    c.fillStyle = "#e8d9a8";
    c.fillText("METODOLOGIA CIENTÍFICA", 238, 30);
    var rot = ["PROBLEMA", "HIPÓTESE", "TESTE"], cores = ["#e6efe8", "#e8d9a8", "#cfe0ff"];
    for (var b = 0; b < 3; b++) {
      var vis = Math.max(0, Math.min(1, av * 3 - b));
      if (vis <= 0) continue;
      var bx = 20 + b * 152, by = 72;
      c.globalAlpha = vis;
      c.strokeStyle = cores[b]; c.lineWidth = 3; c.strokeRect(bx, by, 128, 54);
      c.fillStyle = cores[b];
      c.font = "700 17px 'IBM Plex Mono', monospace";
      c.fillText(rot[b], bx + 64, by + 33);
      if (b < 2) { c.beginPath(); c.moveTo(bx + 132, by + 27); c.lineTo(bx + 148, by + 27); c.stroke(); }
      c.globalAlpha = 1;
    }
    if (av > 0.9) {
      c.font = "italic 15px 'IBM Plex Sans', sans-serif"; c.fillStyle = "#cfe0d6";
      c.fillText("que resultado derrubaria a hipótese?", 238, 172);
    }
    c.textAlign = "start";
    c.restore();
  }

  /* ---------- plano 1: a sala de aula, onde toda missão começa ---------- */
  function planoSala(c, t, p) {
    c.fillStyle = "#14181f"; c.fillRect(0, 0, W, H);
    // janela da noite, à direita
    c.fillStyle = "#0a1024"; c.fillRect(690, 74, 216, 168);
    for (var i = 0; i < ESTRELAS.length; i += 3) {
      var e = ESTRELAS[i];
      var jx = 700 + (e.x % 196), jy = 84 + (e.y % 148);
      c.fillStyle = "rgba(226,232,245," + (e.b * (0.4 + 0.6 * Math.sin(t * e.v + i))).toFixed(3) + ")";
      c.fillRect(jx, jy, 2, 2);
    }
    c.strokeStyle = "#3a424e"; c.lineWidth = 6; c.strokeRect(690, 74, 216, 168);
    c.beginPath(); c.moveTo(798, 74); c.lineTo(798, 242);
    c.moveTo(690, 158); c.lineTo(906, 158); c.stroke();

    // quadro verde
    c.fillStyle = "#1d3a30"; c.fillRect(84, 66, 500, 236);
    c.strokeStyle = "#5b4a2c"; c.lineWidth = 10; c.strokeRect(84, 66, 500, 236);
    c.fillStyle = "#26483c"; c.fillRect(96, 78, 476, 212);

    giz(c, p, 96, 78, 1);

    // carteiras em silhueta
    for (var f = 0; f < 3; f++) {
      for (var col = 0; col < 5; col++) {
        var x = 62 + col * 178 + f * 22, y = 360 + f * 58;
        c.fillStyle = f === 2 ? "#191d24" : "#1c212a";
        c.fillRect(x, y, 118, 12);
        c.fillRect(x + 10, y + 12, 8, 30);
        c.fillRect(x + 100, y + 12, 8, 30);
      }
    }
    // o professor, ensinando
    /* A guarda era `POSES.complete`, a folha de sprites carregada. Não há
       mais folha: o professor é desenhado pelo corpo.js, que está pronto
       assim que o script carrega. */
    if (w.ProfArte && w.Corpo) {
      w.ProfArte.desenharPose(c, "ensinar", 596, 168, 0);
    }
    // poeira de giz na luz da janela
    for (var k = 0; k < 22; k++) {
      var px = 700 + ((k * 97 + t * 12) % 190);
      var py = 250 + ((k * 53 + t * 26) % 240);
      c.fillStyle = "rgba(232,236,244,.10)";
      c.fillRect(px, py, 2, 2);
    }
  }

  /* ---------- plano 2: a oficina, com a Epoch carregando ---------- */
  function planoOficina(c, t, p) {
    c.fillStyle = "#0e1116"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#171c24"; c.fillRect(0, 372, W, 168);
    // bancada e ferramentas ao fundo
    c.fillStyle = "#1b2029"; c.fillRect(40, 250, 210, 122);
    c.fillStyle = "#2a3240";
    for (var i = 0; i < 5; i++) c.fillRect(56 + i * 38, 214 + (i % 2) * 12, 8, 36);
    c.fillStyle = "#232a35"; c.fillRect(716, 236, 204, 136);
    // painel de mostradores, piscando fora de fase
    for (var m = 0; m < 6; m++) {
      var lig = Math.sin(t * 3.4 + m * 1.7) > -0.1;
      c.fillStyle = lig ? (m % 3 === 0 ? "#d8a23a" : m % 3 === 1 ? "#5fae86" : "#ef6b5e") : "#2b333f";
      c.fillRect(736 + (m % 3) * 58, 258 + ((m / 3) | 0) * 46, 40, 26);
    }
    // cabos no chão
    c.strokeStyle = "#2b323d"; c.lineWidth = 7;
    for (var k = 0; k < 3; k++) {
      c.beginPath();
      c.moveTo(250 + k * 40, 372);
      c.bezierCurveTo(360, 452 + k * 14, 560, 430 + k * 10, 700, 372);
      c.stroke();
    }
    // a EPOCH: casulo com dois anéis girando em sentidos opostos
    var cx = W / 2, cy = 288;
    var carga = Math.min(1, p * 1.25);
    c.save();
    var brilho = c.createRadialGradient(cx, cy, 8, cx, cy, 190);
    brilho.addColorStop(0, "rgba(216,162,58," + (0.28 * carga).toFixed(3) + ")");
    brilho.addColorStop(1, "rgba(216,162,58,0)");
    c.fillStyle = brilho; c.fillRect(cx - 200, cy - 200, 400, 400);
    c.restore();

    c.fillStyle = "#20262f";
    c.beginPath(); c.ellipse(cx, cy + 84, 132, 26, 0, 0, Math.PI * 2); c.fill();
    // casulo
    var casulo = c.createLinearGradient(cx - 60, cy - 90, cx + 60, cy + 80);
    casulo.addColorStop(0, "#7f8ea4"); casulo.addColorStop(0.5, "#39424f"); casulo.addColorStop(1, "#1d232c");
    c.fillStyle = casulo;
    c.beginPath(); c.ellipse(cx, cy, 62, 92, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#c2cad6"; c.lineWidth = 3; c.stroke();
    // vidro da cabine
    c.fillStyle = "rgba(140,200,235,.30)";
    c.beginPath(); c.ellipse(cx, cy - 26, 38, 44, 0, 0, Math.PI * 2); c.fill();
    epochAneis(c, t, carga, cx, cy, 1);
    // barra de carga da máquina (à direita, livre do cartão de elenco)
    barraCarga(c, carga, cx + 32, 448);
  }

  /* os dois anéis da Epoch girando em sentidos opostos e, passada a metade
     da carga, os arcos elétricos; k escala o conjunto em volta de cx,cy */
  function epochAneis(c, t, carga, cx, cy, k) {
    for (var a = 0; a < 2; a++) {
      var ang = t * (a ? -1.5 : 2.1);
      c.save();
      c.translate(cx, cy); c.scale(k, k); c.rotate(ang);
      c.strokeStyle = a ? "rgba(216,162,58,.92)" : "rgba(194,202,214,.85)";
      c.lineWidth = a ? 7 : 5;
      c.beginPath(); c.ellipse(0, 0, 128 - a * 22, 46 + a * 16, 0, 0, Math.PI * 2); c.stroke();
      c.fillStyle = a ? "#f0c46c" : "#e2e8f2";
      c.beginPath(); c.arc(128 - a * 22, 0, 6, 0, Math.PI * 2); c.fill();
      c.restore();
    }
    if (carga > 0.5) {
      for (var s = 0; s < 3; s++) {
        var aa = t * 9 + s * 2.1;
        if (Math.sin(aa) < 0.55) continue;
        c.strokeStyle = "rgba(180,222,255,.85)"; c.lineWidth = 2;
        c.beginPath();
        var x0 = cx + Math.cos(aa) * 70 * k, y0 = cy + Math.sin(aa) * 96 * k;
        c.moveTo(x0, y0);
        c.lineTo(x0 + (Math.cos(aa) * 26 + 8) * k, y0 + (Math.sin(aa) * 26 - 6) * k);
        c.lineTo(x0 + Math.cos(aa) * 48 * k, y0 + (Math.sin(aa) * 48 + 6) * k);
        c.stroke();
      }
    }
  }

  function barraCarga(c, carga, x, y) {
    c.fillStyle = "#1b2029"; c.fillRect(x, y, 220, 14);
    c.fillStyle = "#d8a23a"; c.fillRect(x + 2, y + 2, 216 * carga, 10);
    c.fillStyle = "#8b97a6";
    c.font = "12px 'IBM Plex Mono', monospace";
    c.textAlign = "center";
    c.fillText("EPOCH · CARGA " + Math.round(carga * 100) + "%", x + 110, y + 32);
    c.textAlign = "start";
  }

  /* ---------- plano 3: o Portão do Tempo se abrindo ---------- */
  function planoPortao(c, t, p) {
    c.fillStyle = "#07090f"; c.fillRect(0, 0, W, H);
    var cx = W / 2, cy = 268;
    var abre = Math.min(1, p * 1.4);

    vortice(c, t, abre, cx, cy, 1);

    // chão e a silhueta do perito entrando
    c.fillStyle = "#0c1018"; c.fillRect(0, 430, W, 110);
    c.fillStyle = "rgba(150,205,255," + (0.18 * abre).toFixed(3) + ")";
    c.beginPath(); c.ellipse(cx, 442, 210 * abre, 26 * abre, 0, 0, Math.PI * 2); c.fill();
    /* a silhueta do perito entrando na luz: fica À DIREITA do cartão de
       elenco e recortada contra o clarão, que é o que a faz ler */
    var sx = 430 + p * 62;
    c.fillStyle = "#04060b";
    c.fillRect(sx - 11, 336, 22, 66);          // tronco
    c.beginPath(); c.arc(sx, 324, 15, 0, Math.PI * 2); c.fill();
    c.fillRect(sx - 19, 348, 9, 34);           // braços
    c.fillRect(sx + 10, 348, 9, 34);
    c.fillRect(sx - 10, 402, 8, 28);           // pernas
    c.fillRect(sx + 3, 402, 8, 28);
    // fio de luz do portal na borda de cima, para a silhueta não virar borrão
    c.strokeStyle = "rgba(170,214,255,.5)"; c.lineWidth = 2;
    c.beginPath(); c.arc(sx, 324, 15, -Math.PI * 0.95, -Math.PI * 0.2); c.stroke();
    c.beginPath(); c.moveTo(sx - 11, 338); c.lineTo(sx + 11, 338); c.stroke();

    contadorAno(c, p, 118);
  }

  /* o vórtice do Portão: elipses concêntricas girando e o núcleo de luz */
  function vortice(c, t, abre, cx, cy, k) {
    c.save();
    c.translate(cx, cy); c.scale(k, k);
    for (var i = 12; i >= 1; i--) {
      var r = i * 26 * (0.35 + 0.65 * abre);
      var giro = t * (0.5 + i * 0.12);
      c.save(); c.rotate(giro * (i % 2 ? 1 : -1));
      var al = (0.10 + 0.5 * (1 - i / 13)) * abre;
      c.strokeStyle = i % 3 === 0
        ? "rgba(239,107,94," + al.toFixed(3) + ")"
        : "rgba(150,205,255," + al.toFixed(3) + ")";
      c.lineWidth = 3;
      c.beginPath(); c.ellipse(0, 0, r, r * 0.72, 0, 0, Math.PI * 2); c.stroke();
      c.restore();
    }
    var nucleo = c.createRadialGradient(0, 0, 4, 0, 0, 90 * abre);
    nucleo.addColorStop(0, "rgba(255,255,255," + (0.95 * abre).toFixed(3) + ")");
    nucleo.addColorStop(0.4, "rgba(180,222,255," + (0.6 * abre).toFixed(3) + ")");
    nucleo.addColorStop(1, "rgba(90,140,220,0)");
    c.fillStyle = nucleo;
    c.beginPath(); c.arc(0, 0, 92 * abre, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  /* contador de ano correndo para trás, centrado no alto do quadro */
  function contadorAno(c, p, y) {
    var ano = Math.round(2026 - (2026 - 1847) * Math.min(1, p * 1.1));
    c.textAlign = "center";
    c.font = "700 54px 'IBM Plex Mono', monospace";
    c.lineWidth = 7; c.strokeStyle = "#05070c";
    c.strokeText(String(ano), W / 2, y);
    c.fillStyle = "#f0c46c"; c.fillText(String(ano), W / 2, y);
    c.font = "12px 'IBM Plex Mono', monospace";
    c.lineWidth = 4; c.strokeText("PORTÃO DO TEMPO · DESTINO TRAVADO", W / 2, y + 24);
    c.fillStyle = "#8b97a6";
    c.fillText("PORTÃO DO TEMPO · DESTINO TRAVADO", W / 2, y + 24);
    c.textAlign = "start";
  }

  /* ---------- plano 4: a ideia que ninguém ouviu ---------- */
  function planoIdeia(c, t, p) {
    c.fillStyle = "#0b0a12"; c.fillRect(0, 0, W, H);
    // janela da noite, à direita, com as mesmas estrelas do plano 1
    c.fillStyle = "#0a1024"; c.fillRect(690, 64, 216, 168);
    for (var i = 0; i < ESTRELAS.length; i += 3) {
      var e = ESTRELAS[i];
      var jx = 700 + (e.x % 196), jy = 74 + (e.y % 148);
      c.fillStyle = "rgba(226,232,245," + (e.b * (0.4 + 0.6 * Math.sin(t * e.v + i))).toFixed(3) + ")";
      c.fillRect(jx, jy, 2, 2);
    }
    c.strokeStyle = "#3a3448"; c.lineWidth = 6; c.strokeRect(690, 64, 216, 168);
    c.beginPath(); c.moveTo(798, 64); c.lineTo(798, 232); c.moveTo(690, 148); c.lineTo(906, 148); c.stroke();
    // a escrivaninha
    c.fillStyle = "#3a2a1c"; c.fillRect(120, 330, 720, 22);
    c.fillStyle = "#2a1e14"; c.fillRect(150, 352, 26, 150); c.fillRect(784, 352, 26, 150);
    c.fillStyle = "#4a3624"; c.fillRect(120, 352, 720, 8);
    // a vela, com a chama tremendo, e o halo que cresce com o plano
    c.fillStyle = "#e9dfc4"; c.fillRect(244, 270, 14, 60);
    var fl = 12 + Math.sin(t * 9) * 2 + Math.sin(t * 23);
    var halo = c.createRadialGradient(251, 262, 4, 251, 262, 180);
    halo.addColorStop(0, "rgba(255,200,120," + (0.22 * Math.min(1, p * 2)).toFixed(3) + ")");
    halo.addColorStop(1, "rgba(255,200,120,0)");
    c.fillStyle = halo; c.fillRect(60, 80, 400, 320);
    var chama = c.createRadialGradient(251, 262, 1, 251, 262, fl);
    chama.addColorStop(0, "#fff6d2"); chama.addColorStop(0.45, "#ffb347"); chama.addColorStop(1, "rgba(255,120,40,0)");
    c.fillStyle = chama; c.beginPath(); c.ellipse(251, 262, fl * 0.55, fl, 0, 0, Math.PI * 2); c.fill();
    // a pilha de páginas que ninguém leu, crescendo com o plano
    var n = 3 + Math.floor(Math.min(1, p * 1.3) * 9);
    for (var k = 0; k < n; k++) {
      c.save();
      c.translate(470, 326 - k * 5);
      c.rotate((k % 2 ? 1 : -1) * 0.02 * (k % 3));
      c.fillStyle = k === n - 1 ? "#efe9d6" : "#d9d2bd";
      c.fillRect(-90, -4, 180, 5);
      c.restore();
    }
    // quem escreveu, de costas para nós, olhando a vela
    c.fillStyle = "#04060b";
    c.fillRect(600, 250, 34, 90);
    c.beginPath(); c.arc(617, 236, 17, 0, Math.PI * 2); c.fill();
    c.fillRect(586, 262, 12, 48); c.fillRect(636, 262, 12, 48);
    legenda(c, LEGENDA_IDEIA);
  }

  var LEGENDA_IDEIA = "O CONHECIMENTO EXISTE, DISPERSO · FALTA SER TESTADO E OUVIDO";

  function legenda(c, texto) {
    c.textAlign = "center";
    c.font = "12px 'IBM Plex Mono', monospace";
    c.lineWidth = 4; c.strokeStyle = "rgba(8,7,10,.85)";
    c.strokeText(texto, W / 2, 512);
    c.fillStyle = "#c2cad6";
    c.fillText(texto, W / 2, 512);
    c.textAlign = "start";
  }

  /* ============================================================
     FUNDOS EM IMAGEM (18/11/2026). Os quatro planos e o logotipo ganharam
     ilustrações em pixel art da biblioteca da família
     (_arte_jogos/aberturas/chrono e mc), embutidas no arte_abertura.js, que o
     gerar_abertura.py gera. A imagem é só o cenário: o que dá sentido ao
     plano e se mexe (o giz, os anéis e a carga da Epoch, o vórtice e o ano,
     a chama da vela) e todo texto continuam em código por cima, com a
     grafia exata. O professor e o perito saem das folhas da biblioteca.
     Sem o módulo, ou com imagem que não decodificou, cada plano cai no
     desenho por código acima, intacto.
     ============================================================ */
  var IMAGENS = {}, CARREGANDO = [];
  (function () {
    var fontes = w.ARTE_ABERTURA || {};
    Object.keys(fontes).forEach(function (nome) {
      var img = new w.Image();
      CARREGANDO.push(new Promise(function (fim) { img.onload = img.onerror = function () { fim(); }; }));
      img.src = fontes[nome];
      IMAGENS[nome] = img;
    });
  })();

  function imagem(nome) {
    var img = IMAGENS[nome];
    return img && img.complete && img.naturalWidth > 0 ? img : null;
  }

  /* o fundo inteiro, ampliado por vizinho mais próximo; false se não há imagem */
  function fundo(c, nome) {
    var img = imagem(nome);
    if (!img) return false;
    c.save();
    c.imageSmoothingEnabled = false;
    c.drawImage(img, 0, 0, W, H);
    c.restore();
    API._fundo = nome;
    return true;
  }

  /* um pedaço do fundo (retângulo r no quadro 960×540) no retrato de um cartão */
  function recorte(c, nome, r, x, y, l, a) {
    var img = imagem(nome);
    if (!img) return false;
    var k = img.naturalWidth / W;
    c.save();
    c.imageSmoothingEnabled = false;
    c.drawImage(img, r[0] * k, r[1] * k, r[2] * k, r[3] * k, x, y, l, a);
    c.restore();
    return true;
  }

  /* quadro da folha da biblioteca (células de 96×144, sola na linha 135):
     col, lin (0 frente, 1 perfil, 2 costas), pés em x,y, escala esc;
     contra, de 0 a 1, escurece a figura para ela ler contra a luz */
  var SILHUETA = null;
  function sprite(c, id, col, lin, x, y, esc, contra) {
    var p = w.Arte && w.Arte.personagem && w.Arte.personagem(id);
    if (!p || !p.folha) return false;
    var fonte = p.folha, sx = col * 96, sy = lin * 144;
    if (contra) {
      if (!SILHUETA) { SILHUETA = d.createElement("canvas"); SILHUETA.width = 96; SILHUETA.height = 144; }
      var s = SILHUETA.getContext("2d");
      s.globalCompositeOperation = "source-over";
      s.clearRect(0, 0, 96, 144);
      s.drawImage(p.folha, sx, sy, 96, 144, 0, 0, 96, 144);
      s.globalCompositeOperation = "source-atop";
      s.fillStyle = "rgba(6,10,22," + contra + ")";
      s.fillRect(0, 0, 96, 144);
      fonte = SILHUETA; sx = 0; sy = 0;
    }
    c.save();
    c.imageSmoothingEnabled = false;
    c.translate(x, y);
    if (esc < 0) { c.scale(-1, 1); esc = -esc; }   // escala negativa espelha a figura
    c.drawImage(fonte, sx, sy, 96, 144, -48 * esc, -135 * esc, 96 * esc, 144 * esc);
    c.restore();
    return true;
  }

  /* o sprite do perito: o salvo, ou o estudante da amostra para quem ainda não criou o seu */
  function idPerito() {
    var av = w.JOGO && w.JOGO.state && w.JOGO.state.avatar;
    var vis = av && w.Arte && w.Arte.avatarDoJogador ? w.Arte.avatarDoJogador(av) : null;
    return (vis && vis.sprite) || "jog01";
  }

  /* Onde cada coisa cai em cada ilustração, no quadro 960×540. Medido nas
     imagens de _arte_jogos/aberturas/chrono; trocar a imagem pede conferir. */
  var G = {
    quadro: [82, 79, 1.04],       // canto do miolo do quadro-negro e escala do giz (476×212 × k)
    prof: [404, 412, -1.3],       // pés do professor (diante do quadro, espelhado para apontar o giz) e escala
    epoch: [478, 300, 1],         // centro da cápsula e escala dos anéis
    carga: [600, 466],            // barra de carga
    portal: [480, 280, 1, 134],   // centro do aro, escala do vórtice, raio de dentro
    perito: [505, 485, 452, 1.3], // x de partida e chegada, y dos pés, escala
    ano: 84,
    vela: [250, 286],             // chama da vela na escrivaninha
    retrato: { epoch: [418, 196, 120, 120], ideia: [534, 84, 150, 150] }
  };

  function salaArte(c, t, p) {
    giz(c, p, G.quadro[0], G.quadro[1], G.quadro[2]);
    if (!sprite(c, "prof", 1, 0, G.prof[0], G.prof[1], G.prof[2]) && w.ProfArte && w.Corpo) {
      // reserva sem a folha: o boneco do corpo.js (pés em x+16, y+48), na escala da ilustração
      var k = Math.abs(G.prof[2]) * 1.8;
      c.save();
      c.translate(G.prof[0], G.prof[1]); c.scale(k, k);
      w.ProfArte.desenharPose(c, "ensinar", -16, -48, 0);
      c.restore();
    }
  }

  function oficinaArte(c, t, p) {
    var carga = Math.min(1, p * 1.25), cx = G.epoch[0], cy = G.epoch[1];
    c.save();
    var brilho = c.createRadialGradient(cx, cy, 8, cx, cy, 190 * G.epoch[2]);
    brilho.addColorStop(0, "rgba(240,196,108," + (0.30 * carga * (0.8 + 0.2 * Math.sin(t * 7))).toFixed(3) + ")");
    brilho.addColorStop(1, "rgba(216,162,58,0)");
    c.fillStyle = brilho; c.fillRect(0, 0, W, H);
    c.restore();
    epochAneis(c, t, carga, cx, cy, G.epoch[2]);
    barraCarga(c, carga, G.carga[0], G.carga[1]);
  }

  function portaoArte(c, t, p) {
    var abre = Math.min(1, p * 1.4), g = G.portal;
    c.save();
    c.beginPath(); c.arc(g[0], g[1], g[3], 0, Math.PI * 2); c.clip();
    c.fillStyle = "rgba(4,6,14," + (0.6 * abre).toFixed(3) + ")";
    c.fillRect(g[0] - g[3], g[1] - g[3], g[3] * 2, g[3] * 2);
    vortice(c, t, abre, g[0], g[1], g[2]);
    c.restore();
    // o perito, de costas, andando para dentro da luz
    var pe = G.perito, quadro = 1 + Math.floor(t * 8) % 4, sx = pe[0] + (pe[1] - pe[0]) * p;
    if (!sprite(c, idPerito(), quadro, 2, sx, pe[2], pe[3], 0.45)) silhueta(c, sx, pe[2], pe[3] * 1.2);
    contadorAno(c, p, G.ano);
  }

  /* reserva sem a folha da biblioteca: a silhueta por código, pés em x,y */
  function silhueta(c, sx, y, k) {
    c.save();
    c.translate(sx, y); c.scale(k, k);
    c.fillStyle = "#04060b";
    c.fillRect(-11, -94, 22, 66);              // tronco
    c.beginPath(); c.arc(0, -106, 15, 0, Math.PI * 2); c.fill();
    c.fillRect(-19, -82, 9, 34);               // braços
    c.fillRect(10, -82, 9, 34);
    c.fillRect(-10, -28, 8, 28);               // pernas
    c.fillRect(3, -28, 8, 28);
    c.strokeStyle = "rgba(170,214,255,.5)"; c.lineWidth = 2;
    c.beginPath(); c.arc(0, -106, 15, -Math.PI * 0.95, -Math.PI * 0.2); c.stroke();
    c.restore();
  }

  function ideiaArte(c, t, p) {
    // a vela da ilustração: a chama treme e o halo cresce com o plano
    var vx = G.vela[0], vy = G.vela[1];
    var fl = 9 + Math.sin(t * 9) * 2 + Math.sin(t * 23);
    var halo = c.createRadialGradient(vx, vy, 4, vx, vy, 200);
    halo.addColorStop(0, "rgba(255,200,120," + (0.20 * Math.min(1, p * 2)).toFixed(3) + ")");
    halo.addColorStop(1, "rgba(255,200,120,0)");
    c.fillStyle = halo; c.fillRect(0, 0, W, H);
    var chama = c.createRadialGradient(vx, vy, 1, vx, vy, fl);
    chama.addColorStop(0, "rgba(255,246,210,.9)"); chama.addColorStop(0.5, "rgba(255,179,71,.5)");
    chama.addColorStop(1, "rgba(255,120,40,0)");
    c.fillStyle = chama; c.beginPath(); c.ellipse(vx, vy, fl * 0.6, fl, 0, 0, Math.PI * 2); c.fill();
    legenda(c, LEGENDA_IDEIA);
  }

  /* cada plano: a ilustração com as camadas por cima, ou o desenho por código */
  function plano(nome, arte, codigo) {
    return function (c, t, p) {
      if (fundo(c, nome)) arte(c, t, p);
      else { API._fundo = null; codigo(c, t, p); }
    };
  }

  var PLANOS = [plano("sala", salaArte, planoSala), plano("oficina", oficinaArte, planoOficina),
                plano("portao", portaoArte, planoPortao), plano("ideia", ideiaArte, planoIdeia)];

  /* ---------- cartões de elenco ---------- */
  function cartoes() {
    var av = w.JOGO && w.JOGO.state && w.JOGO.state.avatar;
    var nome = (av && av.nome) ? String(av.nome).toUpperCase() : "O NOVO PESQUISADOR";
    return [
      { nome: "PROF. LEONARDO", papel: "Criador da Epoch · LEAP" },
      { nome: nome, papel: "Pesquisador em campo" },
      { nome: "A EPOCH", papel: "Máquina do tempo · 12 épocas" },
      { nome: "A IDEIA", papel: "Sempre existiu. Nem sempre foi ouvida." }
    ];
  }
  var ELENCO = null;

  function cartao(c, i, p) {
    var a = p < 0.14 ? p / 0.14 : (p > 0.86 ? (1 - p) / 0.14 : 1);
    a = Math.max(0, Math.min(1, a));
    if (a <= 0) return;
    var dx = (1 - a) * -30;
    var cc = ELENCO[i];
    c.save();
    c.globalAlpha = a;
    c.fillStyle = "rgba(10,12,16,.86)";
    c.fillRect(56 + dx, 430, 404, 64);
    c.fillStyle = "#d8a23a"; c.fillRect(56 + dx, 430, 5, 64);
    // o retrato: a folha da biblioteca para gente, um pedaço do plano para o resto
    var tx = retratoCartao(c, i, 61 + dx, 430) ? 134 : 76;
    c.fillStyle = "#eef1fa";
    c.font = "700 23px 'IBM Plex Sans', sans-serif";
    c.fillText(cc.nome, tx + dx, 459);
    c.fillStyle = "#d8a23a";
    c.font = "14px 'IBM Plex Sans', sans-serif";
    c.fillText(cc.papel, tx + dx, 480);
    c.restore();
  }

  function retratoCartao(c, i, x, y) {
    if (i < 2) {
      var p = w.Arte && w.Arte.personagem && w.Arte.personagem(i === 0 ? "prof" : idPerito());
      if (!p || !p.retrato) return false;
      c.save();
      c.imageSmoothingEnabled = false;
      c.drawImage(p.retrato, x, y, 64, 64);
      c.restore();
      return true;
    }
    return i === 2 ? recorte(c, "oficina", G.retrato.epoch, x, y, 64, 64)
                   : recorte(c, "ideia", G.retrato.ideia, x, y, 64, 64);
  }

  /* ---------- o logotipo ---------- */
  function logo(c, p, t) {
    var a = Math.min(1, p / 0.3);
    var esc = 0.88 + 0.12 * Math.min(1, p / 0.45);
    if (fundo(c, "titulo")) {
      // a ilustração do título, escurecida, para o logotipo surgir na frente
      c.fillStyle = "rgba(6,9,21," + (0.62 - 0.22 * a).toFixed(3) + ")";
      c.fillRect(0, 0, W, H);
    } else {
      API._fundo = null;
      var gc = c.createLinearGradient(0, 0, 0, H);
      gc.addColorStop(0, "#060915"); gc.addColorStop(0.7, "#0b1230"); gc.addColorStop(1, "#111845");
      c.fillStyle = gc; c.fillRect(0, 0, W, H);
      for (var i = 0; i < ESTRELAS.length; i++) {
        var e = ESTRELAS[i];
        c.fillStyle = "rgba(232,235,245," + (e.b * a * (0.5 + 0.5 * Math.sin(t * e.v + i))).toFixed(3) + ")";
        c.fillRect(e.x, e.y, 2, 2);
      }
    }
    var cx = W / 2;
    c.save();
    c.globalAlpha = a;
    // centra o bloco na moldura 16:9; sobre a ilustração, sobe para ficar no céu
    c.translate(0, imagem("titulo") ? 16 : 58);
    c.translate(cx, 226); c.scale(esc, esc); c.translate(-cx, -226);

    // o relógio-órbita por trás, o mesmo da tela de título
    orbitas(c, cx, 208, 118, t);

    c.textAlign = "center";
    c.font = "700 76px 'IBM Plex Mono', monospace";
    c.lineWidth = 8; c.strokeStyle = "#1a1206";
    c.strokeText("CHRONO", cx, 188);
    var gA = c.createLinearGradient(0, 132, 0, 198);
    gA.addColorStop(0, "#ffe9a8"); gA.addColorStop(0.55, "#e6b850"); gA.addColorStop(1, "#9a7422");
    c.fillStyle = gA; c.fillText("CHRONO", cx, 188);
    c.font = "700 78px 'IBM Plex Mono', monospace";
    c.lineWidth = 8; c.strokeStyle = "#08131f";
    c.strokeText("MÉTODO", cx, 264);
    var gB = c.createLinearGradient(0, 200, 0, 270);
    gB.addColorStop(0, "#dbe9ff"); gB.addColorStop(0.55, "#5a96dd"); gB.addColorStop(1, "#2b5a9e");
    c.fillStyle = gB; c.fillText("MÉTODO", cx, 264);

    // arcos saindo do logotipo, como órbitas abrindo
    for (var k = 1; k <= 3; k++) {
      var aa = Math.max(0, Math.min(1, (p - 0.26 - k * 0.09) * 5));
      if (aa <= 0) continue;
      c.strokeStyle = "rgba(90,150,221," + (aa * 0.7).toFixed(3) + ")";
      c.lineWidth = 4;
      c.beginPath(); c.arc(cx, 208, 128 + k * 30, -Math.PI * 0.8, -Math.PI * 0.2); c.stroke();
    }
    if (p > 0.44) {
      c.globalAlpha = a * Math.min(1, (p - 0.44) * 4);
      c.lineWidth = 4; c.strokeStyle = "rgba(6,9,21,.85)";
      c.font = "italic 19px 'IBM Plex Sans', sans-serif";
      c.strokeText("Viaje no tempo. Investigue. Convença.", cx, 352);
      c.fillStyle = "#b9c2e6";
      c.fillText("Viaje no tempo. Investigue. Convença.", cx, 352);
      c.font = "13px 'IBM Plex Sans', sans-serif";
      c.strokeText("LEAP · campus Glória, UFU", cx, 378);
      c.fillStyle = "#8b97a6";
      c.fillText("LEAP · campus Glória, UFU", cx, 378);
    }
    c.textAlign = "start";
    c.restore();
  }

  /* ---------- a cena ---------- */
  var vt = 0, vCb = null;

  function encerrar() {
    if (w.AudioJ && w.AudioJ.pararTema) w.AudioJ.pararTema();
    var cb = vCb; vCb = null;
    try { w.sessionStorage.setItem(CHAVE_SESSAO, "1"); } catch (e) {}
    if (cb) cb();
  }

  w.JOGO.registrarCena("vinheta", {
    entrar: function () {
      vt = 0;
      ELENCO = cartoes();
      w.JOGO.ui.fecharMenu();
      w.JOGO.ui.hud(false);
      w.JOGO.ui.local("");
      if (w.AudioJ) { w.AudioJ.acordar(); if (w.AudioJ.tema) w.AudioJ.tema(); }
    },
    sair: function () { if (w.AudioJ && w.AudioJ.pararTema) w.AudioJ.pararTema(); },
    atualizar: function (dt) {
      vt += dt;
      if (vt >= DURACAO) encerrar();
    },
    aoTocar: function () { encerrar(); },
    aoTecla: function () { encerrar(); },
    desenhar: function (c, t) {
      // com ?dev=1 dá para congelar o relógio da vinheta: window.__vinhetaT
      var vv = (typeof w.__vinhetaT === "number") ? w.__vinhetaT : vt;
      if (vv < 4 * DUR_PLANO) {
        var i = Math.min(3, Math.floor(vv / DUR_PLANO));
        var p = (vv - i * DUR_PLANO) / DUR_PLANO;
        PLANOS[i](c, t, p);
        if (p < 0.06) {                       // clarão do corte seco
          c.fillStyle = "rgba(226,232,245," + ((0.06 - p) * 7).toFixed(3) + ")";
          c.fillRect(0, 0, W, H);
        }
        cartao(c, i, p);
      } else {
        logo(c, (vv - 4 * DUR_PLANO) / DUR_LOGO, t);
      }
      c.fillStyle = "rgba(194,202,214,.5)";
      c.font = "12px 'IBM Plex Sans', sans-serif";
      c.fillText("toque ou tecle para pular", 748, 524);
    }
  });

  /* vinheta(aoFechar[, forcar]) — roda uma vez por sessão; o menu de título
     força a repetição, e quem pediu menos movimento no sistema nunca a vê. */
  function vinheta(aoFechar, forcar) {
    var jaViu = false;
    try { jaViu = w.sessionStorage.getItem(CHAVE_SESSAO) === "1"; } catch (e) {}
    if ((jaViu || reduzido) && !forcar) { if (aoFechar) aoFechar(); return; }
    vCb = aoFechar || null;
    w.JOGO.trocarCena("vinheta");
  }

  /* fundo(c, nome) também serve à tela de título do nucleo.js; _fundo diz qual
     ilustração o último quadro usou (null quando caiu no desenho por código) */
  API.vinheta = vinheta; API.DURACAO = DURACAO;
  API.DUR_PLANO = DUR_PLANO; API.DUR_LOGO = DUR_LOGO;
  API.elenco = cartoes;
  API.IMAGENS = IMAGENS; API.fundo = fundo; API.G = G;
  API.pronta = function () { return Promise.all(CARREGANDO); };
  w.Abertura = API;
})(window, document);
