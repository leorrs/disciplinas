/* ============================================================
   Chrono Falha — conteudo_cap09.js
   Capítulo 9 (Aula 09): usina termelétrica a carvão, 1984. Missão:
   convencer a gerência de geração a parar a unidade e trocar o
   painel do superaquecedor antes que um tubo em fluência terciária
   rompa sobre a plataforma de operação.
   NPCs fictícios representativos; epílogo factual (refs Aula 09).
   ============================================================ */
(function (w) {
  "use strict";

  var OTAVIO = { sprite: "af_otavio_bandeira", corpo: "A", pele: 2, cabelo: { estilo: 1, cor: 5 }, mobilidade: "pe", roupa: "terno" };
  var NILDA = { sprite: "fig_tess", corpo: "B", pele: 4, cabelo: { estilo: 6, cor: 0 }, mobilidade: "pe", roupa: "uniforme" };
  var BENTO = { sprite: "af_bento", corpo: "A", pele: 3, cabelo: { estilo: 0, cor: 0 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var CLARA = { sprite: "af_clara", corpo: "B", pele: 1, cabelo: { estilo: 4, cor: 3 }, mobilidade: "cadeira", roupa: "jaleco", oculos: true };

  w.Capitulo.montar({
    id: "cap09", aula: 9,
    titulo: "Capítulo 9: o tubo que engordou em silêncio",
    epoca: "Usina termelétrica · 1984",
    conceitoChave: "fluência, Larson-Miller e vazios em contorno de grão",
    viagem: { ano: 1984, lugar: "USINA TERMELÉTRICA", detalhe: "inverno · a unidade 2 segurando a carga do sistema" },
    kit: "Kit de réplica metalográfica de campo",
    cartao: {
      titulo: "USINA TERMELÉTRICA · UNIDADE 2",
      sub: "1984 · a caldeira que não pode parar",
      texto: "O sistema está apertado e esta unidade vem segurando a ponta há meses, com o superaquecedor " +
             "rodando acima do que o projeto previa. Ninguém aqui chama isso de problema: chamam de " +
             "atender a carga. Daqui a dois dias começa a parada programada da unidade vizinha, e esta " +
             "vai assumir tudo sozinha.",
      botao: "Entrar em 1984 ▶"
    },
    elenco: {
      otavio: { nome: "Otávio Bandeira", tag: "gerência de geração", av: OTAVIO },
      nilda: { nome: "Nilda", tag: "operação da sala de controle", av: NILDA },
      bento: { nome: "Bento", tag: "caldeireiro há 22 anos", av: BENTO },
      clara: { nome: "Clara", tag: "engenharia de materiais", av: CLARA }
    },
    chegada: [
      "Calor, ruído e um cheiro de metal quente. Você está na plataforma do superaquecedor, e os tubos aqui do lado estão a mais de 500 graus por dentro.",
      "Seis evidências. Aula 09: aqui não existe carga excessiva nem impacto. O que mata é TEMPO em TEMPERATURA, e o metal vai se deformando devagarinho até desistir."
    ],

    ev: {
      registro: { nome: "Quarenta graus acima, há meses", conceito: "Fluência: dano por temperatura e tempo",
        texto: "O registrador de temperatura de vapor do superaquecedor: a linha vive colada no limite superior, e em muitos períodos passa dele em cerca de 40 °C. Não é um pico, é o regime. A operação faz isso para segurar a carga, com boa intenção e sem esconder nada de ninguém: o valor está registrado em papel, todo dia, há meses." },
      barriga: { nome: "O tubo que engordou", conceito: "Fluência terciária: deformação acelerada",
        texto: "No painel do lado esquerdo, um trecho de tubo está visivelmente barrigado: o diâmetro aumentou e a superfície está com casca de óxido soltando em placas. Com a fita métrica, o aumento passa de 5% do diâmetro original. Um tubo não engorda por acidente; ele fluiu. E deformação que acelera assim já é o terceiro estágio da curva." },
      larson: { nome: "A conta de Larson-Miller", conceito: "Temperatura vale mais que tempo",
        texto: "Clara faz a conta no quadro com o parâmetro de Larson-Miller: para este aço, cada 10 °C a mais no metal corta a vida em fluência aproximadamente pela metade. Os 40 °C de excesso, mantidos por meses, transformam uma vida de projeto de cem mil horas em algo da ordem de sete mil. A unidade não está gastando vida no ritmo previsto: está gastando cerca de quinze vezes mais rápido." },
      oxido: { nome: "A casca por dentro do tubo", conceito: "O óxido interno realimenta o superaquecimento",
        texto: "Um pedaço de tubo cortado na última parada mostra uma camada espessa de óxido na parede interna. Essa casca é isolante: ela dificulta a troca de calor com o vapor e faz a parede metálica esquentar ainda mais para entregar a mesma temperatura de vapor. Quanto mais óxido, mais quente o metal; quanto mais quente, mais óxido. É uma alça que se aperta sozinha." },
      vazios: { nome: "Vazios alinhados no contorno de grão", conceito: "Estágio III visto na microestrutura",
        texto: "Réplica metalográfica tirada do trecho barrigado: sob o microscópio aparecem cavidades minúsculas alinhadas nos contornos de grão, e em vários pontos elas já se tocam, formando microtrincas. Este é o retrato do terceiro estágio da fluência. A peça não vai avisar de outro jeito: ela já está avisando aqui." },
      peixe: { nome: "O tubo que rompeu em janeiro", conceito: "Ruptura por fluência de longa duração",
        texto: "Guardado no depósito, o trecho que rompeu na unidade 1 em janeiro: abertura em boca de peixe, com as bordas GROSSAS e cheias de óxido, sem afinamento. Ruptura de curta duração, por superaquecimento súbito, afina a borda até virar fio de faca. Borda grossa com óxido é a assinatura da fluência de longa duração, e ninguém investigou aquele caso." }
    },

    /* Os dois painéis do superaquecedor eram um bloco de 32 cópias do tile
       "maquina". Agora são os FORNOS de 4×2 do cenario.js, com a boca
       incandescente animada e o painel de comando ao lado, que é exatamente o
       assunto do capítulo: metal trabalhando quente demais por tempo demais.
       Os tubos de reposição ficam nos PALETES. N/n é forno, V/v é palete; só o
       canto leva `obj` e a solidez continua célula a célula. */
    mapaA: {
      sala: "cap09_a",
      linhas: [
        "hhhhhhhhhhhhhhhhhhhhhhhh",
        "h..qq......cc......QQ..h",
        "h......................h",
        "h..Nnnn....Nnnn........h",
        "h..nnnn....nnnn........h",
        "h......................h",
        "h..Vv....Vv....mm..gg..h",
        "h..vv....vv............h",
        "h....................p.h",
        "hhhhhhhhhhhhhhhhhhhhhhhh"
      ],
      legenda: {
        ".": { tile: "asfalto" }, h: { tile: "aco_chapa", solido: true },
        N: { tile: "asfalto", solido: true, obj: "forno" },
        n: { tile: "asfalto", solido: true },
        V: { tile: "asfalto", solido: true, obj: "palete" },
        v: { tile: "asfalto", solido: true },
        c: { tile: "console", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        Q: { tile: "ferrugem", solido: true }, g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "🔥 Plataforma do superaquecedor · unidade 2",
      luz: { cor: "#ffb27a", alpha: 0.16 },
      pontos: [
        { x: 3, y: 1, id: "registro", rotulo: "Registrador de temperatura" },
        { x: 11, y: 1, id: "oxido", rotulo: "Tubo cortado na última parada" },
        { x: 19, y: 1, id: "peixe", rotulo: "Trecho rompido em janeiro" },
        { x: 4, y: 3, id: "barriga", rotulo: "Painel esquerdo do superaquecedor" },
        { x: 16, y: 6, id: "vazios", rotulo: "Réplica metalográfica" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Gerência de geração" }
      ],
      npcs: [
        { x: 5, y: 5, id: "bento", nome: "Bento", avatar: BENTO, dir: 0 },
        { x: 11, y: 5, id: "nilda", nome: "Nilda", avatar: NILDA, dir: 0 },
        { x: 17, y: 5, id: "clara", nome: "Clara", avatar: CLARA, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap09_b",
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
      local: "🏢 Gerência de geração · o quadro de metas na parede",
      luz: { cor: "#ffe4bd", alpha: 0.10 },
      pontos: [{ x: 7, y: 5, id: "porta_plat", rotulo: "Voltar à plataforma" }],
      npcs: [{ x: 3, y: 2, id: "otavio", nome: "Otávio Bandeira", avatar: OTAVIO, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_plat: "A" },

    achados: {
      registro: {
        ev: "registro",
        falas: ["O registrador de temperatura do vapor do superaquecedor, com meses de papel enrolado.",
                "A linha vive colada no limite superior e, em boa parte do tempo, passa dele em uns quarenta graus. Não é pico: é o regime normal desta unidade."],
        prof: "Anote com cuidado: ninguém escondeu isso. Está registrado, em papel, todos os dias. A informação existia e circulava. O que faltou foi alguém traduzir quarenta graus em vida consumida."
      },
      nilda: {
        falas: [{ q: "nilda", t: "A gente sobe a temperatura para segurar a carga quando o sistema aperta. É o que dá resultado, e nunca ninguém me disse para não fazer." },
                { q: "nilda", t: "Quarenta graus não parece nada. Quando eu passo de dois graus na pressão o alarme grita. Na temperatura de metal não tem alarme nenhum." }]
      },
      barriga: {
        ev: "barriga",
        falas: ["No painel esquerdo, um trecho de tubo está claramente barrigado. Passando a fita métrica, o diâmetro aumentou mais de cinco por cento.",
                "A casca de óxido por fora está soltando em placas, do jeito que só acontece quando o metal por baixo se deformou."],
        prof: "Tubo não engorda por acidente: ele FLUIU. E deformação que já dá para medir com fita métrica não é primeiro estágio. É o terceiro, onde a taxa acelera até romper."
      },
      clara: {
        ev: "larson", requer: "registro",
        bancada: {
          titulo: "O preço de cada grau", conceito: "Fluência: temperatura e vida", quando: "depois", aviso: "Regra aproximada do capítulo: cada 10 °C a mais cortam a vida pela metade.", refs: ["Aula 09"],
          etapas: [
            { tipo: "regua", varia: { instrucao: "Que excesso de temperatura já derruba a vida à metade, 50 mil horas?", pista: "é uma metade só.", aceita: [10, 10], alvo: 10, linha: [50, "50 mil h"], antes: "Ainda sobra mais de 50 mil horas. Aqueça mais.", depois: "Caiu abaixo de 50 mil. Volte um pouco.", certo: "Só 10 °C. Cada 10 °C a mais cortam a vida pela metade." }, instrucao: "O tubo foi feito para 100 mil horas. Que excesso de temperatura derruba a vida para 25 mil?",
              pista: "de 100 para 50 é uma metade. De 50 para 25, outra.", rotulo: "Graus acima do projeto", un: "°C", min: 0, max: 50, passo: 1, inicio: 0, casas: 0, aceita: [20, 20], alvo: 20,
              leitura: function (t) { return "+" + w.Bancada.num(t) + " °C → " + w.Bancada.num(100 / Math.pow(2, t / 10)) + " mil horas de vida"; },
              desenhar: function (t) { return w.Bancada.grafico({ x: [0, 50], y: [0, 100], mx: [0, 10, 20, 30, 40, 50], my: [0, 25, 50, 75, 100], ex: "excesso de temperatura (°C)", ey: "vida (mil horas)",
                f: function (v) { return 100 / Math.pow(2, v / 10); }, v: t, linhas: [{ y: 25, t: "25 mil h" }], alt: "Vida do tubo por excesso de temperatura", leitura: this.leitura(t) }); },
              retorno: function (t) { return t < 20 ? "Ainda sobra mais de 25 mil horas. Aqueça mais." : "Caiu abaixo de 25 mil. Volte um pouco."; },
              certo: function () { return "Só 20 °C a mais levam três quartos da vida: sobra um quarto."; } },
            { tipo: "escolher", instrucao: "O registrador mostra 40 °C de excesso, há meses. Que vida esse regime dá ao tubo?",
              pista: "40 °C são quatro metades seguidas.",
              opcoes: [
                { t: "Cerca de 60 mil horas: 40% a menos", retorno: "A perda não é proporcional aos graus. A cada 10 °C, a vida cai à metade." },
                { t: "Cerca de 25 mil horas: um quarto", retorno: "Isso já acontece com 20 °C. Faltam mais duas metades." },
                { t: "De 6 a 7 mil horas: cerca de 1/16", certo: true, retorno: "Isso. A regra dá 6 mil, e a conta completa de Clara, cerca de 7 mil." }
              ] }
          ],
          registro: function () { return "Com 40 °C a mais, a vida cai de 100 mil para 6 a 7 mil horas. O dano não é proporcional aos graus."; }
        },
        trava: [{ q: "clara", t: "Traga primeiro o histórico do registrador. Sem saber quanto tempo e quantos graus, minha conta não sai do lugar." }],
        falas: [{ q: "clara", t: "Você trouxe os quarenta graus? Ótimo. Deixa eu fazer no quadro, com Larson-Miller." },
                { q: "clara", t: "Para este aço, cada dez graus a mais no metal corta a vida em fluência aproximadamente pela metade. Quarenta graus, então, dividem por uns quinze." },
                { q: "clara", t: "A vida de projeto era cem mil horas. Nesse regime, vira algo perto de sete mil. Nós não estamos gastando vida no ritmo previsto: estamos gastando quinze vezes mais rápido." }],
        prof: "Guarde a frase dela inteira. Em fluência, temperatura vale muito mais que tempo, e é o único lugar da engenharia onde uma diferença que parece pequena no mostrador vira uma divisão por quatro na vida da peça."
      },
      oxido: {
        ev: "oxido",
        falas: ["Um pedaço de tubo cortado na última parada, aberto ao meio. A parede interna tem uma camada espessa de óxido escuro.",
                "Essa casca é isolante: ela atrapalha a troca de calor com o vapor, e a parede metálica precisa ficar ainda mais quente para entregar a mesma temperatura de saída."],
        prof: "Alça de realimentação: mais óxido, metal mais quente; metal mais quente, mais óxido. Uma vez começada, ela aperta sozinha, e a operação não vê nada porque o mostrador dela é temperatura de VAPOR, não de metal."
      },
      vazios: {
        ev: "vazios", requer: "barriga",
        trava: ["Réplica se tira do lugar que já mostrou deformação. Ache o trecho barrigado antes."],
        falas: ["Réplica metalográfica tirada do trecho barrigado, revelada e olhada no microscópio.",
                "Cavidades minúsculas alinhadas nos contornos de grão. Em vários pontos elas já se tocam, formando microtrincas encadeadas."],
        prof: "Este é o retrato do terceiro estágio, e é a evidência mais forte que você tem. Vazios coalescendo não voltam atrás. A peça já decidiu o destino dela: o que resta é escolher se ela rompe na parada ou na plataforma com gente em cima."
      },
      peixe: {
        ev: "peixe",
        bancada: {
          titulo: "A borda que conta o tempo", conceito: "Ruptura por fluência", aviso: "Esquema em corte, sem escala.", refs: ["Aula 09"],
          etapas: [
            { tipo: "escolher", desenho: function () { return w.Bancada.labios(); }, instrucao: "O tubo de janeiro abriu com bordas grossas e cheias de óxido. Qual dos cortes é o dele, e o que ele conta?",
              pista: "para a borda afinar, o metal precisa escoar depressa.",
              opcoes: [
                { t: "A: superaquecimento súbito", retorno: "No súbito, o aço amolece e estica: a borda vira fio de faca. Não é o que se vê no tubo." },
                { t: "B: fluência de longa duração", certo: true, retorno: "Isso. O dano cresceu por dentro durante muito tempo, e a parede rompeu quase sem afinar." },
                { t: "B: golpe de fora, na montagem", retorno: "Um golpe deixaria amassado. A casca grossa de óxido mostra tempo em alta temperatura." }
              ] },
            { tipo: "escolher", instrucao: "Se foi longa duração, o que isso diz dos outros tubos do painel?",
              pista: "eles trabalharam no mesmo calor, pelo mesmo tempo.",
              opcoes: [
                { t: "Podem ter o mesmo dano: é preciso examiná-los", certo: true, retorno: "Isso. Trocar só o tubo que rompeu deixa os vizinhos na fila." },
                { t: "Estão bons: só um rompeu", retorno: "Um rompeu primeiro. Os outros viveram um regime parecido." },
                { t: "Basta medir a espessura deles", retorno: "Na fluência, a parede pode estar grossa, e o metal, cheio de vazios. É preciso réplica metalográfica." }
              ] }
          ],
          registro: function () { return "Borda grossa com óxido: fluência de longa duração. Os tubos vizinhos podem ter dano parecido."; }
        },
        falas: ["No depósito, o trecho de tubo que rompeu na unidade 1 em janeiro. A abertura é uma boca de peixe.",
                "Repare nas bordas: GROSSAS, cobertas de óxido, sem nenhum afinamento. Ninguém investigou aquele caso, trocaram o trecho e a unidade voltou."],
        prof: "Assinatura clássica. Ruptura por superaquecimento súbito afina a borda até virar fio de faca. Borda grossa e oxidada é fluência de longa duração. A usina já teve o mesmo mecanismo há onze meses e chamou de trecho ruim."
      },
      bento: {
        falas: [{ q: "bento", t: "Vinte e dois anos aqui dentro. Eu troco tubo barrigado toda parada e ninguém nunca me perguntou por que eles engordam." },
                { q: "bento", t: "Aquele de janeiro na unidade 1 abriu igual. Se tivesse gente na plataforma naquela hora, não teria sobrado ninguém. Foi sorte, e a gente chamou de rotina." }]
      }
    },

    decisor: { npc: "otavio", elenco: "otavio", cargo: "gerência de geração da usina" },
    gate: {
      incompleto: "Com a unidade vizinha entrando em parada, esta aqui é o sistema inteiro. Você me traz {n} de {total} anotações e quer que eu tire ela de operação? Volte com tudo.",
      pedeLaudo: "Certo. Monte o argumento na minha frente: o que se observa, qual é o mecanismo e qual é a causa de fundo. Se fechar, eu ouço o pedido de parada.",
      posLaudo: "Fluência terciária... por operar acima do projeto meses a fio... com o óxido piorando sozinho. Fale. Mas saiba que parar essa unidade tem nome e sobrenome, e é o meu."
    },
    laudo: {
      modo: ["Ruptura de tubo do superaquecedor, com barrigamento visível antes",
             "Vazamento lento pelas soldas de união dos tubos",
             "Entupimento dos tubos por depósito de cinza"],
      mecanismo: ["Fluência em estágio terciário, com vazios coalescendo em contorno de grão",
                  "Corrosão pelo lado do gás de combustão consumindo a parede",
                  "Fadiga térmica pelos ciclos de partida e parada"],
      causa: ["Aço dos tubos fora de especificação no lote de fabricação",
              "Operação sistemática acima da temperatura de projeto, com a camada de óxido interna realimentando o superaquecimento do metal",
              "Erro de montagem dos suportes do painel"],
      corretas: { modo: 0, mecanismo: 0, causa: 1 },
      retornos: {
        modo: { 1: "O caderno mostra tubo barrigado e boca de peixe, e não solda vazando.", 2: "Cinza não alarga o diâmetro do tubo. A barriga é deformação." },
        mecanismo: { 1: "Corrosão afina a parede. Aqui a borda está grossa e há vazios por dentro.", 2: "Os vazios nos contornos de grão são da fluência. O regime é de calor constante." },
        causa: { 0: "Não há sinal de aço errado. O registrador mostra 40 °C de excesso, há meses.", 2: "Os suportes não aparecem no caderno. O calor e o óxido, sim." }
      }
    },

    objecoes: [
      { texto: "Tubo barrigado sempre teve. A gente troca na parada programada e a caldeira roda o ano inteiro assim. É rotina de usina.",
        errado: "Rotina é o que ele chama de normalizado. Que evidências mostram que este barrigamento já é estágio final e não uma folga qualquer?",
        respostas: [
          { ev: "vazios", ganho: 30, reacao: "Cavidades se tocando no contorno de grão... isso não é folga, é o metal já rasgando por dentro. Eu não sabia que dava para ver isso sem parar nada." },
          { ev: "barriga", ganho: 15, reacao: "Cinco por cento de diâmetro a mais dá para medir com fita. Nunca ninguém me trouxe o número, só a palavra barrigado." }
        ] },
      { texto: "Estamos dentro da temperatura de vapor especificada na maior parte do tempo. Quarenta graus a mais de vez em quando não derruba nada.",
        errado: "Não é de vez em quando e não é temperatura de vapor que mata o metal. Que evidências mostram o regime real e o efeito dele na vida?",
        respostas: [
          { ev: "registro", ganho: 20, reacao: "Meses inteiros. Está no meu próprio papel, todo dia. Eu assino esses relatórios." },
          { ev: "larson", ganho: 25, reacao: "Divide a vida por quatro?! Quarenta graus? Se isso estiver certo, essa caldeira tem um quarto da vida que eu achava que ela tinha." }
        ] },
      { texto: "Se o problema fosse tão sério, já teria acontecido alguma coisa. Nunca tivemos ruptura nesta unidade.",
        errado: "Já aconteceu, na unidade ao lado, e foi arquivado. Que evidências mostram o precedente e o motivo de ele piorar sozinho?",
        respostas: [
          { ev: "peixe", ganho: 25, reacao: "Janeiro, unidade 1, boca de peixe com borda grossa... e nós trocamos o trecho e seguimos. Eu assinei aquilo como trecho defeituoso." },
          { ev: "oxido", ganho: 15, reacao: "E a casca por dentro faz o metal esquentar mais, que faz mais casca... Isso quer dizer que amanhã está pior que hoje sem eu mexer em nada." }
        ] }
    ],

    vitoria: {
      alternativa: "Otávio antecipa a parada da unidade 2, troca o painel do superaquecedor e manda medir diâmetro e tirar réplica em todos os painéis das duas unidades. A operação ganha um limite de temperatura de METAL, com alarme, e o barrigamento passa a ser registrado com número, não com adjetivo. A plataforma segue vazia quando o painel velho é cortado no chão da oficina, e ninguém precisa contar nada à família de ninguém.",
      real: "Rupturas de tubo por fluência de longa duração são, até hoje, a principal causa de indisponibilidade forçada em caldeiras de usinas térmicas. O padrão é sempre o mesmo: operação acima da temperatura de projeto por longos períodos, camada de óxido interna que eleva ainda mais a temperatura do metal, barrigamento mensurável, vazios em contorno de grão coalescendo e, por fim, a boca de peixe de borda grossa. O parâmetro de Larson-Miller, publicado em 1952, é o instrumento clássico para converter temperatura e tempo em vida consumida, e a inspeção por réplica metalográfica permite classificar o estágio de dano sem destruir a peça.",
      refs: ["LARSON; MILLER (1952), Trans. ASME 74:765-775",
             "VISWANATHAN, R. — Damage Mechanisms and Life Assessment of High-Temperature Components (ASM)",
             "Referências da Aula 09 do pack"]
    },
    derrota: {
      real: "Otávio mantém a unidade em operação até a parada programada. Três semanas depois, com dois operadores na plataforma, o tubo barrigado do painel esquerdo se abre em boca de peixe e o jato de vapor superaquecido varre o corredor. A perícia encontra exatamente o que estava na mesa: vazios de fluência coalescidos em contorno de grão, camada espessa de óxido interno e meses de registro mostrando quarenta graus acima do projeto. Nada disso era desconhecido; nada disso virou decisão.",
      refs: ["VISWANATHAN, R. — Damage Mechanisms and Life Assessment (ASM)",
             "Referências da Aula 09 do pack"],
      dica: "Otávio responde pela carga do sistema. Contra 'barrigado sempre teve', os vazios em contorno de grão; contra 'quarenta graus não é nada', o registro e o Larson-Miller; contra 'nunca aconteceu aqui', a boca de peixe de janeiro e o óxido que piora sozinho."
    }
  });
})(window);
