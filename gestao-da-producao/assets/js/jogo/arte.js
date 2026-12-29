/* Arte embutida: registro e decodificação sem arquivos externos no canvas. */
(function (w) {
  "use strict";
  var personagens = Object.create(null), salas = [], LIMITE_SALAS = 4;
  var JOGAVEIS = [], TRACOS = Object.create(null);
  var cenario = null, instancias = new WeakMap();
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
      panoramas: Object.create(null), semPanorama: dados.semPanorama || [], pronto: false };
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
  }

  // A grade conserva a colisão. A camada de objetos pode cobrir piso livre (cadeiras da reunião).
  function planoDoMapa(mapa, tamanhos) {
    var linhas = mapa.linhas, legenda = mapa.legenda, largura = linhas[0].length;
    var altura = linhas.length, coberto = new Set(), vistos = new Set();
    var materiais = [], moveis = [], contagem = Object.create(null);
    function movel(tipo, x, y, w, h) {
      moveis.push({id: tipo + "_" + w + "x" + h, x: x, y: y});
    }
    (mapa.objetos || []).forEach(function (obj) {
      var t = tamanhos[obj.id];
      if (!t) throw Error("objeto desconhecido: " + obj.id);
      movel(obj.id, obj.x, obj.y, t.w, t.h);
      for (var y = obj.y; y < obj.y + t.h; y++) for (var x = obj.x; x < obj.x + t.w; x++) {
        var pos = y * largura + x;
        if (x < 0 || y < 0 || x >= largura || y >= altura || coberto.has(pos))
          throw Error("pegada inválida: " + obj.id);
        coberto.add(pos);
      }
    });
    function visitar(x, y, ch, fila) {
      if (x < 0 || x >= largura || y < 0 || y >= altura || linhas[y][x] !== ch) return;
      var i = y * largura + x;
      if (!vistos.has(i) && !coberto.has(i)) { vistos.add(i); fila.push([x,y]); }
    }
    for (var y = 0; y < altura; y++) for (var x = 0; x < largura; x++) {
      var i = y * largura + x, ch = linhas[y][x], def = legenda[ch];
      if (!def) throw Error("símbolo sem legenda: " + ch);
      if (!def.solido || def.rasteiro || def.tile === "parede") {
        materiais[i] = def.tile;
        if (!def.solido) contagem[def.tile] = (contagem[def.tile] || 0) + 1;
      } else if (!coberto.has(i) && !vistos.has(i)) {
        var fila = [], minX = x, maxX = x, maxY = y;
        visitar(x, y, ch, fila);
        for (var n = 0; n < fila.length; n++) {
          var cx = fila[n][0], cy = fila[n][1];
          minX = Math.min(minX,cx); maxX = Math.max(maxX,cx); maxY = Math.max(maxY,cy);
          visitar(cx-1,cy,ch,fila); visitar(cx+1,cy,ch,fila);
          visitar(cx,cy-1,ch,fila); visitar(cx,cy+1,ch,fila);
        }
        var mw = maxX-minX+1, mh = maxY-y+1;
        if (fila.length !== mw*mh) throw Error("bloco não retangular: " + def.tile);
        movel(def.tile === "porta_vidro" ? "porta" : def.tile, minX, y, mw, mh);
      }
    }
    var piso = Object.keys(contagem).sort(function (a,b) { return contagem[b]-contagem[a]; })[0];
    if (!piso) throw Error("sala sem piso livre");
    return {materiais: Array.from({length: largura*altura}, function (_,i) { return materiais[i] || piso; }),
      moveis: moveis.sort(function (a,b) { return a.y-b.y || a.x-b.x; })};
  }

  function componentes(mapa) {
    var plano;
    try { plano = planoDoMapa(mapa, w.Cenario.OBJETOS); }
    catch (erro) { avisar("sala", mapa.sala + " (" + erro.message + ")"); return null; }
    var materiais = Object.create(null), moveis = [];
    for (var id of new Set(plano.materiais)) {
      var material = buscar(cenario.materiais, "material", id);
      if (!material) return null;
      materiais[id] = material.img;
    }
    for (var obj of plano.moveis) {
      var peca = buscar(cenario.moveis, "móvel", obj.id);
      if (!peca) return null;
      moveis.push({x:obj.x, y:obj.y, peca:peca});
    }
    return {materiais: plano.materiais.map(function (id) { return materiais[id]; }), moveis: moveis};
  }

  function montar(mapa) {
    var plano = componentes(mapa);
    if (!plano) return null;
    var panorama = null;
    if (mapa.sala && cenario.semPanorama.indexOf(mapa.sala) < 0) {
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
      var img = plano.materiais[y*mapa.largura+x];
      ctx.drawImage(img, (x%2)*64, (y%2)*64, 64, 64, x*64, y*64+cima*2, 64, 64);
    }
    // Os componentes já foram visitados por linha, de cima para baixo.
    plano.moveis.forEach(function (m) {
      ctx.drawImage(m.peca.img, m.x*64, m.y*64 + cima*2 - m.peca.sobe);
    });
    var frentes = plano.moveis.filter(function (m) {
      return m.peca.sobe > 0 && mapa.legenda[mapa.linhas[m.y][m.x]].solido;
    });
    // A faixa do móvel que avança sobre a célula de trás encobre os pés de quem passa.
    function recobrirPes(ctx, x, y, cam) {
      for (var m of frentes) {
        var borda = m.y*32, topo = borda - m.peca.sobe/2;
        var altura = y+34-topo; // inclui a sombra na base do sprite de 48 x 72
        if (y+32 > borda || altura <= 0) continue;
        var img = m.peca.img, inicio = m.x*32;
        var esq = Math.max(inicio, x-8), dir = Math.min(inicio+img.width/2, x+40);
        if (dir <= esq) continue;
        var suave = ctx.imageSmoothingEnabled;
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, (esq-inicio)*2, 0, (dir-esq)*2, altura*2,
          esq-cam.x, topo-cam.y, dir-esq, altura);
        ctx.imageSmoothingEnabled = suave;
      }
    }
    return { img: cv, dx: 0, dy: -cima, w: cv.width/2, h: cv.height/2, recobrirPes: recobrirPes };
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

  function roupaDoJogo(roupa) {
    return {campo:"social", jaleco:"jaleco_esd", macacao:"uniforme_fab", uniforme:"uniforme_fab"}[roupa] || roupa || "social";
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
        (cabelo.cor != null && cabelo.cor !== t.cabelo.cor ? 1 : 0),
        av.oculos != null && !!av.oculos !== !!t.oculos ? 1 : 0,
        av.roupa && av.roupa !== roupaDoJogo(t.roupa) ? 1 : 0];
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
    roupaDoJogo: roupaDoJogo, registrarPersonagens: registrarPersonagens,
    registrarCenario: registrarCenario,
    pronta: pronta,
    personagem: function (id) { return buscar(personagens, "personagem", id); },
    salaDe: salaDe, planoDoMapa: planoDoMapa,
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
