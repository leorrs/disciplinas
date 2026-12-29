/* ============================================================
   config.js — LINKS DO MICROSOFT FORMS, num lugar só.
   Dois conjuntos independentes: GRAD (graduação) e POSGRAD (pós).
   O link certo é escolhido pela disciplina do aluno (af_aluno_v1),
   definida em aluno.js. Vale automaticamente na index, nas aulas e no simulado.

   >>> COMO PREENCHER:
       1) No Microsoft Forms, crie um questionário (modo Quiz) por aula
          (1..13) + um "Simulado" ("sim"), para a turma de GRADUAÇÃO e,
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

  /* E-MAIL DO PROFESSOR para onde os grupos mandam, em PDF, as três lâminas
     do estudo de caso do encontro. O gerar_casos.py LÊ este campo na hora de
     gerar encontros/fichaNN.html e o roteiro dos encontros, então mudou o
     endereço, rode-o de novo. É o mesmo endereço do comprovante.html.
     Preenchido em 13/09/2026; vazio, a ficha dizia só "o e-mail que o
     professor passar em aula". */
  emailProfessor: "leorrs@ufu.br",
  /* IDs por aula (1..13) + simulado ("sim"). PLACEHOLDERS: troque "" pelo ID real.

     SIMULADO FINAL DO FORMS (`sim`, grad e posgrad): decisão do professor em
     04/09/2026. Os dois questionários existem no Forms com as 20 questões
     exclusivas do exercicios/simulado_final.md e NÃO VALEM NOTA: são a revisão
     final registrada, que o professor consulta no Forms antes do pitch. O
     quarto "listas" da nota (25 pontos) é a média dos acertos das 13 (lista sem
     resposta conta zero), e nenhum simulado entra nos certificados (26/12/2026).
     A rota é o <a data-forms> do simulado.html (aulaKey() devolve "sim" ali e
     o applyLinks() abaixo troca o href e põe o aviso de login) e o botão
     #hub-forms-sim do hub, que o index.html preenche com formsLink("sim").
     O verificar_pack.py cobra os dois botões e os dois IDs. */
  formsIds: {
    grad: {
      1: "0RgZK7FyqB", 2: "HzmCu98KWn", 3: "PHdKTVErd9", 4: "XbNyVMh1SR", 5: "mTkieytfzH", 6: "DcLJLvzzmV", 7: "kbGQx8AkT7",
      8: "shGs8Axf88", 9: "FScgJs6QCg", 10: "WhktzYFsuC", 11: "3frVPEHghG", 12: "LnQB1qRBgJ", 13: "9v4AcBLBcX",
      sim: "Pn3AU11s9x"
    },
    posgrad: {
      1: "NWYBmtKzH2", 2: "mr1QvGwFpc", 3: "rvCTTSU0wr", 4: "UERtZwJ4ev", 5: "aPYaeYn3uC", 6: "LM8MASPPDm", 7: "2v8D2aBadD",
      8: "W3Mi278nLf", 9: "Vp7XDBmUvF", 10: "5F1Bgavu2Z", 11: "JJY1L0nP7j", 12: "EuyUD0QCq0", 13: "vW4EV59URd",
      sim: "NH0EiCrUDX"
    }
  },
  /* disciplina escolhida pelo aluno ('grad' | 'posgrad' | '') */
  discKey: function () {
    try { return (JSON.parse(localStorage.getItem("af_aluno_v1")) || {}).disciplina || ""; } catch (e) { return ""; }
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
