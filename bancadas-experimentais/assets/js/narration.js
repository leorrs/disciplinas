/* ============================================================
   GPNarration — narração "fala de IA" via Web Speech API
   100% offline (usa as vozes do próprio SO/navegador), pt-BR.
   Uso:
     GPNarration.init();                       // auto-coleta [data-narrate]
     GPNarration.init({ segments: [...] });    // ou segmentos explícitos
   Cada elemento com data-narrate é lido na ordem do documento.
   O texto falado = atributo data-narrate (se preenchido) ou textContent.
   Gancho do motor de telas (06/12/2026): evento "gp-narracao-trecho", init({rolar:false}),
   irPara(), atual() e primeiroNaoOuvido(). Só acrescenta; a ordem, a trava e o "ouvido" não
   mudam. Volta ao pack irmão com o aval do professor.
   ============================================================ */
(function (w, d) {
  "use strict";
  /* TTS é opcional: sem Web Speech (ex.: WebView do APK Android) o player roda
     só com o áudio de estúdio; trecho sem MP3 vira leitura cronometrada (ttsLess).
     GPNarration SEMPRE é definido (sem suporte algum, init vira no-op): se ele
     faltar, o script inline da aula morre em ReferenceError e leva junto tudo
     que vem depois (chatbot etc.). */
  var hasTTS = ("speechSynthesis" in w);
  var supported = hasTTS || !!w.Audio;

  var synth = hasTTS ? w.speechSynthesis : {
    cancel: function () {}, pause: function () {}, resume: function () {},
    speak: function () {}, getVoices: function () { return []; }, paused: false
  };
  var state = {
    segments: [],     // [{el, text}]
    idx: 0,
    playing: false,
    paused: false,
    voice: null,
    rate: 1.0,
    ui: null,
    bad: {},          // vozes que falharam nesta sessão (ex.: SAPI no Chrome)
    fails: 0,
    audio: null,      // player de áudio pré-gerado (estúdio), se existir
    audioDir: null,   // ex.: "audio/aula01/" (deduzido da URL da página)
    noAudio: {},      // trechos sem arquivo de áudio (caem no TTS)
    resumeKey: null,  // localStorage: último trecho ouvido (retomar de onde parou)
    reading: false,   // modo leitura (sem TTS e sem MP3): credita por tempo
    cap: null,        // balão de legenda (karaokê no TTS; estática no áudio)
    run: 0,           // token de execução: invalida cadeias antigas de fala
    aulaN: null,      // número da aula (p/ trava de conclusão)
    heard: null,      // {idx:true} trechos ouvidos até o fim (sem pular)
    heardKey: null,   // localStorage: pb_audio_heard_aN
    doneKey: null,    // localStorage: pb_audio_done_aN ("1" quando ouviu tudo)
    wake: null,       // sentinel do Wake Lock (tela acesa enquanto toca)
    rolar: true       // false: a página (motor de telas) cuida de mostrar o trecho
  };

  /* ---------- gancho do motor de telas ----------
     Avisa a página de cada troca de trecho. O evento é cancelável: ao "tocar", cancelar
     segura a narração no trecho (previsão sem resposta); ao "navegar", cancelar não sai
     do lugar. Sem ouvinte, nada muda. */
  function avisarTrecho(i, origem) {
    var seg = state.segments[i], ev;
    try {
      ev = new CustomEvent("gp-narracao-trecho", { cancelable: true,
        detail: { idx: i, el: seg ? seg.el : null, origem: origem } });
    } catch (e) { return true; }
    return d.dispatchEvent(ev);
  }
  function segurar() {
    haltAudio(); synth.cancel(); wakeRelease();
    state.playing = false; state.paused = false; state.reading = false;
    captionHide(); setBtns(); updateLabel();
  }

  /* ---------- trava de conclusão: só conta o trecho ouvido até o fim ----------
     Um trecho entra em state.heard quando termina naturalmente (onended do áudio
     ou fim do TTS). firstUnheard() é o teto para avançar: o botão "próximo" não
     passa do primeiro trecho ainda não ouvido (impede pular a aula). */
  function loadHeard() {
    state.heard = {};
    if (!state.heardKey) return;
    try { (JSON.parse(localStorage.getItem(state.heardKey)) || []).forEach(function (i) { state.heard[i] = true; }); } catch (e) {}
  }
  function saveHeard() {
    if (!state.heardKey) return;
    var arr = []; for (var k in state.heard) if (state.heard[k]) arr.push(+k);
    try { localStorage.setItem(state.heardKey, JSON.stringify(arr)); } catch (e) {}
  }
  function firstUnheard() {
    if (!state.heardKey || !state.heard) return state.segments.length; // fora de aula: não trava
    var i = 0; while (state.heard[i]) i++; return i;
  }
  function recordHeard(i) {
    if (!state.heard) state.heard = {};
    if (state.heard[i]) return;
    state.heard[i] = true; saveHeard();
    var all = state.segments.length > 0;
    for (var k = 0; k < state.segments.length; k++) if (!state.heard[k]) { all = false; break; }
    if (all && state.doneKey) {
      try { localStorage.setItem(state.doneKey, "1"); } catch (e) {}
      try { d.dispatchEvent(new CustomEvent("mc-audio-final", { detail: { aula: state.aulaN } })); } catch (e) {}
    }
  }
  function flashNoSkip() {
    if (!state.ui) return;
    var lbl = state.ui.querySelector(".gp-n-label"); if (!lbl) return;
    lbl.textContent = "⛔ ouça na ordem, sem pular";
    w.setTimeout(function () { updateLabel(); }, 1600);
  }

  /* ---------- escolha de voz ----------
     Ranqueia as vozes disponíveis: neurais/"Natural" (Edge) e Google > SAPI
     antigas (Maria/Daniel, as "robotizadas"). O aluno pode trocar no seletor
     do player; a escolha fica salva em localStorage. */
  var VKEY = "gp_voz_v1";
  var IS_CROS = /\bCrOS\b/.test((w.navigator && w.navigator.userAgent) || "");
  function isBR(v) { return /pt[-_]?BR/i.test(v.lang) || /bra[sz]il/i.test(v.name); }
  /* vozes utilizáveis: exclui as que já falharam na sessão e as "Chrome OS"
     (aparecem no Chrome de desktop, mas só funcionam em Chromebooks) */
  function usable(v) { return !state.bad[v.name] && (IS_CROS || !/chrome\s*os/i.test(v.name)); }
  function score(v) {
    if (!usable(v)) return -1000;
    var s = 0;
    if (isBR(v)) s += 100; else if (/^pt/i.test(v.lang)) s += 40;
    if (/pt[-_]?PT/i.test(v.lang) || /portugal/i.test(v.name)) s -= 25;
    if (/natural/i.test(v.name)) s += 45;
    if (/neural/i.test(v.name)) s += 40;
    if (/google/i.test(v.name)) s += 25;
    if (/online/i.test(v.name)) s += 15;
    if (/(francisca|thalita|antonio|brenda|donato|elza|fabio|giovanna|humberto|julio|leila|leticia|manuela|nicolau|valerio|yara)/i.test(v.name)) s += 10;
    if (/\b(maria|daniel|heloisa)\b/i.test(v.name) && !/natural|neural|online/i.test(v.name)) s -= 15;
    return s;
  }
  function vlabel(v) {
    return v.name
      .replace(/^Microsoft\s+/i, "")
      .replace(/\s+Online \(Natural\).*$/i, " (Natural)")
      .replace(/\s*-\s*Portuguese.*$/i, "")
      .replace(/\s*portugu[eê]s.*$/i, " pt-BR");
  }
  function pickVoice() {
    var voices = synth.getVoices() || [];
    if (!voices.length) return;
    var hasBR = voices.some(isBR);
    /* ESTABILIDADE: voiceschanged dispara várias vezes no Chrome (e reordena
       a lista). Se a voz atual segue presente e utilizável, NÃO re-ranqueia,
       senão a narração fica alternando de voz entre frases. A troca automática
       continua acontecendo quando a voz falha (voiceFailed zera state.voice). */
    if (state.voice) {
      var cur = voices.filter(function (v) { return v.name === state.voice.name; })[0];
      if (cur && usable(cur) && (isBR(cur) || !hasBR)) { state.voice = cur; return; }
    }
    var saved = null; try { saved = localStorage.getItem(VKEY); } catch (e) {}
    if (saved) {
      var sv = voices.filter(function (v) { return v.name === saved; })[0];
      // respeita a escolha salva, exceto se inutilizável ou pt-PT havendo pt-BR
      if (sv && usable(sv) && (isBR(sv) || !hasBR)) { state.voice = sv; return; }
    }
    var best = null, bs = -Infinity;
    voices.forEach(function (v) { var s = score(v); if (s > bs) { bs = s; best = v; } });
    state.voice = best || voices[0] || null;
  }

  /* ---------- fonética: texto -> fala mais natural ----------
     Normaliza símbolos que as vozes leem mal e divide o trecho em frases,
     faladas com micro-pausas (respiração). Também evita o bug do Chrome
     que corta falas muito longas. */
  function normalize(t) {
    return t
      .replace(/±/g, " mais ou menos ")
      .replace(/×/g, " vezes ")
      .replace(/÷/g, " dividido por ")
      .replace(/≥/g, " maior ou igual a ")
      .replace(/≤/g, " menor ou igual a ")
      .replace(/≠/g, " diferente de ")
      .replace(/≈/g, " aproximadamente ")
      .replace(/√/g, " raiz quadrada de ")
      .replace(/²/g, " ao quadrado")
      .replace(/³/g, " ao cubo")
      .replace(/σ/g, " sigma ")
      .replace(/μ/g, " mi ")
      .replace(/α/g, " alfa ")
      .replace(/β/g, " beta ")
      .replace(/→/g, ", ")
      .replace(/·/g, ", ")
      .replace(/\bex\.\s*:/gi, "por exemplo: ")
      /* siglas e termos que as vozes pt-BR leem mal */
      .replace(/\bGPa\b/g, "gigapascals").replace(/\bMPa\b/g, "megapascals").replace(/\bHRC\b/g, "rockwell cê").replace(/H⁺/g, "íon hidrogênio")
      .replace(/\bIMRaD\b/g, "imrad")
      .replace(/\bFAIR\b/g, "féir")
      .replace(/\barXiv\b/gi, "arcáive")
      .replace(/\bOSF\b/g, "ó esse efe")
      .replace(/\bH0\b/g, "agá zero")
      .replace(/\bH1\b/g, "agá um")
      .replace(/\b3-2-1\b/g, "três, dois, um")
      .replace(/(\d+)\s*–\s*(\d+)/g, "$1 a $2")
      .replace(/([A-Za-zÀ-ú]+)-(\d+)/g, "$1 $2")
      .replace(/\s{2,}/g, " ").trim();
  }
  function splitSentences(t) {
    /* quebra em sentenças (e em ponto-e-vírgula, para respirar em períodos longos) */
    var parts = t.match(/[^.!?…;]+[.!?…;]+["”’)]?\s*|[^.!?…;]+$/g) || [t];
    var out = [];
    parts.forEach(function (p) {
      p = p.trim(); if (!p) return;
      if (out.length && p.length < 6) out[out.length - 1] += " " + p;
      else out.push(p);
    });
    return out.length ? out : [t];
  }

  function collect(opts) {
    if (opts && opts.segments && opts.segments.length) {
      state.segments = opts.segments.map(function (s) {
        return { el: s.el || (s.selector ? d.querySelector(s.selector) : null), text: (s.text || "").trim() };
      }).filter(function (s) { return s.text; });
      return;
    }
    var nodes = d.querySelectorAll("[data-narrate]");
    state.segments = Array.prototype.map.call(nodes, function (el) {
      var t = el.getAttribute("data-narrate");
      if (!t || !t.trim()) t = el.textContent;
      return { el: el, text: (t || "").replace(/\s+/g, " ").trim() };
    }).filter(function (s) { return s.text; });
  }

  function highlight(i) {
    state.segments.forEach(function (s, k) {
      if (s.el) s.el.classList.toggle("gp-narrate-active", k === i);
    });
    var el = state.segments[i] && state.segments[i].el;
    if (state.rolar && el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function clearHighlight() {
    state.segments.forEach(function (s) { if (s.el) s.el.classList.remove("gp-narrate-active"); });
  }

  /* ---------- legenda "karaokê" ----------
     Balão acima do player com a frase atual; no TTS, onboundary destaca a
     palavra corrente; no áudio de estúdio a legenda fica estática por trecho
     (não há eventos de palavra em <audio>), ainda assim útil como legenda. */
  function escHtml(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function caption(text, idx) {
    if (!state.cap) return;
    state.cap.style.display = "block";
    if (idx > 0 && idx < text.length) {
      state.cap.innerHTML = "<b>" + escHtml(text.slice(0, idx)) + "</b>" + escHtml(text.slice(idx));
    } else {
      state.cap.textContent = text;
    }
  }
  function captionHide() {
    if (state.cap) { state.cap.style.display = "none"; state.cap.textContent = ""; }
  }

  /* resolve a voz pelo NOME na lista atual (referências antigas de
     SpeechSynthesisVoice ficam inválidas após voiceschanged no Chrome) */
  function resolveVoice() {
    var voices = synth.getVoices() || [];
    if (state.voice) {
      var v = voices.filter(function (x) { return x.name === state.voice.name; })[0];
      if (v) return v;
    }
    return state.voice;
  }

  function pad3(n) { return ("00" + n).slice(-3); }
  function haltAudio() {
    if (!state.audio) return;
    state.audio.onended = null; state.audio.onerror = null;
    try { state.audio.pause(); } catch (e) {}
  }

  function speakCurrent() {
    if (state.idx >= state.segments.length) { stop(); return; }
    if (!avisarTrecho(state.idx, "tocar")) { state.run++; segurar(); return; }
    state.run++; // invalida cadeias antigas (skip, troca de voz/velocidade)
    highlight(state.idx);
    updateLabel();
    if (state.resumeKey) { try { localStorage.setItem(state.resumeKey, state.idx); } catch (e) {} }
    /* prioridade: áudio de estúdio pré-gerado; fallback: TTS do navegador */
    if (state.audioDir && !state.noAudio[state.idx]) { playAudioSeg(); return; }
    speakTTS();
  }

  /* toca aulas/audio/aulaNN/001.mp3 ... ; se o arquivo não existir, marca o
     trecho e cai no TTS (cada trecho decide sozinho, o pack funciona misto) */
  function playAudioSeg() {
    var i = state.idx, run = state.run;
    state.reading = false;
    var a = state.audio || (state.audio = new Audio());
    haltAudio();
    function alive() { return state.playing && run === state.run; }
    function fallback() {
      if (state.noAudio[i]) return;
      state.noAudio[i] = true;
      if (alive() && state.idx === i) speakTTS();
    }
    a.src = state.audioDir + pad3(i + 1) + ".mp3";
    a.playbackRate = state.rate;
    caption(state.segments[i].text, 0); // legenda estática do trecho
    a.onended = function () {
      if (!alive()) return;
      recordHeard(i);
      state.idx++;
      if (state.idx < state.segments.length) w.setTimeout(function () { if (alive()) speakCurrent(); }, 250);
      else stop();
      setBtns();
    };
    a.onerror = fallback;
    var pr = a.play();
    /* pausar logo depois do play aborta a promessa: não é falta de arquivo, e o trecho continua com a voz de estúdio */
    if (pr && pr.catch) pr.catch(function (e) { if (e && e.name === "AbortError") { return; } fallback(); });
  }

  /* sem TTS no dispositivo: mostra o trecho como leitura (legenda + destaque),
     credita e avança — falta de voz não pode travar a conclusão da aula */
  function ttsLess() {
    var run = state.run, i = state.idx;
    var seg = state.segments[i];
    state.reading = true; setBtns(); updateLabel();
    caption(seg.text, 0);
    var ms = Math.max(1500, Math.min(8000, seg.text.length * 35));
    w.setTimeout(function () {
      if (!(state.playing && run === state.run)) return;
      recordHeard(i);
      state.idx++;
      if (state.idx < state.segments.length) speakCurrent();
      else stop();
      setBtns();
    }, ms);
  }

  function speakTTS() {
    if (!hasTTS) { ttsLess(); return; }
    state.reading = false;
    var run = state.run;
    var seg = state.segments[state.idx];
    var parts = splitSentences(normalize(seg.text));
    var pi = 0;

    function alive() { return state.playing && run === state.run; }

    /* voz que não emite som nem eventos (ex.: SAPI "Maria" no Chrome):
       descarta na sessão, escolhe a próxima melhor e repete a frase */
    function voiceFailed(v) {
      if (!alive()) return;
      synth.cancel();
      if (v) {
        state.bad[v.name] = true;
        try { if (localStorage.getItem(VKEY) === v.name) localStorage.removeItem(VKEY); } catch (e) {}
      }
      state.fails++;
      state.voice = null;
      pickVoice(); buildVoiceSelect();
      if (state.fails > 4 || !state.voice || state.bad[state.voice.name]) { stop(); return; }
      w.setTimeout(function () { if (alive()) next(); }, 150); // mesma frase, nova voz
    }

    function next() {
      if (!alive()) return;
      if (pi >= parts.length) {
        recordHeard(state.idx);
        state.idx++;
        if (state.idx < state.segments.length) w.setTimeout(function () { if (alive()) speakCurrent(); }, 320);
        else stop();
        setBtns();
        return;
      }
      var txt = parts[pi];
      var u = new SpeechSynthesisUtterance(txt);
      var v = resolveVoice();
      if (v) { u.voice = v; u.lang = v.lang || "pt-BR"; } else { u.lang = "pt-BR"; }
      u.rate = state.rate;
      u.pitch = 1.0;
      var started = false, settled = false;
      u.onstart = function () { started = true; state.fails = 0; caption(txt, 0); };
      u.onboundary = function (ev) {
        if (ev.name && ev.name !== "word") return;
        if (alive()) caption(txt, ev.charIndex || 0);
      };
      u.onend = function () {
        if (settled) return; settled = true;
        pi++;
        if (alive()) w.setTimeout(function () { if (alive()) next(); }, 140);
      };
      u.onerror = function () {
        if (settled) return; settled = true;
        if (!started) voiceFailed(v);
        else { pi++; if (alive()) w.setTimeout(function () { if (alive()) next(); }, 60); }
      };
      synth.speak(u);
      // watchdog: se em 2,5s a voz não começou a falar, considera quebrada
      w.setTimeout(function () {
        if (!started && !settled && alive() && !synth.paused) { settled = true; voiceFailed(v); }
      }, 2500);
    }
    next();
  }

  /* ---------- Wake Lock: tela acesa enquanto a narração toca ----------
     A regra do curso não muda: aba oculta continua pausando, e áudio em 2º plano
     continua não contando. O que o lock resolve é o outro lado do problema, o
     telefone apagar sozinho em 30 s a 2 min e obrigar o aluno a cutucar a tela a
     cada trecho, por cerca de 2,5 h de curso. API opcional (Chrome Android 84+,
     iOS 16.4+): onde não existir, ou onde o navegador recusar, tudo segue como
     antes, sem mensagem nenhuma. */
  function wakeAcquire() {
    if (state.wake) return;
    var nav = w.navigator;
    if (!nav || !nav.wakeLock || !nav.wakeLock.request) return;
    try {
      var pr = nav.wakeLock.request("screen");
      if (!pr || !pr.then) return;
      pr.then(function (sent) {
        /* o pedido é assíncrono: se a narração já parou quando o lock chegou,
           solta na hora, senão a tela ficaria acesa à toa */
        if (!state.playing || state.paused) { try { sent.release(); } catch (e) {} return; }
        state.wake = sent;
        sent.onrelease = function () { if (state.wake === sent) state.wake = null; };
      }, function () {});   /* recusa (aba oculta, bateria fraca): segue sem lock */
    } catch (e) {}
  }
  function wakeRelease() {
    var sent = state.wake; state.wake = null;
    if (!sent) return;
    try { var r = sent.release(); if (r && r["catch"]) r["catch"](function () {}); } catch (e) {}
  }

  function play() {
    if (d.body.hasAttribute("data-narracao-pendente")) return;
    if (!state.segments.length) return;
    if (state.paused) {
      state.paused = false; state.playing = true; setBtns();
      wakeAcquire();
      if (state.audio && state.audio.src && state.audio.currentTime > 0 && !state.audio.ended &&
          state.audioDir && !state.noAudio[state.idx]) { state.audio.play(); }
      else if (synth.paused) synth.resume(); else speakCurrent();
      return;
    }
    if (state.playing) return;
    synth.cancel();
    state.playing = true;
    state.fails = 0;
    wakeAcquire();
    speakCurrent();
    setBtns();
  }
  function pause() {
    if (state.playing && !state.paused) {
      if (state.audio) { try { state.audio.pause(); } catch (e) {} }  // mantém handlers p/ retomar
      synth.pause();
      state.paused = true; state.playing = false; setBtns();
      wakeRelease();   /* pausou: a tela pode apagar de novo */
    }
  }
  function stop() {
    haltAudio();
    wakeRelease();
    if (state.audio) { try { state.audio.currentTime = 0; } catch (e) {} }
    if (state.resumeKey) { try { localStorage.removeItem(state.resumeKey); } catch (e) {} }
    synth.cancel();
    state.playing = false; state.paused = false; state.idx = 0; state.reading = false;
    clearHighlight(); captionHide(); setBtns(); updateLabel();
  }
  function go(delta) {
    var was = state.playing || state.paused;
    var target = state.idx + delta;
    if (delta > 0 && target > firstUnheard()) { flashNoSkip(); return; } // não pode pular trecho não ouvido
    target = Math.max(0, Math.min(state.segments.length - 1, target));
    if (target !== state.idx && !avisarTrecho(target, "navegar")) return;
    haltAudio();
    synth.cancel();
    state.idx = Math.max(0, Math.min(state.segments.length - 1, target));
    if (was) { state.playing = true; state.paused = false; speakCurrent(); setBtns(); }
    else { highlight(state.idx); updateLabel(); setBtns(); }
  }

  /* ---------- UI ---------- */
  function buildUI() {
    var bar = d.createElement("div");
    bar.className = "gp-narration";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Player de narração");
    bar.innerHTML =
      '<button class="gp-n-btn gp-n-play" title="Ouvir a aula" aria-label="Tocar narração">▶</button>' +
      '<button class="gp-n-btn gp-n-prev" title="Trecho anterior" aria-label="Anterior">⏮</button>' +
      '<button class="gp-n-btn gp-n-next" title="Próximo trecho" aria-label="Próximo">⏭</button>' +
      '<button class="gp-n-btn gp-n-stop" title="Parar" aria-label="Parar">⏹</button>' +
      '<span class="gp-n-label" role="status" aria-live="polite">🔊 Ouvir a aula</span>' +
      '<select class="gp-n-voice" title="Voz da narração"></select>' +
      '<select class="gp-n-rate" title="Velocidade">' +
        '<option value="0.9">0,9×</option><option value="1" selected>1×</option>' +
        '<option value="1.15">1,15×</option><option value="1.3">1,3×</option></select>';
    d.body.appendChild(bar);
    state.ui = bar;
    var cap = d.createElement("div");
    cap.className = "gp-n-cap";
    d.body.appendChild(cap);
    state.cap = cap;

    bar.querySelector(".gp-n-play").addEventListener("click", function () { state.playing ? pause() : play(); });
    bar.querySelector(".gp-n-prev").addEventListener("click", function () { go(-1); });
    bar.querySelector(".gp-n-next").addEventListener("click", function () { go(1); });
    bar.querySelector(".gp-n-stop").addEventListener("click", stop);
    bar.querySelector(".gp-n-rate").addEventListener("change", function (e) {
      state.rate = parseFloat(e.target.value);
      if (state.audio) { try { state.audio.playbackRate = state.rate; } catch (err) {} } // áudio: ao vivo
      if (state.playing && (!state.audioDir || state.noAudio[state.idx])) {              // TTS: reinicia o trecho
        var i = state.idx; synth.cancel(); state.idx = i; speakCurrent();
      }
    });
    bar.querySelector(".gp-n-voice").addEventListener("change", function (e) {
      var name = e.target.value;
      try { localStorage.setItem(VKEY, name); } catch (err) {}
      var v = (synth.getVoices() || []).filter(function (x) { return x.name === name; })[0];
      if (v) state.voice = v;
      if (state.playing && (!state.audioDir || state.noAudio[state.idx])) {  // só afeta trechos em TTS
        var i = state.idx; haltAudio(); synth.cancel(); state.idx = i; speakCurrent();
      }
    });
    injectCSS();
    buildVoiceSelect();
    updateLabel();
    setBtns(); // reflete o teto de "não pular" já na montagem
  }
  function buildVoiceSelect() {
    if (!state.ui) return;
    var sel = state.ui.querySelector(".gp-n-voice");
    if (!sel) return;
    var all = (synth.getVoices() || []).filter(usable);
    var voices = all.filter(isBR); // só português do Brasil
    if (!voices.length) voices = all.filter(function (v) { return /^pt/i.test(v.lang); }); // fallback raro
    if (!voices.length) { sel.style.display = "none"; return; }
    voices.sort(function (a, b) { return score(b) - score(a); });
    sel.style.display = "";
    sel.innerHTML = voices.map(function (v) {
      return '<option value="' + v.name.replace(/"/g, "&quot;") + '"' +
        (state.voice && v.name === state.voice.name ? " selected" : "") + ">" + vlabel(v) + "</option>";
    }).join("");
  }
  function setBtns() {
    if (!state.ui) return;
    state.ui.querySelector(".gp-n-play").textContent = state.playing ? (state.reading ? "📖" : "⏸") : "▶";
    var nx = state.ui.querySelector(".gp-n-next");
    if (nx) {
      var capped = state.idx >= firstUnheard();
      nx.disabled = capped;
      nx.style.opacity = capped ? ".4" : "";
      nx.title = capped ? "Ouça o trecho atual até o fim para avançar" : "Próximo trecho";
    }
  }
  function updateLabel() {
    if (!state.ui) return;
    var lbl = state.ui.querySelector(".gp-n-label");
    if (!state.segments.length) { lbl.textContent = "🔊 narração indisponível"; return; }
    if (state.playing || state.paused) lbl.textContent = "Trecho " + (state.idx + 1) + " de " + state.segments.length + (state.reading ? " · 📖 leitura (sem voz)" : "");
    else if (state.idx > 0) lbl.textContent = "▶ Retomar do trecho " + (state.idx + 1) + " de " + state.segments.length;
    else lbl.textContent = "🔊 Ouvir a aula";
  }

  function injectCSS() {
    if (d.getElementById("gp-narration-css")) return;
    var s = d.createElement("style"); s.id = "gp-narration-css";
    s.textContent =
      ".gp-narration{position:fixed;left:18px;bottom:18px;z-index:50;display:flex;align-items:center;gap:.35rem;" +
      "background:var(--card-bg,#fff);border:1px solid var(--border,#dee2e6);border-radius:999px;padding:.4rem .6rem;" +
      "box-shadow:0 8px 24px rgba(16,60,87,.18);font-family:var(--font,'Segoe UI',sans-serif)}" +
      ".gp-n-btn{background:var(--primary,#1a5276);color:#fff;border:none;border-radius:50%;width:34px;height:34px;" +
      "font-size:.85rem;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}" +
      ".gp-n-btn:hover{background:var(--primary-light,#2980b9)}" +
      ".gp-n-play{background:var(--accent,#6fb3e8);color:#141022}.gp-n-play:hover{background:var(--accent-light,#a9d3f5)}" +
      ".gp-n-label{font-size:.82rem;color:var(--text,#2c3e50);font-weight:600;padding:0 .4rem;white-space:nowrap}" +
      ".gp-n-rate,.gp-n-voice{border:1px solid var(--border,#dee2e6);border-radius:8px;font-size:.78rem;padding:.2rem;color:var(--text,#2c3e50);background:var(--card-bg,#fff)}" +
      ".gp-n-voice{max-width:150px;text-overflow:ellipsis}" +
      ".gp-n-cap{display:none;position:fixed;left:18px;bottom:76px;z-index:49;max-width:560px;" +
      "background:var(--card-bg,#fff);border:1px solid var(--border,#dee2e6);border-left:3px solid var(--accent,#6fb3e8);" +
      "border-radius:12px;padding:.6rem .85rem;font-size:.92rem;line-height:1.5;color:var(--text,#2c3e50);" +
      "box-shadow:0 10px 26px rgba(0,0,0,.35)}" +
      ".gp-n-cap b{color:var(--accent-light,#a9d3f5)}" +
      /* Realce do trecho narrado: a maior superfície de cor do pack, um por
         parágrafo em cada aula. Estava em prata FIXO, o acento da disciplina de
         origem, escrito em decimal (rgba 194,202,214), que é por que a busca por
         #c2cad6 nunca o achou. Agora segue --accent/--accent-soft, como o resto
         deste arquivo (spec 4.3 nomeia os fallbacks inline do narration.js).
         O contorno opaco não é enfeite: em prata a .5 ele media 1,27:1 sobre o
         branco do tema de alto contraste, ou seja, sumia justo para quem escolhe
         esse tema; agora mede 7,49:1 lá e 8,17:1 no tema padrão. */
      ".gp-narrate-active{background:linear-gradient(90deg,var(--accent-soft,rgba(111,179,232,.14)),transparent);" +
      "outline:2px solid var(--accent,#6fb3e8);outline-offset:4px;border-radius:6px;transition:all .2s}" +
      /* Celular (o alvo principal do pack): o rótulo "Trecho N de M" e a legenda
         VOLTAM. Sem o rótulo o aluno não sabe onde está nos ~25 trechos e não vê
         o aviso "ouça na ordem" do flashNoSkip(). A barra ganha quebra de linha e
         um teto de largura para não empurrar a página de lado (o pack não pode
         rolar na horizontal); velocidade e escolha de voz continuam fora, que são
         ajuste fino e não cabem no dedo. As regras da legenda levam "body" na
         frente porque o blueprint.css já fixa o bottom dela por "body .gp-n-cap"
         e este <style> precisa vencer por especificidade, não por ordem. */
      "@media(max-width:560px){" +
        ".gp-narration{flex-wrap:wrap;max-width:calc(100vw - 36px);row-gap:.2rem}" +
        ".gp-n-label{font-size:.75rem;padding:0 .2rem}" +
        ".gp-n-rate,.gp-n-voice{display:none}" +
        "body .gp-n-cap{max-width:calc(100vw - 36px);font-size:.86rem;" +
          "bottom:calc(112px + env(safe-area-inset-bottom, 0px))}" +
      "}";
    d.head.appendChild(s);
  }

  // troca de aba/saída: para a fala (evita voz "presa")
  w.addEventListener("beforeunload", function () { try { synth.cancel(); } catch (e) {} });
  // aba oculta: pausa a narração (não credita o áudio ouvido em 2º plano).
  // O sistema solta o wake lock sozinho quando a aba some, então ao voltar
  // visível, se ainda estamos tocando, o lock é pedido de novo.
  d.addEventListener("visibilitychange", function () {
    if (d.hidden) { if (state.playing && !state.paused) pause(); return; }
    if (state.playing && !state.paused) wakeAcquire();
  });

  var GPNarration = {
    init: function (opts) {
      if (!supported) { return this; } // sem <audio> e sem TTS: player não renderiza
      collect(opts);
      state.rolar = !(opts && opts.rolar === false);
      /* áudio de estúdio: aulas/audio/aulaNN/001.mp3..., gerado por gerar_audios.py */
      var am = (location.pathname || "").match(/aula(\d{1,2})/i);
      state.audioDir = (opts && opts.audioDir) || (am ? "audio/aula" + ("0" + am[1]).slice(-2) + "/" : null);
      /* retomar de onde parou (a página foi fechada no meio da narração) */
      state.resumeKey = am ? "pb_audio_idx_a" + (+am[1]) : null;
      if (state.resumeKey) {
        var ri = 0; try { ri = +localStorage.getItem(state.resumeKey) || 0; } catch (e) {}
        if (ri > 0 && ri < state.segments.length) state.idx = ri;
      }
      /* trava de conclusão: trechos já ouvidos (sem pular) */
      state.aulaN = am ? +am[1] : null;
      state.heardKey = state.aulaN ? "pb_audio_heard_a" + state.aulaN : null;
      state.doneKey = state.aulaN ? "pb_audio_done_a" + state.aulaN : null;
      loadHeard();
      if (state.heardKey) state.idx = Math.min(state.idx, firstUnheard()); // não retoma num trecho pulado
      pickVoice();
      if (synth.onvoiceschanged !== undefined) {
        synth.onvoiceschanged = function () { pickVoice(); buildVoiceSelect(); };
      }
      if (!state.ui) buildUI();
      if (d.body.hasAttribute("data-narracao-pendente")) {
        state.ui.querySelectorAll("button, select").forEach(function (el) { el.disabled = true; });
        state.ui.querySelector(".gp-n-label").textContent = "Narração em preparação";
        return this;
      }
      updateLabel();
      return this;
    },
    play: play, pause: pause, stop: stop,
    irPara: function (i) { go(i - state.idx); },
    atual: function () { return state.idx; },
    primeiroNaoOuvido: function () {
      return (!state.ui || d.body.hasAttribute("data-narracao-pendente")) ? Infinity : firstUnheard();
    },
    // adaptador p/ slides Reveal: fala um texto avulso sob demanda
    speakText: function (text) {
      synth.cancel();
      if (!text || !hasTTS) return;
      var u = new SpeechSynthesisUtterance(normalize(text));
      u.lang = (state.voice && state.voice.lang) || "pt-BR";
      if (state.voice) u.voice = state.voice;
      u.rate = state.rate;
      synth.speak(u);
    },
    cancel: function () { synth.cancel(); },
    _state: state
  };
  w.GPNarration = GPNarration;
})(window, document);
