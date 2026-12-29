/* ============================================================
   aluno.js — identidade do aluno, marca d'água, sequência e comprovante.
   Carregado em TODAS as páginas do pack (depois de common.js, quando houver).
   - Identidade: nome completo + matrícula (o GP tem um conjunto único de
     questionários no Forms, então NÃO há escolha de turma), com tela de
     confirmação. Trocar nome/matrícula ZERA o progresso (anti-compartilhamento).
   - Marca d'água: leve em todas as páginas (opacity .06 nos 3 temas, tom do
     fundo apenas mais claro/escuro); forte só no comprovante.
   - Sequência: aula N só abre após a N-1 concluída E o episódio N-1 do jogo
     UAI-FI concluído (a 01 é livre; o episódio 00, o piloto, não tranca nada).
   - Helpers do comprovante (allDone, epsFaltando, code) usados pelo hub e por
     comprovante.html: dois certificados, o das 14 aulas e o dos 14 episódios.
   Z-index: modal 10001 (abaixo do splash 10010 do index; acima do lock 10000);
   marca d'água 9998 (pointer-events none).
   Limite honesto: tudo roda no navegador (localStorage é editável) — a trava
   eleva o custo de burlar e declara honestidade; não é prova criptográfica.
   100% offline. Estado em localStorage.
   ============================================================ */
