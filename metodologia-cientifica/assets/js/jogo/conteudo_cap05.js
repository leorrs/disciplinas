/* ============================================================
   Chrono Método — conteudo_cap05.js
   Capítulo 5 (Aula 05): Soho, Londres, 7 de setembro de 1854, a
   bomba da Broad Street. Missão: convencer a junta paroquial a
   trocar a fumigação pelo levantamento casa a casa mais a
   comparação das companhias de água, o método misto que decide.
   NPCs fictícios; Snow, Whitehead e a história real ficam no
   cartão e no epílogo (refs da Aula 05).
   ============================================================ */
(function (w) {
  "use strict";

  var WHITCOMBE = { sprite: "mc_whitcombe", corpo: "A", pele: 0, cabelo: { estilo: 1, cor: 6 }, mobilidade: "pe", roupa: "terno", barba: true };
  var HANNAH = { sprite: "mc_hannah", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 2 }, mobilidade: "pe", roupa: "vestido" };
  var TOBIAS = { sprite: "mc_tobias", corpo: "A", pele: 2, cabelo: { estilo: 3, cor: 1 }, mobilidade: "pe", roupa: "macacao" };
  var ALDOUS = { sprite: "mc_aldous", corpo: "A", pele: 0, cabelo: { estilo: 2, cor: 0 }, mobilidade: "pe", roupa: "terno", oculos: true };

  w.Capitulo.montar({
    id: "cap05", aula: 5,
    titulo: "Capítulo 5: a bomba da Broad Street",
    epoca: "Soho · Londres · setembro de 1854",
    conceitoChave: "métodos mistos: entrevista casa a casa mais contagem por fonte de água",
    viagem: { ano: 1854, lugar: "LONDRES", detalhe: "7 de setembro · a junta paroquial se reúne à noite" },
    kit: "Desenho do método: amostra, controle, triangulação",
    cartao: {
      titulo: "A BOMBA DA BROAD STREET",
      sub: "Soho · Londres · 7 de setembro de 1854 · a junta se reúne esta noite",
      texto: "Em uma semana, centenas de mortos por cólera num bairro de poucas ruas. Os médicos culpam o ar podre dos " +
             "esgotos e pedem fumigação. Um médico do bairro desenhou um mapa com um traço por morte e anda de porta em " +
             "porta perguntando de onde vinha a água de cada casa. A junta paroquial decide hoje à noite se retira a " +
             "alavanca da bomba mais popular do bairro.",
      botao: "Entrar em 1854 ▶",
      citacao: { texto: "Na ciência, como na economia, um fenômeno pode gerar uma série de efeitos.",
                 autor: "Adaptação de Frédéric Bastiat, Ce qu'on voit et ce qu'on ne voit pas (1850)" }
    },
    elenco: {
      whitcombe: { nome: "Sr. Whitcombe", tag: "presidente da junta paroquial", av: WHITCOMBE },
      hannah: { nome: "Hannah", tag: "moradora da Broad Street", av: HANNAH },
      tobias: { nome: "Tobias", tag: "mestre cervejeiro", av: TOBIAS },
      aldous: { nome: "Padre Aldous", tag: "vigário assistente", av: ALDOUS }
    },
    chegada: [
      "Você está na Broad Street, Soho. Uma semana de cólera, centenas de mortos, e a bomba de água mais popular do bairro na esquina.",
      "Seis evidências entre a rua e a sala da junta. Aula 05 na veia: o que a contagem mostra, o que a entrevista explica, quem é o controle e como três técnicas convergem. Quem decide é o presidente da junta, e ele acredita no ar podre."
    ],

    ev: {
      mapa: { nome: "O mapa com as mortes agrupadas em torno da bomba", conceito: "Técnica quantitativa: contar e localizar",
        sec: "sec-quanti", secTitulo: "Técnicas quantitativas",
        texto: "Cada morte, um traço preto na casa. Os traços se amontoam nas ruas em volta da bomba da Broad Street e rareiam perto das outras bombas. Contagem e localização: o quantitativo mostra onde, e o onde já é metade da pergunta." },
      entrevistas: { nome: "As visitas casa a casa: quem bebia de qual bomba", conceito: "Técnica qualitativa: a entrevista que dá sentido ao número",
        sec: "sec-quali", secTitulo: "Técnicas qualitativas",
        texto: "De porta em porta, a pergunta que o mapa não responde: de onde vinha a água desta casa? Os mortos de longe bebiam da bomba da Broad Street porque preferiam o gosto. A entrevista é o que dá sentido ao traço no mapa." },
      cervejaria: { nome: "A cervejaria e os operários que não adoeceram", conceito: "O que não se vê: o grupo de controle",
        sec: "sec-invisivel", secTitulo: "O que se vê e o que não se vê num experimento",
        texto: "Setenta operários da cervejaria, no meio do surto, e nenhum morto: bebem a cerveja da casa, feita com água fervida, e não a da bomba. Um grupo que não tomou o 'tratamento' e não adoeceu. O que não se vê no mapa é o controle." },
      companhias: { nome: "As duas companhias de água na mesma rua", conceito: "Desenho experimental: grupos comparáveis",
        sec: "sec-experimental", secTitulo: "Desenho experimental: o coração do método quantitativo",
        texto: "Ao sul do rio, casas vizinhas recebem água de duas companhias: uma capta no Tâmisa poluído, a outra rio acima. Mesma rua, mesmo ar, mesmas pessoas, água diferente. Um experimento que a cidade montou sem querer, com os grupos sorteados pelo encanamento." },
      amostra: { nome: "Quantas casas, escolhidas como", conceito: "Amostragem: a parte que representa o todo, definida antes",
        sec: "sec-amostragem", secTitulo: "Amostragem: de quem (ou de quê) você vai medir",
        texto: "Não bastam as casas onde alguém morreu: é preciso contar também as casas de cada companhia onde ninguém morreu, para ter a taxa. A amostra se define antes, pela fonte de água, e não depois, pelas mortes." },
      triangulacao: { nome: "Três fontes que contam a mesma história", conceito: "Triangulação: técnicas independentes que convergem",
        sec: "sec-triangulacao", secTitulo: "Triangulação e métodos mistos na prática",
        texto: "O mapa, as entrevistas e a comparação das companhias erram de formas diferentes e apontam para o mesmo lugar: a água. Quando técnicas independentes convergem, a confiança sobe. É a triangulação, e é o que a junta pode entender." }
    },

    mapaA: {
      sala: "cap05_a",
      linhas: [
        "TTTTTTTTTTTTTTTTTTTTTTTT",
        "T..qq.....HH....HH.....T",
        "T.........HH....HH.....T",
        "T......................T",
        "T.....b....PP..........T",
        "T......................T",
        "T..ggg.........HH..HH..T",
        "T..ggg.........HH..HH..T",
        "TTTTTTTTTTTTTTTTTTTTTTTT"
      ],
      legenda: {
        ".": { tile: "asfalto" }, T: { tile: "parede", solido: true },
        H: { tile: "parede", solido: true }, q: { tile: "quadro", solido: true },
        b: { tile: "caixote", solido: true }, g: { tile: "caixote", solido: true },
        P: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 5 },
      local: "🏘️ Broad Street · Soho · 7 de setembro de 1854",
      luz: { cor: "#d9d2c0", alpha: 0.12 },
      pontos: [
        { x: 3, y: 1, id: "mapa", rotulo: "Quadro da paróquia: o mapa das mortes" },
        { x: 6, y: 4, id: "bomba", rotulo: "A bomba da Broad Street" },
        { x: 11, y: 4, id: "porta_junta", rotulo: "Sala da junta paroquial" }
      ],
      npcs: [
        { x: 14, y: 3, id: "hannah", nome: "Hannah", avatar: HANNAH, dir: 0 },
        { x: 7, y: 6, id: "tobias", nome: "Tobias", avatar: TOBIAS, dir: 2 },
        { x: 20, y: 2, id: "aldous", nome: "Padre Aldous", avatar: ALDOUS, dir: 1 }
      ]
    },

    mapaB: {
      sala: "cap05_b",
      linhas: [
        "##############",
        "#..qq...mmm..#",
        "#............#",
        "#..mm...t....#",
        "#............#",
        "#.....p......#",
        "##############"
      ],
      legenda: {
        ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
        q: { tile: "quadro", solido: true }, m: { tile: "mesa", solido: true },
        t: { tile: "mesa", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 6, y: 4 },
      local: "🏛️ Sala da junta paroquial de St James · a reunião de hoje à noite",
      luz: { cor: "#ffe9c9", alpha: 0.10 },
      pontos: [
        { x: 8, y: 1, id: "companhias", rotulo: "Mesa: registros das companhias de água" },
        { x: 3, y: 3, id: "amostra", rotulo: "Mesa: a folha de contas" },
        { x: 8, y: 3, id: "triangulacao", rotulo: "Mesa: a síntese para a junta" },
        { x: 6, y: 5, id: "porta_rua", rotulo: "Voltar à rua" }
      ],
      npcs: [
        { x: 11, y: 2, id: "whitcombe", nome: "Sr. Whitcombe", avatar: WHITCOMBE, dir: 1 }
      ]
    },
    portas: { porta_junta: "B", porta_rua: "A" },

    achados: {
      mapa: {
        bancada: {
          titulo: "O mapa das mortes", conceito: "Associação e causa", aviso: "Recorte do mapa original. Cada traço preto é uma morte.", refs: ["Aula 05", "John Snow, domínio público, Wikimedia Commons"],
          etapas: [
            { tipo: "marcar", img: "snow_mapa.webp", larg: [1200, 700], descr: "Mapa das ruas do Soho com traços pretos nas casas e uma bomba de água na Broad Street", alt: "Mapa da cólera no Soho",
              instrucao: "Marque a bomba de água que está no meio das mortes.",
              pista: "procure o círculo preto com a palavra PUMP, na Broad Street.", fora: "Aí não há bomba. Procure o círculo preto.", zoom: [420, 180, 480, 280],
              regioes: [
                { id: "bomba", x: 655, y: 314, r: 34, nome: "Bomba da Broad Street", certo: true, retorno: "Isso. As pilhas mais altas de traços estão ao lado dela." },
                { id: "pilha", x: 628, y: 410, l: 60, a: 110, nome: "Pilha de mortes", retorno: "Esta é a maior pilha de mortes do mapa. A bomba está logo acima." },
                { id: "asilo", x: 440, y: 60, l: 200, a: 110, nome: "Work House", retorno: "Este é o asilo dos pobres, e não uma bomba. Repare: quase não há traços nele." },
                { id: "cerv", x: 890, y: 310, l: 80, a: 150, nome: "Cervejaria", retorno: "Esta é a cervejaria. Volte para a Broad Street." }
              ] },
            { tipo: "escolher", instrucao: "As mortes rodeiam a bomba. O que o mapa sozinho ainda não diz?",
              pista: "quem mora perto da bomba bebe dela?",
              opcoes: [
                { t: "Em que casas houve mortes", retorno: "Isso o mapa mostra: cada traço está junto de uma casa." },
                { t: "De que bomba cada casa bebia", certo: true, retorno: "Isso. Perto não quer dizer que bebeu. Para saber, é preciso bater de porta em porta." },
                { t: "Onde fica a maior concentração", retorno: "Isso se vê no mapa. Falta o que liga a morte à água." }
              ] }
          ],
          registro: function () { return "As mortes se concentram em volta da bomba da Broad Street. Falta saber quem bebia dela: isso é entrevista."; }
        },
        falas: [
          "No quadro de avisos da paróquia, o mapa do bairro com um traço preto por morte. Os traços se amontoam nas ruas em volta da bomba da Broad Street e rareiam perto das outras bombas.",
          "Contagem e localização: o quantitativo mostra onde. E o onde já é metade da pergunta."
        ],
        ev: "mapa",
        prof: "Técnica quantitativa, Aula 05: contar e localizar. O mapa pergunta quanto e onde; ainda não responde por quê. Procure quem responde."
      },
      bomba: {
        falas: [
          "A bomba da Broad Street. A água sai límpida e tem gosto bom, dizem; por isso vêm de longe buscá-la. Ninguém vê o que há a alguns metros abaixo do calçamento."
        ]
      },
      hannah: {
        falas: [
          { q: "hannah", t: "Você é da junta? Aqui em casa todos bebiam da bomba da esquina. A vizinha de cima também, e morreu na terça." },
          { q: "hannah", t: "A família do fundo bebe da bomba da outra rua e ninguém adoeceu. Ninguém tinha perguntado isso a ninguém." },
          "De porta em porta, a pergunta que o mapa não responde: de onde vinha a água desta casa?"
        ],
        ev: "entrevistas",
        prof: "Técnica qualitativa, Aula 05: a entrevista dá sentido ao traço no mapa. Como e por quê: é ela que descobre qual variável importa antes de medir."
      },
      tobias: {
        bancada: {
          titulo: "O quarteirão sem traços", conceito: "Grupo de controle", aviso: "Recorte do mapa original. Cada traço preto é uma morte.", refs: ["Aula 05", "John Snow, domínio público, Wikimedia Commons"],
          etapas: [
            { tipo: "marcar", img: "snow_mapa.webp", larg: [1200, 700], descr: "O mesmo mapa do Soho, com a cervejaria a leste da bomba", alt: "Mapa da cólera no Soho",
              instrucao: "Os setenta operários da cervejaria não bebiam da bomba, e nenhum morreu. Marque a cervejaria no mapa.",
              pista: "fica a leste da bomba, entre a New Street e a Hopkins Street. Procure BREWERY.", fora: "Aqui não é a cervejaria.", zoom: [660, 160, 480, 280],
              regioes: [
                { id: "cerv", x: 892, y: 310, l: 96, a: 170, nome: "Cervejaria", certo: true, retorno: "Isso. Está a uma quadra da bomba, e não há um traço dentro dela." },
                { id: "bomba", x: 650, y: 315, r: 34, nome: "Bomba", retorno: "Esta é a bomba. A cervejaria fica a leste, na mesma rua." },
                { id: "asilo", x: 440, y: 60, l: 200, a: 110, nome: "Work House", retorno: "Este é o asilo dos pobres. Ele também tinha poucas mortes, mas não é a cervejaria." }
              ] },
            { tipo: "escolher", instrucao: "Mesma vizinhança, ar parecido, e nenhum morto. Que papel a cervejaria tem no estudo?",
              pista: "em que essas pessoas são iguais às vizinhas, e em que são diferentes?",
              opcoes: [
                { t: "É uma exceção, e exceções saem da conta", retorno: "Tirar da conta quem não adoeceu esconde a melhor pista do bairro." },
                { t: "É uma amostra pequena demais para usar", retorno: "São setenta pessoas no meio do surto. O que importa é a comparação." },
                { t: "É o grupo de comparação: respira igual e bebe outra coisa", certo: true, retorno: "Isso. Se fosse o ar, seria de esperar mortes ali também." }
              ] }
          ],
          registro: function () { return "A cervejaria fica a uma quadra da bomba, e nenhum operário morreu. Ar parecido, outra bebida: é o grupo de comparação."; }
        },
        falas: [
          { q: "tobias", t: "Setenta homens na cervejaria e nenhum doente. Eles bebem a nossa cerveja, não a água da bomba. Cerveja é feita com água fervida." },
          { q: "tobias", t: "O asilo ali adiante tem poço próprio. Centenas de pessoas e poucos casos. Ninguém contou os que NÃO adoeceram." },
          "Um grupo que não tomou o 'tratamento' e não adoeceu: o que não se vê no mapa é o controle."
        ],
        ev: "cervejaria",
        prof: "O que se vê e o que não se vê, Aula 05, a pergunta de Bastiat: o mapa mostra os mortos; o controle mostra quem foi poupado e por quê. Sem os poupados, o traço engana."
      },
      aldous: {
        falas: [
          { q: "aldous", t: "É o ar podre dos esgotos, meu filho. Todo médico diz. Mas eu ando de casa em casa há uma semana e vou anotando o que me contam." },
          { q: "aldous", t: "O bebê da casa da esquina adoeceu primeiro. A fossa dela fica a um metro da bomba. Não sei o que isso quer dizer." }
        ]
      },
      companhias: {
        falas: [
          "Na mesa da junta, os registros das companhias de água ao sul do rio: casas vizinhas, mesma rua, uma servida por água captada no Tâmisa poluído, a outra rio acima.",
          "Mesma rua, mesmo ar, mesmas pessoas, água diferente. Um experimento que a cidade montou sem querer, com os grupos sorteados pelo encanamento."
        ],
        ev: "companhias",
        prof: "Desenho experimental, Aula 05: grupo de controle e aleatorização. Aqui o sorteio foi feito pelo encanador, e é o que permite falar em causa."
      },
      amostra: {
        bancada: {
          titulo: "Quantas medir", conceito: "Amostragem e margem de erro", quando: "depois", aviso: "Exemplo da Aula 05, para estimar uma média: desvio 15, confiança de 95%. Comparar taxas pede outra conta.", refs: ["Aula 05"],
          etapas: [
            { tipo: "escolher", instrucao: "Para comparar as duas companhias de água, quais casas entram na lista?",
              pista: "taxa é mortes divididas por alguma coisa. Pelo quê?",
              opcoes: [
                { t: "Só as casas onde alguém morreu", retorno: "Assim falta o denominador: você não sabe quantas casas de cada companhia escaparam." },
                { t: "Casas das duas companhias, com e sem morte", certo: true, retorno: "Isso. Sem as casas sem morte, não há taxa para comparar." },
                { t: "As casas de quem aceitar conversar", retorno: "Quem aceita pode ser diferente de quem recusa. A lista se define antes." }
              ] },
            { tipo: "regua", varia: { instrucao: "Agora você pode medir até 200 unidades. Qual é a menor margem, na régua, que cabe?", pista: "margem menor pede mais unidades. Pare antes de passar de 200.", aceita: [2.05, 2.15], alvo: 2.1, linha: [200, "200 unidades"], antes: "Passou de 200 unidades. Aceite uma margem maior.", depois: "Cabe, mas dá para prometer uma margem menor.", certo: "Margem de 2,1. O dobro de unidades não corta a margem pela metade: ela vai de 3 para 2,1." }, instrucao: "Agora, um exemplo de média. Você pode medir até 100 unidades. Qual é a menor margem de erro, na régua, que cabe?",
              pista: "margem menor pede mais unidades. Pare antes de passar de 100.", rotulo: "Margem de erro", un: "", min: 1.5, max: 6, passo: 0.1, inicio: 5, casas: 1, aceita: [2.95, 3.05], alvo: 3,
              leitura: function (e) { return "margem de " + w.Bancada.num(e, 1) + " → " + w.Bancada.num(Math.ceil(Math.pow(1.96 * 15 / e, 2))) + " unidades"; },
              desenhar: function (e) { return w.Bancada.grafico({ x: [1.5, 6], y: [0, 400], mx: [1.5, 3, 4.5, 6], my: [0, 100, 200, 300, 400], cx: 1, ex: "margem de erro", ey: "unidades a medir",
                f: function (v) { return Math.pow(1.96 * 15 / v, 2); }, v: e, linhas: [{ y: 100, t: "100 unidades" }], alt: "Unidades a medir por margem de erro", leitura: this.leitura(e) }); },
              retorno: function (e) { return e < 3 ? "Passou de 100 unidades. Aceite uma margem maior." : "Cabe, mas dá para prometer uma margem menor."; },
              certo: function () { return "Margem de 3, com 97 unidades. Para cortá-la pela metade, seriam 385: quase quatro vezes mais."; } }
          ],
          registro: function () { return "A lista inclui casas com e sem morte. No exemplo da aula, 97 unidades dão margem de 3; metade da margem pede quatro vezes mais."; }
        },
        falas: [
          "Uma folha de contas: não bastam as casas onde alguém morreu; é preciso contar também as casas de cada companhia onde ninguém morreu, para ter a taxa por dez mil casas.",
          "A amostra se define antes, pela fonte de água, e não depois, pelas mortes."
        ],
        ev: "amostra",
        prof: "Amostragem, Aula 05: escolher a parte que representa o todo, definida antes e não pelas mortes. Contar só os casos é o erro que torna qualquer conclusão inválida."
      },
      triangulacao: {
        falas: [
          "A síntese, escrita para a junta: o mapa, as entrevistas e a comparação das companhias erram de formas diferentes e apontam para o mesmo lugar, a água da bomba.",
          "Quando técnicas independentes convergem, a confiança sobe. É isso que a junta pode entender esta noite."
        ],
        ev: "triangulacao",
        prof: "Triangulação, Aula 05: técnicas que erram de formas diferentes vigiando a cegueira umas das outras. Convergiram: agora é argumento."
      }
    },

    decisor: { elenco: "whitcombe", npc: "whitcombe", cargo: "presidente da junta paroquial de St James", credibilidade: 3 },
    gate: {
      incompleto: "Você tem {n} de {total} evidências e quer que a junta desative a bomba mais popular do bairro? Volte com o caso inteiro.",
      pedeLaudo: "Antes de me convencer, organize: qual é a pergunta, qual é o método, qual é o controle.",
      posLaudo: "Está organizado. Agora me convença, porque a junta se reúne esta noite e metade dela acredita no ar podre."
    },

    laudo: {
      retornos: {
        pergunta: { 1: "Ampla demais para uma visita. O mapa mostra ruas, e não a cidade toda.", 2: "Assim você já aceitou que é o ar. A pergunta tem de deixar a água entrar." },
        metodo: { 1: "Fumigar é agir sem saber. O caderno tem duas técnicas que se completam.", 2: "Opinião não localiza a fonte. É preciso contar e perguntar nas casas." },
        controle: { 1: "Paris difere em tudo. Compare quem vive na mesma rua.", 2: "Só com os mortos não há taxa. Quem não adoeceu também conta." }
      },
      sub: "A tríade da Aula 05: pergunta, método, controle.",
      niveis: [
        { chave: "pergunta", titulo: "A PERGUNTA", sub: "o que se quer saber",
          opcoes: ["Por que as mortes se concentram nestas ruas e não nas vizinhas?",
                   "Por que há cólera em Londres?",
                   "O ar do Soho é pior que o de Mayfair?"],
          correta: 0 },
        { chave: "metodo", titulo: "O MÉTODO", sub: "quali, quanti ou os dois",
          opcoes: ["Entrevistas casa a casa mais contagem de mortes por fonte de água",
                   "Fumigar as ruas e esperar",
                   "Perguntar aos médicos o que acham"],
          correta: 0 },
        { chave: "controle", titulo: "O CONTROLE", sub: "com quem comparar",
          opcoes: ["Comparar quem bebeu da bomba com quem não bebeu, na mesma vizinhança",
                   "Comparar o Soho com Paris",
                   "Não precisa de comparação: os mortos bastam"],
          correta: 0 }
      ],
      erro: "O caso não fecha. A pergunta compara ruas; o método junta entrevista e contagem; o controle é quem não bebeu e não adoeceu."
    },

    objecoes: [
      { texto: "É o miasma, o cheiro dos esgotos. Todos os médicos da junta dizem.",
        errado: "A objeção é a explicação pelo ar. Qual evidência mostra que o ar não separa quem morreu de quem escapou?",
        respostas: [
          { ev: "mapa", ganho: 20, reacao: "O mapa mostra as mortes em volta de UMA bomba, não em volta dos esgotos, que estão em todo lado." },
          { ev: "cervejaria", ganho: 20, reacao: "Setenta cervejeiros respirando o mesmo ar e nenhum morto: bebiam água fervida. O ar não escolhe quem poupa; a água escolhe." }
        ] },
      { texto: "Entrevista de morador não é ciência. Gente assustada diz qualquer coisa.",
        errado: "A objeção desqualifica o qualitativo. Qual evidência mostra que a entrevista foi confirmada por técnicas independentes?",
        respostas: [
          { ev: "entrevistas", ganho: 15, reacao: "As entrevistas perguntaram uma coisa só, de onde vinha a água, casa a casa. E cada resposta bate com o traço no mapa." },
          { ev: "triangulacao", ganho: 20, reacao: "Mapa, entrevistas e a comparação das companhias erram de formas diferentes e apontam para a mesma água. Três técnicas convergindo não é gente assustada." }
        ] },
      { texto: "Fechar a bomba é caro e impopular. Metade do bairro vai à junta reclamar.",
        errado: "A objeção é sobre custo e risco. Qual evidência mostra um teste que decide, e uma contagem feita da forma certa?",
        respostas: [
          { ev: "companhias", ganho: 20, reacao: "Ao sul do rio, casas vizinhas com água de duas companhias: mesma rua, mesmo ar. A comparação decide sem fechar bomba nenhuma." },
          { ev: "amostra", ganho: 15, reacao: "E a contagem certa inclui as casas onde ninguém morreu, por companhia. Sem a taxa, qualquer lado da junta pode dizer o que quiser." }
        ] }
    ],

    vitoria: {
      alternativa: "Whitcombe convence a junta na mesma noite: a alavanca da bomba é retirada de manhã, e a paróquia encomenda o levantamento casa a casa por companhia de água, com as casas sem mortos contadas junto. <b>Você não retirou alavanca nenhuma</b>: quem decidia mudou de ideia porque a pergunta, o método e o controle estavam na mesa.",
      real: "O surto de Broad Street começou em 31 de agosto de 1854; em três dias, 200 mortos, dos quais 127 só em 2 de setembro. Mais de 500 até 10 de setembro. Na noite de 7 de setembro John Snow apresentou o mapa e as visitas à junta paroquial de St James, e a alavanca da bomba foi retirada no dia seguinte, quando o surto já declinava. O levantamento porta a porta do vigário assistente Henry Whitehead, que acreditava no miasma, achou o caso inicial e a fossa a um metro do poço. O relatório oficial de 1855 atribuiu a epidemia ao miasma; a teoria da água só foi aceita décadas depois. Snow morreu em 1858. <b>Mapa, entrevistas e comparação: o método estava certo antes de a teoria existir.</b>",
      refs: [1, 10, 6],
      fonte: "Snow, J. On the Mode of Communication of Cholera (2. ed., 1855); Johnson, S. The Ghost Map (2006)."
    },
    derrota: {
      real: "A junta manteve a fumigação, e o surto declinou sozinho, como os surtos fazem. Na história real a alavanca foi retirada em 8 de setembro de 1854, mas o relatório oficial de 1855 ficou com o miasma, e a água só foi aceita como causa décadas depois, tarde demais para os surtos seguintes.",
      refs: [10],
      fonte: "Johnson, S. The Ghost Map (2006).",
      dica: "Ele acredita no ar. Comece pelo mapa e pelos cervejeiros que o ar não poupou, depois mostre que três técnicas convergem, e feche com o experimento das companhias."
    }
  });
})(window);
