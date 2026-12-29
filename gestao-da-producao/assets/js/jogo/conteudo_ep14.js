/* ============================================================
   UAI-FI, conteudo_ep14.js
   EPISÓDIO 14 (Aula 14): o contêiner dos devolvidos.

   Produção sustentável e economia circular: avaliação do ciclo de vida
   e remanufatura. A operadora que compra o PRO 6 em comodato pede, na
   renovação, a pegada de carbono por aparelho e um destino para os 150
   PRO 6 que voltam por mês, hoje vendidos como sucata. A conta da aula
   é quantidade × fator, somada por etapa e pela mesma unidade funcional:
   32,0 kg de CO2e no novo contra 6,4 kg no remanufaturado. Números do
   JOGO-UAI-FI.md, seção 14.

   É o fecho da temporada. Como o 13, não tem indicador novo: o placar já
   bate a meta, e o episódio mostra que dá para crescer o lucro (R$ 23.760
   por mês com a remanufatura) sem selo vazio e sem vender usado como novo.

   Os mapas são os da qualidade e da linha SMT do episódio 8, com as
   mesmas grades: triagem e ensaio moram na bancada da Sandra.
   ============================================================ */
(function (w) {
  "use strict";

  w.Episodio.montar({
    id: "ep14", aula: 14, alvo: "lucro",
    titulo: "Episódio 14: o contêiner dos devolvidos",
    setor: "UAI-FI · qualidade e linha SMT",
    setorCurto: "o aparelho que volta",
    resumo: "Cento e cinquenta roteadores por mês para a sucata e um cliente que pede a pegada de carbono.",
    conceito: "avaliação do ciclo de vida, logística reversa e remanufatura",
    dono: "sandra",

    coldOpen: {
      fundo: "reuniao",
      falas: [
        { quem: "chefe", humor: "empolgado",
          texto: "Reunião das nove! A última da temporada. De verdade, desta vez." },
        { quem: "chefe", humor: "neutro",
          texto: "A operadora que compra o PRO 6 mandou um e-mail. Na renovação, ela quer a pegada de carbono de cada aparelho e quer saber o que a gente faz com o que volta." },
        { quem: "bruno", texto: "Eu já cotei um selo verde. Sai em uma semana." },
        { quem: "cris", texto: "O que volta vai para a sucata. Cento e cinquenta por mês, a doze reais cada." },
        { quem: "chefe", humor: "surpreso", texto: "Doze reais. Um roteador de seiscentos." },
        { quem: "chefe", humor: "pensativo",
          texto: "Vai na qualidade e na linha. Me diz o que tem dentro daquele contêiner antes de alguém colar um selo nele." }
      ]
    },

    achados: {
      acv:       { nome: "A pegada por aparelho, na mesma régua",
                   conceito: "avaliação do ciclo de vida",
                   texto: "Unidade funcional: um PRO 6 entregue para cinco anos de rede; o uso é igual nas duas rotas. Pela conta da Aula 14, pegada = soma de quantidade × fator: novo, 26,0 + 4,0 + 2,0 = 32,0 kg de CO2e; remanufaturado, 1,5 de retorno + 3 kWh × 0,1 = 0,3 de bancada + 2,6 de peças + 2,0 de entrega = 6,4 kg. São 25,6 kg a menos por aparelho, 3.072 kg nos 120 do mês.",
                   bancada: {
                     titulo: "Quem emite menos", conceito: "Avaliação do ciclo de vida",
                     aviso: "Por PRO 6 entregue para cinco anos de rede. O uso é igual nas duas rotas e ficou fora da conta.",
                     refs: ["Aula 14"],
                     etapas: [
                       { tipo: "prever", instrucao: "Um PRO 6 novo emite 32 kg de CO2e até a entrega. Um remanufaturado emite, contra ele, cerca de:",
                         depois: "Previsão guardada. Veja a conta.",
                         opcoes: [{ t: "Um quinto", certo: true }, { t: "Metade", volta: "É menos: são 6,4 kg contra 32." }, { t: "Quase o mesmo, por causa do frete de volta", volta: "O frete de volta emite só 1,5 kg." }] },
                       { tipo: "regua", varia: { instrucao: "Quanto o retorno poderia emitir para o remanufaturado ficar na metade do novo, 16 kg?", pista: "tire os 4,9 kg do resto da remanufatura.", aceita: [11.05, 11.15], alvo: 11.1, linha: [16, "metade: 16 kg"], antes: "Ainda emite menos que a metade. Aumente.", depois: "Já passou da metade. Volte.", certo: "11,1 kg, mais de sete vezes o retorno de hoje. Há muita folga no frete." }, instrucao: "O retorno emite 1,5 kg e o resto da remanufatura, 4,9 kg. Quanto o retorno teria de emitir para ela empatar com o novo?",
                         rotulo: "Emissão do retorno", un: "kg", min: 0, max: 32, passo: 0.1, inicio: 1.5, casas: 1, aceita: [27.05, 27.15], alvo: 27.1,
                         pista: "falta chegar a 32 kg, partindo de 4,9.",
                         leitura: function (x) { return "retorno " + w.Bancada.num(x, 1) + " + resto 4,9 = " + w.Bancada.num(x + 4.9, 1) + " kg"; },
                         desenhar: function (x) {
                           return w.Bancada.grafico({ x: [0, 32], y: [0, 40], mx: [0, 8, 16, 24, 32], my: [0, 10, 20, 30, 40], ex: "emissão do retorno (kg)", ey: "remanufaturado (kg de CO2e)",
                             f: function (v) { return v + 4.9; }, v: x, linhas: [{ y: 32, t: "novo: 32 kg" }], alt: "Pegada do remanufaturado crescendo com a emissão do retorno", leitura: this.leitura(x) });
                         },
                         retorno: function (x) { return x < 27.1 ? "O remanufaturado ainda emite menos. Aumente." : "Já emite mais que o novo. Volte."; },
                         certo: function (x, r) { return "Cerca de 27 kg, dezoito vezes o retorno de hoje. " + "O frete de volta é só 1,5 kg dos 6,4 do remanufaturado. O novo soma 32."; } }
                     ],
                     registro: function (r) { return "Previ " + ["um quinto", "metade", "quase o mesmo"][r[0].previu] + "; são 6,4 kg contra 32. O retorno teria de emitir 27 kg para empatar."; }
                   } },
      selo:      { nome: "Um selo verde sem inventário",
                   conceito: "alegação ambiental sem base",
                   texto: "A cotação do Bruno: créditos de carbono e a palavra 'neutro' na caixa, em uma semana. Nenhuma linha diz quanto o PRO 6 emite, de onde veio cada fator ou onde termina a fronteira. A operadora pediu exatamente o que o selo não tem." },
      triagem:   { nome: "Cento e vinte de cento e cinquenta passam",
                   conceito: "triagem do núcleo contra a especificação",
                   texto: "A Sandra ensaiou uma amostra dos devolvidos pela especificação do aparelho novo: oitenta por cento dos núcleos aprovados, cento e vinte por mês. Os reprovados têm corrosão na placa ou caixa trincada. Os aprovados pedem antenas e fonte novas, limpeza, firmware regravado e o mesmo ensaio de RF do novo." },
      conteiner: { nome: "Cento e cinquenta PRO 6 por mês para a sucata",
                   conceito: "logística reversa",
                   texto: "Fim de contrato de comodato: cento e cinquenta PRO 6 voltam da operadora todo mês, num contêiner na porta da qualidade. Viram sucata eletrônica a doze reais cada, mil e oitocentos por mês. A maioria ainda liga." },
      margem:    { nome: "Duzentos e dez reais por aparelho que volta",
                   conceito: "economia da remanufatura",
                   texto: "O remanufaturado sai a quatrocentos e vinte reais, setenta por cento do PRO 6 novo, e custa duzentos e dez para recuperar. Cento e vinte por mês a duzentos e dez são vinte e cinco mil e duzentos; com os trinta reprovados ainda na sucata e sem os mil e oitocentos que ela pagava, sobram vinte e três mil setecentos e sessenta por mês." },
      folga:     { nome: "A câmara de RF tem folga agora",
                   conceito: "capacidade do gargalo para a rota de volta",
                   texto: "Com o OEE do teste em oitenta e dois por cento, a câmara faz cerca de duzentos e vinte e três por dia, cento e oitenta vezes oitenta e dois dividido por sessenta e seis, e a demanda pede duzentos. Os cento e vinte remanufaturados do mês são menos de seis por dia: cabem na folga, sem tirar a vez de um aparelho novo." }
    },

    falas: {
      acv:       ["No quadro da qualidade, a conta da Sandra a giz: placa, caixa, transporte, bancada, retorno.",
                  "Trinta e dois quilos no novo, seis vírgula quatro no remanufaturado. A mesma unidade, a mesma fronteira."],
      selo:      ["Na mesa, a cotação do selo verde impressa pelo Bruno: 'neutro' em letra grande.",
                  "Nenhum número de emissão. Nenhuma fonte. Só o recibo dos créditos."],
      triagem:   ["Na bancada do gerador de RF, a planilha da amostra: cento e vinte de cento e cinquenta aprovados.",
                  "O critério é o do aparelho novo. Quem passa, passa pelo mesmo ensaio."],
      conteiner: ["O contêiner na porta: cento e cinquenta PRO 6 de um mês, etiquetados 'sucata'.",
                  "Liguei três ao acaso. Os três subiram a rede."],
      margem:    ["Na bancada improvisada da linha, a folha de custo: antenas, fonte, limpeza, regravação, ensaio. Duzentos e dez.",
                  "Vende a quatrocentos e vinte. A sucata paga doze."],
      folga:     ["No quadro de carga da linha: a câmara de RF a duzentos e vinte e três por dia, a demanda a duzentos.",
                  "Seis por dia de remanufaturado cabem. Antes do episódio 6, não cabiam."]
    },

    depoimentos: [
      { id: "dep_ep14_sandra", quem: "sandra", gatilho: "triagem",
        aviso: { texto: "A Sandra pediu a câmera. Ela nunca pede a câmera. Vai lá.", humor: "surpreso" },
        falas: ["Em 2022 um lote de aparelhos consertados voltou do cliente com defeito. O relatório saiu com o meu nome.",
                "Desde então, aparelho que volta não passa pela minha bancada. Não é técnica, é cicatriz.",
                "Se alguém escrever o critério de aprovação, igual ao do novo, eu ensaio. Eu só não quero assinar no escuro."] }
    ],

    diag: {
      sintoma: ["Cento e cinquenta aparelhos por mês viram sucata e a operadora cobra a pegada de carbono",
                "A operadora é exigente demais",
                "Falta um selo verde na caixa"],
      causa: ["Ninguém mede o ciclo de vida nem tem critério para o aparelho que volta, então o devolvido vira resíduo por falta de rota",
              "Os aparelhos devolvidos são de má qualidade",
              "O preço da sucata é baixo"],
      alavanca: ["Comprar créditos de carbono e estampar 'neutro' na caixa",
                 "Triturar tudo numa recicladora certificada",
                 "Triagem pelo critério do novo, remanufatura com ensaio e pegada medida por unidade funcional"],
      corretas: { sintoma: 0, causa: 0, alavanca: 2 }
    },

    objecoes: [
      { texto: "Aparelho que volta não passa pela minha bancada. Usado é risco.",
        errado: "Risco medido contra qual critério?",
        respostas: [
          { ach: "triagem", ganho: 35,
            reacao: "Cento e vinte de cento e cinquenta passaram pela especificação do novo. Eu fiz o ensaio. Eu só nunca tinha escrito o critério." }
        ],
        depoimento: { id: "dep_ep14_sandra", ganho: 55, rotulo: "O que a Sandra disse à câmera",
          reacao: "Eu disse à câmera. É cicatriz de 2022. Com o critério escrito e o mesmo ensaio do novo, eu assino. No escuro, não." } },
      { texto: "O Bruno resolve a operadora com o selo verde em uma semana. Para que inventário?",
        errado: "E quando a operadora pedir o número por trás do selo?",
        respostas: [
          { ach: "selo", ganho: 30,
            reacao: "A cotação não tem um número de emissão. A operadora pediu a pegada por aparelho, e o selo responde outra pergunta." },
          { ach: "acv", ganho: 35,
            reacao: "Trinta e dois quilos no novo, seis vírgula quatro no remanufaturado, na mesma unidade funcional. Isso a operadora consegue conferir. O selo, não." }
        ] },
      { texto: "Remanufatura dá trabalho, e a câmara de RF é o gargalo. Não cabe.",
        errado: "Ainda é? Olha o quadro de carga depois do episódio 6.",
        respostas: [
          { ach: "folga", ganho: 30,
            reacao: "Duzentos e vinte e três por dia contra duzentos de demanda. Seis remanufaturados por dia cabem na folga. Eu estava defendendo o gargalo de um ano atrás." },
          { ach: "margem", ganho: 25,
            reacao: "Duzentos e dez de margem em cada um, vinte e três mil setecentos e sessenta por mês. A sucata pagava doze." },
          { ach: "conteiner", ganho: 20,
            reacao: "Cento e cinquenta por mês num contêiner, e a maioria liga. Eu nunca abri o contêiner; só assinava a saída." }
        ] }
    ],

    orcamento: { reais: 55000, horas: 54 },
    mudancas: [
      { id: "reman", nome: "Linha de remanufatura do PRO 6: triagem, antenas e fonte novas, firmware e o ensaio de RF do novo",
        custo: { reais: 40000, horas: 30 }, aula: 14, bom: true,
        visivel: "Cento e vinte PRO 6 por mês voltam ao mercado como remanufaturados, com a garantia do novo",
        efeitos: { lucro: +23.76 } },
      { id: "acv", nome: "Inventário de ciclo de vida do PRO 6, com unidade funcional, fronteira e fonte de cada fator",
        custo: { reais: 6000, horas: 12 }, aula: 14, bom: true,
        visivel: "A operadora recebe a pegada por aparelho, conferível linha a linha",
        efeitos: { lucro: +1 } },
      { id: "reversa", nome: "Retorno na carona da entrega: a transportadora que leva o novo traz o devolvido",
        custo: { reais: 4000, horas: 8 }, aula: 14, bom: true,
        visivel: "O devolvido chega sem viagem extra, e o contêiner não fica parado na porta",
        efeitos: { lucro: +1 } },
      { id: "selo", nome: "Comprar créditos de carbono e estampar 'neutro' na caixa",
        custo: { reais: 30000, horas: 6 }, aula: 14, bom: false,
        visivel: "A caixa sai verde em uma semana",
        efeitos: { lucro: +2 },
        invisivel: { texto: "A operadora pediu a pegada por aparelho e a fonte de cada fator. A UAI-FI tinha o recibo dos créditos e nenhum inventário. A renovação foi para a concorrência, e o selo virou piada no e-mail do comprador.",
                     efeitos: { lucro: -20 } } },
      { id: "triturar", nome: "Triturar tudo numa recicladora certificada",
        custo: { reais: 8000, horas: 6 }, aula: 14, bom: false,
        visivel: "Cem por cento dos devolvidos reciclados, com certificado",
        efeitos: { lucro: +1 },
        invisivel: { texto: "Reciclar recupera o metal e joga fora todo o trabalho de fabricar a placa. Cento e vinte aparelhos aptos por mês viraram pó, e a operadora perguntou por que nenhum voltou.",
                     efeitos: { lucro: -3 } } },
      { id: "comonovo", nome: "Remanufaturar tudo o que volta, sem triagem, e vender como novo",
        custo: { reais: 10000, horas: 20 }, aula: 14, bom: false,
        visivel: "Cento e cinquenta aparelhos por mês de volta ao mercado, a preço cheio",
        efeitos: { lucro: +25 },
        invisivel: { texto: "Sem triagem nem ensaio, trinta aparelhos com corrosão foram para o cliente como novos. Os escapes dobraram, o retrabalho no teste subiu, e o distribuidor descobriu o que era 'novo'.",
                     efeitos: { retrab: +1.5, lucro: -30 } } }
    ],

    mapas: {
      qualidade: {
        sala: "ep08_qualidade",
        linhas: [
          "##################",
          "#.QQQ.......F....#",
          "#................#",
          "#..MM......BBB...#",
          "#................#",
          "#..PPP...........#",
          "#................#",
          "#..........AA....#",
          "#..........AA....#",
          "#....p......@....#",
          "##################"
        ],
        objetos: [
          { id: "quadro_ind", x: 2, y: 1 }, { id: "flip", x: 12, y: 1 },
          { id: "bancada", x: 11, y: 3 }, { id: "prateleira", x: 3, y: 5 },
          { id: "palete", x: 11, y: 7 }
        ],
        legenda: {
          ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
          "M": { tile: "mesa_pc", solido: true },
          "Q": { tile: "carpete", solido: true, rasteiro: true },
          "F": { tile: "carpete", solido: true, rasteiro: true },
          "B": { tile: "carpete", solido: true, rasteiro: true },
          "P": { tile: "carpete", solido: true, rasteiro: true },
          "A": { tile: "carpete", solido: true, rasteiro: true },
          "p": { tile: "porta_vidro", solido: true }, "@": { tile: "porta_vidro", solido: true }
        },
        spawn: { x: 8, y: 8 },
        local: "🔬 UAI-FI · laboratório da qualidade",
        luz: { cor: "#cfe0ea", alpha: 0.10 },
        musica: "escritorio",
        pontos: [
          { x: 2, y: 1, id: "acv", rotulo: "A conta da pegada, a giz" },
          { x: 3, y: 3, id: "selo", rotulo: "A cotação do selo verde" },
          { x: 12, y: 3, id: "triagem", rotulo: "Bancada do gerador de RF" },
          { x: 11, y: 7, id: "conteiner", rotulo: "O contêiner dos devolvidos" },
          { x: 5, y: 9, id: "porta_smt", rotulo: "Corredor da linha SMT" },
          { x: 12, y: 9, id: "saida", rotulo: "Voltar à sala de reuniões" }
        ],
        npcs: [
          { x: 6, y: 4, elenco: "sandra", dir: 0 },
          { x: 14, y: 6, elenco: "bruno", dir: 1,
            falas: ["O selo sai em uma semana. É o que todo mundo faz. Tem até um QR code.",
                    "O QR code leva para uma página do fornecedor do selo. Eu não sei o que tem lá. Nunca abri."] }
        ],
        chegada: {
          mensagem: ["Cento e cinquenta roteadores por mês saem por aquela porta como sucata, e a operadora quer saber quanto cada um emite. A Sandra sabe mais do que diz.",
                     "Seis coisas para anotar, quatro aqui e duas na linha SMT."],
          humor: "pensativo"
        }
      },
      smt: {
        sala: "ep08_smt",
        linhas: [
          "##################",
          "#..SSS..FFFF.....#",
          "#..SSS..FFFF.....#",
          "#................#",
          "#.eeeeeeeeee.....#",
          "#................#",
          "#..AA.....BBB....#",
          "#..AA............#",
          "#................#",
          "#.......p........#",
          "##################"
        ],
        objetos: [
          { id: "smt", x: 3, y: 1 }, { id: "forno", x: 8, y: 1 },
          { id: "palete", x: 3, y: 6 }, { id: "bancada", x: 10, y: 6 }
        ],
        legenda: {
          ".": { tile: "piso_epoxi" }, "#": { tile: "parede", solido: true },
          "e": { tile: "esteira" },
          "S": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "F": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "A": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "B": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "p": { tile: "porta_vidro", solido: true }
        },
        spawn: { x: 8, y: 8 },
        local: "🏭 UAI-FI · linha SMT",
        luz: { cor: "#e8dcc4", alpha: 0.08 },
        musica: "fabrica",
        pontos: [
          { x: 3, y: 6, id: "margem", rotulo: "Bancada de desmontagem" },
          { x: 8, y: 2, id: "folga", rotulo: "Quadro de carga da linha" },
          { x: 8, y: 9, id: "porta_qualidade", rotulo: "Voltar à qualidade" }
        ],
        npcs: [
          { x: 6, y: 5, elenco: "teo", dir: 0,
            falas: ["Regravar o firmware do PRO 6 leva quatro minutos. Eu fiz em três aparelhos do contêiner, de curiosidade. Subiram a rede.",
                    "As antenas é que cansam. A placa aguenta mais que o contrato."] },
          { x: 13, y: 3, elenco: "claudia", dir: 1,
            falas: ["A sucata entra como receita: mil e oitocentos por mês. A remanufatura entra como custo antes de entrar como receita.",
                    "É por isso que ninguém fez. Não é que dê prejuízo; é que aparece primeiro na coluna errada."],
            depois: { achado: "margem",
              falas: ["Duzentos e dez de margem em cento e vinte por mês. Vinte e três mil setecentos e sessenta líquidos. Eu refiz a conta. Fecha."] } }
        ]
      }
    },
    inicio: "qualidade",

    donoFalas: {
      incompleto: "Você anotou {n} de {total}. Abre o contêiner e olha a linha antes de me pedir para assinar um aparelho usado.",
      diag: ["Certo. Me diz na ordem: o que o número mostra, o que produz esse número, e onde dá para mexer sem eu assinar no escuro."],
      posDiag: ["Triagem pelo critério do novo, remanufatura com ensaio, pegada medida. Isso eu consigo defender na frente da operadora.",
                "Você tem cinquenta e cinco mil reais e cinquenta e quatro horas. Monta o plano. Se tiver 'vender como novo', eu saio da sala e levo o carimbo."]
    },
    perdeu: "A Sandra não assinou. Ela tem medo de aprovar no escuro, e você não mostrou o critério nem a conta da pegada. Tenta de novo com a triagem e a mesma régua para o novo e o remanufaturado.",

    epilogo: {
      mudou: "Na quarta a Sandra escreveu o critério de aprovação do PRO 6 remanufaturado, igual ao do novo, e a primeira leva de cento e vinte passou pelo mesmo ensaio de RF. A operadora recebeu a pegada por aparelho com fonte, fronteira e unidade funcional, e o caminhão que leva o novo passou a voltar com o devolvido.",
      consequencia: "A renovação saiu com uma linha nova no contrato: o retorno dos aparelhos. O contêiner da porta virou uma estante com etiqueta de triagem, e os vinte e três mil setecentos e sessenta por mês apareceram na planilha da Cláudia na coluna certa. A Avaliação de Desempenho de quem fechou a temporada inteira está pronta, com nome e matrícula.",
      semMudanca: { texto: "O contêiner saiu como sucata mais uma vez, mil e oitocentos reais por cento e cinquenta roteadores. A operadora mandou o segundo e-mail, mais curto, com a data limite da renovação.",
                    efeitos: { lucro: -3 } }
    },

    tag: {
      fundo: "reuniao",
      falas: [
        { quem: "chefe", humor: "feliz", texto: "Fim da temporada. Quinze episódios. Eu contei." },
        { quem: "chefe", humor: "pensativo", texto: "Um roteador volta, alguém abre, testa e manda de novo para a rede. Isso é a coisa mais tecnológica que a gente fez este ano." },
        { quem: "chefe", humor: "feliz", texto: "E a caneca? Remanufaturada. Trocaram a alça. Continua a melhor do mundo." }
      ]
    }
  });
})(window);
