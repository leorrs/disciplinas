/* ============================================================
   UAI-FI, final.js
   TELA FINAL: a AVALIAÇÃO DE DESEMPENHO ANUAL, emitida quando o
   aluno fecha todos os episódios da temporada.

   Traz o NOME e a MATRÍCULA (é o que o professor confere), o cargo
   final, as canecas, os episódios encerrados, o PLACAR DA TEMPORADA
   comparando o piloto com o fim, e um código de verificação derivado
   desses dados. Imprimível em uma folha.

   O jogo só LÊ gp_aluno_v1; o que ele grava fica no próprio save.
   ============================================================ */
(function (w, d) {
  "use strict";

  var W = 960, H = 540;

  /* ---- identidade ---- */
  function alunoDoApp() {
    try {
      var a = JSON.parse(localStorage.getItem("gp_aluno_v1"));
      return a && a.nome ? { nome: a.nome, matricula: a.matricula } : null;
    } catch (e) { return null; }
  }
  function aluno() {
    var s = w.JOGO.state.aluno;
    if (s && s.nome) return s;
    return alunoDoApp();
  }

  /* código de verificação: mesma ideia do comprovante do pack (djb2) */
  function djb2(t) {
    var h = 5381;
    for (var i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) >>> 0;
    return h >>> 0;
  }
  function norm(s) { return String(s || "").trim().toLowerCase().replace(/\s+/g, " "); }
  function codigo() {
    var a = aluno() || {}, s = w.JOGO.state;
    var base = norm(a.nome) + "|" + norm(a.matricula) + "|" +
               s.concluidos.slice().sort().join(",") + "|uaifi";
    var h = djb2(base).toString(36).toUpperCase();
    while (h.length < 8) h = "0" + h;
    return "UF-" + h.slice(0, 4) + "-" + h.slice(4, 8);
  }

  function dataHoje() {
    var dt = new Date();
    return String(dt.getDate()).padStart(2, "0") + "/" +
           String(dt.getMonth() + 1).padStart(2, "0") + "/" + dt.getFullYear();
  }

  function cargoAtual() {
    var s = w.JOGO.state;
    return (w.Temporada.CARGOS && w.Temporada.CARGOS[
      Math.min(s.cargo, w.Temporada.CARGOS.length - 1)]) || "Analista";
  }

  function episodiosFeitos() {
    var s = w.JOGO.state;
    return w.Temporada.EPISODIOS.filter(function (e) {
      return s.concluidos.indexOf(e.id) >= 0;
    });
  }

  function identHTML(grande) {
    var a = aluno(), esc = w.JOGO.esc, s = w.JOGO.state;
    if (!a) {
      return '<div style="color:var(--verm)">Sem identificação. Informe seu nome e a matrícula ' +
             "para a avaliação valer.</div>";
    }
    return '<div style="font-size:' + (grande ? "1.25em" : "1.2em") +
      ';color:#fff;font-weight:700;line-height:1.3">' + esc(a.nome) + "</div>" +
      '<div class="muted" style="font-family:\'IBM Plex Mono\',monospace;letter-spacing:.06em">' +
      "matrícula " + esc(a.matricula || "—") + "</div>" +
      '<div class="muted" style="margin-top:6px;font-size:.88em">na empresa como <b class="dourado">' +
      esc((s.avatar && s.avatar.nome) || "gestor") + "</b> · " + esc(cargoAtual()) + "</div>";
  }

  /* ---- o placar da temporada: como a empresa estava e como ficou ---- */
  function placarLinhas() {
    var k = w.Temporada.kpis(), out = [], chave;
    function fmt(i, v) {
      return (i.casas ? v.toFixed(i.casas) : String(Math.round(v))).replace(".", ",") + i.un;
    }
    for (chave in k) {
      var i = k[chave];
      var ver = w.Temporada.veredito(chave);
      var cor = { bateu: "var(--verde)", melhorou: "var(--ouro2)",
                  piorou: "var(--verm)", parado: "var(--dim)" }[ver];
      var seta = i.v === i.base ? "=" : (i.v > i.base ? "▲" : "▼");
      out.push('<div class="kpil"><span>' + w.JOGO.esc(i.rot) + "</span>" +
        '<span><span class="de">' + fmt(i, i.base) + "</span> " + seta +
        ' <b style="color:' + cor + '">' + fmt(i, i.v) + "</b>" +
        '<span class="muted" style="font-size:.8em"> (meta ' + fmt(i, i.meta) + ")</span></span></div>");
    }
    return out;
  }

  var POLITICA = "Esta avaliação atesta que você percorreu os episódios depois de concluir as aulas no aplicativo. " +
    "Com os episódios 01 a 14 fechados, o app emite o certificado do jogo, que vale 25 pontos.";

  /* ---- corpo inteiro, para o papel ---- */
  function corpoHTML() {
    var s = w.JOGO.state, esc = w.JOGO.esc;
    var eps = episodiosFeitos();
    var linhas = eps.map(function (e) {
      return '<li style="margin:3px 0"><b class="dourado">' + esc(e.titulo) + "</b>" +
             '<span class="muted"> · ' + esc(e.setor) + "</span></li>";
    }).join("") || '<li class="muted">nenhum episódio encerrado ainda</li>';

    return '<div id="rel-corpo" style="text-align:left;max-width:640px">' +
      '<div style="text-align:center">' +
      '<div class="muted" style="letter-spacing:.22em;font-size:.72em">UAI-FI TECNOLOGIA · UBERLÂNDIA, MG</div>' +
      '<div class="muted" style="font-size:.68em;letter-spacing:.06em">“Sinal forte, uai.”</div>' +
      '<h2 class="titulo-pixel" style="font-size:1.3em;margin:6px 0 2px">AVALIAÇÃO DE DESEMPENHO ANUAL</h2>' +
      '<div style="color:var(--verde);font-weight:700;letter-spacing:.1em;font-size:.9em">TEMPORADA ENCERRADA</div>' +
      "</div>" +
      '<div style="border:1px solid var(--ct-int);border-radius:9px;padding:11px 13px;margin:12px 0">' +
      '<div class="muted" style="font-size:.72em;letter-spacing:.14em;margin-bottom:4px">QUEM ASSINA</div>' +
      identHTML(true) +
      (s.canecas.length ? '<div class="muted" style="margin-top:6px;font-size:.85em">☕ ' +
        s.canecas.length + " promoção(ões): " + esc(s.canecas.join(" · ")) + "</div>" : "") +
      "</div>" +
      '<div class="muted" style="font-size:.72em;letter-spacing:.14em;margin-bottom:3px">' +
      "EPISÓDIOS ENCERRADOS (" + eps.length + " de " + w.Temporada.EPISODIOS.length + ")</div>" +
      '<ul style="list-style:none;padding:0;margin:0 0 10px">' + linhas + "</ul>" +
      '<div class="muted" style="font-size:.72em;letter-spacing:.14em;margin-bottom:3px">' +
      "A UAI-FI NO PILOTO E NO FIM DA TEMPORADA</div>" +
      placarLinhas().join("") +
      '<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;' +
      'border-top:1px solid var(--ct-int);padding-top:9px;margin-top:10px;font-size:.85em">' +
      '<span class="muted">emitida em <b>' + dataHoje() + "</b></span>" +
      '<span class="muted">verificação <b class="dourado" style="font-family:\'IBM Plex Mono\',monospace">' +
      codigo() + "</b></span></div>" +
      '<p class="muted" style="font-size:.78em;margin-top:9px;line-height:1.5">' + POLITICA + "</p>" +
      "</div>";
  }

  /* ---- na tela o relatório é paginado (nunca rola) ---- */
  function painel() {
    var s = w.JOGO.state, esc = w.JOGO.esc;
    var eps = episodiosFeitos();

    var p1 = '<div style="text-align:center;color:var(--verde);font-weight:700;letter-spacing:.1em;' +
      'font-size:.9em;margin-bottom:8px">TEMPORADA ENCERRADA</div>' +
      '<div style="border:1px solid var(--ct-int);border-radius:9px;padding:10px 12px">' +
      '<div class="muted" style="font-size:.72em;letter-spacing:.14em;margin-bottom:4px">QUEM ASSINA</div>' +
      identHTML(false) +
      (s.canecas.length ? '<div class="muted" style="margin-top:6px;font-size:.85em">☕ ' +
        s.canecas.length + " caneca(s) de promoção</div>" : "") +
      "</div>" +
      '<div class="muted" style="font-size:.72em;letter-spacing:.14em;margin:10px 0 3px">' +
      "EPISÓDIOS ENCERRADOS (" + eps.length + " de " + w.Temporada.EPISODIOS.length + ")</div>" +
      (eps.map(function (e) {
        return '<div style="margin:2px 0;font-size:.86em;line-height:1.3">✔ <b class="dourado">' +
               esc(e.titulo) + "</b></div>";
      }).join("") || '<div class="muted">nenhum episódio encerrado ainda</div>');

    var lin = placarLinhas();
    var meio = Math.ceil(lin.length / 2);
    var cab = '<div class="muted" style="font-size:.72em;letter-spacing:.14em;margin-bottom:3px">' +
      "A UAI-FI NO PILOTO E AGORA</div>";
    var p2 = cab + lin.slice(0, meio).join("");
    var p3 = cab + lin.slice(meio).join("") +
      '<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;' +
      'margin-top:10px;font-size:.85em">' +
      '<span class="muted">emitida em <b>' + dataHoje() + "</b></span>" +
      '<span class="muted">verificação <b class="dourado" style="font-family:\'IBM Plex Mono\',monospace">' +
      codigo() + "</b></span></div>" +
      '<p class="muted" style="font-size:.76em;margin-top:8px;line-height:1.45">' + POLITICA + "</p>";

    w.JOGO.ui.paginas({
      titulo: "AVALIAÇÃO DE DESEMPENHO",
      sub: "UAI-FI Tecnologia · Uberlândia, MG",
      paginas: [p1, p2, p3],
      rodape: '<button class="btn-j pag-seta" id="rel-imprimir">🖨️ Imprimir</button>' +
              '<button class="btn-j fantasma pag-seta" id="rel-id">✏️ Corrigir</button>' +
              '<button class="btn-j fantasma pag-seta" id="rel-voltar">Sair</button>' +
              (jogoCompleto() ? '<a class="btn-j pag-seta" href="comprovante.html#cert-jogo" style="text-decoration:none">🎓 Certificado</a>' : ""),
      aoRender: function () {
        d.getElementById("rel-imprimir").onclick = imprimir;
        d.getElementById("rel-id").onclick = pedirIdentidade;
        d.getElementById("rel-voltar").onclick = function () {
          w.JOGO.ui.fecharMenu();
          w.JOGO.trocarCena("sala");
        };
      }
    });
  }

  /* o certificado do jogo pede todos os episódios, menos o piloto, que é livre */
  function jogoCompleto() {
    var s = w.JOGO.state;
    return w.Temporada.EPISODIOS.every(function (c) { return !/^ep(0[1-9]|1\d)$/.test(c.id) || s.concluidos.indexOf(c.id) >= 0; });
  }

  /* formulário de identidade, para quem começou sem informar ou digitou errado */
  function pedirIdentidade() {
    var a = aluno() || {};
    var campo = 'style="background:var(--card2);border:1px solid var(--borda);color:var(--ink);' +
                'border-radius:8px;padding:10px 12px;font-family:inherit;font-size:1em;width:100%"';
    w.JOGO.ui.menu(
      '<div style="text-align:left;max-width:420px">' +
      '<h2 class="titulo-pixel" style="font-size:1.1em">Quem assina a avaliação</h2>' +
      '<p class="muted" style="margin:6px 0 10px;font-size:.88em">Nome e matrícula como estão na UFU. ' +
      "Fica só no save do jogo, não mexe no seu cadastro do aplicativo.</p>" +
      '<label class="muted">Nome completo<input id="rid-nome" maxlength="60" ' + campo + "></label>" +
      '<label class="muted" style="display:block;margin-top:8px">Matrícula<input id="rid-mat" maxlength="20" ' +
      campo + "></label>" +
      '<p class="muted" id="rid-aviso" style="color:var(--verm);display:none;margin-top:6px"></p>' +
      '<div style="text-align:center;margin-top:12px">' +
      '<button class="btn-j" id="rid-ok">Salvar</button> ' +
      '<button class="btn-j fantasma" id="rid-cancel">Cancelar</button></div></div>');
    d.getElementById("rid-nome").value = a.nome || "";
    d.getElementById("rid-mat").value = a.matricula || "";
    d.getElementById("rid-cancel").onclick = painel;
    d.getElementById("rid-ok").onclick = function () {
      var n = d.getElementById("rid-nome").value.trim();
      var m = d.getElementById("rid-mat").value.trim();
      var av = d.getElementById("rid-aviso");
      var erro = (n.length < 5 || n.indexOf(" ") < 0) ? "Digite seu nome completo (nome e sobrenome)."
               : (m.length < 3 ? "Digite sua matrícula." : "");
      if (erro) { av.textContent = erro; av.style.display = ""; return; }
      /* grava SÓ no save do jogo: gp_aluno_v1 é do aluno.js, e escrever nele
         dispararia o zeramento anti-compartilhamento do pack */
      w.JOGO.state.aluno = { nome: n, matricula: m };
      w.JOGO.save();
      if (w.AudioJ) w.AudioJ.bleep("ok");
      painel();
    };
  }

  /* imprime a avaliação INTEIRA (não a paginada da tela), fora do palco */
  function imprimir() {
    var velho = d.getElementById("impressao");
    if (velho) velho.parentNode.removeChild(velho);
    var box = d.createElement("div");
    box.id = "impressao";
    box.innerHTML = corpoHTML();
    d.body.appendChild(box);
    w.print();
  }

  /* ---- cena: a fachada da UAI-FI de dia, e o painel por cima ---- */
  var JANELAS = [];
  (function () {
    var r = 20260815;
    function n() { r = (r * 1103515245 + 12345) % 2147483648; return r / 2147483648; }
    for (var lin = 0; lin < 2; lin++) {
      for (var col = 0; col < 10; col++) {
        JANELAS.push({ x: 232 + col * 50, y: 292 + lin * 48, f: n() * 6 });
      }
    }
  })();

  w.JOGO.registrarCena("final", {
    entrar: function () {
      w.JOGO.ui.hud(false);
      w.JOGO.ui.local("");
      if (w.AudioJ) { w.AudioJ.musica("titulo"); w.AudioJ.bleep("promocao"); }
      painel();
    },
    sair: function () {
      if (w.AudioJ) w.AudioJ.pararMusica();
      var el = d.getElementById("impressao");
      if (el) el.parentNode.removeChild(el);
    },
    desenhar: function (c, t) {
      /* de dia, ao contrário da tela de título: a temporada acabou bem */
      var g = c.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#2b3a48"); g.addColorStop(0.6, "#54534a"); g.addColorStop(1, "#7a6a4a");
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = "#2a2419"; c.fillRect(0, 420, W, H - 420);
      c.fillStyle = "#3d372c"; c.fillRect(210, 262, 540, 158);
      c.fillStyle = "#332d24"; c.fillRect(210, 262, 540, 15);
      for (var j = 0; j < JANELAS.length; j++) {
        var q = JANELAS[j];
        c.fillStyle = "rgba(232,184,123," + (0.35 + 0.25 * Math.sin(t * 0.6 + q.f)).toFixed(3) + ")";
        c.fillRect(q.x, q.y, 32, 30);
      }
      c.fillStyle = "#e8b87b"; c.fillRect(440, 372, 52, 48);
      c.strokeStyle = "#5a4c36"; c.lineWidth = 4;
      c.beginPath(); c.moveTo(240, 262); c.lineTo(240, 228); c.stroke();
      for (var k = 1; k <= 3; k++) {
        var a = 0.25 + 0.75 * Math.max(0, Math.sin(t * 1.4 - k * 0.5));
        c.strokeStyle = "rgba(232,184,123," + a.toFixed(3) + ")";
        c.lineWidth = 3;
        c.beginPath(); c.arc(240, 224, k * 11, -Math.PI * 0.82, -Math.PI * 0.18); c.stroke();
      }
    }
  });

  w.Final = { abrir: function () { w.JOGO.trocarCena("final"); }, codigo: codigo, aluno: aluno };
  /* gancho de teste, inofensivo e sempre ativo */
  w.__finalImprimir = imprimir;
})(window, document);
