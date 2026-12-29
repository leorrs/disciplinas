/* ============================================================
   Chrono Prognóstico — conteudo_cap14.js
   Capítulo 14 (Aula 14): uma ponte de vigas segmentadas pós-
   tensionadas no País de Gales, na véspera da queda de 4 de
   dezembro de 1985. Missão: não deixar o vão ser liberado pela
   inspeção do intradorso. Último capítulo. NPCs fictícios;
   epílogo factual (Woodward e Williams 1988; Woodward 1989;
   Proverbio e Bonaccorsi 2002; refs Aula 14).
   ============================================================ */
(function (w) {
  "use strict";

  var PRYCE = { sprite: "fig_holt", corpo: "A", pele: 0, cabelo: { estilo: 5, cor: 4 }, mobilidade: "pe", roupa: "terno", oculos: true };
  var GWEN = { sprite: "fig_pat", corpo: "B", pele: 2, cabelo: { estilo: 3, cor: 5 }, mobilidade: "pe", roupa: "uniforme" };
  var DAI = { sprite: "fig_colm", corpo: "A", pele: 1, cabelo: { estilo: 1, cor: 4 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var MEGAN = { sprite: "fig_edna", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 2 }, mobilidade: "pe", roupa: "jaleco", oculos: true };

  /* Aula 14: a iniciação cresce com o quadrado do cobrimento; 50,8 mm → 20,3 anos */
  function iniciacao(c) { return 20.3 * Math.pow(c / 50.8, 2); }

  w.Capitulo.montar({
    id: "cap14", aula: 14,
    titulo: "Capítulo 14: o intradorso limpo",
    epoca: "Vale do rio Afan · País de Gales · dezembro de 1985",
    conceitoChave: "concreto protendido: o que a inspeção vê e o que sustenta a carga",
    viagem: { ano: 1985, lugar: "PAÍS DE GALES", detalhe: "3 de dezembro · inverno, sal na pista e um vão pronto para ser liberado" },
    kit: "Perfil de cloretos (Fick)",
    cartao: {
      titulo: "VÃO SOBRE O RIO AFAN",
      sub: "3 de dezembro de 1985 · a inspeção do intradorso terminou sem anomalias",
      texto: "Uma ponte de vão único, com 32 anos de serviço, feita de vigas de segmentos de concreto " +
             "pré-moldado comprimidos entre si por cabos pós-tensionados. A equipe acabou de olhar a " +
             "face inferior do tabuleiro e não achou mancha, fissura nem flecha. O relatório diz " +
             "\"sem anomalias\" e só falta a assinatura do engenheiro para o vão seguir aberto no inverno. " +
             "Este é o último capítulo. Você tem uma tarde.",
      botao: "Entrar em 1985 ▶"
    },
    elenco: {
      pryce: { nome: "Sr. Pryce", tag: "engenheiro responsável pelas pontes do condado", av: PRYCE },
      gwen: { nome: "Gwen", tag: "inspetora de pontes", av: GWEN },
      dai: { nome: "Dai", tag: "encarregado da turma de inverno", av: DAI },
      megan: { nome: "Megan", tag: "laboratório de materiais do condado", av: MEGAN }
    },
    chegada: [
      "Frio úmido, garoa fina e o caminhão de sal passando na estrada. Embaixo da ponte, o concreto do intradorso está cinza, seco e limpo.",
      "Seis evidências. Ninguém aqui errou a inspeção: a pergunta é o que a inspeção consegue ver. O cabo que segura cada viga passa atrás desta face, e é lá que a decisão se joga."
    ],

    ev: {
      intradorso: { nome: "O intradorso limpo", conceito: "Ausência de sinal não é prova de integridade",
        texto: "As inspeções de rotina alcançam a face inferior do tabuleiro, e ela não mostra mancha de ferrugem, fissura longitudinal, destacamento nem flecha. O relatório conclui \"sem anomalias\". Mas o que a face mostra é o concreto de cobrimento: o cabo protendido passa por dentro da viga, e a condição dele não aparece nesta face." },
      segmentos: { nome: "As vigas segmentadas sem caminho alternativo", conceito: "Redundância e caminho de carga",
        texto: "Cada viga é uma fila de segmentos pré-moldados, comprimidos entre si pelos cabos de protensão longitudinais e travados também na transversal. Na junta entre dois segmentos, o que liga um ao outro é o cabo. Se o aço perde seção ali, a viga não tem outro caminho para levar a carga, e a ponte tem um vão só: não há apoio intermediário que segure o que cair." },
      juntas: { nome: "As juntas e a água com sal de degelo", conceito: "O caminho da água até o aço",
        texto: "Todo inverno a pista recebe sal de degelo. A água que escorre da pista leva cloretos e encontra as juntas transversais entre os segmentos, preenchidas com argamassa. A argamassa de junta é mais permeável que o concreto do segmento, e a água entra por cima, onde ninguém olha, em direção ao cabo." },
      protecao: { nome: "A proteção do cabo na junta", conceito: "Cobrimento, iniciação e o limite do modelo", laudo: "cap14_junta",
        texto: "Pela conta da Aula 14: tᵢ = c² / (4 D [erf⁻¹(1 − Ccrit/Cₛ)]²), com o cobrimento c em metros, a difusividade aparente D = 0,524 × 10⁻¹² m²/s, o teor superficial Cₛ = 11,87 kg/m³ e o teor crítico Ccrit = 0,593 kg/m³ de concreto. Com c = 50,8 mm, a despassivação chega em 20,3 anos; com a metade, 25,4 mm, em 5,1 anos, um quarto do tempo, porque tᵢ cresce com o quadrado do cobrimento. São dados de concreto íntegro, não desta ponte. Na junta o cabo nem tem esse cobrimento: a bainha se interrompe, a água atravessa a argamassa, e a hipótese de difusão pura deixa de valer." },
      tensao: { nome: "O aço sob tensão permanente", conceito: "Aço de alta resistência não avisa",
        texto: "Os fios de protensão são de aço de alta resistência e trabalham tracionados o tempo todo, perto de uma fração grande da sua resistência. Um pite numa região úmida concentra tensão e reduz a seção onde ninguém mede. Quando a seção restante não segura mais a força, o fio rompe sem escoar à vista: não há flecha crescente nem fissura larga antes, como numa viga de concreto armado comum." },
      ensaios: { nome: "O que os ensaios não respondem", conceito: "Ponto cego de cada ensaio",
        texto: "O kit trazido pela Epoch mede o potencial de meia célula, que fala da armadura passiva perto da face, e o cobrimento, e o radar localiza a bainha. Nenhum deles lê a seção do fio dentro da bainha no ponto em que o cabo cruza a junta: a bainha metálica esconde o interior, e um potencial bom nas barras vizinhas não libera o cabo. Só uma inspeção dirigida, abrindo a junta por um acesso planejado sobre o cabo, responde a essa pergunta." }
    },

    mapaA: {
      sala: "cap14_a",
      linhas: [
        "gggggggggggggggggggggggg",
        "g..qq......MM......cc..g",
        "g......................g",
        "g..PPPPPPPPPPPPPPPP....g",
        "g..PPPPPPPPPPPPPPPP....g",
        "g......................g",
        "g..mm....mm....mm..kk..g",
        "g......................g",
        "g....................p.g",
        "gggggggggggggggggggggggg"
      ],
      legenda: {
        ".": { tile: "terra" }, g: { tile: "grama", solido: true },
        P: { tile: "ponte_pista", solido: true }, M: { tile: "maquina", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        c: { tile: "console", solido: true }, k: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "🌉 Sob o vão do rio Afan · 03/dez/1985",
      luz: { cor: "#9fb0c4", alpha: 0.18 },
      pontos: [
        { x: 3, y: 1, id: "relatorios", rotulo: "Relatórios de inspeção" },
        { x: 8, y: 3, id: "tabuleiro", rotulo: "Face inferior das vigas" },
        { x: 16, y: 4, id: "junta", rotulo: "Junta entre segmentos" },
        { x: 19, y: 1, id: "kit", rotulo: "Kit de ensaios da Epoch" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Escritório do engenheiro" }
      ],
      npcs: [
        { x: 4, y: 5, id: "gwen", nome: "Gwen", avatar: GWEN, dir: 0 },
        { x: 10, y: 5, id: "dai", nome: "Dai", avatar: DAI, dir: 0 },
        { x: 15, y: 5, id: "megan", nome: "Megan", avatar: MEGAN, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap14_b",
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
      local: "🏛️ Escritório de pontes do condado",
      luz: { cor: "#ffe0b0", alpha: 0.11 },
      pontos: [{ x: 8, y: 1, id: "memorial", rotulo: "Memorial da protensão" },
               { x: 6, y: 5, id: "porta_ponte", rotulo: "Voltar à ponte" }],
      npcs: [{ x: 4, y: 2, id: "pryce", nome: "Sr. Pryce", avatar: PRYCE, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_ponte: "A" },

    achados: {
      relatorios: {
        ev: "intradorso",
        falas: ["Na estante, a pasta das inspeções desta ponte, ciclo após ciclo, com croquis da face inferior de cada viga.",
                "Nenhuma mancha de ferrugem, nenhuma fissura ao longo das vigas, nenhuma flecha medida. A conclusão de hoje repete a de sempre: sem anomalias."],
        prof: "O relatório está certo sobre o que ele olhou. A pergunta da aula é outra: o que sustenta a carga está nesta face? Aqui não está. O intradorso limpo diz que o cobrimento está bem, e só."
      },
      tabuleiro: {
        ev: "segmentos",
        falas: ["Olhando de baixo, dá para contar as linhas finas das juntas cruzando cada viga: uma fila de segmentos pré-moldados, encostados uns nos outros.",
                "Nenhuma barra atravessa de um segmento para o outro. O que mantém a fila inteira como uma viga é a compressão dos cabos que passam por dentro. E a ponte vence o rio num vão só."],
        prof: "Pergunte sempre: se este elemento perder força, quem assume a carga? Numa viga segmentada, na junta, a resposta é ninguém. Isso não diz que o cabo está ruim; diz que, se estiver, não haverá aviso de outro elemento."
      },
      junta: {
        ev: "juntas",
        bancada: {
          titulo: "Siga a água", conceito: "Caminho da água até o aço",
          aviso: "Corte ilustrativo de uma junta entre segmentos, sem escala; não é desenho desta ponte.",
          refs: ["Aula 14"],
          etapas: [
            { tipo: "marcar", img: "cap14_viga.webp", larg: [1200, 624], alt: "Corte de uma viga na junta entre dois segmentos: pavimento em cima, faixa de argamassa e cabo de aço embaixo",
              descr: "Dois blocos de concreto lado a lado, com pavimento em cima. Entre eles, uma faixa vertical estreita desce até o cabo de aço, que cruza os dois.",
              instrucao: "A pista recebe água com sal. Marque o caminho mais fácil dela até o cabo.",
              pista: "procure o que não é concreto entre a pista e o cabo.",
              fora: "Aqui é o ar, acima da pista.",
              regioes: [
                { id: "junta", x: 600, y: 240, l: 110, a: 330, nome: "junta entre os segmentos", certo: true, retorno: "Isso. A argamassa da junta é mais permeável que o concreto, e leva direto ao cabo. Tudo por cima, onde ninguém olha." },
                { id: "pista", x: 600, y: 50, l: 1200, a: 50, nome: "pavimento", retorno: "A água começa aqui, mas ainda precisa descer. Por onde?" },
                { id: "cabo", x: 600, y: 490, l: 1200, a: 190, nome: "cabo protendido", retorno: "Este é o destino da água, e o que segura a viga. Marque por onde ela chega até ele." },
                { id: "conc_e", x: 270, y: 235, l: 540, a: 330, nome: "concreto do segmento esquerdo", retorno: "Pelo concreto íntegro o sal também avança, mas em décadas. Há um atalho." },
                { id: "conc_d", x: 930, y: 235, l: 540, a: 330, nome: "concreto do segmento direito", retorno: "Pelo concreto íntegro o sal também avança, mas em décadas. Há um atalho." }
              ] },
            { tipo: "escolher", instrucao: "A inspeção encontra a face de baixo limpa. O que se pode concluir sobre o cabo?",
              pista: "por onde a água entrou, e quem está olhando de onde?",
              opcoes: [
                { t: "Que ele está íntegro, ou haveria mancha", retorno: "A mancha só aparece se a ferrugem achar caminho até a face de baixo. A bainha e o concreto podem segurá-la por anos." },
                { t: "Que ele ainda pode estar corroendo", certo: true, retorno: "Isso. A face de baixo pode ficar limpa enquanto o aço perde seção. Intradorso limpo não libera o cabo." },
                { t: "Que ele está íntegro, ou a viga teria baixado", retorno: "O fio protendido pode romper sem deformar a viga à vista. Não conte com esse aviso." }
              ] }
          ],
          registro: function () { return "A água com sal entra por cima, pela junta, e chega ao cabo. A face de baixo pode continuar limpa."; }
        },
        falas: ["Bem em cima de você, a junta entre dois segmentos: uma faixa de argamassa, seca e sem mancha por baixo.",
                "A água não chega aqui por baixo. Ela vem da pista, com o sal do inverno, entra pela junta por cima e segue o caminho mais fácil, que é o da argamassa até o cabo."],
        prof: "Siga a água, não a mancha. A face por onde a água sai pode ficar limpa por anos enquanto a face por onde ela entra alimenta o aço. A junta é o encontro de tudo o que a viga tem de mais vulnerável."
      },
      kit: {
        ev: "ensaios",
        falas: ["Na bancada improvisada, o kit trazido pela Epoch: eletrodo de meia célula, pacômetro e o radar. Equipamento de hoje, numa ponte de 1985.",
                "O mapa de potenciais da armadura passiva saiu pouco variável. O radar acha a bainha, e só a bainha: o metal esconde o que tem dentro. Nenhuma leitura chega ao fio na passagem da junta."],
        prof: "Todo ensaio tem um ponto cego, e o laudo precisa dizer qual é. Potencial bom nas barras vizinhas não libera o cabo. A pergunta que sobra só se responde abrindo a junta, com acesso planejado e sem cortar uma cordoalha tracionada."
      },
      gwen: {
        falas: [{ q: "gwen", t: "Eu mesma subi na plataforma e passei a lanterna viga por viga. Não tem nada. Nem uma lágrima de ferrugem." },
                { q: "gwen", t: "A gente inspeciona o que alcança. Se o problema estiver dentro da viga, na junta, eu não tenho como ver daqui. Ninguém nunca me pediu para abrir uma junta." }]
      },
      dai: {
        falas: [{ q: "dai", t: "Sal eu jogo toda noite que gela, faz anos. É o que mantém a estrada aberta." },
                { q: "dai", t: "A água da pista escorre e some nas juntas da ponte. Nunca vi pingar embaixo. Pensei que era bom sinal." }]
      },
      megan: {
        ev: "protecao",
        bancada: {
          titulo: "Metade do cobrimento", conceito: "Cobrimento e tempo até a corrosão",
          aviso: "Conta da Aula 14 para concreto íntegro. Na junta ela não vale: ali a água pode chegar antes, e a conta não diz quando.",
          refs: ["Aula 14"],
          etapas: [
            { tipo: "prever", instrucao: "Com 50,8 mm de cobrimento, o teor crítico de cloreto chega ao aço em 20,3 anos. Com metade do cobrimento, chega em cerca de:",
              depois: "Previsão guardada. Veja a curva.",
              opcoes: [{ t: "10 anos", volta: "O tempo cai com o quadrado do cobrimento." }, { t: "5 anos", certo: true }, { t: "15 anos", volta: "Metade do cobrimento tira três quartos do tempo." }] },
            { tipo: "regua", varia: { instrucao: "Qual é o menor cobrimento, na régua, que segura 15 anos?", pista: "o tempo cresce com o quadrado do cobrimento.", aceita: [44, 44], alvo: 44, linha: [15, "15 anos"], antes: "Ainda não chega a 15 anos. Aumente.", depois: "Passa de 15 anos com folga. Diminua.", certo: "44 mm. Perder cerca de 7 mm de cobrimento já leva um quarto do tempo." }, instrucao: "Que cobrimento, na régua, deixa o tempo mais perto da metade, cerca de 10 anos?",
              rotulo: "Cobrimento", un: "mm", min: 10, max: 60, passo: 1, inicio: 51, casas: 0, aceita: [36, 36], alvo: 36,
              pista: "o tempo cresce com o quadrado do cobrimento. Metade do tempo não é metade do cobrimento.",
              leitura: function (c) { return "cobrimento de " + c + " mm → " + w.Bancada.num(iniciacao(c), 1) + " anos"; },
              desenhar: function (c) {
                return w.Bancada.grafico({ x: [10, 60], y: [0, 30], mx: [10, 20, 30, 40, 50, 60], my: [0, 10, 20, 30], ex: "cobrimento (mm)", ey: "anos até a iniciação",
                  f: iniciacao, v: c, linhas: [{ y: 10.15, t: "metade do tempo" }], alt: "Tempo de iniciação crescendo com o quadrado do cobrimento", leitura: this.leitura(c) });
              },
              retorno: function (c) { return c < 36 ? "Aqui o tempo já é menor que a metade. Aumente o cobrimento." : "Ainda passa da metade do tempo. Diminua o cobrimento."; },
              certo: function (c, r) { return "Cerca de 36 mm: perder menos de um terço do cobrimento já custa metade do tempo. Com metade, 25,4 mm, são 5,1 anos" + "."; } }
          ],
          registro: function (r) { return "Previ " + [10, 5, 15][r[0].previu] + " anos com metade do cobrimento; são 5,1, um quarto do tempo. Na junta, a conta nem vale."; }
        },
        falas: [{ q: "megan", t: "Fiz a conta do perfil de cloretos com a segunda lei de Fick, no concreto inteiro, sem fissura: com 50,8 milímetros de cobrimento, o teor crítico chega ao aço em 20,3 anos." },
                { q: "megan", t: "Com metade do cobrimento, 25,4 milímetros, cai para 5,1 anos. Um quarto do tempo, porque vai com o quadrado do cobrimento." },
                { q: "megan", t: "E na junta o cabo nem tem cobrimento de concreto inteiro. A bainha para no fim do segmento, a argamassa deixa passar água, e a minha conta deixa de valer. Ali o tempo é menor, e eu não sei quanto." }],
        prof: "A conta não data a corrosão desta ponte, e a própria Megan diz isso. Ela mostra para onde olhar: onde o cobrimento é menor e onde a água passa, a iniciação chega primeiro. A junta reúne as duas coisas."
      },
      memorial: {
        ev: "tensao",
        falas: ["Sobre a mesa, o memorial da protensão: fios de aço de alta resistência, tracionados na montagem e mantidos assim pela vida inteira da ponte.",
                "Nenhum fio trabalha folgado. Uma perda de seção num pite, numa região úmida, vai direto para a tensão do aço que sobrou."],
        prof: "No concreto armado comum, o aço escoa antes de romper e a viga se deforma à vista. O fio protendido não dá esse aviso. Por isso a ausência de flecha, aqui, não tranquiliza ninguém."
      }
    },

    decisor: { npc: "pryce", elenco: "pryce", cargo: "engenheiro responsável pelas pontes do condado" },
    gate: {
      incompleto: "Você quer que eu feche uma ponte em dezembro com {n} de {total} observações? O relatório da minha inspetora diz sem anomalias. Traga o resto.",
      pedeLaudo: "Primeiro a espinha: o que ameaça a ponte, o que revelaria isso a tempo, e o que se faz com a informação. Depois eu decido sobre a assinatura.",
      posLaudo: "Corrosão dos cabos nas juntas, inspeção dirigida ao encontro do cabo com a junta, e não liberar o vão. Continue. A estrada é a única do vale."
    },
    laudo: {
      dano: ["Carbonatação do cobrimento da face inferior, com destacamento iminente do concreto",
             "Corrosão localizada dos fios dos cabos na passagem das juntas, por água com cloretos, com perda de seção do aço protendido",
             "Perda de protensão por retração, fluência e relaxação, dentro do previsto em projeto"],
      deteccao: ["Repetir a inspeção visual do intradorso no próximo ciclo, com mais atenção às juntas",
                 "Mapear os potenciais de meia célula na armadura passiva da face inferior",
                 "Inspeção dirigida ao encontro entre cabo e junta: localizar os cabos, abrir a junta por acesso planejado e examinar os fios e a injeção"],
      decisao: ["Não liberar o vão pela inspeção do intradorso: fechar ao tráfego até a inspeção dirigida das juntas e a verificação da capacidade com a seção de aço encontrada",
                "Liberar o vão e selar as juntas por cima na próxima estação seca",
                "Liberar o vão e reduzir o intervalo das inspeções visuais do intradorso"],
      corretas: { dano: 1, deteccao: 2, decisao: 0 }
    },

    objecoes: [
      { texto: "Esta ponte é inspecionada a cada ciclo e o intradorso está limpo: nem mancha, nem fissura, nem flecha. Se houvesse problema, já teria aparecido.",
        errado: "Ele toma a ausência de sinal como prova de integridade. Que evidências mostram por que o sinal não apareceria?",
        respostas: [
          { ev: "intradorso", ganho: 25, reacao: "A face que a Gwen olhou é o cobrimento, e o cabo passa por dentro. Então o relatório está certo e não responde à minha pergunta." },
          { ev: "tensao", ganho: 20, reacao: "E o fio protendido rompe sem escoar à vista. A flecha que eu esperava ver como aviso não vem. Continue." }
        ] },
      { texto: "Mesmo que um cabo esteja fraco, cada viga tem vários. A carga se redistribui, como sempre se redistribui.",
        errado: "Redistribuir exige um caminho alternativo. Que evidências mostram se ele existe aqui?",
        respostas: [
          { ev: "segmentos", ganho: 30, reacao: "Na junta só o cabo liga um segmento ao outro, e é um vão só. Se a junta abrir, não tem para onde a carga ir." },
          { ev: "protecao", ganho: 20, reacao: "E é exatamente na junta que o cabo fica sem cobrimento de concreto inteiro. O ponto mais fraco da proteção coincide com o único elo da viga." }
        ] },
      { texto: "Fechar a única estrada do vale em dezembro, sem nenhum dano visto, com os potenciais dentro do normal? Eu preciso de uma prova, não de uma suspeita.",
        errado: "A prova que ele pede está atrás da face que ele quer usar para liberar. Que evidências mostram onde ela está e por que os ensaios não a trazem?",
        respostas: [
          { ev: "ensaios", ganho: 25, reacao: "Os potenciais falam das barras perto da face, e o radar não enxerga dentro da bainha. Então a minha prova só existe abrindo a junta." },
          { ev: "juntas", ganho: 20, reacao: "E o sal que eu mando jogar toda noite desce justamente pelas juntas. Está bem. Não assino a liberação: o vão fecha, e as juntas abrem por cima amanhã." }
        ] }
    ],

    vitoria: {
      alternativa: "Pryce não assina a liberação. O vão é fechado ao tráfego naquela tarde, com desvio pelo vale e muita reclamação. Na semana seguinte, uma equipe abre as juntas por cima, sobre os cabos, por acessos planejados: encontra fios com perda de seção severa exatamente na passagem das juntas, onde a argamassa deixava a água chegar ao aço. A ponte é escorada e substituída sem que ninguém esteja em cima dela, e o caso vira o motivo para o condado procurar o mesmo detalhe nas outras pontes pós-tensionadas da região.",
      real: "Em 4 de dezembro de 1985, a ponte de Ynys-y-Gwas, um vão único de vigas segmentadas pós-tensionadas sobre o rio Afan, no País de Gales, caiu sem aviso aparente, com 32 anos de serviço. Ficaram de pé apenas as vigas de borda, e não havia tráfego sobre a ponte no instante da queda. As inspeções habituais alcançavam o intradorso, que não mostrava manchas, fissuras ou flechas. A investigação de Woodward e Williams encontrou corrosão severa dos cabos longitudinais nas juntas entre os segmentos: a argamassa das juntas era permeável e deixou umidade, cloretos e oxigênio chegarem ao aço. Os sais de degelo são a fonte provável dos cloretos, com incerteza sobre a contribuição da areia da argamassa. Depois do colapso e de outros achados, o Departamento de Transportes do Reino Unido suspendeu, em 25 de setembro de 1992, a construção de pontes com cabos pós-tensionados em bainhas injetadas. A suspensão caiu em parte em 1996 e continuou para as pontes de segmentos pré-moldados, pela dúvida sobre a proteção dos cabos onde eles cruzam as juntas.",
      refs: ["WOODWARD, R. J.; WILLIAMS, F. W. Collapse of Ynys-y-Gwas Bridge, West Glamorgan. Proceedings of the ICE, Part 1, v. 84, 1988, p. 635-669",
             "WOODWARD, R. J. (1989). Collapse of a Segmental Post-Tensioned Concrete Bridge. Transportation Research Record 1211",
             "WOODWARD, R. J. (1989). Ynysygwas Bridge: load test to failure on the upstream edge beam. TRRL, Working Paper",
             "PROVERBIO, E.; BONACCORSI, L. M. Failure of prestressing steel induced by crevice corrosion in prestressed concrete structures. 9DBMC, 2002, artigo 026",
             "Referências da Aula 14 do pack"],
      laudo: "cap14_fios"
    },
    derrota: {
      real: "Pryce assina a liberação com o intradorso limpo, e o sal continua descendo pelas juntas. Em 4 de dezembro de 1985 a ponte cai sem aviso aparente, com 32 anos de serviço; ficam de pé só as vigas de borda, e por sorte não há tráfego sobre ela no instante da queda. Os cabos estavam corroídos nas juntas, onde a argamassa permeável deixava a água com cloretos chegar ao aço. A evidência estava toda no vale; faltou entrar na ordem certa.",
      refs: ["WOODWARD, R. J.; WILLIAMS, F. W. (1988), Proceedings of the ICE, Part 1, v. 84", "WOODWARD, R. J. (1989), TRR 1211", "Referências da Aula 14 do pack"],
      laudo: "cap14_fios",
      dica: "Contra o intradorso limpo, mostre que a face vista é o cobrimento e que o fio protendido não avisa. Contra a redistribuição, mostre a viga segmentada e a proteção que falta na junta. Contra o pedido de prova, mostre o ponto cego dos ensaios e o caminho do sal."
    }
  });
})(window);
