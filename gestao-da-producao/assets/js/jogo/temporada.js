/* ============================================================
   UAI-FI, temporada.js
   Registro dos episódios, a trava com o aplicativo (Aula N concluída
   libera o episódio N), cargos e canecas, o PLACAR VIVO da empresa,
   a pauta da temporada, o epílogo e cenaMapa(), o construtor genérico
   de cena jogável usado pela sala de reuniões e pelos episódios.

   O jogo LÊ gp_progresso_v2 e gp_aluno_v1 e NUNCA escreve neles.
   ============================================================ */
(function (w, d) {
  "use strict";

  var CARGOS = ["Estagiário", "Assistente", "Analista Júnior", "Analista",
                "Coordenador", "Gerente de Produção", "Diretor de Operações"];
  /* cada promoção rende uma caneca: é o troféu visível da progressão, e a
     piada de que na UAI-FI o status se mede em louça */
  var CANECAS = ["caneca de plástico do refeitório",
                 "caneca com o logo da UAI-FI",
                 "caneca “SINAL FORTE”",
                 "caneca térmica de brinde de fornecedor",
                 "caneca com o seu nome impresso torto",
                 "caneca de porcelana da diretoria",
                 "caneca “SEGUNDO MELHOR CHEFE DO MUNDO”"];
  /* promoção a cada dois episódios, e a última no fim da temporada: sete
     cargos para quinze episódios, sem saturar no meio do caminho. Desde
     20/12/2026 a temporada vai ao episódio 14, e o último cargo saiu do 12
     para o 14, que é quem fecha a temporada agora. */
  var PROMOCOES = { ep01: 1, ep03: 2, ep05: 3, ep08: 4, ep10: 5, ep14: 6 };

  var EPISODIOS = [];

  function registrar(ep) { EPISODIOS.push(ep); }
  function episodio(id) {
    for (var i = 0; i < EPISODIOS.length; i++) if (EPISODIOS[i].id === id) return EPISODIOS[i];
    return null;
  }

  /* ---------- a trava ----------
     Desde 20/12/2026 o jogo faz parte da disciplina (modelo de Integridade
     Estrutural): o episódio N exige a AULA N concluída no aplicativo, e o
     aplicativo só abre a aula N+1 depois do episódio N (aluno.js lê
     gp_jogo_v1.concluidos). O piloto (ep00) é livre. Concluir a aula já exige
     as três coisas: ouvir a narração inteira sem pular, gabaritar o
     autoteste e clicar em "Concluir aula". */
  function progressoAula(n) {
    try {
      return !!(JSON.parse(localStorage.getItem("gp_progresso_v2")) || {})[n];
    } catch (e) { return false; }
  }

  /* Devolve {ok, faltas:[{tipo, linha, link}]}.
     O campo se chama `linha`, e não `texto`, de propósito: `texto:` é fala, vai
     para textContent e não aceita tag; este vai para innerHTML e aceita. Com o
     mesmo nome, quem copiasse esta linha para uma fala só descobriria o
     problema vendo <b> aparecer literal na tela. */
  function requisitos(n) {
    if (!n) return { ok: true, faltas: [] };          // episódio 00: sempre livre
    if (w.GP_DEV_UNLOCK) return { ok: true, faltas: [] };
    var nn = String(n).padStart(2, "0"), faltas = [];
    if (!progressoAula(n)) {
      faltas.push({ tipo: "aula",
        linha: "concluir a <b>Aula " + nn + "</b> no aplicativo: ouvir a narração até o fim, " +
               "gabaritar o autoteste e clicar em “Concluir aula”",
        link: "aulas/aula" + nn + ".html" });
    }
    return { ok: faltas.length === 0, faltas: faltas };
  }

  function aulaConcluida(n) { return requisitos(n).ok; }

  function disponiveis() {
    var s = w.JOGO.state;
    return EPISODIOS.filter(function (e) {
      return s.concluidos.indexOf(e.id) < 0 && requisitos(e.aula).ok;
    });
  }
  function tudoConcluido() {
    var s = w.JOGO.state;
    return EPISODIOS.length > 0 && EPISODIOS.every(function (e) {
      return s.concluidos.indexOf(e.id) >= 0;
    });
  }
  function proximoTravado() {
    var s = w.JOGO.state;
    for (var i = 0; i < EPISODIOS.length; i++) {
      var e = EPISODIOS[i];
      if (s.concluidos.indexOf(e.id) < 0 && !requisitos(e.aula).ok) return e;
    }
    return null;
  }
  /* fim do episódio: a Avaliação de Desempenho se a temporada fechou, senão
     de volta à sala de reuniões */
  function voltarDoSetor() {
    w.JOGO.trocarCena(tudoConcluido() ? "final" : "sala");
  }

  function concluirEpisodio(id) {
    var s = w.JOGO.state;
    if (s.concluidos.indexOf(id) >= 0) return;
    s.concluidos.push(id);
    var novo = PROMOCOES[id];
    if (novo !== undefined && novo > s.cargo) {
      s.cargo = Math.min(CARGOS.length - 1, novo);
      s.canecas.push(CANECAS[s.cargo]);
      if (w.AudioJ) w.AudioJ.bleep("promocao");
      w.JOGO.ui.toast("🏆 Promovido a <b>" + CARGOS[s.cargo] + "</b><br>" +
                      '<span style="font-size:.85em">e ganhou uma ' + CANECAS[s.cargo] + "</span>");
    } else {
      w.JOGO.ui.toast("✔ Episódio encerrado");
    }
    /* o episódio N abre a aula N+1 no aplicativo: avisar, para o aluno não
       ficar procurando o que destravou */
    var n = parseInt(String(id).slice(2), 10);
    if (n >= 1 && n <= 13) {
      var prox = String(n + 1).padStart(2, "0");
      setTimeout(function () {
        w.JOGO.ui.toast("📘 A <b>Aula " + prox + "</b> foi liberada no aplicativo");
      }, 2600);
    }
    w.JOGO.save();
  }

  /* ---------- placar vivo da empresa ----------
     Valores de partida e metas do JOGO-UAI-FI.md, seção 9. Mexer aqui exige
     mexer lá, e vice-versa: quem manda é o arquivo-mestre, e o validador do
     pack compara os dois. */
  var KPIS_BASE = {
    oee:    { rot: "OEE do teste de RF",        v: 66,   meta: 82,  un: "%",        melhor: "maior", casas: 0 },
    lead:   { rot: "Lead time",                 v: 12,   meta: 7,   un: " dias",    melhor: "menor", casas: 0 },
    giro:   { rot: "Giro de estoque",           v: 4.5,  meta: 7,   un: "×/ano",    melhor: "maior", casas: 1 },
    mape:   { rot: "MAPE da previsão",          v: 24,   meta: 12,  un: "%",        melhor: "menor", casas: 0 },
    retrab: { rot: "Retrabalho no teste",       v: 4,    meta: 1.5, un: "%",        melhor: "menor", casas: 1 },
    otif:   { rot: "Entrega no prazo",          v: 78,   meta: 95,  un: "%",        melhor: "maior", casas: 0 },
    disp:   { rot: "Disponibilidade da câmara", v: 94.7, meta: 98,  un: "%",        melhor: "maior", casas: 1 },
    lucro:  { rot: "Lucro operacional",         v: 177,  meta: 240, un: " mil/mês", melhor: "maior", casas: 0 }
  };

  function semear() {
    var s = w.JOGO.state;
    if (s.kpis) return;
    s.kpis = {};
    for (var k in KPIS_BASE) s.kpis[k] = KPIS_BASE[k].v;
    w.JOGO.save();
  }

  /* kpis() — a base enriquecida com o valor CORRENTE em .v e a partida em .base */
  function kpis() {
    semear();
    var s = w.JOGO.state, out = {};
    for (var k in KPIS_BASE) {
      out[k] = { rot: KPIS_BASE[k].rot, meta: KPIS_BASE[k].meta, un: KPIS_BASE[k].un,
                 melhor: KPIS_BASE[k].melhor, casas: KPIS_BASE[k].casas,
                 base: KPIS_BASE[k].v,
                 v: (s.kpis[k] === undefined ? KPIS_BASE[k].v : s.kpis[k]) };
    }
    return out;
  }

  /* Limites físicos do placar: percentual não passa de 100 nem cai abaixo de
     zero, e indicador nenhum fica negativo. Sem isto dois planos somados
     mostravam uma câmara com 100,5% de disponibilidade. */
  function limitar(k, v) {
    if (KPIS_BASE[k].un.indexOf("%") >= 0) v = Math.min(100, v);
    return Math.max(0, v);
  }
  function arred(v) { return Math.round(v * 100) / 100; }

  /* o que um conjunto de mudanças põe no placar, visível e invisível somados */
  function deltaDe(mudancas) {
    var d = {};
    function somar(ef) {
      if (!ef) return;
      for (var k in ef) {
        if (KPIS_BASE[k] === undefined) continue;
        d[k] = arred((d[k] || 0) + ef[k]);
      }
    }
    mudancas.forEach(function (m) {
      somar(m.efeitos);
      if (m.invisivel) somar(m.invisivel.efeitos);
    });
    return d;
  }

  /* reverterPlano(idEp) — tira do placar o que ESTE plano já tinha posto.
     Existe porque aplicarPlano é idempotente por episódio: a pauta deixa
     rejogar um episódio encerrado, e perder a mesma reunião duas vezes é
     comum; sem a reversão cada passagem somava o efeito de novo, e a OTIF ia
     de 83 a 88 sem ninguém ter feito nada de novo. O que entrou de fato fica
     em planosDelta (já com o teto aplicado); para um save anterior a esse
     campo, o delta é reconstruído das mudanças que o episódio registra. */
  function reverterPlano(idEp) {
    semear();
    var s = w.JOGO.state;
    if (!s.planosDelta) s.planosDelta = {};
    var d = s.planosDelta[idEp];
    if (!d && s.planos && s.planos[idEp]) {
      var ep = episodio(idEp), ids = s.planos[idEp];
      if (ep && ep.mudancas) {
        d = deltaDe(ep.mudancas.filter(function (m) { return ids.indexOf(m.id) >= 0; }));
      }
    }
    if (!d) return false;
    for (var k in d) {
      if (s.kpis[k] === undefined) continue;
      s.kpis[k] = limitar(k, arred(s.kpis[k] - d[k]));
    }
    delete s.planosDelta[idEp];
    delete s.planos[idEp];
    w.JOGO.save();
    return true;
  }

  /* aplicarPlano(idEpisodio, mudancas) — soma os efeitos VISÍVEIS e os
     INVISÍVEIS das mudanças aprovadas. É aritmética declarativa, sem
     simulação: o mesmo plano dá sempre o mesmo resultado, e é por isso que o
     painel da sexta-feira é testável. Chamar de novo com o mesmo episódio
     substitui o plano anterior em vez de somar por cima dele. */
  function aplicarPlano(idEp, mudancas) {
    semear();
    var s = w.JOGO.state;
    if (!s.planosDelta) s.planosDelta = {};
    if (s.planosDelta[idEp] || (s.planos && s.planos[idEp])) reverterPlano(idEp);
    var d = deltaDe(mudancas), entrou = {};
    for (var k in d) {
      if (s.kpis[k] === undefined) continue;
      var antes = s.kpis[k];
      s.kpis[k] = limitar(k, arred(antes + d[k]));
      entrou[k] = arred(s.kpis[k] - antes);   // o que passou pelo teto, para reverter exato
    }
    s.planosDelta[idEp] = entrou;
    s.planos[idEp] = mudancas.map(function (m) { return m.id; });
    w.JOGO.save();
  }

  /* veredito(chave) — como o indicador está em relação à meta e à partida */
  function veredito(chave) {
    var k = kpis()[chave];
    if (!k) return "parado";
    var bateu = k.melhor === "maior" ? k.v >= k.meta : k.v <= k.meta;
    if (bateu) return "bateu";
    var melhorou = k.melhor === "maior" ? k.v > k.base : k.v < k.base;
    if (melhorou) return "melhorou";
    var piorou = k.melhor === "maior" ? k.v < k.base : k.v > k.base;
    return piorou ? "piorou" : "parado";
  }

  /* ---------- epílogo do episódio ----------
     Vencer rende duas telas: o que mudou, e o que veio junto sem ninguém
     pedir. Perder rende uma: o custo de não ter mudado. */
  function epilogo(cfg, aoFechar) {
    var paginas = [], caixa = "border-radius:8px;padding:10px;line-height:1.5";
    if (cfg.venceu) {
      paginas.push('<div style="border:1px solid var(--verde);background:rgba(52,208,127,.08);' + caixa + '">' +
        '<b style="color:var(--verde)">O que você mudou</b><br>' + cfg.mudou + "</div>");
    }
    paginas.push('<div style="border:1px solid var(--borda);border-left:3px solid var(--ouro);' + caixa + '">' +
      '<b style="color:var(--ouro2)">' +
      (cfg.titulo ? "Como a semana fechou" : cfg.venceu ? "O que veio junto, e ninguém tinha pedido" : "O que aconteceu porque nada mudou") +
      "</b><br>" + cfg.consequencia + "</div>" +
      (cfg.aula ? '<p class="muted" style="font-size:.78em;margin-top:8px">📘 apoio: Aula ' +
        String(cfg.aula).padStart(2, "0") +
        (cfg.conceito ? " · " + w.JOGO.esc(cfg.conceito) : "") + "</p>" : ""));
    var pag = w.JOGO.ui.paginas({
      titulo: cfg.titulo ? cfg.titulo : cfg.venceu ? "✅ A mudança passou" : "🚪 A reunião acabou sem acordo",
      paginas: paginas,
      rodape: '<button class="btn-j pag-seta" id="ep-ok">' +
              (cfg.venceu ? "Continuar ▶" : "Entendi. Tentar de novo ▶") + "</button>",
      aoRender: function (i) {
        var b = d.getElementById("ep-ok");
        b.style.display = i === paginas.length - 1 ? "" : "none";
        b.onclick = function () {
          w.JOGO.ui.fecharMenu();
          if (aoFechar) aoFechar();
        };
      }
    });
    return pag;
  }

  /* ---------- ilustração de cena (arte grande, momentos-chave) ----------
     A imagem some sozinha se o arquivo ainda não existir: a arte do elenco
     entra depois e a cena tem de funcionar antes dela. */
  function ilustracao(cfg, aoFechar) {
    var img = cfg.src
      ? '<img class="il-img" src="' + cfg.src + '" alt="" onerror="this.style.display=\'none\'" ' +
        'style="width:auto;max-width:100%;' +
        'border:2px solid var(--ct-borda);box-shadow:0 8px 26px rgba(0,0,0,.55);' +
        'display:block;margin:0 auto">'
      : "";
    var html = '<div style="max-width:720px">' +
      (cfg.titulo ? '<h2 class="titulo-pixel pag-tit">' +
        w.JOGO.esc(cfg.titulo) + "</h2>" : "") + img +
      (cfg.texto ? '<p class="muted" style="margin-top:10px;line-height:1.5">' + cfg.texto + "</p>" : "") +
      '<div style="margin-top:12px"><button class="btn-j" id="il-ok">' +
      (cfg.botao || "Continuar ▶") + "</button></div></div>";
    w.JOGO.ui.menu(html);
    d.getElementById("il-ok").onclick = function () {
      w.JOGO.ui.fecharMenu();
      if (aoFechar) aoFechar();
    };
  }

  /* ---------- pauta da temporada ----------
     São quinze episódios: entram de quatro em quatro, em páginas, porque a
     lista nunca rola. Abre já na página do primeiro que falta. */
  var POR_PAGINA = 4;
  function abrirPauta() {
    /* -1 é "ainda não achei": zero é um índice válido, o do piloto, e usá-lo
       como sentinela fazia a lista abrir no segundo pendente, não no primeiro */
    var s = w.JOGO.state, primeiroAberto = -1;
    var itens = EPISODIOS.map(function (ep, idx) {
      var feito = s.concluidos.indexOf(ep.id) >= 0;
      var req = requisitos(ep.aula);
      var livre = req.ok;
      if (!feito && primeiroAberto < 0) primeiroAberto = idx;
      var st = feito ? "✔" : (livre ? "▶" : "🔒");
      var cor = feito ? "var(--verde)" : (livre ? "var(--ouro)" : "var(--dim)");
      return '<button class="btn-j fantasma item" data-ep="' + ep.id + '" ' + (livre ? "" : "disabled ") +
        'style="border-left:3px solid ' + cor + '">' +
        '<b style="color:' + cor + '">' + st + " " + w.JOGO.esc(ep.titulo) + "</b><br>" +
        '<span class="muted" style="font-size:.85em">' + w.JOGO.esc(ep.setor) +
        (livre ? "" : "<br>🔒 falta: " + req.faltas.map(function (f) { return f.linha; }).join(" · ")) +
        "</span></button>";
    });
    var pag = w.JOGO.ui.paginas({
      titulo: "📋 Pauta da temporada",
      sub: "Cada episódio abre depois que você conclui a aula dele no aplicativo, e fechar o episódio abre a aula seguinte.",
      paginas: w.JOGO.ui.fatiar(itens, POR_PAGINA),
      rodape: '<button class="btn-j fantasma pag-seta" id="pa-fechar">Fechar</button>',
      aoRender: function () {
        d.getElementById("pa-fechar").onclick = function () { w.JOGO.ui.fecharMenu(); };
        d.getElementById("menu").querySelectorAll("[data-ep]").forEach(function (b) {
          b.onclick = function () {
            var ep = episodio(b.getAttribute("data-ep"));
            if (!ep || !aulaConcluida(ep.aula)) return;
            w.JOGO.ui.fecharMenu();
            ep.iniciar();
          };
        });
      }
    });
    pag.ir(Math.floor(Math.max(0, primeiroAberto) / POR_PAGINA));
    return pag;
  }

  /* ---------- construtor genérico de cena de mapa jogável ----------
     cfg: {mapa, spawn:{x,y}, local, musica, luz, aoInteragir(alvo, cena), aoEntrar(cena)}
     alvo = {tipo:'ponto'|'npc', obj} — chamado quando o gestor CHEGA adjacente. */
  /* ---------- para onde ir ----------
     Num mapa de 20 por 13 é fácil terminar o setor e não achar a porta. Estas
     três funções respondem, o tempo todo, a mesma pergunta: o que falta e
     para que lado fica. */
  function pendentes(m, feito) {
    var out = [];
    for (var i = 0; i < m.pontos.length; i++) {
      var p = m.pontos[i];
      if (p.oculto || m.ehSaida(p) || feito(p)) continue;
      out.push(p);
    }
    return out;
  }

  /* Um mapa pode ter mais de uma porta: no teste de RF há o corredor da
     expedição e a volta para a reunião. Quando o setor acaba, o certo é
     mandar para a que ENCERRA o setor, e não para a primeira da lista. */
  function saidaDe(m) {
    var qualquer = null;
    for (var i = 0; i < m.pontos.length; i++) {
      var p = m.pontos[i];
      if (p.oculto || !m.ehSaida(p)) continue;
      if (p.id === "saida") return p;
      if (!qualquer) qualquer = p;
    }
    return qualquer;
  }

  function maisPerto(lista, tx, ty) {
    var melhor = null, dm = 1e9;
    for (var i = 0; i < lista.length; i++) {
      var d = Math.abs(lista[i].x - tx) + Math.abs(lista[i].y - ty);
      if (d < dm) { dm = d; melhor = lista[i]; }
    }
    return melhor;
  }

  /* Seta na BORDA da tela quando o alvo está fora de vista, com o nome e a
     distância. Sem ela, saber que falta um ponto não ajuda: o mapa é maior
     que a janela e o jogador não sabe para que lado andar. */
  function setaDeBorda(ctx, alvo, cam, rotulo) {
    var T = w.Mapa.T, W = w.JOGO.W, H = w.JOGO.H, m = 26;
    var ax = alvo.x * T - cam.x + T / 2, ay = alvo.y * T - cam.y + T / 2;
    if (ax > m && ax < W - m && ay > m && ay < H - m) return false;
    var cx = W / 2, cy = H / 2;
    var dx = ax - cx, dy = ay - cy;
    var k = Math.min((W / 2 - m) / Math.abs(dx || 1e-6),
                     (H / 2 - m) / Math.abs(dy || 1e-6));
    var bx = cx + dx * k, by = cy + dy * k;
    var ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(ang);
    ctx.fillStyle = "rgba(232,196,108,.95)";
    ctx.beginPath();
    ctx.moveTo(13, 0); ctx.lineTo(-8, -8); ctx.lineTo(-4, 0); ctx.lineTo(-8, 8);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    if (rotulo) {
      ctx.save();
      ctx.font = "600 11px system-ui, sans-serif";
      ctx.textAlign = "center";
      var lg = ctx.measureText(rotulo).width + 12;
      var ly = by < H / 2 ? by + 22 : by - 16;
      var lx = Math.max(lg / 2 + 4, Math.min(W - lg / 2 - 4, bx));
      ctx.fillStyle = "rgba(20,16,11,.85)";
      ctx.fillRect(lx - lg / 2, ly - 10, lg, 14);
      ctx.fillStyle = "#f0d9a8";
      ctx.fillText(rotulo, lx, ly + 1);
      ctx.restore();
    }
    return true;
  }

  /* Quem ainda não foi ouvido ganha um ponto de aviso sobre a cabeça. No
     mapa, uma pessoa com quem dá para conversar é idêntica a um figurante, e
     nada dizia a diferença. Fica no MOTOR, e não em cada episódio, senão o
     próximo mapa nasce sem o marcador, que foi como o defeito surgiu no jogo
     irmão: quem arruma marcador mexe no arquivo do mapa, e os NPCs são
     desenhados noutro lugar. */
  function jaFalou(id) {
    var s = w.JOGO.state;
    if (!s.falados) s.falados = [];
    return s.falados.indexOf(id) >= 0;
  }

  function anotarFala(id) {
    if (!id || jaFalou(id)) return;
    w.JOGO.state.falados.push(id);
    w.JOGO.save();
  }

  function cenaMapa(cfg) {
    var m = null, ator = null, cam = null;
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
    return {
      entrar: function () {
        w.JOGO.ui.fecharMenu();
        w.JOGO.ui.hud(true);
        w.JOGO.ui.local(cfg.local || "");
        m = w.Mapa.criar(cfg.mapa);
        var avatar = w.JOGO.state.avatar ||
          { corpo: "A", pele: 2, cabelo: { estilo: 2, cor: 1 }, mobilidade: "pe", roupa: "social" };
        ator = new w.Mapa.Ator(w.Arte ? w.Arte.avatarDoJogador(avatar) : avatar, cfg.spawn.x, cfg.spawn.y);
        cam = new w.Mapa.Camera(m);
        if (w.AudioJ && cfg.musica) w.AudioJ.musica(cfg.musica);
        this.mapa = m; this.ator = ator;
        if (/[?&]dev=1/.test(w.location.search)) {
          w.__mapaAtivo = m; w.__atorAtivo = ator; w.__camAtiva = cam; w.__cenaAtiva = this;
        }
        if (cfg.aoEntrar) cfg.aoEntrar(this);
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
            if (alvo) {
              if (alvo.tipo === "npc") anotarFala(alvo.obj.id);
              cfg.aoInteragir(alvo, this);
            }
          }
        } else w.__acao = false;
        ator.atualizar(dt);
        cam.seguir(ator);
        // as pessoas viram o rosto quando você se aproxima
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
          if (alvo) {
            e.preventDefault();
            if (alvo.tipo === "npc") anotarFala(alvo.obj.id);
            cfg.aoInteragir(alvo, this);
          }
        }
      },
      /* dispara a interação com um alvo sem depender de onde o ator está.
         É o que o teste usa para percorrer um episódio sem simular a
         caminhada, e o que o próprio episódio usa quando precisa encadear. */
      interagir: function (alvo) { cfg.aoInteragir(alvo, this); },
      desenhar: function (ctx, t) {
        if (!m) return;
        /* a câmera CRAVADA no pixel real (ver Mapa.cravar): tudo que se
           desenha neste quadro usa a mesma, senão o móvel e a pessoa ficam
           meio pixel fora do tile e aparece uma fresta clara na emenda */
        var camC = w.Mapa.cravar ? w.Mapa.cravar(cam) : cam;
        if (cfg.antesDeDesenhar) cfg.antesDeDesenhar(ctx, camC, t);
        var feito = cfg.feito || function (p) { return !!p.coletado; };
        m.desenhar(ctx, camC, t, {
          feito: feito, tx: ator.tx, ty: ator.ty
        });
        /* Camada de OBJETOS, entre o chão e as pessoas: uma máquina desenhada
           inteira, e não o mesmo tile de 32 px repetido em bloco, que é o que
           deixava o cenário quadriculado. Fica depois dos tiles para pousar
           sobre o piso, e antes das pessoas para o gestor passar na frente do
           móvel, como se espera de uma vista de cima. */
        var moveis = cfg.objetos || (m && m.objetos);
        var sala = w.Arte && w.Arte.salaDe(m);
        if (moveis && !sala && w.Cenario && w.Cenario.desenharObjeto) {
          for (var oi = 0; oi < moveis.length; oi++) {
            var ob = moveis[oi];
            w.Cenario.desenharObjeto(ctx, ob.id, ob.x * w.Mapa.T - camC.x,
                                     ob.y * w.Mapa.T - camC.y, t);
          }
        }
        if (cfg.aposTiles) cfg.aposTiles(ctx, camC, t);
        var todos = m.npcs.concat(ator);
        function linha(n) { return n === ator ? ator.y : n.y * w.Mapa.T; }
        if (sala) todos.sort(function (a, b) { return linha(a) - linha(b); });
        todos.forEach(function (n) {
          if (n.oculto) return;
          if (n === ator) {
            ator.desenhar(ctx, camC);
            if (sala) sala.recobrirPes(ctx, ator.x, ator.y, camC);
            return;
          }
          var nx = n.x * w.Mapa.T - camC.x, ny = n.y * w.Mapa.T - camC.y - 18;
          if (n.arte === "chefe" && w.ChefeArte) {      // arte dedicada do chefe
            if (n.pose) {                               // no flip chart, apontando etc.
              w.ChefeArte.desenharPose(ctx, n.pose, nx, ny, n.dir || 0);
            } else w.ChefeArte.desenhar(ctx, nx, ny, n.dir || 0, false, t + n.x);
          } else w.Sprites.desenharAvatar(ctx, n.avatar, nx, ny, "parado", n.dir || 0);
          if (sala) sala.recobrirPes(ctx, n.x * w.Mapa.T, linha(n), camC);
        });
        /* depois das pessoas, senão o sprite do próprio NPC cobre o aviso */
        m.marcarNPCs(ctx, camC, t, cfg.npcPendente || function (n) {
          return !!n.id && !jaFalou(n.id);
        });
        // balão-prompt sobre o alvo adjacente (é o que ensina o botão A/Enter)
        var alvoP = alvoAdjacente();
        if (alvoP && !(w.Dialogo && w.Dialogo.aberto()) && !w.JOGO.ui.menuAberto()) {
          var ax = alvoP.obj.x * w.Mapa.T - camC.x + 16;
          var ay = alvoP.obj.y * w.Mapa.T - camC.y - 30 + Math.sin(t * 5) * 2;
          if (alvoP.tipo === "npc") ay -= 22;
          ctx.fillStyle = "rgba(15,14,13,.9)";
          ctx.beginPath(); ctx.arc(ax, ay, 11, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#e8b87b"; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = "#e8b87b";
          ctx.font = "700 13px 'IBM Plex Mono', monospace";
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText(alvoP.tipo === "npc" ? "💬" : "A", ax, ay + 1);
          ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
        }
        /* ---------- para onde ir ----------
           A conta é a mesma que responde a faixa do HUD e a seta da borda:
           o que falta anotar; e, quando não falta nada, a saída. */
        var falta = pendentes(m, feito);
        var saida = saidaDe(m);
        /* Com tudo anotado, o episódio diz qual é o PRÓXIMO PASSO: falar com
           quem decide, passar ao outro mapa. Sem este gancho a faixa mandava
           "sair" com o diagnóstico ainda por fazer, e o jogador voltava à sala
           de reuniões sem ter fechado o episódio. cfg.passo(saida, mapa)
           devolve {linha, alvo} ou null para ficar com o padrão. */
        var passo = (cfg.passo && !falta.length) ? cfg.passo(saida, m) : null;
        var alvo = (passo && passo.alvo) ? passo.alvo
                 : (falta.length ? maisPerto(falta, ator.tx, ator.ty) : saida);
        if (alvo && !(w.Dialogo && w.Dialogo.aberto()) && !w.JOGO.ui.menuAberto()) {
          setaDeBorda(ctx, alvo, camC, alvo.rotulo || alvo.nome || "");
        }
        var texto;
        if (passo && passo.linha) {
          texto = passo.linha;
        } else if (cfg.objetivo) {
          texto = cfg.objetivo(falta, saida);
        } else if (falta.length) {
          texto = "🔎 Falta anotar <b>" + falta.length + "</b> " +
                  (falta.length === 1 ? "ponto" : "pontos") + " do setor" +
                  (alvo && alvo.rotulo ? ": <b>" + alvo.rotulo + "</b>" : "");
        } else if (saida) {
          texto = "✔ Setor visto. Saia por <b>" + (saida.rotulo || "aqui") + "</b>";
        } else {
          texto = "";
        }
        w.JOGO.ui.objetivo(texto);

        if (cfg.depoisDeDesenhar) cfg.depoisDeDesenhar(ctx, camC, t);
        // tinte do ambiente (cor por setor), quando o episódio pede
        if (cfg.luz && cfg.luz.cor) {
          ctx.save();
          ctx.globalCompositeOperation = "multiply";
          ctx.globalAlpha = cfg.luz.alpha || 0.14;
          ctx.fillStyle = cfg.luz.cor;
          ctx.fillRect(0, 0, w.JOGO.W, w.JOGO.H);
          ctx.restore();
        }
        /* ACABAMENTO DA CENA (luz.js). Até 08/09/2026 aqui havia uma vinheta
           preta, centrada na tela e sempre igual: escurecia, mas não dava
           direção nem clima. Agora a luz nasce em quem o jogador controla,
           com o par da direção de arte (sombra fria azul-violeta, luz quente
           bronze) e um grão fino que tira o chapado das áreas grandes.
           `cfg.luz.forca` e `cfg.luz.quente` deixam cada setor dosar. */
        if (w.Luz) {
          var TL = w.Mapa.T;
          w.Luz.atmosfera(ctx, {
            x: Math.round(ator.x - camC.x + TL / 2),
            y: Math.round(ator.y - camC.y + TL * 0.75),
            forca: cfg.luz && cfg.luz.forca !== undefined ? cfg.luz.forca : 1,
            quente: cfg.luz && cfg.luz.quente !== undefined ? cfg.luz.quente : 1,
            /* só sobre a cena: quando o mapa é menor que a tela sobra tarja
               preta em volta, e luz sobre o vazio vira halo boiando */
            rect: { x: -camC.x, y: -camC.y, w: m.largura * TL, h: m.altura * TL }
          });
          if (m.retanguloVisivel) {
            var rv = m.retanguloVisivel();
            w.Luz.moldura(ctx, { x: rv.x - camC.x, y: rv.y - camC.y, w: rv.w, h: rv.h }, t, w.JOGO.cenaAtual());
          }
        } else {
          var vg = ctx.createRadialGradient(w.JOGO.W / 2, w.JOGO.H / 2, w.JOGO.H * 0.45,
                                            w.JOGO.W / 2, w.JOGO.H / 2, w.JOGO.H * 0.95);
          vg.addColorStop(0, "rgba(0,0,0,0)");
          vg.addColorStop(1, "rgba(0,0,0,.30)");
          ctx.fillStyle = vg;
          ctx.fillRect(0, 0, w.JOGO.W, w.JOGO.H);
        }
      },
      /* celular em pé: o nucleo.js aproxima a vista, segue o personagem e aponta o que ficou de fora */
      foco: function () {
        if (!m || !ator || !cam) return null;
        var T = w.Mapa.T, r = m.retanguloVisivel(), alvos = [];
        m.pontos.forEach(function (p) { if (!p.oculto && !m.ehSaida(p) && !(cfg.feito ? cfg.feito(p) : p.coletado)) alvos.push(p); });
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

  w.Temporada = {
    CARGOS: CARGOS, CANECAS: CANECAS, PROMOCOES: PROMOCOES,
    EPISODIOS: EPISODIOS, KPIS_BASE: KPIS_BASE,
    registrar: registrar, episodio: episodio,
    requisitos: requisitos, aulaConcluida: aulaConcluida,
    disponiveis: disponiveis, proximoTravado: proximoTravado,
    tudoConcluido: tudoConcluido, concluirEpisodio: concluirEpisodio,
    kpis: kpis, aplicarPlano: aplicarPlano, reverterPlano: reverterPlano, veredito: veredito,
    voltarDoSetor: voltarDoSetor,
    epilogo: epilogo, ilustracao: ilustracao,
    abrirPauta: abrirPauta, cenaMapa: cenaMapa
  };

  /* ---------- dev (?dev=1) ---------- */
  if (/[?&]dev=1/.test(w.location.search)) {
    w.__devPauta = abrirPauta;
    w.__devEpilogo = function (venceu) {
      epilogo({ venceu: venceu, aula: 6, conceito: "gargalo",
                mudou: "A fila na frente do teste sumiu.",
                consequencia: "A embalagem passou a acumular." });
    };
    /* os episódios registram aqui a própria spec e o próprio rodador, para o
       teste conferir sem ter de jogar pelo mapa */
    w.__epSpec = function (id) { return (w.__epSpecs || {})[id] || null; };
    w.__epObjecoes = function (id) {
      var f = (w.__epObjecoesFn || {})[id];
      return f ? f() : null;
    };
    w.__epRodar = function (id) {
      var r = (w.__epRodadores || {})[id];
      if (r) r();
    };
  }
})(window, document);
