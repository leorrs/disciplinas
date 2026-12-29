/* ============================================================
   UAI-FI, abertura.js
   O formato de série, em três peças:
     COLD OPEN  cena cômica antes de tudo, sobre um fundo desenhado;
     VINHETA    quatro planos de estabelecimento com cartões de elenco,
                fechando no logotipo, com o tema ORIGINAL do audio.js;
     TAG        a piada de quinze segundos que fecha o episódio.

   Nada aqui reproduz ativo, marca, personagem ou trilha de série
   existente. A homenagem está na ESTRUTURA. Os planos eram desenhados
   por código; desde 18/11/2026 são ilustrações em pixel art com o texto
   e o movimento por código em cima (ver FUNDOS EM IMAGEM, abaixo).
   ============================================================ */
(function (w, d) {
  "use strict";

  var CHAVE_SESSAO = "gp_jogo_vinheta";
  var API = { _fundo: null };
  var DUR_PLANO = 2.0;                              // segundos por plano
  var DUR_LOGO = 2.4;
  var DURACAO = 4 * DUR_PLANO + DUR_LOGO;           // 10,4 s

  /* um cartão por plano, como nos créditos de abertura de série */
  var CARTOES = [
    { nome: "LEONARDO", papel: "Diretor-Geral", id: "prof" },
    { nome: "NAYARA ÁVILA", papel: "PCP", id: "gp_nayara" },
    { nome: "WAGNER PRADO", papel: "Teste de RF", id: "gp_waguinho" },
    { nome: "TÉO MATTOS", papel: "SMT", id: "gp_teo" }
  ];

  var reduzido = false;
  try {
    reduzido = !!(w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches);
  } catch (e) {}

  /* ---------- planos de estabelecimento (desenhados, zero arquivo) ---------- */

  function ceuTarde(c) {
    var g = c.createLinearGradient(0, 0, 0, 540);
    g.addColorStop(0, "#1d2c3a"); g.addColorStop(0.52, "#4a4234"); g.addColorStop(1, "#8a6a41");
    c.fillStyle = g; c.fillRect(0, 0, 960, 540);
  }

  /* plano 1: a placa da rodovia chegando em Uberlândia */
  function planoPlaca(c, t) {
    ceuTarde(c);
    // morro ao fundo
    c.fillStyle = "#2f2a20";
    c.beginPath(); c.moveTo(0, 396); c.lineTo(230, 330); c.lineTo(520, 384);
    c.lineTo(760, 340); c.lineTo(960, 392); c.lineTo(960, 540); c.lineTo(0, 540);
    c.closePath(); c.fill();
    // pista
    c.fillStyle = "#22201d"; c.fillRect(0, 400, 960, 140);
    c.fillStyle = "#3a352c"; c.fillRect(0, 400, 960, 4);
    c.fillStyle = "#c9b47a";
    var desl = (t * 150) % 92;
    for (var i = -1; i < 12; i++) c.fillRect(i * 92 + desl, 472, 48, 6);
    // postes da placa
    c.fillStyle = "#4a4034"; c.fillRect(322, 254, 12, 150); c.fillRect(598, 254, 12, 150);
    // placa verde de rodovia
    c.fillStyle = "#1e5c34"; c.fillRect(268, 150, 396, 112);
    c.strokeStyle = "#e8ece6"; c.lineWidth = 4; c.strokeRect(276, 158, 380, 96);
    c.textAlign = "center";
    c.fillStyle = "#e8ece6";
    c.font = "700 19px 'IBM Plex Sans', sans-serif";
    c.fillText("BEM-VINDO A", 466, 190);
    c.font = "700 44px 'IBM Plex Sans', sans-serif";
    c.fillText("UBERLÂNDIA", 466, 234);
    c.textAlign = "start";
  }

  /* plano 2: a fachada, com a antena piscando */
  function planoFachada(c, t) {
    ceuTarde(c);
    c.fillStyle = "#191510"; c.fillRect(0, 448, 960, 92);
    c.fillStyle = "#2b2620"; c.fillRect(220, 214, 520, 234);
    c.fillStyle = "#221d17"; c.fillRect(220, 214, 520, 18);
    for (var lin = 0; lin < 3; lin++) {
      for (var col = 0; col < 10; col++) {
        c.fillStyle = ((lin * 10 + col + 3) % 4) ? "#e8b87b" : "#16130f";
        c.fillRect(246 + col * 48, 256 + lin * 56, 32, 36);
      }
    }
    // entrada
    c.fillStyle = "#e8b87b"; c.fillRect(452, 388, 56, 60);
    c.fillStyle = "#2b2620"; c.fillRect(478, 388, 4, 60);
    // antena
    c.strokeStyle = "#4a4034"; c.lineWidth = 5;
    c.beginPath(); c.moveTo(480, 214); c.lineTo(480, 162); c.stroke();
    for (var k = 1; k <= 3; k++) {
      var a = 0.2 + 0.8 * Math.max(0, Math.sin(t * 3 - k * 0.6));
      c.strokeStyle = "rgba(232,184,123," + a.toFixed(3) + ")";
      c.lineWidth = 3;
      c.beginPath(); c.arc(480, 162, k * 14, -Math.PI * 0.82, -Math.PI * 0.18); c.stroke();
    }
    c.textAlign = "center";
    c.font = "700 30px 'IBM Plex Mono', monospace";
    c.fillStyle = "#f4e6cb"; c.fillText("UAI-FI", 480, 202);
    c.textAlign = "start";
  }

  /* plano 3: a linha SMT vista de cima, esteira andando */
  function planoFabrica(c, t) {
    c.fillStyle = "#171614"; c.fillRect(0, 0, 960, 540);
    c.fillStyle = "#23211d"; c.fillRect(0, 176, 960, 188);
    c.fillStyle = "#332f28";
    var passo = (t * 90) % 60;
    for (var i = -1; i < 18; i++) c.fillRect(i * 60 + passo, 182, 34, 176);
    // placas verdes andando na esteira
    for (var j = 0; j < 6; j++) {
      var px = ((t * 90) + j * 170) % 1090 - 70;
      c.fillStyle = "#2f6b4a"; c.fillRect(px, 244, 56, 42);
      c.fillStyle = "#c9b47a"; c.fillRect(px + 8, 252, 12, 10);
      c.fillRect(px + 32, 264, 16, 8);
      c.fillStyle = "#8fb8a0"; c.fillRect(px + 8, 272, 22, 3);
    }
    // máquinas nas duas pontas
    c.fillStyle = "#3a352c"; c.fillRect(110, 52, 190, 116); c.fillRect(660, 52, 190, 116);
    c.fillStyle = "#e8b87b"; c.fillRect(140, 82, 20, 11); c.fillRect(690, 82, 20, 11);
    c.fillStyle = "#7aa7c7"; c.fillRect(170, 82, 12, 11); c.fillRect(720, 82, 12, 11);
    c.fillStyle = "#3a352c"; c.fillRect(356, 380, 248, 116);
    c.fillStyle = "#ef6b5e"; c.fillRect(390, 410, 22, 13);
    c.fillStyle = "#34d07f"; c.fillRect(424, 410, 22, 13);
    c.fillStyle = "#8c7a5c";
    c.font = "13px 'IBM Plex Mono', monospace";
    c.fillText("SMT · AOI · MONTAGEM · TESTE DE RF", 330, 522);
  }

  /* plano 4: a sala de reuniões vazia, com a caneca sobre a mesa */
  function planoReuniao(c, t) {
    c.fillStyle = "#1b1814"; c.fillRect(0, 0, 960, 540);
    // quadro branco com um gráfico rabiscado
    c.fillStyle = "#2f4f43"; c.fillRect(120, 62, 360, 194);
    c.strokeStyle = "#d8cdb8"; c.lineWidth = 4; c.strokeRect(120, 62, 360, 194);
    c.strokeStyle = "#e8dcc4"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(160, 200); c.lineTo(230, 150); c.lineTo(300, 178);
    c.lineTo(370, 108); c.stroke();
    c.strokeStyle = "#c98f4f"; c.lineWidth = 2;
    c.beginPath(); c.moveTo(150, 218); c.lineTo(440, 218); c.stroke();
    // flip chart
    c.fillStyle = "#efe6d3"; c.fillRect(560, 62, 200, 200);
    c.strokeStyle = "#8c7a5c"; c.lineWidth = 2; c.strokeRect(560, 62, 200, 200);
    c.fillStyle = "#8c7a5c";
    c.fillRect(586, 102, 148, 6); c.fillRect(586, 130, 120, 6); c.fillRect(586, 158, 136, 6);
    c.fillStyle = "#c98f4f"; c.fillRect(586, 186, 90, 8);
    // mesa oval
    c.fillStyle = "#241d16";
    c.beginPath(); c.ellipse(480, 408, 300, 96, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#3a2f24";
    c.beginPath(); c.ellipse(480, 396, 300, 96, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#4a3c2d";
    c.beginPath(); c.ellipse(480, 392, 284, 86, 0, 0, Math.PI * 2); c.fill();
    // cadeiras: uma delas gira sozinha
    for (var i = 0; i < 7; i++) {
      var a = Math.PI * (0.1 + i * 0.13);
      var gira = i === 3 ? Math.sin(t * 1.6) * 5 : 0;
      c.fillStyle = i === 3 ? "#5a4c36" : "#2a241d";
      c.fillRect(480 + Math.cos(a) * 352 - 22 + gira, 356 + Math.sin(a) * 132 - 16, 44, 34);
    }
    /* a caneca, o troféu do chefe. A largura vem do texto, não o contrário:
       "DO MUNDO" é a linha mais comprida e é ela que define o corpo. */
    caneca(c, 468, 364);
  }

  /* a peça em pixel art, modelada em 3D e reduzida (_arte_jogos/aberturas/gp/caneca_blender.py); (cx, cy) é o centro
     do corpo. Sem a imagem, o desenho por código abaixo. */
  function caneca(c, cx, cy) {
    var img = imagem("caneca");
    if (img) {
      c.save();
      c.fillStyle = "rgba(60,26,8,.35)";
      c.beginPath(); c.ellipse(cx + 4, cy + 18, 31, 7, 0, 0, Math.PI * 2); c.fill();
      c.imageSmoothingEnabled = false;
      c.drawImage(img, cx - 25, cy + 22 - img.naturalHeight / 2, img.naturalWidth / 2, img.naturalHeight / 2);
      c.restore();
      API._caneca = true;
      return;
    }
    API._caneca = false;
    c.fillStyle = "#efe6d3"; c.fillRect(cx - 27, cy - 24, 54, 42);
    c.fillStyle = "#d8cdb8"; c.fillRect(cx - 27, cy + 14, 54, 4);
    // a asa fecha PARA DENTRO do corpo, senão flutua solta ao lado da caneca
    c.strokeStyle = "#efe6d3"; c.lineWidth = 6;
    c.beginPath(); c.arc(cx + 26, cy - 4, 12, -1.9, 1.9); c.stroke();
    c.fillStyle = "#8c6230";
    c.font = "700 9px 'IBM Plex Mono', monospace";
    c.textAlign = "center";
    c.fillText("MELHOR", cx, cy - 11);
    c.fillText("CHEFE", cx, cy);
    c.fillText("DO MUNDO", cx, cy + 11);
    c.textAlign = "start";
  }

  /* ============================================================
     FUNDOS EM IMAGEM (18/11/2026). Os quatro planos, o fundo do logotipo e
     a tela de título ganharam ilustrações em pixel art da biblioteca da
     família (_arte_jogos/aberturas/gp), embutidas no arte_abertura.js, que
     o gerar_abertura.py gera. A imagem é só o cenário: todo texto (a placa,
     o letreiro, a caneca) e o que se mexe (as ondas da antena, as placas na
     esteira) continuam em código por cima, com a grafia exata. Os mesmos
     fundos servem ao cold open e à tag. Sem o módulo, ou com imagem que não
     decodificou, cada plano cai no desenho por código acima, intacto.
     ============================================================ */
  var IMAGENS = {}, CARREGANDO = [];
  (function () {
    var fontes = w.ARTE_ABERTURA || {};
    Object.keys(fontes).forEach(function (nome) {
      var img = new w.Image();
      CARREGANDO.push(new Promise(function (fim) { img.onload = img.onerror = function () { fim(); }; }));
      img.src = fontes[nome];
      IMAGENS[nome] = img;
    });
  })();

  function imagem(nome) {
    var img = IMAGENS[nome];
    return img && img.complete && img.naturalWidth > 0 ? img : null;
  }

  /* o fundo inteiro, ampliado por vizinho mais próximo; false se não há imagem */
  function fundo(c, nome) {
    var img = imagem(nome);
    if (!img) return false;
    c.save();
    c.imageSmoothingEnabled = false;
    c.drawImage(img, 0, 0, 960, 540);
    c.restore();
    API._fundo = nome;
    return true;
  }

  /* texto com contorno escuro, para ler sobre qualquer pedaço da ilustração */
  function rotulo(c, texto, x, y, fonte, cor) {
    c.font = fonte;
    c.lineWidth = 4; c.strokeStyle = "rgba(12,10,9,.85)";
    c.strokeText(texto, x, y);
    c.fillStyle = cor; c.fillText(texto, x, y);
  }

  /* Onde cada coisa cai em cada ilustração, no quadro 960×540. Medido nas
     imagens de _arte_jogos/aberturas/gp; trocar a imagem pede conferir. */
  var G = {
    placa: [453, 206],          // centro do miolo verde da placa da rodovia
    letreiro: [480, 201],       // centro da faixa lisa acima do telhado
    antena: [481, 156],         // topo do mastro da fachada
    esteira: [253, 34],         // topo e altura das placas na esteira
    quadro: [121, 72],          // canto do quadro branco (360×180)
    flip: [536, 77],            // canto da folha do flip chart
    caneca: [481, 366]          // centro da caneca, sobre a mesa
  };

  function placaArte(c, t) {
    c.textAlign = "center";
    c.fillStyle = "#e8ece6";
    c.font = "700 19px 'IBM Plex Sans', sans-serif";
    c.fillText("BEM-VINDO A", G.placa[0], G.placa[1] - 14);
    c.font = "700 44px 'IBM Plex Sans', sans-serif";
    c.fillText("UBERLÂNDIA", G.placa[0], G.placa[1] + 30);
    c.textAlign = "start";
  }

  function fachadaArte(c, t) {
    var x = G.antena[0], y = G.antena[1];
    for (var k = 1; k <= 3; k++) {
      var a = 0.2 + 0.8 * Math.max(0, Math.sin(t * 3 - k * 0.6));
      c.strokeStyle = "rgba(255,214,150," + a.toFixed(3) + ")";
      c.lineWidth = 3;
      c.beginPath(); c.arc(x, y, k * 14, -Math.PI * 0.82, -Math.PI * 0.18); c.stroke();
    }
    c.textAlign = "center";
    c.font = "700 30px 'IBM Plex Mono', monospace";
    c.fillStyle = "#5a3a1c";
    c.fillText("UAI-FI", G.letreiro[0], G.letreiro[1] + 11);
    c.textAlign = "start";
  }

  function fabricaArte(c, t) {
    var y = G.esteira[0], a = G.esteira[1];
    for (var j = 0; j < 6; j++) {
      var px = Math.round(((t * 90) + j * 170) % 1090 - 70);
      c.fillStyle = "#14231a"; c.fillRect(px - 2, y - 2, 52, a + 4);
      c.fillStyle = "#2f6b4a"; c.fillRect(px, y, 48, a);
      c.fillStyle = "#3f8a60"; c.fillRect(px, y, 48, 4);
      c.fillStyle = "#c9b47a"; c.fillRect(px + 6, y + 8, 10, 8); c.fillRect(px + 28, y + 16, 14, 6);
      c.fillStyle = "#1b1b1b"; c.fillRect(px + 22, y + 6, 6, 6);
      c.fillStyle = "#8fb8a0"; c.fillRect(px + 6, y + a - 8, 20, 2);
    }
    c.textAlign = "start";
    rotulo(c, "SMT · AOI · MONTAGEM · TESTE DE RF", 330, 522, "13px 'IBM Plex Mono', monospace", "#e8dcc4");
  }

  function reuniaoArte(c, t) {
    // o gráfico rabiscado de pincel no quadro branco
    var qx = G.quadro[0], qy = G.quadro[1];
    c.strokeStyle = "#2d5d8a"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(qx + 40, qy + 138); c.lineTo(qx + 110, qy + 88); c.lineTo(qx + 180, qy + 116);
    c.lineTo(qx + 250, qy + 46); c.stroke();
    c.strokeStyle = "#b5462f"; c.lineWidth = 2;
    c.beginPath(); c.moveTo(qx + 30, qy + 156); c.lineTo(qx + 320, qy + 156); c.stroke();
    // as linhas do flip chart
    var fx = G.flip[0], fy = G.flip[1];
    c.fillStyle = "#8c7a5c";
    c.fillRect(fx + 40, fy + 40, 148, 6); c.fillRect(fx + 40, fy + 68, 120, 6); c.fillRect(fx + 40, fy + 96, 136, 6);
    c.fillStyle = "#c98f4f"; c.fillRect(fx + 40, fy + 124, 90, 8);
    caneca(c, G.caneca[0], G.caneca[1]);
  }

  /* cada plano: a ilustração com as camadas por cima, ou o desenho por código */
  function plano(nome, arte, codigo) {
    return function (c, t) {
      if (fundo(c, nome)) arte(c, t);
      else { API._fundo = null; codigo(c, t); }
    };
  }

  var PLANOS = [plano("rodovia", placaArte, planoPlaca), plano("fachada", fachadaArte, planoFachada),
                plano("fabrica", fabricaArte, planoFabrica), plano("reuniao", reuniaoArte, planoReuniao)];

  /* os mesmos fundos servem de cenário parado ao cold open e à tag */
  var FUNDOS = { rodovia: PLANOS[0], recepcao: PLANOS[1],
                 fabrica: PLANOS[2], reuniao: PLANOS[3] };

  /* ---------- cartão de elenco ---------- */
  function cartao(c, i, p) {
    // p vai de 0 a 1 dentro do plano; o cartão entra em 12% e sai em 88%
    var a = p < 0.12 ? p / 0.12 : (p > 0.88 ? (1 - p) / 0.12 : 1);
    a = Math.max(0, Math.min(1, a));
    if (a <= 0) return;
    var dx = (1 - a) * -26;
    var cc = CARTOES[i];
    c.save();
    c.globalAlpha = a;
    c.fillStyle = "rgba(12,10,9,.84)";
    c.fillRect(58 + dx, 428, 312, 60);
    c.fillStyle = "#c98f4f"; c.fillRect(58 + dx, 428, 5, 60);
    // o retrato sai da biblioteca da família, quando a arte em imagens está no jogo
    var p = w.Arte && w.Arte.personagem && w.Arte.personagem(cc.id), tx = 78;
    if (p && p.retrato) {
      c.imageSmoothingEnabled = false;
      c.drawImage(p.retrato, 63 + dx, 428, 60, 60);
      tx = 134;
    }
    c.fillStyle = "#faf8f4";
    c.font = "700 24px 'IBM Plex Sans', sans-serif";
    c.fillText(cc.nome, tx + dx, 457);
    c.fillStyle = "#e8b87b";
    c.font = "14px 'IBM Plex Sans', sans-serif";
    c.fillText(cc.papel, tx + dx, 477);
    c.restore();
  }

  function logo(c, p) {
    var a = Math.min(1, p / 0.35);
    var esc = 0.86 + 0.14 * Math.min(1, p / 0.5);
    // a sede à noite, bem escurecida, ou o fundo liso de antes
    if (fundo(c, "titulo")) { c.fillStyle = "rgba(15,14,13,.72)"; c.fillRect(0, 0, 960, 540); }
    else { API._fundo = null; c.fillStyle = "#0f0e0d"; c.fillRect(0, 0, 960, 540); }
    c.save();
    c.globalAlpha = a;
    c.translate(480, 250); c.scale(esc, esc); c.translate(-480, -250);
    c.textAlign = "center";
    c.font = "700 92px 'IBM Plex Mono', monospace";
    c.lineWidth = 10; c.strokeStyle = "#0b0906";
    c.strokeText("UAI-FI", 480, 268);
    var g = c.createLinearGradient(0, 190, 0, 280);
    g.addColorStop(0, "#ffe6c4"); g.addColorStop(0.55, "#e8b87b"); g.addColorStop(1, "#8c6230");
    c.fillStyle = g; c.fillText("UAI-FI", 480, 268);
    for (var k = 1; k <= 3; k++) {
      var aa = Math.max(0, Math.min(1, (p - 0.28 - k * 0.08) * 6));
      c.strokeStyle = "rgba(232,184,123," + aa.toFixed(3) + ")";
      c.lineWidth = 5;
      c.beginPath(); c.arc(480, 196, 22 + k * 22, -Math.PI * 0.78, -Math.PI * 0.22); c.stroke();
    }
    if (p > 0.48) {
      c.globalAlpha = a * Math.min(1, (p - 0.48) * 4);
      c.font = "italic 21px 'IBM Plex Sans', sans-serif";
      c.lineWidth = 5; c.strokeStyle = "rgba(12,10,9,.9)";
      c.strokeText("Sinal forte, uai.", 480, 308);
      c.fillStyle = "#d8cdb8";
      c.fillText("Sinal forte, uai.", 480, 308);
    }
    c.textAlign = "start";
    c.restore();
  }

  /* ---------- cena: vinheta ---------- */
  var vt = 0, vCb = null;

  function encerrarVinheta() {
    if (w.AudioJ && w.AudioJ.pararTema) w.AudioJ.pararTema();
    var cb = vCb; vCb = null;
    try { w.sessionStorage.setItem(CHAVE_SESSAO, "1"); } catch (e) {}
    if (cb) cb();
  }

  w.JOGO.registrarCena("vinheta", {
    entrar: function () {
      vt = 0;
      w.JOGO.ui.fecharMenu();
      w.JOGO.ui.hud(false);
      w.JOGO.ui.local("");
      if (w.AudioJ) { w.AudioJ.acordar(); w.AudioJ.tema(); }
    },
    sair: function () { if (w.AudioJ && w.AudioJ.pararTema) w.AudioJ.pararTema(); },
    atualizar: function (dt) {
      vt += dt;
      if (vt >= DURACAO) encerrarVinheta();
    },
    aoTocar: function () { encerrarVinheta(); },
    aoTecla: function () { encerrarVinheta(); },
    desenhar: function (c) {
      // com ?dev=1 dá para congelar o relógio da vinheta: window.__vinhetaT
      var t = (typeof w.__vinhetaT === "number") ? w.__vinhetaT : vt;
      if (t < 4 * DUR_PLANO) {
        var i = Math.min(3, Math.floor(t / DUR_PLANO));
        var p = (t - i * DUR_PLANO) / DUR_PLANO;
        /* o último plano fecha devagar na caneca, até dar para ler a estampa */
        if (i === 3) {
          var e = Math.max(0, Math.min(1, (p - 0.08) / 0.62)); e = e * e * (3 - 2 * e);
          c.save();
          c.translate(490 + 90 * e, 352 - 62 * e); c.scale(1 + 1.8 * e, 1 + 1.8 * e); c.translate(-490, -352);
          PLANOS[i](c, t);
          c.restore();
        } else PLANOS[i](c, t);
        // corte seco entre planos: um clarão de três quadros
        if (p < 0.05) {
          c.fillStyle = "rgba(250,248,244," + ((0.05 - p) * 8).toFixed(3) + ")";
          c.fillRect(0, 0, 960, 540);
        }
        cartao(c, i, p);
      } else {
        logo(c, (t - 4 * DUR_PLANO) / DUR_LOGO);
      }
      c.fillStyle = "rgba(232,220,196,.5)";
      c.font = "12px 'IBM Plex Sans', sans-serif";
      c.fillText("toque ou tecle para pular", 736, 524);
    }
  });

  /* vinheta(aoFechar[, forcar]) — roda uma vez por sessão; o menu de título
     força a repetição, e quem pediu menos movimento no sistema nunca a vê. */
  function vinheta(aoFechar, forcar) {
    var jaViu = false;
    try { jaViu = w.sessionStorage.getItem(CHAVE_SESSAO) === "1"; } catch (e) {}
    if ((jaViu || reduzido) && !forcar) { if (aoFechar) aoFechar(); return; }
    vCb = aoFechar || null;
    w.JOGO.trocarCena("vinheta");
  }

  /* ---------- cena: cold open e tag ----------
     Um fundo desenhado parado, com a caixa de fala por cima. É a mesma cena
     para os dois; o que muda é o rótulo no canto. */
  var coCfg = null, coCb = null, coRotulo = "", coT = 0;

  w.JOGO.registrarCena("cold", {
    entrar: function () {
      coT = 0;
      w.JOGO.ui.fecharMenu();
      w.JOGO.ui.hud(false);
      w.JOGO.ui.local("");
      if (w.AudioJ) { w.AudioJ.acordar(); w.AudioJ.musica("escritorio"); }
      w.Dialogo.falar(coCfg.falas, function () {
        if (w.AudioJ) w.AudioJ.pararMusica();
        var cb = coCb; coCb = null;
        if (cb) cb();
      });
    },
    sair: function () { if (w.AudioJ) w.AudioJ.pararMusica(); },
    atualizar: function (dt) { coT += dt; },
    desenhar: function (c) {
      (FUNDOS[coCfg && coCfg.fundo] || FUNDOS.reuniao)(c, coT);
      c.fillStyle = "rgba(12,10,9,.72)";
      c.fillRect(0, 0, 960, 30);
      c.fillStyle = "#e8b87b";
      c.font = "700 13px 'IBM Plex Mono', monospace";
      c.fillText(coRotulo, 16, 20);
    }
  });

  function abrirCena(cfg, aoFechar, rotulo) {
    coCfg = cfg; coCb = aoFechar || null; coRotulo = rotulo;
    w.JOGO.trocarCena("cold");
  }

  function coldOpen(cfg, aoFechar) {
    abrirCena(cfg, aoFechar, "UAI-FI · antes da abertura");
  }
  function tag(cfg, aoFechar) {
    abrirCena(cfg, aoFechar, "UAI-FI · depois dos créditos");
  }

  /* fundo(c, nome) também serve à tela de título do nucleo.js; _fundo diz qual
     ilustração o último quadro usou (null quando caiu no desenho por código) */
  API.coldOpen = coldOpen; API.vinheta = vinheta; API.tag = tag;
  API.DURACAO = DURACAO; API.CARTOES = CARTOES; API.FUNDOS = FUNDOS;
  API.IMAGENS = IMAGENS; API.fundo = fundo; API.G = G;
  API.pronta = function () { return Promise.all(CARREGANDO); };
  w.Abertura = API;
})(window, document);
