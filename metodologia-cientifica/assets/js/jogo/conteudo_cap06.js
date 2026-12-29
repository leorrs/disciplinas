/* ============================================================
   Chrono Método — conteudo_cap06.js
   Capítulo 6 (Aula 06): hospital do quartel de Scutari, dezembro
   de 1854, os registros de óbitos do primeiro inverno da guerra da
   Crimeia. Missão: convencer o chefe médico a medir por causa e
   por mil, comparar com honestidade, declarar a incerteza e
   antecipar as obras sanitárias.
   NPCs fictícios; Nightingale e a história real ficam no cartão e
   no epílogo (refs da Aula 06).
   ============================================================ */
(function (w) {
  "use strict";

  var HALLAM = { sprite: "mc_hallam", corpo: "A", pele: 0, cabelo: { estilo: 2, cor: 6 }, mobilidade: "pe", roupa: "uniforme", barba: true };
  var SARAH = { sprite: "mc_sarah", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 2 }, mobilidade: "pe", roupa: "uniforme" };
  var BRIGHT = { sprite: "mc_bright", corpo: "A", pele: 2, cabelo: { estilo: 0, cor: 0 }, mobilidade: "pe", roupa: "uniforme" };
  var CUTLER = { sprite: "mc_cutler", corpo: "A", pele: 1, cabelo: { estilo: 2, cor: 3 }, mobilidade: "pe", roupa: "terno", oculos: true };

  w.Capitulo.montar({
    id: "cap06", aula: 6,
    titulo: "Capítulo 6: os registros de Scutari",
    epoca: "Hospital do quartel de Scutari · dezembro de 1854",
    conceitoChave: "taxa em vez de contagem, comparação honesta, incerteza declarada",
    viagem: { ano: 1854, lugar: "SCUTARI", detalhe: "dezembro · o hospital do quartel" },
    kit: "Plano de análise: taxas, IC, gráfico honesto",
    cartao: {
      titulo: "OS REGISTROS DE SCUTARI",
      sub: "Scutari · dezembro de 1854 · o primeiro inverno da guerra da Crimeia",
      texto: "Um quartel transformado em hospital, milhares de soldados, e um cemitério que cresce mais depressa do que o " +
             "front manda feridos. O chefe médico conta feridos; ninguém conta as causas. Uma enfermeira recém-chegada " +
             "refez o livro de óbitos por causa e por ala e desenhou, a lápis, doze fatias de um círculo. As obras no " +
             "esgoto dependem dele.",
      botao: "Entrar em 1854 ▶",
      citacao: { texto: "Um dos grandes erros é julgar políticas e programas por suas intenções e não por seus resultados.",
                 autor: "Milton Friedman, entrevista ao programa The Open Mind (1975)" }
    },
    elenco: {
      hallam: { nome: "Dr. Hallam", tag: "chefe médico do hospital", av: HALLAM },
      sarah: { nome: "Sarah", tag: "enfermeira", av: SARAH },
      bright: { nome: "Sargento Bright", tag: "ordenança", av: BRIGHT },
      cutler: { nome: "Sr. Cutler", tag: "intendente do quartel", av: CUTLER }
    },
    chegada: [
      "Você está na enfermaria do hospital do quartel de Scutari. Milhares de homens, um livro de óbitos que ninguém lê por causa, e um esgoto entupido embaixo do porão.",
      "Seis evidências entre a enfermaria e a administração. Aula 06 na veia: a medida certa, a comparação honesta, o gráfico que não engana e a incerteza declarada. Quem decide é o chefe médico, e ele só enxerga feridos."
    ],

    ev: {
      registro: { nome: "O livro de óbitos por causa: febre, disenteria, ferimento", conceito: "Do dado bruto ao número: limpar, codificar, guardar o original",
        sec: "sec-descritiva", secTitulo: "Do dado bruto ao número que importa",
        texto: "O livro de óbitos refeito, limpo e codificado por causa: febre tifoide, cólera, disenteria, ferimento. Antes de qualquer conta, a faxina dos dados: um homem por linha, uma causa por coluna, e o original guardado na gaveta." },
      taxa: { nome: "Mortes por mil homens, não mortes", conceito: "Inferência: a taxa que se compara além desta enfermaria",
        sec: "sec-inferencia", secTitulo: "Inferência: da amostra para a população",
        texto: "Milhares de mortos num inverno não dizem nada sem o número de homens no hospital. Mortes por mil homens por mês é a medida que se compara entre alas, entre meses e com Londres. A taxa é o que permite dizer algo além desta enfermaria." },
      esgoto: { nome: "O esgoto sob a enfermaria e a água", conceito: "Correlação não é causa: a variável de confusão",
        sec: "sec-correlacao", secTitulo: "Correlação não é causalidade",
        texto: "A enfermaria do porão tem o dobro de mortes por febre da enfermaria de cima. Mais frio? Feridos mais graves? Ou a variável escondida: o esgoto entupido embaixo do piso e a água que passa por ele. Correlação não é causa; a variável de confusão precisa ser medida." },
      grafico: { nome: "O diagrama que mostra a diferença sem trapacear", conceito: "Visualização honesta: proporção à vista, sem eixo cortado",
        sec: "sec-visual", secTitulo: "Visualização honesta: como gráficos enganam",
        texto: "Um esboço a lápis: doze fatias, uma por mês, com a área proporcional às mortes por doença, por ferimento e por outras causas. Sem eixo cortado, sem mês escolhido a dedo. O gráfico honesto mostra a proporção que o número sozinho esconde." },
      incerteza: { nome: "O que a contagem não diz: registros que discordam", conceito: "Incerteza de medição: o valor mais ou menos a incerteza",
        sec: "sec-incerteza", secTitulo: "Incerteza de medição em engenharia",
        texto: "Três livros diferentes, três totais diferentes para o mesmo mês: o do hospital, o do regimento e o do capelão. A diferença entre eles é a incerteza da medida, e ela vai no relatório junto com o número, não escondida." },
      comparacao: { nome: "Londres e Scutari: a mesma febre, taxas diferentes", conceito: "Comparar grupos com a mesma medida e a mesma janela",
        sec: "sec-testes", secTitulo: "Qual teste estatístico usar",
        texto: "A mortalidade dos hospitais militares de Londres, em tempo de paz, ao lado da de Scutari: a mesma febre, muitas vezes mais mortes por mil. Comparar dois grupos exige a mesma medida e a mesma janela; e a diferença é grande demais para ser acaso." }
    },

    mapaA: {
      sala: "cap06_a",
      linhas: [
        "TTTTTTTTTTTTTTTTTTTTTTTT",
        "T..dd......LL..LL..PP..T",
        "T......................T",
        "T..LL..LL..LL..LL..LL..T",
        "T..LL..LL..LL..LL..LL..T",
        "T......................T",
        "T..LL..LL..LL..LL..LL..T",
        "T..LL..LL..LL..LL..LL..T",
        "TTTTTTTTTTTTTTTTTTTTTTTT"
      ],
      legenda: {
        ".": { tile: "tapete" }, T: { tile: "parede", solido: true },
        d: { tile: "mesa", solido: true }, L: { tile: "mesa", solido: true },
        P: { tile: "porta", solido: true }
      },
      spawn: { x: 11, y: 5 },
      local: "🏥 Enfermaria do quartel de Scutari · dezembro de 1854",
      luz: { cor: "#cfd6e6", alpha: 0.14 },
      pontos: [
        { x: 3, y: 1, id: "registro", rotulo: "Mesa da enfermeira: o livro de óbitos" },
        { x: 19, y: 1, id: "porta_adm", rotulo: "Administração do hospital" }
      ],
      npcs: [
        { x: 6, y: 2, id: "sarah", nome: "Sarah", avatar: SARAH, dir: 0 },
        { x: 13, y: 5, id: "cutler", nome: "Sr. Cutler", avatar: CUTLER, dir: 1 },
        { x: 17, y: 5, id: "bright", nome: "Sargento Bright", avatar: BRIGHT, dir: 1 }
      ]
    },

    mapaB: {
      sala: "cap06_b",
      linhas: [
        "##############",
        "#..qq...Gee..#",
        "#............#",
        "#..mm........#",
        "#............#",
        "#......p.....#",
        "##############"
      ],
      legenda: {
        ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
        q: { tile: "quadro", solido: true },
        G: { tile: "carpete", solido: true, obj: "prateleira" }, e: { tile: "carpete", solido: true },
        m: { tile: "mesa", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 7, y: 4 },
      local: "🏛️ Administração do hospital · os livros e o quadro",
      luz: { cor: "#ffe9c9", alpha: 0.10 },
      pontos: [
        { x: 3, y: 1, id: "comparacao", rotulo: "Quadro: Londres ao lado de Scutari" },
        { x: 8, y: 1, id: "incerteza", rotulo: "Prateleira: três livros, três totais" },
        { x: 3, y: 3, id: "grafico", rotulo: "Mesa: o esboço das doze fatias" },
        { x: 7, y: 5, id: "porta_enf", rotulo: "Voltar à enfermaria" }
      ],
      npcs: [
        { x: 10, y: 3, id: "hallam", nome: "Dr. Hallam", avatar: HALLAM, dir: 1 }
      ]
    },
    portas: { porta_adm: "B", porta_enf: "A" },

    achados: {
      registro: {
        falas: [
          "Na mesa da enfermeira, o livro de óbitos refeito: um homem por linha, uma causa por coluna, febre tifoide, cólera, disenteria, ferimento. Os originais, com rasuras e nomes repetidos, guardados na gaveta.",
          "Antes de qualquer conta, a faxina dos dados. E o original nunca se apaga."
        ],
        ev: "registro",
        prof: "Do dado bruto ao número que importa, Aula 06: limpar, codificar, documentar, e trabalhar numa cópia. Sem isso, toda média que vier depois é média de lixo."
      },
      sarah: {
        bancada: {
          titulo: "Contagem ou taxa", conceito: "Contagem e taxa", aviso: "Números de treino, e não dos livros de Scutari.", refs: ["Aula 06"],
          etapas: [
            { tipo: "escolher", desenho: function () { return w.Bancada.barras({ alt: "Mortes no mês em duas alas", max: 36, un: "", itens: [{ t: "Ala grande", v: 30 }, { t: "Ala pequena", v: 20 }] }); },
              instrucao: "Mortes no mês: 30 na ala grande, com mil homens, e 20 na pequena, com duzentos. Onde o risco de morrer foi maior?",
              pista: "divida as mortes pelo número de homens de cada ala.",
              opcoes: [
                { t: "A grande: 30 contra 20", retorno: "Ela tem cinco vezes mais homens. A contagem, sozinha, engana." },
                { t: "A pequena: 100 por mil contra 30 por mil", certo: true, retorno: "Isso. Na pequena, o risco é mais de três vezes maior." },
                { t: "As duas se equivalem", retorno: "Faça a conta por mil homens: 30 numa, 100 na outra." }
              ] },
            { tipo: "escolher", instrucao: "Para comparar esta taxa com a de Londres, o que precisa ser igual?",
              pista: "se uma conta o mês e a outra o ano, o que acontece?",
              opcoes: [
                { t: "O número de homens nos dois lugares", retorno: "A taxa existe justamente para dispensar isso." },
                { t: "O número de mortes nos dois lugares", retorno: "Com mortes iguais, a ala menor ainda teria a taxa maior. Não é isso que precisa ser igual." },
                { t: "A forma de contar e o período contado", certo: true, retorno: "Isso. Mortes por mil por mês só se compara com mortes por mil por mês." }
              ] }
          ],
          registro: function () { return "Contagem engana quando os grupos têm tamanhos diferentes. Comparo mortes por mil homens, no mesmo período."; }
        },
        falas: [
          { q: "sarah", t: "Eu conto os homens por ala toda manhã, e os que morreram toda noite. Mortes soltas não dizem nada; mortes por mil homens dizem." },
          { q: "sarah", t: "Em novembro foram tantas por mil que ninguém quis escrever o número. Eu escrevi." },
          "A taxa é o que permite comparar esta enfermaria com qualquer outra."
        ],
        ev: "taxa",
        prof: "Inferência, Aula 06: da amostra para a população. A taxa por mil é a medida comparável; o total cru só assusta ou só consola, conforme o tamanho da ala."
      },
      cutler: {
        falas: [
          { q: "cutler", t: "A enfermaria do porão mata o dobro da de cima. O médico diz que é o frio. Eu digo que é o esgoto entupido embaixo do piso, e a água que passa por ele." },
          { q: "cutler", t: "Ninguém mediu o esgoto. Ninguém mediu o frio. Só compararam os mortos." },
          "Duas enfermarias, uma diferença, várias explicações: a variável escondida precisa ser medida."
        ],
        ev: "esgoto",
        prof: "Correlação não é causa, Aula 06: porão e mortes andam juntos, mas o esgoto é a variável de confusão. Meça o que pode estar escondido antes de culpar o frio."
      },
      bright: {
        falas: [
          { q: "bright", t: "Chegam feridos todo dia do front. Mas o que enche o cemitério é febre e disenteria, não bala. Todo ordenança sabe." },
          { q: "bright", t: "O chefe médico só olha os feridos. É o que ele foi treinado para ver." }
        ]
      },
      grafico: {
        bancada: {
          titulo: "Ler o desenho", conceito: "Leitura honesta de gráficos", aviso: "Diagrama publicado depois da missão, para treinar a leitura. A área azul conta desde o centro.", refs: ["Aula 06", "Florence Nightingale, 1858, domínio público, Wikimedia Commons"],
          etapas: [
            { tipo: "marcar", img: "nightingale.webp", larg: [1200, 656], descr: "Dois diagramas em leque, um por ano. Cada fatia é um mês. Azul, por fora, rosa e preto perto do centro", alt: "Diagrama das causas de mortalidade no exército",
              instrucao: "Cada fatia é um mês. Azul são doenças que se podiam evitar, rosa são ferimentos, preto são outras causas. Marque, no leque maior, o mês em que mais se morreu por doença.",
              pista: "é a fatia que vai mais longe do centro, na parte de baixo.", fora: "Esse ponto fica fora das fatias, ou na borda de uma delas. Toque no meio da fatia.", zoom: [600, 40, 600, 616],
              regioes: [
                { id: "jan", x: 806, y: 500, l: 130, a: 120, nome: "Janeiro de 1855", certo: true, retorno: "Isso: janeiro de 1855. Quase toda a fatia é azul. O inimigo era a doença." },
                { id: "jan2", x: 835, y: 412, r: 34, nome: "Janeiro de 1855", certo: true, retorno: "Isso: janeiro de 1855. Siga a fatia até a borda: quase tudo é azul. O inimigo era a doença." },
                { id: "fev", x: 690, y: 395, r: 45, nome: "Fevereiro de 1855", retorno: "Fevereiro também foi terrível, mas outra fatia vai mais longe do centro." },
                { id: "mar", x: 700, y: 300, r: 42, nome: "Março de 1855", retorno: "Março já é menor. Compare com as fatias de baixo." },
                { id: "dez", x: 935, y: 440, r: 48, nome: "Dezembro de 1854", retorno: "Dezembro fica logo antes. A fatia ao lado é maior." },
                { id: "rosa", x: 921, y: 283, r: 30, nome: "Ferimentos", retorno: "Rosa são as mortes por ferimento, no meio do leque. A pergunta é sobre a doença." },
                { id: "preto", x: 838, y: 315, r: 30, nome: "Outras causas", retorno: "Preto são outras causas. Procure o azul." },
                { id: "nov", x: 1010, y: 360, r: 40, nome: "Novembro de 1854", retorno: "Novembro já é alto, mas a fatia azul maior está mais embaixo." },
                { id: "ago", x: 990, y: 130, r: 55, nome: "Agosto e setembro de 1854", retorno: "Já é alto, e ainda nem havia inverno. Há fatia maior." },
                { id: "ano2", x: 262, y: 230, r: 125, nome: "Segundo ano", retorno: "Este é o leque do segundo ano, menor. Olhe o da direita." }
              ] },
            { tipo: "escolher", instrucao: "Num desenho assim, a quantidade está na área da fatia. Se alguém dobrar o RAIO para mostrar o dobro de mortes, o que o leitor vê?",
              pista: "a área cresce com o quadrado do raio.",
              opcoes: [
                { t: "O dobro, como deve ser", retorno: "Seria o dobro se a área dobrasse. O raio não é a área." },
                { t: "O quádruplo", certo: true, retorno: "Isso. O desenho exagera. Para dobrar a área, o raio cresce só 41%." },
                { t: "Metade, porque a fatia fica fina", retorno: "O ângulo não muda. Quem muda é o raio, e a área cresce mais depressa." }
              ] }
          ],
          registro: function () { return "Em janeiro de 1855, quase toda a fatia é doença. Em gráfico de área, o número vai na área, e não no raio."; }
        },
        falas: [
          "Na mesa, um esboço a lápis: doze fatias, uma por mês, com a área proporcional às mortes por doença, por ferimento e por outras causas. Sem eixo cortado, sem mês escolhido a dedo.",
          "Em qualquer fatia, a doença esmaga o ferimento. O gráfico honesto mostra a proporção que o número sozinho esconde."
        ],
        ev: "grafico",
        prof: "Visualização honesta, Aula 06: eixo no zero, todos os meses, a variabilidade à vista. Um gráfico que precisa enganar para convencer admite que os dados não convencem."
      },
      incerteza: {
        bancada: {
          titulo: "O preço da precisão", conceito: "Tamanho da amostra e incerteza", quando: "depois", aviso: "Medidas do exemplo da Aula 06: média 50, desvio 10.", refs: ["Aula 06"],
          etapas: [
            { tipo: "prever", instrucao: "Com 36 medidas, a margem da média é de 3,27. Para cortar essa margem pela metade, quantas medidas?",
              opcoes: [ { t: "18", volta: "Com menos medidas, a margem aumenta." }, { t: "72, o dobro", volta: "A margem cai com a raiz: o dobro de medidas tira só 29%." }, { t: "144, quatro vezes mais", certo: true } ], depois: "Guarde o palpite e confira na régua." },
            { tipo: "regua", varia: { instrucao: "Agora basta uma margem de até 2,5. Qual é o menor número de medidas, na régua?", pista: "a margem cai com a raiz do número de medidas.", aceita: [72, 72], alvo: 72, linha: [2.5, "2,5"], antes: "A margem ainda passa de 2,5.", depois: "Já basta com menos medidas.", certo: "72 medidas: o dobro de 36, e a margem cai só 29%." }, instrucao: "Leve a margem à metade: de 3,27 para 1,63.",
              pista: "a margem cai com a raiz do número de medidas.", rotulo: "Número de medidas", un: "medidas", min: 36, max: 240, passo: 12, inicio: 36, casas: 0, aceita: [144, 144], alvo: 144,
              leitura: function (n) { return w.Bancada.num(n) + " medidas → margem de ± " + w.Bancada.num(19.6 / Math.sqrt(n), 2); },
              desenhar: function (n) { return w.Bancada.grafico({ x: [36, 240], y: [0, 4], mx: [36, 72, 108, 144, 180, 216], my: [0, 1, 2, 3, 4], ex: "número de medidas", ey: "margem de 95%",
                f: function (v) { return 19.6 / Math.sqrt(v); }, v: n, linhas: [{ y: 1.633, t: "metade: 1,63" }], alt: "Margem do intervalo por número de medidas", leitura: this.leitura(n) }); },
              retorno: function (n) { return n < 144 ? "A margem ainda está acima da metade." : "Passou: a margem já é menor que a metade."; },
              certo: function () { return "144 medidas. Isso vale para o acaso. Se o livro deixa mortes sem registro, contar mais meses não conserta."; } }
          ],
          registro: function () { return "Metade da margem pede quatro vezes mais medidas. Livro que não registra é outro problema: vai declarado no relatório."; }
        },
        falas: [
          "Na prateleira, três livros para o mesmo mês: o do hospital, o do regimento e o do capelão, com três totais diferentes.",
          "A diferença entre eles é a incerteza da medida. Ela vai no relatório junto com o número, não escondida."
        ],
        ev: "incerteza",
        prof: "Incerteza de medição, Aula 06: nunca um valor sozinho, sempre o valor mais ou menos a incerteza. Três livros discordando é a incerteza dizendo o seu tamanho."
      },
      comparacao: {
        falas: [
          "No quadro, a mortalidade dos hospitais militares de Londres, em tempo de paz, ao lado da de Scutari: a mesma febre, muitas vezes mais mortes por mil.",
          "Comparar dois grupos exige a mesma medida e a mesma janela. E a diferença é grande demais para ser acaso."
        ],
        ev: "comparacao",
        prof: "Qual teste usar, Aula 06: comparar grupos com a mesma medida, definida antes. Aqui a diferença é tão grande que qualquer teste honesto a confirma; o que faltava era alguém comparar."
      }
    },

    decisor: { elenco: "hallam", npc: "hallam", cargo: "chefe médico do hospital do quartel", credibilidade: 3 },
    gate: {
      incompleto: "Você tem {n} de {total} evidências e quer que eu pare o hospital para obras de esgoto? Volte com o caso inteiro.",
      pedeLaudo: "Antes de me convencer, organize: o que você mede, com o que compara, e qual é a incerteza.",
      posLaudo: "Está organizado. Agora me convença, porque o comando quer feridos tratados, não contas."
    },

    laudo: {
      retornos: {
        medida: { 1: "O total depende de quantos homens havia. Divida.", 2: "Impressão não se compara com Londres." },
        comparacao: { 1: "O total esconde qual ala e qual causa. O caderno separa as duas.", 2: "Sem comparação, ninguém sabe se é muito ou pouco." },
        incerteza: { 1: "A diferença entre os livros é parte do resultado. Esconder tira a confiança.", 2: "Número confortável não é número medido." }
      },
      sub: "A tríade da Aula 06: medida, comparação, incerteza.",
      niveis: [
        { chave: "medida", titulo: "A MEDIDA", sub: "o número que importa",
          opcoes: ["Mortes por mil homens por mês, por causa",
                   "Mortes totais do mês",
                   "A impressão dos médicos"],
          correta: 0 },
        { chave: "comparacao", titulo: "A COMPARAÇÃO", sub: "com a mesma medida, em grupos diferentes",
          opcoes: ["Doença contra ferimento, porão contra andar de cima, Scutari contra Londres, mês a mês",
                   "Só o total do ano",
                   "Sem comparação: os mortos bastam"],
          correta: 0 },
        { chave: "incerteza", titulo: "A INCERTEZA", sub: "ao lado do número, nunca escondida",
          opcoes: ["Declarar os registros que faltam e a diferença entre os livros, ao lado do número",
                   "Ignorar os livros que discordam",
                   "Arredondar para o número mais confortável"],
          correta: 0 }
      ],
      erro: "O caso não fecha. A medida é a taxa por causa; a comparação usa a mesma medida em grupos diferentes; a incerteza vai ao lado do número."
    },

    objecoes: [
      { texto: "Os homens morrem da guerra, não do hospital. Cada morte aqui é um ferido do front.",
        errado: "A objeção confunde o total com a causa. Qual evidência separa as mortes por causa e as compara?",
        respostas: [
          { ev: "registro", ganho: 20, reacao: "O livro por causa diz outra coisa: febre e disenteria enchem o cemitério, não a bala. Um homem por linha, uma causa por coluna." },
          { ev: "comparacao", ganho: 20, reacao: "E a mesma febre, em Londres, mata muitas vezes menos por mil. A guerra não explica a diferença; o hospital explica." }
        ] },
      { texto: "Não há tempo para contas no meio de uma guerra. Cada hora de escrivão é uma hora sem curativo.",
        errado: "A objeção é sobre custo. Qual evidência mostra que a conta certa cabe numa folha e que o desenho fala sozinho?",
        respostas: [
          { ev: "taxa", ganho: 15, reacao: "Uma conta por dia: mortes por mil homens, por ala. É o que separa uma enfermaria que mata de uma que salva." },
          { ev: "grafico", ganho: 20, reacao: "E o desenho cabe numa folha: doze fatias em que a doença esmaga o ferimento. O comando entende em dez segundos." }
        ] },
      { texto: "Os registros são incompletos e discordam entre si. Logo, não valem nada.",
        errado: "A objeção usa a incerteza como desculpa. Qual evidência trata a incerteza como número e ainda assim aponta a causa?",
        respostas: [
          { ev: "incerteza", ganho: 15, reacao: "Três livros discordam em poucos por cento. A diferença entre doença e ferimento é de dez vezes. A incerteza vai ao lado do número, e o número continua gritando." },
          { ev: "esgoto", ganho: 20, reacao: "O porão mata o dobro do andar de cima, e o esgoto entupido está embaixo do porão. Meça o esgoto: é a variável escondida, e é obra, não conta." }
        ] }
    ],

    vitoria: {
      alternativa: "Hallam autoriza o registro por causa em todas as alas e, na mesma semana, as obras no esgoto do porão e na água. No relatório ao comando vai a taxa por mil, o desenho das doze fatias e a diferença entre os livros. <b>Você não limpou esgoto nenhum</b>: quem decidia mudou de ideia porque a medida, a comparação e a incerteza estavam na mesa.",
      real: "Florence Nightingale chegou ao hospital do quartel de Scutari no início de novembro de 1854; naquele primeiro inverno, mais de quatro mil soldados britânicos morreram ali, a maioria de doenças como tifo, cólera e disenteria, e não de ferimentos: na guerra inteira, dez vezes mais mortes por doença do que por combate. A Comissão Sanitária só chegou em março de 1855 e limpou esgotos e água; a mortalidade caiu de forma acentuada nos meses seguintes. Em 1858 ela publicou o diagrama de áreas polares, mostrando mês a mês que as mortes por doença evitável esmagavam as de combate, e o usou para reformar a saúde do exército; em 1859 foi a primeira mulher eleita para a Sociedade Estatística. <b>O dado existia nos livros de óbitos; faltou medir, comparar e desenhar com honestidade.</b>",
      refs: [5, 3, 8],
      fonte: "Nightingale, F. Notes on Matters Affecting the Health, Efficiency, and Hospital Administration of the British Army (1858); Cohen, I. B. Florence Nightingale, Scientific American (1984)."
    },
    derrota: {
      real: "O hospital seguiu tratando feridos e contando mortos sem causa, e o inverno de 1854 para 1855 foi o mais mortal de Scutari. Na história real as obras só vieram em março de 1855, com a Comissão Sanitária; o diagrama que provou a proporção entre doença e ferimento é de 1858.",
      refs: [5],
      fonte: "Cohen, I. B. Florence Nightingale, Scientific American (1984).",
      dica: "Ele só vê feridos. Comece pelo livro por causa e pela comparação com Londres, depois mostre que a conta e o desenho cabem numa folha, e feche com a incerteza declarada e o esgoto medido."
    }
  });
})(window);
