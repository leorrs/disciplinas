/* Dados hipotéticos dos laboratórios. As séries e as tabelas usam os mesmos cálculos. */
(function (w,d) {
  "use strict";
  const el=id=>d.getElementById(id);
  const fmt=(n,dig=1)=>n.toLocaleString("pt-BR",{maximumFractionDigits:dig});
  const elos=["Venda final","Varejo","Distribuidor","Fabricante","Fornecedor"];
  const etapas=["Materiais","Oficina","Transporte","Uso","Destino"];
  function ler(figura,id) {
    const texto=figura.querySelector("[data-leitura]");
    const b=Array.from(figura.querySelectorAll("[data-marca]")).find(p=>p.dataset.marca===id);
    texto.textContent=b?b.textContent.trim()+" · "+b.dataset.nota:texto.dataset.inicial;
  }
  function opcoes(tipo,series,categorias,unidade) {
    const escuro=d.documentElement.dataset.gpDark!=="0";
    return {
      chart:{type:tipo,height:300,toolbar:{show:false},animations:{enabled:false},parentHeightOffset:0},
      colors:escuro?["#f0ba75","#79b8ef","#69d0b1","#ed92a7","#bab0ff"]:["#764009","#14518b","#06664b","#98344b","#5c4394"],
      series, dataLabels:{enabled:false}, fill:{opacity:1,type:"solid"},
      stroke:tipo==="line"?{curve:"straight",width:2.6,dashArray:[0,4,2,7,0]}:{width:0},
      plotOptions:{bar:{columnWidth:"66%",borderRadius:2}},
      xaxis:{categories:categorias,tickAmount:categorias.length>10?6:undefined,
        labels:{trim:false,hideOverlappingLabels:true,style:{fontSize:"11px"}}},
      yaxis:{min:0,forceNiceScale:true,title:{text:unidade},labels:{formatter:v=>fmt(v)}},
      grid:{strokeDashArray:3},legend:{position:"bottom",fontSize:"12px"},
      tooltip:{shared:true,intersect:false,y:{formatter:v=>v==null?"Indefinida":fmt(v,2)}},
      responsive:[{breakpoint:540,options:{chart:{height:265},legend:{fontSize:"10px"},
        yaxis:{title:{text:""},labels:{formatter:v=>fmt(v)}}}}]
    };
  }
  function linhas(id,dados) {
    const corpo=el(id);corpo.replaceChildren();
    dados.forEach(linha=>{
      const tr=d.createElement("tr");
      linha.forEach((v,i)=>{const td=d.createElement(i?"td":"th");if(!i)td.scope="row";td.textContent=v;tr.appendChild(td);});
      corpo.appendChild(tr);
    });
  }
  function variancia(valores) {
    const media=valores.reduce((a,b)=>a+b,0)/valores.length;
    return valores.reduce((s,x)=>s+(x-media)**2,0)/valores.length;
  }
  function chicote(prazo,politica,ruido) {
    // Revisão semanal até o nível-alvo. Posição inclui trânsito e desconta faltas.
    // Entrega após L semanas, sem limite de capacidade. Receber só transfere
    // trânsito para saldo líquido e, portanto, não altera a posição total.
    const estados=elos.slice(1).map(()=>({anterior:100,posicao:100*(prazo+1)}));
    const series=elos.map(name=>({name,data:[]}));
    let semente=8719, previsaoComum=100;
    for(let t=0;t<80;t++){
      semente=(Math.imul(1664525,semente)+1013904223)>>>0;
      const venda=Math.round(100+ruido*(2*semente/4294967296-1));
      previsaoComum+=.2*(venda-previsaoComum);
      let necessidade=venda;
      if(t>=48)series[0].data.push(venda);
      estados.forEach((estado,i)=>{
        const previsao=politica==="comum"?previsaoComum:estado.anterior+.25*(necessidade-estado.anterior);
        estado.posicao-=necessidade;
        const encomendar=Math.max(0,(prazo+1)*previsao-estado.posicao);
        // Lotes consolidados a cada duas revisões. Mantém a demanda acumulada.
        const pedido=politica==="lotes" && (t+i)%2===0?0:Math.round(encomendar);
        estado.posicao+=pedido;estado.anterior=previsao;necessidade=pedido;
        if(t>=48)series[i+1].data.push(pedido);
      });
    }
    const variancias=series.map(s=>variancia(s.data));
    const razoes=variancias.map(v=>variancias[0]>0?v/variancias[0]:null);
    return {series,variancias,razoes};
  }
  function dadosChicote(){
    return chicote(+el("prazo").value,el("politica").value,+el("ruido").value);
  }
  function ligarChicote(ondas,barras) {
    function atualizar(graficos) {
      const r=dadosChicote();
      el("val-prazo").textContent=el("prazo").value+" sem.";
      el("val-ruido").textContent="±"+el("ruido").value+" un.";
      if(graficos){ondas.updateSeries(r.series,false);barras.updateSeries([{name:"Variância relativa",data:r.razoes.slice(1)}],false);}
      linhas("tabela-chicote",elos.map((e,i)=>[e,fmt(r.variancias[i],2),r.razoes[i]===null?"Indefinida":fmt(r.razoes[i],2)+"×"]));
      el("leitura-chicote").textContent=r.razoes[0]===null?"Vendas constantes. Com variância de referência zero, a razão é indefinida.":
        "Para cada unidade de variância nas vendas finais, os pedidos do fornecedor apresentam "+fmt(r.razoes[4],2)+" unidades de variância.";
    }
    ["prazo","ruido","politica"].forEach(id=>el(id).addEventListener("input",()=>atualizar(true)));
    atualizar(false);
  }
  function carbono(taxa,fator) {
    const nova=[18,8*fator,2,12*fator,1], recuperada=[4,14*fator,4,12*fator,.8];
    const circular=nova.map((x,i)=>x*(1-taxa)+recuperada[i]*taxa);
    const total=a=>a.reduce((s,v)=>s+v,0);
    return {nova,circular,linear:total(nova),mista:total(circular)};
  }
  function dadosCarbono(){return carbono(+el("taxa").value/100,+el("matriz").value);}
  function barrasCarbono(r){return [{name:"Linear",data:r.nova},{name:"Circular",data:r.circular}];}
  function sensibilidade(taxa){
    const fatores=[.1,.4,.8];
    return [{name:"Linear",data:fatores.map(f=>carbono(taxa,f).linear)},
      {name:"Circular",data:fatores.map(f=>carbono(taxa,f).mista)}];
  }
  function ligarCarbono(barras,sens) {
    function atualizar(graficos){
      const r=dadosCarbono(),taxa=+el("taxa").value/100;
      el("val-taxa").textContent=el("taxa").value+"%";
      if(graficos){barras.updateSeries(barrasCarbono(r),false);sens.updateSeries(sensibilidade(taxa),false);}
      linhas("tabela-pegada",etapas.map((e,i)=>[e,fmt(r.nova[i],2),fmt(r.circular[i],2)]));
      el("leitura-pegada").textContent="Por 10.000 partidas: "+fmt(r.linear,2)+" kg CO₂e no linear e "+
        fmt(r.mista,2)+" kg CO₂e no circular. Diferença: "+fmt(r.linear-r.mista,2)+" kg CO₂e.";
    }
    ["taxa","matriz"].forEach(id=>el(id).addEventListener("input",()=>atualizar(true)));atualizar(false);
  }
  w.GPFiguras={ler,opcoes,elos,etapas,dadosChicote,ligarChicote,dadosCarbono,barrasCarbono,sensibilidade,ligarCarbono};
})(window,document);
