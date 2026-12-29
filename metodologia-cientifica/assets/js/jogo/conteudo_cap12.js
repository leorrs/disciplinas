/* ============================================================
   Chrono Método — conteudo_cap12.js
   Capítulo 12 (Aula 12): LEAP, campus Glória, hoje. Sem viagem: o
   caso fecha o arco, no presente. Ensaio geral do pitch do SUP-3D
   diante da banca, e a Cena da Decisão vira arguição: as cinco
   objeções espelham os cinco critérios da rubrica.
   Números do projeto-exemplo: SUP-3D.md (fonte única).
   NPCs fictícios; a nota factual do epílogo fica no cartão e no
   epílogo (refs da Aula 12).
   ============================================================ */
(function (w) {
  "use strict";

  var DUARTE = { sprite: "mc_duarte", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 5 }, mobilidade: "pe", roupa: "terno", oculos: true };
  var ELIS = { sprite: "mc_elis", corpo: "B", pele: 4, cabelo: { estilo: 3, cor: 0 }, mobilidade: "cadeira", roupa: "vestido" };

  w.Capitulo.montar({
    id: "cap12", aula: 12,
    titulo: "Capítulo 12: a banca",
    epoca: "LEAP · campus Glória · hoje · ensaio geral do pitch",
    conceitoChave: "IMRaD enxuto: problema, método, resultado esperado, impacto",
    kit: "O pitch fechado e o próximo passo",
    cartao: {
      titulo: "A BANCA",
      sub: "LEAP · campus Glória · hoje · oito minutos e cinco critérios",
      texto: "É o último capítulo, e a máquina fica desligada. O caso é o seu: o projeto do jateamento em suportes " +
             "aeronáuticos impressos, montado peça a peça ao longo de doze aulas. A sala tem as peças espalhadas, o " +
             "cronômetro está na mesa e a presidente da banca vai fazer cinco perguntas, uma por critério da rubrica. " +
             "Nenhuma delas é maldade: é o estresse que separa um rascunho promissor de um projeto que se sustenta.",
      botao: "Entrar na sala ▶",
      citacao: { texto: "O resiliente resiste aos choques e continua o mesmo; o antifrágil fica melhor.",
                 autor: "Nassim Nicholas Taleb, Antifrágil (2012)" }
    },
    elenco: {
      duarte: { nome: "Profa. Helena Duarte", tag: "presidente da banca", av: DUARTE },
      elis: { nome: "Elis", tag: "cronometrista da banca", av: ELIS }
    },
    chegada: [
      "Você está na sala do LEAP. Sem viagem desta vez, e sem época para convencer: o caso é o seu projeto, e a banca começa em minutos.",
      "Seis peças espalhadas pela sala, uma por evidência. Aula 12 na veia: a anatomia do artigo, o esqueleto IMRaD, a vitrine do título e do resumo, como responder aos revisores e o que vem depois do curso. Quem decide é a presidente da banca, e ela vai perguntar cinco vezes."
    ],

    ev: {
      problema: { nome: "Problema e lacuna: quanto o jateamento recupera", conceito: "Anatomia: cada parte responde a uma pergunta do leitor",
        sec: "sec-anatomia", secTitulo: "Anatomia de um artigo científico",
        texto: "No quadro: a rugosidade da superfície como-impressa reduz a vida em fadiga do AlSi10Mg, e a literatura não quantifica quanto o jateamento recupera. Sete fontes fecharam a revisão, e nenhuma responde a isso." },
      hipotese: { nome: "Hipótese: pelo menos cinquenta por cento mais ciclos", conceito: "A introdução afunila do contexto até o objetivo",
        sec: "sec-secoes", secTitulo: "A função de cada seção",
        texto: "Numa ficha presa à estante: corpos jateados suportam pelo menos cinquenta por cento mais ciclos que corpos como-impressos sob a mesma tensão alternada. Direção e magnitude, e um único conjunto de ensaios pode derrubá-la." },
      metodo: { nome: "Método: três grupos de oito corpos, ASTM E466, 150 MPa", conceito: "IMRaD: os métodos precisam permitir reproduzir",
        sec: "sec-imrad", secTitulo: "O esqueleto IMRaD",
        texto: "Na bancada, os corpos de prova em três caixas: como-impresso, jateado e usinado de referência, oito em cada. Mesmo lote de pó, mesma orientação, norma ASTM E466, tensão alternada de 150 MPa e ordem dos ensaios aleatorizada." },
      analise: { nome: "Plano de análise escrito antes do primeiro ensaio", conceito: "Responder aos revisores com evidência, não com orgulho",
        sec: "sec-revisores", secTitulo: "Como responder aos revisores",
        texto: "No computador, um arquivo datado antes do primeiro ensaio: vida em ciclos por grupo em escala logarítmica, médias com intervalo de confiança de noventa e cinco por cento e comparação entre grupos por análise de variância. Intervalos que se sobrepuserem serão publicados assim mesmo." },
      etica: { nome: "Ética, dados e IA, tudo por escrito", conceito: "Preprint e acesso aberto: disponível e verificável",
        sec: "sec-preprint", secTitulo: "Preprints e acesso aberto",
        texto: "No armário de dados: sem seres humanos, logo sem comitê de ética, mas com critérios de exclusão escritos antes do primeiro ensaio, os vinte e quatro corpos todos no relatório, backup em três cópias e depósito no Zenodo com identificador quando o artigo sair. A declaração de uso de IA fecha o conjunto." },
      mensagens: { nome: "Título, resumo e três mensagens-chave em oito minutos", conceito: "Título, resumo e palavras-chave: a vitrine",
        sec: "sec-abstract", secTitulo: "Título, resumo e palavras-chave: a vitrine",
        texto: "Na mesa do ensaio, o cronômetro e três linhas impressas: em fadiga, a peça impressa sofre pela superfície; o jateamento pode recuperar boa parte da vida; medir esse ganho, com a margem de dúvida, é o que permite decidir se vale jatear. Oito minutos, com um de folga." }
    },

    mapaA: {
      sala: "cap12_a",
      linhas: [
        "####################",
        "#..qq.........cc...#",
        "#..................#",
        "#...mm.......ww....#",
        "#..................#",
        "#..Gee.......bb..f.#",
        "#..................#",
        "#.......k.k....ZZ..#",
        "####################"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        q: { tile: "quadro", solido: true }, c: { tile: "console", solido: true },
        m: { tile: "mesa", solido: true }, w: { tile: "mesa", solido: true },
        G: { tile: "chao_lab", solido: true, obj: "prateleira" }, e: { tile: "chao_lab", solido: true },
b: { tile: "caixote", solido: true }, Z: { tile: "maquina", solido: true },
        f: { tile: "chao_lab", solido: true, obj: "flip" },
        k: { tile: "chao_lab", solido: true, obj: "cadeira" }
      },
      spawn: { x: 9, y: 4 },
      local: "🎓 Sala do LEAP · ensaio geral do pitch",
      luz: { cor: "#e6ecff", alpha: 0.08 },
      pontos: [
        { x: 3, y: 1, id: "problema", rotulo: "Quadro: problema e lacuna" },
        { x: 14, y: 1, id: "analise", rotulo: "Computador: plano de análise" },
        { x: 4, y: 3, id: "metodo", rotulo: "Bancada: os corpos de prova" },
        { x: 13, y: 3, id: "mensagens", rotulo: "Mesa do ensaio: as três mensagens" },
        { x: 3, y: 5, id: "hipotese", rotulo: "Estante: a ficha da hipótese" },
        { x: 13, y: 5, id: "etica", rotulo: "Armário de dados: ética e gestão" }
      ],
      npcs: [
        { x: 9, y: 6, id: "duarte", nome: "Profa. Helena Duarte", avatar: DUARTE, dir: 0 },
        { x: 17, y: 3, id: "elis", nome: "Elis", avatar: ELIS, dir: 3 }
      ]
    },

    achados: {
      problema: {
        falas: [
          "No quadro, escrito por você mesmo em doze aulas: a rugosidade da superfície como-impressa reduz a vida em fadiga do AlSi10Mg, e a literatura não quantifica quanto o jateamento recupera.",
          "Sete fontes fecharam a revisão. Duas revisões sobre fadiga em manufatura aditiva, três estudos experimentais com a liga, uma norma de ensaio e um artigo sobre tratamento superficial. Nenhuma responde a isso."
        ],
        ev: "problema",
        prof: "Anatomia do artigo, Aula 12: cada elemento responde a uma pergunta que o leitor faria. A lacuna delimitada é o que faz o título valer a pena e a introdução ter para onde afunilar."
      },
      hipotese: {
        falas: [
          "Presa à estante, a ficha da hipótese: corpos jateados suportam pelo menos cinquenta por cento mais ciclos que corpos como-impressos sob a mesma tensão alternada.",
          "Direção e magnitude, num número que pode dar errado. Um único conjunto de ensaios derruba a afirmação, e é justamente por isso que ela vale."
        ],
        ev: "hipotese",
        prof: "Aula 12: a introdução é um funil, do contexto amplo até a lacuna e o objetivo. Uma hipótese que arrisca um número é o que separa o projeto da intenção."
      },
      metodo: {
        bancada: {
          titulo: "O que oito corpos enxergam", conceito: "Tamanho da amostra e poder do teste", quando: "depois", aviso: "Conta da Aula 05: dispersão conhecida de 27% entre corpos, confiança de 95%, curva normal.", refs: ["Aula 05", "Aula 12"],
          etapas: [
            { tipo: "prever", instrucao: "São 8 corpos por grupo. Se o jateamento render só 25% a mais, o ensaio vai mostrar?",
              opcoes: [ { t: "Quase sempre", volta: "A dispersão entre os corpos esconde um ganho desse tamanho." }, { t: "Em mais da metade das vezes", volta: "Chega perto: são uns 46%." }, { t: "Em menos da metade das vezes", certo: true } ], depois: "Guarde o palpite e leia na régua o ponto de 25%." },
            { tipo: "regua", varia: { instrucao: "Qual é o menor ganho que aparece em pelo menos metade das vezes?", pista: "procure a linha de 50%.", aceita: [27, 27], alvo: 27, linha: [50, "50%"], antes: "Aparece em menos da metade das vezes.", depois: "Aparece, mas há ganho menor que também chega à metade.", certo: "27%. Se o ganho real for esse, o ensaio o mostra em 52% das vezes: quase cara ou coroa." }, instrucao: "Qual é o menor ganho inteiro que 8 corpos por grupo mostram com pelo menos 80% de chance?",
              pista: "suba o ganho até a curva cruzar a linha de 80%.", rotulo: "Ganho verdadeiro", un: "%", min: 10, max: 60, passo: 1, inicio: 25, casas: 0, aceita: [38, 38], alvo: 38,
              leitura: function (g) { return "ganho de " + w.Bancada.num(g) + "% → " + w.Bancada.num(100 * w.Bancada.fi(g / 13.5-1.96)) + "% de chance de aparecer"; },
              desenhar: function (g) { return w.Bancada.grafico({ x: [10, 60], y: [0, 100], mx: [10, 20, 30, 40, 50, 60], my: [0, 20, 40, 60, 80, 100], ex: "ganho verdadeiro (%)", ey: "chance de aparecer (%)",
                f: function (v) { return 100 * w.Bancada.fi(v / 13.5-1.96); }, v: g, linhas: [{ y: 80, t: "80%" }], alt: "Chance de o ensaio mostrar o ganho", leitura: this.leitura(g) }); },
              retorno: function (g) { return g < 38 ? "Com esse ganho, o ensaio deixa passar mais de uma vez em cinco." : "Aparece, mas há ganho menor que também aparece."; },
              certo: function () { return "38%. O projeto promete 50%, e aí a chance é de 96%. Se o ganho for de 25%, o ensaio provavelmente não o verá."; } }
          ],
          registro: function () { return "Oito corpos por grupo bastam para ver um ganho de 50%, com 96% de chance. Abaixo de 38%, a chance cai de 80%."; }
        },
        falas: [
          "Na bancada, três caixas de corpos de prova: como-impresso, jateado e usinado de referência, oito em cada, vinte e quatro ao todo.",
          "Mesmo lote de pó, mesma orientação de impressão, norma ASTM E466, tensão alternada de 150 MPa e ordem dos ensaios aleatorizada. Vinte semanas, seis etapas, com o gargalo na máquina de ensaios."
        ],
        ev: "metodo",
        prof: "IMRaD, Aula 12: os métodos precisam ser detalhados o bastante para outra pessoa repetir o estudo. Se a banca não consegue imaginar o ensaio, o revisor também não vai conseguir."
      },
      analise: {
        bancada: {
          titulo: "Um corpo muda a conclusão", conceito: "Exclusão de dados", aviso: "Números do projeto-exemplo, das Aulas 06 e 07.", refs: ["Aula 07", "Aula 12"],
          etapas: [
            { tipo: "escolher", desenho: function () { return w.Bancada.barras({ alt: "Ganho com e sem o corpo que rompeu na garra", max: 70, un: "%", itens: [{ t: "com o CP-11", v: 41 }, { t: "sem o CP-11", v: 56 }], linha: { v: 50, t: "meta 50%" } }); },
              instrucao: "A regra escrita antes do ensaio exclui corpo que rompe na garra. O CP-11 rompeu ali. Com ele, o ganho é de 41%; sem ele, 56%. A meta era 50%. O que vai no relatório?",
              pista: "o leitor precisa poder refazer a sua escolha.",
              opcoes: [
                { t: "Os 56%: o ensaio foi inválido", retorno: "A exclusão pode ser correta. Escondê-la, não: o leitor não sabe que havia outra conta." },
                { t: "As duas contas e a regra escrita antes", certo: true, retorno: "Isso. A regra decide, e o leitor vê o quanto ela pesou." },
                { t: "Os 41%: todo corpo ensaiado tem de entrar", retorno: "Falha na garra é motivo legítimo, se a regra existia antes do ensaio." }
              ] },
            { tipo: "escolher", instrucao: "E se a regra de exclusão tivesse sido escrita depois de ver os números?",
              pista: "quem escreve a regra já sabendo o resultado escolhe o quê?",
              opcoes: [
                { t: "Daria no mesmo: a regra é boa", retorno: "Pode ser boa. Mas ninguém consegue saber se o 56% pesou na escolha." },
                { t: "Bastaria pedir a opinião de um colega", retorno: "O colega também veria o número pronto." },
                { t: "O leitor não saberia separar critério de conveniência", certo: true, retorno: "Isso. Por isso o plano de análise tem data anterior ao primeiro ensaio." }
              ] }
          ],
          registro: function () { return "Com o CP-11, 41%; sem ele, 56%. O relatório leva as duas contas e a regra, escrita antes do primeiro ensaio."; }
        },
        falas: [
          "No computador, um arquivo com data anterior ao primeiro ensaio: vida em ciclos por grupo em escala logarítmica, médias com intervalo de confiança de noventa e cinco por cento e comparação entre grupos por análise de variância.",
          "Uma linha ao final, também escrita antes: intervalos que se sobrepuserem serão publicados assim mesmo."
        ],
        ev: "analise",
        prof: "Aula 12: decidir a análise antes tira do pesquisador a tentação de escolher o teste que dá o resultado bonito. E é o que permite responder ao revisor com evidência, ponto a ponto, sem orgulho ferido."
      },
      etica: {
        falas: [
          "No armário de dados, o conjunto completo: sem seres humanos, logo sem comitê de ética, mas com critérios de exclusão escritos antes do primeiro ensaio e os vinte e quatro corpos no relatório, inclusive os ensaios inválidos, com o motivo registrado.",
          "Backup em três cópias, dois suportes, um fora do prédio, depósito no Zenodo com identificador quando o artigo sair, e a declaração de uso de IA já redigida."
        ],
        ev: "etica",
        prof: "Aula 12: preprint e acesso aberto tornam o trabalho disponível e verificável no mesmo dia. Só faz sentido para quem já cuidou dos dados e da integridade antes, e é isso que este armário mostra."
      },
      mensagens: {
        falas: [
          "Na mesa do ensaio, o cronômetro e três linhas impressas. Primeira: em fadiga, a peça impressa sofre pela superfície. Segunda: o jateamento pode recuperar boa parte da vida.",
          "Terceira: medir esse ganho, com a margem de dúvida, é o que permite decidir se vale jatear. Oito minutos de pitch, com um de folga para as perguntas começarem bem."
        ],
        ev: "mensagens",
        prof: "Título, resumo e palavras-chave, Aula 12: a vitrine. Três mensagens que a banca repete sem consultar o slide valem mais que vinte que ninguém lembra."
      },
      elis: {
        falas: [
          { q: "elis", t: "Eu marco o tempo. Oito minutos, e eu levanto a mão aos sete. Já vi projeto excelente morrer no minuto onze, porque a banca parou de ouvir." },
          { q: "elis", t: "Ah, e a professora Duarte pergunta cinco vezes. Sempre cinco: uma por critério da rubrica. Não adianta responder a mesma coisa duas vezes." }
        ],
        prof: "Aula 12: a rubrica tem cinco critérios de vinte por cento cada. Encare as perguntas da banca como a revisão por pares do seu pitch: crítica pública que, bem respondida, fortalece o trabalho."
      }
    },

    decisor: { elenco: "duarte", npc: "duarte", cargo: "presidente da banca do pitch", credibilidade: 3 },
    gate: {
      incompleto: "Você tem {n} de {total} peças e quer apresentar? Volte quando o projeto inteiro estiver na mesa.",
      pedeLaudo: "Antes da arguição, organize o pitch: qual é o problema, qual é o método e qual é o resultado esperado.",
      posLaudo: "Está organizado. Agora são cinco perguntas, uma por critério, e você tem oito minutos."
    },

    laudo: {
      retornos: {
        problema: { 1: "Tema amplo não cabe em vinte semanas. Diga o que a literatura não responde.", 2: "A motivação é sua. A banca quer a lacuna." },
        metodo: { 1: "Sem detalhe, ninguém reproduz nem confia no prazo.", 2: "O cronograma mostra que você sabe o que depende da máquina." },
        resultado: { 1: "Contribuir quanto? A hipótese tem número: use-o.", 2: "O resultado esperado se escreve antes. É ele que pode ser derrubado." }
      },
      sub: "A tríade da Aula 12: problema, método, resultado esperado.",
      niveis: [
        { chave: "problema", titulo: "O PROBLEMA", sub: "a lacuna que existe de verdade",
          opcoes: ["Lacuna delimitada e ancorada nas sete fontes da revisão",
                   "Um tema amplo e importante",
                   "A motivação pessoal de quem propõe"],
          correta: 0 },
        { chave: "metodo", titulo: "O MÉTODO", sub: "responde e cabe no prazo",
          opcoes: ["Responde à pergunta, cabe em vinte semanas e tem a análise prevista",
                   "Descrito em linhas gerais, para não prender o projeto",
                   "Sem cronograma: depende da máquina"],
          correta: 0 },
        { chave: "resultado", titulo: "O RESULTADO ESPERADO", sub: "com número e com próximo passo",
          opcoes: ["Resultado esperado com número, impacto declarado e próximo passo, com preprint e congresso",
                   "Uma promessa de contribuir com a área",
                   "O resultado sai quando os ensaios saírem"],
          correta: 0 }
      ],
      erro: "O pitch não fecha. Problema delimitado, método que responde e cabe no prazo, resultado esperado com número e próximo passo."
    },

    objecoes: [
      { texto: "Essa lacuna é real, ou é uma frase bonita para justificar o que você já queria fazer?",
        errado: "A pergunta é sobre a lacuna, não sobre o resto do projeto. Qual peça mostra que ela foi delimitada contra o que já existe?",
        respostas: [
          { ev: "problema", ganho: 20, reacao: "Sete fontes, e nenhuma quantifica o que o jateamento recupera. A lacuna não é retórica: é o que sobra depois de ler o que já foi publicado." }
        ] },
      { texto: "Onde está o número que a sua hipótese arrisca? Uma afirmação que não pode falhar não é hipótese.",
        errado: "A pergunta é sobre a hipótese e o risco que ela corre. Qual peça traz a direção e a magnitude?",
        respostas: [
          { ev: "hipotese", ganho: 20, reacao: "Pelo menos cinquenta por cento mais ciclos, sob a mesma tensão. Direção, magnitude e um conjunto de ensaios que pode derrubar tudo. É uma hipótese." }
        ] },
      { texto: "O método responde à pergunta e cabe em um semestre? E a análise, foi decidida antes ou vai ser escolhida depois de ver os dados?",
        errado: "A pergunta tem duas partes, o desenho e a análise. Qual peça responde a cada uma?",
        respostas: [
          { ev: "metodo", ganho: 15, reacao: "Três grupos de oito corpos, ASTM E466, 150 MPa, ordem aleatorizada, vinte semanas com o gargalo identificado. Responde e cabe." },
          { ev: "analise", ganho: 15, reacao: "E o plano de análise está datado antes do primeiro ensaio, com intervalos de confiança e a decisão de publicar mesmo se os intervalos se sobrepuserem. Ninguém escolhe o teste depois de ver o resultado." }
        ] },
      { texto: "Ética, dados e inteligência artificial: alguém pensou nisso, ou o projeto é só o ensaio de fadiga?",
        errado: "A pergunta é sobre integridade, dados e uso declarado. Qual peça reúne isso por escrito?",
        respostas: [
          { ev: "etica", ganho: 20, reacao: "Critérios de exclusão escritos antes, os vinte e quatro corpos no relatório, backup em três cópias, depósito com identificador e declaração de uso de IA. Está tudo escrito, e escrito antes." }
        ] },
      { texto: "Você tem oito minutos diante de uma banca. Quais são as três coisas que eu levo para casa?",
        errado: "A pergunta é sobre a vitrine, não sobre o conteúdo inteiro. Qual peça cabe em oito minutos?",
        respostas: [
          { ev: "mensagens", ganho: 20, reacao: "A peça sofre pela superfície; o jateamento pode recuperar boa parte da vida; medir esse ganho, com a margem de dúvida, é o que permite decidir se vale jatear. Três frases, e a banca sai repetindo as três." }
        ] }
    ],

    vitoria: {
      alternativa: "A banca aprova o ensaio geral. Duarte anota que o problema está delimitado, a hipótese arrisca um número, o método responde e cabe no prazo, a integridade e os dados estão escritos antes, e as três mensagens cabem em oito minutos. <b>O pitch de verdade continua sendo presencial</b>, com a rubrica do briefing e a banca de carne e osso. O que mudou aqui foi você: agora sabe o que a crítica pergunta, e por quê.",
      real: "Recusa não é veredito. Em junho de 1937 a Nature devolveu a carta de Hans Krebs sobre o ciclo do ácido cítrico dizendo que já tinha cartas suficientes para encher as colunas de correspondência por sete ou oito semanas, e sugeriu que ele publicasse em outro periódico; Krebs escreveu um manuscrito mais longo, mandou para a revista Enzymologia duas semanas depois e o trabalho saiu em dois meses. O Nobel de Fisiologia ou Medicina veio em 1953. Em 1983, o resumo de Warren e Marshall sobre a bactéria do estômago ficou entre os dez por cento piores avaliados do ano na sociedade australiana de gastroenterologia; o Nobel veio em 2005. <b>O antifrágil fica melhor sob estresse: cada parecer duro é matéria-prima, não sentença.</b>",
      refs: [1, 2, 5],
      fonte: "Nature, resposta editorial de junho de 1937; Krebs, H. A.; Johnson, W. A. The role of citric acid in intermediate metabolism in animal tissues. Enzymologia (1937); Prêmio Nobel de Fisiologia ou Medicina de 1953 e de 2005."
    },
    derrota: {
      real: "A banca não se convenceu, e é assim que uma arguição termina quando as peças não estão na mesa. A boa notícia é a mesma da Aula 12: a rejeição é do trabalho, não de quem o fez. Refaça as peças fracas no Construtor do pitch e volte, porque cada rodada de crítica bem respondida deixa o projeto mais forte.",
      refs: [1],
      fonte: "Rubrica dos cinco critérios do pitch, no briefing do trabalho final.",
      dica: "São cinco perguntas, uma por critério da rubrica, e cada uma quer a peça correspondente. Lacuna, hipótese com número (ou pergunta qualitativa), método mais análise, integridade e dados, e as três mensagens que cabem em oito minutos."
    }
  });
})(window);
