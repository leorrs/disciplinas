/* ============================================================
   UAI-FI, chefe_arte.js
   O professor Leonardo usa a folha prof nos mapas. O avatar com terno
   marrom e barba curta permite desenhá-lo se a folha estiver indisponível.
   Os retratos de diálogo são imagens DOM de assets/img/jogo/chefe/.
   ============================================================ */
(function (w) {
  "use strict";

  var BASE_IMG = "assets/img/jogo/chefe/";
  // as aulas abrem o jogo de ../; o próprio jogo.html está na raiz
  var PREFIXO = /\/aulas\//.test(w.location.pathname) ? "../" + BASE_IMG : BASE_IMG;

  /* Identidade da folha e figurino da reserva por código. */
  var CHEFE = {
    sprite: "prof",
    corpo: "A", pele: 2,
    cabelo: { estilo: 2, cor: 1 },
    roupa: "terno",
    barbaCurta: true,
    mobilidade: "pe"
  };

  var HUMORES = ["neutro", "feliz", "empolgado", "surpreso", "pensativo", "triste"];
  var RETRATOS = {};
  HUMORES.forEach(function (h) { RETRATOS[h] = PREFIXO + "exp_" + h + ".png"; });
  RETRATOS.busto = PREFIXO + "busto.png";
  /* "mensagem" é o retrato do balão do chat da empresa: o busto com a caneca
     "MELHOR CHEFE DO MUNDO", composta sobre o busto em 2026-09-05. */
  RETRATOS.mensagem = PREFIXO + "chefe_caneca.png";
  RETRATOS.flip = PREFIXO + "exp_aula.png";   // falando na frente do flip chart
  /* Ilustrações grandes de cena. Os dois arquivos ainda não existem: a
     Temporada.ilustracao esconde a imagem que não carrega, então a cena
     funciona sem eles e passa a mostrar a arte assim que ela chegar. */
  var CENAS = { sala_reunioes: PREFIXO + "sala_reunioes.jpg",
                fabrica: PREFIXO + "chao_fabrica.jpg" };

  var POSES_NOMES = ["interagir", "falar", "ensinar", "apontar", "pensar", "anotar"];
  /* Das seis poses da folha antiga, as que mudam a silhueta no mapa são as
     de braço erguido. As outras eram variação de expressão, que no tamanho
     do mapa não se lê: viram o mesmo boneco parado. */
  var ERGUE = { ensinar: 1, apontar: 1 };

  /* dir: 0 baixo · 1 esquerda · 2 direita · 3 cima
     A assinatura é a de antes, inclusive `alturaAlvo`, que agora é ignorada
     de propósito: a altura do chefe passou a ser a do elenco, e aceitar um
     alvo diferente traria de volta exatamente o descompasso que se corrigiu. */
  function desenhar(ctx, x, y, dir, andando, t, alturaAlvo) {
    if (!w.Corpo) return;
    var quadro = andando ? Math.floor((t || 0) * 12) % 8 : "parado";
    w.Corpo.desenharAvatar(ctx, CHEFE, x, y, quadro, dir || 0);
  }

  function desenharPose(ctx, nome, x, y, dir) {
    if (!w.Corpo) return;
    var av = CHEFE;
    if (ERGUE[nome]) {
      av = {};
      for (var k in CHEFE) if (CHEFE.hasOwnProperty(k)) av[k] = CHEFE[k];
      av.aponta = true;
      av.ponteiro = true;
    }
    w.Corpo.desenharAvatar(ctx, av, x, y, "parado", dir === undefined ? 0 : dir);
  }

  w.ChefeArte = {
    AVATAR: CHEFE,
    HUMORES: HUMORES, POSES_NOMES: POSES_NOMES,
    RETRATOS: RETRATOS, CENAS: CENAS,
    retrato: function (humor) { return RETRATOS[humor] || RETRATOS.neutro; },
    desenhar: desenhar, desenharPose: desenharPose
  };
})(window);
