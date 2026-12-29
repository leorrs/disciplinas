/* ============================================================
   Chrono Prognóstico — conteudo_cap09.js
   Capítulo 9 (Aula 09): planta química no norte da Inglaterra, 1974,
   no dia em que o bypass provisório é montado. Missão: impedir que
   um componente de contenção de alta energia entre em serviço sem
   projeto, sem cálculo e sem verificação. Refs Aula 09.
   ============================================================ */
(function (w) {
  "use strict";

  var HARDY = { sprite: "fig_grant", corpo: "A", pele: 0, cabelo: { estilo: 5, cor: 5 }, mobilidade: "pe", roupa: "terno" };
  var EDNA = { sprite: "fig_edna", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 2 }, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var COLM = { sprite: "fig_colm", corpo: "A", pele: 1, cabelo: { estilo: 1, cor: 4 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var PAT = { sprite: "fig_pat", corpo: "B", pele: 2, cabelo: { estilo: 3, cor: 5 }, mobilidade: "pe", roupa: "uniforme" };

  w.Capitulo.montar({
    id: "cap09", aula: 9,
    titulo: "Capítulo 9: o desenho a giz no chão",
    epoca: "Planta química · norte da Inglaterra · 1974",
    conceitoChave: "aptidão ao serviço e gestão de mudanças: provisório é prazo, não rigor",
    viagem: { ano: 1974, lugar: "NORTE DA INGLATERRA", detalhe: "planta parada há dias · a produção precisa voltar" },
    kit: "Formulário de gestão de mudanças",
    cartao: {
      titulo: "OFICINA DA PLANTA QUÍMICA",
      sub: "1974 · seis reatores em série, um deles retirado, a produção parada",
      texto: "A planta trabalha com cicloexano líquido a cerca de 150 graus e alta pressão, em seis " +
             "reatores em série. Uma trinca foi encontrada no reator 5, que foi retirado. Para " +
             "religar a produção, a equipe está montando um bypass ligando os reatores 4 e 6. Não " +
             "há engenheiro mecânico qualificado na planta. O desenho está a giz no chão da oficina. " +
             "Você tem hoje.",
      botao: "Entrar em 1974 ▶"
    },
    elenco: {
      hardy: { nome: "Sr. Hardy", tag: "gerência da planta", av: HARDY },
      edna: { nome: "Edna", tag: "engenharia de processo", av: EDNA },
      colm: { nome: "Colm", tag: "chefe da caldeiraria", av: COLM },
      pat: { nome: "Pat", tag: "programação de produção", av: PAT }
    },
    chegada: [
      "Oficina cheia, equipe hábil, todo mundo trabalhando duro para resolver um problema real. Este é o capítulo em que ninguém é vilão e vinte e oito pessoas morrem.",
      "Seis evidências. E a sua tese não é sobre um mecanismo de dano: é sobre uma configuração que ninguém calculou, e sobre um processo que não exige que alguém calcule."
    ],

    ev: {
      giz: { nome: "O desenho a giz no chão", conceito: "Mudança sem projeto",
        texto: "O único desenho do bypass é um esboço feito a giz no chão da oficina, com as medidas anotadas em cima. Não há cálculo, não há memorial, não há assinatura. O esboço vai ser apagado quando alguém varrer, e a peça vai continuar montada." },
      diametro: { nome: "Tubo de 20 polegadas entre bocais de 28", conceito: "A geometria imposta pela sobra",
        texto: "Os bocais dos reatores são de 28 polegadas. O tubo disponível no pátio, e que está sendo usado, é de 20. A redução em cada ponta cria descontinuidade de rigidez e concentra esforço exatamente onde a conexão é feita, e ela foi escolhida por disponibilidade, não por projeto." },
      joelhos: { nome: "Dois joelhos para vencer o desnível", conceito: "Momento e flexibilidade",
        texto: "Os reatores 4 e 6 estão em cotas diferentes, e a solução foi dobrar o tubo duas vezes. Um tubo com dois joelhos sob pressão interna gera esforço lateral significativo nas extremidades: a pressão tende a endireitar o conjunto, e alguma coisa precisa segurar esse empurrão. Pela conta da Aula 09, em RSF e re-rating: a ferramenta reduz a pressão quando a parede perdeu metal. Com 65% da espessura num trecho de 150 mm, o RSF é 0,78 e a pressão admissível cai de 20 para 17,3 bar. Aqui a parede está inteira e não há o que reduzir: o empurrão dos joelhos não sai de conta de espessura nenhuma, e baixar a pressão só o diminui na mesma proporção, sem criar o apoio que falta." },
      andaime: { nome: "Apoiado sobre andaime", conceito: "Suporte não projetado",
        texto: "O conjunto está apoiado sobre andaime de montagem, e não sobre suportes calculados. Andaime resiste a carga vertical de gente e ferramenta, e não a esforço lateral de tubulação pressurizada. É o apoio que existia no lugar, e virou o apoio definitivo do arranjo provisório." },
      foles: { nome: "Foles de expansão nas duas pontas", conceito: "Componente que não resiste a esforço lateral",
        texto: "Nas duas extremidades há foles de expansão, para acomodar dilatação. Fole absorve movimento axial e é fraco contra esforço lateral e contra rotação. Colocar foles nas duas pontas de um tubo com dois joelhos entrega justamente a esse componente o esforço que ele menos suporta." },
      competencia: { nome: "Não há quem verifique", conceito: "Competência é requisito do processo",
        texto: "A planta não tem, naquele momento, engenheiro mecânico qualificado no quadro. As decisões de montagem estão sendo tomadas por pessoas competentes na tarefa delas, e nenhuma delas tem formação para dizer o que aquele arranjo aguenta. Não existe etapa no processo que exija essa verificação antes da partida." }
    },

    mapaA: {
      sala: "cap09_a",
      linhas: [
        "eeeeeeeeeeeeeeeeeeeeeeee",
        "e..qq......GG......cc..e",
        "e......................e",
        "e..RRRRRRRRRRRRRRRR....e",
        "e..RRRRRRRRRRRRRRRR....e",
        "e......................e",
        "e..mm....mm....mm..gg..e",
        "e......................e",
        "e....................p.e",
        "eeeeeeeeeeeeeeeeeeeeeeee"
      ],
      legenda: {
        ".": { tile: "aco_chapa" }, e: { tile: "parede_tijolo", solido: true },
        R: { tile: "maquina", solido: true }, G: { tile: "grua", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        c: { tile: "console", solido: true }, g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "⚗️ Oficina e área de reatores · 1974",
      luz: { cor: "#e6dcc4", alpha: 0.14 },
      pontos: [
        { x: 8, y: 3, id: "diametro", rotulo: "Bypass em montagem" },
        { x: 16, y: 4, id: "andaime", rotulo: "Andaime de apoio" },
        { x: 3, y: 1, id: "giz", rotulo: "Chão da oficina" },
        { x: 19, y: 1, id: "competencia", rotulo: "Quadro de pessoal técnico" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Escritório da gerência" }
      ],
      npcs: [
        { x: 4, y: 5, id: "edna", nome: "Edna", avatar: EDNA, dir: 0 },
        { x: 10, y: 5, id: "colm", nome: "Colm", avatar: COLM, dir: 0 },
        { x: 15, y: 5, id: "pat", nome: "Pat", avatar: PAT, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap09_b",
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
      local: "🏛️ Escritório da gerência da planta",
      luz: { cor: "#ffe0b0", alpha: 0.11 },
      pontos: [{ x: 6, y: 5, id: "porta_oficina", rotulo: "Voltar à oficina" }],
      npcs: [{ x: 4, y: 2, id: "hardy", nome: "Sr. Hardy", avatar: HARDY, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_oficina: "A" },

    achados: {
      giz: {
        ev: "giz",
        falas: ["No chão da oficina, um esboço a giz: dois retângulos representando os reatores e uma linha ligando os dois, com as medidas anotadas ao lado.",
                "É o único desenho que existe deste arranjo. Sem cálculo, sem memorial, sem assinatura. Alguém vai varrer o chão nesta semana."],
        prof: "Guarde esta imagem. Um componente de contenção de alta energia está sendo instalado a partir de um desenho que a vassoura apaga. Não é ilegalidade nem má-fé: é a ausência de um processo que exija a verificação."
      },
      diametro: {
        ev: "diametro",
        falas: ["O tubo que está sendo montado é de 20 polegadas. Os bocais dos reatores, de 28.",
                "Perguntando por que 20, a resposta vem imediata: é o que tinha no pátio, e o prazo é agora."],
        prof: "A geometria foi escolhida pelo estoque, não pelo projeto. Sempre que a resposta para uma pergunta de dimensão for disponibilidade, você achou uma decisão de engenharia tomada por quem não sabia que estava tomando uma."
      },
      andaime: {
        ev: "andaime",
        falas: ["O conjunto vai se apoiar sobre andaime de montagem, com pranchas e tubos de encaixe.",
                "Andaime segura o peso de gente e ferramenta. Ninguém calculou o que ele precisa segurar quando aquele tubo estiver a 150 graus e sob pressão."],
        prof: "Suporte é item estrutural. Quando o apoio provisório vira o apoio definitivo do arranjo provisório, você tem duas coisas não calculadas apoiadas uma na outra."
      },
      edna: {
        ev: "joelhos",
        falas: [{ q: "edna", t: "Os reatores estão em cotas diferentes, e por isso o tubo tem dois joelhos para vencer o desnível." },
                { q: "edna", t: "Eu sou de processo, não de mecânica, mas isso me incomoda: sob pressão interna, um tubo dobrado tende a se endireitar, e alguma coisa vai ter que segurar esse empurrão." },
                { q: "edna", t: "Eu perguntei quem calculou. Ninguém calculou. E eu não sei calcular." }],
        prof: "Ela fez a pergunta certa e não teve a quem entregá-la. Este é o buraco do capítulo: não falta conhecimento na planta, falta um caminho obrigatório entre a dúvida e alguém competente para respondê-la."
      },
      colm: {
        ev: "foles",
        bancada: {
          titulo: "Para onde vai o empurrão", conceito: "Esforço lateral em tubo com fole",
          aviso: "Imagem ilustrativa gerada para o curso, sem escala; não é foto da planta.",
          refs: ["Aula 09"],
          etapas: [
            { tipo: "marcar", img: "cap09_desvio.webp", larg: [1200, 686], alt: "Dois reatores ligados por um tubo com dois joelhos, foles nas pontas e andaime embaixo",
              descr: "Dois reatores altos. Entre eles, um tubo com dois joelhos apoiado em andaime; em cada ponta, uma peça sanfonada.",
              instrucao: "Sob pressão, um tubo dobrado empurra as pontas para o lado. Marque a peça mais vulnerável a isso.",
              pista: "procure a peça feita para esticar e encolher.", zoom: [360, 200, 480, 274],
              fora: "Aqui é a estrutura ao fundo. O esforço está na ligação entre os dois reatores.",
              regioes: [
                { id: "fole_e", x: 427, y: 292, r: 42, nome: "fole da esquerda", certo: true, retorno: "É o fole: está ali para acompanhar a dilatação ao longo do eixo. Ninguém o calculou para esforço de lado." },
                { id: "fole_d", x: 755, y: 385, r: 40, nome: "fole da direita", certo: true, retorno: "É o fole: está ali para acompanhar a dilatação ao longo do eixo. Ninguém o calculou para esforço de lado." },
                { id: "tubo", x: 590, y: 325, l: 240, a: 130, nome: "tubo com dois joelhos", retorno: "O tubo cria o empurrão ao tentar se endireitar. Siga o esforço até as pontas." },
                { id: "andaime", x: 590, y: 540, l: 290, a: 300, nome: "andaime", retorno: "O andaime também não foi calculado para isso, e é outro problema. Mas a peça mais flexível está nas pontas." },
                { id: "reator_e", x: 190, y: 340, l: 350, a: 580, nome: "reator da esquerda", retorno: "O vaso é a parte mais robusta do conjunto. O problema está na ligação." },
                { id: "reator_d", x: 940, y: 370, l: 310, a: 520, nome: "reator da direita", retorno: "O vaso é a parte mais robusta do conjunto. O problema está na ligação." }
              ] },
            { tipo: "escolher", instrucao: "Alguém propõe partir com a pressão reduzida, como no re-rating (nova pressão admissível) da aula. Isso resolve?",
              pista: "o re-rating responde a perda de parede. Foi isso que aconteceu aqui?",
              opcoes: [
                { t: "Sim: com menos pressão, o empurrão desaparece", retorno: "Ele diminui na mesma proporção da pressão. Com metade da pressão, ainda resta metade do empurrão." },
                { t: "Sim: é o que se faz com parede reduzida", retorno: "A parede aqui está inteira. O defeito é o arranjo sem apoio lateral, e nenhuma espessura responde por isso." },
                { t: "Não: reduz o empurrão, mas o arranjo ainda pede cálculo e apoio", certo: true, retorno: "Isso. Mudança sem projeto é um defeito de outro tipo: pede cálculo e suporte, não só pressão menor." }
              ] }
          ],
          registro: function () { return "O empurrão dos dois joelhos termina nos foles, que ninguém calculou para esforço de lado. Baixar a pressão reduz o esforço, mas não cria o apoio."; }
        },
        falas: [{ q: "colm", t: "Nas duas pontas vão foles de expansão, para acomodar a dilatação. É o que a gente sempre usa." },
                { q: "colm", t: "Fole é bom para movimento axial. Contra esforço de lado ele é fraco, sim, mas era isso que tinha e o encaixe fecha certinho." }],
        prof: "Ele acabou de descrever o problema com precisão e sem perceber. Um tubo com dois joelhos entrega esforço lateral às extremidades, e as extremidades são justamente os componentes que menos suportam esforço lateral."
      },
      pat: {
        falas: [{ q: "pat", t: "Cada dia parado tem número, e o número é grande. A diretoria pergunta todo fim de tarde." },
                { q: "pat", t: "Ninguém aqui está sendo imprudente. A gente está resolvendo um problema real, com o que tem, no prazo que existe." }]
      },
      competencia: {
        ev: "competencia",
        falas: ["No quadro de pessoal técnico afixado na parede, a linha de engenheiro mecânico está vazia.",
                "Há engenheiros de processo, químicos, técnicos experientes. Ninguém com formação para dizer o que aquele arranjo aguenta, e nenhum passo do procedimento exige que alguém diga."],
        prof: "Competência é requisito do processo, e não virtude individual. A equipe é boa e está fazendo o melhor que sabe. O que falta é uma etapa obrigatória entre a montagem e a partida."
      }
    },

    decisor: { npc: "hardy", elenco: "hardy", cargo: "gerência da planta" },
    gate: {
      incompleto: "Você quer que eu deixe a planta parada mais tempo com {n} de {total} observações? Volte com o resto.",
      pedeLaudo: "A espinha primeiro: o que ameaça a planta, o que revelaria isso a tempo, e o que se faz com a informação. E seja rápido, que a produção está parada.",
      posLaudo: "Uma configuração instalada que ninguém calculou, verificação por engenheiro qualificado, e não partir antes. Continue."
    },
    laudo: {
      dano: ["Corrosão sob tensão do tubo do bypass pelo cicloexano quente",
             "Uma configuração instalada cuja capacidade estrutural ninguém verificou, com esforço lateral entregue a foles em tubo com dois joelhos",
             "Fadiga térmica das soldas por ciclos de partida e parada"],
      deteccao: ["Ensaio não destrutivo das soldas do bypass antes da partida",
                 "Não há o que detectar, e sim o que calcular: verificação de projeto do arranjo por engenheiro mecânico qualificado",
                 "Teste de estanqueidade com nitrogênio na pressão de operação"],
      decisao: ["Partir a planta e acompanhar o comportamento do bypass nas primeiras horas",
                "Partir com pressão reduzida, como num re-rating por perda de espessura, e reavaliar em uma semana",
                "Não partir antes de o arranjo ser projetado, calculado, desenhado e verificado por quem tenha competência para isso"],
      corretas: { dano: 1, deteccao: 1, decisao: 2 }
    },

    objecoes: [
      { texto: "É provisório. Vai ficar aí umas semanas, até o reator novo chegar. Não é uma obra definitiva.",
        errado: "Provisório é uma palavra sobre prazo, e nunca sobre rigor. Que evidências mostram que o rigor foi dispensado junto com o prazo?",
        respostas: [
          { ev: "giz", ganho: 30, reacao: "O único desenho está no chão, a giz. Eu falei 'provisório' e ouvi 'não precisa calcular'. Não é a mesma coisa." },
          { ev: "andaime", ganho: 20, reacao: "E o apoio é andaime de montagem. Prossiga." }
        ] },
      { texto: "A equipe é experiente, faz esse tipo de montagem há décadas e nunca tivemos problema com tubulação aqui.",
        errado: "A experiência é real e não cobre esta pergunta. Que evidências mostram qual competência falta?",
        respostas: [
          { ev: "competencia", ganho: 30, reacao: "Não temos engenheiro mecânico no quadro. Eu não tinha percebido que isso era um requisito, e não um detalhe de organograma." },
          { ev: "joelhos", ganho: 20, reacao: "E ninguém sabe dizer que esforço os dois joelhos geram sob pressão. Continue." }
        ] },
      { texto: "Cada dia parado custa uma fortuna, e o tubo já está quase pronto. Você está me pedindo para jogar fora o trabalho de uma semana.",
        errado: "A comparação é entre o custo da parada e o que aquele arranjo pode fazer. Que evidências dimensionam o outro lado?",
        respostas: [
          { ev: "diametro", ganho: 20, reacao: "Vinte polegadas entre bocais de 28, porque era o que tinha no pátio. Isso não é projeto, é improviso com aparência de solução." },
          { ev: "foles", ganho: 25, reacao: "E os foles vão receber justamente o esforço que eles não suportam. Está bem: a planta não parte assim." }
        ] }
    ],

    vitoria: {
      alternativa: "Hardy segura a partida e contrata, em regime de urgência, um escritório de engenharia mecânica para projetar o arranjo. O projeto que volta é outro: tubo de diâmetro compatível com os bocais, suportes calculados, sem foles nas extremidades e com análise de flexibilidade. A planta fica parada três semanas a mais, a diretoria reclama, e o bypass opera até a chegada do reator novo sem que ninguém volte a falar dele. O caso vira, na empresa, o exemplo de por que nada entra em serviço sem avaliação técnica registrada.",
      real: "Em 1º de junho de 1974, uma planta química no norte da Inglaterra foi destruída por uma explosão de nuvem de vapor: 28 pessoas morreram. A planta operava com cicloexano líquido a cerca de 150 °C e alta pressão, em seis reatores em série; semanas antes, uma trinca fora descoberta no reator 5, que foi retirado, e a equipe instalou um bypass provisório ligando os reatores 4 e 6. O bypass era um tubo de 20 polegadas ligando bocais de 28, com dois joelhos para vencer o desnível, apoiado sobre andaime e ligado a foles de expansão nas duas pontas. Não houve cálculo de projeto: o único desenho foi um esboço a giz no chão da oficina, e não havia engenheiro mecânico qualificado na planta. O conjunto operou por dois meses e falhou. O tribunal de inquérito concluiu que o problema não era o mecanismo exato da falha do tubo, e sim o processo que permitiu instalar um componente de contenção de alta energia sem projeto, sem cálculo, sem desenho e sem verificação por alguém competente. O caso é o exemplo fundador da gestão de mudanças.",
      refs: ["Tribunal de inquérito sobre o desastre de Flixborough, relatório (1975)",
             "Referências da Aula 09 do pack"]
    },
    derrota: {
      real: "Hardy agradece, manda seguir e a planta parte. O bypass opera por dois meses e falha. Em 1º de junho de 1974 uma explosão de nuvem de vapor destrói a planta e mata 28 pessoas. O único desenho do arranjo era um esboço a giz no chão da oficina, não havia engenheiro mecânico qualificado no quadro e nenhum passo do processo exigia verificação antes da partida. A evidência estava toda na oficina; faltou entrar na ordem certa.",
      refs: ["Relatório do tribunal de inquérito (1975)", "Referências da Aula 09 do pack"],
      dica: "Contra a palavra provisório, mostre o desenho a giz e o andaime. Contra a experiência da equipe, mostre o quadro de pessoal e a pergunta dos joelhos. Contra o custo da parada, mostre o diâmetro escolhido por estoque e os foles nas pontas. E partir com pressão reduzida não resolve: re-rating trata perda de espessura, e o problema aqui é a configuração."
    }
  });
})(window);
