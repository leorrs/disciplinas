/* ============================================================
   Chrono Bancada, conteudo_cap12.js
   Capítulo 12 (Aula 12): oficina de máquinas de uma
   universidade, 2011. Segurança, NR-12 e apreciação de risco.
   Missão: convencer o responsável pela oficina a INSTALAR
   intertravamento e bloqueio, PROIBIR o trabalho solitário
   noturno e EXIGIR treinamento antes do acesso.

   Tom sóbrio, por decisão do professor. A vítima do acidente
   real NÃO é nomeada, não há descrição de ferimento, e o que o
   epílogo afirma vem da investigação oficial da agência federal
   de segurança do trabalho, citada ali. Os NPCs são fictícios
   representativos e a cena se passa ANTES de qualquer acidente:
   o capítulo é sobre a decisão que ainda cabe.

   Fatos usados: a máquina não tinha proteção física, não havia
   parada de emergência ao alcance do posto nem equipamento de
   proteção; as inspeções internas da universidade não tratavam
   de proteção de máquinas; não havia regras afixadas nem avisos;
   os estudantes recebiam código de acesso de 24 horas depois de
   uma aula introdutória curta; entre as recomendações da
   investigação estavam um programa formal de treinamento
   conforme a norma nacional aplicável e a proibição de trabalhar
   sozinho; a universidade contestou a jurisdição da agência; e
   novos padrões de segurança foram adotados depois. O artigo da
   Aula 12 (Chinniah, Safety Science 75, 2015) analisa acidentes
   graves com partes móveis de máquinas e é a base empírica da
   hierarquia de medidas usada no laudo.
   ============================================================ */
