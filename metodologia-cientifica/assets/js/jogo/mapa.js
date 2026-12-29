/* ============================================================
   Chrono Método — mapa.js
   Tilemap por strings+legenda, colisão, câmera, A* (4 direções),
   Ator (perito/NPC) com tap-to-move e animação de andar/rolar.
   Tile lógico: 16 px; desenhado a 32 px (escala 2).
   ============================================================ */
(function (w) {
  "use strict";

  var T = 32; // tamanho do tile na tela

  function Mapa(cfg) {
    this.sala = cfg.sala;
    this.linhas = cfg.linhas;
    this.legenda = cfg.legenda;
    this.altura = cfg.linhas.length;
    this.largura = cfg.linhas[0].length;
    this.pontos = cfg.pontos || [];
    this.npcs = cfg.npcs || [];
    this.grade = [];
    for (var y = 0; y < this.altura; y++) {
      var lin = [];
      for (var x = 0; x < this.largura; x++) {
        var ch = cfg.linhas[y][x];
        var def = cfg.legenda[ch] || { tile: "chao_lab" };
        lin.push(def);
      }
      this.grade.push(lin);
    }
  }

  Mapa.prototype.dentro = function (x, y) {
    return x >= 0 && y >= 0 && x < this.largura && y < this.altura;
  };
  Mapa.prototype.colide = function (x, y) {
    if (!this.dentro(x, y)) return true;
    if (this.grade[y][x].solido) return true;
    for (var i = 0; i < this.npcs.length; i++)
      if (this.npcs[i].x === x && this.npcs[i].y === y) return true;
    return false;
  };
  Mapa.prototype.pontoEm = function (x, y) {
    for (var i = 0; i < this.pontos.length; i++) {
      var p = this.pontos[i];
      if (p.x === x && p.y === y && !p.oculto) return p;
    }
    return null;
  };
  Mapa.prototype.npcEm = function (x, y) {
    for (var i = 0; i < this.npcs.length; i++) {
      var n = this.npcs[i];
      if (n.x === x && n.y === y && !n.oculto) return n;
    }
    return null;
  };

  /* ---------- A* 4-direções ---------- */
  Mapa.prototype.caminho = function (ax, ay, bx, by, ignorarDestinoSolido) {
    if (!this.dentro(bx, by)) return null;
    var destSolido = this.colide(bx, by);
    if (destSolido && !ignorarDestinoSolido) return null;
    var abertos = [{ x: ax, y: ay, g: 0, f: 0, pai: null }];
    var visit = {};
    var chave = function (x, y) { return x + "," + y; };
    visit[chave(ax, ay)] = 0;
    var dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
    var melhorPerto = null, melhorDist = 1e9;
    var passos = 0;
    while (abertos.length && passos++ < 4000) {
      var mi = 0;
      for (var i = 1; i < abertos.length; i++) if (abertos[i].f < abertos[mi].f) mi = i;
      var n = abertos.splice(mi, 1)[0];
      var dist = Math.abs(n.x - bx) + Math.abs(n.y - by);
      if (dist < melhorDist) { melhorDist = dist; melhorPerto = n; }
      if (n.x === bx && n.y === by || (ignorarDestinoSolido && dist === (destSolido ? 1 : 0))) {
        var cam = [];
        var q = (n.x === bx && n.y === by && destSolido) ? n.pai || n : n;
        while (q) { cam.unshift({ x: q.x, y: q.y }); q = q.pai; }
        return cam;
      }
      for (var d = 0; d < 4; d++) {
        var nx = n.x + dirs[d][0], ny = n.y + dirs[d][1];
        var ehDestino = nx === bx && ny === by;
        if (this.colide(nx, ny) && !(ehDestino && ignorarDestinoSolido)) continue;
        var g = n.g + 1, k = chave(nx, ny);
        if (visit[k] !== undefined && visit[k] <= g) continue;
        visit[k] = g;
        abertos.push({ x: nx, y: ny, g: g, f: g + Math.abs(nx - bx) + Math.abs(ny - by), pai: n });
      }
    }
    if (ignorarDestinoSolido && melhorPerto && melhorDist <= 1) {
      var cam2 = [];
      while (melhorPerto) { cam2.unshift({ x: melhorPerto.x, y: melhorPerto.y }); melhorPerto = melhorPerto.pai; }
      return cam2;
    }
    return null;
  };

  Mapa.prototype.retanguloVisivel = function () {
    var sala = w.Arte && w.Arte.salaDe(this);
    var x = sala ? Math.min(0, sala.dx) : 0;
    var y = sala ? Math.min(0, sala.dy) : 0;
    return { x: x, y: y,
      w: Math.max(this.largura * T, sala ? sala.dx + sala.w : 0) - x,
      h: Math.max(this.altura * T, sala ? sala.dy + sala.h : 0) - y };
  };

  Mapa.prototype.desenhar = function (ctx, camReal, t, ator) {
    /* A câmera anda em fração de pixel, porque persegue o perito com
       amortecimento. Com o buffer maior que 960 e o suavizado ligado, um tile
       em posição fracionária ganha uma FRESTA clara na emenda com o vizinho:
       a bilinear mistura a borda com o transparente. Cravar a câmera no pixel
       REAL (1/ESCALA de pixel lógico) e desligar o suavizado só na passada
       dos tiles resolve as duas coisas sem custo. */
    var e = (w.JOGO && w.JOGO.ESCALA) || 1;
    var cam = { x: Math.round(camReal.x * e) / e, y: Math.round(camReal.y * e) / e };
    var suaveAntes = ctx.imageSmoothingEnabled;
    var sala = w.Arte && w.Arte.salaDe(this);
    if (sala) {
      ctx.imageSmoothingEnabled = e < 2;
      ctx.drawImage(sala.img, sala.dx - cam.x, sala.dy - cam.y, sala.w, sala.h);
    } else {
    ctx.imageSmoothingEnabled = false;
    var x0 = Math.max(0, Math.floor(cam.x / T)), y0 = Math.max(0, Math.floor(cam.y / T));
    var x1 = Math.min(this.largura, x0 + Math.ceil(w.JOGO.W / T) + 2);
    var y1 = Math.min(this.altura, y0 + Math.ceil(w.JOGO.H / T) + 2);
    var AGUA = { agua: 1, mar: 1 };
    var y, x, def, px, py;
    for (y = y0; y < y1; y++)
      for (x = x0; x < x1; x++) {
        def = this.grade[y][x];
        var v = (x * 7 + y * 13) % 4;      // variante determinística por posição
        if (def.base) w.Sprites.desenharTile(ctx, def.base, x * T - cam.x, y * T - cam.y, t, v);
        w.Sprites.desenharTile(ctx, def.tile, x * T - cam.x, y * T - cam.y, t, v);
      }
    // passada de PROFUNDIDADE 16-bits: sombra dos sólidos sobre o chão e
    // espuma nas margens da água (transições deixam de ser quadriculadas)
    for (y = y0; y < y1; y++)
      for (x = x0; x < x1; x++) {
        def = this.grade[y][x];
        px = x * T - cam.x; py = y * T - cam.y;
        if (!def.solido && !AGUA[def.tile] && y > 0 && this.grade[y - 1][x].solido) {
          var g = ctx.createLinearGradient(0, py, 0, py + 11);
          g.addColorStop(0, "rgba(0,0,0,.35)");
          g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g;
          ctx.fillRect(px, py, T, 11);
        }
        if (AGUA[def.tile]) {
          ctx.fillStyle = "rgba(213,232,241,.8)";
          var i, dente;
          if (y > 0 && !AGUA[this.grade[y - 1][x].tile])
            for (i = 0; i < T; i += 4) { dente = ((x * 5 + i) % 8 < 4) ? 4 : 2; ctx.fillRect(px + i, py, 3, dente); }
          if (y < this.altura - 1 && !AGUA[this.grade[y + 1][x].tile])
            for (i = 0; i < T; i += 4) { dente = ((x * 3 + i) % 8 < 4) ? 4 : 2; ctx.fillRect(px + i, py + T - dente, 3, dente); }
          if (x > 0 && !AGUA[this.grade[y][x - 1].tile])
            for (i = 0; i < T; i += 4) { dente = ((y * 5 + i) % 8 < 4) ? 4 : 2; ctx.fillRect(px, py + i, dente, 3); }
          if (x < this.largura - 1 && !AGUA[this.grade[y][x + 1].tile])
            for (i = 0; i < T; i += 4) { dente = ((y * 3 + i) % 8 < 4) ? 4 : 2; ctx.fillRect(px + T - dente, py + i, dente, 3); }
        }
      }
    /* OBJETOS multi-tile: a legenda pode trazer `obj: "bancada"` na célula
       ÂNCORA (o canto de cima à esquerda do móvel), e o cenario.js desenha o
       móvel inteiro por cima do chão. É o que troca "o mesmo tile repetido
       num bloco" por um desenho só. A solidez continua sendo declarada
       célula a célula na legenda, como sempre foi. */
    if (w.Cenario) {
      for (y = y0; y < y1; y++)
        for (x = x0; x < x1; x++) {
          def = this.grade[y][x];
          if (!def.obj) continue;
          w.Cenario.desenharObjeto(ctx, def.obj, x * T - cam.x, y * T - cam.y, t);
        }
    }
    }
    ctx.imageSmoothingEnabled = suaveAntes;   // marcadores e gente voltam ao suave
    /* PONTOS DE INTERESSE, um desenho por TIPO.
       Até 20/08 todo ponto era o mesmo triângulo dourado de 12×8 px: a
       evidência, a porta que leva ao outro mapa e a pessoa com quem falar. No
       cap02, por exemplo, são seis marcadores idênticos e um deles é a saída,
       então o aluno não tinha como saber por onde sair da fase. Agora:
         · evidência       ▼ dourado, com anel no chão (some ao coletar)
         · já coletada     ✓ apagado, só para lembrar que já passou por ali
         · porta / saída   losango CIANO com seta, cor que não se confunde
         · pessoa          balão de fala prateado
       E `p.destaque`, ligado pelo objetivo da vez, pulsa mais forte e ganha
       anel no chão, que é o "vá aqui agora". */
    for (var i = 0; i < this.pontos.length; i++) {
      var p = this.pontos[i];
      if (p.oculto) continue;
      var tipo = p.tipo || (p.coletado ? "feito" : "achado");
      if (p.coletado && tipo === "achado") tipo = "feito";
      /* o rótulo aparece de perto (4 tiles) ou quando é o alvo da vez */
      var perto = !!ator && Math.abs(ator.tx - p.x) + Math.abs(ator.ty - p.y) <= 4;
      marcador(ctx, p.x * T - cam.x + T / 2, p.y * T - cam.y,
               tipo, p.destaque, t, i, p.rotulo, perto);
    }
  };

  /* ---------- marcador ----------
     Fora do laço porque o NPC em destaque (o decisor a quem levar o laudo)
     também precisa dele, e ele é desenhado pelo campanha.js, não aqui. */
  /* rótulo curto sob o marcador: é o que responde "o que é isso aqui?".
     Só aparece no alvo da vez e em quem está perto, senão a tela vira mural. */
  function rotuloMarcador(ctx, px, y, txt, forte) {
    if (!txt) return;
    ctx.save();
    ctx.font = "600 11px 'IBM Plex Mono',monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    var larg = Math.min(ctx.measureText(txt).width, 168);
    ctx.fillStyle = forte ? "rgba(12,16,30,.92)" : "rgba(12,16,30,.72)";
    ctx.strokeStyle = forte ? "#f0c463" : "rgba(232,235,245,.35)";
    ctx.lineWidth = 1;
    var w0 = larg + 12, x0 = px - w0 / 2;
    /* prende dentro do palco: o rótulo da porta de Tacoma fica na última
       coluna do mapa e saía cortado pela borda direita da tela */
    var lim = (w.JOGO && w.JOGO.W) || 960;
    if (x0 < 2) x0 = 2;
    if (x0 + w0 > lim - 2) x0 = lim - 2 - w0;
    px = x0 + w0 / 2;
    if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x0, y - 8, w0, 16, 5); ctx.fill(); ctx.stroke(); }
    else { ctx.fillRect(x0, y - 8, w0, 16); ctx.strokeRect(x0, y - 8, w0, 16); }
    ctx.fillStyle = forte ? "#f6e3b4" : "#cfd7e6";
    ctx.fillText(txt, px, y + 1, 168);
    ctx.restore();
  }

  function marcador(ctx, px, base, tipo, destaque, t, i, rotulo, perto, dyRot) {
    var salto = Math.sin(t * 4 + i) * 3;
    var py = base - 12 + salto;

    /* anel no chão: só no que ainda importa, senão vira poluição */
    if (destaque || (tipo !== "feito" && tipo !== "achado")) {
      var pulso = 0.55 + 0.45 * Math.sin(t * 3.2 + i);
      ctx.save();
      ctx.globalAlpha = (destaque ? 0.5 : 0.26) * (0.6 + 0.4 * pulso);
      ctx.strokeStyle = tipo === "porta" ? "#6fd3e8"
        : tipo === "pessoa" ? "#e8e0d0" : "#d8a23a";
      ctx.lineWidth = destaque ? 2.5 : 1.5;
      ctx.beginPath();
      ctx.ellipse(px, base + T - 6, 13 + pulso * 3, 5 + pulso, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    if (destaque) {
      ctx.shadowColor = tipo === "porta" ? "#6fd3e8" : "#d8a23a";
      ctx.shadowBlur = 10;
    }
    if (tipo === "porta") {
      /* losango + seta para dentro: lê como "passagem", não como "item" */
      ctx.fillStyle = "#6fd3e8";
      ctx.beginPath();
      ctx.moveTo(px, py - 7); ctx.lineTo(px + 8, py + 1);
      ctx.lineTo(px, py + 9); ctx.lineTo(px - 8, py + 1);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#11313a";
      ctx.beginPath();
      ctx.moveTo(px - 3.5, py - 1.5); ctx.lineTo(px + 3.5, py - 1.5);
      ctx.lineTo(px, py + 4);
      ctx.closePath(); ctx.fill();
    } else if (tipo === "pessoa") {
      ctx.fillStyle = "#e8e0d0";
      ctx.beginPath();
      if (ctx.roundRect) { ctx.roundRect(px - 8, py - 8, 16, 11, 3); }
      else { ctx.rect(px - 8, py - 8, 16, 11); }
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(px - 3, py + 3); ctx.lineTo(px + 3, py + 3);
      ctx.lineTo(px - 1, py + 8);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#2b3037";
      for (var b = -1; b <= 1; b++) {
        ctx.beginPath();
        ctx.arc(px + b * 4, py - 2.5, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (tipo === "feito") {
      ctx.strokeStyle = "rgba(139,151,166,.45)";
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(px - 5, py + 2); ctx.lineTo(px - 1, py + 6);
      ctx.lineTo(px + 6, py - 3);
      ctx.stroke();
    } else {
      ctx.fillStyle = "#d8a23a";
      ctx.beginPath();
      ctx.moveTo(px - 9, py - 2); ctx.lineTo(px + 9, py - 2);
      ctx.lineTo(px, py + 11);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    if (rotulo && (destaque || perto) && tipo !== "feito")
      rotuloMarcador(ctx, px, base + (dyRot === undefined ? 34 : dyRot),
                     rotulo, !!destaque);
  }

  /* ---------- ator ---------- */
  function Ator(avatar, tx, ty) {
    this.avatar = avatar;
    this.tx = tx; this.ty = ty;        // tile atual
    this.x = tx * T; this.y = ty * T;  // px
    this.fila = [];
    this.dir = 0;
    this.andando = false;
    this.animT = 0;
    this.andado = 0;   // px percorridos, cadência da passada
    this.vel = 6 * T;                  // px/s
    this.aoChegar = null;
  }
  Ator.prototype.irPara = function (mapa, tx, ty, aoChegar, atePerto) {
    var cam = mapa.caminho(this.tx, this.ty, tx, ty, !!atePerto);
    if (!cam || cam.length === 0) return false;
    cam.shift();                        // remove a posição atual
    this.fila = cam;
    this.aoChegar = aoChegar || null;
    return true;
  };
  Ator.prototype.parar = function () { this.fila = []; this.aoChegar = null; };
  Ator.prototype.chegou = function () { return this.fila.length === 0; };
  /* movimento contínuo (d-pad / teclado): a cada tile concluído, emenda o
     próximo na direção pressionada; encarar a direção mesmo bloqueado */
  Ator.prototype.andarContinuo = function (mapa, dx, dy) {
    this.dir = dx > 0 ? 2 : dx < 0 ? 1 : dy > 0 ? 0 : 3;
    if (!this.chegou()) return;
    var nx = this.tx + dx, ny = this.ty + dy;
    if (mapa.colide(nx, ny)) return;
    this.fila = [{ x: nx, y: ny }];
    this.aoChegar = null;
  };
  Ator.prototype.atualizar = function (dt) {
    if (!this.fila.length) {
      this.andando = false;
      return;
    }
    this.andando = true;
    this.animT += dt;
    var alvo = this.fila[0];
    var axp = alvo.x * T, ayp = alvo.y * T;
    var dx = axp - this.x, dy = ayp - this.y;
    if (Math.abs(dx) > Math.abs(dy)) this.dir = dx > 0 ? 2 : 1;
    else if (dy !== 0) this.dir = dy > 0 ? 0 : 3;
    var passo = this.vel * dt;
    if (Math.abs(dx) <= passo && Math.abs(dy) <= passo) {
      this.andado += Math.abs(dx) + Math.abs(dy);   // o resto do tile também conta
      this.x = axp; this.y = ayp;
      this.tx = alvo.x; this.ty = alvo.y;
      this.fila.shift();
      if (w.AudioJ && Math.random() < 0.5) w.AudioJ.bleep("passo");
      if (!this.fila.length && this.aoChegar) {
        var cb = this.aoChegar; this.aoChegar = null; cb();
      }
    } else {
      var ax = Math.sign(dx) * Math.min(Math.abs(dx), passo);
      var ay = Math.sign(dy) * Math.min(Math.abs(dy), passo);
      this.x += ax; this.y += ay;
      this.andado += Math.abs(ax) + Math.abs(ay);
    }
  };
  Ator.prototype.desenhar = function (ctx, cam) {
    /* A passada é governada pela DISTÂNCIA andada, não pelo relógio: assim o
       pé não patina quando a velocidade muda, que é o que denuncia animação
       barata. Um quadro a cada 8 px, num ciclo de quatro poses
       (contato, passagem, contato, passagem espelhada). */
    var frame = "parado";
    if (this.andando) {
      /* ciclo de OITO quadros do corpo.js (contato, baixo, passagem, alto e
         o espelho dos quatro), indexado pela distância: um quadro a cada
         6 px andados. O motor cuida de manter o pé cravado no chão. */
      frame = Math.floor(this.andado / 6) % 8;
    } else {
      /* parado tem quatro tempos de respiração */
      var r = Math.floor(this.animT * 1.6) % 4;
      frame = r === 1 ? "parado1" : (r === 3 ? "parado2" : "parado");
    }
    /* a pose de passagem já sobe o corpo 1 px; o seno aqui é só a respiração
       de quem está parado, senão o boneco balança duas vezes */
    var bob = this.andando ? 0 : Math.sin((this.animT + this.tx * 3) * 1.8) * 0.7;
    if (!this.andando) this.animT += 0.016;
    w.Sprites.desenharAvatar(ctx, w.Arte ? w.Arte.avatarDoJogador(this.avatar) : this.avatar, Math.round(this.x - cam.x),
      Math.round(this.y - cam.y - 18 + bob), frame, this.dir);
  };

  /* ---------- câmera ---------- */
  function Camera(mapa) {
    this.x = 0; this.y = 0; this.mapa = mapa;
  }
  Camera.prototype.seguir = function (ator) {
    var alvoX = ator.x + T / 2 - w.JOGO.W / 2;
    var alvoY = ator.y + T / 2 - w.JOGO.H / 2;
    this.x += (alvoX - this.x) * 0.12;
    this.y += (alvoY - this.y) * 0.12;
    var r = this.mapa.retanguloVisivel();
    var sobraX = r.w - w.JOGO.W, sobraY = r.h - w.JOGO.H;
    this.x = sobraX <= 0 ? r.x + sobraX / 2 : Math.max(r.x, Math.min(r.x + sobraX, this.x));
    this.y = sobraY <= 0 ? r.y + sobraY / 2 : Math.max(r.y, Math.min(r.y + sobraY, this.y));
  };

  w.Mapa = {
    T: T,
    marcador: marcador,
    criar: function (cfg) { return new Mapa(cfg); },
    Ator: Ator,
    Camera: Camera
  };

  /* ---------- cena dev de teste (?dev=1) ---------- */
  if (/[?&]dev=1/.test(w.location.search)) {
    var LEG = {
      ".": { tile: "chao_lab" },
      "#": { tile: "parede", solido: true },
      "m": { tile: "mesa", solido: true }
    };
    var LINHAS = [
      "####################",
      "#..................#",
      "#..................#",
      "#....#########.....#",
      "#............#.....#",
      "#............#.....#",
      "#....m.......#.....#",
      "#............#.....#",
      "#............#.....#",
      "#..................#",
      "#..................#",
      "####################"
    ];
    var mDev = null, atorDev = null, camDev = null;
    w.JOGO.registrarCena("_mapaTeste", {
      entrar: function () {
        w.JOGO.ui.fecharMenu(); w.JOGO.ui.hud(true);
        mDev = new Mapa({ linhas: LINHAS, legenda: LEG,
          pontos: [{ x: 18, y: 10, id: "pt", rotulo: "ponto" }] });
        atorDev = new Ator({ corpo: "A", pele: 2, cabelo: { estilo: 2, cor: 1 },
          mobilidade: "pe", roupa: "campo" }, 1, 1);
        camDev = new Camera(mDev);
        w.__devMapa = mDev; w.__devAtor = atorDev; w.__devCam = camDev;
        w.__devCaminho = function (ax, ay, bx, by) { return mDev.caminho(ax, ay, bx, by); };
      },
      atualizar: function (dt) { if (atorDev) { atorDev.atualizar(dt); camDev.seguir(atorDev); } },
      desenhar: function (ctx, t) {
        if (!mDev) return;
        mDev.desenhar(ctx, camDev, t);
        atorDev.desenhar(ctx, camDev);
      },
      aoTocar: function (x, y) {
        var tx = Math.floor((x + camDev.x) / T), ty = Math.floor((y + camDev.y) / T);
        atorDev.irPara(mDev, tx, ty);
      }
    });
  }
})(window);
