/* Gêmeo em JavaScript de abertura_src/instrumentos.py: as mesmas funções, com os mesmos nomes, parâmetros e chaves de
   retorno. Mudou lá, mude aqui: o teste de paridade compara os dois no Node. */
(function (w) {
  "use strict";
  var INSTRUMENTO_AULA = { celula: 1, vies: 1, descoberta: 1, semelhanca: 2, arrhenius: 2, replicas_req: 3, fatorial: 3, matriz: 3,
    hertz_esfera: 4, archard: 4, stickslip: 4, stribeck: 5, filme: 5, vida_l10: 5, percurso: 6, potencia: 6, rigidez: 7, modos: 7,
    transmissao: 7, abbe: 7, rampa: 8, ciclo: 8, degrau: 8, freio: 8, ponte: 9, cruzada: 9, banda: 9, piezo: 9, aliasing: 10,
    conversor: 10, filtro: 10, orcamento: 11, replicas: 11, forca_padrao: 11, parada: 12, risco: 12, energia: 12, lote: 13,
    caminho: 13, en: 14, servico: 14 };
  var PI = Math.PI, raiz = Math.sqrt, K_BOLTZ = 8.617e-5, FATOR_FASE = { 1: 0.1, 2: 1, 3: 3 };
  function hip(a, b) { return raiz(a * a + b * b); }
  function log10(x) { return Math.log(x) / Math.LN10; }
  function lim(x, a, b) { return Math.max(a, Math.min(b, x)); }

  function celula(teta, mu, N) {
    var a = teta * PI / 180, F = mu * N * Math.cos(a) + N * Math.sin(a);
    return { F_real: mu * N, F_lida: F, mu_lido: F / N, erro_pct: 100 * (F / N / mu - 1) };
  }
  function vies(mu0, vies_pct, ruido_pct, n) {
    var ep = ruido_pct / 100 * mu0 / raiz(n), media = mu0 * (1 + vies_pct / 100);
    return { media: media, ep: ep, folga: 2 * ep, estado: Math.abs(media - mu0) <= 2 * ep ? "contém o valor verdadeiro" : "exclui o valor verdadeiro" };
  }
  function descoberta(meses, horas, hora, insumos, fase) {
    var m = 4.33 * horas * hora + insumos, a = meses * m, r = FATOR_FASE[lim(Math.round(fase), 1, 3)] * a;
    return { mensal: m, afundado: a, retrabalho: r, total: a + r };
  }

  function semelhanca(Lp, Vp, N, rnu) {
    var vre = Vp * N * rnu, vfr = Vp / raiz(N), q = vre / vfr;
    return { Lm: Lp / N, V_re: vre, V_fr: vfr, razao: q, estado: q >= 0.83 && q <= 1.2 ? "as duas fecham" : "escolha qual força domina" };
  }
  function arrhenius(Tuso, Tens, Ea, Tlim, dur) {
    var af = Math.exp(Ea / K_BOLTZ * (1 / (Tuso + 273.15) - 1 / (Tens + 273.15)));
    return { AF: af, horas: af * dur, anos: af * dur / 8766, estado: Tens <= Tlim ? "mesmo mecanismo" : "outro mecanismo" };
  }

  function replicas_req(dif_pct, s_pct, h, sem) {
    var u = dif_pct / raiz(2), n = Math.ceil(Math.pow(2 * s_pct / u, 2) - 1e-9);
    return { umax_pct: u, n: n, ensaios: 2 * n, horas: 2 * n * h, semanas: 2 * n * h / sem };
  }
  function fatorial(k, n, r, h, f, s) {
    var c = Math.pow(n, k) / f, e = c * r;
    return { condicoes: c, ensaios: e, horas: e * h, semanas: e * h / s };
  }
  var PUGH = { a: [0, 0, 0, 0, 0], b: [1, 0, 1, -1, 0], c: [-1, -1, 1, 1, -1] };   /* fidelidade, incerteza, custo, prazo, segurança */
  function matriz(w1, w2, w3, w4, w5) {
    var p = [w1, w2, w3, w4, w5], r = {}, topo, v;
    ["a", "b", "c"].forEach(function (x) { r[x] = PUGH[x].reduce(function (s, m, i) { return s + m * p[i]; }, 0); });
    topo = Math.max(r.a, r.b, r.c); v = ["a", "b", "c"].filter(function (x) { return r[x] === topo; });
    r.vence = v.length > 1 ? "empate no topo" : { a: "A, comercial", b: "B, da casa", c: "C, adaptada" }[v[0]];
    return r;
  }

  function hertz_esfera(F, R, E_GPa, nu) {
    var E = E_GPa * 1e9 / (2 * (1 - nu * nu)), r = R / 1000, a = Math.pow(3 * F * r / (4 * E), 1 / 3);
    return { a_um: a * 1e6, diam_um: 2 * a * 1e6, p0: 3 * F / (2 * PI * a * a) / 1e9, delta_um: a * a / r * 1e6 };
  }
  function archard(K, F, s, H_GPa) { var V = K * F * s / H_GPa; return { V: V, taxa: F * s ? V / (F * s) : 0 }; }
  var STICK = { fs: 4, fk: 2.5, massa: 0.2, c: 0.5 };
  function stickslip(rigidez, arraste) {
    var q = rigidez * arraste / 1000;
    return { taxa: q, t1: STICK.fs / q, queda: Math.min(2 * (STICK.fs - STICK.fk), STICK.fs), salto_mm: 2 * (STICK.fs - STICK.fk) / rigidez * 1000 };
  }
  function stickslip_curva(rigidez, arraste, fim) {
    var dt = 0.0002, u = arraste / 1000, p = STICK, pos = 0, vel = 0, preso = true, d = [], i, t, mola, s, prox, n = Math.round((fim || 1.5) / dt);
    for (i = 0; i <= n; i++) {
      t = i * dt; mola = rigidez * (u * t - pos);
      if (i % 25 === 0) { d.push([t, mola]); }
      if (preso && Math.abs(mola) > p.fs) { preso = false; }
      if (preso) { continue; }
      s = Math.sign(vel) || Math.sign(mola); prox = vel + dt * (mola - p.c * vel - p.fk * s) / p.massa;
      if (vel * prox <= 0 && vel !== 0 && Math.abs(mola) <= p.fs) { preso = true; vel = 0; } else { vel = prox; pos += vel * dt; }
    }
    return d;
  }

  function stribeck_mu(H) { return .006 + .11 / (1 + Math.pow(H / 1.25e-7, 1.35)) + .0032 * Math.pow(H / 4e-7, .63); }
  function stribeck(oleo, rpm, p_MPa) {
    var H = oleo / 1000 * (rpm / 60) / (p_MPa * 1e6);
    return { He: H, mu: stribeck_mu(H), regime: H < 5e-8 ? "limite" : H < 8e-7 ? "misto" : "hidrodinâmico" };
  }
  function filme_h(vis, vel) {
    var E = 230e9, R = .010, G = 20e-9 * E, W = 50 / (E * R * R);
    return 1e6 * R * 3.63 * Math.pow(vis / 1000 * vel / (E * R), .68) * Math.pow(G, .49) * Math.pow(W, -.073) * (1 - Math.exp(-.68));
  }
  function filme(vis, vel, rug) {
    var h = filme_h(vis, vel), s = Math.SQRT2 * rug, l = h / s;
    return { h: h, sigma: s, lam: l, estado: l < 1 ? "asperezas se tocam" : l <= 3 ? "regime misto" : "filme separa" };
  }
  function vida_l10(C, P, rpm, tipo) { var L = Math.pow(C / P, tipo >= 1.5 ? 10 / 3 : 3); return { L10: L, horas: L * 1e6 / (60 * rpm) }; }

  function percurso(raio, rpm, minutos, F, V) {
    var v = 2 * PI * raio / 1000 * rpm / 60, s = v * minutos * 60;
    return { v: v, s: s, voltas: rpm * minutos, taxa: F * s ? V / (F * s) : 0 };
  }
  function potencia(T, rpm, ef1, ef2) {
    var p = T * 2 * PI * rpm / 60000, e = ef1 * ef2 / 1e4;
    return { circula: p, repoe: p * (1 - e), laco_pct: 100 * e, economia: e < 1 ? 1 / (1 - e) : null };
  }

  function rigidez(coluna, junta, F) {
    var k = 1 / (1 / coluna + 1 / junta);
    return { k: k, delta: F / k, coluna_um: F / coluna, junta_um: F / junta, junta_pct: 100 * k / junta };
  }
  function modos(vao, massa) {
    var E = 200e9, I = .04 * Math.pow(.02, 3) / 12, A = .04 * .02, rho = 7850, L = vao / 100;
    return { viga: 1.875104 * 1.875104 / (2 * PI * L * L) * raiz(E * I / (rho * A)), portico: raiz(24 * E * I / (L * L * L * massa)) / (2 * PI) };
  }
  function transmissao(zeta, r) {
    var T = hip(1, 2 * zeta * r) / hip(1 - r * r, 2 * zeta * r);
    return { T: T, zona: T > 1.0001 ? "amplifica" : r > 1 ? "isola" : "acompanha o piso" };
  }
  function abbe(h, giro) { return { erro: h * giro }; }

  function rampa(J, om, t, Tres) { var a = om / t, T = Tres + J * a; return { alfa: a, T: T, P: T * om, rpm: om * 30 / PI }; }
  function ciclo(pico, t1, patamar, t2, repouso) {
    var p = t1 + t2 + repouso; return { eficaz: raiz((pico * pico * t1 + patamar * patamar * t2) / p), periodo: p, pico: pico };
  }
  function degrau_curva(kp, ki, kd) {
    var dt = .001, tau = .24, alvo = 10, L = 18, F = 0, ant = 0, der = 0, integ = 0, d = [], n = 3000, i, e, livre, u;
    for (i = 0; i <= n; i++) {
      e = alvo - F;
      if (i % 10 === 0) { d.push([i * dt, F]); }
      der += dt / (.02 + dt) * ((F - ant) / dt - der);
      livre = kp * e + integ - kd * der; u = lim(livre, 0, L);
      if (livre === u || (livre > L && e < 0) || (livre < 0 && e > 0)) { integ += ki * e * dt; }
      ant = F;
      if (i < n) { F += dt * (u - F) / tau; }
    }
    return d;
  }
  function degrau(kp, ki, kd) {
    var d = degrau_curva(kp, ki, kd), pico = -1e9, ult = -1, i;
    for (i = 0; i < d.length; i++) { pico = Math.max(pico, d[i][1]); if (Math.abs(d[i][1] - 10) > .2) { ult = d[i][0]; } }
    return { pico: pico, sobra_pct: Math.max(0, 10 * (pico - 10)), tempo: ult >= 3 - 1e-9 ? null : ult < 0 ? 0 : ult + .01, erro: 10 - d[d.length - 1][1] };
  }
  function freio(b, F, rpm) { var T = F * b; return { T: T, P: T * rpm * PI / 30 / 1000 }; }

  function ponte(eps, K, tipo, Vexc, temp) {
    var b = { 1: 1, 2: 2, 3: 4 }[lim(Math.round(tipo), 1, 3)], z = K * (b === 1 ? 2 * temp : 0) / 4000, s = K * b * eps / 4000 + z;
    return { mVV: s, mV: s * Vexc, zero: z, bracos: b };
  }
  function cruzada(F, e, sc) { var M = F * e / 1000; return { M: M, parasita: sc * M, parasita_pct: F ? 100 * sc * M / F : 0 }; }
  function banda(f, fc) { var g = 1 / hip(1, f / fc); return { amp_pct: 100 * g, perda_pct: 100 * (1 - g), estado: g >= .9 ? "atende 90 %" : "perde demais" }; }
  function piezo(F, tau, t) { var v = F * Math.exp(-t / tau); return { lida: v, perda_pct: F ? 100 * (1 - v / F) : 0 }; }

  function aliasing(f, fs) { var a = Math.abs(f - fs * Math.floor(f / fs + .5)); return { aparente: a, nyquist: fs / 2, estado: f <= fs / 2 ? "fiel" : "frequência falsa" }; }
  function conversor(bits, faixa, ruido) {
    var q = faixa / Math.pow(2, bits), t = hip(ruido / 1000, q / raiz(12));
    return { passo_mV: 1000 * q, quant_mV: 1000 * q / raiz(12), total_mV: 1000 * t, snr: 20 * log10(.5 / Math.SQRT2 / t) };
  }
  function filtro(f, fc) {
    var g = 1 / hip(1, f / fc), a = -Math.atan(f / fc);
    return { amp_pct: 100 * g, dB: 20 * log10(g), fase: a * 180 / PI, atraso_ms: -1000 * a / (2 * PI * f) };
  }

  function orcamento(Ft, Fn, uFt, uFn) {
    var a = uFt / Fn, b = Ft * uFn / (Fn * Fn), u = hip(a, b);
    return { mu: Ft / Fn, p1: a, p2: b, u: u, U: 2 * u, p1_pct: u ? 100 * a * a / (u * u) : 0 };
  }
  function replicas(s, uB, n) { var a = s / raiz(n), u = hip(a, uB); return { uA: a, u: u, U: 2 * u, comum_pct: u ? 100 * uB * uB / (u * u) : 0 }; }
  function forca_padrao(massa, u0, rel) { var F = 9.8 * massa, U = 2 * hip(u0, rel * F); return { F: F, U: U, U_pct: F ? 100 * U / F : 0 }; }

  function parada(det, log, mec, K, C) { var T = det + log + mec; return { T: T, S: K * T / 1000 + C, mec_pct: T ? 100 * mec / T : 0 }; }
  function risco(S, F, P) {
    var s = S >= 1.5 ? 2 : 1, f = F >= 1.5 ? 2 : 1, p = P >= 1.5 ? 2 : 1, i = 2 * (s - 1) + (f - 1) + (p - 1);
    return { PLr: "abcde".charAt(i), indice: i + 1 };
  }
  function energia(J, om) { var E = J * om * om / 2; return { E: E, altura: E / 9.8, rpm: om * 30 / PI }; }

  function lote(prep, fab, preco, n) {
    var f = prep + fab * n, c = preco * n;
    return { fazer: f, comprar: c, igual: preco > fab ? prep / (preco - fab) : null, melhor: f < c ? "fazer" : c < f ? "comprar" : "empate" };
  }
  function caminho(desenho, compra, oficina, integra) {
    return { prazo: desenho + Math.max(compra, oficina) + integra, folga: Math.abs(compra - oficina),
             critico: compra > oficina ? "compra" : oficina > compra ? "oficina" : "os dois" };
  }

  function en(dif, UA, UB, rho) {
    var u = raiz(Math.max(1e-12, UA * UA + UB * UB - 2 * rho * UA * UB)), e = dif / u;
    return { UD: u, En: e, estado: Math.abs(e) <= 1 ? "compatível" : "fora do critério" };
  }
  function servico(ultimo, intervalo, atual, campanha) {
    var p = ultimo + intervalo, f = p - atual;
    return { proximo: p, falta: f, passa: Math.max(0, campanha - f), estado: campanha <= f ? "cabe" : "ultrapassa" };
  }

  var PARAMS = { celula: ["teta", "mu", "N"], vies: ["mu0", "vies_pct", "ruido_pct", "n"], descoberta: ["meses", "horas", "hora", "insumos", "fase"],
    semelhanca: ["Lp", "Vp", "N", "rnu"], arrhenius: ["Tuso", "Tens", "Ea", "Tlim", "dur"], replicas_req: ["dif_pct", "s_pct", "h", "sem"],
    fatorial: ["k", "n", "r", "h", "f", "s"], matriz: ["w1", "w2", "w3", "w4", "w5"], hertz_esfera: ["F", "R", "E_GPa", "nu"],
    archard: ["K", "F", "s", "H_GPa"], stickslip: ["rigidez", "arraste"], stribeck: ["oleo", "rpm", "p_MPa"], filme: ["vis", "vel", "rug"],
    vida_l10: ["C", "P", "rpm", "tipo"], percurso: ["raio", "rpm", "minutos", "F", "V"], potencia: ["T", "rpm", "ef1", "ef2"],
    rigidez: ["coluna", "junta", "F"], modos: ["vao", "massa"], transmissao: ["zeta", "r"], abbe: ["h", "giro"], rampa: ["J", "w", "t", "Tres"],
    ciclo: ["pico", "t1", "patamar", "t2", "repouso"], degrau: ["kp", "ki", "kd"], freio: ["b", "F", "rpm"],
    ponte: ["eps", "K", "tipo", "Vexc", "temp"], cruzada: ["F", "e", "sc"], banda: ["f", "fc"], piezo: ["F", "tau", "t"], aliasing: ["f", "fs"],
    conversor: ["bits", "faixa", "ruido"], filtro: ["f", "fc"], orcamento: ["Ft", "Fn", "uFt", "uFn"], replicas: ["s", "uB", "n"],
    forca_padrao: ["massa", "u0", "rel"], parada: ["det", "log", "mec", "K", "C"], risco: ["S", "F", "P"], energia: ["J", "w"],
    lote: ["prep", "fab", "preco", "n"], caminho: ["desenho", "compra", "oficina", "integra"], en: ["dif", "UA", "UB", "rho"],
    servico: ["ultimo", "intervalo", "atual", "campanha"] };
  var F = { celula: celula, vies: vies, descoberta: descoberta, semelhanca: semelhanca, arrhenius: arrhenius, replicas_req: replicas_req,
    fatorial: fatorial, matriz: matriz, hertz_esfera: hertz_esfera, archard: archard, stickslip: stickslip, stribeck: stribeck, filme: filme,
    vida_l10: vida_l10, percurso: percurso, potencia: potencia, rigidez: rigidez, modos: modos, transmissao: transmissao, abbe: abbe,
    rampa: rampa, ciclo: ciclo, degrau: degrau, freio: freio, ponte: ponte, cruzada: cruzada, banda: banda, piezo: piezo, aliasing: aliasing,
    conversor: conversor, filtro: filtro, orcamento: orcamento, replicas: replicas, forca_padrao: forca_padrao, parada: parada, risco: risco,
    energia: energia, lote: lote, caminho: caminho, en: en, servico: servico };

  function calcular(id, e) {
    if (!F[id]) { throw new Error("instrumento desconhecido: " + id); }
    return F[id].apply(null, PARAMS[id].map(function (k) {
      if (e[k] === undefined || e[k] === null) { throw new Error(id + ": falta a entrada " + k); }
      return +e[k];
    }));
  }

  var api = { INSTRUMENTO_AULA: INSTRUMENTO_AULA, PARAMS: PARAMS, stickslip_curva: stickslip_curva, stribeck_mu: stribeck_mu, filme_h: filme_h,
    degrau_curva: degrau_curva, calcular: calcular }, _k;
  for (_k in F) { if (F.hasOwnProperty(_k)) { api[_k] = F[_k]; } }
  w.PBInstr = api;
  if (typeof module !== "undefined") { module.exports = api; }
})(typeof window !== "undefined" ? window : {});
