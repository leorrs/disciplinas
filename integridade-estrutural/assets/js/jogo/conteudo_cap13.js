/* ============================================================
   Chrono Prognóstico — conteudo_cap13.js
   Capítulo 13 (Aula 13): mina em Minas Gerais, 1º de setembro de
   2018, no dia em que a declaração de condição de estabilidade é
   assinada. Missão: impedir a assinatura e esvaziar a zona de
   alcance. Último capítulo. NPCs fictícios; refs Aula 13.
   ============================================================ */
(function (w) {
  "use strict";

  var MOURA = { sprite: "fig_moura", corpo: "A", pele: 2, cabelo: { estilo: 5, cor: 1 }, mobilidade: "pe", roupa: "terno" };
  var CLARA = { sprite: "fig_clara", corpo: "B", pele: 3, cabelo: { estilo: 6, cor: 0 }, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var ZECA = { sprite: "fig_moz", corpo: "A", pele: 4, cabelo: { estilo: 1, cor: 0 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var DILMA = { sprite: "fig_dilma", corpo: "B", pele: 2, cabelo: { estilo: 2, cor: 1 }, mobilidade: "pe", roupa: "uniforme" };

  /* Aula 13: fator normal com dispersão de 10% e ruptura em FS = 1; devolve a chance de falha em % */
  function chance(fs) {
    var z = (fs - 1) / (0.1 * fs) / Math.sqrt(2), t = 1 / (1 + 0.3275911 * z);
    return 50 * ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z);
  }

  w.Capitulo.montar({
    id: "cap13", aula: 13,
    titulo: "Capítulo 13: a assinatura",
    epoca: "Mina em Minas Gerais · 1º de setembro de 2018",
    conceitoChave: "governança: quem assina, quem revisa e quem pode dizer não",
    viagem: { ano: 2018, lugar: "MINAS GERAIS, BRASIL", detalhe: "1º de setembro · declaração periódica de estabilidade pronta para assinar" },
    kit: "Índice de confiabilidade",
    cartao: {
      titulo: "SALA TÉCNICA DA MINA",
      sub: "1º de setembro de 2018 · declaração de condição de estabilidade sobre a mesa",
      texto: "Uma barragem alteada a montante, inativa desde 2016, guarda rejeito acima da área " +
             "administrativa e do refeitório da própria mina. A declaração periódica de condição de " +
             "estabilidade está pronta, redigida, e vai ser assinada hoje. O fator de segurança " +
             "calculado é 1,09, contra um mínimo de 1,3 geralmente aceito, e está assim desde " +
             "novembro de 2017. Você tem hoje.",
      botao: "Entrar em 2018 ▶"
    },
    elenco: {
      moura: { nome: "Moura", tag: "responsável pela assinatura da declaração", av: MOURA },
      clara: { nome: "Clara", tag: "geotecnia", av: CLARA },
      zeca: { nome: "Zeca", tag: "instrumentação e campo", av: ZECA },
      dilma: { nome: "Dilma", tag: "administração e serviços da mina", av: DILMA }
    },
    chegada: [
      "Sala técnica, planilhas abertas, uma declaração impressa esperando caneta. Nada aqui está quebrado, nada está vazando, nada faz barulho.",
      "Seis evidências. Este é o capítulo em que não falta cálculo: falta consequência do cálculo. E a decisão inteira cabe numa folha de papel."
    ],

    ev: {
      fator: { nome: "O fator de segurança calculado", conceito: "Margem apertada não é quase seguro",
        texto: "O fator de segurança calculado para a condição não drenada é 1,09, contra um mínimo de 1,3 geralmente aceito. E não é de hoje: está abaixo do mínimo desde novembro de 2017. O número está na planilha, com autor e data, e é conhecido por todos nesta sala." },
      probabilidade: { nome: "O que 1,09 significa em probabilidade", conceito: "Do fator à probabilidade de falha",
        texto: "Pela conta da Aula 13, em FS, dispersão e barreiras: tratando o fator de segurança como variável, com dispersão típica de 10%, o índice de confiabilidade de 1,09 é 0,83 e a probabilidade de falha é da ordem de 0,20, cerca de uma chance em cinco. Com 1,3 na mesma dispersão, seria cerca de uma em 95. A diferença de 16% no fator vale um fator de vinte na probabilidade." },
      montante: { nome: "O método construtivo", conceito: "Configuração intrinsecamente frágil",
        texto: "A barragem foi alteada a montante: cada dique novo se apoia sobre o rejeito depositado antes. Isso faz a estabilidade depender da resistência do próprio rejeito, que é fofo e saturado. Quando ele perde resistência, não há para onde transferir carga, e a perda pode ser súbita." },
      declaracao: { nome: "A declaração é binária", conceito: "Assinatura como ato de engenharia",
        texto: "O documento afirma, na primeira linha, que a estrutura está em condições adequadas do ponto de vista da estabilidade física e do dimensionamento das estruturas hidráulicas. Não há campo para ressalva que altere essa afirmação: qualquer observação vai para anexo, e o anexo não desfaz a primeira linha." },
      ocupacao: { nome: "Quem está na zona de alcance", conceito: "Consequência que ninguém revisou",
        texto: "A área administrativa e o refeitório da própria mina ficam abaixo da barragem, dentro da zona que uma onda de rejeito alcançaria. Em horário de almoço, é onde está a maior concentração de pessoas do site. Essa variável não aparece em nenhuma planilha de estabilidade." },
      independencia: { nome: "Quem contrata quem verifica", conceito: "Independência econômica",
        texto: "A verificação externa é contratada, paga e pode ser substituída pela própria organização cuja estrutura é verificada. O rótulo de terceira parte descreve a relação contratual. Não existe mandato escrito para reprovar, nem canal que não passe pelo verificado, nem proteção de quem se recusar a assinar." }
    },

    mapaA: {
      sala: "cap13_a",
      linhas: [
        "gggggggggggggggggggggggg",
        "g..qq......TT......cc..g",
        "g......................g",
        "g..BBBBBBBBBBBBBBBB....g",
        "g..BBBBBBBBBBBBBBBB....g",
        "g......................g",
        "g..mm....mm....mm..gg..g",
        "g......................g",
        "g....................p.g",
        "gggggggggggggggggggggggg"
      ],
      legenda: {
        ".": { tile: "terra" }, g: { tile: "grama", solido: true },
        B: { tile: "casco", solido: true }, T: { tile: "torre", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        c: { tile: "console", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "⛰️ Crista da barragem e sala técnica · 01/set/2018",
      luz: { cor: "#e8dcc0", alpha: 0.13 },
      pontos: [
        { x: 8, y: 3, id: "montante", rotulo: "Corte dos alteamentos" },
        { x: 16, y: 4, id: "ocupacao", rotulo: "Vista da área administrativa" },
        { x: 3, y: 1, id: "fator", rotulo: "Planilha de estabilidade" },
        { x: 19, y: 1, id: "independencia", rotulo: "Contrato da verificação externa" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Sala da assinatura" }
      ],
      npcs: [
        { x: 4, y: 5, id: "clara", nome: "Clara", avatar: CLARA, dir: 0 },
        { x: 10, y: 5, id: "zeca", nome: "Zeca", avatar: ZECA, dir: 0 },
        { x: 15, y: 5, id: "dilma", nome: "Dilma", avatar: DILMA, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap13_b",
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
      local: "🏛️ Sala da assinatura · mina",
      luz: { cor: "#ffe4bd", alpha: 0.09 },
      pontos: [{ x: 8, y: 1, id: "declaracao", rotulo: "A declaração impressa" },
               { x: 6, y: 5, id: "porta_campo", rotulo: "Voltar ao campo" }],
      npcs: [{ x: 4, y: 2, id: "moura", nome: "Moura", avatar: MOURA, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_campo: "A" },

    achados: {
      fator: {
        ev: "fator",
        falas: ["Na planilha de estabilidade, a célula do fator de segurança para a condição não drenada mostra 1,09.",
                "Rolando o histórico das revisões, o valor está abaixo de 1,3 desde novembro de 2017. Autor, data e revisão estão registrados em cada linha."],
        prof: "Não faltou cálculo. O número está aqui, com autor e data, há quase um ano. O que falta é a consequência do cálculo, e é sobre isso que este capítulo inteiro se decide."
      },
      montante: {
        ev: "montante",
        falas: ["No corte impresso, os alteamentos sucessivos: cada dique novo apoiado sobre o rejeito depositado antes.",
                "A estabilidade depende da resistência do próprio rejeito, que é fofo e saturado. Não há núcleo, não há estrutura independente, não há para onde transferir carga."],
        prof: "Configuração intrinsecamente frágil. Quando você encontra uma, a pergunta deixa de ser como geri-la melhor e passa a ser se ela deveria existir. Guarde isso para o desfecho."
      },
      ocupacao: {
        ev: "ocupacao",
        bancada: {
          titulo: "O que dá para mudar hoje", conceito: "Reduzir a consequência da falha",
          aviso: "Imagem ilustrativa gerada para o curso; não é a barragem do caso.",
          refs: ["Aula 13"],
          etapas: [
            { tipo: "marcar", img: "cap13_barragem.webp", larg: [1200, 630], alt: "Barragem em degraus com construções brancas logo abaixo",
              descr: "Talude alto em degraus. Logo abaixo dele, num terreno plano, quatro construções compridas; em volta, mata.",
              instrucao: "Marque a área onde uma ordem dada hoje mais reduz a consequência de uma ruptura.",
              pista: "risco é probabilidade vezes consequência. Quem sofreria a consequência?",
              fora: "Aqui não há o que mudar hoje.",
              regioes: [
                { id: "predios", x: 745, y: 515, l: 560, a: 230, nome: "refeitório e administração", certo: true, retorno: "Isso. As pessoas saem em uma tarde. A barragem continua a mesma, e a consequência despenca." },
                { id: "crista", x: 300, y: 60, l: 600, a: 90, nome: "reservatório", retorno: "Retirar o rejeito é a solução de fundo, mas leva anos. O que se faz enquanto isso?" },
                { id: "talude", x: 420, y: 265, l: 840, a: 330, nome: "talude da barragem", retorno: "Reforçar ou descaracterizar o talude leva meses ou anos. Procure o que sai hoje." },
                { id: "mata", x: 1000, y: 230, l: 400, a: 420, nome: "encosta com mata", retorno: "A encosta não muda o que está no caminho da onda." }
              ] },
            { tipo: "escolher", instrucao: "Com as pessoas fora dali, o que mudou no risco?",
              pista: "o talude mexeu? E o que há embaixo dele?",
              opcoes: [
                { t: "Nada: a chance de ruptura é a mesma", retorno: "A chance é a mesma, mas risco não é só chance." },
                { t: "O fator de segurança subiu", retorno: "O fator depende do talude e do rejeito. Ninguém tocou neles." },
                { t: "A consequência caiu, e o risco com ela", certo: true, retorno: "Isso. É o termo mais barato da conta e o único que se muda em um dia. O outro ainda precisa ser tratado." }
              ] }
          ],
          registro: function () { return "Tirar as pessoas da zona de alcance não muda a chance de ruptura, mas derruba a consequência, e pode ser feito hoje."; }
        },
        falas: ["Do alto do talude dá para ver a área administrativa e o refeitório, logo abaixo, dentro da zona que uma onda de rejeito alcançaria.",
                "Em horário de almoço é onde há mais gente reunida no site inteiro. Nenhuma planilha de estabilidade tem uma linha sobre isso."],
        prof: "A consequência é a única dimensão do risco que pode piorar sem que nada aconteça com o ativo, e é a mais barata de mudar. Mover um refeitório é decisão de uma tarde."
      },
      clara: {
        ev: "probabilidade",
        bancada: {
          titulo: "O que 1,09 quer dizer", conceito: "Fator de segurança e chance de falha",
          aviso: "Modelo da Aula 13: fator com distribuição normal e dispersão de 10%. Não é a probabilidade oficial da barragem.",
          refs: ["Aula 13"],
          etapas: [
            { tipo: "prever", instrucao: "O fator é 1,09 e o mínimo é 1,30: 16% a menos. Com dispersão de 10% nos dois casos, a chance de falha fica:",
              depois: "Previsão guardada. Veja a curva.",
              opcoes: [{ t: "Uns 16% maior", volta: "O fator caiu 16%, mas a chance subiu cerca de vinte vezes." }, { t: "Cerca de vinte vezes maior", certo: true }, { t: "Umas duas vezes maior", volta: "Perto de 1, cada décimo do fator pesa muito." }] },
            { tipo: "regua", varia: { instrucao: "E se bastasse uma chance de falha de 5%? Que fator, na régua, chega mais perto dela?", pista: "procure onde a curva encosta na linha de 5%.", aceita: [1.195, 1.205], alvo: 1.2, linha: [5, "5%"], antes: "A chance ainda passa de 5%. Aumente o fator.", depois: "Já está abaixo de 5%. Volte um pouco.", certo: "1,20. De 1,20 para 1,30, a chance cai de cerca de 5% para 1%." }, instrucao: "Partindo de 1,09, leve o fator até a chance de falha ficar o mais perto possível de 1%.",
              rotulo: "Fator de segurança", un: "", min: 1.05, max: 1.6, passo: 0.01, inicio: 1.09, casas: 2, aceita: [1.295, 1.305], alvo: 1.3,
              pista: "a curva cai depressa perto de 1 e depois se deita. Procure onde ela encosta na linha de 1%.",
              leitura: function (v) { return "fator " + w.Bancada.num(v, 2) + " → falha em " + w.Bancada.num(chance(v), 1) + "% dos casos"; },
              desenhar: function (v) {
                return w.Bancada.grafico({ x: [1.05, 1.6], y: [0, 40], mx: [1.1, 1.2, 1.3, 1.4, 1.5, 1.6], my: [0, 10, 20, 30, 40], cx: 1, ex: "fator de segurança", ey: "chance de falha (%)",
                  f: chance, v: v, linhas: [{ y: 1, t: "1%" }], alt: "Chance de falha caindo com o fator de segurança", leitura: this.leitura(v) });
              },
              retorno: function (v) { return v < 1.295 ? "A chance ainda passa de 1%. Aumente o fator." : "Já está abaixo de 1%. Volte um pouco."; },
              certo: function (v, r) { return "É o 1,30 do critério: uma chance em 95. Com 1,09 é uma em cinco, vinte vezes mais" + "."; } }
          ],
          registro: function (r) { return "Previ uma chance " + ["16% maior", "vinte vezes maior", "duas vezes maior"][r[0].previu] + "; de 1,30 para 1,09 ela vai de 1 em 95 para 1 em 5."; }
        },
        falas: [{ q: "clara", t: "Se eu tratar o fator de segurança como variável, com dispersão de uns dez por cento, o índice de confiabilidade dá 0,83." },
                { q: "clara", t: "Isso corresponde a uma probabilidade de falha da ordem de vinte por cento. Uma chance em cinco. Com 1,3 seria uma em noventa e cinco." },
                { q: "clara", t: "Eu fiz essa conta em casa e não sei a quem entregar. Aqui todo mundo discute o 1,09 como se fosse dezesseis por cento a menos de margem." }],
        prof: "Ela transformou governança em número, que é o que esta aula ensina. Dezesseis por cento a menos de fator viram vinte vezes mais probabilidade. Sem essa conta, ceder um pouco no fator parece razoável."
      },
      zeca: {
        falas: [{ q: "zeca", t: "Instrumentação a gente tem, e eu leio toda semana. Não tem nada gritando." },
                { q: "zeca", t: "Mas é uma estrutura que não avisa. Se perder resistência, perde de uma vez. Eu subo lá e é só rejeito e silêncio." }]
      },
      dilma: {
        falas: [{ q: "dilma", t: "Mudar o refeitório e a administração de lugar? Dá para fazer, mas eu preciso de ordem de alguém acima de mim." },
                { q: "dilma", t: "É sempre a mesma coisa: eu consigo mover pessoas rápido, e não consigo assinar a decisão de movê-las." }]
      },
      independencia: {
        ev: "independencia",
        falas: ["No contrato da verificação externa: escolhida, contratada e paga pela própria organização, com possibilidade de substituição a qualquer tempo.",
                "Não há mandato escrito para reprovar, não há canal que não passe pelo verificado, e não há proteção de quem se recusar a assinar."],
        prof: "Terceira parte é um rótulo sobre a relação contratual. Enquanto o verificador for escolhido, pago e substituível por quem ele verifica, a qualidade da regra depende do caráter individual, e caráter não é barreira de engenharia."
      },
      declaracao: {
        ev: "declaracao",
        prof: "A assinatura é o ponto em que todo o trabalho técnico do curso vira uma decisão com consequência. Repare que não há campo de ressalva: o documento foi feito para afirmar, e não para ponderar.",
        falas: ["Sobre a mesa, a declaração impressa. A primeira linha afirma que a estrutura está em condições adequadas de estabilidade física.",
                "Não há campo de ressalva que altere essa afirmação. Observações vão para anexo, e o anexo não desfaz a primeira linha."]
      }
    },

    decisor: { npc: "moura", elenco: "moura", cargo: "profissional responsável pela declaração" },
    gate: {
      incompleto: "Você quer que eu não assine um documento que vence esta semana, com {n} de {total} observações? Traga o resto.",
      pedeLaudo: "A espinha primeiro: o que ameaça a estrutura, o que revelaria isso a tempo, e o que se faz com a informação. Depois eu decido sobre a caneta.",
      posLaudo: "Perda súbita de resistência do rejeito, condição real medida, e não assinar. Continue. E o meu nome vai nesse papel, não o da empresa."
    },
    laudo: {
      dano: ["Erosão interna a partir de um dreno obstruído no pé do talude",
             "Perda súbita de resistência do rejeito fofo e saturado, numa estrutura marginalmente estável alteada a montante",
             "Galgamento por precipitação extrema acima da capacidade do vertedouro"],
      deteccao: ["A instrumentação instalada, lida semanalmente, que hoje não mostra anomalia",
                 "A própria conta de estabilidade, convertida em probabilidade de falha e comparada com um limite escrito de risco tolerável",
                 "Inspeção visual do talude após períodos de chuva"],
      decisao: ["Assinar a declaração e registrar o fator de segurança em anexo técnico",
                "Assinar e recomendar obras de reforço para o próximo exercício",
                "Não assinar a declaração de adequação, emitir parecer com o valor real e a probabilidade que ele implica, esvaziar a zona de alcance e comunicar formalmente quem fiscaliza"],
      corretas: { dano: 1, deteccao: 1, decisao: 2 }
    },

    objecoes: [
      { texto: "O valor está estável há quase um ano e nada aconteceu. Estabilidade é justamente isso: não mudar.",
        errado: "Estar estável abaixo do mínimo não é estabilidade, é permanência do risco. Que evidências mostram o tamanho dele?",
        respostas: [
          { ev: "fator", ganho: 25, reacao: "Abaixo de 1,3 desde novembro de 2017, com autor e data. Está estável no lugar errado, e eu vinha lendo isso como conforto." },
          { ev: "probabilidade", ganho: 30, reacao: "Uma chance em cinco. Vinte vezes pior do que com 1,3. Ninguém nunca me apresentou o número assim." }
        ] },
      { texto: "Eu posso assinar e colocar a ressalva sobre o fator de segurança num anexo técnico. Fica registrado.",
        errado: "A declaração é binária e o anexo não desfaz a primeira linha. Que evidências mostram isso, e o que fazer no lugar?",
        respostas: [
          { ev: "declaracao", ganho: 30, reacao: "A primeira linha afirma adequação e não há campo que a altere. Eu ia assinar uma afirmação e discordar dela num anexo." },
          { ev: "independencia", ganho: 20, reacao: "E quem verifica é contratado e substituível por quem é verificado. Então a ressalva morre em casa. Continue." }
        ] },
      { texto: "Se eu não assinar, a mina para, o processo trava e outro profissional assina na semana que vem. O que muda?",
        errado: "Muda o que dá para fazer hoje, com uma decisão que não depende da barragem. Que evidências mostram isso?",
        respostas: [
          { ev: "ocupacao", ganho: 30, reacao: "O refeitório e a administração estão na zona de alcance, e em horário de almoço é onde há mais gente no site. Isso eu movo esta semana." },
          { ev: "montante", ganho: 20, reacao: "E é uma estrutura que não avisa: se perder resistência, perde de uma vez. Está bem. Eu não assino, e a área é esvaziada." }
        ] }
    ],

    vitoria: {
      alternativa: "Moura não assina. Em vez da declaração de adequação, emite parecer com o fator real, com a probabilidade que ele implica e com as restrições necessárias, e comunica formalmente quem fiscaliza. A área administrativa e o refeitório são transferidos para fora da zona de alcance em duas semanas, antes de qualquer obra. A descaracterização da estrutura entra em regime de urgência, e a decisão mais importante do capítulo não custou nada além de uma assinatura que não aconteceu.",
      real: "Em 25 de janeiro de 2019, a barragem I da mina do Córrego do Feijão, em Brumadinho, rompeu. A onda de rejeito atingiu a área administrativa e o refeitório da própria mina, em plena hora do almoço, e depois a comunidade rio abaixo: 270 pessoas morreram. A barragem era de alteamento a montante e estava inativa desde 2016. Em 1º de setembro de 2018, menos de cinco meses antes, foi emitida uma declaração de condição de estabilidade afirmando que a barragem estava em condições adequadas tanto do ponto de vista da estabilidade física do maciço quanto do dimensionamento das estruturas hidráulicas; documentos do processo indicam que o fator de segurança calculado era de 1,09, abaixo do mínimo de 1,3 geralmente aceito, e que essa condição existia desde novembro de 2017. O painel de especialistas concluiu, em dezembro de 2019, que a perda súbita de resistência de uma barragem marginalmente estável se deveu à combinação de deformações internas contínuas por fluência com redução de resistência por perda de sucção na zona não saturada, causada pelas chuvas intensas do fim de 2018. A resposta regulatória proibiu a construção e o alteamento pelo método a montante e determinou a descaracterização das estruturas existentes, o que foi incorporado em lei em 2020.",
      refs: ["Relatório do painel de especialistas sobre as causas técnicas da ruptura (2019)",
             "Lei nº 12.334/2010 com as alterações da Lei nº 14.066/2020",
             "Referências da Aula 13 do pack"]
    },
    derrota: {
      real: "Moura assina, com a ressalva no anexo, e a mina segue. Em 25 de janeiro de 2019 a barragem rompe: a onda atinge a área administrativa e o refeitório em hora de almoço, e 270 pessoas morrem. O fator de segurança calculado era 1,09 contra o mínimo de 1,3, e estava assim desde novembro de 2017. Não faltou cálculo: faltou consequência do cálculo. A evidência estava toda na sala; faltou entrar na ordem certa.",
      refs: ["Relatório do painel de especialistas (2019)", "Referências da Aula 13 do pack"],
      dica: "Contra a estabilidade do valor, converta o fator em probabilidade. Contra a ideia de assinar com ressalva, mostre que a declaração é binária. Contra a inevitabilidade, mostre que mover o refeitório não depende da barragem."
    }
  });
})(window);
