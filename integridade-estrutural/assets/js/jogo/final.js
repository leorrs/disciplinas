/* ============================================================
   Chrono Prognóstico — final.js
   TELA FINAL: o relatório de missão do Chrono Prognóstico, emitido
   quando o aluno fecha todos os capítulos.

   Traz o NOME e a MATRÍCULA do aluno (é o que o professor confere),
   o perito, a patente, as épocas estabilizadas e um código de
   verificação derivado desses dados. Imprimível em uma folha.

   O jogo só LÊ `ie_aluno_v1` (identidade do curso); o que ele grava
   fica no próprio save, em `ie_jogo_v1.aluno`.
   ============================================================ */
(function (w, d) {
  "use strict";

  var W = 960, H = 540;
  /* emblema do LEAP (arquivo, não data-URI: só vai para o DOM) */
  var LOGO = (/\/aulas\//.test(w.location.pathname) ? "../" : "") + "assets/img/leap/leap_cor.png";

  /* ---- identidade ---- */
  function alunoDoApp() {
    try {
      var a = JSON.parse(localStorage.getItem("ie_aluno_v1"));
      return a && a.nome ? { nome: a.nome, matricula: a.matricula, disciplina: a.disciplina } : null;
    } catch (e) { return null; }
  }
  function aluno() {
    var s = w.JOGO.state.aluno;
    if (s && s.nome) return s;
    return alunoDoApp();
  }
  var DISC = { grad: "Graduação", posgrad: "Pós-graduação" };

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
               s.concluidos.slice().sort().join(",") + "|epoch";
    var h = djb2(base).toString(36).toUpperCase();
    while (h.length < 8) h = "0" + h;
    return "CF-" + h.slice(0, 4) + "-" + h.slice(4, 8);
  }

  function dataHoje() {
    var dt = new Date();
    return String(dt.getDate()).padStart(2, "0") + "/" +
           String(dt.getMonth() + 1).padStart(2, "0") + "/" + dt.getFullYear();
  }

  /* ---- painel do relatório ---- */
  function corpoHTML() {
    var s = w.JOGO.state, a = aluno();
    var esc = w.JOGO.esc;
    var caps = w.Campanha.CAPITULOS.filter(function (c) {
      return s.concluidos.indexOf(c.id) >= 0;
    });
    var patente = (w.Campanha.PATENTES && w.Campanha.PATENTES[
      Math.min(s.patente, w.Campanha.PATENTES.length - 1)]) || "Perito";

    var ident = a
      ? '<div style="font-size:1.25em;color:#fff;font-weight:700;line-height:1.3">' + esc(a.nome) + "</div>" +
        '<div class="muted" style="font-family:\'IBM Plex Mono\',monospace;letter-spacing:.06em">matrícula ' +
        esc(a.matricula || "—") + (a.disciplina ? " · " + esc(DISC[a.disciplina] || a.disciplina) : "") + "</div>"
      : '<div style="color:var(--verm)">Sem identificação. Informe seu nome e a matrícula para o relatório valer.</div>';

    var linhas = caps.map(function (c) {
      return '<li style="margin:3px 0"><b class="dourado">' + esc(c.titulo) + "</b>" +
             '<span class="muted"> · ' + esc(c.epoca) + "</span></li>";
    }).join("") || '<li class="muted">nenhuma época estabilizada ainda</li>';

    return '<div id="rel-corpo" style="text-align:left;max-width:640px">' +
      '<div style="text-align:center">' +
      '<img src="' + LOGO + '" alt="LEAP" style="width:74px;height:auto;display:block;margin:0 auto 4px">' +
      '<div class="muted" style="letter-spacing:.22em;font-size:.72em">PROJETO EPOCH · LABFALHAS · LEAP/UFU</div>' +
      '<div class="muted" style="font-size:.68em;letter-spacing:.06em">Laboratório de Engenharia Pura e Aplicada · campus Glória</div>' +
      '<h2 class="titulo-pixel" style="font-size:1.35em;margin:6px 0 2px">RELATÓRIO DE MISSÃO</h2>' +
      '<div style="color:var(--verde);font-weight:700;letter-spacing:.1em;font-size:.9em">LINHA DO TEMPO ESTABILIZADA</div>' +
      "</div>" +
      '<div style="border:1px solid var(--ct-int);border-radius:9px;padding:11px 13px;margin:12px 0">' +
      '<div class="muted" style="font-size:.72em;letter-spacing:.14em;margin-bottom:4px">ASSINA O DOSSIÊ</div>' +
      ident +
      '<div class="muted" style="margin-top:7px;font-size:.88em">no campo como ' +
      '<b class="dourado">' + esc((s.avatar && s.avatar.nome) || "perito") + "</b> · " + esc(patente) + "</div></div>" +
      '<div class="muted" style="font-size:.72em;letter-spacing:.14em;margin-bottom:3px">ÉPOCAS ESTABILIZADAS (' +
      caps.length + " de " + w.Campanha.CAPITULOS.length + ")</div>" +
      '<ul style="list-style:none;padding:0;margin:0 0 10px">' + linhas + "</ul>" +
      (s.kit.length ? '<div class="muted" style="font-size:.85em;margin-bottom:10px">🔧 Kit do perito: ' +
        esc(s.kit.join(" · ")) + "</div>" : "") +
      '<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;' +
      'border-top:1px solid var(--ct-int);padding-top:9px;font-size:.85em">' +
      '<span class="muted">emitido em <b>' + dataHoje() + "</b></span>" +
      '<span class="muted">verificação <b class="dourado" style="font-family:\'IBM Plex Mono\',monospace">' +
      codigo() + "</b></span></div>" +
      '<p class="muted" style="font-size:.78em;margin-top:9px;line-height:1.5">Este relatório atesta ' +
      'que você percorreu as épocas depois de fazer a teoria no aplicativo. Com todos os capítulos ' +
      'concluídos, o app emite o certificado do jogo, que vale 25 pontos.</p>' +
      "</div>";
  }

  /* o certificado do jogo pede todos os capítulos, menos o prólogo, que é livre */
  function jogoCompleto() {
    var s = w.JOGO.state;
    return w.Campanha.CAPITULOS.every(function (c) { return !/^cap(0[1-9]|1\d)$/.test(c.id) || s.concluidos.indexOf(c.id) >= 0; });
  }

  /* Na tela o relatório é paginado (nunca rola); no papel ele sai inteiro. */
  function painel() {
    var s = w.JOGO.state, esc = w.JOGO.esc, a = aluno();
    var caps = w.Campanha.CAPITULOS.filter(function (c) {
      return s.concluidos.indexOf(c.id) >= 0;
    });
    var patente = (w.Campanha.PATENTES && w.Campanha.PATENTES[
      Math.min(s.patente, w.Campanha.PATENTES.length - 1)]) || "Perito";

    var ident = a
      ? '<div style="font-size:1.2em;color:#fff;font-weight:700;line-height:1.3">' + esc(a.nome) + "</div>" +
        '<div class="muted" style="font-family:\'IBM Plex Mono\',monospace;letter-spacing:.05em">matrícula ' +
        esc(a.matricula || "—") + (a.disciplina ? " · " + esc(DISC[a.disciplina] || a.disciplina) : "") + "</div>"
      : '<div style="color:var(--verm)">Sem identificação. Informe seu nome e a matrícula para o relatório valer.</div>';

    var p1 = '<div style="text-align:center;color:var(--verde);font-weight:700;letter-spacing:.1em;' +
      'font-size:.9em;margin-bottom:8px">LINHA DO TEMPO ESTABILIZADA</div>' +
      '<div style="border:1px solid var(--ct-int);border-radius:9px;padding:10px 12px">' +
      '<div class="muted" style="font-size:.72em;letter-spacing:.14em;margin-bottom:4px">ASSINA O DOSSIÊ</div>' +
      ident +
      '<div class="muted" style="margin-top:6px;font-size:.88em">no campo como <b class="dourado">' +
      esc((s.avatar && s.avatar.nome) || "perito") + "</b> · " + esc(patente) + "</div></div>" +
      '<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;' +
      'margin-top:8px;font-size:.85em">' +
      '<span class="muted">emitido em <b>' + dataHoje() + "</b></span>" +
      '<span class="muted">verificação <b class="dourado" style="font-family:\'IBM Plex Mono\',monospace">' +
      codigo() + "</b></span></div>";

    var linhas = caps.map(function (c) {
      return '<div style="margin:3px 0;font-size:.88em;line-height:1.35">✔ <b class="dourado">' +
             esc(c.titulo) + '</b><br><span class="muted" style="font-size:.9em">' + esc(c.epoca) + "</span></div>";
    });
    if (!linhas.length) linhas = ['<div class="muted">nenhuma época estabilizada ainda</div>'];
    var cab = '<div class="muted" style="font-size:.72em;letter-spacing:.14em;margin-bottom:3px">' +
      "ÉPOCAS ESTABILIZADAS (" + caps.length + " de " + w.Campanha.CAPITULOS.length + ")</div>";
    var metade = Math.ceil(linhas.length / 2);
    var p2 = cab + linhas.slice(0, metade).join("");
    var p3 = cab + linhas.slice(metade).join("") +
      (s.kit.length ? '<div class="muted" style="font-size:.85em;margin-top:8px">🔧 Kit do perito: ' +
        esc(s.kit.join(" · ")) + "</div>" : "") +
      '<p class="muted" style="font-size:.78em;margin-top:8px;line-height:1.45">Este relatório atesta ' +
      'que você percorreu as épocas depois de fazer a teoria no aplicativo. Com todos os capítulos ' +
      'concluídos, o app emite o certificado do jogo, que vale 25 pontos.</p>';

    w.JOGO.ui.paginas({
      titulo: '<img src="' + LOGO + '" alt="LEAP" style="width:clamp(30px,7vmin,44px);' +
              'height:auto;vertical-align:-.35em;margin-right:8px">RELATÓRIO DE MISSÃO',
      sub: "PROJETO EPOCH · LABFALHAS · LEAP · campus Glória, UFU",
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

  /* formulário de identidade, para quem começou sem informar ou digitou errado */
  function pedirIdentidade() {
    var a = aluno() || {};
    var campo = 'style="background:var(--card2);border:1px solid var(--borda);color:var(--ink);' +
                'border-radius:8px;padding:10px 12px;font-family:inherit;font-size:1em;width:100%"';
    w.JOGO.ui.menu(
      '<div style="text-align:left;max-width:420px">' +
      '<h2 class="titulo-pixel" style="font-size:1.1em">Quem assina o dossiê</h2>' +
      '<p class="muted" style="margin:6px 0 10px;font-size:.88em">Nome e matrícula como estão na UFU. ' +
      'Fica só no save do jogo, não mexe no seu cadastro do aplicativo.</p>' +
      '<label class="muted">Nome completo<input id="rid-nome" maxlength="60" ' + campo + "></label>" +
      '<label class="muted" style="display:block;margin-top:8px">Matrícula<input id="rid-mat" maxlength="20" ' + campo + "></label>" +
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
      w.JOGO.state.aluno = { nome: n, matricula: m };
      w.JOGO.save();
      if (w.AudioJ) w.AudioJ.bleep("ok");
      painel();
    };
  }

  /* imprime o relatório INTEIRO (não o paginado da tela), fora do palco */
  function imprimir() {
    var velho = d.getElementById("impressao");
    if (velho) velho.parentNode.removeChild(velho);
    var box = d.createElement("div");
    box.id = "impressao";
    box.innerHTML = corpoHTML();
    d.body.appendChild(box);
    w.print();
  }

  /* ---- cena: fundo de celebração + o painel por cima ---- */
  var ESTRELAS = [];
  (function () {
    var r = 20260807;
    function n() { r = (r * 1103515245 + 12345) % 2147483648; return r / 2147483648; }
    for (var i = 0; i < 110; i++) {
      ESTRELAS.push({ x: n() * W, y: n() * H, b: 0.3 + n() * 0.7, v: 0.4 + n() * 2 });
    }
  })();

  w.JOGO.registrarCena("final", {
    entrar: function () {
      w.JOGO.ui.hud(false);
      w.JOGO.ui.local("");
      if (w.AudioJ) { w.AudioJ.musica("titulo"); w.AudioJ.bleep("vitoria"); }
      painel();
    },
    sair: function () {
      if (w.AudioJ) w.AudioJ.pararMusica();
      var el = d.getElementById("impressao");
      if (el) el.parentNode.removeChild(el);
    },
    desenhar: function (c, t) {
      var g = c.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#060915"); g.addColorStop(0.65, "#0b1230"); g.addColorStop(1, "#111845");
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      for (var i = 0; i < ESTRELAS.length; i++) {
        var s = ESTRELAS[i];
        c.fillStyle = "rgba(232,235,245," + (s.b * (0.5 + 0.5 * Math.sin(t * s.v + i))) + ")";
        c.fillRect(s.x, s.y, 2, 2);
      }
      // anéis de tempo em repouso, a Epoch desligada
      c.save();
      c.translate(W / 2, H / 2);
      for (var k = 0; k < 5; k++) {
        var rr = 90 + k * 52 + Math.sin(t * 0.5 + k) * 4;
        c.strokeStyle = "rgba(216,162,58," + (0.16 - k * 0.025) + ")";
        c.lineWidth = 2;
        c.beginPath(); c.arc(0, 0, rr, 0, Math.PI * 2); c.stroke();
      }
      c.restore();
    }
  });

  w.Final = { abrir: function () { w.JOGO.trocarCena("final"); }, codigo: codigo, aluno: aluno };
})(window, document);
