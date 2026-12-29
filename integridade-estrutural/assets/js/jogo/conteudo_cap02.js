/* ============================================================
   Chrono Prognóstico — conteudo_cap02.js
   Capítulo 2 (Aula 02): Boston, North End, janeiro de 1919, na
   véspera do rompimento do tanque de melaço. Missão: convencer o
   gerente a esvaziar o tanque antes da carga nova chegar.
   NPCs fictícios representativos; epílogo factual (refs Aula 02).
   ============================================================ */
(function (w) {
  "use strict";

  var HALE = { sprite: "fig_bruni", corpo: "A", pele: 1, cabelo: { estilo: 5, cor: 5 }, mobilidade: "pe", roupa: "terno" };
  var MARA = { sprite: "fig_mara", corpo: "B", pele: 2, cabelo: { estilo: 3, cor: 1 }, mobilidade: "pe", roupa: "uniforme" };
  var SEAN = { sprite: "fig_sean", corpo: "A", pele: 0, cabelo: { estilo: 1, cor: 3 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var IRIS = { sprite: "fig_iris", corpo: "B", pele: 4, cabelo: { estilo: 6, cor: 0 }, mobilidade: "pe", roupa: "jaleco", oculos: true };

  /* K_I = Y·σ·√(π·a), com as entradas do cenário da Aula 02 (Y = 1,12 e σ = 150 MPa); a em mm. */
  function kI(a) { return 1.12 * 150 * Math.sqrt(Math.PI * a / 1000); }

  w.Capitulo.montar({
    id: "cap02", aula: 2,
    titulo: "Capítulo 2: o tanque que vazava e foi pintado",
    epoca: "North End · Boston · janeiro de 1919",
    conceitoChave: "mecânica da fratura: tenacidade, defeito e tamanho crítico",
    viagem: { ano: 1919, lugar: "BOSTON, MASSACHUSETTS", detalhe: "janeiro · frio de duas semanas e uma carga quente a caminho" },
    kit: "Régua de tamanho crítico",
    cartao: {
      titulo: "PÁTIO DA COMPANHIA DE ÁLCOOL",
      sub: "North End · janeiro de 1919 · o tanque cheio, com carga nova a caminho",
      texto: "Um tanque de 15 metros de altura e 27 de diâmetro guarda milhões de litros de melaço " +
             "num bairro operário, encostado na rua. Ele vaza desde que foi construído e alguém " +
             "resolveu isso pintando-o de marrom. Uma carga nova, quente, chega amanhã de manhã. " +
             "Você tem uma tarde para esvaziá-lo.",
      botao: "Entrar em 1919 ▶"
    },
    elenco: {
      hale: { nome: "Sr. Hale", tag: "gerência da companhia", av: HALE },
      mara: { nome: "Mara", tag: "escrituração e recebimento", av: MARA },
      sean: { nome: "Sean", tag: "caldeireiro do pátio", av: SEAN },
      iris: { nome: "Iris", tag: "laboratório da fundição vizinha", av: IRIS }
    },
    chegada: [
      "Frio de rachar há duas semanas. O tanque está quase cheio e o pátio inteiro cheira a doce e a ferro.",
      "Seis evidências. A tese é simples de dizer e difícil de vender em 1919: este tanque não tem margem nenhuma. Você leva a conta da Aula 02 no bolso, e ela diz quanto."
    ],

    ev: {
      parede: { nome: "A parede é fina demais", conceito: "Capacidade abaixo da demanda",
        texto: "A chapa tem 0,67 polegada na base e 0,31 no topo, algo como 17 e 8 milímetros. Refazendo a conta de tensão de aro pela coluna de melaço, mesmo pelos critérios de projeto de juntas rebitadas da época, o tanque está pelo menos 50% fino demais e as tensões admissíveis são ultrapassadas." },
      vazamento: { nome: "O vazamento crônico, e a tinta marrom", conceito: "Sinal tratado como incômodo",
        texto: "O tanque vaza desde o primeiro enchimento, pelas juntas rebitadas. A solução adotada foi pintá-lo de marrom, da cor do melaço, para que o escorrimento deixasse de aparecer. Os moradores recolhem o que escorre em latas. O sinal continua lá: o que sumiu foi a visibilidade dele." },
      rebite: { nome: "O furo de rebite junto à escotilha", conceito: "Concentrador de tensão", laudo: "cap02_rebite",
        texto: "Perto da escotilha de inspeção, na região de maior tensão de aro, há uma fileira de furos de rebite puncionados. Cada furo eleva a tensão local para várias vezes a média da chapa, e a borda puncionada já vem encruada e com microtrincas. É onde uma trinca começa sem que ninguém a coloque lá." },
      frio: { nome: "O aço na temperatura mais baixa do ano", conceito: "Temperatura de transição", laudo: "cap02_frio",
        texto: "Faz duas semanas de frio severo. O aço estrutural da época, com alto teor de enxofre e fósforo, tem temperatura de transição alta: nesse frio ele deixa de se comportar como material dúctil e passa a romper de forma frágil, sem aviso e sem deformação prévia. Pela conta da Aula 02, na avaliação FAD com o cenário do aço frio: tensão de aro de 150 MPa, Y = 1,12 e tenacidade de 30 MPa·√m dão um tamanho crítico de cerca de 10 mm; com o aço morno, de 85 MPa·√m, seriam cerca de 81 mm. Uma trinca de 8 mm no furo de rebite ainda fica dentro da curva, com margem de só 1,05, menor que a incerteza da tenacidade." },
      teste: { nome: "O tanque nunca foi ensaiado cheio de água", conceito: "Prova de integridade não feita",
        texto: "Antes de entrar em serviço, o tanque foi enchido apenas com alguns centímetros de água. Um ensaio hidrostático completo teria carregado a estrutura inteira em condição controlada, com água que não mata ninguém quando escorre, e teria mostrado tudo o que hoje é suposição." },
      carga: { nome: "A carga quente que chega amanhã", conceito: "Demanda máxima na pior condição",
        texto: "O manifesto do porto anuncia a chegada de melaço quente para completar o tanque na manhã seguinte. O produto quente entra por cima, aumenta a coluna e aquece o conteúdo, enquanto a chapa continua na temperatura do ar. Máxima demanda e mínima tenacidade no mesmo instante." }
    },

    mapaA: {
      sala: "cap02_a",
      linhas: [
        "tttttttttttttttttttttttt",
        "t..qq......CC......cc..t",
        "t......................t",
        "t..CCCCCCCCCCCCCCCC....t",
        "t..CCCCCCCCCCCCCCCC....t",
        "t......................t",
        "t..mm....mm....mm..gg..t",
        "t......................t",
        "t....................p.t",
        "tttttttttttttttttttttttt"
      ],
      legenda: {
        ".": { tile: "terra" }, t: { tile: "parede_tijolo", solido: true },
        C: { tile: "casco", solido: true }, m: { tile: "mesa", solido: true },
        q: { tile: "quadro", solido: true }, c: { tile: "console", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "🛢️ Pátio do tanque · North End · jan/1919",
      luz: { cor: "#9fb0c4", alpha: 0.18 },
      pontos: [
        { x: 8, y: 3, id: "parede", rotulo: "Costado do tanque" },
        { x: 16, y: 4, id: "rebite", rotulo: "Escotilha de inspeção" },
        { x: 3, y: 1, id: "teste", rotulo: "Livro de obra" },
        { x: 19, y: 1, id: "carga", rotulo: "Manifesto do porto" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Escritório da gerência" }
      ],
      npcs: [
        { x: 4, y: 5, id: "sean", nome: "Sean", avatar: SEAN, dir: 0 },
        { x: 10, y: 5, id: "iris", nome: "Iris", avatar: IRIS, dir: 0 },
        { x: 15, y: 5, id: "mara", nome: "Mara", avatar: MARA, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap02_b",
      linhas: [
        "############",
        "#..qq...gg.#",
        "#..........#",
        "#...mmm....#",
        "#...mmm....#",
        "#.....p....#",
        "############"
      ],
      legenda: {
        ".": { tile: "mesa_madeira" }, "#": { tile: "parede", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 8, y: 4 },
      local: "🏛️ Escritório da gerência · Boston",
      luz: { cor: "#ffe0b0", alpha: 0.12 },
      pontos: [{ x: 6, y: 5, id: "porta_patio", rotulo: "Voltar ao pátio" }],
      npcs: [{ x: 4, y: 2, id: "hale", nome: "Sr. Hale", avatar: HALE, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_patio: "A" },

    achados: {
      parede: {
        ev: "parede",
        falas: ["Encostando no costado dá para ver a diferença de chapa entre a base e o topo, e medir com o paquímetro no bocal aberto.",
                "Base: 0,67 polegada. Topo: 0,31. Refazendo a tensão de aro pela coluna de melaço, o número não fecha nem com o critério de projeto que existe hoje, em 1919."],
        prof: "Note o que acabou de acontecer: você não precisou de mecânica da fratura para descobrir isso. Bastou a conta de resistência dos materiais que já existia. Havia margem negativa desde o dia da montagem."
      },
      rebite: {
        ev: "rebite",
        bancada: {
          titulo: "A escotilha, de perto", conceito: "Concentração de tensão",
          aviso: "Imagem ilustrativa gerada para o curso; não é foto do tanque de 1919.",
          refs: ["MAYVILLE (2014-2015)", "Aula 02"],
          etapas: [
            { tipo: "marcar", img: "cap02_escotilha.webp", larg: [1200, 570], zoom: [300, 300, 568, 270],
              alt: "Parte de baixo da escotilha rebitada",
              descr: "Parte de baixo de uma escotilha oval: anel de aço com rebites em volta da abertura escura.",
              instrucao: "Marque o ponto desta escotilha que você mandaria inspecionar primeiro.",
              pista: "olhe os rebites de baixo, agora mais perto, e procure uma linha que não acompanha nenhuma peça.",
              fora: "Aqui a chapa está lisa. Procure algo que não faça parte da montagem.",
              regioes: [
                { id: "trinca", x: 545, y: 434, l: 230, a: 56, nome: "linha fina que sai do rebite", certo: true,
                  retorno: "Indicação linear, compatível com trinca: sai do rebite e corta a chapa sem acompanhar nenhuma borda da montagem." },
                { id: "rebite_viz", x: 807, y: 432, r: 48, nome: "rebite inferior direito",
                  retorno: "Todo furo de rebite concentra tensão, e este também merece exame. Mas há outro em que o dano já aparece." },
                { id: "rebite_esq", x: 204, y: 370, r: 46, nome: "rebite à esquerda",
                  retorno: "Todo furo de rebite concentra tensão, e este também merece exame. Mas há outro em que o dano já aparece." },
                { id: "rebite_dir", x: 1023, y: 370, r: 46, nome: "rebite à direita",
                  retorno: "Todo furo de rebite concentra tensão, e este também merece exame. Mas há outro em que o dano já aparece." },
                { id: "aro", x: 610, y: 296, l: 760, a: 90, nome: "aro interno da abertura",
                  retorno: "Essa linha acompanha a borda da peça: é o encontro do aro com o anel, não um dano." },
                { id: "vao", x: 610, y: 110, l: 800, a: 230, nome: "abertura escura",
                  retorno: "Este é o vão da escotilha. A tensão está na chapa em volta dele." }
              ] },
            { tipo: "escolher", instrucao: "Se for trinca, por que ela nasceria logo ali?",
              pista: "pense no que o furo faz com a tensão que já existe na chapa.",
              opcoes: [
                { t: "O melaço fica retido no rebite e afina a chapa em volta", retorno: "Nada no pátio aponta perda de espessura junto ao rebite. O que se vê é uma linha fina, e não uma área gasta." },
                { t: "O furo concentra a tensão, e a borda puncionada pode ter microtrincas", certo: true,
                  retorno: "Isso. O furo eleva a tensão local, e a borda puncionada pode oferecer a trinca inicial. As duas coisas estão no mesmo lugar." },
                { t: "O rebite aperta a chapa e cria ali uma carga que não existia", retorno: "O furo não cria carga: ele concentra a que a coluna de melaço já produz na chapa." }
              ] },
            { tipo: "escolher", img: "cap02_escotilha.webp", larg: [1200, 570], alt: "A mesma escotilha",
              instrucao: "O que esta foto, sozinha, permite escrever no laudo?",
              pista: "procure uma escala na imagem. E pense no que a superfície não mostra.",
              opcoes: [
                { t: "Que o tanque rompe amanhã", retorno: "Uma foto mostra um sinal. Para falar de ruptura é preciso o tamanho da trinca, a tensão e a tenacidade do aço." },
                { t: "O tamanho e a profundidade da trinca", retorno: "Não há escala na foto, e a superfície não mostra a profundidade. Isso exige medição." },
                { t: "Que há uma indicação no furo, a ser medida", certo: true,
                  retorno: "Exato. A foto localiza; quem dá o tamanho é a medição, e quem diz se ele é aceitável é a conta." }
              ] }
          ],
          registro: function (r) {
            return (r[0].ok ? "Localizei uma indicação linear no furo de rebite" : "Precisei de ajuda para localizar a indicação linear no furo de rebite") +
                   ". Falta medir: a foto não tem escala nem mostra a profundidade.";
          }
        },
        falas: ["Junto à escotilha, na faixa de maior tensão, uma fileira de furos de rebite. Passando o dedo na borda, ela é irregular, esmagada.",
                "Foram puncionados, não brocados. A borda sai encruada e cheia de microtrincas, e é ali que a tensão local chega a várias vezes a média da chapa."],
        prof: "Concentrador de tensão não inventa carga: concentra a que já existe. Numa chapa que já está no limite, um furo puncionado num canto de escotilha é o começo pronto de uma trinca."
      },
      teste: {
        ev: "teste",
        falas: ["O livro de obra registra o enchimento inicial: alguns centímetros de água, o suficiente para ver se escorria pelo fundo.",
                "Nunca houve enchimento completo com água antes do produto. A primeira vez que a estrutura recebeu carga total foi com melaço, e com o bairro em volta."],
        prof: "Teste hidrostático é prova de integridade, não formalidade. Ele carrega a estrutura inteira com um fluido que, se sair, molha o chão. Pular esse ensaio transfere a prova para o dia da operação, com as pessoas do lado."
      },
      sean: {
        ev: "vazamento",
        falas: [{ q: "sean", t: "Ele vaza desde o primeiro dia. Escorre pelas costuras, principalmente quando está cheio." },
                { q: "sean", t: "Mandaram pintar de marrom, da cor do melaço. Ficou bom: não aparece mais. O pessoal do bairro vem com lata recolher o que pinga." }],
        prof: "Esta é a frase do capítulo. Vazamento crônico é evidência estrutural, e a resposta foi tornar a evidência invisível. Nada mudou na chapa, mudou só o que se enxergava dela."
      },
      iris: {
        ev: "frio",
        bancada: {
          quando: "depois",
          titulo: "O aço no frio", conceito: "Tenacidade e tamanho crítico da trinca",
          aviso: "Imagem ilustrativa gerada para o curso; não é ensaio do aço do tanque.",
          refs: ["ASM Handbook, v. 12", "Aula 02"],
          etapas: [
            { tipo: "marcar", img: "cap02_charpy.webp", larg: [1200, 543],
              alt: "Faces de fratura de dois corpos de prova, lado a lado",
              descr: "Recorte das faces de fratura de dois corpos de prova. À esquerda, superfície brilhante, plana e granulada. À direita, superfície fosca e fibrosa, com bordas deformadas.",
              instrucao: "Faces de fratura de dois corpos de prova do mesmo aço: um rompido no verão, acima da transição, e outro hoje, abaixo dela. Marque o de hoje.",
              pista: "o aço frio rompe com pouca deformação. Compare as laterais das duas faces.",
              fora: "Toque em uma das duas peças.",
              regioes: [
                { id: "fragil", x: 297, y: 271, l: 594, a: 543, nome: "peça da esquerda, brilhante e granulada", certo: true,
                  retorno: "Brilhante, plana, com pouca deformação nas laterais: fratura frágil. É o comportamento deste aço no frio." },
                { id: "ductil", x: 903, y: 271, l: 594, a: 543, nome: "peça da direita, fosca e fibrosa",
                  retorno: "Fosca, fibrosa e com a borda repuxada: este aço deformou antes de romper. É a fratura dúctil, do verão." }
              ] },
            { tipo: "regua", varia: { instrucao: "Suponha que, num dia mais ameno, a tenacidade deste aço suba para 40 MPa·√m. Qual é o tamanho crítico agora?", pista: "é onde a curva encontra a linha dos 40.", aceita: [17.95, 18.15], alvo: 18, linha: [40, "tenacidade: 40"], antes: "K ainda está abaixo da tenacidade. O crítico é maior.", depois: "K já passou da tenacidade. O crítico é menor.", certo: "Cerca de 18 mm. Um terço a mais de tenacidade levou o tamanho crítico de 10 para 18 mm: ele cresce com o quadrado da tenacidade." }, instrucao: "Com o aço frio, a tenacidade é 30 MPa·√m, e a tensão, 150 MPa. Leve o cursor até o tamanho crítico da trinca.",
              aviso: "Conta da Aula 02: K = Y·σ·√(π·a), com Y = 1,12 e σ = 150 MPa.",
              rotulo: "Tamanho da trinca (a)", un: "mm", min: 1, max: 20, passo: 0.1, inicio: 2, casas: 1, aceita: [10.05, 10.25], alvo: 10.2,
              pista: "o tamanho crítico é aquele em que a curva encontra a linha dos 30.",
              leitura: function (a) { return "a = " + w.Bancada.num(a, 1) + " mm → K = " + w.Bancada.num(kI(a), 1) + " MPa·√m"; },
              desenhar: function (a) {
                return w.Bancada.grafico({ x: [0, 20], y: [0, 50], mx: [0, 5, 10, 15, 20], my: [0, 10, 20, 30, 40, 50],
                  ex: "tamanho da trinca, a (mm)", ey: "K (MPa·√m)", f: kI, v: a, linhas: [{ y: 30, t: "tenacidade no frio: 30" }],
                  alt: "Curva de K contra o tamanho da trinca, com a linha da tenacidade em 30", leitura: this.leitura(a) });
              },
              retorno: function (a) {
                return kI(a) < 30 ? "Com esse tamanho, K ainda está abaixo da tenacidade. O crítico é maior."
                                  : "Com esse tamanho, K já passou da tenacidade: a chapa teria rompido antes. O crítico é menor.";
              },
              certo: function () { return "Cerca de 10 mm. Com o aço morno, de 85 MPa·√m, a mesma conta daria cerca de 81 mm. A chapa é a mesma; o frio mudou o defeito que ela tolera."; } },
            { tipo: "escolher", instrucao: "Suponha uma trinca de 8 mm no furo. Pela curva FAD da Aula 02, que também conta o escoamento, a margem é 1,05. O que isso autoriza?",
              pista: "compare a folga de 5% com a incerteza da própria tenacidade.",
              opcoes: [
                { t: "Operar: 8 mm é menor que o crítico, de 10 mm", retorno: "A conta fecha por 5%, e a tenacidade desse aço não é conhecida com essa precisão. Folga menor que a incerteza não é folga." },
                { t: "Afirmar no laudo que o tanque rompe hoje", retorno: "Com 1,05, a avaliação ainda cai dentro da curva. Ela não prova a ruptura; mostra que não há margem para confiar." },
                { t: "Não libera: a folga é menor que a incerteza da tenacidade", certo: true,
                  retorno: "É isso. O laudo não precisa provar que vai romper, precisa mostrar que não há margem para garantir que não rompe." }
              ] }
          ],
          registro: function (r) {
            return "Na régua, registrei tamanho crítico de " + w.Bancada.num(r[1].valor, 1) + " mm com o aço frio" +
                   (r[1].ok ? "." : " (com ajuda).") + " Uma trinca de 8 mm não deixa margem confiável.";
          }
        },
        falas: [{ q: "iris", t: "Eu ensaio aço da fundição ao lado. Com esse frio, os corpos de prova quebram de um jeito diferente: sem estricção, sem aviso, a superfície fica cristalina." },
                { q: "iris", t: "É a mesma família de aço do costado desse tanque. Alto enxofre, alto fósforo. Em dia de verão ele entorta; em dia de janeiro, ele estala." }],
        prof: "Temperatura de transição. O comportamento está aí, no laboratório da esquina, e ela acabou de descrever para você. Com a tenacidade do dia frio, a conta da Aula 02 encolhe o defeito tolerável para o tamanho de um furo de rebite."
      },
      mara: {
        falas: [{ q: "mara", t: "Amanhã cedo chega carga do porto para completar. É melaço quente, vem direto do navio." },
                { q: "mara", t: "Se eu recusar a carga, a companhia paga sobreestadia e o senhor Hale me pergunta por quê. E eu não sei responder com o que você me disse até agora." }]
      },
      carga: {
        ev: "carga",
        falas: ["O manifesto do porto está pregado no barracão: carga de melaço quente prevista para a manhã seguinte, para completar o tanque.",
                "O produto entra por cima, aumenta a coluna e aquece o conteúdo. A chapa, essa, continua na temperatura do ar de janeiro."],
        prof: "Máxima demanda e mínima tenacidade no mesmo instante. É a combinação que decide o dia do acidente, e ela quase nunca é coincidência: é o calendário de operação encontrando o inverno."
      }
    },

    decisor: { npc: "hale", elenco: "hale", cargo: "gerência da companhia" },
    gate: {
      incompleto: "Você entra no meu escritório com {n} de {total} observações e quer que eu jogue fora uma fortuna em produto? Volte com o pátio inteiro.",
      pedeLaudo: "Primeiro a espinha: o que ameaça o tanque, o que revelaria isso a tempo, e o que se faz com a informação. Nesta ordem, e sem rodeios.",
      posLaudo: "Fratura frágil a partir de um furo de rebite, prova hidrostática, e esvaziar. Prossiga. E saiba que eu tenho um contrato de entrega assinado."
    },
    laudo: {
      dano: ["Corrosão interna do costado pelo melaço, reduzindo a espessura ao longo dos anos",
             "Fratura frágil a partir de um defeito no furo de rebite, com o aço abaixo da temperatura de transição e a parede fina demais",
             "Recalque das fundações provocando ovalização do costado"],
      deteccao: ["Inspeção visual externa do costado e das costuras",
                 "Ensaio hidrostático completo com água, que carrega a estrutura inteira em condição controlada",
                 "Medição de temperatura do produto na entrada"],
      decisao: ["Manter cheio e reforçar as costuras que vazam com calafate",
                "Aceitar a carga e reduzir o nível depois da entrega",
                "Esvaziar o tanque antes da carga chegar e só devolvê-lo ao serviço depois de prova hidrostática e reforço"],
      corretas: { dano: 1, deteccao: 1, decisao: 2 },
      retornos: {
        dano: ["O caderno traz chapa fina de projeto, furo puncionado e frio. Nenhuma evidência fala de espessura perdida por corrosão.", "",
               "Nenhuma evidência do pátio fala da fundação. Volte ao que você viu na chapa e no aço."],
        deteccao: ["O vazamento está à vista há anos e foi coberto com tinta. Olhar por fora não testa se a estrutura aguenta a carga.", "",
                   "A temperatura do produto não diz nada sobre defeito na chapa. O que nunca foi feito neste tanque?"],
        decisao: ["Calafetar tira o vazamento de vista e deixa a chapa igual, como fez a tinta marrom.",
                  "A carga quente chega com a chapa gelada: é justamente a pior combinação. Depois da entrega é tarde.", ""]
      }
    },

    objecoes: [
      { texto: "Esse tanque está de pé há quatro anos, cheio, no meio da cidade. Se fosse fraco já teria caído.",
        errado: "Quatro anos descrevem o que ainda não aconteceu. Que evidências mostram que a margem nunca existiu?",
        respostas: [
          { ev: "parede", ganho: 25, reacao: "Metade da espessura que o próprio critério pede... Isso é grave e eu não posso fingir que não ouvi." },
          { ev: "teste", ganho: 20, reacao: "E nunca enchemos com água antes. Então nunca provamos nada; só operamos e deu certo. Continue." }
        ] },
      { texto: "Vaza um pouco, sim. Todo tanque rebitado vaza. Isso é manutenção, não engenharia.",
        errado: "Ele está classificando uma evidência estrutural como serviço predial. Que evidências mostram o que o vazamento significa?",
        respostas: [
          { ev: "vazamento", ganho: 25, reacao: "Nós pintamos de marrom para não aparecer. Dito assim em voz alta soa muito pior do que pareceu na hora." },
          { ev: "rebite", ganho: 20, reacao: "E vaza pelas costuras, que é justamente onde os furos puncionados estão. Prossiga." }
        ] },
      { texto: "A carga chega amanhã com contrato assinado. Recusar custa multa, atraso e a reputação da companhia.",
        errado: "A pergunta certa é o que o amanhã tem de diferente. Que evidências mostram por que amanhã é o pior dia possível?",
        respostas: [
          { ev: "frio", ganho: 20, reacao: "O aço estala em vez de entortar, com esse frio. Eu não sabia que a temperatura mudava o comportamento do material." },
          { ev: "carga", ganho: 25, reacao: "Coluna mais alta, produto quente, chapa gelada. Chega. Esvazie o tanque, eu assumo a multa." }
        ] }
    ],

    vitoria: {
      alternativa: "Hale recusa a carga e manda esvaziar o tanque naquela tarde, com a companhia pagando sobreestadia e ouvindo da diretoria por semanas. Na primavera o tanque é enchido de água para prova, e falha na prova: o costado abre junto à escotilha, molha o pátio e não mata ninguém. A estrutura é refeita com chapa mais grossa, furos brocados e aço de melhor qualidade, e o bairro nunca fica sabendo do que escapou.",
      real: "Em 15 de janeiro de 1919, no North End de Boston, o tanque rompeu e liberou cerca de 2,3 milhões de galões de melaço numa onda que atravessou o bairro: 21 pessoas morreram e cerca de 150 ficaram feridas. A parede tinha 0,67 polegada na base e 0,31 no topo. A revisão moderna do caso concluiu que a estrutura era pelo menos 50% fina demais, mesmo pelos critérios de juntas rebitadas de 1913, e que as tensões admissíveis eram ultrapassadas. O tanque vazava desde o início e havia sido pintado de marrom. O inquérito de Hugh Ogden, de 1920 a 1925, já rejeitara a tese de sabotagem defendida pela empresa; foi a revisão de Ronald Mayville, apresentada em 2015, que fechou o caso com as ferramentas da mecânica da fratura.",
      refs: ["OGDEN, H., inquérito sobre o rompimento do tanque de melaço (1920-1925)",
             "MAYVILLE, R. (2015), revisão estrutural do caso",
             "Referências da Aula 02 do pack"],
      laudo: "cap02_fratura"
    },
    derrota: {
      real: "Hale agradece, manda calafetar as costuras e recebe a carga. Em 15 de janeiro de 1919 o tanque rompe: 21 mortos, cerca de 150 feridos, e uma onda de melaço atravessando o North End. A parede era pelo menos 50% fina demais pelos critérios da própria época, o tanque vazava desde o primeiro enchimento e havia sido pintado da cor do produto. A evidência estava toda no pátio; faltou entrar na ordem certa.",
      refs: ["Inquérito Ogden (1920-1925)", "MAYVILLE, R. (2015)", "Referências da Aula 02 do pack"],
      laudo: "cap02_fratura",
      dica: "Contra os quatro anos de pé, use a espessura e a ausência de prova hidrostática. Contra o vazamento tratado como manutenção, use a tinta marrom e os furos puncionados. Contra o contrato, use o frio e a carga quente chegando junta."
    }
  });
})(window);
