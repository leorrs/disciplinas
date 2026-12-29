/* ============================================================
   Chrono Falha — conteudo_cap13.js
   Capítulo 13 (Aula 13) e FINAL DA TEMPORADA: a teleconferência
   da noite de 27 de janeiro de 1986. Missão: sustentar a
   recomendação técnica de não lançar abaixo de 12 °C depois da
   pausa off-line em que ela foi revertida.
   NPCs fictícios representativos; o epílogo conta a história real.
   ============================================================ */
(function (w) {
  "use strict";

  var RAND = { sprite: "af_ellis_rand", corpo: "A", pele: 1, cabelo: { estilo: 1, cor: 6 }, mobilidade: "pe", roupa: "terno" };
  var BOYD = { sprite: "af_boyd", corpo: "A", pele: 2, cabelo: { estilo: 5, cor: 5 }, mobilidade: "pe", roupa: "jaleco", oculos: true, barba: true };
  var NAOMI = { sprite: "af_naomi", corpo: "B", pele: 4, cabelo: { estilo: 8, cor: 0 }, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var WALT = { sprite: "af_walt", corpo: "A", pele: 3, cabelo: { estilo: 2, cor: 1 }, mobilidade: "cadeira", roupa: "campo" };

  w.Capitulo.montar({
    id: "cap13", aula: 13,
    titulo: "Capítulo 13: a noite em que trocaram de chapéu",
    epoca: "Teleconferência · 27 de janeiro de 1986",
    conceitoChave: "falha sistêmica, normalização do desvio e ônus da prova",
    viagem: { ano: 1986, lugar: "SALA DE TELECONFERÊNCIA", detalhe: "27 de janeiro, 20h45 · o painel aberto, o lançamento marcado para amanhã" },
    kit: "Ata assinada da recomendação técnica",
    cartao: {
      titulo: "A ÚLTIMA MISSÃO",
      sub: "27 de janeiro de 1986 · 20h45 · sala de teleconferência",
      texto: "Esta é a única época em que a peça não é o problema. Todo mundo aqui já sabe o que a " +
             "borracha fria faz: os engenheiros recomendaram, por escrito, não lançar abaixo de 12 °C. " +
             "Daqui a pouco vem a pausa off-line em que essa recomendação vai ser revertida por decisão " +
             "de gestão. A sua missão não é descobrir nada. É fazer a recomendação SOBREVIVER à reunião.",
      botao: "Entrar em 1986 ▶"
    },
    elenco: {
      rand: { nome: "Ellis Rand", tag: "vice-presidência de engenharia", av: RAND },
      boyd: { nome: "Boyd", tag: "engenharia de juntas do propulsor", av: BOYD },
      naomi: { nome: "Naomi", tag: "análise de dados de voo", av: NAOMI },
      walt: { nome: "Walt", tag: "técnico de recuperação dos propulsores", av: WALT }
    },
    chegada: [
      "Sala fria, cheiro de café requentado, o viva-voz no meio da mesa. Do outro lado da linha, gente com pressa e um foguete na plataforma.",
      "Seis evidências, e nenhuma delas é uma peça quebrada. Aula 13: a falha desta noite acontece na SALA. Preste atenção em quem tem que provar o quê, e em quem manda no gráfico."
    ],

    ev: {
      oring: { nome: "A borracha que precisa reagir em milésimos", conceito: "Vedação depende de resiliência",
        texto: "Boyd desenha a junta de campo no quadro: na ignição, a pressão sobe tão rápido que as paredes do propulsor abrem uma fresta por alguns milésimos de segundo. O anel de vedação precisa saltar e preencher essa fresta ANTES da chama passar. Borracha fria fica dura e responde devagar. Não é uma questão de resistência do material: é uma questão de velocidade de resposta, e a velocidade despenca com a temperatura." },
      blowby: { nome: "Os voos que já mostraram fuligem", conceito: "Correlação entre frio e dano",
        texto: "Levantamento de Naomi sobre voos anteriores: em vários deles houve blow-by, gás quente passando pelo anel primário, com erosão e fuligem entre os anéis. O caso mais grave de todos foi o voo lançado no dia mais frio da série, a cerca de 12 °C. Não é um caso isolado: é a extremidade fria da experiência acumulada, e ela é justamente a pior." },
      previsao: { nome: "Amanhã será o mais frio de todos", conceito: "Condição fora de toda experiência anterior",
        texto: "Boletim da noite: madrugada abaixo de zero, com previsão de cerca de -2 °C na plataforma no horário marcado para o lançamento e formação de gelo na estrutura. O voo mais frio da história do programa tinha sido a 12 °C, e foi o de pior dano. Amanhã não é um pouco mais frio: é catorze graus abaixo de qualquer experiência que este programa possua. Estaríamos extrapolando para fora de todo o conjunto de dados." },
      grafico: { nome: "O gráfico sem o grupo de controle", conceito: "Dado apresentado sem os casos sem dano",
        texto: "Os slides levados à reunião mostram apenas os voos que TIVERAM dano nos anéis. Assim dispostos, os pontos parecem espalhados e a correlação com a temperatura some. Naomi refaz o gráfico incluindo também os voos SEM dano: aí a figura fica evidente, porque todos os voos sem dano estão na faixa quente. O dado sempre esteve completo; a apresentação é que estava pela metade." },
      onus: { nome: "A pergunta virou do avesso", conceito: "Inversão do ônus da prova",
        texto: "Anotação da ata, dita ao viva-voz: pedem à empresa que PROVE que é inseguro lançar. Durante todo o programa a regra foi a inversa: só se voa quando se prova que é seguro. A pergunta virou do avesso no meio da reunião e ninguém protestou. Quando o ônus da prova troca de lado, a ausência de certeza deixa de ser motivo para parar e passa a ser autorização para seguir." },
      chapeu: { nome: "A frase dita na pausa", conceito: "Normalização do desvio e pressão organizacional",
        texto: "Na pausa off-line, longe do viva-voz, alguém da direção diz a um colega que é hora de tirar o chapéu de engenheiro e colocar o de gerente. Nos cinco minutos seguintes, a recomendação técnica assinada é revertida, e quem discorda não é ouvido nem registrado. Ninguém nesta sala quer matar sete pessoas. É exatamente por isso que o caso é assustador: a falha não precisa de vilão, precisa só de um processo que permita isso." }
    },

    /* A sala de reunião era um retângulo de 32 cópias do tile "mesa" no meio
       de uma cena que é, justamente, uma REUNIÃO. Agora ela tem a mesa oval de
       teleconferência do cenario.js (6×3, com o telefone de conferência
       desenhado no centro), as cadeiras em volta e o quadro branco do Boyd.
       A solidez continua declarada célula a célula: R e r são a mesa,
       Q e q são o quadro, C é cadeira, F o flip chart, B o bebedouro do
       corredor (a "pausa off-line"). Só o CANTO de cada móvel leva `obj`. */
    mapaA: {
      sala: "cap13_a",
      linhas: [
        "########################",
        "#..Qqq.....cc........F.#",
        "#......................#",
        "#....C.C.C.............#",
        "#....Rrrrrr............#",
        "#....rrrrrr............#",
        "#....rrrrrr............#",
        "#.....C.C.C.........B..#",
        "#....................p.#",
        "########################"
      ],
      legenda: {
        ".": { tile: "tapete" }, "#": { tile: "parede", solido: true },
        R: { tile: "tapete", solido: true, obj: "mesa_reuniao" },
        r: { tile: "tapete", solido: true },
        Q: { tile: "tapete", solido: true, obj: "quadro_ind" },
        q: { tile: "tapete", solido: true },
        C: { tile: "tapete", solido: true, obj: "cadeira" },
        F: { tile: "tapete", solido: true, obj: "flip" },
        B: { tile: "tapete", solido: true, obj: "bebedouro" },
        c: { tile: "console", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "☎️ Sala de teleconferência · 27/01/1986 · 20h45",
      luz: { cor: "#cdd9ff", alpha: 0.10 },
      pontos: [
        { x: 4, y: 1, id: "oring", rotulo: "Quadro branco de Boyd" },
        { x: 11, y: 1, id: "previsao", rotulo: "Boletim meteorológico" },
        { x: 9, y: 6, id: "onus", rotulo: "Ata da reunião" },
        { x: 6, y: 4, id: "grafico", rotulo: "Slides sobre a mesa" },
        { x: 20, y: 7, id: "chapeu", rotulo: "Corredor da pausa off-line" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Sala da vice-presidência" }
      ],
      npcs: [
        { x: 4, y: 4, id: "boyd", nome: "Boyd", avatar: BOYD, dir: 0 },
        { x: 11, y: 5, id: "walt", nome: "Walt", avatar: WALT, dir: 0 },
        { x: 4, y: 6, id: "naomi", nome: "Naomi", avatar: NAOMI, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap13_b",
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
      local: "🏢 Sala da vice-presidência · o viva-voz esperando",
      luz: { cor: "#ffe4bd", alpha: 0.10 },
      pontos: [{ x: 7, y: 5, id: "porta_reuniao", rotulo: "Voltar à sala de reunião" }],
      npcs: [{ x: 3, y: 2, id: "rand", nome: "Ellis Rand", avatar: RAND, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_reuniao: "A" },

    achados: {
      oring: {
        ev: "oring",
        falas: ["No quadro branco, o desenho da junta de campo com o anel de vedação em corte, feito às pressas e explicado três vezes esta noite.",
                "Na ignição, a pressão sobe tão rápido que as paredes do propulsor abrem uma fresta por alguns milésimos de segundo. O anel precisa saltar e preencher essa fresta ANTES de a chama passar.",
                "Borracha fria fica dura e responde devagar. Não é resistência: é velocidade de resposta."],
        prof: "Guarde a formulação dele, porque é a que atravessa a mesa. Não diga que o anel fica fraco: diga que ele fica LENTO, e que o foguete não espera. Quem não é engenheiro entende lentidão."
      },
      boyd: {
        falas: [{ q: "boyd", t: "Eu escrevi a recomendação. Doze graus, por escrito, assinada. Está na mesa deles agora." },
                { q: "boyd", t: "E daqui a pouco vão me perguntar se eu tenho certeza. Eu não tenho certeza, ninguém tem, nunca voamos nessa temperatura. É exatamente esse o meu ponto, e eles vão usá-lo contra mim." }]
      },
      naomi: {
        ev: "blowby",
        falas: [{ q: "naomi", t: "Eu levantei todos os voos com dano nos anéis. Blow-by, erosão, fuligem entre o primário e o secundário." },
                { q: "naomi", t: "E o pior de todos foi o voo mais frio da série, a uns doze graus. Não é um ponto solto: é a ponta fria da nossa experiência, e ela é justamente a pior." },
                { q: "naomi", t: "Eu tenho os dois conjuntos na pasta desde ontem, com dano e sem dano. Ninguém me pediu os voos sem dano, então eu não coloquei no slide." },
                { q: "naomi", t: "Estou dizendo isso em voz alta porque é a parte que eu vou carregar. Ninguém me proibiu de nada. Eu só respondi exatamente a pergunta que me fizeram." }],
        prof: "Ela te deu a correlação e, sem querer, a chave da noite: repare COMO essa informação foi parar nos slides lá dentro."
      },
      previsao: {
        ev: "previsao",
        falas: ["O boletim da noite na mesa: madrugada abaixo de zero, cerca de dois graus negativos na plataforma na hora marcada para o lançamento, gelo se formando na estrutura.",
                "O voo mais frio que este programa já teve foi a doze graus positivos. E foi o de pior dano."],
        prof: "Faça a subtração em voz alta na reunião: amanhã é catorze graus abaixo de qualquer coisa que já se voou. Isso não é uma margem apertada, é extrapolar para fora de todo o conjunto de dados."
      },
      grafico: {
        ev: "grafico", requer: "blowby",
        bancada: {
          titulo: "Os pontos que faltavam", conceito: "Dados que faltam no gráfico", aviso: "23 voos anteriores ao acidente. Temperaturas convertidas para °C.", refs: ["Aula 13", "Relatório da Comissão Rogers, 1986"],
          etapas: [
            { tipo: "prever", desenho: function () { return w.Bancada.voos(false); }, instrucao: "Este é o gráfico levado à reunião: só os voos com dano. Só com esses voos, dá para saber se o frio aumenta a chance de dano?",
              opcoes: [ { t: "Não: há dano no frio e no calor", volta: "O gráfico só tinha voos com dano. Falta a base de comparação." }, { t: "Sim, sem dúvida", volta: "Pode até ser, mas este gráfico não prova." }, { t: "Não dá para saber: faltam os voos sem dano", certo: true } ], depois: "Naquela noite, o gráfico passou por prova de que o frio não importava. Agora veja os voos que ficaram de fora." },
            { tipo: "escolher", desenho: function () { return w.Bancada.voos(true); }, instrucao: "Com os 23 voos, compare os dois lados dos 18 °C. O que aparece?",
              pista: "conte, de cada lado, quantos voos não tiveram dano.",
              opcoes: [
                { t: "Abaixo de 18 °C, todo voo teve dano", certo: true, retorno: "Isso: 4 em 4 no frio, contra 3 em 19 no calor. Faltavam os 16 voos sem dano." },
                { t: "O dano não depende da temperatura", retorno: "Conte de novo: no lado frio não existe nenhum voo sem dano." },
                { t: "Acima de 18 °C nunca há dano", retorno: "Há 3 voos com dano no lado quente. O frio aumenta a chance, mas não é a única causa." }
              ] },
            { tipo: "escolher", instrucao: "O voo mais frio foi a cerca de 12 °C. A previsão é de −2 °C. O que o gráfico garante?",
              pista: "existe algum ponto perto de −2 °C?",
              opcoes: [
                { t: "Que o dano será igual ao do voo a 12 °C", retorno: "Nenhum voo foi feito a −2 °C. A tendência aponta para pior." },
                { t: "Nada: é fora de toda a experiência", certo: true, retorno: "Isso. São 14 °C abaixo do ponto mais frio. Sem dado que mostre segurança, não se voa." },
                { t: "Que é seguro, porque nenhum voo foi perdido", retorno: "Os 23 voos voltaram em outras temperaturas. Não dizem nada sobre −2 °C." }
              ] }
          ],
          registro: function () { return "Com os 23 voos: abaixo de 18 °C, dano em 4 de 4. Acima, em 3 de 19. A −2 °C não há dado nenhum."; }
        },
        trava: ["Antes de olhar como o dado foi apresentado, saiba qual é o dado. Fale com a Naomi, que levantou os voos."],
        falas: ["Os slides que foram para a reunião estão sobre a mesa. Todos mostram apenas os voos que TIVERAM dano.",
                "Dispostos assim, os pontos parecem espalhados e a relação com a temperatura desaparece.",
                "Naomi pega uma folha e refaz o gráfico incluindo também os voos SEM dano. Todos eles ficam na faixa quente. A figura fica evidente."],
        prof: "Esta é a evidência mais importante da noite e a mais transferível para a vida de vocês. O dado nunca esteve errado: a APRESENTAÇÃO estava pela metade. Gráfico sem grupo de controle não é análise, é ilustração."
      },
      walt: {
        falas: [{ q: "walt", t: "Eu recupero esses propulsores no mar e abro as juntas. Vejo fuligem entre os anéis desde sempre." },
                { q: "walt", t: "Da primeira vez, foi um susto enorme na equipe inteira. Da quinta, virou item de relatório. Agora é uma linha que a gente preenche e segue." }]
      },
      onus: {
        ev: "onus",
        falas: ["A ata da reunião, aberta, com a anotação da última hora: pediram à empresa que PROVE que é inseguro lançar.",
                "Durante o programa inteiro a regra foi a inversa: só se voa quando se prova que é seguro.",
                "A pergunta virou do avesso no meio da reunião e ninguém protestou."],
        prof: "Aula 13 em uma frase: quando o ônus da prova troca de lado, a ausência de certeza deixa de ser motivo para parar e vira autorização para seguir. Repare que nenhuma peça mudou. Só a pergunta."
      },
      chapeu: {
        ev: "chapeu", requer: "onus",
        trava: ["Fora de contexto, aquela conversa de corredor é só uma conversa. Entenda antes o que aconteceu com a pergunta na sala."],
        falas: ["No corredor, durante a pausa off-line, longe do viva-voz, alguém da direção diz a um colega que é hora de tirar o chapéu de engenheiro e colocar o de gerente.",
                "Nos cinco minutos seguintes, a recomendação técnica assinada é revertida. Quem discorda não é ouvido nem registrado.",
                "Ninguém nesta sala quer matar ninguém. Todos aqui são competentes e estão cansados."],
        prof: "É por isso que este é o último capítulo. Não há vilão, não há incompetência, não há peça ruim. Há um processo que permitiu reverter uma recomendação técnica sem registrar a discordância. Falha sistêmica é isto, e você vai encontrar muito mais desta do que de fratura na sua vida profissional."
      }
    },

    decisor: { npc: "rand", elenco: "rand", cargo: "vice-presidência de engenharia da empresa" },
    gate: {
      incompleto: "Eu tenho o viva-voz aberto e o cliente esperando. Com {n} de {total} pontos eu não sustento nada lá dentro. Traga tudo o que existir.",
      pedeLaudo: "Certo. Antes de eu voltar ao viva-voz, monte a estrutura: o que aconteceria, qual é o mecanismo e qual é a causa de fundo. Eu não posso gaguejar nessa mesa.",
      posLaudo: "A junta, o frio e uma decisão tomada com a pergunta invertida. Fale. Você tem os cinco minutos da pausa, e nem um a mais."
    },
    laudo: {
      modo: ["Falha da junta de campo do propulsor sólido, com gás quente escapando pela lateral logo após a ignição",
             "Explosão do tanque externo por sobrepressão",
             "Perda de controle por falha dos motores principais"],
      mecanismo: ["O anel de vedação frio não sela a tempo na abertura da junta durante a pressurização inicial",
                  "Fadiga da estrutura do propulsor pelos voos anteriores",
                  "Corrosão do propulsor pela água do mar na recuperação"],
      causa: ["Erro de fabricação no lote dos anéis de vedação",
              "Decisão organizacional que reverteu a recomendação técnica, com o ônus da prova invertido e um histórico de dano já normalizado",
              "Condição meteorológica imprevisível na manhã do lançamento"],
      corretas: { modo: 0, mecanismo: 0, causa: 1 },
      retornos: {
        modo: { 1: "O caderno aponta para a junta do propulsor, e não para o tanque.", 2: "Os motores principais não aparecem no caderno. Veja a fuligem entre os anéis." },
        mecanismo: { 1: "O dano dos voos anteriores é fuligem e erosão nos anéis, e não fadiga da estrutura.", 2: "Nenhuma evidência fala de corrosão. Fala de borracha fria." },
        causa: { 0: "Os anéis não têm defeito de lote. Estão frios demais para reagir a tempo.", 2: "A previsão era conhecida na véspera, e a equipe técnica avisou." }
      }
    },

    objecoes: [
      { texto: "Nós não temos dado conclusivo. Você mesmo admite que nunca voamos nessa temperatura. Isso é opinião, não é engenharia.",
        errado: "Falta de dado no ponto frio é motivo para parar, não para seguir. Que evidências mostram a extrapolação e a correlação que estava escondida na apresentação?",
        respostas: [
          { ev: "previsao", ganho: 20, reacao: "Catorze graus abaixo de tudo que já voamos... dito assim, não é margem apertada, é território desconhecido." },
          { ev: "grafico", ganho: 30, reacao: "Espera. Com os voos SEM dano no mesmo gráfico a correlação salta aos olhos. Esse slide que eu levei para a mesa está pela metade. Eu apresentei isso." }
        ] },
      { texto: "Já voamos com fuligem entre os anéis várias vezes e nunca aconteceu nada. Existe o anel secundário como reserva.",
        errado: "Ter sobrevivido não é o mesmo que ser seguro, e o secundário depende da mesma temperatura. Que evidências mostram como a junta funciona e o que o histórico realmente diz?",
        respostas: [
          { ev: "oring", ganho: 20, reacao: "Se a borracha fria fica lenta, ela fica lenta nos DOIS anéis. O secundário não é redundância, é o mesmo material na mesma temperatura." },
          { ev: "blowby", ganho: 20, reacao: "E o pior dano de toda a série foi no voo mais frio. Nós tratamos isso como item de relatório, não como aviso." }
        ] },
      { texto: "A decisão já foi tomada na pausa e a recomendação foi revertida. Eu não vou reabrir isso e desautorizar a minha própria direção.",
        errado: "É exatamente a reabertura que importa, e ela se sustenta em processo, não em opinião. Que evidências mostram o que houve com a pergunta e com o registro?",
        respostas: [
          { ev: "onus", ganho: 20, reacao: "Pediram que a gente provasse ser INSEGURO. Durante quinze anos foi o contrário. Eu deixei essa pergunta passar sem dizer nada." },
          { ev: "chapeu", ganho: 20, reacao: "Tirar o chapéu de engenheiro... Se isso ficar em ata, ninguém no mundo consegue defender essa decisão amanhã. Me dá a caneta. Eu volto ao viva-voz e mantenho a recomendação, por escrito, com a discordância registrada." }
        ] }
    ],

    vitoria: {
      alternativa: "Rand volta ao viva-voz e mantém a recomendação técnica por escrito, com a discordância registrada em ata e o gráfico completo anexado. O lançamento é adiado. A missão 51-L sai quatro dias depois, com 18 °C na plataforma, e a tripulação de sete pessoas volta para casa. As juntas de campo são redesenhadas nos meses seguintes, com aquecedores e terceiro anel, e a regra volta ao lugar: voa-se quando se prova que é seguro, nunca o contrário.",
      real: "Na nossa linha do tempo, a recomendação foi revertida na pausa off-line e o lançamento foi autorizado. Em 28 de janeiro de 1986 o ônibus espacial Challenger foi lançado às 11h38, com cerca de 2 °C de temperatura ambiente na plataforma depois de uma madrugada abaixo de zero, e com a junta de campo do propulsor direito estimada em torno de -2 °C, bem mais fria que o ar; essa junta falhou na ignição, com a primeira fumaça cinzenta registrada 0,678 segundo após a decolagem, e a 73 segundos de voo o veículo se desintegrou. Morreram Francis Scobee, Michael Smith, Judith Resnik, Ellison Onizuka, Ronald McNair, Gregory Jarvis e a professora Christa McAuliffe. A Comissão Rogers concluiu que a causa técnica era conhecida e a causa raiz era organizacional: uma cultura que normalizou o desvio, inverteu o ônus da prova e tratou como aceitável um dano recorrente. O anexo de Richard Feynman fecha com a frase que virou lema desta disciplina: para uma tecnologia bem-sucedida, a realidade deve ter precedência sobre as relações públicas, porque a natureza não pode ser enganada.",
      refs: ["Report of the Presidential Commission on the Space Shuttle Challenger Accident (1986), vol. I e Appendix F (Feynman)",
             "VAUGHAN, D. (1996) — The Challenger Launch Decision: normalização do desvio",
             "Referências da Aula 13 do pack"]
    },
    derrota: {
      real: "A reunião termina com a recomendação revertida e o lançamento autorizado. Em 28 de janeiro de 1986 o Challenger é lançado às 11h38, com cerca de 2 °C de temperatura ambiente na plataforma e a junta do propulsor direito estimada em torno de -2 °C, e se desintegra 73 segundos depois: morrem Francis Scobee, Michael Smith, Judith Resnik, Ellison Onizuka, Ronald McNair, Gregory Jarvis e Christa McAuliffe. A Comissão Rogers concluiu que a informação técnica existia, estava correta e estava na sala. O que faltou foi um processo capaz de deixá-la sobreviver à reunião.",
      refs: ["Report of the Presidential Commission on the Space Shuttle Challenger Accident (1986)",
             "VAUGHAN, D. (1996) — The Challenger Launch Decision",
             "Referências da Aula 13 do pack"],
      dica: "Rand não é o vilão: ele está com medo do cliente e da própria direção. Contra 'não temos dado conclusivo', a extrapolação e o gráfico completo; contra 'já voamos assim', a lentidão da borracha fria nos dois anéis; contra 'a decisão já foi tomada', a inversão do ônus e a frase da pausa."
    }
  });
})(window);
