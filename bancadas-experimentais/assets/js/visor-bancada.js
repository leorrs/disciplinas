/* Liga os modelos 3D das aulas 04 a 14 ao controle da própria tela `visor`. O maquete-tribologia.js espera um campo dentro de
   #sim-<controle> e o estado em PBTribologia.estados; antes isso vinha dos simuladores da página antiga, e agora vem daqui, com as
   contas de instrumentos.js. Carregue ANTES do modelo3d.js e do maquete-tribologia.js. */
(function (w, d) {
  "use strict";
  var I = w.PBInstr, estados = {}, curva = null;
  function lim(x, a, b) { return Math.max(a, Math.min(b, x)); }
  var ESTADO = {
    hertz: function (v) { var r = I.hertz_esfera(v, 5, 210, 0.3); return { escala: r.a_um / 68.75, pressao: r.p0 }; },
    stribeck: function (v) { return { excentricidade: 0.84 - 0.45 * lim((Math.log(I.stribeck(40, v, 1).He) / Math.LN10 + 8) / 3, 0, 1) }; },
    modos: function (v) { return { vao: v / 100 }; },
    degrau: function (v) {
      curva = curva || I.degrau_curva(1.4, 8, 0.06);
      return { instante: v, forca: curva[Math.min(curva.length - 1, Math.round(v * 100))][1] };
    },
    ponte: function (v) { return { deformacao: v }; },
    aliasing: function (v) { return { tom: 700, taxa: v }; },
    forca: function (v) { return { massa: v }; },
    risco: function (v) { return { expos: v }; },
    pecas: function (v) { return { etapa: v }; },
    servico: function (v) { return { hora: v }; }
  };
  Object.keys(ESTADO).forEach(function (id) {
    var raiz = d.getElementById("sim-" + id), campo = raiz && raiz.querySelector("input");
    if (!campo) { return; }
    function ler() {
      estados[id] = ESTADO[id](Number(campo.value));
      raiz.dispatchEvent(new CustomEvent("tribologia:ajuste", { bubbles: true, detail: id }));
    }
    campo.addEventListener("input", ler);
    ler();
  });
  w.PBTribologia = { estados: estados };
  /* girar e deslizar no modelo não pode trocar de tela */
  d.querySelectorAll(".visor").forEach(function (v) {
    ["touchstart", "touchend", "click"].forEach(function (t) { v.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true }); });
    v.addEventListener("keydown", function (e) { e.stopPropagation(); });
  });
})(window, document);
