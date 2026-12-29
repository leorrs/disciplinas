/* Modelos didáticos das aulas 11 a 14. As grandezas e hipóteses aparecem junto aos controles. */
(function () {
  "use strict";
  const f = (v, casas = 2) => v.toLocaleString("pt-BR", {maximumFractionDigits: casas});
  const ponto = (x, y) => ({x, y});
  const serie = (name, data) => ({name, data});
  function curva(nome, inicio, fim, passos, valor) {
    return serie(nome, Array.from({length: passos + 1}, (_, i) => {
      const x = inicio + (fim - inicio) * i / passos;
      return ponto(x, valor(x));
    }));
  }
  const guia = y => ({y, strokeDashArray: 4, borderColor: getComputedStyle(document.documentElement).getPropertyValue("--text").trim()});
  const marco = x => ({x, strokeDashArray: 4, borderColor: getComputedStyle(document.documentElement).getPropertyValue("--text").trim()});
  const inteiros = x => Math.abs(x - Math.round(x)) < .001 ? String(Math.round(x)) : "";

  function forca(v) {
    const peso = 9.8 * v.massa;
    const expandida = x => 2 * Math.hypot(.015, .001 * x);
    return {x:"Força de referência (N)", y:"Incerteza (N)", series:[
      curva("Expandida, k = 2", 0, 98, 60, expandida),
      curva("Parcela padrão de escala", 0, 98, 20, x => .001 * x),
      curva("Parcela padrão de zero", 0, 98, 10, () => .015)],
      ponto:ponto(peso, expandida(peso)), estado:{massa:v.massa, peso},
      texto:"Massa "+f(v.massa)+" kg, força "+f(peso)+" N. U = "+f(expandida(peso),4)+" N com k = 2."};
  }

  function pareto(v) {
    const atrito = v.saida === 0;
    for (const [nome,ativo] of [["tang",atrito],["perda",!atrito]]) {
      const campo = document.getElementById("pareto-"+nome);
      campo.disabled = !ativo;
      campo.closest(".field").hidden = !ativo;
    }
    const termos = atrito ? [["Ft",v.tang/10], ["Fn",.25/50]] :
      [["Perda de massa",.2/v.perda], ["Densidade",.05/8], ["Fn",.25/50], ["Percurso",1/100]];
    const resultado = atrito ? 10/50 : v.perda/(8*50*100);
    const soma = termos.reduce((total, t) => total + t[1]**2, 0);
    termos.sort((a,b) => b[1]-a[1]);
    const parcelas = termos.map((t,i) => ponto(i+1, 100*t[1]**2/soma));
    let acumulado = 0;
    const total = parcelas.map(p => ponto(p.x, acumulado += p.y));
    const leitura = termos.map((t,i) => (i+1)+". "+t[0]+" "+f(parcelas[i].y,1)+"%").join(" · ");
    const dados = atrito ? "Ft = 10 N e Fn = 50 N, u(Fn) = 0,25 N." :
      "ρ = 8 ± 0,05 mg/mm³, u(Δm) = 0,2 mg, Fn = 50 ± 0,25 N e s = 100 ± 1 m (incertezas padrão).";
    return {x:"Ordem de contribuição",y:"Variância relativa (%)", formatarX:inteiros,
      limitesY:{min:0,max:100,forceNiceScale:false},
      series:[{name:"Contribuição",type:"column",data:parcelas},{name:"Acumulado",type:"line",data:total}],
      texto:dados+" "+(atrito?"μ = ":"Taxa = ")+f(resultado,7)+(atrito?"":" mm³/(N·m)")+
        ". U = "+f(2*resultado*Math.sqrt(soma),7)+(atrito?"":" mm³/(N·m)")+" com k = 2. "+leitura+"."};
  }

  function replicas(v) {
    const aleatoria = n => .4/Math.sqrt(n), combinada = n => Math.hypot(aleatoria(n),.05);
    // O motor só implementa log nativamente no eixo Y. Dados e ponto usam log10(n).
    return {x:"Número de corridas (escala log)",y:"Incerteza padrão (N)",
      limitesX:{min:0,max:2,tickAmount:2},formatarX:x=>f(10**x,1),series:[
        curva("Combinada",0,2,100,x=>combinada(10**x)),curva("Parcela da média",0,2,100,x=>aleatoria(10**x)),
        curva("Referência comum",0,2,10,()=>.05)],ponto:ponto(Math.log10(v.quant),combinada(v.quant)),
      texto:"Com "+v.quant+" corridas, uA = "+f(aleatoria(v.quant),3)+" N, uc = "+f(combinada(v.quant),3)+" N. Piso de 0,05 N para a combinada."};
  }

  function risco(v) {
    const S = v.grav+1, E = v.expos, F = E<3 ? 1 : 2, P = v.evitar+1;
    const pl = "abcde"[2*(S-1)+(F-1)+(P-1)];
    document.querySelectorAll("#matriz-tarefa td[data-indice]").forEach(c => {
      const ativa = c.dataset.indice === S+"-"+E;
      c.classList.toggle("selecionada",ativa);
      if (ativa) c.setAttribute("aria-current","true"); else c.removeAttribute("aria-current");
    });
    return {x:"Classe de exposição",y:"Índice didático S × E",formatarX:inteiros,limitesX:{min:1,max:4,tickAmount:3},
      series:[curva("S1, lesão leve",1,4,3,x=>x),curva("S2, lesão grave",1,4,3,x=>2*x)],
      ponto:ponto(E,S*E),estado:{expos:E},texto:"Célula S"+S+" × E"+E+" = "+(S*E)+". Percurso didático S"+S+", F"+F+", P"+P+
        " → PLr "+pl+". Neste cenário E1/E2 representam exposição esporádica e E3/E4, frequente. A avaliação real também examina a probabilidade do evento perigoso e as condições de evitabilidade."};
  }
  function parada(v) {
    const total = 20+30+v.mec;
    return {x:"Tempo mecânico (ms)",y:"Distância ilustrativa (mm)",series:[
      curva("Detecção + lógica + mecânica",50,350,30,t=>t+130),curva("Só parcela mecânica",50,350,30,t=>t)],
      ponto:ponto(v.mec,total+80),texto:"Detecção 20 ms + lógica 30 ms + mecânica "+v.mec+" ms = "+total+" ms. Com a parcela adicional, S = "+(total+80)+" mm."};
  }
  function abertura(v) {
    const ab = [4,6,8,10,12], furos = [10,15,22,31,45], rasgos = [12,20,34,50,70];
    return {x:"Largura da abertura (mm)",y:"Alcance observado (mm)",series:[
      serie("Sonda em furo",ab.map((x,i)=>ponto(x,furos[i]))),serie("Sonda em rasgo",ab.map((x,i)=>ponto(x,rasgos[i]))),
      curva("Afastamento proposto",4,12,4,()=>v.afast)],limitesX:{min:4,max:12,tickAmount:4},
      texto:"Para abertura de 12 mm, a sonda do exercício chega a 45 mm no furo e 70 mm no rasgo. Margens geométricas a "+v.afast+" mm: "+(v.afast-45)+" mm e "+(v.afast-70)+" mm. Medidas intermediárias entre os pontos não foram ensaiadas."};
  }

  function pecas(v) {
    const valores = [180,240,80,60,140], nomes=["Base","Módulo motriz","Disco","Porta-pino","Célula e leitura"];
    let custo = 0;
    const pontos = valores.map((valor,i)=>ponto(i+1,custo+=valor));
    return {x:"Posição na lista de materiais",y:"Custo (R$)",formatarX:inteiros,limitesX:{min:1,max:5,tickAmount:4},
      series:[serie("Custo acumulado",pontos),serie("Custo da posição",valores.map((y,i)=>ponto(i+1,y)))],
      ponto:pontos[v.etapa-1],estado:{etapa:v.etapa},texto:"Posição "+v.etapa+", "+nomes[v.etapa-1]+". Item R$ "+valores[v.etapa-1]+
        ", acumulado R$ "+pontos[v.etapa-1].y+". Total de uma bancada: R$ "+custo+"."};
  }
  function lote(v) {
    const fazer = x=>240+40*x, comprar = x=>v.preco*x;
    return {x:"Quantidade de peças",y:"Custo total (R$)",formatarX:inteiros,limitesX:{min:0,max:20,tickAmount:4},series:[
      curva("Fabricar",1,20,19,fazer),curva("Comprar",1,20,19,comprar)],ponto:ponto(v.qtd,fazer(v.qtd)),
      texto:"Para "+v.qtd+" peças, fazer custa R$ "+f(fazer(v.qtd))+" e comprar custa R$ "+f(comprar(v.qtd))+
        ". Igualdade teórica em "+f(240/(v.preco-40))+" peças. Compare lotes inteiros e capacidade de aceitação."};
  }
  function caminho(v) {
    const fim = 5+Math.max(v.compra,v.oficina), folga = Math.abs(v.compra-v.oficina);
    return {x:"Prazo da compra (dias)",y:"Prazo até o aceite (dias)",formatarX:inteiros,limitesX:{min:0,max:14,tickAmount:7},series:[curva("Via compra",1,14,13,x=>5+x),
      curva("Via oficina",1,14,13,()=>5+v.oficina)],ponto:ponto(v.compra,fim),
      texto:"Conclusão em "+fim+" dias. "+(v.compra===v.oficina?"Os dois caminhos são críticos.":"Caminho crítico pela "+(v.compra>v.oficina?"compra":"oficina")+".")+
        " Diferença entre os caminhos: "+folga+" dias."};
  }

  function servico(v) {
    const folga = x=>.05+.0005*x;
    return {x:"Horas desde o serviço (h)",y:"Folga (mm)",series:[curva("Tendência assumida",0,180,36,folga),curva("Limite de inspeção",0,180,6,()=>.12)],
      ponto:ponto(v.hora,folga(v.hora)),guiasX:[marco(100)],estado:{hora:v.hora},
      texto:"Horímetro "+v.hora+" h, folga projetada "+f(folga(v.hora),3)+" mm. "+(v.hora<100?"Faltam "+(100-v.hora)+" h para a inspeção.":
        v.hora===100?"Inspeção prevista nesta leitura.":"Inspeção prevista há "+(v.hora-100)+" h. Confira o registro.")+" A tendência cruza o limite em 140 h."};
  }
  function versao(v) {
    const degrau = [ponto(1,10),ponto(v.troca,10),ponto(v.troca,11),ponto(8,11)];
    return {x:"Identificador sequencial da corrida",y:"Força processada (N)",formatarX:inteiros,limitesX:{min:1,max:8,tickAmount:7},
      limitesY:{min:9,max:12,tickAmount:3,forceNiceScale:false},
      series:[serie("Conversão do manifesto",degrau),curva("Usando apenas revisão 1",1,8,7,()=>10)],
      guiasX:[marco(v.troca)],texto:"Revisão 1: 10 N. Revisão 2: 11 N. Desde a corrida "+v.troca+", "+(9-v.troca)+" corrida(s) exigem a escala da revisão 2."};
  }
  function comparar(v) {
    const rho = v.rho/100, ud = Math.sqrt(.3**2+.4**2-2*rho*.3*.4), delta = v.dif/100, en = delta/ud;
    return {x:"Diferença A menos B (mm)",y:"Erro normalizado",yLivre:true,
      series:[curva("Correlação escolhida",-.7,.7,40,x=>x/ud),curva("Independentes",-.7,.7,40,x=>x/.5)],
      guiasY:[guia(-1),guia(1)],ponto:ponto(delta,en),texto:"UΔ = "+f(ud,3)+" mm. En = "+f(en,2)+". "+
        (Math.abs(en)<=1?"Compatível":"Fora do critério")+" para |En| ≤ 1. Linhas horizontais em −1 e +1."};
  }
  window.PBEnsaio = {forca,pareto,replicas,risco,parada,abertura,pecas,lote,caminho,servico,versao,comparar};
})();
