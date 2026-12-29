/* Motor de partida esquemático de ímãs permanentes. O eixo longitudinal é X. */
(function () {
  "use strict";
  const figura=document.getElementById("modelo-motor"), curso=figura.querySelector("[data-abertura]");
  const legenda=figura.querySelector("[data-percentual]");
  function criar(T) {
    const objeto=new T.Group();
    const material=(cor,metal=.72,asp=.34)=>new T.MeshStandardMaterial({color:cor,metalness:metal,roughness:asp});
    const aluminio=material(0x97a7ad), ferro=material(0x496477), borda=material(0xa9bfc4),
      cobre=material(0xc36d32,.84,.27), isolante=material(0x3f3932,.12,.76),
      aco=material(0x849299,.93,.23), grafite=material(0x292c31,.12,.78), bronze=material(0xba965c);
    function grupo(nome){const g=new T.Group();g.name=nome;objeto.add(g);return g;}
    function malha(g,geo,mat,x=0,y=0,z=0){
      const m=new T.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m;
    }
    function eixo(g,mat,r,l,x,y=0,z=0,r2=r,n=48){
      const geo=new T.CylinderGeometry(r2,r,l,n);geo.rotateZ(-Math.PI/2);return malha(g,geo,mat,x,y,z);
    }
    function anel(g,mat,ri,re,x,l,inicio=0,arco=Math.PI*2){
      const perfil=[new T.Vector2(ri,-l/2),new T.Vector2(re,-l/2),new T.Vector2(re,l/2),
        new T.Vector2(ri,l/2),new T.Vector2(ri,-l/2)];
      const geo=new T.LatheGeometry(perfil,64,inicio,arco);geo.rotateZ(-Math.PI/2);return malha(g,geo,mat,x);
    }
    function fio(g,mat,pontos,raio){
      const curva=new T.CatmullRomCurve3(pontos.map(p=>new T.Vector3(...p)));
      return malha(g,new T.TubeGeometry(curva,30,raio,7,false),mat);
    }
    function barra(g,mat,x,y,z,a,b,c){return malha(g,new T.BoxGeometry(a,b,c),mat,x,y,z);}
    const corpo=grupo("Carcaça com janela didática"), rotor=grupo("Induzido e comutador"),
      escovas=grupo("Porta-escovas e tranças"), rol=grupo("Rolamento de esferas"), tampa=grupo("Tampa de mancal");
    anel(corpo,ferro,.535,.62,0,1.23,.73,5.14);
    for(const x of [-.59,.59]) anel(corpo,aluminio,.525,.652,x,.085);
    for(let i=0;i<4;i++) anel(corpo,grafite,.455,.536,0,1.02,i*Math.PI/2+.1,1.14);
    for(const sinal of [-1,1]){
      barra(corpo,aluminio,-.26,-.51,sinal*.43,.47,.17,.23);
      eixo(corpo,aco,.056,1.32,0,-.4,sinal*.39);
    }
    eixo(rotor,aco,.093,2.06,-.08);eixo(rotor,isolante,.371,.85,0);
    for(let i=0;i<22;i++) eixo(rotor,i%2?ferro:aco,.386,.032,-.399+i*.038);
    const polar=(x,r,a)=>[x,r*Math.cos(a),r*Math.sin(a)];
    for(let i=0;i<16;i++){
      const a=2*Math.PI*i/16;
      fio(rotor,cobre,[polar(-.46,.25,a-.52),polar(-.47,.38,a-.2),polar(0,.39,a),
        polar(.43,.39,a+.2),polar(.49,.22,a+.56)],.022);
      anel(rotor,cobre,.165,.235,.67,.29,a,.348);
    }
    eixo(rotor,isolante,.176,.31,.67);
    anel(escovas,bronze,.29,.46,0,.105);
    for(let i=0;i<4;i++){
      const a=Math.PI*i/2;
      const b=barra(escovas,grafite,0,.29*Math.cos(a),.29*Math.sin(a),.20,.17,.145);
      b.rotation.x=a;
      fio(escovas,cobre,[polar(.08,.33,a),polar(.16,.46,a+.1),polar(.04,.46,a+.36)],.022);
    }
    anel(rol,aco,.075,.159,0,.18);anel(rol,borda,.224,.28,0,.18);
    for(let i=0;i<9;i++){
      const a=i*Math.PI*2/9;malha(rol,new T.SphereGeometry(.047,12,10),aco,.034,.191*Math.cos(a),.191*Math.sin(a));
    }
    anel(tampa,aluminio,.13,.58,0,.14);anel(tampa,ferro,.264,.33,.092,.18);
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3;
      const nerv=barra(tampa,aluminio,.105,.39*Math.cos(a),.39*Math.sin(a),.13,.31,.055);nerv.rotation.x=a;
      eixo(tampa,aco,.048,.05,.102,.50*Math.cos(a),.50*Math.sin(a),.048,6);
    }
    const pecas=[corpo,rotor,escovas,rol,tampa], unidas=[0,.02,.67,.95,1.10], abertas=[-2.48,-.52,1.06,1.84,2.60];
    const nomes=["carcaca","induzido","escovas","rolamento","tampa"], altura=[.62,.41,.46,.28,.57];
    const pontos={};
    nomes.forEach((nome,i)=>pontos[nome]={posicao:new T.Vector3(),normal:new T.Vector3(0,.7,.7).normalize(),desvio:[i%2?8:-5,i%2?24:-22]});
    return {objeto,pontos:()=>pontos,atualizar(){
      const f=Number(curso.value)/100;
      pecas.forEach((g,i)=>{g.position.x=unidas[i]+(abertas[i]-unidas[i])*f;
        pontos[nomes[i]].posicao.set(g.position.x,altura[i],.02);});
    }};
  }
  const visor=Modelo3D.montar(figura,{criar,estudioMovel:true,alvo:[0,0,0],distancia:7.35,aspectoReferencia:1.82,
    vistas:{obliqua:[.47,.32],frente:[0,.05],perfil:[1.48,.12],planta:[0,1.4]},
    rotulo:"Motor de partida explodido. Setas giram a peça, mais e menos ajustam o zoom, Início recentra.",
    textoReserva:"Corte esquemático do conjunto. Ajuste a separação e consulte a legenda numerada.",
    aoSelecionar:id=>GPFiguras.ler(figura,id)});
  function atualizar(){
    legenda.textContent=curso.value+"%";
    figura.querySelectorAll("[data-peca]").forEach(p=>{
      const x=Number(p.dataset.fechado)+(Number(p.dataset.aberto)-Number(p.dataset.fechado))*Number(curso.value)/100;
      p.setAttribute("transform","translate("+x+" 74)");
    });
    visor.atualizar();
  }
  curso.addEventListener("input",atualizar);atualizar();
})();
