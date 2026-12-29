/* ============================================================
   UAI-FI, conteudo_ep03.js
   EPISÓDIO 3 (Aula 03): a montanha de placas entre a montagem e o teste.

   A montagem faz 210 por dia porque a ordem manda 210; o teste absorve
   180. Sobram 30 por dia, que viram uma montanha de 900 aparelhos em
   processo: pela Lei de Little, cinco dias de fábrica para 38 minutos
   de trabalho. Números do JOGO-UAI-FI.md (seção 2: WIP 900 = 180 × 5,
   takt 4,8 min, ciclo do gargalo 5,33 min, montagem 210, teste 180).
   ============================================================ */
(function (w) {
  "use strict";

  w.Episodio.montar({
    id: "ep03", aula: 3, alvo: "lead",
    titulo: "Episódio 3: a montanha de placas",
    setor: "UAI-FI · entre a montagem e o teste",
    setorCurto: "a fila do teste",
    resumo: "Novecentos aparelhos em processo, e a diferença entre empurrar e puxar.",
    conceito: "empurrar versus puxar, limite de WIP e Lei de Little",
    dono: "waguinho",

    coldOpen: {
      fundo: "reuniao",
      falas: [
        { quem: "chefe", humor: "empolgado",
          texto: "Reunião das nove! Hoje eu quero falar de fluxo. Fluxo é como um rio: a água nunca para." },
        { quem: "chefe", humor: "feliz",
          texto: "Por isso eu comprei prateleiras novas para a montagem. Se a água não para, ela precisa de um lugar para ir." },
        { quem: "teo", texto: "Chefe, rio não tem prateleira." },
        { quem: "chefe", humor: "surpreso", texto: "Rio não tem prateleira. Anotado." },
        { quem: "chefe", humor: "neutro",
          texto: "Vai lá entre a montagem e o teste. Tem uma montanha de placas que eu prefiro não olhar. Olha você." }
      ]
    },

    achados: {
      wip:        { nome: "Novecentos aparelhos em processo",
                    conceito: "WIP e a Lei de Little",
                    texto: "Contei o que está entre a entrada da linha e a expedição: novecentos aparelhos em processo. A fábrica entrega cento e oitenta por dia. Pela conta da Aula 03, a Lei de Little: WIP = vazão × tempo de atravessamento, 900 = 180 por dia × 5 dias. Com a mesma vazão, descer a 2 dias pede um WIP de 360, e o trabalho no aparelho continua em trinta e oito minutos.",
                    bancada: {
                      titulo: "Fila e tempo", conceito: "Lei de Little: WIP, vazão e tempo",
                      aviso: "Lei de Little com os números da UAI-FI: vazão de 180 aparelhos por dia.",
                      refs: ["Aula 03"],
                      etapas: [
                        { tipo: "prever", instrucao: "Há 900 aparelhos em processo e saem 180 por dia. Se houver menos aparelhos em processo, com a mesma vazão, o tempo na fábrica:",
                          depois: "Previsão guardada. Confira na régua.",
                          opcoes: [{ t: "Não muda: a linha é a mesma", volta: "A linha é a mesma, mas a fila na frente dela encolhe." }, { t: "Encolhe na mesma proporção", certo: true }, { t: "Aumenta: vai faltar material", volta: "A vazão não mudou. Com menos fila, espera-se menos." }] },
                        { tipo: "regua", varia: { instrucao: "Um cliente aceita 3 dias de fábrica. Qual é o maior WIP que cabe nesse prazo?", pista: "saem 180 por dia. Quantos saem em 3 dias?", aceita: [540, 540], alvo: 540, linha: [3, "3 dias"], antes: "O prazo já cabe. Aumente até achar o máximo.", depois: "Ainda leva mais de 3 dias. Tire aparelhos da fila.", certo: "540 aparelhos: 180 por dia, durante 3 dias. Com a vazão conhecida, o prazo diz quanto WIP cabe." }, instrucao: "Leve os aparelhos em processo até o tempo na fábrica cair de 5 para 2 dias.",
                          rotulo: "Aparelhos em processo (WIP)", un: "aparelhos", min: 180, max: 900, passo: 20, inicio: 900, casas: 0, aceita: [360, 360], alvo: 360,
                          pista: "tempo é WIP dividido pela vazão. Quantos aparelhos saem em 2 dias?",
                          leitura: function (v) { return v + " em processo ÷ 180 por dia = " + w.Bancada.num(v / 180, 1) + " dias"; },
                          desenhar: function (v) {
                            return w.Bancada.grafico({ x: [180, 900], y: [0, 6], mx: [180, 360, 540, 720, 900], my: [0, 1, 2, 3, 4, 5, 6], ex: "aparelhos em processo", ey: "dias na fábrica",
                              f: function (x) { return x / 180; }, v: v, linhas: [{ y: 2, t: "2 dias" }], alt: "Tempo na fábrica crescendo em linha reta com o WIP", leitura: this.leitura(v) });
                          },
                          retorno: function (v) { return v > 360 ? "Ainda leva mais de 2 dias. Tire aparelhos da fila." : "Já está abaixo de 2 dias. Volte um pouco."; },
                          certo: function (v, r) { return "360 aparelhos. Ninguém trabalhou mais rápido: há menos aparelhos esperando na frente. É o que o limite de WIP busca, desde que a vazão não caia."; } }
                      ],
                      registro: function () { return "Tempo na fábrica = WIP ÷ vazão. De 900 para 360 em processo, 5 dias viram 2, com os mesmos 180 por dia."; }
                    } },
      empurra:    { nome: "A montagem faz 210, o teste absorve 180",
                    conceito: "produção empurrada",
                    texto: "A montagem produz duzentos e dez por dia porque a ordem do PCP manda duzentos e dez. O teste dá conta de cento e oitenta. Sobram trinta por dia, todo dia, e é isso que vira a montanha. Ninguém está errado: cada um cumpre a própria ordem." },
      takt:       { nome: "Takt de 4,8 minutos, ciclo de 5,33",
                    conceito: "takt time e ciclo do gargalo",
                    texto: "Novecentos e sessenta minutos por dia divididos por duzentos aparelhos: o cliente pede um a cada 4,8 minutos. O teste entrega um a cada 5,33. Cada estação toca no próprio ritmo, e o ritmo do cliente não manda em nenhuma delas." },
      sinal:      { nome: "Nenhum sinal de puxar",
                    conceito: "kanban como sinal",
                    texto: "A montagem não sabe se o teste tem espaço. Ela olha a ordem de produção de duas semanas, não a fila. Onde deveria haver um cartão dizendo 'pode mandar', há uma ordem dizendo 'manda tudo'." },
      prioridade: { nome: "A fila não tem ordem",
                    conceito: "FIFO e sequenciamento",
                    texto: "O teste pega a caixa de cima, que é a mais nova. O pedido mais antigo fica embaixo por dias. A fila não só espera: ela espera na ordem errada." },
      lote:       { nome: "Lote de cem placas",
                    conceito: "tamanho de lote e espera",
                    texto: "A montagem trabalha em lotes de cem: o primeiro aparelho do lote espera os noventa e nove seguintes antes de seguir para o teste. Lote grande é espera embutida no processo, antes mesmo de existir fila." }
    },

    falas: {
      wip:        ["Contei tudo entre a entrada e a expedição: novecentos aparelhos em processo.",
                   "A fábrica entrega cento e oitenta por dia. Novecentos dividido por cento e oitenta: cinco dias de fábrica. Para trinta e oito minutos de trabalho."],
      empurra:    ["A bancada da montagem: ordem de duzentos e dez por dia. O teste absorve cento e oitenta.",
                   "Trinta por dia sobrando, todo dia. A montanha não é acidente, é aritmética."],
      takt:       ["Quadro de horários: novecentos e sessenta minutos por dia, duzentos aparelhos. Um a cada 4,8 minutos.",
                   "O teste entrega um a cada 5,33. O cliente é mais rápido que o gargalo, e ninguém toca no ritmo do cliente."],
      sinal:      ["O fim da esteira: a montagem manda, o teste recebe. Não há sinal nenhum entre os dois.",
                   "A montagem olha a ordem de duas semanas, não a fila. Onde devia haver um cartão, há uma ordem."],
      prioridade: ["A caixa de cima é a mais nova. O teste pega a de cima.",
                   "O pedido de segunda está embaixo, desde segunda. A fila espera na ordem errada."],
      lote:       ["Lote de cem placas na SMT e na montagem. O primeiro aparelho do lote espera os outros noventa e nove.",
                   "Lote grande é fila que vem de fábrica, antes de qualquer corredor."]
    },

    depoimentos: [
      { id: "dep_ep03_nayara", quem: "nayara", gatilho: "empurra",
        aviso: { texto: "A Nayara viu você contando na bancada. Ela programa os duzentos e dez. Vai ouvir o que ela tem a dizer antes de o Waguinho dizer por ela.", humor: "pensativo" },
        falas: ["Eu programo duzentos e dez na montagem porque é a capacidade dela.",
                "Se eu programar cento e oitenta, alguém pergunta por que a montagem está parada. Ninguém pergunta por que a fila cresce.",
                "Então eu programo duzentos e dez, e a fila é problema do teste."] }
    ],

    diag: {
      sintoma: ["Novecentos aparelhos em processo, cinco dias de fábrica para trinta e oito minutos de trabalho",
                "O teste é lento",
                "Falta espaço para a fila"],
      causa: ["Cada estação produz no próprio ritmo e empurra para a seguinte, sem sinal de quando parar",
              "A montagem tem gente demais",
              "O PCP erra a ordem de produção"],
      alavanca: ["Comprar prateleiras para organizar a fila",
                 "Limitar o WIP e puxar a montagem no ritmo do teste",
                 "Acelerar o teste com hora extra"],
      corretas: { sintoma: 0, causa: 0, alavanca: 1 }
    },

    objecoes: [
      { texto: "A fila é da montagem, que produz demais. Eu testo cento e oitenta, é o que dá.",
        errado: "E se a montagem produzisse cento e oitenta, o que mudaria na sua fila?",
        respostas: [
          { ach: "empurra", ganho: 35,
            reacao: "Duzentos e dez contra cento e oitenta. Trinta por dia. A fila é a diferença, e a diferença não é de ninguém." }
        ],
        depoimento: { id: "dep_ep03_nayara", ganho: 55, rotulo: "O que a Nayara disse à câmera",
          reacao: "Ela programa duzentos e dez porque senão perguntam da montagem parada. Ninguém pergunta da minha fila. Então a fila é o que ninguém pergunta." } },
      { texto: "Limitar o WIP é produzir menos. O chefe não vai aceitar máquina parada.",
        errado: "Produzir menos, ou esperar menos? Quanto a fábrica entrega com novecentos na fila?",
        respostas: [
          { ach: "wip", ganho: 35,
            reacao: "Novecentos em processo e a saída é a mesma: cento e oitenta. A montanha não entrega nada, só espera." },
          { ach: "takt", ganho: 25,
            reacao: "O cliente pede um a cada 4,8 minutos e eu entrego um a cada 5,33. A fila não muda isso. Só esconde." }
        ] },
      { texto: "Cartão, quadro, isso é coisa de escritório. Aqui é chão de fábrica.",
        errado: "O cartão é para quem lê ou para quem produz?",
        respostas: [
          { ach: "sinal", ganho: 30,
            reacao: "A montagem não sabe se eu tenho lugar. Um cartão na parede diz isso sem reunião. Está bem, isso é chão de fábrica." },
          { ach: "lote", ganho: 20,
            reacao: "Lote de cem é o primeiro esperando os outros noventa e nove. Lote menor, fila menor, sem mexer no meu teste." },
          { ach: "prioridade", ganho: 20,
            reacao: "Eu pego a caixa de cima porque é a que está na frente. Se a fila tivesse ordem, eu pegaria a certa." }
        ] }
    ],

    orcamento: { reais: 12000, horas: 32 },
    mudancas: [
      { id: "kanban", nome: "Kanban entre a montagem e o teste: sessenta placas de WIP, no máximo",
        custo: { reais: 600, horas: 10 }, aula: 3, bom: true,
        visivel: "A montagem só produz quando há cartão livre; a fila para de crescer",
        efeitos: { lead: -1.5 } },
      { id: "ritmo", nome: "A montagem passa a produzir no ritmo do teste, cento e oitenta por dia",
        custo: { reais: 0, horas: 8 }, aula: 3, bom: true,
        visivel: "Fim dos trinta por dia que viravam montanha",
        efeitos: { lead: -0.5, otif: +2 } },
      { id: "fifo", nome: "Fila com ordem: o pedido mais antigo na frente, lote de vinte e cinco",
        custo: { reais: 1500, horas: 6 }, aula: 3, bom: true,
        visivel: "O aparelho de segunda sai antes do de quarta, e lote pequeno espera menos",
        efeitos: { lead: -0.5, otif: +1 } },
      { id: "prateleira", nome: "Prateleiras industriais para organizar a montanha",
        custo: { reais: 9000, horas: 4 }, aula: 3, bom: false,
        visivel: "A fila some do corredor e fica arrumada",
        efeitos: { otif: +1 },
        invisivel: { texto: "A montanha continua a mesma, só que em ordem alfabética. Prateleira cheia é WIP com endereço: ninguém mais tropeça nela, então ninguém mais a vê.",
                     efeitos: { giro: -0.3, lead: +0.5 } } },
      { id: "turno", nome: "Terceiro turno na montagem, para adiantar",
        custo: { reais: 11000, horas: 12 }, aula: 3, bom: false,
        visivel: "A montagem entrega trezentos por dia",
        efeitos: { lead: -0.5 },
        invisivel: { texto: "O teste continua em cento e oitenta: a fila dobrou em duas semanas e a expedição espera o mesmo. Produzir mais cedo o que não pode ser testado é pagar hora extra para esperar.",
                     efeitos: { lead: +2, lucro: -6 } } },
      { id: "painel", nome: "Software de rastreamento de WIP com painel em tempo real",
        custo: { reais: 8000, horas: 14 }, aula: 3, bom: false,
        visivel: "O painel mostra quantos aparelhos há em cada estação",
        efeitos: { lead: -0.5 },
        invisivel: { texto: "O painel mostrou os novecentos com duas casas decimais. Saber o tamanho da fila não a encurta; o que encurta é parar de alimentá-la.",
                     efeitos: { lucro: -2, lead: +0.5 } } }
    ],

    mapas: {
      corredor: {
        sala: "ep03_corredor",
        linhas: [
          "######################",
          "#..SSS.......RR......#",
          "#..SSS.......RR......#",
          "#............RR......#",
          "#.eeeeeeeee..........#",
          "#..........AAAA......#",
          "#..BBB.....AAAA..BBB.#",
          "#....................#",
          "#..QQQ...............#",
          "#....................#",
          "#.........@..........#",
          "######################"
        ],
        objetos: [
          { id: "smt", x: 3, y: 1 }, { id: "camara_rf", x: 13, y: 1 },
          { id: "palete", x: 11, y: 5 }, { id: "palete", x: 13, y: 5 },
          { id: "bancada", x: 3, y: 6 }, { id: "bancada", x: 17, y: 6 },
          { id: "quadro_ind", x: 3, y: 8 }
        ],
        legenda: {
          ".": { tile: "piso_epoxi" }, "#": { tile: "parede", solido: true },
          "e": { tile: "esteira" }, "@": { tile: "porta_vidro", solido: true },
          "S": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "R": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "A": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "B": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "Q": { tile: "piso_epoxi", solido: true, rasteiro: true }
        },
        spawn: { x: 10, y: 9 },
        local: "📦 UAI-FI · entre a montagem e o teste",
        luz: { cor: "#e8dcc4", alpha: 0.08 },
        musica: "fabrica",
        pontos: [
          { x: 11, y: 5, id: "wip", rotulo: "A montanha" },
          { x: 4, y: 6, id: "empurra", rotulo: "Bancada da montagem" },
          { x: 4, y: 8, id: "takt", rotulo: "Quadro de ritmo" },
          { x: 9, y: 4, id: "sinal", rotulo: "Fim da esteira" },
          { x: 13, y: 5, id: "prioridade", rotulo: "Caixa de cima da fila" },
          { x: 3, y: 2, id: "lote", rotulo: "Lote de cem placas" },
          { x: 10, y: 10, id: "saida", rotulo: "Voltar à sala de reuniões" }
        ],
        npcs: [
          { x: 16, y: 4, elenco: "waguinho", dir: 1 },
          { x: 2, y: 5, elenco: "teo", dir: 2,
            falas: ["Eu mando cem placas de cada vez porque a ordem diz cem. Se a ordem dissesse vinte e cinco, eu mandaria vinte e cinco.",
                    "A fila não é minha. Eu só a alimento."],
            depois: { achado: "sinal",
              falas: ["Um cartão dizendo 'pode mandar'? Isso eu leio. Ordem de duas semanas eu não leio, eu cumpro."] } },
          { x: 6, y: 9, elenco: "nayara", dir: 3,
            falas: ["A ordem da montagem é duzentos e dez por dia. É a capacidade dela. Eu programo pela capacidade, foi o que me ensinaram.",
                    "A fila? A fila é do teste."] },
          { x: 18, y: 8, elenco: "kaua", dir: 1,
            falas: ["Eu contei a fila. Novecentos. Perguntei se era normal.",
                    "Disseram que sim. Eu continuo achando que não."] }
        ],
        chegada: {
          mensagem: ["Novecentos aparelhos em processo, e a fábrica entrega cento e oitenta por dia. Faz a conta antes de falar com o Waguinho: ele sabe que a fila é grande, o que ele não sabe é de quem ela é.",
                     "Seis coisas para anotar."],
          humor: "pensativo"
        }
      }
    },
    inicio: "corredor",

    donoFalas: {
      incompleto: "Anotou {n} de {total} e já quer mexer na minha fila? Anda o corredor inteiro, conta a montanha, e volta.",
      diag: ["Certo, você contou. Então me diz na ordem: o que o número mostra, o que produz esse número, e onde é que você quer pôr a mão."],
      posDiag: ["Puxar, não empurrar. Fácil de falar.",
                "Você tem doze mil reais e trinta e duas horas da equipe. Monta o plano e me apresenta. Se tiver a palavra 'prateleira', eu saio da sala."]
    },
    perdeu: "O Waguinho não cedeu. Ele sabe que a fila é grande; o que você não mostrou é que ela nasce da montagem empurrar, não do teste demorar. Tenta de novo.",

    epilogo: {
      mudou: "Na quinta havia um quadro entre a montagem e o teste com sessenta cartões, e a montagem parou duas vezes por falta de cartão. Ninguém foi chamado na sala por isso. A montanha baixou de novecentos para trezentos em dez dias, sem uma hora extra.",
      consequencia: "Com a fila curta, o teste ficou exposto: cada parada da câmara agora para a fábrica inteira em vinte minutos, em vez de sumir dentro da montanha. Dá para ver o gargalo a olho nu, e é isso que o episódio 6 vai cobrar.",
      semMudanca: { texto: "Mais trinta por dia na montanha. Na sexta, o teste pegou a caixa de cima, que era de terça, e o pedido de segunda ficou embaixo por mais uma semana.",
                    efeitos: { lead: +1 } }
    },

    tag: {
      fundo: "fabrica",
      falas: [
        { quem: { nome: "Wagner Prado", tag: "à câmera", elenco: "waguinho" }, texto: "Botaram um quadro com cartão na frente do meu setor." },
        { quem: { nome: "Wagner Prado", tag: "à câmera", elenco: "waguinho" }, texto: "A montagem parou porque acabou o cartão. Eu esperei alguém gritar. Ninguém gritou." },
        { quem: { nome: "Wagner Prado", tag: "à câmera", elenco: "waguinho" }, texto: "Não sei o que fazer com isso. Vou testar." }
      ]
    }
  });
})(window);
