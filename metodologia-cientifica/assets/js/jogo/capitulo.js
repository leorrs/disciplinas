/* ============================================================
   Chrono Método — capitulo.js
   MOTOR DECLARATIVO DE CAPÍTULO.

   O piloto (prólogo, cap01, cap03) escreveu o loop à mão. Da
   temporada completa em diante, cada capítulo é só DADO: este
   módulo monta o cartão de época, a viagem, as cenas de mapa, a
   coleta de evidências, as entrevistas, a montagem do caso nos
   níveis da aula, a Cena da Decisão e o epílogo duplo a partir de uma única spec.

   Formato da spec em docs/superpowers/specs/. Regra de ouro do
   pack: `texto:` de diálogo é escrito com textContent, então NADA
   de tag HTML nas falas.
   ============================================================ */
(function (w) {
  "use strict";

  function ret(av) { return w.Sprites.retratoAvatar(av); }
  function nn(n) { return String(n).padStart(2, "0"); }

  /* refs:[n] do capítulo → "[n] AUTOR (ano)", pela tabela gerada em
     refs_aulas.js (window.MC_REFS, saída do _digest_aula.py). O jogo não lê a
     página da aula em tempo de execução, então o índice sozinho seria mudo.
     A fonte histórica do caso (campo `fonte`) entra por último. */
  function resolverRefs(aula, refs, fonte) {
    var tab = (w.MC_REFS && w.MC_REFS[String(aula)]) || [];
    var out = (refs || []).map(function (r) {
      if (typeof r !== "number") return String(r);
      var e = tab[r - 1];
      return e ? "[" + r + "] " + e.autor + " (" + e.ano + ")" : "[" + r + "]";
    });
    if (fonte) out.push("Fonte histórica: " + fonte);
    return out;
  }

  function montar(E) {
    var CENA_A = E.id + "_a", CENA_B = E.id + "_b";

    /* ---- evidências: a spec usa chaves curtas, o save usa ids únicos ---- */
    var EV = {}, IDS = [];
    Object.keys(E.ev).forEach(function (k) {
      var e = E.ev[k];
      EV[k] = { id: "ev_" + E.id + "_" + k, nome: e.nome, aula: E.aula,
                conceito: e.conceito, sec: e.sec, secTitulo: e.secTitulo, texto: e.texto };
      IDS.push(EV[k].id);
    });
    if (w.Bancada) Object.keys(E.achados).forEach(function (k) {   // o caderno sabe qual bancada refazer
      var a = E.achados[k];
      if (a.bancada && EV[a.ev]) w.Bancada.registrar(EV[a.ev].id, E.id + "_" + k, a.bancada);
    });
    function coletadas() {
      return w.JOGO.state.caderno.filter(function (id) { return IDS.indexOf(id) >= 0; }).length;
    }
    function temEv(k) { return w.Investigacao.tem(EV[k].id); }

    /* ---- falas: "texto" = perito; {q:"chave", t:"..."} = elenco;
            {prof:"..."} = comunicador do professor ---- */
    function normaliza(f) {
      if (typeof f === "string") return { quem: "perito", texto: f };
      if (f.prof) return { quem: "prof", comunicador: true, texto: f.prof, humor: f.humor };
      var p = E.elenco[f.q] || { nome: f.q, tag: "", av: null };
      return { quem: { nome: p.nome, tag: p.tag || "",
                       retrato: p.av ? ret(p.av) : null }, texto: f.t };
    }
    function falar(lista, cb) {
      w.Dialogo.falar((lista || []).map(normaliza), cb || null);
    }

    /* ---- um achado: fala, coleta a evidência e o professor comenta ---- */
    function achar(chave, cb) {
      var a = E.achados[chave];
      if (!a) return;
      if (a.requer && !temEv(a.requer)) { falar(a.trava || ["Ainda não é hora disto."]); return; }
      function guardar(registro) {
        var nova = a.ev && EV[a.ev];
        if (nova && registro) {
          nova = JSON.parse(JSON.stringify(nova));
          nova.registro = registro;
        }
        if (nova && w.Investigacao.coletar(nova) && a.prof) {
          w.Dialogo.comunicador(a.prof, cb || null);
          return;
        }
        if (cb) cb();
      }
      /* A BANCADA (bancada.js): o aluno analisa antes de receber a evidência.
         Quem já tem a evidência (save antigo, revisita) só ouve as falas. */
      var b = a.bancada;
      if (!b || !w.Bancada || !a.ev || temEv(a.ev)) { falar(a.falas, function () { guardar(); }); return; }
      var idB = E.id + "_" + chave;
      if (b.quando === "depois") {
        falar(a.falas, function () { w.Bancada.abrir(idB, b, guardar); });
      } else {
        w.Bancada.abrir(idB, b, function (reg) { falar(a.falas, function () { guardar(reg); }); });
      }
    }

    /* ---- ORIENTAÇÃO: tipo do marcador e o objetivo da vez ----
       Dois buracos que faziam o capítulo parecer um labirinto:
       (a) TODO ponto desenhava o mesmo triângulo dourado, então a porta que
           leva ao outro mapa era idêntica a uma evidência e não havia como
           saber por onde sair;
       (b) `p.coletado` só era marcado nos três capítulos escritos à mão
           (prólogo, cap01, cap03). Nos onze declarativos a evidência já
           recolhida continuava dourada para sempre, e o aluno revisitava o
           mesmo ponto sem saber que já tinha passado por ali.
       O tipo é carimbado uma vez, aqui; o `coletado` é DEDUZIDO do caderno a
       cada quadro, o que também acerta quem recarrega a página no meio. */
    [E.mapaA, E.mapaB].forEach(function (mp) {
      if (!mp || !mp.pontos) return;
      mp.pontos.forEach(function (p) {
        p.tipo = (E.portas && E.portas[p.id]) ? "porta"
          : (p.id === E.decisor.npc ? "pessoa" : "achado");
      });
    });

    function jaColetado(p) {
      var a = E.achados[p.id];
      return !!(a && a.ev && EV[a.ev] && w.Investigacao.tem(EV[a.ev].id));
    }

    function objetivo(m) {
      var esc = w.JOGO.esc;
      var n = coletadas(), tot = IDS.length, i, p;
      var porta = null, sobra = 0, dec = null;
      for (i = 0; i < m.pontos.length; i++) {
        p = m.pontos[i];
        if (p.tipo === "achado") {
          p.coletado = jaColetado(p);
          if (!p.coletado && !p.oculto) sobra++;
        } else if (p.tipo === "porta" && !porta && !p.oculto) porta = p;
      }
      /* NPC também pode guardar evidência (o achado tem o id dele). Sem
         marcador, "converse com fulano" é adivinhação: o aluno vê um boneco
         parado igual a qualquer figurante. */
      for (i = 0; i < m.npcs.length; i++) {
        var np = m.npcs[i];
        if (np.oculto) continue;
        if (np.id === E.decisor.npc) { dec = np; np.tipo = "pessoa"; continue; }
        if (E.achados[np.id]) {
          np.tipo = "pessoa";
          np.feito = jaColetado(np);
          if (!np.feito) sobra++;
        }
      }
      var quem = esc((E.elenco[E.decisor.elenco] || {}).nome || "quem decide");
      var placar = "<b>" + n + " de " + tot + "</b>";

      if (n < tot) {
        if (sobra) {
          return { linha: "🔎 Reúna as evidências: " + placar +
                          ". Examine os marcadores ▼ dourados." };
        }
        if (porta) {
          return { linha: "🔎 Evidências: " + placar +
                          ". Aqui não sobrou nada: siga pela <i>passagem ◆</i>.",
                   alvo: porta.id };
        }
        return { linha: "🔎 Reúna as evidências: " + placar + "." };
      }
      if (!w.JOGO.state.flags[E.id + "_laudo"]) {
        if (dec) {
          return { linha: "📋 Caso completo (" + placar + "). Leve o laudo a <b>" +
                          quem + "</b>.", alvo: E.decisor.npc };
        }
        if (porta) {
          return { linha: "📋 Caso completo. <b>" + quem +
                          "</b> está do outro lado: siga pela <i>passagem ◆</i>.",
                   alvo: porta.id };
        }
      }
      if (dec) {
        return { linha: "🗣️ Laudo fechado. Convença <b>" + quem + "</b>.",
                 alvo: E.decisor.npc };
      }
      if (porta) {
        return { linha: "🗣️ Volte a <b>" + quem + "</b> pela <i>passagem ◆</i>.",
                 alvo: porta.id };
      }
      return { linha: "" };
    }

    /* ---- cenas de mapa ---- */
    function cena(qual) {
      var m = qual === "B" ? E.mapaB : E.mapaA;
      return w.Campanha.cenaMapa({
        mapa: m,
        spawn: m.spawn,
        local: m.local,
        objetivo: objetivo,
        luz: m.luz, musica: m.musica || (qual === "B" ? "tensao" : "epoca"),
        depoisDeDesenhar: m.brilho || null,
        aoEntrar: function () {
          if (qual !== "A") return;
          var fl = E.id + "_chegou";
          if (w.JOGO.state.flags[fl]) return;
          w.JOGO.state.flags[fl] = true; w.JOGO.save();
          if (E.chegada) w.Dialogo.comunicador(E.chegada);
        },
        aoInteragir: function (alvo) {
          var id = alvo.obj.id;
          if (E.portas && E.portas[id]) {
            w.JOGO.trocarCena(E.portas[id] === "B" ? CENA_B : CENA_A);
            return;
          }
          if (id === E.decisor.npc) return encarar();
          achar(id);
        }
      });
    }

    /* ---- o decisor: cobra o caso completo, o laudo e então ouve ---- */
    function encarar() {
      var n = coletadas();
      if (n < IDS.length) {
        falar([{ q: E.decisor.elenco,
                 t: E.gate.incompleto.replace("{n}", n).replace("{total}", IDS.length) }]);
        return;
      }
      if (!w.JOGO.state.flags[E.id + "_laudo"]) {
        falar([{ q: E.decisor.elenco, t: E.gate.pedeLaudo }], tabuleiro);
        return;
      }
      decisao();
    }

    function tabuleiro() {
      w.Investigacao.tabuleiro(E.laudo, function () {
        w.JOGO.state.flags[E.id + "_laudo"] = true; w.JOGO.save();
        falar([{ q: E.decisor.elenco, t: E.gate.posLaudo }], decisao);
      });
    }

    function decisao() {
      var p = E.elenco[E.decisor.elenco];
      w.Decisao.iniciar({
        decisor: { nome: E.decisor.nome || p.nome, cargo: E.decisor.cargo,
                   retrato: p.av ? ret(p.av).toDataURL() : null },
        evidencias: IDS,          // na mesa, só o que foi achado NESTA época
        alvo: 100, credibilidade: E.decisor.credibilidade || 3,
        objecoes: E.objecoes.map(function (o, i) {
          return { id: "o" + i, texto: o.texto, errado: o.errado,
                   respostas: o.respostas.map(function (r) {
                     return { evid: EV[r.ev].id, ganho: r.ganho, reacao: r.reacao };
                   }) };
        }),
        aoVencer: vencer, aoPerder: perder
      });
    }

    function vencer() {
      w.Campanha.concluirCapitulo(E.id);
      w.JOGO.state.capitulo = null;
      if (E.kit && w.JOGO.state.kit.indexOf(E.kit) < 0) w.JOGO.state.kit.push(E.kit);
      w.JOGO.save();
      w.Campanha.epilogo({
        venceu: true, alternativa: E.vitoria.alternativa,
        real: E.vitoria.real, refs: resolverRefs(E.aula, E.vitoria.refs, E.vitoria.fonte)
      }, function () { w.Campanha.voltarDaEpoca(E.viagem ? E.viagem.ano : 2026); });
    }

    function perder() {
      w.Campanha.epilogo({
        venceu: false, alternativa: "", real: E.derrota.real,
        refs: resolverRefs(E.aula, E.derrota.refs, E.derrota.fonte)
      }, function () { w.Dialogo.comunicador(E.derrota.dica, decisao); });
    }

    /* ---- cartão de época + entrada ---- */
    function iniciar() {
      w.JOGO.state.capitulo = E.id; w.JOGO.save();
      if (w.AudioJ) w.AudioJ.bleep("viagem");
      var c = E.cartao;
      w.JOGO.ui.menu(
        '<div style="max-width:560px">' +
        '<div class="portal-ct"></div>' +
        '<p class="muted">' + (E.viagem ? "O Portão do Tempo se abre, a Epoch segura a janela..."
                                        : "Sem viagem desta vez: o caso está aqui, no presente.") + "</p>" +
        '<h2 class="titulo-pixel" style="font-size:1.5em;margin:8px 0">' + w.JOGO.esc(c.titulo) + "</h2>" +
        '<p style="color:var(--ink);font-size:1.1em">' + w.JOGO.esc(c.sub) + "</p>" +
        '<p class="muted" style="margin-top:10px">' + w.JOGO.esc(c.texto) + "</p>" +
        /* a frase do pensador da aula, verbatim do sec-intro: é o vínculo do
           cartão de época com a aula que o capítulo espelha */
        (c.citacao ? '<blockquote style="margin:10px auto 0;max-width:520px;border-left:3px solid var(--ouro);' +
          'padding:4px 10px;text-align:left;color:#dfe5f5;font-style:italic">“' + w.JOGO.esc(c.citacao.texto) +
          '”<br><span class="muted" style="font-style:normal;font-size:.85em">' + w.JOGO.esc(c.citacao.autor) +
          "</span></blockquote>" : "") +
        '<p class="muted" style="margin-top:8px;font-size:.85em">📘 apoio: <b>Aula ' + nn(E.aula) +
        "</b> · " + w.JOGO.esc(E.conceitoChave) + "</p>" +
        '<button class="btn-j" id="ep-entrar" style="margin-top:12px">' + w.JOGO.esc(c.botao) + "</button></div>");
      w.document.getElementById("ep-entrar").onclick = function () {
        w.JOGO.ui.fecharMenu();
        if (!E.viagem) { w.JOGO.trocarCena(CENA_A); return; }
        w.Viagem.iniciar({ ano: E.viagem.ano, lugar: E.viagem.lugar,
                           detalhe: E.viagem.detalhe, destino: CENA_A });
      };
    }

    w.JOGO.registrarCena(CENA_A, cena("A"));
    if (E.mapaB) w.JOGO.registrarCena(CENA_B, cena("B"));
    w.Campanha.registrar({ id: E.id, aula: E.aula, titulo: E.titulo,
                           epoca: E.epoca, iniciar: iniciar });

    /* ?dev=1: a spec fica legível para o teste jogar o capítulo sozinho, e o
       próprio motor confere a coerência do dado (mapa retangular, alvo
       alcançável, evidência coletável, objeção que soma 100). */
    if (/[?&]dev=1/.test(w.location.search)) {
      (w.__caps = w.__caps || {})[E.id] = {
        aula: E.aula, ids: IDS, ev: EV, laudo: E.laudo, kit: E.kit, achados: E.achados,
        cenaA: CENA_A, cenaB: E.mapaB ? CENA_B : null,
        decisor: E.decisor, portas: E.portas || {},
        problemas: conferir(),
        objecoes: E.objecoes.map(function (o) {
          return { respostas: o.respostas.map(function (r) { return EV[r.ev].id; }),
                   ganhos: o.respostas.map(function (r) { return r.ganho; }) };
        })
      };
    }

    function conferir() {
      var p = [], portas = E.portas || {};
      [["A", E.mapaA], ["B", E.mapaB]].forEach(function (par) {
        var q = par[0], m = par[1];
        if (!m) return;
        var L = m.linhas[0].length;
        m.linhas.forEach(function (l, i) {
          if (l.length !== L) p.push(q + ": linha " + i + " com " + l.length + " colunas, esperado " + L);
        });
        function solido(x, y) {
          if (y < 0 || y >= m.linhas.length || x < 0 || x >= L) return true;
          var def = m.legenda[m.linhas[y].charAt(x)];
          return !def || !!def.solido;
        }
        if (solido(m.spawn.x, m.spawn.y)) p.push(q + ": spawn em tile sólido");
        (m.pontos || []).concat(m.npcs || []).forEach(function (o) {
          var livre = [[0, 1], [0, -1], [1, 0], [-1, 0]].some(function (dd) {
            return !solido(o.x + dd[0], o.y + dd[1]);
          });
          if (!livre) p.push(q + ": " + o.id + " (" + o.x + "," + o.y + ") sem vizinho livre");
        });
        (m.pontos || []).forEach(function (o) {
          if (!portas[o.id] && !E.achados[o.id]) p.push(q + ": ponto " + o.id + " sem achado nem porta");
        });
        (m.npcs || []).forEach(function (o) {
          if (o.id !== E.decisor.npc && !E.achados[o.id]) p.push(q + ": npc " + o.id + " sem achado");
        });
      });
      Object.keys(portas).forEach(function (id) {
        var achou = [E.mapaA, E.mapaB].some(function (m) {
          return m && (m.pontos || []).some(function (o) { return o.id === id; });
        });
        if (!achou) p.push("porta " + id + " declarada mas não existe como ponto em nenhum mapa");
      });
      if (E.mapaB && !E.mapaA.pontos.some(function (o) { return portas[o.id] === "B"; })) {
        p.push("A: sem ponto que leve à segunda cena");
      }
      var alvos = {};
      [E.mapaA, E.mapaB].forEach(function (m) {
        if (!m) return;
        (m.pontos || []).concat(m.npcs || []).forEach(function (o) { alvos[o.id] = 1; });
      });
      var usadas = {};
      Object.keys(E.achados).forEach(function (k) {
        var a = E.achados[k];
        if (!alvos[k]) p.push("achado " + k + " não corresponde a nenhum ponto ou npc dos mapas");
        if (a.ev) usadas[a.ev] = 1;
        if (a.ev && !EV[a.ev]) p.push("achado " + k + " aponta evidência inexistente: " + a.ev);
        if (a.requer && !EV[a.requer]) p.push("achado " + k + " exige evidência inexistente: " + a.requer);
      });
      Object.keys(E.ev).forEach(function (k) {
        if (!usadas[k]) p.push("evidência " + k + " não é coletável por nenhum achado");
      });
      var soma = 0;
      E.objecoes.forEach(function (o) {
        o.respostas.forEach(function (r) {
          soma += r.ganho;
          if (!EV[r.ev]) p.push("objeção responde com evidência inexistente: " + r.ev);
        });
      });
      if (soma < 100) p.push("os ganhos das objeções somam " + soma + ", abaixo de 100");
      var nv = E.laudo && E.laudo.niveis;
      if (!nv || nv.length !== 3) p.push("laudo: precisa de 3 níveis em laudo.niveis");
      else nv.forEach(function (n, i) {
        if (!n.chave || !n.titulo) p.push("laudo: nível " + i + " sem chave ou título");
        if (!n.opcoes || n.opcoes.length !== 3) p.push("laudo: nível " + (n.chave || i) + " precisa de 3 opções");
        if (!(n.correta >= 0 && n.correta < (n.opcoes || []).length)) p.push("laudo: índice correto de " + (n.chave || i) + " fora da lista");
      });
      Object.keys(E.ev).forEach(function (k) {
        if (!E.ev[k].sec) p.push("evidência " + k + " sem sec (seção da aula)");
      });
      if (Object.keys(E.ev).length !== 6) p.push("capítulo com " + Object.keys(E.ev).length + " evidências (esperado 6)");
      if (!E.cartao || !E.cartao.citacao) p.push("cartão de época sem a citação do pensador da aula");
      return p;
    }
  }

  w.Capitulo = { montar: montar };
})(window);
