/* ============================================================
   Chrono Prognóstico — conteudo_cap07.js
   Capítulo 7 (Aula 07): usina nuclear em Ohio, parada de recarga
   anterior à de 2002. Missão: convencer a gerência a limpar e
   inspecionar a tampa do vaso EMBAIXO dos depósitos de ácido bórico,
   em vez de adiar mais uma vez. NPCs fictícios; refs Aula 07.
   ============================================================ */
(function (w) {
  "use strict";

  var GRANT = { sprite: "fig_grant", corpo: "A", pele: 0, cabelo: { estilo: 5, cor: 5 }, mobilidade: "pe", roupa: "terno" };
  var NOA = { sprite: "fig_noa", corpo: "B", pele: 2, cabelo: { estilo: 3, cor: 1 }, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var IGOR = { sprite: "fig_igor", corpo: "A", pele: 1, cabelo: { estilo: 2, cor: 4 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var TESS = { sprite: "fig_tess", corpo: "B", pele: 4, cabelo: { estilo: 6, cor: 0 }, mobilidade: "pe", roupa: "uniforme" };

  /* taxa × tempo da Aula 07: 38 mm por ano */
  function perda(t) { return 38 * t; }

  w.Capitulo.montar({
    id: "cap07", aula: 7,
    titulo: "Capítulo 7: embaixo dos depósitos",
    epoca: "Usina nuclear · Ohio · parada de recarga",
    conceitoChave: "corrosão e vida remanescente: depósito é evidência",
    viagem: { ano: 2000, lugar: "OHIO, ESTADOS UNIDOS", detalhe: "parada de recarga · janela de dias, disponibilidade em jogo" },
    kit: "Espátula e câmera de registro",
    cartao: {
      titulo: "CONTENÇÃO DA USINA · PARADA DE RECARGA",
      sub: "tampa do vaso de pressão do reator, com depósitos em volta dos bocais",
      texto: "A parada de recarga está no cronograma há um ano e cada dia a mais custa uma fortuna em " +
             "energia de reposição. Em volta de vários bocais de acionamento de barra de controle há " +
             "crostas brancas de ácido bórico, que a equipe de limpeza remove todo ciclo. Existe um " +
             "programa específico para esse mecanismo, com procedimento e comunicação do regulador. " +
             "Você tem esta parada.",
      botao: "Entrar na contenção ▶"
    },
    elenco: {
      grant: { nome: "Grant", tag: "gerência da parada", av: GRANT },
      noa: { nome: "Noa", tag: "engenharia de materiais", av: NOA },
      igor: { nome: "Igor", tag: "supervisão de limpeza e descontaminação", av: IGOR },
      tess: { nome: "Tess", tag: "programa de inspeção em serviço", av: TESS }
    },
    chegada: [
      "Contenção iluminada, cronograma na parede em blocos de horas, gente competente correndo contra o relógio. Nada aqui parece perigoso.",
      "Seis evidências. A tese é a mais simples do curso e a mais difícil de vender numa parada: antes de limpar, olhe embaixo."
    ],

    ev: {
      deposito: { nome: "As crostas em volta dos bocais", conceito: "Depósito é evidência",
        texto: "Vários bocais de acionamento de barra de controle têm crostas brancas em volta, de espessura variável. Elas são tratadas como sujeira: a equipe de limpeza remove, registra as horas gastas e segue. Nenhuma das remoções gerou registro de investigação, fotografia ou análise." },
      mecanismo: { nome: "O mecanismo tem nome e programa", conceito: "Corrosão por ácido bórico",
        texto: "A água do circuito primário contém ácido bórico dissolvido. Havendo trinca num bocal, ela vaza, evapora e deixa o ácido concentrado e quente em contato com o aço-carbono da tampa. A taxa de corrosão nessas condições é alta e o mecanismo tem nome, tem literatura e tem programa próprio na usina." },
      programa: { nome: "O programa existe e não é executado", conceito: "Programa sem auditoria é intenção",
        texto: "Na pasta do programa de controle de corrosão por ácido bórico há procedimento escrito, formulário de inspeção e cópia da comunicação do regulador pedindo atenção ao tema. Os formulários dos últimos ciclos estão preenchidos com a mesma frase: depósitos removidos, sem anomalias. Nenhum registra o que havia embaixo." },
      barreira: { nome: "O que sustenta a pressão", conceito: "Barreira única sob o dano",
        texto: "A tampa é de aço-carbono com um revestimento interno de aço inoxidável de poucos milímetros. O aço-carbono é a barreira de pressão; o revestimento é uma camada de compatibilidade química, não um elemento estrutural projetado para segurar sozinho a pressão do circuito primário." },
      taxa: { nome: "A conta de vida remanescente que ninguém fez", conceito: "Taxa × tempo = perda",
        texto: "Pela conta da Aula 07, em taxa, vida e intervalo: ácido bórico concentrado e quente sobre aço-carbono corrói na ordem de 38 mm por ano, cerca de 190 vezes a corrosão generalizada típica de 0,2 mm por ano. Nessa taxa, quatro anos de vazamento contínuo consomem cerca de 152 mm, seis polegadas de aço-carbono. Ninguém fez essa conta, porque para fazê-la seria preciso admitir que o vazamento é contínuo, e ninguém quis dizer isso em voz alta." },
      pressao: { nome: "A pressão de disponibilidade", conceito: "Quem paga a parada e quem paga a falha",
        texto: "Cada dia a mais de parada custa energia de reposição e aparece no resultado do trimestre com nome e data. O custo de não olhar embaixo do depósito aparece daqui a alguns anos, sem dono, e por isso nunca entra na mesma planilha." }
    },

    mapaA: {
      sala: "cap07_a",
      linhas: [
        "eeeeeeeeeeeeeeeeeeeeeeee",
        "e..qq......MM......cc..e",
        "e......................e",
        "e..RRRRRRRRRRRRRRRR....e",
        "e..RRRRRRRRRRRRRRRR....e",
        "e......................e",
        "e..mm....mm....mm..gg..e",
        "e......................e",
        "e....................p.e",
        "eeeeeeeeeeeeeeeeeeeeeeee"
      ],
      legenda: {
        ".": { tile: "piso_epoxi" }, e: { tile: "aco_chapa", solido: true },
        R: { tile: "maquina", solido: true }, M: { tile: "grua", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        c: { tile: "console", solido: true }, g: { tile: "caixote", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "☢️ Contenção · tampa do vaso do reator",
      luz: { cor: "#dff0e4", alpha: 0.12 },
      pontos: [
        { x: 8, y: 3, id: "deposito", rotulo: "Bocais com crosta" },
        { x: 16, y: 4, id: "barreira", rotulo: "Corte de tampa em exposição" },
        { x: 3, y: 1, id: "programa", rotulo: "Pasta do programa" },
        { x: 19, y: 1, id: "pressao", rotulo: "Cronograma da parada" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Sala da gerência da parada" }
      ],
      npcs: [
        { x: 4, y: 5, id: "noa", nome: "Noa", avatar: NOA, dir: 0 },
        { x: 10, y: 5, id: "igor", nome: "Igor", avatar: IGOR, dir: 0 },
        { x: 15, y: 5, id: "tess", nome: "Tess", avatar: TESS, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap07_b",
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
      local: "🏛️ Sala da gerência da parada",
      luz: { cor: "#ffe4bd", alpha: 0.09 },
      pontos: [{ x: 6, y: 5, id: "porta_contencao", rotulo: "Voltar à contenção" }],
      npcs: [{ x: 4, y: 2, id: "grant", nome: "Grant", avatar: GRANT, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_contencao: "A" },

    achados: {
      deposito: {
        ev: "deposito",
        bancada: {
          titulo: "A tampa, antes da limpeza", conceito: "Preservar a evidência antes de limpar",
          aviso: "Imagem ilustrativa gerada para o curso; não é foto da usina.",
          refs: ["Aula 07"],
          etapas: [
            { tipo: "marcar", img: "cap07_tampa.webp", larg: [1200, 675], alt: "Tampa de aço com dezenas de hastes e três crostas brancas em volta de algumas delas",
              descr: "Tampa de aço circular com parafusos em volta e muitas hastes verticais. Três crostas brancas cercam a base de algumas hastes.",
              instrucao: "Marque o que você fotografaria e investigaria antes de qualquer limpeza.",
              pista: "procure o que não foi montado ali.",
              fora: "Aqui é o fundo do ambiente, fora da tampa.",
              regioes: [
                { id: "crosta", x: 355, y: 545, l: 230, a: 230, nome: "crosta branca maior", certo: true, retorno: "Depósito de ácido bórico: a água do circuito passou por ali e secou. A crosta conta que houve vazamento e esconde o aço." },
                { id: "crosta2", x: 660, y: 460, l: 150, a: 170, nome: "crosta branca do meio", certo: true, retorno: "Depósito de ácido bórico: a água do circuito passou por ali e secou. A crosta conta que houve vazamento e esconde o aço." },
                { id: "crosta3", x: 848, y: 340, l: 84, a: 70, nome: "crosta branca do fundo", certo: true, retorno: "Depósito de ácido bórico, e justo o menor. Pequeno por fora não quer dizer pequeno por baixo." },
                { id: "paraf_e", x: 85, y: 480, l: 170, a: 380, nome: "parafusos da borda", retorno: "São os parafusos que prendem a tampa. Fazem parte da montagem e não mostram nada fora do lugar." },
                { id: "tampa", x: 610, y: 520, l: 900, a: 310, nome: "superfície da tampa", retorno: "Aqui o aço está à vista e liso. O que merece investigação é onde ele não está à vista." },
                { id: "hastes", x: 600, y: 180, l: 1000, a: 360, nome: "hastes dos acionamentos", retorno: "São as hastes das barras de controle. Desça até a base delas." }
              ] },
            { tipo: "escolher", instrucao: "A limpeza começa em uma hora. Qual ordem preserva a evidência?",
              pista: "o que se perde para sempre quando a crosta vai embora?",
              opcoes: [
                { t: "Fotografar a tampa inteira e lavar tudo", retorno: "A foto guarda a posição. A composição do depósito vai embora na água, e ninguém olhou o que havia embaixo." },
                { t: "Colher amostra, lavar e anotar o peso", retorno: "A amostra diz o que é. Sem foto, ninguém sabe de qual bocal veio, e o aço embaixo continua sem inspeção." },
                { t: "Fotografar, colher amostra, remover com registro e olhar embaixo", certo: true, retorno: "Isso. Primeiro o que não volta; depois o aço, que é a pergunta principal." }
              ] }
          ],
          registro: function () { return "Crosta branca na base dos bocais é evidência de vazamento: fotografar, amostrar, remover com registro e olhar o aço embaixo."; }
        },
        falas: ["Em volta de vários bocais há crostas brancas, algumas com dedos de espessura, escorrendo pela tampa.",
                "Um cartão de serviço colado no andaime: remover depósitos, 6 horas, equipe de limpeza. É o mesmo cartão do ciclo passado e do anterior."],
        prof: "Depósito é evidência. Registre, fotografe e investigue ANTES de limpar. O hábito de limpar primeiro destrói a única evidência disponível, e ele existe porque limpar é rápido e investigar não é."
      },
      programa: {
        ev: "programa",
        falas: ["A pasta do programa de controle de corrosão por ácido bórico está completa: procedimento, formulários, e a comunicação do regulador pedindo atenção ao tema.",
                "Os formulários dos últimos ciclos trazem a mesma frase: depósitos removidos, sem anomalias. Nenhum descreve o que havia embaixo, porque ninguém olhou."],
        prof: "Programa de mecanismo específico só vale se for executado e auditado. Este existe, tem procedimento e tem carimbo do regulador, e mesmo assim está sendo cumprido como tarefa de limpeza."
      },
      barreira: {
        ev: "barreira",
        falas: ["Numa vitrine de treinamento, um corte de tampa mostra a construção: aço-carbono espesso, e por dentro uma camada fina de aço inoxidável.",
                "O carbono é a barreira de pressão. O inoxidável é revestimento de compatibilidade química, com poucos milímetros."],
        prof: "Fixe a hierarquia: o que segura a pressão é o carbono. Se o carbono for consumido, o que resta é uma camada que nunca foi projetada para isso. Não existe barreira seguinte."
      },
      noa: {
        ev: "mecanismo",
        falas: [{ q: "noa", t: "Ácido bórico concentrado e quente sobre aço-carbono é um dos mecanismos mais bem descritos que eu conheço. Tem literatura, tem taxa, tem tudo." },
                { q: "noa", t: "E o gatilho é banal: uma trinca fina num bocal, vazamento, evaporação, e o ácido fica lá, cada vez mais concentrado." },
                { q: "noa", t: "Eu escrevi um memorando sugerindo inspeção direta sob os depósitos. Recebi de volta com a observação de que não havia indicação de vazamento ativo." }],
        prof: "Repare no círculo que se fechou contra ela: não há indicação de vazamento ativo porque ninguém olha embaixo do depósito, e não se olha embaixo do depósito porque não há indicação de vazamento ativo."
      },
      igor: {
        falas: [{ q: "igor", t: "Eu tiro a crosta, lavo, e a tampa fica limpa. É o que está no meu cartão de serviço, e é o que eu faço há anos." },
                { q: "igor", t: "Se alguém quiser olhar embaixo antes, precisa dizer, porque o meu prazo é de horas e a limpeza vem antes da liberação da área." }]
      },
      tess: {
        ev: "taxa",
        bancada: {
          titulo: "Taxa × tempo", conceito: "Taxa de corrosão e perda de parede",
          aviso: "Conta da Aula 07 com taxa constante, para dar a ordem de grandeza.",
          refs: ["Aula 07"],
          etapas: [
            { tipo: "prever", instrucao: "A corrosão do exemplo, 0,2 mm por ano, leva 0,8 mm em quatro anos. Ácido bórico concentrado e quente, nos mesmos quatro anos, leva cerca de:",
              depois: "Previsão guardada. Confira na régua.",
              opcoes: [{ t: "150 mm", certo: true }, { t: "15 mm", volta: "São 38 mm por ano, e não 4." }, { t: "1,5 mm", volta: "A taxa neste ácido é quase 200 vezes a do exemplo." }] },
            { tipo: "regua", varia: { instrucao: "Na mesma taxa, quanto tempo consome 114 mm de aço?", pista: "divida 114 por 38.", aceita: [3, 3], alvo: 3, linha: [114, "114 mm"], antes: "Ainda não chegou a 114 mm. Avance.", depois: "Passou de 114 mm. Volte.", certo: "Três anos. A 0,2 mm por ano, seriam 570." }, instrucao: "A 38 mm por ano, quanto tempo de vazamento basta para consumir 76 mm de aço, cerca de três polegadas?",
              rotulo: "Tempo de vazamento contínuo", un: "anos", min: 0, max: 5, passo: 0.25, inicio: 0.5, casas: 2, aceita: [2, 2], alvo: 2,
              pista: "perda é taxa vezes tempo. Divida 76 por 38.",
              leitura: function (t) { return w.Bancada.num(t, 2) + " anos → " + w.Bancada.num(perda(t)) + " mm de aço"; },
              desenhar: function (t) {
                return w.Bancada.grafico({ x: [0, 5], y: [0, 200], mx: [0, 1, 2, 3, 4, 5], my: [0, 50, 100, 150, 200], ex: "anos de vazamento", ey: "aço perdido (mm)",
                  f: perda, v: t, linhas: [{ y: 76, t: "76 mm" }], alt: "Perda de aço crescendo em linha reta com o tempo", leitura: this.leitura(t) });
              },
              retorno: function (t) { return t < 2 ? "Ainda não chegou a 76 mm. Avance." : "Passou de 76 mm. Volte."; },
              certo: function (t, r) { return "Dois anos. Em quatro são 152 mm, cerca de seis polegadas" + ". À taxa do exemplo, 0,2 mm por ano, os mesmos 76 mm levariam 380 anos."; } }
          ],
          registro: function (r) { return "Previ " + ["150", "15", "1,5"][r[0].previu] + " mm em quatro anos; a conta dá 152 mm. O intervalo entre paradas não pode ser escolhido sem a taxa do mecanismo."; }
        },
        falas: [{ q: "tess", t: "Se eu assumir vazamento contínuo e a taxa que a literatura dá para ácido bórico quente, da ordem de 38 milímetros por ano, quatro anos levam seis polegadas de aço." },
                { q: "tess", t: "Ninguém fez essa conta. Para fazê-la seria preciso escrever a palavra vazamento num documento, e aí a parada muda de tamanho." }],
        prof: "Taxa vezes tempo. É a conta mais simples da disciplina e a mais evitada, porque o resultado dela obriga a agir. Não fazer a conta é uma forma de decidir."
      },
      pressao: {
        ev: "pressao",
        falas: ["No cronograma da parada, cada bloco tem custo estimado por hora. O total de um dia a mais é um número grande e com nome de responsável.",
                "Do lado, nenhuma linha estima o custo de não olhar embaixo do depósito. Esse custo não tem data e não tem dono."],
        prof: "A assimetria que atravessa o curso inteiro: o custo da parada é visível, imediato e tem nome; o custo da falha é futuro, difuso e ainda não existe como problema. Nenhuma organização é neutra diante disso."
      }
    },

    decisor: { npc: "grant", elenco: "grant", cargo: "gerência da parada de recarga" },
    gate: {
      incompleto: "Você quer estender a parada com {n} de {total} observações? Traga o resto e a gente conversa.",
      pedeLaudo: "A espinha primeiro: o que ameaça a tampa, o que revelaria isso a tempo, e o que se faz com a informação. Depois falamos de cronograma.",
      posLaudo: "Corrosão por ácido bórico sob os depósitos, inspeção visual direta da superfície, e não fechar antes de olhar. Continue, e olhe o relógio."
    },
    laudo: {
      dano: ["Fadiga térmica dos bocais pelos ciclos de aquecimento e resfriamento",
             "Corrosão do aço-carbono da tampa por ácido bórico concentrado e quente, a partir de vazamento por trinca em bocal",
             "Fragilização por irradiação do aço da tampa"],
      deteccao: ["Inspeção visual da tampa após a limpeza, como já é feita",
                 "Remoção controlada dos depósitos com registro e inspeção visual direta da superfície embaixo deles",
                 "Monitoramento de radiação na contenção"],
      decisao: ["Limpar e seguir o cronograma, registrando o volume de depósito removido",
                "Limpar e antecipar a inspeção para a próxima parada, com escopo ampliado",
                "Não liberar a tampa antes da inspeção direta sob os depósitos, com registro fotográfico e medição de espessura remanescente"],
      corretas: { dano: 1, deteccao: 1, decisao: 2 }
    },

    objecoes: [
      { texto: "Esses depósitos aparecem em toda usina do tipo. É uma condição conhecida, e nós limpamos todo ciclo. Onde está a novidade?",
        errado: "Ser comum não é o mesmo que ser inofensivo. Que evidências mostram o que o depósito significa?",
        respostas: [
          { ev: "deposito", ganho: 25, reacao: "Nós limpamos e nunca olhamos embaixo. Dito assim, a gente vem apagando a evidência há anos." },
          { ev: "mecanismo", ganho: 25, reacao: "E o mecanismo é bem descrito: vazamento, evaporação, ácido concentrado sobre carbono. Prossiga." }
        ] },
      { texto: "Nós temos um programa específico para ácido bórico, aprovado, com procedimento. Não estamos ignorando o assunto.",
        errado: "O programa existe e não está sendo executado como programa. Que evidências mostram isso?",
        respostas: [
          { ev: "programa", ganho: 30, reacao: "Formulários preenchidos com 'sem anomalias' sem que ninguém tenha olhado embaixo. Isso é um programa cumprido como tarefa de limpeza." },
          { ev: "taxa", ganho: 20, reacao: "E ninguém fez a conta de taxa vezes tempo porque isso obrigaria a escrever a palavra vazamento. Continue." }
        ] },
      { texto: "Cada dia de parada a mais custa uma fortuna em energia de reposição, e eu respondo por isso na segunda-feira.",
        errado: "A comparação está sendo feita entre um custo com dono e um custo sem dono. Que evidências dimensionam o outro lado?",
        respostas: [
          { ev: "barreira", ganho: 25, reacao: "Se o carbono for consumido, o que sobra é um revestimento de poucos milímetros que nunca foi projetado para segurar isso. Não há barreira depois." },
          { ev: "pressao", ganho: 20, reacao: "E o meu cronograma tem custo por hora enquanto o outro lado não tem linha nenhuma. Está bem: a tampa não é liberada antes." }
        ] }
    ],

    vitoria: {
      alternativa: "Grant segura a liberação da tampa. Os depósitos são removidos com registro fotográfico e a superfície embaixo é inspecionada diretamente: há perda de metal em volta de dois bocais, ainda de poucos milímetros. O reparo é feito nessa parada, com três dias de extensão e uma conversa desagradável na segunda-feira. O programa de ácido bórico passa a exigir inspeção direta sob depósito antes de qualquer limpeza, e a usina compartilha o achado com a indústria.",
      real: "Em 2002, numa parada de recarga de uma usina nuclear em Ohio, inspetores encontraram uma cavidade na tampa do vaso de pressão do reator, ao lado de um bocal de acionamento de barra de controle. Ela media cerca de 4 por 5 polegadas e tinha aproximadamente 6 polegadas de profundidade: mais de seis polegadas de aço-carbono tinham sido consumidas, e o que restava como barreira de pressão era o revestimento de aço inoxidável, com cerca de 0,3 polegada. O mecanismo foi corrosão por ácido bórico, e a degradação progrediu provavelmente ao longo de vários anos, passando despercebida por no mínimo quatro. A força-tarefa do órgão regulador concluiu que a usina não garantiu atenção adequada às questões de segurança, que a experiência operacional relevante não havia sido revisada, e que o programa de controle de corrosão por ácido bórico não foi adequadamente executado nem sua implementação adequadamente revisada pelo regulador. O episódio reorganizou a inspeção de tampas de reator, com exigência de inspeção visual direta da superfície, sob os depósitos.",
      refs: ["Relatório da força-tarefa do órgão regulador sobre o caso da tampa do vaso (2002)",
             "Referências da Aula 07 do pack"]
    },
    derrota: {
      real: "Grant agradece, mantém o cronograma e a tampa é liberada. Ciclos depois, em 2002, inspetores encontram uma cavidade de cerca de 4 por 5 polegadas e 6 de profundidade ao lado de um bocal: mais de seis polegadas de aço-carbono consumidas, restando como barreira de pressão um revestimento de cerca de 0,3 polegada. A degradação levou anos e passou despercebida por no mínimo quatro. Havia programa, procedimento e comunicação do regulador. A evidência estava toda na contenção; faltou entrar na ordem certa.",
      refs: ["Relatório da força-tarefa do regulador (2002)", "Referências da Aula 07 do pack"],
      dica: "Contra a normalidade dos depósitos, mostre que ninguém olha embaixo. Contra a defesa do programa, mostre os formulários com 'sem anomalias'. Contra o custo da parada, mostre que abaixo do carbono não há barreira."
    }
  });
})(window);
