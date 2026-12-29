/* ============================================================
   Chrono Bancada — conteudo_cap07.js
   Capítulo 7 (Aula 07): sítio do observatório, Hanford, meados
   dos anos 1990. O isolamento sísmico multiestágio.
   Missão: convencer o comitê de revisão a financiar a cadeia de
   isolamento ANTES de tentar medir, em vez de erguer o
   instrumento e depois ver quanto isolamento falta.

   NPCs de época fictícios representativos; nenhuma figura real
   aparece como personagem. Os fatos do epílogo são os
   documentados por MATICHARD et al. (2015), o artigo da Aula 07:
   na primeira geração, construída nos anos 1990, soluções ativas
   foram PROPOSTAS e as pilhas passivas foram preferidas; a
   geração seguinte adotou onze pré-isoladores hidráulicos por
   observatório, cinco plataformas internas de um estágio e cinco
   de dois estágios, com os espelhos pendurados no último estágio
   de suspensões em pêndulo de quatro estágios; os sensores
   inerciais atuam até cerca de 0,1 Hz e a banda de observação
   fica acima de 10 Hz; e a mistura de sensores compra atenuação
   acima de ~100 mHz ao custo de AMPLIFICAR abaixo dela.
   ============================================================ */
(function (w) {
  "use strict";

  var SANDOVAL = { sprite: "pb_sandoval", corpo: "A", pele: 3, cabelo: { estilo: 1, cor: 6 }, mobilidade: "pe", roupa: "terno", oculos: true };
  var ROSALIND = { sprite: "pb_rosalind", corpo: "B", pele: 1, cabelo: { estilo: 4, cor: 2 }, mobilidade: "pe", roupa: "jaleco" };
  var DUANE = { sprite: "pb_duane", corpo: "A", pele: 0, cabelo: { estilo: 2, cor: 3 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var HYUNJU = { sprite: "pb_hyunju", corpo: "B", pele: 2, cabelo: { estilo: 5, cor: 0 }, mobilidade: "pe", roupa: "jaleco", oculos: true };

  w.Capitulo.montar({
    id: "cap07", aula: 7,
    titulo: "Capítulo 7: o chão que nunca para",
    epoca: "Sítio do observatório · Hanford · anos 1990",
    conceitoChave: "rigidez, dinâmica e o piso de ruído da bancada",
    viagem: { ano: 1996, lugar: "HANFORD, WASHINGTON",
              detalhe: "meados dos anos 1990 · o sítio, na véspera da revisão de orçamento" },
    kit: "Martelo de impacto",
    cartao: {
      titulo: "HANFORD, WASHINGTON",
      sub: "meados dos anos 1990 · sítio do observatório em obras",
      texto: "Quatro quilômetros de tubo de vácuo estão sendo assentados no deserto para medir " +
             "um deslocamento absurdamente pequeno. O comitê de revisão se reúne amanhã e vai " +
             "cortar a cadeia de isolamento sísmico, com um argumento razoável: construir o " +
             "instrumento primeiro, medir, e só depois ver quanto isolamento falta.",
      botao: "Entrar nos anos 1990 ▶"
    },
    elenco: {
      sandoval: { nome: "Dr. Emmett Sandoval", tag: "presidente do comitê de revisão", av: SANDOVAL },
      rosalind: { nome: "Rosalind Tapp", tag: "sismóloga do sítio", av: ROSALIND },
      duane: { nome: "Duane Kettle", tag: "encarregado da obra civil", av: DUANE },
      hyunju: { nome: "Hyun-Ju Park", tag: "engenharia de controle", av: HYUNJU }
    },
    chegada: [
      "Galpão de montagem no meio do nada, cheiro de vácuo limpo e de concreto novo. Nas bancadas, plataformas desmontadas que ninguém de fora entenderia serem instrumentos: molas, massas, atuadores e sensores.",
      "Seis evidências nesta época. Uma está com a engenheira de controle, e outra na sala do comitê, que é onde a decisão sai."
    ],

    ev: {
      sismografo: { nome: "O chão nunca para", conceito: "Piso de ruído: o ambiente é dado de entrada",
        texto: "O registro do sismógrafo do sítio, três dias seguidos, e nenhum trecho é reta. O traço soma três coisas: a maré terrestre, lenta e enorme; o microssismo, que é o oceano batendo na costa a centenas de quilômetros e chega aqui com período de segundos; e o ruído de gente, que é tráfego, máquina e vento. O deserto silencia o terceiro e não toca nos dois primeiros. O chão escolhido é o mais quieto que se achou, e ainda assim se move muito mais do que o instrumento pode tolerar." },
      pilha: { nome: "A pilha passiva e o preço dela", conceito: "Isolador passivo: atenua acima, amplifica na ressonância",
        texto: "A solução barata e robusta: empilhar molas e massas. Um estágio desses atenua bem ACIMA da própria frequência de ressonância, não faz nada abaixo dela, e AMPLIFICA justamente em cima dela. É previsível, não quebra e não injeta ruído próprio. E é surdo exatamente onde mora o que mais incomoda aqui, que é a parte lenta do movimento do chão." },
      hidraulico: { nome: "O pré-isolador hidráulico, fora do vácuo", conceito: "Etapa grosseira: manter o resto dentro da faixa",
        texto: "A plataforma proposta para fora da câmara de vácuo, sobre atuadores hidráulicos com curso da ordem de um milímetro. Ela não faz isolamento fino: posiciona, alinha e rejeita o movimento lento, a maré, o microssismo e o ruído de gente. É a etapa que impede as outras de saírem de faixa, e é ela que decide quantas horas por dia o instrumento fica utilizável." },
      inercial: { nome: "Isolamento ativo inercial", conceito: "Realimentação: medir a própria plataforma",
        texto: "Sensores inerciais de baixo ruído medem o movimento da PRÓPRIA plataforma, e a malha empurra contra ele com atuadores. Diferente do passivo, isso funciona até frequências muito baixas, da ordem de um décimo de hertz, que é onde a pilha de molas é surda. O preço é conhecido: malha exige sensor, e sensor tem ruído próprio, que a malha injeta de volta na plataforma." },
      mistura: { nome: "A mistura de sensores, e onde ela piora", conceito: "Toda escolha de filtro compra numa banda e paga noutra",
        texto: "No console, o desenho dos filtros complementares: o sensor relativo manda em baixa frequência, o inercial manda em alta, e os dois são somados. Ao lado, escrito pelo próprio projetista, o preço: a mistura compra atenuação acima de cerca de cem milihertz AMPLIFICANDO o movimento logo abaixo, perto da frequência de cruzamento. A plataforma fica melhor onde interessa e pior num pedaço da faixa, e isso está no projeto, não escondido nele." },
      cascata: { nome: "O desenho da suspensão em cascata", conceito: "Estágios em série: a atenuação multiplica",
        texto: "Na sala do comitê, o desenho grande: o espelho pendurado no ÚLTIMO estágio de uma suspensão de quatro estágios em cascata, e a cascata inteira montada sobre a plataforma isolada. Cada estágio atenua acima da sua própria frequência, e em série as atenuações se multiplicam. É assim que se chega à banda de observação, acima de dez hertz, com o que sobra do movimento do chão reduzido a uma fração que a folha de requisitos consegue escrever." }
    },

    mapaA: {
      sala: "cap07_a",
      linhas: [
        "########################",
        "#..Sss..........Sss....#",
        "#......................#",
        "#.Bbb....Bbb....Bbb....#",
        "#......................#",
        "#..........cc..........#",
        "#......................#",
        "#.Bbb....MM.....Bbb....#",
        "#......................#",
        "#....q............gg...p",
        "#......................#",
        "########################"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        B: { tile: "chao_lab", solido: true, obj: "bancada" },
        b: { tile: "chao_lab", solido: true },
        S: { tile: "chao_lab", solido: true, obj: "prateleira" },
        s: { tile: "chao_lab", solido: true },
        M: { tile: "maquina", solido: true },
        c: { tile: "console", solido: true },
        q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 8 },
      local: "🔭 Galpão de montagem · sítio do observatório · anos 1990",
      luz: { cor: "#cdd9ff", alpha: 0.10 },
      pontos: [
        { x: 3, y: 1, id: "sismografo", rotulo: "Registro do sismógrafo" },
        { x: 2, y: 3, id: "pilha", rotulo: "Pilha passiva de molas" },
        { x: 9, y: 7, id: "hidraulico", rotulo: "Pré-isolador hidráulico" },
        { x: 11, y: 5, id: "mistura", rotulo: "Console dos filtros" },
        { x: 23, y: 9, id: "porta_sala", rotulo: "Sala do comitê" }
      ],
      npcs: [
        { x: 14, y: 4, id: "hyunju", nome: "Hyun-Ju Park", avatar: HYUNJU, dir: 0 },
        { x: 7, y: 2, id: "rosalind", nome: "Rosalind Tapp", avatar: ROSALIND, dir: 0 },
        { x: 19, y: 8, id: "duane", nome: "Duane Kettle", avatar: DUANE, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap07_b",
      linhas: [
        "###############",
        "#..qq.........#",
        "#.............#",
        "#....mmmm.....#",
        "#....mmmm..g..#",
        "#.............#",
        "#......p......#",
        "###############"
      ],
      legenda: {
        ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 7, y: 5 },
      local: "🏛️ Sala do comitê de revisão · o desenho na parede",
      luz: { cor: "#ffe4bd", alpha: 0.10 },
      pontos: [
        { x: 11, y: 4, id: "cascata", rotulo: "Desenho da suspensão" },
        { x: 7, y: 6, id: "porta_hall", rotulo: "Voltar ao galpão" }
      ],
      npcs: [
        { x: 4, y: 2, id: "sandoval", nome: "Dr. Emmett Sandoval", avatar: SANDOVAL, dir: 0 }
      ]
    },
    portas: { porta_sala: "B", porta_hall: "A" },

    achados: {
      sismografo: {
        ev: "sismografo",
        falas: ["Na prateleira, o rolo do sismógrafo do sítio, três dias desenrolados sobre a bancada. Nenhum trecho é reta.",
                "A sismóloga já separou o traço em três: a maré terrestre, lenta e de amplitude enorme; o microssismo, que é o oceano batendo na costa a centenas de quilômetros daqui e chega com período de segundos; e o ruído de gente, tráfego, máquina, vento.",
                "O deserto resolveu o terceiro. Os dois primeiros continuam inteiros, e são justamente os lentos."],
        prof: "Comece por aqui, sempre: o ambiente é DADO DE ENTRADA do projeto de bancada, não imprevisto. Escolher um sítio quieto é a primeira etapa de isolamento, e ela tem um teto: contra a maré e o microssismo não existe deserto que ajude."
      },
      pilha: {
        bancada: {
          titulo: "Onde a mola ajuda e onde piora", conceito: "Isolamento de vibração", quando: "depois", aviso: "Base do exemplo da Aula 07: 10 Hz e amortecimento de 0,10. Não é a do observatório.", refs: ["Aula 07"],
          etapas: [
            { tipo: "prever", instrucao: "Uma base sobre molas tem frequência natural de 10 Hz. Se o piso vibrar a 10 Hz, a base:",
              opcoes: [ { t: "fica parada", volta: "O isolamento só vem bem acima de 10 Hz." }, { t: "se mexe igual ao piso", volta: "Isso acontece em vibração bem mais lenta." }, { t: "se mexe mais que o piso", certo: true } ], depois: "É a ressonância: cerca de cinco vezes mais. Veja o pico no gráfico." },
            { tipo: "regua", varia: { instrucao: "Qual é a menor frequência, na régua, em que a base se mexe menos da metade do que o piso?", pista: "procure onde a curva desce abaixo de 0,5.", aceita: [18, 18], alvo: 18, linha: [0.5, "metade do piso"], antes: "Aqui a base ainda se mexe mais da metade do piso.", depois: "Aqui já é menos da metade. Ache onde começa.", certo: "18 Hz, quase o dobro da frequência natural. Isolar bem pede distância do pico." }, instrucao: "Qual é a menor frequência do piso, na régua, em que a base se mexe menos que ele?",
              pista: "procure onde a curva desce abaixo da linha de 1.", rotulo: "Frequência do piso", un: "Hz", min: 2, max: 40, passo: 1, inicio: 5, casas: 0, aceita: [15, 15], alvo: 15,
              leitura: function (f) { return w.Bancada.num(f) + " Hz → a base se mexe " + w.Bancada.num(w.Bancada.transm(f / 10), 2) + " vez o piso"; },
              desenhar: function (f) { return w.Bancada.grafico({ x: [2, 40], y: [0, 6], mx: [5, 10, 15, 20, 25, 30, 35, 40], my: [0, 1, 2, 3, 4, 5, 6], ex: "frequência do piso (Hz)", ey: "movimento da base ÷ piso",
                f: function (v) { return w.Bancada.transm(v / 10); }, v: f, linhas: [{ y: 1, t: "igual ao piso" }], alt: "Movimento da base em relação ao piso, por frequência", leitura: this.leitura(f) }); },
              retorno: function (f) { return f < 15 ? "Aqui a base se mexe tanto quanto o piso, ou mais." : "Aqui já isola. Ache onde começa."; },
              certo: function () { return "Pouco acima de 14 Hz, ou 1,41 vez a frequência natural. A 30 Hz, só chega 0,145. O chão lento, a mola não filtra."; } }
          ],
          registro: function () { return "A mola amplia na própria frequência e só isola acima de 1,41 vez ela. O movimento lento do chão pede outra solução."; }
        },
        ev: "pilha",
        falas: ["Numa bancada, um estágio de pilha passiva desmontado: massa, mola, massa, mola. Simples de entender e de fabricar.",
                "A curva colada ao lado conta a história inteira: acima da frequência de ressonância a pilha atenua muito bem; abaixo dela não faz absolutamente nada; e EM CIMA dela amplifica.",
                "E o que incomoda aqui, pelo rolo que você acabou de ver, está lá embaixo."],
        prof: "Note o que a curva dessa pilha diz de si mesma: ela tem uma banda em que ajuda, uma em que é inútil e uma em que atrapalha. Isolador nenhum é bom em toda a faixa; a pergunta de projeto não é 'isola?', é 'isola ONDE, e o que piora em troca'."
      },
      hidraulico: {
        ev: "hidraulico", requer: "sismografo",
        trava: ["Você ainda não sabe do que precisa se defender. Comece pelo registro do sismógrafo."],
        falas: ["No chão do galpão, a plataforma de pré-isolamento montada para ensaio, com atuadores hidráulicos nos cantos. Curso da ordem de um milímetro, o que para um instrumento óptico é uma enormidade.",
                "Ela não é o isolamento fino. É a etapa grosseira: posiciona, alinha, e rejeita o movimento lento, a maré, o microssismo e o barulho de gente.",
                "A anotação na lateral é prática: é ela que decide quantas horas por dia o instrumento fica utilizável."],
        prof: "Repare no papel dela, que é o mais subestimado numa cadeia de medição: manter as etapas seguintes DENTRO DA FAIXA. Um estágio grosseiro que não mede nada com precisão pode ser o que permite a todos os outros funcionarem, e o custo dele não aparece em nenhuma especificação de sensibilidade."
      },
      hyunju: {
        ev: "inercial",
        falas: [{ q: "hyunju", t: "A pilha de molas não enxerga o movimento lento, e nós precisamos exatamente dele. Então a plataforma mede a si mesma: sensor inercial de baixo ruído em cima dela, e a malha empurra contra o que ele lê." },
                { q: "hyunju", t: "Isso funciona até frequências muito baixas, da ordem de um décimo de hertz. Nenhum arranjo passivo do tamanho deste galpão chega lá." },
                { q: "hyunju", t: "E o preço eu digo antes que o comitê pergunte: malha exige sensor, sensor tem ruído próprio, e a malha injeta esse ruído de volta na plataforma. A briga do projeto inteiro é decidir em que frequência cada um manda." }],
        prof: "Ela acabou de descrever a diferença entre isolar e CONTROLAR. O passivo não sabe o que está fazendo; o ativo sabe, e por isso pode errar. Bancada com realimentação ganha banda e herda o ruído do próprio sensor, e quem projeta tem de saber onde a troca compensa."
      },
      mistura: {
        ev: "mistura", requer: "inercial",
        trava: ["O console dos filtros só faz sentido depois de você entender por que há dois tipos de sensor. Fale com a engenharia de controle primeiro."],
        falas: ["No console, o desenho dos filtros complementares, um subindo e o outro descendo, cruzando-se no meio.",
                "Em baixa frequência manda o sensor relativo; em alta, o inercial; e os dois são somados de modo que a resposta total seja unitária.",
                "Do lado, à mão, o preço escrito pelo próprio projetista: a mistura compra atenuação acima de cerca de cem milihertz AMPLIFICANDO o movimento logo abaixo, perto do cruzamento."],
        prof: "Guarde isto com carinho, porque é o oposto de esconder defeito: a bancada declara em que faixa ela PIORA para poder melhorar onde importa. Toda escolha de filtro é uma troca com endereço, e projeto honesto é o que publica o endereço."
      },
      rosalind: {
        falas: [{ q: "rosalind", t: "Passei dois anos medindo este chão antes de alguém desenhar plataforma nenhuma. É a parte do trabalho que ninguém acha interessante." },
                { q: "rosalind", t: "Sabe o que eu aprendi? Que a pergunta 'o sítio é bom?' não tem resposta sozinha. Bom comparado com quê? Só depois que existe um requisito de movimento residual é que 'bom' quer dizer alguma coisa." }]
      },
      duane: {
        falas: [{ q: "duane", t: "Eu assento a laje e o tubo. Já me pediram tolerância que eu nunca tinha visto em obra civil, e eu perguntei se não era exagero." },
                { q: "duane", t: "Me explicaram que a laje é o primeiro estágio da cadeia. Desde então eu paro o serviço quando passa caminhão pesado, e ninguém precisou mandar." }]
      },
      cascata: {
        bancada: {
          titulo: "Um estágio depois do outro", conceito: "Isolamento de vibração", quando: "depois", aviso: "Conta de treino: estágios iguais de 0,145, sem que um puxe o outro.", refs: ["Aula 07"],
          etapas: [
            { tipo: "prever", instrucao: "Cada estágio deixa passar 0,145 do movimento. Dois em série deixam passar:",
              opcoes: [ { t: "0,29, a soma", volta: "Em série, as frações se multiplicam." }, { t: "0,021, o produto", certo: true }, { t: "0,145, o mesmo", volta: "O segundo estágio também filtra." } ], depois: "O segundo recebe o que sobrou do primeiro: 0,145 × 0,145." },
            { tipo: "regua", varia: { instrucao: "E para cair mais de cem vezes? Quantos estágios, no mínimo?", pista: "cem é a linha do 2 no gráfico.", aceita: [3, 3], alvo: 3, linha: [2, "cem vezes"], antes: "Ainda não chega a cem vezes.", depois: "Passa de cem com menos estágios.", certo: "Três: mais de 300 vezes. Dois param em 48." }, instrucao: "Quantos estágios, no mínimo, para o movimento cair mais de mil vezes?",
              pista: "cada estágio divide por quase 7. Mil é a linha do 3 no gráfico.", rotulo: "Estágios em série", un: "estágios", min: 1, max: 6, passo: 1, inicio: 1, casas: 0, aceita: [4, 4], alvo: 4,
              leitura: function (n) { return w.Bancada.num(n) + (n > 1 ? " estágios" : " estágio") + " → " + w.Bancada.num(Math.pow(1 / 0.145, n)) + " vezes menor"; },
              desenhar: function (n) { return w.Bancada.grafico({ x: [1, 6], y: [0, 6], mx: [1, 2, 3, 4, 5, 6], my: [0, 1, 2, 3, 4, 5, 6], ex: "estágios em série", ey: "redução (potência de 10)",
                f: function (v) { return v * Math.log(1 / 0.145) / Math.LN10; }, v: n, linhas: [{ y: 3, t: "mil vezes" }], alt: "Redução do movimento por número de estágios", leitura: this.leitura(n) }); },
              retorno: function (n) { return n < 4 ? "Ainda não chega a mil vezes." : "Passa de mil com menos estágios."; },
              certo: function () { return "Quatro: mais de 2.200 vezes. Cada estágio só isola acima de 1,41 vez a frequência dele."; } },
            { tipo: "marcar", img: "pb_cascata.webp", larg: [1200, 675], descr: "Pilha vista de frente, de baixo para cima: base de concreto, quatro molas, placa grossa, quatro molas e tampo com um instrumento", alt: "Mesa com dois andares de molas",
              aviso: "Imagem gerada por computador, sem escala, e não a base do observatório.",
              instrucao: "Marque a peça que faz destas molas dois estágios, e não um só.",
              pista: "sem ela, as molas de cima e as de baixo agiriam como uma mola só, mais macia.", fora: "Procure entre os dois andares de molas.",
              regioes: [
                { id: "placa", x: 600, y: 356, l: 1065, a: 90, nome: "Placa intermediária", certo: true, retorno: "Isso. Com a massa desta placa, os dois andares vibram de formas diferentes. Sem ela, seriam uma mola só." },
                { id: "tampo", x: 600, y: 144, l: 1058, a: 71, nome: "Tampo de cima", retorno: "O tampo é o que se quer proteger. Procure o que fica entre as molas." },
                { id: "base", x: 598, y: 574, l: 1076, a: 128, nome: "Base de concreto", retorno: "A base se mexe junto com o piso. O isolamento começa acima dela." },
                { id: "molas", x: 598, y: 246, l: 986, a: 116, nome: "Molas de cima", retorno: "Mola sobre mola, sem massa no meio, é só uma mola mais macia." },
                { id: "molas_b", x: 598, y: 456, l: 986, a: 95, nome: "Molas de baixo", retorno: "Elas sustentam o primeiro estágio. Procure o que há entre elas e as de cima." }
              ] }
          ],
          registro: function () { return "No modelo simplificado da aula, os estágios se multiplicam: quatro de 0,145 reduzem mais de 2.200 vezes, e só acima de 1,41 vez a frequência deles."; }
        },
        ev: "cascata",
        falas: ["A parede da sala do comitê tem o desenho grande da suspensão, em corte: quatro estágios em cascata, um pendurado no outro, e o espelho no último.",
                "A cascata inteira fica montada em cima da plataforma isolada. Ou seja: isolamento ativo embaixo, passivo em série por cima.",
                "Na legenda, a conta que interessa: cada estágio atenua acima da sua própria frequência, e em série as atenuações se MULTIPLICAM. É o que leva o que sobra do chão até a banda de observação, acima de dez hertz."],
        prof: "Aqui está a resposta para 'construa primeiro e depois a gente vê': não dá para acrescentar isolamento a um instrumento pronto, porque a cadeia inteira é o instrumento. A suspensão não é acessório pendurado no espelho, é parte da medida, e ela precisa existir antes de haver o que medir."
      }
    },

    decisor: { npc: "sandoval", elenco: "sandoval", cargo: "presidente do comitê de revisão" },
    gate: {
      incompleto: "O senhor entra na sala do comitê com {n} de {total} anotações? Eu tenho uma agenda e um orçamento que não fecha. Volte com o levantamento inteiro.",
      pedeLaudo: "Seis. Está bem, o senhor foi ao galpão e ao rolo do sismógrafo, o que é mais do que a maioria faz. Antes do pedido: o que essa cadeia MEDE, onde ela MENTE e o que a VALIDA. Comece pelo 'mente', porque é o que eu vou repetir para o financiador.",
      posLaudo: "Então vocês pioram uma faixa de propósito e escrevem isso no projeto. É desconfortável e é honesto. Continue, mas eu preciso cortar alguma coisa hoje."
    },
    laudo: {
      retornos: {
        modo: { 1: "Isso é o dado de entrada. A plataforma se julga pelo que sobra.", 2: "A rigidez da mola é uma parte. O que importa é o movimento que resta." },
        mecanismo: { 0: "O hidráulico só faz a etapa grosseira. O preço escondido está na mistura.", 2: "O registro separa o vento. O que o projeto declara é outra coisa." },
        causa: { 0: "O deserto cala a gente, e não cala o mar nem a maré.", 2: "Aí o ruído aparece com tudo montado. Isolamento é requisito de projeto." }
      },
      modo: ["O movimento residual da plataforma e do ponto de suspensão do espelho, grau a grau e frequência a frequência",
             "A amplitude do movimento do solo no sítio, medida pelo sismógrafo ao longo dos três dias de campanha de caracterização",
             "A rigidez de cada estágio de mola da pilha passiva, obtida em ensaio de compressão na bancada"],
      mecanismo: ["Os atuadores hidráulicos têm folga mecânica e por isso a plataforma não repete a mesma posição de um dia para o outro",
                  "A mistura dos sensores compra atenuação acima da frequência de cruzamento AMPLIFICANDO o movimento logo abaixo dela",
                  "O galpão é grande demais e o vento faz a estrutura inteira balançar durante as medidas de calibração"],
      causa: ["Escolher um sítio ainda mais silencioso, longe da costa, e economizar a cadeia de isolamento inteira",
              "Medir o movimento residual com sensores independentes dos que fecham a malha e conferir a atenuação em toda a faixa",
              "Construir primeiro o interferômetro e acrescentar isolamento depois, conforme o ruído que de fato aparecer nas campanhas"],
      corretas: { modo: 0, mecanismo: 1, causa: 1 }
    },

    objecoes: [
      { texto: "O sítio foi escolhido a peso de ouro justamente por ser sossegado: deserto, sem cidade grande, sem linha férrea. Isolamento sísmico caro é seguro contra um problema que nós já resolvemos escolhendo o lugar.",
        errado: "A escolha do sítio é uma etapa de isolamento, e não substitui as outras. Mostre o que o deserto NÃO resolve, e mostre quem cuida disso.",
        respostas: [
          { ev: "sismografo", ganho: 20,
            reacao: "Maré terrestre e microssismo do oceano... e o deserto não faz nada contra nenhum dos dois. Eu vendi esse sítio ao conselho como solução, não como primeira etapa." },
          { ev: "hidraulico", ganho: 15,
            reacao: "E é o estágio hidráulico que rejeita justamente essa parte lenta, além de decidir quantas horas por dia a coisa funciona. Continue." }
        ] },
      { texto: "Isolamento passivo é o que se usa há décadas: barato, robusto, não tem eletrônica para dar defeito e não injeta ruído nenhum. Plataforma ativa é mais uma coisa para quebrar às três da manhã.",
        errado: "Não defenda o ativo pelo entusiasmo. Mostre a banda em que o passivo é surdo, e mostre o que o ativo alcança e a que preço.",
        respostas: [
          { ev: "pilha", ganho: 20,
            reacao: "Atenua acima, é surda abaixo e amplifica na ressonância. E o que nos incomoda está embaixo. A minha objeção acabou de virar argumento contra mim." },
          { ev: "inercial", ganho: 15,
            reacao: "Até um décimo de hertz, com o ruído do sensor entrando pela malha e declarado na proposta. Eu prefiro engenheiro que me diz o preço antes." }
        ] },
      { texto: "Vocês estão pedindo dinheiro para instalação ANTES de existir instrumento. Construa o interferômetro, meça o que aparecer, e aí a gente conversa sobre quanto isolamento falta comprar.",
        errado: "Essa é a objeção que decide o capítulo, e ela parece prudente. Mostre por que a cadeia não é acessório, e mostre que o projeto já sabe onde ele mesmo piora.",
        respostas: [
          { ev: "cascata", ganho: 20,
            reacao: "Quatro estágios em cascata sobre a plataforma, com as atenuações se multiplicando... Isso não é pendurado no instrumento depois. Isso É o instrumento." },
          { ev: "mistura", ganho: 15,
            reacao: "E vocês já sabem em que faixa vão piorar, e escreveram. Se eu cortar a cadeia, eu não compro um instrumento pior: eu compro um instrumento que não mede nada e ninguém consegue provar por quê. Está bem. Eu levo o orçamento inteiro." }
        ] }
    ],

    vitoria: {
      alternativa: "Sandoval leva o orçamento da cadeia inteira, e não o interferômetro pelado. Entram os pré-isoladores hidráulicos fora das câmaras, as plataformas internas com sensores inerciais de baixo ruído e a suspensão em cascata sob o espelho, e entra também a exigência que o comitê acrescenta de própria lavra: o movimento residual passa a ser medido por sensores independentes dos que fecham a malha, e a curva de atenuação é publicada em toda a faixa, inclusive no trecho em que o projeto piora de propósito.",
      real: "Na nossa linha do tempo a decisão foi ao contrário, e a história vale mais por isso. A primeira geração de observatórios foi construída nos anos 1990, e soluções de isolamento ATIVO chegaram a ser propostas para os experimentos iniciais; preferiram-se as pilhas passivas para sustentar e isolar os espelhos suspensos. Aquela geração operou e não detectou nada. Só na geração seguinte a cadeia multiestágio foi construída: em cada observatório, onze plataformas hidráulicas de pré-isolamento fora das câmaras de vácuo, cinco isoladores internos de um estágio para a óptica auxiliar e cinco isoladores internos de DOIS estágios carregando a óptica principal, com as massas de prova penduradas no último estágio de suspensões em pêndulo de quatro estágios. Os sensores inerciais dão isolamento ativo até cerca de 0,1 Hz; as suspensões em cascata levam a atenuação até a banda de observação, acima de 10 Hz; e a plataforma hidráulica, rejeitando maré, microssismo e ruído humano, aumentou muito o tempo em que o detector fica utilizável. A mistura de sensores, exatamente como no laudo, compra isolamento acima de cerca de 100 mHz ao custo de amplificar o movimento abaixo disso, e isso está escrito no artigo. Matichard e colaboradores publicaram a revisão dessa cadeia em 2015, no mesmo ano da primeira detecção direta de ondas gravitacionais.",
      refs: ["MATICHARD, F. et al. (2015), Seismic isolation of Advanced LIGO: review of strategy, instrumentation and performance, Class. Quantum Grav. 32(18):185003",
             "Referências da Aula 07 do pack"]
    },
    derrota: {
      real: "LINHA ALTERNATIVA: Sandoval corta a cadeia e aprova o interferômetro com o isolamento mínimo. O instrumento fica pronto, bonito, e o que ele registra é o chão: maré, microssismo e caminhão. Ninguém consegue dizer se o sinal procurado está ausente ou apenas enterrado, porque a bancada não tem piso de ruído conhecido, e sem piso de ruído um resultado negativo não significa nada. Anos de operação depois, a conclusão é que faltava isolamento, que era o que estava escrito na proposta cortada. O QUE DE FATO ACONTECEU: a primeira geração foi construída nos anos 1990 com pilhas passivas, embora soluções ativas tivessem sido propostas, e não detectou. A geração seguinte adotou a cadeia multiestágio, com onze pré-isoladores hidráulicos por observatório, cinco isoladores internos de um estágio, cinco de dois estágios e suspensões em pêndulo de quatro estágios sob os espelhos, com isolamento ativo até cerca de 0,1 Hz e banda de observação acima de 10 Hz. Matichard e colaboradores publicaram a revisão em 2015, no mesmo ano da primeira detecção direta. Você sabia, e saber não bastou: conhecimento só evita dado errado quando vira decisão de quem decide.",
      refs: ["MATICHARD, F. et al. (2015), Class. Quantum Grav. 32(18):185003"],
      dica: "Sandoval não é obtuso: ele tem orçamento que não fecha e a objeção dele sobre construir primeiro parece prudência. Cada objeção tem duas evidências. Contra 'o sítio já resolve', o sismógrafo e o estágio hidráulico; contra 'passivo basta', a curva da pilha e o alcance do ativo; contra 'meça primeiro', a cascata que É o instrumento e a mistura que já declara onde piora."
    }
  });
})(window);
