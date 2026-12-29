/* ============================================================
   UAI-FI, conteudo_ep02.js
   EPISÓDIO 2 (Aula 02): o pedido que sumiu por onze dias.

   Lead time de 12 dias para 38 minutos de trabalho: a espera não é de
   ninguém, e é por isso que ninguém a vê. Quem sabe onde o pedido
   parou é o caderno da Cris, não o sistema. Números do JOGO-UAI-FI.md
   (seção 2: lead 12 = 4 + 5 + 3, VA 38 min, eficiência 0,8%, OTIF 78%).
   ============================================================ */
(function (w) {
  "use strict";

  var RUI = { corpo: "A", pele: 5, cabelo: { estilo: 1, cor: 5 }, roupa: "uniforme_fab" };

  w.Episodio.montar({
    id: "ep02", aula: 2, alvo: "lead",
    titulo: "Episódio 2: o pedido que sumiu",
    setor: "UAI-FI · PCP, administrativo e expedição",
    setorCurto: "o fluxo do pedido",
    resumo: "Doze dias de prazo para trinta e oito minutos de trabalho: onde o pedido parou.",
    conceito: "VSM, os sete desperdícios e eficiência de fluxo",
    dono: "nayara",

    coldOpen: {
      fundo: "reuniao",
      falas: [
        { quem: "chefe", humor: "empolgado",
          texto: "Reunião das nove! Hoje o tema é agilidade. Agilidade é o guepardo, que é o animal mais rápido do mundo." },
        { quem: "chefe", humor: "feliz",
          texto: "Só que o guepardo corre trinta segundos e deita. A gente precisa ser um guepardo que não deita." },
        { quem: "cris", texto: "O pedido 4471 levou doze dias. O cliente ligou três vezes." },
        { quem: "chefe", humor: "surpreso", texto: "Doze dias. O guepardo faz isso em... enfim." },
        { quem: "chefe", humor: "neutro",
          texto: "Vai lá no PCP e no administrativo e descobre onde o pedido ficou parado. Não onde ele andou: onde ele PAROU." }
      ]
    },

    achados: {
      pedido:   { nome: "O pedido 4471: doze dias, trinta e oito minutos",
                  conceito: "lead time e tempo de valor agregado",
                  texto: "Do pedido à entrega, doze dias: quatro na carteira e na programação, cinco na fábrica, três na expedição. Somando o tempo em que alguém de fato trabalhou no aparelho: trinta e oito minutos. Pela conta da Aula 02, eficiência de fluxo = tempo de valor agregado ÷ tempo na fábrica = 38 min ÷ (5 dias × 960 min = 4.800 min) = 0,8%.",
                  bancada: {
                    titulo: "Doze dias, por dentro", conceito: "Tempo de atravessamento",
                    aviso: "Pedido 4471 da UAI-FI: 4 dias na carteira, 5 na fábrica e 3 na expedição.",
                    refs: ["Aula 02"],
                    etapas: [
                      { tipo: "prever", instrucao: "Do pedido à entrega foram 12 dias. Some só o trabalho que agrega valor ao aparelho. Dá:",
                        depois: "Previsão guardada. A próxima tela confronta.",
                        opcoes: [{ t: "Uns 4 dias", volta: "Quase todo o prazo é espera entre etapas." }, { t: "Cerca de 1 dia", volta: "Ainda é muito: o prazo é quase todo espera." }, { t: "Menos de 1 hora", certo: true }] },
                      { tipo: "escolher", desenho: function () {
                          return w.Bancada.barras({ max: 6, un: " dias", itens: [{ t: "Carteira", v: 4 }, { t: "Fábrica", v: 5 }, { t: "Expedição", v: 3 }],
                            alt: "Dias em cada trecho: carteira 4, fábrica 5, expedição 3" });
                        },
                        instrucao: "O trabalho no aparelho soma 38 minutos. Qual mudança encurta mais os 12 dias?",
                        pista: "compare o que cada mudança tira: minutos ou dias?",
                        opcoes: [
                          { t: "Fazer o trabalho em 19 minutos", retorno: "Economiza 19 minutos em doze dias. O cliente nem percebe." },
                          { t: "Fazer o pedido entrar na fábrica no dia da venda", certo: true, retorno: "Isso: ataca os dias de espera na carteira. O aparelho não precisa ser feito mais rápido, precisa esperar menos." },
                          { t: "Comprar uma estação de montagem mais rápida", retorno: "Ela acelera parte dos 38 minutos. Mantidos os demais tempos, quase todo o prazo continua lá." }
                        ] }
                    ],
                    registro: function (r) { return "Previ " + ["uns 4 dias", "cerca de 1 dia", "menos de 1 hora"][r[0].previu] + " de trabalho; são 38 minutos em 12 dias. O resto é espera, e é nela que se mexe."; }
                  } },
      carteira: { nome: "Quatro dias entre vender e programar",
                  conceito: "espera como desperdício",
                  texto: "O comercial fecha a venda e o pedido fica no arquivo até a Nayara programar, uma vez por semana, na segunda. Vendeu na terça, virou ordem na segunda seguinte: seis dias sem ninguém tocar nele." },
      status:   { nome: "O ERP diz 'em produção' para tudo",
                  conceito: "informação que não informa",
                  texto: "O sistema tem três status: recebido, em produção, entregue. O 4471 ficou 'em produção' por nove dias, inclusive nos quatro em que estava numa gaveta. O status existe, e não diz onde o pedido está." },
      caderno:  { nome: "O caderno da Cris sabe onde cada pedido parou",
                  conceito: "conhecimento disperso",
                  texto: "Um caderno de capa dura, desde 2018: cada pedido, cada dia, cada parada, à mão. É a única fonte que sabe onde o 4471 esperou. Ninguém consulta, porque o oficial é o sistema." },
      doca:     { nome: "Três dias na doca esperando a transportadora",
                  conceito: "lote e frequência de coleta",
                  texto: "A transportadora passa terça e sexta. Um aparelho pronto na quarta espera dois dias na doca, e o de sexta à tarde espera até terça. Em média, três dias de espera para um trajeto de um dia." },
      nota:     { nome: "Pronto na fábrica, parado sem nota fiscal",
                  conceito: "fila entre setores",
                  texto: "A embalagem termina e a caixa espera a nota fiscal, que o administrativo emite em lote no fim do dia. Quando a nota sai, a transportadora já passou. Dois dias de espera nascem de uma tarefa de cinco minutos." }
    },

    falas: {
      pedido:   ["O 4471 no quadro: entrou dia 3, saiu dia 15. Doze dias.",
                 "Somando o que alguém fez de verdade no aparelho: trinta e oito minutos. Zero vírgula oito por cento do tempo. O resto foi espera."],
      carteira: ["O arquivo da carteira: pedidos vendidos esperando a programação de segunda-feira.",
                 "Vendeu na terça, virou ordem seis dias depois. Ninguém errou. Ninguém fez nada, que é pior."],
      status:   ["O ERP: recebido, em produção, entregue. Três status para doze dias.",
                 "O 4471 ficou 'em produção' enquanto estava numa gaveta. O sistema não mente: ele só não sabe."],
      caderno:  ["Um caderno de capa dura, letra miúda, desde 2018. Cada pedido, cada parada.",
                 "É a única fonte que sabe onde o pedido esperou. E ninguém abre, porque o oficial é o sistema."],
      doca:     ["Caixas prontas na doca. A transportadora passa terça e sexta.",
                 "O que fica pronto na quarta espera dois dias. Em média, três dias de espera para um dia de estrada."],
      nota:     ["Caixa embalada, esperando a nota fiscal, que sai em lote no fim do dia.",
                 "Cinco minutos de tarefa, dois dias de espera, porque quando a nota sai o caminhão já foi."]
    },

    depoimentos: [
      { id: "dep_ep02_cris", quem: "cris", gatilho: "caderno",
        falas: ["Eu sei onde cada pedido parou. Anoto desde 2018.",
                "Perguntam para o sistema, que não sabe, e não perguntam para mim, que sei.",
                "Um dia esse caderno acaba. Eu não sei se compro outro."] }
    ],

    diag: {
      sintoma: ["O pedido leva doze dias, com trinta e oito minutos de trabalho",
                "A fábrica é lenta demais",
                "O cliente é impaciente"],
      causa: ["Ninguém enxerga o fluxo inteiro: cada setor cuida da sua parte e a espera não é de ninguém",
              "Falta gente no administrativo",
              "O ERP é antigo"],
      alavanca: ["Trocar o ERP por um mais moderno",
                 "Mapear o fluxo de ponta a ponta e tirar as maiores esperas",
                 "Contratar um expedidor de pedidos urgentes"],
      corretas: { sintoma: 0, causa: 0, alavanca: 1 }
    },

    objecoes: [
      { texto: "O sistema mostra o status de todo pedido. Se você quer saber onde está o 4471, olha lá.",
        errado: "Olhei. O que o sistema diz do 4471, e onde ele estava de verdade?",
        respostas: [
          { ach: "status", ganho: 40,
            reacao: "'Em produção' por nove dias, quatro deles numa gaveta. Eu confio nesse status para programar a semana." },
          { ach: "caderno", ganho: 20,
            reacao: "Um caderno de 2018 com o que o meu sistema deveria saber. Está bem: o oficial é o que não sabe." }
        ],
        depoimento: { id: "dep_ep02_cris", ganho: 55, rotulo: "O que a Cris disse à câmera",
          reacao: "Ela parou de contar porque ninguém perguntava. Isso não é caderno, é o sistema de verdade, sem cargo e sem salário." } },
      { texto: "Se eu apressar um pedido, atraso todos os outros. Não dá para correr com todo mundo.",
        errado: "Apressar é trabalhar mais rápido, ou é esperar menos?",
        respostas: [
          { ach: "pedido", ganho: 35,
            reacao: "Doze dias, trinta e oito minutos de trabalho. Não é correr com ninguém: é tirar a espera, que não custa suor de ninguém." },
          { ach: "carteira", ganho: 25,
            reacao: "Seis dias no arquivo antes de eu programar. Isso eu resolvo programando todo dia, não trabalhando mais." }
        ] },
      { texto: "Depois que sai da fábrica não é mais comigo. Doca e nota fiscal são de outro setor.",
        errado: "O cliente que espera na doca sabe de qual setor é a espera?",
        respostas: [
          { ach: "doca", ganho: 30,
            reacao: "Três dias na doca por causa de terça e sexta. O aparelho pronto vale o mesmo que o aparelho parado, e ninguém mede." },
          { ach: "nota", ganho: 30,
            reacao: "Cinco minutos de nota fiscal segurando a caixa por dois dias. Não é de setor nenhum, e é por isso que ninguém tirou." }
        ] }
    ],

    orcamento: { reais: 15000, horas: 30 },
    mudancas: [
      { id: "vsm", nome: "Mapa do fluxo de valor na parede, feito com os cinco setores",
        custo: { reais: 500, horas: 12 }, aula: 2, bom: true,
        visivel: "As doze etapas do pedido e as esperas entre elas, à vista, com o dono de cada uma",
        efeitos: { lead: -1 } },
      { id: "entrada", nome: "Pedido vendido vira ordem no mesmo dia",
        custo: { reais: 0, horas: 8 }, aula: 2, bom: true,
        visivel: "A programação passa a ser diária: os seis dias no arquivo viram um",
        efeitos: { lead: -1, otif: +2 } },
      { id: "coleta", nome: "Coleta diária da transportadora e nota fiscal na hora",
        custo: { reais: 4000, horas: 4 }, aula: 2, bom: true,
        visivel: "A doca esvazia todo dia, e a caixa sai com a nota",
        efeitos: { lead: -0.5, otif: +1 } },
      { id: "rastreio", nome: "Sistema de rastreamento com quarenta status por pedido",
        custo: { reais: 9000, horas: 10 }, aula: 2, bom: false,
        visivel: "Qualquer um vê onde cada pedido está, em tempo real",
        efeitos: { lead: -0.5 },
        invisivel: { texto: "Ninguém atualiza quarenta status. O sistema passou a dizer 'em produção' com mais detalhe, e o caderno da Cris continuou sendo a verdade. Sobrou uma hora por dia de apontamento.",
                     efeitos: { lucro: -2 } } },
      { id: "expedidor", nome: "Contratar um expedidor de pedidos urgentes",
        custo: { reais: 6000, horas: 2 }, aula: 2, bom: false,
        visivel: "Os pedidos urgentes passam na frente",
        efeitos: { lead: -1 },
        invisivel: { texto: "Todo pedido virou urgente. O expedidor fura a fila para um cliente e atrasa três; a espera não sumiu, mudou de dono.",
                     efeitos: { otif: -3, lead: +1 } } },
      { id: "cobranca", nome: "Reunião diária de cobrança dos pedidos atrasados",
        custo: { reais: 0, horas: 15 }, aula: 2, bom: false,
        visivel: "Todo atraso é discutido na hora, com todo mundo na sala",
        efeitos: { lead: -0.5 },
        invisivel: { texto: "Uma hora por dia de seis pessoas explicando o atraso, em vez de tirar a espera. O fluxo continuou igual, com mais reunião.",
                     efeitos: { lucro: -3 } } }
    ],

    mapas: {
      pcp: {
        sala: "ep02_pcp",
        linhas: [
          "###################",
          "#..QQQ.......F....#",
          "#.................#",
          "#..MM....MM....bb.#",
          "#.................#",
          "#..PPP............#",
          "#.................#",
          "#........MM.......#",
          "#.................#",
          "#....p.......@....#",
          "###################"
        ],
        objetos: [
          { id: "quadro_ind", x: 3, y: 1 }, { id: "flip", x: 13, y: 1 },
          { id: "prateleira", x: 3, y: 5 }
        ],
        legenda: {
          ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
          "M": { tile: "mesa_pc", solido: true }, "b": { tile: "baia", solido: true },
          "Q": { tile: "carpete", solido: true, rasteiro: true },
          "P": { tile: "carpete", solido: true, rasteiro: true },
          "F": { tile: "carpete", solido: true, rasteiro: true },
          "p": { tile: "porta_vidro", solido: true }, "@": { tile: "porta_vidro", solido: true }
        },
        spawn: { x: 9, y: 8 },
        local: "🗂️ UAI-FI · PCP e administrativo",
        luz: { cor: "#ffe9c9", alpha: 0.10 },
        musica: "escritorio",
        pontos: [
          { x: 4, y: 1, id: "pedido", rotulo: "Quadro dos pedidos" },
          { x: 4, y: 5, id: "carteira", rotulo: "Arquivo da carteira" },
          { x: 3, y: 3, id: "status", rotulo: "O ERP" },
          { x: 10, y: 7, id: "caderno", rotulo: "Mesa da Cris" },
          { x: 5, y: 9, id: "porta_doca", rotulo: "Corredor da expedição" },
          { x: 13, y: 9, id: "saida", rotulo: "Voltar à sala de reuniões" }
        ],
        npcs: [
          { x: 9, y: 4, elenco: "nayara", dir: 0 },
          { x: 11, y: 8, elenco: "cris", dir: 3,
            falas: ["Você é a terceira pessoa que vem perguntar do 4471. Eu sei onde ele ficou. Está no caderno.",
                    "Mas pergunta para o sistema primeiro. Todo mundo pergunta para o sistema primeiro."],
            depois: { achado: "caderno",
              falas: ["Viu o caderno? Agora você sabe o que o sistema não sabe. Bem-vindo ao clube, que tem uma pessoa."] } },
          { x: 15, y: 4, elenco: "kaua", dir: 0,
            falas: ["Eu perguntei por que o pedido demora doze dias se a fábrica leva cinco.",
                    "Me mandaram perguntar para o PCP. O PCP me mandou perguntar para o comercial. Eu parei."] }
        ],
        chegada: {
          mensagem: ["Onze dias de espera num pedido de trinta e oito minutos de trabalho. Alguém sabe onde ele ficou, e não é o sistema.",
                     "Seis coisas para anotar, duas delas lá na expedição."],
          humor: "pensativo"
        }
      },
      doca: {
        sala: "ep02_doca",
        linhas: [
          "##################",
          "#................#",
          "#..AA..AA..AA....#",
          "#..AA..AA..AA....#",
          "#................#",
          "#......BBB.......#",
          "#................#",
          "#..AA......AA....#",
          "#..AA......AA....#",
          "#.......p........#",
          "##################"
        ],
        objetos: [
          { id: "palete", x: 3, y: 2 }, { id: "palete", x: 7, y: 2 }, { id: "palete", x: 11, y: 2 },
          { id: "bancada", x: 7, y: 5 },
          { id: "palete", x: 3, y: 7 }, { id: "palete", x: 11, y: 7 }
        ],
        legenda: {
          ".": { tile: "piso_epoxi" }, "#": { tile: "parede", solido: true },
          "A": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "B": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "p": { tile: "porta_vidro", solido: true }
        },
        spawn: { x: 8, y: 8 },
        local: "🚚 UAI-FI · doca de expedição",
        luz: { cor: "#e8dcc4", alpha: 0.08 },
        musica: "fabrica",
        pontos: [
          { x: 7, y: 2, id: "doca", rotulo: "Caixas na doca" },
          { x: 8, y: 5, id: "nota", rotulo: "Bancada da nota fiscal" },
          { x: 8, y: 9, id: "porta_pcp", rotulo: "Voltar ao escritório" }
        ],
        npcs: [
          { x: 13, y: 5, id: "rui", nome: "Rui", tag: "Expedição", sprite: "gp_rui", avatar: RUI, dir: 1,
            falas: ["Terça e sexta. Terça e sexta. Faz oito anos que é terça e sexta.",
                    "Caixa pronta na quarta dorme aqui dois dias. Eu já disse. Ninguém decide isso, então ninguém muda."] }
        ]
      }
    },
    inicio: "pcp",

    donoFalas: {
      incompleto: "Você anotou {n} de {total} coisas. Anda o fluxo inteiro, inclusive a expedição, antes de me dizer onde o pedido parou.",
      diag: ["Certo, você andou o caminho do pedido. Então me diz na ordem: o que o número mostra, o que produz esse número, e onde dá para mexer."],
      posDiag: ["A espera não é de ninguém. Foi isso que você viu, não foi.",
                "Você tem quinze mil reais e trinta horas da equipe nesta semana. Monta o plano e me apresenta, e já aviso que eu não gosto de mudar a programação."]
    },
    perdeu: "A Nayara não cedeu. Você mostrou o que o pedido fez, mas não onde ele PAROU. Tenta de novo com a espera na mão, não com a opinião.",

    epilogo: {
      mudou: "Na quarta o mapa do fluxo estava na parede do corredor, com doze etapas e as esperas em vermelho. O pedido vendido de manhã virou ordem à tarde, a transportadora passou todo dia e a nota saiu junto com a caixa. O pedido seguinte levou nove dias, e a Cris escreveu 'nove' no caderno, sublinhado.",
      consequencia: "Tirar a espera do escritório fez a fábrica ficar visível: o pedido chega ao chão em um dia e encontra uma montanha de placas na frente do teste de RF. A próxima espera tem endereço, e o Waguinho já sabe que você vai aparecer.",
      semMudanca: { texto: "Mais um pedido de doze dias. O cliente ligou, a Cris anotou, o sistema disse 'em produção'. Ninguém mentiu, e ninguém sabia.",
                    efeitos: { otif: -1 } }
    },

    tag: {
      fundo: "recepcao",
      falas: [
        { quem: { nome: "Cris Balbino", tag: "à câmera", elenco: "cris" }, texto: "Botaram o meu caderno na parede. Chamaram de mapa de fluxo de valor." },
        { quem: { nome: "Cris Balbino", tag: "à câmera", elenco: "cris" }, texto: "É o caderno. Com desenho." },
        { quem: { nome: "Cris Balbino", tag: "à câmera", elenco: "cris" }, texto: "Eu comprei outro caderno." }
      ]
    }
  });
})(window);
