/* ============================================================
   UAI-FI, plano.js
   O PLANO DA SEMANA: escolher até três mudanças dentro de dois
   orçamentos, dinheiro e horas da equipe.

   O painel mostra SEMPRE o efeito visível de cada mudança e NUNCA o
   invisível: o segundo só aparece na sexta-feira (semana.js). Essa
   assimetria é o que carrega a lição, e por isso ela é regra de
   código, não de redação: nada de `invisivel` chega ao HTML daqui.
   ============================================================ */
(function (w, d) {
  "use strict";

  var sel = [], cfg = null, pag = null, cb = null;

  function moeda(v) {
    return "R$ " + String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }
  function acha(id) {
    for (var i = 0; i < cfg.mudancas.length; i++)
      if (cfg.mudancas[i].id === id) return cfg.mudancas[i];
    return null;
  }
  function gasto() {
    var g = { reais: 0, horas: 0 };
    sel.forEach(function (id) {
      var m = acha(id);
      if (!m) return;
      g.reais += (m.custo && m.custo.reais) || 0;
      g.horas += (m.custo && m.custo.horas) || 0;
    });
    return g;
  }
  function estourou() {
    var g = gasto();
    return { reais: g.reais > cfg.orcamento.reais, horas: g.horas > cfg.orcamento.horas };
  }
  function podeAprovar() {
    var e = estourou();
    return sel.length >= (cfg.min || 1) && !e.reais && !e.horas;
  }

  function barras() {
    var g = gasto();
    function barra(id, atual, teto, rot, fmt) {
      var pct = Math.min(100, teto ? (atual / teto) * 100 : 0);
      var ruim = atual > teto;
      return '<div class="orc"><span style="min-width:4.4em">' + rot + "</span>" +
        '<div class="bar" id="pl-bar-' + id + '"><i class="' + (ruim ? "estourou" : "") +
        '" style="width:' + pct.toFixed(1) + '%"></i></div>' +
        '<span id="pl-' + id + '" style="min-width:9.2em;text-align:right;color:' +
        (ruim ? "var(--verm)" : "var(--texto)") + '">' +
        fmt(atual) + " / " + fmt(teto) + "</span></div>";
    }
    return barra("reais", g.reais, cfg.orcamento.reais, "Verba", moeda) +
           barra("horas", g.horas, cfg.orcamento.horas, "Horas",
                 function (v) { return v + " h"; });
  }

  function cartao(m) {
    var on = sel.indexOf(m.id) >= 0;
    return '<button class="btn-j fantasma item mud' + (on ? " on" : "") + '" data-mud="' + m.id + '">' +
      '<b style="color:' + (on ? "var(--ouro2)" : "var(--ink)") + '">' +
      (on ? "☑ " : "☐ ") + w.JOGO.esc(m.nome) + "</b><br>" +
      '<span style="font-size:.94em;color:var(--texto)">' + w.JOGO.esc(m.visivel) + "</span><br>" +
      '<span class="muted" style="font-size:.9em">' +
      moeda((m.custo && m.custo.reais) || 0) + " · " + ((m.custo && m.custo.horas) || 0) + " h" +
      (m.aula ? " · 📘 Aula " + String(m.aula).padStart(2, "0") : "") + "</span></button>";
  }

  function render() {
    /* No maximo TRES cartoes por tela: as duas barras de orcamento e a linha
       de instrucao ja comem uns setenta pixels do topo, e com quatro cartoes o
       painel passava da altura do palco no desktop. */
    var alt = w.JOGO.ui.alturaUtil();
    var porPag = alt < 380 ? 2 : 3;
    var fatias = w.JOGO.ui.fatiar(cfg.mudancas.map(cartao), porPag);
    var topo = barras() +
      '<p class="muted" style="margin:4px 0 2px;font-size:.84em">' +
      "Escolha até " + (cfg.max || 3) + " mudanças. O cartão mostra o que se vê; " +
      "o resto da conta chega na sexta.</p>";
    var conf = {
      titulo: "🗂️ " + (cfg.titulo || "Plano da semana"),
      paginas: fatias.map(function (f) {
        return topo + f +
          '<p id="pl-aviso" class="muted" style="min-height:1.2em;margin-top:4px;font-size:.82em"></p>';
      }),
      rodape: '<button class="btn-j pag-seta" id="pl-ok"' + (podeAprovar() ? "" : " disabled") +
              ">Levar à aprovação ▶</button>",
      aoRender: function () {
        d.getElementById("menu").querySelectorAll("[data-mud]").forEach(function (b) {
          b.onclick = function () { alternar(b.getAttribute("data-mud")); };
        });
        var ok = d.getElementById("pl-ok");
        if (ok) ok.onclick = aprovar;
      }
    };
    if (pag) {
      /* re-render preservando a página em que o aluno estava: trocar de página
         no meio da escolha faria ele perder o cartão que acabou de ler */
      var i = pag.atual();
      pag.cfg.paginas = conf.paginas;
      pag.cfg.rodape = conf.rodape;
      pag.cfg.aoRender = conf.aoRender;
      pag.ir(Math.min(i, conf.paginas.length - 1));
    } else {
      pag = w.JOGO.ui.paginas(conf);
    }
  }

  function avisar(txt) {
    var a = d.getElementById("pl-aviso");
    if (!a) return;
    a.textContent = txt;
    a.style.color = "var(--verm)";
  }

  function alternar(id) {
    var i = sel.indexOf(id);
    if (i >= 0) {
      sel.splice(i, 1);
    } else {
      if (sel.length >= (cfg.max || 3)) {
        render();
        avisar("São no máximo " + (cfg.max || 3) + " mudanças por semana. Tire uma para pôr outra.");
        if (w.AudioJ) w.AudioJ.bleep("erro");
        return;
      }
      sel.push(id);
    }
    if (w.AudioJ) w.AudioJ.bleep("ok");
    render();
    var e = estourou();
    if (e.reais) avisar("A verba da semana não cobre esse plano.");
    else if (e.horas) avisar("A equipe não tem essas horas nesta semana.");
  }

  function aprovar() {
    if (!podeAprovar()) return;
    var escolhidas = sel.map(acha).filter(function (m) { return !!m; });
    w.JOGO.ui.fecharMenu();
    if (w.AudioJ) w.AudioJ.bleep("vitoria");
    pag = null;
    var f = cb; cb = null;
    if (f) f(escolhidas);
  }

  /* abrir(cfg, aoFechar) — aoFechar recebe o array das mudanças aprovadas */
  function abrir(configuracao, aoFechar) {
    cfg = configuracao;
    cb = aoFechar || null;
    sel = [];
    pag = null;
    render();
  }

  w.Plano = { abrir: abrir };
  /* gancho de teste, inofensivo e sempre ativo */
  w.__planoSel = function () { return sel.slice(); };
})(window, document);
