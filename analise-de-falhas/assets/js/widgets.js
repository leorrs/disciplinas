/* Instrumento ao vivo das aulas de abertura: o mesmo cálculo da página da aula do app (AFInstr, gêmeo de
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
    /* aula 01 */
    amplificacao: {
      saidas: [["Amplificação D", "D"], ["Pico possível", "Dmax"], ["Zona", "zona"]],
      eixos: ["razão de frequência r = ω/ωₙ", "amplificação dinâmica D"],
      serie: function (e) { var teto = Math.max(12, Math.min(30, 1.05 / (2 * e.z))); return faixa(0, 3, 300).map(function (r) { return [r, Math.min(teto, w.AFInstr.amplificacao(e.z, r).D)]; }); },
      ponto: function (e, r) { return [e.r, Math.min(Math.max(12, Math.min(30, 1.05 / (2 * e.z))), r.D)]; },
      marcas: function () { return [{ x: 1, texto: "ressonância" }]; }
    },
    custo: {
      saidas: [["Na fábrica (R$ por peça)", "fabrica"], ["No campo (R$ por peça)", "campo"], ["Todas as peças no campo (R$)", "total"]],
      eixos: ["etapa: 0 projeto, 1 fábrica, 2 campo", "custo de corrigir (R$ por peça)"],
      log: { y: true },
      serie: function (e) { return faixa(0, 2, 20).map(function (x) { return [x, e.C * Math.pow(e.k, x)]; }); },
      ponto: function (e, r) { return [2, r.campo]; }
    },
    mtbf: {
      saidas: [["Taxa de falhas (por hora)", "lam", expo], ["MTBF (h)", "mtbf"]],
      eixos: ["falhas no período", "MTBF (h)"],
      serie: function (e) { return faixa(1, Math.max(12, 1.5 * e.falhas), 40).map(function (f) { return [f, e.horas / f]; }); },
      ponto: function (e, r) { return [e.falhas, r.mtbf]; }
    },
    /* aula 02 */
    fta: {
      saidas: [["Evento topo", "topo", pct], ["Se fosse OU", "ou", pct], ["Se fosse E", "e", pct]],
      eixos: ["probabilidade de cada evento básico", "probabilidade do evento topo"],
      serie: function (e) { return faixa(0, 1, 40).map(function (p) { return [p, e.porta >= 1.5 ? p * p * p : 1 - Math.pow(1 - p, 3)]; }); },
      ponto: function (e, r) { return [(e.pa + e.pb + e.pc) / 3, r.topo]; },
      lim: function () { return { x: [0, 1], y: [0, 1] }; }
    },
    rpn: {
      saidas: [["RPN", "rpn"], ["Prioridade", "faixa"]],
      eixos: ["nota de detecção D", "RPN"],
      serie: function (e) { return faixa(1, 10, 9).map(function (d) { return [d, e.S * e.O * d]; }); },
      ponto: function (e, r) { return [e.D, r.rpn]; },
      marcas: function () { return [{ y: 200, texto: "crítico acima de 200" }, { y: 100, texto: "alto acima de 100" }]; }
    },
    /* aula 03 */
    charpy: {
      saidas: [["Energia absorvida (J)", "E"], ["Comportamento", "estado"], ["K_IC estimado (MPa·√m)", "kic"]],
      eixos: ["temperatura (°C)", "energia Charpy (J)"],
      serie: function (e) { return faixa(-150, 100, 100).map(function (t) { return [t, w.AFInstr.charpy(e.US, e.LS, e.T0, e.C, t).E]; }); },
      ponto: function (e, r) { return [e.T, r.E]; },
      marcas: function (e) { return [{ x: e.T0, texto: "transição" }]; }
    },
    griffith: {
      saidas: [["Trinca crítica a_c (mm)", "ac_mm"]],
      eixos: ["tamanho da trinca a (mm)", "tensão de fratura (MPa)"],
      serie: function (e, r) {
        var fim = Math.max(20, 2 * r.ac_mm);
        return faixa(fim / 60, fim, 90).map(function (a) { return [a, Math.min(4 * e.s, w.AFInstr.griffith_sf(e.E_GPa, e.gama, a))]; });
      },
      ponto: function (e, r) { return [r.ac_mm, e.s]; },
      marcas: function (e) { return [{ y: e.s, texto: "tensão aplicada" }]; }
    },
    /* aula 04 */
    tracao: {
      saidas: [["Tenacidade (MJ/m³)", "tenacidade"], ["Resiliência (kJ/m³)", "resiliencia"], ["Classe", "classe"]],
      eixos: ["deformação (%)", "tensão (MPa)"],
      serie: function (e) { return w.AFInstr.tracao_pontos(e.E_GPa, e.sy, e.su, e.ef_pct); },
      ponto: function (e, r) { return [r.eu_pct, Math.max(e.su, e.sy)]; },
      marcas: function (e) { return [{ y: e.sy, texto: "escoamento" }]; }
    },
    conexao: {
      saidas: [["Carga na conexão (kN)", "carga"], ["Fator de segurança", "fs"], ["FS do projeto original", "fs_original"], ["FS do projeto alterado", "fs_alterado"]],
      eixos: ["carga por passarela W (kN)", "carga na conexão (kN)"],
      serie: function (e) { return faixa(0, Math.max(100, 1.6 * e.W), 20).map(function (x) { return [x, e.projeto >= 1.5 ? 2 * x : x]; }); },
      ponto: function (e, r) { return [e.W, r.carga]; },
      marcas: function (e) { return [{ y: e.cap, texto: "capacidade" }]; }
    },
    /* aula 05 */
    basquin: {
      saidas: [["Vida N (ciclos)", "N", infinito], ["A 1.000 rpm (h)", "horas_1000", infinito]],
      eixos: ["vida N (ciclos)", "amplitude de tensão (MPa)"],
      log: { x: true, y: true },
      serie: function (e) {
        return faixa(3, 8, 100).map(function (k) { var N = Math.pow(10, k); return [N, Math.max(e.se || 0, e.sf * Math.pow(2 * N, e.b))]; });
      },
      ponto: function (e, r) { return r.N === null ? [1e8, e.sa] : [Math.max(1e3, Math.min(1e8, r.N)), e.sa]; },
      marcas: function (e) { return e.se > 0 ? [{ y: e.se, texto: "limite de fadiga" }] : []; }
    },
    goodman: {
      saidas: [["Fator de segurança", "fs"], ["Amplitude máxima (MPa)", "sa_max"], ["Leitura", "estado"]],
      eixos: ["tensão média (MPa)", "amplitude de tensão (MPa)"],
      serie: function (e) { return [[0, e.se], [e.su, 0]]; },
      ponto: function (e) { return [e.sm, e.sa]; }
    },
    concentrador: {
      saidas: [["Tensão nominal (MPa)", "nominal"], ["K_t", "kt"], ["K_f", "kf"], ["Tensão no raio (MPa)", "local"]],
      eixos: ["raio de concordância r (mm)", "tensão no raio (MPa)"],
      serie: function (e) { return faixa(0.3, 15, 90).map(function (r) { return [r, w.AFInstr.concentrador(e.M_kNm, e.D, e.d, r, e.a_neuber).local]; }); },
      ponto: function (e, r) { return [e.r, r.local]; },
      marcas: function (e, r) { return [{ y: r.nominal, texto: "nominal" }]; }
    },
    /* aula 06 */
    paris: {
      saidas: [["Vida até o crítico (ciclos)", "N"], ["ΔK no início (MPa·√m)", "dk0"], ["ΔK no fim (MPa·√m)", "dkc"]],
      eixos: ["ciclos N", "tamanho da trinca a (mm)"],
      serie: function (e) {
        return faixa(e.a0_mm, e.ac_mm, 60).map(function (a) { return [w.AFInstr.paris_ciclos(e.a0_mm, a, e.ds, e.Y, Math.pow(10, e.cexp), e.m), a]; });
      },
      ponto: function (e, r) { return [r.N, e.ac_mm]; },
      marcas: function (e) { return [{ y: e.ac_mm, texto: "crítico" }]; }
    },
    miner: {
      saidas: [["Dano D", "D"], ["Bloco A", "d1", pct], ["Bloco B", "d2", pct], ["Bloco C", "d3", pct], ["Quantas vezes o programa cabe", "repeticoes"]],
      eixos: ["níveis somados", "dano acumulado D"],
      serie: function (e, r) { return [[0, 0], [1, r.d1], [2, r.d1 + r.d2], [3, r.D]]; },
      ponto: function (e, r) { return [3, r.D]; },
      marcas: function () { return [{ y: 1, texto: "falha esperada" }]; }
    },
    /* aula 07 */
    hertz: {
      saidas: [["Pressão máxima p₀ (MPa)", "p0"], ["Meia largura a (mm)", "a_mm"], ["Profundidade do pico (mm)", "z_mm"], ["Cisalhamento máximo (MPa)", "tau"]],
      eixos: ["profundidade abaixo da superfície (mm)", "cisalhamento (MPa)"],
      serie: function (e, r) {
        return faixa(0, 3 * r.a_mm, 80).map(function (z) { var q = z / r.a_mm; return [z, r.p0 * q * (1 - q / Math.sqrt(1 + q * q))]; });
      },
      ponto: function (e, r) { return [r.z_mm, r.tau]; }
    },
    /* aula 08 */
    scc: {
      saidas: [["K inicial (MPa·√m)", "k0"], ["Trinca crítica (mm)", "ac_mm"], ["Tempo até romper", "anos", tempoAnos], ["Situação", "estado"]],
      eixos: ["tempo (anos)", "tamanho da trinca (mm)"],
      serie: function (e, r) {
        var fim = r.anos === null ? dorme(e, r) : Math.max(r.anos, 0.01);
        return faixa(0, fim, 30).map(function (t) { return [t, r.anos === null ? e.a0_mm : e.a0_mm + e.dadt * t]; });
      },
      ponto: function (e, r) { return r.anos === null ? [dorme(e, r), e.a0_mm] : [r.anos, Math.max(e.a0_mm, r.ac_mm)]; },
      marcas: function (e, r) { return [{ y: r.ac_mm, texto: "crítico" }]; }
    },
    /* aula 09 */
    fluencia: {
      saidas: [["Taxa mínima (% por mil horas)", "taxa"], ["Ruptura (h)", "tr_h"], ["Ruptura (anos)", "tr_anos"]],
      eixos: ["tempo (h)", "deformação (%)"],
      serie: function (e, r) { return faixa(0, r.tr_h, 80).map(function (t) { return [t, w.AFInstr.fluencia_eps(e.T_c, e.s, t)]; }); },
      ponto: function (e, r) { return [r.tr_h, w.AFInstr.fluencia_eps(e.T_c, e.s, r.tr_h)]; }
    },
    lmp: {
      saidas: [["Vida até a ruptura (h)", "tr_h"], ["Vida (anos)", "tr_anos"], ["Com mais 10 °C, sobra", "fator_10", pct]],
      eixos: ["temperatura do metal (°C)", "vida até a ruptura (h)"],
      log: { y: true },
      serie: function (e) { return faixa(480, 700, 60).map(function (t) { return [t, w.AFInstr.lmp(t, e.C, e.s).tr_h]; }); },
      ponto: function (e, r) { return [e.T_c, r.tr_h]; }
    },
    /* aula 10 */
    archard: {
      saidas: [["Volume perdido (mm³)", "V_mm3"], ["Com a superfície endurecida (mm³)", "V_duro"], ["Redução", "reducao_pct", porcento]],
      eixos: ["distância de deslizamento (m)", "volume perdido (mm³)"],
      serie: function (e, r) { return [[0, 0], [2 * e.L, 2 * r.V_mm3]]; },
      ponto: function (e, r) { return [e.L, r.V_mm3]; }
    },
    erosao: {
      saidas: [["Material dúctil (% do pico a 50 m/s)", "ductil"], ["Material frágil (% do pico a 50 m/s)", "fragil"], ["Efeito da velocidade", "taxa", vezes]],
      eixos: ["ângulo de impacto (graus)", "erosão relativa (%)"],
      legenda: "Linha cheia: material dúctil. Tracejada: material frágil.",
      serie: function (e) { return faixa(0, 90, 90).map(function (a) { return [a, w.AFInstr.erosao(e.v, e.n, a).ductil]; }); },
      series: function (e) {
        return [{ pts: faixa(0, 90, 90).map(function (a) { return [a, w.AFInstr.erosao(e.v, e.n, a).ductil]; }), ativo: true },
                { pts: faixa(0, 90, 90).map(function (a) { return [a, w.AFInstr.erosao(e.v, e.n, a).fragil]; }), ativo: false }];
      },
      ponto: function (e, r) { return [e.ang, r.ductil]; }
    },
    /* aula 11 */
    retardada: {
      saidas: [["Limiar (% da resistência)", "limiar_pct"], ["Tempo até romper", "horas", tempoHoras], ["Situação", "estado"]],
      eixos: ["tensão aplicada (% da resistência)", "tempo até romper (h)"],
      log: { y: true },
      serie: function (e) {
        return faixa(100 * w.AFInstr.limiar_h(e.uts, e.H) + 1, 98, 60).map(function (p) { return [p, w.AFInstr.retardada(e.uts, e.H, p).horas]; });
      },
      ponto: function (e, r) { return [e.pct, r.horas === null ? 1e5 : r.horas]; },
      marcas: function (e, r) { return [{ x: r.limiar_pct, texto: "limiar" }]; }
    },
    revenido: {
      saidas: [["Subida da temperatura de transição (°C)", "dfatt"], ["Situação", "estado"]],
      eixos: ["temperatura de exposição (°C)", "subida da transição (°C)"],
      serie: function (e) { return faixa(200, 700, 125).map(function (t) { return [t, w.AFInstr.revenido(e.P, t, e.horas, e.resfria).dfatt]; }); },
      ponto: function (e, r) { return [e.T_c, r.dfatt]; },
      areas: function () { return [{ x0: 350, x1: 575, y0: 0, y1: 1000, cor: "#e6bd63", opacidade: 0.12 }]; }
    },
    /* aula 12 */
    murakami: {
      saidas: [["Limite de fadiga σw (MPa)", "sw"], ["ΔK limiar (MPa·√m)", "dkth"]],
      eixos: ["√área do defeito (µm)", "limite de fadiga σw (MPa)"],
      serie: function (e) { return faixa(5, 1000, 160).map(function (a) { return [a, w.AFInstr.murakami(e.HV, a, e.C).sw]; }); },
      ponto: function (e, r) { return [e.area, r.sw]; }
    },
    lefm: {
      saidas: [["Defeito crítico a_c (mm)", "ac_mm"], ["Com metade da tenacidade (mm)", "metade_kic"]],
      eixos: ["tamanho do defeito a (mm)", "tensão de fratura (MPa)"],
      serie: function (e, r) {
        var fim = Math.max(10, 2.2 * r.ac_mm);
        return faixa(fim / 60, fim, 90).map(function (a) { return [a, Math.min(1200, e.kic / (e.Y * Math.sqrt(Math.PI * a / 1000)))]; });
      },
      ponto: function (e, r) { return [r.ac_mm, e.s]; },
      marcas: function (e) { return [{ y: e.s, texto: "tensão aplicada" }]; }
    },
    pod: {
      saidas: [["Probabilidade de detecção", "p", pct], ["a₉₀ (mm)", "a90"]],
      eixos: ["tamanho do defeito a (mm)", "probabilidade de detecção"],
      serie: function (e) { return faixa(0, Math.max(6, 2.5 * e.a50), 80).map(function (a) { return [a, w.AFInstr.pod(a, e.a50, e.k).p]; }); },
      ponto: function (e, r) { return [e.a, r.p]; },
      marcas: function (e, r) { return [{ y: 0.9, texto: "90 %" }, { x: r.a90, texto: "a₉₀" }]; },
      lim: function () { return { x: [0, null], y: [0, 1.05] }; }
    },
    /* aula 13 */
    oring: {
      saidas: [["Anéis com dano esperado, de 6", "aneis"], ["Chance por anel", "p", pct], ["Onde você está", "zona"]],
      eixos: ["temperatura dos anéis no lançamento (°C)", "anéis com dano, de 6"],
      serie: function (e) { return faixa(-8, 30, 76).map(function (t) { return [t, w.AFInstr.oring(t, e.T50, e.k).aneis]; }); },
      pontos: function () { return w.AFInstr.VOOS_ORING; },
      ponto: function (e, r) { return [e.T, r.aneis]; },
      marcas: function () { return [{ x: w.AFInstr.VOO_MAIS_FRIO, texto: "voo mais frio com dados" }]; }
    },
    redundancia: {
      saidas: [["Em série", "serie_pct", porcento], ["Em paralelo", "paralelo_pct", porcento]],
      eixos: ["número de componentes", "confiabilidade (%)"],
      legenda: "Linha cheia: componentes em paralelo. Tracejada: em série.",
      serie: function (e) { return faixa(1, 8, 7).map(function (n) { return [n, 100 * Math.pow(e.R_pct / 100, n)]; }); },
      series: function (e) {
        return [{ pts: faixa(1, 8, 7).map(function (n) { return [n, 100 * (1 - Math.pow(1 - e.R_pct / 100, n))]; }), ativo: true },
                { pts: faixa(1, 8, 7).map(function (n) { return [n, 100 * Math.pow(e.R_pct / 100, n)]; }), ativo: false }];
      },
      ponto: function (e, r) { return [e.n, r.paralelo_pct]; }
    },
    /* aula 14 */
    weibull: {
      saidas: [["Chance de falha da peça", "p", pct], ["Do corpo de prova", "p_ref", pct], ["Tensão característica da peça (MPa)", "s_car"]],
      eixos: ["tensão aplicada (MPa)", "chance de falha (%)"],
      serie: function (e) { return faixa(0, 2 * e.s0, 100).map(function (s) { return [s, 100 * w.AFInstr.weibull(s, e.s0, e.m, e.v).p]; }); },
      ponto: function (e, r) { return [e.s, 100 * r.p]; }
    },
    relaxacao: {
      saidas: [["Tensão que resta (MPa)", "s"], ["Resta", "resta_pct", porcento], ["Tensão perdida", "def_pct", porcento]],
      eixos: ["tempo (na unidade de τ)", "tensão (MPa)"],
      serie: function (e) { return faixa(0, 5 * e.tau, 80).map(function (t) { return [t, e.s0 * Math.exp(-t / e.tau)]; }); },
      ponto: function (e, r) { return [e.t, r.s]; },
      marcas: function (e) { return [{ x: e.tau, texto: "tempo característico" }]; }
    }
  };
  /* trinca dormente: o eixo vai até uma vez e meia o tempo que ela levaria se crescesse */
  function dorme(e, r) { return e.dadt > 0 ? Math.max(0.5, 1.5 * (r.ac_mm - e.a0_mm) / e.dadt) : 10; }
  function infinito(v) { return v === null ? "sem falha prevista" : fmt(v); }
  function vezes(v) { return fmt(v) + " vezes"; }
  function porcento(v) { return fmt(v) + " %"; }
  function tempoAnos(v) { return v === null ? "não cresce" : v >= 1 ? fmt(v) + " anos" : v * 12 >= 1 ? fmt(v * 12) + " meses" : fmt(Math.max(1, v * 365)) + " dias"; }
  function tempoHoras(v) { return v === null ? "não rompe" : v < 48 ? fmt(v) + " h" : fmt(v / 24) + " dias"; }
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
    var medidos = d.pontos ? d.pontos().map(function (p) { return [tx(p[0]), ty(p[1])]; }) : [];   /* pontos medidos */
    medidos.forEach(function (p) { xs.push(p[0]); ys.push(p[1]); });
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
        var r = rot(gy);
        el("text", { x: L - 6, y: Y(gy) + 4, "text-anchor": "end", fill: "#828b97", "font-size": 11, "class": String(r).length > 5 ? "num-longo" : "" }, svg).textContent = r;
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
      el("path", { d: dd, fill: "none", stroke: s.ativo ? "#b39cf2" : "#5f6b7a", "stroke-width": s.ativo ? 3 : 1.5,
                   "stroke-dasharray": s.ativo ? "" : (s.traco || "7 4") }, svg);
    });
    medidos.forEach(function (p) {
      el("circle", { "class": "medido", cx: X(p[0]).toFixed(1), cy: Y(p[1]).toFixed(1), r: 4, fill: "#e6bd63", "fill-opacity": 0.85, stroke: "#1b2026", "stroke-width": 1 }, svg);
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
    var id = raiz.getAttribute("data-instr"), d = DEF[id], I = w.AFInstr;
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
      if (d.series) { series = d.series(e, r); }   /* duas curvas próprias: só as do cenário ativo */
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
    raiz.afInstr = {
      n: cenarios.length,
      ativo: function () { return ativo; },
      escolher: escolher,
      campo: function (k) { return entradas[k] || null; },
      definir: function (k, v) { if (entradas[k]) { entradas[k].value = String(v); calc(); } }
    };
  }

  var api = { montar: montar, fmt: fmt, grafico: grafico, DEF: DEF };
  w.AFWidget = api;
  if (typeof document !== "undefined") {
    [].forEach.call(document.querySelectorAll(".instrumento[data-instr]"), montar);
  }
})(typeof window !== "undefined" ? window : {});
