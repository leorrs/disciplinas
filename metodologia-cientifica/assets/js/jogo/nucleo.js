/* ============================================================
   Chrono Método — nucleo.js
   Estado global, save/load (mc_jogo_v1), gerenciador de cenas,
   input unificado (teclado + toque), loop rAF e a cena de título.
   Carrega PRIMEIRO: define window.JOGO; os módulos seguintes se
   registram e o boot roda no DOMContentLoaded.
   ============================================================ */
(function (w, d) {
  "use strict";

  var KEY = "mc_jogo_v1";

  var state = {
    aluno: null,           // {nome, matricula} — identifica o relatório final
    avatar: null,          // criado no editor
    avisoArte: false,      // migração do visual já apresentada
    capitulo: null,        // id do capítulo em andamento
    patente: 0,            // índice em Campanha.PATENTES
    kit: [],               // ferramentas destravadas
    caderno: [],           // evidências coletadas (ids)
    evidencias: {},        // id -> objeto completo
    concluidos: [],        // capítulos vencidos
    flags: {},             // progresso fino por capítulo
    mudo: false
  };

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }
  function load() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY));
      if (v && typeof v === "object") {
        for (var k in state) if (v[k] !== undefined) state[k] = v[k];
      }
    } catch (e) {}
  }
  function zerar() {
    try { localStorage.removeItem(KEY); } catch (e) {}
    w.location.reload();
  }

  /* ---------- cenas (com fade de transição) ---------- */
  var cenas = {}, atual = null, atualId = "";
  var fade = 0, fadeAlvo = 0, fadePendente = null;   // 0 transparente .. 1 preto
  function registrarCena(id, c) { cenas[id] = c; }
  function trocarCenaAgora(id, params) {
    if (atual && atual.sair) atual.sair();
    atualId = id; atual = cenas[id] || null;
    if (!atual) { if (w.console) console.warn("cena inexistente: " + id); return; }
    if (atual.entrar) atual.entrar(params || {});
  }
  function trocarCena(id, params) {
    if (!atual) { trocarCenaAgora(id, params); return; }   // boot: sem fade
    fadePendente = { id: id, params: params };
    fadeAlvo = 1;
  }

  /* ---------- canvas / ui ---------- */
  /* W×H são as coordenadas LÓGICAS do jogo, e nenhuma cena sabe de outra
     coisa. ESCALA é quantos pixels REAIS cada unidade lógica vale, e ela
     segue a TELA, não só a densidade. Até 08/09/2026 valia round(DPR),
     fixada uma vez no boot: um projetor Full HD (DPR 1) recebia um buffer de
     960×540 esticado 2× por vizinho mais próximo, e um celular DPR 3 de
     390 px recebia 2880×1620 encolhidos por vizinho, que joga pixel fora.
     Agora o buffer nasce do tamanho real do canvas na tela vezes o DPR,
     arredondado PARA CIMA em inteiro (1 a 4): nunca há ampliação, e a única
     reamostragem que sobra é uma redução leve e bilinear feita pelo
     compositor (o #tela é image-rendering:auto). Tudo que é vetor (título,
     vinheta, texto, luz, marcadores, personagem) ganha os pixels de graça;
     tile e objeto são recunhados nessa escala pelo cenario.js. */
  var canvas = null, ctx = null, W = 960, H = 540;
  var ESCALA_MAX = 4;
  var ESCALA = Math.min(ESCALA_MAX, Math.max(1, Math.round(w.devicePixelRatio || 1)));

  /* mede o canvas na tela e refaz o buffer quando a escala muda */
  function ajustarResolucao() {
    if (!canvas || !ctx) return;
    var dpr = w.devicePixelRatio || 1;
    var r = canvas.getBoundingClientRect();
    var larg = r.width > 8 ? r.width : W;     // aba oculta mede 0: fica no DPR
    var e = Math.ceil(larg * dpr / W - 0.02);
    e = Math.min(ESCALA_MAX, Math.max(1, e || 1));
    if (e === ESCALA && canvas.width === W * e && canvas.height === H * e) return;
    ESCALA = e;
    w.JOGO.ESCALA = e;
    /* mudar width/height zera o estado do contexto, então a transformação e
       o suavizado voltam a ser postos aqui, e só aqui */
    canvas.width = W * e;
    canvas.height = H * e;
    ctx.setTransform(e, 0, 0, e, 0, 0);
    ctx.imageSmoothingEnabled = true;
    if ("imageSmoothingQuality" in ctx) ctx.imageSmoothingQuality = "high";
  }
  var ajusteAgendado = null;
  function agendarAjuste() {
    /* o fullscreenchange dispara antes de o layout assentar: espera um pouco */
    if (ajusteAgendado) w.clearTimeout(ajusteAgendado);
    ajusteAgendado = w.setTimeout(function () { ajusteAgendado = null; ajustarResolucao(); }, 120);
  }

  var ui = {
    el: function (id) { return d.getElementById(id); },
    menu: function (html, classe) {
      var m = ui.el("menu");
      m.className = "aberto" + (classe ? " " + classe : "");
      m.innerHTML = '<div class="tela">' + html + "</div>";
      return m;
    },
    fecharMenu: function () {
      var m = ui.el("menu");
      m.className = ""; m.innerHTML = "";
    },
    menuAberto: function () { return ui.el("menu").classList.contains("aberto"); },
    /* paginas(cfg) — conteúdo alto vira VÁRIAS telas em vez de uma com rolagem.
       cfg = {titulo, sub, paginas:[html], rodape, aoRender(i), classe, passos}
       Devolve {ir(i), atual(), render()}. */
    paginas: function (cfg) {
      var i = 0, n = cfg.paginas.length;
      function render() {
        var bolinhas = "";
        if (cfg.passos && n > 1) {
          bolinhas = '<div class="passos">';
          for (var k = 0; k < n; k++) bolinhas += '<i class="' + (k === i ? "on" : "") + '"></i>';
          bolinhas += "</div>";
        }
        var nav = "";
        if (n > 1) {
          nav = '<button class="btn-j fantasma pag-seta" id="pag-ant"' +
                (i === 0 ? " disabled" : "") + '>‹ Voltar</button>' +
                '<span class="pag-n">' + (i + 1) + " / " + n + "</span>" +
                '<button class="btn-j fantasma pag-seta" id="pag-prox"' +
                (i === n - 1 ? " disabled" : "") + '>Avançar ›</button>';
        }
        ui.menu('<div class="pag">' +
          (cfg.titulo ? '<h2 class="titulo-pixel pag-tit">' + cfg.titulo + "</h2>" : "") +
          (cfg.sub ? '<p class="muted pag-sub">' + cfg.sub + "</p>" : "") + bolinhas +
          '<div class="pag-corpo">' + cfg.paginas[i] + "</div>" +
          '<div class="pag-nav">' + nav + (cfg.rodape || "") + "</div></div>", cfg.classe);
        var a = ui.el("pag-ant"), p = ui.el("pag-prox");
        if (a) a.onclick = function () { if (i > 0) { i--; render(); } };
        if (p) p.onclick = function () { if (i < n - 1) { i++; render(); } };
        if (cfg.aoRender) cfg.aoRender(i);
      }
      render();
      // cfg volta junto: quem precisa reescrever uma página mexe em cfg.paginas
      return { ir: function (k) { i = Math.max(0, Math.min(n - 1, k)); render(); },
               atual: function () { return i; }, render: render, cfg: cfg };
    },
    /* altura real do palco: quem pagina decide por ela quantos itens cabem */
    alturaUtil: function () {
      var p = d.querySelector(".palco");
      return p ? p.getBoundingClientRect().height : 540;
    },
    /* quebra uma lista de HTML em páginas de `porPagina` itens */
    fatiar: function (itens, porPagina) {
      var out = [];
      for (var i = 0; i < itens.length; i += porPagina) {
        out.push(itens.slice(i, i + porPagina).join(""));
      }
      return out.length ? out : [""];
    },
    /* `porPagina` itens por tela, medindo: a página que passar da altura é dividida, um item por tela */
    caber: function (cfg, itens, porPagina) {
      var grupos = [], i, pag, novos = [], mexeu = false;
      for (i = 0; i < itens.length; i += porPagina) grupos.push(itens.slice(i, i + porPagina));
      function abrir(gs) {
        cfg.paginas = gs.map(function (g) { return g.join(""); });
        return ui.paginas(cfg);
      }
      pag = abrir(grupos);
      grupos.forEach(function (g, k) {
        if (g.length > 1) {
          pag.ir(k);
          var t = d.querySelector("#menu .tela"), n = t.querySelector(".pag-nav").getBoundingClientRect().bottom;
          if (t.scrollHeight > t.clientHeight + 1 || n > t.getBoundingClientRect().bottom + 1 || n > w.innerHeight - 4) {
            g.forEach(function (x) { novos.push([x]); }); mexeu = true; return;
          }
        }
        novos.push(g);
      });
      /* item sozinho e ainda alto (celular deitado): a letra cede um pouco, para nada rolar */
      var render = cfg.aoRender;
      cfg.aoRender = function (i) {
        var t = d.querySelector("#menu .tela"), c = t.querySelector(".pag-corpo"), f = 1;
        while (t.scrollHeight > t.clientHeight + 1 && f > 0.8) { f -= 0.05; c.style.fontSize = f + "em"; }
        if (render) render(i);
      };
      if (mexeu) pag = abrir(novos); else pag.ir(0);
      return pag;
    },
    hud: function (liga) {
      ui.el("hud").classList.toggle("aberto", !!liga);
      d.body.classList.toggle("jogando", !!liga);   // d-pad/A só em cena de mapa
    },
    local: function (txt) {
      var e = ui.el("hud-local");
      if (!txt) { e.classList.remove("aberto"); return; }
      e.textContent = txt; e.classList.add("aberto");
    },
    /* Linha de OBJETIVO, logo abaixo do lugar: o que fazer agora.
       Aceita <b> (alvo) e <i> (passagem) porque é PAINEL, não fala: a caixa de
       diálogo escreve com textContent e tag ali sairia literal. */
    objetivo: function (html) {
      var e = ui.el("hud-obj");
      if (!e) return;
      if (!html) { e.classList.remove("aberto"); e.innerHTML = ""; return; }
      if (e.innerHTML === html) return;      // não repintar: reinicia o aria-live
      e.innerHTML = html; e.classList.add("aberto");
    },
    toast: function (txt) {
      var t = d.createElement("div");
      t.className = "toast"; t.innerHTML = txt;
      ui.el("toasts").appendChild(t);
      setTimeout(function () { t.remove(); }, 2700);
    },
    badgeCaderno: function () {
      ui.el("caderno-n").textContent = state.caderno.length;
    }
  };

  /* ---------- input ---------- */
  var teclas = {};
  function initInput() {
    d.addEventListener("keydown", function (e) {
      teclas[e.key] = true;
      if (w.Dialogo && w.Dialogo.aberto()) return;   // diálogo captura o input
      if (ui.menuAberto()) return;
      if (atual && atual.aoTecla) atual.aoTecla(e.key, e);
    });
    d.addEventListener("keyup", function (e) { delete teclas[e.key]; });
    /* TECLA PRESA. Se a janela perde o foco com a seta apertada (alt-tab,
       notificação do sistema, troca de aba), o keyup nunca chega: `teclas`
       ficava com a seta ligada e o perito andava sozinho até bater na parede,
       e só parava quando o aluno apertava e soltava a mesma seta de novo. Foco
       perdido = nenhuma tecla apertada, e o d-pad de toque solta junto. */
    function soltarTudo() {
      for (var k in teclas) delete teclas[k];
      w.__dpadDir = null;
    }
    w.addEventListener("blur", soltarTudo);
    d.addEventListener("visibilitychange", function () { if (d.hidden) soltarTudo(); });
    canvas.addEventListener("pointerdown", function (e) {
      if (w.AudioJ) w.AudioJ.acordar();
      if (w.Dialogo && w.Dialogo.aberto()) return;   // diálogo captura o input
      if (ui.menuAberto()) return;
      var r = canvas.getBoundingClientRect();
      var x = (e.clientX - r.left) * W / r.width;
      var y = (e.clientY - r.top) * H / r.height;
      if (atual && atual.aoTocar) atual.aoTocar(x, y);
    });
  }

  /* ---------- governador de escala ----------
     A escala segue a tela, mas a máquina precisa acompanhar: no Chromium sem
     GPU, 1920×1080 rende 59 fps, 2880×1620 rende 26 e 3840×2160 rende 16. Se
     a média móvel do quadro passar de 30 ms (33 fps) por 3 s seguidos, a
     escala desce um degrau e não volta a subir nesta sessão. Na prática só
     dispara em máquina fraca com tela 4K; em tela Full HD nunca. */
  var mediaDt = 0.016, lentoDesde = 0;
  function governar(dt, agora) {
    mediaDt += (dt - mediaDt) * 0.05;
    if (mediaDt > 0.030 && ESCALA > 1) {
      if (!lentoDesde) lentoDesde = agora;
      else if (agora - lentoDesde > 3000) {
        ESCALA_MAX = ESCALA - 1;
        lentoDesde = 0; mediaDt = 0.016;
        ajustarResolucao();
      }
    } else lentoDesde = 0;
  }

  /* ---------- celular em pé ----------
     O palco é alto e o canvas é 16:9: o mapa ficava com um quarto da tela. Aqui a imagem inteira é
     ampliada por CSS e desliza na horizontal com o personagem. O toque continua certo porque usa
     getBoundingClientRect. Só vale para cena com `foco()` (as de mapa). `alto` é a faixa dos painéis
     de cima e `baixo` a do direcional. Seta dourada na beirada: há algo a examinar daquele lado. */
  var vista = "";
  function enquadrar() {
    var t = "", f = atual && atual.foco ? atual.foco() : null, p = canvas.parentNode;
    if (f && w.innerHeight > w.innerWidth && p.clientWidth <= 720) {
      var L = canvas.offsetWidth, A = canvas.offsetHeight, alto = 132, baixo = 178, vao = p.clientHeight - alto - baixo;
      var z = Math.min(1.8, vao / A), u = L / W * z;             // u: pixels de tela por unidade do jogo
      if (z > 1.1) {
        var x = (f.ate - f.de) * u >= L ? Math.max(L - f.ate * u, Math.min(-f.de * u, L / 2 - f.x * u))
                                        : L / 2 - (f.de + f.ate) / 2 * u;
        var y = alto + vao / 2 - (canvas.offsetTop + A / 2);
        t = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) scale(" + z.toFixed(3) + ")";
        var a = -x / u, b = (L - x) / u, lados = {};
        f.alvos.forEach(function (o) { var k = o.x < a ? "e" : o.x > b ? "d" : ""; if (k && !lados[k]) lados[k] = o; });
        ["e", "d"].forEach(function (k) {
          if (!lados[k]) return;
          var s = k === "e" ? 1 : -1, px = (k === "e" ? a : b) + s * (6 + 3 * Math.sin(tempo * 4)), py = Math.max(24, Math.min(H - 24, lados[k].y));
          ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + s * 20, py - 15); ctx.lineTo(px + s * 20, py + 15); ctx.closePath();
          ctx.fillStyle = "#f0c46c"; ctx.fill(); ctx.strokeStyle = "#0d1013"; ctx.lineWidth = 2; ctx.stroke();
        });
      }
    }
    if (t === vista) return;
    var troca = !t !== !vista;
    vista = t; canvas.style.transform = t;
    if (troca) agendarAjuste();                                  // ampliada, a imagem pede mais pixels
  }

  /* ---------- loop ---------- */
  var ultimo = 0, tempo = 0;
  function loop(ts) {
    var dt = Math.min(0.05, (ts - ultimo) / 1000 || 0);
    ultimo = ts; tempo += dt;
    governar(dt, ts);
    if (atual) {
      if (atual.atualizar) atual.atualizar(dt);
      ctx.fillStyle = "#12121f";
      ctx.fillRect(0, 0, W, H);
      if (atual.desenhar) atual.desenhar(ctx, tempo);
      enquadrar();
    }
    // fade de transição entre cenas
    /* `|| fadePendente` com a tela já preta: uma troca pedida no mesmo quadro em que a anterior
       acabou de acontecer deixava fade = fadeAlvo = 1 e nunca era executada (tela preta para sempre). */
    if (fade !== fadeAlvo || (fade === 1 && fadePendente)) {
      if (fade !== fadeAlvo) fade += (fadeAlvo > fade ? 1 : -1) * dt * 5;
      fade = Math.max(0, Math.min(1, fade));
      if (fade === 1 && fadePendente) {
        var p = fadePendente; fadePendente = null;
        trocarCenaAgora(p.id, p.params);
        fadeAlvo = 0;
      }
    }
    if (fade > 0) {
      ctx.fillStyle = "rgba(6,8,10," + fade + ")";
      ctx.fillRect(0, 0, W, H);
    }
    w.requestAnimationFrame(loop);
  }

  /* ---------- cena: título (homenagem aos RPGs 16-bits de viagem no tempo:
     pêndulo, céu estrelado e o logotipo CHRONO MÉTODO sobre um relógio de
     ÓRBITAS, o relógio natural da história da ciência) ---------- */
  var ESTRELAS = [];
  (function () {
    var rnd = 987654321;
    function r() { rnd = (rnd * 1103515245 + 12345) % 2147483648; return rnd / 2147483648; }
    for (var i = 0; i < 90; i++) ESTRELAS.push({ x: r() * 960, y: r() * 540, b: 0.25 + r() * 0.75, v: 0.5 + r() * 2 });
  })();

  /* relógio-órbita: órbitas elípticas e um planeta em marcha, o relógio
     natural da história da ciência (o pêndulo do título é o de Galileu).
     Respeita o globalAlpha corrente, para o logotipo poder surgir em fade. */
  function orbitas(c, cx, cy, R, t) {
    c.save();
    var ga = c.globalAlpha;
    c.globalAlpha = ga * 0.92;
    c.fillStyle = "#0d1322";
    c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.fill();
    var inc = -0.35;
    for (var k = 1; k <= 4; k++) {
      var rx = R * 0.22 * k, ry = rx * 0.42;
      c.strokeStyle = "rgba(212,175,55," + (0.72 - k * 0.12).toFixed(2) + ")";
      c.lineWidth = k === 4 ? 1 : 2;
      c.beginPath(); c.ellipse(cx, cy, rx, ry, inc, 0, Math.PI * 2); c.stroke();
    }
    var gs = c.createRadialGradient(cx, cy, 2, cx, cy, 14);
    gs.addColorStop(0, "#fff3c4"); gs.addColorStop(1, "#d4af37");
    c.fillStyle = gs; c.beginPath(); c.arc(cx, cy, 11, 0, Math.PI * 2); c.fill();
    var a = t * 0.9, rx3 = R * 0.66, ry3 = rx3 * 0.42;
    var ex = Math.cos(a) * rx3, ey = Math.sin(a) * ry3;
    var px = cx + ex * Math.cos(inc) - ey * Math.sin(inc);
    var py = cy + ex * Math.sin(inc) + ey * Math.cos(inc);
    c.fillStyle = "#5a96dd"; c.beginPath(); c.arc(px, py, 6, 0, Math.PI * 2); c.fill();
    c.globalAlpha = ga;
    c.strokeStyle = "#d4af37"; c.lineWidth = 4;
    c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.stroke();
    c.restore();
  }

  registrarCena("titulo", {
    entrar: function () {
      ui.hud(false); ui.local("");
      if (w.AudioJ) w.AudioJ.musica("titulo");
      var temSave = !!state.avatar;
      var avisoVisual = "";
      if (temSave && !state.avatar.sprite && w.Arte && w.Arte.JOGAVEIS.length) {
        state.avatar.sprite = w.Arte.maisParecido(state.avatar);
        if (!state.avisoArte) {
          avisoVisual = '<p role="status">Seu personagem ganhou um novo visual. ' +
            'Use “Trocar visual” na tela inicial para escolher outro.</p>';
          state.avisoArte = true;
        }
        save();
      }
      var html = avisoVisual +
        (temSave
          ? '<p style="margin-bottom:10px;color:#eef1fa;text-shadow:1px 1px 0 #000">Pesquisador <b class="dourado">' + esc(state.avatar.nome) + "</b> em serviço.</p>" +
            '<button class="btn-j" id="bt-continuar">▶ Continuar</button> ' +
            (w.Arte && w.Arte.JOGAVEIS.length ? '<button class="btn-j fantasma" id="bt-visual">Trocar visual</button> ' : '') +
            '<button class="btn-j fantasma" id="bt-novo">Novo pesquisador</button> '
          : '<button class="btn-j" id="bt-iniciar">▶ Iniciar</button> ') +
        '<button class="btn-j fantasma" id="bt-vinheta">' + icone("filme") + ' Abertura</button> ' +
        '<button class="btn-j fantasma" id="bt-mudo" aria-label="Ligar ou desligar o som">' + icone(state.mudo ? "mudo" : "som") + "</button> " +
        '<button class="btn-j fantasma" id="bt-fs" aria-label="Tela cheia">' + icone("tela") + "</button>";
      ui.menu(html, "titulo");
      var bfs = ui.el("bt-fs"), palco = d.querySelector(".palco");
      if (palco.requestFullscreen) {
        bfs.onclick = function () {
          if (d.fullscreenElement) d.exitFullscreen();
          else palco.requestFullscreen();
        };
      } else bfs.style.display = "none";
      var bi = ui.el("bt-iniciar"), bc = ui.el("bt-continuar"), bn = ui.el("bt-novo");
      // perito novo entra pela vinheta de abertura; quem já tem save vai direto
      if (bi) bi.onclick = function () {
        ui.fecharMenu();
        if (w.Abertura) w.Abertura.vinheta(function () { trocarCena("editor"); });
        else trocarCena("editor");
      };
      // o jogo sempre retoma pela sala de aula: é de lá que as missões saem
      if (bc) bc.onclick = function () { ui.fecharMenu(); trocarCena("sala"); };
      var visual = ui.el("bt-visual");
      if (visual) visual.onclick = function () { ui.fecharMenu(); trocarCena("editor"); };
      if (bn) bn.onclick = function () {
        if (w.confirm("Começar do zero apaga o pesquisador e o progresso do jogo (as aulas do app ficam intactas). Continuar?")) zerar();
      };
      ui.el("bt-vinheta").onclick = function () {
        ui.fecharMenu();
        if (w.Abertura) w.Abertura.vinheta(function () { trocarCena("titulo"); }, true);
        else trocarCena("titulo");
      };
      ui.el("bt-mudo").onclick = function () {
        if (w.AudioJ) w.AudioJ.mute();
        this.innerHTML = icone(state.mudo ? "mudo" : "som");
      };
    },
    sair: function () { if (w.AudioJ) w.AudioJ.pararMusica(); },
    desenhar: function (c, t) {
      /* fundo: a ilustração do observatório à noite (arte_abertura.js, desenhada
         pelo abertura.js) com estrelas piscando no céu da cúpula; sem ela, o céu
         por código de antes. O pêndulo de Galileu fica nos dois casos. */
      if (w.Abertura && w.Abertura.fundo && w.Abertura.fundo(c, "titulo")) {
        for (var j = 0; j < ESTRELAS.length; j += 3) {
          var e = ESTRELAS[j];
          if (e.y > 300 || e.x < 180 || e.x > 780) continue;
          c.fillStyle = "rgba(232,235,245," + (0.5 * e.b * Math.max(0, Math.sin(t * e.v + j))).toFixed(3) + ")";
          c.fillRect(Math.round(e.x / 2) * 2, Math.round(e.y / 2) * 2, 2, 2);
        }
      } else {
        // céu
        var grad = c.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, "#060915"); grad.addColorStop(0.7, "#0b1230"); grad.addColorStop(1, "#111845");
        c.fillStyle = grad; c.fillRect(0, 0, W, H);
        for (var i = 0; i < ESTRELAS.length; i++) {
          var s = ESTRELAS[i];
          c.fillStyle = "rgba(232,235,245," + (s.b * (0.55 + 0.45 * Math.sin(t * s.v + i))) + ")";
          c.fillRect(s.x, s.y, 2, 2);
        }
      }
      // pêndulo (pivô no topo central)
      var ang = Math.sin(t * 1.15) * 0.42;
      var px = W / 2, py = -6, L = 300;
      var bx = px + Math.sin(ang) * L, by = py + Math.cos(ang) * L;
      c.strokeStyle = "#c9a44a"; c.lineWidth = 3;
      c.beginPath(); c.moveTo(px, py); c.lineTo(bx, by); c.stroke();
      var g2 = c.createRadialGradient(bx - 4, by - 4, 2, bx, by, 22);
      g2.addColorStop(0, "#ffe9a8"); g2.addColorStop(0.5, "#d8a23a"); g2.addColorStop(1, "#7a5a1a");
      c.fillStyle = g2;
      c.beginPath(); c.arc(bx, by, 20, 0, Math.PI * 2); c.fill();
      c.strokeStyle = "#3a2c0e"; c.lineWidth = 2; c.stroke();

      // relógio-órbita atrás do logotipo (o pêndulo é o de Galileu)
      var cx = W / 2;
      orbitas(c, cx, 208, 118, t);

      // logotipo
      c.textAlign = "center";
      // corpos escolhidos para as duas palavras fecharem a MESMA largura
      c.font = "700 76px 'IBM Plex Mono', monospace";
      c.lineWidth = 8; c.strokeStyle = "#1a1206";
      c.strokeText("CHRONO", cx, 188);
      var gA = c.createLinearGradient(0, 132, 0, 198);
      gA.addColorStop(0, "#ffe9a8"); gA.addColorStop(0.55, "#e6b850"); gA.addColorStop(1, "#9a7422");
      c.fillStyle = gA; c.fillText("CHRONO", cx, 188);
      c.font = "700 78px 'IBM Plex Mono', monospace";
      c.lineWidth = 8; c.strokeStyle = "#08131f";
      c.strokeText("MÉTODO", cx, 264);
      var gB = c.createLinearGradient(0, 200, 0, 270);
      gB.addColorStop(0, "#dbe9ff"); gB.addColorStop(0.55, "#5a96dd"); gB.addColorStop(1, "#2b5a9e");
      c.fillStyle = gB; c.fillText("MÉTODO", cx, 264);
      // contorno escuro: sobre a ilustração, as linhas não somem no céu claro da cúpula
      c.lineWidth = 4; c.strokeStyle = "rgba(6,9,21,.85)";
      c.font = "italic 17px 'IBM Plex Sans', sans-serif";
      c.strokeText("Viaje no tempo, investigue, convença", cx, 300);
      c.fillStyle = "#b9c2e6";
      c.fillText("Viaje no tempo, investigue, convença", cx, 300);
      c.font = "13px 'IBM Plex Sans', sans-serif";
      c.strokeText("uma criação do Prof. Leonardo · LEAP · campus Glória, UFU", cx, 322);
      c.fillStyle = "#8b97a6";
      c.fillText("uma criação do Prof. Leonardo · LEAP · campus Glória, UFU", cx, 322);
      c.textAlign = "start";
    }
  });

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* ---------- ícones em pixel ----------
     Desenhos de 12×12 (# = tinta), na cor do texto: os emojis do aparelho destoavam da moldura retrô. */
  var ICONES = {
    caderno: "..########..|.##......##.|###.####.##.|.##......##.|###.####.##.|.##......##.|###.###..##.|.##......##.|###......##.|.##......##.|..########..|............",
    som: "......#.....|.....##...#.|....###....#|######..#..#|######...#.#|######...#.#|######...#.#|######..#..#|....###....#|.....##...#.|......#.....|............",
    mudo: "......#.....|.....##.....|....###.....|######.#...#|######..#.#.|######...#..|######..#.#.|######.#...#|....###.....|.....##.....|......#.....|............",
    controle: "............|............|..########..|.##########.|##.####.##.#|#...##.##.##|##.#########|############|####....####|###......###|.#........#.|............",
    tela: "####....####|#..........#|#..........#|#..........#|............|............|............|............|#..........#|#..........#|#..........#|####....####",
    casa: ".....##.....|....####....|...######...|..########..|.##########.|############|.##########.|.###....###.|.###....###.|.###....###.|.###....###.|............",
    sair_tela: "..#......#..|..#......#..|###......###|............|............|............|............|............|............|###......###|..#......#..|..#......#..",
    filme: "############|#.##.##.##.#|############|#..........#|#...##.....#|#...####...#|#...#####..#|#...####...#|#...##.....#|#..........#|############|............"
  };
  function icone(nome) {
    var caminho = "";
    ICONES[nome].split("|").forEach(function (linha, y) {
      linha.replace(/#+/g, function (m, x) { caminho += "M" + x + " " + y + "h" + m.length + "v1h-" + m.length + "z"; return m; });
    });
    return '<svg class="ico" viewBox="0 0 12 12" aria-hidden="true"><path d="' + caminho + '"/></svg>';
  }

  /* ---------- API global ---------- */
  w.JOGO = {
    icone: icone,
    state: state, save: save, load: load,
    registrarCena: registrarCena, trocarCena: trocarCena,
    cenaAtual: function () { return atualId; },
    teclas: teclas, ui: ui, esc: esc,
    W: W, H: H, ESCALA: ESCALA, canvas: null, ctx: null,
    tempo: function () { return tempo; }
  };

  /* ---------- boot ---------- */
  function boot() {
    canvas = d.getElementById("tela");
    ctx = canvas.getContext("2d");
    w.JOGO.canvas = canvas; w.JOGO.ctx = ctx;
    /* Buffer casado com a tela (ver ESCALA, no alto deste arquivo), refeito
       sempre que a janela, a orientação ou a tela cheia mudam o tamanho do
       canvas. TODO o jogo continua desenhando em 960×540 lógicos; nenhuma
       coordenada muda, o que muda é quantos pixels reais cada uma vale. */
    canvas.width = 0;                      // força o primeiro ajuste
    ajustarResolucao();
    w.addEventListener("resize", agendarAjuste);
    w.addEventListener("orientationchange", agendarAjuste);
    d.addEventListener("fullscreenchange", agendarAjuste);
    load();
    initInput();
    // chips do HUD
    // os botões do painel de cima trocam o emoji pelo desenho em pixel
    [["chip-mudo", state.mudo ? "mudo" : "som"], ["chip-pad", "controle"], ["chip-fs", "tela"], ["chip-sair", "casa"]].forEach(function (q) {
      var e = d.getElementById(q[0]);
      if (e) e.innerHTML = icone(q[1]);
    });
    d.getElementById("chip-caderno").firstChild.nodeValue = "Caderno ";
    d.getElementById("chip-caderno").insertAdjacentHTML("afterbegin", icone("caderno"));
    d.getElementById("chip-mudo").onclick = function () {
      if (w.AudioJ) w.AudioJ.mute();
      this.innerHTML = icone(state.mudo ? "mudo" : "som");
    };
    d.getElementById("chip-sair").onclick = function () {
      if (w.Dialogo && w.Dialogo.aberto()) return;
      trocarCena("titulo");
    };
    d.getElementById("chip-caderno").onclick = function () {
      /* Com um painel aberto (Cena da Decisão, tabuleiro, epílogo, Portões do
         Tempo) o caderno SUBSTITUÍA o painel: a decisão perdia barra e
         credibilidade, e o epílogo perdia o callback que devolve à sala, e o
         aluno ficava no mapa sem saber por quê. O caderno só abre com o palco
         livre; durante uma decisão, as evidências já estão na própria mesa. */
      if (ui.menuAberto()) return;
      if (w.Investigacao) w.Investigacao.abrirCaderno();
    };
    // ---- controles de toque: d-pad contínuo + botão de ação ----
    w.__dpadDir = null;      // {dx,dy} enquanto um setor está pressionado
    w.__acao = false;        // consumida pela cena de mapa
    d.addEventListener("pointerdown", function marcaToque(e) {
      if (e.pointerType === "touch") d.body.classList.add("touchou");
    });
    d.querySelectorAll("#dpad .dp").forEach(function (b) {
      var par = b.getAttribute("data-dp").split(",");
      var dirV = { dx: +par[0], dy: +par[1] };
      function liga(e) { e.preventDefault(); w.AudioJ && w.AudioJ.acordar(); w.__dpadDir = dirV; }
      function solta() { if (w.__dpadDir === dirV) w.__dpadDir = null; }
      b.addEventListener("pointerdown", liga);
      b.addEventListener("pointerenter", function (e) { if (e.buttons) liga(e); });
      b.addEventListener("pointerup", solta);
      b.addEventListener("pointerleave", solta);
      b.addEventListener("pointercancel", solta);
    });
    d.getElementById("btn-acao").addEventListener("pointerdown", function (e) {
      e.preventDefault();
      if (w.Dialogo && w.Dialogo.aberto()) { w.Dialogo._avancar(); return; }
      w.__acao = true;
    });
    d.getElementById("chip-pad").onclick = function () {
      d.body.classList.toggle("forcar-controles");
    };
    /* Os chips do HUD são <span role="button" tabindex="0">: o CSS do pack foi
       feito para eles, então o teclado e o leitor de tela entram à mão. Enter e
       Espaço acionam o chip focado (e param aí, senão a mesma tecla ainda
       interagiria com a cena atrás). Depois de um clique ou toque o chip PERDE
       o foco: sem isso o próximo Enter da partida acionaria o chip em vez do
       jogo. */
    d.querySelectorAll("#hud .chip").forEach(function (c) {
      c.addEventListener("keydown", function (e) {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        e.stopPropagation();
        c.click();
      });
      c.addEventListener("pointerup", function () { c.blur(); });
    });
    // tela cheia (celular): no palco inteiro; some onde a API não existe (iOS)
    var fs = d.getElementById("chip-fs");
    var palco = d.querySelector(".palco");
    if (palco.requestFullscreen) {
      fs.onclick = function () {
        if (d.fullscreenElement) d.exitFullscreen();
        else palco.requestFullscreen();
      };
      d.addEventListener("fullscreenchange", function () {
        fs.innerHTML = icone(d.fullscreenElement ? "sair_tela" : "tela");
      });
    } else fs.style.display = "none";
    ui.badgeCaderno();
    (w.Arte ? w.Arte.pronta() : Promise.resolve()).catch(function () {
      if (w.console) w.console.warn("Arte: falha ao carregar as imagens do jogo");
    }).then(function () {
      trocarCena("titulo");
      w.requestAnimationFrame(loop);
    });
  }
  if (d.readyState !== "loading") boot();
  else d.addEventListener("DOMContentLoaded", boot);
})(window, document);
