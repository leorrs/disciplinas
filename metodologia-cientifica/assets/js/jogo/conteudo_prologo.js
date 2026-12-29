/* ============================================================
   Chrono Método — conteudo_prologo.js
   Prólogo/tutorial na Sala do Projeto Epoch: o rascunho vago do
   SUP-3D ("estudar o jateamento"). Ensina: andar, examinar, falar,
   caderno, montagem do caso (pergunta → hipótese → teste) e a Cena
   da Decisão, com o próprio professor como banca. No fim, a
   revelação da máquina Epoch.
   Números do projeto-exemplo: SUP-3D.md (fonte única).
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
      "#..mm......Eee.....#",
      "#..mm..............#",
      "#..........c...gg..#",
      "#..mm..........gg..#",
      "#..mm..............#",
      "#..................#",
      "####################"
    ],
    legenda: {
      ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
      "m": { tile: "mesa", solido: true }, "c": { tile: "console", solido: true },
      "q": { tile: "quadro", solido: true }, "p": { tile: "porta", solido: true },
      "Z": { tile: "maquina", solido: true }, "z": { tile: "maquina", solido: true },
      "E": { tile: "chao_lab", solido: true, obj: "prateleira" },
      "e": { tile: "chao_lab", solido: true },
      "g": { tile: "caixote", solido: true }
    },
    pontos: [
      { x: 3, y: 2, id: "quadro_rascunho", rotulo: "Quadro com o rascunho" },
      { x: 15, y: 7, id: "impressora", rotulo: "Impressão do CSV" },
      { x: 11, y: 5, id: "estante", rotulo: "Estante: a nota da revisão" }
    ],
    npcs: [
      { x: 6, y: 4, id: "prof", nome: "Prof. Leonardo", avatar: T, arte: "prof", dir: 0 }
    ]
  };

  /* as três evidências do prólogo apontam para seções da Aula 01 (é a aula
     que o rascunho do SUP-3D ilustra), como todo capítulo aponta para a sua */
  var EV = {
    pergunta: { id: "ev_pergunta", nome: "A pergunta vaga do quadro", aula: 1,
      conceito: "Problema de pesquisa delimitado", sec: "sec-ciclo", secTitulo: "O ciclo da pesquisa na engenharia",
      texto: "No quadro, à mão: 'ESTUDAR O JATEAMENTO EM PEÇAS IMPRESSAS'. Estudar o quê, medir o quê, comparar com o quê? Não há pergunta, há um tema." },
    grupos: { id: "ev_grupos", nome: "A impressão do CSV: três grupos, oito corpos cada", aula: 1,
      conceito: "Pesquisa explicativa, abordagem quantitativa", sec: "sec-objetivos", secTitulo: "Tipos de pesquisa por objetivos",
      texto: "Uma folha impressa: 24 corpos de prova, três condições de superfície (como-impresso, jateado, usinado), a mesma tensão de 150 MPa e os ciclos até a falha. Dá para comparar grupos e responder a uma pergunta, se houver pergunta." },
    revisao: { id: "ev_revisao", nome: "A nota da revisão: sete fontes e uma lacuna", aula: 1,
      conceito: "Conhecimento disperso: o que já se sabe antes de começar", sec: "sec-conhecimento", secTitulo: "Tipos de conhecimento",
      texto: "Um bilhete na estante: sete fontes sobre fadiga em AlSi10Mg impresso, e a frase 'ninguém quantifica quanto o jateamento recupera'. A lacuna existe, e está escrita." }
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
  var EV_DE = { quadro_rascunho: "ev_pergunta", impressora: "ev_grupos", estante: "ev_revisao" };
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
    local: "🏛️ Sala do Projeto Epoch · o rascunho do SUP-3D",
    objetivo: objetivo,
    luz: { cor: "#cdd9ff", alpha: 0.10 },
    musica: "lab",
    aoEntrar: function () {
      falas([
        { quem: "prof", humor: "neutro", texto: "Antes de qualquer viagem, uma investigação de verdade, aqui e agora. Um colega quer submeter um projeto de pesquisa e me pediu opinião. Está tudo nesta sala: o quadro, a impressão, a estante." },
        { quem: "prof", humor: "neutro", texto: "Protocolo do quadro: pergunte, colete evidência, monte o caso, e então convença quem decide. Toque nos marcadores dourados ▼ para examinar, e fale com quem tiver balão 💬. Comece pelo quadro, ali na esquerda." },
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
    if (p.id === "quadro_rascunho") {
      falas([
        { quem: "perito", texto: "No quadro, em letra apressada: 'ESTUDAR O JATEAMENTO EM PEÇAS IMPRESSAS'. Só isso. Nenhuma pergunta, nenhum número, nenhum grupo de comparação." }
      ], function () {
        if (w.Investigacao.coletar(EV.pergunta)) {
          estado.coletadas++;
          w.Dialogo.comunicador("Tema não é pergunta. A Aula 01 chama isso de fechar o ciclo: observação, problema, hipótese, teste. Sem a pergunta, o resto não tem onde se apoiar. Veja o que a impressora cuspiu, à direita.");
          p.coletado = true;
        }
      });
    }
    if (p.id === "impressora") {
      if (!w.Investigacao.tem("ev_pergunta")) {
        falas([{ quem: "perito", texto: "Uma folha cheia de números. Sem saber qual é a pergunta, esses números são só números. Melhor ler o quadro primeiro." }]);
        return;
      }
      falas([
        { quem: "perito", texto: "A folha: 24 corpos de prova, três condições de superfície, oito em cada, todos a 150 MPa, e os ciclos até a falha. Se a pergunta for 'quanto o jateamento recupera', estes números respondem." }
      ], function () {
        if (w.Investigacao.coletar(EV.grupos)) {
          estado.coletadas++;
          w.Dialogo.comunicador("Três grupos e um número por corpo: isso é desenho explicativo, quantitativo, aplicado. Guarde no caderno. Agora a estante, no meio da sala.");
          p.coletado = true;
        }
      });
    }
    if (p.id === "estante") {
      falas([
        { quem: "perito", texto: "Um bilhete preso na estante: sete fontes sobre fadiga em AlSi10Mg impresso, lidas e fichadas. E a frase, sublinhada: 'ninguém quantifica quanto o jateamento recupera'." }
      ], function () {
        if (w.Investigacao.coletar(EV.revisao)) {
          estado.coletadas++;
          w.Dialogo.comunicador("A informação EXISTIA, dispersa em sete artigos. O que falta é alguém juntar e testar. Esse é o tema da minha máquina... depois eu explico.");
          p.coletado = true;
        }
      });
    }
  }

  function professor() {
    var n = w.JOGO.state.caderno.filter(function (id) {
      return ["ev_pergunta", "ev_grupos", "ev_revisao"].indexOf(id) >= 0;
    }).length;
    if (n < 3) {
      falas([{ quem: "prof", humor: "pensativo", texto: "Você tem " + n + " de 3 evidências. Quadro, impressora e estante. Investigação incompleta convence ninguém." }]);
      return;
    }
    if (!estado.laudo) {
      falas([
        { quem: "prof", humor: "pensativo", texto: "Três evidências. Agora monte o caso: qual é a PERGUNTA, qual é a HIPÓTESE, o que a DERRUBARIA. A tríade da Aula 01. Sem ela, todo projeto é chute." }
      ], function () { tabuleiro(); });
      return;
    }
    decisao();
  }

  function tabuleiro() {
    w.Investigacao.tabuleiro({
      sub: "A tríade da Aula 01: pergunta, hipótese e o teste que pode derrubá-la.",
      niveis: [
        { chave: "pergunta", titulo: "A PERGUNTA", sub: "o que se quer saber",
          opcoes: ["O jateamento é bom para peças impressas?",
                   "O jateamento aumenta a vida em fadiga do AlSi10Mg impresso, e quanto?",
                   "Como fazer suportes mais leves?"],
          correta: 1 },
        { chave: "hipotese", titulo: "A HIPÓTESE", sub: "a resposta arriscada, com número",
          opcoes: ["Corpos jateados duram mais",
                   "Corpos jateados suportam pelo menos 50% mais ciclos que os como-impressos, à mesma tensão",
                   "O jateamento melhora a superfície"],
          correta: 1 },
        { chave: "teste", titulo: "O TESTE", sub: "o que derrubaria a hipótese",
          opcoes: ["Se o ganho ficar abaixo de 50% em ensaios controlados, a hipótese cai",
                   "Se um especialista discordar, a hipótese cai",
                   "A hipótese não pode cair: jateamento sempre ajuda"],
          correta: 0 }
      ],
      erro: "O caso não fecha. A pergunta diz o que medir; a hipótese arrisca um número; o teste diz o que a derrubaria."
    }, function () {
      estado.laudo = true;
      falas([
        { quem: "prof", humor: "empolgado", texto: "Caso montado. Agora a parte que os livros não treinam: me convença. Eu sou o coordenador cético do programa; você tem o caderno. Vamos." }
      ], function () { decisao(); });
    });
  }

  function decisao() {
    w.Decisao.iniciar({
      decisor: { nome: "Prof. Leonardo (como banca)", cargo: "coordenador de programa, cético",
                 retrato: (w.ProfArte && w.ProfArte.retrato("pensativo")) || w.Sprites.RETRATO_PROF.src },
      evidencias: ["ev_pergunta", "ev_grupos", "ev_revisao"],
      alvo: 100, credibilidade: 3,
      objecoes: [
        { id: "o1",
          texto: "Estudar o jateamento já é um projeto. Para que delimitar? Pesquisa é para descobrir o que aparecer.",
          errado: "Essa evidência não responde à objeção. Qual delas mostra que um TEMA não diz o que medir nem quando parar?",
          respostas: [{ evid: "ev_pergunta", ganho: 50,
            reacao: "Uma pergunta delimitada diz o que medir e quando parar. 'Estudar' não termina nunca. Continue." }] },
        { id: "o2",
          texto: "Se der errado, a gente ajusta a hipótese depois. Ninguém escreve número antes de ver o resultado.",
          errado: "Isso não mostra que o ensaio pode dizer NÃO. Qual evidência tem grupos comparáveis e um número que pode falhar?",
          respostas: [{ evid: "ev_grupos", ganho: 30,
            reacao: "Com três grupos e um número na hipótese, o ensaio pode dizer NÃO. É isso que faz dela ciência." },
            { evid: "ev_revisao", ganho: 20,
              reacao: "E a lacuna está escrita: sete fontes mostram o que já se sabe e onde ninguém mediu. Sem elas, você reinventa ou repete." }] }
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
    if (w.JOGO.state.kit.indexOf("Régua de Popper") < 0) w.JOGO.state.kit.push("Régua de Popper");
    w.JOGO.save();
    falas([
      { quem: "prof", humor: "feliz", texto: "Aprovado. Pergunta, hipótese, teste, e a coragem de sustentar isso na frente de gente cética. É disso que o projeto precisa." },
      { quem: "prof", humor: "empolgado", texto: "Agora posso contar. Aquela máquina no canto é a EPOCH. Eu a criei para visitar os momentos em que o método científico esteve em jogo, e ela funciona." }
    ], function () {
      /* a revelação da máquina merece a arte grande da oficina */
      w.Campanha.ilustracao({
        titulo: "A EPOCH",
        src: (w.ProfArte && w.ProfArte.CENAS.oficina) || "",
        texto: "Anos de bancada: engrenagens, um mostrador que não marca a hora e sim a <b>época</b>, " +
               "e a janela azul que se abre pouco antes de uma decisão. Poucos sabem que ela existe.",
        botao: "Ouvir as regras ▶"
      }, function () {
        falas([
          { quem: "prof", humor: "neutro", texto: "Ela projeta você num momento da história da ciência, pouco antes de uma decisão. Regra dura: você não age pelas pessoas de lá. Nada de publicar no lugar delas nem de esconder o experimento. Você OBSERVA, INVESTIGA e CONVENCE quem decide." },
          { quem: "prof", humor: "empolgado", texto: "Epoch significa época. Cada missão é um momento em que o conhecimento existia, disperso, e faltou alguém testá-lo e ser ouvido a tempo. Primeira missão no console: uma maternidade em Viena, maio de 1847." },
          { quem: "prof", humor: "feliz", texto: "Teoria antes da viagem: conclua a aula correspondente no app e a missão abre. Bom trabalho, " + ((w.JOGO.state.avatar && w.JOGO.state.avatar.nome) || "pesquisador") + "." }
        ], function () {
          w.JOGO.trocarCena("sala");   // de volta à aula: é lá que a próxima missão é liberada
        });
      });
    });
  }

  w.Campanha.registrar({
    id: "prologo", aula: 0,
    titulo: "Prólogo: o rascunho vago do SUP-3D",
    epoca: "Sala do Projeto Epoch · LEAP/UFU · hoje",
    iniciar: iniciar
  });
})(window);
