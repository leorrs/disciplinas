/* ============================================================
   Chrono Falha — conteudo_cap12.js
   Capítulo 12 (Aula 12): oficina de revisão de motores, 17 de
   julho de 1989. Missão: convencer o supervisor a reprovar o disco
   de titânio do motor 2 antes do voo do dia seguinte.
   NPCs fictícios representativos; epílogo factual (refs Aula 12).
   ============================================================ */
(function (w) {
  "use strict";

  var DALE = { sprite: "af_dale_hutchins", corpo: "A", pele: 1, cabelo: { estilo: 1, cor: 5 }, mobilidade: "pe", roupa: "uniforme" };
  var GRETA = { sprite: "af_greta", corpo: "B", pele: 2, cabelo: { estilo: 6, cor: 4 }, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var OMAR = { sprite: "af_omar", corpo: "A", pele: 4, cabelo: { estilo: 3, cor: 0 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var JUNE = { sprite: "af_june", corpo: "B", pele: 5, cabelo: { estilo: 8, cor: 0 }, mobilidade: "cadeira", roupa: "campo" };

  w.Capitulo.montar({
    id: "cap12", aula: 12,
    titulo: "Capítulo 12: o defeito que nasceu no lingote",
    epoca: "Oficina de revisão de motores · julho de 1989",
    conceitoChave: "defeito de fabricação, inclusão e inspeção não destrutiva",
    viagem: { ano: 1989, lugar: "OFICINA DE REVISÃO DE MOTORES", detalhe: "17 de julho · o disco do motor 2 na bancada" },
    kit: "Lanterna UV de líquido penetrante",
    cartao: {
      titulo: "OFICINA DE REVISÃO DE MOTORES",
      sub: "17 de julho de 1989 · dois dias antes de um voo comum",
      texto: "O disco de titânio do fan do motor 2 está na bancada, entre duas revisões. Ele foi forjado " +
             "a partir de um lingote de 1971 e já passou por duas inspeções por líquido penetrante que " +
             "não acharam nada. Depois de amanhã o avião vai de Denver para Chicago com " +
             "296 pessoas a bordo, e esse disco vai girar a mais de mil rotações por minuto.",
      botao: "Entrar em 1989 ▶"
    },
    elenco: {
      dale: { nome: "Dale Hutchins", tag: "supervisão da oficina", av: DALE },
      greta: { nome: "Greta", tag: "metalurgia da oficina", av: GRETA },
      omar: { nome: "Omar", tag: "inspetor de ensaios não destrutivos", av: OMAR },
      june: { nome: "June", tag: "engenharia de sistemas da frota", av: JUNE }
    },
    chegada: [
      "Cheiro de solvente e o brilho azulado das lâmpadas UV. O disco está ali, limpo, aparentemente perfeito, esperando o carimbo de aprovado.",
      "Seis evidências. Aula 12: o defeito deste capítulo não foi feito por ninguém que você vai conhecer. Ele nasceu numa fundição em 1971 e viajou dezoito anos até esta bancada."
    ],

    ev: {
      inclusao: { nome: "Uma ilha dura dentro do titânio", conceito: "Inclusão hard alpha de fusão",
        texto: "Greta explica o vilão: na fusão a vácuo do titânio, se entra nitrogênio, forma-se uma região estabilizada em fase alfa, muito mais dura e muito mais frágil que o metal em volta. Chama-se hard alpha. Ela não some na forja nem no tratamento térmico: só muda de forma e viaja com a peça. É um caco de vidro dentro de um pedaço de borracha, e a peça inteira parece normal por fora." },
      usinagem: { nome: "O defeito ficou logo abaixo da superfície", conceito: "A usinagem expõe o defeito",
        texto: "Reconstruindo o histórico da peça: a inclusão ficou a poucos décimos de milímetro da superfície usinada do furo central do cubo, exatamente a região de maior tensão do disco. Enquanto ela estava enterrada no meio do metal, era um problema adormecido. A usinagem a trouxe para a vizinhança da superfície e a tensão fez o resto: encontrou um ponto duro, frágil e cercado de tensão máxima." },
      fadiga: { nome: "Quinze mil ciclos crescendo", conceito: "Iniciação em defeito, propagação por fadiga",
        texto: "Estimativa a partir do espaçamento das marcas: a trinca cresceu de forma progressiva por algo em torno de 15 mil ciclos de voo, partindo da inclusão em direção à borda. Cada decolagem é um ciclo de rotação e temperatura. A peça não falhou por ser mal projetada: ela falhou porque começou a vida com uma trinca pronta esperando ciclos." },
      penetrante: { nome: "Duas inspeções que não acharam", conceito: "Conforme o procedimento e ainda assim cego",
        texto: "Registro das duas últimas revisões: inspeção por líquido penetrante fluorescente, executada conforme o procedimento, resultado sem indicação. E, no entanto, a trinca já tinha comprimento suficiente para ser vista. O que falha aqui não é o esforço de Omar: é uma cadeia de banho, tempo de penetração, lavagem, revelador e iluminação em que qualquer elo mal calibrado apaga a indicação inteira." },
      cor: { nome: "A mancha que ninguém quis olhar", conceito: "Sinal visível ignorado",
        texto: "Sob a luz certa e com ângulo rasante, a região próxima ao furo do cubo tem tonalidade levemente diferente, e o durômetro portátil acusa dureza claramente maior num ponto de poucos milímetros. Está visível, é mensurável, e não está em nenhum procedimento de inspeção da oficina, porque ninguém escreveu um procedimento para procurar aquilo." },
      hidraulica: { nome: "Três sistemas, um só lugar", conceito: "Redundância que não é independente",
        texto: "June abre o desenho da aeronave: os três sistemas hidráulicos são independentes em bomba, reservatório e tubulação, e passam todos pela mesma seção estreita da cauda, atrás do motor 2. Se esse disco estilhaçar, os fragmentos atravessam a região onde os três se encontram. A redundância existe no papel e não existe no espaço: três sistemas que compartilham um único ponto de vulnerabilidade valem, ali, por um." }
    },

    /* Oficina de revisão de verdade: três BANCADAS de 3×1 (o disco vai numa
       delas), as ESTANTES de peças na parede do fundo, dois PALETES de 2×2 com
       caixas e filme stretch e duas cadeiras. B/b bancada, S/s estante,
       V/v palete, C cadeira; só o canto leva `obj` e a solidez continua
       declarada célula a célula. */
    mapaA: {
      sala: "cap12_a",
      linhas: [
        "hhhhhhhhhhhhhhhhhhhhhhhh",
        "h..Sss.....Sss....Sss..h",
        "h......................h",
        "h.Bbb...Bbb...Bbb......h",
        "h......................h",
        "h......................h",
        "h.Vv..Vv......C...C....h",
        "h.vv..vv...............h",
        "h....................p.h",
        "hhhhhhhhhhhhhhhhhhhhhhhh"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, h: { tile: "parede", solido: true },
        B: { tile: "chao_lab", solido: true, obj: "bancada" },
        b: { tile: "chao_lab", solido: true },
        S: { tile: "chao_lab", solido: true, obj: "prateleira" },
        s: { tile: "chao_lab", solido: true },
        V: { tile: "chao_lab", solido: true, obj: "palete" },
        v: { tile: "chao_lab", solido: true },
        C: { tile: "chao_lab", solido: true, obj: "cadeira" },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "🔧 Oficina de revisão · 17/07/1989",
      luz: { cor: "#cdd9ff", alpha: 0.12 },
      pontos: [
        { x: 3, y: 3, id: "penetrante", rotulo: "Registro das duas revisões" },
        { x: 19, y: 1, id: "usinagem", rotulo: "Histórico de fabricação do disco" },
        { x: 9, y: 3, id: "cor", rotulo: "Disco sob luz rasante" },
        { x: 15, y: 3, id: "fadiga", rotulo: "Lupa sobre a região do furo" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Sala da supervisão" }
      ],
      npcs: [
        { x: 5, y: 5, id: "omar", nome: "Omar", avatar: OMAR, dir: 0 },
        { x: 11, y: 5, id: "june", nome: "June", avatar: JUNE, dir: 0 },
        { x: 17, y: 5, id: "greta", nome: "Greta", avatar: GRETA, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap12_b",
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
      local: "🏢 Sala da supervisão · a ordem de liberação na mesa",
      luz: { cor: "#ffe4bd", alpha: 0.10 },
      pontos: [{ x: 7, y: 5, id: "porta_oficina", rotulo: "Voltar à oficina" }],
      npcs: [{ x: 3, y: 2, id: "dale", nome: "Dale Hutchins", avatar: DALE, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_oficina: "A" },

    achados: {
      greta: {
        ev: "inclusao",
        bancada: {
          titulo: "O tamanho do caco", conceito: "Inclusões e limite de fadiga", quando: "depois", aviso: "Aço do exemplo da Aula 12 (dureza 400 HV), e não o titânio do disco.", refs: ["Aula 12"],
          etapas: [
            { tipo: "prever", instrucao: "Uma inclusão interna de 64 µm (raiz da área) dá a este aço um limite de fadiga de 406 MPa. Se ela tiver metade do tamanho, o limite:",
              opcoes: [ { t: "dobra", volta: "O tamanho entra na conta com raiz sexta: pesa pouco." }, { t: "sobe uns 12%", certo: true }, { t: "não muda", volta: "Muda pouco, mas muda." } ], depois: "Guarde o palpite e use a régua." },
            { tipo: "regua", varia: { instrucao: "Agora o projeto pede 500 MPa. Qual é a maior inclusão que ele aceita?", pista: "reduza até a curva encontrar os 500.", aceita: [18, 18], alvo: 18, linha: [500, "500 MPa"], antes: "Já atende, com folga. Aceita um pouco mais.", depois: "O limite ainda está abaixo de 500. Reduza a inclusão.", certo: "18 µm. Para ganhar 11% de limite, a inclusão teve de cair quase à metade." }, instrucao: "O projeto pede limite de 450 MPa. Qual é a maior inclusão que ele aceita?",
              pista: "reduza a inclusão até a curva encontrar a linha dos 450.", rotulo: "Tamanho da inclusão (√área)", un: "µm", min: 5, max: 100, passo: 1, inicio: 64, casas: 0, aceita: [34, 34], alvo: 34,
              leitura: function (a) { return w.Bancada.num(a) + " µm → limite de " + w.Bancada.num(1.56 * 520 / Math.pow(a, 1 / 6)) + " MPa"; },
              desenhar: function (a) { return w.Bancada.grafico({ x: [5, 100], y: [300, 650], mx: [5, 25, 50, 75, 100], my: [300, 400, 500, 600], ex: "tamanho da inclusão (µm)", ey: "limite (MPa)",
                f: function (v) { return 1.56 * 520 / Math.pow(v, 1 / 6); }, v: a, linhas: [{ y: 450, t: "450 MPa" }], alt: "Limite de fadiga por tamanho da inclusão", leitura: this.leitura(a) }); },
              retorno: function (a) { return a > 34 ? "O limite ainda está abaixo de 450. Reduza a inclusão." : "Já atende, com folga. O projeto aceita um pouco mais."; },
              certo: function () { return "34 µm. Reduzir a inclusão de 64 para 34 µm aumentou o limite em só uns 11%."; } }
          ],
          registro: function () { return "A inclusão age como trinca pequena e fixa o limite de fadiga. No exemplo, 450 MPa pedem inclusão de até 34 µm."; }
        },
        falas: [{ q: "greta", t: "Quer saber o que me tira o sono em titânio? Hard alpha. Na fusão a vácuo, se entra nitrogênio, forma uma região estabilizada em fase alfa." },
                { q: "greta", t: "Muito mais dura e muito mais frágil que o metal em volta. E ela não some na forja nem no tratamento térmico: só muda de forma e viaja junto com a peça." },
                { q: "greta", t: "É um caco de vidro dentro de um pedaço de borracha. Por fora, o disco parece perfeito." }],
        prof: "Defeito de fabricação com data de nascimento anterior a todo mundo que trabalha nesta oficina. É o tema da Aula 12: o metal chega com a falha dentro, e a cadeia inteira depois é só oportunidade de detectar."
      },
      usinagem: {
        ev: "usinagem", requer: "inclusao",
        trava: ["Antes de reconstruir o histórico da peça, entenda que tipo de defeito você está procurando. Fale com a metalurgista."],
        falas: ["Histórico da peça, do lingote de 1971 até aqui. Cruzando com a geometria final, a inclusão ficou a poucos décimos de milímetro da superfície usinada do furo central do cubo.",
                "Justamente a região de maior tensão do disco. Enterrada no meio do metal, ela seria um problema adormecido; a usinagem a trouxe para a superfície."],
        prof: "Sequência que vale a aula inteira: defeito de fusão, forja que o transporta, usinagem que o expõe, tensão que o ativa. Quatro etapas, quatro chances de pegar, nenhuma delas aproveitada."
      },
      fadiga: {
        ev: "fadiga", requer: "usinagem",
        trava: ["Olhar a lupa sem saber onde procurar não adianta. Descubra primeiro onde o defeito foi parar."],
        falas: ["Com a lupa e luz rasante na vizinhança do furo, a superfície mostra uma marca curva, fina, com linhas paralelas dentro.",
                "Pelo espaçamento, essa trinca vem crescendo de forma progressiva por algo em torno de quinze mil ciclos de voo, partindo da inclusão em direção à borda."],
        prof: "Junte com a Aula 06: o defeito de fabricação não derruba nada sozinho, ele apenas dispensa a etapa de iniciação. Depois é fadiga comum, com uma vida que começou já gasta."
      },
      cor: {
        ev: "cor",
        falas: ["Inclinando a peça sob a luz, a região perto do furo do cubo tem uma tonalidade levemente diferente do resto.",
                "Encostando o durômetro portátil ali: dureza claramente maior num ponto de poucos milímetros.",
                "Está visível. É mensurável. E não existe uma linha de procedimento na oficina mandando procurar isso."],
        prof: "Este é o argumento que dói: não era invisível, era não procurado. Procedimento define o que se enxerga, e o que está fora dele é estruturalmente invisível por mais competente que seja quem inspeciona."
      },
      penetrante: {
        ev: "penetrante",
        bancada: {
          titulo: "Quantas vezes olhar", conceito: "Repetir a inspeção para achar o defeito", quando: "depois", aviso: "Exemplo da Aula 12: ensaio que acha o defeito em 70% das vezes.", refs: ["Aula 12"],
          etapas: [
            { tipo: "regua", varia: { instrucao: "E para passar de 99%? Cada inspeção continua achando 70%.", pista: "0,3 × 0,3 × 0,3 ainda dá 2,7% de escape.", aceita: [4, 4], alvo: 4, linha: [99, "99%"], antes: "Ainda abaixo de 99%.", depois: "Passa de 99%, mas com menos inspeções já bastava.", certo: "Quatro: 99,2%. Só vale se elas forem mesmo independentes." }, instrucao: "Cada inspeção independente acha o defeito em 70% das vezes. Quantas são precisas para passar de 95%?",
              pista: "a chance de escapar se multiplica: 0,3 × 0,3 × ...", rotulo: "Inspeções independentes", un: "inspeções", min: 1, max: 6, passo: 1, inicio: 1, casas: 0, aceita: [3, 3], alvo: 3,
              leitura: function (n) { return w.Bancada.num(n) + (n > 1 ? " inspeções" : " inspeção") + " → achado em " + w.Bancada.num(100 * (1 - Math.pow(0.3, n)), 1) + "%"; },
              desenhar: function (n) { return w.Bancada.grafico({ x: [1, 6], y: [50, 100], mx: [1, 2, 3, 4, 5, 6], my: [50, 60, 70, 80, 90, 100], ex: "número de inspeções", ey: "chance de achar (%)",
                f: function (v) { return 100 * (1 - Math.pow(0.3, v)); }, v: n, linhas: [{ y: 95, t: "95%" }], alt: "Detecção acumulada por número de inspeções", leitura: this.leitura(n) }); },
              retorno: function (n) { return n < 3 ? "Ainda abaixo de 95%." : "Passa de 95%, mas com menos inspeções já bastava."; },
              certo: function () { return "Três: 97,3%. O defeito escapa das três em 2,7% dos casos."; } },
            { tipo: "escolher", instrucao: "Suponha que o disco passou por duas inspeções iguais: mesma oficina, mesmo banho, mesma luz. A conta vale?",
              pista: "se o banho estiver ruim, em qual das duas ele falha?",
              opcoes: [
                { t: "Vale: foram duas inspeções", retorno: "A conta pede independência. Um banho ruim pode falhar nas duas." },
                { t: "Vale, se o inspetor for experiente", retorno: "A experiência ajuda, mas o banho e a luz continuam os mesmos." },
                { t: "Não vale: o mesmo erro pode se repetir nas duas", certo: true, retorno: "Isso. Com causas de erro em comum, não dá para supor independência." }
              ] },
            { tipo: "marcar", img: "af_penetrante.webp", larg: [1200, 675], descr: "Disco sob luz negra com três sinais verdes brilhantes: um traço fino e reto, um ponto redondo e uma mancha larga", alt: "Disco com líquido penetrante sob luz negra",
              aviso: "Imagem gerada por computador, sem escala. Disco de treino, e não o do caso.",
              instrucao: "Três sinais num disco de treino, sob luz negra. Marque o que mais se parece com uma trinca.",
              pista: "trinca aberta na superfície aparece comprida e estreita.", fora: "Aí o disco não brilha: não há indicação.",
              regioes: [
                { id: "traco", x: 459, y: 208, l: 251, a: 146, nome: "Traço fino", certo: true, retorno: "Isso. Indicação linear: comprida e estreita. Ela pede avaliação antes de liberar o disco." },
                { id: "ponto", x: 712, y: 232, l: 105, a: 112, nome: "Ponto redondo", retorno: "Indicação arredondada lembra poro. Também se avalia, mas trinca costuma aparecer como linha." },
                { id: "mancha", x: 587, y: 456, l: 394, a: 199, nome: "Mancha larga", retorno: "Mancha difusa sugere sobra de penetrante. Repete-se o ensaio, pelo procedimento: ela pode esconder uma trinca." }
              ] }
          ],
          registro: function () { return "Três inspeções de 70% chegam a 97,3%, se forem independentes. Mesmo banho e mesma luz podem repetir o mesmo erro."; }
        },
        falas: ["Registro das duas últimas revisões deste disco: inspeção por líquido penetrante fluorescente, conforme procedimento, sem indicação. Carimbo, assinatura, data.",
                "E a trinca já tinha, nessas duas ocasiões, comprimento suficiente para aparecer."],
        prof: "Não acuse a pessoa: acuse a cadeia. Banho, tempo de penetração, lavagem, revelador, iluminação, tempo de leitura. Qualquer elo mal calibrado apaga a indicação inteira e o papel sai igualzinho ao de uma inspeção perfeita."
      },
      omar: {
        falas: [{ q: "omar", t: "Fui eu que fiz a última. Segui o procedimento linha por linha, com o cronômetro do lado." },
                { q: "omar", t: "Se tinha trinca e eu não vi, eu quero saber. Prefiro descobrir hoje aqui do que amanhã no noticiário." }]
      },
      june: {
        ev: "hidraulica",
        falas: [{ q: "june", t: "Deixa eu te mostrar uma coisa que ninguém gosta de ver. Os três sistemas hidráulicos são independentes: bomba própria, reservatório próprio, tubulação própria." },
                { q: "june", t: "E os três passam pela mesma seção estreita da cauda, logo atrás do motor 2." },
                { q: "june", t: "Se esse disco estilhaçar, os fragmentos atravessam bem ali. Três sistemas, um só lugar. A redundância existe no papel e não existe no espaço." }],
        prof: "Guarde isso para o final da conversa. Não é sobre o disco: é sobre a consequência dele. Redundância que compartilha ponto de vulnerabilidade não é redundância, é a mesma falha contada três vezes."
      }
    },

    decisor: { npc: "dale", elenco: "dale", cargo: "supervisão da oficina de revisão" },
    gate: {
      incompleto: "Eu tenho um disco aprovado em duas inspeções e um avião escalado para depois de amanhã. Com {n} de {total} anotações eu não reprovo nada. Traga o caso completo.",
      pedeLaudo: "Está bem, você juntou coisa séria. Monte para mim: o que aconteceria, qual é o mecanismo e qual é a causa de fundo. Eu preciso escrever isso na ordem de rejeição.",
      posLaudo: "Inclusão de fusão, exposta pela usinagem, crescendo por fadiga há quinze mil ciclos... e passando em duas inspeções minhas. Continue."
    },
    laudo: {
      modo: ["Ruptura do disco de titânio em voo, estilhaçando e lançando fragmentos para fora do motor",
             "Perda de pás do fan por ingestão de ave",
             "Travamento do rotor por falta de lubrificação"],
      mecanismo: ["Fadiga iniciada numa inclusão hard alpha subsuperficial, propagando a cada ciclo de voo",
                  "Sobrecarga instantânea por sobrevelocidade do rotor",
                  "Corrosão sob tensão no titânio pelo fluido de limpeza"],
      causa: ["Erro de montagem na última revisão da oficina",
              "Defeito de fusão do lingote de 1971 não detectado no processamento nem nas inspeções, num disco cuja ruptura atinge os três sistemas hidráulicos",
              "Operação do motor acima da temperatura limite pelas tripulações"],
      corretas: { modo: 0, mecanismo: 0, causa: 1 },
      retornos: {
        modo: { 1: "Nenhuma evidência fala de ave. A trinca nasceu dentro do disco.", 2: "O caderno não traz falta de óleo. Traz uma inclusão perto do furo." },
        mecanismo: { 1: "As marcas indicam uns 15 mil ciclos de crescimento, e não um instante de sobrevelocidade.", 2: "Não há ambiente corrosivo no caderno. A trinca parte da inclusão." },
        causa: { 0: "A oficina seguiu o procedimento. O defeito veio do lingote.", 2: "Nenhum registro mostra motor acima do limite. O defeito já nasceu com a peça." }
      }
    },

    objecoes: [
      { texto: "Este disco passou em duas inspeções por líquido penetrante, feitas conforme procedimento e assinadas. Eu não reprovo peça aprovada.",
        errado: "Aprovada por um ensaio que pode ter falhado em silêncio. Que evidências mostram que existe trinca e que a inspeção não a alcançou?",
        respostas: [
          { ev: "fadiga", ganho: 25, reacao: "Marca curva com linhas paralelas... crescendo há quinze mil ciclos. E os meus dois relatórios dizem sem indicação. Isso me deixa doente." },
          { ev: "penetrante", ganho: 20, reacao: "Qualquer elo da cadeia mal calibrado apaga a indicação e o papel sai igual... Eu nunca tinha pensado no ensaio como cadeia." }
        ] },
      { texto: "Titânio aeronáutico é material controlado, de fornecedor certificado. Não existe defeito assim num disco aprovado de fábrica.",
        errado: "Existe, e tem nome. Que evidências explicam o defeito e por onde ele chegou à superfície?",
        respostas: [
          { ev: "inclusao", ganho: 20, reacao: "Hard alpha... nitrogênio na fusão a vácuo. Eu já ouvi esse termo em curso e nunca vi em ordem de serviço nenhuma." },
          { ev: "usinagem", ganho: 20, reacao: "E a usinagem trouxe ele para a superfície do furo, onde a tensão é máxima. Então a peça saiu da fábrica com a trinca praticamente pronta." }
        ] },
      { texto: "Mesmo que esse disco falhe, o motor é contido e a aeronave tem três sistemas hidráulicos independentes. Ela voa com um motor a menos.",
        errado: "A contenção não cobre disco, e a independência dos três é só no papel. Que evidências mostram o que o fragmento atinge e o que estava visível na peça?",
        respostas: [
          { ev: "hidraulica", ganho: 30, reacao: "...os três passam pela mesma seção da cauda. Se eu perder os três, aquele avião não tem controle nenhum. Nenhum. Pare tudo." },
          { ev: "cor", ganho: 15, reacao: "E dá para ver e medir com durômetro, só não está no procedimento. Eu vou escrever esse procedimento hoje." }
        ] }
    ],

    vitoria: {
      alternativa: "Dale reprova o disco, tira o motor 2 de serviço e manda o disco para exame destrutivo, onde a inclusão hard alpha aparece inteira. A oficina passa a incluir inspeção por ultrassom e verificação de dureza local na região do furo do cubo, e o relatório sobe para o fabricante, que revisa a rastreabilidade dos discos forjados a partir de lingotes daquela década. Em 19 de julho de 1989, o voo entre Denver e Chicago transcorre sem nada digno de nota.",
      real: "Na nossa linha do tempo, o disco foi liberado. Em 19 de julho de 1989, o voo United 232, um DC-10 com 296 pessoas a bordo, teve o disco do fan do motor 2 rompido em cruzeiro; os fragmentos cortaram as linhas dos três sistemas hidráulicos, que passavam pela mesma seção da cauda, e a aeronave ficou sem nenhum controle convencional. Pilotando apenas com os manetes dos dois motores restantes, a tripulação, com o instrutor Dennis Fitch a bordo, conseguiu levar o avião até Sioux City: 111 mortos e 185 sobreviventes, num acidente que quase todos os simuladores davam como 100% fatal. O NTSB atribuiu a ruptura a uma inclusão hard alpha formada na fusão do lingote de titânio em 1971, não detectada na fabricação nem nas inspeções por líquido penetrante, e o caso mudou tanto a inspeção de discos de titânio quanto a doutrina de separação física de sistemas redundantes.",
      refs: ["NTSB/AAR-90/06 — United Airlines Flight 232, Sioux City",
             "FAA/Titanium Rotating Components Review Team Report (1990)",
             "Referências da Aula 12 do pack"]
    },
    derrota: {
      real: "Dale carimba a liberação. Em 19 de julho de 1989, o disco do fan do motor 2 do voo United 232 se rompe em cruzeiro; os fragmentos cortam as linhas dos três sistemas hidráulicos na seção da cauda e o DC-10 perde todo o controle convencional. A tripulação leva o avião até Sioux City pilotando só com os manetes: 111 mortos, 185 sobreviventes. O NTSB encontraria a inclusão hard alpha formada na fusão do lingote em 1971, com uma trinca de fadiga que já tinha comprimento detectável nas duas últimas inspeções por líquido penetrante.",
      refs: ["NTSB/AAR-90/06 — United Airlines Flight 232", "Referências da Aula 12 do pack"],
      dica: "Dale responde por avião parado. Contra 'passou em duas inspeções', a trinca visível e a cadeia do ensaio; contra 'não existe defeito assim', a hard alpha e a usinagem que a expôs; contra 'a aeronave voa com um motor a menos', as três hidráulicas na mesma seção."
    }
  });
})(window);
