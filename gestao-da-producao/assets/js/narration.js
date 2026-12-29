/* ============================================================
   GPNarration — narração "fala de IA" via Web Speech API
   100% offline (usa as vozes do próprio SO/navegador), pt-BR.
   Uso:
     GPNarration.init();                       // auto-coleta [data-narrate]
     GPNarration.init({ segments: [...] });    // ou segmentos explícitos
   Cada elemento com data-narrate é lido na ordem do documento.
   O texto falado = atributo data-narrate (se preenchido) ou textContent.
   Gancho do motor de telas (porte do pack de IE, 20/12/2026): evento cancelável
   "gp-narracao-trecho" {idx, el, origem: "tocar"|"navegar"}, init({rolar:false}),
   irPara(), atual() e primeiroNaoOuvido(). Só acrescenta: a ordem, a trava, o
   "ouvido" e o tratamento do AbortError continuam os de antes.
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
    reading: false,   // modo "leitura cronometrada" (sem TTS e sem MP3)
    voice: null,
    rate: 1.0,
    ui: null,
    bad: {},          // vozes que falharam nesta sessão (ex.: SAPI no Chrome)
    fails: 0,
    run: 0,           // token de execução: invalida cadeias antigas de fala
    audio: null,      // player de áudio de estúdio (MP3 pré-gerado), se existir
    audioDir: null,   // ex.: "audio/aula01/" (deduzido da URL da página)
    noAudio: {},      // trechos sem arquivo de áudio (caem no TTS)
    resumeKey: null,  // localStorage: último trecho ouvido (retomar de onde parou)
    aulaN: null,      // número da aula (p/ trava de conclusão)
    heard: null,      // {idx:true} trechos ouvidos até o fim (sem pular)
    heardKey: null,   // localStorage: gp_audio_heard_aN
    doneKey: null,    // localStorage: gp_audio_done_aN ("1" quando ouviu tudo)
    rolar: true       // false: a página (motor de telas) cuida de mostrar o trecho
  };

  /* ---------- gancho do motor de telas ----------
     Antes de tocar ou de navegar para um trecho, avisa a página; se ela cancelar
     (previsão sem resposta), a narração fica segura no lugar, sem creditar nada. */
  function avisarTrecho(i, origem) {
    var seg = state.segments[i], ev;
    try {
      ev = new CustomEvent("gp-narracao-trecho", { cancelable: true,
        detail: { idx: i, el: seg ? seg.el : null, origem: origem } });
    } catch (e) { return true; }
    return d.dispatchEvent(ev);
  }
  function segurar() {
    haltAudio(); synth.cancel();
    state.playing = false; state.paused = false; state.reading = false;
    captionHide(); setBtns(); updateLabel();
  }

  /* ---------- trava de conclusão: só conta o trecho ouvido até o fim ----------
     Um trecho entra em state.heard quando termina naturalmente (onended do
     áudio de estúdio, fim do TTS ou fim da leitura cronometrada do ttsLess).
     firstUnheard() é o teto para avançar: o botão "próximo" não passa do
     primeiro trecho ainda não ouvido (impede pular a aula). */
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
  /* Idempotente: grava gp_audio_done_aN sempre que TODOS os trechos constam como
     ouvidos e a flag ainda não existe. Antes a flag só nascia no instante em que
     o último trecho entrava em heard; se aquele setItem falhasse, ou se a aula
     perdesse trechos numa atualização, o aluno ficava com tudo ouvido e a aula
     impossível de concluir. Roda no init e a cada trecho terminado. */
  function checkDone() {
    if (!state.doneKey || !state.heard || !state.segments.length) return;
    for (var k = 0; k < state.segments.length; k++) if (!state.heard[k]) return;
    var ja = false; try { ja = localStorage.getItem(state.doneKey) === "1"; } catch (e) {}
    if (ja) return;
    try { localStorage.setItem(state.doneKey, "1"); } catch (e) {}
    try { d.dispatchEvent(new CustomEvent("gp-audio-final", { detail: { aula: state.aulaN } })); } catch (e) {}
  }
  function recordHeard(i) {
    if (!state.heard) state.heard = {};
    if (!state.heard[i]) { state.heard[i] = true; saveHeard(); }
    checkDone();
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
      .replace(/S&OP/g, "S e O P")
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
     Mostra a frase atual num balão acima do player; o evento onboundary
     destaca a palavra sendo falada. Vozes remotas (ex.: Google) podem não
     emitir boundary: nesse caso a legenda fica estática, ainda útil. */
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
    highlight(state.idx);
    updateLabel();
    if (state.resumeKey) { try { localStorage.setItem(state.resumeKey, state.idx); } catch (e) {} }
    /* prioridade: áudio de estúdio pré-gerado; fallback: TTS do navegador */
    if (state.audioDir && !state.noAudio[state.idx]) { playAudioSeg(); return; }
    speakTTS();
  }

  /* toca aulas/audio/aulaNN/001.mp3...; se o arquivo não existir, marca o
     trecho e cai no TTS (cada trecho decide sozinho, o pack funciona misto) */
  function playAudioSeg() {
    var i = state.idx;
    var run = ++state.run; // invalida cadeias TTS antigas
    state.reading = false;
    var a = state.audio || (state.audio = new Audio());
    haltAudio();
    captionHide(); // o destaque do próprio elemento já mostra o texto
    /* Só marca "sem MP3" quando o arquivo falhou de verdade (onerror do <audio>
       ou play() rejeitado por falta de suporte). O play() também rejeita com
       AbortError quando o PRÓPRIO pack o interrompe (pausa, ⏮/⏭, ⏹ ou troca de
       src antes de o MP3 começar): marcar aí mandava um trecho que existe para o
       TTS e, no WebView sem voz, para a leitura cronometrada, que credita o
       trecho em até 8 s sem áudio nenhum. */
    function fallback(e) {
      var nome = (e && e.name) || "";
      if (nome === "AbortError" || run !== state.run) return;
      if (nome === "NotAllowedError") { // autoplay barrado: fica pausado à espera do ▶
        state.playing = false; state.paused = true; setBtns(); updateLabel(); return;
      }
      if (state.noAudio[i]) return;
      state.noAudio[i] = true;
      if (state.playing && state.idx === i) speakTTS();
    }
    a.src = state.audioDir + ((state.segments[i].el && state.segments[i].el.dataset.audioArquivo) || pad3(i + 1) + ".mp3");
    a.playbackRate = state.rate;
    a.onended = function () {
      if (!state.playing || run !== state.run) return;
      recordHeard(i); // terminou naturalmente: credita o trecho
      state.idx++;
      if (state.idx < state.segments.length) w.setTimeout(function () { if (state.playing && run === state.run) speakCurrent(); }, 250);
      else stop();
      setBtns();
    };
    a.onerror = fallback;
    var pr = a.play();
    /* pausar logo depois do play aborta a promessa: não é falta de arquivo, e o trecho continua com a voz de estúdio */
    if (pr && pr.catch) pr.catch(function (e) { if (e && e.name === "AbortError") { return; } fallback(); });
  }

  /* sem TTS no dispositivo (e sem MP3 do trecho): mostra o trecho como leitura
     (legenda + destaque) e avança sozinho — falta de voz não trava o estudo */
  function ttsLess() {
    var run = ++state.run, i = state.idx;
    var seg = state.segments[i];
    state.reading = true; setBtns(); updateLabel();
    caption(seg.text, 0);
    var ms = Math.max(1500, Math.min(8000, seg.text.length * 35));
    w.setTimeout(function () {
      if (!(state.playing && run === state.run)) return;
      recordHeard(i); // fim da leitura cronometrada também credita o trecho
      state.idx++;
      if (state.idx < state.segments.length) speakCurrent();
      else stop();
      setBtns();
    }, ms);
  }

  function speakTTS() {
    if (!hasTTS) { ttsLess(); return; }
    state.reading = false;
    var run = ++state.run; // mata cadeias antigas (skip, troca de voz/velocidade)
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
        recordHeard(state.idx); // fim do TTS do trecho: credita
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

  function play() {
    if (d.body.hasAttribute("data-narracao-pendente")) return; /* aula nova antes dos MP3 (motor de telas) */
    if (!state.segments.length) return;
    if (state.paused) {
      state.paused = false; state.playing = true; setBtns();
      if (state.audio && state.audio.src && state.audio.currentTime > 0 && !state.audio.ended &&
          state.audioDir && !state.noAudio[state.idx]) { state.audio.play(); }
      else if (synth.paused) synth.resume(); else speakCurrent();
      return;
    }
    if (state.playing) return;
    synth.cancel();
    state.playing = true;
    state.fails = 0;
    speakCurrent();
    setBtns();
  }
  function pause() {
    if (state.playing && !state.paused) {
      if (state.audio) { try { state.audio.pause(); } catch (e) {} } // mantém handlers p/ retomar
      synth.pause();
      state.paused = true; state.playing = false; setBtns();
    }
  }
  function stop() {
    haltAudio();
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
    bar.setAttribute("aria-label", "Player de narração da aula");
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
      if (state.playing && (!state.audioDir || state.noAudio[state.idx])) { // só afeta trechos em TTS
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
    /* teto de "não pular": ⏭ fica esmaecido no primeiro trecho não ouvido
       (segue clicável para o aviso "ouça na ordem" aparecer no go()) */
    var nx = state.ui.querySelector(".gp-n-next");
    if (nx) {
      var capped = state.idx >= firstUnheard();
      nx.setAttribute("aria-disabled", capped ? "true" : "false");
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
      ".gp-n-play{background:var(--accent,#c98f4f);color:#11131a}.gp-n-play:hover{background:var(--accent-light,#e8b87b)}" +
      ".gp-n-label{font-size:.82rem;color:var(--text,#2c3e50);font-weight:600;padding:0 .4rem;white-space:nowrap}" +
      ".gp-n-rate,.gp-n-voice{border:1px solid var(--border,#dee2e6);border-radius:8px;font-size:.78rem;padding:.2rem;color:var(--text,#2c3e50);background:var(--card-bg,#fff)}" +
      ".gp-n-voice{max-width:150px;text-overflow:ellipsis}" +
      ".gp-n-cap{display:none;position:fixed;left:18px;bottom:76px;z-index:49;max-width:540px;" +
      "background:var(--card-bg,#fff);border:1px solid var(--border,#dee2e6);border-left:3px solid var(--accent,#c98f4f);" +
      "border-radius:12px;padding:.6rem .85rem;font-size:.92rem;line-height:1.5;color:var(--text,#2c3e50);" +
      "box-shadow:0 10px 26px rgba(0,0,0,.35)}" +
      ".gp-n-cap b{color:var(--accent-light,#e8b87b)}" +
      "@media(max-width:560px){.gp-n-cap{display:none !important}}" +
      ".gp-narrate-active{background:linear-gradient(90deg,rgba(201,143,79,.16),transparent);" +
      "outline:2px solid rgba(201,143,79,.5);outline-offset:4px;border-radius:6px;transition:all .2s}" +
      "@media(max-width:560px){.gp-n-label{display:none}.gp-n-rate{display:none}.gp-n-voice{display:none}}";
    d.head.appendChild(s);
  }

  // troca de aba/saída: para a fala (evita voz "presa")
  w.addEventListener("beforeunload", function () { try { synth.cancel(); } catch (e) {} });
  // aba oculta: pausa a narração (não credita o áudio ouvido em 2º plano)
  d.addEventListener("visibilitychange", function () { if (d.hidden && state.playing && !state.paused) pause(); });

  var GPNarration = {
    init: function (opts) {
      if (!supported) { return this; } // sem <audio> e sem TTS: player não renderiza
      collect(opts);
      state.rolar = !(opts && opts.rolar === false);
      /* áudio de estúdio: aulas/audio/aulaNN/001.mp3..., gerado por gerar_audios.py */
      var am = (location.pathname || "").match(/aula(\d{1,2})/i);
      state.audioDir = (opts && opts.audioDir) || (am ? "audio/aula" + ("0" + am[1]).slice(-2) + "/" : null);
      /* retomar de onde parou (a página foi fechada no meio da narração) */
      state.resumeKey = am ? "gp_audio_idx_a" + (+am[1]) : null;
      if (state.resumeKey) {
        var ri = 0; try { ri = +localStorage.getItem(state.resumeKey) || 0; } catch (e) {}
        if (ri > 0 && ri < state.segments.length) state.idx = ri;
      }
      /* trava de conclusão: trechos já ouvidos (sem pular) */
      state.aulaN = am ? +am[1] : null;
      state.heardKey = state.aulaN ? "gp_audio_heard_a" + state.aulaN : null;
      state.doneKey = state.aulaN ? "gp_audio_done_a" + state.aulaN : null;
      loadHeard();
      checkDone(); // tudo ouvido e sem a flag (setItem falhou, aula encolheu): grava agora
      if (state.heardKey) state.idx = Math.min(state.idx, firstUnheard()); // não retoma num trecho pulado
      pickVoice();
      if (synth.onvoiceschanged !== undefined) {
        synth.onvoiceschanged = function () { pickVoice(); buildVoiceSelect(); };
      }
      if (!state.ui) buildUI();
      /* aula em telas publicada antes dos MP3: player desligado e navegação livre (telas-aluno.js) */
      if (d.body.hasAttribute("data-narracao-pendente")) {
        state.ui.querySelectorAll("button, select").forEach(function (el) { el.disabled = true; });
        state.ui.querySelector(".gp-n-label").textContent = "Narração em preparação";
        return this;
      }
      updateLabel();
      return this;
    },
    play: play, pause: pause, stop: stop,
    /* motor de telas: ir a um trecho (respeita a trava), trecho atual e teto de avanço */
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
