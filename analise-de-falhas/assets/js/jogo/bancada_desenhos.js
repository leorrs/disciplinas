/* ============================================================
   Chrono Falha — bancada_desenhos.js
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
  function ret(x, y, l, a, cor) { return '<rect x="' + x + '" y="' + y + '" width="' + l + '" height="' + a + '" fill="' + cor + '"/>'; }

  /* cap. 4: haste contínua e haste cortada em duas */
  B.hastes = function () {
    var aco = "#9fb0c8", viga = "#2f6f97", porca = "#f0c463", s = "";
    s += txt(95, 24, "original", "g-v") + txt(265, 24, "construído", "g-v");
    s += ret(92, 36, 6, 204, aco) + ret(240, 36, 6, 78, aco) + ret(284, 88, 6, 152, aco);
    [35, 205].forEach(function (x) { s += ret(x, 94, 120, 16, viga) + ret(x, 212, 120, 16, viga); });
    s += ret(86, 110, 18, 8, porca) + ret(86, 228, 18, 8, porca) + ret(234, 110, 18, 8, porca) + ret(278, 84, 18, 8, porca) + ret(278, 228, 18, 8, porca);
    s += txt(180, 107, "4º") + txt(180, 225, "2º");
    return quadro(360, 250, "À esquerda, uma haste única atravessa as passarelas do 4º e do 2º andar. À direita, a haste do 2º andar se pendura na viga do 4º.", s);
  };

  /* cap. 6: a fileira de furos com trincas, separadas ou unidas */
  B.fileira = function (unida) {
    var s = "", k, x;
    for (k = 0; k < 12; k++) {
      x = 29 + k * 27.4;
      if (!unida) s += '<path d="M' + (x + 7) + " 66h3M" + (x - 7) + ' 66h-3" stroke="#ff8a7a" stroke-width="3"/>';
      s += '<circle cx="' + x + '" cy="66" r="7" fill="#9fb0c8"/>';
    }
    if (unida) s += '<path d="M22 66h316" stroke="#ff8a7a" stroke-width="5"/>';
    s += txt(180, 30, unida ? "unidas: cerca de meio metro" : "separadas: 4 mm cada", "g-v") + txt(180, 108, "doze furos de rebite vizinhos");
    return quadro(360, 124, unida ? "Doze furos ligados por um só rasgo" : "Doze furos vizinhos, cada um com uma trinca curta", s);
  };

  /* cap. 9: borda afinada (A) e borda grossa com óxido (B) */
  B.labios = function () {
    var m = "#9fb0c8", o = "#a5532f", s = "";
    s += txt(90, 24, "A", "g-v") + txt(270, 24, "B", "g-v");
    s += '<path d="M12 62H48Q72 58 86 38Q78 66 52 86H12ZM168 62H132Q108 58 94 38Q102 66 128 86H168Z" fill="' + m + '"/>';
    s += '<path d="M192 62H236L258 50V76L238 86H192ZM348 62H304L282 50V76L302 86H348Z" fill="' + m + '"/>';
    s += '<path d="M192 58H236L258 46V52L237 64H192ZM348 58H304L282 46V52L303 64H348ZM192 84H238L258 74V80L240 91H192ZM348 84H302L282 74V80L300 91H348Z" fill="' + o + '"/>';
    s += txt(90, 116, "borda fina") + txt(270, 116, "borda grossa, com óxido");
    return quadro(360, 130, "Dois cortes de tubo rompido: A tem a borda afinada como fio de faca; B tem a borda grossa e coberta de óxido", s);
  };

  /* cap. 13: temperatura (°C) e anéis primários com dano térmico nos 23 voos; os mesmos dados da Aula 13 */
  var VOOS = [[11.7, 2], [13.9, 1], [14.4, 1], [17.2, 1], [18.9, 0], [19.4, 0], [19.4, 0], [19.4, 0], [20, 0], [20.6, 0], [21.1, 1], [21.1, 0],
              [21.1, 1], [21.1, 0], [22.2, 0], [22.8, 0], [23.9, 0], [23.9, 2], [24.4, 0], [24.4, 0], [25.6, 0], [26.1, 0], [27.2, 0]];
  B.voos = function (todos) {
    function X(t) { return 46 + (t - 10) / 20 * 296; }
    function Y(n) { return 186 - n * 62; }
    var s = "", pilha = {};
    [0, 1, 2].forEach(function (n) { s += '<path class="g-g" d="M46 ' + Y(n) + 'H342"/>' + txt(32, Y(n) + 5, n); });
    [10, 15, 20, 25, 30].forEach(function (t) { s += txt(X(t), 222, t); });
    s += txt(194, 242, "temperatura no lançamento (°C)") + '<text x="20" y="22">anéis com dano</text>';
    if (todos) s += '<path class="g-l" d="M' + X(18) + ' 30V200"/><text class="g-lt" x="' + (X(18) + 6) + '" y="44">18 °C</text>';
    VOOS.forEach(function (v) {
      if (!todos && !v[1]) return;
      var c = v[0] + "_" + v[1], k = pilha[c] = (pilha[c] || 0) + 1;
      s += '<circle cx="' + X(v[0]) + '" cy="' + (Y(v[1]) - (k - 1) * 11) + '" r="5" fill="' + (v[1] ? "#ff8a7a" : "#7be39a") + '" stroke="#0f1626"/>';
    });
    return quadro(360, 250, todos ? "Os 23 voos: abaixo de 18 graus todos têm dano; acima, 3 de 19" : "Só os 7 voos com dano, espalhados de 12 a 24 graus", s);
  };
})(window);
