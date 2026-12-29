/* ============================================================
   Chrono Prognóstico — moldura.js

   A MOLDURA DE PRANCHETA em volta do mapa. Quando o mapa é menor que a
   tela sobra uma faixa em volta; até o piloto de 02/12/2026 ela era o
   fundo liso do jogo. Agora ela vira uma prancha técnica azul (grade de
   papel milimetrado e traços de desenho técnico) com uma borda de
   madeira e latão no contorno do mapa, como na proposta aprovada
   (_arte_jogos/conferencia/propostas_2026-12-02/3_luz_moldura.png).

   Tudo sai de canvas (padrão feito uma vez e repetido), sem arquivo de
   imagem: o jogo continua abrindo por file:// sem sujar o canvas.
   ============================================================ */
(function (w) {
  "use strict";

  var COR = { papel: "#14283a", fina: "rgba(150,190,220,.10)", grossa: "rgba(150,190,220,.20)",
              traco: "rgba(190,215,235,.22)", madeira: "#5a3b22", madeiraClara: "#7a5432",
              latao: "#c9a35a", sombra: "rgba(0,0,0,.45)" };
  var padrao = null;

  /* Uma folha de 256×256 com grade de 16 px, grade grossa de 64 px e um
     desenho técnico simples (círculo com centro, cota e perfil em L). */
  function folha(d) {
    if (padrao) return padrao;
    var cv = d.createElement("canvas");
    cv.width = 256; cv.height = 256;
    var c = cv.getContext("2d");
    c.fillStyle = COR.papel;
    c.fillRect(0, 0, 256, 256);
    for (var i = 0; i <= 256; i += 16) {
      c.strokeStyle = i % 64 === 0 ? COR.grossa : COR.fina;
      c.lineWidth = 1;
      c.beginPath(); c.moveTo(i + 0.5, 0); c.lineTo(i + 0.5, 256); c.stroke();
      c.beginPath(); c.moveTo(0, i + 0.5); c.lineTo(256, i + 0.5); c.stroke();
    }
    c.strokeStyle = COR.traco;
    c.lineWidth = 1.5;
    c.beginPath(); c.arc(64, 64, 26, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(30, 64); c.lineTo(98, 64); c.moveTo(64, 30); c.lineTo(64, 98); c.stroke();
    c.beginPath(); c.moveTo(150, 170); c.lineTo(150, 230); c.lineTo(222, 230); c.lineTo(222, 212);
    c.lineTo(168, 212); c.lineTo(168, 170); c.closePath(); c.stroke();
    c.beginPath(); c.moveTo(150, 244); c.lineTo(222, 244);
    c.moveTo(150, 240); c.lineTo(150, 248); c.moveTo(222, 240); c.lineTo(222, 248); c.stroke();
    c.beginPath(); c.moveTo(160, 40); c.lineTo(230, 40); c.lineTo(230, 96); c.lineTo(160, 96); c.closePath(); c.stroke();
    c.beginPath(); c.moveTo(160, 68); c.lineTo(230, 68); c.stroke();
    padrao = cv;
    return padrao;
  }

  /* Pinta a prancha FORA de rect (pixels lógicos da tela) e a borda em
     volta dele. Chamado pelo cenaMapa antes de desenhar o mapa. */
  function desenhar(ctx, rect) {
    var W = w.JOGO ? w.JOGO.W : ctx.canvas.width, H = w.JOGO ? w.JOGO.H : ctx.canvas.height;
    var dentro = rect.x <= 0 && rect.y <= 0 && rect.x + rect.w >= W && rect.y + rect.h >= H;
    if (dentro) return;
    var p = ctx.createPattern(folha(w.document), "repeat");
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, H);
    ctx.rect(rect.x, rect.y, rect.w, rect.h);
    ctx.clip("evenodd");
    ctx.fillStyle = p || COR.papel;
    ctx.fillRect(0, 0, W, H);
    /* borda: sombra, madeira em dois tons e um filete de latão */
    var x = rect.x, y = rect.y, rw = rect.w, rh = rect.h;
    ctx.fillStyle = COR.sombra;  ctx.fillRect(x - 12, y - 8, rw + 24, rh + 22);
    ctx.fillStyle = COR.madeira; ctx.fillRect(x - 9, y - 9, rw + 18, rh + 18);
    ctx.fillStyle = COR.madeiraClara; ctx.fillRect(x - 9, y - 9, rw + 18, 3);
    ctx.fillStyle = COR.latao;   ctx.fillRect(x - 3, y - 3, rw + 6, rh + 6);
    ctx.restore();
  }

  w.Moldura = { desenhar: desenhar };
})(window);
