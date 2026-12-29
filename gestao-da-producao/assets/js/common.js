/* ============================================================
   common.js — comportamentos compartilhados do pack
   Sidebar scroll-spy · menu mobile · acordeão · tabs · flip-cards
   · GPProgress (localStorage) usado pelo index.html
   Auto-inicializa no DOMContentLoaded.
   ============================================================ */
(function (w, d) {
  "use strict";

  /* ---------- ApexCharts: defaults por tema ----------
     Vale para TODOS os gráficos do pack: rótulos de eixo, legenda, tooltip e
     título acompanham o tema; fundo transparente (mostra o card). As cores das
     séries continuam vindo de cada gráfico (colors:[...]). */
  var GP_DARK = (d.documentElement.getAttribute("data-gp-dark") !== "0"); // origem: theme.js do GP seta data-gp-dark no <html> (roda antes, no <head>)
  w.Apex = GP_DARK ? {
    chart: { background: "transparent", foreColor: "#ede9e1", fontFamily: "inherit" },
    theme: { mode: "dark" },
    grid: { borderColor: "#332d24" },
    tooltip: { theme: "dark" },
    legend: { labels: { colors: "#ede9e1" } },
    dataLabels: { style: { colors: ["#f4f0e8"] } },
    title: { style: { color: "#ede9e1", fontSize: "15px" } }
  } : {
    /* alto contraste claro AAA: rótulos pretos, acentos bronze escuro */
    chart: { background: "transparent", foreColor: "#1a1a1a", fontFamily: "inherit" },
    theme: { mode: "light" },
    colors: ["#6e4a1f", "#1c4f8a", "#1f7a4d", "#b3261e", "#444455", "#4d3a00"],
    grid: { borderColor: "rgba(0,0,0,.18)" },
    tooltip: { theme: "light" },
    legend: { labels: { colors: "#1a1a1a" } },
    dataLabels: { style: { colors: ["#000000"] } },
    title: { style: { color: "#000000", fontSize: "15px" } }
  };

  /* ---------- ApexCharts: lazy-render ----------
     Adia o render de cada gráfico até o container se aproximar da viewport
     (margem de 300px). Chamadas feitas antes do render (updateSeries etc.,
     comuns nas calculadoras) entram numa fila e são aplicadas após montar. */
  (function () {
    if (!w.ApexCharts || !("IntersectionObserver" in w)) return;
    var Real = w.ApexCharts;
    var METHODS = ["updateSeries", "updateOptions", "appendData", "appendSeries", "toggleSeries",
                   "showSeries", "hideSeries", "resetSeries", "zoomX", "dataURI",
                   "addPointAnnotation", "addXaxisAnnotation", "addYaxisAnnotation",
                   "removeAnnotation", "clearAnnotations"];
    var instancias = [];
    function Lazy(el, opts) { this._el = el; this._opts = opts; this._real = null; this._queue = []; this._wanted = false; instancias.push(this); }
    Lazy.prototype._mount = function () {
      if (this._real || !this._el) return;
      this._real = new Real(this._el, this._opts);
      this._real.render();
      var r = this._real, q = this._queue; this._queue = [];
      q.forEach(function (c) { try { r[c.m].apply(r, c.a); } catch (e) {} });
    };
    Lazy.prototype.render = function () {
      var self = this;
      if (self._wanted || !self._el) return Promise.resolve();
      self._wanted = true;
      var rect = self._el.getBoundingClientRect();
      if (rect.top < w.innerHeight + 300 && rect.bottom > -300) { self._mount(); return Promise.resolve(); }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { io.disconnect(); self._mount(); } });
      }, { rootMargin: "300px" });
      io.observe(self._el);
      return Promise.resolve();
    };
    Lazy.prototype.destroy = function () { if (this._real) this._real.destroy(); };
    METHODS.forEach(function (m) {
      Lazy.prototype[m] = function () {
        if (this._real) return this._real[m].apply(this._real, arguments);
        this._queue.push({ m: m, a: arguments });
      };
    });
    /* monta tudo de uma vez: usado na impressão (gráficos saem no papel)
       e pelo smoke_test (contagem determinística) */
    function montarTudo() { instancias.forEach(function (i) { try { i._mount(); } catch (e) {} }); }
    w.addEventListener("beforeprint", montarTudo);
    w.__gpMountCharts = montarTudo;
    w.ApexCharts = Lazy;
  })();

  /* ---------- Progresso (localStorage) ---------- */
  var KEY = "gp_progresso_v2";
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  var GPProgress = {
    markComplete: function (aula) { var o = load(); o[aula] = true; save(o); },
    unmark: function (aula) { var o = load(); delete o[aula]; save(o); },
    isComplete: function (aula) { return !!load()[aula]; },
    toggle: function (aula) { this.isComplete(aula) ? this.unmark(aula) : this.markComplete(aula); return this.isComplete(aula); },
    completed: function () { var mapa = load(); return Object.keys(mapa).filter(function (k) { return /^[1-9]\d*$/.test(k) && +k <= 14 && !!mapa[k]; }).length; },
    all: function () { return load(); }
  };
  w.GPProgress = GPProgress;

  /* ---------- Sidebar scroll-spy ---------- */
  function initScrollSpy() {
    var links = d.querySelectorAll(".sidebar nav a[data-section]");
    if (!links.length) return;
    var map = {};
    links.forEach(function (a) {
      var sec = d.getElementById(a.getAttribute("data-section"));
      if (sec) map[a.getAttribute("data-section")] = a;
      a.addEventListener("click", function (e) {
        if (sec) { e.preventDefault(); sec.scrollIntoView({ behavior: "smooth" }); closeMenu(); }
      });
    });
    var am = (location.pathname || "").match(/aula(\d{1,2})/i); // p/ "retomar de onde parou"
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (l) { l.classList.remove("active"); });
          var act = map[en.target.id]; if (act) act.classList.add("active");
          if (am) {
            try {
              var ls = JSON.parse(localStorage.getItem("gp_lastsec_v1")) || {};
              ls[+am[1]] = en.target.id;
              localStorage.setItem("gp_lastsec_v1", JSON.stringify(ls));
            } catch (e) {}
          }
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px", threshold: 0 });
    d.querySelectorAll(".content section[id]").forEach(function (s) { obs.observe(s); });
  }

  /* ---------- Menu mobile ---------- */
  function closeMenu() { var sb = d.querySelector(".sidebar"); if (sb) sb.classList.remove("open"); }
  function initMenu() {
    var sb = d.querySelector(".sidebar");
    if (!sb) return;
    var btn = d.querySelector(".menu-toggle");
    if (!btn) {
      btn = d.createElement("button");
      btn.className = "menu-toggle"; btn.setAttribute("aria-label", "Menu"); btn.innerHTML = "☰";
      d.body.appendChild(btn);
    }
    btn.addEventListener("click", function () { sb.classList.toggle("open"); });
    d.addEventListener("click", function (e) {
      if (w.innerWidth <= 1024 && sb.classList.contains("open") &&
          !sb.contains(e.target) && !btn.contains(e.target)) closeMenu();
    });
  }

  /* ---------- Acordeão ---------- */
  function initAccordion() {
    d.querySelectorAll(".accordion .acc-head").forEach(function (h) {
      h.addEventListener("click", function () { h.closest(".acc-item").classList.toggle("open"); });
    });
  }

  /* ---------- Tabs ---------- */
  function initTabs() {
    d.querySelectorAll(".tabs").forEach(function (grp) {
      var heads = grp.querySelectorAll(".tab-head");
      var panels = grp.querySelectorAll(".tab-panel");
      heads.forEach(function (h) {
        h.addEventListener("click", function () {
          heads.forEach(function (x) { x.classList.remove("active"); });
          panels.forEach(function (x) { x.classList.remove("active"); });
          h.classList.add("active");
          var t = grp.querySelector('.tab-panel[data-tab="' + h.getAttribute("data-tab") + '"]');
          if (t) t.classList.add("active");
        });
      });
    });
  }

  /* ---------- Flip-cards ---------- */
  function initFlip() {
    d.querySelectorAll(".flip-card").forEach(function (c) {
      c.addEventListener("click", function () { c.classList.toggle("flipped"); });
    });
  }

  /* ---------- Tooltip das referências ----------
     Ao passar o mouse (ou tocar) num <sup class="ref">[n]</sup>, mostra a
     referência completa correspondente da lista em ".refs ol". Suporta
     grupos como [1][2]. Auto-desativa em páginas sem referências. */
  function initRefTips() {
    var list = d.querySelectorAll(".refs ol > li");
    var sups = d.querySelectorAll("sup.ref");
    if (!list.length || !sups.length) return;

    var tip = d.createElement("div");
    tip.className = "gp-ref-tip";
    d.body.appendChild(tip);

    function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
    function contentFor(sup) {
      var nums = sup.textContent.match(/\d+/g) || [];
      var html = "";
      nums.forEach(function (n) {
        var li = list[parseInt(n, 10) - 1];
        if (li) html += '<div class="gp-ref-item"><span class="gp-ref-n">[' + n + ']</span>' +
                        esc(li.textContent.replace(/\s+/g, " ").trim()) + "</div>";
      });
      return html;
    }
    function show(sup) {
      var html = contentFor(sup);
      if (!html) return false;
      tip.innerHTML = html;
      tip.classList.add("show");
      var r = sup.getBoundingClientRect();
      var tw = Math.min(380, w.innerWidth - 24);
      tip.style.maxWidth = tw + "px";
      var x = Math.max(12, Math.min(r.left - 20, w.innerWidth - tw - 12));
      tip.style.left = x + "px";
      var top = r.top - tip.offsetHeight - 10;
      if (top < 8) top = r.bottom + 10;
      tip.style.top = top + "px";
      return true;
    }
    function hide() { tip.classList.remove("show"); }
    var pinned = null; // clique fixa o balão (essencial no toque/mobile)

    sups.forEach(function (sup) {
      sup.setAttribute("tabindex", "0");                 // acessível por teclado
      sup.setAttribute("aria-label", "Ver referência " + sup.textContent);
      sup.addEventListener("mouseenter", function () { if (!pinned) show(sup); });
      sup.addEventListener("mouseleave", function () { if (!pinned) hide(); });
      sup.addEventListener("focus", function () { if (!pinned) show(sup); });
      sup.addEventListener("blur", function () { if (!pinned) hide(); });
      sup.addEventListener("click", function (e) { // toque (mobile): fixa/solta
        e.stopPropagation();
        if (pinned === sup) { pinned = null; hide(); return; }
        if (show(sup)) pinned = sup;
      });
    });
    d.addEventListener("click", function () { if (pinned) { pinned = null; } hide(); });
    d.addEventListener("scroll", function () {
      if (pinned) show(pinned); else hide();             // fixado acompanha a rolagem
    }, true);
    d.addEventListener("keydown", function (e) { if (e.key === "Escape") { pinned = null; hide(); } });
  }

  /* ---------- Barra de progresso de leitura (aulas) ---------- */
  function initReadBar() {
    if (!d.querySelector(".layout .content")) return;
    var bar = d.createElement("div");
    bar.className = "gp-readbar";
    d.body.appendChild(bar);
    function upd() {
      var h = d.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? (h.scrollTop || d.body.scrollTop) / max * 100 : 0) + "%";
    }
    w.addEventListener("scroll", upd, { passive: true });
    w.addEventListener("resize", upd, { passive: true });
    upd();
  }

  /* ---------- Atalhos de teclado do player ----------
     K = tocar/pausar · ←/→ = trecho anterior/seguinte
     (espaço também pausa, mas só enquanto está tocando, para não
     roubar a rolagem da página de quem lê sem áudio) */
  function initKeys() {
    d.addEventListener("keydown", function (e) {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      var t = e.target || {};
      var tag = (t.tagName || "").toUpperCase();
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || t.isContentEditable) return;
      var play = d.querySelector(".gp-n-play");
      if (!play) return;
      var tocando = play.textContent === "⏸";
      if (e.key === "k" || e.key === "K" || (e.key === " " && tocando)) {
        e.preventDefault(); play.click();
      } else if (e.key === "ArrowLeft") {
        var p = d.querySelector(".gp-n-prev"); if (p) { e.preventDefault(); p.click(); }
      } else if (e.key === "ArrowRight") {
        var x = d.querySelector(".gp-n-next"); if (x) { e.preventDefault(); x.click(); }
      }
    });
  }

  /* ---------- Download do áudio completo da aula (podcast) ----------
     O card só fica se o MP3 existir de verdade: o APK Android não embute os
     _completo.mp3 (duplicariam a narração por trecho e dobrariam o APK; a
     narração continua 100% offline). A sonda <audio> funciona em file:// e
     https:// igualmente. */
  function initAudioLink() {
    var grid = d.querySelector(".materiais-grid");
    var m = (location.pathname || "").match(/aula(\d{1,2})/i);
    if (!grid || !m) return;
    var nn = ("0" + m[1]).slice(-2);
    var src = "audio/" + (d.body.dataset.podcast || "aula" + nn + "_completo.mp3");
    var card = d.createElement("div");
    card.className = "material-card";
    card.innerHTML = '🎧 <a href="' + src + '" download="GestaoProducao-Aula' + nn + '.mp3">Baixar o áudio da aula (MP3)</a>';
    grid.appendChild(card);
    try {
      var probe = d.createElement("audio");
      probe.preload = "metadata";
      probe.onerror = function () { if (card.parentNode) card.parentNode.removeChild(card); };
      probe.src = src;
    } catch (e) {}
  }

  /* ---------- Retomar a leitura de onde parou (posição de rolagem) ---------- */
  function initScrollResume() {
    var m = (location.pathname || "").match(/aula(\d{1,2})/i);
    if (!m) return;
    var key = "gp_scroll_a" + (+m[1]);
    var t;
    w.addEventListener("scroll", function () {
      clearTimeout(t);
      t = setTimeout(function () { try { localStorage.setItem(key, Math.round(w.scrollY || 0)); } catch (e) {} }, 400);
    }, { passive: true });
    if (!location.hash) {
      var y = 0; try { y = +localStorage.getItem(key) || 0; } catch (e) {}
      if (y > 400) w.setTimeout(function () { w.scrollTo(0, y); }, 80);
    }
  }

  /* ---------- Lightbox das figuras (svg[role="img"]): ampliar para ler ----------
     Toque/clique abre a figura em tela cheia com zoom (＋/−) e pan por arrasto
     nativo (overflow). Essencial no celular, onde os diagramas ficam pequenos.
     (portado do pack MC, rodada do APK) */
  function initFigZoom() {
    var svgs = d.querySelectorAll('svg[role="img"]');
    if (!svgs.length) return;
    var css = d.createElement("style");
    css.textContent =
      'svg[role="img"]{cursor:zoom-in}' +
      ".gp-fig-ov{position:fixed;inset:0;z-index:9990;background:rgba(10,9,8,.97);display:flex;flex-direction:column}" +
      ".gp-fig-bar{display:flex;gap:.5rem;align-items:center;padding:.55rem .8rem}" +
      ".gp-fig-hint{flex:1;font-size:.8rem;color:var(--text-light,#bdb5a6);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
      ".gp-fig-bar button{background:var(--card-bg,#1c1916);color:var(--text,#ede9e1);border:1px solid var(--border,#332d24);" +
      "border-radius:10px;min-width:44px;height:40px;font-size:1.05rem;cursor:pointer;flex:none}" +
      ".gp-fig-wrap{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:0 .8rem .8rem}" +
      ".gp-fig-wrap svg{display:block;margin:0 auto;height:auto;cursor:default;background:var(--bg-alt,#181614);border-radius:12px}";
    d.head.appendChild(css);
    var ZOOMS = [100, 160, 240, 350];
    function open(svg) {
      var z = 0;
      var ov = d.createElement("div"); ov.className = "gp-fig-ov";
      var bar = d.createElement("div"); bar.className = "gp-fig-bar";
      var hint = d.createElement("span"); hint.className = "gp-fig-hint";
      hint.textContent = svg.getAttribute("aria-label") || "Figura ampliada";
      var bMinus = d.createElement("button"); bMinus.textContent = "−"; bMinus.setAttribute("aria-label", "Reduzir");
      var bPlus = d.createElement("button"); bPlus.textContent = "＋"; bPlus.setAttribute("aria-label", "Ampliar");
      var bClose = d.createElement("button"); bClose.textContent = "✕"; bClose.setAttribute("aria-label", "Fechar");
      bar.appendChild(hint); bar.appendChild(bMinus); bar.appendChild(bPlus); bar.appendChild(bClose);
      var wrap = d.createElement("div"); wrap.className = "gp-fig-wrap";
      var big = svg.cloneNode(true);
      big.removeAttribute("role");
      big.style.display = "block";   /* a versão de celular dos gráficos vem com display:none no próprio desenho */
      var vb = (svg.getAttribute("viewBox") || "0 0 1 1").split(/[ ,]+/);
      if (w.innerWidth < 700 && +vb[2] > 1.3 * +vb[3]) { z = 2; }   /* no celular, largura inteira é o tamanho que já não dava para ler */
      wrap.appendChild(big);
      ov.appendChild(bar); ov.appendChild(wrap);
      d.body.appendChild(ov);
      function apply() { big.style.width = ZOOMS[z] + "%"; big.style.maxWidth = "none"; big.style.minWidth = "0"; }
      apply();
      bPlus.addEventListener("click", function () { if (z < ZOOMS.length - 1) { z++; apply(); } });
      bMinus.addEventListener("click", function () { if (z > 0) { z--; apply(); } });
      function esc(e) { if (e.key === "Escape") shut(); }
      function shut() { if (ov.parentNode) ov.parentNode.removeChild(ov); d.removeEventListener("keydown", esc); }
      bClose.addEventListener("click", shut);
      ov.addEventListener("click", function (e) { if (e.target === ov || e.target === wrap) shut(); });
      d.addEventListener("keydown", esc);
    }
    Array.prototype.forEach.call(svgs, function (svg) {
      svg.setAttribute("tabindex", "0");
      svg.addEventListener("click", function () { open(svg); });
      svg.addEventListener("keydown", function (e) { if (e.key === "Enter") open(svg); });
      var t = svg.querySelector("title");
      if (!t) {
        t = d.createElementNS("http://www.w3.org/2000/svg", "title");
        t.textContent = "Toque para ampliar";
        svg.insertBefore(t, svg.firstChild);
      }
    });
  }

  /* ---------- Skip link (leitor de tela/teclado): pular para o conteúdo ----------
     Primeiro elemento focável de TODAS as páginas; invisível até receber foco.
     (portado do pack MC) */
  function initSkipLink() {
    if (d.querySelector(".gp-skip")) return;
    var s = d.createElement("style");
    s.textContent =
      ".gp-skip{position:fixed;left:-9999px;top:0;z-index:10020;background:var(--primary,#262119);" +
      "color:#ffffff;font-weight:700;padding:.6rem 1.1rem;border:2px solid var(--accent,#c98f4f);" +
      "border-radius:0 0 12px 0;text-decoration:none}" +
      ".gp-skip:focus{left:0}";
    d.head.appendChild(s);
    var a = d.createElement("a");
    a.className = "gp-skip";
    a.href = "#";
    a.textContent = "Pular para o conteúdo";
    a.addEventListener("click", function (e) {
      e.preventDefault();
      /* alvo: <main> (aulas) → view ativa do hub (index) → .wrap (auxiliares) → .folha (resumos) */
      var alvo = d.querySelector("main") || d.querySelector(".hub-view.active") ||
                 d.querySelector(".wrap") || d.querySelector(".folha") || d.body;
      alvo.setAttribute("tabindex", "-1");
      alvo.focus();
      try { alvo.scrollIntoView(); } catch (err) {}
    });
    d.body.insertBefore(a, d.body.firstChild);
  }

  /* ---------- "Voltar ao pack" sempre à mão no celular ----------
     O link da sidebar fica atrás do menu ☰ no mobile; este botão ← fixo fica
     ao lado do ☰ (mesma família visual), em toda página que tem o link.
     Layout do MC (Bloco 7 do APLICAR-MELHORIAS-DO-MC-2026-06-10.md). */
  function initBackToPack() {
    var back = d.querySelector(".sidebar .back");
    if (!back || d.querySelector(".gp-back-fab")) return;
    var s = d.createElement("style");
    s.textContent =
      ".gp-back-fab{display:none}" +
      "@media (max-width:1024px){.gp-back-fab{display:flex;align-items:center;justify-content:center;" +
      "position:fixed;top:14px;left:66px;z-index:60;width:44px;height:44px;" +
      "background:var(--primary,#262119);color:#fff;border:1px solid var(--border,#332d24);" +
      "border-radius:var(--radius-sm,10px);font-size:1.25rem;text-decoration:none;" +
      "box-shadow:0 4px 14px rgba(0,0,0,.3)}}";
    d.head.appendChild(s);
    var a = d.createElement("a");
    a.className = "gp-back-fab";
    a.href = back.getAttribute("href");
    a.setAttribute("aria-label", "Voltar ao pack");
    a.textContent = "←";
    d.body.appendChild(a);
  }

  d.addEventListener("DOMContentLoaded", function () {
    initSkipLink();
    initScrollSpy(); initMenu(); initAccordion(); initTabs(); initFlip(); initRefTips();
    initReadBar(); initKeys(); initAudioLink(); initScrollResume(); initFigZoom(); initBackToPack();
  });
})(window, document);
