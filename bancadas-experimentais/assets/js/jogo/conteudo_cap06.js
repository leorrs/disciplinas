/* ============================================================
   Chrono Bancada — conteudo_cap06.js
   Capítulo 6 (Aula 06): instituto de engrenagens, Munique, anos
   1950. A bancada de RECIRCULAÇÃO DE POTÊNCIA, em que dois
   redutores iguais fecham um circuito e o motor só repõe a
   perda, e o ensaio de engripamento em degraus de carga.
   Missão: convencer o diretor da fábrica de redutores a adotar a
   bancada de quatro quadrados e um ensaio padronizado, em vez de
   comprar óleo por nome e ensaiar por impressão.

   NPCs de época fictícios representativos. Os fatos do epílogo
   são os documentados: a Forschungsstelle für Zahnräder und
   Getriebebau (FZG) fundada em 1951 por Gustav Niemann na
   Technische Universität München; o circuito fechado em que a
   potência de entrada medida é a perda total; distância entre
   centros de 91,5 mm; engrenagens tipo A com 16 dentes no pinhão
   e 24 na coroa, 20 mm de largura de flanco; doze degraus de
   carga, de cerca de 150 a 1800 N/mm² de pressão hertziana; o
   método A/8,3/90 (tipo de dente A, 8,3 m/s no primitivo, 90 °C
   de temperatura inicial do óleo), antes DIN 51354 e hoje
   ISO 14635-1; e o degrau de falha, aquele em que a soma das
   larguras avariadas nos 16 dentes do pinhão passa de uma
   largura de dente, 20 mm (refs da Aula 06).
   ============================================================ */
