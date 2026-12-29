/* ============================================================
   Chrono Falha — conteudo_cap02.js
   Capítulo 2 (Aula 02): SEM VIAGEM. O caso completo do eixo do
   ventilador, agora do jeito certo: os nove passos da metodologia e
   a fractografia que separa o que se vê do que se conclui.
   Decisor: a gerente de manutenção da fábrica, que já decidiu que
   a culpa é do operador.
   ============================================================ */
(function (w) {
  "use strict";

  var MARLENE = { sprite: "af_marlene_prado", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 2 }, mobilidade: "pe", roupa: "terno", oculos: true };
  var HUGO = { sprite: "af_hugo", corpo: "A", pele: 4, cabelo: { estilo: 3, cor: 0 }, mobilidade: "pe", roupa: "macacao" };
  var SARA = { sprite: "af_sara", corpo: "B", pele: 5, cabelo: { estilo: 8, cor: 0 }, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var TICO = { sprite: "af_tico", corpo: "A", pele: 2, cabelo: { estilo: 9, cor: 4 }, mobilidade: "cadeira", roupa: "jaleco", barba: true };

  w.Capitulo.montar({
    id: "cap02", aula: 2,
    titulo: "Capítulo 2: o laudo que ninguém queria assinar",
    epoca: "LabFalhas · LEAP/UFU · hoje",
    conceitoChave: "metodologia em nove passos e fractografia",
    viagem: null,
    kit: "Lupa de mão e régua de escala",
    cartao: {
      titulo: "LABFALHAS, HOJE",
      sub: "o eixo do ventilador volta, agora com um laudo em jogo",
      texto: "A fábrica mandou o eixo de volta com um bilhete: \"falha por má operação\". " +
             "A gerente já assinou a advertência do operador. Você tem a peça, a bancada e " +
             "uma hora para montar o caso pelo método, sem pular passo.",
      botao: "Entrar no laboratório ▶"
    },
    elenco: {
      marlene: { nome: "Eng.ª Marlene Prado", tag: "gerência de manutenção", av: MARLENE },
      hugo: { nome: "Hugo", tag: "operador do ventilador", av: HUGO },
      sara: { nome: "Sara", tag: "técnica de metalografia", av: SARA },
      tico: { nome: "Tico", tag: "bolsista do LabFalhas", av: TICO }
    },
    chegada: [
      "Bancada arrumada, peça na mão, e a conclusão já escrita por outra pessoa. É o cenário mais comum da vida real, e o mais perigoso.",
      "Regra do método: colete tudo ANTES de concluir qualquer coisa. Seis registros nesta bancada. E cuidado com o passo zero, que quase todo mundo queima."
    ],

    ev: {
      cadeia: { nome: "A peça quase lavada", conceito: "Preservação da evidência (passo 1)",
        texto: "O Tico já tinha a escova de aço na mão para 'limpar a ferrugem antes de fotografar'. Meia superfície de fratura teria virado risco de escova. Preservar vem antes de examinar: a peça foi só desengraxada e fotografada com régua de escala." },
      macro: { nome: "Macro: duas regiões na mesma fratura", conceito: "Do macro para o micro (passo 4)",
        texto: "A olho nu, a superfície se divide: uma área lisa e acetinada, com linhas curvas concêntricas, que ocupa uns 70% da seção, e uma área final áspera e fibrosa. Duas histórias na mesma peça: crescimento lento e ruptura final." },
      origem: { nome: "Origem no canto do rasgo de chaveta", conceito: "Localizar a origem (passo 5)",
        texto: "As linhas curvas convergem para o mesmo lugar: o canto do rasgo de chaveta. Ao lado da origem, degraus radiais finos, as ratchet marks, sinal de várias frentes que começaram juntas e se uniram." },
      mev: { nome: "MEV: estrias na zona lisa", conceito: "Fractografia: estrias de fadiga (passo 6)",
        texto: "No microscópio eletrônico, a zona lisa mostra estrias paralelas, finas, uma por ciclo. Na zona áspera, alvéolos (dimples). A peça contou a ordem dos acontecimentos: milhares de ciclos primeiro, ruptura por sobrecarga depois." },
      dureza: { nome: "Material dentro da especificação", conceito: "Descartar hipóteses com ensaio (passo 7)",
        texto: "Composição e dureza batem com o AISI 4140 temperado e revenido do desenho. Nada de aço trocado, nada de têmpera mal feita. Uma hipótese boa é a que você tenta MATAR com ensaio, e esta morreu." },
      historico: { nome: "O que mudou em março", conceito: "Contexto operacional (passo 3)",
        texto: "Ficha de manutenção: em março trocaram o mancal do lado acoplado e não refizeram o alinhamento a laser. Vibração global subiu de 2,1 para 7,8 mm/s logo depois. A peça quebrou em agosto, cinco meses de ciclos de flexão rotativa." }
    },

    /* O laboratório era feito de blocos 2×2 do tile "mesa". Agora as ilhas de
       trabalho são as BANCADAS de 3×1 do cenario.js (tampo de inox, estação de
       solda, lupa articulada, tapete antiestático) e a parede do fundo tem as
       ESTANTES de 3×1. B/b é bancada, S/s é estante; só o canto leva `obj`, a
       solidez continua célula a célula. */
    mapaA: {
      sala: "cap02_a",
      linhas: [
        "######################",
        "#..Sss.....##....Sss.#",
        "#..........##........#",
        "#.Bbb.Bbb..##.Bbb....#",
        "#..........##........#",
        "#..........##...cc...#",
        "#...................p#",
        "#.Bbb.Bbb..##.Bbb....#",
        "#..........##....gg..#",
        "######################"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        B: { tile: "chao_lab", solido: true, obj: "bancada" },
        b: { tile: "chao_lab", solido: true },
        S: { tile: "chao_lab", solido: true, obj: "prateleira" },
        s: { tile: "chao_lab", solido: true },
        c: { tile: "console", solido: true }, g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 10, y: 6 },
      local: "🔬 LabFalhas · bancada de análise",
      luz: { cor: "#cdd9ff", alpha: 0.10 },
      pontos: [
        { x: 3, y: 3, id: "cadeia", rotulo: "A peça e a escova de aço" },
        { x: 7, y: 3, id: "macro", rotulo: "Lupa e régua de escala" },
        { x: 3, y: 7, id: "origem", rotulo: "Estereoscópio" },
        { x: 16, y: 5, id: "mev", rotulo: "Microscópio eletrônico" },
        { x: 15, y: 3, id: "dureza", rotulo: "Durômetro e espectrômetro" },
        { x: 20, y: 6, id: "porta_sala", rotulo: "Sala de reunião" }
      ],
      npcs: [
        { x: 8, y: 5, id: "tico", nome: "Tico", avatar: TICO, dir: 0 },
        { x: 15, y: 4, id: "sara", nome: "Sara", avatar: SARA, dir: 0 },
        { x: 5, y: 8, id: "hugo", nome: "Hugo", avatar: HUGO, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap02_b",
      linhas: [
        "############",
        "#..qqq.....#",
        "#..........#",
        "#..mmmm....#",
        "#..mmmm....#",
        "#.....p....#",
        "############"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 8, y: 4 },
      local: "🏢 Sala de reunião · a advertência sobre a mesa",
      luz: { cor: "#ffe4bd", alpha: 0.10 },
      pontos: [{ x: 6, y: 5, id: "porta_lab", rotulo: "Voltar à bancada" }],
      npcs: [{ x: 4, y: 2, id: "marlene", nome: "Eng.ª Marlene Prado", avatar: MARLENE, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_lab: "A" },

    achados: {
      cadeia: {
        ev: "cadeia",
        falas: ["O eixo está na bancada dentro de um saco plástico, e o Tico se aproxima com uma escova de aço, animado para 'deixar apresentável'.",
                { q: "tico", t: "Ia dar uma limpada rápida na ferrugem, fica melhor na foto, né?" },
                "Não. Escova de aço risca a superfície de fratura e apaga exatamente o que a gente veio ler. Desengraxante neutro, régua ao lado e foto antes de qualquer coisa."],
        prof: "Você acabou de salvar o caso no passo um. A evidência mais cara de uma análise é a que alguém limpou com boa intenção."
      },
      tico: {
        falas: [{ q: "tico", t: "Anotei os nove passos na parede: preservar, contextualizar, histórico, macro, origem, micro, ensaios, hipóteses, laudo. Eu sempre queria começar no seis." },
                { q: "tico", t: "É que o microscópio é bonito. Aí você me explicou que microscópio sem macro é turismo." }]
      },
      macro: {
        ev: "macro", requer: "cadeia",
        bancada: {
          titulo: "Leitura a olho nu", conceito: "Ler a fratura por fadiga a olho nu", aviso: "Peça de comparação: braço de pedal, e não o eixo do caso. Foto recortada.",
          refs: ["Aula 02", "Foto: Lokilech, CC BY-SA 3.0, Wikimedia Commons"],
          etapas: [
            { tipo: "marcar", img: "fadiga_pedal.webp", larg: [1200, 652], descr: "Superfície de fratura: uma parte escura com linhas curvas e uma parte clara e granulada", alt: "Fratura por fadiga de um braço de pedal",
              instrucao: "Sara trouxe outra peça quebrada. Marque uma área onde a trinca cresceu aos poucos.",
              pista: "procure as linhas curvas, uma dentro da outra.", fora: "Aí não há superfície de fratura para ler.",
              regioes: [
                { id: "praia_d", x: 860, y: 490, l: 300, a: 130, nome: "Marcas de praia", certo: true, retorno: "Isso. As linhas curvas marcam paradas e mudanças de carga: a trinca passou por ali aos poucos." },
                { id: "praia_e", x: 465, y: 510, l: 150, a: 110, nome: "Marcas de praia", certo: true, retorno: "Isso. As linhas curvas mostram a trinca avançando aos poucos, a partir da borda." },
                { id: "final", x: 596, y: 235, l: 640, a: 230, nome: "Ruptura final", retorno: "Área clara e granulada, sem linhas: foi o que rompeu de uma vez, no fim." }
              ] },
            { tipo: "escolher", instrucao: "Suponha dois eixos iguais, do mesmo aço e com o mesmo tipo de carga. Num, a ruptura final ocupa 70% da seção; no outro, 30%, como no caso. O que se conclui do segundo?",
              pista: "quanto metal restava em cada eixo quando ele não aguentou mais?",
              opcoes: [
                { t: "Ele tinha tensão nominal maior", retorno: "Ao contrário. Com tensão alta, a peça rompe cedo, com muita seção ainda inteira." },
                { t: "Ele tinha tensão nominal menor", certo: true, retorno: "Isso. Ele aguentou até sobrar pouca seção. A comparação pede peça, material e tipo de carga iguais." },
                { t: "Nada: a proporção é obra do acaso", retorno: "A proporção informa: mostra quanto da seção ainda bastava para segurar a carga." }
              ] }
          ],
          registro: function () { return "Linhas curvas: crescimento aos poucos. Área final pequena no eixo: sinal de tensão nominal baixa."; }
        },
        trava: ["Antes de examinar, preservar. A peça ainda não foi tratada e fotografada como deve."],
        falas: ["Com a lupa e a régua na foto, a superfície se organiza sozinha: uma região grande, lisa, com linhas curvas concêntricas, e uma região pequena, áspera, na outra ponta.",
                "Setenta por cento da seção veio da parte lisa. Isso é muito tempo de peça trabalhando trincada."],
        prof: "Macro primeiro, sempre. Ali você já sabe se foi progressivo ou instantâneo, e onde procurar no microscópio. Área final pequena também conta uma coisa: a tensão nominal era baixa."
      },
      origem: {
        ev: "origem", requer: "macro",
        trava: ["O estereoscópio ajuda depois do exame macro. Comece pela superfície inteira, com a lupa."],
        falas: ["No estereoscópio, as linhas curvas convergem todas para o mesmo ponto: o canto do rasgo de chaveta.",
                "E ao lado da origem aparecem degraus radiais finos, as ratchet marks. Não foi uma trinca só: foram várias frentes nascendo lado a lado e se juntando."],
        prof: "Ratchet marks são a assinatura de tensão alta na superfície e origens múltiplas. O canto vivo do rasgo fez o trabalho de concentrar."
      },
      mev: {
        ev: "mev", requer: "origem",
        bancada: {
          titulo: "A fratura como cronômetro", conceito: "Estrias de fadiga", quando: "depois", aviso: "Números do exemplo da Aula 02, e não medidos neste eixo.",
          refs: ["Aula 02"],
          etapas: [
            { tipo: "regua", varia: { instrucao: "Mesmo espaçamento, 0,25 µm. E se a faixa de estrias medir 8 mm?", pista: "8 mm são 8.000 µm, e cada estria é um ciclo.", aceita: [32, 32], alvo: 32, linha: [8, "8 mm"], antes: "A trinca ainda não chegou a 8 mm.", depois: "Passou de 8 mm. Volte um pouco.", certo: "8.000 ÷ 0,25 = 32.000 ciclos. Muda o trecho, e o raciocínio é o mesmo." }, instrucao: "No exemplo da aula, as estrias têm 0,25 µm de espaçamento. Quantos ciclos a trinca leva para andar 5 mm?",
              pista: "no exemplo, uma estria por ciclo. 5 mm são 5.000 µm.", rotulo: "Ciclos contados", un: "mil ciclos", min: 2, max: 40, passo: 1, inicio: 5, casas: 0, aceita: [20, 20], alvo: 20,
              leitura: function (n) { return w.Bancada.num(n) + " mil ciclos → a trinca andou " + w.Bancada.num(n * 0.25, 2) + " mm"; },
              desenhar: function (n) { return w.Bancada.grafico({ x: [0, 40], y: [0, 10], mx: [0, 10, 20, 30, 40], my: [0, 2.5, 5, 7.5, 10], cy: 1, ex: "ciclos (mil)", ey: "avanço (mm)",
                f: function (v) { return v * 0.25; }, v: n, linhas: [{ y: 5, t: "5 mm" }], alt: "Avanço da trinca por número de ciclos", leitura: this.leitura(n) }); },
              retorno: function (n) { return n < 20 ? "Com " + w.Bancada.num(n) + " mil ciclos, a trinca ainda não chegou a 5 mm." : "Passou de 5 mm. Volte um pouco."; },
              certo: function () { return "5.000 ÷ 0,25 = 20.000 ciclos. O espaçamento permite estimar os ciclos daquele trecho."; } },
            { tipo: "escolher", instrucao: "Hugo vê linhas curvas a olho nu e diz: “são as estrias”. São?",
              pista: "compare o tamanho: 0,25 µm não se vê sem microscópio.",
              opcoes: [
                { t: "São marcas de praia: cada uma reúne muitos ciclos", certo: true, retorno: "Isso. A praia aparece a olho nu e marca uma mudança de regime. A estria pede microscópio e, no exemplo da aula, vale um ciclo." },
                { t: "São estrias: uma por ciclo", retorno: "Uma estria tem fração de micrômetro. A olho nu, ela não aparece." },
                { t: "São riscos da escova de aço", retorno: "Risco de escova é reto e raso. Linhas curvas em torno da origem são da trinca." }
              ] }
          ],
          registro: function () { return "Praia se vê a olho nu. Estria, no microscópio, uma por ciclo. No exemplo da aula, 5 mm a 0,25 µm por ciclo são 20.000 ciclos."; }
        },
        falas: [{ q: "sara", t: "Coloquei a amostra no MEV. Olha a zona lisa: estrias paralelas, regulares. Cada uma é um ciclo de carga." },
                { q: "sara", t: "E na zona áspera, alvéolos. Dimples. Aquilo rompeu de uma vez, por sobrecarga, quando a seção que restava não deu mais conta." }],
        prof: "Essa é a diferença que a Aula 02 cobra: marcas de praia se veem a olho nu e valem horas ou dias; estrias só no MEV e valem UM ciclo cada. Nomes diferentes, escalas diferentes."
      },
      sara: {
        falas: [{ q: "sara", t: "Fractografia não é adivinhação, é leitura. Superfície lisa e brilhante com linhas concêntricas: progressivo. Áspera e fibrosa: final." },
                { q: "sara", t: "O que eu não faço é escrever a causa-raiz no meu laudo de microscopia. Eu digo o que a superfície mostra. O porquê é com você." }]
      },
      dureza: {
        ev: "dureza",
        falas: ["No durômetro e no espectrômetro, o material responde: AISI 4140 temperado e revenido, dureza dentro da faixa do desenho, composição sem surpresa.",
                "A hipótese 'mandaram aço errado' morre aqui. E morrer é o destino honroso de uma hipótese."],
        prof: "Anote como hipótese ELIMINADA, não como detalhe sem importância. Um laudo forte mostra o que foi descartado e com que ensaio."
      },
      hugo: {
        ev: "historico",
        falas: [{ q: "hugo", t: "Já sei o que vem: fui eu. Foi o que escreveram. Só que eu opero esse ventilador há nove anos do mesmo jeito." },
                { q: "hugo", t: "O que mudou foi março. Trocaram o mancal do lado do acoplamento e ninguém veio com o laser fazer alinhamento. A máquina começou a tremer diferente, dá para sentir pelo pé no piso." },
                { q: "hugo", t: "A vibração era 2,1. Depois de março ficou 7,8. Está tudo no meu caderno de turno, se quiserem olhar." }],
        prof: "Guarde o caderno dele. Histórico operacional é o passo três, e é onde a causa-raiz costuma estar escondida, esperando alguém perguntar em vez de acusar."
      }
    },

    decisor: { npc: "marlene", elenco: "marlene", cargo: "gerência de manutenção da fábrica" },
    gate: {
      incompleto: "Você tem {n} de {total} registros e já quer discutir a minha decisão? A advertência do Hugo está assinada. Traga o caso inteiro ou não me faça perder a manhã.",
      pedeLaudo: "Seis registros. Certo. Antes do sermão, organize na minha frente: o que se observou, qual é a física e qual é a causa de verdade. Se a tríade fechar, eu escuto.",
      posLaudo: "Progressivo, fadiga, e um alinhamento que ninguém refez... Continue. Mas eu vou brigar com cada frase."
    },
    laudo: {
      modo: ["Fratura progressiva com marcas de praia e ruptura final pequena",
             "Fratura instantânea por impacto durante a operação",
             "Desgaste do assento do mancal com perda de material"],
      mecanismo: ["Sobrecarga única acima do limite de resistência",
                  "Fadiga por flexão rotativa iniciada no canto do rasgo de chaveta",
                  "Corrosão sob tensão no ambiente da casa de máquinas"],
      causa: ["Erro de operação: partidas e paradas fora do procedimento",
              "Material fora de especificação entregue pelo fornecedor",
              "Desalinhamento após a troca do mancal, somado ao canto vivo do rasgo, sem verificação depois da manutenção"],
      corretas: { modo: 0, mecanismo: 1, causa: 2 },
      retornos: {
        modo: { 1: "Impacto não deixa linhas curvas concêntricas. A maior parte da seção é lisa: cresceu aos poucos.", 2: "Desgaste come a superfície, mas não parte o eixo. O caderno descreve uma fratura." },
        mecanismo: { 0: "Sobrecarga única não gera estrias no MEV. A zona lisa tem uma por ciclo.", 2: "Nenhuma evidência fala de ambiente corrosivo. O MEV mostrou estrias." },
        causa: { 0: "Nada no caderno aponta partidas erradas. Veja o que mudou em março.", 1: "O ensaio derrubou esta: composição e dureza batem com o desenho." }
      }
    },

    objecoes: [
      { texto: "O Hugo é o único que opera essa máquina. Se ela quebrou, foi ele. É a explicação mais simples e a que eu já assinei.",
        errado: "Simples não é o mesmo que certo. Que evidência mostra que a peça já estava trincada muito antes de qualquer turno do Hugo?",
        respostas: [
          { ev: "macro", ganho: 20, reacao: "Setenta por cento da seção crescendo devagar... isso não acontece num turno ruim. Isso levou meses." },
          { ev: "mev", ganho: 15, reacao: "Uma estria por ciclo. Milhares delas. Certo, o eixo estava morrendo bem antes de agosto." }
        ] },
      { texto: "Então é peça ruim. Vou trocar de fornecedor e resolver isso com uma carta.",
        errado: "Trocar fornecedor sem prova é caro e inútil. Qual ensaio já respondeu essa pergunta?",
        respostas: [{ ev: "dureza", ganho: 20,
          reacao: "Dureza e composição dentro do desenho... Você foi atrás disso antes de me acusar de comprar mal. Eu respeito isso." }] },
      { texto: "Fadiga acontece. É a vida útil da peça acabando. Coloco outro eixo igual e seguimos.",
        errado: "Se ela repetir a causa, ela compra a mesma falha de novo. Que evidências mostram O QUE precisa mudar no eixo e na rotina?",
        respostas: [
          { ev: "origem", ganho: 20, reacao: "Tudo saindo do canto do rasgo de chaveta. Arredondar o canto e melhorar o acabamento, então. Isso é barato." },
          { ev: "historico", ganho: 25, reacao: "Sete vírgula oito de vibração desde março... e ninguém refez o alinhamento. Isso não é o Hugo. Isso é a minha rotina de manutenção." },
          { ev: "cadeia", ganho: 15, reacao: "E se o seu bolsista tivesse escovado a peça, eu teria mandado o Hugo embora sem nunca saber disso. Está bem. Estou ouvindo." }
        ] }
    ],

    vitoria: {
      alternativa: "Marlene rasga a advertência do Hugo. Entra no procedimento: alinhamento a laser obrigatório depois de qualquer troca de mancal, com registro; eixos novos com raio no fundo do rasgo de chaveta e acabamento controlado; e a rota de vibração passa a ter limite de alarme em 4,5 mm/s. O caderno de turno do operador vira fonte oficial de dado.",
      real: "O caso do eixo é o exemplo canônico do que a Aula 02 chama de inversão de método: concluir primeiro e procurar evidência depois. A sequência correta, preservar, contextualizar, levantar histórico, examinar macro, localizar a origem, ir ao micro, ensaiar, testar hipóteses e só então escrever o laudo, segue o método do ASM Handbook, vol. 11. A ASTM E1188 orienta a coleta e a preservação das evidências. Culpar o operador é o desfecho estatisticamente mais comum das análises mal conduzidas, e o que mais garante a repetição da falha.",
      refs: ["ASM Handbook, vol. 11 — Failure Analysis and Prevention",
             "ASTM E1188, coleta e preservação de evidências",
             "Referências da Aula 02 do pack"]
    },
    derrota: {
      real: "A advertência fica de pé, o eixo é trocado por outro igual e o alinhamento continua sem verificação. Sete meses depois a peça nova falha do mesmo jeito, no mesmo canto de rasgo de chaveta, e desta vez leva o mancal e duas semanas de produção junto. O laudo estava certo; faltou fazê-lo caber na cabeça de quem assina.",
      refs: ["ASM Handbook, vol. 11", "Referências da Aula 02 do pack"],
      dica: "Marlene não é injusta, é responsável por um número. Cada objeção dela tem UMA evidência que responde: contra 'foi o operador', o tempo da fratura; contra 'peça ruim', o ensaio que descartou; contra 'troca e segue', a origem e o histórico."
    }
  });
})(window);
