/* ============================================================
   Chrono Método — conteudo_cap10.js
   Capítulo 10 (Aula 10): Jet Propulsion Laboratory, Pasadena,
   julho de 1999, a unidade que ninguém escreveu. Missão: convencer
   a líder de navegação a exigir unidade em toda grandeza, um
   título que diga o problema e a frase reescrita que autoriza a
   manobra extra.
   NPCs fictícios; a Mars Climate Orbiter e a história real ficam
   no cartão e no epílogo (refs da Aula 10).
   ============================================================ */
(function (w) {
  "use strict";

  var OKAFOR = { sprite: "mc_okafor", corpo: "B", pele: 5, cabelo: { estilo: 3, cor: 0 }, mobilidade: "pe", roupa: "terno" };
  var SAM = { sprite: "mc_sam", corpo: "A", pele: 1, cabelo: { estilo: 2, cor: 2 }, mobilidade: "pe", roupa: "jaleco" };
  var PRIYA = { sprite: "mc_priya", corpo: "B", pele: 4, cabelo: { estilo: 5, cor: 0 }, mobilidade: "pe", roupa: "campo" };
  var DAVE = { sprite: "pb_brenzinger", corpo: "A", pele: 0, cabelo: { estilo: 1, cor: 6 }, mobilidade: "pe", roupa: "terno", oculos: true };

  w.Capitulo.montar({
    id: "cap10", aula: 10,
    titulo: "Capítulo 10: a unidade que ninguém escreveu",
    epoca: "Jet Propulsion Laboratory · Pasadena · julho de 1999",
    conceitoChave: "precisão e clareza: toda grandeza com unidade, toda frase sem ambiguidade",
    viagem: { ano: 1999, lugar: "PASADENA", detalhe: "julho · dois meses antes da chegada a Marte" },
    kit: "Título, resumo e 3 mensagens-chave",
    cartao: {
      titulo: "A UNIDADE QUE NINGUÉM ESCREVEU",
      sub: "Pasadena · julho de 1999 · dois meses antes da chegada a Marte",
      texto: "Uma sonda a caminho de Marte, um arquivo de impulsos que chega do fornecedor sem unidade no cabeçalho, um " +
             "documento de interface que fala em 'valor da força total integrada', e uma trajetória que fica um pouco " +
             "mais baixa que a prevista depois de cada manobra. Os navegadores comentam no corredor e escrevem 'dentro " +
             "da margem' no relatório. A líder de navegação decide se pede a manobra extra.",
      botao: "Entrar em 1999 ▶",
      citacao: { texto: "Clareza é olhar não apenas os efeitos imediatos, mas os de longo prazo de qualquer ato",
                 autor: "adaptação livre de Henry Hazlitt, Economics in One Lesson (1946)" }
    },
    elenco: {
      okafor: { nome: "Dra. Okafor", tag: "líder da equipe de navegação", av: OKAFOR },
      sam: { nome: "Sam", tag: "engenheiro do fornecedor", av: SAM },
      priya: { nome: "Priya", tag: "analista de navegação", av: PRIYA },
      dave: { nome: "Dave", tag: "gerente de sistemas", av: DAVE }
    },
    chegada: [
      "Você está na sala de navegação do JPL. Uma sonda a dois meses de Marte, um arquivo sem unidade, um documento de interface cheio de jargão e um desvio que todo mundo vê e ninguém escreve.",
      "Seis evidências entre a sala de navegação e a sala de reunião. Aula 10 na veia: clareza, precisão, o parágrafo com frase-tópico, o hedging honesto, o título que diz o problema e a frase reescrita. Quem decide é a líder de navegação, e ela confia que todos sabem a unidade."
    ],

    ev: {
      arquivo: { nome: "O arquivo de impulsos: números sem unidade", conceito: "Clareza: não deixar o leitor assumir",
        sec: "sec-clareza", secTitulo: "Clareza como respeito ao tempo do leitor",
        texto: "Uma tabela de impulsos das manobras: coluna de números com seis casas decimais e nenhuma unidade no cabeçalho. Quem lê assume a unidade que espera. Clareza é não deixar o leitor assumir." },
      interface: { nome: "O documento de interface que não diz newton nem libra", conceito: "Vícios: nominalização e jargão que escondem a palavra que importa",
        sec: "sec-vicios", secTitulo: "Vícios comuns (e como corrigi-los)",
        texto: "O documento de interface exige 'unidades do sistema internacional' numa frase genérica e descreve o campo do impulso como 'valor da força total integrada', sem dizer newton-segundo. Nominalização e jargão escondendo a única palavra que importava." },
      discrepancia: { nome: "A trajetória que desvia um pouco a cada manobra", conceito: "Hedging honesto: calibrar a afirmação à evidência",
        sec: "sec-hedging", secTitulo: "Hedging honesto: calibrar a afirmação à evidência",
        texto: "Depois de cada manobra, a posição medida difere da prevista por um pouco, sempre na mesma direção. Os analistas dizem 'parece haver uma discrepância' no corredor e 'dentro da margem' no relatório. A afirmação foi calibrada ao conforto, não à evidência." },
      paragrafo: { nome: "O relatório interno que ninguém entendeu", conceito: "Parágrafo: frase-tópico, evidência, fechamento",
        sec: "sec-paragrafo", secTitulo: "A anatomia de um bom parágrafo",
        texto: "O parágrafo sobre a discrepância começa pelo histórico das manobras, passa por três hipóteses e termina sem frase-tópico nem conclusão. A ideia principal, 'a trajetória está sistematicamente mais baixa', não está em lugar nenhum do parágrafo." },
      titulo: { nome: "O título que esconde o problema", conceito: "Título: a peça mais lida e menos cuidada",
        sec: "sec-titulo", secTitulo: "Título e resumo: as peças que mais trabalham",
        texto: "O memorando dos navegadores chama-se 'Considerações sobre o desempenho das manobras de correção'. Ninguém abre. Um título que dissesse 'trajetória mais baixa que a prevista após cada manobra: causa desconhecida' teria sido lido no mesmo dia." },
      reescrita: { nome: "A frase reescrita: uma ideia, um número, uma unidade", conceito: "Escrever é reescrever",
        sec: "sec-reescrita", secTitulo: "Escrever é reescrever",
        texto: "A mesma linha, duas versões. Antes: 'foi observado que o valor total integrado apresenta desvio em relação ao esperado'. Depois: 'o impulso registrado, em newton-segundo, é 4,45 vezes menor que o previsto'. Uma ideia, um número, uma unidade." }
    },

    mapaA: {
      sala: "cap10_a",
      linhas: [
        "######################",
        "#..cc....qq.....cc...#",
        "#....................#",
        "#...mm.......mm......#",
        "#....................#",
        "#..cc..........cc....#",
        "#....................#",
        "#.........pp.........#",
        "######################"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        c: { tile: "console", solido: true }, q: { tile: "quadro", solido: true },
        m: { tile: "mesa", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 10, y: 4 },
      local: "🛰️ Sala de navegação · JPL · julho de 1999",
      luz: { cor: "#cdd9ff", alpha: 0.10 },
      pontos: [
        { x: 3, y: 1, id: "arquivo", rotulo: "Console: o arquivo de impulsos" },
        { x: 9, y: 1, id: "titulo", rotulo: "Quadro de avisos: o memorando" },
        { x: 4, y: 3, id: "paragrafo", rotulo: "Mesa: o relatório de cruzeiro" },
        { x: 10, y: 7, id: "porta_reu", rotulo: "Sala de reunião" }
      ],
      npcs: [
        { x: 16, y: 2, id: "sam", nome: "Sam", avatar: SAM, dir: 0 },
        { x: 8, y: 5, id: "priya", nome: "Priya", avatar: PRIYA, dir: 3 },
        { x: 18, y: 6, id: "dave", nome: "Dave", avatar: DAVE, dir: 1 }
      ]
    },

    mapaB: {
      sala: "cap10_b",
      linhas: [
        "##############",
        "#..qq...mmm..#",
        "#............#",
        "#............#",
        "#............#",
        "#.....p......#",
        "##############"
      ],
      legenda: {
        ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
        q: { tile: "quadro", solido: true }, m: { tile: "mesa", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 6, y: 4 },
      local: "🗂️ Sala de reunião · a mesma linha em duas versões",
      luz: { cor: "#e9dccb", alpha: 0.10 },
      pontos: [
        { x: 8, y: 1, id: "reescrita", rotulo: "Mesa: a frase antes e depois" },
        { x: 6, y: 5, id: "porta_nav", rotulo: "Voltar à sala de navegação" }
      ],
      npcs: [
        { x: 4, y: 3, id: "okafor", nome: "Dra. Okafor", avatar: OKAFOR, dir: 2 }
      ]
    },
    portas: { porta_reu: "B", porta_nav: "A" },

    achados: {
      arquivo: {
        bancada: {
          titulo: "Um número sem dono", conceito: "Unidade em todo número", aviso: "Valor de treino. O fator de conversão é o real: 1 libra-força-segundo ≈ 4,45 newtons-segundo.", refs: ["Aula 10"],
          etapas: [
            { tipo: "escolher", instrucao: "O arquivo diz: “impulso = 100”. Que manobra foi essa?",
              pista: "cem o quê?",
              opcoes: [
                { t: "Uma manobra de 100 newtons-segundo", retorno: "Você completou o que faltava com a unidade que esperava. O arquivo não diz isso." },
                { t: "Não dá para saber: falta a unidade", certo: true, retorno: "Isso. Quem lê assume, e cada equipe assume a sua." },
                { t: "Uma manobra pequena, sem importância", retorno: "Pequena comparada a quê? Sem unidade, não há tamanho." }
              ] },
            { tipo: "escolher", instrucao: "Quem gravou usou libra-força-segundo. Quem leu entendeu newton-segundo. O empurrão real foi:",
              pista: "uma libra-força-segundo vale 4,45 newtons-segundo.",
              opcoes: [
                { t: "4,45 vezes o valor lido", certo: true, retorno: "Isso: 445 newtons-segundo, e não 100. O fator é sempre o mesmo, em toda manobra: repetir não o mostra." },
                { t: "O valor lido dividido por 4,45", retorno: "Ao contrário. A libra-força é maior que o newton." },
                { t: "igual: 100 é 100", retorno: "O número é igual. O empurrão, não." }
              ] }
          ],
          registro: function () { return "Número sem unidade obriga o leitor a adivinhar. Libra-força-segundo lida como newton-segundo erra 4,45 vezes, sempre para o mesmo lado."; }
        },
        falas: [
          "No console, o arquivo de impulsos das manobras vindo do fornecedor: uma coluna de números com seis casas decimais e nenhuma unidade no cabeçalho.",
          "Quem lê assume a unidade que espera. Clareza é não deixar o leitor assumir."
        ],
        ev: "arquivo",
        prof: "Clareza como respeito ao tempo do leitor, Aula 10: cada frase obscura custa tempo e, aqui, custa a sonda. Um número sem unidade não é dado, é adivinhação."
      },
      titulo: {
        falas: [
          "No quadro de avisos, o memorando dos navegadores: 'Considerações sobre o desempenho das manobras de correção'. Três pessoas leram; nenhuma achou que era urgente.",
          "Um título que dissesse 'trajetória mais baixa que a prevista após cada manobra: causa desconhecida' teria sido lido no mesmo dia."
        ],
        ev: "titulo",
        prof: "Título e resumo, Aula 10: as peças mais lidas e menos cuidadas. O título diz o que foi feito e o resultado; 'considerações' não diz nada, e nada é o que aconteceu."
      },
      paragrafo: {
        falas: [
          "Na mesa, o relatório de cruzeiro. O parágrafo sobre a discrepância começa pelo histórico das manobras, passa por três hipóteses e termina sem conclusão.",
          "A ideia principal, 'a trajetória está sistematicamente mais baixa', não está em lugar nenhum do parágrafo. Sem frase-tópico, o leitor não sabe o que está lendo."
        ],
        ev: "paragrafo",
        prof: "Anatomia do parágrafo, Aula 10: frase-tópico, evidência, fechamento; uma ideia por parágrafo. A ideia que salvaria a missão estava no meio, sem frase que a anunciasse."
      },
      sam: {
        falas: [
          { q: "sam", t: "O documento de interface pede 'unidades do sistema internacional' numa frase lá no começo. O campo do impulso está descrito como 'valor da força total integrada'." },
          { q: "sam", t: "O nosso software escreve o que o nosso modelo calcula, em libra-força-segundo, como sempre fizemos. Ninguém escreveu newton no campo." },
          "Nominalização e jargão escondendo a única palavra que importava."
        ],
        ev: "interface",
        prof: "Vícios comuns, Aula 10: nominalização e jargão que escondem o verbo e o agente. 'Valor da força total integrada' esconde 'impulso em newton-segundo', e a frase genérica do começo não chega ao campo."
      },
      priya: {
        falas: [
          { q: "priya", t: "Depois de cada manobra, a posição medida fica um pouco abaixo da prevista, sempre para o mesmo lado. No corredor eu digo que parece haver uma discrepância. No relatório escrevi 'dentro da margem'." },
          { q: "priya", t: "Não preenchi o formulário formal de anomalia. Achei que ia parecer alarmismo." },
          "A afirmação foi calibrada ao conforto, não à evidência."
        ],
        ev: "discrepancia",
        prof: "Hedging honesto, Aula 10: modular a força da afirmação à força da evidência. Um desvio sistemático, sempre para o mesmo lado, não é 'dentro da margem'; é uma afirmação que merecia o formulário."
      },
      dave: {
        falas: [
          { q: "dave", t: "Reescrever documentação a dois meses da chegada em Marte? Temos cem itens abertos e três pessoas. A interface está aprovada desde o ano passado." },
          { q: "dave", t: "Se alguém tivesse escrito 'a sonda vai bater' em vez de 'considerações', eu teria lido." }
        ]
      },
      reescrita: {
        bancada: {
          titulo: "Cortar até caber", conceito: "Clareza da frase", quando: "depois", aviso: "Índice de legibilidade de Flesch adaptado ao português. Exemplo da Aula 10: 2,10 sílabas por palavra.", refs: ["Aula 10"],
          etapas: [
            { tipo: "escolher", instrucao: "A sonda passou mais baixa que o previsto depois de cada manobra. Qual frase conta isso ao leitor?",
              pista: "quem, o quê, para que lado e quando.",
              opcoes: [
                { t: "“Verificou-se a ocorrência de desvio na trajetória.”", retorno: "Não diz para que lado nem quando. O leitor segue adiante." },
                { t: "“A trajetória apresentou comportamento de desvio relevante.”", retorno: "“Relevante” é opinião. O leitor quer saber o que aconteceu." },
                { t: "“A sonda passou mais baixa que o previsto depois de cada manobra.”", certo: true, retorno: "Isso. Um verbo que faz o trabalho e o fato inteiro." }
              ] },
            { tipo: "regua", varia: { instrucao: "Agora o texto precisa de índice 60 ou mais. Até quantas palavras por frase?", pista: "frase maior, índice menor. Pare antes de cair de 60.", aceita: [11, 11], alvo: 11, linha: [60, "60"], antes: "Já é fácil. A frase pode crescer um pouco mais.", depois: "Caiu abaixo de 60. Corte as frases.", certo: "Onze palavras. Para subir mais sem frases tão curtas, seria preciso usar palavras menores." }, instrucao: "Até quantas palavras por frase o texto ainda fica em 50 ou mais, na faixa fácil a média?",
              pista: "frase maior, índice menor. Pare antes de cair de 50.", rotulo: "Palavras por frase", un: "palavras", min: 8, max: 40, passo: 1, inicio: 36, casas: 0, aceita: [20, 20], alvo: 20,
              leitura: function (p) { return w.Bancada.num(p) + " palavras por frase → índice " + w.Bancada.num(248.835-1.015 * p-84.6 * 2.1, 1); },
              desenhar: function (p) { return w.Bancada.grafico({ x: [8, 40], y: [20, 70], mx: [8, 16, 24, 32, 40], my: [20, 30, 40, 50, 60, 70], ex: "palavras por frase", ey: "índice de legibilidade",
                f: function (v) { return 248.835-1.015 * v-84.6 * 2.1; }, v: p, linhas: [{ y: 50, t: "50" }], alt: "Índice de legibilidade por tamanho de frase", leitura: this.leitura(p) }); },
              retorno: function (p) { return p > 20 ? "Está na faixa difícil. Corte as frases." : "Já é fácil. A frase pode crescer um pouco mais."; },
              certo: function () { return "Vinte palavras: índice 50,9. O índice mede o esforço de ler, e não se a frase é verdadeira."; } }
          ],
          registro: function () { return "Frase direta diz quem, o quê, para que lado e quando. No exemplo da aula, até 20 palavras por frase mantêm o texto na faixa fácil a média."; }
        },
        falas: [
          "Na mesa da reunião, a mesma linha em duas versões. Antes: 'foi observado que o valor total integrado apresenta desvio em relação ao esperado'.",
          "Depois: 'o impulso registrado, em newton-segundo, é 4,45 vezes menor que o previsto'. Uma ideia, um número, uma unidade. Reescrever é o que faz a frase virar decisão."
        ],
        ev: "reescrita",
        prof: "Escrever é reescrever, Aula 10: a primeira versão descobre o que você quer dizer; a segunda diz. Uma ideia, um número, uma unidade: a frase que teria mudado a reunião."
      }
    },

    decisor: { elenco: "okafor", npc: "okafor", cargo: "líder da equipe de navegação", credibilidade: 3 },
    gate: {
      incompleto: "Você tem {n} de {total} evidências e quer que eu pare a equipe para reescrever documentos a dois meses de Marte? Volte com o caso inteiro.",
      pedeLaudo: "Antes de me convencer, organize: qual é o título do problema, onde falta precisão, e qual é a mensagem que a equipe precisa repetir.",
      posLaudo: "Está organizado. Agora me convença, porque a inserção em órbita é em dois meses e a interface está aprovada desde o ano passado."
    },

    laudo: {
      retornos: {
        titulo: { 1: "“Considerações” não diz o problema. Ninguém abriu o memorando.", 2: "Sem título, ninguém sabe que precisa ler." },
        precisao: { 1: "O contexto foi o que falhou: cada equipe supôs a sua unidade.", 2: "Quem lê a tabela não lê o rodapé. A unidade fica junto do número." },
        mensagem: { 1: "Vinte páginas foram o que ninguém entendeu.", 2: "A planilha tem o número. Falta a frase que diz o que ele significa." }
      },
      sub: "A tríade da Aula 10: título, precisão, mensagem.",
      niveis: [
        { chave: "titulo", titulo: "O TÍTULO", sub: "o problema em uma linha",
          opcoes: ["Diz o problema e o resultado: trajetória mais baixa que a prevista após cada manobra",
                   "Genérico: considerações sobre o desempenho",
                   "Sem título: quem precisa lê"],
          correta: 0 },
        { chave: "precisao", titulo: "A PRECISÃO", sub: "unidade e sujeito em cada frase",
          opcoes: ["Toda grandeza com unidade no campo, e toda frase com um sujeito claro",
                   "O contexto explica a unidade",
                   "A unidade vai no rodapé do documento"],
          correta: 0 },
        { chave: "mensagem", titulo: "A MENSAGEM", sub: "o que a equipe repete",
          opcoes: ["Três mensagens que a equipe repete sem abrir o documento",
                   "Vinte páginas de considerações",
                   "Uma planilha anexa"],
          correta: 0 }
      ],
      erro: "O caso não fecha. O título diz o problema; a precisão põe unidade e sujeito em cada frase; a mensagem é o que a equipe repete."
    },

    objecoes: [
      { texto: "Engenheiro sabe a unidade de cor. Ninguém precisa escrever newton em cada campo.",
        errado: "A objeção aposta que todos assumem a mesma unidade. Qual evidência mostra que dois grupos assumiram unidades diferentes no mesmo campo?",
        respostas: [
          { ev: "arquivo", ganho: 20, reacao: "O arquivo não tem unidade no cabeçalho, e a navegação assumiu newton-segundo. O fornecedor assumiu libra-força-segundo. Saber de cor não ajuda quando cada um sabe uma." },
          { ev: "interface", ganho: 20, reacao: "E o documento de interface esconde a unidade numa frase genérica e chama o impulso de 'valor da força total integrada'. A única palavra que importava não está no campo." }
        ] },
      { texto: "O desvio está dentro da margem. Os analistas mesmo escreveram isso.",
        errado: "A objeção confia na frase calibrada ao conforto. Qual evidência mostra que o desvio é sistemático e que o relatório não diz o que viu?",
        respostas: [
          { ev: "discrepancia", ganho: 20, reacao: "Sempre para o mesmo lado, depois de cada manobra. 'Dentro da margem' foi calibrado ao medo de parecer alarmista, não à evidência." },
          { ev: "paragrafo", ganho: 15, reacao: "E o relatório enterra a ideia principal num parágrafo sem frase-tópico. Ninguém leu 'a trajetória está sistematicamente mais baixa' porque ninguém a escreveu." }
        ] },
      { texto: "Não há tempo para reescrever documentação. Cem itens abertos, três pessoas, dois meses.",
        errado: "A objeção troca dez minutos por uma sonda. Qual evidência mostra que um título e uma frase reescritos bastariam para a decisão?",
        respostas: [
          { ev: "titulo", ganho: 15, reacao: "Um título que dissesse o problema teria sido lido no mesmo dia. Custa uma linha, não uma equipe." },
          { ev: "reescrita", ganho: 20, reacao: "E a frase reescrita, 'o impulso, em newton-segundo, é 4,45 vezes menor que o previsto', cabe numa reunião de dez minutos. É essa frase que autoriza a manobra extra." }
        ] }
    ],

    vitoria: {
      alternativa: "Okafor exige unidade em todo campo do documento de interface, manda reprocessar o arquivo de impulsos e aprova a manobra extra de correção antes da chegada. O memorando ganha o título que diz o problema, e a frase com o número e a unidade abre a reunião do dia seguinte. <b>Você não corrigiu uma linha de código</b>: quem decidia mudou de ideia porque o título, a precisão e a mensagem estavam na mesa.",
      real: "A Mars Climate Orbiter foi lançada em 11 de dezembro de 1998 e perdida em 23 de setembro de 1999, ao chegar a Marte cerca de 57 quilômetros acima da superfície em vez dos 226 planejados, abaixo do mínimo de 80 para sobreviver. O software do fornecedor entregava o impulso das manobras em libra-força-segundo, e a navegação esperava newton-segundo, como exigia a especificação de interface: um fator de 4,45. Ao menos dois navegadores notaram o desvio durante o cruzeiro, mas a preocupação não seguiu o formulário formal e a manobra extra discutida não foi executada. A comissão de investigação, em 10 de novembro de 1999, escreveu que o problema não foi o erro, e sim a falha dos processos em detectá-lo. A missão custou cerca de 327 milhões de dólares. <b>Uma unidade que não foi escrita, e uma frase que não foi dita com clareza.</b>",
      refs: [4, 1, 7],
      fonte: "NASA, Mars Climate Orbiter Mishap Investigation Board, Phase I Report (10 de novembro de 1999)."
    },
    derrota: {
      real: "A documentação ficou como estava, e a preocupação dos navegadores ficou no corredor. Na história real a sonda entrou na atmosfera de Marte em 23 de setembro de 1999, a cerca de 57 quilômetros de altitude, e se perdeu: uma unidade não escrita e uma frase não dita com clareza.",
      refs: [4],
      fonte: "NASA, Mars Climate Orbiter Mishap Investigation Board, Phase I Report (1999).",
      dica: "Ela confia que todos sabem a unidade. Comece pelo arquivo sem cabeçalho e pela interface que esconde a palavra, depois mostre o desvio sistemático que o relatório maquiou, e feche com o título e a frase reescrita que cabem numa reunião."
    }
  });
})(window);
