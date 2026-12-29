/* ============================================================
   UAI-FI, conteudo_ep00.js
   EPISÓDIO 00, o piloto. Livre, sem trava: é o tutorial e o contrato
   do jogo. Abre a série (cold open + vinheta + criação do
   personagem) e termina com o chefe fazendo a pergunta que o aluno
   ainda não sabe responder, mandando abrir a Aula 01 no aplicativo.

   Tom: o chefe erra o ESTILO, nunca o CONCEITO. A metáfora sai torta,
   o discurso é longo demais, mas a decisão de produção é certeira.
   ============================================================ */
(function (w) {
  "use strict";

  /* ---------- cold open ----------
     A cena cômica antes da abertura, como manda o formato: o chefe
     discursando sobre sinergia enquanto a empresa deixa de entregar
     quatrocentos e vinte aparelhos por mês. */
  var COLD = {
    fundo: "reuniao",
    falas: [
      { quem: "chefe", humor: "empolgado",
        texto: "Pessoal! Antes de qualquer coisa: sinergia. Sinergia é quando duas coisas juntas dão mais do que separadas." },
      { quem: "chefe", humor: "feliz",
        texto: "Tipo pão de queijo e café. Ou, no nosso caso, o roteador e a antena. Que já vêm juntos. De fábrica." },
      { quem: "chefe", humor: "neutro",
        texto: "Enfim. A UAI-FI vendeu quatro mil e duzentos aparelhos no mês passado. E entregou três mil setecentos e oitenta." },
      { quem: "chefe", humor: "pensativo",
        texto: "Quatrocentos e vinte clientes quiseram comprar e não levaram. Ninguém aqui sabe me dizer por quê. Eu também não." },
      { quem: "chefe", humor: "empolgado",
        texto: "Por isso eu contratei alguém. Que chega hoje. Agora. Provavelmente está parado ali na recepção, ouvindo tudo isso." }
    ]
  };

  /* ---------- tag: a piada que fecha o episódio ---------- */
  var TAG = {
    fundo: "recepcao",
    falas: [
      { quem: { nome: "Cris Balbino", tag: "Administrativo", elenco: "cris" },
        texto: "Terceira pessoa que ele contrata para descobrir o mesmo número." },
      { quem: { nome: "Cris Balbino", tag: "à câmera", elenco: "cris" },
        texto: "Mas essa é a primeira que perguntou onde fica o chão de fábrica antes de perguntar onde fica o café." },
      { quem: { nome: "Cris Balbino", tag: "à câmera", elenco: "cris" },
        texto: "Eu dou seis meses. Que já é o dobro do último." }
    ]
  };

  function abrirSerie() {
    w.Abertura.coldOpen(COLD, function () {
      w.Abertura.vinheta(function () {
        w.JOGO.trocarCena("editor");
      });
    });
  }

  /* ---------- a pergunta que fecha o piloto ----------
     As três respostas são plausíveis e nenhuma é boa: o ponto é o aluno
     descobrir que ainda não tem como saber, que é exatamente o gancho da
     Aula 01. Ninguém é punido por errar aqui, e é de propósito. */
  function perguntaFinal() {
    var s = w.JOGO.state;
    w.Dialogo.falar([
      { quem: "chefe", humor: "feliz",
        texto: (s.avatar && s.avatar.nome ? s.avatar.nome + ", " : "") +
               "primeiro dia, primeira reunião, primeira pergunta. Direto ao ponto." },
      { quem: "chefe", humor: "neutro",
        texto: "A gente vende quatro mil e duzentos por mês e entrega três mil setecentos e oitenta. " +
               "Quatrocentos e vinte aparelhos que o cliente quis e não levou. Onde é que está o problema?" }
    ], function () {
      w.Dialogo.escolher("O que você responde?", [
        { rotulo: "Falta gente na produção.", acao: fechar },
        { rotulo: "A demanda cresceu rápido demais.", acao: fechar },
        { rotulo: "Ainda não sei. Preciso ver a operação inteira.", acao: fechar }
      ]);
    });
  }

  function fechar() {
    w.Dialogo.falar([
      { quem: "chefe", humor: "pensativo",
        texto: "Pode ser. Pode não ser. E é isso que me incomoda: a gente está chutando com convicção, " +
               "que é o pior jeito de chutar." },
      { quem: "chefe", humor: "neutro",
        texto: "Eu não quero um palpite bem argumentado. Eu quero saber onde o sistema trava, e isso vem de " +
               "olhar a operação inteira, não um pedaço dela." },
      { quem: "chefe", humor: "empolgado",
        texto: "Então faz o seguinte. Abre o aplicativo da disciplina, conclui a Aula 01, e volta aqui na segunda." },
      { quem: "chefe", humor: "feliz",
        texto: "Eu vou estar aqui. Eu estou sempre aqui." },
      { quem: "gestor",
        texto: "É o meu primeiro dia e o meu chefe acabou de me mandar estudar. Sinceramente, justo." }
    ], function () {
      w.Temporada.concluirEpisodio("ep00");
      w.JOGO.state.flags.ep00_fechado = true;
      w.JOGO.save();
      w.Abertura.tag(TAG, function () { w.JOGO.trocarCena("sala"); });
    });
  }

  w.Temporada.registrar({
    id: "ep00", aula: 0,
    titulo: "Piloto: o primeiro dia",
    setor: "UAI-FI Tecnologia · recepção e sala de reuniões",
    alvo: null,
    resumo: "Tutorial, criação do personagem e o contrato do jogo.",
    iniciar: abrirSerie
  });

  w.Ep00 = { abrirSerie: abrirSerie, perguntaFinal: perguntaFinal };
  /* gancho de teste, inofensivo e sempre ativo */
  w.__ep00Fechar = perguntaFinal;
})(window);
