/* ============================================================
   Chrono Bancada — conteudo_cap04.js
   Capítulo 4 (Aula 04): laboratório de física, Cambridge, anos
   1930. O aparelho que mede a ÁREA REAL DE CONTATO pela
   condutância elétrica entre as duas superfícies.
   Missão: convencer o chefe do departamento a bancar a medição
   da área real, em vez de continuar com tabelas de coeficiente
   de atrito por par de materiais.

   NPCs de época fictícios representativos. Os dois autores do
   trabalho NÃO aparecem como personagens e são nomeados só no
   epílogo, factualmente. O aparato é o documentado: corrente
   conhecida pelo contato e queda de potencial lida em
   potenciômetro de alta resistência, condutância i/v, tensão no
   contato mantida abaixo de 1 mV para não aquecer nem romper o
   filme, carga variada de 20 g a 6 kg com água ou mercúrio e até
   1000 kg em máquina de alavanca com dinamômetro de mola
   (refs da Aula 04).
   ============================================================ */
(function (w) {
  "use strict";

  var RENSHAW = { sprite: "pb_renshaw", corpo: "A", pele: 0, cabelo: { estilo: 1, cor: 5 }, mobilidade: "pe", roupa: "terno", oculos: true };
  var NORA = { sprite: "pb_nora", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 3 }, mobilidade: "pe", roupa: "jaleco" };
  var CEDRIC = { sprite: "fig_beni", corpo: "A", pele: 2, cabelo: { estilo: 2, cor: 1 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var MIRIAM = { sprite: "pb_miriam", corpo: "B", pele: 4, cabelo: { estilo: 8, cor: 0 }, mobilidade: "pe", roupa: "vestido", oculos: true };

  w.Capitulo.montar({
    id: "cap04", aula: 4,
    titulo: "Capítulo 4: a área que ninguém tinha medido",
    epoca: "Laboratório de física · Cambridge · anos 1930",
    conceitoChave: "área real de contato e a origem do atrito",
    viagem: { ano: 1938, lugar: "CAMBRIDGE",
              detalhe: "anos 1930 · o laboratório de física, antes da reunião de verbas" },
    kit: "Lupa de contato",
    cartao: {
      titulo: "CAMBRIDGE",
      sub: "anos 1930 · laboratório de física",
      texto: "Numa bancada do fundo há um arranjo que ninguém do departamento leva a sério: " +
             "duas peças de metal encostadas uma na outra, uma corrente pequena atravessando o " +
             "contato e um galvanômetro. Quem o montou diz que dali sai a área por onde as duas " +
             "peças REALMENTE se tocam. O chefe do departamento decide as verbas amanhã.",
      botao: "Entrar nos anos 1930 ▶"
    },
    elenco: {
      renshaw: { nome: "Prof. Alistair Renshaw", tag: "chefe do departamento", av: RENSHAW },
      nora: { nome: "Nora Ashby", tag: "técnica de instrumentos do laboratório", av: NORA },
      cedric: { nome: "Cedric Pike", tag: "mecânico da oficina", av: CEDRIC },
      miriam: { nome: "Miriam Vance", tag: "doutoranda em superfícies", av: MIRIAM }
    },
    chegada: [
      "Cheiro de cera de assoalho e de solda. Bancadas de madeira, um galvanômetro de espelho na parede e, no meio de tudo, o arranjo que você veio ver: duas peças de metal, uma sobre a outra, ligadas por fios finos.",
      "Seis evidências nesta época. Uma está com a técnica do laboratório, e outra no gabinete do chefe, que é também quem decide."
    ],

    ev: {
      superficie: { nome: "Nem o melhor plano é plano", conceito: "Área aparente não é área de contato",
        texto: "Sob a luz rasante do interferômetro, o bloco 'perfeitamente plano' da bancada mostra o que é: colinas e vales. Duas superfícies encostadas não se tocam em toda a face; a peça de cima repousa sobre um punhado de pontos altos, e entre eles fica um vão enorme em escala molecular. A área de contato íntimo é muito menor que a área aparente, e ninguém sabe quanto menor." },
      conducao: { nome: "O aparelho: corrente, tensão e constrição", conceito: "Medida indireta com modelo declarado",
        texto: "Passa-se uma corrente conhecida pelo contato e lê-se a queda de potencial num potenciômetro de alta resistência; a condutância é a corrente dividida pela tensão. Como a resistência vem do estrangulamento da corrente ao passar pelos poucos pontos que se tocam, dela sai a área de contato metálico real. A tensão no contato é mantida abaixo de um milivolt, de propósito: acima disso o próprio contato esquenta e o filme rompe, e a medida passa a criar o que deveria observar." },
      carga: { nome: "De vinte gramas a uma tonelada", conceito: "Faixa: a bancada tem de cobrir o fenômeno",
        texto: "A carga pequena é feita enchendo um recipiente com água ou com mercúrio, o que dá de vinte gramas a seis quilos com continuidade; acima disso entra uma máquina de alavanca com dinamômetro de mola, que chega à ordem de mil quilos. Cinco ordens de grandeza de carga na mesma bancada. A faixa de resistência acompanha: do infinito, com as peças separadas, até um décimo de miliohm." },
      proporcional: { nome: "A área cresce com a CARGA, não com o tamanho da peça", conceito: "O resultado que derruba a tabela",
        texto: "As folhas de leitura, empilhadas: a área real de contato cresce em proporção à carga aplicada e não muda quando se troca a peça por outra de área aparente diferente. As junções escoam plasticamente até que a seção total delas aguente a carga. Retificar, polir, atacar com ácido ou raspar quase não muda o número; raspar melhora a repetibilidade, e só." },
      tabela: { nome: "A tabela do manual, no gabinete", conceito: "Número sem condição não é dado",
        texto: "No gabinete, o manual aberto na página que todo projetista usa: uma coluna de coeficientes de atrito por par de materiais. Aço sobre aço, tanto. Bronze sobre aço, tanto. Nenhuma linha diz com que acabamento, com que carga, com que limpeza, em que atmosfera. A tabela trata o atrito como propriedade do material, quando ele é propriedade do CONTATO." },
      movimento: { nome: "Parado e deslizando não dão o mesmo", conceito: "A condição de ensaio é parte da grandeza",
        texto: "A técnica repetiu a medida com as peças deslizando uma sobre a outra, e a condutância sobe: em movimento, o cisalhamento soma-se à compressão e as junções crescem. Medir com tudo parado responde a uma pergunta; medir deslizando responde à pergunta do atrito, que é outra. O aparelho serve às duas, desde que se diga qual foi." }
    },

    mapaA: {
      sala: "cap04_a",
      linhas: [
        "########################",
        "#..qq..............gg..#",
        "#......................#",
        "#..mmm......mmm........#",
        "#..mmm......mmm........#",
        "#......................#",
        "#.....M................#",
        "#......................#",
        "#..mmm.........mmm.....#",
        "#......................p",
        "#..gg..................#",
        "########################"
      ],
      legenda: {
        ".": { tile: "terra" }, "#": { tile: "parede_tijolo", solido: true },
        m: { tile: "mesa", solido: true },
        M: { tile: "maquina", solido: true },
        q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 11, y: 9 },
      local: "🔬 Laboratório de física · Cambridge · anos 1930",
      luz: { cor: "#cdd9ff", alpha: 0.12 },
      pontos: [
        { x: 3, y: 3, id: "superficie", rotulo: "Interferômetro e blocos-padrão" },
        { x: 6, y: 6, id: "conducao", rotulo: "O aparelho de contato" },
        { x: 12, y: 3, id: "carga", rotulo: "Coluna de carga e alavanca" },
        { x: 15, y: 8, id: "proporcional", rotulo: "Folhas de leitura" },
        { x: 23, y: 9, id: "porta_gab", rotulo: "Gabinete do chefe" }
      ],
      npcs: [
        { x: 9, y: 5, id: "nora", nome: "Nora Ashby", avatar: NORA, dir: 0 },
        { x: 19, y: 7, id: "cedric", nome: "Cedric Pike", avatar: CEDRIC, dir: 0 },
        { x: 10, y: 2, id: "miriam", nome: "Miriam Vance", avatar: MIRIAM, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap04_b",
      linhas: [
        "##############",
        "#..qq........#",
        "#............#",
        "#...mmm......#",
        "#...mmm..g...#",
        "#............#",
        "#.....p......#",
        "##############"
      ],
      legenda: {
        ".": { tile: "carpete" }, "#": { tile: "parede_tijolo", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 6, y: 5 },
      local: "🏛️ Gabinete do chefe do departamento · Cambridge",
      luz: { cor: "#ffe4bd", alpha: 0.12 },
      pontos: [
        { x: 3, y: 1, id: "tabela", rotulo: "Manual aberto na tabela de atrito" },
        { x: 6, y: 6, id: "porta_lab", rotulo: "Voltar ao laboratório" }
      ],
      npcs: [
        { x: 4, y: 2, id: "renshaw", nome: "Prof. Alistair Renshaw", avatar: RENSHAW, dir: 0 }
      ]
    },
    portas: { porta_gab: "B", porta_lab: "A" },

    achados: {
      superficie: {
        ev: "superficie",
        falas: ["Na bancada da janela, dois blocos que o catálogo chama de planos, e um interferômetro em cima deles. As franjas não são retas: ondulam.",
                "Encostando um bloco no outro contra a luz, dá para ver o que acontece. Eles não se tocam pela face inteira. Repousam sobre alguns pontos altos, e o resto é vão."],
        prof: "Guarde esta como a primeira: área APARENTE é a que a régua mede, área REAL é por onde a carga passa. A aula 04 inteira nasce dessa diferença, e o século inteiro antes desta bancada confundiu as duas."
      },
      conducao: {
        ev: "conducao", requer: "superficie",
        trava: ["O aparelho só faz sentido depois de você ver POR QUE ele é preciso. Vá primeiro aos blocos e ao interferômetro."],
        falas: ["O arranjo é modesto: as duas peças de metal encostadas, uma corrente pequena atravessando o contato, e a queda de potencial lida num potenciômetro de alta resistência. A condutância é a corrente dividida pela tensão.",
                "Ao lado, escrito a lápis na madeira: a resistência vem do estrangulamento da corrente ao entrar pelos poucos pontos que se tocam. Da resistência sai a área.",
                "E uma regra sublinhada duas vezes: a tensão no contato não passa de um milivolt. Acima disso o contato esquenta, o filme rompe, e a medida passa a fabricar o que deveria observar."],
        prof: "Repare no cuidado do milivolt: é uma bancada que sabe onde ela MESMA estraga o objeto. Medida indireta é legítima quando o modelo que liga a leitura à grandeza está declarado, e quando quem mede conhece o limite em que o instrumento vira interferência."
      },
      carga: {
        bancada: {
          titulo: "Carga e pressão na esfera", conceito: "Pressão de Hertz na esfera", quando: "depois", aviso: "Esfera de aço de raio 5 mm contra placa, exemplo da Aula 04. Vale só enquanto o contato é elástico.", refs: ["Aula 04"],
          etapas: [
            { tipo: "prever", instrucao: "Uma esfera é apertada com 10 N. Se a carga dobrar, a pressão no centro:",
              opcoes: [ { t: "dobra", volta: "A mancha cresce junto e divide a carga." }, { t: "aumenta, mas não chega ao dobro", certo: true }, { t: "não muda", volta: "Sobe, mas só com a raiz cúbica da carga." } ], depois: "Com mais carga, a mancha de contato também cresce e divide o esforço." },
            { tipo: "regua", varia: { instrucao: "Qual é a menor carga, na régua, que sobe a pressão em pelo menos metade, para 1,51 GPa?", pista: "a pressão cresce com a raiz cúbica da carga.", aceita: [40, 40], alvo: 40, linha: [1.514, "1,51 GPa"], antes: "A pressão ainda não subiu metade.", depois: "Já passou. Uma carga menor basta.", certo: "40 N: quatro vezes a carga, e a pressão sobe só 59%." }, instrucao: "Que carga dobra a pressão no centro, de 1,01 para 2,02 GPa?",
              pista: "a pressão cresce com a raiz cúbica da carga.", rotulo: "Carga na esfera", un: "N", min: 10, max: 120, passo: 10, inicio: 10, casas: 0, aceita: [80, 80], alvo: 80,
              leitura: function (F) { return w.Bancada.num(F) + " N → pressão de " + w.Bancada.num(1.0095 * Math.pow(F / 10, 1 / 3), 2) + " GPa"; },
              desenhar: function (F) { return w.Bancada.grafico({ x: [10, 120], y: [0, 2.5], mx: [10, 30, 50, 70, 90, 110], my: [0, 0.5, 1, 1.5, 2, 2.5], cy: 1, ex: "carga (N)", ey: "pressão no centro (GPa)",
                f: function (v) { return 1.0095 * Math.pow(v / 10, 1 / 3); }, v: F, linhas: [{ y: 2.019, t: "2,02 GPa" }], alt: "Pressão no centro do contato por carga", leitura: this.leitura(F) }); },
              retorno: function (F) { return F < 80 ? "A pressão ainda não dobrou." : "Já passou do dobro."; },
              certo: function () { return "80 N: oito vezes a carga para dobrar a pressão. Por isso a bancada precisa de uma faixa larga de carga."; } }
          ],
          registro: function () { return "Na esfera elástica, é preciso oito vezes a carga para dobrar a pressão. Para ver o fenômeno, a faixa de carga tem de ser larga."; }
        },
        ev: "carga",
        falas: ["A coluna de carga é um recipiente que se enche com água, ou com mercúrio quando se quer mais: de vinte gramas a seis quilos, sem degrau.",
                "Ao lado, encostada, uma máquina de alavanca com dinamômetro de mola, para as cargas grandes, da ordem de mil quilos.",
                "No caderno, a faixa do outro lado: as resistências medidas vão do infinito, com as peças separadas, até cerca de um décimo de miliohm."],
        prof: "Cinco ordens de grandeza de carga na mesma bancada. Isso não é exibicionismo: é o que permite dizer se a área acompanha a carga OU a área aparente, porque a diferença entre as duas hipóteses só aparece quando você varre a faixa."
      },
      nora: {
        ev: "movimento",
        falas: [{ q: "nora", t: "O senhor viu a medida com tudo parado. Eu fiz a outra: girando devagar uma peça sobre a outra, com a mesma carga." },
                { q: "nora", t: "A condutância sobe. Quer dizer que a área real cresce quando as peças deslizam. Eu refiz três vezes achando que era mau contato do fio." },
                { q: "nora", t: "Não é. É o que acontece: em movimento a junção é cisalhada além de comprimida, e ela cede mais." }],
        prof: "Ouça bem o que ela disse: a grandeza depende da CONDIÇÃO de ensaio. Área real parado e área real deslizando são dois números, e o que interessa ao atrito é o segundo. Bancada que não declara a condição entrega meio dado."
      },
      proporcional: {
        bancada: {
          titulo: "Quanto se toca de verdade", conceito: "Área real de contato", quando: "depois", aviso: "Conta de treino com dureza de 2 GPa, a do exemplo da Aula 04.", refs: ["Aula 04"],
          etapas: [
            { tipo: "escolher", desenho: function () { return w.Bancada.picos(); }, instrucao: "Carga de 20 N, dureza de 2 GPa. Os picos cedem até sustentar a carga. A área real é a carga dividida pela dureza:",
              pista: "2 GPa são 2.000 N em cada milímetro quadrado.",
              opcoes: [
                { t: "100 mm², a face inteira", retorno: "Essa é a área que se vê. Só os picos se tocam." },
                { t: "0,01 mm²", certo: true, retorno: "Isso: 20 ÷ 2.000. Numa face de 100 mm², só um décimo de milésimo encosta." },
                { t: "10 mm²", retorno: "Divida 20 N por 2.000 N/mm²." }
              ] },
            { tipo: "escolher", instrucao: "Troca-se a peça por outra com o dobro da área da face, com a mesma dureza e a mesma carga. A área real:",
              pista: "a face entrou na conta?",
              opcoes: [
                { t: "Dobra, junto com a face", retorno: "A conta usa carga e dureza. O tamanho da face não aparece nela." },
                { t: "Cai pela metade, porque a pressão cai", retorno: "Cai a pressão média na face. Nos picos, ela continua igual à dureza." },
                { t: "Não muda", certo: true, retorno: "Isso. A área real segue a carga. É por isso que, neste modelo, o atrito não depende do tamanho da face." }
              ] }
          ],
          registro: function () { return "A área real é a carga dividida pela dureza: 0,01 mm² para 20 N e 2 GPa. O tamanho da face não entra."; }
        },
        ev: "proporcional", requer: "conducao",
        trava: ["As folhas só dizem alguma coisa depois que você entender como o número foi obtido. Veja o aparelho primeiro."],
        falas: ["Uma pilha de folhas de leitura, ordenadas por carga. Riscadas, refeitas, e no fim uma reta.",
                "A área real cresce em proporção à carga. E, o que é mais estranho, não muda quando se troca a peça por outra de área aparente diferente.",
                "Numa margem, a explicação: as junções escoam plasticamente até que a seção total delas aguente a carga aplicada. E outra nota: retificar, polir, atacar com ácido ou raspar quase não muda o resultado. Raspar só melhora a repetibilidade."],
        prof: "Aí está o resultado que derruba a tabela. Se a área real depende da carga e não do tamanho da peça, o atrito não é propriedade do material: é do contato. E note a honestidade da última linha, que diz o que NÃO fez diferença."
      },
      cedric: {
        falas: [{ q: "cedric", t: "Eu faço as peças. Eles me pediram planas, eu fiz planas, e vieram dizer que não estão planas. Depois entenderam que nada está." },
                { q: "cedric", t: "Aprendi a raspar em vez de polir. O acabamento raspado dá menos briga na medida. Não sei explicar, mas repete melhor." }]
      },
      miriam: {
        falas: [{ q: "miriam", t: "A objeção do departamento é que resistência elétrica não é área. E é uma objeção decente: eles trocaram uma grandeza por um modelo." },
                { q: "miriam", t: "Só que o modelo tem consequência conferível. Se a área cresce com a carga, a leitura tem de crescer com a carga; se dependesse da face, mudaria com a peça. As duas coisas foram testadas. É assim que se defende uma medida indireta." }]
      },
      tabela: {
        ev: "tabela",
        falas: ["Sobre a mesa do chefe, o manual aberto na página que todo projetista consulta: uma coluna de coeficientes de atrito, um número por par de materiais.",
                "Aço sobre aço, um valor. Bronze sobre aço, outro. Limpo, redondo, autoritário.",
                "Não há uma linha sobre acabamento, carga, limpeza ou atmosfera. A tabela trata o atrito como se fosse propriedade do material."],
        prof: "Este é o adversário do capítulo, e ele não é um vilão: é um número útil que virou verdade por falta de alternativa. Enquanto ninguém consegue medir a área real, tabelar μ por material é o melhor que se pode fazer. Depois desta bancada, deixa de ser."
      }
    },

    decisor: { npc: "renshaw", elenco: "renshaw", cargo: "chefe do departamento de física" },
    gate: {
      incompleto: "O senhor entrou no meu gabinete com {n} de {total} anotações para me pedir orçamento de laboratório? Volte com o levantamento inteiro, e de preferência antes da reunião de quinta.",
      pedeLaudo: "Seis. Está bem, o senhor andou pelo laboratório e não só pelo corredor. Organize antes de pedir: o que esse aparelho MEDE, onde ele MENTE e o que o VALIDA. Se o senhor souber onde ele falha, eu acredito mais no resto.",
      posLaudo: "Contato metálico, e só o metálico... o senhor me disse o limite do próprio instrumento antes que eu perguntasse. Continue. Mas eu tenho quatro pedidos e uma verba."
    },
    laudo: {
      retornos: {
        modo: { 1: "O aparelho lê corrente e tensão. Não há dinamômetro no atrito.", 2: "O interferômetro só mostrou que a face não é plana. A medida é outra." },
        mecanismo: { 0: "Isso espalharia as leituras. O que ele não vê é o contato com filme.", 2: "A área real não depende do tamanho da peça. É o que as folhas mostram." },
        causa: { 0: "A tabela não diz carga, limpeza nem acabamento. Não dá para conferir com ela.", 2: "Repetir aperta o número, e não diz se a área segue a carga." }
      },
      modo: ["A condutância elétrica através do contato, e dela a área real de contato metálico entre as duas superfícies",
             "A força de atrito entre as duas peças, medida diretamente por um dinamômetro de mola em cada ensaio, com as peças já em movimento",
             "A rugosidade das duas superfícies antes de encostarem uma na outra, medida no interferômetro"],
      mecanismo: ["O galvanômetro é sensível demais para uma sala com bondes passando na rua, e por isso as leituras dispersam de um dia para o outro",
                  "A condutância enxerga só o contato METÁLICO: com filme de óxido ou sujeira ela lê pouco, e a área fica subestimada",
                  "As peças são pequenas demais e por isso os resultados não valem para máquinas de tamanho normal"],
      causa: ["Aceitar a tabela do manual, que resume a experiência de um século de oficina e construiu pontes e locomotivas",
              "Varrer a faixa de carga e conferir se a área acompanha a carga ou a área aparente, repetindo com acabamentos diferentes",
              "Aumentar o número de repetições de cada leitura até o desvio-padrão cair pela metade"],
      corretas: { modo: 0, mecanismo: 1, causa: 1 }
    },

    objecoes: [
      { texto: "Coeficiente de atrito está tabelado há mais de um século, e as tabelas construíram pontes e locomotivas. O senhor quer verba para medir de novo o que já se sabe.",
        errado: "Não ataque a tabela pela idade. Mostre o que ela NÃO diz, e mostre o fato físico que ela ignora.",
        respostas: [
          { ev: "tabela", ganho: 20,
            reacao: "Nem acabamento, nem carga, nem limpeza... eu uso essa página há vinte anos e nunca reparei no que falta nela." },
          { ev: "superficie", ganho: 15,
            reacao: "E se as peças se tocam só em alguns pontos altos, um número por par de materiais está descrevendo o quê, exatamente? Continue." }
        ] },
      { texto: "Resistência elétrica é resistência elétrica. O senhor mede condução e me apresenta área. Isso é trocar uma grandeza por outra e chamar de medida.",
        errado: "Essa é a objeção séria do capítulo, e responder com indignação não serve. Mostre o modelo que liga leitura a grandeza, e mostre a consequência conferível que ele previu.",
        respostas: [
          { ev: "conducao", ganho: 20,
            reacao: "Estrangulamento da corrente... e um milivolt de teto para não estragar o próprio contato. Isso é mais cuidado do que eu esperava de uma bancada de fundo de sala." },
          { ev: "proporcional", ganho: 15,
            reacao: "E a leitura cresce com a carga e ignora a face. Se fosse artefato do fio, não teria por que obedecer justamente a essas duas coisas. Está bem." }
        ] },
      { texto: "Ainda que meça, mede um pontinho de metal encostado noutro, sob carga de laboratório e parado. Máquina de verdade trabalha com toneladas e em movimento.",
        errado: "Escala e movimento são duas objeções. Há uma evidência para cada, e a ordem importa.",
        respostas: [
          { ev: "carga", ganho: 15,
            reacao: "De vinte gramas a mil quilos na mesma bancada? Então a faixa não é de brinquedo, é maior que a do meu ensaio de tração." },
          { ev: "movimento", ganho: 20,
            reacao: "E deslizando a área cresce. Quer dizer que a técnica de vocês já respondeu a segunda metade da minha objeção antes de eu levantá-la. Eu vou levar isto à reunião de quinta." }
        ] }
    ],

    vitoria: {
      alternativa: "Renshaw leva o pedido à reunião e o aparelho vira linha de orçamento: bancada própria, tempo de oficina para as peças e um técnico dedicado. Sai também uma regra de departamento, curta e cara: nenhum coeficiente de atrito é publicado pelo laboratório sem a condição junto, acabamento, carga, atmosfera e se a medida foi feita parada ou deslizando. A tabela do manual continua na estante, agora com uma tarja a lápis: vale para o que ela mediu.",
      real: "Na nossa linha do tempo o trabalho foi feito, em Cambridge, por Frank Philip Bowden e David Tabor, e saiu em 1939 no artigo The area of contact between stationary and moving surfaces, nos Proceedings of the Royal Society A. Eles mediram a área real de contato pela condutância elétrica, mostraram que ela é proporcional à carga e independente da área aparente, e que as junções entre as asperezas escoam plasticamente até aguentar o que se aplica. Daí veio a explicação do atrito que a engenharia usa até hoje: a força de atrito é a força necessária para CISALHAR essas junções soldadas, mais o sulcamento das asperezas mais duras, e não o encaixe geométrico de rugosidades que se supunha antes. Catorze anos depois, Archard transformou a mesma ideia de área real em lei de desgaste, e o coeficiente de desgaste que todo projeto de bancada usa nasceu ali.",
      refs: ["BOWDEN, F. P.; TABOR, D. (1939), The area of contact between stationary and moving surfaces, Proc. R. Soc. A 169(938):391-413",
             "ARCHARD, J. F. (1953), Contact and rubbing of flat surfaces, J. Appl. Phys. 24(8):981-988",
             "Referências da Aula 04 do pack"]
    },
    derrota: {
      real: "LINHA ALTERNATIVA: Renshaw arquiva o pedido, com uma frase educada sobre prioridades. O aparelho fica na bancada do fundo até alguém precisar do espaço, e o departamento continua publicando coeficientes de atrito por par de materiais, sem condição declarada. Sem a área real medida, o atrito continua sendo explicado pelo encaixe das rugosidades, e projeto de contato continua sendo escolha de número em tabela. O QUE DE FATO ACONTECEU: o trabalho foi feito e financiado. Em Cambridge, Frank Philip Bowden e David Tabor mediram a área real de contato pela condutância elétrica e publicaram em 1939, nos Proceedings of the Royal Society A, que ela é proporcional à carga e independente da área aparente, com as junções escoando plasticamente. A explicação do atrito passou do encaixe geométrico para a adesão nas junções, e em 1953 Archard tirou dali a lei de desgaste. Você sabia, e saber não bastou: conhecimento só evita dado errado quando vira decisão de quem decide.",
      refs: ["BOWDEN; TABOR (1939), Proc. R. Soc. A 169(938):391-413",
             "ARCHARD (1953), J. Appl. Phys. 24(8):981-988"],
      dica: "Renshaw não é obscurantista: ele tem quatro pedidos e uma verba, e a objeção dele sobre resistência elétrica é boa. Cada objeção tem duas evidências. Contra a tabela, o que ela não diz e o que as superfícies fazem de verdade; contra 'condução não é área', o modelo e a consequência que ele previu; contra escala e movimento, a faixa de carga e a medida deslizando."
    }
  });
})(window);
