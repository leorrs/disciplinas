/* Conexões diferenciais, condicionamento, ADC e oscilograma de 4 ms. */
PBMaquete.montar({
  controle:"aliasing",coresSRGB:true,alvo:[0,.52,-.02],distancia:6.8,vista:[.24,.49],
  criar(T,o,estado){
    const placa=o.mat(0x26796d,.23),cobre=o.mat(0xc79348,.5),frio=o.mat(0x569bcd,.12),
      quente=o.mat(0xd37a45,.12),terra=o.mat(0xcbac42,.16),tela=o.mat(0x172b36,.13);
    o.placa(0,0,4.92,2.13);
    // Transdutor apoiado no chassi com saída por um par trançado.
    o.bloco(-1.91,.24,.24,.66,.44,.63,o.base);o.bloco(-1.91,.54,.24,.61,.12,.54,o.claro);
    o.cilindro(-1.91,.72,.24,.11,.26,cobre);
    for(const x of [-2.14,-1.70])o.parafuso(x,.62,.43,.036);
    for(const sentido of [-1,1]){
      const pontos=[];
      for(let i=0;i<=55;i++){const a=i*Math.PI/8;
        pontos.push([-1.59+.58*i/55,.31+sentido*.04*Math.cos(a),.22+sentido*.04*Math.sin(a)]);}
      o.tubo(pontos,.018,sentido>0?quente:frio);
    }
    // Placa em espaçadores, bornes, CI, rede RC e conector de sinal.
    function cartao(x){
      for(const dx of [-.38,.38])for(const z of [-.34,.34]){
        o.cilindro(x+dx,.12,z,.049,.24,cobre);o.parafuso(x+dx,.25,z,.042);
      }
      o.bloco(x,.21,0,.94,.07,.87,placa);
      o.bloco(x,.285,-.04,.36,.09,.29,o.escuro);
      for(let i=0;i<6;i++)for(const lado of [-1,1])o.bloco(x-.145+.059*i,.266,-.04+lado*.18,.027,.036,.102,o.claro);
      for(const dx of [-.32,-.16,.0]){o.bloco(x+dx,.267,.286,.12,.05,.045,cobre);o.bloco(x+dx+.05,.27,.286,.02,.05,.047,o.claro);}
    }
    cartao(-.55);cartao(.70);
    for(const x of [-.95,-.12,.30,1.1])for(const z of [.13,.27]){
      o.bloco(x,.30,z,.12,.13,.10,o.base);o.cilindro(x,.375,z,.034,.016,o.claro);
    }
    o.cilindro(-.77,.42,-.27,.09,.32,o.aco);o.cilindro(-.77,.59,-.27,.082,.025,o.escuro);
    for(const z of [.13,.27])o.tubo([[-.10,.32,z],[.01,.39,z],[.17,.39,z],[.29,.32,z]],.018,z>.2?quente:frio);
    o.bloco(.92,.31,-.24,.20,.09,.12,o.claro);
    // Chegada digital e tela com amostras realmente calculadas nos instantes de captura.
    o.bloco(1.74,.19,-.49,.61,.23,.46,o.base);
    o.bloco(1.62,.89,-.55,1.13,.83,.13,o.escuro);o.bloco(1.62,.89,-.471,1.00,.68,.025,tela);
    o.tubo([[1.12,.30,-.18],[1.35,.36,-.16],[1.77,.38,-.26],[1.77,.53,-.51]],.036,o.escuro);
    const curva=[];
    for(let i=0;i<121;i++)curva.push(new T.Vector3(0,0,0));
    const geom=new T.BufferGeometry().setFromPoints(curva);
    const onda=new T.Line(geom,new T.LineBasicMaterial({color:0x87d5cc}));onda.frustumCulled=false;o.grupo.add(onda);
    const pontos=Array.from({length:11},()=>o.mesh(new T.SphereGeometry(.030,10,8),cobre,0,0,0));
    // Dois vínculos entre os mesmos chassis. A conexão de proteção está desenhada na frente.
    o.tubo([[-1.9,.21,.56],[-1.9,.11,.85],[.7,.11,.85],[.7,.20,.39]],.035,terra);
    o.tubo([[-1.91,.20,-.09],[-1.91,.12,-.69],[.68,.12,-.69],[.68,.20,-.41]],.027,frio);
    return {objeto:o.grupo,atualizar(){
      const {tom=700,taxa=1000}=estado(),janela=.004;
      const xy=t=>[1.19+.85*t/janela,.89+.23*Math.sin(2*Math.PI*tom*t)];
      const pos=geom.attributes.position;
      for(let i=0;i<pos.count;i++){const [x,y]=xy(i*janela/(pos.count-1));pos.setXYZ(i,x,y,-.450);}
      pos.needsUpdate=true;
      pontos.forEach((p,i)=>{const t=i/taxa;p.visible=t<=janela;if(p.visible){const [x,y]=xy(t);p.position.set(x,y,-.427);}});
    },pontos:()=>({p1:o.ponto(-1.91,.60,.34,-30,-17),p2:o.ponto(-.72,.51,-.2,-8,-35),
      p3:o.ponto(.71,.37,.03,20,-30),p4:o.ponto(1.69,1.16,-.45,29,-18),
      p5:o.ponto(-.27,.14,.86,-4,29)})};
  }
});
