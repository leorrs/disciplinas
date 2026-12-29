/* ============================================================
   Chrono Prognóstico — conteudo_cap08.js
   Capítulo 8 (Aula 08): usina nuclear japonesa, agosto de 2004, na
   véspera da ruptura de uma tubulação do sistema secundário. Missão:
   convencer a operação a esvaziar a linha e afastar as equipes antes
   de a parada começar. NPCs fictícios; refs Aula 08.
   ============================================================ */
(function (w) {
  "use strict";

  var MORI = { sprite: "fig_mori", corpo: "A", pele: 3, cabelo: { estilo: 5, cor: 0 }, mobilidade: "pe", roupa: "terno", oculos: true };
  var AYA = { sprite: "fig_aya", corpo: "B", pele: 3, cabelo: { estilo: 3, cor: 0 }, mobilidade: "pe", roupa: "jaleco" };
  var DEK = { sprite: "fig_dek", corpo: "A", pele: 2, cabelo: { estilo: 1, cor: 1 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var LIN = { sprite: "fig_lin", corpo: "B", pele: 4, cabelo: { estilo: 2, cor: 0 }, mobilidade: "pe", roupa: "uniforme" };

  /* parede que resta depois de 28 anos, partindo de 10 mm (Aula 08) */
  function resta(cr) { return Math.max(0, 10 - 28 * cr); }

  w.Capitulo.montar({
    id: "cap08", aula: 8,
    titulo: "Capítulo 8: o ponto que não estava na lista",
    epoca: "Usina nuclear · Japão · agosto de 2004",
    conceitoChave: "alta temperatura e vida remanescente: escopo é decisão de engenharia",
    viagem: { ano: 2004, lugar: "USINA NO JAPÃO", detalhe: "agosto · parada anual começa na semana que vem" },
    kit: "Mapa de corrosão acelerada por fluxo",
    cartao: {
      titulo: "SALA DE TURBINAS · SISTEMA SECUNDÁRIO",
      sub: "agosto de 2004 · unidade em operação, parada anual na semana seguinte",
      texto: "A unidade opera normalmente e a parada anual começa daqui a poucos dias. Equipes de " +
             "manutenção já estão montando andaimes e preparando serviço na sala de turbinas, ao " +
             "lado das linhas de água quente do sistema secundário. Uma dessas linhas nunca foi " +
             "medida por ultrassom desde a partida da usina, em 1976. Você tem hoje.",
      botao: "Entrar em 2004 ▶"
    },
    elenco: {
      mori: { nome: "Mori", tag: "gerência de operação da unidade", av: MORI },
      aya: { nome: "Aya", tag: "engenharia de inspeção", av: AYA },
      dek: { nome: "Dek", tag: "planejamento da parada", av: DEK },
      lin: { nome: "Lin", tag: "supervisão de campo", av: LIN }
    },
    chegada: [
      "Sala de turbinas quente e barulhenta, andaimes subindo, equipes se preparando para uma parada que começa em dias.",
      "Sete evidências. E o incômodo deste capítulo é que nada do que está sendo feito está errado. O problema é o que nunca esteve sendo feito."
    ],

    ev: {
      lista: { nome: "O ponto não está na lista", conceito: "Escopo é decisão de engenharia",
        texto: "O programa de gestão de espessura tem uma lista de pontos de medição, construída no início da operação e herdada revisão após revisão. Aquele trecho não está nela. Ninguém decidiu excluí-lo: ele simplesmente nunca entrou, e a ausência atravessou décadas sem que nenhum documento a registrasse." },
      mecanismo: { nome: "Corrosão acelerada por fluxo", conceito: "Mecanismo previsível pela geometria",
        texto: "Em água quente com escoamento turbulento, a camada de óxido protetor do aço-carbono é continuamente removida pelo fluido e reposta às custas do metal. O mapa do mecanismo é geométrico: orifícios, curvas, reduções e junções. Onde o escoamento acelera e se descola, a parede desaparece de dentro para fora." },
      geometria: { nome: "A geometria do trecho é a pior possível", conceito: "Onde procurar antes de medir",
        texto: "O trecho fica logo a jusante de um orifício de medição de vazão, seguido de uma curva. É exatamente a combinação que a literatura do mecanismo aponta como crítica: turbulência gerada pelo orifício, incidindo na parede externa da curva. Dá para prever onde a parede está fina sem medir nada." },
      nunca: { nome: "Vinte e oito anos sem uma medição", conceito: "Ausência de achado não é informação",
        texto: "Desde a entrada em operação da unidade, em 1976, aquele sistema nunca recebeu ensaio ultrassônico. Não existem valores de espessura para comparar, não existe taxa e não existe vida remanescente calculada. O que existe é a ausência de registros de problema, que costuma ser lida como ausência de problema. Pela conta da Aula 08, com a régua de taxa da Aula 07: uma taxa de 0,31 mm por ano, só 1,5 vez a corrosão generalizada típica de 0,2 mm por ano, consome 8,6 mm em 28 anos; de uma parede de 10 mm, sobra 1,4 mm. Taxa comum, ponto fora da lista: bastavam duas medições para a conta aparecer." },
      replica: { nome: "A réplica classe C da linha de vapor", conceito: "Escopo escolhido pelo mecanismo",
        texto: "No arquivo técnico, o programa de alta temperatura da usina térmica da mesma empresa: as réplicas metalográficas são tiradas nas soldas da linha de vapor, onde tensão e temperatura somam, e não onde o acesso é fácil. A última, de uma solda longitudinal, voltou classe C de Neubauer, com cavidades orientadas, e já ganhou intervalo curto e plano de reparo. A empresa sabe escolher o ponto pelo mecanismo: faz isso para a fluência, e não fez para a corrosão acelerada por fluxo desta linha." },
      programada: { nome: "A medição está marcada para a semana que vem", conceito: "O prazo que quase chegou",
        texto: "Na lista de serviços da parada anual que começa em dias, aparece pela primeira vez em 28 anos o ensaio ultrassônico daquele trecho. Alguém finalmente colocou o ponto no escopo, para a parada. Falta uma semana de operação até lá." },
      equipes: { nome: "Quem está montando andaime ali", conceito: "Consequência e ocupação",
        texto: "As equipes de preparação da parada já estão trabalhando na sala de turbinas, com andaimes montados ao lado das linhas de água quente do sistema secundário. Uma ruptura ali libera água a alta temperatura e vapor sobre quem estiver por perto, e há gente por perto agora." }
    },

    mapaA: {
      sala: "cap08_a",
      linhas: [
        "eeeeeeeeeeeeeeeeeeeeeeee",
        "e..qq......MM......cc..e",
        "e......................e",
        "e..TTTTTTTTTTTTTTTT....e",
        "e..TTTTTTTTTTTTTTTT....e",
        "e......................e",
        "e..mm....mm....mm..gg..e",
        "e......................e",
        "e....................p.e",
        "eeeeeeeeeeeeeeeeeeeeeeee"
      ],
      legenda: {
        ".": { tile: "aco_chapa" }, e: { tile: "parede", solido: true },
        T: { tile: "maquina", solido: true }, M: { tile: "grua", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        c: { tile: "console", solido: true }, g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "🏭 Sala de turbinas · sistema secundário · ago/2004",
      luz: { cor: "#f0e2c8", alpha: 0.13 },
      pontos: [
        { x: 8, y: 3, id: "geometria", rotulo: "Orifício de vazão e curva" },
        { x: 16, y: 4, id: "equipes", rotulo: "Andaimes em montagem" },
        { x: 3, y: 1, id: "lista", rotulo: "Lista de pontos do programa" },
        { x: 19, y: 1, id: "historico", rotulo: "Arquivo de espessuras do sistema secundário" },
        { x: 19, y: 6, id: "replica", rotulo: "Relatório de réplicas da linha de vapor" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Sala da gerência" }
      ],
      npcs: [
        { x: 4, y: 5, id: "aya", nome: "Aya", avatar: AYA, dir: 0 },
        { x: 10, y: 5, id: "dek", nome: "Dek", avatar: DEK, dir: 0 },
        { x: 15, y: 5, id: "lin", nome: "Lin", avatar: LIN, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap08_b",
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
        ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 8, y: 4 },
      local: "🏛️ Sala da gerência de operação",
      luz: { cor: "#ffe4bd", alpha: 0.09 },
      pontos: [{ x: 6, y: 5, id: "porta_turbinas", rotulo: "Voltar à sala de turbinas" }],
      npcs: [{ x: 4, y: 2, id: "mori", nome: "Mori", avatar: MORI, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_turbinas: "A" },

    achados: {
      lista: {
        ev: "lista",
        falas: ["A lista de pontos de medição do programa está impressa e encadernada, com centenas de posições e histórico de valores.",
                "Passando o dedo pelo índice do sistema secundário, aquele trecho não aparece. Não há registro de exclusão, nem justificativa. Ele nunca entrou."],
        prof: "Escopo é decisão de engenharia, e precisa de autor, data e critério. Uma lista herdada sem quem a fez e sem por que cada ponto está ou não está nela é uma decisão anônima que atravessa décadas."
      },
      geometria: {
        ev: "geometria",
        bancada: {
          titulo: "Prever antes de medir", conceito: "Onde medir a espessura da parede",
          aviso: "Corte ilustrativo, sem escala: um orifício de medição de vazão e, depois dele, uma curva.",
          refs: ["Aula 08"],
          etapas: [
            { tipo: "marcar", img: "cap08_curva.webp", larg: [1200, 720], alt: "Corte de um tubo com placa de orifício e uma curva para baixo",
              descr: "Tubo cortado ao meio. À esquerda, um flange com placa de orifício; depois, trecho reto e curva para baixo, à direita.",
              instrucao: "Água quente entra pela esquerda e sai por baixo. Marque um trecho que você mediria primeiro.",
              pista: "onde o fluido acelera e se desorganiza? E para que lado a água é jogada quando muda de direção?",
              fora: "Fora do tubo não há escoamento.",
              regioes: [
                { id: "curva", x: 940, y: 210, l: 260, a: 270, nome: "parede externa da curva", certo: true, retorno: "Isso. A turbulência que nasce no orifício chega à parede externa da curva. Ali a água dissolve mais depressa o óxido que protege o aço." },
                { id: "jusante", x: 450, y: 205, l: 240, a: 270, nome: "trecho logo depois do orifício", certo: true, retorno: "Isso. Logo depois do orifício o jato se abre e a turbulência é máxima. A parede externa da curva é o segundo suspeito." },
                { id: "orificio", x: 315, y: 215, l: 60, a: 400, nome: "placa de orifício", retorno: "O orifício cria a perturbação. O desgaste da parede aparece depois dele, no sentido do escoamento." },
                { id: "montante", x: 145, y: 205, l: 290, a: 270, nome: "trecho antes do orifício", retorno: "Aqui o escoamento ainda chega organizado. A perturbação começa adiante." },
                { id: "interna", x: 770, y: 370, l: 150, a: 130, nome: "parede interna da curva", retorno: "Também entra na campanha, mas não primeiro: na curva, a água é jogada para o lado de fora." },
                { id: "saida", x: 910, y: 560, l: 260, a: 320, nome: "trecho reto depois da curva", retorno: "Também entra na lista, mas não primeiro: a perturbação já perdeu força. Suba até onde ela bate antes." }
              ] },
            { tipo: "escolher", instrucao: "Este ponto não está na lista de medição da usina. O que a lista diz sobre a parede aqui?",
              pista: "a lista mostra o que foi medido.",
              opcoes: [
                { t: "Que ela está boa, ou já teria aparecido", retorno: "Só aparece o que se mede. Célula vazia não é célula boa." },
                { t: "Nada", certo: true, retorno: "Isso. Ausência de medição não é medição de ausência. E a geometria acaba de dizer que o ponto importa." },
                { t: "Que alguém avaliou e dispensou", retorno: "Dispensa tem autor, data e motivo. Aqui não há registro nenhum." }
              ] }
          ],
          registro: function () { return "A geometria aponta o trecho depois do orifício e a parede externa da curva, e nenhum dos dois está na lista de medição."; }
        },
        falas: ["No trecho, um orifício de medição de vazão e, logo depois, uma curva.",
                "Encostando a mão no isolamento, o tubo está quente e vibra levemente. Do lado de dentro, o escoamento acelera no orifício e bate na parede externa da curva."],
        prof: "Você acabou de prever onde a parede está fina sem medir nada. Mecanismo previsível por geometria permite modelar antes de medir, e é a forma mais barata de escolher onde olhar."
      },
      equipes: {
        ev: "equipes",
        falas: ["Andaimes subindo ao lado das linhas de água quente, com equipes preparando serviço para a parada da semana que vem.",
                "São muitas pessoas trabalhando a poucos metros de tubulação com água a alta temperatura e pressão."],
        prof: "Consequência. A mesma tubulação, com a mesma parede, tem gravidade completamente diferente conforme quantas pessoas estão ao lado. E ninguém revisou essa variável desde que os andaimes começaram a subir."
      },
      aya: {
        ev: "mecanismo",
        falas: [{ q: "aya", t: "Corrosão acelerada por fluxo. Em água quente com turbulência, a camada de óxido é removida pelo fluido e reposta às custas do metal." },
                { q: "aya", t: "É bem descrito na literatura, tem modelo, tem taxa e tem mapa geométrico: orifícios, curvas, reduções e junções." },
                { q: "aya", t: "Eu propus revisar a lista de pontos por análise de mecanismo, em vez de herdá-la. Me disseram que a lista funciona há vinte e oito anos." }],
        prof: "Ela propôs a coisa certa e recebeu a resposta mais perigosa que existe: funciona há vinte e oito anos. Isso descreve a ausência de acidente, e não a presença de cobertura."
      },
      dek: {
        ev: "programada",
        falas: [{ q: "dek", t: "Olha, esse ponto entrou no escopo da parada. Vai ser medido, pela primeira vez, na semana que vem." },
                { q: "dek", t: "Alguém acabou percebendo a ausência e incluiu. Então o problema está resolvido, não está?" }],
        prof: "Quase. Ele está descrevendo a diferença entre um plano correto e um plano que chegou a tempo. A medição está marcada, e a linha continua operando até lá com gente ao lado."
      },
      replica: {
        ev: "replica",
        falas: ["Na estante do arquivo técnico, o relatório de réplicas metalográficas da térmica da mesma empresa, com fotos das soldas da linha de vapor.",
                "Cada réplica traz o motivo do ponto: solda longitudinal, zona afetada pelo calor, região restringida. A última voltou classe C, com cavidades orientadas, e já tem intervalo curto e plano de reparo."],
        prof: "Repare no contraste. Para a fluência, alguém escolheu o ponto pelo mecanismo e escreveu o porquê. Para a corrosão por fluxo, a lista foi herdada sem ninguém perguntar. Escopo é a mesma decisão de engenharia nos dois casos, e só num deles ela foi tomada."
      },
      lin: {
        falas: [{ q: "lin", t: "Se você quiser esvaziar essa linha antes da parada, eu preciso de ordem escrita: mexe em disponibilidade e em cronograma." },
                { q: "lin", t: "Afastar as equipes eu consigo fazer hoje, se alguém assinar. Mas ninguém assina sem motivo, e o motivo tem que caber num papel." }]
      },
      historico: {
        ev: "nunca",
        bancada: {
          titulo: "A taxa que ninguém mediu", conceito: "Taxa de corrosão e perda de parede",
          aviso: "Exemplo da Aula 08: parede de 10 mm e taxa constante durante 28 anos.",
          refs: ["Aula 07", "Aula 08"],
          etapas: [
            { tipo: "prever", instrucao: "Para uma parede de 10 mm chegar a 1,4 mm em 28 anos, a corrosão precisa ser:",
              depois: "Previsão guardada. Procure a taxa na régua.",
              opcoes: [{ t: "Dezenas de vezes a típica", volta: "Não precisa de nada exótico: 28 anos somam muito." }, { t: "Umas cinco vezes a típica", volta: "Com 1 mm por ano, a parede acabaria em 10 anos." }, { t: "Perto de uma vez e meia a típica", certo: true }] },
            { tipo: "regua", varia: { instrucao: "Que taxa, na régua, deixa a parede mais perto de 4 mm nos mesmos 28 anos?", pista: "foram 6 mm em 28 anos. Divida.", aceita: [0.205, 0.215], alvo: 0.21, linha: [4, "4 mm"], antes: "Ainda sobra mais do que 4 mm. Aumente a taxa.", depois: "Assim sobra menos de 4 mm. Diminua.", certo: "Cerca de 0,21 mm por ano, quase a taxa típica. Ela sozinha já leva mais da metade da parede." }, instrucao: "A taxa típica do exemplo é de 0,2 mm por ano. Que taxa, na régua, deixa a parede mais perto de 1,4 mm em 28 anos?",
              rotulo: "Taxa de corrosão", un: "mm por ano", min: 0.05, max: 0.35, passo: 0.01, inicio: 0.1, casas: 2, aceita: [0.305, 0.315], alvo: 0.31,
              pista: "foram 8,6 mm em 28 anos. Divida.",
              leitura: function (c) { return w.Bancada.num(c, 2) + " mm por ano → restam " + w.Bancada.num(resta(c), 1) + " mm"; },
              desenhar: function (c) {
                return w.Bancada.grafico({ x: [0, 0.4], y: [0, 10], mx: [0, 0.1, 0.2, 0.3, 0.4], my: [0, 2, 4, 6, 8, 10], cx: 1, ex: "taxa (mm por ano)", ey: "parede após 28 anos (mm)",
                  f: resta, v: c, linhas: [{ y: 1.4, t: "1,4 mm" }], alt: "Parede restante caindo com a taxa de corrosão", leitura: this.leitura(c) });
              },
              retorno: function (c) { return resta(c) > 1.4 ? "Ainda sobra mais do que 1,4 mm. Aumente a taxa." : "Assim sobra menos de 1,4 mm. Diminua."; },
              certo: function (c, r) { return "Cerca de 0,31 mm por ano, só 1,5 vez a típica. Nada de exótico. Medições no mesmo ponto, com intervalo suficiente, teriam mostrado a queda."; } }
          ],
          registro: function () { return "Bastam 0,31 mm por ano, 1,5 vez a taxa típica, para uma parede de 10 mm chegar a 1,4 mm em 28 anos."; }
        },
        falas: ["No arquivo de espessuras do sistema secundário, centenas de folhas de medição. Daquele trecho, nenhuma: desde a partida da usina, em 1976, ele nunca recebeu ultrassom.",
                "Não há nenhum valor anterior de espessura para comparar. Não existe taxa, não existe vida remanescente, não existe nada além da ausência de registro de problema."],
        prof: "Ausência de achados em ponto não inspecionado não é informação. Essa frase parece óbvia e é violada em todas as plantas, porque a planilha mostra uma célula vazia e a cabeça lê tranquilidade."
      }
    },

    decisor: { npc: "mori", elenco: "mori", cargo: "gerência de operação da unidade" },
    gate: {
      incompleto: "Você quer que eu mexa numa linha em operação com {n} de {total} observações? Volte com a sala inteira.",
      pedeLaudo: "Antes de tudo, a espinha: o que ameaça a linha, o que revelaria isso a tempo, e o que se faz com a informação. Sem isso eu não movo ninguém.",
      posLaudo: "Corrosão acelerada por fluxo a jusante do orifício, medição de espessura, e não deixar gente ao lado. Continue. E a parada começa em dias."
    },
    laudo: {
      dano: ["Fadiga térmica da tubulação pelos ciclos de partida e parada da unidade",
             "Corrosão acelerada por fluxo no trecho a jusante do orifício de vazão, reduzindo a parede de dentro para fora",
             "Corrosão sob isolamento térmico, a partir de infiltração de água de chuva"],
      deteccao: ["Inspeção visual externa do isolamento e das juntas",
                 "Medição de espessura por ultrassom no trecho crítico, escolhido pela geometria do escoamento",
                 "Termografia da linha em operação"],
      decisao: ["Aguardar a parada da semana que vem, quando a medição já está no escopo",
                "Antecipar a medição para hoje, mantendo a linha em operação",
                "Afastar as equipes das proximidades da linha agora e antecipar a despressurização e a medição, antes de a parada começar"],
      corretas: { dano: 1, deteccao: 1, decisao: 2 }
    },

    objecoes: [
      { texto: "Nosso programa de gestão de espessura tem centenas de pontos e funciona há vinte e oito anos sem um incidente. Por que hoje?",
        errado: "O programa funciona sobre a lista que ele tem. Que evidências mostram o que está fora dela?",
        respostas: [
          { ev: "lista", ganho: 30, reacao: "O trecho nunca entrou na lista. Não foi excluído: nunca entrou, e ninguém registrou isso. É pior do que eu imaginava." },
          { ev: "nunca", ganho: 25, reacao: "E não temos nenhum valor de espessura em vinte e oito anos. Então eu não sei nada sobre esse tubo. Continue." }
        ] },
      { texto: "Se houvesse um problema grave nesse trecho, alguma coisa já teria aparecido. Não há histórico.",
        errado: "Ausência de achado em ponto não inspecionado não é histórico. Que evidências mostram onde procurar?",
        respostas: [
          { ev: "mecanismo", ganho: 25, reacao: "Corrosão acelerada por fluxo é bem conhecida e ataca de dentro. Por fora não aparece nada mesmo." },
          { ev: "geometria", ganho: 25, reacao: "Orifício seguido de curva. Você está me dizendo que dá para prever o ponto sem medir. Prossiga." },
          { ev: "replica", ganho: 15, reacao: "Na térmica, a réplica vai onde o mecanismo manda, e lá achou classe C. Aqui a lista foi herdada. Continue." }
        ] },
      { texto: "A medição já está no escopo da parada, que começa em poucos dias. Esperar até lá é a solução mais racional.",
        errado: "A diferença entre o plano certo e o plano a tempo está no que acontece nesses dias. Que evidências fecham isso?",
        respostas: [
          { ev: "programada", ganho: 20, reacao: "Primeira medição em vinte e oito anos, marcada para daqui a uma semana. Dito assim, é uma corrida que eu não sabia que estava correndo." },
          { ev: "equipes", ganho: 30, reacao: "E tem gente montando andaime do lado da linha agora. Está bem: afaste as equipes hoje e antecipe a despressurização." }
        ] }
    ],

    vitoria: {
      alternativa: "Mori assina o afastamento das equipes naquela manhã e antecipa a despressurização do trecho. A medição encontra parede de pouco mais de um milímetro a jusante do orifício, contra dez de projeto: a linha estava a fio de romper. O trecho é substituído durante a parada, o programa de gestão de espessura passa a ser construído por análise de mecanismo, com registro de quem fez a lista e de quais pontos foram excluídos e por quê, e a própria lista passa a ser revisada, e não apenas executada.",
      real: "Em 9 de agosto de 2004, uma tubulação do sistema secundário de uma usina nuclear japonesa rompeu, liberando água quente e vapor sobre trabalhadores que preparavam uma parada. Cinco morreram e seis ficaram gravemente feridos. A parede, originalmente de 10 mm de aço-carbono, estava reduzida a cerca de 1,4 mm na região da ruptura, por corrosão acelerada por fluxo. Desde a entrada em operação da unidade, em 1976, a operadora nunca havia feito ensaio ultrassônico naquele sistema, e a parada anual que começaria na semana seguinte previa, pela primeira vez em 28 anos, o ensaio daquele trecho. A investigação expôs uma falha de sistema de gestão: o trecho não constava da lista de pontos do programa de gestão de espessura, e essa ausência atravessou décadas. A resposta reorganizou os programas com três exigências: lista construída por análise de mecanismo, lista auditável com registro de exclusões, e revisão periódica da própria lista.",
      refs: ["Relatório do comitê de investigação do acidente de 9 de agosto de 2004",
             "Referências da Aula 08 do pack"]
    },
    derrota: {
      real: "Mori agradece, confirma que a medição está no escopo da parada e mantém tudo como está. Em 9 de agosto de 2004 a tubulação rompe sobre os trabalhadores que preparavam a parada: cinco mortos e seis gravemente feridos. A parede, de 10 mm de projeto, estava em cerca de 1,4 mm. O trecho nunca fora medido desde 1976, e o ensaio estava marcado para a semana seguinte. A evidência estava toda na sala de turbinas; faltou entrar na ordem certa.",
      refs: ["Relatório do comitê de investigação (2005)", "Referências da Aula 08 do pack"],
      dica: "Contra os vinte e oito anos sem incidente, mostre que o ponto nunca entrou na lista. Contra a falta de histórico, mostre o mecanismo, a geometria e como a réplica da linha de vapor escolhe o ponto. Contra esperar pela parada, mostre quem está montando andaime ao lado agora."
    }
  });
})(window);
