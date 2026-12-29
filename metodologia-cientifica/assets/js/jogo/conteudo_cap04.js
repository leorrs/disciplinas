/* ============================================================
   Chrono Método — conteudo_cap04.js
   Capítulo 4 (Aula 04): porto de Lyttelton, Nova Zelândia,
   novembro de 1910, o último porto da expedição Terra Nova antes
   do gelo. Missão: convencer o chefe do estado-maior a refazer o
   plano com folga, depósito na latitude planejada, transporte
   reserva e data de retorno, o plano B que a história não teve.
   NPCs fictícios; Scott, Amundsen e a história real ficam no
   cartão e no epílogo (refs da Aula 04).
   ============================================================ */
(function (w) {
  "use strict";

  var ALDRIDGE = { sprite: "pb_pargeter", corpo: "A", pele: 0, cabelo: { estilo: 2, cor: 6 }, mobilidade: "pe", roupa: "uniforme", barba: true };
  var FRANK = { sprite: "mc_frank", corpo: "A", pele: 1, cabelo: { estilo: 3, cor: 2 }, mobilidade: "pe", roupa: "macacao" };
  var MARY = { sprite: "mc_mary", corpo: "B", pele: 0, cabelo: { estilo: 6, cor: 3 }, mobilidade: "pe", roupa: "vestido" };
  var HARALD = { sprite: "mc_harald", corpo: "A", pele: 0, cabelo: { estilo: 2, cor: 4 }, mobilidade: "pe", roupa: "campo", barba: true };

  w.Capitulo.montar({
    id: "cap04", aula: 4,
    titulo: "Capítulo 4: o plano da Terra Nova",
    epoca: "Porto de Lyttelton · Nova Zelândia · novembro de 1910",
    conceitoChave: "etapas, dependências, folgas e plano B",
    viagem: { ano: 1910, lugar: "LYTTELTON", detalhe: "novembro · o último porto antes do gelo" },
    kit: "Cronograma PERT e mapa de riscos",
    cartao: {
      titulo: "O ÚLTIMO PORTO",
      sub: "Lyttelton · Nova Zelândia · novembro de 1910 · três dias antes de zarpar para o gelo",
      texto: "A expedição britânica ao polo sul tem navio, base planejada, dezenove pôneis, três trenós a motor e um plano " +
             "de cinco etapas sem folga. Em Melbourne chegou um telegrama: um norueguês com cães vai para o mesmo lugar. " +
             "O capitão reescreveu o plano três vezes, cada vez com mais objetivos e menos margem. O comitê de Londres " +
             "aprovou tudo.",
      botao: "Entrar em 1910 ▶",
      citacao: { texto: "A ação humana é comportamento intencional.",
                 autor: "Ludwig von Mises, Ação Humana (1949)" }
    },
    elenco: {
      aldridge: { nome: "Capitão Aldridge", tag: "chefe do estado-maior da expedição", av: ALDRIDGE },
      frank: { nome: "Frank", tag: "mecânico dos trenós a motor", av: FRANK },
      mary: { nome: "Mary", tag: "secretária da expedição", av: MARY },
      harald: { nome: "Harald", tag: "condutor de cães", av: HARALD }
    },
    chegada: [
      "Você está no cais de Lyttelton. O navio zarpa em três dias para o gelo, com um plano de cinco etapas aprovado em Londres e nenhuma folga escrita.",
      "Seis evidências entre o cais e a cabine do capitão. Aula 04 na veia: etapas e dependências, caminho crítico, três tempos para cada estimativa, recursos viáveis e um plano B para cada risco. Quem decide é o chefe do estado-maior, e ele acha que folga é fraqueza."
    ],

    ev: {
      etapas: { nome: "A sequência: navio, base, depósitos, marcha, retorno", conceito: "Os elementos do plano: etapas em sequência lógica",
        sec: "sec-elementos", secTitulo: "Os elementos do plano",
        texto: "O plano em uma página: navegar até o gelo, montar a base, lançar depósitos até o outono, invernar, marchar ao polo na primavera e voltar antes do inverno. Cinco etapas, cada uma dependendo da anterior. Nenhuma tem folga escrita ao lado." },
      dependencia: { nome: "O que depende do quê: sem depósito não há retorno", conceito: "Dependências e caminho crítico",
        sec: "sec-cronograma", secTitulo: "Cronograma realista",
        texto: "O mapa da Barreira com os depósitos planejados até o paralelo oitenta. A marcha de volta depende de cada depósito estar onde o plano diz, com ração e óleo. Sem depósito na latitude certa não há retorno: é a etapa que, se atrasar ou encurtar, atrasa e encurta tudo." },
      trenos: { nome: "Os trenós a motor que falharam nos testes", conceito: "Risco alto, impacto alto, sem plano B",
        sec: "sec-riscos", secTitulo: "Gestão de riscos do projeto",
        texto: "Três trenós a motor, a aposta tecnológica do transporte. Nos testes na Noruega e nos Alpes, as esteiras quebraram e os motores travaram no frio. O plano conta com eles para o primeiro trecho e não diz o que fazer se falharem." },
      poneis: { nome: "Pôneis na neve: o recurso errado para o terreno", conceito: "Recursos e viabilidade em cinco dimensões",
        sec: "sec-recursos", secTitulo: "Recursos e viabilidade",
        texto: "Dezenove pôneis comprados para puxar carga. Suam, afundam na neve mole e comem forragem que pesa mais do que a carga que puxam. A expedição anterior perdeu quase todos. Recurso disponível não é recurso viável." },
      pert: { nome: "Três tempos para a marcha: otimista, provável, pessimista", conceito: "Estimativa PERT e onde fica a folga",
        sec: "sec-pert", secTitulo: "Simulador: estimativa PERT de duração",
        texto: "Um cálculo a lápis: a marcha ao polo e volta em 144 dias se tudo der certo, 150 no cenário normal, 170 se der tudo errado. A média ponderada dá cerca de 152, e a distância entre otimista e pessimista mostra onde a folga tem de ficar: na volta." },
      telegrama: { nome: "O telegrama de Amundsen e a data de retorno que não existe", conceito: "Escopo: decidir o que entra e declarar o que fica de fora",
        sec: "sec-escopo", secTitulo: "Delimitar o escopo",
        texto: "'Peço licença para informar que o Fram segue para a Antártida.' Um rival com cães e sem ciência a fazer. A tentação é correr. O plano não tem data de retorno fixa nem diz o que fica de fora se a corrida entrar no escopo." }
    },

    mapaA: {
      sala: "cap04_a",
      linhas: [
        "######################",
        "#..qq....mm....mm....#",
        "#....................#",
        "#..ggg.........ggg...#",
        "#....................#",
        "#....................#",
        "#..ggg.........ggg...#",
        "#.........pp.........#",
        "######################"
      ],
      legenda: {
        ".": { tile: "asfalto" }, "#": { tile: "parede", solido: true },
        q: { tile: "quadro", solido: true }, m: { tile: "mesa", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 10, y: 4 },
      local: "⚓ Cais de Lyttelton · a Terra Nova carregando · novembro de 1910",
      luz: { cor: "#cfe3ff", alpha: 0.10 },
      pontos: [
        { x: 3, y: 1, id: "etapas", rotulo: "Quadro: o plano em uma página" },
        { x: 9, y: 1, id: "dependencia", rotulo: "Mesa: o mapa dos depósitos" },
        { x: 15, y: 1, id: "pert", rotulo: "Mesa: três tempos a lápis" },
        { x: 4, y: 3, id: "trenos", rotulo: "Os trenós a motor encaixotados" },
        { x: 10, y: 7, id: "porta_cab", rotulo: "Cabine do capitão" }
      ],
      npcs: [
        { x: 7, y: 3, id: "frank", nome: "Frank", avatar: FRANK, dir: 1 },
        { x: 18, y: 5, id: "harald", nome: "Harald", avatar: HARALD, dir: 1 }
      ]
    },

    mapaB: {
      sala: "cap04_b",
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
      local: "🛳️ Cabine do capitão · o plano reescrito três vezes",
      luz: { cor: "#e9dccb", alpha: 0.10 },
      pontos: [
        { x: 3, y: 3, id: "telegrama", rotulo: "Mesa: o telegrama de Melbourne" },
        { x: 7, y: 5, id: "porta_cais", rotulo: "Voltar ao cais" }
      ],
      npcs: [
        { x: 9, y: 2, id: "aldridge", nome: "Capitão Aldridge", avatar: ALDRIDGE, dir: 0 },
        { x: 10, y: 4, id: "mary", nome: "Mary", avatar: MARY, dir: 1 }
      ]
    },
    portas: { porta_cab: "B", porta_cais: "A" },

    achados: {
      etapas: {
        falas: [
          "No quadro, o plano em uma página: navegar até o gelo, montar a base, lançar depósitos até o outono, invernar, marchar ao polo na primavera e voltar antes do inverno.",
          "Cinco etapas, cada uma dependendo da anterior. Nenhuma tem folga escrita ao lado."
        ],
        ev: "etapas",
        prof: "Os elementos do plano, Aula 04: etapas em sequência lógica. Falta o que a aula pede junto: marcos verificáveis e folga onde a incerteza é maior."
      },
      dependencia: {
        bancada: {
          titulo: "Quem atrasa quem", conceito: "Caminho crítico", aviso: "Miniprojeto da Aula 04, e não o mapa da expedição.", refs: ["Aula 04"],
          etapas: [
            { tipo: "escolher", desenho: function () { return w.Bancada.rede(); }, instrucao: "D só começa quando B e C terminam. Quanto tempo leva o projeto inteiro?",
              pista: "some cada caminho. O mais longo manda.",
              opcoes: [
                { t: "7 semanas", retorno: "Esse é o caminho por C. Quando C termina, B ainda está correndo." },
                { t: "10 semanas", retorno: "Aí você somou B e C. Elas correm ao mesmo tempo." },
                { t: "9 semanas", certo: true, retorno: "Isso. A, B e D: 2 + 3 + 4. É o caminho crítico." }
              ] },
            { tipo: "escolher", desenho: function () { return w.Bancada.rede(); }, instrucao: "A etapa C atrasa uma semana. O que acontece com o prazo?",
              pista: "C leva 1 semana, e B leva 3.",
              opcoes: [
                { t: "Nada: C tem duas semanas de folga", certo: true, retorno: "Isso. C pode atrasar até duas semanas. B, nenhuma. Na expedição, os depósitos são como B." },
                { t: "Atrasa uma semana, como qualquer etapa", retorno: "C termina duas semanas antes de B. Uma semana de atraso cabe nessa sobra." },
                { t: "Atrasa duas semanas, por causa de D", retorno: "D espera B de qualquer jeito, e B termina depois de C." }
              ] }
          ],
          registro: function () { return "O caminho mais longo define o prazo. Fora dele há folga; nele, não. Os depósitos e a volta estão no caminho crítico."; }
        },
        falas: [
          "Na mesa, o mapa da Barreira com os depósitos planejados até o paralelo oitenta. A marcha de volta depende de cada depósito estar onde o plano diz, com ração e óleo suficientes.",
          "Sem depósito na latitude certa, não há retorno: é a etapa que, se atrasar ou encurtar, atrasa e encurta tudo."
        ],
        ev: "dependencia",
        prof: "Dependências e caminho crítico, Aula 04: a sequência de etapas que determina a duração mínima. Aqui o caminho crítico passa pelo depósito, e ele não pode ficar aquém."
      },
      trenos: {
        falas: [
          "Três trenós a motor encaixotados, a aposta tecnológica do transporte. Nos testes na Noruega e nos Alpes, as esteiras quebraram e os motores travaram no frio.",
          { q: "frank", t: "Eu consertei o que deu. No gelo de verdade, a quinze graus abaixo de zero, eu não garanto nada. E ninguém me perguntou o que fazer se pararem." }
        ],
        ev: "trenos",
        prof: "Risco de alta probabilidade e alto impacto sem plano B, Aula 04. A matriz de riscos existe para isto: perguntar antes o que se faz se der errado."
      },
      frank: {
        falas: [
          { q: "frank", t: "Os motores são novos demais para o frio. Óleo engrossa, esteira quebra. Eu disse isso em Londres." },
          { q: "frank", t: "Se eles pararem no primeiro trecho, alguém vai puxar a carga no braço. Isso não está em nenhum papel." }
        ]
      },
      harald: {
        falas: [
          { q: "harald", t: "Pôneis? Na neve mole eles afundam até o peito e suam, e o suor congela. Cães comem foca; pônei come forragem, que pesa mais do que ele puxa." },
          { q: "harald", t: "A outra expedição perdeu quase todos os pôneis. Compraram dezenove de novo. Recurso à mão não é recurso que serve." },
          "Recurso disponível não é o mesmo que recurso viável. A viabilidade se avalia antes, em cinco dimensões."
        ],
        ev: "poneis",
        prof: "Recursos e viabilidade, Aula 04: técnica, temporal, financeira, ética, logística. Um recurso que consome mais do que entrega derruba a viabilidade inteira do transporte."
      },
      pert: {
        bancada: {
          titulo: "Quantos dias de comida levar", conceito: "Estimativa PERT", quando: "depois", aviso: "Conta do PERT com os três tempos do caderno. Supõe curva normal.", refs: ["Aula 04"],
          etapas: [
            { tipo: "prever", instrucao: "Marcha de 144 dias se tudo der certo, 150 no mais provável e 170 no pior caso. Com comida para 150 dias, a chance de ela bastar é:",
              opcoes: [ { t: "quase certa", volta: "A média é de 152 dias: 150 fica abaixo dela." }, { t: "menos da metade", certo: true }, { t: "uns 80%", volta: "São uns 30%: a média já passa de 150 dias." } ], depois: "O pior caso puxa a média para 152 dias. Veja na régua." },
            { tipo: "regua", varia: { instrucao: "E se você aceitar 80% de chance de a comida bastar? Quantos dias, no mínimo?", pista: "suba até cruzar a linha de 80%.", aceita: [156, 156], alvo: 156, linha: [80, "80%"], antes: "Ainda não chega a 80%.", depois: "Passa de 80%. Ache o mínimo.", certo: "156 dias. Quatro dias a menos de carga, e o risco de faltar sobe de 4% para 20%." }, instrucao: "Para quantos dias levar comida, no mínimo, e ter pelo menos 95% de chance de ela bastar?",
              pista: "a média é 152,3 dias, e o desvio, 4,3. Suba até cruzar a linha.", rotulo: "Dias de comida", un: "dias", min: 144, max: 170, passo: 1, inicio: 150, casas: 0, aceita: [160, 160], alvo: 160,
              leitura: function (L) { return w.Bancada.num(L) + " dias → " + w.Bancada.num(100 * w.Bancada.fi((L-914 / 6) / (26 / 6))) + "% de chance de bastar"; },
              desenhar: function (L) { return w.Bancada.grafico({ x: [144, 170], y: [0, 100], mx: [144, 150, 156, 162, 168], my: [0, 25, 50, 75, 100], ex: "dias de comida", ey: "chance de bastar (%)",
                f: function (v) { return 100 * w.Bancada.fi((v-914 / 6) / (26 / 6)); }, v: L, linhas: [{ y: 95, t: "95%" }], alt: "Chance de a comida bastar por dias levados", leitura: this.leitura(L) }); },
              retorno: function (L) { return L < 160 ? "Ainda não chega a 95%." : "Passa de 95%, mas cada dia a mais é peso no trenó. Ache o mínimo."; },
              certo: function () { return "160 dias: dez a mais que o cenário mais provável. Essa folga é parte do plano, e não sobra."; } }
          ],
          registro: function () { return "Média de 152 dias, desvio de 4,3. Para 95% de chance, comida para 160 dias. A folga entra no plano."; }
        },
        falas: [
          "Na segunda mesa, um cálculo a lápis: a marcha ao polo e volta em 144 dias se tudo der certo, 150 no cenário normal, 170 se der tudo errado.",
          "A média ponderada, otimista mais quatro vezes o provável mais pessimista, sobre seis, dá cerca de 152 dias. E a distância entre 144 e 170 mostra onde a incerteza mora: na volta."
        ],
        ev: "pert",
        prof: "PERT, Aula 04: três estimativas em vez de um chute, e o desvio diz onde concentrar a folga. Etapa incerta sem folga é cronograma ingênuo."
      },
      telegrama: {
        falas: [
          "Na mesa do capitão, o telegrama recebido em Melbourne: 'Peço licença para informar que o Fram segue para a Antártida.' Amundsen, com cães, sem ciência a fazer.",
          "A tentação é correr. E o plano não tem data de retorno fixa nem diz o que fica de fora se a corrida entrar no escopo."
        ],
        ev: "telegrama",
        prof: "Escopo, Aula 04: decidir o que entra e o que fica de fora, e declarar. Corrida e ciência no mesmo plano, sem data de retorno, é escopo gigante: largo e raso."
      },
      mary: {
        falas: [
          { q: "mary", t: "O capitão reescreveu o plano três vezes desde Melbourne. A cada versão, menos folga e mais objetivos." },
          { q: "mary", t: "Ninguém quer ser quem diz 'volte nesta data'. Mas alguém tem de dizer." }
        ]
      }
    },

    decisor: { elenco: "aldridge", npc: "aldridge", cargo: "chefe do estado-maior da expedição", credibilidade: 3 },
    gate: {
      incompleto: "Você tem {n} de {total} evidências e quer que eu refaça o plano de uma expedição já embarcada? Volte com o caso inteiro.",
      pedeLaudo: "Antes de me pedir folga, organize: quais são as etapas e as dependências, qual é o caminho crítico, qual é o plano B.",
      posLaudo: "Está organizado. Agora me convença, porque o navio zarpa em três dias e o comitê de Londres já aprovou este plano."
    },

    laudo: {
      retornos: {
        etapas: { 1: "Data final sem etapas não mostra onde o atraso aparece.", 2: "Isso é uma meta de corrida, e não uma sequência de etapas." },
        critico: { 1: "O navio importa, mas a volta depende de outra coisa. Veja o mapa da Barreira.", 2: "A marcha de volta espera os depósitos. Não dá para fazer em paralelo." },
        planob: { 1: "Eles falharam nos testes. Plano B não pode ser o plano A.", 2: "Na Barreira não há de onde tirar comida na hora." }
      },
      sub: "A tríade da Aula 04: etapas, caminho crítico, plano B.",
      niveis: [
        { chave: "etapas", titulo: "AS ETAPAS", sub: "em sequência, com dependências e marcos",
          opcoes: ["Lista de etapas com dependências e marcos verificáveis",
                   "Uma data final e boa vontade",
                   "Chegar ao polo antes de Amundsen"],
          correta: 0 },
        { chave: "critico", titulo: "O CAMINHO CRÍTICO", sub: "a sequência que manda no prazo",
          opcoes: ["Os depósitos e a marcha de volta: atraso ali atrasa tudo",
                   "O gargalo é o navio",
                   "Não há gargalo, tudo pode acontecer em paralelo"],
          correta: 0 },
        { chave: "planob", titulo: "O PLANO B", sub: "a resposta escrita ao risco",
          opcoes: ["Depósito na latitude planejada, folga de ração e óleo, data de retorno fixa e transporte reserva",
                   "Confiar nos trenós a motor",
                   "Decidir na hora, conforme o tempo"],
          correta: 0 }
      ],
      erro: "O caso não fecha. As etapas têm dependências e marcos; o caminho crítico é a sequência que manda no prazo; o plano B é a resposta escrita ao risco."
    },

    objecoes: [
      { texto: "Folga é desperdício. A temporada é curta, cada dia parado é ração comida à toa.",
        errado: "A objeção confunde folga com atraso. Qual evidência mostra, com números, onde a incerteza exige folga?",
        respostas: [
          { ev: "pert", ganho: 20, reacao: "Três tempos, não um chute: 144, 150 e 170 dias. O desvio diz onde a folga vai, e é na volta. Folga ali é ração que salva, não que se come à toa." },
          { ev: "etapas", ganho: 15, reacao: "Cinco etapas dependentes e nenhuma folga escrita. Etapa incerta sem folga não é otimismo, é ingenuidade." }
        ] },
      { texto: "Os trenós a motor resolvem o transporte. É a tecnologia mais moderna da Europa.",
        errado: "A objeção aposta num recurso sem plano B. Qual evidência mostra o risco desse recurso e do outro?",
        respostas: [
          { ev: "trenos", ganho: 20, reacao: "Quebraram nos testes e ninguém escreveu o que fazer se pararem. Risco alto, impacto alto, sem plano B: o pior quadrante da matriz." },
          { ev: "poneis", ganho: 15, reacao: "E o transporte reserva são pôneis que afundam e comem mais do que puxam. Dois recursos inviáveis não fazem um viável." }
        ] },
      { texto: "Uma data de retorno fixa é covardia. Chegaremos ao polo, e antes do norueguês.",
        errado: "A objeção é sobre escopo e caminho crítico. Qual evidência mostra que a volta depende de coisas que não são coragem?",
        respostas: [
          { ev: "dependencia", ganho: 20, reacao: "A volta depende de cada depósito estar na latitude certa, com ração e óleo. Coragem não enche depósito; o caminho crítico passa por ele." },
          { ev: "telegrama", ganho: 20, reacao: "O telegrama mudou o escopo sem ninguém decidir. Corrida e ciência no mesmo plano, sem data de retorno, é escopo gigante. Declare o que fica de fora." }
        ] }
    ],

    vitoria: {
      alternativa: "Aldridge reescreve o plano na cabine: depósito principal na latitude planejada, custe o que custar aos pôneis; ração e óleo com folga na volta; data de retorno fixa marcada no quadro; e os cães como transporte reserva desde o primeiro dia. <b>Você não puxou trenó nenhum</b>: quem decidia mudou de ideia porque as etapas, o caminho crítico e o plano B estavam na mesa.",
      real: "A Terra Nova zarpou de Cardiff em 15 de junho de 1910; em Melbourne, em outubro, Scott recebeu o telegrama de Amundsen. Um trenó a motor afundou no desembarque e os outros dois pararam depois de cerca de 80 quilômetros. Em fevereiro de 1911 o depósito One Ton foi deixado a 79°29'S, mais de 50 quilômetros aquém do paralelo oitenta planejado, porque os pôneis não aguentavam seguir. O grupo polar chegou ao polo em 17 de janeiro de 1912, 34 dias depois de Amundsen, e os cinco morreram na volta; Scott, Wilson e Bowers em 29 de março de 1912, a cerca de 18 quilômetros do One Ton. A expedição trouxe mais de duas mil amostras científicas. <b>O plano tinha etapas, mas não tinha folga onde a incerteza era maior.</b>",
      refs: [5, 7, 9],
      fonte: "Scott, R. F. Scott's Last Expedition (diários, 1913); Fiennes, R. Captain Scott (2003); Scott Polar Research Institute, Terra Nova Expedition."
    },
    derrota: {
      real: "O plano seguiu como estava, e a história real seguiu com ele: depósito aquém do planejado, trenós parados, pôneis abatidos, o polo alcançado em 17 de janeiro de 1912 e a morte dos cinco na volta, a poucos quilômetros do depósito que ficou aquém.",
      refs: [7],
      fonte: "Fiennes, R. Captain Scott (2003).",
      dica: "Ele acha que folga é fraqueza. Comece pelos três tempos da marcha, mostre os dois recursos inviáveis, e feche com o caminho crítico e o escopo que o telegrama mudou."
    }
  });
})(window);
