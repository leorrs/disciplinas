/* ============================================================
   Chrono Bancada — conteudo_cap01.js
   Capítulo 1 (Aula 01): oficina da ferrovia Niederschlesisch-
   Märkische, Frankfurt an der Oder, Prússia, 1860.
   Missão: convencer o diretor da ferrovia a FINANCIAR a oficina
   de ensaios e a trocar eixo por CICLO CONTADO, em vez de trocar
   eixo por quilometragem e culpar o forjador.

   NPCs da época são fictícios representativos. O aparato e o
   procedimento são os documentados: o medidor de flecha com
   alavancas e ponta seca sobre placa de zinco, a calibração por
   dinamômetro preso aos aros das rodas, os 22 000 km medidos, o
   fator 1,33 e a máquina de flexão rotativa de frequência muito
   baixa. Fonte: SCHÜTZ (1996), que reconstrói tudo isso citando
   os artigos originais de 1858, 1860 e 1870 (refs da Aula 01).
   A figura histórica (o Obermaschinenmeister da ferrovia) NÃO
   aparece como personagem: só no epílogo, factualmente.
   ============================================================ */
(function (w) {
  "use strict";

  /* ---------- elenco (fictício representativo) ---------- */
  var GRETA = { sprite: "pb_greta", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 3 }, mobilidade: "pe", roupa: "macacao", brinco: true };
  var HEKTOR = { sprite: "pb_hektor", corpo: "A", pele: 2, cabelo: { estilo: 2, cor: 6 }, mobilidade: "pe", roupa: "uniforme", barba: true };
  var KLAR = { sprite: "pb_klar", corpo: "A", pele: 0, cabelo: { estilo: 5, cor: 5 }, mobilidade: "pe", roupa: "terno", oculos: true };
  var RENNERT = { sprite: "pb_rennert", corpo: "A", pele: 1, cabelo: { estilo: 2, cor: 1 }, mobilidade: "pe", roupa: "terno", barba: true };

  function ret(av) { return w.Sprites.retratoAvatar(av); }
  function fala(nome, tag, av, texto) {
    return { quem: { nome: nome, tag: tag, retrato: ret(av) }, texto: texto };
  }
  function diretor(texto) {
    return fala("Direktor Rennert", "direção da ferrovia", RENNERT, texto);
  }

  /* ---------- evidências ---------- */
  var EV = {
    eixo: { id: "ev_eixo_partido", nome: "O eixo partido no monte de sucata", aula: 1,
      conceito: "A fratura tem história: ela cresceu",
      texto: "O eixo partiu no ombro, onde o diâmetro muda para o munhão. A superfície não é toda igual: quase toda ela é lisa e acetinada, com linhas curvas concêntricas, e só um pedaço pequeno, na outra ponta, é áspero. Duas histórias na mesma peça, e a maior delas levou muito tempo." },
    livro: { id: "ev_livro_trocas", nome: "O quadro da comissão e o livro de trocas", aula: 1,
      conceito: "Explicação que não gera medida não é explicação",
      texto: "O livro registra eixos trocados por quilometragem, e três fornecedores diferentes em quatro anos, com a mesma taxa de quebra. Pregado ao lado, o parecer da comissão: o ferro 'cristaliza' com a trepidação, e há quem some a isso o magnetismo terrestre. Nenhuma das duas explicações diz o que medir amanhã de manhã." },
    flecha: { id: "ev_medidor_flecha", nome: "O medidor de flecha no eixo do vagão", aula: 1,
      conceito: "Instrumento de campo: medir a carga real, e não a de projeto",
      texto: "Preso ao truque, um sistema de alavancas amplia a flecha do eixo e leva uma ponta seca que risca uma placa de zinco. O aparelho é levado na viagem e guarda a MAIOR flecha de cada percurso. É uma bancada que anda: mede a carga que o eixo vê de verdade, na via, e não a que a folha de cálculo supõe." },
    dinamometro: { id: "ev_dinamometro_aros", nome: "A calibração com dinamômetro nos aros", aula: 1,
      conceito: "Rastreabilidade: risco vira força porque alguém calibrou",
      texto: "Na bancada da oficina, o mesmo eixo é fletido por um dinamômetro preso aos aros das rodas, e cada força conhecida deixa o seu risco na placa. É essa curva que transforma um arranhão de ponta seca em quilos de força. Sem ela, a placa de zinco é desenho bonito." },
    maquina: { id: "ev_maquina_flexao", nome: "A máquina de flexão rotativa e o contador de voltas", aula: 1,
      conceito: "Ensaio acelerado: o ciclo como unidade de vida",
      texto: "No fundo do galpão, uma máquina prende o corpo de prova e o faz girar sob carga: a cada volta a mesma fibra passa de tração a compressão, um ciclo completo. Um contador de voltas registra tudo até a peça partir. Ela gira devagar, e por isso há na prancheta o desenho de outras duas, de carga axial e de torção, para corpos com entalhe e sem entalhe." },
    placas: { id: "ev_placas_zinco", nome: "As placas de zinco de 22 000 km", aula: 1,
      conceito: "Do dado de serviço ao requisito de ensaio",
      texto: "No arquivo, a coleção de placas riscadas: vagões de carga e de passageiros, de quatro e de seis rodas, entre Breslau e Berlim e entre Frankfurt e Berlim, 22 000 km de medição. Convertidas pela calibração, a maior força de flexão medida dá cerca de 1,33 vez a que a carga estática do eixo faria supor. E as grandes flexões por viagem são MUITO menos numerosas que as milhas rodadas: dá para contar." }
  };

  /* ---------- mapas ----------
     Pátio e galpão da oficina, sem parede entre eles: chão de terra, o par de
     trilhos atravessando, o vagão sobre a via com o medidor preso ao truque, a
     bancada de calibração, a máquina de flexão no fundo e o monte de eixos
     recolhidos. A porta da direita leva ao escritório da direção. */
  var MAPA_OFI = {
    sala: "cap01_ofi",
    linhas: [
      "##########################",
      "#tttttttttttttttttttttttt#",
      "#tqtttttttttttttttGGttttt#",
      "#tttttttttttttttttttttttt#",
      "#AAAAAAAAAAVVAAAAAAAAAAAA#",
      "#AAAAAAAAAAAAAAAAAAAAAAAA#",
      "#tttttttttttttttttttttttt#",
      "#ttmmtttttttttttggttttttt#",
      "#ttmmtttttttttttttttttttp#",
      "#tttttttttttttttttttttttt#",
      "#ttggtttttttttttMMttffttt#",
      "#tttttttttttttttttttttttt#",
      "##########################"
    ],
    legenda: {
      t: { tile: "terra" },
      A: { tile: "aco_chapa" },                       // o par de trilhos, transitável
      "#": { tile: "parede_tijolo", solido: true },
      V: { tile: "caixote", solido: true },           // o vagão sobre a via
      m: { tile: "mesa", solido: true },
      g: { tile: "caixote", solido: true },
      q: { tile: "quadro", solido: true },
      G: { tile: "grua", solido: true },
      M: { tile: "maquina", solido: true },
      f: { tile: "ferrugem", solido: true },
      p: { tile: "porta", solido: true }
    },
    pontos: [
      { x: 2, y: 2, id: "livro", rotulo: "Quadro da comissão" },
      { x: 11, y: 4, id: "flecha", rotulo: "Vagão com o medidor de flecha" },
      { x: 3, y: 7, id: "dinamometro", rotulo: "Bancada de calibração" },
      { x: 16, y: 10, id: "maquina", rotulo: "Máquina de flexão rotativa" },
      { x: 20, y: 10, id: "eixo", rotulo: "Monte de eixos recolhidos" },
      { x: 24, y: 8, id: "porta_esc", rotulo: "Escritório da direção" }
    ],
    npcs: [
      { x: 4, y: 2, id: "klar", nome: "Dr. Klar", avatar: KLAR, dir: 0, tipo: "pessoa" },
      { x: 13, y: 3, id: "greta", nome: "Greta", avatar: GRETA, dir: 0, tipo: "pessoa" },
      { x: 7, y: 6, id: "hektor", nome: "Hektor", avatar: HEKTOR, dir: 0, tipo: "pessoa" }
    ]
  };

  var MAPA_ESC = {
    sala: "cap01_esc",
    linhas: [
      "############",
      "#..qq......#",
      "#..........#",
      "#...mm.....#",
      "#...mm..g..#",
      "#..........#",
      "#....p.....#",
      "############"
    ],
    legenda: {
      ".": { tile: "carpete" }, "#": { tile: "parede_tijolo", solido: true },
      m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
      g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
    },
    pontos: [
      { x: 8, y: 4, id: "arquivo", rotulo: "Arquivo das placas de zinco" },
      { x: 5, y: 6, id: "porta_ofi", rotulo: "Voltar à oficina" }
    ],
    npcs: [
      { x: 4, y: 2, id: "rennert", nome: "Direktor Rennert", avatar: RENNERT, dir: 0 }
    ]
  };

  var TODAS = ["ev_eixo_partido", "ev_livro_trocas", "ev_medidor_flecha",
               "ev_dinamometro_aros", "ev_maquina_flexao", "ev_placas_zinco"];
  function coletadas() {
    return w.JOGO.state.caderno.filter(function (id) { return TODAS.indexOf(id) >= 0; }).length;
  }

  /* ---------- orientação (ver campanha.js/orientacao) ----------
     Cinco evidências no pátio e uma no arquivo do escritório: sem marcador por
     função, o aluno não sabe qual triângulo é evidência, qual é passagem e
     quem dos três NPCs vale conversa. */
  var EV_DE = { livro: "ev_livro_trocas", flecha: "ev_medidor_flecha",
                dinamometro: "ev_dinamometro_aros", maquina: "ev_maquina_flexao",
                eixo: "ev_eixo_partido", arquivo: "ev_placas_zinco" };
  var PORTAS = { porta_esc: 1, porta_ofi: 1 };
  var objetivo = w.Campanha.orientacao({
    total: TODAS.length,
    feitas: coletadas,
    daEv: function (id) { return !!EV_DE[id]; },
    temEv: function (id) { return w.Investigacao.tem(EV_DE[id]); },
    porta: function (id) { return !!PORTAS[id]; },
    decisor: "rennert",
    nomeDecisor: "Direktor Rennert",
    laudoPronto: function () { return !!w.JOGO.state.flags.cap01_laudo; }
  });

  /* ---------- bancadas de análise ---------- */
  var BANCADAS = {
    eixo: {
      ev: "ev_eixo_partido", titulo: "Ler a peça quebrada", conceito: "Do dano real ao ensaio", aviso: "Peça de comparação: braço de pedal, e não o eixo do caso. Foto recortada.", refs: ["Aula 01", "Foto: Lokilech, CC BY-SA 3.0, Wikimedia Commons"],
      etapas: [
        { tipo: "marcar", img: "fadiga_pedal.webp", larg: [1200, 652], descr: "Superfície de fratura: uma parte escura com linhas curvas e uma parte clara e granulada", alt: "Fratura por fadiga de um braço de pedal",
          instrucao: "Marque uma área onde a trinca cresceu aos poucos.",
          pista: "procure as linhas curvas, uma dentro da outra.", fora: "Aí não há superfície de fratura para ler.",
          regioes: [
            { id: "praia_d", x: 860, y: 490, l: 300, a: 130, nome: "Linhas curvas", certo: true, retorno: "Isso. Cada linha curva marca onde a frente da trinca passou. Ela cresceu aos poucos." },
            { id: "praia_e", x: 465, y: 510, l: 150, a: 110, nome: "Linhas curvas", certo: true, retorno: "Isso. As linhas curvas mostram a trinca avançando, a partir da borda." },
            { id: "final", x: 596, y: 235, l: 640, a: 230, nome: "Ruptura final", retorno: "Área clara e granulada, sem linhas: foi o que rompeu de uma vez, no fim." }
          ] },
        { tipo: "escolher", instrucao: "A peça quebrou aos poucos, volta após volta. Que ensaio pode reproduzir isso?",
          pista: "o que se repetiu a cada volta do eixo?",
          opcoes: [
            { t: "Puxar um corpo do mesmo ferro até romper", retorno: "Isso mede a resistência a uma carga só. O eixo quebrou com tensões menores, repetidas." },
            { t: "Girar um corpo sob flexão e contar as voltas até quebrar", certo: true, retorno: "Isso. A cada volta, a fibra passa de tração a compressão, como no eixo." },
            { t: "Medir a dureza do ferro de cada fornecedor", retorno: "Dureza não conta ciclos. E a taxa de quebra foi a mesma com três fornecedores." }
          ] }
      ],
      registro: function () { return "As linhas curvas mostram trinca que cresceu aos poucos. O ensaio certo repete a carga e conta as voltas."; }
    },
    dinamometro: {
      ev: "ev_dinamometro_aros", titulo: "Célula torta, número firme", conceito: "Erro sistemático e dispersão", quando: "depois", aviso: "Pino sobre disco do exemplo da Aula 01, e não o dinamômetro do trem.", refs: ["Aula 01"],
      etapas: [
        { tipo: "prever", instrucao: "Um atrito de 0,20 é medido com a célula girada 5 graus. A bancada repete bem e publica 0,286. Dez réplicas vão:",
          opcoes: [ { t: "trazer a média para perto de 0,20", volta: "Mais réplicas firmam a média, mas não tiram o erro sistemático." }, { t: "ficar perto de 0,286, com pouca dispersão", certo: true }, { t: "espalhar os valores entre 0,20 e 0,286", volta: "O giro é o mesmo em todas, e o erro também." } ], depois: "Todas as réplicas usam a mesma célula torta. Elas concordam entre si, e erram juntas." },
        { tipo: "regua", varia: { instrucao: "E se o erro só puder ir até 5%? Qual é o maior giro, na régua?", pista: "reduza o giro até cruzar a linha de 5%.", aceita: [0.45, 0.55], alvo: 0.5, linha: [5, "5%"], antes: "Está bom, mas ainda cabe um pouco mais de giro.", depois: "O erro ainda passa de 5%.", certo: "0,5 grau. Metade do erro pede aproximadamente metade do giro." }, instrucao: "Qual é o maior giro da célula que ainda deixa o erro em até 10%?",
          pista: "um pedaço da força normal entra no canal de atrito. Reduza o giro até cruzar a linha.", rotulo: "Giro da célula", un: "graus", min: 0, max: 5, passo: 0.1, inicio: 5, casas: 1, aceita: [1.05, 1.15], alvo: 1.1,
          leitura: function (g) { var r = g * Math.PI / 180, m = 0.2 * Math.cos(r) + Math.sin(r); return w.Bancada.num(g, 1) + " graus → atrito lido " + w.Bancada.num(m, 3) + ", erro de " + w.Bancada.num(100 * (m / 0.2 - 1), 1) + "%"; },
          desenhar: function (g) { return w.Bancada.grafico({ x: [0, 5], y: [0, 50], mx: [0, 1, 2, 3, 4, 5], my: [0, 10, 20, 30, 40, 50], ex: "giro da célula (graus)", ey: "erro do atrito (%)",
            f: function (v) { var r = v * Math.PI / 180; return 100 * ((0.2 * Math.cos(r) + Math.sin(r)) / 0.2 - 1); }, v: g, linhas: [{ y: 10, t: "10%" }], alt: "Erro do atrito por giro da célula", leitura: this.leitura(g) }); },
          retorno: function (g) { return g > 1.1 ? "O erro ainda passa de 10%." : "Está bom, mas ainda cabe um pouco mais de giro."; },
          certo: function () { return "Pouco mais de 1 grau, fácil de não notar. Confira o alinhamento e aplique um peso conhecido no ponto de medida."; } }
      ],
      registro: function () { return "Célula girada 5 graus lê 0,286 em vez de 0,20, e as réplicas concordam. A repetição não mostra o erro: uma referência conhecida mostra."; }
    }
  };
  if (w.Investigacao) w.Investigacao.registrarBancadas("cap01", BANCADAS);

  /* ---------- cartão de época + início ---------- */
  function iniciar() {
    w.JOGO.state.capitulo = "cap01"; w.JOGO.save();
    if (w.AudioJ) w.AudioJ.bleep("viagem");
    w.JOGO.ui.menu(
      '<div style="max-width:560px">' +
      '<div class="portal-ct"></div>' +
      '<p class="muted">O Portão do Tempo se abre, a Epoch segura a janela...</p>' +
      '<h2 class="titulo-pixel" style="font-size:1.5em;margin:8px 0">FRANKFURT AN DER ODER</h2>' +
      '<p style="color:var(--ink);font-size:1.1em">Prússia · 1860 · oficina da ferrovia</p>' +
      '<p class="muted" style="margin-top:10px">Missão: os eixos partem em serviço e a ferrovia responde trocando eixo e trocando fornecedor. ' +
      'Há uma oficina de ensaios meio montada no galpão e um diretor que a considera dinheiro parado. ' +
      'Investigue e convença-o a financiá-la, com evidência, não com profecia.</p>' +
      '<p class="muted" style="margin-top:8px;font-size:.85em">📘 apoio: <b>Aula 01</b> · a bancada como instrumento da pergunta</p>' +
      '<button class="btn-j" id="ep-entrar" style="margin-top:12px">Entrar em 1860 ▶</button></div>');
    w.document.getElementById("ep-entrar").onclick = function () {
      w.JOGO.ui.fecharMenu();
      w.Viagem.iniciar({ ano: 1860, lugar: "FRANKFURT AN DER ODER",
                         detalhe: "1860 · a oficina da ferrovia, antes do trem das seis",
                         destino: "cap01_ofi" });
    };
  }

  /* ---------- cena da oficina ---------- */
  var cenaOfi = w.Campanha.cenaMapa({
    mapa: MAPA_OFI,
    spawn: { x: 12, y: 9 },
    local: "🚂 Oficina da ferrovia · Frankfurt an der Oder · 1860",
    objetivo: objetivo,
    luz: { cor: "#ffd9ae", alpha: 0.16 },
    musica: "epoca",
    depoisDeDesenhar: function (ctx, cam, t) {
      // fuligem e vapor: partículas lentas subindo
      ctx.fillStyle = "rgba(232,224,208,.16)";
      for (var i = 0; i < 12; i++) {
        var px = (i * 211 + 60) % (w.JOGO.W + 40) - 20;
        var py = w.JOGO.H - ((t * 26 + i * 71) % (w.JOGO.H + 40));
        ctx.fillRect(px, py, 2, 3);
      }
    },
    aoEntrar: function () {
      if (!w.JOGO.state.flags.cap01_chegou) {
        w.JOGO.state.flags.cap01_chegou = true; w.JOGO.save();
        w.Dialogo.comunicador([
          "Chegou inteiro? Ótimo. Isto é uma oficina de manutenção de vagões, e o que interessa aqui não é a locomotiva: é a bancada meio montada no fundo do galpão.",
          "Protocolo: OBSERVE e COLETE. Fale com quem trabalha aqui. São 6 evidências nesta época, e uma delas está no arquivo do escritório, do outro lado daquela porta."
        ]);
      }
    },
    aoInteragir: function (alvo) {
      if (alvo.tipo === "ponto") return pontoOfi(alvo.obj);
      if (alvo.tipo === "npc") return npcOfi(alvo.obj);
    }
  });
  w.JOGO.registrarCena("cap01_ofi", cenaOfi);

  function pontoOfi(p) {
    if (p.id === "eixo") {
      w.Dialogo.falar([
        { quem: "perito", texto: "Uma pilha de eixos recolhidos, todos partidos mais ou menos no mesmo lugar: o ombro em que o corpo do eixo afina para o munhão." },
        { quem: "perito", texto: "A superfície do de cima é quase toda lisa, com linhas curvas concêntricas, e só uma nesga áspera na outra ponta. Isso não foi um estalo." }
      ], function () {
        w.Investigacao.analisar("cap01_eixo", BANCADAS.eixo, EV.eixo, function () { p.coletado = true;
          w.Dialogo.comunicador("Área lisa grande, área áspera pequena: a trinca cresceu por muito tempo sob tensão baixa e o resto rompeu no fim. E a origem está numa MUDANÇA DE SEÇÃO. Guarde: a peça registrou a própria história, e ninguém aqui está lendo."); });
      });
    }
    if (p.id === "livro") {
      w.Dialogo.falar([
        { quem: "perito", texto: "Livro de trocas pendurado no quadro: eixo substituído por quilometragem, três fornecedores em quatro anos, e a mesma taxa de quebra depois de cada troca." },
        { quem: "perito", texto: "Ao lado, o parecer da comissão: o ferro 'cristaliza' com a trepidação. Há quem acrescente o magnetismo terrestre." }
      ], function () {
        if (w.Investigacao.coletar(EV.livro)) { p.coletado = true;
          w.Dialogo.comunicador("Repare no que essas explicações têm em comum: nenhuma delas manda medir coisa nenhuma. Explicação que não gera medida não se pode nem confirmar nem derrubar. É o oposto de uma bancada."); }
      });
    }
    if (p.id === "flecha") {
      w.Dialogo.falar([
        { quem: "perito", texto: "Sob o vagão, preso ao truque, um sistema de alavancas amplia a flecha do eixo e leva uma ponta seca contra uma placa de zinco. O aparelho VIAJA com o vagão." },
        { quem: "perito", texto: "Ele não desenha a viagem inteira: guarda a maior flecha de cada percurso, o extremo do dia." }
      ], function () {
        if (w.Investigacao.coletar(EV.flecha)) { p.coletado = true;
          w.Dialogo.comunicador("Isto é uma bancada que anda. Ela responde à pergunta que ninguém tinha feito: qual é a carga que o eixo vê DE VERDADE, na via, e não a que o cálculo estático supõe. Agora descubra como um risco vira quilo."); }
      });
    }
    if (p.id === "dinamometro") {
      w.Dialogo.falar([
        { quem: "perito", texto: "Bancada de calibração: o eixo é montado com as rodas e um dinamômetro preso aos aros o fleta com força conhecida. Cada força deixa o seu risco na placa." },
        { quem: "perito", texto: "A tabela na parede é a curva: tanto de força, tanto de risco. Feita no MESMO conjunto que vai à via." }
      ], function () {
        w.Investigacao.analisar("cap01_dinamometro", BANCADAS.dinamometro, EV.dinamometro, function () { p.coletado = true;
          w.Dialogo.comunicador("Essa é a peça que separa medida de desenho. Um instrumento sem padrão devolve número com unidade e sem sentido. E note onde ele calibrou: na montagem real, não numa bancada parecida."); });
      });
    }
    if (p.id === "maquina") {
      w.Dialogo.falar([
        { quem: "perito", texto: "A máquina de flexão prende o corpo de prova sob carga e o faz girar: a cada volta a mesma fibra passa de tração a compressão e volta. Um contador de latão registra as voltas até a peça partir." },
        { quem: "perito", texto: "Ela gira devagar. Na prancheta ao lado, o desenho de outras duas: uma de carga axial e uma de torção, com corpos entalhados e sem entalhe." }
      ], function () {
        if (w.Investigacao.coletar(EV.maquina)) { p.coletado = true;
          w.Dialogo.comunicador("Uma volta, um ciclo. É esta máquina que troca a unidade de vida da peça: de MILHA para CICLO. E o entalhe entra no desenho de propósito, porque o eixo lá fora quebrou justamente onde a seção muda."); }
      });
    }
    if (p.id === "porta_esc") {
      w.JOGO.trocarCena("cap01_esc");
    }
  }

  function npcOfi(n) {
    if (n.id === "greta") {
      w.Dialogo.falar([
        fala("Greta", "ajustadora da oficina", GRETA, "Fui eu que montei as alavancas desse aparelho, e refiz três vezes até a ponta seca parar de pular no cascalho. Se ela pula, o risco mente."),
        fala("Greta", "ajustadora da oficina", GRETA, "O senhor chefe diz que só a maior flecha da viagem interessa, para a placa não virar borrão. Eu queria as duas coisas, mas placa é placa.")
      ]);
    }
    if (n.id === "hektor") {
      w.Dialogo.falar([
        fala("Hektor", "guarda-freio", HEKTOR, "Faço Berlim e volto. Sabe onde o vagão dá o coice? Nas agulhas. Cada desvio é uma pancada seca, e eu conto as agulhas do trajeto de cabeça, de tanto sentir."),
        fala("Hektor", "guarda-freio", HEKTOR, "Já tive eixo partido embaixo de mim, com o trem quase parado. Ninguém se feriu. Mas eu paro de dormir quando penso na mesma coisa em velocidade.")
      ]);
    }
    if (n.id === "klar") {
      w.Dialogo.falar([
        fala("Dr. Klar", "inspetor da comissão", KLAR, "O senhor lê a fratura como quem lê carta. Eu já vi mil delas: o ferro cristaliza. A trepidação reorganiza o metal, e metal cristalizado quebra vítreo."),
        fala("Dr. Klar", "inspetor da comissão", KLAR, "Como é que eu sei? Porque a fratura é granulada e brilhante, ora essa. Se o senhor tem explicação melhor, traga uma que dê para escrever num relatório.")
      ]);
    }
  }

  /* ---------- escritório da direção ---------- */
  var cenaEsc = w.Campanha.cenaMapa({
    mapa: MAPA_ESC,
    spawn: { x: 5, y: 5 },
    local: "🏢 Direção da ferrovia · Frankfurt an der Oder · 1860",
    objetivo: objetivo,
    luz: { cor: "#ffe4bd", alpha: 0.12 },
    musica: "tensao",
    aoInteragir: function (alvo) {
      if (alvo.tipo === "ponto" && alvo.obj.id === "arquivo") {
        w.Dialogo.falar([
          { quem: "perito", texto: "Gaveta larga, cheirando a óleo: dezenas de placas de zinco riscadas, cada uma com a data e o trecho a lápis. Vagões de carga e de passageiros, de quatro e de seis rodas." },
          { quem: "perito", texto: "Somando os trechos, Breslau a Berlim e Frankfurt a Berlim: 22 000 quilômetros de medição. E o caderno ao lado já converteu os riscos em força pela curva do dinamômetro." },
          { quem: "perito", texto: "A conta final está sublinhada duas vezes: a maior força de flexão medida vale cerca de 1,33 vez a que a carga estática do eixo faria esperar." }
        ], function () {
          if (w.Investigacao.coletar(EV.placas)) { alvo.obj.coletado = true;
            w.Dialogo.comunicador("Aí está a ponte inteira: carga real medida na via, convertida em força por calibração, e um fator de choque que ninguém tinha. Agora falta o número que só a máquina dá: quantos ciclos o eixo aguenta nessa força."); }
        });
        return;
      }
      if (alvo.tipo === "ponto" && alvo.obj.id === "porta_ofi") {
        w.JOGO.trocarCena("cap01_ofi");
        return;
      }
      if (alvo.tipo === "npc" && alvo.obj.id === "rennert") return rennert();
    }
  });
  w.JOGO.registrarCena("cap01_esc", cenaEsc);

  function rennert() {
    var n = coletadas();
    if (n < 6) {
      w.Dialogo.falar([
        diretor("Pois não. Se veio falar de eixo quebrado, saiba que eu falo de eixo quebrado desde as sete da manhã, e que cada um deles me custa um vagão fora de serviço."),
        diretor("O senhor tem " + n + " de 6 anotações e já quer o meu orçamento? Volte quando tiver um caso, e não uma impressão.")
      ]);
      return;
    }
    if (!w.JOGO.state.flags.cap01_laudo) {
      w.Dialogo.falar([
        diretor("Seis. Está bem, o senhor foi ao arquivo, o que é mais do que a comissão fez."),
        diretor("Então organize na minha frente, do jeito que engenheiro sério organiza: o que essa aparelhagem MEDE, onde ela MENTE e o que a VALIDA. Se as três fecharem, eu escuto o pedido.")
      ], function () { tabuleiro(); });
      return;
    }
    decisao();
  }

  function tabuleiro() {
    w.Investigacao.tabuleiro({
      modo: ["A flecha máxima do eixo em cada viagem, e as voltas até a fratura no ensaio",
             "A dureza e a composição do ferro entregue por cada um dos três fornecedores da ferrovia",
             "A quilometragem que cada eixo rodou antes de ser trocado, viagem por viagem"],
      mecanismo: ["Guarda só a maior flecha de cada viagem: conhece o extremo e não sabe QUANTAS vezes cada nível se repetiu",
                  "O ferro cristaliza com a trepidação do serviço, e cristalização não é coisa que máquina de ensaio consiga medir",
                  "O aparelho treme junto com o vagão nas juntas do trilho, e por isso os riscos saem dispersos"],
      causa: ["Trocar todo eixo a cada tantas milhas, por precaução, e encurtar o intervalo sempre que houver quebra",
              "Calibrar a flecha em força com o dinamômetro dos aros e contar as voltas até a fratura na máquina",
              "Comprar ferro de outro fornecedor e apertar a inspeção visual de cada eixo na entrada"],
      corretas: { modo: 0, mecanismo: 0, causa: 1 },
      retornos: {
        modo: { 1: "A dureza não muda com a viagem. O aparelho sob o vagão registra outra coisa.", 2: "A quilometragem está no livro de trocas. O aparelho lê a flecha." },
        mecanismo: { 1: "Isso é o parecer da comissão, e nenhuma medida o apoia.", 2: "Ele é calibrado na montagem real. O que lhe falta é contar as repetições." },
        causa: { 0: "O livro mostra: trocar por milhas não mudou a taxa de quebra.", 2: "Três fornecedores, a mesma quebra. E o olho não vê a trinca no começo." }
      }
    }, function () {
      w.JOGO.state.flags.cap01_laudo = true; w.JOGO.save();
      w.Dialogo.falar([
        diretor("Hm. O senhor admite que o próprio aparelho tem um buraco, e mesmo assim quer que eu confie nele. Isso é mais honesto do que tudo o que a comissão me trouxe."),
        diretor("Mas honesto não paga folha. Convença-me do gasto, e eu brigo com cada frase.")
      ], function () { decisao(); });
    });
  }

  function decisao() {
    w.Decisao.iniciar({
      decisor: { nome: "Direktor Rennert", cargo: "direção da ferrovia",
                 retrato: ret(RENNERT).toDataURL() },
      evidencias: TODAS,          // na mesa, só o que foi achado NESTA época
      alvo: 100, credibilidade: 3,
      objecoes: [
        { id: "o1",
          texto: "Eixo que parte é eixo mal forjado. Isso é assunto de compras, não de laboratório: eu troco de fornecedor e a estatística melhora sozinha.",
          errado: "Fornecedor é hipótese, e hipótese se mata com evidência. Qual delas mostra que a peça vinha morrendo devagar, e qual mostra que trocar fornecedor já foi tentado?",
          respostas: [
            { evid: "ev_eixo_partido", ganho: 20,
              reacao: "Lisa quase inteira, e áspera só no fim... o senhor está me dizendo que o eixo trabalhou meses já trincado. Isso não é forja ruim, isso é serviço." },
            { evid: "ev_livro_trocas", ganho: 15,
              reacao: "Três fornecedores em quatro anos e a mesma taxa. Esse livro é meu e eu nunca o li assim. Continue." }
          ] },
        { id: "o2",
          texto: "A comissão já explicou: o ferro cristaliza com a trepidação. Contra isso não há ensaio, há substituição por quilometragem. É o que o setor inteiro faz.",
          errado: "Não discuta a crença: mostre que existe medida onde ela não oferece nenhuma. Qual evidência é o aparelho, e qual é o número que ele já produziu?",
          respostas: [
            { evid: "ev_medidor_flecha", ganho: 20,
              reacao: "Alavancas, ponta seca e uma placa de zinco... e isso viaja no truque. A comissão me trouxe adjetivos; o senhor me traz um traço numa chapa." },
            { evid: "ev_placas_zinco", ganho: 15,
              reacao: "Vinte e dois mil quilômetros. E um terço a mais de força do que o cálculo estático diz. Se isso é verdade, os meus eixos estão subdimensionados desde sempre." }
          ] },
        { id: "o3",
          texto: "Ainda assim: oficina de ensaios é dinheiro parado. Uma máquina dessas custa muitos eixos, e eixo eu compro amanhã. O que exatamente eu levo para o conselho?",
          errado: "Custo se responde com o que o gasto COMPRA. Qual evidência mostra que a medida é barata e definitiva, e qual mostra o critério que ela entrega?",
          respostas: [
            { evid: "ev_dinamometro_aros", ganho: 15,
              reacao: "Um dinamômetro nos aros e uma tarde de bancada. Isso eu autorizo sem consultar ninguém, confesso." },
            { evid: "ev_maquina_flexao", ganho: 20,
              reacao: "Uma volta, um ciclo, e o contador diz quantas. Então eu deixo de trocar eixo por milha rodada e passo a trocar por ciclo suportado. Isso, sim, é um número para levar ao conselho." }
          ] }
      ],
      aoVencer: vencer,
      aoPerder: perder
    });
  }

  function vencer() {
    w.Campanha.concluirCapitulo("cap01");
    w.JOGO.state.capitulo = null;
    if (w.JOGO.state.kit.indexOf("Caderno de bancada") < 0) w.JOGO.state.kit.push("Caderno de bancada");
    w.JOGO.save();
    w.Campanha.epilogo({
      venceu: true,
      alternativa: "Rennert autoriza a oficina de ensaios: a máquina de flexão rotativa sai do canto, entram a de carga axial e a de torção, e o corpo de prova com entalhe vira item de programa. A ferrovia deixa de trocar eixo por quilometragem e passa a especificar quantos ciclos, e em que tensão, o eixo tem de suportar. O medidor de flecha continua rodando com os vagões, agora com a calibração refeita a cada montagem.",
      real: "Na nossa linha do tempo foi assim mesmo, e o nome do Obermaschinenmeister daquela ferrovia é August Wöhler. Já em 1858 e 1860 ele mediu as cargas de serviço de eixos de vagão com medidores de flecha que ele mesmo projetou, ao longo de 22 000 km entre Breslau e Berlim e entre Frankfurt an der Oder e Berlim, guardando só a maior flecha de cada viagem numa placa de zinco e calibrando o aparelho com um dinamômetro preso aos aros das rodas; comparando a força medida com a da carga estática chegou ao fator de 1,33. A partir de 1860 publicou os ensaios de fadiga, e como a máquina de flexão rotativa que projetou e construiu girava em frequência muito baixa, projetou outras, de carga axial e de torção, para corpos entalhados e sem entalhe. No relatório final de 1870 estão as chamadas leis de Wöhler: o material pode ser levado à falha por muitas repetições de tensões todas menores que a resistência estática, e o que decide é a AMPLITUDE de tensão. Ele mostrou os resultados em TABELAS; quem as traçou como curvas foi o sucessor dele, Spangenberg, e o nome curva de Wöhler só se firma a partir de 1936. Em 1867 a revista inglesa Engineering comentou os aparelhos que ele expôs na feira mundial de Paris.",
      refs: ["SCHÜTZ, W. (1996), A history of fatigue, Eng. Fracture Mechanics 54(2):263-300",
             "ZENNER; HINKELMANN (2019), August Wöhler, founder of fatigue strength research, Steel Construction 12(2)",
             "Referências da Aula 01 do pack"]
    }, function () { w.Campanha.voltarDaEpoca(1860); });
  }

  function perder() {
    w.Campanha.epilogo({
      venceu: false,
      alternativa: "",
      real: "LINHA ALTERNATIVA: Rennert manda arquivar o pedido. As placas de zinco continuam na gaveta como curiosidade, a máquina de flexão vira sucata de canto e a ferrovia segue trocando eixo por quilometragem e fornecedor por desconfiança. Sem ensaio, ninguém descobre que o que mata o eixo é a AMPLITUDE repetida, e não a carga máxima; sem entalhe no programa, ninguém liga a fratura à mudança de seção. O critério de projeto continua sendo a resistência estática com um fator de segurança escolhido no olho. O QUE DE FATO ACONTECEU: a oficina foi financiada. Entre 1858 e 1870, na ferrovia Niederschlesisch-Märkische, August Wöhler mediu as cargas de serviço com medidores de flecha próprios ao longo de 22 000 km, calibrou-os com dinamômetro preso aos aros, achou o fator de 1,33 e levou corpos de prova à fratura contando ciclos, em máquinas de flexão rotativa, de carga axial e de torção. O relatório de 1870 fundou a fadiga como disciplina. Você sabia, e saber não bastou: conhecimento só evita dado errado quando vira decisão de quem decide.",
      refs: ["SCHÜTZ, W. (1996), Eng. Fracture Mechanics 54(2):263-300",
             "ZENNER; HINKELMANN (2019), Steel Construction 12(2)"]
    }, function () {
      w.Dialogo.comunicador("Trago você de volta ao começo da manhã, a janela ainda está aberta. Agora você sabe QUAIS objeções ele levanta: fornecedor, cristalização e custo. Use a evidência que responde a cada uma, e guarde a máquina para o custo.",
        function () { decisao(); });
    });
  }

  w.Campanha.registrar({
    id: "cap01", aula: 1,
    titulo: "Capítulo 1: os eixos que partiam sem aviso",
    epoca: "Oficina ferroviária prussiana · 1860",
    iniciar: iniciar
  });
})(window);
