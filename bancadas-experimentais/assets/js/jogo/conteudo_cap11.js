/* ============================================================
   Chrono Bancada, conteudo_cap11.js
   Capítulo 11 (Aula 11): sala de óptica e metrologia, Danbury,
   1981. O instrumento que define a referência.
   Missão: convencer o gerente do programa a RECONCILIAR os três
   testes discordantes do espelho antes do polimento final.

   NPCs de época fictícios representativos; nenhuma pessoa real
   aparece como personagem. Os fatos do epílogo e das evidências
   vêm do relatório oficial da investigação (Allen et al., NASA
   TM-103443, 1990), lido por inteiro: a lente de campo do
   corretor nulo reflexivo ficou cerca de 1,3 mm fora da posição
   de projeto; o espaçamento era ajustado por auto-reflexão
   interferométrica na ponta polida de uma haste de invar de
   cerca de 58 cm; a tampa de campo tinha revestimento não
   refletor desprendido em volta do furo central, e o relatório
   registra que refletir na tampa em vez da haste era "quite
   easy, even probable"; quando o ajuste chegou ao fim do curso,
   arruelas foram acrescentadas, e o mecanismo foi encontrado sem
   travamento, sendo o travamento procedimento especificado;
   nenhuma verificação dimensional do corretor foi feita depois
   da montagem original; o plano de teste apoiava-se inteiramente
   no corretor reflexivo como único teste; dois outros testes,
   um interferograma de fevereiro de 1981 com o corretor
   refrativo e outro de maio de 1981 com o corretor inverso,
   indicaram o erro e foram descartados como instrumentos
   falhos, embora o inverso fosse "easily accurate enough"; a
   garantia da qualidade não tinha critério de resultado
   esperado nem de experiência do observador, e a área de
   metrologia ficava atrás de fechadura de segredo.
   ============================================================ */
