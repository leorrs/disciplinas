/* ============================================================
   Chrono Bancada, conteudo_cap10.js
   Capítulo 10 (Aula 10): laboratório subterrâneo do Gran Sasso,
   2011. A cadeia de tempo de uma medida de velocidade.
   Missão: convencer o porta-voz da colaboração a AUDITAR a
   cadeia de tempo, a fibra e o oscilador antes de anunciar.

   NPCs de época fictícios representativos; nenhuma pessoa real
   aparece como personagem. Os fatos do epílogo e das evidências
   são os publicados pela própria colaboração (artigo da Aula 10):
   a calibração de duas vias dos 8,3 km de fibra dava 40995,5 ns
   em 2006, deu 41068,6 ns em 2011 antes da reconexão e voltou a
   40994,1 ns depois dela, com o RMS caindo de 6,0 para 3,2 ns;
   conectores mal rosqueados dão cerca de 74 ns de atraso extra,
   por variação da luz que chega ao conversor óptico-elétrico; a
   deriva do oscilador do relógio-mestre dentro do ciclo de
   aquisição vale 114 ± 14 ns/s; o detector vizinho, que vê os
   mesmos múons, registrou degraus de (73,2 ± 9) ns; e o
   resultado final foi 6,5 ns, com parcela estatística de ±7,4 ns e sistemática de −8,0 a +8,3 ns, compatível com a
   velocidade da luz.
   ============================================================ */
