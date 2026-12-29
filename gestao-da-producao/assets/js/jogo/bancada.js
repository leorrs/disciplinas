/* ============================================================
   UAI-FI, bancada.js

   A BANCADA DE ANÁLISE: antes de receber a evidência, o aluno trabalha
   sobre ela. A interface é a do jogo (cartão de escritório); o que está
   sobre a bancada é imagem realista ou régua desenhada por código.

   É dado do episódio: `bancada:` dentro de um achado (episodio.js e conteudo_ep06.js chamam).

     bancada: {
       titulo, quando: "antes" | "depois" das falas (padrão "antes"),
       aviso, refs: [..],
       etapas: [
         { tipo: "marcar",  img, larg, alt, descr, instrucao, pista, fora,
           zoom?: [x, y, l, a] (a pista aproxima a foto),
           regioes: [{ id, x, y, r | (l, a), nome, certo, retorno }] },   // `marcar` aceita mais de uma região certa; as certas vêm primeiro
         { tipo: "escolher", img?, larg?, alt?, descr?, desenho? () -> svg, instrucao, pista,
           opcoes: [{ t, certo, retorno }] },
         { tipo: "prever",  instrucao, opcoes: [{ t, certo, volta }], depois },   // `volta`: por que o palpite errado engana
         { tipo: "regua",   instrucao, pista, rotulo, un, min, max, passo,
           inicio, casas, aceita: [de, ate], desenhar(v) -> svg,
           leitura(v) -> texto, retorno(v) -> texto, certo,
           varia?: { instrucao, pista, aceita, alvo, linha?: [y, rótulo, qual], antes, depois, certo } }
       ],
       registro: function (r) -> texto que vai para o caderno
     }

   REGRAS DE ENSINO
   - O erro diz o que é aquilo que o aluno marcou ou escolheu, nunca só "errado".
   - No 2º erro entra a pista. No 3º a resposta aparece explicada e o jogo segue:
     o jogo é obrigatório, então nenhuma etapa pode trancar o aluno.
   - `prever` não tem erro: a previsão fica guardada e volta ao aluno no fim da etapa seguinte,
     no lugar da instrução. Por isso `prever` nunca é a última etapa.
   - Refazer (botão no caderno): mesma bancada, com o outro alvo (`varia`) nas réguas. Não muda a
     evidência, nem o que foi anotado, nem a primeira resposta.
   - Sair no meio não entrega a evidência. O acerto ou erro da PRIMEIRA resposta de cada
     etapa é gravado na hora: sair e voltar não apaga o primeiro erro.

   `conceito` é o nome curto que o aluno leva à aula (tela de dúvidas).

   O desempenho fica em state.bancada[<id do achado>] (campo novo e opcional:
   save antigo não o tem e continua valendo).
   ============================================================ */
