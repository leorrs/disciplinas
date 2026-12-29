/* ============================================================
   Chrono Bancada — conteudo_cap02.js
   Capítulo 2 (Aula 02): oficina de bicicletas, Dayton, Ohio,
   outubro de 1901. O túnel de vento e as duas balanças.
   Missão: convencer o consultor da sociedade de engenharia, que
   confia nas tabelas publicadas, a aceitar o que as balanças
   medem e a mandar refazer as tabelas de sustentação.

   NPCs de época fictícios representativos; os irmãos que montaram
   o aparelho NÃO aparecem como personagens e são nomeados só no
   epílogo, factualmente. O aparato é o documentado: caixa de
   madeira de cerca de 16 por 16 polegadas e 6 pés, ventilador na
   entrada por correia do motor a gás da oficina, 25 a 35 mi/h,
   endireitadores de fluxo, balança de sustentação que compara o
   modelo com placas de referência e balança que lê a razão entre
   arrasto e sustentação; o coeficiente de Smeaton 0,005 contra
   ~0,0033; a tabela publicada levantada em braço giratório para
   outro perfil e outra proporção de asa (refs da Aula 02).
   ============================================================ */
(function (w) {
  "use strict";

  var HALLOWAY = { sprite: "pb_halloway", corpo: "A", pele: 0, cabelo: { estilo: 2, cor: 5 }, mobilidade: "pe", roupa: "terno", oculos: true, barba: true };
  var OSTHEIM = { sprite: "pb_ostheim", corpo: "A", pele: 3, cabelo: { estilo: 2, cor: 1 }, mobilidade: "pe", roupa: "macacao" };
  var EFFIE = { sprite: "pb_effie", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 2 }, mobilidade: "pe", roupa: "vestido", brinco: true };
  var HATTIE = { sprite: "pb_hattie", corpo: "B", pele: 4, cabelo: { estilo: 4, cor: 0 }, mobilidade: "cadeira", roupa: "vestido", oculos: true };

  w.Capitulo.montar({
    id: "cap02", aula: 2,
    titulo: "Capítulo 2: a tabela que não servia para esta asa",
    epoca: "Dayton, Ohio · outubro de 1901",
    conceitoChave: "semelhança, escala e a tabela usada fora do que mediu",
    viagem: { ano: 1901, lugar: "DAYTON, OHIO",
              detalhe: "outubro de 1901 · a oficina de bicicletas, depois do planador" },
    kit: "Régua de semelhança",
    cartao: {
      titulo: "DAYTON, OHIO",
      sub: "outubro de 1901 · fundos de uma oficina de bicicletas",
      texto: "O planador do verão levantou muito menos do que a conta prometia. Em vez de " +
             "culpar a asa, os donos da oficina montaram uma caixa de madeira com um " +
             "ventilador e duas balanças feitas de lâmina de serra e raio de bicicleta. " +
             "Hoje chega um consultor de sociedade de engenharia para dizer se isso é ciência ou passatempo.",
      botao: "Entrar em 1901 ▶"
    },
    elenco: {
      halloway: { nome: "Cyrus Halloway", tag: "consultor da sociedade de engenharia", av: HALLOWAY },
      ostheim: { nome: "Marcus Ostheim", tag: "mecânico da oficina", av: OSTHEIM },
      effie: { nome: "Effie Boyd", tag: "costureira dos tecidos de asa", av: EFFIE },
      hattie: { nome: "Hattie Grissom", tag: "repórter do jornal local", av: HATTIE }
    },
    chegada: [
      "Cheiro de óleo de corrente e serragem. Ao fundo, uma caixa de madeira comprida com um ventilador na boca, e ao lado dela dois trambolhos de arame e lâmina de serra que ninguém de fora entenderia serem instrumentos.",
      "Seis evidências nesta época. Uma delas está com o mecânico, e outra nos fundos, com o consultor. Regra de sempre: colete tudo antes de concluir qualquer coisa."
    ],

    ev: {
      roda: { nome: "A roda de bicicleta no cavalete", conceito: "Medida por comparação: a razão dispensa a escala",
        texto: "Antes da caixa, em setembro, o teste foi este: uma roda de bicicleta montada na horizontal sobre o guidão, e nela, em ângulos iguais a partir do eixo, um pequeno perfil curvo e uma placa plana. Pedalando pela rua, a sustentação do perfil gira a roda para um lado e a resistência da placa para o outro; a roda para no ângulo em que os dois se igualam. Ninguém mede força nenhuma: mede-se uma RAZÃO. E a razão não bateu com a tabela publicada." },
      tunel: { nome: "A caixa de madeira e o vento de oficina", conceito: "Escoamento uniforme é requisito, não detalhe",
        texto: "Caixa de seção quadrada com cerca de dezesseis polegadas de lado e uns seis pés de comprimento, ventilador na boca movido por correia do mesmo motor a gás de um cilindro que toca as máquinas da oficina, vento entre vinte e cinco e trinta e cinco milhas por hora. Ventilador na entrada joga redemoinho para dentro: quase um mês foi gasto só nos endireitadores que deixam o escoamento estável na seção de ensaio. Uma janela em cima serve para ler o mostrador." },
      balanca_sust: { nome: "A balança de sustentação", conceito: "Comparar com referência no MESMO escoamento",
        texto: "Lâminas de serra quebradas, raios de bicicleta e sucata de aço. Ela não pesa a sustentação do modelo: equilibra a sustentação do modelo contra a resistência de placas planas de referência, dentro do mesmo vento e no mesmo instante. O que se lê é o ângulo em que o conjunto para, num mostrador. Qualquer coisa que erre o vento erra os dois lados juntos." },
      balanca_arr: { nome: "A segunda balança lê uma razão", conceito: "Grandeza adimensional: o que sai da conta",
        texto: "A outra balança devolve a razão entre o arrasto e a sustentação do MESMO modelo. Razão não pede a velocidade do ar, nem a densidade, nem o coeficiente da equação: o que estiver errado neles aparece em cima e embaixo e vai embora na divisão. É por isso que o número da caixa serve para uma asa grande, e o número absoluto não serviria." },
      smeaton: { nome: "O coeficiente pregado no quadro", conceito: "Viés: um número errado dentro da conta",
        texto: "No quadro, a equação de sustentação em uso, com o coeficiente de pressão que todo mundo aceita: 0,005. Ele multiplica tudo. Das próprias medidas de voo do planador sai um valor perto de 0,0033. Um coeficiente errado na conta não espalha resultado: empurra todos para o mesmo lado, e a repetição nunca denuncia isso." },
      planador: { nome: "O caderno do planador do verão", conceito: "Semelhança: tabela vale onde foi levantada",
        texto: "Página por página, o desempenho medido nos morros: a asa levantou perto de um terço do que a conta previa. E a tabela usada na conta foi levantada em braço giratório, para o perfil de quem a levantou, com proporção entre envergadura e corda perto de seis e meio; a asa deste planador tem proporção perto de três, e copiou a curvatura acentuada do original. A tabela não estava errada para o que ela mediu. Foi usada fora do que ela mediu." }
    },

    mapaA: {
      sala: "cap02_a",
      linhas: [
        "########################",
        "#..qq...........gg.....#",
        "#......................#",
        "#..mmm.................#",
        "#..mmm.................#",
        "#......................#",
        "#.MMMMMMM..............#",
        "#......................#",
        "#...............mmm....#",
        "#......................p",
        "#..gg..................#",
        "########################"
      ],
      legenda: {
        ".": { tile: "terra" }, "#": { tile: "parede_tijolo", solido: true },
        m: { tile: "mesa", solido: true },
        M: { tile: "maquina", solido: true },
        q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 11, y: 9 },
      local: "🚲 Oficina de bicicletas · Dayton · outubro de 1901",
      luz: { cor: "#ffd9ae", alpha: 0.14 },
      pontos: [
        { x: 3, y: 1, id: "smeaton", rotulo: "Quadro com a equação" },
        { x: 2, y: 6, id: "tunel", rotulo: "Ventilador e boca do túnel" },
        { x: 6, y: 6, id: "balanca_sust", rotulo: "Janela do túnel" },
        { x: 3, y: 10, id: "roda", rotulo: "Bicicleta no cavalete" },
        { x: 23, y: 9, id: "porta_fundos", rotulo: "Fundos da oficina" }
      ],
      npcs: [
        { x: 17, y: 7, id: "ostheim", nome: "Marcus Ostheim", avatar: OSTHEIM, dir: 0 },
        { x: 6, y: 4, id: "effie", nome: "Effie Boyd", avatar: EFFIE, dir: 0 },
        { x: 12, y: 2, id: "hattie", nome: "Hattie Grissom", avatar: HATTIE, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap02_b",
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
        ".": { tile: "terra" }, "#": { tile: "parede_tijolo", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 6, y: 5 },
      local: "📐 Fundos da oficina · as tabelas sobre a mesa",
      luz: { cor: "#ffe4bd", alpha: 0.12 },
      pontos: [
        { x: 9, y: 4, id: "planador", rotulo: "Caderno do planador" },
        { x: 6, y: 6, id: "porta_loja", rotulo: "Voltar à oficina" }
      ],
      npcs: [
        { x: 4, y: 2, id: "halloway", nome: "Cyrus Halloway", avatar: HALLOWAY, dir: 0 }
      ]
    },
    portas: { porta_fundos: "B", porta_loja: "A" },

    achados: {
      roda: {
        ev: "roda",
        falas: ["Numa bicicleta encostada no cavalete, ainda montada, uma roda presa na horizontal sobre o guidão. Nela, em ângulos iguais a partir do eixo, um perfil curvo pequeno e uma placa plana.",
                "O eixo tem marcas de giz: os ângulos em que a roda parou, viagem por viagem, subindo a rua.",
                "Não há balança nenhuma neste arranjo. O que ele entrega é o ângulo em que a sustentação de um empata com a resistência do outro."],
        prof: "Repare no que ele NÃO precisa saber: a velocidade da bicicleta, o vento do dia, a densidade do ar. Comparação simultânea entre duas coisas no mesmo escoamento devolve uma razão, e razão sobrevive à ignorância sobre a escala. Isso vai voltar duas vezes neste capítulo."
      },
      tunel: {
        bancada: {
          titulo: "De onde vem o redemoinho", conceito: "Escoamento uniforme no túnel de vento", aviso: "Réplica moderna de museu, e não a caixa original.", refs: ["Aula 02", "Foto: MLWatts, CC BY-SA 3.0, Wikimedia Commons"],
          etapas: [
            { tipo: "marcar", img: "tunel_wright.webp", larg: [1200, 700], descr: "Túnel de vento de madeira sobre cavaletes, com uma hélice dentro de um cone de chapa numa das pontas", alt: "Réplica de um túnel de vento de madeira",
              instrucao: "Marque a peça que empurra o ar e também o faz girar.",
              pista: "ela tem pás e fica na boca do túnel.", fora: "Aí não passa o vento do ensaio.",
              regioes: [
                { id: "helice", x: 230, y: 165, r: 72, nome: "Hélice", certo: true, retorno: "Isso. A hélice empurra o ar e o faz rodar. Quem sopra na entrada manda esse giro para o modelo." },
                { id: "duto", x: 705, y: 140, l: 500, a: 240, nome: "Caixa de madeira", retorno: "Aqui o ar passa reto pelo modelo, se já chegar reto. O giro nasce antes." },
                { id: "cone", x: 365, y: 170, l: 130, a: 220, nome: "Cone de chapa", retorno: "O cone só conduz o ar. Ele não tem nada que gire." },
                { id: "coluna", x: 195, y: 470, l: 110, a: 340, nome: "Coluna de apoio", retorno: "A coluna segura a hélice. Suba um pouco." }
              ] },
            { tipo: "escolher", instrucao: "Eles gastaram quase um mês em grades para endireitar o vento. Por que não corrigir na conta, depois?",
              pista: "o giro do vento é sempre igual, em qualquer ponto e em qualquer dia?",
              opcoes: [
                { t: "Porque o vento irregular muda de um ponto a outro, e uma correção só não serve para todos", certo: true, retorno: "Isso. Seria preciso medir o vento em cada ponto. É melhor pedir vento uniforme desde o projeto." },
                { t: "Porque as grades deixam o vento mais forte", retorno: "Ao contrário: elas tiram um pouco de força. O que dão é um vento igual em toda a seção." },
                { t: "Porque a média do vento na caixa já corrige o efeito", retorno: "O modelo sente o vento de onde ele está, e não a média da caixa." }
              ] }
          ],
          registro: function () { return "A hélice na entrada faz o ar rodar. O vento reto é requisito da bancada, resolvido antes do primeiro ensaio."; }
        },
        ev: "tunel",
        falas: ["A caixa é de madeira, seção quadrada de cerca de dezesseis polegadas de lado, uns seis pés de comprimento. Na boca, um ventilador ligado por correia ao eixo que atravessa a oficina, vindo do motor a gás de um cilindro que também toca o torno.",
                "Logo depois do ventilador, dois estágios de endireitadores. O mecânico diz, sem orgulho nenhum, que passaram quase um mês só nisso.",
                "O vento medido na seção fica entre vinte e cinco e trinta e cinco milhas por hora. Em cima, uma janela para ler o mostrador de dentro."],
        prof: "Quase um mês de oficina para que o escoamento chegue estável ao modelo. Ventilador na entrada joga o próprio redemoinho para dentro, e sem endireitador o instrumento mede a bagunça do ventilador. Essa é a diferença entre uma bancada e uma caixa com vento."
      },
      balanca_sust: {
        ev: "balanca_sust", requer: "tunel",
        trava: ["Antes de espiar o instrumento, entenda o vento em que ele trabalha. Comece pela boca do túnel."],
        falas: ["Pela janela de cima: dois travessões rígidos ligados por eixos verticais, tudo em lâmina de serra quebrada e raio de bicicleta. Em cima, o modelo de asa, recortado e soldado em chapa fina.",
                "Embaixo, placas planas de referência recebendo o mesmo vento ao mesmo tempo. O conjunto gira até que a sustentação de cima empate com a resistência de baixo, e um ponteiro marca o ângulo num mostrador.",
                "Não há mola calibrada, não há peso pendurado, não há leitura em libras."],
        prof: "Isto é uma balança de comparação, não de pesagem. Se o vento cair, cai dos dois lados; se a densidade mudar, muda dos dois lados. O erro que atacaria uma medida absoluta some antes de virar número. Guarde para quando ele disser que você não sabe a velocidade do ar."
      },
      ostheim: {
        bancada: {
          titulo: "Por que ler uma razão", conceito: "Grandeza adimensional", quando: "depois", aviso: "Conta de treino: 10% a mais na velocidade, com os coeficientes da asa sem mudar.", refs: ["Aula 02"],
          etapas: [
            { tipo: "prever", instrucao: "O vento da caixa saiu 10% mais rápido do que se pensava. A sustentação do modelo fica quanto maior?",
              opcoes: [ { t: "10%", volta: "A força vai com o quadrado da velocidade." }, { t: "21%", certo: true }, { t: "nada", volta: "A velocidade entra na conta, e ao quadrado." } ], depois: "A força vai com o quadrado da velocidade: 1,1 × 1,1 = 1,21." },
            { tipo: "escolher", instrucao: "E a razão entre o arrasto e a sustentação do mesmo modelo?",
              pista: "as duas forças sentem o mesmo vento.",
              opcoes: [
                { t: "Também sobe 21%", retorno: "Sobe em cima e embaixo da fração. O que acontece com a divisão?" },
                { t: "Sobe 10%, junto com a velocidade", retorno: "As duas forças crescem do mesmo tanto. A divisão não guarda nenhuma parte." },
                { t: "Não muda: o vento sai na divisão", certo: true, retorno: "Isso. O erro do vento entra igual nas duas forças e some. Por isso a balança lê uma razão." }
              ] }
          ],
          registro: function () { return "Vento 10% mais rápido aumenta a força em 21%. Com coeficientes constantes, a razão entre arrasto e sustentação não muda."; }
        },
        ev: "balanca_arr",
        falas: [{ q: "ostheim", t: "Essa aí é a outra. Eu cortei as lâminas e soldei os modelos, os desenhos são deles. Essa não dá sustentação: dá a razão entre o que o modelo arrasta e o que ele levanta." },
                { q: "ostheim", t: "Perguntei para que serve um número sem unidade. Me responderam que é justamente por não ter unidade que ele serve: o que a gente não sabe do vento aparece em cima e embaixo e some na divisão." },
                { q: "ostheim", t: "Eu não entendi na hora. Entendi quando eles pegaram o número da caixa e acertaram o que ia acontecer com a asa grande." }],
        prof: "O mecânico acabou de te explicar análise dimensional sem usar o nome. Grandeza adimensional é o que atravessa a escala: é ela que permite ensaiar pequeno e decidir grande. A Aula 02 chama isso de semelhança."
      },
      smeaton: {
        bancada: {
          titulo: "Um erro sempre para o mesmo lado", conceito: "Erro sistemático e dispersão", quando: "depois", aviso: "Barras em décimos de milésimo.", refs: ["Aula 01", "Aula 02"],
          etapas: [
            { tipo: "escolher", desenho: function () { return w.Bancada.barras({ alt: "Coeficiente em uso e coeficiente medido em voo", max: 60, un: "", itens: [{ t: "em uso", v: 50 }, { t: "medido", v: 33 }] }); },
              instrucao: "A equação usa 0,0050, e o voo dá 0,0033. Por causa desse fator, a sustentação prevista sai:",
              pista: "divida 50 por 33.",
              opcoes: [
                { t: "cerca de 50% maior que com 0,0033", certo: true, retorno: "Isso. E o planador ergueu só um terço do previsto: sobra erro. A tabela também foi usada fora do lugar." },
                { t: "cerca de 50% menor que com 0,0033", retorno: "O número em uso é maior. Ele infla a previsão." },
                { t: "certa em média, porque os erros se compensam", retorno: "Nada compensa: o mesmo número errado entra em todas as contas." }
              ] },
            { tipo: "escolher", instrucao: "O que mostraria esse erro?",
              pista: "a conta errada dá sempre o mesmo resultado.",
              opcoes: [
                { t: "Repetir a conta com vinte perfis diferentes", retorno: "Os vinte sairiam inflados do mesmo tanto." },
                { t: "Fazer a conta com mais casas decimais", retorno: "Mais casas num número errado dão um erro mais detalhado." },
                { t: "Comparar a previsão com uma força medida em voo", certo: true, retorno: "Isso. Só uma medida que não use o coeficiente pode denunciá-lo." }
              ] }
          ],
          registro: function () { return "O coeficiente em uso infla toda previsão em cerca de 50%. Repetir não mostra: só a comparação com uma medida independente."; }
        },
        ev: "smeaton",
        falas: ["Pregada no quadro, a equação de sustentação como todo mundo a escreve, e no meio dela um coeficiente de pressão com o valor que todo mundo aceita: 0,005.",
                "A giz, ao lado, a mesma conta refeita a partir do desempenho medido do planador. O número que fecha as contas é outro, perto de 0,0033.",
                "Alguém circulou o 0,005 e escreveu ao lado, sem exclamação nenhuma: 'entra multiplicando'."],
        prof: "Aí está o viés, no lugar mais educado possível: dentro da constante. Um coeficiente errado na equação empurra TODAS as previsões para o mesmo lado, e nenhuma repetição de ensaio denuncia isso, porque repetição só mede dispersão. Um erro sistemático só se acha por outro caminho."
      },
      effie: {
        falas: [{ q: "effie", t: "Eu costuro o tecido das asas. Aprendi a cortar no viés porque com o fio reto a asa amassa no primeiro vento, e ninguém me ensinou isso: eu estraguei duas." },
                { q: "effie", t: "Eles são assim também. Não discutem se a tabela está certa: montam um troço e olham." }]
      },
      hattie: {
        falas: [{ q: "hattie", t: "Vim escrever sobre 'os mecânicos que brincam de pássaro'. Meu editor quer essa manchete e eu vou ter de entregar." },
                { q: "hattie", t: "Só que passei a tarde aqui, e a pergunta que ninguém faz é boa demais: por que a asa levantou um terço do previsto, e não metade, e não nada? Um terço é regular demais para ser azar." }]
      },
      planador: {
        ev: "planador",
        falas: ["Sobre a mesa dos fundos, o caderno do verão, aberto: ângulo por ângulo, o que a asa levantou nos morros contra o que a conta prometia. A coluna da direita fica teimosamente perto de um terço da esquerda.",
                "Encostado nele, o volume com a tabela publicada. Na abertura, a descrição do ensaio: braço giratório, o perfil do próprio autor, proporção entre envergadura e corda perto de seis e meio.",
                "No canto da página, a lápis, a conta do planador: proporção perto de três, e a mesma curvatura acentuada copiada do original."],
        prof: "Um terço, sempre. Erro que se repete com regularidade é o retrato do erro sistemático. E olhe a origem: a tabela foi levantada num aparelho, para um perfil, numa proporção de asa. Usá-la noutra proporção não é ler mal a tabela, é sair do domínio em que ela vale. A Aula 02 inteira mora nessa frase."
      }
    },

    decisor: { npc: "halloway", elenco: "halloway", cargo: "consultor da sociedade de engenharia" },
    gate: {
      incompleto: "O senhor vem me dizer que a literatura está errada com {n} de {total} anotações? Eu vim de trem para avaliar um aparelho, não para ouvir opinião de fundo de oficina. Volte com o levantamento inteiro.",
      pedeLaudo: "Seis. Está bem, o senhor foi metódico, o que já é raro. Antes do sermão, organize: o que essa caixa MEDE, onde ela MENTE e o que a VALIDA. Se as três fecharem, eu escuto o pedido.",
      posLaudo: "Razões... comparação com referência... e um coeficiente errado dentro da minha própria equação. Continue. Mas eu vou brigar com cada frase, porque é o meu nome que assina o parecer."
    },
    laudo: {
      retornos: {
        modo: { 1: "As balanças não leem libras. Elas comparam forças no mesmo vento.", 2: "A janela serve para ler o mostrador. O vento foi endireitado, e não mapeado." },
        mecanismo: { 0: "Redemoinho espalha os valores. O planador errou sempre para o mesmo lado.", 2: "Erro de leitura cai para os dois lados. Este cai sempre para um." },
        causa: { 0: "A média de vinte medidas erradas continua errada. Falta uma referência.", 2: "A tabela é boa para o perfil de quem a fez. Esta asa é outra." }
      },
      modo: ["Razões: a sustentação do modelo contra placas de referência, e o arrasto contra a sustentação do mesmo modelo",
             "A força de sustentação absoluta, em libras, de cada um dos perfis ensaiados na caixa, ângulo por ângulo",
             "A velocidade do vento dentro da caixa em cada ponto da seção de ensaio, com precisão melhor que uma milha por hora"],
      mecanismo: ["O ventilador na entrada joga redemoinho na seção de ensaio, e por isso os resultados dispersam de um ensaio para o outro",
                  "Um coeficiente errado na equação, e uma tabela usada fora da proporção de asa em que foi levantada, empurram tudo para o mesmo lado",
                  "A oficina é barulhenta e cheia de gente, e o operador erra a leitura do ponteiro no mostrador"],
      causa: ["Repetir cada perfil vinte vezes na caixa e publicar a média com o desvio, que é o que a boa prática pede",
              "Comparar contra referência no mesmo escoamento, ler razões que não dependem da velocidade e fechar contra o voo real",
              "Confiar na tabela publicada, que foi levantada por quem voou de verdade e vem citada em toda a Europa há anos"],
      corretas: { modo: 0, mecanismo: 1, causa: 1 }
    },

    objecoes: [
      { texto: "As tabelas que o senhor quer refazer são de quem voou de verdade, e estão publicadas há anos, citadas em toda a Europa. Se o planador de vocês não levantou, o problema é o planador.",
        errado: "Autoridade não é argumento, e 'o planador é ruim' é hipótese. Qual evidência mostra que o erro é REGULAR, e qual mostra que ele já aparecia antes de existir caixa nenhuma?",
        respostas: [
          { ev: "planador", ganho: 20,
            reacao: "Um terço em todos os ângulos... Asa mal feita erra torto, para mais num ângulo e para menos noutro. Isso aqui erra reto. Continue." },
          { ev: "roda", ganho: 15,
            reacao: "E antes da caixa, numa roda de bicicleta na rua, já dava a mesma discordância. Então não é a caixa que está inventando o problema." }
        ] },
      { texto: "Uma caixa de madeira com um ventilador de oficina não é o céu. Vento de ventilador é redemoinho. O que sai daí não vale para uma asa de tamanho real.",
        errado: "A objeção é sobre a QUALIDADE do escoamento e sobre o que o instrumento lê. Há uma evidência para cada metade.",
        respostas: [
          { ev: "tunel", ganho: 20,
            reacao: "Quase um mês só de endireitadores? ...Confesso que eu esperava ouvir 'ligamos o ventilador e medimos'. Isso muda a minha impressão do lugar." },
          { ev: "balanca_sust", ganho: 15,
            reacao: "E o instrumento não pesa nada: compara modelo e placa no mesmo instante, no mesmo vento. Está bem. Continue." }
        ] },
      { texto: "Ainda que a caixa preste: o senhor não sabe a velocidade do ar dela com exatidão nenhuma, e sem velocidade não há coeficiente. Os seus números carregam o mesmo defeito que o senhor aponta nos meus.",
        errado: "Essa é a objeção que decide o capítulo. Uma evidência mostra por que a velocidade sai da conta; a outra mostra qual número está de fato errado, e é o seu.",
        respostas: [
          { ev: "balanca_arr", ganho: 20,
            reacao: "Razão entre duas forças no mesmo escoamento... a velocidade aparece em cima e embaixo e vai embora. Eu passei quinze anos exigindo anemômetro melhor para resolver isso." },
          { ev: "smeaton", ganho: 15,
            reacao: "E o coeficiente da minha própria equação está errado por um fator perto de um e meio. Isso não é um detalhe de oficina, isso é a metade do meu ofício. Eu levo as tabelas novas ao conselho." }
        ] }
    ],

    vitoria: {
      alternativa: "Halloway leva ao conselho da sociedade um parecer em três linhas: o coeficiente de pressão em uso está errado e precisa ser remedido; as tabelas de sustentação publicadas valem para o perfil e a proporção de asa em que foram levantadas, e a proporção passa a ser declarada junto com toda tabela; e ensaio de modelo reduzido passa a ser aceito quando o instrumento mede RAZÕES contra referência no mesmo escoamento. A oficina recebe o pedido de publicar as tabelas medidas na caixa.",
      real: "Na nossa linha do tempo o parecer não foi pedido a ninguém: os donos da oficina, Wilbur e Orville Wright, fizeram o trabalho por conta própria entre setembro e dezembro de 1901, em Dayton. Construíram a caixa de madeira com o ventilador na boca, gastaram quase um mês nos endireitadores de fluxo, e mediram entre cem e duzentas superfícies, estudando em detalhe cerca de trinta. As duas balanças, feitas de lâmina de serra e raio de bicicleta, liam comparações e razões, e não forças: por isso os resultados sobreviveram à ignorância sobre a velocidade exata do vento. Concluíram que o coeficiente de pressão de Smeaton, aceito como 0,005, estava errado, e adotaram um valor perto de 0,0033; e entenderam que a tabela publicada que vinham usando fora levantada em braço giratório, para outro perfil e para uma proporção de asa perto de seis e meio, enquanto as asas deles tinham proporção perto de três. Com as próprias tabelas projetaram o planador de 1902, de asa mais alongada e curvatura mais suave, e ele voou como as tabelas previram.",
      refs: ["CULICK, F. E. C. (2003), The Wright Brothers: first aeronautical engineers and test pilots, AIAA Journal 41(6):985-1006",
             "BUCKINGHAM, E. (1914), On physically similar systems, Physical Review 4(4):345-376",
             "National Museum of the USAF, Wright Brothers 1901 Wind Tunnel (ficha do aparelho: 16 × 16 pol × 6 pés, 25 a 35 mi/h, ventilador por correia)",
             "Referências da Aula 02 do pack"]
    },
    derrota: {
      real: "LINHA ALTERNATIVA: Halloway escreve que o aparelho é engenhoso e o método, amador, e recomenda que a sociedade continue com as tabelas publicadas. A caixa vira curiosidade de oficina, o coeficiente errado segue multiplicando toda previsão de sustentação da década, e cada projetista que usar a tabela fora da proporção em que ela foi levantada vai culpar a própria asa. Erro sistemático sobrevive exatamente assim: dentro de um número que ninguém questiona porque está publicado. O QUE DE FATO ACONTECEU: entre setembro e dezembro de 1901, em Dayton, os irmãos Wilbur e Orville Wright construíram o túnel e as duas balanças, ensaiaram entre cem e duzentas superfícies, estudaram cerca de trinta em detalhe, trocaram o coeficiente de Smeaton de 0,005 por um valor perto de 0,0033 e descobriram que a tabela publicada valia para outro perfil e outra proporção de asa. Com as tabelas próprias projetaram o planador de 1902, que voou como o previsto. Você sabia, e saber não bastou.",
      refs: ["CULICK, F. E. C. (2003), AIAA Journal 41(6):985-1006",
             "National Museum of the USAF, Wright Brothers 1901 Wind Tunnel"],
      dica: "Halloway não é obtuso, é responsável por um parecer assinado. Cada objeção tem duas evidências, e a ordem importa: contra a autoridade da tabela, a regularidade do erro; contra a caixa, o escoamento e o instrumento; contra a velocidade do ar, a razão adimensional e o coeficiente que ele mesmo usa."
    }
  });
})(window);
