/* ============================================================
   UAI-FI, conteudo_ep05.js
   EPISÓDIO 5 (Aula 05): a Black Friday que ninguém previu.

   A previsão é a média dos últimos três meses, que só acerta quando
   nada muda; em outubro tudo muda. Números do JOGO-UAI-FI.md (seção 6:
   MAPE 24% para 12% com suavização exponencial e fator sazonal; seção 1:
   +45% de outubro a dezembro, −25% em janeiro e fevereiro; seção 5:
   placa nua com 45 dias de lead time).
   ============================================================ */
(function (w) {
  "use strict";

  var PAULA = { corpo: "B", pele: 2, cabelo: { estilo: 9, cor: 3 }, roupa: "social", brinco: true };

  /* erro da previsão de outubro (%) para cada fator sazonal: |6.090 − 4.200·f| ÷ 6.090 */
  function erroOut(f) { return Math.abs(6090 - 4200 * f) / 6090 * 100; }
  function mil(v) { return String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, "."); }

  w.Episodio.montar({
    id: "ep05", aula: 5, alvo: "mape",
    titulo: "Episódio 5: a Black Friday que ninguém previu",
    setor: "UAI-FI · compras e PCP",
    setorCurto: "a previsão",
    resumo: "Erro de vinte e quatro por cento não é azar, é método. E método se troca.",
    conceito: "séries temporais, média móvel, suavização exponencial e MAPE",
    dono: "otavio",

    coldOpen: {
      fundo: "reuniao",
      falas: [
        { quem: "chefe", humor: "empolgado",
          texto: "Reunião das nove! Hoje: previsão. Prever é como o tempo: a moça da TV diz que vai chover e a gente leva guarda-chuva." },
        { quem: "chefe", humor: "feliz",
          texto: "Ano passado a moça disse sol, e caiu a Black Friday na cabeça de todo mundo. Faltou aparelho até janeiro." },
        { quem: "otavio", texto: "Eu comprei o que mandaram comprar." },
        { quem: "chefe", humor: "surpreso", texto: "A moça da TV mandou comprar quatro mil e duzentos." },
        { quem: "chefe", humor: "neutro",
          texto: "Vai lá no Compras e no PCP e descobre por que a previsão erra vinte e quatro por cento. E não me traz guarda-chuva." }
      ]
    },

    achados: {
      metodo:      { nome: "A previsão é a média dos últimos três meses",
                     conceito: "média móvel",
                     texto: "Em setembro, a planilha faz a média de junho, julho e agosto e prevê quatro mil e duzentos para outubro. Outubro vende seis mil e noventa. A média só acerta quando nada muda, e outubro é o mês em que tudo muda." },
      historico:   { nome: "Dois anos seguidos, mais quarenta e cinco por cento",
                     conceito: "sazonalidade",
                     texto: "Vinte e quatro meses de vendas no gráfico: o pico de outubro a dezembro se repete nos dois anos, quarenta e cinco por cento acima da base; janeiro e fevereiro caem vinte e cinco. Está na planilha. Ninguém multiplicou." },
      erro:        { nome: "MAPE de vinte e quatro por cento",
                     conceito: "medir o erro da previsão",
                     texto: "O erro médio é um quarto da demanda. Pela conta da Aula 05, erro percentual = |real − previsto| ÷ real: em outubro, |6.090 − 4.200| ÷ 6.090 = 31%; em janeiro, |3.150 − 4.200| ÷ 3.150 = 33%. Com o fator sazonal, 4.200 × 1,45 = 6.090 e 4.200 × 0,75 = 3.150. O método acerta os meses em que não precisava de previsão nenhuma.",
                     bancada: {
                       titulo: "O fator que ninguém multiplicou", conceito: "Previsão com fator sazonal",
                       aviso: "Base de 4.200 por mês. Vendas reais: 6.090 em outubro e 3.150 em janeiro.",
                       refs: ["Aula 05"],
                       etapas: [
                         { tipo: "regua", instrucao: "A previsão para outubro era de 4.200, e a venda foi de 6.090. Ache o fator sazonal que zera o erro.",
                           rotulo: "Fator sazonal de outubro", un: "", min: 0.5, max: 1.8, passo: 0.05, inicio: 1, casas: 2, aceita: [1.44, 1.46], alvo: 1.45,
                           pista: "divida o que vendeu pela base: 6.090 ÷ 4.200.",
                           leitura: function (f) { return "4.200 × " + w.Bancada.num(f, 2) + " = " + mil(4200 * f) + " → erro de " + w.Bancada.num(erroOut(f)) + "%"; },
                           desenhar: function (f) {
                             return w.Bancada.grafico({ x: [0.5, 1.8], y: [0, 70], mx: [0.6, 0.9, 1.2, 1.5, 1.8], my: [0, 20, 40, 60], cx: 1, ex: "fator sazonal", ey: "erro em outubro (%)",
                               f: erroOut, v: f, alt: "Erro da previsão de outubro contra o fator sazonal: cai a zero e volta a subir", leitura: this.leitura(f) });
                           },
                           retorno: function (f) { return f < 1.45 ? "A previsão ainda fica abaixo do que vendeu. Aumente o fator." : "Agora a previsão passou do que vendeu. Diminua."; },
                           certo: function () { return "1,45: outubro vende 45% acima da base, nos dois anos do histórico. Sem o fator, o erro era de 31%."; } },
                         { tipo: "escolher", instrucao: "Com que fator prever janeiro, que vende 3.150?",
                           pista: "faça a mesma divisão, agora com 3.150.",
                           opcoes: [
                             { t: "1,45: é a sazonalidade da empresa", retorno: "Esse é o fator de outubro. Em janeiro ele preveria 6.090, quase o dobro do que vende." },
                             { t: "1,00: janeiro é um mês comum", retorno: "Com 4.200 previstos e 3.150 vendidos, o erro é de 33%, e o que sobra vai para a prateleira." },
                             { t: "0,75: 3.150 ÷ 4.200", certo: true, retorno: "Isso. Cada mês tem o seu fator. O mesmo histórico corrige a falta do pico e a sobra do vale." }
                           ] }
                       ],
                       registro: function () { return "Fator sazonal = venda do mês ÷ base: 1,45 em outubro e 0,75 em janeiro. Sem ele, erros de 31% e 33%."; }
                     } },
      blackfriday: { nome: "Faltaram 1.800 em novembro, sobraram 900 em fevereiro",
                     conceito: "o custo do erro nos dois sentidos",
                     texto: "Novembro passado faltaram mil e oitocentos DUO; fevereiro sobrou com novecentos parados. Os dois erros vieram da mesma média: ela chega atrasada na subida e atrasada na descida." },
      leadtime:    { nome: "Prever tarde é o mesmo que não prever",
                     conceito: "horizonte de previsão e lead time",
                     texto: "A placa nua leva quarenta e cinco dias. A compra de outubro tem de sair no fim de agosto, com a previsão de julho. Se a previsão de outubro só existe em setembro, ela chega depois da placa." },
      promessa:    { nome: "Quarenta e oito horas prometidas num banner",
                     conceito: "previsão como acordo, não como número",
                     texto: "Vendas prometeu entrega em quarenta e oito horas na Black Friday. A fábrica soube pelo banner do site. A previsão de demanda não é só do planejador: é de quem promete." }
    },

    falas: {
      metodo:      ["A planilha da previsão: média de junho, julho e agosto, quatro mil e duzentos para outubro.",
                    "Outubro vendeu seis mil e noventa. A média só acerta quando nada muda."],
      historico:   ["O gráfico de vinte e quatro meses na parede: dois picos iguais, outubro a dezembro, quarenta e cinco por cento acima.",
                    "Janeiro e fevereiro, vinte e cinco abaixo. Está aqui há dois anos. Ninguém multiplicou."],
      erro:        ["No flip chart: MAPE de vinte e quatro por cento. Um quarto da demanda de erro médio.",
                    "Trinta e um no pico, trinta e três no vale. O método acerta só os meses em que não precisava."],
      blackfriday: ["As caixas de fevereiro, ainda na prateleira: novecentos DUO comprados para uma Black Friday que já tinha passado.",
                    "Faltaram mil e oitocentos em novembro. Sobraram novecentos em fevereiro. A mesma média errou duas vezes."],
      leadtime:    ["O pedido de placa na mesa do Otávio: quarenta e cinco dias da Ásia.",
                    "A compra de outubro sai em agosto, com a previsão de julho. A previsão de outubro nasce em setembro. Chega depois da placa."],
      promessa:    ["Na baia do comercial, o banner impresso: 'Black Friday, entrega em 48 horas'.",
                    "A fábrica soube pelo site. Previsão não é só número: é promessa, e a promessa foi feita sem a fábrica."]
    },

    depoimentos: [
      { id: "dep_ep05_otavio", quem: "otavio", gatilho: "blackfriday",
        aviso: { texto: "O Otávio viu você contando as caixas de fevereiro. Vai ouvir a versão dele antes que ela vire defesa na reunião.", humor: "pensativo" },
        falas: ["Eu comprei o que a Nayara mandou. Ela mandou quatro mil e duzentos e eu comprei quatro mil e duzentos.",
                "Quando faltou, a culpa foi do Compras. Quando sobrou, também.",
                "Desde então eu compro um pouco a mais. Sempre. É a única previsão que ninguém cobra de mim."] }
    ],

    diag: {
      sintoma: ["O erro de previsão é de vinte e quatro por cento: falta no pico e sobra no vale",
                "O fornecedor da Ásia é lento",
                "Vendas promete demais"],
      causa: ["A média móvel de três meses ignora a sazonalidade que se repete todo ano",
              "O Otávio compra errado",
              "A demanda é imprevisível"],
      alavanca: ["Comprar o dobro por segurança",
                 "Prever com suavização exponencial e fator sazonal, e disparar a compra com quarenta e cinco dias de antecedência",
                 "Contratar uma consultoria de inteligência artificial"],
      corretas: { sintoma: 0, causa: 0, alavanca: 1 }
    },

    objecoes: [
      { texto: "Previsão é chute com gráfico. Eu prefiro comprar a mais e garantir.",
        errado: "Garantir o quê: a venda de outubro ou o estoque de fevereiro?",
        respostas: [
          { ach: "erro", ganho: 35,
            reacao: "Vinte e quatro por cento de erro. Comprar a mais em cima de um número vinte e quatro por cento errado é errar duas vezes, na mesma direção." }
        ],
        depoimento: { id: "dep_ep05_otavio", ganho: 50, rotulo: "O que o Otávio disse à câmera",
          reacao: "Eu compro a mais porque é a única previsão que ninguém cobra. Está bem: se a previsão tiver dono e número, eu paro de chutar por fora." } },
      { texto: "Sazonalidade todo mundo sabe. Não precisa de fórmula para saber que outubro vende mais.",
        errado: "Todo mundo sabe. E a planilha de setembro previu quanto para outubro?",
        respostas: [
          { ach: "metodo", ganho: 30,
            reacao: "Média de três meses: quatro mil e duzentos para um outubro de seis mil e noventa. Todo mundo sabia, e o número não sabia." },
          { ach: "historico", ganho: 25,
            reacao: "Dois anos seguidos, quarenta e cinco por cento a mais. Está na planilha, e ninguém multiplicou. Nem eu." }
        ] },
      { texto: "Se eu comprar pela previsão e ela errar, quem paga sou eu.",
        errado: "E quando você compra pela média e ela erra, quem paga?",
        respostas: [
          { ach: "blackfriday", ganho: 30,
            reacao: "Mil e oitocentos faltando em novembro, novecentos sobrando em fevereiro. A média já errou, e eu paguei do mesmo jeito." },
          { ach: "leadtime", ganho: 25,
            reacao: "Quarenta e cinco dias de placa. Se a previsão de julho já sabe de outubro, eu compro em agosto sem correr. Correr é o que eu faço hoje." },
          { ach: "promessa", ganho: 15,
            reacao: "Quarenta e oito horas prometidas num banner. A previsão não é só minha: é de quem promete, e quem promete não está nesta sala." }
        ] }
    ],

    orcamento: { reais: 20000, horas: 30 },
    mudancas: [
      { id: "modelo", nome: "Suavização exponencial com fator sazonal na planilha de previsão",
        custo: { reais: 0, horas: 12 }, aula: 5, bom: true,
        visivel: "A previsão de outubro passa a dizer seis mil e noventa, não quatro mil e duzentos",
        efeitos: { mape: -8 } },
      { id: "calendario", nome: "Previsão de outubro congelada em julho e compra de placa disparada em agosto",
        custo: { reais: 2000, horas: 6 }, aula: 5, bom: true,
        visivel: "A placa da Black Friday chega em outubro, não em dezembro",
        efeitos: { mape: -2, otif: +3 } },
      { id: "revisao", nome: "Revisão mensal da previsão com vendas, no S&OP",
        custo: { reais: 500, horas: 8 }, aula: 5, bom: true,
        visivel: "O número de vendas entra na conta antes de virar promessa",
        efeitos: { mape: -2 } },
      { id: "dobro", nome: "Comprar o dobro de placa, por segurança",
        custo: { reais: 18000, horas: 2 }, aula: 5, bom: false,
        visivel: "Nunca mais falta placa",
        efeitos: { otif: +2 },
        invisivel: { texto: "Quatro meses de placa parada, a nove reais por unidade por ano de custo de manter, e o caixa do projeto de setup foi para a prateleira. Não faltou; sobrou. Sobra também é erro.",
                     efeitos: { giro: -0.8, lucro: -8 } } },
      { id: "ia", nome: "Software de previsão com inteligência artificial, licença anual",
        custo: { reais: 19000, horas: 10 }, aula: 5, bom: false,
        visivel: "Um modelo com quarenta variáveis prevê a demanda",
        efeitos: { mape: -4 },
        invisivel: { texto: "O modelo aprendeu com o histórico sem a sazonalidade marcada e com as faltas registradas como demanda zero. Previu outubro igual a setembro, com mais casas decimais.",
                     efeitos: { lucro: -4, mape: +2 } } },
      { id: "banner", nome: "Manter a promessa de quarenta e oito horas na Black Friday",
        custo: { reais: 0, horas: 4 }, aula: 5, bom: false,
        visivel: "O banner continua no ar e vende mais",
        efeitos: { otif: +1 },
        invisivel: { texto: "A fábrica prometeu o que não podia entregar: novembro fechou com quarenta por cento de atraso e o distribuidor cobrou a multa do contrato.",
                     efeitos: { otif: -6, lucro: -5 } } }
    ],

    mapas: {
      compras: {
        sala: "ep05_compras",
        linhas: [
          "###################",
          "#.QQQ.......F.....#",
          "#.................#",
          "#..MM.......MM....#",
          "#.................#",
          "#..PPP......bb....#",
          "#.................#",
          "#.................#",
          "#.................#",
          "#........@........#",
          "###################"
        ],
        objetos: [
          { id: "quadro_ind", x: 2, y: 1 }, { id: "flip", x: 12, y: 1 },
          { id: "prateleira", x: 3, y: 5 }
        ],
        legenda: {
          ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
          "M": { tile: "mesa_pc", solido: true }, "b": { tile: "baia", solido: true },
          "Q": { tile: "carpete", solido: true, rasteiro: true },
          "P": { tile: "carpete", solido: true, rasteiro: true },
          "F": { tile: "carpete", solido: true, rasteiro: true },
          "@": { tile: "porta_vidro", solido: true }
        },
        spawn: { x: 9, y: 8 },
        local: "📈 UAI-FI · compras e PCP",
        luz: { cor: "#ffe9c9", alpha: 0.10 },
        musica: "escritorio",
        pontos: [
          { x: 3, y: 3, id: "metodo", rotulo: "Planilha da previsão" },
          { x: 2, y: 1, id: "historico", rotulo: "Gráfico de 24 meses" },
          { x: 12, y: 1, id: "erro", rotulo: "Flip chart do erro" },
          { x: 3, y: 5, id: "blackfriday", rotulo: "Caixas de fevereiro" },
          { x: 12, y: 3, id: "leadtime", rotulo: "Mesa do Otávio" },
          { x: 12, y: 5, id: "promessa", rotulo: "O banner do comercial" },
          { x: 9, y: 9, id: "saida", rotulo: "Voltar à sala de reuniões" }
        ],
        npcs: [
          { x: 14, y: 4, elenco: "otavio", dir: 1 },
          { x: 5, y: 4, elenco: "nayara", dir: 0,
            falas: ["A previsão é média móvel de três meses. Foi o que me ensinaram no estágio. Funciona quando nada muda.",
                    "Quando muda, todo mundo já sabia. Menos a planilha."],
            depois: { achado: "metodo",
              falas: ["Suavização exponencial eu sei fazer. Fator sazonal também. Ninguém nunca pediu."] } },
          { x: 14, y: 6, id: "paula", nome: "Paula", tag: "Comercial", sprite: "gp_paula", avatar: PAULA, dir: 1,
            falas: ["Black Friday é o mês do ano. Eu prometo quarenta e oito horas porque o concorrente promete.",
                    "A fábrica? A fábrica sempre dá um jeito."] },
          { x: 7, y: 7, elenco: "kaua", dir: 0,
            falas: ["Eu perguntei se outubro era sempre maior. Disseram 'todo mundo sabe'.",
                    "Aí eu perguntei se a planilha sabia. Ninguém respondeu."] }
        ],
        chegada: {
          mensagem: ["Vinte e quatro por cento de erro. Ninguém erra tanto por acaso; erra por método. Descobre qual é o método.",
                     "Seis coisas para anotar, entre o Compras, o PCP e o comercial."],
          humor: "pensativo"
        }
      }
    },
    inicio: "compras",

    donoFalas: {
      incompleto: "Você anotou {n} de {total}. Passa no PCP e no comercial antes de me dizer como eu deveria comprar.",
      diag: ["Certo. Me diz na ordem: o que o número mostra, o que produz esse número, e onde dá para mexer sem eu ficar sem placa."],
      posDiag: ["Método, calendário e o comercial na mesa. Eu esperava que você pedisse para eu comprar mais.",
                "Você tem vinte mil reais e trinta horas. Monta o plano. Se tiver 'comprar o dobro', eu assino na hora, então cuidado."]
    },
    perdeu: "O Otávio não cedeu. Ele sabe que a previsão erra; o que você não mostrou é que o erro tem método, e método se troca. Tenta de novo pelos números do ano passado.",

    epilogo: {
      mudou: "Na terça a planilha ganhou uma coluna nova, fator sazonal: 1,45 de outubro a dezembro, 0,75 em janeiro e fevereiro, com suavização exponencial no lugar da média. A previsão de outubro saiu seis mil e noventa em julho, e o pedido de placa foi para a Ásia em agosto, sem ninguém correr.",
      consequencia: "Prever certo mostrou o tamanho do buraco: cinquenta e três mil novecentos e setenta no ano para uma fábrica de cinquenta mil e quatrocentos. A previsão não cria capacidade, ela avisa cedo. E o Otávio, com a previsão na mão, descobriu que o lote de placa que ele compra 'a mais' já daria dois meses de estoque. Esse é o episódio 7.",
      semMudanca: { texto: "Setembro previu quatro mil e duzentos para outubro. Outubro vendeu seis mil e noventa. O Otávio comprou a mais em novembro, e as caixas chegaram em janeiro, quando a demanda caiu vinte e cinco por cento.",
                    efeitos: { mape: +2, giro: -0.3 } }
    },

    tag: {
      fundo: "recepcao",
      falas: [
        { quem: { nome: "Otávio Ramalho", tag: "à câmera", elenco: "otavio" }, texto: "A previsão agora tem dono. Eu." },
        { quem: { nome: "Otávio Ramalho", tag: "à câmera", elenco: "otavio" }, texto: "Se errar, é meu. Se acertar, foi a fórmula." },
        { quem: { nome: "Otávio Ramalho", tag: "à câmera", elenco: "otavio" }, texto: "Eu ainda compro um pouco a mais. Menos. Um pouco." }
      ]
    }
  });
})(window);
