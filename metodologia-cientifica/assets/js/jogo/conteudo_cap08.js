/* ============================================================
   Chrono Método — conteudo_cap08.js
   Capítulo 8 (Aula 08): Goddard Space Flight Center, 1981, as
   fitas da telemetria da Apollo 11 e o memorando da escassez de
   fitas. Missão: convencer o gerente do arquivo a não reciclar os
   rolos: catálogo, formato, cópias (3-2-1) e um plano de gestão.
   NPCs fictícios; a busca de 2006, o relatório de 2009 e a
   história real ficam no cartão e no epílogo (refs da Aula 08).
   ============================================================ */
(function (w) {
  "use strict";

  var MOORE = { sprite: "af_duncan_hale", corpo: "A", pele: 0, cabelo: { estilo: 2, cor: 6 }, mobilidade: "pe", roupa: "terno", oculos: true };
  var LINDA = { sprite: "mc_linda", corpo: "B", pele: 3, cabelo: { estilo: 8, cor: 0 }, mobilidade: "pe", roupa: "campo" };
  var BOB = { sprite: "pb_duane", corpo: "A", pele: 1, cabelo: { estilo: 2, cor: 3 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var CARLA = { sprite: "pb_hyunju", corpo: "B", pele: 2, cabelo: { estilo: 5, cor: 1 }, mobilidade: "pe", roupa: "jaleco", oculos: true };

  w.Capitulo.montar({
    id: "cap08", aula: 8,
    titulo: "Capítulo 8: as fitas da Apollo 11",
    epoca: "Goddard Space Flight Center · 1981",
    conceitoChave: "dados achaváveis, acessíveis, interoperáveis, reutilizáveis; backup 3-2-1",
    viagem: { ano: 1981, lugar: "GODDARD", detalhe: "o arquivo de fitas magnéticas" },
    kit: "Plano de gestão de dados (FAIR)",
    cartao: {
      titulo: "AS FITAS DA APOLLO 11",
      sub: "Goddard · 1981 · o memorando da escassez de fitas",
      texto: "Um arquivo com centenas de caixas de fitas magnéticas da era Apollo, catalogadas apenas como 'telemetria'. " +
             "Um satélite novo precisa de fitas, o orçamento não compra virgens, e um memorando manda reutilizar rolos " +
             "sem uso registrado. Entre eles, a única cópia da telemetria bruta da primeira descida na Lua. O gerente do " +
             "arquivo decide esta semana.",
      botao: "Entrar em 1981 ▶",
      citacao: { texto: "Quem só conhece o seu próprio lado da questão conhece pouco dela.",
                 autor: "John Stuart Mill, Sobre a liberdade (1859), cap. II, tradução livre" }
    },
    elenco: {
      moore: { nome: "Sr. Moore", tag: "gerente do arquivo de fitas", av: MOORE },
      linda: { nome: "Linda", tag: "arquivista", av: LINDA },
      bob: { nome: "Bob", tag: "técnico dos gravadores", av: BOB },
      carla: { nome: "Carla", tag: "engenheira do Landsat", av: CARLA }
    },
    chegada: [
      "Você está no arquivo de fitas magnéticas do Goddard. Setecentas caixas da era Apollo, um catálogo que só diz 'telemetria', e um memorando que manda reutilizar o que ninguém pediu em dez anos.",
      "Seis evidências entre o arquivo e a sala do gerente. Aula 08 na veia: o ciclo de vida do dado, o plano de gestão, os princípios FAIR, o formato que se lê e a regra 3-2-1. Quem decide é o gerente do arquivo, e ele pensa em custo de fita."
    ],

    ev: {
      escassez: { nome: "O memorando da escassez de fitas e a ordem de reutilizar", conceito: "Ciclo de vida: a decisão de preservar ou descartar",
        sec: "sec-ciclo", secTitulo: "O ciclo de vida dos dados de pesquisa",
        texto: "Falta de fitas magnéticas para o novo satélite; ordem de reaproveitar rolos antigos sem uso registrado nos últimos anos. Os rolos da telemetria das missões lunares estão na lista. O fim do ciclo de vida de um dado, decidido por um memorando que nunca olhou o começo." },
      catalogo: { nome: "O catálogo que não diz o que há em cada rolo", conceito: "FAIR: achável é a primeira letra",
        sec: "sec-fair", secTitulo: "Princípios FAIR",
        texto: "O catálogo diz 'telemetria, 1969, rolo tal'. Não diz o que tem dentro, em que formato, de que estação. Para achar a descida na Lua seria preciso abrir rolo por rolo. Dado que ninguém acha é dado que não existe." },
      formato: { nome: "O gravador que já não se fabrica", conceito: "Preservação: formato legível e migração",
        sec: "sec-repositorios", secTitulo: "Dados abertos e repositórios",
        texto: "As fitas de uma polegada só tocam num gravador que a fábrica parou de produzir; restam dois funcionando e nenhuma peça de reposição. Se ninguém migrar o conteúdo enquanto o leitor existe, em dez anos a fita estará intacta e muda." },
      copia: { nome: "Uma cópia só, num lugar só", conceito: "Regra 3-2-1 de backup",
        sec: "sec-backup", secTitulo: "Segurança e backup: a regra 3-2-1",
        texto: "O rolo da estação australiana: a única cópia da telemetria bruta da primeira descida, num lugar só, sem duplicata, no mesmo prédio das fitas que vão ser apagadas. Uma cópia, uma mídia, um endereço: qualquer acidente, ou qualquer memorando, leva tudo." },
      valor: { nome: "A telemetria bruta é melhor que a transmissão", conceito: "Dado bruto rastreável vale mais que a cópia processada",
        sec: "sec-engenharia", secTitulo: "Integridade de dados em engenharia",
        texto: "Lado a lado: a imagem da descida como o mundo viu, convertida e retransmitida, e a leitura direta da telemetria bruta, mais nítida, com a assinatura de cada estação. A cópia processada perdeu o que a bruta guarda: o dado amarrado ao instrumento, à estação, à hora." },
      pgd: { nome: "O plano de gestão: o que guardar, onde, por quanto tempo", conceito: "Plano de gestão de dados: cinco perguntas antes",
        sec: "sec-pgd", secTitulo: "O plano de gestão de dados (PGD)",
        texto: "Uma página com cinco perguntas: que dados, onde, com que proteção, o que compartilhar, por quanto tempo. Ninguém respondeu para as fitas da Apollo. Cinco respostas numa página teriam decidido tudo isto sem memorando de escassez." }
    },

    mapaA: {
      sala: "cap08_a",
      linhas: [
        "######################",
        "#..Gee.Gee.Gee.Gee...#",
        "#....................#",
        "#..Gee.Gee.Gee.Gee...#",
        "#....................#",
        "#...mm.......bb......#",
        "#....................#",
        "#.........pp.........#",
        "######################"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        G: { tile: "chao_lab", solido: true, obj: "prateleira" }, e: { tile: "chao_lab", solido: true },
        m: { tile: "mesa", solido: true }, b: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 10, y: 4 },
      local: "🗄️ Arquivo de fitas magnéticas · Goddard · 1981",
      luz: { cor: "#cdd9ff", alpha: 0.10 },
      pontos: [
        { x: 4, y: 5, id: "escassez", rotulo: "Mesa: o memorando da escassez" },
        { x: 13, y: 5, id: "copia", rotulo: "Caixa: o rolo da estação australiana" },
        { x: 10, y: 7, id: "porta_ger", rotulo: "Sala do gerente" }
      ],
      npcs: [
        { x: 2, y: 2, id: "linda", nome: "Linda", avatar: LINDA, dir: 0 },
        { x: 18, y: 4, id: "bob", nome: "Bob", avatar: BOB, dir: 1 },
        { x: 6, y: 6, id: "carla", nome: "Carla", avatar: CARLA, dir: 2 }
      ]
    },

    mapaB: {
      sala: "cap08_b",
      linhas: [
        "##############",
        "#..cc...mmm..#",
        "#............#",
        "#............#",
        "#............#",
        "#.....p......#",
        "##############"
      ],
      legenda: {
        ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
        c: { tile: "console", solido: true }, m: { tile: "mesa", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 6, y: 4 },
      local: "🏢 Sala do gerente do arquivo · o monitor e a página em branco",
      luz: { cor: "#e9dccb", alpha: 0.10 },
      pontos: [
        { x: 3, y: 1, id: "valor", rotulo: "Monitor: transmissão contra telemetria bruta" },
        { x: 8, y: 1, id: "pgd", rotulo: "Mesa: a página das cinco perguntas" },
        { x: 6, y: 5, id: "porta_arq", rotulo: "Voltar ao arquivo" }
      ],
      npcs: [
        { x: 10, y: 3, id: "moore", nome: "Sr. Moore", avatar: MOORE, dir: 1 }
      ]
    },
    portas: { porta_ger: "B", porta_arq: "A" },

    achados: {
      escassez: {
        falas: [
          "Na mesa, o memorando: falta de fitas magnéticas para o novo satélite de observação; ordem de reaproveitar rolos antigos sem uso registrado nos últimos anos. Os rolos da telemetria das missões lunares estão na lista.",
          { q: "carla", t: "Eu preciso de fitas para o Landsat esta semana. Se não vierem do arquivo, o satélite grava por cima de nada." }
        ],
        ev: "escassez",
        prof: "Ciclo de vida dos dados, Aula 08: as decisões mais importantes ficam nas pontas, e a preservação é uma delas. Um memorando de escassez está prestes a decidir o fim do ciclo sem ninguém olhar o começo."
      },
      linda: {
        bancada: {
          titulo: "O nome que se acha", conceito: "Dados FAIR", aviso: "Nomes de treino, e não os do catálogo real.", refs: ["Aula 08"],
          etapas: [
            { tipo: "escolher", instrucao: "Daqui a vinte anos, alguém procura a telemetria da descida na Lua. Qual etiqueta permite achar?",
              pista: "ela precisa responder: quando, de onde e o quê.",
              opcoes: [
                { t: "Telemetria da descida na Lua, versão final conferida", retorno: "Conferida quando, e por quem? Sem data e sem estação, é preciso tocar a fita para saber." },
                { t: "1969-07-20, estação australiana, telemetria bruta, rolo 3", certo: true, retorno: "Isso. Data, origem, conteúdo e ordem, sem precisar abrir o rolo." },
                { t: "Rolo 4.512, prateleira C, armário 9", retorno: "Diz onde está, e não o que tem dentro. Se mudar de prédio, o endereço deixa de valer." }
              ] },
            { tipo: "escolher", instrucao: "A etiqueta está perfeita, mas só restam dois gravadores que leem a fita. O que falta ao dado?",
              pista: "achar é a primeira letra. Depois é preciso conseguir usar.",
              opcoes: [
                { t: "Ser copiado para um formato que se possa ler", certo: true, retorno: "Isso. Migrar enquanto o leitor existe. Depois, a fita fica intacta e muda." },
                { t: "Ser guardado num cofre mais frio", retorno: "A fita bem guardada continua ilegível sem o gravador." },
                { t: "Ter uma etiqueta mais detalhada", retorno: "A etiqueta já basta para achar. O problema agora é ler." }
              ] }
          ],
          registro: function () { return "Etiqueta com data, origem e conteúdo faz o dado ser achado. Copiar para um formato legível faz o dado ser usado."; }
        },
        falas: [
          { q: "linda", t: "O catálogo diz 'telemetria, 1969, rolo tal'. Não diz o que tem dentro, em que formato, de que estação. Para achar a descida na Lua eu teria de abrir rolo por rolo." },
          { q: "linda", t: "Setecentas caixas de fitas da era Apollo. Ninguém pediu nenhuma em dez anos, então ninguém catalogou." },
          "Dado que ninguém acha é dado que não existe. Achável é a primeira letra."
        ],
        ev: "catalogo",
        prof: "FAIR, Aula 08: localizável, acessível, interoperável, reutilizável. Sem catálogo com metadados, a fita mais valiosa da história é só um rolo na prateleira."
      },
      bob: {
        falas: [
          { q: "bob", t: "Essas fitas de uma polegada só tocam num gravador que a fábrica parou de fazer. Tenho dois funcionando e nenhuma peça de reposição." },
          { q: "bob", t: "Se ninguém migrar o conteúdo enquanto o gravador existe, daqui a dez anos a fita vai estar intacta e muda." },
          "Formato sem leitor é dado perdido com a fita inteira."
        ],
        ev: "formato",
        prof: "Repositórios e preservação, Aula 08: guardar é também migrar o formato e documentar como se lê. A fita sobrevive; o que morre é o leitor."
      },
      copia: {
        bancada: {
          titulo: "Quantas cópias são, de verdade", conceito: "Backup 3-2-1", quando: "depois", aviso: "A chance de 5% por lugar é suposta, do exemplo da Aula 08, com perdas independentes.", refs: ["Aula 08"],
          etapas: [
            { tipo: "prever", instrucao: "Três cópias dos dados, todas no mesmo armário. Contra um incêndio, elas valem por:",
              opcoes: [ { t: "três cópias", volta: "O mesmo fogo alcança as três." }, { t: "uma cópia", certo: true }, { t: "duas cópias", volta: "No mesmo armário, quem perde uma perde todas." } ], depois: "O incêndio leva as três de uma vez. Contam os lugares, e não as cópias." },
            { tipo: "escolher", instrucao: "Notebook e HD dormem no laboratório; a terceira cópia está na nuvem. Cada lugar tem 5% de chance de se perder. Qual é a chance de perder tudo?",
              pista: "são dois lugares: 0,05 × 0,05.",
              opcoes: [
                { t: "1 em 8.000", retorno: "Isso seria com três lugares. Aqui, duas cópias dividem o mesmo." },
                { t: "1 em 20", retorno: "Isso seria com um lugar só. A nuvem é o segundo." },
                { t: "1 em 400", certo: true, retorno: "Isso: 0,25%. Se o notebook dormir em casa, passa a 1 em 8.000." }
              ] },
            { tipo: "marcar", img: "mc_copias.webp", larg: [1200, 675], descr: "Sala com um armário aberto com três HDs, uma mesa com monitor e uma estante com vidraria", alt: "Laboratório com armário, mesa e estante",
              aviso: "Imagem gerada por computador, sem escala. Sala ilustrativa.",
              instrucao: "Um incêndio nesta sala leva as três cópias. Marque de onde uma delas precisa sair.",
              pista: "procure onde as cópias estão juntas.", fora: "Aí não há dado guardado.",
              regioes: [
                { id: "hds", x: 242, y: 354, l: 214, a: 124, nome: "Três HDs na mesma prateleira", certo: true, retorno: "Isso. São três cópias num lugar só. Leve ao menos uma para outro prédio." },
                { id: "mesa", x: 613, y: 386, l: 341, a: 442, nome: "Mesa com monitor", retorno: "O monitor só mostra. Nele não há cópia guardada." },
                { id: "estante", x: 1001, y: 336, l: 322, a: 514, nome: "Estante", retorno: "Aqui só há vidraria. Os dados estão em outro móvel." }
              ] }
          ],
          registro: function () { return "O que protege é o número de lugares. Na conta da aula: um lugar, 1 em 20; dois, 1 em 400; três, 1 em 8.000."; }
        },
        falas: [
          "Na caixa, o rolo da estação australiana: a única cópia da telemetria bruta da primeira descida, num lugar só, sem duplicata, no mesmo prédio das fitas que vão ser apagadas.",
          "Uma cópia, uma mídia, um endereço. Qualquer acidente, ou qualquer memorando, leva tudo."
        ],
        ev: "copia",
        prof: "Regra 3-2-1, Aula 08: três cópias, dois tipos de mídia, uma fora do prédio. Uma cópia só não é guarda, é esperança."
      },
      carla: {
        falas: [
          { q: "carla", t: "Eu não quero apagar história nenhuma. Eu quero fitas virgens, e o orçamento não compra. O gerente decide de onde elas saem." },
          { q: "carla", t: "Se alguém provar que aqueles rolos valem mais do que a fita virgem custa, eu assino junto." }
        ]
      },
      valor: {
        falas: [
          "No monitor, lado a lado: a imagem da descida como o mundo viu, convertida e retransmitida, e a leitura direta da telemetria bruta, mais nítida, com a assinatura de cada estação.",
          "A cópia processada perdeu o que a bruta guarda: o dado amarrado ao instrumento, à estação, à hora. É a bruta que permite refazer."
        ],
        ev: "valor",
        prof: "Integridade de dados em engenharia, Aula 08: cada medida amarrada a um instrumento, a uma data e a um responsável. O bruto rastreável vale mais que qualquer versão processada."
      },
      pgd: {
        falas: [
          "Na mesa do gerente, uma página em branco com cinco perguntas: que dados, onde, com que proteção, o que compartilhar, por quanto tempo. Ninguém respondeu para as fitas da Apollo.",
          "Cinco respostas numa página teriam decidido tudo isto sem memorando de escassez."
        ],
        ev: "pgd",
        prof: "Plano de gestão de dados, Aula 08: cinco perguntas respondidas antes. Não é burocracia: é o mapa que impede perder o dado, ou apagá-lo por engano."
      }
    },

    decisor: { elenco: "moore", npc: "moore", cargo: "gerente do arquivo de fitas magnéticas", credibilidade: 3 },
    gate: {
      incompleto: "Você tem {n} de {total} evidências e quer que eu desobedeça um memorando de escassez? Volte com o caso inteiro.",
      pedeLaudo: "Antes de me convencer, organize: que dado é este, como se guarda, e quem vai reusar.",
      posLaudo: "Está organizado. Agora me convença, porque o Landsat precisa de fitas esta semana e o orçamento não compra virgens."
    },

    laudo: {
      retornos: {
        dado: { 1: "A cópia de televisão perdeu nitidez e a origem de cada sinal.", 2: "A telemetria bruta não pode ser refeita. A fita virgem, sim." },
        guarda: { 1: "Um armário é um lugar só. Um acidente leva tudo.", 2: "O técnico se aposenta. O dado precisa se explicar sozinho." },
        reuso: { 1: "Ninguém abre milhares de rolos. O que não se acha não existe.", 2: "Ninguém pediu porque ninguém sabia que estava lá." }
      },
      sub: "A tríade da Aula 08: dado, guarda, reúso.",
      niveis: [
        { chave: "dado", titulo: "O DADO", sub: "o que é e como se descreve",
          opcoes: ["A telemetria bruta da missão, descrita num catálogo com estação, formato e data",
                   "Só a cópia de televisão que o mundo já viu",
                   "Nada que valha uma fita virgem"],
          correta: 0 },
        { chave: "guarda", titulo: "A GUARDA", sub: "cópias, suportes, lugares",
          opcoes: ["Três cópias, dois suportes, uma fora do prédio, com o formato documentado e migrado",
                   "Uma fita no armário",
                   "Confiar na memória do técnico"],
          correta: 0 },
        { chave: "reuso", titulo: "O REÚSO", sub: "quem vai precisar, e como vai achar",
          opcoes: ["Catálogo, formato legível e migração planejada, para quem precisar daqui a vinte anos",
                   "Quem precisar que abra rolo por rolo",
                   "Reutilizar as fitas: ninguém pediu em dez anos"],
          correta: 0 }
      ],
      erro: "O caso não fecha. O dado é o bruto catalogado; a guarda é três cópias em dois suportes, uma fora; o reúso exige formato legível e catálogo."
    },

    objecoes: [
      { texto: "Fita virgem custa, e a ordem é reutilizar. Ninguém pediu esses rolos em dez anos.",
        errado: "A objeção compara custo de fita com nada. Qual evidência mostra o que o rolo guarda e por que o ciclo termina aqui?",
        respostas: [
          { ev: "escassez", ganho: 20, reacao: "O memorando decide o fim do ciclo de um dado sem olhar o que ele é. Uma fita virgem custa dólares; a telemetria bruta da primeira descida não tem preço de reposição." },
          { ev: "valor", ganho: 20, reacao: "E o rolo guarda o que a cópia de televisão perdeu: o dado amarrado à estação e à hora. É o único que permite refazer." }
        ] },
      { texto: "Ninguém vai querer isso de novo. A missão acabou, o mundo já viu.",
        errado: "A objeção aposta que o reúso é zero. Qual evidência mostra que reúso depende de catálogo e de plano, não de adivinhação?",
        respostas: [
          { ev: "pgd", ganho: 20, reacao: "Cinco perguntas numa página, e a de 'por quanto tempo' já dizia: para sempre. Sem plano, quem decide o reúso é a escassez." },
          { ev: "catalogo", ganho: 15, reacao: "Ninguém pediu porque ninguém acha: o catálogo não diz o que tem em cada rolo. Achável é a primeira letra do dado que se reusa." }
        ] },
      { texto: "Guardar sem catálogo já é guardar. As fitas estão na prateleira, não estão?",
        errado: "A objeção confunde prateleira com guarda. Qual evidência mostra que a fita pode estar intacta e mesmo assim perdida?",
        respostas: [
          { ev: "formato", ganho: 20, reacao: "Intacta e muda: o gravador que a lê parou de ser fabricado. Guardar é migrar e documentar o formato." },
          { ev: "copia", ganho: 15, reacao: "E é uma cópia só, num lugar só, no prédio da escassez. Três cópias, dois suportes, uma fora: sem isso é esperança, não guarda." }
        ] }
    ],

    vitoria: {
      alternativa: "Moore risca os rolos da Apollo da lista do memorando, manda catalogar cada um com estação, formato e data, faz a segunda cópia noutro suporte e envia a terceira para fora do prédio; a migração para o formato novo entra no orçamento do ano seguinte. O Landsat recebe fitas virgens com uma semana de atraso. <b>Você não tocou em fita nenhuma</b>: quem decidia mudou de ideia porque o dado, a guarda e o reúso estavam na mesa.",
      real: "As fitas originais da telemetria da Apollo 11, rolos de uma polegada gravados nas estações de Goldstone, Honeysuckle Creek e Parkes, foram enviadas ao Goddard Space Flight Center. Em 2006 a NASA abriu uma busca oficial por elas; o relatório final de 2009 concluiu que foram muito provavelmente apagadas e reutilizadas no início dos anos 1980, para o programa Landsat, durante uma escassez severa de fitas. Mais de setecentas caixas de fitas da era Apollo estavam desaparecidas. O vídeo restaurado em 2009 saiu de cópias de transmissão gravadas em Sydney e de cinescópios do centro espacial, não do dado bruto. <b>O dado existiu, catalogado como 'telemetria'; faltou o plano que dissesse o que era e por quanto tempo guardar.</b>",
      refs: [6, 10, 5],
      fonte: "NASA, Apollo 11 Telemetry Data Recordings: A Final Report (Goddard Space Flight Center, 2009)."
    },
    derrota: {
      real: "Os rolos entraram na lista do memorando. Na história real foi isso que aconteceu no início dos anos 1980: a telemetria bruta da primeira descida na Lua foi apagada e reutilizada por falta de fitas, e a busca de 2006 a 2009 não a encontrou.",
      refs: [10],
      fonte: "NASA, Apollo 11 Telemetry Data Recordings: A Final Report (2009).",
      dica: "Ele pensa em custo de fita. Comece pelo memorando e pelo que o rolo guarda, depois mostre o plano e o catálogo que decidem o reúso, e feche com o formato sem leitor e a cópia única."
    }
  });
})(window);
