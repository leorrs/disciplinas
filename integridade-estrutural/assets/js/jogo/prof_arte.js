/* ============================================================
   Chrono Prognóstico — prof_arte.js
   O Prof. Leonardo, desenhado PELO MOTOR DO JOGO.

   POR QUE MUDOU (20/08/2026). A versão anterior vinha de uma folha de
   sprites de 208×444 embutida em base64, com quadro de 52×74, desenhada com
   `imageSmoothingEnabled = false` numa altura-alvo de 80 px. O resto do
   elenco sai do `corpo.js`, que desenha em 240×360 vetorial e REDUZ, com
   filtragem de qualidade, para o tamanho exato do aparelho: 48×72 lógicos, um
   pixel nativo por pixel de tela. Resultado: ao lado de qualquer NPC o
   professor era o único ampliado por vizinho-mais-próximo, mais alto (80
   contra 72) e com o pixel quase o dobro de grosso. Lia como personagem
   colado de outro jogo. Pior, a folha tinha quadros inconsistentes entre si
   (alguns com o cabelo de outra cor), então a caminhada piscava.

   Agora ele é um AVATAR do `corpo.js`, como todo mundo: mesma altura, mesmo
   tamanho de pixel, mesmo ciclo de caminhada de oito quadros e a mesma sombra
   de contato. Solução portada do pack de Gestão da Produção (UAI-FI), onde o
   mesmo personagem passou pelo mesmo conserto; junto vieram para o `corpo.js`
   a `barbaCurta`, o braço `aponta` e o `ponteiro`.

   O QUE NÃO MUDOU: os RETRATOS do balão de diálogo e as ILUSTRAÇÕES de cena.
   São arquivos em assets/img/jogo/prof/, vão para o <img> do DOM (onde não
   existe o problema de canvas "sujo" por imagem de file://) e continuam sendo
   a arte dedicada do professor. Este módulo perdeu 136 KB de base64.
   ============================================================ */
(function (w) {
  "use strict";

  var BASE_IMG = "assets/img/jogo/prof/";
  // as aulas abrem o jogo de ../; o próprio jogo.html está na raiz
  var PREFIXO = /\/aulas\//.test(w.location.pathname) ? "../" + BASE_IMG : BASE_IMG;

  /* O figurino do professor. Mexer aqui muda o boneco em todos os mapas de
     uma vez, porque não há mais folha para regravar. `professor` é o terno
     marrom, peça exclusiva dele na tabela ROUPAS do corpo.js; `barbaCurta`
     casa com a barba do retrato. */
  var PROF = {
    sprite: "prof",
    corpo: "A", pele: 2,
    cabelo: { estilo: 2, cor: 1 },
    roupa: "professor",
    barbaCurta: true,
    mobilidade: "pe"
  };

  var HUMORES = ["neutro", "feliz", "empolgado", "surpreso", "pensativo", "triste"];
  var RETRATOS = {};
  HUMORES.forEach(function (h) { RETRATOS[h] = PREFIXO + "exp_" + h + ".png"; });
  RETRATOS.busto = PREFIXO + "busto.png";
  RETRATOS.epoch = PREFIXO + "epoch.png";
  RETRATOS.aula = PREFIXO + "exp_aula.png";   // falando na frente do quadro
  var CENAS = { oficina: PREFIXO + "oficina.jpg", sala_aula: PREFIXO + "sala_aula.jpg" };

  var POSES_NOMES = ["interagir", "falar", "ensinar", "apontar", "pensar", "anotar"];
  /* Das seis poses da folha antiga, as que mudam a SILHUETA no tamanho do
     mapa são as de braço erguido. As outras eram variação de expressão, que
     num boneco de 72 px de altura não se lê: viram o mesmo parado. */
  var ERGUE = { ensinar: 1, apontar: 1 };

  /* dir: 0 baixo · 1 esquerda · 2 direita · 3 cima
     A assinatura continua a de antes, `alturaAlvo` inclusive, e ela agora é
     IGNORADA de propósito: a altura do professor passou a ser a do elenco, e
     aceitar um alvo diferente traria de volta exatamente o descompasso que
     este arquivo existe para corrigir. */
  function desenhar(ctx, x, y, dir, andando, t, alturaAlvo) {
    if (!w.Corpo) return;
    var quadro = andando ? Math.floor((t || 0) * 12) % 8 : "parado";
    w.Corpo.desenharAvatar(ctx, PROF, x, y, quadro, dir || 0);
  }

  function desenharPose(ctx, nome, x, y, dir) {
    if (!w.Corpo) return;
    var av = PROF;
    if (ERGUE[nome]) {
      av = {};
      for (var k in PROF) if (PROF.hasOwnProperty(k)) av[k] = PROF[k];
      av.aponta = true;
      av.ponteiro = true;
    }
    w.Corpo.desenharAvatar(ctx, av, x, y, "parado", dir === undefined ? 0 : dir);
  }

  w.ProfArte = {
    AVATAR: PROF,
    HUMORES: HUMORES, POSES_NOMES: POSES_NOMES,
    RETRATOS: RETRATOS, CENAS: CENAS,
    retrato: function (humor) { return RETRATOS[humor] || RETRATOS.neutro; },
    desenhar: desenhar, desenharPose: desenharPose
  };
})(window);
