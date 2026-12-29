/* ============================================================
   Chrono Bancada — conteudo_cap08.js
   Capítulo 8 (Aula 08): estaleiro em Torquay, 1877. O freio
   hidráulico, primeiro dinamômetro de água.
   Missão: convencer o oficial do Almirantado a medir a potência
   NO EIXO com o freio hidráulico, em vez de deduzi-la do
   diagrama do indicador descontando uma perda convencionada.

   NPCs de época fictícios representativos; a figura histórica
   NÃO aparece como personagem, só no epílogo, factualmente. Os
   fatos do epílogo são os documentados: em 1877 o Almirantado
   encomendou uma máquina capaz de ABSORVER e MEDIR a potência de
   grandes máquinas navais; o freio de água tem um rotor dentro
   de uma carcaça, e o torque de reação sobre a carcaça é medido
   por braço e pesos aferidos; a memória foi apresentada em 1877
   à Institution of Mechanical Engineers, em Bristol; a primeira
   aplicação prática foi em 1880, no HMS Conqueror, onde as
   perdas por atrito se mostraram muito grandes, com até 2500
   cavalos indicados nas provas, e o aparelho registraria até
   4000 cavalos a 120 rotações; e o tanque de modelos coberto de
   Torquay tinha 250 pés de comprimento, 33 de largura e 10 de
   profundidade (refs da Aula 08).
   ============================================================ */
