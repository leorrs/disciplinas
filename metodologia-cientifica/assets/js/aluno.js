/* ============================================================
   aluno.js — identidade do aluno, marca d'água, sequência e comprovante.
   Carregado em TODAS as páginas do pack (depois de common.js).
   - Identidade: nome + matrícula + disciplina (grad/posgrad), com tela de
     confirmação. Trocar nome/matrícula ZERA o progresso (anti-compartilhamento).
   - Marca d'água: leve em todas as páginas; forte no comprovante.
   - Sequência: aula N só abre após a N-1 concluída E o capítulo N-1 do
     Chrono Método concluído (a 01 é livre; o prólogo também).
   - Helpers do comprovante (allDone, capsFaltando, code) usados pelo hub e por comprovante.html.
   - Backup: exportar/importar o bloco af_* (o hub monta a interface).
   100% offline. Estado em localStorage.
   ============================================================ */
(function (w, d) {
  "use strict";

  var AKEY = "mc_aluno_v1";
  var DISC = { grad: "Graduação", posgrad: "Pós-graduação" };

  function esc(s) { return (s == null ? "" : String(s)).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function norm(s) { return (s == null ? "" : String(s)).trim().toLowerCase().replace(/\s+/g, " "); }
  function discLabel(k) { return DISC[k] || k || ""; }

  function loadAluno() { try { return JSON.parse(localStorage.getItem(AKEY)) || null; } catch (e) { return null; } }
  function saveAluno(o) { try { localStorage.setItem(AKEY, JSON.stringify(o)); } catch (e) {} }

  /* zera todo o progresso (mantém só a preferência de voz) */
  /* zera todo o progresso do aluno anterior: TODA chave mc_* menos a identidade
     (reescrita pelo próprio fluxo) e a última tela do hub. A lista fechada
     antiga deixava passar o save do jogo (mc_jogo_v1), os flashcards, o
     construtor do pitch e o pré-teste para o aluno seguinte. Preferências do
     aparelho (gp_voz_v1, gp_tema_v3) não têm prefixo mc_ e ficam. */
  var MANTER = { "mc_aluno_v1": 1, "mc_hubtab_v1": 1, "mc_instalar_dispensado": 1 };
  function clearProgress() {
    var rm = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && /^mc_/.test(k) && !MANTER[k]) rm.push(k);
      }
      rm.forEach(function (k) { localStorage.removeItem(k); });
    } catch (e) {}
  }

  /* ---------- progresso (lê direto, sem depender da ordem de carga) ---------- */
  function progMap() { try { return JSON.parse(localStorage.getItem("mc_progresso_v1")) || {}; } catch (e) { return {}; } }
  function progDone(n) { return !!progMap()[n]; }
  function simBest() { try { return (JSON.parse(localStorage.getItem("mc_simulado_v1")) || {}).best || 0; } catch (e) { return 0; } }
  function aulasDone() { var m = progMap(), c = 0; for (var i = 1; i <= 14; i++) if (m[i]) c++; return c; }

  /* ---------- capítulos do Chrono Método (mc_jogo_v1.concluidos) ----------
     O jogo faz parte da disciplina (roteiro geral de 06/12/2026): a aula N+1 exige o capítulo N, e o certificado do jogo
     exige os capítulos. */
  /* a disciplina tem 12 capítulos: as aulas 13 e 14 não têm caso no jogo, e a 14 abre só com a 13 concluída */
  var ULTIMO_CAP = 12;
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function capsExigidos() {
    var l = [], ult = ULTIMO_CAP;
    for (var i = 1; i <= ult; i++) l.push("cap" + pad2(i));
    return l;
  }
  function capsConcluidos() {
    try { var c = (JSON.parse(localStorage.getItem("mc_jogo_v1")) || {}).concluidos; return Array.isArray(c) ? c : []; }
    catch (e) { return []; }
  }
  function capDone(n) { return capsConcluidos().indexOf("cap" + pad2(n)) >= 0; }
  function capsFaltando() {
    var feitos = capsConcluidos();
    return capsExigidos().filter(function (id) { return feitos.indexOf(id) < 0; });
  }
  /* dois certificados independentes, 25 pontos cada; o simulado é treino e não entra em nenhum */
  function certAulas() { return aulasDone() === 14; }
  function certJogo() { return capsFaltando().length === 0; }
  function allDone() { return certAulas() && certJogo(); }

  /* ---------- código de verificação (djb2) ---------- */
  function djb2(str) { var h = 5381; for (var i = 0; i < str.length; i++) { h = ((h << 5) + h) + str.charCodeAt(i); } return h >>> 0; }
  function code(tipo) {                       // tipo "aulas" ou "jogo": cada certificado tem o seu código
    var a = loadAluno(); if (!a) return "";
    var s = djb2(norm(a.nome) + "|" + norm(a.matricula) + "|" + (a.disciplina || "") + (tipo ? "|" + tipo : "")).toString(36).toUpperCase();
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
  var IS_HUB = /(^|\/)index\.html$/i.test(PATH) || /\/$/.test(PATH) || PATH === "" || /\/Metodologia[^/]*$/i.test(PATH);
  var GATED = IS_AULA || IS_SIM || IS_COMP || IS_HUB; // exigem identidade

  /* ---------- CSS ---------- */
  function injectCSS() {
    if (d.getElementById("mc-aluno-css")) return;
    var s = d.createElement("style"); s.id = "mc-aluno-css";
    s.textContent =
      ".mc-wm{position:fixed;inset:0;z-index:9998;pointer-events:none;overflow:hidden;display:flex;flex-wrap:wrap;" +
      "align-content:center;justify-content:center;transform:rotate(-26deg) scale(1.45);transform-origin:center;opacity:.06}" +
      /* tom do fundo, apenas mais claro: cinza-azulado suave, não distrai o conteúdo */
      ".mc-wm span{color:#aeb0c8;font-weight:600;font-size:18px;white-space:nowrap;padding:14px 30px;letter-spacing:1px;" +
      "font-family:'Segoe UI',system-ui,sans-serif}" +
      ".mc-wm-strong{opacity:.16}.mc-wm-strong span{color:#d4af37;font-weight:800;font-size:21px}" +
      ".mc-id-bar{display:flex;align-items:center;gap:.6em;flex-wrap:wrap;background:linear-gradient(180deg,#1d1d33,#171728);" +
      "border:1px solid #2c2c48;border-left:3px solid #d4af37;border-radius:10px;padding:.5em .85em;margin:0 0 1.1em;" +
      "font-size:13.5px;color:#b8b9cc;font-family:'Segoe UI',system-ui,sans-serif;position:relative;z-index:2}" +
      ".mc-id-bar .who{color:#edeef6;font-weight:700}" +
      ".mc-id-bar .disc{font-family:monospace;color:#e8c84a;border:1px solid rgba(212,175,55,.4);border-radius:6px;padding:.12em .5em;font-size:12px}" +
      ".mc-id-bar a.troca{margin-left:auto;color:#d4af37;cursor:pointer;font-weight:700;text-decoration:none}" +
      ".mc-id-bar a.troca:hover{text-decoration:underline}" +
      ".mc-modal{position:fixed;inset:0;z-index:10001;background:rgba(8,8,18,.84);display:flex;align-items:center;" +
      "justify-content:center;padding:18px;font-family:'Segoe UI',system-ui,sans-serif}" +
      ".mc-modal-card{background:#1d1d33;border:1px solid #2c2c48;border-radius:16px;max-width:470px;width:100%;" +
      "padding:24px 22px;color:#edeef6;box-shadow:0 24px 70px rgba(0,0,0,.55);max-height:92vh;overflow:auto}" +
      ".mc-modal-card h2{color:#d4af37;margin:.1em 0 .2em;font-size:20px}" +
      ".mc-modal-card p.sub{color:#b8b9cc;font-size:13.5px;margin:.2em 0 1.1em;line-height:1.5}" +
      ".mc-field{margin:.75em 0}" +
      ".mc-field label{display:block;font-size:12.5px;color:#b8b9cc;margin-bottom:.3em;font-weight:600}" +
      ".mc-field input{width:100%;box-sizing:border-box;padding:.62em .7em;border-radius:9px;border:1px solid #2c2c48;" +
      "background:#12121f;color:#edeef6;font-size:15px}" +
      ".mc-field input:focus{outline:none;border-color:#d4af37}" +
      ".mc-disc{display:flex;gap:.5em}" +
      ".mc-disc button{flex:1;padding:.6em;border-radius:9px;border:1px solid #2c2c48;background:#12121f;color:#edeef6;" +
      "cursor:pointer;font-weight:600;font-size:14px}" +
      ".mc-disc button.sel{border-color:#d4af37;background:rgba(212,175,55,.16);color:#e8c84a}" +
      ".mc-actions{display:flex;gap:.5em;margin-top:1.2em}" +
      ".mc-btn{flex:1;padding:.72em;border-radius:10px;border:none;font-weight:800;font-size:15px;cursor:pointer}" +
      ".mc-btn-primary{background:#d4af37;color:#1a1a2e}.mc-btn-primary:hover{background:#e8c84a}" +
      ".mc-btn-ghost{background:transparent;border:1px solid #2c2c48;color:#edeef6}" +
      ".mc-warn{background:#3a2a00;color:#ffd866;border-radius:10px;padding:.75em .85em;font-size:13px;margin:.2em 0 .2em;line-height:1.5}" +
      ".mc-cdata{background:#12121f;border:1px solid #2c2c48;border-radius:10px;padding:.7em .9em;margin:.7em 0;font-size:14.5px;line-height:1.95}" +
      ".mc-cdata b{color:#fff}" +
      ".mc-err{color:#ff8f8f;font-size:12.5px;margin-top:.5em;min-height:1em}" +
      "@media (max-height:520px){.mc-modal{padding:8px}.mc-modal-card{padding:12px 18px;max-height:97vh;max-width:620px}.mc-modal-card p.sub{margin:0 0 .4em;font-size:12.5px}.mc-field{margin:.35em 0}}" +
      ".mc-lock{position:fixed;inset:0;z-index:10000;background:rgba(8,8,18,.92);display:flex;align-items:center;" +
      "justify-content:center;padding:20px;text-align:center;font-family:'Segoe UI',system-ui,sans-serif}" +
      ".mc-lock .box{max-width:430px;color:#edeef6}.mc-lock h2{color:#d4af37;margin:.2em 0}" +
      ".mc-lock p{color:#b8b9cc;line-height:1.6}" +
      ".mc-lock a{display:inline-block;margin-top:1em;background:#d4af37;color:#1a1a2e;font-weight:800;" +
      "padding:.6em 1.1em;border-radius:10px;text-decoration:none}";
    d.head.appendChild(s);
  }

  /* ---------- marca d'água ---------- */
  function mountWatermark(strong) {
    var a = loadAluno(); if (!a) return;
    var old = d.getElementById("mc-wm"); if (old) old.parentNode.removeChild(old);
    var wm = d.createElement("div"); wm.id = "mc-wm"; wm.setAttribute("aria-hidden", "true");
    wm.className = "mc-wm" + (strong ? " mc-wm-strong" : "");
    var t = a.nome + " · " + a.matricula + " · " + discLabel(a.disciplina);
    var n = strong ? 120 : 150, html = "";
    for (var i = 0; i < n; i++) html += "<span>" + esc(t) + "</span>";
    wm.innerHTML = html;
    d.body.appendChild(wm);
  }

  /* ---------- modal de identidade ---------- */
  function openModal(mode) {
    var prev = loadAluno() || {};
    var sel = prev.disciplina || "";
    var ov = d.createElement("div"); ov.className = "mc-modal";
    var firstTime = mode !== "edit";
    ov.innerHTML =
      '<div class="mc-modal-card" role="dialog" aria-modal="true" aria-labelledby="mc-mtitle">' +
      '<div class="mc-step1">' +
        '<h2 id="mc-mtitle">' + (firstTime ? "Identifique-se para começar" : "Trocar identificação") + '</h2>' +
        '<p class="sub">Seus dados aparecem como marca-d\'água e nos certificados. ' +
        'Use seu <b>nome completo</b> e a <b>matrícula</b> exatamente como na UFU.</p>' +
        '<div class="mc-field"><label for="mc-nome">Nome completo</label><input id="mc-nome" type="text" autocomplete="name" value="' + esc(prev.nome || "") + '"></div>' +
        '<div class="mc-field"><label for="mc-mat">Matrícula</label><input id="mc-mat" type="text" autocomplete="off" value="' + esc(prev.matricula || "") + '"></div>' +
        '<div class="mc-field"><label id="mc-disc-l">Turma</label><div class="mc-disc" role="group" aria-labelledby="mc-disc-l">' +
          '<button type="button" data-disc="grad" aria-pressed="' + (sel === "grad" ? "true" : "false") + '"' + (sel === "grad" ? ' class="sel"' : "") + '>Graduação</button>' +
          '<button type="button" data-disc="posgrad" aria-pressed="' + (sel === "posgrad" ? "true" : "false") + '"' + (sel === "posgrad" ? ' class="sel"' : "") + '>Pós-graduação</button>' +
        '</div></div>' +
        '<div class="mc-err" id="mc-err" aria-live="assertive"></div>' +
        '<div class="mc-actions">' +
          (firstTime ? "" : '<button type="button" class="mc-btn mc-btn-ghost" id="mc-cancel">Cancelar</button>') +
          '<button type="button" class="mc-btn mc-btn-primary" id="mc-next">Continuar</button>' +
        '</div>' +
      '</div>' +
      '<div class="mc-step2" style="display:none">' +
        '<h2 id="mc-mtitle2" tabindex="-1">Confira seus dados</h2>' +
        '<div class="mc-cdata" id="mc-resumo"></div>' +
        '<div class="mc-warn">⚠️ <b>Confira com atenção.</b> Dados errados (nome, matrícula ou disciplina) ' +
        'podem causar <b>perda de pontuação</b> — os certificados e os questionários do Forms são vinculados a eles. ' +
        'Trocar o nome ou a matrícula depois <b>zera todo o seu progresso</b>.</div>' +
        '<div class="mc-actions">' +
          '<button type="button" class="mc-btn mc-btn-ghost" id="mc-back">Corrigir</button>' +
          '<button type="button" class="mc-btn mc-btn-primary" id="mc-confirm">Confirmar e começar</button>' +
        '</div>' +
      '</div>' +
      '</div>';
    d.body.appendChild(ov);

    var step1 = ov.querySelector(".mc-step1"), step2 = ov.querySelector(".mc-step2");
    var inNome = ov.querySelector("#mc-nome"), inMat = ov.querySelector("#mc-mat");
    var errEl = ov.querySelector("#mc-err");
    ov.querySelectorAll(".mc-disc button").forEach(function (b) {
      b.addEventListener("click", function () {
        ov.querySelectorAll(".mc-disc button").forEach(function (x) {
          x.classList.remove("sel"); x.setAttribute("aria-pressed", "false");
        });
        b.classList.add("sel"); b.setAttribute("aria-pressed", "true");
        sel = b.getAttribute("data-disc"); errEl.textContent = "";
      });
    });
    /* leitor de tela: foco preso no diálogo (Tab circula; Esc cancela quando há cancelar) */
    ov.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        var c = ov.querySelector("#mc-cancel");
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
    function vals() { return { nome: inNome.value.trim(), matricula: inMat.value.trim(), disciplina: sel }; }
    function validate() {
      var v = vals();
      if (v.nome.length < 5 || v.nome.indexOf(" ") < 0) return "Digite seu nome completo.";
      if (v.matricula.length < 3) return "Digite sua matrícula.";
      if (!v.disciplina) return "Selecione Graduação ou Pós-graduação.";
      return "";
    }
    ov.querySelector("#mc-next").addEventListener("click", function () {
      var e = validate(); if (e) { errEl.textContent = e; return; }
      var v = vals();
      ov.querySelector("#mc-resumo").innerHTML =
        "Nome: <b>" + esc(v.nome) + "</b><br>Matrícula: <b>" + esc(v.matricula) + "</b><br>" +
        "Turma: <b>" + esc(discLabel(v.disciplina)) + "</b>";
      step1.style.display = "none"; step2.style.display = "";
      ov.querySelector(".mc-modal-card").setAttribute("aria-labelledby", "mc-mtitle2");
      try { ov.querySelector("#mc-mtitle2").focus(); } catch (err) {}
    });
    ov.querySelector("#mc-back").addEventListener("click", function () {
      step2.style.display = "none"; step1.style.display = "";
      ov.querySelector(".mc-modal-card").setAttribute("aria-labelledby", "mc-mtitle");
      try { inNome.focus(); } catch (err) {}
    });
    var cancel = ov.querySelector("#mc-cancel");
    if (cancel) cancel.addEventListener("click", function () { ov.parentNode.removeChild(ov); });
    ov.querySelector("#mc-confirm").addEventListener("click", function () {
      var v = vals();
      var was = loadAluno();
      var changed = was && (norm(was.nome) !== norm(v.nome) || norm(was.matricula) !== norm(v.matricula));
      if (changed && !w.confirm("Mudar o nome/matrícula vai ZERAR todo o seu progresso (aulas, autotestes e simulado). Continuar?")) return;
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
    var bar = d.createElement("div"); bar.className = "mc-id-bar";
    bar.innerHTML = '👤 <span class="who">' + esc(a.nome) + '</span> · ' + esc(a.matricula) +
      ' <span class="disc">' + esc(discLabel(a.disciplina)) + '</span>' +
      '<a class="troca" title="Trocar aluno (zera o progresso)">Trocar</a>';
    bar.querySelector(".troca").addEventListener("click", function () { openModal("edit"); });
    if (IS_HUB) {
      /* depois do card de progresso: ele tem margin-top negativa e sobreporia a barra */
      var pw = d.querySelector(".progress-wrap");
      if (pw && pw.parentNode) { pw.parentNode.insertBefore(bar, pw.nextSibling); return; }
    }
    var host = null;
    if (IS_AULA) host = d.querySelector(".layout .content") || d.querySelector(".content");
    else host = d.querySelector(".wrap");
    if (host) host.insertBefore(bar, host.firstChild);
  }

  /* ---------- sequência: aula N exige a N-1 concluída e o capítulo N-1 do jogo ----------
     Corrente de liberação (roteiro geral de 06/12/2026): da 02 em diante, a aula N exige também o capítulo N-1 do
     Chrono Método. O prólogo é livre e não tranca aula nenhuma. Quem já concluiu a aula N segue livre. */
  function anterior(n) { return n <= 1 ? null : n - 1; }
  /* o que falta para abrir a aula n: null (livre), {tipo:"aula", n} ou {tipo:"capitulo", n} */
  function faltaPara(n) {
    var prev = anterior(n);
    if (prev === null || progDone(n)) return null;
    if (!progDone(prev)) return { tipo: "aula", n: prev };
    if (prev <= ULTIMO_CAP && !capDone(prev)) return { tipo: "capitulo", n: prev };
    return null;
  }
  /* O aviso cobre a página, mas cobrir não basta: sem isto o Tab chega ao autoteste e ao "Concluir aula" atrás
     dele, e o atalho K toca a narração. O resto da página fica inerte e o foco fica preso no aviso. */
  function sequenceGuard() {
    var f = IS_AULA ? faltaPara(AULA_N) : null;
    if (!f) return;
    var nn = pad2(f.n), corpo;
    if (f.tipo === "aula") {
      var nome = "Aula " + nn;
      corpo = '<p>As aulas são liberadas em sequência. Conclua a <b>' + nome + '</b> ' +
        '(áudio até o fim + autoteste 100%) para abrir esta.</p>' +
        '<a href="aula' + nn + '.html">Ir para a ' + nome + '</a> ';
    } else {
      corpo = '<p>A Aula ' + nn + ' está concluída. Agora é a vez do <b>capítulo ' + nn + ' do Chrono Método</b>: ' +
        'a investigação e o desfecho do caso ficam no jogo, e esta aula abre quando você fechar o capítulo.</p>' +
        '<a href="../jogo.html">Ir para o capítulo ' + nn + '</a> ';
    }
    var lk = d.createElement("div"); lk.className = "mc-lock";
    lk.setAttribute("role", "dialog"); lk.setAttribute("aria-modal", "true");
    lk.setAttribute("aria-labelledby", "mc-lock-t");
    lk.innerHTML = '<div class="box"><h2 id="mc-lock-t">🔒 Aula bloqueada</h2>' + corpo +
      '<a href="../index.html" style="background:transparent;border:1px solid #313a45;color:#e7eaef">Voltar ao hub</a></div>';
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
    if (d.readyState !== "complete") { w.addEventListener("load", function () { setTimeout(foca, 60); }); }
    setTimeout(foca, 400);
  }

  /* ---------- aplica links do Forms (depois que a disciplina existe) ---------- */
  function applyForms() {
    if (w.GP_applyLinks) try { w.GP_applyLinks(); } catch (e) {}
    try { d.dispatchEvent(new CustomEvent("mc-aluno-set", { detail: loadAluno() })); } catch (e) {}
  }

  /* ---------- init ---------- */
  function init() {
    injectCSS();
    var a = loadAluno();
    if (!a && GATED) { openModal("new"); return; } // sem identidade: pede e recarrega
    var strong = (d.body.getAttribute("data-mc-wm") === "strong");
    mountWatermark(strong);
    if (IS_AULA || IS_HUB) mountIdBar();
    if (IS_AULA) sequenceGuard();
    applyForms();
  }

  if (d.readyState !== "loading") init();
  else d.addEventListener("DOMContentLoaded", init);

  /* ---------- API pública ---------- */
  w.MCAluno = {
    get: loadAluno,
    discKey: function () { var a = loadAluno(); return a ? a.disciplina : ""; },
    discLabel: function () { var a = loadAluno(); return a ? discLabel(a.disciplina) : ""; },
    code: code,
    allDone: allDone,
    certAulas: certAulas,
    certJogo: certJogo,
    aulasDone: aulasDone,
    /* corrente de liberação e comprovante: o hub e o comprovante leem daqui */
    faltaPara: faltaPara,
    capDone: capDone,
    capsExigidos: capsExigidos,
    capsFaltando: capsFaltando,
    simBest: simBest,
    openModal: openModal,
    clearProgress: clearProgress
  };
})(window, document);
