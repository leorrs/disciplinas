/* ============================================================
   Chrono Bancada — conteudo_cap05.js
   Capítulo 5 (Aula 05): fábrica de mancais, Berlim, 1902.
   A bancada de mancal com polia escalonada, e a decisão de
   varrer TODA a faixa de velocidade em vez de entregar um ponto.
   Missão: convencer o gerente da fábrica a trocar o número único
   do catálogo por uma curva medida ponto a ponto, com carga,
   óleo e temperatura declarados.

   NPCs de época fictícios representativos. A figura histórica
   NÃO aparece como personagem: só no epílogo, factualmente. Os
   fatos do epílogo são os documentados: a Centralstelle für
   wissenschaftlich-technische Untersuchungen, em Neubabelsberg;
   os resultados apresentados em 5 de dezembro de 1901 e
   publicados a partir de 6 de setembro de 1902 na Zeitschrift
   des Vereines deutscher Ingenieure, vol. 46; o munhão de 70 mm
   com casquilho de 230 mm de largura; o atrito que cai, passa
   por um mínimo e volta a subir; e a curva única, que quem
   desenhou foi Gümbel, em 1916 (refs da Aula 05).
   ============================================================ */
(function (w) {
  "use strict";

  var MOHRING = { sprite: "pb_mohring", corpo: "A", pele: 1, cabelo: { estilo: 2, cor: 5 }, mobilidade: "pe", roupa: "terno", barba: true };
  var LENE = { sprite: "pb_lene", corpo: "B", pele: 2, cabelo: { estilo: 6, cor: 1 }, mobilidade: "pe", roupa: "macacao", brinco: true };
  var OTTO = { sprite: "pb_otto", corpo: "A", pele: 3, cabelo: { estilo: 2, cor: 0 }, mobilidade: "pe", roupa: "uniforme" };
  var HEDWIG = { sprite: "pb_hedwig", corpo: "B", pele: 0, cabelo: { estilo: 5, cor: 4 }, mobilidade: "cadeira", roupa: "jaleco", oculos: true };

  w.Capitulo.montar({
    id: "cap05", aula: 5,
    titulo: "Capítulo 5: um ponto não é uma curva",
    epoca: "Fábrica de mancais · Berlim · 1902",
    conceitoChave: "regimes de lubrificação e a varredura de velocidade",
    viagem: { ano: 1902, lugar: "BERLIM",
              detalhe: "1902 · a sala de ensaios da fábrica de mancais" },
    kit: "Viscosímetro de bolso",
    cartao: {
      titulo: "BERLIM",
      sub: "1902 · sala de ensaios de uma fábrica de mancais",
      texto: "O catálogo da casa promete um coeficiente de atrito por mancal, medido na " +
             "velocidade de regime. Na sala dos fundos há uma bancada capaz de mudar a " +
             "velocidade sem parar o ensaio, e um caderno com leituras que o catálogo nunca " +
             "mostrou. O gerente fecha a edição do catálogo depois de amanhã.",
      botao: "Entrar em 1902 ▶"
    },
    elenco: {
      mohring: { nome: "Direktor Kaspar Möhring", tag: "gerência da fábrica de mancais", av: MOHRING },
      lene: { nome: "Lene Sartorius", tag: "operadora da bancada de ensaio", av: LENE },
      otto: { nome: "Otto Berchtold", tag: "contramestre da montagem", av: OTTO },
      hedwig: { nome: "Dr.ª Hedwig Stellmann", tag: "laboratório de óleos", av: HEDWIG }
    },
    chegada: [
      "Correias no teto, cheiro de óleo quente e o assobio constante de um eixo girando. No meio da sala, um mancal de ensaio com uma polia escalonada ao lado, que é o detalhe que interessa: com ela a velocidade muda sem parar o ensaio.",
      "Seis evidências nesta época. Uma está com a química dos óleos, e outra no escritório do gerente, do outro lado da porta."
    ],

    ev: {
      bancada: { nome: "A bancada com polia escalonada", conceito: "A bancada tem de percorrer a faixa, não visitá-la",
        texto: "O mancal de ensaio: munhão de setenta milímetros de diâmetro num casquilho de duzentos e trinta milímetros de largura, muito mais largo do que grosso, para que a pressão fique bem distribuída e o que se meça seja o filme e não a borda. A carga vem de alavanca e pesos; a velocidade, de uma polia escalonada com correia. Trocar de degrau leva segundos, e o ensaio não precisa parar entre um ponto e o seguinte." },
      partida: { nome: "O que acontece nos primeiros segundos", conceito: "O extremo que o regime esconde",
        texto: "Na partida, o braço de medida pula: o atrito é alto, muito mais alto que o do catálogo. Conforme o eixo ganha velocidade ele DESCE, e desce rápido. Quem só mede em regime chega depois do fenômeno inteiro ter acontecido, e nem sabe que perdeu alguma coisa." },
      minimo: { nome: "O caderno: desce, atinge o fundo, sobe", conceito: "Regimes: o mínimo é uma fronteira",
        texto: "Varrendo a velocidade degrau a degrau e anotando cada ponto, o desenho aparece: o atrito cai, atinge um mínimo e depois volta a SUBIR. Antes do mínimo os metais ainda se tocam; depois dele quem manda é o óleo, e mais velocidade significa mais óleo para cisalhar. O mínimo é a fronteira entre dois mundos, e nenhum ponto isolado consegue mostrar que ela existe." },
      temperatura: { nome: "O termômetro no casquilho", conceito: "Variável que passeia junto com a que se varre",
        texto: "O mancal esquenta enquanto o ensaio corre, e óleo quente é óleo fino. Se a temperatura não for lida em CADA ponto, a varredura mistura duas coisas: o efeito da velocidade e o efeito da viscosidade que caiu com o calor. Dois pontos da mesma curva, tomados com meia hora de diferença, podem não ser comparáveis." },
      oleo: { nome: "Cada óleo desloca o mínimo", conceito: "Não é uma curva, é uma família",
        texto: "O mesmo mancal, a mesma carga, óleos diferentes: o mínimo muda de lugar. Óleo mais viscoso empurra o mínimo para velocidade mais baixa. Quer dizer que a velocidade sozinha não governa nada; quem governa é a combinação de viscosidade, velocidade e carga. Uma curva por óleo, uma família de curvas por mancal." },
      catalogo: { nome: "O catálogo, no escritório", conceito: "Número sem condição não é dado",
        texto: "Sobre a mesa do gerente, a prova do catálogo novo: uma tabela com um coeficiente de atrito por modelo de mancal. Um número, redondo, sem velocidade, sem carga, sem óleo e sem temperatura ao lado. Medido na velocidade de regime da fábrica, que é a de UMA aplicação, e impresso como se fosse propriedade do mancal." }
    },

    mapaA: {
      sala: "cap05_a",
      linhas: [
        "########################",
        "#..qq...........GG.....#",
        "#......................#",
        "#....MM................#",
        "#....MM................#",
        "#......................#",
        "#..mm..........mm......#",
        "#......................#",
        "#.........gg...........#",
        "#......................p",
        "#..ff..................#",
        "########################"
      ],
      legenda: {
        ".": { tile: "terra" }, "#": { tile: "parede_tijolo", solido: true },
        M: { tile: "maquina", solido: true },
        m: { tile: "mesa", solido: true },
        q: { tile: "quadro", solido: true },
        G: { tile: "grua", solido: true },
        g: { tile: "caixote", solido: true },
        f: { tile: "ferrugem", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 9 },
      local: "⚙️ Sala de ensaios · fábrica de mancais · Berlim · 1902",
      luz: { cor: "#ffd9ae", alpha: 0.15 },
      pontos: [
        { x: 5, y: 3, id: "bancada", rotulo: "Mancal de ensaio e polia" },
        { x: 6, y: 4, id: "partida", rotulo: "Braço de medida na partida" },
        { x: 3, y: 6, id: "minimo", rotulo: "Caderno de leituras" },
        { x: 15, y: 6, id: "temperatura", rotulo: "Termômetro do casquilho" },
        { x: 23, y: 9, id: "porta_esc", rotulo: "Escritório do gerente" }
      ],
      npcs: [
        { x: 12, y: 7, id: "hedwig", nome: "Dr.ª Hedwig Stellmann", avatar: HEDWIG, dir: 0 },
        { x: 8, y: 2, id: "lene", nome: "Lene Sartorius", avatar: LENE, dir: 0 },
        { x: 18, y: 8, id: "otto", nome: "Otto Berchtold", avatar: OTTO, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap05_b",
      linhas: [
        "##############",
        "#..qq........#",
        "#............#",
        "#...mmm......#",
        "#...mmm..g...#",
        "#............#",
        "#.....p......#",
        "##############"
      ],
      legenda: {
        ".": { tile: "carpete" }, "#": { tile: "parede_tijolo", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 6, y: 5 },
      local: "🏢 Escritório do gerente · a prova do catálogo",
      luz: { cor: "#ffe4bd", alpha: 0.12 },
      pontos: [
        { x: 3, y: 1, id: "catalogo", rotulo: "Prova do catálogo novo" },
        { x: 6, y: 6, id: "porta_sala", rotulo: "Voltar à sala de ensaios" }
      ],
      npcs: [
        { x: 4, y: 2, id: "mohring", nome: "Direktor Kaspar Möhring", avatar: MOHRING, dir: 0 }
      ]
    },
    portas: { porta_esc: "B", porta_sala: "A" },

    achados: {
      bancada: {
        ev: "bancada",
        falas: ["O mancal de ensaio está montado no centro da sala: munhão de setenta milímetros, casquilho de duzentos e trinta de largura. Muito mais largo do que grosso, de propósito.",
                "A carga desce por uma alavanca com pesos calibrados. E ao lado do eixo, a peça que muda tudo: uma polia escalonada, com a correia podendo saltar de um degrau ao outro.",
                "A operadora demonstra: troca o degrau da correia sem tirar a carga e sem parar o eixo. O ponto seguinte da curva sai em segundos."],
        prof: "Repare no que a polia escalonada compra: continuidade. Uma bancada que precisa parar, esfriar e remontar entre pontos não varre faixa nenhuma, ela visita pontos, e cada visita chega com uma história térmica diferente. Faixa contínua é requisito de projeto, não conveniência."
      },
      partida: {
        ev: "partida", requer: "bancada",
        trava: ["Primeiro entenda a bancada e o que ela consegue variar. Comece pelo mancal e pela polia."],
        falas: ["A operadora solta o freio com a carga já aplicada. O braço de medida salta: o atrito de partida é muito maior do que o do catálogo.",
                "Poucos segundos depois, com o eixo pegando velocidade, o braço desce. E continua descendo.",
                "Ela mostra o traço a lápis: a queda é grande, não é um detalhe de arranque."],
        prof: "Este é o pedaço da faixa que o número do catálogo apaga. E não é curiosidade acadêmica: é onde a máquina do cliente passa toda partida, toda parada e toda inversão. Medir só em regime é medir a máquina no momento em que ela está mais confortável."
      },
      minimo: {
        bancada: {
          titulo: "Achar o fundo da curva", conceito: "Curva de Stribeck", quando: "depois", aviso: "Curva de treino, com a forma típica, e não a do mancal do caso.", refs: ["Aula 05"],
          etapas: [
            { tipo: "regua", instrucao: "Varra a velocidade e pare onde o atrito é o menor.",
              pista: "antes do fundo, os metais se tocam. Depois, o óleo custa a cisalhar.", rotulo: "Velocidade", un: "m/s", min: 0, max: 2.5, passo: 0.05, inicio: 2, casas: 2, aceita: [0.74, 0.76], alvo: 0.75,
              leitura: function (v) { return w.Bancada.num(v, 2) + " m/s → atrito " + w.Bancada.num(0.1 * Math.exp(-4 * v) + 0.01 + 0.02 * v, 4); },
              desenhar: function (v) { return w.Bancada.grafico({ x: [0, 2.5], y: [0, 0.12], mx: [0, 0.5, 1, 1.5, 2, 2.5], my: [0, 0.04, 0.08, 0.12], cx: 1, cy: 2, ex: "velocidade (m/s)", ey: "atrito",
                f: function (x) { return 0.1 * Math.exp(-4 * x) + 0.01 + 0.02 * x; }, v: v, linhas: [], alt: "Atrito por velocidade: desce, chega a um mínimo e sobe", leitura: this.leitura(v) }); },
              retorno: function (v) { return v > 0.76 ? "Aqui o óleo separa as peças, e mais velocidade custa mais. O fundo está antes." : "Aqui os metais ainda se tocam. O fundo está depois."; },
              certo: function () { return "O fundo fica perto de 0,75 m/s. Só aparece para quem percorre os dois lados dele."; } },
            { tipo: "escolher", instrucao: "O catálogo mediu um ponto só, a 2 m/s: atrito 0,050. O que esse número esconde?",
              pista: "ache na curva outra velocidade com o mesmo atrito.",
              opcoes: [
                { t: "Que o mesmo 0,050 aparece perto da partida, com os metais se tocando", certo: true, retorno: "Isso. O mesmo valor, dois regimes, com riscos de desgaste bem diferentes." },
                { t: "Que o ponto foi medido com pouca precisão", retorno: "O ponto pode estar perfeito. O que falta são os outros." },
                { t: "Que o mancal foi mal fabricado", retorno: "O atrito de regime não diz isso. E o ponto é normal para um mancal bom." }
              ] }
          ],
          registro: function () { return "O atrito desce, chega ao fundo e sobe. Um ponto só não diz de que lado do fundo a máquina trabalha."; }
        },
        ev: "minimo", requer: "partida",
        trava: ["O caderno só faz sentido depois de você ter visto a partida com os próprios olhos."],
        falas: ["O caderno de leituras, uma linha por ponto: velocidade, carga, atrito. Dezenas de linhas.",
                "Lendo de cima para baixo, o atrito cai, cai, chega a um fundo, e depois volta a subir. Não é ruído: sobe de forma limpa, ponto após ponto.",
                "Na margem, a lápis, uma frase de alguém que entendeu: 'antes do fundo os metais ainda se tocam; depois do fundo quem manda é o óleo'."],
        prof: "Aí está o achado do capítulo, e ele é indivisível: nenhum ponto isolado consegue mostrar que existe um mínimo, porque um ponto não tem vizinhos. O mínimo é uma FRONTEIRA entre dois regimes, e fronteira só aparece para quem varre."
      },
      temperatura: {
        ev: "temperatura",
        falas: ["Enfiado no casquilho, um termômetro de mercúrio, e ao lado uma coluna nova no caderno, acrescentada com letra diferente da do resto.",
                "As leituras de temperatura sobem ao longo da tarde: o mancal esquenta enquanto trabalha.",
                "Alguém escreveu embaixo: 'óleo quente é óleo fino'. E, mais embaixo ainda, riscado e reescrito: 'refazer a série da manhã'."],
        prof: "Esta é a evidência que separa uma varredura de uma ilusão de varredura. Se a temperatura passeia junto com a velocidade, os dois efeitos entram somados no mesmo número e ninguém consegue depois separá-los. Quem escreveu 'refazer a série da manhã' salvou a curva."
      },
      hedwig: {
        bancada: {
          titulo: "Trocar o óleo muda o ponto", conceito: "Curva de Stribeck", quando: "depois", aviso: "Mancal do exemplo da Aula 05: 0,040 Pa·s, 600 rpm e 1 MPa.", refs: ["Aula 05"],
          etapas: [
            { tipo: "prever", instrucao: "O regime depende de viscosidade × rotação ÷ pressão. Com um óleo duas vezes mais viscoso, o mesmo regime aparece:",
              opcoes: [ { t: "na mesma rotação", volta: "A viscosidade dobrou: para o produto ficar igual, a rotação cai." }, { t: "numa rotação menor", certo: true }, { t: "numa rotação maior", volta: "É o contrário: óleo mais grosso pede menos rotação." } ], depois: "Mais viscosidade pede menos rotação para o mesmo produto. Confira na régua." },
            { tipo: "regua", varia: { instrucao: "O óleo antigo, a 900 rpm, dava número 6. Em que rotação o novo repete esse número?", pista: "a viscosidade dobrou. O produto tem de ficar igual.", aceita: [450, 450], alvo: 450, linha: [6, "óleo antigo a 900 rpm"], antes: "Ainda não chega a 6.", depois: "Passou de 6, o número do óleo antigo.", certo: "450 rpm, outra vez a metade. O que se compara é o número, e não a rotação." }, instrucao: "Óleo novo, de 0,080 Pa·s, com a mesma pressão. Em que rotação ele repete o número de Hersey do óleo antigo a 600 rpm, 4 × 10⁻⁷?",
              pista: "a viscosidade dobrou. O produto tem de ficar igual.", rotulo: "Rotação", un: "rpm", min: 50, max: 1000, passo: 50, inicio: 600, casas: 0, aceita: [300, 300], alvo: 300,
              leitura: function (n) { return w.Bancada.num(n) + " rpm → número de Hersey " + w.Bancada.num(0.08 * n / 6, 1) + " (× 10⁻⁷)"; },
              desenhar: function (n) { return w.Bancada.grafico({ x: [50, 1000], y: [0, 14], mx: [50, 200, 400, 600, 800, 1000], my: [0, 4, 8, 12], ex: "rotação (rpm)", ey: "número de Hersey (× 10⁻⁷)",
                f: function (v) { return 0.08 * v / 6; }, v: n, linhas: [{ y: 4, t: "óleo antigo a 600 rpm" }], alt: "Número de Hersey por rotação, com o óleo novo", leitura: this.leitura(n) }); },
              retorno: function (n) { return n > 300 ? "Passou de 4, o número do óleo antigo." : "Ainda não chega a 4."; },
              certo: function () { return "300 rpm, a metade. Atrito de mancal se informa com óleo, temperatura, rotação e carga."; } }
          ],
          registro: function () { return "Com o dobro da viscosidade, o mesmo regime aparece na metade da rotação. A curva é uma família, uma para cada óleo."; }
        },
        ev: "oleo",
        falas: [{ q: "hedwig", t: "Eu rodei a mesma varredura com três óleos da casa, mesma carga, mesmo mancal. Quer adivinhar o que aconteceu com o mínimo?" },
                { q: "hedwig", t: "Ele andou. Óleo mais viscoso empurra o mínimo para velocidade mais baixa. Óleo fino, o contrário." },
                { q: "hedwig", t: "Ou seja: não existe A curva do mancal. Existe uma família de curvas, e o que escolhe qual delas é a combinação de viscosidade, velocidade e carga. Se o catálogo trouxer uma só, ele está mentindo por omissão." }],
        prof: "Guarde isso para a última objeção. Parece que ela está enfraquecendo o argumento, e é o contrário: quando você descobre de que a grandeza depende, você para de precisar de sorte. É esse o caminho que leva, mais tarde, a juntar viscosidade, velocidade e carga num parâmetro só."
      },
      lene: {
        falas: [{ q: "lene", t: "Eu rodo essa bancada há dois anos. No começo mandavam medir num degrau só, o de regime, e anotar. Levava dez minutos." },
                { q: "lene", t: "Agora eu levo a tarde inteira e volto com quarenta linhas. Confesso que gostei mais quando entendi por quê." }]
      },
      otto: {
        falas: [{ q: "otto", t: "Na montagem a gente sabe que mancal aquece na partida. Todo aprendiz aprende a não jogar carga em cima de eixo parado." },
                { q: "otto", t: "Só que isso é conversa de oficina, não entra em papel nenhum. Se o senhor puser isso em número, eu paro de brigar com o comprador que só olha o catálogo." }]
      },
      catalogo: {
        ev: "catalogo",
        falas: ["A prova do catálogo novo, aberta na mesa do gerente, com o lápis azul da revisão ao lado.",
                "Uma tabela limpa: modelo do mancal e coeficiente de atrito. Um número por linha.",
                "Nenhuma coluna de velocidade. Nenhuma de carga. Nenhuma de óleo, nenhuma de temperatura. E, no rodapé, em corpo pequeno: 'valores medidos em regime'."],
        prof: "O rodapé é honesto e inútil ao mesmo tempo: ele diz a condição em letra miúda e mesmo assim entrega um número por mancal. Compare com o que você viu na sala: o mesmo mancal tem uma curva por óleo. O catálogo não está errado num ponto, ele está certo num ponto só."
      }
    },

    decisor: { npc: "mohring", elenco: "mohring", cargo: "gerência da fábrica de mancais" },
    gate: {
      incompleto: "O senhor quer que eu segure a impressão do catálogo com {n} de {total} anotações? A gráfica está reservada. Traga o levantamento inteiro.",
      pedeLaudo: "Seis. Então o senhor foi à sala de ensaios e não só à minha porta, o que já é diferente. Antes do pedido, organize: o que essa bancada MEDE, onde ela MENTE e o que a VALIDA.",
      posLaudo: "O calor entrando dentro da minha curva sem convite... Continue. Mas eu vendo mancal para gente que pede um número, não um gráfico."
    },
    laudo: {
      retornos: {
        modo: { 1: "O termômetro existe para corrigir a curva. A grandeza é o atrito.", 2: "Vida pede meses de ensaio. Aqui se varre a velocidade." },
        mecanismo: { 0: "Degraus próximos bastam para ver o fundo da curva. O problema é outro.", 2: "O caderno não mostra isso. Já o aquecimento está no termômetro." },
        causa: { 0: "A nota ajuda, mas continua um ponto só. A partida não aparece.", 2: "Vinte vezes o mesmo ponto não mostram o resto da curva." }
      },
      modo: ["O coeficiente de atrito do mancal ponto a ponto ao longo da faixa de velocidade, com as condições declaradas",
             "A temperatura máxima que o casquilho atinge depois de uma jornada inteira de trabalho contínuo sob carga nominal",
             "A vida do mancal em horas até o casquilho precisar ser trocado por desgaste"],
      mecanismo: ["A polia escalonada dá degraus de velocidade, e entre um degrau e o outro a curva é interpolação, ou seja, chute desenhado com régua",
                  "O mancal aquece enquanto o ensaio corre e o óleo afina: sem a temperatura em cada ponto, a varredura soma velocidade com viscosidade",
                  "A correia patina de vez em quando, e por isso as leituras de velocidade têm erro grosseiro"],
      causa: ["Imprimir o valor de regime com uma nota de rodapé dizendo em que velocidade e com que óleo ele foi medido",
              "Percorrer a faixa nos dois sentidos, com a temperatura lida em cada ponto e o óleo caracterizado",
              "Repetir a medida do ponto de regime vinte vezes e publicar a média com o desvio"],
      corretas: { modo: 0, mecanismo: 1, causa: 1 }
    },

    objecoes: [
      { texto: "O comprador quer um número. Eu vendo mancal com um coeficiente no catálogo, do lado do preço e do peso. Ninguém compra mancal olhando gráfico.",
        errado: "Não discuta o gosto do comprador: mostre que o número dele não existe. Qual evidência mostra o que o catálogo esconde, e qual mostra que o mancal não TEM um coeficiente?",
        respostas: [
          { ev: "catalogo", ganho: 20,
            reacao: "Sem velocidade, sem carga, sem óleo... e o rodapé em corpo seis. Eu aprovei essa página na semana passada." },
          { ev: "minimo", ganho: 15,
            reacao: "Cai, chega ao fundo e volta a subir? Então dependendo da velocidade do cliente o meu número está errado para cima OU para baixo. Continue." }
        ] },
      { texto: "Atrito de partida é folclore de oficina. O que interessa é o regime, onde a máquina passa a vida inteira. O senhor quer que eu meça o instante mais atípico do dia.",
        errado: "Mostre o extremo com evidência, e mostre que a bancada consegue percorrer a faixa sem inventar nada.",
        respostas: [
          { ev: "partida", ganho: 20,
            reacao: "Muito maior que o do catálogo, e caindo depressa... O senhor está me dizendo que eu especifico o mancal justamente para o momento em que ele é mais fácil." },
          { ev: "bancada", ganho: 15,
            reacao: "E a polia escalonada faz isso sem parar o ensaio. Eu tenho a bancada há três anos e a usava para tirar um ponto." }
        ] },
      { texto: "E se cada óleo dá uma curva diferente, a sua curva não serve para nada: é um número que muda conforme o dia. Prefiro um valor único e uma margem de segurança.",
        errado: "Essa objeção decide o capítulo. Não defenda a curva: mostre DE QUE ela depende, e mostre o que acontece quando se ignora a variável que passeia sozinha.",
        respostas: [
          { ev: "oleo", ganho: 15,
            reacao: "Uma família de curvas, e o que escolhe a curva é viscosidade com velocidade e carga. Isso é pior de imprimir e melhor de saber, admito." },
          { ev: "temperatura", ganho: 20,
            reacao: "E sem o termômetro em cada ponto eu nem sequer tenho a curva certa, tenho velocidade misturada com calor. Está bem. Segure a gráfica: o catálogo vai sair com as condições declaradas e com a curva." }
        ] }
    ],

    vitoria: {
      alternativa: "Möhring segura a impressão. O catálogo passa a trazer, por mancal, a curva de atrito contra velocidade em vez de um número, e cada curva sai com a carga, o óleo e a temperatura anotados na própria folha. A sala de ensaios ganha um procedimento novo: varredura nos dois sentidos, subindo e descendo a velocidade, com o termômetro lido em cada ponto, e uma curva por óleo do catálogo. O rodapé em corpo seis vira cabeçalho.",
      real: "Na nossa linha do tempo quem fez isso foi Richard Stribeck, um dos diretores da recém-criada Centralstelle für wissenschaftlich-technische Untersuchungen, em Neubabelsberg, junto a Berlim, onde chefiava a divisão de metalurgia. Entre 1898 e 1902 ele ensaiou mancais de deslizamento e de rolamento varrendo carga e velocidade em vez de entregar um ponto, com um mancal de ensaio de munhão de 70 mm e casquilho de 230 mm de largura, e mostrou o que a oficina sabia e ninguém tinha em número: o atrito começa alto, cai até um mínimo, que é onde o contato metálico deixa de existir, e volta a subir quando quem passa a mandar é o cisalhamento do óleo. Apresentou os resultados em 5 de dezembro de 1901 e publicou-os a partir de 6 de setembro de 1902 na Zeitschrift des Vereines deutscher Ingenieure, volume 46, com o título Die wesentlichen Eigenschaften der Gleit- und Rollenlager. Repare no que aconteceu depois, porque é o mesmo padrão do capítulo 1: Stribeck reportou os RESULTADOS, e quem os resumiu numa curva única foi Ludwig Gümbel, em 1916. O nome curva de Stribeck ficou. Mais tarde a abscissa virou o número de Hersey, que junta viscosidade, velocidade e carga num parâmetro só e faz a família de curvas colapsar numa. E meio século antes, Hirn já tinha notado o efeito, sem conseguir medi-lo assim.",
      refs: ["JACOBSON, B. (2003), The Stribeck memorial lecture, Tribology International 36(11):781-789",
             "KHONSARI, M. M.; BOOSER, E. R. (2010), On the Stribeck curve, in Recent Developments in Wear Prevention, Friction and Lubrication, p. 263-278",
             "STRIBECK, R. (1902), Die wesentlichen Eigenschaften der Gleit- und Rollenlager, Z. VDI 46",
             "Referências da Aula 05 do pack"]
    },
    derrota: {
      real: "LINHA ALTERNATIVA: Möhring manda imprimir. O catálogo sai com um coeficiente por mancal e o rodapé em corpo seis, e a sala de ensaios volta a tirar um ponto por modelo, porque é o que o catálogo pede. O mínimo continua existindo e ninguém o mede; cada cliente que trabalhar longe da velocidade de regime da fábrica descobre sozinho, quebrando mancal, que o número comprado valia para outra máquina. Sem a varredura, não há como perceber que existem regimes, e a lubrificação continua sendo assunto de prática e não de projeto. O QUE DE FATO ACONTECEU: a varredura foi feita. Richard Stribeck, na Centralstelle für wissenschaftlich-technische Untersuchungen em Neubabelsberg, ensaiou mancais entre 1898 e 1902 percorrendo carga e velocidade, apresentou os resultados em 5 de dezembro de 1901 e publicou-os a partir de 6 de setembro de 1902 na Zeitschrift des Vereines deutscher Ingenieure, mostrando o atrito que cai até um mínimo e volta a subir. A curva única que hoje leva o nome dele foi desenhada por Gümbel, em 1916. Você sabia, e saber não bastou: conhecimento só evita dado errado quando vira decisão de quem decide.",
      refs: ["JACOBSON (2003), Tribology International 36(11):781-789",
             "KHONSARI; BOOSER (2010), On the Stribeck curve"],
      dica: "Möhring não é comerciante cínico: ele tem gráfica reservada e um comprador que pede um número. Cada objeção tem duas evidências. Contra 'o cliente quer um número', o que o catálogo esconde e o mínimo que prova que o número não existe; contra 'o que importa é o regime', a partida medida e a bancada que percorre; contra 'cada óleo dá uma curva', a família de curvas e o termômetro."
    }
  });
})(window);
