/* ============================================================
   Chrono Falha — conteudo_cap03.js
   Capítulo 3 (Aula 03): estaleiro de emergência, costa oeste dos
   EUA, fevereiro de 1943, semanas após o SS Schenectady partir ao
   meio NO CAIS. Missão: convencer o gerente a arredondar cantos
   de escotilha, instalar cintas para-trinca e controlar a solda,
   sem parar a produção de guerra.
   NPCs fictícios representativos; epílogo factual (refs Aula 03).
   ============================================================ */
(function (w) {
  "use strict";

  var VERA = { sprite: "af_vera", corpo: "B", pele: 3, cabelo: { estilo: 6, cor: 1 }, mobilidade: "pe", roupa: "macacao", brinco: true };
  var KOWA = { sprite: "af_kowalski", corpo: "A", pele: 1, cabelo: { estilo: 0, cor: 6 }, mobilidade: "pe", roupa: "uniforme", barba: true };
  var LIN  = { sprite: "af_lin", corpo: "B", pele: 2, cabelo: { estilo: 2, cor: 0 }, mobilidade: "cadeira", roupa: "jaleco", oculos: true };
  var BYRNE = { sprite: "af_byrne", corpo: "A", pele: 0, cabelo: { estilo: 2, cor: 2 }, mobilidade: "pe", roupa: "terno" };

  function ret(av) { return w.Sprites.retratoAvatar(av); }
  function fala(nome, tag, av, texto) {
    return { quem: { nome: nome, tag: tag, retrato: ret(av) }, texto: texto };
  }

  /* ---------- bancadas de análise (bancada.js), abertas depois das falas ---------- */
  var BANCADAS = {
    charpy: {
      ev: "ev_charpy", titulo: "A face do corpo frio", conceito: "Transição dúctil-frágil", aviso: "Imagem de comparação, e não do aço do navio. Recortada.", refs: ["Aula 03", "Foto: Eisenbeisser, CC BY-SA 4.0, Wikimedia Commons"],
      etapas: [
        { tipo: "prever", instrucao: "Lin vai quebrar dois corpos do mesmo aço, um acima da transição e um abaixo. Qual pede mais energia do pêndulo?",
          opcoes: [ { t: "O de cima, mais quente", certo: true }, { t: "O de baixo: o frio endurece", volta: "No frio, este aço quase não deforma antes de romper: gasta menos energia." }, { t: "Os dois iguais: é o mesmo aço", volta: "O aço é o mesmo, mas a temperatura muda o jeito de romper." } ], depois: "Guarde o palpite e olhe a face do corpo gelado." },
        { tipo: "escolher", img: "clivagem.webp", larg: [1200, 700], alt: "Micrografia eletrônica: facetas planas com linhas finas que se juntam como rios",
          instrucao: "No MEV, a face do corpo gelado se parece com esta. O que ela mostra?",
          pista: "facetas planas indicam que o metal quase não esticou.",
          opcoes: [
            { t: "Alvéolos: o aço esticou antes de romper", retorno: "Alvéolos são covinhas. Aqui há facetas planas com linhas em forma de rio." },
            { t: "Estrias: a trinca andou ciclo a ciclo", retorno: "As linhas se juntam como afluentes. Estrias seriam paralelas e regulares." },
            { t: "Clivagem: o aço partiu por planos do cristal", certo: true, retorno: "Isso: fratura frágil, com muito pouca deformação." }
          ] },
        { tipo: "escolher", instrucao: "O aço passou no ensaio de tração a 20 °C. Isso garante o navio no inverno?",
          pista: "em que temperatura o navio navega?",
          opcoes: [
            { t: "Não: é preciso medir a energia Charpy na temperatura de serviço", certo: true, retorno: "Isso. A 0 °C este aço já está abaixo da transição e se comporta como outro material." },
            { t: "Sim: a resistência até sobe no frio", retorno: "Sobe um pouco, e a tenacidade despenca. É ela que segura a trinca." },
            { t: "Sim, se a chapa for mais grossa", retorno: "Chapa mais grossa costuma ser pior: restringe a deformação e favorece a fratura frágil." }
          ] }
      ],
      registro: function () { return "Corpo frio: clivagem, pouca energia. O aço tem de ser ensaiado na temperatura em que o navio navega."; }
    },
    escotilha: {
      ev: "ev_canto_vivo", titulo: "A trinca que o casco tolera", conceito: "Tenacidade e tamanho da trinca", aviso: "Aço do exemplo da Aula 03, e não medido neste navio.", refs: ["Aula 03"],
      etapas: [
        { tipo: "regua", varia: { instrucao: "Outro aço, mais frágil, rompe com K de 30. Com os mesmos 200 MPa, qual é a maior trinca que ele tolera?", pista: "pare um pouco antes de a curva tocar os 30.", aceita: [5.65, 5.75], alvo: 5.7, linha: [30, "ruptura: 30"], antes: "Ainda tolera mais. Aumente a trinca.", depois: "K passou de 30: o modelo prevê ruptura.", certo: "Cerca de 5,7 mm. Um quarto a menos de tenacidade custou quase metade da trinca tolerada." }, instrucao: "O aço do exemplo rompe quando K chega a 40. Com 200 MPa e Y = 1,12, qual é a maior trinca, na régua, que ele ainda tolera?",
          pista: "aumente a trinca até a curva quase tocar a linha dos 40.", rotulo: "Tamanho da trinca", un: "mm", min: 1, max: 20, passo: 0.1, inicio: 2, casas: 1, aceita: [10.05, 10.15], alvo: 10.1,
          leitura: function (a) { return w.Bancada.num(a, 1) + " mm → K = " + w.Bancada.num(1.12 * 200 * Math.sqrt(Math.PI * a / 1000), 2) + " MPa·√m"; },
          desenhar: function (a) { return w.Bancada.grafico({ x: [1, 20], y: [0, 60], mx: [1, 5, 10, 15, 20], my: [0, 20, 40, 60], ex: "trinca (mm)", ey: "K (MPa·√m)",
            f: function (v) { return 1.12 * 200 * Math.sqrt(Math.PI * v / 1000); }, v: a, linhas: [{ y: 40, t: "ruptura: 40" }], alt: "Fator K por tamanho da trinca", leitura: this.leitura(a) }); },
          retorno: function (a) { return a > 10.15 ? "K passou de 40: o modelo prevê ruptura." : "Ainda tolera mais. Aumente a trinca."; },
          certo: function () { return "Cerca de 10 mm. Além disso, a trinca corre sozinha."; } },
        { tipo: "escolher", instrucao: "No frio, a tenacidade cai à metade: de 40 para 20. A trinca tolerada passa a ser:",
          pista: "a tenacidade entra na conta ao quadrado.",
          opcoes: [
            { t: "5 mm: a metade", retorno: "A tenacidade está ao quadrado. Metade ao quadrado é um quarto." },
            { t: "2,5 mm: um quarto", certo: true, retorno: "Isso. Uma trinca de 5 mm era tolerada; no frio, ela rompe a peça." },
            { t: "10 mm: a tensão não mudou", retorno: "A tensão é a mesma, mas o aço frio tolera menos." }
          ] }
      ],
      registro: function () { return "No exemplo da aula, o aço tolera 10 mm. Com metade da tenacidade, só 2,5 mm. O canto vivo concentra tensão e ajuda a trinca a nascer."; }
    }
  };
  if (w.Investigacao) w.Investigacao.registrarBancadas("cap03", BANCADAS);

  var EV = {
    schenectady: { id: "ev_schenectady", nome: "Dossiê: o navio que partiu no cais", aula: 3,
      conceito: "Fratura frágil, sem sobrecarga",
      texto: "16 de janeiro de 1943, Portland: o petroleiro T2 Schenectady, novinho, partiu ao meio ATRACADO, água calma, manhã fria. Sem tempestade, sem carga anormal. O estalo foi ouvido a quilômetros." },
    charpy: { id: "ev_charpy", nome: "Ensaios de impacto no frio", aula: 3,
      conceito: "Transição dúctil-frágil (DBTT)",
      texto: "Os corpos de prova de Lin não mentem: no aço destas chapas, a energia absorvida DESPENCA abaixo de uns 4 °C. Quente, o aço dobra; frio, ele ESTILHAÇA como vidro." },
    canto: { id: "ev_canto_vivo", nome: "Trincas nascendo nos cantos das escotilhas", aula: 3,
      conceito: "Concentrador de tensão",
      texto: "No convés, três trincas curtas, todas partindo do MESMO detalhe: o canto vivo, quadrado, das aberturas de escotilha. O mesmo papel do rasgo de chaveta do ventilador: concentrar tensão." },
    solda: { id: "ev_solda_continua", nome: "Casco contínuo: a trinca não encontra fronteira", aula: 3,
      conceito: "Caminho contínuo de propagação",
      texto: "Casco 100% soldado: rápido de construir, e CONTÍNUO. Nos navios rebitados, a trinca morria na emenda; aqui, uma trinca que nasce na escotilha pode correr o casco inteiro numa fração de segundo." },
    atlantico: { id: "ev_atlantico", nome: "Rota: Atlântico Norte no inverno", aula: 3,
      conceito: "Serviço abaixo da temperatura de transição",
      texto: "O quadro de rotas: comboios para a Inglaterra e Múrmansk, água perto de 0 °C, ar bem abaixo. Estes cascos passam a vida útil inteira DENTRO da zona frágil do próprio aço." },
    reparo: { id: "ev_reparo", nome: "O navio-irmão que não trinca", aula: 3,
      conceito: "A correção já demonstrada",
      texto: "Registro do inspetor: um navio da série anterior recebeu cantos arredondados e uma cinta REBITADA de reforço no convés após reparo. Duzentos dias de mar depois: zero trincas novas. A solução existe e está flutuando." }
  };

  var MAPA_PATIO = {
    sala: "cap03_patio",
    linhas: [
      "WWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWW",
      "hhhhhhhhhhhhhhhhhhhhhhhhhh",
      "hkkkkkkkkkkhhhhkkkkkkkkkkh",
      "hkccccccckkhGGhkkcccccckkh",
      "hkccccccckkhGGhkkcccccckkh",
      "hkkkkkkkkkkhGGhkkkkkkkkkkh",
      /* Duas PASSARELAS (colunas 8 e 17): sem elas a linha 7 é sólida de
         ponta a ponta e o casco fica inalcançável a pé. */
      "hhhhqhhhAhhhGGhhhAhhBhhhhh",
      "hAAAAAAAAAAAAAAAAAAAAAAAAh",
      "hAmmAAAAAAAAGGAAAAAAAggAAh",
      "hAmmAAAAAAAAGGAAAAAAAggAAh",
      /* pátio passando por baixo da grua; as PERNAS dela seguem sólidas
         nas linhas 9 e 10 */
      "hAAAAAAAAAAAAAAAAAAAAAAAph",
      "hhhhhhhhhhhhhhhhhhhhhhhhhh"
    ],
    legenda: {
      W: { tile: "mar", solido: true },
      h: { tile: "aco_chapa", solido: true },
      k: { tile: "casco_piso" },
      c: { tile: "casco_piso" },
      G: { tile: "grua", solido: true },
      A: { tile: "asfalto" },
      m: { tile: "mesa", solido: true },
      g: { tile: "caixote", solido: true },
      q: { tile: "quadro", solido: true },
      B: { tile: "quadro", solido: true },
      p: { tile: "porta", solido: true }
    },
    pontos: [
      { x: 4, y: 7, id: "dossie", rotulo: "Dossiê Schenectady" },
      { x: 2, y: 9, id: "bancada_charpy", rotulo: "Bancada de impacto (Lin)" },
      { x: 6, y: 4, id: "escotilha", rotulo: "Escotilha com trincas" },
      { x: 19, y: 5, id: "cordao", rotulo: "Cordão de solda do casco" },
      { x: 20, y: 7, id: "rotas", rotulo: "Quadro de rotas" },
      { x: 24, y: 11, id: "porta_sala", rotulo: "Sala do gerente" }
    ],
    npcs: [
      { x: 4, y: 10, id: "lin", nome: "Lin", avatar: LIN, dir: 0 },
      { x: 18, y: 4, id: "vera", nome: "Vera", avatar: VERA, dir: 0 },
      { x: 14, y: 9, id: "kowalski", nome: "Sr. Kowalski", avatar: KOWA, dir: 0 }
    ]
  };

  var MAPA_SALA = {
    sala: "cap03_sala",
    linhas: [
      "############",
      "#..qq...gg.#",
      "#..........#",
      "#...mm.....#",
      "#...mm.....#",
      "#..........#",
      "#....p.....#",
      "############"
    ],
    legenda: {
      ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
      m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
      g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
    },
    pontos: [{ x: 5, y: 6, id: "porta_patio", rotulo: "Voltar ao pátio" }],
    npcs: [{ x: 4, y: 2, id: "byrne", nome: "Gerente Byrne", avatar: BYRNE, dir: 0 }]
  };

  var TODAS = ["ev_schenectady", "ev_charpy", "ev_canto_vivo",
               "ev_solda_continua", "ev_atlantico", "ev_reparo"];
  function coletadas() {
    return w.JOGO.state.caderno.filter(function (id) { return TODAS.indexOf(id) >= 0; }).length;
  }

  /* ---------- orientação (ver campanha.js/orientacao) ----------
     Duas das seis evidências deste capítulo vêm de CONVERSAR (a bancada de
     impacto pela Lin, o navio-irmão pelo Sr. Kowalski), e sem marcador em
     pessoa isso era adivinhação. */
  var EV_DE = { dossie: "ev_schenectady", bancada_charpy: "ev_charpy",
                lin: "ev_charpy", escotilha: "ev_canto_vivo",
                cordao: "ev_solda_continua", rotas: "ev_atlantico",
                kowalski: "ev_reparo" };
  var PORTAS = { porta_sala: 1, porta_patio: 1 };
  var objetivo = w.Campanha.orientacao({
    total: TODAS.length,
    feitas: coletadas,
    daEv: function (id) { return !!EV_DE[id]; },
    temEv: function (id) { return w.Investigacao.tem(EV_DE[id]); },
    porta: function (id) { return !!PORTAS[id]; },
    decisor: "byrne",
    nomeDecisor: "Gerente Byrne",
    laudoPronto: function () { return !!w.JOGO.state.flags.cap03_laudo; }
  });

  function iniciar() {
    w.JOGO.state.capitulo = "cap03"; w.JOGO.save();
    if (w.AudioJ) w.AudioJ.bleep("viagem");
    w.JOGO.ui.menu(
      '<div style="max-width:560px">' +
      '<div class="portal-ct"></div>' +
      '<p class="muted">O Portão do Tempo se abre, a Epoch segura a janela...</p>' +
      '<h2 class="titulo-pixel" style="font-size:1.5em;margin:8px 0">ESTALEIRO DE EMERGÊNCIA</h2>' +
      '<p style="color:var(--ink);font-size:1.1em">Costa oeste dos EUA · fevereiro de 1943 · guerra no Atlântico</p>' +
      '<p class="muted" style="margin-top:10px">Semanas atrás, um navio-tanque partiu ao meio NO CAIS, em Portland. ' +
      'Este estaleiro entrega um navio Liberty a cada poucos dias, do mesmo aço, com as mesmas escotilhas. ' +
      'Convença o gerente a mudar o projeto sem parar a guerra.</p>' +
      '<button class="btn-j" id="ep-entrar" style="margin-top:12px">Entrar em 1943 ▶</button></div>');
    w.document.getElementById("ep-entrar").onclick = function () {
      w.JOGO.ui.fecharMenu();
      w.Viagem.iniciar({ ano: 1943, lugar: "ESTALEIRO LIBERTY",
                         detalhe: "fevereiro · o frio do Atlântico Norte no aço",
                         destino: "cap03_patio" });
    };
  }

  var cenaPatio = w.Campanha.cenaMapa({
    mapa: MAPA_PATIO,
    spawn: { x: 8, y: 10 },
    local: "⚓ Estaleiro · fev/1943",
    objetivo: objetivo,
    luz: { cor: "#b9cbe4", alpha: 0.18 },
    musica: "epoca",
    depoisDeDesenhar: function (ctx, cam, t) {
      // fagulhas de solda perto da Vera
      ctx.fillStyle = "rgba(240,196,108," + (0.5 + 0.5 * Math.sin(t * 20)) + ")";
      for (var i = 0; i < 5; i++) {
        var px = 18 * 32 - cam.x + 10 + Math.sin(t * 9 + i * 2.1) * 8;
        var py = 5 * 32 - cam.y + 6 + ((t * 60 + i * 23) % 26);
        ctx.fillRect(px, py, 2, 2);
      }
    },
    aoEntrar: function () {
      if (!w.JOGO.state.flags.cap03_chegou) {
        w.JOGO.state.flags.cap03_chegou = true; w.JOGO.save();
        w.Dialogo.comunicador([
          "Estaleiro em ritmo de guerra: um casco novo desce a rampa a cada poucos dias. Sinta o AR: está perto de zero, e a água mais fria ainda. Guarde essa sensação.",
          "Seis evidências nesta época. Converse com o pessoal do pátio, eles veem tudo antes de qualquer relatório. O gerente Byrne decide, e ele odeia atraso."
        ]);
      }
    },
    aoInteragir: function (alvo) {
      if (alvo.tipo === "ponto") return pontoPatio(alvo.obj);
      if (alvo.tipo === "npc") return npcPatio(alvo.obj);
    }
  });
  w.JOGO.registrarCena("cap03_patio", cenaPatio);

  function pontoPatio(p) {
    if (p.id === "dossie") {
      w.Dialogo.falar([{ quem: "perito", texto: "O quadro de avisos guarda a foto que ninguém quer olhar: o Schenectady partido em dois no cais, a fratura limpa, quase reta, atravessando o convés e descendo o costado." }],
        function () { if (w.Investigacao.coletar(EV.schenectady)) { p.coletado = true;
          w.Dialogo.comunicador("Repare no que a foto DIZ: repouso, água calma, manhã fria. Sobrecarga não explica navio parado. Isso é fratura FRÁGIL, e é a Aula 03 inteira numa imagem."); } });
    }
    if (p.id === "bancada_charpy") {
      if (!w.Investigacao.tem("ev_schenectady")) {
        w.Dialogo.falar([{ quem: "perito", texto: "Uma bancada com um pêndulo de impacto e corpos de prova numerados. Melhor entender o caso do Schenectady primeiro, o dossiê está no quadro de avisos." }]);
        return;
      }
      w.Dialogo.falar([
        fala("Lin", "metalurgista", LIN, "Você é a pessoa nova? Olha isto. Corpo de prova quente: o pêndulo quase para, o aço ENGOLE o golpe. Agora o mesmo aço resfriado no gelo..."),
        fala("Lin", "metalurgista", LIN, "...estala como louça. Mesma corrida, mesma chapa. A energia despenca abaixo de uns 4 graus. Eu mostro os números a quem quiser ver, mas dizem que ensaio de bancada não segura comboio.")
      ], function () { w.Investigacao.analisar("cap03_charpy", BANCADAS.charpy, EV.charpy, function () {
        w.Dialogo.comunicador("Lin acabou de te dar a TRANSIÇÃO DÚCTIL-FRÁGIL de bandeja. Guarde: uma demonstração ao vivo vale dez tabelas na frente de um gerente."); }); });
    }
    if (p.id === "escotilha") {
      w.Dialogo.falar([{ quem: "perito", texto: "No convés recém-soldado, três trincas curtas. As três nascem no MESMO lugar: o canto vivo, quadrado, da abertura de escotilha. Nenhuma nasce no meio da chapa." }],
        function () { w.Investigacao.analisar("cap03_escotilha", BANCADAS.escotilha, EV.canto, function () { p.coletado = true;
          w.Dialogo.comunicador("O mesmo vilão do ventilador do lab, lembra? Canto vivo = concentrador de tensão. No frio, com o aço frágil, é dali que a fratura parte."); }); });
    }
    if (p.id === "cordao") {
      w.Dialogo.falar([{ quem: "perito", texto: "Quilômetros de cordão de solda contínuo. Bonito de ver... e sem uma única fronteira. Nos rebitados, a trinca morria na emenda entre chapas; aqui não há emenda: o casco é UMA peça." }],
        function () { if (w.Investigacao.coletar(EV.solda)) { p.coletado = true;
          w.Dialogo.comunicador("Exato. A solda não é a vilã em si, ela tirou as FRONTEIRAS que paravam a trinca. Vai precisar devolver uma fronteira de propósito: a cinta para-trinca."); } });
    }
    if (p.id === "rotas") {
      w.Dialogo.falar([{ quem: "perito", texto: "O quadro de rotas dos comboios: Halifax, Liverpool, Múrmansk. Água entre 0 e 5 graus na maior parte do ano. Estes navios moram no frio." }],
        function () { if (w.Investigacao.coletar(EV.atlantico)) { p.coletado = true;
          w.Dialogo.comunicador("Cruze com o ensaio da Lin: a rota inteira fica ABAIXO da transição do aço. O navio opera dentro da zona frágil do próprio material, a vida toda."); } });
    }
    if (p.id === "porta_sala") w.JOGO.trocarCena("cap03_sala");
  }

  function npcPatio(n) {
    if (n.id === "vera") {
      w.Dialogo.falar([
        fala("Vera", "soldadora", VERA, "Cuidado com as fagulhas, querido(a). Sou eu que fecho esses cordões, e fecho BEM. Mas vou te contar: chapa gelada, eletrodo úmido, meta apertada... tem cordão que sai trincado de fábrica."),
        fala("Vera", "soldadora", VERA, "Não escreve meu nome, escreve o PROBLEMA: qualidade de solda precisa de tempo, e tempo é a única coisa que não nos dão.")
      ]);
    }
    if (n.id === "kowalski") {
      w.Dialogo.falar([
        fala("Sr. Kowalski", "inspetor de casco", KOWA, "Novato(a), eu inspeciono casco há vinte anos, dez deles em rebitado. Rebite solta? Aperta. Chapa trinca? A trinca PARAVA na emenda. Esses soldados... quando vão, vão inteiros."),
        fala("Sr. Kowalski", "inspetor de casco", KOWA, "Tem um da série passada que voltou de reparo com canto redondo e uma cinta rebitada no convés. Duzentos dias de mar, NEM UMA trinca nova. Está no meu registro, página vinte e três.")
      ], function () { if (w.Investigacao.coletar(EV.reparo)) {
        w.Dialogo.comunicador("Página vinte e três: a correção JÁ FOI demonstrada num navio irmão. Evidência de solução vale tanto quanto evidência de problema."); } });
    }
    if (n.id === "lin") pontoPatio({ id: "bancada_charpy" });
  }

  var cenaSala = w.Campanha.cenaMapa({
    mapa: MAPA_SALA,
    spawn: { x: 5, y: 5 },
    local: "🏢 Sala do gerente · estaleiro · fev/1943",
    objetivo: objetivo,
    luz: { cor: "#ffe4bd", alpha: 0.12 },
    musica: "tensao",
    aoInteragir: function (alvo) {
      if (alvo.tipo === "ponto" && alvo.obj.id === "porta_patio") { w.JOGO.trocarCena("cap03_patio"); return; }
      if (alvo.tipo === "npc" && alvo.obj.id === "byrne") return byrne();
    }
  });
  w.JOGO.registrarCena("cap03_sala", cenaSala);

  function byrne() {
    var n = coletadas();
    if (n < 6) {
      w.Dialogo.falar([
        fala("Gerente Byrne", "produção", BYRNE, "Se não é sobre entregar navio MAIS RÁPIDO, é reclamação. Você tem " + n + " anotação(ões)? A marinha me cobra um casco a cada cinco dias. Volte com um caso completo ou não volte.")
      ]);
      return;
    }
    if (!w.JOGO.state.flags.cap03_laudo) {
      w.Dialogo.falar([
        fala("Gerente Byrne", "produção", BYRNE, "Seis evidências e a cara de quem vai me pedir para PARAR a linha. Organize: o que acontece, qual é a física, e qual é a causa de verdade. Se o laudo ficar de pé, eu escuto o resto.")
      ], function () { tabuleiro(); });
      return;
    }
    decisao();
  }

  function tabuleiro() {
    w.Investigacao.tabuleiro({
      modo: ["Fratura súbita do casco, às vezes com o navio parado",
             "Corrosão acelerada das chapas no mar",
             "Deformação permanente do convés sob carga"],
      mecanismo: ["Fadiga de alto ciclo pelas ondas",
                  "Fratura frágil (clivagem) abaixo da temperatura de transição",
                  "Sobrecarga por mau carregamento dos porões"],
      causa: ["Sabotagem nos cordões de solda",
              "Aço sensível ao frio + cantos vivos + casco contínuo, sob produção acelerada",
              "Tripulações inexperientes em tempo de guerra"],
      corretas: { modo: 0, mecanismo: 1, causa: 1 }
    }, function () {
      w.JOGO.state.flags.cap03_laudo = true; w.JOGO.save();
      w.Dialogo.falar([
        fala("Gerente Byrne", "produção", BYRNE, "Frágil no frio... canto vivo... casco sem fronteira. O laudo fica de pé. Agora a parte difícil: me diga O QUE mudar sem me custar a meta, e prove cada pedaço.")
      ], function () { decisao(); });
    });
  }

  function decisao() {
    w.Decisao.iniciar({
      decisor: { nome: "Gerente Byrne", cargo: "gerência de produção do estaleiro",
                 retrato: ret(BYRNE).toDataURL() },
      evidencias: TODAS,          // na mesa, só o que foi achado NESTA época
      alvo: 100, credibilidade: 3,
      objecoes: [
        { id: "o1",
          texto: "Estamos em GUERRA. Cada dia de linha parada é um navio a menos no comboio. Não paro produção por teoria.",
          errado: "Ele acha que é teoria. Qual evidência mostra um navio REAL falhando sem guerra nenhuma por perto?",
          respostas: [{ evid: "ev_schenectady", ganho: 30,
            reacao: "...no cais. Água calma. Eu vi a foto e finjo que não vi todo santo dia. Prossiga." }] },
        { id: "o2",
          texto: "Solda é o futuro e é a razão de entregarmos um navio a cada cinco dias. Você quer que eu volte para o rebite do Kowalski?",
          errado: "Ninguém propôs voltar ao rebite. Quais evidências mostram o caminho do meio, parar a trinca sem parar a solda?",
          respostas: [
            { evid: "ev_solda_continua", ganho: 20,
              reacao: "Então a questão não é a solda ser fraca, é o casco ter virado UMA peça sem fronteiras..." },
            { evid: "ev_reparo", ganho: 20,
              reacao: "Página vinte e três do Kowalski... duzentos dias sem trinca nova. Uma cinta rebitada como para-trinca. Isso eu consigo POR navio sem parar a rampa." }
          ] },
        { id: "o3",
          texto: "Aço é aço. Não congela, não vira vidro. Isso é conversa de laboratório para me assustar.",
          errado: "Ele precisa VER, não ouvir. Que evidência transforma a física em demonstração, e qual mostra onde estes navios vão navegar?",
          respostas: [
            { evid: "ev_charpy", ganho: 20,
              reacao: "...Traga a tal bancada da Lin aqui amanhã cedo. Se o aço estalar no gelo na MINHA frente, eu assino o que precisar." },
            { evid: "ev_atlantico", ganho: 15,
              reacao: "Múrmansk no inverno... Eles passam a vida na faixa em que o seu ensaio estala. Entendi o tamanho do problema." }
          ] }
      ],
      aoVencer: vencer,
      aoPerder: perder
    });
  }

  function vencer() {
    w.Campanha.concluirCapitulo("cap03");
    w.JOGO.state.capitulo = null;
    if (w.JOGO.state.kit.indexOf("Pêndulo Charpy de campo") < 0) w.JOGO.state.kit.push("Pêndulo Charpy de campo");
    w.JOGO.save();
    w.Campanha.epilogo({
      venceu: true,
      alternativa: "Byrne assina a ordem: cantos de escotilha arredondados nas séries novas, cintas para-trinca rebitadas no convés, controle de eletrodo e de sequência de solda com a Vera treinando as equipes. A rampa não para um único dia, e os cascos desta linha atravessam o inverno do Atlântico sem partir.",
      real: "Na nossa linha do tempo, a correção veio, mas depois das fraturas. Foram construídos cerca de 2.710 Liberty. Entre os cerca de 5.000 navios soldados da guerra, mais de mil trincaram, cerca de 190 tiveram fraturas graves e 12 partiram ao meio, três deles Liberty. O navio-tanque Schenectady quebrou no cais em 16/01/1943. A investigação, com papel central de Constance Tipper em Cambridge, provou a transição dúctil-frágil do aço ao frio; cantos arredondados, cintas para-trinca e aço de melhor tenacidade praticamente zeraram as perdas, e o episódio ajudou a fundar a mecânica da fratura moderna.",
      refs: ["TIPPER, C. — os ensaios da transição dúctil-frágil (Cambridge)",
             "HARRIS (2015), JOM, análise metalúrgica de rebites/aço dos Liberty",
             "Referências da Aula 03 do pack"]
    }, function () { w.Campanha.voltarDaEpoca(1943); });
  }

  function perder() {
    w.Campanha.epilogo({
      venceu: false,
      alternativa: "",
      real: "Byrne mantém tudo como está: a meta acima do metal. Os cascos desta linha partem para o Atlântico Norte com cantos vivos e sem para-trincas, e as fraturas frágeis seguem o roteiro da nossa linha do tempo: na frota de cerca de 5.000 navios soldados, mais de mil trincaram e cerca de 12 partiram ao meio, três deles Liberty. A informação existia; faltou a demonstração certa na mesa certa.",
      refs: ["TIPPER, C. (Cambridge)", "Referências da Aula 03 do pack"]
    }, function () {
      w.Dialogo.comunicador("De volta a antes da reunião. Byrne não é tolo, é pressionado: cada objeção dele tem UMA evidência que responde. Demonstração vale mais que tabela; solução demonstrada vale mais que crítica.",
        function () { decisao(); });
    });
  }

  w.Campanha.registrar({
    id: "cap03", aula: 3,
    titulo: "Capítulo 3: os navios que partiam ao meio",
    epoca: "Estaleiro Liberty · fevereiro de 1943",
    iniciar: iniciar
  });
})(window);
