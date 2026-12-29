/* ============================================================
   Chrono Método — conteudo_cap03.js
   Capítulo 3 (Aula 03): Royal Perth Hospital, 1983, a bactéria que
   não podia existir. Missão: convencer o presidente do comitê
   científico da sociedade de gastroenterologia a aceitar o resumo
   e o ensaio, porque o problema, a hipótese com direção e magnitude
   e o resultado que a refutaria estão escritos.
   NPCs fictícios; Warren, Marshall e a história real ficam no
   cartão e no epílogo (refs da Aula 03).
   ============================================================ */
(function (w) {
  "use strict";

  var HARGREAVES = { sprite: "af_duncan_hale", corpo: "A", pele: 0, cabelo: { estilo: 2, cor: 6 }, mobilidade: "pe", roupa: "terno", oculos: true };
  var NADIA = { sprite: "fig_aya", corpo: "B", pele: 3, cabelo: { estilo: 4, cor: 0 }, mobilidade: "pe", roupa: "jaleco" };
  var COLIN = { sprite: "mc_colin", corpo: "A", pele: 1, cabelo: { estilo: 2, cor: 3 }, mobilidade: "pe", roupa: "jaleco" };

  w.Capitulo.montar({
    id: "cap03", aula: 3,
    titulo: "Capítulo 3: a bactéria que não podia existir",
    epoca: "Royal Perth Hospital · 1983",
    conceitoChave: "hipótese com direção, magnitude e o que a refutaria",
    viagem: { ano: 1983, lugar: "PERTH", detalhe: "o laboratório de patologia do Royal Perth Hospital" },
    kit: "Crivo FINER e hipótese com direção e magnitude",
    cartao: {
      titulo: "A BACTÉRIA QUE NÃO PODIA EXISTIR",
      sub: "Perth · 1983 · o resumo recusado pelo comitê",
      texto: "Um patologista fotografa há dois anos bactérias em espiral em biópsias de estômago, sempre ao lado de " +
             "inflamação. A doutrina diz que nada vive em ácido e que úlcera é estresse. Um jovem médico escreveu uma " +
             "hipótese com número e um resumo para o congresso da sociedade de gastroenterologia. O comitê o classificou " +
             "entre os piores do ano. O programa fecha esta semana.",
      botao: "Entrar em 1983 ▶",
      citacao: { texto: "Uma teoria que não é refutável por nenhum evento concebível não é científica.",
                 autor: "Karl R. Popper, Conjecturas e refutações (1963)" }
    },
    elenco: {
      hargreaves: { nome: "Dr. Hargreaves", tag: "presidente do comitê científico", av: HARGREAVES },
      nadia: { nome: "Nádia", tag: "técnica do laboratório", av: NADIA },
      colin: { nome: "Colin", tag: "residente de gastroenterologia", av: COLIN }
    },
    chegada: [
      "Você está no laboratório de patologia do Royal Perth Hospital. Nas lâminas, uma bactéria que a doutrina diz não existir; no corredor, um comitê que acabou de recusar o resumo.",
      "Seis evidências entre o laboratório e a sala do comitê. Aula 03 na veia: qual é o problema, qual é a hipótese, com direção e magnitude, e qual resultado a derrubaria. Quem decide é o presidente do comitê, e ele acredita em estresse e ácido."
    ],

    ev: {
      biopsias: { nome: "Biópsias com bactérias em espiral", conceito: "O problema de pesquisa: uma lacuna real",
        sec: "sec-problema", secTitulo: "O que é um problema de pesquisa?",
        texto: "Lâminas de biópsias gástricas: bactérias curvas, em espiral, coladas ao epitélio, sempre junto de inflamação. O patologista as fotografa há dois anos. O problema de pesquisa nasce aqui: por que uma bactéria vive onde a doutrina diz que nada vive?" },
      cultura: { nome: "A placa esquecida no feriado: cinco dias e a colônia cresceu", conceito: "Variável de controle esquecida: o tempo de incubação",
        sec: "sec-variaveis", secTitulo: "Variáveis: independente, dependente e de controle",
        texto: "As placas de cultura ficaram cinco dias na incubadora, em vez dos dois do protocolo, porque ninguém veio no feriado. Na trigésima primeira amostra, colônias transparentes: a bactéria em espiral, viva, cultivada. Trinta amostras 'negativas' eram só trinta placas descartadas cedo demais." },
      correlacao: { nome: "Gastrite e úlcera nos mesmos pacientes com a bactéria", conceito: "Hipótese fundamentada em observação anterior",
        sec: "sec-hipotese", secTitulo: "O que é uma hipótese",
        texto: "Cem pacientes endoscopados, fichados: a bactéria aparece em quase todos os que têm gastrite ou úlcera duodenal, e raramente nos estômagos sadios. Correlação forte, ainda não causa. É o chão de onde a hipótese sobe." },
      hipotese: { nome: "A hipótese escrita, com direção e magnitude", conceito: "H0 e H1: a hipótese que pode perder",
        sec: "sec-h0h1", secTitulo: "H0, H1 e hipóteses direcionais",
        texto: "No protocolo, escrita antes do ensaio: erradicar a bactéria com antibiótico cura a úlcera na maioria dos pacientes e evita a recidiva. E a nula: a erradicação não muda a cura nem a recidiva. Direção, magnitude, condição." },
      rival: { nome: "A hipótese rival: estresse e ácido", conceito: "Um bom problema: alguém está disposto a discordar",
        sec: "sec-bom", secTitulo: "Um bom problema: os critérios FINER",
        texto: "Cinquenta anos de gastroenterologia dizem que úlcera é estresse e ácido, e que a bactéria, se está lá, é oportunista. Um problema cuja resposta a comunidade inteira contesta é um problema que vale a pena, desde que o ensaio discrimine as duas hipóteses." },
      refutacao: { nome: "O que derrubaria a ideia: tratar e a úlcera voltar", conceito: "Falseabilidade na prática: o resultado que refuta",
        sec: "sec-falseabilidade", secTitulo: "Falseabilidade na prática",
        texto: "Sublinhado no protocolo: se, erradicada a bactéria, a úlcera voltar na mesma proporção dos pacientes tratados só com antiácido, a hipótese cai. Um resultado concebível que a refuta, escrito antes; sem ele, seria crença blindada." }
    },

    mapaA: {
      sala: "cap03_a",
      linhas: [
        "######################",
        "#..cc....Gee....ZZ...#",
        "#....................#",
        "#...mm.......mm......#",
        "#....................#",
        "#..bb..........bb....#",
        "#....................#",
        "#.........pp.........#",
        "######################"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        c: { tile: "console", solido: true },
        G: { tile: "chao_lab", solido: true, obj: "prateleira" }, e: { tile: "chao_lab", solido: true },
        Z: { tile: "maquina", solido: true }, m: { tile: "mesa", solido: true },
        b: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 10, y: 4 },
      local: "🔬 Laboratório de patologia · Royal Perth Hospital · 1983",
      luz: { cor: "#cdd9ff", alpha: 0.10 },
      pontos: [
        { x: 3, y: 1, id: "biopsias", rotulo: "Microscópio: as lâminas" },
        { x: 9, y: 1, id: "correlacao", rotulo: "Prontuários de cem pacientes" },
        { x: 16, y: 1, id: "cultura", rotulo: "Incubadora: as placas do feriado" },
        { x: 13, y: 3, id: "hipotese", rotulo: "Mesa: o protocolo do ensaio" },
        { x: 10, y: 7, id: "porta_com", rotulo: "Sala do comitê" }
      ],
      npcs: [
        { x: 7, y: 2, id: "nadia", nome: "Nádia", avatar: NADIA, dir: 0 },
        { x: 17, y: 4, id: "colin", nome: "Colin", avatar: COLIN, dir: 1 }
      ]
    },

    mapaB: {
      sala: "cap03_b",
      linhas: [
        "##############",
        "#..qq...mmm..#",
        "#............#",
        "#....t.......#",
        "#............#",
        "#.....p......#",
        "##############"
      ],
      legenda: {
        ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
        q: { tile: "quadro", solido: true }, m: { tile: "mesa", solido: true },
        t: { tile: "mesa", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 6, y: 4 },
      local: "🏛️ Sala do comitê científico · o programa do congresso",
      luz: { cor: "#e9dccb", alpha: 0.10 },
      pontos: [
        { x: 5, y: 3, id: "refutacao", rotulo: "A última página do protocolo" },
        { x: 6, y: 5, id: "porta_lab", rotulo: "Voltar ao laboratório" }
      ],
      npcs: [
        { x: 10, y: 3, id: "hargreaves", nome: "Dr. Hargreaves", avatar: HARGREAVES, dir: 1 }
      ]
    },
    portas: { porta_com: "B", porta_lab: "A" },

    achados: {
      biopsias: {
        bancada: {
          titulo: "Ver não é provar", conceito: "Associação e causa", aviso: "Imagem de comparação, colorida em cinza, e não uma lâmina do caso.", refs: ["Aula 03", "Foto: Yutaka Tsutsumi, uso livre, Wikimedia Commons"],
          etapas: [
            { tipo: "marcar", img: "hpylori.webp", larg: [1200, 760], descr: "Micrografia eletrônica: bactéria alongada com vários fios longos que nascem numa das pontas", alt: "Helicobacter pylori ao microscópio eletrônico",
              instrucao: "Os fios longos são flagelos: a bactéria nada com eles. Marque a ponta de onde eles nascem.",
              pista: "siga os fios até onde todos se juntam.", fora: "Aí não nasce nenhum flagelo.", zoom: [440, 260, 480, 304],
              regioes: [
                { id: "polo", x: 655, y: 485, r: 62, nome: "Ponta com os flagelos", certo: true, retorno: "Isso. Os flagelos nascem todos nesta ponta. Com eles, ela atravessa o muco do estômago." },
                { id: "oposta", x: 165, y: 105, r: 70, nome: "Ponta oposta", retorno: "Os fios passam por aqui, mas não nascem aqui. Siga-os até o fim." },
                { id: "corpo", x: 390, y: 265, r: 95, nome: "Corpo da bactéria", retorno: "Este é o corpo. Os fios nascem numa das pontas dele." }
              ] },
            { tipo: "escolher", instrucao: "Essa bactéria aparece junto da inflamação em muitas biópsias. O que isso prova?",
              pista: "duas coisas juntas: qual veio primeiro?",
              opcoes: [
                { t: "Que ela existe ali e que há uma pergunta a fazer", certo: true, retorno: "Isso. É um problema de pesquisa. Para falar em causa, faltam outras provas." },
                { t: "Que ela causa a inflamação", retorno: "Ela também poderia ter chegado depois, atraída pelo tecido já doente." },
                { t: "Que ela veio de contaminação da lâmina", retorno: "Ela aparece junto do tecido inflamado em muitas biópsias. Isso enfraquece a ideia, e lâminas de controle ajudariam a descartá-la." }
              ] }
          ],
          registro: function () { return "A bactéria existe no estômago e anda junto da inflamação. Isso abre o problema, e não prova a causa."; }
        },
        falas: [
          "Lâminas de biópsias gástricas ao microscópio: bactérias curvas, em espiral, coladas ao epitélio, sempre ao lado de inflamação. O patologista as fotografa há dois anos.",
          { q: "nadia", t: "Ele mostra as fotos para todo residente que passa. Todo residente responde a mesma coisa: nada vive em ácido." }
        ],
        ev: "biopsias",
        prof: "O problema de pesquisa, Aula 03: uma lacuna real, uma observação que a doutrina não explica. Por que uma bactéria vive onde 'nada vive'? Anote a pergunta antes da resposta."
      },
      nadia: {
        falas: [
          { q: "nadia", t: "As placas de cultura vão para o lixo em dois dias, é o protocolo herdado da cultura de garganta. Trinta amostras, nada cresceu." },
          { q: "nadia", t: "No feriado ninguém veio jogar fora. Vá olhar a incubadora." }
        ]
      },
      cultura: {
        bancada: {
          titulo: "Trinta placas negativas", conceito: "Controle de variáveis no experimento", quando: "depois", aviso: "Horas do exemplo da Aula 03: 3 réplicas, 2 horas por ensaio.", refs: ["Aula 03"],
          etapas: [
            { tipo: "escolher", instrucao: "Trinta placas foram jogadas fora com dois dias, sem colônia. A de cinco dias cresceu. O que as trinta provavam?",
              pista: "o que era diferente entre as trinta e a última?",
              opcoes: [
                { t: "Que a bactéria era rara nas amostras", retorno: "Com dois dias, nem a amostra cheia de bactérias mostraria colônia." },
                { t: "Que em dois dias não se via colônia, e só isso", certo: true, retorno: "Isso. O tempo de incubação era uma variável, e ninguém o tratava assim." },
                { t: "Que o meio de cultura estava errado", retorno: "A placa que cresceu usou o mesmo meio. A diferença conhecida é o tempo." }
              ] },
            { tipo: "regua", varia: { instrucao: "E se a bancada só tiver 50 horas livres? No máximo, quantos fatores cabem?", pista: "cada fator a menos corta os ensaios pela metade.", aceita: [3, 3], alvo: 3, linha: [50, "50 horas"], antes: "Cabe, e ainda cabe mais um fator.", depois: "Não cabe em 50 horas.", certo: "Três fatores: 24 ensaios, 48 horas. Metade do tempo tira um fator, e não metade deles." }, instrucao: "Agora você quer testar tempo, meio, temperatura e mais. Cada fator tem dois níveis, e você quer todas as combinações. No máximo, quantos fatores cabem em 100 horas de bancada?",
              pista: "cada fator novo dobra o total de ensaios.", rotulo: "Fatores no plano", un: "fatores", min: 1, max: 6, passo: 1, inicio: 6, casas: 0, aceita: [4, 4], alvo: 4,
              leitura: function (k) { return w.Bancada.num(k) + (k > 1 ? " fatores" : " fator") + " → " + w.Bancada.num(3 * Math.pow(2, k)) + " ensaios, " + w.Bancada.num(6 * Math.pow(2, k)) + " horas"; },
              desenhar: function (k) { return w.Bancada.grafico({ x: [1, 6], y: [0, 400], mx: [1, 2, 3, 4, 5, 6], my: [0, 100, 200, 300, 400], ex: "fatores em dois níveis", ey: "horas de bancada",
                f: function (v) { return 6 * Math.pow(2, v); }, v: k, linhas: [{ y: 100, t: "100 horas" }], alt: "Horas de bancada por número de fatores", leitura: this.leitura(k) }); },
              retorno: function (k) { return k > 4 ? "Não cabe em 100 horas." : "Cabe, e ainda cabe mais um fator."; },
              certo: function () { return "Quatro fatores: 48 ensaios, 96 horas. Com cinco, já seriam 192. Por isso se escolhe o que variar e se fixa o resto."; } }
          ],
          registro: function () { return "Em dois dias não se via colônia: faltava testar o tempo. Cada fator a mais no plano dobra as horas de bancada."; }
        },
        requer: "biopsias",
        trava: ["Uma incubadora com placas de cultura. Sem saber o que se procura, uma colônia é só uma mancha. Melhor ver as lâminas primeiro."],
        falas: [
          "A incubadora. As placas ficaram de quinta a segunda-feira, cinco dias em vez de dois, porque ninguém veio no feriado. Na trigésima primeira amostra, colônias transparentes: a bactéria em espiral, viva, cultivada.",
          "O protocolo de dois dias, herdado de outra bactéria, era a variável que ninguém controlava. Trinta amostras 'negativas' eram só trinta placas descartadas cedo demais."
        ],
        ev: "cultura",
        prof: "Variável de controle esquecida, Aula 03: o tempo de incubação estava escondido no protocolo e mascarava o resultado. Operacionalizar cada variável é isto: dizer como se mede, e por quanto tempo."
      },
      correlacao: {
        falas: [
          "Os prontuários de cem pacientes endoscopados, fichados: a bactéria aparece em quase todos os que têm gastrite ou úlcera duodenal, e raramente nos estômagos sadios.",
          "Correlação forte não é causa. Mas é o chão de onde a hipótese sobe, fundamentada em observação, não em palpite."
        ],
        ev: "correlacao",
        prof: "A hipótese da Aula 03 não é palpite: nasce de observação anterior e de teoria. Cem prontuários são a fundamentação; a causa ainda precisa do teste."
      },
      hipotese: {
        falas: [
          "Na mesa, o protocolo do ensaio, com a hipótese escrita antes: erradicar a bactéria com antibiótico e bismuto cura a úlcera na maioria dos pacientes e evita a recidiva. E a nula: a erradicação não muda cura nem recidiva.",
          "Direção, magnitude, condição. Uma hipótese que diz o que espera e quanto."
        ],
        ev: "hipotese",
        prof: "H0 e H1, Aula 03: o teste tenta derrubar a nula. Hipótese com direção e magnitude é hipótese que pode perder. É isso que a torna científica."
      },
      colin: {
        falas: [
          { q: "colin", t: "Úlcera é estresse e ácido. Cinquenta anos de gastroenterologia, todo livro, todo congresso. Você acha que uma bactéria de corredor derruba isso?" },
          { q: "colin", t: "Se a bactéria está lá, é porque a úlcera abriu espaço. Oportunista. Consequência, não causa." },
          "A hipótese rival, dita por quem acredita nela. Um problema que alguém está disposto a contestar é um problema que vale a pena."
        ],
        ev: "rival",
        prof: "Critério informal da Aula 03: alguém discorda do resultado? Aqui, a gastroenterologia inteira. O ensaio precisa discriminar entre as duas hipóteses, e não só confirmar a sua."
      },
      refutacao: {
        falas: [
          "Na mesa do comitê, a última página do protocolo, sublinhada: se, erradicada a bactéria, a úlcera voltar na mesma proporção dos pacientes tratados só com antiácido, a hipótese cai.",
          "Um resultado concebível que a refuta, escrito antes do ensaio. Sem ele, seria uma crença blindada."
        ],
        ev: "refutacao",
        prof: "Falseabilidade na prática, Aula 03: o resultado que faria você abandonar a hipótese, escrito antes. É a régua de Popper vestida de protocolo, e é o que o comitê não pode ignorar."
      }
    },

    decisor: { elenco: "hargreaves", npc: "hargreaves", cargo: "presidente do comitê científico da sociedade de gastroenterologia", credibilidade: 3 },
    gate: {
      incompleto: "Você tem {n} de {total} evidências e quer que o comitê aceite uma bactéria como causa de úlcera? Volte com o caso inteiro.",
      pedeLaudo: "Antes de argumentar, organize: qual é o problema, qual é a hipótese, o que a refutaria. O comitê recusou o resumo por falta disso.",
      posLaudo: "Está organizado. Agora me convença, porque o programa do congresso fecha esta semana."
    },

    laudo: {
      retornos: {
        problema: { 1: "Assim a bactéria nem entra na pergunta, e ela está nas biópsias.", 2: "Curioso, mas não toca na úlcera nem no tratamento." },
        hipotese: { 1: "Isso já foi observado. A hipótese precisa prever o que ainda não se viu.", 2: "Isso as lâminas mostram. Falta dizer o que acontece se ela for eliminada." },
        refutacao: { 1: "Discordância não refuta. Só um resultado refuta.", 2: "Se nada refuta, não é hipótese. Que resultado seria ruim para ela?" }
      },
      sub: "A tríade da Aula 03: problema, hipótese e o resultado que a refutaria.",
      niveis: [
        { chave: "problema", titulo: "O PROBLEMA", sub: "a lacuna real, delimitada",
          opcoes: ["A bactéria em espiral causa gastrite e úlcera, e erradicá-la cura?",
                   "Úlceras são causadas por estresse?",
                   "Por que o ácido do estômago não mata bactérias?"],
          correta: 0 },
        { chave: "hipotese", titulo: "A HIPÓTESE", sub: "com direção e magnitude",
          opcoes: ["Erradicar a bactéria com antibiótico cura a úlcera na maioria dos pacientes e evita a recidiva",
                   "A bactéria está presente em pacientes com úlcera",
                   "Bactérias vivem no estômago"],
          correta: 0 },
        { chave: "refutacao", titulo: "A REFUTAÇÃO", sub: "o resultado que a derrubaria",
          opcoes: ["Se a úlcera curar e voltar na mesma proporção com ou sem erradicar a bactéria, a hipótese cai",
                   "Se um colega discordar, a hipótese cai",
                   "Nada refuta: já está provado"],
          correta: 0 }
      ],
      erro: "O caso não fecha. O problema é a lacuna; a hipótese arrisca direção e magnitude; a refutação é o resultado concebível que a derruba."
    },

    objecoes: [
      { texto: "Nenhuma bactéria sobrevive ao ácido do estômago. É fisiologia básica. O que você viu é contaminação.",
        errado: "A objeção nega a observação. Qual evidência mostra a bactéria viva, cultivada, e onde ela vive?",
        respostas: [
          { ev: "biopsias", ganho: 20, reacao: "Está nas lâminas há dois anos, colada ao epitélio, sempre com inflamação ao lado. Contaminação não escolhe lugar." },
          { ev: "cultura", ganho: 20, reacao: "E cresceu em cultura. Cinco dias de incubação, não dois: o protocolo descartava a placa antes de a bactéria aparecer." }
        ] },
      { texto: "Correlação não é causa. A bactéria é oportunista: chega depois que a úlcera abriu.",
        errado: "A objeção pede um teste que discrimine causa de consequência. Qual evidência propõe esse teste, com o que a derrubaria?",
        respostas: [
          { ev: "hipotese", ganho: 20, reacao: "Se erradicar a bactéria cura e evita a recidiva, a bactéria não é passageira. É o ensaio que discrimina, com número." },
          { ev: "refutacao", ganho: 20, reacao: "E já está escrito o que nos derruba: recidiva igual à do antiácido. Um oportunista não muda a recidiva; uma causa muda." }
        ] },
      { texto: "Estresse e ácido explicam tudo há cinquenta anos, e o tratamento funciona. Para que trocar?",
        errado: "A objeção defende a hipótese rival pelo hábito. Qual evidência mostra que a rival explica menos do que a sua?",
        respostas: [
          { ev: "rival", ganho: 15, reacao: "A rival explica a úlcera, mas não explica por que a bactéria está em quase todos os ulcerados e em poucos estômagos sadios." },
          { ev: "correlacao", ganho: 15, reacao: "Cem prontuários: a bactéria acompanha a gastrite e a úlcera. O antiácido cura e a úlcera volta; a rival não explica a volta." }
        ] }
    ],

    vitoria: {
      alternativa: "Hargreaves aceita o resumo e reserva a sessão de abertura para o ensaio com antibiótico. Na ata, a hipótese escrita, a nula e o resultado que a derrubaria, para que a sociedade inteira saiba o que está em jogo. <b>Você não tratou paciente nenhum</b>: quem decidia mudou de ideia porque o problema, a hipótese e a refutação estavam na mesa.",
      real: "Em 1982, no Royal Perth Hospital, Robin Warren e Barry Marshall cultivaram a bactéria depois de as placas ficarem cinco dias na incubadora no feriado de Páscoa, em vez dos dois dias do protocolo. Em 1983 o resumo enviado à sociedade australiana de gastroenterologia ficou entre os dez por cento piores do ano. As cartas ao Lancet saíram em 1983 e o artigo em 1984. Em 1984, para testar a causa, Marshall bebeu uma cultura da bactéria e desenvolveu gastrite em dias. Levou mais de uma década para o tratamento com antibióticos virar padrão; o Nobel de Fisiologia ou Medicina veio em 2005. <b>A hipótese arriscou um número e podia perder. Não perdeu.</b>",
      refs: [8, 4, 5],
      fonte: "Marshall, B. J.; Warren, J. R. Unidentified curved bacilli in the stomach of patients with gastritis and peptic ulceration. The Lancet (1984); Nobel Prize in Physiology or Medicine 2005, press release."
    },
    derrota: {
      real: "O comitê manteve o resumo entre os piores do ano, e a sociedade seguiu tratando úlcera como doença de estresse e ácido. Na história real foi isso que aconteceu em 1983; a hipótese só venceu com o ensaio de antibióticos, a autoexperimentação de 1984 e uma década de replicações, até o Nobel de 2005.",
      refs: [8],
      fonte: "Ahmed, N.; Sechi, L. A. Annals of Clinical Microbiology and Antimicrobials (2005).",
      dica: "Ele nega a observação. Comece pelas lâminas e pela cultura, depois mostre o ensaio que discrimina causa de consequência, e feche com a hipótese rival explicando menos."
    }
  });
})(window);
