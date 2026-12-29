/* ============================================================
   Chrono Prognóstico — conteudo_cap06.js
   Capítulo 6 (Aula 06): hangar de reparo em Osaka, junho de 1978,
   dias depois da batida de cauda. Missão: impedir que a antepara de
   pressão seja emendada com duas chapas separadas em vez da chapa
   contínua especificada. NPCs fictícios; epílogo factual (Aula 06).
   ============================================================ */
(function (w) {
  "use strict";

  var SAITO = { sprite: "fig_saito", corpo: "A", pele: 3, cabelo: { estilo: 1, cor: 0 }, mobilidade: "pe", roupa: "terno" };
  var HANA = { sprite: "fig_hana", corpo: "B", pele: 3, cabelo: { estilo: 3, cor: 0 }, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var KENJI = { sprite: "fig_kenji", corpo: "A", pele: 3, cabelo: { estilo: 2, cor: 0 }, mobilidade: "pe", roupa: "macacao" };
  var RUTH = { sprite: "fig_pris", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 4 }, mobilidade: "pe", roupa: "uniforme" };

  /* vida da junta (mil ciclos) pela tensão no furo crítico: N = 120 · (396/σ)⁴, entradas da Aula 06 */
  function vidaJunta(s) { return 120 * Math.pow(396 / s, 4); }

  w.Capitulo.montar({
    id: "cap06", aula: 6,
    titulo: "Capítulo 6: o reparo que virou parte da estrutura",
    epoca: "Hangar de reparo · Osaka · junho de 1978",
    conceitoChave: "reparos e modificações: registrar o que foi executado",
    viagem: { ano: 1978, lugar: "OSAKA, JAPÃO", detalhe: "junho · antepara de pressão em reparo, aeronave parada" },
    kit: "Ficha de reparo em área crítica",
    cartao: {
      titulo: "HANGAR DE REPARO ESTRUTURAL",
      sub: "Osaka · junho de 1978 · antepara de pressão traseira sendo emendada",
      texto: "Dias atrás um avião de grande porte bateu a cauda no pouso e danificou a antepara de " +
             "pressão traseira. O reparo especificado é uma chapa de emenda contínua unida por três " +
             "fileiras de rebites. No chão do hangar, por causa do acesso, a equipe está montando " +
             "duas chapas separadas. Ninguém vai ver a diferença depois de fechada. Você tem hoje.",
      botao: "Entrar em 1978 ▶"
    },
    elenco: {
      saito: { nome: "Sr. Saito", tag: "chefia do hangar de reparo", av: SAITO },
      hana: { nome: "Hana", tag: "engenharia de estruturas", av: HANA },
      kenji: { nome: "Kenji", tag: "encarregado de rebitagem", av: KENJI },
      ruth: { nome: "Ruth", tag: "representante técnica do fabricante", av: RUTH }
    },
    chegada: [
      "Hangar organizado, gabarito pronto, equipe experiente, prazo apertado. Todo mundo aqui quer entregar um trabalho bem-feito.",
      "Seis evidências. E o problema deste capítulo é que a diferença entre o reparo certo e o errado não aparece em inspeção nenhuma: aparece na conta de fadiga, sete anos depois."
    ],

    ev: {
      especificado: { nome: "O reparo especificado", conceito: "O projeto do reparo",
        texto: "O documento de reparo do fabricante especifica uma chapa de emenda contínua, unida à antepara por três fileiras de rebites. As três fileiras existem para dividir a transferência de carga: cada uma pega uma parcela, e nenhuma fileira sozinha carrega o esforço todo." },
      executado: { nome: "O que está sendo montado", conceito: "A diferença invisível",
        texto: "No gabarito, em vez de uma chapa contínua, há duas chapas separadas, com uma folga entre elas. O acesso ficou melhor e a montagem, mais rápida. O efeito estrutural é que, na região da emenda, a junta passa a trabalhar com uma fileira efetiva, e não com três." },
      transferencia: { nome: "A carga se concentra numa fileira", conceito: "Concentração da transferência",
        texto: "Com uma fileira efetiva, toda a transferência de carga passa por ela. Pela conta da Aula 06, na junta rebitada do simulador (passo de 25 mm, chapa de 1,8 mm, rebite de 4,8 mm, 8 kN por passo e expoente 4): a tensão no furo crítico vai de 396 MPa, com três fileiras efetivas, para 660 MPa, com uma só, 67% a mais, e a vida cai para 13% da original, de 120 mil para cerca de 15.600 ciclos." },
      ciclos: { nome: "A antepara vive por ciclos de pressurização", conceito: "O dano se acumula por ciclo",
        texto: "A antepara de pressão traseira separa a cabine pressurizada da cauda. Cada voo é um ciclo completo de inflar e esvaziar. Uma aeronave de rotas curtas acumula ciclos muito mais rápido do que a ficha em horas sugere, e a junta reparada vai ver todos eles." },
      invisivel: { nome: "Depois de fechado, ninguém vê", conceito: "O item sai do escopo",
        texto: "Terminado o reparo, a chapa é fechada, pintada e a área volta a ser inspecionada como qualquer outra parte da antepara. O detalhe crítico fica sob a chapa de reforço, e a inspeção visual externa não alcança a junta. O reparo deixa de ser um item e vira paisagem." },
      registro: { nome: "A ficha registra o que foi especificado", conceito: "Registro do executado",
        texto: "A ficha de serviço traz o número do documento de reparo do fabricante e o carimbo de conformidade. Ela não traz desenho do que foi realmente montado. Daqui a alguns anos, quem abrir esse dossiê vai ler a especificação e supor que foi isso o que aconteceu." }
    },

    mapaA: {
      sala: "cap06_a",
      linhas: [
        "hhhhhhhhhhhhhhhhhhhhhhhh",
        "h..qq......GG......cc..h",
        "h......................h",
        "h..BBBBBBBBBBBBBBBB....h",
        "h..BBBBBBBBBBBBBBBB....h",
        "h......................h",
        "h..mm....mm....mm..gg..h",
        "h......................h",
        "h....................p.h",
        "hhhhhhhhhhhhhhhhhhhhhhhh"
      ],
      legenda: {
        ".": { tile: "piso_epoxi" }, h: { tile: "aco_chapa", solido: true },
        B: { tile: "casco", solido: true }, G: { tile: "grua", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        c: { tile: "console", solido: true }, g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "🛠️ Hangar de reparo estrutural · Osaka · jun/1978",
      luz: { cor: "#dbe6f0", alpha: 0.12 },
      pontos: [
        { x: 8, y: 3, id: "executado", rotulo: "Gabarito da emenda" },
        { x: 3, y: 1, id: "especificado", rotulo: "Documento de reparo" },
        { x: 16, y: 4, id: "invisivel", rotulo: "Antepara já fechada do outro lado" },
        { x: 19, y: 1, id: "registro", rotulo: "Ficha de serviço" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Sala da chefia" }
      ],
      npcs: [
        { x: 4, y: 5, id: "hana", nome: "Hana", avatar: HANA, dir: 0 },
        { x: 10, y: 5, id: "kenji", nome: "Kenji", avatar: KENJI, dir: 0 },
        { x: 15, y: 5, id: "ruth", nome: "Ruth", avatar: RUTH, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap06_b",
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
      local: "🏛️ Sala da chefia do hangar · Osaka",
      luz: { cor: "#ffe4bd", alpha: 0.09 },
      pontos: [{ x: 6, y: 5, id: "porta_hangar", rotulo: "Voltar ao hangar" }],
      npcs: [{ x: 4, y: 2, id: "saito", nome: "Sr. Saito", avatar: SAITO, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_hangar: "A" },

    achados: {
      especificado: {
        ev: "especificado",
        falas: ["O documento de reparo está aberto na bancada, com o desenho da emenda: uma chapa contínua, três fileiras de rebites.",
                "Ao lado do desenho, uma nota curta: as três fileiras dividem a transferência de carga entre si."],
        prof: "Guarde essa nota. Ela parece detalhe de desenho e é o coração do reparo: a resistência à fadiga daquela junta depende de a carga ser dividida, e não de o número de rebites ser grande."
      },
      executado: {
        ev: "executado",
        falas: ["No gabarito montado, em vez de uma chapa contínua há duas chapas separadas, com uma folga entre elas.",
                "Encaixa melhor, o acesso ficou razoável e a rebitagem anda mais rápido. Visualmente, terminado, vai ficar idêntico."],
        prof: "É aqui que o capítulo é decidido, e repare como é discreto. Ninguém está burlando nada: alguém resolveu um problema de acesso. A consequência estrutural dessa solução é que, na emenda, sobrou uma fileira efetiva."
      },
      invisivel: {
        ev: "invisivel",
        falas: ["Do outro lado, uma área já reparada e fechada. Chapa rebitada, pintada, e nada indica que ali houve intervenção.",
                "A inspeção de rotina passa por cima da superfície. O que está sob a chapa não é acessível sem desmontagem."],
        prof: "O reparo deixa de ser um item e vira paisagem. É por isso que reparo em área crítica precisa de identificação, de data e de regime de inspeção próprio: sem isso ele desaparece do plano no dia em que é pintado."
      },
      hana: {
        ev: "transferencia",
        bancada: {
          titulo: "O que uma fileira faz com a vida", conceito: "Fadiga em juntas rebitadas",
          aviso: "Corte ilustrativo. Os números são os da junta do exemplo da Aula 06, não os da aeronave.",
          refs: ["Aula 06"],
          etapas: [
            { tipo: "escolher", img: "cap06_junta.webp", larg: [1200, 411], alt: "Corte de duas chapas unidas por três rebites; linhas claras passam de uma chapa para a outra em cada um",
              instrucao: "As linhas claras são a carga. Com todos os rebites inteiros, o que as três fileiras fazem?",
              pista: "conte quantas linhas sobem em cada rebite.",
              opcoes: [
                { t: "Uma trabalha e as outras ficam de reserva", retorno: "Podem até dar reserva, mas veja as linhas: as três já trabalham juntas." },
                { t: "Cada uma transfere uma parte da carga", certo: true, retorno: "Isso. Com uma só fileira efetiva, a carga toda passa no mesmo furo." },
                { t: "Só apertam as chapas, sem levar carga", retorno: "Siga as linhas claras: elas passam por dentro dos rebites." }
              ] },
            { tipo: "prever", instrucao: "Com duas chapas separadas, sobra uma fileira efetiva e a tensão no furo sobe 67%. Quanto resta da vida em fadiga?",
              depois: "Previsão guardada. Confira na régua.",
              opcoes: [{ t: "Cerca de 60%", volta: "A vida cai com a quarta potência da tensão, e não na mesma proporção." }, { t: "Cerca de 13%", certo: true }, { t: "Cerca de 33%", volta: "É menos ainda: 1 dividido por 1,67 à quarta potência." }] },
            { tipo: "regua", varia: { instrucao: "Agora ache, na régua, a tensão que deixa a vida mais perto de um quarto da original.", pista: "um quarto de 120 mil são 30 mil ciclos.", aceita: [561, 561], alvo: 561, linha: [30, "um quarto da vida"], antes: "Ainda resta mais que um quarto da vida. Suba.", depois: "Já perdeu mais que três quartos. Volte.", certo: "Cerca de 560 MPa: 41% a mais de tensão levam três quartos da vida." }, instrucao: "Parta dos 396 MPa das três fileiras. Suba até a vida ficar o mais perto possível da metade.",
              rotulo: "Tensão no furo crítico", un: "MPa", min: 396, max: 696, passo: 5, inicio: 396, casas: 0, aceita: [471, 471], alvo: 471,
              pista: "metade de 120 mil ciclos são 60 mil. Repare como a curva cai depressa no começo.",
              leitura: function (s) { return s + " MPa → " + w.Bancada.num(vidaJunta(s)) + " mil ciclos"; },
              desenhar: function (s) {
                return w.Bancada.grafico({ x: [396, 696], y: [0, 120], mx: [400, 500, 600], my: [0, 30, 60, 90, 120], ex: "tensão no furo crítico (MPa)", ey: "vida (mil ciclos)",
                  f: vidaJunta, v: s, linhas: [{ y: 60, t: "metade da vida" }], alt: "Vida em fadiga caindo com a tensão no furo", leitura: this.leitura(s) });
              },
              retorno: function (s) { return s < 471 ? "Ainda resta mais da metade da vida. Suba um pouco." : "Já perdeu mais da metade. Volte."; },
              certo: function (s, r) { return "Bastam 471 MPa: 19% a mais de tensão levam metade da vida. Com uma fileira são 660 MPa, e restam 13%" + ". A vida cai com a quarta potência da tensão."; } }
          ],
          registro: function (r) { return "Previ que restariam " + ["60%", "13%", "33%"][r[1].previu] + " da vida com uma fileira; são 13%, de 120 mil para cerca de 15.600 ciclos."; }
        },
        falas: [{ q: "hana", t: "Eu refiz a conta com as duas chapas. A transferência se concentra e a tensão no furo crítico sobe sessenta e sete por cento." },
                { q: "hana", t: "Em detalhe rebitado a vida varia com a tensão elevada a uma potência entre três e quatro. Dois terços de tensão a mais derrubam a vida para treze por cento da original." },
                { q: "hana", t: "Sai de cento e vinte mil ciclos para uns quinze mil. Eu escrevi isso num bilhete e não sei a quem entregar." }],
        prof: "Ela fez a única conta que importa neste hangar, e a conta cabe num bilhete. O problema não é técnico: é que não existe caminho definido entre quem calcula e quem decide sobre o reparo."
      },
      kenji: {
        ev: "ciclos",
        falas: [{ q: "kenji", t: "Eu rebito o que está no gabarito. Trinta anos nisso, nunca tive uma junta minha voltar." },
                { q: "kenji", t: "Esse avião faz perna curta, sobe e desce o dia inteiro. Se é isso que cansa a chapa, ele cansa rápido." }],
        prof: "Ele acabou de dizer o que a manutenção conta em horas e a estrutura conta em ciclos. Perna curta acumula pressurização muito mais rápido do que a ficha em horas sugere."
      },
      ruth: {
        falas: [{ q: "ruth", t: "O documento de reparo é nosso e é claro. Se a execução divergir, a responsabilidade muda de lado e o meu carimbo não cobre." },
                { q: "ruth", t: "Mas eu não posso parar a montagem. Quem para é a chefia do hangar, e ela responde pelo prazo de devolução da aeronave." }]
      },
      registro: {
        ev: "registro",
        falas: ["A ficha de serviço traz o número do documento de reparo do fabricante e o carimbo de conformidade.",
                "Não há nenhum desenho do que foi montado, nenhuma fotografia, nenhuma anotação de divergência. Só a referência ao que foi especificado."],
        prof: "Registrar o que foi ESPECIFICADO e não o que foi EXECUTADO é o mecanismo que faz um reparo errado sobreviver a todas as auditorias seguintes. Quem abrir esse dossiê daqui a sete anos vai ler a chapa contínua."
      }
    },

    decisor: { npc: "saito", elenco: "saito", cargo: "chefia do hangar de reparo" },
    gate: {
      incompleto: "Você quer parar uma montagem em andamento com {n} de {total} observações? Volte com o hangar inteiro.",
      pedeLaudo: "Primeiro a espinha: o que ameaça a antepara, o que revelaria isso a tempo, e o que se faz com a informação. Depois eu decido sobre o prazo.",
      posLaudo: "Fadiga acelerada por concentração de transferência, e refazer com chapa contínua. Continue. E cada dia parado tem nome e sobrenome na diretoria."
    },
    laudo: {
      dano: ["Corrosão da antepara pela umidade condensada na cauda",
             "Fadiga acelerada na junta reparada, por concentração da transferência de carga numa fileira de rebites",
             "Fluência do alumínio pela temperatura de cruzeiro"],
      deteccao: ["Inspeção visual externa da área reparada nas revisões de rotina",
                 "Refazer a conta de fadiga da junta como executada, e dar ao reparo regime de inspeção próprio com acesso à junta",
                 "Ensaio de estanqueidade da cabine a cada revisão"],
      decisao: ["Concluir a montagem como está e registrar a divergência na ficha",
                "Concluir a montagem e antecipar a próxima inspeção da área",
                "Parar a montagem e refazer o reparo com a chapa contínua especificada, registrando o executado com desenho"],
      corretas: { dano: 1, deteccao: 1, decisao: 2 }
    },

    objecoes: [
      { texto: "São duas chapas em vez de uma. O número de rebites é o mesmo e o material é o mesmo. Qual é o problema?",
        errado: "O que muda não é a quantidade de rebites: é como a carga se distribui entre eles. Que evidências mostram isso?",
        respostas: [
          { ev: "especificado", ganho: 20, reacao: "As três fileiras existem para dividir a transferência... eu li isso e passei batido." },
          { ev: "transferencia", ganho: 30, reacao: "Dois terços a mais de tensão e a vida caindo para treze por cento. Isso é outra peça, não a mesma peça com um corte no meio." }
        ] },
      { texto: "Se ficar ruim, a inspeção pega. Essa aeronave é inspecionada a intervalos regulares, para sempre.",
        errado: "Inspeção regular sobre uma superfície que não dá acesso à junta não pega nada. Que evidências fecham isso?",
        respostas: [
          { ev: "invisivel", ganho: 25, reacao: "Depois de fechada e pintada, a junta fica sob a chapa. A visual passa por cima. Eu estava contando com uma barreira que não existe." },
          { ev: "ciclos", ganho: 20, reacao: "E o avião faz perna curta: acumula ciclo rápido. Prossiga." }
        ] },
      { texto: "Refazer significa desmontar, refazer gabarito e atrasar a devolução da aeronave. Preciso de algo escrito, não de uma conversa.",
        errado: "O que falta escrito é justamente o problema. Que evidências mostram por onde a informação some?",
        respostas: [
          { ev: "registro", ganho: 25, reacao: "A ficha registra o que foi especificado, não o que foi montado. Então daqui a alguns anos ninguém saberá desta conversa. Isso me convence." },
          { ev: "transferencia", ganho: 15, reacao: "E a conta dela cabe num parágrafo. Está bem: para a montagem, refaz com chapa contínua, e o desenho do executado entra no dossiê." }
        ] }
    ],

    vitoria: {
      alternativa: "Saito para a montagem naquela tarde. O gabarito é refeito para a chapa contínua com as três fileiras, o reparo é concluído com quatro dias de atraso e a ficha de serviço passa a trazer o desenho do que foi executado, com fotografias. O reparo entra no plano da aeronave com identificação própria e intervalo de inspeção calculado a partir da conta de Hana. A junta atravessa as décadas seguintes sem nunca virar notícia.",
      real: "Em 2 de junho de 1978, um Boeing 747 bateu a cauda no pouso em Osaka. O reparo previsto para a antepara de pressão traseira era uma chapa de emenda contínua unida por três fileiras de rebites; o executado foram duas chapas separadas, o que cancelou o efeito de uma fileira e deixou o trecho da junta com cerca de 70% da resistência que teria com o reparo correto. O fabricante calculou que a junta reparada daquela forma falharia após cerca de 10.000 ciclos. Ela rompeu no ciclo 12.219, em 12 de agosto de 1985: a descompressão destruiu o estabilizador vertical e rompeu as linhas hidráulicas, e das 524 pessoas a bordo, 520 morreram. Entre o reparo e o acidente houve sete anos de inspeções regulares, todas aprovadas: elas procuravam outra coisa, em outro lugar.",
      refs: ["Comissão de investigação de acidentes aeronáuticos do Japão, relatório do voo JAL 123 (1987)",
             "Referências da Aula 06 do pack"]
    },
    derrota: {
      real: "Saito agradece, registra a observação e a montagem termina como estava. A junta é fechada, pintada e some do plano. Em 12 de agosto de 1985, no ciclo 12.219, ela rompe: a descompressão destrói o estabilizador vertical e rompe as linhas hidráulicas, e das 524 pessoas a bordo, 520 morrem. O fabricante estimara cerca de 10.000 ciclos para essa configuração. Sete anos de inspeções regulares, todas aprovadas, procuravam outra coisa. A evidência estava toda no hangar; faltou entrar na ordem certa.",
      refs: ["Relatório oficial do voo JAL 123 (1987)", "Referências da Aula 06 do pack"],
      dica: "Contra o argumento do mesmo número de rebites, use a nota do documento e a conta de Hana. Contra a confiança na inspeção, mostre que a junta fica sob a chapa. Contra o prazo, mostre que a ficha registra o especificado e não o executado."
    }
  });
})(window);
