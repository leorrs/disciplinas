/* ============================================================
   Chrono Prognóstico — sala_aula.js
   A SALA DE AULA do campus Glória: onde o jogo começa e para onde o
   aluno volta entre as missões.

   Regra da disciplina, encenada aqui: o jogo faz parte do curso (a
   aula seguinte só abre com o capítulo concluído, e o comprovante
   exige os capítulos), e nenhuma missão abre sem a TEORIA feita.
   Enquanto o requisito da próxima missão não estiver cumprido (aula
   concluída no app), o professor
   está dando aula e manda o aluno consultar o aplicativo. Quando
   estiverem, ele chama o aluno para o laboratório.
   ============================================================ */
(function (w) {
  "use strict";

  var PROF = { sprite: "prof", corpo: "A", pele: 2, cabelo: { estilo: 2, cor: 1 }, hijab: false,
               mobilidade: "pe", roupa: "terno", oculos: false, barba: true, brinco: false };

  /* turma diversa; cada aluno reforça uma regra do método do curso */
  var ALUNOS = [
    { id: "bia", nome: "Bia", x: 4, y: 6,
      av: { sprite: "alu_1", corpo: "B", pele: 3, cabelo: { estilo: 4, cor: 0 }, roupa: "campo", brinco: true },
      falas: ["Você é da Integridade Estrutural, né? Dizem que o professor leva gente para a véspera dos desastres.",
              "Eu só entro depois de fechar a aula no aplicativo. Uma vez fui sem estudar e o decisor me destruiu."] },
    { id: "caio", nome: "Caio", x: 9, y: 6,
      av: { sprite: "alu_2", corpo: "A", pele: 5, cabelo: { estilo: 0, cor: 0 }, roupa: "campo", oculos: true },
      falas: ["Dano é o que se deteriorou. Detecção é como a gente descobre. Decisão é o que fazer com o que encontramos.",
              "Decorei essa tríade porque, na hora de fechar o laudo, é ela que sustenta tudo."] },
    { id: "sofia", nome: "Sofia", x: 14, y: 6,
      av: { sprite: "alu_3", corpo: "B", pele: 1, cabelo: { estilo: 5, cor: 4 }, roupa: "campo", oculos: true },
      falas: ["A narração da aula destrava a conclusão no aplicativo, e sem conclusão a missão não abre.",
              "Dica: ouça sem pular. O professor sabe quando a gente pula."] },
    { id: "davi", nome: "Davi", x: 4, y: 8,
      av: { sprite: "alu_4", corpo: "A", pele: 4, cabelo: { estilo: 3, cor: 0 }, roupa: "campo" },
      falas: ["Na Epoch você não pode agir pelas pessoas da época. Só convencer.",
              "Que é a parte difícil. Evidência sem argumento não muda decisão nenhuma."] },
    { id: "ana", nome: "Ana", x: 9, y: 8,
      av: { sprite: "alu_5", corpo: "B", pele: 2, hijab: true, corHijab: 0, cabelo: { estilo: 1, cor: 0 }, roupa: "campo" },
      falas: ["Eu treino as 20 do banco antes de cada missão. Cada alternativa tem justificativa com a fonte.",
              "Errar ali é de graça. Errar na frente do decisor custa a linha do tempo."] },
    { id: "tom", nome: "Tom", x: 14, y: 8,
      av: { sprite: "alu_6", corpo: "A", pele: 1, cabelo: { estilo: 6, cor: 2 }, mobilidade: "cadeira", roupa: "campo" },
      falas: ["Já fui a 1940. Voltei sem convencer ninguém e a ponte caiu igual.",
              "O professor disse que faz parte. Agora eu sei de cor quais objeções aparecem."] }
  ];

  var MAPA = {
    sala: "sala_aula",
    /* A lousa eram 12 cópias do tile "quadro"; agora são QUATRO quadros
       brancos de 3×1 do cenario.js, lado a lado, com o flip chart e o
       bebedouro no canto e três cadeiras vazias na última fileira. Q/q é
       quadro, F flip, B bebedouro, C cadeira: só o canto leva `obj` e a
       solidez segue célula a célula. O corredor central e as duas laterais
       ficam livres, que é por onde a turma circula. */
    linhas: [
      "####################",
      "#..QqqQqqQqqQqq.F.B#",
      "#..................#",
      "#.......LLL........#",
      "#..................#",
      "#..mm...mm...mm....#",
      "#..................#",
      "#..mm...mm...mm....#",
      "#..................#",
      "#..mm...mm...mm....#",
      "#..C....C....C.....#",
      "#...............p..#",
      "####################"
    ],
    legenda: {
      ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
      "Q": { tile: "chao_lab", solido: true, obj: "quadro_ind" },
      "q": { tile: "chao_lab", solido: true },
      "F": { tile: "chao_lab", solido: true, obj: "flip" },
      "B": { tile: "chao_lab", solido: true, obj: "bebedouro" },
      "C": { tile: "chao_lab", solido: true, obj: "cadeira" },
      "m": { tile: "mesa", solido: true },
      "L": { tile: "mesa", solido: true }, "p": { tile: "porta", solido: true }
    },
    pontos: [
      { x: 8, y: 1, id: "lousa", rotulo: "Lousa" },
      { x: 9, y: 9, id: "carteira", rotulo: "Sua carteira" },
      { x: 16, y: 11, id: "porta_lab", rotulo: "Corredor do LabFalhas" }
    ],
    npcs: [{ x: 9, y: 4, id: "prof", nome: "Prof. Leonardo", avatar: PROF,
             arte: "prof", pose: "ensinar", dir: 0 }].concat(
      ALUNOS.map(function (a) {
        return { x: a.x, y: a.y, id: a.id, nome: a.nome, avatar: a.av, dir: 3 };
      }))
  };

  function nn(n) { return String(n).padStart(2, "0"); }

  /* painel do que falta, com atalho para a aula no aplicativo */
  function painelEstudo(cap) {
    var req = w.Campanha.requisitos(cap.aula);
    var pre = /\/aulas\//.test(w.location.pathname) ? "../" : "";
    var html = '<div style="text-align:left;max-width:600px">' +
      '<h2 class="titulo-pixel" style="font-size:1.15em">📚 Antes da viagem, a teoria</h2>' +
      '<p class="muted" style="margin:6px 0 10px">Próxima missão: <b class="dourado">' +
      w.JOGO.esc(cap.titulo) + "</b> · " + w.JOGO.esc(cap.epoca) + "</p>" +
      '<p style="color:var(--ink);margin-bottom:8px">Para a Epoch abrir esse portão, falta:</p>';
    req.faltas.forEach(function (f) {
      html += '<div style="border:1px solid var(--borda);border-left:3px solid var(--ouro);' +
        'border-radius:8px;padding:9px 11px;margin:6px 0">' +
        (f.tipo === "aula" ? "🎧 " : "📝 ") + f.texto +
        '<div style="margin-top:8px"><a class="btn-j" style="text-decoration:none;font-size:.85em;padding:8px 14px" ' +
        'href="' + pre + f.link + '">Abrir no aplicativo ▶</a></div></div>';
    });
    html += '<p class="muted" style="font-size:.85em;margin-top:8px">Aula e capítulo andam juntos: a aula ' +
      'ensina a conta, o capítulo guarda o desfecho, e a aula seguinte abre quando você fecha o capítulo. ' +
      'A exigência existe para você chegar à época sabendo o que procurar: lá, a evidência só convence ' +
      'quem decide se você souber lê-la.</p>' +
      '<div style="text-align:center;margin-top:10px">' +
      '<button class="btn-j fantasma" id="es-fechar">Voltar à aula</button></div></div>';
    w.JOGO.ui.menu(html);
    w.document.getElementById("es-fechar").onclick = function () { w.JOGO.ui.fecharMenu(); };
  }

  /* o professor: dá aula enquanto falta teoria, chama para o lab quando não falta */
  function falarComProfessor() {
    var disp = w.Campanha.missoesDisponiveis();
    var s = w.JOGO.state;
    if (disp.length) {
      var cap = disp[0];
      w.Dialogo.falar([
        { quem: "prof", humor: "feliz",
          texto: (s.avatar && s.avatar.nome ? s.avatar.nome + ", " : "") +
                 "pode guardar o caderno. Você fechou a teoria desta etapa, então a Epoch aceita você." },
        { quem: "prof", humor: "empolgado",
          texto: "Missão liberada: " + cap.titulo + " · " + cap.epoca +
                 ". Me encontre no LabFalhas, a porta no fundo da sala." }
      ], function () {
        w.JOGO.state.flags.labLiberado = true; w.JOGO.save();
        w.JOGO.ui.toast("🚪 O corredor do LabFalhas foi liberado");
      });
      return;
    }
    var trav = w.Campanha.proximaTravada();
    if (!trav) {                                     /* nada travado e nada disponível: tudo concluído */
      var fim = w.Campanha.tudoConcluido();
      w.Dialogo.falar([
        { quem: "prof", humor: "feliz",
          texto: "Você fechou todas as missões que existem hoje. A linha do tempo agradece, e eu também." },
        { quem: "prof", humor: "neutro",
          texto: fim ? "Seu relatório de missão está emitido, com o seu nome e a sua matrícula. Me mostre na aula."
                     : "Novos portões abrem conforme o curso avança. Siga com as aulas do aplicativo." }
      ], fim ? function () { w.JOGO.trocarCena("final"); } : null);
      return;
    }
    var req = w.Campanha.requisitos(trav.aula);
    var falta = req.faltas.map(function (f) {
      return f.tipo === "aula" ? "assistir à aula" : f.texto.replace(/<[^>]+>/g, "");
    }).join(" e ");
    w.Dialogo.falar([
      { quem: "prof", humor: "aula",
        texto: "Que bom que você veio. Estamos justamente na Aula " + nn(trav.aula) + "." },
      { quem: "prof", humor: "aula",
        texto: "Só que aula minha não substitui o seu estudo. Está na hora de você consultar o aplicativo: falta " +
               falta + " da Aula " + nn(trav.aula) + "." },
      { quem: "prof", humor: "neutro",
        texto: "Sem isso a Epoch não abre o portão, e não é birra minha: quem chega numa época sem entender o mecanismo " +
               "não convence ninguém, e a falha acontece de novo bem na sua frente." }
    ], function () { painelEstudo(trav); });
  }

  function falarComAluno(id) {
    var al = null;
    for (var i = 0; i < ALUNOS.length; i++) if (ALUNOS[i].id === id) al = ALUNOS[i];
    if (!al) return;
    w.Dialogo.falar(al.falas.map(function (t) {
      return { quem: { nome: al.nome, tag: "turma", retrato: w.Sprites.retratoAvatar(al.av) }, texto: t };
    }));
  }

  /* ---------- orientação ----------
     A sala não coleta evidência, então não usa o Campanha.orientacao: aqui o
     objetivo é binário, e é o próprio contrato do jogo. Sem missão liberada, o
     aluno precisa saber que a porta está trancada DE PROPÓSITO e que a chave é
     a teoria no aplicativo; com missão liberada, precisa saber que a porta do
     fundo é a saída. Antes, os três marcadores da sala eram iguais e nada
     dizia qual era qual. */
  function objetivo(m) {
    var i, p;
    for (i = 0; i < m.pontos.length; i++) {
      p = m.pontos[i];
      p.tipo = p.id === "porta_lab" ? "porta" : "achado";
    }
    for (i = 0; i < m.npcs.length; i++)
      if (m.npcs[i].id === "prof") m.npcs[i].tipo = "pessoa";

    var disp = w.Campanha.missoesDisponiveis();
    var trav = w.Campanha.proximaTravada();
    if (disp.length || !trav) {
      return { linha: "🚪 Missão liberada. Vá ao <b>corredor do LabFalhas</b>, a " +
                      "<i>passagem ◆</i> no fundo da sala.", alvo: "porta_lab" };
    }
    var nn = String(trav.aula).padStart(2, "0");
    return { linha: "📚 A porta do LabFalhas está trancada. Conclua a <b>Aula " +
                    nn + "</b> no aplicativo; fale com o " +
                    "<b>professor</b> para ver o que falta.", alvo: "prof" };
  }

  var cena = w.Campanha.cenaMapa({
    mapa: MAPA,
    spawn: { x: 9, y: 10 },
    local: "🎓 UFU · campus Glória · sala de aula de Integridade Estrutural",
    objetivo: objetivo,
    luz: { cor: "#ffe9c9", alpha: 0.10 },
    musica: "lab",
    aoEntrar: function () {
      var s = w.JOGO.state;
      if (s.flags.salaApresentada) return;
      s.flags.salaApresentada = true; w.JOGO.save();
      w.Campanha.ilustracao({
        titulo: "Aula de Integridade Estrutural e Inspeção",
        src: (w.ProfArte && w.ProfArte.CENAS.sala_aula) || "",
        texto: "Campus Glória, uma terça-feira de manhã. O professor termina de escrever no quadro e procura alguém na turma.",
        botao: "Entrar na sala ▶"
      }, function () {
        w.Dialogo.falar([
          { quem: "prof", humor: "aula",
            texto: "Chegou bem na hora. Sente-se: quem vai viajar no tempo comigo precisa, antes, saber o que procurar." },
          { quem: "prof", humor: "neutro",
            texto: "Fale comigo quando quiser saber qual é o próximo passo. E converse com a turma, esse pessoal já se queimou bastante." }
        ]);
      });
    },
    aoInteragir: function (alvo) {
      if (alvo.tipo === "npc") {
        if (alvo.obj.id === "prof") falarComProfessor();
        else falarComAluno(alvo.obj.id);
        return;
      }
      if (alvo.tipo !== "ponto") return;
      var disp = w.Campanha.missoesDisponiveis();
      var trav = w.Campanha.proximaTravada();

      if (alvo.obj.id === "lousa") {
        w.Dialogo.falar([
          { quem: "perito", texto:
            "No quadro: \"DANO · DETECÇÃO · DECISÃO, e a coragem de dizer isso a quem decide.\"" },
          { quem: "perito", texto: disp.length
            ? "No canto, na letra do professor: \"missão liberada, procure-me no laboratório\"."
            : (trav ? "No canto: \"próxima etapa, Aula " + nn(trav.aula) + ". Estude no aplicativo e volte.\""
                    : "No canto: \"turma em dia. Bom trabalho.\"") }
        ]);
        return;
      }
      if (alvo.obj.id === "carteira") {
        w.Dialogo.falar([
          { quem: "perito", texto:
            "Minha carteira. O celular está aqui com o aplicativo da disciplina aberto: aulas narradas, banco de questões, resumo." },
          { quem: "perito", texto:
            "É daqui que sai tudo o que eu vou usar lá atrás no tempo. Sem isso eu sou só um turista num desastre." }
        ], function () { if (trav) painelEstudo(trav); });
        return;
      }
      if (alvo.obj.id === "porta_lab") {
        // abre com missão liberada ou quando não há mais nada travado
        if (disp.length || !trav) { w.JOGO.trocarCena("hub"); return; }
        w.Dialogo.falar([
          { quem: "prof", humor: "neutro", texto:
            "A porta do laboratório continua trancada. Primeiro a teoria: consulte o aplicativo e volte aqui." }
        ], function () { if (trav) painelEstudo(trav); });
      }
    }
  });
  w.JOGO.registrarCena("sala", cena);
})(window);
