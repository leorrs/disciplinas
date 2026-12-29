/* ============================================================
   config.js — LINKS DO PACK EM UM LUGAR SÓ.
   Preencha aqui os links do Microsoft Forms de cada aula.
   Eles valem automaticamente na index e nas aulas.
   Deixe "" enquanto não tiver o link (o botão fica como placeholder).
   ============================================================ */
window.GP_CONFIG = {
  forms: {
    1: "https://forms.office.com/r/JzHuDmHFsd",
    2: "https://forms.office.com/r/cpStbLxwus",
    3: "https://forms.office.com/r/F80VApHG52",
    4: "https://forms.office.com/r/gU9cNgbvRQ",
    5: "https://forms.office.com/r/Wms1QPqmFU",
    6: "https://forms.office.com/r/BwK99nxaGg",
    7: "https://forms.office.com/r/SvRxJq92w2",
    8: "https://forms.office.com/r/s2pWqwrTdW",
    9: "https://forms.office.com/r/ijXSS0gDA1",
    10: "https://forms.office.com/r/WVhGWUarkS",
    11: "https://forms.office.com/r/hUEPE5tTvb",
    12: "https://forms.office.com/r/MCVSW9DSYX"
  },
  /* Simulado Final no Forms (20 questões mistas, 100 pts) — ainda não usado
     pela UI (o simulado do pack é o local, simulado.html); link disponível
     para quando se quiser oficializar a prova via Forms. */
  formsSimulado: "https://forms.office.com/r/haEE6HwaZD"
};

/* ---- aplicação automática (não precisa mexer) ---- */
(function (w, d) {
  "use strict";
  function aulaNum() {
    if (w.GP_AULA) return +w.GP_AULA;
    var m = (location.pathname || "").match(/aula(\d{1,2})/i);
    return m ? +m[1] : null;
  }
  /* a resposta precisa sair da conta institucional — aviso 1x por página, junto
     do primeiro link (o Forms NÃO tem app próprio de respondente: abre no
     navegador; com login feito, a resposta fica identificada com o seu nome) */
  function formsNote(anchor) {
    if (d.getElementById("gp-forms-note")) return;
    var n = d.createElement("div");
    n.id = "gp-forms-note";
    n.innerHTML = "📋 <b>Antes de abrir o questionário:</b> entre com seu " +
      "<b>e-mail institucional da UFU</b> (…@ufu.br) em " +
      '<a href="https://forms.office.com" target="_blank" rel="noopener">forms.office.com</a>. ' +
      "O Forms não tem aplicativo próprio: ele abre no navegador e, com o login " +
      "feito, sua resposta fica identificada com o seu nome.";
    n.style.cssText = "border:1px solid var(--border,#332d24);border-left:3px solid var(--accent,#c98f4f);" +
      "border-radius:10px;padding:.6rem .8rem;margin:.6rem 0;font-size:.92rem;" +
      "line-height:1.5;color:var(--text-light,#bdb5a6);background:var(--card-bg,#1c1916)";
    anchor.insertAdjacentElement("afterend", n);
  }
  function applyLinks() {
    var n = aulaNum(); if (!n) return;
    var url = (w.GP_CONFIG.forms || {})[n];
    var as = d.querySelectorAll('a[href*="SEU_LINK_FORMS_AULA"], a[data-forms]');
    for (var i = 0; i < as.length; i++) { if (url) as[i].href = url; }
    if (as.length && url) formsNote(as[0]);
  }
  if (d.readyState !== "loading") applyLinks();
  else d.addEventListener("DOMContentLoaded", applyLinks);
})(window, document);