(function (w) {
  "use strict";

  var KELSEY = { sprite: "fig_kelsey", corpo: "A", pele: 1, cabelo: { estilo: 1, cor: 6 }, mobilidade: "pe", roupa: "terno" };
  var DOYLE = { sprite: "pb_doyle", corpo: "B", pele: 0, cabelo: { estilo: 7, cor: 2 }, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var BRANDT = { sprite: "fig_brandt", corpo: "A", pele: 4, cabelo: { estilo: 3, cor: 0 }, mobilidade: "pe", roupa: "macacao" };
  var VANCE = { sprite: "pb_vance", corpo: "B", pele: 5, cabelo: { estilo: 9, cor: 0 }, mobilidade: "pe", roupa: "uniforme", oculos: true };

  w.Capitulo.montar({
    id: "cap11", aula: 11,
    titulo: "Capítulo 11: o instrumento que ninguém conferia",
    epoca: "Sala de óptica e metrologia · Danbury · 1981",
    conceitoChave: "rastreabilidade, referência e verificação independente",
    viagem: { ano: 1981, lugar: "DANBURY",
              detalhe: "1981 · a sala de óptica, com o espelho a poucas semanas do polimento final" },
    kit: "Massa-padrão",
    cartao: {
      titulo: "DANBURY",
      sub: "1981 · sala de óptica, antes do polimento final",
      texto: "Um espelho de mais de dois metros está sendo polido para a forma que um " +
             "único instrumento diz ser a certa. Outros dois testes da própria casa " +
             "discordam dele, e os dois foram registrados como instrumentos falhos. " +
             "Depois do polimento final não há volta: o vidro que sai daqui é o vidro " +
             "que vai ficar pronto.",
      botao: "Entrar em 1981 ▶"
    },
    elenco: {
      kelsey: { nome: "Sr. Orrin Kelsey", tag: "gerente do programa", av: KELSEY },
      doyle: { nome: "Marguerite Doyle", tag: "metrologista da sala de óptica", av: DOYLE },
      brandt: { nome: "Anselmo Brandt", tag: "montagem do corretor", av: BRANDT },
      vance: { nome: "Hester Vance", tag: "garantia da qualidade", av: VANCE }
    },
    chegada: [
      "Ar filtrado, luz baixa, e no centro da sala o espelho no berço de polimento, coberto. Ao lado, sobre a bancada, o corretor nulo reflexivo, o instrumento que diz qual é a forma certa.",
      "Seis evidências nesta época. Uma está com quem montou o corretor, e duas ficam na sala do programa, do outro lado da porta."
    ],

    ev: {
      plano: { nome: "O plano de teste, e o instrumento único", conceito: "Referência sem quem a confira",
        texto: "No quadro da sala, o plano de teste da figura final. Ele nomeia um só instrumento para certificar a forma do espelho: o corretor nulo reflexivo, construído para esta peça. Os outros dois corretores que existem na casa aparecem como auxiliares de fase grosseira, e o texto é explícito ao dizer que a certificação se apoia inteiramente no reflexivo. O instrumento que define o certo é o único que ninguém confere." },
      hastes: { nome: "A haste de invar e a auto-reflexão", conceito: "Uma distância que vira forma",
        texto: "Na bancada, a montagem que fixa a distância entre a lente de campo e o espelho do corretor. Ela é ajustada por interferometria: a luz é refletida na ponta polida de uma haste de invar de cerca de 58 cm, e a posição correta é aquela em que as franjas fecham. Essa distância é tudo o que o corretor sabe sobre o espelho. Errar essa distância não produz um erro de leitura: produz um espelho com outra forma, polido com perfeição para a referência errada." },
      tampa: { nome: "A tampa de campo e o revestimento desprendido", conceito: "O reflexo veio da superfície errada",
        texto: "Sobre a haste há uma tampa de campo, com um furo central por onde a luz passa. A face da tampa é revestida para não refletir, mas o revestimento se desprendeu numa pequena área em volta do furo, e ali a tampa reflete. Quem alinha vê franjas de duas superfícies separadas por poucos milímetros: a ponta da haste e a face da tampa. Fechar o alinhamento na tampa põe a lente de campo cerca de 1,3 mm fora do lugar, e o corretor passa a pedir uma superfície que não é a projetada." },
      espacador: { nome: "O ajuste no fim do curso, a arruela e o travamento", conceito: "Quando o ajuste acaba, pare",
        texto: "Na montagem do corretor, os parafusos de ajuste chegaram ao fim do curso antes de a posição fechar, e a saída foi acrescentar arruelas espaçadoras para ganhar o curso que faltava, sem perguntar por que faltava. O mecanismo ficou sem travamento, embora travar seja procedimento escrito. E depois da montagem original ninguém voltou a medir as dimensões do corretor: a peça que certifica o espelho nunca foi certificada." },
      discordantes: { nome: "Os dois testes descartados", conceito: "Discordância é dado, não é defeito",
        texto: "Na sala do programa, dois interferogramas presos no quadro, um de fevereiro e outro de maio, feitos com os outros dois corretores da casa. Os dois mostram aberração esférica, com o mesmo sinal e a ordem de grandeza certa. Nos dois casos a conclusão registrada foi que o instrumento auxiliar estava errado, porque o reflexivo é o de referência. Três testes discordam, e o desempate foi por hierarquia do instrumento, não por medida." },
      qualidade: { nome: "A garantia da qualidade sem critério e sem acesso", conceito: "Conferir o registro não é conferir o resultado",
        texto: "A garantia da qualidade acompanha o teste da figura, mas o que ela verifica é se o teste foi feito, não o que ele deu: não existe critério escrito de resultado esperado, nem exigência de experiência mínima de quem observa as franjas. E a sala de metrologia fica atrás de fechadura de segredo, de modo que a qualidade nem sempre sabe quando a medida acontece. Conferência que só carimba a execução não pega erro de resultado." }
    },

    mapaA: {
      sala: "cap11_a",
      linhas: [
        "########################",
        "#..Sss.......Sss.......#",
        "#......................#",
        "#....MM.......cc.......#",
        "#......................#",
        "#.Bbb.......Bbb........#",
        "#......................#",
        "#......................#",
        "#..q.........Bbb....gg.#",
        "#......................p",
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
      spawn: { x: 12, y: 7 },
      local: "🔭 Sala de óptica e metrologia · Danbury · 1981",
      luz: { cor: "#e8e2d2", alpha: 0.10 },
      pontos: [
        { x: 3, y: 8, id: "plano", rotulo: "Plano de teste da figura" },
        { x: 2, y: 5, id: "hastes", rotulo: "Montagem do corretor nulo" },
        { x: 13, y: 5, id: "tampa", rotulo: "Tampa de campo e furo" },
        { x: 23, y: 9, id: "porta_prog", rotulo: "Sala do programa" }
      ],
      npcs: [
        { x: 16, y: 4, id: "brandt", nome: "Anselmo Brandt", avatar: BRANDT, dir: 0 },
        { x: 8, y: 2, id: "doyle", nome: "Marguerite Doyle", avatar: DOYLE, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap11_b",
      linhas: [
        "##################",
        "#..qq..........qq#",
        "#................#",
        "#.....mmmmmm.....#",
        "#.....mmmmmm.....#",
        "#..Sss........gg.#",
        "#................#",
        "#........p.......#",
        "##################"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        S: { tile: "chao_lab", solido: true, obj: "prateleira" },
        s: { tile: "chao_lab", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 9, y: 6 },
      local: "📋 Sala do programa · cronograma e qualidade",
      luz: { cor: "#ffe9c8", alpha: 0.09 },
      pontos: [
        { x: 3, y: 1, id: "discordantes", rotulo: "Os dois interferogramas" },
        { x: 9, y: 7, id: "porta_optica", rotulo: "Voltar à sala de óptica" }
      ],
      npcs: [
        { x: 13, y: 2, id: "vance", nome: "Hester Vance", avatar: VANCE, dir: 0 },
        { x: 3, y: 4, id: "kelsey", nome: "Sr. Orrin Kelsey", avatar: KELSEY, dir: 0 }
      ]
    },
    portas: { porta_prog: "B", porta_optica: "A" },

    achados: {
      plano: {
        bancada: {
          titulo: "O piso da repetição", conceito: "Repetição e incerteza da referência", quando: "depois", aviso: "Valores do exemplo da Aula 11, em newtons. Não são do espelho.", refs: ["Aula 11"],
          etapas: [
            { tipo: "regua", varia: { instrucao: "Agora a meta é 0,07 N. Quantas corridas, no mínimo?", pista: "as incertezas se somam ao quadrado, e a da referência não cai.", aceita: [38, 38], alvo: 38, linha: [0.07, "0,07 N", 1], antes: "Ainda está acima de 0,07 N.", depois: "Já tinha chegado com menos corridas.", certo: "38 corridas, pouco mais do triplo, para ganhar 0,03 N. Perto do piso, repetir rende pouco." }, instrucao: "Cada corrida dispersa 0,30 N, e a referência comum tem incerteza de 0,05 N. Quantas corridas, no mínimo, levam o total a 0,10 N?",
              pista: "a dispersão cai com a raiz do número de corridas. A referência não cai.", rotulo: "Corridas", un: "corridas", min: 1, max: 60, passo: 1, inicio: 3, casas: 0, aceita: [12, 12], alvo: 12,
              leitura: function (n) { return w.Bancada.num(n) + (n > 1 ? " corridas" : " corrida") + " → incerteza de " + w.Bancada.num(Math.sqrt(0.09 / n + 0.0025), 4) + " N"; },
              desenhar: function (n) { return w.Bancada.grafico({ x: [1, 60], y: [0, 0.35], mx: [1, 10, 20, 30, 40, 50, 60], my: [0, 0.1, 0.2, 0.3], cy: 1, ex: "corridas", ey: "incerteza total (N)",
                f: function (v) { return Math.sqrt(0.09 / v + 0.0025); }, v: n, linhas: [{ y: 0.05, t: "\u00a0" }, { y: 0.1, t: "0,10 N" }], alt: "Incerteza total por número de corridas, com o piso da referência", leitura: this.leitura(n) }); },
              retorno: function (n) { return n < 12 ? "Ainda está acima de 0,10 N." : "Já passou de 0,10 N antes disso."; },
              certo: function () { return "12 corridas. Agora olhe a curva no fim: nem com 60 ela chega a 0,05 N. A repetição para na referência."; } },
            { tipo: "escolher", instrucao: "O plano do espelho apoia tudo num só instrumento. Repetir o teste com ele, cem vezes, mostra se ELE está errado?",
              pista: "o que é igual nas cem vezes?",
              opcoes: [
                { t: "Mostra, se a dispersão for pequena", retorno: "Dispersão pequena diz que ele repete bem. Pode repetir o mesmo erro." },
                { t: "Não: é preciso uma conferência que não dependa dele", certo: true, retorno: "Isso. O que é igual em todas as repetições não aparece na dispersão." },
                { t: "Mostra, se mudar o operador", retorno: "O operador muda, e o instrumento errado continua lá." }
              ] }
          ],
          registro: function () { return "Repetir reduz a dispersão e para no piso da referência. Erro do instrumento pede uma conferência independente."; }
        },
        ev: "plano",
        falas: ["No quadro da sala, o plano de teste da figura final, com carimbo e assinatura.",
                "Ele nomeia um só instrumento para certificar a forma do espelho: o corretor nulo reflexivo, construído para esta peça. Os outros dois corretores da casa aparecem como auxiliares de fase grosseira.",
                "Uma frase do plano está grifada a lápis por alguém: a certificação se apoia inteiramente no reflexivo."],
        prof: "Leia essa frase de novo e guarde a estrutura: o instrumento que define o CERTO é o único que ninguém confere. Toda bancada tem um elemento assim, e ele é sempre o mais caro e o mais específico. É exatamente por isso que ele precisa de uma verificação independente, e não apesar disso."
      },
      hastes: {
        ev: "hastes", requer: "plano",
        trava: ["Antes de abrir o corretor, entenda o papel dele no plano. Comece pelo quadro."],
        falas: ["Na bancada, a montagem que fixa a distância entre a lente de campo e o espelho do corretor.",
                "O ajuste é interferométrico: a luz reflete na ponta polida de uma haste de invar de cerca de 58 cm, e a posição correta é aquela em que as franjas fecham.",
                "Essa distância é tudo o que o corretor sabe sobre o espelho que ele vai certificar."],
        prof: "Repare no que está em jogo: errar essa distância não dá erro de LEITURA, dá um espelho com outra forma, polido com perfeição para a referência errada. Quando o padrão está errado, a precisão trabalha a favor do erro. Anote isso, porque é a frase do capítulo."
      },
      tampa: {
        bancada: {
          titulo: "Qual das duas superfícies", conceito: "Conferir com outro instrumento", quando: "depois", aviso: "Desenho esquemático, sem escala.", refs: ["Aula 11"],
          etapas: [
            { tipo: "escolher", desenho: function () { return w.Bancada.haste(); }, instrucao: "A luz mede a distância até a haste. O trecho amarelo perdeu o revestimento. De onde volta a luz que engana?",
              pista: "a luz deveria passar pelo furo, e não parar antes dele.",
              opcoes: [
                { t: "A: a face da tampa", certo: true, retorno: "Isso. As franjas fecham do mesmo jeito, na superfície errada. O ajuste no fim do curso era o aviso." },
                { t: "B: a ponta da haste", retorno: "Essa é a superfície certa. O engano vem da que está na frente dela." },
                { t: "Das bordas do furo", retorno: "A luz cheia passa pelo furo. Procure onde o feixe tracejado para." }
              ] },
            { tipo: "escolher", instrucao: "A lente ficou 1,3 mm fora do lugar. O que acontece com o espelho?",
              pista: "o polimento segue o que o instrumento manda.",
              opcoes: [
                { t: "Fica rugoso, com marcas do polimento", retorno: "A superfície é lisa, polida segundo uma referência errada." },
                { t: "Nada: 1,3 mm é pouco num espelho de 2,4 m", retorno: "Aqui a forma vale frações de micrômetro. Um milímetro no instrumento é muito." },
                { t: "É polido com perfeição para a forma errada", certo: true, retorno: "Isso. O teste aprova, porque o próprio teste define o que é certo." }
              ] }
          ],
          registro: function () { return "A luz voltou da tampa, e não da haste. A lente ficou 1,3 mm fora, e o espelho saiu perfeito para a forma errada."; }
        },
        ev: "tampa", requer: "hastes",
        trava: ["A tampa só faz sentido depois que você entender a auto-reflexão na haste. Veja a montagem primeiro."],
        falas: ["Sobre a haste há uma tampa de campo, com um furo central por onde a luz passa. A face da tampa é revestida para não refletir.",
                "Mas o revestimento se desprendeu numa pequena área em volta do furo. Ali a tampa reflete, e quem alinha vê franjas de duas superfícies separadas por poucos milímetros.",
                "Fechar o alinhamento na face da tampa, e não na ponta da haste, põe a lente de campo cerca de 1,3 milímetro fora do lugar."],
        prof: "Um milímetro e três décimos, numa peça de mais de dois metros, e o espelho inteiro sai errado. Note que não há descuido grosseiro aqui: as duas franjas são parecidas e estão a poucos milímetros uma da outra. Bancada boa não pede atenção sobre-humana, ela torna o engano IMPOSSÍVEL ou pelo menos visível."
      },
      brandt: {
        ev: "espacador",
        falas: [{ q: "brandt", t: "Eu montei esse corretor. E tem uma coisa que me incomoda desde então, se o senhor quiser ouvir." },
                { q: "brandt", t: "Os parafusos de ajuste chegaram ao fim do curso antes de a posição fechar. Pusemos arruelas espaçadoras para ganhar o curso que faltava, e seguimos." },
                { q: "brandt", t: "Ninguém perguntou por que o curso não bastava. E o mecanismo ficou sem travamento, que é procedimento escrito. Depois da montagem, ninguém mediu as dimensões do corretor de novo." }],
        prof: "Ouça o que ele está dizendo: o ajuste acabou porque a peça já estava fora do lugar. O fim de curso era o alarme, e a arruela silenciou o alarme. Toda vez que você compensar um ajuste que não fecha, pergunte primeiro por que ele não fecha, senão você está calibrando a bancada para o defeito dela."
      },
      doyle: {
        falas: [{ q: "doyle", t: "Eu opero o teste. Quer saber a verdade? Eu confio nesse corretor porque ele custou uma fortuna e foi feito para este espelho." },
                { q: "doyle", t: "Quando os outros dois testes discordaram, a explicação que todo mundo aceitou foi que eles são simples demais. E eu aceitei junto." }]
      },
      discordantes: {
        ev: "discordantes",
        falas: ["Na sala do programa, dois interferogramas presos no quadro, um de fevereiro e outro de maio, feitos com os outros dois corretores da casa.",
                "Os dois mostram aberração esférica, com o mesmo sinal e a ordem de grandeza certa.",
                "Ao lado de cada um, a mesma anotação, com letras diferentes: instrumento auxiliar suspeito, resultado descartado."],
        prof: "Três medidas discordantes e o desempate foi por HIERARQUIA do instrumento, não por medida. Note a assimetria: bastava que os dois simples estivessem certos uma vez, e eles estavam. Discordância entre métodos independentes é dado, e o dado aqui era unânime contra o instrumento de referência."
      },
      vance: {
        ev: "qualidade",
        falas: [{ q: "vance", t: "Eu assino a garantia da qualidade deste teste, e vou ser franca sobre o que isso significa aqui dentro." },
                { q: "vance", t: "Eu verifico se o teste foi FEITO. Não existe critério escrito de resultado esperado, nem exigência de experiência mínima de quem observa as franjas." },
                { q: "vance", t: "E a sala de metrologia fica atrás de fechadura de segredo. Nem sempre eu sei quando a medida acontece, quanto mais estar lá." }],
        prof: "Conferência que só carimba a EXECUÇÃO não pega erro de resultado, e é o tipo mais comum de conferência que existe. Quando você montar a sua bancada, escreva o resultado esperado ANTES do ensaio: sem isso, quem confere não tem como discordar."
      }
    },

    decisor: { npc: "kelsey", elenco: "kelsey", cargo: "gerente do programa" },
    gate: {
      incompleto: "O senhor está me pedindo para mexer no cronograma com {n} de {total} anotações? Traga a sala inteira, do plano de teste à qualidade, e aí conversamos.",
      pedeLaudo: "Seis. Está bem. Antes de eu decidir qualquer coisa: diga o que esse teste MEDE, onde ele MENTE e o que o VALIDA. Se o senhor não souber os três, eu não tenho como levar isso adiante.",
      posLaudo: "Uma referência que ninguém confere. É desconfortável ouvir assim, em voz alta. Continue."
    },
    laudo: {
      retornos: {
        modo: { 1: "O teste é de forma, e não de rugosidade. O polimento está ótimo.", 2: "O berço não entra na medida. O corretor, sim." },
        mecanismo: { 0: "Isso mudaria ao longo do dia. O desvio aqui é fixo.", 2: "Foi considerada no projeto do teste. Procure o que ninguém conferiu." },
        causa: { 0: "O mesmo corretor repete o mesmo erro, com qualquer observador.", 2: "Travar ajuda, mas o relógio não diz em que superfície a luz refletiu." }
      },
      modo: ["A diferença entre a superfície do espelho e a forma de referência que o corretor nulo cria",
             "A rugosidade da superfície polida ao longo de cada diâmetro do espelho, medida franja a franja no interferômetro",
             "O alinhamento entre o eixo óptico do espelho e o eixo mecânico do berço em que ele gira durante o polimento"],
      mecanismo: ["A dilatação do vidro sob a lâmpada do interferômetro desloca a figura medida em relação à figura do espelho frio",
                  "O corretor define a referência: erro de montagem dele vira forma do espelho, e nada dentro do teste denuncia",
                  "A montagem vertical do espelho o deforma pelo próprio peso, e essa deformação entra no resultado como erro de figura"],
      causa: ["Repetir a medida com o mesmo corretor em três sessões, com observadores diferentes, e aceitar quando a dispersão entre elas ficar dentro do especificado",
              "Reconciliar os três testes independentes antes do polimento, tratando a discordância como dado",
              "Conferir as dimensões do corretor com relógio comparador antes de cada sessão e travar o mecanismo de ajuste"],
      corretas: { modo: 0, mecanismo: 1, causa: 1 }
    },

    objecoes: [
      { texto: "O corretor reflexivo foi projetado e construído para este espelho. Os outros dois são instrumentos simples, de fase grosseira. Quando o específico discorda do genérico, o específico ganha.",
        errado: "Não ataque a qualidade do corretor, que é boa. Mostre que ela nunca foi verificada e que o plano deixou isso sem rede.",
        respostas: [
          { ev: "plano", ganho: 20,
            reacao: "O plano diz mesmo que a certificação se apoia inteiramente nele. Escrito assim, parece uma decisão, e eu me lembro de tratá-la como detalhe." },
          { ev: "espacador", ganho: 15,
            reacao: "Arruelas para ganhar curso, mecanismo sem travamento e nenhuma medida dimensional depois da montagem? Então o específico também nunca foi conferido." }
        ] },
      { texto: "Ainda assim, o senhor está descrevendo um instrumento montado por gente competente. Um milímetro é uma distância grande numa sala de óptica: alguém teria visto.",
        errado: "Ele tem razão sobre a competência, e é justamente por isso que o argumento tem de ser sobre a ARMADILHA, não sobre a pessoa.",
        respostas: [
          { ev: "hastes", ganho: 20,
            reacao: "A distância inteira do corretor se fixa por franjas na ponta de uma haste. Eu não sabia que era só isso que segurava a referência." },
          { ev: "tampa", ganho: 15,
            reacao: "Revestimento desprendido em volta do furo, duas franjas parecidas a poucos milímetros... e um milímetro e três décimos de erro. Isso não é falta de competência, é armadilha." }
        ] },
      { texto: "Reconciliar três testes custa semanas de cronograma e eu tenho a garantia da qualidade acompanhando tudo. Se houvesse um erro desse tamanho, o processo de qualidade teria acusado.",
        errado: "Esta é a objeção que decide o capítulo. Mostre o que os outros testes já disseram e mostre o que a qualidade pode e não pode ver.",
        respostas: [
          { ev: "discordantes", ganho: 20,
            reacao: "Dois testes independentes, mesmo sinal, ordem de grandeza certa, e os dois descartados pela hierarquia do instrumento. Isso está no meu quadro há meses." },
          { ev: "qualidade", ganho: 15,
            reacao: "E a qualidade verifica execução, sem critério de resultado esperado, sem acesso à sala. Está bem: eu paro o polimento e reconcilio os três antes de qualquer coisa." }
        ] }
    ],

    vitoria: {
      alternativa: "Kelsey suspende o polimento final e manda reconciliar os três testes. A verificação dimensional do corretor acha a lente de campo cerca de 1,3 mm fora da posição de projeto, e a origem é a auto-reflexão fechada na face da tampa de campo, onde o revestimento se desprendeu. O espelho é polido para a forma certa. Entra no procedimento uma regra curta que não existia: instrumento de referência tem verificação independente, discordância entre métodos é investigada antes de ser atribuída ao método mais simples, e ajuste que chega ao fim do curso é parada de linha, não é lugar de arruela.",
      real: "Na nossa linha do tempo o polimento seguiu. O corretor nulo reflexivo tinha a lente de campo cerca de 1,3 mm fora da posição de projeto, porque o espaçamento fora fixado por auto-reflexão na face da tampa de campo, cujo revestimento não refletor se desprendera em volta do furo central, em vez de na ponta polida da haste de invar. O relatório oficial da investigação registra que cometer esse engano era fácil e até provável, e que quando o ajuste chegou ao fim do curso foram acrescentadas arruelas espaçadoras, sem que se perguntasse por quê; o mecanismo foi encontrado sem o travamento previsto em procedimento, e nenhuma verificação dimensional do corretor foi feita depois da montagem original. Dois outros testes, com o corretor refrativo e com o corretor inverso, indicaram a aberração esférica e foram descartados na época como instrumentos falhos, embora o inverso fosse suficientemente exato. O plano de teste apoiava-se inteiramente no corretor reflexivo. A garantia da qualidade não tinha critério de resultado esperado nem de experiência do observador, e a área de metrologia ficava atrás de fechadura de segredo. O espelho ficou pronto com aberração esférica, a falha óptica foi anunciada em 21 de junho de 1990, com o telescópio já em órbita, e a correção óptica só chegou na missão de serviço de dezembro de 1993.",
      refs: ["Allen, L. et al. (1990), The Hubble Space Telescope Optical Systems Failure Report, NASA TM-103443",
             "Referências da Aula 11 do pack"]
    },
    derrota: {
      real: "O polimento final é concluído sobre a referência errada. A história real é esta: o corretor nulo reflexivo tinha a lente de campo cerca de 1,3 mm fora da posição de projeto, porque o espaçamento fora fixado por auto-reflexão na face da tampa de campo, onde o revestimento não refletor se desprendera em volta do furo, e não na ponta polida da haste de invar. Quando o ajuste chegou ao fim do curso, arruelas espaçadoras foram acrescentadas; o mecanismo foi encontrado sem o travamento que o procedimento exigia; e nenhuma verificação dimensional do corretor foi feita depois da montagem original. Dois testes independentes, com o corretor refrativo e com o corretor inverso, mostraram a aberração esférica e foram descartados como instrumentos falhos, embora o inverso fosse suficientemente exato. O plano de teste apoiava-se inteiramente no reflexivo, e a garantia da qualidade verificava a execução, sem critério de resultado esperado. A falha óptica foi anunciada em 21 de junho de 1990, com o telescópio já em órbita, e a óptica corretiva só chegou em dezembro de 1993. Você sabia, e saber não bastou: conhecimento só evita dado errado quando vira decisão de quem decide.",
      refs: ["Allen, L. et al. (1990), NASA TM-103443, The Hubble Space Telescope Optical Systems Failure Report"],
      dica: "Kelsey não é teimoso: ele tem cronograma, tem um instrumento caro feito sob medida e tem a qualidade acompanhando. Cada objeção pede duas evidências. Contra o argumento do instrumento específico, o plano e a montagem sem verificação; contra o argumento da competência, a haste e a tampa; contra o argumento do processo, os dois interferogramas descartados e o que a qualidade não consegue ver."
    }
  });
})(window);
