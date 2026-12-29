/* ============================================================
   UAI-FI, depoimento.js
   O DEPOIMENTO À CÂMERA, a assinatura do formato e o canal da causa
   invisível: a pessoa diz, olhando para a lente, o que não disse na
   reunião. Um depoimento destravado vale mais que um achado comum na
   hora de convencer (ver reuniao.js).

   Visual: parede lisa de cor própria do personagem, retrato ampliado
   ao centro, tarja inferior com nome e cargo, e a caixa de fala do
   dialogo.js por cima. A cena não rola e não tem controle nenhum
   além de avançar a fala.
   ============================================================ */
(function (w, d) {
  "use strict";

  /* uma parede por pessoa: o espectador reconhece quem fala antes de
     ler a tarja, que é como o formato ensina o elenco sem apresentá-lo */
  var CORES = {
    chefe:    "#4a3a26",
    gestor:   "#2f3a44",
    waguinho: "#3d3226",
    nayara:   "#2f4438",
    teo:      "#453026",
    cris:     "#3a3040",
    otavio:   "#42382a",
    marli:    "#38332c",
    bruno:    "#2b3a48",
    sandra:   "#3f2e2e",
    ivo:      "#33342c",
    claudia:  "#2e3138",
    kaua:     "#3a3a30"
  };

  var elCena, elParede, elRetrato, elNome, elCargo;
  var cb = null;

  function els() {
    elCena = d.getElementById("depo");
    if (!elCena) return;
    elParede = elCena.querySelector(".parede");
    elRetrato = d.getElementById("depo-retrato");
    elNome = d.getElementById("depo-nome");
    elCargo = d.getElementById("depo-cargo");
  }

  function fonte(quem) {
    if (quem === "chefe") {
      return { nome: "Leonardo", cargo: "Diretor-Geral da UAI-FI",
               src: w.ChefeArte ? w.ChefeArte.retrato("neutro") : null,
               cor: CORES.chefe };
    }
    if (quem === "gestor") {
      var av = w.JOGO.state.avatar;
      return { nome: (av && av.nome) || "Você", cargo: "Gestão da produção",
               img: av ? w.Sprites.retratoAvatar(w.Arte ? w.Arte.avatarDoJogador(av) : av) : null,
               cor: CORES.gestor };
    }
    return { nome: quem.nome || "?", cargo: quem.cargo || "",
             img: quem.retrato || null, src: quem.src || null, cor: null };
  }

  function fechar() {
    if (elCena) elCena.classList.remove("aberto");
    var f = cb; cb = null;
    if (f) f();
  }

  /* abrir(cfg[, aoFechar]) — cfg = {id, quem, cor, falas:[string]}
     `quem` aceita 'chefe', 'gestor' ou {nome, cargo, retrato} */
  function abrir(cfg, aoFechar) {
    if (!elCena) els();
    var r = fonte(cfg.quem);
    var idCurto = cfg.id ? cfg.id.split("_").pop() : "";
    var cor = cfg.cor || r.cor || CORES[idCurto] || "#332d24";

    elParede.style.background =
      "radial-gradient(ellipse at 50% 34%, " + cor + " 0%, rgba(0,0,0,.88) 78%)";
    if (r.src || r.img) {
      elRetrato.style.display = "";
      elRetrato.src = r.src ? r.src : (r.img.toDataURL ? r.img.toDataURL() : r.img.src);
    } else {
      elRetrato.style.display = "none";
    }
    elNome.textContent = r.nome;
    elCargo.textContent = r.cargo;
    elCena.classList.add("aberto");

    /* registra uma vez só: é este id que a reunião de aprovação consulta
       depois, para saber se a carta forte está na mesa */
    var s = w.JOGO.state;
    if (cfg.id && s.depoimentos.indexOf(cfg.id) < 0) {
      s.depoimentos.push(cfg.id);
      w.JOGO.save();
      w.JOGO.ui.toast("🎥 Depoimento: <b>" + w.JOGO.esc(r.nome) + "</b>");
    }
    if (w.AudioJ) w.AudioJ.bleep("camera");

    cb = aoFechar || null;
    /* a caixa de fala vai SEM miniatura: o retrato grande já está na tela,
       e dois retratos da mesma pessoa na mesma cena competem entre si */
    var falas = cfg.falas.map(function (t) {
      return { quem: { nome: r.nome, tag: "à câmera" }, texto: t };
    });
    w.Dialogo.falar(falas, fechar);
  }

  function tem(id) { return w.JOGO.state.depoimentos.indexOf(id) >= 0; }

  if (d.readyState !== "loading") els();
  else d.addEventListener("DOMContentLoaded", els);

  w.Depoimento = { abrir: abrir, tem: tem, CORES: CORES };
})(window, document);
