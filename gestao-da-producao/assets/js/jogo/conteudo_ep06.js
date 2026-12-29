/* ============================================================
   UAI-FI, conteudo_ep06.js
   EPISÓDIO 6 (Aula 06): a câmara de RF, o gargalo da empresa.

   É o episódio que amarra a temporada. A conta que fecha tudo:
   o plano certo (setup rápido + preventiva + rotina do PING) custa
   R$ 23.000 e 38 h, cabe nos dois orçamentos, e leva o OEE de 66
   exatamente à meta de 82. A segunda câmara custa R$ 180.000 e NÃO
   cabe na verba, de propósito: capacidade se compra com dinheiro,
   disponibilidade se recupera com método.

   Todos os valores vêm do JOGO-UAI-FI.md.
   ============================================================ */
(function (w) {
  "use strict";

  var ID = "ep06", AULA = 6, ALVO = "oee";

  var WAG = { sprite: "gp_waguinho", corpo: "A", pele: 3, cabelo: { estilo: 0, cor: 0 }, roupa: "jaleco_esd" };
  var TEO = { sprite: "gp_teo", corpo: "A", pele: 4, cabelo: { estilo: 6, cor: 2 }, roupa: "jaleco_esd", brinco: true };
  var MARLI = { sprite: "gp_marli", corpo: "B", pele: 3, cabelo: { estilo: 5, cor: 5 }, roupa: "uniforme_fab" };

  /* ---------- gráficos da bancada, desenhados por código ---------- */
  function capacidades() {
    return w.Bancada.barras({ max: 340, un: "", linha: { v: 200, t: "demanda: 200" },
      alt: "Capacidade por dia: SMT 260, inspeção óptica 300, montagem 210, teste de RF 180, embalagem 320. A demanda é 200.",
      itens: [{ t: "SMT", v: 260 }, { t: "Insp. óptica", v: 300 }, { t: "Montagem", v: 210 }, { t: "Teste de RF", v: 180 }, { t: "Embalagem", v: 320 }] });
  }
  function fatores() {
    return w.Bancada.barras({ max: 100, un: "%", alt: "Disponibilidade 78%, desempenho 88%, qualidade 96%.",
      itens: [{ t: "Disponibil.", v: 78 }, { t: "Desempenho", v: 88 }, { t: "Qualidade", v: 96 }] });
  }

  /* ---------- a área do teste em imagem realista (render próprio: _arte_jogos/renders_blender/cenas/gsp_uaifi.py) ---------- */
  function area(certa, retornos) {
    return [["fila", 221, 289, 442, 308, "carrinhos com caixas de roteadores"],
            ["berco", 799, 403, 130, 70, "berço de fixação na bancada"],
            ["camara", 709, 203, 442, 405, "câmara de RF aberta"],
            ["bancada", 911, 467, 577, 206, "bancada de preparação"],
            ["saida", 1071, 199, 259, 367, "carrinho e estante da saída"]].map(function (r) {
      return { id: r[0], x: r[1], y: r[2], l: r[3], a: r[4], nome: r[5], certo: r[0] === certa, retorno: retornos[r[0]] };
    });
  }
  var DESCR = "Área do teste de RF. À esquerda, carrinhos cheios de caixas com roteadores. No centro, a câmara blindada aberta, " +
              "com um roteador no berço. À frente, uma bancada com um segundo berço. À direita, um carrinho e uma estante quase vazios.";
  var AVISO_IMG = "Imagem ilustrativa gerada para o curso; não é uma fábrica real.";

  /* ---------- achados ---------- */
  var ACHADOS = {
    fila: { id: "ac06_fila", nome: "Trinta caixas paradas na frente do teste", aula: AULA,
      conceito: "restrição e fila antes do gargalo",
      texto: "Trinta caixas de aparelhos montados esperando entrada na câmara. É a maior fila da " +
             "fábrica, e ela está aqui, não no SMT. Fila sozinha é pista; quem confirma é a " +
             "capacidade: o teste faz 180 por dia, e a empresa vende 200.",
      /* capacidades da seção 2 do JOGO-UAI-FI.md */
      bancada: {
        quando: "depois",
        titulo: "Onde a fábrica trava", conceito: "Gargalo",
        aviso: "Capacidades da UAI-FI, em aparelhos por dia.",
        refs: ["Aula 06"],
        etapas: [
          { tipo: "marcar", img: "ep06_rf.webp", larg: [1200, 570], alt: "Área do teste de RF", descr: DESCR, aviso: AVISO_IMG,
            instrucao: "Marque os aparelhos que esperam na fila do teste.",
            pista: "compare a quantidade de aparelhos antes e depois da câmara.",
            fora: "Aqui não há aparelho. Procure onde eles se acumulam.",
            regioes: area("fila", {
              fila: "Isso: aparelho montado, parado, antes da câmara. É uma suspeita. Uma foto mostra um instante, não a média.",
              berco: "Este é o berço de outro modelo, vazio. Ele diz algo sobre a troca, não sobre a espera.",
              camara: "A câmara está trabalhando em um aparelho. Quem espera está em volta dela.",
              bancada: "Aqui se prepara a troca de modelo. Não há aparelho esperando.",
              saida: "Depois da câmara quase não há aparelho: a saída recebe pouco. A espera está do outro lado." }) },
          { tipo: "escolher", desenho: capacidades,
            instrucao: "A fila levanta a suspeita. Pelas capacidades, qual estação impede a entrega de 200 por dia?",
            pista: "qual barra não alcança a demanda?",
            opcoes: [
              { t: "Montagem", retorno: "Faz 210: a folga é pequena, mas ela atende os 200." },
              { t: "Teste de RF", certo: true, retorno: "Isso. Com 180 por dia, acelerar as outras estações não aumenta a saída." },
              { t: "SMT", retorno: "Faz 260. Se acelerar, só aumenta a fila." },
              { t: "Embalagem", retorno: "Faz 320 e recebe 180: ela espera aparelho, não segura ninguém." }
            ] },
          { tipo: "escolher", desenho: capacidades,
            instrucao: "São 21 dias úteis no mês. Quantos aparelhos vendidos deixam de ser entregues?",
            pista: "primeiro a diferença de um dia, depois o mês.",
            opcoes: [
              { t: "20 aparelhos", retorno: "Essa é a diferença de um dia. Falta levar para o mês." },
              { t: "420 aparelhos", certo: true, retorno: "Certo: (200 − 180) × 21 = 420 aparelhos por mês." },
              { t: "3.780 aparelhos", retorno: "Esse é o total que a fábrica entrega no mês, 180 × 21. A pergunta é o que falta." }
            ] }
        ],
        registro: function (r) {
          return (r[1].deprimeira ? "Achei a restrição de primeira pelo gráfico" : "Confirmei a restrição pelo gráfico") +
                 ": teste de RF, 180 contra 200. Faltam 420 aparelhos por mês.";
        }
      } },
    oee: { id: "ac06_oee", nome: "O painel da câmara: 78 · 88 · 96", aula: AULA,
      conceito: "OEE e as seis grandes perdas",
      texto: "Disponibilidade 78%, desempenho 88%, qualidade 96%. " +
             "Pela conta da Aula 06, OEE = D × P × Q = 0,78 × 0,88 × 0,96 = 65,9%, cerca de 66%, contra a meta de 82%. No gargalo, cada aparelho a menos é margem perdida: 420 por mês × R$ 150 = R$ 63.000. " +
             "A qualidade é o número BOM dos três, e é justamente o que o Waguinho defende.",
      bancada: {
        titulo: "Dentro da câmara", conceito: "OEE",
        aviso: "Números do painel da câmara de RF da UAI-FI.",
        refs: ["Aula 06"],
        etapas: [
          { tipo: "escolher", desenho: fatores,
            instrucao: "Os três fatores valem o mesmo na conta do OEE. Qual deles mais derruba o resultado?",
            pista: "qual está mais longe de 100%?",
            opcoes: [
              { t: "Qualidade: 4 em cada 100 aparelhos reprovam", retorno: "A qualidade é a melhor dos três: perde só 4 pontos." },
              { t: "Disponibilidade: a câmara fica parada no turno", certo: true, retorno: "Isso. São 22 pontos perdidos com a câmara parada, antes de testar qualquer aparelho." },
              { t: "Desempenho: a câmara roda abaixo do ritmo", retorno: "Perde 12 pontos. Há um que perde mais." }
            ] },
          { tipo: "escolher", desenho: fatores,
            instrucao: "Com 78%, 88% e 96%, qual é o OEE da câmara?",
            pista: "cada fator age sobre o que sobrou do anterior.",
            opcoes: [
              { t: "66%, o produto dos três", certo: true, retorno: "Certo: 0,78 × 0,88 × 0,96 = 0,659. Nenhum dos três números, sozinho, mostrava um resultado tão baixo." },
              { t: "87%, a média dos três", retorno: "Média esconde perda. O desempenho só age no tempo em que a câmara está disponível, então os fatores se multiplicam." },
              { t: "78%, o menor dos três", retorno: "Esse seria o OEE se a câmara, quando ligada, não perdesse mais nada. Ainda faltam duas perdas." }
            ] },
          { tipo: "escolher",
            instrucao: "Faltam 420 aparelhos por mês. Cada um sai por R$ 340 e tem custo variável de R$ 190. Se essas vendas forem perdidas, quanto a empresa deixa de ganhar em margem por mês?",
            pista: "o aparelho que não foi feito também não gastou o custo variável.",
            opcoes: [
              { t: "R$ 142.800", retorno: "Isso é 420 × 340, o faturamento. O aparelho não produzido também não gastou os R$ 190." },
              { t: "R$ 79.800", retorno: "Isso é 420 × 190, o custo variável que deixou de ser gasto. O que se perde é a margem." },
              { t: "R$ 63.000", certo: true, retorno: "Certo: 420 × (340 − 190) = 63.000. É a margem que fica na mesa todo mês, no gargalo." }
            ] },
          /* a ponte entre intervenção e capacidade: 180 × 82 ÷ 66 (JOGO-UAI-FI.md, seções 12 e 14) */
          { tipo: "escolher", desenho: capacidades,
            instrucao: "Com OEE de 66%, a câmara faz 180 por dia. Se o OEE chegar à meta de 82%, quantos ela faz?",
            pista: "a produção cresce na mesma proporção do OEE.",
            opcoes: [
              { t: "196 por dia", retorno: "Você somou 16. Os 16 são pontos de OEE, não aparelhos: use a proporção, 82 ÷ 66." },
              { t: "224 por dia", certo: true, retorno: "Certo: 180 × 82 ÷ 66 ≈ 224, sem câmara nova. Passa dos 200, e a estação mais lenta vira a montagem, com 210." },
              { t: "360 por dia", retorno: "Isso seria dobrar a câmara. O OEE sobe de 66 para 82, cerca de um quarto a mais." }
            ] }
        ],
        registro: function (r) {
          var n = r.filter(function (x) { return x.deprimeira; }).length;
          return "Fiz a conta antes de ler a resposta: " + n + " de 4 na primeira tentativa. Com OEE de 82%, a câmara passa de 180 para cerca de 224 por dia.";
        }
      } },
    setup: { id: "ac06_setup", nome: "A troca de fixture leva 28 minutos", aula: AULA,
      conceito: "perda por setup",
      texto: "Cronometrei: 28 minutos para trocar o berço entre DUO e PRO 6, três vezes por turno. " +
             "São 84 minutos por turno com a câmara parada só trocando de modelo.",
      bancada: {
        titulo: "A troca de modelo", conceito: "Setup interno e externo",
        aviso: AVISO_IMG,
        refs: ["Aula 06"],
        etapas: [
          { tipo: "marcar", img: "ep06_rf.webp", larg: [1200, 570], alt: "Área do teste de RF", descr: DESCR,
            instrucao: "A câmara vai passar do DUO para o PRO 6. Marque a peça que já pode estar pronta para a troca.",
            pista: "é a peça que segura o aparelho, e há uma vazia fora da câmara.",
            fora: "Aqui não há nada da troca. Procure a peça que segura o aparelho durante o teste.",
            regioes: area("berco", {
              fila: "Estes são os aparelhos que esperam. Quem muda na troca é o que segura o aparelho.",
              berco: "Isso: o berço do outro modelo, com os batentes na medida dele, fora da máquina.",
              camara: "Aqui dentro está o berço em uso. Mexer nele exige parar a câmara.",
              bancada: "Perto. Nesta bancada, qual é a peça que segura o aparelho?",
              saida: "A saída não participa da troca de modelo." }) },
          { tipo: "escolher",
            instrucao: "Hoje, tudo na troca começa depois que a câmara para. O que dá para fazer com ela ainda testando?",
            pista: "pense no que não precisa entrar na câmara.",
            opcoes: [
              { t: "Nada: setup é o tempo de máquina parada", retorno: "A máquina só precisa parar para o que acontece dentro dela. O resto pode vir antes." },
              { t: "Soltar os cabos do berço que está em uso", retorno: "Isso interrompe o teste. É atividade interna: só com a câmara parada." },
              { t: "Montar e conferir o berço do próximo modelo", certo: true, retorno: "Isso: é setup externo. A conferência continua, só que com a câmara trabalhando." }
            ] }
        ],
        registro: function (r) {
          return "Dá para preparar e conferir o próximo berço com a câmara rodando" + (r[1].deprimeira ? ": separei de primeira o que é setup externo." : ". Isso é setup externo.");
        }
      } },
    ping: { id: "ac06_ping", nome: "A rotina de teste do PING nunca foi revisada", aula: AULA,
      conceito: "perda por velocidade reduzida",
      texto: "O sensor PING leva 40% mais tempo de teste que o DUO. A rotina foi escrita no " +
             "lançamento do produto e ninguém tocou nela desde então. Ninguém sabe dizer por que " +
             "ela é tão longa." },
    parada: { id: "ac06_parada", nome: "Cinco paradas no mês, cinco horas cada", aula: AULA,
      conceito: "MTBF, MTTR e disponibilidade",
      texto: "No livro de ocorrências: cinco paradas no último mês, cinco horas cada. MTBF de 90 " +
             "horas, MTTR de 5. A máquina tem 94,7% de disponibilidade e o turno tem 78%, o que " +
             "quer dizer que o resto se perde com ela inteira e parada: troca de modelo e espera por decisão." },
    embalagem: { id: "ac06_embalagem", nome: "A embalagem fica ociosa quase metade do turno", aula: AULA,
      conceito: "capacidade que não restringe",
      texto: "A embalagem dá conta de 320 por dia e recebe 180. Quase metade do turno com o posto parado, " +
             "esperando aparelho chegar. Melhorar aqui não aumenta a saída da fábrica em um " +
             "aparelho sequer." }
  };
  Object.keys(ACHADOS).forEach(function (k) {
    var a = ACHADOS[k];
    if (a.bancada && w.Bancada) w.Bancada.registrar(a.id, a.id, a.bancada);
  });
  var IDS = Object.keys(ACHADOS).map(function (k) { return ACHADOS[k].id; });

  /* ---------- depoimento: a causa invisível é INCENTIVO, não competência ---------- */
  var DEP_WAG = {
    id: "dep_ep06_waguinho",
    quem: { nome: "Wagner Prado", cargo: "Supervisor do Teste de RF", retrato: null },
    falas: ["Esse procedimento de troca fui eu que escrevi. Em 2019.",
            "Naquele ano voltou um lote inteiro do cliente, e eu levei bronca na frente de todo mundo, " +
            "na sala de reuniões, com a porta aberta.",
            "Desde então eu confiro três vezes. Vinte e oito minutos.",
            "Ninguém nunca me pediu para conferir mais rápido. Me pediram para não errar."]
  };

  /* ---------- diagnóstico ---------- */
  var DIAG = {
    sintoma: ["A empresa entrega 3.780 e vende 4.200 por mês",
              "O time do teste está desmotivado",
              "Os clientes reclamam do preço"],
    causa: ["O teste de RF entrega 180 por dia com OEE de 66%",
            "A demanda cresceu demais no último ano",
            "O SMT produz menos do que deveria"],
    alavanca: ["Contratar mais gente para a embalagem",
               "Comprar uma segunda câmara antes de mais nada",
               "Recuperar disponibilidade e setup do gargalo"],
    corretas: { sintoma: 0, causa: 0, alavanca: 2 }
  };

  /* ---------- objeções (FUNÇÃO: o motor consome as respostas) ---------- */
  function OBJECOES() {
    return [
      { texto: "O meu setor é o único que não pode errar. Você quer que eu vá mais rápido e passe " +
               "defeito para o cliente?",
        errado: "Onde é que eu falei em ir mais rápido? Olha os três números do seu painel e me diz " +
                "qual deles é o pior.",
        respostas: [
          { ach: ACHADOS.oee.id, ganho: 40,
            reacao: "Qualidade 96%. Disponibilidade 78%. Você está me dizendo que o meu problema não é " +
                    "errar, é ficar parado. Isso é diferente." }
        ],
        depoimento: { id: DEP_WAG.id, ganho: 60, rotulo: "O que ele disse à câmera",
          reacao: "Eu escrevi aquilo depois da bronca de 2019, é verdade. Nunca ninguém voltou para " +
                  "dizer que o risco tinha passado. Eu fiquei conferindo três vezes por seis anos." } },
      { texto: "Se falta capacidade, compra outra câmara. Simples assim. Aí eu entrego o dobro e " +
               "ninguém mais reclama.",
        errado: "E para encher a segunda câmara, quem vai montar?",
        respostas: [
          { ach: ACHADOS.embalagem.id, ganho: 35,
            reacao: "A embalagem está parada quase metade do turno, e a montagem só me manda 210. Se eu " +
                    "dobrar aqui, passo a esperar por eles. A trava só muda de lugar." },
          { ach: ACHADOS.setup.id, ganho: 35,
            reacao: "Oitenta e quatro minutos por turno trocando fixture. Numa câmara nova eu ia " +
                    "perder os mesmos oitenta e quatro, só que em dobro." }
        ] },
      { texto: "Setup sempre levou vinte e oito minutos. É o tempo que leva, não tem jeito.",
        errado: "Sempre levou, ou sempre foi feito do mesmo jeito? São coisas diferentes.",
        respostas: [
          { ach: ACHADOS.ping.id, ganho: 30,
            reacao: "A rotina do PING também nunca foi revisada. Estou começando a ver o padrão, e " +
                    "não gosto dele." },
          { ach: ACHADOS.parada.id, ganho: 30,
            reacao: "Cinco horas para religar uma máquina que quebra a cada noventa. O tempo não está " +
                    "no conserto, está em esperar alguém autorizar." }
        ] }
    ];
  }

  /* ---------- plano da semana ----------
     A verba de R$ 40.000 é o coração do episódio: a segunda câmara custa
     180.000 e simplesmente não cabe. As três boas somam 23.000 e 38 h, e
     levam o OEE de 66 a 82, que é a meta na bica. */
  var ORCAMENTO = { reais: 40000, horas: 40 };
  var MUDANCAS = [
    { id: "smed", nome: "Padronizar a troca de fixture (setup rápido)",
      custo: { reais: 12000, horas: 16 }, aula: AULA, bom: true,
      visivel: "Troca de 28 para 9 minutos, com o berço preparado fora da máquina",
      efeitos: { oee: +7, lead: -1 } },
    { id: "preventiva", nome: "Preventiva semanal na câmara, com janela fixa",
      custo: { reais: 8000, horas: 10 }, aula: AULA, bom: true,
      visivel: "Duas horas de manutenção marcadas na sexta, em vez de cinco horas de surpresa",
      efeitos: { oee: +4, disp: +2.5 } },
    { id: "rotina", nome: "Revisar a rotina de teste do PING",
      custo: { reais: 3000, horas: 12 }, aula: AULA, bom: true,
      visivel: "Corta os 40% de tempo a mais que ninguém sabe explicar",
      efeitos: { oee: +5 } },
    { id: "camara2", nome: "Comprar uma segunda câmara de teste",
      custo: { reais: 180000, horas: 8 }, aula: AULA, bom: false,
      visivel: "Mais 35 aparelhos por dia de capacidade no teste",
      efeitos: { oee: +12, lead: -2 },
      invisivel: { texto: "A trava só mudou de lugar: com duas câmaras, a mais lenta passou a ser a " +
                          "montagem, que faz 210 por dia. E o caixa que saiu era o do " +
                          "projeto de visão computacional, que ficou para o ano que vem.",
                   efeitos: { otif: -4, lucro: -15 } } },
    { id: "sabado", nome: "Turno extra aos sábados",
      custo: { reais: 26000, horas: 24 }, aula: AULA, bom: false,
      visivel: "Mais um dia de produção por semana, sem obra e sem projeto",
      efeitos: { lucro: +8 },
      invisivel: { texto: "Sem janela de manutenção e com gente no sexto dia seguido, o retrabalho " +
                          "subiu e a máquina parou mais. Comprar hora extra é comprar amanhã " +
                          "com o dinheiro de depois de amanhã.",
                   efeitos: { retrab: +0.8, disp: -1.5 } } },
    { id: "empurra", nome: "Pôr alguém para empurrar a fila do teste",
      custo: { reais: 6000, horas: 20 }, aula: AULA, bom: false,
      visivel: "Uma pessoa dedicada a cobrar velocidade na estação",
      efeitos: {},
      invisivel: { texto: "Vinte horas de uma pessoa para acelerar o que já estava no limite. " +
                          "O gargalo não anda mais rápido porque alguém pede: ele anda mais " +
                          "rápido quando para menos.", efeitos: {} } }
  ];

  /* ---------- mapa A: a área do teste de RF ---------- */
  var MAPA_A = {
    sala: "ep06_teste",
    linhas: [
      "######################",
      "#....................#",
      "#..RRRR....RRRR......#",
      "#..RRRR....RRRR..bbb.#",
      "#..RRRR....RRRR......#",
      "#..CC..CC..CC.....LLL#",
      "#..CC..CC..CC........#",
      "#....................#",
      "#.......@............#",
      "#....................#",
      "#..o.............p...#",
      "######################"
    ],
    objetos: [
      { id: "camara_rf", x: 3, y: 2 }, { id: "camara_rf", x: 5, y: 2 },
      { id: "camara_rf", x: 11, y: 2 }, { id: "camara_rf", x: 13, y: 2 },
      { id: "palete", x: 3, y: 5 }, { id: "palete", x: 7, y: 5 },
      { id: "palete", x: 11, y: 5 },
      { id: "bancada", x: 17, y: 3 }, { id: "prateleira", x: 18, y: 5 }
    ],
    /* Os caracteres de máquina viram PISO sólido: o desenho de cada máquina
       vem do móvel na lista `objetos`, inteiro. Repetir um tile de 32 px num
       bloco é o que deixava a fábrica quadriculada, e a pegada de cada
       bloco aqui tem de bater exatamente com o tamanho do móvel. */
    legenda: {
      ".": { tile: "piso_epoxi" }, "#": { tile: "parede", solido: true },
      "o": { tile: "mesa_pc", solido: true }, "p": { tile: "porta_vidro", solido: true },
      "@": { tile: "porta_vidro", solido: true },
      "R": { tile: "piso_epoxi", solido: true, rasteiro: true }, "C": { tile: "piso_epoxi", solido: true, rasteiro: true },
      "b": { tile: "piso_epoxi", solido: true, rasteiro: true }, "L": { tile: "piso_epoxi", solido: true, rasteiro: true }
    },
    spawn: { x: 10, y: 9 },
    local: "🔬 UAI-FI · teste funcional de RF",
    luz: { cor: "#cfe0ea", alpha: 0.10 },
    musica: "tensao",
    pontos: [
      { x: 4, y: 5, id: "fila", rotulo: "Fila de caixas" },
      { x: 4, y: 2, id: "oee", rotulo: "Painel da câmara" },
      { x: 12, y: 2, id: "setup", rotulo: "Berço de fixture" },
      { x: 18, y: 3, id: "ping", rotulo: "Bancada do PING" },
      { x: 3, y: 10, id: "parada", rotulo: "Livro de ocorrências" },
      { x: 8, y: 8, id: "porta_exped", rotulo: "Corredor da expedição" },
      { x: 17, y: 10, id: "saida", rotulo: "Voltar à sala de reuniões" }
    ],
    npcs: [
      { x: 10, y: 4, id: "waguinho", nome: "Wagner Prado", sprite: "gp_waguinho", avatar: WAG, dir: 0 },
      { x: 16, y: 6, id: "teo", nome: "Téo Mattos", sprite: "gp_teo", avatar: TEO, dir: 0 }
    ]
  };

  /* ---------- mapa B: embalagem e expedição ---------- */
  var MAPA_B = {
    sala: "ep06_exped",
    linhas: [
      "##################",
      "#................#",
      "#..eeeeeeeeee....#",
      "#................#",
      "#..PP..PP..PP....#",
      "#..PP..PP..PP.LLL#",
      "#................#",
      "#......bbb.......#",
      "#................#",
      "#....@...........#",
      "##################"
    ],
    objetos: [
      { id: "palete", x: 3, y: 4 }, { id: "palete", x: 7, y: 4 },
      { id: "palete", x: 11, y: 4 },
      { id: "prateleira", x: 14, y: 5 }, { id: "bancada", x: 7, y: 7 }
    ],
    /* Os caracteres de máquina viram PISO sólido: o desenho de cada máquina
       vem do móvel na lista `objetos`, inteiro. Repetir um tile de 32 px num
       bloco é o que deixava a fábrica quadriculada, e a pegada de cada
       bloco aqui tem de bater exatamente com o tamanho do móvel. */
    legenda: {
      ".": { tile: "piso_epoxi" }, "#": { tile: "parede", solido: true },
      "e": { tile: "esteira" }, "@": { tile: "porta_vidro", solido: true },
      "P": { tile: "piso_epoxi", solido: true, rasteiro: true }, "b": { tile: "piso_epoxi", solido: true, rasteiro: true },
      "L": { tile: "piso_epoxi", solido: true, rasteiro: true }
    },
    spawn: { x: 6, y: 8 },
    local: "📦 UAI-FI · embalagem e expedição",
    luz: { cor: "#e8dcc4", alpha: 0.08 },
    musica: "fabrica",
    pontos: [
      { x: 8, y: 4, id: "embalagem", rotulo: "Posto de embalagem" },
      { x: 5, y: 9, id: "porta_teste", rotulo: "Voltar ao teste de RF" }
    ],
    npcs: [
      { x: 9, y: 6, id: "marli", nome: "Dona Marli", sprite: "gp_marli", avatar: MARLI, dir: 0 }
    ]
  };

  /* ---------- epílogo ---------- */
  var EPILOGO = {
    mudou: "Na quinta-feira a fila na frente da câmara tinha seis caixas, não trinta. O setup caiu " +
           "para nove minutos porque o berço passou a ser preparado fora da máquina, a preventiva " +
           "ganhou hora marcada na sexta, e a rotina do PING encolheu quarenta por cento sem que " +
           "ninguém abrisse mão de um único teste.",
    consequencia: "O freio mudou de lugar. Com o teste entregando o que a empresa vende, o próximo a " +
           "travar é o estoque: a placa nua vem da Ásia com quarenta e cinco dias de lead time, e " +
           "quem faz esse pedido é o Otávio, que ainda acha que comprou bem.",
    semMudanca: { texto: "O mês fechou com 3.780 outra vez. Quatrocentos e vinte aparelhos, cento e " +
           "cinquenta reais de margem cada: sessenta e três mil reais que ficaram na mesa. De novo. " +
           "E o número nem piorou, que é o que assusta: ele simplesmente não melhora.",
           efeitos: {} }
  };

  /* ============================================================
     Máquina do episódio
     ============================================================ */
  function depWag() {
    if (!DEP_WAG.quem.retrato) DEP_WAG.quem.retrato = w.Sprites.retratoAvatar(WAG);
    return DEP_WAG;
  }
  function quantos() {
    return IDS.filter(function (id) { return w.Campo.tem(id); }).length;
  }

  var FALAS = {
    fila: ["Trinta caixas. Contei duas vezes.",
           "Aparelho montado, esperando entrar na câmara. É a maior fila da fábrica inteira."],
    oee: ["O painel da câmara: disponibilidade 78, desempenho 88, qualidade 96.",
          "Multiplicando os três: sessenta e seis por cento de OEE. E o melhor número dos três é " +
          "justamente a qualidade."],
    setup: ["Cronometrando a troca do berço entre o DUO e o PRO 6: vinte e oito minutos.",
            "Três vezes por turno. Oitenta e quatro minutos por turno com a câmara ligada, parada, " +
            "esperando alguém terminar de conferir."],
    ping: ["A rotina de teste do sensor PING leva quarenta por cento mais tempo que a do roteador.",
           "Perguntei por quê. Ninguém sabe. Foi escrita no lançamento do produto e nunca mais " +
           "ninguém olhou."],
    parada: ["Livro de ocorrências: cinco paradas no último mês, cinco horas cada uma.",
             "Noventa horas entre falhas, cinco para voltar. A máquina tem 94,7% de disponibilidade, " +
             "e o turno tem 78%. A diferença é câmara inteira e parada: troca de modelo e espera por decisão."],
    embalagem: ["A embalagem dá conta de trezentos e vinte por dia. Recebe cento e oitenta.",
                "Quase metade do turno com o posto parado, esperando aparelho chegar do teste. Melhorar aqui " +
                "não aumenta a saída da fábrica em um aparelho."]
  };

  function coletar(chave, cenaAtual) {
    var falas = FALAS[chave].map(function (t) { return { quem: "gestor", texto: t }; });
    w.Campo.analisar(ACHADOS[chave], function (seguir) { w.Dialogo.falar(falas, seguir); }, function () {
      if (chave === "setup" && !w.Depoimento.tem(DEP_WAG.id)) {
        w.Dialogo.mensagem("Ele viu você cronometrando. Vai falar com ele agora, antes que ele " +
                           "escreva a versão dele.", function () {
          w.Depoimento.abrir(depWag());
        }, "pensativo");
      }
    });
  }

  function falarWaguinho() {
    var n = quantos(), total = IDS.length;
    if (n < total) {
      w.Dialogo.falar([
        { quem: { nome: "Wagner Prado", tag: "Teste de RF", retrato: w.Sprites.retratoAvatar(WAG) },
          texto: "Você quer que eu tire a câmara de serviço com " + n + " de " + total + " anotações? " +
                 "Volta quando tiver visto o setor inteiro. Inclusive a expedição, que todo mundo " +
                 "esquece." }
      ]);
      return;
    }
    var s = w.JOGO.state;
    if (!s.flags[ID + "_diag"]) {
      w.Dialogo.falar([
        { quem: { nome: "Wagner Prado", tag: "Teste de RF", retrato: w.Sprites.retratoAvatar(WAG) },
          texto: "Certo, você andou. Então me diz na ordem: o que o número mostra, o que produz esse " +
                 "número, e onde é que você quer pôr a mão." }
      ], function () {
        w.Campo.diagnostico(DIAG, function () {
          s.flags[ID + "_diag"] = true; w.JOGO.save();
          w.Dialogo.falar([
            { quem: { nome: "Wagner Prado", tag: "Teste de RF", retrato: w.Sprites.retratoAvatar(WAG) },
              texto: "Disponibilidade e setup. Não velocidade." },
            { quem: { nome: "Wagner Prado", tag: "Teste de RF", retrato: w.Sprites.retratoAvatar(WAG) },
              texto: "Continue. Você tem quarenta mil reais e quarenta horas da equipe. Monta o " +
                     "plano e me apresenta, que eu vou ouvir. Ouvir, não concordar." }
          ], abrirPlano);
        });
      });
      return;
    }
    if (!s.flags[ID + "_plano"]) { abrirPlano(); return; }
    abrirReuniao();
  }

  function abrirPlano() {
    w.Plano.abrir({
      titulo: "Plano da semana: teste de RF",
      orcamento: ORCAMENTO, min: 1, max: 3, mudancas: MUDANCAS
    }, function (escolhidas) {
      w.JOGO.state.flags[ID + "_plano"] = escolhidas.map(function (m) { return m.id; });
      w.JOGO.save();
      abrirReuniao();
    });
  }

  function planoEscolhido() {
    var ids = w.JOGO.state.flags[ID + "_plano"] || [];
    return MUDANCAS.filter(function (m) { return ids.indexOf(m.id) >= 0; });
  }

  function abrirReuniao() {
    w.Reuniao.iniciar({
      dono: { nome: "Wagner Prado", cargo: "Supervisor do Teste de RF",
              retrato: w.Sprites.retratoAvatar(WAG).toDataURL() },
      alvo: 100, paciencia: 3,
      achados: IDS,
      objecoes: OBJECOES(),
      aoVencer: venceu,
      aoPerder: perdeu
    });
  }

  function venceu() {
    var cfg = { episodio: ID, alvo: ALVO, venceu: true, plano: planoEscolhido(), mudancas: MUDANCAS };
    w.Semana.prever(cfg, function () { w.Semana.abrir(cfg,
      function () {
        var fim = w.Semana.epilogo(cfg, EPILOGO);
        w.Temporada.epilogo({
          venceu: true, aula: AULA, conceito: "TOC, OEE e as seis grandes perdas",
          titulo: fim.titulo, mudou: fim.mudou, consequencia: fim.consequencia
        }, function () {
          w.Temporada.concluirEpisodio(ID);
          if (!fim.completo) { delete w.JOGO.state.flags[ID + "_plano"]; w.JOGO.save(); w.Temporada.voltarDoSetor(); return; }
          w.Abertura.tag({
            fundo: "fabrica",
            falas: [
              { quem: { nome: "Wagner Prado", tag: "à câmera", elenco: "waguinho" },
                texto: "Nove minutos de troca." },
              { quem: { nome: "Wagner Prado", tag: "à câmera", elenco: "waguinho" },
                texto: "Eu levei seis anos conferindo três vezes porque uma vez, em 2019, alguém " +
                       "gritou comigo com a porta aberta." },
              { quem: { nome: "Wagner Prado", tag: "à câmera", elenco: "waguinho" },
                texto: "Ninguém nunca voltou para dizer que já podia parar. Agora alguém voltou." }
            ]
          }, w.Temporada.voltarDoSetor);
        });
      }); });
  }

  function perdeu() {
    w.Semana.abrir({ episodio: ID, alvo: ALVO, venceu: false, plano: [],
                     semMudanca: EPILOGO.semMudanca },
      function () {
        w.Temporada.epilogo({
          venceu: false, aula: AULA, conceito: "TOC, OEE e as seis grandes perdas",
          consequencia: EPILOGO.semMudanca.texto
        }, function () {
          w.Dialogo.mensagem("Ele não cedeu. Não é teimosia dele, é que você ainda não mostrou " +
                             "qual dos três números do painel é o problema. Tenta de novo.",
            function () { abrirReuniao(); }, "neutro");
        });
      });
  }

  /* ---------- cenas ---------- */
  function interagirA(alvo) {
    if (alvo.tipo === "npc") {
      if (alvo.obj.id === "waguinho") falarWaguinho();
      else if (alvo.obj.id === "teo") {
        w.Dialogo.falar([
          { quem: { nome: "Téo Mattos", tag: "SMT", retrato: w.Sprites.retratoAvatar(TEO) },
            texto: "Eu mando placa boa para cá o dia inteiro e ela fica na fila. Vai lá ver a " +
                   "expedição também, é do outro lado daquela porta." }
        ]);
      }
      return;
    }
    var id = alvo.obj.id;
    if (id === "porta_exped") { w.JOGO.trocarCena(ID + "_exped"); return; }
    if (id === "saida") { w.Temporada.voltarDoSetor(); return; }
    if (ACHADOS[id]) {
      if (w.Campo.tem(ACHADOS[id].id)) {
        w.Dialogo.falar([{ quem: "gestor", texto: "Já anotei isso no caderno de campo." }]);
        return;
      }
      coletar(id);
    }
  }

  function interagirB(alvo) {
    if (alvo.tipo === "npc") {
      w.Dialogo.falar([
        { quem: { nome: "Dona Marli", tag: "Almoxarifado", retrato: w.Sprites.retratoAvatar(MARLI) },
          texto: "A gente aqui espera. Chega um punhado de manhã, aí para. Depois do almoço vem " +
                 "outro punhado." },
        { quem: { nome: "Dona Marli", tag: "Almoxarifado", retrato: w.Sprites.retratoAvatar(MARLI) },
          texto: "Se o teste mandasse parelho, eu embalava tudo com meio turno. Já falei. Faz " +
                 "quatro anos que eu falo." }
      ]);
      return;
    }
    var id = alvo.obj.id;
    if (id === "porta_teste") { w.JOGO.trocarCena(ID + "_teste"); return; }
    if (ACHADOS[id]) {
      if (w.Campo.tem(ACHADOS[id].id)) {
        w.Dialogo.falar([{ quem: "gestor", texto: "Já anotei isso no caderno de campo." }]);
        return;
      }
      coletar(id);
    }
  }

  /* ---------- o próximo passo, quando não falta anotar nada no mapa ----------
     O sexto achado mora na expedição e quem fecha o episódio é o Waguinho:
     a faixa e a seta apontam para lá. Sem isto a faixa mandava "sair" com
     cinco anotações, e de novo com seis. `linha` vai ao innerHTML da faixa
     e aceita tag; `texto` é fala e não aceita. */
  function npcDoMapa(m, id) {
    for (var i = 0; i < m.npcs.length; i++) if (m.npcs[i].id === id) return m.npcs[i];
    return null;
  }
  function pontoDoMapa(m, id) {
    for (var i = 0; i < m.pontos.length; i++) if (m.pontos[i].id === id) return m.pontos[i];
    return null;
  }
  function passoNoTeste(saida, m) {
    var s = w.JOGO.state, wag = npcDoMapa(m, "waguinho");
    if (!w.Campo.tem(ACHADOS.embalagem.id)) {
      return { linha: "📦 Falta a expedição: passe pelo <b>Corredor da expedição</b>",
               alvo: pontoDoMapa(m, "porta_exped") };
    }
    if (!s.flags[ID + "_diag"]) {
      return { linha: "✔ Seis anotações. Fale com o <b>Waguinho</b> e feche o diagnóstico", alvo: wag };
    }
    if (!s.flags[ID + "_plano"]) {
      return { linha: "🗂️ Monte o <b>Plano da Semana</b> com o Waguinho", alvo: wag };
    }
    return { linha: "🤝 Leve o plano à aprovação: fale com o <b>Waguinho</b>", alvo: wag };
  }
  function passoNaExpedicao(saida, m) {
    return { linha: "✔ Embalagem anotada. Volte ao <b>teste de RF</b> e fale com o Waguinho",
             alvo: pontoDoMapa(m, "porta_teste") };
  }

  w.JOGO.registrarCena(ID + "_teste", w.Temporada.cenaMapa({
    /* O mapa precisa saber o que já foi anotado para apagar o marcador e
       contar quanto falta. A verdade mora no caderno de campo. */
    feito: function (p) {
      return !!(ACHADOS[p.id] && w.Campo.tem(ACHADOS[p.id].id));
    },
    passo: passoNoTeste,
    mapa: MAPA_A, spawn: MAPA_A.spawn, local: MAPA_A.local,
    luz: MAPA_A.luz, musica: MAPA_A.musica,
    aoEntrar: function () {
      var s = w.JOGO.state;
      if (s.flags[ID + "_chegou"]) return;
      s.flags[ID + "_chegou"] = true; w.JOGO.save();
      w.Dialogo.mensagem([
        "Chegou no teste. Seis coisas para anotar, e uma delas não está nesta sala.",
        "Ah, e o Waguinho é ótimo no que faz. Isso não é ironia, é o problema."
      ], null, "pensativo");
    },
    aoInteragir: interagirA
  }));

  w.JOGO.registrarCena(ID + "_exped", w.Temporada.cenaMapa({
    /* O mapa precisa saber o que já foi anotado para apagar o marcador e
       contar quanto falta. A verdade mora no caderno de campo. */
    feito: function (p) {
      return !!(ACHADOS[p.id] && w.Campo.tem(ACHADOS[p.id].id));
    },
    passo: passoNaExpedicao,
    mapa: MAPA_B, spawn: MAPA_B.spawn, local: MAPA_B.local,
    luz: MAPA_B.luz, musica: MAPA_B.musica,
    aoInteragir: interagirB
  }));

  function iniciar() {
    w.Abertura.coldOpen({
      fundo: "reuniao",
      falas: [
        { quem: "chefe", humor: "empolgado",
          texto: "Reunião das nove! Hoje eu trouxe uma corrente. Uma corrente de verdade, olha." },
        { quem: "chefe", humor: "feliz",
          texto: "A corrente é a empresa. E a corrente arrebenta no elo mais forte." },
        { quem: { nome: "Nayara Ávila", tag: "PCP", elenco: "nayara" },
          texto: "No mais fraco." },
        { quem: "chefe", humor: "surpreso",
          texto: "No mais fraco. Obviamente no mais fraco, foi o que eu quis dizer." },
        { quem: "chefe", humor: "neutro",
          texto: "E o nosso elo mais fraco entrega cento e oitenta por dia enquanto a gente vende " +
                 "duzentos. Quanto isso custa por mês? Ninguém nunca me trouxe essa conta." },
        { quem: "chefe", humor: "pensativo",
          texto: "Vai lá no teste de RF. E vai com paciência, porque o Waguinho não vai gostar de você." }
      ]
    }, function () {
      w.JOGO.trocarCena(ID + "_teste");
    });
  }

  w.Temporada.registrar({
    id: ID, aula: AULA,
    titulo: "Episódio 6: a câmara de RF",
    setor: "UAI-FI · teste funcional de RF",
    alvo: ALVO,
    resumo: "O gargalo da empresa, e a diferença entre comprar capacidade e recuperar disponibilidade.",
    mudancas: MUDANCAS,      // a Temporada reverte um plano antigo por aqui
    iniciar: iniciar
  });

  /* ---------- dev (?dev=1) ---------- */
  if (/[?&]dev=1/.test(w.location.search)) {
    w.__epSpecs = w.__epSpecs || {};
    w.__epSpecs[ID] = {
      achados: IDS,
      mudancas: MUDANCAS.map(function (m) {
        return { id: m.id, reais: m.custo.reais, horas: m.custo.horas, bom: !!m.bom };
      }),
      orcamento: ORCAMENTO,
      objecoes: OBJECOES().map(function (o) {
        return { ganhos: o.respostas.map(function (r) { return r.ganho; }) };
      }),
      diag: DIAG, alvo: ALVO, aula: AULA
    };
    w.__epBancadas = w.__epBancadas || {}; w.__epBancadas[ID] = {};
    Object.keys(ACHADOS).forEach(function (k) { if (ACHADOS[k].bancada) w.__epBancadas[ID][k] = ACHADOS[k].bancada; });
    w.__epObjecoesFn = w.__epObjecoesFn || {};
    w.__epObjecoesFn[ID] = OBJECOES;
    w.__epRodadores = w.__epRodadores || {};
    w.__epRodadores[ID] = function () {
      Object.keys(ACHADOS).forEach(function (k) { w.Campo.coletar(ACHADOS[k]); });
      var bons = MUDANCAS.filter(function (m) { return m.bom; });
      w.Semana.abrir({ episodio: ID, alvo: ALVO, venceu: true, plano: bons },
        function () { w.Temporada.concluirEpisodio(ID); });
    };
  }
})(window);
