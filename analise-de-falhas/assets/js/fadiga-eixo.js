/* Peça didática da aula 05. O eixo longitudinal é Z; as áreas da fratura
   são medidas na projeção XY da seção líquida, já descontado o rasgo. */
(function (d) {
  "use strict";
  const raiz = d.getElementById("modelo-eixo");
  if (!raiz) return;
  const meiaChaveta = .245, piso = .655, labio = Math.sqrt(1 - meiaChaveta ** 2);
  const estado = { alta: false, multiplas: false };
  const arcos = [.095, .180, .297, .405, .491, .648, .762, .932, 1.065, 1.253, 1.402, 1.555];
  const um = q => raiz.querySelector(q);
  function ruido(i, j) {
    let n = Math.imul(i, 374761393) + Math.imul(j, 668265263);
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function grao(x, y, f) {
    const u = x * f + 45.2, v = y * f + 29.1, a = Math.floor(u), b = Math.floor(v);
    const s = suave(u - a), t = suave(v - b);
    return (1 - t) * ((1 - s) * ruido(a, b) + s * ruido(a + 1, b)) +
      t * ((1 - s) * ruido(a, b + 1) + s * ruido(a + 1, b + 1));
  }
  function distancia(x, y) {
    const origem = estado.multiplas && x > 0 ? meiaChaveta : -meiaChaveta;
    return Math.hypot(x - origem, (y - piso) * .96);
  }
  function relevo(x, y, lado, limite) {
    const dist = distancia(x, y);
    const fracao = suave((dist - limite + .026) / .054);
    const ondulacao = dist + .015 * (grao(x, y, 4) - .5);
    let faixa = 0, borda = 0;
    for (const raio of arcos) {
      const t = (ondulacao - raio) / .026;
      if (Math.abs(t) < 2) {
        faixa += Math.exp(-t * t * 2.5);
        borda += Math.exp(-2 * (t - .85) ** 2);
      }
    }
    const fino = grao(x, y, 67), medio = grao(x, y, 22), largo = grao(x, y, 6);
    const degrau = estado.multiplas && lado > 0 ? .078 * (1 - suave((dist - .32) / .62)) : 0;
    const liso = .010 * largo + .016 * dist + .007 * faixa - .003 * borda + degrau;
    const rasgado = .023 + .059 * (medio - .5) + .044 * (fino - .5) + .035 * (largo - .5);
    const tomLiso = .205 + .062 * largo + .025 * fino - .105 * faixa + .042 * borda;
    const tomFinal = .095 + .070 * medio + .033 * fino;
    return { z: liso * (1 - fracao) + rasgado * fracao,
      tom: tomLiso * (1 - fracao) + tomFinal * fracao, fracao };
  }
  function malhaDaSecao() {
    const vertices = [], triangulos = [], tPiso = Math.asin(piso), tLabio = Math.acos(meiaChaveta);
    const escalas = [-1, -meiaChaveta / Math.cos(tPiso), 0, meiaChaveta / Math.cos(tPiso), 1];
    const niveis = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
    const inferior = niveis(-Math.PI / 2, tPiso, 75), superior = niveis(tPiso, tLabio, 21);
    function faixa(angulos, limites, nx, lado) {
      const ini = vertices.length;
      angulos.forEach((t, j) => {
        const [esq, dir] = limites(Math.cos(t));
        for (let i = 0; i <= nx; i++) {
          let u = i / nx, y = Math.sin(t);
          if (i && i < nx && j && j < angulos.length - 1) {
            u += .40 * (ruido(i, j) - .5) / nx;
            y += (Math.sin(angulos[j + 1]) - y) * .42 * (ruido(j, i + 19) - .5);
          }
          vertices.push({ x: esq + u * (dir - esq), y, lado });
          if (!i || !j) continue;
          const f = ini + j * (nx + 1) + i, a = f - nx - 2, b = a + 1, c = f - 1;
          if ((i + j) % 2) triangulos.push([a, b, c], [b, f, c]);
          else triangulos.push([a, b, f], [a, f, c]);
        }
      });
    }
    [34, 17, 17, 34].forEach((nx, k) => faixa(inferior, r => [r * escalas[k], r * escalas[k + 1]], nx, k < 2 ? -1 : 1));
    faixa(superior, r => [-r, -meiaChaveta], 34, -1);
    faixa(superior, r => [meiaChaveta, r], 34, 1);
    const contorno = inferior.concat(superior.slice(1));
    const perimetro = contorno.slice().reverse().map(t => [-Math.cos(t), Math.sin(t)])
      .concat(contorno.slice(1).map(t => [Math.cos(t), Math.sin(t)]));
    return { vertices, triangulos, perimetro, inferior, superior };
  }
  function textura(T, torneada) {
    const nx = torneada ? 64 : 128, ny = torneada ? 512 : 128, pixels = new Uint8Array(nx * ny * 4);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const tom = torneada ? 213 + 17 * Math.sin(j * 2.37 + .32 * Math.sin(i * .09)) + 18 * ruido(0, j) + 5 * ruido(i, j)
        : 216 + 39 * ruido(i, j);
      const n = (j * nx + i) * 4;
      pixels[n] = pixels[n + 1] = pixels[n + 2] = tom; pixels[n + 3] = 255;
    }
    const mapa = new T.DataTexture(pixels, nx, ny);
    mapa.wrapS = mapa.wrapT = T.RepeatWrapping;
    mapa.magFilter = T.LinearFilter; mapa.minFilter = T.LinearMipmapLinearFilter;
    mapa.generateMipmaps = true; mapa.needsUpdate = true;
    return mapa;
  }
  function criar(T) {
    const base = malhaDaSecao(), objeto = new T.Group(), poro = textura(T, false), torno = textura(T, true);
    const usinado = new T.MeshStandardMaterial({ color: 0x99a5b0, map: torno, metalness: .87, roughness: .29 });
    const rasgo = new T.MeshStandardMaterial({ color: 0x808b94, metalness: .75, roughness: .40 });
    const propagacao = new T.MeshStandardMaterial({ map: poro, vertexColors: true, metalness: .48, roughness: .64 });
    const ruptura = new T.MeshStandardMaterial({ map: poro, bumpMap: poro, bumpScale: .016,
      vertexColors: true, metalness: .32, roughness: .86 });
    propagacao.userData.albedoMedio = .24; ruptura.userData.albedoMedio = .15;
    const face = new T.Mesh(new T.BufferGeometry(), [propagacao, ruptura]);
    face.name = "Superfície de fratura"; objeto.add(face);
    const corpo = new T.Mesh(new T.BufferGeometry(), [usinado, rasgo]);
    corpo.name = "Eixo usinado e rasgo"; objeto.add(corpo);
    const degrau = new T.Mesh(new T.BufferGeometry(), rasgo); objeto.add(degrau);
    const tampa = new T.Mesh(new T.CircleGeometry(.77, 128), usinado);
    tampa.position.z = -2.62; tampa.rotation.y = Math.PI; objeto.add(tampa);
    const pontos = {};
    function substituir(mesh, geometria) { mesh.geometry.dispose(); mesh.geometry = geometria; }
    function configurarFace() {
      // Ordenar por distância à origem deixa os últimos 20% ou 40% da área
      // líquida para o ligamento final. A discretização erra no máximo um triângulo.
      const areas = base.triangulos.map(ids => {
        const [a, b, c] = ids.map(i => base.vertices[i]);
        const x = (a.x + b.x + c.x) / 3, y = (a.y + b.y + c.y) / 3;
        const area = Math.abs((b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y)) / 2;
        return { ids, x, y, area, dist: distancia(x, y), final: false };
      });
      const tensaoRelativa = estado.alta ? 2 : 1;
      const alvo = areas.reduce((s, t) => s + t.area, 0) * .20 * tensaoRelativa;
      let areaFinal = 0, cx = 0, cy = 0, limite = 0;
      const idsFinal = [], idsLiso = [];
      for (const t of areas.slice().sort((a, b) => b.dist - a.dist)) {
        if (areaFinal >= alvo) break;
        t.final = true; areaFinal += t.area; cx += t.x * t.area; cy += t.y * t.area; limite = t.dist;
      }
      // A GPU percorre as faixas na ordem espacial original, reutilizando
      // vértices vizinhos. A ordenação radial só serve para medir o ligamento.
      areas.forEach(t => (t.final ? idsFinal : idsLiso).push(...t.ids));
      const pos = [], cor = [], uv = [], g = new T.BufferGeometry();
      base.vertices.forEach(({ x, y, lado }) => {
        const r = relevo(x, y, lado, limite);
        pos.push(x, y, r.z); uv.push(x * 3.2, y * 3.2);
        cor.push(r.tom * (1 + .035 * r.fracao), r.tom, r.tom * (1.035 - .07 * r.fracao));
      });
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.setAttribute("color", new T.Float32BufferAttribute(cor, 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      g.setIndex(idsLiso.concat(idsFinal));
      g.addGroup(0, idsLiso.length, 0); g.addGroup(idsLiso.length, idsFinal.length, 1);
      g.computeVertexNormals(); substituir(face, g);
      function ponto(x, y, dx, dy) {
        return { posicao: new T.Vector3(x, y, relevo(x, y, x > 0 ? 1 : -1, limite).z + .014),
          normal: new T.Vector3(0, 0, 1), desvio: [dx, dy] };
      }
      pontos.origem = ponto(-meiaChaveta, piso, -35, -30); pontos.praia = ponto(-.48, .03, -46, 0);
      pontos.final = ponto(cx / areaFinal, cy / areaFinal, 36, 17);
      if (estado.multiplas) pontos.catraca = ponto(0, .32, 38, -18); else delete pontos.catraca;
      return limite;
    }
    function configurarCorpo(limite) {
      // O rasgo desemboca na fratura e perde profundidade na saída da fresa.
      // O segundo diâmetro e os chanfros são superfícies de revolução.
      const perfil = [[0, 1, 1], [-1.12, 1, 1], [-1.23, 1, .93], [-1.32, 1, .74],
        [-1.4, 1, .42], [-1.46, 1, .14], [-1.49, 1, 0], [-1.67, 1, 0],
        [-1.70, .985, 0], [-1.72, .96, 0], [-1.72, .842, 0], [-1.74, .807, 0],
        [-1.77, .79, 0], [-1.81, .79, 0], [-1.83, .805, 0], [-2.57, .805, 0], [-2.62, .77, 0]];
      const pos = [], uv = [], indices = [], g = new T.BufferGeometry();
      function tira(linha, canal, lado) {
        const inicio = pos.length / 3, n = linha.length;
        perfil.forEach(([z, raio, profundidade], anel) => {
          linha.forEach(([x, y], i) => {
            const topo = Math.sqrt(Math.max(0, 1 - x * x));
            const yy = canal ? topo + (y - topo) * profundidade : y;
            const zz = anel ? z : relevo(x, y, lado || (x > 0 ? 1 : -1), limite).z;
            pos.push(x * raio, yy * raio, zz); uv.push(i / (n - 1), -zz / 2.62);
            if (anel && i) {
              const fim = inicio + anel * n + i, a = fim - n - 1;
              indices.push(a, fim - 1, fim, a, fim, a + 1);
            }
          });
        });
      }
      tira(base.perimetro, false, 0);
      const fimUsinado = indices.length;
      const parede = base.superior.map(t => Math.sin(t));
      tira(parede.slice().reverse().map(y => [meiaChaveta, y]), true, 1);
      [1, -1].forEach(lado => {
        const a = lado === 1 ? meiaChaveta : 0;
        tira(Array.from({ length: 18 }, (_, i) => [a - i * meiaChaveta / 17, piso]), true, lado);
      });
      tira(parede.map(y => [-meiaChaveta, y]), true, -1);
      g.addGroup(0, fimUsinado, 0); g.addGroup(fimUsinado, indices.length - fimUsinado, 1);
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      g.setIndex(indices); g.computeVertexNormals(); substituir(corpo, g);
    }
    function configurarDegrau(limite) {
      const g = new T.BufferGeometry(), pos = [], ids = [];
      if (estado.multiplas) base.inferior.forEach((t, i) => {
        const y = Math.sin(t);
        pos.push(0, y, relevo(0, y, -1, limite).z, 0, y, relevo(0, y, 1, limite).z);
        const a = i * 2;
        if (i) ids.push(a - 2, a - 1, a, a, a - 1, a + 1);
      });
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.setIndex(ids); g.computeVertexNormals(); substituir(degrau, g);
      degrau.visible = estado.multiplas;
    }
    return { objeto, pontos: () => pontos, atualizar() {
      const limite = configurarFace(); configurarCorpo(limite); configurarDegrau(limite);
    } };
  }
  function leitura(id) {
    const textos = {
      origem: ["Origem da trinca", estado.multiplas ? "As quinas do rasgo iniciaram duas frentes em planos vizinhos. O marcador assinala a quina esquerda." :
        "A trinca começa na quina do rasgo de chaveta, onde a flexão rotativa concentra a tensão local."],
      praia: ["Marcas de praia", "Cada arco guarda uma posição anterior da frente da trinca. Reconstitua o ponto de partida seguindo os arcos até o rasgo."],
      final: ["Ruptura final", "O ligamento remanescente rompe de uma vez. Nesta peça, o relevo granular distingue essa zona da propagação mais lisa."],
      catraca: ["Marca de catraca", "O degrau separa duas frentes que cresceram em planos diferentes e depois se encontraram."],
      baixa: ["Tensão nominal baixa", "A trinca avança mais antes da ruptura. Nesta maquete, a zona final ocupa 20% da seção líquida."],
      alta: ["Tensão nominal alta", "A carga maior exige mais seção remanescente. Nesta maquete, a zona final ocupa 40% da seção líquida."]
    };
    const texto = textos[id || (estado.alta ? "alta" : "baixa")];
    um("[data-leitura-titulo]").textContent = texto[0]; um("[data-leitura]").textContent = texto[1];
  }
  const visor = Modelo3D.montar(raiz, { criar, aoSelecionar: leitura, estudioMovel: true, alvo: [0, 0, -1.18], distancia: 5.4,
    vistas: { obliqua: [.79, .38], frente: [0, .015], perfil: [1.34, .36] },
    rotulo: "Eixo de aço com rasgo de chaveta e face fraturada. Setas giram o eixo, + e − ajustam o zoom.",
    textoReserva: "Vista estática da fratura. Os arcos registram a propagação e a hachura identifica a ruptura final. Explore as marcas e os dois níveis de tensão." });
  function atualizar() {
    raiz.dataset.multiplas = estado.multiplas ? "sim" : "nao";
    um('[data-marca="catraca"]').hidden = !estado.multiplas;
    raiz.querySelectorAll("[data-tensao]").forEach(b =>
      b.setAttribute("aria-pressed", String((b.dataset.tensao === "alta") === estado.alta)));
    // Raios no viewBox da reserva SVG, para a mesma fração de área da malha.
    const raios = estado.multiplas ? [119.0, 92.4] : [127.9, 103.3];
    raiz.querySelectorAll("[data-frente]").forEach(c => c.setAttribute("r", raios[estado.alta ? 1 : 0]));
    um(".m3-reserva svg").dataset.multiplas = raiz.dataset.multiplas;
    um(".m3-reserva svg").setAttribute("aria-label", estado.multiplas
      ? "Duas frentes de trinca partem das quinas do rasgo e formam um degrau central. A hachura representa a ruptura final."
      : "Os arcos partem da quina esquerda do rasgo. A hachura na margem oposta representa a ruptura final.");
    visor.atualizar();
  }
  raiz.querySelectorAll("[data-tensao]").forEach(b => b.addEventListener("click", () => {
    const alta = b.dataset.tensao === "alta"; if (estado.alta === alta) return;
    estado.alta = alta; atualizar();
  }));
  um("[data-origens]").addEventListener("change", e => {
    estado.multiplas = e.target.value === "multipla"; atualizar();
  });
})(document);
