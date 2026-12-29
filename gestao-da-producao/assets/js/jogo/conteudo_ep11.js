/* ============================================================
   UAI-FI, conteudo_ep11.js
   EPISÓDIO 11 (Aula 11): o Bruno quer IA em tudo.

   Inteligência artificial proposta pelo brilho e não pelo problema: sem
   dado bom, sem verificação humana e sem conta de retorno. Números do
   JOGO-UAI-FI.md (seção 8: escapes de 35 para 6 por mês a R$ 260,
   economia de R$ 90.480 por ano, investimento de R$ 120.000, payback
   de 16 meses; o uso defensável e o indefensável da IA generativa).
   ============================================================ */
(function (w) {
  "use strict";

  /* saldo do projeto da câmera em R$ mil: 29 escapes a menos × R$ 260 por mês, contra R$ 120 mil */
  function saldo(m) { return m * 29 * 0.26 - 120; }

  w.Episodio.montar({
    id: "ep11", aula: 11, alvo: "lucro",
    titulo: "Episódio 11: o Bruno quer IA em tudo",
    setor: "UAI-FI · TI e linha",
    setorCurto: "o projeto de IA",
    resumo: "Quarenta e dois slides de inteligência artificial e uma conta de payback.",
    conceito: "dados, visão computacional, IA generativa e apoio à decisão",
    dono: "bruno",

    coldOpen: {
      fundo: "reuniao",
      falas: [
        { quem: "chefe", humor: "empolgado",
          texto: "Reunião das nove! Hoje: inteligência artificial. O Bruno tem uma apresentação de quarenta slides." },
        { quem: "bruno", texto: "Quarenta e dois." },
        { quem: "chefe", humor: "feliz",
          texto: "IA é como um estagiário genial que não dorme. Só que o Kauã também não dorme e ninguém propõe automatizar o Kauã." },
        { quem: "kaua", texto: "Eu durmo." },
        { quem: "chefe", humor: "neutro",
          texto: "Vai lá na TI e descobre qual dos quarenta e dois slides tem uma conta. Aposto que é um. E olha o procedimento do teste, que foi escrito por robô." }
      ]
    },

    achados: {
      dados:      { nome: "Quarenta por cento dos defeitos sem causa registrada",
                    conceito: "a IA depende de dado bom",
                    texto: "A base de defeitos do teste tem quarenta por cento dos registros com o campo de causa em branco. Qualquer modelo treinado nela aprende 'em branco' com precisão. O dado vem antes do modelo, e ninguém propõe slide sobre dado." },
      escapes:    { nome: "De trinta e cinco escapes para seis",
                    conceito: "visão computacional na inspeção",
                    texto: "Trinta e cinco aparelhos por mês voltam do cliente, a duzentos e sessenta reais cada. Com uma câmera de visão computacional na inspeção de solda, o piloto do fornecedor mostrou seis por mês. Vinte e nove a menos, noventa mil quatrocentos e oitenta reais por ano." },
      payback:    { nome: "Payback de dezesseis meses",
                    conceito: "retorno de um projeto de IA",
                    texto: "Pela conta da Aula 11, economia mensal = (35 − 6) × R$ 260 = R$ 7.540, e payback = investimento ÷ economia mensal = 120.000 ÷ 7.540 = 15,9, cerca de 16 meses. É o único dos quarenta e dois slides com uma conta, e está no slide trinta e um.",
                    bancada: {
                      titulo: "O slide que tem uma conta", conceito: "Tempo de retorno (payback)",
                      aviso: "Câmera de inspeção: R$ 120 mil. Escapes de 35 para 6 por mês, a R$ 260 cada, no piloto do fornecedor.",
                      refs: ["Aula 11"],
                      etapas: [
                        { tipo: "regua", varia: { instrucao: "Qual é o primeiro mês em que a câmera já devolveu R$ 30 mil além do que custou?", pista: "são R$ 7.540 por mês. Quantos meses somam R$ 150 mil?", aceita: [20, 20], alvo: 20, linha: [30, "30 mil a mais"], antes: "O saldo ainda não chegou a R$ 30 mil. Avance.", depois: "Já tinha chegado antes. Procure o primeiro mês.", certo: "Mês 20: 150.000 ÷ 7.540 = 19,9. Quatro meses depois de se pagar." }, instrucao: "São 29 escapes a menos por mês, a R$ 260. Qual é o primeiro mês em que a câmera já se pagou?",
                          rotulo: "Meses de uso", un: "meses", min: 0, max: 24, passo: 1, inicio: 6, casas: 0, aceita: [16, 16], alvo: 16,
                          pista: "a economia é de R$ 7.540 por mês. Quantos meses somam R$ 120 mil?",
                          leitura: function (m) { return "mês " + m + ": saldo de " + (saldo(m) < 0 ? "−" : "") + "R$ " + w.Bancada.num(Math.abs(saldo(m)), 1) + " mil"; },
                          desenhar: function (m) {
                            return w.Bancada.grafico({ x: [0, 24], y: [-120, 80], mx: [0, 6, 12, 18, 24], my: [-120, -80, -40, 0, 40, 80], ex: "meses de uso", ey: "saldo do projeto (R$ mil)",
                              f: saldo, v: m, linhas: [{ y: 0, t: "pago" }], alt: "Saldo do projeto subindo de menos 120 mil até passar de zero", leitura: this.leitura(m) });
                          },
                          retorno: function (m) { return m < 16 ? "O saldo ainda está negativo. Avance." : "Já estava pago antes disso. Procure o primeiro mês positivo."; },
                          certo: function () { return "Mês 16: 120.000 ÷ 7.540 = 15,9. É uma conta que dá para defender, se os 6 escapes do piloto se repetirem aqui."; } },
                        { tipo: "escolher", instrucao: "Os 6 escapes são do piloto do fornecedor. O que fazer antes de comprar?",
                          pista: "o piloto não rodou nas placas daqui.",
                          opcoes: [
                            { t: "Nada: o piloto já provou", retorno: "Provou lá, com as placas de lá. O payback inteiro depende de esse número se repetir aqui." },
                            { t: "Treinar o modelo com a base de defeitos atual", retorno: "Quatro em cada dez registros estão sem causa. O modelo aprenderia com um quadro incompleto." },
                            { t: "Testar com placas daqui, de defeito já conferido", certo: true, retorno: "Isso. E conferir obriga a registrar bem cada defeito, o que falta em 40% da base." }
                          ] }
                      ],
                      registro: function () { return "Payback de 16 meses, se o resultado do piloto se repetir. Antes de comprar, testar com placas daqui e completar os registros."; }
                    } },
      painel:     { nome: "Dezoito indicadores em tempo real, um leitor",
                    conceito: "informação que ninguém usa",
                    texto: "O painel do Bruno mostra dezoito indicadores da fábrica ao vivo. Uma pessoa abre o painel todo dia: o Bruno. A linha lê o quadro de quatro números na parede, que é o que funciona desde o episódio 1." },
      generativa: { nome: "O procedimento com o LED azul",
                    conceito: "IA generativa e conferência humana",
                    texto: "O procedimento do teste de RF foi escrito por inteligência artificial generativa e impresso sem conferência. Tem um passo inventado: 'aguardar o LED azul'. A câmara não tem LED azul. Ficou duas semanas na parede." },
      parada:     { nome: "Três paradas falsas em uma semana",
                    conceito: "apoio à decisão, não decisão",
                    texto: "No piloto de uma semana com o modelo autorizado a parar a câmara sozinho, três paradas falsas de uma hora. O modelo não sabe o que custa uma hora de gargalo parado. O Ivo sabe. O modelo avisa; gente decide." }
    },

    falas: {
      dados:      ["A base de defeitos aberta na tela: quarenta por cento dos registros com a causa em branco.",
                   "Um modelo treinado aqui aprende 'em branco' com noventa por cento de precisão. O dado vem antes do modelo."],
      escapes:    ["No flip chart, a conta: trinta e cinco escapes por mês, duzentos e sessenta reais cada. Com a câmera, seis.",
                   "Vinte e nove a menos, noventa mil quatrocentos e oitenta por ano. Está no slide trinta e um."],
      payback:    ["Os quarenta e dois slides, impressos e colados no quadro. Um tem uma conta.",
                   "Cento e vinte mil divididos por sete mil quinhentos e quarenta por mês: dezesseis meses. Devia ser o slide um."],
      painel:     ["O painel de dezoito indicadores, em tempo real, numa tela de cinquenta polegadas.",
                   "Uma pessoa abre. É o Bruno. A linha lê os quatro números da parede, e eles bastam."],
      generativa: ["O procedimento do teste de RF, impresso: 'aguardar o LED azul'.",
                   "A câmara não tem LED azul. Foi escrito por robô, sem conferência, e ficou duas semanas na parede."],
      parada:     ["O protótipo da parada automática, na bancada. Uma semana de piloto: três paradas falsas, uma hora cada.",
                   "O modelo não sabe o que custa uma hora de gargalo parado. O Ivo sabe. O modelo avisa; gente decide."]
    },

    depoimentos: [
      { id: "dep_ep11_bruno", quem: "bruno", gatilho: "painel",
        falas: ["Eu proponho IA em tudo porque é a única coisa que faz o chefe me chamar para a reunião.",
                "Se eu propor 'limpar o cadastro de defeitos', ninguém me chama. Não é IA.",
                "Eu sei qual dos dois resolve o problema. Não é o que me chama para a reunião."] }
    ],

    diag: {
      sintoma: ["A empresa tem dez propostas de IA, nenhuma com dado limpo e uma só com payback",
                "A TI é lenta",
                "Inteligência artificial não funciona em fábrica"],
      causa: ["IA proposta pelo brilho e não pelo problema: sem dado bom, sem verificação humana e sem conta de retorno",
              "Falta orçamento de TI",
              "Os operadores resistem à tecnologia"],
      alavanca: ["Contratar uma consultoria de IA por trezentos mil",
                 "Um projeto com dado limpo, payback calculado e gente decidindo: a visão computacional na solda",
                 "Um painel em tempo real para cada setor"],
      corretas: { sintoma: 0, causa: 0, alavanca: 1 }
    },

    objecoes: [
      { texto: "IA resolve qualquer problema em uma semana. Escolhe um.",
        errado: "Com qual dado?",
        respostas: [
          { ach: "dados", ganho: 35,
            reacao: "Quarenta por cento sem causa. O modelo aprende que a causa é 'em branco'. Eu sabia disso. É chato de dizer numa reunião." }
        ],
        depoimento: { id: "dep_ep11_bruno", ganho: 55, rotulo: "O que o Bruno disse à câmera",
          reacao: "Eu disse à câmera: proponho IA para ser chamado. Está bem. Limpar o cadastro não me chama para reunião nenhuma, e é o que vem antes de qualquer modelo." } },
      { texto: "Deixa o modelo parar a máquina sozinho. É mais rápido que o Ivo.",
        errado: "Mais rápido para acertar, ou para errar?",
        respostas: [
          { ach: "parada", ganho: 30,
            reacao: "Três paradas falsas numa semana. O modelo não sabe o que custa uma hora de câmara parada; o Ivo sabe. O modelo avisa, o Ivo decide." },
          { ach: "generativa", ganho: 25,
            reacao: "O LED azul. Duas semanas na parede. Se eu não confiro o procedimento, por que confiaria numa parada?" }
        ] },
      { texto: "O chefe não vai aprovar cento e vinte mil para uma câmera.",
        errado: "Cento e vinte mil contra quanto por ano?",
        respostas: [
          { ach: "escapes", ganho: 30,
            reacao: "Noventa mil quatrocentos e oitenta por ano de escape a menos. A câmera se paga com o que o cliente devolve." },
          { ach: "payback", ganho: 30,
            reacao: "Dezesseis meses. É o único projeto da minha lista com payback calculado. Devia ter começado por ele." },
          { ach: "painel", ganho: 15,
            reacao: "Dezoito indicadores que só eu abro. Um quadro com quatro, na parede da linha, vale mais. Eu aprendi isso no episódio 1 e ignorei." }
        ] }
    ],

    orcamento: { reais: 130000, horas: 30 },
    mudancas: [
      { id: "visao", nome: "Visão computacional na inspeção de solda, payback de dezesseis meses",
        custo: { reais: 120000, horas: 12 }, aula: 11, bom: true,
        visivel: "Escapes de trinta e cinco para seis por mês: noventa mil reais por ano",
        efeitos: { lucro: +7, retrab: -0.3 } },
      { id: "cadastro", nome: "Causa obrigatória no apontamento de defeito: o dado antes do modelo",
        custo: { reais: 0, horas: 10 }, aula: 11, bom: true,
        visivel: "A base de defeitos passa a ter causa em cem por cento dos registros",
        efeitos: { retrab: -0.2 } },
      { id: "humano", nome: "Regra escrita: a IA sugere e gente decide; procedimento gerado passa por conferência",
        custo: { reais: 500, horas: 6 }, aula: 11, bom: true,
        visivel: "Nenhuma parada de máquina e nenhum procedimento sem assinatura humana",
        efeitos: { disp: +0.3 } },
      { id: "consultoria", nome: "Consultoria de inteligência artificial por trezentos mil",
        custo: { reais: 300000, horas: 10 }, aula: 11, bom: false,
        visivel: "Dez projetos de IA em seis meses",
        efeitos: { lucro: +5 },
        invisivel: { texto: "Dez projetos em cima de um cadastro com quarenta por cento de buracos. A consultoria entregou dez painéis. E a verba não existe.",
                     efeitos: { lucro: -25 } } },
      { id: "autonomo", nome: "Deixar o modelo parar a câmara sozinho",
        custo: { reais: 8000, horas: 8 }, aula: 11, bom: false,
        visivel: "Resposta em segundos a qualquer anomalia",
        efeitos: { disp: +0.5 },
        invisivel: { texto: "Doze paradas falsas no primeiro mês, uma hora cada. O gargalo perdeu doze horas para um modelo que não sabe o que custa parar.",
                     efeitos: { disp: -1.5, lucro: -6 } } },
      { id: "paineis", nome: "Mais doze painéis em tempo real, um por setor",
        custo: { reais: 15000, horas: 20 }, aula: 11, bom: false,
        visivel: "Cada setor com o seu painel",
        efeitos: { lucro: +1 },
        invisivel: { texto: "Treze painéis que uma pessoa abre. A linha continuou lendo o quadro de quatro números na parede, que é o que funciona.",
                     efeitos: { lucro: -4 } } }
    ],

    mapas: {
      ti: {
        sala: "ep11_ti",
        linhas: [
          "###################",
          "#.QQQ.......F.....#",
          "#.................#",
          "#..MM.......MM....#",
          "#.................#",
          "#..PPP.....BBB....#",
          "#.................#",
          "#.................#",
          "#.................#",
          "#........@........#",
          "###################"
        ],
        objetos: [
          { id: "quadro_ind", x: 2, y: 1 }, { id: "flip", x: 12, y: 1 },
          { id: "prateleira", x: 3, y: 5 }, { id: "bancada", x: 11, y: 5 }
        ],
        legenda: {
          ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
          "M": { tile: "mesa_pc", solido: true },
          "Q": { tile: "carpete", solido: true, rasteiro: true },
          "F": { tile: "carpete", solido: true, rasteiro: true },
          "P": { tile: "carpete", solido: true, rasteiro: true },
          "B": { tile: "carpete", solido: true, rasteiro: true },
          "@": { tile: "porta_vidro", solido: true }
        },
        spawn: { x: 9, y: 8 },
        local: "💻 UAI-FI · TI e dados",
        luz: { cor: "#cfe0ea", alpha: 0.10 },
        musica: "escritorio",
        pontos: [
          { x: 3, y: 3, id: "dados", rotulo: "Base de defeitos" },
          { x: 12, y: 1, id: "escapes", rotulo: "A conta da câmera" },
          { x: 2, y: 1, id: "payback", rotulo: "Os quarenta e dois slides" },
          { x: 12, y: 3, id: "painel", rotulo: "Painel de dezoito indicadores" },
          { x: 3, y: 5, id: "generativa", rotulo: "O procedimento impresso" },
          { x: 12, y: 5, id: "parada", rotulo: "Protótipo da parada automática" },
          { x: 9, y: 9, id: "saida", rotulo: "Voltar à sala de reuniões" }
        ],
        npcs: [
          { x: 6, y: 4, elenco: "bruno", dir: 0 },
          { x: 14, y: 7, elenco: "teo", dir: 1,
            falas: ["O procedimento novo dizia 'aguarde o LED azul'. A câmara não tem LED azul. Eu esperei dez minutos no primeiro dia.",
                    "Depois eu risquei à mão. Duas semanas até alguém perguntar."] },
          { x: 15, y: 3, elenco: "ivo", dir: 1,
            falas: ["O modelo parou a câmara três vezes na semana do piloto. Nenhuma era quebra.",
                    "Eu não tenho nada contra a inteligência artificial. Eu tenho contra quem para a minha máquina sem saber o que custa."] },
          { x: 5, y: 7, elenco: "kaua", dir: 2,
            falas: ["Eu perguntei o que a IA vai fazer com os registros sem causa. O Bruno disse 'inferir'.",
                    "Perguntei o que é inferir. Ele disse 'adivinhar com estatística'. Eu anotei."] }
        ],
        chegada: {
          mensagem: ["Quarenta e dois slides de inteligência artificial e uma conta de payback. Descobre qual é a conta antes de o Bruno começar a apresentação.",
                     "Seis coisas para anotar."],
          humor: "pensativo"
        }
      }
    },
    inicio: "ti",

    donoFalas: {
      incompleto: "Você anotou {n} de {total}. Vê o procedimento e o piloto da parada antes de me dizer qual projeto vale.",
      diag: ["Certo. Me diz na ordem: o que o número mostra, o que produz esse número, e onde dá para mexer sem virar mais um slide."],
      posDiag: ["Um projeto, com dado limpo e gente decidindo. Eu tinha quarenta e dois.",
                "Você tem cento e trinta mil reais e trinta horas. Monta o plano. Se tiver 'consultoria de trezentos mil', eu peço para você apresentar no meu lugar."]
    },
    perdeu: "O Bruno não cedeu. Ele quer IA em tudo e você discutiu IA; o que faltou foi mostrar o dado e a conta. Tenta de novo pela base de defeitos e pelo payback.",

    epilogo: {
      mudou: "Na quinta a câmera de visão computacional entrou na inspeção de solda, com o Téo conferindo cada alarme nas duas primeiras semanas. Os escapes caíram de trinta e cinco para nove no primeiro mês. O apontamento de defeito ganhou um campo obrigatório de causa, e o procedimento do teste foi reimpresso sem LED azul, assinado pela Sandra.",
      consequencia: "Um projeto com conta virou o primeiro projeto de inteligência artificial da empresa que a Cláudia aprovou sem discutir, e o Bruno passou a ser chamado para reuniões em que não se fala de IA. A torre de controle, com os números que a linha lê, ficou pronta para o chefe. E o chefe teve uma ideia sobre bônus.",
      semMudanca: { texto: "A apresentação de quarenta e dois slides foi adiada pela sexta vez. Trinta e cinco escapes no mês, o procedimento com LED azul na parede, e o painel de dezoito indicadores aberto numa tela só.",
                    efeitos: { lucro: -2 } }
    },

    tag: {
      fundo: "recepcao",
      falas: [
        { quem: { nome: "Bruno Kishimoto", tag: "à câmera", elenco: "bruno" }, texto: "Eu apresentei um slide. Um." },
        { quem: { nome: "Bruno Kishimoto", tag: "à câmera", elenco: "bruno" }, texto: "Tinha uma conta. Aprovaram." },
        { quem: { nome: "Bruno Kishimoto", tag: "à câmera", elenco: "bruno" }, texto: "Estou escrevendo o slide dois. Vai ter duas contas." }
      ]
    }
  });
})(window);
