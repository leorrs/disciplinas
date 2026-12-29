/* Instrumento ao vivo das aulas de abertura: o mesmo cálculo da página da aula do app (MCInstr, gêmeo de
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
    replicacao: {
      saidas: [["Chance de sobreviver a todas (%)", "sobrevive", centesimo], ["Chance de ser barrada (%)", "filtra", porcento], ["A hipótese falsa", "estado"]],
      eixos: ["estudos independentes", "chance de sobreviver (%)"],
      serie: function (e) { return inteiros(1, Math.max(8, e.n + 2)).map(function (n) { return [n, w.MCInstr.replicacao(e.p, n).sobrevive]; }); },
      ponto: function (e, r) { return [e.n, r.sobrevive]; }
    },
    regressao: {
      saidas: [["Segunda medição esperada", "segunda"], ["Queda total (%)", "queda", porcento], ["Só por ter escolhido os extremos (%)", "so_escolha", porcento], ["Parte da queda que é escolha (%)", "parte", inteiro]],
      eixos: ["quanto a diferença se repete, r", "queda na segunda medição (%)"],
      legenda: "Linha cheia: com o efeito informado. Tracejada: sem efeito nenhum, só a escolha dos extremos.",
      series: function (e) {
        function f(ef) { return faixa(0, 1, 40).map(function (r) { return [r, w.MCInstr.regressao(e.media, e.escolhidos, r, ef).queda]; }); }
        return [{ pts: f(0), ativo: false }, { pts: f(e.efeito), ativo: true }];
      },
      ponto: function (e, r) { return [e.r, r.queda]; }
    },
    /* aula 02 */
    cobertura: {
      saidas: [["Resultados esperados", "N", inteiro], ["Cada conceito deixa passar (%)", "ef", porcento], ["A busca devolve", "estado"]],
      eixos: ["conceitos ligados por AND", "artigos (escala log)"],
      log: { y: true },
      /* a curva para em 1 artigo: abaixo disso não há busca, e o eixo é logarítmico */
      serie: function (e) {
        var p = inteiros(1, Math.max(6, e.c)).map(function (c) { return [c, w.MCInstr.cobertura(e.B, c, e.f, e.s).N]; }), i = 0;
        while (i < p.length && p[i][1] >= 1) i++;
        if (i === p.length) return p;
        if (i === 0) return [[1, 1]];
        var a = p[i - 1], b = p[i];
        return p.slice(0, i).concat([[a[0] + Math.log(a[1]) / Math.log(a[1] / Math.max(b[1], 1e-9)), 1]]);
      },
      ponto: function (e, r) { return [e.c, Math.max(1, r.N)]; }
    },
    triagem: {
      saidas: [["Ler os resumos (h)", "resumos"], ["Artigos que ficam", "ficam", inteiro], ["Ler os que ficam (h)", "textos"], ["Total (h)", "horas"]],
      eixos: ["artigos que a busca devolve", "horas de leitura"],
      serie: function (e) { return [[0, 0], [1.4 * e.N, w.MCInstr.triagem(1.4 * e.N, e.seg, e.passa, e.minutos).horas]]; },
      ponto: function (e, r) { return [e.N, r.horas]; }
    },
    /* aula 03 */
    fatorial: {
      saidas: [["Combinações", "combinacoes", inteiro], ["Ensaios", "ensaios", inteiro], ["Horas de bancada", "horas", inteiro]],
      eixos: ["número de fatores k", "ensaios (escala log)"],
      log: { y: true },
      serie: function (e) { return inteiros(1, Math.max(8, e.k)).map(function (k) { return [k, w.MCInstr.fatorial(k, e.r, e.h).ensaios]; }); },
      ponto: function (e, r) { return [e.k, r.ensaios]; }
    },
    cabe: {
      saidas: [["Combinações", "celulas", inteiro], ["Corpos em cada uma", "n", inteiro], ["Sobram", "sobram", inteiro], ["Situação", "estado"]],
      eixos: ["níveis do segundo fator", "corpos em cada combinação"],
      serie: function (e) { return inteiros(1, Math.max(8, e.niveis)).map(function (n) { return [n, w.MCInstr.cabe(e.corpos, e.grupos, n).n]; }); },
      ponto: function (e, r) { return [e.niveis, r.n]; },
      marcas: function () { return [{ y: 2, texto: "abaixo de 2, sem dispersão" }]; }
    },
    /* aula 04 */
    pert: {
      saidas: [["Duração esperada (semanas)", "TE"], ["Desvio (semanas)", "sigma"]],
      eixos: ["estimativa pessimista P (semanas)", "duração esperada (semanas)"],
      serie: function (e) { var f = Math.max(12, 1.4 * e.P); return [[e.M, w.MCInstr.pert(e.O, e.M, e.M).TE], [f, w.MCInstr.pert(e.O, e.M, f).TE]]; },
      ponto: function (e, r) { return [e.P, r.TE]; },
      marcas: function (e) { return [{ y: e.M, texto: "a mais provável" }]; }
    },
    chance_prazo: {
      saidas: [["Chance de terminar no prazo (%)", "chance", inteiro], ["Folga (semanas)", "folga"], ["Prazo com 95% de chance (semanas)", "seguro"]],
      eixos: ["prazo (semanas)", "chance de terminar (%)"],
      serie: function (e) { return faixa(Math.max(0, e.soma - 4 * e.sigma), Math.max(e.soma + 4 * e.sigma, e.limite), 60).map(function (t) { return [t, w.MCInstr.chance_prazo(e.soma, e.sigma, t).chance]; }); },
      ponto: function (e, r) { return [e.limite, r.chance]; }
    },
    caminho: {
      saidas: [["Prazo (semanas)", "prazo"], ["Caminho crítico", "critico"], ["Folga do outro (semanas)", "folga"]],
      eixos: ["duração da etapa C (semanas)", "prazo total (semanas)"],
      serie: function (e) { var f = Math.max(8, 1.4 * e.B, 1.4 * e.C); return [[0, e.A + e.B + e.D], [e.B, e.A + e.B + e.D], [f, e.A + f + e.D]]; },
      ponto: function (e, r) { return [e.C, r.prazo]; }
    },
    /* aula 05 */
    amostra: {
      saidas: [["Amostra mínima", "n", inteiro], ["Conta antes de arredondar", "exato", centesimo], ["z do nível de confiança", "z", centesimo]],
      eixos: ["margem de erro E", "amostra mínima"],
      serie: function (e) { return faixa(Math.min(.1 * e.s, e.E), Math.max(e.s, e.E), 60).map(function (x) { return [x, w.MCInstr.amostra(e.conf, e.s, x).exato]; }); },
      ponto: function (e, r) { return [e.E, r.exato]; }
    },
    comparacao: {
      saidas: [["Chance de a diferença aparecer (%)", "chance", inteiro], ["Menor diferença com 80% de chance (%)", "minima"], ["Corpos por grupo para 80%", "n80", inteiro]],
      eixos: ["corpos por grupo", "chance de a diferença aparecer (%)"],
      serie: function (e) { return inteiros(2, Math.max(20, Math.ceil(1.4 * e.n))).map(function (n) { return [n, w.MCInstr.comparacao(e.dif, e.cv, n).chance]; }); },
      ponto: function (e, r) { return [e.n, r.chance]; },
      marcas: function () { return [{ y: 80, texto: "80%" }]; }
    },
    /* aula 06 */
    normal: {
      saidas: [["Faixa de 95 %: de", "baixo"], ["até", "alto"], ["Acima do corte (%)", "acima", porcento]],
      eixos: ["valor medido", "densidade"],
      serie: function (e) { return faixa(Math.min(e.mu - 4 * e.sigma, e.corte), Math.max(e.mu + 4 * e.sigma, e.corte), 90).map(function (x) { return [x, sino(x, e)]; }); },
      ponto: function (e) { return [e.corte, sino(e.corte, e)]; },
      marcas: function (e) { return [{ x: e.mu - 2 * e.sigma, texto: "μ − 2σ" }, { x: e.mu + 2 * e.sigma, texto: "μ + 2σ" }]; }
    },
    ic: {
      saidas: [["De", "lo", centesimo], ["até", "hi", centesimo], ["Margem", "margem", centesimo]],
      eixos: ["tamanho da amostra n", "média e intervalo"],
      legenda: "Linhas cheias: os limites do intervalo. Tracejada: a média.",
      series: function (e) {
        var ns = faixa(2, Math.max(60, 1.4 * e.n), 70);
        function f(k) { return ns.map(function (n) { return [n, w.MCInstr.ic(e.media, e.s, n, e.conf)[k]]; }); }
        return [{ pts: f("hi"), ativo: true }, { pts: f("lo"), ativo: true }, { pts: [[ns[0], e.media], [ns[ns.length - 1], e.media]], ativo: false }];
      },
      ponto: function (e, r) { return [e.n, r.hi]; }
    },
    phacking: {
      saidas: [["Chance de pelo menos uma estrela (%)", "pelo_menos_um", inteiro], ["Estrelas esperadas por acaso", "esperados"], ["Limiar por teste para manter α no total (%)", "limiar", centesimo]],
      eixos: ["testes feitos", "chance de falso positivo (%)"],
      serie: function (e) { return inteiros(1, Math.max(30, Math.ceil(1.3 * e.k))).map(function (k) { return [k, w.MCInstr.phacking(k, e.alfa).pelo_menos_um]; }); },
      ponto: function (e, r) { return [e.k, r.pelo_menos_um]; }
    },
    /* aula 07 */
    exclusao: {
      saidas: [["Ganho com o corpo na conta (%)", "ganho_com", porcento], ["Ganho sem ele (%)", "ganho_sem", porcento], ["Média sem ele", "media_sem", inteiro], ["Diante da meta", "estado"]],
      eixos: ["valor do corpo em dúvida (ciclos)", "ganho sem ele (%)"],
      serie: function (e) { var f = Math.max(1.6 * e.media, 1.1 * e.valor); return [[0, w.MCInstr.exclusao(e.media, e.n, 0, e.ref, e.meta).ganho_sem], [f, w.MCInstr.exclusao(e.media, e.n, f, e.ref, e.meta).ganho_sem]]; },
      ponto: function (e, r) { return [e.valor, r.ganho_sem]; },
      marcas: function (e) { return [{ y: e.meta, texto: "meta da hipótese" }]; }
    },
    deteccao: {
      saidas: [["Alguém percebe (%)", "detecta", porcento], ["Passa por todos (%)", "escapa", porcento]],
      eixos: ["verificadores independentes", "chance de alguém perceber (%)"],
      serie: function (e) { return inteiros(1, Math.max(16, Math.ceil(1.3 * e.n))).map(function (n) { return [n, w.MCInstr.deteccao(e.q, n).detecta]; }); },
      ponto: function (e, r) { return [e.n, r.detecta]; }
    },
    /* aula 08 */
    reident: {
      saidas: [["Risco de reconhecer uma pessoa (%)", "risco", porcento], ["Acertos esperados no pior caso", "expostos", inteiro], ["Situação", "estado"]],
      eixos: ["tamanho do menor grupo k", "risco no pior caso (%)"],
      serie: function (e) { return inteiros(1, Math.max(20, Math.ceil(1.3 * e.k))).map(function (k) { return [k, 100 / k]; }); },
      ponto: function (e, r) { return [e.k, r.risco]; }
    },
    copias: {
      saidas: [["Cópias que caem separadas", "independentes", inteiro], ["Chance de perder tudo (%)", "perda", fino], ["Uma vez em", "um_em", inteiro]],
      eixos: ["cópias", "chance de perder tudo (%)"],
      log: { y: true },
      serie: function (e) { return inteiros(e.juntas, Math.max(5, e.n)).map(function (n) { return [n, w.MCInstr.copias(e.p, n, e.juntas).perda]; }); },
      ponto: function (e, r) { return [e.n, r.perda]; }
    },
    /* aula 09 */
    extensao: {
      saidas: [["Introdução (páginas)", "intro_p"], ["Métodos (páginas)", "met_p"], ["Resultados (páginas)", "res_p"], ["Discussão (páginas)", "disc_p"], ["Os pesos", "estado"]],
      eixos: ["peso dos resultados (%)", "páginas de discussão"],
      serie: function (e) { var m = Math.max(0, 100 - e.intro - e.met); return [[0, e.total * m / 100], [m, 0], [Math.max(m, 60), 0]]; },
      ponto: function (e, r) { return [e.res, r.disc_p]; }
    },
    /* aula 10 */
    flesch: {
      saidas: [["Índice de legibilidade", "ilf", inteiro], ["Leitura", "classe"], ["Palavras por frase", "ppf"], ["Sílabas por palavra", "spp", centesimo]],
      eixos: ["palavras por frase", "índice de legibilidade"],
      serie: function (e, r) { return [[5, 248.835 - 1.015 * 5 - 84.6 * r.spp], [Math.max(45, 1.2 * r.ppf), 248.835 - 1.015 * Math.max(45, 1.2 * r.ppf) - 84.6 * r.spp]]; },
      ponto: function (e, r) { return [r.ppf, r.ilf]; },
      marcas: function () { return [{ y: 50, texto: "fácil a médio" }, { y: 25, texto: "difícil" }]; }
    },
    /* aula 11 */
    composto: {
      saidas: [["Chance de pelo menos um erro (%)", "risco", porcento], ["Erros esperados", "esperados"]],
      eixos: ["afirmações no texto", "chance de pelo menos um erro (%)"],
      serie: function (e) { return faixa(1, Math.max(60, 1.3 * e.n), 60).map(function (n) { return [n, w.MCInstr.composto(e.p, n).risco]; }); },
      ponto: function (e, r) { return [e.n, r.risco]; }
    },
    amostragem: {
      saidas: [["A conferência pega algum erro (%)", "pega", inteiro], ["Passa sem ver nenhum (%)", "escapa", inteiro], ["Erros que ficam, em média", "restam"]],
      eixos: ["referências conferidas", "chance de pegar algum erro (%)"],
      serie: function (e) { return inteiros(0, Math.round(e.N)).map(function (m) { return [m, w.MCInstr.amostragem(e.N, e.erros, m).pega]; }); },
      ponto: function (e, r) { return [e.conferidas, r.pega]; }
    },
    /* aula 12 */
    prazo: {
      saidas: [["Até publicar (semanas)", "total", inteiro], ["Nas rodadas de revisão (semanas)", "ciclo", inteiro], ["Em meses", "meses"]],
      eixos: ["rodadas de revisão", "semanas até publicar"],
      serie: function (e) { return inteiros(0, Math.max(5, e.R)).map(function (n) { return [n, w.MCInstr.prazo(e.sub, n, e.rev, e.resp, e.prod).total]; }); },
      ponto: function (e, r) { return [e.R, r.total]; }
    },
    /* aula 13 */
    letra: {
      saidas: [["No pôster impresso (pt)", "poster", inteiro], ["No arquivo do slide (pt)", "slide"], ["Altura da letra minúscula (mm)", "altura"]],
      eixos: ["distância de leitura (m)", "corpo da letra (pt)"],
      legenda: "Linha cheia: pôster. Tracejada: slide.",
      series: function (e) {
        var f = Math.max(6, 1.3 * e.dist), a = w.MCInstr.letra(f, e.larg);
        return [{ pts: [[0, 0], [f, a.slide]], ativo: false }, { pts: [[0, 0], [f, a.poster]], ativo: true }];
      },
      ponto: function (e, r) { return [e.dist, r.poster]; }
    },
    ensaio: {
      saidas: [["Problema (s)", "problema", inteiro], ["Método (s)", "metodo", inteiro], ["Resultado (s)", "resultado", inteiro], ["Pedido (s)", "pedido", inteiro]],
      eixos: ["duração do ensaio (min)", "segundos por bloco"],
      legenda: "Linha cheia: método e resultado, 30% do tempo cada. Tracejada: problema, 25%. Pontilhada: pedido, 15%.",
      series: function (e) {
        var f = Math.max(10, 1.2 * e.minutos);
        return [{ pts: [[0, 0], [f, 60 * f * .25]], ativo: false }, { pts: [[0, 0], [f, 60 * f * .15]], ativo: false, traco: "2 4" }, { pts: [[0, 0], [f, 60 * f * .30]], ativo: true }];
      },
      ponto: function (e, r) { return [e.minutos, r.resultado]; }
    },
    /* aula 14 */
    funil: {
      saidas: [["Chegam aos pares", "revisados", inteiro], ["Recusados no parecer", "rejeitados", inteiro], ["Param depois da resposta", "desistem", inteiro], ["Aceitos, de 100", "aceitos", inteiro]],
      eixos: ["rejeição na triagem (%)", "aceitos, de cada 100"],
      serie: function (e) { return faixa(0, 100, 20).map(function (t) { return [t, w.MCInstr.funil(t, e.rej, e.maior, e.ac_maior, e.ac_menor).aceitos]; }); },
      ponto: function (e, r) { return [e.tri, r.aceitos]; }
    },
    caminhos: {
      saidas: [["Recusa na triagem (dias)", "mesa", inteiro], ["Recusa no parecer (dias)", "parecer", inteiro], ["Publicação, revisão menor (dias)", "menor", inteiro], ["Publicação, revisão maior (dias)", "maior", inteiro]],
      eixos: ["dias de parecer externo", "dias até publicar"],
      legenda: "Linha cheia: com revisão maior. Tracejada: com revisão menor.",
      series: function (e) {
        var f = Math.max(60, 1.4 * e.pares);
        function g(k) { return [0, f].map(function (p) { return [p, w.MCInstr.caminhos(e.tri, p, e.d_maior, e.d_menor, e.dec, e.prod)[k]]; }); }
        return [{ pts: g("menor"), ativo: false }, { pts: g("maior"), ativo: true }];
      },
      ponto: function (e, r) { return [e.pares, r.maior]; }
    }
  };
  function inteiros(a, b) { var v = [], i; for (i = Math.round(a); i <= Math.round(b); i++) { v.push(i); } return v; }
  function sino(x, e) { var z = (x - e.mu) / e.sigma; return Math.exp(-z * z / 2) / (e.sigma * Math.sqrt(2 * Math.PI)); }
  function inteiro(v) { return Math.round(v).toLocaleString("pt-BR"); }
  function centesimo(v) { return (Math.round(v * 100) / 100 || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 }); }
  function fino(v) { return v >= 0.01 ? centesimo(v) : v.toLocaleString("pt-BR", { maximumSignificantDigits: 2 }); }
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
      el("path", { d: dd, fill: "none", stroke: s.ativo ? "#d4af37" : "#5f6b7a", "stroke-width": s.ativo ? 3 : 1.5,
                   "stroke-dasharray": s.ativo ? "" : (s.traco || "7 4") }, svg);
    });
    medidos.forEach(function (p) {
      el("circle", { "class": "medido", cx: X(p[0]).toFixed(1), cy: Y(p[1]).toFixed(1), r: 4, fill: "#e6bd63", "fill-opacity": 0.85, stroke: "#1a1a2e", "stroke-width": 1 }, svg);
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
    var id = raiz.getAttribute("data-instr"), d = DEF[id], I = w.MCInstr;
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
    raiz.mcInstr = {
      n: cenarios.length,
      ativo: function () { return ativo; },
      escolher: escolher,
      campo: function (k) { return entradas[k] || null; },
      definir: function (k, v) { if (entradas[k]) { entradas[k].value = String(v); calc(); } }
    };
  }

  var api = { montar: montar, fmt: fmt, grafico: grafico, DEF: DEF };
  w.MCWidget = api;
  if (typeof document !== "undefined") {
    [].forEach.call(document.querySelectorAll(".instrumento[data-instr]"), montar);
  }
})(typeof window !== "undefined" ? window : {});