(function (w) {
  "use strict";

  var VASARI = { sprite: "pb_vasari", corpo: "A", pele: 1, cabelo: { estilo: 5, cor: 5 }, mobilidade: "pe", roupa: "terno", oculos: true };
  var RENATA = { sprite: "pb_ines", corpo: "B", pele: 2, cabelo: { estilo: 6, cor: 1 }, mobilidade: "pe", roupa: "jaleco" };
  var PJOTR = { sprite: "pb_duane", corpo: "A", pele: 0, cabelo: { estilo: 2, cor: 3 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var TEODORA = { sprite: "pb_teodora", corpo: "B", pele: 3, cabelo: { estilo: 4, cor: 0 }, mobilidade: "cadeira", roupa: "jaleco", oculos: true };

  w.Capitulo.montar({
    id: "cap10", aula: 10,
    titulo: "Capítulo 10: o número que estava entre o sensor e o arquivo",
    epoca: "Laboratório subterrâneo do Gran Sasso · 2011",
    conceitoChave: "aquisição, carimbo de tempo e a soma dos atrasos",
    viagem: { ano: 2011, lugar: "GRAN SASSO",
              detalhe: "2011 · o laboratório sob a montanha, na véspera do anúncio" },
    kit: "Osciloscópio",
    cartao: {
      titulo: "GRAN SASSO",
      sub: "2011 · laboratório subterrâneo, véspera do anúncio",
      texto: "A análise fechou: as partículas parecem chegar cerca de sessenta nanossegundos " +
             "antes do que a velocidade da luz permitiria, e o desvio tem significância " +
             "estatística alta. O comunicado está escrito. Ninguém, ainda, refez a calibração " +
             "de cada elo da cadeia que produziu esse número.",
      botao: "Entrar em 2011 ▶"
    },
    elenco: {
      vasari: { nome: "Dr. Emil Vasari", tag: "porta-voz da colaboração", av: VASARI },
      renata: { nome: "Renata Falco", tag: "técnica da sala do relógio", av: RENATA },
      pjotr: { nome: "Pjotr Sabel", tag: "eletrônica da aquisição", av: PJOTR },
      teodora: { nome: "Teodora Ilic", tag: "física da análise", av: TEODORA }
    },
    chegada: [
      "Mil e tantos metros de rocha por cima, ar seco de túnel e o zumbido dos bastidores. Numa parede, a cadeia de tempo desenhada a caneta de quadro, elo por elo, do satélite ao arquivo.",
      "Seis evidências nesta época. Uma está com a eletrônica da aquisição, e outra na sala de reunião, com quem assina o anúncio."
    ],

    ev: {
      anomalia: { nome: "O resultado, e a significância que ele exibe", conceito: "Significância não é exatidão",
        texto: "No console da análise, o número que motivou o comunicado: as partículas chegam adiantadas em algumas dezenas de nanossegundos em relação ao que a velocidade da luz permitiria, e a barra de erro estatístico é pequena porque há muitos eventos. Repare no que a estatística está dizendo e no que ela não está: ela diz que o número é estável, não que ele é verdadeiro. Erro sistemático não aparece na barra de erro estatístico, por mais eventos que se some." },
      cadeia: { nome: "A cadeia de tempo, elo por elo", conceito: "O resultado é a soma dos atrasos declarados",
        texto: "No quadro, a cadeia inteira desenhada: receptor de GPS em visão comum e relógio de césio nas duas pontas, o pulso de referência descendo 8,3 km de fibra óptica até a sala subterrânea, o conversor óptico-elétrico, o relógio-mestre, o FPGA, o sensor. Ao lado de cada elo, um atraso em nanossegundos, medido uma vez e depois somado a cada evento. O resultado não é uma medida de física: é uma diferença de dois carimbos de tempo menos uma lista de constantes." },
      duasvias: { nome: "A calibração de duas vias, refeita", conceito: "Recalibrar é medir a constante de novo",
        texto: "Na bancada de calibração, a medida de duas vias do atraso da fibra, a mesma técnica de 2006. Em 2006 o valor era 40995,5 ± 0,3 ns, com RMS de 3,2 ns. Agora dá 41068,6 ± 0,5 ns, com RMS de 6,0 ns. São cerca de setenta e três nanossegundos a mais, e o espalhamento quase dobrou. O segundo número é tão importante quanto o primeiro: quando uma constante muda E fica mais suja, o problema é físico, não é ajuste." },
      conector: { nome: "O conector mal rosqueado", conceito: "O atraso não estava na fibra, estava no limiar",
        texto: "O conector da fibra no relógio-mestre não está rosqueado até o fim. Com ele frouxo, chega menos luz ao conversor óptico-elétrico; com menos luz, o tempo de subida e o patamar do amplificador mudam, e o limiar é cruzado mais tarde. O atraso não está no vidro, está na eletrônica respondendo a um pulso mais fraco. Rosqueando corretamente, a medida volta a 40994,1 ± 0,3 ns e o RMS volta a 3,2 ns." },
      oscilador: { nome: "A deriva do oscilador do relógio-mestre", conceito: "Carimbo que depende de quando o evento caiu",
        texto: "Comparando o carimbo de tempo com a posição do evento DENTRO do ciclo de aquisição, aparece uma deriva constante de 114 ± 14 nanossegundos por segundo. Quer dizer que o carimbo de um evento depende de em que ponto do ciclo ele caiu, e não só de quando ele aconteceu. É um segundo erro, independente do primeiro, e mora no mesmo elo da cadeia que ninguém tinha voltado a medir." },
      vizinho: { nome: "O detector vizinho e os degraus na série", conceito: "Testemunha independente, já no arquivo",
        texto: "Na sala de reunião, a série que ninguém tinha olhado: outro detector do mesmo laboratório vê os mesmos múons cósmicos que este, e a diferença de tempo entre os dois é registrada há anos. Ela não é plana. Tem DEGRAUS: um em agosto de 2008 e outro em dezembro de 2011, e o degrau vale 73,2 ± 9 ns. A testemunha independente estava no arquivo o tempo todo, com o número certo, esperando alguém traçar o gráfico." }
    },

    mapaA: {
      sala: "cap10_a",
      linhas: [
        "########################",
        "#..Sss..........Sss....#",
        "#......................#",
        "#.Bbb....Bbb....Bbb....#",
        "#......................#",
        "#....MM....cc..........#",
        "#......................#",
        "#.Bbb...........Bbb....#",
        "#......................#",
        "#....q............gg...p",
        "#......................#",
        "########################"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        B: { tile: "chao_lab", solido: true, obj: "bancada" },
        b: { tile: "chao_lab", solido: true },
        S: { tile: "chao_lab", solido: true, obj: "prateleira" },
        s: { tile: "chao_lab", solido: true },
        M: { tile: "maquina", solido: true },
        c: { tile: "console", solido: true },
        q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 8 },
      local: "🛰️ Sala do relógio e da aquisição · Gran Sasso · 2011",
      luz: { cor: "#cdd9ff", alpha: 0.13 },
      pontos: [
        { x: 11, y: 5, id: "anomalia", rotulo: "Console da análise" },
        { x: 5, y: 9, id: "cadeia", rotulo: "Quadro da cadeia de tempo" },
        { x: 2, y: 3, id: "duasvias", rotulo: "Bancada de calibração da fibra" },
        { x: 5, y: 5, id: "conector", rotulo: "Relógio-mestre e o conector" },
        { x: 23, y: 9, id: "porta_sala", rotulo: "Sala de reunião" }
      ],
      npcs: [
        { x: 16, y: 4, id: "pjotr", nome: "Pjotr Sabel", avatar: PJOTR, dir: 0 },
        { x: 8, y: 2, id: "renata", nome: "Renata Falco", avatar: RENATA, dir: 0 },
        { x: 19, y: 8, id: "teodora", nome: "Teodora Ilic", avatar: TEODORA, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap10_b",
      linhas: [
        "###############",
        "#..qq.........#",
        "#.............#",
        "#....mmmm.....#",
        "#....mmmm..g..#",
        "#.............#",
        "#......p......#",
        "###############"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 7, y: 5 },
      local: "🏛️ Sala de reunião · o comunicado sobre a mesa",
      luz: { cor: "#ffe4bd", alpha: 0.10 },
      pontos: [
        { x: 11, y: 4, id: "vizinho", rotulo: "Série do detector vizinho" },
        { x: 7, y: 6, id: "porta_hall", rotulo: "Voltar à sala do relógio" }
      ],
      npcs: [
        { x: 4, y: 2, id: "vasari", nome: "Dr. Emil Vasari", avatar: VASARI, dir: 0 }
      ]
    },
    portas: { porta_sala: "B", porta_hall: "A" },

    achados: {
      anomalia: {
        ev: "anomalia",
        falas: ["No console da análise, o histograma que motivou tudo, com a linha vertical do valor esperado bem fora do pico.",
                "As partículas chegam adiantadas em algumas dezenas de nanossegundos em relação ao que a velocidade da luz permitiria, e a barra de erro estatístico é pequena, porque há muitos eventos.",
                "Impresso ao lado, o rascunho do comunicado, já com data."],
        prof: "Preste atenção no que a estatística está dizendo: que o número é ESTÁVEL, não que ele é verdadeiro. Erro sistemático não aparece na barra de erro estatístico, e somar eventos não o reduz. Esta é a mesma armadilha do prólogo, com quatro ordens de grandeza a mais de dinheiro em cima."
      },
      cadeia: {
        bancada: {
          titulo: "Um tom que não existe", conceito: "Taxa de amostragem e aliasing", quando: "depois", aviso: "Aquisição do exemplo da Aula 10, e não a do experimento.", refs: ["Aula 10"],
          etapas: [
            { tipo: "prever", instrucao: "Um tom de 850 Hz é gravado a 1.000 amostras por segundo. No espectro, o pico aparece em:",
              opcoes: [ { t: "850 Hz", volta: "A 1.000 amostras por segundo, só se enxerga até 500 Hz." }, { t: "150 Hz", certo: true }, { t: "lugar nenhum", volta: "O tom não some: ele se disfarça em outra frequência." } ], depois: "O arquivo mostra um tom limpo em 150 Hz. A máquina não tem nada em 150 Hz." },
            { tipo: "regua", instrucao: "Ache a menor taxa, na régua, que põe o pico no lugar certo, em 850 Hz.",
              pista: "é preciso mais de duas amostras por volta do sinal.", rotulo: "Amostras por segundo", un: "", min: 1000, max: 3000, passo: 200, inicio: 1000, casas: 0, aceita: [1800, 1800], alvo: 1800,
              leitura: function (s) { return w.Bancada.num(s) + " por segundo → pico em " + w.Bancada.num(Math.abs(850 - s * Math.round(850 / s))) + " Hz"; },
              desenhar: function (s) { return w.Bancada.grafico({ x: [1000, 3000], y: [0, 1000], mx: [1000, 1500, 2000, 2500, 3000], my: [0, 250, 500, 750, 1000], ex: "amostras por segundo", ey: "onde o pico aparece (Hz)",
                f: function (v) { return v < 1700 ? Math.abs(850 - v) : 850; }, v: s, linhas: [{ y: 850, t: "tom real: 850 Hz" }], alt: "Frequência em que o pico aparece por taxa de amostragem", leitura: this.leitura(s) }); },
              retorno: function (s) { return s > 1800 ? "O pico está certo, mas uma taxa menor já basta." : "O pico ainda está no lugar errado. Repare: ele anda quando a taxa muda. É o sinal de que o tom está acima do limite."; },
              certo: function () { return "Acima de 1.700 por segundo, o pico para em 850 Hz. Depois de gravado errado, nenhum filtro conserta."; } }
          ],
          registro: function () { return "Tom de 850 Hz a 1.000 amostras por segundo vira 150 Hz. É preciso amostrar acima do dobro, com filtro antes do conversor."; }
        },
        ev: "cadeia",
        falas: ["No quadro, a cadeia de tempo desenhada de ponta a ponta, e é uma fila longa: receptor de GPS em visão comum e relógio de césio nas duas pontas, o pulso de referência descendo 8,3 km de fibra até aqui embaixo, o conversor óptico-elétrico, o relógio-mestre, o FPGA, o sensor.",
                "Ao lado de cada elo, um atraso escrito em nanossegundos. Alguns têm data de 2006 e 2007.",
                "Embaixo da lista, a conta: dois carimbos de tempo separados por centenas de quilômetros, menos a soma dessas constantes."],
        prof: "Escreva isso no seu caderno: o resultado NÃO é uma medida de física, é uma diferença de dois carimbos menos uma lista de constantes. Toda cadeia de aquisição é assim, inclusive a sua. E constante medida uma vez e nunca mais é uma hipótese que envelhece dentro da conta."
      },
      duasvias: {
        bancada: {
          titulo: "Setenta e três nanossegundos", conceito: "Atraso e calibração do sistema", quando: "depois", aviso: "Valores da calibração do caso.", refs: ["Aula 10", "Aula 11"],
          etapas: [
            { tipo: "escolher", instrucao: "O atraso da fibra era 40.995,5 ± 0,3 ns em 2006. Agora deu 41.068,6 ± 0,5 ns. A diferença pode ser acaso?",
              pista: "subtraia os dois e compare com as incertezas.",
              opcoes: [
                { t: "Sim: são 73 ns em 41 mil, menos de 0,2%", retorno: "Compare com a incerteza, e não com o total. A das duas juntas é de uns 0,6 ns." },
                { t: "Não: 73 ns é mais de cem vezes a incerteza", certo: true, retorno: "Isso. Alguma coisa mudou no caminho do sinal desde 2006." },
                { t: "Só repetindo por mais um ano para saber", retorno: "A diferença já é enorme perto da incerteza. O que falta é achar a causa." }
              ] },
            { tipo: "escolher", instrucao: "O resultado do experimento usa o atraso de 2006. Mais um ano de dados tiraria esse erro?",
              pista: "o atraso é somado igual a cada evento.",
              opcoes: [
                { t: "Sim: com mais eventos, a média melhora", retorno: "A barra de erro encolhe, e o valor continua no lugar errado." },
                { t: "Sim, se os eventos forem de outra época", retorno: "A constante continua a de 2006. Todos os eventos novos erram igual." },
                { t: "Não: ele desloca todos os eventos do mesmo tanto", certo: true, retorno: "Isso. Mais dados dão mais certeza do valor errado." }
              ] }
          ],
          registro: function () { return "O atraso da fibra mudou 73 ns, mais de cem vezes a incerteza. Mais eventos não corrigem uma constante errada."; }
        },
        ev: "duasvias", requer: "cadeia",
        trava: ["Antes de recalibrar um elo, entenda a cadeia inteira. Comece pelo quadro."],
        falas: ["Na bancada, a medida de duas vias do atraso da fibra, refeita com a mesma técnica de 2006.",
                "Em 2006 o valor era 40995,5 ± 0,3 nanossegundos, com RMS de 3,2. Agora dá 41068,6 ± 0,5, com RMS de 6,0.",
                "São cerca de setenta e três nanossegundos a mais. E o espalhamento quase dobrou."],
        prof: "Os dois números importam, e o segundo é o que quase todo mundo ignora. Quando uma constante muda E fica mais suja ao mesmo tempo, não é deriva lenta nem ajuste: é alguma coisa física acontecendo no caminho. Vá procurar o que mudou de lugar."
      },
      conector: {
        ev: "conector", requer: "duasvias",
        trava: ["Sem a recalibração na mão, o conector é só um conector. Refaça a medida de duas vias primeiro."],
        falas: ["O conector da fibra na entrada do relógio-mestre não está rosqueado até o fim. Meia volta, talvez.",
                "Com ele frouxo chega menos luz ao conversor óptico-elétrico. E com menos luz o tempo de subida e o patamar do amplificador mudam, ou seja, o limiar é cruzado mais tarde.",
                "Rosqueado corretamente, a medida de duas vias volta a 40994,1 ± 0,3 nanossegundos, e o RMS volta a 3,2."],
        prof: "Repare em onde o atraso morava: não no vidro, na ELETRÔNICA respondendo a um pulso mais fraco. É por isso que a lista de constantes não protege ninguém sozinha: o atraso de um elo depende do sinal que chega nele, e um conector meia volta frouxo não aparece em nenhum desenho."
      },
      pjotr: {
        ev: "oscilador",
        falas: [{ q: "pjotr", t: "Enquanto vocês olhavam a fibra, eu fui atrás de outra coisa que me incomodava: o carimbo depende de ONDE no ciclo de aquisição o evento cai." },
                { q: "pjotr", t: "Comparei o carimbo com a posição do evento dentro do ciclo. Aparece uma deriva constante, de cento e catorze nanossegundos por segundo, com catorze de incerteza." },
                { q: "pjotr", t: "É o oscilador do relógio-mestre. E é um segundo erro, independente do primeiro, no mesmo elo que ninguém voltou a medir desde a montagem." }],
        prof: "Dois erros independentes no mesmo elo é o retrato de um elo NÃO AUDITADO, e não azar. Onde ninguém volta a medir, os defeitos se acumulam sem competir entre si. Guarde para a última objeção: um erro pode ser distração, dois no mesmo lugar é processo."
      },
      renata: {
        falas: [{ q: "renata", t: "Eu opero a sala do relógio. Aquele conector eu já mexi, em manutenção, e não tenho como jurar que rosqueei até o fim." },
                { q: "renata", t: "E não é vergonha minha: não existe procedimento que mande conferir o atraso da fibra depois de mexer nela. A constante está no quadro desde 2006, escrita a caneta." }]
      },
      teodora: {
        falas: [{ q: "teodora", t: "Eu fiz a análise. Ela está certa, no sentido de que o número sai daquilo que entrou. Meu problema é que eu não medi nada: eu recebi constantes." },
                { q: "teodora", t: "Se alguém me perguntar de onde vem o 40995, eu aponto para o quadro. E o quadro aponta para 2006." }]
      },
      vizinho: {
        ev: "vizinho",
        falas: ["Sobre a mesa da sala de reunião, uma pasta que veio de outro grupo do mesmo laboratório: outro detector, aqui embaixo, vê os mesmos múons cósmicos que este.",
                "A diferença de tempo entre os dois detectores está registrada há anos, evento a evento. Ninguém tinha traçado o gráfico.",
                "Traçado, ele não é plano. Tem degraus: um em agosto de 2008 e outro em dezembro de 2011. O degrau vale 73,2 ± 9 nanossegundos."],
        prof: "Aqui está a coisa mais dura deste capítulo: a testemunha independente estava no arquivo o tempo todo, com o número certo, esperando alguém desenhar. Método independente é o que pega viés, e ele não precisava ser construído. Precisava ser LIDO."
      }
    },

    decisor: { npc: "vasari", elenco: "vasari", cargo: "porta-voz da colaboração" },
    gate: {
      incompleto: "O senhor quer segurar um anúncio com {n} de {total} anotações? Há centenas de pessoas nesta colaboração e uma data marcada. Traga o levantamento inteiro.",
      pedeLaudo: "Seis. Está bem, o senhor foi à sala do relógio e não só à sala de reunião. Antes de me pedir para segurar: o que essa cadeia MEDE, onde ela MENTE e o que a VALIDA. Comece pelo 'mente'.",
      posLaudo: "A soma dos atrasos, e não a física. Eu sei disso desde sempre e nunca tinha dito em voz alta desse jeito. Continue."
    },
    laudo: {
      retornos: {
        modo: { 1: "Esse é um dos elos. O resultado é a conta inteira.", 2: "A significância diz que o número é estável, e não que é verdadeiro." },
        mecanismo: { 0: "A dúvida não está no céu: dois elos mudaram dentro do laboratório.", 2: "A barra é pequena porque há muitos eventos. O erro é fixo." },
        causa: { 0: "Mais dados dão mais certeza do mesmo desvio.", 2: "A constante de 2006 pode ser remedida hoje. Publicar antes é passar a dúvida adiante." }
      },
      modo: ["O tempo de voo da partícula, que é a diferença de dois carimbos de tempo menos a soma dos atrasos de cada elo",
             "O atraso de propagação do pulso de referência ao longo dos 8,3 km de fibra, medido pela técnica de duas vias",
             "A significância estatística do desvio, calculada sobre o número total de eventos acumulados na campanha"],
      mecanismo: ["A rocha da montanha atenua o sinal de GPS e por isso o carimbo de tempo chega degradado ao laboratório",
                  "Cada elo entra na conta como constante medida uma vez, e dois elos mudaram sem avisar, sem que nada no procedimento mandasse remedi-los",
                  "O número de eventos ainda é pequeno para uma diferença dessa ordem e a barra estatística está subestimada"],
      causa: ["Acumular mais um ano de dados até que a significância estatística do desvio suba de seis para dez sigma",
              "Refazer a calibração de duas vias da fibra e cruzar com a série do detector vizinho, que vê os mesmos múons por outra eletrônica",
              "Publicar com a ressalva de que a calibração é de 2006 e deixar que a comunidade verifique depois do anúncio"],
      corretas: { modo: 0, mecanismo: 1, causa: 1 }
    },

    objecoes: [
      { texto: "O desvio tem significância estatística altíssima. Com esse número de eventos, um resultado assim não é engano: é fato experimental.",
        errado: "Não discuta a estatística, que está certa. Mostre o que ela não cobre, e mostre de que o resultado é feito.",
        respostas: [
          { ev: "anomalia", ganho: 20,
            reacao: "A barra estatística diz que o número é estável, não que é verdadeiro. Eu já ensinei isso em sala e estava prestes a esquecer na minha própria mesa." },
          { ev: "cadeia", ganho: 15,
            reacao: "E o resultado é dois carimbos menos uma lista de constantes escritas a caneta em 2006. Continue." }
        ] },
      { texto: "A fibra foi calibrada em 2006 pela técnica de duas vias e conferida em 2007 com relógio portátil. Atraso de fibra não muda sozinho: é vidro, é comprimento, é índice de refração.",
        errado: "Ele está certo sobre o vidro, e é por isso que a resposta não é discutir fibra. Mostre a medida nova e mostre onde o atraso realmente mora.",
        respostas: [
          { ev: "duasvias", ganho: 20,
            reacao: "Setenta e três nanossegundos a mais E o espalhamento dobrado. O segundo número me incomoda mais que o primeiro, confesso." },
          { ev: "conector", ganho: 15,
            reacao: "Meia volta de rosca, menos luz, limiar cruzado mais tarde... e o atraso volta ao valor de 2006 quando se aperta. Isso não é vidro, é limiar." }
        ] },
      { texto: "Ainda assim, vocês não têm uma medida independente para comparar. Se eu segurar o anúncio, eu seguro por causa de uma suspeita, e a colaboração inteira paga o preço da hesitação.",
        errado: "Essa é a objeção que decide o capítulo. Mostre a medida independente que já existe, e mostre por que o problema é do processo e não de um descuido.",
        respostas: [
          { ev: "vizinho", ganho: 20,
            reacao: "Outro detector, mesmos múons, outra eletrônica, e degraus de setenta e três nanossegundos nas datas certas? Isso está no nosso próprio laboratório desde 2008." },
          { ev: "oscilador", ganho: 15,
            reacao: "E dois erros independentes no mesmo elo não auditado. Está bem: eu seguro o anúncio e mando auditar a cadeia inteira, elo por elo, antes de qualquer coisa." }
        ] }
    ],

    vitoria: {
      alternativa: "Vasari segura o comunicado e manda auditar a cadeia inteira. A fibra é reconectada e recalibrada, a deriva do oscilador entra na conta, e a série do detector vizinho passa a ser traçada todo mês, como monitor permanente do sistema de tempo. Entra no procedimento uma regra curta que não existia: toda intervenção física num elo da cadeia obriga a remedir o atraso daquele elo antes do próximo dado válido. O anúncio que sai, semanas depois, é o de uma medida compatível com a velocidade da luz, e ninguém precisa desdizer nada.",
      real: "Na nossa linha do tempo o anúncio foi feito, e é preciso ser justo com quem o fez: a colaboração não afirmou ter derrubado a relatividade. Publicou a anomalia com as ressalvas explícitas e pediu escrutínio independente, que é o comportamento correto diante de um resultado que se desconfia. O escrutínio veio, e veio primeiro de dentro: durante a parada técnica do inverno de 2011, uma série de medidas adicionais no sistema de tempo achou os dois defeitos. O primeiro era um conector de fibra mal encaixado, que reduzia a luz no conversor óptico-elétrico do relógio-mestre e atrasava o limiar em cerca de 74 nanossegundos; a calibração de duas vias, que dava 40995,5 ± 0,3 ns em 2006, dava 41068,6 ± 0,5 ns antes da reconexão e voltou a 40994,1 ± 0,3 ns depois dela, com o RMS caindo de 6,0 para 3,2 ns. O segundo era o oscilador do relógio-mestre, com deriva de 114 ± 14 nanossegundos por segundo dentro do ciclo de aquisição. E a confirmação independente estava mesmo guardada: a diferença de tempo entre este detector e o detector vizinho, que vê os mesmos múons, mostra degraus de 73,2 ± 9 ns, um em agosto de 2008 e outro em dezembro de 2011, na reconexão da fibra. Refeita a medida, o tempo de chegada ficou em 6,5 nanossegundos em relação ao valor esperado para a luz, com incerteza estatística de ±7,4 ns e sistemática de −8,0 a +8,3 ns, ou seja, compatível com ela. Nenhum dos dois erros estava na física: os dois estavam entre o sensor e o arquivo.",
      refs: ["OPERA Collaboration (2012), Measurement of the neutrino velocity with the OPERA detector in the CNGS beam, JHEP 2012(10):093",
             "Referências da Aula 10 do pack"]
    },
    derrota: {
      real: "O anúncio sai com a calibração de 2006. Meses de escrutínio depois, a auditoria da cadeia acha os dois defeitos, e a história real é esta: um conector de fibra mal encaixado reduzia a luz no conversor óptico-elétrico do relógio-mestre e atrasava o limiar em cerca de 74 nanossegundos, o que a calibração de duas vias mostra sem ambiguidade, 40995,5 ± 0,3 ns em 2006, 41068,6 ± 0,5 ns antes da reconexão e 40994,1 ± 0,3 ns depois dela, com o RMS voltando de 6,0 para 3,2; e o oscilador do relógio-mestre derivava 114 ± 14 nanossegundos por segundo dentro do ciclo de aquisição. A confirmação independente estava no próprio laboratório desde 2008, na diferença de tempo com o detector vizinho, que mostra degraus de 73,2 ± 9 ns. Refeita a medida, o tempo de chegada ficou em 6,5 nanossegundos em relação ao esperado para a luz, com incerteza estatística de ±7,4 ns e sistemática de −8,0 a +8,3 ns, compatível com ela. A colaboração agiu com honestidade e achou os próprios erros, mas o preço de auditar depois do anúncio, e não antes, é público e não se desconta. Você sabia, e saber não bastou: conhecimento só evita dado errado quando vira decisão de quem decide.",
      refs: ["OPERA Collaboration (2012), JHEP 2012(10):093"],
      dica: "Vasari não é imprudente: ele tem centenas de pessoas na colaboração e uma data marcada, e a objeção dele sobre não haver medida independente é justa. Cada objeção tem duas evidências. Contra a significância, o que a estatística não cobre e do que o resultado é feito; contra 'fibra não muda', a recalibração e o limiar; contra 'não há comparação', o detector vizinho e os dois erros no mesmo elo."
    }
  });
})(window);