(function (w) {
  "use strict";

  var BRENZINGER = { sprite: "pb_brenzinger", corpo: "A", pele: 1, cabelo: { estilo: 1, cor: 6 }, mobilidade: "pe", roupa: "terno", oculos: true };
  var TRAUDL = { sprite: "pb_traudl", corpo: "B", pele: 2, cabelo: { estilo: 6, cor: 4 }, mobilidade: "pe", roupa: "macacao" };
  var SEPP = { sprite: "pb_sepp", corpo: "A", pele: 0, cabelo: { estilo: 2, cor: 1 }, mobilidade: "pe", roupa: "uniforme", barba: true };
  var ILSE = { sprite: "pb_ayla", corpo: "B", pele: 3, cabelo: { estilo: 5, cor: 0 }, mobilidade: "pe", roupa: "jaleco", oculos: true };

  w.Capitulo.montar({
    id: "cap06", aula: 6,
    titulo: "Capítulo 6: a potência que dá voltas",
    epoca: "Instituto de engrenagens · Munique · anos 1950",
    conceitoChave: "recirculação de potência e ensaio padronizado de engripamento",
    viagem: { ano: 1954, lugar: "MUNIQUE",
              detalhe: "anos 1950 · o instituto de engrenagens, na véspera da compra" },
    kit: "Seletor de tribômetro",
    cartao: {
      titulo: "MUNIQUE",
      sub: "anos 1950 · instituto de engrenagens",
      texto: "A fábrica de redutores vai comprar bancada nova. O diretor quer o de sempre: " +
             "motor grande de um lado, freio grande do outro, e conta de luz. No instituto há " +
             "um arranjo esquisito, dois redutores iguais ligados um ao outro em círculo, que " +
             "ensaia a plena carga com um motor pequeno. Ele acha que é truque.",
      botao: "Entrar nos anos 1950 ▶"
    },
    elenco: {
      brenzinger: { nome: "Direktor Ottmar Brenzinger", tag: "direção da fábrica de redutores", av: BRENZINGER },
      traudl: { nome: "Traudl Ehrenfeld", tag: "operadora da bancada", av: TRAUDL },
      sepp: { nome: "Sepp Rauner", tag: "contramestre da montagem", av: SEPP },
      ilse: { nome: "Dr.ª Ilse Kropp", tag: "laboratório de lubrificantes", av: ILSE }
    },
    chegada: [
      "Duas bancadas na mesma sala, e elas contam a história sozinhas: à esquerda um motor do tamanho de um bezerro com um freio igual do outro lado; à direita dois redutores iguais, ligados por dois eixos, e um motor que caberia numa mesa.",
      "Seis evidências nesta época. Uma está com a química de lubrificantes, e outra na sala de reunião, com o diretor."
    ],

    ev: {
      motor: { nome: "A bancada antiga: motor grande, freio grande", conceito: "O custo de ensaiar a plena carga",
        texto: "A bancada de sempre aciona o redutor em ensaio contra um freio que dissipa tudo. Para ensaiar cem quilowatts é preciso um motor de cem quilowatts de um lado e um freio capaz de engolir cem quilowatts do outro, mais a água para resfriá-lo, mais a sala, mais a conta de luz. O ensaio de plena carga fica caro antes de começar, e por isso quase nunca é feito a plena carga." },
      quadrado: { nome: "Dois redutores em círculo fechado", conceito: "Recirculação: o motor só repõe a perda",
        texto: "Dois redutores iguais, o de ensaio e o escravo, ligados por dois eixos que fecham um circuito. Um acoplamento de carga é torcido e travado, e o torque fica PRESO ali dentro, circulando. O motor não precisa fornecer a potência transmitida: só repõe o que o circuito perde. E há um bônus que ninguém esperava do arranjo: a potência de entrada medida É a perda total do circuito, ou seja, o rendimento sai de graça da mesma bancada." },
      carga: { nome: "O acoplamento de carga, em degraus", conceito: "Escada de carga em vez de um ponto",
        texto: "A carga não é um botão contínuo: é um acoplamento que se destrava, recebe um braço com pesos, é torcido e travado de novo. Cada posição é um degrau, e cada degrau corresponde a uma pressão de contato conhecida no flanco. São doze degraus, cobrindo da ordem de 150 até 1800 N/mm² de pressão hertziana. Subir a escada custa minutos, e cada degrau é um ponto de ensaio com nome." },
      engripa: { nome: "O flanco engripado sob a lupa", conceito: "Modo de falha súbito, que média não vê",
        texto: "No estereoscópio, o flanco de um pinhão reprovado: riscos largos e ásperos no sentido do escorregamento, metal arrancado e ressoldado, brilho fosco. Isso não é desgaste lento, é ENGRIPAMENTO: o filme de óleo rompe, os flancos soldam por um instante e rasgam. Aparece de repente, num degrau, e não faz sentido tirar média disso: o que interessa é EM QUE degrau apareceu." },
      oleo: { nome: "Dois óleos que a nota fiscal descreve igual", conceito: "Sem ensaio, especificação é nome",
        texto: "A química mostra duas latas com a mesma descrição comercial e a mesma viscosidade nominal, de fornecedores diferentes. Rodados na escada de carga, reprovam em degraus diferentes, e a diferença é de vários degraus. Enquanto não houver um ensaio com geometria, velocidade e temperatura fixadas, 'óleo para engrenagem' é um nome no rótulo, e não uma propriedade que se possa comprar." },
      criterio: { nome: "O critério, na sala de reunião", conceito: "Critério objetivo em milímetro, não em impressão",
        texto: "O rascunho de procedimento sobre a mesa fecha o buraco que estraga todo ensaio de avaria: quando dizer que reprovou. A partir do quarto degrau, os flancos do pinhão são inspecionados no fim de CADA degrau; o degrau de falha é aquele em que a soma das larguras avariadas nos dezesseis dentes do pinhão passa de uma largura de dente, vinte milímetros. Não é 'o inspetor achou ruim': é milímetro somado, com regra escrita." }
    },

    mapaA: {
      sala: "cap06_a",
      linhas: [
        "########################",
        "#..Sss..........Sss....#",
        "#......................#",
        "#....MM.....MM.........#",
        "#....MM.....MM.........#",
        "#......................#",
        "#..........cc..........#",
        "#.Bbb..........Bbb.....#",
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
      local: "⚙️ Instituto de engrenagens · Munique · anos 1950",
      luz: { cor: "#cdd9ff", alpha: 0.11 },
      pontos: [
        { x: 5, y: 3, id: "motor", rotulo: "Bancada antiga: motor e freio" },
        { x: 12, y: 3, id: "quadrado", rotulo: "Bancada de recirculação" },
        { x: 13, y: 4, id: "carga", rotulo: "Acoplamento de carga" },
        { x: 2, y: 7, id: "engripa", rotulo: "Estereoscópio e flanco reprovado" },
        { x: 23, y: 9, id: "porta_sala", rotulo: "Sala de reunião" }
      ],
      npcs: [
        { x: 16, y: 5, id: "ilse", nome: "Dr.ª Ilse Kropp", avatar: ILSE, dir: 0 },
        { x: 8, y: 5, id: "traudl", nome: "Traudl Ehrenfeld", avatar: TRAUDL, dir: 0 },
        { x: 19, y: 8, id: "sepp", nome: "Sepp Rauner", avatar: SEPP, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap06_b",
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
      local: "🏢 Sala de reunião · o rascunho do procedimento",
      luz: { cor: "#ffe4bd", alpha: 0.10 },
      pontos: [
        { x: 11, y: 4, id: "criterio", rotulo: "Rascunho do procedimento" },
        { x: 7, y: 6, id: "porta_bancada", rotulo: "Voltar à sala das bancadas" }
      ],
      npcs: [
        { x: 4, y: 2, id: "brenzinger", nome: "Direktor Ottmar Brenzinger", avatar: BRENZINGER, dir: 0 }
      ]
    },
    portas: { porta_sala: "B", porta_bancada: "A" },

    achados: {
      motor: {
        ev: "motor",
        falas: ["A bancada da esquerda é a que a fábrica conhece: motor de um lado, redutor em ensaio no meio, freio do outro lado. O freio tem mangueiras grossas de água e um trocador de calor lá fora.",
                "A conta é simples e desanimadora: para ensaiar cem quilowatts é preciso um motor de cem quilowatts e um freio capaz de engolir cem quilowatts, e alguém paga os dois pela tomada.",
                "No caderno de utilização, os ensaios recentes: quase todos a carga parcial. Plena carga aparece três vezes no ano."],
        prof: "Repare no que o custo faz com a VERDADE: ninguém decidiu ensaiar a carga parcial, o preço decidiu. Bancada cara demais não produz dado errado, produz dado que não existe, e isso é pior porque não deixa rastro."
      },
      quadrado: {
        bancada: {
          titulo: "Quanto o motor repõe", conceito: "Recirculação de potência", quando: "depois", aviso: "Laço do exemplo da Aula 06: 100 N·m a 1.500 rpm. Fora mancais, óleo e partida.", refs: ["Aula 06"],
          etapas: [
            { tipo: "prever", instrucao: "Circulam 15,7 kW entre duas caixas de 98% de eficiência. O motor precisa entregar cerca de:",
              opcoes: [ { t: "15,7 kW", volta: "Essa potência só circula no laço. O motor repõe a perda." }, { t: "7,9 kW, a metade", volta: "Cada caixa perde só 2%." }, { t: "0,6 kW, só a perda", certo: true } ], depois: "O torque fica preso no laço. O motor só repõe o que vira calor: 0,622 kW." },
            { tipo: "regua", varia: { instrucao: "E com um motor de 1,5 kW? Qual é a menor eficiência de cada caixa?", pista: "reduza a eficiência até a perda chegar a 1,5 kW.", aceita: [95.15, 95.25], alvo: 95.2, linha: [1.5, "motor de 1,5 kW"], antes: "O motor não dá conta dessa perda.", depois: "Dá conta, e ainda sobra motor. Ache o limite.", certo: "Cerca de 95,2%. Motor maior aceita caixa pior, mas a perda vira calor na bancada." }, instrucao: "O motor da bancada tem 1,0 kW. Qual é a menor eficiência de cada caixa que ele aguenta?",
              pista: "as duas caixas perdem. Reduza a eficiência até a perda chegar a 1 kW.", rotulo: "Eficiência de cada caixa", un: "%", min: 94, max: 99.5, passo: 0.1, inicio: 98, casas: 1, aceita: [96.75, 96.85], alvo: 96.8,
              leitura: function (e) { return w.Bancada.num(e, 1) + "% em cada caixa → motor repõe " + w.Bancada.num(5 * Math.PI * (1 - e * e / 1e4), 3) + " kW"; },
              desenhar: function (e) { return w.Bancada.grafico({ x: [94, 99.5], y: [0, 2], mx: [94, 95, 96, 97, 98, 99], my: [0, 0.5, 1, 1.5, 2], cy: 1, ex: "eficiência de cada caixa (%)", ey: "potência do motor (kW)",
                f: function (v) { return 5 * Math.PI * (1 - v * v / 1e4); }, v: e, linhas: [{ y: 1, t: "motor de 1 kW" }], alt: "Potência reposta por eficiência das caixas", leitura: this.leitura(e) }); },
              retorno: function (e) { return e < 96.8 ? "O motor não dá conta dessa perda." : "Dá conta, e ainda sobra motor. Ache o limite."; },
              certo: function () { return "96,8%. Um motor de 1 kW mantém 15,7 kW nos dentes. O motor fornece só a potência que as caixas perdem."; } }
          ],
          registro: function () { return "Circulam 15,7 kW, e o motor repõe só a perda: 0,62 kW com caixas de 98%. A potência de entrada mede a perda do laço."; }
        },
        ev: "quadrado",
        falas: ["A bancada da direita parece um erro de montagem: dois redutores iguais, lado a lado, ligados por dois eixos que fecham um retângulo. E um motor pequeno, quase decorativo, na ponta.",
                "A operadora explica o truque, que não é truque: um dos eixos tem um acoplamento que se torce e trava. Torcido, o torque fica preso circulando pelo circuito, e os dentes trabalham a plena carga.",
                "O motor não fornece a potência que circula. Ele só repõe o que o circuito PERDE."],
        prof: "E veja o presente que o arranjo dá de brinde: se o motor só repõe a perda, então a potência de entrada MEDIDA é a perda total do circuito. A mesma bancada que ensaia a plena carga mede rendimento sem nenhum instrumento a mais. Guarde isso para a primeira objeção."
      },
      carga: {
        ev: "carga", requer: "quadrado",
        trava: ["O acoplamento de carga só faz sentido depois de você entender o circuito fechado. Veja a bancada de recirculação primeiro."],
        falas: ["De perto, o acoplamento de carga: destrava, recebe um braço com pesos pendurados, torce e trava de novo. Bruto e exato ao mesmo tempo.",
                "Na parede, a tabela dos degraus: cada posição do braço corresponde a uma pressão de contato conhecida no flanco. Doze degraus.",
                "A escada vai da ordem de cento e cinquenta até mil e oitocentos newtons por milímetro quadrado de pressão hertziana. Subir um degrau leva minutos."],
        prof: "Escada de carga é o oposto do ponto único do capítulo anterior, e pelo mesmo motivo: a avaria que interessa tem um LIMIAR, e limiar só se acha cercando por baixo e por cima. Doze degraus com nome também querem dizer que dois laboratórios diferentes podem dizer o mesmo número."
      },
      engripa: {
        ev: "engripa",
        falas: ["No estereoscópio, um flanco de pinhão reprovado na semana passada. Não é a superfície gasta e polida que se espera de desgaste lento.",
                "São riscos largos e ásperos, no sentido do escorregamento, com metal arrancado e ressoldado adiante, e um brilho fosco onde deveria haver marca de retífica.",
                "A operadora conta que apareceu num degrau só: o flanco estava bom no fim do anterior."],
        prof: "Isso é engripamento, e a palavra-chave é SÚBITO. O filme rompe, os flancos soldam por um instante e rasgam. Falha com limiar não tem média que a descreva: perguntar 'qual foi o desgaste médio' aqui é a pergunta errada. A pergunta certa é em que degrau."
      },
      ilse: {
        ev: "oleo",
        falas: [{ q: "ilse", t: "Duas latas. Mesma descrição comercial, mesma viscosidade nominal, fornecedores diferentes. O comprador da fábrica trata as duas como a mesma coisa." },
                { q: "ilse", t: "Eu rodei as duas na escada de carga, mesmo par de engrenagens, mesma velocidade, mesma temperatura inicial. Reprovaram em degraus diferentes, e não foi por um degrau: foi por vários." },
                { q: "ilse", t: "Enquanto não houver ensaio com tudo isso fixado, óleo para engrenagem é um nome no rótulo. O senhor não está comprando propriedade nenhuma." }],
        prof: "Ela acabou de mostrar por que o ensaio precisa ser PADRONIZADO e não só bem feito: o valor do resultado está em comparar, e comparar exige que a geometria, a velocidade e a temperatura sejam as mesmas para todo mundo. É o salto de bancada para método."
      },
      traudl: {
        falas: [{ q: "traudl", t: "Eu subo a escada de carga desde o degrau um, e a partir do quarto eu paro no fim de cada degrau e abro para olhar o pinhão." },
                { q: "traudl", t: "Antes a gente olhava só no fim de tudo. Aí quando aparecia avaria ninguém sabia dizer em que degrau tinha começado, e o ensaio inteiro virava uma frase: 'reprovou'." }]
      },
      sepp: {
        falas: [{ q: "sepp", t: "Na montagem a gente chama de queimado. Vem de volta com o flanco assim, e o cliente jura que a carga estava dentro do catálogo." },
                { q: "sepp", t: "Eu queria mesmo era saber se o problema foi o dente, a montagem ou o óleo. Hoje a gente discute isso no chute, cada um com a sua opinião e nenhuma medida." }]
      },
      criterio: {
        bancada: {
          titulo: "Em que degrau reprovou", conceito: "Critério de falha no ensaio", aviso: "Larguras de treino. O limite de 20 mm é o do rascunho da reunião.", refs: ["Aula 06"],
          etapas: [
            { tipo: "escolher", desenho: function () { return w.Bancada.barras({ alt: "Largura avariada somada nos dezesseis dentes, por degrau de carga", max: 45, un: " mm", itens: [{ t: "degrau 7", v: 3 }, { t: "degrau 8", v: 14 }, { t: "degrau 9", v: 23 }, { t: "degrau 10", v: 41 }], linha: { v: 20, t: "limite 20 mm" } }); },
              instrucao: "Largura avariada, somada nos dezesseis dentes. Qual é o degrau de falha deste óleo?",
              pista: "a regra fala do primeiro degrau que passa de 20 mm.",
              opcoes: [
                { t: "Degrau 8: já havia dano visível", retorno: "Havia, e a soma deu 14 mm. A regra não pergunta se há dano: pergunta se passou do limite." },
                { t: "Degrau 9", certo: true, retorno: "Isso: 23 mm. Dois inspetores com a mesma régua chegam ao mesmo degrau." },
                { t: "Degrau 10: aí o estrago é grande", retorno: "A falha já tinha acontecido antes. “Grande” é impressão, e não critério." }
              ] },
            { tipo: "escolher", instrucao: "O óleo X falha no degrau 9, e o Y, no 11. O que se pode afirmar?",
              pista: "o ensaio usa uma geometria, uma velocidade e uma temperatura.",
              opcoes: [
                { t: "Neste ensaio, o Y resiste mais ao engripamento", certo: true, retorno: "Isso. O degrau põe os óleos em ordem, nas condições fixadas." },
                { t: "O Y dura mais em qualquer redutor", retorno: "Outra velocidade ou outro dente pode mudar a ordem. E engripar não é gastar aos poucos." },
                { t: "O Y aguenta dois elevado a dois vezes mais carga", retorno: "O degrau é um nome para uma carga. Ele não se multiplica assim." }
              ] }
          ],
          registro: function () { return "Reprova no primeiro degrau em que a soma passa de 20 mm. O degrau ordena os óleos nas condições do ensaio."; }
        },
        ev: "criterio",
        falas: ["Sobre a mesa da sala de reunião, o rascunho do procedimento, datilografado e cheio de anotações a lápis.",
                "A seção que interessa é a que diz quando reprovar. A partir do quarto degrau, os flancos do pinhão são inspecionados no fim de cada degrau, e as avarias são medidas em largura.",
                "O degrau de falha é aquele em que a SOMA das larguras avariadas nos dezesseis dentes do pinhão passa de uma largura de dente, vinte milímetros. Está escrito assim, com o número."],
        prof: "Este é o pedaço que transforma o ensaio em método: o critério de reprovação em milímetro somado, e não na impressão de quem olha. Sem ele, dois laboratórios rodam a MESMA escada e discordam do resultado, e você já viu esse filme no capítulo passado."
      }
    },

    decisor: { npc: "brenzinger", elenco: "brenzinger", cargo: "direção da fábrica de redutores" },
    gate: {
      incompleto: "O senhor me traz {n} de {total} anotações e quer que eu mude o pedido de compra? A proposta do fornecedor vence sexta. Volte com o levantamento inteiro.",
      pedeLaudo: "Seis. Está bem, o senhor passou a manhã na sala das bancadas. Antes do pedido, organize: o que esse ensaio MEDE, onde ele MENTE e o que o VALIDA. Comece pelo 'mente', que é o que eu vou perguntar no conselho.",
      posLaudo: "Então o número serve para ORDENAR óleo e não para dimensionar o meu redutor. É honesto. Continue, mas eu tenho uma proposta de compra vencendo."
    },
    laudo: {
      retornos: {
        modo: { 1: "Engripar é de repente. Não há perda lenta para pesar.", 2: "A perda sai de graça na entrada, mas o ensaio dos óleos lê outra coisa." },
        mecanismo: { 0: "O torque é travado com braço e pesos conhecidos. Procure o alcance do ensaio.", 2: "Os dois são iguais de propósito, e a perda do laço é conhecida." },
        causa: { 0: "Mil horas medem desgaste. O engripamento aparece num degrau, de repente.", 2: "As duas latas tinham a mesma descrição e falharam em degraus diferentes." }
      },
      modo: ["O degrau de carga em que o par de engrenagens engripa, com geometria, velocidade e temperatura fixadas",
             "A vida em horas do par de engrenagens até a perda de material medida na balança passar de um limite combinado",
             "O rendimento do redutor de ensaio em cada uma das doze posições do acoplamento de carga"],
      mecanismo: ["O acoplamento de carga é travado à mão e por isso o torque real varia de um ensaio para o outro",
                  "O ensaio compara óleos numa geometria e numa velocidade ÚNICAS: o degrau ordena lubrificantes, não dimensiona redutor",
                  "Dois redutores iguais no mesmo circuito somam as folgas e as perdas dos dois, e por isso o resultado não é do redutor de ensaio"],
      causa: ["Rodar cada óleo por mil horas no degrau mais alto e comparar a perda de massa dos dois pares no fim",
              "Fixar o par, a velocidade no primitivo e a temperatura inicial do óleo, e reprovar por largura avariada somada",
              "Confiar na descrição comercial do fornecedor, que responde legalmente pelo produto que vende à fábrica"],
      corretas: { modo: 0, mecanismo: 1, causa: 1 }
    },

    objecoes: [
      { texto: "Eu já tenho bancada: motor de um lado, freio do outro, e ela funciona há vinte anos. Por que eu trocaria isso por um brinquedo de dois redutores amarrados um no outro?",
        errado: "Não venda o arranjo pela novidade. Mostre o que a bancada antiga custa na prática, e mostre o que o circuito fechado entrega além de ser barato.",
        respostas: [
          { ev: "motor", ganho: 20,
            reacao: "Três ensaios a plena carga no ano inteiro... O senhor está me dizendo que eu não escolhi ensaiar a carga parcial, a conta de luz escolheu por mim." },
          { ev: "quadrado", ganho: 15,
            reacao: "E se o motor só repõe a perda, a potência que eu meço na entrada É a perda. Rendimento de graça na mesma bancada. Isso eu não tinha entendido." }
        ] },
      { texto: "Ensaio de engrenagem é ensaio de durabilidade: roda mil horas e mede o desgaste. Essa escada de carga é atalho de quem tem pressa.",
        errado: "Mostre que a avaria que importa aqui NÃO é a que se acumula, e mostre que a escada existe para cercar um limiar.",
        respostas: [
          { ev: "engripa", ganho: 20,
            reacao: "Metal arrancado e ressoldado, e num degrau só... Isso é o que volta da assistência técnica. E eu vinha pedindo média de desgaste para uma coisa que acontece de uma vez." },
          { ev: "carga", ganho: 15,
            reacao: "Doze degraus com pressão de contato conhecida em cada um. Então o resultado é um degrau com nome, e não uma impressão. Continue." }
        ] },
      { texto: "E o que eu faço com um 'degrau de falha'? Isso não é a carga do meu redutor, não é a vida do meu redutor e não vai no meu catálogo. É um número de laboratório.",
        errado: "Essa objeção está certa sobre o que o número NÃO é. Responda mostrando o que ele é: um critério objetivo e um ordenador de lubrificantes.",
        respostas: [
          { ev: "criterio", ganho: 15,
            reacao: "Largura avariada somada nos dezesseis dentes, vinte milímetros. Isso é um critério que dois laboratórios podem aplicar e chegar ao mesmo lugar." },
          { ev: "oleo", ganho: 20,
            reacao: "E duas latas com a mesma descrição reprovando em degraus diferentes. Quer dizer que hoje eu compro óleo por nome. Está bem: eu troco o pedido de compra e mando escrever o degrau mínimo na especificação." }
        ] }
    ],

    vitoria: {
      alternativa: "Brenzinger troca o pedido: entra a bancada de recirculação de potência, e o freio grande fica para os ensaios que realmente precisam dele. A fábrica passa a exigir do fornecedor de óleo um degrau mínimo de falha no ensaio padronizado, em vez da descrição comercial, e o critério de reprovação por largura avariada somada entra no procedimento de recebimento. E, porque o motor só repõe a perda, a mesma bancada passa a medir rendimento de redutor, que era um ensaio separado que a fábrica nunca conseguia pagar.",
      real: "Na nossa linha do tempo, o instituto é a Forschungsstelle für Zahnräder und Getriebebau, a FZG, fundada em 1951 por Gustav Niemann na Technische Universität München, e a bancada é a que o mundo inteiro passou a chamar de máquina FZG, ou bancada de quatro quadrados. Ela põe o redutor de ensaio e um redutor escravo num circuito fechado de potência: o acoplamento de carga tranca o torque lá dentro, o motor repõe só as perdas, e a potência de entrada medida é a perda total do circuito. A bancada padrão tem distância entre centros de 91,5 mm e engrenagens tipo A, com 16 dentes no pinhão e 24 na coroa, largura de flanco de 20 mm, carregadas em doze degraus, de cerca de 150 a 1800 N/mm² de pressão hertziana. O ensaio de engripamento virou norma: primeiro a DIN 51354, depois a ISO 14635-1, com o método A/8,3/90, em que A é a forma do dente, 8,3 é a velocidade no primitivo em metros por segundo e 90 é a temperatura inicial do óleo em graus Celsius. A partir do quarto degrau os flancos do pinhão são inspecionados no fim de cada degrau, e o degrau de falha é aquele em que a soma das larguras avariadas nos 16 dentes do pinhão passa de uma largura de dente, 20 mm. Meio século depois, Höhn e Michaelis usariam a mesma bancada para mostrar como a temperatura do óleo desloca cada modo de avaria, do desgaste lento ao engripamento.",
      /* O ano da citação canônica do artigo da Aula 06 é dispensado da varredura
         de vazamento na própria linha, porque não identifica caso de encontro. */
      refs: ["HÖHN, B.-R.; MICHAELIS, K. (2004), Influence of oil temperature on gear failures, Tribology International 37:103-109", /* ok-caso: 2004 */
             "ISO 14635-1, Gears, FZG test procedures, método A/8,3/90 (norma; antes DIN 51354)",
             "FZG/TU München, fundada em 1951 por Gustav Niemann",
             "Referências da Aula 06 do pack"]
    },
    derrota: {
      real: "LINHA ALTERNATIVA: Brenzinger assina a proposta do freio grande. A bancada nova chega, custa o que se esperava, e continua rodando a carga parcial, porque plena carga é cara. O óleo segue comprado por descrição comercial, a reprovação segue sendo a impressão de quem olha o flanco, e as discussões entre a montagem, o projeto e o comprador sobre de quem foi a culpa continuam sem nenhuma medida em cima da mesa. Sem critério escrito em milímetro, dois laboratórios rodando o mesmo ensaio continuam discordando do resultado. O QUE DE FATO ACONTECEU: a bancada de recirculação foi adotada, e virou o padrão mundial. A Forschungsstelle für Zahnräder und Getriebebau, a FZG, foi fundada em 1951 por Gustav Niemann na Technische Universität München; a máquina de quatro quadrados fecha o torque num circuito, o motor repõe só as perdas e a potência de entrada medida é a perda total. O ensaio de engripamento em doze degraus virou DIN 51354 e depois ISO 14635-1, método A/8,3/90, com o degrau de falha definido pela soma das larguras avariadas nos 16 dentes do pinhão passando de 20 mm. Você sabia, e saber não bastou: conhecimento só evita dado errado quando vira decisão de quem decide.",
      refs: ["HÖHN; MICHAELIS (2004), Tribology International 37:103-109", /* ok-caso: 2004 */
             "ISO 14635-1 (FZG A/8,3/90), antes DIN 51354"],
      dica: "Brenzinger não é atrasado: ele tem uma bancada que funciona há vinte anos e uma proposta vencendo sexta. Cada objeção tem duas evidências. Contra 'já tenho bancada', o custo que decidiu por ele e o rendimento de brinde; contra 'ensaio é durabilidade', o flanco engripado e a escada de degraus; contra 'degrau de falha não é a minha carga', o critério em milímetro e as duas latas iguais que reprovam diferente."
    }
  });
})(window);