(function (w, d) {
  "use strict";

  var DIR = "assets/img/jogo/bancada/";
  function esc(s) { return w.JOGO.esc(String(s)); }
  function num(v, casas) { return v.toFixed(casas || 0).replace(".", ","); }
  function som(t) { if (w.AudioJ) w.AudioJ.bleep(t); }

  var linhaVaria = null;   // linha de referência da variante, lida pelo grafico()

  /* a etapa da vez; ao refazer, a régua troca de alvo */
  function variada(e) {
    var v = e.varia, n = {}, k;
    if (!v) return e;
    for (k in e) n[k] = e[k];
    n.instrucao = v.instrucao; n.pista = v.pista; n.aceita = v.aceita; n.alvo = v.alvo;
    n.retorno = function (x) { return x < v.aceita[0] ? v.antes : v.depois; };
    n.certo = function () { return v.certo; };
    n.desenhar = function (x, r) {
      linhaVaria = v.linha || null;
      try { return e.desenhar.call(n, x, r); } finally { linhaVaria = null; }
    };
    return n;
  }

  /* opc (opcional): { refazer: true, aoSair: fn, fim: rótulo do último botão, sair: rótulo do botão de sair } */
  function abrir(id, cfg, aoConcluir, opc) {
    var i = 0, res = [], atual, pronto;
    opc = opc || {};
    function etapa() { return opc.refazer ? variada(cfg.etapas[i]) : cfg.etapas[i]; }

    /* a primeira resposta da etapa vai para o save no instante em que acontece */
    function primeira(ok) {
      var s = w.JOGO.state, r;
      if (atual.tent !== 1 || opc.refazer) return;
      if (!s.bancada) s.bancada = {};
      r = s.bancada[id] || (s.bancada[id] = { primeira: {} });
      if (r.primeira && r.primeira[i] === undefined) { r.primeira[i] = !!ok; w.JOGO.save(); }
    }

    function novo() { atual = { tipo: cfg.etapas[i].tipo, tent: 0, erros: [], ajuda: false }; pronto = false; }

    function cena(e) {
      if (e.tipo === "regua") return '<div class="bc-cena bc-regua" id="bc-svg"></div>';
      if (e.desenho) return '<div class="bc-cena bc-regua">' + e.desenho(res) + "</div>";
      if (!e.img) return "";
      var W = e.larg[0], H = e.larg[1], marcar = e.tipo === "marcar";
      return '<svg class="bc-cena" id="bc-foto" viewBox="0 0 ' + W + " " + H + '" ' +
        (marcar ? 'tabindex="0" role="application" aria-describedby="bc-ajuda" ' : 'role="img" ') +
        'aria-label="' + esc(e.descr || e.alt) + '">' +
        '<image href="' + DIR + e.img + '" width="' + W + '" height="' + H + '"/>' +
        '<g id="bc-marcas"></g>' +
        (marcar ? '<g id="bc-mira" visibility="hidden"><circle r="' + W * 0.022 + '"/><path d="M' + (-W * 0.036) + " 0H" +
          W * 0.036 + "M0 " + (-W * 0.036) + "V" + W * 0.036 + '"/></g>' : "") + "</svg>" +
        '<button class="bc-zoom" id="bc-zoom" type="button" aria-label="Ampliar a imagem">🔍+</button>';
    }

    function controles(e) {
      if (e.tipo === "marcar") {
        return '<p class="bc-ajuda muted" id="bc-ajuda">Toque na imagem. No teclado: setas movem a mira, Enter marca.</p>';
      }
      if (e.tipo === "regua") {
        return '<label class="bc-rot" for="bc-cursor">' + esc(e.rotulo) + '</label>' +
          '<div class="bc-linha"><input type="range" id="bc-cursor" min="' + e.min + '" max="' + e.max + '" step="' + e.passo +
          '" value="' + e.inicio + '"><button class="btn-j bc-ok" id="bc-usar">Registrar</button></div>';
      }
      return e.opcoes.map(function (o, k) {
        return '<button class="btn-j fantasma item" data-bc="' + k + '">' + esc(o.t) + "</button>";
      }).join("");
    }

    function tela() {
      novo();
      var e = etapa(), bol = "";
      cfg.etapas.forEach(function (_, k) { bol += '<i class="' + (k === i ? "on" : "") + '"></i>'; });
      w.JOGO.ui.menu(
        '<div class="pag bc"><h2 class="titulo-pixel pag-tit">🔬 ' + esc(cfg.titulo) + "</h2>" +
        '<div class="passos" role="img" aria-label="Etapa ' + (i + 1) + " de " + cfg.etapas.length + '">' + bol + "</div>" +
        '<div class="bc-corpo' + (cena(e) ? "" : " bc-sem") + '">' + cena(e) +
        '<div class="bc-lado"><p class="bc-instr" id="bc-instr" aria-live="polite">' + esc(e.instrucao) + "</p>" + controles(e) +
        '<p class="bc-ret" id="bc-ret" role="status" aria-live="polite"></p></div></div>' +
        '<p class="laudo-aviso">' + esc(e.aviso || cfg.aviso) + " <b>Ref.:</b> " + cfg.refs.map(esc).join(" · ") + "</p>" +
        '<div class="pag-nav"><button class="btn-j fantasma pag-seta" id="bc-sair">' + (opc.sair || "Deixar para depois") + "</button>" +
        '<button class="btn-j pag-seta" id="bc-seguir" disabled>' +
        (i < cfg.etapas.length - 1 ? "Continuar ▶" : opc.fim || "Anotar no caderno ▶") + "</button></div></div>", "menu-bancada");
      d.getElementById("bc-sair").onclick = function () { w.JOGO.ui.fecharMenu(); if (opc.aoSair) opc.aoSair(); };
      d.getElementById("bc-seguir").onclick = seguir;
      if (e.img) ligarZoom(e);
      if (e.tipo === "marcar") ligarFoto(e);
      else if (e.tipo === "regua") ligarRegua(e);
      else ligarOpcoes(e);
    }

    function dizer(txt, tipo) {
      var r = d.getElementById("bc-ret");
      r.className = "bc-ret " + tipo;
      r.textContent = (tipo === "certo" ? "✅ " : tipo === "erro" ? "❌ " : "📌 ") + txt;
    }

    /* fecha a etapa; `ok` falso = a resposta foi mostrada */
    function concluir(ok, txt) {
      pronto = true;
      atual.ok = ok;
      if (atual.tipo !== "prever") primeira(ok);
      var g = ((w.JOGO.state.bancada || {})[id] || {}).primeira;   // o que vale é a primeira resposta gravada, não a desta visita
      atual.deprimeira = ok && atual.tent === 1 && !(g && g[i] === false);
      dizer(txt, ok ? "certo" : "nota");
      devolver();
      som(atual.tipo === "prever" ? "coleta" : ok ? "ok" : "erro");   // o som não pode entregar a previsão
      var s = d.getElementById("bc-seguir");
      s.disabled = false;
      s.focus();
    }
    /* a previsão da etapa anterior volta ao aluno, agora que ele viu o resultado */
    function devolver() {
      var antes = res[res.length - 1], e = cfg.etapas[i - 1], r, c, o;
      if (!antes || antes.tipo !== "prever") return;
      o = e.opcoes[antes.previu];
      c = e.opcoes.filter(function (q) { return q.certo; })[0];
      r = d.getElementById("bc-instr");
      r.classList.add("bc-volta");
      r.textContent = "🔮 Você previu “" + o.t + "”. " +
        (o.certo ? "Acertou." : "O certo era “" + c.t + "”. " + (o.volta || ""));
    }
    /* devolve true quando esgotou as tentativas */
    function errar(chave, txt, e) {
      atual.erros.push(chave);
      primeira(false);
      if (atual.tent >= 3) return true;
      som("erro");
      if (atual.tent === 2) { atual.ajuda = true; txt += " Pista: " + e.pista; }
      dizer(txt, "erro");
      return false;
    }

    /* ---- zoom: o botão amplia; ampliada, a foto se arrasta com o dedo ou com as setas ---- */
    var vista, arrastou;
    function ligarZoom(e) {
      var svg = d.getElementById("bc-foto"), b = d.getElementById("bc-zoom"), W = e.larg[0], H = e.larg[1], p0 = null;
      function cheia() { return vista[2] >= W; }
      vista = [0, 0, W, H]; arrastou = false;
      /* o botão fica no canto que menos cobre os pontos de marcar (os certos pesam mais) */
      function canto() {
        var s = svg.getBoundingClientRect(), c = b.parentNode.getBoundingClientRect(), k = s.width / W, melhor = null;
        var l = b.offsetWidth, a = b.offsetHeight;
        [[5, 5], [s.width - l - 5, 5], [5, s.height - a - 5], [s.width - l - 5, s.height - a - 5]].forEach(function (p) {
          var custo = 0;
          (e.regioes || []).forEach(function (g) {
            var gl = (g.l || 2 * g.r) * k, ga = (g.a || 2 * g.r) * k, x = g.x * k - gl / 2, y = g.y * k - ga / 2;
            var cx = Math.min(p[0] + l, x + gl) - Math.max(p[0], x), cy = Math.min(p[1] + a, y + ga) - Math.max(p[1], y);
            if (cx > 0 && cy > 0) custo += (g.certo ? 5 : 1) * cx * cy / (gl * ga);
          });
          if (!melhor || custo < melhor.custo - 0.001) melhor = { custo: custo, x: p[0], y: p[1] };
        });
        b.style.left = s.left - c.left + melhor.x + "px";
        b.style.top = s.top - c.top + melhor.y + "px";
      }
      canto();
      if (w.ResizeObserver) new w.ResizeObserver(canto).observe(svg);
      vista.por = function (x, y, l, a) {
        vista[2] = l; vista[3] = a;
        vista[0] = Math.max(0, Math.min(W - l, x)); vista[1] = Math.max(0, Math.min(H - a, y));
        svg.setAttribute("viewBox", vista.join(" "));
        svg.classList.toggle("bc-perto", !cheia());
        b.textContent = cheia() ? "🔍+" : "🔍−";
        b.setAttribute("aria-label", cheia() ? "Ampliar a imagem" : "Ver a imagem inteira. Setas movem.");
      };
      vista.mudar = function (x, y) {
        if (cheia()) vista.por(x - W / 4.8, y - H / 4.8, W / 2.4, H / 2.4); else vista.por(0, 0, W, H);
      };
      b.onclick = function (ev) { ev.stopPropagation(); vista.mudar(W / 2, H / 2); };
      b.addEventListener("keydown", function (ev) {
        var s = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key];
        if (!s || cheia()) return;
        ev.preventDefault(); ev.stopPropagation();
        vista.por(vista[0] + s[0] * vista[2] / 4, vista[1] + s[1] * vista[3] / 4, vista[2], vista[3]);
      });
      svg.addEventListener("pointerdown", function (ev) { arrastou = false; p0 = cheia() ? null : [ev.clientX, ev.clientY, vista[0], vista[1]]; });
      svg.addEventListener("pointermove", function (ev) {
        var m;
        if (!p0 || (!arrastou && Math.hypot(ev.clientX - p0[0], ev.clientY - p0[1]) < 8)) return;
        arrastou = true; m = svg.getScreenCTM();
        vista.por(p0[2] - (ev.clientX - p0[0]) / m.a, p0[3] - (ev.clientY - p0[1]) / m.a, vista[2], vista[3]);
      });
      ["pointerup", "pointercancel", "pointerleave"].forEach(function (t) { svg.addEventListener(t, function () { p0 = null; }); });
      /* foto que não se marca: o toque também amplia, no ponto tocado */
      if (e.tipo !== "marcar") svg.addEventListener("click", function (ev) {
        var m = svg.getScreenCTM();
        if (!arrastou && m) vista.mudar((ev.clientX - m.e) / m.a, (ev.clientY - m.f) / m.a);
      });
    }

    /* ---- marcar sobre a foto ---- */
    function ligarFoto(e) {
      var svg = d.getElementById("bc-foto"), mira = d.getElementById("bc-mira");
      var W = e.larg[0], H = e.larg[1], x = W / 2, y = H / 2;
      function dentro(g, px, py, folga) {
        if (g.l) return Math.abs(px - g.x) <= Math.max(g.l / 2, folga) && Math.abs(py - g.y) <= Math.max(g.a / 2, folga);
        return Math.hypot(px - g.x, py - g.y) <= Math.max(g.r, folga);
      }
      /* a folga garante um alvo de pelo menos 24 px na tela, em qualquer aparelho */
      function em(px, py) {
        var m = svg.getScreenCTM(), folga = m && m.a ? 13 / m.a : 0, k;
        for (k = 0; k < e.regioes.length; k++) if (e.regioes[k].certo && dentro(e.regioes[k], px, py, folga)) return e.regioes[k];
        for (k = 0; k < e.regioes.length; k++) if (dentro(e.regioes[k], px, py, 0)) return e.regioes[k];
        return null;
      }
      function aproximar() {
        if (!e.zoom) return;
        vista.por.apply(null, e.zoom);
        x = e.zoom[0] + e.zoom[2] / 2; y = e.zoom[1] + e.zoom[3] / 2; porMira();
      }
      function marca(px, py, cls) {
        d.getElementById("bc-marcas").innerHTML += '<circle class="' + cls + '" cx="' + px + '" cy="' + py + '" r="' + W * 0.024 + '"/>';
      }
      function tocar(px, py) {
        if (pronto) return;
        var g = em(px, py);
        atual.tent++;
        if (g && g.certo) { marca(px, py, "certo"); concluir(true, g.retorno); return; }
        marca(px, py, "erro");
        if (errar(g ? g.id : "fora", g ? g.retorno : e.fora, e)) {
          var c = e.regioes.filter(function (q) { return q.certo; })[0];
          marca(c.x, c.y, "certo");
          aproximar();
          concluir(false, "Era aqui: " + c.nome + ". " + c.retorno);
        } else if (atual.ajuda) aproximar();
      }
      svg.addEventListener("click", function (ev) {
        var p = svg.createSVGPoint(), m = svg.getScreenCTM();
        if (!m || arrastou) return;   // arrastar a foto ampliada não é marcar
        p.x = ev.clientX; p.y = ev.clientY; p = p.matrixTransform(m.inverse());
        if (p.x >= 0 && p.y >= 0 && p.x <= W && p.y <= H) tocar(p.x, p.y);
      });
      function porMira() { mira.setAttribute("transform", "translate(" + x + " " + y + ")"); }
      svg.addEventListener("keydown", function (ev) {
        var p = W * (ev.shiftKey ? 0.01 : 0.03), k = ev.key;
        if (k === "Enter" || k === " ") { ev.preventDefault(); ev.stopPropagation(); mira.setAttribute("visibility", "visible"); tocar(x, y); return; }
        if (k === "ArrowLeft") x -= p; else if (k === "ArrowRight") x += p;
        else if (k === "ArrowUp") y -= p; else if (k === "ArrowDown") y += p; else return;
        ev.preventDefault(); ev.stopPropagation();
        x = Math.max(0, Math.min(W, x)); y = Math.max(0, Math.min(H, y));
        mira.setAttribute("visibility", "visible"); porMira();
        if (x < vista[0] || y < vista[1] || x > vista[0] + vista[2] || y > vista[1] + vista[3])   // a vista segue a mira
          vista.por(x - vista[2] / 2, y - vista[3] / 2, vista[2], vista[3]);
        var g = em(x, y);
        d.getElementById("bc-ajuda").textContent = "Mira sobre: " + (g ? g.nome : "chapa lisa") + ". Enter marca.";
      });
      d.getElementById("bc-ajuda").setAttribute("aria-live", "polite");
      porMira();
    }

    /* ---- escolher e prever ---- */
    function ligarOpcoes(e) {
      var bs = d.getElementById("menu").querySelectorAll("[data-bc]");
      Array.prototype.forEach.call(bs, function (b) {
        b.onclick = function () {
          if (pronto) return;
          var k = +b.getAttribute("data-bc"), o = e.opcoes[k];
          atual.tent++;
          if (e.tipo === "prever") {
            b.classList.add("bc-sel");
            atual.previu = k;
            primeira(o.certo);
            concluir(!!o.certo, e.depois);
            dizer(e.depois, "nota");
            return;
          }
          if (o.certo) { b.classList.add("bc-certo"); concluir(true, o.retorno); return; }
          b.classList.add("bc-errado"); b.disabled = true;
          if (errar(k, o.retorno, e)) {
            e.opcoes.forEach(function (q, j) {
              if (q.certo) { bs[j].classList.add("bc-certo"); concluir(false, q.retorno); }
            });
          }
        };
      });
    }

    /* ---- régua: um cursor, um desenho e a leitura ao vivo ---- */
    function ligarRegua(e) {
      var c = d.getElementById("bc-cursor"), v = e.inicio;
      function pintar() {
        v = +c.value;
        d.getElementById("bc-svg").innerHTML = e.desenhar(v, res);
        c.setAttribute("aria-valuetext", num(v, e.casas) + " " + e.un + ". " + e.leitura(v, res));
      }
      c.oninput = pintar;
      c.addEventListener("keydown", function (ev) { ev.stopPropagation(); });
      d.getElementById("bc-usar").onclick = function () {
        if (pronto) return;
        atual.tent++;
        atual.valor = v;
        if (v >= e.aceita[0] && v <= e.aceita[1]) { fim(true, e.certo(v, res)); return; }
        if (errar(num(v, e.casas), e.retorno(v), e)) {
          c.value = e.alvo; pintar(); atual.valor = e.alvo;
          fim(false, e.certo(e.alvo, res));
        }
      };
      function fim(ok, txt) { c.disabled = true; d.getElementById("bc-usar").disabled = true; concluir(ok, txt); }
      pintar();
    }

    function seguir() {
      if (!pronto) return;
      res.push(atual);
      i++;
      if (i < cfg.etapas.length) { tela(); return; }
      var s = w.JOGO.state;
      if (opc.refazer) {
        if (s.bancada && s.bancada[id]) {
          s.bancada[id].refeita = (s.bancada[id].refeita || 0) + 1;
          if (res.every(function (x, k) { return cfg.etapas[k].tipo === "prever" || (x.ok && x.tent === 1); })) s.bancada[id].revista = true;
          w.JOGO.save();
        }
        w.JOGO.ui.fecharMenu();
        aoConcluir();
        return;
      }
      if (!s.bancada) s.bancada = {};
      if (!s.bancada[id]) s.bancada[id] = {};
      if (!s.bancada[id].etapas) { s.bancada[id].etapas = res; s.bancada[id].quando = new Date().toISOString().slice(0, 10); }
      w.JOGO.save();
      w.JOGO.ui.fecharMenu();
      aoConcluir(cfg.registro ? cfg.registro(res) : "", res);
    }

    som("coleta");
    tela();
  }

  /* ---- refazer pelo caderno: cada bancada se apresenta com o id da evidência que ela entrega ---- */
  var porEvidencia = {};
  function registrar(ev, id, cfg) { porEvidencia[ev] = { id: id, cfg: cfg }; }
  function botao(ev) {
    return porEvidencia[ev] ? ' <button class="bc-refazer" type="button" data-refazer="' + esc(ev) + '">🔬 Refazer</button>' : "";
  }
  /* ---- dúvidas para a aula: os conceitos das análises em que a primeira resposta errou ----
     A análise mais nova vem primeiro. Refazer tudo certo tira o conceito da lista. Nada sai do aparelho:
     a turma leva os nomes à aula em papel, sem assinar. O nome é o `conceito` da bancada, igual para todos. */
  function feitas() {
    return w.JOGO.state.caderno.filter(function (ev) { return porEvidencia[ev]; });
  }
  function duvidas() {
    var s = w.JOGO.state, por = {}, lista = [];
    feitas().forEach(function (ev) {
      var p = porEvidencia[ev], b = (s.bancada || {})[p.id], g = b && b.primeira, n, x;
      if (!g || b.revista) return;
      n = Object.keys(g).filter(function (k) { return g[k] === false; }).length;
      if (!n) return;
      x = { ev: ev, conceito: p.cfg.conceito, aula: +/\d+/.exec(p.id)[0], erros: n };
      if (!por[x.conceito]) { por[x.conceito] = x; lista.push(x); return; }
      x.erros += por[x.conceito].erros;                       // o mesmo conceito em duas análises conta uma vez
      if (x.aula < por[x.conceito].aula) { x.ev = por[x.conceito].ev; x.aula = por[x.conceito].aula; }
      lista[lista.indexOf(por[x.conceito])] = por[x.conceito] = x;
    });
    return lista.sort(function (a, b) { return b.aula - a.aula || b.erros - a.erros; });
  }
  function botaoDuvidas() {
    var n = Math.min(3, duvidas().length);
    return feitas().length ? '<button class="btn-j fantasma pag-seta" id="cad-duvidas">🙋 Dúvidas' + (n ? " (" + n + ")" : "") + "</button>" : "";
  }
  function abrirDuvidas(voltar) {
    var l = duvidas().slice(0, 3);
    w.JOGO.ui.paginas({
      titulo: "🙋 Dúvidas para a aula",
      sub: "Só você vê esta tela. Ela não vale nota e não vai para o comprovante.",
      paginas: [(l.length
        ? '<ul class="bc-duvidas">' + l.map(function (x) {
            return "<li><b>" + esc(x.conceito) + '</b><br><span class="muted">Aula ' + String(x.aula).padStart(2, "0") + botao(x.ev) + "</span></li>";
          }).join("") + "</ul><p>Na aula, escreva no papel, <b>sem o seu nome</b>, o que você quer ver de novo. Pode ser um conceito daqui ou outro.</p>"
        : "<p>Nenhum conceito para rever: você acertou de primeira ou já refez certo.</p>" +
          "<p>Ficou com dúvida mesmo assim? Escreva o conceito no papel, <b>sem o seu nome</b>, e leve para a aula.</p>")],
      rodape: '<button class="btn-j pag-seta" id="duv-voltar">Voltar ao caderno</button>',
      aoRender: function () {
        d.getElementById("duv-voltar").onclick = voltar;
        ligarBotoes(function () {
          var fica = duvidas().slice(0, 3).map(function (x) { return x.conceito; });
          l.forEach(function (x) { if (fica.indexOf(x.conceito) < 0) w.JOGO.ui.toast("✔ Revisto: <b>" + esc(x.conceito) + "</b>"); });
          abrirDuvidas(voltar);
        }, "Voltar às dúvidas ▶");
      }
    });
  }
  function ligarBotoes(voltar, fim) {
    var q = d.getElementById("cad-duvidas");
    if (q) q.onclick = function () { abrirDuvidas(voltar); };
    Array.prototype.forEach.call(d.querySelectorAll("#menu [data-refazer]"), function (b) {
      b.onclick = function () {
        var p = porEvidencia[b.getAttribute("data-refazer")];
        abrir(p.id, p.cfg, voltar, { refazer: true, aoSair: voltar, sair: "Voltar", fim: fim || "Voltar ao caderno ▶" });
      };
    });
  }

  /* gráfico simples para as réguas: eixos, curvas, linhas e o ponto do cursor (cx e cy: casas decimais dos eixos) */
  function grafico(g) {
    var linhas = (g.linhas || []).slice();
    if (linhaVaria) linhas[linhaVaria[2] || 0] = { y: linhaVaria[0], t: linhaVaria[1] };
    /* no celular o desenho nasce menor, para o texto continuar do tamanho de texto, com metade das divisões */
    var fino = w.innerWidth < 520, L = fino ? 48 : 64, T = 34, W = fino ? 360 : 560, H = fino ? 250 : 300, R = 18, B = 52;
    function menos(v) { return fino && v.length > 4 ? v.filter(function (_, k) { return k % 2 === 0; }) : v; }
    function X(v) { return L + (v - g.x[0]) / (g.x[1] - g.x[0]) * (W - L - R); }
    function Y(v) { return H - B - (v - g.y[0]) / (g.y[1] - g.y[0]) * (H - B - T); }
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(g.alt) + '"><rect width="' + W + '" height="' + H + '" class="g-f"/>';
    /* curva que cruza a linha no fim do gráfico manda o rótulo da linha para a esquerda */
    function perto(de, ate, y, px) {
      for (var k = 0; k <= 12; k++) if (Math.abs(Y(g.f(g.x[0] + (g.x[1] - g.x[0]) * (de + (ate - de) * k / 12))) - y) < px) return true;
      return false;
    }
    menos(g.mx).forEach(function (v) { s += '<path class="g-g" d="M' + X(v) + " " + T + "V" + (H - B) + '"/><text x="' + X(v) + '" y="' + (H - B + 19) + '" text-anchor="middle">' + num(v, g.cx) + "</text>"; });
    menos(g.my).forEach(function (v) { s += '<path class="g-g" d="M' + L + " " + Y(v) + "H" + (W - R) + '"/><text x="' + (L - 8) + '" y="' + (Y(v) + 5) + '" text-anchor="end">' + num(v, g.cy) + "</text>"; });
    s += '<text x="' + (L + W - R) / 2 + '" y="' + (H - 8) + '" text-anchor="middle" class="g-e">' + esc(g.ex) + "</text>" +
         '<text x="' + (L - 8) + '" y="' + (T - 14) + '" class="g-e">' + esc(g.ey) + "</text>";
    linhas.forEach(function (l) {
      var esq = perto(0.7, 1, Y(l.y) - 10, 20) && !perto(0, 0.3, Y(l.y) - 10, 20);
      s += '<path class="g-l" d="M' + L + " " + Y(l.y) + "H" + (W - R) + '"/><text class="g-lt" x="' + (esq ? L + 6 : W - R - 4) + '" y="' + (Y(l.y) - 6) + '" text-anchor="' + (esq ? "start" : "end") + '">' + esc(l.t) + "</text>";
    });
    var p = "", k, v;
    for (k = 0; k <= 60; k++) { v = g.x[0] + (g.x[1] - g.x[0]) * k / 60; p += (k ? "L" : "M") + X(v).toFixed(1) + " " + Y(Math.min(g.y[1], g.f(v))).toFixed(1); }
    s += '<path class="g-c" d="' + p + '"/>' +
         '<path class="g-p" d="M' + X(g.v) + " " + (H - B) + "V" + Y(g.f(g.v)) + '"/><circle class="g-b" cx="' + X(g.v) + '" cy="' + Y(g.f(g.v)) + '" r="8"/>';
    return s + '</svg><p class="bc-leit">' + esc(g.leitura) + "</p>";
  }

  /* barras deitadas com uma linha de referência: g = {alt, max, un, itens:[{t, v}], linha:{v, t}} */
  function barras(g) {
    var fino = w.innerWidth < 520, W = fino ? 360 : 560, L = fino ? 116 : 150, R = 56, p = fino ? 32 : 38;
    var H = g.itens.length * p + 34;
    function X(v) { return L + v / g.max * (W - L - R); }
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(g.alt) + '"><rect width="' + W + '" height="' + H + '" class="g-f"/>';
    g.itens.forEach(function (o, k) {
      var y = 28 + k * p;
      s += '<text x="' + (L - 8) + '" y="' + (y + p / 2 + 1) + '" text-anchor="end">' + esc(o.t) + '</text><rect class="g-r" x="' + L + '" y="' + y +
        '" width="' + (X(o.v) - L) + '" height="' + (p - 12) + '"/><text class="g-v" x="' + (W - 8) + '" y="' + (y + p / 2 + 1) + '" text-anchor="end">' + num(o.v) + g.un + "</text>";
    });
    if (g.linha) s += '<path class="g-l" d="M' + X(g.linha.v) + " 24V" + (H - 4) + '"/><text class="g-lt" x="' + X(g.linha.v) + '" y="17" text-anchor="middle">' + esc(g.linha.t) + "</text>";
    return s + "</svg>";
  }

  w.Bancada = { abrir: abrir, registrar: registrar, botao: botao, botaoDuvidas: botaoDuvidas, duvidas: duvidas, abrirDuvidas: abrirDuvidas, ligarBotoes: ligarBotoes, variada: variada, porEvidencia: porEvidencia, grafico: grafico, barras: barras, num: num };
})(window, document);
