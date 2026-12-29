/* ============================================================
   Chrono Método — conteudo_cap09.js
   Capítulo 9 (Aula 09): oficina do impressor, Edimburgo, 1753, o
   tratado de Lind com o ensaio enterrado no meio do volume.
   Missão: convencer o impressor a reorganizar o livro: o
   experimento à frente, um resumo, um sumário que aponta o achado
   e uma lista de fontes padronizada.
   NPCs fictícios; Lind, Blane e a história real ficam no cartão e
   no epílogo (refs da Aula 09).
   ============================================================ */
(function (w) {
  "use strict";

  var BAIRD = { sprite: "mc_baird", corpo: "A", pele: 0, cabelo: { estilo: 1, cor: 6 }, mobilidade: "pe", roupa: "terno", oculos: true };
  var EWAN = { sprite: "mc_ewan", corpo: "A", pele: 1, cabelo: { estilo: 4, cor: 7 }, mobilidade: "pe", roupa: "macacao" };
  var MARGARET = { sprite: "mc_margaret", corpo: "B", pele: 0, cabelo: { estilo: 6, cor: 6 }, mobilidade: "pe", roupa: "vestido", oculos: true };
  var RANKIN = { sprite: "mc_rankin", corpo: "A", pele: 1, cabelo: { estilo: 2, cor: 1 }, mobilidade: "pe", roupa: "uniforme" };

  w.Capitulo.montar({
    id: "cap09", aula: 9,
    titulo: "Capítulo 9: o tratado de Lind",
    epoca: "Oficina do impressor · Edimburgo · 1753",
    conceitoChave: "estrutura: o leitor acha o que importa (IMRaD, resumo, referências)",
    viagem: { ano: 1753, lugar: "EDIMBURGO", detalhe: "a oficina do impressor" },
    kit: "Roteiro IMRaD e referências ABNT",
    cartao: {
      titulo: "O TRATADO DE LIND",
      sub: "Edimburgo · 1753 · quatrocentas páginas na mesa de composição",
      texto: "Um cirurgião naval entregou ao impressor um tratado de quatrocentas páginas sobre o escorbuto: história, " +
             "teorias, casos. No meio de um capítulo, em poucas páginas, o experimento que resolve a doença: doze " +
             "marinheiros, seis remédios, laranjas e limão em seis dias. O sumário não aponta; as citações não têm " +
             "nome; não há resumo. O papel já está pago.",
      botao: "Entrar em 1753 ▶",
      citacao: { texto: "A cooperação de muitas pessoas pode gerar uma ordem complexa sem direção central.",
                 autor: "Paráfrase de Leonard E. Read, Anything That's Peaceful (1964), p. 142" }
    },
    elenco: {
      baird: { nome: "Sr. Baird", tag: "impressor e livreiro", av: BAIRD },
      ewan: { nome: "Ewan", tag: "aprendiz de tipografia", av: EWAN },
      margaret: { nome: "Margaret", tag: "revisora de provas", av: MARGARET },
      rankin: { nome: "Dr. Rankin", tag: "cirurgião naval", av: RANKIN }
    },
    chegada: [
      "Você está na oficina de um impressor de Edimburgo. Na mesa de composição, quatrocentas páginas sobre o escorbuto, e o único experimento que importa escondido no meio de um capítulo.",
      "Seis evidências entre a oficina e o gabinete do editor. Aula 09 na veia: a estrutura que ninguém decretou, os elementos pré-textuais que fazem achar, o resumo, a citação e a lista de referências. Quem decide é o impressor, e ele acha que peso é autoridade."
    ],

    ev: {
      ensaio: { nome: "O experimento de 1747, enterrado no meio do volume", conceito: "Elementos textuais: o resultado principal no lugar errado",
        sec: "sec-textuais", secTitulo: "Elementos textuais: o corpo do trabalho",
        texto: "No manuscrito de quatrocentas páginas, o ensaio com doze marinheiros, em seis pares, com laranjas e limão curando em seis dias, ocupa poucas páginas no meio de um capítulo. É o resultado que vale o livro, e o leitor precisa chegar a quase duzentas páginas para achá-lo." },
      sumario: { nome: "Um sumário que não aponta o achado", conceito: "Elementos pré-textuais: existem para o leitor encontrar",
        sec: "sec-pretextuais", secTitulo: "Elementos pré-textuais",
        texto: "O sumário lista capítulos por tema: história, teoria dos humores, casos, remédios. Nenhuma linha diz 'experimento comparativo com seis remédios'. Os elementos pré-textuais existem para o leitor encontrar; este esconde." },
      estrutura: { nome: "Introdução, método, resultado, discussão: onde cada coisa vai", conceito: "IMRaD: a convenção que ninguém decretou",
        sec: "sec-imrad", secTitulo: "A estrutura IMRaD: uma convenção que ninguém decretou",
        texto: "Quatro perguntas na ordem em que todo leitor as faz: por que, como, o que achou, o que significa. O manuscrito responde às quatro, espalhadas em trezentas páginas e sem ordem. A estrutura ninguém decretou; ela venceu porque poupa o leitor." },
      citacoes: { nome: "Autores citados sem lista que permita achá-los", conceito: "Citação: crédito e caminho até a fonte",
        sec: "sec-citacoes", secTitulo: "Citações: NBR 10520:2023",
        texto: "'Como observou um médico holandês', 'segundo relato de um capitão': dezenas de citações sem nome completo, obra ou ano. Quem quiser conferir não consegue. Citar é dar crédito e dar caminho." },
      resumo: { nome: "O que o Almirantado leria em um parágrafo", conceito: "O resumo: objetivo, método, resultado e conclusão num parágrafo",
        sec: "sec-formatacao", secTitulo: "Numeração, formatação e planejador de extensão",
        texto: "Um parágrafo, escrito à mão pelo cirurgião: objetivo, método, resultado, conclusão. Doze marinheiros, seis tratamentos, laranjas e limão em seis dias. Cabe numa página do Almirantado; o tratado inteiro não cabe na mesa de ninguém." },
      referencias: { nome: "A lista final, padronizada", conceito: "Referências: tudo o que foi citado, na mesma forma",
        sec: "sec-referencias", secTitulo: "Referências: NBR 6023:2025",
        texto: "Uma folha com as fontes do tratado em lista, por autor, cada uma com obra, lugar e ano, sempre na mesma forma. Qualquer leitor acha o que o autor leu. É a lista que o manuscrito não tem." }
    },

    mapaA: {
      sala: "cap09_a",
      linhas: [
        "######################",
        "#..qq....Gee....Gee..#",
        "#....................#",
        "#...mm.......mm......#",
        "#....................#",
        "#..bbb.........bbb...#",
        "#....................#",
        "#.........pp.........#",
        "######################"
      ],
      legenda: {
        ".": { tile: "tapete" }, "#": { tile: "parede", solido: true },
        q: { tile: "quadro", solido: true },
        G: { tile: "tapete", solido: true, obj: "prateleira" }, e: { tile: "tapete", solido: true },
        m: { tile: "mesa", solido: true }, b: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 10, y: 4 },
      local: "🖨️ Oficina do impressor · Edimburgo · 1753",
      luz: { cor: "#f1e3c6", alpha: 0.12 },
      pontos: [
        { x: 3, y: 1, id: "estrutura", rotulo: "Quadro: as quatro perguntas do leitor" },
        { x: 4, y: 3, id: "ensaio", rotulo: "Mesa de composição: o manuscrito" },
        { x: 10, y: 7, id: "porta_gab", rotulo: "Gabinete do editor" }
      ],
      npcs: [
        { x: 8, y: 2, id: "ewan", nome: "Ewan", avatar: EWAN, dir: 0 },
        { x: 16, y: 4, id: "margaret", nome: "Margaret", avatar: MARGARET, dir: 1 },
        { x: 5, y: 6, id: "rankin", nome: "Dr. Rankin", avatar: RANKIN, dir: 2 }
      ]
    },

    mapaB: {
      sala: "cap09_b",
      linhas: [
        "##############",
        "#..qq....Gee.#",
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
      local: "📖 Gabinete do editor · o papel já pago",
      luz: { cor: "#e9dccb", alpha: 0.10 },
      pontos: [
        { x: 3, y: 3, id: "referencias", rotulo: "Mesa: a lista de fontes" },
        { x: 7, y: 5, id: "porta_of", rotulo: "Voltar à oficina" }
      ],
      npcs: [
        { x: 9, y: 2, id: "baird", nome: "Sr. Baird", avatar: BAIRD, dir: 0 }
      ]
    },
    portas: { porta_gab: "B", porta_of: "A" },

    achados: {
      ensaio: {
        falas: [
          "Na mesa de composição, o manuscrito: quatrocentas páginas sobre o escorbuto, história, teoria, casos. No meio de um capítulo, em poucas páginas, o ensaio: doze marinheiros, seis pares, seis remédios, e os dois de laranjas e limão de pé em seis dias.",
          "É o resultado que vale o livro. E o leitor precisa chegar a quase duzentas páginas para achá-lo."
        ],
        ev: "ensaio",
        prof: "Elementos textuais, Aula 09: introdução, desenvolvimento, conclusão, na ordem do IMRaD. O resultado principal enterrado no meio do desenvolvimento é o erro de estrutura mais caro que existe."
      },
      estrutura: {
        falas: [
          "No quadro do impressor, quatro perguntas em ordem: por que você estudou isto, como fez, o que achou, o que significa. É a ordem em que todo leitor pergunta.",
          "O manuscrito responde às quatro, espalhadas em trezentas páginas sem ordem. A estrutura ninguém decretou; ela venceu porque poupa o leitor."
        ],
        ev: "estrutura",
        prof: "IMRaD, Aula 09: uma convenção que ninguém decretou e que se firmou sozinha, porque responde às quatro perguntas do leitor na mesma ordem. Leonard Read: ordem que emerge da cooperação, não do decreto."
      },
      ewan: {
        falas: [
          { q: "ewan", t: "Eu componho o sumário como o autor mandou: capítulos por tema. História do escorbuto, teoria dos humores, casos observados, remédios. Nada diz onde está o experimento." },
          { q: "ewan", t: "Quem compra o livro e quer o remédio vai ler quatrocentas páginas para achar seis." },
          "O sumário existe para o leitor encontrar; este esconde."
        ],
        ev: "sumario",
        prof: "Elementos pré-textuais, Aula 09: folha de rosto, resumos e sumário ajudam a identificar e apresentar. A capa é externa. Um sumário que não aponta o achado principal falhou na única função que tem."
      },
      margaret: {
        falas: [
          { q: "margaret", t: "Reviso provas há vinte anos. Este manuscrito cita 'um médico holandês', 'um capitão', 'um autor antigo'. Nunca o nome inteiro, a obra, o ano." },
          { q: "margaret", t: "Se um leitor quiser conferir, não consegue. E crédito sem caminho é quase o mesmo que nenhum." },
          "Citar é dar crédito e dar caminho: o leitor precisa poder chegar à fonte."
        ],
        ev: "citacoes",
        prof: "Citações, Aula 09: direta, indireta, de citação, sempre com autor e ano. A citação existe para o leitor conferir. Sem nome, obra e ano, é boato erudito."
      },
      rankin: {
        bancada: {
          titulo: "Uma página para o Almirantado", conceito: "Resumo e estrutura do texto", aviso: "Pesos típicos de um artigo, do exemplo da Aula 09.", refs: ["Aula 09"],
          etapas: [
            { tipo: "escolher", instrucao: "O almirante vai ler só a primeira frase. Qual delas leva o achado?",
              pista: "quem, o que foi comparado e o que deu.",
              opcoes: [
                { t: "“O escorbuto aflige os marinheiros desde a Antiguidade, segundo muitos autores.”", retorno: "É verdade, e não diz nada do que você achou." },
                { t: "“Este tratado examina em detalhe as causas, a prevenção e a cura do mal.”", retorno: "Promete, e não entrega. O leitor ainda não sabe o que cura." },
                { t: "“De doze doentes em seis tratamentos, os dois que receberam laranja e limão melhoraram em seis dias.”", certo: true, retorno: "Isso. Método, comparação e resultado, numa frase só." }
              ] },
            { tipo: "regua", varia: { instrucao: "E se a discussão precisar de 6 páginas? Qual é a maior introdução?", pista: "6 páginas em 20 são 30%.", aceita: [13, 13], alvo: 13, linha: [6, "6 páginas"], antes: "Cabe, mas a introdução ainda pode crescer um pouco.", depois: "A introdução está comendo a discussão.", certo: "13%, ou 2,6 páginas. Uma página a mais de discussão sai inteira da introdução." }, instrucao: "O texto tem 20 páginas. Métodos levam 27% e resultados, 30%. Qual é a maior introdução que ainda deixa 5 páginas para a discussão?",
              pista: "5 páginas em 20 são 25%. Quanto sobra para a introdução?", rotulo: "Peso da introdução", un: "%", min: 8, max: 40, passo: 1, inicio: 35, casas: 0, aceita: [18, 18], alvo: 18,
              leitura: function (i) { return "introdução de " + w.Bancada.num(i) + "% → sobram " + w.Bancada.num(20 * (43-i) / 100, 1) + " páginas de discussão"; },
              desenhar: function (i) { return w.Bancada.grafico({ x: [8, 40], y: [0, 8], mx: [8, 16, 24, 32, 40], my: [0, 2, 4, 6, 8], ex: "peso da introdução (%)", ey: "páginas de discussão",
                f: function (v) { return 20 * (43-v) / 100; }, v: i, linhas: [{ y: 5, t: "5 páginas" }], alt: "Páginas de discussão por peso da introdução", leitura: this.leitura(i) }); },
              retorno: function (i) { return i > 18 ? "A introdução está comendo a discussão." : "Cabe, mas a introdução ainda pode crescer um pouco."; },
              certo: function () { return "18%, ou 3,6 páginas. A discussão recebe o que sobra: por isso se divide antes de escrever."; } }
          ],
          registro: function () { return "O achado vai na primeira frase: método, comparação e resultado. Introdução longa come a discussão."; }
        },
        falas: [
          { q: "rankin", t: "Eu trouxe o manuscrito de um colega cirurgião. Antes de entregar, escrevi numa página o que ele fez: objetivo, método, resultado, conclusão. Doze homens, seis remédios, laranjas e limão em seis dias." },
          { q: "rankin", t: "Essa página cabe na mesa do Almirantado. O tratado inteiro não cabe na mesa de ninguém." },
          "Um parágrafo com objetivo, método, resultado e conclusão: é isso que decide se alguém abre o livro."
        ],
        ev: "resumo",
        prof: "O resumo, Aula 09: um parágrafo com objetivo, método, resultados e conclusão, na sequência, em frases afirmativas. É a parte mais lida de qualquer trabalho, e a que decide se o resto será lido."
      },
      referencias: {
        bancada: {
          titulo: "O caminho até a fonte", conceito: "Citação e referência", aviso: "Referência real, do exemplo da Aula 09.", refs: ["Aula 09"],
          etapas: [
            { tipo: "escolher", instrucao: "Você quer conferir uma afirmação. Qual citação leva você até a fonte?",
              pista: "imagine-se na biblioteca, com só essa linha na mão.",
              opcoes: [
                { t: "SOLLACI, L. B.; PEREIRA, M. G. Journal of the Medical Library Association, Chicago, v. 92, n. 3, p. 364-367, jul. 2004.", certo: true, retorno: "Isso. Autores, revista, volume, páginas e ano. Falta só o título, e ainda assim você chega lá." },
                { t: "Segundo Sollaci e Pereira, em estudo muito citado sobre artigos médicos.", retorno: "Você sabe quem, e não sabe onde nem quando." },
                { t: "Journal of the Medical Library Association, vários números.", retorno: "São dezenas de números. Qual página de qual ano?" }
              ] },
            { tipo: "escolher", instrucao: "Você leu Silva, que cita um dado de Costa. Não achou o livro de Costa. Como cita?",
              pista: "diga ao leitor o que você leu de verdade.",
              opcoes: [
                { t: "Só Costa: o dado é dele", retorno: "Aí você diz que leu Costa, e não leu. Se Silva copiou errado, o erro vira seu." },
                { t: "Costa, citado por Silva", certo: true, retorno: "Isso. Crédito a quem mediu, e o caminho de quem você leu. É o apud." },
                { t: "Só Silva: foi o que você leu", retorno: "Assim o crédito de Costa some. O dado não é de Silva." }
              ] }
          ],
          registro: function () { return "Referência boa leva o leitor à fonte. Se não li o original, digo por quem o li: Costa, citado por Silva."; }
        },
        falas: [
          "Na mesa do editor, uma folha nova: as fontes do tratado em lista, por sobrenome, cada uma com obra, lugar e ano, sempre na mesma forma.",
          "Qualquer leitor acha o que o autor leu. É a lista que o manuscrito não tem."
        ],
        ev: "referencias",
        prof: "Referências, Aula 09: só entra na lista o que foi citado, e tudo o que foi citado entra na lista, na mesma forma. Hoje um gestor de referências faz isso em segundos; em 1753, uma folha bem feita já mudava o destino de um livro."
      }
    },

    decisor: { elenco: "baird", npc: "baird", cargo: "impressor e livreiro, editor do tratado", credibilidade: 3 },
    gate: {
      incompleto: "Você tem {n} de {total} evidências e quer que eu reorganize quatrocentas páginas já compostas? Volte com o caso inteiro.",
      pedeLaudo: "Antes de me pedir para desmontar a composição, organize: qual é a estrutura, onde vai o achado, como se cita.",
      posLaudo: "Está organizado. Agora me convença, porque o papel está pago e o autor quer o livro completo, do jeito que escreveu."
    },

    laudo: {
      retornos: {
        estrutura: { 1: "A ordem do seu pensamento não é a ordem de quem lê.", 2: "Sem método e resultado, a conclusão é só opinião." },
        lugar: { 1: "É onde ele está, e ninguém o encontra.", 2: "No apêndice vai o que apoia, e não o achado principal." },
        citacao: { 1: "Nome solto não leva a lugar nenhum. O leitor quer conferir.", 2: "Autoridade não substitui a fonte." }
      },
      sub: "A tríade da Aula 09: estrutura, lugar, citação.",
      niveis: [
        { chave: "estrutura", titulo: "A ESTRUTURA", sub: "a ordem das perguntas do leitor",
          opcoes: ["Problema, método, resultado e conclusão, nessa ordem, com o experimento em destaque",
                   "Tudo o que o autor pensou, na ordem em que pensou",
                   "Só a conclusão: o resto é enfeite"],
          correta: 0 },
        { chave: "lugar", titulo: "O LUGAR", sub: "onde o achado fica",
          opcoes: ["Um resumo no início e o experimento no primeiro capítulo",
                   "No meio do volume, onde o autor o pôs",
                   "Num apêndice, para quem tiver paciência"],
          correta: 0 },
        { chave: "citacao", titulo: "A CITAÇÃO", sub: "crédito e caminho",
          opcoes: ["Autor e ano no texto e lista final completa, na mesma forma",
                   "Nomes soltos, como o autor lembra",
                   "Sem citações: o autor é a autoridade"],
          correta: 0 }
      ],
      erro: "O caso não fecha. A estrutura segue a ordem das perguntas do leitor; o achado vai no início; a citação dá crédito e caminho."
    },

    objecoes: [
      { texto: "Um tratado sério tem de ser completo, não curto. Quatrocentas páginas são o peso da autoridade.",
        errado: "A objeção confunde volume com estrutura. Qual evidência mostra que o leitor quer a ordem certa e um parágrafo antes, não menos páginas?",
        respostas: [
          { ev: "estrutura", ganho: 20, reacao: "Ninguém pede menos páginas; pede-se ordem. Por que, como, o que achou, o que significa: a estrutura poupa o leitor e não tira uma linha do autor." },
          { ev: "resumo", ganho: 20, reacao: "E um parágrafo à frente, com objetivo, método, resultado e conclusão, decide se o Almirantado abre o livro. Sem ele, quatrocentas páginas pesam para o lado errado." }
        ] },
      { texto: "O leitor culto encontra o que precisa. Quem não acha não merece o remédio.",
        errado: "A objeção transfere o trabalho ao leitor. Qual evidência mostra que o achado está escondido e que o sumário não ajuda?",
        respostas: [
          { ev: "ensaio", ganho: 20, reacao: "O resultado que vale o livro está em poucas páginas no meio de um capítulo. Leitor culto ou não, ninguém procura o que não sabe que existe." },
          { ev: "sumario", ganho: 15, reacao: "E o sumário lista temas, não achados. O elemento que existe para encontrar está escondendo." }
        ] },
      { texto: "Lista de referências é enfeite de gente pedante. Quem cita 'um médico holandês' já disse o bastante.",
        errado: "A objeção nega o caminho até a fonte. Qual evidência mostra que a citação sem nome, obra e ano não permite conferir?",
        respostas: [
          { ev: "citacoes", ganho: 20, reacao: "Um médico holandês, um capitão, um autor antigo: crédito sem caminho. Quem quiser conferir não consegue, e ciência que não se confere não se acumula." },
          { ev: "referencias", ganho: 15, reacao: "A lista por autor, obra, lugar e ano, sempre na mesma forma, custa uma folha. E faz cada citação virar uma porta em vez de um boato." }
        ] }
    ],

    vitoria: {
      alternativa: "Baird refaz a composição: o experimento abre o primeiro capítulo, um parágrafo com objetivo, método, resultado e conclusão vai antes de tudo, o sumário aponta o achado e a lista de fontes fecha o volume. O Almirantado recebe a página certa. <b>Você não compôs uma linha</b>: quem decidia mudou de ideia porque a estrutura, o lugar e a citação estavam na mesa.",
      real: "James Lind fez em 20 de maio de 1747, a bordo do HMS Salisbury, o ensaio com doze marinheiros escorbúticos em seis pares e seis tratamentos; os dois que receberam duas laranjas e um limão por dia melhoraram em seis dias, um deles apto ao serviço. Publicou o Tratado sobre o Escorbuto em Edimburgo em 1753, um volume longo em que o ensaio ocupa poucas páginas, e o próprio Lind seguiu acreditando em causas múltiplas. O trabalho foi em grande parte ignorado; o Almirantado só adotou o suco de limão em 1795, depois da campanha de Gilbert Blane, quarenta e oito anos depois do ensaio. <b>O resultado existia, impresso; faltou a estrutura que o levasse a quem decide.</b>",
      refs: [6, 5, 3],
      fonte: "Lind, J. A Treatise of the Scurvy (Edinburgh, 1753); Bartholomew, M. James Lind's Treatise of the Scurvy (1753). Postgraduate Medical Journal (2002)."
    },
    derrota: {
      real: "O livro saiu como o autor escreveu, com o ensaio no meio de quatrocentas páginas, e foi em grande parte ignorado. Na história real o Almirantado só adotou o suco de limão em 1795, quarenta e oito anos depois do experimento, e o escorbuto seguiu matando marinheiros no intervalo.",
      refs: [6],
      fonte: "Bartholomew, M. James Lind's Treatise of the Scurvy (1753). Postgraduate Medical Journal (2002).",
      dica: "Ele confunde volume com autoridade. Comece pela ordem das quatro perguntas e pelo parágrafo do cirurgião, depois mostre o achado enterrado e o sumário mudo, e feche com as citações sem caminho."
    }
  });
})(window);