(function (w, d) {
  "use strict";

  var AKEY = "gp_aluno_v1";

  function esc(s) { return (s == null ? "" : String(s)).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function norm(s) { return (s == null ? "" : String(s)).trim().toLowerCase().replace(/\s+/g, " "); }

  function loadAluno() { try { return JSON.parse(localStorage.getItem(AKEY)) || null; } catch (e) { return null; } }
  function saveAluno(o) { try { localStorage.setItem(AKEY, JSON.stringify(o)); } catch (e) {} }

  /* zera todo o progresso (anti-compartilhamento).
     Remove: gp_progresso_v2, gp_autoteste_v1, gp_audio_heard_a*, gp_audio_done_a*,
     gp_audio_idx_a*, gp_simulado_v1, gp_scroll_a*, gp_lastsec_v1, gp_comprovante_v1,
     gp_pitch_v1 e gp_projeto_v1 (formato antigo), gp_projeto_v2 (o caderno do plano), gp_colegas_v1, gp_rubrica_v1, gp_previsoes_v1 (as respostas às previsões das aulas em telas) e gp_jogo_v1 (o save do jogo: desde 20/12/2026 os
     episódios contam no certificado do jogo, então o aluno seguinte não herda os do anterior).
     Mantém preferências: gp_voz_v1, gp_tema_v4, gp_hubtab_v1, gp_splash_v1. */
  function clearProgress() {
    var rm = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k) continue;
        if (k === "gp_progresso_v2" || k === "gp_autoteste_v1" || k === "gp_simulado_v1" ||
            k === "gp_lastsec_v1" || k === "gp_comprovante_v1" || k === "gp_pitch_v1" ||
            k === "gp_projeto_v1" || k === "gp_projeto_v2" || k === "gp_colegas_v1" || k === "gp_rubrica_v1" || k === "gp_jogo_v1" || k === "gp_previsoes_v1" || /^gp_audio_(heard|done|idx)_a/.test(k) ||
            /^gp_scroll_a/.test(k)) rm.push(k);
      }
      rm.forEach(function (k) { localStorage.removeItem(k); });
    } catch (e) {}
  }

  /* ---------- progresso (lê direto, sem depender da ordem de carga) ---------- */
  function progMap() { try { return JSON.parse(localStorage.getItem("gp_progresso_v2")) || {}; } catch (e) { return {}; } }
  function progDone(n) { return !!progMap()[n]; }
  function simBest() { try { return (JSON.parse(localStorage.getItem("gp_simulado_v1")) || {}).best || 0; } catch (e) { return 0; } }
  function aulasDone() { var m = progMap(), c = 0; for (var i = 1; i <= 14; i++) if (m[i]) c++; return c; }

  /* ---------- episódios do UAI-FI (gp_jogo_v1.concluidos) ----------
     Desde 20/12/2026 o jogo faz parte da disciplina, no modelo de Integridade
     Estrutural: a aula N+1 exige a aula N e o episódio N (N de 01 a 13), o
     episódio N exige a aula N (quem trava isso é o temporada.js do jogo), e o
     certificado do jogo exige os episódios 01 a 14. O piloto (ep00) é livre e não
     tranca nada. O jogo grava a lista em gp_jogo_v1.concluidos, com ids
     "ep00".."ep14"; aqui ela só é LIDA. */
  var EP_ULTIMO = 14;
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function epsExigidos() {
    var l = [];
    for (var i = 1; i <= EP_ULTIMO; i++) l.push("ep" + pad2(i));
    return l;
  }
  function epsConcluidos() {
    try { var c = (JSON.parse(localStorage.getItem("gp_jogo_v1")) || {}).concluidos; return Array.isArray(c) ? c : []; }
    catch (e) { return []; }
  }
  function epDone(n) { return epsConcluidos().indexOf("ep" + pad2(n)) >= 0; }
  function epsFaltando() {
    var feitos = epsConcluidos();
    return epsExigidos().filter(function (id) { return feitos.indexOf(id) < 0; });
  }
  /* dois certificados independentes, 25 pontos cada; o simulado é treino e não entra em nenhum */
  function certAulas() { return aulasDone() === 14; }
  function certJogo() { return epsFaltando().length === 0; }
  function allDone() { return certAulas() && certJogo(); }

  /* o que falta para abrir a aula n: null (livre), {tipo:"aula", n} ou {tipo:"episodio", n}.
     Quem já concluiu a aula n segue livre (progresso antigo não volta a trancar). */
  function faltaPara(n) {
    n = +n;
    if (!(n > 1) || progDone(n)) return null;
    var prev = n - 1;
    if (!progDone(prev)) return { tipo: "aula", n: prev };
    if (!epDone(prev)) return { tipo: "episodio", n: prev };
    return null;
  }

  /* ---------- código de verificação (djb2 de nome+matrícula) ---------- */
  function djb2(str) { var h = 5381; for (var i = 0; i < str.length; i++) { h = ((h << 5) + h) + str.charCodeAt(i); } return h >>> 0; }
  function code(tipo) {                       // tipo "aulas" ou "jogo": cada certificado tem o seu código
    var a = loadAluno(); if (!a) return "";
    var s = djb2(norm(a.nome) + "|" + norm(a.matricula) + (tipo ? "|" + tipo : "")).toString(36).toUpperCase();
    s = (s + "00000000").slice(0, 9);
    return s.slice(0, 3) + "-" + s.slice(3, 6) + "-" + s.slice(6, 9);
  }

  /* ---------- detecção de página ---------- */
  var PATH = (location.pathname || "");
  var AM = PATH.match(/aula(\d{1,2})\.html/i);
  var IS_AULA = !!AM;
  var AULA_N = AM ? +AM[1] : null;
  var IS_SIM = /simulado\.html/i.test(PATH);
  var IS_COMP = /comprovante\.html/i.test(PATH);
  var IS_HUB = /(^|\/)index\.html$/i.test(PATH) || /\/$/.test(PATH) || PATH === "" || /\/Gest[^/]*$/i.test(PATH);
  var GATED = IS_AULA || IS_SIM || IS_COMP || IS_HUB; // exigem identidade

  /* ---------- CSS (tokens do tema — funciona nos 3 temas do GP) ---------- */
  function injectCSS() {
    if (d.getElementById("gp-aluno-css")) return;
    var s = d.createElement("style"); s.id = "gp-aluno-css";
    s.textContent =
      ".gp-wm{position:fixed;inset:0;z-index:9998;pointer-events:none;overflow:hidden;display:flex;flex-wrap:wrap;" +
      "align-content:center;justify-content:center;transform:rotate(-26deg) scale(1.45);transform-origin:center;opacity:.06}" +
      /* tom do fundo, apenas mais claro/escuro: --text-light acompanha o tema (opacity .06 nos 3 temas) */
      ".gp-wm span{color:var(--text-light,#bdb5a6);font-weight:600;font-size:18px;white-space:nowrap;padding:14px 30px;" +
      "letter-spacing:1px;font-family:var(--font,'Segoe UI',system-ui,sans-serif)}" +
      ".gp-wm-strong{opacity:.16}.gp-wm-strong span{color:var(--accent,#c98f4f);font-weight:800;font-size:21px}" +
      ".gp-id-bar{display:flex;align-items:center;gap:.6em;flex-wrap:wrap;background:var(--card-bg,#1c1916);" +
      "border:1px solid var(--border,#332d24);border-left:3px solid var(--accent,#c98f4f);border-radius:10px;" +
      "padding:.5em .85em;margin:0 0 1.1em;font-size:13.5px;color:var(--text-light,#bdb5a6);" +
      "font-family:var(--font,'Segoe UI',system-ui,sans-serif);position:relative;z-index:2}" +
      ".gp-id-bar .who{color:var(--text,#ede9e1);font-weight:700}" +
      ".gp-id-bar a.troca{margin-left:auto;color:var(--accent,#c98f4f);cursor:pointer;font-weight:700;text-decoration:none}" +
      ".gp-id-bar a.troca:hover{text-decoration:underline}" +
      ".gp-modal{position:fixed;inset:0;z-index:10001;background:rgba(10,9,8,.86);display:flex;align-items:center;" +
      "justify-content:center;padding:18px;font-family:var(--font,'Segoe UI',system-ui,sans-serif)}" +
      ".gp-modal-card{background:var(--card-bg,#1c1916);border:1px solid var(--border,#332d24);border-radius:16px;" +
      "max-width:470px;width:100%;padding:24px 22px;color:var(--text,#ede9e1);box-shadow:0 24px 70px rgba(0,0,0,.55);" +
      "max-height:92vh;overflow:auto}" +
      ".gp-modal-card h2{color:var(--accent-light,#e8b87b);margin:.1em 0 .2em;font-size:20px}" +
      ".gp-modal-card p.sub{color:var(--text-light,#bdb5a6);font-size:13.5px;margin:.2em 0 1.1em;line-height:1.5}" +
      ".gp-field{margin:.75em 0}" +
      ".gp-field label{display:block;font-size:12.5px;color:var(--text-light,#bdb5a6);margin-bottom:.3em;font-weight:600}" +
      ".gp-field input{width:100%;box-sizing:border-box;padding:.62em .7em;border-radius:9px;border:1px solid var(--border,#332d24);" +
      "background:var(--bg,#121110);color:var(--text,#ede9e1);font-size:15px}" +
      ".gp-field input:focus{outline:none;border-color:var(--accent,#c98f4f)}" +
      ".gp-actions{display:flex;gap:.5em;margin-top:1.2em}" +
      ".gp-btn{flex:1;padding:.72em;border-radius:10px;border:none;font-weight:800;font-size:15px;cursor:pointer}" +
      ".gp-btn-primary{background:var(--accent,#c98f4f);color:#0f1216}.gp-btn-primary:hover{background:var(--accent-light,#e8b87b)}" +
      "[data-gp-tema='contraste-claro'] .gp-btn-primary{color:#ffffff}" +
      ".gp-btn-ghost{background:transparent;border:1px solid var(--border,#332d24);color:var(--text,#ede9e1)}" +
      ".gp-warn{background:var(--accent-soft,rgba(201,143,79,.14));color:var(--text,#ede9e1);border-left:3px solid var(--accent,#c98f4f);" +
      "border-radius:10px;padding:.75em .85em;font-size:13px;margin:.2em 0 .2em;line-height:1.5}" +
      ".gp-warn b{color:var(--ink,#faf8f4)}" +
      ".gp-cdata{background:var(--bg-alt,#181614);border:1px solid var(--border,#332d24);border-radius:10px;" +
      "padding:.7em .9em;margin:.7em 0;font-size:14.5px;line-height:1.95}" +
      ".gp-cdata b{color:var(--ink,#faf8f4)}" +
      ".gp-err{color:var(--danger,#ef6b5e);font-size:12.5px;margin-top:.5em;min-height:1em}" +
      /* overlay de bloqueio: scrim escuro fixo em todos os temas → cores fixas claro-sobre-escuro */
      "@media (max-height:520px){.gp-modal{padding:8px}.gp-modal-card{padding:12px 18px;max-height:97vh;max-width:620px}.gp-modal-card p.sub{margin:0 0 .4em;font-size:12.5px}.gp-field{margin:.35em 0}}" +
      ".gp-lock{position:fixed;inset:0;z-index:10000;background:rgba(10,9,8,.94);display:flex;align-items:center;" +
      "justify-content:center;padding:20px;text-align:center;font-family:var(--font,'Segoe UI',system-ui,sans-serif)}" +
      ".gp-lock .box{max-width:430px;color:#ede9e1}.gp-lock h2{color:#e8b87b;margin:.2em 0}" +
      ".gp-lock p{color:#bdb5a6;line-height:1.6}" +
      ".gp-lock a{display:inline-block;margin-top:1em;background:#c98f4f;color:#1a1208;font-weight:800;" +
      "padding:.6em 1.1em;border-radius:10px;text-decoration:none}";
    d.head.appendChild(s);
  }

  /* ---------- marca d'água ---------- */
  function mountWatermark(strong) {
    var a = loadAluno(); if (!a) return;
    var old = d.getElementById("gp-wm"); if (old) old.parentNode.removeChild(old);
    var wm = d.createElement("div"); wm.id = "gp-wm"; wm.setAttribute("aria-hidden", "true");
    wm.className = "gp-wm" + (strong ? " gp-wm-strong" : "");
    var t = a.nome + " · " + a.matricula;
    var n = strong ? 120 : 150, html = "";
    for (var i = 0; i < n; i++) html += "<span>" + esc(t) + "</span>";
    wm.innerHTML = html;
    d.body.appendChild(wm);
  }

  /* ---------- modal de identidade ---------- */
  function openModal(mode) {
    var prev = loadAluno() || {};
    var ov = d.createElement("div"); ov.className = "gp-modal";
    var firstTime = mode !== "edit";
    ov.innerHTML =
      '<div class="gp-modal-card" role="dialog" aria-modal="true" aria-labelledby="gp-mtitle">' +
      '<div class="gp-step1">' +
        '<h2 id="gp-mtitle">' + (firstTime ? "Identifique-se para começar" : "Trocar identificação") + '</h2>' +
        '<p class="sub">Seus dados aparecem como marca-d\'água e nos certificados. ' +
        'Use seu <b>nome completo</b> e a <b>matrícula</b> exatamente como na UFU.</p>' +
        '<div class="gp-field"><label for="gp-nome">Nome completo</label><input id="gp-nome" type="text" autocomplete="name" value="' + esc(prev.nome || "") + '"></div>' +
        '<div class="gp-field"><label for="gp-mat">Matrícula</label><input id="gp-mat" type="text" autocomplete="off" value="' + esc(prev.matricula || "") + '"></div>' +
        '<div class="gp-err" id="gp-err" aria-live="assertive"></div>' +
        '<div class="gp-actions">' +
          (firstTime ? "" : '<button type="button" class="gp-btn gp-btn-ghost" id="gp-cancel">Cancelar</button>') +
          '<button type="button" class="gp-btn gp-btn-primary" id="gp-next">Continuar</button>' +
        '</div>' +
      '</div>' +
      '<div class="gp-step2" style="display:none">' +
        '<h2 id="gp-mtitle2" tabindex="-1">Confira seus dados</h2>' +
        '<div class="gp-cdata" id="gp-resumo"></div>' +
        '<div class="gp-warn">⚠️ <b>Confira com atenção.</b> Dados errados (nome ou matrícula) ' +
        'podem causar <b>perda de pontuação</b> — os certificados e os questionários do Forms são vinculados a eles. ' +
        'Trocar o nome ou a matrícula depois <b>zera todo o seu progresso</b>.</div>' +
        '<div class="gp-actions">' +
          '<button type="button" class="gp-btn gp-btn-ghost" id="gp-back">Corrigir</button>' +
          '<button type="button" class="gp-btn gp-btn-primary" id="gp-confirm">Confirmar e começar</button>' +
        '</div>' +
      '</div>' +
      '</div>';
    d.body.appendChild(ov);

    var step1 = ov.querySelector(".gp-step1"), step2 = ov.querySelector(".gp-step2");
    var inNome = ov.querySelector("#gp-nome"), inMat = ov.querySelector("#gp-mat");
    var errEl = ov.querySelector("#gp-err");
    /* leitor de tela: foco preso no diálogo (Tab circula; Esc cancela quando há cancelar) */
    ov.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        var c = ov.querySelector("#gp-cancel");
        if (c) { e.preventDefault(); c.click(); }
        return;
      }
      if (e.key !== "Tab") return;
      var foc = ov.querySelectorAll("button, input");
      var vis = [];
      for (var i = 0; i < foc.length; i++) {
        if (foc[i].offsetParent !== null && !foc[i].disabled) vis.push(foc[i]);
      }
      if (!vis.length) return;
      var first = vis[0], last = vis[vis.length - 1];
      if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!ov.contains(d.activeElement)) { e.preventDefault(); first.focus(); }
    });
    function vals() { return { nome: inNome.value.trim(), matricula: inMat.value.trim() }; }
    function validate() {
      var v = vals();
      if (v.nome.length < 5 || v.nome.indexOf(" ") < 0) return "Digite seu nome completo.";
      if (v.matricula.length < 3) return "Digite sua matrícula.";
      return "";
    }
    ov.querySelector("#gp-next").addEventListener("click", function () {
      var e = validate(); if (e) { errEl.textContent = e; return; }
      var v = vals();
      ov.querySelector("#gp-resumo").innerHTML =
        "Nome: <b>" + esc(v.nome) + "</b><br>Matrícula: <b>" + esc(v.matricula) + "</b>";
      step1.style.display = "none"; step2.style.display = "";
      ov.querySelector(".gp-modal-card").setAttribute("aria-labelledby", "gp-mtitle2");
      try { ov.querySelector("#gp-mtitle2").focus(); } catch (err) {}
    });
    ov.querySelector("#gp-back").addEventListener("click", function () {
      step2.style.display = "none"; step1.style.display = "";
      ov.querySelector(".gp-modal-card").setAttribute("aria-labelledby", "gp-mtitle");
      try { inNome.focus(); } catch (err) {}
    });
    var cancel = ov.querySelector("#gp-cancel");
    if (cancel) cancel.addEventListener("click", function () { ov.parentNode.removeChild(ov); });
    ov.querySelector("#gp-confirm").addEventListener("click", function () {
      var v = vals();
      var was = loadAluno();
      var changed = was && (norm(was.nome) !== norm(v.nome) || norm(was.matricula) !== norm(v.matricula));
      if (changed && !w.confirm("Mudar o nome/matrícula vai ZERAR todo o seu progresso (aulas, autotestes, simulado, projeto e episódios do jogo). Continuar?")) return;
      if (changed) clearProgress();
      v.ts = (was && was.ts && !changed) ? was.ts : Date.now();
      saveAluno(v);
      location.reload();
    });
    inNome.focus();
  }

  /* ---------- barra de identidade (hub e aulas) ---------- */
  function mountIdBar() {
    var a = loadAluno(); if (!a) return;
    var bar = d.createElement("div"); bar.className = "gp-id-bar";
    bar.innerHTML = '👤 <span class="who">' + esc(a.nome) + '</span> · ' + esc(a.matricula) +
      '<a class="troca" title="Trocar aluno (zera o progresso)">Trocar</a>';
    bar.querySelector(".troca").addEventListener("click", function () { openModal("edit"); });
    if (IS_HUB) {
      /* depois do card de progresso, para não brigar com o topo do hub */
      var pw = d.querySelector(".progress-wrap");
      if (pw && pw.parentNode) { pw.parentNode.insertBefore(bar, pw.nextSibling); return; }
    }
    var host = null;
    if (IS_AULA) host = d.querySelector(".layout .content") || d.querySelector(".content");
    else host = d.querySelector(".wrap");
    if (host) host.insertBefore(bar, host.firstChild);
  }

  /* ---------- sequência: aula N exige a N-1 concluída e o episódio N-1 do jogo ----------
     O scrim cobre a página, mas cobrir não bastava: Tab levava o foco ao
     autoteste e ao botão "Concluir aula" atrás dele, e os atalhos K/←/→ do
     player (common.js) seguiam ativos, então dava para concluir uma aula
     bloqueada sem tirar a mão do teclado. Agora o resto da página fica inerte
     (inert + aria-hidden, onde o navegador suporta), o foco é preso no scrim e
     toda tecla que não seja de navegação morre na captura. */
  function sequenceGuard() {
    if (!IS_AULA || AULA_N <= 1) return;
    var f = faltaPara(AULA_N);
    if (!f) return;
    var nn = pad2(f.n), corpo;
    if (f.tipo === "aula") {
      corpo = '<p>As aulas são liberadas em sequência. Conclua a <b>Aula ' + nn + '</b> para abrir esta.</p>' +
        '<a href="aula' + nn + '.html">Ir para a Aula ' + nn + '</a> ';
    } else {
      corpo = '<p>A Aula ' + nn + ' está concluída. Agora é a vez do <b>episódio ' + nn + ' do UAI-FI</b>: ' +
        'você leva a conta da aula para a fábrica do jogo, e esta aula abre quando o episódio terminar.</p>' +
        '<a href="../jogo.html">Ir para o episódio ' + nn + '</a> ';
    }
    var lk = d.createElement("div"); lk.className = "gp-lock";
    lk.setAttribute("role", "dialog"); lk.setAttribute("aria-modal", "true");
    lk.setAttribute("aria-labelledby", "gp-lock-t");
    lk.innerHTML = '<div class="box"><h2 id="gp-lock-t">🔒 Aula bloqueada</h2>' +
      corpo +
      '<a href="../index.html" style="background:transparent;border:1px solid #4a4136;color:#ede9e1">Voltar ao hub</a></div>';
    var kids = d.body.children;
    for (var i = 0; i < kids.length; i++) {
      kids[i].setAttribute("inert", ""); kids[i].setAttribute("aria-hidden", "true");
    }
    d.body.appendChild(lk);
    d.addEventListener("keydown", function (e) {
      if (e.key === "Tab" || e.key === "Enter" || e.key === "Shift") return;
      e.stopImmediatePropagation();
    }, true);
    d.addEventListener("focusin", function (e) {
      if (!lk.contains(e.target)) { try { lk.querySelector("a").focus(); } catch (err) {} }
    }, true);
    function foca() { try { if (!lk.contains(d.activeElement)) { lk.querySelector("a").focus(); } } catch (e) {} }
    foca();
    /* ao fim da carga, o navegador vai ao #tela do endereço e tira o foco daqui: devolve */
    if (d.readyState !== "complete") { window.addEventListener("load", function () { setTimeout(foca, 60); }); }
    setTimeout(foca, 400);
  }

  /* ---------- init ---------- */
  function init() {
    injectCSS();
    var a = loadAluno();
    if (!a && GATED) { openModal("new"); return; } // sem identidade: pede e recarrega
    var strong = (d.body.getAttribute("data-gp-wm") === "strong");
    mountWatermark(strong);
    if (IS_AULA || IS_HUB) mountIdBar();
    if (IS_AULA) sequenceGuard();
    try { d.dispatchEvent(new CustomEvent("gp-aluno-set", { detail: loadAluno() })); } catch (e) {}
  }

  if (d.readyState !== "loading") init();
  else d.addEventListener("DOMContentLoaded", init);

  /* ---------- API pública ---------- */
  w.GPAluno = {
    get: loadAluno,
    code: code,
    allDone: allDone,
    certAulas: certAulas,
    certJogo: certJogo,
    aulasDone: aulasDone,
    /* corrente de liberação com o jogo: o hub e o comprovante leem daqui */
    faltaPara: faltaPara,
    epDone: epDone,
    epsExigidos: epsExigidos,
    epsFaltando: epsFaltando,
    simBest: simBest,
    openModal: openModal,
    clearProgress: clearProgress
  };
})(window, document);
