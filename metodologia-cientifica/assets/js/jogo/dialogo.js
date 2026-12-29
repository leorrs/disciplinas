/* ============================================================
   Chrono Método — dialogo.js
   Caixa de diálogo com retratos, efeito máquina-de-escrever,
   escolhas por botão e o "comunicador" do Prof. Leonardo.
   quem: 'prof' | 'perito' | {nome, retrato(canvas|img|dataURI), tag}
   ============================================================ */
(function (w, d) {
  "use strict";

  var fila = [], aoTerminar = null, digitando = null, atual = null;
  var elCaixa, elRetrato, elNome, elTexto, elEscolhas;

  /* `body.falando` conta ao CSS que alguém está falando: é ela que tira o
     d-pad e o botão A da frente da caixa de fala (em celular deitado eles
     ficavam bem em cima do retrato e da última linha do texto). Toda mudança
     de estado da caixa passa por aqui. */
  function sincronizarCorpo() {
    d.body.classList.toggle("falando", aberto());
  }

  function els() {
    elCaixa = d.getElementById("dialogo");
    elRetrato = d.getElementById("dlg-retrato");
    elNome = d.getElementById("dlg-nome");
    elTexto = d.getElementById("dlg-texto");
    elEscolhas = d.getElementById("escolhas");
  }

  /* Retrato do falante. Para o professor, o AVATAR MUDA COM A SITUAÇÃO:
     f.humor aceita neutro | feliz | empolgado | surpreso | pensativo | triste
     (retratos de expressão) e ainda busto | epoch (retratos grandes). */
  function retratoDe(f) {
    var quem = f.quem;
    if (quem === "prof") {
      var humor = f.humor || (f.comunicador ? "epoch" : "neutro");
      var src = w.ProfArte ? w.ProfArte.retrato(humor) : null;
      if (!src && w.Sprites.RETRATO_PROF) src = w.Sprites.RETRATO_PROF.src;
      return { nome: "Prof. Leonardo", tag: f.comunicador ? "comunicador temporal" : "LEAP", src: src };
    }
    if (quem === "perito") {
      var av = w.JOGO.state.avatar;
      return { nome: (av && av.nome) || "Pesquisador", tag: "você",
               img: av ? w.Sprites.retratoAvatar(w.Arte ? w.Arte.avatarDoJogador(av) : av) : null };
    }
    return { nome: quem.nome || "?", tag: quem.tag || "", img: quem.retrato || null };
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
    elCaixa.classList.toggle("comunicador", f.comunicador === true);
    elCaixa.classList.add("aberto");
    sincronizarCorpo();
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
    sincronizarCorpo();
  }

  function falar(falas, cb) {
    if (!elCaixa) els();
    fila = (falas || []).slice();
    aoTerminar = cb || null;
    /* Lista vazia (achado sem falas numa spec, conversa montada por filtro
       que não sobrou nada): não há o que mostrar. Antes mostrarFala(undefined)
       estourava TypeError em `f.quem` e a cena ficava travada sem caixa e sem
       callback; agora fecha limpo e devolve o controle a quem chamou. */
    if (!fila.length) {
      fechar();
      var cb0 = aoTerminar; aoTerminar = null;
      if (cb0) cb0();
      return;
    }
    mostrarFala(fila.shift());
  }

  /* comunicador(texto[, cb][, humor]) — o professor fala do presente, com o
     retrato dele ao lado da máquina; humor opcional troca a expressão */
  function comunicador(texto, cb, humor) {
    var falas = (typeof texto === "string" ? [texto] : texto).map(function (t) {
      return { quem: "prof", texto: t, comunicador: true, humor: humor };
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
        fechar();          // fechar() já sincroniza o body.falando
        if (w.AudioJ) w.AudioJ.bleep("ok");
        o.acao();
      };
      elEscolhas.appendChild(b);
    });
    elEscolhas.classList.add("aberto");
    sincronizarCorpo();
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

  w.Dialogo = { falar: falar, escolher: escolher, comunicador: comunicador,
                aberto: aberto, _avancar: avancar,
                /* só para os testes: a máquina de escrever ainda está
                   digitando a fala atual? O _fala() do _test_jogo.py espera
                   isto virar false antes de ler o texto, em vez de adivinhar
                   pelo texto ter parado de mudar por 180 ms, que sob carga de
                   CPU confundia um engasgo do setInterval com o fim da fala. */
                _digitando: function () { return !!digitando; } };

  /* cena dev (?dev=1): __devDialogo() */
  if (/[?&]dev=1/.test(w.location.search)) {
    w.__devDialogo = function () {
      w.__devEscolhido = false;
      falar([
        { quem: "prof", texto: "Bem-vindo à sala do Projeto Epoch. Esta é a primeira fala." },
        { quem: "perito", texto: "E esta é a segunda, do pesquisador." }
      ], function () {
        w.Dialogo.escolher("Escolha de teste:", [
          { rotulo: "Opção A", acao: function () { w.__devEscolhido = "A"; } },
          { rotulo: "Opção B", acao: function () { w.__devEscolhido = "B"; } }
        ]);
      });
    };
  }
})(window, document);
