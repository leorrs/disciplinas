/* Ativo e cadeia documental. O cursor físico e o histórico usam o mesmo horímetro. */
PBMaquete.montar({
  controle:"servico",coresSRGB:true,alvo:[0,.70,0],distancia:6.95,vista:[.22,.36],
  reserva(figura,e){
    const cursor=figura.querySelector("[data-svg-cursor]");
    cursor.setAttribute("d","M"+(146+98*(e.hora||0)/180)+" 79v13");
  },
  criar(T,o,estado){
    const ficha=o.mat(0xe0e5d7,.09,.73),verde=o.mat(0x379786,.18),ambar=o.mat(0xd59b4c,.55);
    o.placa(0,0,4.95,2.00);
    o.bloco(-1.29,.17,.1,1.65,.24,1.12,o.base);
    for(const x of [-1.92,-.65]){
      o.cilindro(x,.78,-.12,.071,1.08,o.claro);
      o.bloco(x,.34,-.12,.24,.12,.32,o.aco);
      o.parafuso(x,.40,-.045,.044);
    }
    o.bloco(-1.285,1.27,-.12,1.47,.15,.24,o.base);
    o.cilindro(-1.27,1.08,-.12,.082,.31,o.claro);
    o.bloco(-1.27,.86,-.12,.50,.22,.25,o.aco);
    o.cilindro(-1.27,.57,-.12,.075,.37,ambar);
    o.cilindro(-1.27,.337,-.12,.25,.10,o.claro);
    o.etiqueta(-1.27,.86,.011,.42,.15,["F1 · C27"],"#275d59","#ebffea");
    o.etiqueta(-1.37,.18,.668,.84,.16,["ATIVO   B14"],"#e9dec1","#3b3627");
    o.tubo([[-1.01,.86,-.12],[-.82,.82,.05],[-.71,.42,.17],[-.49,.24,.34],[.12,.19,.34],[.32,.32,-.21]],.027,verde);
    for(const x of [.19,2.0]){o.bloco(x,.24,-.43,.08,.42,.08,o.aco);o.bloco(x,.09,-.41,.35,.10,.36,o.escuro);}
    o.bloco(1.10,.98,-.43,2.32,1.42,.12,o.base);
    const docs=[["AS-BUILT","D03"],["MANUAL","OP02"],["CALIBRAÇÃO","C27"]];
    docs.forEach((linhas,i)=>{
      const x=.33+i*.77;
      o.bloco(x,1.28,-.338,.63,.58,.041,ficha);
      o.etiqueta(x,1.31,-.315,.57,.29,linhas,"#e0e5d7","#263746");
      for(let j=0;j<3;j++)o.bloco(x-.026,1.103-j*.043,-.31,.45-.061*j,.014,.011,o.escuro);
    });
    o.etiqueta(.22,.892,-.356,.43,.10,["HORAS"]);
    o.bloco(1.10,.774,-.343,1.89,.023,.035,o.claro);
    for(let i=0;i<=9;i++)o.bloco(.155+.21*i,.796,-.321,.012,.066,.017,o.claro);
    o.bloco(.155+1.89*100/180,.775,-.312,.030,.20,.026,ambar);
    const cursor=o.mesh(new T.ConeGeometry(.066,.16,4),verde,.16,.66,-.283);
    o.bloco(1.10,.476,-.343,1.89,.024,.035,o.aco);
    [["D02",.34],["FW 1.1",.99],["D03",1.82]].forEach(([s,x])=>{
      o.cilindro(x,.477,-.306,.041,.05,verde,"z",16);
      o.etiqueta(x,.37,-.36,.43,.10,[s]);
    });
    return {objeto:o.grupo,atualizar(){cursor.position.x=.155+1.89*(estado().hora||0)/180;},
      pontos:()=>({p1:o.ponto(-1.38,.18,.67,-25,22),p2:o.ponto(-1.27,.88,.04,-20,-21),
        p3:o.ponto(.89,1.45,-.30,0,-22),p4:o.ponto(.96,.77,-.28,-5,16),p5:o.ponto(1.83,.47,-.31,26,18)})};
  }
});
