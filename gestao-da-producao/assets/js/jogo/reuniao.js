/* ============================================================
   UAI-FI, reuniao.js
   A REUNIÃO DE APROVAÇÃO, o clímax de cada episódio: o dono do setor
   levanta objeções e você responde jogando o que levantou no campo.

   Duas regras que valem a pena ter em mente:

   1. ATENÇÃO, ESTE MOTOR CONSOME cfg.objecoes: cada resposta certa é
      removida da objeção. Quem chama PRECISA reconstruir o array a
      cada tentativa, senão a segunda rodada começa sem cartas. Os
      episódios fazem isso chamando OBJECOES() de novo.
   2. O DEPOIMENTO destravado entra na mesa como carta forte e vale
      mais que um achado comum: é a própria pessoa se contradizendo
      com as palavras dela, e no jogo isso tem de pesar.
   ============================================================ */
(function (w, d) {
  "use strict";

  var Reuniao = {
    iniciar: function (cfg) {
      var barra = 0, pac = cfg.paciencia || 3, idx = 0;
      var objecoes = cfg.objecoes;
      var pag = null;
      /* Entre a resposta certa e a tela seguinte há 1,4 s de reação, e nesse
         intervalo as cartas continuavam clicáveis: o segundo toque na mesma
         carta (o duplo toque de quem usa celular) caía como resposta errada e
         descontava paciência, e duas cartas certas em sequência disparavam a
         vitória duas vezes, com o plano somado duas vezes ao placar. Enquanto
         a reação estiver na tela, a mesa fica travada. */
      var travado = false;
      function travarMesa() {
        travado = true;
        d.getElementById("menu").querySelectorAll("[data-rc]").forEach(function (b) {
          b.disabled = true;
        });
      }

      function cabeca(o) {
        return '<div style="display:flex;gap:10px;align-items:center;margin-bottom:6px">' +
          (cfg.dono.retrato ? '<img src="' + cfg.dono.retrato + '" style="width:clamp(44px,9vmin,64px);' +
            'image-rendering:pixelated;border:2px solid var(--borda);border-radius:8px">' : "") +
          '<div><b class="dourado">' + w.JOGO.esc(cfg.dono.nome) + "</b><br>" +
          '<span class="muted" style="font-size:.85em">' + w.JOGO.esc(cfg.dono.cargo || "") + "</span></div></div>" +
          '<div style="background:var(--card2);border:1px solid var(--borda);border-radius:8px;' +
          'padding:9px 11px;margin-bottom:8px;line-height:1.45">“' + w.JOGO.esc(o.texto) + "”</div>" +
          '<div style="display:flex;gap:10px;align-items:center;margin-bottom:6px">' +
          '<span class="muted" style="font-size:.85em">Convencimento</span>' +
          '<div style="flex:1;height:12px;background:var(--card2);border:1px solid var(--borda);border-radius:7px;overflow:hidden">' +
          '<div id="rc-barra" style="height:100%;width:' + Math.min(100, barra) +
          '%;background:linear-gradient(90deg,var(--ouro),var(--ouro2));transition:width .4s"></div></div>' +
          '<span id="rc-pac" title="paciência de quem decide">' + "🙂".repeat(Math.max(0, pac)) + "</span></div>";
      }

      function tela() {
        travado = false;
        var o = objecoes[idx], s = w.JOGO.state;
        /* Só os achados DESTE episódio entram na mesa: o caderno acumula a
           temporada inteira e sem o filtro o aluno caçaria a resposta entre
           setenta e tantas fichas no episódio 12. */
        var lista = cfg.achados && cfg.achados.length
          ? s.caderno.filter(function (id) { return cfg.achados.indexOf(id) >= 0; })
          : s.caderno;
        var itens = lista.map(function (id) {
          var a = s.achados[id];
          return a ? '<button class="btn-j fantasma item" data-rc="' + id + '">🔎 ' +
                     w.JOGO.esc(a.nome) + "</button>" : "";
        }).filter(function (h) { return !!h; });
        /* a carta forte: o depoimento que esta objeção teme */
        if (o.depoimento && w.Depoimento && w.Depoimento.tem(o.depoimento.id)) {
          itens.unshift('<button class="btn-j fantasma item" data-rc="' + o.depoimento.id +
            '" style="border-left:3px solid var(--azul)">🎥 ' +
            w.JOGO.esc(o.depoimento.rotulo || "O depoimento à câmera") + "</button>");
        }
        // nome de achado quebra em duas linhas: cabem poucos por tela
        var alt = w.JOGO.ui.alturaUtil();
        var fatias = w.JOGO.ui.fatiar(itens, alt < 340 ? 2 : (alt < 460 ? 3 : 4));
        pag = w.JOGO.ui.paginas({
          titulo: null,
          paginas: fatias.map(function (f) {
            return cabeca(o) +
              '<p class="muted" style="margin:0 0 4px;font-size:.85em">Responda com o que você levantou no setor:</p>' +
              f + '<p id="rc-reacao" class="muted" style="margin-top:6px;min-height:1.3em"></p>';
          }),
          aoRender: function () {
            d.getElementById("menu").querySelectorAll("[data-rc]").forEach(function (b) {
              b.onclick = function () { responder(b.getAttribute("data-rc")); };
            });
          }
        });
      }

      function responder(id) {
        if (travado) return;
        var o = objecoes[idx];
        var resp = null, ri = -1;
        // o depoimento primeiro: é carta única e some depois de usada
        if (o.depoimento && id === o.depoimento.id) {
          resp = { ganho: o.depoimento.ganho, reacao: o.depoimento.reacao };
          o.depoimento = null;
        } else {
          for (var i = 0; i < o.respostas.length; i++)
            if (o.respostas[i].ach === id || (o.respostas[i].achs || []).indexOf(id) >= 0) {
              resp = o.respostas[i]; ri = i;
            }
        }
        var reac = d.getElementById("rc-reacao");
        if (resp) {
          travarMesa();
          barra += resp.ganho;
          if (ri >= 0) o.respostas.splice(ri, 1);   // achado certo é consumido
          if (!o.respostas.length) idx++;           // a objeção só cai quando esgota
          if (w.AudioJ) w.AudioJ.bleep("ok");
          reac.innerHTML = "✅ " + w.JOGO.esc(resp.reacao);
          reac.style.color = "var(--verde)";
          setTimeout(function () {
            if (barra >= (cfg.alvo || 100)) {
              w.JOGO.ui.fecharMenu();
              if (w.AudioJ) w.AudioJ.bleep("vitoria");
              cfg.aoVencer();
            } else if (idx >= objecoes.length) {
              perdeu();                              // objeções acabaram sem convencer
            } else tela();
          }, 1400);
        } else {
          pac--;
          if (w.AudioJ) w.AudioJ.bleep("erro");
          reac.innerHTML = "❌ " + w.JOGO.esc(o.errado ||
            "Isso não responde à objeção, e a paciência de quem decide é finita.");
          reac.style.color = "var(--verm)";
          var ce = d.getElementById("rc-pac");
          if (ce) ce.textContent = "🙂".repeat(Math.max(0, pac));
          if (pac <= 0) { travarMesa(); setTimeout(perdeu, 1200); }
        }
      }

      function perdeu() {
        w.JOGO.ui.fecharMenu();
        if (w.AudioJ) w.AudioJ.bleep("derrota");
        cfg.aoPerder();
      }

      tela();
    }
  };

  w.Reuniao = Reuniao;

  /* ---------- dev (?dev=1) ---------- */
  if (/[?&]dev=1/.test(w.location.search)) {
    w.__devReuniao = function () {
      w.__devResultado = null;
      w.Campo.coletar({ id: "dv1", nome: "Achado Alfa", conceito: "conceito A", aula: 1, texto: "texto alfa" });
      w.Campo.coletar({ id: "dv2", nome: "Achado Beta", conceito: "conceito B", aula: 1, texto: "texto beta" });
      Reuniao.iniciar({
        dono: { nome: "Dono de Teste", cargo: "gerência" },
        alvo: 100, paciencia: 3,
        achados: ["dv1", "dv2"],
        objecoes: [
          { texto: "Primeira objeção?", errado: "Não responde.",
            respostas: [{ ach: "dv1", ganho: 50, reacao: "Alfa convence." }] },
          { texto: "Segunda objeção?", errado: "Também não.",
            respostas: [{ ach: "dv2", ganho: 50, reacao: "Beta convence." }] }
        ],
        aoVencer: function () { w.__devResultado = "venceu"; },
        aoPerder: function () { w.__devResultado = "perdeu"; }
      });
    };
  }
})(window, document);
