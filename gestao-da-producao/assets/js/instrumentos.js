/* Gêmeo em JS de abertura_src/instrumentos.py: as contas de produção das aulas em telas, com os mesmos
   nomes, parâmetros e chaves de retorno. Usado pelo instrumento ao vivo (widgets.js) e, no Node, por
   _test_telas.py::test_paridade_js. Números da Fábrica Aurora: só de FABRICA-AURORA.md. */
(function (w) {
  "use strict";
  var INSTRUMENTO_AULA = { oee: 1, giro: 1, little: 3, takt: 2, eoq: 7, ponto_pedido: 7, cp: 8,
    disponibilidade: 9, equilibrio: 10, mape: 5, abc: 7, gargalo: 6 };
  function nulo(x) { return x === undefined || x === null; }

  function oee(disp_pct, desemp_pct, qual_pct, turno_min) {
    if (nulo(turno_min)) { turno_min = 528; }
    var o = disp_pct / 100 * desemp_pct / 100 * qual_pct / 100;
    return { oee_pct: 100 * o, min_bons: turno_min * o, min_perdidos: turno_min * (1 - o) };
  }
  function giro(cmv, giro_ano) { return { estoque: cmv / giro_ano, cobertura_dias: 365 / giro_ano }; }
  function little(th_dia, lt_dias, wip) {
    if (nulo(wip)) { wip = th_dia * lt_dias; }
    else if (nulo(lt_dias)) { lt_dias = wip / th_dia; }
    else { th_dia = wip / lt_dias; }
    return { wip: wip, th_dia: th_dia, lt_dias: lt_dias };
  }
  function takt(tempo_min, demanda) { return { takt_min: tempo_min / demanda }; }
  function gargalo(capacidades) {
    var i = 0, k;
    for (k = 1; k < capacidades.length; k++) { if (capacidades[k] < capacidades[i]) { i = k; } }
    return { saida: capacidades[i], indice: i };
  }
  function eoq(D, S, H) {
    var q = Math.sqrt(2 * D * S / H);
    return { q: q, pedidos_ano: D / q, custo_total: D / q * S + q / 2 * H };
  }
  function ponto_pedido(d_dia, lt_dias, seguranca) { return { pp: d_dia * lt_dias + seguranca }; }
  function cp(media, sigma, lie, lse) {
    return { cp: (lse - lie) / (6 * sigma), cpk: Math.min(lse - media, media - lie) / (3 * sigma) };
  }
  function disponibilidade(mtbf, mttr) { return { disp_pct: 100 * mtbf / (mtbf + mttr) }; }
  function equilibrio(preco, cv, cf, q) {
    var mc = preco - cv, r = { mc: mc, mc_pct: 100 * mc / preco, pe: cf / mc };
    if (!nulo(q)) { r.lucro = q * mc - cf; }
    return r;
  }
  function mape(reais, previstos) {
    var s = 0, i;
    for (i = 0; i < reais.length; i++) { s += Math.abs(reais[i] - previstos[i]) / reais[i]; }
    return { mape_pct: 100 * s / reais.length };
  }
  function abc(valores, corte_a) {
    if (nulo(corte_a)) { corte_a = 0.8; }
    var v = valores.slice().sort(function (a, b) { return b - a; }), total = 0, acum = 0, k = 0, i;
    for (i = 0; i < v.length; i++) { total += v[i]; }
    for (i = 0; i < v.length; i++) { acum += v[i]; k = i + 1; if (acum / total >= corte_a - 1e-12) { break; } }
    return { itens_a_pct: 100 * k / v.length, valor_a_pct: 100 * acum / total };
  }
  /* aula 05: suavização exponencial simples, F_nova = F_ant + alfa × (D_ant − F_ant) */
  function suavizacao(alfa, f_ant, d_ant) {
    var corr = alfa * (d_ant - f_ant);
    return { f_nova: f_ant + corr, correcao: corr };
  }
  INSTRUMENTO_AULA.suavizacao = 5;
  /* aulas 09 a 11: a conta inversa do MTTR, o pedido abaixo do preço e o retorno de um projeto de IA */
  function mttr_max(mtbf, meta_pct) { return { mttr: mtbf * (100 / meta_pct - 1) }; }
  function pedido_especial(q, preco, cv, deslocadas, mc_cheia) {
    if (nulo(deslocadas)) { deslocadas = 0; }
    if (nulo(mc_cheia)) { mc_cheia = 0; }
    return { resultado: q * (preco - cv) - deslocadas * mc_cheia, mc_pedido: preco - cv };
  }
  function retorno_ia(escapes_hoje, escapes_ia, custo_escape, investimento) {
    var eco = (escapes_hoje - escapes_ia) * custo_escape;
    return { economia_mes: eco, economia_ano: 12 * eco, payback_meses: investimento / eco };
  }
  INSTRUMENTO_AULA.mttr_max = 9; INSTRUMENTO_AULA.pedido_especial = 10; INSTRUMENTO_AULA.retorno_ia = 11;
  /* aulas 00, 02 e 04: o relógio da semana, a nota, a eficiência de fluxo, a carga e o MRP de uma peça */
  function relogio(aula_min, episodio_min, lista_min, equipe_min, semanas) {
    if (nulo(semanas)) { semanas = 14; }
    var m = aula_min + episodio_min + lista_min + equipe_min;
    return { min_semana: m, h_semana: m / 60, h_total: m * semanas / 60 };
  }
  function nota(aulas, jogo, listas, desafio) { return { nota: (aulas + jogo + listas + desafio) / 4 }; }
  function fluxo(va_h, espera_h) { var lt = va_h + espera_h; return { lead_h: lt, eficiencia_pct: 100 * va_h / lt }; }
  function carga(demanda, capacidade, meses) {
    if (nulo(meses)) { meses = 1; }
    return { carga_pct: 100 * demanda / capacidade, falta_mes: demanda - capacidade, falta_total: meses * (demanda - capacidade) };
  }
  function mrp(bruta, disponivel, programados, seguranca, semana, lt_sem) {
    var r = { liquida: Math.max(0, bruta - disponivel - programados + seguranca) };
    if (!nulo(semana) && !nulo(lt_sem)) { r.liberar = semana - lt_sem; }
    return r;
  }
  INSTRUMENTO_AULA.relogio = 0; INSTRUMENTO_AULA.nota = 0; INSTRUMENTO_AULA.fluxo = 2; INSTRUMENTO_AULA.carga = 4;
  INSTRUMENTO_AULA.mrp = 4;
  /* aulas 12 a 14: serviço contra segurança, tempo de sobrevivência, balanço da tinta e pegada por unidade */
  function normal_acum(z) {
    var x = Math.abs(z), t = 1 / (1 + 0.2316419 * x);
    var poli = t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    var p = 1 - Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI) * poli;
    return z >= 0 ? p : 1 - p;
  }
  function seguranca(sigma, ss, z, H, ciclos) {
    if (nulo(ss)) { ss = z * sigma; }
    if (nulo(H)) { H = 0; }
    if (nulo(ciclos)) { ciclos = 0; }
    var zz = ss / sigma, ns = normal_acum(zz);
    return { ss: ss, z: zz, servico_pct: 100 * ns, custo_ano: ss * H, ciclos_falta: ciclos * (1 - ns) };
  }
  function sobrevivencia(estoque, consumo_dia, recuperacao_dias, margem) {
    if (nulo(recuperacao_dias)) { recuperacao_dias = 0; }
    if (nulo(margem)) { margem = 0; }
    var ts = estoque / consumo_dia, fd = Math.max(0, recuperacao_dias - ts);
    return { ts_dias: ts, falta_dias: fd, falta_unid: fd * consumo_dia, perda: fd * consumo_dia * margem };
  }
  function tinta(aderida_kg, et_pct, quadros, preco_kg) {
    if (nulo(quadros)) { quadros = 1; }
    if (nulo(preco_kg)) { preco_kg = 0; }
    var comprada = aderida_kg / (et_pct / 100), mes = comprada * quadros;
    return { comprada_kg: comprada, comprada_mes: mes, aderida_mes: aderida_kg * quadros,
      residuo_mes: mes - aderida_kg * quadros, custo_mes: mes * preco_kg };
  }
  function pegada(q1, f1, q2, f2, q3, f3) {
    var p1 = q1 * f1, p2 = (nulo(q2) ? 0 : q2) * (nulo(f2) ? 0 : f2), p3 = (nulo(q3) ? 0 : q3) * (nulo(f3) ? 0 : f3);
    return { total: p1 + p2 + p3, p1: p1, p2: p2, p3: p3 };
  }
  INSTRUMENTO_AULA.seguranca = 12; INSTRUMENTO_AULA.sobrevivencia = 13; INSTRUMENTO_AULA.tinta = 14;
  INSTRUMENTO_AULA.pegada = 14;

  function calcular(id, e) {
    switch (id) {
      case "oee": return oee(e.disp_pct, e.desemp_pct, e.qual_pct, e.turno_min);
      case "giro": return giro(e.cmv, e.giro_ano);
      case "little": return little(e.th_dia, e.lt_dias, e.wip);
      case "takt": return takt(e.tempo_min, e.demanda);
      case "gargalo": return gargalo(e.capacidades);
      case "eoq": return eoq(e.D, e.S, e.H);
      case "ponto_pedido": return ponto_pedido(e.d_dia, e.lt_dias, e.seguranca);
      case "cp": return cp(e.media, e.sigma, e.lie, e.lse);
      case "disponibilidade": return disponibilidade(e.mtbf, e.mttr);
      case "equilibrio": return equilibrio(e.preco, e.cv, e.cf, e.q);
      case "mape": return mape(e.reais, e.previstos);
      case "abc": return abc(e.valores, e.corte_a);
      case "suavizacao": return suavizacao(e.alfa, e.f_ant, e.d_ant);
      case "mttr_max": return mttr_max(e.mtbf, e.meta_pct);
      case "pedido_especial": return pedido_especial(e.q, e.preco, e.cv, e.deslocadas, e.mc_cheia);
      case "retorno_ia": return retorno_ia(e.escapes_hoje, e.escapes_ia, e.custo_escape, e.investimento);
      case "relogio": return relogio(e.aula_min, e.episodio_min, e.lista_min, e.equipe_min, e.semanas);
      case "nota": return nota(e.aulas, e.jogo, e.listas, e.desafio);
      case "fluxo": return fluxo(e.va_h, e.espera_h);
      case "carga": return carga(e.demanda, e.capacidade, e.meses);
      case "mrp": return mrp(e.bruta, e.disponivel, e.programados, e.seguranca, e.semana, e.lt_sem);
      case "seguranca": return seguranca(e.sigma, e.ss, e.z, e.H, e.ciclos);
      case "sobrevivencia": return sobrevivencia(e.estoque, e.consumo_dia, e.recuperacao_dias, e.margem);
      case "tinta": return tinta(e.aderida_kg, e.et_pct, e.quadros, e.preco_kg);
      case "pegada": return pegada(e.q1, e.f1, e.q2, e.f2, e.q3, e.f3);
    }
    throw new Error("instrumento desconhecido: " + id);
  }

  var api = { INSTRUMENTO_AULA: INSTRUMENTO_AULA, oee: oee, giro: giro, little: little, takt: takt, gargalo: gargalo,
    eoq: eoq, ponto_pedido: ponto_pedido, cp: cp, disponibilidade: disponibilidade, equilibrio: equilibrio,
    mape: mape, abc: abc, calcular: calcular };
  api.suavizacao = suavizacao;
  api.mttr_max = mttr_max; api.pedido_especial = pedido_especial; api.retorno_ia = retorno_ia;
  api.normal_acum = normal_acum; api.seguranca = seguranca; api.sobrevivencia = sobrevivencia; api.tinta = tinta;
  api.pegada = pegada;
  w.GPInstr = api;
  if (typeof module !== "undefined") { module.exports = api; }
})(typeof window !== "undefined" ? window : {});
