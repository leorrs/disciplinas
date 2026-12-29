/* ============================================================
   Chrono Método — bancada_desenhos.js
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

  /* curva normal acumulada (Abramowitz e Stegun, 26.2.17: erro abaixo de 1e-7) */
  B.fi = function (z) {
    var a = Math.abs(z), t = 1 / (1 + 0.2316419 * a);
    var q = Math.exp(-a * a / 2) / Math.sqrt(2 * Math.PI) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return z >= 0 ? 1 - q : q;
  };

  /* cap. 4: o mini-projeto de quatro etapas */
  B.rede = function () {
    var s = "", N = [["A", 2, 50, 100], ["B", 3, 180, 50], ["C", 1, 180, 150], ["D", 4, 310, 100]];
    s += '<path d="M76 90L152 60M76 110L152 140M208 60L284 90M208 140L284 110" stroke="#9fb0c8" stroke-width="3" fill="none"/>';
    N.forEach(function (n) {
      s += '<rect x="' + (n[2] - 27) + '" y="' + (n[3] - 24) + '" width="54" height="48" fill="#2f6f97" stroke="#f0c463" stroke-width="2"/>' +
        txt(n[2], n[3] - 3, n[0], "g-v") + txt(n[2], n[3] + 16, n[1] + " sem");
    });
    return quadro(360, 200, "A leva 2 semanas. Depois dela correm juntas B, de 3 semanas, e C, de 1. D, de 4 semanas, espera as duas.", s);
  };

  /* cap. 7: três curvas com ruído. C é A deslocada e esticada; B tem ruído próprio */
  B.ruido = function () {
    var A = [], Bz = [], s = "", k, sa = 7, sb = 101;
    function r(x) { return (x * 1103 + 377) % 1009; }
    for (k = 0; k <= 48; k++) { sa = r(sa); sb = r(sb); A.push(sa / 1009 - 0.5); Bz.push(sb / 1009 - 0.5); }
    function curva(z, y0, amp, sobe, cor, nome) {
      var p = "", x, y;
      for (k = 0; k <= 48; k++) { x = 40 + k * 6.3; y = y0 - sobe * k / 48 + z[k] * amp; p += (k ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1); }
      s += '<path d="' + p + '" fill="none" stroke="' + cor + '" stroke-width="2.2"/>' + txt(20, y0 + 5, nome, "g-v");
    }
    curva(A, 62, 34, 12, "#7fd1ff", "A");
    curva(Bz, 142, 36, 12, "#f0c463", "B");
    curva(A, 226, 50, 20, "#9be8a0", "C");
    return quadro(360, 262, "Três curvas com ruído, A, B e C. Os picos de A e de C caem nos mesmos lugares; os de B, não.", s);
  };
})(window);
