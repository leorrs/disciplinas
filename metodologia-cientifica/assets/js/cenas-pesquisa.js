/* Cenas locais das aulas 13 e 14. Modelo3D carrega o three.js na primeira
   aproximação da figura. O índice continua utilizável com a reserva em SVG. */
(() => {
  "use strict";
  const figura = document.querySelector(".modelo3d");
  if (!figura) return;
  const poster = figura.id === "modelo-poster";
  let estado = poster ? "perto" : "aceite";
  const leituras = poster ? {
    titulo: "A faixa superior reúne a pergunta e o objeto. Leia-a da posição mais afastada antes de escolher o tamanho final da fonte.",
    figura: "Na faixa central, o comprimento das barras compara grupos na mesma escala. Os rótulos ficam junto às marcas.",
    olho: "O visitante olha para o painel à altura dos olhos. Compare o alcance da leitura a um e a três metros.",
    cone: "As bordas ligam o olho aos quatro cantos do A0. Ao afastar o visitante, a abertura angular diminui."
  } : {
    autor: "Prepara o manuscrito e os anexos. Uma solicitação de revisão volta a esta estação para resposta ponto a ponto.",
    editor: "Avalia escopo e condições da submissão. Pode encaminhar aos revisores ou encerrar na triagem.",
    pares: "Especialistas independentes avaliam método, interpretação e limites. Os pareceres recomendam caminhos ao editor.",
    decisao: "O editor pondera os pareceres. Pode rejeitar, pedir mudanças ou aceitar. A seta de retorno representa uma nova versão.",
    producao: "Depois do aceite, a equipe prepara texto, figuras, metadados e provas que os autores conferem.",
    publicacao: "A versão publicada recebe identificação estável e vínculos com dados, preprint e eventuais avisos posteriores."
  };
  const iniciais = poster ? {
    perto: "Visitante a 1 m. Compare a área ocupada pelo painel e selecione a figura principal.",
    longe: "Visitante a 3 m. O campo ocupado pelo pôster se estreita. Verifique o que o visitante ainda conseguiria ler."
  } : {
    aceite: "A trilha destacada segue do autor à publicação, com parecer e decisão editorial.",
    revisao: "O caminho dianteiro volta da decisão ao autor. A equipe prepara e reenvia outra versão.",
    rejeicao: "As duas saídas laterais encerram a submissão na triagem ou na decisão após os pareceres."
  };
  const titulo = figura.querySelector("[data-leitura-titulo]").textContent;
  function leitura(id) {
    const botao = id && figura.querySelector('[data-marca="' + id + '"]');
    figura.querySelector("[data-leitura-titulo]").textContent = botao ? botao.lastChild.textContent : titulo;
    figura.querySelector("[data-leitura]").textContent = leituras[id] || iniciais[estado];
  }
  function criar(T) {
    const objeto = new T.Group();
    const vetor = (x,y,z) => new T.Vector3(x,y,z);
    const mat = cor => new T.MeshStandardMaterial({color:cor, roughness:.77, metalness:.07});
    const base = mat(0x344658), painel = mat(0xe2dccb), metal = mat(0x778898);
    const azul = mat(0x266781), acento = mat(0xe2a94a), papel = mat(0xfff8e8);
    function malha(grupo, geometria, material, x, y, z) {
      const m = new T.Mesh(geometria, material);
      m.position.set(x,y,z); grupo.add(m); return m;
    }
    function caixa(grupo,x,y,z,a,h,p,m) {
      return malha(grupo,new T.BoxGeometry(a,h,p),m,x,y,z);
    }
    function segmento(grupo, a, b, raio, material) {
      const delta = b.clone().sub(a);
      const m = malha(grupo,new T.CylinderGeometry(raio,raio,delta.length(),8),material,0,0,0);
      m.position.copy(a).addScaledVector(delta,.5);
      m.quaternion.setFromUnitVectors(vetor(0,1,0),delta.normalize());
      return m;
    }
    function placa(texto, fundo, tinta, largura, altura, x, y, z) {
      const tela = document.createElement("canvas");
      tela.width = 640; tela.height = 144;
      const ctx = tela.getContext("2d");
      ctx.fillStyle = fundo; ctx.fillRect(0,0,640,144);
      ctx.fillStyle = tinta; ctx.font = "bold 72px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(texto,320,96,612);
      const tex = new T.CanvasTexture(tela); tex.encoding = T.sRGBEncoding;
      return malha(objeto,new T.PlaneGeometry(largura,altura),
        new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}),x,y,z);
    }
    const marca = (x,y,z,dx,dy) => ({posicao:vetor(x,y,z),normal:vetor(0,.7,1).normalize(),desvio:[dx,dy]});
    if (poster) {
      // Unidades em metros. A face frontal fica em z = 0.
      caixa(objeto,0,-.08,1.28,3.45,.13,4.35,base);
      // Juntas de piso e um segundo painel dão escala ao corredor.
      for (const z of [0,1,2,3]) caixa(objeto,0,-.012,z,3.43,.009,.013,metal);
      for (const x of [-1,0,1]) caixa(objeto,x,-.013,1.28,.012,.01,4.33,metal);
      caixa(objeto,-1.17,1.25,-.36,.80,1.16,.055,metal);
      caixa(objeto,-1.17,1.25,-.325,.72,1.06,.012,painel);
      caixa(objeto,-1.17,1.61,-.313,.63,.13,.012,azul);
      for (const x of [-1.36,-.98]) {
        caixa(objeto,x,.57,-.36,.028,1.14,.038,metal);
        for (let j=0;j<4;j++) caixa(objeto,x,1.39-j*.13,-.314,.22,.026,.014,metal);
      }
      for (const x of [-.44,.44]) {
        caixa(objeto,x,.96,-.085,.035,1.92,.045,metal);
        caixa(objeto,x,.03,-.08,.18,.035,.4,metal);
      }
      caixa(objeto,0,1.32,-.055,.92,1.27,.085,base);
      caixa(objeto,0,1.32,-.006,.841,1.189,.012,papel);
      placa("FADIGA  /  SUP-3D","#224b63","#ffffed",.785,.145,0,1.815,.007);
      const graf = mat(0x291f35);
      caixa(objeto,0,1.575,.006,.72,.022,.008,azul);
      for (let i=0;i<3;i++) {
        const largura = [.229,.33,.39][i];
        caixa(objeto,-.25+largura/2,1.46-i*.1,.011,largura,.062,.014,i===2?acento:azul);
      }
      for (const x of [-.205,.19]) {
        caixa(objeto,x,1.1,.01,.31,.032,.015,azul);
        for (let i=0;i<4;i++) caixa(objeto,x,.997-i*.052,.011,.30-(i%2)*.065,.015,.012,metal);
      }
      caixa(objeto,.27,1.37,.01,.12,.16,.009,graf);
      const pessoa = new T.Group(); objeto.add(pessoa);
      malha(pessoa,new T.SphereGeometry(.113,24,16),painel,0,1.58,.10);
      caixa(pessoa,0,1.45,.105,.085,.12,.1,painel);
      malha(pessoa,new T.SphereGeometry(.033,12,8),painel,0,1.574,-.008);
      const cabelo = malha(pessoa,new T.SphereGeometry(.115,20,12,0,Math.PI*2,0,1.25),
        base,0,1.595,.106);
      cabelo.rotation.x = -.2;
      caixa(pessoa,0,1.24,.14,.34,.44,.18,azul);
      for (const lado of [-1,1]) {
        const ombro=vetor(lado*.16,1.40,.14), cotovelo=vetor(lado*.205,1.16,.11);
        segmento(pessoa,ombro,cotovelo,.052,azul);
        segmento(pessoa,cotovelo,vetor(lado*.19,.99,.055),.038,painel);
      }
      for (const x of [-.091,.091]) {
        caixa(pessoa,x,.55,.14,.11,.94,.13,base);
        caixa(pessoa,x,.07,.085,.13,.09,.23,metal);
      }
      const olhos = vetor(0,1.60,0), cantos = [[-.4205,.7255],[.4205,.7255],[.4205,1.9145],[-.4205,1.9145]];
      const g = new T.BufferGeometry(), coords = new Float32Array(36);
      g.setAttribute("position",new T.BufferAttribute(coords,3));
      malha(objeto,g,new T.MeshBasicMaterial({color:0xeab84d,transparent:true,opacity:.16,
        depthWrite:false,side:T.DoubleSide}),0,0,0);
      const bordas = new T.BufferGeometry(), linhas = new Float32Array(24);
      bordas.setAttribute("position",new T.BufferAttribute(linhas,3));
      objeto.add(new T.LineSegments(bordas,new T.LineBasicMaterial({color:0xffcf76})));
      for (let i=1;i<=3;i++) caixa(objeto,.66,.008,i,.25,.012,.024,acento);
      return {objeto, atualizar() {
        olhos.z = estado === "perto" ? 1 : 3;
        pessoa.position.z = olhos.z;
        cantos.forEach(([x,y],i) => {
          const prox = cantos[(i+1)%4];
          coords.set([0,olhos.y,olhos.z,x,y,.02,prox[0],prox[1],.02],9*i);
          linhas.set([0,olhos.y,olhos.z,x,y,.02],6*i);
        });
        for (const geo of [g,bordas]) { geo.attributes.position.needsUpdate=true; geo.computeBoundingSphere(); }
      }, pontos() {return {titulo:marca(0,1.82,.02,20,-52),figura:marca(0,1.38,.02,84,-10),
        olho:marca(0,1.60,olhos.z,-60,-14),cone:marca(.18,1.52,olhos.z*.50,30,86)};}};
    }
    // Linha principal ao fundo. A via da frente retorna à autoria. As duas
    // saídas de rejeição terminam atrás da esteira, antes da produção.
    const xs = [-3.25,-1.95,-.65,.65,1.95,3.25];
    const nomes = ["Autor","Editor","Revisores","Decisão","Produção","Publicação"];
    const grupos = {aceite:new T.Group(),revisao:new T.Group(),rejeicao:new T.Group()};
    Object.values(grupos).forEach(grupo=>objeto.add(grupo));
    caixa(objeto,0,-.14,0,8,.22,3.5,base);
    caixa(objeto,0,.07,0,7.4,.17,.66,metal);
    function seta(grupo, de, para, material) {
      const delta=para.clone().sub(de).normalize(), baseSeta=para.clone().addScaledVector(delta,-.17);
      segmento(grupo,de,baseSeta,.039,material);
      const cone=malha(grupo,new T.ConeGeometry(.114,.22,12),material,0,0,0);
      cone.position.copy(para).addScaledVector(delta,-.11);
      cone.quaternion.setFromUnitVectors(vetor(0,1,0),delta);
    }
    xs.forEach((x,i)=>{
      caixa(objeto,x,.29,0,.86,.28,.67,i%2 ? azul : painel);
      caixa(objeto,x,.6,-.08,.55,.4,.15,base);
      caixa(objeto,x,.62,.008,.43,.26,.025,i===3 ? acento : papel);
      placa(nomes[i],"#24384b","#fff7dd",1.04,.22,x,.99,.04);
      if (i<5) seta(grupos.aceite,vetor(x+.41,.27,0),vetor(xs[i+1]-.43,.27,0),acento);
    });
    const volta = [vetor(xs[3],.31,.32),vetor(xs[3],.31,1.32),vetor(xs[0],.31,1.32),vetor(xs[0],.31,.32)];
    for (let i=1;i<volta.length;i++) seta(grupos.revisao,volta[i-1],volta[i],acento);
    const vermelho=mat(0xb55b51);
    for (const i of [1,3]) {
      seta(grupos.rejeicao,vetor(xs[i],.30,-.32),vetor(xs[i],.30,-1.35),vermelho);
      caixa(grupos.rejeicao,xs[i],.28,-1.44,.41,.25,.12,vermelho);
    }
    const ids=["autor","editor","pares","decisao","producao","publicacao"];
    return {objeto, atualizar() { Object.entries(grupos).forEach(([id,grupo])=>{
      grupo.visible = id===estado || id==="aceite";
      if(id==="aceite") grupo.children.forEach(m=>{m.material=estado==="aceite"?acento:metal;});
    }); }, pontos() {return Object.fromEntries(ids.map((id,i)=>[id,marca(xs[i],.70,0,i%2?16:-10,i%2?44:-50)]));}};
  }
  const visor = Modelo3D.montar(figura,{criar,aoSelecionar:leitura,
    alvo: poster ? [0,1.0,1.08] : [0,.3,0],
    get distancia() {
      if (poster) return 5.3;
      return figura.clientWidth <= 540 ? 10.8 : 9.1;
    },
    vistas:{obliqua:poster ? [.84,.36] : [.22,.66], frente:[0,.22], perfil:[1.4,.34], topo:[0,1.42]},
    rotulo:titulo + ". Setas para girar, mais e menos para ampliar, Home para recentrar.",
    textoReserva:"Vista esquemática sem WebGL. Use os controles e os pontos numerados para inspecionar cada etapa."});
  figura.querySelectorAll("[data-estado]").forEach(botao=>botao.addEventListener("click",()=>{
    estado=botao.dataset.estado;
    figura.querySelectorAll("[data-estado]").forEach(b=>b.setAttribute("aria-pressed",String(b===botao)));
    if (poster) {
      const x=estado==="perto"?155:310;
      figura.querySelector("[data-olho-estatico]").setAttribute("cx",x);
      figura.querySelector("[data-cone-estatico]").setAttribute("d","M"+x+" 78 52 20v125z");
    } else {
      figura.querySelectorAll("[data-trilha]").forEach(via => {
        via.setAttribute("stroke-width", via.dataset.trilha === estado ? "6" : "2");
        via.setAttribute("stroke-dasharray", via.dataset.trilha === estado ? "none" : "5 4");
      });
    }
    visor.atualizar();
  }));
})();
