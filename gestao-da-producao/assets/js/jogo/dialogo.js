/* ============================================================
   UAI-FI, dialogo.js
   Caixa de fala com retrato, efeito máquina de escrever, escolhas por
   botão e a MENSAGEM do chefe pelo chat da empresa.
   quem: 'chefe' | 'gestor' | {nome, retrato(canvas|img|dataURI), tag}

   REGRA DURA: o texto entra por textContent, então tag HTML dentro de
   `texto:` aparece LITERAL na tela. Negrito só nos painéis, que usam
   innerHTML (ui.menu, ui.paginas, epilogo, ilustracao).
   ============================================================ */
(function (w, d) {
  "use strict";

  var fila = [], aoTerminar = null, digitando = null, atual = null;
  var elCaixa, elRetrato, elNome, elTexto, elEscolhas;

  function els() {
    elCaixa = d.getElementById("dialogo");
    elRetrato = d.getElementById("dlg-retrato");
    elNome = d.getElementById("dlg-nome");
    elTexto = d.getElementById("dlg-texto");
    elEscolhas = d.getElementById("escolhas");
  }

  /* Retrato do falante. Para o chefe, o AVATAR MUDA COM A SITUAÇÃO:
     f.humor aceita neutro | feliz | empolgado | surpreso | pensativo | triste
     e ainda flip (falando no flip chart) | busto | mensagem. */
  function retratoDe(f) {
    var quem = f.quem;
    if (quem === "chefe") {
      var humor = f.humor || (f.mensagem ? "mensagem" : "neutro");
      var src = w.ChefeArte ? w.ChefeArte.retrato(humor) : null;
      if (!src && w.Sprites.RETRATO_CHEFE) src = w.Sprites.RETRATO_CHEFE.src;
      return { nome: "Leonardo",
               tag: f.mensagem ? "chat da empresa" : "Diretor-Geral", src: src };
    }
    if (quem === "gestor") {
      var av = w.JOGO.state.avatar;
      return { nome: (av && av.nome) || "Você", tag: "você",
               img: av ? w.Sprites.retratoAvatar(w.Arte ? w.Arte.avatarDoJogador(av) : av) : null };
    }
    return { nome: quem.nome || "?", tag: quem.tag || "", img: quem.retrato || (quem.elenco && w.Episodio ? w.Episodio.retrato(quem.elenco) : null) };
  }

  function mostrarFala(f) {
    atual = f;
    var r = retratoDe(f);
    if (r.src || r.img) {
      elRetrato.style.display = "";
      elRetrato.src = r.src ? r.src
        : (r.img.toDataURL ? r.img.toDataURL() : r.img.src);
    } else elRetrato.style.display = "none";
    elNome.innerHTML = w.JOGO.esc(r.nome) +
      (r.tag ? ' <span class="tag">· ' + w.JOGO.esc(r.tag) + "</span>" : "");
    elCaixa.classList.toggle("mensagem", f.mensagem === true);
    elCaixa.classList.add("aberto");
    // typewriter
    var txt = f.texto, i = 0;
    elTexto.textContent = "";
    if (digitando) clearInterval(digitando);
    digitando = setInterval(function () {
      i += 2;
      elTexto.textContent = txt.slice(0, i);
      if (w.AudioJ && i % 6 === 0) w.AudioJ.bleep("fala");
      if (i >= txt.length) { clearInterval(digitando); digitando = null; }
    }, 24);
  }

  function avancar() {
    if (digitando) {                    // 1º toque: completa o texto
      clearInterval(digitando); digitando = null;
      elTexto.textContent = atual.texto;
      return;
    }
    if (fila.length) { mostrarFala(fila.shift()); return; }
    fechar();
    if (aoTerminar) { var cb = aoTerminar; aoTerminar = null; cb(); }
  }

  function fechar() {
    elCaixa.classList.remove("aberto");
    atual = null;
  }

  function falar(falas, cb) {
    if (!elCaixa) els();
    fila = falas.slice();
    aoTerminar = cb || null;
    mostrarFala(fila.shift());
  }

  /* mensagem(texto[, cb][, humor]) — o chefe manda no chat da empresa, com o
     retrato dele e a borda azul do crachá; humor opcional troca a expressão */
  function mensagem(texto, cb, humor) {
    var falas = (typeof texto === "string" ? [texto] : texto).map(function (t) {
      return { quem: "chefe", texto: t, mensagem: true, humor: humor };
    });
    falar(falas, cb);
  }

  function escolher(pergunta, opcoes) {
    if (!elCaixa) els();
    if (pergunta) {
      elCaixa.classList.add("aberto");
      elNome.textContent = "";
      elRetrato.style.display = "none";
      elTexto.textContent = pergunta;
    }
    elEscolhas.innerHTML = "";
    opcoes.forEach(function (o) {
      var b = d.createElement("button");
      b.className = "btn-j" + (o.fantasma ? " fantasma" : "");
      b.textContent = o.rotulo;
      b.onclick = function () {
        elEscolhas.classList.remove("aberto");
        elEscolhas.innerHTML = "";
        fechar();
        if (w.AudioJ) w.AudioJ.bleep("ok");
        o.acao();
      };
      elEscolhas.appendChild(b);
    });
    elEscolhas.classList.add("aberto");
  }

  function aberto() {
    if (!elCaixa) els();
    return elCaixa.classList.contains("aberto") || elEscolhas.classList.contains("aberto");
  }

  function initToque() {
    els();
    elCaixa.addEventListener("pointerdown", function (e) {
      e.stopPropagation();
      if (!elEscolhas.classList.contains("aberto")) avancar();
    });
    d.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && elCaixa.classList.contains("aberto") &&
          !elEscolhas.classList.contains("aberto")) {
        e.preventDefault(); avancar();
      }
    });
  }
  if (d.readyState !== "loading") initToque();
  else d.addEventListener("DOMContentLoaded", initToque);

  w.Dialogo = { falar: falar, escolher: escolher, mensagem: mensagem,
                aberto: aberto, _avancar: avancar };

  /* cena dev (?dev=1): __devDialogo() */
  if (/[?&]dev=1/.test(w.location.search)) {
    w.__devDialogo = function () {
      w.__devEscolhido = false;
      falar([
        { quem: "chefe", texto: "Bem-vindo à UAI-FI. Esta é a primeira fala." },
        { quem: "gestor", texto: "E esta é a segunda, de quem acabou de ser contratado." }
      ], function () {
        w.Dialogo.escolher("Escolha de teste:", [
          { rotulo: "Opção A", acao: function () { w.__devEscolhido = "A"; } },
          { rotulo: "Opção B", acao: function () { w.__devEscolhido = "B"; } }
        ]);
      });
    };
  }
})(window, document);
