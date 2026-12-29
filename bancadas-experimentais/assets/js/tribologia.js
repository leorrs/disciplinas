/* Relações usadas nos simuladores das aulas 04 a 06. Cada curva traz a sua unidade. */
(function () {
  "use strict";
  const f = (v, casas=2) => (Math.abs(v)<.5*10**(-casas)?0:v).toLocaleString("pt-BR", {maximumFractionDigits:casas});
  const amostrar = (inicio, fim, passos, calc) => Array.from({length:passos+1}, (_,i) => {
    const x=inicio+(fim-inicio)*i/passos;
    return {x, y:calc(x)};
  });
  const linha = (name,data) => ({name,data});
  function hertz(v) {
    const E=210e9/(2*(1-.3*.3)), R=v.raio/1000, a=Math.cbrt(3*v.carga*R/(4*E));
    const p=3*v.carga/(2*Math.PI*a*a)/1e9;
    return {x:"Posição radial (µm)",y:"Pressão (GPa)", series:[
      linha("Perfil de Hertz",amostrar(-a*1e6,a*1e6,64,r=>p*Math.sqrt(Math.max(0,1-(r/(a*1e6))**2))))],
      texto:"Raio "+f(a*1e6,1)+" µm · pico "+f(p,3)+" GPa · aproximação "+f(a*a/R*1e6,2)+" µm.",
      estado:{escala:a/68.75e-6, pressao:p}};
  }
  function archard(v) {
    const volume=(s,K)=>K*v.forca*s/v.dureza; // Pa → GPa e m³ → mm³ têm o mesmo fator.
    return {x:"Distância (m)",y:"Volume (mm³)",series:[1e-4,2e-4].map((k,i)=>
      linha(i?"K = 2 × 10⁻⁴":"K = 1 × 10⁻⁴",amostrar(0,1000,20,s=>volume(s,k)))),
      texto:"Após 500 m, o primeiro par perde "+f(volume(500,1e-4),3)+" mm³ e o segundo "+f(volume(500,2e-4),3)+" mm³."};
  }
  function atrito(v) {
    // Integração semi-implícita. A força de atrito estático equilibra a mola até o limiar.
    const dt=.0002, massa=.2, k=v.rigidez, u=v.arraste/1000, fs=4, fk=2.5, c=.5;
    let pos=0, vel=0, preso=true; const dados=[];
    for(let i=0;i<=7500;i++){
      const t=i*dt, mola=k*(u*t-pos);
      if(i%25===0) dados.push({x:t,y:mola});
      if(preso && Math.abs(mola)>fs) preso=false;
      if(preso) continue;
      const sentido=Math.sign(vel)||Math.sign(mola);
      const proxima=vel+dt*(mola-c*vel-fk*sentido)/massa;
      if(vel*proxima<=0 && vel!==0 && Math.abs(mola)<=fs){ preso=true; vel=0; }
      else {vel=proxima; pos+=vel*dt;}
    }
    return {x:"Tempo (s)",y:"Força na mola (N)",series:[linha("Força transmitida",dados),
      linha("Limite estático",dados.map(p=>({x:p.x,y:fs})))],
      texto:"Na aderência, a força cresce "+f(k*u,1)+" N/s. O primeiro salto começa perto de "+f(fs/(k*u),3)+" s."};
  }
  function stribeck(v) {
    const H=v.oleo/1000*(v.rpm/60)/1e6;
    // Curva ilustrativa. O eixo recebe log10 explicitamente pois a biblioteca só implementa log em Y.
    const mu=h=>.006+.11/(1+(h/1.25e-7)**1.35)+.0032*(h/4e-7)**.63;
    const ponto=Math.log10(H);
    return {x:"Hersey, He (adimensional)",y:"Atrito, μ",logX:true,marcador:true,series:[
      linha("Curva ilustrativa",amostrar(-8,-5,72,z=>mu(10**z))),linha("Operação",[{x:ponto,y:mu(H)}])],
      texto:"He = "+H.toExponential(2).replace(".",",")+" · μ ilustrativo = "+f(mu(H),3)+". A posição do eixo ilustra a tendência de formação de filme.",
      estado:{excentricidade:.84-.45*Math.max(0,Math.min(1,(ponto+8)/3))}};
  }
  function filme(v) {
    const E=230e9,R=.010,G=20e-9*E,W=50/(E*R*R);
    const h=u=>1e6*R*3.63*((v.vis/1000*u)/(E*R))**.68*G**.49*W**(-.073)*(1-Math.exp(-.68));
    const sigma=Math.SQRT2*v.rug,lambda=h(v.vel)/sigma;
    return {x:"Arraste (m/s)",y:"Espessura (µm)",marcador:true,series:[
      linha("Filme mínimo",amostrar(.2,3,40,h)),linha("Rugosidade composta",amostrar(.2,3,40,()=>sigma)),linha("Operação",[{x:v.vel,y:h(v.vel)}])],
      texto:"h mínimo = "+f(h(v.vel),3)+" µm · σ = "+f(sigma,3)+" µm · λ = "+f(lambda,2)+". "+
      (lambda<1?"Contato frequente de asperezas.":lambda<=3?"Faixa indicativa de regime misto.":"Separação por filme provável.")};
  }
  function vida(v) {
    const horas=(P,p)=>1e6*(24/P)**p/(60*v.rot);
    return {x:"Carga equivalente (kN)",y:"Vida (mil h)",marcador:true,series:[
      linha("Esferas",amostrar(2,8,40,x=>horas(x,3)/1000)),linha("Rolos",amostrar(2,8,40,x=>horas(x,10/3)/1000)),
      linha("Esfera escolhida",[{x:v.carga,y:horas(v.carga,3)/1000}])],
      texto:"A "+f(v.carga)+" kN e "+f(v.rot)+" rpm, L₁₀h = "+f(horas(v.carga,3),0)+" h para esferas e "+f(horas(v.carga,10/3),0)+" h para rolos de mesmo C."};
  }
  function distancia(v) {
    const s=(r,t)=>2*Math.PI*r/1000*v.rot*t;
    return {x:"Duração (min)",y:"Percurso (m)",series:[
      linha("Pista escolhida",amostrar(0,15,15,t=>s(v.pista,t))),linha("Referência 20 mm",amostrar(0,15,15,t=>s(20,t)))],
      texto:"Em 10 min a pista escolhida percorre "+f(s(v.pista,10),1)+" m a "+f(s(v.pista,1)/60,3)+" m/s."};
  }
  function potencia(v) {
    const aberto=T=>T*2*Math.PI*v.rot/60000, fechado=T=>aberto(T)*(1-(v.ef/100)**2);
    return {x:"Torque no ensaio (N·m)",y:"Potência (kW)",series:[
      linha("Circuito aberto",amostrar(0,160,20,aberto)),linha("Reposição no fechado",amostrar(0,160,20,fechado))],
      texto:"No ponto escolhido circulam "+f(aberto(v.torque),2)+" kW. No circuito fechado o motor repõe "+f(fechado(v.torque),3)+" kW."};
  }
  function seletor(v) {
    let resp="Combinação fora das configurações listadas. Descreva a adaptação, o movimento e a resposta pretendida.";
    if(v.geometria===0 && v.movimento===0 && v.meio<2) resp="Pino ou esfera sobre disco (G99). Estude, por exemplo, 5 a 20 N e 0,1 a 0,5 m/s. Meça força tangencial e volume. Declare o meio.";
    if(v.geometria===0 && v.movimento===1 && v.meio<2) resp="Esfera alternada (G133). Exemplo de projeto, 5 a 20 N, curso de 5 mm e 1 a 5 Hz. Registre as inversões e o volume da trilha.";
    if(v.geometria===1 && v.movimento===2 && v.meio===1) resp="Engrenagens lubrificadas (FZG, ISO 14635). Para dimensionar o acionamento, explore 20 a 160 N·m no simulador. O procedimento escolhido determina os estágios e a inspeção.";
    if(v.geometria===2 && v.movimento===3 && v.meio===2) resp="Roda com areia (G65). Compare perda de volume sob alimentação de abrasivo. Força, roda e percurso dependem do procedimento escolhido.";
    return {x:"Tempo no ciclo (s)",y:"Velocidade (mm/s)",series:[
      linha("Circular uniforme",amostrar(0,1,64,()=>10)),linha("Alternativo",amostrar(0,1,64,t=>5*Math.PI*Math.cos(2*Math.PI*t)))],
      texto:resp+" Curvas de referência: 10 mm percorridos em 1 s, curso alternativo de 5 mm."};
  }
  const modelos={hertz,archard,atrito,stribeck,filme,vida,distancia,potencia,seletor}, estados={};
  function ligar(id,construir,calcular=modelos[id]) {
    const raiz=document.getElementById("sim-"+id), campos=Array.from(raiz.querySelectorAll("input, select"));
    function ler() {
      const v={};
      campos.forEach(c=>{
        v[c.name]=c.tagName==="SELECT"?c.selectedIndex:Number(c.value);
        const saida=raiz.querySelector('output[for="'+c.id+'"]');
        if(saida) saida.textContent=f(v[c.name]);
      });
      const r=calcular(v);
      // Uma série de um único ponto em gráficos de linhas ganha um segmento até o
      // eixo no Apex local. Uma anotação é o ponto físico, inclusive após ajustes.
      if(r.marcador) r.ponto=r.series.pop().data[0];
      raiz.querySelector(".tb-resultado").textContent=r.texto;
      estados[id]=r.estado||{};
      raiz.dispatchEvent(new CustomEvent("tribologia:ajuste",{bubbles:true,detail:id}));
      return r;
    }
    const r=ler(), estilo=getComputedStyle(document.documentElement),cor=estilo.getPropertyValue("--text").trim();
    const claro=document.documentElement.dataset.gpTema==="contraste-claro";
    function anotacoes(estado) {
      return {
        xaxis:estado.guiasX || [],
        yaxis:estado.guiasY || [],
        points:estado.ponto?[{x:estado.ponto.x,y:estado.ponto.y,marker:{size:6,fillColor:estilo.getPropertyValue("--tb-ponto").trim(),strokeColor:cor,strokeWidth:2}}]:[]
      };
    }
    const eixo=(title)=>({text:title,style:{fontSize:"12px",fontWeight:600,color:cor}});
    const fmt=x=>f(x,Math.abs(x)<.1?3:Math.abs(x)<10?2:1);
    const fx=r.formatarX || (x=>r.logX?(10**x).toExponential(0).replace("e-","e−"):fmt(x));
    const op={chart:{type:"line",height:290,background:"transparent",foreColor:cor,toolbar:{show:false},animations:{enabled:false},zoom:{enabled:false}},
      colors:claro?["#125886","#8c4312","#582e74"]:["#85cafc","#ffbb78","#e5adff"],
      series:r.series,stroke:{width:[3.2,2.4,2],curve:"straight",dashArray:[0,5,0]},dataLabels:{enabled:false},
      markers:{size:0},annotations:anotacoes(r),
      grid:{borderColor:estilo.getPropertyValue("--border").trim(),strokeDashArray:3,padding:{right:12}},
      xaxis:{type:"numeric",tickAmount:r.logX?3:4,title:eixo(r.x),labels:{rotate:0,formatter:fx,style:{colors:cor,fontSize:"12px"}}},
      yaxis:{tickAmount:4,forceNiceScale:true,title:eixo(r.y),labels:{formatter:fmt,style:{colors:cor,fontSize:"12px"}}},
      tooltip:{theme:claro?"light":"dark",x:{formatter:fx},y:{formatter:fmt}},legend:{show:true,showForSingleSeries:true,position:"bottom",fontSize:"13px",labels:{colors:cor}}};
    if(id!=="seletor" && !r.yLivre) op.yaxis.min=0;
    if(r.limitesX) Object.assign(op.xaxis,r.limitesX);
    if(r.limitesY) Object.assign(op.yaxis,r.limitesY);
    if(id==="atrito") op.yaxis.max=5;
    if(id==="stribeck"){op.xaxis.min=-8;op.xaxis.max=-5;op.yaxis.max=.12;}
    const g=construir(document.getElementById("chart-"+id),op); g.render();
    function atualizar(){
      const novo=ler();
      if(novo.ponto || novo.guiasX) g.updateOptions({series:novo.series,annotations:anotacoes(novo)},false,false);
      else g.updateSeries(novo.series,false);
    }
    campos.forEach(c=>c.addEventListener(c.tagName==="SELECT"?"change":"input",atualizar));
  }
  window.PBTribologia={ligar,estados};
})();
