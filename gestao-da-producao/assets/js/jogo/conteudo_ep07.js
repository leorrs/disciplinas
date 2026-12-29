/* ============================================================
   UAI-FI, conteudo_ep07.js
   EPISÓDIO 7 (Aula 07): R$ 2,13 milhões dormindo no almoxarifado.

   Compra-se por desconto e por aviso de falta, sem ponto de pedido, sem
   lote calculado e com um saldo que o sistema não sabe. Números do
   JOGO-UAI-FI.md (seção 5: giro 4,5 para 7, estoque médio R$ 2,13 mi,
   ABC 9%/74%, EOQ 1.893, ponto de pedido 10.800, lead time 45 dias,
   R$ 760 mil de caixa liberado ao subir o giro).
   ============================================================ */
(function (w) {
  "use strict";

  /* custo anual de pedir e de manter, com lote Q (JOGO-UAI-FI.md, seção 5: D 50.400, S 320, H 9) */
  function pedir(q) { return 50400 / q * 320; }
  function manter(q) { return q / 2 * 9; }
  function mil(v) { return String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, "."); }

  w.Episodio.montar({
    id: "ep07", aula: 7, alvo: "giro",
    titulo: "Episódio 7: o dinheiro no almoxarifado",
    setor: "UAI-FI · almoxarifado e compras",
    setorCurto: "o estoque",
    resumo: "Dois milhões parados, giro de quatro e meio, e ainda falta componente.",
    conceito: "curva ABC, giro, lote econômico e ponto de pedido",
    dono: "otavio",

    coldOpen: {
      fundo: "reuniao",
      falas: [
        { quem: "chefe", humor: "empolgado",
          texto: "Reunião das nove! Hoje: estoque. Estoque é como poupança. Quanto mais, mais seguro." },
        { quem: "chefe", humor: "feliz",
          texto: "E a UAI-FI é uma empresa muito, muito segura: dois milhões e cento e trinta mil reais de poupança no almoxarifado." },
        { quem: "claudia", texto: "Poupança rende. Estoque custa." },
        { quem: "chefe", humor: "surpreso", texto: "Estoque custa. Quanto?" },
        { quem: "chefe", humor: "neutro",
          texto: "Vai lá no almoxarifado com a Marli, e depois no Compras com o Otávio. Descobre quanto custa a nossa segurança." }
      ]
    },

    achados: {
      valor:       { nome: "Dois milhões e cento e trinta mil reais parados",
                     conceito: "estoque médio e giro",
                     texto: "O custo do que a fábrica consome no ano é nove milhões quinhentos e setenta e seis mil reais. Com giro de quatro vírgula cinco, o estoque médio é dois milhões cento e trinta mil, parados em prateleira. Com giro sete, seriam um milhão trezentos e sessenta e oito mil: setecentos e sessenta mil reais de caixa a mais." },
      abc:         { nome: "Nove por cento dos itens, setenta e quatro por cento do valor",
                     conceito: "curva ABC",
                     texto: "Placa nua, chipset, memória e antena: quatro itens, nove por cento da lista, setenta e quatro por cento do dinheiro. Quem controla esses quatro controla o estoque. Hoje os quatro são tratados igual ao parafuso." },
      contagem:    { nome: "O sistema diz 2.300 chipsets; a prateleira tem 1.100",
                     conceito: "acurácia de estoque",
                     texto: "A Marli conta toda semana, à mão, e o número dela nunca bate com o do sistema. Ninguém corrige o sistema, porque o sistema é o oficial. O Otávio compra olhando o número oficial, e falta." },
      obsoleto:    { nome: "Novecentas antenas do modelo antigo",
                     conceito: "estoque obsoleto",
                     texto: "Quarenta mil reais em antenas do DUO anterior, compradas em lote um mês antes da troca de modelo. Estão na prateleira do fundo há um ano e meio. Não vão ser usadas, e ninguém decide o que fazer com elas." },
      lote:        { nome: "Lotes de oito mil placas com doze por cento de desconto",
                     conceito: "lote econômico de compra",
                     texto: "O Otávio compra placa nua em lotes de oito mil, pelo desconto. A conta do lote econômico, com pedido de trezentos e vinte reais e custo de manter de nove reais por placa por ano, dá mil oitocentas e noventa e três. O desconto some em cinco meses de prateleira.",
                     bancada: {
                       titulo: "Quanto pedir", conceito: "Lote econômico",
                       aviso: "Placa nua: 50.400 por ano, R$ 320 por pedido, R$ 9 por placa por ano. Sem contar o desconto.",
                       refs: ["Aula 07"],
                       etapas: [
                         { tipo: "prever", instrucao: "O Otávio pede 8.000 placas de cada vez. Se o lote diminuir, o que acontece com o custo de pedir mais o de manter?",
                           depois: "Previsão guardada. Confira na régua.",
                           opcoes: [{ t: "Sobe sempre: são mais pedidos por ano", volta: "Pedir fica mais caro, mas manter fica mais barato." }, { t: "Desce até um ponto e depois sobe", certo: true }, { t: "Desce sempre: há menos placa parada", volta: "Manter fica mais barato, mas pedir encarece." }] },
                         { tipo: "regua", varia: { instrucao: "O orçamento aceita até R$ 20 mil por ano. Qual é o maior lote que ainda cabe?", pista: "passe do fundo da curva e pare antes de cruzar a linha.", aceita: [3300, 3300], alvo: 3300, linha: [20, "R$ 20 mil"], antes: "Cabe, ou são pedidos demais. Procure o maior lote abaixo da linha.", depois: "Passou de R$ 20 mil. Diminua o lote.", certo: "3.300 placas. O lote cresceu 74% além do ideal, e o custo, só 16%: a curva sobe devagar depois do fundo." }, instrucao: "Ache, na régua, o lote em que pedir e manter, somados, custam menos por ano.",
                           rotulo: "Tamanho do lote", un: "placas", min: 500, max: 8000, passo: 100, inicio: 8000, casas: 0, aceita: [1900, 1900], alvo: 1900,
                           pista: "no menor custo total, gastar com pedidos e gastar com prateleira dão o mesmo valor.",
                           leitura: function (q) { return mil(q) + " placas: pedir R$ " + mil(pedir(q)) + " + manter R$ " + mil(manter(q)) + " = R$ " + mil(pedir(q) + manter(q)); },
                           desenhar: function (q) {
                             return w.Bancada.grafico({ x: [500, 8000], y: [0, 40], mx: [500, 2000, 4000, 6000, 8000], my: [0, 10, 20, 30, 40],
                               ex: "placas por pedido", ey: "custo por ano (R$ mil)", f: function (v) { return (pedir(v) + manter(v)) / 1000; }, v: q,
                               alt: "Curva do custo anual contra o tamanho do lote: desce até perto de 1.900 e volta a subir", leitura: this.leitura(q) });
                           },
                           retorno: function (q) { return q > 1900 ? "Ainda há placa demais parada: manter custa mais do que pedir. Diminua o lote." : "Agora são pedidos demais: pedir custa mais do que manter. Aumente o lote."; },
                           certo: function (q, r) { return "O lote econômico é √(2 × 50.400 × 320 ÷ 9) = 1.893 placas. Com 8.000, o custo é mais que o dobro."; } }
                       ],
                       registro: function (r) { return "Previ que o custo " + ["subiria sempre", "teria um ponto mínimo", "desceria sempre"][r[0].previu] + "; a régua mostrou o mínimo perto de 1.900 placas."; }
                     } },
      pontopedido: { nome: "Não existe ponto de pedido",
                     conceito: "ponto de pedido e estoque de segurança",
                     texto: "A compra dispara quando a Marli avisa que acabou. Pela conta da Aula 07, ponto de pedido = consumo diário × lead time + estoque de segurança = 200 × 45 + 1.800 = 10.800 placas, e o lote econômico √(2 × 50.400 × 320 ÷ 9) dá 1.893, cerca de 27 pedidos por ano. Hoje o aviso chega em zero.",
                     bancada: {
                       titulo: "Quando pedir", conceito: "Ponto de pedido",
                       aviso: "Placa nua da UAI-FI: 200 por dia, 45 dias de entrega, 1.800 de segurança.",
                       refs: ["Aula 07"],
                       etapas: [
                         { tipo: "escolher", instrucao: "Um pedido leva 45 dias para chegar, e a fábrica consome 200 placas por dia. Quantas placas ela gasta enquanto espera?",
                           pista: "consumo de um dia vezes os dias de espera.",
                           opcoes: [
                             { t: "9.000 placas", certo: true, retorno: "Certo: 200 × 45 = 9.000. Quem pede com menos que isso já sabe que vai faltar." },
                             { t: "4.200 placas", retorno: "Esse é o consumo de um mês de 21 dias. A espera é de 45 dias." },
                             { t: "1.800 placas", retorno: "Essa é a reserva de segurança, para o imprevisto. Falta contar o consumo normal da espera." }
                           ] },
                         { tipo: "escolher", instrucao: "Então, em que momento o Otávio deve disparar o próximo pedido?",
                           pista: "some a segurança ao que se gasta durante a espera.",
                           opcoes: [
                             { t: "Quando restarem 1.893 placas", retorno: "1.893 é o lote econômico: diz QUANTO pedir. A pergunta é QUANDO, e 1.893 placas duram menos de dez dias." },
                             { t: "Quando restarem 9.000 placas", retorno: "Chegaria em cima da hora, sem margem. Qualquer atraso ou semana mais forte pode parar a linha." },
                             { t: "Quando restarem 10.800 placas", certo: true, retorno: "Isso: 9.000 da espera + 1.800 de segurança, somando as placas em estoque às que já estão a caminho." }
                           ] }
                       ],
                       registro: function (r) {
                         return "Ponto de pedido diz quando (10.800) e lote econômico diz quanto (1.893)." + (r[1].deprimeira ? " Separei os dois de primeira." : " Confundi antes de acertar.");
                       }
                     } }
    },

    falas: {
      valor:       ["As prateleiras dos itens A, do teto ao chão. Dois milhões e cento e trinta mil reais.",
                    "Giro de quatro vírgula cinco. Com giro sete, setecentos e sessenta mil reais voltam para o caixa sem vender um aparelho a mais."],
      abc:         ["A ficha da curva ABC na bancada: quatro itens, nove por cento da lista, setenta e quatro por cento do valor.",
                    "Placa, chipset, memória, antena. Tratados igual ao parafuso."],
      contagem:    ["Os chipsets contados à mão pela Marli: mil e cem. O sistema diz dois mil e trezentos.",
                    "Ela conta toda semana. Ninguém digita o número dela, porque o oficial é o do sistema."],
      obsoleto:    ["No fundo, novecentas antenas do DUO antigo. Quarenta mil reais.",
                    "Compradas em lote um mês antes de o modelo mudar. Um ano e meio aqui, sem dono."],
      lote:        ["O contrato do lote: oito mil placas, doze por cento de desconto.",
                    "Lote econômico: mil oitocentas e noventa e três. Nove reais por placa por ano de custo de manter. O desconto some em cinco meses."],
      pontopedido: ["A conta no flip chart: duzentas placas por dia, quarenta e cinco dias, mais mil e oitocentas de segurança. Dez mil e oitocentas.",
                    "É aí que o pedido devia sair. Hoje sai quando a Marli avisa que acabou. Em zero."]
    },

    depoimentos: [
      { id: "dep_ep07_marli", quem: "marli", gatilho: "contagem",
        falas: ["Eu sei que o sistema está errado. Eu conto. Toda semana.",
                "Ninguém confere o meu número, porque o sistema é o oficial. Faz vinte e dois anos.",
                "Quando falta, perguntam para o sistema por que faltou. O sistema não sabe. Eu sei."] }
    ],

    diag: {
      sintoma: ["Dois milhões parados, giro de quatro vírgula cinco, e ainda falta componente",
                "O almoxarifado é desorganizado",
                "O fornecedor da Ásia é caro"],
      causa: ["Compra-se por desconto e por aviso de falta, sem ponto de pedido, sem lote calculado e com um saldo que o sistema não sabe",
              "A Marli conta errado",
              "A demanda oscila demais"],
      alavanca: ["Comprar um sistema de gestão de armazém",
                 "Ponto de pedido, lote econômico e contagem cíclica nos itens A",
                 "Liquidar tudo o que está parado"],
      corretas: { sintoma: 0, causa: 0, alavanca: 1 }
    },

    objecoes: [
      { texto: "Lote grande é mais barato: doze por cento de desconto. Você faria diferente?",
        errado: "Doze por cento em cima de quanto, e por quanto tempo parado?",
        respostas: [
          { ach: "lote", ganho: 35,
            reacao: "Oito mil placas a nove reais por unidade por ano de custo de manter: o desconto some em cinco meses de prateleira. Eu nunca fiz essa conta. Só a do desconto." },
          { ach: "valor", ganho: 30,
            reacao: "Dois milhões e cento e trinta mil parados. Eu achava que isso era patrimônio. É caixa que não gira." }
        ] },
      { texto: "Se eu comprar menos, falta. E quando falta, a culpa é minha.",
        errado: "Falta quando você compra menos, ou quando você compra sem saber quando?",
        respostas: [
          { ach: "pontopedido", ganho: 30,
            reacao: "Comprar quando a Marli avisa é comprar quarenta e cinco dias atrasado. Com ponto de pedido eu compro antes de faltar, e compro menos." }
        ],
        depoimento: { id: "dep_ep07_marli", ganho: 55, rotulo: "O que a Marli disse à câmera",
          reacao: "A Marli conta toda semana e ninguém confere, porque o sistema é o oficial. Eu compro pelo sistema. Estou comprando pelo número errado há vinte e dois anos." } },
      { texto: "Estoque é problema do almoxarifado, não do Compras.",
        errado: "Quem decide o que entra no almoxarifado?",
        respostas: [
          { ach: "abc", ganho: 30,
            reacao: "Quatro itens são setenta e quatro por cento do valor. Se eu controlar esses quatro, controlo o estoque. E os quatro são meus." },
          { ach: "obsoleto", ganho: 20,
            reacao: "Quarenta mil reais de antena velha que eu comprei em lote um mês antes da troca. Isso não é do almoxarifado. É meu." },
          { ach: "contagem", ganho: 20,
            reacao: "Dois mil e trezentos no sistema, mil e cem na prateleira. Eu comprei olhando o dois mil e trezentos. Faltou, e eu comprei de novo." }
        ] }
    ],

    orcamento: { reais: 30000, horas: 40 },
    mudancas: [
      { id: "pp", nome: "Ponto de pedido e estoque de segurança nos itens A",
        custo: { reais: 1000, horas: 14 }, aula: 7, bom: true,
        visivel: "A compra de placa dispara em dez mil e oitocentas, não quando acaba",
        efeitos: { giro: +1, otif: +1 } },
      { id: "eoq", nome: "Lote pelo lote econômico, com o desconto negociado em contrato anual de entregas parceladas",
        custo: { reais: 3000, horas: 12 }, aula: 7, bom: true,
        visivel: "Mil oitocentas e noventa e três placas por pedido, vinte e sete pedidos por ano, o mesmo preço",
        efeitos: { giro: +1, lucro: +3 } },
      { id: "ciclica", nome: "Contagem cíclica dos itens A: a Marli conta, o sistema obedece",
        custo: { reais: 500, horas: 10 }, aula: 7, bom: true,
        visivel: "O saldo do sistema passa a ser o da prateleira",
        efeitos: { giro: +0.5 } },
      { id: "wms", nome: "Comprar um sistema de gestão de armazém de cento e cinquenta mil",
        custo: { reais: 150000, horas: 30 }, aula: 7, bom: false,
        visivel: "Cada prateleira com endereço e leitor de código de barras",
        efeitos: { giro: +0.5 },
        invisivel: { texto: "Um sistema novo alimentado pelo mesmo saldo errado endereça o erro com precisão. E a verba não existe.",
                     efeitos: { lucro: -15 } } },
      { id: "liquidar", nome: "Liquidar tudo o que está parado a cinquenta por cento",
        custo: { reais: 0, horas: 8 }, aula: 7, bom: false,
        visivel: "Setecentos mil reais de caixa em uma semana",
        efeitos: { giro: +1.5, lucro: +2 },
        invisivel: { texto: "Vendeu pela metade do preço componente que a produção ia usar em três meses. O giro subiu porque o estoque sumiu, não porque girou; em abril o Otávio comprou tudo de novo, a preço cheio.",
                     efeitos: { lucro: -12, otif: -3 } } },
      { id: "cotacoes", nome: "Proibir compra sem três cotações e aprovação da diretoria",
        custo: { reais: 0, horas: 6 }, aula: 7, bom: false,
        visivel: "Ninguém compra por impulso",
        efeitos: { giro: +0.3 },
        invisivel: { texto: "Cada compra passou a levar duas semanas a mais. O ponto de pedido continuou não existindo; agora, além de atrasado, é burocrático.",
                     efeitos: { lead: +2, otif: -3 } } }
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
          { x: 8, y: 1, id: "valor", rotulo: "Prateleiras dos itens A" },
          { x: 13, y: 5, id: "abc", rotulo: "Ficha da curva ABC" },
          { x: 3, y: 5, id: "contagem", rotulo: "Chipsets contados à mão" },
          { x: 3, y: 8, id: "obsoleto", rotulo: "Antenas do modelo antigo" },
          { x: 6, y: 10, id: "porta_compras", rotulo: "Corredor do Compras" },
          { x: 17, y: 10, id: "saida", rotulo: "Voltar à sala de reuniões" }
        ],
        npcs: [
          { x: 10, y: 6, elenco: "marli", dir: 0,
            falas: ["Você quer saber quanto tem? Eu sei. O sistema não sabe. Pergunta para mim.",
                    "Vinte e dois anos aqui. Eu conto na mão porque a mão não trava."],
            depois: { achado: "contagem",
              falas: ["Mil e cem. Eu contei ontem. Se alguém digitar isso no sistema, eu pago o café."] } },
          { x: 16, y: 4, elenco: "kaua", dir: 1,
            falas: ["Eu perguntei para a Marli quantos chipsets tinham. Ela disse na hora. Perguntei ao sistema. Deu outro número.",
                    "Perguntei qual dos dois estava certo. Ela riu."] }
        ],
        chegada: {
          mensagem: ["Dois milhões e cento e trinta mil reais em prateleira. Quatro itens são três quartos disso, e a Marli sabe de cor quais.",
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
          { x: 3, y: 3, id: "lote", rotulo: "Contrato do lote de oito mil" },
          { x: 10, y: 1, id: "pontopedido", rotulo: "A conta do ponto de pedido" },
          { x: 7, y: 8, id: "porta_almox", rotulo: "Voltar ao almoxarifado" }
        ],
        npcs: [
          { x: 6, y: 4, elenco: "otavio", dir: 0 },
          { x: 12, y: 6, elenco: "cris", dir: 1,
            falas: ["Eu tenho as notas de todos os lotes desde 2019. O desconto de doze por cento aparece em todas.",
                    "O custo de manter não aparece em nenhuma. Ninguém emite nota do que fica parado."] }
        ]
      }
    },
    inicio: "almox",

    donoFalas: {
      incompleto: "Você anotou {n} de {total}. Passa no almoxarifado inteiro e volta, que eu quero ver se você conta melhor que o sistema.",
      diag: ["Certo, você contou. Me diz na ordem: o que o número mostra, o que produz esse número, e onde dá para mexer sem faltar placa."],
      posDiag: ["Ponto de pedido e lote calculado. Dá para negociar o desconto assim? Vamos ver.",
                "Você tem trinta mil reais e quarenta horas. Monta o plano. Se tiver 'liquidar', eu pergunto quem compra de novo em abril."]
    },
    perdeu: "O Otávio não cedeu. Ele sabe que o estoque é grande; o que você não mostrou é que o desconto do lote custa mais do que economiza. Tenta de novo com a conta de manter.",

    epilogo: {
      mudou: "Na quinta a placa nua ganhou ponto de pedido, dez mil e oitocentas, e o lote caiu de oito mil para mil oitocentas e noventa e três, com o mesmo desconto num contrato anual de entregas parceladas. A Marli contou os chipsets na segunda e, pela primeira vez em vinte e dois anos, alguém digitou o número dela no sistema.",
      consequencia: "Girar mais rápido soltou setecentos e sessenta mil reais de caixa em três meses, e o dinheiro apareceu na reunião da Cláudia com uma pergunta: de onde saiu isso? Estoque menor também esconde menos: o refugo de solda que voltava do teste passou a faltar na linha em vez de sobrar na prateleira, e a Sandra tem uma gaveta para mostrar.",
      semMudanca: { texto: "Mais um lote de oito mil placas com doze por cento de desconto, mais quatro meses de prateleira. O sistema dizia dois mil e trezentos chipsets; faltou na quinta.",
                    efeitos: { giro: -0.2, otif: -1 } }
    },

    tag: {
      fundo: "fabrica",
      falas: [
        { quem: { nome: "Dona Marli", tag: "à câmera", elenco: "marli" }, texto: "Digitaram o meu número no sistema." },
        { quem: { nome: "Dona Marli", tag: "à câmera", elenco: "marli" }, texto: "Vinte e dois anos. Eu tinha um caderno também, igual ao da Cris. A gente se fala." },
        { quem: { nome: "Dona Marli", tag: "à câmera", elenco: "marli" }, texto: "Agora o sistema conta comigo. Eu conto com ele. Vamos ver quem erra primeiro." }
      ]
    }
  });
})(window);
