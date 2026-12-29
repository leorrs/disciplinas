/* ============================================================
   UAI-FI, conteudo_ep08.js
   EPISÓDIO 8 (Aula 08): a gaveta da Sandra.

   A qualidade mede e ninguém age: a carta de controle está numa gaveta,
   não na parede, e a causa principal é um ajuste do forno que ninguém
   revisou. Números do JOGO-UAI-FI.md (seção 4: Pareto 42/23/18/11/6,
   retrabalho 4% para 1,5%, 35 escapes a R$ 260, CEP com média 20,00 dBm,
   sigma 0,25, especificação 20,00 ± 0,80, Cp 1,07 e Cpk 0,87).
   ============================================================ */
(function (w) {
  "use strict";

  /* Cpk pela média, com LSE 20,80, LIE 19,20 e desvio padrão 0,25 */
  function cpk(m) { return Math.min(20.8 - m, m - 19.2) / 0.75; }

  w.Episodio.montar({
    id: "ep08", aula: 8, alvo: "retrab",
    titulo: "Episódio 8: a gaveta da Sandra",
    setor: "UAI-FI · qualidade e linha SMT",
    setorCurto: "a qualidade",
    resumo: "Ter razão numa gaveta não muda a linha: a carta de controle que ninguém viu.",
    conceito: "CEP, Pareto, Cp e Cpk e a causa raiz",
    dono: "sandra",

    coldOpen: {
      fundo: "reuniao",
      falas: [
        { quem: "chefe", humor: "empolgado",
          texto: "Reunião das nove! Hoje: qualidade. Qualidade é como um bolo. Não, o bolo eu já usei. Qualidade é como um relógio suíço." },
        { quem: "chefe", humor: "feliz",
          texto: "Cada peça no lugar, cada segundo certo. E o nosso relógio devolve trinta e cinco aparelhos por mês." },
        { quem: "sandra", texto: "Trinta e cinco. Eu tenho o Pareto disso desde março." },
        { quem: "chefe", humor: "surpreso", texto: "Desde março. Onde?" },
        { quem: "sandra", texto: "Na gaveta." },
        { quem: "chefe", humor: "neutro",
          texto: "Vai lá na qualidade e abre a gaveta da Sandra. Depois vai na linha ver de onde vem a solda fria." }
      ]
    },

    achados: {
      pareto:     { nome: "Dois defeitos são dois terços do problema",
                    conceito: "Pareto",
                    texto: "Solda fria, quarenta e dois por cento; antena mal encaixada, vinte e três; firmware errado, dezoito; arranhão na caixa, onze; outros, seis. Dois defeitos explicam dois terços de tudo que volta do teste, e o maior deles nasce no forno.",
                    bancada: {
                      titulo: "A placa que voltou do teste", conceito: "Pareto: por onde começar",
                      aviso: "Imagem ilustrativa ampliada, gerada para o curso, sem escala. Os percentuais são do quadro da UAI-FI.",
                      refs: ["Aula 08"],
                      etapas: [
                        { tipo: "marcar", img: "ep08_solda.webp", larg: [1200, 405], alt: "Placa verde com oito componentes soldados nas duas pontas",
                          descr: "Placa de circuito verde, ampliada. Duas fileiras de quatro componentes, cada um soldado nas duas pontas.",
                          instrucao: "Uma destas soldas tem sinais de solda fria. Marque-a.",
                          pista: "solda boa sobe pelo terminal e se espalha pela ilha. Procure a amontoada e granulada, agora mais perto.", zoom: [643, 217, 400, 135],
                          fora: "Aqui é a placa, sem solda. Olhe as pontas dos componentes.",
                          regioes: [
                            { id: "fria", x: 843, y: 288, l: 74, a: 100, nome: "solda fosca e granulada", certo: true, retorno: "É esta: fosca, granulada e amontoada, sem se espalhar pela ilha. Pode dar contato hoje e falhar no cliente." },
                            { id: "cima", x: 600, y: 105, l: 1160, a: 130, nome: "fileira de cima", retorno: "Estas soldas sobem pelo terminal e se espalham pela ilha: fundiram bem." },
                            { id: "baixo", x: 600, y: 275, l: 1190, a: 150, nome: "fileira de baixo", retorno: "Aqui a solda subiu pelo terminal e se espalhou: fundiu bem. A fria está nesta mesma fileira." }
                          ] },
                        { tipo: "escolher", desenho: function () {
                            return w.Bancada.barras({ max: 50, un: "%", itens: [{ t: "Solda fria", v: 42 }, { t: "Antena", v: 23 }, { t: "Firmware", v: 18 }, { t: "Arranhão", v: 11 }, { t: "Outros", v: 6 }],
                              alt: "Defeitos: solda fria 42%, antena 23%, firmware 18%, arranhão 11%, outros 6%" });
                          },
                          instrucao: "A equipe ataca uma frente por mês, com o mesmo esforço em cada. Por onde começar?",
                          pista: "compare quanto do total cada frente resolve.",
                          opcoes: [
                            { t: "Pelos arranhões, que são fáceis de resolver", retorno: "Fácil, e vale 11% do problema. Os outros 89% esperam mais um mês." },
                            { t: "Por um pouco de cada defeito", retorno: "Dividir a equipe em cinco deixa as cinco causas pela metade." },
                            { t: "Pela solda fria, e depois pela antena", certo: true, retorno: "Isso: juntas, 65% de tudo que volta. O quadro diz por onde começar; a causa ainda precisa ser achada." }
                          ] }
                      ],
                      registro: function (r) { return (r[0].deprimeira ? "Achei de primeira" : "Achei") + " a solda fria: fosca e granulada. Ela e a antena somam 65% dos defeitos, e é por ela que se começa."; }
                    } },
      gaveta:     { nome: "A carta de controle, na gaveta",
                    conceito: "carta de controle",
                    texto: "A potência de saída do rádio, medida e anotada à mão pela Sandra, todo turno, desde janeiro. A média deslocou de vinte para vinte vírgula quinze dBm há três semanas, e a carta mostra. Está na gaveta, embaixo do relatório de março." },
      cpk:        { nome: "Cp 1,07 e Cpk 0,87: cabe, mas está torto",
                    conceito: "capacidade do processo",
                    texto: "Especificação de 20,00 ± 0,80 dBm, sigma de 0,25. Pela conta da Aula 08, Cp = (LSE − LIE) ÷ 6σ = 1,6 ÷ 1,5 = 1,07: o processo cabe na tolerância. Com a média em 20,15 dBm, Cpk = (20,80 − 20,15) ÷ (3 × 0,25) = 0,65 ÷ 0,75 = 0,87: um lado da faixa está perto demais.",
                    bancada: {
                      titulo: "Cabe, mas está torto", conceito: "Cpk: centro e dispersão",
                      aviso: "Potência do rádio: especificação de 20,00 ± 0,80 dBm, desvio padrão de 0,25.",
                      refs: ["Aula 08"],
                      etapas: [
                        { tipo: "regua", varia: { instrucao: "Até onde a média pode subir, na régua, sem o Cpk cair de 1,00?", pista: "acima do centro, quem manda é o limite de cima.", aceita: [20.04, 20.06], alvo: 20.05, linha: [1, "Cpk 1,00"], antes: "Ainda não é o máximo. Suba a média.", depois: "O Cpk já caiu abaixo de 1,00.", certo: "20,05 dBm. Um desvio de 0,05 dB já leva toda a folga até 1,00." }, instrucao: "Hoje a média é 20,15. Mexendo só na média, leve o Cpk ao maior valor possível.",
                          rotulo: "Média do processo", un: "dBm", min: 19.6, max: 20.4, passo: 0.05, inicio: 20.15, casas: 2, aceita: [19.99, 20.01], alvo: 20,
                          pista: "o Cpk olha para o limite mais próximo. Onde os dois limites ficam à mesma distância?",
                          leitura: function (m) { return "média " + w.Bancada.num(m, 2) + " → Cpk " + w.Bancada.num(cpk(m), 2) + " (Cp continua 1,07)"; },
                          desenhar: function (m) {
                            return w.Bancada.grafico({ x: [19.6, 20.4], y: [0, 1.6], mx: [19.6, 19.8, 20, 20.2, 20.4], my: [0, 0.4, 0.8, 1.2, 1.6], cx: 1, cy: 1, ex: "média (dBm)", ey: "Cpk",
                              f: cpk, v: m, linhas: [{ y: 1.33, t: "capaz: 1,33" }], alt: "Cpk contra a média: sobe até 20,00 e volta a cair", leitura: this.leitura(m) });
                          },
                          retorno: function (m) { return m > 20 ? "A média está acima do centro, e o limite de cima manda no Cpk. Diminua." : "Agora ela está abaixo do centro, e quem manda é o limite de baixo. Aumente."; },
                          certo: function () { return "20,00 dBm, o centro da faixa. O Cpk sobe de 0,87 para 1,07 e se iguala ao Cp. Centrar foi só um ajuste."; } },
                        { tipo: "escolher", instrucao: "Centrado, o Cpk é 1,07. A regra de bolso pede 1,33. Sem mexer na especificação do cliente, o que falta?",
                          pista: "a média já está no melhor lugar. O que mais entra na conta?",
                          opcoes: [
                            { t: "Reduzir a variação do processo", certo: true, retorno: "Isso. Com a média no centro, só um desvio padrão menor aumenta o Cpk. Aí a conversa é com o equipamento e com o método." },
                            { t: "Centrar mais um pouco", retorno: "Já está no centro. Qualquer passo para o lado faz o Cpk cair." },
                            { t: "Alargar a tolerância", retorno: "O número melhora e o rádio continua o mesmo. A especificação vem do que o cliente precisa." }
                          ] }
                      ],
                      registro: function () { return "Centrar a média leva o Cpk de 0,87 a 1,07. Para chegar a 1,33 é preciso reduzir a variação."; }
                    } },
      escapes:    { nome: "Trinta e cinco aparelhos por mês voltam do cliente",
                    conceito: "custo da não qualidade",
                    texto: "Trinta e cinco devoluções por mês, a duzentos e sessenta reais cada uma entre frete, retrabalho e desgaste com o distribuidor: nove mil e cem reais por mês. É o custo de não parar a linha na hora certa." },
      retrabalho: { nome: "Oito aparelhos por dia de volta na fila do gargalo",
                    conceito: "retrabalho consome o gargalo",
                    texto: "Quatro por cento do que passa no teste volta para a fila. São oito aparelhos por dia entrando de novo na estação mais lenta da fábrica. Retrabalho não é só custo: é capacidade do gargalo gasta duas vezes." },
      forno:      { nome: "A causa: o perfil do forno baixado em março",
                    conceito: "causa raiz",
                    texto: "O perfil térmico do forno de refluxo foi reduzido em março para ganhar dois minutos por lote. A carta da Sandra mostra o salto da solda fria na mesma semana. Ninguém ligou uma coisa à outra, porque a carta estava na gaveta e o forno é do Ivo." }
    },

    falas: {
      pareto:     ["O quadro dos defeitos do mês: solda fria, quarenta e dois por cento. Antena, vinte e três. Firmware, dezoito.",
                   "Dois defeitos, dois terços do problema. E o maior nasce no forno, não no teste."],
      gaveta:     ["A gaveta da Sandra: a carta de controle da potência, à mão, todo turno, desde janeiro.",
                   "A média saiu de vinte para vinte vírgula quinze há três semanas. Está desenhado. Ninguém abriu a gaveta."],
      cpk:        ["Na bancada, o gerador de RF: vinte vírgula quinze de média, sigma zero vírgula vinte e cinco.",
                   "Cp de um vírgula zero sete: cabe. Cpk de zero vírgula oitenta e sete: cabe torto. Centrar é um ajuste, não uma reforma."],
      escapes:    ["A prateleira das devoluções: trinta e cinco por mês, com o formulário do RMA em cada caixa.",
                   "Duzentos e sessenta reais cada. Nove mil e cem por mês por não parar a linha na hora."],
      retrabalho: ["As caixas de retrabalho voltando do teste: oito por dia.",
                   "Quatro por cento entrando de novo na estação mais lenta da fábrica. O gargalo paga duas vezes."],
      forno:      ["O painel do forno: perfil térmico reduzido em março, para ganhar dois minutos por lote.",
                   "A carta da Sandra salta na mesma semana. Uma coisa estava no forno, a outra na gaveta, e ninguém ligou as duas."]
    },

    depoimentos: [
      { id: "dep_ep08_sandra", quem: "sandra", gatilho: "gaveta",
        falas: ["Eu apontei a solda fria em março. Mandaram fazer o relatório.",
                "Fiz. Está nesta gaveta, junto com a carta de controle e com o Pareto.",
                "Eu tenho razão desde março. Ter razão numa gaveta não muda a linha."] }
    ],

    diag: {
      sintoma: ["Quatro por cento de retrabalho, trinta e cinco escapes por mês e a carta de controle numa gaveta",
                "Os operadores são descuidados",
                "O cliente é exigente demais"],
      causa: ["A qualidade mede e ninguém age: a carta não está onde a linha vê, e a causa principal é um ajuste do forno que ninguém revisou",
              "Falta inspeção no fim da linha",
              "A câmara de RF é imprecisa"],
      alavanca: ["Inspeção cem por cento no fim da linha",
                 "Carta na parede com regra de parada, processo centrado e a causa atacada no forno, com o Ivo",
                 "Multar quem gera retrabalho"],
      corretas: { sintoma: 0, causa: 0, alavanca: 1 }
    },

    objecoes: [
      { texto: "Eu já mostrei tudo isso. Ninguém olhou. Por que agora seria diferente?",
        errado: "Você mostrou na gaveta ou na parede?",
        respostas: [
          { ach: "gaveta", ganho: 35,
            reacao: "Na gaveta. Eu escrevi para quem pedisse, e ninguém pediu. Na parede, o turno da noite vê antes de eu chegar." }
        ],
        depoimento: { id: "dep_ep08_sandra", ganho: 55, rotulo: "O que a Sandra disse à câmera",
          reacao: "Eu disse isso à câmera, é. Ter razão numa gaveta não muda a linha. Está bem: a carta vai para a parede, e eu assino embaixo." } },
      { texto: "A linha não vai aceitar parar por causa de um ponto fora do limite. Produção manda.",
        errado: "E quanto a produção paga pelo ponto que não parou?",
        respostas: [
          { ach: "escapes", ganho: 30,
            reacao: "Nove mil e cem reais por mês em aparelhos que voltam do cliente. Parar dez minutos custa menos que um RMA." },
          { ach: "retrabalho", ganho: 30,
            reacao: "Oito aparelhos por dia de volta na fila do gargalo. Parar não é o que tira capacidade do teste; o retrabalho é." }
        ] },
      { texto: "O forno é do Ivo. Eu não posso mandar mexer no perfil térmico.",
        errado: "Mandar, não. E mostrar a ele o dia em que a carta saltou?",
        respostas: [
          { ach: "forno", ganho: 30,
            reacao: "O salto da carta no dia em que o perfil foi baixado. Isso não é mandar no Ivo: é mostrar a ele. Ele vai ver." },
          { ach: "pareto", ganho: 25,
            reacao: "Quarenta e dois por cento num defeito só. Se o forno explica a solda fria, ele explica quase metade do meu Pareto." },
          { ach: "cpk", ganho: 20,
            reacao: "Cp de um vírgula zero sete e Cpk de zero vírgula oitenta e sete: o processo cabe, só está torto. Centrar é um ajuste, não uma briga." }
        ] }
    ],

    orcamento: { reais: 18000, horas: 36 },
    mudancas: [
      { id: "carta", nome: "Carta de controle na parede do teste, atualizada por turno, com regra de parada",
        custo: { reais: 800, horas: 10 }, aula: 8, bom: true,
        visivel: "O ponto fora do limite para a linha em dez minutos, não em três semanas",
        efeitos: { retrab: -0.7 } },
      { id: "centrar", nome: "Recalibrar o gerador de RF e centrar a potência em vinte dBm",
        custo: { reais: 2500, horas: 8 }, aula: 8, bom: true,
        visivel: "O Cpk sobe de zero vírgula oitenta e sete para um vírgula zero sete: o processo volta ao centro",
        efeitos: { retrab: -0.8 } },
      { id: "forno", nome: "Perfil térmico do forno revisado com o Ivo, e travado",
        custo: { reais: 1200, horas: 12 }, aula: 8, bom: true,
        visivel: "A solda fria cai: era o perfil baixado em março",
        efeitos: { retrab: -1.0, lucro: +2 } },
      { id: "inspecao", nome: "Inspeção cem por cento no fim da linha, com duas pessoas",
        custo: { reais: 14000, horas: 6 }, aula: 8, bom: false,
        visivel: "Nada passa sem alguém olhar",
        efeitos: { otif: +1 },
        invisivel: { texto: "Inspeção não faz qualidade: separa. O retrabalho continuou igual, com duas pessoas a mais para achá-lo, e inspetor humano erra doze por cento do que olha.",
                     efeitos: { lucro: -5, retrab: +0.2 } } },
      { id: "multa", nome: "Desconto no bônus de quem gerar retrabalho",
        custo: { reais: 0, horas: 4 }, aula: 8, bom: false,
        visivel: "O retrabalho registrado cai pela metade",
        efeitos: { retrab: -1 },
        invisivel: { texto: "O retrabalho não caiu: parou de ser registrado. O aparelho ruim seguiu para o cliente, e os escapes dobraram em dois meses.",
                     efeitos: { retrab: +1.5, otif: -3, lucro: -4 } } },
      { id: "aoi", nome: "Comprar uma máquina nova de inspeção óptica",
        custo: { reais: 90000, horas: 10 }, aula: 8, bom: false,
        visivel: "A máquina acha a solda fria antes do teste",
        efeitos: { retrab: -1.5 },
        invisivel: { texto: "A máquina acha a solda fria que o forno continua produzindo. Separar mais cedo não é produzir menos. E a verba não existe.",
                     efeitos: { lucro: -10 } } }
    ],

    mapas: {
      qualidade: {
        sala: "ep08_qualidade",
        linhas: [
          "##################",
          "#.QQQ.......F....#",
          "#................#",
          "#..MM......BBB...#",
          "#................#",
          "#..PPP...........#",
          "#................#",
          "#..........AA....#",
          "#..........AA....#",
          "#....p......@....#",
          "##################"
        ],
        objetos: [
          { id: "quadro_ind", x: 2, y: 1 }, { id: "flip", x: 12, y: 1 },
          { id: "bancada", x: 11, y: 3 }, { id: "prateleira", x: 3, y: 5 },
          { id: "palete", x: 11, y: 7 }
        ],
        legenda: {
          ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
          "M": { tile: "mesa_pc", solido: true },
          "Q": { tile: "carpete", solido: true, rasteiro: true },
          "F": { tile: "carpete", solido: true, rasteiro: true },
          "B": { tile: "carpete", solido: true, rasteiro: true },
          "P": { tile: "carpete", solido: true, rasteiro: true },
          "A": { tile: "carpete", solido: true, rasteiro: true },
          "p": { tile: "porta_vidro", solido: true }, "@": { tile: "porta_vidro", solido: true }
        },
        spawn: { x: 8, y: 8 },
        local: "🔬 UAI-FI · laboratório da qualidade",
        luz: { cor: "#cfe0ea", alpha: 0.10 },
        musica: "escritorio",
        pontos: [
          { x: 2, y: 1, id: "pareto", rotulo: "Quadro dos defeitos" },
          { x: 3, y: 3, id: "gaveta", rotulo: "A gaveta da Sandra" },
          { x: 12, y: 3, id: "cpk", rotulo: "Bancada do gerador de RF" },
          { x: 3, y: 5, id: "escapes", rotulo: "Prateleira das devoluções" },
          { x: 11, y: 7, id: "caixas", rotulo: "Caixas de RMA" },
          { x: 5, y: 9, id: "porta_smt", rotulo: "Corredor da linha SMT" },
          { x: 12, y: 9, id: "saida", rotulo: "Voltar à sala de reuniões" }
        ],
        npcs: [
          { x: 6, y: 4, elenco: "sandra", dir: 0 },
          { x: 14, y: 6, elenco: "kaua", dir: 1,
            falas: ["A Sandra me mostrou a carta. Eu entendi na hora. Perguntei por que não estava na parede.",
                    "Ela disse: 'pergunta você'."] }
        ],
        chegada: {
          mensagem: ["A Sandra tem razão desde março, e razão numa gaveta não muda a linha. Descobre o que está na gaveta antes de falar com ela.",
                     "Seis coisas para anotar, quatro aqui e duas na linha SMT."],
          humor: "pensativo"
        }
      },
      smt: {
        sala: "ep08_smt",
        linhas: [
          "##################",
          "#..SSS..FFFF.....#",
          "#..SSS..FFFF.....#",
          "#................#",
          "#.eeeeeeeeee.....#",
          "#................#",
          "#..AA.....BBB....#",
          "#..AA............#",
          "#................#",
          "#.......p........#",
          "##################"
        ],
        objetos: [
          { id: "smt", x: 3, y: 1 }, { id: "forno", x: 8, y: 1 },
          { id: "palete", x: 3, y: 6 }, { id: "bancada", x: 10, y: 6 }
        ],
        legenda: {
          ".": { tile: "piso_epoxi" }, "#": { tile: "parede", solido: true },
          "e": { tile: "esteira" },
          "S": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "F": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "A": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "B": { tile: "piso_epoxi", solido: true, rasteiro: true },
          "p": { tile: "porta_vidro", solido: true }
        },
        spawn: { x: 8, y: 8 },
        local: "🏭 UAI-FI · linha SMT",
        luz: { cor: "#e8dcc4", alpha: 0.08 },
        musica: "fabrica",
        pontos: [
          { x: 3, y: 6, id: "retrabalho", rotulo: "Caixas de retrabalho" },
          { x: 8, y: 2, id: "forno", rotulo: "Painel do forno de refluxo" },
          { x: 8, y: 9, id: "porta_qualidade", rotulo: "Voltar à qualidade" }
        ],
        npcs: [
          { x: 6, y: 5, elenco: "teo", dir: 0,
            falas: ["A solda fria vem do forno. Eu sei desde março, a Sandra sabe desde março. O Ivo baixou o perfil para ganhar dois minutos por lote.",
                    "Eu não mexo no forno. Não é meu."] },
          { x: 13, y: 3, elenco: "ivo", dir: 1,
            falas: ["Baixei o perfil em março porque a produção pediu para ir mais rápido. Foi mais rápido.",
                    "Se a solda ficou fria, ninguém me disse. Ninguém me diz nada; eu descubro quando quebra."],
            depois: { achado: "forno",
              falas: ["A carta saltou no dia em que eu baixei o perfil? Me mostra. Se for verdade, eu volto o perfil hoje."] } }
        ]
      }
    },
    inicio: "qualidade",
    extras: {
      caixas: ["Caixas de devolução esperando laudo. Cada uma custou duzentos e sessenta reais para voltar.",
               "A Sandra abre uma por uma. A causa está no Pareto do quadro, e o quadro está certo há seis meses."]
    },

    donoFalas: {
      incompleto: "Você anotou {n} de {total}. Abre a gaveta inteira e passa na linha antes de me pedir para brigar com o forno.",
      diag: ["Certo. Me diz na ordem: o que o número mostra, o que produz esse número, e onde dá para mexer sem eu precisar da autorização de ninguém."],
      posDiag: ["Centrar o processo, atacar a causa e pôr a carta onde a linha vê. Eu escrevi isso em março.",
                "Você tem dezoito mil reais e trinta e seis horas. Monta o plano e me apresenta. Se tiver 'inspeção cem por cento', eu explico pela quarta vez por que não funciona."]
    },
    perdeu: "A Sandra não cedeu, e não é teimosia: ela já perdeu essa reunião antes. O que você não mostrou é que a carta na parede muda quem age, não quem tem razão. Tenta de novo.",

    epilogo: {
      mudou: "Na quarta a carta de controle estava na parede do teste, com a régua de parada escrita à mão pela Sandra, e o turno da noite parou a linha às duas da manhã por um ponto fora do limite. Ninguém foi chamado na sala por isso. O Ivo voltou o perfil do forno na quinta, olhando a carta, e a solda fria caiu pela metade em duas semanas.",
      consequencia: "Com o retrabalho em um e meio por cento, o teste ganhou oito aparelhos por dia de capacidade sem investir um real, e a Cláudia perguntou de onde saiu esse aumento. Mas a carta na parede também mostrou o que ninguém queria ver: a câmara para cinco horas de cada vez, e é o Ivo que vai ter de explicar.",
      semMudanca: { texto: "Mais um mês de solda fria. Trinta e cinco aparelhos voltaram do cliente, a carta da Sandra ganhou mais três semanas de pontos fora do limite, e a gaveta ganhou mais um relatório.",
                    efeitos: { retrab: +0.3, lucro: -3 } }
    },

    tag: {
      fundo: "fabrica",
      falas: [
        { quem: { nome: "Sandra Pontes", tag: "à câmera", elenco: "sandra" }, texto: "A carta está na parede." },
        { quem: { nome: "Sandra Pontes", tag: "à câmera", elenco: "sandra" }, texto: "Alguém escreveu 'obrigado' embaixo, a lápis. Não sei quem." },
        { quem: { nome: "Sandra Pontes", tag: "à câmera", elenco: "sandra" }, texto: "Eu vou deixar." }
      ]
    }
  });
})(window);
