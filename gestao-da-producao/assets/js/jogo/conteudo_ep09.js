/* ============================================================
   UAI-FI, conteudo_ep09.js
   EPISÓDIO 9 (Aula 09): o forno que só quebra na sexta.

   Corretiva em tudo: ninguém previne, ninguém lê o termopar, a peça
   reserva não existe e a parada espera autorização. Números do
   JOGO-UAI-FI.md (seção 3: câmara MTBF 90 h, MTTR 5 h, disponibilidade
   94,7% para 98; forno MTBF 240 h, MTTR 3 h, 98,8%; a piada canônica do
   Ivo: o forno "só quebra na sexta", que é o dia do lote grande).
   ============================================================ */
(function (w) {
  "use strict";

  /* disponibilidade (%) pelo tempo de reparo, com MTBF de 90 h */
  function disp(h) { return 90 / (90 + h) * 100; }

  w.Episodio.montar({
    id: "ep09", aula: 9, alvo: "disp",
    titulo: "Episódio 9: o forno que só quebra na sexta",
    setor: "UAI-FI · manutenção e linha",
    setorCurto: "a manutenção",
    resumo: "Cinco horas de parada, três delas esperando alguém deixar parar.",
    conceito: "corretiva, preventiva e preditiva, MTBF, MTTR e TPM",
    dono: "ivo",

    coldOpen: {
      fundo: "reuniao",
      falas: [
        { quem: "chefe", humor: "empolgado",
          texto: "Reunião das nove! Hoje: manutenção. Manutenção é como ir ao dentista. Ninguém quer ir, e quem não vai, perde o dente." },
        { quem: "chefe", humor: "feliz",
          texto: "A câmara de RF perdeu cinco dentes no mês passado. Cinco paradas." },
        { quem: "ivo", texto: "Cinco horas cada. Três delas esperando alguém me deixar parar." },
        { quem: "chefe", humor: "surpreso", texto: "Esperando... me deixar? Eu?" },
        { quem: "chefe", humor: "neutro",
          texto: "Vai lá na oficina do Ivo e descobre por que a máquina espera. E olha o forno também, que só quebra na sexta." }
      ]
    },

    achados: {
      livro:     { nome: "Cinco paradas, cinco horas cada",
                   conceito: "MTBF, MTTR e disponibilidade",
                   texto: "O livro de ocorrências da câmara: cinco paradas no mês, cinco horas cada. Pela conta da Aula 09, disponibilidade = MTBF ÷ (MTBF + MTTR) = 90 ÷ (90 + 5) = 94,7%. A fábrica precisa de 98%: com o mesmo MTBF, o reparo teria de caber em cerca de 1,8 hora.",
                   bancada: {
                     titulo: "Quebrar menos ou voltar antes", conceito: "Disponibilidade, MTBF e MTTR",
                     aviso: "Câmara de RF: 90 horas entre falhas (MTBF) e 5 horas para voltar (MTTR). A fábrica precisa de 98%.",
                     refs: ["Aula 09"],
                     etapas: [
                       { tipo: "regua", varia: { instrucao: "E se 96% bastassem? Qual é o maior reparo, na régua, que ainda chega lá?", pista: "procure onde a curva encontra a linha de 96%.", aceita: [3.65, 3.75], alvo: 3.7, linha: [96, "precisa de 96%"], antes: "Já passa de 96% com folga. Volte até a linha.", depois: "Ainda fica abaixo de 96%. Encurte o reparo.", certo: "3,7 horas. Dois pontos a menos de meta mais que dobram o tempo que o reparo pode levar." }, instrucao: "Sem mexer no intervalo entre falhas, qual é o maior reparo, na régua, que ainda dá pelo menos 98%?",
                         rotulo: "Tempo de reparo (MTTR)", un: "horas", min: 0.5, max: 6, passo: 0.1, inicio: 5, casas: 1, aceita: [1.75, 1.85], alvo: 1.8,
                         pista: "procure onde a curva encontra a linha de 98%.",
                         leitura: function (h) { return "90 ÷ (90 + " + w.Bancada.num(h, 1) + ") = " + w.Bancada.num(disp(h), 1) + "%"; },
                         desenhar: function (h) {
                           return w.Bancada.grafico({ x: [0.5, 6], y: [92, 100], mx: [1, 2, 3, 4, 5, 6], my: [92, 94, 96, 98, 100], ex: "horas de reparo", ey: "disponibilidade (%)",
                             f: disp, v: h, linhas: [{ y: 98, t: "precisa de 98%" }], alt: "Disponibilidade caindo com o tempo de reparo", leitura: this.leitura(h) });
                         },
                         retorno: function (h) { return h > 1.85 ? "Ainda fica abaixo de 98%. Encurte o reparo." : "Já passa de 98% com folga. Volte até a linha."; },
                         certo: function () { return "1,8 hora, contra as 5 de hoje. Parece impossível. Antes de desistir, descubra do que são feitas essas 5 horas."; } }
                     ],
                     registro: function (r) { return "Com 90 horas entre falhas, 98% pede reparo em 1,8 hora. Hoje são 5, e a disponibilidade é 94,7%."; }
                   } },
      corretiva: { nome: "Corretiva em tudo, por escrito",
                   conceito: "estratégias de manutenção",
                   texto: "A placa na parede da oficina diz 'preventiva atrapalha a produção'. Toda máquina da fábrica roda até quebrar. Ninguém decidiu isso; foi ficando, uma bronca de cada vez." },
      mttr:      { nome: "Das cinco horas, três são espera",
                   conceito: "tempo médio de reparo",
                   texto: "Duas horas de conserto. Uma esperando o telefonema chegar até alguém que autorize a parada, e duas esperando a peça vir de São Paulo. Mais da metade do tempo parado não é conserto.",
                   bancada: {
                     titulo: "As cinco horas, abertas", conceito: "Disponibilidade, MTBF e MTTR",
                     aviso: "Tempo médio de cada etapa do reparo da câmara de RF.",
                     refs: ["Aula 09"],
                     etapas: [
                       { tipo: "escolher", desenho: function () {
                           return w.Bancada.barras({ max: 3, un: " h", itens: [{ t: "Autorização", v: 1 }, { t: "Esperar a peça", v: 2 }, { t: "Conserto", v: 2 }], alt: "Autorização 1 hora, espera da peça 2 horas, conserto 2 horas" });
                         },
                         instrucao: "Qual mudança devolve mais horas à câmara?",
                         pista: "some as horas que cada opção tira.",
                         opcoes: [
                           { t: "Um conserto duas vezes mais rápido", retorno: "Tira 1 hora, e exige o máximo do Ivo. As outras 3 horas são de espera." },
                           { t: "Peça reserva e autorização já combinada", certo: true, retorno: "Tira 3 horas sem apertar um parafuso mais depressa. Era espera, e não conserto." },
                           { t: "Só a autorização já combinada", retorno: "Tira 1 hora e não custa nada. É um começo, mas a peça ainda vem de São Paulo." }
                         ] },
                       { tipo: "escolher", instrucao: "Sobram as 2 horas de conserto: 90 ÷ 92 = 97,8%. Se elas não puderem cair, o que leva a 98%?",
                         pista: "a conta tem dois números. Um deles ainda não foi tocado.",
                         opcoes: [
                           { t: "Nada: a meta continua longe", retorno: "Saiu de 94,7% para 97,8%. Falta 0,2 ponto, e não 3." },
                           { t: "Arredondar: 97,8% já é 98%", retorno: "Arredondar muda o número mostrado. A disponibilidade real continua em 97,8%." },
                           { t: "Quebrar menos vezes", certo: true, retorno: "Isso: prevenção aumenta as horas entre falhas. Reparo rápido e falha rara são as duas metades da disponibilidade." }
                         ] }
                     ],
                     registro: function () { return "Das 5 horas, 3 são espera. Com peça reserva e autorização combinada, 97,8%. O resto vem de quebrar menos."; }
                   } },
      pecas:     { nome: "Não existe gerador de RF reserva",
                   conceito: "peça crítica em estoque",
                   texto: "Quando o gerador da câmara queima, são dois dias de espera pela peça. Um reserva custa oito mil reais. Dois dias de câmara parada custam trezentos e sessenta aparelhos. O Ivo pediu em 2023." },
      sexta:     { nome: "O forno só quebra na sexta",
                   conceito: "carga e falha",
                   texto: "O forno de refluxo quebra na sexta porque a sexta é o dia do lote grande acumulado da semana. Não é o dia, é a carga. Duzentas e quarenta horas entre falhas, três para voltar: noventa e oito vírgula oito por cento, e dava para ser mais." },
      termopar:  { nome: "O forno grava o termopar, e ninguém lê",
                   conceito: "manutenção preditiva",
                   texto: "O forno registra o perfil térmico e o termopar de cada lote há dois anos. O arquivo mostra o desvio três dias antes de cada quebra. A preditiva já está paga e instalada; só não é lida." }
    },

    falas: {
      livro:     ["O livro de ocorrências: cinco paradas no mês, cinco horas cada.",
                  "Noventa horas entre falhas, cinco para voltar. Noventa e quatro vírgula sete de disponibilidade. Precisa de noventa e oito."],
      corretiva: ["A placa na parede da oficina: 'preventiva atrapalha a produção'.",
                  "Tudo roda até quebrar. Ninguém decidiu isso; foi ficando."],
      mttr:      ["No flip chart, as cinco horas abertas: uma de telefonema, duas de peça, duas de conserto.",
                  "Metade do reparo não é reparo. É gente decidindo e caminhão andando."],
      pecas:     ["A prateleira de peças: nada de gerador de RF reserva.",
                  "Oito mil reais de peça contra trezentos e sessenta aparelhos parados. Pedido em 2023, negado por custo."],
      sexta:     ["O forno de refluxo, o que só quebra na sexta. Sexta é o dia do lote grande da semana.",
                  "Não é o dia, é a carga. Duzentas e quarenta horas entre falhas, três para voltar."],
      termopar:  ["Na bancada, o registro do termopar: dois anos de arquivo, um lote por linha.",
                  "O desvio aparece três dias antes de cada quebra. Preditiva paga e instalada. Ninguém abre."]
    },

    depoimentos: [
      { id: "dep_ep09_ivo", quem: "ivo", gatilho: "corretiva",
        falas: ["Se não quebrou, não mexe. Eu digo isso porque toda vez que eu mexi, a produção reclamou da parada.",
                "Então eu parei de mexer e espero quebrar. Aí ninguém reclama de mim. Reclama da máquina.",
                "Eu tenho o termopar gravado há dois anos. Ninguém nunca perguntou o que tem lá."] }
    ],

    diag: {
      sintoma: ["A câmara para cinco horas de cada vez e a disponibilidade é de noventa e quatro vírgula sete por cento",
                "O Ivo é lento",
                "As máquinas são velhas"],
      causa: ["Corretiva em tudo: ninguém previne, ninguém lê o termopar, a peça não existe e a parada espera autorização",
              "Falta gente na manutenção",
              "O forno é de má qualidade"],
      alavanca: ["Trocar a câmara por uma nova",
                 "Regra de parada, peça crítica em estoque e a preditiva que o forno já grava",
                 "Terceirizar a manutenção"],
      corretas: { sintoma: 0, causa: 0, alavanca: 1 }
    },

    objecoes: [
      { texto: "Preventiva é parar máquina que está funcionando. A produção não deixa.",
        errado: "A produção deixa parar cinco horas de surpresa e não deixa parar duas horas marcadas?",
        respostas: [
          { ach: "livro", ganho: 35,
            reacao: "Cinco paradas de cinco horas. Vinte e cinco horas de surpresa por mês. Duas horas marcadas por semana são oito. Eu nunca somei." },
          { ach: "corretiva", ganho: 20,
            reacao: "'Preventiva atrapalha a produção', na minha parede. Fui eu que escrevi. Vou tirar." }
        ],
        depoimento: { id: "dep_ep09_ivo", ganho: 55, rotulo: "O que o Ivo disse à câmera",
          reacao: "Eu parei de mexer para ninguém reclamar de mim. Reclamam da máquina. A máquina sou eu, no fim das contas. Está bem." } },
      { texto: "O forno só quebra na sexta. É azar, é o dia.",
        errado: "O que a sexta tem que a terça não tem?",
        respostas: [
          { ach: "sexta", ganho: 30,
            reacao: "O lote grande da semana. Não é o dia, é a carga. Isso eu sabia e chamava de azar, porque azar não é culpa de ninguém." },
          { ach: "termopar", ganho: 30,
            reacao: "Dois anos de termopar gravado. O forno avisa três dias antes e eu nunca abri o arquivo. Preditiva de graça, na gaveta, igual à da Sandra." }
        ] },
      { texto: "Quando quebra, eu conserto rápido. O problema é que ninguém me deixa parar e a peça não chega.",
        errado: "Então, das cinco horas, quantas são conserto?",
        respostas: [
          { ach: "mttr", ganho: 30,
            reacao: "Duas de conserto, três de espera. Metade do meu tempo de reparo é gente decidindo e caminhão andando." },
          { ach: "pecas", ganho: 25,
            reacao: "Um gerador reserva de oito mil reais contra dois dias de fábrica parada. Eu pedi em 2023. Vou pedir de novo, com a conta." }
        ] }
    ],

    orcamento: { reais: 25000, horas: 40 },
    mudancas: [
      { id: "regra", nome: "Regra escrita de parada: o Ivo para a máquina sem pedir",
        custo: { reais: 0, horas: 10 }, aula: 9, bom: true,
        visivel: "A hora do telefonema some do tempo de reparo",
        efeitos: { disp: +1.2 } },
      { id: "pecas", nome: "Gerador de RF e fixture reserva na prateleira",
        custo: { reais: 9000, horas: 6 }, aula: 9, bom: true,
        visivel: "Os dois dias de espera pela peça viram vinte minutos",
        efeitos: { disp: +1.5 } },
      { id: "preditiva", nome: "Ler o termopar do forno toda segunda, e o Téo faz a inspeção diária",
        custo: { reais: 1500, horas: 16 }, aula: 9, bom: true,
        visivel: "O forno avisa três dias antes, e alguém ouve",
        efeitos: { disp: +0.6, retrab: -0.2 } },
      { id: "nova", nome: "Comprar uma câmara de teste nova, de duzentos mil",
        custo: { reais: 200000, horas: 20 }, aula: 9, bom: false,
        visivel: "Máquina nova não quebra",
        efeitos: { disp: +3 },
        invisivel: { texto: "Máquina nova quebra, só que mais tarde, e com a mesma espera de peça e de telefonema. E a verba não existe.",
                     efeitos: { lucro: -20 } } },
      { id: "terceirizar", nome: "Terceirizar a manutenção com contrato de emergência",
        custo: { reais: 24000, horas: 8 }, aula: 9, bom: false,
        visivel: "Técnico externo em quatro horas, sempre",
        efeitos: { disp: +0.5 },
        invisivel: { texto: "Quatro horas de chegada mais duas de conserto: o tempo de reparo subiu para seis. E o Ivo, que conhecia a máquina, virou quem abre a porta para o técnico.",
                     efeitos: { disp: -1.5, lucro: -6 } } },
      { id: "sabado", nome: "Manutenção só aos sábados, fora do horário de produção",
        custo: { reais: 12000, horas: 20 }, aula: 9, bom: false,
        visivel: "A produção nunca para para manutenção",
        efeitos: { disp: +0.8 },
        invisivel: { texto: "A câmara não espera o sábado para quebrar. As paradas de surpresa continuaram, e o Ivo passou a trabalhar seis dias.",
                     efeitos: { disp: -0.5, lucro: -5, retrab: +0.3 } } }
    ],

    mapas: {
      oficina: {
        sala: "ep09_oficina",
        linhas: [
          "##################",
          "#.QQQ.......F....#",
          "#................#",
          "#..BBB.....MM....#",
          "#................#",
          "#..PPP..PPP......#",
          "#................#",
          "#..........AA....#",
          "#..........AA....#",
          "#....p......@....#",
          "##################"
        ],
        objetos: [
          { id: "quadro_ind", x: 2, y: 1 }, { id: "flip", x: 12, y: 1 },
          { id: "bancada", x: 3, y: 3 }, { id: "prateleira", x: 3, y: 5 }, { id: "prateleira", x: 8, y: 5 },
          { id: "palete", x: 11, y: 7 }
        ],
        legenda: {
          ".": { tile: "piso_epoxi" }, "#": { tile: "parede", solido: true },
          "M": { tile: "mesa_pc", solido: true },
          "Q": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "F": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "B": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "P": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "A": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "p": { tile: "porta_vidro", solido: true }, "@": { tile: "porta_vidro", solido: true }
        },
        spawn: { x: 8, y: 8 },
        local: "🔧 UAI-FI · oficina da manutenção",
        luz: { cor: "#e8dcc4", alpha: 0.08 },
        musica: "fabrica",
        pontos: [
          { x: 11, y: 3, id: "livro", rotulo: "Livro de ocorrências" },
          { x: 2, y: 1, id: "corretiva", rotulo: "A placa da oficina" },
          { x: 12, y: 1, id: "mttr", rotulo: "As cinco horas, abertas" },
          { x: 3, y: 5, id: "pecas", rotulo: "Prateleira de peças" },
          { x: 3, y: 3, id: "bancada", rotulo: "Bancada do Ivo" },
          { x: 5, y: 9, id: "porta_linha", rotulo: "Corredor da linha" },
          { x: 12, y: 9, id: "saida", rotulo: "Voltar à sala de reuniões" }
        ],
        npcs: [
          { x: 7, y: 4, elenco: "ivo", dir: 0 },
          { x: 14, y: 6, elenco: "kaua", dir: 1,
            falas: ["Eu perguntei por que a preventiva atrapalha a produção. O Ivo disse: 'pergunta para a produção'.",
                    "A produção disse: 'pergunta para o Ivo'."] }
        ],
        chegada: {
          mensagem: ["A câmara para cinco horas por vez e o forno quebra na sexta. Uma dessas duas frases é mentira, e não é a primeira.",
                     "Seis coisas para anotar: quatro aqui na oficina e duas na linha."],
          humor: "pensativo"
        }
      },
      linha: {
        sala: "ep09_linha",
        linhas: [
          "####################",
          "#..FFFF....RR......#",
          "#..FFFF....RR......#",
          "#..........RR......#",
          "#..................#",
          "#.eeeeeeee.........#",
          "#..........BBB.....#",
          "#..................#",
          "#........p.........#",
          "#..................#",
          "####################"
        ],
        objetos: [
          { id: "forno", x: 3, y: 1 }, { id: "camara_rf", x: 11, y: 1 },
          { id: "bancada", x: 11, y: 6 }
        ],
        legenda: {
          ".": { tile: "piso_epoxi" }, "#": { tile: "parede", solido: true },
          "e": { tile: "esteira" },
          "F": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "R": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "B": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "p": { tile: "porta_vidro", solido: true }
        },
        spawn: { x: 9, y: 9 },
        local: "🏭 UAI-FI · forno e câmara",
        luz: { cor: "#e8dcc4", alpha: 0.08 },
        musica: "fabrica",
        pontos: [
          { x: 3, y: 2, id: "sexta", rotulo: "O forno de refluxo" },
          { x: 11, y: 6, id: "termopar", rotulo: "Registro do termopar" },
          { x: 9, y: 8, id: "porta_oficina", rotulo: "Voltar à oficina" }
        ],
        npcs: [
          { x: 8, y: 3, elenco: "teo", dir: 0,
            falas: ["Sexta é o dia do lote grande. Todo mundo sabe. O forno trabalha o dobro e quebra. Aí dizem que é o dia.",
                    "O termopar grava tudo. Eu já vi o arquivo. Ninguém pede."] },
          { x: 14, y: 4, elenco: "waguinho", dir: 1,
            falas: ["Quando a câmara para, eu ligo para o Ivo. O Ivo liga para o chefe. O chefe pergunta se pode parar. Ela já está parada.",
                    "Três horas assim. Depois duas de conserto. Eu cronometrei. É o que eu faço."] }
        ]
      }
    },
    inicio: "oficina",
    extras: {
      bancada: ["A bancada do Ivo: ferramenta limpa, arrumada, e uma pilha de ordens de serviço fechadas com a mesma frase: 'trocada a peça'.",
                "Nenhuma diz por que a peça quebrou. Corretiva não pergunta por quê."]
    },

    donoFalas: {
      incompleto: "Você anotou {n} de {total}. Passa na linha e volta, que eu quero ver se você acha o forno na sexta.",
      diag: ["Certo. Me diz na ordem: o que o número mostra, o que produz esse número, e onde dá para mexer sem a produção reclamar de mim."],
      posDiag: ["Peça reserva, regra de parada e o termopar que eu já tenho. Nada disso é comprar máquina.",
                "Você tem vinte e cinco mil reais e quarenta horas. Monta o plano. Se tiver 'terceirizar', eu abro a porta para o técnico e vou embora."]
    },
    perdeu: "O Ivo não cedeu. Ele sabe que a máquina para; o que você não mostrou é que a maior parte da parada é espera, não conserto. Tenta de novo com as cinco horas abertas.",

    epilogo: {
      mudou: "Na segunda o Ivo abriu o arquivo do termopar pela primeira vez e achou o desvio de sexta três dias antes. Na quarta havia um gerador de RF reserva na prateleira, e na quinta a câmara parou por regra escrita, sem telefonema, e voltou em duas horas em vez de cinco. A disponibilidade fechou o mês em noventa e oito por cento.",
      consequencia: "Com a câmara disponível, o teste passou a entregar o que a empresa vende, e a pergunta mudou de lugar: a Cláudia quer saber por que o lucro subiu e quanto custa cada aparelho a mais. A resposta dela é uma planilha de custo cheio, e é nela que o próximo pedido grande vai bater.",
      semMudanca: { texto: "Mais cinco paradas, mais vinte e cinco horas. Na sexta o forno quebrou de novo, no lote grande, e o termopar gravou tudo para ninguém ler.",
                    efeitos: { disp: -0.5, lucro: -3 } }
    },

    tag: {
      fundo: "fabrica",
      falas: [
        { quem: { nome: "Ivo Beltrão", tag: "à câmera", elenco: "ivo" }, texto: "Eu parei a câmara na quinta sem ligar para ninguém. Regra escrita." },
        { quem: { nome: "Ivo Beltrão", tag: "à câmera", elenco: "ivo" }, texto: "Esperei a bronca. Não veio." },
        { quem: { nome: "Ivo Beltrão", tag: "à câmera", elenco: "ivo" }, texto: "Não sei o que fazer com uma quinta-feira sem bronca. Vou ler o termopar." }
      ]
    }
  });
})(window);
