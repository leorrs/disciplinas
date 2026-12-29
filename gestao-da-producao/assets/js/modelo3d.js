/* Visualizador clássico, inclusive em file://. montar(raiz, opções) recebe uma
   fábrica criar(THREE) -> { objeto, atualizar(), pontos() }. Cada ponto fornece
   posição e normal locais. A aula é dona da geometria e do texto dos marcadores.
   Retorna atualizar() e descartar(). Texturas e geometrias da peça pertencem à cena. */
(function (w, d) {
  "use strict";
  const biblioteca = new URL("../vendor/three.min.js", d.currentScript.src).href;
  let carregamento;
  function carregar() {
    if (w.THREE) return Promise.resolve(w.THREE);
    if (!carregamento) carregamento = new Promise((resolve, reject) => {
      const script = d.createElement("script");
      script.src = biblioteca;
      script.onload = () => resolve(w.THREE);
      script.onerror = () => { carregamento = null; script.remove(); reject(new Error("Three.js indisponível")); };
      d.head.appendChild(script);
    });
    return carregamento;
  }
  function estudio(T, cena, renderer) {
    // Três caixas de luz num panorama local dão reflexos largos ao metal usinado.
    const tela = d.createElement("canvas");
    tela.width = 512; tela.height = 256;
    const ctx = tela.getContext("2d"), ceu = ctx.createLinearGradient(0, 0, 0, 256);
    [[0, "#b4c1cf"], [.42, "#677583"], [.54, "#29333b"], [.75, "#58606a"], [1, "#33393e"]]
      .forEach(([p, c]) => ceu.addColorStop(p, c));
    ctx.fillStyle = ceu; ctx.fillRect(0, 0, 512, 256);
    ctx.fillStyle = "#fff7e7"; ctx.fillRect(42, 45, 86, 72);
    ctx.fillStyle = "#f4f9ff"; ctx.fillRect(300, 30, 42, 140);
    ctx.fillStyle = "#c9d6e5"; ctx.fillRect(402, 123, 98, 25);
    const pano = new T.CanvasTexture(tela), pmrem = new T.PMREMGenerator(renderer);
    pano.encoding = T.sRGBEncoding; pano.mapping = T.EquirectangularReflectionMapping;
    const reflexos = pmrem.fromEquirectangular(pano);
    cena.environment = reflexos.texture;
    pmrem.dispose(); pano.dispose();
    cena.add(new T.HemisphereLight(0xe7f2ff, 0x645b50, .37));
    [[0xfff2de, 1.48, -3, 4, 5], [0xd5e9ff, .63, 4, 2, 1], [0xe2edff, .98, -2, 3, -4]]
      .forEach(([cor, intensidade, x, y, z]) => {
        const luz = new T.DirectionalLight(cor, intensidade);
        luz.position.set(x, y, z); cena.add(luz);
      });
    return reflexos;
  }
  function liberar(objeto) {
    const recursos = new Set();
    objeto.traverse(no => {
      if (no.geometry) recursos.add(no.geometry);
      if (!no.material) return;
      [].concat(no.material).forEach(m => {
        recursos.add(m);
        Object.values(m).forEach(v => { if (v && v.isTexture) recursos.add(v); });
      });
    });
    recursos.forEach(r => r.dispose());
  }
  // No celular, fotografa uma esfera de cada material sob as luzes da própria
  // cena. A normal da peça consulta essa textura (matcap) durante a órbita.
  // Assim o detalhe geométrico fica inteiro e as luzes custam uma única vez.
  function prepararEstudioMovel(T, renderer, cena, objeto, vistaInicial) {
    const materiais = new Set();
    objeto.traverse(no => {
      if (no.material) [].concat(no.material).forEach(m => materiais.add(m));
    });
    if (![...materiais].every(m => m.isMeshStandardMaterial)) return false;
    const lado = 256, bancada = new T.Scene(), esfera = new T.Mesh(new T.SphereGeometry(1, 64, 40), null);
    bancada.add(esfera); bancada.environment = cena.environment;
    cena.children.filter(no => no.isLight).forEach(luz => bancada.add(luz.clone()));
    const cam = new T.OrthographicCamera(-1, 1, 1, -1, .1, 10), [az, el] = vistaInicial;
    cam.position.set(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)).multiplyScalar(4);
    cam.lookAt(0, 0, 0);
    const tamanho = renderer.getSize(new T.Vector2()), dpr = renderer.getPixelRatio(), novos = new Map();
    try {
      renderer.setPixelRatio(1); renderer.setSize(lado, lado, false);
      materiais.forEach(m => {
        const medio = m.userData.albedoMedio || 1, amostra = m.clone();
        amostra.map = amostra.bumpMap = null; amostra.vertexColors = false;
        amostra.color.multiplyScalar(medio); esfera.material = amostra;
        const tela = d.createElement("canvas"); tela.width = tela.height = lado;
        try {
          renderer.render(bancada, cam);
          tela.getContext("2d").drawImage(renderer.domElement, 0, 0);
        } finally { amostra.dispose(); }
        const reflexo = new T.CanvasTexture(tela); reflexo.encoding = T.sRGBEncoding;
        novos.set(m, new T.MeshMatcapMaterial({ matcap: reflexo, map: m.map, bumpMap: m.bumpMap,
          bumpScale: m.bumpScale, color: new T.Color().setScalar(1 / medio), side: m.side,
          vertexColors: m.vertexColors, toneMapped: false }));
      });
    } catch (e) {
      novos.forEach(m => { m.matcap.dispose(); m.dispose(); });
      return false;
    } finally {
      esfera.geometry.dispose(); renderer.setPixelRatio(dpr); renderer.setSize(tamanho.x, tamanho.y, false);
    }
    objeto.traverse(no => {
      if (no.material) no.material = Array.isArray(no.material) ? no.material.map(m => novos.get(m)) : novos.get(no.material);
    });
    materiais.forEach(m => m.dispose());
    return true;
  }
  function montar(raiz, op) {
    const um = q => raiz.querySelector(q), palco = um("[data-palco]"), reserva = um(".m3-reserva");
    const indice = Array.from(raiz.querySelectorAll("[data-marca]")), pinos = new Map();
    const ferramentas = um("[data-orbita]"), vistas = um("[data-vista]");
    const eventos = new AbortController(), sinal = { signal: eventos.signal };
    const movimentoReduzido = w.matchMedia("(prefers-reduced-motion: reduce)");
    const toque = w.matchMedia("(pointer: coarse)");
    const ponteiros = new Map(), limitar = (x, a, b) => Math.min(b, Math.max(a, x));
    let cena, camera, renderer, modelo, ambiente, eventosTela, T, posicao, normal, direcao;
    let visivel = false, encerrado = false, falhou = false, inicializando = false, pendente = true, raf = 0;
    let largura = 0, altura = 0, azimute, elevacao, zoom = 1, selecionado = null;
    let repouso = 0, quadroAnterior = 0, lentos = 0, tetoMovel = Infinity;
    const dprNativo = Math.min(w.devicePixelRatio || 1, 1.65);

    function selecionar(id) {
      selecionado = id;
      indice.forEach(b => b.setAttribute("aria-expanded", String(b.dataset.marca === id)));
      pinos.forEach((b, chave) => b.setAttribute("aria-expanded", String(chave === id)));
      if (op.aoSelecionar) op.aoSelecionar(id);
    }
    indice.forEach(b => {
      const id = b.dataset.marca, pin = d.createElement("button");
      const grupo = d.createElement("div"), haste = d.createElement("i");
      grupo.className = "m3-indicador"; grupo.hidden = true;
      haste.setAttribute("aria-hidden", "true");
      pin.type = "button"; pin.dataset.pino = id;
      pin.textContent = b.querySelector("b").textContent;
      pin.setAttribute("aria-label", b.textContent.slice(pin.textContent.length).trim());
      pin.setAttribute("aria-controls", b.getAttribute("aria-controls"));
      pin.setAttribute("aria-expanded", "false");
      grupo.append(haste, pin); um("[data-pinos]").appendChild(grupo); pinos.set(id, pin);
      pin.addEventListener("click", () => selecionar(selecionado === id ? null : id), sinal);
      b.addEventListener("click", () => {
        if (modelo && grupo.hidden && selecionado !== id) vista("frente");
        selecionar(selecionado === id ? null : id);
      }, sinal);
    });
    function terminarGesto() {
      w.clearTimeout(repouso); repouso = 0; quadroAnterior = 0; lentos = 0; tetoMovel = Infinity;
    }
    function gesto() {
      if (!visivel || (!toque.matches && largura > 540)) return;
      w.clearTimeout(repouso);
      repouso = w.setTimeout(() => {
        const recuperar = tetoMovel < dprNativo;
        terminarGesto();
        if (recuperar) agendar();
      }, 220);
    }
    function desenhar(agora = performance.now()) {
      raf = 0;
      if (!renderer || !modelo || !visivel || d.hidden) return;
      if (pendente) { modelo.atualizar(); pendente = false; }
      const a = palco.clientWidth, h = palco.clientHeight;
      if (!a || !h) return;
      // Três quadros lentos durante o gesto justificam reduzir o framebuffer.
      // A peça parada sempre recupera sua amostragem integral.
      if (repouso) {
        const dt = agora - quadroAnterior;
        lentos = quadroAnterior && dt > 32 && dt < 210 ? lentos + 1 : 0;
        if (lentos >= 3) { tetoMovel = tetoMovel > 1 ? 1 : .82; lentos = 0; }
        quadroAnterior = agora;
      }
      const dpr = Math.min(dprNativo, tetoMovel);
      if (renderer.getPixelRatio() !== dpr) renderer.setPixelRatio(dpr);
      if (a !== largura || h !== altura) {
        largura = a; altura = h; renderer.setSize(a, h, false);
        camera.aspect = a / h; camera.updateProjectionMatrix();
      }
      const alvo = op.alvo, dist = op.distancia * zoom * Math.max(1, (op.aspectoReferencia || 1.35) / camera.aspect);
      camera.position.set(alvo[0] + dist * Math.cos(elevacao) * Math.sin(azimute),
        alvo[1] + dist * Math.sin(elevacao), alvo[2] + dist * Math.cos(elevacao) * Math.cos(azimute));
      camera.lookAt(...alvo);
      const emMovimento = modelo.animar && modelo.animar(agora);
      renderer.render(cena, camera);
      if (emMovimento) agendar();
      const pontos = modelo.pontos();
      pinos.forEach((pin, id) => {
        const ponto = pontos[id], grupo = pin.parentElement;
        if (!ponto) { grupo.hidden = true; return; }
        posicao.copy(ponto.posicao); modelo.objeto.localToWorld(posicao);
        normal.copy(ponto.normal).transformDirection(modelo.objeto.matrixWorld);
        direcao.subVectors(camera.position, posicao).normalize();
        const voltado = direcao.dot(normal) > .22;
        posicao.project(camera);
        const x = (posicao.x + 1) * a / 2, y = (1 - posicao.y) * h / 2;
        grupo.hidden = !voltado || posicao.z > 1 || x < 4 || y < 4 || x > a - 4 || y > h - 4;
        if (grupo.hidden) return;
        const desvio = ponto.desvio || [0, 0], escala = Math.min(1, a / 460);
        const borda = Math.max(17, pin.offsetWidth / 2 + 2);      // no celular o marcador é maior
        const dx = limitar(x + desvio[0] * escala, borda, a - borda) - x;
        const dy = limitar(y + desvio[1] * escala, borda, h - borda) - y;
        grupo.style.transform = "translate(" + x + "px," + y + "px)";
        const haste = grupo.firstElementChild;
        haste.style.width = Math.hypot(dx, dy) + "px";
        haste.style.transform = "rotate(" + Math.atan2(dy, dx) + "rad)";
        pin.style.left = dx + "px"; pin.style.top = dy + "px";
      });
    }
    function agendar() {
      if (!raf && renderer && modelo && visivel && !d.hidden) raf = w.requestAnimationFrame(desenhar);
    }
    function pausar() {
      terminarGesto(); w.cancelAnimationFrame(raf); raf = 0; ponteiros.clear();
    }
    function vista(nome) {
      terminarGesto();
      [azimute, elevacao] = op.vistas[nome];
      vistas.value = nome; zoom = 1; agendar();
    }
    function girar(dx, dy) {
      azimute += dx; elevacao = limitar(elevacao + dy, -1.45, 1.45);
      vistas.value = "livre"; gesto(); agendar();
    }
    function aproximar(fator) { zoom = limitar(zoom * fator, .62, 1.65); gesto(); agendar(); }
    function vincularTela(tela) {
      eventosTela = new AbortController();
      const s = { signal: eventosTela.signal };
      tela.tabIndex = 0; tela.setAttribute("role", "img"); tela.setAttribute("aria-label", op.rotulo);
      tela.addEventListener("pointerdown", e => {
        if (e.button !== 0) return;
        tela.setPointerCapture(e.pointerId); ponteiros.set(e.pointerId, [e.clientX, e.clientY]);
      }, s);
      tela.addEventListener("pointermove", e => {
        const anterior = ponteiros.get(e.pointerId);
        if (!anterior) return;
        const atual = [e.clientX, e.clientY];
        ponteiros.set(e.pointerId, atual);
        if (ponteiros.size === 1) {
          const escala = 3.8 / Math.max(200, Math.min(largura, altura));
          girar((anterior[0] - atual[0]) * escala, (atual[1] - anterior[1]) * escala);
        } else if (ponteiros.size === 2) {
          const outro = Array.from(ponteiros).find(([id]) => id !== e.pointerId)[1];
          const entre = p => Math.hypot(p[0] - outro[0], p[1] - outro[1]);
          if (entre(atual) > 3 && entre(anterior) > 3) aproximar(entre(anterior) / entre(atual));
        }
      }, s);
      ["pointerup", "pointercancel", "lostpointercapture"].forEach(evt =>
        tela.addEventListener(evt, e => ponteiros.delete(e.pointerId), s));
      tela.addEventListener("wheel", e => {
        e.preventDefault();
        const passo = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? altura : 1;
        aproximar(Math.exp(limitar(e.deltaY * passo * .0015, -.48, .48)));
      }, { passive: false, signal: eventosTela.signal });
      tela.addEventListener("keydown", e => {
        const passo = .14;
        const teclas = { ArrowLeft: () => girar(-passo, 0), ArrowRight: () => girar(passo, 0),
          ArrowUp: () => girar(0, passo), ArrowDown: () => girar(0, -passo),
          "+": () => aproximar(.9), "=": () => aproximar(.9), "-": () => aproximar(1.1),
          Home: () => vista("obliqua") };
        if (!teclas[e.key]) return;
        e.preventDefault(); e.stopPropagation();
        if (!(movimentoReduzido.matches && e.repeat)) teclas[e.key]();
      }, s);
      tela.addEventListener("webglcontextlost", e => { e.preventDefault(); usarReserva(); }, s);
    }
    function soltarCena() {
      pausar();
      if (eventosTela) eventosTela.abort();
      if (cena) liberar(cena);
      if (ambiente) ambiente.dispose();
      if (renderer) { renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove(); }
      renderer = modelo = cena = camera = ambiente = null; largura = altura = 0; pendente = true;
      reserva.hidden = false; ferramentas.hidden = true; um("[data-ajuda]").hidden = true;
      pinos.forEach(b => { b.parentElement.hidden = true; });
    }
    function usarReserva() {
      falhou = true; soltarCena();
      um("[data-reserva-texto]").textContent = op.textoReserva;
    }
    async function iniciar() {
      if (inicializando || renderer || encerrado || falhou || !visivel || d.hidden) return;
      inicializando = true;
      try {
        T = await carregar();
        if (encerrado || !visivel || d.hidden) return;
        const tela = d.createElement("canvas"), config = { alpha: true, antialias: true, powerPreference: "low-power" };
        const gl = tela.getContext("webgl2", config) || tela.getContext("webgl", config);
        if (!gl) { usarReserva(); return; }
        renderer = new T.WebGLRenderer(Object.assign({ canvas: tela, context: gl }, config));
        renderer.setPixelRatio(dprNativo);
        renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.ACESFilmicToneMapping;
        renderer.toneMappingExposure = op.exposicao || .91; renderer.setClearColor(0x000000, 0);
        cena = new T.Scene(); camera = new T.PerspectiveCamera(33, 1, .08, 70);
        ambiente = estudio(T, cena, renderer);
        posicao = new T.Vector3(); normal = new T.Vector3(); direcao = new T.Vector3();
        modelo = op.criar(T); cena.add(modelo.objeto);
        if (op.estudioMovel && (toque.matches || palco.clientWidth <= 540) &&
            prepararEstudioMovel(T, renderer, cena, modelo.objeto, op.vistas.obliqua)) {
          cena.environment = null; ambiente.dispose(); ambiente = null;
        }
        vincularTela(tela); palco.insertBefore(tela, um("[data-pinos]"));
        reserva.hidden = true; ferramentas.hidden = false; um("[data-ajuda]").hidden = false;
        desenhar();
      } catch (e) {
        usarReserva();
        console.warn("Figura 3D em vista estática.", e);
      } finally { inicializando = false; }
    }
    vista("obliqua");
    vistas.addEventListener("change", () => vista(vistas.value), sinal);
    um("[data-recentrar]").addEventListener("click", () => vista("obliqua"), sinal);
    raiz.querySelectorAll("[data-zoom]").forEach(b => b.addEventListener("click", () =>
      aproximar(b.dataset.zoom === "in" ? .85 : 1 / .85), sinal));
    function observar(vis) {
      visivel = vis;
      if (vis && !d.hidden) { iniciar(); agendar(); } else pausar();
    }
    let intersecao, tamanho;
    if ("IntersectionObserver" in w) {
      intersecao = new IntersectionObserver(itens => observar(itens[itens.length - 1].isIntersecting));
      intersecao.observe(palco);
    } else {
      const medir = () => { const r = palco.getBoundingClientRect(); observar(r.bottom > 0 && r.top < w.innerHeight); };
      w.addEventListener("scroll", medir, { passive: true, signal: eventos.signal });
      w.addEventListener("resize", medir, sinal); medir();
    }
    if ("ResizeObserver" in w) { tamanho = new ResizeObserver(agendar); tamanho.observe(palco); }
    else w.addEventListener("resize", agendar, sinal);
    d.addEventListener("visibilitychange", () => observar(visivel), sinal);
    function descartar() {
      encerrado = true; eventos.abort();
      if (intersecao) intersecao.disconnect();
      if (tamanho) tamanho.disconnect();
      soltarCena(); pinos.forEach(b => b.parentElement.remove());
    }
    w.addEventListener("pagehide", e => { if (e.persisted) soltarCena(); else descartar(); }, sinal);
    w.addEventListener("pageshow", () => observar(visivel), sinal);
    return { atualizar() { pendente = true; selecionar(null); agendar(); }, descartar };
  }
  w.Modelo3D = { montar };
})(window, document);
