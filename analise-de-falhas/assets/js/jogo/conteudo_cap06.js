/* ============================================================
   Chrono Falha — conteudo_cap06.js
   Capítulo 6 (Aula 06): hangar de manutenção no Havaí, 26 de abril
   de 1988. Missão: convencer a direção de manutenção a fazer a
   inspeção completa da junta sobreposta antes do voo 243.
   NPCs fictícios representativos; epílogo factual (refs Aula 06).
   ============================================================ */
(function (w) {
  "use strict";

  var CARLA = { sprite: "af_carla_nakamura", corpo: "B", pele: 3, cabelo: { estilo: 6, cor: 0 }, mobilidade: "pe", roupa: "terno", oculos: true };
  var KEONI = { sprite: "af_keoni", corpo: "A", pele: 4, cabelo: { estilo: 2, cor: 0 }, mobilidade: "pe", roupa: "macacao" };
  var MIRA = { sprite: "af_mira", corpo: "B", pele: 5, cabelo: { estilo: 8, cor: 0 }, mobilidade: "cadeira", roupa: "jaleco", oculos: true };
  var HAL = { sprite: "af_hal", corpo: "A", pele: 1, cabelo: { estilo: 1, cor: 5 }, mobilidade: "pe", roupa: "uniforme", barba: true };

  w.Capitulo.montar({
    id: "cap06", aula: 6,
    titulo: "Capítulo 6: as trincas que ninguém via sozinhas",
    epoca: "Hangar de manutenção · Havaí · abril de 1988",
    conceitoChave: "iniciação, propagação e fadiga múltipla (MSD)",
    viagem: { ano: 1988, lugar: "HONOLULU, HAVAÍ", detalhe: "26 de abril · o jato mais rodado da frota, no chão da noite" },
    kit: "Sonda de corrente parasita",
    cartao: {
      titulo: "HANGAR DE MANUTENÇÃO",
      sub: "Havaí · 26 de abril de 1988 · pernoite entre ilhas",
      texto: "Este 737 faz até nove voos por dia entre ilhas, cada um com vinte minutos de ar. " +
             "Ele tem quase 90 mil ciclos de pressurização, mais que quase qualquer avião do mundo. " +
             "Depois de amanhã ele decola de Hilo com 95 pessoas. A inspeção desta noite é visual, " +
             "com lanterna, e vai durar uma hora.",
      botao: "Entrar em 1988 ▶"
    },
    elenco: {
      carla: { nome: "Carla Nakamura", tag: "direção de manutenção", av: CARLA },
      keoni: { nome: "Keoni", tag: "mecânico de estruturas", av: KEONI },
      mira: { nome: "Mira", tag: "engenharia de tolerância ao dano", av: MIRA },
      hal: { nome: "Hal", tag: "inspetor do turno da noite", av: HAL }
    },
    chegada: [
      "Hangar quente, cheiro de sal. Este avião passa a vida subindo e descendo: cada perna é uma pressurização inteira, e o mar come tudo que ele toca.",
      "Seis evidências. O ponto da Aula 06 é este: a trinca perigosa aqui não é uma grande. São muitas pequenas, cada uma inofensiva, na mesma fileira de rebites."
    ],

    ev: {
      colagem: { nome: "A colagem que soltou", conceito: "Falha da colagem transfere carga aos rebites",
        texto: "A junta sobreposta desta série foi feita com colagem a frio: o adesivo deveria dividir a carga ao longo de toda a sobreposição. Numa amostra removida, o adesivo está degradado e há corrosão entre as chapas, empurrando uma contra a outra. Sem cola trabalhando, toda a carga passa a atravessar a fileira superior de rebites, exatamente onde estão os furos." },
      msd: { nome: "Muitas trincas curtas, uma fileira só", conceito: "Fadiga múltipla (MSD)",
        texto: "Com corrente parasita na fileira crítica aparecem doze indicações em menos de um metro, todas curtas, entre dois e cinco milímetros, todas partindo de furos de rebite vizinhos. Nenhuma delas, sozinha, seria motivo de alarme. Estão em fila, como um picote." },
      ligacao: { nome: "O picote que vira rasgo", conceito: "Coalescência: a soma não é linear",
        texto: "Cálculo de Mira: enquanto separadas, cada trinca curta tem margem larga. Quando as pontas se aproximam, os campos de tensão se somam e elas se unem quase instantaneamente. Doze trincas de quatro milímetros não são doze problemas pequenos: são um rasgo de meio metro esperando o instante de virar um só." },
      ciclos: { nome: "89 mil ciclos em voos de vinte minutos", conceito: "Envelhecimento por ciclo, não por ano",
        texto: "Ficha da aeronave: cerca de 35 mil horas e quase 90 mil ciclos. A razão é absurda, menos de meia hora por ciclo. Em rota entre ilhas, o casco pressuriza e despressuriza o dia inteiro. Pela idade em anos ele é de meia-idade; pelo que a fadiga conta, é o avião mais velho do mundo." },
      passageira: { nome: "A passageira que viu e não contou", conceito: "Evidência fora do procedimento",
        texto: "Hal ouviu no refeitório: uma passageira comentou com o marido que viu uma trinca na fuselagem enquanto subia a escada, e achou que 'devia ser normal, senão não estariam voando'. Ninguém registrou nada. A observação mais barata do sistema morreu na escada de embarque." },
      pod: { nome: "O que a lanterna consegue achar", conceito: "Probabilidade de detecção (POD)",
        texto: "A inspeção prevista é visual, à noite, com lanterna, num casco pintado. Para trinca de quatro milímetros saindo de baixo da cabeça do rebite, a chance de encontrar é próxima de zero, e nem é culpa do inspetor. Corrente parasita acha; olho humano em chapa pintada, não. O procedimento estava sendo cumprido, e ainda assim era cego." }
    },

    mapaA: {
      sala: "cap06_a",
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
        ".": { tile: "chao_lab" }, h: { tile: "aco_chapa", solido: true },
        F: { tile: "casco", solido: true }, c: { tile: "console", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        Q: { tile: "quadro", solido: true }, g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "🛩️ Hangar · Havaí · 26/04/1988",
      luz: { cor: "#cdd9ff", alpha: 0.12 },
      pontos: [
        { x: 3, y: 1, id: "ciclos", rotulo: "Ficha da aeronave" },
        { x: 11, y: 1, id: "pod", rotulo: "Ordem de inspeção da noite" },
        { x: 8, y: 3, id: "colagem", rotulo: "Junta sobreposta aberta" },
        { x: 16, y: 3, id: "msd", rotulo: "Corrente parasita na fileira" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Sala da direção" }
      ],
      npcs: [
        { x: 5, y: 5, id: "keoni", nome: "Keoni", avatar: KEONI, dir: 0 },
        { x: 11, y: 5, id: "hal", nome: "Hal", avatar: HAL, dir: 0 },
        { x: 17, y: 5, id: "mira", nome: "Mira", avatar: MIRA, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap06_b",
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
      local: "🏢 Sala da direção de manutenção",
      luz: { cor: "#ffe4bd", alpha: 0.10 },
      pontos: [{ x: 7, y: 5, id: "porta_hangar", rotulo: "Voltar ao hangar" }],
      npcs: [{ x: 3, y: 2, id: "carla", nome: "Carla Nakamura", avatar: CARLA, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_hangar: "A" },

    achados: {
      ciclos: {
        ev: "ciclos",
        bancada: {
          titulo: "Horas ou ciclos?", conceito: "Fadiga conta ciclos, não horas", quando: "depois", aviso: "Valores arredondados da ficha do capítulo.", refs: ["Aulas 05 e 06"],
          etapas: [
            { tipo: "escolher", instrucao: "A ficha traz 35 mil horas e quase 90 mil ciclos. Quanto dura, em média, cada voo?",
              pista: "35.000 ÷ 90.000 dá a fração de uma hora.",
              opcoes: [
                { t: "Cerca de 2,5 horas", retorno: "A divisão está invertida: 90 ÷ 35 dá voos por hora, e não horas por voo." },
                { t: "Cerca de 23 minutos", certo: true, retorno: "Isso: 0,39 hora. O casco enche e esvazia mais de duas vezes por hora de voo." },
                { t: "Cerca de 39 minutos", retorno: "0,39 é fração de hora, e não minutos. Multiplique por 60." }
              ] },
            { tipo: "escolher", desenho: function () { return w.Bancada.barras({ alt: "Ciclos em 35 mil horas de voo", max: 100, un: " mil", itens: [{ t: "voos de 23 min", v: 90 }, { t: "voos de 5 h", v: 7 }] }); },
              instrucao: "Outro avião igual, com a mesma pressão e as mesmas 35 mil horas, faz voos de 5 horas. Qual casco está mais gasto pela fadiga?",
              pista: "a fadiga conta quantas vezes a cabine encheu.",
              opcoes: [
                { t: "O das ilhas: quase 13 vezes mais ciclos", certo: true, retorno: "Isso. São 90 mil contra 7 mil pressurizações, com as mesmas horas na ficha." },
                { t: "Os dois iguais: as horas são as mesmas", retorno: "É o erro da manutenção por horas. O casco não sente hora, sente pressurização." },
                { t: "O de voos longos: fica mais tempo cheio", retorno: "Ficar cheio é carga parada. O que faz a trinca andar é encher e esvaziar." }
              ] }
          ],
          registro: function () { return "35 mil horas em 90 mil ciclos: voos de 23 minutos. Para a fadiga, contam os ciclos."; }
        },
        falas: ["A ficha da aeronave está no quadro: cerca de 35 mil horas de voo e quase 90 mil ciclos de pressurização.",
                "Menos de meia hora por ciclo. Este casco inflou e esvaziou noventa mil vezes decolando e pousando entre ilhas."],
        prof: "Repare que é a mesma armadilha do Comet, trinta e quatro anos depois: a frota conta hora, a fadiga conta ciclo. Aqui a razão é tão extrema que o avião envelheceu quatro vezes mais rápido do que a ficha em horas sugere."
      },
      colagem: {
        ev: "colagem",
        falas: ["Numa amostra de junta sobreposta removida na última revisão, a colagem entre as duas chapas está degradada, e há corrosão empurrando as chapas para longe uma da outra.",
                "Com a cola trabalhando, a carga se espalha por toda a sobreposição. Sem ela, tudo passa pela fileira de rebites de cima. Bem em cima dos furos."],
        prof: "Guarde a sequência: a colagem falha primeiro, silenciosamente, e SÓ ENTÃO a fadiga tem onde começar. A falha visível quase nunca é a primeira da fila."
      },
      msd: {
        ev: "msd", requer: "colagem",
        trava: ["Antes de sair medindo, entenda por que a carga foi parar nessa fileira. Abra a junta sobreposta."],
        falas: ["Passando a sonda de corrente parasita ao longo da fileira crítica, o aparelho apita. E apita de novo. E de novo.",
                "Doze indicações em menos de um metro, todas curtas, de dois a cinco milímetros, cada uma saindo de um furo de rebite diferente. Uma fila delas."],
        prof: "Isto tem nome na Aula 06: fadiga múltipla, MSD. Não é uma trinca grande que ninguém viu. São muitas pequenas, cada uma dentro do aceitável, na mesma linha."
      },
      mira: {
        ev: "ligacao", requer: "msd",
        bancada: {
          titulo: "Doze trincas em fila", conceito: "Várias trincas que se unem", aviso: "Esquema sem escala. Medidas do capítulo.", refs: ["Aula 06"],
          etapas: [
            { tipo: "prever", desenho: function () { return w.Bancada.fileira(false); }, instrucao: "Doze trincas de 4 mm, em furos vizinhos, numa fileira de uns 50 cm. Se todas se unirem, que rasgo elas formam?",
              opcoes: [ { t: "48 mm: doze vezes 4", volta: "Falta contar o metal entre os furos, que também se abre." }, { t: "Cerca de meio metro", certo: true }, { t: "4 mm: vale a maior", volta: "Unidas, elas somam. E, mesmo antes, uma já influencia a vizinha." } ], depois: "Guarde o palpite. Veja o que há entre uma trinca e outra." },
            { tipo: "escolher", desenho: function () { return w.Bancada.fileira(true); }, instrucao: "Quando as pontas se encontram, por que o rasgo passa tanto da soma das trincas?",
              pista: "olhe o que existe entre uma trinca e a vizinha.",
              opcoes: [
                { t: "Porque as trincas aceleram com o tempo", retorno: "Aceleram, mas isso não explica o tamanho. Some também o que havia entre elas." },
                { t: "Porque a chapa sofre corrosão depois de abrir", retorno: "O rasgo se forma num instante. Não há tempo para corrosão." },
                { t: "Porque entram na conta os furos e o metal entre eles", certo: true, retorno: "Isso. Unida, a fileira inteira vira uma trinca só, do primeiro ao último furo." }
              ] },
            { tipo: "escolher", instrucao: "O limite do manual vale para uma trinca isolada. Como tratar esta fileira?",
              pista: "o que o vizinho faz com a tensão na ponta da trinca?",
              opcoes: [
                { t: "Avaliar a fileira inteira, e não trinca a trinca", certo: true, retorno: "Isso. Trincas próximas somam seus campos de tensão e podem se unir." },
                { t: "Comparar cada trinca com o limite", retorno: "Todas passariam, e o teto ainda poderia abrir." },
                { t: "Reparar só a maior", retorno: "A carga dela passa para as vizinhas, que também estão trincadas." }
              ] }
          ],
          registro: function () { return "Doze trincas de 4 mm em fila podem virar um rasgo de meio metro. O defeito é a fileira, e não cada trinca."; }
        },
        trava: [{ q: "mira", t: "Traga primeiro o mapeamento da fileira. Sem saber quantas e onde, eu não tenho o que calcular." }],
        falas: [{ q: "mira", t: "Doze? Deixa eu ver o espaçamento. Enquanto as pontas estão longe, cada trinca dessas tem margem de sobra, e o critério de tolerância ao dano aprova." },
                { q: "mira", t: "Só que o critério foi escrito pensando em UMA trinca. Quando as pontas se aproximam, os campos de tensão se somam e elas se unem quase de uma vez." },
                { q: "mira", t: "Doze trincas de quatro milímetros não são doze problemas pequenos. São um rasgo de meio metro esperando a hora." }],
        prof: "Coalescência. É o conceito que fecha o capítulo: a soma não é linear. Um sistema pode estar dentro de cada limite individual e fora do limite do conjunto."
      },
      keoni: {
        falas: [{ q: "keoni", t: "Eu já vi essa junta soltando em outros cascos da série. A gente rebita de novo e segue." },
                { q: "keoni", t: "O sal aqui é brutal. Avião de continente não vive o que os nossos vivem, e a manutenção é a mesma do manual de continente." }]
      },
      pod: {
        ev: "pod",
        falas: ["A ordem de serviço da noite: inspeção visual da fuselagem superior, à noite, com lanterna, uma hora.",
                "O casco é pintado. As trincas medem quatro milímetros e saem de baixo da cabeça do rebite. Não existe olho humano que ache isso assim.",
                "O procedimento vai ser cumprido à risca, com assinatura e carimbo, e vai deixar tudo passar."],
        prof: "Não acuse o inspetor: acuse o método. Probabilidade de detecção é propriedade do ENSAIO, não do esforço de quem inspeciona. Cumprir procedimento cego é o jeito mais educado de não inspecionar."
      },
      hal: {
        ev: "passageira",
        falas: [{ q: "hal", t: "Vou te contar uma coisa que me incomodou. Ouvi no refeitório que uma passageira viu uma trinca na fuselagem subindo a escada, semana passada." },
                { q: "hal", t: "Comentou com o marido que devia ser normal, porque senão não estariam voando. Ninguém abriu registro. Nem ela, nem quem ouviu." }],
        prof: "Anote isso como evidência de sistema, não de estrutura. A observação mais barata que existe morreu porque a pessoa presumiu que alguém já sabia. Depois, todo relatório vai dizer que 'não havia indício prévio'."
      }
    },

    decisor: { npc: "carla", elenco: "carla", cargo: "direção de manutenção da companhia" },
    gate: {
      incompleto: "Eu tenho dezenove aeronaves e a malha mais apertada do país. Com {n} de {total} anotações eu não tiro nenhuma delas de linha. Traga o quadro completo.",
      pedeLaudo: "Certo, você fez o dever de casa. Monte para mim: o que acontece, qual é a física e qual é a causa de fundo. Se fechar, eu escuto o pedido.",
      posLaudo: "Fadiga múltipla numa junta que perdeu a colagem... e a inspeção que eu pago não enxerga isso. Continue, mas cada minuto seu custa um voo cancelado."
    },
    laudo: {
      modo: ["Abertura súbita de um trecho grande do teto da fuselagem em voo",
             "Perda lenta de pressurização por vazamento nas janelas",
             "Deformação permanente da fuselagem no pouso"],
      mecanismo: ["Fadiga múltipla na fileira de rebites, com as trincas curtas se unindo",
                  "Corrosão generalizada que consome a espessura da chapa",
                  "Sobrecarga aerodinâmica em turbulência severa"],
      causa: ["Erro de pilotagem na despressurização",
              "Colagem degradada que jogou a carga nos rebites, 89 mil ciclos acumulados e uma inspeção incapaz de achar trinca curta",
              "Lote de rebites fora de especificação"],
      corretas: { modo: 0, mecanismo: 0, causa: 1 },
      retornos: {
        modo: { 1: "O caderno fala de uma fileira de trincas no teto, e não de vazamento em janela.", 2: "Nada no caderno trata de pouso. A carga que importa é a da cabine." },
        mecanismo: { 1: "A corrosão ajudou a soltar a cola, mas o que abre a chapa são as trincas em fila.", 2: "Não há turbulência no caderno. A pressurização normal bastava." },
        causa: { 0: "O caderno não tem erro de pilotagem. Veja a cola, os ciclos e a inspeção.", 2: "Os rebites estão bons. O defeito nasce nos furos, que receberam a carga da cola." }
      }
    },

    objecoes: [
      { texto: "Esse avião é revisado dentro do programa aprovado, com tudo assinado. Se houvesse trinca, a inspeção teria achado.",
        errado: "O problema não é a assinatura, é o que o método consegue enxergar. Que evidências mostram o tamanho da trinca e o alcance do ensaio?",
        respostas: [
          { ev: "pod", ganho: 25, reacao: "Lanterna, à noite, casco pintado, trinca de quatro milímetros embaixo do rebite... Colocado assim, eu não estou inspecionando nada." },
          { ev: "msd", ganho: 20, reacao: "Doze indicações num metro. Doze. E o meu relatório de ontem diz 'nada a registrar'." }
        ] },
      { texto: "Mesmo que existam trincas pequenas, elas estão dentro do critério de tolerância ao dano. O manual permite voar assim.",
        errado: "O critério foi escrito para uma trinca só. Que evidência mostra o que acontece quando são muitas na mesma fileira?",
        respostas: [{ ev: "ligacao", ganho: 30,
          reacao: "...os campos de tensão se somam e elas se unem de uma vez. Meu Deus. O manual está certo e ainda assim está errado para este caso." }] },
      { texto: "É a aeronave mais nova em anos da minha frota. Você está falando de fadiga como se fosse um avião de museu.",
        errado: "Ela é nova em anos e velhíssima no que importa. Que evidências corrigem a contagem e mostram por que a carga foi parar nos rebites?",
        respostas: [
          { ev: "ciclos", ganho: 20, reacao: "Noventa mil ciclos... Eu sempre olhei a coluna de horas. Nunca ninguém me disse que a coluna certa era a outra." },
          { ev: "colagem", ganho: 15, reacao: "E a colagem que solta com o sal daqui. Então a estrutura mudou de comportamento sem ninguém autorizar." },
          { ev: "passageira", ganho: 15, reacao: "Uma passageira VIU. E presumiu que a gente sabia. Isso é o que mais me dói nessa conversa toda." }
        ] }
    ],

    vitoria: {
      alternativa: "Carla tira a aeronave de linha e manda fazer corrente parasita em toda a fileira crítica das juntas sobrepostas, com as doze indicações mapeadas e reparadas. Estende a inspeção às irmãs de série da frota e troca o critério: junta sobreposta de aeronave envelhecida passa a ser inspecionada por ciclo e por ensaio não destrutivo, nunca por olho. O voo 243 de 28 de abril sai com outro casco e pousa em Kahului sem história.",
      real: "Na nossa linha do tempo, o Boeing 737-200 N73711 decolou de Hilo em 28 de abril de 1988 com 95 pessoas a bordo, 89 passageiros e 6 tripulantes, e 89.680 ciclos acumulados. A cerca de 7.300 metros, um trecho de aproximadamente 5,5 metros do teto da fuselagem se desprendeu em voo. A comissária Clarabelle Lansing foi sugada e morreu; 65 pessoas ficaram feridas e a tripulação pousou o avião em Kahului. O NTSB apontou desunião da colagem a frio, corrosão e fadiga múltipla (MSD) na junta sobreposta S-10L, com um programa de inspeção incapaz de detectar as trincas curtas. O caso criou o Aging Aircraft Program e mudou para sempre a inspeção de aeronaves envelhecidas.",
      refs: ["NTSB/AAR-89/03 — Aloha Airlines Flight 243",
             "SWIFT, T. (1987) — damage tolerance in pressurized fuselages",
             "Referências da Aula 06 do pack"]
    },
    derrota: {
      real: "Carla mantém a programação. Em 28 de abril de 1988, a caminho de Honolulu, um trecho de cerca de 5,5 metros do teto da fuselagem se abre em pleno voo: a comissária Clarabelle Lansing é sugada e morre, 65 pessoas se ferem. O NTSB encontraria exatamente o que estava na mesa naquela noite: colagem desunida, corrosão e uma fila de trincas curtas de fadiga que a inspeção visual jamais poderia ver.",
      refs: ["NTSB/AAR-89/03", "Referências da Aula 06 do pack"],
      dica: "Carla responde por pontualidade e por custo. Contra 'a inspeção teria achado', mostre a POD e o mapeamento; contra 'está dentro do critério', a coalescência; contra 'o avião é novo', a contagem em ciclos."
    }
  });
})(window);
