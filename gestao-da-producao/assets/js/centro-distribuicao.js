/* Maquete didática em metros relativos. As docas abrem para o pátio (z positivo). */
(function () {
  "use strict";
  const figura = document.getElementById("modelo-cd");
  const fluxo = figura.querySelector("[data-fluxo]");
  const reduzido = matchMedia("(prefers-reduced-motion: reduce)");
  let mover = !reduzido.matches;
  function criar(T) {
    const objeto = new T.Group(), lotes = new Map();
    const caixa = new T.BoxGeometry(1, 1, 1);
    const cilindro = new T.CylinderGeometry(.5, .5, 1, 16);
    const guia = new T.Object3D();
    const cores = { piso:0xb2b9b6, asfalto:0x495865, aco:0x355b75, viga:0xc47b32,
      madeira:0xb58355, kraft:0xc99c68, fita:0xe5c698, roda:0x27323b, amarelo:0xf2ab24,
      vermelho:0xbb5942, azul:0x337c9a, branco:0xe8e8d7, verde:0x397b6f };
    function instancia(nome, geo, cor, x,y,z, largura,altura,fundo, rz=0, rx=0) {
      if (!lotes.has(nome)) lotes.set(nome,{geo, cor, matrizes:[]});
      guia.position.set(x,y,z); guia.scale.set(largura,altura,fundo); guia.rotation.set(rx,0,rz);
      guia.updateMatrix(); lotes.get(nome).matrizes.push(guia.matrix.clone());
    }
    const bloco = (nome,cor,x,y,z,l,a,p,rz=0) => instancia(nome,caixa,cor,x,y,z,l,a,p,rz);
    bloco("Pátio de manobras",cores.asfalto,0,-.16,.36,8.8,.18,5.75);
    bloco("Piso do galpão",cores.piso,0,-.033,-.33,8.15,.16,4.78);
    bloco("Travessa de fundo",cores.aco,0,.52,-2.63,8.15,1.02,.07);
    for (const x of [-3.5,-1.78,0,1.78,3.5]) bloco("Pilares",cores.aco,x,.88,-2.58,.13,1.83,.13);
    for (const x of [-3.18,3.18]) {
      const cor = x < 0 ? cores.azul : cores.vermelho;
      bloco("Niveladoras",cores.aco,x,.05,2.05,1.24,.11,.65);
      for (const dx of [-.64,.64]) {
        bloco("Batentes",cor,x+dx,.52,1.98,.12,.95,.13);
        bloco("Balizadores",cores.amarelo,x+dx,.18,2.29,.07,.36,.07);
      }
      bloco("Vergas das docas",cor,x,1.05,1.98,1.4,.13,.14);
      for (let j=0;j<7;j++) bloco("Guias do pátio",cores.branco,x-.65+j*.21,-.056,2.63,.091,.015,.39);
    }
    function palete(x,y,z,carga=true) {
      for(const dx of [-.25,0,.25]) bloco("Patins de madeira",cores.madeira,x+dx,y+.04,z,.08,.075,.39);
      for(let i=0;i<4;i++) bloco("Tábuas de palete",cores.madeira,x,y+.095,z-.16+i*.11,.65,.04,.08);
      if (!carga) return;
      for (const dx of [-.157,.157]) {
        bloco("Volumes",cores.kraft,x+dx,y+.25,z,.295,.27,.35);
        bloco("Cintas",cores.fita,x+dx,y+.39,z,.043,.011,.35);
        bloco("Etiquetas",cores.branco,x+dx+.055,y+.25,z+.177,.09,.058,.006);
      }
    }
    for (const z of [-1.95,-.91]) {
      for(let i=0;i<6;i++) for(const dz of [-.27,.27])
        bloco("Montantes perfurados",cores.aco,-2.16+i*.84,.88,z+dz,.064,1.71,.065);
      for(const h of [.16,.79,1.42]) {
        for(const dz of [-.265,.265]) bloco("Longarinas",cores.viga,-.06,h,z+dz,4.28,.09,.065);
        for(let i=0;i<5;i++) if((i+Math.round(h*10)+(z<-1?1:0))%5!==0) palete(-1.74+i*.84,h+.04,z);
      }
    }
    for(const x of [1.65,2.5,3.35]) {
      bloco("Bancadas de picking",cores.azul,x,.31,-.02,.68,.12,.54);
      for(const dx of [-.24,.24]) bloco("Pés das bancadas",cores.aco,x+dx,.17,-.02,.055,.29,.42);
      bloco("Caixas abertas",cores.vermelho,x,.47,-.02,.46,.2,.34);
    }
    for(const z of [.64,1.41]) bloco("Faixa de travessia",cores.amarelo,0,.058,z,5.45,.016,.04);
    palete(-3.15,.048,1.49); palete(3.16,.048,1.48); palete(-2.9,.048,-.62);
    const fx=-1.83,fz=.01;
    bloco("Contrapeso da empilhadeira",cores.amarelo,fx,.37,fz,.68,.39,.45);
    bloco("Assento do operador",cores.roda,fx+.02,.61,fz,.21,.13,.26);
    for (const dx of [-.24,.24]) for(const dz of [-.19,.19])
      bloco("Proteção do operador",cores.aco,fx+dx,.75,fz+dz,.045,.54,.045);
    bloco("Teto da cabine",cores.amarelo,fx,.99,fz,.62,.065,.49);
    for (const dx of [-.23,.24]) for (const dz of [-.235,.235])
      instancia("Rodas",cilindro,cores.roda,fx+dx,.215,fz+dz,.28,.075,.28,0,Math.PI/2);
    for (const dz of [-.14,.14]) {
      bloco("Mastro",cores.aco,fx+.41,.55,fz+dz,.06,.98,.055);
      bloco("Garfos",cores.aco,fx+.64,.16,fz+dz,.49,.046,.069);
    }
    for(const [nome,lote] of lotes) {
      const m=new T.MeshStandardMaterial({color:new T.Color(lote.cor).convertSRGBToLinear(),roughness:.78,metalness:.12,envMapIntensity:.45});
      const malha=new T.InstancedMesh(lote.geo,m,lote.matrizes.length); malha.name=nome;
      lote.matrizes.forEach((mat,i)=>malha.setMatrixAt(i,mat)); objeto.add(malha);
    }
    // O caminho segue a pista entre as docas e termina antes da área de embarque.
    const trajeto=new T.CurvePath();
    const nos=[[-3.18,1.8],[-3.18,1.03],[3.18,1.03],[3.18,1.8]];
    const vetor=([x,z])=>new T.Vector3(x,.14,z);
    nos.slice(1).forEach((p,i)=>trajeto.add(new T.LineCurve3(vetor(nos[i]),vetor(p))));
    const setas=[], forma=new T.Shape();
    forma.moveTo(-.19,-.045); forma.lineTo(.015,-.045); forma.lineTo(.015,-.14);
    forma.lineTo(.22,0); forma.lineTo(.015,.14); forma.lineTo(.015,.045); forma.lineTo(-.19,.045); forma.closePath();
    const setaGeo=new T.ExtrudeGeometry(forma,{depth:.029,bevelEnabled:false});
    setaGeo.rotateX(-Math.PI/2);
    const verde=new T.MeshStandardMaterial({color:new T.Color(0x14714d).convertSRGBToLinear(),roughness:.75,envMapIntensity:.4});
    for(let i=0;i<6;i++){const m=new T.Mesh(setaGeo,verde);m.name="Sentido do material";objeto.add(m);setas.push(m);}
    function posicionar(tempo) {
      setas.forEach((m,i)=>{
        const u=(tempo/10000+i/setas.length)%1;
        m.position.copy(trajeto.getPoint(u)); const dir=trajeto.getTangent(u);
        m.rotation.y=-Math.atan2(dir.z,dir.x);
      });
    }
    let tempo=0, anterior=null;
    posicionar(tempo);
    const marcadores={};
    for(const [id,x,y,z,dx,dy] of [
      ["receber",-3.18,1.1,2,-24,-18],["rack",.65,1.67,-1.95,8,-19],
      ["picking",2.48,.54,-.02,13,-27],["cross",.1,.12,1.04,6,24],
      ["emp",fx,.98,fz,-16,-17],["expedir",3.18,1.1,2,18,20]])
      marcadores[id]={posicao:new T.Vector3(x,y,z),normal:new T.Vector3(0,1,.3).normalize(),desvio:[dx,dy]};
    return {objeto, pontos:()=>marcadores, atualizar(){}, animar(agora){
      if(!mover){anterior=null;return false;}
      if(anterior!==null) tempo+=Math.min(agora-anterior,80);
      anterior=agora; posicionar(tempo);return true;
    }};
  }
  const visor=Modelo3D.montar(figura,{criar, alvo:[0,.38,.2],distancia:13.0, aspectoReferencia:1.63, exposicao:.73,
    vistas:{obliqua:[-.35,.74],frente:[0,.29],perfil:[1.48,.51],planta:[0,1.43]},
    rotulo:"Centro de distribuição. Gire com as setas, use mais ou menos para o zoom e Início para recentrar.",
    textoReserva:"Planta do centro de distribuição. Explore os mesmos pontos na legenda.",
    aoSelecionar:id=>GPFiguras.ler(figura,id)});
  function rotular(){fluxo.textContent=mover?"Pausar fluxo":"Animar fluxo";fluxo.setAttribute("aria-pressed",String(mover));}
  fluxo.addEventListener("click",()=>{mover=!mover;rotular();visor.atualizar();});
  reduzido.addEventListener("change",()=>{mover=!reduzido.matches;rotular();visor.atualizar();});
  rotular();
})();
