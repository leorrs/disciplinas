/* Afastamentos de montagem em coordenadas locais. As âncoras seguem a peça explodida. */
PBMaquete.montar({
  controle:"pecas",coresSRGB:true,alvo:[0,.81,0],distancia:6.55,vista:[.35,.45],
  criar(T,o,estado){
    const tinta=o.mat(0x39837b,.32), cobre=o.mat(0xc49554,.59);
    o.placa(0,0,3.88,1.96);
    for(const x of [-1.08,1.12])for(const z of [-.52,.52])o.parafuso(x,.027,z);
    function subconjunto(construir){
      const indice=o.grupo.children.length,grupo=new T.Group();
      construir();
      o.grupo.children.slice(indice).forEach(obj=>grupo.add(obj));
      o.grupo.add(grupo);return grupo;
    }
    const motor=subconjunto(()=>{
      o.bloco(-.59,.19,.05,.97,.28,.83,o.base);
      o.cilindro(-.59,.43,.05,.32,.40,tinta);
      for(let i=0;i<5;i++)o.cilindro(-.59,.29+i*.066,.05,.344,.025,o.escuro);
      o.cilindro(-.59,.68,.05,.105,.32,o.claro);
      o.cilindro(-.59,.67,.05,.16,.15,cobre);
      for(const y of [.625,.67,.711])o.anel(-.59,y,.05,.158,.009,o.escuro,"y");
    });
    const disco=subconjunto(()=>{
      o.cilindro(-.59,.864,.05,.68,.105,o.aco);
      o.anel(-.59,.921,.05,.47,.013,cobre,"y");
      o.cilindro(-.59,.946,.05,.13,.06,o.claro);
      for(const a of [0,2.094,4.189])o.parafuso(-.59+.23*Math.cos(a),.929,.05+.23*Math.sin(a),.032);
    });
    const braco=subconjunto(()=>{
      o.bloco(.60,.12,-.24,.55,.20,.53,o.base);
      o.cilindro(.60,.72,-.24,.085,1.26,o.claro);
      o.bloco(.60,1.18,-.24,.28,.25,.33,tinta);
      o.bloco(.12,1.19,-.15,.94,.125,.17,o.aco);
      o.cilindro(-.18,1.095,-.145,.076,.26,cobre);
      o.cilindro(-.18,.960,-.145,.045,.105,o.claro);
      o.cilindro(-.18,1.355,-.145,.16,.16,o.aco);
      o.parafuso(.59,1.32,-.23,.047);
    });
    const leitura=subconjunto(()=>{
      o.bloco(.96,1.18,-.24,.36,.13,.19,o.claro);
      for(const x of [.87,1.04])o.bloco(x,1.253,-.24,.095,.016,.13,tinta);
      o.bloco(1.40,.17,.18,.53,.29,.40,o.base);
      o.etiqueta(1.40,.18,.383,.43,.15,["Ft  /  N"]);
      o.tubo([[1.13,1.18,-.23],[1.25,1.10,-.23],[1.30,.53,-.21],[1.46,.35,.06]],.023,o.escuro);
    });
    return {objeto:o.grupo,atualizar(){
      const fra=(estado().etapa-1)/4||0;
      motor.position.set(-.28*fra,.12*fra,0);disco.position.set(-.35*fra,.63*fra,.08*fra);
      braco.position.set(.23*fra,.92*fra,-.04*fra);leitura.position.set(.44*fra,.35*fra,.13*fra);
    },pontos:()=>({p1:o.ponto(-1.28,.03,.75,-25,22),p2:o.ponto(-.63+motor.position.x,.46+motor.position.y,.34,-24,18),
      p3:o.ponto(-.86+disco.position.x,.94+disco.position.y,.37+disco.position.z,-21,-20),
      p4:o.ponto(.25+braco.position.x,1.26+braco.position.y,-.15,9,-28),
      p5:o.ponto(1.4+leitura.position.x,.28+leitura.position.y,.4+leitura.position.z,21,-15)})};
  }
});
