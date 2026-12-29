/* ============================================================
   Chrono Prognóstico — viagem.js
   A TRAVESSIA: cena de transição que a Epoch executa entre o
   LabFalhas e a época de destino.

   Quatro atos, no motor de cenas do núcleo (canvas 960×540):
     1 carga   · o Portão do Tempo se acende e se fecha em anel
     2 sucção  · o perito é puxado para dentro do anel
     3 túnel   · warp de partículas, relógio-fratura girando ao
                 contrário e o contador de ano descendo
     4 chegada · estouro de luz, o ano trava e o lugar se anuncia

   Respeita prefers-reduced-motion (versão curta, sem tremor) e
   pode ser pulada a qualquer toque ou tecla.
   ============================================================ */
(function (w) {
  "use strict";

  var W = 960, H = 540, CX = W / 2, CY = H / 2;
  var ANO_HOJE = 2026;
  var OURO = "#d8a23a", OURO_CLARO = "#ffe9a8", BRASA = "#ef6b5e", GELO = "#9fd8ff";

  var reduzido = false;
  try {
    reduzido = !!(w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches);
  } catch (e) { reduzido = false; }

  var ATOS = reduzido
    ? { carga: 0.30, succao: 0.30, tunel: 0.55, chegada: 0.75 }
    : { carga: 1.10, succao: 1.10, tunel: 1.90, chegada: 0.95 };
  var T_SUCCAO = ATOS.carga,
      T_TUNEL = T_SUCCAO + ATOS.succao,
      T_CHEGADA = T_TUNEL + ATOS.tunel,
      T_FIM = T_CHEGADA + ATOS.chegada;

  /* gerador determinístico: a mesma travessia toda vez, sem Math.random no laço */
  function semente(s) {
    return function () { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  }

  var PART = [], ANEIS = [];
  (function () {
    var r = semente(20261107);
    for (var i = 0; i < 150; i++) {
      PART.push({ a: r() * Math.PI * 2, r0: 6 + r() * 90, v: 0.55 + r() * 1.5,
                  t: r(), cor: i % 7 === 0 ? BRASA : (i % 3 === 0 ? GELO : OURO_CLARO) });
    }
    for (var k = 0; k < 7; k++) ANEIS.push({ f: k / 7 });
  })();

  function ease(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function clamp01(x) { return x < 0 ? 0 : (x > 1 ? 1 : x); }

  /* ---- o viajante: o próprio avatar do aluno, num canvas de 48×72 ---- */
  var bonecoCv = null;
  function prepararBoneco() {
    var av = w.JOGO.state.avatar;
    if (!av || !w.Corpo) { bonecoCv = null; return; }
    /* O boneco sai do desenho NATIVO do corpo.js (240×360), não do quadro de
       48×72: a cena o amplia 1,9× e o roda, e um raster de 48×72 esticado
       assim era o único perito borrado do jogo. Desenhado a 48×72 lógicos a
       partir de 240×360, ele é REDUZIDO em qualquer escala até 5. */
    var cv = w.document.createElement("canvas");
    cv.width = w.Corpo.NAT_LARG; cv.height = w.Corpo.NAT_ALT;
    w.Corpo.montarEm(cv.getContext("2d"), w.Arte ? w.Arte.avatarDoJogador(av) : av, "costas", "parado");
    bonecoCv = cv;
  }

  /* ---- mostrador de marcas de praia, o relógio da fratura ---- */
  function relogioFratura(c, cx, cy, R, giro, alpha) {
    c.save();
    c.globalAlpha = alpha;
    c.translate(cx, cy);
    c.rotate(giro);
    c.strokeStyle = "rgba(216,162,58,.5)"; c.lineWidth = 3;
    c.beginPath(); c.arc(0, 0, R, 0, Math.PI * 2); c.stroke();
    for (var r = R - 10; r > 14; r -= 15) {
      c.strokeStyle = "rgba(216,162,58," + (0.10 + 0.34 * (r / R)) + ")";
      c.lineWidth = r % 2 ? 2 : 1;
      c.beginPath();
      c.arc(0, -R * 0.28, r, 0.15 * Math.PI, 0.85 * Math.PI);
      c.stroke();
    }
    c.strokeStyle = "rgba(240,196,108,.55)"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(0, -R * 0.28); c.lineTo(0, -R * 0.28 - R * 0.72); c.stroke();
    c.restore();
  }

  /* ---- texto com separação cromática (o tempo "desalinhado") ---- */
  function textoFantasma(c, txt, x, y, fonte, desloc, cor) {
    c.font = fonte; c.textAlign = "center";
    if (desloc > 0.2) {
      c.save();
      c.globalCompositeOperation = "lighter";
      c.fillStyle = "rgba(239,107,94,.55)"; c.fillText(txt, x - desloc, y);
      c.fillStyle = "rgba(120,200,255,.55)"; c.fillText(txt, x + desloc, y);
      c.restore();
    }
    c.lineWidth = 7; c.strokeStyle = "#120d04"; c.strokeText(txt, x, y);
    c.fillStyle = cor; c.fillText(txt, x, y);
  }

  /* ================= a cena ================= */
  var p = null, t = 0, tremor = 0, saiu = false, pulou = false, rng = null;
  var DEV = /[?&]dev=1/.test(w.location.search);   // ?dev=1: __viagemT congela o tempo

  function terminar() {
    if (saiu) return;
    saiu = true;
    if (typeof p.destino === "function") p.destino();
    else w.JOGO.trocarCena(p.destino || "hub");
  }

  function pular() {
    if (pulou || t >= T_CHEGADA) { terminar(); return; }
    pulou = true;
    t = T_CHEGADA - 0.05;                 // corta direto para o estouro de chegada
    if (w.AudioJ) w.AudioJ.bleep("vitoria");
  }

  w.JOGO.registrarCena("viagem", {
    entrar: function (params) {
      p = params || {};
      p.ano = p.ano || 1900;
      p.de = p.de == null ? ANO_HOJE : p.de;
      t = 0; tremor = 0; saiu = false; pulou = false;
      rng = semente(4071940);
      prepararBoneco();
      w.JOGO.ui.fecharMenu();      // a travessia toma a tela inteira
      w.JOGO.ui.hud(false);
      w.JOGO.ui.local("");
      if (w.AudioJ) { w.AudioJ.pararMusica(); w.AudioJ.portal(T_FIM, T_CHEGADA); }
    },
    sair: function () { bonecoCv = null; },
    aoTecla: function () { pular(); },
    aoTocar: function () { pular(); },

    atualizar: function (dt) {
      var congelado = DEV && w.__viagemT != null;
      if (congelado) t = w.__viagemT; else t += dt;
      // tremor: cresce na sucção, sacode no túnel, some na chegada
      var alvo = t < T_SUCCAO ? 0
               : (t < T_TUNEL ? 5 * (t - T_SUCCAO) / ATOS.succao
               : (t < T_CHEGADA ? 5 : Math.max(0, 9 * (1 - (t - T_CHEGADA) / 0.35))));
      tremor += (alvo - tremor) * Math.min(1, dt * 8);
      if (reduzido || congelado) tremor = 0;
      if (t >= T_FIM && !congelado) terminar();
    },

    desenhar: function (c) {
      var i, k, pa, prog;
      c.save();
      if (tremor > 0.05) {
        c.translate((rng() - 0.5) * tremor, (rng() - 0.5) * tremor);
      }

      /* fundo: vazio entre as épocas */
      var g = c.createRadialGradient(CX, CY, 10, CX, CY, 560);
      var quente = clamp01((t - T_SUCCAO) / (ATOS.succao + ATOS.tunel));
      g.addColorStop(0, "rgba(" + Math.round(40 + 120 * quente) + "," +
                        Math.round(28 + 60 * quente) + ",10,1)");
      g.addColorStop(0.45, "#0b0f1c");
      g.addColorStop(1, "#05070c");
      c.fillStyle = g; c.fillRect(0, 0, W, H);

      /* ---------- ato 3 (por trás de tudo): relógio girando ao contrário ---------- */
      if (t > T_SUCCAO * 0.6) {
        var aR = clamp01((t - T_SUCCAO * 0.6) / 0.8) * clamp01((T_CHEGADA + 0.4 - t) / 0.5);
        relogioFratura(c, CX, CY, 190, -t * 1.5, 0.5 * aR);
      }

      /* ---------- warp de partículas ---------- */
      if (t > T_SUCCAO * 1.05) {
        var vel = clamp01((t - T_SUCCAO * 1.05) / 0.9);
        var freio = t > T_CHEGADA ? Math.max(0.06, 1 - (t - T_CHEGADA) / 0.5) : 1;
        c.save();
        c.globalCompositeOperation = "lighter";
        for (i = 0; i < PART.length; i++) {
          var pt = PART[i];
          var fase = (pt.t + (t - T_SUCCAO * 1.05) * pt.v * (0.55 + vel) * freio) % 1;
          var r = pt.r0 + fase * fase * 720;
          if (r > 760) continue;
          var ca = Math.cos(pt.a), sa = Math.sin(pt.a);
          var rastro = 18 + fase * 190 * vel * freio;
          c.strokeStyle = pt.cor;
          c.globalAlpha = 0.14 + 0.7 * fase * vel;
          c.lineWidth = 1 + fase * 3.4;
          c.beginPath();
          c.moveTo(CX + ca * Math.max(4, r - rastro), CY + sa * Math.max(4, r - rastro));
          c.lineTo(CX + ca * r, CY + sa * r);
          c.stroke();
        }
        c.restore();
      }

      /* ---------- anéis do túnel vindo de encontro ---------- */
      if (t > T_SUCCAO && t < T_CHEGADA + 0.3) {
        c.save();
        for (k = 0; k < ANEIS.length; k++) {
          var fk = (ANEIS[k].f + (t - T_SUCCAO) * 0.55) % 1;
          var rr = 20 + fk * fk * 640;
          c.strokeStyle = "rgba(216,162,58," + (0.5 * (1 - fk)) + ")";
          c.lineWidth = 1 + fk * 5;
          c.beginPath();
          c.ellipse(CX, CY, rr, rr * 0.72, 0, 0, Math.PI * 2);
          c.stroke();
        }
        c.restore();
      }

      /* ---------- ato 1: o portão se acende ---------- */
      if (t < T_TUNEL) {
        prog = clamp01(t / ATOS.carga);
        var Rp = 76 + (t > T_SUCCAO ? Math.pow(clamp01((t - T_SUCCAO) / ATOS.succao), 2) * 700 : 0);
        var aq = t > T_SUCCAO ? clamp01(1 - (t - T_SUCCAO) / ATOS.succao) : 1;
        c.save();
        c.globalCompositeOperation = "lighter";
        // anel externo se desenhando
        c.strokeStyle = OURO_CLARO; c.lineWidth = 5; c.globalAlpha = 0.9 * aq;
        c.beginPath();
        c.arc(CX, CY, Rp, -Math.PI / 2, -Math.PI / 2 + prog * Math.PI * 2);
        c.stroke();
        // anel interno em contramão
        c.strokeStyle = OURO; c.lineWidth = 3; c.globalAlpha = 0.8 * prog * aq;
        c.beginPath();
        c.arc(CX, CY, Rp * 0.66, Math.PI / 2 - prog * Math.PI * 2.4, Math.PI / 2);
        c.stroke();
        // fagulhas em órbita
        for (i = 0; i < 3; i++) {
          pa = -Math.PI / 2 + prog * Math.PI * 2 + i * 2.09;
          c.fillStyle = i === 1 ? BRASA : OURO_CLARO;
          c.globalAlpha = prog * aq;
          c.beginPath();
          c.arc(CX + Math.cos(pa) * Rp, CY + Math.sin(pa) * Rp, 4 + 2 * Math.sin(t * 9 + i), 0, Math.PI * 2);
          c.fill();
        }
        // miolo brilhante
        var gm = c.createRadialGradient(CX, CY, 2, CX, CY, Rp * 0.9);
        gm.addColorStop(0, "rgba(255,240,200," + (0.75 * prog * aq) + ")");
        gm.addColorStop(1, "rgba(216,162,58,0)");
        c.fillStyle = gm;
        c.beginPath(); c.arc(CX, CY, Rp * 0.9, 0, Math.PI * 2); c.fill();
        // facho descendo até o chão, onde o perito espera
        var gb = c.createLinearGradient(0, CY, 0, H - 16);
        gb.addColorStop(0, "rgba(255,232,178," + (0.30 * prog * aq) + ")");
        gb.addColorStop(1, "rgba(216,162,58,0)");
        c.fillStyle = gb;
        c.beginPath();
        c.moveTo(CX - Rp * 0.5, CY); c.lineTo(CX + Rp * 0.5, CY);
        c.lineTo(CX + Rp * 1.05, H - 16); c.lineTo(CX - Rp * 1.05, H - 16);
        c.closePath(); c.fill();
        c.restore();
      }

      /* ---------- o viajante sendo puxado ---------- */
      if (bonecoCv && t < T_TUNEL + 0.35) {
        var CHAO = H - 64, S0 = 1.9;              // o perito espera embaixo do portão
        var s, bx, by, giro = 0, alfa = 1;
        if (t < T_SUCCAO) {                       // parado, olhando para o portão
          s = S0; bx = CX; by = CHAO + Math.sin(t * 3) * 3;
        } else {                                  // sugado: acelera, encolhe e roda
          var f = clamp01((t - T_SUCCAO) / (ATOS.succao + 0.35));
          var e = Math.pow(f, 1.6);
          s = S0 * (1 - 0.96 * e);
          bx = CX + Math.sin(f * 11) * 9 * e;     // cambaleia enquanto é puxado
          by = CHAO - (CHAO - CY) * e;
          giro = e * e * Math.PI * 5;
          alfa = 1 - clamp01((f - 0.75) / 0.25);
        }
        c.save();
        c.globalAlpha = alfa;
        c.translate(bx, by);
        c.rotate(giro);
        c.scale(s, s);
        c.imageSmoothingEnabled = true;
        c.drawImage(bonecoCv, -24, -60, 48, 72);
        c.restore();
      }

      /* ---------- contador de ano (só depois que o perito entra no túnel) ---------- */
      var T_ANO = T_TUNEL - 0.25;
      if (t > T_ANO) {
        var fa = clamp01((t - T_ANO) / (T_CHEGADA - T_ANO));
        var ano = Math.round(p.de + (p.ano - p.de) * ease(fa));
        var tremeAno = t < T_CHEGADA ? (1 - fa) * 9 : 0;
        if (t < T_CHEGADA && fa < 0.97) {         // dígitos ainda instáveis
          ano += Math.round((rng() - 0.5) * 6 * (1 - fa));
        } else ano = p.ano;
        var entrada = clamp01((t - T_ANO) / 0.3);
        c.save();
        c.globalAlpha = entrada;
        textoFantasma(c, String(ano), CX, CY + 30,
                      "700 104px 'IBM Plex Mono', monospace", tremeAno,
                      t >= T_CHEGADA ? OURO_CLARO : "#f6e6bf");
        c.font = "600 15px 'IBM Plex Sans', sans-serif";
        c.fillStyle = "rgba(185,194,230,.85)";
        c.textAlign = "center";
        c.fillText(t >= T_CHEGADA ? "JANELA ESTÁVEL · 48 HORAS" : "SINCRONIZANDO A JANELA…", CX, CY + 62);
        c.restore();
      }

      /* ---------- ato 4: estouro, onda de choque e destino ---------- */
      if (t >= T_CHEGADA) {
        var fc = (t - T_CHEGADA) / ATOS.chegada;
        var onda = ease(clamp01(fc / 0.55)) * 620;
        c.save();
        c.globalCompositeOperation = "lighter";
        c.strokeStyle = "rgba(255,233,168," + Math.max(0, 0.85 - fc * 1.5) + ")";
        c.lineWidth = 14 * Math.max(0, 1 - fc * 1.4);
        c.beginPath(); c.arc(CX, CY, onda, 0, Math.PI * 2); c.stroke();
        c.restore();
        if (fc < 0.3) {                            // clarão
          c.fillStyle = "rgba(255,250,235," + (0.9 * (1 - fc / 0.3)) + ")";
          c.fillRect(0, 0, W, H);
        }
        if (p.lugar) {
          var fl = clamp01((fc - 0.18) / 0.3);
          c.save();
          c.globalAlpha = fl;
          textoFantasma(c, p.lugar, CX, CY - 92, "700 40px 'IBM Plex Mono', monospace",
                        (1 - fl) * 6, OURO_CLARO);
          if (p.detalhe) {
            c.font = "17px 'IBM Plex Sans', sans-serif";
            c.fillStyle = "#dfe4f2"; c.textAlign = "center";
            c.fillText(p.detalhe, CX, CY - 62);
          }
          c.restore();
        }
      }

      /* vinheta: fecha as bordas e joga o olho para o centro */
      var gv = c.createRadialGradient(CX, CY, 180, CX, CY, 560);
      gv.addColorStop(0, "rgba(0,0,0,0)");
      gv.addColorStop(1, "rgba(0,0,0,.72)");
      c.fillStyle = gv; c.fillRect(0, 0, W, H);
      c.restore();

      /* aviso de pulo, no topo para não brigar com o perito nem com o ano */
      if (t > 0.7 && t < T_CHEGADA && !pulou) {
        c.font = "12px 'IBM Plex Sans', sans-serif";
        c.fillStyle = "rgba(155,165,185," + (0.35 + 0.25 * Math.sin(t * 4)) + ")";
        c.textAlign = "center";
        c.fillText("toque ou tecle para pular", CX, 30);
        c.textAlign = "start";
      }
    }
  });

  /* API: Viagem.iniciar({ano, de, lugar, detalhe, destino}) — destino é o id
     da próxima cena ou uma função. */
  w.Viagem = {
    iniciar: function (cfg) { w.JOGO.trocarCena("viagem", cfg || {}); },
    DURACAO: T_FIM,
    reduzido: reduzido
  };
})(window);
