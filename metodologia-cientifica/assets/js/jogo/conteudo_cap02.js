/* ============================================================
   Chrono Método — conteudo_cap02.js
   Capítulo 2 (Aula 02): Instituto Botânico de Tübingen, outono de
   1897, a véspera da redescoberta de Mendel. Missão: convencer o
   diretor a fazer a busca sistemática (catálogo, bibliografia,
   cadeia de citações, matriz de síntese) antes de dez anos de
   cruzamentos, e assim encontrar o artigo de 1866.
   NPCs fictícios; Mendel, Nägeli, Focke, de Vries, Correns e
   Tschermak ficam no cartão e no epílogo (refs da Aula 02).
   ============================================================ */
(function (w) {
  "use strict";

  var BRENNER = { sprite: "pb_halloway", corpo: "A", pele: 1, cabelo: { estilo: 2, cor: 6 }, mobilidade: "pe", roupa: "terno", oculos: true, barba: true };
  var HELGA = { sprite: "pb_nell", corpo: "B", pele: 0, cabelo: { estilo: 6, cor: 3 }, mobilidade: "pe", roupa: "vestido", oculos: true };
  var OTTO = { sprite: "mc_otto", corpo: "A", pele: 2, cabelo: { estilo: 2, cor: 1 }, mobilidade: "pe", roupa: "jaleco" };
  var KLARA = { sprite: "mc_klara", corpo: "B", pele: 1, cabelo: { estilo: 5, cor: 2 }, mobilidade: "pe", roupa: "campo" };
  var JOHANN = { sprite: "mc_johann", corpo: "A", pele: 3, cabelo: { estilo: 0, cor: 0 }, mobilidade: "pe", roupa: "macacao" };

  w.Capitulo.montar({
    id: "cap02", aula: 2,
    titulo: "Capítulo 2: a véspera da redescoberta de Mendel",
    epoca: "Instituto Botânico de Tübingen · outono de 1897",
    conceitoChave: "revisar antes de pesquisar: bases, strings de busca e a cadeia de citações",
    viagem: { ano: 1897, lugar: "TÜBINGEN", detalhe: "outono · o Instituto Botânico" },
    kit: "String de busca e matriz de síntese",
    cartao: {
      titulo: "A ESTANTE DO FUNDO",
      sub: "Tübingen · outono de 1897 · um programa de dez anos de cruzamentos prestes a começar",
      texto: "O diretor do Instituto Botânico acaba de conseguir terreno e verba para dez anos de cruzamentos de ervilha e " +
             "milho, porque 'ninguém estudou como os caracteres se herdam'. Na biblioteca do instituto, uma bibliografia de " +
             "1881 cita de passagem um monge da Morávia, e um volume de anais de 1866 está na estante do fundo com as " +
             "páginas ainda coladas. Ninguém abriu a gaveta do catálogo antes de arar a terra.",
      botao: "Entrar em 1897 ▶",
      citacao: { texto: "O nosso conhecimento só pode ser finito, enquanto a nossa ignorância é necessariamente infinita.",
                 autor: "Karl R. Popper, Conjecturas e Refutações (1963)" }
    },
    elenco: {
      brenner: { nome: "Prof. Ludwig Brenner", tag: "diretor do Instituto Botânico", av: BRENNER },
      helga: { nome: "Helga", tag: "bibliotecária do instituto", av: HELGA },
      otto: { nome: "Otto", tag: "assistente, quer plantar", av: OTTO },
      klara: { nome: "Klara", tag: "doutoranda", av: KLARA },
      johann: { nome: "Johann", tag: "jardineiro do instituto", av: JOHANN }
    },
    chegada: [
      "Você está na biblioteca do Instituto Botânico de Tübingen. Lá fora o terreno já está arado; aqui dentro, trinta anos de literatura sobre híbridos que ninguém consultou.",
      "Seis evidências entre a biblioteca e o gabinete do diretor. Aula 02 na veia: onde procurar, como montar a busca, como avaliar a fonte e como fichar. A resposta que eles querem plantar por dez anos pode estar numa estante."
    ],

    ev: {
      catalogo: { nome: "O catálogo por assunto da biblioteca", conceito: "Bases de busca: onde procurar",
        sec: "sec-bases", secTitulo: "Bases de busca: onde procurar",
        texto: "Fichas de cartolina por assunto, uma gaveta inteira sobre hibridação de plantas, com trabalhos de sociedades de província que a biblioteca recebe por troca. Nenhum dos assistentes abriu a gaveta antes de planejar dez anos de cruzamentos. A base de busca da época existe; falta usá-la." },
      focke: { nome: "A bibliografia de Focke (1881) e a nota sobre Brünn", conceito: "Fonte secundária que aponta a primária",
        sec: "sec-fontes", secTitulo: "Fontes da informação científica",
        texto: "Die Pflanzen-Mischlinge, de Focke, 1881: um livro que compila tudo o que se publicou sobre híbridos. Numa nota breve, cita um monge de Brünn que cruzou ervilhas por anos e publicou razões numéricas em 1866. Uma fonte secundária apontando para a primária." },
      string: { nome: "A ficha de termos: cruzamento OU hibridação, E ervilha", conceito: "String de busca com sinônimos e conceitos combinados",
        sec: "sec-string", secTitulo: "Strings de busca e operadores booleanos",
        texto: "Uma ficha com os termos que a literatura usa para a mesma coisa: cruzamento, hibridação, bastardo, mestiço; ervilha, Pisum. Quem procura por uma palavra só perde metade dos trabalhos. Os sinônimos juntos e os conceitos combinados são a string." },
      verhandlungen: { nome: "O volume de 1866 dos anais de Brünn, intocado", conceito: "Cobertura da busca não é leitura",
        sec: "sec-cobertura", secTitulo: "Simulador: cobertura da sua busca",
        texto: "Na estante do fundo, os anais da sociedade de ciências naturais de Brünn, volume de 1866, com as páginas ainda coladas. Dezenas de páginas de experimentos com ervilhas e proporções de três para um. Recebido por troca entre sociedades e nunca aberto: cobertura não é o mesmo que leitura." },
      matriz: { nome: "A matriz de síntese: o que cada fonte responde e deixa em aberto", conceito: "Fichamento e matriz de síntese",
        sec: "sec-fichamento", secTitulo: "Fichamento e gestores de referência",
        texto: "A doutoranda fichou vinte fontes numa tabela: objetivo, método, resultado, lacuna. Em duas colunas fica claro o que já se sabe sobre híbridos e onde ninguém deu número. É a matriz que transforma leitura em argumento." },
      qualidade: { nome: "Folheto sem método versus artigo com contagens", conceito: "Como avaliar a qualidade de uma fonte",
        sec: "sec-qualidade", secTitulo: "Como avaliar a qualidade de uma fonte",
        texto: "Duas fontes na mesa: um folheto de um criador de plantas que promete híbridos milagrosos, sem método nenhum; e o artigo dos anais de Brünn, com contagens, gerações e proporções que qualquer um pode refazer. A qualidade está no método descrito, não no prestígio do nome." }
    },

    mapaA: {
      sala: "cap02_a",
      linhas: [
        "######################",
        "#..GeeGee..GeeGee....#",
        "#....................#",
        "#..k.....mm....mm....#",
        "#....................#",
        "#..GeeGee..GeeGee....#",
        "#....................#",
        "#.........pp.........#",
        "######################"
      ],
      legenda: {
        ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
        G: { tile: "carpete", solido: true, obj: "prateleira" }, e: { tile: "carpete", solido: true },
        k: { tile: "caixote", solido: true }, m: { tile: "mesa", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 10, y: 4 },
      local: "📚 Biblioteca do Instituto Botânico · Tübingen · 1897",
      luz: { cor: "#f1e3c6", alpha: 0.12 },
      pontos: [
        { x: 3, y: 3, id: "catalogo", rotulo: "Catálogo por assunto" },
        { x: 9, y: 3, id: "string", rotulo: "Mesa: a ficha de termos" },
        { x: 15, y: 3, id: "qualidade", rotulo: "Mesa: duas fontes lado a lado" },
        { x: 11, y: 5, id: "verhandlungen", rotulo: "Estante do fundo: anais de Brünn, 1866" },
        { x: 10, y: 7, id: "porta_dir", rotulo: "Gabinete do diretor" }
      ],
      npcs: [
        { x: 2, y: 2, id: "helga", nome: "Helga", avatar: HELGA, dir: 0 },
        { x: 18, y: 4, id: "klara", nome: "Klara", avatar: KLARA, dir: 1 },
        { x: 5, y: 6, id: "otto", nome: "Otto", avatar: OTTO, dir: 2 }
      ]
    },

    mapaB: {
      sala: "cap02_b",
      linhas: [
        "##############",
        "#..qq...Gee..#",
        "#............#",
        "#..mmm...h...#",
        "#............#",
        "#.....p......#",
        "##############"
      ],
      legenda: {
        ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
        q: { tile: "quadro", solido: true },
        G: { tile: "carpete", solido: true, obj: "prateleira" }, e: { tile: "carpete", solido: true },
        m: { tile: "mesa", solido: true }, h: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 6, y: 4 },
      local: "🌿 Gabinete do diretor · o herbário e o plano de dez anos",
      luz: { cor: "#e9dccb", alpha: 0.10 },
      pontos: [
        { x: 6, y: 5, id: "porta_bib", rotulo: "Voltar à biblioteca" }
      ],
      npcs: [
        { x: 4, y: 2, id: "brenner", nome: "Prof. Ludwig Brenner", avatar: BRENNER, dir: 0 },
        { x: 10, y: 4, id: "johann", nome: "Johann", avatar: JOHANN, dir: 1 }
      ]
    },
    portas: { porta_dir: "B", porta_bib: "A" },

    achados: {
      catalogo: {
        falas: [
          "Um armário de fichas por assunto. A gaveta 'Hibridação, plantas' tem dezenas de fichas, várias de sociedades de província que a biblioteca recebe por troca.",
          { q: "otto", t: "Fichas? Eu prefiro plantar. Em dez anos de cruzamentos a gente descobre tudo o que precisa." }
        ],
        ev: "catalogo",
        prof: "Aula 02: revisar antes de pesquisar. A base de busca da época é o catálogo; a de hoje é a Scopus, a Web of Science, a SciELO. Antes de plantar, abrir a gaveta."
      },
      helga: {
        falas: [
          { q: "helga", t: "Procura sobre híbridos? Comece por Focke, de 1881: ele leu tudo o que existia e cita cada trabalho, até os obscuros." },
          { q: "helga", t: "Na parte sobre ervilhas há uma nota curta sobre um tal Mendel, de Brünn. Ninguém me pediu esse volume em dez anos." },
          "Uma fonte secundária que aponta a primária: é o fio que leva ao artigo esquecido."
        ],
        ev: "focke",
        prof: "Fonte secundária compila; a primária traz o resultado. A Aula 02 pede que você siga a citação até a origem. Focke é o mapa; o artigo de Brünn é o território."
      },
      string: {
        bancada: {
          titulo: "Montar a busca", conceito: "String de busca", aviso: "Base e taxas do exemplo da Aula 02, e não do catálogo de Tübingen.", refs: ["Aula 02"],
          etapas: [
            { tipo: "escolher", instrucao: "Você quer trabalhos sobre cruzamento de ervilhas. Alguns autores escrevem “hibridação”. Qual busca serve?",
              pista: "OU junta nomes da mesma coisa. E obriga duas coisas a aparecerem.",
              opcoes: [
                { t: "cruzamento E hibridação E ervilha", retorno: "Assim só passa quem usou os dois nomes no mesmo texto. Você perde quem usou só um dos nomes." },
                { t: "cruzamento OU hibridação OU ervilha", retorno: "Assim entra qualquer texto sobre ervilha, até receita de sopa." },
                { t: "(cruzamento OU hibridação) E ervilha", certo: true, retorno: "Isso. Os sinônimos ficam juntos, e a ervilha é obrigatória." }
              ] },
            { tipo: "regua", varia: { instrucao: "E para achar mais de 200 artigos? No mínimo, quantos nomes por conceito?", pista: "suba um nome de cada vez e leia o total.", aceita: [5, 5], alvo: 5, linha: [200, "200 artigos"], antes: "Ainda não chega a 200.", depois: "Já passou de 200 antes disso. Ache o menor número que basta.", certo: "Cinco nomes: 283 artigos. Três nomes achavam pouco mais de 100." }, instrucao: "No exemplo da aula, a base tem 40 mil artigos e a busca cruza 3 conceitos. No mínimo, quantos nomes por conceito para achar mais de 100 artigos?",
              pista: "suba um nome de cada vez e leia o total.", rotulo: "Nomes por conceito", un: "nomes", min: 1, max: 6, passo: 1, inicio: 1, casas: 0, aceita: [3, 3], alvo: 3,
              leitura: function (n) { return w.Bancada.num(n) + (n > 1 ? " nomes" : " nome") + " por conceito → " + w.Bancada.num(40000 * Math.pow(0.08 * (1 + 0.35 * (n-1)), 3)) + " artigos"; },
              desenhar: function (n) { return w.Bancada.grafico({ x: [1, 6], y: [0, 450], mx: [1, 2, 3, 4, 5, 6], my: [0, 100, 200, 300, 400], ex: "nomes por conceito", ey: "artigos achados",
                f: function (v) { return 40000 * Math.pow(0.08 * (1 + 0.35 * (v-1)), 3); }, v: n, linhas: [{ y: 100, t: "100 artigos" }], alt: "Artigos achados por número de sinônimos", leitura: this.leitura(n) }); },
              retorno: function (n) { return n < 3 ? "Ainda são poucos: a base tem mais, e a busca não vê." : "Já passou de 100 antes disso. Ache o menor número que basta."; },
              certo: function () { return "Neste modelo, um nome acha uns 20 artigos, e três, uns 101. A base não mudou: mudou a busca."; } }
          ],
          registro: function () { return "OU junta os sinônimos, E cruza os conceitos. No exemplo da aula, ir de um para três nomes leva de 20 para 101 artigos."; }
        },
        falas: [
          "Na mesa, uma ficha com os termos que a literatura usa para a mesma coisa: cruzamento, hibridação, bastardo, mestiço; ervilha, Pisum. Quem busca por uma palavra só perde metade dos trabalhos.",
          "Sinônimos juntos com OU, conceitos combinados com E: é assim que a busca cobre o que existe sem afogar em ruído."
        ],
        ev: "string",
        prof: "A string de busca da Aula 02: cada parêntese é um conceito, o OU junta os sinônimos, o E obriga os conceitos a aparecerem juntos. Documente a string, a base e a data."
      },
      verhandlungen: {
        requer: "focke",
        trava: ["Uma prateleira de anais de sociedades de província, dezenas de volumes iguais. Sem uma pista de onde procurar, eu passaria a tarde aqui. Melhor perguntar à bibliotecária."],
        falas: [
          "Na estante do fundo, os anais da sociedade de ciências naturais de Brünn, volume de 1866, com as páginas ainda coladas. 'Experimentos sobre híbridos de plantas': contagens, gerações, proporções de três para um.",
          "Recebido por troca entre sociedades e nunca aberto. A biblioteca cobre a fonte; ninguém a leu."
        ],
        ev: "verhandlungen",
        prof: "Cobertura não é leitura. O simulador da Aula 02 mostra quanto uma busca alcança; alcançar sem abrir é o mesmo que não ter. A resposta estava nesta estante há trinta anos."
      },
      klara: {
        bancada: {
          titulo: "Quanto cabe no tempo que há", conceito: "Critério de seleção de artigos", quando: "depois", aviso: "Tempos do exemplo da Aula 02: 400 artigos, 40 s por resumo, 25 min por leitura.", refs: ["Aula 02"],
          etapas: [
            { tipo: "prever", instrucao: "De 400 artigos, você lê todos os resumos e abre os 40 que passam no critério. Onde vai a maior parte do tempo?",
              opcoes: [ { t: "Nos 400 resumos", volta: "Um resumo leva segundos; um artigo inteiro, 25 minutos." }, { t: "Nos 40 artigos lidos inteiros", certo: true }, { t: "Meio a meio", volta: "São 4,4 horas de resumos contra 16,7 de artigos inteiros." } ], depois: "Guarde o palpite. A régua responde." },
            { tipo: "regua", varia: { instrucao: "E se você só tiver 12 horas? Qual é a maior parcela, na régua, que pode passar?", pista: "os resumos continuam gastando 4,4 horas.", aceita: [4, 4], alvo: 4, linha: [12, "12 horas"], antes: "Cabe, e ainda sobra tempo.", depois: "Não cabe em 12 horas.", certo: "4%: 16 artigos e 11,1 horas. Os resumos gastam o mesmo; quem cede é a leitura inteira." }, instrucao: "Você tem 20 horas. Qual é a maior parcela de artigos que pode passar no critério?",
              pista: "os resumos já gastam 4,4 horas. O resto é leitura inteira.", rotulo: "Artigos que passam", un: "%", min: 2, max: 20, passo: 1, inicio: 16, casas: 0, aceita: [9, 9], alvo: 9,
              leitura: function (p) { return w.Bancada.num(p) + "% passam → " + w.Bancada.num(4 * p) + " artigos e " + w.Bancada.num(400 * 40 / 3600 + 4 * p * 25 / 60, 1) + " horas"; },
              desenhar: function (p) { return w.Bancada.grafico({ x: [2, 20], y: [0, 40], mx: [2, 5, 8, 11, 14, 17, 20], my: [0, 10, 20, 30, 40], ex: "artigos que passam (%)", ey: "horas de trabalho",
                f: function (v) { return 400 * 40 / 3600 + 4 * v * 25 / 60; }, v: p, linhas: [{ y: 20, t: "20 horas" }], alt: "Horas de leitura por parcela de artigos que passam", leitura: this.leitura(p) }); },
              retorno: function (p) { return p > 9 ? "Não cabe em 20 horas. Ou a pergunta fica mais estreita, ou o prazo aumenta." : "Cabe, e ainda sobra tempo. Deixe passar o máximo que cabe."; },
              certo: function () { return "Com 9%, são 36 artigos e 19,4 horas. Se passarem mais, reveja a pergunta ou o prazo antes de começar a triagem."; } }
          ],
          registro: function () { return "O tempo mora nos artigos lidos inteiros. No exemplo, cabem uns 9% dos 400 em 20 horas. O escopo se decide antes da triagem."; }
        },
        falas: [
          { q: "klara", t: "Eu fichei vinte fontes numa tabela: objetivo, método, resultado e o que ficou em aberto. Duas colunas e dá para ver onde ninguém deu número." },
          { q: "klara", t: "O diretor acha que tabela é coisa de escriturário. Ele quer ver plantas no chão." }
        ],
        ev: "matriz",
        prof: "A matriz de síntese da Aula 02: o fichamento de cada fonte, e a lacuna aparece sozinha. É a matriz que transforma leitura em argumento para quem decide."
      },
      qualidade: {
        falas: [
          "Duas fontes lado a lado na mesa. Um folheto de um criador de plantas que promete híbridos milagrosos, sem descrever método nenhum. E o artigo de Brünn: contagens, gerações, proporções que qualquer um pode refazer.",
          "A qualidade está no método descrito, não no prestígio do nome nem na capa."
        ],
        ev: "qualidade",
        prof: "Avaliar a fonte, Aula 02: problema claro, método replicável, amostra que sustenta a conclusão, limitações admitidas. O folheto falha em tudo; o monge passa em tudo."
      },
      otto: {
        falas: [
          { q: "otto", t: "O diretor já aprovou o terreno. Dez anos de cruzamentos de ervilha e milho, e no fim a gente escreve o que descobriu." },
          { q: "otto", t: "Ler o que os outros fizeram? Se fosse importante, estaria nos livros de Berlim." }
        ]
      },
      johann: {
        falas: [
          { q: "johann", t: "O terreno está arado desde a primavera. Sementes de ervilha de quatro variedades, prontas para o cruzamento." },
          { q: "johann", t: "O antigo jardineiro dizia que um monge da Morávia já fez isso tudo. Ninguém dá ouvidos a jardineiro." }
        ]
      }
    },

    decisor: { elenco: "brenner", npc: "brenner", cargo: "diretor do Instituto Botânico", credibilidade: 3 },
    gate: {
      incompleto: "Você tem {n} de {total} evidências e quer que eu adie um programa de dez anos? Volte com o caso inteiro.",
      pedeLaudo: "Organize antes de argumentar: qual é a lacuna, como você buscou, o que a síntese mostra.",
      posLaudo: "Está organizado. Agora me convença, porque o conselho da universidade já aprovou o terreno."
    },

    laudo: {
      retornos: {
        lacuna: { 1: "Você ainda não sabe se ninguém sabe. É o que a busca vai dizer.", 2: "Isso é uma qualidade da planta, e não uma lacuna." },
        busca: { 1: "Colega ajuda, mas ninguém carrega trinta anos de literatura. Abra o catálogo.", 2: "O artigo que importa é de 1866. Só o último ano não o alcança." },
        sintese: { 1: "Pilha não compara. Falta pôr as fontes lado a lado.", 2: "Memória esquece justamente o que contraria. O caderno tem coisa melhor." }
      },
      sub: "A tríade da Aula 02: a lacuna, a busca, a síntese.",
      niveis: [
        { chave: "lacuna", titulo: "A LACUNA", sub: "o que a literatura não responde",
          opcoes: ["Não sabemos o que já foi publicado sobre herança em híbridos",
                   "Ninguém sabe como os caracteres se herdam",
                   "Ervilhas são fáceis de cultivar"],
          correta: 0 },
        { chave: "busca", titulo: "A BUSCA", sub: "onde e como procurar",
          opcoes: ["Catálogos, bibliografias e a cadeia de citações, com termos combinados e sinônimos",
                   "Perguntar a colegas de confiança em Berlim",
                   "Ler só as revistas do último ano"],
          correta: 0 },
        { chave: "sintese", titulo: "A SÍNTESE", sub: "como a leitura vira argumento",
          opcoes: ["Uma matriz com objetivo, método, resultado e lacuna de cada fonte",
                   "Uma pilha de separatas na ordem em que chegaram",
                   "Um resumo de memória do que se leu"],
          correta: 0 }
      ],
      erro: "O caso não fecha. A lacuna é o que a literatura não responde; a busca combina termos e segue citações; a síntese fica numa matriz."
    },

    objecoes: [
      { texto: "Dez anos de experimento são mais seguros que dez dias de biblioteca. Plantas não mentem; livros mentem.",
        errado: "A objeção é sobre o custo de não buscar. Qual evidência mostra o que a busca alcança antes de plantar?",
        respostas: [
          { ev: "catalogo", ganho: 20, reacao: "A gaveta de fichas cobre trinta anos de híbridos em uma tarde. Caro é o terreno de dez anos para redescobrir o que já está impresso." },
          { ev: "string", ganho: 20, reacao: "Com os sinônimos juntos e os conceitos combinados, a busca acha o que uma palavra só perde. Plantar sem isso é plantar no escuro." }
        ] },
      { texto: "Um monge de província num anal de sociedade obscura não é literatura. Literatura é Berlim, é Viena.",
        errado: "Prestígio não é critério. Qual evidência mostra que a qualidade está no método e que a fonte obscura foi citada por quem leu tudo?",
        respostas: [
          { ev: "verhandlungen", ganho: 20, reacao: "Dezenas de páginas de contagens e proporções que qualquer um refaz. É mais método do que a maioria do que sai em Berlim." },
          { ev: "qualidade", ganho: 15, reacao: "O critério é o método descrito, não a capa. O folheto de prestígio falha; os anais de província passam." },
          { ev: "focke", ganho: 15, reacao: "Focke leu tudo e citou o monge. A fonte secundária levou à primária, que é o que uma busca séria faz." }
        ] },
      { texto: "Se fosse importante, eu já saberia. Trinta anos de carreira e nunca ouvi falar.",
        errado: "A objeção é sobre confiar na própria memória. Qual evidência transforma vinte leituras num argumento que ninguém carrega de cabeça?",
        respostas: [
          { ev: "matriz", ganho: 20, reacao: "A matriz mostra, coluna a coluna, o que se sabe e onde ninguém deu número. A memória de trinta anos não faz isso; a tabela faz." }
        ] }
    ],

    vitoria: {
      alternativa: "Brenner adia o plantio por um semestre e manda montar a matriz com tudo o que o catálogo e a bibliografia de Focke alcançam. Na terceira semana, Klara abre o volume de 1866: as proporções de três para um estão lá, com método. O programa de dez anos vira um programa de dois, desenhado para <b>testar</b> o que o monge propôs, e não para redescobri-lo.",
      real: "Gregor Mendel apresentou os experimentos com ervilhas à sociedade de ciências naturais de Brünn em fevereiro e março de 1865 e publicou o artigo nos anais de 1866. Escreveu a Nägeli, um dos botânicos mais influentes da época, que não deu valor ao trabalho. A compilação de Focke, de 1881, citou o artigo de passagem. Só na primavera de 1900 Hugo de Vries, Carl Correns, em Tübingen, e Erich von Tschermak publicaram a redescoberta, reconhecendo a prioridade de Mendel, cada um depois de já ter feito os próprios cruzamentos. <b>Trinta e quatro anos entre a publicação e a leitura</b>, com o volume disponível em bibliotecas de toda a Europa.",
      refs: [5, 4, 12],
      fonte: "Mendel, G. Versuche über Pflanzen-Hybriden. Verhandlungen des naturforschenden Vereines in Brünn, v. 4 (1866); Olby, R. Origins of Mendelism (2. ed., 1985)."
    },
    derrota: {
      real: "O terreno foi plantado, e o instituto passou os anos seguintes redescobrindo, com menos rigor, o que estava impresso desde 1866. Na história real, a redescoberta de Mendel só veio em 1900, com de Vries, Correns e Tschermak, e cada um deles chegou ao artigo depois de já ter feito os próprios cruzamentos.",
      refs: [5],
      fonte: "Olby, R. Origins of Mendelism (2. ed., 1985).",
      dica: "Ele confia na memória e no prestígio. Comece mostrando o que a busca alcança em uma tarde, depois prove a qualidade da fonte obscura pelo método, e feche com a matriz."
    }
  });
})(window);
