/* ============================================================
   Chrono Falha — conteudo_cap14.js
   Capítulo 14 (Aula 14) e fim da temporada: a gestão da missão do
   Columbia, em janeiro de 2003, com o ônibus espacial em órbita.
   Missão: convencer quem decide a pedir as imagens da asa atingida.
   Pessoas da sala fictícias e representativas; o epílogo conta a
   história real, só com o que está nas Aulas 13 e 14 do pack.
   Escrito com respeito às sete pessoas que morreram na STS-107:
   não há cena do acidente, e a vitória não promete o que ninguém
   pode afirmar.
   ============================================================ */
(function (w) {
  "use strict";

  var KEEL = { sprite: "af_frank_delaney", corpo: "A", pele: 1, cabelo: { estilo: 0, cor: 5 }, mobilidade: "pe", roupa: "terno" };
  var RUTH = { sprite: "af_edith", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 3 }, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var SAMIR = { sprite: "af_yusuf", corpo: "A", pele: 3, cabelo: { estilo: 2, cor: 0 }, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var JUNE = { sprite: "af_nora", corpo: "B", pele: 0, cabelo: { estilo: 4, cor: 4 }, mobilidade: "cadeira", roupa: "campo", oculos: true };

  w.Capitulo.montar({
    id: "cap14", aula: 14,
    titulo: "Capítulo 14: a imagem que ninguém pediu",
    epoca: "Gestão da missão STS-107 · janeiro de 2003",
    conceitoChave: "hipótese sem verificação, desvio normalizado e ônus da prova",
    viagem: { ano: 2003, lugar: "GESTÃO DA MISSÃO", detalhe: "janeiro · o Columbia está em órbita, com sete pessoas a bordo" },
    kit: "Pedido de imagens da asa, assinado",
    cartao: {
      titulo: "O ECO DE 1986",
      sub: "Janeiro de 2003 · sala da gestão da missão · o Columbia em órbita",
      texto: "Eu disse que 1986 seria a última missão. Eu queria que tivesse sido. Dezessete anos depois, outro " +
             "ônibus espacial está em órbita, com sete pessoas a bordo. Na subida, um pedaço de espuma do tanque " +
             "atingiu a asa esquerda. Ninguém sabe o que ele deixou lá, e ninguém pediu para olhar. A sua missão " +
             "não é provar que a asa está furada. É convencer quem decide a pedir a IMAGEM.",
      botao: "Entrar em 2003 ▶"
    },
    elenco: {
      keel: { nome: "Martin Keel", tag: "gestão da missão", av: KEEL },
      ruth: { nome: "Ruth Alden", tag: "análise das imagens do lançamento", av: RUTH },
      samir: { nome: "Samir", tag: "materiais e proteção térmica", av: SAMIR },
      june: { nome: "June", tag: "operações; já trabalhava no programa em 1986", av: JUNE }
    },
    chegada: [
      "Sala clara, café fresco, ninguém gritando. É isso que assusta: aqui dentro, hoje é um dia normal de missão.",
      "Lembre da Aula 14: antes de concluir, escolha o ensaio que pode derrubar a sua hipótese. Seis evidências, e uma pergunta para cada pessoa desta sala: quem olhou a asa?"
    ],

    ev: {
      filme: { nome: "O impacto está no filme", conceito: "Registro de campo: o que ele mostra e o que não mostra",
        texto: "Ruth passa o filme do lançamento quadro a quadro. Um pedaço da espuma isolante se solta do tanque externo e atinge o bordo de ataque da asa esquerda. O filme prova que houve impacto, e prova onde foi. Ele não mostra como ficou a superfície depois. Não dá para escrever que a asa está furada, e também não dá para escrever que está inteira." },
      rcc: { nome: "Carbono com carbono, e não carbono com epóxi", conceito: "O material muda a pergunta",
        texto: "O bordo de ataque é de RCC, carbono reforçado com carbono: o reforço é carbonoso, a matriz também, e há uma proteção contra oxidação. Não é o laminado de carbono com epóxi da bancada, e a experiência com um não se transfere para o outro. O que vale para os dois é a regra de inspeção: depois de um impacto, a condição da peça se verifica na peça. Não se deduz pela leveza do que bateu nela." },
      historico: { nome: "A espuma que sempre se soltou", conceito: "Normalização do desvio",
        texto: "O arquivo das missões anteriores mostra que o desprendimento de espuma já era conhecido. Os ônibus voltaram, e o que era um desvio virou item de rotina. É a mesma escada da fuligem nos anéis, em 1986: primeiro assusta, depois se registra, depois ninguém mais lê. Voltar para casa provou que aquelas asas aguentaram. Não provou nada sobre esta." },
      reentrada: { nome: "O que a volta cobra do bordo de ataque", conceito: "Modo de falha possível na próxima fase",
        texto: "No quadro, Samir separa as fases da missão. Em órbita, uma brecha na asa não dá sinal. Na reentrada, o bordo de ataque é a proteção contra o gás quente. Se houver uma brecha ali, o gás entra na asa e o dano interno progride. O silêncio de agora não é boa notícia: é só a fase em que esse defeito ainda não aparece." },
      branco: { nome: "A coluna em branco", conceito: "Hipótese sem ensaio que possa derrubá-la",
        texto: "A folha de acompanhamento tem três colunas. O que se viu: impacto no bordo de ataque esquerdo. O que se supõe: a asa está em condição de voltar. Como foi verificado: em branco. A conclusão da folha se apoia na suposição, como se a terceira coluna estivesse preenchida. Uma imagem da asa é o ensaio que falta, porque pode derrubar qualquer uma das duas hipóteses." },
      onus: { nome: "A pergunta virou do avesso, outra vez", conceito: "Ônus da prova invertido e alerta sem força",
        texto: "June guardou a anotação da última reunião. Para pedir a imagem, querem primeiro a prova de que existe dano. E a prova de que existe dano seria a imagem. O pedido fica preso num círculo, o alerta técnico fica sem força, e ninguém precisou dizer não. A pergunta certa é a outra: o que nesta sala demonstra que a asa está em condição de voltar?" }
    },

    /* Sala da gestão da missão. Os móveis são os de cenario.js e arte_cenario.js: R e r são a mesa de
       reunião (6x3), Q e q o quadro branco do Samir, L e l a estante do arquivo, F o flip chart com a
       folha de acompanhamento, B o bebedouro, C as cadeiras e cc os consoles (2x1) do filme do lançamento.
       Ainda não há panorama "cap14_a" nem "cap14_b" na arte: sem `sala`, o mapa é desenhado com os
       materiais e os móveis. Quando os panoramas existirem, basta acrescentar o campo aqui. */
    mapaA: {
      linhas: [
        "########################",
        "#..cc.cc....Qqq...Lll..#",
        "#......................#",
        "#.........C.C.C........#",
        "#.........Rrrrrr.......#",
        "#.F.......rrrrrr.......#",
        "#.........rrrrrr....B..#",
        "#..........C.C.C.......#",
        "#....................p.#",
        "########################"
      ],
      legenda: {
        ".": { tile: "tapete" }, "#": { tile: "parede", solido: true },
        R: { tile: "tapete", solido: true, obj: "mesa_reuniao" },
        r: { tile: "tapete", solido: true },
        Q: { tile: "tapete", solido: true, obj: "quadro_ind" },
        q: { tile: "tapete", solido: true },
        L: { tile: "tapete", solido: true, obj: "prateleira" },
        l: { tile: "tapete", solido: true },
        C: { tile: "tapete", solido: true, obj: "cadeira" },
        F: { tile: "tapete", solido: true, obj: "flip" },
        B: { tile: "tapete", solido: true, obj: "bebedouro" },
        c: { tile: "console", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 5, y: 7 },
      local: "🛰️ Gestão da missão · janeiro de 2003 · Columbia em órbita",
      luz: { cor: "#dbe6ff", alpha: 0.08 },
      pontos: [
        { x: 4, y: 1, id: "filme", rotulo: "Filme do lançamento" },
        { x: 13, y: 1, id: "reentrada", rotulo: "Quadro das fases da missão" },
        { x: 19, y: 1, id: "historico", rotulo: "Arquivo das missões anteriores" },
        { x: 2, y: 5, id: "branco", rotulo: "Folha de acompanhamento" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Sala da direção" }
      ],
      npcs: [
        { x: 6, y: 3, id: "ruth", nome: "Ruth Alden", avatar: RUTH, dir: 0 },
        { x: 16, y: 2, id: "samir", nome: "Samir", avatar: SAMIR, dir: 0 },
        { x: 18, y: 6, id: "june", nome: "June", avatar: JUNE, dir: 0 }
      ]
    },

    mapaB: {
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
        ".": { tile: "tapete" }, "#": { tile: "parede", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true }, c: { tile: "console", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 7, y: 4 },
      local: "🏢 Sala da direção · a próxima reunião começa em minutos",
      luz: { cor: "#ffe4bd", alpha: 0.10 },
      pontos: [{ x: 7, y: 5, id: "porta_reuniao", rotulo: "Voltar à gestão da missão" }],
      npcs: [{ x: 3, y: 2, id: "keel", nome: "Martin Keel", avatar: KEEL, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_reuniao: "A" },

    achados: {
      filme: {
        ev: "filme",
        bancada: {
          titulo: "Fato ou suposição", conceito: "Fato e suposição no relatório", quando: "depois", aviso: "Exercício com as informações do capítulo.", refs: ["Aula 14"],
          etapas: [
            { tipo: "escolher", instrucao: "O filme mostra a espuma batendo no bordo da asa. Qual frase pode ir para o relatório como fato?",
              pista: "fique só com o que a imagem mostra.",
              opcoes: [
                { t: "A espuma abriu um furo na asa", retorno: "O filme não mostra a superfície depois do choque. Isso é hipótese." },
                { t: "A espuma é leve e não causou dano", retorno: "Também é hipótese. Leveza não mostra o estado da peça." },
                { t: "A espuma atingiu o bordo de ataque esquerdo", certo: true, retorno: "Isso. O choque e o lugar estão no filme. O dano ainda não." }
              ] },
            { tipo: "escolher", instrucao: "Um ensaio em carbono com epóxi mediu o impacto que o laminado aguenta. O número vale para esta asa?",
              pista: "de que são feitos a fibra e a matriz do bordo de ataque?",
              opcoes: [
                { t: "Vale: os dois têm carbono", retorno: "A fibra se parece, mas a matriz é outra. O RCC tem matriz de carbono e reage de outro modo." },
                { t: "Não vale: o material é outro", certo: true, retorno: "Isso. O número não se transfere. O que se transfere é a regra: depois do impacto, inspecionar a peça." },
                { t: "Vale, com um fator de segurança", retorno: "O fator, sozinho, não prova que o número vale para o RCC." }
              ] }
          ],
          registro: function () { return "Fato: houve impacto no bordo de ataque esquerdo. O estado da superfície ninguém viu."; }
        },
        falas: ["No console, o filme do lançamento está parado num quadro. Um pedaço claro de espuma, solto do tanque externo, no caminho da asa esquerda.",
                "Quadro seguinte: o impacto, no bordo de ataque.",
                "Depois disso, o filme não mostra mais a superfície atingida."],
        prof: "Separe duas frases, como num laudo. Houve impacto: está no filme. Houve dano: ainda não sabemos. Quem junta as duas perde a discussão, e quem esquece a primeira perde a asa."
      },
      ruth: {
        falas: [{ q: "ruth", t: "Eu vejo a espuma bater. Já passei este trecho mais vezes do que consigo contar." },
                { q: "ruth", t: "O que eu não vejo é a asa depois. Me perguntam se é grave, e eu respondo a verdade: com este filme, não dá para saber. Preciso de outra imagem." },
                { q: "ruth", t: "Aí anotam que a análise foi inconclusiva. E inconclusiva, nesta sala, virou sinônimo de sem problema." }]
      },
      samir: {
        ev: "rcc",
        falas: [{ q: "samir", t: "O bordo de ataque é carbono reforçado com carbono. Fibra carbonosa, matriz carbonosa, e uma proteção contra oxidação." },
                { q: "samir", t: "Tem gente aqui raciocinando com o laminado de carbono com epóxi. É outra classe de material. Outra matriz, outra resposta ao calor." },
                { q: "samir", t: "E tem gente raciocinando com a espuma: é leve, então não machuca. Isso é palpite sobre quem bateu. Eu quero ver quem apanhou." }],
        prof: "Aula 14, na bancada: depois de um impacto, a superfície pode enganar, e o dano se procura com a técnica certa. O material aqui é outro, mas a regra atravessa. Condição de peça se verifica na peça."
      },
      reentrada: {
        ev: "reentrada", requer: "rcc",
        trava: ["O quadro separa as fases da missão. Antes de ler, saiba de que é feito o bordo de ataque. Fale com o Samir."],
        falas: ["O quadro tem três caixas: subida, órbita e reentrada. A seta do impacto está na primeira.",
                "Na caixa da órbita, Samir escreveu: sem sinal. Na da reentrada: proteção contra o gás quente.",
                "Se houver uma brecha no bordo de ataque, é na volta que o gás entra na asa e o dano interno progride."],
        prof: "Modo de falha tem hora para aparecer. Em órbita, a asa furada e a asa inteira se comportam igual. Por isso, a frase 'está tudo normal' não responde à pergunta. E por isso o tempo para olhar é agora."
      },
      historico: {
        ev: "historico",
        falas: ["Na estante, as pastas das missões anteriores. O desprendimento de espuma aparece nelas, e não é novidade para ninguém.",
                "O que muda de uma pasta para outra é o tom. O que era desvio virou rotina.",
                "Todos aqueles ônibus voltaram. É esse o argumento, e ele está escrito como se fosse um ensaio."],
        prof: "Você já leu esta história, com fuligem no lugar da espuma. Isto é normalização do desvio: o sucesso anterior vira prova de segurança. Sobreviver não é o mesmo que ter margem."
      },
      june: {
        ev: "onus", requer: "historico",
        trava: [{ q: "june", t: "Você quer saber o que houve na reunião? Primeiro leia o arquivo das missões anteriores, ali na estante. Sem ele, você não vai entender por que ninguém estranhou." }],
        falas: [{ q: "june", t: "Eu já trabalhava no programa em 1986. Naquela noite, pediram que os engenheiros provassem que era inseguro lançar." },
                { q: "june", t: "Hoje a anotação é esta: para pedir a imagem, tragam a prova do dano. E a prova do dano seria a imagem." },
                { q: "june", t: "Ninguém foi grosseiro. Ninguém disse não. O pedido só ficou sem dono." }],
        prof: "Repare que ela não precisou de vilão para contar isso. Alerta sem força é assim: todo mundo ouve, ninguém recebe. O seu trabalho é dar um dono ao pedido, com nome e assinatura."
      },
      branco: {
        ev: "branco", requer: "filme",
        bancada: {
          titulo: "O ensaio que decide", conceito: "Ensaio que derruba uma hipótese", aviso: "Exercício com as informações do capítulo.", refs: ["Aula 14"],
          etapas: [
            { tipo: "escolher", instrucao: "Duas hipóteses: a asa está inteira ou está furada. A coluna “como foi verificado” está em branco. O que pode derrubar uma delas?",
              pista: "procure algo que dê resultados diferentes se a asa estiver inteira ou furada.",
              opcoes: [
                { t: "Uma imagem da asa em órbita", certo: true, retorno: "Isso. Uma boa imagem pode revelar uma brecha e mudar a decisão. Se não revelar, ainda não prova que a asa está inteira." },
                { t: "A lista das missões que voltaram", retorno: "Ela fala das outras asas. Não olha para esta." },
                { t: "Esperar algum sinal em órbita", retorno: "Em órbita, uma brecha não dá sinal. O silêncio é igual nos dois casos." }
              ] },
            { tipo: "escolher", instrucao: "Pedem prova de dano antes de autorizar as imagens. Qual resposta desfaz o círculo?",
              pista: "quem precisa provar: quem quer verificar ou quem quer seguir?",
              opcoes: [
                { t: "“Tenho certeza de que há um furo”", retorno: "Você não tem essa prova, e afirmar sem base derruba o seu alerta." },
                { t: "“O que demonstra que a asa pode voltar?”", certo: true, retorno: "Isso. O ônus volta para o lado certo: é a segurança que precisa ser mostrada." },
                { t: "“Então seguimos e registramos a dúvida”", retorno: "Registrar não verifica nada. A coluna continua em branco." }
              ] }
          ],
          registro: function () { return "Falta uma verificação na própria asa. A pergunta certa é o que demonstra que ela pode voltar."; }
        },
        trava: ["Uma folha de acompanhamento com três colunas. Veja antes o filme do lançamento, para saber o que de fato foi observado."],
        falas: ["Três colunas. O que se viu: impacto no bordo de ataque esquerdo. O que se supõe: a asa está em condição de voltar.",
                "Como foi verificado: em branco.",
                "Logo abaixo, a conclusão foi escrita assim mesmo."],
        prof: "Esta é a evidência que você mais vai encontrar na vida: uma suposição ocupando o lugar de um ensaio. Não brigue com a conclusão. Aponte a coluna vazia e diga o que a preenche."
      }
    },

    decisor: { npc: "keel", elenco: "keel", cargo: "gestão da missão" },
    gate: {
      incompleto: "Eu tenho outra reunião em minutos. Com {n} de {total} pontos, você está me trazendo uma preocupação, e não um pedido. Volte com o conjunto.",
      pedeLaudo: "Está bem. Antes do pedido, escreva o risco: o que aconteceria, por qual mecanismo, e por que esta sala não viu. Se eu assinar, assino em cima disso.",
      posLaudo: "Você não está dizendo que a asa está furada. Está dizendo que ninguém sabe. Isso eu consigo ouvir. Agora me convença de que vale a pena olhar."
    },
    laudo: {
      modo: ["Falha dos motores principais na manobra de volta",
             "Perda da proteção térmica da asa esquerda na reentrada, com entrada de gás quente e dano interno que progride",
             "Fadiga da estrutura da asa pelas missões anteriores"],
      mecanismo: ["Fluência da espuma do tanque externo durante a permanência em órbita",
                  "Delaminação de um laminado de carbono com epóxi por umidade",
                  "Impacto da espuma do tanque externo, que pode ter aberto uma brecha no painel de carbono com carbono do bordo de ataque"],
      causa: ["Desprendimento de espuma já normalizado e alerta técnico sem força: a decisão se apoia numa suposição que ninguém verificou",
              "Descuido da tripulação na inspeção da asa",
              "Evento imprevisível, sem nenhum sinal nas missões anteriores"],
      corretas: { modo: 1, mecanismo: 2, causa: 0 },
      retornos: {
        modo: { 0: "Nenhuma evidência trata dos motores. O impacto foi no bordo de ataque.", 2: "O histórico fala de espuma que se solta, e não de fadiga da asa." },
        mecanismo: { 0: "A espuma se soltou no lançamento. O que importa é onde ela bateu.", 1: "O bordo de ataque é de carbono com carbono, e não de carbono com epóxi." },
        causa: { 1: "A tripulação não tinha como ver a asa. O pedido de imagem é que ficou preso.", 2: "A espuma já tinha se soltado antes. O sinal existia." }
      }
    },

    objecoes: [
      { texto: "Espuma já se soltou em outras missões, e todas voltaram. Isto é assunto de manutenção, para depois do pouso.",
        errado: "Ter voltado antes não descreve a asa de hoje, e depois do pouso é tarde para esta pergunta. Que evidências mostram como o desvio virou rotina e quando o dano cobraria a conta?",
        respostas: [
          { ev: "historico", ganho: 20, reacao: "Nós escrevemos 'voltou' como se fosse um resultado de ensaio. Voltar só fala das asas que voltaram." },
          { ev: "reentrada", ganho: 20, reacao: "Então em órbita eu não teria sinal nenhum, com ou sem brecha. Deixar para depois do pouso é deixar para depois da única fase que importa." }
        ] },
      { texto: "Você não me trouxe prova de que há dano. Sem prova, eu não tenho como justificar um pedido de imagens.",
        errado: "A prova que ele pede é o resultado do pedido que ele não quer fazer. Que evidências mostram esse círculo e a verificação que está faltando?",
        respostas: [
          { ev: "onus", ganho: 30, reacao: "Eu peço a prova para autorizar a imagem, e a prova é a imagem. Dito em voz alta, fica difícil de defender. Foi isso que eu fiz na última reunião." },
          { ev: "branco", ganho: 20, reacao: "A coluna está vazia, e a conclusão está escrita embaixo dela. Com o meu visto." }
        ] },
      { texto: "É espuma. Um pedaço de espuma, contra a parte da asa que foi feita para aguentar a reentrada. Você acredita mesmo nisso?",
        errado: "Não se trata de acreditar. Que evidências mostram o que foi observado e de que é feita a peça atingida?",
        respostas: [
          { ev: "filme", ganho: 20, reacao: "O impacto está aí, e no bordo de ataque. Eu estava discutindo se ele importa sem ter visto onde foi." },
          { ev: "rcc", ganho: 20, reacao: "Ela foi feita para o calor. Isso não me diz nada sobre pancada, e eu estava tratando as duas coisas como uma só. Me dê o formulário. O pedido sai com o meu nome." }
        ] }
    ],

    vitoria: {
      alternativa: "Keel assina o pedido de imagens, com o nome dele e o motivo escrito: condição da asa não verificada. As imagens chegam e mostram a brecha no bordo de ataque da asa esquerda. A volta é suspensa, e a coluna em branco deixa de estar em branco. Pela primeira vez nesta missão, todos na sala trabalham no problema certo, com as sete pessoas ainda em órbita. Esta linha do tempo para aqui. O jogo não promete o final, porque ninguém pode afirmar qual seria. O que você deu a elas foi o que um engenheiro pode dar: uma decisão tomada com a verdade na mesa.",
      real: "Na nossa linha do tempo, a brecha só foi conhecida depois. Em 1º de fevereiro de 2003, o Columbia se perdeu na reentrada da missão STS-107, e as sete pessoas a bordo morreram. A comissão de investigação, a CAIB, combinou imagens, telemetria, destroços e ensaios de impacto em painéis representativos e reconstruiu a cadeia: a espuma do tanque externo atingiu o bordo de ataque da asa esquerda no lançamento, o painel de carbono reforçado com carbono foi aberto, e na volta o gás quente entrou na asa e o dano interno progrediu. O desprendimento de espuma já era conhecido e tinha sido normalizado. A comissão concluiu que a NASA não havia aprendido as lições de gestão do Challenger: o problema técnico era outro, e a falha organizacional era a mesma. Esta temporada termina aqui, em respeito a essas sete pessoas e às sete de 1986. Quando faltar a verificação, peça a imagem.",
      refs: ["COLUMBIA ACCIDENT INVESTIGATION BOARD (2003) — Report, Volume I, cap. 3",
             "HALL, J. L. (2003) — Columbia and Challenger: organizational failure at NASA, Space Policy",
             "Referências das Aulas 13 e 14 do pack"]
    },
    derrota: {
      real: "A reunião termina sem dono para o pedido, e a asa segue sem verificação. Em 1º de fevereiro de 2003, o Columbia se perdeu na reentrada da missão STS-107, e as sete pessoas a bordo morreram. A espuma do tanque externo tinha atingido o bordo de ataque da asa esquerda no lançamento, e na volta o gás quente entrou pela brecha. A comissão de investigação concluiu que o desprendimento de espuma já era conhecido e tinha sido normalizado, e que a NASA não havia aprendido as lições de gestão do Challenger.",
      refs: ["COLUMBIA ACCIDENT INVESTIGATION BOARD (2003) — Report, Volume I, cap. 3",
             "HALL, J. L. (2003) — Columbia and Challenger: organizational failure at NASA, Space Policy",
             "Referências das Aulas 13 e 14 do pack"],
      dica: "Keel não é o vilão: ele responde a uma pergunta que chegou virada do avesso. Contra 'sempre voltou', o arquivo das missões e o quadro das fases; contra 'traga a prova', a anotação de June e a coluna em branco; contra 'é só espuma', o filme do lançamento e o material do bordo de ataque."
    }
  });
})(window);
