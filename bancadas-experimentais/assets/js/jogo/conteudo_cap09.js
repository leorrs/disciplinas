/* ============================================================
   Chrono Bancada — conteudo_cap09.js
   Capítulo 9 (Aula 09): oficina de usinagem, anos 1960. O
   dinamômetro de corte extensométrico, que mede porque DEFORMA,
   contra o piezoelétrico de quartzo, que mede sem ceder.
   Missão: convencer o gerente da oficina a comprar o dinamômetro
   piezoelétrico para a força dinâmica, mantendo o extensométrico
   para a força estática.

   NPCs de época fictícios representativos. Os fatos do epílogo
   são os documentados: o projeto extensométrico canônico usa
   anéis octogonais com extensômetros orientados para maximizar a
   sensibilidade e minimizar a sensibilidade cruzada, mede força
   estática e dinâmica até 3500 N com sensibilidade de ±5 N,
   sensibilidade cruzada de 0,17 % a 0,92 %, e adota como
   critério de calibração dinâmica que a frequência natural
   supere a de vibração da máquina em pelo menos QUATRO vezes
   (YALDIZ e ÜNSAÇAR, Measurement, 2006, artigo da Aula 09); e o
   caminho piezoelétrico ficou possível quando Walter P. Kistler
   patenteou, em 1950, o amplificador de carga que torna
   utilizável o sinal de altíssima impedância do quartzo; a
   Kistler Instrumente AG foi fundada em 1959.
   ============================================================ */
