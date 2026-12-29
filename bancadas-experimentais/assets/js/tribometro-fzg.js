/* Duas máquinas na mesma escala de apresentação. Os perfis dos dentes seguem
   a evolvente entre o círculo de base e a cabeça; o pé é simplificado. */
PBMaquete.montar({
  alvo:[-.05,.42,0],distancia:7.65,vista:[.57,.66],
  criar(T,o){
    o.placa(-1.38,0,1.62,1.95);
    o.cilindro(-1.39,.17,.13,.31,.32,o.escuro);
    o.cilindro(-1.39,.41,.13,.62,.15,o.aco);
    for(const r of [.35,.38,.41])o.anel(-1.39,.489,.13,r,.008,o.bronze,"y");
    o.cilindro(-1.39,.51,.13,.10,.06,o.escuro);
    o.cilindro(-1.91,.62,-.56,.085,1.18,o.claro);
    o.bloco(-1.62,1.13,-.56,.69,.14,.18,o.base);
    o.bloco(-1.29,1.11,-.27,.14,.14,.69,o.base);
    o.cilindro(-1.29,.89,.0,.105,.34,o.bronze);o.cilindro(-1.29,.623,.0,.055,.22,o.claro);
    // O pino toca a pista a 0,38 do centro.
    const cabeca=o.grupo.children.slice(-2);cabeca.forEach(p=>p.position.z=.494);
    o.bloco(-1.29,1.10,.245,.14,.12,.56,o.base);
    o.placa(1.04,0,2.49,2.75);
    const modulo=.064, z1=15,z2=21, r1=modulo*z1/2,r2=modulo*z2/2, x1=.43,x2=x1+r1+r2,y=.72;
    function engrenagem(x,z,dentes,fase,mat){
      const r=modulo*dentes/2,rb=r*Math.cos(Math.PI/9),re=r+modulo,rf=r-1.25*modulo;
      const inv=t=>t-Math.atan(t), tmax=Math.sqrt((re/rb)**2-1);
      const meia=Math.PI/(2*dentes)+inv(Math.tan(Math.PI/9)),forma=new T.Shape();
      const ponto=(rr,ang,primeiro=false)=>forma[primeiro?"moveTo":"lineTo"](rr*Math.cos(ang),rr*Math.sin(ang));
      for(let i=0;i<dentes;i++){
        const c=fase+i*2*Math.PI/dentes;
        ponto(rf,c-Math.PI/dentes,i===0);ponto(rf,c-meia);
        for(let j=0;j<=6;j++){const t=j*tmax/6;ponto(rb*Math.sqrt(1+t*t),c-meia+inv(t));}
        for(let j=6;j>=0;j--){const t=j*tmax/6;ponto(rb*Math.sqrt(1+t*t),c+meia-inv(t));}
        ponto(rf,c+meia);
      }
      forma.closePath();
      const furo=new T.Path();furo.absarc(0,0,.105,0,2*Math.PI,true);forma.holes.push(furo);
      const esp=.18;
      o.mesh(new T.ExtrudeGeometry(forma,{depth:esp,bevelEnabled:true,bevelSize:.008,bevelThickness:.009,bevelSegments:1}),mat,x,y,z-esp/2);
      o.cilindro(x,y,z,.16,.30,mat,"z");
      for(let i=0;i<4;i++){const a=i*Math.PI/2+.6;o.cilindro(x+.56*r*Math.cos(a),y+.56*r*Math.sin(a),z+.104,.044,.012,o.escuro,"z");}
    }
    for(const z of [-.77,.77]){
      const centro=(x1+x2)/2;
      o.bloco(centro,.06,z,2.25,.12,.58,o.base);
      // Cárter aberto em corte: paredes, plano de junta e parafusos de tampa.
      for (const lado of [-1,1]) {
        o.bloco(centro,.24,z+lado*.23,2.24,.34,.065,o.base);
        o.bloco(centro,.415,z+lado*.23,2.28,.035,.10,o.claro);
        o.bloco(centro+lado*1.09,.27,z,.07,.42,.49,o.base);
        for (const extremo of [-1,1]) o.parafuso(centro+extremo*.99,.45,z+lado*.23,.032);
      }
      engrenagem(x1,z,z1,0,o.claro);engrenagem(x2,z,z2,Math.PI+Math.PI/z2,o.bronze);
      for(const x of [x1,x2]){o.bloco(x,.28,z-.24,.32,.39,.18,o.base);o.cilindro(x,y,z-.24,.19,.16,o.escuro,"z");}
    }
    for(const x of [x1,x2]) o.cilindro(x,y,0,.092,2.53,o.aco,"z");
    // Acionamento no eixo da caixa de retorno, com carcaça aletada e flange.
    o.cilindro(x1,y,-1.37,.22,.43,o.base,"z");
    o.cilindro(x1,y,-1.61,.225,.055,o.escuro,"z");
    for (let i=0;i<14;i++) {
      const ang=i*2*Math.PI/14;
      const aleta=o.bloco(x1+.225*Math.cos(ang),y+.225*Math.sin(ang),-1.37,.032,.058,.32,o.escuro);
      aleta.rotation.z=ang-Math.PI/2;
    }
    o.cilindro(x1,y,0,.19,.31,o.bronze,"z");o.anel(x1,y,.12,.18,.018,o.escuro);
    for(let i=0;i<6;i++){const a=i*Math.PI/3;o.cilindro(x1+.142*Math.cos(a),y+.142*Math.sin(a),.162,.023,.028,o.claro,"z",6);}
    return {objeto:o.grupo,atualizar(){},pontos:()=>({
      p1:o.ponto(-1.29,.87,.49,-35,-23),p2:o.ponto(-1.65,.49,.42,-33,22),
      p3:o.ponto(x2,y+.45,.87,34,-14),p4:o.ponto(x2,y+.42,-.75,36,-30,[0,1,0]),
      p5:o.ponto(x1,y+.18,.02,-31,-26,[0,1,0])})};
  }
});