(function (w) {
  "use strict";

  var QUINTELA = { sprite: "pb_quintela", corpo: "A", pele: 2, cabelo: { estilo: 0, cor: 7 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var NADIR = { sprite: "pb_nadir_aguiar", corpo: "B", pele: 4, cabelo: { estilo: 8, cor: 0 }, mobilidade: "pe", roupa: "uniforme" };
  var DULCE = { sprite: "pb_dulce", corpo: "B", pele: 3, cabelo: { estilo: 2, cor: 3 }, mobilidade: "pe", roupa: "macacao", oculos: true };
  var PONTES = { sprite: "pb_pontes", corpo: "A", pele: 5, cabelo: { estilo: 1, cor: 0 }, mobilidade: "cadeira", roupa: "uniforme" };

  w.Capitulo.montar({
    id: "cap12", aula: 12,
    titulo: "Capítulo 12: a luz acesa às duas da manhã",
    epoca: "Oficina de máquinas de uma universidade · 2011",
    conceitoChave: "apreciação de risco, proteção, intertravamento e bloqueio",
    viagem: { ano: 2011, lugar: "OFICINA DA UNIVERSIDADE",
              detalhe: "2011 · a oficina de máquinas do campus, madrugada de semana" },
    kit: "Cadeado de bloqueio",
    cartao: {
      titulo: "OFICINA DA UNIVERSIDADE",
      sub: "2011 · madrugada, e a oficina está aberta",
      texto: "A porta abre com um código que todo mundo tem. O torno está ligado e não há " +
             "nenhuma proteção entre a peça em rotação e quem opera. Não há ninguém mais no " +
             "prédio. Nada disso é ilegal por descuido de uma pessoa: é o arranjo normal " +
             "desta oficina, e ninguém nunca fez a apreciação de risco dela.",
      botao: "Entrar em 2011 ▶"
    },
    elenco: {
      quintela: { nome: "Sr. Ademar Quintela", tag: "responsável pela oficina", av: QUINTELA },
      nadir: { nome: "Nadir Aguiar", tag: "aluna de iniciação científica", av: NADIR },
      dulce: { nome: "Dulce Marroquim", tag: "técnica da oficina", av: DULCE },
      pontes: { nome: "Sérgio Pontes", tag: "segurança do trabalho do campus", av: PONTES }
    },
    chegada: [
      "Cheiro de óleo de corte e luz fria. Duas da manhã, e a oficina está aberta e em uso. Nenhuma regra afixada na parede, nenhum aviso, nenhum telefone de emergência à vista.",
      "Seis evidências nesta época. Uma está com quem usa a oficina de madrugada, e duas ficam na sala do responsável."
    ],

    ev: {
      torno: { nome: "O torno com a peça exposta", conceito: "Perigo é característica, risco é o arranjo",
        texto: "A máquina gira a peça presa na placa e avança a ferramenta contra ela. A peça em rotação fica exposta de frente para quem opera, a menos de um braço de distância, sem nada entre as duas coisas. Perigo é a característica da máquina, e ela não é eliminável num torno: o risco é o que este ARRANJO faz com esse perigo. Cabelo solto, manga, luva e cordão perto de peça em rotação é a combinação que a literatura de acidentes com partes móveis registra com mais frequência." },
      guarda: { nome: "A proteção que veio na caixa", conceito: "Proteção fixa, móvel e intertravada",
        texto: "Na prateleira, ainda na embalagem do fabricante, a proteção móvel que veio com a máquina. Ela nunca foi instalada, porque atrapalha a medida da peça entre passes. É exatamente para isso que existe o intertravamento: a proteção fechada permite o giro, a proteção aberta corta o comando do eixo-árvore. E a parada de emergência da máquina fica do outro lado dela, fora do alcance de quem opera. Parada que não se alcança do posto não é parada de emergência, é botão." },
      bloqueio: { nome: "O quadro de energia sem cadeado", conceito: "Bloqueio e etiquetagem",
        texto: "No quadro de energia da oficina, os disjuntores das máquinas, sem nenhum dispositivo de bloqueio e sem etiqueta. Trocar a placa, limpar o cavaco ou ajustar a ferramenta com a máquina apenas desligada no botão deixa a energia disponível a um gesto de distância, e basta alguém religar sem saber que há mão dentro da máquina. Bloqueio físico com cadeado individual e etiqueta com nome existe para que a máquina não possa ser reenergizada por outra pessoa, e não para lembrar que ela está parada." },
      acesso: { nome: "O código de 24 horas e a aula de duas", conceito: "Autorização não é qualificação",
        texto: "Quem faz a aula introdutória da oficina recebe o código da porta, e o código vale 24 horas por dia, todos os dias. Não existe registro de quem está qualificado em qual máquina, não existe prova prática, não existe validade. A aula dura umas duas horas e mostra o torno funcionando. Autorizar o acesso e qualificar para a máquina viraram a mesma coisa, e a diferença aparece quando alguém está sozinho às duas da manhã com um problema que a aula não cobriu." },
      apreciacao: { nome: "A apreciação de risco que não existe", conceito: "Estimar antes de decidir",
        texto: "Na sala do responsável, a pasta de segurança da oficina: lista de compra de óculos, protetor auricular e avental, e mais nada. Não há apreciação de risco de máquina nenhuma. A apreciação pede três estimativas por perigo, gravidade do dano possível, frequência e duração da exposição, e possibilidade de evitar ou limitar o dano, e a hierarquia manda eliminar ou reduzir na fonte, depois proteger, depois avisar e treinar, e só então equipar. Esta oficina começa a lista pelo último item." },
      inspecao: { nome: "As inspeções que não olhavam a máquina", conceito: "Conferir o prédio não é conferir o posto",
        texto: "As inspeções internas do campus acontecem e são registradas: extintor, saída, ligação elétrica aparente, produto químico armazenado. Nenhum item da lista trata de proteção de máquina, e por isso nenhuma inspeção jamais olhou o ponto onde a ferramenta encontra a peça. O registro fica cheio de conformidades verdadeiras sobre o prédio enquanto o posto de trabalho, que é onde o dano acontece, nunca entrou na conta. Verde que não mediu também existe em segurança." }
    },

    mapaA: {
      sala: "cap12_a",
      linhas: [
        "########################",
        "#..Sss.........Sss.....#",
        "#......................#",
        "#....MM.......MM.......#",
        "#......................#",
        "#.Bbb..........Bbb.....#",
        "#......................#",
        "#..c...............gg..#",
        "#......................p",
        "########################"
      ],
      legenda: {
        ".": { tile: "piso_epoxi" }, "#": { tile: "parede_tijolo", solido: true },
        B: { tile: "piso_epoxi", solido: true, obj: "bancada" },
        b: { tile: "piso_epoxi", solido: true },
        S: { tile: "piso_epoxi", solido: true, obj: "prateleira" },
        s: { tile: "piso_epoxi", solido: true },
        M: { tile: "maquina", solido: true },
        c: { tile: "console", solido: true },
        g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 11, y: 6 },
      local: "🔩 Oficina de máquinas · madrugada · 2011",
      luz: { cor: "#c9d6e0", alpha: 0.16 },
      pontos: [
        { x: 5, y: 3, id: "torno", rotulo: "O torno ligado" },
        { x: 16, y: 1, id: "guarda", rotulo: "Prateleira da proteção" },
        { x: 3, y: 7, id: "bloqueio", rotulo: "Quadro de energia" },
        { x: 23, y: 8, id: "porta_sala", rotulo: "Sala do responsável" }
      ],
      npcs: [
        { x: 10, y: 4, id: "nadir", nome: "Nadir Aguiar", avatar: NADIR, dir: 0 },
        { x: 19, y: 6, id: "dulce", nome: "Dulce Marroquim", avatar: DULCE, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap12_b",
      linhas: [
        "##################",
        "#..qq..........gg#",
        "#................#",
        "#.....mmmmmm.....#",
        "#.....mmmmmm.....#",
        "#..Sss...........#",
        "#................#",
        "#........p.......#",
        "##################"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        S: { tile: "chao_lab", solido: true, obj: "prateleira" },
        s: { tile: "chao_lab", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 9, y: 6 },
      local: "🗂️ Sala do responsável pela oficina",
      luz: { cor: "#ffe8c4", alpha: 0.10 },
      pontos: [
        { x: 3, y: 1, id: "apreciacao", rotulo: "Pasta de segurança da oficina" },
        { x: 9, y: 7, id: "porta_oficina", rotulo: "Voltar à oficina" }
      ],
      npcs: [
        { x: 13, y: 2, id: "pontes", nome: "Sérgio Pontes", avatar: PONTES, dir: 0 },
        { x: 4, y: 6, id: "quintela", nome: "Sr. Ademar Quintela", avatar: QUINTELA, dir: 0 }
      ]
    },
    portas: { porta_sala: "B", porta_oficina: "A" },

    achados: {
      torno: {
        bancada: {
          titulo: "A energia de uma peça girando", conceito: "Perigo e risco", quando: "depois", aviso: "Rotor do exemplo da Aula 12, e não o torno do caso.", refs: ["Aula 12"],
          etapas: [
            { tipo: "prever", instrucao: "Um rotor guarda 10 J. Se a rotação cair à metade, quanta energia sobra?",
              opcoes: [ { t: "5 J, a metade", volta: "A energia vai com o quadrado da rotação." }, { t: "2,5 J, um quarto", certo: true }, { t: "10 J, a mesma", volta: "Menos rotação, menos energia guardada." } ], depois: "A energia vai com o quadrado da rotação. Baixar a rotação já é uma medida de projeto." },
            { tipo: "escolher", instrucao: "Todo torno gira a peça. Esse perigo não se elimina. O que o projeto pode mudar?",
              pista: "perigo é da máquina. Risco é do arranjo.",
              opcoes: [
                { t: "Nada: torno é perigoso, e pronto", retorno: "O perigo fica. O risco depende de quem alcança a peça, e isso se projeta." },
                { t: "Só o cuidado de quem opera", retorno: "Cuidado falha às duas da manhã. O arranjo não pode depender só dele." },
                { t: "A chance de alguém tocar a peça em movimento", certo: true, retorno: "Isso. Proteção, distância e parada mudam o risco sem mudar a máquina." }
              ] }
          ],
          registro: function () { return "Metade da rotação deixa um quarto da energia. O perigo é da máquina; o risco é do arranjo, e se projeta."; }
        },
        ev: "torno",
        falas: ["O torno está ligado. A peça gira presa na placa e a ferramenta avança contra ela.",
                "A peça em rotação fica exposta de frente para quem opera, a menos de um braço de distância, e não há nada entre as duas coisas.",
                "Sobre a bancada ao lado, uma caneca ainda morna e um caderno aberto. Quem está aqui não vai sair tão cedo."],
        prof: "Separe duas palavras que a conversa comum mistura. PERIGO é a característica da máquina, e num torno ele não é eliminável: a peça precisa girar exposta para ser usinada. RISCO é o que este arranjo faz com esse perigo. Quem confunde as duas coisas conclui que não há o que fazer, e não é verdade: há muito o que fazer sobre o arranjo."
      },
      guarda: {
        bancada: {
          titulo: "A distância que protege", conceito: "Distância de segurança", quando: "depois", aviso: "Valores didáticos da Aula 12. Num projeto real, usam-se os da norma e o tempo de parada medido.", refs: ["Aula 12"],
          etapas: [
            { tipo: "prever", instrucao: "Sensor 20 ms, lógica 30 ms, freio 150 ms. Cortar pela metade o tempo de qual deles aproxima mais a cortina de luz?",
              opcoes: [ { t: "Do sensor", volta: "Ele é só 10% do tempo." }, { t: "Do freio", certo: true }, { t: "Da lógica", volta: "Ela é só 15% do tempo." } ], depois: "O freio é 75% do tempo. É ele que manda na distância." },
            { tipo: "regua", varia: { instrucao: "Em outra máquina, a cortina só cabe a 200 mm. Qual é o maior tempo de freio aceitável?", pista: "dos 200 mm, tire a folga de 80 e os 50 mm que a mão anda durante o sensor e a lógica.", aceita: [70, 70], alvo: 70, linha: [200, "espaço que há: 200 mm"], antes: "Protege. Ache o maior tempo que ainda protege.", depois: "A distância que há já não cobre a parada com a folga.", certo: "70 ms. Cada 30 mm a menos de espaço exige 30 ms a menos de freio." }, instrucao: "A cortina só cabe a 230 mm da peça. A mão anda 1 mm por ms, e soma-se uma folga de 80 mm. Qual é o maior tempo de freio aceitável?",
              pista: "dos 230 mm, tire a folga de 80 e os 50 mm que a mão anda durante o sensor e a lógica.", rotulo: "Tempo do freio", un: "ms", min: 40, max: 240, passo: 10, inicio: 150, casas: 0, aceita: [100, 100], alvo: 100,
              leitura: function (t) { return "freio de " + w.Bancada.num(t) + " ms → cortina a " + w.Bancada.num(130 + t) + " mm"; },
              desenhar: function (t) { return w.Bancada.grafico({ x: [40, 240], y: [100, 400], mx: [40, 80, 120, 160, 200, 240], my: [100, 200, 300, 400], ex: "tempo do freio (ms)", ey: "distância mínima (mm)",
                f: function (v) { return 130 + v; }, v: t, linhas: [{ y: 230, t: "espaço que há: 230 mm" }], alt: "Distância mínima da cortina por tempo de freio", leitura: this.leitura(t) }); },
              retorno: function (t) { return t > 100 ? "A distância que há já não cobre o tempo de parada com a folga." : "Protege. Ache o maior tempo que ainda protege."; },
              certo: function () { return "100 ms. O freio gasta com o uso: meça o tempo de parada de novo a cada manutenção."; } }
          ],
          registro: function () { return "A distância da proteção sai do tempo total de parada, e o freio manda nele. Freio gasto deixa a cortina no lugar errado."; }
        },
        ev: "guarda", requer: "torno",
        trava: ["Antes de discutir a proteção, olhe a máquina que ela protegeria. Vá ao torno."],
        falas: ["Na prateleira, ainda na embalagem do fabricante, a proteção móvel que veio com a máquina.",
                "Ela nunca foi instalada. A explicação que todo mundo repete é que ela atrapalha medir a peça entre passes.",
                "E a parada de emergência fica do outro lado da máquina, fora do alcance de quem está no posto de operação."],
        prof: "A queixa deles é legítima, e a resposta para ela tem nome: INTERTRAVAMENTO. Proteção fechada libera o giro, proteção aberta corta o comando do eixo-árvore, e medir a peça deixa de exigir escolha entre segurança e trabalho. E anote a segunda parte: parada que não se alcança do posto não é parada de emergência, é botão."
      },
      bloqueio: {
        bancada: {
          titulo: "Mão dentro da máquina", conceito: "Bloqueio e etiquetagem", aviso: "Situação de treino. Na oficina, vale o procedimento escrito, com todas as fontes de energia da máquina.", refs: ["Aula 12"],
          etapas: [
            { tipo: "escolher", instrucao: "Você vai trocar a placa do torno, com a mão dentro da máquina. Qual medida impede que alguém a religue?",
              pista: "quem pode religar, e o que o impede?",
              opcoes: [
                { t: "O botão de desligar", retorno: "Qualquer um aperta o de ligar, sem saber que você está ali." },
                { t: "Um aviso preso na máquina", retorno: "Aviso se lê ou não se lê. Ele não segura o disjuntor." },
                { t: "Isolar a energia, travar com o seu cadeado e verificar", certo: true, retorno: "Isso. A ordem: parar, isolar todas as fontes, travar e etiquetar, dissipar ou conter a energia guardada e verificar que não liga. Só então pôr a mão." }
              ] },
            { tipo: "escolher", instrucao: "Agora o uso diário, com a peça girando. Há dinheiro para uma medida nesta semana. Qual vem primeiro?",
              pista: "primeiro o que protege mesmo quando a pessoa erra.",
              opcoes: [
                { t: "Instalar a proteção com intertravamento, que já está na caixa", certo: true, retorno: "Isso. Ela age na máquina e não depende de alguém lembrar." },
                { t: "Óculos e avental para todos", retorno: "Ajudam contra cavaco. Não impedem que a peça puxe uma manga." },
                { t: "Cartaz e termo de responsabilidade", retorno: "Papel não para o eixo. Vem depois da proteção." }
              ] },
            { tipo: "marcar", img: "pb_bloqueio.webp", larg: [1200, 675], descr: "Torno com a placa vazia, dois botões no painel da máquina e, na parede, uma caixa elétrica com chave de manopla vermelha", alt: "Torno parado e chave elétrica na parede",
              aviso: "Imagem gerada por computador, sem escala. Na oficina, vale o procedimento escrito, com todas as fontes de energia.",
              instrucao: "De volta à troca da placa do torno. Marque onde vai o seu cadeado.",
              pista: "tem de ser a peça que corta a energia e aceita cadeado.", fora: "Aí não há nada que corte a energia.",
              regioes: [
                { id: "chave", x: 1050, y: 169, l: 165, a: 112, nome: "Chave seccionadora", certo: true, retorno: "Isso. Ela separa a máquina da rede, e a manopla tem furo para o cadeado. Depois de travar, verifique que não liga." },
                { id: "emerg", x: 158, y: 369, l: 165, a: 161, nome: "Botão de emergência", retorno: "Ele para a máquina, mas não a isola da rede. Alguém pode soltá-lo e ligar de novo." },
                { id: "parada", x: 405, y: 371, l: 128, a: 142, nome: "Botão de comando", retorno: "Botão só dá uma ordem à máquina. Ele não a separa da rede." },
                { id: "placa", x: 728, y: 341, l: 345, a: 382, nome: "Placa do torno", retorno: "É onde a sua mão vai estar. O cadeado vai na chave que corta a energia." }
              ] }
          ],
          registro: function () { return "Para pôr a mão: parar, isolar, travar e etiquetar, dissipar a energia e verificar. Para operar: proteção intertravada antes de óculos e cartaz."; }
        },
        ev: "bloqueio",
        falas: ["No quadro de energia da oficina, os disjuntores de cada máquina. Nenhum dispositivo de bloqueio, nenhuma etiqueta, nenhum cadeado.",
                "Trocar a placa, limpar o cavaco ou ajustar a ferramenta com a máquina só desligada no botão deixa a energia disponível a um gesto de distância.",
                "Basta alguém religar sem saber que há mão dentro da máquina."],
        prof: "Bloqueio e etiquetagem não existem para LEMBRAR que a máquina está parada: existem para que ela não POSSA ser reenergizada por outra pessoa. O cadeado é individual e a chave fica com quem entrou na máquina. É o item 12 do seu kit, e é o mais barato de todos eles."
      },
      nadir: {
        ev: "acesso",
        falas: [{ q: "nadir", t: "Eu venho de madrugada porque a oficina fica livre e eu consigo pensar. Recebi o código na aula introdutória, junto com todo mundo." },
                { q: "nadir", t: "A aula durou umas duas horas e mostrou o torno funcionando. Não teve prova, não teve prática avaliada, não teve validade." },
                { q: "nadir", t: "E o código vale vinte e quatro horas por dia. Ninguém registra quem está qualificado em qual máquina, então na prática entrar e saber usar viraram a mesma coisa." }],
        prof: "Ouça a distinção que ela fez sozinha e que a oficina inteira não fez: AUTORIZAR o acesso não é QUALIFICAR para a máquina. E repare que ela não é imprudente, ela é dedicada. O arranjo transformou dedicação em exposição, e é o arranjo que tem conserto."
      },
      dulce: {
        falas: [{ q: "dulce", t: "Eu trabalho aqui há anos e nunca vi acidente grave. É o que todo mundo diz quando eu levanto esse assunto, inclusive eu." },
                { q: "dulce", t: "Só que eu vou embora às seis. O que acontece depois das dez da noite eu não sei, e é justamente quando a oficina enche." }]
      },
      apreciacao: {
        ev: "apreciacao",
        falas: ["Na sala do responsável, a pasta de segurança da oficina, fina.",
                "Dentro: lista de compra de óculos, protetor auricular e avental, notas fiscais, e um comprovante de entrega assinado. Nenhuma apreciação de risco de máquina.",
                "No fim da pasta, um formulário em branco com três campos: gravidade do dano possível, frequência e duração da exposição, possibilidade de evitar ou limitar o dano."],
        prof: "Esse formulário em branco é o capítulo inteiro. A apreciação estima o risco por perigo com essas três perguntas, e só então a hierarquia decide: eliminar ou reduzir na fonte, depois proteger, depois avisar e treinar, e por último equipar. Esta oficina começou a lista pelo ÚLTIMO item, que é o mais visível e o mais barato, e parou ali."
      },
      pontes: {
        ev: "inspecao",
        falas: [{ q: "pontes", t: "Eu faço as inspeções do campus e elas acontecem mesmo, com registro e assinatura. Extintor, saída, ligação elétrica aparente, produto químico armazenado." },
                { q: "pontes", t: "Agora vá até o fim da minha lista e procure proteção de máquina. Não tem. Nunca teve." },
                { q: "pontes", t: "Então eu tenho anos de registro de conformidade verdadeira sobre o PRÉDIO, e nenhuma linha sobre o ponto em que a ferramenta encontra a peça, que é onde o dano acontece." }],
        prof: "Ele acabou de descrever o defeito que este pack inteiro persegue: o verde que não mediu. Checagem que não procura o que importa devolve conformidade honesta e inútil. Quando você montar o seu plano de inspeção, escreva primeiro ONDE o dano acontece, e depois a lista."
      }
    },

    decisor: { npc: "quintela", elenco: "quintela", cargo: "responsável pela oficina" },
    gate: {
      incompleto: "Você quer que eu mexa na rotina da oficina inteira com {n} de {total} anotações? Ande pelo galpão, converse com quem usa isto de madrugada, e volte.",
      pedeLaudo: "Seis. Então vamos fazer direito: me diga o que essa máquina FAZ, onde ela FERE e o que a TORNA SEGURA. Se você começar pelo óculos de proteção, eu já sei como termina a conversa.",
      posLaudo: "Na fonte primeiro, equipamento por último. Eu comprei a lista ao contrário e assinei o recibo. Continue."
    },
    laudo: {
      retornos: {
        modo: { 1: "Isso é a fresadora. No torno, quem gira é a peça.", 2: "Medir é o que se faz entre os passes, com a máquina parada." },
        mecanismo: { 0: "Ruído e névoa são danos lentos. O acidente é de um segundo.", 2: "Óculos resolvem o cavaco. A peça girando continua ao alcance da mão." },
        causa: { 0: "Equipamento individual é a última barreira, e não segura uma manga presa.", 2: "Assinatura não para o eixo." }
      },
      rotulos: [
        ["modo", "O QUE ELA FAZ", "a função que a máquina executa"],
        ["mecanismo", "ONDE ELA FERE", "o perigo que este arranjo não cobre"],
        ["causa", "O QUE A TORNA SEGURA", "a medida que reduz o risco na fonte"]
      ],
      modo: ["Gira a peça presa na placa e avança a ferramenta contra ela, com a peça exposta ao operador",
             "Corta o material com a ferramenta girando enquanto a peça fica presa e imóvel sobre a mesa da máquina",
             "Mede o diâmetro e o acabamento obtidos, para que o operador corrija o avanço a cada passe da ferramenta"],
      mecanismo: ["O ruído do corte e a névoa de fluido causam dano acumulado a quem opera ao longo de anos de exposição",
                  "Não há proteção entre a peça em rotação e quem opera, e a parada de emergência está fora do alcance do posto",
                  "O cavaco quente que salta da ferramenta atinge o rosto de quem opera sem óculos durante o passe de desbaste"],
      causa: ["Fornecer óculos, protetor auricular e avental a todos os alunos e afixar cartaz cobrando o uso do equipamento",
              "Proteção intertravada, bloqueio de energia e proibição de trabalhar sozinho, nessa ordem",
              "Exigir que cada aluno assine um termo de responsabilidade antes de receber o código de acesso à oficina"],
      corretas: { modo: 0, mecanismo: 1, causa: 1 }
    },

    objecoes: [
      { texto: "Eu estou nesta oficina há muitos anos e nunca tivemos acidente grave. O histórico é a melhor evidência que existe, e o meu histórico é limpo.",
        errado: "Não discuta o histórico dele, que é verdadeiro. Mostre que o histórico mede uma oficina que não é mais a que existe às duas da manhã.",
        respostas: [
          { ev: "acesso", ganho: 20,
            reacao: "O código vale a madrugada inteira e a aula durava duas horas. O meu histórico é de uma oficina com técnico presente, e essa oficina acaba às seis da tarde." },
          { ev: "torno", ganho: 15,
            reacao: "E a peça gira exposta a um braço de quem opera. Sem acidente até hoje não é o mesmo que sem exposição, eu sei disso." }
        ] },
      { texto: "Proteção de máquina atrapalha o trabalho. Se eu instalar aquela tampa, o aluno vai tirar no primeiro dia para medir a peça, e eu vou ter gastado dinheiro para piorar as coisas.",
        errado: "A queixa dele sobre a proteção é legítima e comum. A resposta não é insistir na tampa: é mostrar o dispositivo que resolve a queixa.",
        respostas: [
          { ev: "guarda", ganho: 20,
            reacao: "Proteção fechada libera o giro, proteção aberta corta o comando. Medir a peça deixa de custar segurança. Isso eu nunca tinha ouvido com essas palavras." },
          { ev: "bloqueio", ganho: 15,
            reacao: "E cadeado individual no disjuntor para quem põe a mão dentro da máquina. Custa pouco e tira a máquina da mão de quem não sabe que tem alguém lá." }
        ] },
      { texto: "Nós somos uma universidade, não uma fábrica. A regra de máquina foi escrita para a indústria, e eu não vou transformar o ensino num canteiro de obras por causa de uma norma que não é minha.",
        errado: "Esta é a objeção que decide o capítulo. Mostre que o método é dele antes de ser da norma, e mostre o que a conferência interna nunca olhou.",
        respostas: [
          { ev: "apreciacao", ganho: 20,
            reacao: "Gravidade, exposição, possibilidade de evitar. Está tudo num formulário em branco na minha própria pasta. Isso não é norma de fábrica, é raciocínio." },
          { ev: "inspecao", ganho: 15,
            reacao: "E anos de inspeção que nunca olharam a máquina. Está bem: intertravamento, bloqueio, treinamento com prática avaliada, e ninguém sozinho à noite." }
        ] }
    ],

    vitoria: {
      alternativa: "Quintela instala a proteção intertravada nas máquinas, põe dispositivo de bloqueio e etiqueta no quadro de energia e reposiciona a parada de emergência ao alcance do posto. O acesso passa a exigir treinamento com prática avaliada por máquina e com validade, e o código deixa de abrir a porta na madrugada para quem está sozinho. A pasta de segurança ganha a apreciação de risco que faltava, perigo por perigo, e o roteiro de inspeção do campus passa a ter uma linha sobre o ponto de operação. Nada disso é caro, e a coisa mais barata da lista, o cadeado, é a que mais muda quem pode religar a máquina.",
      real: "Este capítulo se passa antes, e é de propósito. Na nossa linha do tempo, em 2011, numa oficina de máquinas de universidade, uma estudante que trabalhava sozinha de madrugada teve o cabelo preso na peça em rotação de um torno e morreu. A investigação oficial da agência federal de segurança do trabalho registrou que a máquina não tinha proteção física, que não havia parada de emergência ao alcance do posto nem equipamento de proteção em uso, que as inspeções internas da universidade não tratavam de proteção de máquinas, e que não havia regras afixadas nem avisos na oficina; registrou também que os estudantes recebiam o código de acesso de 24 horas depois de uma aula introdutória curta. Entre as recomendações estavam um programa formal de treinamento conforme a norma nacional aplicável e a determinação de que estudantes não trabalhassem sozinhos. A universidade contestou a jurisdição da agência, e novos padrões de segurança para as oficinas foram adotados depois. A literatura de acidentes com partes móveis de máquinas mostra que esse arranjo, perigo conhecido, proteção ausente e apreciação de risco que nunca foi feita, é o mais comum entre os acidentes graves e fatais investigados.",
      refs: ["Chinniah, Y. (2015), Analysis and prevention of serious and fatal accidents related to moving parts of machinery, Safety Science 75:163-173",
             "Investigação oficial da agência federal de segurança do trabalho sobre o acidente de 2011 em oficina universitária",
             "Referências da Aula 12 do pack"]
    },
    derrota: {
      real: "A oficina continua como está, e o que acontece depois está documentado. Em 2011, numa oficina de máquinas de universidade, uma estudante que trabalhava sozinha de madrugada teve o cabelo preso na peça em rotação de um torno e morreu. A investigação oficial da agência federal de segurança do trabalho registrou que a máquina não tinha proteção física, que não havia parada de emergência ao alcance do posto nem equipamento de proteção em uso, que as inspeções internas da universidade não tratavam de proteção de máquinas, e que não havia regras afixadas nem avisos; registrou também que os estudantes recebiam o código de acesso de 24 horas depois de uma aula introdutória curta. Entre as recomendações estavam um programa formal de treinamento conforme a norma nacional aplicável e a determinação de que estudantes não trabalhassem sozinhos. A universidade contestou a jurisdição da agência, e novos padrões de segurança foram adotados depois. Nenhum item da lista que você trouxe era caro, e o mais barato deles é um cadeado. Você sabia, e saber não bastou: conhecimento só evita dano quando vira decisão de quem decide.",
      refs: ["Chinniah, Y. (2015), Safety Science 75:163-173",
             "Investigação oficial da agência federal de segurança do trabalho sobre o acidente de 2011 em oficina universitária"],
      dica: "Quintela não é negligente: ele tem histórico limpo, uma queixa legítima sobre proteção que atrapalha e a convicção de que norma de máquina é assunto de fábrica. Cada objeção pede duas evidências. Contra o histórico, o acesso de madrugada e a peça exposta; contra a proteção que atrapalha, o intertravamento e o bloqueio; contra a norma que não é dele, o formulário em branco da própria pasta e a inspeção que nunca olhou a máquina."
    }
  });
})(window);
