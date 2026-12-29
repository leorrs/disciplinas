/* ============================================================
   Chrono Método — conteudo_cap11.js
   Capítulo 11 (Aula 11): LEAP, campus Glória, hoje. Sem viagem: o
   caso é no presente. Um manuscrito pronto para submeter amanhã,
   com referências geradas por IA que ninguém abriu.
   Missão: convencer o coordenador a segurar a submissão, verificar
   cada saída e declarar o uso da ferramenta.
   NPCs fictícios; o caso real fica no cartão e no epílogo
   (refs da Aula 11).
   ============================================================ */
(function (w) {
  "use strict";

  var TAVARES = { sprite: "mc_tavares", corpo: "A", pele: 2, cabelo: { estilo: 1, cor: 5 }, mobilidade: "pe", roupa: "terno", oculos: true, barba: true };
  var BRUNA = { sprite: "mc_bruna", corpo: "B", pele: 3, cabelo: { estilo: 5, cor: 1 }, mobilidade: "pe", roupa: "jaleco" };
  var CAIO = { sprite: "mc_caio", corpo: "A", pele: 4, cabelo: { estilo: 3, cor: 0 }, mobilidade: "pe", roupa: "campo", brinco: true };
  var SONIA = { sprite: "mc_sonia", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 6 }, mobilidade: "pe", roupa: "vestido", oculos: true };

  w.Capitulo.montar({
    id: "cap11", aula: 11,
    titulo: "Capítulo 11: as referências que não existem",
    epoca: "LEAP · campus Glória · hoje",
    conceitoChave: "verificar toda saída de IA e declarar o uso",
    kit: "Declaração de uso de IA",
    cartao: {
      titulo: "AS REFERÊNCIAS QUE NÃO EXISTEM",
      sub: "LEAP · campus Glória · hoje · a submissão fecha amanhã de manhã",
      texto: "Um manuscrito pronto, bem escrito, com vinte e sete referências e uma chamada que fecha amanhã. Três " +
             "referências da introdução têm autores plausíveis, periódico real e um número de identificação bem " +
             "formatado. Dois deles não abrem nada. No terceiro parágrafo sobrou uma frase que o assistente escreveu " +
             "sobre si mesmo. O coordenador vai submeter assim mesmo.",
      botao: "Entrar no caso ▶",
      citacao: { texto: "A inovação impulsiona a transformação econômica.",
                 autor: "Paráfrase de Joseph A. Schumpeter, Capitalism, Socialism and Democracy (1942), cap. VII" }
    },
    elenco: {
      tavares: { nome: "Dr. Tavares", tag: "coordenador do grupo", av: TAVARES },
      bruna: { nome: "Bruna", tag: "mestranda", av: BRUNA },
      caio: { nome: "Caio", tag: "bolsista de iniciação científica", av: CAIO },
      sonia: { nome: "Sônia", tag: "revisora de dois periódicos", av: SONIA }
    },
    chegada: [
      "Você está na sala do grupo, no LEAP, campus Glória. Sem viagem desta vez: o caso é hoje, e o manuscrito vai ser submetido amanhã de manhã.",
      "Seis evidências entre a sala do grupo e a sala do coordenador. Aula 11 na veia: como o modelo gera texto, alucinação, política das editoras, declaração de uso e viés herdado. Quem decide é o coordenador, e ele acha que conferir tudo é perder o prazo."
    ],

    ev: {
      doi: { nome: "O identificador que não abre", conceito: "Alucinação: a referência fabricada",
        sec: "sec-alucinacao", secTitulo: "Alucinação, risco composto e referências fabricadas",
        texto: "Três referências da introdução têm autores plausíveis, periódico que existe e um identificador bem formatado. Dois não abrem nada; o terceiro leva a um artigo de outro assunto e de outro ano. A ferramenta garantiu que os três eram reais." },
      frase: { nome: "A frase de assistente que sobrou no texto", conceito: "O que a IA faz bem, e o que faz mal",
        sec: "sec-bem-mal", secTitulo: "O que a IA faz bem, e o que faz mal",
        texto: "No meio do terceiro parágrafo, uma linha que ninguém apagou: como modelo de linguagem, não tenho acesso a dados posteriores ao meu treino. A ferramenta é forte para transformar texto que já existe e frágil para produzir fato." },
      politica: { nome: "A política do periódico: a IA não é autora", conceito: "O que dizem as editoras reais",
        sec: "sec-politicas", secTitulo: "O que dizem as editoras reais",
        texto: "Na tela, as instruções aos autores. Duas regras em destaque: ferramenta de IA não pode ser listada como autora, porque autoria implica responsabilidade, e o uso precisa ser declarado. Nenhuma das grandes editoras baniu a ferramenta." },
      verificacao: { nome: "O registro de verificação, linha a linha", conceito: "O modelo otimiza plausibilidade, não verdade",
        sec: "sec-comofunciona", secTitulo: "Como um modelo de linguagem gera texto",
        texto: "Uma planilha com uma linha por referência: quem conferiu, em que base, em que dia, e se o texto citado diz mesmo aquilo. Cinco linhas preenchidas, vinte e duas em branco. O manuscrito tem vinte e sete referências." },
      declaracao: { nome: "O parágrafo de declaração de uso", conceito: "Como declarar o uso de IA",
        sec: "sec-declarar", secTitulo: "Como declarar o uso de IA",
        texto: "Um parágrafo já digitado: qual ferramenta, qual versão, para que finalidade, em quais etapas, e a frase que fecha, a responsabilidade pelo conteúdo é inteiramente dos autores humanos. Falta colar no manuscrito." },
      vies: { nome: "O panorama que só repete o consenso", conceito: "Vieses do modelo: idioma, geografia, recência",
        sec: "sec-vieses", secTitulo: "Vieses dos modelos",
        texto: "No quadro, o panorama da área que a ferramenta devolveu: tudo em inglês, tudo do norte global, nada depois do corte de treino, e nenhum dos três trabalhos que o próprio grupo publicou. O modelo devolve o consenso mais repetido." }
    },

    mapaA: {
      sala: "cap11_a",
      linhas: [
        "####################",
        "#..qq.........cc...#",
        "#..................#",
        "#...mm......mm.....#",
        "#..................#",
        "#..Gee.......cc....#",
        "#..................#",
        "#........pp........#",
        "####################"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        q: { tile: "quadro", solido: true }, c: { tile: "console", solido: true },
        m: { tile: "mesa", solido: true },
        G: { tile: "chao_lab", solido: true, obj: "prateleira" }, e: { tile: "chao_lab", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 9, y: 4 },
      local: "💻 Sala do grupo · LEAP · campus Glória",
      luz: { cor: "#cdd9ff", alpha: 0.09 },
      pontos: [
        { x: 3, y: 1, id: "vies", rotulo: "Quadro: o panorama da ferramenta" },
        { x: 4, y: 3, id: "verificacao", rotulo: "Mesa: a planilha de verificação" },
        { x: 14, y: 1, id: "politica", rotulo: "Computador: instruções aos autores" },
        { x: 9, y: 7, id: "porta_coord", rotulo: "Sala do coordenador" }
      ],
      npcs: [
        { x: 16, y: 3, id: "bruna", nome: "Bruna", avatar: BRUNA, dir: 3 },
        { x: 7, y: 5, id: "caio", nome: "Caio", avatar: CAIO, dir: 0 },
        { x: 17, y: 6, id: "sonia", nome: "Sônia", avatar: SONIA, dir: 1 }
      ]
    },

    mapaB: {
      sala: "cap11_b",
      linhas: [
        "##############",
        "#..qq...Gee..#",
        "#............#",
        "#..mm........#",
        "#............#",
        "#.....p......#",
        "##############"
      ],
      legenda: {
        ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
        q: { tile: "quadro", solido: true },
        G: { tile: "carpete", solido: true, obj: "prateleira" }, e: { tile: "carpete", solido: true },
        m: { tile: "mesa", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 6, y: 4 },
      local: "🗂️ Sala do coordenador · a submissão de amanhã",
      luz: { cor: "#e9dccb", alpha: 0.09 },
      pontos: [
        { x: 3, y: 3, id: "declaracao", rotulo: "Mesa: o parágrafo de declaração" },
        { x: 6, y: 5, id: "porta_sala", rotulo: "Voltar à sala do grupo" }
      ],
      npcs: [
        { x: 9, y: 3, id: "tavares", nome: "Dr. Tavares", avatar: TAVARES, dir: 2 }
      ]
    },
    portas: { porta_coord: "B", porta_sala: "A" },

    achados: {
      vies: {
        falas: [
          "No quadro, o panorama da área que a ferramenta devolveu quando pediram um resumo do estado da arte: tudo em inglês, tudo do norte global, nada depois do corte de treino.",
          "Nenhum dos três trabalhos que o próprio grupo publicou aparece. O modelo devolve o consenso mais repetido, e a ciência avança justamente desafiando consensos."
        ],
        ev: "vies",
        prof: "Vieses dos modelos, Aula 11: idioma, geografia e recência. Um modelo é conservador por construção, porque reflete o que já foi escrito muitas vezes. A pergunta nova e a discordância produtiva continuam sendo trabalho seu."
      },
      verificacao: {
        bancada: {
          titulo: "Conferir uma amostra basta?", conceito: "Conferir o que a IA escreveu", quando: "depois", aviso: "Lista do exemplo da Aula 11: 40 referências, 2 inventadas.", refs: ["Aula 11"],
          etapas: [
            { tipo: "prever", instrucao: "De 40 referências, 2 são inventadas. Você sorteia 10 para conferir. A chance de pegar ao menos uma é:",
              opcoes: [ { t: "uns 90%", volta: "São 44%: as duas podem estar entre as 30 não conferidas." }, { t: "uns 75%", volta: "São 44%: as duas podem estar entre as 30 não conferidas." }, { t: "menos da metade", certo: true } ], depois: "É 44%. Pior que cara ou coroa. Agora veja quantas seriam precisas." },
            { tipo: "regua", varia: { instrucao: "E se 80% de chance bastasse? Quantas você precisa conferir, no mínimo?", pista: "as duas só escapam se caírem entre as não conferidas.", aceita: [22, 22], alvo: 22, linha: [80, "80%"], antes: "Ainda não chega a 80%.", depois: "Passa de 80% antes disso. Ache o mínimo.", certo: "22 das 40. Mais da metade da lista, e uma vez em cinco nenhuma aparece." }, instrucao: "Quantas você precisa sortear e conferir, no mínimo, para ter pelo menos 95% de chance de pegar ao menos uma?",
              pista: "as duas só escapam se caírem entre as que ficaram sem conferir.", rotulo: "Referências conferidas", un: "referências", min: 5, max: 40, passo: 1, inicio: 10, casas: 0, aceita: [31, 31], alvo: 31,
              leitura: function (n) { return w.Bancada.num(n) + " conferidas → " + w.Bancada.num(100 * (1-(40-n) * (39-n) / 1560), 1) + "% de chance"; },
              desenhar: function (n) { return w.Bancada.grafico({ x: [5, 40], y: [0, 100], mx: [5, 10, 15, 20, 25, 30, 35, 40], my: [0, 25, 50, 75, 100], ex: "referências conferidas", ey: "chance de pegar uma (%)",
                f: function (v) { return 100 * (1-(40-v) * (39-v) / 1560); }, v: n, linhas: [{ y: 95, t: "95%" }], alt: "Chance de achar uma referência inventada", leitura: this.leitura(n) }); },
              retorno: function (n) { return n < 31 ? "Ainda não chega a 95%." : "Passa de 95% antes disso. Ache o mínimo."; },
              certo: function () { return "31 das 40. E achar uma não é achar as duas. Já que são tantas, confira todas."; } }
          ],
          registro: function () { return "Conferir 10 de 40 pega o erro em só 44% das vezes. Para 95%, seriam 31. Confere-se a lista inteira."; }
        },
        falas: [
          "Na mesa, uma planilha impressa: uma linha por referência, com quem conferiu, em que base, em que dia, e se o texto citado diz mesmo aquilo.",
          "Cinco linhas preenchidas, vinte e duas em branco. O manuscrito tem vinte e sete referências."
        ],
        ev: "verificacao",
        prof: "Aula 11: o modelo não consulta um banco de fatos, ele prevê a próxima palavra mais provável. Otimiza plausibilidade, não verdade. Conferir tudo não é exagero, é o mínimo que a sua assinatura exige."
      },
      politica: {
        falas: [
          "Na tela, as instruções aos autores do periódico. Duas regras em destaque: ferramenta de IA não pode ser listada como autora, porque autoria implica responsabilidade, e o uso de IA precisa ser declarado.",
          "As grandes editoras convergiram para as mesmas duas regras. Nenhuma delas proibiu a ferramenta."
        ],
        ev: "politica",
        prof: "O que dizem as editoras, Aula 11: transparência em vez de proibição. Banir empurraria o uso para a sombra, onde ninguém declara e ninguém verifica. A regra que funciona não é a que proíbe, é a que responsabiliza quem assina."
      },
      bruna: {
        bancada: {
          titulo: "Esta referência existe?", conceito: "Referência inventada pela IA", aviso: "Situação de treino. Nenhuma referência real foi alterada.", refs: ["Aula 11"],
          etapas: [
            { tipo: "escolher", instrucao: "O assistente devolveu uma referência. O que basta para citá-la?",
              pista: "o que o modelo não consegue inventar?",
              opcoes: [
                { t: "O identificador está no formato certo", retorno: "Formato se imita. Dois dos três identificadores daqui não abrem nada." },
                { t: "A revista e os autores são conhecidos", retorno: "O modelo junta nomes reais num artigo que ninguém escreveu." },
                { t: "Você leu o artigo, e ele sustenta a afirmação", certo: true, retorno: "Isso. A fonte aberta mostra que existe, e a leitura mostra que diz aquilo." }
              ] },
            { tipo: "escolher", instrucao: "O terceiro identificador abre, mas leva a um artigo de outro assunto. O que você faz?",
              pista: "a afirmação do seu texto ainda tem apoio?",
              opcoes: [
                { t: "Troca só o título: o identificador funciona", retorno: "Aí a citação aponta para um artigo que não diz o que você afirma." },
                { t: "Tira a referência e procura apoio de verdade", certo: true, retorno: "Isso. Sem fonte, a afirmação também pode ter de sair." },
                { t: "Cita, avisando que o assunto é próximo", retorno: "Próximo não sustenta a frase. O leitor vai conferir e não vai achar." }
              ] }
          ],
          registro: function () { return "Só cito a fonte que abri e li. Identificador que abre em outro assunto também é erro."; }
        },
        falas: [
          { q: "bruna", t: "Peguei as três referências da introdução para formatar. Autores plausíveis, periódico que existe, identificador com a cara certa. Dois não abrem nada." },
          { q: "bruna", t: "O terceiro abre, mas é um artigo de outro assunto e de outro ano. Perguntei à ferramenta se as referências eram reais, e ela garantiu que sim." },
          "Uma referência que você não abriu e não leu não é uma referência sua."
        ],
        ev: "doi",
        prof: "Alucinação, Aula 11: a saída parece correta e é fabricada. E o erro se acumula. Com cinco por cento de chance de erro por afirmação, um parágrafo com vinte afirmações tem cerca de sessenta e quatro por cento de chance de conter pelo menos um erro."
      },
      caio: {
        falas: [
          { q: "caio", t: "Achei uma linha esquisita no terceiro parágrafo. Está escrito assim: como modelo de linguagem, não tenho acesso a dados posteriores ao meu treino." },
          { q: "caio", t: "Ninguém apagou. E se essa sobrou, quantas frases o texto tem que ninguém leu com atenção?" },
          "A ferramenta é forte para transformar texto que já existe e frágil para produzir fato."
        ],
        ev: "frase",
        prof: "Aula 11: confie no modelo para forma, nunca para fato. Resumir, traduzir, reescrever, rascunhar código: aliado. Nomes, datas, números e referências: risco."
      },
      sonia: {
        falas: [
          { q: "sonia", t: "Eu reviso para dois periódicos. Semana passada um colega me contou que colou o manuscrito inteiro que estava avaliando numa ferramenta de IA, para ganhar tempo no parecer." },
          { q: "sonia", t: "Manuscrito inédito de outra pessoa, num sistema de terceiros. Aqui não é questão de qualidade do parecer, é quebra de sigilo." },
          "Antes de discutir o que a ferramenta escreve, vale saber o que ela nunca deveria ler."
        ],
        prof: "Aula 11: o manuscrito recebido para avaliar é confidencial. Subir esse texto a uma ferramenta de terceiros quebra o sigilo, e ainda desliga o julgamento distribuído que faz a revisão por pares funcionar."
      },
      declaracao: {
        falas: [
          "Na mesa do coordenador, um parágrafo já digitado: qual ferramenta, qual versão, para que finalidade, em quais etapas, e a frase que fecha, a responsabilidade pelo conteúdo é inteiramente dos autores humanos.",
          "Falta colar no manuscrito. Leva trinta segundos."
        ],
        ev: "declaracao",
        prof: "Como declarar, Aula 11: ferramenta, versão, finalidade, etapas e responsabilidade. Nos métodos quando a IA foi instrumento de análise, nos agradecimentos quando foi auxílio à escrita, ou na seção de declaração que muitos periódicos já oferecem."
      }
    },

    decisor: { elenco: "tavares", npc: "tavares", cargo: "coordenador do grupo, autor correspondente", credibilidade: 3 },
    gate: {
      incompleto: "Você tem {n} de {total} evidências e quer que eu segure uma submissão que está pronta? Volte com o caso inteiro.",
      pedeLaudo: "Antes de me pedir prazo, organize: onde a IA entrou, o que foi verificado e o que vai declarado.",
      posLaudo: "Está organizado. Agora me convença, porque a chamada fecha amanhã de manhã e o texto já está bom."
    },

    laudo: {
      retornos: {
        etapa: { 1: "O uso já aparece no texto. Esconder piora.", 2: "Interessa ao editor e a quem vai confiar no artigo." },
        verificacao: { 1: "A amostra deixa passar. Duas das três primeiras já não existiam.", 2: "A ferramenta também inventa o identificador. O caderno mostra dois." },
        declaracao: { 1: "O texto é seu, e a responsabilidade também. A política pede que se diga.", 2: "A declaração vai junto do manuscrito, e não depois da pergunta." }
      },
      sub: "A tríade da Aula 11: etapa, verificação, declaração.",
      niveis: [
        { chave: "etapa", titulo: "A ETAPA", sub: "onde a IA entrou",
          opcoes: ["Busca, rascunho de código e revisão de clareza, com o que não foi delegado escrito ao lado",
                   "Em nada: é melhor não dizer",
                   "Não interessa a ninguém"],
          correta: 0 },
        { chave: "verificacao", titulo: "A VERIFICAÇÃO", sub: "o que se confere depois",
          opcoes: ["Toda referência na fonte original, todo código com um caso conhecido, toda afirmação factual checada",
                   "Uma amostra das referências, por conta do prazo",
                   "Nada: a ferramenta citou o identificador"],
          correta: 0 },
        { chave: "declaracao", titulo: "A DECLARAÇÃO", sub: "o que vai escrito",
          opcoes: ["Ferramenta, versão, finalidade, etapas e a responsabilidade integral dos autores",
                   "Nada: o texto é nosso",
                   "Só se o editor perguntar"],
          correta: 0 }
      ],
      erro: "O caso não fecha. Diga onde a IA entrou, o que foi conferido na fonte e o que vai declarado, com ferramenta, versão e finalidade."
    },

    objecoes: [
      { texto: "A ferramenta acelera tudo. Se eu for conferir cada linha, perco o ganho e perco o prazo.",
        errado: "A objeção troca verificação por velocidade. Qual evidência mostra que o texto já contém falha e que a conferência mal começou?",
        respostas: [
          { ev: "doi", ganho: 20, reacao: "Dois identificadores não abrem nada e o terceiro leva a outro artigo. O ganho de velocidade já virou prejuízo, e ninguém tinha percebido." },
          { ev: "verificacao", ganho: 20, reacao: "Cinco linhas conferidas de vinte e sete. A ferramenta poupa o tempo de escrever e devolve o tempo na verificação, e essa troca precisa ser consciente." }
        ] },
      { texto: "Todo mundo usa e ninguém declara. Declarar é entregar munição ao revisor.",
        errado: "A objeção supõe que o silêncio protege. Qual evidência mostra o que o periódico exige e como a declaração se escreve?",
        respostas: [
          { ev: "politica", ganho: 20, reacao: "As instruções aos autores pedem exatamente isso: a IA não pode ser autora e o uso precisa ser declarado. Esconder é que vira problema." },
          { ev: "declaracao", ganho: 20, reacao: "E o parágrafo já está pronto: ferramenta, versão, finalidade, etapas e responsabilidade dos autores. Declarar com critério transmite maturidade; esconder destrói credibilidade." }
        ] },
      { texto: "Se a ferramenta escreveu, que a ferramenta responda. Eu só revisei o texto.",
        errado: "A objeção transfere a responsabilidade para quem não responde por nada. Qual evidência mostra que a revisão humana não aconteceu de verdade?",
        respostas: [
          { ev: "frase", ganho: 15, reacao: "Uma frase de assistente sobrou no terceiro parágrafo. Se ela passou, a revisão foi de forma, não de conteúdo, e a assinatura no artigo é sua." },
          { ev: "vies", ganho: 15, reacao: "E o panorama que a ferramenta devolveu ignora os trabalhos do próprio grupo. Um modelo não responde por nada, e é por isso que autoria implica responsabilidade humana." }
        ] }
    ],

    vitoria: {
      alternativa: "Tavares segura a submissão por uma semana. Cada referência é conferida na fonte, e cinco simplesmente não existem; a frase de assistente sai do terceiro parágrafo; a introdução ganha os trabalhos que a ferramenta não conhecia; e a declaração de uso entra antes dos agradecimentos, com ferramenta, versão, finalidade e etapas. <b>Você não escreveu uma linha do manuscrito</b>: quem decidia mudou de ideia porque a etapa, a verificação e a declaração estavam na mesa.",
      real: "Em 22 de junho de 2023, um juiz federal de Nova York aplicou uma multa conjunta de cinco mil dólares a dois advogados e ao escritório deles pela apresentação de decisões judiciais inexistentes, geradas por um chatbot. Quando o outro lado não achou os casos, eles perguntaram à própria ferramenta se eram reais, e ela garantiu que sim, que podiam ser encontrados em bases jurídicas conhecidas. O juiz apontou inúmeras inconsistências nos resumos, e descreveu uma das análises como um texto sem sentido. No mesmo ano, as grandes editoras científicas fixaram as duas regras que valem até hoje: a inteligência artificial não pode ser autora, porque autoria implica responsabilidade, e o uso precisa ser declarado. Um levantamento de 2023 encontrou que mais da metade das citações geradas pela versão 3.5 da ferramenta eram fabricadas, e quase uma em cada cinco na versão 4. <b>O modelo não mente por maldade: ele otimiza plausibilidade, não verdade.</b>",
      refs: [4, 3, 7],
      fonte: "Ordem do juiz P. Kevin Castel em Mata v. Avianca, Inc., Tribunal Federal do Distrito Sul de Nova York, 22 de junho de 2023."
    },
    derrota: {
      real: "O manuscrito foi submetido com a lista como estava. Na vida real isso já custou caro: em junho de 2023 dois advogados foram multados por apresentar decisões inexistentes geradas por um chatbot, e em 2024 artigos foram recolhidos por trazerem frases de assistente e figuras geradas por modelo, com rótulos sem sentido.",
      refs: [3],
      fonte: "Walters, W. H.; Wilder, E. I. Fabrication and errors in the bibliographic citations generated by ChatGPT. Scientific Reports (2023).",
      dica: "Ele confia no prazo e na ferramenta. Comece pelos identificadores que não abrem e pela planilha quase vazia, depois mostre a política do periódico e o parágrafo de declaração, e feche com a frase que sobrou no texto e o panorama que só repete o consenso."
    }
  });
})(window);
