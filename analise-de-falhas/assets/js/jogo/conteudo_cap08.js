/* ============================================================
   Chrono Falha — conteudo_cap08.js
   Capítulo 8 (Aula 08): Point Pleasant, na Virgínia Ocidental,
   sobre o rio Ohio, 13 de dezembro
   de 1967. Missão: convencer o superintendente de rodovias a
   interditar a ponte de olhais antes do congestionamento de Natal.
   NPCs fictícios representativos; epílogo factual (refs Aula 08).
   ============================================================ */
(function (w) {
  "use strict";

  var COBB = { sprite: "af_ray_cobb", corpo: "A", pele: 1, cabelo: { estilo: 5, cor: 6 }, mobilidade: "pe", roupa: "terno" };
  var RUTH = { sprite: "af_ruth_cap08", corpo: "B", pele: 3, cabelo: { estilo: 6, cor: 0 }, mobilidade: "pe", roupa: "campo" };
  var EARL = { sprite: "af_earl", corpo: "A", pele: 2, cabelo: { estilo: 1, cor: 5 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var IVY = { sprite: "af_ivy", corpo: "B", pele: 4, cabelo: { estilo: 3, cor: 0 }, mobilidade: "cadeira", roupa: "jaleco", oculos: true };

  w.Capitulo.montar({
    id: "cap08", aula: 8,
    titulo: "Capítulo 8: o elo que não tinha companheiro",
    epoca: "Ponte de Point Pleasant · rio Ohio · dezembro de 1967",
    conceitoChave: "corrosão, pite e corrosão sob tensão (SCC)",
    viagem: { ano: 1967, lugar: "PONTE DE POINT PLEASANT", detalhe: "13 de dezembro · Virgínia Ocidental, fumaça de fábrica sobre o rio Ohio gelado" },
    kit: "Kit de réplica e medidor de pite",
    cartao: {
      titulo: "PONTE DE POINT PLEASANT",
      sub: "rio Ohio · 13 de dezembro de 1967 · dois dias antes",
      texto: "Esta ponte não é feita de cabos: é feita de uma corrente. Barras de olho de aço de alta " +
             "resistência, ligadas por pinos, uma atrás da outra. Ela foi projetada em 1927 para o " +
             "tráfego de 1927. Depois de amanhã, no fim da tarde, o congestionamento de compras de Natal " +
             "vai enchê-la de caminhões parados.",
      botao: "Entrar em 1967 ▶"
    },
    elenco: {
      cobb: { nome: "Ray Cobb", tag: "superintendência de rodovias", av: COBB },
      ruth: { nome: "Ruth", tag: "comércio da margem", av: RUTH },
      earl: { nome: "Earl", tag: "pintor de ponte há 30 anos", av: EARL },
      ivy: { nome: "Ivy", tag: "laboratório do departamento", av: IVY }
    },
    chegada: [
      "Ponte estreita, rio escuro, cheiro de fumaça de fábrica no ar úmido. Olhe para a estrutura: não há cabo nenhum. São barras de olho, ligadas por pinos, formando uma corrente.",
      "Seis evidências. Guarde a pergunta que vale este capítulo: o que acontece nesta ponte se UM elo romper? A resposta é a Aula 08 e a diferença entre um susto e uma tragédia."
    ],

    ev: {
      corrente: { nome: "Uma corrente, não um cabo", conceito: "Estrutura sem redundância (fracture critical)",
        texto: "A suspensão é feita de barras de olho: duas por elo, ligadas por pinos, formando duas correntes que sustentam o tabuleiro. Num cabo de arame, milhares de fios dividem a carga e a perda de alguns é absorvida. Aqui, cada elo tem só um companheiro, e se um dos dois rompe o outro recebe tudo de uma vez. É uma estrutura sem caminho alternativo de carga." },
      pino: { nome: "O olho fechado sobre o pino", conceito: "Ponto crítico não inspecionável",
        texto: "A região mais tensionada de cada barra é o olho, na garganta ao redor do furo do pino, e ela fica encoberta pela barra vizinha e pelo próprio pino. Para olhar de verdade seria preciso desmontar o elo, o que significa interditar a ponte. Resultado prático: o ponto mais crítico da estrutura nunca foi inspecionado desde 1928." },
      pite: { nome: "Pites na garganta do olhal", conceito: "Pite: o concentrador que a corrosão fabrica",
        texto: "Com espelho e lanterna na fresta entre as barras, a superfície da garganta do olho aparece marcada de pites: cavidades pequenas, fundas, de borda viva. O ar aqui carrega enxofre das fábricas e o rio devolve umidade a noite inteira. A corrosão não precisou consumir a peça: bastou fabricar entalhes onde a tensão já era máxima." },
      scc: { nome: "Aço duro, tensão constante, ambiente agressivo", conceito: "Corrosão sob tensão (SCC)",
        texto: "Ficha do material: aço de alto carbono tratado para resistência elevada, escolhido em 1927 justamente para permitir barras esbeltas. Ivy explica a combinação fatal: quanto mais duro o aço, menor a tolerância a trinca e maior a suscetibilidade. Somando tensão de tração permanente, ambiente com enxofre e umidade, o mecanismo tem nome: corrosão sob tensão, com a trinca crescendo devagar, ano após ano, sem nenhum sinal externo." },
      trafego: { nome: "O tráfego de 1967 numa ponte de 1927", conceito: "Carga de serviço muito acima da de projeto",
        texto: "Contagem do departamento e o relato de Ruth: em 1928 passavam automóveis de menos de duas toneladas. Hoje passam caminhões carregados, muitos deles, e no fim da tarde a ponte engarrafa com o tráfego parado sobre o vão. Parado é pior: a carga deixa de ser um veículo que passa e vira uma fila inteira pesando ao mesmo tempo." },
      gemea: { nome: "A ponte-irmã tem as mesmas marcas", conceito: "Evidência na estrutura gêmea",
        texto: "A poucos quilômetros existe uma ponte praticamente idêntica, do mesmo projeto e da mesma época, em St. Marys. Earl pintou as duas. Nas barras de lá, os mesmos pites, na mesma garganta, do mesmo lado. Não é um defeito isolado desta peça: é o comportamento do projeto inteiro, e isso muda o tamanho da conversa." }
    },

    mapaA: {
      sala: "cap08_a",
      linhas: [
        "WWWWWWWWWWWWWWWWWWWWWWWW",
        "W..qq......cc......QQ..W",
        "W......................W",
        "W..FFFFFFFFFFFFFFFF....W",
        "W..FFFFFFFFFFFFFFFF....W",
        "W......................W",
        "W..mm....mm....mm..gg..W",
        "W......................W",
        "W....................p.W",
        "WWWWWWWWWWWWWWWWWWWWWWWW"
      ],
      legenda: {
        ".": { tile: "asfalto" }, W: { tile: "mar", solido: true },
        F: { tile: "ponte_pista", solido: true }, c: { tile: "torre", solido: true },
        m: { tile: "guarda_corpo", solido: true }, q: { tile: "quadro", solido: true },
        Q: { tile: "ferrugem", solido: true }, g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "🌉 Ponte de Point Pleasant · 13/12/1967",
      luz: { cor: "#9fb4c8", alpha: 0.18 },
      pontos: [
        { x: 3, y: 1, id: "corrente", rotulo: "Prancha original de 1927" },
        { x: 11, y: 1, id: "pino", rotulo: "Elo sobre o pino" },
        { x: 19, y: 1, id: "pite", rotulo: "Garganta do olhal" },
        { x: 8, y: 3, id: "trafego", rotulo: "Fila de caminhões" },
        { x: 16, y: 3, id: "gemea", rotulo: "Fotos da ponte de St. Marys" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Escritório da superintendência" }
      ],
      npcs: [
        { x: 5, y: 5, id: "earl", nome: "Earl", avatar: EARL, dir: 0 },
        { x: 11, y: 5, id: "ruth", nome: "Ruth", avatar: RUTH, dir: 0 },
        { x: 17, y: 5, id: "ivy", nome: "Ivy", avatar: IVY, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap08_b",
      linhas: [
        "##############",
        "#..qq....gg..#",
        "#............#",
        "#..mmmm......#",
        "#..mmmm..cc..#",
        "#......p.....#",
        "##############"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true }, c: { tile: "console", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 7, y: 4 },
      local: "🏛️ Escritório da superintendência de rodovias",
      luz: { cor: "#ffe4bd", alpha: 0.10 },
      pontos: [{ x: 7, y: 5, id: "porta_ponte", rotulo: "Voltar à ponte" }],
      npcs: [{ x: 3, y: 2, id: "cobb", nome: "Ray Cobb", avatar: COBB, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_ponte: "A" },

    achados: {
      corrente: {
        ev: "corrente",
        falas: ["A prancha original de 1927 está no quadro do posto. Não há um único cabo de arame no desenho.",
                "São barras de olho, duas por elo, ligadas por pinos. Duas correntes de aço segurando o tabuleiro inteiro.",
                "Conte de novo: DUAS barras por elo. Se uma romper, a outra recebe toda a carga de uma vez."],
        prof: "Este é o conceito que vale o capítulo. Cabo de arame perdoa: tem milhares de fios. Corrente de dois elos não perdoa nada. Em inglês chamam de fracture critical: peça cuja falha derruba a estrutura inteira."
      },
      pino: {
        ev: "pino", requer: "corrente",
        trava: ["Antes de olhar o elo, entenda como a ponte se sustenta. A prancha original está no posto."],
        falas: ["Subindo até um elo: a região mais tensionada da barra é a garganta ao redor do furo do pino.",
                "E ela está encoberta pela barra vizinha e pelo próprio pino. Para inspecionar de verdade seria preciso desmontar o elo, o que significa fechar a ponte.",
                "Consequência: desde 1928, ninguém nunca olhou o ponto mais crítico desta estrutura."],
        prof: "Anote isso na mesma linha que o aro de Eschede: quando o ponto crítico é inacessível, a inspeção existente não reduz risco nenhum. Ela só produz papel."
      },
      pite: {
        ev: "pite", requer: "pino",
        bancada: {
          titulo: "O tamanho que desperta a trinca", conceito: "Corrosão por pite e início da trinca", quando: "depois", aviso: "Material do exemplo da Aula 08, e não medido nesta ponte.", refs: ["Aula 08"],
          etapas: [
            { tipo: "regua", varia: { instrucao: "Suponha outro ambiente, com limiar de 12. Com os mesmos 250 MPa, ache o maior defeito que fica parado.", pista: "suba até a curva quase tocar os 12.", aceita: [0.575, 0.585], alvo: 0.58, linha: [12, "limiar: 12"], antes: "Fica parada, mas ainda há folga. Aumente mais um pouco.", depois: "K já passou de 12: esta trinca cresce.", certo: "0,58 mm, mais que o dobro. O defeito tolerado cresce com o quadrado do limiar." }, instrucao: "Com 250 MPa e este ambiente, a trinca cresce quando K chega a 8. Ache o maior defeito que ainda fica parado.",
              pista: "suba o tamanho até a curva quase tocar a linha do limiar.", rotulo: "Profundidade do defeito", un: "mm", min: 0.05, max: 1, passo: 0.01, inicio: 0.8, casas: 2, aceita: [0.245, 0.255], alvo: 0.25,
              leitura: function (a) { return w.Bancada.num(a, 2) + " mm → K = " + w.Bancada.num(1.12 * 250 * Math.sqrt(Math.PI * a / 1000), 2) + " MPa·√m"; },
              desenhar: function (a) { return w.Bancada.grafico({ x: [0.05, 1], y: [0, 20], mx: [0.25, 0.5, 0.75, 1], my: [0, 5, 10, 15, 20], cx: 2, ex: "profundidade (mm)", ey: "K (MPa·√m)",
                f: function (v) { return 1.12 * 250 * Math.sqrt(Math.PI * v / 1000); }, v: a, linhas: [{ y: 8, t: "limiar: 8" }], alt: "Fator K por profundidade do defeito", leitura: this.leitura(a) }); },
              retorno: function (a) { return a > 0.255 ? "K já chegou a 8: esta trinca cresce sozinha, com a carga parada." : "Fica parada, mas ainda há folga. Aumente mais um pouco."; },
              certo: function () { return "Um quarto de milímetro. Uma trinca desse tamanho no fundo de um pite pode passar despercebida."; } },
            { tipo: "escolher", instrucao: "No exemplo da aula, uma trinca de 0,5 mm rompe a peça em 0,71 ano. A inspeção é anual. Ela protege?",
              pista: "0,71 ano são quantos meses?",
              opcoes: [
                { t: "Sim: 0,71 ano é quase um ano", retorno: "São oito meses e meio. A peça rompe antes da próxima visita." },
                { t: "Não: a peça pode romper entre duas inspeções", certo: true, retorno: "Isso. O intervalo tem de caber no tempo que resta, com folga." },
                { t: "Sim, se o inspetor for cuidadoso", retorno: "O cuidado não ajuda se a visita chega depois da ruptura." }
              ] }
          ],
          registro: function () { return "No exemplo da aula, uma trinca de 0,26 mm já cresce com a carga parada. Com 0,5 mm, a inspeção anual chega tarde."; }
        },
        trava: ["Primeiro descubra onde fica a região crítica desse elo. Depois vale a pena arrastar o espelho até lá."],
        falas: ["Com espelho e lanterna na fresta entre as barras, a garganta do olho aparece: a superfície está marcada de pites, cavidades pequenas, fundas, de borda viva.",
                "O ar daqui carrega enxofre das fábricas e o rio devolve umidade a noite inteira, há quarenta anos."],
        prof: "Repare no que a corrosão fez e no que ela NÃO fez. Ela não consumiu a peça, não afinou a barra. Ela fabricou entalhes onde a tensão já era máxima. Pite é concentrador de tensão criado pelo ambiente."
      },
      ivy: {
        ev: "scc",
        bancada: {
          titulo: "Trinca de tensão e ambiente", conceito: "Corrosão sob tensão", aviso: "Peça de comparação, junto a uma solda, e não a barra da ponte.", refs: ["Aula 08", "Foto: CEphoto, Uwe Aranas, CC BY-SA 3.0, Wikimedia Commons"],
          etapas: [
            { tipo: "marcar", img: "scc_solda.webp", larg: [1200, 800], descr: "Chapa cortada com um cordão de solda à esquerda, um recorte arredondado em cima e uma rede de trincas finas no centro", alt: "Chapa com trincas ramificadas",
              instrucao: "Ivy guarda esta peça de outro caso. Marque a região com trincas típicas de corrosão sob tensão.",
              pista: "procure linhas finas que se dividem em ramos.", fora: "Aí não há nada que conte a história da peça.",
              regioes: [
                { id: "rede", x: 670, y: 525, l: 270, a: 300, nome: "Trincas ramificadas", certo: true, retorno: "Isso. Trincas finas, em ramos, com quase nenhuma perda de metal em volta." },
                { id: "solda", x: 300, y: 470, l: 170, a: 420, nome: "Cordão de solda", retorno: "É a solda. Ela deixa tensão residual, um dos ingredientes, mas a trinca não está aí." },
                { id: "recorte", x: 715, y: 285, l: 210, a: 150, nome: "Recorte", retorno: "É a borda de um furo. Ela concentra tensão. Veja o que saiu dali." }
              ] },
            { tipo: "escolher", instrucao: "Para este mecanismo, três coisas têm de agir juntas. Quais?",
              pista: "se uma delas sair, a trinca não cresce.",
              opcoes: [
                { t: "Tração mantida, ambiente específico e liga suscetível", certo: true, retorno: "Isso. A ponte tinha as três: peso próprio, ar com enxofre e aço duro." },
                { t: "Vibração, calor e pouca pintura", retorno: "Esses são fatores de outros mecanismos. Aqui a carga pode estar parada." },
                { t: "Impacto, frio e sobrecarga", retorno: "Essa combinação leva à fratura frágil. A corrosão sob tensão cresce devagar, com carga comum." }
              ] }
          ],
          registro: function () { return "Corrosão sob tensão: trincas finas e ramificadas. Pede tração, ambiente e aço suscetível ao mesmo tempo."; }
        },
        falas: [{ q: "ivy", t: "Eu levantei a ficha do material. Aço de alto carbono, tratado para resistência bem alta. Foi escolhido em 27 justamente para deixar as barras esbeltas e a ponte barata." },
                { q: "ivy", t: "E aí está o problema: quanto mais duro o aço, menos ele tolera uma trinca e mais suscetível ele é. Junte tensão de tração permanente, umidade e enxofre." },
                { q: "ivy", t: "O mecanismo tem nome: corrosão sob tensão. A trinca cresce devagar, dentro do metal, por anos, sem dar um único sinal do lado de fora." }],
        prof: "Ela te deu a tríade da Aula 08 completa: material suscetível, tensão de tração e ambiente específico. Falta um dos três e não há SCC. Estão os três aqui, e estão há quarenta anos."
      },
      trafego: {
        ev: "trafego",
        falas: ["Fim de tarde e a ponte engarrafa. Caminhões carregados, um atrás do outro, parados sobre o vão.",
                "A contagem do departamento é clara: em 1928 passavam automóveis de menos de duas toneladas. Hoje passa isto."],
        prof: "E parado é pior que passando. Deixa de ser um veículo cruzando e vira uma fila inteira pesando ao mesmo tempo, com a corrente tensionada ao máximo por minutos seguidos."
      },
      gemea: {
        ev: "gemea",
        falas: ["Fotos da ponte de St. Marys, a poucos quilômetros: mesmo projeto, mesma época, mesmas barras de olho.",
                "Nas fotos das barras de lá, os mesmos pites, na mesma garganta, do mesmo lado."],
        prof: "Isso muda o tamanho da conversa. Não é uma peça ruim: é o comportamento do PROJETO. E dá ao Cobb um segundo motivo para agir, porque agora a responsabilidade dele é sobre duas pontes."
      },
      earl: {
        falas: [{ q: "earl", t: "Pintei essas barras a vida inteira, e a de St. Marys também. Sempre teve uma casquinha ali na dobra do olho, que a gente raspa e cobre." },
                { q: "earl", t: "Nunca ninguém me pediu para olhar por dentro do olho. Nem teria como: a barra do lado tampa tudo." }]
      },
      ruth: {
        falas: [{ q: "ruth", t: "Sexta-feira antes do Natal essa ponte fica parada. Todo mundo de Point Pleasant atravessa para comprar do outro lado." },
                { q: "ruth", t: "Fica caminhão em cima parado, motor ligado, dá pra sentir a ponte tremer quando um deles engata." }]
      }
    },

    decisor: { npc: "cobb", elenco: "cobb", cargo: "superintendência estadual de rodovias" },
    gate: {
      incompleto: "Você quer interditar a única travessia da cidade na semana do Natal com {n} de {total} anotações? Traga tudo, ou vá embora.",
      pedeLaudo: "Está bem. Antes de tudo, monte para mim: o que se observa, qual é o mecanismo e qual é a causa de fundo. Eu preciso poder repetir isso para o governador.",
      posLaudo: "Trinca crescendo por dentro de um elo que ninguém consegue olhar, numa ponte sem elo reserva... continue. Estou com frio na barriga."
    },
    laudo: {
      modo: ["Ruptura súbita de uma barra de olho, seguida do colapso total da ponte em segundos",
             "Afundamento lento do tabuleiro com o passar dos anos",
             "Ruptura dos pinos por cisalhamento sob tráfego pesado"],
      mecanismo: ["Fadiga por vibração do tabuleiro sob o vento",
                  "Trinca a partir de pite de corrosão na garganta do olhal, por corrosão sob tensão em aço de alta resistência",
                  "Sobrecarga instantânea por excesso de peso num único caminhão"],
      causa: ["Manutenção de pintura mal executada ao longo dos anos",
              "Corrente de olhais sem redundância, com a região crítica inacessível à inspeção, sob tráfego muito acima do de projeto",
              "Erro de cálculo do projetista em 1927"],
      corretas: { modo: 0, mecanismo: 1, causa: 1 },
      retornos: {
        modo: { 1: "Sem redundância, não há queda lenta: um elo rompe e tudo vai junto.", 2: "As marcas estão na garganta do olhal, e não nos pinos." },
        mecanismo: { 0: "Os pites e o aço duro contam outra história: tração constante e ambiente.", 2: "Um caminhão pode ser a gota final, mas a trinca já estava lá, vinda do pite." },
        causa: { 0: "A pintura não alcança a garganta do olhal, que fica encoberta.", 2: "A conta de 1927 servia ao tráfego de 1927. Mudaram a carga e o conhecimento do aço." }
      }
    },

    objecoes: [
      { texto: "Essa ponte está de pé há quarenta anos e é inspecionada. Nunca apareceu trinca nenhuma nos relatórios.",
        errado: "Não aparecer é diferente de não existir. Que evidências mostram onde a trinca cresce e por que a inspeção não pode encontrá-la?",
        respostas: [
          { ev: "pino", ganho: 25, reacao: "A garganta fica tapada pela barra do lado e pelo pino. Quer dizer que os quarenta anos de relatório nunca olharam ali. Isso é grave." },
          { ev: "scc", ganho: 20, reacao: "E cresce por dentro, sem sinal externo... Então o meu arquivo inteiro de inspeções não vale como prova de que está boa." }
        ] },
      { texto: "Ferrugem toda ponte tem. A gente raspa e pinta desde sempre. Não vou fechar travessia por causa de casquinha.",
        errado: "O problema não é a perda de material, é o entalhe. Que evidências mostram o que a corrosão fabricou e por que este aço é sensível?",
        respostas: [
          { ev: "pite", ganho: 20, reacao: "Cavidade funda de borda viva, bem no ponto mais tensionado. Colocado assim, não é ferrugem, é uma trinca começada." },
          { ev: "gemea", ganho: 15, reacao: "E a de St. Marys tem as mesmas marcas no mesmo lugar. Então não é uma barra ruim, é o projeto. Agora são duas pontes minhas." }
        ] },
      { texto: "Ainda que uma barra esteja ruim, a estrutura redistribui a carga. Nenhuma ponte cai por causa de uma peça só.",
        errado: "Esta cai. Que evidências mostram que não existe caminho alternativo de carga e que o carregamento de sexta é o pior possível?",
        respostas: [
          { ev: "corrente", ganho: 30, reacao: "Duas barras por elo. Se uma vai, a outra pega tudo de uma vez... Não há terceira. Não há cabo. Meu Deus, eu nunca tinha pensado nessa ponte assim." },
          { ev: "trafego", ganho: 20, reacao: "E na sexta ela fica lotada de caminhão PARADO. Peso máximo, tempo máximo, e nenhum elo reserva. Chega. Eu fecho." }
        ] }
    ],

    vitoria: {
      alternativa: "Cobb interdita a ponte na manhã de 14 de dezembro e desvia o tráfego para a travessia de Gallipolis, engolindo a fúria do comércio na semana do Natal. Uma equipe desmonta dois elos e encontra a trinca na garganta do olhal C13. A ponte de St. Marys é fechada na mesma semana. Em 15 de dezembro de 1967, ao entardecer, a fila de compras de Natal fica presa num desvio de quarenta minutos, reclamando, viva.",
      real: "Na nossa linha do tempo, ninguém desmontou elo nenhum. Em 15 de dezembro de 1967, por volta das 17h, com a ponte lotada de veículos parados no tráfego de Natal, a barra de olho C13N rompeu e a Silver Bridge desabou inteira no rio Ohio em menos de um minuto: 46 mortos. A investigação encontrou uma trinca de poucos milímetros na garganta do olhal, nascida de um pite de corrosão e crescida por corrosão sob tensão e fadiga ao longo de quatro décadas, num ponto que o projeto tornava impossível de inspecionar. O desastre criou os National Bridge Inspection Standards nos Estados Unidos e o conceito de elemento fracture critical.",
      refs: ["NTSB (1970), Highway Accident Report — Silver Bridge collapse",
             "BENNETT; MINDLIN (1973), Engineering Fracture Mechanics 5(1)",
             "Referências da Aula 08 do pack"]
    },
    derrota: {
      real: "Cobb agradece e promete pautar o assunto na reunião de janeiro. Em 15 de dezembro de 1967, por volta das 17h, com a ponte lotada de carros e caminhões parados no tráfego de Natal, a barra de olho C13N rompe e a Silver Bridge desaba inteira no rio Ohio em menos de um minuto: 46 mortos. A trinca tinha poucos milímetros, nascera de um pite de corrosão e crescera por corrosão sob tensão durante quarenta anos, no único ponto da ponte que ninguém podia ver.",
      refs: ["NTSB (1970), Silver Bridge collapse", "Referências da Aula 08 do pack"],
      dica: "Cobb teme o comércio e a política. Contra 'nunca apareceu trinca', o ponto inacessível e a trinca interna; contra 'ferrugem toda ponte tem', o pite como entalhe e a ponte gêmea; contra 'a estrutura redistribui', a corrente sem redundância e a fila parada de sexta."
    }
  });
})(window);
