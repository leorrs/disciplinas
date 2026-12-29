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
      ".gp-quiz-retry{margin-top:.9rem;background:var(--primary,#1a5276);color:#fff;border:1px solid var(--border,#2c2c48);" +
        "border-radius:9px;padding:.6rem 1rem;font-weight:600;cursor:pointer}" +
      ".gp-quiz-retry:hover{background:var(--primary-light,#2980b9)}" +
      ".gp-quiz-go{display:inline-block;margin-left:.45rem;font-weight:700;white-space:nowrap}";
    d.head.appendChild(s);
  }

  function init(sel, cfg){
    var root = typeof sel === "string" ? d.querySelector(sel) : sel;
    if (!root || !cfg || !cfg.questions || !cfg.questions.length) return;
    /* revisão espaçada: nas páginas de aula, acrescenta 1 questão sorteada de
       uma aula ANTERIOR (banco oficial em exercicios/questoes.js, se incluído) */
    var rm = (location.pathname || "").match(/aula(\d{1,2})/i);
    if (rm && !cfg._aug && w.MC_QUESTOES && w.MC_QUESTOES.length) {
      var atual = +rm[1];
      var pool = w.MC_QUESTOES.filter(function (q) { return q.aula < atual; });
      if (pool.length) {
        var r = pool[Math.floor(Math.random() * pool.length)];
        cfg = { title: cfg.title, _aug: true, questions: cfg.questions.concat([{
          q: "(Revisão da Aula " + (r.aula < 10 ? "0" : "") + r.aula + ") " + r.q,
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
    /* persistência: ao terminar todas, salva o placar (o hub exibe) e avisa a
       página (o botão "concluir aula" destrava com 100%). Oferece refazer. */
    function persist(){
      if (answered !== cfg.questions.length) return;
      var m = (location.pathname || "").match(/aula(\d{1,2})/i);
      if (m) { try {
        /* melhor nota persiste: refazer e ir pior não apaga a conquista */
        var k = "mc_quiz_a" + (+m[1]), prev = localStorage.getItem(k) || "";
        var pm = prev.match(/^(\d+)\/(\d+)$/);
        var prevPct = pm ? (+pm[1] / +pm[2]) : -1;
        if (score / answered >= prevPct) localStorage.setItem(k, score + "/" + answered);
      } catch (e) {} }
      else if (/simulado/i.test(location.pathname || "")) {
        /* selo do hub: guarda o melhor resultado do simulado */
        var pct = Math.round(score / answered * 100);
        try {
          var sb = JSON.parse(localStorage.getItem("mc_simulado_v1")) || {};
          if (!sb.best || pct > sb.best) sb.best = pct;
          sb.last = pct;
          localStorage.setItem("mc_simulado_v1", JSON.stringify(sb));
        } catch (e) {}
        scoreEl.textContent = "resultado: " + score + "/" + answered + " (" + pct + "%)" + (pct >= 80 ? " 🏅" : "");
      }
      try { d.dispatchEvent(new CustomEvent("mc-quiz-final", { detail: { score: score, total: answered } })); } catch (e) {}
      if (!root.querySelector(".gp-quiz-retry")) {
        var rb = d.createElement("button");
        rb.className = "gp-quiz-retry";
        rb.textContent = (score === answered)
          ? "🔁 Refazer o teste"
          : "🔁 Tentar de novo (a aula só é concluída com 100%)";
        rb.addEventListener("click", function () { init(root, cfg); });
        root.appendChild(rb);
      }
    }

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
            else if (q.revAula) dica = ' <a class="gp-quiz-go" href="' + (rm ? "" : "aulas/") + 'aula' + (q.revAula < 10 ? "0" : "") + q.revAula + '.html">↺ Revisão: reabra a Aula ' + q.revAula + '</a>';
          }
          fb.innerHTML = (ok ? "<b>Correto.</b> " : "<b>Ainda não.</b> ") + esc(q.explain || "") + dica;
          answered++; if (ok) score++; refresh(); persist();
        });
      });
      root.appendChild(block);
    });
    refresh();
  }
  function listaComentada(seletor, numero) {
    var lista = d.querySelector(seletor);
    if (!lista) return;
    if (location.hash === "#" + lista.parentElement.id) lista.parentElement.open = true;
    var itens = (w.MC_QUESTOES || []).filter(function (item) { return item.aula === numero; });
    itens.forEach(function (item, i) {
      var titulo = d.createElement("h4");
      titulo.textContent = (i + 1) + ". " + item.q;
      var opcoes = d.createElement("ol"), comentarios = d.createElement("ol");
      opcoes.type = comentarios.type = "A";
      item.opts.forEach(function (opcao, indice) {
        var li = d.createElement("li");
        li.textContent = opcao;
        opcoes.appendChild(li);
        if (item.justificativas) {
          var comentario = d.createElement("li");
          comentario.textContent = item.justificativas[indice];
          comentarios.appendChild(comentario);
        }
      });
      var resposta = d.createElement("details"), rotulo = d.createElement("summary");
      rotulo.textContent = "Conferir resposta da questão " + (i + 1);
      resposta.append(rotulo, "Resposta " + String.fromCharCode(65 + item.correct) + ". ");
      resposta.append(comentarios.children.length ? comentarios : item.explain);
      lista.append(titulo, opcoes, resposta);
    });
  }
  w.GPQuiz = { init: init, listaComentada: listaComentada };
})(window, document);
