/* ============================================================
   Chrono Prognóstico — conteudo_cap01.js
   Capítulo 1 (Aula 01): Gênova, agosto de 2018, na véspera do
   colapso do viaduto do Polcevera. Missão: convencer a concessão
   a interditar o vão do pilone 9 e antecipar o reforço.
   NPCs fictícios representativos; epílogo factual (refs Aula 01).
   ============================================================ */
(function (w) {
  "use strict";

  var BRUNI = { sprite: "fig_bruni", corpo: "A", pele: 1, cabelo: { estilo: 5, cor: 5 }, mobilidade: "pe", roupa: "terno" };
  var ELISA = { sprite: "fig_elisa", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 1 }, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var GINO = { sprite: "fig_gino", corpo: "A", pele: 2, cabelo: { estilo: 1, cor: 0 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var LUCIA = { sprite: "fig_lucia", corpo: "B", pele: 3, cabelo: { estilo: 2, cor: 0 }, mobilidade: "pe", roupa: "uniforme" };

  /* FS(t) = 2,0 · [(1 − perda) ÷ (1 + demanda)]^t, com as taxas da Aula 01 */
  function margem(t) { return 2 * Math.pow(0.994 / 1.008, t); }

  w.Capitulo.montar({
    id: "cap01", aula: 1,
    titulo: "Capítulo 1: o aço dentro do concreto",
    epoca: "Gênova · Itália · agosto de 2018",
    conceitoChave: "da autópsia ao prognóstico: inspecionabilidade e cobertura",
    viagem: { ano: 2018, lugar: "GÊNOVA, ITÁLIA", detalhe: "agosto · chuva forte prevista, obra de reforço em orçamento" },
    kit: "Sonda de reflectometria",
    cartao: {
      titulo: "SALA TÉCNICA DA CONCESSÃO",
      sub: "Gênova · agosto de 2018 · o viaduto do Polcevera com tráfego pesado",
      texto: "Um viaduto de 56 anos atravessa a cidade e carrega uma das principais rotas de carga do " +
             "norte da Itália. Os estais não são cabos: são feixes de cordoalha protendida dentro de " +
             "uma casca de concreto. Existe um projeto de reforço para o pilone 9, orçado e não " +
             "executado. Você tem esta tarde para transformar um relatório numa interdição.",
      botao: "Entrar em 2018 ▶"
    },
    elenco: {
      bruni: { nome: "Eng. Bruni", tag: "direção de operações da concessão", av: BRUNI },
      elisa: { nome: "Elisa", tag: "engenharia de estruturas", av: ELISA },
      gino: { nome: "Gino", tag: "encarregado de inspeção em campo", av: GINO },
      lucia: { nome: "Lucia", tag: "planejamento e tráfego", av: LUCIA }
    },
    chegada: [
      "Você chegou na véspera. Chove desde manhã, o tráfego está pesado e a sala técnica discute cronograma de obra, não risco.",
      "Seis evidências. Sua tese é impopular e cara: a estrutura que sustenta o vão não pode ser inspecionada pelo método que estão usando, e o que se mede não é o que decide."
    ],

    ev: {
      projeto: { nome: "O estai dentro de uma casca de concreto", conceito: "Inspecionabilidade é requisito de projeto",
        texto: "O projeto de 1962 não usa cabo exposto: os feixes de cordoalha de aço protendido são envolvidos por uma casca de concreto, para proteger o aço e reduzir manutenção. O efeito prático foi o oposto: o concreto escondeu o aço. Qualquer corrosão que comece ali dentro fica invisível, e a inspeção visual olha para o concreto, não para o que sustenta a ponte." },
      alerta: { nome: "O alerta do próprio projetista, de 1979", conceito: "Alerta sem prazo é documento",
        texto: "Na estante, uma publicação de 1979 assinada pelo próprio projetista da ponte, alertando para a degradação do concreto dos estais no ambiente de Gênova, com maresia e poluição industrial. O documento está ali há quase quarenta anos, citado em relatórios e nunca convertido em prazo." },
      reforco: { nome: "O reforço que já foi feito, no outro pilone", conceito: "A solução existe e já foi aplicada",
        texto: "Nos anos 1990 um dos pilones recebeu cabos externos de reforço. Funcionou, está lá, e é a prova de que a intervenção é tecnicamente viável nesta estrutura. O pilone 9 tem o mesmo reforço em projeto, orçado, e não executado." },
      cobertura: { nome: "O ensaio mede onde alcança, não onde importa", conceito: "Cobertura, não método",
        texto: "Desde 2015 há ensaios de reflectometria nas cordoalhas, com perdas médias estimadas entre 10% e 20%. As duas partes da frase importam: uma estimativa modesta, e apenas nos trechos que o método consegue alcançar. A zona de ancoragem, embutida, fica fora. Pela conta da Aula 01, no simulador da margem ao longo da vida: com fator de segurança de projeto de 2,0, aço perdendo 0,6% ao ano e demanda subindo 0,8% ao ano, a margem cruza o mínimo de 1,5 em cerca de 21 anos; com a perda de aço em dobro, em cerca de 14. Esta ponte tem 56 anos, e o ensaio só mede parte do aço." },
      redundancia: { nome: "Um estai, nenhum caminho alternativo", conceito: "Estrutura sem redundância",
        texto: "Cada vão é sustentado por poucos elementos, e a perda de um deles não tem para onde transferir carga. Numa estrutura redundante, um elemento degradado é um problema de manutenção; aqui, é um problema de colapso." },
      chuva: { nome: "A previsão para amanhã", conceito: "Carga máxima e condição desfavorável",
        texto: "A previsão é de temporal com rajadas fortes na faixa da manhã, exatamente no horário de pico de caminhões. É a combinação clássica: a maior demanda chegando no dia em que a capacidade está no ponto mais baixo que já esteve." }
    },

    mapaA: {
      sala: "cap01_a",
      linhas: [
        "hhhhhhhhhhhhhhhhhhhhhhhh",
        "h..qq......TT......cc..h",
        "h......................h",
        "h..PPPPPPPPPPPPPPPP....h",
        "h..PPPPPPPPPPPPPPPP....h",
        "h......................h",
        "h..mm....mm....mm..gg..h",
        "h......................h",
        "h....................p.h",
        "hhhhhhhhhhhhhhhhhhhhhhhh"
      ],
      legenda: {
        ".": { tile: "asfalto" }, h: { tile: "guarda_corpo", solido: true },
        P: { tile: "ponte_pista", solido: true }, T: { tile: "torre", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        c: { tile: "console", solido: true }, g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "🌉 Canteiro sob o viaduto · Gênova · ago/2018",
      luz: { cor: "#9fb3c8", alpha: 0.16 },
      pontos: [
        { x: 8, y: 3, id: "projeto", rotulo: "Estai do pilone 9" },
        { x: 3, y: 1, id: "alerta", rotulo: "Estante de relatórios" },
        { x: 16, y: 4, id: "reforco", rotulo: "Pilone reforçado nos anos 90" },
        { x: 19, y: 1, id: "chuva", rotulo: "Boletim meteorológico" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Sala da direção" }
      ],
      npcs: [
        { x: 4, y: 5, id: "elisa", nome: "Elisa", avatar: ELISA, dir: 0 },
        { x: 10, y: 5, id: "gino", nome: "Gino", avatar: GINO, dir: 0 },
        { x: 15, y: 5, id: "lucia", nome: "Lucia", avatar: LUCIA, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap01_b",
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
        ".": { tile: "tapete" }, "#": { tile: "parede", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 8, y: 4 },
      local: "🏛️ Sala da direção de operações · Gênova",
      luz: { cor: "#ffe4bd", alpha: 0.10 },
      pontos: [{ x: 6, y: 5, id: "porta_obra", rotulo: "Voltar ao canteiro" }],
      npcs: [{ x: 4, y: 2, id: "bruni", nome: "Eng. Bruni", avatar: BRUNI, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_obra: "A" },

    achados: {
      projeto: {
        ev: "projeto",
        bancada: {
          titulo: "Por dentro do estai", conceito: "Projetar pensando na inspeção",
          aviso: "Imagem ilustrativa gerada para o curso; a janela aberta no concreto é didática.",
          refs: ["Aula 01"],
          etapas: [
            { tipo: "escolher", img: "cap01_estai.webp", larg: [1200, 570], alt: "Estai de concreto inclinado, com manchas e fissuras finas",
              instrucao: "A inspeção visual anota: superfície íntegra. O que isso garante?",
              pista: "a inspeção olhou o concreto. É ele que puxa o vão para cima?",
              opcoes: [
                { t: "Que o vão está seguro até a próxima inspeção", retorno: "A inspeção olhou o concreto. Falta saber o estado do que trabalha tracionado, e ele não aparece aqui." },
                { t: "Só o estado do concreto que aparece na foto", certo: true, retorno: "Isso. A conclusão vale para o que foi visto: a casca. O que sustenta o vão está atrás dela." },
                { t: "Que o aço está protegido lá dentro", retorno: "Umidade e sais atravessam o concreto." }
              ] },
            { tipo: "marcar", img: "cap01_corte.webp", larg: [1200, 570], alt: "O mesmo estai com uma janela didática que mostra as cordoalhas",
              descr: "Estai de concreto com uma janela aberta no meio. Dentro dela, quatro cordoalhas de aço acompanham a inclinação.",
              instrucao: "Agora com uma janela didática no concreto. Marque o que carrega o peso do vão.",
              pista: "o estai trabalha puxado. Qual destes materiais resiste à maior parte da tração?",
              fora: "Aqui é o céu, atrás do estai.",
              regioes: [
                { id: "cordoalha", x: 600, y: 270, l: 620, a: 150, nome: "cordoalhas de aço", certo: true,
                  retorno: "São as cordoalhas, tracionadas. O item que não pode falhar é o que a inspeção de rotina não vê." },
                { id: "casca", x: 600, y: 285, l: 1200, a: 400, nome: "casca de concreto",
                  retorno: "O concreto protege e dá forma, mas quase não resiste à tração. Quem puxa o vão está dentro dele." }
              ] }
          ],
          registro: function () { return "A inspeção visual vale para a casca. As cordoalhas, que carregam o vão, pedem um ensaio que as alcance."; }
        },
        falas: ["De perto, o estai não parece um cabo: parece uma coluna inclinada de concreto, com manchas de umidade e fissuras finas.",
                "O aço que sustenta o vão está lá dentro, protendido, invisível. Por fora não há o que ver, e é por isso que a inspeção visual sempre aprova."],
        prof: "Aqui está a lição que abre o curso. Inspecionabilidade não é conveniência de manutenção: é requisito de projeto. Uma estrutura que não pode ser inspecionada não pode ser gerida, por melhor que seja a equipe."
      },
      alerta: {
        ev: "alerta",
        falas: ["Na estante, entre relatórios de tráfego, um artigo de 1979 assinado pelo próprio projetista da ponte.",
                "Ele alerta para a degradação do concreto dos estais no ambiente de Gênova, com maresia e poluição industrial. O documento tem trinta e nove anos."],
        prof: "Alerta técnico sem prazo e sem responsável é documento, não barreira. Este aqui é de 1979 e continua sendo citado em reuniões como se citar fosse tratar."
      },
      reforco: {
        ev: "reforco",
        falas: ["No pilone vizinho dá para ver os cabos externos instalados nos anos 1990, expostos, tensionados, visíveis.",
                "Funcionou. E prova que a intervenção é viável nesta estrutura: já foi feita aqui, com esta geometria e este tráfego."],
        prof: "Este é o argumento mais forte que você tem, e o mais fácil de perder. Quando a solução já foi aplicada na obra ao lado, a discussão deixa de ser técnica e passa a ser de prioridade."
      },
      elisa: {
        ev: "cobertura",
        bancada: {
          titulo: "Quanto tempo a margem dura", conceito: "Margem de segurança ao longo do tempo",
          aviso: "Modelo da Aula 01 com taxas constantes. É um exemplo de cálculo, não o prazo desta ponte.",
          refs: ["Aula 01"],
          etapas: [
            { tipo: "prever", instrucao: "Fator inicial 2,0. O aço perde 0,6% ao ano e a demanda sobe 0,8% ao ano. Se só a perda de aço dobrar, o prazo até o mínimo de 1,5:",
              depois: "Previsão guardada. Primeiro, a régua com as taxas originais.",
              opcoes: [{ t: "Cai pela metade", volta: "A demanda também gasta a margem, e ela não dobrou." }, { t: "Cai cerca de um terço", certo: true }, { t: "Quase não muda", volta: "A perda de aço responde por boa parte da queda." }] },
            { tipo: "regua", varia: { instrucao: "Agora o critério é mais exigente: mínimo de 1,7. Qual é o primeiro ano abaixo dele?", pista: "procure onde a curva encontra a linha do 1,7.", aceita: [12, 12], alvo: 12, linha: [1.7, "mínimo 1,7"], antes: "Ainda há folga: o fator está acima de 1,7. Avance.", depois: "Já estava abaixo do mínimo antes disso. Volte.", certo: "Cerca de 12 anos, contra 21 com o mínimo de 1,5. Exigir mais margem encurta o prazo para agir." }, instrucao: "Leve a régua ao primeiro ano em que o fator fica abaixo de 1,5.",
              rotulo: "Tempo de serviço", un: "anos", min: 0, max: 40, passo: 1, inicio: 5, casas: 0, aceita: [21, 21], alvo: 21,
              pista: "procure onde a curva encontra a linha tracejada do mínimo.",
              leitura: function (t) { return "ano " + t + " → fator de segurança " + w.Bancada.num(margem(t), 2); },
              desenhar: function (t) {
                return w.Bancada.grafico({ x: [0, 40], y: [1, 2], mx: [0, 10, 20, 30, 40], my: [1, 1.25, 1.5, 1.75, 2], cy: 2,
                  ex: "anos de serviço", ey: "fator de segurança", f: margem, v: t, linhas: [{ y: 1.5, t: "mínimo 1,5" }],
                  alt: "Fator de segurança caindo com o tempo a partir de 2,0", leitura: this.leitura(t) });
              },
              retorno: function (t) { return t < 21 ? "Ainda há folga: o fator está acima de 1,5. Avance." : "Já estava abaixo do mínimo antes disso. Volte."; },
              certo: function (t, r) { return "São cerca de 21 anos; com a perda em dobro, cerca de 14, quase um terço a menos. A demanda continua subindo no mesmo ritmo."; } }
          ],
          registro: function (r) { return "Previ que o prazo " + ["cairia pela metade", "cairia um terço", "quase não mudaria"][r[0].previu] + "; a conta dá de 21 para 14 anos. E o ensaio só mede parte do aço."; }
        },
        falas: [{ q: "elisa", t: "Desde 2015 a gente faz reflectometria nas cordoalhas. As perdas médias dão de 10% a 20%. É alto, mas não é alarmante." },
                { q: "elisa", t: "Onde eu meço? Nos trechos em que o sinal atravessa. A zona de ancoragem, embutida no bloco, fica fora do alcance." },
                { q: "elisa", t: "Eu escrevi isso no relatório. A frase virou 'perdas de 10% a 20%' no resumo executivo e a ressalva sumiu." }],
        prof: "Monitoramento vale pelo que COBRE, não pelo que instala. E repare no caminho da informação: a ressalva morreu no resumo executivo, que é onde quem decide lê. Lembre a regra da Aula 01: sem evidência de dano ativo, interditar é o último degrau; com ela, é o primeiro. Perda medida no aço que sustenta o vão é dano ativo."
      },
      gino: {
        ev: "redundancia",
        falas: [{ q: "gino", t: "Eu subo lá toda semana. Cada vão pendura em pouca coisa, e não tem outro caminho para a carga se um deles não aguentar." },
                { q: "gino", t: "Numa obra normal, se um elemento fica ruim a gente escora e resolve. Aqui não tem onde escorar." }],
        prof: "Estrutura sem redundância exige margem MAIOR e vigilância MAIOR, não iguais. Este é um erro de plano que aparece em ponte, em vaso e em duto: tratar item sem alternativa como se fosse item comum."
      },
      lucia: {
        falas: [{ q: "lucia", t: "Interditar o vão significa desviar todo o tráfego de carga do norte da Itália por dentro da cidade. Você tem noção do que é isso?" },
                { q: "lucia", t: "E vai chover. Se eu jogar caminhão na via urbana com esse tempo, o problema muda de lugar, não some." }]
      },
      chuva: {
        ev: "chuva",
        falas: ["O boletim preso no painel prevê temporal com rajadas fortes para a manhã seguinte.",
                "O mesmo painel mostra a curva de tráfego: o pico de caminhões é exatamente naquela faixa de horário."],
        prof: "Demanda máxima chegando quando a capacidade está no ponto mais baixo da história do ativo. Você já viu isso no tanque de melaço e vai ver de novo. Não é azar: é a forma como os acidentes escolhem o dia."
      }
    },

    decisor: { npc: "bruni", elenco: "bruni", cargo: "direção de operações da concessão" },
    gate: {
      incompleto: "Você quer que eu pare a principal rota de carga do norte do país com {n} de {total} observações? Volte com o caso inteiro.",
      pedeLaudo: "Antes do pedido eu quero a espinha: o que ameaça a estrutura, o que revelaria isso a tempo, e o que se faz com a informação. Se não fechar, a conversa acaba aqui.",
      posLaudo: "Corrosão de cordoalha dentro do concreto, cobertura insuficiente do ensaio, e interditar antes de reforçar. Continue. E cada frase sua custa milhões."
    },
    laudo: {
      dano: ["Fadiga do concreto do tabuleiro pelo tráfego pesado",
             "Corrosão das cordoalhas de aço protendido dentro da casca de concreto do estai",
             "Recalque das fundações do pilone por saturação do solo"],
      deteccao: ["Inspeção visual periódica da superfície de concreto, que já é feita",
                 "Ensaio que alcance a cordoalha na zona de ancoragem, com cobertura declarada e verificada",
                 "Monitoramento de vibração do tabuleiro sob tráfego"],
      decisao: ["Manter o tráfego e acelerar o processo de licitação do reforço",
                "Restringir a circulação de caminhões nas faixas centrais",
                "Interditar o vão do pilone 9 e antecipar o reforço com cabos externos, como já foi feito no pilone vizinho"],
      corretas: { dano: 1, deteccao: 1, decisao: 2 }
    },

    objecoes: [
      { texto: "A ponte é inspecionada regularmente e todos os laudos estão em ordem. Você está dizendo que meus engenheiros são incompetentes?",
        errado: "Não é sobre competência: é sobre o que o método alcança. Que evidências mostram que a inspeção olha para o lugar errado?",
        respostas: [
          { ev: "projeto", ganho: 25, reacao: "O concreto esconde o aço... então a inspeção visual está aprovando a casca, não o que sustenta. Eu nunca tinha formulado assim." },
          { ev: "cobertura", ganho: 25, reacao: "E a reflectometria só mede onde alcança. A ancoragem fica fora. Continue." }
        ] },
      { texto: "As perdas medidas são de 10% a 20%. Isso é degradação normal de uma estrutura de 56 anos, não emergência.",
        errado: "Ele está tratando uma média parcial como se fosse o pior caso. Que evidências mostram que o número não representa a zona crítica?",
        respostas: [
          { ev: "cobertura", ganho: 20, reacao: "É a média DO QUE DEU PARA MEDIR. Não é a média da estrutura. Isso é diferente e eu tratei como igual." },
          { ev: "redundancia", ganho: 20, reacao: "E não há caminho alternativo para a carga. Numa estrutura assim, 20% na média não é conforto nenhum." }
        ] },
      { texto: "Interditar significa parar a rota de carga do norte da Itália. Preciso de mais do que suspeita para isso.",
        errado: "A pergunta certa é o que já se sabe há décadas e o que está previsto para amanhã. Que evidências fecham a urgência?",
        respostas: [
          { ev: "alerta", ganho: 20, reacao: "1979. O próprio projetista. Trinta e nove anos de aviso arquivado. Isso não é suspeita, é histórico." },
          { ev: "reforco", ganho: 20, reacao: "E o reforço já existe no pilone ao lado, orçado para o 9. Eu tenho a solução parada numa planilha." },
          { ev: "chuva", ganho: 15, reacao: "Temporal na hora do pico de caminhões. Está bem. Eu assino a interdição." }
        ] }
    ],

    vitoria: {
      alternativa: "Bruni assina a interdição do vão do pilone 9 naquela tarde. O tráfego de carga é desviado com escolta, a obra de reforço com cabos externos entra em regime de emergência e, quando os estais são abertos, aparece o que o ensaio não alcançava: cordoalhas com perda de seção entre 50% e 100% em trechos inteiros. A ponte volta reforçada, e ninguém precisa aprender o que havia dentro do concreto pelo pior caminho.",
      real: "Em 14 de agosto de 2018, por volta das 11h30, sob chuva forte, um trecho do viaduto do Polcevera desabou em Gênova. Quarenta e três pessoas morreram. Nas perícias posteriores, o tirante sul do pilone 9 mostrou cerca de 68% das cordoalhas do grupo interno e 85% do grupo externo com perda de seção entre 50% e 100%: em trechos, o aço simplesmente não existia mais. Os ensaios de reflectometria feitos desde 2015 estimavam perdas médias de 10% a 20%, e apenas nos trechos que o método alcançava. O alerta do próprio projetista sobre a degradação dos estais é de 1979, e o reforço do pilone 9 estava em projeto. A resposta italiana transformou a gestão de pontes em classificação obrigatória de risco e monitoramento das estruturas críticas.",
      refs: ["Perícias e relatórios oficiais sobre o colapso do viaduto do Polcevera (2018)",
             "MORANDI, R. (1979), alerta sobre a degradação dos estais",
             "Referências da Aula 01 do pack"]
    },
    derrota: {
      real: "Bruni agradece, manda estudar e o tráfego segue. Em 14 de agosto de 2018, sob chuva forte, o vão do pilone 9 desaba: quarenta e três mortos. As perícias encontram cordoalhas com perda de seção entre 50% e 100%, contra os 10% a 20% que o ensaio estimava nos trechos que alcançava. O alerta era de 1979 e o reforço estava orçado. A evidência estava toda na mesa; faltou entrar na ordem certa.",
      refs: ["Perícias sobre o colapso do viaduto do Polcevera (2018)", "Referências da Aula 01 do pack"],
      dica: "Contra a defesa dos laudos em ordem, mostre o projeto que esconde o aço e a cobertura do ensaio. Contra os 10% a 20%, mostre que é a média do que deu para medir. Contra o custo da interdição, mostre o alerta de 1979, o reforço já feito ao lado e a previsão do tempo."
    }
  });
})(window);
