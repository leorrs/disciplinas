/* ============================================================
   Chrono Prognóstico — conteudo_cap12.js
   Capítulo 12 (Aula 12): sede de um fabricante de pneus, começo de
   2000, antes de a agência abrir investigação. Missão: convencer a
   direção a ler o próprio banco de sinistros como dado de
   confiabilidade e recolher o produto. NPCs fictícios; refs Aula 12.
   ============================================================ */
(function (w) {
  "use strict";

  var BRODY = { sprite: "fig_grant", corpo: "A", pele: 0, cabelo: { estilo: 5, cor: 5 }, mobilidade: "pe", roupa: "terno" };
  var ADAO = { sprite: "fig_adao", corpo: "A", pele: 4, cabelo: { estilo: 1, cor: 0 }, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var HELGA = { sprite: "fig_sue", corpo: "B", pele: 1, cabelo: { estilo: 6, cor: 2 }, mobilidade: "pe", roupa: "uniforme" };
  var TOMAS = { sprite: "fig_beni", corpo: "A", pele: 2, cabelo: { estilo: 2, cor: 1 }, mobilidade: "pe", roupa: "macacao", barba: true };

  /* regra de três da Aula 12: zero falhas em N milhões de unidades → taxa máxima, por milhão, a 95% */
  function taxaMax(n) { return 3 / n; }

  w.Capitulo.montar({
    id: "cap12", aula: 12,
    titulo: "Capítulo 12: o banco que ninguém leu como taxa",
    epoca: "Sede do fabricante · começo de 2000",
    conceitoChave: "confiabilidade e dados de campo: o sinal está no banco de sinistros",
    viagem: { ano: 2000, lugar: "SEDE DO FABRICANTE, EUA", detalhe: "começo do ano · antes de qualquer investigação oficial" },
    kit: "Planilha de sinistros por lote e por planta",
    cartao: {
      titulo: "DEPARTAMENTO DE SINISTROS E GARANTIA",
      sub: "começo de 2000 · milhões de produtos em campo, nenhum recolhimento em curso",
      texto: "O departamento de sinistros existe por razão jurídica: ele registra reclamações, " +
             "acidentes e acordos, com data, produto e descrição. Nenhum engenheiro de confiabilidade " +
             "jamais abriu esse banco. Não há investigação oficial em curso e nenhuma obrigação legal " +
             "de reportar dados de campo a regulador nenhum. Você tem hoje.",
      botao: "Entrar em 2000 ▶"
    },
    elenco: {
      brody: { nome: "Brody", tag: "direção de produto e qualidade", av: BRODY },
      adao: { nome: "Adão", tag: "engenharia de confiabilidade", av: ADAO },
      helga: { nome: "Helga", tag: "departamento de sinistros", av: HELGA },
      tomas: { nome: "Tomás", tag: "produção, planta de Illinois", av: TOMAS }
    },
    chegada: [
      "Corredor de escritório, arquivos, planilhas e telefone tocando. Nenhuma fumaça, nenhum estrondo, nenhuma urgência aparente.",
      "Seis evidências. Este é o único capítulo em que a máquina te leva a um escritório, e é o que tem o maior número de mortos: a informação já existe, dentro de casa, e ninguém a leu como taxa."
    ],

    ev: {
      banco: { nome: "O banco de sinistros", conceito: "Base de confiabilidade disfarçada",
        texto: "O departamento de sinistros registra, desde o começo dos anos 90, cada reclamação e cada acidente relatado, com data, produto, medida e descrição do evento. É um banco de dados de falhas com anos de histórico, mantido por razão jurídica, e por isso nunca foi lido por ninguém com olhos de engenharia." },
      modo: { nome: "O modo de falha se repete", conceito: "Um mecanismo, não eventos avulsos",
        texto: "Lendo as descrições dos casos, o mesmo relato aparece dezenas de vezes: a banda de rodagem se solta em movimento, o veículo perde estabilidade e, num utilitário alto, capota. Não é uma coleção de acidentes diferentes: é um único modo de falha, repetido, com assinatura própria." },
      idade: { nome: "As falhas crescem com a idade do produto", conceito: "Beta maior que um",
        texto: "Cruzando data de fabricação com data do sinistro, a frequência de eventos cresce fortemente com a idade do produto. Isso é o desgaste da curva da banheira: taxa crescente, dano dependente do tempo e da condição de uso. Numa população assim, esperar mais não estabiliza nada, piora." },
      populacao: { nome: "A diferença entre lotes e plantas", conceito: "O sinal mais forte é a diferença",
        texto: "Separando os sinistros por planta de fabricação e por período, a taxa não é uniforme: uma planta concentra desproporcionalmente os casos. Diferença entre populações é o sinal mais forte que existe em dados de campo, porque não depende de saber a taxa absoluta: basta comparar." },
      censura: { nome: "Os que não falharam também são dado", conceito: "Dado censurado é dado",
        texto: "Para transformar contagem de sinistros em taxa é preciso saber quantas unidades daquele lote foram vendidas e há quanto tempo estão rodando. Esses números existem na produção e na expedição, e nunca foram cruzados com o banco de sinistros. Sem eles, há episódios; com eles, há confiabilidade." },
      dever: { nome: "Ninguém é obrigado a contar nada", conceito: "O regulador vê o que lhe reportam",
        texto: "Não existe, hoje, obrigação de reportar periodicamente a um regulador os dados agregados de sinistros, reclamações, garantia e relatórios de campo. O regulador só enxerga o que chega por reclamação individual de consumidor. Quem tem o banco é a empresa, e quem tem o poder de recolher também. Pela conta da Aula 12, com Weibull e Poisson: zero falhas não é taxa zero. Com 10 mil unidades sem nenhuma falha reportada, a maior taxa compatível, a 95%, ainda é de cerca de 3 em 10 mil; demonstrar 1 em um milhão exigiria cerca de 3 milhões de unidades sem falha. O silêncio do regulador é ausência de dado, e não prova de segurança." }
    },

    mapaA: {
      sala: "cap12_a",
      linhas: [
        "############",
        "#..qq...cc.#",
        "#..........#",
        "#..mm..mm..#",
        "#..........#",
        "#..mm..mm..#",
        "#..........#",
        "#........p.#",
        "############"
      ],
      legenda: {
        ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        c: { tile: "console", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 6, y: 6 },
      local: "🗄️ Departamento de sinistros e garantia · 2000",
      luz: { cor: "#f2e8d8", alpha: 0.10 },
      pontos: [
        { x: 3, y: 1, id: "banco", rotulo: "Arquivo de sinistros" },
        { x: 8, y: 1, id: "populacao", rotulo: "Terminal de produção" },
        { x: 3, y: 5, id: "dever", rotulo: "Pasta de assuntos regulatórios" },
        { x: 9, y: 7, id: "porta_sala", rotulo: "Sala da direção" }
      ],
      npcs: [
        { x: 3, y: 2, id: "adao", nome: "Adão", avatar: ADAO, dir: 0 },
        { x: 8, y: 2, id: "helga", nome: "Helga", avatar: HELGA, dir: 0 },
        { x: 8, y: 4, id: "tomas", nome: "Tomás", avatar: TOMAS, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap12_b",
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
      local: "🏛️ Sala da direção de produto e qualidade",
      luz: { cor: "#ffe4bd", alpha: 0.09 },
      pontos: [{ x: 6, y: 5, id: "porta_sinistros", rotulo: "Voltar ao departamento" }],
      npcs: [{ x: 4, y: 2, id: "brody", nome: "Brody", avatar: BRODY, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_sinistros: "A" },

    achados: {
      banco: {
        ev: "banco",
        falas: ["Nas estantes, pastas de sinistros organizadas por ano, desde o começo dos anos 90. Cada uma com data, produto, medida e descrição do evento.",
                "É um banco de dados de falhas com quase uma década de histórico. Ele existe por razão jurídica, e por isso nunca esteve na mesa de nenhum engenheiro."],
        prof: "Banco de sinistro é banco de confiabilidade, se alguém o ler assim. Na sua planta, os equivalentes são as ordens de serviço corretivas, o consumo de sobressalentes e os registros de garantia."
      },
      populacao: {
        ev: "populacao",
        falas: ["No terminal de produção, os volumes por lote, por planta e por período estão todos ali, com data de expedição.",
                "Esse número nunca foi cruzado com o banco de sinistros. Separando os casos por planta, uma delas concentra desproporcionalmente os eventos."],
        prof: "Diferença entre populações é o sinal mais forte que existe em dados de campo, porque não exige conhecer a taxa absoluta. Basta comparar lote com lote, planta com planta, ano com ano."
      },
      dever: {
        ev: "dever",
        bancada: {
          titulo: "O que o silêncio prova", conceito: "O que a ausência de falhas demonstra",
          aviso: "Regra de três da Aula 12: zero falhas, limite superior de 95%, com registro completo.",
          refs: ["Aula 12"],
          etapas: [
            { tipo: "prever", instrucao: "Dez mil unidades acompanhadas pelo mesmo tempo, com registro completo e nenhuma falha. O que dá para afirmar sobre a taxa?",
              depois: "Previsão guardada. Veja na régua quanto silêncio é preciso.",
              opcoes: [{ t: "Que é zero", volta: "Nenhuma falha vista não é taxa zero." }, { t: "Que é menor que 1 em um milhão", volta: "Para isso seriam precisos cerca de 3 milhões de unidades." }, { t: "Que não passa de cerca de 3 em 10 mil", certo: true }] },
            { tipo: "regua", varia: { instrucao: "Com 95% de confiança, qual é o menor número de unidades sem falha, em milhões, que demonstra 2 em um milhão?", pista: "a maior taxa compatível é 3 dividido pelo número de unidades.", aceita: [1.45, 1.55], alvo: 1.5, linha: [2, "2 por milhão"], antes: "Com tão poucas unidades, a taxa ainda pode passar de 2 por milhão.", depois: "Já passou do necessário. Volte até a linha.", certo: "1,5 milhão. Aceitar o dobro da taxa corta a prova pela metade." }, instrucao: "Qual é o menor número de unidades sem falha, em milhões, que demonstra 1 em um milhão?",
              rotulo: "Unidades sem nenhuma falha", un: "milhões", min: 0.5, max: 6, passo: 0.1, inicio: 1, casas: 1, aceita: [2.95, 3.05], alvo: 3,
              pista: "a maior taxa compatível é 3 dividido pelo número de unidades.",
              leitura: function (n) { return w.Bancada.num(n, 1) + (n < 2 ? " milhão" : " milhões") + " sem falha → taxa de até " + w.Bancada.num(taxaMax(n), 2) + " por milhão"; },
              desenhar: function (n) {
                return w.Bancada.grafico({ x: [0.5, 6], y: [0, 6], mx: [1, 2, 3, 4, 5, 6], my: [0, 1, 2, 3, 4, 5, 6], ex: "milhões de unidades sem falha", ey: "taxa máxima (por milhão)",
                  f: taxaMax, v: n, linhas: [{ y: 1, t: "1 por milhão" }], alt: "Taxa máxima compatível caindo com o número de unidades sem falha", leitura: this.leitura(n) });
              },
              retorno: function (n) { return n < 2.95 ? "Com tão poucas unidades, a taxa ainda pode ser maior que 1 por milhão." : "Já passou do necessário. Volte até a linha."; },
              certo: function (n, r) { return "Cerca de 3 milhões, sem uma única falha. " + "Zero falhas em dez mil só permite afirmar, com 95% de confiança, até 3 em 10 mil."; } }
          ],
          registro: function () { return "Zero falhas não é taxa zero: demonstrar 1 em um milhão pede cerca de 3 milhões de unidades sem falha. E aqui nem registro completo existe."; }
        },
        falas: ["Na pasta de assuntos regulatórios, a confirmação: não há obrigação de reportar periodicamente ao regulador os dados agregados de sinistros, reclamações, garantia e relatórios de campo.",
                "O regulador só enxerga o que chega por reclamação individual de consumidor. O banco é da empresa, e a decisão de recolher também."],
        prof: "O regulador só vê o que lhe reportam. Guarde essa frase: ela explica por que o dever de reportar vale mais que o dever de investigar, porque vem antes."
      },
      adao: {
        ev: "idade",
        falas: [{ q: "adao", t: "Eu peguei uma amostra dos casos e cruzei data de fabricação com data do sinistro. A frequência cresce forte com a idade do produto." },
                { q: "adao", t: "Isso é desgaste, não aleatório. Taxa crescente. Numa população assim, esperar não estabiliza: piora, e piora rápido no fim." },
                { q: "adao", t: "Eu pedi acesso formal ao banco inteiro. Me responderam que aquilo é matéria jurídica e não de engenharia." }],
        prof: "Ele fez a análise certa com a amostra que conseguiu, e esbarrou na parede que decide o capítulo: o dado existe e pertence a outra área. O buraco não é técnico, é de fluxo de informação."
      },
      helga: {
        ev: "modo",
        bancada: {
          titulo: "Um relato, dezenas de vezes", conceito: "Reconhecer um padrão de falha",
          aviso: "Corte ilustrativo de um pneu radial, sem marca nem escala.",
          refs: ["Aula 12"],
          etapas: [
            { tipo: "marcar", img: "cap12_pneu.webp", larg: [1200, 672], alt: "Corte de um pneu: blocos da banda em cima, duas camadas de cintas de aço e a lona da carcaça",
              descr: "Corte de pneu. Em cima, os blocos da banda de rodagem; abaixo, duas fileiras de fios de aço que terminam perto do ombro; mais abaixo, a lona.",
              instrucao: "Nos relatos, a banda se solta e leva junto uma cinta de aço. Marque onde essa separação tende a começar.",
              pista: "a borracha dobra a cada volta. Onde o aço acaba e só ela continua?",
              fora: "Aqui não há pneu. Marque sobre o corte.",
              regioes: [
                { id: "ponta", x: 832, y: 260, l: 180, a: 150, nome: "ponta das cintas de aço", certo: true, retorno: "Isso. Na ponta, o aço rígido acaba e a borracha absorve toda a deformação, a cada volta. A trinca nasce ali e corre entre as cintas." },
                { id: "meio", x: 370, y: 240, l: 740, a: 130, nome: "meio das cintas", retorno: "No meio, aço e borracha trabalham juntos. Vá até onde o aço acaba." },
                { id: "banda", x: 480, y: 110, l: 960, a: 140, nome: "blocos da banda", retorno: "Aqui o desgaste é visível e esperado. O descolamento começa mais fundo." },
                { id: "lona", x: 450, y: 360, l: 900, a: 70, nome: "lona da carcaça", retorno: "Nos relatos, a carcaça fica no veículo. O que sai é a banda, que está acima das cintas." },
                { id: "flanco", x: 1030, y: 400, l: 200, a: 540, nome: "flanco", retorno: "O flanco dobra muito, mas não é ele que se separa nos relatos." }
              ] },
            { tipo: "escolher", instrucao: "Dezenas de motoristas, em estradas diferentes, descrevem a mesma separação. Antes de achar a causa, isso já mostra:",
              pista: "o que todos esses casos têm em comum?",
              opcoes: [
                { t: "Vários acidentes sem relação entre si", retorno: "Eventos sem relação teriam histórias diferentes. Aqui a história é a mesma." },
                { t: "Um modo de falha que se repete", certo: true, retorno: "Isso. Muda o motorista e muda a estrada, e a falha se repete. O comum é o pneu." },
                { t: "Que a causa é a pressão baixa", retorno: "Ela entra na investigação, mas os relatos ainda não dizem a causa. Dizem o que falha, e como." }
              ] }
          ],
          registro: function () { return "Um único modo de falha: a separação começa na ponta das cintas. Relatos que se repetem são dado de confiabilidade."; }
        },
        falas: [{ q: "helga", t: "Eu leio esses relatos o dia inteiro há anos. Depois de um tempo você começa a reconhecer o texto." },
                { q: "helga", t: "É sempre a mesma história: a banda se solta rodando, o carro puxa e capota. Muda o nome, muda a estrada, mas o relato é o mesmo." },
                { q: "helga", t: "Eu já comentei isso. Me disseram que cada caso é um caso, e que juntar casos é o trabalho do advogado da outra parte." }],
        prof: "A pessoa que mais sabe sobre o modo de falha desta empresa não é engenheira e não tem a quem contar. Repare que ela reconheceu um padrão que nenhuma análise de projeto encontrou."
      },
      tomas: {
        ev: "censura",
        falas: [{ q: "tomas", t: "Volume de produção por lote eu tenho todo. Quantos saíram, quando, para onde." },
                { q: "tomas", t: "Ninguém nunca me pediu isso para cruzar com reclamação. Pedem para faturamento e para estoque." }],
        prof: "Sem o denominador não existe taxa: existe contagem. E o denominador está aqui, com ele, a duas salas do banco de sinistros, esperando alguém pedir."
      }
    },

    decisor: { npc: "brody", elenco: "brody", cargo: "direção de produto e qualidade" },
    gate: {
      incompleto: "Você quer que eu recolha milhões de produtos com {n} de {total} observações? Volte com o caso inteiro.",
      pedeLaudo: "A espinha primeiro: o que ameaça o produto, o que revelaria isso a tempo, e o que se faz com a informação. Depois falamos de recolhimento.",
      posLaudo: "Separação de banda com taxa crescente, leitura do banco de sinistros como confiabilidade, e recolher. Continue. E o número que você está pedindo tem nove dígitos."
    },
    laudo: {
      dano: ["Perda de pressão por permeação, levando a sobreaquecimento",
             "Separação entre cintas, com destacamento da banda de rodagem em movimento, dependente de idade, carga e pressão",
             "Ruptura do talão por instalação inadequada nas oficinas"],
      deteccao: ["Aguardar reclamações individuais de consumidores chegarem ao regulador",
                 "Ler o banco de sinistros como dado de confiabilidade, cruzando com volumes de produção por lote e por planta",
                 "Ensaio acelerado de laboratório em amostras novas"],
      decisao: ["Continuar acompanhando os casos individualmente, como sempre foi feito",
                "Emitir orientação de calibragem aos revendedores e monitorar o efeito",
                "Recolher os produtos das famílias e das plantas identificadas, e reportar os dados de campo ao regulador por iniciativa própria"],
      corretas: { dano: 1, deteccao: 1, decisao: 2 }
    },

    objecoes: [
      { texto: "Cada um desses casos foi tratado individualmente, com acordo ou defesa. Juridicamente está tudo resolvido.",
        errado: "Resolver casos um a um é o oposto de enxergar um mecanismo. Que evidências mostram que existe um padrão?",
        respostas: [
          { ev: "modo", ganho: 30, reacao: "A mesma história, dezenas de vezes, e a pessoa que mais lê esses relatos já tinha percebido. Isso não é coleção de casos, é um modo de falha." },
          { ev: "banco", ganho: 25, reacao: "E o banco tem quase dez anos de histórico que nenhum engenheiro abriu. Prossiga." }
        ] },
      { texto: "Sem dado estatístico eu não recolho nada. Quantas falhas por milhão? Você tem esse número?",
        errado: "O número é calculável hoje, com o que já existe na casa. Que evidências mostram como?",
        respostas: [
          { ev: "censura", ganho: 25, reacao: "O volume por lote está na produção e nunca foi cruzado com reclamação. Então eu tenho o denominador e nunca pedi." },
          { ev: "populacao", ganho: 30, reacao: "E separando por planta, uma delas concentra os casos. Isso eu entendo sem estatística nenhuma. Continue." }
        ] },
      { texto: "Nenhum órgão nos notificou, nenhuma investigação foi aberta. Por que agir antes de sermos obrigados?",
        errado: "Justamente porque a obrigação não existe. Que evidências mostram o que isso significa?",
        respostas: [
          { ev: "dever", ganho: 25, reacao: "O regulador só vê o que lhe reportam, e ninguém é obrigado a reportar. Então o silêncio dele não é informação nenhuma." },
          { ev: "idade", ganho: 25, reacao: "E a taxa cresce com a idade da população em campo. Esperar não estabiliza: piora. Está bem. Prepare o recolhimento." }
        ] }
    ],

    vitoria: {
      alternativa: "Brody manda cruzar o banco de sinistros com os volumes de produção e o resultado chega em duas semanas: a taxa por milhão dispara numa família de produto e numa planta específica. O recolhimento é anunciado por iniciativa da empresa, antes de qualquer investigação oficial, e os dados de campo são enviados ao regulador junto com a análise. A empresa passa a manter um fluxo permanente entre sinistros, garantia e engenharia de confiabilidade, e a leitura mensal desse banco vira rotina.",
      real: "Em 2 de maio de 2000, a agência norte-americana de segurança rodoviária abriu investigação sobre pneus que podiam sofrer separação de banda de rodagem: havia 90 reclamações, com 33 acidentes, 27 feridos e 4 mortes. Em 9 de agosto de 2000, o fabricante anunciou o recolhimento de 14,4 milhões de pneus da mesma medida, de dois modelos fabricados em várias plantas e de um terceiro fabricado na planta de Decatur, Illinois. Cerca de 6,5 milhões ainda estavam em uso nos Estados Unidos. As reclamações de separação de banda presentes no banco de sinistros do próprio fabricante, envolvendo os pneus recolhidos e os sob análise, estavam associadas a 74 mortes e mais de 350 feridos, na posição de março de 2001. A análise de engenharia examinou mais de 700 reclamações de campo e, em 4 de outubro de 2001, a agência decidiu em caráter inicial que existia defeito relacionado à segurança. Somando todas as fontes do banco de reclamações do regulador, as separações estavam associadas a 192 mortes e mais de 500 feridos. Em 1º de novembro de 2000 foi aprovada a lei que criou a obrigação de reporte antecipado de dados de campo: produção, incidentes com morte ou lesão, sinistros, reclamações, garantia e relatórios de campo.",
      refs: ["NHTSA, relatório de análise de engenharia e decisão inicial EA00-023 (2001)",
             "TREAD Act, Public Law 106-414 (2000)",
             "Referências da Aula 12 do pack"]
    },
    derrota: {
      real: "Brody agradece, pede um estudo para o comitê de produto e o assunto segue tratado caso a caso. Em maio de 2000 a agência abre investigação; em agosto, o fabricante anuncia o recolhimento de 14,4 milhões de produtos, dos quais cerca de 6,5 milhões ainda estão em uso. As reclamações no banco de sinistros da própria empresa estavam associadas a 74 mortes e mais de 350 feridos, e o banco do regulador, somando todas as fontes, chegou a 192 mortes e mais de 500 feridos. A informação não faltava: faltava o dever de olhar. A lei aprovada em novembro de 2000 criou justamente o reporte antecipado de dados de campo.",
      refs: ["NHTSA, EA00-023 (2001)", "TREAD Act (2000)", "Referências da Aula 12 do pack"],
      dica: "Contra o tratamento caso a caso, mostre a repetição do modo e o banco de dez anos. Contra a exigência de estatística, mostre que o denominador está na produção e que a diferença entre plantas já basta. Contra o silêncio do regulador, mostre que ninguém é obrigado a reportar."
    }
  });
})(window);
