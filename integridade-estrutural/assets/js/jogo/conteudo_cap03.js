/* ============================================================
   Chrono Prognóstico — conteudo_cap03.js
   Capítulo 3 (Aula 03): oficina de motores de uma companhia aérea,
   abril de 2018, na véspera do voo 1380. Missão: convencer a
   engenharia de manutenção a remover o revestimento e reinspecionar
   os encaixes das pás, depois do precedente de 2016.
   NPCs fictícios representativos; epílogo factual (refs Aula 03).
   ============================================================ */
(function (w) {
  "use strict";

  var DRAKE = { sprite: "fig_drake", corpo: "A", pele: 3, cabelo: { estilo: 5, cor: 0 }, mobilidade: "pe", roupa: "terno" };
  var YUKI = { sprite: "fig_yuki", corpo: "B", pele: 4, cabelo: { estilo: 2, cor: 0 }, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var OMAR = { sprite: "fig_omar", corpo: "A", pele: 3, cabelo: { estilo: 1, cor: 0 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var PRIS = { sprite: "fig_pris", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 4 }, mobilidade: "pe", roupa: "uniforme" };

  /* curva PoD de campo da Aula 03: a50 = 1 mm e β = 2; devolve % */
  function pod(a) { return 100 / (1 + Math.pow(1 / a, 2)); }

  w.Capitulo.montar({
    id: "cap03", aula: 3,
    titulo: "Capítulo 3: a trinca embaixo do revestimento",
    epoca: "Oficina de motores · abril de 2018",
    conceitoChave: "probabilidade de detecção: o método precisa alcançar o mecanismo",
    viagem: { ano: 2018, lugar: "OFICINA DE MOTORES, EUA", detalhe: "abril · frota em operação, precedente de 2016 no arquivo" },
    kit: "Curva de probabilidade de detecção",
    cartao: {
      titulo: "ENGENHARIA DE MANUTENÇÃO DE MOTORES",
      sub: "abril de 2018 · frota voando, revisão de pás prevista para daqui a milhares de ciclos",
      texto: "Um conjunto de pás de fã está em serviço desde 2001, com mais de trinta mil ciclos. Na " +
             "última revisão, em 2012, o revestimento foi removido, as pás passaram por penetrante " +
             "fluorescente de altíssima sensibilidade e nada foi encontrado. Desde então, só " +
             "relubrificação em asa e inspeção visual. Vinte meses atrás, outro motor da mesma frota " +
             "perdeu uma pá. Você tem hoje para transformar aquele precedente numa ordem de serviço.",
      botao: "Entrar em 2018 ▶"
    },
    elenco: {
      drake: { nome: "Drake", tag: "engenharia de manutenção", av: DRAKE },
      yuki: { nome: "Yuki", tag: "laboratório de ensaios não destrutivos", av: YUKI },
      omar: { nome: "Omar", tag: "mecânico de linha", av: OMAR },
      pris: { nome: "Pris", tag: "planejamento de frota", av: PRIS }
    },
    chegada: [
      "Oficina limpa, iluminação boa, procedimento na parede e todo mundo cumprindo o que está escrito. Este é um capítulo sem vilão.",
      "Seis evidências. A sua tese é a mais difícil de vender de todas: o ensaio não está errado, a equipe não está errada, e mesmo assim a trinca não vai ser encontrada."
    ],

    ev: {
      encaixe: { nome: "Onde a trinca nasce", conceito: "O mecanismo tem endereço",
        texto: "A pá do fã se prende ao disco por um encaixe em rabo de andorinha. A face de contato é revestida com uma camada metálica aplicada por plasma e recebe lubrificante seco. É ali, na face de contato, que a fadiga de baixo ciclo nasce, sob carga alternada de partida e parada, e é ali que o revestimento cobre tudo." },
      visual: { nome: "Sete relubrificações, sete inspeções visuais", conceito: "Cobertura sem alcance",
        texto: "Entre a revisão e hoje, as pás foram relubrificadas sete vezes em asa, dentro do intervalo recomendado, com inspeção visual a cada vez. Nenhuma anomalia registrada. E não poderia haver: a trinca cresce sob o revestimento, do lado de dentro do encaixe, onde o olho não chega." },
      precedente: { nome: "O precedente de 2016, e as seis pás", conceito: "A frota já respondeu",
        texto: "Vinte meses atrás, outro avião da mesma frota perdeu uma pá do mesmo tipo de motor, com trinca no encaixe, e pousou sem feridos. Nas vinte e três pás intactas daquele motor, seis tinham trincas no mesmo lugar, invisíveis sob o revestimento, achadas só depois de removê-lo. A informação existe na frota há vinte meses." },
      pod: { nome: "A curva de laboratório não é a curva desta face", conceito: "PoD depende de método, defeito e condição",
        texto: "O penetrante fluorescente de altíssima sensibilidade tem excelente desempenho declarado em corpos de prova. Mas a curva de probabilidade de detecção vale para aquele defeito, naquela superfície, naquele acesso. Numa face de encaixe, com geometria fechada e revestimento removido pouco antes, a mesma técnica tem probabilidade muito menor para uma trinca pequena. Pela conta da Aula 03, na curva PoD: com a50 de 1 mm, a curva de laboratório (β = 4) dá a90 de 1,7 mm e a90/95 de 2,2 mm; a curva de campo, mais deitada (β = 2), leva o a90 a 3,0 mm e o a90/95 a 3,75 mm. Com o revestimento no lugar, o penetrante não vê tamanho nenhum; o ultrassom pela face de raiz acha uma trinca de 2,5 mm em 86% das vezes, sem remover nada." },
      tensao: { nome: "A tensão no encaixe é maior que a prevista", conceito: "A premissa de carregamento",
        texto: "As análises de tensão do encaixe usam premissas de contato e de atrito. Quando o revestimento degrada e o lubrificante seco se esgota, o contato muda e a tensão local sobe acima do previsto no projeto: a vida em fadiga estimada deixa de valer, e ninguém percebe porque a estimativa continua na planilha." },
      consequencia: { nome: "O que acontece se uma pá sair", conceito: "Consequência sem barreira seguinte",
        texto: "A carcaça do motor é projetada para conter a pá, mas o desequilíbrio e os fragmentos destroem a entrada de ar e a carenagem. Um pedaço de carenagem que atinja a fuselagem pode arrancar uma janela e despressurizar a cabine. Não há barreira depois dessa." }
    },

    mapaA: {
      sala: "cap03_a",
      linhas: [
        "eeeeeeeeeeeeeeeeeeeeeeee",
        "e..qq......MM......cc..e",
        "e......................e",
        "e..EEEEEEEEEEEEEEEE....e",
        "e..EEEEEEEEEEEEEEEE....e",
        "e......................e",
        "e..mm....mm....mm..gg..e",
        "e......................e",
        "e....................p.e",
        "eeeeeeeeeeeeeeeeeeeeeeee"
      ],
      legenda: {
        ".": { tile: "piso_epoxi" }, e: { tile: "aco_chapa", solido: true },
        E: { tile: "casco", solido: true }, M: { tile: "maquina", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        c: { tile: "console", solido: true }, g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "🛩️ Oficina de motores · abr/2018",
      luz: { cor: "#cfe4f2", alpha: 0.12 },
      pontos: [
        { x: 8, y: 3, id: "encaixe", rotulo: "Fã desmontado na bancada" },
        { x: 16, y: 4, id: "consequencia", rotulo: "Carenagem de ensaio" },
        { x: 3, y: 1, id: "precedente", rotulo: "Arquivo de eventos da frota" },
        { x: 19, y: 1, id: "tensao", rotulo: "Relatório de análise de tensão" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Sala da engenharia" }
      ],
      npcs: [
        { x: 4, y: 5, id: "yuki", nome: "Yuki", avatar: YUKI, dir: 0 },
        { x: 10, y: 5, id: "omar", nome: "Omar", avatar: OMAR, dir: 0 },
        { x: 15, y: 5, id: "pris", nome: "Pris", avatar: PRIS, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap03_b",
      linhas: [
        "############",
        "#..qq...gg.#",
        "#..........#",
        "#...mmm....#",
        "#...mmm....#",
        "#.....p....#",
        "############"
      ],
      legenda: {
        ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 8, y: 4 },
      local: "🏛️ Sala da engenharia de manutenção",
      luz: { cor: "#ffe4bd", alpha: 0.09 },
      pontos: [{ x: 6, y: 5, id: "porta_oficina", rotulo: "Voltar à oficina" }],
      npcs: [{ x: 4, y: 2, id: "drake", nome: "Drake", avatar: DRAKE, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_oficina: "A" },

    achados: {
      encaixe: {
        ev: "encaixe",
        falas: ["Na bancada, um fã desmontado. As pás saem do disco por um encaixe em rabo de andorinha, com a face de contato revestida e escura de lubrificante seco.",
                "É uma superfície fechada: quando a pá está montada, ninguém vê essa face. Quando está desmontada, ela está coberta pelo revestimento."],
        prof: "Guarde o endereço do mecanismo. A pergunta de integridade nunca é se o ensaio é bom: é se o ensaio alcança o lugar onde o dano nasce."
      },
      precedente: {
        ev: "precedente",
        falas: ["No arquivo de eventos da frota, um relatório de vinte meses atrás: outro avião, mesmo tipo de motor, perdeu uma pá em voo e pousou sem feridos.",
                "E o detalhe que ninguém leu até o fim: nas vinte e três pás intactas daquele motor, seis tinham trincas no encaixe. Invisíveis sob o revestimento, achadas só depois de removê-lo."],
        prof: "Seis em vinte e três. Isso não é um caso isolado, é uma taxa. Experiência operacional da própria frota é dado de entrada obrigatório, e aqui ela está há vinte meses esperando alguém abrir a pasta."
      },
      tensao: {
        ev: "tensao",
        falas: ["O relatório de análise de tensão do encaixe assume um coeficiente de atrito e uma distribuição de contato constantes ao longo da vida.",
                "Quando o revestimento degrada e o lubrificante seco se esgota, o contato muda. A tensão local sobe, e a vida em fadiga estimada na planilha continua a mesma."],
        prof: "A conta não estava errada: ela respondia à pergunta feita, com a premissa dada. O erro está na premissa que ninguém verificou depois que a peça entrou em serviço."
      },
      yuki: {
        ev: "pod",
        bancada: {
          titulo: "O que o ensaio alcança", conceito: "Probabilidade de detecção (PoD)",
          aviso: "Corte ilustrativo, sem escala. A curva é a do exemplo da Aula 03.",
          refs: ["Aula 03"],
          etapas: [
            { tipo: "escolher", img: "cap03_com.webp", larg: [1200, 709], alt: "Corte do encaixe: trinca sob o revestimento cor de cobre, com penetrante verde por cima",
              instrucao: "O penetrante (verde) foi aplicado sobre o revestimento (cobre). Por que ele não acusa a trinca?",
              pista: "siga o caminho do líquido, de fora para dentro.",
              opcoes: [
                { t: "A trinca é pequena demais para o líquido entrar", retorno: "O líquido entra em aberturas muito finas. O problema vem antes: ele nem chega à boca da trinca." },
                { t: "O líquido só entra em trinca aberta à superfície", certo: true, retorno: "Isso. O revestimento fecha o caminho. Enquanto ele cobrir a trinca, o penetrante não a revela." },
                { t: "Faltou tempo de penetração", retorno: "Mais tempo não ajuda: há uma camada inteira de metal entre o líquido e a trinca." }
              ] },
            { tipo: "regua", varia: { instrucao: "Que tamanho de trinca este ensaio acha em 80% das vezes?", pista: "procure onde a curva encontra a linha de 80%.", aceita: [1.95, 2.05], alvo: 2, linha: [80, "80%"], antes: "Ainda deixa passar mais de 20 em cada 100.", depois: "Passou de 80%. Volte até a linha.", certo: "2,0 mm. Para a detecção subir de 80% para 90%, a trinca precisa ser 50% maior." }, instrucao: "Sem o revestimento, vale a curva de campo. Leve a trinca ao tamanho que o ensaio acha em 90% das vezes.",
              rotulo: "Tamanho da trinca", un: "mm", min: 0.5, max: 5, passo: 0.1, inicio: 1, casas: 1, aceita: [2.95, 3.05], alvo: 3,
              pista: "procure onde a curva encontra a linha de 90%.",
              leitura: function (a) { return "trinca de " + w.Bancada.num(a, 1) + " mm → achada em " + w.Bancada.num(pod(a)) + "% das vezes"; },
              desenhar: function (a) {
                return w.Bancada.grafico({ x: [0.5, 5], y: [0, 100], mx: [1, 2, 3, 4, 5], my: [0, 25, 50, 75, 100], ex: "tamanho da trinca (mm)", ey: "detecção (%)",
                  f: pod, v: a, linhas: [{ y: 90, t: "90%" }], alt: "Curva de probabilidade de detecção de campo", leitura: this.leitura(a) });
              },
              retorno: function (a) { return a < 2.95 ? "Com " + w.Bancada.num(a, 1) + " mm, o ensaio ainda deixa passar " + w.Bancada.num(100 - pod(a)) + " em cada 100." : "Passou de 90%. Volte até a linha."; },
              certo: function () { return "É o a90 de campo: 3,0 mm. Na curva de laboratório seria 1,7 mm. O mesmo ensaio rende menos nesta face, com este acesso."; } },
            { tipo: "escolher", instrucao: "O plano pede 90% de detecção com 95% de confiança, nesta face. Que tamanho de trinca ele adota?",
              pista: "são duas exigências: a curva desta face e a confiança de 95%.",
              opcoes: [
                { t: "2,2 mm, o a90/95 do laboratório", retorno: "Tem a confiança pedida, mas a curva é de corpos de prova, e não desta face." },
                { t: "3,0 mm, o a90 de campo", retorno: "A curva é a certa. Falta a incerteza de quem a mediu: os 95% de confiança." },
                { t: "3,75 mm, o a90/95 de campo", certo: true, retorno: "Isso: 1,25 × 3,0 = 3,75. O 1,25 é o fator de confiança do exemplo da aula. Com esse tamanho se calcula o intervalo." }
              ] }
          ],
          registro: function () { return "Com o revestimento por cima, o penetrante não chega à trinca. Sem ele, em campo, o plano parte de 3,75 mm, e não dos 2,2 mm do laboratório."; }
        },
        falas: [{ q: "yuki", t: "O penetrante que usamos é de altíssima sensibilidade e o desempenho em corpo de prova é excelente. Eu confio nele." },
                { q: "yuki", t: "Numa face de encaixe é outra história: geometria fechada, acesso ruim, e a superfície acabou de sair de um processo de remoção de revestimento e jateamento." },
                { q: "yuki", t: "Para uma trinca de um ou dois milímetros ali, a minha probabilidade de detecção não é a do catálogo. É bem menor, e eu não sei quanto menor porque ninguém levantou essa curva." }],
        prof: "Ela acabou de dizer a frase mais importante do capítulo. A curva de PoD vale para aquele defeito, naquela superfície, naquele acesso. Trazer a curva do catálogo para a face do encaixe é usar um número que não pertence ao problema. A saída tem duas etapas: em serviço, um método que contorne a camada; na revisão, remover a camada e ensaiar a face."
      },
      omar: {
        ev: "visual",
        falas: [{ q: "omar", t: "Eu relubrifico em asa, dentro do intervalo, e faço a visual toda vez. Já foram sete desde a revisão." },
                { q: "omar", t: "Nunca vi nada. E eu olho com cuidado, porque é o meu nome no cartão de serviço." }],
        prof: "Ele está certo e o procedimento também. Sete inspeções corretamente executadas olhando para o lado de fora de uma face que trinca por dentro. É por isso que contar inspeções não é o mesmo que contar detecção."
      },
      pris: {
        falas: [{ q: "pris", t: "Remover revestimento e reinspecionar significa tirar motores de linha. Cada dia parado é escala remanejada e passageiro reacomodado." },
                { q: "pris", t: "Se você me disser quantos motores, eu monto o plano. O que eu não consigo montar é 'todos, agora'." }]
      },
      consequencia: {
        ev: "consequencia",
        falas: ["Na bancada de ensaio, uma carenagem com o registro de um evento anterior: a pá foi contida pela carcaça, mas a entrada de ar e a carenagem se desfizeram.",
                "Um pedaço de carenagem que atinja a fuselagem na altura das janelas não tem barreira depois dele."],
        prof: "A carcaça contém a pá, e é isso que ela promete. O que ninguém prometeu conter foi o resto. Quando a consequência não tem barreira seguinte, a decisão não pode depender de uma probabilidade que ninguém mediu."
      }
    },

    decisor: { npc: "drake", elenco: "drake", cargo: "engenharia de manutenção da companhia" },
    gate: {
      incompleto: "Você quer que eu tire motores de linha com {n} de {total} observações? Traga a oficina inteira e a gente conversa.",
      pedeLaudo: "Antes do pedido, a espinha: o que ameaça a pá, o que revelaria isso a tempo, e o que se faz com a informação. Se isso não fechar, não tem ordem de serviço.",
      posLaudo: "Fadiga no encaixe, ultrassom pela raiz em serviço e o revestimento removido na revisão, e reinspeção antecipada. Continue. E cada motor fora de linha é uma escala que eu vou ter que explicar."
    },
    laudo: {
      dano: ["Erosão da borda de ataque da pá por ingestão de partículas",
             "Fadiga de baixo ciclo iniciada na face do encaixe da pá com o disco, sob o revestimento",
             "Corrosão sob tensão na raiz da pá por umidade salina"],
      deteccao: ["Inspeção visual em asa a cada relubrificação, como já é feita",
                 "Em duas etapas: em serviço, ultrassom pela face de raiz, que contorna o revestimento; na revisão, remoção do revestimento e ensaio da face, com probabilidade de detecção levantada para esta geometria",
                 "Análise de vibração do motor em bancada"],
      decisao: ["Manter o intervalo de revisão e reforçar a atenção nas inspeções visuais",
                "Aguardar a próxima revisão programada, que já prevê a remoção do revestimento",
                "Ultrassom pela raiz nos conjuntos em linha já, e antecipar a remoção do revestimento na frota, priorizando os conjuntos com mais ciclos desde a última revisão"],
      corretas: { dano: 1, deteccao: 1, decisao: 2 }
    },

    objecoes: [
      { texto: "Nós usamos o penetrante mais sensível que existe, executado por gente certificada, dentro do procedimento. O que mais você quer?",
        errado: "O problema não é a sensibilidade do método: é onde ele foi aplicado e sobre o quê. Que evidências mostram isso?",
        respostas: [
          { ev: "pod", ganho: 25, reacao: "A curva do catálogo não é a curva da face do encaixe... e ninguém levantou a curva da face do encaixe. Isso me incomoda." },
          { ev: "encaixe", ganho: 20, reacao: "E o dano nasce embaixo do revestimento, numa superfície que só existe quando a pá está desmontada. Prossiga." }
        ] },
      { texto: "Foram sete inspeções visuais desde a revisão, todas dentro do intervalo, todas sem achado. Isso é um programa funcionando.",
        errado: "Sete inspeções corretas sobre a superfície errada não são sete oportunidades de detecção. Que evidências fecham isso?",
        respostas: [
          { ev: "visual", ganho: 25, reacao: "Sete vezes olhando por fora uma face que trinca por dentro. Dito assim, eu contei inspeções e chamei de detecção." },
          { ev: "tensao", ganho: 15, reacao: "E a premissa de contato do relatório de tensão deixou de valer quando o revestimento degradou. Continue." }
        ] },
      { texto: "Se isso fosse um problema de frota, já teria aparecido em algum lugar. Não temos histórico que justifique uma ação extraordinária.",
        errado: "O histórico existe e está a duas salas daqui. Que evidências o trazem para a mesa?",
        respostas: [
          { ev: "precedente", ganho: 30, reacao: "Seis pás trincadas em vinte e três, num motor que já perdeu uma. Isso está no meu arquivo há vinte meses. Eu não abri." },
          { ev: "consequencia", ganho: 20, reacao: "E se sair uma pá, a carcaça contém a pá e não contém a carenagem. Está bem. Eu autorizo a antecipação." }
        ] }
    ],

    vitoria: {
      alternativa: "Drake autoriza a antecipação em duas etapas: os conjuntos em linha recebem ultrassom pela face de raiz na mesma noite, sem remover nada, e os de mais ciclos desde a última revisão saem de linha, o revestimento é removido e a face do encaixe é ensaiada com procedimento levantado para aquela geometria. Trincas aparecem, inclusive num conjunto que estava a poucos milhares de ciclos da revisão programada. A frota volta com intervalo novo, ensaio novo e uma curva de detecção que existe de verdade, e o único custo foi remanejamento de escala.",
      real: "Em 17 de abril de 2018, o voo Southwest 1380, um Boeing 737-700 com motores CFM56-7B24, subia para o cruzeiro quando a pá nº 13 do fã do motor esquerdo rompeu na raiz. Fragmentos e a deformação da carcaça destruíram a entrada de ar e a carenagem; um pedaço atingiu a fuselagem e arrancou a janela da fileira 14. A cabine despressurizou, uma passageira morreu e oito pessoas tiveram ferimentos leves. O conjunto estava em serviço desde 2001, com 32.636 ciclos, e passara por penetrante fluorescente de altíssima sensibilidade na revisão de 2012, sem achados. Lendo a superfície de fratura, o NTSB concluiu que a trinca já existia naquela revisão, com cerca de 1,7 mm, e que muito provavelmente não era detectável nem ali nem nas sete inspeções visuais seguintes. Vinte meses antes, no evento de 2016, seis das vinte e três pás intactas do outro motor tinham trincas no encaixe, achadas só depois de remover o revestimento.",
      refs: ["NTSB, relatório do acidente do voo Southwest 1380 (2018)",
             "NTSB, evento do voo Southwest 3472 (2016)",
             "Referências da Aula 03 do pack"]
    },
    derrota: {
      real: "Drake agradece, registra a sugestão para a próxima revisão de programa e a frota continua voando. Em 17 de abril de 2018 a pá nº 13 rompe na raiz durante a subida: a cabine despressuriza e uma passageira morre. A trinca já existia na revisão de 2012, com cerca de 1,7 mm, e crescia sob o revestimento. O precedente de 2016, com seis pás trincadas em vinte e três, estava no arquivo há vinte meses. A evidência estava toda na oficina; faltou entrar na ordem certa.",
      refs: ["NTSB, relatório do voo Southwest 1380 (2018)", "Referências da Aula 03 do pack"],
      dica: "Contra a defesa do penetrante, use a curva de detecção que não pertence àquela face. Contra as sete visuais, mostre que elas olham por fora. Contra a falta de histórico, abra o arquivo de 2016."
    }
  });
})(window);
