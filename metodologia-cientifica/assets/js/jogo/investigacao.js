/* ============================================================
   Chrono Método — investigacao.js
   Evidências + Caderno do Pesquisador, montagem do caso em NÍVEIS
   (os da aula de cada capítulo; o formato modo/mecanismo/causa do
   Chrono Falha continua aceito) e o motor da Cena da Decisão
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
        (e.aula ? " · Aula " + String(e.aula).padStart(2, "0") : "") + (w.Bancada ? w.Bancada.botao(id) : "") +
        /* "Releia": a evidência aponta a seção da aula de onde o conceito veio,
           como o quiz adaptativo faz. É o vínculo capítulo ↔ aula. */
        (e.sec && e.aula ? ' · <a href="aulas/aula' + String(e.aula).padStart(2, "0") + '.html#' +
          w.JOGO.esc(e.sec) + '" target="_blank" rel="noopener" style="color:#6fd3e8">↺ Releia' +
          (e.secTitulo ? ": " + w.JOGO.esc(e.secTitulo) : "") + "</a>" : "") + "</span></div>";
    }).filter(function (h) { return !!h; });
    if (!itens.length) {
      itens = ['<p class="muted">Nenhuma evidência ainda. Toque nos marcadores ▼ dourados dos cenários.</p>'];
    }
    var pag = w.JOGO.ui.caber({
      titulo: "📓 Caderno do Pesquisador",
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

  /* ---------- montagem do caso ----------
     Um NÍVEL por tela: cabe sem rolagem e força o aluno a percorrer os três
     na ordem. Os níveis são os da aula do capítulo (caso.niveis =
     [{chave, titulo, sub, opcoes[3], correta}]); sem `niveis`, vale o formato
     do Chrono Falha (modo → mecanismo → causa-raiz), então o mesmo módulo
     serve aos dois packs. */
  function normalizar(caso) {
    if (caso.niveis) {
      return caso.niveis.map(function (n) {
        return { chave: n.chave, titulo: n.titulo, sub: n.sub || "", opcoes: n.opcoes, correta: n.correta };
      });
    }
    var COLS = [["modo", "O MODO", "o que se observa"],
                ["mecanismo", "O MECANISMO", "a física por trás"],
                ["causa", "A CAUSA-RAIZ", "o porquê de fundo"]];
    return COLS.map(function (c) {
      return { chave: c[0], titulo: c[1], sub: c[2], opcoes: caso[c[0]], correta: caso.corretas[c[0]] };
    });
  }

  function tabuleiro(caso, aoResolver) {
    var NIV = normalizar(caso), sel = {}, pag = null;
    NIV.forEach(function (n) { sel[n.chave] = -1; });

    function corpo(k) {
      var n = NIV[k];
      var html = '<p style="color:var(--ouro2);font-weight:700;margin:0 0 2px">' + w.JOGO.esc(n.titulo) +
        (n.sub ? ' <span class="muted" style="font-weight:400;font-size:.85em">· ' + w.JOGO.esc(n.sub) + "</span>" : "") + "</p>";
      n.opcoes.forEach(function (op, i) {
        var on = sel[n.chave] === i;
        html += '<button class="btn-j fantasma item" data-tab="' + n.chave + '" data-i="' + i + '"' +
          (on ? ' style="border-color:var(--ouro);color:var(--ouro2)"' : "") + ">" +
          (on ? "◉ " : "○ ") + w.JOGO.esc(op) + "</button>";
      });
      html += '<p class="muted" id="tab-aviso" style="display:none;color:var(--verm);margin-top:6px;font-size:.85em"></p>';
      return html;
    }
    function paginas() { return NIV.map(function (_, k) { return corpo(k); }); }

    function fechar() {
      var aviso = d.getElementById("tab-aviso"), k;
      for (k = 0; k < NIV.length; k++) {
        if (sel[NIV[k].chave] < 0) {
          pag.ir(k);
          aviso = d.getElementById("tab-aviso");
          aviso.textContent = "Escolha uma opção neste nível antes de fechar o caso.";
          aviso.style.display = "";
          return;
        }
      }
      var ok = NIV.every(function (n) { return sel[n.chave] === n.correta; });
      if (!ok) {
        if (w.AudioJ) w.AudioJ.bleep("erro");
        /* Retorno POR NÍVEL: abre a primeira página errada, diz por que aquela
           opção não fecha e preserva o que já está certo. */
        for (k = 0; sel[NIV[k].chave] === NIV[k].correta; k++) { /* para no primeiro nível errado */ }
        var n = NIV[k], ret = caso.retornos && caso.retornos[n.chave] && caso.retornos[n.chave][sel[n.chave]];
        pag.ir(k);
        aviso = d.getElementById("tab-aviso");
        aviso.textContent = ret || caso.erro ||
          "O caso não fecha com as evidências do caderno. Reveja este nível à luz do que você coletou.";
        aviso.style.display = "";
        return;
      }
      if (w.AudioJ) w.AudioJ.bleep("vitoria");
      w.JOGO.ui.fecharMenu();
      aoResolver();
    }

    pag = w.JOGO.ui.paginas({
      titulo: "🧩 Montagem do caso",
      sub: caso.sub || "Monte o caso nível a nível, com as palavras da aula.",
      passos: true,
      paginas: paginas(),
      rodape: '<button class="btn-j pag-seta" id="tab-ok">Fechar o caso ▶</button>',
      aoRender: function () {
        d.getElementById("menu").querySelectorAll("[data-tab]").forEach(function (b) {
          b.onclick = function () {
            var i = pag.atual();
            sel[b.getAttribute("data-tab")] = +b.getAttribute("data-i");
            if (w.AudioJ) w.AudioJ.bleep("ok");
            pag.cfg.paginas = paginas();
            if (i < NIV.length - 1) pag.ir(i + 1); else pag.render();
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
      coletar({ id: "dv1", nome: "Evidência Alfa", conceito: "conceito A", aula: 1, sec: "sec-ciclo",
                secTitulo: "O ciclo da pesquisa", texto: "texto alfa" });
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
        sub: "Teste dos níveis.",
        niveis: [
          { chave: "pergunta", titulo: "A PERGUNTA", sub: "o que se quer saber",
            opcoes: ["Opção de pergunta errada", "Pergunta certa", "Outra errada"], correta: 1 },
          { chave: "hipotese", titulo: "A HIPÓTESE", sub: "a resposta arriscada",
            opcoes: ["Hipótese certa", "Errada", "Errada 2"], correta: 0 },
          { chave: "teste", titulo: "O TESTE", sub: "o que a derrubaria",
            opcoes: ["Errada", "Errada 2", "Teste certo"], correta: 2 }
        ]
      }, function () { w.__devLaudo = true; });
    };
  }
})(window, document);
