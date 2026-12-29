/* ============================================================
   common.js — comportamentos compartilhados do pack
   Sidebar scroll-spy · menu mobile · acordeão · tabs · flip-cards
   · GPProgress (localStorage) usado pelo index.html
   Auto-inicializa no DOMContentLoaded.
   ============================================================ */
(function (w, d) {
  "use strict";

  /* ---------- ApexCharts: tema escuro global ----------
     Vale para TODOS os gráficos do pack: rótulos de eixo, legenda, tooltip e
     título saem claros; fundo transparente (mostra o card). As cores das
     séries continuam vindo de cada gráfico (colors:[...]).

     RÓTULO DE VALOR FORA DA BARRA, e isto é do pack inteiro, não de uma aula.
     Dentro da barra o rótulo é impossível de garantir: a tinta da barra é
     escolhida por gráfico, muda de aula para aula, e a mesma tinta clara que
     serve no cinza-azulado (#9aa3af, 2,31:1) some no âmbar (#d8a23a, 2,08:1) —
     medido, e bem abaixo do mínimo de 4,5:1. Com `position:'top'` o número sai
     para CIMA da barra, onde o fundo é o cartão do tema, o mesmo fundo que já
     sustenta todo o texto da página nos três temas. Assim o par medido deixa
     de depender da cor da série, e as doze aulas da fase 3 nascem certas sem
     ninguém precisar lembrar disso.
     Nota para quem for mexer: `offsetY` vale para todo tipo de gráfico, e
     `position:'top'` só faz sentido em barra VERTICAL; barra horizontal, se
     alguma aula usar, precisa do seu próprio ajuste.

     TÍTULO DE GRÁFICO NÃO USE A OPÇÃO `title` DAQUI. O ApexCharts desenha o
     título como <text> dentro do SVG e NÃO quebra linha: no celular a tela do
     gráfico tem ~300px e quatro dos seis títulos do pack eram clipados (o pior
     pedia 508px). No fix round 2 todos saíram para um
     <h4 class="chart-titulo"> ACIMA do gráfico, no HTML, onde quebram linha,
     são lidos por leitor de tela e entram no teste de contraste como texto de
     página. O `title.style` abaixo fica só como rede, para o caso de alguma
     aula futura insistir. */
  var GP_DARK = (d.documentElement.getAttribute("data-gp-dark") !== "0"); // theme.js roda antes
  w.Apex = GP_DARK ? {
    chart: { background: "transparent", foreColor: "#b8b9cc", fontFamily: "inherit" },
    theme: { mode: "dark" },
    grid: { borderColor: "rgba(255,255,255,.07)" },
    tooltip: { theme: "dark" },
    legend: { labels: { colors: "#b8b9cc" } },
    plotOptions: { bar: { dataLabels: { position: "top" } } },
    dataLabels: { offsetY: -20, style: { colors: ["#f2f4f7"] } },
    title: { style: { color: "#e6e9ed", fontSize: "15px" } }
  } : {
    /* alto contraste claro: rótulos pretos, séries em tons AAA */
    chart: { background: "transparent", foreColor: "#1f1f2e", fontFamily: "inherit" },
    theme: { mode: "light" },
    colors: ["#6b5100", "#1c4f8a", "#1f7a4d", "#b3261e", "#444455", "#4d3a00"],
    grid: { borderColor: "rgba(0,0,0,.18)" },
    tooltip: { theme: "light" },
    legend: { labels: { colors: "#1f1f2e" } },
    plotOptions: { bar: { dataLabels: { position: "top" } } },
    dataLabels: { offsetY: -20, style: { colors: ["#000000"] } },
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
    /* o catch existe porque um gráfico quebrado não pode derrubar a página, mas
       engolir o erro em silêncio já deixou cinco gráficos vazios passarem pelo
       smoke_test sem uma linha de aviso. Agora ele reclama no console, que é
       onde o smoke_test escuta. */
    function montarTudo() {
      instancias.forEach(function (i) {
        try { i._mount(); }
        catch (e) { try { console.error("gráfico não montou (" + ((i._el && i._el.id) || "?") + "): " + e.message); } catch (e2) {} }
      });
    }
    w.addEventListener("beforeprint", montarTudo);
    w.__gpMountCharts = montarTudo;
    w.ApexCharts = Lazy;
  })();

  /* ---------- Progresso (localStorage) ---------- */
  var KEY = "pb_progresso_v1";   /* namespaceado por disciplina (evita colisão com outros packs) */
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  var GPProgress = {
    markComplete: function (aula) { var o = load(); o[aula] = true; save(o); },
    unmark: function (aula) { var o = load(); delete o[aula]; save(o); },
    isComplete: function (aula) { return !!load()[aula]; },
    toggle: function (aula) { this.isComplete(aula) ? this.unmark(aula) : this.markComplete(aula); return this.isComplete(aula); },
    completed: function () { return Object.keys(load()).length; },
    all: function () { return load(); }
  };
  w.GPProgress = GPProgress;

  /* ---------- Copiar para a área de transferência ----------
     Usado pelo comprovante (endereço e assunto do e-mail) e pelo backup do
     progresso. navigator.clipboard exige contexto seguro e não existe em
     file://, então o caminho de baixo (textarea fora da tela + execCommand)
     não é luxo: é o que funciona no pack instalado e no ZIP aberto do disco.
     Devolve o resultado por callback, para a página dar retorno visual. */
  function copiar(texto, aoOk, aoFalhar) {
    var txt = String(texto == null ? "" : texto);
    function ok() { if (aoOk) aoOk(); }
    function falhou() { if (aoFalhar) aoFalhar(); }
    function reserva() {
      try {
        var ta = d.createElement("textarea");
        ta.value = txt;
        ta.setAttribute("readonly", "readonly");
        ta.style.position = "fixed"; ta.style.left = "-9999px"; ta.style.top = "0";
        d.body.appendChild(ta);
        ta.select(); ta.setSelectionRange(0, txt.length);   /* iOS ignora só o select() */
        var deu = false;
        try { deu = d.execCommand("copy"); } catch (e) { deu = false; }
        d.body.removeChild(ta);
        deu ? ok() : falhou();
      } catch (e) { falhou(); }
    }
    if (w.navigator && w.navigator.clipboard && w.navigator.clipboard.writeText) {
      try { w.navigator.clipboard.writeText(txt).then(ok, reserva); return; } catch (e) {}
    }
    reserva();
  }
  w.GPCopiar = copiar;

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
    var am = (location.pathname || "").match(/aula(\d{1,2})/i); // p/ "retomar" do hub
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (l) { l.classList.remove("active"); });
          var act = map[en.target.id]; if (act) act.classList.add("active");
          if (am) {
            try {
              var ls = JSON.parse(localStorage.getItem("pb_lastsec_v1")) || {};
              ls[+am[1]] = en.target.id;
              ls.__last = { a: +am[1], sec: en.target.id };   // p/ botão "retomar" do hub
              localStorage.setItem("pb_lastsec_v1", JSON.stringify(ls));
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

  /* ---------- Referências: tooltip flutuante no [n] ----------
     Lê a lista numerada de sec-refs e mostra a referência completa num
     balão (.gp-ref-tip) ao passar o mouse sobre cada <sup class="ref">[n]</sup>.
     No toque (mobile), o clique fixa/solta o balão. Nada a configurar por aula. */
  function initRefs() {
    var items = d.querySelectorAll(".refs ol li");
    if (!items.length) return;
    var tip = d.createElement("div");
    tip.className = "gp-ref-tip";
    d.body.appendChild(tip);
    var pinned = null;

    function fill(s) {
      var nums = (s.textContent || "").match(/\d+/g);
      if (!nums) return false;
      tip.innerHTML = "";
      var ok = false;
      nums.forEach(function (n) {
        var li = items[+n - 1];
        if (!li) return;
        var row = d.createElement("div");
        row.textContent = "[" + n + "] " + li.textContent.trim().replace(/\s+/g, " ");
        tip.appendChild(row);
        ok = true;
      });
      return ok;
    }
    function place(s) {
      var r = s.getBoundingClientRect();
      var tw = tip.offsetWidth, th = tip.offsetHeight;
      var x = Math.min(Math.max(8, r.left - 12), w.innerWidth - tw - 16);
      var y = r.top - th - 10;
      if (y < 8) y = r.bottom + 10;
      tip.style.left = (x + w.scrollX) + "px";
      tip.style.top = (y + w.scrollY) + "px";
    }
    function show(s) { if (fill(s)) { place(s); tip.classList.add("show"); return true; } return false; }
    function hide() { tip.classList.remove("show"); }

    d.querySelectorAll("sup.ref").forEach(function (s) {
      s.setAttribute("tabindex", "0");                              // acessível por teclado
      s.setAttribute("aria-label", "Ver referência " + s.textContent);
      s.addEventListener("mouseenter", function () { if (!pinned) show(s); });
      s.addEventListener("mouseleave", function () { if (!pinned) hide(); });
      s.addEventListener("focus", function () { if (!pinned) show(s); });
      s.addEventListener("blur", function () { if (!pinned) hide(); });
      s.addEventListener("click", function (e) {
        e.stopPropagation();
        if (pinned === s) { pinned = null; hide(); return; }
        if (show(s)) pinned = s;
      });
    });
    d.addEventListener("click", function () { if (pinned) { pinned = null; hide(); } });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape") { pinned = null; hide(); } });
    w.addEventListener("scroll", function () { if (pinned) place(pinned); }, { passive: true });
  }

  /* ---------- Botão "concluir aula" dentro da própria aula ----------
     Injetado no bloco Materiais & Avaliação das páginas aulaNN.html.
     Usa o mesmo GPProgress do hub: marcar aqui reflete lá (e vice-versa).
     TRAVA: a aula só pode ser concluída com (1) o ÁUDIO ouvido até o fim, sem
     pular (pb_audio_done_aN), e (2) 100% no autoteste (pb_quiz_aN). */
  function quizFull(n) {
    var v = null; try { v = localStorage.getItem("pb_quiz_a" + n); } catch (e) {}
    if (!v) return false;
    var p = v.split("/");
    return p.length === 2 && p[0] === p[1] && +p[1] > 0;
  }
  function audioFull(n) {
    try { return localStorage.getItem("pb_audio_done_a" + n) === "1"; } catch (e) { return false; }
  }
  function initDoneButton() {
    var row = d.querySelector(".materiais .cta-row");
    var m = (location.pathname || "").match(/aula(\d{1,2})/i);
    if (!row || !m) return;
    var n = +m[1];
    var b = d.createElement("button");
    b.className = "btn gp-done-btn";
    function paint() {
      var done = GPProgress.isComplete(n);
      var aOK = audioFull(n), qOK = quizFull(n);
      var livre = done || (aOK && qOK);
      b.classList.toggle("is-done", done);
      b.classList.toggle("is-locked", !livre);
      if (done) { b.textContent = "✓ Aula concluída"; b.title = "Clique para desmarcar"; }
      else if (livre) { b.textContent = "Marcar aula como concluída"; b.title = "Áudio ouvido e autoteste 100%: pode concluir"; }
      else if (!aOK && d.body.hasAttribute("data-narracao-pendente")) { b.textContent = "Conclusão disponível após a publicação da narração"; b.title = "O autoteste já está disponível para estudo"; }
      else if (!aOK && !qOK) { b.textContent = "🔒 Ouça o áudio até o fim e faça o autoteste 100%"; b.title = "Faltam o áudio completo (sem pular) e o autoteste 100%"; }
      else if (!aOK) { b.textContent = "🔒 Ouça a aula inteira (sem pular) para finalizar"; b.title = "Use o player: ouça todos os trechos até o fim, sem pular"; }
      else { b.textContent = "🔒 Conclua o autoteste com 100% para finalizar"; b.title = "Acerte todas do Teste rápido (pode refazer quantas vezes quiser)"; }
    }
    b.addEventListener("click", function () {
      var aOK = audioFull(n), qOK = quizFull(n);
      if (!GPProgress.isComplete(n) && !(aOK && qOK)) {
        if (!qOK) { var az = d.querySelector("#autoteste"); if (az && az.scrollIntoView) az.scrollIntoView({ behavior: "smooth", block: "start" }); }
        else if (!aOK) { w.scrollTo({ top: 0, behavior: "smooth" }); var pl = d.querySelector(".gp-n-play"); if (pl) pl.focus(); }
        return;
      }
      GPProgress.toggle(n); paint();
    });
    d.addEventListener("mc-quiz-final", paint);
    d.addEventListener("mc-audio-final", paint);
    paint();
    row.appendChild(b);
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
      /* "▶" é o único estado parado: tocando o botão mostra "⏸" e, no modo de
         leitura sem voz (aparelho sem TTS e sem MP3), "📖". Comparar só com
         "⏸" deixava o espaço sem efeito justamente nesse modo. */
      var tocando = play.textContent !== "▶";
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
     O nome do arquivo salvo vai sem acento e sem espaço, para sobreviver a
     qualquer sistema de arquivos (e porque o aluno recebe o MP3 solto na
     pasta de downloads, longe do pack, e precisa saber de que curso é).
     O card só fica se o MP3 existir de verdade: o APK Android não embute os
     _completo.mp3 (duplicariam ~40 MB; a narração por trecho continua 100%
     offline). A sonda <audio> funciona em file:// e https:// igualmente. */
  function initAudioLink() {
    var grid = d.querySelector(".materiais .materiais-grid");
    var m = (location.pathname || "").match(/aula(\d{1,2})/i);
    if (!grid || !m || d.body.hasAttribute("data-narracao-pendente")) return;
    var nn = ("0" + m[1]).slice(-2);
    var src = "audio/aula" + nn + "_completo.mp3";
    var card = d.createElement("div");
    card.className = "material-card";
    card.innerHTML = '🎧 <a href="' + src + '" download="Bancadas-Aula' + nn + '.mp3">Baixar o áudio da aula (MP3)</a>';
    /* A sonda decide ANTES de mostrar, e não depois. Antes o cartão era anexado
       já visível e só saía no onerror: com o áudio ainda não gerado (é fase
       posterior), o aluno via por um instante a oferta de um arquivo que não
       existe, e o pedido saía como 404 no log — medido, 404 em
       aulas/audio/aulaNN_completo.mp3. Agora não pisca: aparece só se a sonda
       confirmar, e quando o MP3 for gerado ele volta sozinho, sem ninguém
       editar este arquivo. O `hidden` funciona porque o .material-card não
       declara display no CSS.
       (Anexar escondido em vez de anexar só depois NÃO preserva posição
       nenhuma: o hidden tira o elemento do fluxo, e este cartão é o último da
       grade de qualquer jeito. Fica assim porque mantém um caminho único de
       criação, não porque ordene algo.) */
    card.hidden = true;
    grid.appendChild(card);
    try {
      var probe = d.createElement("audio");
      probe.preload = "metadata";
      probe.onloadedmetadata = function () { card.hidden = false; };
      probe.onerror = function () { if (card.parentNode) card.parentNode.removeChild(card); };
      probe.src = src;
    } catch (e) {
      /* sem <audio> não há como sondar: mostra, que é melhor do que esconder um
         download que provavelmente existe */
      card.hidden = false;
    }
  }

  /* ---------- Retomar a leitura de onde parou (posição de rolagem) ---------- */
  function initScrollResume() {
    var m = (location.pathname || "").match(/aula(\d{1,2})/i);
    if (!m) return;
    var key = "pb_scroll_a" + (+m[1]);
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
     nativo (overflow). Essencial no celular, onde os diagramas ficam pequenos. */
  function initFigZoom() {
    var svgs = d.querySelectorAll('svg[role="img"]');
    if (!svgs.length) return;
    var css = d.createElement("style");
    css.textContent =
      'svg[role="img"]{cursor:zoom-in}' +
      ".gp-fig-ov{position:fixed;inset:0;z-index:9990;background:rgba(8,8,18,.97);display:flex;flex-direction:column}" +
      ".gp-fig-bar{display:flex;gap:.5rem;align-items:center;padding:.55rem .8rem}" +
      ".gp-fig-hint{flex:1;font-size:.8rem;color:var(--text-light,#b8b9cc);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
      ".gp-fig-bar button{background:var(--card-bg,#1d1d33);color:var(--text,#edeef6);border:1px solid var(--border,#2c2c48);" +
      "border-radius:10px;min-width:44px;height:40px;font-size:1.05rem;cursor:pointer;flex:none}" +
      ".gp-fig-wrap{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:0 .8rem .8rem}" +
      ".gp-fig-wrap svg{display:block;margin:0 auto;height:auto;cursor:default;background:var(--bg-alt,#171729);border-radius:12px}";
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
     Primeiro elemento focável de TODAS as páginas; invisível até receber foco. */
  function initSkipLink() {
    if (d.querySelector(".gp-skip")) return;
    var s = d.createElement("style");
    s.textContent =
      ".gp-skip{position:fixed;left:-9999px;top:0;z-index:10020;background:var(--primary,#1a1a2e);" +
      "color:#ffffff;font-weight:700;padding:.6rem 1.1rem;border:2px solid var(--accent,#6fb3e8);" +
      "border-radius:0 0 12px 0;text-decoration:none}" +
      ".gp-skip:focus{left:0}";
    d.head.appendChild(s);
    var a = d.createElement("a");
    a.className = "gp-skip";
    a.href = "#";
    a.textContent = "Pular para o conteúdo";
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var alvo = d.querySelector("main") || d.querySelector(".hub-view.active") || d.body;
      alvo.setAttribute("tabindex", "-1");
      alvo.focus();
      try { alvo.scrollIntoView(); } catch (err) {}
    });
    d.body.insertBefore(a, d.body.firstChild);
  }

  /* ---------- "Voltar ao pack" sempre à mão no celular ----------
     O link da sidebar fica atrás do menu ☰ no mobile; este botão ← fixo fica
     ao lado do ☰ (mesma família visual), em toda página que tem o link. */
  function initBackToPack() {
    var back = d.querySelector(".sidebar .back");
    if (!back || d.querySelector(".gp-back-fab")) return;
    var s = d.createElement("style");
    s.textContent =
      ".gp-back-fab{display:none}" +
      "@media (max-width:1024px){.gp-back-fab{display:flex;align-items:center;justify-content:center;" +
      "position:fixed;top:calc(14px + env(safe-area-inset-top,0px));" +
      "left:calc(66px + env(safe-area-inset-left,0px));z-index:60;width:44px;height:44px;" +
      "background:var(--primary,#1a1a2e);color:#fff;border:1px solid var(--border,#2c2c48);" +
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

  /* ---------- Tabela larga no celular ----------
     Uma tabela de 6 colunas não cabe em 390 px e, sem envelope, ela empurra
     a PÁGINA na horizontal (o texto todo passa a rolar de lado). Aqui cada
     tabela ganha um envelope que rola sozinho, e uma sombra na borda direita
     quando ainda há coluna escondida, para o aluno saber que dá para arrastar. */
  function initTabelaRolagem() {
    var tabelas = d.querySelectorAll("table.simple, .content table, .hub-view table");
    Array.prototype.forEach.call(tabelas, function (t) {
      var pai = t.parentNode;
      if (!pai || (pai.classList && pai.classList.contains("tabela-rolagem"))) return;
      var env = d.createElement("div");
      env.className = "tabela-rolagem";
      env.setAttribute("tabindex", "0");            /* rolável pelo teclado */
      env.setAttribute("role", "region");
      var cap = t.querySelector("caption");
      env.setAttribute("aria-label", cap ? cap.textContent.trim() : "Tabela, role para o lado");
      pai.insertBefore(env, t);
      env.appendChild(t);
      /* Sem largura mínima, uma tabela de 3 colunas espreme a coluna de texto
         a duas palavras por linha em vez de rolar. Com ela, a coluna respira e
         o aluno arrasta de lado (a sombra da borda avisa). Tabela de 1 ou 2
         colunas cabe na tela e fica como está. */
      var linha = t.querySelector("tr");
      var cols = linha ? linha.children.length : 0;
      if (cols >= 3) t.style.minWidth = Math.min(cols * 165, 760) + "px";
      var marca = function () {
        env.setAttribute("data-rola", env.scrollWidth - env.clientWidth > 4 ? "1" : "0");
      };
      marca();
      env.addEventListener("scroll", function () {
        env.setAttribute("data-rola",
          env.scrollWidth - env.clientWidth - env.scrollLeft > 4 ? "1" : "0");
      });
      w.addEventListener("resize", marca);
    });
  }

  /* ---------- Rótulo solto vira alvo do campo ----------
     Os simuladores das aulas usam <div class="field"><label>…</label><input>.
     Sem "for", tocar no rótulo não faz nada, e no celular o rótulo é a maior
     área disponível. Aqui cada rótulo órfão adota o campo seguinte. */
  function initRotulos() {
    Array.prototype.forEach.call(d.querySelectorAll("label"), function (lb) {
      if (lb.getAttribute("for") || lb.querySelector("input, select, textarea")) return;
      var alvo = lb.nextElementSibling;
      while (alvo && !/^(INPUT|SELECT|TEXTAREA)$/.test(alvo.tagName)) alvo = alvo.nextElementSibling;
      if (!alvo) return;
      if (!alvo.id) alvo.id = "gp-campo-" + Math.random().toString(36).slice(2, 8);
      lb.setAttribute("for", alvo.id);
    });
  }

  /* ---------- Aviso de versão nova do pack ----------
     Cache-first tem um preço: a página que já está no cache é a que aparece,
     mesmo com uma correção publicada no servidor. O aluno ficava com a versão
     velha até esvaziar o cache do navegador, que ninguém faz.
     Agora o sw.js avisa (postMessage {tipo:"pb-atualizado"}) no momento em que
     a versão nova assume o controle, e aqui vira um convite discreto. NÃO
     recarrega sozinho: o aluno pode estar no meio da narração ou de um
     autoteste, e perder isso seria pior que ver a versão antiga por mais um
     minuto. */
  function initAvisoAtualizacao() {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.addEventListener("message", function (e) {
      if (!e.data || e.data.tipo !== "pb-atualizado") return;
      if (d.querySelector(".gp-atualizou")) return;
      var box = d.createElement("div");
      box.className = "gp-atualizou";
      box.setAttribute("role", "status");
      box.style.cssText =
        "position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));" +
        "max-width:520px;margin:0 auto;z-index:60;background:var(--card-bg);color:var(--accent-light);" +
        /* dourado FIXO aqui era destaque emprestado da outra disciplina, e o
           fundo é var(--card-bg), que MUDA com o tema: sobre o branco do alto
           contraste claro o #d8a23a media 2,30:1. Com var(--accent) o token
           acompanha o tema e mede 7,49:1 lá e 7,25:1 no padrão. */
        /* e o irmão esquecido ao lado: a borda estava num literal escuro que
           media 1,51:1 sobre o #101010 do alto contraste ESCURO, onde a caixa
           perdia o contorno. --border é o token que o resto do pack usa para
           borda de cartão, e leva a 6,97:1 lá e 21:1 no claro. */
        "border:1px solid var(--border,#313a45);border-left:3px solid var(--accent,#6fb3e8);border-radius:10px;" +
        "padding:12px 14px;box-shadow:0 8px 28px rgba(0,0,0,.45);font-size:.94rem;" +
        "display:flex;gap:12px;align-items:center;flex-wrap:wrap";
      var txt = d.createElement("span");
      txt.style.flex = "1 1 220px";
      txt.textContent = "Há uma versão nova do pack. Recarregue quando puder.";
      var btn = d.createElement("button");
      btn.type = "button";
      btn.textContent = "Recarregar";
      btn.style.cssText =
        "min-height:36px;padding:6px 14px;border-radius:8px;border:1px solid var(--accent,#6fb3e8);" +
        "background:transparent;color:var(--accent,#6fb3e8);font:inherit;cursor:pointer";
      btn.addEventListener("click", function () { location.reload(); });
      var fechar = d.createElement("button");
      fechar.type = "button";
      fechar.setAttribute("aria-label", "Dispensar o aviso");
      fechar.textContent = "✕";
      fechar.style.cssText =
        "min-height:36px;min-width:36px;border:0;background:transparent;" +
        /* mesmo defeito do botão três linhas acima, e passou batido na rodada 2:
           cinza FIXO sobre var(--card-bg), que é BRANCO no alto contraste claro.
           O ✕ media 2,97:1 lá. --text-dim mede 12,37:1 no claro e 11,59:1 no
           escuro AC. TROCA CONSCIENTE: no tema padrão ele CAI de 5,52:1 para
           4,75:1, porque o --text-dim é mais escuro que o cinza antigo sobre o
           cartão escuro. Continua acima de 4,5, e vale a pena: 4,75 num tema
           onde já se enxergava, em troca de 12,37 no tema em que o ✕ sumia. */
        "color:var(--text-dim,#828b97);font:inherit;cursor:pointer";
      fechar.addEventListener("click", function () { box.remove(); });
      box.appendChild(txt); box.appendChild(btn); box.appendChild(fechar);
      d.body.appendChild(box);
    });
  }

  d.addEventListener("DOMContentLoaded", function () {
    initSkipLink(); initBackToPack();
    initScrollSpy(); initMenu(); initAccordion(); initTabs(); initFlip(); initRefs(); initDoneButton();
    initReadBar(); initKeys(); initAudioLink(); initScrollResume(); initFigZoom();
    initTabelaRolagem(); initRotulos(); initAvisoAtualizacao();
  });
})(window, document);
