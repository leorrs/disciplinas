/* Gêmeo em JS de abertura_src/instrumentos.py: as fórmulas dos instrumentos das páginas das aulas,
   com os mesmos nomes, parâmetros e chaves de retorno. Usado pelo instrumento ao vivo dos decks e,
   no Node, por _test_desafio.py::test_paridade_js. */
(function (w) {
  "use strict";
  var ANO_S = 365.25 * 86400, FICK_CRITICO = 0.593;
  var INSTRUMENTO_AULA = { margem: 1, fad: 2, transicao: 2, pod: 3, barlow: 4, paris: 5, junta: 6, vida: 7, lmp: 8,
    rsf: 9, risco: 10, tendencia: 11, weibull: 12, poisson: 12, dispersao: 13, barreiras: 13, fick: 14,
    tracao: 99, aro: 99, charpy: 99, basquin: 99, kt: 99, fluencia: 99, interferencia: 99, normal: 99, kfator: 99 };
  function nulo(x) { return x === undefined || x === null; }

  function margem(C, D, rc_pct, rd_pct, fs_min) {
    var rc = rc_pct / 100, rd = rd_pct / 100, fs0 = C / D, razao = (1 - rc) / (1 + rd), ano;
    if (fs0 <= fs_min) { ano = "ja"; }
    else if (razao >= 1) { ano = null; }
    else { ano = Math.log(fs_min / fs0) / Math.log(razao); }
    return { fs0: fs0, razao: razao, fs20: fs0 * Math.pow(razao, 20), ano_cruza: ano };
  }

  function curvaFad(lr) { return (1 - 0.14 * lr * lr) * (0.3 + 0.7 * Math.exp(-0.65 * Math.pow(lr, 6))); }

  function fad(s, sy, su, kmat, a_mm, Y) {
    var a = a_mm / 1000, lrmax = (sy + su) / (2 * sy);
    var kr = Y * s * Math.sqrt(Math.PI * a) / kmat, lr = s / sy;
    var dentro = (lr <= lrmax) && (kr <= curvaFad(lr));
    var acrit = (1 / Math.PI) * Math.pow(kmat / (Y * s), 2) * 1000;
    return { kr: kr, lr: lr, lrmax: lrmax, dentro: dentro, acrit_mm: acrit, margem: dentro ? curvaFad(lr) / kr : 0 };
  }

  function pod(a, a50, b) { return 1 / (1 + Math.exp(-b * (Math.log(a) - Math.log(a50)))); }
  function a90(a50, b) { return a50 * Math.pow(9, 1 / b); }
  function a9095(a50, b, fc) { return fc * a90(a50, b); }

  function barlow(t_us, v, D, S, F, E) {
    var esp = v * (t_us * 1e-6) / 2 * 1000;
    return { esp_mm: esp, P_MPa: 2 * S * esp * F * E / D };
  }

  function paris_ciclos(ad_mm, ac_mm, ds, Y, C, m) {
    var ad = ad_mm / 1000, ac = ac_mm / 1000;
    var k = C * Math.pow(Y * ds * Math.sqrt(Math.PI), m);
    if (Math.abs(m - 2) < 1e-6) { return Math.log(ac / ad) / k; }
    var p = 1 - m / 2;
    return (Math.pow(ac, p) - Math.pow(ad, p)) / (k * p);
  }

  function vida_remanescente(t_ant, t_atual, dt_anos, t_min, teto) {
    if (teto === undefined) { teto = 10; }
    var cr = (t_ant - t_atual) / dt_anos;
    if (cr <= 0) { return { cr: cr, rl: null, intervalo: teto }; }
    var rl = (t_atual - t_min) / cr;
    return { cr: cr, rl: rl, intervalo: Math.min(rl / 2, teto) };
  }

  function rsf(t_mm, t_c, s, D, mawp) {
    var rt = t_mm / t_c;
    if (rt >= 1) { rt = 0.999; }
    var lam = 1.285 * s / Math.sqrt(D * t_c), mt = Math.sqrt(1 + 0.48 * lam * lam);
    var valor = rt / (1 - (1 - rt) / mt), mawp_r;
    if (mawp === undefined || mawp === null) { mawp_r = null; }
    else { mawp_r = valor < 0.9 ? mawp * valor / 0.9 : mawp; }
    return { rt: rt, lam: lam, mt: mt, rsf: valor, aceito: valor >= 0.9, mawp_r: mawp_r };
  }

  function lmp(sigma) { return 25900 - 2780 * Math.log10(sigma); }
  function horas_ruptura(sigma, T_c, C) {
    if (C === undefined) { C = 20; }
    return Math.pow(10, lmp(sigma) / (T_c + 273.15) - C);
  }
  function fator_temperatura(sigma, T_c, dT) {
    if (dT === undefined) { dT = 20; }
    return horas_ruptura(sigma, T_c + dT) / horas_ruptura(sigma, T_c);
  }

  /* Aula 8: Larson-Miller, fração de vida consumida, efeito de mais 20 °C e a soma de Robinson */
  function lmp_vida(sigma, T_c, horas, C, horas2, T2_c) {
    if (C === undefined) { C = 20; }
    if (nulo(horas2)) { horas2 = 0; }
    if (!(sigma > 0 && T_c > 0 && horas >= 0 && C > 0 && horas2 >= 0)) {
      throw new Error("lmp: tensão, temperatura e C positivos; horas não negativas");
    }
    if (nulo(T2_c)) { T2_c = T_c + 20; }
    var tr = horas_ruptura(sigma, T_c, C), tr20 = horas_ruptura(sigma, T_c + 20, C);
    var f1 = horas / tr, f2 = horas2 / horas_ruptura(sigma, T2_c, C), total = f1 + f2;
    return { lmp: lmp(sigma), tr_h: tr, tr_anos: tr / 8760, fracao: f1,
      tr20_anos: tr20 / 8760, razao20: tr / tr20, fator20: tr20 / tr,
      fracao2: f2, fracao_total: total, parcela2: total > 0 ? f2 / total : 0,
      parcela_tempo2: horas + horas2 > 0 ? horas2 / (horas + horas2) : 0 };
  }

  /* Aula 6: junta rebitada, tensão no furo crítico e vida relativa à junta de 3 fileiras */
  var JUNTA_LAMBDA = { 1: 1.00, 2: 0.62, 3: 0.40, 4: 0.32 };
  function junta(P, w, t, d, n, m, nref) {
    if (!(P > 0 && w > d && t > 0 && d > 0 && m > 0 && nref > 0)) {
      throw new Error("junta: carga, espessura, diâmetro, expoente e vida positivos; passo maior que o diâmetro");
    }
    n = Math.min(4, Math.max(1, Math.floor(n + 0.5)));
    var sl = P * 1000 / ((w / 1000 - d / 1000) * (t / 1000)) / 1e6;
    var sref = sl * (1 + 2 * JUNTA_LAMBDA[3]), sf = sl * (1 + 2 * JUNTA_LAMBDA[n]);
    var vida = Math.floor(nref * Math.pow(sf / sref, -m) + 0.5);
    return { s_liq: sl, s_furo: sf, s_ref: sref, razao_tensao: sf / sref, vida: vida, fracao: vida / nref };
  }

  /* Aula 10: probabilidade em camadas, consequência e a matriz 5 × 5 */
  var RISCO_LIM_P = [1e-5, 1e-4, 1e-3, 1e-2], RISCO_LIM_C = [10, 100, 1000, 10000];
  var RISCO_FAIXAS = ["baixa", "média-baixa", "média", "média-alta", "alta"], RISCO_INTERVALOS = [10, 8, 5, 3, 1.5];
  function faixa(v, lim) { var i = 0; while (i < lim.length && v > lim[i]) { i++; } return i; }
  function risco_nivel(ip, ic) {
    var soma = ip + ic;
    return soma >= 6 ? 4 : (soma >= 5 ? 3 : (soma >= 3 ? 2 : (soma >= 2 ? 1 : 0)));
  }
  function risco(fg, fd, ef, fm, cof, fd_esq) {
    if (nulo(fd_esq)) { fd_esq = 0; }
    if (!(fg > 0 && fd > 0 && ef > 0 && fm > 0 && cof > 0 && fd_esq >= 0)) {
      throw new Error("risco: frequência, fator de dano, efetividade, gestão e consequência positivos");
    }
    var fd_total = fd * ef + fd_esq, pof = fg * fd_total * fm;
    var ip = faixa(pof, RISCO_LIM_P), ic = faixa(cof, RISCO_LIM_C), nivel = risco_nivel(ip, ic);
    return { fd_total: fd_total, pof: pof, faixa_p: ip + 1, faixa_c: ic + 1, nivel: nivel + 1,
      faixa: RISCO_FAIXAS[nivel], intervalo_anos: RISCO_INTERVALOS[nivel], piora_esq: fd_total / (fd * ef) };
  }

  /* Aula 11: critério de variação e tempo até o limite pela tendência, com incerteza e intervalo */
  function variacao_significativa(base, atual, fronteira_bc, fracao) {
    if (fracao === undefined) { fracao = 0.25; }
    var variacao = Math.abs(atual - base), limiar = fracao * fronteira_bc;
    return { variacao: variacao, limiar_variacao: limiar, investigar: variacao > limiar };
  }
  function tendencia(v, L, taxa, intervalo, incerteza_pct, base, fronteira_bc) {
    if (!(taxa > 0 && L > v && intervalo > 0)) {
      throw new Error("tendência: taxa e intervalo positivos e limite acima do valor atual");
    }
    var tt = (L - v) / taxa, v_pior = v * (1 + incerteza_pct / 100);
    var t_pior = Math.max(0, (L - v_pior) / taxa), margem = t_pior - intervalo;
    var r = { t_limite: tt, v_pior: v_pior, t_pior: t_pior, margem: margem,
      perda_pct: (1 - Math.max(0, margem) / tt) * 100, variacao: null, limiar_variacao: null, investigar: null };
    if (!nulo(base) && !nulo(fronteira_bc)) {
      var c = variacao_significativa(base, v, fronteira_bc);
      r.variacao = c.variacao; r.limiar_variacao = c.limiar_variacao; r.investigar = c.investigar;
    }
    return r;
  }

  /* Aula 12: ajuste de Weibull por postos medianos, confiabilidade e limite de Poisson */
  function weibull_ajuste(tempos, suspensoes) {
    var ts = tempos.filter(function (x) { return x > 0; }).map(Number).sort(function (a, b) { return a - b; });
    if (ts.length < 2) { throw new Error("weibull: o ajuste pede pelo menos dois tempos de falha"); }
    var n = ts.length + Math.max(0, Math.trunc(suspensoes || 0));
    var pts = ts.map(function (x, k) { return [Math.log(x), Math.log(-Math.log(1 - (k + 1 - 0.3) / (n + 0.4)))]; });
    var mx = 0, my = 0, num = 0, den = 0;
    pts.forEach(function (p) { mx += p[0]; my += p[1]; });
    mx /= pts.length; my /= pts.length;
    pts.forEach(function (p) { num += (p[0] - mx) * (p[1] - my); den += (p[0] - mx) * (p[0] - mx); });
    if (den === 0) { throw new Error("weibull: os tempos de falha são todos iguais"); }
    var beta = num / den, inter = my - beta * mx, eta = Math.exp(-inter / beta);
    return { n: n, beta: beta, eta: eta, b10: eta * Math.pow(0.10536, 1 / beta), intercepto: inter, pontos: pts };
  }
  function weibull(beta, eta, t) {
    if (!(beta > 0 && eta > 0 && t > 0)) { throw new Error("weibull: β, η e t positivos"); }
    var R = Math.exp(-Math.pow(t / eta, beta));
    return { beta: beta, eta: eta, b10: eta * Math.pow(0.10536, 1 / beta), R: R, F: 1 - R };
  }
  var POISSON_MULT = [2.996, 4.744, 6.296, 7.754, 9.154, 10.513, 11.842, 13.148, 14.435, 15.705, 16.962];
  function poisson(k, E, alvo) {
    if (!(E > 0)) { throw new Error("poisson: exposição positiva"); }
    k = Math.max(0, Math.min(10, Math.floor(k)));
    var r = { k: k, mult: POISSON_MULT[k], taxa_pontual: k / E, lim_sup: POISSON_MULT[k] / E,
      exposicao_necessaria: null, vezes: null };
    if (!nulo(alvo) && alvo > 0) {
      var nec = POISSON_MULT[0] / alvo;
      r.exposicao_necessaria = nec; r.vezes = nec / E;
    }
    return r;
  }

  /* Aula 13: dispersão do fator de segurança e barreiras com causa comum */
  function phi(x) {
    var s = x < 0 ? -1 : 1, z = Math.abs(x) / Math.sqrt(2), t = 1 / (1 + 0.3275911 * z);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z);
    return 0.5 * (1 + s * y);
  }
  function pf(fs, cv) { return 1 - phi((fs - 1) / (cv * fs)); }
  function dispersao(fs, cv_pct, fs_ref) {
    var cv = cv_pct / 100;
    if (!(fs > 0 && cv > 0)) { throw new Error("dispersão: fator de segurança e coeficiente de variação positivos"); }
    var p = pf(fs, cv);
    var r = { sd: cv * fs, beta: (fs - 1) / (cv * fs), pf: p, um_em: 1 / p, um_em_cv80: 1 / pf(fs, cv * 0.8),
      beta_ref: null, pf_ref: null, um_em_ref: null, razao: null };
    if (!nulo(fs_ref) && fs_ref > 0) {
      var pr = pf(fs_ref, cv);
      r.beta_ref = (fs_ref - 1) / (cv * fs_ref); r.pf_ref = pr; r.um_em_ref = 1 / pr; r.razao = p / pr;
    }
    return r;
  }
  function barreiras(n, p, cc_pct) {
    var bc = cc_pct / 100;
    if (!(p > 0 && p < 1 && bc >= 0 && bc <= 1)) { throw new Error("barreiras: p entre 0 e 1 e causa comum entre 0 e 100%"); }
    n = Math.max(1, Math.min(5, Math.floor(n)));
    var ideal = Math.pow(p, n), real = bc * p + (1 - bc) * Math.pow(p, n);
    return { n: n, ideal: ideal, real: real, fator: real / ideal, um_em: 1 / real, domina: bc * p / real };
  }

  function erfc(z) {
    if (z === 0) { return 1; }
    var t = 1 / (1 + 0.3275911 * z);
    return (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z);
  }

  function fick_concentracao(x_mm, t_anos, D_e12, cs) {
    if (x_mm === 0) { return cs; }
    if (t_anos === 0) { return 0; }
    var d = D_e12 * 1e-12;
    return cs * erfc(x_mm / 1000 / (2 * Math.sqrt(d * t_anos * ANO_S)));
  }

  function fick_iniciacao(D_e12, cs, cobrimento_mm, critico) {
    if (critico === undefined) { critico = FICK_CRITICO; }
    if (cs <= critico) { return null; }
    var a = 0, b = 8, i, meio;
    for (i = 0; i < 55; i++) {
      meio = (a + b) / 2;
      if (erfc(meio) > critico / cs) { a = meio; } else { b = meio; }
    }
    var d = D_e12 * 1e-12;
    return Math.pow(cobrimento_mm / 1000, 2) / (4 * d * Math.pow((a + b) / 2, 2) * ANO_S);
  }

  function dano_relativo_dividido(G, P, m) {
    if (m === undefined) { m = 3; }
    return 2 * Math.pow((G + P / 2) / (G + P), m);
  }

  /* Aula 2: curva didática de transição dúctil-frágil, tenacidade (MPa·√m) contra temperatura (°C) */
  function transicao(T, k_inf, k_sup, T0, C) {
    return k_inf + (k_sup - k_inf) / (1 + Math.exp(-(T - T0) / C));
  }

  /* Aula de fundamentos (99), desenho de 07/12/2026: as mesmas fórmulas de abertura_src/instrumentos.py */
  var ENCRUAMENTO_N = 0.35, QUEDA_ESTRICCAO = 0.15;
  function tracao(E_GPa, sy, su, eu, ef, eps) {
    var ey = sy / (E_GPa * 1000);
    if (eps <= ey) { return { sig: E_GPa * 1000 * eps, fase: "elástica" }; }
    if (eps <= eu) { return { sig: sy + (su - sy) * Math.pow((eps - ey) / (eu - ey), ENCRUAMENTO_N), fase: "encruamento" }; }
    if (eps <= ef) { return { sig: su - QUEDA_ESTRICCAO * su * Math.pow((eps - eu) / (ef - eu), 2), fase: "estricção" }; }
    return { sig: 0, fase: "rompeu" };
  }
  function aro(P, D, t) { return { sig: P * D / (2 * t) }; }
  function charpy(m, h0, h1) { return { E_J: m * 9.81 * (h0 - h1) }; }
  function basquin(ds, C, m) { return { N: C * Math.pow(ds, -m) }; }
  function kt(a, b, s) { var k = 1 + 2 * a / b; return { kt: k, pico: k * s }; }
  function fluencia(e0, A, tau, taxa, t3, B, tau3, t) {
    var eps = e0 + A * (1 - Math.exp(-t / tau)) + taxa * t + (t > t3 ? B * (Math.exp((t - t3) / tau3) - 1) : 0);
    return { eps: eps, estagio: t < 3 * tau ? "primário" : (t <= t3 ? "secundário" : "terciário") };
  }
  function interferencia(muR, sR, muS, sS) {
    var z = (muR - muS) / Math.sqrt(sR * sR + sS * sS);
    return { z: z, pf: 1 - phi(z), fs: muR / muS };
  }
  function normal(mu, s, x) { var z = (x - mu) / s; return { z: z, F: phi(z) }; }

  function kfator(Y, s, a_mm) { return { K: Y * s * Math.sqrt(Math.PI * a_mm / 1000) }; }

  function calcular(id, e) {
    switch (id) {
      case "margem": return margem(e.C, e.D, e.rc_pct, e.rd_pct, e.fs_min);
      case "fad": return fad(e.s, e.sy, e.su, e.kmat, e.a_mm, e.Y);
      case "transicao": return { k: transicao(e.T, e.k_inf, e.k_sup, e.T0, e.C) };
      case "pod": return { p: pod(e.a, e.a50, e.b), a90: a90(e.a50, e.b), a9095: a9095(e.a50, e.b, e.fc) };
      case "barlow": return barlow(e.t_us, e.v, e.D, e.S, e.F, e.E);
      case "paris":
        var N = paris_ciclos(e.ad_mm, e.ac_mm, e.ds, e.Y, e.C, e.m), T = N / e.ciclos_ano;
        return { N: N, T_anos: T, intervalo_anos: T / e.fator };
      case "vida": return vida_remanescente(e.t_ant, e.t_atual, e.dt_anos, e.t_min, e.teto);
      case "rsf": return rsf(e.t_mm, e.t_c, e.s, e.D, e.mawp);
      case "junta": return junta(e.P, e.w, e.t, e.d, e.n, e.m, e.nref);
      case "lmp": return lmp_vida(e.sigma, e.T_c, e.horas, e.C, e.horas2, e.T2_c);
      case "risco": return risco(e.fg, e.fd, e.ef, e.fm, e.cof, e.fd_esq);
      case "tendencia": return tendencia(e.v, e.L, e.taxa, e.intervalo, e.incerteza_pct, e.base, e.fronteira_bc);
      case "weibull":
        if (!nulo(e.tempos)) {
          var aj = weibull_ajuste(e.tempos, e.suspensoes);
          return weibull(aj.beta, aj.eta, e.t);
        }
        if (nulo(e.beta) || nulo(e.eta)) { throw new Error("weibull: informe β e η, ou os tempos de falha"); }
        return weibull(e.beta, e.eta, e.t);
      case "poisson": return poisson(e.k, e.E, e.alvo);
      case "dispersao": return dispersao(e.fs, e.cv_pct, e.fs_ref);
      case "barreiras": return barreiras(e.n, e.p, e.cc_pct);
      case "fick":
        var r = { t_inic: fick_iniciacao(e.D_e12, e.cs, e.cobrimento_mm) };
        if (e.t_anos !== undefined) { r.conc = fick_concentracao(e.cobrimento_mm, e.t_anos, e.D_e12, e.cs); }
        return r;
    }
    switch (id) {
      case "tracao": return tracao(e.E_GPa, e.sy, e.su, e.eu, e.ef, e.eps);
      case "aro": return aro(e.P, e.D, e.t);
      case "charpy": return charpy(e.m, e.h0, e.h1);
      case "basquin": return basquin(e.ds, e.C, e.m);
      case "kt": return kt(e.a, e.b, e.s);
      case "fluencia": return fluencia(e.e0, e.A, e.tau, e.taxa, e.t3, e.B, e.tau3, e.t);
      case "interferencia": return interferencia(e.muR, e.sR, e.muS, e.sS);
      case "normal": return normal(e.mu, e.s, e.x);
      case "kfator": return kfator(e.Y, e.s, e.a_mm);
    }
    throw new Error("instrumento desconhecido: " + id);
  }

  var api = {
    INSTRUMENTO_AULA: INSTRUMENTO_AULA, margem: margem, fad: fad, transicao: transicao, pod: pod, a90: a90, a9095: a9095,
    barlow: barlow, paris_ciclos: paris_ciclos, vida_remanescente: vida_remanescente, rsf: rsf,
    horas_ruptura: horas_ruptura, fator_temperatura: fator_temperatura, lmp_vida: lmp_vida, junta: junta,
    risco: risco, risco_nivel: risco_nivel, variacao_significativa: variacao_significativa, tendencia: tendencia,
    weibull_ajuste: weibull_ajuste, weibull: weibull, poisson: poisson, dispersao: dispersao, barreiras: barreiras,
    fick_concentracao: fick_concentracao, fick_iniciacao: fick_iniciacao,
    dano_relativo_dividido: dano_relativo_dividido, tracao: tracao, aro: aro, charpy: charpy, basquin: basquin,
    kt: kt, fluencia: fluencia, interferencia: interferencia, normal: normal, kfator: kfator, calcular: calcular
  };
  w.IEInstr = api;
  if (typeof module !== "undefined") { module.exports = api; }
})(typeof window !== "undefined" ? window : {});
