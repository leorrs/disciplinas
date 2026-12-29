/* ============================================================
   GPQuiz — autoteste rápido dentro da aula, com feedback na hora.
   Uso:
     GPQuiz.init("#autoteste", {
       title: "Teste rápido",
       questions: [
         { q:"Pergunta?", opts:["A txt","B txt","C txt","D txt"], correct:1, explain:"..." }
       ]
     });
   Segue o tema (claro/escuro) via variáveis CSS. 100% offline.
   ============================================================ */
(function (w, d) {
  "use strict";
  function esc(s){ return (s==null?"":String(s)).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

  function injectCSS(){
    if (d.getElementById("gp-quiz-css")) return;
    var s = d.createElement("style"); s.id = "gp-quiz-css";
    s.textContent =
      ".gp-quiz-head{display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;margin-bottom:.6rem;font-size:1.05rem;color:var(--ink,#1a5276)}" +
      ".gp-quiz-score{font-size:.85rem;font-weight:700;color:var(--accent,#4d82a8)}" +
      ".gp-quiz-q{background:var(--card-bg,#fff);border:1px solid var(--border,#dee2e6);border-radius:var(--radius,12px);padding:1rem 1.1rem;margin:.8rem 0;box-shadow:var(--shadow,0 1px 3px rgba(0,0,0,.08))}" +
      ".gp-quiz-qt{font-weight:600;margin:.1rem 0 .7rem;color:var(--text,#2c3e50)}" +
      ".gp-quiz-opts{display:grid;gap:.45rem}" +
      ".gp-quiz-opt{text-align:left;background:var(--card-bg,#fff);color:var(--text,#2c3e50);border:1px solid var(--border,#dee2e6);" +
        "padding:.6rem .85rem;border-radius:var(--radius-sm,8px);font-weight:500;font-size:.95rem;cursor:pointer;transition:border-color .12s,background .12s}" +
      ".gp-quiz-opt:hover:not(:disabled){border-color:var(--primary-light,#2980b9);background:var(--bg-alt,#eef3f7)}" +
      ".gp-quiz-opt:disabled{cursor:default}" +
      ".gp-quiz-opt.correct{border-color:var(--success,#27ae60);background:rgba(39,174,96,.18)}" +
      ".gp-quiz-opt.wrong{border-color:var(--danger,#e74c3c);background:rgba(231,76,60,.18)}" +
      ".gp-quiz-fb{display:none;margin-top:.7rem;padding:.7rem .9rem;border-radius:var(--radius-sm,8px);font-size:.9rem;color:var(--text,#2c3e50)}" +
      ".gp-quiz-fb.show{display:block}" +
      ".gp-quiz-fb.ok{background:rgba(39,174,96,.14);border-left:4px solid var(--success,#27ae60)}" +
      ".gp-quiz-fb.no{background:rgba(231,76,60,.14);border-left:4px solid var(--danger,#e74c3c)}" +
      ".gp-quiz-go{display:inline-block;margin-left:.45rem;font-weight:700;white-space:nowrap}" +
      ".gp-quiz-retry{margin-top:.9rem;background:var(--primary,#1a5276);color:#fff;border:1px solid var(--border,#2c2c48);" +
        "border-radius:9px;padding:.6rem 1rem;font-weight:600;cursor:pointer}" +
      ".gp-quiz-retry:hover{background:var(--primary-light,#2980b9)}" +
      ".gp-quiz-done{margin-top:1.1rem;padding-top:1rem;border-top:1px dashed var(--border,#dee2e6);" +
        "display:flex;align-items:center;gap:.9rem;flex-wrap:wrap}" +
      ".gp-quiz-done-btn{background:var(--success,#27ae60);color:#fff;border:none;border-radius:9px;" +
        "padding:.65rem 1.25rem;font-weight:700;font-size:.95rem;cursor:pointer}" +
      ".gp-quiz-done-btn:hover{filter:brightness(1.08)}" +
      ".gp-quiz-done-btn.is-locked{background:var(--card-bg,#fff);color:var(--text-light,#5d6d7e);" +
        "border:1px dashed var(--steel,#95a5a6);cursor:not-allowed;filter:none}" +
      ".gp-quiz-done-btn.is-done{background:transparent;color:var(--success,#27ae60);" +
        "border:2px solid var(--success,#27ae60);cursor:default;filter:none}" +
      ".gp-quiz-done-st{font-size:.86rem;color:var(--text-light,#5d6d7e);line-height:1.45;max-width:460px}";
    d.head.appendChild(s);
  }

  /* ---------- Trava de conclusão: botão "Concluir aula" ----------
     A aula NÃO é mais marcada automaticamente com 100% no autoteste: concluir
     exige as DUAS etapas (🎧 áudio completo, sem pular + 🧠 autoteste 100%) e
     um clique ativo do aluno (mesmo padrão do pack MC). */
  function audioFull(n) {
    try { return localStorage.getItem("gp_audio_done_a" + n) === "1"; } catch (e) { return false; }
  }
  function autoFull(n) {
    try {
      var st = JSON.parse(localStorage.getItem("gp_autoteste_v1")) || {};
      return !!(st[n] && st[n].total > 0 && st[n].score === st[n].total);
    } catch (e) { return false; }
  }
  var paintDone = null; // repinta o botão "Concluir aula" atual (refazer recria o nó)
  d.addEventListener("gp-audio-final", function () { if (paintDone) paintDone(); });

  function buildDone(root, aula) {
    var box = d.createElement("div");
    box.className = "gp-quiz-done";
    box.innerHTML =
      '<button type="button" class="gp-quiz-done-btn">Concluir aula</button>' +
      '<span class="gp-quiz-done-st" role="status" aria-live="polite"></span>';
    var btn = box.querySelector(".gp-quiz-done-btn");
    var st = box.querySelector(".gp-quiz-done-st");
    function paint() {
      var feita = !!(w.GPProgress && w.GPProgress.isComplete(aula));
      var aOK = audioFull(aula), qOK = autoFull(aula);
      var livre = feita || (aOK && qOK);
      btn.classList.toggle("is-done", feita);
      btn.classList.toggle("is-locked", !livre);
      btn.setAttribute("aria-disabled", (feita || !livre) ? "true" : "false");
      if (feita) {
        btn.textContent = "Aula concluída ✓";
        st.textContent = "Progresso registrado no hub.";
      } else if (livre) {
        btn.textContent = "✅ Concluir aula";
        st.textContent = "🎧 Áudio completo e 🧠 autoteste 100%: clique para concluir a aula.";
      } else {
        btn.textContent = "🔒 Concluir aula";
        var falta = [];
        if (!aOK) falta.push("🎧 ouvir o áudio da aula até o fim, sem pular");
        if (!qOK) falta.push("🧠 acertar 100% do autoteste");
        st.textContent = "Para concluir, falta: " + falta.join(" e ") + ".";
      }
    }
    btn.addEventListener("click", function () {
      if (w.GPProgress && w.GPProgress.isComplete(aula)) return;
      if (!(audioFull(aula) && autoFull(aula))) { paint(); return; }
      if (w.GPProgress) w.GPProgress.markComplete(aula);
      paint();
      st.textContent = "🎉 Aula concluída! Progresso registrado no hub.";
    });
    paintDone = paint;
    paint();
    /* common.js (GPProgress) carrega no fim da página: repinta quando o DOM fecha */
    if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", paint);
    root.appendChild(box);
    return box;
  }

  function init(sel, cfg){
    var root = typeof sel === "string" ? d.querySelector(sel) : sel;
    if (!root || !cfg || !cfg.questions || !cfg.questions.length) return;
    /* revisão espaçada: nas páginas de aula, acrescenta 1 questão sorteada de
       uma aula ANTERIOR (banco oficial em exercicios/questoes.js, se incluído) */
    var rm = (location.pathname || "").match(/aula(\d{1,2})/i);
    var jaTemRev = cfg.questions.some(function (q) { return q.revAula; }); // refazer não duplica
    if (rm && !jaTemRev && w.GP_QUESTOES && w.GP_QUESTOES.length) {
      var atual = +rm[1];
      var pool = w.GP_QUESTOES.filter(function (q) { return q.aula < atual; });
      if (pool.length) {
        var r = pool[Math.floor(Math.random() * pool.length)];
        cfg = { title: cfg.title, questions: cfg.questions.concat([{
          q: "(Revisão da Aula " + r.aula + ") " + r.q,
          opts: r.opts.slice(), correct: r.correct, explain: r.explain,
          revAula: r.aula
        }]) };
      }
    }
    injectCSS();
    root.innerHTML = "";
    var letters = ["A","B","C","D","E"], answered = 0, score = 0;
    var head = d.createElement("div"); head.className = "gp-quiz-head";
    head.innerHTML = "<span>🧠 " + esc(cfg.title || "Teste rápido") + "</span><span class='gp-quiz-score'></span>";
    root.appendChild(head);
    var scoreEl = head.querySelector(".gp-quiz-score");
    function refresh(){ scoreEl.textContent = answered ? ("acertos: " + score + "/" + answered) : ""; }

    cfg.questions.forEach(function(q, qi){
      var block = d.createElement("div"); block.className = "gp-quiz-q";
      block.setAttribute("role", "group");
      block.setAttribute("aria-label", "Questão " + (qi + 1) + " de " + cfg.questions.length);
      var html = "<p class='gp-quiz-qt'>" + (qi+1) + ". " + esc(q.q) + "</p><div class='gp-quiz-opts'>";
      q.opts.forEach(function(opt, oi){
        html += "<button class='gp-quiz-opt' data-i='" + oi + "'><b>" + letters[oi] + ")</b> " + esc(opt) + "</button>";
      });
      html += "</div><div class='gp-quiz-fb' role='status' aria-live='polite'></div>";
      block.innerHTML = html;
      var fb = block.querySelector(".gp-quiz-fb"), done = false;
      var btns = block.querySelectorAll(".gp-quiz-opt");
      btns.forEach(function(btn){
        btn.addEventListener("click", function(){
          if (done) return; done = true;
          var i = +btn.getAttribute("data-i"), ok = (i === q.correct);
          for (var b = 0; b < btns.length; b++){
            btns[b].disabled = true;
            if (b === q.correct) btns[b].classList.add("correct");
          }
          if (!ok) btn.classList.add("wrong");
          fb.className = "gp-quiz-fb show " + (ok ? "ok" : "no");
          /* feedback adaptativo: errou -> link para reler a seção que ensina o ponto */
          var dica = "";
          if (!ok) {
            if (q.sec) dica = ' <a class="gp-quiz-go" href="#' + esc(q.sec) + '">↺ Releia: ' + esc(q.secTitle || "a seção relacionada") + '</a>';
            else if (q.revAula) dica = ' <a class="gp-quiz-go" href="aula' + (q.revAula < 10 ? "0" : "") + q.revAula + '.html">↺ Revisão: reabra a Aula ' + q.revAula + '</a>';
          }
          fb.innerHTML = (ok ? "<b>Correto.</b> " : "<b>Ainda não.</b> ") + esc(q.explain || "") + dica;
          answered++; if (ok) score++; refresh();
          /* autoteste completo numa página de aula: salva a nota e marca a
             aula como concluída no hub (progresso automático) */
          if (answered === cfg.questions.length) {
            try { d.dispatchEvent(new CustomEvent("gp-quiz-final", { detail: { score: score, total: answered } })); } catch (e) {}
            var m = (location.pathname || "").match(/aula(\d{1,2})/i);
            if (m) {
              var aula = +m[1];
              var full = (score === answered);
              try {
                var st = JSON.parse(localStorage.getItem("gp_autoteste_v1")) || {};
                /* guarda a melhor nota (refazer não rebaixa) */
                if (!st[aula] || score > st[aula].score) st[aula] = { score: score, total: answered, ts: Date.now() };
                localStorage.setItem("gp_autoteste_v1", JSON.stringify(st));
              } catch (e) {}
              /* TRAVA: a aula não é mais marcada automaticamente; concluir
                 exige áudio completo + 100% aqui + clique em "Concluir aula" */
              scoreEl.textContent = full
                ? "concluído: " + score + "/" + answered + " ✓"
                : "resultado: " + score + "/" + answered + " · acerte todas para concluir a aula";
              if (paintDone) paintDone(); // reavalia o botão "Concluir aula"
              /* botão refazer (com a mesma questão de revisão) */
              if (!root.querySelector(".gp-quiz-retry")) {
                var rb = d.createElement("button");
                rb.className = "gp-quiz-retry";
                rb.textContent = full ? "🔁 Refazer o teste" : "🔁 Tentar de novo (a aula só conta como concluída com 100%)";
                rb.addEventListener("click", function () { init(root, cfg); });
                if (doneBox) root.insertBefore(rb, doneBox); else root.appendChild(rb);
              }
            } else if (/simulado/i.test(location.pathname || "")) {
              var pct = Math.round(score / answered * 100);
              /* selo do hub: só o simulado COMPLETO
                 (todas as aulas, 20 questões ou mais; simulado.html manda
                 cfg.full) grava o melhor resultado. O simulado é
                 treino: desde 26/12/2026 não entra em nenhum certificado. */
              if (cfg.full) {
                try {
                  var sb = JSON.parse(localStorage.getItem("gp_simulado_v1")) || {};
                  if (!sb.best || pct > sb.best) sb.best = pct;
                  sb.last = pct; sb.ts = Date.now();
                  localStorage.setItem("gp_simulado_v1", JSON.stringify(sb));
                } catch (e) {}
              }
              scoreEl.textContent = "resultado: " + score + "/" + answered + " (" + pct + "%)" +
                (cfg.full ? (pct >= 80 ? " 🏅" : "") : " · treino, não conta para a medalha");
            }
          }
        });
      });
      root.appendChild(block);
    });
    /* trava de conclusão: área "Concluir aula" ao fim do autoteste (só nas aulas
       DE CONTEÚDO, da 01 à 14). A Aula 00 é a de metodologia: fica FORA do
       progresso de propósito, não tranca nada e não vale nota. Sem o piso >= 1
       o botão nascia nela também, porque o gate era só o nome do arquivo casar
       "aulaNN", e um clique gravava a aula 0 em gp_progresso_v2, sujando a
       contagem de 14 que libera o certificado das aulas. */
    var doneBox = (rm && +rm[1] >= 1) ? buildDone(root, +rm[1]) : null;
    refresh();
  }
  w.GPQuiz = { init: init };
})(window, document);
