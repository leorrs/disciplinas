/* Carga axial aplicada por massas conhecidas. A pilha muda com a força do orçamento. */
PBMaquete.montar({
  controle:"forca",coresSRGB:true,alvo:[0,.6,0],distancia:6.7,vista:[.28,.43],
  criar(T,o,estado){
    const latao=o.mat(0xc69b52,.65,.28), estojo=o.mat(0x77503c,.14,.71);
    o.placa(0,0,4.72,2.0);
    o.bloco(-1.62,.17,.1,.89,.30,.74,estojo);
    o.bloco(-1.62,.49,-.23,.89,.54,.08,estojo);
    o.bloco(-1.62,.49,-.18,.79,.43,.027,o.escuro);
    for(const [x,r,h] of [[-1.88,.10,.17],[-1.64,.12,.22],[-1.35,.14,.28]]){
      o.cilindro(x,.32+h/2,.10,r,h,latao);
      o.cilindro(x,.32+h+.035,.10,r*.37,.07,latao);
      o.anel(x,.32+h*.35,.10,r,.009,o.bronze,"y");
    }
    o.etiqueta(-1.61,.20,.477,.71,.14,["REFERÊNCIA"]);
    const eixo=-.39;
    o.bloco(eixo,.10,.05,1.15,.17,.85,o.claro);
    for(const x of [-.84,.06])for(const z of [-.22,.31])o.parafuso(x,.195,z,.048);
    o.cilindro(eixo,.33,.05,.27,.28,o.aco);
    o.anel(eixo,.33,.05,.269,.022,o.oleo,"y");
    o.cilindro(eixo,.56,.05,.087,.26,o.claro);
    o.cilindro(eixo,.715,.05,.49,.068,o.aco);
    const discos=[];
    for(let i=0;i<10;i++){
      const y=.784+i*.084;
      const massa=o.cilindro(eixo,y,.05,.36,.075,latao);
      const borda=o.anel(eixo,y+.022,.05,.356,.009,o.bronze,"y");
      discos.push([massa,borda]);
    }
    o.tubo([[-.15,.32,.10],[.17,.24,.43],[.34,.12,.61],[.70,.12,.61],[.81,.37,.15]],.03,o.escuro);
    o.bloco(.89,.38,.04,.73,.55,.48,o.base);
    o.etiqueta(.89,.46,.285,.58,.21,["FORÇA  /  N"],"#1c3939","#a8e5cb");
    for(const dx of [-.20,-.09,.02,.13])o.cilindro(.89+dx,.24,.292,.029,.023,o.claro,"z");
    o.bloco(1.77,.57,-.34,.78,1.04,.09,o.base);
    o.etiqueta(1.77,.60,-.288,.68,.85,["CADEIA","Padrão","Massa","Canal","Registro"],"#e1e9e6","#273e49");
    o.bloco(1.77,.10,-.34,.82,.12,.44,o.escuro);
    return {objeto:o.grupo,atualizar(){const n=estado().massa||4;discos.forEach((par,i)=>par.forEach(p=>p.visible=i<n));},
      pontos:()=>({p1:o.ponto(-1.62,.54,.16,-27,-21),p2:o.ponto(eixo,.78+.084*((estado().massa||4)-1),.24,-22,-29),
        p3:o.ponto(eixo,.35,.30,-12,29),p4:o.ponto(.89,.50,.29,15,-23),p5:o.ponto(1.78,.94,-.28,27,-19)})};
  }
});
