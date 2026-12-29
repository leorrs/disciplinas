/* ============================================================
   UAI-FI, sala_reunioes.js
   A SALA DE REUNIÕES: onde a série começa, onde cada episódio é
   pautado e para onde o expediente sempre volta.

   Regra da disciplina, encenada aqui: o jogo tem certificado próprio
   (episódios 01 a 14, 25 pontos), nenhum episódio abre sem a AULA CONCLUÍDA no
   aplicativo, e a aula seguinte só abre com o episódio fechado.
   Enquanto faltar, o chefe conduz a reunião falando de outra coisa e
   manda abrir a aula, com o link na mão; quando não faltar, ele abre
   a pauta. Nada de modal de "bloqueado": quem avisa é o personagem.
   ============================================================ */
(function (w, d) {
  "use strict";

  var CHEFE = { sprite: "prof", corpo: "A", pele: 2, cabelo: { estilo: 2, cor: 1 }, hijab: false,
                mobilidade: "pe", roupa: "terno", oculos: false, brinco: false };

  /* Seis pessoas na mesa. Cada uma ensina uma regra do jogo e planta o próprio
     episódio, e nenhuma é vilã: a fala é racional de dentro do que a pessoa
     enxerga do sistema, que é justamente o que o aluno vai ter de desmontar. */
  var MESA = [
    { id: "nayara", nome: "Nayara Ávila", cargo: "PCP", x: 6, y: 5,
      av: { sprite: "gp_nayara", corpo: "B", pele: 2, cabelo: { estilo: 5, cor: 1 }, roupa: "social", oculos: true },
      falas: ["Antes de mexer em qualquer setor, olhe o número dele. Sem número é opinião, e opinião aqui todo mundo tem.",
              "Eu mantenho uma planilha por fora do sistema. Um dia alguém vai me perguntar por quê, e eu vou ter uma boa resposta."] },
    { id: "waguinho", nome: "Wagner Prado", cargo: "Teste de RF", x: 8, y: 3,
      av: { sprite: "gp_waguinho", corpo: "A", pele: 3, cabelo: { estilo: 0, cor: 0 }, roupa: "jaleco_esd" },
      falas: ["Supervisor Sênior Adjunto Interino do Teste de RF. Está no crachá. Eu mesmo plastifiquei.",
              "O teste é o único setor que não pode errar. Se passar defeito daqui, o cliente devolve, e quem assina sou eu."] },
    { id: "teo", nome: "Téo Mattos", cargo: "SMT", x: 13, y: 5,
      av: { sprite: "gp_teo", corpo: "A", pele: 4, cabelo: { estilo: 6, cor: 2 }, roupa: "jaleco_esd", brinco: true },
      falas: ["Você é da produção agora? Então sai daqui e vai ver a linha. É lá que as coisas acontecem.",
              "Eu sei exatamente onde a placa trava. Nunca ninguém veio perguntar, e eu não vou oferecer."] },
    { id: "otavio", nome: "Otávio Ramalho", cargo: "Compras", x: 11, y: 3,
      av: { sprite: "gp_otavio", corpo: "A", pele: 1, cabelo: { estilo: 3, cor: 3 }, roupa: "social" },
      falas: ["Eu comprei o lote grande e ganhei doze por cento de desconto. Doze. Você faria diferente?",
              "O almoxarifado reclama do espaço, mas espaço é problema do almoxarifado."] },
    { id: "bruno", nome: "Bruno Kishimoto", cargo: "TI e dados", x: 8, y: 7,
      av: { sprite: "gp_bruno", corpo: "B", pele: 2, cabelo: { estilo: 0, cor: 0 }, roupa: "polo", oculos: true },
      falas: ["Fiz um painel com dezoito indicadores em tempo real. Ninguém abre. Eu abro, todo dia.",
              "Com IA a gente resolvia isso em uma semana. Que problema? Qualquer um, escolhe."] },
    { id: "cris", nome: "Cris Balbino", cargo: "Administrativo", x: 11, y: 7,
      av: { sprite: "gp_cris", corpo: "B", pele: 5, cabelo: { estilo: 4, cor: 0 }, mobilidade: "cadeira", roupa: "social" },
      falas: ["Eu estou aqui desde a fundação. Já vi três consultorias entrarem por essa porta com a solução definitiva.",
              "Se você quiser saber o que aconteceu de verdade em qualquer semana dos últimos seis anos, pergunta pra mim."] }
  ];

  /* A mesa é um BLOCO SÓLIDO, não um anel: com anel, quem senta do lado de
     dentro fica cercado por tiles sólidos e o jogador nunca alcança. Todo
     mundo senta em volta, e sobra corredor nos quatro lados.

     O bloco tem exatamente 6×3, que é o tamanho do móvel `mesa_reuniao`
     desenhado inteiro pelo Cenario. Antes eram 10×5 de tile repetido, e é
     essa repetição que deixava a sala com cara de quadriculado. Mudar o
     tamanho do bloco obriga a mexer nos lugares das seis pessoas, que estão
     logo acima: cada uma tem de encostar na mesa e ter vizinho livre, senão
     o gestor não consegue chegar para conversar. */
  var MAPA = {
    sala: "sala",
    linhas: [
      "####################",
      "#..F.........QQQ...#",
      "#..................#",
      "#..................#",
      "#......TTTTTT......#",
      "#......TTTTTT......#",
      "#......TTTTTT......#",
      "#..................#",
      "#..................#",
      "#..................#",
      "#..................#",
      "#.b.............p..#",
      "####################"
    ],
    /* móveis desenhados inteiros, por cima do piso e por baixo das pessoas */
    objetos: [
      { id: "mesa_reuniao", x: 7, y: 4 },
      { id: "quadro_ind", x: 13, y: 1 },
      { id: "flip", x: 3, y: 1 },
      { id: "bebedouro", x: 2, y: 11 },
      { id: "cadeira", x: 6, y: 5 }, { id: "cadeira", x: 13, y: 5 },
      { id: "cadeira", x: 8, y: 3 }, { id: "cadeira", x: 11, y: 3 },
      { id: "cadeira", x: 8, y: 7 }, { id: "cadeira", x: 11, y: 7 }
    ],
    legenda: {
      ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
      "F": { tile: "flip", solido: true }, "Q": { tile: "quadro", solido: true },
      /* T é o piso SOB a mesa: continua sólido para barrar a passagem, mas
         desenha carpete, porque quem faz a mesa é o móvel `mesa_reuniao`.
         Deixar o tile "mesa" aqui punha um retângulo marrom em volta do
         tampo oval, como se a mesa tivesse uma segunda mesa embaixo. */
      "T": { tile: "carpete", solido: true, rasteiro: true }, "b": { tile: "bebedouro", solido: true },
      "p": { tile: "porta_vidro", solido: true }
    },
    pontos: [
      { x: 3, y: 1, id: "flip", rotulo: "Flip chart" },
      { x: 13, y: 1, id: "quadro", rotulo: "Quadro de indicadores" },
      { x: 2, y: 11, id: "bebedouro", rotulo: "Bebedouro" },
      { x: 16, y: 11, id: "porta_setor", rotulo: "Corredor dos setores" }
    ],
    npcs: [{ x: 9, y: 2, id: "chefe", nome: "Leonardo", sprite: "prof", avatar: CHEFE,
             arte: "chefe", pose: "ensinar", dir: 0 }].concat(
      MESA.map(function (p) {
        /* de costas para a mesa toda a roda vira nuca. Cada um olha para o
           tampo: quem está acima olha para baixo, quem está abaixo olha para
           cima, e os das pontas olham para dentro. */
        return { x: p.x, y: p.y, id: p.id, nome: p.nome, sprite: p.av.sprite, avatar: p.av,
                 dir: p.y < 4 ? 0 : (p.y > 6 ? 3 : (p.x < 7 ? 1 : 2)) };
      }))
  };

  function nn(n) { return String(n).padStart(2, "0"); }
  function pessoa(id) {
    for (var i = 0; i < MESA.length; i++) if (MESA[i].id === id) return MESA[i];
    return null;
  }

  /* painel do que falta, com atalho direto para a aula no aplicativo */
  function painelEstudo(ep) {
    var req = w.Temporada.requisitos(ep.aula);
    var pre = /\/aulas\//.test(w.location.pathname) ? "../" : "";
    var html = '<div style="text-align:left;max-width:600px">' +
      '<h2 class="titulo-pixel" style="font-size:1.15em">📚 Antes de entrar no setor, a aula</h2>' +
      '<p class="muted" style="margin:6px 0 10px">Próximo episódio: <b class="dourado">' +
      w.JOGO.esc(ep.titulo) + "</b> · " + w.JOGO.esc(ep.setor) + "</p>" +
      '<p style="color:var(--ink);margin-bottom:8px">Para essa pauta abrir, falta:</p>';
    req.faltas.forEach(function (f) {
      html += '<div style="border:1px solid var(--borda);border-left:3px solid var(--ouro);' +
        'border-radius:8px;padding:9px 11px;margin:6px 0">' +
        (f.tipo === "aula" ? "🎧 " : "📝 ") + f.linha +
        '<div style="margin-top:8px"><a class="btn-j" style="text-decoration:none;font-size:.85em;padding:8px 14px" ' +
        'href="' + pre + f.link + '">Abrir no aplicativo ▶</a></div></div>';
    });
    html += '<p class="muted" style="font-size:.85em;margin-top:8px">Os episódios 01 a 14 dão o certificado ' +
      'do jogo, e cada um abre a aula seguinte. A exigência existe para você chegar ao setor sabendo o que procurar: ' +
      'lá, o número só convence quem decide se você souber lê-lo.</p>' +
      '<div style="text-align:center;margin-top:10px">' +
      '<button class="btn-j fantasma" id="es-fechar">Voltar à reunião</button></div></div>';
    w.JOGO.ui.menu(html);
    d.getElementById("es-fechar").onclick = function () { w.JOGO.ui.fecharMenu(); };
  }

  /* o chefe: três ramos, e é ele quem encena a trava */
  function falarComChefe() {
    var s = w.JOGO.state;
    // o piloto ainda não fechou: é a pergunta dele que fecha
    if (!s.flags.ep00_fechado && w.Ep00 && w.Ep00.perguntaFinal) {
      w.Ep00.perguntaFinal();
      return;
    }
    var disp = w.Temporada.disponiveis();
    if (disp.length) {
      var ep = disp[0];
      w.Dialogo.falar([
        { quem: "chefe", humor: "feliz",
          texto: (s.avatar && s.avatar.nome ? s.avatar.nome + ", " : "") +
                 "senta aí. Você fez a lição de casa, então a pauta de hoje é sua." },
        { quem: "chefe", humor: "empolgado",
          texto: "Episódio de hoje: " + ep.titulo + " · " + ep.setor +
                 ". O corredor dos setores está liberado, é a porta de vidro ali." }
      ], function () {
        s.flags.setorLiberado = true; w.JOGO.save();
        w.JOGO.ui.toast("🚪 O corredor dos setores foi liberado");
        w.Temporada.abrirPauta();
      });
      return;
    }
    var trav = w.Temporada.proximoTravado();
    if (!trav) {
      var fim = w.Temporada.tudoConcluido();
      w.Dialogo.falar([
        { quem: "chefe", humor: "feliz",
          texto: "Você fechou tudo o que estava na pauta. A empresa está de pé, e desta vez não foi sorte." },
        { quem: "chefe", humor: "neutro",
          texto: fim ? "Sua Avaliação de Desempenho está pronta, com o seu nome e a sua matrícula. Me mostra na aula."
                     : "Pauta nova aparece conforme o curso avança. Segue com as aulas no aplicativo." }
      ], fim ? function () { w.JOGO.trocarCena("final"); } : null);
      return;
    }
    w.Dialogo.falar([
      { quem: "chefe", humor: "flip",
        texto: "Ótimo, você chegou. Eu estava explicando aqui no flip chart uma coisa que, sinceramente, " +
               "eu mesmo não entendi direito ainda." },
      { quem: "chefe", humor: "flip",
        texto: "A pauta seguinte é " + trav.titulo + ". Só que ela é sobre um assunto que você ainda não " +
               "estudou: falta concluir a Aula " + nn(trav.aula) + " no aplicativo." },
      { quem: "chefe", humor: "neutro",
        texto: "E não é frescura minha. Quem entra num setor sem saber o que procurar volta com opinião, " +
               "e opinião aqui já tem de sobra." }
    ], function () { painelEstudo(trav); });
  }

  function falarComPessoa(id) {
    var p = pessoa(id);
    if (!p) return;
    var retrato = w.Sprites.retratoAvatar(p.av);
    w.Dialogo.falar(p.falas.map(function (t) {
      return { quem: { nome: p.nome, tag: p.cargo, retrato: retrato }, texto: t };
    }));
  }

  /* o quadro de indicadores da sala mostra o placar vivo da empresa */
  function abrirQuadro() {
    var k = w.Temporada.kpis(), linhas = [], chave;
    for (chave in k) {
      var i = k[chave];
      var ver = w.Temporada.veredito(chave);
      var cor = { bateu: "var(--verde)", melhorou: "var(--ouro2)",
                  piorou: "var(--verm)", parado: "var(--dim)" }[ver];
      var val = (i.casas ? i.v.toFixed(i.casas) : String(Math.round(i.v))).replace(".", ",");
      var meta = (i.casas ? i.meta.toFixed(i.casas) : String(Math.round(i.meta))).replace(".", ",");
      linhas.push('<div class="kpil"><span>' + w.JOGO.esc(i.rot) + "</span>" +
        '<span><b style="color:' + cor + '">' + val + i.un + "</b>" +
        '<span class="muted" style="font-size:.82em"> (meta ' + meta + i.un + ")</span></span></div>");
    }
    w.JOGO.ui.paginas({
      titulo: "📊 Quadro de indicadores",
      sub: "Como a UAI-FI está hoje",
      paginas: w.JOGO.ui.fatiar(linhas, 5),
      rodape: '<button class="btn-j pag-seta" id="qi-fechar">Fechar</button>',
      aoRender: function () {
        d.getElementById("qi-fechar").onclick = function () { w.JOGO.ui.fecharMenu(); };
      }
    });
  }

  function interagirPonto(obj) {
    var disp = w.Temporada.disponiveis();
    var trav = w.Temporada.proximoTravado();

    if (obj.id === "flip") {
      w.Dialogo.falar([
        { quem: "gestor", texto:
          "No flip chart, na letra do chefe: “SINERGIA = 1 + 1 = 3”. Embaixo, em letra menor e " +
          "outra caneta: “isso não é matemática”." },
        { quem: "gestor", texto: disp.length
          ? "Na folha de trás, a pauta de hoje já está escrita. Ele preparou, então."
          : (trav ? "Na folha de trás: “próxima pauta, Aula " + nn(trav.aula) +
                    ". Pedir para estudar sem parecer que estou mandando.”"
                  : "Na folha de trás: “equipe em dia. Não estragar.”") }
      ]);
      return;
    }
    if (obj.id === "quadro") {
      w.Dialogo.falar([
        { quem: "gestor", texto:
          "O quadro de indicadores da empresa. É por aqui que dá para saber se a semana passada " +
          "serviu para alguma coisa." }
      ], abrirQuadro);
      return;
    }
    if (obj.id === "bebedouro") {
      var s = w.JOGO.state;
      if (!s.flags.kauaFalou && w.Depoimento) {
        s.flags.kauaFalou = true; w.JOGO.save();
        w.Depoimento.abrir({
          id: "dep_sala_kaua",
          quem: { nome: "Kauã", cargo: "Estagiário",
                  retrato: w.Sprites.retratoAvatar({ sprite: "gp_kaua", corpo: "A", pele: 3,
                    cabelo: { estilo: 8, cor: 0 }, roupa: "polo" }) },
          falas: ["Eu perguntei por que a gente vende quatro mil e duzentos e entrega três mil setecentos e oitenta.",
                  "Três pessoas me responderam. Nenhuma respondeu a mesma coisa.",
                  "Aí eu parei de perguntar. Mas continuo achando estranho."]
        });
        return;
      }
      w.Dialogo.falar([
        { quem: "gestor", texto:
          "O bebedouro. Segundo a Cris, é onde a empresa realmente se comunica, e ela não está brincando." }
      ]);
      return;
    }
    if (obj.id === "porta_setor") {
      /* No primeiro dia a pauta ainda não existe: quem a abre é a pergunta
         do chefe, que fecha o piloto. Sem esta guarda a porta oferecia a
         pauta antes disso, e o contrato do jogo ficava pulável. */
      if (!w.JOGO.state.flags.ep00_fechado && w.Ep00 && w.Ep00.perguntaFinal) {
        w.Dialogo.falar([{ quem: "gestor", texto:
          "O corredor dos setores. Primeiro dia, e o chefe está me esperando na cabeceira " +
          "da mesa: antes de descer, a pauta é com ele." }]);
        return;
      }
      if (disp.length || !trav) {
        if (disp.length) { w.Temporada.abrirPauta(); return; }
        w.Dialogo.falar([{ quem: "gestor", texto:
          "O corredor dos setores. Por hoje não há nada pendente lá." }]);
        return;
      }
      w.Dialogo.falar([
        { quem: "chefe", humor: "neutro", texto:
          "Opa. Antes de descer para o setor, a aula: sem ela você vai chegar lá e olhar para as máquinas " +
          "como quem olha para uma vitrine." }
      ], function () { painelEstudo(trav); });
    }
  }

  var cena = w.Temporada.cenaMapa({
    mapa: MAPA,
    spawn: { x: 9, y: 10 },
    local: "🏢 UAI-FI Tecnologia · sala de reuniões",
    /* Na sala os pontos são de LEITURA, não de coleta: o flip chart e o
       quadro existem para consultar, não para anotar no caderno. A faixa
       padrão, que conta o que falta anotar, mentiria aqui e ainda mandaria o
       jogador ao bebedouro como se fosse tarefa. */
    objetivo: function () {
      return "💬 Fale com o <b>chefe</b> e com a equipe · desça pelo " +
             "<b>Corredor dos setores</b>";
    },
    luz: { cor: "#ffe9c9", alpha: 0.10 },
    musica: "escritorio",
    aoEntrar: function () {
      var s = w.JOGO.state;
      if (s.flags.salaApresentada) return;
      s.flags.salaApresentada = true; w.JOGO.save();
      w.Temporada.ilustracao({
        titulo: "Reunião das 9",
        src: (w.ChefeArte && w.ChefeArte.CENAS.sala_reunioes) || "",
        texto: "Segunda-feira, nove da manhã. Seis pessoas em volta de uma mesa oval, " +
               "uma caneca no meio e um flip chart com a palavra SINERGIA sublinhada duas vezes.",
        botao: "Entrar na reunião ▶"
      }, function () {
        w.Dialogo.falar([
          { quem: "chefe", humor: "empolgado",
            texto: "Chegou! Pessoal, atenção: temos gente nova na produção. Aplausos." },
          { quem: "chefe", humor: "neutro",
            texto: "Fala comigo quando quiser saber a pauta. E conversa com o pessoal, " +
                   "cada um aqui sabe uma coisa que ninguém mais sabe." }
        ]);
      });
    },
    aoInteragir: function (alvo) {
      if (alvo.tipo === "npc") {
        if (alvo.obj.id === "chefe") falarComChefe();
        else falarComPessoa(alvo.obj.id);
        return;
      }
      if (alvo.tipo === "ponto") interagirPonto(alvo.obj);
    }
  });
  w.JOGO.registrarCena("sala", cena);

  /* ganchos de teste: inofensivos e sempre ativos */
  w.__salaFalarComChefe = falarComChefe;
  w.__salaPorta = function () { interagirPonto({ id: "porta_setor" }); };
  w.__salaQuadro = function () { interagirPonto({ id: "quadro" }); };
  w.__salaMesa = MESA;
})(window, document);
