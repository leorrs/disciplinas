/* ============================================================
   Chrono Falha — conteudo_cap10.js
   Capítulo 10 (Aula 10): hidrelétrica nos Andes, estação chuvosa
   de 2004. Missão: convencer a direção de operação a desarenar e
   revestir os rotores antes que a erosão por sedimento consuma as
   turbinas e o rendimento da usina.
   NPCs fictícios representativos; epílogo factual (refs Aula 10).
   ============================================================ */
(function (w) {
  "use strict";

  var INES = { sprite: "af_ines_quispe", corpo: "B", pele: 3, cabelo: { estilo: 5, cor: 0 }, mobilidade: "pe", roupa: "terno" };
  var MATEO = { sprite: "af_raj", corpo: "A", pele: 4, cabelo: { estilo: 2, cor: 0 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var ROSA = { sprite: "af_doris", corpo: "B", pele: 4, cabelo: { estilo: 7, cor: 0 }, mobilidade: "pe", roupa: "uniforme" },
      TOMAS = { sprite: "af_tomas", corpo: "A", pele: 2, cabelo: { estilo: 3, cor: 1 }, mobilidade: "cadeira", roupa: "jaleco", oculos: true };

  w.Capitulo.montar({
    id: "cap10", aula: 10,
    titulo: "Capítulo 10: a água que lixa",
    epoca: "Hidrelétrica andina · estação chuvosa de 2004",
    conceitoChave: "erosão por partículas duras, cavitação e sinergia",
    viagem: { ano: 2004, lugar: "CASA DE FORÇA ANDINA", detalhe: "fevereiro · o rio descendo barrento da montanha" },
    kit: "Perfilômetro portátil",
    cartao: {
      titulo: "CASA DE FORÇA · UNIDADE 1",
      sub: "Andes · fevereiro de 2004 · pico da estação chuvosa",
      texto: "Todo ano é a mesma história: chega a chuva, o rio desce barrento e o rendimento das " +
             "turbinas despenca. Depois a água limpa, o rendimento volta um pouco, e ninguém investiga. " +
             "Depois de amanhã a direção decide o orçamento de manutenção do ano, e a proposta na mesa " +
             "é comprar rotores sobressalentes, os mesmos de sempre.",
      botao: "Entrar em 2004 ▶"
    },
    elenco: {
      ines: { nome: "Inés Quispe", tag: "direção de operação", av: INES },
      mateo: { nome: "Mateo", tag: "mecânico de turbinas", av: MATEO },
      rosa: { nome: "Rosa", tag: "operação da casa de força", av: ROSA },
      tomas: { nome: "Tomás", tag: "laboratório de materiais", av: TOMAS }
    },
    chegada: [
      "Barulho de água e cheiro de barro. A unidade 1 está aberta para inspeção, e dá para tocar as pás do rotor com a mão.",
      "Seis evidências. Aula 10: aqui não há trinca nem sobrecarga. Há material sendo levado embora, grão por grão, e um rendimento que cai sem ninguém saber por quê."
    ],

    ev: {
      sedimento: { nome: "A água que desce da montanha", conceito: "Erosão por partículas em suspensão",
        texto: "Amostra coletada na tomada d'água em plena cheia: um litro decanta um dedo de sólido no fundo do frasco. A concentração de sedimento na estação chuvosa é dezenas de vezes maior que na seca. O desarenador atual foi dimensionado para a média anual, não para o pico, e nesta época ele simplesmente não dá conta: passa areia direto para dentro da turbina." },
      quartzo: { nome: "O que exatamente está passando", conceito: "Dureza relativa partícula/material",
        texto: "Análise de Tomás no sedimento: mais de 70% de quartzo, com grãos angulosos entre 0,1 e 0,5 mm. A dureza do quartzo é muito superior à do aço inoxidável do rotor. Não importa a resistência do aço: quando a partícula é mais dura que a superfície, cada impacto arranca material. É uma lixa correndo a alta velocidade, oito mil horas por ano." },
      bico: { nome: "O bico injetor perdeu o perfil", conceito: "Perda de geometria por desgaste",
        texto: "O bico injetor e a agulha estão sulcados no sentido do escoamento, com o perfil arredondado onde deveria haver aresta viva. Resultado: o jato deixou de ser cilíndrico e compacto, abre em leque e bate errado na pá. O desgaste aqui não custa só o metal perdido: custa o rendimento de toda a máquina, porque a máquina depende da FORMA." },
      rendimento: { nome: "A curva que cai toda estação chuvosa", conceito: "Desgaste medido pelo desempenho",
        texto: "Histórico de cinco anos do rendimento da unidade: todo ano ele cai cerca de 4% durante a estação chuvosa e recupera apenas parte disso depois da manutenção. A linha de base desce degrau a degrau. Rosa registra isso desde sempre e o relatório trimestral chama de variação sazonal, o que descreve o fenômeno e explica exatamente nada." },
      cavitacao: { nome: "Dano esponjoso na saída das pás", conceito: "Erosão e cavitação: sinergia",
        texto: "Perto da saída das pás, o dano muda de cara: em vez dos sulcos alinhados da erosão, aparece uma superfície esponjosa, cheia de crateras arredondadas. É cavitação, e ela não anda sozinha aqui. A erosão por sedimento rasga a superfície e cria os pontos onde a bolha se forma; a cavitação arranca o material já enfraquecido. Somados, os dois causam bem mais dano que a soma dos dois separados." },
      revestimento: { nome: "A unidade 3 gasta metade", conceito: "A correção já demonstrada em casa",
        texto: "Registro de manutenção: em 2002 a unidade 3 recebeu revestimento de carboneto de tungstênio por aspersão térmica nas pás e nos bicos, num teste que ninguém acompanhou de perto. Duas estações chuvosas depois, a perda de espessura medida nela é cerca de metade da das outras unidades, e o rendimento cai menos. A solução já está funcionando dentro desta usina, sem ninguém ter reparado." }
    },

    mapaA: {
      sala: "cap10_a",
      linhas: [
        "WWWWWWWWWWWWWWWWWWWWWWWW",
        "W..qq......cc......QQ..W",
        "W......................W",
        "W..FFFFFFFFFFFFFFFF....W",
        "W..FFFFFFFFFFFFFFFF....W",
        "W......................W",
        "W..mm....mm....mm..gg..W",
        "W......................W",
        "W....................p.W",
        "WWWWWWWWWWWWWWWWWWWWWWWW"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, W: { tile: "agua", solido: true },
        F: { tile: "maquina", solido: true }, c: { tile: "console", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        Q: { tile: "ferrugem", solido: true }, g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "💧 Casa de força · unidade 1 aberta",
      luz: { cor: "#9fd8ff", alpha: 0.14 },
      pontos: [
        { x: 3, y: 1, id: "rendimento", rotulo: "Histórico de rendimento" },
        { x: 11, y: 1, id: "sedimento", rotulo: "Amostra da tomada d'água" },
        { x: 19, y: 1, id: "revestimento", rotulo: "Ficha da unidade 3" },
        { x: 8, y: 3, id: "bico", rotulo: "Bico injetor e agulha" },
        { x: 16, y: 3, id: "cavitacao", rotulo: "Saída das pás do rotor" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Sala da direção" }
      ],
      npcs: [
        { x: 5, y: 5, id: "mateo", nome: "Mateo", avatar: MATEO, dir: 0 },
        { x: 11, y: 5, id: "rosa", nome: "Rosa", avatar: ROSA, dir: 0 },
        { x: 17, y: 5, id: "tomas", nome: "Tomás", avatar: TOMAS, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap10_b",
      linhas: [
        "##############",
        "#..qq....gg..#",
        "#............#",
        "#..mmmm......#",
        "#..mmmm..cc..#",
        "#......p.....#",
        "##############"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true }, c: { tile: "console", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 7, y: 4 },
      local: "🏢 Direção de operação · orçamento sobre a mesa",
      luz: { cor: "#ffe4bd", alpha: 0.10 },
      pontos: [{ x: 7, y: 5, id: "porta_casa", rotulo: "Voltar à casa de força" }],
      npcs: [{ x: 3, y: 2, id: "ines", nome: "Inés Quispe", avatar: INES, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_casa: "A" },

    achados: {
      sedimento: {
        ev: "sedimento",
        falas: ["Frasco coletado na tomada d'água durante a cheia, deixado decantando desde ontem. Um dedo de sólido no fundo de um litro de água.",
                "Na seca, o mesmo frasco fica quase limpo. E o desarenador foi dimensionado pela média anual, não por este pico."],
        prof: "Média anual é a armadilha clássica de projeto hidráulico. O dano de erosão não acompanha a média: ele acompanha o PICO, e o pico dura meses aqui."
      },
      tomas: {
        ev: "quartzo", requer: "sedimento",
        trava: [{ q: "tomas", t: "Me traga uma amostra da cheia e eu analiso. Sem material eu não tenho o que dizer." }],
        falas: [{ q: "tomas", t: "Analisei a sua amostra. Mais de setenta por cento de quartzo, grãos angulosos, entre um e cinco décimos de milímetro." },
                { q: "tomas", t: "O quartzo é muito mais duro que o inoxidável do rotor. Quando a partícula é mais dura que a superfície, não existe aço que resolva: cada impacto leva material embora." },
                { q: "tomas", t: "É uma lixa correndo a alta velocidade, oito mil horas por ano. A pergunta certa não é qual aço comprar, é como proteger a superfície ou tirar o grão da água." }],
        prof: "Dureza RELATIVA é o conceito da Aula 10. Ele acabou de eliminar metade das soluções que a direção vai propor, e ainda te deu as duas que sobram: revestir ou desarenar."
      },
      bico: {
        ev: "bico",
        falas: ["O bico injetor e a agulha estão sulcados no sentido do escoamento, e o perfil que deveria terminar em aresta viva está arredondado.",
                "Com esse perfil o jato deixa de ser compacto: abre em leque e bate errado na pá."],
        prof: "Repare no que se perdeu. Não é só massa de metal: é a FORMA. Numa máquina de fluido, geometria é rendimento, e desgaste que muda geometria cobra caro antes de cobrar em ruptura."
      },
      rendimento: {
        ev: "rendimento",
        falas: ["Cinco anos de histórico de rendimento no quadro. O desenho é o mesmo todo ano: cai cerca de quatro por cento na estação chuvosa e volta só em parte depois da manutenção.",
                "A linha de base desce degrau a degrau, ano após ano. O relatório trimestral chama isso de variação sazonal."],
        prof: "Variação sazonal descreve e não explica. Guarde este gráfico: é o argumento que fala a língua da direção, porque cada degrau desses tem um valor em dinheiro que ela conhece de cor."
      },
      rosa: {
        falas: [{ q: "rosa", t: "Eu anoto o rendimento todo turno há nove anos. Quando a água vem barrenta, ele cai. Todo mundo aqui sabe disso." },
                { q: "rosa", t: "Eu escrevo no relatório e volta como sazonalidade. Nunca virou ordem de serviço de nada." }]
      },
      cavitacao: {
        ev: "cavitacao",
        bancada: {
          titulo: "A outra cara do dano", conceito: "Cavitação e erosão", aviso: "Peça de comparação: rotor de bomba, e não a turbina da usina.", refs: ["Aula 10", "Foto: Erik Axdahl, CC BY-SA 2.5, Wikimedia Commons"],
          etapas: [
            { tipo: "marcar", img: "cavitacao_rotor.webp", larg: [1200, 700], descr: "Rotor metálico de três pás: partes polidas e bordas ásperas, com aspecto de esponja", alt: "Rotor de bomba com cavitação",
              instrucao: "Marque uma área que a cavitação comeu.",
              pista: "procure metal esponjoso, cheio de crateras, perto das bordas.", fora: "Aí não é o rotor.",
              regioes: [
                { id: "borda", x: 505, y: 575, l: 420, a: 170, nome: "Borda esponjosa", certo: true, retorno: "Isso. Cada cratera é obra de bolhas que implodiram junto ao metal." },
                { id: "ponta", x: 850, y: 300, r: 85, nome: "Borda roída", certo: true, retorno: "Isso. A borda desta pá perdeu o contorno, comida aos poucos." },
                { id: "pa", x: 230, y: 180, r: 120, nome: "Pá polida", retorno: "Aqui o metal está liso e inteiro. Procure onde ele perdeu o brilho." },
                { id: "cubo", x: 600, y: 95, r: 90, nome: "Cubo", retorno: "É o encaixe do eixo, usinado. A água não passa rápido por ele." }
              ] },
            { tipo: "escolher", instrucao: "Na turbina há também sulcos alinhados com a água. Quem fez esses sulcos?",
              pista: "o que risca na direção em que a água corre?",
              opcoes: [
                { t: "As mesmas bolhas", retorno: "Bolha que implode martela num ponto e deixa cratera, e não risco." },
                { t: "A ferrugem", retorno: "Ferrugem, sozinha, não explica riscos na direção da água." },
                { t: "A areia em suspensão", certo: true, retorno: "Isso: erosão. Os grãos duros riscam no sentido do escoamento." }
              ] },
            { tipo: "escolher", instrucao: "Os dois danos agem juntos. O que esperar da perda de metal?",
              pista: "uma superfície riscada ajuda ou atrapalha a formação de bolhas?",
              opcoes: [
                { t: "Pode passar da soma dos dois", certo: true, retorno: "Isso. O sulco ajuda a formar bolhas, e a cratera enfraquece o metal para a areia." },
                { t: "A soma exata dos dois", retorno: "Seria assim se um não ajudasse o outro." },
                { t: "Só o maior dos dois", retorno: "Os dois tiram metal, e um prepara o caminho do outro." }
              ] }
          ],
          registro: function () { return "Crateras: cavitação. Sulcos alinhados: erosão por areia. Juntas, podem tirar mais metal que a soma."; }
        },
        falas: ["Perto da saída das pás o dano muda de cara: em vez dos sulcos alinhados da erosão, a superfície fica esponjosa, cheia de crateras arredondadas.",
                "Passando o dedo, parece pedra-pomes. É cavitação, e ela está bem em cima da região já rasgada pela areia."],
        prof: "Sinergia, e das más. A erosão rasga a superfície e cria os núcleos onde a bolha se forma; a cavitação arranca o que a erosão enfraqueceu. Juntas causam bem mais dano do que somadas separadamente."
      },
      revestimento: {
        ev: "revestimento",
        bancada: {
          titulo: "Quanto a dureza compra", conceito: "Dureza e desgaste", quando: "depois", aviso: "Exemplo de deslizamento da Aula 10. Mostra a tendência, e não a erosão desta turbina.", refs: ["Aula 10"],
          etapas: [
            { tipo: "regua", varia: { instrucao: "Agora o desgaste tem de cair para 1 mm³. Que dureza é preciso?", pista: "volume é 5 dividido pela dureza.", aceita: [4.95, 5.05], alvo: 5, linha: [1, "1 mm³"], antes: "Ainda perde mais de 1 mm³. Endureça mais.", depois: "Já perde menos de 1 mm³. Volte um pouco.", certo: "5 GPa. De 2 para 5, a dureza subiu 2,5 vezes, e o desgaste caiu 2,5 vezes." }, instrucao: "Com dureza de 2 GPa, o par do exemplo perde 2,5 mm³. Aumente a dureza até o desgaste cair à metade.",
              pista: "a dureza está embaixo, na divisão. Metade de 2,5 é 1,25.", rotulo: "Dureza da superfície", un: "GPa", min: 1, max: 8, passo: 0.1, inicio: 2, casas: 1, aceita: [3.95, 4.05], alvo: 4,
              leitura: function (h) { return w.Bancada.num(h, 1) + " GPa → " + w.Bancada.num(5 / h, 2) + " mm³ perdidos"; },
              desenhar: function (h) { return w.Bancada.grafico({ x: [1, 8], y: [0, 5], mx: [1, 2, 3, 4, 5, 6, 7, 8], my: [0, 1, 2, 3, 4, 5], ex: "dureza (GPa)", ey: "volume perdido (mm³)",
                f: function (v) { return 5 / v; }, v: h, linhas: [{ y: 1.25, t: "metade: 1,25" }], alt: "Volume perdido por dureza da superfície", leitura: this.leitura(h) }); },
              retorno: function (h) { return h < 3.95 ? "Ainda perde mais que a metade. Endureça mais." : "Já perde menos da metade. Volte um pouco."; },
              certo: function () { return "O dobro da dureza, metade do desgaste. A unidade 3, revestida, também perde cerca de metade."; } },
            { tipo: "escolher", instrucao: "Então por que não fazer a pá inteira de material muito duro?",
              pista: "o que costuma cair quando a dureza sobe?",
              opcoes: [
                { t: "Porque a areia deixaria de escorregar", retorno: "Superfície dura não segura areia. Pense em como a pá reagiria a uma pedra." },
                { t: "Porque ele costuma ser mais frágil", certo: true, retorno: "Isso. O revestimento põe a dureza na superfície e deixa a tenacidade no miolo." },
                { t: "Porque a dureza não importa na erosão", retorno: "Importa: quartzo mais duro que o aço arranca material." }
              ] }
          ],
          registro: function () { return "Na lei de desgaste da aula, o dobro da dureza dá metade da perda. Duro por fora, tenaz por dentro."; }
        },
        falas: ["Ficha da unidade 3: em 2002 as pás e os bicos receberam revestimento de carboneto de tungstênio por aspersão térmica. Foi um teste que ninguém acompanhou.",
                "Duas estações chuvosas depois, a perda de espessura medida nela é cerca de metade da das outras, e o rendimento cai menos.",
                "A solução está funcionando aqui dentro há dois anos, e ninguém reparou."],
        prof: "Evidência de SOLUÇÃO, não de problema. É a carta mais forte na frente de quem assina orçamento: você não está pedindo uma aposta, está pedindo para repetir o que a própria usina já provou."
      },
      mateo: {
        falas: [{ q: "mateo", t: "Eu enchi de solda e esmerilhei essas pás cinco vezes. Toda parada. É o meu trabalho e eu sei fazer." },
                { q: "mateo", t: "Só que a solda que eu ponho aguenta menos que o metal original, e no ano seguinte gasta mais rápido. A gente está correndo atrás e perdendo." }]
      }
    },

    decisor: { npc: "ines", elenco: "ines", cargo: "direção de operação da usina" },
    gate: {
      incompleto: "O orçamento fecha depois de amanhã. Com {n} de {total} anotações eu não mudo uma linha dele. Traga o caso inteiro.",
      pedeLaudo: "Certo. Antes do pedido de dinheiro, quero ver a espinha: o que se observa, qual é o mecanismo e qual é a causa de fundo.",
      posLaudo: "Erosão por quartzo, com cavitação em cima... e a nossa desarenação não dando conta na cheia. Fale, mas venha com número."
    },
    laudo: {
      modo: ["Perda progressiva de material nas pás e nos bicos, com queda de rendimento a cada estação chuvosa",
             "Trincas de fadiga na raiz das pás do rotor",
             "Corrosão generalizada do rotor pela água ácida"],
      mecanismo: ["Erosão por partículas duras em suspensão, agravada por cavitação na saída das pás",
                  "Fluência do aço do rotor pela temperatura de operação",
                  "Desgaste adesivo entre o rotor e a carcaça"],
      causa: ["Aço inoxidável do rotor de qualidade inferior ao especificado",
              "Sedimento de quartzo em concentração de pico muito acima do que a desarenação remove, sobre superfícies sem revestimento adequado",
              "Operação da unidade fora do ponto de melhor rendimento"],
      corretas: { modo: 0, mecanismo: 0, causa: 1 },
      retornos: {
        modo: { 1: "Não há trinca na raiz das pás. Há metal que some, ano após ano.", 2: "Os sulcos seguem a água. Corrosão não escolhe direção." },
        mecanismo: { 1: "Fluência pede temperatura alta. Aqui a máquina trabalha com água fria.", 2: "Não há contato entre rotor e carcaça. Quem toca as pás é a água com areia." },
        causa: { 0: "O aço é o previsto. O quartzo é mais duro do que ele.", 2: "O rendimento cai na estação da areia, em todas as unidades sem revestimento." }
      }
    },

    objecoes: [
      { texto: "Desgaste em turbina é natural. A gente recupera com solda toda parada e segue. Isso está no orçamento há vinte anos.",
        errado: "Recuperar com solda é correr atrás. Que evidências mostram o tamanho real da perda e que o remendo piora o ano seguinte?",
        respostas: [
          { ev: "rendimento", ganho: 25, reacao: "Quatro por cento por estação, e a base descendo degrau a degrau... Isso em megawatt-hora, ao longo de cinco anos, é mais caro que qualquer reforma que você venha pedir." },
          { ev: "bico", ganho: 15, reacao: "E o bico perdeu o perfil. Então parte do que eu perco não é metal, é a forma que faz a máquina funcionar." }
        ] },
      { texto: "Então compramos rotores de aço mais resistente. É a solução direta e eu já tenho fornecedor.",
        errado: "Aço mais duro não resolve contra partícula mais dura ainda. Que evidências mostram o que está na água e o que já funcionou aqui dentro?",
        respostas: [
          { ev: "quartzo", ganho: 25, reacao: "O quartzo é mais duro que qualquer inox que eu possa comprar... então eu ia gastar uma fortuna para gastar de novo. Que bom que você chegou antes da assinatura." },
          { ev: "revestimento", ganho: 20, reacao: "A unidade 3 gasta METADE desde 2002? E ninguém me contou isso em dois anos? Isso muda a conversa inteira." }
        ] },
      { texto: "A água é a que Deus manda. Não posso mudar o rio, e desarenador maior é obra cara demais para este ano.",
        errado: "Ela precisa ver que a água muda ao longo do ano e que o dano tem mais de um mecanismo. Que evidências mostram o pico e a sinergia?",
        respostas: [
          { ev: "sedimento", ganho: 20, reacao: "Um dedo de areia por litro na cheia, quase nada na seca. Então não é o rio inteiro: são três meses. Dá para operar diferente nesses três meses." },
          { ev: "cavitacao", ganho: 20, reacao: "E ainda tem cavitação em cima do que a areia já rasgou. Se os dois se ajudam, atacar um só ia me dar metade do resultado. Está bem. Eu abro a linha no orçamento." }
        ] }
    ],

    vitoria: {
      alternativa: "Inés troca a compra de rotores sobressalentes por três medidas: revestimento de carboneto de tungstênio nas pás e bicos de todas as unidades, no padrão que a unidade 3 já provou; ampliação do desarenador com operação reforçada nos três meses de pico; e um regime de despacho que evita operar fora do ponto ótimo durante a cheia. Duas estações depois, a queda sazonal de rendimento cai para menos de um por cento e a usina para de trocar rotor.",
      real: "Erosão hidroabrasiva é o principal problema de manutenção das hidrelétricas dos Andes e do Himalaia, onde os rios carregam sedimento com alto teor de quartzo. As perdas típicas combinam queda de rendimento, paradas para recuperação e substituição de componentes, e a literatura registra reduções de rendimento de vários por cento por estação chuvosa em usinas sem desarenação adequada. Revestimentos de carboneto de tungstênio aplicados por aspersão térmica (HVOF) são a solução consolidada, e a interação entre erosão por partícula e cavitação é reconhecidamente sinérgica: o dano combinado supera a soma dos danos isolados.",
      refs: ["THAPA, B.; CHAUDHARY, P.; DAHLHAUG, O. G. — sediment erosion in hydro turbines",
             "PADHY; SAINI (2008), Renewable and Sustainable Energy Reviews 12(7)",
             "Referências da Aula 10 do pack"]
    },
    derrota: {
      real: "Inés aprova a compra dos rotores sobressalentes de sempre. Nas duas estações seguintes o rendimento continua caindo quatro por cento por cheia, com a linha de base descendo; a unidade 1 sai de operação por 40 dias para recuperação de emergência das pás, no pico da demanda, e o custo acumulado da erosão supera com folga o que teria custado revestir e desarenar. O material perdido não voltou, e a informação para evitar tudo isso estava dentro da própria usina, na ficha da unidade 3.",
      refs: ["PADHY; SAINI (2008), Renewable and Sustainable Energy Reviews 12(7)",
             "Referências da Aula 10 do pack"],
      dica: "Inés decide com planilha na mão. Contra 'desgaste é natural', o gráfico de rendimento; contra 'compramos aço melhor', a dureza do quartzo e a unidade 3; contra 'não posso mudar o rio', a sazonalidade do sedimento e a sinergia com a cavitação."
    }
  });
})(window);
