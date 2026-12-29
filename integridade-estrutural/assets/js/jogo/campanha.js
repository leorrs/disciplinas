/* ============================================================
   Chrono Prognóstico — campanha.js
   Registro de capítulos, trava-espelho (Aula N concluída no app
   libera o capítulo N), patentes, hub do LabFalhas (cena de mapa),
   painel de missões e o epílogo duplo (linha alternativa × o que
   aconteceu de verdade). Também exporta cenaMapa(), o construtor
   genérico de cena jogável usado pelo hub e pelos capítulos.
   ============================================================ */
(function (w, d) {
  "use strict";

  var PATENTES = ["Estagiário", "Inspetor", "Engenheiro de Inspeção",
                  "Engenheiro de Integridade", "Responsável Técnico"];
  var CAPITULOS = [];

  function registrar(cap) { CAPITULOS.push(cap); }
  function capitulo(id) {
    for (var i = 0; i < CAPITULOS.length; i++) if (CAPITULOS[i].id === id) return CAPITULOS[i];
    return null;
  }

  /* ---------- requisitos de uma missão ----------
     O jogo faz parte da disciplina: a aula N+1 do app só abre com o capítulo N
     concluído (aluno.js e o hub leem `concluidos` deste save). Do lado do jogo,
     nenhuma missão abre sem a teoria feita: exige a AULA concluída no app
     (narração até o fim + autoteste 100%, o mesmo gate do pack). O banco de
     questões deixou de travar o capítulo (roteiro geral de 06/12/2026): ele
     segue como treino e como base da lista. Quem não cumpriu é mandado para a
     sala de aula, onde o professor manda consultar o aplicativo. */
  function progressoAula(n) {
    try {
      return !!(JSON.parse(localStorage.getItem("ie_progresso_v1")) || {})[n];
    } catch (e) { return false; }
  }

  /* devolve {ok, faltas:[{tipo, texto, link}]} */
  function requisitos(n) {
    if (!n) return { ok: true, faltas: [] };          // prólogo: sempre livre
    if (w.GP_DEV_UNLOCK) return { ok: true, faltas: [] };
    var nn = String(n).padStart(2, "0"), faltas = [];
    if (!progressoAula(n)) {
      faltas.push({ tipo: "aula",
        texto: "assistir à <b>Aula " + nn + "</b> no aplicativo: ouvir a narração até o fim e gabaritar o autoteste",
        link: "aulas/aula" + nn + ".html" });
    }
    return { ok: faltas.length === 0, faltas: faltas };
  }

  function aulaConcluida(n) { return requisitos(n).ok; }

  /* capítulos liberados e ainda não concluídos */
  function missoesDisponiveis() {
    var s = w.JOGO.state;
    return CAPITULOS.filter(function (c) {
      return s.concluidos.indexOf(c.id) < 0 && requisitos(c.aula).ok;
    });
  }
  /* a campanha inteira fechada: dispara o relatório final */
  function tudoConcluido() {
    var s = w.JOGO.state;
    return CAPITULOS.length > 0 && CAPITULOS.every(function (c) {
      return s.concluidos.indexOf(c.id) >= 0;
    });
  }

  /* volta da época: relatório final se acabou, senão a sala de aula.
     Os capítulos chamam isto no fim do epílogo, para não repetir a regra. */
  function voltarDaEpoca(ano) {
    var destino = tudoConcluido() ? "final" : "sala";
    // capítulo sem viagem (o caso do eixo, no presente) volta direto
    if (!w.Viagem || !ano || ano === 2026) { w.JOGO.trocarCena(destino); return; }
    w.Viagem.iniciar({ de: ano, ano: 2026, lugar: "LEAP · UFU",
                       detalhe: destino === "final" ? "missão cumprida" : "de volta à sala de aula",
                       destino: destino });
  }

  /* próximo capítulo travado (o alvo de estudo do aluno) */
  function proximaTravada() {
    var s = w.JOGO.state;
    for (var i = 0; i < CAPITULOS.length; i++) {
      var c = CAPITULOS[i];
      if (s.concluidos.indexOf(c.id) < 0 && !requisitos(c.aula).ok) return c;
    }
    return null;
  }

  function concluirCapitulo(id) {
    var s = w.JOGO.state;
    if (s.concluidos.indexOf(id) < 0) {
      s.concluidos.push(id);
      if (s.patente < PATENTES.length - 1) s.patente++;
      w.JOGO.save();
      w.JOGO.ui.toast("🎖️ Nova patente: <b>" + PATENTES[s.patente] + "</b>");
    }
  }

  /* ---------- ORIENTAÇÃO ----------
     Devolve o `objetivo(m)` que a cena de mapa consome: marca cada alvo por
     FUNÇÃO (evidência, pessoa, porta, já feito) e escreve a linha de "o que
     fazer agora". Mora aqui, e não no capitulo.js, porque no pack irmão os
     capítulos do piloto eram escritos à mão e precisavam exatamente da mesma
     orientação: sem ela, um capítulo mostra vários triângulos iguais, pessoas
     sem marcador nenhum (e uma delas guardando a última evidência) e nenhuma
     pista de que a saída é a outra sala.

     cfg = {
       total,                 evidências do capítulo
       feitas(),              quantas já estão no caderno
       temEv(id),             o alvo `id` já foi coletado?
       daEv(id),              o alvo `id` guarda evidência?
       porta(id),             o alvo `id` leva a outra cena?
       decisor,               id de quem fecha o caso
       nomeDecisor,
       laudoPronto()
     } */
  function orientacao(cfg) {
    return function (m) {
      var esc = w.JOGO.esc, i, alvo, porta = null, sobra = 0, dec = null;
      var listas = [m.pontos, m.npcs];
      for (var L = 0; L < 2; L++) {
        for (i = 0; i < listas[L].length; i++) {
          alvo = listas[L][i];
          if (alvo.oculto) continue;
          if (cfg.porta && cfg.porta(alvo.id)) { alvo.tipo = "porta"; if (!porta) porta = alvo; continue; }
          if (alvo.id === cfg.decisor) { alvo.tipo = "pessoa"; dec = alvo; continue; }
          if (cfg.daEv && cfg.daEv(alvo.id)) {
            var feito = cfg.temEv(alvo.id);
            /* ponto usa `coletado` (o mapa.js já lia isso); NPC usa `feito` */
            if (L === 0) { alvo.tipo = "achado"; alvo.coletado = feito; }
            else { alvo.tipo = "pessoa"; alvo.feito = feito; }
            if (!feito) sobra++;
          } else if (L === 0 && !alvo.tipo) alvo.tipo = "achado";
        }
      }
      var n = cfg.feitas(), tot = cfg.total;
      var quem = esc(cfg.nomeDecisor || "quem decide");
      var placar = "<b>" + n + " de " + tot + "</b>";

      if (n < tot) {
        if (sobra) {
          return { linha: "🔎 Reúna as evidências: " + placar +
                          ". Examine os ▼ dourados e fale com quem tem 💬." };
        }
        if (porta) {
          return { linha: "🔎 Evidências: " + placar +
                          ". Aqui não sobrou nada: siga pela <i>passagem ◆</i>.",
                   alvo: porta.id };
        }
        return { linha: "🔎 Reúna as evidências: " + placar + "." };
      }
      if (cfg.laudoPronto && !cfg.laudoPronto()) {
        if (dec) {
          return { linha: "📋 Caso completo (" + placar + "). Leve o laudo a <b>" +
                          quem + "</b>.", alvo: cfg.decisor };
        }
        if (porta) {
          return { linha: "📋 Caso completo. <b>" + quem +
                          "</b> está do outro lado: siga pela <i>passagem ◆</i>.",
                   alvo: porta.id };
        }
      }
      if (dec) return { linha: "🗣️ Convença <b>" + quem + "</b>.", alvo: cfg.decisor };
      if (porta) return { linha: "🗣️ Volte a <b>" + quem +
                                 "</b> pela <i>passagem ◆</i>.", alvo: porta.id };
      return { linha: "" };
    };
  }

  /* ---------- epílogo duplo ----------
     Os dois textos juntos não cabem numa tela só, e cada um merece a sua:
     primeiro o que você mudou, depois o que aconteceu de verdade. */
  function epilogo(cfg, aoFechar) {
    var paginas = [], caixa = "border-radius:8px;padding:10px;line-height:1.5";
    if (cfg.venceu) {
      paginas.push('<div style="border:1px solid var(--verde);background:rgba(45,138,69,.08);' + caixa + '">' +
        '<b style="color:var(--verde)">O que você mudou</b><br>' + cfg.alternativa + "</div>");
    }
    paginas.push('<div style="border:1px solid var(--borda);border-left:3px solid var(--verm);' + caixa + '">' +
      '<b style="color:var(--verm)">O que aconteceu de verdade, na nossa linha do tempo</b><br>' + cfg.real + "</div>" +
      (cfg.refs && cfg.refs.length
        ? '<p class="muted" style="font-size:.78em;margin-top:8px">Fontes (nas referências da aula): ' +
          cfg.refs.map(w.JOGO.esc).join(" · ") + "</p>"
        : "") +
      (cfg.laudo && w.Laudo && w.Arte && w.Arte.laudo(cfg.laudo)
        ? '<button class="btn-j fantasma" id="ep-laudo" style="margin-top:8px">🔬 ' +
          (w.Arte.laudo(cfg.laudo).paginas[0].tipo === "mev" ? "Ver a fractografia (MEV)" : "Ver o laudo") + "</button>"
        : ""));
    var pag = w.JOGO.ui.paginas({
      titulo: cfg.venceu ? "🕊️ Linha alternativa criada" : "🕯️ A história seguiu o curso dela",
      paginas: paginas,
      rodape: '<button class="btn-j pag-seta" id="ep-ok">' +
              (cfg.venceu ? "Voltar ▶" : "Entendi. Tentar de novo ▶") + "</button>",
      aoRender: function (i) {
        var b = d.getElementById("ep-ok");
        b.style.display = i === paginas.length - 1 ? "" : "none";
        var bl = d.getElementById("ep-laudo");
        if (bl) bl.onclick = function () { w.Laudo.abrir(cfg.laudo, function () { epilogo(cfg, aoFechar); }); };
        b.onclick = function () {
          w.JOGO.ui.fecharMenu();
          if (aoFechar) aoFechar();
        };
      }
    });
    return pag;
  }

  /* ---------- ilustração de cena (arte grande, momentos-chave) ---------- */
  function ilustracao(cfg, aoFechar) {
    var html = '<div style="max-width:620px">' +
      (cfg.titulo ? '<h2 class="titulo-pixel" style="font-size:1.15em;margin-bottom:8px">' +
        w.JOGO.esc(cfg.titulo) + "</h2>" : "") +
      '<img class="il-img" src="' + cfg.src + '" alt="" style="width:auto;max-width:100%;' +
      'border:2px solid var(--ct-borda);' +
      'box-shadow:0 8px 26px rgba(0,0,0,.55);display:block;margin:0 auto">' +
      (cfg.texto ? '<p class="muted" style="margin-top:10px;line-height:1.5">' + cfg.texto + "</p>" : "") +
      '<div style="margin-top:12px"><button class="btn-j" id="il-ok">' +
      (cfg.botao || "Continuar ▶") + "</button></div></div>";
    w.JOGO.ui.menu(html);
    d.getElementById("il-ok").onclick = function () {
      w.JOGO.ui.fecharMenu();
      if (aoFechar) aoFechar();
    };
  }

  /* ---------- painel de missões ----------
     São 15 portões: entram de 4 em 4, em páginas, para a lista nunca rolar.
     Abre já na página do primeiro capítulo ainda não concluído. */
  var POR_PAGINA = 4;
  function abrirMissoes() {
    /* -1 é "ainda não achei": com 0 como sentinela, o prólogo (índice 0)
       pendente era confundido com "vazio" e o painel abria na página do
       capítulo pendente SEGUINTE, escondendo justamente o primeiro. */
    var s = w.JOGO.state, primeiroAberto = -1;
    var itens = CAPITULOS.map(function (cap, idx) {
      var feito = s.concluidos.indexOf(cap.id) >= 0;
      var req = requisitos(cap.aula);
      var livre = req.ok;
      if (!feito && primeiroAberto < 0) primeiroAberto = idx;
      var st = feito ? "✔" : (livre ? "▶" : "🔒");
      var cor = feito ? "var(--verde)" : (livre ? "var(--ouro)" : "var(--dim)");
      return '<button class="btn-j fantasma item" data-cap="' + cap.id + '" ' + (livre ? "" : "disabled ") +
        'style="border-left:3px solid ' + cor + '">' +
        '<b style="color:' + cor + '">' + st + " " + w.JOGO.esc(cap.titulo) + "</b><br>" +
        '<span class="muted" style="font-size:.85em">' + w.JOGO.esc(cap.epoca) +
        (livre ? "" : "<br>🔒 falta: " + req.faltas.map(function (f) { return f.texto; }).join(" · ")) +
        "</span></button>";
    });
    var pag = w.JOGO.ui.paginas({
      titulo: "🌀 Portões do Tempo",
      sub: "Teoria antes da viagem: o portão abre com a aula concluída no app, " +
           "e a aula seguinte só abre com o capítulo concluído.",
      paginas: w.JOGO.ui.fatiar(itens, POR_PAGINA),
      rodape: '<button class="btn-j fantasma pag-seta" id="mi-fechar">Fechar</button>',
      aoRender: function () {
        d.getElementById("mi-fechar").onclick = function () { w.JOGO.ui.fecharMenu(); };
        d.getElementById("menu").querySelectorAll("[data-cap]").forEach(function (b) {
          b.onclick = function () {
            var cap = capitulo(b.getAttribute("data-cap"));
            if (!cap || !aulaConcluida(cap.aula)) return;
            w.JOGO.ui.fecharMenu();
            cap.iniciar();
          };
        });
      }
    });
    pag.ir(Math.floor(Math.max(0, primeiroAberto) / POR_PAGINA));
    return pag;
  }

  /* ---------- construtor genérico de cena de mapa jogável ----------
     cfg: {mapa, spawn:{x,y}, local, musica, aoInteragir(alvo), aoEntrar()}
     alvo = {tipo:'ponto'|'npc', obj} — chamado quando o perito CHEGA adjacente. */
  function cenaMapa(cfg) {
    var m = null, ator = null, cam = null, pendente = null;
    var objAnterior = null;   // último objetivo mostrado (para avisar na virada)
    var TECLAS_DIR = {
      ArrowUp: [0, -1], w: [0, -1], W: [0, -1],
      ArrowDown: [0, 1], s: [0, 1], S: [0, 1],
      ArrowLeft: [-1, 0], a: [-1, 0], A: [-1, 0],
      ArrowRight: [1, 0], d: [1, 0], D: [1, 0]
    };
    function alvoAdjacente() {
      if (!m || !ator) return null;
      // prioridade: o tile encarado; depois os 4 vizinhos
      var dirs = [[0, 1], [-1, 0], [1, 0], [0, -1]];
      var frente = dirs[ator.dir] || dirs[0];
      var ordem = [frente].concat(dirs.filter(function (v) { return v !== frente; }));
      for (var i = 0; i < ordem.length; i++) {
        var tx = ator.tx + ordem[i][0], ty = ator.ty + ordem[i][1];
        var p = m.pontoEm(tx, ty);
        if (p) return { tipo: "ponto", obj: p };
        var n = m.npcEm(tx, ty);
        if (n) return { tipo: "npc", obj: n };
      }
      return null;
    }
    /* OBJETIVO DA VEZ.
       cfg.objetivo() devolve {texto, alvo} (ou só uma string, ou nada). O
       texto vira a linha abaixo do crachá do local, e `alvo` é o id do ponto
       ou do NPC para onde ir agora, que ganha `destaque` e passa a pulsar com
       anel no chão. É recalculado a cada quadro de propósito: o estado muda
       depois de conversa, coleta e laudo, e comparar string é mais barato que
       espalhar chamadas de "atualize o objetivo" por todo canto (o
       ui.objetivo não repinta quando o texto é o mesmo). */
    function refrescarObjetivo() {
      if (!cfg.objetivo || !m) return;
      var o = cfg.objetivo(m);
      if (typeof o === "string") o = { linha: o };
      /* a chave é `linha`, e NÃO `texto`: neste código `texto:` significa
         fala de diálogo, que é escrita com textContent e não aceita tag.
         Esta aqui é painel e vai por innerHTML, com <b> e <i>. */
      var linha = (o && o.linha) || "";
      w.JOGO.ui.objetivo(linha);
      /* MUDOU o objetivo: avisa por toast. A linha do alto atualiza calada, e
         é justamente na virada ("peguei a última evidência, e agora?") que o
         aluno se perde.
         Duas travas que parecem detalhe e não são:
         · o PRIMEIRO objetivo não vira toast, senão toda entrada de cena
           abriria com um aviso por cima da fala de chegada;
         · com diálogo aberto o toast espera, e `objAnterior` NÃO avança. A
           evidência é coletada DENTRO da conversa, então marcar como visto ali
           engoliria justamente o aviso que importa: ele sai quando a caixa
           fecha. */
      if (linha) {
        if (objAnterior === null) objAnterior = linha;
        else if (linha !== objAnterior && !(w.Dialogo && w.Dialogo.aberto())) {
          w.JOGO.ui.toast(linha);
          objAnterior = linha;
        }
      }
      var alvo = o && o.alvo;
      var i;
      for (i = 0; i < m.pontos.length; i++)
        m.pontos[i].destaque = !!alvo && m.pontos[i].id === alvo;
      for (i = 0; i < m.npcs.length; i++)
        m.npcs[i].destaque = !!alvo && m.npcs[i].id === alvo;
    }
    return {
      entrar: function () {
        w.JOGO.ui.fecharMenu();
        w.JOGO.ui.hud(true);
        w.JOGO.ui.local(cfg.local || "");
        m = w.Mapa.criar(cfg.mapa);
        ator = new w.Mapa.Ator(w.JOGO.state.avatar || { corpo: "A", pele: 2, cabelo: { estilo: 2, cor: 1 }, mobilidade: "pe", roupa: "campo" },
          cfg.spawn.x, cfg.spawn.y);
        cam = new w.Mapa.Camera(m);
        if (w.AudioJ && cfg.musica) w.AudioJ.musica(cfg.musica);
        this.mapa = m; this.ator = ator;
        if (/[?&]dev=1/.test(w.location.search)) {
          w.__mapaAtivo = m; w.__atorAtivo = ator; w.__camAtiva = cam; w.__cenaAtiva = this;
        }
        objAnterior = null;
        if (cfg.aoEntrar) cfg.aoEntrar(this);
        refrescarObjetivo();
      },
      sair: function () {
        if (w.AudioJ) w.AudioJ.pararMusica();
        w.JOGO.ui.local(""); w.JOGO.ui.objetivo("");
      },
      atualizar: function (dt) {
        if (!ator) return;
        // movimento contínuo: teclado (setas/WASD) e d-pad de toque
        if (!(w.Dialogo && w.Dialogo.aberto()) && !w.JOGO.ui.menuAberto()) {
          var dx = 0, dy = 0, k;
          for (k in TECLAS_DIR)
            if (w.JOGO.teclas[k]) { dx = TECLAS_DIR[k][0]; dy = TECLAS_DIR[k][1]; break; }
          if (!dx && !dy && w.__dpadDir) { dx = w.__dpadDir.dx; dy = w.__dpadDir.dy; }
          if (dx || dy) ator.andarContinuo(m, dx, dy);
          if (w.__acao) {
            w.__acao = false;
            var alvo = alvoAdjacente();
            if (alvo) cfg.aoInteragir(alvo, this);
          }
        } else w.__acao = false;
        ator.atualizar(dt);
        cam.seguir(ator);
        refrescarObjetivo();
        // NPCs olham para o perito quando ele se aproxima
        for (var i = 0; i < m.npcs.length; i++) {
          var n = m.npcs[i];
          var ddx = ator.tx - n.x, ddy = ator.ty - n.y;
          if (Math.abs(ddx) + Math.abs(ddy) <= 2)
            n.dir = Math.abs(ddx) > Math.abs(ddy) ? (ddx > 0 ? 2 : 1) : (ddy > 0 ? 0 : 3);
        }
      },
      aoTecla: function (k, e) {
        if (k === "Enter" || k === " ") {
          var alvo = alvoAdjacente();
          if (alvo) { e.preventDefault(); cfg.aoInteragir(alvo, this); }
        }
      },
      desenhar: function (ctx, t) {
        if (!m) return;
        if (cfg.antesDeDesenhar) cfg.antesDeDesenhar(ctx, cam, t);
        /* moldura de prancheta na faixa que sobra quando o mapa é menor que a tela */
        if (w.Moldura) {
          var vis = m.retanguloVisivel();
          w.Moldura.desenhar(ctx, { x: vis.x - cam.x, y: vis.y - cam.y, w: vis.w, h: vis.h });
        }
        m.desenhar(ctx, cam, t, ator);
        var todos = m.npcs.slice();
        todos.forEach(function (n) {
          if (n.oculto) return;
          var nx = n.x * w.Mapa.T - cam.x, ny = n.y * w.Mapa.T - cam.y - 18;
          if (n.arte === "prof" && w.ProfArte) {      // arte dedicada do professor
            if (n.pose) {                             // dando aula, apontando etc.
              /* Sem deslocamento e com DIREÇÃO no 5º lugar: a folha antiga
                 tinha quadro de 75×95 e pedia o empurrão de -10/-22 mais uma
                 altura-alvo; agora quem desenha é o corpo.js, no mesmo
                 sistema de coordenadas de qualquer NPC. */
              w.ProfArte.desenharPose(ctx, n.pose, nx, ny, n.dir || 0);
              return;
            }
            w.ProfArte.desenhar(ctx, nx, ny, n.dir || 0, false, t + n.x);
            return;
          }
          w.Sprites.desenharAvatar(ctx, n.avatar, nx, ny, "parado", n.dir || 0);
        });
        /* balão sobre quem é o objetivo agora. Vai DEPOIS do laço para
           ficar por cima de qualquer NPC vizinho, e usa o mesmo desenho
           dos marcadores do mapa. */
        todos.forEach(function (n, i) {
          if (n.oculto || !w.Mapa.marcador) return;
          if (!n.tipo && !n.destaque) return;
          var tp = n.feito ? "feito" : (n.tipo || "pessoa");
          var pr = Math.abs(ator.tx - n.x) + Math.abs(ator.ty - n.y) <= 4;
          /* -26 põe o balão ACIMA da cabeça (em -8 ele cobria o rosto) e o
             rótulo vai 74 px abaixo dele, ou seja, sob os pés do NPC. */
          w.Mapa.marcador(ctx, n.x * w.Mapa.T - cam.x + 16,
                          n.y * w.Mapa.T - cam.y - 26, tp, n.destaque, t, i,
                          n.rotulo || n.nome, pr, 74);
        });
        ator.desenhar(ctx, cam);
        // balão-prompt sobre o alvo interagível adjacente (guia o botão A/Enter)
        var alvoP = alvoAdjacente();
        if (alvoP && !(w.Dialogo && w.Dialogo.aberto()) && !w.JOGO.ui.menuAberto()) {
          var ax = alvoP.obj.x * w.Mapa.T - cam.x + 16;
          var ay = alvoP.obj.y * w.Mapa.T - cam.y - 30 + Math.sin(t * 5) * 2;
          if (alvoP.tipo === "npc") ay -= 22;
          ctx.fillStyle = "rgba(13,16,19,.9)";
          ctx.beginPath(); ctx.arc(ax, ay, 11, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#f0c46c"; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = "#f0c46c";
          ctx.font = "700 13px 'IBM Plex Mono', monospace";
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText(alvoP.tipo === "npc" ? "💬" : "A", ax, ay + 1);
          ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
        }
        if (cfg.depoisDeDesenhar) cfg.depoisDeDesenhar(ctx, cam, t);
        // iluminação 16-bits: tinte da época + vinheta
        if (cfg.luz) {
          ctx.save();
          ctx.globalCompositeOperation = "multiply";
          ctx.globalAlpha = cfg.luz.alpha || 0.14;
          ctx.fillStyle = cfg.luz.cor;
          ctx.fillRect(0, 0, w.JOGO.W, w.JOGO.H);
          ctx.restore();
        }
        /* ACABAMENTO DA CENA (luz.js). Até 05/09/2026 aqui havia uma vinheta
           preta, centrada na tela e sempre igual: escurecia, mas não dava
           direção nem clima. Agora a luz nasce em quem o jogador controla,
           com o par da direção de arte (sombra fria azul-violeta, luz quente
           dourada) e um grão fino que tira o chapado das áreas grandes.
           `cfg.luz.forca` e `cfg.luz.quente` deixam cada época dosar. */
        if (w.Luz) {
          var T = w.Mapa.T;
          var visivel = m.retanguloVisivel();
          w.Luz.atmosfera(ctx, {
            x: Math.round(ator.x - cam.x + T / 2),
            y: Math.round(ator.y - cam.y + T * 0.75),
            forca: cfg.luz && cfg.luz.forca !== undefined ? cfg.luz.forca : 1,
            quente: cfg.luz && cfg.luz.quente !== undefined ? cfg.luz.quente : 1,
            /* a sala pintada já traz a luz fixa: a passada entra mais leve */
            pintada: !!(w.Arte && w.Arte.salaDe(m) && w.Arte.salaDe(m).pintada),
            /* só sobre a cena: quando o mapa é menor que a tela sobra tarja
               preta em volta, e luz sobre o vazio vira halo boiando */
            rect: { x: visivel.x - cam.x, y: visivel.y - cam.y, w: visivel.w, h: visivel.h }
          });
        }
      },
      /* celular em pé: o nucleo.js aproxima a vista, segue o personagem e aponta o que ficou de fora */
      foco: function () {
        if (!m || !ator || !cam) return null;
        var T = w.Mapa.T, r = m.retanguloVisivel(), alvos = [];
        m.pontos.forEach(function (p) { if (!p.oculto && (p.destaque || (p.tipo !== "porta" && !p.coletado))) alvos.push(p); });
        m.npcs.forEach(function (n) { if (!n.oculto && (n.destaque || n.feito === false)) alvos.push(n); });
        return { x: ator.x - cam.x + T / 2, de: r.x - cam.x, ate: r.x - cam.x + r.w,
                 alvos: alvos.map(function (a) { return { x: a.x * T - cam.x + T / 2, y: a.y * T - cam.y + T / 2 }; }) };
      },
      aoTocar: function (x, y) {
        if (!m) return;
        var tx = Math.floor((x + cam.x) / w.Mapa.T), ty = Math.floor((y + cam.y) / w.Mapa.T);
        var alvoP = m.pontoEm(tx, ty), alvoN = m.npcEm(tx, ty);
        if (alvoP || alvoN) {
          var alvo = alvoP ? { tipo: "ponto", obj: alvoP } : { tipo: "npc", obj: alvoN };
          var pertoJa = Math.abs(ator.tx - tx) + Math.abs(ator.ty - ty) <= 1;
          if (pertoJa) { cfg.aoInteragir(alvo, this); return; }
          var eu = this;
          if (ator.irPara(m, tx, ty, function () { cfg.aoInteragir(alvo, eu); }, true)) return;
          return;
        }
        ator.irPara(m, tx, ty);
      }
    };
  }

  /* ---------- hub: o LabFalhas ---------- */
  var PROF_NPC = { sprite: "prof", corpo: "A", pele: 2, cabelo: { estilo: 2, cor: 1 }, hijab: false,
                   mobilidade: "pe", roupa: "jaleco", oculos: false, barba: true, brinco: false };

  var HUB_MAPA = {
    sala: "hub",
    linhas: [
      "####################",
      "#........##.......Z#",
      "#..qq....##....zz..#",
      "#........pp.......Z#",
      "#..................#",
      "#..mm......c.......#",
      "#..mm..............#",
      "#..........c.......#",
      "#..mm..............#",
      "#..mm..........gg..#",
      "#..................#",
      "####################"
    ],
    legenda: {
      ".": { tile: "chao_lab" },
      "#": { tile: "parede", solido: true },
      "m": { tile: "mesa", solido: true },
      "c": { tile: "console", solido: true },
      "q": { tile: "quadro", solido: true },
      "g": { tile: "caixote", solido: true },
      "p": { tile: "porta", solido: true },
      "Z": { tile: "maquina", solido: true },
      "z": { tile: "maquina", solido: true }
    },
    pontos: [
      { x: 11, y: 5, id: "console_missoes", rotulo: "Console de missões" },
      { x: 16, y: 2, id: "maquina", rotulo: "A máquina Epoch" },
      { x: 3, y: 2, id: "quadro", rotulo: "Quadro do projeto" },
      { x: 9, y: 3, id: "voltar_sala", rotulo: "Voltar à sala de aula" }
    ],
    npcs: [
      { x: 6, y: 4, id: "prof", nome: "Prof. Leonardo", avatar: PROF_NPC, arte: "prof", dir: 0 }
    ]
  };

  var hubCena = cenaMapa({
    mapa: HUB_MAPA,
    spawn: { x: 10, y: 9 },
    local: "🏛️ LabFalhas · LEAP · campus Glória, UFU",
    luz: { cor: "#cdd9ff", alpha: 0.10 },
    musica: "lab",
    aoEntrar: function () {
      var s = w.JOGO.state;
      if (!s.flags.hubApresentado) {
        s.flags.hubApresentado = true; w.JOGO.save();
        w.Dialogo.falar([
          { quem: "prof", humor: "feliz", texto: "Então você é " + ((s.avatar && s.avatar.nome) || "a pessoa nova") + ". Bem-vindo de volta ao LabFalhas. Na temporada passada a gente foi entender por que as coisas quebraram. Nesta, a gente chega antes: o desastre ainda não aconteceu e alguém está prestes a assinar." },
          { quem: "prof", humor: "neutro", texto: "Explore o laboratório. Quando estiver a fim de trabalhar, me procure ou toque no console dourado de missões." }
        ]);
      }
    },
    aoInteragir: function (alvo) {
      if (alvo.tipo === "npc" && alvo.obj.id === "prof") {
        w.Dialogo.falar([
          { quem: "prof", humor: "empolgado", texto: "O quadro tem o resumo do projeto; a máquina no canto é a EPOCH, minha criação de anos. O console dourado lista as missões." },
          { quem: "prof", humor: "neutro", texto: "Regra da casa: teoria antes da viagem. Cada capítulo abre quando você conclui a aula correspondente no app, e a aula seguinte só abre depois que você fecha o capítulo. Aula e capítulo andam juntos." }
        ], function () { abrirMissoes(); });
        return;
      }
      if (alvo.tipo === "ponto") {
        if (alvo.obj.id === "voltar_sala") { w.JOGO.trocarCena("sala"); return; }
        if (alvo.obj.id === "console_missoes" || alvo.obj.id === "maquina") {
          if (alvo.obj.id === "maquina") {
            w.Dialogo.falar([{ quem: "prof", comunicador: true, texto: "Cuidado com ela. A Epoch projeta você na janela em que a decisão ainda estava aberta. Às vezes são 48 horas antes do desastre, às vezes são anos antes, no dia em que alguém assinou. Não dá para agir pelas pessoas de lá, só convencê-las. Escolha uma missão no console." }],
              function () { abrirMissoes(); });
          } else abrirMissoes();
          return;
        }
        if (alvo.obj.id === "quadro") {
          w.Dialogo.falar([
            { quem: "perito", texto: "\"PROJETO EPOCH, protocolo do viajante: 1) observe; 2) colete evidência; 3) monte o caso; 4) convença QUEM DECIDE. A linha do tempo não aceita atalhos.\"" },
            { quem: "perito", texto: "Ao lado, uma foto emoldurada da turma dele, e um bilhete colado no vidro." }
          ], function () {
            ilustracao({
              titulo: "Antes da máquina, a sala de aula",
              src: (w.ProfArte && w.ProfArte.CENAS.sala_aula) || "",
              texto: "No verso, a letra do professor: <b>\"a informação sempre existiu; o que falta é " +
                     "alguém ser ouvido a tempo\"</b>. A Epoch nasceu dessa frase.",
              botao: "Fechar ▶"
            });
          });
        }
      }
    }
  });
  w.JOGO.registrarCena("hub", hubCena);

  w.Campanha = {
    PATENTES: PATENTES, CAPITULOS: CAPITULOS,
    registrar: registrar, capitulo: capitulo,
    aulaConcluida: aulaConcluida, requisitos: requisitos,
    missoesDisponiveis: missoesDisponiveis, proximaTravada: proximaTravada,
    tudoConcluido: tudoConcluido, voltarDaEpoca: voltarDaEpoca,
    concluirCapitulo: concluirCapitulo,
    epilogo: epilogo, abrirMissoes: abrirMissoes, cenaMapa: cenaMapa, orientacao: orientacao,
    ilustracao: ilustracao
  };

  if (/[?&]dev=1/.test(w.location.search)) {
    w.__devMissoes = abrirMissoes;
    w.__devEpilogo = function (venceu) {
      w.__devEpFechou = false;
      epilogo({ venceu: venceu, alternativa: "Teste da linha alternativa.",
                real: "Teste do relato histórico real.", refs: ["REF 1", "REF 2"] },
        function () { w.__devEpFechou = true; });
    };
  }
})(window, document);