(function (w) {
  "use strict";

  var PARGETER = { sprite: "pb_pargeter", corpo: "A", pele: 0, cabelo: { estilo: 2, cor: 6 }, mobilidade: "pe", roupa: "uniforme", barba: true };
  var NELL = { sprite: "pb_nell", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 2 }, mobilidade: "pe", roupa: "vestido", oculos: true };
  var SILAS = { sprite: "fig_kenji", corpo: "A", pele: 3, cabelo: { estilo: 2, cor: 0 }, mobilidade: "pe", roupa: "macacao" };
  var PRUDENCE = { sprite: "pb_prudence", corpo: "B", pele: 2, cabelo: { estilo: 4, cor: 1 }, mobilidade: "cadeira", roupa: "uniforme" };

  w.Capitulo.montar({
    id: "cap08", aula: 8,
    titulo: "Capítulo 8: a potência que ninguém tinha pesado",
    epoca: "Estaleiro · Torquay · 1877",
    conceitoChave: "aplicação de carga, absorção de potência e medida de torque",
    viagem: { ano: 1877, lugar: "TORQUAY, INGLATERRA",
              detalhe: "1877 · o estaleiro e o tanque de modelos, antes da visita oficial" },
    kit: "Tacômetro",
    cartao: {
      titulo: "TORQUAY, INGLATERRA",
      sub: "1877 · estaleiro e tanque de modelos",
      texto: "Toda máquina de navio é vendida por uma potência que ninguém mediu: tira-se do " +
             "diagrama do indicador o que a máquina faz DENTRO do cilindro e desconta-se uma " +
             "porcentagem convencionada de atrito. No galpão há um aparelho que promete medir o " +
             "que chega ao eixo, e um oficial do Almirantado que acha aquilo um balde de água.",
      botao: "Entrar em 1877 ▶"
    },
    elenco: {
      pargeter: { nome: "Capitão Hollis Pargeter", tag: "oficial do Almirantado", av: PARGETER },
      nell: { nome: "Nell Cadogan", tag: "desenhista do estaleiro", av: NELL },
      silas: { nome: "Silas Trewin", tag: "maquinista de bordo", av: SILAS },
      prudence: { nome: "Prudence Vosper", tag: "encarregada do tanque de modelos", av: PRUDENCE }
    },
    chegada: [
      "Cheiro de maresia, óleo quente e serragem molhada. De um lado do galpão, o tanque coberto, comprido feito uma rua, com um carro sobre trilhos. Do outro, uma carcaça de ferro furada de bocais, montada em mancais, com um braço saindo dela e uma bandeja de pesos na ponta.",
      "Seis evidências nesta época. Uma está com o maquinista de bordo, e outra no escritório do Almirantado, que é onde a decisão sai."
    ],

    ev: {
      indicador: { nome: "O diagrama do indicador", conceito: "Medir na origem não é medir na entrega",
        texto: "O instrumento aceito pela profissão: um lápis preso ao cilindro traça a pressão contra o curso do pistão, e a área da figura fechada dá a potência INDICADA. É uma medida honesta e boa, e ela responde a uma pergunta precisa: quanta potência o vapor entrega ao pistão, dentro do cilindro. Não é a pergunta do contrato, que é quanta potência chega ao eixo do hélice." },
      desconto: { nome: "A porcentagem convencionada, no escritório", conceito: "Constante herdada é hipótese disfarçada",
        texto: "Na folha de recebimento do Almirantado, a conta que decide o pagamento: toma-se a potência indicada e desconta-se uma porcentagem de perdas por atrito, sempre a mesma, para máquina grande e pequena, nova e gasta, bem e mal alinhada. Ninguém no escritório sabe dizer de onde veio o número, e ele é o único elo entre o que se mede e o que se compra." },
      freio: { nome: "O freio hidráulico", conceito: "Absorver a potência é parte de medi-la",
        texto: "Um rotor com palhetas dentro de uma carcaça fechada, e água entre os dois. O rotor arrasta a água, a água arrasta a carcaça, e a carcaça, que está montada em mancais e poderia girar junto, é segurada. Toda a potência que entra pelo eixo vira agitação e calor na água. Medir potência grande exige primeiro TER PARA ONDE MANDÁ-LA, e é isso que o freio resolve." },
      braco: { nome: "O braço, os pesos e a conta", conceito: "Torque medido, e não estimado",
        texto: "Da carcaça sai um braço horizontal com uma bandeja de pesos aferidos. A força que segura a carcaça parada, multiplicada pelo comprimento do braço, É o torque no eixo, sem hipótese nenhuma pelo caminho. Com a rotação contada, sai a potência entregue ao eixo. Toda a cadeia se afere com padrão conhecido: um comprimento e uma massa." },
      agua: { nome: "A água como freio ajustável", conceito: "Carregar em toda a faixa, não num ponto",
        texto: "Enchendo mais ou menos a carcaça, muda-se quanto o freio absorve: a mesma máquina pode ser carregada em toda a faixa de rotação, e não num ponto de projeto. E a água leva embora, como calor, a potência absorvida, que é o que torna possível frear milhares de cavalos sem uma montanha de ferro e sem um freio de sapata que se consumiria em minutos." },
      tanque: { nome: "O tanque de modelos, ao lado", conceito: "As duas metades da conta do navio",
        texto: "O tanque coberto do outro lado do galpão: duzentos e cinquenta pés de comprimento, trinta e três de largura, dez de profundidade, com um carro correndo sobre trilhos e o modelo rebocado embaixo. Ele responde quanta potência o CASCO pede. O freio hidráulico responde quanta potência a MÁQUINA entrega. Enquanto só existe a primeira metade, o projeto do navio termina numa suposição sobre a segunda." }
    },

    mapaA: {
      sala: "cap08_a",
      linhas: [
        "##########################",
        "#WWWWWWWWWWWWWWWWWWWWWWWW#",
        "#WWWWWWWWWWWWWWWWWWWWWWWW#",
        "#tttttttttttttttttttttttt#",
        "#tqtttttttttttttttGGttttt#",
        "#tttttttttttttttttttttttt#",
        "#ttMMttttttttMMtttttttttt#",
        "#ttMMtttttttttttttttttttt#",
        "#tttttttttttttttttttttttp#",
        "#tttttttttttttttttttttttt#",
        "#ttmmtttttttttttffttttttt#",
        "#tttttttttttttttttttttttt#",
        "##########################"
      ],
      legenda: {
        t: { tile: "terra" },
        W: { tile: "mar", solido: true },
        "#": { tile: "parede_tijolo", solido: true },
        M: { tile: "maquina", solido: true },
        m: { tile: "mesa", solido: true },
        q: { tile: "quadro", solido: true },
        G: { tile: "grua", solido: true },
        f: { tile: "ferrugem", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 9 },
      local: "⚓ Estaleiro e tanque de modelos · Torquay · 1877",
      luz: { cor: "#ffd9ae", alpha: 0.15 },
      pontos: [
        { x: 12, y: 2, id: "tanque", rotulo: "Tanque de modelos" },
        { x: 2, y: 4, id: "indicador", rotulo: "Quadro do indicador" },
        { x: 3, y: 6, id: "freio", rotulo: "Carcaça do freio hidráulico" },
        { x: 13, y: 6, id: "braco", rotulo: "Braço e bandeja de pesos" },
        { x: 24, y: 8, id: "porta_esc", rotulo: "Escritório do Almirantado" }
      ],
      npcs: [
        { x: 8, y: 9, id: "silas", nome: "Silas Trewin", avatar: SILAS, dir: 0 },
        { x: 6, y: 5, id: "nell", nome: "Nell Cadogan", avatar: NELL, dir: 0 },
        { x: 18, y: 3, id: "prudence", nome: "Prudence Vosper", avatar: PRUDENCE, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap08_b",
      linhas: [
        "##############",
        "#..qq........#",
        "#............#",
        "#....mmm.....#",
        "#....mmm.g...#",
        "#............#",
        "#......p.....#",
        "##############"
      ],
      legenda: {
        ".": { tile: "carpete" }, "#": { tile: "parede_tijolo", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 7, y: 5 },
      local: "🏛️ Escritório do Almirantado · a folha de recebimento",
      luz: { cor: "#ffe4bd", alpha: 0.12 },
      pontos: [
        { x: 3, y: 1, id: "desconto", rotulo: "Folha de recebimento" },
        { x: 7, y: 6, id: "porta_est", rotulo: "Voltar ao estaleiro" }
      ],
      npcs: [
        { x: 4, y: 2, id: "pargeter", nome: "Capitão Hollis Pargeter", avatar: PARGETER, dir: 0 }
      ]
    },
    portas: { porta_esc: "B", porta_est: "A" },

    achados: {
      indicador: {
        ev: "indicador",
        falas: ["No quadro do galpão, pregados em fila, os diagramas do indicador: figuras fechadas, traçadas a lápis por um instrumento preso ao cilindro, pressão contra curso do pistão.",
                "A área da figura dá a potência indicada, e o método é bom: é medida de verdade, feita com instrumento aceito por toda a profissão.",
                "E ela responde a uma pergunta muito precisa: quanta potência o vapor entrega ao pistão, DENTRO do cilindro."],
        prof: "Cuidado para não fazer injustiça com o indicador: ele não mente. Ele responde certo a uma pergunta que não é a do contrato. A pergunta do contrato é o que chega ao eixo do hélice, e entre um lugar e o outro há mancais, cruzetas e uma máquina inteira se atritando."
      },
      freio: {
        ev: "freio",
        falas: ["A carcaça de ferro está montada em mancais, e é isso que salta aos olhos: ela PODERIA girar junto com o eixo, e não está parafusada no chão.",
                "Por dentro, um rotor com palhetas, e água entre o rotor e a carcaça. O rotor arrasta a água; a água arrasta a carcaça.",
                "Toda a potência que entra pelo eixo vira agitação e calor na água, e sai com ela pelo bocal de descarga, morna."],
        prof: "Repare na primeira metade do problema, que quase todo mundo esquece: para medir potência grande é preciso ter PARA ONDE mandá-la. Uma bancada de potência é, antes de tudo, um sorvedouro. Quem não resolve a absorção não chega nem a discutir a medida."
      },
      braco: {
        bancada: {
          titulo: "Do peso ao cavalo-vapor", conceito: "Medição de torque", quando: "depois", aviso: "Freio do exemplo da Aula 08, e não o do estaleiro.", refs: ["Aula 08"],
          etapas: [
            { tipo: "escolher", instrucao: "Num braço de 0,40 m, 50 N em ângulo reto o seguram parado. Quanto vale o torque no eixo?",
              pista: "torque é força vezes braço.",
              opcoes: [
                { t: "20 N·m", certo: true, retorno: "Isso: 50 × 0,40. A 600 rpm, são 1,26 kW entregues ao eixo." },
                { t: "125 N·m", retorno: "Você dividiu. Braço maior dá mais torque, e não menos." },
                { t: "Falta saber a rotação", retorno: "A rotação entra na potência. O torque sai só da força e do braço." }
              ] },
            { tipo: "escolher", instrucao: "Depois descobrem que o braço mede 0,36 m, e não 0,40. O que muda nos resultados já publicados?",
              pista: "o braço entra em todas as contas do mesmo jeito.",
              opcoes: [
                { t: "Nada: a média de muitas provas corrige", retorno: "Todas as provas usaram o mesmo braço errado. A média erra junto." },
                { t: "Só as provas de carga alta", retorno: "O erro é proporcional: 11% em qualquer carga." },
                { t: "Todos estavam 11% acima do valor real", certo: true, retorno: "Isso: 0,40 ÷ 0,36. Um metro aferido teria mostrado. A repetição, não." }
              ] },
            { tipo: "marcar", img: "pb_braco.webp", larg: [1200, 675], descr: "Freio visto de frente: tambor redondo à esquerda, alavanca horizontal para a direita e um dinamômetro de mola ligado a ela antes da ponta", alt: "Freio de Prony de bancada",
              aviso: "Imagem gerada por computador, sem escala, e não o freio do estaleiro.",
              instrucao: "O braço tem de ser medido de novo. Marque o trecho da alavanca que entra na conta do torque.",
              pista: "vai do eixo até a linha da força.", fora: "Esse ponto não ajuda a achar o braço.",
              regioes: [
                { id: "braco", x: 500, y: 251, l: 628, a: 82, nome: "Alavanca entre o eixo e a ligação", certo: true, retorno: "Isso. O braço vai do centro do eixo até a linha da força do dinamômetro." },
                { id: "tambor", x: 201, y: 255, l: 236, a: 240, nome: "Tambor", retorno: "O raio do tambor não entra na conta. O braço sai do centro do eixo e segue pela alavanca." },
                { id: "dina", x: 802, y: 435, l: 142, a: 225, nome: "Dinamômetro", retorno: "Ele mede a força. Falta a distância dela até o eixo." },
                { id: "sobra", x: 964, y: 251, l: 292, a: 82, nome: "Ponta que sobra", retorno: "Esse pedaço fica depois da força. Quem mede a alavanca inteira calcula torque a mais." }
              ] }
          ],
          registro: function () { return "Torque é força vezes braço. Um braço mal medido erra todas as provas para o mesmo lado: por isso se afere com padrão."; }
        },
        ev: "braco", requer: "freio",
        trava: ["O braço não se explica sem a carcaça que ele segura. Veja o freio primeiro."],
        falas: ["Da carcaça sai um braço horizontal, e na ponta uma bandeja com pesos aferidos, daqueles com certificado de aferição no fundo da caixa.",
                "A conta está escrita a giz na parede, em três linhas: a força que segura a carcaça, vezes o comprimento do braço, é o torque no eixo. Com a rotação contada, sai a potência.",
                "Não há hipótese nenhuma no caminho. A cadeia inteira se afere com duas coisas que qualquer casa de pesos e medidas confere: um comprimento e uma massa."],
        prof: "Isto é o coração da aula 08 e vale para qualquer bancada de carga: o torque não é estimado do que entra, é lido na REAÇÃO. A carcaça tenta girar e alguém a segura, e o esforço de segurar é a medida. Rastreabilidade em dois padrões elementares, e nenhuma constante herdada."
      },
      silas: {
        ev: "agua",
        falas: [{ q: "silas", t: "Perguntei se aquilo não ia ferver. Me mostraram o bocal: enche mais, freia mais; enche menos, freia menos. Dá para carregar a máquina em toda a faixa de rotação, e não num ponto só." },
                { q: "silas", t: "E a água sai morna, levando embora o que foi absorvido. É por isso que a coisa cabe no galpão." },
                { q: "silas", t: "Eu já vi freio de sapata em ensaio de máquina grande. Cheira a queimado em dois minutos e depois não serve para mais nada. Isso aqui não tem o que gastar." }],
        prof: "Ouça as duas coisas que ele disse, porque são requisitos de projeto de bancada: carga AJUSTÁVEL, para varrer a faixa em vez de visitar um ponto, e capacidade de dissipar sem se autodestruir. Bancada de potência que não resolve o calor não é bancada, é experiência única."
      },
      tanque: {
        bancada: {
          titulo: "O tamanho do modelo", conceito: "Semelhança e escala do modelo", quando: "depois", aviso: "Navio do exemplo da Aula 02: 120 m a 10 m/s. O limite do carro é suposto.", refs: ["Aula 02"],
          etapas: [
            { tipo: "regua", varia: { instrucao: "Outro tanque tem um carro que chega a 2,5 m/s. Qual é o maior modelo possível?", pista: "a velocidade do modelo é 10 dividido pela raiz da escala.", aceita: [16, 16], alvo: 16, linha: [2.5, "limite do carro"], antes: "O modelo é grande demais: o carro não alcança a velocidade.", depois: "Cabe, mas dá para ter um modelo maior.", certo: "1 para 16: modelo de 7,5 m. Um quarto a mais de velocidade deu 56% a mais de modelo." }, instrucao: "O carro do tanque só chega a 2,0 m/s. As ondas do modelo precisam imitar as do navio. Qual é o maior modelo possível?",
              pista: "a velocidade do modelo é a do navio dividida pela raiz da escala. Número menor, modelo maior.", rotulo: "Escala, 1 para", un: "", min: 10, max: 60, passo: 1, inicio: 50, casas: 0, aceita: [25, 25], alvo: 25,
              leitura: function (e) { return "1 para " + w.Bancada.num(e) + " → modelo de " + w.Bancada.num(120 / e, 1) + " m, a " + w.Bancada.num(10 / Math.sqrt(e), 2) + " m/s"; },
              desenhar: function (e) { return w.Bancada.grafico({ x: [10, 60], y: [0, 4], mx: [10, 20, 30, 40, 50, 60], my: [0, 1, 2, 3, 4], ex: "escala, 1 para", ey: "velocidade do modelo (m/s)",
                f: function (v) { return 10 / Math.sqrt(v); }, v: e, linhas: [{ y: 2, t: "limite do carro" }], alt: "Velocidade do modelo por escala", leitura: this.leitura(e) }); },
              retorno: function (e) { return e < 25 ? "O modelo é grande demais: o carro não alcança a velocidade." : "Cabe, mas dá para ter um modelo maior."; },
              certo: function () { return "1 para 25: modelo de 4,8 m a 2,0 m/s. É a semelhança de Froude, a das ondas."; } },
            { tipo: "escolher", instrucao: "Para imitar também o atrito da água, o mesmo modelo teria de andar a 250 m/s. O que se faz?",
              pista: "as duas exigências não cabem no mesmo ensaio.",
              opcoes: [
                { t: "Usa-se a média das duas velocidades", retorno: "Aí o ensaio não imita nem as ondas nem o atrito." },
                { t: "Ensaia-se pelas ondas e calcula-se o atrito à parte", certo: true, retorno: "Isso. O modelo reproduz as ondas, e a correção do atrito entra no relatório." },
                { t: "Desiste-se do modelo e ensaia-se o navio", retorno: "Ensaiar o navio custa caro e vem tarde. O modelo serve, se a limitação for declarada." }
              ] }
          ],
          registro: function () { return "Modelo 1 para 25, a 2,0 m/s, imita as ondas. O atrito da água é calculado à parte, e isso se declara."; }
        },
        ev: "tanque",
        falas: ["Do outro lado do galpão, o tanque coberto: duzentos e cinquenta pés de comprimento, trinta e três de largura, dez de profundidade, com trilhos por cima e um carro que corre puxando o modelo.",
                "É a bancada que já existe e que já é respeitada: ela diz quanta potência o CASCO pede para andar a tal velocidade.",
                "E, ao lado dela, a outra metade da conta ainda não existia: quanta potência a máquina de fato ENTREGA ao eixo."],
        prof: "Guarde a simetria, porque é ela que ganha a última objeção: um tanque que mede a demanda e um freio que mede a entrega. Com os dois, o projeto do navio vira conta; com um só, vira suposição sobre o outro."
      },
      nell: {
        falas: [{ q: "nell", t: "Eu desenho as linhas do casco. O número que me chega da máquina é sempre um só, redondo, e vem com uma tranquilidade que eu nunca entendi." },
                { q: "nell", t: "Quando o navio sai mais lento do que o desenho previa, a discussão é entre o meu casco e a máquina deles. Sem medida no eixo, essa discussão não tem como terminar." }]
      },
      prudence: {
        falas: [{ q: "prudence", t: "Aqui no tanque a gente reboca modelo desde antes de eu entrar. Aprendi cedo que medida boa é a que se afere: o carro tem velocidade conferida e o dinamômetro de reboque tem peso conferido." },
                { q: "prudence", t: "Por isso me incomoda que a potência da máquina seja um desconto. A gente afere tudo aqui dentro e depois entrega o resultado para ser somado a um palpite." }]
      },
      desconto: {
        ev: "desconto",
        falas: ["Sobre a mesa do escritório, a folha de recebimento, com a conta que decide o pagamento ao construtor.",
                "Linha um: potência indicada, tirada do diagrama. Linha dois: desconto de perdas por atrito, uma porcentagem. Linha três: potência no eixo, que é a diferença.",
                "A porcentagem é a mesma para máquina grande e pequena, nova e gasta, bem e mal alinhada. Ninguém no escritório sabe dizer de onde ela veio."],
        prof: "Aí está o elo mais fraco da cadeia, e ele é uma CONSTANTE HERDADA: um número sem origem, que ninguém mediu e todo mundo usa, sentado entre o que se mede e o que se compra. É irmão do coeficiente do capítulo 2. Constante herdada não erra devagar: erra sempre para o mesmo lado."
      }
    },

    decisor: { npc: "pargeter", elenco: "pargeter", cargo: "oficial do Almirantado" },
    gate: {
      incompleto: "O senhor traz {n} de {total} anotações e quer mudar a forma como a Marinha recebe máquina? Volte quando tiver percorrido o galpão inteiro, inclusive o tanque.",
      pedeLaudo: "Seis. Muito bem, o senhor olhou o tanque também, o que ninguém faz. Antes do pedido, organize: o que esse aparelho MEDE, onde ele MENTE e o que o VALIDA. Se o senhor me esconder o 'mente', eu descubro sozinho depois e o senhor perde a comissão.",
      posLaudo: "Então nem o freio mede tudo: o que se perde depois dele continua fora. É a primeira vez que alguém me diz um limite antes de eu perguntar. Continue."
    },
    laudo: {
      retornos: {
        modo: { 1: "Isso é o indicador, dentro do cilindro. O contrato pede a potência no eixo.", 2: "A água leva o calor. A conta sai da força no braço." },
        mecanismo: { 0: "Enche-se mais ou menos a carcaça para acertar a carga. O limite é o lugar da medida.", 2: "Os pesos são aferidos e a carcaça é segurada. A dúvida é o que fica depois do freio." },
        causa: { 0: "Ninguém sabe de onde veio a porcentagem. Falta de reclamação não é medida.", 2: "A média mede melhor o cilindro. Continua sem dizer o que chega ao eixo." }
      },
      modo: ["O torque no eixo, pela força que segura a carcaça vezes o braço, e com a rotação, a potência entregue ao eixo",
             "A pressão do vapor dentro do cilindro ao longo do curso do pistão, registrada a lápis pelo indicador preso à máquina",
             "A temperatura da água de descarga do freio, que diz quanta potência foi absorvida e dissipada em calor"],
      mecanismo: ["A água esquenta ao longo da prova e por isso o freio absorve menos no fim do ensaio do que absorvia no começo dele",
                  "O freio mede o que passa pelo eixo NO PONTO em que está montado: o que se perde depois dele fica fora",
                  "Os pesos da bandeja balançam com a vibração da máquina e a leitura oscila demais para ser confiável"],
      causa: ["Manter o desconto convencionado, que já foi usado em centenas de recebimentos sem uma única reclamação registrada",
              "Aferir braço e pesos com padrão conhecido e medir na mesma máquina o indicado e o entregue",
              "Aumentar o número de diagramas do indicador tirados em cada prova e trabalhar com a média deles"],
      corretas: { modo: 0, mecanismo: 1, causa: 1 }
    },

    objecoes: [
      { texto: "A potência indicada é medida há décadas, com instrumento aceito pela profissão inteira e por esta Marinha. O senhor quer trocar uma medida consagrada por uma carcaça cheia de água.",
        errado: "Não ataque o indicador, que é bom. Mostre a que pergunta ele responde, e mostre o que está entre a resposta dele e o contrato.",
        respostas: [
          { ev: "indicador", ganho: 20,
            reacao: "Dentro do cilindro. Sim. Eu nunca tinha dito essa frase em voz alta, e ela muda o assunto da conversa." },
          { ev: "desconto", ganho: 15,
            reacao: "E entre o cilindro e o eixo eu ponho uma porcentagem que ninguém sabe de onde veio. Isso está na minha própria folha, com a minha rubrica." }
        ] },
      { texto: "Uma carcaça cheia de água absorvendo a potência de uma máquina de navio, dentro de um galpão? Isso ferve, arrebenta ou derrete, e leva o galpão junto.",
        errado: "A objeção é sobre a absorção, e ela é técnica e séria. Responda com o princípio e com o que a água faz de melhor.",
        respostas: [
          { ev: "freio", ganho: 15,
            reacao: "A carcaça montada em mancais, podendo girar e sendo segurada... eu tinha entendido aquilo como um freio parafusado. É outra coisa." },
          { ev: "agua", ganho: 20,
            reacao: "E a água sai morna levando o que absorveu, e o enchimento regula quanto se freia. Freio de sapata em máquina grande eu já vi virar fumaça. Continue." }
        ] },
      { texto: "E o que eu faço com um número de eixo? O contrato do estaleiro é escrito em potência indicada, e o construtor tem advogado. O senhor me traz um número que não está em contrato nenhum.",
        errado: "Essa é a objeção que decide o capítulo. Mostre que o número novo é aferível com padrões elementares, e mostre que ele completa uma conta que já está pela metade.",
        respostas: [
          { ev: "braco", ganho: 20,
            reacao: "Um comprimento e uma massa, ambos aferíveis em qualquer casa de pesos e medidas. Advogado nenhum discute um peso certificado, capitão que fala é eu." },
          { ev: "tanque", ganho: 15,
            reacao: "E o tanque já me diz o que o casco pede. Se eu passar a saber o que a máquina entrega, eu paro de comprar navio no escuro. Escreva o pedido: eu levo ao Almirantado." }
        ] }
    ],

    vitoria: {
      alternativa: "Pargeter leva ao Almirantado um pedido em duas linhas: encomendar o aparelho e mudar a folha de recebimento. A potência no eixo passa a ser MEDIDA na prova, com braço e pesos aferidos, e a porcentagem convencionada de atrito deixa de ser o elo entre a medida e o pagamento: ela vira o que sempre deveria ter sido, a diferença entre dois números medidos na mesma máquina. E o estaleiro passa a fechar a conta do navio pelos dois lados, com o tanque dizendo o que o casco pede e o freio dizendo o que a máquina entrega.",
      real: "Na nossa linha do tempo foi assim mesmo, e o autor é William Froude, em Torquay. Em 1877 o Almirantado o encarregou de produzir uma máquina capaz de ABSORVER e MEDIR a potência de grandes máquinas navais, e ele inventou e construiu o primeiro freio de água do mundo, o dinamômetro hidráulico: um rotor dentro de uma carcaça com água, com a carcaça montada em mancais e segurada por um braço com pesos, de modo que o torque de reação é lido diretamente. Apresentou a memória em 1877, em Bristol, à Institution of Mechanical Engineers, com o título Sobre um novo dinamômetro para medir a potência entregue aos hélices de grandes navios. A primeira aplicação prática veio em 1880, nas máquinas do HMS Conqueror, e o que ela mostrou é exatamente o que este capítulo argumenta: as perdas por atrito eram muito grandes, ou seja, o desconto convencionado estava errado. Nas provas chegaram a ser indicados 2500 cavalos, e o aparelho registraria até 4000 cavalos a 120 rotações. Ao lado, no mesmo estabelecimento, ficava o tanque de modelos coberto de Froude, com 250 pés de comprimento, 33 de largura e 10 de profundidade. O freio de água virou a maneira padrão de medir potência de eixo, e continua sendo o princípio de bancada de motor até hoje.",
      refs: ["FROUDE, W. (1877), On a new dynamometer for measuring the power delivered to the screws of large ships, Proc. Institution of Mechanical Engineers",
             "Grace's Guide, verbete William Froude (documentação histórica do aparelho, do HMS Conqueror e do tanque de Torquay)",
             "Referências da Aula 08 do pack"]
    },
    derrota: {
      real: "LINHA ALTERNATIVA: Pargeter arquiva o pedido e a folha de recebimento continua como está. A Marinha segue comprando potência de eixo por subtração, com uma porcentagem que ninguém mediu, e o construtor segue entregando máquinas cuja perda real ninguém conhece. Quando o navio sai mais lento do que o projeto previa, a discussão entre o casco e a máquina não tem como terminar, porque falta o número do meio. O tanque de modelos continua medindo com rigor a metade da conta que ele alcança, e a outra metade continua sendo convenção. O QUE DE FATO ACONTECEU: o aparelho foi construído. Em 1877 o Almirantado encarregou William Froude, em Torquay, de produzir uma máquina capaz de absorver e medir a potência de grandes máquinas navais, e ele criou o primeiro freio de água, com o torque de reação da carcaça lido por braço e pesos. Apresentou a memória em 1877 à Institution of Mechanical Engineers, em Bristol. Na primeira aplicação prática, em 1880, nas máquinas do HMS Conqueror, as perdas por atrito se mostraram muito grandes, com até 2500 cavalos indicados nas provas. Você sabia, e saber não bastou: conhecimento só evita dado errado quando vira decisão de quem decide.",
      refs: ["FROUDE, W. (1877), Proc. Institution of Mechanical Engineers",
             "Grace's Guide, verbete William Froude"],
      dica: "Pargeter não é burocrata teimoso: o contrato dele é escrito em potência indicada e o construtor tem advogado. Cada objeção tem duas evidências. Contra 'o indicador é consagrado', a pergunta que ele responde e a porcentagem da folha; contra 'a água ferve', o princípio do freio e o que a água resolve; contra 'não está em contrato', a aferição por comprimento e massa e o tanque que já mede a outra metade."
    }
  });
})(window);
