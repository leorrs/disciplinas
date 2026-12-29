/* ============================================================
   UAI-FI, conteudo_ep04.js
   EPISÓDIO 4 (Aula 04): a planilha da Nayara contra o ERP.

   Dois planos e nenhum acordo: o ERP com o cadastro errado e sem
   sazonalidade, a planilha paralela que a fábrica de fato usa, e vendas
   fora da conversa. Números do JOGO-UAI-FI.md (seção 1: 6.090 no pico,
   3.150 no vale, 53.970 no ano contra 50.400 de capacidade; seção 2:
   OTIF 78%; seção 5: placa nua com 45 dias de lead time).
   ============================================================ */
(function (w) {
  "use strict";

  var PAULA = { corpo: "B", pele: 2, cabelo: { estilo: 9, cor: 3 }, roupa: "social", brinco: true };

  w.Episodio.montar({
    id: "ep04", aula: 4, alvo: "otif",
    titulo: "Episódio 4: a planilha contra o ERP",
    setor: "UAI-FI · PCP e comercial",
    setorCurto: "o plano mestre",
    resumo: "Dois planos, uma fábrica: qual é o de verdade, e por que existem dois.",
    conceito: "PCP, S&OP, plano mestre, MRP e BOM",
    dono: "nayara",

    coldOpen: {
      fundo: "reuniao",
      falas: [
        { quem: "chefe", humor: "empolgado",
          texto: "Reunião das nove! Hoje: planejamento. Planejar é como fazer bolo: você põe os ingredientes e espera crescer." },
        { quem: "chefe", humor: "feliz",
          texto: "Só que a gente esperou, e o bolo de outubro não cresceu. Sobrou pedido, faltou aparelho." },
        { quem: "nayara", texto: "O plano estava na minha planilha. O ERP tinha outro." },
        { quem: "chefe", humor: "surpreso", texto: "Nós temos dois bolos." },
        { quem: "chefe", humor: "neutro",
          texto: "Vai lá no PCP e descobre qual dos dois planos é o de verdade. Depois me diz por que existem dois." }
      ]
    },

    achados: {
      planilha:   { nome: "A planilha paralela é o plano de verdade",
                    conceito: "plano mestre de produção",
                    texto: "O plano que a fábrica segue mora no computador da Nayara: uma planilha com as ordens da semana. O ERP tem outro plano, quatro mil e duzentos todo mês, que ninguém segue e a diretoria vê." },
      bom:        { nome: "A BOM do DUO tem a antena antiga",
                    conceito: "lista de materiais e MRP",
                    texto: "O cadastro do DUO no ERP lista a antena do modelo anterior. O MRP explode a necessidade errada, o pedido de compra sai errado, e a Marli corrige à mão no almoxarifado. Há um ano." },
      sazonal:    { nome: "6.090 no pico, 3.150 no vale, e o plano não sabe",
                    conceito: "sazonalidade no plano mestre",
                    texto: "Outubro a dezembro vendem seis mil e noventa por mês; janeiro e fevereiro, três mil cento e cinquenta. O plano mestre diz quatro mil e duzentos em todos os meses. O pico chega como surpresa todo ano." },
      capacidade: { nome: "Carga de 161% em outubro",
                    conceito: "carga contra capacidade",
                    texto: "Seis mil e noventa de demanda contra três mil setecentos e oitenta de capacidade: em outubro a fábrica precisaria de cento e sessenta e um por cento de si mesma. Pela conta da Aula 04, carga = demanda ÷ capacidade = 6.090 ÷ 3.780 = 161%. No ano, o perfil sazonal soma 53.970 pedidos (6.090 × 3 + 3.150 × 2 + 4.200 × 7), 3.570 acima da base de 50.400 que o plano usa.",
                    bancada: {
                      titulo: "Carga contra capacidade", conceito: "Capacidade e estoque para o pico",
                      aviso: "Capacidade de 3.780 por mês. Demanda: 6.090 no pico, 4.200 nos meses normais e 3.150 no vale.",
                      refs: ["Aula 04"],
                      etapas: [
                        { tipo: "escolher", desenho: function () {
                            return w.Bancada.barras({ max: 170, un: "%", itens: [{ t: "Out. a dez.", v: 161 }, { t: "Mar. a set.", v: 111 }, { t: "Jan. e fev.", v: 83 }], linha: { v: 100, t: "100% da capacidade" },
                              alt: "Carga: outubro a dezembro 161%, março a setembro 111%, janeiro e fevereiro 83%" });
                          },
                          instrucao: "Sem usar estoque, em que meses a fábrica dá conta do que vende?",
                          pista: "olhe de que lado da linha de 100% cada barra termina.",
                          opcoes: [
                            { t: "Em todos, menos no pico", retorno: "De março a setembro a barra também passa da linha: 111%. O problema não é só o Natal." },
                            { t: "Só em janeiro e fevereiro", certo: true, retorno: "Isso. O pico chama a atenção, mas a fábrica já deve aparelho nos meses normais." },
                            { t: "Em nenhum", retorno: "Em janeiro e fevereiro sobra: a carga é de 83%." }
                          ] },
                        { tipo: "escolher", instrucao: "No vale sobram 630 por mês, em dois meses. No pico faltam 2.310 por mês, em três. Guardando toda a folga do vale para o pico, quantos aparelhos ainda faltam no pico?",
                          pista: "3 × 2.310 menos 2 × 630.",
                          opcoes: [
                            { t: "1.260", retorno: "Essa é a folga do vale, 2 × 630. Falta comparar com o que o pico pede." },
                            { t: "5.670", certo: true, retorno: "Isso: 6.930 − 1.260. Antecipar ajuda pouco, e custa meses de estoque. O plano precisa também de capacidade e de prazo combinado com vendas." },
                            { t: "6.930", retorno: "Isso é o que falta sem usar a folga. Desconte o que o vale consegue adiantar." }
                          ] }
                      ],
                      registro: function () { return "A carga passa de 100% de março a dezembro. A folga do vale cobre 1.260 dos 6.930 aparelhos que faltam no pico."; }
                    } },
      sop:        { nome: "Vendas promete, produção descobre",
                    conceito: "S&OP",
                    texto: "Não existe reunião entre vendas, compras e produção. O comercial fecha o que o cliente pede; a fábrica descobre pela ordem. A última conversa entre os dois setores foi um e-mail de julho." },
      leadtime:   { nome: "A placa de outubro tem de sair em agosto",
                    conceito: "lead time no MRP",
                    texto: "A placa nua leva quarenta e cinco dias da Ásia. Para produzir em outubro, o pedido sai no fim de agosto, com o plano de julho. O plano de outubro só existe em setembro." }
    },

    falas: {
      planilha:   ["A mesa da Nayara: a planilha aberta, com as ordens da semana. É isso que a fábrica segue.",
                   "O ERP tem outro plano, redondo, quatro mil e duzentos todo mês. É esse que a diretoria vê."],
      bom:        ["O cadastro do DUO no ERP: antena do modelo antigo, trocada há um ano.",
                   "O MRP compra a antena errada e a Marli corrige à mão. Um ano de gambiarra por uma linha de cadastro."],
      sazonal:    ["O gráfico das vendas: outubro a dezembro, seis mil e noventa por mês. Janeiro e fevereiro, três mil cento e cinquenta.",
                   "O plano mestre: quatro mil e duzentos em todos os meses. O pico chega como surpresa todo ano, e é a mesma surpresa."],
      capacidade: ["Carga contra capacidade, no flip chart: seis mil e noventa contra três mil setecentos e oitenta.",
                   "Cento e sessenta e um por cento da fábrica em outubro. No ano, cinquenta e três mil novecentos e setenta pedidos para cinquenta mil e quatrocentos de capacidade."],
      sop:        ["A mesa do comercial: o quadro de metas, as promessas fechadas, nenhum número da fábrica.",
                   "Vendas promete, produção descobre pela ordem. A última conversa foi um e-mail de julho."],
      leadtime:   ["Uma amostra de placa nua na prateleira: quarenta e cinco dias da Ásia até aqui.",
                   "A placa de outubro sai em agosto, com o plano de julho. Só que o plano de outubro só existe em setembro."]
    },

    depoimentos: [
      { id: "dep_ep04_nayara", quem: "nayara", gatilho: "planilha",
        falas: ["A planilha é minha porque o ERP mente.",
                "Eu sei que ter dois planos é errado. Mas o meu é o que a fábrica usa, e o do ERP é o que a diretoria vê.",
                "Quando dá certo, foi o sistema. Quando dá errado, foi a planilha."] }
    ],

    diag: {
      sintoma: ["A empresa entrega 78% no prazo e descobre o pico de outubro em novembro",
                "A Nayara trabalha demais",
                "O ERP é ruim"],
      causa: ["Dois planos e nenhum acordo: o ERP com o cadastro errado, a planilha sem sazonalidade e vendas fora da conversa",
              "Falta um APS",
              "A fábrica é pequena demais"],
      alavanca: ["Comprar um APS de duzentos mil reais",
                 "Um plano mestre com sazonalidade, o cadastro corrigido e vendas, compras e produção na mesma mesa",
                 "Aumentar o estoque de produto acabado"],
      corretas: { sintoma: 0, causa: 0, alavanca: 1 }
    },

    objecoes: [
      { texto: "Meu plano na planilha funciona. O ERP é que está errado.",
        errado: "E quem corrige o ERP: a planilha ou o cadastro?",
        respostas: [
          { ach: "bom", ganho: 35,
            reacao: "A antena errada no cadastro. Eu contorno isso na planilha há um ano em vez de corrigir uma linha." }
        ],
        depoimento: { id: "dep_ep04_nayara", ganho: 50, rotulo: "O que a Nayara disse à câmera",
          reacao: "Dois planos: um que a fábrica usa e um que a diretoria vê. Eu vivo entre os dois. Está bem, isso não é plano, é sobrevivência." } },
      { texto: "Se eu puser a sazonalidade no plano, outubro fica impossível de cumprir.",
        errado: "Impossível em outubro, ou impossível se só começar em outubro?",
        respostas: [
          { ach: "sazonal", ganho: 30,
            reacao: "Seis mil e noventa em outubro, com fábrica de três mil setecentos e oitenta. Se o plano souber disso em março, eu produzo o excedente antes." },
          { ach: "capacidade", ganho: 30,
            reacao: "Cento e sessenta e um por cento. O número é feio, mas escondido no ERP ele continua sendo cento e sessenta e um; só que eu descubro em novembro." },
          { ach: "leadtime", ganho: 20,
            reacao: "Quarenta e cinco dias de placa. Se o plano de outubro só existe em setembro, a placa chega em novembro. Eu sabia disso e planejava como se não soubesse." }
        ] },
      { texto: "Vendas nunca me diz o que vai vender. Eu planejo no escuro.",
        errado: "Você pediu para ver, ou esperou que mandassem?",
        respostas: [
          { ach: "sop", ganho: 35,
            reacao: "Uma reunião por mês com vendas, compras e produção. Eu nunca pedi porque achei que não era comigo. É comigo." },
          { ach: "planilha", ganho: 20,
            reacao: "A planilha começou porque ninguém me dava o número. Se o número vier na reunião, a planilha vira o plano oficial." }
        ] }
    ],

    orcamento: { reais: 25000, horas: 36 },
    mudancas: [
      { id: "cadastro", nome: "Corrigir a BOM e o cadastro no ERP: um plano só",
        custo: { reais: 2000, horas: 12 }, aula: 4, bom: true,
        visivel: "O MRP passa a comprar a antena certa, e a planilha se aposenta",
        efeitos: { otif: +3 } },
      { id: "mps", nome: "Plano mestre com sazonalidade e antecipação em janeiro e fevereiro",
        custo: { reais: 0, horas: 14 }, aula: 4, bom: true,
        visivel: "O pico de outubro começa a ser produzido em janeiro",
        efeitos: { otif: +4 } },
      { id: "sop", nome: "Reunião mensal de S&OP: vendas, compras e produção",
        custo: { reais: 500, horas: 6 }, aula: 4, bom: true,
        visivel: "Um número acordado por mês, antes de virar ordem",
        efeitos: { otif: +2, mape: -2 } },
      { id: "aps", nome: "Comprar um APS de duzentos mil reais",
        custo: { reais: 200000, horas: 20 }, aula: 4, bom: false,
        visivel: "O software sequencia a fábrica sozinho, com capacidade finita",
        efeitos: { otif: +5 },
        invisivel: { texto: "Um sequenciador alimentado por um cadastro errado sequencia o erro com precisão. E a verba não existe.",
                     efeitos: { lucro: -20 } } },
      { id: "estoque", nome: "Subir o estoque de produto acabado em trinta por cento, para garantir",
        custo: { reais: 20000, horas: 4 }, aula: 4, bom: false,
        visivel: "Sempre há aparelho na prateleira",
        efeitos: { otif: +3 },
        invisivel: { texto: "Trinta por cento a mais de produto parado, no modelo que vende menos, comprado com o caixa do projeto de setup. A OTIF subiu no papel; o giro caiu na vida.",
                     efeitos: { giro: -0.6, lucro: -6 } } },
      { id: "manual", nome: "A Nayara atualiza o ERP à mão, todo dia, a partir da planilha",
        custo: { reais: 0, horas: 30 }, aula: 4, bom: false,
        visivel: "O ERP fica igual à planilha",
        efeitos: { otif: +1 },
        invisivel: { texto: "Trinta horas por semana de uma pessoa copiando número de um lugar para outro. Dois planos continuam existindo, com uma pessoa a menos para planejar.",
                     efeitos: { lucro: -3, otif: -1 } } }
    ],

    mapas: {
      pcp: {
        sala: "ep04_pcp",
        linhas: [
          "###################",
          "#.QQQ.....F.......#",
          "#.................#",
          "#..MM......MM.....#",
          "#.................#",
          "#..PPP......bb....#",
          "#.................#",
          "#........MM.......#",
          "#.................#",
          "#........@........#",
          "###################"
        ],
        objetos: [
          { id: "quadro_ind", x: 2, y: 1 }, { id: "flip", x: 10, y: 1 },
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
        spawn: { x: 7, y: 8 },
        local: "🗂️ UAI-FI · PCP e comercial",
        luz: { cor: "#ffe9c9", alpha: 0.10 },
        musica: "escritorio",
        pontos: [
          { x: 3, y: 3, id: "planilha", rotulo: "Mesa da Nayara" },
          { x: 11, y: 3, id: "bom", rotulo: "O ERP" },
          { x: 2, y: 1, id: "sazonal", rotulo: "Gráfico das vendas" },
          { x: 10, y: 1, id: "capacidade", rotulo: "Flip chart da carga" },
          { x: 12, y: 5, id: "sop", rotulo: "Mesa do comercial" },
          { x: 3, y: 5, id: "leadtime", rotulo: "Amostra de placa nua" },
          { x: 9, y: 9, id: "saida", rotulo: "Voltar à sala de reuniões" }
        ],
        npcs: [
          { x: 5, y: 4, elenco: "nayara", dir: 0 },
          { x: 13, y: 4, elenco: "bruno", dir: 0,
            falas: ["O ERP tem a BOM certa. Bom, tinha. Alguém trocou a antena e não me avisou.",
                    "Eu só saberia se alguém me avisasse. Ninguém avisa a TI, a TI descobre."] },
          { x: 14, y: 6, id: "paula", nome: "Paula", tag: "Comercial", sprite: "gp_paula", avatar: PAULA, dir: 1,
            falas: ["Eu vendo o que o cliente pede. A fábrica dá conta ou não dá, isso é com a produção.",
                    "Outubro sempre foi grande. Todo mundo sabe. Ninguém me perguntou o número."],
            depois: { achado: "sop",
              falas: ["Uma reunião por mês? Eu vou. Eu sempre iria, só que ninguém marcava."] } },
          { x: 10, y: 8, elenco: "otavio", dir: 3,
            falas: ["A placa nua leva quarenta e cinco dias da Ásia. Se o plano de outubro chega em setembro, eu compro para novembro.",
                    "Eu não adivinho. Eu compro o que a ordem manda, quando a ordem manda."] }
        ],
        chegada: {
          mensagem: ["Dois planos, uma fábrica. A planilha da Nayara ganhou sem jogar, e ninguém sabe se ela está certa.",
                     "Seis coisas para anotar, entre o PCP e a mesa do comercial."],
          humor: "pensativo"
        }
      }
    },
    inicio: "pcp",

    donoFalas: {
      incompleto: "Você anotou {n} de {total}. Anda o PCP inteiro e passa na mesa do comercial antes de me dizer qual plano é o verdadeiro.",
      diag: ["Certo, você viu os dois planos. Me diz na ordem: o que o número mostra, o que produz esse número, e onde dá para mexer."],
      posDiag: ["Um plano só, com sazonalidade, e vendas na mesa. Você faz parecer simples.",
                "Você tem vinte e cinco mil reais e trinta e seis horas. Monta o plano e me apresenta, e não venha com APS de duzentos mil."]
    },
    perdeu: "A Nayara não cedeu. Ela sabe que dois planos é errado; o que você não mostrou é por que a planilha existe. Tenta de novo pelo cadastro e pelo comercial.",

    epilogo: {
      mudou: "Na sexta o ERP tinha a antena certa e um plano só, com outubro a seis mil e noventa e janeiro a três mil cento e cinquenta. A primeira reunião de S&OP levou cinquenta minutos e terminou com um número que os três setores assinaram. A planilha da Nayara virou o rascunho da reunião, não o plano.",
      consequencia: "Com o plano certo ficou impossível esconder que o ano pede cinquenta e três mil novecentos e setenta aparelhos e a fábrica faz cinquenta mil e quatrocentos. O S&OP decidiu antecipar dois mil e cem em janeiro e fevereiro; os três mil quinhentos e setenta que faltam são o gargalo do teste, e é o episódio 6 que paga essa conta. E a previsão que alimenta tudo isso ainda é uma média de três meses.",
      semMudanca: { texto: "Outubro chegou como todo ano: a planilha dizia uma coisa, o ERP outra, e vendas prometeu seis mil e noventa numa fábrica de três mil setecentos e oitenta. A entrega no prazo de outubro foi sessenta e um por cento.",
                    efeitos: { otif: -2 } }
    },

    tag: {
      fundo: "recepcao",
      falas: [
        { quem: { nome: "Nayara Ávila", tag: "à câmera", elenco: "nayara" }, texto: "Aposentei a planilha." },
        { quem: { nome: "Nayara Ávila", tag: "à câmera", elenco: "nayara" }, texto: "Guardei uma cópia. Duas, na verdade." },
        { quem: { nome: "Nayara Ávila", tag: "à câmera", elenco: "nayara" }, texto: "Se o ERP errar de novo, eu tenho a planilha. Isso não é dois planos. É backup." }
      ]
    }
  });
})(window);
