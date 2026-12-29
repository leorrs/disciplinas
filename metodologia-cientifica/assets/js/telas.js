/* ============================================================
   MCTelas — os componentes vivos do modelo de aula em telas (06/12/2026).
   Funciona nos dois modos: no deck do professor (embutido pelo gerar_desafio.py)
   e na aula do app (carregado por aulas/aulaNN.html). Depende de MCInstr
   (instrumentos.js) e de MCWidget (widgets.js) para os estados pintados.
   Uso: MCTelas.montar(raiz) monta todo [data-comp]; MCTelas.ativar(tela)
   avisa que a tela ficou visível (desenha os gráficos).
   ============================================================ */
(function (w, d) {
  "use strict";

  function parado() {
    return !!(w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  function num(v, casas) {
    return Number(v).toLocaleString("pt-BR", { minimumFractionDigits: casas || 0, maximumFractionDigits: casas || 0 });
  }
  /* resposta de exercício com pelo menos três algarismos: 0,786 não pode virar 0,8 */
  function tresAlgarismos(v) {
    var c = v ? Math.max(1, Math.min(6, 2 - Math.floor(Math.log(Math.abs(v)) / Math.LN10))) : 0;
    return Number(v).toLocaleString("pt-BR", { maximumFractionDigits: c });
  }
  function todos(raiz, sel) { return Array.prototype.slice.call(raiz.querySelectorAll(sel)); }
  /* setas e números dentro de um controle não podem virar a lâmina do deck nem trocar o trecho da narração */
  function segurarTeclas(campo) {
    campo.addEventListener("keydown", function (e) {
      e.stopPropagation();
      if (e.key === "Escape") { campo.blur(); }
    });
  }
  function semPropagar(raiz) {
    ["click", "touchstart", "touchend"].forEach(function (t) {
      raiz.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true });
    });
  }

  /* ---------- animação automática (pedido do professor em 07/12/2026) ----------
     O deslizante e o instrumento andam e se preenchem sozinhos quando a tela fica visível. O botão pausa e
     retoma; pegar o controle (tocar, arrastar, digitar, trocar o cenário) pausa. Com movimento reduzido, a
     animação não começa sozinha, mas o botão continua lá. */
  var IDA = 7000, PAUSA = 1300;
  function suave(k) { return k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k); }
  /* vai e vem: 0 → 1 → 0, com uma pausa em cada ponta; `volta()` avisa quando um ciclo inteiro fecha */
  function vaiVem() {
    var t = 0, total = 2 * (IDA + PAUSA);
    return {
      zerar: function () { t = 0; },
      avancar: function (dt) { var antes = t; t = (t + dt) % total; return t < antes; },
      u: function () {
        if (t < IDA) { return suave(t / IDA); }
        if (t < IDA + PAUSA) { return 1; }
        if (t < 2 * IDA + PAUSA) { return 1 - suave((t - IDA - PAUSA) / IDA); }
        return 0;
      }
    };
  }
  function visivel(c) {
    var t = c.closest(".tela, .slide");
    if (t && !(t.classList.contains("ativa") || t.classList.contains("active"))) { return false; }
    return c.getClientRects().length > 0;
  }
  /* liga um botão Pausar/Animar ao componente; `passo(dt)` anda a animação, `zerar()` volta ao começo */
  function animar(c, lugar, passo, zerar) {
    var b = d.createElement("button"), tocando = false, ult = null, quadro = 0;
    b.type = "button"; b.className = "auto";
    function rotular() {
      b.setAttribute("aria-pressed", String(tocando));
      b.textContent = tocando ? "⏸ Pausar animação" : "▶ Animar";
      b.title = tocando ? "Pausar: você mexe no controle" : "Animar: o controle anda sozinho";
    }
    function laco(t) {
      quadro = 0;
      if (!tocando || !visivel(c)) { ult = null; return; }
      if (ult !== null) { passo(Math.min(100, t - ult)); }
      ult = t;
      quadro = w.requestAnimationFrame(laco);
    }
    function tocar() { tocando = true; rotular(); if (!quadro) { ult = null; quadro = w.requestAnimationFrame(laco); } }
    function pausar() { tocando = false; rotular(); if (quadro) { w.cancelAnimationFrame(quadro); quadro = 0; } }
    b.addEventListener("click", function (e) { e.stopPropagation(); if (tocando) { pausar(); } else { tocar(); } });
    b.addEventListener("keydown", function (e) { e.stopPropagation(); });
    /* o aluno pegou o controle: a animação para e o controle é dele */
    function pegou(e) { if (e.target !== b && tocando) { pausar(); } }
    c.addEventListener("pointerdown", pegou, true);
    c.addEventListener("keydown", pegou, true);
    c.addEventListener("input", function (e) { if (e.isTrusted) { pegou(e); } }, true);
    lugar.insertBefore(b, lugar.firstChild);
    rotular();
    c.ieAuto = { tocar: tocar, pausar: pausar,
                 recomecar: function () { zerar(); if (parado()) { pausar(); } else { tocar(); } } };
    if (visivel(c)) { c.ieAuto.recomecar(); }
  }

  /* ---------- veredito dos estados pintados, por instrumento ---------- */
  var VEREDITO = {
    replicacao: function (r) { return { texto: num(r.sobrevive, r.sobrevive < 1 ? 2 : 1) + " % sobrevivem: a hipótese falsa " + r.estado, classe: r.sobrevive >= 20 ? "fora" : (r.sobrevive >= 5 ? "meio" : "dentro") }; },
    regressao: function (r) { return { texto: "queda de " + num(r.queda, 1) + " %, dos quais " + num(r.so_escolha, 1) + " vêm da escolha", classe: r.parte > 50 ? "fora" : (r.parte > 20 ? "meio" : "dentro") }; },
    cobertura: function (r) { return { texto: num(r.N, 0) + " artigos, " + r.estado, classe: r.estado.indexOf("quase nada") === 0 ? "fora" : (r.estado.indexOf("demais") === 0 ? "meio" : "dentro") }; },
    triagem: function (r) { return { texto: num(r.horas, 0) + " horas de leitura, " + num(r.ficam, 0) + " artigos ficam", classe: "" }; },
    fatorial: function (r) { return { texto: num(r.ensaios, 0) + " ensaios, " + num(r.horas, 0) + " horas de bancada", classe: "" }; },
    cabe: function (r) { return { texto: num(r.n, 0) + " por combinação: " + r.estado, classe: r.n < 2 ? "fora" : (r.n < 5 ? "meio" : "dentro") }; },
    pert: function (r) { return { texto: num(r.TE, 1) + " semanas esperadas, com desvio de " + num(r.sigma, 1), classe: "" }; },
    chance_prazo: function (r) { return { texto: num(r.chance, 0) + " % de chance de caber no prazo", classe: r.chance >= 90 ? "dentro" : (r.chance >= 60 ? "meio" : "fora") }; },
    caminho: function (r) { return { texto: num(r.prazo, 1) + " semanas; caminho crítico: " + r.critico, classe: "" }; },
    amostra: function (r) { return { texto: num(r.n, 0) + " unidades, no mínimo", classe: "" }; },
    comparacao: function (r) { return { texto: num(r.chance, 0) + " % de chance de a diferença aparecer", classe: r.chance >= 80 ? "dentro" : (r.chance >= 50 ? "meio" : "fora") }; },
    normal: function (r) { return { texto: "95 % entre " + num(r.baixo, 1) + " e " + num(r.alto, 1), classe: "" }; },
    ic: function (r) { return { texto: "de " + num(r.lo, 2) + " a " + num(r.hi, 2), classe: "" }; },
    phacking: function (r) { return { texto: num(r.pelo_menos_um, 0) + " % de chance de uma estrela por acaso", classe: r.pelo_menos_um > 20 ? "fora" : (r.pelo_menos_um > 5.01 ? "meio" : "dentro") }; },
    exclusao: function (r) { return { texto: "ganho de " + num(r.ganho_com, 0) + " % com ele e " + num(r.ganho_sem, 0) + " % sem ele: " + r.estado, classe: r.estado === "a decisão muda" ? "fora" : "dentro" }; },
    deteccao: function (r) { return { texto: num(r.detecta, 1) + " % de chance de alguém perceber", classe: r.detecta >= 80 ? "dentro" : (r.detecta >= 50 ? "meio" : "fora") }; },
    reident: function (r) { return { texto: "risco de " + num(r.risco, 0) + " %, " + num(r.expostos, 0) + " pessoas expostas", classe: r.risco > 50 ? "fora" : (r.risco > 20 ? "meio" : "dentro") }; },
    copias: function (r) { return { texto: "perde tudo uma vez em " + num(r.um_em, 0), classe: r.perda >= 1 ? "fora" : (r.perda >= 0.1 ? "meio" : "dentro") }; },
    extensao: function (r) { return { texto: r.disc < 0 ? "os pesos passam de 100 %" : num(r.disc_p, 1) + " páginas de discussão", classe: r.disc < 0 ? "fora" : (r.disc < 15 ? "meio" : "dentro") }; },
    flesch: function (r) { return { texto: "índice " + num(r.ilf, 0) + ", leitura " + r.classe, classe: r.ilf >= 50 ? "dentro" : (r.ilf >= 25 ? "meio" : "fora") }; },
    composto: function (r) { return { texto: num(r.risco, r.risco < 1 ? 2 : 1) + " % de chance de ter erro", classe: r.risco > 50 ? "fora" : (r.risco > 10 ? "meio" : "dentro") }; },
    amostragem: function (r) { return { texto: num(r.escapa, 0) + " % de chance de não ver nada errado", classe: r.escapa > 20 ? "fora" : (r.escapa > 0.01 ? "meio" : "dentro") }; },
    prazo: function (r) { return { texto: num(r.total, 0) + " semanas, ou " + num(r.meses, 1) + " meses", classe: "" }; },
    letra: function (r) { return { texto: num(r.poster, 0) + " pt no pôster, " + num(r.slide, 0) + " pt no slide", classe: "" }; },
    ensaio: function (r) { return { texto: num(r.resultado, 0) + " s de resultado, " + num(r.pedido, 0) + " s para o pedido", classe: "" }; },
    funil: function (r) { return { texto: num(r.aceitos, 0) + " aceitos de cada 100", classe: "" }; },
    caminhos: function (r) { return { texto: "publica em " + num(r.menor, 0) + " a " + num(r.maior, 0) + " dias", classe: "" }; }
  };

  /* ---------- cena em camadas ---------- */
  function montarCena(c) {
    var troca = c.querySelector('[data-camada="troca"]'), movel = c.querySelector('[data-camada="movel"]');
    var brilho = c.querySelector('[data-camada="brilho"]'), saida = c.querySelector("output.valor");
    var botoes = todos(c, "button[data-estado]"), rodar = c.querySelector("[data-rodar]");
    var maior = Math.max.apply(null, botoes.map(function (b) { return +b.getAttribute("data-valor"); })) || 1;
    var alvo = +botoes[0].getAttribute("data-valor"), quadro = 0;
    semPropagar(c);
    function pintar(v) {
      saida.textContent = num(Math.round(v));
      /* o halo é desenhado na ponta da trinca mais longa: só aparece no estado de maior valor (passada de 06/12) */
      if (brilho) { brilho.style.opacity = alvo === maior ? String(Math.max(0, Math.min(1, v / maior))) : "0"; }
    }
    function zerar() {
      if (quadro) { w.cancelAnimationFrame(quadro); quadro = 0; }
      if (movel) { movel.classList.remove("rodando", "rodou"); }
      pintar(0);
    }
    botoes.forEach(function (b) {
      b.addEventListener("click", function () {
        botoes.forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
        if (troca) { troca.src = b.getAttribute("data-src"); }
        alvo = +b.getAttribute("data-valor");
        zerar();
      });
    });
    rodar.addEventListener("click", function () {
      zerar();
      if (parado()) { if (movel) { movel.classList.add("rodou"); } pintar(alvo); return; }
      var t0 = null, dur = 2400;
      if (movel) { void movel.offsetWidth; movel.classList.add("rodando"); }
      function passo(t) {
        if (t0 === null) { t0 = t; }
        var k = Math.min(1, (t - t0) / dur);
        pintar(alvo * (1 - Math.pow(1 - k, 2)));
        if (k < 1) { quadro = w.requestAnimationFrame(passo); return; }
        quadro = 0; pintar(alvo);
        if (movel) { movel.classList.remove("rodando"); movel.classList.add("rodou"); }
      }
      quadro = w.requestAnimationFrame(passo);
    });
    zerar();
    /* animação automática: roda um estado, mostra o resultado, passa ao próximo */
    var tAuto = 0, iAuto = 0, CICLO = 2400 + 2200;
    function mostrar(i) { iAuto = i; botoes[i].click(); rodar.click(); }
    animar(c, c.querySelector(".cena-controles") || c,
           function (dt) { tAuto += dt; if (tAuto >= CICLO) { tAuto = 0; mostrar((iAuto + 1) % botoes.length); } },
           function () { tAuto = 0; mostrar(0); });
  }

  /* ---------- estados pintados: a foto, o gráfico e o veredito seguem o deslizante ---------- */
  function montarEstados(c) {
    var instr = c.getAttribute("data-instr"), param = c.getAttribute("data-param");
    var fixas = JSON.parse(c.getAttribute("data-entradas") || "{}");
    var imgs = todos(c, ".quadro img"), campo = c.querySelector("input[type=range]");
    var graf = c.querySelector(".graf"), leitura = c.querySelector(".leitura"), ver = c.querySelector(".veredito");
    var I = w.MCInstr, W = w.MCWidget, def = W && W.DEF[instr];
    if (!I || !def || !campo) { return; }
    var min = +campo.min, max = +campo.max, casas = (String(campo.step).split(".")[1] || "").length;
    semPropagar(c); segurarTeclas(campo);
    /* a linha do valor que o aluno arrasta pode ter outro nome que não o do instrumento (a, e não a_crit) */
    var marca = c.getAttribute("data-marca");
    function marcas(e, r) {
      return (def.marcas ? def.marcas(e, r) : []).map(function (m) {
        return marca && (m.y === e[param] || m.x === e[param]) ? { x: m.x, y: m.y, texto: marca } : m; });
    }
    function calc() {
      var v = +campo.value, e = {}, k, r;
      for (k in fixas) { if (fixas.hasOwnProperty(k)) { e[k] = +fixas[k]; } }
      e[param] = v;
      try { r = I.calcular(instr, e); } catch (err) { return; }
      /* posição entre os estados: 0 no primeiro, n-1 no último; as duas fotos vizinhas se cruzam */
      var pos = max > min ? (v - min) / (max - min) * (imgs.length - 1) : 0;
      imgs.forEach(function (im, i) { im.style.opacity = String(Math.max(0, 1 - Math.abs(pos - i))); });
      W.grafico(graf, def, seriesDe(def, e, r), def.ponto ? def.ponto(e, r) : null,
                marcas(e, r), def.eixos);
      leitura.textContent = num(v, casas);
      var vd = VEREDITO[instr] ? VEREDITO[instr](r) : { texto: "", classe: "" };
      ver.textContent = vd.texto; ver.className = "veredito " + vd.classe;
    }
    campo.addEventListener("input", calc);
    calc();
    var vv = vaiVem(), passoCampo = +campo.step || (max - min) / 100;
    function mover() {
      var v = min + Math.round(vv.u() * (max - min) / passoCampo) * passoCampo;
      v = Math.max(min, Math.min(max, +v.toFixed(casas)));
      if (String(v) !== campo.value) { campo.value = String(v); calc(); }
    }
    animar(c, c.querySelector(".estados-lado") || c, function (dt) { vv.avancar(dt); mover(); },
           function () { vv.zerar(); mover(); });
  }

  /* ---------- instrumento: o campo animado percorre a faixa; no fim de cada ida e volta, o próximo cenário ---------- */
  function montarAutoInstrumento(c) {
    var api = c.mcInstr;
    if (!api || c.ieAuto) { return; }
    var an = null;
    try { an = JSON.parse(c.getAttribute("data-anima") || "null"); } catch (e) { an = null; }
    var campo = an && api.campo(an.param), vv = vaiVem(), espera = 0;
    var vao = an ? Math.abs(an.ate - an.de) : 0, casas = vao >= 20 ? 0 : (vao >= 2 ? 1 : 2);
    function escrever() {
      var v = +(an.de + vv.u() * (an.ate - an.de)).toFixed(casas);
      if (String(v) !== campo.value) { api.definir(an.param, v); }
    }
    function passo(dt) {
      if (campo) {
        if (vv.avancar(dt) && api.n > 1) { api.escolher((api.ativo() + 1) % api.n); }
        escrever();
        return;
      }
      espera += dt;                      /* sem campo animado: só troca o cenário, com tempo para ler */
      if (espera > 3500 && api.n > 1) { espera = 0; api.escolher((api.ativo() + 1) % api.n); }
    }
    /* parado (movimento reduzido), a tela abre nos valores do cenário, e não na ponta da faixa animada */
    function zerar() { vv.zerar(); espera = 0; api.escolher(0); if (campo && !parado()) { escrever(); } }
    animar(c, c.querySelector(".inst-esq") || c, passo, zerar);
  }

  /* ---------- aula de fundamentos: o modelo do Blender em quadros e o gráfico que se desenha (07/12/2026) ---------- */
  function tres(i) { return ("00" + i).slice(-3); }
  function seriesDe(def, e, r) {
    return def.series ? def.series(e, r) : [{ pts: def.serie(e, r), ativo: true }];
  }
  function montarModelo(c) {
    var instr = c.getAttribute("data-instr"), param = c.getAttribute("data-param");
    var fixas = JSON.parse(c.getAttribute("data-entradas") || "{}"), N = +c.getAttribute("data-quadros");
    var pasta = c.getAttribute("data-pasta"), desenha = c.getAttribute("data-desenha") === "1";
    var reverso = c.getAttribute("data-reverso") === "1";
    var img = c.querySelector(".quadro-modelo"), campo = c.querySelector("input[type=range]");
    var graf = c.querySelector(".graf"), leitura = c.querySelector(".leitura"), ver = c.querySelector(".veredito");
    var I = w.MCInstr, W = w.MCWidget, def = W && W.DEF[instr];
    if (!I || !def || !campo || !img) { return; }
    var min = +campo.min, max = +campo.max, casas = (String(campo.step).split(".")[1] || "").length;
    var cache = [], atual = 0;
    semPropagar(c); segurarTeclas(campo);
    function precarregar() {
      if (cache.length) { return; }
      for (var i = 0; i < N; i++) { var im = new Image(); im.src = pasta + tres(i) + ".webp"; cache.push(im); }
    }
    /* o quadro só troca quando já carregou: até lá fica o anterior, sem piscar vazio */
    function mostrar(i) {
      atual = i;
      var im = cache[i], src = pasta + tres(i) + ".webp";
      if (!cache.length && visivel(c)) { precarregar(); im = cache[i]; }
      if (!im || (im.complete && im.naturalWidth)) { img.src = src; return; }
      im.addEventListener("load", function () { if (atual === i) { img.src = src; } }, { once: true });
    }
    function calc() {
      var v = +campo.value, e = {}, k, r;
      for (k in fixas) { if (fixas.hasOwnProperty(k)) { e[k] = +fixas[k]; } }
      e[param] = v;
      try { r = I.calcular(instr, e); } catch (err) { return; }
      var f = max > min ? (v - min) / (max - min) : 0, i = Math.round(f * (N - 1));
      mostrar(reverso ? N - 1 - i : i);
      var ponto = def.ponto ? def.ponto(e, r) : null, ss = seriesDe(def, e, r);
      if (desenha && ponto) {           /* a curva nasce até o ponto; a série inteira, oculta, segura a escala */
        var cheia = ss[0].pts;
        ss = [{ pts: cheia, oculto: true }, { pts: cheia.filter(function (p) { return p[0] <= ponto[0] * (1 + 1e-9); }), ativo: true }]
          .concat(ss.slice(1));
      }
      W.grafico(graf, def, ss, ponto, def.marcas ? def.marcas(e, r) : [], def.eixos);
      leitura.textContent = num(v, casas);
      var vd = VEREDITO[instr] ? VEREDITO[instr](r) : { texto: "", classe: "" };
      ver.textContent = vd.texto; ver.className = "veredito " + vd.classe;
    }
    campo.addEventListener("input", calc);
    /* os quadros só são pedidos quando a tela abre (ativar chama iePreparar): 540 de uma vez disputariam
       com a primeira tela e com o áudio num celular */
    c.iePreparar = precarregar;
    if (visivel(c)) { precarregar(); }
    calc();
    var vv = vaiVem(), passoCampo = +campo.step || (max - min) / 100;
    function mover() {      /* com `reverso` o quadro 000 está no fim da faixa: a animação parte de lá, e a curva cresce */
      var u = reverso ? 1 - vv.u() : vv.u();
      var v = min + Math.round(u * (max - min) / passoCampo) * passoCampo;
      v = Math.max(min, Math.min(max, +v.toFixed(casas)));
      if (String(v) !== campo.value) { campo.value = String(v); calc(); }
    }
    animar(c, c.querySelector(".modelo-lado") || c, function (dt) { vv.avancar(dt); mover(); },
           function () { vv.zerar(); mover(); });
  }

  /* ---------- variável em foco: tocar numa variável mostra o que ela faz no material e na estrutura ---------- */
  function montarFoco(c) {
    var instr = c.getAttribute("data-instr"), fixas = JSON.parse(c.getAttribute("data-entradas") || "{}");
    var efeitos = JSON.parse(c.getAttribute("data-efeitos") || "{}");
    var botoes = todos(c, ".var"), linhas = todos(c, ".variaveis > div[data-var]");
    var campo = c.querySelector("input[type=range]"), rot = c.querySelector(".foco-rotulo");
    var graf = c.querySelector(".graf"), leitura = c.querySelector(".leitura"), ver = c.querySelector(".veredito");
    var cards = { sobe: c.querySelector(".efeito.sobe"), desce: c.querySelector(".efeito.desce") };
    var I = w.MCInstr, W = w.MCWidget, def = W && W.DEF[instr];
    if (!I || !def || !campo) { return; }
    var ordem = [], vistos = {};
    botoes.forEach(function (b) {
      var s = b.getAttribute("data-var");
      if (efeitos[s] && !vistos[s]) { vistos[s] = true; ordem.push(s); }
    });
    if (!ordem.length) { return; }
    var e = {}, ativa = null, anterior = null;
    semPropagar(c); segurarTeclas(campo);
    function restaurar() { var k; e = {}; for (k in fixas) { if (fixas.hasOwnProperty(k)) { e[k] = +fixas[k]; } } }
    function calc() {
      var r;
      try { r = I.calcular(instr, e); } catch (err) { return; }
      W.grafico(graf, def, seriesDe(def, e, r), def.ponto ? def.ponto(e, r) : null, def.marcas ? def.marcas(e, r) : [], def.eixos);
      var vd = VEREDITO[instr] ? VEREDITO[instr](r) : { texto: "", classe: "" };
      ver.textContent = vd.texto; ver.className = "veredito " + vd.classe;
    }
    function sentido(lado) {
      ["sobe", "desce"].forEach(function (l) { cards[l].classList.toggle("agora", l === lado); });
    }
    function escolher(s) {
      ativa = s;
      var ef = efeitos[s], linha = linhas.filter(function (l) { return l.getAttribute("data-var") === s; })[0];
      botoes.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-var") === s)); });
      linhas.forEach(function (l) { l.classList.toggle("em-foco", l === linha); });
      campo.min = String(ef.de); campo.max = String(ef.ate);
      campo.step = "any";     /* sem passo: o valor inicial (10 numa faixa de 5 a 20) não vira 9,95 por encaixe */
      campo.value = String(e[ef.param]);
      anterior = +campo.value;
      rot.textContent = linha ? linha.querySelector("dt").textContent + ": " + linha.querySelector("dd").textContent : s;
      ["sobe", "desce"].forEach(function (l) {
        cards[l].querySelector(".ef-material").textContent = ef[l].material;
        cards[l].querySelector(".ef-estrutura").textContent = ef[l].estrutura;
      });
      sentido(null);
      leitura.textContent = num(+campo.value, 2).replace(/,?0+$/, "");
      calc();
    }
    function aplicar(v) {
      var ef = efeitos[ativa];
      e[ef.param] = v;
      if (anterior !== null && v !== anterior) { sentido(v > anterior ? "sobe" : "desce"); }
      anterior = v;
      leitura.textContent = num(v, 2).replace(/,?0+$/, "");
      calc();
    }
    campo.addEventListener("input", function () { aplicar(+campo.value); });
    botoes.forEach(function (b) {
      b.addEventListener("click", function () {
        var s = b.getAttribute("data-var");
        if (efeitos[s]) { restaurar(); escolher(s); k = Math.max(0, ordem.indexOf(s)); }   /* a animação retoma daqui */
      });
    });
    restaurar();
    escolher(ordem[0]);
    /* animação: cada variável vai e volta na sua faixa, depois a próxima */
    var vv = vaiVem(), k = 0;
    function mover() {
      var ef = efeitos[ativa], v = +(ef.de + vv.u() * (ef.ate - ef.de)).toPrecision(4);
      if (String(v) !== campo.value) { campo.value = String(v); aplicar(v); }
    }
    animar(c, c.querySelector(".foco-lado") || c,
           function (dt) {
             if (vv.avancar(dt)) { k = (k + 1) % ordem.length; restaurar(); escolher(ordem[k]); vv.zerar(); }
             mover();
           },
           function () { vv.zerar(); k = 0; restaurar(); escolher(ordem[0]); });
  }

  /* ---------- tente você ---------- */
  function montarTente(c) {
    var certo = parseFloat(c.getAttribute("data-resposta")), tol = parseFloat(c.getAttribute("data-tol")) || 0.03;
    var campo = c.querySelector("input"), ret = c.querySelector(".retorno");
    semPropagar(c); segurarTeclas(campo);
    function conferir() {
      var v = parseFloat(String(campo.value).replace(",", "."));
      if (!isFinite(v)) { ret.textContent = "Escreva um número."; ret.className = "retorno"; return; }
      var ok = Math.abs(v - certo) <= tol * Math.abs(certo);
      ret.textContent = ok ? "Certo: " + tresAlgarismos(certo) + "." : "Confira a conta: o resultado é " + tresAlgarismos(certo) + ".";
      ret.className = "retorno " + (ok ? "certo" : "confira");
      todos(c, ".passo").forEach(function (p) { p.classList.add("on"); });
    }
    c.querySelector(".conferir").addEventListener("click", conferir);
    campo.addEventListener("keydown", function (e) { if (e.key === "Enter") { conferir(); } });
  }

  /* ---------- decisão ---------- */
  function montarDecisao(c) {
    var escolhas = todos(c, ".escolha");
    semPropagar(c);
    escolhas.forEach(function (e) {
      var b = e.querySelector(".opcao");
      b.addEventListener("click", function () {
        escolhas.forEach(function (o) {
          var ativo = o === e;
          o.querySelector(".opcao").setAttribute("aria-pressed", String(ativo));
          o.querySelector(".retorno").hidden = !ativo;
        });
        c.classList.add("escolhida");
      });
    });
  }

  var MONTA = { cena: montarCena, estados: montarEstados, tente: montarTente, decisao: montarDecisao,
                modelo: montarModelo, foco: montarFoco };

  function montar(raiz) {
    todos(raiz || d, "[data-comp]").forEach(function (c) {
      var f = MONTA[c.getAttribute("data-comp")];
      if (!f || c.getAttribute("data-montado")) { return; }
      c.setAttribute("data-montado", "1");
      f(c);
    });
    todos(raiz || d, ".instrumento[data-instr]").forEach(montarAutoInstrumento);
  }

  /* a tela ficou visível: a curva se desenha de novo */
  function ativar(tela) {
    if (!tela) { return; }
    todos(tela, "[data-comp=estados], [data-comp=cena], [data-comp=modelo], [data-comp=foco], .instrumento[data-instr]").forEach(function (c) {
      if (c.iePreparar) { c.iePreparar(); }
      if (c.ieAuto) { c.ieAuto.recomecar(); }
    });
    todos(tela, '[data-comp="grafico"] svg').forEach(function (s) {
      s.classList.remove("desenhando");
      void s.getBoundingClientRect();
      s.classList.add("desenhando");
    });
  }

  w.MCTelas = { montar: montar, ativar: ativar, VEREDITO: VEREDITO };
  if (d.readyState === "loading") { d.addEventListener("DOMContentLoaded", function () { montar(d); }); }
  else { montar(d); }
})(window, document);
