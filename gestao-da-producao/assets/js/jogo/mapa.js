/* ============================================================
   UAI-FI, mapa.js
   Tilemap por strings + legenda, colisão, câmera, caminho por A* e o
   Ator (o boneco que anda). Serve tanto a sala de reuniões quanto os
   setores dos episódios: quem monta a cena jogável em cima disto é o
   Temporada.cenaMapa.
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
    /* Móveis grandes, desenhados inteiros pelo Cenario em vez de um tile de
       32 px repetido em bloco. O construtor copia campo a campo, então tudo
       que o mapa declara e não é copiado aqui some sem aviso. */
    this.objetos = cfg.objetos || [];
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

  /* Um ponto é SAÍDA quando leva para fora do mapa. A saída ganha marcador
     próprio e rótulo permanente: era o que mais faltava, porque o jogador
     terminava o setor e não achava por onde voltar. */
  function ehSaida(p) {
    return p.saida === true || /^(saida|porta)/.test(p.id || "");
  }
  Mapa.prototype.ehSaida = ehSaida;

  /* A câmera anda em fração de pixel, porque persegue o gestor com
     amortecimento. Com o buffer maior que 960 e o suavizado ligado, um tile em
     posição fracionária ganha uma FRESTA clara na emenda com o vizinho: a
     bilinear mistura a borda com o transparente. Cravar a câmera no pixel REAL
     (1/ESCALA de pixel lógico) resolve, e quem desenha por cima do mapa (a
     cena, com móveis, gente e marcadores) usa a MESMA câmera cravada, senão
     o móvel fica meio pixel fora do tile. */
  function cravar(cam) {
    var e = (w.JOGO && w.JOGO.ESCALA) || 1;
    return { x: Math.round(cam.x * e) / e, y: Math.round(cam.y * e) / e };
  }

  Mapa.prototype.desenharGrade = function (ctx, cam, t) {
    var x0 = Math.max(0, Math.floor(cam.x / T)), y0 = Math.max(0, Math.floor(cam.y / T));
    var x1 = Math.min(this.largura, x0 + Math.ceil(w.JOGO.W / T) + 2);
    var y1 = Math.min(this.altura, y0 + Math.ceil(w.JOGO.H / T) + 2);
    var AGUA = { agua: 1, mar: 1 };
    var y, x, def, px, py;
    for (y = y0; y < y1; y++)
      for (x = x0; x < x1; x++) {
        def = this.grade[y][x];
        var v = (x * 7 + y * 13) % 4;      // variante determinística por posição
        // a arte nova (Cenario) tem prioridade; o que ela não conhece continua
        // saindo do Sprites, então nenhum mapa antigo fica sem tile
        var arte = w.Cenario;
        if (def.base)
          (arte && arte.IDS.indexOf(def.base) >= 0 ? arte : w.Sprites)
            .desenharTile(ctx, def.base, x * T - cam.x, y * T - cam.y, t, v);
        (arte && arte.IDS.indexOf(def.tile) >= 0 ? arte : w.Sprites)
          .desenharTile(ctx, def.tile, x * T - cam.x, y * T - cam.y, t, v);
      }
    // passada de PROFUNDIDADE 16-bits: sombra dos sólidos sobre o chão e
    // espuma nas margens da água (transições deixam de ser quadriculadas)
    for (y = y0; y < y1; y++)
      for (x = x0; x < x1; x++) {
        def = this.grade[y][x];
        px = x * T - cam.x; py = y * T - cam.y;
        /* A sombra projetada só faz sentido abaixo de tile ALTO, parede ou
           móvel. Um piso apenas intransponível, como o chão sob a mesa de
           reuniões, não projeta nada, e projetando deixa uma barra escura
           atravessada no carpete. */
        var acima = y > 0 ? this.grade[y - 1][x] : null;
        if (!def.solido && !AGUA[def.tile] && acima &&
            acima.solido && !acima.rasteiro) {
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
  };

  Mapa.prototype.retanguloVisivel = function () {
    var sala = w.Arte && w.Arte.salaDe(this);
    var x = sala ? Math.min(0, sala.dx) : 0;
    var y = sala ? Math.min(0, sala.dy) : 0;
    return { x: x, y: y,
      w: Math.max(this.largura * T, sala ? sala.dx + sala.w : 0) - x,
      h: Math.max(this.altura * T, sala ? sala.dy + sala.h : 0) - y };
  };

  Mapa.prototype.desenhar = function (ctx, camReal, t, opts) {
    var cam = cravar(camReal);
    /* o suavizado é desligado só na passada dos tiles, para não abrir fresta
       entre vizinhos; marcadores e gente voltam ao suave logo depois */
    var suaveAntes = ctx.imageSmoothingEnabled;
    var sala = w.Arte && w.Arte.salaDe(this);
    ctx.imageSmoothingEnabled = false;
    if (sala) ctx.drawImage(sala.img, sala.dx - cam.x, sala.dy - cam.y, sala.w, sala.h);
    else this.desenharGrade(ctx, cam, t);
    ctx.imageSmoothingEnabled = suaveAntes;   // marcadores e gente voltam ao suave
    /* Marcadores. Antes era só uma seta dourada igual para tudo, que nunca
       mudava: nada dizia o que já tinha sido visto, o que era saída, nem o
       nome de coisa alguma. Agora a seta muda de cor quando o assunto já foi
       anotado, a saída tem marcador próprio e o rótulo aparece de perto. */
    opts = opts || {};
    var feito = opts.feito || function (p) { return !!p.coletado; };
    var ax = opts.tx, ay = opts.ty;          // onde o jogador está, em tiles
    ctx.save();
    ctx.textAlign = "center";
    ctx.font = "600 10px system-ui, sans-serif";
    for (var i = 0; i < this.pontos.length; i++) {
      var p = this.pontos[i];
      if (p.oculto) continue;
      var saida = ehSaida(p), pronto = !saida && feito(p);
      var px = p.x * T - cam.x + T / 2;
      var pulo = Math.sin(t * 4 + i) * 3;
      var py = p.y * T - cam.y - 10 + (pronto ? 0 : pulo);

      if (saida) {
        /* seta apontando para FORA, em bronze claro, com moldura de porta */
        ctx.fillStyle = "#7fd2a8";
        ctx.beginPath();
        ctx.moveTo(px, py - 4); ctx.lineTo(px + 7, py + 5);
        ctx.lineTo(px + 3, py + 5); ctx.lineTo(px + 3, py + 11);
        ctx.lineTo(px - 3, py + 11); ctx.lineTo(px - 3, py + 5);
        ctx.lineTo(px - 7, py + 5);
        ctx.closePath(); ctx.fill();
      } else {
        ctx.fillStyle = pronto ? "rgba(139,151,166,.45)" : "#d8a23a";
        ctx.beginPath();
        ctx.moveTo(px - 6, py); ctx.lineTo(px + 6, py); ctx.lineTo(px, py + 8);
        ctx.closePath(); ctx.fill();
        if (pronto) {                        // visto: um tique discreto
          ctx.strokeStyle = "rgba(190,230,200,.8)"; ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(px - 3, py + 2); ctx.lineTo(px - 1, py + 5);
          ctx.lineTo(px + 4, py - 2);
          ctx.stroke();
        }
      }

      /* rótulo: sempre na saída, e nos demais quando o jogador chega perto */
      var perto = ax !== undefined &&
                  Math.abs(p.x - ax) <= 4 && Math.abs(p.y - ay) <= 3;
      if (p.rotulo && (saida || perto)) {
        var texto = p.rotulo, larg = ctx.measureText(texto).width + 10;
        /* O da saída vai ABAIXO da porta: acima ele bate no balão do botão A,
           que é desenhado logo em cima do alvo adjacente, e os dois viram um
           borrão justamente quando o jogador está em cima da saída. */
        var ry = saida ? py + 34 : py - 15;
        ctx.fillStyle = "rgba(20,16,11,.82)";
        ctx.fillRect(px - larg / 2, ry - 9, larg, 13);
        ctx.fillStyle = saida ? "#a8e6c4" : (pronto ? "#b9b2a2" : "#f0d9a8");
        ctx.fillText(texto, px, ry + 1);
      }
    }

    ctx.restore();
  };

  /* O marcador de quem ainda não foi ouvido vem em método SEPARADO, e não
     dentro de `desenhar`, porque ele tem de ser pintado DEPOIS das pessoas.
     Desenhado junto com os tiles, ele nasce atrás do próprio sprite do NPC,
     que ocupa 72 px para cima, e some por completo. */
  Mapa.prototype.marcarNPCs = function (ctx, cam, t, pendente) {
    if (!pendente) return;
    ctx.save();
    for (var j = 0; j < this.npcs.length; j++) {
      var n = this.npcs[j];
      if (n.oculto || !pendente(n)) continue;
      var nx = n.x * T - cam.x + T / 2;
      var ny = n.y * T - cam.y - 46 + Math.sin(t * 3 + j) * 2;
      ctx.fillStyle = "rgba(20,16,11,.8)";
      ctx.beginPath(); ctx.arc(nx, ny, 9, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#e8c46c"; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = "#e8c46c";
      ctx.fillRect(nx - 1.3, ny - 5, 2.6, 6);
      ctx.beginPath(); ctx.arc(nx, ny + 4.4, 1.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };

  /* ---------- ator ---------- */
  function Ator(avatar, tx, ty) {
    this.avatar = avatar;
    this.tx = tx; this.ty = ty;        // tile atual
    this.x = tx * T; this.y = ty * T;  // px
    this.fila = [];
    this.dir = 0;
    this.andando = false;
    this.animT = 0;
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
      this.x = axp; this.y = ayp;
      this.tx = alvo.x; this.ty = alvo.y;
      this.fila.shift();
      if (w.AudioJ && Math.random() < 0.5) w.AudioJ.bleep("passo");
      if (!this.fila.length && this.aoChegar) {
        var cb = this.aoChegar; this.aoChegar = null; cb();
      }
    } else {
      this.x += Math.sign(dx) * Math.min(Math.abs(dx), passo);
      this.y += Math.sign(dy) * Math.min(Math.abs(dy), passo);
    }
  };
  Ator.prototype.desenhar = function (ctx, cam) {
    /* Ciclo de OITO quadros a doze por segundo, em vez das três poses de
       antes. O sobe e desce do corpo vem de dentro da pose, no corpo.js, e
       não daqui: só assim o pé fica no chão enquanto o tronco balança. Parado
       tem quatro tempos de respiração, bem lentos. */
    var frame;
    if (this.andando) {
      frame = Math.floor(this.animT * 12) % 8;
    } else {
      frame = ["parado", "parado1", "parado2", "parado1"][
        Math.floor((this.animT + this.tx * 0.7) * 1.6) % 4];
    }
    if (!this.andando) this.animT += 0.016;
    w.Sprites.desenharAvatar(ctx, this.avatar, Math.round(this.x - cam.x),
      Math.round(this.y - cam.y - 18), frame, this.dir);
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
    // Se apenas parte de uma célula excede a tela, mostra o panorama inteiro
    // e só rola o rodapé quando os pés do jogador precisam desse espaço.
    if (r.y < 0 && sobraY > 0 && sobraY < T) this.y = ator.y + T - w.JOGO.H;
    this.y = sobraY <= 0 ? r.y + sobraY / 2 : Math.max(r.y, Math.min(r.y + sobraY, this.y));
  };

  w.Mapa = {
    T: T,
    criar: function (cfg) { return new Mapa(cfg); },
    Ator: Ator,
    Camera: Camera,
    cravar: cravar
  };

  /* ---------- cena dev de teste (?dev=1) ---------- */
  if (/[?&]dev=1/.test(w.location.search)) {
    var LEG = {
      ".": { tile: "piso_epoxi" },
      "#": { tile: "parede", solido: true },
      "m": { tile: "mesa", solido: true },
      "E": { tile: "esteira" }
    };
    var LINHAS = [
      "####################",
      "#..................#",
      "#..................#",
      "#....#########.....#",
      "#............#.....#",
      "#............#.....#",
      "#....m..EEE..#.....#",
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
          mobilidade: "pe", roupa: "social" }, 1, 1);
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
