/* Modelos didáticos das aulas 07 a 10. Cada função produz as curvas, a leitura
   em unidades de engenharia e, quando necessário, o estado da maquete. */
(function () {
  "use strict";
  const pi = Math.PI;
  const f = (x, casas = 2) => (Math.abs(x)<.5*10**(-casas)?0:x).toLocaleString("pt-BR", {maximumFractionDigits: casas});
  const serie = (name, data) => ({name, data});
  const ponto = (x, y) => ({x, y});
  function curva(nome, a, b, n, calcular) {
    return serie(nome, Array.from({length:n + 1}, (_, i) => {
      const x = a + (b - a) * i / n;
      return ponto(x, calcular(x));
    }));
  }
  function decadas(a, b) {
    // O Apex local aceita log apenas em Y. X, a anotação e a dica compartilham log10.
    return {limitesX:{min:a, max:b, tickAmount:b - a}, formatarX:x=>f(10**x, 2)};
  }
  function nivel(y) {
    return {y,strokeDashArray:4,borderColor:getComputedStyle(document.documentElement).getPropertyValue("--text").trim()};
  }
  function rigidez(v) {
    const k = 1 / (1 / 100 + 1 / v.junta);
    return {x:"Força (N)", y:"Deflexão (µm)", series:[
      curva("Laço completo",0,400,12,F=>F/k),
      curva("Só a coluna",0,400,12,F=>F/100),
      curva("Só a junta",0,400,12,F=>F/v.junta)],
      texto:"Rigidez equivalente de "+f(k)+" N/µm. Sob 200 N, a coluna cede 2 µm e o laço cede "+f(200/k)+" µm."};
  }
  function modos(v) {
    const E=200e9, I=.04*.02**3/12, A=.04*.02, rho=7850, massa=12;
    const viga=L=>1.875104**2/(2*pi*L**2)*Math.sqrt(E*I/(rho*A));
    const portico=L=>Math.sqrt(24*E*I/(L**3*massa))/(2*pi);
    const L=v.vao/100;
    return {x:"Vão livre (cm)",y:"Frequência (Hz)",series:[
      curva("Viga em balanço",30,90,60,x=>viga(x/100)),
      curva("Pórtico lateral",30,90,60,x=>portico(x/100))],
      ponto:ponto(v.vao,portico(L)),estado:{vao:L},
      texto:"A "+f(v.vao)+" cm, viga "+f(viga(L),1)+" Hz e pórtico "+f(portico(L),1)+" Hz. O ponto marca o modo lateral do pórtico."};
  }
  function transmissao(v) {
    const T=(r,z)=>Math.hypot(1,2*z*r)/Math.hypot(1-r*r,2*z*r);
    const z=v.amort/100;
    return {...decadas(-1,1),x:"Razão f/fₙ",y:"Transmissibilidade",
      guiasY:[nivel(1)],limitesY:{max:y=>Math.ceil(y*1.05),forceNiceScale:false},series:[
      curva("Ajuste escolhido",-1,1,120,x=>T(10**x,z)),
      curva("Referência, ζ = 0,15",-1,1,120,x=>T(10**x,.15))],
      ponto:ponto(Math.log10(v.razao),T(v.razao,z)),
      texto:"Para f/fₙ = "+f(v.razao)+" e ζ = "+f(z)+", T = "+f(T(v.razao,z),3)+". O movimento na base "+(T(v.razao,z)>1.0001?"excede o do piso.":"é menor ou igual ao do piso.")};
  }
  function motor(v) {
    const aceleracao=2*pi*1500/60/v.rampa, pedido=v.carga+.08*aceleracao;
    const disponivel=n=>n<=1000?12:12000/n;
    return {x:"Rotação do motor (rpm)",y:"Torque (N·m)",series:[
      curva("Disponível",0,2000,80,disponivel),curva("Exigido na rampa",0,1500,50,()=>pedido)],
      ponto:ponto(1500,pedido),
      texto:"Rampa até 1.500 rpm. Exigido "+f(pedido)+" N·m, disponível 8 N·m no final. Potência requerida nesse instante "+f(pedido*2*pi*1500/60000)+" kW. "+
        (pedido<=8?"O envelope cobre a rampa.":"A demanda ultrapassa a curva disponível.")};
  }
  function ciclo(v) {
    const t1=2, t2=6, periodo=t1+t2+v.repouso;
    const eficaz=Math.sqrt((v.pico**2*t1+4**2*t2)/periodo);
    return {x:"Tempo (s)",y:"Torque (N·m)",series:[
      serie("Ciclo",[[0,v.pico],[2,v.pico],[2,4],[8,4],[8,0],[periodo,0]].map(([x,y])=>ponto(x,y))),
      curva("Torque eficaz",0,periodo,10,()=>eficaz)],
      texto:"Período "+f(periodo)+" s, torque eficaz "+f(eficaz)+" N·m e pico "+f(v.pico)+" N·m. No repouso o torque considerado é zero."};
  }
  function degrau(v) {
    // F' = (u − F)/τ. Derivada na medição com filtro de 20 ms, integração
    // condicional e limite de comando. A maquete consulta a mesma amostra.
    const dt=.001, tau=.24, alvo=10, final=3, banda=.02*alvo, limite=18;
    let F=0, anterior=0, derivada=0, integral=0, maximo=0, fora=0, amostra=0;
    const dados=[];
    for(let i=0;i<=Math.round(final/dt);i++){
      const t=i*dt, erro=alvo-F;
      if(i%10===0) dados.push(ponto(t,F));
      if(i===Math.round(v.instante/dt)) amostra=F;
      maximo=Math.max(maximo,F);
      if(Math.abs(erro)>banda) fora=t;
      derivada+=(dt/(.02+dt))*((F-anterior)/dt-derivada);
      const livre=v.kp*erro+integral-v.kd*derivada;
      const u=Math.max(0,Math.min(limite,livre));
      if((livre===u)||(livre>limite && erro<0)||(livre<0 && erro>0)) integral+=v.ki*erro*dt;
      anterior=F;
      if(i<final/dt) F+=dt*(u-F)/tau;
    }
    return {x:"Tempo (s)",y:"Força (N)",limitesY:{max:y=>2*Math.ceil(y/2),forceNiceScale:false},
      series:[serie("Resposta",dados),curva("Referência",0,final,20,()=>alvo)],
      ponto:ponto(v.instante,amostra),estado:{forca:amostra,instante:v.instante},
      texto:"Em "+f(v.instante)+" s, força "+f(amostra,2)+" N. Pico "+f(maximo)+" N, erro final "+f(alvo-F,3)+" N. "+
        (fora>=final?"Ainda fora da faixa de 2% no fim da janela.":"Na faixa de 2% até o fim da janela desde "+f(fora+dt,3)+" s.")};
  }
  function ponte(v) {
    const bracos=[1,2,4][v.tipo], deriva=v.tipo===0?2*v.temp:0;
    const saida=eps=>v.fator*(bracos*eps+deriva)/4000; // µε → mV/V
    return {x:"Deformação (µε)",y:"Saída (mV/V)",yLivre:true,series:[
      curva("Ponte na temperatura escolhida",-600,600,48,saida),
      curva("Quarto sem deriva",-600,600,48,e=>v.fator*e/4000)],
      ponto:ponto(v.def,saida(v.def)),estado:{deformacao:v.def,bracos,saida:saida(v.def)},
      texto:"Com "+(bracos===1?"um braço ativo":bracos+" braços ativos")+", saída "+f(saida(v.def),3)+" mV/V e "+f(5*saida(v.def),3)+" mV a 5 V. Desvio térmico no zero "+f(saida(0),3)+" mV/V."};
  }
  function sensores(v) {
    const candidatos=[{nome:"A",faixa:50,passo:.02,fc:50},{nome:"B",faixa:200,passo:.1,fc:500},{nome:"C",faixa:500,passo:.5,fc:1500}];
    const ganho=(f,fc)=>100/Math.hypot(1,f/fc);
    const laudos=candidatos.map(s=>{
      const faltas=[];
      if(s.faixa<v.forca) faltas.push("faixa");
      if(s.passo>v.passo) faltas.push("resolução");
      if(ganho(v.freq,s.fc)<90) faltas.push("banda");
      return s.nome+(faltas.length?" falha em "+faltas.join(" e "):" atende aos três critérios");
    });
    return {...decadas(0,3),x:"Frequência (Hz)",y:"Amplitude retida (%)",
      guiasY:[nivel(90)],limitesY:{min:0,max:100,tickAmount:4,forceNiceScale:false},series:candidatos.map(s=>
      curva("Sensor "+s.nome,0,3,72,z=>ganho(10**z,s.fc))),texto:laudos.join(" · ")+". Exigência dinâmica de 90% a "+f(v.freq)+" Hz."};
  }
  function piezo(v) {
    const patamar=t=>v.forca*Math.exp(-(t-1)/v.tau);
    const retirada=t=>patamar(t)-v.forca*Math.exp(-(t-5)/v.tau);
    const resposta=[ponto(0,0),ponto(1,0),...curva("",1,5,100,patamar).data,...curva("",5,8,80,retirada).data];
    const aplicada=[[0,0],[1,0],[1,v.forca],[5,v.forca],[5,0],[8,0]].map(([t,F])=>ponto(t,F));
    return {x:"Tempo (s)",y:"Força indicada (N)",yLivre:true,series:[
      serie("Piezo com fuga",resposta),serie("Carga aplicada",aplicada)],
      texto:"Logo antes da retirada, a indicação é "+f(v.forca*Math.exp(-4/v.tau))+" N para "+f(v.forca)+" N aplicados. O salto negativo após a retirada decorre da descarga anterior."};
  }
  function aliasing(v) {
    const aparente=Math.abs(v.tom-v.taxa*Math.round(v.tom/v.taxa));
    const nosZeros=Number.isInteger(2*v.tom/v.taxa);
    const haste=(nome,hz,amplitude)=>serie(nome,[ponto(0,0),ponto(hz,0),ponto(hz,amplitude),ponto(hz,0),ponto(1200,0)]);
    return {x:"Frequência (Hz)",y:"Amplitude relativa",limitesX:{min:0,max:1200,tickAmount:4},
      limitesY:{min:0,max:1.25,tickAmount:5,forceNiceScale:false},
      series:[haste("Entrada",v.tom,1),haste("Amostras",aparente,nosZeros?0:1)],
      guiasX:[{x:v.taxa/2,strokeDashArray:4,borderColor:getComputedStyle(document.documentElement).getPropertyValue("--text").trim()}],
      estado:{taxa:v.taxa,tom:v.tom,aparente},
      texto:"Entrada "+f(v.tom)+" Hz, Nyquist "+f(v.taxa/2)+" Hz (linha pontilhada), aparente "+f(aparente)+" Hz. "+
        (nosZeros?"Na fase inicial zero, todas as amostras são nulas e a linha medida desaparece.":
          v.tom===aparente?"As duas linhas espectrais coincidem.":"O tom dobra para dentro da primeira banda.")};
  }
  function conversor(v) {
    const sinal=.5/Math.SQRT2, passo=b=>v.faixa/2**b, ruido=b=>Math.hypot(v.ruido/1000,passo(b)/Math.sqrt(12));
    const db=x=>20*Math.log10(sinal/x);
    return {x:"Resolução nominal (bits)",y:"Relação sinal-ruído (dB)",
      limitesY:{min:0,max:120,tickAmount:4,forceNiceScale:false},series:[
      curva("Só quantização",8,20,12,b=>db(passo(b)/Math.sqrt(12))),
      curva("Com ruído analógico",8,20,12,b=>db(ruido(b)))],
      ponto:ponto(v.bits,db(ruido(v.bits))),
      texto:"Passo "+f(1000*passo(v.bits),3)+" mV, ruído eficaz total "+f(1000*ruido(v.bits),3)+" mV e relação sinal-ruído "+f(db(ruido(v.bits)),1)+" dB."};
  }
  function filtro(v) {
    const ganho=x=>-10*Math.log10(1+(x/v.corte)**2), fase=-Math.atan(v.freq/v.corte);
    return {...decadas(0,4),x:"Frequência (Hz)",y:"Ganho (dB)",yLivre:true,series:[
      curva("Passa-baixas",0,4,100,z=>ganho(10**z)),curva("Nível de corte",0,4,20,()=>-10*Math.log10(2))],
      ponto:ponto(Math.log10(v.freq),ganho(v.freq)),texto:"A "+f(v.freq)+" Hz, ganho "+f(ganho(v.freq))+" dB, fase "+f(fase*180/pi,1)+"° e atraso de fase equivalente "+f(-1000*fase/(2*pi*v.freq),3)+" ms."};
  }
  window.PBBancadas={rigidez,modos,transmissao,motor,ciclo,degrau,ponte,sensores,piezo,aliasing,conversor,filtro};
})();
