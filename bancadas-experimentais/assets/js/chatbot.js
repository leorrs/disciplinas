/* ============================================================
   GPChatbot — assistente OFFLINE da aula (sem internet, sem API)
   Responde por recuperação sobre o conteúdo da própria aula:
   seções + FAQ + glossário. Busca leve estilo TF-IDF + bônus
   por casamento em título/pergunta/termo.
   Uso:
     GPChatbot.init({
       aula: 1, titulo: "Chão de fábrica digital",
       intro: "Oi! Sou o monitor desta aula...",
       sections: [{ title, text, keywords? }],
       faq:      [{ q, a }],
       glossary: [{ term, def }],
       suggestions: ["O que é MES?", ...]
     });
   ============================================================ */
(function (w, d) {
  "use strict";

  var STOP = ("a o e de da do das dos que em um uma uns umas para por com no na nos nas " +
    "se ao aos as os à às é são ser foi era como mais menos muito pouco ja já sobre entre " +
    "qual quais quando onde quem porque pra pro the of and").split(" ");
  var STOPSET = {}; STOP.forEach(function (s) { STOPSET[s] = 1; });

  function norm(s) {
    return (s || "").toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")   // tira acentos
      .replace(/[^a-z0-9\s]/g, " ");
  }
  function tokens(s) {
    return norm(s).split(/\s+/).filter(function (t) { return t.length > 2 && !STOPSET[t]; });
  }
  function stem(t) { return t.replace(/(coes|cao|mente|mentos|mento|ndo|veis|vel|es|s)$/,""); }

  var state = { docs: [], df: {}, N: 0, cfg: null, ui: null, open: false };

  /* A aula para na véspera: seção com `desfecho: true` só responde depois do capítulo do jogo, como a tela do desfecho. */
  function desfechoFechado() {
    var c = d.querySelector('[data-comp="desfecho"]'), feitos = [];
    if (!c) { return false; }
    try { feitos = (JSON.parse(w.localStorage.getItem("pb_jogo_v1")) || {}).concluidos || []; } catch (e) { feitos = []; }
    return feitos.indexOf(c.getAttribute("data-capitulo") || c.getAttribute("data-episodio")) < 0;
  }
  var TRANCADO = "Isso é o desfecho do caso, e ele abre quando você concluir o capítulo desta aula no jogo. " +
    "Até lá, pergunte pelo método: o que medir, como calcular e o que decidir.";

  function indexDoc(title, body, answerHTML, kind, desfecho) {
    var raw = tokens(title + " " + body).map(stem);
    var tf = {}; raw.forEach(function (t) { tf[t] = (tf[t] || 0) + 1; });
    var titleTok = {}; tokens(title).map(stem).forEach(function (t) { titleTok[t] = 1; });
    Object.keys(tf).forEach(function (t) { state.df[t] = (state.df[t] || 0) + 1; });
    state.docs.push({ title: title, tf: tf, titleTok: titleTok, answer: answerHTML, kind: kind, desfecho: !!desfecho });
  }

  function buildIndex(cfg) {
    (cfg.sections || []).forEach(function (s) {
      indexDoc((s.title || "") + " " + (s.keywords || ""), s.text || "",
        "<b>" + esc(s.title) + "</b><br>" + esc(s.text), "secao", s.desfecho);
    });
    (cfg.faq || []).forEach(function (f) {
      indexDoc(f.q || "", (f.q || "") + " " + (f.a || ""), esc(f.a), "faq", f.desfecho);
    });
    (cfg.glossary || []).forEach(function (g) {
      indexDoc(g.term || "", (g.term || "") + " " + (g.def || ""),
        "<b>" + esc(g.term) + "</b>: " + esc(g.def), "glossario");
    });
    state.N = state.docs.length;
  }

  function answer(query) {
    var qts = tokens(query).map(stem);
    if (!qts.length) return null;
    var best = null, bestScore = 0, fechado = desfechoFechado(), outro = null, outroScore = 0;
    state.docs.forEach(function (doc) {
      var score = 0, hit = 0;
      qts.forEach(function (t) {
        if (doc.tf[t]) {
          var idf = Math.log((1 + state.N) / (1 + (state.df[t] || 0))) + 1;
          score += idf * (1 + 0.3 * Math.min(doc.tf[t], 3));
          if (doc.titleTok[t]) score += idf * 1.2; // bônus título/pergunta/termo
          hit++;
        }
      });
      score *= (1 + hit / qts.length); // recompensa cobertura da pergunta
      if (score > bestScore) { bestScore = score; best = doc; }
      if (!doc.desfecho && score > outroScore) { outroScore = score; outro = doc; }
    });
    // limiar: precisa casar conteúdo o suficiente
    if (!best || bestScore < 1.3) return null;
    if (best.desfecho && fechado) { return outroScore >= 0.7 * bestScore && outroScore >= 1.3 ? outro.answer : TRANCADO; }
    return best.answer;
  }

  /* ---------- UI ---------- */
  function esc(s) { return (s == null ? "" : String(s)).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

  /* a aula 00 vale 0 e o assistente da página inicial também: quem diz se é aula é a página */
  function naAula() { return !!state.cfg.aula || /aula\d+\.html/.test(location.pathname); }
  function build() {
    injectCSS();
    var root = d.createElement("div");
    root.className = "gp-cb";
    root.innerHTML =
      /* Ícone em SVG, e não no emoji 💬. O emoji pinta com as cores DELE, não
         com o `color` do botão: no celular, onde o rótulo some abaixo de
         560px, sobrava um balão claro sobre o acento claro e o botão lia como
         uma pílula azul VAZIA, que parece defeito. O `fill:currentColor`
         segue a tinta do botão e vale nos três temas. */
      '<button class="gp-cb-launch" aria-label="Abrir monitor da aula">' +
        '<svg class="gp-cb-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
          '<path fill="currentColor" d="M12 3C6.75 3 2.5 6.53 2.5 10.88c0 2.4 1.3 4.55 3.34 6-.13 1.06-.6 2.4-1.6 3.57 1.98-.3 3.6-1.06 4.8-1.94.94.24 1.94.37 2.96.37 5.25 0 9.5-3.53 9.5-7.88S17.25 3 12 3z"/>' +
        '</svg>' +
        '<span class="gp-cb-launch-txt">' + (naAula() ? "Monitor da aula" : "Assistente") + '</span></button>' +
      '<div class="gp-cb-panel" role="dialog" aria-label="Monitor da aula">' +
        '<div class="gp-cb-head"><div><b>' + (naAula() ? "Monitor da " + (state.cfg.aula === 99 ? "Aula 00b" : "Aula " + ("0" + state.cfg.aula).slice(-2)) : esc(state.cfg.titulo || "Assistente do curso")) + '</b>' +
          '<div class="gp-cb-sub">' + (naAula() ? "offline · responde sobre esta aula" : "offline · como estudar e ferramentas") + '</div></div>' +
          '<button class="gp-cb-close" aria-label="Fechar">✕</button></div>' +
        '<div class="gp-cb-msgs"></div>' +
        '<div class="gp-cb-chips"></div>' +
        '<form class="gp-cb-form"><input class="gp-cb-input" type="text" autocomplete="off" ' +
          'placeholder="Pergunte algo sobre a aula..."><button class="gp-cb-send" type="submit">➤</button></form>' +
      '</div>';
    d.body.appendChild(root);
    state.ui = root;

    var panel = root.querySelector(".gp-cb-panel");
    root.querySelector(".gp-cb-launch").addEventListener("click", function () {
      state.open = !state.open; panel.classList.toggle("open", state.open);
      if (state.open) root.querySelector(".gp-cb-input").focus();
    });
    root.querySelector(".gp-cb-close").addEventListener("click", function () {
      state.open = false; panel.classList.remove("open");
    });
    root.querySelector(".gp-cb-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var inp = root.querySelector(".gp-cb-input");
      var q = inp.value.trim(); if (!q) return;
      inp.value = ""; handle(q);
    });

    botMsg(state.cfg.intro || "Olá! Posso ajudar com o conteúdo desta aula. O que você quer entender?");
    renderChips(state.cfg.suggestions || defaultChips());
  }

  function defaultChips() {
    return (state.cfg.faq || []).slice(0, 4).map(function (f) { return f.q; });
  }

  function renderChips(list) {
    var box = state.ui.querySelector(".gp-cb-chips");
    box.innerHTML = "";
    if (desfechoFechado()) { list = (list || []).filter(function (q) { return !/^o que aconteceu/i.test(q || ""); }); }
    (list || []).slice(0, 5).forEach(function (q) {
      if (!q) return;
      var b = d.createElement("button");
      b.className = "gp-cb-chip"; b.type = "button"; b.textContent = q;
      b.addEventListener("click", function () { handle(q); });
      box.appendChild(b);
    });
  }

  function addMsg(html, who) {
    var m = d.createElement("div");
    m.className = "gp-cb-msg " + who;
    m.innerHTML = html;
    var box = state.ui.querySelector(".gp-cb-msgs");
    box.appendChild(m); box.scrollTop = box.scrollHeight;
  }
  function userMsg(t) { addMsg(esc(t), "user"); }
  /* Símbolos do texto: `σ_a` vira σ<sub>a</sub>, `x^2,5` e `x^(1/b)` viram expoente. Só fora das marcas de HTML. */
  function fecha(s) {
    for (var i = 0, n = 0; i < s.length; i++) { n += (s[i] === "(") - (s[i] === ")"); if (!n) { return i; } }
    return -1;
  }
  function eleva(h) {
    var r = "", i, f, m;
    while ((i = h.indexOf("^")) >= 0) {
      r += h.slice(0, i); h = h.slice(i + 1); f = h[0] === "(" ? fecha(h) : -1;
      if (f > 1) { r += "<sup>" + eleva(h.slice(1, f)) + "</sup>"; h = h.slice(f + 1); continue; }
      m = /^(?:[\u2212+\-]?(?:\d+(?:[.,]\d+)*|[A-Za-z\u0370-\u03FF]{1,2})(?:<sub>[^<]*<\/sub>)?\u2032?|\u00BD)/.exec(h);
      if (m) { r += "<sup>" + m[0] + "</sup>"; h = h.slice(m[0].length); } else { r += "^"; }
    }
    return r + h;
  }
  function simbolos(html) {
    return eleva(String(html).split(/(<[^>]*>)/).map(function (p) {
      return p[0] === "<" ? p : p.replace(/(^|[^\w.:{\u00C0-\u024F\u0370-\u03FF])([A-Z]{2,5}|[A-Za-z\u0370-\u03FF]{1,2})_([\w\u00C0-\u024F]{1,6})(?![\w.]*_|[\w\u00C0-\u024F])/g, "$1$2<sub>$3</sub>");
    }).join(""));
  }
  function botMsg(html) { addMsg(simbolos(html), "bot"); }

  function handle(q) {
    userMsg(q);
    var a = answer(q);
    if (a) {
      botMsg(a + '<div class="gp-cb-tip">📎 Resposta com base no conteúdo desta aula.</div>');
    } else {
      botMsg("Não encontrei isso diretamente nesta aula. 🤔 Tente reformular, " +
        "ou explore um destes tópicos — e leve a dúvida ao trabalho final:");
      renderChips((state.cfg.faq || []).slice(0, 5).map(function (f) { return f.q; }));
      return;
    }
    // sugere próximos passos
    renderChips(defaultChips());
  }

  function injectCSS() {
    if (d.getElementById("gp-cb-css")) return;
    var s = d.createElement("style"); s.id = "gp-cb-css";
    s.textContent =
      ".gp-cb{position:fixed;right:18px;bottom:18px;z-index:60;font-family:var(--font,'Segoe UI',sans-serif)}" +
      /* SEM `color` aqui, de propósito. O `color:#fff` que estava nesta linha
         vencia a regra do pack (.btn-accent, .badge.accent, .gp-cb-launch
         { color:#141022 } no blueprint.css), porque este <style> é injetado
         em tempo de execução e entra DEPOIS do arquivo no <head>. Medido:
         branco sobre --accent dava 2,26:1 no tema padrão e 1,39:1 no alto
         contraste escuro, onde o acento é #ffd75e. Sem a linha, a tinta
         quase-preta do pack volta e dá 8,3:1 e 13,5:1; no alto contraste
         claro o acento escurece e o blueprint troca para branco. */
      ".gp-cb-launch{display:flex;align-items:center;gap:.5rem;background:var(--accent,#4d82a8);" +
      "border:none;border-radius:999px;padding:.6rem 1rem;font-weight:600;box-shadow:0 8px 24px rgba(16,60,87,.22);cursor:pointer}" +
      /* hover era #3f6e90 FIXO, azul escuro que ignorava o tema e deixava a
         tinta quase-preta em 3,4:1; agora segue --accent-light, como .btn-accent */
      ".gp-cb-launch:hover{background:var(--accent-light,#a9d3f5)}" +
      ".gp-cb-ic{width:20px;height:20px;flex:0 0 auto;display:block}" +
      ".gp-cb-panel{display:none;position:absolute;right:0;bottom:54px;width:min(370px,92vw);height:min(520px,72vh);" +
      "background:var(--card-bg,#fff);border:1px solid var(--border,#dee2e6);border-radius:14px;box-shadow:0 18px 48px rgba(16,60,87,.28);" +
      "flex-direction:column;overflow:hidden}.gp-cb-panel.open{display:flex}" +
      ".gp-cb-head{background:linear-gradient(135deg,var(--primary-dark,#103c57),var(--primary,#1a5276));color:#fff;" +
      "padding:.8rem 1rem;display:flex;justify-content:space-between;align-items:center}" +
      ".gp-cb-sub{font-size:.72rem;color:#bcd4e6;font-weight:400}" +
      ".gp-cb-close{background:transparent;color:#fff;border:none;font-size:1rem;cursor:pointer;padding:.2rem}" +
      ".gp-cb-msgs{flex:1;overflow-y:auto;padding:.9rem;display:flex;flex-direction:column;gap:.6rem;background:var(--bg,#f0f2f5)}" +
      ".gp-cb-msg{max-width:88%;padding:.6rem .8rem;border-radius:12px;font-size:.9rem;line-height:1.5}" +
      ".gp-cb-msg.bot{background:var(--card-bg,#fff);color:var(--text,#2c3e50);border:1px solid var(--border,#dee2e6);align-self:flex-start;border-bottom-left-radius:3px}" +
      ".gp-cb-msg.user{background:var(--primary-light,#2980b9);color:#fff;align-self:flex-end;border-bottom-right-radius:3px}" +
      ".gp-cb-tip{margin-top:.4rem;font-size:.72rem;color:var(--text-light,#5d6d7e);border-top:1px dashed var(--border,#dee2e6);padding-top:.3rem}" +
      ".gp-cb-chips{display:flex;flex-wrap:wrap;gap:.35rem;padding:.5rem .7rem;background:var(--card-bg,#fff);border-top:1px solid var(--border,#dee2e6)}" +
      ".gp-cb-chip{background:var(--bg-alt,#eaf2f8);color:var(--ink,#1a5276);border:1px solid var(--border,#cfe0ee);border-radius:999px;" +
      "padding:.3rem .65rem;font-size:.76rem;cursor:pointer;font-weight:500}.gp-cb-chip:hover{background:#d8e8f4}" +
      ".gp-cb-form{display:flex;gap:.4rem;padding:.6rem;background:var(--card-bg,#fff);border-top:1px solid var(--border,#dee2e6)}" +
      ".gp-cb-input{flex:1;border:1px solid var(--border,#dee2e6);border-radius:999px;padding:.55rem .9rem;font-size:.9rem;outline:none;background:var(--card-bg,#fff);color:var(--text,#2c3e50)}" +
      ".gp-cb-input:focus{border-color:var(--primary-light,#2980b9)}" +
      ".gp-cb-send{background:var(--primary,#1a5276);color:#fff;border:none;border-radius:50%;width:38px;height:38px;cursor:pointer;font-size:1rem}" +
      ".gp-cb-send:hover{background:var(--primary-light,#2980b9)}" +
      "@media(max-width:560px){.gp-cb-launch-txt{display:none}}";
    d.head.appendChild(s);
  }

  w.GPSimbolos = simbolos;      // o autoteste escreve os símbolos do mesmo jeito
  w.GPChatbot = {
    init: function (cfg) {
      state.cfg = cfg || {};
      state.docs = []; state.df = {}; state.N = 0;
      buildIndex(state.cfg);
      if (!state.ui) build();
      return this;
    },
    ask: function (q) { return answer(q); }   // exposto p/ testes
  };
})(window, document);
