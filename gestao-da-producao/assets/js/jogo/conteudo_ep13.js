/* ============================================================
   UAI-FI, conteudo_ep13.js
   EPISÓDIO 13 (Aula 13): a placa que não chegou.

   Logística e cadeia de suprimentos: reposição e resiliência. A greve
   no porto segura os contêineres da placa nua, que vem de uma fonte
   única. A conta da aula é tempo de sobrevivência contra tempo de
   recuperação: 2.800 placas ÷ 200 por dia = 14 dias, contra 30 dias de
   greve; faltam 16 dias, 3.200 aparelhos, R$ 480 mil de margem.
   Números do JOGO-UAI-FI.md (seção 5: placa nua, lead time de 45 dias,
   ponto de pedido 10.800, EOQ 1.893; seção 13: o episódio 13).

   O placar já bate a meta no fim do episódio 12. Este episódio não tem
   indicador novo: ele DEFENDE o placar contra um choque de fora do muro.
   O plano bom segura a entrega no prazo e cobra um pouco do lucro (a
   placa nacional é mais cara); os planos ruins derrubam giro, lucro ou
   entrega abaixo da meta, e é isso que a sexta-feira mostra.

   Os mapas são os do almoxarifado e do Compras do episódio 7, com as
   mesmas grades: as salas pintadas servem às duas pautas.
   ============================================================ */
