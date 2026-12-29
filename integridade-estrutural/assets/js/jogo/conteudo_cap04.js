/* ============================================================
   Chrono Prognóstico — conteudo_cap04.js
   Capítulo 4 (Aula 04): centro de controle de uma transportadora de
   gás, setembro de 2010, na véspera da ruptura em San Bruno. Missão:
   convencer a operação a não elevar a pressão e a provar o trecho
   antes, porque o cadastro não descreve o tubo que está no chão.
   NPCs fictícios representativos; epílogo factual (refs Aula 04).
   ============================================================ */
(function (w) {
  "use strict";

  var HOLT = { sprite: "fig_holt", corpo: "A", pele: 0, cabelo: { estilo: 5, cor: 4 }, mobilidade: "pe", roupa: "terno", oculos: true };
  var CLEO = { sprite: "fig_cleo", corpo: "B", pele: 4, cabelo: { estilo: 3, cor: 0 }, mobilidade: "pe", roupa: "jaleco" };
  var BENI = { sprite: "fig_beni", corpo: "A", pele: 2, cabelo: { estilo: 2, cor: 1 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var SUE = { sprite: "fig_sue", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 2 }, mobilidade: "pe", roupa: "uniforme" };

  /* Barlow da Aula 04: P = 2·S·t·F/D, com S = 42.000 psi, F = 0,50 e D = 30 pol; t em pol, P em psi */
  function barlow(t) { return 2 * 42000 * t * 0.5 / 30; }

  w.Capitulo.montar({
    id: "cap04", aula: 4,
    titulo: "Capítulo 4: o tubo que o cadastro não conhecia",
    epoca: "Centro de controle de gás · Califórnia · setembro de 2010",
    conceitoChave: "END volumétricos e rastreabilidade: o registro é item de integridade",
    viagem: { ano: 2010, lugar: "SAN BRUNO, CALIFÓRNIA", detalhe: "setembro · manobra elétrica prevista, pressão subindo na linha" },
    kit: "Ficha de rastreabilidade de material",
    cartao: {
      titulo: "CENTRO DE CONTROLE DA TRANSPORTADORA",
      sub: "setembro de 2010 · linha de 30 polegadas sob área residencial",
      texto: "Uma linha de transmissão de gás de 30 polegadas atravessa um bairro residencial. O " +
             "cadastro diz que o trecho é de tubo sem costura, instalado em 1956, e por isso o " +
             "programa de integridade nunca procurou defeito de solda longitudinal ali. Uma manobra " +
             "na estação vai elevar a pressão da linha ao valor mais alto já registrado naquele " +
             "ponto. Você tem hoje.",
      botao: "Entrar em 2010 ▶"
    },
    elenco: {
      holt: { nome: "Holt", tag: "gerência de operações da malha", av: HOLT },
      cleo: { nome: "Cleo", tag: "engenharia de integridade de dutos", av: CLEO },
      beni: { nome: "Beni", tag: "manutenção de campo", av: BENI },
      sue: { nome: "Sue", tag: "despacho e pressão de linha", av: SUE }
    },
    chegada: [
      "Sala de controle, telas com pressões, e uma equipe competente executando um programa de integridade que existe, tem orçamento e tem procedimento.",
      "Sete evidências. A tese aqui não é sobre um ensaio: é sobre um campo de banco de dados. O programa procura o que o cadastro descreve, e o cadastro está errado desde 1998."
    ],

    ev: {
      cadastro: { nome: "O cadastro diz sem costura", conceito: "O registro define o escopo",
        texto: "A ficha do trecho, digitada em 1998 a partir de uma planilha de 1977, informa tubo sem costura. Ninguém procura solda longitudinal em tubo que, segundo o registro, não tem solda longitudinal. O escopo do programa de integridade é definido por esse campo." },
      pedacos: { nome: "O trecho é feito de pedaços curtos soldados", conceito: "O que está no chão",
        texto: "Fotografias de obra e um croqui antigo mostram que aquele segmento foi montado com pedaços curtos, emendados entre si, cada um com solda longitudinal. Não é um tubo contínuo sem costura: é uma colcha de retalhos de 1956, com cordões feitos em campo." },
      penetracao: { nome: "A penetração das soldas medida", conceito: "Defeito planar de origem",
        texto: "Num dos pedaços recuperados de um reparo anterior, os cordões externo e interno da solda longitudinal penetram 0,073 e 0,072 polegada. Somados, cobrem menos de 40% da espessura da parede. O restante é uma falta de fusão contínua, ou seja, um defeito planar que atravessa quase todo o corpo da junta. Pela conta da Aula 04, do eco à pressão (Barlow): com S = 42.000 psi, F = 0,50, diâmetro de 30 pol e só a espessura que de fato está soldada, 0,073 + 0,072 = 0,145 pol, a costura sustenta cerca de 203 psi. A linha opera a até 400 psig." },
      radiografia: { nome: "O filme não vê a falta de fusão", conceito: "O método se escolhe pelo defeito",
        texto: "O procedimento de ensaio do programa prevê radiografia nas soldas que ele conhece. Apontada para uma solda longitudinal com falta de fusão, ela quase não vê nada: o defeito são duas faces quase encostadas, com abertura mínima, e quase não muda a absorção. Na escala didática da Aula 04, a radiografia enxerga esse defeito com nota 3 de 10, e o ultrassom angular, com 9. Ensaio sem achado só vale para o defeito que o método vê." },
      material: { nome: "O aço não é o grau registrado", conceito: "Rastreabilidade de material",
        texto: "Ensaios em amostras de outros pedaços do mesmo lote mostram falta de fusão, porosidade e mordedura, e o aço de vários deles não atende ao grau que consta do registro. A tensão admissível usada na conta de pressão vem justamente desse grau." },
      teste: { nome: "A isenção de teste de pressão", conceito: "A prova que nunca foi feita",
        texto: "A linha nunca passou por teste hidrostático porque a regulamentação isentou os dutos existentes na época em que o requisito foi criado. Um teste de pressão teria carregado a junta acima da condição de operação, em condição controlada, e provavelmente teria revelado os defeitos." },
      manobra: { nome: "A manobra que sobe a pressão", conceito: "Demanda máxima programada",
        texto: "Um trabalho elétrico na estação vai obrigar uma manobra de operação que eleva a pressão na linha. O valor previsto para o ponto crítico é o mais alto já confirmado ali, e continua abaixo da pressão máxima admissível de operação registrada, que por sua vez foi calculada com o grau de aço do cadastro." }
    },

    mapaA: {
      sala: "cap04_a",
      linhas: [
        "eeeeeeeeeeeeeeeeeeeeeeee",
        "e..qq......cc......cc..e",
        "e......................e",
        "e..DDDDDDDDDDDDDDDD....e",
        "e..DDDDDDDDDDDDDDDD....e",
        "e......................e",
        "e..mm....mm....mm..gg..e",
        "e......................e",
        "e....................p.e",
        "eeeeeeeeeeeeeeeeeeeeeeee"
      ],
      legenda: {
        ".": { tile: "piso_epoxi" }, e: { tile: "parede", solido: true },
        D: { tile: "casco", solido: true }, m: { tile: "mesa", solido: true },
        q: { tile: "quadro", solido: true }, c: { tile: "console", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "🎛️ Centro de controle e pátio de tubos · set/2010",
      luz: { cor: "#cfe0ef", alpha: 0.11 },
      pontos: [
        { x: 3, y: 1, id: "cadastro", rotulo: "Terminal do cadastro" },
        { x: 8, y: 3, id: "pedacos", rotulo: "Croqui de obra de 1956" },
        { x: 16, y: 4, id: "penetracao", rotulo: "Pedaço recuperado de reparo" },
        { x: 19, y: 1, id: "manobra", rotulo: "Programação da manobra" },
        { x: 19, y: 6, id: "radiografia", rotulo: "Procedimento de ensaio do programa" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Sala da gerência" }
      ],
      npcs: [
        { x: 4, y: 5, id: "cleo", nome: "Cleo", avatar: CLEO, dir: 0 },
        { x: 10, y: 5, id: "beni", nome: "Beni", avatar: BENI, dir: 0 },
        { x: 15, y: 5, id: "sue", nome: "Sue", avatar: SUE, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap04_b",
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
      local: "🏛️ Sala da gerência de operações",
      luz: { cor: "#ffe4bd", alpha: 0.09 },
      pontos: [{ x: 6, y: 5, id: "porta_controle", rotulo: "Voltar ao centro de controle" }],
      npcs: [{ x: 4, y: 2, id: "holt", nome: "Holt", avatar: HOLT, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_controle: "A" },

    achados: {
      cadastro: {
        ev: "cadastro",
        falas: ["No terminal, a ficha do trecho: diâmetro 30 polegadas, ano 1956, tipo de costura: sem costura.",
                "No rodapé do registro, a origem do dado: digitação de 1998, a partir de uma planilha de 1977. Ninguém sabe dizer de onde a planilha tirou."],
        prof: "Este é o elo mais fraco do capítulo, e não é um ensaio: é um campo de banco de dados. O programa de integridade procura o que o cadastro descreve, então um erro aqui apaga um mecanismo inteiro do escopo."
      },
      pedacos: {
        ev: "pedacos",
        falas: ["No croqui de obra de 1956, o segmento aparece montado com pedaços curtos, emendados um no outro.",
                "Cada pedaço tem solda longitudinal, feita em campo. Não é tubo contínuo sem costura: é uma colcha de retalhos."],
        prof: "O que está no chão e o que está no cadastro são duas coisas diferentes, e a diferença é justamente o mecanismo que ninguém procurou."
      },
      penetracao: {
        ev: "penetracao",
        bancada: {
          titulo: "Quanto a costura aguenta", conceito: "Penetração da solda e resistência",
          aviso: "Conta de Barlow da Aula 04 com a espessura soldada. É uma triagem, não uma avaliação de trinca.",
          refs: ["Aula 04"],
          etapas: [
            { tipo: "prever", instrucao: "Com a parede inteira, 0,375 pol, a conta dá 525 psi. Só 0,145 pol está soldada, e a linha opera a até 400 psig. A mesma conta, para a costura, dá cerca de:",
              depois: "Previsão guardada. Agora a régua.",
              opcoes: [{ t: "500 psi", volta: "Só trabalha a parte soldada: 0,145 de 0,375 pol." }, { t: "400 psi", volta: "400 é a pressão de operação, e não o que a costura sustenta na conta." }, { t: "200 psi", certo: true }] },
            { tipo: "regua", varia: { instrucao: "E se a linha operasse a 300 psi? Qual é a menor espessura soldada, na régua, que chega lá?", pista: "a conta é proporcional: ache a reta na linha dos 300.", aceita: [0.214, 0.216], alvo: 0.215, linha: [300, "operação: 300"], antes: "Com essa solda a costura não chega a 300. Aumente.", depois: "Já passa de 300 com folga. Volte até a linha.", certo: "Cerca de 0,215 pol. A costura real tem 0,145: baixar a pressão para 300 ainda não bastaria." }, instrucao: "Qual é a menor espessura soldada, na régua, que faz a conta chegar aos 400 psig?",
              rotulo: "Espessura soldada", un: "pol", min: 0.1, max: 0.375, passo: 0.005, inicio: 0.145, casas: 3, aceita: [0.289, 0.291], alvo: 0.29,
              pista: "a conta é proporcional: procure onde a reta encontra a linha dos 400.",
              leitura: function (t) { return w.Bancada.num(t, 3) + " pol soldada → " + w.Bancada.num(barlow(t)) + " psi"; },
              desenhar: function (t) {
                return w.Bancada.grafico({ x: [0.1, 0.4], y: [0, 600], mx: [0.1, 0.2, 0.3, 0.4], my: [0, 200, 400, 600], cx: 1, ex: "espessura soldada (pol)", ey: "pressão (psi)",
                  f: barlow, v: t, linhas: [{ y: 400, t: "operação: até 400" }], alt: "Pressão sustentada contra a espessura soldada, uma reta", leitura: this.leitura(t) });
              },
              retorno: function (t) { return t < 0.289 ? "Com essa solda a costura não chega a 400. Aumente." : "Já passa de 400 com folga. Volte até a linha."; },
              certo: function (t, r) { return "Seriam cerca de 0,29 pol, o dobro do que existe. Com 0,145 pol, a conta dá 203 psi: metade da pressão de operação."; } }
          ],
          registro: function () { return "Com 0,145 pol soldada, 203 psi. A operação pediria o dobro de solda. A margem do painel não existe na costura."; }
        },
        falas: ["Num pedaço guardado de um reparo antigo, o corte metalográfico mostra os dois cordões da solda longitudinal.",
                "Externo: 0,073 polegada. Interno: 0,072. Somados, menos de 40% da espessura. O resto da junta é falta de fusão, contínua, ao longo do cordão."],
        prof: "Um defeito planar ocupando a maior parte da espessura, numa junta que carrega tensão de aro. Isso não é uma imperfeição: é uma trinca instalada de fábrica, esperando pressão suficiente."
      },
      radiografia: {
        ev: "radiografia",
        bancada: {
          titulo: "O que o filme limpo garante", conceito: "Escolha do ensaio para cada defeito",
          aviso: "Solda de teste do procedimento, e não a linha.",
          refs: ["Aula 04"],
          etapas: [
            { tipo: "escolher", instrucao: "O procedimento só prevê radiografia, e o filme desta solda saiu limpo. O que isso garante?",
              pista: "todo ensaio responde só pelo que ele consegue mostrar.",
              opcoes: [
                { t: "Que a solda aguenta a pressão de operação", retorno: "O filme não mede resistência. Quem prova a junta sob carga é o teste de pressão." },
                { t: "Que não há falta de fusão", retorno: "Esta é uma solda de teste, e a falta de fusão foi feita de propósito. Ela está ali, e o filme não a mostra." },
                { t: "Que nada apareceu do que este ensaio consegue mostrar", certo: true, retorno: "Isso. Filme limpo vale para o que o método enxerga. Sobre o resto, ele não diz nada." }
              ] },
            { tipo: "escolher", instrucao: "Em outra radiografia, um poro aparece nítido. Por que uma falta de fusão, com as faces quase encostadas, pode sumir?",
              pista: "o filme escurece onde faltou metal no caminho do raio.",
              opcoes: [
                { t: "Porque ela quase não tira metal do caminho", certo: true, retorno: "Isso. O poro tem volume. A falta de fusão são duas faces que não se uniram, com uma abertura mínima entre elas." },
                { t: "Porque ela fica fundo demais na parede", retorno: "O raio atravessa a parede toda. A profundidade não a esconde." },
                { t: "Porque ela é menor que um poro", retorno: "Ela pode ser contínua ao longo de todo o cordão. Área grande, abertura mínima." }
              ] },
            { tipo: "escolher", instrucao: "Que ensaio você pediria para procurar esse defeito?",
              pista: "que onda volta quando encontra uma face?",
              opcoes: [
                { t: "Radiografia com mais tempo de exposição", retorno: "Mais exposição escurece o filme inteiro. O contraste continua mínimo." },
                { t: "Ultrassom angular", certo: true, retorno: "Isso. Com o ângulo certo, o som bate na face do defeito e volta. Na escala da aula, nota 9; a radiografia, 3." },
                { t: "Inspeção visual do cordão", retorno: "O defeito está dentro da parede. O cordão pode estar perfeito por fora." }
              ] }
          ],
          registro: function () { return "Filme limpo só vale para o que a radiografia mostra. Para falta de fusão, peço ultrassom angular, e teste de pressão para provar a junta."; }
        },
        falas: ["Na bancada de ensaios, o procedimento do programa de integridade: radiografia nas soldas registradas, com filmes de referência.",
                "Num filme de treinamento, uma solda de teste com falta de fusão vertical. O filme está limpo: as faces estão quase encostadas, e falta pouco metal no caminho do raio."],
        prof: "Método se escolhe pelo defeito e pela orientação dele, e não pelo hábito. Uma radiografia sem achado diz que não há o que a radiografia vê. Para falta de fusão vertical, quem vê é o ultrassom angular, e quem prova a junta é o teste de pressão."
      },
      cleo: {
        ev: "material",
        falas: [{ q: "cleo", t: "Eu mandei ensaiar amostras de pedaços do mesmo lote, guardadas de reparos. Vieram falta de fusão, porosidade e mordedura." },
                { q: "cleo", t: "E tem coisa pior: o aço de vários deles não atende ao grau que está no registro. A tensão admissível que eu uso na conta de pressão vem daquele grau." },
                { q: "cleo", t: "Eu levantei isso e me disseram que amostra de reparo não representa a linha. Pode ser. Mas então o que representa?" }],
        prof: "Ela acabou de puxar o fio inteiro. Se o grau do aço está errado, a pressão máxima admissível calculada com ele está errada, e todas as decisões de operação penduradas nela também."
      },
      beni: {
        ev: "teste",
        falas: [{ q: "beni", t: "Essa linha nunca foi testada com água. Nenhuma das antigas foi: quando o requisito veio, as existentes ficaram isentas." },
                { q: "beni", t: "Testar dá trabalho, tira a linha de serviço e custa. Mas eu já vi teste reprovar trecho que estava bonito por fora." }],
        prof: "Teste de pressão é prova, e substitui a informação que o registro não tem. Onde o cadastro é duvidoso, ele deixa de ser uma boa prática e passa a ser a única maneira honesta de sustentar a pressão de operação."
      },
      sue: {
        falas: [{ q: "sue", t: "A manobra é amanhã. Trabalho elétrico na estação, e a pressão vai subir na linha por causa do arranjo de compressores." },
                { q: "sue", t: "O valor previsto continua abaixo da pressão máxima admissível registrada. Pelo procedimento, eu não preciso de autorização nenhuma." }]
      },
      manobra: {
        ev: "manobra",
        falas: ["Na programação da manobra, o valor previsto para o ponto crítico é o mais alto já confirmado naquele local.",
                "Continua abaixo da pressão máxima admissível de operação. Que foi calculada com o grau de aço que consta do cadastro."],
        prof: "Repare no círculo: a manobra é autorizada porque respeita um limite que foi calculado com um dado que ninguém verificou. O procedimento está sendo cumprido à risca e ainda assim aponta para o lugar errado."
      }
    },

    decisor: { npc: "holt", elenco: "holt", cargo: "gerência de operações da malha" },
    gate: {
      incompleto: "Você quer que eu cancele uma manobra programada com {n} de {total} observações? Volte com o caso fechado.",
      pedeLaudo: "A espinha primeiro: o que ameaça a linha, o que revelaria isso a tempo, e o que se faz com a informação. Sem isso não há conversa.",
      posLaudo: "Defeito de solda longitudinal num tubo que o cadastro diz não ter solda, teste de pressão, e não subir. Continue. E a manobra tem data marcada."
    },
    laudo: {
      dano: ["Corrosão externa sob revestimento descolado, com perda de espessura progressiva",
             "Defeito planar de fabricação na solda longitudinal de 1956, com falta de fusão em mais de 60% da parede, crescendo até o tamanho crítico",
             "Fadiga por ciclos de pressão da operação diária da malha"],
      deteccao: ["Inspeção externa por escavação, procurando corrosão no revestimento",
                 "Teste hidrostático do trecho, que carrega a junta acima da operação em condição controlada",
                 "Patrulha aérea da faixa de servidão"],
      decisao: ["Executar a manobra normalmente, já que a pressão prevista respeita o limite registrado",
                "Executar a manobra com monitoramento reforçado de pressão",
                "Suspender a elevação de pressão, verificar o registro do material e provar o trecho antes de qualquer aumento"],
      corretas: { dano: 1, deteccao: 1, decisao: 2 }
    },

    objecoes: [
      { texto: "O nosso programa de integridade é auditado e cumpre a regulamentação. Você está dizendo que ele é fachada?",
        errado: "O programa está sendo executado corretamente sobre uma descrição errada do ativo. Que evidências mostram isso?",
        respostas: [
          { ev: "cadastro", ganho: 25, reacao: "Sem costura, digitado em 1998 a partir de uma planilha de 1977. Eu nunca perguntei de onde vinha esse campo." },
          { ev: "pedacos", ganho: 25, reacao: "E o croqui de obra mostra pedaços curtos soldados. Então o que eu tenho no chão não é o que eu tenho na tela. Continue." }
        ] },
      { texto: "A pressão prevista está abaixo da máxima admissível de operação. Existe margem, e ela é a margem que a norma manda respeitar.",
        errado: "Ele está confiando num limite calculado com um dado não verificado. Que evidências derrubam o limite?",
        respostas: [
          { ev: "material", ganho: 30, reacao: "Se o grau do aço não é o registrado, a tensão admissível que eu usei está errada e a pressão máxima admissível também. Isso é sério." },
          { ev: "manobra", ganho: 20, reacao: "E é o valor mais alto já confirmado naquele ponto. Ou seja, é a primeira vez que a junta vai ver essa carga. Prossiga." }
        ] },
      { texto: "Nunca tivemos incidente nesse trecho em mais de cinquenta anos. Isso não conta nada?",
        errado: "Cinquenta anos sem incidente contam pouco quando a junta nunca foi provada acima da operação. Que evidências fecham isso?",
        respostas: [
          { ev: "penetracao", ganho: 25, reacao: "Menos de 40% da espessura soldada, e o resto falta de fusão contínua. Isso está no chão desde 1956." },
          { ev: "radiografia", ganho: 15, reacao: "E se alguém tivesse procurado essa costura com a radiografia de rotina, o filme sairia limpo do mesmo jeito. Prossiga." },
          { ev: "teste", ganho: 25, reacao: "E nunca houve teste hidrostático por causa da isenção das linhas existentes. Está bem: a manobra não sai." }
        ] }
    ],

    vitoria: {
      alternativa: "Holt suspende a elevação de pressão e manda tratar o registro como suspeito até prova em contrário. O trecho é isolado, escavado em pontos escolhidos pelo croqui de obra e submetido a teste hidrostático: a junta rompe na prova, com água, num sábado de manhã, sem ninguém por perto. O segmento inteiro é substituído, o cadastro da malha passa por verificação com documento de origem e a isenção de teste para linhas antigas cai por decisão da própria empresa.",
      real: "Em 9 de setembro de 2010, por volta das 18h11, um trecho de gasoduto de 30 polegadas rompeu em San Bruno, na Califórnia. O gás se incendiou: oito pessoas morreram, muitas ficaram feridas, 38 casas foram destruídas e 70 danificadas. O trecho era montado com pedaços curtos com solda longitudinal, e no pedaço onde a ruptura começou os cordões externo e interno penetravam 0,073 e 0,072 polegada, juntos menos de 40% da parede. Outros pedaços tinham falta de fusão, porosidade e mordedura, e o aço de quatro deles não atendia ao grau registrado. A pressão máxima admissível de operação era de 400 psig e, no dia, a pressão no ponto de ruptura chegou a 386 psig, o valor mais alto já confirmado naquele local. A causa provável reuniu garantia e controle de qualidade inadequados em 1956 e um programa de gestão de integridade que não detectou nem removeu o trecho; contribuíram as isenções de teste de pressão para dutos existentes.",
      refs: ["NTSB, relatório do acidente de San Bruno (2011)",
             "Referências da Aula 04 do pack"]
    },
    derrota: {
      real: "Holt agradece, pede um estudo para a próxima revisão do programa e a manobra acontece. Em 9 de setembro de 2010 a linha rompe em San Bruno: oito mortos, 38 casas destruídas e 70 danificadas. A junta que abriu tinha menos de 40% da parede efetivamente soldada, o cadastro dizia tubo sem costura e a linha nunca havia sido testada com pressão por causa da isenção das linhas existentes. A evidência estava toda na sala; faltou entrar na ordem certa.",
      refs: ["NTSB, relatório do acidente de San Bruno (2011)", "Referências da Aula 04 do pack"],
      dica: "Contra a defesa do programa auditado, mostre o campo do cadastro e o croqui de obra. Contra a margem de pressão, mostre que o grau do aço não confere. Contra os cinquenta anos sem incidente, mostre a penetração das soldas, o método que não vê a falta de fusão e a isenção de teste."
    }
  });
})(window);
