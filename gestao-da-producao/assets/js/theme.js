/* ============================================================
   GPTheme — tema do pack escolhido na index, válido em todas as páginas.
   Guarda a escolha em localStorage e aplica nas variáveis CSS do :root.
   Carregue no <head> (após blueprint.css) para aplicar antes de pintar.

   3 temas: "padrao" (Preto Bronze, escuro), "contraste-claro" (AAA,
   preto sobre branco, acento bronze-escuro ≥7:1) e "contraste-escuro"
   (AAA, branco sobre preto puro, acento âmbar ≥14:1).
   Os tokens blueprint-only (--surface-2, --accent-deep, --success…) e os
   fixos (Tabulator, lightbox, hub) são cobertos pelos blocos
   [data-gp-tema="contraste-*"] no FIM do blueprint.css — manter em sincronia.
   common.js lê data-gp-dark p/ escolher os defaults do ApexCharts.
   ============================================================ */
(function (w, d) {
  "use strict";
  var KEY = "gp_tema_v4";
  var DEFAULT = "padrao";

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
    // PADRÃO — Preto Bronze. Primárias em preto/grafite quente; acento bronze.
    /* Paleta anterior (Silver Black), para reverter, troque a linha vars:D abaixo por:
       vars:D("#20242b","#2c313a","#0b0d10","#f5f6f8","#c3c8d2","#e3e6ec",
              "#0e1013","#15171b","#181b20","#dfe2e7","#9ea4ad","#2c313a")
       e sincronize o :root do blueprint.css. */
    { id:"padrao", nome:"Preto Bronze", dark:true,
      vars:D("#262119","#332d23","#0d0c0a","#faf8f4","#c98f4f","#e8b87b",
             "#121110","#181614","#1c1916","#ede9e1","#bdb5a6","#332d24") },
    // Alto contraste (claro): acessibilidade AAA — preto sobre branco, títulos
    // no marrom-escuro da identidade (#2b1d0e, 16,3:1), acento bronze-escuro
    // #6e4a1f (7,9:1; mesmo âncora do Apex claro no common.js) e
    // --accent-light #714e22 (7,5:1). Chrome (sidebar/nav) continua escuro.
    // Overrides extras: [data-gp-tema="contraste-claro"] no fim do blueprint.css.
    { id:"contraste-claro", nome:"Alto contraste (claro)", dark:false,
      vars:D("#2a2118","#3d3225","#14100b","#2b1d0e","#6e4a1f","#714e22",
             "#ffffff","#f2efe9","#ffffff","#000000","#3d3325","#000000") },
    // Alto contraste (escuro): preto puro, branco puro, âmbar-bronze saturado
    // (#ffce6b ≈ 14,3:1 sobre preto); bordas claras fortes (#9a9483 ≈ 6,9:1)
    // p/ separar superfícies. Os fixos do tema padrão (escuro) já servem.
    { id:"contraste-escuro", nome:"Alto contraste (escuro)", dark:true,
      vars:D("#0a0a0a","#1a1a1a","#000000","#ffffff","#ffce6b","#ffe28a",
             "#000000","#0d0d0d","#101010","#ffffff","#e8e4da","#9a9483") }
  ];

  function find(id) {
    for (var i = 0; i < THEMES.length; i++) if (THEMES[i].id === id) return THEMES[i];
    return THEMES[0];
  }
  function read() {
    var v = null;
    try { v = localStorage.getItem(KEY); } catch (e) {}
    return find(v || DEFAULT).id;   // valor desconhecido cai no padrão
  }
  function apply(id) {
    var t = find(id), root = d.documentElement, v = t.vars;
    for (var i = 0; i < MANAGED.length; i++) {
      var k = MANAGED[i];
      if (v[k] !== undefined) root.style.setProperty(k, v[k]);
      else root.style.removeProperty(k);   // volta ao padrão do :root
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
