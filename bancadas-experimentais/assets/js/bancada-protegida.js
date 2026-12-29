/* A proteção contém projeções. A cortina fica num acesso distinto e representa detecção. */
PBMaquete.montar({
  controle:"risco",coresSRGB:true,alvo:[0,.7,.02],distancia:7,vista:[.34,.43],
  criar(T,o,estado){
    const laranja=o.mat(0xda903e,.31), vermelho=o.mat(0xc84c3e,.12), perfil=o.mat(0x677e8c);
    const vidro=new T.MeshBasicMaterial({color:0x8abbbd,transparent:true,opacity:.15,depthWrite:false,side:T.DoubleSide});
    const feixe=new T.MeshBasicMaterial({color:0xd4504a,transparent:true,opacity:.66,depthWrite:false});
    o.placa(0,0,4.7,2.24);
    // Quadro extrudado, janela, porta, dobradiças e atuador codificado.
    for(const x of [-1.12,1.03])for(const z of [-.62,.40]){
      o.bloco(x,.76,z,.075,1.5,.075,perfil);o.parafuso(x,1.53,z,.04);
    }
    for(const y of [.17,1.48])for(const z of [-.62,.40])o.bloco(-.045,y,z,2.19,.07,.07,perfil);
    for(const x of [-1.12,1.03])for(const y of [.17,1.48])o.bloco(x,y,-.11,.07,.07,1.06,perfil);
    for(const x of [-1.12,1.03])o.bloco(x,.82,-.11,.014,1.22,.93,vidro);
    o.bloco(-.04,.82,-.62,2.08,1.23,.018,vidro);
    o.bloco(-.04,.82,.42,2.04,1.20,.018,vidro);
    for(const x of [-1.01,.92])o.bloco(x,.82,.45,.04,1.18,.04,perfil);
    for(const y of [.24,1.40])o.bloco(-.045,y,.45,1.96,.04,.04,perfil);
    for(const y of [.47,1.15])o.cilindro(-1.075,y,.47,.042,.22,o.escuro);
    o.bloco(.91,.91,.49,.20,.18,.085,laranja);
    o.bloco(1.065,.91,.49,.07,.18,.085,o.escuro);
    o.tubo([[.84,.64,.46],[.84,.64,.58],[.84,.82,.58],[.84,.82,.46]],.023,o.escuro);
    // Rotor protegido, pista de ensaio e bocal de aplicação de carga.
    o.cilindro(-.05,.27,-.09,.32,.40,o.base);
    o.cilindro(-.05,.56,-.09,.52,.14,laranja);
    o.anel(-.05,.637,-.09,.39,.017,o.bronze,"y");
    o.cilindro(-.05,.664,-.09,.095,.10,o.claro);
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3;o.parafuso(-.05+.31*Math.cos(a),.643,-.09+.31*Math.sin(a),.032);
    }
    for(const z of [-.56,.48]){
      o.bloco(-1.65,.08,z,.30,.13,.28,o.base);o.bloco(-1.65,.64,z,.13,1.08,.12,laranja);
      o.bloco(-1.65,.66,z+.01,.052,.94,.125,o.escuro);
    }
    for(let i=0;i<8;i++)o.cilindro(-1.65,.27+.115*i,-.04,.009,.93,feixe,"z",8);
    o.bloco(1.73,.33,.22,.60,.54,.51,o.base);
    o.bloco(1.73,.617,.22,.36,.035,.34,laranja);
    o.cilindro(1.73,.70,.22,.14,.14,vermelho);
    o.etiqueta(1.73,.35,.481,.46,.18,["PARADA"]);
    const marcas=[];
    for(let i=0;i<4;i++)marcas.push(o.bloco(-1.94+i*.22,.034,.83,.16,.05,.21,laranja));
    return {objeto:o.grupo,atualizar(){marcas.forEach((p,i)=>p.visible=i<(estado().expos||2));},
      pontos:()=>({p1:o.ponto(-.77,1.46,-.38,-18,-24),p2:o.ponto(.96,.92,.49,19,-19),
        p3:o.ponto(-1.65,.92,.43,-22,10),p4:o.ponto(-.1,.61,.19,1,30),p5:o.ponto(1.73,.76,.23,21,-17)})};
  }
});
