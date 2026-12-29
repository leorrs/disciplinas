/* Corte longitudinal na linha do impacto. As aberturas e a espessura estão
   ampliadas para inspeção. A biblioteca e as malhas só nascem ao entrar em vista. */
(function () {
  "use strict";
  const figura = document.getElementById("modelo-laminado");
  if (!figura) return;
  const angulos = [0, 45, 90, -45, -45, 90, 45, 0];
  const espessura = .19, largura = 5.8, fundo = 2.65;
  const leituras = {
    impacto: ["Face atingida", "A depressão identifica o lado do impacto. Compare a extensão da mossa com a das separações internas no corte."],
    matriz: ["Trinca de matriz", "O traço oblíquo atravessa a lâmina e se conecta à interface. Siga o traço no corte antes de atribuir a ruptura às fibras."],
    interface: ["Delaminação", "Os lábios em âmbar delimitam a abertura entre lâminas. As separações alargam-se em profundidade neste empilhamento ilustrativo."],
    fibras: ["Direção das fibras", "Na face em degraus, siga os feixes a 0°, +45°, 90° e −45°. Na seção, uma fibra vista de ponta difere de uma fibra cortada ao longo do eixo."]
  };
  let separada = false;

  // Feixes unidirecionais. A rotação é física em x,z, independente das
  // proporções do retângulo e da resolução do dispositivo.
  function textura(T, angulo, corte) {
    const tela = document.createElement("canvas");
    tela.width = 256; tela.height = corte ? 64 : 256;
    const c = tela.getContext("2d");
    c.fillStyle = corte ? "#35434c" : "#34434b";
    c.fillRect(0, 0, tela.width, tela.height);
    if (corte && angulo !== 0) {
      for (let j = 0; j < 6; j++) for (let i = -1; i < 24; i++) {
        const x = i * 12 + (j % 2) * 6, y = j * 12;
        c.fillStyle = j % 2 ? "#819594" : "#687c80";
        c.beginPath(); c.ellipse(x, y, angulo === 90 ? 3 : 5, 2.5, 0, 0, 2*Math.PI); c.fill();
      }
    } else {
      for (let y = 0; y < tela.height; y += 2) {
        const luz = Math.round(64 + 17*Math.cos(y*Math.PI/16) + 11*Math.sin(y*1.4));
        c.strokeStyle = "rgb(" + luz + "," + (luz+14) + "," + (luz+17) + ")";
        c.beginPath(); c.moveTo(0,y+.5); c.lineTo(256,y+.5); c.stroke();
      }
    }
    const tex = new T.CanvasTexture(tela);
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.encoding = T.sRGBEncoding;
    return tex;
  }

  function raio(i) { return .29 + .19*i; }
  function abertura(i, x, z) {
    const a = angulos[i]*Math.PI/180, r = raio(i);
    const u = (x*Math.cos(a) + z*Math.sin(a))/(r*1.22);
    const v = (-x*Math.sin(a) + z*Math.cos(a))/(r*.84);
    return .092 * Math.max(0, 1-u*u-v*v);
  }
  function nivel(i, x, z) {
    let y = .85 - i*espessura - .14*Math.exp(-(x*x+z*z)/.09);
    for (let j = 0; j < i; j++) y -= abertura(j,x,z);
    return y;
  }
  function criar(T) {
    const objeto = new T.Group(), laminas = [];
    const ouro = new T.MeshBasicMaterial({color:0xda954d, side:T.DoubleSide, toneMapped:false});
    const fratura = new T.MeshStandardMaterial({color:0x986737, roughness:.94, envMapIntensity:.18,
      side:T.DoubleSide});
    const escuro = new T.LineBasicMaterial({color:0x201916});
    const vetor = (x,y,z) => new T.Vector3(x,y,z);
    // Uma superfície mapeada por grade para que a mossa e as fendas tenham
    // geometria também na silhueta. As faces internas continuam inspecionáveis.
    function superficie(grupo, nx, nz, amostrar, material) {
      const p = [], uv = [], indices = [];
      for (let j=0; j<=nz; j++) for (let i=0; i<=nx; i++) {
        const [x,y,z,u,v] = amostrar(i/nx,j/nz);
        p.push(x,y,z); uv.push(u,v);
        if (i<nx && j<nz) {
          const a = j*(nx+1)+i, b=a+1, c=a+nx+1, d=c+1;
          indices.push(a,b,c,b,d,c);
        }
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position",new T.Float32BufferAttribute(p,3));
      g.setAttribute("uv",new T.Float32BufferAttribute(uv,2)); g.setIndex(indices); g.computeVertexNormals();
      grupo.add(new T.Mesh(g,material));
    }
    angulos.forEach((angulo,i) => {
      const grupo = new T.Group();
      grupo.name = "Lâmina " + (i+1) + " a " + angulo + "°";
      laminas.push(grupo); objeto.add(grupo);
      const a = angulo*Math.PI/180, cos=Math.cos(a), sen=Math.sin(a);
      const material = corte => new T.MeshStandardMaterial({
        map:textura(T,angulo,corte), color:angulo===0 ? 0xb6c9cb : angulo===90 ? 0x929ca9 : 0x98b1b7,
        roughness:.78, metalness:.06, envMapIntensity:.26, side:T.DoubleSide
      });
      const face=material(false), borda=material(true);
      // A margem direita em escada expõe uma amostra de cada direção no corte.
      const esquerda=-largura/2, direita=largura/2-(7-i)*.135;
      const xEm = t => esquerda + (direita-esquerda)*t;
      for (const baixo of [false,true]) {
        superficie(grupo,72,28,(u,v) => {
          const x=xEm(baixo ? 1-u : u), z=-fundo*v;
          return [x,nivel(i,x,z)-(baixo ? espessura : 0),z,(x*cos+z*sen)*.9,(-x*sen+z*cos)*.9];
        },face);
      }
      for (const z of [0,-fundo]) {
        superficie(grupo,72,1,(u,v) => {
          const x=xEm(z===0 ? 1-u : u);
          return [x,nivel(i,x,z)-v*espessura,z,x*1.65,1-v];
        },borda);
      }
      for (const x of [esquerda,direita]) {
        superficie(grupo,24,1,(u,v) => {
          const z=-fundo*(x===direita ? 1-u : u);
          return [x,nivel(i,x,z)-v*espessura,z,z*1.65,1-v];
        },borda);
      }
      if (i < angulos.length-1) {
        // Lábio da fratura no corte, com largura calculada pela mesma elipse.
        const r=raio(i)/Math.hypot(cos/1.22,sen/.84);
        superficie(grupo,44,1,(u,v) => {
          const x=(2*u-1)*r;
          return [x,nivel(i,x,0)-espessura+v*.038*(1-(2*u-1)**2),.009,u,v];
        },ouro);
        // A vista separada revela a superfície da fratura interlaminar.
        superficie(grupo,44,8,(u,v) => {
          const theta=Math.PI*u, dx=r*Math.cos(theta), dz=-r*Math.sin(theta);
          const k=raio(i)/Math.hypot((dx*cos+dz*sen)/1.22,(-dx*sen+dz*cos)/.84);
          const x=dx*k*v, z=dz*k*v;
          return [x,nivel(i,x,z)-espessura-.002,z,u,v];
        },fratura);
      }
      if (i===1 || i===2 || i===4) {
        const sinal=i===2 ? -1 : 1, trilha=[];
        for (let k=0;k<=8;k++) {
          const t=k/8, x=sinal*(.14*i+t*.19+.012*Math.sin(k*2.1));
          trilha.push(vetor(x,nivel(i,x,0)-t*espessura,.014));
        }
        grupo.add(new T.Line(new T.BufferGeometry().setFromPoints(trilha),escuro));
      }
    });
    const marca=[];
    for (let j=0;j<=42;j++) {
      const a=Math.PI*j/42, x=.23*Math.cos(a), z=-.23*Math.sin(a);
      marca.push(vetor(x,nivel(0,x,z)+.008,z));
    }
    laminas[0].add(new T.Line(new T.BufferGeometry().setFromPoints(marca),
      new T.LineBasicMaterial({color:0xccaa82})));
    const desloca=i=>separada ? (.5*(angulos.length-1)-i)*.19 : 0;
    function ponto(i,x,z,dy,normal,desvio) {
      return {posicao:vetor(x,nivel(i,x,z)+dy+desloca(i),z),normal,desvio};
    }
    return {objeto,
      atualizar() { laminas.forEach((l,i)=>{l.position.y=desloca(i);}); },
      pontos() { return {
        impacto:ponto(0,.02,-.14,0,vetor(0,1,.45).normalize(),[-28,-33]),
        matriz:ponto(2,-.37,0,-.1,vetor(0,0,1),[-56,-4]),
        interface:ponto(5,.60,0,-espessura,vetor(0,0,1),[34,30]),
        fibras:ponto(6,2.64,-.55,0,vetor(.45,.9,.25).normalize(),[10,-29])
      }; }
    };
  }
  function leitura(id) {
    const inicial = separada ? ["Vista explodida","O afastamento permite comparar as direções das fibras e ver a extensão das interfaces danificadas."] :
      ["Corte do laminado","A face atingida está em cima. Siga a mossa até as interfaces abertas em âmbar e compare a extensão do dano em profundidade."];
    const [titulo,texto]=leituras[id] || inicial;
    figura.querySelector("[data-leitura-titulo]").textContent=titulo;
    figura.querySelector("[data-leitura]").textContent=texto;
  }
  const visor=Modelo3D.montar(figura,{criar, aoSelecionar:leitura, alvo:[0,-.12,-.85],
    get distancia() { return figura.clientWidth <= 540 ? 9.0 : 8.0; },
    vistas:{obliqua:[.32,.37],frente:[0,.08],perfil:[1.1,.33],topo:[0,1.36]},
    rotulo:"Laminado em corte. Setas para girar, mais e menos para ampliar, Home para recentrar.",
    textoReserva:"Vista estática em corte. A marca de impacto fica acima das separações que se alargam em profundidade. Use os pontos da lista para identificá-las."});
  figura.querySelectorAll("[data-separacao]").forEach(b=>b.addEventListener("click",()=>{
    separada=b.dataset.separacao==="aberta";
    figura.dataset.aberta=String(separada);
    figura.querySelectorAll("[data-separacao]").forEach(btn=>btn.setAttribute("aria-pressed",String(btn===b)));
    visor.atualizar();
  }));
})();
