/* ============================================================
   UAI-FI, conteudo_ep12.js
   EPISÓDIO 12 (Aula 12): a torre de controle e o bônus que virou
   fraude honesta.

   O fecho da temporada: o aluno convence o próprio chefe a não premiar
   um indicador isolado. Incentivos desalinhados fazem cada setor
   otimizar o próprio número, e um indicador que vira meta deixa de
   medir. Números do JOGO-UAI-FI.md (seção 9, a torre inteira; seção 2,
   montagem 210 contra teste 180; seção 4, retrabalho de 4%).
   ============================================================ */
(function (w) {
  "use strict";

  w.Episodio.montar({
    id: "ep12", aula: 12, alvo: "otif",
    titulo: "Episódio 12: a torre de controle",
    setor: "UAI-FI · diretoria",
    setorCurto: "a torre de controle",
    resumo: "Oito indicadores na torre e um chefe que quer pagar por um só.",
    conceito: "trade-offs, incentivos, PDCA e KPIs integrados",
    dono: "chefe",

    coldOpen: {
      fundo: "reuniao",
      falas: [
        { quem: "chefe", humor: "empolgado",
          texto: "Reunião das nove! A última antes do fechamento do ano. Hoje eu tenho uma ideia, e vocês vão amar." },
        { quem: "chefe", humor: "feliz",
          texto: "Bônus. Duzentos reais por pessoa se a linha bater duzentos e dez por dia. Simples, todo mundo entende." },
        { quem: "kaua", texto: "A linha bateu duzentos e dez em maio empurrando placa para o teste. O retrabalho foi a seis por cento." },
        { quem: "chefe", humor: "surpreso", texto: "O Kauã leu o quadro." },
        { quem: "chefe", humor: "pensativo",
          texto: "Todo mundo lê o quadro menos eu. Vai lá na diretoria, olha a torre de controle inteira e me convence a não fazer a coisa que eu quero muito fazer." }
      ]
    },

    achados: {
      torre:    { nome: "Oito indicadores, um placar",
                  conceito: "KPIs integrados",
                  texto: "A torre de controle da empresa: OEE, lead time, giro, erro de previsão, retrabalho, entrega no prazo, disponibilidade e lucro. Oito números, hoje contra a meta, na mesma folha. Pela conta da Aula 12, lucro = vazão × margem − custo fixo: hoje 3.780 × 150 − 390.000 = R$ 177.000 por mês; entregando os 4.200, R$ 240.000. Nenhum deles sobe sozinho sem mexer em outro." },
      goodhart: { nome: "O mês em que a linha bateu a meta e a empresa perdeu",
                  conceito: "indicador que vira meta deixa de medir",
                  texto: "Maio: a montagem bateu duzentos e dez por dia todos os dias, empurrando placa para o teste. O retrabalho subiu de quatro para seis por cento e a entrega no prazo caiu. Ninguém mentiu. O indicador é que virou meta e parou de medir.",
                  bancada: {
                    titulo: "O mês da meta batida", conceito: "Indicador que distorce o resultado",
                    aviso: "Maio na UAI-FI: a montagem fez 210 por dia e o teste absorvia 180.",
                    refs: ["Aula 12"],
                    etapas: [
                      { tipo: "prever", instrucao: "Em maio a montagem bateu 210 por dia todos os dias. O teste absorvia 180. Nesse ritmo, a fila antes do teste:",
                        depois: "Previsão guardada. São 210 entrando e 180 saindo. Agora procure quem mostraria isso a tempo.",
                        opcoes: [{ t: "Encolhe: a linha está rápida", volta: "Rápida está a montagem. O teste não acompanha." }, { t: "Fica igual", volta: "Só se o teste também fizesse 210." }, { t: "Cresce 30 placas por dia", certo: true }] },
                      { tipo: "escolher", instrucao: "Que número, ao lado das 210 por dia, teria mostrado o problema ainda em maio?",
                        pista: "o que o cliente recebe não é o que a montagem empurra.",
                        opcoes: [
                          { t: "Peças por pessoa por dia", retorno: "Também estaria ótimo. É a mesma meta, contada por cabeça." },
                          { t: "Uma meta maior, de 220 por dia", retorno: "Se chegar a 220, a fila cresce 40 por dia, e não 30." },
                          { t: "O retrabalho e a entrega no prazo", certo: true, retorno: "Isso: um subiu de 4% para 6%, a outra caiu. Um indicador de volume precisa de um de qualidade e um de fluxo ao lado." }
                        ] },
                      { tipo: "escolher", instrucao: "A proposta é pagar R$ 200 por bater 210 por dia. Que bônus não repetiria maio?",
                        pista: "as pessoas fazem o que é pago. O que o cliente quer que seja feito?",
                        opcoes: [
                          { t: "Por entrega no prazo, com o retrabalho sob controle", certo: true, retorno: "Isso. Para ganhar, a montagem precisa que o teste dê conta. O interesse passa a ser o mesmo do cliente." },
                          { t: "Por placas montadas por pessoa", retorno: "É a mesma meta, contada por cabeça. O gargalo continua em 180." },
                          { t: "Pelos 210, mas com um prêmio menor", retorno: "O valor muda a força, e não a direção: continua pagando para empurrar placa." }
                        ] },
                      { tipo: "marcar", img: "gp_fila.webp", larg: [1200, 675], descr: "Linha de roteadores da esquerda para a direita: componentes, montagem, placas em bandejas, caixa de teste e embalagens", alt: "Linha de montagem de roteadores",
                        aviso: "Imagem gerada por computador, sem escala. A linha da imagem é ilustrativa.",
                        instrucao: "A montagem passou do ritmo do teste. Marque onde a fila se formou.",
                        pista: "o que a montagem faz a mais espera pela etapa seguinte.", fora: "A fila não está aí.",
                        regioes: [
                          { id: "fila", x: 602, y: 302, l: 274, a: 349, nome: "Placas à espera do teste", certo: true, retorno: "Isso. São placas montadas que ninguém pode vender ainda. A meta da montagem não mostra esta fila." },
                          { id: "comp", x: 171, y: 392, l: 191, a: 184, nome: "Componentes", retorno: "Isso ainda nem entrou na montagem. Procure depois dela." },
                          { id: "pronto", x: 1041, y: 382, l: 169, a: 158, nome: "Produtos embalados", retorno: "Poucas caixas: só sai o que o teste libera." }
                        ] }
                    ],
                    registro: function (r) { return "Previ que a fila " + ["encolheria", "ficaria igual", "cresceria"][r[0].previu] + "; com a meta batida, ela cresce 30 por dia, e a entrega caiu. Volume se lê ao lado de retrabalho e entrega."; }
                  } },
      bonus:    { nome: "A proposta: duzentos reais por duzentos e dez por dia",
                  conceito: "incentivo por indicador isolado",
                  texto: "Escrita à mão no flip chart: duzentos reais por pessoa se a linha bater duzentos e dez aparelhos por dia. É maio de novo, com prêmio. O chefe sabe disso; ele deu a aula. Saber e fazer são departamentos diferentes." },
      pele:     { nome: "Três bônus, três direções",
                  conceito: "incentivos de quem decide",
                  texto: "O bônus do chefe é sobre o lucro. O da linha seria sobre peças por dia. O da Cláudia é sobre estoque. Três incentivos apontando para lados diferentes, e a fábrica anda para o lado de quem grita mais alto." },
      tradeoff: { nome: "Cortar trinta por cento do estoque derruba a entrega",
                  conceito: "trade-off entre indicadores",
                  texto: "O e-mail da Cláudia: cortar o estoque em trinta por cento libera seiscentos mil de caixa. A conta que não está no e-mail: com o lead time da placa em quarenta e cinco dias, o corte derruba a entrega no prazo em doze pontos. Giro e entrega andam em direções opostas; quem decide escolhe o ponto." },
      pdca:     { nome: "A preventiva ajustada três vezes",
                  conceito: "decidir, medir, ajustar",
                  texto: "A janela de preventiva da câmara foi marcada na sexta, depois na quarta, depois na terça de manhã, até acertar. Três semanas, três ajustes, um ciclo. Nenhuma decisão de produção sai certa na primeira; o que a torna certa é voltar ao quadro." }
    },

    falas: {
      torre:    ["A torre de controle na parede da diretoria: oito indicadores, hoje contra a meta, na mesma folha.",
                 "Nenhum deles sobe sozinho sem mexer em outro. É a folha que a linha lê há onze episódios."],
      goodhart: ["O quadro de maio: duzentos e dez por dia, todos os dias, na montagem. Ao lado, o retrabalho: seis por cento.",
                 "A meta foi batida e a empresa perdeu. Ninguém mentiu. O indicador virou meta e parou de medir."],
      bonus:    ["No flip chart, à mão: duzentos reais por pessoa se a linha bater duzentos e dez por dia.",
                 "É maio de novo, com prêmio. Ele deu a aula sobre isso. Está no aplicativo."],
      pele:     ["Na mesa do chefe, os três bônus: o dele sobre o lucro, o da linha sobre peças por dia, o da Cláudia sobre estoque.",
                 "Três incentivos, três direções. A fábrica anda para o lado de quem grita mais alto."],
      tradeoff: ["O e-mail da Cláudia, impresso: cortar trinta por cento do estoque libera seiscentos mil de caixa.",
                 "A conta que falta: com quarenta e cinco dias de placa, o corte derruba a entrega em doze pontos. Giro e entrega andam em direções opostas."],
      pdca:     ["Na mesa de reunião, as três versões da janela de preventiva: sexta, quarta, terça de manhã.",
                 "Três semanas, três ajustes, um ciclo. Nenhuma decisão sai certa na primeira; o que a torna certa é voltar ao quadro."]
    },

    depoimentos: [
      { id: "dep_ep12_chefe", quem: "chefe", gatilho: "bonus",
        aviso: { texto: "Eu vi você lendo o flip chart. Vem cá, que eu tenho uma coisa para dizer à câmera antes de você me dizer a mesma coisa na reunião.", humor: "pensativo" },
        falas: ["Eu inventei o bônus por peça porque eu queria ser o chefe que dá bônus.",
                "Eu sei que indicador isolado vira meta. Eu dei essa aula. Está no aplicativo.",
                "Saber e fazer são departamentos diferentes. Na minha empresa, pelo menos."] }
    ],

    diag: {
      sintoma: ["A empresa mede oito indicadores e o chefe quer pagar bônus por um",
                "A equipe é desmotivada",
                "A controladoria manda demais"],
      causa: ["Incentivos desalinhados: cada setor otimiza o próprio número, e um indicador isolado vira meta e deixa de medir",
              "Falta um software de torre de controle",
              "O chefe é fraco"],
      alavanca: ["Bônus por aparelhos por dia, simples",
                 "Bônus e decisões ligados à torre inteira, com trade-offs explícitos e um ciclo de ajuste",
                 "Cortar o estoque trinta por cento"],
      corretas: { sintoma: 0, causa: 0, alavanca: 1 }
    },

    objecoes: [
      { texto: "Bônus por peça motiva a equipe. Eu li num livro.",
        errado: "O livro dizia o que acontece com o indicador que vira meta?",
        respostas: [
          { ach: "goodhart", ganho: 35,
            reacao: "O mês em que a linha bateu duzentos e dez empurrando placa para o teste. Retrabalho de quatro para seis. Ninguém mentiu. O indicador é que mentiu por eles." }
        ],
        depoimento: { id: "dep_ep12_chefe", ganho: 55, rotulo: "O que o chefe disse à câmera",
          reacao: "Eu disse isso à câmera. Eu dei a aula. Está bem: bônus por indicador isolado, não. Eu só queria ser o chefe que dá bônus. E ainda quero." } },
      { texto: "Se eu não medir uma coisa só, ninguém entende. Um número, todo mundo entende.",
        errado: "Um número, todo mundo entende. E todo mundo otimiza o quê?",
        respostas: [
          { ach: "torre", ganho: 30,
            reacao: "Oito indicadores, um placar. A linha lê quatro na parede há onze episódios e entende. Eu é que não olhava." },
          { ach: "pdca", ganho: 25,
            reacao: "A preventiva da câmara foi ajustada três vezes até acertar. Decidir, medir, ajustar. Isso é um ciclo, não um número." }
        ] },
      { texto: "A controladoria quer cortar o estoque trinta por cento. Eu vou dar. Menos dinheiro parado.",
        errado: "E a entrega no prazo, o que acontece com ela?",
        respostas: [
          { ach: "tradeoff", ganho: 30,
            reacao: "Cortar trinta por cento de uma vez derruba a entrega no prazo. Giro e entrega andam em direções opostas; quem decide escolhe o ponto, não corta." },
          { ach: "pele", ganho: 25,
            reacao: "O meu bônus é sobre o lucro, o da linha sobre peças por dia e o da Cláudia sobre estoque. Três direções. A fábrica anda para o lado de quem grita mais alto, e quem grita mais alto sou eu." },
          { ach: "bonus", ganho: 15,
            reacao: "Duzentos reais por pessoa por duzentos e dez por dia. Eu escrevi isso na sexta e na segunda já sabia que era errado. Escrevi mesmo assim." }
        ] }
    ],

    orcamento: { reais: 40000, horas: 30 },
    mudancas: [
      { id: "bonus_torre", nome: "Bônus ligado à torre inteira: entrega, retrabalho e lucro juntos",
        custo: { reais: 30000, horas: 8 }, aula: 12, bom: true,
        visivel: "Ninguém ganha empurrando placa: os três indicadores têm de subir juntos",
        efeitos: { otif: +4, lucro: +5 } },
      { id: "pdca", nome: "Reunião semanal de vinte minutos na frente do quadro: decidir, medir, ajustar",
        custo: { reais: 0, horas: 12 }, aula: 12, bom: true,
        visivel: "Cada decisão volta ao quadro na semana seguinte",
        efeitos: { otif: +2 } },
      { id: "tradeoff", nome: "Decisão de estoque com trade-off explícito: giro e entrega no mesmo gráfico",
        custo: { reais: 500, horas: 8 }, aula: 12, bom: true,
        visivel: "O corte de estoque vira uma escolha de ponto, não um corte",
        efeitos: { otif: +2, giro: +0.3 } },
      { id: "peca", nome: "Bônus por aparelhos por dia, duzentos reais por pessoa",
        custo: { reais: 25000, horas: 4 }, aula: 12, bom: false,
        visivel: "A linha bate duzentos e dez todo dia",
        efeitos: { otif: +6 },
        invisivel: { texto: "A linha bateu duzentos e dez empurrando placa para o teste. O retrabalho subiu, a entrega caiu, e o bônus foi pago. Fraude honesta: ninguém mentiu, o indicador é que virou meta.",
                     efeitos: { retrab: +1.5, otif: -10, lucro: -8 } } },
      { id: "corte", nome: "Cortar o estoque trinta por cento de uma vez",
        custo: { reais: 0, horas: 6 }, aula: 12, bom: false,
        visivel: "Seiscentos mil reais de caixa",
        efeitos: { giro: +1.5 },
        invisivel: { texto: "Faltou placa na terceira semana. A entrega no prazo caiu doze pontos, e o Otávio comprou em lote, com desconto, para repor.",
                     efeitos: { otif: -12, giro: -1 } } },
      { id: "torre40", nome: "Torre de controle com quarenta indicadores em tempo real",
        custo: { reais: 38000, horas: 20 }, aula: 12, bom: false,
        visivel: "Tudo medido, tudo na tela",
        efeitos: { otif: +1 },
        invisivel: { texto: "Quarenta indicadores em tempo real, e a linha continuou lendo os quatro da parede. Medir tudo é o jeito mais caro de não olhar nada.",
                     efeitos: { lucro: -5 } } }
    ],

    mapas: {
      diretoria: {
        sala: "ep12_diretoria",
        linhas: [
          "###################",
          "#.QQQ...QQQ..F....#",
          "#.................#",
          "#..MM.............#",
          "#.................#",
          "#..PPP......c.b...#",
          "#.................#",
          "#........BBB......#",
          "#.................#",
          "#........@........#",
          "###################"
        ],
        objetos: [
          { id: "quadro_ind", x: 2, y: 1 }, { id: "quadro_ind", x: 8, y: 1 }, { id: "flip", x: 13, y: 1 },
          { id: "prateleira", x: 3, y: 5 }, { id: "cadeira", x: 12, y: 5 }, { id: "bebedouro", x: 14, y: 5 },
          { id: "bancada", x: 9, y: 7 }
        ],
        legenda: {
          ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
          "M": { tile: "mesa_pc", solido: true },
          "Q": { tile: "carpete", solido: true, rasteiro: true },
          "F": { tile: "carpete", solido: true, rasteiro: true },
          "P": { tile: "carpete", solido: true, rasteiro: true },
          "B": { tile: "carpete", solido: true, rasteiro: true },
          "c": { tile: "carpete", solido: true, rasteiro: true },
          "b": { tile: "carpete", solido: true, rasteiro: true },
          "@": { tile: "porta_vidro", solido: true }
        },
        spawn: { x: 7, y: 8 },
        local: "🏢 UAI-FI · diretoria",
        luz: { cor: "#ffe9c9", alpha: 0.10 },
        musica: "escritorio",
        pontos: [
          { x: 2, y: 1, id: "torre", rotulo: "Torre de controle" },
          { x: 8, y: 1, id: "goodhart", rotulo: "O quadro de maio" },
          { x: 13, y: 1, id: "bonus", rotulo: "A proposta do bônus" },
          { x: 3, y: 3, id: "pele", rotulo: "A mesa do chefe" },
          { x: 3, y: 5, id: "tradeoff", rotulo: "O e-mail da Cláudia, impresso" },
          { x: 9, y: 7, id: "pdca", rotulo: "A mesa do ciclo de ajuste" },
          { x: 9, y: 9, id: "saida", rotulo: "Voltar à sala de reuniões" }
        ],
        npcs: [
          { x: 6, y: 4, elenco: "chefe", dir: 0 },
          { x: 15, y: 3, elenco: "claudia", dir: 1,
            falas: ["Trinta por cento de estoque a menos é seiscentos mil de caixa. Eu mandei o e-mail com a conta.",
                    "A conta da entrega no prazo não estava no e-mail. Eu sei. Não é a minha coluna."] },
          { x: 15, y: 7, elenco: "kaua", dir: 1,
            falas: ["Em maio eu contei o retrabalho. Seis por cento. Coloquei no quadro.",
                    "O bônus de maio foi pago. Eu perguntei se estava certo. Ninguém respondeu, então eu anotei a pergunta."] },
          { x: 12, y: 8, elenco: "nayara", dir: 3,
            falas: ["Se o bônus for por peça, eu programo duzentos e dez de novo. Eu sei o que acontece. Programo mesmo assim, porque é o bônus do meu time.",
                    "Ninguém é vilão. Cada um responde ao número que paga."] }
        ],
        chegada: {
          mensagem: ["Oito indicadores na torre e um chefe que quer pagar por um. Descobre o que aconteceu em maio antes de falar comigo. Eu sei o que aconteceu. Quero ver se você acha.",
                     "Seis coisas para anotar."],
          humor: "pensativo"
        }
      }
    },
    inicio: "diretoria",

    donoFalas: {
      incompleto: "Você anotou {n} de {total}. Olha a torre inteira e o quadro de maio antes de me dizer que a minha ideia é ruim. Eu sei que é. Quero ver você provar.",
      diag: [{ texto: "Certo. Me diz na ordem: o que o número mostra, o que produz esse número, e onde é que o chefe deve pôr a mão, se é que deve.", humor: "pensativo" }],
      posDiag: [{ texto: "Incentivo alinhado, ciclo de ajuste, trade-off explícito. Eu dei essa aula.", humor: "feliz" },
                { texto: "Você tem quarenta mil reais e trinta horas. Monta o plano e me apresenta. Se tiver 'bônus por peça', eu assino na hora, e é por isso que você está aqui.", humor: "neutro" }],
      reuniao: [{ texto: "Pode falar. E olha que desta vez eu QUERO ser convencido, o que é pior, porque eu vou discordar de mim mesmo.", humor: "flip" }]
    },
    perdeu: "Você não me convenceu. E olha que eu QUERO ser convencido, porque eu sei que o bônus por peça é errado. Me mostra o que aconteceu em maio. Tenta de novo.",

    epilogo: {
      mudou: "Na sexta o bônus saiu com três colunas, entrega no prazo, retrabalho e lucro, e paga só se as três subirem juntas. A reunião de vinte minutos na frente do quadro aconteceu na segunda seguinte, com o chefe de pé e a caneca na mão, e o corte de estoque virou um ponto escolhido num gráfico com duas curvas.",
      consequencia: "A torre de controle inteira, com os oito indicadores na meta, foi parar na parede da recepção, embaixo do 'Sinal forte, uai'. O chefe leu o quadro. A Avaliação de Desempenho de quem ensinou o chefe a não pagar pelo número errado está quase pronta: faltam as duas pautas que vêm de fora do muro, a cadeia que traz a placa e o aparelho que volta do cliente.",
      semMudanca: { texto: "O bônus por peça saiu. Em três semanas a linha bateu duzentos e dez todo dia, o retrabalho foi a seis por cento e a entrega no prazo caiu oito pontos. Ninguém mentiu. O indicador é que virou meta.",
                    efeitos: { otif: -3, retrab: +0.5 } }
    },

    tag: {
      fundo: "reuniao",
      falas: [
        { quem: "chefe", humor: "feliz", texto: "Eu não dei o bônus por peça." },
        { quem: "chefe", humor: "pensativo", texto: "Dei o outro. O de três colunas. Ninguém me chamou de melhor chefe do mundo por isso." },
        { quem: "chefe", humor: "feliz", texto: "A caneca continua aqui. Eu comprei a caneca. Sempre fui eu." }
      ]
    }
  });
})(window);
