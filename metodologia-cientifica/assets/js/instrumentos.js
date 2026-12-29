/* Gêmeo em JavaScript de abertura_src/instrumentos.py: as mesmas funções, com os mesmos nomes, parâmetros e chaves de
   retorno. Mudou lá, mude aqui: o teste de paridade compara os dois no Node. */
(function (w) {
  "use strict";
  var INSTRUMENTO_AULA = { replicacao: 1, regressao: 1, cobertura: 2, triagem: 2, fatorial: 3, cabe: 3, pert: 4, chance_prazo: 4, caminho: 4,
    amostra: 5, comparacao: 5, normal: 6, ic: 6, phacking: 6, exclusao: 7, deteccao: 7, reident: 8, copias: 8, extensao: 9, flesch: 10,
    composto: 11, amostragem: 11, prazo: 12, letra: 13, ensaio: 13, funil: 14, caminhos: 14 };
  var raiz = Math.sqrt, arred = Math.round, Z = { 90: 1.645, 95: 1.96, 99: 2.576 };
  /* erfc de Numerical Recipes (Lentz, fração contínua) e série de Taylor perto do zero: mesmos dígitos do math.erfc */
  function erfc(x) {
    var a = Math.abs(x), s, t, n, f, c, d, i, y;
    if (a < 2.5) { s = t = a; for (n = 1; n < 80; n++) { t *= -a * a / n; s += t / (2 * n + 1); } y = 1 - 2 / raiz(Math.PI) * s; }
    else { f = a; c = a; d = 0; for (i = 1; i < 120; i++) { d = a + (i / 2) * d; d = 1 / d; c = a + (i / 2) / c; f *= c * d; } y = Math.exp(-a * a) / raiz(Math.PI) / f; }
    return x >= 0 ? y : 2 - y;
  }
  function fi(z) { return 0.5 * erfc(-z / Math.SQRT2); }
  function z_de(conf) { var m = 90; [95, 99].forEach(function (k) { if (Math.abs(k - conf) < Math.abs(m - conf)) { m = k; } }); return Z[m]; }

  function replicacao(p, n) {
    var s = 100 * Math.pow(p / 100, n);
    return { sobrevive: s, filtra: 100 - s, estado: s >= 20 ? "ainda é candidata" : s >= 5 ? "sob suspeita" : "quase eliminada" };
  }
  function regressao(media, escolhidos, r, efeito) {
    var seg = media + r * (escolhidos - media), com = seg * (1 - efeito / 100), so = 100 * (1 - seg / escolhidos), tot = 100 * (1 - com / escolhidos);
    return { segunda: com, so_escolha: so, queda: tot, parte: tot ? 100 * so / tot : 0 };
  }

  function cobertura(B, c, f, s) {
    var ef = Math.min(0.95, f / 100 * (1 + 0.35 * (s - 1))), n = B * Math.pow(ef, c);
    return { N: arred(n), ef: 100 * ef, estado: n < 30 ? "quase nada: solte a string" : n <= 1000 ? "dá para ler os títulos" : "demais: aperte a string" };
  }
  function triagem(N, seg, passa, minutos) {
    var r = N * seg / 3600, t = N * passa / 100 * minutos / 60;
    return { resumos: r, textos: t, horas: r + t, ficam: N * passa / 100 };
  }

  function fatorial(k, r, h) { var c = Math.pow(2, k), n = c * r; return { combinacoes: c, ensaios: n, horas: n * h }; }
  function cabe(corpos, grupos, niveis) {
    var n = Math.floor(corpos / (grupos * niveis) + 1e-9);
    return { celulas: grupos * niveis, n: n, sobram: corpos - n * grupos * niveis,
      estado: n < 1 ? "falta corpo" : n < 2 ? "sem medir a dispersão" : "mede a dispersão" };
  }

  function pert(O, M, P) { return { TE: (O + 4 * M + P) / 6, sigma: Math.abs(P - O) / 6 }; }
  function chance_prazo(soma, sigma, limite) {
    var z = (limite - soma) / sigma;
    return { folga: limite - soma, z: z, chance: 100 * fi(z), seguro: soma + 1.645 * sigma };
  }
  function caminho(A, B, C, D) {
    var p = A + B + D, q = A + C + D;
    return { prazo: Math.max(p, q), folga: Math.abs(p - q), critico: p > q ? "A, B, D" : q > p ? "A, C, D" : "os dois" };
  }

  function amostra(conf, s, E) { var z = z_de(conf), x = Math.pow(z * s / E, 2); return { z: z, exato: x, n: Math.ceil(x - 1e-9) }; }
  function comparacao(dif, cv, n) {
    var ep = cv * raiz(2 / n);
    return { ep: ep, chance: 100 * fi(dif / ep - 1.96), minima: (1.96 + 0.8416) * ep, n80: Math.ceil(2 * Math.pow((1.96 + 0.8416) * cv / dif, 2) - 1e-9) };
  }

  function normal(mu, sigma, corte) {
    var z = (corte - mu) / sigma;
    return { baixo: mu - 2 * sigma, alto: mu + 2 * sigma, acima: 100 * (1 - fi(z)), z: z };
  }
  function ic(media, s, n, conf) { var m = z_de(conf) * s / raiz(n); return { margem: m, lo: media - m, hi: media + m }; }
  function phacking(k, alfa) { var a = alfa / 100; return { pelo_menos_um: 100 * (1 - Math.pow(1 - a, k)), esperados: k * a, limiar: alfa / k }; }

  function exclusao(media, n, valor, ref, meta) {
    var sem = (media * n - valor) / (n - 1), a = 100 * (media / ref - 1), b = 100 * (sem / ref - 1);
    return { media_sem: sem, ganho_com: a, ganho_sem: b, estado: (a >= meta) !== (b >= meta) ? "a decisão muda" : "a decisão não muda" };
  }
  function deteccao(q, n) { var p = 100 * (1 - Math.pow(1 - q / 100, n)); return { detecta: p, escapa: 100 - p }; }

  function reident(k, n) {
    return { risco: 100 / k, expostos: arred(n / k), estado: k < 2 ? "identificável" : k < 5 ? "misturado em grupo pequeno" : "misturado no grupo" };
  }
  function copias(p, n, juntas) { var ind = n - juntas + 1, x = 100 * Math.pow(p / 100, ind); return { independentes: ind, perda: x, um_em: 100 / x }; }

  function extensao(total, intro, met, res) {
    var d = 100 - intro - met - res, ok = d >= 0;
    function f(x) { return ok ? arred(total * x / 10) / 10 : 0; }
    return { intro_p: f(intro), met_p: f(met), res_p: f(res), disc_p: f(d), disc: d, estado: ok ? "a soma fecha" : "passou de 100 %" };
  }

  function flesch(pal, fra, sil) {
    var a = pal / fra, b = sil / pal, v = 248.835 - 1.015 * a - 84.6 * b;
    return { ppf: a, spp: b, ilf: v, classe: v >= 75 ? "muito fácil" : v >= 50 ? "fácil a médio" : v >= 25 ? "difícil" : "muito difícil" };
  }

  function composto(p, n) { return { risco: 100 * (1 - Math.pow(1 - p / 100, n)), esperados: n * p / 100 }; }
  function amostragem(N, erros, conferidas) {
    var e = Math.min(erros, N), m = Math.min(conferidas, N), p = 1, i;
    for (i = 0; i < arred(m); i++) { p *= Math.max(0, (N - e - i) / (N - i)); }
    return { escapa: 100 * p, pega: 100 * (1 - p), restam: e * (1 - m / N) };
  }

  function prazo(sub, R, rev, resp, prod) { var c = R * (rev + resp), t = sub + c + prod; return { ciclo: c, total: t, meses: t / 4.345 }; }

  function letra(dist, larg) {
    var h = 2 * dist * 1000 * Math.tan(20 / 60 * Math.PI / 180 / 2), pt = h / 0.5 * 72 / 25.4;
    return { altura: h, poster: pt, slide: pt / (larg / 0.3387) };
  }
  function ensaio(minutos) {
    var t = minutos * 60, a = arred(t * .25), b = arred(t * .30), c = arred(t * .30);
    return { problema: a, metodo: b, resultado: c, pedido: t - a - b - c };
  }

  function funil(tri, rej, maior, ac_maior, ac_menor) {
    var t = arred(tri), rv = 100 - t, rj = arred(rv * rej / 100), cv = rv - rj, ma = arred(cv * maior / 100), me = cv - ma,
      ac = arred(ma * ac_maior / 100) + arred(me * ac_menor / 100);
    return { triados: t, revisados: rv, rejeitados: rj, rev_maior: ma, rev_menor: me, desistem: cv - ac, aceitos: ac };
  }
  function caminhos(tri, pares, d_maior, d_menor, dec, prod) {
    var p = tri + pares; return { mesa: tri, parecer: p, maior: p + d_maior + dec + prod, menor: p + d_menor + dec + prod };
  }

  var PARAMS = { replicacao: ["p", "n"], regressao: ["media", "escolhidos", "r", "efeito"], cobertura: ["B", "c", "f", "s"],
    triagem: ["N", "seg", "passa", "minutos"], fatorial: ["k", "r", "h"], cabe: ["corpos", "grupos", "niveis"], pert: ["O", "M", "P"],
    chance_prazo: ["soma", "sigma", "limite"], caminho: ["A", "B", "C", "D"], amostra: ["conf", "s", "E"], comparacao: ["dif", "cv", "n"],
    normal: ["mu", "sigma", "corte"], ic: ["media", "s", "n", "conf"], phacking: ["k", "alfa"], exclusao: ["media", "n", "valor", "ref", "meta"],
    deteccao: ["q", "n"], reident: ["k", "n"], copias: ["p", "n", "juntas"], extensao: ["total", "intro", "met", "res"], flesch: ["pal", "fra", "sil"],
    composto: ["p", "n"], amostragem: ["N", "erros", "conferidas"], prazo: ["sub", "R", "rev", "resp", "prod"], letra: ["dist", "larg"],
    ensaio: ["minutos"], funil: ["tri", "rej", "maior", "ac_maior", "ac_menor"], caminhos: ["tri", "pares", "d_maior", "d_menor", "dec", "prod"] };
  var F = { replicacao: replicacao, regressao: regressao, cobertura: cobertura, triagem: triagem, fatorial: fatorial, cabe: cabe, pert: pert,
    chance_prazo: chance_prazo, caminho: caminho, amostra: amostra, comparacao: comparacao, normal: normal, ic: ic, phacking: phacking,
    exclusao: exclusao, deteccao: deteccao, reident: reident, copias: copias, extensao: extensao, flesch: flesch, composto: composto,
    amostragem: amostragem, prazo: prazo, letra: letra, ensaio: ensaio, funil: funil, caminhos: caminhos };

  function calcular(id, e) {
    if (!F[id]) { throw new Error("instrumento desconhecido: " + id); }
    return F[id].apply(null, PARAMS[id].map(function (k) {
      if (e[k] === undefined || e[k] === null) { throw new Error(id + ": falta a entrada " + k); }
      return +e[k];
    }));
  }

  var api = { INSTRUMENTO_AULA: INSTRUMENTO_AULA, PARAMS: PARAMS, fi: fi, z_de: z_de, calcular: calcular }, _k;
  for (_k in F) { if (F.hasOwnProperty(_k)) { api[_k] = F[_k]; } }
  w.MCInstr = api;
  if (typeof module !== "undefined") { module.exports = api; }
})(typeof window !== "undefined" ? window : {});
