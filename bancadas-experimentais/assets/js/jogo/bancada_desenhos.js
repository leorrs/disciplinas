/* ============================================================
   Chrono Bancada — bancada_desenhos.js
   Os esquemas das bancadas deste pack (o motor é bancada.js, igual ao dos
   packs irmãos). Tudo em SVG, com as classes de cor das réguas.
   ============================================================ */
(function (w) {
  "use strict";
  var B = w.Bancada;

  function quadro(W, H, alt, miolo) {
    return '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + alt + '"><rect width="' + W + '" height="' + H + '" class="g-f"/>' + miolo + "</svg>";
  }
  function txt(x, y, t, cl) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle"' + (cl ? ' class="' + cl + '"' : "") + ">" + t + "</text>"; }

  /* transmissibilidade de uma base com amortecimento 0,10; r = frequência do piso ÷ natural */
  B.transm = function (r) { var a = 0.2 * r; return Math.sqrt((1 + a * a) / (Math.pow(1 - r * r, 2) + a * a)); };

  /* cap. 3: marcas de dois pinos de topo plano */
  B.marcas = function () {
    var s = '<circle cx="95" cy="105" r="58" fill="none" stroke="#9fb0c8" stroke-width="2" stroke-dasharray="5 5"/><circle cx="265" cy="105" r="58" fill="none" stroke="#9fb0c8" stroke-width="2" stroke-dasharray="5 5"/>' +
      '<circle cx="95" cy="105" r="54" fill="#c98a4b"/><path d="M285 55 A53.9 53.9 0 0 1 285 155 A75 75 0 0 0 285 55Z" fill="#c98a4b"/>';
    return quadro(360, 220, "Marca A: disco cheio. Marca B: meia-lua encostada numa borda. O tracejado é a face do pino.", s + txt(95, 196, "A", "g-v") + txt(265, 196, "B", "g-v") + txt(180, 24, "tracejado: a face do pino"));
  };

  /* cap. 4: duas superfícies ásperas que só se tocam nos picos */
  B.picos = function () {
    var s = '<path d="M20 20H340V84L322 92L300 78L278 104L254 82L232 90L206 76L182 104L158 84L134 92L108 80L84 104L60 82L38 90L20 80Z" fill="#7d8ea6"/>' +
      '<path d="M20 190H340V126L320 132L300 122L278 104L256 128L230 120L206 134L182 104L158 126L132 120L108 132L84 104L62 128L40 120L20 130Z" fill="#c98a4b"/>';
    [84, 182, 278].forEach(function (x) { s += '<circle cx="' + x + '" cy="104" r="11" fill="none" stroke="#f0c463" stroke-width="3"/>'; });
    return quadro(360, 220, "Duas superfícies ásperas encostadas. Só três picos se tocam; o resto é vão.", s + txt(180, 211, "só os picos se tocam"));
  };

  /* cap. 11: a tampa na frente da haste */
  B.haste = function () {
    var s = '<rect x="236" y="84" width="104" height="36" fill="#7d8ea6"/><rect x="176" y="34" width="16" height="58" fill="#c98a4b"/><rect x="176" y="112" width="16" height="58" fill="#c98a4b"/>' +
      '<path d="M20 102H232" stroke="#ff8f7a" stroke-width="3"/><path d="M20 82H174" stroke="#ff8f7a" stroke-width="3" stroke-dasharray="7 5"/>' +
      '<rect x="173" y="72" width="5" height="20" fill="#f0c463"/>';
    return quadro(360, 220, "Um feixe passa pelo furo da tampa A e chega à ponta da haste B. Outro para num trecho sem revestimento da tampa A.",
      s + txt(184, 24, "A", "g-v") + txt(246, 74, "B", "g-v") + txt(56, 126, "luz") + txt(184, 194, "tampa com furo") + txt(292, 144, "haste"));
  };
})(window);
