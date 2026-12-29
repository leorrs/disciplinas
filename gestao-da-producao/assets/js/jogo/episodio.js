/* ============================================================
   UAI-FI, episodio.js
   O MOTOR DECLARATIVO da leva 2: Episodio.montar(spec) transforma um
   episódio escrito como DADO (achados, falas, depoimento, diagnóstico,
   plano, objeções, mapas, epílogo, tag) na mesma máquina que os
   episódios 01 e 06 têm escrita à mão. Os dois continuam à mão de
   propósito: são a referência de onde este motor foi extraído, e a
   suíte os cobre linha a linha.

   O que a spec declara (tudo em português; `texto` é FALA e vai para
   textContent, então não aceita tag; o que vai para painel se chama
   `linha`):

     id, aula, alvo, titulo, setor, resumo, conceito
     dono         id do elenco de quem fecha o diagnóstico, abre o plano
                  e ouve a proposta (a reunião de aprovação é com ele)
     coldOpen     { fundo, falas:[{quem, humor?, texto}] }
     achados      { chave: {nome, conceito, texto} }  → id "acNN_chave"
     falas        { chave: [o que o gestor diz ao anotar] }
     depoimentos  [{ id, quem, falas, gatilho: chave, aviso?: {texto, humor} }]
     diag         { sintoma, causa, alavanca, corretas }
     objecoes     [{ texto, errado, respostas:[{ach: chave, ganho, reacao}],
                     depoimento?: {id, ganho, rotulo, reacao} }]
     orcamento, mudancas   como no episódio 06
     mapas        { chave: { linhas, legenda, objetos, spawn, local, luz,
                     musica, pontos, npcs, chegada?: {ilustracao?, mensagem?, humor?} } }
                  pontos: id de achado, "saida", ou "porta_<mapa>"
                  npcs: { x, y, elenco, dir?, falas?, depois?: {achado, falas} }
                        ou figurante { x, y, id, nome, tag, avatar, falas }
     inicio       chave do mapa em que o cold open entrega
     donoFalas    { incompleto (com {n} e {total}), diag, posDiag, reuniao? }
     perdeu       mensagem do chefe depois de perder a reunião
     epilogo      { mudou, consequencia, semMudanca:{texto, efeitos} }
     tag          { fundo, falas:[{quem, texto}] }

   `quem` aceita "chefe", "gestor", um id do elenco ou {nome, tag}.
   ============================================================ */
