/* Conjunto esfera/placa e campo de pressão ampliado em eixos locais. */
PBMaquete.montar({
  alvo:[0,.62,0],distancia:6.65,vista:[.36,.48],controle:"hertz",
  reserva(figura,s){
    const campo=figura.querySelector("[data-svg-campo]");
    if(campo) campo.setAttribute("transform","translate(232 129) scale("+s.escala+" "+Math.min(1.35,.75+.20*s.pressao)+") translate(-232 -129)");
  },
  criar(T,o,estado) {
    o.placa(-.96,0,2.16,1.85);o.bloco(-.92,.075,0,1.66,.14,1.43,o.claro);
    for(let i=0;i<13;i++)o.bloco(-1.63+i*.11,.148,.58,.006,.004,.17,o.escuro);
    const esfera=o.mesh(new T.SphereGeometry(.49,72,48),o.aco,-.99,.641,0);
    o.cilindro(-.99,1.18,0,.22,.27,o.escuro);o.cilindro(-.99,1.37,0,.27,.12,o.bronze);
    o.cilindro(-.99,1.65,0,.13,.50,o.claro);
    for(let i=0;i<6;i++)o.anel(-.99,1.49+i*.058,0,.135,.013,o.escuro,"y");
    const mancha=o.cilindro(-.99,.153,0,.18,.014,o.oleo);
    o.placa(1.14,0,1.83,1.82);
    o.cilindro(1.14,.057,0,.77,.12,o.escuro);
    for(let i=0;i<24;i++){
      const a=i*Math.PI/12;
      const t=o.bloco(1.14+Math.sin(a)*.71,.122,Math.cos(a)*.71,.009,.009,i%3===0?.09:.04,o.claro);
      t.rotation.y=a;
    }
    const geo=new T.SphereGeometry(1,72,32,0,2*Math.PI,0,Math.PI/2);
    const p=geo.attributes.position,cores=[],fria=new T.Color(0x2296ad),meia=new T.Color(0xeeae49),quente=new T.Color(0xb6452f);
    for(let i=0;i<p.count;i++){const v=p.getY(i),c=v<.65?fria.clone().lerp(meia,v/.65):meia.clone().lerp(quente,(v-.65)/.35);cores.push(c.r,c.g,c.b);}
    geo.setAttribute("color",new T.Float32BufferAttribute(cores,3));
    // O mapa de pressão usa cor de grandeza, independente dos reflexos do aço.
    const tinta=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false});
    const campo=o.mesh(geo,tinta,1.14,.12,0);
    const isolinha=new T.MeshBasicMaterial({color:0x355869,transparent:true,opacity:.70});
    for (const nivel of [.25,.50,.75]) {
      const anel=new T.Mesh(new T.TorusGeometry(Math.sqrt(1-nivel*nivel),.008,8,72),isolinha);
      anel.rotation.x=Math.PI/2;anel.position.y=nivel;campo.add(anel);
    }
    function atualizar(){
      const s=estado(), escala=s.escala||1;
      campo.scale.set(.35*escala,.41*(s.pressao||1),.35*escala);
      mancha.scale.set(escala,1,escala);
    }
    return {objeto:o.grupo,atualizar,pontos:()=>({
      p1:o.ponto(esfera.position.x,.80,.43,-43,-18),p2:o.ponto(-.99,.164,.17*mancha.scale.x,35,22),
      p3:o.ponto(1.14,.12+campo.scale.y,0,28,-22),p4:o.ponto(-1.40,.14,.59,-37,22)})};
  }
});
