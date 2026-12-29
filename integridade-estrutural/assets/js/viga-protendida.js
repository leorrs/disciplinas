/* Corte longitudinal de uma viga pós-tracionada. Geometria esquemática e
   amplitudes de dano aumentadas para inspeção, sem escala de projeto. */
(function () {
  "use strict";
  const figura = document.getElementById("modelo-viga");
  if (!figura) return;
  let explodida = false;

  function criar(T) {
    const objeto = new T.Group();
    const concreto = new T.Group(), barras = new T.Group(), cabo = new T.Group(), capa = new T.Group();
    objeto.name = "Viga em corte";
    concreto.name = "Concreto"; barras.name = "Armadura passiva";
    cabo.name = "Cordoalhas e ancoragem"; capa.name = "Bainha e calda";
    objeto.add(concreto, barras, cabo, capa);
    const v = (x, y, z) => new T.Vector3(x, y, z);
    // Na distribuição r149 em modo legado, as cores hexadecimais entram sem
    // conversão. Os acabamentos foram escolhidos em sRGB, como as cores da legenda.
    function corLinear(hex) {
      const cor = new T.Color(hex);
      return T.ColorManagement.legacyMode ? cor.convertSRGBToLinear() : cor;
    }
    const material = (cor, metal = 0, rugosidade = .78) =>
      new T.MeshStandardMaterial({color: corLinear(cor), metalness: metal, roughness: rugosidade, envMapIntensity: metal > 0 ? .46 : .22, side: T.DoubleSide});
    const aco = material(0x657781, .7, .47), oxido = material(0x8d3819, .16);
    const fio = material(0x99753f, .68, .4), tubo = material(0x486e79, .45, .56);
    const calda = material(0xb5aa8c), sombra = material(0x393129), pele = material(0xa67746);
    const pedra = material(0xb5b3aa);
    // Textura local de pasta e agregados. A semente fixa mantém a vistoria reprodutível.
    const tela = document.createElement("canvas");
    tela.width = tela.height = 256;
    const ctx = tela.getContext("2d");
    let semente = 31;
    function sorte() { semente = (Math.imul(semente, 1664525) + 1013904223) >>> 0; return semente / 4294967296; }
    ctx.fillStyle = "#aaa9a1"; ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 3200; i++) {
      const x = 256*sorte(), y = 256*sorte(), raio = .35 + 4*Math.pow(sorte(), 3);
      const tom = Math.round(75 + 122*sorte());
      ctx.fillStyle = "rgb(" + (tom+4) + "," + (tom+3) + "," + tom + ")";
      ctx.beginPath();
      for (let j = 0; j < 6; j++) {
        const angulo = j*Math.PI/3, r = raio*(.55 + .45*sorte());
        const px = x+r*Math.cos(angulo), py = y+.78*r*Math.sin(angulo);
        if (j === 0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
      }
      ctx.closePath(); ctx.fill();
    }
    pedra.map = new T.CanvasTexture(tela);
    pedra.map.encoding = T.sRGBEncoding;
    pedra.map.wrapS = pedra.map.wrapT = T.RepeatWrapping;
    pedra.map.repeat.set(2, 1);
    pedra.bumpMap = pedra.map; pedra.bumpScale = .018;

    function malha(grupo, geometria, acabamento) {
      const m = new T.Mesh(geometria, acabamento);
      grupo.add(m); return m;
    }
    function bloco(grupo, centro, dimensoes, acabamento) {
      const m = malha(grupo, new T.BoxGeometry(...dimensoes), acabamento);
      m.position.set(...centro); return m;
    }
    function trilha(grupo, pontos, raio, acabamento, subdivisoes, lados = 8) {
      return malha(grupo, new T.TubeGeometry(new T.CatmullRomCurve3(pontos), subdivisoes, raio, lados, false), acabamento);
    }
    // As peças sólidas formam uma janela longitudinal; o plano de corte contém
    // agregados aparentes e preserva o cobrimento original na extremidade esquerda.
    bloco(concreto, [0,0,-.52], [6,1.86,.78], pedra);
    bloco(concreto, [0,-.84,.38], [6,.18,1.02], pedra);
    bloco(concreto, [-2.46,.09,.38], [1.08,1.68,1.02], pedra);
    bloco(concreto, [0,.86,.05], [6,.14,.42], pedra);
    // Na face de corte, a zona carbonatada tem contorno irregular. Na face
    // superior, uma lavagem azul representa a variação contínua dos cloretos.
    const posFrente = [], indFrente = [];
    for (let i = 0; i <= 24; i++) {
      const y = -.75 + 1.68*i/24;
      const limite = .68 + .037*Math.sin(5*y) + .014*Math.sin(17*y);
      posFrente.push(-1.911,y,.89, -1.911,y,limite);
      if (i < 24) {
        const a = 2*i;
        indFrente.push(a,a+1,a+2, a+1,a+3,a+2);
      }
    }
    const secao = new T.BufferGeometry();
    secao.setAttribute("position",new T.Float32BufferAttribute(posFrente,3));
    secao.setIndex(indFrente); secao.computeVertexNormals();
    malha(concreto,secao,pele);
    const superficie = new T.PlaneGeometry(1.075,.83,1,18);
    const vertices = superficie.getAttribute("position"), azul = corLinear(0x24809b), coresPerfil = [];
    for (let i = 0; i < vertices.count; i++) {
      const distancia = (vertices.getY(i) + .415) / .83;
      coresPerfil.push(azul.r,azul.g,azul.b,.83*(1-distancia)**3);
    }
    superficie.setAttribute("color",new T.Float32BufferAttribute(coresPerfil,4));
    const ingresso = malha(concreto,superficie,new T.MeshBasicMaterial({
      vertexColors:true,transparent:true,depthWrite:false,toneMapped:false
    }));
    ingresso.rotation.x = -Math.PI/2; ingresso.position.set(-2.46,.932,.475);
    bloco(concreto, [0,-.747,.80], [6,.012,.19], pele);

    const rachadura = [[-2.96,-.47],[-2.77,-.51],[-2.56,-.48],[-2.44,-.56],[-2.29,-.50],[-2.12,-.54],[-1.94,-.55]];
    function mancha(coords, acabamento) {
      const forma = new T.Shape();
      coords.forEach(([x,y],i)=>{ if (i) forma.lineTo(x,y); else forma.moveTo(x,y); });
      forma.closePath();
      const m = malha(concreto,new T.ShapeGeometry(forma),acabamento); m.position.z = .896;
    }
    mancha([[-2.78,-.49],[-2.54,-.46],[-2.38,-.52],[-2.25,-.49],[-2.13,-.54],[-2.29,-.57],
      [-2.34,-.73],[-2.39,-.58],[-2.51,-.62],[-2.55,-.82],[-2.60,-.56],[-2.73,-.54]],oxido);
    trilha(concreto,rachadura.map(([x,y])=>v(x,y,.902)),.015,sombra,29);
    trilha(concreto,[v(-2.45,-.56,.902),v(-2.49,-.66,.902),v(-2.46,-.74,.902)],.009,sombra,10);

    // Superfície em torno do eixo longitudinal, aberta no setor observado.
    function envoltoria(grupo, longitudinais, angulares, amostra, acabamento) {
      const p = [], cores = [], indices = [];
      for (let i=0; i<=longitudinais; i++) {
        for (let j=0; j<=angulares; j++) {
          const ponto = amostra(i/longitudinais,j/angulares);
          p.push(ponto.x,ponto.y,ponto.z);
          if (ponto.cor) cores.push(ponto.cor.r,ponto.cor.g,ponto.cor.b);
          if (i<longitudinais && j<angulares) {
            const a = i*(angulares+1)+j, b = a+angulares+1;
            indices.push(a,b,a+1,b,b+1,a+1);
          }
        }
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position",new T.Float32BufferAttribute(p,3)); g.setIndex(indices);
      if (cores.length) g.setAttribute("color",new T.Float32BufferAttribute(cores,3));
      g.computeVertexNormals(); return malha(grupo,g,acabamento);
    }
    const danificado = aco.clone(); danificado.color.set(0xffffff); danificado.vertexColors = true;
    function barra(y,z,comPite) {
      const coraco = corLinear(0x657781), ferrugem = corLinear(0x953910);
      envoltoria(barras,260,32,(u,t)=>{
        const x=-2.92+5.88*u, a=2*Math.PI*t;
        const nervura = Math.pow(Math.max(0,Math.cos(2*Math.PI*x/.135+2*Math.sin(a))),7);
        const profundidade = comPite ? Math.exp(-Math.pow((x+.78)/.16,2)-3.3*(1-Math.cos(a-.46))) : 0;
        const r=.082+.016*nervura-.064*profundidade;
        const ponto=v(x,y+r*Math.sin(a),z+r*Math.cos(a));
        if(comPite) ponto.cor=coraco.clone().lerp(ferrugem, Math.min(1,2.2*profundidade));
        return ponto;
      },comPite?danificado:aco);
    }
    barra(-.55,.62,true); barra(.60,.41,false); barra(-.55,-.30,false);
    for (const x of [-1.57,-.28,.99,2.31]) {
      const pts = [[-.63,-.4],[-.66,.61],[-.59,.72],[.60,.72],[.69,.61],[.69,-.32],
        [.59,-.4],[-.63,-.4]].map(([y,z])=>v(x,y,z));
      const curva = new T.CurvePath();
      for (let i=1;i<pts.length;i++) curva.add(new T.LineCurve3(pts[i-1],pts[i]));
      malha(barras,new T.TubeGeometry(curva,90,.031,7,false),aco);
    }

    const altura = x => .015+.21*(x/3)**2, eixoZ=.25;
    function casca(x1,x2,abertura,raio,ondulada,grupo,acabamento) {
      envoltoria(grupo,Math.ceil((x2-x1)*50),36,(u,t)=>{
        const x=x1+(x2-x1)*u, a=abertura+(2*Math.PI-2*abertura)*t;
        const r=raio+(ondulada?.013*Math.cos(x*44):0);
        return v(x,altura(x)+r*Math.sin(a),eixoZ+r*Math.cos(a));
      },acabamento);
    }
    casca(-2.96,-1.17,0,.24,true,capa,tubo);
    casca(-1.17,2.92,1.12,.24,true,capa,tubo);
    // Calda recortada com extremidades visíveis. Na janela permanece só o fundo da bainha.
    function trechoCalda(x1,x2) {
      casca(x1,x2,.83,.222,false,capa,calda);
      for (const x of [x1,x2]) {
        const face = malha(capa,new T.CircleGeometry(.222,40,.83,2*Math.PI-1.66),calda);
        face.rotation.y=-Math.PI/2; face.position.set(x,altura(x),eixoZ);
      }
    }
    trechoCalda(-2.96,.22); trechoCalda(1.29,2.97);
    // Três cordoalhas, cada uma com alma e fios externos torcidos.
    for (const [dy,dz] of [[-.067,.068],[.059,.055],[-.008,-.060]]) {
      for (let j=-1; j<6; j++) {
        const pts=[];
        for (let k=0;k<=205;k++) {
          const x=-2.94+6.06*k/205, fase=2*Math.PI*(x/.62+j/6), r=j<0?0:.035;
          pts.push(v(x,altura(x)+dy+r*Math.sin(fase),eixoZ+dz+r*Math.cos(fase)));
        }
        trilha(cabo,pts,.0185,fio,225,6);
      }
    }
    bloco(cabo,[3.01,altura(3),eixoZ],[.13,.64,.68],aco);
    for(const [dy,dz] of [[-.067,.068],[.059,.055],[-.008,-.060]]) {
      const cunha=malha(cabo,new T.CylinderGeometry(.067,.049,.11,14),fio);
      cunha.rotation.z=-Math.PI/2; cunha.position.set(3.105,altura(3)+dy,eixoZ+dz);
    }
    function ponto(grupo,x,y,z,desvio,normal=v(0,.12,1)) {
      return {posicao:v(x,y,z).add(grupo.position),normal:normal.normalize(),desvio};
    }
    return {objeto,
      atualizar() {
        concreto.position.set(0,explodida?-.38:0,explodida?-.45:0);
        barras.position.set(0,explodida?-.52:0,explodida?.85:0);
        capa.position.set(0,explodida?.83:0,explodida?-.08:0);
        cabo.position.set(0,explodida?.16:0,explodida?.52:0);
      },
      pontos() { return {
        frente:ponto(concreto,-1.91,.79,.78,[-30,-33],v(.45,.45,.7)),
        barra:ponto(barras,1.75,-.54,.70,[19,31]),
        pite:ponto(barras,-.78,-.52,.67,[-7,35]),
        fissura:ponto(concreto,-2.55,-.52,.9,[-28,26]),
        cordoalha:ponto(cabo,-.64,altura(-.64)+.05,eixoZ+.08,[-20,-33]),
        vazio:ponto(capa,.74,altura(.74)+.12,eixoZ-.16,[11,-40]),
        ancora:ponto(cabo,3.08,altura(3),eixoZ+.15,[19,-24],v(.65,.2,.6))
      };}
    };
  }

  function ler(id) {
    const botao=id && figura.querySelector('[data-marca="'+id+'"]');
    figura.querySelector("[data-leitura-titulo]").textContent=botao ? botao.lastChild.textContent+"." :
      (explodida ? "Vista explodida." : "Viga em corte.");
    figura.querySelector("[data-leitura]").textContent=botao ? botao.dataset.texto :
      (explodida ? "Compare o espaço entre os fios e a bainha com os trechos preenchidos por calda." :
        "Selecione um ponto para examinar a evidência.");
  }
  const visor=Modelo3D.montar(figura,{criar,aoSelecionar:ler,alvo:[0,.03,0],
    get distancia() { return figura.clientWidth < 700 ? 10.0 : 7.7; },
    vistas:{obliqua:[.39,.30],frente:[0,.06],perfil:[1.23,.27],topo:[.06,1.37]},
    rotulo:"Viga em corte. Use as setas para girar, mais e menos para ampliar e Home para recentrar.",
    textoReserva:"Vista esquemática. Use os pontos numerados da lista para inspecionar a viga em corte ou explodida."});
  figura.querySelectorAll("[data-modo]").forEach(b=>b.addEventListener("click",()=>{
    explodida=b.dataset.modo==="explodido";
    figura.dataset.explodida=String(explodida);
    figura.querySelectorAll("[data-modo]").forEach(op=>op.setAttribute("aria-pressed",String(op===b)));
    visor.atualizar();
  }));
})();
