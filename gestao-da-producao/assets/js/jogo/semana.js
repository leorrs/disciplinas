/* ============================================================
   UAI-FI, semana.js
   SEXTA-FEIRA: o que a decisão de segunda produziu.

   Antes delas, a PREVISÃO (Semana.prever): o aluno diz como o indicador do
   episódio vai fechar, e a sexta confronta a resposta com o que aconteceu.
   Errar a previsão não custa nada: ela existe para ele pensar antes de ver.

   Duas telas. A primeira é o placar antes → depois, com seta e cor
   por indicador. A segunda revela os EFEITOS INVISÍVEIS das mudanças
   aprovadas, que o Plano da Semana escondeu de propósito.

   A conta é aritmética declarativa sobre a linha de base do
   JOGO-UAI-FI.md: o mesmo plano dá sempre o mesmo resultado, e é por
   isso que este painel é testável.
   ============================================================ */
(function (w, d) {
  "use strict";

  function fmt(k, v) {
    var n = (k.casas ? v.toFixed(k.casas) : String(Math.round(v)));
    return n.replace(".", ",") + k.un;
  }

  /* linha de um indicador que se mexeu. Parado não entra na tela, menos o alvo
     do episódio: não ter mexido nele é justamente a notícia. */
  function linha(k, antes, alvo) {
    var subiu = k.v > antes, desceu = k.v < antes;
    if (!subiu && !desceu) {
      return !alvo ? "" : '<div class="kpil"><span>' + w.JOGO.esc(k.rot) + '</span><span>não se mexeu: <b>' +
        fmt(k, k.v) + '</b><span class="muted" style="font-size:.8em"> (meta ' + fmt(k, k.meta) + ")</span></span></div>";
    }
    var bom = (k.melhor === "maior") ? subiu : desceu;
    var seta = subiu ? "▲" : "▼";
    return '<div class="kpil"><span>' + w.JOGO.esc(k.rot) + "</span>" +
      '<span><span class="de">' + fmt(k, antes) + "</span> " + seta +
      ' <span class="pra ' + (bom ? "bom" : "ruim") + '">' + fmt(k, k.v) + "</span>" +
      '<span class="muted" style="font-size:.8em"> (meta ' + fmt(k, k.meta) + ")</span></span></div>";
  }

  /* ---------- a previsão ---------- */
  var OPCOES = ["Pior do que está hoje", "Igual a hoje", "Melhor, mas sem chegar à meta", "Na meta, ou além dela"];

  function prever(cfg, aoPrever) {
    var k = w.Temporada.kpis()[cfg.alvo];
    if (!k) { aoPrever(cfg); return; }
    /* num rejogo, o "hoje" é o de antes deste mesmo plano, como na foto da sexta */
    var velho = (w.JOGO.state.planosDelta || {})[cfg.episodio] || {}, hoje = k.v - (velho[cfg.alvo] || 0);
    w.JOGO.ui.menu('<div class="pag"><h2 class="titulo-pixel pag-tit">🔮 Antes da sexta</h2>' +
      '<p style="margin:0 0 4px">Com este plano, como o indicador <b>' + w.JOGO.esc(k.rot) + "</b> termina a semana? " +
      '<span class="muted">(hoje ' + fmt(k, hoje) + ", meta " + fmt(k, k.meta) + ")</span></p>" +
      '<p class="muted" style="margin:0 0 4px;font-size:.86em">Plano: ' +
      cfg.plano.map(function (m) { return w.JOGO.esc(m.nome); }).join(" · ") + "</p>" +
      OPCOES.map(function (o, i) {
        return '<button class="btn-j fantasma item" data-prev="' + i + '">' + o + "</button>";
      }).join("") + "</div>");
    d.getElementById("menu").querySelectorAll("[data-prev]").forEach(function (b) {
      b.onclick = function () {
        cfg.previsao = +b.getAttribute("data-prev");
        if (w.AudioJ) w.AudioJ.bleep("coleta");
        w.JOGO.ui.fecharMenu();
        aoPrever(cfg);
      };
    });
  }
  function desfecho(k, antes) {
    var maior = k.melhor === "maior";
    if (maior ? k.v < antes : k.v > antes) return 0;
    if (k.v === antes) return 1;
    return (maior ? k.v >= k.meta : k.v <= k.meta) ? 3 : 2;
  }
  function confronto(cfg, k, antes) {
    var foi = desfecho(k, antes), ok = foi === cfg.previsao, s = w.JOGO.state;
    if (!s.previsoes) s.previsoes = {};
    if (!s.previsoes[cfg.episodio]) { s.previsoes[cfg.episodio] = { previu: cfg.previsao, foi: foi }; w.JOGO.save(); }
    return '<p id="sem-prev" style="margin-top:6px;font-size:.88em">🔮 Você previu: <b>' + OPCOES[cfg.previsao].toLowerCase() +
      "</b>. " + (ok ? "Foi o que aconteceu." : "Aconteceu: <b>" + OPCOES[foi].toLowerCase() +
      "</b>. Volte ao cartão de cada mudança e procure o que ela não mexe.") + "</p>";
  }

  /* epilogo(cfg, spec): a história da vitória conta o plano que FOI aprovado.
     Com as três mudanças certas, vale o texto do episódio. Com outro plano, ele
     descreveria medidas que ninguém tomou: aí a tela lista o que entrou e onde
     o indicador parou. O episódio conclui do mesmo jeito (o jogo é obrigatório),
     e o dono do setor aceita um plano novo quando o aluno voltar. */
  function epilogo(cfg, spec) {
    var boas = cfg.mudancas.filter(function (m) { return m.bom; });
    var completo = boas.every(function (m) { return cfg.plano.indexOf(m) >= 0; });
    if (completo) return { completo: true, mudou: spec.mudou, consequencia: spec.consequencia };
    var k = w.Temporada.kpis()[cfg.alvo], ficou = fmt(k, k.v), ver = w.Temporada.veredito(cfg.alvo);
    return {
      completo: false,
      titulo: ver === "bateu" ? "📋 Plano aprovado, com um preço" : "📋 Plano aprovado, meta não atingida",
      mudou: cfg.plano.map(function (m) {
        return "<b>" + w.JOGO.esc(m.nome) + "</b>. " + w.JOGO.esc(m.visivel) + ".";
      }).join("<br>"),
      consequencia: w.JOGO.esc(k.rot) + ": fechou em <b>" + ficou + "</b>, com meta de " + fmt(k, k.meta) + ". " +
        (ver === "bateu" ? "A meta foi batida, mas o quadro de sexta mostrou o que esse caminho cobrou."
          : "O plano foi aprovado, e aprovação não é resultado. Alguma causa que você anotou no setor continua sem resposta.") +
        " O episódio está concluído, e você pode voltar pela pauta e montar outro plano."
    };
  }

  /* abrir(cfg, aoFechar)
     cfg = {episodio, alvo, plano:[mudancas], venceu, semMudanca:{texto, efeitos}, previsao?} */
  function abrir(cfg, aoFechar) {
    var antes = {}, ka, c;
    var aprovado = !!(cfg.venceu && cfg.plano && cfg.plano.length);
    var semAcordo = !!(!cfg.venceu && cfg.semMudanca && cfg.semMudanca.efeitos);
    /* Rejogo ou segunda tentativa: o que ESTE mesmo plano já tinha posto no
       placar sai ANTES da foto do "antes", senão a tela mostra uma semana em
       que nada se mexeu e o placar não soma duas vezes só porque a reversão
       aconteceu no meio. */
    if (aprovado) w.Temporada.reverterPlano(cfg.episodio);
    else if (semAcordo) w.Temporada.reverterPlano(cfg.episodio + "_sem");
    ka = w.Temporada.kpis();
    for (c in ka) antes[c] = ka[c].v;

    /* aprovado, entra o plano; sem acordo, entra só o custo de não mudar */
    if (aprovado) {
      w.Temporada.aplicarPlano(cfg.episodio, cfg.plano);
    } else if (semAcordo) {
      w.Temporada.aplicarPlano(cfg.episodio + "_sem",
        [{ id: "sem_mudanca", efeitos: cfg.semMudanca.efeitos }]);
    }

    var depois = w.Temporada.kpis(), linhas = "";
    for (c in depois) linhas += linha(depois[c], antes[c], c === cfg.alvo);
    if (!linhas) {
      linhas = '<p class="muted">Nenhum indicador se mexeu nesta semana. ' +
               "Isso também é um resultado.</p>";
    }

    var alvo = cfg.alvo ? depois[cfg.alvo] : null;
    var ver = cfg.alvo ? w.Temporada.veredito(cfg.alvo) : "parado";
    var selo = { bateu: "🏆 meta batida", melhorou: "👍 melhorou",
                 piorou: "👎 piorou", parado: "➖ parado" }[ver];
    var corSelo = { bateu: "var(--verde)", melhorou: "var(--ouro2)",
                    piorou: "var(--verm)", parado: "var(--dim)" }[ver];

    var p1 = '<p class="muted" style="margin:0 0 6px;font-size:.86em">' +
      (cfg.venceu
        ? "A mudança entrou na segunda. Este é o quadro de sexta."
        : "Nada mudou nesta semana. Este é o quadro de sexta assim mesmo.") + "</p>" +
      linhas +
      (alvo ? '<p style="margin-top:8px"><b style="color:' + corSelo + '">' + selo +
        '</b> <span class="muted" style="font-size:.85em">· ' + w.JOGO.esc(alvo.rot) +
        ", meta " + fmt(alvo, alvo.meta) + "</span></p>" : "") +
      (alvo && cfg.previsao !== undefined ? confronto(cfg, alvo, antes[cfg.alvo]) : "");

    var invis = (cfg.venceu ? (cfg.plano || []) : [])
      .filter(function (m) { return m.invisivel && m.invisivel.texto; });
    var p2;
    if (invis.length) {
      p2 = '<p class="muted" style="margin:0 0 6px;font-size:.86em">' +
        "O que ninguém pôs no plano, e apareceu assim mesmo:</p>" +
        invis.map(function (m) {
          return '<div style="border:1px solid var(--borda);border-left:3px solid var(--ouro);' +
            'border-radius:8px;padding:9px 11px;margin:6px 0;line-height:1.45">' +
            "<b>" + w.JOGO.esc(m.nome) + "</b><br>" +
            '<span style="color:var(--texto);font-size:.92em">' +
            w.JOGO.esc(m.invisivel.texto) + "</span></div>";
        }).join("");
    } else if (!cfg.venceu && cfg.semMudanca) {
      p2 = '<div style="border:1px solid var(--borda);border-left:3px solid var(--verm);' +
        'border-radius:8px;padding:9px 11px;line-height:1.45">' +
        '<b style="color:var(--verm)">O custo de não ter mudado</b><br>' +
        '<span style="color:var(--texto);font-size:.92em">' +
        w.JOGO.esc(cfg.semMudanca.texto) + "</span></div>";
    } else {
      p2 = '<p class="muted">Nada apareceu fora do previsto nesta semana. ' +
           "Nem sempre há surpresa, e quando não há, foi porque o plano era pequeno o bastante " +
           "para caber inteiro na cabeça de quem fez.</p>";
    }

    var pag = w.JOGO.ui.paginas({
      titulo: "📆 Sexta-feira",
      sub: "O quadro da semana na UAI-FI",
      paginas: [p1, p2],
      rodape: '<button class="btn-j pag-seta" id="sem-ok">Encerrar a semana ▶</button>',
      aoRender: function (i) {
        var b = d.getElementById("sem-ok");
        b.style.display = i === 1 ? "" : "none";
        b.onclick = function () {
          w.JOGO.ui.fecharMenu();
          if (aoFechar) aoFechar();
        };
      }
    });
    return pag;
  }

  w.Semana = { abrir: abrir, prever: prever, epilogo: epilogo };
})(window, document);
