/* ============================================================
   config.js — LINKS DO MICROSOFT FORMS, num lugar só.
   Dois conjuntos independentes: GRAD (graduação) e POSGRAD (pós).
   O link certo é escolhido pela disciplina do aluno (mc_aluno_v1),
   definida em aluno.js. Vale automaticamente na index, nas aulas e no simulado.
   Para trocar um link, edite o ID ("/r/XXXX") na tabela abaixo.
   ============================================================ */
window.GP_CONFIG = {
  /* Para onde cada grupo manda o PDF do encontro presencial, com o assunto
     "Encontro NN, grupo N". O gerador dos encontros (gerar_encontros.py) lê
     este campo e o imprime na ficha e no deck; vazio, o material diz apenas
     "o e-mail que o professor passar em aula". */
  emailProfessor: "leorrs@ufu.br",
  formsBase: "https://forms.office.com/r/",
  /* IDs das listas externas existentes (aulas 1 a 12) + simulado ("sim"). Fonte: LINKS-FORMS.md */
  formsIds: {
    grad: {
      1: "RyrGh1mhkG", 2: "cqYA4mWccr", 3: "NFWMfYZv2m", 4: "W0c6DsC16v",
      5: "LTxGkdQGmg", 6: "NAChsd50JY", 7: "GM53eZfgU2", 8: "19zRi7BjM6",
      9: "fKf7ebbwwg", 10: "22NJuXQfXj", 11: "HABWZP0TSt", 12: "sRfAs6UC6t",
      sim: "YyLXqirzhx"
    },
    posgrad: {
      1: "na2JKZnLmY", 2: "HR32UQcZgH", 3: "nkS0RrR6QK", 4: "csEAhGQtZh",
      5: "BS3VE8jYQS", 6: "RwcumSb4ER", 7: "j45UEdneJe", 8: "c62GNNXYcE",
      9: "3KFXP2JKyx", 10: "Mr7CupYbRE", 11: "uiRijxEWtm", 12: "sgDZ4h65Zm",
      sim: "SfNQXg7dNF"
    }
  },
  /* disciplina escolhida pelo aluno ('grad' | 'posgrad' | '') */
  discKey: function () {
    try { return (JSON.parse(localStorage.getItem("mc_aluno_v1")) || {}).disciplina || ""; } catch (e) { return ""; }
  },
  /* link completo do Forms para a aula n (ou "sim"); "" se faltar disciplina/ID */
  formsLink: function (n) {
    var k = this.discKey(); if (!k) return "";
    var id = (this.formsIds[k] || {})[n];
    return id ? this.formsBase + id : "";
  }
};

/* ---- aplicação automática nos links da página (não precisa mexer) ---- */
(function (w, d) {
  "use strict";
  function aulaKey() {
    if (w.GP_AULA) return +w.GP_AULA;
    var m = (location.pathname || "").match(/aula(\d{1,2})/i);
    if (m) return +m[1];
    if (/simulado/i.test(location.pathname || "")) return "sim";
    return null;
  }
  /* a resposta precisa sair da conta institucional — aviso 1x por página, junto
     do primeiro link (todas as plataformas; o Forms NÃO tem app próprio de
     respondente, confirmado nas lojas em 2026-06: abre no navegador) */
  function formsNote(anchor) {
    if (d.getElementById("gp-forms-note")) return;
    var n = d.createElement("div");
    n.id = "gp-forms-note";
    n.innerHTML = "📋 <b>Antes de abrir o questionário:</b> entre com seu " +
      "<b>e-mail institucional da UFU</b> (…@ufu.br) em " +
      '<a href="https://forms.office.com" target="_blank" rel="noopener">forms.office.com</a>. ' +
      "O Forms não tem aplicativo próprio: ele abre no navegador e, com o login " +
      "feito, sua resposta fica identificada com o seu nome.";
    n.style.cssText = "border:1px solid var(--border,#2c2c48);border-left:3px solid var(--accent,#d4af37);" +
      "border-radius:10px;padding:.6rem .8rem;margin:.6rem 0;font-size:.92rem;" +
      "line-height:1.5;color:var(--text-light,#b8b9cc);background:var(--card-bg,#1d1d33)";
    anchor.insertAdjacentElement("afterend", n);
  }
  function applyLinks() {
    var n = aulaKey(); if (!n) return;
    var url = w.GP_CONFIG.formsLink(n);
    var as = d.querySelectorAll('a[href*="SEU_LINK_FORMS_AULA"], a[data-forms]');
    for (var i = 0; i < as.length; i++) {
      if (url) { as[i].href = url; as[i].removeAttribute("title"); }
      else { as[i].setAttribute("title", "Identifique-se (graduação/pós) para liberar o link do Forms"); }
    }
    if (as.length) formsNote(as[0]);
  }
  w.GP_applyLinks = applyLinks; // aluno.js chama de novo após definir a disciplina
  if (d.readyState !== "loading") applyLinks();
  else d.addEventListener("DOMContentLoaded", applyLinks);
})(window, document);

/* Destrava os Portões do Tempo do CHRONO MÉTODO para teste, sem precisar
   concluir as 12 primeiras aulas. NUNCA deixar ativo no pack do aluno: o
   verificar_pack.py barra a linha descomentada. */
// window.GP_DEV_UNLOCK = true;
