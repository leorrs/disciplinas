/* ============================================================
   GPTheme — tema do pack escolhido na index, válido em todas as páginas.
   Guarda a escolha em localStorage e aplica nas variáveis CSS do :root.
   Carregue no <head> (após blueprint.css) para aplicar antes de pintar.

   Temas CLAROS definem só a marca (primary/accent/ink); as superfícies
   caem nos padrões claros do :root. Temas ESCUROS definem também
   fundo, cartões, texto e borda. Ao trocar de escuro p/ claro, as
   variáveis não usadas são removidas (voltam ao padrão claro).
   ============================================================ */
(function (w, d) {
  "use strict";
  var KEY = "gp_tema_v3";
  var DEFAULT = "escuro";   // tema único do pack

  var MANAGED = ["--primary","--primary-light","--primary-dark","--ink",
                 "--accent","--accent-light","--bg","--bg-alt","--card-bg",
                 "--text","--text-light","--border"];

  function L(primary, pl, pd, accent, al) {  // tema claro: ink = primary
    return { "--primary":primary, "--primary-light":pl, "--primary-dark":pd,
             "--ink":primary, "--accent":accent, "--accent-light":al };
  }
  function D(primary, pl, pd, ink, accent, al, bg, bgAlt, card, text, tl, border) {
    return { "--primary":primary, "--primary-light":pl, "--primary-dark":pd,
             "--ink":ink, "--accent":accent, "--accent-light":al,
             "--bg":bg, "--bg-alt":bgAlt, "--card-bg":card,
             "--text":text, "--text-light":tl, "--border":border };
  }

  var THEMES = [
    // Aço & Ultrassom (Integridade Estrutural e Inspeção): grafite profundo como chrome e
    // fundos; ciano frio como acento, usado com parcimônia.
    { id:"escuro", nome:"Aço & Ultrassom", dark:true,
      vars:D("#1f2a31","#2a3841","#12181c","#f3f7f9","#7fd1e8","#b6e6f4",
             "#111418","#161a20","#1b2026","#e7eaef","#aeb6c1","#313a45") },
    // Alto contraste (claro): acessibilidade AAA — preto sobre branco, dourado
    // escurecido p/ ≥7:1 (#6b5100 = 7,5:1; #7a5c00 só em hover/realce).
    // Overrides extras: [data-gp-tema="contraste-claro"] no fim do blueprint.css.
    { id:"contraste-claro", nome:"Alto contraste (claro)", dark:false,
      vars:D("#14142a","#2a2a4a","#000000","#000000","#6b5100","#7a5c00",
             "#ffffff","#f2f2ec","#ffffff","#000000","#1f1f2e","#000000") },
    // Alto contraste (escuro): preto puro, branco puro, dourado saturado
    // (#ffd75e ≈ 15:1 sobre preto); bordas claras fortes p/ separar superfícies.
    { id:"contraste-escuro", nome:"Alto contraste (escuro)", dark:true,
      vars:D("#0a0a0a","#1a1a1a","#000000","#ffffff","#ffd75e","#ffe28a",
             "#000000","#0d0d0d","#101010","#ffffff","#e6e6f0","#9a9ab8") }
  ];

  function find(id) {
    for (var i = 0; i < THEMES.length; i++) if (THEMES[i].id === id) return THEMES[i];
    return THEMES[0];
  }
  function read() {
    try { return localStorage.getItem(KEY) || DEFAULT; } catch (e) { return DEFAULT; }
  }
  function apply(id) {
    var t = find(id), root = d.documentElement, v = t.vars;
    for (var i = 0; i < MANAGED.length; i++) {
      var k = MANAGED[i];
      if (v[k] !== undefined) root.style.setProperty(k, v[k]);
      else root.style.removeProperty(k);   // volta ao padrão claro do :root
    }
    root.setAttribute("data-gp-tema", t.id);
    root.setAttribute("data-gp-dark", t.dark ? "1" : "0");
  }

  // aplica imediatamente (script roda no <head>, antes do paint)
  apply(read());

  w.GPTheme = {
    themes: THEMES,
    get: read,
    isDark: function (id) { return find(id || read()).dark; },
    set: function (id) {
      try { localStorage.setItem(KEY, id); } catch (e) {}
      apply(id);
      try { w.dispatchEvent(new CustomEvent("gp-tema", { detail: id })); } catch (e) {}
      return id;
    }
  };
})(window, document);
