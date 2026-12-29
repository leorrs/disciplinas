/* ============================================================
   aluno.js — identidade do aluno, marca d'água, sequência e comprovante.
   Carregado em TODAS as páginas do pack (depois de common.js).
   - Identidade: nome + matrícula + disciplina (grad/posgrad), com tela de
     confirmação. Trocar nome/matrícula ZERA o progresso (anti-compartilhamento).
   - Marca d'água: leve em todas as páginas; forte no comprovante.
   - Sequência: aula N só abre após a N-1 concluída E o capítulo N-1 do
     Chrono Bancada concluído (a 01 é livre; o prólogo também).
   - Helpers do comprovante (allDone, capsFaltando, code) usados pelo hub e por comprovante.html.
   - Backup: exportar/importar o bloco pb_* (o hub monta a interface).
   100% offline. Estado em localStorage.
   ============================================================ */
(function (w, d) {
  "use strict";

  var AKEY = "pb_aluno_v1";
  var DISC = { grad: "Graduação", posgrad: "Pós-graduação" };

  function esc(s) { return (s == null ? "" : String(s)).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function norm(s) { return (s == null ? "" : String(s)).trim().toLowerCase().replace(/\s+/g, " "); }
  function discLabel(k) { return DISC[k] || k || ""; }

  function loadAluno() { try { return JSON.parse(localStorage.getItem(AKEY)) || null; } catch (e) { return null; } }
  function saveAluno(o) { try { localStorage.setItem(AKEY, JSON.stringify(o)); } catch (e) {} }

  /* zera todo o progresso: apaga TODA chave pb_* (curso, banco, jogo, pitch,
     flashcards, diagnóstico), menos a identidade e as preferências do aparelho.
     Até 04/09 a lista era fechada (progresso, simulado, quiz, áudio, rolagem)
     e tinha envelhecido: banco, jogo, flashcards, diagnóstico e as peças do
     pitch nasceram depois e sobreviviam à troca de aluno. O aluno seguinte
     herdava o placar do banco (que é o portão das missões do jogo), o save do
     jogo com o NOME do anterior no relatório de missão e o texto do pitch do
     colega. Lista de EXCEÇÕES em vez de lista de alvos: chave nova já nasce
     coberta. (O tema e a voz não são pb_, e ficam.) */
  var MANTER = { pb_aluno_v1: 1, pb_instalar_dispensado: 1, pb_hubtab_v1: 1, pb_splash_v1: 1 };
  function clearProgress() {
    var rm = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf("pb_") === 0 && !MANTER[k]) rm.push(k);
      }
      rm.forEach(function (k) { localStorage.removeItem(k); });
    } catch (e) {}
  }

  /* ---------- progresso (lê direto, sem depender da ordem de carga) ---------- */
  function progMap() { try { return JSON.parse(localStorage.getItem("pb_progresso_v1")) || {}; } catch (e) { return {}; } }
  function progDone(n) { return !!progMap()[n]; }
  function simBest() { try { return (JSON.parse(localStorage.getItem("pb_simulado_v1")) || {}).best || 0; } catch (e) { return 0; } }
  function aulasDone() { var m = progMap(), c = 0; for (var i = 1; i <= 14; i++) if (m[i]) c++; return c; }

  /* ---------- capítulos do Chrono Bancada (pb_jogo_v1.concluidos) ----------
     O jogo faz parte da disciplina (roteiro geral de 06/12/2026): a aula N+1 exige o capítulo N, e o certificado
     do jogo exige os capítulos. CAP14_PRONTO liga o capítulo 14 quando ele existir: com false, ele não entra na exigência
     do certificado, e nenhuma aula depende dele (não há aula 15). */
  var CAP14_PRONTO = false;
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function capsExigidos() {
    var l = [], ult = CAP14_PRONTO ? 14 : 13;
    for (var i = 1; i <= ult; i++) l.push("cap" + pad2(i));
    return l;
  }
  function capsConcluidos() {
    try { var c = (JSON.parse(localStorage.getItem("pb_jogo_v1")) || {}).concluidos; return Array.isArray(c) ? c : []; }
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

  /* ---------- persistência do armazenamento ----------
     Todo o curso (identidade, 14 aulas, áudio ouvido, autotestes, simulado) mora
     em localStorage. Sem pedir persistência, o Safari apaga o storage de um site
     sem interação por 7 dias (ITP) e o Chrome despeja a origem sob pressão de
     disco: o aluno reabre o pack zerado, sem uma linha de explicação. O pedido é
     opcional e silencioso, do jeito que a API foi feita: o Chrome concede a quem
     tem engajamento ou app instalado, o Firefox pergunta uma vez, e onde a API
     não existe (file://, WebView antigo) a chamada some no catch. */
  function pedirPersistencia() {
    try {
      var st = w.navigator && w.navigator.storage;
      if (!st || !st.persist) return;
      var pr = st.persist();
      if (pr && pr["catch"]) pr["catch"](function () {});
    } catch (e) {}
  }

  /* ---------- backup do progresso (exportar / importar) ----------
     O progresso vale nota e vive preso a UM navegador de UM aparelho: trocar de
     celular, instalar o pack na tela inicial (storage separado do Safari), limpar
     dados ou ficar 7 dias longe do Safari apagam tudo, e o professor não tem como
     restaurar. O backup é o único caminho de volta.
     Antifraude: importar NÃO pode virar a brecha que o zeramento por troca de
     identidade fecha, então o pacote leva a identidade dentro e só entra num
     aparelho onde nome e matrícula já batem. Backup de outra pessoa é recusado
     sem tocar em nada.
     O que viaja é o bloco pb_* inteiro; o tema (gp_tema_v3) e a voz (gp_voz_v1)
     ficam de fora de propósito, porque são preferências DO APARELHO. */
  var BKP_VERSAO = 1;

  function chavesAf() {
    var ks = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf("pb_") === 0) ks.push(k);
      }
    } catch (e) {}
    ks.sort();   /* ordem fixa: o código de verificação precisa ser reprodutível */
    return ks;
  }

  function backupObj() {
    var a = loadAluno(), dados = {};
    chavesAf().forEach(function (k) {
      try { var v = localStorage.getItem(k); if (v !== null) dados[k] = v; } catch (e) {}
    });
    return {
      pack: "projeto-de-bancadas",
      versao: BKP_VERSAO,
      criado: new Date().toISOString(),
      /* cópia legível da identidade; a que vale é a de dados.pb_aluno_v1 */
      aluno: a ? { nome: a.nome, matricula: a.matricula, disciplina: a.disciplina } : null,
      codigo: djb2(JSON.stringify(dados)).toString(36).toUpperCase(),
      dados: dados
    };
  }
  function backupTexto() { return JSON.stringify(backupObj()); }
  function backupNome() {
    var a = loadAluno() || {}, dt = new Date();
    function p2(n) { return (n < 10 ? "0" : "") + n; }
    var mat = String(a.matricula || "sem-matricula").replace(/[^0-9A-Za-z]+/g, "");
    return "progresso-projeto-de-bancadas-" + mat + "-" +
           dt.getFullYear() + p2(dt.getMonth() + 1) + p2(dt.getDate()) + ".json";
  }

  /* importa o texto de um backup. Devolve {ok, msg} e NÃO grava nada quando
     recusa. A confirmação fica aqui dentro, para nenhum chamador esquecer dela. */
  function backupImportar(txt) {
    var b = null;
    try { b = JSON.parse(String(txt == null ? "" : txt).trim()); } catch (e) { b = null; }
    if (!b || typeof b !== "object" || !b.dados || typeof b.dados !== "object")
      return { ok: false, msg: "Isso não é um backup deste pack. Cole o texto inteiro do arquivo .json exportado aqui." };

    var atual = loadAluno();
    if (!atual)
      return { ok: false, msg: "Identifique-se primeiro: o backup só entra na identidade a que pertence." };

    /* dono do backup: o pb_aluno_v1 de dentro manda; o cabeçalho é reserva */
    var dono = null;
    try { dono = JSON.parse(b.dados.pb_aluno_v1 || "null"); } catch (e) { dono = null; }
    if (!dono) dono = b.aluno || null;
    if (!dono || !dono.nome || !dono.matricula)
      return { ok: false, msg: "O backup não diz de quem é (falta nome ou matrícula). Recusado." };
    if (norm(dono.nome) !== norm(atual.nome) || norm(dono.matricula) !== norm(atual.matricula))
      return { ok: false, msg: "Este backup é de outra pessoa (" + dono.nome + " · " + dono.matricula +
                              "). O progresso é pessoal e não se transfere. Nada foi alterado." };

    /* código de verificação: acusa arquivo truncado na cópia ou editado à mão */
    var esperado = djb2(JSON.stringify(b.dados)).toString(36).toUpperCase();
    var aviso = (b.codigo && b.codigo !== esperado)
      ? "\n\nATENÇÃO: o código de verificação não confere. O arquivo pode ter sido cortado na cópia ou editado."
      : "";
    var quando = b.criado ? String(b.criado).slice(0, 10).split("-").reverse().join("/") : "data desconhecida";
    if (!w.confirm("Importar o backup de " + quando + " vai SUBSTITUIR o progresso deste aparelho " +
                   "(aulas concluídas, áudio ouvido, autotestes, simulado, banco e jogo).\n\n" +
                   "O que estiver salvo só aqui será perdido. Continuar?" + aviso))
      return { ok: false, msg: "Importação cancelada. Nada foi alterado." };

    var n = 0;
    try {
      chavesAf().forEach(function (k) { localStorage.removeItem(k); });
      for (var k in b.dados) {
        if (!Object.prototype.hasOwnProperty.call(b.dados, k)) continue;
        if (k.indexOf("pb_") !== 0 || typeof b.dados[k] !== "string") continue;
        localStorage.setItem(k, b.dados[k]); n++;
      }
      /* backup antigo, sem pb_aluno_v1 dentro: a identidade atual (que já conferiu
         com a do dono) volta, senão o pack pediria o cadastro de novo */
      if (!b.dados.pb_aluno_v1) saveAluno(atual);
    } catch (e) {
      return { ok: false, msg: "Não foi possível gravar o backup (armazenamento cheio ou bloqueado pelo navegador)." };
    }
    pedirPersistencia();
    return { ok: true, msg: "Backup importado: " + n + " item(ns) restaurado(s). A página vai recarregar." };
  }

  /* ---------- detecção de página ---------- */
  var PATH = (location.pathname || "");
  var AM = PATH.match(/aula(\d{1,2})\.html/i);
  var IS_AULA = !!AM;
  var AULA_N = AM ? +AM[1] : null;
  var IS_SIM = /simulado\.html/i.test(PATH);
  var IS_COMP = /comprovante\.html/i.test(PATH);
  var IS_HUB = /(^|\/)index\.html$/i.test(PATH) || /\/$/.test(PATH) || PATH === "";
  /* banco.html fica de fora de propósito: é treino livre, não conta nota */
  var GATED = IS_AULA || IS_SIM || IS_COMP || IS_HUB; // exigem identidade

  /* ---------- CSS ---------- */
  function injectCSS() {
    if (d.getElementById("mc-aluno-css")) return;
    var s = d.createElement("style"); s.id = "mc-aluno-css";
    /* TINTA FIXA, de propósito: o cartão é #1b2026 e a trava é um véu escuro em
       TODO tema, como o cartão do comprovante. Por isso o acento aqui é o hex
       novo (#6fb3e8 / #a9d3f5) e não var(--accent): sobre um fundo que não muda
       com o tema, o var() viraria #6b5100 no alto contraste CLARO e daria 2,19:1
       contra 7,64:1 do hex. O #aeb6c1 do texto secundário fica: é exatamente o
       --text-light desta paleta, não sobra da disciplina de origem. */
    s.textContent =
      ".mc-wm{position:fixed;inset:0;z-index:9998;pointer-events:none;overflow:hidden;display:flex;flex-wrap:wrap;" +
      "align-content:center;justify-content:center;transform:rotate(-26deg) scale(1.45);transform-origin:center;opacity:.06}" +
      /* tom do fundo, apenas mais claro: cinza-azulado suave, não distrai o conteúdo */
      ".mc-wm span{color:#aeb0c8;font-weight:600;font-size:18px;white-space:nowrap;padding:14px 30px;letter-spacing:1px;" +
      "font-family:'Segoe UI',system-ui,sans-serif}" +
      ".mc-wm-strong{opacity:.16}.mc-wm-strong span{color:#6fb3e8;font-weight:800;font-size:21px}" +
      ".mc-id-bar{display:flex;align-items:center;gap:.6em;flex-wrap:wrap;background:linear-gradient(180deg,#1b2026,#161a20);" +
      "border:1px solid #313a45;border-left:3px solid #6fb3e8;border-radius:10px;padding:.5em .85em;margin:0 0 1.1em;" +
      "font-size:13.5px;color:#aeb6c1;font-family:'Segoe UI',system-ui,sans-serif;position:relative;z-index:2}" +
      ".mc-id-bar .who{color:#e7eaef;font-weight:700}" +
      ".mc-id-bar .disc{font-family:monospace;color:#a9d3f5;border:1px solid rgba(111,179,232,.4);border-radius:6px;padding:.12em .5em;font-size:12px}" +
      ".mc-id-bar a.troca{margin-left:auto;color:#6fb3e8;cursor:pointer;font-weight:700;text-decoration:none}" +
      ".mc-id-bar a.troca:hover{text-decoration:underline}" +
      ".mc-modal{position:fixed;inset:0;z-index:10001;background:rgba(8,8,18,.84);display:flex;align-items:center;" +
      "justify-content:center;padding:18px;font-family:'Segoe UI',system-ui,sans-serif}" +
      ".mc-modal-card{background:#1b2026;border:1px solid #313a45;border-radius:16px;max-width:470px;width:100%;" +
      "padding:24px 22px;color:#e7eaef;box-shadow:0 24px 70px rgba(0,0,0,.55);max-height:92vh;overflow:auto}" +
      ".mc-modal-card h2{color:#6fb3e8;margin:.1em 0 .2em;font-size:20px}" +
      ".mc-modal-card p.sub{color:#aeb6c1;font-size:13.5px;margin:.2em 0 1.1em;line-height:1.5}" +
      ".mc-field{margin:.75em 0}" +
      ".mc-field label{display:block;font-size:12.5px;color:#aeb6c1;margin-bottom:.3em;font-weight:600}" +
      ".mc-field input{width:100%;box-sizing:border-box;padding:.62em .7em;border-radius:9px;border:1px solid #313a45;" +
      "background:#111418;color:#e7eaef;font-size:15px}" +
      ".mc-field input:focus{outline:none;border-color:#6fb3e8}" +
      ".mc-disc{display:flex;gap:.5em}" +
      ".mc-disc button{flex:1;padding:.6em;border-radius:9px;border:1px solid #313a45;background:#111418;color:#e7eaef;" +
      "cursor:pointer;font-weight:600;font-size:14px}" +
      ".mc-disc button.sel{border-color:#6fb3e8;background:rgba(111,179,232,.16);color:#a9d3f5}" +
      ".mc-actions{display:flex;gap:.5em;margin-top:1.2em}" +
      ".mc-btn{flex:1;padding:.72em;border-radius:10px;border:none;font-weight:800;font-size:15px;cursor:pointer}" +
      ".mc-btn-primary{background:#6fb3e8;color:#171b21}.mc-btn-primary:hover{background:#a9d3f5}" +
      ".mc-btn-ghost{background:transparent;border:1px solid #313a45;color:#e7eaef}" +
      ".mc-warn{background:#3a2a00;color:#ffd866;border-radius:10px;padding:.75em .85em;font-size:13px;margin:.2em 0 .2em;line-height:1.5}" +
      ".mc-cdata{background:#111418;border:1px solid #313a45;border-radius:10px;padding:.7em .9em;margin:.7em 0;font-size:14.5px;line-height:1.95}" +
      ".mc-cdata b{color:#fff}" +
      ".mc-err{color:#ff8f8f;font-size:12.5px;margin-top:.5em;min-height:1em}" +
      "@media (max-height:520px){.mc-modal{padding:8px}.mc-modal-card{padding:12px 18px;max-height:97vh;max-width:620px}.mc-modal-card p.sub{margin:0 0 .4em;font-size:12.5px}.mc-field{margin:.35em 0}}" +
      ".mc-lock{position:fixed;inset:0;z-index:10000;background:rgba(8,8,18,.92);display:flex;align-items:center;" +
      "justify-content:center;padding:20px;text-align:center;font-family:'Segoe UI',system-ui,sans-serif}" +
      ".mc-lock .box{max-width:430px;color:#e7eaef}.mc-lock h2{color:#6fb3e8;margin:.2em 0}" +
      ".mc-lock p{color:#aeb6c1;line-height:1.6}" +
      ".mc-lock a{display:inline-block;margin-top:1em;background:#6fb3e8;color:#171b21;font-weight:800;" +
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
      if (changed && !w.confirm("Mudar o nome/matrícula vai ZERAR todo o seu progresso (aulas, autotestes, simulado, banco, jogo e peças do pitch). Continuar?")) return;
      if (changed) clearProgress();
      v.ts = (was && was.ts && !changed) ? was.ts : Date.now();
      saveAluno(v);
      pedirPersistencia();   /* daqui em diante há progresso a proteger da evicção */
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
     Chrono Bancada. O prólogo é livre e não tranca aula nenhuma. Quem já concluiu a aula N segue livre. */
  function anterior(n) { return n <= 1 ? null : n - 1; }
  /* o que falta para abrir a aula n: null (livre), {tipo:"aula", n} ou {tipo:"capitulo", n} */
  function faltaPara(n) {
    var prev = anterior(n);
    if (prev === null || progDone(n)) return null;
    if (!progDone(prev)) return { tipo: "aula", n: prev };
    if (!capDone(prev)) return { tipo: "capitulo", n: prev };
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
      corpo = '<p>A Aula ' + nn + ' está concluída. Agora é a vez do <b>capítulo ' + nn + ' do Chrono Bancada</b>: ' +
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
    /* o location.reload() logo depois do confirm pode engolir o primeiro pedido
       de persistência, então repetimos aqui; a chamada é idempotente e silenciosa */
    if (a) pedirPersistencia();
    var strong = (d.body.getAttribute("data-mc-wm") === "strong");
    mountWatermark(strong);
    if (IS_AULA || IS_HUB) mountIdBar();
    if (IS_AULA && !w.GP_DEV_UNLOCK) sequenceGuard(); /* trava ativa; o escape p/ teste é descomentar GP_DEV_UNLOCK em config.js */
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
    clearProgress: clearProgress,
    /* backup (o hub monta os botões) */
    backupObj: backupObj,
    backupTexto: backupTexto,
    backupNome: backupNome,
    backupImportar: backupImportar,
    persistir: pedirPersistencia
  };
})(window, document);
