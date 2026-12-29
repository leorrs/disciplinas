/* ============================================================
   Chrono Bancada — conteudo_cap03.js
   Capítulo 3 (Aula 03): laboratório federal de ensaio de
   materiais, Berlim, meados dos anos 1980, véspera da expedição
   do ensaio interlaboratorial de desgaste.
   Missão: convencer o coordenador a segurar as caixas e escrever
   no protocolo o que a folha de condições deixou em aberto,
   umidade, limpeza, rugosidade de partida e assentamento, antes
   de mandar as amostras pelo correio.

   NPCs de época fictícios representativos. O ensaio, as condições
   e os números do epílogo são os publicados por CZICHOS, BECKER e
   LEXOW em Wear 114 (1987) 109-130, o artigo da Aula 03: mais de
   trinta laboratórios em sete países, esfera de 10 mm contra
   disco, alumina α e aço AISI 52100 nas quatro combinações, 10 N,
   0,1 m/s, 1 km, temperatura ambiente, de três a cinco ensaios
   por combinação em cada casa.
   ============================================================ */
(function (w) {
  "use strict";

  var VIETZE = { sprite: "fig_vietze", corpo: "A", pele: 1, cabelo: { estilo: 5, cor: 6 }, mobilidade: "pe", roupa: "terno", oculos: true };
  var INES = { sprite: "pb_ines", corpo: "B", pele: 2, cabelo: { estilo: 6, cor: 1 }, mobilidade: "pe", roupa: "jaleco" };
  var AYLA = { sprite: "pb_ayla", corpo: "B", pele: 3, cabelo: { estilo: 5, cor: 0 }, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var GERD = { sprite: "pb_gerd", corpo: "A", pele: 0, cabelo: { estilo: 1, cor: 5 }, mobilidade: "cadeira", roupa: "macacao", barba: true };

  w.Capitulo.montar({
    id: "cap03", aula: 3,
    titulo: "Capítulo 3: as caixas prontas para o correio",
    epoca: "Laboratório federal de materiais · Berlim · anos 1980",
    conceitoChave: "da pergunta aos requisitos: o que a folha deixa em aberto",
    viagem: { ano: 1985, lugar: "BERLIM",
              detalhe: "meados dos anos 1980 · véspera da expedição das amostras" },
    kit: "Lista de requisitos",
    cartao: {
      titulo: "BERLIM",
      sub: "meados dos anos 1980 · instituto federal de ensaio de materiais",
      texto: "Amanhã de manhã saem pelo correio caixas idênticas de esferas e discos para mais de " +
             "trinta laboratórios em sete países, todas com a mesma folha de condições de uma " +
             "página. Se o que voltar for diferente, ninguém vai saber dizer se a culpa é do " +
             "material, da máquina ou do ar da sala. Você tem a noite.",
      botao: "Entrar nos anos 1980 ▶"
    },
    elenco: {
      vietze: { nome: "Dr. Roland Vietze", tag: "coordenador do ensaio interlaboratorial", av: VIETZE },
      ines: { nome: "Ines Kolbe", tag: "técnica dos tribômetros", av: INES },
      ayla: { nome: "Ayla Demir", tag: "metrologia dimensional", av: AYLA },
      gerd: { nome: "Gerd Naumann", tag: "preparação e expedição de amostras", av: GERD }
    },
    chegada: [
      "Salão comprido, seis tribômetros ligados, cheiro de solvente e o zumbido de um registrador de papel. Numa mesa ao fundo, caixas de papelão lacradas pela metade.",
      "Seis evidências nesta época, e uma delas está na sala de expedição, com o coordenador. Aqui ninguém errou ainda: é justamente por isso que dá para consertar."
    ],

    ev: {
      folha: { nome: "A folha de condições, uma página", conceito: "Requisito é o que está escrito, não o que se supõe",
        texto: "Afixada no quadro, encabeçada por 'execute os ensaios no seguinte procedimento combinado', porque norma para isto não existe: carga normal 10 N, velocidade de deslizamento 0,1 m/s, distância total 1 km, temperatura ambiente, esfera de 10 mm contra disco de 40 mm, pista de 32 mm, quatro combinações do par entre alumina e aço de rolamento, de três a cinco ensaios por combinação em cada casa. É mais do que a prática corrente fixa hoje. E não diz uma palavra sobre umidade, sobre como limpar a amostra nem sobre a rugosidade de partida do disco; sobre a fixação, diz o pior que uma folha pode dizer, que o suporte da esfera e do disco fica a critério de cada laboratório." },
      higrografo: { nome: "A carta do higrógrafo do salão", conceito: "Variável perturbadora não declarada",
        texto: "O tambor do higrógrafo guarda o ano inteiro do salão, e o traço passeia de um inverno seco a um verão abafado. No caderno da Ines, dois ensaios do mesmo par, na mesma máquina, com o mesmo operador: um de janeiro, um de julho. Atrito diferente, desgaste diferente. Em ensaio a seco a umidade não fica do lado de fora do contato: ela entra nele." },
      repetibilidade: { nome: "O piso de repetibilidade da casa", conceito: "Repetibilidade × reprodutibilidade",
        texto: "No registrador, a série de cinco ensaios da mesma combinação, mesma máquina, mesma semana, mesmo operador. O diâmetro da marca de desgaste na esfera fecha dentro de poucos por cento; a taxa de desgaste, tirada da inclinação do deslocamento contra a distância percorrida, abre bem mais que isso. Este é o PISO da casa. Nenhum laboratório vai ficar melhor do que o próprio piso, e a diferença entre laboratórios só significa alguma coisa quando comparada com ele." },
      assentamento: { nome: "A meia-lua no pino de topo plano", conceito: "Geometria de contato: o que a máquina impõe",
        texto: "No estereomicroscópio, a marca de contato de um pino de topo plano ensaiado ontem: não é um disco, é uma meia-lua encostada na borda. O pino apoiou numa aresta, a pressão real não foi a calculada e a área que desgastou não foi a nominal. Cada tribômetro do mundo segura o pino de um jeito, e não há linha nenhuma dizendo como verificar isso. Uma esfera de 10 mm não tem esse problema: ela toca onde tocar, e toca sempre igual." },
      limpeza: { nome: "Dois solventes na mesma casa", conceito: "Procedimento não escrito é procedimento diferente",
        texto: "O Gerd mostra as duas bancadas de preparação do próprio instituto: uma limpa em ultrassom com um solvente, a outra desengraxa com outro e seca ao ar. E há a amostra que passou a noite descoberta sobre a bancada, esperando a máquina vagar. Nenhuma dessas três coisas desobedece à folha de condições, porque a folha não fala delas." },
      caixa: { nome: "A caixa lacrada pela metade", conceito: "Alcance do ensaio: quem vai receber isto",
        texto: "Na sala de expedição, o jogo completo: esferas e discos do mesmo lote, embalados iguais, uma caixa por laboratório, mais de trinta caixas para sete países. Em cima de cada uma, a folha de uma página. A lista de endereços vai de um porto do mar do Norte a uma capital de verão úmido, e todas recebem exatamente a mesma instrução sobre o ar em que devem ensaiar: nenhuma." }
    },

    mapaA: {
      sala: "cap03_a",
      linhas: [
        "########################",
        "#..Sss...........Sss...#",
        "#......................#",
        "#.Bbb....Bbb....Bbb....#",
        "#......................#",
        "#..........cc..........#",
        "#......................#",
        "#.Bbb....Bbb....Bbb....#",
        "#......................#",
        "#....q.............gg..p",
        "#......................#",
        "########################"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        B: { tile: "chao_lab", solido: true, obj: "bancada" },
        b: { tile: "chao_lab", solido: true },
        S: { tile: "chao_lab", solido: true, obj: "prateleira" },
        s: { tile: "chao_lab", solido: true },
        c: { tile: "console", solido: true },
        q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 8 },
      local: "🔬 Salão dos tribômetros · Berlim · anos 1980",
      luz: { cor: "#cdd9ff", alpha: 0.10 },
      pontos: [
        { x: 5, y: 9, id: "folha", rotulo: "Quadro: folha de condições" },
        { x: 3, y: 1, id: "higrografo", rotulo: "Higrógrafo do salão" },
        { x: 11, y: 5, id: "repetibilidade", rotulo: "Registrador de papel" },
        { x: 2, y: 7, id: "assentamento", rotulo: "Estereomicroscópio" },
        { x: 23, y: 9, id: "porta_exp", rotulo: "Sala de expedição" }
      ],
      npcs: [
        { x: 19, y: 8, id: "gerd", nome: "Gerd Naumann", avatar: GERD, dir: 0 },
        { x: 9, y: 4, id: "ines", nome: "Ines Kolbe", avatar: INES, dir: 0 },
        { x: 17, y: 2, id: "ayla", nome: "Ayla Demir", avatar: AYLA, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap03_b",
      linhas: [
        "##############",
        "#..Sss.......#",
        "#............#",
        "#....Bbb.....#",
        "#............#",
        "#..gg.....gg.#",
        "#.....p......#",
        "##############"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        B: { tile: "chao_lab", solido: true, obj: "bancada" },
        b: { tile: "chao_lab", solido: true },
        S: { tile: "chao_lab", solido: true, obj: "prateleira" },
        s: { tile: "chao_lab", solido: true },
        g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 6, y: 5 },
      local: "📦 Sala de expedição · as caixas do correio",
      luz: { cor: "#ffe4bd", alpha: 0.10 },
      pontos: [
        { x: 10, y: 5, id: "caixa", rotulo: "Caixas lacradas pela metade" },
        { x: 6, y: 6, id: "porta_salao", rotulo: "Voltar ao salão" }
      ],
      npcs: [
        { x: 5, y: 2, id: "vietze", nome: "Dr. Roland Vietze", avatar: VIETZE, dir: 0 }
      ]
    },
    portas: { porta_exp: "B", porta_salao: "A" },

    achados: {
      folha: {
        ev: "folha",
        falas: ["No quadro, uma folha datilografada com o cabeçalho do programa. Carga normal 10 N. Velocidade 0,1 m/s. Distância total 1 km. Temperatura ambiente. Esfera de 10 mm contra disco. Quatro combinações do par, entre alumina e aço de rolamento. De três a cinco ensaios por combinação.",
                "Uma página, e ela realmente fixa mais coisa do que qualquer prática corrente fixa hoje.",
                "Depois vem o rodapé e o espaço em branco. Nada sobre umidade, nada sobre limpeza, nada sobre a rugosidade com que o disco começa, nada sobre como se confere o assentamento do contato."],
        prof: "Leia o branco, não o preto. O que está escrito vai ser cumprido; o que não está vai ser preenchido por cada casa do jeito da casa, sem que ninguém desobedeça a nada. A Aula 03 chama isso de sair da pergunta e chegar ao requisito, e é o salto mais caro do projeto."
      },
      higrografo: {
        bancada: {
          titulo: "O que a folha não diz", conceito: "Variável não controlada", aviso: "Os dois ensaios são os do caderno, sem valores publicados.", refs: ["Aula 03"],
          etapas: [
            { tipo: "escolher", instrucao: "Mesmo par, mesma máquina, mesmo operador. Janeiro seco e julho úmido deram atritos diferentes. Quem descumpriu a folha?",
              pista: "o que mudou entre os dois dias, e a folha mandava controlar?",
              opcoes: [
                { t: "Janeiro, por ensaiar com ar seco", retorno: "Nada na folha diz qual ar usar." },
                { t: "Nenhum: a folha não fixou a umidade", certo: true, retorno: "Isso. Os dois cumpriram o que estava escrito. O buraco está na folha." },
                { t: "Julho, por ensaiar com ar úmido", retorno: "A folha também não proíbe. Ela não fala de umidade." }
              ] },
            { tipo: "escolher", instrucao: "Como fechar esse buraco para trinta laboratórios?",
              pista: "cada casa tem o seu clima. O que todas conseguem fazer?",
              opcoes: [
                { t: "Escrever a faixa de umidade e mandar anotar o valor de cada ensaio", certo: true, retorno: "Isso. A faixa limita a variação, e o registro mostra quem saiu dela." },
                { t: "Pedir que todos ensaiem no inverno", retorno: "Inverno na Alemanha e no Japão não são o mesmo ar. Falta o número." },
                { t: "Escrever “ar em condição normal”", retorno: "Normal para quem? É o tipo de frase que cada casa preenche do seu jeito." }
              ] }
          ],
          registro: function () { return "A folha não fixou a umidade, e ela pode explicar a diferença entre janeiro e julho. Requisito é faixa escrita, com registro."; }
        },
        ev: "higrografo",
        falas: ["Na prateleira, o higrógrafo de tambor, com a carta do ano inteiro. O traço sobe e desce como uma serra: inverno seco, verão abafado, e uma cicatriz funda na semana em que a caldeira parou.",
                "Ao lado, o caderno da Ines aberto em duas páginas coladas com fita: o mesmo par, a mesma máquina, o mesmo operador. Uma série de janeiro, outra de julho.",
                "Os dois números do atrito não batem. Os dois números de desgaste, muito menos."],
        prof: "Ensaio a seco tem esse nome e ainda assim tem água: um filme adsorvido de poucas moléculas muda o que acontece no contato. Umidade aqui não é conforto de sala, é variável de ensaio. Se ela não está no protocolo, ela vira o material sem avisar."
      },
      ines: {
        falas: [{ q: "ines", t: "Eu registro a umidade em toda folha de ensaio há quatro anos, de teimosia. O caderno é meu, ninguém me pediu." },
                { q: "ines", t: "Já tentei explicar isso em reunião. Me responderam que é ambiente, não é ensaio. É a mesma frase que eu ouço sobre o alinhamento, sobre o solvente e sobre quem passou pano no disco." }]
      },
      repetibilidade: {
        bancada: {
          titulo: "Quantos ensaios custa uma diferença", conceito: "Número de repetições", quando: "depois", aviso: "Dispersão de 25% e critério de dois erros-padrão, do exemplo da Aula 03. Não são da casa.", refs: ["Aula 03"],
          etapas: [
            { tipo: "prever", instrucao: "Com 5 ensaios por material, dá para declarar que um gasta 15% menos que o outro?",
              opcoes: [ { t: "Sim, cinco é o costume", volta: "Costume não mede dispersão: cinco só enxergam acima de 32%." }, { t: "Não, a dispersão esconde isso", certo: true }, { t: "Sim, se a média for estável", volta: "A média não diz quanto os ensaios se espalham." } ], depois: "Guarde o palpite. Leia na régua o que cinco ensaios enxergam." },
            { tipo: "regua", varia: { instrucao: "E para declarar uma diferença de 20%? Quantos ensaios, no mínimo?", pista: "suba até a curva passar da linha de 20%.", aceita: [13, 13], alvo: 13, linha: [20, "20%"], antes: "A diferença de 20% ainda se perde na dispersão.", depois: "Dá, mas cada ensaio leva horas. Ache o mínimo.", certo: "13 por material, contra 23 para ver 15%. Diferença maior aparece com menos ensaios." }, instrucao: "Quantos ensaios por material, no mínimo, para declarar uma diferença de 15%?",
              pista: "com 5 ensaios, só se enxerga acima de 32%. Suba até a curva passar da linha.", rotulo: "Ensaios por material", un: "ensaios", min: 3, max: 40, passo: 1, inicio: 5, casas: 0, aceita: [23, 23], alvo: 23,
              leitura: function (n) { return w.Bancada.num(n) + " ensaios → enxerga diferença de " + w.Bancada.num(50 * Math.SQRT2 / Math.sqrt(n), 1) + "%"; },
              desenhar: function (n) { return w.Bancada.grafico({ x: [3, 40], y: [0, 45], mx: [5, 10, 15, 20, 25, 30, 35, 40], my: [0, 15, 30, 45], ex: "ensaios por material", ey: "menor diferença visível (%)",
                f: function (v) { return 50 * Math.SQRT2 / Math.sqrt(v); }, v: n, linhas: [{ y: 15, t: "15%" }], alt: "Menor diferença visível por número de ensaios", leitura: this.leitura(n) }); },
              retorno: function (n) { return n < 23 ? "A diferença de 15% ainda se perde na dispersão." : "Dá, mas cada ensaio leva horas. Ache o mínimo."; },
              certo: function () { return "23 por material, 46 ao todo. A 4 horas cada um, são 184 horas. Melhorar a repetição da casa pode reduzir esse número."; } }
          ],
          registro: function () { return "Com dispersão de 25%, declarar 15% de diferença pede 23 ensaios por material. O piso da casa vem antes da comparação."; }
        },
        ev: "repetibilidade", requer: "folha",
        trava: ["Antes de olhar o que a máquina entrega, leia o que foi pedido a ela. Comece pela folha de condições."],
        falas: ["O registrador ainda tem a série da semana passada enrolada: cinco ensaios da mesma combinação, na mesma máquina, com o mesmo operador, um atrás do outro.",
                "O diâmetro da marca na esfera, medido depois no microscópio, fecha dentro de poucos por cento. A taxa de desgaste, que sai da inclinação do deslocamento do pino contra a distância percorrida, abre muito mais.",
                "Ninguém tinha guardado essa série como resultado. Ela estava ali como sobra de ajuste da máquina."],
        prof: "Essa sobra é a coisa mais valiosa do salão. Repetir dentro de casa mede o piso: o quanto a mesma bancada discorda de si mesma. Sem esse piso, a diferença entre laboratórios é um número solto, e número solto todo mundo interpreta a favor do que já achava."
      },
      assentamento: {
        bancada: {
          titulo: "A marca do pino", conceito: "Geometria do contato", aviso: "Desenho esquemático das duas marcas, sem escala.", refs: ["Aula 03"],
          etapas: [
            { tipo: "escolher", desenho: function () { return w.Bancada.marcas(); }, instrucao: "Duas marcas de pinos de topo plano, com a mesma carga. O que a marca B conta?",
              pista: "que parte do pino encostou no disco?",
              opcoes: [
                { t: "O pino B é de um material mais mole", retorno: "Material mais mole mudaria o tamanho da marca. Aqui, só um lado tocou." },
                { t: "O pino B recebeu metade da carga", retorno: "A carga foi a mesma. O que mudou foi a área que a recebeu." },
                { t: "O pino B apoiou só de um lado", certo: true, retorno: "Isso. Confira o alinhamento do pino no suporte. A área que trabalhou não é a do desenho da peça." }
              ] },
            { tipo: "escolher", instrucao: "A carga é a mesma e a área de B é bem menor. A pressão média na região apoiada de B é:",
              pista: "pressão é carga dividida por área.",
              opcoes: [
                { t: "maior que a calculada", certo: true, retorno: "Isso. O relatório diz uma pressão, e o contato viveu outra. A esfera evita esse problema." },
                { t: "menor que a calculada", retorno: "Menos área para a mesma carga dá mais pressão." },
                { t: "igual, porque a carga é a mesma", retorno: "Só seria igual se a área também fosse." }
              ] },
            { tipo: "marcar", img: "pb_marcas.webp", larg: [1200, 675], descr: "Disco visto de cima com três marcas de tinta azul: um círculo escuro, uma meia-lua e um círculo claro", alt: "Disco com três marcas de tinta de contato",
              aviso: "Imagem gerada por computador, sem escala. Marcas de tinta de contato, antes do ensaio.",
              instrucao: "Antes do ensaio, três pinos tocaram o disco com tinta. Marque o sinal de pino desalinhado.",
              pista: "procure a marca que não fechou o círculo.", fora: "Aí nenhum pino encostou.",
              regioes: [
                { id: "meia", x: 617, y: 328, l: 131, a: 191, nome: "Meia-lua", certo: true, retorno: "Isso. Só uma borda tocou: sinal de pino inclinado. Confira o apoio antes de gastar o ensaio." },
                { id: "escuro", x: 419, y: 326, l: 170, a: 176, nome: "Círculo escuro", retorno: "O círculo está cheio: o topo inteiro encostou." },
                { id: "claro", x: 776, y: 326, l: 172, a: 176, nome: "Círculo claro", retorno: "Está mais claro, mas cheio e uniforme: o topo inteiro encostou." }
              ] }
          ],
          registro: function () { return "Marca em meia-lua é apoio parcial: menos área, mais pressão que a calculada. Quem fixa a amostra faz parte do ensaio."; }
        },
        ev: "assentamento",
        falas: ["No estereomicroscópio, um pino de topo plano ensaiado ontem. A marca de contato não é um disco centrado: é uma meia-lua encostada numa borda.",
                "Quer dizer que ele trabalhou apoiado numa aresta. A pressão de contato não foi a que a folha faz supor, e a área que desgastou não foi a nominal.",
                "Ao lado, no torninho, uma esfera de 10 mm: a mesma que vai nas caixas. Uma esfera toca onde tocar, e toca igual em qualquer máquina do mundo."],
        prof: "Repare no conserto elegante: em vez de escrever meia página sobre como assentar um pino plano em trinta máquinas diferentes, troca-se a geometria por uma que não tem o problema. Requisito bom muitas vezes é o que APAGA uma fonte de variação, não o que a descreve."
      },
      gerd: {
        ev: "limpeza",
        falas: [{ q: "gerd", t: "Quer ver uma coisa boa? Duas bancadas de preparação, esta e aquela, na mesma sala, do mesmo instituto." },
                { q: "gerd", t: "Nesta a gente limpa em ultrassom com um solvente. Naquela desengraxam com outro e secam ao ar. As duas estão certas, porque a folha não manda nenhuma coisa." },
                { q: "gerd", t: "E tem aquela ali, que dormiu descoberta na bancada esperando máquina vagar. Amanhã ela vai para o correio junto com as outras." }],
        prof: "Se duas bancadas da MESMA casa já divergem, imagine trinta casas em sete países. O procedimento que ninguém escreveu não é um procedimento único: são trinta procedimentos, todos legítimos, todos diferentes."
      },
      ayla: {
        falas: [{ q: "ayla", t: "Eu meço o diâmetro da marca de desgaste. É a grandeza mais bem comportada de todo esse ensaio, e mesmo ela depende de quem escolhe onde começa a borda." },
                { q: "ayla", t: "Já a taxa de desgaste tirada da inclinação da curva de deslocamento... aquilo soma dilatação da máquina, desgaste do disco e desgaste da esfera num número só. Eu não confio, mas todo mundo publica." }]
      },
      caixa: {
        ev: "caixa",
        falas: ["A sala de expedição cheira a papelão. Em cada caixa, o jogo completo: esferas e discos, todos do mesmo lote, embalados iguais, com a folha de uma página por cima.",
                "A lista de endereços está pregada na parede. Mais de trinta laboratórios, sete países. Um porto do mar do Norte, uma cidade de inverno continental, uma capital de verão úmido.",
                "Todas recebem exatamente a mesma instrução sobre o ar em que devem ensaiar: nenhuma."],
        prof: "Aí está o alcance real do que vocês escreveram. O ensaio interlaboratorial só existe para medir uma coisa: o quanto laboratórios diferentes discordam seguindo o MESMO procedimento. Se o procedimento tem buracos, o que vai voltar é a soma da discordância verdadeira com os buracos, e ninguém vai conseguir separar as duas."
      }
    },

    decisor: { npc: "vietze", elenco: "vietze", cargo: "coordenador do ensaio interlaboratorial" },
    gate: {
      incompleto: "Amanhã às oito essas caixas saem, e o senhor quer que eu segure a expedição com {n} de {total} anotações? Traga o levantamento inteiro ou me deixe fechar as caixas.",
      pedeLaudo: "Seis. Está bem, o senhor andou pelo salão inteiro, o que é mais do que eu fiz esta semana. Antes de me pedir seis semanas, organize: o que esse ensaio MEDE, onde ele MENTE e o que o VALIDA.",
      posLaudo: "O que está em branco na folha vai ser preenchido por cada casa do jeito da casa... É desconfortável e é verdade. Continue. Mas eu tenho um cronograma assinado por sete países."
    },
    laudo: {
      retornos: {
        modo: { 1: "Isso se mede antes, no lote. O ensaio mede atrito e desgaste.", 2: "O programa compara resultados, e não pessoas." },
        mecanismo: { 0: "As caixas estão lacradas e são iguais. O que varia é o que a folha não diz.", 2: "Dentro da mesma casa já apareceu diferença, com o mesmo operador." },
        causa: { 0: "Mais réplicas firmam a média de cada casa. A diferença entre casas continua.", 2: "Laboratório bom também preenche o vazio do seu jeito." }
      },
      modo: ["A taxa de desgaste e o atrito de um par deslizando a seco, sob carga, velocidade e distância fixadas",
             "A dureza e a rugosidade de cada esfera e de cada disco do lote que vai ser distribuído aos laboratórios",
             "A competência de cada laboratório participante para operar o próprio tribômetro sem assistência"],
      mecanismo: ["Os laboratórios mais distantes vão receber amostras avariadas pelo transporte, e o que eles medirem vai puxar a dispersão para cima",
                  "A folha deixa em aberto umidade, limpeza, rugosidade e assentamento, e cada casa preenche o vazio do seu jeito",
                  "Alguns laboratórios não sabem operar o equipamento com o cuidado necessário e vão errar a medida sem perceber"],
      causa: ["Aumentar de cinco para vinte réplicas em cada laboratório, para a média de cada casa ficar mais firme",
              "Medir o piso de repetibilidade em casa, escrever as condições que faltam e só então comparar laboratórios",
              "Aceitar no programa só os laboratórios que já têm tribômetro comercial e já publicaram na área"],
      corretas: { modo: 0, mecanismo: 1, causa: 1 }
    },

    objecoes: [
      { texto: "A nossa folha já fixa carga, velocidade e distância, e isso é mais do que qualquer prática corrente fixa hoje. Se voltarem números diferentes, é porque alguém não sabe operar a máquina, e o ensaio terá mostrado exatamente isso.",
        errado: "Ele está dizendo que a diferença entre casas será competência. Uma evidência mostra o que a folha não pediu; a outra mostra contra o que essa diferença precisa ser comparada para significar algo.",
        respostas: [
          { ev: "folha", ganho: 20,
            reacao: "O branco da folha... Eu li essa página cinquenta vezes e sempre olhei o que estava escrito. Continue." },
          { ev: "repetibilidade", ganho: 15,
            reacao: "E sem o piso de cada casa eu não consigo dizer se a diferença é entre laboratórios ou dentro deles. Isso é constrangedor, porque é elementar." }
        ] },
      { texto: "Escrever mais condições atrasa a expedição em meses e engessa quem tem máquina diferente da nossa. Metade desses laboratórios tem tribômetro feito em casa.",
        errado: "Não defenda 'mais regra': mostre requisito que APAGA variação em vez de descrevê-la, e mostre que a divergência já existe dentro desta casa.",
        respostas: [
          { ev: "assentamento", ganho: 20,
            reacao: "Trocar o pino de topo plano pela esfera não engessa ninguém: é mais fácil para todos, e some com o assentamento de vez. Isso eu escrevo hoje à noite." },
          { ev: "limpeza", ganho: 15,
            reacao: "E duas bancadas do meu próprio instituto limpam de jeitos diferentes. Se aqui é assim, eu não posso escrever 'limpar' e ir dormir." }
        ] },
      { texto: "Umidade é ambiente, não é variável de ensaio. Ninguém climatiza salão de tribologia, nem nós. Exigir umidade controlada elimina metade dos participantes.",
        errado: "Ninguém pediu climatização: pediu-se que a umidade seja medida, registrada e informada. Uma evidência mostra o efeito, a outra mostra o alcance do problema.",
        respostas: [
          { ev: "higrografo", ganho: 20,
            reacao: "A mesma máquina, o mesmo operador, janeiro e julho, e números que não batem. Se isso acontece dentro do meu salão, o que vai voltar dos sete países?" },
          { ev: "caixa", ganho: 15,
            reacao: "Do mar do Norte a um verão úmido, com a mesma folha muda. Está bem. Eu seguro as caixas seis semanas e reescrevo o protocolo. Que Deus me ajude com o comitê." }
        ] }
    ],

    vitoria: {
      alternativa: "Vietze segura a expedição por seis semanas. O protocolo cresce de uma para quatro páginas e passa a fixar o que estava em branco: esfera de 10 mm no lugar do pino de topo plano, sequência de limpeza escrita passo a passo, faixa de rugosidade de partida do disco, e umidade relativa medida, registrada e informada junto de cada ensaio. E ganha uma exigência nova: antes de rodar a série oficial, cada laboratório roda a própria série de repetição e manda o piso junto com os resultados. Assim, o que voltar poderá ser lido como o que é, a diferença entre casas medida contra a diferença dentro de cada casa.",
      real: "Na nossa linha do tempo o ensaio interlaboratorial aconteceu, e foi feito justamente para expor isso. E ele não seguia norma nenhuma, porque não havia: o grupo de trabalho, presidido por Horst Czichos, começou levantando qual era o método mais usado, achou o deslizamento a seco em pino sobre disco, e mandou aos participantes uma FOLHA DE INSTRUÇÕES encabeçada por 'execute os ensaios no seguinte procedimento combinado'. A folha fixava esfera de 10 mm contra disco de 40 mm, pista de 32 mm, alumina α e aço de rolamento AISI 52100 nas quatro combinações, 10 N, 0,1 m/s, 23 °C e 1 km, e deixava aberto, com todas as letras, que o suporte da esfera e do disco ficava 'a critério de cada laboratório'. O que ela não fixou aparece na legenda da tabela de resultados da primeira rodada: a umidade relativa dos ensaios foi de 12 a 78 por cento. O atrito saiu 0,60 ± 0,11 no par aço-aço e 0,41 ± 0,08 no cerâmica-cerâmica; o diâmetro da marca na esfera, 2,11 ± 0,27 mm; a taxa de desgaste do sistema, 70 ± 20. Traduzido em dispersão relativa, a discordância entre casas valeu de duas a três vezes a de dentro de cada casa, e a grandeza mais popular, a taxa de desgaste, foi a mais frágil. Czichos, Becker e Lexow publicaram a primeira rodada em Wear 114 (1987). E o resultado virou requisito: a segunda rodada já saiu com a lacuna tapada, com umidade especificada em 50 ± 10 por cento, e o programa publicou a nota técnica com as condições para ensaio de deslizamento a seco em sistema esfera-disco. O relatório americano do programa, escrito quando a norma ainda não existia, registra que os esforços de normalização pela ASTM seriam levados adiante COM BASE nos resultados do VAMAS, e traz em apêndice o rascunho da norma de pino sobre disco sem número de designação, marcado como não aprovado. Ela viria a ser a ASTM G99, aprovada em 1990: a norma é filha do exercício, e não a regra que ele seguiu.",
      refs: ["CZICHOS, H.; BECKER, S.; LEXOW, J. (1987), Multilaboratory tribotesting: results from the VAMAS programme on wear test methods, Wear 114(1):109-130",
             "CZICHOS; BECKER; LEXOW, International multilaboratory sliding wear tests with ceramics and steel, Wear 135:171-191 (segunda rodada)",
             "RUFF, A. W.; JAHANMIR, S., NISTIR 89-4170 (relatório do NIST): a folha de instruções, a tabela da primeira rodada e o rascunho da norma em apêndice",
             "GEE, M. G.; BUTTERFIELD, D. (1993), The combined effect of speed and humidity on the wear and friction of silicon nitride, Wear 162-164:234-245",
             "ASTM G99, ensaio de desgaste em aparelho pino sobre disco (norma, aprovada em 1990)",
             "Referências da Aula 03 do pack"]
    },
    derrota: {
      real: "As caixas saem às oito, com a folha de uma página. Meses depois volta o que tinha de voltar: coeficientes de atrito razoavelmente parecidos e taxas de desgaste que abrem muito, sem que ninguém consiga dizer quanto disso é o material, quanto é a máquina e quanto é o ar da sala de cada um. É a história real, e ela aconteceu assim: a folha combinada para o exercício, que não era norma nenhuma, fixava esfera de 10 mm, 10 N, 0,1 m/s, 23 °C e 1 km, e deixava o suporte do corpo de prova a critério de cada laboratório e a umidade em aberto. A legenda da tabela de resultados da primeira rodada registra a consequência: os ensaios correram entre 12 e 78 por cento de umidade relativa. Czichos, Becker e Lexow publicaram tudo em Wear 114 (1987), com atrito de 0,60 ± 0,11 no par aço-aço e taxa de desgaste do sistema de 70 ± 20, uma dispersão entre casas de duas a três vezes a de dentro de casa. O programa não desperdiçou o resultado: a segunda rodada saiu com umidade especificada em 50 ± 10 por cento e o programa publicou a nota técnica de condições, que alimentou a norma de pino sobre disco aprovada em 1990. O custo de não escrever antes foi um segundo ensaio interlaboratorial inteiro, e os anos entre um e outro. Você sabia na véspera, e saber não bastou: conhecimento só evita dado errado quando vira decisão de quem decide.",
      refs: ["CZICHOS; BECKER; LEXOW (1987), Wear 114(1):109-130",
             "RUFF; JAHANMIR, NISTIR 89-4170 (relatório do NIST): folha de instruções e tabela da primeira rodada)"],
      dica: "Vietze não é negligente: ele tem cronograma assinado por sete países e nenhum motivo, ainda, para achar que o ar da sala importa. Cada objeção tem duas evidências. Contra 'a folha já fixa o principal', o que ela deixou em branco e o piso de repetição; contra 'engessa e atrasa', o requisito que APAGA variação e a divergência dentro de casa; contra 'umidade é ambiente', a medida de janeiro e julho e o alcance dos sete países."
    }
  });
})(window);
