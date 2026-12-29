/* ============================================================
   Chrono Prognóstico — laudo.js

   A TELA DE LAUDO: a imagem científica que a investigação produz
   (curva de ensaio, micrografia, MEV), com a ficha técnica, o aviso de
   que a imagem é ilustrativa e as REFERÊNCIAS, sempre visíveis no jogo
   (regra do professor, 02/12/2026).

   O laudo é dado do capítulo (Arte.laudo(id), vindo do arte_<cap>.js).
   A evidência aponta para o laudo pela spec do capítulo, registrada aqui
   por id de evidência: assim um save antigo, cuja cópia da evidência não
   tem o campo, continua achando o laudo.
   ============================================================ */
(function (w) {
  "use strict";
  var d = w.document;
  var porEvidencia = Object.create(null);
  var fila = [], vigia = null;
  var CAMPOS = [["material", "Material"], ["preparo", "Preparo"], ["aumento", "Aumento"],
                ["equipamento", "Equipamento"], ["observar", "O que observar"]];

  function esc(s) { return w.JOGO ? w.JOGO.esc(String(s)) : String(s); }

  function registrar(evId, laudoId) { if (laudoId) porEvidencia[evId] = laudoId; }
  function daEvidencia(evId) { return porEvidencia[evId] || null; }

  function pagina(p) {
    var ficha = CAMPOS.map(function (c) {
      return "<dt>" + c[1] + "</dt><dd>" + esc(p.ficha[c[0]] || "") + "</dd>";
    }).join("");
    return '<div class="laudo" data-tipo="' + esc(p.tipo) + '">' +
      '<img class="laudo-img" alt="" src="' + p.img + '">' +
      '<dl class="laudo-ficha">' + ficha + "</dl>" +
      (p.aviso ? '<p class="laudo-aviso">' + esc(p.aviso) + "</p>" : "") +
      '<p class="laudo-refs"><b>Referências:</b> ' + p.refs.map(esc).join(" · ") + "</p></div>";
  }

  function abrir(id, aoFechar) {
    var L = w.Arte && w.Arte.laudo(id);
    if (!L) return false;
    w.JOGO.ui.paginas({
      titulo: "🔬 " + esc(L.titulo),
      paginas: L.paginas.map(pagina),
      classe: "menu-laudo",
      rodape: '<button class="btn-j pag-seta" id="laudo-fechar">Fechar</button>',
      aoRender: function () {
        d.getElementById("laudo-fechar").onclick = function () {
          w.JOGO.ui.fecharMenu();
          if (aoFechar) aoFechar();
        };
      }
    });
    if (w.AudioJ) w.AudioJ.bleep("coleta");
    return true;
  }

  function livre() {
    return !(w.Dialogo && w.Dialogo.aberto()) && !w.JOGO.ui.menuAberto();
  }

  /* Abre na primeira folga: depois da fala, do comentário do professor e de
     qualquer painel. A primeira olhada espera um pouco, porque a coleta
     acontece no fim de uma fala e o comentário do professor abre logo a seguir. */
  function quandoLivre(id) {
    fila.push(id);
    if (vigia) return;
    vigia = w.setInterval(function () {
      if (!fila.length) { w.clearInterval(vigia); vigia = null; return; }
      if (livre()) abrir(fila.shift());
    }, 450);
  }

  w.Laudo = { registrar: registrar, daEvidencia: daEvidencia, abrir: abrir, quandoLivre: quandoLivre };
})(window);
