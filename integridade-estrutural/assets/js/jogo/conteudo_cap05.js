/* ============================================================
   Chrono Prognóstico — conteudo_cap05.js
   Capítulo 5 (Aula 05): base aérea de Nellis, dezembro de 1969, na
   véspera do voo de ensaio em que um caça perdeu a asa. Missão:
   convencer o comando do programa a inspecionar a ferragem de
   articulação antes do voo, contra uma filosofia que não prevê
   procurar defeito. NPCs fictícios; epílogo factual (refs Aula 05).
   ============================================================ */
(function (w) {
  "use strict";

  var KANE = { sprite: "fig_kane", corpo: "A", pele: 0, cabelo: { estilo: 5, cor: 5 }, mobilidade: "pe", roupa: "uniforme" };
  var DORA = { sprite: "fig_dora", corpo: "B", pele: 2, cabelo: { estilo: 6, cor: 1 }, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var VITO = { sprite: "fig_vito", corpo: "A", pele: 1, cabelo: { estilo: 1, cor: 3 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var AMY = { sprite: "fig_lucia", corpo: "B", pele: 3, cabelo: { estilo: 2, cor: 0 }, mobilidade: "pe", roupa: "uniforme" };

  /* Lei de Paris integrada, com o exemplo da Aula 05: Δσ = 120 MPa, Y = 1,12, C = 3e-12, m = 3,
     crítico de 25 mm e 50 mil ciclos por ano. Devolve os anos de a0 (mm) até o crítico. */
  function anos(a0) {
    var k = 3e-12 * Math.pow(1.12 * 120 * Math.sqrt(Math.PI), 3);
    return 2 * (Math.pow(a0 / 1000, -0.5) - Math.pow(0.025, -0.5)) / k / 50000;
  }
  /* tamanho crítico em mm, com os dados da régua da Aula 02 */
  function critico(k) { return Math.pow(k / (1.12 * 150), 2) / Math.PI * 1000; }
  function tempo(a0) {
    var t = anos(a0);
    return t >= 1 ? w.Bancada.num(t, 1) + " anos" : "cerca de " + Math.round(12 * t) + " meses";
  }

  w.Capitulo.montar({
    id: "cap05", aula: 5,
    titulo: "Capítulo 5: a peça que ninguém procurou",
    epoca: "Base de Nellis · Nevada · dezembro de 1969",
    conceitoChave: "tolerância ao dano: intervalo calculado a partir do crescimento",
    viagem: { ano: 1969, lugar: "NELLIS, NEVADA", detalhe: "dezembro · ensaio operacional de foguetes marcado para amanhã" },
    kit: "Tabela de tamanho detectável",
    cartao: {
      titulo: "HANGAR DO ESQUADRÃO DE ENSAIOS",
      sub: "dezembro de 1969 · aeronave com 107 horas de célula, voo de ensaio amanhã",
      texto: "Um caça de asa de geometria variável está pronto para um ensaio operacional de foguetes. " +
             "A aeronave tem 107 horas de célula: é praticamente nova. O programa foi certificado " +
             "pela filosofia de vida segura, que calcula quanto dura uma peça SEM DEFEITO e não " +
             "prevê procurar defeito nenhum. Você tem esta noite.",
      botao: "Entrar em 1969 ▶"
    },
    elenco: {
      kane: { nome: "Cel. Kane", tag: "comando do programa de ensaios", av: KANE },
      dora: { nome: "Dora", tag: "engenharia de estruturas do fabricante", av: DORA },
      vito: { nome: "Vito", tag: "chefe de manutenção do esquadrão", av: VITO },
      amy: { nome: "Amy", tag: "operações de voo", av: AMY }
    },
    chegada: [
      "Hangar quente, aeronave preparada, tripulação escalada. Ninguém está procurando problema, porque a filosofia adotada diz que não há o que procurar.",
      "Seis evidências. E aqui está a dificuldade deste capítulo: nenhuma conta do programa está errada. O erro está na pergunta que ninguém fez."
    ],

    ev: {
      filosofia: { nome: "Vida segura: a premissa de peça perfeita", conceito: "A pergunta que não foi feita",
        texto: "A certificação da estrutura seguiu a filosofia de vida segura: ensaia-se a peça, aplica-se um fator e declara-se uma vida em horas. A conta responde corretamente a uma pergunta, que é quanto dura uma peça sem defeito. Ela não responde, e nem pretende responder, o que acontece se a peça já vier com um defeito de fabricação." },
      ferragem: { nome: "A ferragem de articulação da asa", conceito: "Item sem redundância",
        texto: "A asa de geometria variável se prende à fuselagem por uma ferragem de aço de alta resistência. Não há caminho alternativo de carga: se essa peça falhar, a asa se separa. É a definição de item crítico, e é a última peça onde uma premissa otimista deveria ser aceita." },
      defeito: { nome: "O defeito de fabricação, de 23 milímetros", conceito: "Defeito de origem, não de serviço",
        texto: "No relatório de fabricação de um lote de ferragens há registro de indicações grandes na região de forjamento, com cerca de 23 milímetros. Não é uma microtrinca: é um defeito visível em radiografia, que nasceu na fábrica e nunca foi procurado porque o programa não previa procurar. Pela conta da Aula 05, no integrador de Paris do exemplo da aula (Δσ de 120 MPa, Y = 1,12, C = 3 × 10⁻¹², m = 3 e 50 mil ciclos por ano): de 2 a 25 mm, a trinca leva cerca de 790 mil ciclos, perto de 16 anos, e o fator 2 dá intervalo de 8 anos, com duas inspeções antes do crítico. De 23 a 25 mm, na mesma régua, são só cerca de 13 mil ciclos, três meses. Um defeito que nasce com 23 mm começa onde a régua termina: não cabe inspeção nenhuma entre o detectável e o crítico." },
      tenacidade: { nome: "Aço de alta resistência, tenacidade baixa", conceito: "Tamanho crítico pequeno",
        texto: "O aço escolhido para a ferragem é de altíssima resistência, o que permite peças menores e mais leves. O preço é tenacidade baixa: com um defeito de 23 milímetros nesse material, o tamanho crítico é alcançado sob tensões muito abaixo do limite de projeto." },
      horas: { nome: "107 horas de célula", conceito: "Idade não é margem",
        texto: "A aeronave voou 107 horas desde nova. Para a filosofia de vida segura, isso é uma fração desprezível da vida declarada, e por isso a estrutura é tratada como se estivesse intocada. Com um defeito grande de origem, 107 horas foram tempo suficiente para ele crescer o bastante." },
      carga: { nome: "O perfil do ensaio de amanhã", conceito: "Metade da carga limite basta",
        texto: "O ensaio operacional de foguetes prevê manobras a cerca de 3,5 g, menos da metade do fator de carga limite de projeto. Do ponto de vista do envelope de voo, é um voo tranquilo. Do ponto de vista da ferragem com um defeito de 23 milímetros, é carga de sobra." }
    },

    mapaA: {
      sala: "cap05_a",
      linhas: [
        "hhhhhhhhhhhhhhhhhhhhhhhh",
        "h..qq......GG......cc..h",
        "h......................h",
        "h..AAAAAAAAAAAAAAAA....h",
        "h..AAAAAAAAAAAAAAAA....h",
        "h......................h",
        "h..mm....mm....mm..gg..h",
        "h......................h",
        "h....................p.h",
        "hhhhhhhhhhhhhhhhhhhhhhhh"
      ],
      legenda: {
        ".": { tile: "piso_epoxi" }, h: { tile: "aco_chapa", solido: true },
        A: { tile: "casco", solido: true }, G: { tile: "grua", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        c: { tile: "console", solido: true }, g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "✈️ Hangar do esquadrão · Nellis · dez/1969",
      luz: { cor: "#e0d4b8", alpha: 0.13 },
      pontos: [
        { x: 8, y: 3, id: "ferragem", rotulo: "Ferragem de articulação" },
        { x: 16, y: 4, id: "defeito", rotulo: "Radiografias de fabricação" },
        { x: 3, y: 1, id: "filosofia", rotulo: "Memorial de certificação" },
        { x: 19, y: 1, id: "carga", rotulo: "Perfil do ensaio de amanhã" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Sala do comando" }
      ],
      npcs: [
        { x: 4, y: 5, id: "dora", nome: "Dora", avatar: DORA, dir: 0 },
        { x: 10, y: 5, id: "vito", nome: "Vito", avatar: VITO, dir: 0 },
        { x: 15, y: 5, id: "amy", nome: "Amy", avatar: AMY, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap05_b",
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
        ".": { tile: "tapete" }, "#": { tile: "parede", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 8, y: 4 },
      local: "🏛️ Sala do comando do programa · Nellis",
      luz: { cor: "#ffe4bd", alpha: 0.10 },
      pontos: [{ x: 6, y: 5, id: "porta_hangar", rotulo: "Voltar ao hangar" }],
      npcs: [{ x: 4, y: 2, id: "kane", nome: "Cel. Kane", avatar: KANE, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_hangar: "A" },

    achados: {
      ferragem: {
        ev: "ferragem",
        falas: ["A ferragem que prende a asa à fuselagem é uma peça de aço maciça, escura, bem acabada.",
                "Não há segundo caminho de carga. Se ela abrir, a asa vai junto, e não existe procedimento de emergência para isso."],
        prof: "Item sem redundância. Toda vez que você encontrar um, pare e pergunte: que premissa está sustentando a segurança dele? Porque é a única coisa que está."
      },
      filosofia: {
        ev: "filosofia",
        falas: ["O memorial de certificação da estrutura é impecável: ensaios, fatores, vida declarada em horas, tudo revisado e assinado.",
                "Em nenhuma página aparece a hipótese de a peça sair da fábrica com um defeito. Não por descuido: a filosofia adotada simplesmente não faz essa pergunta."],
        prof: "É o caso mais puro do curso. Nenhuma conta está errada. Todas respondem corretamente à pergunta que foi feita, e a pergunta que faltava nunca chegou à revisão porque revisão confere resposta, não pergunta."
      },
      defeito: {
        ev: "defeito",
        bancada: {
          titulo: "A peça e a régua", conceito: "Defeito inicial e vida até a falha",
          aviso: "Imagem ilustrativa gerada para o curso; não é a ferragem do acidente.",
          refs: ["NLR-TP-2002-521", "Aula 05"],
          etapas: [
            { tipo: "escolher", img: "cap05_ferragem.webp", larg: [1200, 675],
              alt: "Ferragem de aço forjada e usinada sobre uma bancada",
              descr: "Ferragem de aço com um furo grande, usinada e limpa, sobre uma bancada. Nenhuma marca visível na face de cima.",
              instrucao: "A ferragem saiu da fábrica assim. O que a foto permite afirmar?",
              pista: "pense nas faces que a câmera não alcança e no interior da peça.",
              opcoes: [
                { t: "A peça não tem defeito: a superfície está limpa e uniforme", retorno: "Não ver não é o mesmo que não haver. A foto não alcança a face de baixo nem o interior." },
                { t: "Não aparece defeito nesta vista; o resto não foi examinado", certo: true,
                  retorno: "Certo. A foto só responde pela face que mostra. O resto pede outro ensaio." },
                { t: "A peça é nova, então ainda não houve tempo de surgir defeito", retorno: "Defeito de fabricação já nasce com a peça. Ser nova não a protege dele." }
              ] },
            { tipo: "prever", instrucao: "O relatório do lote registra uma indicação de 23 mm. No exemplo da Aula 05, a trinca leva 16 anos para ir de 2 a 25 mm, o crítico. E se ela já nascer com 23 mm?",
              aviso: "Régua do exemplo da Aula 05; não é a vida da ferragem real.",
              depois: "Previsão guardada. Confira na régua.",
              opcoes: [
                { t: "Quase os mesmos 16 anos", volta: "Quase todo esse tempo se gasta com a trinca ainda pequena." },
                { t: "Pouco mais de um ano, na proporção dos 2 mm que faltam", volta: "A trinca acelera: os últimos milímetros passam mais rápido." },
                { t: "Poucos meses", certo: true }
              ] },
            { tipo: "regua", varia: { instrucao: "A próxima inspeção é daqui a 4 anos. Qual é a maior trinca inicial, na régua, que ainda dá esse tempo?", pista: "procure onde a curva fica logo acima dos 4 anos.", aceita: [9, 9], alvo: 9, linha: [4, "4 anos"], antes: "Dá tempo de sobra. Aumente a trinca.", depois: "Chega ao crítico antes da próxima inspeção.", certo: "9 mm. O ensaio precisa achar trinca bem menor que os 25 mm do crítico." }, instrucao: "Leve o tamanho inicial até os 23 mm do relatório e registre.",
              aviso: "Régua do exemplo da Aula 05 (Δσ = 120 MPa, crítico de 25 mm); não é a vida da ferragem real.",
              rotulo: "Tamanho inicial da trinca", un: "mm", min: 2, max: 24, passo: 0.5, inicio: 2, casas: 1, aceita: [23, 23], alvo: 23,
              pista: "o relatório de fabricação registra 23 mm.",
              leitura: function (a) { return w.Bancada.num(a, 1) + " mm → " + tempo(a) + " até o crítico"; },
              desenhar: function (a) {
                return w.Bancada.grafico({ x: [2, 25], y: [0, 18], mx: [2, 5, 10, 15, 20, 25], my: [0, 4, 8, 12, 16],
                  ex: "tamanho inicial da trinca (mm)", ey: "anos até o crítico", f: anos, v: a,
                  alt: "Curva dos anos até o crítico contra o tamanho inicial da trinca", leitura: this.leitura(a) });
              },
              retorno: function (a) { return "Com " + w.Bancada.num(a, 1) + " mm o tempo é outro. Use o tamanho que está no relatório de fabricação."; },
              certo: function (a, res) {
                return "A régua mostra " +
                  "cerca de três meses. A trinca cresce cada vez mais rápido, e quase todo o tempo se gasta enquanto ela é pequena.";
              } },
            { tipo: "escolher", instrucao: "O que isso muda no plano de inspeção?",
              aviso: "Régua do exemplo da Aula 05; não é a vida da ferragem real.",
              pista: "a inspeção precisa caber entre o tamanho detectável e o crítico.",
              opcoes: [
                { t: "Nada: a vida segura já cobre a peça", retorno: "A vida segura foi calculada sem contar com este defeito inicial. A premissa caiu, e a vida calculada caiu junto." },
                { t: "Basta incluir a peça na inspeção a cada 7,9 anos", retorno: "Os 7,9 anos, com fator 2, valem para quem encontra a trinca com 2 mm. Com 23 mm, a primeira inspeção chegaria tarde." },
                { t: "É preciso procurar o defeito antes de voar", certo: true,
                  retorno: "Exato. No exemplo, de 23 a 25 mm sobram cerca de três meses. O defeito de origem se procura antes de a peça entrar em serviço." }
              ] }
          ],
          registro: function (r) {
            return "Previ que o tempo com 23 mm seria " + ["quase igual", "de pouco mais de um ano", "de poucos meses"][r[1].previu] +
                   "; a régua da aula mostrou cerca de três meses.";
          }
        },
        falas: ["No arquivo de fabricação, radiografias de um lote de ferragens. Numa delas, uma indicação alongada na região forjada.",
                "Medindo na régua da chapa: cerca de 23 milímetros. Não é uma microtrinca, é um defeito que qualquer inspetor veria se estivesse procurando."],
        prof: "Vinte e três milímetros. Isso não escapou de um ensaio ruim: nunca houve ensaio, porque o programa não previa. Defeito não procurado não é defeito ausente."
      },
      dora: {
        ev: "tenacidade",
        /* retomada espaçada do capítulo 2: a_c varia com o quadrado da tenacidade */
        bancada: {
          quando: "depois",
          titulo: "Do tanque para a asa", conceito: "Tenacidade e tamanho crítico da trinca",
          aviso: "Régua da Aula 02 (Y = 1,12 e σ = 150 MPa); não são os dados da ferragem real.",
          refs: ["Aula 02"],
          etapas: [
            { tipo: "regua", varia: { instrucao: "E que tenacidade deixa o crítico mais perto de 20 mm, o dobro?", pista: "dobrar o tamanho não pede dobrar a tenacidade.", aceita: [42, 42], alvo: 42, linha: [20, "20 mm"], antes: "O crítico ainda é menor que 20 mm. Suba a tenacidade.", depois: "Passou: o crítico já é maior que 20 mm.", certo: "Cerca de 42: 40% a mais de tenacidade dobram o tamanho crítico." }, instrucao: "No exemplo da Aula 02, com tenacidade 30, o tamanho crítico era de cerca de 10 mm. Mude a tenacidade até ele cair para um quarto disso.",
              rotulo: "Tenacidade do aço", un: "MPa·√m", min: 10, max: 60, passo: 1, inicio: 30, casas: 0, aceita: [15, 15], alvo: 15,
              pista: "a tenacidade entra ao quadrado na conta do tamanho crítico.",
              leitura: function (k) { return "tenacidade " + w.Bancada.num(k) + " → crítico de " + w.Bancada.num(critico(k), 1) + " mm"; },
              desenhar: function (k) {
                return w.Bancada.grafico({ x: [0, 60], y: [0, 45], mx: [0, 15, 30, 45, 60], my: [0, 10, 20, 30, 40],
                  ex: "tenacidade (MPa·√m)", ey: "tamanho crítico (mm)", f: critico, v: k,
                  alt: "Curva do tamanho crítico contra a tenacidade, que sobe com o quadrado", leitura: this.leitura(k) });
              },
              retorno: function (k) { return critico(k) > critico(15) ? "O crítico ainda é maior que um quarto de 10 mm. Desça a tenacidade." : "Passou: o crítico já é menor que um quarto de 10 mm."; },
              certo: function () { return "Metade da tenacidade, um quarto do tamanho crítico: cerca de 2,5 mm. O tamanho crítico varia com o quadrado da tenacidade."; } }
          ],
          registro: function (r) {
            return (r[0].deprimeira ? "Achei de primeira" : "Achei depois de tentar") + ": com metade da tenacidade, o tamanho crítico cai para um quarto.";
          }
        },
        falas: [{ q: "dora", t: "O aço da ferragem é de altíssima resistência. É o que permite a peça ser pequena e leve, e é por isso que foi escolhido." },
                { q: "dora", t: "O preço é a tenacidade. Com um defeito grande nesse material, o tamanho crítico chega com tensão bem abaixo do limite de projeto." },
                { q: "dora", t: "Eu levantei isso internamente e a resposta foi que a peça é certificada por vida segura, então defeito não entra na conta. Tecnicamente correto, e é o que me incomoda." }],
        prof: "Alta resistência compra peso e cobra tenacidade. Quando você vê esse par, procure imediatamente o tamanho crítico: em material assim, ele é pequeno, e um defeito de fabricação grande já pode estar do lado errado."
      },
      vito: {
        ev: "horas",
        falas: [{ q: "vito", t: "Esse avião tem 107 horas de célula. É praticamente novo, saiu da fábrica esse ano." },
                { q: "vito", t: "Eu trato aeronave nova como aeronave nova. Inspeção estrutural pesada só lá na frente, e é o que o manual manda." }],
        prof: "Idade não é margem quando o defeito veio de origem. Cento e sete horas é quase nada para uma peça perfeita, e é tempo de sobra para uma peça que começou com 23 milímetros de trinca."
      },
      amy: {
        falas: [{ q: "amy", t: "O ensaio de amanhã está com tripulação escalada, alvo reservado e janela de tempo negociada há semanas." },
                { q: "amy", t: "Adiar significa desmontar tudo e refazer a fila. Eu preciso de uma razão que caiba num parágrafo." }]
      },
      carga: {
        ev: "carga",
        falas: ["No perfil do ensaio, as manobras previstas chegam a cerca de 3,5 g. O fator de carga limite de projeto é mais que o dobro disso.",
                "Do ponto de vista do envelope, é um voo confortável. É exatamente por isso que ninguém está preocupado."],
        prof: "Metade da carga limite. Se a peça falhar aí, não é a manobra que está errada: é a capacidade que já não existe. Guarde essa distinção, ela decide muitos capítulos."
      }
    },

    decisor: { npc: "kane", elenco: "kane", cargo: "comando do programa de ensaios" },
    gate: {
      incompleto: "Você quer que eu cancele um ensaio com {n} de {total} observações? Volte com o hangar inteiro.",
      pedeLaudo: "A espinha primeiro: o que ameaça a estrutura, o que revelaria isso a tempo, e o que se faz com a informação. Sem isso não há cancelamento.",
      posLaudo: "Defeito de fabricação numa ferragem sem redundância, radiografia, e não voar antes. Continue, e seja rápido."
    },
    laudo: {
      dano: ["Fadiga normal de serviço acumulada nas 107 horas de célula",
             "Defeito de fabricação de cerca de 23 mm na ferragem de articulação, crescendo por fadiga até a fratura por sobrecarga",
             "Corrosão sob tensão na ferragem por exposição ao ambiente desértico"],
      deteccao: ["Inspeção visual da ferragem durante a preparação do voo",
                 "Ensaio volumétrico da ferragem, com tamanho detectável declarado, ou prova de carga em baixa temperatura",
                 "Acompanhamento das horas de célula pelo manual da aeronave"],
      decisao: ["Voar o ensaio conforme programado, já que a aeronave está dentro da vida declarada",
                "Voar com o perfil reduzido, limitando as manobras a 2 g",
                "Suspender o ensaio e inspecionar a ferragem, e rever a filosofia de certificação da peça antes de devolver a aeronave ao serviço"],
      corretas: { dano: 1, deteccao: 1, decisao: 2 }
    },

    objecoes: [
      { texto: "A estrutura é certificada. O memorial está assinado e revisado. Você está questionando o processo de certificação inteiro?",
        errado: "O memorial responde bem à pergunta que faz. Que evidências mostram qual pergunta falta?",
        respostas: [
          { ev: "filosofia", ganho: 30, reacao: "Vida segura calcula peça sem defeito... e ninguém verificou se ela tem defeito. Dito assim, é um buraco do tamanho do programa." },
          { ev: "ferragem", ganho: 20, reacao: "E é uma peça sem caminho alternativo de carga. Prossiga." }
        ] },
      { texto: "A aeronave tem 107 horas. É nova. Não existe fadiga relevante em 107 horas.",
        errado: "Idade só é margem quando a peça começa íntegra. Que evidências mostram que ela não começou?",
        respostas: [
          { ev: "defeito", ganho: 30, reacao: "Vinte e três milímetros na radiografia de fabricação. Isso não é fadiga de serviço, é um começo pronto." },
          { ev: "horas", ganho: 15, reacao: "E 107 horas bastam quando o ponto de partida é esse. Continue." }
        ] },
      { texto: "O perfil de amanhã chega a 3,5 g, menos da metade do limite de projeto. É um voo tranquilo, dentro do envelope.",
        errado: "Ele está comparando a carga com o projeto íntegro, e não com a capacidade que resta. Que evidências corrigem a comparação?",
        respostas: [
          { ev: "tenacidade", ganho: 25, reacao: "Aço de alta resistência tem tenacidade baixa... com esse defeito, o crítico chega bem abaixo do limite. Eu não fiz essa conta." },
          { ev: "carga", ganho: 20, reacao: "E se falhar a 3,5 g, o problema não é a manobra: é que a capacidade já não existe. Está bem. O ensaio não sai." }
        ] }
    ],

    vitoria: {
      alternativa: "Kane cancela o ensaio e manda radiografar a ferragem naquela madrugada. A indicação aparece na chapa, e o lote inteiro é inspecionado: mais três ferragens têm defeitos grandes de forjamento. O programa adota inspeção volumétrica de recebimento nas peças críticas e, poucos anos depois, passa a calcular intervalo a partir do crescimento de um defeito assumido no lugar mais desfavorável, com tamanho compatível com o ensaio disponível. Ninguém precisou perder uma asa para chegar lá.",
      real: "Em 22 de dezembro de 1969, um caça F-111A, número de série 67-0049, foi destruído durante ensaio operacional de foguetes nos campos de Nellis. A aeronave tinha 107 horas de voo de célula e a falha ocorreu a cerca de 3,5 g, menos da metade do fator de carga limite de projeto. Houve crescimento limitado por fadiga a partir de um defeito de fabricação de cerca de 23 mm, seguido de fratura por sobrecarga da placa, com perda imediata da asa. A conclusão não foi sobre o lote nem sobre a fábrica: foi sobre a premissa. Em 1974, a norma militar de tolerância ao dano formalizou a exigência de assumir um defeito no lugar mais desfavorável, com tamanho compatível com a capacidade do ensaio não destrutivo, e de calcular o intervalo de inspeção a partir do crescimento dele. A frota afetada passou a fazer prova de carga em baixa temperatura.",
      refs: ["Investigação do acidente do F-111A 67-0049 (1969-1970)",
             "MIL-A-83444 (1974), tolerância ao dano em estruturas aeronáuticas",
             "Referências da Aula 05 do pack"]
    },
    derrota: {
      real: "Kane agradece, registra a preocupação e o ensaio acontece. Em 22 de dezembro de 1969, a aeronave é destruída a cerca de 3,5 g, menos da metade da carga limite, com 107 horas de célula. A ferragem tinha um defeito de fabricação de cerca de 23 mm que cresceu por fadiga até a fratura por sobrecarga. O defeito nunca foi procurado porque a filosofia adotada não previa procurá-lo. A evidência estava toda no hangar; faltou entrar na ordem certa.",
      refs: ["Investigação do acidente do F-111A 67-0049", "MIL-A-83444 (1974)", "Referências da Aula 05 do pack"],
      dica: "Contra a certificação, mostre que vida segura calcula peça sem defeito. Contra as 107 horas, mostre a radiografia de fabricação. Contra o voo tranquilo, mostre a tenacidade baixa do aço de alta resistência."
    }
  });
})(window);
