/* Escolha do visual e identificação no crachá da UAI-FI. */
(function (w, d) {
  "use strict";

  var ESTILOS_CABELO = ["Raspado", "Careca", "Curto liso", "Curto crespo", "Cacheado",
                        "Longo liso", "Coque", "Tranças", "Afro", "Ondulado"];
  var CORES_CABELO = ["Preto", "Castanho escuro", "Castanho", "Castanho claro",
                      "Loiro", "Branco", "Grisalho", "Ruivo"];
  var av = null, previewTimer = null;

  var CAMPO = 'style="background:var(--card2);border:1px solid var(--borda);color:var(--ink);' +
              'border-radius:8px;padding:10px 12px;font-family:inherit;font-size:1em;width:11em"';

  /* identidade que o aluno já deu ao aplicativo (aluno.js). SÓ LEITURA. */
  function alunoDoApp() {
    try {
      var a = JSON.parse(localStorage.getItem("gp_aluno_v1"));
      return a && a.nome ? { nome: a.nome, matricula: a.matricula } : null;
    } catch (e) { return null; }
  }

  function novoAvatar() {
    return { corpo: "A", pele: 2, cabelo: { estilo: 2, cor: 1 }, hijab: false,
             corHijab: 0, mobilidade: "pe", roupa: "social",
             oculos: false, brinco: false, nome: "" };
  }

  function desenharPreview() {
    var corpo = d.getElementById("ed-boneco");
    if (!corpo) return;
    var ctx = corpo.getContext("2d");
    ctx.clearRect(0, 0, corpo.width, corpo.height);
    var tempo = Date.now() % 4200, anda = tempo >= 1600;
    w.Corpo.montarEm(ctx, av, anda ? "perfil" : "frente", anda ? Math.floor(tempo / 120) % 8 : "parado");
  }

  var ident = { nome: "", matricula: "" };

  function pagEscolha() {
    var botoes = w.Arte.JOGAVEIS.map(function (id, i) {
      var t = w.Arte.TRACOS[id];
      var descricao = t.hijab ? "com hijab" : ESTILOS_CABELO[t.cabelo.estilo] + ", " + CORES_CABELO[t.cabelo.cor];
      if (t.mobilidade === "cadeira") descricao += ", em cadeira de rodas";
      if (t.detalhe) descricao += ", " + t.detalhe;
      return '<button type="button" data-jogavel="' + id + '" aria-label="Visual ' + (i + 1) +
        ', tom de pele ' + (t.pele + 1) + ', ' + descricao + '"></button>';
    }).join("");
    return '<style>' +
      '#ed-elenco{--lado:min(12.5vw,9vh,64px);display:flex;align-items:center;justify-content:center;' +
        'gap:clamp(8px,2vw,24px);margin:6px auto}' +
      '#ed-grade{display:grid;grid-template-columns:repeat(5,var(--lado));gap:clamp(3px,.8vmin,8px)}' +
      '#ed-grade button{width:var(--lado);height:var(--lado);padding:0;overflow:hidden;cursor:pointer;' +
        'border:2px solid var(--ct-int);border-radius:5px;background:#171412}' +
      '#ed-grade canvas{display:block;width:100%;height:100%}' +
      '#ed-grade [aria-pressed=true]{border:3px solid var(--ouro2);box-shadow:0 0 6px var(--ouro)}' +
      '#ed-grade button:focus-visible{outline:2px solid white;outline-offset:1px}' +
      '#ed-elenco figure{margin:0;text-align:center;color:var(--ouro2);font-weight:bold}' +
      '#ed-boneco{display:block;width:calc(var(--lado)*1.85);height:auto;border-radius:8px;' +
        'background:radial-gradient(ellipse at 50% 85%,#364459,#151b28 65%);border:1px solid var(--ct-int)}' +
      '#ed-elenco figcaption{margin-top:4px}' +
      '#ed-traje{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:4px;' +
        'font-weight:normal;font-size:.85em;color:var(--ouro2)}' +
      '#ed-traje button{min-width:28px;min-height:28px;padding:0 6px;cursor:pointer;color:inherit;' +
        'background:#171412;border:1px solid var(--ct-int);border-radius:5px}' +
      '#ed-traje output{min-width:6.5em;text-align:center}' +
      '@media(max-width:440px){#ed-elenco{--lado:12vw;gap:8px}}' +
      '@media(max-height:400px){#ed-elenco{--lado:min(10vw,9vh);margin:2px auto}}' +
      '</style><p class="muted" style="margin:0;text-align:center;font-size:.85em">' +
      'Na cadeira de rodas você tem a mesma velocidade e as mesmas habilidades, sempre.</p>' +
      '<div id="ed-elenco"><div id="ed-grade" role="group" aria-label="Personagens">' + botoes +
      '</div><figure><canvas id="ed-boneco" width="240" height="360" aria-hidden="true"></canvas>' +
      '<figcaption></figcaption>' + (w.Trajes ? '<div id="ed-traje" role="group" aria-label="Roupa">' +
      '<button type="button" data-traje-passo="-1" aria-label="Roupa anterior">◀</button>' +
      '<output aria-live="polite"></output>' +
      '<button type="button" data-traje-passo="1" aria-label="Próxima roupa">▶</button></div>' : '') +
      '</figure></div>';
  }

  function prepararEscolha(raiz) {
    var ids = w.Arte.JOGAVEIS, botoes = raiz.querySelectorAll("[data-jogavel]");
    function selecionar(indice) {
      var id = ids[indice];
      av = Object.assign(novoAvatar(), w.Arte.TRACOS[id], { sprite: id, nome: av.nome, traje: av.traje || "campo" });
      av.roupa = w.Arte.roupaDoJogo(av.roupa);
      botoes.forEach(function (b, i) {
        b.setAttribute("aria-pressed", i === indice ? "true" : "false");
        b.tabIndex = i === indice ? 0 : -1;
      });
      raiz.querySelector("figcaption").textContent = "Visual " + id.slice(3);
      mostrarTraje();
      botoes[indice].focus();
      desenharPreview();
    }
    botoes.forEach(function (b, i) {
      b.onclick = function () { selecionar(i); };
      b.onkeydown = function (ev) {
        var passos = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -5, ArrowDown: 5 };
        if (!(ev.key in passos)) return;
        ev.preventDefault();
        var proximo = i + passos[ev.key];
        // Na última linha incompleta, as setas verticais continuam na mesma coluna.
        if (ev.key === "ArrowDown" && proximo >= ids.length) proximo = i % 5;
        if (ev.key === "ArrowUp" && proximo < 0) proximo = i + 5 * Math.floor((ids.length - 1 - i) / 5);
        selecionar((proximo + ids.length) % ids.length);
      };
    });
    // roupa (Trajes): troca só as cores da roupa do mesmo personagem; fica salva em avatar.traje
    function mostrarTraje() {
      var saida = raiz.querySelector("#ed-traje output");
      if (saida) saida.textContent = w.Trajes.rotulo(av.traje || "campo");
    }
    raiz.querySelectorAll("[data-traje-passo]").forEach(function (b) {
      b.onclick = function () {
        var lista = w.Trajes.nomes(), i = lista.indexOf(av.traje || "campo");
        av.traje = lista[(i + Number(b.getAttribute("data-traje-passo")) + lista.length) % lista.length];
        mostrarTraje();
        desenharPreview();
      };
    });
    if (w.Trajes) w.Trajes.pronta().then(desenharPreview);
    selecionar(ids.indexOf(av.sprite));
    w.Arte.pronta().then(function () {
      botoes.forEach(function (b, i) {
        if (b.isConnected) b.appendChild(w.Sprites.retratoAvatar({sprite: ids[i]}));
      });
    });
  }

  function pagCracha() {
    return '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px">' +
      '<label class="muted">Como te chamam na empresa: <input id="ed-apelido" maxlength="12" ' +
      CAMPO + "></label></div>" +
      '<div style="border-top:1px solid var(--ct-int);padding-top:8px">' +
      '<p class="muted" style="font-size:.82em;margin-bottom:8px">Quem assina a ' +
      '<b>Avaliação de Desempenho</b> no fim da temporada, que é o que você mostra ao professor. ' +
      'Use o nome e a matrícula como estão na UFU.</p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '<label class="muted">Seu nome completo<br><input id="ed-nome" maxlength="60" autocomplete="name" ' +
      CAMPO.replace("width:11em", "width:16em") + "></label>" +
      '<label class="muted">Matrícula<br><input id="ed-matricula" maxlength="20" autocomplete="off" ' +
      CAMPO.replace("width:11em", "width:9em") + "></label></div></div>" +
      '<p class="muted" id="ed-aviso" style="color:var(--verm);display:none;margin-top:6px"></p>';
  }

  function guardarCampos() {
    var ap = d.getElementById("ed-apelido"),
        n = d.getElementById("ed-nome"),
        m = d.getElementById("ed-matricula");
    if (ap) av.nome = ap.value.trim();
    if (n) ident.nome = n.value.trim();
    if (m) ident.matricula = m.value.trim();
  }

  function confirmar() {
    guardarCampos();
    var aviso = d.getElementById("ed-aviso");
    var erro = !av.nome ? "Diga como te chamam na empresa."
             : (ident.nome.length < 5 || ident.nome.indexOf(" ") < 0
                ? "Digite seu nome completo (nome e sobrenome)."
                : (ident.matricula.length < 3 ? "Digite sua matrícula." : ""));
    if (erro) {
      if (!aviso) { pag.ir(pag.cfg.paginas.length - 1); aviso = d.getElementById("ed-aviso"); }
      if (aviso) { aviso.textContent = erro; aviso.style.display = ""; }
      return;
    }
    w.JOGO.state.avatar = av;
    w.JOGO.state.aluno = { nome: ident.nome, matricula: ident.matricula };
    w.JOGO.save();
    if (w.AudioJ) w.AudioJ.bleep("vitoria");
    w.JOGO.ui.fecharMenu();
    w.JOGO.trocarCena("sala");   // o funcionário novo entra pela sala de reuniões
  }

  var pag = null;

  w.JOGO.registrarCena("editor", {
    entrar: function () {
      av = w.JOGO.state.avatar ? JSON.parse(JSON.stringify(w.JOGO.state.avatar)) : novoAvatar();
      var jaTem = w.JOGO.state.aluno || alunoDoApp() || {};
      ident = { nome: jaTem.nome || "", matricula: jaTem.matricula || "" };

      var temElenco = w.Arte && w.Arte.JOGAVEIS.length;
      var paginas = [pagCracha()];
      if (temElenco) {
        av.sprite = w.Arte.JOGAVEIS.indexOf(av.sprite) >= 0 ? av.sprite : w.Arte.JOGAVEIS[0];
        paginas.unshift(pagEscolha());
      }
      pag = w.JOGO.ui.paginas({
        titulo: temElenco ? "Escolha seu visual" : "Seu crachá",
        sub: temElenco ? "A aparência não muda nenhuma habilidade." : "",
        passos: !!temElenco,
        classe: "editor",
        paginas: paginas,
        rodape: '<button class="btn-j pag-seta" id="ed-ok">Começar o expediente ▶</button>',
        aoRender: function (i) {
          var raiz = d.getElementById("menu");
          var ok = d.getElementById("ed-ok");
          ok.style.display = i === paginas.length - 1 ? "" : "none";
          ok.onclick = confirmar;
          if (temElenco && i === 0) prepararEscolha(raiz);
          var ap = d.getElementById("ed-apelido"),
              n = d.getElementById("ed-nome"),
              m = d.getElementById("ed-matricula");
          if (ap) { ap.value = av.nome || ""; ap.oninput = guardarCampos; }
          if (n) { n.value = ident.nome; n.oninput = guardarCampos; }
          if (m) { m.value = ident.matricula; m.oninput = guardarCampos; }
          // trocar de passo não pode perder o que já foi digitado
          var ant = d.getElementById("pag-ant"), prox = d.getElementById("pag-prox");
          if (ant) { var fa = ant.onclick; ant.onclick = function () { guardarCampos(); fa(); }; }
          if (prox) { var fp = prox.onclick; prox.onclick = function () { guardarCampos(); fp(); }; }
        }
      });
      if (temElenco) previewTimer = setInterval(desenharPreview, 120);
    },
    sair: function () {
      if (previewTimer) clearInterval(previewTimer);
      previewTimer = null;
    }
  });

  /* gancho de teste: inofensivo e sempre ativo */
  w.__edAvatar = function () { return av; };
})(window, document);
