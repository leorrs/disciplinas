/* Vista aberta da transmissão e do retorno da célula. O curso é ampliado. */
PBMaquete.montar({
  controle:"degrau",coresSRGB:true,alvo:[0,.50,-.05],distancia:6.85,vista:[.36,.54],
  criar(T,o,estado){
    const cobre=o.mat(0xd5893b),retorno=o.mat(0x21ad9e,.15),fio=o.mat(0x363c43);
    const y=.62, zMotor=-.37, zFuso=.31;
    o.placa(0,0,4.8,2.12);
    o.bloco(-1.53,.12,zMotor,1.25,.23,.81,o.base);
    o.cilindro(-1.56,y,zMotor,.4,1.02,o.base,"x");
    for(const x of [-2.10,-1.02]) o.cilindro(x,y,zMotor,.43,.12,o.escuro,"x");
    for(let i=0;i<18;i++){
      const a=i*2*Math.PI/18;
      const p=o.bloco(-1.55,y+.401*Math.cos(a),zMotor+.401*Math.sin(a),.84,.09,.047,o.aco);
      p.rotation.x=a;
    }
    o.bloco(-1.51,1.07,zMotor,.39,.18,.32,o.escuro);
    o.cilindro(-.73,y,zMotor,.09,.54,o.aco,"x");
    function roda(x,z,r,dentes,material){
      const g=new T.Group();o.grupo.add(g);g.position.set(x,y,z);
      g.add(o.cilindro(0,0,0,r-.021,.15,material,"x"));
      for(let i=0;i<dentes;i++){
        const a=2*Math.PI*i/dentes, p=o.bloco(0,r*Math.cos(a),r*Math.sin(a),.15,.075,.061,material);
        p.rotation.x=a;g.add(p);
      }
      g.add(o.cilindro(.04,0,0,r*.37,.19,o.escuro,"x"));
      return g;
    }
    const pequena=roda(-.52,zMotor,.226,12,o.claro),grande=roda(-.52,zFuso,.454,24,cobre);
    o.bloco(-.55,.095,-.02,.51,.17,1.40,o.base);
    for(const z of [-.79,.82])o.bloco(-.55,.29,z,.52,.43,.08,o.base);
    o.cilindro(.35,y,zFuso,.077,1.64,o.claro,"x");
    const rosca=[];
    for(let i=0;i<=320;i++){const a=i*Math.PI/8;rosca.push([-.40+i*.0048,y+.083*Math.cos(a),zFuso+.083*Math.sin(a)]);}
    o.tubo(rosca,.015,o.escuro);
    for(const z of [zFuso-.25,zFuso+.25])o.cilindro(.86,.32,z,.046,2.1,o.aco,"x");
    const carro=new T.Group();o.grupo.add(carro);
    carro.add(o.bloco(0,y,zFuso,.26,.47,.65,o.base));
    carro.add(o.cilindro(.14,y,zFuso,.19,.07,o.bronze,"x"));
    o.bloco(1.93,.44,zFuso,.27,.85,.65,o.base);
    o.cilindro(1.71,y,zFuso,.22,.23,o.claro,"x");
    o.anel(1.67,y,zFuso,.21,.022,retorno,"x");
    const espiras=[];
    for(let i=0;i<=128;i++){const a=i*Math.PI/8;espiras.push([i/128,.13*Math.cos(a),.13*Math.sin(a)]);}
    const mola=o.tubo(espiras,.025,cobre);
    for(const x of [-.14,.33])o.bloco(x,.1,-.80,.11,.18,.25,o.escuro);
    o.bloco(.12,.43,-.81,.78,.55,.16,o.escuro);
    o.bloco(.07,.48,-.712,.53,.25,.025,retorno);
    for(let i=0;i<3;i++)o.cilindro(-.06+i*.15,.27,-.70,.039,.025,cobre,"z");
    o.tubo([[1.72,.74,.30],[1.84,.81,-.08],[1.83,.25,-.82],[.58,.25,-.82],[.53,.42,-.82]],.024,retorno);
    o.tubo([[-.28,.43,-.82],[-.53,.43,-.87],[-1.50,.18,-.87],[-1.50,1.1,-.55]],.03,fio);
    let xCarro=.64;
    return {objeto:o.grupo,atualizar(){
      const F=estado().forca||0;xCarro=.54+.038*F;carro.position.x=xCarro;
      mola.position.set(xCarro+.17,y,zFuso);mola.scale.x=1.59-mola.position.x;
      pequena.rotation.x=F*.9;grande.rotation.x=-F*.45;
    },pontos:()=>({p1:o.ponto(-1.60,.97,-.33,-23,-29),p2:o.ponto(-.50,1.01,.36,4,-30),
      p3:o.ponto(xCarro,.68,.6,-13,26),p4:o.ponto(1.70,.70,.45,35,12),
      p5:o.ponto(.12,.67,-.76,37,-27)})};
  }
});
