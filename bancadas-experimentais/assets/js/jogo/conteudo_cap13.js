/* ============================================================
   Chrono Bancada, conteudo_cap13.js
   Capítulo 13 (Aula 13): LabBancadas, LEAP, hoje. SEM VIAGEM.
   Final da temporada: a banca de comissionamento da bancada do
   próprio aluno. Missão: conseguir a aprovação do comissionamento
   com orçamento de incerteza e apreciação de risco.

   O arco fecha no prólogo: quem começou realinhando uma célula de
   carga fora do eixo de medição termina defendendo o
   comissionamento da própria bancada. Não há história alheia para
   contrastar aqui, e é de propósito: o epílogo é o relatório da
   missão, e a única fonte citada é a bancada de referência da
   Aula 13, um tribômetro de código aberto publicado com
   plataforma mecânica, circuito, aquisição, software e calibração
   da célula de força descritos, e a repetibilidade avaliada.
   Nenhum número é atribuído a essa fonte neste capítulo: ela
   aparece como MODELO de publicação de bancada, que é o que a
   lista conferida de artigos do pack sustenta.
   ============================================================ */
(function (w) {
  "use strict";

  var SAMPAIO = { sprite: "pb_sampaio", corpo: "B", pele: 3, cabelo: { estilo: 4, cor: 6 }, mobilidade: "pe", roupa: "professora", oculos: true };
  var BHERING = { sprite: "pb_bhering", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 7 }, mobilidade: "pe", roupa: "jaleco" };
  var RAFA = { sprite: "pb_rafa_bittencourt", corpo: "A", pele: 4, cabelo: { estilo: 3, cor: 1 }, mobilidade: "pe", roupa: "jaleco" };
  var UCHOA = { sprite: "pb_uchoa", corpo: "A", pele: 2, cabelo: { estilo: 0, cor: 0 }, mobilidade: "pe", roupa: "macacao", barba: true };

  w.Capitulo.montar({
    id: "cap13", aula: 13,
    titulo: "Capítulo 13: a bancada é sua",
    epoca: "LabBancadas · LEAP · hoje",
    conceitoChave: "comissionamento, orçamento de incerteza e ensaio de aceitação",
    viagem: null,
    kit: "Checklist de comissionamento",
    cartao: {
      titulo: "LABBANCADAS",
      sub: "hoje · manhã da banca de comissionamento",
      texto: "A bancada está montada e roda. A banca chega em uma hora para decidir se ela " +
             "entra em serviço, e a pergunta não é se o número aparece na tela: é se alguém " +
             "de fora pode confiar nele. Doze épocas atrás você realinhou a célula de carga " +
             "de outra pessoa. Esta aqui é a sua.",
      botao: "Entrar no laboratório ▶"
    },
    elenco: {
      sampaio: { nome: "Profa. Iara Sampaio", tag: "presidente da banca de comissionamento", av: SAMPAIO },
      bhering: { nome: "Dra. Célia Bhering", tag: "banca, metrologia", av: BHERING },
      rafa: { nome: "Rafa Bittencourt", tag: "colega de laboratório", av: RAFA },
      uchoa: { nome: "Sr. Tomás Uchoa", tag: "técnico do LabBancadas", av: UCHOA }
    },
    chegada: [
      "Sem Portão do Tempo desta vez. O laboratório é o de sempre, a bancada no meio da sala é a sua, e o cronômetro da banca já está correndo.",
      "Seis evidências aqui. Duas estão com quem trabalha ao seu lado, e uma fica na sala da banca, do outro lado do corredor."
    ],

    ev: {
      requisitos: { nome: "A lista de requisitos com critério de aceitação", conceito: "Critério escrito antes do ensaio",
        texto: "No quadro, a lista de requisitos da bancada, e ao lado de cada linha duas colunas que quase nenhum projeto de estudante tem: o ensaio que decide aquele requisito e o critério numérico de aprovação, escrito ANTES de o ensaio rodar. Faixa de carga, resolução, repetibilidade, tempo de estabilização, temperatura de operação. Requisito sem ensaio é desejo; ensaio sem critério escrito antes é opinião com aparelho, porque o resultado sempre acha um jeito de parecer aceitável depois que já saiu." },
      eixo: { nome: "O eixo de medição e a célula", conceito: "O que a bancada não distingue",
        texto: "Na bancada, a célula de carga montada no eixo de medição, com o registro da conferência de alinhamento presa ao lado. O registro mostra que na primeira montagem ela estava fora do eixo, que o desvio foi medido e corrigido, e que a conferência entrou no checklist como item permanente. É o mesmo defeito do primeiro dia da sua formação: uma parcela de força fora do eixo entra no resultado como atrito, e nada dentro do número distingue as duas coisas. A diferença é que agora existe um item de checklist entre ele e o relatório." },
      incerteza: { nome: "O orçamento de incerteza", conceito: "O número anda com a incerteza dele",
        texto: "No console, a planilha do orçamento de incerteza da bancada, contribuição por contribuição: calibração da célula com massa-padrão rastreável, alinhamento residual, resolução da aquisição, deriva térmica ao longo da corrida e repetibilidade entre corridas. Cada uma com sua distribuição, todas combinadas, e a incerteza expandida no fim. É esse par, valor e incerteza, que sai da bancada. Valor sozinho não é resultado de medição: é leitura de instrumento." },
      repetibilidade: { nome: "A repetibilidade e o ensaio de aceitação", conceito: "Repetir bem não é acertar",
        texto: "O caderno traz dez corridas com o mesmo par de materiais, o desvio-padrão entre elas e a dispersão dentro de cada corrida. A repetibilidade está boa. E traz também o ensaio de aceitação com um par de referência, cujo comportamento é conhecido e documentado, que é a única parte capaz de dizer se a bancada acerta. Repetibilidade responde se ela é estável; comparação com referência rastreável responde se ela é verdadeira, e uma bancada pode ter a primeira sem ter a segunda." },
      risco: { nome: "A apreciação de risco da bancada", conceito: "Segurança é requisito de projeto",
        texto: "Presa ao quadro da bancada, a apreciação de risco: cada perigo com gravidade, exposição e possibilidade de evitar, e a medida escolhida na ordem certa. O acoplamento do motor ficou dentro de uma proteção intertravada, que corta o acionamento quando abre; o quadro elétrico ganhou ponto de bloqueio com cadeado individual para a troca de amostra; a parada de emergência ficou ao alcance de quem opera. E há uma regra escrita de que ninguém roda a bancada sozinho fora do horário do laboratório." },
      caderno: { nome: "O caderno, a lista de componentes e o procedimento", conceito: "Reproduzível por outro laboratório",
        texto: "Sobre a mesa da banca, a pasta de comissionamento: caderno de bancada com tudo o que deu errado e o que foi feito, lista de componentes com fabricante e modelo, desenhos de montagem, esquema elétrico, código da aquisição e o procedimento de ensaio passo a passo. O teste da pasta é uma pergunta só: outro laboratório consegue construir esta bancada e obter o mesmo resultado sem falar com você? Enquanto a resposta depender de você estar presente, a bancada não está comissionada, está funcionando." }
    },

    mapaA: {
      sala: "cap13_a",
      linhas: [
        "########################",
        "#..Sss..........Sss....#",
        "#......................#",
        "#.Bbb.....Bbb..........#",
        "#......................#",
        "#.....MM......cc.......#",
        "#......................#",
        "#..q...........Bbb.....#",
        "#......................#",
        "#....gg................p",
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
      local: "🔧 LabBancadas · a sua bancada, hoje",
      luz: { cor: "#dfe9f5", alpha: 0.08 },
      pontos: [
        { x: 3, y: 7, id: "requisitos", rotulo: "Quadro de requisitos" },
        { x: 6, y: 5, id: "eixo", rotulo: "A bancada e a célula" },
        { x: 14, y: 5, id: "incerteza", rotulo: "Console da aquisição" },
        { x: 23, y: 9, id: "porta_banca", rotulo: "Sala da banca" }
      ],
      npcs: [
        { x: 10, y: 2, id: "rafa", nome: "Rafa Bittencourt", avatar: RAFA, dir: 0 },
        { x: 18, y: 6, id: "uchoa", nome: "Sr. Tomás Uchoa", avatar: UCHOA, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap13_b",
      linhas: [
        "##################",
        "#....qqq.........#",
        "#................#",
        "#...mmmmmmmm.....#",
        "#...mmmmmmmm.....#",
        "#..............g.#",
        "#................#",
        "#......p.........#",
        "##################"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 8, y: 6 },
      local: "🎓 Sala da banca de comissionamento",
      luz: { cor: "#ffeecf", alpha: 0.09 },
      pontos: [
        { x: 5, y: 3, id: "caderno", rotulo: "Pasta de comissionamento" },
        { x: 7, y: 7, id: "porta_lab", rotulo: "Voltar ao laboratório" }
      ],
      npcs: [
        { x: 13, y: 3, id: "bhering", nome: "Dra. Célia Bhering", avatar: BHERING, dir: 0 },
        { x: 4, y: 6, id: "sampaio", nome: "Profa. Iara Sampaio", avatar: SAMPAIO, dir: 0 }
      ]
    },
    portas: { porta_banca: "B", porta_lab: "A" },

    achados: {
      requisitos: {
        bancada: {
          titulo: "Requisito que se pode reprovar", conceito: "Requisito que se pode reprovar", aviso: "Frases de treino, e não a lista da bancada.", refs: ["Aula 13"],
          etapas: [
            { tipo: "escolher", instrucao: "Qual destas frases permite reprovar a bancada?",
              pista: "procure um número, uma condição e um ensaio.",
              opcoes: [
                { t: "“A bancada deve ter boa repetibilidade.”", retorno: "Boa quanto? Qualquer resultado passa." },
                { t: "“Em dez corridas com o par de referência, o desvio-padrão do coeficiente de atrito fica até 5% da média.”", certo: true, retorno: "Isso. Diz o ensaio, a condição e o número. Dá para reprovar." },
                { t: "“A bancada deve usar célula de carga de alta precisão.”", retorno: "Isso é uma compra, e não um desempenho. Célula ótima mal montada também erra." }
              ] },
            { tipo: "escolher", instrucao: "O desvio deu 6%. Alguém propõe mudar o critério para 7%. O que você responde?",
              pista: "quando o critério foi escrito?",
              opcoes: [
                { t: "Aceita: a diferença é pequena", retorno: "Então qualquer resultado passa, um pouco de cada vez." },
                { t: "Apaga a corrida pior e refaz a conta", retorno: "Sem um motivo escrito antes, isso é escolher o resultado." },
                { t: "Reprova, procura a causa e ensaia de novo", certo: true, retorno: "Isso. O critério veio antes. Se ele estiver errado, muda-se por escrito, com motivo, e só vale para outro ensaio." }
              ] }
          ],
          registro: function () { return "Requisito traz ensaio, condição e número, escritos antes. Reprovou, procura-se a causa: não se muda a régua."; }
        },
        ev: "requisitos",
        falas: ["No quadro, a lista de requisitos da bancada, com duas colunas ao lado de cada linha.",
                "Uma diz qual ensaio decide aquele requisito. A outra traz o critério numérico de aprovação, com a data em que foi escrito, e a data é anterior ao ensaio.",
                "Faixa de carga, resolução, repetibilidade, tempo de estabilização, temperatura de operação. Cinco linhas, cinco ensaios, cinco critérios."],
        prof: "Guarde a ordem, porque ela é o capítulo inteiro em quatro palavras: requisito, ensaio, critério, DATA. Requisito sem ensaio é desejo. Ensaio sem critério escrito antes é opinião com aparelho, porque o resultado sempre acha um jeito de parecer aceitável depois que já saiu."
      },
      eixo: {
        ev: "eixo", requer: "requisitos",
        trava: ["Olhe primeiro o que a bancada prometeu entregar. Comece pelo quadro de requisitos."],
        falas: ["Na bancada, a célula de carga montada no eixo de medição, com o registro da conferência de alinhamento preso ao lado.",
                "O registro é honesto: na primeira montagem ela estava fora do eixo. O desvio foi medido, corrigido, e a conferência virou item permanente do checklist.",
                "É o mesmo defeito do seu primeiro dia. Só que agora existe um item de checklist entre ele e o relatório."],
        prof: "Foi aqui que você começou, com a célula fora do eixo de outra pessoa. A diferença entre aquele dia e hoje não é você saber mais: é o defeito ter deixado de depender de alguém reparar nele. Isso é o que um checklist faz, e é a única coisa que sobrevive à sua saída do laboratório."
      },
      incerteza: {
        bancada: {
          titulo: "Onde gastar para errar menos", conceito: "Incerteza combinada", quando: "depois", aviso: "Orçamento do exemplo da Aula 11: 10 N de atrito, 50 N de carga, k = 2.", refs: ["Aula 11", "Aula 13"],
          etapas: [
            { tipo: "prever", instrucao: "O atrito é 0,2000 ± 0,0045 (k = 2). A dúvida é de 0,10 N em 10 N de atrito, e de 0,25 N em 50 N de carga. Cortar qual delas pela metade ajuda mais?",
              opcoes: [ { t: "A do canal de atrito", certo: true }, { t: "A do canal da carga", volta: "Ao quadrado, ela responde só por um quinto da dúvida." }, { t: "Tanto faz", volta: "Ao quadrado, o canal de atrito pesa quatro vezes mais." } ], depois: "São 1% no atrito e 0,5% na carga. Quatro quintos da variância total vêm do atrito." },
            { tipo: "regua", varia: { instrucao: "E se ± 0,004 bastasse? Até quanto pode ir a dúvida do canal, na régua?", pista: "reduza até a curva passar da linha de 0,004.", aceita: [0.075, 0.085], alvo: 0.08, linha: [0.004, "0,004"], antes: "Serve, mas custa mais caro do que precisa.", depois: "A incerteza ainda passa de 0,004.", certo: "0,08 N. Aceitar um terço a mais de incerteza deixa a dúvida do canal ser 60% maior." }, instrucao: "Você precisa de ± 0,003 ou menos. Qual é a maior dúvida do canal de atrito, na régua, que ainda atende?",
              pista: "hoje ela é de 0,10 N. Reduza até a curva passar da linha.", rotulo: "Dúvida do canal de atrito", un: "N", min: 0.01, max: 0.12, passo: 0.01, inicio: 0.1, casas: 2, aceita: [0.045, 0.055], alvo: 0.05,
              leitura: function (u) { return w.Bancada.num(u, 2) + " N → atrito com ± " + w.Bancada.num(2 * Math.sqrt(u * u / 2500 + 1e-6), 4); },
              desenhar: function (u) { return w.Bancada.grafico({ x: [0.01, 0.12], y: [0, 0.006], mx: [0.02, 0.04, 0.06, 0.08, 0.1, 0.12], my: [0, 0.002, 0.004, 0.006], cx: 2, cy: 3, ex: "dúvida do canal de atrito (N)", ey: "incerteza do atrito (±)",
                f: function (v) { return 2 * Math.sqrt(v * v / 2500 + 1e-6); }, v: u, linhas: [{ y: 0.003, t: "0,003" }], alt: "Incerteza do atrito por dúvida do canal", leitura: this.leitura(u) }); },
              retorno: function (u) { return u > 0.05 ? "A incerteza ainda passa de 0,003." : "Serve, mas custa mais caro do que precisa."; },
              certo: function () { return "0,05 N. Abaixo disso a curva deita em 0,002: é o piso da carga. Aí, o dinheiro vai para o outro canal."; } }
          ],
          registro: function () { return "O orçamento mostra onde gastar: primeiro a maior parcela. Aqui, reduzir a dúvida do atrito a 0,05 N basta para ± 0,003."; }
        },
        ev: "incerteza", requer: "eixo",
        trava: ["O orçamento de incerteza precisa da conferência de alinhamento para fechar. Veja a célula primeiro."],
        falas: ["No console, a planilha do orçamento de incerteza, contribuição por contribuição.",
                "Calibração da célula com massa-padrão rastreável, alinhamento residual, resolução da aquisição, deriva térmica ao longo da corrida, repetibilidade entre corridas. Cada uma com a sua distribuição.",
                "Combinadas, e a incerteza expandida no rodapé, com o fator de abrangência declarado."],
        prof: "É esse PAR que sai da bancada, valor e incerteza, e não o valor sozinho. Valor sozinho é leitura de instrumento, não resultado de medição. E repare que o orçamento é também um mapa de prioridades: a contribuição que domina a soma diz onde vale a pena gastar o próximo dinheiro."
      },
      uchoa: {
        bancada: {
          titulo: "Repete bem. Acerta?", conceito: "Erro sistemático e dispersão", quando: "depois", aviso: "Valores do exemplo da Aula 01, que abriu a sua formação.", refs: ["Aula 01", "Aula 13"],
          etapas: [
            { tipo: "escolher", desenho: function () { return w.Bancada.barras({ alt: "Atrito medido pela bancada e atrito do par de referência", max: 320, un: "", itens: [{ t: "medido", v: 286 }, { t: "referência", v: 200 }] }); },
              instrucao: "Dez corridas: média 0,286, erro-padrão 0,0025. O par de referência vale 0,20 (barras em milésimos). O que se conclui da bancada?",
              pista: "estável é uma coisa. Certa é outra.",
              opcoes: [
                { t: "Está aprovada: a dispersão é mínima", retorno: "Ela repete muito bem um valor errado." },
                { t: "Repete bem, e mede errado", certo: true, retorno: "Isso. Neste ponto, ela lê 0,086 a mais. Só a referência o mostrou." },
                { t: "A referência deve estar errada", retorno: "É preciso conferir, mas o par é documentado, e a sua bancada ainda não foi aceita." }
              ] },
            { tipo: "escolher", instrucao: "Um desvio fixo, sempre para cima, com pouca dispersão. Onde você procura primeiro?",
              pista: "lembre a célula girada do primeiro dia.",
              opcoes: [
                { t: "No número de corridas, que é pequeno", retorno: "Mais corridas dariam o mesmo 0,286, com mais certeza." },
                { t: "Na temperatura, que ficou estável", retorno: "Se variasse, poderia espalhar os valores." },
                { t: "No alinhamento da célula de carga", certo: true, retorno: "Isso. É a primeira suspeita: um giro de 5 graus põe carga no canal de atrito e daria 0,286. Agora, meça o giro." }
              ] }
          ],
          registro: function () { return "Repetir bem não é acertar. O par de referência mostrou um desvio fixo, e ele aponta para o alinhamento da célula."; }
        },
        ev: "repetibilidade",
        falas: [{ q: "uchoa", t: "Eu rodei as dez corridas com você, e elas estão boas. Desvio pequeno entre corridas e dispersão pequena dentro de cada uma." },
                { q: "uchoa", t: "Mas eu já vi bancada repetir lindamente o número errado por dois anos. Repetir é sobre estabilidade, não é sobre estar certo." },
                { q: "uchoa", t: "O que separa as duas coisas é o ensaio com o par de referência, cujo comportamento é conhecido e documentado. Esse eu rodei ontem, e está na pasta." }],
        prof: "Ouça a frase dele de novo: bancada repete lindamente o número errado. Repetibilidade responde se ela é ESTÁVEL; comparação com referência rastreável responde se ela é VERDADEIRA. Uma bancada pode ter a primeira sem ter a segunda, e é exatamente assim que a maioria dos dados errados nasce."
      },
      rafa: {
        ev: "risco",
        falas: [{ q: "rafa", t: "Você lembra do dia em que a gente realinhou a célula do tribômetro velho? Eu achava que aquilo era detalhe de calibração." },
                { q: "rafa", t: "Olha aqui o que você pendurou no quadro da bancada: apreciação de risco, perigo por perigo, com gravidade, exposição e possibilidade de evitar." },
                { q: "rafa", t: "Proteção intertravada no acoplamento, ponto de bloqueio com cadeado no quadro elétrico para a troca de amostra, parada de emergência ao alcance, e regra escrita de que ninguém roda isto sozinho fora do horário." }],
        prof: "Repare que a segurança entrou como REQUISITO DE PROJETO, e não como aviso colado depois. Foi assim que ela ficou barata: intertravamento e cadeado, decididos na prancheta, custam quase nada. Decididos depois do acidente, custam o que você já viu custar."
      },
      caderno: {
        ev: "caderno",
        falas: ["Sobre a mesa da banca, a pasta de comissionamento, aberta.",
                "Caderno de bancada com tudo o que deu errado e o que foi feito, lista de componentes com fabricante e modelo, desenhos de montagem, esquema elétrico, código da aquisição e o procedimento de ensaio passo a passo.",
                "Na primeira folha, escrita à mão, a pergunta que a pasta existe para responder: outro laboratório consegue construir isto e obter o mesmo resultado sem falar comigo?"],
        prof: "Essa pergunta é o teste da pasta, e é o fecho do curso. Enquanto a resposta depender de você estar presente, a bancada não está comissionada: está funcionando. São coisas diferentes, e só uma delas sobrevive a você."
      },
      bhering: {
        falas: [{ q: "bhering", t: "Eu vou ler a sua pasta antes de ouvir a sua defesa, é como eu trabalho. Uma coisa já me chamou atenção: você escreveu o que deu errado." },
                { q: "bhering", t: "Quase ninguém escreve. E é a parte que outro laboratório mais precisa, porque é a que ele vai repetir se ninguém avisar." }]
      }
    },

    decisor: { npc: "sampaio", elenco: "sampaio", cargo: "presidente da banca de comissionamento" },
    gate: {
      incompleto: "Você quer abrir a defesa com {n} de {total} itens levantados? Volte ao laboratório, pegue o resto, e a banca espera. Comissionamento não tem meia aprovação.",
      pedeLaudo: "Então vamos começar pelo começo, e a pergunta é a mesma dos treze encontros: o que a sua bancada MEDE, onde ela MENTE e o que a VALIDA. Responda os três e a defesa está aberta.",
      posLaudo: "Valor com incerteza, o eixo que ela não distingue sozinha, e critério escrito antes. Está bem: agora me convença."
    },
    laudo: {
      retornos: {
        modo: { 1: "A bancada mede força durante o ensaio. A balança é outra medida.", 2: "Isso dá a distância. O atrito vem da célula." },
        mecanismo: { 0: "A deriva está no orçamento de incerteza, com número. A força fora do eixo não se distingue.", 2: "O pico inicial é outra pergunta. O viés está no alinhamento." },
        causa: { 0: "Repetir mostra que ela é estável, e não que acerta.", 2: "Catálogo não diz a condição. Use um par de referência documentado." }
      },
      modo: ["A força de atrito no contato, pela célula de carga alinhada com o eixo de medição",
             "O desgaste do corpo de prova, obtido pela perda de massa medida ao fim de cada corrida do ensaio",
             "A rotação e o tempo de ensaio, dos quais se calcula a distância de deslizamento acumulada pelo par"],
      mecanismo: ["A temperatura do laboratório varia ao longo do dia e a deriva térmica da célula entra no resultado como atrito",
                  "Componente da força fora do eixo da célula, e nada no resultado distingue essa parcela do atrito medido",
                  "A frequência de aquisição é baixa demais para o transitório de partida e o pico inicial se perde entre amostras"],
      causa: ["Repetir dez corridas com o mesmo par e aceitar quando o desvio-padrão entre elas ficar abaixo do especificado",
              "Orçamento de incerteza com calibração rastreável, mais ensaio de aceitação por requisito, com critério escrito antes do ensaio",
              "Comparar o coeficiente obtido com os valores de catálogo para o mesmo par de materiais e aceitar quando coincidirem"],
      corretas: { modo: 0, mecanismo: 1, causa: 1 }
    },

    objecoes: [
      { texto: "A sua bancada repete muito bem: dez corridas, desvio pequeno, dispersão pequena. Para muita gente isso já é uma bancada comissionada, e eu quero saber se é para você também.",
        errado: "Não repita a repetibilidade, que ela acabou de elogiar. Mostre o que a repetibilidade não responde.",
        respostas: [
          { ev: "incerteza", ganho: 20,
            reacao: "Valor e incerteza, com as contribuições abertas e o fator de abrangência declarado. Isso é resultado de medição. O que eu elogiei era estabilidade." },
          { ev: "repetibilidade", ganho: 15,
            reacao: "E o ensaio com o par de referência ao lado das dez corridas. Estável e verdadeira são duas perguntas, e você trouxe as duas respostas." }
        ] },
      { texto: "Ensaio de aceitação requisito por requisito é procedimento de laboratório acreditado. Você teve um semestre e um orçamento de estudante. Eu preciso saber o que foi realmente feito, e não o que seria ideal.",
        errado: "Ela está pedindo prova de execução, não de intenção. Mostre o que existe escrito e mostre um defeito que o procedimento realmente pegou.",
        respostas: [
          { ev: "requisitos", ganho: 20,
            reacao: "Cinco requisitos, cinco ensaios, cinco critérios, e a data do critério anterior à do ensaio. Isso eu consigo auditar em dez minutos." },
          { ev: "eixo", ganho: 15,
            reacao: "E o checklist pegou a célula fora do eixo na primeira montagem, com desvio medido e corrigido. Procedimento que já pegou alguma coisa é procedimento, o resto é intenção." }
        ] },
      { texto: "Última coisa, e é a que mais me preocupa. Daqui a um ano você não estará mais aqui. O que acontece com esta bancada quando quem a montou for embora?",
        errado: "Esta é a objeção que fecha a temporada. Mostre o que sobrevive à sua saída, na operação e no papel.",
        respostas: [
          { ev: "risco", ganho: 20,
            reacao: "Intertravamento, ponto de bloqueio, parada ao alcance e regra escrita de não operar sozinho. Isso continua valendo para quem chegar depois de você." },
          { ev: "caderno", ganho: 15,
            reacao: "E uma pasta que responde à pergunta certa: outro laboratório constrói e obtém o mesmo resultado sem falar com você. Comissionamento aprovado." }
        ] }
    ],

    vitoria: {
      alternativa: "A banca aprova o comissionamento. A bancada entra em serviço com orçamento de incerteza, ensaio de aceitação por requisito, apreciação de risco com intertravamento e bloqueio, e uma pasta que permite a outro laboratório reconstruí-la. Sampaio assina a ata e acrescenta uma linha à mão, que passa a valer para todas as bancadas do LabBancadas: nenhum resultado sai daqui sem a incerteza ao lado, e nenhum ensaio começa sem o critério de aprovação escrito antes. O checklist que você trouxe vira o modelo do laboratório.",
      real: "Este capítulo não tem história alheia para contrastar, e é de propósito: a bancada é sua, e o que existe é o relatório da missão. Treze épocas atrás, a Epoch abriu o Portão porque um dado errado se propaga por décadas quando ninguém o mede a tempo. Você viu isso acontecer com um eixo de ferrovia, com um coeficiente publicado, com um ensaio entre laboratórios, com um espelho polido para a referência errada, com uma cadeia de tempo que ninguém voltou a calibrar e com uma oficina onde a proteção ficou na prateleira. Nenhum daqueles casos foi resolvido por alguém saber mais: todos foram resolvidos, ou perdidos, na hora em que alguém decidiu o que ia entrar no procedimento. É por isso que este capítulo fecha o curso na sua bancada e não na de outra pessoa. A bancada de referência da Aula 13, um tribômetro de código aberto, é o modelo do que você acabou de fazer: plataforma mecânica, circuito, aquisição, software e calibração da célula de força descritos ao ponto de outro laboratório reconstruir o instrumento, com a repetibilidade avaliada e publicada junto. Publicar uma bancada é isso, e é o último item do Kit do Projetista.",
      refs: ["Zhou, Y. et al. (2023), Open-source tribometer with high repeatability: Development and performance assessment, Tribology International 184:108421",
             "Referências da Aula 13 do pack"]
    },
    derrota: {
      real: "Este capítulo não tem história alheia para contrastar, e é de propósito: a bancada é sua. O que existe é o relatório da missão, e ele registra o desfecho. A banca libera a bancada sem orçamento de incerteza, sem ensaio de aceitação por requisito e sem apreciação de risco, porque ela repete bem e porque o semestre acabou. Os primeiros resultados saem com valor e sem incerteza, e são citados assim por quem os recebe. Meses depois alguém pergunta se a parcela fora do eixo foi conferida naquela montagem, e não há registro. A bancada continua funcionando, e é justamente esse o problema: funcionar e estar comissionada são coisas diferentes, e só uma delas sobrevive à sua saída do laboratório. A bancada de referência da Aula 13, um tribômetro de código aberto publicado com plataforma mecânica, circuito, aquisição, software e calibração da célula descritos, mostra o padrão que faltou: informação suficiente para outro laboratório reconstruir e obter o mesmo resultado. Você sabia, e saber não bastou: conhecimento só evita dado errado quando vira decisão de quem decide, e desta vez quem decidia era você.",
      refs: ["Zhou, Y. et al. (2023), Open-source tribometer with high repeatability, Tribology International 184:108421"],
      dica: "A banca não é hostil: ela elogiou a repetibilidade, cobrou execução em vez de intenção e perguntou o que sobra quando você for embora. Cada objeção pede duas evidências. Contra o elogio à repetibilidade, o orçamento de incerteza e o ensaio com o par de referência; contra a dúvida sobre execução, os requisitos com critério datado e o desalinhamento que o checklist pegou; contra a pergunta do futuro, a apreciação de risco e a pasta de comissionamento."
    }
  });
})(window);
