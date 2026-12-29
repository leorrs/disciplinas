/* Modos esquemáticos de um pórtico. As flechas são ampliadas e a animação é lenta. */
(function () {
  let modo, fase, tocar, leitura, rodando=false, origem=null;
  PBMaquete.montar({
    controle:"modos",coresSRGB:true,alvo:[0,1.17,0],distancia:7.5,vista:[.47,.29],
    vincular(figura,visual) {
      modo=figura.querySelector("[data-modo]"); fase=figura.querySelector("[data-fase]");
      tocar=figura.querySelector("[data-animar]"); leitura=figura.querySelector("[data-fase-valor]");
      function pausa() {
        rodando=false; origem=null; tocar.textContent="Animar modo"; tocar.setAttribute("aria-pressed","false");
      }
      fase.oninput=()=>{pausa();leitura.textContent=fase.value+"°";visual.atualizar();};
      modo.onchange=()=>visual.atualizar();
      tocar.onclick=()=>{
        if(rodando) pausa();
        else {rodando=true;origem=null;tocar.textContent="Pausar";tocar.setAttribute("aria-pressed","true");}
        visual.atualizar();
      };
    },
    criar(T,o,estado) {
      const rota=o.mat(0xe29538,.24),mola=o.mat(0x55616b),amostra=o.mat(0x5199a5);
      o.placa(0,0,3.72,2.06,-.26);
      for(const x of [-1.24,1.24]) for(const z of [-.58,.58]){
        for(const y of [-.08,.36])o.cilindro(x,y,z,.23,.09,o.escuro);
        const helicoide=[];
        for(let i=0;i<=100;i++){const a=i*Math.PI/10;helicoide.push([x+.15*Math.cos(a),-.04+i*.0038,z+.15*Math.sin(a)]);}
        o.tubo(helicoide,.028,mola);
      }
      o.bloco(0,.51,0,3.32,.25,1.67,o.base);
      o.bloco(0,.65,0,3.22,.04,1.58,o.aco);
      for(const x of [-1.17,1.17]){
        o.bloco(x,.72,0,.48,.13,1.12,o.base);
        for(const z of [-.45,.45]) for(const dx of [-.17,.17])o.parafuso(x+dx,.79,z,.05);
      }
      const segmentos=[], eY=new T.Vector3(0,1,0), alta=.79;
      function tramo(obj,a,b){segmentos.push({obj,a,b});}
      // Coordenadas dos membros antes da deformação.
      for(const x of [-1.17,1.17]) for(const z of [-.23,.23]){
        for(let i=0;i<8;i++)
          tramo(o.bloco(0,0,0,.155,1,.17,o.claro),[x,i/8,z], [x,(i+1)/8,z]);
      }
      for(let i=0;i<18;i++){
        tramo(o.bloco(0,0,0,.23,1,.79,o.base),[-1.34+2.68*i/18,1,0],[-1.34+2.68*(i+1)/18,1,0]);
      }
      const cabeca=new T.Group();o.grupo.add(cabeca);
      const pecas=[o.cilindro(0,-.16,0,.24,.27,o.escuro),o.cilindro(0,-.36,0,.12,.25,o.aco),
        o.cilindro(0,-.5,0,.27,.08,o.claro)];
      pecas.forEach(p=>cabeca.add(p));
      o.cilindro(0,.74,0,.34,.13,o.escuro);o.cilindro(0,.86,0,.24,.15,amostra);
      const hasteCentral=o.cilindro(0,1.35,0,.083,1,o.aco);
      o.cilindro(0,.975,0,.27,.08,o.claro);
      o.anel(0,1.02,0,.12,.018,o.bronze,"y");
      // Percurso em relevo no plano frontal. As setas seguem a reação pelos dois montantes.
      for(const lado of [-1,1]){
        for(const [a,b] of [[[0,0,.49],[lado*1.17,0,.49]],[[lado*1.17,0,.49],[lado*1.17,1,.49]],
                            [[lado*1.17,1,.49],[0,1,.49]]]){
          tramo(o.cilindro(0,0,0,.025,1,rota),a,b);
        }
      }
      const seta=o.mesh(new T.ConeGeometry(.105,.22,18),rota,0,1.43,.51);
      seta.rotation.z=Math.PI;
      const setas=[-1.17,1.17].map(x=>o.mesh(new T.ConeGeometry(.08,.18,16),rota,x,1.45,.49));
      let topo=2.43,desvio=0,centro=2.43;
      function pos(p) {
        const [x,u,z]=p, lateral=modo.value==="lateral";
        const forma=u*u*(3-2*u);
        return new T.Vector3(x+(lateral?desvio*forma:0),alta+(topo-alta)*u+
          (lateral?0:desvio*Math.max(0,1-(x/1.17)**2)*u),z);
      }
      function deformar() {
        const ond=Math.sin(Number(fase.value)*Math.PI/180);
        desvio=.18*ond; topo=1.40+1.7*(estado().vao||.6);
        segmentos.forEach(({obj,a,b})=>{
          const inicio=pos(a),fim=pos(b),delta=fim.clone().sub(inicio);
          obj.position.copy(inicio).lerp(fim,.5);obj.scale.y=delta.length()+.004;
          obj.quaternion.setFromUnitVectors(eY,delta.normalize());
        });
        cabeca.position.copy(pos([0,1,0]));centro=cabeca.position.y;
        const pe=new T.Vector3(0,1.01,0);
        const ombro=cabeca.position.clone().add(new T.Vector3(0,-.49,0));
        const eixo=ombro.clone().sub(pe);
        hasteCentral.position.copy(pe).lerp(ombro,.5);
        hasteCentral.scale.y=eixo.length();hasteCentral.quaternion.setFromUnitVectors(eY,eixo.normalize());
        seta.position.y=(centro+.72)/2;
        setas.forEach((s,i)=>s.position.copy(pos([i?1.17:-1.17,.46,.49])));
      }
      return {objeto:o.grupo,atualizar:deformar,
        animar(agora,reduzido){
          if(!rodando)return false;
          if(reduzido){rodando=false;tocar.textContent="Animar modo";tocar.setAttribute("aria-pressed","false");return false;}
          if(origem===null)origem=agora-Number(fase.value)*4000/360;
          fase.value=Math.round(((agora-origem)%4000)*360/4000);
          leitura.textContent=fase.value+"°";deformar();return true;
        },
        pontos:()=>({p1:o.ponto(0,centro-.34,.1,28,7),p2:o.ponto(-1.17,topo-.24,.46,-35,-17),
          p3:o.ponto(1.35,.53,.66,36,-6),p4:o.ponto(-1.24,.16,.62,-31,17),
          p5:o.ponto(.05,centro,.4,29,-32)})};
    }
  });
})();
