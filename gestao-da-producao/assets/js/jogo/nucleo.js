/* ============================================================
   UAI-FI — nucleo.js
   Estado global, save/load (gp_jogo_v1), gerenciador de cenas,
   input unificado (teclado + toque), loop rAF e a cena de título.
   Carrega PRIMEIRO: define window.JOGO; os módulos seguintes se
   registram e o boot roda no DOMContentLoaded.

   O jogo NUNCA escreve nas chaves do curso (gp_progresso_v2,
   gp_autoteste_v1, gp_aluno_v1 e companhia): escrever em gp_aluno_v1
   dispararia o zeramento anti-compartilhamento do aluno.js e apagaria
   o progresso do aluno. O validador do pack barra por regex.
   ============================================================ */
(function (w, d) {
  "use strict";

  var KEY = "gp_jogo_v1";

  var state = {
    aluno: null,           // {nome, matricula}, assina a Avaliação de Desempenho
    avisoArte: false,
    avatar: null,          // criado no editor
    episodio: null,        // id do episódio em andamento
    cargo: 0,              // índice em Temporada.CARGOS
    canecas: [],           // troféu de cada promoção
    caderno: [],           // achados coletados (ids)
    achados: {},           // id -> objeto completo
    depoimentos: [],       // ids de depoimentos destravados
    kpis: null,            // placar vivo da empresa (Temporada semeia no 1º load)
    planos: {},            // episodio -> [ids das mudanças aprovadas]
    planosDelta: {},       // episodio -> {kpi: quanto ESTE plano pôs no placar}
    concluidos: [],        // episódios vencidos
    flags: {},             // progresso fino por episódio
    falados: [],           // ids de NPC já ouvidos (marcador do mapa)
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
     vinheta, texto, luz, marcadores e personagem) ganha os pixels de graça;
     tile e objeto são recunhados nessa escala pelo cenario.js. Portado do
     pack de Análise de Falhas, onde a mudança nasceu. */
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
    /* Faixa de objetivo. Dizer ONDE ir é metade do jogo num mapa pequeno:
       sem isto o jogador termina o setor e fica rodando à procura da porta. */
    objetivo: function (txt) {
      var e = ui.el("hud-obj");
      if (!e) return;
      if (!txt) { e.classList.remove("aberto"); return; }
      if (e.getAttribute("data-txt") !== txt) {
        e.innerHTML = txt;
        e.setAttribute("data-txt", txt);
      }
      e.classList.add("aberto");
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
    /* Janela sem foco não recebe keyup: quem troca de aba com a seta
       pressionada volta e encontra o gestor andando sozinho até a parede.
       Soltar tudo ao perder o foco resolve, e vale também para o d-pad. */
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
      ctx.fillStyle = "#0f0e0d";
      ctx.fillRect(0, 0, W, H);
      if (atual.desenhar) atual.desenhar(ctx, tempo);
      enquadrar();
    }
    // fade de transição entre cenas
    if (fade !== fadeAlvo) {
      fade += (fadeAlvo > fade ? 1 : -1) * dt * 5;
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

  /* ---------- cena: título, a fachada da UAI-FI à noite ----------
     Sem estrela e sem pêndulo: aqui o letreiro da empresa é o logotipo, e a
     antena no telhado pulsa os arcos de Wi-Fi. A antena fica FORA do eixo
     central de propósito, senão o mastro corta a palavra UAI-FI. */
  var JANELAS = [];
  (function () {
    var rnd = 20260815;
    function r() { rnd = (rnd * 1103515245 + 12345) % 2147483648; return rnd / 2147483648; }
    for (var lin = 0; lin < 2; lin++) {
      for (var col = 0; col < 10; col++) {
        JANELAS.push({ x: 232 + col * 50, y: 292 + lin * 48, on: r() > 0.40, f: r() * 6 });
      }
    }
  })();

  function arcosWifi(c, cx, cy, t, cor) {
    for (var k = 1; k <= 3; k++) {
      var a = 0.25 + 0.75 * Math.max(0, Math.sin(t * 1.6 - k * 0.5));
      c.strokeStyle = "rgba(" + cor + "," + a.toFixed(3) + ")";
      c.lineWidth = 3;
      c.beginPath();
      c.arc(cx, cy, k * 13, -Math.PI * 0.82, -Math.PI * 0.18);
      c.stroke();
    }
  }

  registrarCena("titulo", {
    entrar: function () {
      ui.hud(false); ui.local(""); ui.objetivo("");
      if (w.AudioJ) w.AudioJ.musica("titulo");
      var temSave = !!state.avatar;
      var html =
        (temSave
          ? '<p style="margin-bottom:10px;color:#f4efe4;text-shadow:1px 1px 0 #000">' +
            esc(state.avatar.nome) + ' está no expediente.</p>' +
            '<button class="btn-j" id="bt-continuar">▶ Continuar</button> ' +
            '<button class="btn-j fantasma" id="bt-visual">Trocar visual</button> ' +
            '<button class="btn-j fantasma" id="bt-novo">Novo funcionário</button> '
          : '<button class="btn-j" id="bt-iniciar">▶ Assistir</button> ') +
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
      if (bi) bi.onclick = function () {
        ui.fecharMenu();
        // a série começa pelo cold open; sem o ep00 carregado, cai no editor
        if (w.Ep00 && w.Ep00.abrirSerie) w.Ep00.abrirSerie();
        else trocarCena("editor");
      };
      // o expediente sempre retoma pela sala de reuniões: é de lá que a pauta sai
      if (bc) bc.onclick = function () { ui.fecharMenu(); trocarCena("sala"); };
      if (temSave) ui.el("bt-visual").onclick = function () { trocarCena("editor"); };
      if (bn) bn.onclick = function () {
        if (w.confirm("Começar do zero apaga o seu personagem e o progresso do jogo. As aulas do aplicativo ficam intactas. Continuar?")) zerar();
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
      /* fundo: a ilustração da sede à noite (arte_abertura.js, desenhada pelo
         abertura.js), com as ondas da antena e a placa da recepção por cima;
         sem ela, a fachada por código de antes */
      if (w.Abertura && w.Abertura.fundo && w.Abertura.fundo(c, "titulo")) {
        arcosWifi(c, 479, 276, t, "255,214,150");
        c.textAlign = "center";
        c.font = "700 11px 'IBM Plex Mono', monospace";
        c.fillStyle = "#5a3a1c"; c.fillText("UAI-FI TECNOLOGIA", 480, 307);
      } else {
        /* céu: azul de fim de noite virando âmbar na altura das luzes da rua */
        var g = c.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, "#080b12"); g.addColorStop(0.5, "#121016"); g.addColorStop(1, "#2a1d12");
        c.fillStyle = g; c.fillRect(0, 0, W, H);

        /* asfalto do estacionamento, com as vagas */
        c.fillStyle = "#141210"; c.fillRect(0, 420, W, H - 420);
        c.fillStyle = "#241f18";
        for (var v = 0; v < 9; v++) c.fillRect(48 + v * 108, 452, 3, 42);

        /* prédio: corpo, platibanda e uma faixa de sombra do lado direito */
        c.fillStyle = "#2b2620"; c.fillRect(210, 262, 540, 158);
        c.fillStyle = "#221d17"; c.fillRect(690, 262, 60, 158);
        c.fillStyle = "#1a1611"; c.fillRect(210, 262, 540, 15);
        c.fillStyle = "#332c23"; c.fillRect(210, 277, 540, 3);

        /* janelas em duas fileiras: algumas acesas, piscando devagar */
        for (var j = 0; j < JANELAS.length; j++) {
          var q = JANELAS[j];
          c.fillStyle = q.on
            ? "rgba(232,184,123," + (0.5 + 0.35 * Math.sin(t * 0.7 + q.f)).toFixed(3) + ")"
            : "#17130f";
          c.fillRect(q.x, q.y, 32, 30);
          c.fillStyle = "rgba(0,0,0,.35)";
          c.fillRect(q.x, q.y + 13, 32, 2);
        }

        /* entrada iluminada, com a marquise e o facho no chão */
        c.fillStyle = "rgba(232,184,123,.10)";
        c.beginPath(); c.moveTo(432, 420); c.lineTo(500, 420);
        c.lineTo(524, 470); c.lineTo(408, 470); c.closePath(); c.fill();
        c.fillStyle = "#e8b87b"; c.fillRect(440, 372, 52, 48);
        c.fillStyle = "#2b2620"; c.fillRect(464, 372, 4, 48);
        c.fillStyle = "#3a332a"; c.fillRect(428, 362, 76, 10);

        /* placa da recepção, à esquerda da porta */
        c.fillStyle = "#171310"; c.fillRect(252, 376, 168, 26);
        c.strokeStyle = "#5a4c36"; c.lineWidth = 2; c.strokeRect(252, 376, 168, 26);
        c.textAlign = "center";
        c.font = "700 13px 'IBM Plex Mono', monospace";
        c.fillStyle = "#c98f4f"; c.fillText("UAI-FI TECNOLOGIA", 336, 394);

        /* antena no canto esquerdo do telhado: longe do eixo do subtítulo */
        c.strokeStyle = "#4a4034"; c.lineWidth = 4;
        c.beginPath(); c.moveTo(240, 262); c.lineTo(240, 228); c.stroke();
        c.fillStyle = "#5a4c36"; c.fillRect(234, 224, 12, 6);
        arcosWifi(c, 240, 224, t, "232,184,123");

        /* poste da direita: dá profundidade e derrama luz quente no asfalto */
        c.strokeStyle = "#3a332a"; c.lineWidth = 5;
        c.beginPath(); c.moveTo(846, 466); c.lineTo(846, 306); c.stroke();
        c.beginPath(); c.moveTo(846, 306); c.lineTo(806, 300); c.stroke();
        c.fillStyle = "#f4dcb8"; c.fillRect(792, 296, 26, 9);
        var luz = c.createRadialGradient(805, 306, 8, 805, 470, 150);
        luz.addColorStop(0, "rgba(244,220,184,.20)");
        luz.addColorStop(1, "rgba(244,220,184,0)");
        c.fillStyle = luz;
        c.beginPath(); c.moveTo(805, 302); c.lineTo(700, 490); c.lineTo(920, 490); c.closePath(); c.fill();
      }

      /* letreiro: o terço de cima do palco é só dele */
      c.textAlign = "center";
      c.font = "700 66px 'IBM Plex Mono', monospace";
      c.lineWidth = 9; c.strokeStyle = "#0b0906";
      c.strokeText("UAI-FI", W / 2, 158);
      var gl = c.createLinearGradient(0, 104, 0, 168);
      gl.addColorStop(0, "#ffe6c4"); gl.addColorStop(0.52, "#e8b87b"); gl.addColorStop(1, "#8c6230");
      c.fillStyle = gl; c.fillText("UAI-FI", W / 2, 158);
      // contorno escuro: sobre a ilustração, as linhas passam diante do céu e do asfalto
      c.lineWidth = 4; c.strokeStyle = "rgba(11,9,6,.85)";
      c.font = "italic 17px 'IBM Plex Sans', sans-serif";
      c.strokeText("Temporada 1 · gestão da produção em 14 episódios", W / 2, 192);
      c.fillStyle = "#d8cdb8";
      c.fillText("Temporada 1 · gestão da produção em 14 episódios", W / 2, 192);
      c.font = "13px 'IBM Plex Sans', sans-serif";
      c.strokeText("uma criação do Prof. Leonardo · FEMEC · UFU · \u201cSinal forte, uai.\u201d", W / 2, 516);
      c.fillStyle = "#b3a990";
      c.fillText("uma criação do Prof. Leonardo · FEMEC · UFU · \u201cSinal forte, uai.\u201d", W / 2, 516);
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
    state: state, save: save, load: load,
    registrarCena: registrarCena, trocarCena: trocarCena,
    cenaAtual: function () { return atualId; },
    teclas: teclas, ui: ui, esc: esc, icone: icone,
    W: W, H: H, ESCALA: ESCALA, canvas: null, ctx: null,
    tempo: function () { return tempo; }
  };

  /* ---------- boot ---------- */
  async function boot() {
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
    if (w.Arte) await w.Arte.pronta();
    if (state.avatar && !state.avatar.sprite && w.Arte && w.Arte.JOGAVEIS.length) {
      state.avatar.sprite = w.Arte.maisParecido(state.avatar);
      if (!state.avisoArte) ui.toast("Seu crachá ganhou o visual mais parecido com o anterior.");
      state.avisoArte = true;
      save();
    }
    initInput();
    // chips do HUD
    /* aria-pressed precisa acompanhar o estado, senão o leitor de tela
       anuncia "não pressionado" com o som já mudo. */
    function marcar(id, ligado, rotulo) {
      var e = d.getElementById(id);
      if (!e) return;
      e.setAttribute("aria-pressed", ligado ? "true" : "false");
      if (rotulo) e.setAttribute("aria-label", rotulo);
    }
    ui.marcarChip = marcar;
    // os botões do painel de cima trocam o emoji pelo desenho em pixel
    [["chip-mudo", state.mudo ? "mudo" : "som"], ["chip-pad", "controle"], ["chip-fs", "tela"], ["chip-sair", "casa"]].forEach(function (q) {
      d.getElementById(q[0]).innerHTML = icone(q[1]);
    });
    d.getElementById("chip-caderno").firstChild.nodeValue = "Campo ";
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
      if (w.Campo) w.Campo.abrirCaderno();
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
    // tela cheia (celular): no palco inteiro; some onde a API não existe (iOS)
    var fs = d.getElementById("chip-fs");
    var palco = d.querySelector(".palco");
    if (palco.requestFullscreen) {
      fs.onclick = function () {
        if (d.fullscreenElement) d.exitFullscreen();
        else palco.requestFullscreen();
      };
      d.addEventListener("fullscreenchange", function () {
        fs.textContent = d.fullscreenElement ? "🗗" : "⛶";
      });
    } else fs.style.display = "none";
    ui.badgeCaderno();
    trocarCena("titulo");
    w.requestAnimationFrame(loop);
  }
  if (d.readyState !== "loading") boot();
  else d.addEventListener("DOMContentLoaded", boot);
})(window, document);
