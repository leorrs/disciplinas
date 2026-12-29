/* ============================================================
   UAI-FI, audio.js
   Sons e TRILHA sintetizados via WebAudio: zero arquivos de áudio.
   AudioContext nasce no primeiro gesto (autoplay policy).

   Cada tema é uma peça com FORMA (introdução, A, B, A com variação, e o
   laço volta para onde o tema pede), de 16 a 48 compassos: bateria com
   virada no fim de cada seção, baixo, colchão de acordes, naipe, arpejo,
   melodia com eco e contracanto, e a dinâmica muda de seção para seção.
   O tema é DADO (a partitura em `TEMAS`, com cifras e notas por nome); o
   motor que a toca é o mesmo nos jogos da família, e um AGENDADOR de olhar
   à frente marca o tempo pelo relógio do AudioContext (o setInterval só
   enfileira eventos). Leve para celular: uma voz por nota, poucas parciais,
   um eco só para a trilha inteira, e o compressor segurando o pico.

   TODAS AS MELODIAS SÃO ORIGINAIS, compostas para este jogo: nenhuma nota
   vem de trilha existente. `_test_musica.py` confere a partitura, a ligação
   com as cenas, o pico e gera as prévias em WAV.
   ============================================================ */
(function (w) {
  "use strict";

  /* ---------- destravar o áudio no iPhone ----------
     Retomar o AudioContext resolve a política de reprodução automática, e é o
     que já existia. Não resolve a CHAVE LATERAL de silêncio: com ela ligada o
     iOS cala o WebAudio inteiro, e o aluno conclui que o jogo quebrou.

     O que muda a categoria da sessão de áudio é tocar uma MÍDIA. Por isso um
     <audio> com meio segundo de silêncio de conteúdo, em laço. Silêncio de
     conteúdo, e não `muted` nem `volume = 0`: no iOS o volume é somente
     leitura e mídia muda não muda categoria nenhuma. */
  var SILENCIO = "data:audio/wav;base64,UklGRsQPAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YaAPAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA";
  var destravador = null;

  function destravarMidia() {
    if (destravador) return;
    try {
      destravador = new w.Audio();
      destravador.src = SILENCIO;
      destravador.loop = true;
      destravador.setAttribute("playsinline", "");
      var pr = destravador.play();
      if (pr && pr.catch) pr.catch(function () { destravador = null; });
    } catch (e) { destravador = null; }
  }

  ["pointerdown", "touchstart", "keydown"].forEach(function (ev) {
    w.addEventListener(ev, destravarMidia, { once: true, passive: true });
  });


  var actx = null, master = null, trilha = null, ruido = null;
  var relogio = null;                 // setInterval do agendador
  var temaAtual = null, def = null;   // tema tocando e sua partitura
  var passo = 0, proximoT = 0, dtPasso = 0;

  var OLHAR = 0.12;                   // quanto o agendador enxerga à frente (s)
  var TICK = 25;                      // de quanto em quanto ele acorda (ms)
  var VOL_TRILHA = 0.42;              // a música mora abaixo dos efeitos

  function mudo() { return !!(w.JOGO && w.JOGO.state && w.JOGO.state.mudo); }

  function acordar() {
    if (actx) {
      if (actx.state === "suspended" && actx.resume) actx.resume();
      return;
    }
    try {
      instalar(montarCadeia(new (w.AudioContext || w.webkitAudioContext)(), mudo() ? 0 : 0.5));
      if (actx.state === "suspended" && actx.resume) actx.resume();
    } catch (e) { actx = null; }
  }

  /* ---------- tijolos ---------- */

  function nota(freq, dur, tipo, vol, quando) {          // efeitos (vão ao master)
    if (!actx) return;
    var o = actx.createOscillator(), g = actx.createGain();
    o.type = tipo || "square";
    o.frequency.value = freq;
    var t0 = actx.currentTime + (quando || 0);
    g.gain.setValueAtTime(vol || 0.12, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    o.connect(g); g.connect(master);
    o.start(t0); o.stop(t0 + dur + 0.02);
  }

  /* nome de nota -> frequência ("A3" = 220 Hz), para a partitura ficar legível */
  var GRAU = { C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4, F: 5, "F#": 6,
               Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9, "A#": 10, Bb: 10, B: 11 };
  var cacheHz = {};
  function hz(n) {
    if (cacheHz[n]) return cacheHz[n];
    var m = /^([A-G][#b]?)(-?\d)$/.exec(n);
    var f = m ? 440 * Math.pow(2, (GRAU[m[1]] + (+m[2] + 1) * 12 - 69) / 12) : 440;
    cacheHz[n] = f;
    return f;
  }

  /* ---------- a cadeia de áudio ----------
     compressor no fim (cola a banda e segura o pico quando bumbo, metais e
     melodia caem no mesmo tempo) · master (o mudo) · barramento da trilha,
     abaixo dos efeitos · um ECO só para a trilha inteira, onde melodia e
     contracanto mandam um pouco de sinal. A mesma montagem serve ao jogo e ao
     ensaio offline (renderizar), por isso ela recebe o contexto. */
  var ecoIn = null, ondas = {};

  function montarCadeia(ctx, ganho) {
    var comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 14; comp.ratio.value = 4;
    comp.attack.value = 0.004; comp.release.value = 0.18;
    comp.connect(ctx.destination);

    var m = ctx.createGain();
    m.gain.value = ganho;
    m.connect(comp);

    var tr = ctx.createGain();
    tr.gain.value = VOL_TRILHA;
    tr.connect(m);

    var d = ctx.createDelay(1), fb = ctx.createGain(), lp = ctx.createBiquadFilter(), ret = ctx.createGain();
    d.delayTime.value = 0.3;
    lp.type = "lowpass"; lp.frequency.value = 2400;
    fb.gain.value = 0.3; ret.gain.value = 0.22;
    d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(ret); ret.connect(tr);

    var rb = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.5), ctx.sampleRate);
    var dd = rb.getChannelData(0);
    for (var i = 0; i < dd.length; i++) dd[i] = Math.random() * 2 - 1;

    return { ctx: ctx, master: m, trilha: tr, eco: d, ruido: rb, ondas: {} };
  }

  function instalar(c) {
    actx = c.ctx; master = c.master; trilha = c.trilha;
    ecoIn = c.eco; ruido = c.ruido; ondas = c.ondas;
  }

  /* ---------- timbres ----------
     o = forma pronta do oscilador · w = largura de pulso (onda fabricada) ·
     g = acerto de volume percebido · atk = ataque · anel = timbre percussivo,
     que morre sozinho nesse tempo · parc = parciais [múltiplo, volume, queda] ·
     vib = vibrato em cents · envF = filtro que fecha (corda pinçada, cravo). */
  var TIMBRES = {
    quadrada:  { o: "square", g: 0.8 },
    serra:     { o: "sawtooth", g: 0.8 },
    triangulo: { o: "triangle", g: 1.25 },
    seno:      { o: "sine", g: 1.4 },
    pulso:     { w: 0.25, g: 0.85 },
    pulso12:   { w: 0.125, g: 0.95 },
    flauta:    { o: "triangle", g: 1.3, atk: 0.035, vib: 10, parc: [[2, 0.12]] },
    sax:       { o: "sawtooth", g: 0.85, atk: 0.025, vib: 14, corte: 1500, q: 2 },
    cordas:    { o: "sawtooth", g: 0.7, atk: 0.07, vib: 8, corte: 2200, q: 1 },
    marimba:   { o: "sine", g: 1.5, anel: 0.5, parc: [[4, 0.3, 0.07], [9.9, 0.08, 0.025]] },
    sino:      { o: "triangle", g: 1.1, anel: 1.2, parc: [[3.01, 0.22, 0.4], [5.4, 0.08, 0.15]] },
    eletrico:  { o: "sine", g: 1.5, anel: 1.6, parc: [[2, 0.22, 0.6], [7.02, 0.06, 0.1]] },
    pluck:     { o: "sawtooth", g: 1.0, anel: 0.55, envF: true },
    cravo:     { w: 0.25, g: 0.8, anel: 0.8, envF: true }
  };

  /* onda de pulso pela série de Fourier: uma por largura e por contexto */
  function onda(larg) {
    if (ondas[larg]) return ondas[larg];
    var n = 32, re = new Float32Array(n), im = new Float32Array(n);
    for (var k = 1; k < n; k++) re[k] = 2 * Math.sin(Math.PI * k * larg) / (Math.PI * k);
    return (ondas[larg] = actx.createPeriodicWave(re, im));
  }

  function oscilador(T) {
    var o = actx.createOscillator();
    if (T.w) o.setPeriodicWave(onda(T.w)); else o.type = T.o || "triangle";
    return o;
  }

  /* voz da trilha: oscilador, parciais, envoltória, filtro, vibrato e eco */
  function voz(f, t, dur, vol, tim, corte, cents, envio) {
    var T = TIMBRES[tim] || TIMBRES.quadrada, c = actx;
    var o = oscilador(T), g = c.createGain(), saida = g, fim, i;
    o.frequency.setValueAtTime(f, t);
    if (cents) o.detune.setValueAtTime(cents, t);
    vol = Math.max(0.0002, vol * T.g);
    g.gain.setValueAtTime(0.0001, t);
    if (T.anel) {
      fim = t + Math.min(T.anel, Math.max(dur * 2.5, 0.15));
      g.gain.exponentialRampToValueAtTime(vol, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, fim);
    } else {
      var atk = Math.min(T.atk || 0.008, dur * 0.3), sol = Math.min(0.12, dur * 0.3);
      fim = t + dur;
      g.gain.exponentialRampToValueAtTime(vol, t + atk);
      if (dur > atk + sol + 0.2) {
        g.gain.exponentialRampToValueAtTime(vol * 0.72, t + atk + 0.18);
        g.gain.setValueAtTime(vol * 0.72, fim - sol);
      }
      g.gain.exponentialRampToValueAtTime(0.0001, fim);
    }
    var fc = corte || T.corte;
    if (T.envF || fc) {
      var lp = c.createBiquadFilter();
      lp.type = "lowpass";
      if (T.envF) {
        lp.frequency.setValueAtTime(Math.min(f * 10, 9000), t);
        lp.frequency.exponentialRampToValueAtTime(Math.max(f * 1.5, 250), t + 0.1 + (fim - t) * 0.3);
        lp.Q.value = 1.2;
      } else {
        lp.frequency.setValueAtTime(fc * 2.2, t);
        lp.frequency.exponentialRampToValueAtTime(fc, t + Math.min(0.18, dur));
        lp.Q.value = T.q || 4;
      }
      g.connect(lp); saida = lp;
    }
    if (T.parc) {
      for (i = 0; i < T.parc.length; i++) {
        var P = T.parc[i], po = c.createOscillator(), pg = c.createGain();
        po.type = "sine";
        po.frequency.setValueAtTime(f * P[0], t);
        pg.gain.setValueAtTime(P[1], t);
        if (P[2]) pg.gain.exponentialRampToValueAtTime(P[1] * 0.001, t + P[2]);
        po.connect(pg); pg.connect(g);
        po.start(t); po.stop(fim + 0.02);
      }
    }
    if (T.vib && fim - t > 0.3) {
      var l = c.createOscillator(), lg = c.createGain();
      l.frequency.value = 5.4;
      lg.gain.setValueAtTime(0, t);
      lg.gain.setValueAtTime(0, t + 0.12);
      lg.gain.linearRampToValueAtTime(T.vib, t + 0.35);
      l.connect(lg); lg.connect(o.detune);
      l.start(t); l.stop(fim + 0.02);
    }
    o.connect(g); saida.connect(trilha);
    if (envio && ecoIn) {
      var eg = c.createGain();
      eg.gain.value = envio;
      saida.connect(eg); eg.connect(ecoIn);
    }
    o.start(t); o.stop(fim + 0.02);
  }

  /* colchão de acordes: ataque e soltura lentos, filtro fixo, sem ataque duro */
  function colchao(f, t, dur, vol, tim, corte, cents) {
    var T = TIMBRES[tim] || TIMBRES.triangulo;
    var o = oscilador(T), g = actx.createGain(), lp = actx.createBiquadFilter();
    o.frequency.value = f;
    if (cents) o.detune.value = cents;
    lp.type = "lowpass"; lp.frequency.value = corte || 1200; lp.Q.value = 0.7;
    var a = Math.min(0.3, dur * 0.3), r = Math.min(0.35, dur * 0.4), v = vol * T.g;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + a);
    g.gain.setValueAtTime(v, t + dur - r);
    g.gain.linearRampToValueAtTime(0, t + dur);
    o.connect(lp); lp.connect(g); g.connect(trilha);
    o.start(t); o.stop(t + dur + 0.02);
  }

  /* ---------- bateria ---------- */

  function percussao(t, dur, vol, tipo, corte, q) {
    var s = actx.createBufferSource(), f = actx.createBiquadFilter(), g = actx.createGain();
    s.buffer = ruido;
    s.playbackRate.value = 1 + Math.random() * 0.1;
    f.type = tipo; f.frequency.value = corte; f.Q.value = q || 1;
    g.gain.setValueAtTime(Math.max(0.0002, vol), t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(trilha);
    s.start(t); s.stop(t + dur + 0.02);
  }

  function tonal(t, f0, f1, dur, vol, tipo) {
    var o = actx.createOscillator(), g = actx.createGain();
    o.type = tipo || "sine";
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.7);
    g.gain.setValueAtTime(Math.max(0.0002, vol), t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(trilha);
    o.start(t); o.stop(t + dur + 0.02);
  }

  function bumbo(t, vol) {
    vol = vol || 0.62;
    tonal(t, 165, 44, 0.16, vol);
    percussao(t, 0.03, 0.16 * vol / 0.62, "lowpass", 2200);   // o "clique" do batente
  }
  function caixa(t, vol) {
    vol = vol || 0.3;
    percussao(t, 0.13, vol, "bandpass", 1750, 0.8);
    tonal(t, 190, 190, 0.07, vol * 0.5, "triangle");
  }
  function chimbal(t, aberto, v) {
    percussao(t, aberto ? 0.16 : 0.028, (aberto ? 0.09 : 0.075) * (v || 1), "highpass", 7600);
  }
  function prato(t, v) { percussao(t, 0.9, 0.13 * (v || 1), "highpass", 4200); }
  function palma(t, v) {
    for (var i = 0; i < 3; i++) percussao(t + i * 0.011, i === 2 ? 0.12 : 0.02, 0.24 * v, "bandpass", 1300, 1.2);
  }
  function aro(t, v) {                                   // o aro da caixa: o tique do relógio
    percussao(t, 0.035, 0.2 * v, "bandpass", 3100, 3);
    tonal(t, 820, 820, 0.03, 0.06 * v, "triangle");
  }
  function ganza(t, v) { percussao(t, 0.05, 0.06 * v, "bandpass", 6500, 1.5); }
  function triangulo(t, aberto, v) {
    var d = aberto ? 0.35 : 0.07;
    tonal(t, 4200, 4200, d, 0.03 * v);
    tonal(t, 6310, 6310, d * 0.6, 0.015 * v);
  }
  function tom(t, f, v) {
    tonal(t, f, f * 0.62, 0.22, 0.36 * v);
    percussao(t, 0.02, 0.08 * v, "lowpass", 1800);
  }
  /* o ruído que sobe no último compasso da introdução, até a cabeça do tema */
  function subida(t, dur, v) {
    var s = actx.createBufferSource(), f = actx.createBiquadFilter(), g = actx.createGain();
    s.buffer = ruido; s.loop = true;
    f.type = "bandpass"; f.Q.value = 2;
    f.frequency.setValueAtTime(300, t);
    f.frequency.exponentialRampToValueAtTime(5200, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.11 * v, t + dur * 0.95);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.05);
    s.connect(f); f.connect(g); g.connect(trilha);
    s.start(t); s.stop(t + dur + 0.08);
  }

  /* ---------- efeitos ---------- */

  var BLEEPS = {
    ok:     function () { nota(660, .09); nota(880, .12, "square", .12, .08); },
    erro:   function () { nota(220, .16, "sawtooth", .14); nota(160, .2, "sawtooth", .12, .12); },
    coleta: function () { nota(520, .07); nota(780, .07, "square", .1, .06); nota(1040, .1, "square", .1, .12); },
    passo:  function () { nota(180, .04, "triangle", .05); },
    fala:   function () { nota(440 + Math.random() * 120, .03, "triangle", .05); },
    promocao: function () { [523, 659, 784, 1046, 1318].forEach(function (f, i) { nota(f, .22, "triangle", .11, i * 0.1); }); },
    camera:  function () { nota(1200, .03, "square", .07); nota(900, .05, "square", .05, .05); },
    vitoria:function () { [523, 659, 784, 1046].forEach(function (f, i) { nota(f, .18, "square", .12, i * 0.13); }); },
    derrota:function () { [392, 330, 262, 196].forEach(function (f, i) { nota(f, .22, "sawtooth", .1, i * 0.16); }); }
  };

  /* ---------- partituras ----------
     Um tema: bpm · np (passos por compasso: 16 em 4/4, 12 em 3/4) · swing
     (0 a 0,67, atrasa o contratempo) · virada ("caixa", "tons", "palmas") ·
     arpModo ("sobe", "vaivem", "alberti") · inst (timbres e volumes das vozes)
     · ritmos · secoes · forma (ordem das seções) · volta (índice da forma
     onde o laço recomeça: o que vem antes é introdução, toca uma vez só).
     Ritmo, um caractere por semicolcheia (pode ter 2 compassos):
       k bumbo (x forte, y leve) · s caixa (x, g fantasma, c palmas, a aro)
       h chimbal (x fechado, o aberto, s ganzá, t/T triângulo fechado/aberto)
       b baixo (r tônica, o oitava, q quinta, t terça, n aproximação do
         próximo acorde) · a arpejo · m golpes do naipe
     Seção: c cifras, uma por compasso ("C,G7" divide o compasso) · m melodia
     e k contracanto ("A4:4" = nota e duração em semicolcheias, "r" pausa,
     sem ":" repete a duração, "(...)*n" repete o grupo, "|" marca o
     compasso) · r ritmo · t textura (B baixo, D bateria, P colchão, A
     arpejo, H naipe, M melodia, K contracanto) · v dinâmica · f 0 tira a
     virada · sobe ruído subindo no último compasso · de herda outra seção. */

  /* UAI-FI: série de escritório numa fábrica de roteadores em Uberlândia.
     Marimba e corda pinçada, baixo de baião (3+3+2), triângulo e palmas,
     bossa na fachada à noite. O motivo-assinatura é o arpejo de dó maior que
     sobe e pula a oitava: o "Sinal forte, uai." da vinheta. */
  var TEMAS = {
    /* ABERTURA, a vinheta da série. 120 BPM: um compasso dura DUR_PLANO
       (2,0 s), então cada plano de estabelecimento é um compasso e o
       logotipo cai na cabeça do compasso 5, com o prato. A introdução sobe
       quatro arpejos de marimba (placa, fachada, linha SMT, sala de
       reuniões) e liga baixo, bateria e o ruído subindo. */
    abertura: {
      bpm: 120, virada: "palmas",
      inst: { lead: "marimba", leadVol: 1.25, contra: "marimba", contraVol: 1.3, pad: "triangulo",
              padCorte: 1500, arp: "pluck", baixo: "triangulo", baixoCorte: 700, baixoVol: 1.3,
              metais: "serra", metaisVol: 0.9, eco: 0.25 },
      ritmos: {
        a: { k: "x..x....x..x....", s: "....c.......c...", h: "t.tTt.tTt.tTt.tT",
             b: "r..q..o.r..q..o.", a: "..x...x...x...x.", m: "x.......x......." }
      },
      secoes: {
        I1: { c: "C", t: "AK", k: "G4:2 r:2 C5:2 r:2 E5:2 r:2 G5:2 r:2" },
        I2: { c: "Am", t: "AKB", k: "A4:2 r:2 C5:2 r:2 E5:2 r:2 A5:2 r:2" },
        I3: { c: "F", t: "AKBD", f: 0, k: "F4:2 r:2 A4:2 r:2 C5:2 r:2 F5:2 r:2" },
        I4: { c: "G7", t: "ABPD", sobe: true },
        A: { c: "C Am F G | C Am Dm7,G7 C", t: "BDPAHM",
             m: "G5:2 E5:2 C5:2 E5:2 G5:4 C6:4 | A5:6 G5:2 E5:8 | F5:2 A5:2 C6:2 A5:2 G5:4 F5:4 | D5:12 r:4 |" +
                "G5:2 E5:2 C5:2 E5:2 G5:4 C6:4 | B5:2 C6:2 A5:4 E5:8 | F5:4 A5:4 B5:4 D6:4 | C6:4 r:4 C5:4 r:4" },
        B: { c: "F G Em Am | Dm G C,A7 Dm,G7", t: "BDPAMK", v: 0.9,
             m: "A5:4 C6:4 A5:4 F5:4 | G5:4 B5:4 D6:8 | E5:4 G5:4 B5:8 | A5:12 r:4 |" +
                "F5:4 A5:4 D5:4 F5:4 | G5:4 B4:4 D5:8 | E5:4 G5:4 C#5:4 E5:4 | D5:4 F5:4 B4:4 G4:4",
             k: "(r:2 C5:2)*4 | (r:2 B4:2)*4 | (r:2 B4:2)*4 | (r:2 C5:2)*4 | (r:2 A4:2)*4 | (r:2 B4:2)*4 | (r:2 G4:2)*2 (r:2 A4:2)*2 | (r:2 A4:2)*2 (r:2 G4:2)*2" }
      },
      forma: ["I1", "I2", "I3", "I4", "A", "B"], volta: 4
    },

    /* DEPOIS DO EXPEDIENTE, a fachada à noite (título e relatório final).
       Bossa em fá maior a 96 BPM: piano elétrico com o motivo da vinheta
       virado de cabeça para baixo, aro na clave, ganzá, e a flauta
       sustentando as notas-guia em A2. */
    titulo: {
      bpm: 96, legato: 0.95,
      inst: { lead: "eletrico", leadVol: 1.1, contra: "flauta", contraVol: 0.75, pad: "triangulo", padCorte: 1200,
              baixo: "triangulo", baixoCorte: 650, baixoVol: 1.25, eco: 0.25 },
      ritmos: {
        a: { k: "x.....x.x.....x.", s: "a..a..a...a..a..", h: "s.s.s.s.s.s.s.s.",
             b: "r.....q.o.....q.", a: "", m: "" }
      },
      secoes: {
        A: { c: "Fmaj7 Fmaj7 Gm7 C7 | Am7 D7 Gm7 C7", t: "BDPM", v: 0.9,
             m: "C5:2 A4:2 F4:2 A4:2 C5:4 F5:4 | E5:12 r:4 | D5:2 Bb4:2 G4:2 Bb4:2 D5:4 G5:4 | F5:8 E5:4 r:4 |" +
                "E5:2 C5:2 A4:2 C5:2 E5:4 A5:4 | F#5:6 E5:2 C5:8 | Bb4:4 D5:4 F5:4 A5:4 | G5:12 r:4" },
        B: { c: "Bbmaj7 Bbm7 Am7 D7 | Gm7 C7 Fmaj7 C7", t: "BDPMK", v: 0.85,
             m: "D5:6 F5:2 A5:8 | Ab5:6 F5:2 Db5:8 | C5:6 E5:2 G5:8 | F#5:6 E5:2 D5:8 |" +
                "F5:4 D5:4 Bb4:8 | E5:4 G5:4 Bb5:8 | A5:12 r:4 | G5:4 E5:4 C5:8",
             k: "A4:16 | Ab4:16 | G4:16 | F#4:16 | F4:16 | E4:16 | E4:16 | Bb4:16" },
        A2: { de: "A", t: "BDPMK", v: 0.9,
              k: "A4:16 | C5:16 | Bb4:16 | Bb4:16 | G4:16 | F#4:16 | F4:16 | E4:16" }
      },
      forma: ["A", "B", "A2"]
    },

    /* ESCRITÓRIO, sala de reuniões e conversa: o tema que mais toca, por
       baixo dos diálogos. Dó maior a 112 BPM com swing, corda pinçada em
       notas soltas (a graça de série de escritório), baixo que anda, aro.
       A2 põe a marimba respondendo em movimento contrário. */
    escritorio: {
      bpm: 112, swing: 0.35, legato: 0.9,
      inst: { lead: "pluck", leadVol: 1.15, contra: "marimba", contraVol: 1.1, pad: "triangulo", padCorte: 1300,
              baixo: "triangulo", baixoCorte: 650, baixoVol: 1.2, eco: 0.15 },
      ritmos: {
        a: { k: "x.......x.......", s: "....a.......a...", h: "x.x.x.x.x.x.x.x.",
             b: "r...o...q...n...", a: "", m: "" }
      },
      secoes: {
        A: { c: "C Am7 Dm7 G7 | Em7 A7 Dm7 G7", t: "BDPM", v: 0.85,
             m: "E5:2 r:2 G5:2 r:2 E5:2 D5:2 C5:4 | A4:2 r:2 C5:2 r:2 E5:8 | F5:2 r:2 A5:2 r:2 F5:2 E5:2 D5:4 | B4:2 r:2 D5:2 r:2 G5:8 |" +
                "G5:2 r:2 B5:2 r:2 G5:2 F#5:2 E5:4 | C#5:2 r:2 E5:2 r:2 A5:8 | F5:4 E5:2 D5:2 A4:4 C5:4 | B4:4 D5:4 G4:8" },
        B: { c: "Fmaj7 Em7 Dm7 C | Fmaj7 Em7 D7 G7", t: "BDPM", v: 0.8,
             m: "A5:6 G5:2 E5:8 | G5:6 F5:2 D5:8 | F5:6 E5:2 C5:8 | E5:4 D5:4 C5:8 |" +
                "A5:4 C6:4 A5:4 F5:4 | B5:4 G5:4 E5:8 | F#5:4 A5:4 C6:4 A5:4 | G5:4 F5:4 D5:4 B4:4" },
        A2: { de: "A", t: "BDPMK", v: 0.85,
              k: "r:8 C5:2 D5:2 E5:4 | r:8 G4:2 A4:2 C5:4 | r:8 D5:2 E5:2 F5:4 | r:8 G4:2 A4:2 B4:4 |" +
                 "r:8 E5:2 F#5:2 G5:4 | r:8 G4:2 A4:2 C#5:4 | r:16 | r:16" }
      },
      forma: ["A", "B", "A2"]
    },

    /* FÁBRICA, a linha. Ré mixolídio a 144 BPM, baião acelerado com chimbal
       fechado: o som de máquina andando, e o único tema com bateria cheia o
       tempo todo. A2 tem a marimba martelando o contratempo, como a
       insersora da SMT. */
    fabrica: {
      bpm: 144, virada: "tons",
      inst: { lead: "quadrada", corte: 2800, oitava: 0.2, contra: "marimba", contraVol: 1.2, pad: "serra",
              padCorte: 1000, arp: "pluck", baixo: "serra", baixoCorte: 480 },
      ritmos: {
        a: { k: "x..x..x...x..x..", s: "....x.......x...", h: "x.xxx.xxx.xxx.xx",
             b: "r..r..o.r..r..q.", a: "x.x.x.x.x.x.x.x.", m: "x.....x.....x..." }
      },
      secoes: {
        A: { c: "D C G D | D C G A7", t: "BDPAM",
             m: "D5:2 F#5:2 A5:4 G5:2 F#5:2 E5:4 | E5:2 G5:2 C6:4 A5:4 G5:4 | D5:2 G5:2 B5:4 A5:2 G5:2 D5:4 | F#5:12 r:4 |" +
                "D5:2 F#5:2 A5:4 C6:4 A5:4 | G5:4 E5:4 C5:8 | B4:4 D5:4 G5:4 B5:4 | A5:4 G5:4 E5:4 C#5:4" },
        B: { c: "Bm G D A | Bm G Em A7", t: "BDPAHM", v: 0.95,
             m: "F#5:6 E5:2 D5:8 | B4:4 D5:4 G5:8 | A5:6 G5:2 F#5:8 | E5:12 r:4 |" +
                "D5:4 F#5:4 B5:8 | G5:4 B5:4 D6:8 | E5:4 G5:4 B5:4 G5:4 | C#5:4 E5:4 G5:4 A5:4" },
        A2: { de: "A", t: "BDPAHMK",
              k: "(r:2 A4:2)*4 | (r:2 G4:2)*4 | (r:2 G4:2)*4 | (r:2 A4:2)*4 | (r:2 A4:2)*4 | (r:2 G4:2)*4 | (r:2 B4:2)*4 | (r:2 A4:2)*4" }
      },
      forma: ["A", "B", "A2"]
    },

    /* TENSÃO, a reunião de aprovação, quando a paciência do outro lado está
       acabando. Lá menor a 132 BPM: pizzicato com pausa (pé batendo no
       chão), chimbal em semicolcheia, palmas no 2 e no 4; B sobe tudo uma
       oitava com o naipe, e A2 volta com as cordas apertando por baixo. */
    tensao: {
      bpm: 132, virada: "tons",
      inst: { lead: "pluck", leadVol: 1.3, oitava: 0.25, contra: "cordas", contraVol: 0.9, pad: "serra",
              padCorte: 800, arp: "pluck", arpVol: 0.8 },
      ritmos: {
        a: { k: "x...x...x...x...", s: "....c.......c...", h: "xxxxxxxxxxxxxxxx",
             b: "r.r.r.r.r.r.r.r.", a: "x.x.x.x.x.x.x.x.", m: "x.......x......." }
      },
      secoes: {
        I: { c: "Am Am", t: "DA", f: 0 },
        A: { c: "Am Am F E | Am Am Dm E7", t: "BDPAM", v: 0.85,
             m: "A4:2 r:2 A4:2 r:2 C5:2 r:2 B4:4 | A4:2 r:2 A4:2 r:2 E5:8 | F5:2 r:2 E5:2 r:2 D5:2 r:2 C5:4 | B4:12 r:4 |" +
                "A4:2 r:2 A4:2 r:2 C5:2 r:2 E5:4 | A5:8 G5:4 E5:4 | F5:4 E5:4 D5:4 C5:4 | B4:4 G#4:4 E4:8" },
        B: { c: "F G Em Am | Dm Bb E E7", t: "BDPAHM",
             m: "C6:4 A5:4 F5:8 | B5:4 G5:4 D5:8 | G5:4 E5:4 B4:8 | C5:4 E5:4 A5:8 |" +
                "F5:4 A5:4 D6:8 | D6:4 Bb5:4 F5:8 | G#5:4 B5:4 G#5:8 | B5:4 G#5:4 E5:4 D5:4" },
        A2: { de: "A", t: "BDPAMK", v: 0.95,
              k: "E4:16 | E4:16 | F4:16 | E4:16 | E4:16 | E4:16 | F4:16 | G#4:16" }
      },
      forma: ["I", "A", "B", "A2"], volta: 1
    }
  };

  /* ---------- a partitura compilada ----------
     O tema é DADO; aqui ele vira uma lista de compassos (acorde já vozeado,
     ritmo, textura, dinâmica) e um mapa passo -> notas da melodia e do
     contracanto. Compila uma vez por tema e guarda. Tudo o que estiver errado
     na partitura vai para `erros`, que é o que o teste de música cobra. */

  var QUAL = {
    "": [0, 4, 7], m: [0, 3, 7], "7": [0, 4, 7, 10], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10],
    dim: [0, 3, 6], dim7: [0, 3, 6, 9], m7b5: [0, 3, 6, 10], sus4: [0, 5, 7], sus2: [0, 2, 7],
    aug: [0, 4, 8], "6": [0, 4, 7, 9], m6: [0, 3, 7, 9], add9: [0, 4, 7, 14], madd9: [0, 3, 7, 14]
  };
  var SWING = [0, 0.5, 1, 0.5];      // atraso de cada semicolcheia do tempo, em fração do swing
  var cacheM = {}, partes = {};
  var part = null;                   // a partitura compilada do tema que toca

  function altura(n) {               // "A4" -> 69 (MIDI)
    var m = /^([A-G][#b]?)(-?\d)$/.exec(n);
    return m && GRAU[m[1]] != null ? GRAU[m[1]] + (+m[2] + 1) * 12 : NaN;
  }
  function mhz(m) { return cacheM[m] || (cacheM[m] = 440 * Math.pow(2, (m - 69) / 12)); }
  function mod12(x) { return ((x % 12) + 12) % 12; }

  /* "Dm7", "G/B", "Bbmaj7": baixo entre C2 e B2, acorde fechado com a
     fundamental entre F3 e E4 */
  function acorde(sim) {
    var m = /^([A-G][#b]?)(maj7|m7b5|madd9|add9|dim7|dim|sus4|sus2|aug|m7|m6|m|7|6)?(?:\/([A-G][#b]?))?$/.exec(sim);
    if (!m || GRAU[m[1]] == null || (m[3] && GRAU[m[3]] == null)) return null;
    var iv = QUAL[m[2] || ""], raiz = 53 + mod12(GRAU[m[1]] - 53);
    var notas = [];
    for (var i = 0; i < iv.length; i++) notas.push(raiz + iv[i]);
    return { sim: sim, iv: iv, notas: notas, baixo: 36 + mod12((m[3] ? GRAU[m[3]] : GRAU[m[1]]) - 36),
             raizBaixo: 36 + mod12(GRAU[m[1]] - 36) };
  }

  function expandir(txt) {           // "(A4:2 r:2)*4" repete o grupo
    return txt.replace(/\(([^()]*)\)\*(\d+)/g, function (x, s, n) { return new Array(+n + 1).join(" " + s + " "); });
  }

  /* "A4:4 C5:2 D5 | r:8 ..." -> [[passo, midi, duração]]; sem ":" repete a
     duração anterior; "|" é só leitura, mas tem de cair em começo de compasso */
  function linha(txt, np, erros, rot) {
    var toks = expandir(txt).replace(/\|/g, " | ").split(/\s+/), pos = 0, dur = 4, ev = [];
    for (var i = 0; i < toks.length; i++) {
      var tk = toks[i];
      if (!tk) continue;
      if (tk === "|") { if (pos % np) erros.push(rot + ": barra fora do compasso no passo " + pos); continue; }
      var m = /^([A-G][#b]?-?\d|r)(?::(\d+))?$/.exec(tk);
      if (!m) { erros.push(rot + ": nota ilegível '" + tk + "'"); continue; }
      if (m[2]) dur = +m[2];
      if (!(dur > 0)) erros.push(rot + ": duração inválida em '" + tk + "'");
      if (m[1] !== "r") {
        var a = altura(m[1]);
        if (isNaN(a)) erros.push(rot + ": nota inválida '" + tk + "'");
        else ev.push([pos, a, dur]);
      }
      pos += dur;
    }
    return { ev: ev, total: pos };
  }

  function distancias(p) {           // quantos passos até o próximo golpe do padrão
    var d = [], n = p.length;
    for (var i = 0; i < n; i++) {
      var j = 1;
      while (j < n && p.charAt((i + j) % n) === ".") j++;
      d.push(j);
    }
    return d;
  }
  function ordens(p) {               // quantos golpes vieram antes deste no padrão
    var o = [], c = 0;
    for (var i = 0; i < p.length; i++) { o.push(c); if (p.charAt(i) !== ".") c++; }
    return o;
  }

  function prepRitmo(r, np, erros, nome) {
    var o = {}, campos = ["k", "s", "h", "b", "a", "m"];
    for (var i = 0; i < campos.length; i++) {
      var c = campos[i], p = r[c] == null ? (c === "m" ? "x" + new Array(np / 2).join(".") + "x" + new Array(np / 2).join(".") : "") : r[c];
      if (p.length % np) erros.push("ritmo " + nome + "." + c + ": " + p.length + " passos não fecham o compasso de " + np);
      o[c] = p;
    }
    o.bd = distancias(o.b); o.md = distancias(o.m); o.ao = ordens(o.a);
    return o;
  }

  function secao(def, nome, prof) {
    var S = def.secoes[nome];
    if (!S || !S.de || prof > 4) return S;
    var base = secao(def, S.de, (prof || 0) + 1), r = {}, k;
    for (k in base) r[k] = base[k];
    for (k in S) if (k !== "de") r[k] = S[k];
    return r;
  }

  function compilar(def) {
    var np = def.np || 16, erros = [], barras = [], mel = {}, con = {}, R = {}, k;
    var passo0 = 0, volta = 0;
    for (k in def.ritmos) R[k] = prepRitmo(def.ritmos[k], np, erros, k);
    if (!def.forma || !def.forma.length) erros.push("tema sem forma");
    (def.forma || []).forEach(function (nome, fi) {
      var S = secao(def, nome);
      if (!S || !S.c) { erros.push("seção inexistente ou sem acordes: " + nome); return; }
      if (fi === (def.volta || 0)) volta = passo0;
      var cs = S.c.split(/\s+/).filter(function (x) { return x && x !== "|"; }), nb = cs.length;
      var rt = R[S.r || "a"];
      if (!rt) erros.push(nome + ": ritmo inexistente " + (S.r || "a"));
      cs.forEach(function (cb, bi) {
        var pedacos = cb.split(","), acs = [];
        pedacos.forEach(function (sim, j) {
          var a = acorde(sim);
          if (!a) { erros.push(nome + ": acorde ilegível '" + sim + "'"); return; }
          a.ini = Math.round(j * np / pedacos.length);
          a.fim = Math.round((j + 1) * np / pedacos.length);
          acs.push(a);
        });
        if (!acs.length) acs.push(acorde("C"));
        barras.push({ ini: passo0 + bi * np, acs: acs, R: rt || prepRitmo({}, np, [], "?"),
                      tex: S.t || "BDPAHMK", v: S.v == null ? 1 : S.v, idx: bi,
                      primeira: bi === 0, ultima: bi === nb - 1, f: S.f !== 0 && S.f !== false,
                      sobe: !!S.sobe && bi === nb - 1, sec: nome });
      });
      [["m", mel], ["k", con]].forEach(function (par) {
        if (!S[par[0]]) return;
        var L = linha(S[par[0]], np, erros, nome + "." + par[0]);
        if (L.total !== nb * np) erros.push(nome + "." + par[0] + ": soma " + L.total + " passos, a seção tem " + nb * np);
        L.ev.forEach(function (e) {
          var p = passo0 + e[0];
          (par[1][p] = par[1][p] || []).push([e[1], e[2]]);
        });
      });
      passo0 += nb * np;
    });
    /* o acorde seguinte de cada acorde, para a nota de aproximação do baixo */
    var lista = [];
    barras.forEach(function (b) { b.acs.forEach(function (a) { lista.push(a); }); });
    var iVolta = 0;
    for (var bi = 0; bi < barras.length; bi++) if (barras[bi].ini === volta) { iVolta = bi; break; }
    var primeiroDaVolta = barras.length ? barras[iVolta].acs[0] : null;
    for (var i = 0; i < lista.length; i++) lista[i].prox = (lista[i + 1] || primeiroDaVolta).baixo;
    return { np: np, barras: barras, mel: mel, con: con, total: passo0, volta: volta, erros: erros };
  }

  function partitura(nome) {
    if (!partes[nome] && TEMAS[nome]) partes[nome] = compilar(TEMAS[nome]);
    return partes[nome] || null;
  }

  function at(p, q) { return p ? p.charAt(q % p.length) : "."; }

  function arpejo(ac, modo) {
    var chave = "_" + (modo || "sobe");
    if (ac[chave]) return ac[chave];
    var n = ac.notas, s;
    if (modo === "alberti") s = [n[0], n[n.length - 1], n[1], n[n.length - 1]];
    else {
      s = n.concat([n[0] + 12]);
      if (modo === "vaivem") s = s.concat(n.slice(1).reverse());
    }
    return (ac[chave] = s);
  }

  /* ---------- o agendador ---------- */

  function virada(t, k, v) {         // k = 0..3, os quatro últimos passos da seção
    var tipo = def.virada || "caixa";
    if (tipo === "tons") tom(t, [196, 165, 131, 104][k], v);
    else if (tipo === "palmas") palma(t, v * (0.55 + k * 0.15));
    else caixa(t, (0.16 + k * 0.06) * v);
  }

  function tocarPasso(p, t) {
    var C = part, np = C.np, laco = C.total - C.volta;
    var st = p < C.total ? p : C.volta + (p - C.total) % laco;
    var B = C.barras[(st / np) | 0], s = st % np, R = B.R, v = B.v, tx = B.tex;
    var I = def.inst || {}, q = B.idx * np + s, j, k, c;
    var ac = B.acs[0];
    for (j = 1; j < B.acs.length; j++) if (s >= B.acs[j].ini) ac = B.acs[j];
    t += (def.swing || 0) * SWING[s % 4] * dtPasso;

    /* bateria */
    if (tx.indexOf("D") >= 0) {
      c = at(R.k, q);
      if (c === "x") bumbo(t, 0.62 * v); else if (c === "y") bumbo(t, 0.4 * v);
      if (B.ultima && B.f && s >= np - 4) virada(t, s - (np - 4), v);
      else {
        c = at(R.s, q);
        if (c === "x") caixa(t, 0.3 * v);
        else if (c === "g") caixa(t, 0.1 * v);
        else if (c === "c") palma(t, v);
        else if (c === "a") aro(t, v);
        else if (B.idx % 4 === 3 && !B.ultima && s === np - 1) caixa(t, 0.13 * v);   // deixa a cada 4 compassos
      }
      c = at(R.h, q);
      if (c === "x" || c === "o") chimbal(t, c === "o", v);
      else if (c === "s") ganza(t, v);
      else if (c === "t" || c === "T") triangulo(t, c === "T", v);
      if (s === 0 && B.primeira) prato(t, v);
    }
    if (B.sobe && s === 0) subida(t, np * dtPasso, v);

    /* baixo: r tônica · o oitava · q quinta · t terça · n aproximação do próximo acorde */
    if (tx.indexOf("B") >= 0) {
      c = at(R.b, q);
      if (c !== ".") {
        var nb = ac.baixo;
        if (c === "o") nb += 12;
        else if (c === "q") nb = ac.raizBaixo + ac.iv[2];
        else if (c === "t") nb = ac.raizBaixo + ac.iv[1];
        else if (c === "n") { nb = ac.prox - 1; if (nb < ac.baixo - 7) nb += 12; }
        var db = Math.min(np, R.bd[q % R.b.length]) * dtPasso * (def.legato || 0.85);
        voz(mhz(nb), t, db, 0.17 * v * (I.baixoVol || 1), I.baixo || "serra", I.baixoCorte || 420);
      }
    }

    /* colchão, na entrada de cada acorde */
    if (tx.indexOf("P") >= 0 && s === ac.ini) {
      for (k = 0; k < ac.notas.length; k++) {
        colchao(mhz(ac.notas[k] + (I.padOit || 0)), t, (ac.fim - ac.ini) * dtPasso * 1.02,
                0.022 * v * (I.padVol || 1), I.pad || "triangulo", I.padCorte || 1200, k % 2 ? 6 : -6);
      }
    }

    /* naipe: o golpe de acorde, duas vozes desafinadas por nota */
    if (tx.indexOf("H") >= 0 && at(R.m, q) === "x") {
      var tm = I.metais || "serra", dm = Math.min(7.4, R.md[q % R.m.length] * 0.92) * dtPasso;
      for (k = 0; k < ac.notas.length; k++) {
        var fh = mhz(ac.notas[k]);
        voz(fh, t, dm, 0.034 * v * (I.metaisVol || 1), tm, 1500, -7);
        if (!TIMBRES[tm] || !TIMBRES[tm].anel) voz(fh, t, dm, 0.034 * v * (I.metaisVol || 1), tm, 1500, 7);
      }
    }

    /* arpejo */
    if (tx.indexOf("A") >= 0 && at(R.a, q) === "x") {
      var seq = arpejo(ac, def.arpModo);
      voz(mhz(seq[R.ao[q % R.a.length] % seq.length] + 12 + (I.arpOit || 0)), t, dtPasso * 1.2,
          0.03 * v * (I.arpVol || 1), I.arp || "triangulo");
    }

    /* melodia (com a oitava discreta) e contracanto */
    var ev = tx.indexOf("M") >= 0 && C.mel[st];
    if (ev) for (j = 0; j < ev.length; j++) {
      var dur = ev[j][1] * dtPasso * 0.94, fm = mhz(ev[j][0]);
      voz(fm, t, dur, 0.11 * v * (I.leadVol || 1), I.lead || "quadrada", I.corte, 0, I.eco == null ? 0.2 : I.eco);
      if (I.oitava) voz(fm * 2, t, dur, 0.11 * v * I.oitava, I.lead || "quadrada", I.corte);
    }
    ev = tx.indexOf("K") >= 0 && C.con[st];
    if (ev) for (j = 0; j < ev.length; j++) {
      voz(mhz(ev[j][0]), t, ev[j][1] * dtPasso * 0.94, 0.06 * v * (I.contraVol || 1),
          I.contra || "triangulo", I.contraCorte, 0, 0.12);
    }
  }

  function acertarEco() {
    if (ecoIn && dtPasso) ecoIn.delayTime.setValueAtTime(Math.min(0.9, dtPasso * 3), actx.currentTime);
  }

  function agendador() {
    if (!actx || !def) return;
    if (mudo()) { proximoT = 0; return; }      // calado: só volta a marcar o tempo ao reabrir
    var agora = actx.currentTime;
    if (!proximoT || proximoT < agora) { proximoT = agora + 0.06; acertarEco(); }
    while (proximoT < agora + OLHAR) {
      tocarPasso(passo, proximoT);
      proximoT += dtPasso;
      passo++;
    }
  }

  /* rampa do barramento da música: troca de cena sem corte seco nem estalo */
  function rampa(alvo, seg) {
    if (!actx || !trilha) return;
    var t = actx.currentTime;
    var atual = Math.max(0.0001, trilha.gain.value);   /* lido ANTES de cancelar */
    trilha.gain.cancelScheduledValues(t);
    trilha.gain.setValueAtTime(atual, t);
    trilha.gain.linearRampToValueAtTime(alvo, t + seg);
  }

  function musica(tema) {
    if (temaAtual === tema) return;
    parar();
    if (!tema) return;
    var nome = TEMAS[tema] ? tema : (TEMAS.lab ? "lab" : Object.keys(TEMAS)[0]);
    temaAtual = tema;
    def = TEMAS[nome];
    part = partitura(nome);
    dtPasso = 60 / def.bpm / 4;                // uma semicolcheia
    passo = 0; proximoT = 0;
    if (actx && actx.state === "suspended" && actx.resume) actx.resume();
    rampa(VOL_TRILHA, 0.12);
    relogio = setInterval(agendador, TICK);    // sobrevive ao actx ainda não existir
  }

  function parar() {
    if (relogio) clearInterval(relogio);
    if (temaAtual) rampa(0.0001, 0.18);        // deixa o que já foi agendado morrer
    relogio = null; temaAtual = null; def = null; part = null; passo = 0; proximoT = 0;
  }

  /* ensaio offline: toca `seg` segundos do tema num OfflineAudioContext, com a
     mesma cadeia e o mesmo agendador, e devolve a Promise do AudioBuffer. É o
     que o teste usa para medir pico e gerar a prévia em WAV; o jogo não chama. */
  function renderizar(nome, seg, taxa) {
    var Off = w.OfflineAudioContext || w.webkitOfflineAudioContext;
    if (!Off || !TEMAS[nome]) return Promise.reject(new Error("sem OfflineAudioContext ou tema " + nome));
    taxa = taxa || 44100;
    var ctx = new Off(1, Math.ceil(taxa * seg), taxa);
    var salvo = [actx, master, trilha, ecoIn, ruido, ondas, def, part, dtPasso];
    try {
      instalar(montarCadeia(ctx, 0.5));
      def = TEMAS[nome]; part = partitura(nome); dtPasso = 60 / def.bpm / 4;
      ecoIn.delayTime.value = Math.min(0.9, dtPasso * 3);
      for (var p = 0, t = 0.05; t < seg - 0.02; p++, t += dtPasso) tocarPasso(p, t);
    } finally {
      actx = salvo[0]; master = salvo[1]; trilha = salvo[2]; ecoIn = salvo[3]; ruido = salvo[4];
      ondas = salvo[5]; def = salvo[6]; part = salvo[7]; dtPasso = salvo[8];
    }
    return ctx.startRendering();
  }

  /* tema() é o mesmo motor tocando a partitura da vinheta: a abertura
     precisa de um comando próprio porque quem a chama não sabe, nem deve
     saber, qual tema estava tocando antes. */
  function tema() { musica("abertura"); }

  w.AudioJ = {
    acordar: acordar,
    bleep: function (tipo) {
      if (!actx || mudo()) return;
      (BLEEPS[tipo] || BLEEPS.ok)();
    },
    tema: tema,
    pararTema: parar,
    /* para o teste de música e as prévias; o jogo não usa */
    temas: TEMAS,
    partitura: partitura,
    renderizar: renderizar,
    musica: musica,
    pararMusica: parar,
    mute: function () {
      var s = w.JOGO.state;
      s.mudo = !s.mudo;
      if (master) master.gain.value = s.mudo ? 0 : 0.5;
      w.JOGO.save();
    }
  };
})(window);
