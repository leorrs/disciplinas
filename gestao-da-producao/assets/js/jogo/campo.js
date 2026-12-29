/* ============================================================
   UAI-FI, campo.js
   O CADERNO DE CAMPO: achados coletados no setor e o DIAGNÓSTICO em
   três níveis, sintoma → causa → alavanca.

   O diagnóstico é ensino, não punição: errar não custa nada além do
   tempo, e a mensagem de erro explica a diferença entre os três
   níveis em vez de só dizer que está errado.
   ============================================================ */
(function (w, d) {
  "use strict";

  /* ---------- achados / caderno de campo ---------- */
  function coletar(ac) {
    var s = w.JOGO.state;
    if (s.caderno.indexOf(ac.id) >= 0) return false;
    s.caderno.push(ac.id);
    var limpo = {};
    for (var k in ac) if (k !== "bancada") limpo[k] = ac[k];   // a bancada é do episódio, não do save
    s.achados[ac.id] = limpo;
    w.JOGO.save();
    w.JOGO.ui.badgeCaderno();
    w.JOGO.ui.toast("🔎 Achado: <b>" + w.JOGO.esc(ac.nome) + "</b>");
    if (w.AudioJ) w.AudioJ.bleep("coleta");
    return true;
  }
  /* analisar(ac, antes, depois) — se o achado tem bancada, o aluno trabalha sobre ele antes de
     recebê-lo. `antes` e `depois` são funções que recebem o que vem a seguir (as falas do achado).
     Sair da bancada no meio não entrega nada: o ponto continua no mapa. */
  function analisar(ac, falar, coletado) {
    var b = ac.bancada;
    function guardar(registro) {
      if (registro) ac.registro = registro;
      coletar(ac);
      if (coletado) coletado();
    }
    if (!b || tem(ac.id)) { falar(function () { guardar(""); }); return; }
    if (b.quando === "depois") falar(function () { w.Bancada.abrir(ac.id, b, guardar); });
    else w.Bancada.abrir(ac.id, b, function (r) { falar(function () { guardar(r); }); });
  }
  function tem(id) { return w.JOGO.state.caderno.indexOf(id) >= 0; }
  function achado(id) { return w.JOGO.state.achados[id]; }

  /* O caderno acumula 5 a 7 achados por episódio: entram DOIS por tela,
     porque cada um leva nome, texto e conceito, e nada rola. */
  function abrirCaderno(pagina) {
    var s = w.JOGO.state;
    var itens = s.caderno.map(function (id) {
      var e = s.achados[id];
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
      itens = ['<p class="muted">Nenhum achado ainda. Toque nos marcadores ▼ do setor e converse com o pessoal. A porta de saída é a seta verde, com o nome sempre à mostra.</p>'];
    }
    var pag = w.JOGO.ui.caber({
      titulo: "📓 Caderno de campo",
      sub: (s.avatar ? w.JOGO.esc(s.avatar.nome) + " · " : "") + "cargo: <b class='dourado'>" +
           ((w.Temporada && w.Temporada.CARGOS) ? w.Temporada.CARGOS[s.cargo] : "-") + "</b>" +
           (s.canecas.length ? " · " + s.canecas.length + " caneca(s)" : ""),
      rodape: (w.Bancada ? w.Bancada.botaoDuvidas() : "") + '<button class="btn-j pag-seta" id="cad-fechar">Fechar</button>',
      aoRender: function () {
        if (w.Bancada) w.Bancada.ligarBotoes(function () { abrirCaderno(pag.atual()); });
        d.getElementById("cad-fechar").onclick = function () { w.JOGO.ui.fecharMenu(); };
      }
    }, itens, w.JOGO.ui.alturaUtil() < 380 ? 1 : 2);
    if (pagina > 0) pag.ir(pagina);   // voltou de uma bancada refeita
  }

  /* ---------- diagnóstico do setor ----------
     Um NÍVEL por tela (sintoma → causa → alavanca): cabe sem rolagem e força
     o aluno a percorrer a cadeia na ordem, que é o hábito que a disciplina
     inteira quer instalar. */
  function diagnostico(caso, aoResolver) {
    var sel = { sintoma: -1, causa: -1, alavanca: -1 };
    var COLS = [["sintoma", "O SINTOMA", "o que o número mostra"],
                ["causa", "A CAUSA", "o que produz esse número"],
                ["alavanca", "A ALAVANCA", "onde a sua mão alcança"]];
    var pag = null;

    function corpo(k) {
      var chave = COLS[k][0];
      var html = '<p style="color:var(--ouro2);font-weight:700;margin:0 0 2px">' + COLS[k][1] +
        ' <span class="muted" style="font-weight:400;font-size:.85em">· ' + COLS[k][2] + "</span></p>";
      caso[chave].forEach(function (op, i) {
        var on = sel[chave] === i;
        html += '<button class="btn-j fantasma item" data-diag="' + chave + '" data-i="' + i + '"' +
          (on ? ' style="border-color:var(--ouro);color:var(--ouro2)"' : "") + ">" +
          (on ? "◉ " : "○ ") + w.JOGO.esc(op) + "</button>";
      });
      html += '<p class="muted" id="diag-aviso" style="display:none;color:var(--verm);margin-top:6px;font-size:.85em"></p>';
      return html;
    }

    function fechar() {
      var aviso = d.getElementById("diag-aviso");
      if (sel.sintoma < 0 || sel.causa < 0 || sel.alavanca < 0) {
        var falta = sel.sintoma < 0 ? 0 : (sel.causa < 0 ? 1 : 2);
        pag.ir(falta);
        aviso = d.getElementById("diag-aviso");
        aviso.textContent = "Escolha uma opção neste nível antes de fechar o diagnóstico.";
        aviso.style.display = "";
        return;
      }
      var ok = sel.sintoma === caso.corretas.sintoma &&
               sel.causa === caso.corretas.causa &&
               sel.alavanca === caso.corretas.alavanca;
      if (!ok) {
        if (w.AudioJ) w.AudioJ.bleep("erro");
        aviso.textContent = "O diagnóstico não fecha com o seu caderno. Reveja: o sintoma é o que o NÚMERO mostra, a causa é o que PRODUZ o número, e a alavanca é onde a sua MÃO alcança.";
        aviso.style.display = "";
        return;
      }
      if (w.AudioJ) w.AudioJ.bleep("vitoria");
      w.JOGO.ui.fecharMenu();
      aoResolver();
    }

    pag = w.JOGO.ui.paginas({
      titulo: "🧩 Diagnóstico do setor",
      sub: "Ligue o número que você viu à causa que o produz e ao ponto onde dá para mexer.",
      passos: true,
      paginas: [corpo(0), corpo(1), corpo(2)],
      rodape: '<button class="btn-j pag-seta" id="diag-ok">Fechar o diagnóstico ▶</button>',
      aoRender: function () {
        d.getElementById("menu").querySelectorAll("[data-diag]").forEach(function (b) {
          b.onclick = function () {
            var i = pag.atual();
            sel[b.getAttribute("data-diag")] = +b.getAttribute("data-i");
            if (w.AudioJ) w.AudioJ.bleep("ok");
            pag.cfg.paginas = [corpo(0), corpo(1), corpo(2)];
            if (i < 2) pag.ir(i + 1); else pag.render();
          };
        });
        var fim = d.getElementById("diag-ok");
        fim.onclick = fechar;
        /* só aparece com todos os níveis respondidos: na primeira página ele convidava a encerrar cedo */
        fim.style.display = Object.keys(sel).every(function (n) { return sel[n] >= 0; }) ? "" : "none";
      }
    });
  }

  w.Campo = { coletar: coletar, analisar: analisar, tem: tem, achado: achado,
              abrirCaderno: abrirCaderno, diagnostico: diagnostico };

  /* ---------- dev (?dev=1) ---------- */
  if (/[?&]dev=1/.test(w.location.search)) {
    w.__devDiagnostico = function () {
      w.__devDiag = false;
      diagnostico({
        sintoma:  ["Sintoma errado", "Sintoma certo", "Outro errado"],
        causa:    ["Causa certa", "Errada", "Errada 2"],
        alavanca: ["Errada", "Errada 2", "Alavanca certa"],
        corretas: { sintoma: 1, causa: 0, alavanca: 2 }
      }, function () { w.__devDiag = true; });
    };
  }
})(window, document);
