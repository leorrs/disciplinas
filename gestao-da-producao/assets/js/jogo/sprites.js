/* ============================================================
   UAI-FI, sprites.js
   Pixel art procedural: paletas, corpo por camadas, cadeira de rodas,
   retrato de diálogo e os tiles dos cenários. Zero arquivo de imagem
   no canvas, e é isso que faz o jogo rodar por file:// sem sujar o
   contexto (imagem de arquivo desenhada no canvas quebraria o
   getImageData; só o DOM recebe arquivo).
   ============================================================ */
(function (w) {
  "use strict";

  /* ---------- paletas ---------- */
  var PELE = [
    { P: "#f6d7bd", p: "#dfb694" }, { P: "#eec39a", p: "#d3a276" },
    { P: "#d9a066", p: "#b9814c" }, { P: "#b07a4a", p: "#8f5f36" },
    { P: "#8a5a33", p: "#6b4224" }, { P: "#5f3d22", p: "#452a15" }
  ];
  var CABELO = ["#17181c", "#3d2b1f", "#6e4a2f", "#a5713c",
                "#d8b25a", "#e8e0d0", "#8b8f99", "#b04a3a"];
  var HIJAB = ["#4a5a8a", "#7a4a6a", "#3a6a5a", "#8a5a3a"];
  /* guarda-roupa da UAI-FI: escritório em cima, linha embaixo.
     J = peça de cima · j = sombra dela · C = calça · B = calçado */
  var ROUPAS = {
    social:       { J: "#dfe4ea", j: "#b9c1cb", C: "#39414d", B: "#241d16" },
    polo:         { J: "#3f6b8a", j: "#2e5069", C: "#4a4438", B: "#241d16" },
    jaleco_esd:   { J: "#9fc7d6", j: "#7aa3b3", C: "#39414d", B: "#e8e4da" },
    uniforme_fab: { J: "#3d6b52", j: "#2c503c", C: "#2c503c", B: "#241d16" },
    terno:        { J: "#5a4326", j: "#3f2e19", C: "#3f2e19", B: "#1e1710" },
    vestido:      { J: "#7a4a5a", j: "#5d3644", C: "#7a4a5a", B: "#241d16" }
  };
  var FIXAS = { O: "#141518", M: "#a35f5a", Q: "#4a5568", q: "#39424f",
                R: "#20242c", r: "#8b97a6", G: "#141518", W: "#f2f4f6",
                E: "#d8a23a", D: "#2a2118", F: "#c9ced8", Y: "#dfe3ea",
                s: "#cdd3dc" };

  /* ---------- corpo em pé (24×36; na tela 48×72) ----------
     Proporção chibi-SNES: cabeça grande (linhas 2..16), rosto no terço
     inferior com olhos verticais, corpo pequeno afunilado com braços
     destacados, pernas curtas. O cabelo domina a silhueta.
     chaves: P pele · p pele-sombra · u pele-luz · O olho · W brilho
     J jaqueta · j sombra · i luz · Y camisa · D couro · F fivela
     C calça · c calça-sombra · B bota · b bota-sombra */
  var PE = {
    frente: {
      parado: [
        "........................",
        "........................",
        "........PPPPPPPP........",
        "......uPPPPPPPPPP.......",
        ".....uPPPPPPPPPPPp......",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPWWPPPPWWPPp.....",
        "....uPPPOOPPPPOOPPp.....",
        "....uPPPOOPPPPOOPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        ".....uPPPPpPPpPPPp......",
        ".....uPPPPPPPPPPPp......",
        "......uPPPPMMPPPp.......",
        ".........PPPPPP.........",
        ".......iJJJJJJJJj.......",
        "......iJJJJYYJJJJj......",
        ".....uJ.iJJYYJJj.Jp.....",
        ".....uJ.iJYDDYJj.Jp.....",
        ".....uJ.iJYDDYJj.Jp.....",
        ".....uJ.iJYDDYJj.Jp.....",
        ".....PP.iJYDDYJj.PP.....",
        ".....PP.iJJDDJJj.PP.....",
        "........DDDFFDDD........",
        "........CCCCCCCC........",
        "........CCCCCCCc........",
        "........CCCcCCCc........",
        "........CCC..CCC........",
        "........CCc..CCc........",
        "........CCc..CCc........",
        "........CCc..CCc........",
        ".......BBBB..BBBB.......",
        ".......BBBb..BBBb.......",
        "......BBBBB..BBBBB......",
        "........................"],
      passo: [
        "........................",
        "........................",
        "........PPPPPPPP........",
        "......uPPPPPPPPPP.......",
        ".....uPPPPPPPPPPPp......",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPWWPPPPWWPPp.....",
        "....uPPPOOPPPPOOPPp.....",
        "....uPPPOOPPPPOOPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        ".....uPPPPpPPpPPPp......",
        ".....uPPPPPPPPPPPp......",
        "......uPPPPMMPPPp.......",
        ".........PPPPPP.........",
        ".......iJJJJJJJJj.......",
        "......iJJJJYYJJJJj......",
        ".....uJ.iJJYYJJj..Jp....",
        ".....uJ.iJYDDYJj..Jp....",
        "....uJ..iJYDDYJj..Jp....",
        "....uJ..iJYDDYJj...PP...",
        "....PP..iJYDDYJj........",
        "........iJJDDJJj........",
        "........DDDFFDDD........",
        "........CCCCCCCC........",
        "........CCCCCCCc........",
        ".......CCCc.CCCc........",
        ".......CCC...CCC........",
        "......CCc.....CCc.......",
        "......CCc......CCc......",
        ".....CCc.......CCc......",
        "....BBBB........BBBB....",
        "....BBBb........BBBb....",
        "...BBBBB.......BBBBB....",
        "........................"]
    },
    costas: {
      parado: [
        "........................",
        "........................",
        "........PPPPPPPP........",
        "......uPPPPPPPPPP.......",
        ".....uPPPPPPPPPPPp......",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        ".....uPPPPPPPPPPPp......",
        ".....uPPPPPPPPPPPp......",
        "......uPPPPPPPPPp.......",
        ".........PPPPPP.........",
        ".......iJJJJJJJJj.......",
        "......iJJJJjjJJJJj......",
        ".....uJ.iJJjjJJj.Jp.....",
        ".....uJ.iJJjjJJj.Jp.....",
        ".....uJ.iJJjjJJj.Jp.....",
        ".....uJ.iJJjjJJj.Jp.....",
        ".....PP.iJJjjJJj.PP.....",
        ".....PP.iJJjjJJj.PP.....",
        "........DDDDDDDD........",
        "........CCCCCCCC........",
        "........CCCCCCCc........",
        "........CCCcCCCc........",
        "........CCC..CCC........",
        "........CCc..CCc........",
        "........CCc..CCc........",
        "........CCc..CCc........",
        ".......BBBB..BBBB.......",
        ".......BBBb..BBBb.......",
        "......BBBBB..BBBBB......",
        "........................"],
      passo: [
        "........................",
        "........................",
        "........PPPPPPPP........",
        "......uPPPPPPPPPP.......",
        ".....uPPPPPPPPPPPp......",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        ".....uPPPPPPPPPPPp......",
        ".....uPPPPPPPPPPPp......",
        "......uPPPPPPPPPp.......",
        ".........PPPPPP.........",
        ".......iJJJJJJJJj.......",
        "......iJJJJjjJJJJj......",
        ".....uJ.iJJjjJJj..Jp....",
        ".....uJ.iJJjjJJj..Jp....",
        "....uJ..iJJjjJJj..Jp....",
        "....uJ..iJJjjJJj...PP...",
        "....PP..iJJjjJJj........",
        "........iJJjjJJj........",
        "........DDDDDDDD........",
        "........CCCCCCCC........",
        "........CCCCCCCc........",
        ".......CCCc.CCCc........",
        ".......CCC...CCC........",
        "......CCc.....CCc.......",
        "......CCc......CCc......",
        ".....CCc.......CCc......",
        "....BBBB........BBBB....",
        "....BBBb........BBBb....",
        "...BBBBB.......BBBBB....",
        "........................"]
    },
    perfil: {
      parado: [
        "........................",
        "........................",
        ".........PPPPPPP........",
        ".......uPPPPPPPPP.......",
        "......uPPPPPPPPPPp......",
        "......uPPPPPPPPPPPp.....",
        "......uPPPPPPPPPPPp.....",
        "......uPPPPPPPPPPPp.....",
        "......uPPPPPPPPPPPp.....",
        "......uPPPPPPPWWPPPP....",
        "......uPPPPPPPOOPPPP....",
        "......uPPPPPPPOOPPpP....",
        "......uPPPPPPPPPPPP.....",
        ".......uPPPPPPpPPP......",
        ".......uPPPPPPPPPp......",
        "........uPPPPMMPp.......",
        "..........PPPPP.........",
        "........iJJJJJJj........",
        ".......iJJJJJJJJj.......",
        ".......iJJ.jj.JJj.......",
        ".......iJJ.jj.JJj.......",
        ".......iJJ.jj.JJj.......",
        ".......iJJ.jj.JJj.......",
        ".......iPP.jj.PPj.......",
        ".......iPP.jjjPPj.......",
        "........DDDFFDDD........",
        "........CCCCCCCC........",
        "........CCCCCCCc........",
        "........CCCCCCCc........",
        ".........CCCCCC.........",
        ".........CCcCCc.........",
        ".........CCcCCc.........",
        ".........CCcCCc.........",
        "........BBBBBBBb........",
        "........BBBbBBBb........",
        ".......BBBBBB...........",
        "........................"],
      passo: [
        "........................",
        "........................",
        ".........PPPPPPP........",
        ".......uPPPPPPPPP.......",
        "......uPPPPPPPPPPp......",
        "......uPPPPPPPPPPPp.....",
        "......uPPPPPPPPPPPp.....",
        "......uPPPPPPPPPPPp.....",
        "......uPPPPPPPPPPPp.....",
        "......uPPPPPPPWWPPPP....",
        "......uPPPPPPPOOPPPP....",
        "......uPPPPPPPOOPPpP....",
        "......uPPPPPPPPPPPP.....",
        ".......uPPPPPPpPPP......",
        ".......uPPPPPPPPPp......",
        "........uPPPPMMPp.......",
        "..........PPPPP.........",
        "........iJJJJJJj........",
        ".......iJJJJJJJJj.......",
        "......PiJJ.jj.JJjp......",
        ".......iJJ.jj.JJj.......",
        ".......iJJ.jj.JJjP......",
        ".......iJJ.jj.JJj.......",
        ".......iPP.jj.JJj.......",
        "........Jj.jjjJj........",
        "........DDDFFDDD........",
        "........CCCCCCCC........",
        ".......CCCCCCCCc........",
        "......CCCc..CCCc........",
        ".....CCC......CCC.......",
        "....CCc........CCc......",
        "....CCc........CCc......",
        "....CCc........CCc......",
        "...BBBB.........BBBB....",
        "...BBBb.........BBBb....",
        "..BBBBB........BBBBB....",
        "........................"]
    }
  };

  /* ---------- corpo sentado + cadeira de rodas (24×36) ----------
     Rodas GRANDES e legíveis; no perfil a roda raiada domina.
     R pneu · r aro · s raio · Q quadro · q quadro-sombra · F cubo */
  var CADEIRA = {
    frente: {
      parado: [
        "........................",
        "........................",
        "........PPPPPPPP........",
        "......uPPPPPPPPPP.......",
        ".....uPPPPPPPPPPPp......",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPWWPPPPWWPPp.....",
        "....uPPPOOPPPPOOPPp.....",
        "....uPPPOOPPPPOOPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        ".....uPPPPpPPpPPPp......",
        ".....uPPPPPPPPPPPp......",
        "......uPPPPMMPPPp.......",
        ".........PPPPPP.........",
        ".......iJJJJJJJJj.......",
        "......iJJJJYYJJJJj......",
        ".....uJ.iJJYYJJj.Jp.....",
        "..rr.uJ.iJYDDYJj.Jp.rr..",
        ".rRRr.J.iJYDDYJj.J.rRRr.",
        ".rRsr.PPiJYDDYJjPP.rsRr.",
        ".rRsr..CCCCCCCCCC..rsRr.",
        ".rRFr..CCCCCCCCCC..rFRr.",
        ".rRsr..CCcCCcCCcC..rsRr.",
        ".rRsr.QQQQQQQQQQQQ.rsRr.",
        ".rRRr.QqqqqqqqqqqQ.rRRr.",
        "..rr..QQ.BBB.BBB.Q..rr..",
        "......QQ.BBBbBBBbQ......",
        "......qq.qqqq.qqq.......",
        "........................",
        "........................",
        "........................",
        "........................",
        "........................"],
      passo: [
        "........................",
        "........................",
        "........PPPPPPPP........",
        "......uPPPPPPPPPP.......",
        ".....uPPPPPPPPPPPp......",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPWWPPPPWWPPp.....",
        "....uPPPOOPPPPOOPPp.....",
        "....uPPPOOPPPPOOPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        ".....uPPPPpPPpPPPp......",
        ".....uPPPPPPPPPPPp......",
        "......uPPPPMMPPPp.......",
        ".........PPPPPP.........",
        ".......iJJJJJJJJj.......",
        "......iJJJJYYJJJJj......",
        ".....uJ.iJJYYJJj.Jp.....",
        "..rr.uJ.iJYDDYJj.Jp.rr..",
        ".rRRr.J.iJYDDYJj.J.rRRr.",
        ".rsRr.PPiJYDDYJjPP.rRsr.",
        ".rsRr..CCCCCCCCCC..rRsr.",
        ".rFRr..CCCCCCCCCC..rRFr.",
        ".rsRr..CCcCCcCCcC..rRsr.",
        ".rsRr.QQQQQQQQQQQQ.rRsr.",
        ".rRRr.QqqqqqqqqqqQ.rRRr.",
        "..rr..QQ.BBB.BBB.Q..rr..",
        "......QQ.BBBbBBBbQ......",
        "......qq.qqqq.qqq.......",
        "........................",
        "........................",
        "........................",
        "........................",
        "........................"]
    },
    costas: {
      parado: [
        "........................",
        "........................",
        "........PPPPPPPP........",
        "......uPPPPPPPPPP.......",
        ".....uPPPPPPPPPPPp......",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        ".....uPPPPPPPPPPPp......",
        ".....uPPPPPPPPPPPp......",
        "......uPPPPPPPPPp.......",
        ".........PPPPPP.........",
        "......QQQQQQQQQQQQ......",
        "......QiJJJJJJJJjQ......",
        "......QiJJJjjJJJjQ......",
        "..rr..QiJJJjjJJJjQ..rr..",
        ".rRRr.QiJJJjjJJJjQ.rRRr.",
        ".rRsr.QiJJJjjJJJjQ.rsRr.",
        ".rRsr.QiJJJjjJJJjQ.rsRr.",
        ".rRFr.QQQQQQQQQQQQ.rFRr.",
        ".rRsr.QQQQQQQQQQQQ.rsRr.",
        ".rRsr.QqqqqqqqqqqQ.rsRr.",
        ".rRRr.QqqqqqqqqqqQ.rRRr.",
        "..rr..................rr",
        "........................",
        "........................",
        "........................",
        "........................",
        "........................",
        "........................",
        "........................"],
      passo: [
        "........................",
        "........................",
        "........PPPPPPPP........",
        "......uPPPPPPPPPP.......",
        ".....uPPPPPPPPPPPp......",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        "....uPPPPPPPPPPPPPp.....",
        ".....uPPPPPPPPPPPp......",
        ".....uPPPPPPPPPPPp......",
        "......uPPPPPPPPPp.......",
        ".........PPPPPP.........",
        "......QQQQQQQQQQQQ......",
        "......QiJJJJJJJJjQ......",
        "......QiJJJjjJJJjQ......",
        "..rr..QiJJJjjJJJjQ..rr..",
        ".rRRr.QiJJJjjJJJjQ.rRRr.",
        ".rsRr.QiJJJjjJJJjQ.rRsr.",
        ".rsRr.QiJJJjjJJJjQ.rRsr.",
        ".rFRr.QQQQQQQQQQQQ.rRFr.",
        ".rsRr.QQQQQQQQQQQQ.rRsr.",
        ".rsRr.QqqqqqqqqqqQ.rRsr.",
        ".rRRr.QqqqqqqqqqqQ.rRRr.",
        "..rr..................rr",
        "........................",
        "........................",
        "........................",
        "........................",
        "........................",
        "........................",
        "........................"]
    },
    perfil: {
      parado: [
        "........................",
        "........................",
        "..........PPPPPPP.......",
        "........uPPPPPPPPP......",
        ".......uPPPPPPPPPPp.....",
        ".......uPPPPPPPPPPPp....",
        ".......uPPPPPPPPPPPp....",
        ".......uPPPPPPPPPPPp....",
        ".......uPPPPPPPPPPPp....",
        ".......uPPPPPPPWWPPPP...",
        ".......uPPPPPPPOOPPPP...",
        ".......uPPPPPPPOOPPpP...",
        ".......uPPPPPPPPPPPP....",
        "........uPPPPPPpPPP.....",
        "........uPPPPPPPPPp.....",
        ".........uPPPPMMPp......",
        "...........PPPPP........",
        "......Q..iJJJJJJj.......",
        "......Q.iJJJJJJJJj......",
        "......QiJJJJJJJJJj......",
        "......QiJJJJJJJJJj......",
        "......QiJJJPPjJJJj......",
        "......QiJJJPPjCCCC......",
        "......QQjJJJJCCCCCc.....",
        "......QQCCCCCCCCCCc.....",
        "....rrrrrrrCCCCCcBBB....",
        "...rsssssssrCCcBBBBb....",
        "..rss..s..ssrQQqq.......",
        "..rs.s.s.s.sr.Qq........",
        "..rs..sss..sr.Qq........",
        "..rs.ssFss.sr.Qq........",
        "..rs..sss..sr.qq........",
        "..rs.s.s.s.sr...........",
        "..rss..s..ssr...........",
        "...rsssssssr............",
        "....rrrrrrr............."],
      passo: [
        "........................",
        "........................",
        "..........PPPPPPP.......",
        "........uPPPPPPPPP......",
        ".......uPPPPPPPPPPp.....",
        ".......uPPPPPPPPPPPp....",
        ".......uPPPPPPPPPPPp....",
        ".......uPPPPPPPPPPPp....",
        ".......uPPPPPPPPPPPp....",
        ".......uPPPPPPPWWPPPP...",
        ".......uPPPPPPPOOPPPP...",
        ".......uPPPPPPPOOPPpP...",
        ".......uPPPPPPPPPPPP....",
        "........uPPPPPPpPPP.....",
        "........uPPPPPPPPPp.....",
        ".........uPPPPMMPp......",
        "...........PPPPP........",
        "......Q..iJJJJJJj.......",
        "......Q.iJJJJJJJJj......",
        "......QiJJJJJJJJJj......",
        "......QiJJJJJJJJJj......",
        "......QiJJJJPPJJJj......",
        "......QiJJJJPPCCCC......",
        "......QQjJJJJCCCCCc.....",
        "......QQCCCCCCCCCCc.....",
        "....rrrrrrrCCCCCcBBB....",
        "...rsssssssrCCcBBBBb....",
        "..rs..s.s..srQQqq.......",
        "..rs.s...s.sr.Qq........",
        "..rss.....ssr.Qq........",
        "..rs..sFs..sr.Qq........",
        "..rss.....ssr.qq........",
        "..rs.s...s.sr...........",
        "..rs..s.s..sr...........",
        "...rsssssssr............",
        "....rrrrrrr............."]
    }
  };

  /* ---------- cabelos (24×20, linhas 0..19; o cabelo faz a silhueta) ---------- */
  function cab(frente, costas, perfil) { return { frente: frente, costas: costas, perfil: perfil }; }
  var V = "........................";
  var CABELOS = [
    cab( // 0 raspado
      ["........hhhhhhhh........", "......hhHHHHHHHHhh......", ".....hHHHHHHHHHHHHh.....", "....hHHh........hHHh....", "....hh............hh....", V, V, V, V, V, V, V, V, V, V, V, V, V, V, V],
      ["........hhhhhhhh........", "......hhHHHHHHHHhh......", ".....hHHHHHHHHHHHHh.....", "....hHHHHHHHHHHHHHHh....", "....hhHHHHHHHHHHHHhh....", ".....hhHHHHHHHHHHhh.....", "......hhhhhhhhhhhh......", V, V, V, V, V, V, V, V, V, V, V, V, V],
      [".........hhhhhhh........", ".......hhHHHHHHHHh......", "......hHHHHHHHHHHHh.....", "......hHh........hh.....", "......hh................", V, V, V, V, V, V, V, V, V, V, V, V, V, V, V]),
    cab( // 1 careca
      [V, V, V, V, V, V, V, V, V, V, V, V, V, V, V, V, V, V, V, V],
      [V, V, V, V, V, V, V, V, V, V, V, V, V, V, V, V, V, V, V, V],
      [V, V, V, V, V, V, V, V, V, V, V, V, V, V, V, V, V, V, V, V]),
    cab( // 2 curto liso (franja lateral)
      [".......HHHHHHHHH........", ".....HHHHHHHHHHHHH......", "....HHHHHHHHHHHHHHH.....", "...HHHHHHHHHHHHHHHHH....", "...HHHHHHHhhHHHHHHHH....", "...HHHHHhh..hhHHHHHH....", "...HHHh........hHHHH....", "...HHh..........hHHh....", "...HH............HH.....", "...Hh............hH.....", V, V, V, V, V, V, V, V, V, V],
      [".......HHHHHHHHH........", ".....HHHHHHHHHHHHH......", "....HHHHHHHHHHHHHHH.....", "...HHHHHHHHHHHHHHHHH....", "...HHHHHHHHHHHHHHHHH....", "...HHHHHHHHHHHHHHHHH....", "...HHHHHHHHHHHHHHHHH....", "...hHHHHHHHHHHHHHHh.....", "....hHHHHHHHHHHHHh......", ".....hhHHHHHHHHhh.......", "......hhhhhhhhhh........", V, V, V, V, V, V, V, V, V],
      ["........HHHHHHHH........", "......HHHHHHHHHHH.......", ".....HHHHHHHHHHHHH......", ".....HHHHHHHHHHHHHh.....", ".....HHHHhhhHHHHHHh.....", ".....HHHh....hhHHHh.....", ".....HHh........hhh.....", ".....HH.................", ".....Hh.................", V, V, V, V, V, V, V, V, V, V, V]),
    cab( // 3 curto crespo
      ["......HhHHhHHhHHh.......", "....hHHHHhHHHHhHHHh.....", "...HHhHHHHHhHHHHHhHH....", "...hHHHhHHHHHhHHHHHh....", "...HHHHHHhHHHHHhHHHH....", "...hHHh...hh...hHHh.....", "...HHh..........HHH.....", "...hH...........hHh.....", V, V, V, V, V, V, V, V, V, V, V, V],
      ["......HhHHhHHhHHh.......", "....hHHHHhHHHHhHHHh.....", "...HHhHHHHHhHHHHHhHH....", "...hHHHhHHHHHhHHHHHh....", "...HHHHHHhHHHHHhHHHH....", "...hHHHHHHHHhHHHHHh.....", "...HHhHHHHHHHHHhHHH.....", "....hHHhHHhHHhHHHh......", ".....hHHHHhHHHHHh.......", "......hhhhhhhhhh........", V, V, V, V, V, V, V, V, V, V],
      [".......HhHHhHHh.........", ".....hHHHHhHHHHh........", "....HHhHHHHHhHHHh.......", "....hHHHhHHHHHhHHh......", "....HHHHHHhHHHHHhh......", "....hHHh....hh..........", "....HHh.................", "....hH..................", V, V, V, V, V, V, V, V, V, V, V, V]),
    cab( // 4 cacheado médio
      [".....hHHHHHHHHHHh.......", "....HHhHHHHHHhHHHH......", "...HHHHHhHHHHHHhHHH.....", "..HHhHHHHHHhHHHHHHHH....", "..HHHHHhHHHHHHhHHHHH....", "..hHHHh........hHHHh....", "..HHHh..........HHHH....", "..hHHH..........hHHh....", "..HHHh...........HHH....", "..hHH............hHh....", "...hh.............h.....", V, V, V, V, V, V, V, V, V],
      [".....hHHHHHHHHHHh.......", "....HHhHHHHHHhHHHH......", "...HHHHHhHHHHHHhHHH.....", "..HHhHHHHHHhHHHHHHHH....", "..HHHHHhHHHHHHhHHHHH....", "..hHHHHHHHhHHHHHHHHh....", "..HHhHHHHHHHHhHHHHHH....", "..hHHHHhHHHHHHHHhHHh....", "...HHHHHHHhHHHHHHHH.....", "....hHHhHHHHhHHHHh......", ".....hhHHhHHHHhhh.......", ".......hhhhhhhh.........", V, V, V, V, V, V, V, V],
      ["......hHHHHHHHHh........", ".....HHhHHHHHHHHH.......", "....HHHHHhHHHHHHHh......", "....hHHHHHHHhHHHHh......", "....HHHHhHHHHHHhhh......", "....hHHHh...............", "....HHHh................", "....hHHH................", "....HHHh................", ".....hh.................", V, V, V, V, V, V, V, V, V, V]),
    cab( // 5 longo liso
      [".......HHHHHHHHH........", ".....HHHHHHHHHHHHH......", "....HHHHHHHHHHHHHHH.....", "...HHHHHHHHHHHHHHHHH....", "...HHHHHhhHHHHhhHHHH....", "...HHHh........hHHHH....", "...HHH..........HHHH....", "...HHH..........HHHH....", "...HHH..........HHHH....", "...HHH..........HHHH....", "...HHH..........HHHH....", "...HHh..........hHHH....", "...HHh..........hHHH....", "...HH............HHH....", "...HH............HHH....", "...Hh............hHH....", "...Hh............hHh....", "...h..............h.....", V, V],
      [".......HHHHHHHHH........", ".....HHHHHHHHHHHHH......", "....HHHHHHHHHHHHHHH.....", "...HHHHHHHHHHHHHHHHH....", "...HHHHHHHHHHHHHHHHH....", "...HHHHHHHHHHHHHHHHH....", "...HHHHHHHHHHHHHHHHH....", "...HHHHHHHHHHHHHHHHH....", "...HHHHHHHHHHHHHHHHH....", "...hHHHHHHHHHHHHHHHh....", "...HHHHHHHHHHHHHHHHH....", "...hHHHHHHHHHHHHHHHh....", "...HHHHHHHHHHHHHHHHH....", "...hHHHHHHHHHHHHHHHh....", "....HHHHHHHHHHHHHHH.....", "....hHHHHHHHHHHHHh......", ".....hhHHHHHHHHhh.......", ".......hhhhhhhh.........", V, V],
      ["........HHHHHHHH........", "......HHHHHHHHHHH.......", ".....HHHHHHHHHHHHH......", ".....HHHHHHHHHHHHHh.....", ".....HHHHhhhHHHHHHh.....", ".....HHHh...hHHHHHh.....", ".....HHH.....HHHHHh.....", ".....HHH.....hHHHH......", ".....HHH......HHHH......", ".....HHh......HHHH......", ".....HHh......hHHH......", ".....HH........HHh......", ".....HH........HHh......", ".....Hh........hH.......", ".....Hh........hH.......", ".....h..........h.......", V, V, V, V]),
    cab( // 6 coque alto
      ["..........HHHH..........", ".........HHHHHH.........", ".........hHHHHh.........", ".......HHHHHHHHHH.......", ".....HHHHHHHHHHHHHH.....", "....HHHHHHHHHHHHHHHH....", "...HHHHHhhHHHHhhHHHH....", "...HHHh........hHHHh....", "...HHh..........hHH.....", "...hh............hh.....", V, V, V, V, V, V, V, V, V, V],
      ["..........HHHH..........", ".........HHHHHH.........", ".........hHHHHh.........", ".......HHHHHHHHHH.......", ".....HHHHHHHHHHHHHH.....", "....HHHHHHHHHHHHHHHH....", "...HHHHHHHHHHHHHHHHH....", "...hHHHHHHHHHHHHHHh.....", "....hHHHHHHHHHHHHh......", ".....hhHHHHHHHHhh.......", "......hhhhhhhhhh........", V, V, V, V, V, V, V, V, V],
      ["..........HHHH..........", ".........HHHHHH.........", ".........hHHHHh.........", "........HHHHHHHHH.......", "......HHHHHHHHHHHH......", ".....HHHHHHHHHHHHHh.....", ".....HHHHhhhHHHHHHh.....", ".....HHHh....hhHHh......", ".....HHh................", ".....hh.................", V, V, V, V, V, V, V, V, V, V]),
    cab( // 7 tranças
      [".......HHHHHHHHH........", ".....HHHHHHHHHHHHH......", "....HHHHHHHHHHHHHHH.....", "...HHHHhHHHHHHhHHHHH....", "...HHHHHhhHHhhHHHHHH....", "...HHHh........hHHHH....", "...HHH..........HHHH....", "...hHh..........hHh.....", "...HHH..........HHH.....", "...hHh..........hHh.....", "...HHH..........HHH.....", "...hHh..........hHh.....", "...HHH..........HHH.....", "....h............h......", V, V, V, V, V, V],
      [".......HHHHHHHHH........", ".....HHHHHHHHHHHHH......", "....HHHHHHHHHHHHHHH.....", "...HHHHhHHHHHHhHHHHH....", "...HHHHHHHHHHHHHHHHH....", "...hHHHhHHHHHHhHHHh.....", "....HHH..hHHh..HHH......", "....hHh..HHHH..hHh......", "....HHH..hHHh..HHH......", "....hHh..HHHH..hHh......", "....HHH..hHHh..HHH......", "....hHh..HHHH..hHh......", "....HHH..hHHh..HHH......", ".....h....hh....h.......", V, V, V, V, V, V],
      ["........HHHHHHHH........", "......HHHHHHHHHHH.......", ".....HHHHHHHHHHHHH......", ".....HHHHhHHHHHhHHh.....", ".....HHHHHhhhHHHHHh.....", ".....HHHh....hHHHH......", ".....HHH......hHh.......", ".....hHh......HHH.......", ".....HHH......hHh.......", ".....hHh......HHH.......", ".....HHH......hHh.......", ".....hHh.......h........", "......h.................", V, V, V, V, V, V, V]),
    cab( // 8 afro
      ["......hHHHHHHHHHh.......", "....hHHHHHHHHHHHHHh.....", "...HHHHhHHHHHHhHHHHH....", "..HHHHHHHHHHHHHHHHHHH...", "..HHhHHHHHHHHHHHHhHH....", ".HHHHHHhHHHHHHhHHHHHH...", ".HHHHHHHHHHHHHHHHHHHH...", ".hHHHh..........hHHHh...", "..HHH............HHH....", "..hHH............HHh....", "...hh............hh.....", V, V, V, V, V, V, V, V, V],
      ["......hHHHHHHHHHh.......", "....hHHHHHHHHHHHHHh.....", "...HHHHhHHHHHHhHHHHH....", "..HHHHHHHHHHHHHHHHHHH...", "..HHhHHHHHHHHHHHHhHHH...", ".HHHHHHhHHHHHHhHHHHHH...", ".HHHHHHHHHHHHHHHHHHHH...", ".hHHHHhHHHHHHHHhHHHHh...", "..HHHHHHhHHHHhHHHHHH....", "..hHHhHHHHHHHHHHhHHh....", "...hHHHHhHHHHhHHHHh.....", "....hhHHHHhHHHHhh.......", "......hhhhhhhhh.........", V, V, V, V, V, V, V],
      [".......hHHHHHHHh........", ".....hHHHHHHHHHHH.......", "....HHHHhHHHHHhHHh......", "....HHHHHHHHHHHHHHh.....", "....HHhHHHHHHHHhHHh.....", "....HHHHHHhHHHHHHhh.....", "....hHHHh...............", ".....HHH................", ".....hHH................", "......hh................", V, V, V, V, V, V, V, V, V, V]),
    cab( // 9 ondulado no queixo
      [".......HHHHHHHHH........", ".....HHHHHHHHHHHHH......", "....HHHHHHHHHHHHHHH.....", "...HHHHHHHHHHHHHHHHH....", "...HHHHhhHHHHhhHHHHH....", "...HHHh........hHHHH....", "...HHH..........HHHH....", "...HHHh.........hHHH....", "...hHHH..........HHh....", "....HHh.........hHH.....", "...hHH...........HHh....", "....hh...........hh.....", V, V, V, V, V, V, V, V],
      [".......HHHHHHHHH........", ".....HHHHHHHHHHHHH......", "....HHHHHHHHHHHHHHH.....", "...HHHHHHHHHHHHHHHHH....", "...HHHHHHHHHHHHHHHHH....", "...hHHHHHHHHHHHHHHh.....", "...HHhHHHHHHHHhHHHH.....", "....HHHhHHHHHHHHHh......", "...hHHHHhHHhHHHHHHh.....", "....hHhHHHHHHhHHHh......", ".....h..hhhh...h........", V, V, V, V, V, V, V, V, V],
      ["........HHHHHHHH........", "......HHHHHHHHHHH.......", ".....HHHHHHHHHHHHH......", ".....HHHHHHHHHHHHHh.....", ".....HHHHhhhHHHHHHh.....", ".....HHHh...hHHHHHh.....", ".....HHH.....hHHHh......", ".....HHHh.....HHHH......", ".....hHHH....hHHh.......", "......HHh....HHH........", ".....hHH......hh........", "......hh................", V, V, V, V, V, V, V, V]),
  ];
  var HIJAB_SPR = {
    frente: [".......TTTTTTTTT........", ".....TTTTTTTTTTTTT......", "....TTTTTTTTTTTTTTT.....", "...TTTTTTTTTTTTTTTTT....", "...TTTt..........tTT....", "...TTt............tT....", "...TT..............T....", "...TTt.............T....", "...TTT.............T....", "...TTTt...........tT....", "...TTTT...........TT....", "....TTTt.........tTT....", "....TTTTt.......tTTT....", ".....TTTTTt...tTTTT.....", "......TTTTTTTTTTTT......", ".......tTTTTTTTTt.......", "........tTTTTTTt........", ".........tttttt.........", V, V],
    costas: [".......TTTTTTTTT........", ".....TTTTTTTTTTTTT......", "....TTTTTTTTTTTTTTT.....", "...TTTTTTTTTTTTTTTTT....", "...TTTTTTTTTTTTTTTTT....", "...tTTTTTTTTTTTTTTTt....", "...TTTTTTTTTTTTTTTTT....", "...tTTTTTTTTTTTTTTTt....", "...TTTTTTTTTTTTTTTTT....", "...tTTTTTTTTTTTTTTTt....", "....TTTTTTTTTTTTTTT.....", "....tTTTTTTTTTTTTt......", ".....TTTTTTTTTTTT.......", "......tTTTTTTTTt........", ".......tTTTTTTt.........", "........tttttt..........", V, V, V, V],
    perfil: ["........TTTTTTTT........", "......TTTTTTTTTTT.......", ".....TTTTTTTTTTTTT......", ".....TTTTTTTTTTTTTt.....", ".....TTTT........tt.....", ".....TTTt...............", ".....TTT................", ".....TTTt...............", ".....TTTT...............", ".....TTTTt..............", ".....TTTTT..............", "......TTTTt.............", "......TTTTTt............", ".......TTTTTTt..........", "........TTTTTTTt........", ".........tTTTTt.........", "..........tttt..........", V, V, V]
  };
  var EXTRAS = {
    oculos: { frente: ["...GGGGGGG..GGGGGGG.....", "...G.....G..G.....G.....", "...G.....GGGG.....G.....", "...G.....G..G.....G.....", "....GGGGG....GGGGG......"], linha: 8,
              perfil: [".........GGGGGGG........", ".........G.....G........", ".........G.....G........", "..........GGGGG........."], linhaP: 8 },
    brinco: { frente: ["....E.............E.....", "....E.............E....."], linha: 13,
              perfil: ["......E.................", "......E................."], linhaP: 13 }
  };

  /* ---------- compositor ---------- */
  var cacheSpr = {};
  function paletaDe(avatar) {
    var pele = PELE[avatar.pele || 0], roupa = ROUPAS[avatar.roupa || "social"] || ROUPAS.social;
    var mapa = { ".": null };
    var k;
    for (k in pele) mapa[k] = pele[k];
    for (k in roupa) mapa[k] = roupa[k];
    for (k in FIXAS) mapa[k] = FIXAS[k];
    mapa.u = clarear(pele.P);            // luz da pele
    mapa.i = clarear(roupa.J);           // luz da roupa
    mapa.c = sombra(roupa.C);            // sombra da calça
    mapa.b = sombra(roupa.B);            // sombra da bota
    var corCab = CABELO[(avatar.cabelo && avatar.cabelo.cor) || 0];
    mapa.H = corCab; mapa.h = sombra(corCab);
    var corHij = HIJAB[(avatar.corHijab || 0) % HIJAB.length];
    mapa.T = corHij; mapa.t = sombra(corHij);
    return mapa;
  }
  function sombra(hex) {
    var n = parseInt(hex.slice(1), 16);
    var r = Math.max(0, (n >> 16) - 40), g = Math.max(0, ((n >> 8) & 255) - 40), b = Math.max(0, (n & 255) - 40);
    return "rgb(" + r + "," + g + "," + b + ")";
  }
  function clarear(hex) {
    var n = parseInt(hex.slice(1), 16);
    var r = Math.min(255, (n >> 16) + 34), g = Math.min(255, ((n >> 8) & 255) + 34), b = Math.min(255, (n & 255) + 34);
    return "rgb(" + r + "," + g + "," + b + ")";
  }
  function pintar(cv, linhas, mapa, dy) {
    var c = cv.getContext("2d");
    for (var y = 0; y < linhas.length; y++) {
      var ln = linhas[y];
      for (var x = 0; x < ln.length; x++) {
        var cor = mapa[ln[x]];
        if (cor) { c.fillStyle = cor; c.fillRect(x, (dy || 0) + y, 1, 1); }
      }
    }
  }
  function montarFrame(avatar, vista, frame) {
    var chave = JSON.stringify([avatar.corpo, avatar.pele, avatar.cabelo, avatar.hijab,
      avatar.corHijab, avatar.mobilidade, avatar.roupa, avatar.oculos,
      avatar.brinco, vista, frame]);
    if (cacheSpr[chave]) return cacheSpr[chave];
    var cv = w.document.createElement("canvas");
    cv.width = 24; cv.height = 36;
    var mapa = paletaDe(avatar);
    var corpo = (avatar.mobilidade === "cadeira" ? CADEIRA : PE)[vista][frame];
    pintar(cv, corpo, mapa, 0);
    if (avatar.hijab) pintar(cv, HIJAB_SPR[vista], mapa, 0);
    else pintar(cv, CABELOS[(avatar.cabelo && avatar.cabelo.estilo) || 0][vista], mapa, 0);
    if (vista !== "costas") {
      if (avatar.oculos) pintar(cv, vista === "perfil" ? EXTRAS.oculos.perfil : EXTRAS.oculos.frente,
        mapa, vista === "perfil" ? EXTRAS.oculos.linhaP : EXTRAS.oculos.linha);
      if (avatar.brinco) pintar(cv, vista === "perfil" ? EXTRAS.brinco.perfil : EXTRAS.brinco.frente,
        mapa, vista === "perfil" ? EXTRAS.brinco.linhaP : EXTRAS.brinco.linha);
    }
    contornar(cv);                        // acabamento 16-bits: outline escuro
    cacheSpr[chave] = cv;
    return cv;
  }

  /* contorno automático: todo pixel transparente vizinho de um opaco vira
     linha escura, o traço fechado clássico dos sprites de SNES */
  function contornar(cv) {
    var c = cv.getContext("2d");
    var img = c.getImageData(0, 0, cv.width, cv.height);
    var d = img.data, W_ = cv.width, H_ = cv.height;
    var marca = [];
    function op(x, y) {
      if (x < 0 || y < 0 || x >= W_ || y >= H_) return false;
      return d[(y * W_ + x) * 4 + 3] > 0;
    }
    for (var y = 0; y < H_; y++)
      for (var x = 0; x < W_; x++) {
        var i = (y * W_ + x) * 4;
        if (d[i + 3] === 0 && (op(x - 1, y) || op(x + 1, y) || op(x, y - 1) || op(x, y + 1)))
          marca.push(i);
      }
    for (var k = 0; k < marca.length; k++) {
      var m = marca[k];
      d[m] = 0x10; d[m + 1] = 0x12; d[m + 2] = 0x1a; d[m + 3] = 255;
    }
    c.putImageData(img, 0, 0);
  }

  /* dir: 0 baixo, 1 esquerda, 2 direita, 3 cima; frame: 'parado'|'passo'
     O sprite nativo é 24×36, desenhado a 48×72 na tela. A ÂNCORA continua a
     mesma dos chamadores (x,y do tile - 18): os pés caem no fundo do tile. */
  function desenharAvatar(ctx, avatar, x, y, frame, dir) {
    var vista = dir === 3 ? "costas" : (dir === 0 ? "frente" : "perfil");
    frame = frame || "parado";
    // 'passo2' = passo com pernas trocadas: espelho horizontal do 'passo' nas
    // vistas simétricas (frente/costas); no perfil equivale ao próprio 'passo'
    var flipExtra = false;
    if (frame === "passo2") {
      frame = "passo";
      flipExtra = vista !== "perfil";
    }
    var cv = montarFrame(avatar, vista, frame);
    var cx = x - 8, cy = y - 20;          // 48 de largura centrado no tile de 32
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    // sombra projetada no chão
    ctx.fillStyle = "rgba(0,0,0,.32)";
    ctx.beginPath();
    ctx.ellipse(x + 16, y + 48, 13, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    var flip = (dir === 2) !== flipExtra;
    if (flip) { ctx.translate(cx + 48, cy); ctx.scale(-1, 1); ctx.drawImage(cv, 0, 0, 48, 72); }
    else { ctx.drawImage(cv, cx, cy, 48, 72); }
    ctx.restore();
  }

  function retratoAvatar(avatar) {
    var cv = w.document.createElement("canvas");
    cv.width = 128; cv.height = 128;
    var c = cv.getContext("2d");
    c.imageSmoothingEnabled = false;
    var g = c.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, "#1a2233"); g.addColorStop(1, "#0e1319");
    c.fillStyle = g; c.fillRect(0, 0, 128, 128);
    var f = montarFrame(avatar, "frente", "parado");
    // cabeça: colunas 4..20, linhas 0..16 ampliadas ×8 (16→128, encaixe exato)
    c.drawImage(f, 4, 0, 16, 16, 0, 0, 128, 128);
    c.strokeStyle = "#2c343d"; c.lineWidth = 4; c.strokeRect(0, 0, 128, 128);
    return cv;
  }

  /* ---------- tiles 16-BITS (32×32 nativos; variantes por posição e
     animação em 4 fases; luz do alto-esquerda, sombra na base) ---------- */
  var ANIMADOS = { agua: 1, mar: 1, console: 1, maquina: 1, mesa_pc: 1,
                   esteira: 1, smt: 1, forno: 1, camara_rf: 1, bebedouro: 1 };
  var cacheTile = {};
  function tileCv(id, fase, v) {
    var chave = id + "|" + (fase || 0) + "|" + (v || 0);
    if (cacheTile[chave]) return cacheTile[chave];
    var cv = w.document.createElement("canvas");
    cv.width = 32; cv.height = 32;
    var c = cv.getContext("2d");
    desenharTileEm(c, id, fase || 0, v || 0);
    cacheTile[chave] = cv;
    return cv;
  }
  function px(c, cor, x, y, w_, h_) { c.fillStyle = cor; c.fillRect(x, y, w_ || 1, h_ || 1); }
  function faixas(c, cores) {           // gradiente vertical em bandas duras
    var h = Math.ceil(32 / cores.length);
    for (var i = 0; i < cores.length; i++) px(c, cores[i], 0, i * h, 32, h);
  }
  function dither(c, cor, y0, y1, par) { // meio-tom xadrez entre duas bandas
    c.fillStyle = cor;
    for (var y = y0; y < y1; y++)
      for (var x = (y + (par || 0)) % 2; x < 32; x += 2) c.fillRect(x, y, 1, 1);
  }
  function rebite(c, x, y) { px(c, "#2b3138", x, y, 2, 2); px(c, "#8b97a6", x, y, 1, 1); }
  function desenharTileEm(c, id, fase, v) {
    var i, x, y;
    switch (id) {
      case "chao_lab":
        faixas(c, ["#262c34", "#242a31", "#22272e", "#20252b"]);
        px(c, "#2b323b", 0, 0, 16, 16); px(c, "#2b323b", 16, 16, 16, 16);      // xadrez
        dither(c, "#313a44", 0, 3, v);                                          // brilho do topo
        px(c, "#1a1f24", 31, 0, 1, 32); px(c, "#1a1f24", 0, 31, 32, 1);        // juntas
        px(c, "#333c46", 0, 0, 32, 1); px(c, "#333c46", 0, 0, 1, 32);
        if (v === 2) px(c, "#39434e", 8, 20, 3, 1);                             // risco de uso
        if (v === 1) {                                                          // grade de ventilação
          px(c, "#1a1f24", 22, 22, 8, 6);
          for (i = 0; i < 3; i++) px(c, "#39434e", 23, 23 + i * 2, 6, 1);
        }
        break;
      case "parede":
        faixas(c, ["#3d454e", "#39414a", "#343c44", "#2e353c"]);
        for (y = 0; y < 32; y += 8)
          for (x = ((y / 8) % 2) * 8 - 8; x < 32; x += 16) {
            var bx = Math.max(0, x), bw = Math.min(15, 32 - bx);
            px(c, "#434c56", bx, y + 1, bw, 6);
            px(c, "#4d5762", bx, y + 1, bw, 1);                                 // luz do tijolo
            px(c, "#262c31", bx, y + 7, bw, 1);                                 // rejunte
          }
        px(c, "#20262b", 0, 31, 32, 1);
        break;
      case "mesa":
        px(c, "#2a2119", 0, 26, 32, 6);                                         // sombra ao chão
        faixas(c, ["#6b563b", "#5d4a33", "#523f2a", "#463523"]);
        px(c, "#7d6647", 0, 0, 32, 3);                                          // tampo iluminado
        for (i = 0; i < 4; i++) px(c, "#4a3a28", 0, 6 + i * 6, 32, 1);          // veios
        px(c, "#33281c", 0, 24, 32, 2);
        px(c, "#33281c", 2, 10, 3, 16); px(c, "#33281c", 27, 10, 3, 16);        // pés
        px(c, "#241b12", 2, 24, 3, 2); px(c, "#241b12", 27, 24, 3, 2);
        if (v === 1) {                                                          // papel sobre a mesa
          px(c, "#ece6d4", 8, 4, 9, 7); px(c, "#c9c2ae", 8, 10, 9, 1);
          px(c, "#8b95a5", 10, 6, 6, 1); px(c, "#8b95a5", 10, 8, 4, 1);
        }
        if (v === 3) {                                                          // ferramenta
          px(c, "#7d8894", 20, 5, 8, 2); px(c, "#565f6a", 26, 4, 3, 4); px(c, "#3a424b", 21, 7, 5, 1);
        }
        break;
      case "console":
        faixas(c, ["#333c47", "#2c343e", "#262d36", "#20262e"]);
        px(c, "#12161c", 3, 3, 26, 13); px(c, "#0c0f13", 4, 4, 24, 11);         // moldura + tela
        px(c, "#123c2e", 5, 5, 22, 9);                                          // fundo da tela
        for (i = 0; i < 5; i++)                                                 // gráfico de barras vivo
          px(c, i === fase % 5 ? "#8fe0aa" : "#3f8a5f", 7 + i * 4, 12 - (2 + ((i * 3 + fase) % 5)), 3, 2 + ((i * 3 + fase) % 5));
        px(c, fase % 2 ? "#f0c46c" : "#8a6a2a", 24, 5, 2, 2);                   // led
        px(c, "#31383f", 2, 18, 28, 11);                                        // painel
        for (i = 0; i < 4; i++) px(c, "#454f5a", 4 + i * 7, 20, 5, 2);
        for (i = 0; i < 4; i++) px(c, fase % 4 === i ? "#6b9cc8" : "#3a4652", 4 + i * 7, 24, 5, 3);
        px(c, "#161b21", 0, 30, 32, 2);
        break;
      case "maquina":
        faixas(c, ["#161b21", "#141920", "#12161c", "#101419"]);
        c.strokeStyle = fase % 2 ? "#e6b850" : "#9a7a30"; c.lineWidth = 2;
        c.beginPath(); c.arc(16, 16, 12, 0, Math.PI * 2); c.stroke();
        c.strokeStyle = fase % 2 ? "#9a7a30" : "#e6b850";
        c.beginPath(); c.arc(16, 16, 7, 0, Math.PI * 2); c.stroke();
        px(c, "#ffe9a8", 14, 14, 4, 4); px(c, "#f0c46c", 13, 13, 2, 2);
        for (i = 0; i < 8; i++) {                                               // faíscas orbitais
          var a = (fase / 4 + i / 8) * Math.PI * 2;
          px(c, "#7fd4ff", Math.round(15 + Math.cos(a) * 14), Math.round(15 + Math.sin(a) * 14), 2, 2);
        }
        break;
      case "porta":
        faixas(c, ["#3d454e", "#39414a", "#343c44", "#2e353c"]);
        px(c, "#20262b", 4, 2, 24, 30);
        px(c, "#465059", 6, 4, 20, 26); px(c, "#525d68", 6, 4, 20, 2);          // folha + luz
        px(c, "#39434c", 8, 8, 16, 9); px(c, "#39434c", 8, 20, 16, 8);          // almofadas
        px(c, "#2b333a", 8, 16, 16, 1);
        px(c, "#f0c46c", 22, 17, 3, 3); px(c, "#8a6a2a", 23, 19, 1, 1);         // maçaneta
        break;
      case "grama":
        faixas(c, ["#46583a", "#415236", "#3a4a30", "#35442c"]);
        for (i = 0; i < 10; i++) {                                              // tufos determinísticos
          x = (i * 13 + v * 7) % 30; y = (i * 11 + v * 5) % 28;
          px(c, "#54683f", x, y, 2, 1); px(c, "#54683f", x + 1, y - 1, 1, 1);
        }
        for (i = 0; i < 6; i++) px(c, "#2c3823", (i * 17 + v * 9) % 31, (i * 7 + 13) % 29, 2, 1);
        if (v === 3) { px(c, "#d8c26c", 9, 9, 2, 2); px(c, "#8a5a3a", 10, 11, 1, 2); }  // flor rara
        break;
      case "terra":
        faixas(c, ["#57493a", "#4f4234", "#473b2d", "#3e3326"]);
        for (i = 0; i < 7; i++) px(c, "#5f5140", (i * 11 + v * 3) % 29, (i * 13 + v * 7) % 30, 2 + (i % 2), 1);
        for (i = 0; i < 5; i++) px(c, "#352b1f", (i * 17 + v * 5) % 30, (i * 9 + 4) % 29, 2, 1);
        break;
      case "asfalto":
        faixas(c, ["#3a3f46", "#373c42", "#33373d", "#2f3339"]);
        dither(c, "#42474f", 0, 2, v);
        for (i = 0; i < 5; i++) px(c, "#282c31", (i * 13 + v * 11) % 30, (i * 17 + v * 3) % 30, 2, 1);
        if (v % 2) px(c, "#23262b", 6, 22, 8, 1);                               // trinca fina
        if (v === 3) {                                                          // bueiro
          px(c, "#22262b", 20, 18, 9, 9); px(c, "#3a4046", 21, 19, 7, 7);
          for (i = 0; i < 3; i++) px(c, "#22262b", 22, 20 + i * 2, 5, 1);
        }
        break;
      case "agua": case "mar":
        faixas(c, ["#1d3d52", "#1b394c", "#193546", "#173140"]);
        for (i = 0; i < 4; i++) {                                               // ondas com espuma
          y = 4 + i * 8 + (i % 2 ? 2 : 0);
          x = ((fase * 3 + i * 9 + v * 4) % 24);
          px(c, "#2a5570", x, y, 10, 2);
          px(c, "#3f7396", x + 1, y, 8, 1);
          px(c, "#9fc6dd", x + 2, y - 1, 3, 1);
        }
        dither(c, "#25506a", 28, 32, fase % 2);
        px(c, "#cfe6f2", (7 + fase * 5 + v * 3) % 28, (6 + v * 7) % 26, 2, 1);   // brilho especular
        break;
      case "ponte_pista":
        faixas(c, ["#57503f", "#524b3b", "#4d4638", "#454034"]);
        for (i = 0; i < 4; i++) {                                               // tábuas
          px(c, "#5f5843", 0, i * 8, 32, 2);
          px(c, "#38332a", 0, i * 8 + 6, 32, 1);
        }
        px(c, "#e6b850", 14, 2, 4, 2); px(c, "#e6b850", 14, 28, 4, 2);          // faixa central
        rebite(c, 3, 4); rebite(c, 27, 12); rebite(c, 3, 20); rebite(c, 27, 28);
        break;
      case "guarda_corpo":
        px(c, "#525d68", 0, 10, 32, 2); px(c, "#39434c", 0, 12, 32, 2);         // corrimão
        px(c, "#313a42", 4, 14, 3, 18); px(c, "#313a42", 25, 14, 3, 18);        // montantes
        px(c, "#434c56", 4, 14, 1, 18); px(c, "#434c56", 25, 14, 1, 18);
        px(c, "#39434c", 0, 22, 32, 2);                                         // travessa
        break;
      case "torre":
        px(c, "#39414a", 12, 0, 8, 32); px(c, "#4d5762", 12, 0, 2, 32);         // fuste + luz
        px(c, "#262d33", 18, 0, 2, 32);
        px(c, "#2e353c", 2, 4, 28, 3); px(c, "#2e353c", 5, 16, 22, 3);          // travessas
        px(c, "#20262b", 2, 6, 28, 1); px(c, "#20262b", 5, 18, 22, 1);
        rebite(c, 13, 8); rebite(c, 17, 22);
        break;
      case "aco_chapa":
        faixas(c, ["#6b7581", "#636c78", "#5a636e", "#525a64"]);
        px(c, "#79838f", 0, 0, 32, 2); px(c, "#454d56", 0, 29, 32, 3);
        px(c, "#4a525c", 0, 15, 32, 1);                                         // emenda
        rebite(c, 5, 6); rebite(c, 24, 6); rebite(c, 5, 22); rebite(c, 24, 22);
        if (v === 1) px(c, "#7a5a3a", 20, 10, 4, 2);                            // mancha
        break;
      case "casco":
        faixas(c, ["#796255", "#6e574d", "#61493f", "#523d34"]);
        px(c, "#86705f", 0, 0, 32, 2);
        px(c, "#463630", 0, 14, 32, 2);                                         // costura de chapas
        rebite(c, 4, 5); rebite(c, 15, 5); rebite(c, 26, 5);
        rebite(c, 9, 22); rebite(c, 20, 22); rebite(c, 29, 22);
        if (v === 2) { px(c, "#8a5a3a", 12, 18, 5, 2); px(c, "#6b3d26", 13, 20, 3, 1); }  // escorrido
        break;
      case "grua":
        px(c, "#8a6a2a", 12, 0, 8, 32); px(c, "#c29a44", 12, 0, 2, 32);         // torre amarela
        px(c, "#5c4418", 18, 0, 2, 32);
        px(c, "#6b5220", 0, 6, 32, 3); px(c, "#8a6a2a", 0, 6, 32, 1);           // lança
        px(c, "#6b5220", 8, 18, 18, 3);
        px(c, "#2b3138", 4, 9, 1, 8); px(c, "#2b3138", 4, 17, 3, 2);            // cabo + gancho
        break;
      case "caixote":
        px(c, "#241a10", 2, 28, 30, 3);                                         // sombra
        faixas(c, ["#7d6340", "#74593a", "#6b5334", "#5c452a"]);
        px(c, "#8d7350", 2, 2, 28, 3);
        px(c, "#54401f", 0, 0, 32, 1); px(c, "#54401f", 0, 15, 32, 2);          // cintas
        px(c, "#54401f", 15, 0, 2, 32);
        px(c, "#3d2e15", 0, 30, 32, 2);
        rebite(c, 3, 3); rebite(c, 27, 3); rebite(c, 3, 26); rebite(c, 27, 26);
        break;
      case "ferrugem":
        faixas(c, ["#6b7581", "#636c78", "#5a636e", "#525a64"]);
        px(c, "#7a4a30", 8, 8, 14, 12); px(c, "#8a5a3a", 10, 9, 11, 8);
        px(c, "#9a6a44", 12, 10, 7, 4); px(c, "#6b3d26", 16, 18, 8, 6);
        dither(c, "#7a4a30", 20, 26, v);
        px(c, "#5c3520", 12, 24, 4, 3);
        break;
      case "tapete":
        faixas(c, ["#4a3a44", "#44353e", "#3e3039", "#382b33"]);
        px(c, "#5a4653", 2, 2, 28, 28); px(c, "#3a2c34", 5, 5, 22, 22);
        px(c, "#4a3a44", 8, 8, 16, 16); px(c, "#d8a23a", 15, 15, 2, 2);         // medalhão
        break;
      case "quadro":
        faixas(c, ["#3d454e", "#39414a", "#343c44", "#2e353c"]);
        px(c, "#161b21", 3, 3, 26, 22); px(c, "#f2ead6", 5, 5, 22, 18);         // papel
        px(c, "#6b9cc8", 7, 7, 8, 6); px(c, "#d8a23a", 17, 8, 8, 2);            // figura + título
        px(c, "#8b95a5", 7, 16, 18, 1); px(c, "#8b95a5", 7, 19, 14, 1);         // linhas de texto
        px(c, "#b8552e", 22, 17, 3, 3);                                         // carimbo
        break;
      /* ---------- escritório ---------- */
      case "carpete":
        faixas(c, ["#3a352c", "#37322a", "#332e27", "#2f2b24"]);
        dither(c, "#413b31", 0, 32, v);                                         // granulado do tecido
        px(c, "#2a251f", 0, 31, 32, 1); px(c, "#2a251f", 31, 0, 1, 32);
        if (v === 2) px(c, "#443d33", 6, 12, 12, 1);                            // marca de passagem
        break;
      case "baia":
        px(c, "#241f18", 0, 26, 32, 6);                                         // sombra ao chão
        faixas(c, ["#6b6252", "#605747", "#554d3e", "#494236"]);
        px(c, "#7d7362", 0, 0, 32, 3);                                          // topo da divisória
        for (i = 0; i < 5; i++) px(c, "#544c3f", 0, 6 + i * 5, 32, 1);          // trama do tecido
        px(c, "#332e26", 0, 25, 32, 2);
        break;
      case "mesa_pc":
        px(c, "#241f18", 0, 26, 32, 6);
        faixas(c, ["#6b563b", "#5d4a33", "#523f2a", "#463523"]);
        px(c, "#7d6647", 0, 0, 32, 3);
        px(c, "#22262b", 8, 4, 17, 12); px(c, "#12161c", 9, 5, 15, 10);         // monitor
        px(c, fase % 2 ? "#7fb3d5" : "#5a8bab", 10, 6, 13, 8);                  // tela
        for (i = 0; i < 3; i++) px(c, "#2f4e63", 11, 7 + i * 2, 8 - i * 2, 1);
        px(c, "#3a332a", 14, 16, 5, 2); px(c, "#3a332a", 11, 18, 11, 1);        // pé do monitor
        px(c, "#cdc6b6", 6, 21, 20, 4); px(c, "#a49c8c", 6, 24, 20, 1);         // teclado
        px(c, "#33281c", 0, 24, 32, 2);
        break;
      case "flip":
        px(c, "#241f18", 0, 28, 32, 4);
        px(c, "#3a332a", 6, 26, 3, 6); px(c, "#3a332a", 23, 26, 3, 6);          // tripé
        px(c, "#efe6d3", 4, 2, 24, 25);                                          // folha
        px(c, "#c9bfa6", 4, 2, 24, 2);                                           // presilha
        px(c, "#c98f4f", 7, 7, 14, 2);                                           // título escrito
        px(c, "#6b6252", 7, 12, 18, 1); px(c, "#6b6252", 7, 15, 12, 1);
        px(c, "#6b6252", 7, 18, 16, 1);
        if (v === 1) { px(c, "#3d6b52", 7, 21, 6, 3); px(c, "#ef6b5e", 15, 21, 4, 3); }
        break;
      case "bebedouro":
        px(c, "#241f18", 0, 27, 32, 5);
        faixas(c, ["#d7dbe0", "#c6cbd1", "#b4bac1", "#a0a7af"]);
        px(c, "#8f959c", 0, 0, 32, 2);
        px(c, "#5a8bab", 10, 3, 12, 12);                                          // garrafão
        px(c, "#7fb3d5", 11, 4, 10, 10);
        px(c, "#e8f2f7", 12, 5, 3, 6);                                            // brilho da água
        px(c, "#3a424b", 13, 17, 6, 3);                                           // torneira
        px(c, fase % 2 ? "#7fb3d5" : "#5a8bab", 15, 20, 1, 3);                    // pingo
        px(c, "#8f959c", 6, 26, 20, 2);
        break;
      case "porta_vidro":
        faixas(c, ["#3d454e", "#39414a", "#343c44", "#2e353c"]);
        px(c, "#5a4c36", 3, 1, 26, 30);                                           // caixilho
        px(c, "#5a7d92", 5, 3, 22, 26);                                           // vidro
        px(c, "#7fb3d5", 6, 4, 8, 24);                                            // reflexo
        px(c, "#5a4c36", 15, 3, 2, 26);                                           // montante
        px(c, "#c9c2b0", 12, 16, 3, 5); px(c, "#c9c2b0", 18, 16, 3, 5);           // puxadores
        break;
      /* ---------- chão de fábrica ---------- */
      case "piso_epoxi":
        faixas(c, ["#33383a", "#303537", "#2d3234", "#2a2f31"]);
        px(c, "#3a4042", 0, 0, 16, 16); px(c, "#3a4042", 16, 16, 16, 16);
        dither(c, "#3f4649", 0, 3, v);
        px(c, "#23282a", 31, 0, 1, 32); px(c, "#23282a", 0, 31, 32, 1);
        // sem faixa de circulacao no piso: como a variante cai em 1 de cada 4
        // tiles, ela virava tracinho espalhado em vez de faixa continua
        if (v === 1) px(c, "#2f3436", 6, 22, 9, 1);                              // risco de uso
        break;
      case "esteira":
        faixas(c, ["#2a2f31", "#272c2e", "#24292b", "#212628"]);
        px(c, "#3f4649", 0, 4, 32, 24);                                           // tapete
        px(c, "#4d5457", 0, 4, 32, 1); px(c, "#1b2022", 0, 27, 32, 1);
        for (i = 0; i < 4; i++) {                                                  // travessas que andam
          x = ((i * 8) + fase * 2) % 32;
          px(c, "#575e61", x, 5, 2, 22);
        }
        px(c, "#8f959c", 0, 2, 32, 2); px(c, "#8f959c", 0, 28, 32, 2);            // guias laterais
        break;
      case "smt":
        faixas(c, ["#c6cbd1", "#b4bac1", "#a0a7af", "#8f959c"]);
        px(c, "#22262b", 3, 4, 26, 18);                                            // janela da máquina
        px(c, "#12161c", 4, 5, 24, 16);
        px(c, "#3d6b52", 6, 15, 20, 5);                                            // placa embaixo
        px(c, "#c9a23a", 8, 16, 2, 2); px(c, "#c9a23a", 14, 17, 2, 2);
        px(c, "#7fb3d5", 20, 16, 3, 2);
        x = 6 + ((fase * 5) % 18);
        px(c, "#e8e4da", x, 7, 5, 5); px(c, "#5a6a75", x + 1, 12, 3, 2);           // cabeça pick and place
        px(c, fase % 2 ? "#34d07f" : "#1d6b45", 25, 24, 3, 3);                     // led de ciclo
        px(c, "#6b7278", 0, 29, 32, 3);
        break;
      case "forno":
        faixas(c, ["#8f959c", "#7d848a", "#6b7278", "#5a6167"]);
        px(c, "#2a2018", 2, 8, 28, 16);                                            // boca do túnel
        var q2 = ["#4a2a10", "#8c4a12", "#c9702a", "#e8942f"][fase % 4];
        px(c, q2, 4, 10, 24, 12);                                                  // brasa
        px(c, "#f4c07a", 4, 10, 24, 2);
        for (i = 0; i < 5; i++) px(c, "#3a2416", 5 + i * 5, 12, 1, 9);             // grelha
        px(c, "#c9a23a", 3, 3, 5, 3); px(c, "#ef6b5e", 24, 3, 5, 3);               // painel
        px(c, "#4a5157", 0, 27, 32, 5);
        break;
      case "camara_rf":
        faixas(c, ["#4a5157", "#434a50", "#3c4349", "#353c42"]);
        px(c, "#22262b", 2, 2, 28, 20);                                            // corpo blindado
        px(c, "#161b21", 4, 4, 24, 16);
        for (i = 0; i < 6; i++) {                                                   // espuma anecoica
          for (var k2 = 0; k2 < 4; k2++)
            px(c, (i + k2) % 2 ? "#2b3138" : "#20252b", 5 + i * 4, 5 + k2 * 4, 3, 3);
        }
        px(c, fase % 2 ? "#7fb3d5" : "#2f4e63", 24, 6, 3, 3);                       // led de medição
        px(c, "#c9a23a", 24, 12, 3, 2);
        px(c, "#8f959c", 3, 24, 26, 5); px(c, "#5a6167", 3, 24, 26, 1);            // painel de comando
        for (i = 0; i < 4; i++) px(c, fase % 4 === i ? "#34d07f" : "#2a3a31", 5 + i * 6, 26, 4, 2);
        break;
      case "bancada":
        px(c, "#241f18", 0, 27, 32, 5);
        faixas(c, ["#8f959c", "#7d848a", "#6b7278", "#5a6167"]);
        px(c, "#a0a7af", 0, 0, 32, 3);                                              // tampo de inox
        px(c, "#4a5157", 0, 8, 32, 1);
        px(c, "#3a4148", 2, 12, 28, 12);                                            // gavetas
        for (i = 0; i < 3; i++) { px(c, "#5a6167", 3, 13 + i * 4, 26, 3);
                                  px(c, "#8f959c", 13, 14 + i * 4, 6, 1); }
        if (v === 1) { px(c, "#3d6b52", 6, 4, 9, 4); px(c, "#c9a23a", 7, 5, 2, 2); }  // placa em teste
        break;
      case "palete":
        px(c, "#241f18", 0, 28, 32, 4);
        px(c, "#6b563b", 0, 24, 32, 5);                                             // estrado
        for (i = 0; i < 4; i++) px(c, "#4a3a28", 1 + i * 8, 25, 2, 3);
        px(c, "#a8825a", 3, 8, 26, 16);                                             // caixas
        px(c, "#8c6a44", 3, 8, 26, 2); px(c, "#8c6a44", 15, 8, 2, 16);
        px(c, "#efe6d3", 6, 12, 7, 5); px(c, "#efe6d3", 19, 12, 7, 5);              // etiquetas
        px(c, "#c98f4f", 7, 13, 5, 1); px(c, "#c98f4f", 20, 13, 5, 1);
        break;
      case "prateleira":
        faixas(c, ["#4a5157", "#434a50", "#3c4349", "#353c42"]);
        px(c, "#2a3036", 0, 0, 3, 32); px(c, "#2a3036", 29, 0, 3, 32);              // montantes
        for (i = 0; i < 3; i++) {
          px(c, "#6b7278", 0, 4 + i * 10, 32, 2);                                    // prateleiras
          px(c, ["#3d6b52", "#8c6a44", "#5a8bab"][(i + v) % 3], 5, 6 + i * 10, 9, 4);
          px(c, ["#8c6a44", "#5a8bab", "#3d6b52"][(i + v) % 3], 17, 6 + i * 10, 9, 4);
        }
        break;
      default:
        faixas(c, ["#2b323b", "#272d35", "#242a31", "#20252b"]);
    }
  }
  function desenharTile(ctx, id, x, y, t, v) {
    var fase = ANIMADOS[id] ? Math.floor((t || 0) * 3) % 4 : 0;
    ctx.drawImage(tileCv(id, fase, (v || 0) % 4), x, y, 32, 32);
  }

  /* ---------- retrato do chefe ----------
     Arte dedicada, em ARQUIVO: ela só vai para o DOM, nunca para o canvas,
     então não há risco de "sujar" o contexto em file://. Nada mais no jogo
     leva imagem ao canvas: o chefe deixou de vir de folha e passou a ser um
     avatar do corpo.js, desenhado por código. */
  var RETRATO_CHEFE = new w.Image();
  RETRATO_CHEFE.src = (/\/aulas\//.test(w.location.pathname) ? "../" : "") +
    "assets/img/jogo/chefe/busto.png";

  /* O boneco de 24×36 daqui virou o motor de reserva. Quem desenha personagem
     é o corpo.js, em 48×72, e a delegação acontece AQUI para que todos os
     chamadores (mapa, cena, editor, diálogo, depoimento, reunião) troquem de
     motor sem mudar uma linha. Se o corpo.js não carregar, o jogo continua
     desenhando com o motor antigo em vez de ficar sem gente na tela. */
  function avatarNovo() { return w.Corpo && w.Corpo.desenharAvatar; }

  w.Sprites = {
    PELE: PELE, CABELO: CABELO, HIJAB: HIJAB, ROUPAS: ROUPAS, CABELOS: CABELOS,
    desenharAvatar: function (ctx, avatar, x, y, quadro, dir) {
      if (avatarNovo()) return w.Corpo.desenharAvatar(ctx, avatar, x, y, quadro, dir);
      return desenharAvatar(ctx, avatar, x, y, quadro, dir);
    },
    retratoAvatar: function (avatar, expressao) {
      if (w.Corpo && w.Corpo.retratoAvatar) return w.Corpo.retratoAvatar(avatar, expressao);
      return retratoAvatar(avatar);
    },
    desenharTile: desenharTile,
    tileCv: tileCv,
    RETRATO_CHEFE: RETRATO_CHEFE,
    /* o motor antigo continua alcançável, para comparação lado a lado */
    _antigo: { desenharAvatar: desenharAvatar, retratoAvatar: retratoAvatar }
  };
})(window);
