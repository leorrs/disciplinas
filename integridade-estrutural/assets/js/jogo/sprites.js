/* ============================================================
   Chrono Prognóstico — sprites.js
   O motor de CENÁRIO: os tiles de 32×32 do tilemap, desenhados por
   código, com 4 variantes por posição e 4 fases de animação, mais o
   retrato do Prof. Leonardo (data-URI, injetado no build).

   PERSONAGEM NÃO MORA MAIS AQUI. Desde o port do corpo.js (240×360
   vetorial, reduzido com supersampling), quem desenha gente é o
   `Corpo`; o `Sprites.desenharAvatar` e o `Sprites.retratoAvatar`
   ficaram como atalhos para ele, porque meia dúzia de módulos já os
   chamava. Zero imagens externas.
   ============================================================ */
(function (w) {
  "use strict";

  /* ---------- paletas ---------- */
  /* ---------- personagens: quem desenha é o corpo.js ----------
     O motor de personagem deste jogo é o Corpo (corpo.js), desenhado em
     240×360 vetorial e reduzido com supersampling para o tamanho exato do
     aparelho. Aqui ficam só os dois atalhos que o resto do jogo já chamava,
     para nenhum módulo precisar saber quem faz o desenho.
     Este arquivo é, daqui para baixo, o motor de CENÁRIO (tiles). */
  /* Se o motor não estiver na página, RECLAME. A versão silenciosa disto
     custou uma bancada inteira desenhando o viajante como um retângulo
     vazio, sem um erro no console: quem esquecesse o <script> não tinha
     como saber. Falha barulhenta é mais barata que falha invisível. */
  function exigirCorpo(quem) {
    if (w.Corpo) return true;
    if (!exigirCorpo.avisou) {
      exigirCorpo.avisou = true;
      throw new Error("corpo.js não foi carregado nesta página; " + quem +
                      " não tem como desenhar. Inclua <script src=\"assets/js/jogo/corpo.js\">.");
    }
    return false;
  }
  function desenharAvatar(ctx, avatar, x, y, quadro, dir) {
    if (!exigirCorpo("desenharAvatar")) return;
    return w.Corpo.desenharAvatar(ctx, avatar, x, y, quadro, dir);
  }
  function retratoAvatar(avatar, exp) {
    if (!exigirCorpo("retratoAvatar")) {
      var cv = w.document.createElement("canvas");
      cv.width = 128; cv.height = 128;
      return cv;
    }
    return w.Corpo.retratoAvatar(avatar, exp);
  }


  /* ---------- cenário: quem desenha é o cenario.js ----------
     Os tiles moraram aqui até o port do cenario.js, que trouxe as rampas de
     5 valores e, sobretudo, os OBJETOS multi-tile. Ficaram os dois atalhos,
     porque mapa.js e as bancadas já os chamavam. */
  function desenharTile(ctx, id, x, y, t, v) {
    if (w.Cenario) return w.Cenario.desenharTile(ctx, id, x, y, t, v);
  }
  function tileCv(id, fase, v) {
    return w.Cenario ? w.Cenario.tileCv(id, fase, v) : null;
  }

  /* ---------- retrato do professor ----------
     Antes vinha embutido em base64; agora é a arte dedicada da pasta RPG/,
     em arquivo (só vai para o DOM, nunca para o canvas, então não há risco
     de "sujar" o contexto em file://). Ver assets/js/jogo/prof_arte.js. */
  var RETRATO_PROF = new w.Image();
  RETRATO_PROF.src = (/\/aulas\//.test(w.location.pathname) ? "../" : "") +
    "assets/img/jogo/prof/busto.png";

  w.Sprites = {
    desenharAvatar: desenharAvatar,
    retratoAvatar: retratoAvatar,
    desenharTile: desenharTile,
    tileCv: tileCv,
    RETRATO_PROF: RETRATO_PROF
  };
})(window);
