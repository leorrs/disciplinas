/* Gêmeo em JavaScript de abertura_src/instrumentos.py: as mesmas funções, com os mesmos nomes, parâmetros e chaves de
   retorno. Mudou lá, mude aqui: o teste de paridade compara os dois no Node. */
(function (w) {
  "use strict";
  var INSTRUMENTO_AULA = { amplificacao: 1, custo: 1, mtbf: 1, fta: 2, rpn: 2, charpy: 3, griffith: 3, tracao: 4, conexao: 4,
    basquin: 5, goodman: 5, concentrador: 5, paris: 6, miner: 6, hertz: 7, scc: 8, fluencia: 9, lmp: 9, archard: 10, erosao: 10,
    retardada: 11, revenido: 11, murakami: 12, lefm: 12, pod: 12, oring: 13, redundancia: 13, weibull: 14, relaxacao: 14 };
  var PI = Math.PI, raiz = Math.sqrt;
  function log10(x) { return Math.log(x) / Math.LN10; }
  function lim(x, a, b) { return Math.max(a, Math.min(b, x)); }

  function amplificacao(z, r) {
    var D = 1 / raiz(Math.pow(1 - r * r, 2) + Math.pow(2 * z * r, 2)), M = 1 / (2 * z * raiz(Math.max(1e-9, 1 - z * z)));
    return { D: D, Dmax: M, zona: D >= 0.85 * M ? "perto da ressonância" : r < 0.5 ? "quase estático" : r > 1.6 ? "isolado" : "amplificando" };
  }
  function custo(C, k, n) { return { fabrica: C * k, campo: C * k * k, total: C * k * k * n }; }
  function mtbf(falhas, horas) { return { lam: falhas / horas, mtbf: horas / falhas }; }

  function fta(porta, pa, pb, pc) {
    var ou = 1 - (1 - pa) * (1 - pb) * (1 - pc), e = pa * pb * pc;
    return { topo: porta >= 1.5 ? e : ou, ou: ou, e: e };
  }
  function rpn(S, O, D) { var v = S * O * D; return { rpn: v, faixa: v <= 40 ? "baixo" : v <= 100 ? "médio" : v <= 200 ? "alto" : "crítico" }; }

  function charpy(US, LS, T0, C, T) {
    var E = (US + LS) / 2 + (US - LS) / 2 * Math.tanh((T - T0) / C), f = (E - LS) / Math.max(1, US - LS);
    return { E: E, fracao: f, estado: f > 0.7 ? "dúctil" : f < 0.3 ? "frágil" : "transição", kic: 19 * raiz(Math.max(0, E)) };
  }
  function griffith(E_GPa, gama, s) { return { ac_mm: 2 * E_GPa * 1e9 * gama * 1e3 / (PI * Math.pow(s * 1e6, 2)) * 1000 }; }
  function griffith_sf(E_GPa, gama, a_mm) { return raiz(2 * E_GPa * 1e9 * gama * 1e3 / (PI * a_mm / 1000)) / 1e6; }

  function tracao_pontos(E_GPa, sy, su, ef_pct) {
    su = Math.max(su, sy);
    var ey = sy / (E_GPa * 1000) * 100, ef = ef_pct <= ey ? ey + 1 : ef_pct, eu = ey + (ef - ey) * 0.55, p = [[0, 0], [ey, sy]], i;
    for (i = 1; i <= 14; i++) { p.push([ey + (eu - ey) * i / 14, sy + (su - sy) * raiz(i / 14)]); }
    for (i = 1; i <= 8; i++) { p.push([eu + (ef - eu) * i / 8, su + (0.82 * su - su) * i / 8]); }
    return p;
  }
  function tracao(E_GPa, sy, su, ef_pct) {
    var p = tracao_pontos(E_GPa, sy, su, ef_pct), a = 0, i;
    for (i = 1; i < p.length; i++) { a += (p[i][0] - p[i - 1][0]) / 100 * (p[i][1] + p[i - 1][1]) / 2; }
    return { tenacidade: a, resiliencia: sy * sy / (2 * E_GPa * 1000) * 1000, eu_pct: p[15][0],
             classe: a > 60 ? "muito tenaz" : a < 12 ? "pouco tenaz" : "intermediário" };
  }
  function conexao(W, cap, projeto) {
    var c = projeto >= 1.5 ? 2 * W : W;
    return { carga: c, fs: cap / c, fs_original: cap / W, fs_alterado: cap / (2 * W) };
  }

  function basquin(sf, b, sa, se) {
    if (se > 0 && sa <= se) { return { N: null, horas_1000: null }; }
    var N = 0.5 * Math.pow(sa / sf, 1 / b);
    return { N: N, horas_1000: N / 60000 };
  }
  function goodman(su, se, sm, sa) {
    var u = sa / se + sm / su;
    return { uso: u, fs: u > 0 ? 1 / u : null, sa_max: Math.max(0, se * (1 - sm / su)), estado: u < 1 ? "vida infinita" : "vai trincar" };
  }
  var KT = [[1.05, 0.98137, -0.19653], [1.10, 0.95120, -0.23757], [1.20, 0.97098, -0.21796], [1.50, 0.93836, -0.25759],
            [2.00, 0.90879, -0.28598], [3.00, 0.89334, -0.30860], [6.00, 0.87868, -0.33243]];
  function concentrador(M_kNm, D, d, r, a_neuber) {
    var raz = D / d, l = KT[0], i;
    for (i = 1; i < KT.length; i++) { if (Math.abs(KT[i][0] - raz) < Math.abs(l[0] - raz)) { l = KT[i]; } }
    var kt = Math.max(1, l[1] * Math.pow(r / d, l[2])), q = 1 / (1 + raiz(a_neuber / r)), kf = 1 + q * (kt - 1);
    var nom = 32 * M_kNm * 1e6 / (PI * Math.pow(d, 3));
    return { nominal: nom, kt: kt, q: q, kf: kf, local: kf * nom };
  }

  function paris_ciclos(a0_mm, ac_mm, ds, Y, C, m) {
    var a0 = a0_mm / 1000, ac = ac_mm / 1000;
    if (ac <= a0) { return 0; }
    var k = C * Math.pow(Y * ds * raiz(PI), m);
    if (Math.abs(m - 2) < 1e-6) { return Math.log(ac / a0) / k; }
    var p = 1 - m / 2;
    return (Math.pow(ac, p) - Math.pow(a0, p)) / (k * p);
  }
  function paris(cexp, m, ds, a0_mm, Y, ac_mm) {
    function dk(a) { return Y * ds * raiz(PI * a / 1000); }
    return { N: paris_ciclos(a0_mm, ac_mm, ds, Y, Math.pow(10, cexp), m), dk0: dk(a0_mm), dkc: dk(ac_mm) };
  }
  function miner(n1, N1, n2, N2, n3, N3) {
    var d1 = n1 / Math.max(1, N1), d2 = n2 / Math.max(1, N2), d3 = n3 / Math.max(1, N3), D = d1 + d2 + d3;
    return { d1: d1, d2: d2, d3: d3, D: D, repeticoes: D > 0 ? 1 / D : null };
  }

  function hertz(P, R1, R2, E_GPa, nu) {
    var Es = E_GPa * 1e9 / (2 * (1 - nu * nu)), R = 1 / (1000 / R1 + (R2 > 0 ? 1000 / R2 : 0));
    var p0 = raiz(P * 1000 * Es / (PI * R)) / 1e6, a = raiz(4 * P * 1000 * R / (PI * Es)) * 1000;
    return { p0: p0, a_mm: a, z_mm: 0.786 * a, tau: 0.300 * p0 };
  }

  var Y_SCC = 1.12;
  function scc(s, a0_mm, kiscc, dadt, kic) {
    var k0 = Y_SCC * s * raiz(PI * a0_mm / 1000), ac = Math.pow(kic / (Y_SCC * s), 2) / PI * 1000;
    if (a0_mm >= ac) { return { k0: k0, ac_mm: ac, anos: 0, estado: "fratura imediata" }; }
    if (k0 < kiscc) { return { k0: k0, ac_mm: ac, anos: null, estado: "trinca dormente" }; }
    return { k0: k0, ac_mm: ac, anos: (ac - a0_mm) / dadt, estado: "a trinca cresce" };
  }

  function fluencia(T_c, s) {
    var taxa = Math.max(1e-9, 0.5 * Math.pow(s / 100, 5) * Math.exp((T_c - 600) / 15)), tr = 8 / taxa * 1000;
    return { taxa: taxa, tr_h: tr, tr_anos: tr / 8760 };
  }
  function fluencia_eps(T_c, s, t) {
    var r = fluencia(T_c, s);
    return 1 - Math.exp(-t / Math.max(1e-6, 0.12 * r.tr_h)) + r.taxa / 1000 * t + 6 * Math.pow(t / r.tr_h, 8);
  }
  function lmp(T_c, C, s) {
    var L = 31000 - 5000 * log10(s);
    function tr(T) { return Math.pow(10, L / (T + 273) - C); }
    return { lmp: L, tr_h: tr(T_c), tr_anos: tr(T_c) / 8760, fator_10: tr(T_c + 10) / tr(T_c) };
  }

  function archard(k, W, HV, L, f) {
    var v = k * W * L / (9.81e6 * HV) * 1e9;
    return { V_mm3: v, V_duro: v / f, reducao_pct: 100 * (1 - 1 / f) };
  }
  function fd(t) { return Math.sin(t) * Math.pow(Math.cos(t), 6); }
  var MAXD = 0, _i;
  for (_i = 0; _i <= 180; _i++) { MAXD = Math.max(MAXD, fd(_i / 2 * PI / 180)); }
  function erosao(v, n, ang) {
    var q = Math.pow(v / 50, n), t = ang * PI / 180;
    return { taxa: q, ductil: 100 * q * fd(t) / MAXD, fragil: 100 * q * Math.pow(Math.sin(t), 2) };
  }

  function limiar_h(uts, H) { return lim(0.95 - 0.10 * H - 0.22 * lim((uts - 800) / 800, 0, 1.25), 0.08, 0.95); }
  function retardada(uts, H, pct) {
    var l = limiar_h(uts, H), x = pct / 100;
    if (x <= l) { return { limiar_pct: 100 * l, horas: null, estado: "abaixo do limiar" }; }
    return { limiar_pct: 100 * l, horas: lim(0.8 / Math.pow(x - l, 2), 0.5, 1e5), estado: "fratura retardada" };
  }
  function revenido(P, T_c, horas, resfria) {
    var sino = Math.exp(-Math.pow((T_c - 475) / 85, 2)), tf = lim(log10(Math.max(1, horas)) / 4, 0, 1.3), pf = lim(P / 0.01, 0.2, 3);
    var cf = resfria >= 1.5 ? 0.05 : 1, porta = T_c >= 330 && T_c <= 600 ? 1 : T_c > 300 && T_c < 640 ? 0.3 : 0.05;
    var d = 120 * sino * tf * pf * cf * porta;
    return { dfatt: d, estado: d >= 40 ? "fragilizado" : d >= 15 ? "atenção" : "sem perda relevante" };
  }

  function murakami(HV, area, C) { return { sw: C * (HV + 120) / Math.pow(area, 1 / 6), dkth: 3.3e-3 * (HV + 120) * Math.pow(area, 1 / 3) }; }
  function lefm(kic, s, Y) { var ac = Math.pow(kic / (Y * s), 2) / PI * 1000; return { ac_mm: ac, metade_kic: ac / 4 }; }
  function pod(a, a50, k) { return { p: 1 / (1 + Math.exp(-k * (a - a50))), a90: a50 + Math.log(9) / k }; }

  var VOOS_ORING = [[11.7, 2], [13.9, 1], [14.4, 1], [17.2, 1], [18.9, 0], [19.4, 0], [19.4, 0], [19.4, 0], [20.0, 0], [20.6, 0],
    [21.1, 1], [21.1, 0], [21.1, 1], [21.1, 0], [22.2, 0], [22.8, 0], [23.9, 0], [23.9, 2], [24.4, 0], [24.4, 0], [25.6, 0],
    [26.1, 0], [27.2, 0]], VOO_MAIS_FRIO = 11.7;
  function oring(T, T50, k) {
    var p = 1 / (1 + Math.exp((T - T50) / k));
    return { p: p, aneis: 6 * p, zona: T < VOO_MAIS_FRIO ? "extrapolação" : "dentro dos dados" };
  }
  function redundancia(R_pct, n) { var R = R_pct / 100; return { serie_pct: 100 * Math.pow(R, n), paralelo_pct: 100 * (1 - Math.pow(1 - R, n)) }; }

  function weibull(s, s0, m, v) {
    var x = Math.pow(s / s0, m);
    return { p_ref: -Math.expm1(-x), p: -Math.expm1(-v * x), s_car: s0 * Math.pow(v, -1 / m) };
  }
  function relaxacao(s0, tau, t) { var g = Math.exp(-t / tau); return { s: s0 * g, resta_pct: 100 * g, def_pct: -100 * Math.expm1(-t / tau) }; }

  /* a ordem dos parâmetros de cada instrumento: a mesma da assinatura em Python */
  var PARAMS = { amplificacao: ["z", "r"], custo: ["C", "k", "n"], mtbf: ["falhas", "horas"], fta: ["porta", "pa", "pb", "pc"],
    rpn: ["S", "O", "D"], charpy: ["US", "LS", "T0", "C", "T"], griffith: ["E_GPa", "gama", "s"],
    tracao: ["E_GPa", "sy", "su", "ef_pct"], conexao: ["W", "cap", "projeto"], basquin: ["sf", "b", "sa", "se"],
    goodman: ["su", "se", "sm", "sa"], concentrador: ["M_kNm", "D", "d", "r", "a_neuber"],
    paris: ["cexp", "m", "ds", "a0_mm", "Y", "ac_mm"], miner: ["n1", "N1", "n2", "N2", "n3", "N3"],
    hertz: ["P", "R1", "R2", "E_GPa", "nu"], scc: ["s", "a0_mm", "kiscc", "dadt", "kic"], fluencia: ["T_c", "s"],
    lmp: ["T_c", "C", "s"], archard: ["k", "W", "HV", "L", "f"], erosao: ["v", "n", "ang"], retardada: ["uts", "H", "pct"],
    revenido: ["P", "T_c", "horas", "resfria"], murakami: ["HV", "area", "C"], lefm: ["kic", "s", "Y"], pod: ["a", "a50", "k"],
    oring: ["T", "T50", "k"], redundancia: ["R_pct", "n"], weibull: ["s", "s0", "m", "v"], relaxacao: ["s0", "tau", "t"] };
  var F = { amplificacao: amplificacao, custo: custo, mtbf: mtbf, fta: fta, rpn: rpn, charpy: charpy, griffith: griffith,
    tracao: tracao, conexao: conexao, basquin: basquin, goodman: goodman, concentrador: concentrador, paris: paris, miner: miner,
    hertz: hertz, scc: scc, fluencia: fluencia, lmp: lmp, archard: archard, erosao: erosao, retardada: retardada,
    revenido: revenido, murakami: murakami, lefm: lefm, pod: pod, oring: oring, redundancia: redundancia, weibull: weibull,
    relaxacao: relaxacao };

  function calcular(id, e) {
    if (!F[id]) { throw new Error("instrumento desconhecido: " + id); }
    return F[id].apply(null, PARAMS[id].map(function (k) {
      if (e[k] === undefined || e[k] === null) { throw new Error(id + ": falta a entrada " + k); }
      return +e[k];
    }));
  }

  var api = { INSTRUMENTO_AULA: INSTRUMENTO_AULA, PARAMS: PARAMS, VOOS_ORING: VOOS_ORING, VOO_MAIS_FRIO: VOO_MAIS_FRIO, Y_SCC: Y_SCC,
    griffith_sf: griffith_sf, tracao_pontos: tracao_pontos, paris_ciclos: paris_ciclos, fluencia_eps: fluencia_eps,
    limiar_h: limiar_h, calcular: calcular }, _k;
  for (_k in F) { if (F.hasOwnProperty(_k)) { api[_k] = F[_k]; } }
  w.AFInstr = api;
  if (typeof module !== "undefined") { module.exports = api; }
})(typeof window !== "undefined" ? window : {});
