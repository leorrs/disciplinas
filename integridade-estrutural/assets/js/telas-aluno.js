/* ============================================================
   IEAula — o modo aluno do modelo de aula em telas (06/12/2026).
   Uma tela por vez, e a tela segue a narração: o trecho atual do GPNarration
   decide qual tela aparece. Regras (desenho, seção 5.2.1):
     · para a frente, só até o primeiro trecho não ouvido; para trás, livre;
     · numa previsão sem resposta a narração é segurada e a aula não avança;
     · cada .passo com narração aparece quando o trecho dele chega;
     · sem narração (aparelho sem voz e sem MP3 publicado), a navegação é livre.
   Ordem na página: IEAula.limparEscutaAntiga(v) → GPNarration.init({rolar:false})
   → IEAula.iniciar().
   Guarda: ie_previsoes_v1 = {"<aula>": {"<id>": "<resposta>"}} e ie_lastsec_v1
   no formato que o hub lê para o "Retomar".
   ============================================================ */
(function (w, d) {
  "use strict";
  var N = 0, telas = [], segs = [], telaDoSeg = [], primeiroSeg = [], ativa = -1, retido = false;

  function numeroDaAula() {
    var m = (location.pathname || "").match(/aula(\d{1,2})/i);
    return m ? +m[1] : (+d.body.getAttribute("data-aula") || 0);
  }
  function ler(chave) { try { return JSON.parse(localStorage.getItem(chave)); } catch (e) { return null; } }
  function gravar(chave, v) { try { localStorage.setItem(chave, JSON.stringify(v)); } catch (e) {} }
  function objeto(v) { return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }

  /* A aula refeita troca a posição de todos os trechos, e a escuta é guardada por posição:
     a escuta da versão anterior é descartada uma vez. A conclusão (ie_progresso_v1) fica. */
  function limparEscutaAntiga(versao) {
    var n = numeroDaAula(), chave = "ie_audio_versao_a" + n, atual = null;
    try { atual = localStorage.getItem(chave); } catch (e) { return; }
    if (atual === versao) { return; }
    try {
      ["ie_audio_idx_a", "ie_audio_heard_a", "ie_audio_done_a"].forEach(function (k) { localStorage.removeItem(k + n); });
      localStorage.setItem(chave, versao);
    } catch (e) {}
  }

  function previsoes() { return objeto(objeto(ler("ie_previsoes_v1"))[N]); }
  function guardarPrevisao(id, valor) {
    var tudo = objeto(ler("ie_previsoes_v1"));
    tudo[N] = objeto(tudo[N]); tudo[N][id] = valor;
    gravar("ie_previsoes_v1", tudo);
  }

  function narr() { return w.GPNarration; }
  function teto() {
    var g = narr();
    return g && g.primeiroNaoOuvido ? g.primeiroNaoOuvido() : Infinity;
  }
  function livre() { return teto() === Infinity; }

  function ePrevisao(k) { return telas[k].getAttribute("data-tela") === "previsao"; }
  /* a primeira previsão sem resposta antes da tela k, ou -1 */
  function bloqueio(k) {
    var p = previsoes(), j;
    for (j = 0; j < k; j++) { if (ePrevisao(j) && p[telas[j].id] == null) { return j; } }
    return -1;
  }
  function pedir(k) {
    var aviso = telas[k].querySelector(".pede");
    if (aviso) { aviso.hidden = false; }
  }

  function pintarPrevisao(tela) {
    var v = previsoes()[tela.id], feito = v != null;
    tela.classList.toggle("respondida", feito);
    Array.prototype.forEach.call(tela.querySelectorAll("button.opcao"), function (b) {
      b.setAttribute("aria-pressed", String(feito && b.getAttribute("data-valor") === v));
    });
    var campo = tela.querySelector("input.resposta");
    if (campo && feito) { campo.value = v; }
    var ok = tela.querySelector(".registrada");
    if (ok) { ok.hidden = !feito; }
    if (feito) { var aviso = tela.querySelector(".pede"); if (aviso) { aviso.hidden = true; } }
  }
  function responder(tela, valor) {
    if (valor === "" || valor == null) { return; }
    guardarPrevisao(tela.id, String(valor));
    pintarPrevisao(tela);
    navegacao();
    if (retido) { retido = false; if (narr()) { narr().play(); } }
  }

  function fechamento(tela) {
    var alvo = tela.querySelector("[data-minhas-previsoes]"), p = previsoes(), html = "";
    if (!alvo) { return; }
    function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
    telas.forEach(function (t) {
      if (t.getAttribute("data-tela") !== "previsao") { return; }
      var perg = t.querySelector(".pergunta"), un = t.querySelector(".unidade");
      var rev = d.querySelector('.tela[data-revela="' + t.id + '"] .fato');
      var minha = p[t.id] == null ? "sem resposta" : p[t.id] + (un ? " " + un.textContent : "");
      html += '<div class="minha-previsao"><p class="pergunta">' + esc(perg ? perg.textContent : "") + "</p>" +
        "<p><b>Você previu:</b> " + esc(minha) + "</p>" +
        (rev ? "<p><b>O que aconteceu:</b> " + esc(rev.textContent) + "</p>" : "") + "</div>";
    });
    if (html) { alvo.innerHTML = html; }
  }

  function desfecho(tela) {
    var c = tela.querySelector('[data-comp="desfecho"]');
    if (!c) { return; }
    var feitos = objeto(ler("ie_jogo_v1")).concluidos;
    var ok = Array.isArray(feitos) && feitos.indexOf(c.getAttribute("data-capitulo")) >= 0;
    c.querySelector(".trancado").hidden = ok;
    c.querySelector(".aberto").hidden = !ok;
  }

  function navegacao() {
    var ant = d.querySelector(".tela-ant"), prox = d.querySelector(".tela-prox");
    if (ant) { ant.disabled = ativa <= 0; }
    if (prox) {
      var fim = ativa >= telas.length - 1;
      prox.disabled = fim || (!livre() && bloqueio(ativa + 1) < 0 && primeiroSeg[ativa + 1] > teto());
    }
  }

  /* mostra a tela k; os passos narrados aparecem até o trecho idx (ou até onde já se ouviu) */
  function mostrar(k, idx) {
    var visto = Math.max(idx == null ? -1 : idx, livre() ? Infinity : teto() - 1);
    telas.forEach(function (t, i) { t.classList.toggle("ativa", i === k); });
    segs.forEach(function (s, i) {
      if (telaDoSeg[i] === k && s.classList.contains("passo")) { s.classList.toggle("on", i <= visto); }
    });
    var mudou = k !== ativa;
    ativa = k;
    var tela = telas[k], tipo = tela.getAttribute("data-tela");
    if (tipo === "fechamento") { fechamento(tela); }
    if (tipo === "desfecho") { desfecho(tela); }
    var cont = d.querySelector(".tela-cont"), barra = d.querySelector("[data-prog]");
    if (cont) { cont.textContent = (k + 1) + " de " + telas.length; }
    if (barra) { barra.style.width = ((k + 1) / telas.length * 100) + "%"; }
    navegacao();
    if (!mudou) { return; }
    try { history.replaceState(null, "", "#" + tela.id); } catch (e) {}
    var ls = objeto(ler("ie_lastsec_v1"));
    ls[N] = tela.id; ls.__last = { a: N, sec: tela.id };
    gravar("ie_lastsec_v1", ls);
    d.querySelectorAll(".video-ex video").forEach(function (v) { if (!v.paused) { v.pause(); } });
    if (w.IETelas) { w.IETelas.ativar(tela); }
    if (tela.scrollIntoView) { w.scrollTo(0, 0); }
  }

  /* troca de trecho pedida pela narração (tocar) ou pelos botões dela (navegar) */
  function aoTrecho(ev) {
    var k = telaDoSeg[ev.detail.idx], b;
    if (k == null) { return; }
    b = bloqueio(k);
    if (b >= 0) {
      ev.preventDefault();
      if (ev.detail.origem === "tocar") { retido = true; }
      mostrar(b, primeiroSeg[b]); pedir(b);
      return;
    }
    mostrar(k, ev.detail.idx);
  }

  function irParaTrecho(i) {
    var g = narr(), k = telaDoSeg[i], b = bloqueio(k);
    if (b >= 0) { mostrar(b, primeiroSeg[b]); if (b !== k) { pedir(b); } return; }
    if (livre() || !g || !g.irPara) { mostrar(k, Infinity); return; }
    if (g.atual() === i) { mostrar(k, i); return; }      /* a narração já está nesse trecho: não há evento */
    g.irPara(i);
  }
  function irParaTela(id) {
    var alvo = d.getElementById(id), tela = alvo && alvo.closest ? alvo.closest(".tela") : null;
    var k = telas.indexOf(tela);
    if (k >= 0) { irParaTrecho(primeiroSeg[k]); }
  }
  function passo(delta) {
    var k = ativa + delta;
    if (k < 0 || k >= telas.length) { return; }
    if (delta > 0 && ePrevisao(ativa) && previsoes()[telas[ativa].id] == null) { pedir(ativa); return; }
    irParaTrecho(primeiroSeg[k]);
  }

  function iniciar() {
    N = numeroDaAula();
    telas = Array.prototype.slice.call(d.querySelectorAll(".tela"));
    if (!telas.length) { return; }
    segs = Array.prototype.filter.call(d.querySelectorAll("[data-narrate]"), function (el) {
      return (el.getAttribute("data-narrate") || el.textContent || "").trim();
    });
    telaDoSeg = segs.map(function (s) { return telas.indexOf(s.closest(".tela")); });
    primeiroSeg = telas.map(function (t, k) { return telaDoSeg.indexOf(k); });

    telas.forEach(function (tela) {
      if (tela.getAttribute("data-tela") === "desfecho") { desfecho(tela); }
      if (tela.getAttribute("data-tela") !== "previsao") { return; }
      pintarPrevisao(tela);
      Array.prototype.forEach.call(tela.querySelectorAll("button.opcao"), function (b) {
        b.addEventListener("click", function () { responder(tela, b.getAttribute("data-valor")); });
      });
      var campo = tela.querySelector("input.resposta"), reg = tela.querySelector(".registrar");
      if (campo && reg) {
        reg.addEventListener("click", function () { responder(tela, campo.value.trim()); });
        campo.addEventListener("keydown", function (e) {
          e.stopPropagation();
          if (e.key === "Enter") { responder(tela, campo.value.trim()); }
        });
      }
    });

    d.addEventListener("gp-narracao-trecho", aoTrecho);
    d.addEventListener("mc-audio-final", navegacao);
    var ant = d.querySelector(".tela-ant"), prox = d.querySelector(".tela-prox");
    if (ant) { ant.addEventListener("click", function () { passo(-1); }); }
    if (prox) { prox.addEventListener("click", function () { passo(1); }); }
    w.addEventListener("hashchange", function () { irParaTela(location.hash.slice(1)); });
    w.setInterval(navegacao, 400);      /* o "Seguir" libera quando o trecho acaba de ser ouvido */

    /* onde abrir: a tela do endereço, se já estiver liberada; senão, o primeiro trecho não ouvido */
    var t = teto(), destino = isFinite(t) ? Math.min(t, segs.length - 1) : 0;
    /* a aula 0 não guarda escuta (a narração a trata como fora da trava): abre na última tela vista ou na primeira */
    if (N === 0) {
      var vista = d.getElementById(objeto(ler("ie_lastsec_v1"))[0] || ""), kv = vista && vista.closest ? telas.indexOf(vista.closest(".tela")) : -1;
      destino = kv >= 0 ? primeiroSeg[kv] : 0;
    }
    var pedida = location.hash ? d.getElementById(location.hash.slice(1)) : null;
    var kp = pedida && pedida.closest ? telas.indexOf(pedida.closest(".tela")) : -1;
    if (kp >= 0 && (livre() || primeiroSeg[kp] <= t)) { destino = primeiroSeg[kp]; }
    irParaTrecho(Math.max(0, destino));
    if (ativa < 0) { mostrar(0, 0); }
  }

  w.IEAula = { limparEscutaAntiga: limparEscutaAntiga, iniciar: iniciar, irParaTela: irParaTela, previsoes: previsoes };
})(window, document);
