/* ============================================================
   Chrono Falha — conteudo_cap11.js
   Capítulo 11 (Aula 11): canteiro do vão leste da Bay Bridge,
   março de 2013. Missão: convencer a gerência de obra a não
   tensionar as hastes A354 grau BD galvanizadas sem alívio de
   hidrogênio, e a drenar os alojamentos alagados.
   NPCs fictícios representativos; epílogo factual (refs Aula 11).
   ============================================================ */
(function (w) {
  "use strict";

  var FRANK = { sprite: "af_frank_delaney", corpo: "A", pele: 1, cabelo: { estilo: 0, cor: 5 }, mobilidade: "pe", roupa: "terno" };
  var LEILA = { sprite: "af_leila", corpo: "B", pele: 3, cabelo: { estilo: 1, cor: 0 }, hijab: true, corHijab: 1, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var DUKE = { sprite: "af_raj", corpo: "A", pele: 4, cabelo: { estilo: 2, cor: 0 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var PRIYA = { sprite: "af_priya", corpo: "B", pele: 4, cabelo: { estilo: 5, cor: 0 }, mobilidade: "cadeira", roupa: "campo", oculos: true };

  w.Capitulo.montar({
    id: "cap11", aula: 11,
    titulo: "Capítulo 11: as hastes que quebraram sozinhas",
    epoca: "Vão leste da Bay Bridge · março de 2013",
    conceitoChave: "fragilização por hidrogênio e fratura intergranular",
    viagem: { ano: 2013, lugar: "SAN FRANCISCO BAY", detalhe: "março · o vão novo esperando o tensionamento" },
    kit: "Medidor de dureza portátil",
    cartao: {
      titulo: "VÃO LESTE DA BAY BRIDGE",
      sub: "San Francisco · março de 2013 · véspera do tensionamento",
      texto: "Noventa e seis hastes de aço de alta resistência vão travar os apoios sísmicos do vão novo. " +
             "Elas foram fabricadas em 2008, galvanizadas, e ficaram anos guardadas dentro dos alojamentos, " +
             "onde entrou água da chuva. Depois de amanhã elas serão tensionadas de uma vez. A abertura " +
             "da ponte tem data marcada e política em cima.",
      botao: "Entrar em 2013 ▶"
    },
    elenco: {
      frank: { nome: "Frank Delaney", tag: "gerência de obra", av: FRANK },
      leila: { nome: "Leila", tag: "laboratório de metalurgia", av: LEILA },
      duke: { nome: "Duke", tag: "encarregado de montagem", av: DUKE },
      priya: { nome: "Priya", tag: "engenharia de materiais do consórcio", av: PRIYA }
    },
    chegada: [
      "Vento salgado, aço novo por todo lado e uma data de inauguração pintada num banner. As hastes estão nos alojamentos, esperando o macaco hidráulico.",
      "Seis evidências. Aula 11: o vilão aqui não se vê, não pesa e não faz barulho. É o hidrogênio, que entra no aço na fábrica e espera a tensão chegar."
    ],

    ev: {
      dureza: { nome: "Aço duro demais para o próprio bem", conceito: "Alta resistência, alta suscetibilidade",
        texto: "Ficha e medição em campo: hastes ASTM A354 grau BD, tratadas para dureza em torno de 35-40 HRC. É exatamente a faixa em que a literatura e a própria norma alertam para suscetibilidade a fragilização. A regra é dura e simples: quanto maior a resistência do aço, menor a tolerância dele a hidrogênio e a trincas. Especificar mais resistência aqui foi comprar mais fragilidade." },
      galvan: { nome: "Galvanizado e nunca aliviado", conceito: "Hidrogênio introduzido no processamento",
        texto: "O roteiro de fabricação de 2008: decapagem ácida, galvanização a quente e, em parte do lote, eletrodeposição. Todos são processos que carregam hidrogênio para dentro do aço. O procedimento correto exige um tratamento de alívio, o baking, algumas horas a cerca de 200 °C logo depois. No roteiro não há nenhuma linha de baking. Não foi esquecido no chão de fábrica: nunca foi especificado." },
      agua: { nome: "Quatro anos com o pé na água", conceito: "Ambiente que fornece hidrogênio em serviço",
        texto: "Duke abre um alojamento e a lanterna mostra água parada até a metade das hastes, com marca de nível seca nas paredes bem mais alta. Os alojamentos não têm dreno. Água salobra somada a zinco galvanizado gera hidrogênio na superfície continuamente. Não bastasse o hidrogênio de fábrica, o serviço vinha fornecendo mais, todo dia, durante quatro anos." },
      trinca: { nome: "Trinta e duas em poucos dias", conceito: "Falha logo após aplicar a carga",
        texto: "Registro do primeiro lote já tensionado, na semana passada: várias hastes romperam entre poucas horas e poucos dias depois do tensionamento. Nenhuma delas rompeu durante o aperto, quando a carga sobe. Elas romperam DEPOIS, paradas, sob carga constante. Aço que resiste ao carregamento e falha em repouso é a assinatura mais reconhecível de fragilização por hidrogênio." },
      intergranular: { nome: "Fratura sem nenhuma deformação", conceito: "Fratura intergranular: a assinatura",
        texto: "Fractografia de Leila numa haste rompida: superfície facetada, brilhante, seguindo os contornos de grão como um muro de pedras se desmontando. Nenhum empescoçamento, nenhum alvéolo, nenhuma deformação plástica em lugar nenhum. Em alguns pontos, o olho de peixe clássico ao redor de uma inclusão. Isso não é sobrecarga nem fadiga: é o hidrogênio abrindo o contorno de grão sob tensão sustentada." },
      norma: { nome: "A norma já avisava, em letras miúdas", conceito: "O alerta que existia antes da compra",
        texto: "A própria ASTM A354 traz advertência sobre o uso do grau BD em dureza elevada e ambiente que possa gerar hidrogênio, recomendando cuidado com galvanização e exigindo alívio. Há também literatura consolidada e prática corrente em parafusos de alta resistência. Nada disso era conhecimento novo em 2008: era conhecimento disponível e não aplicado, o que é bem pior de explicar depois." }
    },

    mapaA: {
      sala: "cap11_a",
      linhas: [
        "WWWWWWWWWWWWWWWWWWWWWWWW",
        "W..qq......cc......QQ..W",
        "W......................W",
        "W..FFFFFFFFFFFFFFFF....W",
        "W..FFFFFFFFFFFFFFFF....W",
        "W......................W",
        "W..mm....mm....mm..gg..W",
        "W......................W",
        "W....................p.W",
        "WWWWWWWWWWWWWWWWWWWWWWWW"
      ],
      legenda: {
        ".": { tile: "aco_chapa" }, W: { tile: "mar", solido: true },
        F: { tile: "torre", solido: true }, c: { tile: "console", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        Q: { tile: "caixote", solido: true }, g: { tile: "guarda_corpo", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "🌉 Canteiro do vão leste · março de 2013",
      luz: { cor: "#b9cbe4", alpha: 0.14 },
      pontos: [
        { x: 3, y: 1, id: "galvan", rotulo: "Roteiro de fabricação de 2008" },
        { x: 11, y: 1, id: "trinca", rotulo: "Registro das hastes rompidas" },
        { x: 19, y: 1, id: "norma", rotulo: "Exemplar da ASTM A354" },
        { x: 8, y: 3, id: "dureza", rotulo: "Haste no alojamento" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Contêiner da gerência" }
      ],
      npcs: [
        { x: 5, y: 5, id: "duke", nome: "Duke", avatar: DUKE, dir: 0 },
        { x: 11, y: 5, id: "priya", nome: "Priya", avatar: PRIYA, dir: 0 },
        { x: 17, y: 5, id: "leila", nome: "Leila", avatar: LEILA, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap11_b",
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
      local: "🏢 Contêiner da gerência de obra · cronograma na parede",
      luz: { cor: "#ffe4bd", alpha: 0.10 },
      pontos: [{ x: 7, y: 5, id: "porta_canteiro", rotulo: "Voltar ao canteiro" }],
      npcs: [{ x: 3, y: 2, id: "frank", nome: "Frank Delaney", avatar: FRANK, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_canteiro: "A" },

    achados: {
      dureza: {
        ev: "dureza",
        bancada: {
          titulo: "O limite que o hidrogênio rebaixa", conceito: "Fragilização por hidrogênio", quando: "depois", aviso: "Material do exemplo da Aula 11, e não medido nestas hastes.", refs: ["Aula 11"],
          etapas: [
            { tipo: "regua", varia: { instrucao: "Num aço menos sensível ao hidrogênio, a trinca de 1 mm só avança com K acima de 30. Ache a maior tensão que a deixa parada.", pista: "suba a tensão até a reta quase tocar os 30.", aceita: [470, 470], alvo: 470, linha: [30, "com hidrogênio: 30"], antes: "Fica parada, mas ainda há folga. Suba mais.", depois: "K passou de 30: a trinca avança.", certo: "470 MPa. A tensão tolerada subiu na mesma proporção do limite." }, instrucao: "Há uma trinca de 1 mm. Com hidrogênio, ela avança quando K chega a 20. Ache a maior tensão que ainda a deixa parada.",
              pista: "suba a tensão até a reta quase tocar a linha dos 20.", rotulo: "Tensão na haste", un: "MPa", min: 100, max: 700, passo: 10, inicio: 600, casas: 0, aceita: [310, 310], alvo: 310,
              leitura: function (s) { return w.Bancada.num(s) + " MPa → K = " + w.Bancada.num(1.12 * s * Math.sqrt(Math.PI * 0.001), 1) + " MPa·√m"; },
              desenhar: function (s) { return w.Bancada.grafico({ x: [100, 700], y: [0, 100], mx: [100, 300, 500, 700], my: [0, 20, 40, 60, 80, 100], ex: "tensão (MPa)", ey: "K (MPa·√m)",
                f: function (v) { return 1.12 * v * Math.sqrt(Math.PI * 0.001); }, v: s, linhas: [{ y: 20, t: "com hidrogênio: 20" }, { y: 90, t: "aço íntegro: 90" }], alt: "Fator K por tensão, com dois limites", leitura: this.leitura(s) }); },
              retorno: function (s) { return s > 310 ? "K passou de 20: com hidrogênio, a trinca avança." : "Fica parada, mas ainda há folga. Suba mais."; },
              certo: function () { return "Pouco mais de 300 MPa. A 600 MPa, K é 37,6: longe dos 90 do aço íntegro e acima dos 20 com hidrogênio."; } },
            { tipo: "escolher", instrucao: "As hastes, galvanizadas sem registro de alívio, passaram pelo aperto e romperam dias depois, paradas. Por quê?",
              pista: "o hidrogênio precisa de tempo para chegar à ponta da trinca.",
              opcoes: [
                { t: "A carga subiu sozinha depois do aperto", retorno: "A carga ficou constante. O que mudou foi o aço na ponta da trinca." },
                { t: "O aço cansou com a vibração", retorno: "Em poucos dias, sem tráfego, não há ciclos para isso." },
                { t: "O hidrogênio foi se juntando na ponta da trinca", certo: true, retorno: "Isso. É a fratura retardada: a carga é a mesma, e a trinca avança aos poucos." }
              ] }
          ],
          registro: function () { return "No exemplo da aula, o aço íntegro rompe com K = 90. Com hidrogênio, a trinca já avança com K = 20, e com atraso."; }
        },
        falas: ["Com o durômetro portátil numa haste do alojamento: em torno de 37 HRC. A ficha confirma, ASTM A354 grau BD.",
                "É exatamente a faixa em que a literatura de parafusos de alta resistência acende a luz amarela."],
        prof: "Regra que a Aula 11 martela: quanto maior a resistência, menor a tolerância a hidrogênio e a trinca. Especificar mais resistência aqui não comprou segurança, comprou fragilidade."
      },
      galvan: {
        ev: "galvan",
        falas: ["Roteiro de fabricação de 2008, folha por folha: decapagem ácida, galvanização a quente, eletrodeposição em parte do lote.",
                "Todos são processos que empurram hidrogênio para dentro do aço.",
                "E não existe uma linha de tratamento de alívio, o baking, em lugar nenhum do roteiro. Não foi esquecido na fábrica: nunca foi especificado."],
        prof: "Este é o pecado original do caso. Galvanizar aço de alta dureza sem baking depois é uma combinação conhecida há décadas. A falha nasceu numa folha de processo, cinco anos antes de alguém tensionar coisa alguma."
      },
      duke: {
        ev: "agua",
        falas: [{ q: "duke", t: "Quer ver uma coisa? Abre esse alojamento comigo. Cuidado com o pé." },
                { q: "duke", t: "Água parada até a metade das hastes. E olha a marca seca na parede, bem mais alta: já esteve muito pior." },
                { q: "duke", t: "Não tem dreno nenhum. A gente reclamou em 2010, em 2011. Responderam que ia ser vedado antes do tensionamento." }],
        prof: "Água salobra encostada em zinco galvanizado gera hidrogênio na superfície continuamente. Quer dizer que, além do hidrogênio de fábrica, o serviço vinha fornecendo mais, todos os dias, por quatro anos."
      },
      trinca: {
        ev: "trinca",
        falas: ["O registro do primeiro lote tensionado, na semana passada: várias hastes romperam.",
                "E o dado que importa está na coluna do lado: nenhuma rompeu DURANTE o aperto. Todas romperam depois, paradas, entre poucas horas e poucos dias, sob carga constante."],
        prof: "Grave essa assinatura. Peça que aguenta o carregamento e quebra sozinha em repouso é fragilização por hidrogênio até prova em contrário. Sobrecarga rompe na hora do esforço; hidrogênio rompe no silêncio."
      },
      leila: {
        ev: "intergranular", requer: "trinca",
        bancada: {
          titulo: "Uma fratura em blocos", conceito: "Fratura intergranular", aviso: "Imagem de comparação, em aço temperado e revenido. Ampliada.", refs: ["Aula 11", "Foto: KassJuanebe, CC BY-SA 4.0, Wikimedia Commons"],
          etapas: [
            { tipo: "escolher", img: "intergranular.webp", larg: [1200, 700], alt: "Micrografia eletrônica: blocos de faces lisas, como um muro de pedras desmontado",
              instrucao: "Leila põe a fratura no MEV. Por onde a trinca passou?",
              pista: "cada bloco inteiro é um grão do metal.",
              opcoes: [
                { t: "Pelo contorno dos grãos", certo: true, retorno: "Isso: fratura intergranular. Os grãos ficaram inteiros, e a trinca correu entre eles." },
                { t: "Pelo meio dos grãos, com covinhas", retorno: "Covinhas são de fratura dúctil. Aqui as faces são lisas." },
                { t: "Aos poucos, deixando estrias", retorno: "Não há linhas paralelas. Há blocos soltos." }
              ] },
            { tipo: "escolher", instrucao: "Só esta imagem prova que foi hidrogênio?",
              pista: "outros mecanismos também atacam o contorno de grão?",
              opcoes: [
                { t: "Sim: só o hidrogênio faz isso", retorno: "Corrosão sob tensão e fragilização do revenido também podem romper pelo contorno." },
                { t: "Não: ela precisa fechar com o resto do caderno", certo: true, retorno: "Isso. Aço duro, banho sem alívio, água parada e ruptura com atraso fecham o caso." },
                { t: "Não: imagem não serve de prova", retorno: "Serve, e muito: nesta região a fratura é intergranular. Ela só não fecha o caso sozinha." }
              ] }
          ],
          registro: function () { return "Fratura pelo contorno dos grãos. Com aço duro, banho sem alívio e atraso, aponta para o hidrogênio."; }
        },
        trava: [{ q: "leila", t: "Traga primeiro o registro do que rompeu e quando. Fractografia sem cronologia é figura bonita." }],
        falas: [{ q: "leila", t: "Olha no microscópio. Superfície facetada, brilhante, seguindo contorno de grão. É um muro de pedras se desmontando." },
                { q: "leila", t: "Zero empescoçamento, zero alvéolo, zero deformação plástica em lugar nenhum. E aqui, olho de peixe em volta de uma inclusão." },
                { q: "leila", t: "Fratura intergranular sob tensão sustentada. Se alguém insistir que foi sobrecarga, esta imagem encerra a discussão." }],
        prof: "É a evidência mais forte do capítulo, e a mais visual. Guarde a comparação para a reunião: dúctil tem alvéolo, fadiga tem estria, hidrogênio tem contorno de grão limpo e nenhuma deformação."
      },
      norma: {
        ev: "norma",
        falas: ["O exemplar da ASTM A354 está na estante do canteiro, com a lombada intacta.",
                "Na seção de advertências, o texto sobre uso do grau BD em dureza elevada, cuidado com galvanização e a exigência de alívio de hidrogênio."],
        prof: "Sublinhe esse parágrafo e leve para a reunião. Não é conhecimento novo, não é opinião sua: é a própria norma que eles citaram no contrato avisando, em 2008, o que aconteceria em 2013."
      },
      priya: {
        falas: [{ q: "priya", t: "Eu levantei essa questão do baking em 2009 e me disseram que o fornecedor era certificado e que a especificação estava fechada." },
                { q: "priya", t: "Guardei o e-mail. Não por vingança, por método: quando a falha acontece, todo mundo lembra diferente." }]
      }
    },

    decisor: { npc: "frank", elenco: "frank", cargo: "gerência de obra do consórcio" },
    gate: {
      incompleto: "A inauguração tem data e tem governador. Com {n} de {total} anotações eu não seguro tensionamento nenhum. Traga o caso fechado.",
      pedeLaudo: "Certo, você tem material. Monte na minha frente: o que se observa, qual é o mecanismo e qual é a causa de fundo. Eu vou ter que repetir isso para gente que não gosta de mim.",
      posLaudo: "Hidrogênio metido no aço na fábrica, ambiente alimentando mais, e a carga só revelando... continue. E fale rápido, porque o macaco hidráulico está agendado."
    },
    laudo: {
      modo: ["Ruptura das hastes poucos dias depois do tensionamento, sem nenhuma deformação prévia",
             "Alongamento progressivo das hastes ao longo dos anos",
             "Corrosão generalizada consumindo a seção das hastes"],
      mecanismo: ["Fragilização por hidrogênio, com fratura intergranular sob tensão sustentada",
                  "Fadiga de alto ciclo pela vibração do tráfego",
                  "Fluência do aço sob a carga de protensão"],
      causa: ["Erro de montagem no aperto das porcas",
              "Aço de alta dureza galvanizado sem tratamento de alívio de hidrogênio, mantido anos em alojamento alagado e depois tensionado",
              "Lote de aço com composição química fora da norma"],
      corretas: { modo: 0, mecanismo: 0, causa: 1 },
      retornos: {
        modo: { 1: "Não houve alongamento: a fratura não tem deformação nenhuma.", 2: "A seção está inteira. As hastes romperam sem perder metal." },
        mecanismo: { 1: "A ponte nem tinha tráfego. Elas romperam paradas, em poucos dias.", 2: "Fluência no aço pede calor. Estas hastes estão em temperatura ambiente." },
        causa: { 0: "Nenhuma rompeu durante o aperto. Romperam depois, com carga constante.", 2: "A composição atende à norma. O que faltou foi o alívio depois do banho." }
      }
    },

    objecoes: [
      { texto: "Essas hastes são certificadas, com ensaio de tração e certificado de qualidade do fornecedor. O aço passou em tudo.",
        errado: "Ensaio de tração não detecta hidrogênio, e o processo é o problema. Que evidências mostram o que foi feito na fábrica e por que este aço é sensível?",
        respostas: [
          { ev: "galvan", ganho: 25, reacao: "Nenhuma linha de baking no roteiro inteiro... e o certificado atesta a tração, que é justamente o que o hidrogênio não afeta. Droga." },
          { ev: "dureza", ganho: 15, reacao: "Trinta e sete HRC. Nós especificamos mais resistência achando que era mais segurança." }
        ] },
      { texto: "Trinta e duas romperam, mas isso pode ser um lote ruim. Trocamos aquele lote e tensionamos o resto no prazo.",
        errado: "O padrão de ruptura já diz que não é lote, é mecanismo. Que evidências mostram quando elas romperam e o que a superfície de fratura conta?",
        respostas: [
          { ev: "trinca", ganho: 25, reacao: "Nenhuma rompeu durante o aperto. Todas depois, paradas. Eu tinha lido esse relatório e não tinha visto essa coluna." },
          { ev: "intergranular", ganho: 25, reacao: "Contorno de grão limpo, sem nenhuma deformação... Isso não é lote ruim, é o mesmo mecanismo esperando em todas as outras. Meu Deus." }
        ] },
      { texto: "Ainda que você esteja certo, atrasar isso custa milhões por semana e a minha cabeça. Preciso de algo que eu possa mostrar a quem não é engenheiro.",
        errado: "Ele precisa de um documento e de um fato simples. Que evidências ele consegue ler em voz alta numa reunião com políticos?",
        respostas: [
          { ev: "norma", ganho: 20, reacao: "A própria norma que está no nosso contrato avisando disso em 2008. Isso eu consigo ler em voz alta e ninguém me contesta." },
          { ev: "agua", ganho: 20, reacao: "E qualquer pessoa entende hastes de aço passando quatro anos dentro d'água sem dreno. Não preciso explicar metalurgia para isso doer. Está bem. Eu paro." }
        ] }
    ],

    vitoria: {
      alternativa: "Frank suspende o tensionamento das hastes que faltam, manda drenar e vedar todos os alojamentos e abre um programa de ensaio: dureza, verificação do roteiro de fabricação e teste de suscetibilidade a hidrogênio por lote. As hastes com galvanização sem baking são substituídas por um lote novo com alívio especificado e verificado. A abertura da ponte atrasa meses, o consórcio apanha na imprensa, e nenhuma haste do vão leste rompe depois.",
      real: "Na nossa linha do tempo, o tensionamento aconteceu. Em março de 2013, 32 das 96 hastes A354 grau BD dos apoios sísmicos do vão leste da San Francisco-Oakland Bay Bridge romperam poucos dias depois de tensionadas. As investigações da Caltrans e do painel independente atribuíram as falhas a fragilização por hidrogênio: aço tratado para dureza elevada, galvanizado sem alívio de hidrogênio adequado e mantido por anos em alojamentos alagados. O reparo, com uma estrutura de selas e cabos por cima das hastes rompidas, custou mais de 25 milhões de dólares e foi feito às pressas para não mexer no calendário: o vão leste abriu ao tráfego na data que já estava marcada, no feriado do Labor Day, em 2 de setembro de 2013.",
      refs: ["Caltrans (2013), Report on A354 Grade BD rod failures, SFOBB East Span",
             "ASTM A354 — advertências sobre grau BD, dureza e galvanização",
             "Referências da Aula 11 do pack"]
    },
    derrota: {
      real: "Frank mantém a data. As 96 hastes são tensionadas e, em poucos dias, 32 delas rompem sem que ninguém tenha encostado nelas. A investigação encontra o que estava na mesa: aço grau BD tratado para dureza elevada, galvanizado sem alívio de hidrogênio, anos dentro de alojamento alagado, fratura intergranular clássica. O reparo custa mais de 25 milhões de dólares e é feito às pressas, com selas e cabos por cima das hastes rompidas, para a ponte abrir na data marcada, no Labor Day de 2013. A pergunta que sobra em todo relatório é por que ninguém segurou o macaco hidráulico por duas semanas.",
      refs: ["Caltrans (2013), A354 Grade BD rod failures, SFOBB East Span",
             "Referências da Aula 11 do pack"],
      dica: "Frank decide sob cronograma e política. Contra 'são certificadas', o roteiro sem baking e a dureza; contra 'é lote ruim', o momento das rupturas e a fractografia intergranular; contra 'custa milhões atrasar', a norma no contrato e a água parada de quatro anos."
    }
  });
})(window);
