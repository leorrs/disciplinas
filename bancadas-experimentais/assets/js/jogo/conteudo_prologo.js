/* ============================================================
   Chrono Bancada — conteudo_prologo.js
   Prólogo/tutorial no LabBancadas: o tribômetro que mediu o
   coeficiente de atrito errado.
   Ensina: andar, examinar, falar, caderno, o laudo da bancada
   (mede · mente · valida) e a Cena da Decisão. Quem decide aqui
   é o COLEGA de laboratório, que tem o artigo pronto para
   submeter; o professor guia e, no fim, revela a Epoch.

   Sem viagem, sem figura histórica: cena de hoje, elenco
   fictício. A física do erro (célula de carga fora do eixo de
   medição, calibração vencida, repetibilidade confundida com
   exatidão) é a da Aula 01.
   ============================================================ */
(function (w) {
  "use strict";

  /* o professor no mapa usa a arte dedicada (arte: "prof"); este avatar é só
     o retrato de reserva se a arte não carregar */
  var T = { sprite: "prof", corpo: "A", pele: 2, cabelo: { estilo: 2, cor: 1 }, hijab: false,
            mobilidade: "pe", roupa: "jaleco", oculos: false, barba: true, brinco: false };
  /* o colega: mestrando, primeiro artigo, prazo na sexta */
  var RAFA = { sprite: "pb_rafa", corpo: "B", pele: 3, cabelo: { estilo: 8, cor: 0 }, mobilidade: "pe",
               roupa: "jaleco", oculos: true };

  function ret(av) { return w.Sprites.retratoAvatar(av); }
  function rafa(texto) {
    return { quem: { nome: "Rafa", tag: "mestrando do LEAP", retrato: ret(RAFA) }, texto: texto };
  }

  var MAPA = {
    sala: "prologo_lab",
    linhas: [
      "######################",
      "#..Sss..........Sss..#",
      "#....................#",
      "#.Bbb....Bbb....Bbb..#",
      "#....................#",
      "#....................#",
      "#..........cc........#",
      "#....................#",
      "#.Bbb....Bbb.....gg..#",
      "#....................#",
      "#................ZZ..#",
      "######################"
    ],
    legenda: {
      ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
      B: { tile: "chao_lab", solido: true, obj: "bancada" },
      b: { tile: "chao_lab", solido: true },
      S: { tile: "chao_lab", solido: true, obj: "prateleira" },
      s: { tile: "chao_lab", solido: true },
      c: { tile: "console", solido: true },
      g: { tile: "caixote", solido: true },
      Z: { tile: "maquina", solido: true }
    },
    pontos: [
      { x: 2, y: 3, id: "tribometro", rotulo: "Tribômetro pino sobre disco" },
      { x: 3, y: 1, id: "metrologia", rotulo: "Prateleira de padrões" },
      { x: 9, y: 8, id: "caderno", rotulo: "Caderno de ensaio do Rafa" }
    ],
    npcs: [
      { x: 7, y: 5, id: "prof", nome: "Prof. Leonardo", avatar: T, arte: "prof", dir: 0,
        tipo: "pessoa" },
      { x: 16, y: 7, id: "rafa", nome: "Rafa", avatar: RAFA, dir: 0 }
    ]
  };

  var EV = {
    celula: { id: "ev_celula_fora_eixo", nome: "Célula de carga fora do eixo", aula: 1,
      conceito: "Erro sistemático: a bancada erra sempre para o mesmo lado",
      texto: "A célula que lê a força de atrito está aparafusada num rasgo, e o eixo sensível dela não está tangente à pista: faz um ângulo visível com a direção do escorregamento. Ela lê a PROJEÇÃO da força, e projeção é sempre menor. Todo ensaio desta bancada sai baixo, e sai baixo do mesmo jeito." },
    padrao: { id: "ev_calibracao_vencida", nome: "Calibração feita em outra montagem", aula: 1,
      conceito: "Rastreabilidade: sem padrão, o número é um desenho",
      texto: "O certificado da célula é anterior à última desmontagem da bancada, quando o braço foi trocado para o ensaio de esfera. As massas-padrão estão na prateleira, sem uso desde então. E o zero da célula deriva quase dois por cento numa hora de ensaio quente." },
    replicas: { id: "ev_repetibilidade", nome: "Cinco réplicas iguais, dois métodos diferentes", aula: 1,
      conceito: "Repetibilidade não é exatidão",
      texto: "O caderno do Rafa: cinco réplicas do mesmo par, μ = 0,42, dispersão de dois por cento. Duas páginas antes, o MESMO par medido no ensaio alternativo do laboratório vizinho deu 0,55. Réplica derruba o erro aleatório e não toca no sistemático: repetir cinco vezes uma bancada torta dá cinco vezes o mesmo erro." }
  };

  function falas(seq, cb) { w.Dialogo.falar(seq, cb); }

  var estado = null;

  function iniciar() {
    estado = { laudo: false };
    w.JOGO.state.capitulo = "prologo";
    w.JOGO.save();
    w.JOGO.trocarCena("prologo_lab");
  }

  /* ---------- orientação (ver campanha.js/orientacao) ----------
     O prólogo é a primeira tela jogável do curso: se aqui o aluno não entender
     o laço "examine ▼ · fale com quem tem 💬 · leve o laudo a quem decide", ele
     não entende em capítulo nenhum. Aqui quem decide é o COLEGA, não o
     professor: a primeira pessoa que um projetista precisa convencer é quem
     está do lado dele na bancada. */
  var EV_DE = { tribometro: "ev_celula_fora_eixo", metrologia: "ev_calibracao_vencida",
                caderno: "ev_repetibilidade" };
  function coletadas() {
    var c = w.JOGO.state.caderno, n = 0, k;
    for (k in EV_DE) if (c.indexOf(EV_DE[k]) >= 0) n++;
    return n;
  }
  var objetivo = w.Campanha.orientacao({
    total: 3,
    feitas: coletadas,
    daEv: function (id) { return !!EV_DE[id]; },
    temEv: function (id) { return w.Investigacao.tem(EV_DE[id]); },
    porta: function () { return false; },
    decisor: "rafa",
    nomeDecisor: "Rafa",
    laudoPronto: function () { return !!(estado && estado.laudo); }
  });

  var cena = w.Campanha.cenaMapa({
    mapa: MAPA,
    spawn: { x: 11, y: 4 },
    local: "🏛️ LabBancadas · o tribômetro que mediu μ errado",
    objetivo: objetivo,
    luz: { cor: "#cdd9ff", alpha: 0.10 },
    musica: "lab",
    aoEntrar: function () {
      falas([
        { quem: "prof", humor: "neutro", texto: "Antes de qualquer viagem, uma bancada de verdade, aqui e agora. O Rafa mede atrito naquele tribômetro há três meses e vai submeter o artigo na sexta." },
        { quem: "prof", humor: "pensativo", texto: "Ontem o laboratório do lado mediu o mesmo par de materiais por outro caminho e achou outro número. Um dos dois está mentindo, e é bom descobrir qual antes do editor descobrir." },
        { quem: "prof", humor: "neutro", texto: "Protocolo do quadro: observar, coletar evidência, fechar o laudo da bancada e então convencer quem decide. Toque nos marcadores dourados ▼ para examinar, e fale com quem tiver balão 💬." },
        { quem: "prof", humor: "feliz", texto: "Quem decide aqui é o Rafa, não eu. É o nome dele que vai no artigo. Reúna as três evidências e vá falar com ele." }
      ]);
    },
    aoInteragir: function (alvo) {
      if (alvo.tipo === "ponto") return ponto(alvo.obj);
      if (alvo.tipo === "npc" && alvo.obj.id === "prof") return professor();
      if (alvo.tipo === "npc" && alvo.obj.id === "rafa") return colega();
    }
  });
  w.JOGO.registrarCena("prologo_lab", cena);

  function ponto(p) {
    if (p.id === "tribometro") {
      falas([
        { quem: "perito", texto: "O pino desce sobre o disco, o disco gira, e a força de atrito puxa o braço contra uma célula de carga. Só que a célula não está de frente para o movimento: ela está de esguelha, uns quinze graus fora." }
      ], function () {
        if (w.Investigacao.coletar(EV.celula)) {
          p.coletado = true;
          w.Dialogo.comunicador("Fora do eixo, a célula lê a componente da força na direção dela, e não a força. Isso é VIÉS: erro que não se espalha, se desloca. A Aula 01 chama de erro sistemático. Agora vá ver com que padrão essa célula foi calibrada.");
        }
      });
    }
    if (p.id === "metrologia") {
      falas([
        { quem: "perito", texto: "Prateleira de padrões: jogo de massas com certificado, e poeira em cima. O certificado da célula está pendurado ao lado, com data anterior à última desmontagem da bancada." },
        { quem: "perito", texto: "No registro do controlador, o zero da célula caminha quase dois por cento ao longo de uma hora de ensaio, conforme o cabeçote esquenta." }
      ], function () {
        if (w.Investigacao.coletar(EV.padrao)) {
          p.coletado = true;
          w.Dialogo.comunicador("Calibração não é do sensor, é da CADEIA de medição inteira, na montagem em que ela vai medir. Trocou o braço, mudou a cadeia. Sem padrão aplicado no próprio eixo de medição, aquele número é um desenho bem-feito.");
        }
      });
    }
    if (p.id === "caderno") {
      falas([
        { quem: "perito", texto: "Caderno de ensaio, letra caprichada: cinco réplicas, μ = 0,42, dispersão de dois por cento. Duas páginas antes, o mesmo par no ensaio alternativo do laboratório vizinho: 0,55." }
      ], function () {
        if (w.Investigacao.coletar(EV.replicas)) {
          p.coletado = true;
          w.Dialogo.comunicador("Guarde essa dobradinha: cinco réplicas apertadas e dois métodos discordantes. Réplica mede o RUÍDO da bancada, nunca o viés dela. Método independente é o que pega viés, e foi o que pegou.");
        }
      });
    }
  }

  function professor() {
    var n = coletadas();
    if (n < 3) {
      falas([
        { quem: "prof", humor: "pensativo", texto: "Você tem " + n + " de 3. Tribômetro, prateleira de padrões e o caderno de ensaio do Rafa. Eu não vou dar a resposta: a bancada dá, se você olhar." }
      ]);
      return;
    }
    falas([
      { quem: "prof", humor: "empolgado", texto: "As três. Então vá lá. E lembre: o Rafa não é teimoso, ele é o dono do prazo. Argumento que não cabe no calendário dele não convence ninguém." }
    ]);
  }

  function colega() {
    var n = coletadas();
    if (n < 3) {
      falas([
        rafa("Oi. Se veio dizer que a minha medida está errada, entre na fila: o revisor 2 vai dizer isso de graça em três meses."),
        rafa("Você tem " + n + " de 3 anotações no caderno. Traga a bancada inteira, não um palpite. Eu submeto sexta.")
      ]);
      return;
    }
    if (!estado.laudo) {
      falas([
        rafa("Três evidências. Está bem, você tem a minha atenção até o café esfriar."),
        rafa("Mas organize isso do jeito que o professor cobra: o que a minha bancada MEDE, onde ela MENTE e o que a VALIDA. Se a tríade fechar, eu escuto o resto.")
      ], function () { tabuleiro(); });
      return;
    }
    decisao();
  }

  function tabuleiro() {
    w.Investigacao.tabuleiro({
      modo: ["A força tangencial e a força normal no pino, e delas o coeficiente de atrito",
             "A massa perdida pelo pino ao fim do ensaio, pesada na balança analítica do laboratório",
             "A rugosidade da pista antes e depois de cada réplica, medida no rugosímetro da sala ao lado"],
      mecanismo: ["O disco está sujo de resíduo do ensaio anterior, e é por isso que os pontos de atrito dispersam de uma réplica para a outra",
                  "A célula está fora do eixo do movimento e sem calibração na montagem atual: lê uma projeção, e erra sempre para baixo",
                  "O laboratório está quente demais para ensaio de atrito, e o porta-pino dilata ao longo da corrida"],
      causa: ["Aumentar de cinco para vinte réplicas, publicar o desvio-padrão da média e declarar a incerteza como sendo esse desvio",
              "Realinhar a célula, recalibrar com massa-padrão no eixo de medição e refazer o par pelo método independente",
              "Publicar com a incerteza declarada pelo fabricante da célula, que conhece o sensor melhor do que o laboratório"],
      corretas: { modo: 0, mecanismo: 1, causa: 1 }
    }, function () {
      estado.laudo = true;
      falas([
        rafa("...projeção. Quer dizer que a minha bancada é precisa e mentirosa ao mesmo tempo."),
        rafa("Coerente. Mas coerente não escreve o artigo. Me convença de PARAR, que é o que você está pedindo. Eu sou o cético agora. Vamos.")
      ], function () { decisao(); });
    });
  }

  function decisao() {
    w.Decisao.iniciar({
      decisor: { nome: "Rafa", cargo: "mestrando, autor do artigo",
                 retrato: ret(RAFA).toDataURL() },
      evidencias: ["ev_celula_fora_eixo", "ev_calibracao_vencida", "ev_repetibilidade"],
      alvo: 100, credibilidade: 3,
      objecoes: [
        { id: "o1",
          texto: "Eu repeti cinco vezes e deu sempre o mesmo, com dois por cento de dispersão. Dado repetível é dado bom. Você quer que eu jogue três meses fora por causa de um parafuso?",
          errado: "Repetição não é o argumento; ela é justamente o que engana aqui. Qual evidência mostra um MECANISMO que desloca todas as cinco medidas juntas?",
          respostas: [{ evid: "ev_celula_fora_eixo", ganho: 50,
            reacao: "Se a célula lê a projeção, as cinco réplicas caem juntas para o mesmo lado... e a dispersão pequena não me protege de nada. Continue." }] },
        { id: "o2",
          texto: "Está bem, mas a célula veio calibrada de fábrica, com certificado. E o meu prazo é sexta. Publico com a incerteza do fabricante e sigo.",
          errado: "Certificado de fábrica e prazo são duas objeções diferentes, e as duas têm resposta no seu caderno.",
          respostas: [
            { evid: "ev_calibracao_vencida", ganho: 30,
              reacao: "O certificado é de antes de eu trocar o braço... eu mesmo troquei. O papel calibra o sensor, não a minha montagem." },
            { evid: "ev_repetibilidade", ganho: 30,
              reacao: "E o 0,55 do laboratório do lado. Se eu publicar 0,42 e alguém repetir por outro método, quem explica a diferença sou eu. Está bem. Eu paro." }
          ] }
      ],
      aoVencer: function () { final(); },
      aoPerder: function () {
        falas([
          { quem: "prof", humor: "triste", texto: "Quase. Convencer é habilidade de projeto, e se treina errando. Respire: as evidências continuam no seu caderno, e agora você sabe quais objeções ele levanta." }
        ], function () { decisao(); });
      }
    });
  }

  function final() {
    w.Campanha.concluirCapitulo("prologo");
    w.JOGO.state.capitulo = null;
    if (w.JOGO.state.kit.indexOf("Trena e esquadro de alinhamento") < 0) {
      w.JOGO.state.kit.push("Trena e esquadro de alinhamento");
    }
    w.JOGO.save();
    falas([
      rafa("Vou realinhar hoje, calibrar amanhã com as massas e refazer as cinco. Se der 0,55, o artigo melhora. Se der 0,42, eu tenho como provar. Obrigado."),
      { quem: "prof", humor: "feliz", texto: "Aprovado. O que a bancada mede, onde ela mente, o que a valida, e a coragem de sustentar isso na frente de quem tem prazo. É disso que o projeto precisa." },
      { quem: "prof", humor: "empolgado", texto: "Agora posso contar. Aquela máquina no canto é a EPOCH. Eu a criei para impedir as falhas da história, e ela funciona. Só que ela ganhou uma segunda missão." }
    ], function () {
      /* a revelação da máquina merece a arte grande da oficina */
      w.Campanha.ilustracao({
        titulo: "A EPOCH",
        src: (w.ProfArte && w.ProfArte.CENAS.oficina) || "",
        texto: "Anos de bancada: engrenagens, um mostrador que não marca a hora e sim a <b>época</b>, " +
               "e a janela azul que se abre dias antes de um dado errado virar decisão. Poucos sabem que ela existe.",
        botao: "Ouvir as regras ▶"
      }, function () {
        falas([
          { quem: "prof", humor: "neutro", texto: "A segunda missão chama-se AS BANCADAS QUE MENTIRAM. Ela abre uma janela no instante em que uma bancada foi mal projetada, mal montada ou mal lida, e ainda dá tempo de alguém decidir diferente." },
          { quem: "prof", humor: "neutro", texto: "Regra dura, e não é minha, é da linha do tempo: você não age pelas pessoas de lá. Nada de apertar parafuso alheio. Você OBSERVA, INVESTIGA e CONVENCE quem decide. Conhecimento só evita dado errado quando vira decisão de quem decide." },
          { quem: "prof", humor: "empolgado", texto: "Epoch quer dizer época. Primeira missão no console: uma oficina de ferrovia na Prússia, ano de 1860, onde os eixos partem em serviço e ninguém sabe por quê." },
          { quem: "prof", humor: "feliz", texto: "Teoria antes da viagem: conclua a aula correspondente no aplicativo e a missão abre. Bom trabalho, " + ((w.JOGO.state.avatar && w.JOGO.state.avatar.nome) || "projetista") + "." }
        ], function () {
          w.JOGO.trocarCena("sala");   // de volta à aula: é lá que a próxima missão é liberada
        });
      });
    });
  }

  w.Campanha.registrar({
    id: "prologo", aula: 0,
    titulo: "Prólogo: o tribômetro que mediu μ errado",
    epoca: "LabBancadas · LEAP/UFU · hoje",
    iniciar: iniciar
  });
})(window);
