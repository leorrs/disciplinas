/* ============================================================
   config.js — LINKS DO MICROSOFT FORMS, num lugar só.
   Dois conjuntos independentes: GRAD (graduação) e POSGRAD (pós).
   O link certo é escolhido pela disciplina do aluno (pb_aluno_v1),
   definida em aluno.js. Vale automaticamente na index, nas aulas e no simulado.

   >>> COMO PREENCHER:
       1) No Microsoft Forms, crie um questionário (modo Quiz) por aula
          (1..14) + um "Simulado" ("sim"), para a turma de GRADUAÇÃO e,
          se houver, de PÓS-GRADUAÇÃO.
       2) Copie SÓ o ID que aparece depois de "forms.office.com/r/" e
          cole no lugar do "" correspondente abaixo.
       (Use gerar_forms_docx.py para gerar os arquivos de importação.)
   ============================================================ */
/* Trava de sequência ATIVA: a aula N só abre com a N-1 concluída (áudio até o
   fim + autoteste 100%). Para liberar tudo durante um teste, descomente a linha
   abaixo — e comente de novo antes de publicar. */
/* window.GP_DEV_UNLOCK = true; */
window.GP_CONFIG = {
  /* domínio novo do Forms (ago/2026); o antigo forms.office.com/r/ redireciona,
     mas o canônico atual é este */
  formsBase: "https://forms.cloud.microsoft/r/",
  /* IDs por aula (1..14) + simulado ("sim"), um conjunto por turma. VAZIOS até o
     professor criar os questionários no Forms (kit exercicios/forms_*.py, fase 6).
     Com ID vazio o link da aula fica desabilitado com aviso, e o validador aceita
     vazio; ele só barra ID que pareça URL inteira. O simulado final do Forms tem
     rota no simulado.html (a[data-forms]) e no hub (#hub-forms-sim), não vale nota. */
  formsIds: {
    grad:    { 1: "", 2: "", 3: "", 4: "", 5: "", 6: "", 7: "", 8: "", 9: "", 10: "", 11: "", 12: "", 13: "", 14: "", sim: "" },
    posgrad: { 1: "", 2: "", 3: "", 4: "", 5: "", 6: "", 7: "", 8: "", 9: "", 10: "", 11: "", 12: "", 13: "", 14: "", sim: "" }
  },
  /* disciplina escolhida pelo aluno ('grad' | 'posgrad' | '') */
  discKey: function () {
    try { return (JSON.parse(localStorage.getItem("pb_aluno_v1")) || {}).disciplina || ""; } catch (e) { return ""; }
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
     do primeiro link (o Forms NÃO tem app próprio de respondente: abre no navegador).
     A nota da internet é obrigatória: o resto do pack roda offline (instalado, no
     ônibus), e sem ela a instrução "entre em forms.cloud.microsoft" fica impossível
     de cumprir sem explicação nenhuma. */
  function formsNote(anchor) {
    if (d.getElementById("gp-forms-note")) return;
    var n = d.createElement("div");
    n.id = "gp-forms-note";
    n.innerHTML = "📋 <b>Antes de abrir o questionário:</b> entre com seu " +
      "<b>e-mail institucional da UFU</b> (…@ufu.br) em " +
      '<a href="https://forms.cloud.microsoft" target="_blank" rel="noopener">forms.cloud.microsoft</a>. ' +
      "O Forms não tem aplicativo próprio: ele abre no navegador e, com o login " +
      "feito, sua resposta fica identificada com o seu nome. " +
      "<b>Esta é a única parte do curso que exige internet:</b> a aula, o áudio e o " +
      "autoteste funcionam offline, o questionário não. Sem conexão agora, deixe a " +
      "lista para quando tiver rede.";
    n.style.cssText = "border:1px solid var(--border,#2c2c48);border-left:3px solid var(--accent,#6fb3e8);" +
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
      /* duas causas, duas frases: sem turma escolhida a ação é do aluno; com
         turma escolhida e ID vazio a pendência é do professor, e mandar o aluno
         "identificar-se" de novo é culpá-lo por algo que ele já fez */
      else {
        as[i].setAttribute("title", w.GP_CONFIG.discKey()
          ? "O questionário desta aula ainda não foi publicado pelo professor; a aula e o autoteste funcionam sem ele"
          : "Identifique-se (graduação/pós) para liberar o link do Forms");
      }
    }
    if (as.length) formsNote(as[0]);
  }
  w.GP_applyLinks = applyLinks; // aluno.js chama de novo após definir a disciplina
  if (d.readyState !== "loading") applyLinks();
  else d.addEventListener("DOMContentLoaded", applyLinks);
})(window, document);
