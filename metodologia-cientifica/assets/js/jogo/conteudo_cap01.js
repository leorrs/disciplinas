/* ============================================================
   Chrono Método — conteudo_cap01.js
   Capítulo 1 (Aula 01): Hospital Geral de Viena, maio de 1847,
   as duas clínicas obstétricas. Missão: convencer o diretor da
   Primeira Clínica a adotar a lavagem das mãos com cloreto de cal
   e o registro de mortalidade por ala, uma hipótese que arrisca um
   número e pode falhar.
   NPCs fictícios representativos; Semmelweis, Kolletschka e a
   história real ficam no cartão e no epílogo (refs da Aula 01).
   Sincronia: cada evidência aponta a seção da aula (sec).
   ============================================================ */
(function (w) {
  "use strict";

  var BRANDNER = { sprite: "mc_brandner", corpo: "A", pele: 1, cabelo: { estilo: 1, cor: 5 }, mobilidade: "pe", roupa: "terno", oculos: true, barba: true };
  var GRETA = { sprite: "mc_greta", corpo: "B", pele: 0, cabelo: { estilo: 6, cor: 6 }, mobilidade: "pe", roupa: "uniforme" };
  var ANTON = { sprite: "mc_anton", corpo: "A", pele: 1, cabelo: { estilo: 2, cor: 2 }, mobilidade: "pe", roupa: "jaleco" };
  var ILSE = { sprite: "mc_ilse", corpo: "B", pele: 2, cabelo: { estilo: 5, cor: 1 }, mobilidade: "pe", roupa: "vestido", oculos: true };
  var MATTHIAS = { sprite: "mc_matthias", corpo: "A", pele: 3, cabelo: { estilo: 3, cor: 0 }, mobilidade: "pe", roupa: "macacao", barba: true };

  w.Capitulo.montar({
    id: "cap01", aula: 1,
    titulo: "Capítulo 1: as duas clínicas de Viena",
    epoca: "Hospital Geral de Viena · maio de 1847",
    conceitoChave: "hipótese falseável e o ciclo observação, problema, hipótese, teste",
    viagem: { ano: 1847, lugar: "VIENA", detalhe: "maio · a Primeira Clínica Obstétrica" },
    kit: "Classificador de pesquisa (objetivo, abordagem, natureza)",
    cartao: {
      titulo: "AS DUAS CLÍNICAS",
      sub: "Hospital Geral de Viena · maio de 1847 · a maternidade mais temida da Europa",
      texto: "Duas clínicas obstétricas no mesmo hospital, com admissão em dias alternados. Na Primeira, a dos médicos e " +
             "estudantes, a febre puerperal mata uma mãe em cada dez, em alguns meses uma em cada cinco. Na Segunda, a das " +
             "parteiras, morre uma em cinquenta. As mulheres imploram para não cair na Primeira. O diretor acredita que a " +
             "causa é o ar. Um assistente acaba de voltar de viagem com uma notícia terrível sobre um professor.",
      botao: "Entrar em 1847 ▶",
      citacao: { texto: "O conhecimento está disperso entre muitas pessoas.",
                 autor: "Paráfrase de Friedrich A. Hayek, The Use of Knowledge in Society (1945)" }
    },
    elenco: {
      brandner: { nome: "Prof. Hofrat Brandner", tag: "diretor da Primeira Clínica", av: BRANDNER },
      greta: { nome: "Greta", tag: "parteira-chefe da Segunda Clínica", av: GRETA },
      anton: { nome: "Anton", tag: "estudante de medicina", av: ANTON },
      ilse: { nome: "Ilse", tag: "escrivã do hospital", av: ILSE },
      matthias: { nome: "Matthias", tag: "assistente do necrotério", av: MATTHIAS }
    },
    chegada: [
      "Você está na enfermaria da Primeira Clínica. Dezoito por cento de mortalidade no mês passado; na Segunda Clínica, do outro lado do pátio, dois. Mesma cidade, mesmo prédio, mesma febre.",
      "Seis evidências entre a enfermaria e a sala do diretor. Aula 01 na veia: observe, compare os grupos e procure a hipótese que arrisca um número. Quem decide aqui é o diretor da Primeira Clínica, e ele acredita no ar ruim."
    ],

    ev: {
      tabela: { nome: "A tabela de mortalidade das duas clínicas", conceito: "Observação sistemática e comparação de grupos",
        sec: "sec-metodo", secTitulo: "O método científico",
        texto: "Os registros de 1841 a 1846, lado a lado: na Primeira Clínica, quase dez por cento das mães morrem; na Segunda, quase quatro. Mesmo hospital, mesma cidade, admissão em dias alternados. Um grupo tem algo que o outro não tem." },
      rotina: { nome: "A rotina da manhã: do necrotério à enfermaria", conceito: "Hipótese causal: partículas cadavéricas nas mãos",
        sec: "sec-ciclo", secTitulo: "O ciclo da pesquisa na engenharia",
        texto: "Os estudantes dissecam cadáveres às sete e examinam as parturientes às oito, com as mesmas mãos, lavadas com sabão quando lavadas. Na Segunda Clínica, as parteiras não fazem autópsia. É a diferença que a tabela não mostra e o corredor mostra." },
      parteiras: { nome: "O que as parteiras sabem e ninguém pergunta", conceito: "Conhecimento disperso: a informação existia",
        sec: "sec-conhecimento", secTitulo: "Tipos de conhecimento",
        texto: "A parteira-chefe conta que as mulheres preferem dar à luz na rua a entrar na Primeira Clínica, e que as que chegam já paridas quase não pegam a febre. Ninguém da faculdade perguntou a ela. O conhecimento estava ali, disperso, sem valer como evidência." },
      kolletschka: { nome: "A morte do professor Kolletschka", conceito: "A analogia que gera a hipótese",
        sec: "sec-ciencia", secTitulo: "O que é ciência?",
        texto: "Em março, o professor de medicina legal morreu depois de um corte de bisturi durante uma autópsia. O laudo descreve o mesmo quadro das mães que morrem de febre puerperal. Se a doença é a mesma, a causa entrou pela ferida: alguma coisa do cadáver." },
      cloro: { nome: "A bacia de cloreto de cal", conceito: "Previsão arriscada: o teste que pode falhar",
        sec: "sec-falsea", secTitulo: "Falseabilidade: a régua de Popper",
        texto: "Uma bacia com solução de cloreto de cal na entrada da enfermaria, e a ordem: toda mão que vem da sala de autópsia se lava aqui, até o cheiro de cadáver sumir. Se a hipótese estiver certa, a mortalidade da Primeira cai ao nível da Segunda. Se não cair, a hipótese morre." },
      previsao: { nome: "O número que derruba ou salva a ideia", conceito: "Falseabilidade: dizer antes o que refutaria",
        sec: "sec-replicacao", secTitulo: "Simulador: o poder da replicação",
        texto: "Escrito antes de começar: a mortalidade da Primeira Clínica, de dezoito por cento em abril, deve cair para perto de dois por cento em poucos meses, e deve ficar lá enquanto a lavagem for cumprida. Um mês bom não prova nada; dois anos de registro por ala provam ou derrubam." }
    },

    mapaA: {
      sala: "cap01_a",
      linhas: [
        "TTTTTTTTTTTTTTTTTTTTTTTT",
        "T..qq....a....b..PP....T",
        "T......................T",
        "T..LL..LL..LL..LL..LL..T",
        "T..LL..LL..LL..LL..LL..T",
        "T......................T",
        "T..LL..LL..LL..LL..LL..T",
        "T..LL..LL..LL..LL..LL..T",
        "T.........dd...........T",
        "TTTTTTTTTTTTTTTTTTTTTTTT"
      ],
      legenda: {
        ".": { tile: "tapete" }, T: { tile: "parede", solido: true },
        q: { tile: "quadro", solido: true }, a: { tile: "porta", solido: true },
        b: { tile: "caixote", solido: true }, P: { tile: "porta", solido: true },
        L: { tile: "mesa", solido: true }, d: { tile: "mesa", solido: true }
      },
      spawn: { x: 11, y: 5 },
      local: "🏥 Primeira Clínica Obstétrica · Viena · maio de 1847",
      luz: { cor: "#e9dccb", alpha: 0.12 },
      pontos: [
        { x: 3, y: 1, id: "tabela", rotulo: "Quadro de mortalidade por clínica" },
        { x: 9, y: 1, id: "rotina", rotulo: "Porta da sala de autópsia" },
        { x: 14, y: 1, id: "cloro", rotulo: "Bacia de cloreto de cal" },
        { x: 10, y: 8, id: "previsao", rotulo: "Mesa da escrivã: registro por ala" },
        { x: 17, y: 1, id: "porta_dir", rotulo: "Sala do diretor" }
      ],
      npcs: [
        { x: 6, y: 5, id: "greta", nome: "Greta", avatar: GRETA, dir: 0 },
        { x: 13, y: 2, id: "anton", nome: "Anton", avatar: ANTON, dir: 0 },
        { x: 13, y: 8, id: "ilse", nome: "Ilse", avatar: ILSE, dir: 3 }
      ]
    },

    mapaB: {
      sala: "cap01_b",
      linhas: [
        "################",
        "#..qq.....Gee..#",
        "#..............#",
        "#..mmm....k....#",
        "#..............#",
        "#..............#",
        "#.......p......#",
        "################"
      ],
      legenda: {
        ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
        q: { tile: "quadro", solido: true },
        G: { tile: "carpete", solido: true, obj: "prateleira" }, e: { tile: "carpete", solido: true },
        m: { tile: "mesa", solido: true }, k: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 8, y: 5 },
      local: "🏛️ Sala do diretor · o livro de óbitos da faculdade",
      luz: { cor: "#cdd9ff", alpha: 0.10 },
      pontos: [
        { x: 10, y: 3, id: "kolletschka", rotulo: "Livro de óbitos da faculdade" },
        { x: 8, y: 6, id: "porta_enf", rotulo: "Voltar à enfermaria" }
      ],
      npcs: [
        { x: 4, y: 2, id: "brandner", nome: "Prof. Hofrat Brandner", avatar: BRANDNER, dir: 0 },
        { x: 12, y: 5, id: "matthias", nome: "Matthias", avatar: MATTHIAS, dir: 1 }
      ]
    },
    portas: { porta_dir: "B", porta_enf: "A" },

    achados: {
      tabela: {
        bancada: {
          titulo: "O que a tabela permite dizer", conceito: "Associação e causa", aviso: "Valores arredondados dos registros de 1841 a 1846.", refs: ["Aula 01"],
          etapas: [
            { tipo: "escolher", desenho: function () { return w.Bancada.barras({ alt: "Mortes de mães por cem partos nas duas clínicas", max: 12, un: "%", itens: [{ t: "Primeira", v: 10 }, { t: "Segunda", v: 4 }] }); },
              instrucao: "Mortes de mães em cada cem partos. O dia da chegada decide a clínica. O que a tabela permite afirmar?",
              pista: "a tabela compara grupos. Ela diz onde, e ainda não diz por quê.",
              opcoes: [
                { t: "Que os estudantes levam a doença às mães", retorno: "Pode ser, mas isso já é explicação. A tabela não mostra o que cada clínica faz." },
                { t: "Que se morre mais na Primeira, e falta saber por quê", certo: true, retorno: "Isso. É a observação. A causa ainda precisa de hipótese e de teste." },
                { t: "Que a Primeira recebe as mães mais doentes", retorno: "A tabela não informa o estado das mães, e quem decide a clínica é o dia da chegada." }
              ] },
            { tipo: "escolher", instrucao: "Alguém diz: “a culpa é da superlotação”. O que você confere primeiro?",
              pista: "se essa fosse a causa, qual das duas clínicas estaria mais cheia?",
              opcoes: [
                { t: "Se a Primeira é mesmo a mais cheia", certo: true, retorno: "Isso. Uma explicação só serve se ela também for diferente entre os dois grupos." },
                { t: "Se os médicos concordam com a ideia", retorno: "Concordância não testa nada. É preciso olhar para as duas clínicas." },
                { t: "Se há superlotação em outras cidades", retorno: "A pergunta é sobre estas duas. A comparação está aqui." }
              ] }
          ],
          registro: function () { return "A diferença entre as clínicas é observação. Para explicá-la, procuro o que muda de uma para a outra, e testo."; }
        },
        falas: [
          "Os registros das duas clínicas, lado a lado, de 1841 a 1846: quase dez por cento de mortes na Primeira, quase quatro na Segunda. Em abril deste ano, dezoito por cento aqui.",
          { q: "anton", t: "Todo mundo sabe que a Primeira é pior. Dizem que é o ar, a superlotação, o medo das pacientes. Ninguém mediu nada, só dizem." }
        ],
        ev: "tabela",
        prof: "Dois grupos, mesmo prédio, mortalidades diferentes: isso é observação sistemática. A Aula 01 chama de método: antes de explicar, comparar. Anote no caderno e procure o que um grupo tem e o outro não."
      },
      rotina: {
        falas: [
          "A porta do corredor que vem da sala de autópsia. Pelo cheiro, os estudantes acabaram de passar: dissecaram às sete e examinam as parturientes às oito, com as mesmas mãos.",
          "Na Segunda Clínica, as parteiras não fazem autópsia nenhuma. É a diferença que a tabela não mostra e o corredor mostra."
        ],
        ev: "rotina",
        prof: "Aí está a hipótese causal: alguma coisa do cadáver viaja nas mãos até a parturiente. O ciclo da Aula 01: observação, problema, hipótese. Falta o teste."
      },
      greta: {
        falas: [
          { q: "greta", t: "Você é da faculdade? Então me diga por que as moças preferem parir na rua a entrar na Primeira Clínica." },
          { q: "greta", t: "As que chegam já paridas quase não pegam a febre. Trinta anos aqui e ninguém da faculdade me perguntou nada." },
          "As parteiras sabem algo que a faculdade não sabe, porque ninguém perguntou."
        ],
        ev: "parteiras",
        prof: "Hayek, na abertura da Aula 01: o conhecimento existe disperso entre incontáveis pessoas. A parteira tinha um dado que a faculdade inteira ignorava. Perguntar é método."
      },
      cloro: {
        requer: "rotina",
        trava: ["Uma bacia com um líquido de cheiro forte. Sem saber de onde vem o perigo, não sei o que ela testa. Melhor entender a rotina da manhã primeiro."],
        falas: [
          "Uma bacia de solução de cloreto de cal na entrada da enfermaria. A ordem, escrita à mão: toda mão que vem da sala de autópsia se lava aqui até o cheiro de cadáver sumir.",
          "Se a hipótese das partículas cadavéricas estiver certa, a mortalidade daqui cai ao nível da Segunda Clínica. Se não cair, a hipótese morre. É um teste que pode falhar."
        ],
        ev: "cloro",
        prof: "Régua de Popper, Aula 01: uma hipótese é científica quando algum resultado pode derrubá-la. A bacia é o teste. Guarde a previsão junto, é ela que dá valor ao resultado."
      },
      previsao: {
        bancada: {
          titulo: "Escrever antes o que derruba", conceito: "Hipótese que pode ser refutada", quando: "depois", aviso: "A chance de 20% é o exemplo didático da Aula 01.", refs: ["Aula 01"],
          etapas: [
            { tipo: "escolher", instrucao: "A hipótese: lavar as mãos com solução de cloreto de cal baixa a mortalidade da Primeira ao nível da Segunda. Que resultado conta contra ela?",
              pista: "procure o resultado que ela diz que não vai acontecer.",
              opcoes: [
                { t: "A mortalidade cair só um pouco no verão", retorno: "Uma queda pequena num mês pode ser acaso. Falta dizer com que lavagem e por quanto tempo." },
                { t: "A lavagem ser cumprida e a mortalidade não cair", certo: true, retorno: "Isso. É o resultado que conta contra ela. Escrita antes, a previsão não pode mudar depois." },
                { t: "Os médicos se recusarem a lavar as mãos", retorno: "Aí o teste não aconteceu. Sem lavagem, a hipótese não foi posta à prova." }
              ] },
            { tipo: "regua", varia: { instrucao: "Agora a chance de todas aprovarem o falso tem de ficar abaixo de 0,1%. No mínimo, quantas equipes independentes?", pista: "três equipes dão 0,8%. Continue multiplicando por 20%.", aceita: [5, 5], alvo: 5, linha: [0.1, "0,1%"], antes: "Ainda está acima de 0,1%.", depois: "Já caiu abaixo de 0,1% antes disso. Ache o menor número que basta.", certo: "Cinco equipes: 0,03%. Com quatro, ainda é 0,16%." }, instrucao: "Suponha que um estudo sozinho aprove uma ideia falsa em 20% das vezes. No mínimo, quantas equipes precisam aprová-la para a chance cair abaixo de 1%?",
              pista: "a ideia falsa precisa passar em todas: 20% de 20% de 20%...", rotulo: "Equipes independentes", un: "equipes", min: 1, max: 6, passo: 1, inicio: 1, casas: 0, aceita: [3, 3], alvo: 3,
              leitura: function (n) { return w.Bancada.num(n) + (n > 1 ? " equipes" : " equipe") + " → " + w.Bancada.num(100 * Math.pow(0.2, n), 2) + "% de chance"; },
              desenhar: function (n) { return w.Bancada.grafico({ x: [1, 6], y: [0, 20], mx: [1, 2, 3, 4, 5, 6], my: [0, 5, 10, 15, 20], ex: "equipes independentes", ey: "chance de aprovar o falso (%)",
                f: function (v) { return 100 * Math.pow(0.2, v); }, v: n, linhas: [{ y: 1, t: "1%" }], alt: "Chance de uma ideia falsa passar por todas as equipes", leitura: this.leitura(n) }); },
              retorno: function (n) { return n < 3 ? "Ainda está acima de 1%." : "Já caiu abaixo de 1% antes disso. Ache o menor número que basta."; },
              certo: function () { return "0,2 × 0,2 × 0,2 = 0,8%. Só vale se as equipes forem independentes: com o mesmo lote e a mesma planilha, elas podem errar juntas."; } }
          ],
          registro: function () { return "A hipótese cai se a lavagem for cumprida e a mortalidade não cair. Três estudos independentes aprovando a mesma ideia falsa: 0,8% de chance."; }
        },
        falas: [
          "Na mesa da escrivã, o caderno de registro por ala e uma folha: a previsão, escrita antes de começar. De dezoito por cento para perto de dois em poucos meses, e ficar lá enquanto a lavagem for cumprida.",
          { q: "ilse", t: "Eu anoto cada parto e cada morte, por ala e por dia. Se você quer que os números falem, é aqui que eles ficam." }
        ],
        ev: "previsao",
        prof: "Dizer ANTES o número que derruba ou salva a ideia, e registrar por ala, mês a mês, é o que separa evidência de anedota. Replicação, Aula 01."
      },
      kolletschka: {
        falas: [
          "O livro de óbitos da faculdade. Março: o professor Kolletschka, ferido por um bisturi de aluno durante uma autópsia. Febre, pleurisia, pericardite, peritonite, meningite. O mesmo quadro das mães que morrem de febre puerperal.",
          "Se a doença é a mesma, a causa entrou pela ferida: alguma coisa do cadáver. E os estudantes vêm do cadáver para a parturiente todo dia."
        ],
        ev: "kolletschka",
        prof: "A analogia que gera a hipótese. Ciência, na Aula 01, é observação, raciocínio e uma explicação que pode ser testada. Agora você tem a explicação."
      },
      anton: {
        falas: [
          { q: "anton", t: "Dissecar de manhã e examinar as pacientes depois é a rotina de todo estudante. É assim que se aprende, é assim que a Primeira Clínica forma médicos." },
          { q: "anton", t: "Lavar as mãos com sabão a gente lava. Cheiro de cadáver, ninguém tira mesmo." }
        ]
      },
      ilse: {
        falas: [
          { q: "ilse", t: "Registro por ala e por dia, desde 1841. Os números estão aqui, na minha mesa. Ninguém veio olhar." }
        ]
      },
      matthias: {
        falas: [
          { q: "matthias", t: "Eu preparo os corpos para a aula das sete. Os estudantes saem daqui direto para a enfermaria, o professor exige que examinem as pacientes logo depois." },
          { q: "matthias", t: "O professor Kolletschka morreu de um corte de nada. Um corte de nada." }
        ]
      }
    },

    decisor: { elenco: "brandner", npc: "brandner", cargo: "diretor da Primeira Clínica Obstétrica", credibilidade: 3 },
    gate: {
      incompleto: "Você tem {n} de {total} evidências e quer que eu mude a rotina de uma clínica inteira? Volte quando tiver o caso completo.",
      pedeLaudo: "Antes de me convencer, organize o que tem: qual é a pergunta, qual é a hipótese, o que a derrubaria. Sem isso, é palpite de visitante.",
      posLaudo: "Está organizado, pelo menos. Agora me convença, porque o conselho da faculdade vai me perguntar tudo o que eu perguntar a você."
    },

    laudo: {
      retornos: {
        pergunta: { 1: "Ampla demais: o caderno compara duas clínicas, e é essa diferença que se pode explicar.", 2: "Acalmar não explica. A pergunta precisa mirar a diferença entre as clínicas." },
        hipotese: { 0: "O ar e a lotação não separam as duas clínicas. O que uma faz e a outra não?", 2: "Sorte não se testa. Procure o que os estudantes fazem de manhã." },
        teste: { 1: "Concordância não testa nada. Falta um resultado que derrube a ideia.", 2: "Esperar não muda a causa. O teste precisa mexer no que você suspeita." }
      },
      sub: "A tríade da Aula 01: pergunta, hipótese e o teste que pode derrubá-la.",
      niveis: [
        { chave: "pergunta", titulo: "A PERGUNTA", sub: "o que se quer saber",
          opcoes: ["Por que a Primeira Clínica mata mais mães que a Segunda, no mesmo hospital?",
                   "Por que mulheres morrem de febre puerperal?",
                   "Como acalmar as pacientes que pedem a Segunda Clínica?"],
          correta: 0 },
        { chave: "hipotese", titulo: "A HIPÓTESE", sub: "a resposta arriscada",
          opcoes: ["A febre vem do ar ruim da enfermaria superlotada",
                   "Médicos e estudantes levam partículas cadavéricas das autópsias às parturientes",
                   "As parteiras da Segunda Clínica têm mais sorte"],
          correta: 1 },
        { chave: "teste", titulo: "O TESTE", sub: "o que derrubaria a hipótese",
          opcoes: ["Lavar as mãos com cloro antes de cada exame deve baixar a mortalidade da Primeira ao nível da Segunda; se não baixar, a hipótese cai",
                   "Perguntar aos médicos se concordam com a hipótese",
                   "Esperar o verão para ver se a febre melhora"],
          correta: 0 }
      ],
      erro: "O caso não fecha. A pergunta compara os dois grupos; a hipótese aponta o que só um grupo tem; o teste diz o número que a derrubaria."
    },

    objecoes: [
      { texto: "Febre puerperal é atmosférica, epidêmica. Todo tratado da Europa diz isso. Uma tabela de escrivã não muda a doutrina.",
        errado: "Isso não responde à doutrina do ar. Qual evidência mostra que o MESMO ar dá mortalidades diferentes?",
        respostas: [
          { ev: "tabela", ganho: 25, reacao: "A mesma atmosfera, o mesmo prédio, duas mortalidades. A doutrina do ar não explica a diferença." },
          { ev: "parteiras", ganho: 20, reacao: "Quem não faz autópsia não carrega o que mata. As parteiras sabiam, e ninguém perguntou." }
        ] },
      { texto: "Você está acusando os meus médicos e os meus alunos de matar as pacientes. Isso é ofensa, não ciência.",
        errado: "Não é sobre culpa, é sobre o caminho do agente. Qual evidência mostra que a causa vem do cadáver, não da má vontade?",
        respostas: [
          { ev: "kolletschka", ganho: 20, reacao: "Ninguém acusa: Kolletschka morreu com o mesmo quadro depois de um corte na autópsia. O agente vem do cadáver, não da má vontade." },
          { ev: "rotina", ganho: 15, reacao: "A rotina vai da sala de autópsia à enfermaria sem lavar as mãos. É o caminho, não a pessoa." }
        ] },
      { texto: "E se eu adotar essa bacia e nada mudar? Viro chacota do conselho por causa de um assistente que voltou de viagem com ideias.",
        errado: "A objeção é sobre o risco de errar. Qual evidência diz, antes, o que aconteceria se a hipótese estiver errada?",
        respostas: [
          { ev: "cloro", ganho: 15, reacao: "É justamente por poder falhar que vale a pena testar. Um mês de registro por ala decide, e o senhor perde pouco." },
          { ev: "previsao", ganho: 15, reacao: "Escrevemos antes o número: cair de dezoito para perto de dois por cento. Se não cair, o senhor tem o direito de rir de mim." }
        ] }
    ],

    vitoria: {
      alternativa: "Brandner assina a ordem naquela tarde: toda mão que vem da sala de autópsia se lava na solução de cloreto de cal, e a escrivã passa a registrar a mortalidade por ala, mês a mês, com a previsão pregada na parede. <b>Você não lavou uma mão sequer</b>: quem decidia mudou de ideia porque a evidência foi organizada como pergunta, hipótese e teste.",
      real: "Em maio de 1847, Ignaz Semmelweis, assistente da Primeira Clínica, impôs a lavagem das mãos com solução de cloreto de cal. A mortalidade caiu de cerca de dezoito por cento em abril para perto de dois por cento nos meses seguintes, o nível da Segunda Clínica. Nem por isso ele convenceu o meio médico: sem uma teoria que explicasse o agente, foi ridicularizado, deixou Viena em 1850 e só publicou o seu livro em 1861, num tom que afastou ainda mais os leitores. Morreu em 1865, num asilo, antes de a teoria microbiana de Pasteur e a antissepsia de Lister mostrarem que estava certo. <b>A informação existiu por vinte anos sem virar decisão.</b>",
      refs: [9, 4, 5],
      fonte: "Semmelweis, I. Die Aetiologie, der Begriff und die Prophylaxis des Kindbettfiebers (1861); Nuland, S. B. The Doctors' Plague (2003)."
    },
    derrota: {
      real: "A doutrina do ar venceu a reunião, como venceu a Europa por mais vinte anos. Na história real, Semmelweis conseguiu impor a bacia na sua própria clínica em 1847, mas não convenceu a medicina: morreu em 1865 sem reconhecimento, e a febre puerperal seguiu matando onde ninguém lavava as mãos, até a antissepsia de Lister e a teoria microbiana de Pasteur.",
      refs: [9],
      fonte: "Nuland, S. B. The Doctors' Plague (2003).",
      dica: "Ele acredita no ar. Comece pela comparação entre as duas clínicas, que o ar não explica, e só depois mostre o caminho do agente. Guarde a bacia e a previsão para a objeção do risco."
    }
  });
})(window);
