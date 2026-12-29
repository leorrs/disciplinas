/* ============================================================
   Chrono Bancada — investigacao.js
   Evidências + Caderno do Perito, tabuleiro do caso (modo →
   mecanismo → causa-raiz) e o motor da Cena da Decisão
   (objeções × evidências, convencimento × credibilidade).
   ============================================================ */
(function (w, d) {
  "use strict";

  /* ---------- evidências / caderno ---------- */
  function coletar(ev) {
    var s = w.JOGO.state;
    if (s.caderno.indexOf(ev.id) >= 0) return false;
    s.caderno.push(ev.id);
    s.evidencias[ev.id] = ev;
    w.JOGO.save();
    w.JOGO.ui.badgeCaderno();
    w.JOGO.ui.toast("🔎 Evidência: <b>" + w.JOGO.esc(ev.nome) + "</b>");
    if (w.AudioJ) w.AudioJ.bleep("coleta");
    return true;
  }
  function tem(id) { return w.JOGO.state.caderno.indexOf(id) >= 0; }
  function evidencia(id) { return w.JOGO.state.evidencias[id]; }

  /* O caderno acumula 6 evidências por capítulo: entram DUAS por tela. */
  function abrirCaderno(pagina) {
    var s = w.JOGO.state;
    var itens = s.caderno.map(function (id) {
      var e = s.evidencias[id];
      if (!e) return "";
      return '<div style="border:1px solid var(--borda);border-left:3px solid var(--ouro);' +
        'border-radius:8px;padding:8px 10px;margin:6px 0;line-height:1.45">' +
        "<b>" + w.JOGO.esc(e.nome) + "</b><br>" +
        '<span style="color:var(--texto);font-size:.92em">' + w.JOGO.esc(e.texto) + "</span><br>" +
        (e.registro ? '<span class="cad-reg">✍️ ' + w.JOGO.esc(e.registro) + "</span><br>" : "") +
        '<span class="muted" style="font-size:.82em">📘 ' + w.JOGO.esc(e.conceito) +
        (e.aula ? " · Aula " + String(e.aula).padStart(2, "0") : "") + (w.Bancada ? w.Bancada.botao(id) : "") + "</span></div>";
    }).filter(function (h) { return !!h; });
    if (!itens.length) {
      itens = ['<p class="muted">Nenhuma evidência ainda. Toque nos marcadores ▼ dourados dos cenários.</p>'];
    }
    var pag = w.JOGO.ui.caber({
      titulo: "📓 Caderno do Perito",
      sub: (s.avatar ? w.JOGO.esc(s.avatar.nome) + " · " : "") + "patente: <b class='dourado'>" +
           ((w.Campanha && w.Campanha.PATENTES) ? w.Campanha.PATENTES[s.patente] : "-") + "</b>" +
           (s.kit.length ? " · kit: " + s.kit.map(w.JOGO.esc).join(", ") : ""),
      rodape: (w.Bancada ? w.Bancada.botaoDuvidas() : "") + '<button class="btn-j pag-seta" id="cad-fechar">Fechar</button>',
      aoRender: function () {
        if (w.Bancada) w.Bancada.ligarBotoes(function () { abrirCaderno(pag.atual()); });
        d.getElementById("cad-fechar").onclick = function () { w.JOGO.ui.fecharMenu(); };
      }
    }, itens, w.JOGO.ui.alturaUtil() < 380 ? 1 : 2);
    if (pagina > 0) pag.ir(pagina);   // voltou de uma bancada refeita
  }

  /* ---------- tabuleiro do caso ----------
     Um NÍVEL por tela: cabe sem rolagem e ainda força o aluno a percorrer a
     tríade na ordem, que é o ponto da Aula 01.

     OS RÓTULOS SÃO DADO, a estrutura não (spec 6.6). As três chaves continuam
     `modo`, `mecanismo` e `causa` — mexer nelas obrigaria a reescrever o save,
     o `capitulo.js` e os catorze capítulos —, mas o que o aluno LÊ é a tríade
     desta disciplina: o que a bancada mede, onde ela mente, o que a valida.
     Um capítulo pode passar `rotulos` no próprio laudo e sobrescrever. */
  var ROTULOS_BANCADA = [
    ["modo", "O QUE ELA MEDE", "a grandeza que sai da bancada"],
    ["mecanismo", "ONDE ELA MENTE", "o erro que a bancada não enxerga"],
    ["causa", "O QUE A VALIDA", "a prova que torna o número confiável"]
  ];

  function tabuleiro(caso, aoResolver) {
    var sel = { modo: -1, mecanismo: -1, causa: -1 };
    var COLS = caso.rotulos || ROTULOS_BANCADA;
    var pag = null;

    function corpo(k) {
      var chave = COLS[k][0];
      var html = '<p style="color:var(--ouro2);font-weight:700;margin:0 0 2px">' + COLS[k][1] +
        ' <span class="muted" style="font-weight:400;font-size:.85em">· ' + COLS[k][2] + "</span></p>";
      caso[chave].forEach(function (op, i) {
        var on = sel[chave] === i;
        html += '<button class="btn-j fantasma item" data-tab="' + chave + '" data-i="' + i + '"' +
          (on ? ' style="border-color:var(--ouro);color:var(--ouro2)"' : "") + ">" +
          (on ? "◉ " : "○ ") + w.JOGO.esc(op) + "</button>";
      });
      html += '<p class="muted" id="tab-aviso" style="display:none;color:var(--verm);margin-top:6px;font-size:.85em"></p>';
      return html;
    }

    function fechar() {
      var aviso = d.getElementById("tab-aviso");
      if (sel.modo < 0 || sel.mecanismo < 0 || sel.causa < 0) {
        var falta = sel.modo < 0 ? 0 : (sel.mecanismo < 0 ? 1 : 2);
        pag.ir(falta);
        aviso = d.getElementById("tab-aviso");
        aviso.textContent = "Escolha uma opção neste nível antes de fechar o laudo.";
        aviso.style.display = "";
        return;
      }
      var ok = sel.modo === caso.corretas.modo &&
               sel.mecanismo === caso.corretas.mecanismo &&
               sel.causa === caso.corretas.causa;
      if (!ok) {
        if (w.AudioJ) w.AudioJ.bleep("erro");
        /* Retorno POR NÍVEL: abre a primeira página errada, diz por que aquela
           opção não fecha e preserva o que já está certo. */
        var k = 0;
        while (sel[COLS[k][0]] === caso.corretas[COLS[k][0]]) k++;
        var ch = COLS[k][0], ret = caso.retornos && caso.retornos[ch] && caso.retornos[ch][sel[ch]];
        pag.ir(k);
        aviso = d.getElementById("tab-aviso");
        aviso.textContent = ret || "Este nível ainda não fecha com o caderno. Aqui entra " + COLS[k][2] + ".";
        aviso.style.display = "";
        return;
      }
      if (w.AudioJ) w.AudioJ.bleep("vitoria");
      w.JOGO.ui.fecharMenu();
      aoResolver();
    }

    pag = w.JOGO.ui.paginas({
      titulo: "🧩 Laudo da bancada",
      sub: "Feche a tríade: o que a bancada mede, onde ela mente e o que a valida.",
      passos: true,
      paginas: [corpo(0), corpo(1), corpo(2)],
      rodape: '<button class="btn-j pag-seta" id="tab-ok">Fechar o laudo ▶</button>',
      aoRender: function () {
        d.getElementById("menu").querySelectorAll("[data-tab]").forEach(function (b) {
          b.onclick = function () {
            var i = pag.atual();
            sel[b.getAttribute("data-tab")] = +b.getAttribute("data-i");
            if (w.AudioJ) w.AudioJ.bleep("ok");
            pag.cfg.paginas = [corpo(0), corpo(1), corpo(2)];
            if (i < 2) pag.ir(i + 1); else pag.render();
          };
        });
        var fim = d.getElementById("tab-ok");
        fim.onclick = fechar;
        /* só aparece com todos os níveis respondidos: na primeira página ele convidava a encerrar cedo */
        fim.style.display = Object.keys(sel).every(function (n) { return sel[n] >= 0; }) ? "" : "none";
      }
    });
  }

  /* ---------- Cena da Decisão ---------- */
  var Decisao = {
    iniciar: function (cfg) {
      var barra = 0, cred = cfg.credibilidade || 3, idx = 0;
      var objecoes = cfg.objecoes;
      /* TRAVA DO INTERVALO DE REAÇÃO.
         Uma resposta certa deixa a reação 1,4 s na tela antes de redesenhar, e
         nesse intervalo os botões continuavam clicáveis. Um segundo toque ali
         entrava de novo em responder(): com a barra já cheia, agendava
         aoVencer() DUAS vezes e o aluno via o epílogo duplicado; com a última
         objeção já esgotada, `objecoes[idx]` era undefined e a leitura de
         `.respostas` derrubava a cena com TypeError, sem saída. Enquanto
         `travado` estiver ligado, os botões ficam desabilitados e responder()
         devolve na porta. `fechou` garante que o desfecho (vitória ou derrota)
         só dispara uma vez, aconteça o que acontecer. */
      var travado = false, fechou = false;
      /* A objeção e o placar ficam fixos no topo; o caderno, que cresce a cada
         capítulo, entra de 4 em 4 evidências para a tela nunca rolar. */
      var pag = null;
      function cabeca(o) {
        return '<div style="display:flex;gap:10px;align-items:center;margin-bottom:6px">' +
          (cfg.decisor.retrato ? '<img src="' + cfg.decisor.retrato + '" style="width:clamp(44px,9vmin,64px);' +
            'image-rendering:pixelated;border:2px solid var(--borda);border-radius:8px">' : "") +
          '<div><b class="dourado">' + w.JOGO.esc(cfg.decisor.nome) + "</b><br>" +
          '<span class="muted" style="font-size:.85em">' + w.JOGO.esc(cfg.decisor.cargo || "") + "</span></div></div>" +
          '<div style="background:var(--card2);border:1px solid var(--borda);border-radius:8px;' +
          'padding:9px 11px;margin-bottom:8px;line-height:1.45">“' + w.JOGO.esc(o.texto) + "”</div>" +
          '<div style="display:flex;gap:10px;align-items:center;margin-bottom:6px">' +
          '<span class="muted" style="font-size:.85em">Convencimento</span>' +
          '<div style="flex:1;height:12px;background:var(--card2);border:1px solid var(--borda);border-radius:7px;overflow:hidden">' +
          '<div id="dc-barra" style="height:100%;width:' + Math.min(100, barra) +
          '%;background:linear-gradient(90deg,var(--ouro),var(--ouro2));transition:width .4s"></div></div>' +
          '<span id="dc-cred" style="color:var(--verm)">' + "❤".repeat(Math.max(0, cred)) + "</span></div>";
      }
      function travar() {
        travado = true;
        var raiz = d.getElementById("menu");
        if (!raiz) return;
        raiz.querySelectorAll("[data-dc]").forEach(function (b) { b.disabled = true; });
      }
      function tela() {
        travado = false;
        var o = objecoes[idx], s = w.JOGO.state;
        if (!o) { perdeu(); return; }
        /* Só as evidências DESTA época entram na mesa: o caderno acumula a
           campanha inteira e sem esse filtro o aluno caçaria a resposta entre
           setenta e tantas fichas no capítulo 13. */
        var lista = cfg.evidencias && cfg.evidencias.length
          ? s.caderno.filter(function (id) { return cfg.evidencias.indexOf(id) >= 0; })
          : s.caderno;
        var itens = lista.map(function (id) {
          var e = s.evidencias[id];
          return e ? '<button class="btn-j fantasma item" data-dc="' + id + '">🔎 ' +
                     w.JOGO.esc(e.nome) + "</button>" : "";
        }).filter(function (h) { return !!h; });
        // nome de evidência quebra em duas linhas: cabem poucas por tela
        var alt = w.JOGO.ui.alturaUtil();
        var fatias = w.JOGO.ui.fatiar(itens, alt < 340 ? 2 : (alt < 460 ? 3 : 4));
        pag = w.JOGO.ui.paginas({
          titulo: null,
          paginas: fatias.map(function (f) {
            return cabeca(o) +
              '<p class="muted" style="margin:0 0 4px;font-size:.85em">Responda com a evidência certa do seu caderno:</p>' +
              f + '<p id="dc-reacao" class="muted" style="margin-top:6px;min-height:1.3em"></p>';
          }),
          aoRender: function () {
            /* virar de página redesenha os botões: a trava tem que sobreviver
               ao redesenho, senão bastava paginar para clicar duas vezes */
            d.getElementById("menu").querySelectorAll("[data-dc]").forEach(function (b) {
              b.disabled = travado;
              b.onclick = function () { responder(b.getAttribute("data-dc")); };
            });
          }
        });
      }
      function responder(evId) {
        if (travado || fechou) return;
        var o = objecoes[idx];
        if (!o) return;                 // objeções esgotadas: não há o que responder
        var resp = null, ri = -1;
        for (var i = 0; i < o.respostas.length; i++)
          if (o.respostas[i].evid === evId || (o.respostas[i].evids || []).indexOf(evId) >= 0) {
            resp = o.respostas[i]; ri = i;
          }
        var reac = d.getElementById("dc-reacao");
        if (resp) {
          barra += resp.ganho;
          o.respostas.splice(ri, 1);      // evidência certa é consumida
          if (!o.respostas.length) idx++; // objeção só avança quando esgotada
          if (w.AudioJ) w.AudioJ.bleep("ok");
          reac.innerHTML = "✅ " + w.JOGO.esc(resp.reacao);
          reac.style.color = "var(--verde)";
          travar();
          setTimeout(function () {
            if (barra >= (cfg.alvo || 100)) {
              if (fechou) return;
              fechou = true;
              w.JOGO.ui.fecharMenu();
              if (w.AudioJ) w.AudioJ.bleep("vitoria");
              cfg.aoVencer();
            } else if (idx >= objecoes.length) {
              perdeu();                    // objeções acabaram sem convencer
            } else tela();
          }, 1400);
        } else {
          cred--;
          if (w.AudioJ) w.AudioJ.bleep("erro");
          reac.innerHTML = "❌ " + w.JOGO.esc(o.errado ||
            "Isso não responde à objeção. A sua credibilidade caiu.");
          reac.style.color = "var(--verm)";
          var ce = d.getElementById("dc-cred");
          if (ce) ce.textContent = "❤".repeat(Math.max(0, cred));
          if (cred <= 0) { travar(); setTimeout(perdeu, 1200); }
        }
      }
      function perdeu() {
        if (fechou) return;
        fechou = true;
        w.JOGO.ui.fecharMenu();
        if (w.AudioJ) w.AudioJ.bleep("derrota");
        cfg.aoPerder();
      }
      tela();
    }
  };

  /* Bancada dos capítulos escritos à mão (cap. 1 e 3), que não passam pelo capitulo.js:
     o aluno analisa, e só então a evidência entra no caderno, com o que ele registrou. */
  var avulsas = {};
  function registrarBancadas(cap, lista) {
    Object.keys(lista).forEach(function (k) {
      avulsas[cap + "_" + k] = lista[k];
      if (w.Bancada && lista[k].ev) w.Bancada.registrar(lista[k].ev, cap + "_" + k, lista[k]);
    });
  }
  function analisar(id, cfg, ev, aoColetar) {
    if (tem(ev.id)) return;
    function guardar(registro) {
      var nova = JSON.parse(JSON.stringify(ev));
      if (registro) nova.registro = registro;
      if (coletar(nova) && aoColetar) aoColetar();
    }
    if (w.Bancada) w.Bancada.abrir(id, cfg, guardar); else guardar();
  }
  w.Investigacao = {
    analisar: analisar, registrarBancadas: registrarBancadas, bancadasAvulsas: avulsas, coletar: coletar, tem: tem, evidencia: evidencia,
                     abrirCaderno: abrirCaderno, tabuleiro: tabuleiro };
  w.Decisao = Decisao;

  /* ---------- dev (?dev=1) ---------- */
  if (/[?&]dev=1/.test(w.location.search)) {
    w.__devDecisao = function () {
      w.__devResultado = null;
      coletar({ id: "dv1", nome: "Evidência Alfa", conceito: "conceito A", aula: 1, texto: "texto alfa" });
      coletar({ id: "dv2", nome: "Evidência Beta", conceito: "conceito B", aula: 1, texto: "texto beta" });
      Decisao.iniciar({
        decisor: { nome: "Decisor de Teste", cargo: "gerência" },
        alvo: 100, credibilidade: 3,
        objecoes: [
          { id: "o1", texto: "Primeira objeção?", errado: "Não.",
            respostas: [{ evid: "dv1", ganho: 50, reacao: "Alfa convence." }] },
          { id: "o2", texto: "Segunda objeção?", errado: "Também não.",
            respostas: [{ evid: "dv2", ganho: 50, reacao: "Beta convence." }] }
        ],
        aoVencer: function () { w.__devResultado = "venceu"; },
        aoPerder: function () { w.__devResultado = "perdeu"; }
      });
    };
    w.__devTabuleiro = function () {
      w.__devLaudo = false;
      tabuleiro({
        modo: ["Opção de modo errada", "Modo certo", "Outra errada"],
        mecanismo: ["Mecanismo certo", "Errado", "Errado 2"],
        causa: ["Errada", "Errada 2", "Causa certa"],
        corretas: { modo: 1, mecanismo: 0, causa: 2 }
      }, function () { w.__devLaudo = true; });
    };
  }
})(window, document);
