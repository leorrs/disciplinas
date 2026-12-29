/* ============================================================
   Chrono Falha — conteudo_cap05.js
   Capítulo 5 (Aula 05): De Havilland, Inglaterra, janeiro de 1954,
   dias depois do Comet G-ALYP cair no Mediterrâneo, perto de Elba. Missão:
   convencer o diretor técnico a fazer o ensaio de fadiga da cabine
   em tanque d'água ANTES de devolver a frota ao serviço.
   NPCs fictícios representativos; epílogo factual (refs Aula 05).
   ============================================================ */
(function (w) {
  "use strict";

  var RENN = { sprite: "fig_grant", corpo: "A", pele: 0, cabelo: { estilo: 5, cor: 5 }, mobilidade: "pe", roupa: "terno" };
  var EDITH = { sprite: "af_edith", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 3 }, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var RAJ = { sprite: "af_raj", corpo: "A", pele: 4, cabelo: { estilo: 2, cor: 0 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var MAEVE = { sprite: "af_maeve", corpo: "B", pele: 2, cabelo: { estilo: 3, cor: 4 }, mobilidade: "pe", roupa: "uniforme" };

  w.Capitulo.montar({
    id: "cap05", aula: 5,
    titulo: "Capítulo 5: o avião que respirava",
    epoca: "De Havilland · Inglaterra · janeiro de 1954",
    conceitoChave: "fadiga de alto ciclo, curva S-N e concentração de tensão",
    viagem: { ano: 1954, lugar: "HATFIELD, INGLATERRA", detalhe: "janeiro · a frota Comet no chão, esperando decisão" },
    kit: "Contador de ciclos de pressurização",
    cartao: {
      titulo: "FÁBRICA DA DE HAVILLAND",
      sub: "Hatfield · janeiro de 1954 · a frota Comet no chão",
      texto: "Dez dias atrás um Comet se desfez no ar perto de Elba, no Mediterrâneo. A companhia parou a frota " +
             "por conta própria, fez modificações de precaução e agora quer voltar a voar: cada dia " +
             "parado custa uma fortuna e a concorrência americana está chegando. Você tem esta semana " +
             "para provar que o problema não é fogo nem sabotagem, e sim o avião respirando.",
      botao: "Entrar em 1954 ▶"
    },
    elenco: {
      renn: { nome: "Sir Alistair Renn", tag: "direção técnica", av: RENN },
      edith: { nome: "Edith", tag: "laboratório de estruturas", av: EDITH },
      raj: { nome: "Raj", tag: "chefe de montagem", av: RAJ },
      maeve: { nome: "Maeve", tag: "engenharia de manutenção da frota", av: MAEVE }
    },
    chegada: [
      "Hangar gelado, um Comet desmontado no centro e todo mundo procurando fogo, bomba ou erro de piloto. Ninguém está procurando fadiga.",
      "Seis evidências. A tese que você vai defender é impopular: o avião falha porque VOA, não porque alguém errou. Cada decolagem infla a cabine, cada pouso a esvazia. Isso é um ciclo."
    ],

    ev: {
      ciclos: { nome: "A frota conta horas, não ciclos", conceito: "O dano se acumula por CICLO",
        texto: "O livro de bordo registra horas de voo, e a manutenção é toda planejada em horas. Mas o casco não sente hora: sente pressurização. Cada voo, curto ou longo, é UM ciclo completo de inflar e esvaziar a cabine. Um avião de rotas curtas envelhece muito mais rápido do que a ficha dele sugere." },
      janela: { nome: "Cantos vivos nas aberturas do teto", conceito: "Concentrador de tensão (Kt)",
        texto: "As janelas de passageiro e, principalmente, as aberturas quadradas do radiogoniômetro no teto têm cantos praticamente vivos. Num canto assim, a tensão local chega a três ou quatro vezes a tensão média da chapa. O avião inteiro pode estar folgado, e aquele canto, não." },
      rebite: { nome: "Furos puncionados, não brocados", conceito: "Iniciação em defeito de fabricação",
        texto: "Raj mostra a rotina da linha: em muitos painéis os furos de rebite foram PUNCIONADOS, não brocados e escareados. O punção deixa a borda encruada e cheia de microtrincas. Uma delas, no canto errado, é o começo pronto de uma trinca de fadiga: metade do trabalho de iniciação já foi feito de graça." },
      sn: { nome: "A curva S-N da liga da cabine", conceito: "Curva S-N e vida finita",
        texto: "Edith traça a curva do alumínio da fuselagem. Com a tensão local que o canto da abertura produz na pressurização normal, a curva devolve algo entre poucos milhares e uma dezena de milhares de ciclos. As ligas de alumínio não têm limite de fadiga: não existe tensão abaixo da qual elas duram para sempre." },
      estatico: { nome: "O ensaio estático que aprovou o avião", conceito: "Resistência estática não é vida em fadiga",
        texto: "A cabine foi ensaiada com o dobro da pressão de projeto e não vazou. O certificado está emoldurado na parede. Mas um ensaio estático diz o quanto a estrutura aguenta UMA vez; não diz nada sobre o que acontece na milésima. E o ensaio estático ainda encrua o material, deixando a peça artificialmente melhor no ensaio seguinte." },
      praia: { nome: "Marcas de praia no destroço", conceito: "Fratura progressiva antes da ruptura",
        texto: "Num pedaço de chapa recolhido do mar, junto a um canto de abertura, a superfície mostra linhas curvas concêntricas partindo de um furo de rebite, e só depois a região rasgada. A trinca já existia e crescia antes do voo final. Isso não é explosão: é uma trinca que cresceu por muitos voos e um dia venceu." }
    },

    mapaA: {
      sala: "cap05_a",
      linhas: [
        "hhhhhhhhhhhhhhhhhhhhhhhh",
        "h..qq......GG......cc..h",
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
        ".": { tile: "chao_lab" }, h: { tile: "aco_chapa", solido: true },
        F: { tile: "casco", solido: true }, G: { tile: "grua", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        c: { tile: "console", solido: true }, g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "✈️ Hangar de estruturas · Hatfield · jan/1954",
      luz: { cor: "#b9cbe4", alpha: 0.14 },
      pontos: [
        { x: 3, y: 1, id: "ciclos", rotulo: "Quadro da frota" },
        { x: 8, y: 3, id: "janela", rotulo: "Abertura do teto" },
        { x: 16, y: 4, id: "praia", rotulo: "Destroços recolhidos do mar" },
        { x: 19, y: 1, id: "estatico", rotulo: "Certificado do ensaio estático" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Gabinete da direção" }
      ],
      npcs: [
        { x: 4, y: 5, id: "edith", nome: "Edith", avatar: EDITH, dir: 0 },
        { x: 10, y: 5, id: "raj", nome: "Raj", avatar: RAJ, dir: 0 },
        { x: 15, y: 5, id: "maeve", nome: "Maeve", avatar: MAEVE, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap05_b",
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
        ".": { tile: "tapete" }, "#": { tile: "parede", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 8, y: 4 },
      local: "🏛️ Gabinete da direção técnica · Hatfield",
      luz: { cor: "#ffe4bd", alpha: 0.10 },
      pontos: [{ x: 6, y: 5, id: "porta_hangar", rotulo: "Voltar ao hangar" }],
      npcs: [{ x: 4, y: 2, id: "renn", nome: "Sir Alistair Renn", avatar: RENN, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_hangar: "A" },

    achados: {
      ciclos: {
        ev: "ciclos",
        falas: ["O quadro da frota, avião por avião: horas de voo em letras garrafais, tudo planejado em horas.",
                "Do lado, em letrinha pequena, o número de decolagens. Um dos cascos passa de mil e trezentas. Mil e trezentas vezes que a cabine inflou e esvaziou."],
        prof: "Essa é a virada da Aula 05. Fadiga não conta relógio, conta CICLO. Um avião de pernas curtas acumula dano muito mais rápido do que a ficha em horas sugere, e a manutenção inteira está olhando para a coluna errada."
      },
      maeve: {
        falas: [{ q: "maeve", t: "Eu planejo a manutenção pela hora de célula, como sempre se fez em avião não pressurizado. É o que a norma pede." },
                { q: "maeve", t: "Se você me disser que o que conta é decolagem, metade dos meus cascos está com muito mais idade do que eu achava. E eu não sei onde procurar trinca." }]
      },
      janela: {
        ev: "janela",
        falas: ["Na seção de fuselagem aberta no hangar, as aberturas do teto para o radiogoniômetro são quadradas, com cantos de raio quase nulo.",
                "Passando o dedo no canto dá para sentir a quina. É bonito de desenhar e péssimo de carregar: ali a tensão local sobe três, quatro vezes acima da média da chapa."],
        prof: "O mesmo vilão do rasgo de chaveta e do canto de escotilha, agora a dez mil metros. Concentrador de tensão não inventa carga, ele CONCENTRA a que já existe, num pontinho onde a trinca vai começar."
      },
      raj: {
        ev: "rebite",
        falas: [{ q: "raj", t: "Quer ver como a gente faz? Painel na bancada, punção, e o furo sai pronto num golpe. Rápido, barato, e a linha anda." },
                { q: "raj", t: "Se olhar a borda com lupa fica meio esmagada, com uns fiapos. Sempre foi assim em avião não pressurizado e nunca deu nada." }],
        prof: "Punção encrua a borda e deixa microtrincas. Numa estrutura que respira mil vezes, isso não é acabamento feio, é uma trinca já iniciada de fábrica. Furo brocado e escareado teria custado segundos por furo."
      },
      edith: {
        ev: "sn",
        bancada: {
          titulo: "Quanto vale baixar a tensão", conceito: "Curva S-N e limite de fadiga", quando: "depois", aviso: "Aço do exemplo da Aula 05 (Basquin: 900 MPa, b = −0,1), sem o limite de fadiga. Não é a liga do avião.", refs: ["Aula 05"],
          etapas: [
            { tipo: "prever", instrucao: "Com amplitude de 300 MPa, este aço dura cerca de 30 mil ciclos. Se a amplitude cair 30%, a vida:",
              opcoes: [ { t: "sobe uns 30%", volta: "A vida não acompanha a tensão em linha reta." }, { t: "dobra", volta: "É bem mais: a vida cresce com uma potência alta." }, { t: "sobe mais de 30 vezes", certo: true } ], depois: "Guarde o palpite. A curva responde." },
            { tipo: "regua", varia: { instrucao: "Agora a peça precisa passar de 10 milhões de ciclos. Baixe só o necessário.", pista: "o 10 milhões é o 7 do eixo vertical.", aceita: [166, 166], alvo: 166, linha: [7, "10 milhões"], antes: "Já passou de 10 milhões. Dá para subir um pouco a tensão.", depois: "Ainda não chega a 10 milhões. Baixe mais.", certo: "166 MPa. Dez vezes mais vida custou só 21% de tensão." }, instrucao: "Baixe a amplitude só o necessário para a peça passar de 1 milhão de ciclos.",
              pista: "cada divisão do eixo vertical vale dez vezes mais ciclos. O milhão é o 6.", rotulo: "Amplitude de tensão", un: "MPa", min: 150, max: 320, passo: 2, inicio: 300, casas: 0, aceita: [210, 210], alvo: 210,
              leitura: function (s) { var n = Math.pow(900 / s, 10) / 2; return w.Bancada.num(s) + " MPa → " + (n >= 1e6 ? w.Bancada.num(n / 1e6, 2) + (n < 2e6 ? " milhão" : " milhões") + " de ciclos" : w.Bancada.num(n / 1000) + " mil ciclos"); },
              desenhar: function (s) { return w.Bancada.grafico({ x: [150, 320], y: [4, 8], mx: [150, 200, 250, 300], my: [4, 5, 6, 7, 8], ex: "amplitude (MPa)", ey: "ciclos, em potência de 10",
                f: function (v) { return Math.log(Math.pow(900 / v, 10) / 2) / Math.LN10; }, v: s, linhas: [{ y: 6, t: "1 milhão" }], alt: "Vida em fadiga por amplitude de tensão", leitura: this.leitura(s) }); },
              retorno: function (s) { return s > 210 ? "Ainda não chega a 1 milhão. Baixe mais." : "Já passou de 1 milhão. Dá para subir um pouco a tensão."; },
              certo: function () { return "De 300 para 210 MPa, 30% a menos, a vida sobe de 30 mil para mais de 1 milhão. Arredondar um canto pode trazer essa queda na tensão local."; } },
            { tipo: "escolher", instrucao: "Edith avisa: a liga do avião não tem limite de fadiga. O que isso muda na manutenção?",
              pista: "se nenhuma tensão é segura para sempre, o que precisa ser contado?",
              opcoes: [
                { t: "Nada, se a tensão for baixa", retorno: "Tensão baixa aumenta a vida, mas nesta liga a vida continua finita." },
                { t: "É preciso contar ciclos e definir um fim de vida", certo: true, retorno: "Isso. Cada pressurização gasta um pouco, e a conta tem fim." },
                { t: "Basta repetir o ensaio estático", retorno: "Ele diz quanto a cabine aguenta uma vez. Não diz quantas vezes." }
              ] }
          ],
          registro: function () { return "No aço do exemplo, 30% menos amplitude rende cerca de 35 vezes a vida. Na liga do avião não há limite de fadiga: contar ciclos."; }
        },
        falas: [{ q: "edith", t: "Eu levantei a curva S-N desta liga. Olhe a forma: ela não estabiliza. Alumínio não tem limite de fadiga, ao contrário do aço." },
                { q: "edith", t: "Com a tensão de canto que você mediu, a curva devolve alguns milhares de ciclos. Não dezenas de milhares. Alguns." },
                { q: "edith", t: "Eu apresentei isso e me disseram que curva de laboratório com corpo de prova não é fuselagem. E não é mesmo. Por isso eu quero ensaiar a fuselagem." }],
        prof: "Ela já tem a resposta e o método. O seu trabalho não é descobrir nada novo: é fazer a direção AUTORIZAR o ensaio dela. Conhecimento sem decisão não evita falha nenhuma."
      },
      estatico: {
        ev: "estatico",
        falas: ["Na parede, emoldurado, o certificado: a cabine foi pressurizada até o dobro da pressão de projeto e não vazou nem deformou permanentemente.",
                "É verdade e é irrelevante para o que está acontecendo. Aguentar o dobro uma vez não diz nada sobre aguentar a pressão normal mil vezes.",
                "Pior: o próprio ensaio estático encrua o material e deixa a peça mais resistente nos ensaios seguintes, escondendo o problema."],
        prof: "Este é o argumento que eles vão te jogar na cara, então chegue antes. Resistência estática e vida em fadiga são perguntas diferentes, e o certificado só respondeu a primeira."
      },
      praia: {
        ev: "praia",
        falas: ["Sobre a mesa, pedaços recolhidos do mar. Um deles, junto a um canto de abertura, mostra linhas curvas concêntricas saindo de um furo de rebite.",
                "Só depois dessas linhas a chapa está rasgada e revirada. A ordem importa: primeiro alguma coisa cresceu devagar, e só então tudo se abriu de uma vez."],
        prof: "Marcas de praia. A peça está dizendo que a trinca existia ANTES do voo final e cresceu ao longo de muitos voos. Isso mata a hipótese de bomba e a de fogo: nenhuma das duas deixa marca de praia."
      }
    },

    decisor: { npc: "renn", elenco: "renn", cargo: "direção técnica da De Havilland" },
    gate: {
      incompleto: "A frota está no chão custando o futuro desta empresa e você me traz {n} de {total} observações? Volte quando tiver um caso, não um palpite.",
      pedeLaudo: "Muito bem. Antes de eu ouvir o pedido, quero ver a espinha: o que se observa, qual é o mecanismo e qual é a causa de fundo. Se isso não fechar, a conversa acaba aqui.",
      posLaudo: "Fadiga a partir do canto da abertura... por causa da pressurização repetida. Continue. E saiba que cada frase sua custa dinheiro que eu não tenho."
    },
    laudo: {
      modo: ["Ruptura súbita da fuselagem em voo de cruzeiro, com o avião inteiro se desfazendo",
             "Incêndio a bordo seguido de perda de controle",
             "Perda progressiva de pressurização, com pouso de emergência"],
      mecanismo: ["Explosão de artefato no compartimento de bagagem",
                  "Fadiga de alto ciclo iniciada no canto das aberturas, propagando a cada pressurização",
                  "Fratura frágil do alumínio na baixa temperatura de cruzeiro"],
      causa: ["Pilotagem fora do envelope de voo em turbulência",
              "Pressurização repetida sobre cantos vivos e furos puncionados, com o projeto validado apenas por ensaio estático",
              "Liga de alumínio fora de especificação fornecida pela usina"],
      corretas: { modo: 0, mecanismo: 1, causa: 1 },
      retornos: {
        modo: { 1: "Nenhuma evidência traz fogo. O destroço mostra uma trinca que cresceu e rasgou.", 2: "Perda lenta daria tempo de pousar. Aqui a cabine se abriu de uma vez." },
        mecanismo: { 0: "Explosão não deixa marcas de praia. Elas estão no destroço.", 2: "O destroço mostra crescimento por muitos voos, e não uma quebra única no frio." },
        causa: { 0: "O caderno aponta para os cantos e os furos, e não para o piloto.", 2: "A curva S-N usa a liga correta. O problema é a tensão no canto e a forma de validar." }
      }
    },

    objecoes: [
      { texto: "O avião foi certificado. Ensaiamos a cabine ao dobro da pressão e ela não abriu. Está na parede do meu gabinete.",
        errado: "O certificado responde outra pergunta. Que evidências mostram que aguentar uma vez não é aguentar mil vezes?",
        respostas: [
          { ev: "estatico", ganho: 20, reacao: "...o ensaio diz o quanto aguenta uma vez. Nunca me apresentaram assim." },
          { ev: "sn", ganho: 20, reacao: "Uma curva que não estabiliza nunca. Quer dizer que não existe carga segura para sempre. Isso é desconfortável." }
        ] },
      { texto: "Foi sabotagem, ou fogo. Aviões não se desfazem sozinhos, e nós já fizemos as modificações de precaução.",
        errado: "Bomba e fogo deixam assinaturas próprias, e nenhuma é a que está na mesa. Qual evidência mostra que a trinca cresceu ao longo de muitos voos?",
        respostas: [{ ev: "praia", ganho: 25,
          reacao: "Linhas concêntricas saindo de um furo de rebite... crescendo aos poucos. Nem bomba nem fogo desenham isso. Prossiga." }] },
      { texto: "Ainda que exista fadiga, ela levaria décadas. Estes aviões são novos, têm pouquíssimas horas de célula.",
        errado: "Ele está contando na unidade errada e ignorando onde a trinca começa. Que evidências corrigem a contagem e mostram o ponto de partida?",
        respostas: [
          { ev: "ciclos", ganho: 20, reacao: "Mil e trezentas decolagens... Nós contamos horas porque sempre contamos horas. Nunca pressurizamos nada antes." },
          { ev: "janela", ganho: 15, reacao: "O canto quadrado do radiogoniômetro. Eu aprovei aquele desenho porque era elegante." },
          { ev: "rebite", ganho: 15, reacao: "E os furos puncionados. Então metade da trinca já sai da minha linha de montagem pronta. Chega." }
        ] }
    ],

    vitoria: {
      alternativa: "Renn autoriza o tanque: uma fuselagem inteira submersa em água e pressurizada em ciclos, dia e noite, até falhar. A frota fica no chão até o resultado. Em poucas semanas o casco de ensaio trinca a partir do canto de uma abertura, exatamente onde você apontou. O Comet volta a voar com janelas ovais, furos brocados e reforços nos cantos, sem que mais ninguém caia no mar.",
      real: "Na nossa linha do tempo, a frota voltou a voar depois das modificações de precaução. Em 8 de abril de 1954, o Comet G-ALYY se desfez perto de Nápoles, 21 mortos, depois do G-ALYP em 10 de janeiro, 35 mortos, e do G-ALYV em maio de 1953. Só então o certificado foi cassado e o Royal Aircraft Establishment montou, em Farnborough, o famoso ensaio de fuselagem submersa em tanque d'água: o casco falhou perto de 3.000 ciclos, a partir do canto de uma abertura do teto, com furos de rebite puncionados. O caso fundou a filosofia de projeto tolerante ao dano e mudou a certificação aeronáutica no mundo inteiro.",
      refs: ["Court of Inquiry into the Comet Accidents (1955), relatório oficial britânico",
             "WITHEY (1997), Engineering Failure Analysis 4(2):147-154",
             "Referências da Aula 05 do pack"]
    },
    derrota: {
      real: "Renn agradece a diligência, manda arquivar e a frota volta ao serviço com as modificações de precaução. Em 8 de abril de 1954, o Comet G-ALYY se desfaz perto de Nápoles: 21 mortos, somados aos 35 do voo de janeiro. Só depois disso vem o tanque d'água de Farnborough, que mostra a trinca nascendo no canto da abertura do teto, a partir de um furo puncionado, perto de 3.000 ciclos. A evidência estava toda na mesa; faltou entrar na ordem certa.",
      refs: ["Court of Inquiry into the Comet Accidents (1955)", "Referências da Aula 05 do pack"],
      dica: "Renn decide com a empresa nas costas. Contra o certificado, mostre que ele responde outra pergunta; contra a tese de sabotagem, as marcas de praia; contra 'os aviões são novos', a contagem em ciclos e o canto vivo."
    }
  });
})(window);
