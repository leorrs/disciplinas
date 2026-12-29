/* ============================================================
   Chrono Falha — conteudo_cap01.js
   Capítulo 1 (Aula 01): Tacoma Narrows, 6 de novembro de 1940.
   Missão: convencer a autoridade da ponte a FECHAR o tráfego e
   aceitar o estudo aerodinâmico, antes do colapso de 7/11/1940.
   NPCs da época são fictícios representativos; fatos e datas do
   epílogo são reais (refs da Aula 01).
   ============================================================ */
(function (w) {
  "use strict";

  /* ---------- elenco (fictício representativo) ---------- */
  var OPAL = { sprite: "af_opal", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 3 }, mobilidade: "pe", roupa: "uniforme", brinco: true };
  var VERN = { sprite: "af_vern", corpo: "A", pele: 2, cabelo: { estilo: 2, cor: 6 }, mobilidade: "pe", roupa: "terno", barba: true };
  var RUTH = { sprite: "af_ruth", corpo: "B", pele: 4, cabelo: { estilo: 4, cor: 0 }, mobilidade: "pe", roupa: "vestido", oculos: true };
  var HALE = { sprite: "af_duncan_hale", corpo: "A", pele: 0, cabelo: { estilo: 2, cor: 5 }, mobilidade: "pe", roupa: "terno", oculos: true };

  function ret(av) { return w.Sprites.retratoAvatar(av); }

  /* ---------- evidências ---------- */
  /* ---------- bancadas de análise (bancada.js), abertas depois das falas ---------- */
  var BANCADAS = {
    torcional: {
      ev: "ev_torcional", titulo: "Ritmo ou forma?", conceito: "Ressonância e vibração autoexcitada", aviso: "Curva do exemplo da Aula 01, com amortecimento de 2%.", refs: ["Aula 01"],
      etapas: [
        { tipo: "regua", varia: { instrucao: "Outra estrutura aguenta só 2 vezes o movimento. Abaixo do ritmo natural, qual é o maior ritmo seguro?", pista: "ande devagar: a curva cruza a linha de 2 antes do pico.", aceita: [0.695, 0.705], alvo: 0.7, linha: [2, "2 vezes"], antes: "Está seguro, mas dá para subir um pouco mais.", depois: "O movimento já passou de 2 vezes, ou você está do outro lado do pico.", certo: "0,70 do ritmo natural. A ressonância começa a pesar bem antes do pico." }, instrucao: "Uma força empurra a estrutura num ritmo. Ache o ritmo em que o movimento é maior.",
          pista: "compare o ritmo da força com o ritmo natural da estrutura.", rotulo: "Ritmo da força ÷ ritmo natural", un: "", min: 0.5, max: 1.5, passo: 0.01, inicio: 0.6, casas: 2, aceita: [0.995, 1.005], alvo: 1,
          leitura: function (r) { return "razão " + w.Bancada.num(r, 2) + " → movimento " + w.Bancada.num(1 / Math.sqrt(Math.pow(1 - r * r, 2) + Math.pow(0.04 * r, 2)), 2) + " vezes maior"; },
          desenhar: function (r) { return w.Bancada.grafico({ x: [0.5, 1.5], y: [0, 30], mx: [0.5, 0.75, 1, 1.25, 1.5], my: [0, 10, 20, 30], cx: 2, ex: "ritmo da força ÷ ritmo natural", ey: "amplificação",
            f: function (v) { return 1 / Math.sqrt(Math.pow(1 - v * v, 2) + Math.pow(0.04 * v, 2)); }, v: r, alt: "Amplificação por razão de frequências", leitura: this.leitura(r) }); },
          retorno: function (r) { return r < 1 ? "A força ainda é lenta demais. Acelere." : "Passou do pico. Volte."; },
          certo: function () { return "No ritmo natural, o movimento é 25 vezes o deslocamento que a mesma força, constante, causaria. Isso é ressonância, e ela pede uma força nesse ritmo."; } },
        { tipo: "escolher", instrucao: "Hoje o vento é forte e quase constante, e a torção cresce a cada volta. O que explica isso?",
          pista: "quando a ponte torce mais, o que acontece com a força do vento sobre ela?",
          opcoes: [
            { t: "Ressonância com as rajadas", retorno: "Ressonância pede uma força que chega no ritmo certo. Este vento é quase constante." },
            { t: "Flutter: ao torcer, a ponte tira energia do vento", certo: true, retorno: "Isso. A torção muda a força do vento, e o movimento cresce a cada ciclo. É autoexcitado." },
            { t: "Redemoinhos soltos no ritmo da ponte", retorno: "Eles explicam balanços pequenos e limitados. Aqui o movimento alimenta a si mesmo e só cresce." }
          ] }
      ],
      registro: function () { return "Vento quase constante e torção que alimenta a si mesma: flutter, e não ressonância comum."; }
    }
  };
  if (w.Investigacao) w.Investigacao.registrarBancadas("cap01", BANCADAS);

  var EV = {
    registro: { id: "ev_registro_oscila", nome: "Registro: ela balança desde julho", aula: 1,
      conceito: "Modo de falha ≠ mecanismo",
      texto: "O mural do pedágio guarda recortes: desde a inauguração, em julho, o tabuleiro ondula tanto que a ponte virou atração, \"Galloping Gertie\". Ondular é o MODO; ninguém aqui sabe dizer o MECANISMO." },
    perfil: { id: "ev_perfil_H", nome: "Tabuleiro em H de chapa cheia", aula: 1,
      conceito: "Causa de projeto: seção sem estudo aerodinâmico",
      texto: "Vista lateral: as vigas de alma cheia formam um H fechado, uma vela contínua ao vento. Esbelto, elegante, barato... e nunca ensaiado num túnel de vento." },
    torcional: { id: "ev_torcional", nome: "Hoje o movimento virou TORÇÃO", aula: 1,
      conceito: "Flutter aeroelástico, autoexcitado",
      texto: "Com vento de uns 68 km/h, o vão parou de ondular para cima e para baixo: agora TORCE, um lado sobe enquanto o outro desce, e a amplitude cresce sozinha. Isso é novo, e está piorando." },
    amortec: { id: "ev_amortecedores", nome: "Tirantes instalados... e rompidos", aula: 1,
      conceito: "Tratar sintoma não remove a causa",
      texto: "Já instalaram cabos e amortecedores para \"segurar\" o balanço. Alguns romperam, outros afrouxaram. Trataram o sintoma; a causa continua lá, no desenho." },
    estudo: { id: "ev_estudo", nome: "O estudo engavetado", aula: 1,
      conceito: "A informação existia",
      texto: "No arquivo da autoridade: proposta de um consultor para ensaiar a seção em túnel de vento e instalar defletores aerodinâmicos. Carimbo: \"aguardando verba\". A informação EXISTIA." },
    pedagio: { id: "ev_pedagio", nome: "Relato do pedágio: motoristas enjoando", aula: 1,
      conceito: "Risco iminente a usuários",
      texto: "Opal, do pedágio: \"hoje teve motorista que atravessou branco feito papel, e um caminhão quase tombou na torção. Eu não deixaria minha família cruzar\"." }
  };

  /* ---------- mapas ---------- */
  var MAPA_EXT = {
    sala: "cap01_ext",
    linhas: [
      "GGGGGGGGAAGGGGGGGGGGGGGGGGGGGG",
      "GGGGGGGGAAGGGGGGGGGGGGGGGGGGGG",
      "GGqGGGGGAAGGGGGGGGGGGGGGGGGGGG",
      "GGGGGGGGAAGGGGGGGGGGGGGGGGGGGG",
      "WWWWWWWWAAWWWWWWWWWWWWWWWTWWWW",
      "WWWWWWWWAAWWWWWWWWWWWWWWWTWWWW",
      /* A torre é sólida sobre a ÁGUA (linhas 4-5 e 8-9) e ABERTA no
         tabuleiro: numa ponte pênsil a pista passa entre as pernas da
         torre, pelo portal. Era `T` também aqui, e isso fechava o
         único caminho até o escritório da outra cabeceira: o aluno
         reunia as seis evidências e não tinha como entregar o caso. */
      "ccccccccPPccccccccccccccccccpc",
      "ccccccccPPccccccccccccccccccpc",
      "WWWWWWWWAAWWWWWWWWWWWWWWWTWWWW",
      "WWWWWWWWAAWWWWWWWWWWWWWWWTWWWW",
      "GGGGGGGGAAGGGGGGGGGGGGGGGGGGGG",
      "GGmGGGGGAAGGGGGGGGGGGGGGGGGGGG",
      "GGGGGGGGAAGGGGGGGGGGGGGGGGGGGG",
      "GGGGGGGGAAGGGGGGGGGGGGGGGGGGGG"
    ],
    legenda: {
      G: { tile: "grama" }, A: { tile: "asfalto" },
      W: { tile: "mar", solido: true },
      P: { tile: "ponte_pista_piso" }, c: { tile: "ponte_pista_piso" },
      T: { tile: "torre", solido: true },
      q: { tile: "quadro", solido: true }, m: { tile: "mesa", solido: true },
      p: { tile: "porta", solido: true }
    },
    pontos: [
      { x: 2, y: 2, id: "registro", rotulo: "Mural do pedágio" },
      { x: 2, y: 11, id: "mirante", rotulo: "Mirante: vista da seção" },
      { x: 14, y: 6, id: "torcional", rotulo: "Meio do vão" },
      { x: 20, y: 7, id: "amortec", rotulo: "Tirantes rompidos" },
      { x: 28, y: 6, id: "porta_esc", rotulo: "Escritório da autoridade" }
    ],
    npcs: [
      { x: 4, y: 3, id: "opal", nome: "Opal", avatar: OPAL, dir: 0 },
      { x: 6, y: 10, id: "vern", nome: "Vern", avatar: VERN, dir: 0 },
      { x: 4, y: 12, id: "ruth", nome: "Ruth", avatar: RUTH, dir: 0 }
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
      ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
      m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
      g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
    },
    pontos: [
      { x: 8, y: 4, id: "arquivo", rotulo: "Arquivo da autoridade" },
      { x: 5, y: 6, id: "porta_ext", rotulo: "Voltar à ponte" }
    ],
    npcs: [
      { x: 4, y: 2, id: "hale", nome: "Eng. Duncan Hale", avatar: HALE, dir: 0 }
    ]
  };

  var TODAS = ["ev_registro_oscila", "ev_perfil_H", "ev_torcional",
               "ev_amortecedores", "ev_estudo", "ev_pedagio"];
  function coletadas() {
    return w.JOGO.state.caderno.filter(function (id) { return TODAS.indexOf(id) >= 0; }).length;
  }


  /* ---------- orientação (marcadores por função + linha de objetivo) ----------
     Este capítulo é do piloto, escrito à mão, e por isso não herdava nada do
     motor declarativo: quatro triângulos dourados iguais, a passagem para o
     escritório com o MESMO triângulo, e a Opal, que guarda a sexta evidência,
     sem marcador nenhum, indistinguível de figurante. */
  var EV_DE = { registro: "ev_registro_oscila", mirante: "ev_perfil_H",
                torcional: "ev_torcional", amortec: "ev_amortecedores",
                arquivo: "ev_estudo", opal: "ev_pedagio" };
  var PORTAS = { porta_esc: 1, porta_ext: 1 };
  var objetivo = w.Campanha.orientacao({
    total: TODAS.length,
    feitas: coletadas,
    daEv: function (id) { return !!EV_DE[id]; },
    temEv: function (id) { return w.Investigacao.tem(EV_DE[id]); },
    porta: function (id) { return !!PORTAS[id]; },
    decisor: "hale",
    nomeDecisor: "Eng. Duncan Hale",
    laudoPronto: function () { return !!w.JOGO.state.flags.cap01_laudo; }
  });

  /* ---------- cartão de época + início ---------- */
  function iniciar() {
    w.JOGO.state.capitulo = "cap01"; w.JOGO.save();
    if (w.AudioJ) w.AudioJ.bleep("viagem");
    w.JOGO.ui.menu(
      '<div style="max-width:560px">' +
      '<div class="portal-ct"></div>' +
      '<p class="muted">O Portão do Tempo se abre, a Epoch segura a janela...</p>' +
      '<h2 class="titulo-pixel" style="font-size:1.5em;margin:8px 0">TACOMA, WASHINGTON</h2>' +
      '<p style="color:var(--ink);font-size:1.1em">6 de novembro de 1940 · vento subindo</p>' +
      '<p class="muted" style="margin-top:10px">Missão: a ponte nova do estreito colapsa amanhã de manhã. ' +
      'Ninguém aqui sabe. Você tem 48 horas para investigar e convencer quem decide a fechá-la, com evidência, não com profecia.</p>' +
      '<button class="btn-j" id="ep-entrar" style="margin-top:12px">Entrar em 1940 ▶</button></div>');
    w.document.getElementById("ep-entrar").onclick = function () {
      w.JOGO.ui.fecharMenu();
      w.Viagem.iniciar({ ano: 1940, lugar: "TACOMA NARROWS",
                         detalhe: "6 de novembro · o vento subindo no estreito",
                         destino: "cap01_ext" });
    };
  }

  /* ---------- cena exterior ---------- */
  var cenaExt = w.Campanha.cenaMapa({
    mapa: MAPA_EXT,
    spawn: { x: 9, y: 3 },
    local: "🌉 Tacoma Narrows · 6/11/1940",
    objetivo: objetivo,
    luz: { cor: "#ffd9ae", alpha: 0.16 },
    musica: "epoca",
    antesDeDesenhar: function (ctx, cam, t) {
      ctx.save();
      ctx.translate(0, Math.sin(t * 5) * 2.2);   // a ponte inteira treme
    },
    depoisDeDesenhar: function (ctx, cam, t) {
      ctx.restore();
      // vento: partículas horizontais
      ctx.fillStyle = "rgba(194,202,214,.35)";
      for (var i = 0; i < 14; i++) {
        var px = (t * 260 + i * 137) % (w.JOGO.W + 60) - 30;
        var py = (i * 83) % w.JOGO.H;
        ctx.fillRect(px, py, 14, 1);
      }
    },
    aoEntrar: function () {
      if (!w.JOGO.state.flags.cap01_chegou) {
        w.JOGO.state.flags.cap01_chegou = true; w.JOGO.save();
        w.Dialogo.comunicador([
          "Chegou inteiro? Ótimo. Você está na cabeceira oeste. O vão central é aquele que se mexe no horizonte, e não, não é impressão.",
          "Protocolo: OBSERVE e COLETE. Fale com quem vive a ponte. Quando tiver as 6 evidências desta época, procure o escritório da autoridade, na outra cabeceira."
        ]);
      }
    },
    aoInteragir: function (alvo) {
      if (alvo.tipo === "ponto") return pontoExt(alvo.obj);
      if (alvo.tipo === "npc") return npcExt(alvo.obj);
    }
  });
  w.JOGO.registrarCena("cap01_ext", cenaExt);

  function pontoExt(p) {
    if (p.id === "registro") {
      w.Dialogo.falar([{ quem: "perito", texto: "Recortes de jornal desde julho: \"a ponte que galopa\", \"turistas pagam pedágio para sentir o mar-grosso de concreto\". Quatro meses de aviso pendurado num mural." }],
        function () { if (w.Investigacao.coletar(EV.registro)) { p.coletado = true;
          w.Dialogo.comunicador("Ondular é o MODO, o que se observa. Ainda falta o mecanismo. Continue."); } });
    }
    if (p.id === "mirante") {
      w.Dialogo.falar([{ quem: "perito", texto: "Daqui a seção aparece de perfil: um H fechado de chapa cheia. O vento não passa através, ele EMPURRA e desliza pela chapa como numa asa." }],
        function () { if (w.Investigacao.coletar(EV.perfil)) { p.coletado = true;
          w.Dialogo.comunicador("Anotou bem. Essa seção nunca viu um túnel de vento. Esbeltez e economia venceram o ensaio, causa de PROJETO."); } });
    }
    if (p.id === "torcional") {
      w.Dialogo.falar([{ quem: "perito", texto: "Do meio do vão dá para sentir: não é mais sobe-e-desce. Um lado da pista LEVANTA enquanto o outro AFUNDA, e cada ciclo parece maior que o anterior. O vento nem está tão forte." }],
        function () { w.Investigacao.analisar("cap01_torcional", BANCADAS.torcional, EV.torcional, function () { p.coletado = true;
          w.Dialogo.comunicador("É isso. Movimento torcional CRESCENTE com vento moderado: o escoamento está BOMBEANDO energia no tabuleiro, flutter aeroelástico, amortecimento negativo. Não é ressonância de livro, é pior: é autoexcitado."); }); });
    }
    if (p.id === "amortec") {
      w.Dialogo.falar([{ quem: "perito", texto: "Cabos de contenção e amortecedores presos às longarinas... dois rompidos, um frouxo. Instalaram, romperam, reinstalaram. O balanço sempre volta." }],
        function () { if (w.Investigacao.coletar(EV.amortec)) { p.coletado = true;
          w.Dialogo.comunicador("Clássico: trataram o SINTOMA. A causa mora na forma da seção. Guarde essa: vai derrubar o argumento do \"sempre balançou e nunca caiu\"."); } });
    }
    if (p.id === "porta_esc") {
      w.JOGO.trocarCena("cap01_esc");
    }
  }

  function npcExt(n) {
    if (n.id === "opal") {
      w.Dialogo.falar([
        { quem: { nome: "Opal", tag: "operadora do pedágio", retrato: ret(OPAL) }, texto: "Moço(a), eu vendo bilhete para gente atravessar ISSO. Hoje um caminhoneiro passou aqui de volta, pálido: disse que a pista torceu tanto que ele viu o guard-rail do outro lado descer." },
        { quem: { nome: "Opal", tag: "operadora do pedágio", retrato: ret(OPAL) }, texto: "Turista acha graça. Eu não deixaria minha família cruzar hoje. Anota aí no seu caderno, se isso vale de alguma coisa." }
      ], function () { w.Investigacao.coletar(EV.pedagio); });
    }
    if (n.id === "vern") {
      w.Dialogo.falar([
        { quem: { nome: "Vern", tag: "viajante habitual", retrato: ret(VERN) }, texto: "Atravesso duas vezes por dia a trabalho. No começo era divertido, tipo barco. Hoje enjoei DE VERDADE, e olha que fui da marinha." }
      ]);
    }
    if (n.id === "ruth") {
      w.Dialogo.falar([
        { quem: { nome: "Ruth", tag: "repórter local", retrato: ret(RUTH) }, texto: "Estou aqui pela pauta \"Gertie dança de novo\". Sabe o que ninguém pergunta? POR QUE ela dança. Todo mundo escreve manchete, ninguém escreve a pergunta certa." },
        { quem: { nome: "Ruth", tag: "repórter local", retrato: ret(RUTH) }, texto: "Se você tiver uma resposta com fundamento, me procure amanhã. Se a ponte deixar." }
      ]);
    }
  }

  /* ---------- escritório ---------- */
  var cenaEsc = w.Campanha.cenaMapa({
    mapa: MAPA_ESC,
    spawn: { x: 5, y: 5 },
    local: "🏢 Autoridade da ponte · Tacoma · 6/11/1940",
    objetivo: objetivo,
    luz: { cor: "#ffe4bd", alpha: 0.12 },
    musica: "tensao",
    aoInteragir: function (alvo) {
      if (alvo.tipo === "ponto" && alvo.obj.id === "arquivo") {
        w.Dialogo.falar([{ quem: "perito", texto: "Pasta fina, carimbo \"aguardando verba\": proposta de ensaio em túnel de vento e defletores aerodinâmicos para a seção. Assinada por um consultor de renome, meses atrás." }],
          function () { if (w.Investigacao.coletar(EV.estudo)) { alvo.obj.coletado = true;
            w.Dialogo.comunicador("Aí está: a informação EXISTIA, engavetada por custo. Sua missão nunca foi inventar a resposta, é fazer alguém OUVI-LA."); } });
        return;
      }
      if (alvo.tipo === "ponto" && alvo.obj.id === "porta_ext") {
        w.JOGO.trocarCena("cap01_ext");
        return;
      }
      if (alvo.tipo === "npc" && alvo.obj.id === "hale") return hale();
    }
  });
  w.JOGO.registrarCena("cap01_esc", cenaEsc);

  function hale() {
    var n = coletadas();
    if (n < 6) {
      w.Dialogo.falar([
        { quem: { nome: "Eng. Duncan Hale", tag: "diretor da autoridade da ponte", retrato: ret(HALE) }, texto: "Visita? Se veio reclamar do balanço, entre na fila. Eu administro a ponte mais moderna do país com a imprensa acampada no pedágio." },
        { quem: { nome: "Eng. Duncan Hale", tag: "diretor da autoridade da ponte", retrato: ret(HALE) }, texto: "Você diz que ela cai AMANHÃ? Com " + n + " anotação(ões) no caderno? Volte quando tiver um caso, não um palpite." }
      ]);
      return;
    }
    if (!w.JOGO.state.flags.cap01_laudo) {
      w.Dialogo.falar([
        { quem: { nome: "Eng. Duncan Hale", tag: "diretor da autoridade da ponte", retrato: ret(HALE) }, texto: "Seis evidências. Está bem, você tem dez minutos. Mas organize isso: o que se vê, qual é a física, e de quem é a culpa de fundo. Sem salada." }
      ], function () { tabuleiro(); });
      return;
    }
    decisao();
  }

  function tabuleiro() {
    w.Investigacao.tabuleiro({
      modo: ["Oscilação torcional crescente do tabuleiro",
             "Recalque das fundações das torres",
             "Trincas de fadiga nos cabos principais"],
      mecanismo: ["Ressonância com rajadas periódicas do vento",
                  "Flutter aeroelástico autoexcitado (amortecimento negativo)",
                  "Sobrecarga de tráfego no vão central"],
      causa: ["Aço de qualidade inferior nas longarinas",
              "Tabuleiro em H de chapa cheia aprovado sem ensaio aerodinâmico",
              "Manutenção deficiente dos tirantes"],
      corretas: { modo: 0, mecanismo: 1, causa: 1 }
    }, function () {
      w.JOGO.state.flags.cap01_laudo = true; w.JOGO.save();
      w.Dialogo.falar([
        { quem: { nome: "Eng. Duncan Hale", tag: "diretor da autoridade da ponte", retrato: ret(HALE) }, texto: "Flutter... autoexcitado... Está bem, o laudo é coerente. Mas coerente não paga folha. Me convença do que você QUER que eu faça, e do preço disso." }
      ], function () { decisao(); });
    });
  }

  function decisao() {
    w.Decisao.iniciar({
      decisor: { nome: "Eng. Duncan Hale", cargo: "diretor da autoridade da ponte",
                 retrato: ret(HALE).toDataURL() },
      evidencias: TODAS,          // na mesa, só o que foi achado NESTA época
      alvo: 100, credibilidade: 3,
      objecoes: [
        { id: "o1",
          texto: "Fechar a ponte? Ela é a atração do estado e a ligação da marinha com a península. Fechar é admitir erro em manchete nacional.",
          errado: "Manchete não é argumento técnico. Qual evidência mostra que HOJE é diferente de todos os outros dias?",
          respostas: [{ evid: "ev_torcional", ganho: 35,
            reacao: "Torção... crescente... com vento MODERADO? Isso eu ainda não tinha visto. Continue." }] },
        { id: "o2",
          texto: "Ela balança desde julho e nunca caiu. Instalamos tirantes, amortecedores, tudo o que a técnica recomenda.",
          errado: "Ele acabou de citar os tirantes. Qual evidência responde exatamente a isso?",
          respostas: [{ evid: "ev_amortecedores", ganho: 30,
            reacao: "...que romperam. De novo. Você está dizendo que estamos enxugando gelo, tratando o sintoma." }] },
        { id: "o3",
          texto: "O estudo do consultor custa o orçamento de um ano. Verba não nasce em árvore, e o pedágio é a nossa receita.",
          errado: "Custo se responde com custo e com risco. Há duas evidências que fecham essa conta.",
          respostas: [
            { evid: "ev_estudo", ganho: 25,
              reacao: "Você achou ISSO no meu arquivo? ...Está bem. A recomendação já existia dentro da minha casa." },
            { evid: "ev_pedagio", ganho: 20,
              reacao: "Se um caminhão tombar na torção, o custo é outro, em vidas e em tribunal. A sua testemunha é a minha operadora de pedágio..." }
          ] }
      ],
      aoVencer: vencer,
      aoPerder: perder
    });
  }

  function vencer() {
    w.Campanha.concluirCapitulo("cap01");
    w.JOGO.state.capitulo = null;
    if (w.JOGO.state.kit.indexOf("Binóculo do observador") < 0) w.JOGO.state.kit.push("Binóculo do observador");
    w.JOGO.save();
    w.Campanha.epilogo({
      venceu: true,
      alternativa: "Hale assina o fechamento imediato ao tráfego e contrata o estudo aerodinâmico. Nesta linha, a manhã de 7 de novembro passa com a ponte vazia, monitorada, e a seção recebe defletores antes da reabertura. Ninguém vira notícia.",
      real: "Na nossa linha do tempo, ninguém fechou a ponte. A torção, que o jogo adianta para a véspera, só apareceu na manhã seguinte. Em 7 de novembro de 1940, por volta das 11h, com vento de ~68 km/h, o vão central de 853 m torceu até se romper e caiu no estreito. A única vítima foi Tubby, o cachorro que ficou no carro abandonado do jornalista Leonard Coatsworth. O professor F. B. Farquharson filmou o colapso; o filme virou aula obrigatória. O caso fundou a aerodinâmica de pontes: desde então, seção esbelta só com ensaio em túnel de vento.",
      refs: ["AMMANN; VON KÁRMÁN; WOODRUFF (1941), relatório federal do colapso",
             "BILLAH; SCANLAN (1991), Am. J. Phys. 59:118-124",
             "Referências da Aula 01 do pack"]
    }, function () { w.Campanha.voltarDaEpoca(1940); });
  }

  function perder() {
    w.Campanha.epilogo({
      venceu: false,
      alternativa: "",
      real: "Hale mantém a ponte aberta. Na manhã seguinte, 7 de novembro de 1940, o tabuleiro torce sob vento de ~68 km/h e o vão central despenca no estreito, exatamente como na nossa linha do tempo. Leonard Coatsworth escapa a pé; o cachorro Tubby não. Você sabia, e saber não bastou: conhecimento sem decisão não muda linha do tempo nenhuma. Volte e tente com outras evidências na frente.",
      refs: ["AMMANN; VON KÁRMÁN; WOODRUFF (1941)", "BILLAH; SCANLAN (1991)"]
    }, function () {
      w.Dialogo.comunicador("Trago você de volta a ontem, 6 de novembro, a janela ainda está aberta. Respire: agora você sabe QUAIS objeções ele vai levantar. Use a evidência certa para cada uma.",
        function () { decisao(); });
    });
  }

  w.Campanha.registrar({
    id: "cap01", aula: 1,
    titulo: "Capítulo 1: a ponte que dança",
    epoca: "Tacoma Narrows · novembro de 1940",
    iniciar: iniciar
  });
})(window);
