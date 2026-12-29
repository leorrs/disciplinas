/* Trajes: troca a roupa dos jogáveis no navegador, por MÁSCARA de material por pixel.
   Mesmo arquivo nos cinco packs (mestre em _arte_jogos/ferramentas/trajes). Os dados (máscaras e
   rampas) vêm de arte_trajes.js, gerado por "python gerar_trajes.py". O algoritmo é o de
   _arte_jogos/ferramentas/recolorir.py (recolorir_mascara), pixel a pixel: _test_trajes.py compara.
   Sem traje (ou "campo"), nada muda: o desenho é o aprovado. */
(function (w) {
  "use strict";
  var CORES = { outros: [0, 0, 0], pele: [255, 0, 0], cabelo: [0, 255, 0], camisa: [0, 0, 255],
                calca: [255, 255, 0], calcado: [255, 0, 255], sobre: [0, 255, 255] };
  var ROTULOS = { campo: "Campo", laboratorio: "Laboratório", oficina: "Oficina" };
  var roupas = { campo: {} }, nomes = ["campo"];
  var mascaras = Object.create(null), cache = Object.create(null), pendentes = [];

  var SRGB = [];
  for (var c = 0; c < 256; c++) {
    var s = c / 255;
    SRGB.push(s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4));
  }
  function luminancia(v) {
    return 0.2126 * SRGB[v >> 16] + 0.7152 * SRGB[(v >> 8) & 255] + 0.0722 * SRGB[v & 255];
  }
  function rgb(hex) {
    return [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
  }

  function imagem(src) {
    var img = new w.Image(), entrada = { img: img, pronta: false };
    pendentes.push(new Promise(function (resolve) {
      img.onload = function () { entrada.pronta = true; resolve(); };
      img.onerror = function () { resolve(); };
      img.src = src;
    }));
    return entrada;
  }

  function registrar(dados) {
    roupas = dados.roupas || { campo: {} };
    nomes = Object.keys(roupas);
    Object.keys(dados.mascaras || {}).forEach(function (id) {
      mascaras[id] = { folha: imagem(dados.mascaras[id].folha), retrato: imagem(dados.mascaras[id].retrato) };
    });
    cache = Object.create(null);
  }

  function pixels(fonte, larg, alt) {
    var cv = w.document.createElement("canvas");
    cv.width = larg; cv.height = alt;
    var ctx = cv.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(fonte, 0, 0);
    return { cv: cv, ctx: ctx, dados: ctx.getImageData(0, 0, larg, alt) };
  }

  /* Para cada material do alvo: as cores originais sob a máscara, ordenadas por luminância
     (desempate pelo valor RGB), vão para o tom de mesma posição relativa na rampa. */
  function pintar(fonte, mascara, alvo) {
    var larg = fonte.naturalWidth || fonte.width, alt = fonte.naturalHeight || fonte.height;
    var p = pixels(fonte, larg, alt), m = pixels(mascara, larg, alt).dados.data, d = p.dados.data;
    Object.keys(alvo).forEach(function (nome) {
      var cor = CORES[nome], tons = alvo[nome];
      if (!cor || !tons || !tons.length) return;
      var rampa = tons.map(rgb), area = [], vistas = Object.create(null), lista = [];
      for (var i = 0; i < d.length; i += 4) {
        if (m[i + 3] !== 255 || d[i + 3] === 0) continue;
        if (m[i] !== cor[0] || m[i + 1] !== cor[1] || m[i + 2] !== cor[2]) continue;
        var v = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2];
        area.push(i);
        if (!(v in vistas)) { vistas[v] = true; lista.push(v); }
      }
      if (!area.length) return;
      lista.sort(function (a, b) { var la = luminancia(a), lb = luminancia(b); return la !== lb ? la - lb : a - b; });
      var ultimo = lista.length - 1, tabela = Object.create(null);
      lista.forEach(function (v, lugar) {
        var tom = ultimo ? Math.floor((2 * lugar * (rampa.length - 1) + ultimo) / (2 * ultimo))
                         : Math.floor(rampa.length / 2);
        tabela[v] = rampa[tom];
      });
      area.forEach(function (j) {
        var t = tabela[(d[j] << 16) | (d[j + 1] << 8) | d[j + 2]];
        d[j] = t[0]; d[j + 1] = t[1]; d[j + 2] = t[2];
      });
    });
    p.ctx.putImageData(p.dados, 0, 0);
    return p.cv;
  }

  /* A arte do jogável na roupa pedida, no mesmo formato de Arte.personagem (tipo, folha, retrato).
     null quando não há o que trocar ou ainda não carregou: quem chama usa a arte original. */
  function vestido(id, traje) {
    if (!traje || traje === "campo" || !roupas[traje] || !w.Arte) return null;
    var chave = id + "|" + traje;
    if (chave in cache) return cache[chave];
    var m = mascaras[id], base = w.Arte.personagem(id);
    if (!m || !m.folha.pronta || !m.retrato.pronta || !base) return null;
    try {
      cache[chave] = { tipo: base.tipo, folha: pintar(base.folha, m.folha.img, roupas[traje]),
                       retrato: pintar(base.retrato, m.retrato.img, roupas[traje]) };
    } catch (erro) {
      cache[chave] = null;   // canvas indisponível: fica a roupa original, sem tentar a cada quadro
    }
    return cache[chave];
  }

  w.Trajes = {
    registrar: registrar,
    vestido: vestido,
    nomes: function () { return nomes.slice(); },
    rotulo: function (traje) { return ROTULOS[traje] || traje; },
    tem: function (id) { return !!mascaras[id]; },
    pronta: function () { return Promise.all(pendentes.slice()); },
  };
})(window);