(function (w, d) {
  "use strict";

  /* ---------- o elenco canônico (JOGO-UAI-FI.md, seção 10) ----------
     Os avatares são os mesmos da sala de reuniões e das fichas de CHAR/,
     para o boneco do mapa e a folha gerada serem a mesma pessoa. */
  var ELENCO = {
    chefe:    { nome: "Leonardo", tag: "Diretor-Geral", cargo: "Diretor-Geral da UAI-FI", chefe: true },
    waguinho: { nome: "Wagner Prado", tag: "Teste de RF", cargo: "Supervisor do Teste de RF",
                av: { sprite: "gp_waguinho", corpo: "A", pele: 3, cabelo: { estilo: 0, cor: 0 }, roupa: "jaleco_esd" } },
    nayara:   { nome: "Nayara Ávila", tag: "PCP", cargo: "Analista de PCP",
                av: { sprite: "gp_nayara", corpo: "B", pele: 2, cabelo: { estilo: 5, cor: 1 }, roupa: "social", oculos: true } },
    teo:      { nome: "Téo Mattos", tag: "SMT", cargo: "Técnico de SMT",
                av: { sprite: "gp_teo", corpo: "A", pele: 4, cabelo: { estilo: 6, cor: 2 }, roupa: "jaleco_esd", brinco: true } },
    cris:     { nome: "Cris Balbino", tag: "Administrativo", cargo: "Administrativo",
                av: { sprite: "gp_cris", corpo: "B", pele: 5, cabelo: { estilo: 4, cor: 0 }, mobilidade: "cadeira", roupa: "social" } },
    otavio:   { nome: "Otávio Ramalho", tag: "Compras", cargo: "Comprador",
                av: { sprite: "gp_otavio", corpo: "A", pele: 1, cabelo: { estilo: 3, cor: 3 }, roupa: "social" } },
    marli:    { nome: "Dona Marli", tag: "Almoxarifado", cargo: "Almoxarifado, 22 anos de casa",
                av: { sprite: "gp_marli", corpo: "B", pele: 3, cabelo: { estilo: 6, cor: 6 }, roupa: "uniforme_fab", oculos: true } },
    bruno:    { nome: "Bruno Kishimoto", tag: "TI e dados", cargo: "TI e dados",
                av: { sprite: "gp_bruno", corpo: "B", pele: 2, cabelo: { estilo: 0, cor: 0 }, roupa: "polo", oculos: true } },
    sandra:   { nome: "Sandra Pontes", tag: "Qualidade", cargo: "Analista da Qualidade",
                av: { sprite: "gp_sandra", corpo: "B", pele: 1, cabelo: { estilo: 9, cor: 1 }, roupa: "jaleco_esd", oculos: true } },
    ivo:      { nome: "Ivo Beltrão", tag: "Manutenção", cargo: "Manutenção",
                av: { sprite: "gp_ivo", corpo: "A", pele: 4, cabelo: { estilo: 1, cor: 6 }, roupa: "uniforme_fab", barbaCurta: true } },
    claudia:  { nome: "Cláudia Régis", tag: "Controladoria", cargo: "Controladoria",
                av: { sprite: "gp_claudia", corpo: "B", pele: 0, cabelo: { estilo: 2, cor: 6 }, roupa: "terno", oculos: true } },
    kaua:     { nome: "Kauã", tag: "Estagiário", cargo: "Estagiário",
                av: { sprite: "gp_kaua", corpo: "A", pele: 3, cabelo: { estilo: 8, cor: 0 }, roupa: "polo" } }
  };

  var NUMERO = ["nenhuma", "Uma", "Duas", "Três", "Quatro", "Cinco", "Seis", "Sete", "Oito", "Nove"];

  var retratos = {};
  function retrato(id) {
    if (!retratos[id] && ELENCO[id] && ELENCO[id].av) retratos[id] = w.Sprites.retratoAvatar(ELENCO[id].av);
    return retratos[id] || null;
  }
  function retratoSrc(id) {
    if (id === "chefe") return w.ChefeArte ? w.ChefeArte.retrato("pensativo") : null;
    var r = retrato(id);
    return r ? r.toDataURL() : null;
  }

  /* fala(quem, texto, humor) — monta o objeto que o Dialogo espera */
  function fala(quem, texto, humor) {
    if (quem === "chefe") return { quem: "chefe", humor: humor || "neutro", texto: texto };
    if (quem === "gestor") return { quem: "gestor", texto: texto };
    if (typeof quem === "string" && ELENCO[quem]) {
      return { quem: { nome: ELENCO[quem].nome, tag: ELENCO[quem].tag, retrato: retrato(quem) }, texto: texto };
    }
    return { quem: quem, texto: texto };
  }
  /* uma lista de falas: strings viram falas de `quem`; objetos {texto, humor, quem} valem como estão */
  function falas(quem, lista) {
    return (lista || []).map(function (f) {
      if (typeof f === "string") return fala(quem, f);
      return fala(f.quem || quem, f.texto, f.humor);
    });
  }

  function montar(spec) {
    var ID = spec.id, AULA = spec.aula, ALVO = spec.alvo;
    var nn = String(AULA).padStart(2, "0");
    var DONO = spec.dono, donoNome = ELENCO[DONO].nome;

    /* ---------- achados ---------- */
    var ACHADOS = {}, CHAVES = Object.keys(spec.achados);
    CHAVES.forEach(function (k) {
      var a = spec.achados[k];
      ACHADOS[k] = { id: "ac" + nn + "_" + k, nome: a.nome, conceito: a.conceito, aula: AULA, texto: a.texto, bancada: a.bancada };
      if (a.bancada && w.Bancada) w.Bancada.registrar(ACHADOS[k].id, ACHADOS[k].id, a.bancada);
    });
    var IDS = CHAVES.map(function (k) { return ACHADOS[k].id; });
    function quantos() {
      return IDS.filter(function (id) { return w.Campo.tem(id); }).length;
    }

    /* ---------- depoimentos ---------- */
    var DEPS = (spec.depoimentos || []).map(function (dp) {
      return { id: dp.id, quem: dp.quem, falas: dp.falas, gatilho: dp.gatilho, aviso: dp.aviso };
    });
    function abrirDepoimento(dp, aoFechar) {
      var quem = dp.quem === "chefe" ? "chefe"
        : { nome: ELENCO[dp.quem].nome, cargo: ELENCO[dp.quem].cargo, retrato: retrato(dp.quem) };
      w.Depoimento.abrir({ id: dp.id, quem: quem, falas: dp.falas }, aoFechar);
    }

    /* ---------- coleta ---------- */
    function coletar(chave) {
      var lista = falas("gestor", spec.falas[chave]);
      w.Campo.analisar(ACHADOS[chave], function (seguir) { w.Dialogo.falar(lista, seguir); }, function () {
        for (var i = 0; i < DEPS.length; i++) {
          var dp = DEPS[i];
          if (dp.gatilho !== chave || w.Depoimento.tem(dp.id)) continue;
          if (dp.aviso) {
            (function (dep) {
              w.Dialogo.mensagem(dep.aviso.texto, function () { abrirDepoimento(dep); }, dep.aviso.humor || "pensativo");
            })(dp);
          } else abrirDepoimento(dp);
          return;
        }
      });
    }

    /* ---------- objeções: FUNÇÃO, porque a reunião consome as respostas ---------- */
    function OBJECOES() {
      return spec.objecoes.map(function (o) {
        var out = {
          texto: o.texto, errado: o.errado,
          respostas: o.respostas.map(function (r) {
            return { ach: ACHADOS[r.ach].id, ganho: r.ganho, reacao: r.reacao };
          })
        };
        if (o.depoimento) {
          out.depoimento = { id: o.depoimento.id, ganho: o.depoimento.ganho,
                             rotulo: o.depoimento.rotulo, reacao: o.depoimento.reacao };
        }
        return out;
      });
    }

    /* ---------- plano, reunião, sexta ---------- */
    function planoEscolhido() {
      var ids = w.JOGO.state.flags[ID + "_plano"] || [];
      return spec.mudancas.filter(function (m) { return ids.indexOf(m.id) >= 0; });
    }
    function abrirPlano() {
      w.Plano.abrir({
        titulo: spec.planoTitulo || ("Plano da semana: " + spec.setorCurto),
        orcamento: spec.orcamento, min: 1, max: 3, mudancas: spec.mudancas
      }, function (escolhidas) {
        w.JOGO.state.flags[ID + "_plano"] = escolhidas.map(function (m) { return m.id; });
        w.JOGO.save();
        abrirReuniao();
      });
    }
    function abrirReuniao() {
      function ir() {
        w.Reuniao.iniciar({
          dono: { nome: donoNome, cargo: ELENCO[DONO].cargo, retrato: retratoSrc(DONO) },
          alvo: 100, paciencia: 3,
          achados: IDS,
          objecoes: OBJECOES(),
          aoVencer: venceu,
          aoPerder: perdeu
        });
      }
      var abre = spec.donoFalas.reuniao;
      if (abre && abre.length) w.Dialogo.falar(falas(DONO, abre), ir);
      else ir();
    }
    function venceu() {
      var cfg = { episodio: ID, alvo: ALVO, venceu: true, plano: planoEscolhido(), mudancas: spec.mudancas };
      w.Semana.prever(cfg, function () { w.Semana.abrir(cfg,
        function () {
          var fim = w.Semana.epilogo(cfg, spec.epilogo);
          w.Temporada.epilogo({
            venceu: true, aula: AULA, conceito: spec.conceito,
            titulo: fim.titulo, mudou: fim.mudou, consequencia: fim.consequencia
          }, function () {
            w.Temporada.concluirEpisodio(ID);
            /* a cena da tag comemora o plano certo; com outro plano, a mesa fica livre para refazer */
            if (!fim.completo) { delete w.JOGO.state.flags[ID + "_plano"]; w.JOGO.save(); w.Temporada.voltarDoSetor(); return; }
            w.Abertura.tag({ fundo: spec.tag.fundo, falas: falas(null, spec.tag.falas) },
                           w.Temporada.voltarDoSetor);
          });
        }); });
    }
    function perdeu() {
      w.Semana.abrir({ episodio: ID, alvo: ALVO, venceu: false, plano: [],
                       semMudanca: spec.epilogo.semMudanca },
        function () {
          w.Temporada.epilogo({
            venceu: false, aula: AULA, conceito: spec.conceito,
            consequencia: spec.epilogo.semMudanca.texto
          }, function () {
            w.Dialogo.mensagem(spec.perdeu, function () { abrirReuniao(); }, "neutro");
          });
        });
    }

    /* ---------- o dono do setor conduz o episódio ---------- */
    function falarDono() {
      var s = w.JOGO.state, n = quantos(), total = IDS.length, df = spec.donoFalas;
      if (n < total) {
        var t = df.incompleto.replace("{n}", n).replace("{total}", total);
        w.Dialogo.falar(falas(DONO, [t]));
        return;
      }
      if (!s.flags[ID + "_diag"]) {
        w.Dialogo.falar(falas(DONO, df.diag), function () {
          w.Campo.diagnostico(spec.diag, function () {
            s.flags[ID + "_diag"] = true; w.JOGO.save();
            w.Dialogo.falar(falas(DONO, df.posDiag), abrirPlano);
          });
        });
        return;
      }
      if (!s.flags[ID + "_plano"]) { abrirPlano(); return; }
      abrirReuniao();
    }

    /* ---------- mapas ---------- */
    var MAPAS = spec.mapas, CHAVES_MAPA = Object.keys(MAPAS);

    function npcDoMapa(m, id) {
      for (var i = 0; i < m.npcs.length; i++) if (m.npcs[i].id === id) return m.npcs[i];
      return null;
    }
    function pontoDoMapa(m, id) {
      for (var i = 0; i < m.pontos.length; i++) if (m.pontos[i].id === id) return m.pontos[i];
      return null;
    }
    /* em que mapa mora cada achado, e em qual está o dono */
    function mapaDoAchado(chave) {
      for (var i = 0; i < CHAVES_MAPA.length; i++) {
        var ps = MAPAS[CHAVES_MAPA[i]].pontos;
        for (var j = 0; j < ps.length; j++) if (ps[j].id === chave) return CHAVES_MAPA[i];
      }
      return null;
    }
    function mapaDoDono() {
      for (var i = 0; i < CHAVES_MAPA.length; i++) {
        var ns = MAPAS[CHAVES_MAPA[i]].npcs;
        for (var j = 0; j < ns.length; j++) if (ns[j].elenco === DONO) return CHAVES_MAPA[i];
      }
      return CHAVES_MAPA[0];
    }
    function localCurto(k) {
      var l = MAPAS[k].local || k;
      return l.replace(/^[^\wÀ-ſ]*/, "").replace(/^UAI-FI\s*·\s*/, "");
    }

    /* o próximo passo, para a faixa do HUD e a seta de borda (só é chamado
       quando não falta anotar nada NESTE mapa) */
    function passoDe(chave) {
      return function (saida, m) {
        var s = w.JOGO.state, total = IDS.length;
        var faltam = CHAVES.filter(function (k) { return !w.Campo.tem(ACHADOS[k].id); });
        var porta;
        if (faltam.length) {
          var outro = mapaDoAchado(faltam[0]);
          if (!outro || outro === chave) return null;
          porta = pontoDoMapa(m, "porta_" + outro) || saida;
          return { linha: "🔎 Falta anotar em <b>" + w.JOGO.esc(localCurto(outro)) + "</b>: passe pelo <b>" +
                          w.JOGO.esc(porta ? porta.rotulo || "corredor" : "corredor") + "</b>", alvo: porta };
        }
        var md = mapaDoDono();
        if (md !== chave) {
          porta = pontoDoMapa(m, "porta_" + md) || saida;
          return { linha: "✔ Tudo anotado. Volte por <b>" + w.JOGO.esc(porta ? porta.rotulo || "corredor" : "corredor") +
                          "</b> e fale com <b>" + w.JOGO.esc(donoNome) + "</b>", alvo: porta };
        }
        var npc = npcDoMapa(m, DONO);
        if (!s.flags[ID + "_diag"]) {
          return { linha: "✔ " + (NUMERO[total] || total) + " anotações. Fale com <b>" + w.JOGO.esc(donoNome) +
                          "</b> e feche o diagnóstico", alvo: npc };
        }
        if (!s.flags[ID + "_plano"]) {
          return { linha: "🗂️ Monte o <b>Plano da Semana</b> com " + w.JOGO.esc(donoNome), alvo: npc };
        }
        return { linha: "🤝 Leve o plano à aprovação: fale com <b>" + w.JOGO.esc(donoNome) + "</b>", alvo: npc };
      };
    }

    function falarNPC(n) {
      var lista = n.falas || [];
      if (n.depois && w.Campo.tem(ACHADOS[n.depois.achado].id)) lista = n.depois.falas;
      if (!lista.length) return;
      var quem = n.elenco || { nome: n.nome, tag: n.tag, retrato: n.avatar ? w.Sprites.retratoAvatar(n.avatar) : null };
      w.Dialogo.falar(falas(quem, lista));
    }

    function interagirEm(chave) {
      return function (alvo) {
        if (!alvo || !alvo.obj) return;
        if (alvo.tipo === "npc") {
          if (alvo.obj.elenco === DONO) falarDono();
          else falarNPC(alvo.obj);
          return;
        }
        var id = alvo.obj.id;
        if (id === "saida") { w.Temporada.voltarDoSetor(); return; }
        if (/^porta_/.test(id)) {
          var k = id.slice(6);
          if (MAPAS[k]) w.JOGO.trocarCena(ID + "_" + k);
          return;
        }
        if (ACHADOS[id]) {
          if (w.Campo.tem(ACHADOS[id].id)) {
            w.Dialogo.falar([fala("gestor", "Já anotei isso no caderno de campo.")]);
            return;
          }
          coletar(id);
          return;
        }
        if (spec.extras && spec.extras[id]) w.Dialogo.falar(falas("gestor", spec.extras[id]));
      };
    }

    /* o mapa da spec vira o cfg do Mapa: NPCs do elenco ganham nome, avatar e,
       no caso do chefe, a arte dedicada */
    function montarMapa(chave) {
      var mp = MAPAS[chave];
      var npcs = (mp.npcs || []).map(function (n) {
        if (n.elenco) {
          var e = ELENCO[n.elenco];
          var out = { x: n.x, y: n.y, id: n.elenco, nome: e.nome, dir: n.dir || 0,
                      elenco: n.elenco, anda: n.anda, rota: n.rota, sprite: e.av ? e.av.sprite : "prof", falas: n.falas, depois: n.depois };
          if (n.elenco === "chefe") { out.avatar = w.ChefeArte.AVATAR; out.arte = "chefe"; if (n.pose) out.pose = n.pose; }
          else out.avatar = e.av;
          return out;
        }
        return { x: n.x, y: n.y, id: n.id, nome: n.nome, tag: n.tag, anda: n.anda, rota: n.rota, sprite: n.sprite,
                 avatar: Object.assign({}, n.avatar, {sprite:n.sprite}), dir: n.dir || 0,
                 falas: n.falas, depois: n.depois };
      });
      return { sala: mp.sala, linhas: mp.linhas, legenda: mp.legenda, objetos: mp.objetos || [],
               pontos: mp.pontos, npcs: npcs };
    }

    CHAVES_MAPA.forEach(function (chave) {
      var mp = MAPAS[chave];
      w.JOGO.registrarCena(ID + "_" + chave, w.Temporada.cenaMapa({
        /* ponto de sabor (spec.extras) conta como visto: ele não entra no caderno
           e não pode segurar a faixa de objetivo em "falta anotar 1 ponto" */
        feito: function (p) {
          if (spec.extras && spec.extras[p.id]) return true;
          return !!(ACHADOS[p.id] && w.Campo.tem(ACHADOS[p.id].id));
        },
        passo: passoDe(chave),
        mapa: montarMapa(chave), spawn: mp.spawn, local: mp.local,
        luz: mp.luz, musica: mp.musica,
        aoEntrar: function () {
          var s = w.JOGO.state, ch = mp.chegada;
          if (!ch || s.flags[ID + "_chegou_" + chave]) return;
          s.flags[ID + "_chegou_" + chave] = true; w.JOGO.save();
          function mensagem() {
            if (ch.mensagem && ch.mensagem.length) w.Dialogo.mensagem(ch.mensagem, null, ch.humor || "neutro");
          }
          if (ch.ilustracao) w.Temporada.ilustracao(ch.ilustracao, mensagem);
          else mensagem();
        },
        aoInteragir: interagirEm(chave)
      }));
    });

    function iniciar() {
      w.Abertura.coldOpen({ fundo: spec.coldOpen.fundo, falas: falas(null, spec.coldOpen.falas) },
        function () { w.JOGO.trocarCena(ID + "_" + (spec.inicio || CHAVES_MAPA[0])); });
    }

    w.Temporada.registrar({
      id: ID, aula: AULA, titulo: spec.titulo, setor: spec.setor, alvo: ALVO,
      resumo: spec.resumo, mudancas: spec.mudancas, iniciar: iniciar
    });

    /* ---------- dev (?dev=1): spec e rodador para o teste ---------- */
    if (/[?&]dev=1/.test(w.location.search)) {
      w.__epSpecs = w.__epSpecs || {};
      w.__epBancadas = w.__epBancadas || {}; w.__epBancadas[ID] = {};
      CHAVES.forEach(function (k) { if (ACHADOS[k].bancada) w.__epBancadas[ID][k] = ACHADOS[k].bancada; });
      w.__epSpecs[ID] = {
        achados: IDS,
        mudancas: spec.mudancas.map(function (m) {
          return { id: m.id, reais: m.custo.reais, horas: m.custo.horas, bom: !!m.bom };
        }),
        orcamento: spec.orcamento,
        objecoes: OBJECOES().map(function (o) {
          return { ganhos: o.respostas.map(function (r) { return r.ganho; }) };
        }),
        diag: spec.diag, alvo: ALVO, aula: AULA, dono: DONO,
        extras: Object.keys(spec.extras || {}),
        mapas: CHAVES_MAPA.map(function (k) { return ID + "_" + k; })
      };
      w.__epObjecoesFn = w.__epObjecoesFn || {};
      w.__epObjecoesFn[ID] = OBJECOES;
      w.__epRodadores = w.__epRodadores || {};
      w.__epRodadores[ID] = function () {
        CHAVES.forEach(function (k) { w.Campo.coletar(ACHADOS[k]); });
        var bons = spec.mudancas.filter(function (m) { return m.bom; });
        w.Semana.abrir({ episodio: ID, alvo: ALVO, venceu: true, plano: bons },
          function () { w.Temporada.concluirEpisodio(ID); });
      };
      w.__epMapas = w.__epMapas || {};
      w.__epMapas[ID] = CHAVES_MAPA.map(function (k) { return ID + "_" + k; });
    }

    return { id: ID, achados: ACHADOS, ids: IDS, objecoes: OBJECOES };
  }

  w.Episodio = { montar: montar, ELENCO: ELENCO, retrato: retrato, fala: fala, falas: falas };
})(window, document);
