/* Corte da célula de flexão, ponte aberta no painel e pilha piezoelétrica. */
PBMaquete.montar({
  controle:"ponte",coresSRGB:true,alvo:[0,.50,0],distancia:6.55,vista:[.32,.49],
  criar(T,o,estado){
    const cobre=o.mat(0xe6a54e,.55),placa=o.mat(0x397574,.18),cristal=o.mat(0x77b9c9,.14);
    const condutores=[o.mat(0xe79c64,.1),o.mat(0x69a6d4,.1),o.mat(0x54b8a6,.1),o.mat(0xb9b6ca,.1)];
    o.placa(0,0,4.70,1.97);
    o.bloco(-1.91,.37,.34,.4,.76,.73,o.base);
    o.bloco(-1.92,.82,.34,.48,.14,.82,o.aco);
    for(const z of [.04,.64])o.parafuso(-1.94,.92,z,.075);
    const inicio=-1.74, comprimento=1.33, altura=.65;
    const lamina=o.mesh(new T.BoxGeometry(comprimento,.11,.54,24,1,1),o.claro,inicio+comprimento/2,altura,.33);
    const pos=lamina.geometry.attributes.position,original=pos.array.slice();
    const grades=[];
    for(const sinal of [-1,1]) for(const z of [.21,.47]){
      const g=new T.Group();o.grupo.add(g);grades.push({g,sinal,z});
      g.add(o.bloco(0,0,0,.37,.016,.16,placa));
      const trilha=[];
      for(let i=0;i<7;i++){
        const lateral=-.059+i*.019;
        trilha.push([i%2?.13:-.13,.012*sinal,lateral],[i%2?-.13:.13,.012*sinal,lateral]);
      }
      g.add(o.tubo(trilha,.008,cobre));
    }
    const ponta=o.cilindro(-.42,.86,.33,.098,.32,o.bronze);
    const seta=o.mesh(new T.ConeGeometry(.09,.18,18),cobre,-.42,1.16,.33);seta.rotation.z=Math.PI;
    // Os nós do losango são alimentados em cima/baixo e lidos nas laterais.
    o.bloco(-.08,.70,-.68,1.29,1.18,.13,placa);
    const nos=[[0,1.16,-.595],[.47,.71,-.595],[0,.26,-.595],[-.47,.71,-.595]];
    for(let i=0;i<4;i++){
      const a=nos[i],b=nos[(i+1)%4];
      o.tubo([a,b],.018,cobre);o.cilindro(...a,.046,.035,o.claro,"z");
      const r=o.bloco((a[0]+b[0])/2,(a[1]+b[1])/2,-.57,.27,.08,.05,o.escuro);
      r.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);
      const z=.07+i*.12;
      o.tubo([[-1.42,altura+.08,z],[-1.55,.70,z-.21],[-1.42,.23,-.42],[-.60+i*.093,.18,-.52],
        [a[0],a[1],-.60]],.012,condutores[i]);
    }
    o.bloco(1.41,.18,.22,1.08,.20,1.02,o.base);
    for(const x of [1.10,1.70])for(const z of [-.06,.48]){
      o.cilindro(x,.43,z,.17,.28,cristal);
      for(const y of [.33,.46,.56])o.cilindro(x,y,z,.174,.025,cobre);
      o.cilindro(x,.48,z,.052,.50,o.escuro);
    }
    o.bloco(1.41,.69,.22,1.15,.16,1.04,o.claro);
    for(const x of [1.05,1.76])for(const z of [-.11,.54])o.parafuso(x,.80,z);
    o.cilindro(1.96,.24,.22,.076,.21,o.bronze,"x");
    o.tubo([[2.06,.24,.22],[2.17,.24,.22],[2.2,.10,-.3],[1.9,.08,-.63]],.023,o.escuro);
    let flecha=0;
    return {objeto:o.grupo,atualizar(){
      flecha=-(estado().deformacao||0)/600*.18;
      const perfil=u=>flecha*u*u*(3-u)/2;
      for(let i=0;i<pos.count;i++){const u=original[3*i]/comprimento+.5;pos.setY(i,original[3*i+1]+perfil(u));}
      pos.needsUpdate=true;lamina.geometry.computeVertexNormals();
      grades.forEach(({g,sinal,z})=>{const u=.23;g.position.set(inicio+comprimento*u,altura+perfil(u)+sinal*.067,z);
        g.rotation.z=Math.atan(flecha*(6*u-3*u*u)/(2*comprimento));});
      ponta.position.y=.86+flecha;seta.position.y=1.16+flecha;
    },pontos:()=>({p1:o.ponto(-1.88,.88,.50,-27,-19),p2:o.ponto(-1.42,.74,.47,-10,27),
      p3:o.ponto(-.42,.96+flecha,.33,22,-25),p4:o.ponto(.22,.87,-.55,31,-32),
      p5:o.ponto(1.65,.46,.48,35,15)})};
  }
});
