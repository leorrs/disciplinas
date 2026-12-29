/* ============================================================
   Chrono Prognóstico — conteudo_cap10.js
   Capítulo 10 (Aula 10): refinaria na Califórnia, agosto de 2012, na
   véspera da ruptura de uma linha da unidade de destilação. Missão:
   convencer a refinaria a inspecionar 100% dos componentes do
   circuito suscetível, como o relatório interno já recomendava.
   NPCs fictícios; refs Aula 10.
   ============================================================ */
(function (w) {
  "use strict";

  var VANCE = { sprite: "fig_vance", corpo: "A", pele: 0, cabelo: { estilo: 5, cor: 4 }, mobilidade: "pe", roupa: "terno" };
  var RITA = { sprite: "fig_dora", corpo: "B", pele: 2, cabelo: { estilo: 6, cor: 1 }, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var MOZ = { sprite: "fig_moz", corpo: "A", pele: 4, cabelo: { estilo: 1, cor: 0 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var JUNE = { sprite: "fig_lucia", corpo: "B", pele: 3, cabelo: { estilo: 2, cor: 0 }, mobilidade: "pe", roupa: "uniforme" };

  /* PoF em 10⁻³ por ano, Aula 10: 3 × 10⁻⁵ × (200 × 0,45 + fator do mecanismo esquecido) */
  function pof(x) { return 0.03 * (90 + x); }

  w.Capitulo.montar({
    id: "cap10", aula: 10,
    titulo: "Capítulo 10: o componente que não era ponto de medição",
    epoca: "Refinaria · Califórnia · agosto de 2012",
    conceitoChave: "inspeção baseada em risco: o ponto cego da amostragem",
    viagem: { ano: 2012, lugar: "REFINARIA NA CALIFÓRNIA", detalhe: "agosto · unidade de destilação em operação, vazamento sob observação" },
    kit: "Matriz de risco 5 × 5",
    cartao: {
      titulo: "SALA DE INSPEÇÃO DA REFINARIA",
      sub: "agosto de 2012 · unidade de destilação, linha de 8 polegadas instalada em 1976",
      texto: "A unidade de destilação opera normalmente. Uma linha de 8 polegadas de aço-carbono, " +
             "instalada em 1976, aparece em faixa de risco confortável na análise, com pontos de " +
             "medição de espessura definidos e histórico estável. Existe um relatório interno da " +
             "própria empresa recomendando algo que nunca foi implementado nesta refinaria. " +
             "Você tem hoje.",
      botao: "Entrar em 2012 ▶"
    },
    elenco: {
      vance: { nome: "Vance", tag: "gerência de confiabilidade da refinaria", av: VANCE },
      rita: { nome: "Rita", tag: "engenharia de materiais e corrosão", av: RITA },
      moz: { nome: "Moz", tag: "inspetor de campo", av: MOZ },
      june: { nome: "June", tag: "operação da unidade", av: JUNE }
    },
    chegada: [
      "Sala de inspeção organizada, matriz de risco na parede, histórico de espessuras em planilha, tudo em ordem. Este é o capítulo em que o número está certo e a conclusão está errada.",
      "Seis evidências. A sua tese é sobre uma hipótese silenciosa: a de que os componentes de um circuito corroem parecido."
    ],

    ev: {
      circuito: { nome: "O circuito e os pontos de medição", conceito: "Amostragem por circuito",
        texto: "A linha é tratada como um circuito de corrosão: mesmo material, mesmo fluido, mesma temperatura, e por isso um conjunto de pontos de medição representa o conjunto. A planilha mostra espessuras estáveis nos pontos, com taxa baixa e vida remanescente longa. Tudo verdadeiro para os pontos medidos." },
      silicio: { nome: "A taxa depende do teor de silício do aço", conceito: "Propriedade que varia entre componentes",
        texto: "A velocidade da sulfetação em aço-carbono depende fortemente do teor de silício do próprio material, e esse teor varia dentro da mesma especificação. Componentes vizinhos, com o mesmo fluido e a mesma temperatura, podem corroer a taxas radicalmente diferentes. A hipótese de circuito homogêneo deixa de valer. Pela conta da Aula 10, na matriz 5 × 5: no vaso do exemplo da aula, com frequência genérica de 3 × 10⁻⁵, fator de dano 200 e inspeção de efetividade média, a probabilidade é de 2,7 × 10⁻³ por ano. Um mecanismo fora da lista, com fator de dano 400 e nenhuma inspeção eficaz contra ele, leva a 1,5 × 10⁻² por ano: 5,4 vezes mais, e o ponto sobe de faixa na matriz sem que nada no resultado avise. Aqui, o mecanismo esquecido é a sulfetação dos componentes com pouco silício." },
      relatorio: { nome: "O relatório interno que recomendava 100%", conceito: "Recomendação sem prazo nem dono",
        texto: "No arquivo há um relatório interno da própria empresa recomendando inspeção de 100% dos componentes em tubulação de aço-carbono de alta temperatura suscetível a esse mecanismo. A recomendação não virou programa nesta refinaria: não tem prazo, não tem responsável e não tem verificação." },
      norma: { nome: "A prática recomendada não exige", conceito: "O piso normativo não é o teto técnico",
        texto: "A prática recomendada da indústria para esse mecanismo, na versão vigente, não exige inspeção de 100% dos componentes nem recomenda substituir circuitos de alto risco por ligas mais resistentes. Cumprir a prática recomendada é, portanto, perfeitamente compatível com não fazer nada do que o caso exige." },
      vazamento: { nome: "O vazamento que está sendo observado", conceito: "O sinal chegou",
        texto: "Um vazamento apareceu num componente da linha e está sob observação, com a unidade operando. Vapor de hidrocarboneto quente saindo de uma parede de aço-carbono em serviço de alta temperatura é o sinal mais direto que esse mecanismo consegue dar." },
      gente: { nome: "Quem vai até lá olhar", conceito: "Consequência e ocupação",
        texto: "Quando um vazamento aparece, uma equipe vai até o ponto avaliar, isolar e decidir. Isso significa colocar pessoas ao lado de uma linha de processo quente e sob pressão, com um vazamento ativo, exatamente no momento de maior incerteza sobre a parede." }
    },

    mapaA: {
      sala: "cap10_a",
      linhas: [
        "eeeeeeeeeeeeeeeeeeeeeeee",
        "e..qq......TT......cc..e",
        "e......................e",
        "e..PPPPPPPPPPPPPPPP....e",
        "e..PPPPPPPPPPPPPPPP....e",
        "e......................e",
        "e..mm....mm....mm..gg..e",
        "e......................e",
        "e....................p.e",
        "eeeeeeeeeeeeeeeeeeeeeeee"
      ],
      legenda: {
        ".": { tile: "aco_chapa" }, e: { tile: "parede", solido: true },
        P: { tile: "maquina", solido: true }, T: { tile: "torre", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        c: { tile: "console", solido: true }, g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "🛢️ Unidade de destilação · Califórnia · ago/2012",
      luz: { cor: "#f0dfc0", alpha: 0.13 },
      pontos: [
        { x: 8, y: 3, id: "circuito", rotulo: "Linha de 8 polegadas" },
        { x: 16, y: 4, id: "vazamento", rotulo: "Ponto de vazamento" },
        { x: 3, y: 1, id: "relatorio", rotulo: "Arquivo técnico" },
        { x: 19, y: 1, id: "norma", rotulo: "Prática recomendada na estante" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Sala da gerência" }
      ],
      npcs: [
        { x: 4, y: 5, id: "rita", nome: "Rita", avatar: RITA, dir: 0 },
        { x: 10, y: 5, id: "moz", nome: "Moz", avatar: MOZ, dir: 0 },
        { x: 15, y: 5, id: "june", nome: "June", avatar: JUNE, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap10_b",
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
      local: "🏛️ Sala da gerência de confiabilidade",
      luz: { cor: "#ffe4bd", alpha: 0.09 },
      pontos: [{ x: 6, y: 5, id: "porta_unidade", rotulo: "Voltar à unidade" }],
      npcs: [{ x: 4, y: 2, id: "vance", nome: "Vance", avatar: VANCE, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_unidade: "A" },

    achados: {
      circuito: {
        ev: "circuito",
        bancada: {
          titulo: "O que três pontos dizem", conceito: "O que os pontos medidos representam",
          aviso: "Imagem ilustrativa gerada para o curso; os círculos são pontos de medição fictícios.",
          refs: ["Aula 10"],
          etapas: [
            { tipo: "marcar", img: "cap10_circuito.webp", larg: [1200, 525], alt: "Linha de aço com solda entre os componentes e três pontos de medição marcados",
              descr: "Tubulação escura formada por vários componentes soldados. Três deles têm um círculo claro: são os pontos medidos.",
              instrucao: "Os círculos são os pontos medidos. Marque um componente de que a planilha não fala.",
              pista: "as soldas separam um componente do outro. Procure um trecho entre soldas sem círculo.",
              fora: "Fora da linha. Marque sobre um dos componentes.",
              regioes: [
                { id: "reto", x: 520, y: 445, l: 320, a: 110, nome: "trecho reto sem medição", certo: true, retorno: "Isso: entre as duas soldas não há nenhum ponto. Este trecho pode ter vindo de outro lote de aço." },
                { id: "curva_i", x: 285, y: 430, l: 135, a: 140, nome: "curva de baixo, sem medição", certo: true, retorno: "Isso: é outro componente, e não tem ponto de medição." },
                { id: "curva_s", x: 268, y: 105, l: 170, a: 145, nome: "curva de cima, sem medição", certo: true, retorno: "Isso: é outro componente, e não tem ponto de medição." },
                { id: "ponta", x: 1060, y: 445, l: 280, a: 110, nome: "trecho final sem medição", certo: true, retorno: "Isso: depois da última solda não há nenhum ponto." },
                { id: "vert", x: 265, y: 225, l: 110, a: 82, nome: "trecho vertical curto, sem medição", certo: true, retorno: "Isso: entre as duas soldas não há nenhum ponto." },
                { id: "p1", x: 90, y: 93, l: 180, a: 110, nome: "trecho com ponto medido", retorno: "Este tem medição. Procure um componente sem círculo." },
                { id: "p2", x: 265, y: 313, l: 110, a: 90, nome: "trecho vertical com ponto medido", retorno: "Este tem medição. Procure um componente sem círculo." },
                { id: "p3", x: 798, y: 420, l: 220, a: 200, nome: "conexão com ponto medido", retorno: "Este tem medição. Procure um componente sem círculo." }
              ] },
            { tipo: "escolher", instrucao: "Os três pontos estão estáveis há anos. O que isso permite escrever sobre os outros componentes?",
              pista: "o que precisa ser verdade para um ponto representar o vizinho?",
              opcoes: [
                { t: "Que também estão estáveis: mesmo fluido, mesma temperatura", retorno: "Fluido e temperatura são dois dos fatores. O próprio aço é o terceiro, e ninguém conferiu se ele é igual." },
                { t: "Que estão piores que os medidos", retorno: "Também não dá para afirmar. Falta saber se a taxa muda de um componente para outro." },
                { t: "Nada, até saber se estes pontos representam os outros", certo: true, retorno: "Isso. A amostragem se apoia numa hipótese de homogeneidade. Encontre quem saiba se ela vale aqui." }
              ] }
          ],
          registro: function () { return "Há componentes sem nenhum ponto de medição. Os três pontos só falam pelos vizinhos se a taxa for a mesma em todos."; }
        },
        falas: ["A linha corre acima da cabeça, isolada, com etiquetas de ponto de medição em alguns componentes.",
                "Na planilha, as espessuras dos pontos etiquetados estão estáveis, com taxa baixa e vida remanescente longa. Tudo isso é verdade para os pontos etiquetados."],
        prof: "Amostragem por circuito supõe que os componentes se comportem de forma parecida. Guarde essa hipótese: ela nunca está escrita em lugar nenhum e sustenta o programa inteiro."
      },
      relatorio: {
        ev: "relatorio",
        falas: ["No arquivo técnico, um relatório interno da própria empresa recomenda inspeção de 100% dos componentes em tubulação de aço-carbono de alta temperatura suscetível ao mecanismo.",
                "Não há prazo, não há responsável nomeado, não há registro de implementação nesta refinaria. O documento está arquivado e citado."],
        prof: "Recomendação sem prazo, dono e verificação é documento, e não barreira. E repare que a empresa já sabia: o conhecimento estava dentro de casa e não virou programa aqui."
      },
      norma: {
        ev: "norma",
        falas: ["Na estante, a prática recomendada da indústria para o mecanismo. Lendo o escopo com atenção, ela não exige inspeção de 100% dos componentes.",
                "Também não recomenda substituir circuitos de alto risco por ligas mais resistentes. Cumpri-la à risca é compatível com não fazer nada disso."],
        prof: "O piso normativo não é o teto técnico. Toda vez que alguém disser que está em conformidade, pergunte o que a norma NÃO exige, porque é ali que mora o que você precisa decidir por conta própria."
      },
      rita: {
        ev: "silicio",
        bancada: {
          titulo: "O mecanismo fora da lista", conceito: "Mecanismo de dano e faixa de risco",
          aviso: "Vaso do exemplo da Aula 10, não a linha desta refinaria.",
          refs: ["Aula 10"],
          etapas: [
            { tipo: "prever", instrucao: "O fator de dano é 200 e a inspeção média o reduz a 90. Aparece um mecanismo esquecido, de fator 400, sem inspeção eficaz. A probabilidade de falha:",
              depois: "Previsão guardada. Veja na régua o peso do que ficou fora.",
              opcoes: [{ t: "Quase não muda", volta: "O mecanismo esquecido pesa mais que tudo o que estava na conta." }, { t: "Mais ou menos dobra", volta: "O fator vai de 90 para 490." }, { t: "Fica mais de cinco vezes maior", certo: true }] },
            { tipo: "regua", varia: { instrucao: "Que fator do mecanismo esquecido já dobra a probabilidade, de 2,7 para 5,4?", pista: "a conta tinha 90. Para dobrar, falta quanto?", aceita: [90, 90], alvo: 90, linha: [5.4, "o dobro: 5,4"], antes: "Ainda não dobrou. Aumente.", depois: "Já passou do dobro. Volte.", certo: "90: basta ele igualar tudo o que já estava na conta." }, instrucao: "Qual é o menor fator do mecanismo esquecido, na régua, que põe o vaso na faixa mais alta, acima de 10 × 10⁻³ por ano?",
              rotulo: "Fator de dano do mecanismo esquecido", un: "", min: 0, max: 400, passo: 10, inicio: 0, casas: 0, aceita: [250, 250], alvo: 250,
              pista: "procure onde a reta encontra a linha da faixa mais alta.",
              leitura: function (x) { return "fator " + x + " → " + w.Bancada.num(pof(x), 1) + " × 10⁻³ por ano"; },
              desenhar: function (x) {
                return w.Bancada.grafico({ x: [0, 400], y: [0, 16], mx: [0, 100, 200, 300, 400], my: [0, 4, 8, 12, 16], ex: "fator do mecanismo esquecido", ey: "falha (10⁻³ por ano)",
                  f: pof, v: x, linhas: [{ y: 10, t: "faixa mais alta" }], alt: "Probabilidade de falha crescendo com o fator do mecanismo esquecido", leitura: this.leitura(x) });
              },
              retorno: function (x) { return x < 250 ? "Ainda está na faixa de baixo. Aumente." : "Já entrou na faixa antes disso. Volte."; },
              certo: function (x, r) { return "Perto de 250. Com 400 são 14,7 × 10⁻³, contra 2,7 × 10⁻³: 5,4 vezes mais" + ". Enquanto ele ficar fora da conta, a matriz não mostra isso."; } }
          ],
          registro: function (r) { return "Previ que a probabilidade " + ["quase não mudaria", "dobraria", "passaria de cinco vezes"][r[0].previu] + "; no exemplo da aula, ela sobe 5,4 vezes. Mecanismo fora da lista não aparece na matriz."; }
        },
        falas: [{ q: "rita", t: "A velocidade desse mecanismo em aço-carbono depende fortemente do teor de silício do próprio material." },
                { q: "rita", t: "E o teor varia dentro da mesma especificação. Dois componentes vizinhos, mesmo fluido, mesma temperatura, podem corroer a taxas radicalmente diferentes." },
                { q: "rita", t: "Ou seja: a hipótese de circuito homogêneo, que sustenta a nossa amostragem, não vale aqui. Eu escrevi isso e a resposta foi que a prática recomendada não exige mais." }],
        prof: "Ela derrubou a hipótese central do programa numa frase. Quando a taxa depende de uma propriedade que varia entre componentes, medir um ponto não diz nada sobre o vizinho."
      },
      moz: {
        falas: [{ q: "moz", t: "Eu meço os pontos etiquetados, do jeito que está no procedimento, e anoto na planilha." },
                { q: "moz", t: "O componente que está vazando não é ponto de medição. Nunca foi. Ninguém nunca me pediu para medir ali." }]
      },
      vazamento: {
        ev: "vazamento",
        falas: ["No ponto de vazamento, vapor sai de forma contínua de uma região da parede, com a linha em operação.",
                "O componente é da mesma linha, do mesmo material, com o mesmo fluido e a mesma temperatura dos que estão sendo medidos há anos. E não é ponto de medição."],
        prof: "O sinal chegou. E a pergunta que decide o dia é: se este componente furou e os vizinhos medidos estão bem, o que isso diz sobre a hipótese de homogeneidade?"
      },
      june: {
        ev: "gente",
        falas: [{ q: "june", t: "Quando aparece vazamento, a gente monta equipe e vai até lá avaliar, isolar e decidir. É o procedimento." },
                { q: "june", t: "Sim, com a unidade operando. É assim que sempre foi feito, e é assim que a gente descobre a extensão." }],
        prof: "Consequência. A decisão de mandar gente até o ponto de vazamento, com a unidade operando, coloca pessoas ao lado da parede exatamente no momento de maior incerteza sobre ela."
      }
    },

    decisor: { npc: "vance", elenco: "vance", cargo: "gerência de confiabilidade da refinaria" },
    gate: {
      incompleto: "Você quer parar uma unidade inteira com {n} de {total} observações? Volte com o caso fechado.",
      pedeLaudo: "Antes do pedido, a espinha: o que ameaça a linha, o que revelaria isso a tempo, e o que se faz com a informação. Depois falamos de produção.",
      posLaudo: "Sulfetação acelerada pelo material do componente, inspeção de 100%, e não mandar ninguém até lá com a unidade operando. Continue."
    },
    laudo: {
      dano: ["Corrosão sob isolamento por infiltração de água, atacando a parede externa",
             "Corrosão por sulfetação em alta temperatura, acelerada pelo baixo teor de silício de componentes específicos do circuito",
             "Fadiga térmica das soldas pelos ciclos de campanha da unidade"],
      deteccao: ["Manter a medição de espessura nos pontos etiquetados, com o intervalo atual",
                 "Inspecionar 100% dos componentes do circuito, e não uma amostra, porque a taxa varia de componente para componente",
                 "Termografia externa da linha isolada"],
      decisao: ["Isolar o vazamento com a unidade operando e seguir a campanha",
                "Reduzir a temperatura de operação da unidade e reavaliar na próxima parada",
                "Despressurizar o circuito antes de qualquer aproximação, inspecionar todos os componentes e programar a substituição por liga resistente"],
      corretas: { dano: 1, deteccao: 1, decisao: 2 }
    },

    objecoes: [
      { texto: "Nossa análise de risco põe essa linha em faixa confortável, com histórico estável de espessura. Você está dizendo que a análise está errada?",
        errado: "A conta está certa para os dados que entraram. Que evidências mostram qual hipótese está errada?",
        respostas: [
          { ev: "circuito", ganho: 25, reacao: "A amostragem supõe que os componentes se comportam parecido. Eu nunca vi essa hipótese escrita em lugar nenhum." },
          { ev: "silicio", ganho: 30, reacao: "E a taxa depende do silício de cada componente, que varia dentro da mesma especificação. Então a hipótese é falsa aqui. Continue." }
        ] },
      { texto: "Nós cumprimos integralmente a prática recomendada da indústria para esse mecanismo. Estamos em conformidade.",
        errado: "Conformidade descreve o piso. Que evidências mostram o que a norma não exige e a empresa já sabia?",
        respostas: [
          { ev: "norma", ganho: 25, reacao: "A prática não exige inspeção de 100% nem recomenda trocar material. Cumprir tudo e não fazer nada disso são compatíveis. Isso é desconfortável." },
          { ev: "relatorio", ganho: 30, reacao: "E existe um relatório NOSSO recomendando exatamente os 100%, sem prazo e sem dono. Nós já sabíamos e não implementamos. Prossiga." }
        ] },
      { texto: "É um vazamento pequeno. A equipe vai até lá, isola e a gente segue a campanha. Fazemos isso o tempo todo.",
        errado: "A rotina supõe que se sabe o estado da parede. Que evidências mostram que não se sabe?",
        respostas: [
          { ev: "vazamento", ganho: 25, reacao: "O componente que furou não é ponto de medição, e os vizinhos medidos estão bem. Isso é a hipótese caindo na minha frente." },
          { ev: "gente", ganho: 25, reacao: "E o procedimento manda gente até o ponto com a unidade operando. Está bem. Despressuriza antes de qualquer aproximação." }
        ] }
    ],

    vitoria: {
      alternativa: "Vance manda despressurizar o circuito antes de qualquer aproximação e suspende a campanha. Com a linha fria, todos os componentes são medidos, e não apenas os pontos etiquetados: um deles está com fração da parede original, e outros dois aparecem bem abaixo do esperado. O circuito é substituído por liga resistente ao mecanismo, o relatório interno vira programa com prazo e dono, e a hipótese de homogeneidade passa a ser verificada, e não assumida, em todos os circuitos da refinaria.",
      real: "Em 6 de agosto de 2012, uma tubulação de 8 polegadas rompeu na unidade de destilação de uma refinaria na Califórnia. O gasóleo quente liberado formou uma nuvem que se incendiou: dezenove trabalhadores escaparam por pouco e cerca de quinze mil pessoas da região procuraram atendimento médico. O trecho, instalado em 1976, afinou por corrosão por sulfetação acelerada pelo baixo teor de silício daquele componente específico. A investigação registrou que a prática recomendada da indústria, na época, não exigia inspeção de 100% dos componentes nem recomendava substituir circuitos de alto risco por ligas mais resistentes, e que um relatório interno da própria empresa havia recomendado essa inspeção de 100% em tubulação de aço-carbono de alta temperatura suscetível ao mecanismo, sem que o programa fosse implementado naquela refinaria.",
      refs: ["U.S. Chemical Safety and Hazard Investigation Board, relatório final da ruptura e incêndio na refinaria de Richmond (2015)",
             "Referências da Aula 10 do pack"]
    },
    derrota: {
      real: "Vance agradece, aprova o isolamento do vazamento com a unidade operando e a campanha segue. Em 6 de agosto de 2012 a linha rompe: o gasóleo quente forma uma nuvem que se incendeia, dezenove trabalhadores escapam por pouco e cerca de quinze mil pessoas procuram atendimento médico. O componente que rompeu, instalado em 1976, tinha teor de silício muito baixo e não era ponto de medição. O relatório interno recomendando inspeção de 100% estava no arquivo. A evidência estava toda na unidade; faltou entrar na ordem certa.",
      refs: ["CSB, relatório final da refinaria de Richmond (2015)", "Referências da Aula 10 do pack"],
      dica: "Contra a faixa de risco confortável, derrube a hipótese de circuito homogêneo com o silício. Contra a conformidade, mostre o que a prática não exige e o relatório interno. Contra a rotina do vazamento, mostre que o componente que furou não era ponto de medição."
    }
  });
})(window);
