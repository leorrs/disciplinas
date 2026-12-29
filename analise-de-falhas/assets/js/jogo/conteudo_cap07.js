/* ============================================================
   Chrono Falha — conteudo_cap07.js
   Capítulo 7 (Aula 07): oficina de material rodante, Alemanha,
   1º de junho de 1998. Missão: convencer o chefe de oficina a
   tirar de serviço as rodas elásticas com aro desgastado antes
   do trem 884 passar por Eschede.
   NPCs fictícios representativos; epílogo factual (refs Aula 07).
   ============================================================ */
(function (w) {
  "use strict";

  var GERD = { sprite: "af_gerd_halbach", corpo: "A", pele: 0, cabelo: { estilo: 1, cor: 6 }, mobilidade: "pe", roupa: "uniforme", barba: true };
  var ANJA = { sprite: "af_anja", corpo: "B", pele: 1, cabelo: { estilo: 5, cor: 4 }, mobilidade: "pe", roupa: "macacao" };
  var YUSUF = { sprite: "af_yusuf", corpo: "A", pele: 3, cabelo: { estilo: 2, cor: 0 }, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var HELGA = { sprite: "af_helga", corpo: "B", pele: 2, cabelo: { estilo: 6, cor: 5 }, mobilidade: "cadeira", roupa: "uniforme" };

  w.Capitulo.montar({
    id: "cap07", aula: 7,
    titulo: "Capítulo 7: a roda que era silenciosa demais",
    epoca: "Oficina de material rodante · Alemanha · junho de 1998",
    conceitoChave: "fadiga de contato, fretting e origem não inspecionável",
    viagem: { ano: 1998, lugar: "OFICINA DE MATERIAL RODANTE", detalhe: "1º de junho · o trem de alta velocidade em revisão de rotina" },
    kit: "Ultrassom portátil para aro",
    cartao: {
      titulo: "OFICINA DE MATERIAL RODANTE",
      sub: "Alemanha · 1º de junho de 1998 · revisão noturna",
      texto: "Para acabar com a vibração que fazia os copos dançarem no vagão-restaurante, as rodas " +
             "maciças foram trocadas por rodas elásticas: um anel de borracha entre o aro de aço e o " +
             "disco. Ficou silencioso. Daqui a dois dias, este trem passa a 200 km/h por uma cidade " +
             "chamada Eschede.",
      botao: "Entrar em 1998 ▶"
    },
    elenco: {
      gerd: { nome: "Gerd Halbach", tag: "chefia da oficina", av: GERD },
      anja: { nome: "Anja", tag: "mecânica de rodeiros", av: ANJA },
      yusuf: { nome: "Yusuf", tag: "laboratório de materiais", av: YUSUF },
      helga: { nome: "Helga", tag: "chefia de trem", av: HELGA }
    },
    chegada: [
      "Fosso de inspeção, cheiro de graxa e borracha. Um trem inteiro suspenso sobre você, e a peça que interessa tem o tamanho de uma mesa de jantar.",
      "Seis evidências. Aula 07: aqui a trinca não nasce de uma carga grande, nasce do CONTATO. Micro-deslizamento, óxido, pite, trinca. E ela nasce na face que ninguém consegue olhar."
    ],

    ev: {
      elastica: { nome: "A roda elástica e o porquê dela", conceito: "Mudança de projeto sem validação em escala",
        texto: "O desenho da roda nova: um aro de aço, um anel de borracha e o disco, tudo apertado por parafusos. A borracha absorve o choque do trilho e o vagão fica silencioso. O conceito vinha de bondes urbanos, que rodam a 50 km/h com carga pequena. Aqui ela roda a 200 km/h sob um trem de alta velocidade, e ninguém ensaiou a roda inteira nessa condição." },
      arofino: { nome: "O aro já gasto até o limite", conceito: "A tensão cíclica cresce com o desgaste",
        texto: "Medindo o aro deste rodeiro: a espessura caiu para pouco mais da metade da original. E aqui está a maldade do projeto elástico: quanto mais fino o aro, mais ele FLEXIONA sobre a borracha a cada volta. O aro velho não é só mais fraco, ele é mais solicitado. As duas curvas andam uma contra a outra." },
      fretting: { nome: "Fretting na face interna do aro", conceito: "Fretting: micro-deslizamento que inicia trinca",
        texto: "Na face interna do aro, onde ele se apoia na borracha, uma faixa avermelhada e acetinada. Pó de óxido fino, marcas de escorregamento e uma sequência de pites rasos. Não é corrosão comum: é fretting, o micro-deslizamento que se repete milhões de vezes e vai mordendo a superfície até deixar pronta a origem de uma trinca." },
      origem: { nome: "A trinca cresce onde ninguém olha", conceito: "Origem em face não inspecionável",
        texto: "Corte de um aro sucateado no laboratório: a trinca começou na face INTERNA, na região de fretting, e cresceu para fora, em direção à pista de rolamento. Do lado de fora, onde toda a inspeção é feita, ela só aparece no fim da vida. O ensaio olha o último capítulo da história." },
      vibracao: { nome: "O livro de reclamações do vagão 1", conceito: "Sintoma percebido pelo usuário",
        texto: "Helga anota tudo: nas últimas semanas, vibração forte no vagão 1, copos dançando na mesa, um ruído metálico ritmado que aumenta com a velocidade. O registro existe, foi passado adiante e sempre voltou como 'dentro do aceitável'. Ninguém ligou a queixa a uma roda específica porque queixa de conforto e ficha de rodeiro moram em sistemas diferentes." },
      ensaio: { nome: "O que a oficina consegue medir", conceito: "Ensaio inadequado ao mecanismo",
        texto: "A rotina é medição de perfil e inspeção visual do aro pelo lado de fora, mais uma passada de lanterna. Não há ultrassom sistemático, não há acesso à face interna sem desmontar a roda, e a frequência de exame é definida por quilometragem, não pelo estado do aro. O procedimento é cumprido; ele só não olha onde a trinca está." }
    },

    mapaA: {
      sala: "cap07_a",
      linhas: [
        "hhhhhhhhhhhhhhhhhhhhhhhh",
        "h..qq......cc......QQ..h",
        "h......................h",
        "h..FFFFFFFFFFFFFFFF....h",
        "h..FFFFFFFFFFFFFFFF....h",
        "h......................h",
        "h..mm....mm....mm..gg..h",
        "h......................h",
        "h....................p.h",
        "hhhhhhhhhhhhhhhhhhhhhhhh"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, h: { tile: "parede", solido: true },
        F: { tile: "aco_chapa", solido: true }, c: { tile: "console", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        Q: { tile: "quadro", solido: true }, g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "🚄 Fosso de inspeção · 01/06/1998",
      luz: { cor: "#b9cbe4", alpha: 0.16 },
      pontos: [
        { x: 3, y: 1, id: "elastica", rotulo: "Prancha da roda elástica" },
        { x: 11, y: 1, id: "ensaio", rotulo: "Rotina de inspeção do aro" },
        { x: 19, y: 1, id: "origem", rotulo: "Aro sucateado, cortado" },
        { x: 8, y: 3, id: "arofino", rotulo: "Rodeiro sobre o fosso" },
        { x: 16, y: 3, id: "fretting", rotulo: "Face interna do aro" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Sala da chefia" }
      ],
      npcs: [
        { x: 5, y: 5, id: "anja", nome: "Anja", avatar: ANJA, dir: 0 },
        { x: 11, y: 5, id: "helga", nome: "Helga", avatar: HELGA, dir: 0 },
        { x: 17, y: 5, id: "yusuf", nome: "Yusuf", avatar: YUSUF, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap07_b",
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
      local: "🏢 Sala da chefia da oficina",
      luz: { cor: "#ffe4bd", alpha: 0.10 },
      pontos: [{ x: 7, y: 5, id: "porta_fosso", rotulo: "Voltar ao fosso" }],
      npcs: [{ x: 3, y: 2, id: "gerd", nome: "Gerd Halbach", avatar: GERD, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_fosso: "A" },

    achados: {
      elastica: {
        ev: "elastica",
        falas: ["A prancha da roda elástica no quadro: aro de aço por fora, anel de borracha no meio, disco por dentro, tudo apertado por parafusos.",
                "No rodapé do desenho, a origem do conceito: bondes urbanos. Cinquenta quilômetros por hora, carga pequena, paradas a cada quarteirão.",
                "Este trem faz duzentos por hora com um vagão inteiro em cima de cada rodeiro. Não há registro de ensaio da roda completa nessa condição."],
        prof: "Transposição de tecnologia sem requalificação. O componente é o mesmo, o SERVIÇO é outro, e serviço é metade da resposta em qualquer análise de falha."
      },
      arofino: {
        ev: "arofino",
        falas: ["Com o paquímetro no aro deste rodeiro: a espessura está em pouco mais da metade da original. Dentro do limite de troca da oficina, por pouco.",
                "E aqui está a armadilha desse projeto: quanto mais fino o aro, mais ele flexiona sobre a borracha a cada volta. Ele fica mais fraco E mais solicitado ao mesmo tempo."],
        prof: "Escreva essa frase para o Gerd: as duas curvas andam uma contra a outra. Num aro maciço, gastar é só perder material. Aqui, gastar também é aumentar a tensão cíclica. O limite de desgaste foi copiado da roda antiga."
      },
      fretting: {
        ev: "fretting", requer: "arofino",
        bancada: {
          titulo: "Marcas de um contato apertado", conceito: "Fretting", aviso: "Peça de comparação: ponta de eixo, e não o aro da roda.", refs: ["Aula 07", "Foto: Jean-Jacques Milan, CC BY-SA 3.0, Wikimedia Commons"],
          etapas: [
            { tipo: "marcar", img: "fretting_eixo.webp", larg: [1200, 700], descr: "Ponta de eixo com rosca, ressalto, rasgo de chaveta e uma mancha marrom-avermelhada", alt: "Ponta de eixo com fretting",
              instrucao: "Esta ponta trabalhou presa num cubo. Marque onde houve fretting.",
              pista: "o fretting em aço solta um pó de óxido marrom-avermelhado.", fora: "Aí é só o fundo da foto.",
              regioes: [
                { id: "oxido", x: 700, y: 376, l: 400, a: 150, nome: "Mancha de óxido", certo: true, retorno: "Isso. É óxido moído pelo vaivém entre duas faces apertadas." },
                { id: "rosca", x: 100, y: 330, l: 190, a: 380, nome: "Rosca", retorno: "Os riscos são os filetes da rosca, feitos na usinagem." },
                { id: "rasgo", x: 731, y: 236, l: 680, a: 90, nome: "Rasgo de chaveta", retorno: "O rasgo concentra tensão, mas foi usinado. Procure uma marca que o uso deixou." },
                { id: "ressalto", x: 300, y: 330, l: 130, a: 360, nome: "Ressalto", retorno: "É uma mudança de diâmetro, limpa e brilhante. Não há óxido aí." }
              ] },
            { tipo: "escolher", instrucao: "Por que não é ferrugem comum?",
              pista: "olhe onde a mancha está e onde ela não está.",
              opcoes: [
                { t: "Porque o aço do eixo é inoxidável", retorno: "A foto não diz isso, e a mancha é justamente óxido de ferro." },
                { t: "Porque só existe onde as peças se tocavam", certo: true, retorno: "Isso. A marca tem o contorno do contato, com óxido moído. É um forte indício de fretting." },
                { t: "Porque ferrugem não inicia trinca", retorno: "Pites de corrosão também iniciam trinca. A diferença aqui é a origem da marca." }
              ] },
            { tipo: "escolher", instrucao: "Na roda de Eschede, que contato interno, apertado e escondido, desliza um pouco a cada volta?",
              pista: "a borracha está entre quais peças?",
              opcoes: [
                { t: "Na pista, onde a roda encosta no trilho", retorno: "Ali a roda rola, e a inspeção olha. O problema está do outro lado do aro." },
                { t: "Na cabeça dos parafusos", retorno: "O capítulo não traz sinal ali. Procure a face maior, sob o aro." },
                { t: "Na face interna do aro, sobre a borracha", certo: true, retorno: "Isso. É a face que ninguém vê sem desmontar a roda." }
              ] }
          ],
          registro: function () { return "Óxido só na área de contato: fretting. Na roda, a face interna do aro reúne aperto e vaivém."; }
        },
        trava: ["Antes de olhar a face interna, meça o aro. Sem saber o quanto ele já flexiona, a marca lá dentro não quer dizer nada."],
        falas: ["Com a roda erguida dá para ver a face interna do aro, onde ele se apoia na borracha: uma faixa avermelhada, acetinada, com pó fino de óxido.",
                "Passando o dedo, a superfície tem marcas de escorregamento e uma sequência de pites rasos, todos na mesma faixa."],
        prof: "Fretting. Não é corrosão de ambiente: é micro-deslizamento repetido milhões de vezes, mordendo a superfície e deixando o entalhe pronto. É o tema da Aula 07 na forma mais clássica que existe."
      },
      origem: {
        ev: "origem",
        falas: ["No laboratório, um aro sucateado foi cortado ao meio. A trinca é visível a olho nu, e a direção dela é inequívoca.",
                "Ela começou na face INTERNA, exatamente na faixa de fretting, e cresceu para fora, em direção à pista de rolamento.",
                "Do lado de fora, onde a inspeção acontece, ela só apareceria no finalzinho da vida."],
        prof: "Este é o argumento decisivo e o mais desconfortável: a inspeção não está errada, está olhando o último capítulo. Origem interna quer dizer que o ensaio de superfície externa é estruturalmente cego."
      },
      yusuf: {
        falas: [{ q: "yusuf", t: "Eu cortei aquele aro por conta própria, num sábado. Ninguém me pediu." },
                { q: "yusuf", t: "Levei o resultado adiante e me responderam que aro sucateado não representa aro em serviço. Tecnicamente é verdade. Praticamente é uma forma educada de não olhar." }]
      },
      helga: {
        ev: "vibracao",
        falas: [{ q: "helga", t: "Eu anoto tudo no livro. Vibração no vagão 1, três semanas seguidas. Copo andando na mesa, um ruído metálico ritmado que cresce com a velocidade." },
                { q: "helga", t: "Mandei para cima todas as vezes. Sempre volta 'dentro do aceitável'. Conforto de passageiro é um sistema; ficha de rodeiro é outro. Não se falam." }],
        prof: "Ela está te entregando o sintoma no domínio certo: ruído RÍTMICO que cresce com a velocidade é o giro da roda. E a queixa nunca chegou a uma peça porque os dois registros vivem em sistemas separados."
      },
      ensaio: {
        ev: "ensaio",
        falas: ["A folha de rotina do aro: medição de perfil, inspeção visual pelo lado de fora e uma passada de lanterna. Intervalo definido por quilometragem.",
                "Não há ultrassom sistemático. Não há acesso à face interna sem desmontar a roda inteira. E a frequência não muda quando o aro fica fino."],
        prof: "Junte com a origem interna e você tem o buraco do sistema: o procedimento é cumprido religiosamente, e por construção ele não pode encontrar a trinca que importa."
      },
      anja: {
        falas: [{ q: "anja", t: "Eu troquei três aros esse mês com aquela mancha vermelha por dentro. Achei que era ferrugem de umidade e limpei." },
                { q: "anja", t: "Ninguém nunca me disse que aquela mancha tinha nome, nem que era pra registrar. Se me dissessem, eu registrava." }]
      }
    },

    decisor: { npc: "gerd", elenco: "gerd", cargo: "chefia da oficina de material rodante" },
    gate: {
      incompleto: "Você quer que eu tire rodeiro de serviço com {n} de {total} anotações? Isso é malha inteira parada e chefia em cima de mim. Traga o caso completo.",
      pedeLaudo: "Bom. Antes do pedido, quero a espinha do argumento: o que se observa, qual é o mecanismo e qual é a causa de fundo. Sem isso eu nem levo adiante.",
      posLaudo: "Trinca começando por dentro, num aro que fica mais solicitado à medida que gasta... e a minha rotina olhando por fora. Continue."
    },
    laudo: {
      modo: ["Ruptura do aro da roda em serviço, a alta velocidade, com o trem descarrilando em seguida",
             "Desgaste rápido do perfil da roda, exigindo torneamento frequente",
             "Afrouxamento dos parafusos que prendem o disco ao aro"],
      mecanismo: ["Fadiga a partir de fretting na face interna do aro, propagando para fora",
                  "Fratura frágil do aço do aro na baixa temperatura da madrugada",
                  "Sobrecarga instantânea ao passar por um defeito do trilho"],
      causa: ["Manutenção mal executada pela equipe da oficina",
              "Qualidade do trilho na região de Eschede",
              "Roda elástica transposta de aplicação urbana sem requalificação, com limite de desgaste herdado da roda maciça e inspeção que não alcança a face interna"],
      corretas: { modo: 0, mecanismo: 0, causa: 2 },
      retornos: {
        modo: { 1: "O perfil gasto se corrige no torno. Aqui há uma trinca que atravessa o aro.", 2: "Nenhum registro fala de parafuso solto. A trinca está no aro." },
        mecanismo: { 1: "A trinca cresceu aos poucos, da face interna para fora. Não foi quebra única no frio.", 2: "O aro sucateado já mostra trinca crescendo, sem defeito de trilho nenhum." },
        causa: { 0: "A oficina cumpre o procedimento. O procedimento é que não olha a face interna.", 1: "Nada no caderno aponta o trilho. Veja de onde veio a roda e o que nunca foi ensaiado." }
      }
    },

    objecoes: [
      { texto: "Essa roda roda em bonde há décadas sem problema nenhum. É tecnologia provada, não é experimento.",
        errado: "Provada em qual serviço? Que evidências mostram que a aplicação mudou e que o aro se comporta diferente com o uso?",
        respostas: [
          { ev: "elastica", ganho: 20, reacao: "Bonde a cinquenta... contra duzentos por hora com um vagão em cima. Dito assim, não é a mesma roda." },
          { ev: "arofino", ganho: 25, reacao: "Mais fino, mais flexão, mais tensão. E o meu limite de troca veio da roda maciça, onde isso não acontecia. Ninguém refez esse número." }
        ] },
      { texto: "Eu inspeciono esses aros conforme a norma, com a periodicidade da norma, e está tudo assinado. Nenhuma trinca foi registrada.",
        errado: "Ele está confiando num ensaio que não alcança o lugar certo. Que evidências mostram onde a trinca nasce e o que a rotina consegue ver?",
        respostas: [
          { ev: "origem", ganho: 25, reacao: "Nasce por dentro e cresce para fora... então quando ela aparece na minha inspeção já está quase no fim. Isso me tira o chão." },
          { ev: "ensaio", ganho: 15, reacao: "E eu não tenho ultrassom de rotina nem acesso à face interna. Cumprir a minha folha não prova nada, é isso que você está dizendo." }
        ] },
      { texto: "Não existe um único indício de que ALGUMA roda deste trem esteja ruim agora. Você quer parar a operação por hipótese.",
        errado: "Existe indício, só não chegou até ele no formato certo. Que evidências mostram o dano real e o sintoma que a operação já reporta?",
        respostas: [
          { ev: "fretting", ganho: 20, reacao: "A mancha vermelha na face interna. A Anja limpou três esse mês e não registrou nada, porque ninguém disse que tinha nome." },
          { ev: "vibracao", ganho: 20, reacao: "Vibração no vagão 1 há três semanas, ruído que cresce com a velocidade. Isso está no livro da Helga e voltou como conforto. Chega. Eu paro os rodeiros." }
        ] }
    ],

    vitoria: {
      alternativa: "Gerd suspende os rodeiros com aro abaixo da nova espessura mínima e manda ultrassom em toda a frota de rodas elásticas, com acesso à face interna. O limite de desgaste é recalculado para o projeto elástico, e as queixas de conforto passam a abrir ordem de inspeção com número de rodeiro. Em 3 de junho de 1998 o trem 884 passa por Eschede às 10h59 sem que ninguém na cidade levante a cabeça.",
      real: "Na nossa linha do tempo, em 3 de junho de 1998, o ICE 884 Wilhelm Conrad Röntgen descarrilou em Eschede a cerca de 200 km/h: 101 mortos e 105 feridos, o pior acidente ferroviário de alta velocidade da história europeia. A investigação apontou a fratura por fadiga do aro de uma roda elástica do vagão 1, iniciada na face interna, num aro já muito desgastado; o projeto tinha sido adotado para reduzir vibração e nunca fora requalificado para alta velocidade, e o critério de troca do aro fora herdado da roda maciça. A Deutsche Bahn substituiu todas as rodas elásticas da frota ICE por rodas maciças monobloco.",
      refs: ["Relatório oficial do acidente de Eschede (Eisenbahn-Bundesamt, 1998-2000)",
             "ESSLINGER et al. (2004), Engineering Failure Analysis 11(4):515-535",
             "Referências da Aula 07 do pack"]
    },
    derrota: {
      real: "Gerd registra a conversa e devolve o trem à operação. Em 3 de junho de 1998, às 10h59, o ICE 884 descarrila em Eschede a cerca de 200 km/h e atinge um viaduto: 101 mortos, 105 feridos. A investigação encontrou a fratura por fadiga do aro de uma roda elástica do vagão 1, iniciada na face interna, num aro desgastado além do que aquele projeto suportava, com um critério de troca copiado da roda maciça.",
      refs: ["ESSLINGER et al. (2004), Engineering Failure Analysis 11(4):515-535",
             "Referências da Aula 07 do pack"],
      dica: "Gerd responde por malha parada. Contra 'tecnologia provada', a transposição de serviço e o aro que se auto-solicita; contra 'inspeciono conforme a norma', a origem interna; contra 'não há indício', o fretting e o livro da Helga."
    }
  });
})(window);