(function (w) {
  "use strict";

  var BRACCI = { sprite: "pb_bracci", corpo: "A", pele: 2, cabelo: { estilo: 1, cor: 5 }, mobilidade: "pe", roupa: "terno", barba: true };
  var ZILDA = { sprite: "pb_zilda", corpo: "B", pele: 3, cabelo: { estilo: 6, cor: 0 }, mobilidade: "pe", roupa: "macacao" };
  var IVO = { sprite: "pb_ivo", corpo: "A", pele: 1, cabelo: { estilo: 2, cor: 4 }, mobilidade: "pe", roupa: "uniforme" };
  var NADIR = { sprite: "pb_nadir", corpo: "B", pele: 4, cabelo: { estilo: 5, cor: 1 }, mobilidade: "pe", roupa: "jaleco", oculos: true };

  w.Capitulo.montar({
    id: "cap09", aula: 9,
    titulo: "Capítulo 9: o instrumento que virou parte da máquina",
    epoca: "Oficina de usinagem · anos 1960",
    conceitoChave: "cadeia de medição: rigidez, frequência natural e carga do sensor",
    viagem: { ano: 1964, lugar: "OFICINA DE USINAGEM",
              detalhe: "anos 1960 · a oficina, na véspera do pedido de compra" },
    kit: "Célula de carga calibrada",
    cartao: {
      titulo: "OFICINA DE USINAGEM",
      sub: "anos 1960 · torno, registrador e um pedido de compra",
      texto: "O dinamômetro de corte da oficina foi calibrado com pesos mortos e acerta a força " +
             "em quilo. Mesmo assim, o registro do corte interrompido mostra uma oscilação " +
             "bonita que a operadora jura não existir na peça. O gerente assina o pedido de " +
             "compra amanhã e não vê motivo para trocar um instrumento aferido por um cristal.",
      botao: "Entrar nos anos 1960 ▶"
    },
    elenco: {
      bracci: { nome: "Sr. Waldemar Bracci", tag: "gerência da oficina", av: BRACCI },
      zilda: { nome: "Zilda Marão", tag: "torneira", av: ZILDA },
      ivo: { nome: "Ivo Kranz", tag: "eletrotécnico da oficina", av: IVO },
      nadir: { nome: "Dr.ª Nadir Espósito", tag: "laboratório de metrologia", av: NADIR }
    },
    chegada: [
      "Cheiro de óleo de corte e de cavaco quente. Três tornos ligados, um registrador de papel riscando sem parar e, no meio de tudo, o dinamômetro de corte com a ferramenta parafusada em cima dele.",
      "Seis evidências nesta época. Uma está com a torneira, e outra na sala do gerente, que é quem assina o pedido."
    ],

    ev: {
      regra: { nome: "A regra de projeto, no quadro", conceito: "O instrumento tem banda, e ela é declarada",
        texto: "Pregada no quadro, a folha de projeto do próprio dinamômetro extensométrico, com a regra que a literatura da família adota: a frequência natural do conjunto montado tem de ficar pelo menos QUATRO vezes acima da frequência de vibração da máquina. Repare no que essa regra confessa: o instrumento só diz a verdade LONGE da própria ressonância, e por isso alguém tem de saber onde ela está antes de acreditar em qualquer leitura." },
      anel: { nome: "Os anéis octogonais com extensômetros", conceito: "Medir deformando: a grandeza é a deformação",
        texto: "O dinamômetro aberto na bancada: anéis octogonais de aço com extensômetros colados, orientados de propósito para dar máxima sensibilidade a uma componente e mínima às outras, o que o projeto chama de sensibilidade cruzada. O princípio é honesto e antigo: o anel deforma sob a força, a deformação vira variação de resistência, a ponte transforma em tensão elétrica. A grandeza medida é a DEFORMAÇÃO, e a força sai dela." },
      flexivel: { nome: "A ferramenta montada em cima dele", conceito: "O sensor carrega o sistema que observa",
        texto: "No torno, a consequência de tudo isso: para deformar o bastante para ser lido, o anel precisa ser flexível. Flexível com massa em cima dá frequência natural baixa. E o que está montado em cima é a ferramenta de corte. Ou seja: o dinamômetro deixou de ser observador e virou parte da máquina, com rigidez própria, na trajetória da força que ele deveria apenas contar." },
      traco: { nome: "A oscilação que não está na peça", conceito: "Artefato do instrumento entrando como dado",
        texto: "No registrador, o corte interrompido: entre um golpe e outro aparece uma oscilação limpa, bonita, regular, que a operadora garante não existir na superfície usinada. É a ressonância do próprio dinamômetro sendo excitada pelo choque de entrada da ferramenta. Ela entra no papel com a mesma tinta da força de corte e sem etiqueta nenhuma dizendo que é do instrumento." },
      quartzo: { nome: "O dinamômetro de quartzo", conceito: "Medir sem ceder: rigidez e frequência natural altas",
        texto: "O aparelho novo, ainda na caixa: cristais de quartzo comprimidos entre placas de aço. O quartzo entrega carga elétrica sob compressão praticamente SEM deformar; o conjunto fica quase tão rígido quanto aço maciço, e a frequência natural sobe para a ordem de quilohertz. Como ele não cede, não muda o processo que observa, e a ressonância sai da faixa em que o corte acontece." },
      deriva: { nome: "O preço do quartzo, na sala do gerente", conceito: "Toda escolha de sensor troca uma virtude por outra",
        texto: "O folheto do fabricante, aberto na página que o vendedor não destaca: a carga do cristal ESCOA. Mesmo com amplificador de carga, o zero deriva ao longo de minutos, e uma força estática mantida some do registro. Isso não é defeito escondido, é a natureza do princípio: quartzo é instrumento de força DINÂMICA. Para força estática mantida, o extensométrico continua sendo o certo, e a oficina precisa dos dois." }
    },

    mapaA: {
      sala: "cap09_a",
      linhas: [
        "########################",
        "#..qq..........Sss.....#",
        "#......................#",
        "#..MM.....MM.....MM....#",
        "#..MM.....MM.....MM....#",
        "#......................#",
        "#..........cc..........#",
        "#.Bbb..............gg..#",
        "#......................#",
        "#......................p",
        "#..gg..................#",
        "########################"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        B: { tile: "chao_lab", solido: true, obj: "bancada" },
        b: { tile: "chao_lab", solido: true },
        S: { tile: "chao_lab", solido: true, obj: "prateleira" },
        s: { tile: "chao_lab", solido: true },
        M: { tile: "maquina", solido: true },
        c: { tile: "console", solido: true },
        q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 8 },
      local: "🔧 Oficina de usinagem · anos 1960",
      luz: { cor: "#cdd9ff", alpha: 0.11 },
      pontos: [
        { x: 3, y: 1, id: "regra", rotulo: "Quadro: folha de projeto" },
        { x: 2, y: 7, id: "anel", rotulo: "Dinamômetro aberto na bancada" },
        { x: 10, y: 3, id: "flexivel", rotulo: "Torno com a ferramenta montada" },
        { x: 15, y: 1, id: "quartzo", rotulo: "Prateleira: a caixa nova" },
        { x: 23, y: 9, id: "porta_sala", rotulo: "Sala do gerente" }
      ],
      npcs: [
        { x: 8, y: 5, id: "zilda", nome: "Zilda Marão", avatar: ZILDA, dir: 0 },
        { x: 18, y: 5, id: "ivo", nome: "Ivo Kranz", avatar: IVO, dir: 0 },
        { x: 13, y: 8, id: "nadir", nome: "Dr.ª Nadir Espósito", avatar: NADIR, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap09_b",
      linhas: [
        "##############",
        "#..Sss.......#",
        "#............#",
        "#...mmm......#",
        "#...mmm...g..#",
        "#............#",
        "#....p.......#",
        "##############"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        S: { tile: "chao_lab", solido: true, obj: "prateleira" },
        s: { tile: "chao_lab", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 7, y: 5 },
      local: "🏢 Sala do gerente · o pedido de compra",
      luz: { cor: "#ffe4bd", alpha: 0.10 },
      pontos: [
        { x: 10, y: 4, id: "deriva", rotulo: "Folheto do fabricante" },
        { x: 5, y: 6, id: "porta_oficina", rotulo: "Voltar à oficina" }
      ],
      npcs: [
        { x: 4, y: 2, id: "bracci", nome: "Sr. Waldemar Bracci", avatar: BRACCI, dir: 0 }
      ]
    },
    portas: { porta_sala: "B", porta_oficina: "A" },

    achados: {
      anel: {
        ev: "anel",
        falas: ["Na bancada, o dinamômetro da casa aberto, com a tampa ao lado: anéis octogonais de aço, e sobre cada anel extensômetros colados em posições que alguém escolheu com cuidado.",
                "A orientação não é decorativa: ela dá o máximo de sensibilidade a uma componente da força e o mínimo às outras, para que uma componente não apareça na leitura da vizinha.",
                "O princípio é limpo: o anel deforma sob a força, a deformação muda a resistência do fio, a ponte transforma isso em tensão elétrica."],
        prof: "Anote a frase exata, porque o capítulo inteiro sai dela: a grandeza que este instrumento mede é a DEFORMAÇÃO, e a força é deduzida dela. Todo sensor que mede deformando precisa deformar, e deformar dentro de uma máquina nunca é de graça."
      },
      flexivel: {
        ev: "flexivel", requer: "anel",
        trava: ["Você ainda não viu como o instrumento funciona. Comece pelo dinamômetro aberto na bancada."],
        falas: ["No torno, o dinamômetro montado e a ferramenta de corte parafusada em cima dele, na ponta do balanço.",
                "A conta que ninguém fez em voz alta: para deformar o bastante para ser lido, o anel precisa ser flexível; flexível com massa em cima dá frequência natural baixa.",
                "E a massa em cima é a ferramenta. O dinamômetro está na trajetória da força, entre a ferramenta e a máquina, com rigidez própria."],
        prof: "Este é o defeito de família da aula 09, e ele vale muito além da usinagem: o sensor CARREGA o sistema que observa. Não é erro de calibração, é a presença do instrumento mudando o objeto. Nenhum peso morto na bancada de aferição consegue revelar isso, porque parado o instrumento é ótimo."
      },
      regra: {
        bancada: {
          titulo: "Longe da ressonância", conceito: "Frequência natural do sensor", quando: "depois", aviso: "Modelo de uma massa e uma mola, sem amortecimento.", refs: ["Aula 07", "Aula 09"],
          etapas: [
            { tipo: "prever", instrucao: "Suponha que o corte excite o dinamômetro a 200 Hz, e que a frequência natural dele seja 200 Hz. A leitura será:",
              opcoes: [ { t: "a força do corte", volta: "Isso só vale com a frequência natural bem acima da vibração." }, { t: "muito maior que a força do corte", certo: true }, { t: "zero", volta: "Ele responde, e demais: está em ressonância." } ], depois: "O instrumento ressoa. Ele responde a si mesmo, e não ao corte." },
            { tipo: "regua", varia: { instrucao: "E para o exagero não passar de 3%? Quantas vezes acima, no mínimo?", pista: "suba a razão até a curva cruzar a linha de 3%.", aceita: [5.85, 5.95], alvo: 5.9, linha: [3, "3%"], antes: "O exagero ainda passa de 3%.", depois: "Está bom, mas a razão já basta antes disso.", certo: "5,9 vezes. Menos erro pede a frequência natural mais longe da vibração medida." }, instrucao: "No mínimo, quantas vezes acima da vibração deve ficar a frequência natural para o exagero não passar de 7%?",
              pista: "suba a razão até a curva cruzar a linha.", rotulo: "Frequência natural ÷ vibração", un: "vezes", min: 1.5, max: 8, passo: 0.1, inicio: 2, casas: 1, aceita: [3.95, 4.05], alvo: 4,
              leitura: function (k) { return w.Bancada.num(k, 1) + " vezes → a leitura exagera " + w.Bancada.num(100 / (k * k - 1), 2) + "%"; },
              desenhar: function (k) { return w.Bancada.grafico({ x: [1.5, 8], y: [0, 80], mx: [2, 3, 4, 5, 6, 7, 8], my: [0, 20, 40, 60, 80], ex: "frequência natural ÷ vibração", ey: "exagero da leitura (%)",
                f: function (v) { return 100 / (v * v - 1); }, v: k, linhas: [{ y: 7, t: "7%" }], alt: "Exagero da leitura por razão de frequências", leitura: this.leitura(k) }); },
              retorno: function (k) { return k < 4 ? "O exagero ainda passa de 7%." : "Está bom, mas a regra já vale antes disso."; },
              certo: function () { return "Quatro vezes. A regra do quadro não é mágica: ela aceita um erro de uns 7%, e agora você sabe disso."; } }
          ],
          registro: function () { return "Com frequência natural quatro vezes acima da vibração, a leitura exagera uns 7%. Na ressonância, ela não vale nada."; }
        },
        ev: "regra",
        falas: ["No quadro, a folha de projeto do próprio dinamômetro, datilografada, com a regra que a literatura da família adota.",
                "A frequência natural do conjunto montado tem de ficar pelo menos QUATRO vezes acima da frequência de vibração da máquina.",
                "Está escrito com naturalidade, como quem escreve uma tolerância de folga."],
        prof: "Leia essa regra como uma confissão, que é o que ela é: o instrumento só diz a verdade LONGE da própria ressonância. Aceitar a regra é aceitar que a leitura tem banda, e banda é coisa que alguém precisa medir e declarar. Um número de força sem banda declarada é meio dado."
      },
      zilda: {
        ev: "traco",
        falas: [{ q: "zilda", t: "Olhe o papel do corte interrompido. Entre um golpe e outro aparece essa ondulação bonita, regular, sempre com o mesmo passo." },
                { q: "zilda", t: "Eu já medi a peça com relógio comparador. Aquela ondulação não está na superfície. Não está." },
                { q: "zilda", t: "Quando eu falei isso na reunião, me responderam que o instrumento é calibrado. E é. Mas a ondulação continua no papel e não na peça." }],
        prof: "Ela achou o artefato antes do engenheiro, e pelo caminho certo: comparou a leitura com uma medida INDEPENDENTE, feita na peça. É a ressonância do dinamômetro excitada pelo choque de entrada, entrando no registro com a mesma tinta da força de corte e sem etiqueta."
      },
      quartzo: {
        ev: "quartzo", requer: "flexivel",
        trava: ["A caixa nova só faz sentido depois de você entender por que a rigidez do outro é um problema. Veja a ferramenta montada no torno."],
        falas: ["Na prateleira, a caixa do aparelho novo, ainda com a etiqueta de importação: cristais de quartzo comprimidos entre placas de aço.",
                "O princípio é o oposto do outro: o quartzo entrega carga elétrica sob compressão praticamente sem deformar. Sem deformação, o conjunto fica quase tão rígido quanto aço maciço.",
                "A folha de dados dá a consequência: a frequência natural sobe para a ordem de quilohertz, muito acima de qualquer coisa que aconteça no corte."],
        prof: "Repare na inversão elegante: o extensométrico precisa ceder para medir, o piezoelétrico mede porque NÃO cede. E por não ceder, ele deixa de mudar o processo que observa, que é a exigência mais difícil de qualquer cadeia de medição."
      },
      ivo: {
        falas: [{ q: "ivo", t: "Eu cuido da eletrônica. O cristal entrega uma carga minúscula com impedância altíssima, e isso não dá para levar por fio comum até um galvanômetro." },
                { q: "ivo", t: "O que tornou o quartzo utilizável foi o amplificador de carga. Sem ele o sinal se perde no cabo antes de virar leitura, e a ideia é antiga sem nunca ter sido prática." }]
      },
      nadir: {
        falas: [{ q: "nadir", t: "No laboratório eu afiro os dois com peso morto. Estático, o extensométrico é excelente, e o de quartzo perde o zero enquanto eu escrevo o valor." },
                { q: "nadir", t: "Se alguém julgar os dois só pela bancada de aferição, compra o errado. A aferição estática não faz a pergunta que a oficina precisa responder, que é o que acontece em milissegundos." }]
      },
      deriva: {
        bancada: {
          titulo: "A força que some do papel", conceito: "Deriva do sensor", quando: "depois", aviso: "Canal de quartzo do exemplo da Aula 09: constante de tempo de 4 s.", refs: ["Aula 09"],
          etapas: [
            { tipo: "prever", instrucao: "Um peso de 20 N é deixado sobre o sensor de quartzo. Quatro segundos depois, ele indica:",
              opcoes: [ { t: "20 N", volta: "O quartzo sente a variação, e a carga elétrica escoa." }, { t: "7,4 N", certo: true }, { t: "zero", volta: "Ela escoa aos poucos: em quatro segundos resta pouco mais de um terço." } ], depois: "A carga elétrica escoou. O peso continua inteiro sobre a mesa." },
            { tipo: "regua", varia: { instrucao: "E se você aceita perder até 10%? Por quanto tempo a leitura vale?", pista: "10% de 20 N são 2 N. Pare antes de cair de 18 N.", aceita: [0.35, 0.45], alvo: 0.4, linha: [18, "18 N"], antes: "Ainda vale. Pode esperar um pouco mais.", depois: "Já caiu abaixo de 18 N.", certo: "0,4 s. O dobro da perda dá pouco mais que o dobro do tempo: peso parado continua fora do alcance." }, instrucao: "Por quanto tempo a leitura ainda vale, se você aceita perder até 5%?",
              pista: "5% de 20 N é 1 N. Pare antes de cair de 19 N.", rotulo: "Tempo após pôr o peso", un: "s", min: 0, max: 4, passo: 0.1, inicio: 4, casas: 1, aceita: [0.15, 0.25], alvo: 0.2,
              leitura: function (t) { return w.Bancada.num(t, 1) + " s → indica " + w.Bancada.num(20 * Math.exp(-t / 4), 1) + " N"; },
              desenhar: function (t) { return w.Bancada.grafico({ x: [0, 4], y: [0, 20], mx: [0, 1, 2, 3, 4], my: [0, 5, 10, 15, 20], ex: "tempo (s)", ey: "força indicada (N)",
                f: function (v) { return 20 * Math.exp(-v / 4); }, v: t, linhas: [{ y: 19, t: "19 N" }], alt: "Força indicada pelo quartzo ao longo do tempo", leitura: this.leitura(t) }); },
              retorno: function (t) { return t > 0.2 ? "Já caiu abaixo de 19 N." : "Ainda vale. Pode esperar um pouco mais."; },
              certo: function () { return "Só 0,2 s. Para o golpe do corte, sobra tempo. Para um peso parado, o extensômetro é o certo."; } }
          ],
          registro: function () { return "O quartzo perde a força parada: neste canal, 5% em 0,2 s. Ele serve ao que é rápido. O extensômetro serve ao que fica."; }
        },
        ev: "deriva",
        falas: ["Sobre a mesa do gerente, o folheto do fabricante, aberto na página que o vendedor não abriu na visita.",
                "A carga do cristal escoa. Mesmo com amplificador de carga, o zero deriva ao longo de minutos, e uma força estática mantida simplesmente some do registro.",
                "Está escrito sem rodeio, como característica do princípio: instrumento de força dinâmica."],
        prof: "Isto não é notícia ruim, é a informação que fecha o capítulo. Nenhum sensor é melhor em tudo; o que existe é sensor certo para a pergunta. A decisão honesta aqui não é trocar um pelo outro, é ter os dois e escrever, no procedimento, qual mede o quê."
      }
    },

    decisor: { npc: "bracci", elenco: "bracci", cargo: "gerência da oficina" },
    gate: {
      incompleto: "O senhor quer mexer no meu pedido de compra com {n} de {total} anotações? Eu assino amanhã de manhã. Traga a oficina inteira ou não traga nada.",
      pedeLaudo: "Seis. Está bem, o senhor falou com a Zilda, que é quem mais entende de torno aqui dentro. Antes do pedido, organize: o que esse dinamômetro MEDE, onde ele MENTE e o que o VALIDA.",
      posLaudo: "Então o instrumento que eu tenho está dentro da máquina, e não olhando para ela. Isso me incomoda mais do que o preço do outro. Continue."
    },
    laudo: {
      retornos: {
        modo: { 1: "A deformação é o meio. O que se quer é a força.", 2: "A peça mostra o resultado do corte, e não a força." },
        mecanismo: { 0: "A oscilação aparece logo no golpe, e não ao longo do turno.", 2: "Se fosse lento, o registrador esconderia a oscilação. Ela está lá, limpa." },
        causa: { 0: "Peso morto é força parada. O corte é rápido.", 2: "O filtro limpa o papel e pode levar junto a força de verdade." }
      },
      modo: ["As componentes da força de corte na ferramenta ao longo do tempo, dentro de uma banda declarada",
             "A deformação dos anéis octogonais do dinamômetro sob a ação da ferramenta durante o corte",
             "A rugosidade e o erro de forma da peça usinada, medidos depois do corte com relógio comparador na bancada"],
      mecanismo: ["Os extensômetros colados descolam com o óleo de corte quente e a leitura cai progressivamente ao longo do turno de trabalho",
                  "O extensométrico mede porque deforma, e a deformação faz dele parte da máquina: perto da ressonância responde a si mesmo",
                  "O registrador de papel tem inércia mecânica e não acompanha variações rápidas de força"],
      causa: ["Confiar na aferição com peso morto, que é rastreável e cobre toda a faixa de força do instrumento",
              "Medir a frequência natural do conjunto montado e rodar o mesmo corte nos dois dinamômetros",
              "Filtrar o sinal com um passa-baixa antes do registrador, para tirar do papel a oscilação que atrapalha a leitura"],
      corretas: { modo: 0, mecanismo: 1, causa: 1 }
    },

    objecoes: [
      { texto: "O dinamômetro que eu tenho foi aferido no laboratório com peso morto, é rastreável e acerta a força em quilo. O senhor quer trocar instrumento aferido por um cristal que veio numa caixa.",
        errado: "Não ataque a aferição, que é boa. Mostre o que o instrumento mede de fato, e mostre o que a aferição estática não consegue enxergar.",
        respostas: [
          { ev: "anel", ganho: 20,
            reacao: "A grandeza é a deformação e a força sai dela. Dito assim, parece óbvio, e eu nunca tinha pensado no que isso obriga o aparelho a ser." },
          { ev: "flexivel", ganho: 15,
            reacao: "Flexível, com a ferramenta em cima, dentro do caminho da força. Peso morto na bancada não revela isso, porque parado ele é ótimo. Continue." }
        ] },
      { texto: "Se ele acerta parado, acerta rodando. Força é força. O senhor está inventando um problema para justificar uma compra que a oficina não precisa fazer.",
        errado: "Aqui não adianta argumentar: mostre a regra que o próprio projeto do instrumento adota, e mostre o artefato aparecendo no papel.",
        respostas: [
          { ev: "regra", ganho: 15,
            reacao: "Quatro vezes acima da vibração da máquina, escrito na folha do próprio fabricante. Então o fabricante já sabia que existe uma faixa em que não vale." },
          { ev: "traco", ganho: 20,
            reacao: "E a Zilda mediu a peça e a ondulação não está lá. Isso não é opinião de operadora, isso é medida independente contra medida. Está bem: o papel está mentindo." }
        ] },
      { texto: "E o cristal não segura leitura parada, eu já ouvi. O senhor quer que eu troque um instrumento que mede sempre por um que esquece o que mediu.",
        errado: "A objeção está certa sobre o quartzo, e a resposta não é negá-la. Mostre o que se ganha em rigidez e assuma o que se perde, com destino escrito.",
        respostas: [
          { ev: "quartzo", ganho: 20,
            reacao: "Rígido quase como aço maciço e ressonância em quilohertz, ou seja, fora da faixa do corte. Ele mede sem entrar no caminho. Isso é outra categoria de instrumento." },
          { ev: "deriva", ganho: 15,
            reacao: "E some com a força estática, o que o folheto diz sem disfarce. Então eu não troco um pelo outro: eu compro o de quartzo para a força dinâmica e mantenho o de anéis para a estática, com o procedimento dizendo qual mede o quê. Assino os dois." }
        ] }
    ],

    vitoria: {
      alternativa: "Bracci reescreve o pedido: entra o dinamômetro piezoelétrico para a força dinâmica e o extensométrico permanece para a força estática mantida, e o procedimento da oficina passa a dizer, em uma linha, qual dos dois mede o quê. Entra também uma exigência que o gerente acrescenta sozinho, depois de ver o registro: nenhum ensaio de força de corte sai da oficina sem a frequência natural do conjunto montado medida e comparada com a excitação do corte, e sem essa banda declarada na folha de resultado.",
      real: "Na nossa linha do tempo os dois caminhos existem e são complementares, e a literatura mostra os dois com honestidade. O projeto extensométrico canônico, o de anéis octogonais com extensômetros orientados para maximizar a sensibilidade e minimizar a sensibilidade cruzada, mede força estática e dinâmica até 3500 N com sensibilidade de ±5 N e sensibilidade cruzada entre 0,17 % e 0,92 %, e adota como critério de calibração dinâmica que a frequência natural supere a de vibração da máquina em pelo menos quatro vezes. Esse critério é a confissão da família inteira: o instrumento só é confiável longe da própria ressonância. O caminho piezoelétrico ficou possível quando Walter P. Kistler patenteou, em 1950, o amplificador de carga que torna utilizável o sinal de altíssima impedância do quartzo; a Kistler Instrumente AG foi fundada em 1959, e os dinamômetros de quartzo multicomponentes que vieram depois são estruturalmente quase tão rígidos quanto aço maciço, com frequência natural da ordem de quilohertz. Eles medem praticamente sem deformar e, por isso, sem alterar o processo. O preço continua sendo o escoamento da carga: são instrumentos de força dinâmica, e para força estática mantida o extensométrico segue sendo o certo.",
      refs: ["YALDIZ, S.; ÜNSAÇAR, F. (2006), A dynamometer design for measurement the cutting forces on turning, Measurement 39",
             "KISTLER, W. P. (1950), patente do amplificador de carga para sinais piezoelétricos; Kistler Instrumente AG fundada em 1959",
             "Documentação técnica de fabricante sobre rigidez e frequência natural de dinamômetros de quartzo",
             "Referências da Aula 09 do pack"]
    },
    derrota: {
      real: "LINHA ALTERNATIVA: Bracci assina o pedido como estava e a oficina continua com um instrumento só. O registro do corte interrompido continua trazendo a ondulação que não existe na peça, e ela continua entrando nos relatórios como força de corte. Pior: como o dinamômetro é flexível e está no caminho da força, ele participa da vibração que a oficina passa a combater ajustando avanço e rotação, ou seja, a oficina passa anos otimizando o processo contra um problema criado pelo próprio instrumento. Ninguém desconfia, porque a aferição com peso morto continua saindo perfeita. O QUE DE FATO ACONTECEU: os dois caminhos foram desenvolvidos e são complementares. O dinamômetro extensométrico de anéis octogonais mede até 3500 N com ±5 N e sensibilidade cruzada entre 0,17 % e 0,92 %, com o critério de que a frequência natural supere a da máquina em pelo menos quatro vezes. O caminho piezoelétrico ficou possível com o amplificador de carga patenteado por Walter P. Kistler em 1950, e a Kistler Instrumente AG nasceu em 1959; os dinamômetros de quartzo são quase tão rígidos quanto aço maciço, com frequência natural da ordem de quilohertz, e medem sem alterar o processo, ao preço de não segurarem força estática. Você sabia, e saber não bastou: conhecimento só evita dado errado quando vira decisão de quem decide.",
      refs: ["YALDIZ; ÜNSAÇAR (2006), Measurement 39",
             "KISTLER, W. P. (1950), patente do amplificador de carga; Kistler Instrumente AG, 1959"],
      dica: "Bracci não é mesquinho: ele tem um instrumento aferido, rastreável, e um pedido para assinar de manhã. Cada objeção tem duas evidências. Contra 'foi aferido com peso morto', o que ele mede de fato e a flexibilidade dentro da máquina; contra 'se acerta parado acerta rodando', a regra da folha de projeto e a ondulação que não está na peça; contra 'o cristal esquece', a rigidez com ressonância em quilohertz e a deriva assumida, que leva à decisão de ter os dois."
    }
  });
})(window);
