/* ============================================================
   Chrono Falha — conteudo_prologo.js
   Prólogo/tutorial no LabFalhas: o caso do eixo do ventilador.
   Ensina: andar, examinar, falar, caderno, tabuleiro e a Cena
   da Decisão (com o próprio professor como banca). No fim, a
   revelação da máquina Epoch.
   ============================================================ */
(function (w) {
  "use strict";

  var T = { sprite: "prof", corpo: "A", pele: 2, cabelo: { estilo: 2, cor: 1 }, hijab: false,
            mobilidade: "pe", roupa: "jaleco", oculos: false, barba: true, brinco: false };

  var MAPA = {
    sala: "prologo_lab",
    linhas: [
      "####################",
      "#........##.......Z#",
      "#..qq....##....zz..#",
      "#........pp.......Z#",
      "#..................#",
      "#..mm......c.......#",
      "#..mm..............#",
      "#..........c...ff..#",
      "#..mm..........ff..#",
      "#..mm..............#",
      "#..................#",
      "####################"
    ],
    legenda: {
      ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
      "m": { tile: "mesa", solido: true }, "c": { tile: "console", solido: true },
      "q": { tile: "quadro", solido: true }, "p": { tile: "porta", solido: true },
      "Z": { tile: "maquina", solido: true }, "z": { tile: "maquina", solido: true },
      "f": { tile: "ferrugem", solido: true }
    },
    pontos: [
      { x: 15, y: 6, id: "exaustor", rotulo: "Ventilador quebrado" },
      { x: 4, y: 5, id: "bancada", rotulo: "Bancada de análise" },
      { x: 11, y: 5, id: "registro", rotulo: "Registro de manutenção" }
    ],
    npcs: [
      { x: 6, y: 4, id: "prof", nome: "Prof. Leonardo", avatar: T, arte: "prof", dir: 0 }
    ]
  };

  var EV = {
    marcas: { id: "ev_marcas_praia", nome: "Marcas de praia no eixo", aula: 1,
      conceito: "Fadiga progressiva, a fratura tem história",
      texto: "A superfície da fratura tem anéis concêntricos, marcas de praia. Isso não nasce num estalo: a trinca cresceu ciclo a ciclo, por semanas." },
    chaveta: { id: "ev_chaveta", nome: "Rasgo de chaveta com canto vivo", aula: 1,
      conceito: "Concentrador de tensão",
      texto: "As marcas de praia convergem para o canto do rasgo de chaveta, usinado vivo, sem raio. Todo canto vivo concentra tensão: a trinca nasceu ali." },
    manut: { id: "ev_manutencao", nome: "Registro: vibração ignorada", aula: 1,
      conceito: "Causa-raiz organizacional",
      texto: "O log do ventilador registra vibração crescente há 3 semanas, com a anotação \"acompanhar\". Ninguém acompanhou. A informação existia." }
  };

  function falas(seq, cb) { w.Dialogo.falar(seq, cb); }

  var estado = null;

  function iniciar() {
    estado = { coletadas: 0, laudo: false };
    w.JOGO.state.capitulo = "prologo";
    w.JOGO.save();
    w.JOGO.trocarCena("prologo_lab");
  }

  /* ---------- orientação (ver campanha.js/orientacao) ----------
     O prólogo é a primeira tela jogável do curso: se aqui o aluno não entender
     o laço "examine ▼ · fale com quem tem 💬 · leve o caso a quem decide", ele
     não entende em capítulo nenhum. Aqui a banca é o próprio professor. */
  var EV_DE = { exaustor: "ev_marcas_praia", bancada: "ev_chaveta",
                registro: "ev_manutencao" };
  var objetivo = w.Campanha.orientacao({
    total: 3,
    feitas: function () {
      var c = w.JOGO.state.caderno, n = 0, k;
      for (k in EV_DE) if (c.indexOf(EV_DE[k]) >= 0) n++;
      return n;
    },
    daEv: function (id) { return !!EV_DE[id]; },
    temEv: function (id) { return w.Investigacao.tem(EV_DE[id]); },
    porta: function () { return false; },
    decisor: "prof",
    nomeDecisor: "Prof. Leonardo",
    laudoPronto: function () { return !!(estado && estado.laudo); }
  });

  var cena = w.Campanha.cenaMapa({
    mapa: MAPA,
    spawn: { x: 10, y: 9 },
    local: "🏛️ LabFalhas · o caso do eixo do ventilador",
    objetivo: objetivo,
    luz: { cor: "#cdd9ff", alpha: 0.10 },
    musica: "lab",
    aoEntrar: function () {
      falas([
        { quem: "prof", humor: "neutro", texto: "Antes de qualquer viagem, uma investigação de verdade, aqui e agora. O ventilador do laboratório parou ontem: o eixo partiu em dois." },
        { quem: "prof", humor: "neutro", texto: "Protocolo do quadro: observar, coletar evidência, montar o caso, e então convencer quem decide. Toque nos marcadores dourados ▼ para examinar, e fale com quem tiver balão 💬. Comece pelo ventilador, ali na direita." },
        { quem: "prof", humor: "feliz", texto: "Ah, e toque em MIM quando tiver as três evidências. Eu serei a sua banca." }
      ]);
    },
    aoInteragir: function (alvo) {
      if (alvo.tipo === "ponto") return ponto(alvo.obj);
      if (alvo.tipo === "npc" && alvo.obj.id === "prof") return professor();
    }
  });
  w.JOGO.registrarCena("prologo_lab", cena);

  function ponto(p) {
    if (p.id === "exaustor") {
      falas([
        { quem: "perito", texto: "O eixo partiu rente ao cubo do rotor. A superfície da fratura não é rugosa nem esticada... tem anéis, como ondas paradas." }
      ], function () {
        if (w.Investigacao.coletar(EV.marcas)) {
          estado.coletadas++;
          w.Dialogo.comunicador("Anéis concêntricos são marcas de praia: assinatura de FADIGA. A Aula 01 chama isso de ler o modo antes de chutar a causa. Leve um pedaço do eixo à bancada.");
          p.coletado = true;
        }
      });
    }
    if (p.id === "bancada") {
      if (!w.Investigacao.tem("ev_marcas_praia")) {
        falas([{ quem: "perito", texto: "A bancada está pronta, mas eu ainda não trouxe nada para analisar. Melhor examinar o ventilador primeiro." }]);
        return;
      }
      falas([
        { quem: "perito", texto: "Na lupa, as marcas de praia convergem todas para o mesmo lugar: o rasgo de chaveta. E o rasgo... foi usinado com canto vivo, sem raio nenhum." }
      ], function () {
        if (w.Investigacao.coletar(EV.chaveta)) {
          estado.coletadas++;
          w.Dialogo.comunicador("Canto vivo é concentrador de tensão: a tensão local multiplica e a trinca nasce ali. Um raio de alguns milímetros teria mudado essa história.");
          p.coletado = true;
        }
      });
    }
    if (p.id === "registro") {
      falas([
        { quem: "perito", texto: "O registro de manutenção do ventilador... \"vibração acima do usual\", três semanas atrás. Alguém escreveu \"acompanhar\" e nunca mais voltou." }
      ], function () {
        if (w.Investigacao.coletar(EV.manut)) {
          estado.coletadas++;
          w.Dialogo.comunicador("Guarde isso: a informação EXISTIA. Quase sempre existe. O que falta é alguém transformar informação em decisão. Esse é o tema da minha máquina... depois eu explico.");
          p.coletado = true;
        }
      });
    }
  }

  function professor() {
    var n = w.JOGO.state.caderno.filter(function (id) {
      return ["ev_marcas_praia", "ev_chaveta", "ev_manutencao"].indexOf(id) >= 0;
    }).length;
    if (n < 3) {
      falas([{ quem: "prof", humor: "pensativo", texto: "Você tem " + n + " de 3 evidências. Ventilador, bancada e registro de manutenção. Investigação incompleta convence ninguém." }]);
      return;
    }
    if (!estado.laudo) {
      falas([
        { quem: "prof", humor: "pensativo", texto: "Três evidências. Agora feche o laudo: qual é o MODO, qual é o MECANISMO, qual é a CAUSA-RAIZ. A tríade da Aula 01. Sem ela, todo conserto é chute." }
      ], function () { tabuleiro(); });
      return;
    }
    decisao();
  }

  function tabuleiro() {
    w.Investigacao.tabuleiro({
      modo: ["Eixo partido em dois durante o serviço",
             "Sobreaquecimento do mancal",
             "Desgaste do acoplamento"],
      mecanismo: ["Sobrecarga súbita por travamento do rotor",
                  "Fadiga nucleada no rasgo de chaveta",
                  "Corrosão sob tensão no aço do eixo"],
      causa: ["Material fora de especificação",
              "Canto vivo no rasgo + vibração ignorada por 3 semanas",
              "Operador excedeu a rotação nominal"],
      corretas: { modo: 0, mecanismo: 1, causa: 1 }
    }, function () {
      estado.laudo = true;
      falas([
        { quem: "prof", humor: "empolgado", texto: "Laudo fechado. Agora a parte que os livros não treinam: me convença. Eu sou o chefe de manutenção cético; você tem o caderno. Vamos." }
      ], function () { decisao(); });
    });
  }

  function decisao() {
    w.Decisao.iniciar({
      decisor: { nome: "Prof. Leonardo (como banca)", cargo: "chefe de manutenção cético",
                 retrato: (w.ProfArte && w.ProfArte.retrato("pensativo")) || w.Sprites.RETRATO_PROF.src },
      evidencias: ["ev_marcas_praia", "ev_chaveta", "ev_manutencao"],
      alvo: 100, credibilidade: 3,
      objecoes: [
        { id: "o1",
          texto: "Eixo quebra quando alguém força a máquina. Foi sobrecarga: troca o eixo e liga de novo.",
          errado: "Essa evidência não desmonta a tese da sobrecarga. Qual delas mostra que a fratura tem HISTÓRIA?",
          respostas: [{ evid: "ev_marcas_praia", ganho: 50,
            reacao: "Marcas de praia... a trinca cresceu por semanas. Sobrecarga súbita não desenha anéis. Continue." }] },
        { id: "o2",
          texto: "Está bem, fadiga. Mas então é só trocar o eixo por um novo, igual, e o problema some.",
          errado: "Trocar a peça repete a história. Qual evidência mostra que o problema volta?",
          respostas: [{ evid: "ev_chaveta", ganho: 30,
            reacao: "O canto vivo continua no desenho... o eixo novo morre do mesmo jeito." },
            { evid: "ev_manutencao", ganho: 30,
              reacao: "E a vibração avisou por 3 semanas sem ninguém agir. Peça nova não conserta processo." }] }
      ],
      aoVencer: function () { final(); },
      aoPerder: function () {
        falas([
          { quem: "prof", humor: "triste", texto: "Quase. Convencer é uma habilidade, e ela se treina errando. Respire e vamos de novo, as evidências continuam no seu caderno." }
        ], function () { decisao(); });
      }
    });
  }

  function final() {
    w.Campanha.concluirCapitulo("prologo");
    w.JOGO.state.capitulo = null;
    if (w.JOGO.state.kit.indexOf("Lupa de fractografia") < 0) w.JOGO.state.kit.push("Lupa de fractografia");
    w.JOGO.save();
    falas([
      { quem: "prof", humor: "feliz", texto: "Aprovado. Modo, mecanismo, causa-raiz, e a coragem de sustentar o laudo na frente de gente cética. É disso que o projeto precisa." },
      { quem: "prof", humor: "empolgado", texto: "Agora posso contar. Aquela máquina no canto é a EPOCH. Eu a criei para solucionar as análises de falhas ao longo da história, e ela funciona." }
    ], function () {
      /* a revelação da máquina merece a arte grande da oficina */
      w.Campanha.ilustracao({
        titulo: "A EPOCH",
        src: (w.ProfArte && w.ProfArte.CENAS.oficina) || "",
        texto: "Anos de bancada: engrenagens, um mostrador que não marca a hora e sim a <b>época</b>, " +
               "e a janela azul que se abre 48 horas antes de um desastre. Poucos sabem que ela existe.",
        botao: "Ouvir as regras ▶"
      }, function () {
        falas([
          { quem: "prof", humor: "neutro", texto: "Ela projeta você numa janela de 48 horas antes de um grande desastre. Regra dura: você não age pelas pessoas de lá. Nada de sabotar máquina ou bloquear ponte. Você OBSERVA, INVESTIGA e CONVENCE quem decide." },
          { quem: "prof", humor: "empolgado", texto: "Epoch significa época. Cada missão é uma época da engenharia que ainda pode terminar diferente, se alguém chegar com evidência e for OUVIDO a tempo. Primeira missão no console: uma ponte no estado de Washington, novembro de 1940." },
          { quem: "prof", humor: "feliz", texto: "Teoria antes da viagem: conclua a aula correspondente no app e a missão abre. Bom trabalho, " + ((w.JOGO.state.avatar && w.JOGO.state.avatar.nome) || "perito") + "." }
        ], function () {
          w.JOGO.trocarCena("sala");   // de volta à aula: é lá que a próxima missão é liberada
        });
      });
    });
  }

  w.Campanha.registrar({
    id: "prologo", aula: 0,
    titulo: "Prólogo: o caso do eixo do ventilador",
    epoca: "LabFalhas · LEAP/UFU · hoje",
    iniciar: iniciar
  });
})(window);
