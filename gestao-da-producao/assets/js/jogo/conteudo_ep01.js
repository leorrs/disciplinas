/* ============================================================
   UAI-FI, conteudo_ep01.js
   EPISÓDIO 1 (Aula 01): o tour de fábrica.

   O que entra, o que sai, e o que ninguém mede. É o episódio que
   instala o hábito da disciplina inteira: antes de mexer, olhe o
   número; e se não há número, esse já é o achado.

   Todos os valores vêm do JOGO-UAI-FI.md. Número novo aqui exige
   número novo lá, e o validador do pack compara os dois.
   ============================================================ */
(function (w) {
  "use strict";

  var ID = "ep01", AULA = 1, ALVO = "otif";

  /* ---------- elenco deste episódio ---------- */
  var TEO = { sprite: "gp_teo", corpo: "A", pele: 4, cabelo: { estilo: 6, cor: 2 }, roupa: "jaleco_esd", brinco: true };
  var WAG = { sprite: "gp_waguinho", corpo: "A", pele: 3, cabelo: { estilo: 0, cor: 0 }, roupa: "jaleco_esd" };
  var CHEFE = { sprite: "prof", corpo: "A", pele: 2, cabelo: { estilo: 2, cor: 1 }, roupa: "terno" };

  /* ---------- achados ---------- */
  var ACHADOS = {
    entradas: { id: "ac01_entradas", nome: "O que entra e o que sai", aula: AULA,
      conceito: "sistema de produção e os 5 Ms",
      texto: "No palete de entrada: placa nua, chipset, memória, antena, caixa. Na saída: DUO, PRO 6 e " +
             "PING. Entre uma coisa e outra, sessenta e quatro pessoas, cinco máquinas e nenhum papel " +
             "dizendo quanto sai por dia." },
    capacidades: { id: "ac01_capacidades", nome: "As cinco estações e as capacidades", aula: AULA,
      conceito: "capacidade por estação",
      texto: "Anotando o que cada estação entrega por dia: SMT 260, inspeção 300, montagem final 210, " +
             "teste de RF 180, embalagem 320. Cinco números, e o menor deles manda em todos os outros. " +
             "Pela conta da Aula 01, a saída do sistema é a da estação mais lenta: 180 por dia × 21 dias úteis = 3.780 aparelhos por mês, contra 4.200 vendidos. Ficam 420 por mês sem entrega." },
    semmedida: { id: "ac01_semmedida", nome: "A parede sem indicador nenhum", aula: AULA,
      conceito: "o que não se mede",
      texto: "Uma parede inteira ao lado da linha, e nada nela. Nem meta do dia, nem quanto saiu ontem, " +
             "nem quantas voltaram do teste. A informação existe, só não está em lugar nenhum que " +
             "quem trabalha aqui consiga ver." },
    turnos: { id: "ac01_turnos", nome: "Dois turnos de 480 minutos úteis", aula: AULA,
      conceito: "tempo disponível e takt",
      texto: "O quadro de horários: dois turnos, 480 minutos úteis cada, vinte e um dias por mês. " +
             "São 960 minutos por dia para dar conta de 200 aparelhos, ou seja, um a cada 4,8 minutos." },
    nr12: { id: "ac01_nr12", nome: "O intertravamento do forno amarrado", aula: AULA,
      conceito: "segurança e NR-12",
      texto: "A chave de intertravamento da porta do forno de refluxo está presa com abraçadeira, para " +
             "não parar a máquina quando alguém abre. Quem fez isso ganhou tempo de ciclo e apostou " +
             "a mão de alguém." }
  };
  /* ---------- bancada de análise (bancada.js), aberta depois das falas ---------- */
  function porDia(m) { return 960 / m; }
  ACHADOS.turnos.bancada = {
    titulo: "O ritmo da venda", conceito: "Takt: o ritmo que a venda pede", quando: "depois",
    aviso: "São 960 minutos úteis por dia. As vendas de 240 e de 300 por dia são exemplos.",
    refs: ["Aula 02"],
    etapas: [
      { tipo: "prever", instrucao: "Hoje a venda pede um aparelho a cada 4,8 minutos. Suponha que ela suba de 200 para 240 por dia, com os mesmos dois turnos. Esse tempo:",
        opcoes: [
          { t: "Sobe 20%", volta: "Vender mais deixa menos tempo para cada aparelho, e não mais." },
          { t: "Cai para 4 minutos", certo: true },
          { t: "Não muda", volta: "Os turnos são os mesmos, mas se dividem por mais aparelhos." }
        ], depois: "Os mesmos 960 minutos se dividem por mais aparelhos." },
      { tipo: "regua", instrucao: "Suponha uma venda de 240 por dia. Qual é o maior tempo entre um aparelho pronto e o próximo que ainda atende?",
        pista: "divida os 960 minutos do dia pelos aparelhos vendidos.",
        rotulo: "Tempo por aparelho", un: "min", min: 3, max: 6, passo: 0.1, inicio: 4.8, casas: 1, aceita: [3.95, 4.05], alvo: 4,
        varia: { instrucao: "E se a venda for de 300 por dia? Qual é o maior tempo entre um aparelho e o próximo?", pista: "960 minutos divididos por 300.", aceita: [3.15, 3.25], alvo: 3.2, linha: [300, "venda de 300"],
          antes: "Esse ritmo atende, mas o tempo ainda pode aumentar.", depois: "Nesse ritmo sai menos do que a venda pede.",
          certo: "960 ÷ 300 = 3,2 minutos. Agora é preciso ver quais estações não acompanham esse ritmo." },
        leitura: function (m) { return w.Bancada.num(m, 1) + " min por aparelho → " + w.Bancada.num(porDia(m)) + " por dia"; },
        desenhar: function (m) { return w.Bancada.grafico({ x: [3, 6], y: [100, 350], mx: [3, 4, 5, 6], my: [100, 200, 300], ex: "minutos por aparelho", ey: "aparelhos por dia",
          f: porDia, v: m, linhas: [{ y: 240, t: "venda de 240" }], alt: "Aparelhos por dia caindo quando o tempo por aparelho aumenta", leitura: this.leitura(m) }); },
        retorno: function (m) { return m < 4 ? "Esse ritmo atende, mas o tempo ainda pode aumentar." : "Nesse ritmo sai menos do que a venda pede."; },
        certo: function () { return "960 ÷ 240 = 4,0 minutos. Esse é o takt: o ritmo da venda, e não o da máquina."; } },
      { tipo: "escolher", instrucao: "De volta a hoje: takt de 4,8 minutos. O teste de RF faz 180 por dia, um a cada 5,3. O que isso mostra?",
        pista: "quem leva mais tempo por aparelho anda mais devagar.",
        opcoes: [
          { t: "O teste está adiantado em relação à venda", retorno: "Mais tempo por aparelho é ritmo mais lento. Compare 5,3 com 4,8." },
          { t: "A embalagem, com 320 por dia, segura a entrega", retorno: "Ela faz um a cada 3 minutos. Acompanha a venda com folga." },
          { t: "O teste não acompanha a venda", certo: true, retorno: "Isso. Ele leva mais tempo que o takt. Faltam 20 aparelhos por dia de capacidade no teste." }
        ] }
    ],
    registro: function () { return "Takt de hoje: 960 ÷ 200 = 4,8 min. O teste leva 5,3 min por aparelho e não acompanha a venda."; }
  };
  if (w.Bancada) w.Bancada.registrar(ACHADOS.turnos.id, ACHADOS.turnos.id, ACHADOS.turnos.bancada);
  var IDS = Object.keys(ACHADOS).map(function (k) { return ACHADOS[k].id; });

  /* ---------- depoimento: a causa invisível deste episódio ---------- */
  var DEP_TEO = {
    id: "dep_ep01_teo",
    quem: { nome: "Téo Mattos", cargo: "Técnico de SMT",
            retrato: null },   // preenchido no primeiro uso, quando Sprites já existe
    falas: ["Eu sei em qual estação a placa trava. Sei há dois anos.",
            "Já falei uma vez, numa reunião. Aí virou tarefa minha resolver, sozinho, sem hora e sem verba.",
            "Desde então eu respondo quando perguntam. E ninguém pergunta."]
  };

  /* ---------- diagnóstico ---------- */
  var DIAG = {
    sintoma: ["A empresa não sabe dizer quanto produziu ontem",
              "A equipe da linha está desmotivada",
              "Falta espaço no galpão"],
    causa: ["Nenhuma estação tem indicador nem meta à vista",
            "As máquinas são antigas demais",
            "A demanda oscila muito de um mês para o outro"],
    alavanca: ["Comprar um sistema de gestão completo",
               "Afixar os quatro indicadores de partida e medir todo dia",
               "Contratar um consultor para diagnosticar"],
    corretas: { sintoma: 0, causa: 0, alavanca: 1 }
  };

  /* ---------- objeções ----------
     FUNÇÃO, não constante: o motor da reunião CONSOME as respostas, então
     cada tentativa precisa de um array novo em folha. */
  function OBJECOES() {
    return [
      { texto: "Medir é burocracia. Eu quero é produzir. Cada minuto anotando planilha é um minuto " +
               "que a linha não anda.",
        errado: "E hoje, sem anotar nada, você sabe dizer quanto a linha andou ontem?",
        respostas: [
          { ach: ACHADOS.capacidades.id, ganho: 40,
            reacao: "Cinco estações, cinco capacidades, e a menor é 180. Eu nunca tinha visto os cinco números juntos." }
        ] },
      { texto: "Se der problema, o pessoal me avisa. Sempre avisou.",
        errado: "Avisou quando? E o que aconteceu com quem avisou da última vez?",
        respostas: [
          { ach: ACHADOS.semmedida.id, ganho: 35,
            reacao: "É verdade que não tem nada na parede. Eu achava que tinha, sinceramente." }
        ],
        depoimento: { id: DEP_TEO.id, ganho: 55, rotulo: "O que o Téo disse à câmera",
          reacao: "Ele sabe há dois anos e parou de falar porque virou problema dele. Isso não é gente ruim, é incentivo errado. Esse eu não sabia." } },
      { texto: "Indicador é coisa de empresa grande. A gente tem sessenta e quatro pessoas, todo mundo " +
               "se fala no corredor.",
        errado: "Sessenta e quatro pessoas em dois turnos. Quantas dessas você encontra no corredor?",
        respostas: [
          { ach: ACHADOS.entradas.id, ganho: 30,
            reacao: "Cinco insumos entrando, três produtos saindo, e nenhum papel ligando uma coisa à outra. Posto assim, dói." },
          { ach: ACHADOS.turnos.id, ganho: 30,
            reacao: "Dois turnos. O da noite não encontra o da manhã no corredor nunca, você tem razão." }
        ] }
    ];
  }

  /* ---------- plano da semana ----------
     Orçamento pequeno de propósito: o episódio 1 é sobre enxergar, não sobre
     investir. As três boas somam R$ 2.300 e 18 h, e cabem folgadas. */
  var ORCAMENTO = { reais: 12000, horas: 20 };
  var MUDANCAS = [
    { id: "quadro", nome: "Quadro dos quatro indicadores na linha",
      custo: { reais: 800, horas: 6 }, aula: AULA, bom: true,
      visivel: "Meta do dia, saída de ontem, retorno do teste e parada, à vista de todo mundo",
      efeitos: { otif: +3 } },
    { id: "gemba", nome: "Caminhada diária de quinze minutos na linha",
      custo: { reais: 0, horas: 8 }, aula: AULA, bom: true,
      visivel: "A gestão passa na linha todo dia, no mesmo horário, e pergunta",
      efeitos: { otif: +2, retrab: -0.3 } },
    { id: "nr12", nome: "Restaurar o intertravamento do forno",
      custo: { reais: 1500, horas: 4 }, aula: AULA, bom: true,
      visivel: "A porta do forno volta a parar a máquina quando abre",
      efeitos: { disp: +0.4 } },
    { id: "painelbi", nome: "Painel de BI com dezoito indicadores",
      custo: { reais: 9000, horas: 12 }, aula: AULA, bom: false,
      visivel: "Todos os dados da fábrica numa tela, em tempo real",
      efeitos: { otif: +1 },
      invisivel: { texto: "Ninguém na linha abre o painel: ele vive no computador do Bruno, que é a " +
                          "única pessoa que já sabia de tudo aquilo. Dezoito indicadores em tela " +
                          "nenhuma é pior que quatro numa parede.", efeitos: {} } },
    { id: "reuniao", nome: "Reunião diária de uma hora com os seis setores",
      custo: { reais: 0, horas: 18 }, aula: AULA, bom: false,
      visivel: "Todo mundo alinhado todo dia de manhã",
      efeitos: { otif: +2 },
      invisivel: { texto: "Seis pessoas por uma hora, todos os dias, é quase uma pessoa em tempo " +
                          "integral só reunindo. Saiu do orçamento de horas o que faltou para " +
                          "arrumar a linha.", efeitos: { lucro: -4 } } },
    { id: "meta", nome: "Bônus para quem bater a meta de peças por dia",
      custo: { reais: 4000, horas: 3 }, aula: AULA, bom: false,
      visivel: "A linha passa a perseguir o número da meta",
      efeitos: { otif: +4 },
      invisivel: { texto: "A linha passou a empurrar placa para o teste para bater o número do dia. " +
                          "O painel ficou verde e o retrabalho subiu: quando o indicador vira meta, " +
                          "ele deixa de ser indicador.", efeitos: { retrab: +0.9, otif: -2 } } }
  ];

  /* ---------- o mapa: a linha inteira, de ponta a ponta ----------
     Um mapa só, e largo: o episódio É o tour, então a caminhada da entrada
     até a expedição é a própria cena. */
  var MAPA = {
    sala: "ep01_linha",
    linhas: [
      "########################",
      "#......................#",
      "#.SSS..FFFF....RR..bbb.#",
      "#.SSS..FFFF....RR......#",
      "#..............RR......#",
      "#.eeeeeeeeeeeeeeeeeeee.#",
      "#......................#",
      "#.qqq.............hhh..#",
      "#......................#",
      "#.LLL..............AA..#",
      "#..................AA..#",
      "#..........@...........#",
      "########################"
    ],
    objetos: [
      { id: "smt", x: 2, y: 2 }, { id: "forno", x: 7, y: 2 },
      { id: "camara_rf", x: 15, y: 2 }, { id: "bancada", x: 19, y: 2 },
      { id: "quadro_ind", x: 2, y: 7 }, { id: "quadro_ind", x: 18, y: 7 },
      { id: "prateleira", x: 2, y: 9 }, { id: "palete", x: 19, y: 9 }
    ],
    /* Os caracteres de máquina viram PISO sólido: o desenho de cada máquina
       vem do móvel na lista `objetos`, inteiro. Repetir um tile de 32 px num
       bloco é o que deixava a fábrica quadriculada, e a pegada de cada
       bloco aqui tem de bater exatamente com o tamanho do móvel. */
    legenda: {
      ".": { tile: "piso_epoxi" }, "#": { tile: "parede", solido: true },
      "e": { tile: "esteira" }, "@": { tile: "porta_vidro", solido: true },
      "S": { tile: "piso_epoxi", solido: true, rasteiro: true }, "F": { tile: "piso_epoxi", solido: true, rasteiro: true },
      "b": { tile: "piso_epoxi", solido: true, rasteiro: true }, "R": { tile: "piso_epoxi", solido: true, rasteiro: true },
      "q": { tile: "piso_epoxi", solido: true, rasteiro: true }, "h": { tile: "piso_epoxi", solido: true, rasteiro: true },
      "L": { tile: "piso_epoxi", solido: true, rasteiro: true }, "A": { tile: "piso_epoxi", solido: true, rasteiro: true }
    },
    spawn: { x: 11, y: 10 },
    local: "🏭 UAI-FI · linha de montagem",
    luz: { cor: "#e8dcc4", alpha: 0.08 },
    musica: "fabrica",
    pontos: [
      { x: 2, y: 9, id: "entradas", rotulo: "Prateleira de insumos" },
      { x: 3, y: 7, id: "capacidades", rotulo: "Ficha das estações" },
      { x: 12, y: 5, id: "semmedida", rotulo: "Parede da linha" },
      { x: 19, y: 7, id: "turnos", rotulo: "Quadro de horários" },
      { x: 7, y: 2, id: "nr12", rotulo: "Porta do forno de refluxo" },
      { x: 11, y: 11, id: "saida", rotulo: "Voltar à sala de reuniões" }
    ],
    npcs: [
      { x: 4, y: 4, id: "teo", nome: "Téo Mattos", sprite: "gp_teo", avatar: TEO, dir: 0 },
      { x: 18, y: 4, id: "waguinho", nome: "Wagner Prado", sprite: "gp_waguinho", avatar: WAG, dir: 0 },
      { x: 15, y: 9, id: "chefe", nome: "Leonardo", sprite: "prof", avatar: CHEFE, arte: "chefe", dir: 0 }
    ]
  };

  /* ---------- epílogo ---------- */
  var EPILOGO = {
    mudou: "Na terça de manhã havia um quadro na parede da linha com quatro números escritos à mão: " +
           "meta do dia, saiu ontem, voltou do teste, minutos parados. Na quarta, alguém corrigiu o " +
           "número de terça sem ninguém pedir. Na quinta, dois turnos discutiam o mesmo número pela " +
           "primeira vez.",
    consequencia: "E aí começou o problema de verdade. Com o número na parede, ficou impossível não ver " +
           "que a linha entrega 180 por dia e a empresa vende 200. Quatrocentos e vinte aparelhos por " +
           "mês, cento e cinquenta reais de margem cada. Alguém vai ter de explicar o teste de RF.",
    semMudanca: { texto: "Mais uma semana sem número na parede. Na sexta, o chefe perguntou quanto a " +
           "linha produziu na terça, e três pessoas deram três respostas. Nenhuma estava certa, e o " +
           "pior é que ninguém tinha como saber.", efeitos: { otif: -1 } }
  };

  /* ============================================================
     Máquina do episódio
     ============================================================ */
  var cena = null;

  function retratoTeo() {
    if (!DEP_TEO.quem.retrato) DEP_TEO.quem.retrato = w.Sprites.retratoAvatar(TEO);
    return DEP_TEO;
  }

  function jaTem(chave) { return w.Campo.tem(ACHADOS[chave].id); }
  function quantos() {
    return IDS.filter(function (id) { return w.Campo.tem(id); }).length;
  }

  var FALAS = {
    entradas: ["Cinco caixas de insumo, três produtos na saída. Placa nua, chipset, memória, antena, caixa.",
               "É por aqui que o dinheiro entra na fábrica em forma de componente."],
    capacidades: ["A ficha de cada estação, presa com ímã: SMT 260 por dia, inspeção 300, montagem 210, " +
                  "teste de RF 180, embalagem 320.",
                  "Cinco números na mesma folha. O menor é 180, e é ele que decide quanto a empresa entrega."],
    semmedida: ["Uma parede de doze metros ao lado da esteira. Vazia.",
                "Nem meta, nem quanto saiu ontem, nem quantas voltaram do teste. E é a parede que todo " +
                "mundo olha o dia inteiro."],
    turnos: ["Quadro de horários: dois turnos, 480 minutos úteis cada.",
             "Novecentos e sessenta minutos por dia para duzentos aparelhos. Um a cada quatro minutos e " +
             "quarenta e oito segundos, se tudo andasse liso."],
    nr12: ["A chave de intertravamento da porta do forno está presa com abraçadeira de nylon.",
           "Assim a máquina não para quando alguém abre a porta. Ganharam alguns segundos de ciclo e " +
           "apostaram a mão de quem abrir."]
  };

  function coletar(chave, aoFechar) {
    var falas = FALAS[chave].map(function (t) { return { quem: "gestor", texto: t }; });
    w.Campo.analisar(ACHADOS[chave], function (seguir) { w.Dialogo.falar(falas, seguir); }, function () {
      if (chave === "semmedida" && !w.Depoimento.tem(DEP_TEO.id)) {
        w.Depoimento.abrir(retratoTeo(), aoFechar);
        return;
      }
      if (aoFechar) aoFechar();
    });
  }

  function falarTeo() {
    if (jaTem("semmedida")) {
      w.Dialogo.falar([
        { quem: { nome: "Téo Mattos", tag: "SMT", retrato: w.Sprites.retratoAvatar(TEO) },
          texto: "Viu a parede? Pois é. Põe qualquer coisa nela e metade dos meus problemas some." }
      ]);
      return;
    }
    w.Dialogo.falar([
      { quem: { nome: "Téo Mattos", tag: "SMT", retrato: w.Sprites.retratoAvatar(TEO) },
        texto: "Novo na produção, né? Olha a parede ali do lado da esteira. Olha ela com atenção." },
      { quem: { nome: "Téo Mattos", tag: "SMT", retrato: w.Sprites.retratoAvatar(TEO) },
        texto: "Não é o que tem nela. É o que não tem." }
    ]);
  }

  function falarWaguinho() {
    w.Dialogo.falar([
      { quem: { nome: "Wagner Prado", tag: "Teste de RF", retrato: w.Sprites.retratoAvatar(WAG) },
        texto: "Aqui é o teste. Cento e oitenta por dia, e é o que dá. Não me venha pedir mais." },
      { quem: { nome: "Wagner Prado", tag: "Teste de RF", retrato: w.Sprites.retratoAvatar(WAG) },
        texto: "Escreve aí no seu caderno: o teste é o único setor que não pode errar. Isso é meu." }
    ]);
  }

  /* ---------- o chefe conduz o episódio ---------- */
  function falarChefe() {
    var s = w.JOGO.state, n = quantos(), total = IDS.length;
    if (n < total) {
      w.Dialogo.falar([
        { quem: "chefe", humor: "neutro",
          texto: "Você anotou " + n + " de " + total + " coisas. Anda mais um pouco pela linha antes de " +
                 "me trazer conclusão: eu já tenho conclusão de sobra, o que falta é o que você viu." }
      ]);
      return;
    }
    if (!s.flags[ID + "_diag"]) {
      w.Dialogo.falar([
        { quem: "chefe", humor: "pensativo",
          texto: "Cinco anotações. Agora me diz, na ordem: o que o número mostra, o que produz esse " +
                 "número, e onde a minha mão alcança." }
      ], function () {
        w.Campo.diagnostico(DIAG, function () {
          s.flags[ID + "_diag"] = true; w.JOGO.save();
          w.Dialogo.falar([
            { quem: "chefe", humor: "empolgado",
              texto: "Ninguém mede nada. Eu passo aqui todo dia há seis anos e não tinha visto." },
            { quem: "chefe", humor: "neutro",
              texto: "Certo. Você tem doze mil reais e vinte horas da equipe nesta semana. Monta o plano " +
                     "e me apresenta." }
          ], abrirPlano);
        });
      });
      return;
    }
    if (!s.flags[ID + "_plano"]) { abrirPlano(); return; }
    abrirReuniao(s.flags[ID + "_plano"]);
  }

  function abrirPlano() {
    w.Plano.abrir({
      titulo: "Plano da semana: a linha",
      orcamento: ORCAMENTO, min: 1, max: 3, mudancas: MUDANCAS
    }, function (escolhidas) {
      w.JOGO.state.flags[ID + "_plano"] = escolhidas.map(function (m) { return m.id; });
      w.JOGO.save();
      abrirReuniao(w.JOGO.state.flags[ID + "_plano"]);
    });
  }

  function planoEscolhido() {
    var ids = w.JOGO.state.flags[ID + "_plano"] || [];
    return MUDANCAS.filter(function (m) { return ids.indexOf(m.id) >= 0; });
  }

  function abrirReuniao() {
    w.Dialogo.falar([
      { quem: "chefe", humor: "flip",
        texto: "Pode falar. E olha que eu já decidi que sou contra, então capricha." }
    ], function () {
      w.Reuniao.iniciar({
        dono: { nome: "Leonardo", cargo: "Diretor-Geral da UAI-FI",
                retrato: w.ChefeArte ? w.ChefeArte.retrato("pensativo") : null },
        alvo: 100, paciencia: 3,
        achados: IDS,
        objecoes: OBJECOES(),
        aoVencer: venceu,
        aoPerder: perdeu
      });
    });
  }

  function venceu() {
    var cfg = { episodio: ID, alvo: ALVO, venceu: true, plano: planoEscolhido(), mudancas: MUDANCAS };
    w.Semana.prever(cfg, function () { w.Semana.abrir(cfg,
      function () {
        var fim = w.Semana.epilogo(cfg, EPILOGO);
        w.Temporada.epilogo({
          venceu: true, aula: AULA, conceito: "os quatro indicadores de partida",
          titulo: fim.titulo, mudou: fim.mudou, consequencia: fim.consequencia
        }, function () {
          w.Temporada.concluirEpisodio(ID);
          if (!fim.completo) { delete w.JOGO.state.flags[ID + "_plano"]; w.JOGO.save(); w.Temporada.voltarDoSetor(); return; }
          w.Abertura.tag({
            fundo: "fabrica",
            falas: [
              { quem: { nome: "Téo Mattos", tag: "à câmera", elenco: "teo" },
                texto: "Botaram um quadro na parede." },
              { quem: { nome: "Téo Mattos", tag: "à câmera", elenco: "teo" },
                texto: "Eu escrevi o número de ontem antes de qualquer um chegar. Ninguém pediu." },
              { quem: { nome: "Téo Mattos", tag: "à câmera", elenco: "teo" },
                texto: "Se apagarem, eu escrevo de novo." }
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
          venceu: false, aula: AULA, conceito: "os quatro indicadores de partida",
          consequencia: EPILOGO.semMudanca.texto
        }, function () {
          w.Dialogo.mensagem("Não me convenceu hoje. Tenta de novo amanhã, e vem com o número, " +
                             "não com a opinião.", function () { abrirReuniao(); }, "neutro");
        });
      });
  }

  /* ---------- o próximo passo, quando não falta anotar nada ----------
     A faixa do HUD e a seta da borda apontam para o chefe, que é quem fecha
     o diagnóstico, abre o plano e ouve a proposta. Sem isto a faixa mandava
     sair do setor com o episódio pela metade. `linha` vai ao innerHTML da
     faixa, por isso aceita tag; `texto` é fala e não aceita. */
  function npcDoMapa(m, id) {
    for (var i = 0; i < m.npcs.length; i++) if (m.npcs[i].id === id) return m.npcs[i];
    return null;
  }
  function proximoPasso(saida, m) {
    if (quantos() < IDS.length) return null;
    var s = w.JOGO.state, chefe = npcDoMapa(m, "chefe");
    if (!s.flags[ID + "_diag"]) {
      return { linha: "✔ Cinco anotações. Fale com o <b>chefe</b> e feche o diagnóstico", alvo: chefe };
    }
    if (!s.flags[ID + "_plano"]) {
      return { linha: "🗂️ Monte o <b>Plano da Semana</b> com o chefe", alvo: chefe };
    }
    return { linha: "🤝 Leve o plano à aprovação: fale com o <b>chefe</b>", alvo: chefe };
  }

  /* ---------- cena ---------- */
  function montarCena() {
    return w.Temporada.cenaMapa({
      /* O mapa precisa saber o que já foi anotado para apagar o marcador e
         contar quanto falta. A verdade mora no caderno de campo. */
      feito: function (p) {
        return !!(ACHADOS[p.id] && w.Campo.tem(ACHADOS[p.id].id));
      },
      passo: proximoPasso,
      mapa: MAPA, spawn: MAPA.spawn, local: MAPA.local,
      luz: MAPA.luz, musica: MAPA.musica,
      aoEntrar: function () {
        var s = w.JOGO.state;
        if (s.flags[ID + "_chegou"]) return;
        s.flags[ID + "_chegou"] = true; w.JOGO.save();
        w.Temporada.ilustracao({
          titulo: "Primeira vez no chão de fábrica",
          src: (w.ChefeArte && w.ChefeArte.CENAS.fabrica) || "",
          texto: "Cheiro de solda e de papelão. A esteira anda, as pessoas andam, e em nenhuma parede " +
                 "existe um número dizendo se o dia está bom ou ruim.",
          botao: "Começar o tour ▶"
        }, function () {
          w.Dialogo.mensagem([
            "Estou logo atrás de você. Anda a linha inteira antes de me dizer qualquer coisa.",
            "Cinco coisas para anotar. Fala com o pessoal também: eles sabem mais do que a gente."
          ], null, "empolgado");
        });
      },
      aoInteragir: function (alvo) {
        if (alvo.tipo === "npc") {
          if (alvo.obj.id === "teo") falarTeo();
          else if (alvo.obj.id === "waguinho") falarWaguinho();
          else if (alvo.obj.id === "chefe") falarChefe();
          return;
        }
        var id = alvo.obj.id;
        if (id === "saida") { w.Temporada.voltarDoSetor(); return; }
        if (ACHADOS[id]) {
          if (w.Campo.tem(ACHADOS[id].id)) {
            w.Dialogo.falar([{ quem: "gestor", texto: "Já anotei isso no caderno de campo." }]);
            return;
          }
          coletar(id);
        }
      }
    });
  }

  /* A cena nasce junto com o módulo, não dentro do iniciar(): cena registrada
     no carregamento é endereçável por trocarCena, o que vale para o dev, para
     o teste e para qualquer retomada. */
  cena = montarCena();
  w.JOGO.registrarCena(ID + "_linha", cena);

  function iniciar() {
    w.Abertura.coldOpen({
      fundo: "reuniao",
      falas: [
        { quem: "chefe", humor: "empolgado",
          texto: "Reunião das nove! Pauta única: eu quero saber onde a gente perde os quatrocentos e vinte." },
        { quem: "chefe", humor: "feliz",
          texto: "E eu já sei a resposta, viu. Só não vou falar, porque senão não tem graça." },
        { quem: { nome: "Cris Balbino", tag: "Administrativo", elenco: "cris" },
          texto: "Você não sabe a resposta." },
        { quem: "chefe", humor: "surpreso",
          texto: "Eu não sei a resposta." },
        { quem: "chefe", humor: "neutro",
          texto: "Por isso hoje é dia de chão de fábrica. Vai lá, anda a linha inteira e me traz o que " +
                 "você viu. Não o que você achou: o que você VIU." }
      ]
    }, function () {
      w.JOGO.trocarCena(ID + "_linha");
    });
  }

  w.Temporada.registrar({
    id: ID, aula: AULA,
    titulo: "Episódio 1: o tour de fábrica",
    setor: "UAI-FI · linha de montagem",
    alvo: ALVO,
    resumo: "O que entra, o que sai, e o que ninguém mede.",
    mudancas: MUDANCAS,      // a Temporada reverte um plano antigo por aqui
    iniciar: iniciar
  });

  /* ---------- dev (?dev=1): spec e rodador para o teste ---------- */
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
    w.__epBancadas = w.__epBancadas || {}; w.__epBancadas[ID] = { turnos: ACHADOS.turnos.bancada };
    w.__epObjecoesFn = w.__epObjecoesFn || {};
    w.__epObjecoesFn[ID] = OBJECOES;
    w.__epRodadores = w.__epRodadores || {};
    /* joga o episódio por API: coleta tudo, aprova o plano bom e aplica a semana */
    w.__epRodadores[ID] = function () {
      Object.keys(ACHADOS).forEach(function (k) { w.Campo.coletar(ACHADOS[k]); });
      var bons = MUDANCAS.filter(function (m) { return m.bom; });
      w.Semana.abrir({ episodio: ID, alvo: ALVO, venceu: true, plano: bons },
        function () { w.Temporada.concluirEpisodio(ID); });
    };
  }
})(window);
