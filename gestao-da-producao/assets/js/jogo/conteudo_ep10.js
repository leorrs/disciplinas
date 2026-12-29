/* ============================================================
   UAI-FI, conteudo_ep10.js
   EPISÓDIO 10 (Aula 10): o pedido grande, abaixo do preço cheio.

   Decisão pelo custo cheio rateado, que é uma média, em vez de margem
   de contribuição e capacidade do gargalo. Números do JOGO-UAI-FI.md
   (seção 7: preço 340, custo variável 190, margem 150, custo fixo
   390.000, ponto de equilíbrio 2.600, lucro 177 mil para 240 mil;
   seção 1: em janeiro e fevereiro sobram 1.050 de capacidade por mês).
   ============================================================ */
(function (w) {
  "use strict";

  var PAULA = { corpo: "B", pele: 2, cabelo: { estilo: 9, cor: 3 }, roupa: "social", brinco: true };

  /* lucro do mês em R$ mil: margem de R$ 150 por aparelho menos o custo fixo de R$ 390 mil */
  function lucro(q) { return q * 0.15 - 390; }
  function mil(v) { return String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, "."); }

  w.Episodio.montar({
    id: "ep10", aula: 10, alvo: "lucro",
    titulo: "Episódio 10: o pedido abaixo do preço cheio",
    setor: "UAI-FI · controladoria",
    setorCurto: "a decisão de preço",
    resumo: "Três números para o mesmo aparelho, e a diferença entre custo cheio e margem.",
    conceito: "custo fixo e variável, margem de contribuição, ponto de equilíbrio e payback",
    dono: "claudia",

    coldOpen: {
      fundo: "reuniao",
      falas: [
        { quem: "chefe", humor: "empolgado",
          texto: "Reunião das nove! Hoje: dinheiro. Dinheiro é como oxigênio. Ninguém pensa nele até faltar." },
        { quem: "chefe", humor: "feliz",
          texto: "Chegou uma proposta de um distribuidor: quinhentos aparelhos por mês a duzentos e sessenta reais. A Cláudia disse não." },
        { quem: "claudia", texto: "Abaixo do custo cheio. Duzentos e oitenta e três." },
        { quem: "chefe", humor: "surpreso", texto: "Duzentos e oitenta e três. Eu achava que o aparelho custava cento e cinquenta." },
        { quem: "chefe", humor: "neutro",
          texto: "Vai lá na controladoria e descobre quanto custa um aparelho. Eu quero UM número, e aposto que você volta com três." }
      ]
    },

    achados: {
      custocheio: { nome: "Custo cheio: duzentos e oitenta e três reais",
                    conceito: "custo fixo rateado",
                    texto: "A planilha da Cláudia: cento e noventa de custo variável mais trezentos e noventa mil de custo fixo divididos por quatro mil e duzentos aparelhos. Duzentos e oitenta e três. Abaixo disso, a planilha escreve 'prejuízo'. O rateio é uma média, não um custo." },
      margem:     { nome: "Margem de contribuição: cento e cinquenta por aparelho",
                    conceito: "margem de contribuição",
                    texto: "Trezentos e quarenta de preço menos cento e noventa de custo variável: cento e cinquenta reais por aparelho, quarenta e quatro por cento. É o que cada aparelho a mais deixa na empresa, porque o custo fixo já está pago pelos que a fábrica já vende." },
      pe:         { nome: "Ponto de equilíbrio em dois mil e seiscentos",
                    conceito: "ponto de equilíbrio",
                    texto: "Pela conta da Aula 10, margem de contribuição = preço − custo variável = 340 − 190 = R$ 150, e ponto de equilíbrio = custo fixo ÷ margem = 390.000 ÷ 150 = 2.600 aparelhos por mês. A partir daí, cada aparelho é cento e cinquenta reais de lucro. A fábrica passa disso todo mês desde março.",
                    bancada: {
                      titulo: "Onde o lucro começa", conceito: "Ponto de equilíbrio",
                      aviso: "Preço de R$ 340, custo variável de R$ 190 e custo fixo de R$ 390 mil por mês.",
                      refs: ["Aula 10"],
                      etapas: [
                        { tipo: "regua", varia: { instrucao: "Agora a meta é um lucro de R$ 60 mil no mês. Quantos aparelhos?", pista: "a margem paga o custo fixo e mais os 60 mil.", aceita: [2990, 3010], alvo: 3000, linha: [60, "lucro de 60 mil"], antes: "Ainda não chega a R$ 60 mil. Venda mais.", depois: "Já passou de R$ 60 mil. Volte um pouco.", certo: "3.000 aparelhos: 450.000 ÷ 150. São só 400 a mais que o ponto de equilíbrio." }, instrucao: "Leve as vendas do mês até a fábrica parar de perder dinheiro.",
                          rotulo: "Aparelhos vendidos no mês", un: "aparelhos", min: 0, max: 4200, passo: 100, inicio: 1000, casas: 0, aceita: [2590, 2610], alvo: 2600,
                          pista: "cada aparelho deixa R$ 150. Quantos pagam R$ 390 mil?",
                          leitura: function (q) { return mil(q) + " × R$ 150 − R$ 390 mil = " + (lucro(q) < 0 ? "−" : "") + "R$ " + w.Bancada.num(Math.abs(lucro(q))) + " mil"; },
                          desenhar: function (q) {
                            return w.Bancada.grafico({ x: [0, 4200], y: [-400, 300], mx: [0, 1000, 2000, 3000, 4000], my: [-400, -200, 0, 200], ex: "aparelhos por mês", ey: "lucro do mês (R$ mil)",
                              f: lucro, v: q, linhas: [{ y: 0, t: "lucro zero" }], alt: "Lucro do mês crescendo com as vendas, de menos 390 mil a mais 240 mil", leitura: this.leitura(q) });
                          },
                          retorno: function (q) { return q < 2600 ? "A margem ainda não paga o custo fixo. Venda mais." : "Aqui já há lucro. Volte até o ponto em que ele começa."; },
                          certo: function () { return "2.600 aparelhos: 390.000 ÷ 150. Daí em diante, cada aparelho a mais deixa R$ 150 inteiros."; } }
                      ],
                      registro: function () { return "Ponto de equilíbrio: 390.000 ÷ 150 = 2.600 aparelhos por mês. Depois dele, a margem vira lucro."; }
                    } },
      gargalo:    { nome: "No pico não sobra; no vale sobram mil e cinquenta",
                    conceito: "capacidade do gargalo na decisão de preço",
                    texto: "Com o teste de RF a oitenta e dois por cento de OEE a fábrica faz quatro mil e duzentos, que é o que vende. De março a dezembro não sobra capacidade. Em janeiro e fevereiro, com a demanda em três mil cento e cinquenta, sobram mil e cinquenta por mês." },
      pedido:     { nome: "A proposta: quinhentos por mês a duzentos e sessenta",
                    conceito: "decisão de aceitar um pedido especial",
                    texto: "Distribuidor, marca própria, contrato de doze meses, quinhentos aparelhos por mês a duzentos e sessenta reais. Abaixo dos duzentos e oitenta e três do custo cheio; acima dos cento e noventa do variável. Setenta reais de margem em cada um, se couber no gargalo.",
                    bancada: {
                      titulo: "Quinhentos a R$ 260", conceito: "Margem de contribuição e gargalo",
                      aviso: "Valores por aparelho. O custo cheio inclui o rateio do custo fixo, que não muda com este pedido. Capacidade: 4.200 por mês, com o teste já melhorado.",
                      refs: ["Aula 10"],
                      etapas: [
                        { tipo: "escolher", desenho: function () {
                            return w.Bancada.barras({ max: 390, un: " reais", itens: [{ t: "Preço normal", v: 340 }, { t: "Custo cheio", v: 283 }, { t: "Proposta", v: 260 }, { t: "Custo variável", v: 190 }],
                              alt: "Preço normal 340, custo cheio 283, proposta 260, custo variável 190 reais" });
                          },
                          instrucao: "Janeiro tem folga de 1.050 aparelhos. Só nesse mês, valeria aceitar 500 a R$ 260?",
                          pista: "que custo só existe se aceitar?",
                          opcoes: [
                            { t: "Não: R$ 260 fica abaixo do custo cheio", retorno: "Os R$ 283 incluem custo fixo, que será pago com ou sem o pedido. Compare com o que muda." },
                            { t: "Sim: cada um deixa R$ 70 e ocupa folga", certo: true, retorno: "Isso: 260 − 190 = 70, e nenhum cliente perde a vez. São R$ 35 mil no mês." },
                            { t: "Sim: volume sempre compensa", retorno: "Abaixo de R$ 190, mais volume daria mais prejuízo." }
                          ] },
                        { tipo: "escolher", instrucao: "O contrato é de doze meses. E em outubro, com o gargalo cheio?",
                          pista: "se o gargalo está cheio, o que deixa de ser feito para caber este?",
                          opcoes: [
                            { t: "Vale igual: continuam os R$ 70", retorno: "Agora cada um ocupa o lugar de um DUO, que deixa R$ 150. Ganha 70 e perde 150." },
                            { t: "Vale se pagarem R$ 283", retorno: "Aí ele deixa R$ 93. O aparelho que saiu do lugar deixava R$ 150." },
                            { t: "Não vale: tira a vez de quem deixa R$ 150", certo: true, retorno: "Isso. O mesmo pedido é bom em janeiro e ruim em outubro. A resposta depende do gargalo, e não da planilha." }
                          ] }
                      ],
                      registro: function () { return "A R$ 260 o pedido deixa R$ 70. Com folga, vale. Com o gargalo cheio, tira um aparelho que deixa R$ 150."; }
                    } },
      payback:    { nome: "Vinte e três mil que viraram sessenta e três mil por mês",
                    conceito: "payback",
                    texto: "A pasta dos projetos negados: o plano do teste de RF, vinte e três mil reais, negado duas vezes por custo. Depois de feito, a fábrica passou a entregar os quatrocentos e vinte que faltavam: sessenta e três mil reais de margem por mês. Payback de onze dias." }
    },

    falas: {
      custocheio: ["A planilha da Cláudia: cento e noventa de variável, mais trezentos e noventa mil de fixo divididos por quatro mil e duzentos.",
                   "Duzentos e oitenta e três por aparelho. Abaixo disso, 'prejuízo'. Só que o rateio é uma média, não um custo."],
      margem:     ["No flip chart: trezentos e quarenta de preço menos cento e noventa de variável. Cento e cinquenta por aparelho.",
                   "Quarenta e quatro por cento de margem. É o que cada aparelho a mais deixa, porque o fixo já está pago."],
      pe:         ["O quadro do ponto de equilíbrio: trezentos e noventa mil divididos por cento e cinquenta. Dois mil e seiscentos por mês.",
                   "A fábrica passa disso desde março. Cada aparelho acima é cento e cinquenta de lucro."],
      gargalo:    ["O painel de capacidade: quatro mil e duzentos por mês com o teste a oitenta e dois por cento. É o que vende.",
                   "De março a dezembro não sobra nada. Em janeiro e fevereiro sobram mil e cinquenta por mês."],
      pedido:     ["A proposta do distribuidor: quinhentos por mês, duzentos e sessenta reais, doze meses, marca própria.",
                   "Abaixo do custo cheio, acima do variável. Setenta reais de margem em cada um. Se couber."],
      payback:    ["A pasta dos projetos negados: o plano do teste de RF, vinte e três mil, negado duas vezes.",
                   "Depois de feito: sessenta e três mil por mês de margem. Payback de onze dias. A pasta é grossa."]
    },

    depoimentos: [
      { id: "dep_ep10_claudia", quem: "claudia", gatilho: "custocheio",
        aviso: { texto: "A Cláudia viu você lendo a planilha dela. Ela tem uma história sobre esse número, e é melhor ouvir agora do que na reunião.", humor: "pensativo" },
        falas: ["Eu corto tudo porque, quando eu não corto, ninguém me pergunta nada. Quando eu corto, me chamam de burra.",
                "Em 2022 eu aprovei um pedido abaixo do custo cheio. Deu prejuízo, porque a fábrica não tinha capacidade e o pedido expulsou os clientes que pagavam mais.",
                "Desde então é 'abaixo de duzentos e oitenta e três, não'. Prefiro burra a culpada."] }
    ],

    diag: {
      sintoma: ["A empresa recusa pedidos com margem positiva e nega projetos pelo custo, não pelo retorno",
                "A Cláudia é pessimista",
                "O cliente quer pagar pouco"],
      causa: ["Decisão pelo custo cheio rateado, que é uma média, em vez de margem de contribuição e capacidade do gargalo",
              "O preço de tabela é alto demais",
              "A fábrica não conhece o próprio custo"],
      alavanca: ["Aceitar todo pedido acima do custo variável",
                 "Decidir por margem e capacidade: aceitar onde sobra, recusar onde expulsa",
                 "Subir o preço de tabela"],
      corretas: { sintoma: 0, causa: 0, alavanca: 1 }
    },

    objecoes: [
      { texto: "Abaixo do custo cheio é prejuízo, ponto. Duzentos e oitenta e três, e a proposta é duzentos e sessenta.",
        errado: "O custo fixo muda se o pedido entrar?",
        respostas: [
          { ach: "margem", ganho: 35,
            reacao: "Cento e cinquenta de margem por aparelho, e o fixo já está pago pelos quatro mil e duzentos. Setenta de margem no pedido novo é setenta a mais, não prejuízo." },
          { ach: "custocheio", ganho: 25,
            reacao: "Duzentos e oitenta e três é o fixo rateado por quatro mil e duzentos. Se entram quinhentos a mais, o rateio cai. O custo cheio é uma média, não um custo. Eu sei disso e uso mesmo assim." }
        ] },
      { texto: "Em 2022 eu aprovei um pedido assim e deu prejuízo. Eu tenho a cicatriz.",
        errado: "O prejuízo de 2022 veio do preço ou da capacidade?",
        respostas: [
          { ach: "gargalo", ganho: 30,
            reacao: "Da capacidade. Em 2022 a fábrica estava no limite e o pedido barato expulsou os clientes de trezentos e quarenta. Se entrar onde sobra, janeiro e fevereiro, não expulsa ninguém." }
        ],
        depoimento: { id: "dep_ep10_claudia", ganho: 55, rotulo: "O que a Cláudia disse à câmera",
          reacao: "Eu disse isso à câmera. Prefiro burra a culpada. Está bem: se a regra for 'só onde sobra capacidade', eu assino, e a culpa é minha do mesmo jeito." } },
      { texto: "Vender barato para um cliente derruba o preço para os outros.",
        errado: "O contrato é com quem, e por quanto tempo?",
        respostas: [
          { ach: "pedido", ganho: 30,
            reacao: "Distribuidor, marca própria, doze meses. Não é o mesmo cliente nem o mesmo preço de tabela. Isso eu deveria ter lido antes de dizer não." },
          { ach: "pe", ganho: 20,
            reacao: "Ponto de equilíbrio em dois mil e seiscentos. A fábrica passou dele em março; cada aparelho a mais é margem, não risco." },
          { ach: "payback", ganho: 20,
            reacao: "Vinte e três mil no teste de RF viraram sessenta e três mil por mês. Onze dias de payback. Eu neguei esse projeto duas vezes por custo." }
        ] }
    ],

    orcamento: { reais: 10000, horas: 24 },
    mudancas: [
      { id: "janeiro", nome: "Aceitar o pedido para janeiro e fevereiro, quando sobram mil e cinquenta por mês",
        custo: { reais: 0, horas: 6 }, aula: 10, bom: true,
        visivel: "Quinhentos aparelhos a mais por mês no vale, a setenta reais de margem",
        efeitos: { lucro: +20 } },
      { id: "margem", nome: "Aprovar preço e projeto por margem de contribuição e capacidade do gargalo, não por custo cheio",
        custo: { reais: 500, horas: 10 }, aula: 10, bom: true,
        visivel: "A planilha de decisão troca o rateio pela margem",
        efeitos: { lucro: +25 } },
      { id: "painel", nome: "Painel de margem por produto, atualizado no fechamento",
        custo: { reais: 3000, horas: 8 }, aula: 10, bom: true,
        visivel: "Cada decisão de preço com o número certo na mesa",
        efeitos: { lucro: +18 } },
      { id: "anotodo", nome: "Aceitar o pedido o ano inteiro, inclusive no pico",
        custo: { reais: 0, horas: 4 }, aula: 10, bom: false,
        visivel: "Seis mil aparelhos a mais no ano",
        efeitos: { lucro: +15 },
        invisivel: { texto: "No pico não sobra capacidade: cada aparelho de duzentos e sessenta expulsou um de trezentos e quarenta. Outubro fechou com mais faturamento e menos lucro, e o cliente grande atrasou.",
                     efeitos: { lucro: -20, otif: -5 } } },
      { id: "tabela", nome: "Recusar o pedido e subir o preço de tabela dez por cento",
        custo: { reais: 0, horas: 2 }, aula: 10, bom: false,
        visivel: "Trinta e quatro reais a mais por aparelho",
        efeitos: { lucro: +12 },
        invisivel: { texto: "A demanda caiu doze por cento: o concorrente não subiu. Menos aparelhos, menos margem, e o gargalo com folga pela primeira vez, do jeito errado.",
                     efeitos: { lucro: -18, otif: +2 } } },
      { id: "cortar", nome: "Cortar quinze por cento do custo fixo demitindo metade da manutenção",
        custo: { reais: 0, horas: 8 }, aula: 10, bom: false,
        visivel: "Cinquenta e oito mil reais por mês a menos de custo fixo",
        efeitos: { lucro: +30 },
        invisivel: { texto: "A câmara voltou a parar cinco horas de cada vez. Sem manutenção, o gargalo perdeu o que o episódio 9 tinha ganhado, e o custo fixo economizado sumiu em aparelhos não entregues.",
                     efeitos: { disp: -3, lucro: -35 } } }
    ],

    mapas: {
      controladoria: {
        sala: "ep10_controladoria",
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
          "F": { tile: "carpete", solido: true, rasteiro: true },
          "P": { tile: "carpete", solido: true, rasteiro: true },
          "@": { tile: "porta_vidro", solido: true }
        },
        spawn: { x: 9, y: 8 },
        local: "💼 UAI-FI · controladoria",
        luz: { cor: "#ffe9c9", alpha: 0.10 },
        musica: "escritorio",
        pontos: [
          { x: 3, y: 3, id: "custocheio", rotulo: "Planilha da Cláudia" },
          { x: 12, y: 1, id: "margem", rotulo: "Flip chart da margem" },
          { x: 2, y: 1, id: "pe", rotulo: "Quadro do ponto de equilíbrio" },
          { x: 12, y: 3, id: "gargalo", rotulo: "Painel de capacidade" },
          { x: 12, y: 5, id: "pedido", rotulo: "A proposta do distribuidor" },
          { x: 3, y: 5, id: "payback", rotulo: "Pasta dos projetos negados" },
          { x: 9, y: 9, id: "saida", rotulo: "Voltar à sala de reuniões" }
        ],
        npcs: [
          { x: 5, y: 4, elenco: "claudia", dir: 0 },
          { x: 14, y: 6, id: "paula", nome: "Paula", tag: "Comercial", sprite: "gp_paula", avatar: PAULA, dir: 1,
            falas: ["O distribuidor quer quinhentos por mês, doze meses, marca dele. Eu disse sim três vezes e a controladoria disse não quatro.",
                    "Se a resposta for 'só janeiro e fevereiro', eu vendo isso. Vendo até calendário."] },
          { x: 14, y: 2, elenco: "kaua", dir: 0,
            falas: ["Eu perguntei por que o custo do aparelho muda quando a fábrica produz mais. A Cláudia disse que é rateio.",
                    "Perguntei o que é rateio. Ela disse 'divisão'. Então o custo é uma divisão. Eu anotei."] },
          { x: 6, y: 7, elenco: "cris", dir: 2,
            falas: ["A proposta está na minha mesa desde março. Três 'sim' do comercial, quatro 'não' da controladoria, zero decisões.",
                    "Em 2022 foi igual, só que ao contrário: um 'sim' e o prejuízo. Eu tenho a pasta."] }
        ],
        chegada: {
          mensagem: ["Duzentos e oitenta e três, cento e noventa, cento e cinquenta: três números para o mesmo aparelho, e a Cláudia só usa o primeiro. Descobre o que cada um significa antes de discutir o pedido.",
                     "Seis coisas para anotar."],
          humor: "pensativo"
        }
      }
    },
    inicio: "controladoria",

    donoFalas: {
      incompleto: "Você anotou {n} de {total}. Anda a sala inteira e lê a proposta antes de me dizer que o meu número está errado.",
      diag: ["Certo. Me diz na ordem: o que o número mostra, o que produz esse número, e onde dá para mexer sem repetir 2022."],
      posDiag: ["Margem e capacidade, não custo cheio. Eu sei a teoria. A prática tem cicatriz.",
                "Você tem dez mil reais e vinte e quatro horas: decisão custa hora, não dinheiro. Monta o plano e me apresenta. Se tiver 'aceitar o ano inteiro', eu mostro a pasta de 2022."]
    },
    perdeu: "A Cláudia não cedeu. Ela tem uma cicatriz de 2022, e você mostrou preço quando ela precisava ouvir capacidade. Tenta de novo pela margem e pelo gargalo.",

    epilogo: {
      mudou: "Na quarta a Cláudia riscou o 'duzentos e oitenta e três' do topo da planilha e escreveu 'cento e cinquenta por aparelho, se couber no gargalo'. O contrato saiu para janeiro e fevereiro, quinhentos por mês, e o painel de margem por produto apareceu no fechamento de sexta pela primeira vez.",
      consequencia: "Decidir por margem levou o lucro a duzentos e quarenta mil por mês, e mostrou uma coisa que o custo cheio escondia: a empresa ganha mais dinheiro com o teste de RF disponível do que com qualquer contrato. O Bruno leu isso no painel e apareceu na segunda com uma proposta de inteligência artificial para tudo.",
      semMudanca: { texto: "O pedido foi recusado pela quinta vez, o distribuidor fechou com o concorrente, e em janeiro a fábrica rodou com mil e cinquenta aparelhos de capacidade sobrando, a custo fixo integral.",
                    efeitos: { lucro: -8 } }
    },

    tag: {
      fundo: "recepcao",
      falas: [
        { quem: { nome: "Cláudia Régis", tag: "à câmera", elenco: "claudia" }, texto: "Eu aprovei um pedido abaixo do custo cheio." },
        { quem: { nome: "Cláudia Régis", tag: "à câmera", elenco: "claudia" }, texto: "A cicatriz de 2022 continua aqui. Só que agora tem uma condição escrita do lado: 'onde sobra capacidade'." },
        { quem: { nome: "Cláudia Régis", tag: "à câmera", elenco: "claudia" }, texto: "Se der errado, é minha. Se der certo, foi a margem. Eu conheço esse filme." }
      ]
    }
  });
})(window);
