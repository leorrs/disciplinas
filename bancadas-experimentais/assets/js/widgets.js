/* Instrumento ao vivo das aulas de abertura: o mesmo cálculo da página da aula do app (PBInstr, gêmeo de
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
    celula: {
      saidas: [["Atrito que a célula lê (N)", "F_lida"], ["Coeficiente que a bancada publica", "mu_lido"], ["Erro", "erro_pct", porcento]],
      eixos: ["giro da célula (graus)", "coeficiente de atrito"],
      legenda: "Linha cheia: o que a bancada publica. Tracejada: o coeficiente verdadeiro.",
      series: function (e) {
        return [{ pts: faixa(0, 10, 40).map(function (t) { return [t, w.PBInstr.celula(t, e.mu, e.N).mu_lido]; }), ativo: true },
                { pts: [[0, e.mu], [10, e.mu]], ativo: false }];
      },
      ponto: function (e, r) { return [e.teta, r.mu_lido]; }
    },
    vies: {
      saidas: [["Média esperada", "media"], ["Erro-padrão", "ep"], ["Média ± 2 erros-padrão", "estado"]],
      eixos: ["réplicas n", "média esperada"],
      legenda: "Linha cheia: a média esperada. Tracejadas: a faixa em torno dela.",
      series: function (e) {
        var ns = faixa(1, Math.max(30, 1.3 * e.n), 60);
        function f(s) { return ns.map(function (n) { var r = w.PBInstr.vies(e.mu0, e.vies_pct, e.ruido_pct, n); return [n, r.media + s * r.folga]; }); }
        return [{ pts: f(1), ativo: false }, { pts: f(-1), ativo: false }, { pts: f(0), ativo: true }];
      },
      ponto: function (e, r) { return [e.n, r.media]; },
      marcas: function (e) { return [{ y: e.mu0, texto: "valor verdadeiro" }]; }
    },
    descoberta: {
      saidas: [["Custo por mês (R$)", "mensal"], ["Já gasto (R$)", "afundado"], ["Refazer (R$)", "retrabalho"], ["Total (R$)", "total"]],
      eixos: ["mês em que o viés é descoberto", "custo total (R$)"],
      serie: function (e) { return faixa(0, Math.max(12, 1.4 * e.meses), 30).map(function (m) { return [m, w.PBInstr.descoberta(m, e.horas, e.hora, e.insumos, e.fase).total]; }); },
      ponto: function (e, r) { return [e.meses, r.total]; }
    },
    /* aula 02 */
    semelhanca: {
      saidas: [["Comprimento do modelo (m)", "Lm"], ["Reynolds pede (m/s)", "V_re"], ["Froude pede (m/s)", "V_fr"], ["Situação", "estado"]],
      eixos: ["escala 1 para N", "velocidade do modelo (m/s)"],
      legenda: "Linha cheia: a velocidade pedida por Froude. Tracejada: a pedida por Reynolds.",
      log: { y: true },
      series: function (e) {
        var ns = faixa(1, Math.max(50, 1.3 * e.N), 60);
        return [{ pts: ns.map(function (n) { return [n, w.PBInstr.semelhanca(e.Lp, e.Vp, n, e.rnu).V_re]; }), ativo: false },
                { pts: ns.map(function (n) { return [n, w.PBInstr.semelhanca(e.Lp, e.Vp, n, e.rnu).V_fr]; }), ativo: true }];
      },
      ponto: function (e, r) { return [e.N, r.V_fr]; }
    },
    arrhenius: {
      saidas: [["Fator de aceleração", "AF", vezes], ["Horas de serviço", "horas", inteiro], ["Anos de serviço", "anos"], ["O ensaio acelera", "estado"]],
      eixos: ["temperatura do ensaio (°C)", "fator de aceleração"],
      log: { y: true },
      serie: function (e) { var a = Math.min(e.Tuso, e.Tens), b = Math.max(e.Tlim, e.Tens) + 20; return faixa(a, b, 60).map(function (t) { return [t, w.PBInstr.arrhenius(e.Tuso, t, e.Ea, e.Tlim, e.dur).AF]; }); },
      ponto: function (e, r) { return [e.Tens, r.AF]; },
      marcas: function (e) { return [{ x: e.Tlim, texto: "o mecanismo muda" }]; }
    },
    /* aula 03 */
    replicas_req: {
      saidas: [["Incerteza que cabe (%)", "umax_pct"], ["Ensaios por condição", "n", inteiro], ["Horas de bancada", "horas", inteiro], ["Semanas", "semanas"]],
      eixos: ["diferença a declarar (%)", "ensaios por condição"],
      log: { y: true },
      serie: function (e) { return faixa(3, Math.max(40, 1.3 * e.dif_pct), 80).map(function (d) { return [d, w.PBInstr.replicas_req(d, e.s_pct, e.h, e.sem).n]; }); },
      ponto: function (e, r) { return [e.dif_pct, r.n]; }
    },
    fatorial: {
      saidas: [["Condições", "condicoes", inteiro], ["Ensaios", "ensaios", inteiro], ["Horas", "horas", inteiro], ["Semanas", "semanas"]],
      eixos: ["número de fatores k", "semanas de bancada"],
      log: { y: true },
      serie: function (e) { return faixa(1, 8, 7).map(function (k) { return [k, w.PBInstr.fatorial(k, e.n, e.r, e.h, e.f, e.s).semanas]; }); },
      ponto: function (e, r) { return [e.k, r.semanas]; },
      marcas: function () { return [{ y: 16, texto: "um semestre" }]; }
    },
    matriz: {
      saidas: [["A, comercial", "a", inteiro], ["B, da casa", "b", inteiro], ["C, adaptada", "c", inteiro], ["Vence", "vence"]],
      eixos: ["peso da fidelidade", "placar contra a referência"],
      legenda: "Linha cheia: B, da casa. Tracejada: A, comercial. Pontilhada: C, adaptada.",
      series: function (e) {
        function f(x) { return faixa(0, 5, 5).map(function (p) { return [p, w.PBInstr.matriz(p, e.w2, e.w3, e.w4, e.w5)[x]]; }); }
        return [{ pts: f("a"), ativo: false }, { pts: f("c"), ativo: false, traco: "2 4" }, { pts: f("b"), ativo: true }];
      },
      ponto: function (e, r) { return [e.w1, r.b]; }
    },
    /* aula 04 */
    hertz_esfera: {
      saidas: [["Diâmetro da área (µm)", "diam_um"], ["Pressão no centro (GPa)", "p0"], ["Aproximação (µm)", "delta_um"]],
      eixos: ["carga (N)", "pressão no centro (GPa)"],
      serie: function (e) { return faixa(0, Math.max(20, 1.5 * e.F), 60).map(function (F) { return [F, F ? w.PBInstr.hertz_esfera(F, e.R, e.E_GPa, e.nu).p0 : 0]; }); },
      ponto: function (e, r) { return [e.F, r.p0]; }
    },
    archard: {
      saidas: [["Volume perdido (mm³)", "V"], ["Taxa específica (mm³/(N·m))", "taxa", dez]],
      eixos: ["distância (m)", "volume perdido (mm³)"],
      serie: function (e) { return [[0, 0], [1.6 * e.s, w.PBInstr.archard(e.K, e.F, 1.6 * e.s, e.H_GPa).V]]; },
      ponto: function (e, r) { return [e.s, r.V]; }
    },
    stickslip: {
      saidas: [["A força sobe (N/s)", "taxa"], ["Primeiro salto em (s)", "t1"], ["Alívio da mola (mm)", "salto_mm"]],
      eixos: ["tempo (s)", "força na mola (N)"],
      legenda: "Linha cheia: a força na mola, com os valores dos campos.",
      series: function (e) { return [{ pts: w.PBInstr.stickslip_curva(e.rigidez, e.arraste), ativo: true }]; },
      marcas: function () { return [{ y: 4, texto: "limite estático" }]; }
    },
    /* aula 05 */
    stribeck: {
      saidas: [["Número de Hersey", "He", dez], ["Atrito", "mu"], ["Regime", "regime"]],
      eixos: ["número de Hersey", "coeficiente de atrito"],
      log: { x: true },
      serie: function (e, r) { return faixa(Math.min(-8.5, Math.log(r.He) / Math.LN10), -5, 100).map(function (k) { var H = Math.pow(10, k); return [H, w.PBInstr.stribeck_mu(H)]; }); },
      ponto: function (e, r) { return [r.He, r.mu]; }
    },
    filme: {
      saidas: [["Filme mínimo (µm)", "h"], ["Rugosidade composta (µm)", "sigma"], ["Razão λ", "lam"], ["Situação", "estado"]],
      eixos: ["velocidade de arraste (m/s)", "espessura (µm)"],
      legenda: "Linha cheia: o filme de óleo. Tracejada: a rugosidade somada das duas faces, em que λ = 1.",
      series: function (e) {
        var fim = Math.max(3, 1.3 * e.vel);
        return [{ pts: faixa(0.05, fim, 60).map(function (v) { return [v, w.PBInstr.filme_h(e.vis, v)]; }), ativo: true },
                { pts: [[0.05, Math.SQRT2 * e.rug], [fim, Math.SQRT2 * e.rug]], ativo: false }];
      },
      ponto: function (e, r) { return [e.vel, r.h]; }
    },
    vida_l10: {
      saidas: [["L₁₀ (milhões de voltas)", "L10"], ["L₁₀ (h)", "horas", inteiro]],
      eixos: ["carga equivalente P (kN)", "vida L₁₀ (h)"],
      legenda: function (e) { return e.tipo >= 1.5 ? "Linha cheia: rolos. Tracejada: esferas, com a mesma carga." : "Linha cheia: esferas. Tracejada: rolos, com a mesma carga."; },
      log: { y: true },
      series: function (e) {
        function f(t) { return faixa(Math.max(0.5, e.P / 3), Math.max(e.C / 2, 1.4 * e.P), 60).map(function (P) { return [P, w.PBInstr.vida_l10(e.C, P, e.rpm, t).horas]; }); }
        return [{ pts: f(e.tipo >= 1.5 ? 1 : 2), ativo: false }, { pts: f(e.tipo), ativo: true }];
      },
      ponto: function (e, r) { return [e.P, r.horas]; }
    },
    /* aula 06 */
    percurso: {
      saidas: [["Velocidade (m/s)", "v"], ["Percurso (m)", "s"], ["Voltas", "voltas", inteiro], ["Taxa específica (mm³/(N·m))", "taxa", dez]],
      eixos: ["duração (min)", "percurso (m)"],
      serie: function (e, r) { return [[0, 0], [1.5 * e.minutos, 1.5 * r.s]]; },
      ponto: function (e, r) { return [e.minutos, r.s]; }
    },
    potencia: {
      saidas: [["Circula no laço (kW)", "circula"], ["O motor repõe (kW)", "repoe"], ["Eficiência do laço", "laco_pct", porcento]],
      eixos: ["torque de ensaio (N·m)", "potência (kW)"],
      legenda: "Linha cheia: a potência que o motor repõe. Tracejada: a que circula no laço.",
      series: function (e, r) {
        var f = 1.6 * e.T; return [{ pts: [[0, 0], [f, 1.6 * r.circula]], ativo: false }, { pts: [[0, 0], [f, 1.6 * r.repoe]], ativo: true }];
      },
      ponto: function (e, r) { return [e.T, r.repoe]; }
    },
    /* aula 07 */
    rigidez: {
      saidas: [["Rigidez do laço (N/µm)", "k"], ["Deflexão total (µm)", "delta"], ["Parte da junta", "junta_pct", porcento]],
      eixos: ["rigidez da junta (N/µm)", "deflexão total (µm)"],
      legenda: "Linha cheia: coluna e junta em série. Tracejada: só a coluna, com a junta rígida.",
      series: function (e) {
        var fim = Math.max(150, 1.5 * e.junta);
        return [{ pts: faixa(5, fim, 80).map(function (j) { return [j, w.PBInstr.rigidez(e.coluna, j, e.F).delta]; }), ativo: true }, { pts: [[5, e.F / e.coluna], [fim, e.F / e.coluna]], ativo: false }];
      },
      ponto: function (e, r) { return [e.junta, r.delta]; }
    },
    modos: {
      saidas: [["Pórtico, de lado (Hz)", "portico"], ["Viga em balanço (Hz)", "viga"], ["Rotação que o excita (rpm)", "portico", emRpm]],
      eixos: ["vão livre (cm)", "frequência natural (Hz)"],
      legenda: "Linha cheia: o pórtico com a massa no topo. Tracejada: a viga em balanço, sem massa.",
      series: function (e) {
        function f(k) { return faixa(25, Math.max(90, 1.2 * e.vao), 60).map(function (v) { return [v, w.PBInstr.modos(v, e.massa)[k]]; }); }
        return [{ pts: f("viga"), ativo: false }, { pts: f("portico"), ativo: true }];
      },
      ponto: function (e, r) { return [e.vao, r.portico]; }
    },
    transmissao: {
      saidas: [["Transmissibilidade", "T"], ["A base", "zona"]],
      eixos: ["razão de frequência f/fₙ", "movimento da base ÷ do piso"],
      log: { x: true, y: true },
      serie: function (e) { return faixa(-1, 1, 160).map(function (k) { var r = Math.pow(10, k); return [r, w.PBInstr.transmissao(e.zeta, r).T]; }); },
      ponto: function (e, r) { return [e.r, r.T]; },
      marcas: function () { return [{ y: 1, texto: "igual ao piso" }, { x: Math.SQRT2, texto: "√2" }]; }
    },
    abbe: {
      saidas: [["Erro de leitura (µm)", "erro"]],
      eixos: ["distância da régua à linha de medida (mm)", "erro (µm)"],
      serie: function (e) { var f = Math.max(60, 1.4 * e.h); return [[0, 0], [f, f * e.giro]]; },
      ponto: function (e, r) { return [e.h, r.erro]; }
    },
    /* aula 08 */
    rampa: {
      saidas: [["Aceleração (rad/s²)", "alfa"], ["Torque pedido (N·m)", "T"], ["Potência no fim (W)", "P"]],
      eixos: ["tempo de rampa (s)", "torque pedido (N·m)"],
      serie: function (e) { return faixa(Math.min(0.5, e.t / 2), Math.max(8, 1.5 * e.t), 80).map(function (t) { return [t, w.PBInstr.rampa(e.J, e.w, t, e.Tres).T]; }); },
      ponto: function (e, r) { return [e.t, r.T]; },
      marcas: function (e) { return [{ y: e.Tres, texto: "só a carga" }]; }
    },
    ciclo: {
      saidas: [["Torque eficaz (N·m)", "eficaz"], ["Torque de pico (N·m)", "pico"], ["Período (s)", "periodo"]],
      eixos: ["tempo (s)", "torque (N·m)"],
      legenda: "Linha cheia: o torque ao longo do ciclo. Tracejada: o torque eficaz.",
      series: function (e, r) {
        var a = e.t1, b = a + e.t2, c = r.periodo;
        return [{ pts: [[0, r.eficaz], [c, r.eficaz]], ativo: false }, { pts: [[0, e.pico], [a, e.pico], [a, e.patamar], [b, e.patamar], [b, 0], [c, 0]], ativo: true }];
      },
      marcas: function (e, r) { return [{ y: r.eficaz, texto: "eficaz" }]; }
    },
    degrau: {
      saidas: [["Pico (N)", "pico"], ["Sobressinal", "sobra_pct", porcento], ["Fica na faixa de ±2 % a partir de", "tempo", acomoda], ["Erro no fim (N)", "erro", centesimo]],
      eixos: ["tempo (s)", "força aplicada (N)"],
      serie: function (e) { return w.PBInstr.degrau_curva(e.kp, e.ki, e.kd); },
      marcas: function () { return [{ y: 10, texto: "força pedida" }]; }
    },
    freio: {
      saidas: [["Torque (N·m)", "T"], ["Potência no eixo (kW)", "P"]],
      eixos: ["rotação (rpm)", "potência (kW)"],
      serie: function (e, r) { var f = Math.max(1000, 1.5 * e.rpm); return [[0, 0], [f, w.PBInstr.freio(e.b, e.F, f).P]]; },
      ponto: function (e, r) { return [e.rpm, r.P]; }
    },
    /* aula 09 */
    ponte: {
      saidas: [["Saída (mV/V)", "mVV"], ["Saída (mV)", "mV"], ["Só pela temperatura (mV/V)", "zero"], ["Braços ativos", "bracos", inteiro]],
      eixos: ["deformação (µε)", "saída (mV/V)"],
      legenda: "Linha cheia: a ponte escolhida. Tracejadas: as outras duas.",
      series: function (e) {
        var f = Math.max(600, 1.3 * Math.abs(e.eps));
        function g(t) { return [[0, w.PBInstr.ponte(0, e.K, t, e.Vexc, e.temp).mVV], [f, w.PBInstr.ponte(f, e.K, t, e.Vexc, e.temp).mVV]]; }
        return [1, 2, 3].map(function (t) { return { pts: g(t), ativo: Math.round(e.tipo) === t }; });
      },
      ponto: function (e, r) { return [e.eps, r.mVV]; }
    },
    cruzada: {
      saidas: [["Momento (N·m)", "M"], ["Leitura que não existe (N)", "parasita"], ["Da força aplicada", "parasita_pct", porcento]],
      eixos: ["excentricidade (mm)", "leitura parasita (N)"],
      serie: function (e, r) { var f = Math.max(40, 1.4 * e.e); return [[0, 0], [f, e.F * f / 1000 * e.sc]]; },
      ponto: function (e, r) { return [e.e, r.parasita]; }
    },
    banda: {
      saidas: [["Amplitude que chega", "amp_pct", porcento], ["Amplitude perdida", "perda_pct", porcento], ["Situação", "estado"]],
      eixos: ["frequência do fenômeno (Hz)", "amplitude que chega (%)"],
      log: { x: true },
      serie: function (e) { return faixa(0, 4, 120).map(function (k) { var f = Math.pow(10, k); return [f, w.PBInstr.banda(f, e.fc).amp_pct]; }); },
      ponto: function (e, r) { return [e.f, r.amp_pct]; },
      marcas: function () { return [{ y: 90, texto: "exigência de 90 %" }]; }
    },
    piezo: {
      saidas: [["O canal indica (N)", "lida"], ["Já vazou", "perda_pct", porcento]],
      eixos: ["tempo depois da carga (s)", "força indicada (N)"],
      serie: function (e) { return faixa(0, Math.max(3 * e.tau, 1.3 * e.t), 80).map(function (t) { return [t, e.F * Math.exp(-t / e.tau)]; }); },
      ponto: function (e, r) { return [e.t, r.lida]; },
      marcas: function (e) { return [{ y: e.F, texto: "força aplicada" }]; }
    },
    /* aula 10 */
    aliasing: {
      saidas: [["Aparece no arquivo (Hz)", "aparente"], ["Limite de Nyquist (Hz)", "nyquist"], ["O arquivo é", "estado"]],
      eixos: ["frequência real (Hz)", "frequência no arquivo (Hz)"],
      serie: function (e) { return faixa(0, Math.max(3000, 1.5 * e.fs, 1.2 * e.f), 240).map(function (f) { return [f, w.PBInstr.aliasing(f, e.fs).aparente]; }); },
      ponto: function (e, r) { return [e.f, r.aparente]; },
      marcas: function (e, r) { return [{ x: r.nyquist, texto: "Nyquist" }]; }
    },
    conversor: {
      saidas: [["Passo (mV)", "passo_mV"], ["Ruído total (mV)", "total_mV"], ["Sinal sobre ruído (dB)", "snr"]],
      eixos: ["bits do conversor", "sinal sobre ruído (dB)"],
      legenda: "Linha cheia: com o ruído informado. Tracejada: o conversor sozinho, sem ruído analógico.",
      series: function (e) {
        function f(z) { return faixa(8, 24, 32).map(function (b) { return [b, w.PBInstr.conversor(b, e.faixa, z).snr]; }); }
        return [{ pts: f(0), ativo: false }, { pts: f(e.ruido), ativo: true }];
      },
      ponto: function (e, r) { return [e.bits, r.snr]; }
    },
    filtro: {
      saidas: [["Amplitude que passa", "amp_pct", porcento], ["Ganho (dB)", "dB"], ["Fase (graus)", "fase"], ["Atraso (ms)", "atraso_ms"]],
      eixos: ["frequência (Hz)", "amplitude que passa (%)"],
      log: { x: true },
      serie: function (e) { return faixa(0, 4, 120).map(function (k) { var f = Math.pow(10, k); return [f, w.PBInstr.filtro(f, e.fc).amp_pct]; }); },
      ponto: function (e, r) { return [e.f, r.amp_pct]; },
      marcas: function (e) { return [{ x: e.fc, texto: "corte" }]; }
    },
    /* aula 11 */
    orcamento: {
      saidas: [["Coeficiente μ", "mu"], ["Incerteza expandida U (k = 2)", "U"], ["Culpa do canal de atrito", "p1_pct", porcento]],
      eixos: ["incerteza da força de atrito u(Fₜ) (N)", "incerteza expandida de μ"],
      serie: function (e) { return faixa(0, Math.max(0.5, 2 * e.uFt), 60).map(function (u) { return [u, w.PBInstr.orcamento(e.Ft, e.Fn, u, e.uFn).U]; }); },
      ponto: function (e, r) { return [e.uFt, r.U]; },
      marcas: function (e) { return [{ y: 2 * e.Ft * e.uFn / (e.Fn * e.Fn), texto: "piso da força normal" }]; }
    },
    replicas: {
      saidas: [["Parcela que a réplica corta (N)", "uA"], ["Incerteza combinada (N)", "u"], ["Parte da variância que não cai", "comum_pct", porcento]],
      eixos: ["número de corridas", "incerteza padrão (N)"],
      legenda: "Linha cheia: a incerteza total. Tracejada: só a parte que a repetição reduz.",
      log: { x: true },
      series: function (e) {
        var ns = faixa(0, 2, 60).map(function (k) { return Math.pow(10, k); });
        return [{ pts: ns.map(function (n) { return [n, e.s / Math.sqrt(n)]; }), ativo: false }, { pts: ns.map(function (n) { return [n, w.PBInstr.replicas(e.s, e.uB, n).u]; }), ativo: true }];
      },
      ponto: function (e, r) { return [e.n, r.u]; },
      marcas: function (e) { return [{ y: e.uB, texto: "referência comum" }]; }
    },
    forca_padrao: {
      saidas: [["Força de referência (N)", "F"], ["Incerteza expandida (N)", "U"], ["Incerteza relativa", "U_pct", porcento]],
      eixos: ["força (N)", "incerteza expandida (N)"],
      serie: function (e) { return faixa(0, Math.max(10, 1.3 * e.massa), 60).map(function (m) { var r = w.PBInstr.forca_padrao(m, e.u0, e.rel); return [r.F, r.U]; }); },
      ponto: function (e, r) { return [r.F, r.U]; }
    },
    /* aula 12 */
    parada: {
      saidas: [["Tempo total (ms)", "T"], ["Distância de segurança (mm)", "S"], ["Parte da mecânica", "mec_pct", porcento]],
      eixos: ["tempo de parada mecânica (ms)", "distância de segurança (mm)"],
      serie: function (e) { return faixa(0, Math.max(400, 1.4 * e.mec), 20).map(function (m) { return [m, w.PBInstr.parada(e.det, e.log, m, e.K, e.C).S]; }); },
      ponto: function (e, r) { return [e.mec, r.S]; }
    },
    risco: {
      saidas: [["Nível de desempenho pedido", "PLr"], ["Degrau (1 a 5)", "indice", inteiro]],
      eixos: ["combinação de exposição e possibilidade de evitar", "nível pedido (1 = a, 5 = e)"],
      legenda: function (e) { return e.S >= 1.5 ? "Linha cheia: lesão grave. Tracejada: lesão leve." : "Linha cheia: lesão leve. Tracejada: lesão grave."; },
      series: function (e) {
        function f(s) { return [[1, w.PBInstr.risco(s, 1, 1).indice], [2, w.PBInstr.risco(s, 1, 2).indice], [3, w.PBInstr.risco(s, 2, 2).indice]]; }
        return [{ pts: f(1), ativo: e.S < 1.5 }, { pts: f(2), ativo: e.S >= 1.5 }];
      },
      ponto: function (e, r) { return [1 + (e.F >= 1.5 ? 1 : 0) + (e.P >= 1.5 ? 1 : 0), r.indice]; },
      lim: function () { return { x: [1, 3], y: [0, 5.4] }; }
    },
    energia: {
      saidas: [["Energia guardada (J)", "E"], ["Igual a 1 kg caindo de (m)", "altura"], ["Rotação (rpm)", "rpm"]],
      eixos: ["velocidade (rad/s)", "energia guardada (J)"],
      serie: function (e) { return faixa(0, Math.max(20, 1.4 * e.w), 60).map(function (x) { return [x, e.J * x * x / 2]; }); },
      ponto: function (e, r) { return [e.w, r.E]; }
    },
    /* aula 13 */
    lote: {
      saidas: [["Fazer (R$)", "fazer"], ["Comprar (R$)", "comprar"], ["Empate em (peças)", "igual", semEmpate], ["Mais barato", "melhor"]],
      eixos: ["quantidade de peças", "custo total (R$)"],
      legenda: "Linha cheia: fabricar. Tracejada: comprar.",
      series: function (e) {
        var f = Math.max(20, 1.4 * e.n);
        return [{ pts: [[0, 0], [f, e.preco * f]], ativo: false }, { pts: [[0, e.prep], [f, e.prep + e.fab * f]], ativo: true }];
      },
      ponto: function (e, r) { return [e.n, r.fazer]; }
    },
    caminho: {
      saidas: [["Prazo (dias)", "prazo", inteiro], ["Quem manda no prazo", "critico"], ["Folga do outro (dias)", "folga", inteiro]],
      eixos: ["prazo da compra (dias)", "prazo total (dias)"],
      serie: function (e) { var f = Math.max(16, 1.4 * e.compra, 1.4 * e.oficina); return [[0, e.desenho + e.oficina + e.integra], [e.oficina, e.desenho + e.oficina + e.integra], [f, e.desenho + f + e.integra]]; },
      ponto: function (e, r) { return [e.compra, r.prazo]; }
    },
    /* aula 14 */
    en: {
      saidas: [["Incerteza da diferença (mm)", "UD"], ["Erro normalizado Eₙ", "En"], ["Pelo critério", "estado"]],
      eixos: ["diferença A − B (mm)", "erro normalizado"],
      serie: function (e, r) { var f = Math.max(2 * r.UD, 1.3 * Math.abs(e.dif)); return [[-f, -f / r.UD], [f, f / r.UD]]; },
      ponto: function (e, r) { return [e.dif, r.En]; },
      marcas: function () { return [{ y: 1, texto: "limite" }, { y: -1, texto: "limite" }]; }
    },
    servico: {
      saidas: [["Próximo serviço em (h)", "proximo", inteiro], ["Faltam (h)", "falta", inteiro], ["A campanha", "estado"], ["Passa do intervalo (h)", "passa", inteiro]],
      eixos: ["horas de campanha", "horas que ainda cabem"],
      serie: function (e, r) { var f = Math.max(60, 1.3 * e.campanha, 1.2 * r.falta); return [[0, r.falta], [f, r.falta - f]]; },
      ponto: function (e, r) { return [e.campanha, r.falta - e.campanha]; },
      marcas: function () { return [{ y: 0, texto: "o serviço vence" }]; }
    }
  };
  function inteiro(v) { return (Math.round(v * 10) / 10).toLocaleString("pt-BR"); }
  function centesimo(v) { return (Math.round(v * 100) / 100 || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 }); }
  function dez(v) { if (!v) { return "0"; } var k = Math.floor(Math.log(Math.abs(v)) / Math.LN10 + 1e-9); return (v / Math.pow(10, k)).toFixed(2).replace(".", ",") + " × " + "10" + String(k).split("").map(function (c) { return SOBRE[c]; }).join(""); }
  function emRpm(v) { return fmt(60 * v); }
  function acomoda(v) { return v === null ? "não entra em 3 s" : fmt(v) + " s"; }
  function semEmpate(v) { return v === null ? "não empata" : fmt(v); }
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
    el("text", { x: (L + W - R) / 2, y: H - 6, "text-anchor": "middle", fill: "#aeb6c1", "font-size": 12 }, svg).textContent = eixos[0];
    el("text", { x: 14, y: (T + H - B) / 2, "text-anchor": "middle", fill: "#aeb6c1", "font-size": 12,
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
      el("path", { d: dd, fill: "none", stroke: s.ativo ? "#6fb3e8" : "#5f6b7a", "stroke-width": s.ativo ? 3 : 1.5,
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
    var id = raiz.getAttribute("data-instr"), d = DEF[id], I = w.PBInstr;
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
    raiz.pbInstr = {
      n: cenarios.length,
      ativo: function () { return ativo; },
      escolher: escolher,
      campo: function (k) { return entradas[k] || null; },
      definir: function (k, v) { if (entradas[k]) { entradas[k].value = String(v); calc(); } }
    };
  }

  var api = { montar: montar, fmt: fmt, grafico: grafico, DEF: DEF };
  w.PBWidget = api;
  if (typeof document !== "undefined") {
    [].forEach.call(document.querySelectorAll(".instrumento[data-instr]"), montar);
  }
})(typeof window !== "undefined" ? window : {});
