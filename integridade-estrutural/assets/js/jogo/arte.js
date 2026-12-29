/* Arte embutida: registro e decodificação sem arquivos externos no canvas. */
(function (w) {
  "use strict";
  var personagens = Object.create(null), salas = [], LIMITE_SALAS = 4;
  var JOGAVEIS = [], TRACOS = Object.create(null);
  var cenario = null, instancias = new WeakMap();
  /* Arte por capítulo (salas pintadas e laudos): um módulo arte_<id>.js carregado na entrada do
     capítulo. COM_ARTE vem do arte_cenario.js e evita pedir arquivo que não existe. */
  var pinturas = Object.create(null), laudos = Object.create(null);
  var COM_ARTE = [], cargasCap = Object.create(null), registrosCap = Object.create(null);
  var ESPERA_CAPITULO = 4000;
  var avisados = Object.create(null), pendentes = [];

  function avisar(tipo, id) {
    var chave = tipo + ":" + id;
    if (!avisados[chave]) {
      avisados[chave] = true;
      if (w.console) w.console.warn("Arte: " + tipo + " indisponível: " + id);
    }
  }

  function imagem(src) {
    var img = new w.Image();
    var promessa = new Promise(function (resolve, reject) {
      if (typeof src !== "string" || !/^data:image\/(png|webp|jpeg);base64,/.test(src)) {
        reject(new Error("A arte deve ser uma imagem embutida"));
        return;
      }
      img.onload = function () {
        if (!img.decode) { resolve(); return; }
        img.decode().then(resolve, function (erro) {
          if (img.complete && img.naturalWidth > 0) resolve();
          else reject(erro);
        });
      };
      img.onerror = reject;
      img.src = src;
    });
    return { img: img, promessa: promessa };
  }

  function carregar(destino, id, registro, promessas) {
    var entrada = { registro: registro, pronta: false, falhou: false };
    destino[id] = entrada;
    var fim = Promise.all(promessas).then(function () {
      entrada.pronta = true;
    }, function () {
      entrada.falhou = true;
    });
    pendentes.push(fim);
    return fim;
  }

  function registrarPersonagens(dados) {
    Object.keys(dados).forEach(function (id) {
      var fonte = dados[id], folha = imagem(fonte.folha), retrato = imagem(fonte.retrato);
      if (fonte.tipo === "jogavel" && /^jog[0-9]{2}$/.test(id)) {
        if (!TRACOS[id]) JOGAVEIS.push(id);
        TRACOS[id] = fonte.traços;
      }
      carregar(personagens, id, { tipo: fonte.tipo, folha: folha.img, retrato: retrato.img },
        [folha.promessa, retrato.promessa]);
    });
    JOGAVEIS.sort();
    ultimoAv = null;
  }

  function registrarCenario(dados) {
    var novo = { materiais: Object.create(null), moveis: Object.create(null),
      panoramas: Object.create(null), pronto: false };
    cenario = novo;
    while (salas.length) despejarSala();
    instancias = new WeakMap();
    var cargas = [];
    ["materiais", "moveis", "panoramas"].forEach(function (grupo) {
      var fontes = dados[grupo] || {};
      Object.keys(fontes).forEach(function (id) {
        var fonte = fontes[id], img = imagem(grupo === "materiais" ? fonte : fonte.img);
        cargas.push(carregar(novo[grupo], id, { img: img.img, sobe: fonte.sobe, cima: fonte.cima },
          [img.promessa]));
      });
    });
    pendentes.push(Promise.all(cargas).then(function () { novo.pronto = true; }));
    COM_ARTE = (dados.capitulos || []).slice();
  }

  /* Chamado pelo módulo arte_<id>.js. As salas só valem depois de decodificadas; a montagem por
     peças que estiver no cache para essas salas sai, para a pintura entrar na próxima chamada. */
  function registrarCapitulo(id, dados) {
    var cargas = [];
    Object.keys(dados.salas || {}).forEach(function (sala) {
      var fonte = dados.salas[sala], img = imagem(fonte.img);
      cargas.push(carregar(pinturas, sala, { img: img.img, cima: fonte.cima }, [img.promessa]));
      for (var i = salas.length - 1; i >= 0; i--) {
        if (salas[i].id === sala) {
          var velha = salas.splice(i, 1)[0].sala;
          if (velha) { velha.img.width = 0; velha.img.height = 0; }
        }
      }
    });
    Object.keys(dados.laudos || {}).forEach(function (lid) { laudos[lid] = dados.laudos[lid]; });
    registrosCap[id] = Promise.all(cargas).then(function () { return true; }, function () { return false; });
  }

  /* Promise<boolean>: nunca rejeita. false quando o capítulo não tem arte própria (sem pedir
     arquivo e sem aviso), ou quando o módulo falha ou demora mais que ESPERA_CAPITULO. */
  function carregarCapitulo(id) {
    if (COM_ARTE.indexOf(id) < 0) return Promise.resolve(false);
    if (cargasCap[id]) return cargasCap[id];
    cargasCap[id] = new Promise(function (resolve) {
      var feito = false;
      function fim(ok) {
        if (feito) return;
        feito = true;
        if (!ok) { avisar("capítulo", id); delete cargasCap[id]; }
        resolve(ok);
      }
      var tempo = w.setTimeout(function () { fim(false); }, ESPERA_CAPITULO);
      var s = w.document.createElement("script");
      s.src = "assets/js/jogo/arte_" + id + ".js";
      s.onload = function () {
        (registrosCap[id] || Promise.resolve(false)).then(function (ok) { w.clearTimeout(tempo); fim(ok); });
      };
      s.onerror = function () { w.clearTimeout(tempo); fim(false); };
      w.document.head.appendChild(s);
    });
    return cargasCap[id];
  }

  // A legenda antiga também admite objetos com âncora. O tamanho é o do próprio motor.
  function componentes(mapa) {
    var linhas = mapa.linhas, legenda = mapa.legenda, largura = mapa.largura;
    var usados = new Uint8Array(largura * mapa.altura), moveis = [];
    var materiais = [], contagem = Object.create(null), piso = null;
    function movel(x, y, w, h, tipo) {
      var chave = tipo + "_" + w + "x" + h;
      var peca = buscar(cenario.moveis, "móvel", chave);
      if (peca) moveis.push({ x: x, y: y, peca: peca });
      return !!peca;
    }
    function vizinho(x, y, ch, fila) {
      if (x < 0 || x >= largura || y < 0 || y >= linhas.length) return;
      var i = y * largura + x;
      if (!usados[i] && linhas[y][x] === ch) { usados[i] = 1; fila.push(i); }
    }
    for (var y = 0; y < linhas.length; y++) {
      for (var x = 0; x < largura; x++) {
        var i = y * largura + x;
        if (usados[i]) continue;
        var ch = linhas[y][x], def = legenda[ch];
        if (!def) { avisar("legenda", ch); return null; }
        if (def.obj) {
          var d = w.Cenario && w.Cenario.OBJETOS[def.obj];
          if (!d) { avisar("objeto", def.obj); return null; }
          if (!movel(x, y, d.w, d.h, def.obj)) return null;
          for (var dy = 0; dy < d.h; dy++) for (var dx = 0; dx < d.w; dx++) {
            var pos = (y + dy) * largura + x + dx;
            var cel = linhas[y+dy] && legenda[linhas[y+dy][x+dx]];
            if (!cel || !cel.solido || usados[pos] || (pos !== i && cel.obj)) {
              avisar("área do objeto", def.obj); return null;
            }
            usados[pos] = 1;
          }
        } else if (!def.solido || cenario.materiais[def.tile]) {
          var material = buscar(cenario.materiais, "material", def.tile);
          if (!material) return null;
          materiais[i] = material.img;
          if (!def.solido) contagem[def.tile] = (contagem[def.tile] || 0) + 1;
        } else {
          var fila = [];
          vizinho(x, y, ch, fila);
          var minX = x, maxX = x, maxY = y;
          for (var n = 0; n < fila.length; n++) {
            var cx = fila[n] % largura, cy = Math.floor(fila[n] / largura);
            minX = Math.min(minX, cx); maxX = Math.max(maxX, cx); maxY = Math.max(maxY, cy);
            vizinho(cx-1, cy, ch, fila); vizinho(cx+1, cy, ch, fila);
            vizinho(cx, cy-1, ch, fila); vizinho(cx, cy+1, ch, fila);
          }
          var mw = maxX-minX+1, mh = maxY-y+1;
          if (fila.length !== mw*mh) { avisar("móvel não retangular", def.tile); return null; }
          if (!movel(minX, y, mw, mh, def.tile)) return null;
        }
      }
    }
    Object.keys(contagem).forEach(function (tipo) {
      if (!piso || contagem[tipo] > contagem[piso]) piso = tipo;
    });
    if (moveis.length && !piso) { avisar("piso sob os móveis", mapa.sala || "mapa"); return null; }
    return { materiais: materiais, piso: piso && cenario.materiais[piso].registro.img, moveis: moveis };
  }

  function montarPintada(mapa, pintura) {
    var cv = w.document.createElement("canvas");
    cv.width = mapa.largura * 64;
    cv.height = mapa.altura * 64 + pintura.cima * 2;
    var ctx = cv.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(pintura.img, 0, 0, cv.width, cv.height);
    return { img: cv, dx: 0, dy: -pintura.cima, w: cv.width/2, h: cv.height/2, pintada: true };
  }

  function montar(mapa) {
    var pintura = mapa.sala && pinturas[mapa.sala];
    if (pintura && pintura.pronta) return montarPintada(mapa, pintura.registro);
    var plano = componentes(mapa);
    if (!plano) return null;
    var panorama = null;
    if (mapa.sala) {
      panorama = buscar(cenario.panoramas, "panorama", mapa.sala);
      if (!panorama) return null;
    }
    var cima = panorama ? panorama.cima : 0;
    var cv = w.document.createElement("canvas");
    cv.width = mapa.largura * 64;
    cv.height = mapa.altura * 64 + cima * 2;
    var ctx = cv.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    if (panorama) ctx.drawImage(panorama.img, 0, 0);
    for (var y = 0; y < mapa.altura; y++) for (var x = 0; x < mapa.largura; x++) {
      var img = plano.materiais[y*mapa.largura+x] || plano.piso;
      ctx.drawImage(img, (x%2)*64, (y%2)*64, 64, 64, x*64, y*64+cima*2, 64, 64);
    }
    // Os componentes já foram visitados por linha, de cima para baixo.
    plano.moveis.forEach(function (m) {
      ctx.drawImage(m.peca.img, m.x*64, m.y*64 + cima*2 - m.peca.sobe);
    });
    return { img: cv, dx: 0, dy: -cima, w: cv.width/2, h: cv.height/2, pintada: false };
  }

  // A primeira entrada é a sala usada há mais tempo.
  function despejarSala() {
    var sala = salas.shift().sala;
    if (sala) {
      sala.img.width = 0;
      sala.img.height = 0;
    }
  }

  function salaDe(mapa) {
    if (!cenario || !cenario.pronto || !mapa) return null;
    if (!mapa.sala) {
      if (!instancias.has(mapa)) instancias.set(mapa, montar(mapa));
      return instancias.get(mapa);
    }
    for (var i = salas.length - 1; i >= 0; i--) {
      var entrada = salas[i];
      if (entrada.id === mapa.sala) {
        if (i !== salas.length - 1) {
          salas.splice(i, 1);
          salas.push(entrada);
        }
        return entrada.sala;
      }
    }
    if (salas.length === LIMITE_SALAS) despejarSala();
    var sala = montar(mapa);
    salas.push({ id: mapa.sala, sala: sala });
    return sala;
  }

  function buscar(destino, tipo, id) {
    if (!id) return null;
    var entrada = destino[id];
    if (!entrada || entrada.falhou) { avisar(tipo, id); return null; }
    return entrada.pronta ? entrada.registro : null;
  }

  function pronta() {
    var quantidade = pendentes.length;
    return Promise.all(pendentes.slice()).then(function () {
      return pendentes.length !== quantidade ? pronta() : undefined;
    });
  }

  function maisParecido(avatar) {
    var av = avatar || {}, cabelo = av.cabelo || {};
    var mobilidade = av.mobilidade === "cadeira" ? "cadeira" : "pe";
    var candidatos = JOGAVEIS.filter(function (id) { return TRACOS[id].mobilidade === mobilidade; });
    if (!candidatos.length) candidatos = JOGAVEIS.slice();
    var comHijab = candidatos.filter(function (id) { return TRACOS[id].hijab === !!av.hijab; });
    if (comHijab.length) candidatos = comHijab;
    var pele = typeof av.pele === "number" && isFinite(av.pele) ? av.pele : 2;
    function notas(id) {
      var t = TRACOS[id];
      return [Math.abs(t.pele - pele), av.corpo && av.corpo !== t.corpo ? 1 : 0,
        (cabelo.estilo != null && cabelo.estilo !== t.cabelo.estilo ? 1 : 0) +
        (cabelo.cor != null && cabelo.cor !== t.cabelo.cor ? 1 : 0)];
    }
    candidatos.sort(function (a, b) {
      var na = notas(a), nb = notas(b);
      for (var i = 0; i < na.length; i++) if (na[i] !== nb[i]) return na[i] - nb[i];
      return JOGAVEIS.indexOf(a) - JOGAVEIS.indexOf(b);
    });
    return candidatos[0];
  }

  /* Chamado a cada quadro pelo mapa: reaproveita a cópia enquanto o avatar não muda, para não
     alocar nem ordenar no caminho quente do desenho (o editor muda o MESMO objeto, daí a chave). */
  var ultimoAv = null, ultimaChave = "", ultimoVisual = null;
  function chaveTracos(av) {
    var c = av.cabelo || {};
    return av.corpo + "|" + av.pele + "|" + c.estilo + "|" + c.cor + "|" + av.hijab + "|" + av.corHijab + "|" +
      av.mobilidade + "|" + av.roupa + "|" + av.oculos + "|" + av.barba + "|" + av.brinco + "|" +
      av.aponta + "|" + av.ponteiro;
  }
  function avatarDoJogador(av) {
    if (av && TRACOS[av.sprite]) return av;
    var chave = chaveTracos(av || {});
    if (av && av === ultimoAv && chave === ultimaChave) return ultimoVisual;
    // Cópia só para desenho: preserva poses e a reserva vetorial sem alterar o save.
    var visual = Object.assign({}, av || {});
    visual.sprite = maisParecido(av);
    ultimoAv = av; ultimaChave = chave; ultimoVisual = visual;
    return visual;
  }

  w.Arte = {
    JOGAVEIS: JOGAVEIS, TRACOS: TRACOS, maisParecido: maisParecido, avatarDoJogador: avatarDoJogador,
    registrarPersonagens: registrarPersonagens,
    registrarCenario: registrarCenario,
    registrarCapitulo: registrarCapitulo,
    carregarCapitulo: carregarCapitulo,
    laudo: function (id) { return laudos[id] || null; },
    pronta: pronta,
    personagem: function (id) { return buscar(personagens, "personagem", id); },
    salaDe: salaDe,
    coluna: function (tipo, quadro, avatar) {
      if (tipo === "figurante") return 0;
      if (tipo === "prof") return avatar && avatar.aponta ? 1 : 0;
      if (typeof quadro === "number" && quadro >= 0 && quadro <= 7) return 1 + Math.floor(quadro / 2);
      if (quadro === "passo") return 1;
      if (quadro === "passo2") return 3;
      return 0;
    }
  };
})(window);