(function (w) {
  "use strict";

  function mil(v) { return String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, "."); }

  w.Episodio.montar({
    id: "ep13", aula: 13, alvo: "otif",
    titulo: "Episódio 13: a placa que não chegou",
    setor: "UAI-FI · almoxarifado e compras",
    setorCurto: "a reposição",
    resumo: "Greve no porto, placa de fonte única e catorze dias de prateleira.",
    conceito: "reposição, estoque de segurança e resiliência da cadeia",
    dono: "otavio",

    coldOpen: {
      fundo: "reuniao",
      falas: [
        { quem: "chefe", humor: "empolgado",
          texto: "Reunião das nove! Notícia boa: o porto de Santos entrou em greve." },
        { quem: "chefe", humor: "feliz",
          texto: "Boa porque agora a gente descobre se a nossa cadeia aguenta. Teste de verdade, sem simulação." },
        { quem: "otavio", texto: "A placa nua vem toda do mesmo fornecedor, em Shenzhen. Os contêineres do mês estão parados no cais." },
        { quem: "cris", texto: "A última greve no porto durou trinta dias. Está no caderno." },
        { quem: "chefe", humor: "surpreso", texto: "Trinta dias. E quantos dias a gente aguenta?" },
        { quem: "chefe", humor: "neutro",
          texto: "Vai no almoxarifado com a Marli e depois no Compras com o Otávio. Me traz o número de dias, não a opinião." }
      ]
    },

    achados: {
      sobrevive: { nome: "Catorze dias de placa contra trinta de greve",
                   conceito: "tempo de sobrevivência e tempo de recuperação",
                   texto: "A Marli contou as placas nuas na prateleira. Pela conta da Aula 13, tempo de sobrevivência = estoque disponível ÷ consumo = 2.800 ÷ 200 por dia = 14 dias. A greve anterior durou 30 dias, o tempo de recuperação da rota. Faltam 16 dias de placa: 16 × 200 = 3.200 aparelhos sem montar, 3.200 × R$ 150 = R$ 480.000 de margem.",
                   bancada: {
                     titulo: "Quanto tempo a placa aguenta", conceito: "Estoque para interrupção de fornecimento",
                     aviso: "Placa nua: 2.800 em estoque, 200 por dia de consumo. A greve anterior durou 30 dias.",
                     refs: ["Aula 13"],
                     etapas: [
                       { tipo: "regua", varia: { instrucao: "E se a greve durar 20 dias? Qual é o menor estoque que segura a linha?", pista: "a linha consome 200 placas por dia.", aceita: [4000, 4000], alvo: 4000, linha: [20, "greve: 20 dias"], antes: "A placa acaba antes do fim da greve.", depois: "Passa dos 20 dias. É capital parado a mais.", certo: "4.000 placas, ainda acima das 2.800 de hoje, que duram 14 dias." }, instrucao: "Qual é o menor estoque que atravessa uma greve de 30 dias sem parar a linha?",
                         rotulo: "Placas em estoque", un: "placas", min: 1000, max: 8000, passo: 200, inicio: 2800, casas: 0, aceita: [6000, 6000], alvo: 6000,
                         pista: "a linha consome 200 por dia, durante 30 dias.",
                         leitura: function (q) { return mil(q) + " ÷ 200 por dia = " + w.Bancada.num(q / 200) + " dias"; },
                         desenhar: function (q) {
                           return w.Bancada.grafico({ x: [1000, 8000], y: [0, 40], mx: [1000, 2000, 4000, 6000, 8000], my: [0, 10, 20, 30, 40], ex: "placas em estoque", ey: "dias de sobrevivência",
                             f: function (x) { return x / 200; }, v: q, linhas: [{ y: 30, t: "greve: 30 dias" }], alt: "Dias de sobrevivência crescendo com o estoque", leitura: this.leitura(q) });
                         },
                         retorno: function (q) { return q < 6000 ? "A placa acaba antes do fim da greve: " + (q === 5800 ? "falta 1 dia." : "faltam " + w.Bancada.num(30 - q / 200) + " dias.") : "Passa dos 30 dias. É capital parado a mais."; },
                         certo: function () { return "6.000 placas, mais que o dobro das 2.800 de hoje. Estoque compra tempo, e custa caro. Há outro caminho?"; } },
                       { tipo: "escolher", instrucao: "A placa dura 14 dias. A segunda origem entrega em 10, mas a qualificação, obrigatória, leva 3 semanas. Começando hoje, chega a tempo?",
                         pista: "primeiro qualifica, depois entrega. Some.",
                         opcoes: [
                           { t: "Sim: 10 dias é menos que 14", retorno: "O pedido só pode sair depois da qualificação. Faltou somar as 3 semanas." },
                           { t: "Não: 21 + 10 dias passam dos 14", certo: true, retorno: "Isso. São 31 dias contra 14. Segunda origem se qualifica antes da crise, quando parece que não precisa." },
                           { t: "Sim, se qualificar depois de receber", retorno: "Aí ela entra na linha sem prova. Uma placa não qualificada pode falhar só no cliente." }
                         ] }
                     ],
                     registro: function () { return "14 dias de placa contra 30 de greve. Atravessá-la só com estoque pediria 6.000 placas; a segunda origem, qualificada hoje, chega no dia 31."; }
                   } },
      fonteunica: { nome: "Uma placa, um fornecedor, um porto",
                    conceito: "exposição comum na cadeia",
                    texto: "O DUO, o PRO 6 e o PING usam a mesma placa nua de seis camadas, e ela vem de um único fornecedor, pelo mesmo porto. Os três produtos param juntos. Trocar de despachante não muda nada: a rota é a mesma." },
      chicote:   { nome: "Pedidos que oscilam mais que as vendas",
                   conceito: "efeito chicote",
                   texto: "As vendas andam perto de quatro mil e duzentos por mês. Os pedidos de placa, não: a cada boato de greve o Otávio dobra o pedido, e depois fica dois meses sem pedir. O fornecedor vê os pedidos, não as vendas, e planeja a capacidade dele pelo chicote." },
      nacional:  { nome: "A amostra de Manaus que ninguém qualificou",
                   conceito: "segunda origem qualificada",
                   texto: "Uma caixa de amostras de placa de um fabricante de Manaus: prazo de dez dias, cinco reais a mais por placa. Chegou em 2024 e nunca passou pela qualificação, que leva três semanas. Qualificar é trabalho de antes da crise; durante, já é tarde." },
      aereo:     { nome: "A cotação do frete aéreo",
                   conceito: "custo de servir",
                   texto: "Trazer a placa de avião corta o prazo de quarenta e cinco para sete dias, a um frete que come quase toda a margem do aparelho. Serve de ponte numa emergência curta. Como regra de compra, transforma cada aparelho vendido em prejuízo." },
      gatilho:   { nome: "O aviso estava no jornal dez dias antes",
                   conceito: "plano de contingência com gatilho",
                   texto: "A greve foi anunciada dez dias antes de começar. Ninguém na UAI-FI acompanha o porto, o fornecedor ou o que está em trânsito, e ninguém tem autoridade escrita para acionar uma segunda origem. O sinal existia; faltavam o dono e o gatilho." }
    },

    falas: {
      sobrevive:  ["A ficha da Marli na prateleira dos itens A: duas mil e oitocentas placas nuas, contadas ontem.",
                   "Duzentas por dia de consumo. Catorze dias. A greve anterior durou trinta."],
      fonteunica: ["Na bancada, a ficha da placa: um fornecedor, um porto, três produtos.",
                   "Se a placa não chega, para o DUO, para o PRO 6 e para o PING. Juntos."],
      chicote:    ["Os pedidos de placa do ano no palete de etiquetas: dobrados em abril, zero em maio e junho, dobrados em julho.",
                   "As vendas no mesmo período mal se mexeram. Quem oscila é o pedido, não o cliente."],
      nacional:   ["Na prateleira do fundo, uma caixa lacrada: amostras de placa de Manaus, 2024.",
                   "Dez dias de prazo, cinco reais a mais. Nunca qualificada."],
      aereo:      ["No quadro do Compras, a cotação do frete aéreo, com um ponto de exclamação a caneta.",
                   "Sete dias em vez de quarenta e cinco. O frete leva quase toda a margem do aparelho."],
      gatilho:    ["No flip chart, a notícia da greve recortada do jornal, com a data de dez dias atrás.",
                   "O aviso chegou. Ninguém era dono de ler, e ninguém podia acionar nada."]
    },

    depoimentos: [
      { id: "dep_ep13_otavio", quem: "otavio", gatilho: "chicote",
        aviso: { texto: "O Otávio pediu a câmera. Disse que é sobre os pedidos. Deixa ele falar antes da reunião.", humor: "pensativo" },
        falas: ["Quando ouço boato de greve, eu dobro o pedido. Todo comprador faz isso.",
                "Em 2021 faltou chip, e a culpa foi minha, na frente da diretoria inteira.",
                "Desde então, boato para mim é pedido. Ninguém nunca me deu outro jeito de me proteger."] }
    ],

    diag: {
      sintoma: ["A greve no porto pode parar a fábrica inteira em catorze dias",
                "O Otávio compra mal",
                "O porto de Santos é ineficiente"],
      causa: ["A placa vem de uma fonte única, por uma rota única, e o estoque cobre menos dias que o tempo de recuperação",
              "Falta frete aéreo no contrato",
              "O estoque de segurança é pequeno para todos os itens"],
      alavanca: ["Estoque de três meses de todos os componentes",
                 "Frete aéreo em toda compra de placa",
                 "Segunda origem qualificada, gatilho de contingência e pedido no ritmo do consumo"],
      corretas: { sintoma: 0, causa: 0, alavanca: 2 }
    },

    objecoes: [
      { texto: "Se faltar placa, eu trago de avião. Problema resolvido.",
        errado: "Resolvido a que preço, e por quantas vezes?",
        respostas: [
          { ach: "aereo", ganho: 35,
            reacao: "O frete leva quase toda a margem do aparelho. É ponte de uma semana, não política de compra. Isso eu sei fazer conta." }
        ],
        depoimento: { id: "dep_ep13_otavio", ganho: 55, rotulo: "O que o Otávio disse à câmera",
          reacao: "Eu disse isso à câmera, né. Eu dobro o pedido porque tenho medo da bronca de 2021. Se a empresa me der um gatilho escrito e uma segunda fonte, eu paro de comprar por medo." } },
      { texto: "Fornecedor único dá o melhor preço. Dividir a compra é pagar mais caro.",
        errado: "O melhor preço por placa, ou por aparelho entregue?",
        respostas: [
          { ach: "fonteunica", ganho: 30,
            reacao: "Uma fonte, um porto, três produtos parados juntos. O preço da placa é ótimo nos meses em que ela chega." },
          { ach: "sobrevive", ganho: 30,
            reacao: "Catorze dias de placa contra trinta de greve. Três mil e duzentos aparelhos sem montar. Os cinco reais da placa de Manaus somem perto disso." }
        ] },
      { texto: "Eu sempre antecipo o pedido quando escuto boato. É me proteger, e proteger a fábrica.",
        errado: "Proteger quem, e por quanto tempo?",
        respostas: [
          { ach: "chicote", ganho: 30,
            reacao: "Pedido dobrado em abril, zero em maio e junho. O fornecedor planeja pelo meu medo, e eu ainda reclamo do prazo dele." },
          { ach: "nacional", ganho: 25,
            reacao: "A amostra de Manaus está lacrada desde 2024. Três semanas de qualificação, e eu teria tido para onde correr." },
          { ach: "gatilho", ganho: 25,
            reacao: "Dez dias de aviso no jornal. Se alguém fosse dono de ler e pudesse acionar a segunda fonte, a greve chegava com plano pronto." }
        ] }
    ],

    orcamento: { reais: 45000, horas: 40 },
    mudancas: [
      { id: "manaus", nome: "Qualificar a placa de Manaus como segunda origem, com vinte por cento do volume",
        custo: { reais: 35000, horas: 14 }, aula: 13, bom: true,
        visivel: "Uma fonte nacional com prazo de dez dias, já aprovada, recebendo um quinto dos pedidos",
        efeitos: { otif: +3, lucro: -4.2 } },
      { id: "gatilho", nome: "Mapa de risco da placa com gatilho escrito: quem vigia, que sinal, que ação",
        custo: { reais: 3000, horas: 10 }, aula: 13, bom: true,
        visivel: "O aviso do porto vira ordem de acionar Manaus no mesmo dia",
        efeitos: { otif: +2 } },
      { id: "ritmo", nome: "Pedido no ritmo do consumo, com a previsão e o saldo compartilhados com o fornecedor",
        custo: { reais: 2000, horas: 12 }, aula: 13, bom: true,
        visivel: "O fornecedor passa a ver as vendas, não o medo do comprador",
        efeitos: { giro: +0.3 } },
      { id: "tresmeses", nome: "Estoque de três meses de todos os componentes da classe A",
        custo: { reais: 8000, horas: 10 }, aula: 13, bom: false,
        visivel: "Ninguém mais fica sem peça",
        efeitos: { otif: +4 },
        invisivel: { texto: "Três meses de tudo na prateleira: o giro despencou, o caixa que o episódio 7 tinha soltado voltou para o almoxarifado, e a placa continuou vindo do mesmo porto.",
                     efeitos: { giro: -2.6, lucro: -6 } } },
      { id: "aviao", nome: "Frete aéreo em toda compra de placa",
        custo: { reais: 30000, horas: 4 }, aula: 13, bom: false,
        visivel: "O prazo da placa cai de quarenta e cinco para sete dias",
        efeitos: { otif: +3 },
        invisivel: { texto: "Sete dias de prazo e quase toda a margem de cada aparelho no frete. A entrega no prazo subiu, e o lucro foi embora pelo aeroporto.",
                     efeitos: { lucro: -18 } } },
      { id: "barata", nome: "Trocar para um fornecedor asiático mais barato, também fonte única",
        custo: { reais: 0, horas: 8 }, aula: 13, bom: false,
        visivel: "Três reais a menos por placa",
        efeitos: { lucro: +2.5 },
        invisivel: { texto: "Outro fornecedor, o mesmo porto, a mesma fonte única. Na greve seguinte a linha parou de novo, só que mais barata.",
                     efeitos: { otif: -14 } } }
    ],

    mapas: {
      almox: {
        sala: "ep07_almox",
        linhas: [
          "####################",
          "#..PPP..PPP..PPP...#",
          "#..................#",
          "#..PPP..PPP..PPP...#",
          "#..................#",
          "#..AA..AA....BBB...#",
          "#..AA..AA..........#",
          "#..................#",
          "#..PPP.......AA....#",
          "#............AA....#",
          "#.....p..........@.#",
          "####################"
        ],
        objetos: [
          { id: "prateleira", x: 3, y: 1 }, { id: "prateleira", x: 8, y: 1 }, { id: "prateleira", x: 13, y: 1 },
          { id: "prateleira", x: 3, y: 3 }, { id: "prateleira", x: 8, y: 3 }, { id: "prateleira", x: 13, y: 3 },
          { id: "palete", x: 3, y: 5 }, { id: "palete", x: 7, y: 5 }, { id: "bancada", x: 13, y: 5 },
          { id: "prateleira", x: 3, y: 8 }, { id: "palete", x: 13, y: 8 }
        ],
        legenda: {
          ".": { tile: "piso_epoxi" }, "#": { tile: "parede", solido: true },
          "P": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "A": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "B": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "p": { tile: "porta_vidro", solido: true }, "@": { tile: "porta_vidro", solido: true }
        },
        spawn: { x: 10, y: 9 },
        local: "🏷️ UAI-FI · almoxarifado",
        luz: { cor: "#e8dcc4", alpha: 0.08 },
        musica: "fabrica",
        pontos: [
          { x: 8, y: 1, id: "sobrevive", rotulo: "A ficha das placas nuas" },
          { x: 13, y: 5, id: "fonteunica", rotulo: "Ficha da placa: uma fonte" },
          { x: 3, y: 5, id: "chicote", rotulo: "Etiquetas dos pedidos do ano" },
          { x: 3, y: 8, id: "nacional", rotulo: "Amostras de Manaus" },
          { x: 6, y: 10, id: "porta_compras", rotulo: "Corredor do Compras" },
          { x: 17, y: 10, id: "saida", rotulo: "Voltar à sala de reuniões" }
        ],
        npcs: [
          { x: 10, y: 6, elenco: "marli", dir: 0,
            falas: ["Duas mil e oitocentas placas. Contei ontem, contei hoje. Não vai aparecer mais nenhuma de tanto contar.",
                    "Na greve de antes, a gente varreu a prateleira no vigésimo dia. Eu lembro do barulho da linha parando."],
            depois: { achado: "sobrevive",
              falas: ["Catorze dias, você fez a conta. Eu faço essa conta toda manhã, de cabeça, desde que começou a greve."] } },
          { x: 16, y: 4, elenco: "kaua", dir: 1,
            falas: ["Eu perguntei de onde vem a placa. Disseram Shenzhen. Perguntei de onde mais. Ficou um silêncio.",
                    "Anotei no meu caderno: 'de onde mais?'. Sublinhei duas vezes."] }
        ],
        chegada: {
          mensagem: ["A greve começou ontem. A Marli sabe quantas placas tem, e o Otávio sabe de onde elas vêm. Ninguém juntou as duas coisas ainda.",
                     "Seis coisas para anotar: quatro aqui e duas no Compras, pelo corredor."],
          humor: "pensativo"
        }
      },
      compras: {
        sala: "ep07_compras",
        linhas: [
          "################",
          "#.QQQ.....F....#",
          "#..............#",
          "#..MM....MM....#",
          "#..............#",
          "#..PPP.........#",
          "#..............#",
          "#..............#",
          "#......p.......#",
          "################"
        ],
        objetos: [
          { id: "quadro_ind", x: 2, y: 1 }, { id: "flip", x: 10, y: 1 },
          { id: "prateleira", x: 3, y: 5 }
        ],
        legenda: {
          ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
          "M": { tile: "mesa_pc", solido: true },
          "Q": { tile: "carpete", solido: true, rasteiro: true },
          "P": { tile: "carpete", solido: true, rasteiro: true },
          "F": { tile: "carpete", solido: true, rasteiro: true },
          "p": { tile: "porta_vidro", solido: true }
        },
        spawn: { x: 7, y: 7 },
        local: "🧾 UAI-FI · compras",
        luz: { cor: "#ffe9c9", alpha: 0.10 },
        musica: "escritorio",
        pontos: [
          { x: 3, y: 3, id: "aereo", rotulo: "Cotação do frete aéreo" },
          { x: 10, y: 1, id: "gatilho", rotulo: "A notícia da greve" },
          { x: 7, y: 8, id: "porta_almox", rotulo: "Voltar ao almoxarifado" }
        ],
        npcs: [
          { x: 6, y: 4, elenco: "otavio", dir: 0 },
          { x: 12, y: 6, elenco: "cris", dir: 1,
            falas: ["Greve de 2019: vinte e dois dias. Greve de 2023: trinta. Está tudo no caderno, com a data em que a linha parou.",
                    "A data em que a notícia saiu no jornal também está. Dez dias antes, nas duas vezes."] }
        ]
      }
    },
    inicio: "almox",

    donoFalas: {
      incompleto: "Você anotou {n} de {total}. Antes de me dizer como eu devo comprar, conta quantos dias a gente aguenta e de onde mais a placa poderia vir.",
      diag: ["Certo. Me diz na ordem: o que o número mostra, o que produz esse número, e onde dá para mexer sem eu ficar com a prateleira cheia de medo."],
      posDiag: ["Segunda fonte, gatilho e pedido no ritmo do consumo. Eu nunca tive autorização para nenhuma das três.",
                "Você tem quarenta e cinco mil reais e quarenta horas. Monta o plano. Se tiver 'avião em toda compra', eu mando a Cláudia te explicar o frete."]
    },
    perdeu: "O Otávio não cedeu. Ele compra por medo da bronca, e você não mostrou para onde ele corre quando a placa não vem. Tenta de novo com os dias de sobrevivência e a fonte de Manaus.",

    epilogo: {
      mudou: "Na terça a placa de Manaus entrou na qualificação, e na terceira semana da greve ela já respondia por um quinto dos pedidos. O mapa de risco da placa ganhou dono e gatilho escritos na parede do Compras, e o fornecedor passou a receber a previsão e o saldo toda segunda, em vez dos pedidos dobrados.",
      consequencia: "A greve durou vinte e oito dias e a linha não parou. A placa nacional custa cinco reais a mais em um quinto do volume, e a Cláudia perguntou por quê; a resposta coube numa linha: catorze dias de sobrevivência contra trinta de recuperação. O Otávio, pela primeira vez, não dobrou o pedido no boato seguinte.",
      semMudanca: { texto: "A greve durou trinta dias. No décimo quinto a prateleira da placa zerou e a linha parou junto: DUO, PRO 6 e PING. O Otávio dobrou o pedido, que ficou no mesmo porto.",
                    efeitos: { otif: -10, lucro: -8 } }
    },

    tag: {
      fundo: "fabrica",
      falas: [
        { quem: { nome: "Otávio Ramalho", tag: "à câmera", elenco: "otavio" }, texto: "Saiu um boato de greve nos caminhoneiros hoje." },
        { quem: { nome: "Otávio Ramalho", tag: "à câmera", elenco: "otavio" }, texto: "Eu não dobrei o pedido. Olhei o gatilho na parede. Não era o caso." },
        { quem: { nome: "Otávio Ramalho", tag: "à câmera", elenco: "otavio" }, texto: "Eu tremi um pouco. Mas não dobrei." }
      ]
    }
  });
})(window);
