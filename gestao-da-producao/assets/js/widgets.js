/* Instrumento ao vivo das aulas em telas: o mesmo cálculo de abertura_src/instrumentos.py (GPInstr, o gêmeo
   em JS), um botão por cenário da Fábrica Aurora e um gráfico em SVG próprio, sem ApexCharts, para a tela
   abrir sozinha offline. O contêiner .instrumento consome os próprios eventos (setas e cliques dentro de um
   campo não trocam a tela nem o trecho da narração); Esc dentro de um campo devolve as setas à página. */
(function (w) {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";

  function fmt(v) {
    if (v === null || v === undefined) { return "—"; }
    if (typeof v === "string") { return v; }
    var a = Math.abs(v), s;
    if (a >= 100) { return Math.round(v).toLocaleString("pt-BR"); }
    if (a >= 10) { s = v.toFixed(1); }
    else if (a >= 1) { s = v.toFixed(2); }
    else if (a === 0) { s = "0"; }
    else { s = v.toFixed(Math.max(0, 2 - Math.floor(Math.log(a) / Math.LN10))); }
    return s.replace(".", ",");
  }

  function faixa(a, b, n) {
    var r = [], i;
    for (i = 0; i <= n; i++) { r.push(a + (b - a) * i / n); }
    return r;
  }

  /* Marcas dos eixos: múltiplos de 1, 2, 2,5 ou 5 vezes uma potência de 10 (gêmeo de figuras._marcas_redondas). */
  function passoRedondo(vao) {
    var bruto = vao / 5, p = Math.pow(10, Math.floor(Math.log(bruto) / Math.LN10)), melhor = p, k, c;
    var ms = [1, 2, 2.5, 5, 10];
    for (k = 0; k < ms.length; k++) {
      c = ms[k] * p;
      if (Math.abs(c - 2.5) < 1e-9) { continue; }   /* passo 2,5 dá marca quebrada em eixo de anos ou unidades */
      if (Math.abs(Math.log(c / bruto)) < Math.abs(Math.log(melhor / bruto))) { melhor = c; }
    }
    return melhor;
  }

  function marcasRedondas(a, b) {
    var passo = passoRedondo(b - a), r = [], k;
    for (k = Math.ceil(a / passo - 1e-9); k <= Math.floor(b / passo + 1e-9); k++) { r.push(+(k * passo).toFixed(10)); }
    return { passo: passo, v: r };
  }

  function fmtMarca(v, passo) {
    var d = 0;
    while (d < 6 && Math.abs(passo * Math.pow(10, d) - Math.round(passo * Math.pow(10, d))) > 1e-9) { d++; }
    return (Math.abs(v) < 1e-12 ? 0 : v).toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  /* Para cada instrumento: as saídas (rótulo, chave, formato) e o gráfico (séries, ponto e marcas). */
  var DEF = {
    /* ---- aula 01: os quatro indicadores de partida ---- */
    oee: {
      saidas: [["OEE", "oee_pct", function (v) { return fmt(v) + " %"; }], ["Minutos bons no turno", "min_bons"],
               ["Minutos perdidos", "min_perdidos"]],
      eixos: ["disponibilidade (%)", "OEE (%)"],
      serie: function (e) {
        return faixa(50, 100, 50).map(function (d) { return [d, d * e.desemp_pct * e.qual_pct / 1e4]; });
      },
      ponto: function (e, r) { return [e.disp_pct, r.oee_pct]; },
      marcas: function () { return [{ y: 85, texto: "meta 85 %" }]; },
      lim: function () { return { x: [50, 100], y: [0, 100] }; }
    },
    giro: {
      saidas: [["Estoque médio (R$)", "estoque", function (v) { return "R$ " + fmt(v / 1e6) + " mi"; }],
               ["Cobertura (dias)", "cobertura_dias"]],
      eixos: ["giro (vezes por ano)", "estoque médio (R$ milhões)"],
      serie: function (e) { return faixa(3, 12, 45).map(function (g) { return [g, e.cmv / g / 1e6]; }); },
      ponto: function (e, r) { return [e.giro_ano, r.estoque / 1e6]; },
      lim: function () { return { x: [3, 12], y: [0, 4] }; }
    },
    little: {
      saidas: [["WIP (bikes)", "wip"], ["Lead time (dias)", "lt_dias"], ["Saída (bikes por dia)", "th_dia"]],
      eixos: ["lead time na fábrica (dias)", "WIP (bikes)"],
      serie: function (e) { return faixa(0, 10, 40).map(function (t) { return [t, e.th_dia * t]; }); },
      ponto: function (e, r) { return [r.lt_dias, r.wip]; }
    },
    takt: {
      saidas: [["Takt (min por bike)", "takt_min"]],
      eixos: ["demanda (bikes por dia)", "takt (min por bike)"],
      serie: function (e) { return faixa(30, 90, 60).map(function (q) { return [q, e.tempo_min / q]; }); },
      ponto: function (e, r) { return [e.demanda, r.takt_min]; }
    },
    eoq: {
      saidas: [["Lote econômico (unid)", "q"], ["Pedidos por ano", "pedidos_ano"], ["Custo anual (R$)", "custo_total"]],
      eixos: ["tamanho do lote (unid)", "custo anual de pedir e guardar (R$)"],
      serie: function (e) {
        var q0 = Math.sqrt(2 * e.D * e.S / e.H);
        return faixa(q0 / 4, q0 * 3, 60).map(function (q) { return [q, e.D / q * e.S + q / 2 * e.H]; });
      },
      ponto: function (e, r) { return [r.q, r.custo_total]; }
    },
    ponto_pedido: {
      saidas: [["Ponto de pedido (unid)", "pp"]],
      eixos: ["dias", "estoque (unid)"],
      serie: function (e) {
        var pp = e.d_dia * e.lt_dias + e.seguranca, topo = pp + e.d_dia * e.lt_dias;
        return faixa(0, 2 * e.lt_dias, 40).map(function (t) { return [t, Math.max(e.seguranca, topo - e.d_dia * t)]; });
      },
      marcas: function (e, r) { return [{ y: r.pp, texto: "ponto de pedido" }, { y: e.seguranca, texto: "segurança" }]; }
    },
    cp: {
      saidas: [["Cp", "cp"], ["Cpk", "cpk"]],
      eixos: ["medida (mm)", "densidade"],
      serie: function (e) { return normalPts(e.media, e.sigma, e.lie - 2 * e.sigma, e.lse + 2 * e.sigma); },
      marcas: function (e) { return [{ x: e.lie, texto: "LIE" }, { x: e.lse, texto: "LSE" }]; }
    },
    disponibilidade: {
      saidas: [["Disponibilidade", "disp_pct", function (v) { return fmt(v) + " %"; }]],
      eixos: ["MTTR (h)", "disponibilidade (%)"],
      serie: function (e) { return faixa(1, 24, 46).map(function (m) { return [m, 100 * e.mtbf / (e.mtbf + m)]; }); },
      ponto: function (e, r) { return [e.mttr, r.disp_pct]; },
      lim: function () { return { x: [0, 24], y: [70, 100] }; }
    },
    equilibrio: {
      saidas: [["Margem de contribuição (R$)", "mc"], ["Ponto de equilíbrio (bikes por mês)", "pe"]],
      eixos: ["bikes por mês", "resultado (R$ mil)"],
      serie: function (e) { return faixa(0, 1600, 32).map(function (q) { return [q, (q * (e.preco - e.cv) - e.cf) / 1000]; }); },
      ponto: function (e, r) { return [r.pe, 0]; }
    }
  };
  /* ---- aula 05: suavização exponencial; a nova previsão anda em reta da anterior (alfa 0) até o real (alfa 1) ---- */
  DEF.suavizacao = {
    saidas: [["Nova previsão (bikes)", "f_nova"], ["Correção sobre a anterior (bikes)", "correcao"]],
    eixos: ["fator de suavização α", "nova previsão (bikes)"],
    serie: function (e) { return faixa(0, 1, 20).map(function (a) { return [a, e.f_ant + a * (e.d_ant - e.f_ant)]; }); },
    ponto: function (e, r) { return [e.alfa, r.f_nova]; },
    /* o grafico() chama lim() sem argumentos: a faixa do eixo y sai do cenário ativo, guardado aqui pelas marcas */
    marcas: function (e) {
      DEF.suavizacao.ativo = e;
      return [{ y: e.d_ant, texto: "real do mês" }, { y: e.f_ant, texto: "previsão anterior" }];
    },
    lim: function () {
      var e = DEF.suavizacao.ativo || { f_ant: 0, d_ant: 1 };
      var a = Math.min(e.f_ant, e.d_ant), b = Math.max(e.f_ant, e.d_ant), m = 0.25 * (b - a) || 50;
      return { x: [0, 1], y: [Math.min(900, a - m), Math.max(1800, b + m)] };
    }
  };
  /* ---- aula 00: o relógio da semana; as horas se acumulam semana a semana até a 14 ---- */
  DEF.relogio = {
    saidas: [["Minutos por semana", "min_semana"], ["Horas por semana", "h_semana"], ["Horas nas 14 semanas", "h_total"]],
    eixos: ["semana do curso", "horas acumuladas"],
    serie: function (e, r) { return faixa(0, 14, 14).map(function (s) { return [s, r.h_semana * s]; }); },
    ponto: function (e, r) { return [14, r.h_total]; },
    lim: function () { return { x: [0, 14], y: [0, 80] }; }
  };
  /* ---- aula 02: eficiência de fluxo; cortar espera (eixo x) sobe a eficiência sem tocar no valor agregado ---- */
  DEF.fluxo = {
    saidas: [["Lead time (h)", "lead_h"], ["Eficiência de fluxo", "eficiencia_pct", function (v) { return fmt(v) + " %"; }]],
    eixos: ["espera (h)", "eficiência de fluxo (%)"],
    serie: function (e) { return faixa(24, 300, 46).map(function (x) { return [x, 100 * e.va_h / (e.va_h + x)]; }); },
    ponto: function (e, r) { return [e.espera_h, r.eficiencia_pct]; },
    marcas: function () { return [{ y: 5, texto: "5 %" }]; },
    lim: function () { return { x: [0, 300], y: [0, 25] }; }
  };
  /* ---- aula 04: carga = demanda ÷ capacidade; acima de 100 % o mês não cabe ---- */
  DEF.carga = {
    saidas: [["Carga", "carga_pct", function (v) { return fmt(v) + " %"; }], ["Falta por mês (bikes; negativo é folga)", "falta_mes"],
             ["Falta no período (bikes)", "falta_total"]],
    eixos: ["demanda (bikes por mês)", "carga (%)"],
    serie: function (e) { return faixa(600, 2000, 28).map(function (q) { return [q, 100 * q / e.capacidade]; }); },
    ponto: function (e, r) { return [e.demanda, r.carga_pct]; },
    marcas: function () { return [{ y: 100, texto: "capacidade cheia" }]; },
    lim: function () { return { x: [600, 2000], y: [0, 180] }; }
  };
  /* ---- aula 10: o pedido abaixo do preço; cada bike de preço cheio que o pedido tira do gargalo custa a MC dela ---- */
  DEF.pedido_especial = {
    saidas: [["Resultado do pedido (R$)", "resultado", function (v) { return "R$ " + fmt(v); }],
             ["Margem do pedido (R$ por bike)", "mc_pedido"]],
    eixos: ["bikes de preço cheio deslocadas", "resultado do pedido (R$ mil)"],
    serie: function (e) {
      return faixa(0, e.q, 40).map(function (n) { return [n, (e.q * (e.preco - e.cv) - n * (e.mc_cheia || 0)) / 1000]; });
    },
    ponto: function (e, r) { return [e.deslocadas || 0, r.resultado / 1000]; },
    marcas: function () { return [{ y: 0, texto: "empate" }]; }
  };
  /* ---- aula 11: o caixa acumulado de um projeto de IA; cruza o zero no payback ---- */
  DEF.retorno_ia = {
    saidas: [["Economia por mês (R$)", "economia_mes"], ["Economia por ano (R$)", "economia_ano"],
             ["Payback (meses)", "payback_meses"]],
    eixos: ["meses desde a compra", "caixa acumulado (R$ mil)"],
    serie: function (e) {
      var eco = (e.escapes_hoje - e.escapes_ia) * e.custo_escape;
      return faixa(0, 40, 40).map(function (t) { return [t, (eco * t - e.investimento) / 1000]; });
    },
    ponto: function (e, r) { return [Math.min(40, r.payback_meses), 0]; },
    marcas: function () { return [{ y: 0, texto: "o projeto se pagou" }]; },
    lim: function () { return { x: [0, 40], y: [-100, 350] }; }
  };
  /* ---- aula 12: serviço de ciclo contra estoque de segurança; a curva é Φ(SS ÷ σ) ---- */
  DEF.seguranca = {
    saidas: [["Serviço de ciclo", "servico_pct", function (v) { return fmt(v) + " %"; }], ["z", "z"],
             ["Custo de guardar (R$ por ano)", "custo_ano"], ["Ciclos com falta por ano", "ciclos_falta"]],
    eixos: ["estoque de segurança (unid)", "serviço de ciclo (%)"],
    serie: function (e) {
      return faixa(0, 300, 60).map(function (s) { return [s, 100 * w.GPInstr.normal_acum(s / e.sigma)]; });
    },
    ponto: function (e, r) { return [r.ss, r.servico_pct]; },
    marcas: function () { return [{ y: 95, texto: "95 %" }]; },
    lim: function () { return { x: [0, 300], y: [40, 100] }; }
  };
  /* ---- aula 13: o estoque que cai desde a interrupção; abaixo de zero é falta ---- */
  DEF.sobrevivencia = {
    saidas: [["Tempo de sobrevivência (dias)", "ts_dias"], ["Falta (dias de consumo)", "falta_dias"],
             ["Falta (unid)", "falta_unid"], ["Margem em risco (R$)", "perda"]],
    eixos: ["dias desde a interrupção", "estoque (unid)"],
    serie: function (e) {
      var fim = e.recuperacao_dias || e.estoque / e.consumo_dia + 3;      /* na recuperação o selim chega, e a queda acaba */
      return faixa(0, fim, 40).map(function (t) { return [t, e.estoque - e.consumo_dia * t]; });
    },
    ponto: function (e, r) { return e.recuperacao_dias && r.ts_dias > e.recuperacao_dias ? null : [r.ts_dias, 0]; },
    marcas: function (e) { return [{ y: 0, texto: "abaixo de zero, falta" }, { x: e.recuperacao_dias || 0, texto: "recuperação" }]; }
  };
  /* ---- aula 14: a tinta comprada contra a eficiência de transferência ---- */
  DEF.tinta = {
    saidas: [["Tinta comprada (kg por quadro)", "comprada_kg"], ["Tinta comprada (kg por mês)", "comprada_mes"],
             ["Resíduo (kg por mês)", "residuo_mes"], ["Custo da tinta (R$ por mês)", "custo_mes"]],
    eixos: ["eficiência de transferência (%)", "tinta comprada (kg por mês)"],
    serie: function (e) {
      return faixa(30, 90, 60).map(function (et) { return [et, e.aderida_kg * (e.quadros || 1) / (et / 100)]; });
    },
    ponto: function (e, r) { return [e.et_pct, r.comprada_mes]; },
    lim: function () { return { x: [30, 90], y: [0, 800] }; }
  };
  /* ---- aula 14: a pegada por unidade contra o fator do item principal (sensibilidade ao fator) ---- */
  DEF.pegada = {
    saidas: [["Pegada (kg CO2e por unidade)", "total"], ["Item 1 (kg CO2e)", "p1"], ["Item 2 (kg CO2e)", "p2"]],
    eixos: ["fator do item 1 (kg CO2e por kg)", "pegada (kg CO2e por unidade)"],
    serie: function (e) {
      var resto = (e.q2 || 0) * (e.f2 || 0) + (e.q3 || 0) * (e.f3 || 0);
      return faixa(0, 6, 30).map(function (f) { return [f, e.q1 * f + resto]; });
    },
    ponto: function (e, r) { return [e.f1, r.total]; },
    lim: function () { return { x: [0, 6], y: [0, 3] }; }
  };
  function pct(v) { return v === null || v === undefined ? "—" : fmt(100 * v) + " %"; }
  function expo(v) { return v === null || v === undefined ? "—" : (v === 0 ? "0" : v.toExponential(2).replace(".", ",").replace(/e([+-])(\d+)$/, function (m, sinal, n) {      /* 1,09 × 10⁻³ */
    return "\u00a0×\u00a010" + (sinal === "-" ? "⁻" : "") + n.replace(/\d/g, function (k) { return "⁰¹²³⁴⁵⁶⁷⁸⁹".charAt(+k); }); })); }
  function umEm(v) { return v === null || v === undefined ? "—" : "1 em " + Math.round(v).toLocaleString("pt-BR"); }

  function normalPts(mu, s, a, b) {
    return faixa(a, b, 80).map(function (x) { return [x, Math.exp(-0.5 * Math.pow((x - mu) / s, 2)) / (s * Math.sqrt(2 * Math.PI))]; });
  }

  function el(tag, attrs, pai) {
    var n = document.createElementNS(NS, tag), k;
    for (k in attrs) { if (attrs.hasOwnProperty(k)) { n.setAttribute(k, attrs[k]); } }
    if (pai) { pai.appendChild(n); }
    return n;
  }

  /* Rótulo de uma década do eixo logarítmico: 0,001 a 100.000 por extenso, fora disso 10 com expoente. */
  var SOBRE = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  function fmtDecada(k) {
    if (k >= -3 && k <= 5) { return Math.pow(10, k).toLocaleString("pt-BR", { maximumFractionDigits: 3 }); }
    return "10" + String(k).split("").map(function (c) { return SOBRE[c]; }).join("");
  }
  /* Marcas de um eixo logarítmico (em log10): as décadas inteiras, no máximo umas sete, sempre com a de cima. */
  function marcasDecadas(a, b) {
    var k0 = Math.ceil(a - 1e-9), k1 = Math.floor(b + 1e-9), passo = Math.max(1, Math.ceil((k1 - k0 + 1) / 7)), r = [], k;
    for (k = k1; k >= k0; k -= passo) { r.unshift(k); }
    return r;
  }

  /* Gráfico de linhas em SVG: a série do cenário ativo em destaque, as dos outros cenários apagadas.
     Opções do DEF: `log: {x, y}` põe o eixo em escala logarítmica; `areas()` pinta retângulos atrás das
     curvas (a matriz de risco), em coordenadas do dado. Quem não pede segue com o eixo linear de antes. */
  function grafico(alvo, d, series, ponto, marcas, eixos) {
    /* o tamanho da letra vem do telas.css: 19 no celular, 18 na aula, 15 na projeção */
    var letra = w.matchMedia && w.matchMedia("(max-width: 700px)").matches ? 19 : document.body.classList.contains("modo-professor") ? 15 : 18;
    var W = 560, H = 300, L = 58, R = 16, T = 14, B = 44, k, xs = [], ys = [];
    var lg = d.log || {};
    function tx(v) { return v === null || v === undefined ? v : (lg.x ? (v > 0 ? Math.log(v) / Math.LN10 : NaN) : v); }
    function ty(v) { return v === null || v === undefined ? v : (lg.y ? (v > 0 ? Math.log(v) / Math.LN10 : NaN) : v); }
    if (lg.x || lg.y) {
      series = series.map(function (s) { return { pts: s.pts.map(function (p) { return [tx(p[0]), ty(p[1])]; }), ativo: s.ativo, oculto: s.oculto, traco: s.traco }; });
      if (ponto) { ponto = [tx(ponto[0]), ty(ponto[1])]; }
      marcas = marcas.map(function (m) { return { x: tx(m.x), y: ty(m.y), texto: m.texto }; })
        .filter(function (m) { return (m.x === undefined || isFinite(m.x)) && (m.y === undefined || isFinite(m.y)); });
    }
    series.forEach(function (s) { s.pts.forEach(function (p) { if (isFinite(p[0]) && isFinite(p[1])) { xs.push(p[0]); ys.push(p[1]); } }); });
    if (ponto && isFinite(ponto[0]) && isFinite(ponto[1])) { xs.push(ponto[0]); ys.push(ponto[1]); }
    marcas.forEach(function (m) { if (m.x !== undefined) { xs.push(m.x); } if (m.y !== undefined) { ys.push(m.y); } });
    var lim = d.lim ? d.lim() : {};
    var xmin = Math.min.apply(null, xs), xmax = Math.max.apply(null, xs);
    var ymin = Math.min.apply(null, ys), ymax = Math.max.apply(null, ys);
    var x0, x1, y0, y1;
    if (lg.x) {
      x0 = lim.x && lim.x[0] !== null ? tx(lim.x[0]) : Math.floor(xmin); x1 = lim.x && lim.x[1] !== null ? tx(lim.x[1]) : Math.ceil(xmax);
    } else {
      /* dado que começa perto de zero (a curva PoD começa em fim/200) ganha o eixo a partir de zero */
      x0 = lim.x && lim.x[0] !== null ? lim.x[0] : (xmin > 0 && xmin < 0.2 * xmax ? 0 : xmin); x1 = lim.x && lim.x[1] !== null ? lim.x[1] : xmax;
    }
    if (lg.y) {
      y0 = lim.y && lim.y[0] !== null ? ty(lim.y[0]) : Math.floor(ymin); y1 = lim.y && lim.y[1] !== null ? ty(lim.y[1]) : Math.ceil(ymax);
    } else {
      y0 = lim.y && lim.y[0] !== null ? lim.y[0] : Math.min(0, ymin); y1 = lim.y && lim.y[1] !== null ? lim.y[1] : ymax * 1.08;
    }
    if (!(x1 > x0)) { x1 = x0 + 1; }
    if (!(y1 > y0)) { y1 = y0 + 1; }
    /* o número mais comprido do eixo vertical empurra a margem, para o nome do eixo não cair em cima dele */
    var rotulosY = lg.y ? marcasDecadas(y0, y1).map(fmtDecada)
                        : (function (m) { return m.v.map(function (v) { return fmtMarca(v, m.passo); }); }(marcasRedondas(y0, y1)));
    L = Math.max(L, 28 + 0.35 * letra + 0.55 * letra * Math.max.apply(null, [0].concat(rotulosY.map(function (s) { return String(s).replace(/[.,]/g, "").length + 0.5 * (String(s).match(/[.,]/g) || []).length; }))));
    function X(v) { return L + (v - x0) / (x1 - x0) * (W - L - R); }
    function Y(v) { return H - B - (v - y0) / (y1 - y0) * (H - T - B); }
    while (alvo.firstChild) { alvo.removeChild(alvo.firstChild); }
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": eixos[1] + " contra " + eixos[0], "class": "grafico" }, alvo);
    if (d.areas) {
      d.areas().forEach(function (a) {
        var ax0 = Math.max(x0, tx(a.x0)), ax1 = Math.min(x1, tx(a.x1)), ay0 = Math.max(y0, ty(a.y0)), ay1 = Math.min(y1, ty(a.y1));
        if (!(ax1 > ax0 && ay1 > ay0)) { return; }
        el("rect", { x: X(ax0).toFixed(1), y: Y(ay1).toFixed(1), width: (X(ax1) - X(ax0)).toFixed(1), height: (Y(ay0) - Y(ay1)).toFixed(1),
                     fill: a.cor, "fill-opacity": a.opacidade || 0.35 }, svg);
      });
    }
    function rotY(lista, rot) {
      lista.forEach(function (gy) {
        el("line", { x1: L, x2: W - R, y1: Y(gy), y2: Y(gy), stroke: "#332d24" }, svg);
        var r = rot(gy);
        el("text", { x: L - 6, y: Y(gy) + 4, "text-anchor": "end", fill: "#bdb5a6", "font-size": 11, "class": String(r).length > 5 ? "num-longo" : "" }, svg).textContent = r;
      });
    }
    function rotX(lista, rot) {
      lista.forEach(function (gx) {
        var t = rot(gx), sai = X(gx) + 0.3 * letra * String(t).length > W - 2;      /* o último número encosta na borda, sem sair */
        el("text", { x: sai ? W - 2 : X(gx), y: H - B + 18, "text-anchor": sai ? "end" : "middle", fill: "#bdb5a6", "font-size": 11 }, svg).textContent = t;
      });
    }
    if (lg.y) { rotY(marcasDecadas(y0, y1), fmtDecada); }
    else { var my = marcasRedondas(y0, y1); rotY(my.v, function (v) { return fmtMarca(v, my.passo); }); }
    if (lg.x) { rotX(marcasDecadas(x0, x1), fmtDecada); }
    else { var mx = marcasRedondas(x0, x1); rotX(mx.v, function (v) { return fmtMarca(v, mx.passo); }); }
    el("text", { x: (L + W - R) / 2, y: H - 6, "text-anchor": "middle", fill: "#d8d0c2", "font-size": 12 }, svg).textContent = eixos[0];
    el("text", { x: 14, y: (T + H - B) / 2, "text-anchor": "middle", fill: "#d8d0c2", "font-size": 12,
                 transform: "rotate(-90 14 " + (T + H - B) / 2 + ")" }, svg).textContent = eixos[1];
    var nomes = [];   /* os nomes das marcas saem por último, no lugar onde não cobrem curva, ponto nem outro nome */
    marcas.forEach(function (m) {
      if (m.y !== undefined && m.y >= y0 && m.y <= y1) {
        el("line", { x1: L, x2: W - R, y1: Y(m.y), y2: Y(m.y), stroke: "#ef6b5e", "stroke-dasharray": "5 4" }, svg);
        nomes.push({ t: m.texto, cor: "#ef6b5e", y: Y(m.y) });
      }
      if (m.x !== undefined && m.x >= x0 && m.x <= x1) {
        el("line", { x1: X(m.x), x2: X(m.x), y1: T, y2: H - B, stroke: "#e6bd63", "stroke-dasharray": "5 4" }, svg);
        nomes.push({ t: m.texto, cor: "#e6bd63", x: X(m.x) });
      }
    });
    series.forEach(function (s) {
      if (s.oculto || !s.pts.length) { return; }    /* série oculta só fixa a escala (o gráfico que se desenha) */
      var dd = s.pts.filter(function (p) { return isFinite(p[0]) && isFinite(p[1]); })
        .map(function (p, i) { return (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(Math.max(y0, Math.min(y1, p[1]))).toFixed(1); }).join(" ");
      el("path", { d: dd, fill: "none", stroke: s.ativo ? "#e8b87b" : "#6b6152", "stroke-width": s.ativo ? 3 : 1.5,
                   "stroke-dasharray": s.ativo ? "" : (s.traco || "7 4") }, svg);
    });
    if (ponto && isFinite(ponto[0]) && isFinite(ponto[1])) {
      el("circle", { cx: X(ponto[0]), cy: Y(Math.max(y0, Math.min(y1, ponto[1]))), r: 7, fill: "#ef6b5e", stroke: "#fff", "stroke-width": 1.5 }, svg);
    }
    var tomados = [], px = [];
    series.forEach(function (s) {
      if (s.oculto) { return; }
      for (var i = 0; i < s.pts.length; i++) {
        var a = s.pts[i], b = s.pts[Math.min(i + 1, s.pts.length - 1)];
        if (!isFinite(a[0]) || !isFinite(a[1]) || !isFinite(b[0]) || !isFinite(b[1])) { continue; }
        for (var k = 0; k < 6; k++) {
          px.push([X(a[0] + (b[0] - a[0]) * k / 6), Y(Math.max(y0, Math.min(y1, a[1] + (b[1] - a[1]) * k / 6))), s.ativo ? 3 : 1]);
        }
      }
    });
    if (ponto && isFinite(ponto[0]) && isFinite(ponto[1])) { tomados.push([X(ponto[0]) - 9, Y(Math.max(y0, Math.min(y1, ponto[1]))) - 9, 18, 18]); }
    var sobe = Math.round(letra * 0.8);
    nomes.forEach(function (n) {
      var larg = 0.55 * letra * String(n.t).replace(/<[^>]*>/g, "").length + 4, cand = [], melhor = null, menor = Infinity;
      if (n.y !== undefined) {
        [n.y - 7, n.y + sobe + 4].forEach(function (y) { [W - R - 4 - larg, L + 6, (L + W - R - larg) / 2].forEach(function (x) { cand.push([x, y]); }); });
      } else {
        [T + 12, T + 40, (T + H - B) / 2, H - B - 10].forEach(function (y) { cand.push([n.x + 5, y]); cand.push([n.x - 5 - larg, y]); });
      }
      cand.forEach(function (c, ordem) {
        var q = [c[0], c[1] - sobe, larg, letra], custo = ordem * 0.4;
        if (q[0] < L + 1 || q[0] + q[2] > W - 2 || q[1] < 0 || c[1] > H - B - 2) { custo += 500; }
        px.forEach(function (p) { if (p[0] > q[0] - 3 && p[0] < q[0] + q[2] + 3 && p[1] > q[1] - 2 && p[1] < q[1] + q[3] + 2) { custo += p[2]; } });
        tomados.forEach(function (o) { if (q[0] < o[0] + o[2] && o[0] < q[0] + q[2] && q[1] < o[1] + o[3] && o[1] < q[1] + q[3]) { custo += 60; } });
        if (custo < menor) { menor = custo; melhor = c; }
      });
      tomados.push([melhor[0], melhor[1] - sobe, larg, letra]);
      simbolo(el("text", { x: melhor[0].toFixed(1), y: melhor[1].toFixed(1), fill: n.cor, "font-size": 11, stroke: "#161b21",
                           "stroke-width": 3, "paint-order": "stroke", "stroke-linejoin": "round" }, svg), n.t, true);
    });
  }

  /* a curva a fica inteira debaixo da curva b? (mesmos valores, mesmo que calculadas em pontos diferentes) */
  function coberta(a, b, lg) {
    function t(v, log) { return log ? (v > 0 ? Math.log(v) / Math.LN10 : NaN) : v; }
    function passa(p) { return [t(p[0], lg.x), t(p[1], lg.y)]; }
    function bom(p) { return isFinite(p[0]) && isFinite(p[1]); }
    a = a.map(passa).filter(bom); b = b.map(passa).filter(bom);
    if (!a.length || b.length < 2) { return false; }
    var xs = b.map(function (p) { return p[0]; }), ys = a.concat(b).map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), fx = 0.03 * (x1 - x0), fy = 0.005 * (Math.max.apply(null, ys) - Math.min.apply(null, ys)) + 1e-12;
    return a.every(function (p) {
      if (p[0] < x0 - fx || p[0] > x1 + fx) { return false; }
      for (var k = 1; k < b.length; k++) {
        var u = b[k - 1], v = b[k], e = Math.min(u[0], v[0]), f = Math.max(u[0], v[0]), q, y;
        if (p[0] < e - fx || p[0] > f + fx) { continue; }
        q = v[0] === u[0] ? 0 : Math.max(0, Math.min(1, (p[0] - u[0]) / (v[0] - u[0]))); y = u[1] + q * (v[1] - u[1]);
        if (Math.abs(y - p[1]) <= fy || (v[0] === u[0] && p[1] >= Math.min(u[1], v[1]) - fy && p[1] <= Math.max(u[1], v[1]) + fy)) { return true; }
      }
      return false;
    });
  }

  /* "K_r" em texto vira K com r subscrito; em desenho, com <tspan> */
  function simbolo(alvo, texto, desenho) {
    var re = /(^|[^\w.])([A-Za-z\u0370-\u03FF]{1,2})_([A-Za-z0-9]{1,5}(?:,[A-Za-z]+)?)/g, s = String(texto), i = 0, desceu = false, m;
    function poe(parte, baixo) {
      var n;
      if (!parte) { return; }
      if (desenho) {
        n = el("tspan", baixo ? { dy: 4, "font-size": "76%" } : desceu ? { dy: -4 } : {}, alvo);
        desceu = baixo;
      } else {
        n = alvo.appendChild(baixo ? document.createElement("sub") : document.createTextNode(""));   /* sem <span>: no deck ele vira bloco e quebra "K_r" em três linhas */
      }
      n.textContent = parte;
    }
    if (s.indexOf("_") < 0) { alvo.textContent = s; return; }
    while ((m = re.exec(s))) { poe(s.slice(i, m.index) + m[1] + m[2], false); poe(m[3], true); i = m.index + m[0].length; }
    poe(s.slice(i), false);
  }

  /* O rótulo vem da página da aula e pode ter <sub>; monta texto e <sub> como nós, sem innerHTML. */
  function rotulo(alvo, texto) {
    String(texto).split(/(<sub>.*?<\/sub>)/).forEach(function (parte) {
      var m = /^<sub>(.*?)<\/sub>$/.exec(parte);
      if (m) { var s = document.createElement("sub"); s.textContent = m[1]; alvo.appendChild(s); }
      else if (parte) { alvo.appendChild(document.createTextNode(parte)); }
    });
  }

  function montar(raiz) {
    var id = raiz.getAttribute("data-instr"), d = DEF[id], I = w.GPInstr;
    var cenarios = JSON.parse(raiz.getAttribute("data-cenarios") || "[]");
    var rotulos = JSON.parse(raiz.getAttribute("data-rotulos") || "[]");
    if (!d || !I || !cenarios.length) { return; }
    ["click", "touchstart", "touchend"].forEach(function (t) {
      raiz.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true });
    });
    raiz.addEventListener("keydown", function (e) {
      if (e.target && e.target.tagName === "INPUT") {
        e.stopPropagation();
        if (e.key === "Escape") { e.target.blur(); }
      }
    });
    var botoes = document.createElement("div"); botoes.className = "cenarios";
    var campos = document.createElement("div"); campos.className = "campos";
    var saidas = document.createElement("div"); saidas.className = "saidas";
    var graf = document.createElement("div"); graf.className = "graf";
    var esq = document.createElement("div"); esq.className = "inst-esq";
    esq.appendChild(botoes); esq.appendChild(campos); esq.appendChild(saidas);
    var dir = document.createElement("div"), leg = document.createElement("p");
    dir.className = "inst-dir"; leg.className = "graf-legenda";
    dir.appendChild(graf); if (cenarios.length > 1) { dir.appendChild(leg); }
    raiz.appendChild(esq); raiz.appendChild(dir);
    var entradas = {}, ativo = 0;
    rotulos.forEach(function (r) {
      var lab = document.createElement("label"), sp = document.createElement("span"), inp = document.createElement("input");
      rotulo(sp, r[1]);
      inp.type = "number"; inp.step = "any"; inp.setAttribute("data-k", r[0]);
      inp.addEventListener("input", calc);
      lab.appendChild(sp); lab.appendChild(inp); campos.appendChild(lab);
      entradas[r[0]] = inp;
    });
    var celulas = d.saidas.map(function (s) {
      var c = document.createElement("div"), r = document.createElement("span"), b = document.createElement("b");
      r.textContent = s[0]; c.appendChild(r); c.appendChild(b); saidas.appendChild(c);
      return b;
    });
    function ler(cen) {
      var e = {}, k;
      if (cen) { for (k in cen.entradas) { if (cen.entradas.hasOwnProperty(k)) { e[k] = +cen.entradas[k]; } } return e; }
      for (k in entradas) { if (entradas.hasOwnProperty(k) && entradas[k].value !== "") { e[k] = parseFloat(entradas[k].value); } }
      return e;
    }
    function calc() {
      var e = ler(), r;
      try { r = I.calcular(id, e); } catch (err) { return; }
      d.saidas.forEach(function (s, i) { celulas[i].textContent = s[2] ? s[2](r[s[1]]) : fmt(r[s[1]]); });
      var outros = cenarios.map(function (c, i) { return i; }).filter(function (i) { return i !== ativo; });
      var series = cenarios.map(function (c, i) {
        var ec = i === ativo ? e : ler(c), rc;
        try { rc = I.calcular(id, ec); return { pts: d.serie(ec, rc), ativo: i === ativo, traco: ["7 4", "2 4", "11 3 2 3"][outros.indexOf(i)] }; } catch (err) { return { pts: [], ativo: false }; }
      });
      var iguais = series.map(function (x) { return coberta(x.pts, series[ativo].pts, d.log || {}); });
      /* dois cenários com a mesma curva: uma linha só, com os dois nomes na legenda */
      var junto = {};
      outros.forEach(function (i, n) {
        outros.slice(0, n).some(function (j) {
          if (junto[j] !== undefined || iguais[i] || iguais[j] || !coberta(series[i].pts, series[j].pts, d.log || {}) || !coberta(series[j].pts, series[i].pts, d.log || {})) { return false; }
          junto[i] = j; series[i].pts = []; return true;
        });
      });
      series.push(series.splice(ativo, 1)[0]);   /* o ativo por cima */
      grafico(graf, d, series, d.ponto ? d.ponto(e, r) : null, d.marcas ? d.marcas(e, r) : [], d.eixos);
      /* cenário com a mesma curva dos campos fica debaixo da linha cheia: não entra na legenda */
      /* duas curvas próprias (d.series): a tracejada é outra grandeza, e não um cenário */
      leg.textContent = d.legenda ? (typeof d.legenda === "function" ? d.legenda(e, r) : d.legenda) :
        "Linha cheia: os valores dos campos. " + outros.map(function (i, n) {
        return iguais[i] || junto[i] !== undefined ? "" : ["Tracejada: ", "Pontilhada: ", "Traço e ponto: "][n] +
          [i].concat(outros.filter(function (j) { return junto[j] === i; })).map(function (j) { return cenarios[j].rotulo; }).join(" e ") + "."; }).filter(Boolean).join(" ");
      /* o botão do cenário só fica marcado enquanto os campos têm os valores dele */
      var ce = cenarios[ativo].entradas, igual = Object.keys(entradas).every(function (k) { return !ce.hasOwnProperty(k) || +ce[k] === e[k]; });
      [].forEach.call(botoes.children, function (b, j) { b.setAttribute("aria-pressed", String(igual && j === ativo)); });
    }
    function escolher(i) {
      ativo = i;
      var k, c = cenarios[i].entradas;
      for (k in entradas) { if (entradas.hasOwnProperty(k)) { entradas[k].value = c.hasOwnProperty(k) ? c[k] : ""; } }
      calc();
    }
    cenarios.forEach(function (c, i) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = c.rotulo;
      b.addEventListener("click", function () { escolher(i); });
      botoes.appendChild(b);
    });
    escolher(0);
    /* controle para a animação automática (telas.js): trocar o cenário e escrever num campo sem ser o aluno */
    raiz.gpInstr = {
      n: cenarios.length,
      ativo: function () { return ativo; },
      escolher: escolher,
      campo: function (k) { return entradas[k] || null; },
      definir: function (k, v) { if (entradas[k]) { entradas[k].value = String(v); calc(); } }
    };
  }

  var api = { montar: montar, fmt: fmt, grafico: grafico, DEF: DEF };
  w.GPWidget = api;
  if (typeof document !== "undefined") {
    [].forEach.call(document.querySelectorAll(".instrumento[data-instr]"), montar);
  }
})(typeof window !== "undefined" ? window : {});
