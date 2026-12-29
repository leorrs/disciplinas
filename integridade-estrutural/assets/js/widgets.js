/* Instrumento ao vivo das aulas de abertura: o mesmo cálculo da página da aula do app (IEInstr, gêmeo de
   instrumentos.py), com os rótulos que o gerador extrai da página, um botão por cenário do caso e um
   gráfico em SVG próprio, sem ApexCharts, para o deck abrir sozinho em qualquer computador de sala.

   O contêiner .instrumento consome os próprios eventos: o motor do deck avança a lâmina em qualquer
   clique fora do HUD e com as setas, inclusive dentro de um campo. Esc dentro de um campo devolve as
   setas ao deck. */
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
    /* ---- aula de fundamentos (99), desenho de 07/12/2026 ---- */
    tracao: {
      saidas: [["Tensão (MPa)", "sig"], ["Fase", "fase", function (v) { return v; }]],
      eixos: ["deformação ε", "tensão σ (MPa)"],
      serie: function (e) {
        var I = w.IEInstr;
        return faixa(0, e.ef, 150).map(function (x) { return [x, I.tracao(e.E_GPa, e.sy, e.su, e.eu, e.ef, x).sig]; });
      },
      ponto: function (e, r) { return [Math.min(e.eps, e.ef), r.sig]; },
      marcas: function (e) { return [{ y: e.sy, texto: "σ_y" }, { y: e.su, texto: "σ_u" }]; }
    },
    aro: {
      saidas: [["Tensão de aro (MPa)", "sig"]],
      eixos: ["pressão P (MPa)", "tensão de aro σ (MPa)"],
      serie: function (e) { return faixa(0, Math.max(2 * e.P, 1), 30).map(function (p) { return [p, p * e.D / (2 * e.t)]; }); },
      ponto: function (e, r) { return [e.P, r.sig]; }
    },
    charpy: {
      saidas: [["Energia absorvida (J)", "E_J"]],
      eixos: ["altura final do pêndulo h₁ (m)", "energia absorvida (J)"],
      serie: function (e) { return faixa(0, e.h0, 30).map(function (h) { return [h, e.m * 9.81 * (e.h0 - h)]; }); },
      ponto: function (e, r) { return [e.h1, r.E_J]; }
    },
    basquin: {
      saidas: [["Vida (ciclos)", "N"]],
      eixos: ["vida N (ciclos)", "variação de tensão Δσ (MPa)"],
      log: { x: true, y: true },          /* N = C·Δσ^(−m) só é reta em log-log (inclinação −1/m) */
      serie: function (e) {
        return faixa(Math.pow(e.C / 1e8, 1 / e.m), Math.pow(e.C / 1e3, 1 / e.m), 40)
          .map(function (ds) { return [e.C * Math.pow(ds, -e.m), ds]; });
      },
      ponto: function (e, r) { return [r.N, e.ds]; }
    },
    kt: {
      saidas: [["K_t", "kt"], ["Tensão de pico (MPa)", "pico"]],
      eixos: ["razão a/b do furo", "tensão de pico (MPa)"],
      serie: function (e) { return faixa(0, 5, 30).map(function (q) { return [q, (1 + 2 * q) * e.s]; }); },
      ponto: function (e, r) { return [e.a / e.b, r.pico]; },
      marcas: function (e) { return [{ y: e.s, texto: "tensão nominal" }]; }
    },
    fluencia: {
      saidas: [["Deformação", "eps"], ["Estágio", "estagio", function (v) { return v; }]],
      eixos: ["tempo (h)", "deformação ε"],
      serie: function (e) {
        var I = w.IEInstr, fim = e.t3 + 3 * e.tau3;
        return faixa(0, fim, 120).map(function (t) { return [t, I.fluencia(e.e0, e.A, e.tau, e.taxa, e.t3, e.B, e.tau3, t).eps]; });
      },
      ponto: function (e, r) { return [e.t, r.eps]; },
      marcas: function (e) { return [{ x: e.t3, texto: "terciário" }]; }
    },
    interferencia: {
      saidas: [["z", "z"], ["Probabilidade de falha", "pf", function (v) { return v < 1e-4 ? fmt(v * 1e6) + " em um milhão" : fmt(100 * v) + " %"; }],
               ["FS das médias", "fs"]],
      eixos: ["tensão (MPa)", "densidade"],
      legenda: "Linha cheia: resistência. Tracejada: carga.",
      serie: function (e) { return normalPts(e.muR, e.sR, e.muS - 4 * e.sS, e.muR + 4 * e.sR); },
      series: function (e) {
        var a = e.muS - 4 * e.sS, b = e.muR + 4 * e.sR;
        return [{ pts: normalPts(e.muR, e.sR, a, b), ativo: true }, { pts: normalPts(e.muS, e.sS, a, b), ativo: false }];
      },
      marcas: function (e) { return [{ x: e.muS, texto: "carga" }, { x: e.muR, texto: "resistência" }]; }
    },
    kfator: {
      saidas: [["K (MPa·√m)", "K"]],
      eixos: ["tamanho da trinca a (mm)", "K (MPa·√m)"],
      serie: function (e) { return faixa(0, Math.max(25, 1.5 * e.a_mm), 40).map(function (a) { return [a, e.Y * e.s * Math.sqrt(Math.PI * a / 1000)]; }); },
      ponto: function (e, r) { return [e.a_mm, r.K]; }
    },
    normal: {
      saidas: [["Fração abaixo", "F", function (v) { return fmt(100 * v) + " %"; }], ["z", "z"]],
      eixos: ["resistência (MPa)", "densidade"],
      serie: function (e) { return normalPts(e.mu, e.s, e.mu - 4 * e.s, e.mu + 4 * e.s); },
      ponto: function (e) { return [e.x, Math.exp(-0.5 * Math.pow((e.x - e.mu) / e.s, 2)) / (e.s * Math.sqrt(2 * Math.PI))]; },
      marcas: function (e) { return [{ x: e.x, texto: "régua" }]; }
    },
    margem: {
      saidas: [["FS hoje", "fs0"], ["Ano em que cruza o mínimo", "ano_cruza", function (v) {
        return v === "ja" ? "já passou" : (v === null ? "não cruza" : fmt(v)); }], ["FS daqui a 20 anos", "fs20"]],
      eixos: ["anos a partir de hoje", "fator de segurança"],
      serie: function (e) {
        return faixa(0, 40, 40).map(function (t) {
          return [t, e.C * Math.pow(1 - e.rc_pct / 100, t) / (e.D * Math.pow(1 + e.rd_pct / 100, t))]; });
      },
      marcas: function (e) { return [{ y: e.fs_min, texto: "FS mínimo" }]; }
    },
    fad: {
      saidas: [["K_r", "kr"], ["L_r", "lr"], ["Veredito", "dentro", function (v) { return v ? "dentro" : "fora"; }],
               ["Tamanho crítico (mm)", "acrit_mm"], ["Margem até a curva", "margem"]],
      eixos: ["L_r (colapso plástico)", "K_r (fratura frágil)"],
      serie: function (e) {
        var lrmax = (e.sy + e.su) / (2 * e.sy);
        return faixa(0, lrmax, 40).map(function (x) {
          return [x, (1 - 0.14 * x * x) * (0.3 + 0.7 * Math.exp(-0.65 * Math.pow(x, 6)))]; });
      },
      ponto: function (e, r) { return [r.lr, r.kr]; },
      marcas: function (e, r) { return [{ x: r.lrmax, texto: "L_r,max" }]; },
      lim: function () { return { x: [0, 1.6], y: [0, 1.2] }; }
    },
    transicao: {
      saidas: [["Tenacidade (MPa·√m)", "k"]],
      eixos: ["temperatura (°C)", "tenacidade (MPa·√m)"],
      serie: function (e) {
        return faixa(-60, 80, 28).map(function (t) {
          return [t, e.k_inf + (e.k_sup - e.k_inf) / (1 + Math.exp(-(t - e.T0) / e.C))]; });
      },
      ponto: function (e, r) { return [e.T, r.k]; },
      lim: function () { return { x: [-60, 80], y: [0, 160] }; }
    },
    pod: {
      saidas: [["PoD da trinca", "p", function (v) { return fmt(100 * v) + " %"; }], ["a90 (mm)", "a90"], ["a90/95 (mm)", "a9095"]],
      eixos: ["tamanho da trinca a (mm)", "probabilidade de detecção (%)"],
      serie: function (e) {
        var fim = Math.max(8, 2 * e.fc * e.a50 * Math.pow(9, 1 / e.b));
        return faixa(fim / 200, fim, 120).map(function (a) {
          return [a, 100 / (1 + Math.exp(-e.b * (Math.log(a) - Math.log(e.a50))))]; });
      },
      ponto: function (e, r) { return [e.a, 100 * r.p]; },
      marcas: function () { return [{ y: 90, texto: "90 %" }]; },
      lim: function () { return { y: [0, 100] }; }
    },
    barlow: {
      saidas: [["Espessura medida (mm)", "esp_mm"], ["Pressão admissível (MPa)", "P_MPa"]],
      eixos: ["espessura (mm)", "pressão admissível (MPa)"],
      serie: function (e, r) {
        /* eixo fixo pelo diâmetro (2,5 % de D), para o ponto andar quando a espessura medida muda */
        return faixa(0, Math.max(1.5 * r.esp_mm, 0.025 * e.D), 30).map(function (t) { return [t, 2 * e.S * t * e.F * e.E / e.D]; });
      },
      ponto: function (e, r) { return [r.esp_mm, r.P_MPa]; }
    },
    paris: {
      saidas: [["Ciclos até o crítico", "N"], ["Tempo até o crítico (anos)", "T_anos"], ["Intervalo de inspeção (anos)", "intervalo_anos"]],
      eixos: ["ciclos", "tamanho da trinca (mm)"],
      serie: function (e) {
        var I = w.IEInstr;
        return faixa(0, 1, 60).map(function (u) {
          var a = e.ad_mm + (e.ac_mm - e.ad_mm) * Math.pow(u, 3);
          return [u === 0 ? 0 : I.paris_ciclos(e.ad_mm, a, e.ds, e.Y, e.C, e.m), a]; });
      },
      ponto: function (e, r) { return [r.N, e.ac_mm]; },
      marcas: function (e) { return [{ y: e.ac_mm, texto: "a_crit" }, { y: e.ad_mm, texto: "a_det" }]; }
    },
    vida: {
      saidas: [["Taxa de corrosão (mm/ano)", "cr"], ["Vida remanescente (anos)", "rl"], ["Próximo intervalo (anos)", "intervalo"]],
      eixos: ["anos a partir de hoje", "espessura (mm)"],
      serie: function (e, r) {
        var fim = r.rl ? Math.min(r.rl * 1.2, 60) : 20;
        return faixa(0, fim, 30).map(function (t) { return [t, e.t_atual - Math.max(r.cr, 0) * t]; });
      },
      ponto: function (e, r) { return [r.intervalo || 0, e.t_atual - Math.max(r.cr || 0, 0) * (r.intervalo || 0)]; },
      marcas: function (e, r) {
        var m = [{ y: e.t_min, texto: "t_min" }];
        if (r.rl) { m.push({ x: r.intervalo, texto: "próxima medição" }); }
        return m;
      }
    },
    rsf: {
      saidas: [["R_t", "rt"], ["λ", "lam"], ["RSF", "rsf"], ["Veredito", "aceito", function (v) { return v ? "aceito" : "não aceito"; }],
               ["MAWP reduzida (bar)", "mawp_r"]],
      eixos: ["comprimento do defeito s (mm)", "RSF"],
      serie: function (e, r) {
        var I = w.IEInstr;
        return faixa(10, 800, 80).map(function (s) { return [s, I.rsf(e.t_mm, e.t_c, s, e.D).rsf]; });
      },
      ponto: function (e, r) { return [e.s, r.rsf]; },
      marcas: function () { return [{ y: 0.9, texto: "0,90" }]; },
      lim: function () { return { y: [0, 1] }; }
    },
    fick: {
      saidas: [["Início da corrosão (anos)", "t_inic", function (v) { return v === null ? "não inicia" : fmt(v); }],
               ["Teor de cloreto no cobrimento (kg/m³)", "conc"]],
      eixos: ["profundidade (mm)", "cloreto (kg/m³)"],
      serie: function (e) {
        var I = w.IEInstr, t = e.t_anos != null ? e.t_anos : 20;
        return faixa(0, Math.max(2 * e.cobrimento_mm, 100), 60).map(function (x) {
          return [x, I.fick_concentracao(x, t, e.D_e12, e.cs)]; });
      },
      marcas: function (e) { return [{ y: 0.593, texto: "teor crítico" }, { x: e.cobrimento_mm, texto: "armadura" }]; }
    },
    /* ---- aulas 06, 08, 10, 11, 12 e 13 ---- */
    junta: {
      saidas: [["Tensão líquida (MPa)", "s_liq"], ["Tensão no furo crítico (MPa)", "s_furo"],
               ["Vida estimada (ciclos)", "vida"], ["Fração da vida de 3 fileiras", "fracao", pct]],
      eixos: ["fileiras efetivas", "vida estimada (mil ciclos)"],
      serie: function (e) {
        var I = w.IEInstr;
        return [1, 2, 3, 4].map(function (k) { return [k, I.junta(e.P, e.w, e.t, e.d, k, e.m, e.nref).vida / 1000]; });
      },
      ponto: function (e, r) { return [Math.min(4, Math.max(1, Math.floor(e.n + 0.5))), r.vida / 1000]; },
      marcas: function (e) { return [{ y: e.nref / 1000, texto: "junta de 3 fileiras" }]; },
      lim: function () { return { x: [1, 4] }; }
    },
    lmp: {
      saidas: [["Parâmetro de Larson-Miller", "lmp"], ["Vida de ruptura (anos)", "tr_anos"], ["Vida já consumida", "fracao", pct],
               ["Vida a +20 °C (anos)", "tr20_anos"], ["A +20 °C, a vida cai para", "fator20", pct]],
      eixos: ["temperatura de metal (°C)", "vida de ruptura (anos)"],
      log: { y: true },
      serie: function (e) {
        var I = w.IEInstr, C = e.C === undefined ? 20 : e.C;
        return faixa(e.T_c - 60, e.T_c + 60, 60).map(function (T) { return [T, I.horas_ruptura(e.sigma, T, C) / 8760]; })
          .filter(function (p) { return p[1] > 0.01 && p[1] < 20000; });
      },
      ponto: function (e, r) { return [e.T_c, r.tr_anos]; },
      marcas: function (e) { return [{ x: e.T_c + 20, texto: "+20 °C" }]; }
    },
    risco: {
      saidas: [["PoF (falhas por ano)", "pof", expo], ["Faixa de probabilidade", "faixa_p", String], ["Faixa de consequência", "faixa_c", String],
               ["Risco", "faixa"], ["Intervalo de inspeção", "intervalo_anos", function (v) { return v < 2 ? "18 meses" : fmt(v) + " anos"; }],
               ["Piora pelo mecanismo esquecido", "piora_esq", function (v) { return fmt(v) + "×"; }]],
      eixos: ["consequência: área afetada (m²)", "probabilidade de falha (por ano)"],
      log: { x: true, y: true },
      /* a inspeção só move o ponto na vertical: a linha vai de nenhuma a altamente eficaz */
      serie: function (e) {
        var I = w.IEInstr;
        return [1, 0.7, 0.45, 0.25, 0.1].map(function (ef) { return [e.cof, I.risco(e.fg, e.fd, ef, e.fm, e.cof, e.fd_esq).pof]; });
      },
      ponto: function (e, r) { return [e.cof, r.pof]; },
      marcas: function () { return []; },     /* as fronteiras das faixas já são as bordas das células */
      areas: function () {
        var I = w.IEInstr, cores = ["#2f8f5b", "#7fb43f", "#d8a23a", "#e07b3a", "#ef6b5e"], r = [], ip, ic;
        for (ip = 0; ip < 5; ip++) {
          for (ic = 0; ic < 5; ic++) {
            r.push({ x0: Math.pow(10, ic), x1: Math.pow(10, ic + 1), y0: Math.pow(10, ip - 6), y1: Math.pow(10, ip - 5),
                     cor: cores[I.risco_nivel(ip, ic)] });
          }
        }
        return r;
      },
      lim: function () { return { x: [1, 1e5], y: [1e-6, 1e-1] }; }
    },
    tendencia: {
      saidas: [["Tempo até o limite (meses)", "t_limite"], ["Pior valor dentro da incerteza", "v_pior"],
               ["Tempo pelo pior valor (meses)", "t_pior"], ["Margem real (meses)", "margem", function (v) { return v > 0 ? fmt(v) : "esgotada"; }],
               ["Prazo consumido por intervalo e incerteza", "perda_pct", function (v) { return fmt(v) + " %"; }]],
      eixos: ["meses a partir de hoje", "indicador"],
      serie: function (e, r) {
        return faixa(0, Math.max(Math.ceil(r.t_limite * 1.25) + 1, e.intervalo), 40).map(function (m) { return [m, e.v + e.taxa * m]; });
      },
      ponto: function (e) { return [e.intervalo, e.v + e.taxa * e.intervalo]; },
      marcas: function (e, r) { return [{ y: e.L, texto: "limite de ação" }, { x: Math.max(0, r.margem), texto: "fim da margem real" }]; }
    },
    weibull: {
      saidas: [["β (forma)", "beta"], ["η (escala)", "eta"], ["B10, idade em que 10 % falharam", "b10"],
               ["Confiabilidade R(t)", "R", pct], ["Fração falhada F(t)", "F", pct]],
      eixos: ["idade", "confiabilidade R(t) (%)"],
      serie: function (e, r) {
        return faixa(0, Math.max(2 * r.eta, 1.3 * e.t), 60).map(function (x) { return [x, 100 * Math.exp(-Math.pow(x / r.eta, r.beta))]; });
      },
      ponto: function (e, r) { return [e.t, 100 * r.R]; },
      marcas: function (e, r) { return [{ x: r.b10, texto: "B10" }]; },
      lim: function () { return { y: [0, 100] }; }
    },
    poisson: {
      saidas: [["Taxa pontual", "taxa_pontual", expo], ["Teto de 95 % da taxa", "lim_sup", expo],
               ["Exposição sem falha para demonstrar o alvo", "exposicao_necessaria"],
               ["Vezes a exposição de hoje", "vezes", function (v) { return v === null ? "—" : fmt(v) + "×"; }]],
      eixos: ["exposição acumulada", "teto de 95 % da taxa"],
      log: { x: true, y: true },
      serie: function (e, r) {
        var a = e.E, b = r.exposicao_necessaria ? Math.max(a, r.exposicao_necessaria) : a, lo = Math.min(a, b) / 10, hi = b * 10;
        return faixa(0, 1, 30).map(function (u) { var x = lo * Math.pow(hi / lo, u); return [x, r.mult / x]; });
      },
      ponto: function (e, r) { return [e.E, r.lim_sup]; },
      marcas: function (e) { return e.alvo > 0 ? [{ y: e.alvo, texto: "taxa a demonstrar" }] : []; }
    },
    dispersao: {
      saidas: [["Índice β", "beta"], ["Probabilidade de falha", "pf", expo], ["Falha", "um_em", umEm],
               ["Na referência, falha", "um_em_ref", umEm], ["Razão contra a referência", "razao", function (v) { return v === null ? "—" : fmt(v) + "×"; }],
               ["Com um quinto menos dispersão", "um_em_cv80", umEm]],
      eixos: ["fator de segurança", "densidade relativa"],
      serie: function (e, r) {
        var fs = e.fs, sd = r.sd, x0 = Math.min(0.7, fs - 4 * sd), x1 = fs + 4 * sd;
        return faixa(x0, x1, 80).map(function (x) { return [x, Math.exp(-0.5 * Math.pow((x - fs) / sd, 2))]; });
      },
      /* onde a curva cruza FS = 1: dali para a esquerda está a probabilidade de falha */
      ponto: function (e, r) { return [1, Math.exp(-0.5 * r.beta * r.beta)]; },
      marcas: function () { return [{ x: 1, texto: "FS = 1" }]; },
      lim: function () { return { y: [0, 1.05] }; }
    },
    barreiras: {
      saidas: [["Ideal, barreiras independentes", "ideal", expo], ["Real, com causa comum", "real", expo],
               ["Fator de piora", "fator", function (v) { return fmt(v) + "×"; }], ["O conjunto falha", "um_em", umEm],
               ["Parcela da causa comum", "domina", pct]],
      eixos: ["número de barreiras", "probabilidade de falha do conjunto"],
      log: { y: true },
      serie: function (e) {
        var bc = e.cc_pct / 100;
        return [1, 2, 3, 4, 5].map(function (k) { return [k, bc * e.p + (1 - bc) * Math.pow(e.p, k)]; });
      },
      ponto: function (e, r) { return [r.n, r.real]; },
      marcas: function (e, r) { return [{ y: r.ideal, texto: "n = " + r.n + ", sem causa comum" }]; },
      lim: function () { return { x: [1, 5], y: [null, 1] }; }
    }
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

  /* "K_r (fratura frágil)" sai com o r embaixo: <tspan> no desenho, <sub> no painel. */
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
        el("line", { x1: L, x2: W - R, y1: Y(gy), y2: Y(gy), stroke: "#2b333d" }, svg);
        el("text", { x: L - 6, y: Y(gy) + 4, "text-anchor": "end", fill: "#828b97", "font-size": 11 }, svg).textContent = rot(gy);
      });
    }
    function rotX(lista, rot) {
      lista.forEach(function (gx) {
        var t = rot(gx), sai = X(gx) + 0.3 * letra * String(t).length > W - 2;      /* o último número encosta na borda, sem sair */
        el("text", { x: sai ? W - 2 : X(gx), y: H - B + 18, "text-anchor": sai ? "end" : "middle", fill: "#828b97", "font-size": 11 }, svg).textContent = t;
      });
    }
    if (lg.y) { rotY(marcasDecadas(y0, y1), fmtDecada); }
    else { var my = marcasRedondas(y0, y1); rotY(my.v, function (v) { return fmtMarca(v, my.passo); }); }
    if (lg.x) { rotX(marcasDecadas(x0, x1), fmtDecada); }
    else { var mx = marcasRedondas(x0, x1); rotX(mx.v, function (v) { return fmtMarca(v, mx.passo); }); }
    simbolo(el("text", { x: (L + W - R) / 2, y: H - 6, "text-anchor": "middle", fill: "#aeb6c1", "font-size": 12 }, svg), eixos[0], true);
    simbolo(el("text", { x: 14, y: (T + H - B) / 2, "text-anchor": "middle", fill: "#aeb6c1", "font-size": 12,
                 transform: "rotate(-90 14 " + (T + H - B) / 2 + ")" }, svg), eixos[1], true);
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
      el("path", { d: dd, fill: "none", stroke: s.ativo ? "#7fd1e8" : "#5f6b7a", "stroke-width": s.ativo ? 3 : 1.5,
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

  /* O rótulo vem da página da aula e pode ter <sub>; monta texto e <sub> como nós, sem innerHTML. */
  function rotulo(alvo, texto) {
    String(texto).split(/(<sub>.*?<\/sub>)/).forEach(function (parte) {
      var m = /^<sub>(.*?)<\/sub>$/.exec(parte);
      if (m) { var s = document.createElement("sub"); s.textContent = m[1]; alvo.appendChild(s); }
      else if (parte) { alvo.appendChild(document.createTextNode(parte)); }
    });
  }

  function montar(raiz) {
    var id = raiz.getAttribute("data-instr"), d = DEF[id], I = w.IEInstr;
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
      simbolo(r, s[0]); c.appendChild(r); c.appendChild(b); saidas.appendChild(c);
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
    raiz.ieInstr = {
      n: cenarios.length,
      ativo: function () { return ativo; },
      escolher: escolher,
      campo: function (k) { return entradas[k] || null; },
      definir: function (k, v) { if (entradas[k]) { entradas[k].value = String(v); calc(); } }
    };
  }

  var api = { montar: montar, fmt: fmt, grafico: grafico, DEF: DEF };
  w.IEWidget = api;
  if (typeof document !== "undefined") {
    [].forEach.call(document.querySelectorAll(".instrumento[data-instr]"), montar);
  }
})(typeof window !== "undefined" ? window : {});
