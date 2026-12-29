/* Bucha aberta, árvore excêntrica e seção de filme de espessura variável. */
PBMaquete.montar({
  alvo:[0,.86,0],distancia:6.8,vista:[.56,.37],controle:"stribeck",
  reserva(figura,s){
    const e=s.excentricidade||.65, eixo=figura.querySelector("[data-svg-eixo]");
    eixo.setAttribute("cx",139+11*e);eixo.setAttribute("cy",89+8*e);
  },
  criar(T,o,estado) {
    o.placa(0,0,2.9,2.35);
    o.bloco(0,.25,0,2.4,.45,1.56,o.base);
    const y0=1.03, raio=.75, eixoR=.56, vao=raio-eixoR;
    function casca(ri,re,l,material){
      const forma=new T.Shape(), ini=.24*Math.PI,fim=1.90*Math.PI;
      forma.absarc(0,0,re,ini,fim,false);
      forma.lineTo(ri*Math.cos(fim),ri*Math.sin(fim));
      forma.absarc(0,0,ri,fim,ini,true);forma.closePath();
      const geo=new T.ExtrudeGeometry(forma,{depth:l,bevelEnabled:false,curveSegments:64});
      return o.mesh(geo,material,0,y0,-l/2);
    }
    casca(.89,1.03,1.48,o.base);casca(raio,.89,1.55,o.bronze);
    const eixo=o.cilindro(0,y0,.09,eixoR,1.97,o.aco,"z");
    const ponta=o.cilindro(0,y0,1.12,.36,.25,o.claro,"z");
    const canal=o.cilindro(-.69,1.97,0,.13,.38,o.bronze);
    o.anel(canal.position.x,2.16,0,.095,.028,o.escuro,"y");
    for(const z of [-.57,.57]){o.parafuso(-1.06,.50,z,.08);o.parafuso(1.06,.50,z,.08);}
    // Faixa anular com o contorno interno centrado no eixo; deixa visível a cunha na face frontal.
    const N=112,vertices=new Float32Array((N+1)*6),indices=[];
    for(let i=0;i<N;i++){const a=2*i;indices.push(a,a+1,a+2,a+1,a+3,a+2);}
    const g=new T.BufferGeometry();g.setIndex(indices);g.setAttribute("position",new T.BufferAttribute(vertices,3));
    const filme=o.mat(0x23a7af,.18,.33);filme.side=T.DoubleSide;
    const faixa=o.mesh(g,filme,0,y0,.78);
    function atualizar(){
      const e=vao*(estado().excentricidade||.65), dx=e*.82,dy=-e*.572;
      eixo.position.set(dx,y0+dy,.09);ponta.position.set(dx,y0+dy,1.12);
      for(let i=0;i<=N;i++){
        const a=i*2*Math.PI/N, cs=Math.cos(a),sn=Math.sin(a);
        g.attributes.position.setXYZ(2*i,raio*cs,raio*sn,0);
        g.attributes.position.setXYZ(2*i+1,dx+eixoR*cs,dy+eixoR*sn,0);
      }
      g.attributes.position.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
    }
    return {objeto:o.grupo,atualizar,pontos:()=>({
      p1:o.ponto(ponta.position.x,ponta.position.y,1.23,-50,-8),
      p2:o.ponto(.60,y0-.42,faixa.position.z,40,22),
      p3:o.ponto(-.69,2.16,0,-32,-15),p4:o.ponto(-.78,y0+.23,.78,-31,-27)})};
  }
});
