/* ============================================================
   Chrono Prognóstico — conteudo_prologo.js
   Prólogo/tutorial no LabFalhas: o vaso de ar comprimido do
   próprio laboratório. Ensina andar, examinar, falar, o caderno,
   o tabuleiro da tríade e a Cena da Decisão, com o professor como
   banca. Sem viagem: o caso está do lado de fora da porta.
   ============================================================ */
(function (w) {
  "use strict";

  var PROF = { sprite: "prof", corpo: "A", pele: 2, cabelo: { estilo: 2, cor: 1 }, mobilidade: "pe",
               roupa: "jaleco", oculos: false, barba: true };
  var NARA = { sprite: "fig_nara", corpo: "B", pele: 3, cabelo: { estilo: 3, cor: 0 }, mobilidade: "pe",
               roupa: "macacao" };
  var TITO = { sprite: "fig_tito", corpo: "A", pele: 1, cabelo: { estilo: 1, cor: 2 }, mobilidade: "pe",
               roupa: "uniforme", oculos: true };

  w.Capitulo.montar({
    id: "prologo", aula: 0,
    titulo: "Prólogo: o vaso que ninguém olha",
    epoca: "LabFalhas · LEAP/UFU · hoje",
    conceitoChave: "a tríade: dano, detecção, decisão",
    kit: "Caderno de campo",
    cartao: {
      titulo: "LABINTEGRIDADE · LEAP/UFU",
      sub: "hoje · o vaso de ar comprimido da oficina, em serviço desde sempre",
      texto: "Antes de a máquina te levar a lugar nenhum, o professor quer ver como você pensa. " +
             "O vaso de ar comprimido que alimenta as bancadas está aí desde antes de você nascer. " +
             "Ninguém reclama dele. É exatamente por isso que ele é o exercício.",
      botao: "Entrar na oficina ▶"
    },
    elenco: {
      prof: { nome: "Prof. Leonardo", tag: "LabFalhas", av: PROF },
      nara: { nome: "Nara", tag: "técnica da oficina", av: NARA },
      tito: { nome: "Tito", tag: "segurança do trabalho", av: TITO }
    },
    chegada: [
      "Bem-vindo. Antes de qualquer época, quero você raciocinando na ordem certa: primeiro o que AMEAÇA o ativo, depois o que REVELA isso a tempo, e só então o que se FAZ com a informação.",
      "Seis observações estão espalhadas por esta oficina. Colete todas e feche o laudo. Depois venha me convencer, que eu vou resistir."
    ],

    ev: {
      placa: { nome: "A placa de identificação do vaso", conceito: "O ativo tem projeto e limites",
        texto: "A placa diz: pressão máxima de trabalho admissível 12 bar, volume 500 litros, ano de fabricação 1994, espessura de projeto 6,3 mm. Está tudo lá, gravado em metal. É a primeira coisa que qualquer avaliação precisa, e é a primeira coisa que ninguém lê." },
      dreno: { nome: "O dreno de fundo, seco por fora", conceito: "Onde o dano se instala",
        texto: "O fundo do vaso é o ponto baixo do sistema: é ali que o condensado do ar se acumula. Água parada com óleo em aço-carbono é corrosão garantida, e por dentro. Por fora, a chapa está pintada e bonita." },
      prontuario: { nome: "O prontuário, com um buraco de sete anos", conceito: "A detecção que não aconteceu",
        texto: "A pasta tem inspeções regulares até 2018 e depois nada. A última medição de espessura registra 5,8 mm no fundo, contra 6,3 mm de projeto. Uma linha à caneta, embaixo: \"reavaliar na próxima\"." },
      pressostato: { nome: "O pressostato com fio em ponte", conceito: "A barreira desativada",
        texto: "O pressostato que corta o compressor no limite superior está com um jumper. Nara conta que ele desarmava sozinho e travava a produção da oficina, então alguém resolveu. Faz uns dois anos." },
      valvula: { nome: "A válvula de segurança lacrada de fábrica", conceito: "A barreira que sobrou",
        texto: "A válvula de alívio está instalada e lacrada, com etiqueta de aferição de 2016. Ela é hoje a única barreira entre o compressor e a pressão de ruptura, e ninguém sabe dizer quando foi testada pela última vez." },
      gente: { nome: "Quem trabalha ao lado", conceito: "A consequência",
        texto: "As bancadas de usinagem ficam a menos de três metros do vaso, e o corredor de passagem para o almoxarifado passa colado nele. Em horário de aula prática há doze pessoas nesse raio." }
    },

    mapaA: {
      sala: "prologo_a",
      linhas: [
        "####################",
        "#..qq.....##......Z#",
        "#.........##.....zz#",
        "#..................#",
        "#..mm.......c......#",
        "#..mm..............#",
        "#.........c....ff..#",
        "#..mm..........ff..#",
        "#..mm.............p#",
        "####################"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        m: { tile: "mesa", solido: true }, c: { tile: "console", solido: true },
        q: { tile: "quadro", solido: true }, p: { tile: "porta", solido: true },
        Z: { tile: "maquina", solido: true }, z: { tile: "maquina", solido: true },
        f: { tile: "ferrugem", solido: true }
      },
      spawn: { x: 10, y: 5 },
      local: "🔧 Oficina do LabFalhas · LEAP/UFU",
      luz: { cor: "#cfe0ef", alpha: 0.10 },
      pontos: [
        { x: 17, y: 1, id: "placa", rotulo: "Placa do vaso" },
        { x: 15, y: 6, id: "dreno", rotulo: "Fundo do vaso" },
        { x: 3, y: 1, id: "prontuario", rotulo: "Pasta do prontuário" },
        { x: 12, y: 4, id: "pressostato", rotulo: "Painel do compressor" },
        { x: 5, y: 5, id: "bancadas", rotulo: "Bancadas de usinagem" },
        { x: 18, y: 8, id: "porta_sala", rotulo: "Sala do professor" }
      ],
      npcs: [
        { x: 6, y: 6, id: "nara", nome: "Nara", avatar: NARA, dir: 0 },
        { x: 11, y: 7, id: "tito", nome: "Tito", avatar: TITO, dir: 0 }
      ]
    },

    mapaB: {
      sala: "prologo_b",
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
      local: "🏛️ Sala do professor · LabFalhas",
      luz: { cor: "#ffe4bd", alpha: 0.08 },
      pontos: [{ x: 6, y: 5, id: "porta_oficina", rotulo: "Voltar à oficina" }],
      npcs: [{ x: 4, y: 2, id: "prof", nome: "Prof. Leonardo", avatar: PROF, arte: "prof", dir: 0 }]
    },
    portas: { porta_sala: "B", porta_oficina: "A" },

    achados: {
      placa: {
        ev: "placa",
        falas: ["A placa está soldada na lateral, meio coberta de tinta. Raspando com a unha aparecem os números.",
                "Pressão máxima de trabalho admissível 12 bar. Volume 500 litros. Fabricação 1994. Espessura de projeto 6,3 mm."],
        prof: "Comece sempre por aqui. Sem os limites de projeto você não tem contra o que comparar, e uma avaliação sem referência é uma opinião com unidade de medida."
      },
      dreno: {
        ev: "dreno",
        falas: ["O fundo do vaso tem um dreno com registro de esfera. O chão embaixo está manchado de óleo escuro.",
                "Por fora, a chapa está pintada e íntegra. Por dentro, é o ponto baixo de todo o sistema: é ali que o condensado se junta e fica."],
        prof: "O dano quase nunca escolhe o lugar bonito. Ele escolhe o ponto baixo, a região quente, o canto vivo. Se você sabe a física, sabe onde procurar antes de procurar."
      },
      prontuario: {
        ev: "prontuario",
        falas: ["A pasta do vaso tem inspeções anuais até 2018, todas assinadas, e depois nada.",
                "A última medição de espessura no fundo dá 5,8 mm, contra 6,3 mm de projeto. Embaixo, alguém escreveu à caneta: reavaliar na próxima."],
        prof: "Meio milímetro em vinte e poucos anos não assusta ninguém. O que assusta é a frase escrita à mão. Reavaliar na próxima é a maneira educada de dizer que a decisão foi adiada sem prazo."
      },
      nara: {
        ev: "pressostato",
        falas: [{ q: "nara", t: "O pressostato vivia desarmando e parava a oficina no meio da aula. Aí um rapaz da manutenção colocou um fio ali e nunca mais deu problema." },
                { q: "nara", t: "Isso faz uns dois anos. Ninguém falou nada, e sinceramente ficou melhor: a gente não perde mais aula por causa de compressor." }],
        prof: "Repare no que ela acabou de descrever, e sem nenhuma má intenção: uma barreira desativada porque atrapalhava, e a ausência de problema desde então lida como prova de que estava sobrando. Guarde essa frase, você vai ouvi-la em todas as épocas."
      },
      pressostato: {
        falas: ["No painel do compressor, o pressostato de máxima tem um fio de cobre ligando os dois terminais.",
                "Do lado, a válvula de segurança do vaso, lacrada, com etiqueta de aferição de 2016."]
      },
      bancadas: {
        ev: "gente",
        falas: ["Da lateral do vaso até a primeira bancada de usinagem dá para ir em quatro passos.",
                "O corredor para o almoxarifado passa colado nele, e em horário de aula prática há uma dúzia de pessoas nesse raio."],
        prof: "Esta observação não fala do equipamento: fala de quem está do lado dele. É a única dimensão do risco que pode piorar sem que nada aconteça com o ativo, e é a mais barata de mudar."
      },
      tito: {
        ev: "valvula",
        falas: [{ q: "tito", t: "A válvula de alívio está lá, lacrada. Enquanto ela existir eu durmo tranquilo." },
                { q: "tito", t: "Quando foi aferida pela última vez? Está na etiqueta: 2016. Não, a gente não tem plano de aferição periódica dela." }],
        prof: "Ele não está errado sobre a válvula ser importante: está errado sobre ela ser suficiente. Uma barreira que sobrou sozinha e que ninguém testa há anos não é uma barreira, é uma esperança com lacre."
      }
    },

    decisor: { npc: "prof", elenco: "prof", cargo: "coordenador do laboratório" },
    gate: {
      incompleto: "Você tem {n} de {total} observações. Volte quando tiver a oficina inteira na cabeça, e não um pedaço dela.",
      pedeLaudo: "Antes do pedido, a espinha: o que ameaça o vaso, o que revelaria isso a tempo, e o que se faz com a informação. Nesta ordem.",
      posLaudo: "Corrosão interna no fundo, medição de espessura, e parar até saber. Continue. E saiba que eu vou defender o vaso, porque alguém sempre defende."
    },
    laudo: {
      dano: ["Fadiga na solda longitudinal por ciclos de pressurização do compressor",
             "Corrosão interna no fundo, sob o condensado, reduzindo a espessura da chapa",
             "Fluência do aço-carbono pela temperatura do ar comprimido"],
      deteccao: ["Inspeção visual externa, que já é feita e não encontrou nada",
                 "Medição de espessura por ultrassom no fundo, comparada com a espessura mínima requerida",
                 "Ensaio de líquido penetrante na solda longitudinal"],
      decisao: ["Manter em serviço: nunca deu problema em trinta anos",
                "Repintar a região do fundo para proteger a chapa",
                "Parar, medir a espessura, restabelecer o pressostato e aferir a válvula antes de religar"],
      corretas: { dano: 1, deteccao: 1, decisao: 2 }
    },

    objecoes: [
      { texto: "Esse vaso está aí desde 1994 e nunca deu um problema sequer. Por que hoje?",
        errado: "Trinta anos sem falha descrevem o passado. Que evidências mostram que a margem está sendo consumida?",
        respostas: [
          { ev: "prontuario", ganho: 25, reacao: "5,8 contra 6,3 de projeto, e a última medição foi há sete anos. Eu não sei o que tem hoje. É desconfortável admitir isso." },
          { ev: "dreno", ganho: 20, reacao: "E a água fica exatamente no fundo, que é onde eu não olho porque está pintado. Continue." }
        ] },
      { texto: "Tem válvula de segurança lacrada. Se a pressão subir, ela abre. O sistema é protegido.",
        errado: "Ele está contando duas barreiras onde existe uma. Que evidências mostram isso?",
        respostas: [
          { ev: "pressostato", ganho: 25, reacao: "O jumper. Então o corte de pressão não existe mais e a válvula ficou sozinha. Eu não sabia." },
          { ev: "valvula", ganho: 20, reacao: "E ela não é aferida desde 2016. Uma barreira única e não testada. Está bem, eu ouço o resto." }
        ] },
      { texto: "Parar o compressor para uma medição de espessura significa cancelar as aulas práticas da semana. Vale isso?",
        errado: "A pergunta certa não é o custo da parada, é o tamanho do que está do outro lado. Que evidências dimensionam isso?",
        respostas: [
          { ev: "gente", ganho: 20, reacao: "Doze pessoas num raio de três metros em horário de aula. Sim, isso muda a conta." },
          { ev: "placa", ganho: 15, reacao: "Quinhentos litros a doze bar do lado de bancadas ocupadas. Está decidido: para." }
        ] }
    ],

    vitoria: {
      alternativa: "O vaso sai de serviço na mesma tarde. A medição de espessura no fundo devolve 4,1 mm, contra 5,2 mm de espessura mínima requerida: estava reprovado e ninguém sabia. O vaso é substituído, o novo entra com dreno automático e plano de inspeção escrito, o pressostato volta a funcionar e a válvula de alívio ganha aferição anual. Nenhuma aula prática deixou de acontecer por causa disso, porque o compressor reserva sempre esteve ali.",
      real: "Este caso é uma montagem didática, feita com peças que existem em quase toda oficina do país: um vaso antigo com prontuário interrompido, um dispositivo de segurança em ponte porque atrapalhava, uma válvula de alívio sem plano de aferição e gente trabalhando ao lado. A norma brasileira que trata de caldeiras, vasos de pressão e tubulações exige prontuário, registro de segurança, profissional habilitado e exames periódicos exatamente por causa dessa combinação. A partir daqui, os treze casos são reais, e nenhum deles é mais estranho do que este.",
      refs: ["NR-13 (2022), Norma Regulamentadora de caldeiras, vasos de pressão e tubulações",
             "Aula 01 do pack: da autópsia ao prognóstico"]
    },
    derrota: {
      real: "O professor te agradece, arquiva e a oficina segue. Numa montagem didática ninguém morre; no país real, vasos de pressão sem prontuário atualizado, com dispositivo de segurança inibido e gente ao lado, matam com regularidade suficiente para justificar uma norma inteira. A evidência estava toda na oficina: faltou entrar na ordem certa.",
      refs: ["NR-13 (2022)", "Aula 01 do pack"],
      dica: "Contra o argumento dos trinta anos, mostre o prontuário e o fundo. Contra a válvula, mostre o jumper e a etiqueta de 2016. Contra o custo da parada, mostre quem trabalha ao lado."
    }
  });
})(window);
