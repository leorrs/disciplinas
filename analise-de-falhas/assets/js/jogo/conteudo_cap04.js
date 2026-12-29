/* ============================================================
   Chrono Falha — conteudo_cap04.js
   Capítulo 4 (Aula 04): Hyatt Regency, Kansas City, julho de 1981,
   dois dias antes do baile de chá. Missão: convencer o engenheiro
   do hotel a interditar as passarelas por causa da mudança de
   conexão que dobrou a carga na viga-caixão.
   NPCs fictícios representativos; epílogo factual (refs Aula 04).
   ============================================================ */
(function (w) {
  "use strict";

  var KRAMM = { sprite: "af_walter_kramm", corpo: "A", pele: 1, cabelo: { estilo: 5, cor: 6 }, mobilidade: "pe", roupa: "terno", oculos: true };
  var DORIS = { sprite: "af_doris", corpo: "B", pele: 4, cabelo: { estilo: 7, cor: 0 }, mobilidade: "pe", roupa: "uniforme" };
  var ELI = { sprite: "fig_beni", corpo: "A", pele: 2, cabelo: { estilo: 2, cor: 1 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var NORA = { sprite: "af_nora", corpo: "B", pele: 0, cabelo: { estilo: 4, cor: 4 }, mobilidade: "cadeira", roupa: "campo", oculos: true };

  w.Capitulo.montar({
    id: "cap04", aula: 4,
    titulo: "Capítulo 4: as passarelas do átrio",
    epoca: "Hyatt Regency · Kansas City · julho de 1981",
    conceitoChave: "fratura dúctil por sobrecarga e área resistente",
    viagem: { ano: 1981, lugar: "KANSAS CITY", detalhe: "15 de julho · o átrio sendo preparado para o baile" },
    kit: "Paquímetro e caderneta de cargas",
    cartao: {
      titulo: "HOTEL HYATT REGENCY",
      sub: "Kansas City · 15 de julho de 1981 · dois dias antes do baile de chá",
      texto: "Depois de amanhã, à noite, mais de mil e quinhentas pessoas vão lotar o átrio para o " +
             "baile de chá, e algumas centenas vão subir nas passarelas suspensas para ver de cima. " +
             "As conexões que seguram essas passarelas não são as do projeto original. Ninguém aqui sabe disso.",
      botao: "Entrar em 1981 ▶"
    },
    elenco: {
      kramm: { nome: "Eng. Walter Kramm", tag: "engenharia do hotel", av: KRAMM },
      doris: { nome: "Doris", tag: "governança do hotel", av: DORIS },
      eli: { nome: "Eli", tag: "montador da obra", av: ELI },
      nora: { nome: "Nora", tag: "desenhista projetista", av: NORA }
    },
    chegada: [
      "Você está no átrio do Hyatt. Olhe para cima: três passarelas penduradas por hastes. A do terceiro andar fica de lado. A do quarto segura a do segundo.",
      "Seis evidências aqui embaixo e lá em cima. Aula 04 na veia: procure o que já ESCOOU, o que já deformou. Fratura dúctil avisa antes de romper, e alguém precisa saber ler o aviso."
    ],

    ev: {
      desenho: { nome: "O desenho que mudou na obra", conceito: "Alteração de projeto sem recálculo",
        texto: "Duas pranchas lado a lado. No projeto: UMA haste contínua atravessa a passarela do quarto andar e segue até a do segundo, cada viga segurando só o próprio peso. No que foi construído: a haste foi cortada em duas, deslocadas, e a de baixo se pendura na viga de cima. A conexão do quarto andar passou a carregar as DUAS passarelas." },
      porca: { nome: "A porca e a área que ela apoia", conceito: "Área resistente insuficiente",
        texto: "A haste atravessa a viga-caixão e é presa por porca e arruela. Toda a carga passa por um anel de poucos centímetros quadrados de chapa, na solda longitudinal entre os dois perfis U que formam a caixa. É o ponto mais fino de toda a corrente, e é o que menos aparece." },
      deformacao: { nome: "A viga-caixão já cedeu", conceito: "Escoamento: o aviso antes da ruptura",
        texto: "Sob a porca, a chapa da viga do quarto andar está visivelmente embarrigada para baixo, e a tinta abriu em linhas finas ao redor da arruela. Isso não é montagem torta: é aço que já passou do escoamento e ficou deformado. A peça está avisando." },
      dimples: { nome: "A peça que arrancou na obra", conceito: "Fratura dúctil: empescoçamento e dimples",
        texto: "No depósito, uma conexão descartada durante a montagem, onde a porca arrancou pela chapa. A borda do furo está afinada e esticada, com aspecto acinzentado e fibroso. Ao microscópio seria um tapete de alvéolos: rasgamento dúctil por sobrecarga, não fadiga, não fragilidade." },
      multidao: { nome: "O plano do baile de chá", conceito: "Carga real acima da de projeto",
        texto: "O cronograma da governança: banda no átrio, público nas passarelas para ver a pista de cima. Estimativa da casa: mais de sessenta pessoas por passarela, em pé, muitas dançando no lugar, no ritmo. Gente parada já é carga; gente marcando o compasso junta é carga que pulsa." },
      teto: { nome: "O átrio que já desabou uma vez", conceito: "Sinal precursor ignorado",
        texto: "Registro de obra de outubro de 1979: uma área grande do teto do átrio desabou durante a construção. Ninguém morreu, o cronograma engoliu o susto e a conexão das passarelas nunca foi reexaminada. A obra já tinha dito, uma vez, que a supervisão estava frouxa." }
    },

    mapaA: {
      sala: "cap04_a",
      linhas: [
        "TTTTTTTTTTTTTTTTTTTTTTTT",
        "T..ttttt..pp..ttttt....T",
        "T.......gg..gg.........T",
        "T..GG..............GG..T",
        "T..GG..............GG..T",
        "T........mm............T",
        "T..cc....mm.......qq...T",
        "T......................T",
        "T..gg.........gg.......T",
        "TTTTTTTTTTTTTTTTTTTTTTTT"
      ],
      legenda: {
        ".": { tile: "tapete" }, T: { tile: "parede", solido: true },
        t: { tile: "ponte_pista", solido: true }, p: { tile: "porta", solido: true },
        g: { tile: "guarda_corpo", solido: true }, G: { tile: "grua", solido: true },
        m: { tile: "mesa", solido: true }, c: { tile: "console", solido: true },
        q: { tile: "quadro", solido: true }
      },
      spawn: { x: 11, y: 8 },
      local: "🏨 Átrio do Hyatt Regency · 15/07/1981",
      luz: { cor: "#ffe9c9", alpha: 0.12 },
      pontos: [
        { x: 4, y: 1, id: "deformacao", rotulo: "Conexão do 4º andar" },
        { x: 9, y: 2, id: "porca", rotulo: "Porca e arruela da haste" },
        { x: 18, y: 6, id: "teto", rotulo: "Livro de ocorrências da obra" },
        { x: 3, y: 8, id: "dimples", rotulo: "Peça descartada no depósito" },
        { x: 10, y: 1, id: "porta_esc", rotulo: "Escritório da obra" }
      ],
      npcs: [
        { x: 6, y: 5, id: "eli", nome: "Eli", avatar: ELI, dir: 0 },
        { x: 15, y: 7, id: "doris", nome: "Doris", avatar: DORIS, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap04_b",
      linhas: [
        "##############",
        "#..qq....gg..#",
        "#............#",
        "#..mmmm......#",
        "#..mmmm..cc..#",
        "#......p.....#",
        "##############"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        m: { tile: "mesa", solido: true }, q: { tile: "quadro", solido: true },
        g: { tile: "caixote", solido: true }, c: { tile: "console", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 7, y: 4 },
      local: "📐 Escritório da obra · pranchas sobre a mesa",
      luz: { cor: "#cdd9ff", alpha: 0.10 },
      pontos: [
        { x: 5, y: 3, id: "desenho", rotulo: "As duas pranchas" },
        { x: 7, y: 5, id: "porta_atrio", rotulo: "Voltar ao átrio" }
      ],
      npcs: [
        { x: 3, y: 2, id: "kramm", nome: "Eng. Walter Kramm", avatar: KRAMM, dir: 0 },
        { x: 10, y: 3, id: "nora", nome: "Nora", avatar: NORA, dir: 0 }
      ]
    },
    portas: { porta_esc: "B", porta_atrio: "A" },

    achados: {
      desenho: {
        ev: "desenho",
        bancada: {
          titulo: "A conta que ninguém refez", conceito: "Caminho da carga numa ligação", quando: "depois", aviso: "Esquema sem escala. Cargas do exemplo da Aula 04.", refs: ["Aula 04"],
          etapas: [
            { tipo: "escolher", desenho: function () { return w.Bancada.hastes(); }, instrucao: "Cada passarela põe 45 kN na ligação. Quanto a porca do 4º andar segura em cada projeto?",
              pista: "siga a haste de baixo. No que foi construído, em que ela se pendura?",
              opcoes: [
                { t: "45 kN nos dois: as passarelas são as mesmas", retorno: "O peso é o mesmo, mas o caminho mudou. A haste de baixo agora se pendura na viga de cima." },
                { t: "90 kN nos dois: são duas passarelas", retorno: "Na haste contínua, a passarela de baixo se apoia na própria haste, e não na porca de cima." },
                { t: "45 kN no original e 90 kN no construído", certo: true, retorno: "Isso. A mesma porca passou a segurar as duas passarelas." }
              ] },
            { tipo: "regua", varia: { instrucao: "E para manter um fator de 1,5? Ache a maior carga na porca.", pista: "divida a resistência, 90 kN, pelo fator.", aceita: [60, 60], alvo: 60, linha: [1.5, "fator 1,5"], antes: "O fator ainda passa de 1,5. Cabe mais carga.", depois: "O fator já caiu abaixo de 1,5.", certo: "60 kN. Uma passarela, de 45 kN, cabe. Duas, não." }, instrucao: "A ligação resiste a 90 kN. Leve a carga ao valor do que foi construído e leia o fator de segurança.",
              pista: "é o valor da etapa anterior: duas passarelas de 45 kN.", rotulo: "Carga na porca do 4º andar", un: "kN", min: 30, max: 120, passo: 5, inicio: 45, casas: 0, aceita: [90, 90], alvo: 90,
              leitura: function (r) { return w.Bancada.num(r) + " kN → fator de segurança " + w.Bancada.num(90 / r, 2); },
              desenhar: function (r) { return w.Bancada.grafico({ x: [30, 120], y: [0, 3], mx: [30, 45, 60, 75, 90, 105, 120], my: [0, 1, 2, 3], ex: "carga na porca (kN)", ey: "fator de segurança",
                f: function (v) { return 90 / v; }, v: r, linhas: [{ y: 1, t: "limite: 1" }], alt: "Fator de segurança por carga na porca", leitura: this.leitura(r) }); },
              retorno: function (r) { return r < 90 ? "Falta carga: com " + w.Bancada.num(r) + " kN, você ainda não pendurou as duas passarelas." : "Passou: são duas passarelas de 45 kN."; },
              certo: function () { return "O fator caiu de 2 para 1. A ligação ficou sem nenhuma folga."; } },
            { tipo: "marcar", img: "af_caixao.webp", larg: [1200, 675], descr: "Perfil caixão aberto na frente, atravessado por um tirante vertical, com uma porca por baixo", alt: "Maquete de uma ligação com tirante e porca",
              aviso: "Imagem gerada por computador, sem escala. Maquete, e não a peça do hotel.",
              instrucao: "Quando a porca sustenta o perfil, por onde a carga passa de um para o outro? Marque.",
              pista: "siga o tirante até a peça que segura o perfil por baixo.", fora: "Procure o ponto de apoio entre as duas peças.",
              regioes: [
                { id: "porca", x: 581, y: 497, l: 322, a: 146, nome: "Chapa inferior junto à porca", certo: true, retorno: "Isso. Toda a carga passa pela pequena área em volta do furo. Forçada demais, a chapa cede e a porca a atravessa." },
                { id: "parede", x: 1046, y: 296, l: 112, a: 248, nome: "Parede lateral", retorno: "A parede liga as duas chapas. Procure onde o perfil se apoia na porca." },
                { id: "tirante", x: 585, y: 92, l: 158, a: 94, nome: "Tirante acima do perfil", retorno: "Aqui a carga já está no tirante. Procure onde o perfil a passou para ele." },
                { id: "superior", x: 285, y: 188, l: 360, a: 75, nome: "Chapa superior", retorno: "O tirante só atravessa esta chapa. Aqui não há porca apoiada." }
              ] }
          ],
          registro: function () { return "A troca da haste dobrou a carga na porca do 4º andar: de 45 para 90 kN. O fator de segurança caiu de 2 para 1."; }
        },
        falas: ["Duas pranchas na mesa, a original e a de fabricação. Na original, uma haste única e contínua desce do teto, atravessa a passarela do quarto andar e continua até a do segundo.",
                "Na de fabricação, a haste foi cortada em duas, com a de baixo presa na VIGA da passarela de cima. Mais fácil de montar, ninguém precisa rosquear metros de haste.",
                "E a conta muda: a conexão do quarto andar, que antes segurava uma passarela, agora segura duas."],
        prof: "Aí está. Sobrecarga não precisa de vilão: precisa de uma mudança que pareceu detalhe de montagem e ninguém recalculou. Dobrar a carga numa conexão é dividir a margem de segurança pela metade."
      },
      nora: {
        falas: [{ q: "nora", t: "Essa alteração veio da fabricação por telefone. Eu redesenhei porque me pediram, achei que alguém do cálculo tinha aprovado." },
                { q: "nora", t: "Ninguém me mandou verificar. E, sinceramente, eu não teria como: eu desenho, não calculo. Só que o desenho virou a obra." }]
      },
      porca: {
        ev: "porca",
        falas: ["Subindo até a conexão: a haste passa por um furo na viga-caixão e é presa por baixo com porca e arruela.",
                "Toda a carga das duas passarelas atravessa um anelzinho de chapa em volta desse furo, bem em cima da solda que une os dois perfis U da caixa. Poucos centímetros quadrados decidem tudo."],
        prof: "Escreva isso do jeito que o engenheiro vai entender: tensão é força dividida por ÁREA. Você dobrou a força e manteve uma área ridícula. A conta não fecha nem no papel."
      },
      deformacao: {
        ev: "deformacao", requer: "porca",
        trava: ["Melhor entender primeiro por onde a carga passa nessa conexão. Suba até a porca."],
        falas: ["A chapa da viga, logo abaixo da arruela, está embarrigada para baixo. A tinta abriu em linhas finas ao redor.",
                "Não é montagem torta. É metal que já escoou e ficou assim, deformado de vez. A estrutura já gastou a reserva plástica dela, e está pedindo socorro em silêncio."],
        prof: "Guarde essa: a fratura dúctil AVISA. Escoamento, deformação visível, tinta rachando. É o aviso mais barato da engenharia e o mais ignorado. Frágil não avisa, dúctil avisa, e ninguém olha."
      },
      dimples: {
        ev: "dimples",
        bancada: {
          titulo: "O que o microscópio mostra", conceito: "Fratura dúctil", aviso: "Imagem de comparação, em liga de alumínio, e não da peça do hotel. Recortada.", refs: ["Aula 04", "Foto: Bob Clemintime, CC BY-SA 4.0, Wikimedia Commons"],
          etapas: [
            { tipo: "escolher", img: "dimples.webp", larg: [1200, 700], alt: "Micrografia eletrônica: superfície coberta de covinhas arredondadas",
              instrucao: "A borda do furo está esticada e fibrosa. No MEV, uma fratura assim se parece com esta. Como o metal rompeu?",
              pista: "covinhas arredondadas são vazios que cresceram e se juntaram.",
              opcoes: [
                { t: "Aos poucos, um ciclo por vez", retorno: "Fadiga deixa estrias: linhas paralelas e regulares. Aqui há covinhas." },
                { t: "Esticando, até os vazios se juntarem", certo: true, retorno: "Isso. São os alvéolos, ou dimples: fratura dúctil." },
                { t: "De repente, por planos do cristal", retorno: "Clivagem deixa facetas planas e brilhantes, e não covinhas." }
              ] },
            { tipo: "escolher", instrucao: "O que essa forma de romper dá a quem inspeciona a passarela em uso?",
              pista: "pense no que a chapa faz antes de rasgar.",
              opcoes: [
                { t: "Pode dar aviso: a chapa deforma antes de romper", certo: true, retorno: "Isso. A chapa embarrigada e a tinta rachada são o aviso. Falta alguém agir." },
                { t: "Nada: a ruptura dúctil não dá sinal", retorno: "Quem não dá sinal é a fratura frágil. A dúctil deforma antes." },
                { t: "Um prazo: a deformação cresce devagar", retorno: "O aviso não tem prazo. Mais carga pode romper a ligação no mesmo dia." }
              ] }
          ],
          registro: function () { return "Alvéolos nesta região: fratura dúctil. Com a chapa embarrigada, aponta para sobrecarga."; }
        },
        falas: ["No depósito, uma conexão que foi descartada durante a montagem: a porca simplesmente arrancou através da chapa, deixando um rasgo redondo.",
                "A borda do furo está afinada, esticada, cinza e fibrosa. Isso é aço que se alongou até não poder mais. Sobrecarga pura."],
        prof: "Superfície fibrosa e cinza com afinamento na borda: rasgamento dúctil. No MEV, dimples. Se fosse frágil seria brilhante e facetada, se fosse fadiga teria marcas de praia. Cada uma tem cara própria, e a Aula 04 é sobre esta."
      },
      eli: {
        falas: [{ q: "eli", t: "Fui eu que montei aquilo. Do jeito do desenho novo, que veio pronto. Do jeito antigo a gente ia rosquear haste por doze metros de rosca, com a passarela balançando." },
                { q: "eli", t: "Reclamei do embarrigado da chapa quando apertamos a porca. Disseram que era normal, que assenta com o tempo. Assentar para BAIXO, é?" }]
      },
      doris: {
        ev: "multidao",
        falas: [{ q: "doris", t: "O baile de chá é depois de amanhã, sete da noite. A banda toca no piso do átrio e o pessoal adora assistir de cima, das passarelas." },
                { q: "doris", t: "Da última vez tinha gente demais lá em cima, todo mundo batendo pé no ritmo. Balançou tanto que eu segurei no corrimão. Achei bonito, na hora." }],
        prof: "Gente parada é carga. Gente dançando junta é carga que PULSA, e ainda por cima em sincronia. Ela acabou de te dar a magnitude e a dinâmica no mesmo depoimento."
      },
      teto: {
        ev: "teto",
        falas: ["O livro de ocorrências da obra, outubro de 1979: uma área enorme do teto do átrio desabou durante a construção.",
                "Ninguém se feriu. Reconstruíram, o cronograma engoliu o episódio, e nenhuma revisão estrutural foi refeita nas passarelas."],
        prof: "Esse é o argumento que abre a porta do gabinete. Não é profecia: é um precedente REAL, nesta obra, dizendo que a supervisão falhou uma vez. Você só está pedindo que olhem de novo."
      }
    },

    decisor: { npc: "kramm", elenco: "kramm", cargo: "engenharia predial do hotel" },
    gate: {
      incompleto: "Você quer que eu interdite as passarelas na véspera do maior evento do ano com {n} de {total} anotações? Traga tudo, com desenho e número, ou não traga nada.",
      pedeLaudo: "Está bem, você juntou material. Antes das conclusões: monte na minha frente o que se observa, qual é a física e qual é a causa de fundo. Eu quero ver se isso tem espinha.",
      posLaudo: "Escoamento na chapa... porque a conexão carrega o dobro... porque mudaram a haste. Ainda não estou convencido a interditar, mas continue."
    },
    laudo: {
      modo: ["Ruptura súbita das conexões, com as passarelas caindo sobre o piso do átrio",
             "Trincamento progressivo das hastes ao longo de anos de uso",
             "Corrosão das conexões pela umidade do átrio"],
      mecanismo: ["Fadiga de alto ciclo pelas pisadas do público",
                  "Sobrecarga: a porca arranca através da chapa da viga-caixão, por rasgamento dúctil",
                  "Fratura frágil do aço da haste no frio do ar-condicionado"],
      causa: ["Excesso de público além do previsto no memorial do hotel",
              "Aço da haste fora de especificação",
              "A mudança de uma haste contínua para duas hastes dobrou a carga na conexão do 4º andar, sem recálculo nem revisão de projeto"],
      corretas: { modo: 0, mecanismo: 1, causa: 2 },
      retornos: {
        modo: { 1: "Não há marca de trinca antiga nas hastes. Quem cedeu foi a chapa em volta da porca.", 2: "Nenhuma evidência traz corrosão. A chapa está deformada, e não comida." },
        mecanismo: { 0: "A peça do depósito é fibrosa e esticada. Fadiga deixaria marcas de praia.", 2: "Fratura frágil não estica a borda do furo. Aqui ela está afinada." },
        causa: { 0: "O público é a carga final. A ligação já estava sem folga antes dele: veja as pranchas.", 1: "Ninguém achou defeito no aço. O que mudou foi o caminho da carga." }
      }
    },

    objecoes: [
      { texto: "Isso está montado e de pé há um ano. Se fosse cair, já teria caído. Estrutura que aguenta um ano aguenta uma festa.",
        errado: "Tempo de pé não é margem de segurança. Que evidências mostram que a estrutura JÁ está trabalhando além do limite, agora, parada?",
        respostas: [
          { ev: "deformacao", ganho: 25, reacao: "A chapa embarrigada sob a porca... eu passei por baixo daquilo cem vezes e li como acabamento ruim. Continue." },
          { ev: "porca", ganho: 15, reacao: "Um anel de poucos centímetros quadrados segurando duas passarelas. Dito assim, dá arrepio." }
        ] },
      { texto: "A conexão foi construída conforme o desenho aprovado. Eu tenho a prancha carimbada na gaveta. Não é problema do hotel.",
        errado: "A prancha da gaveta é justamente o ponto. Que evidência mostra que o que está lá em cima não é o que foi projetado?",
        respostas: [{ ev: "desenho", ganho: 30,
          reacao: "...Uma haste virou duas. E a de baixo se pendura na viga de cima. Eu nunca comparei as duas pranchas lado a lado. Meu Deus." }] },
      { texto: "Mesmo que a margem esteja apertada, cancelar o baile custa uma fortuna e a minha cabeça. Preciso de mais do que uma chapa entortada.",
        errado: "Ele precisa de um cenário concreto e de um precedente. Que evidências mostram o carregamento de depois de amanhã e o histórico desta obra?",
        respostas: [
          { ev: "multidao", ganho: 20, reacao: "Sessenta pessoas por passarela batendo pé no ritmo da banda... Isso não é carga estática, é uma marreta cadenciada." },
          { ev: "teto", ganho: 20, reacao: "O teto de setenta e nove. Eu estava aqui. Se a supervisão falhou naquilo, pode ter falhado nisto. Está bem." },
          { ev: "dimples", ganho: 15, reacao: "E existe uma peça no depósito onde a porca JÁ arrancou pela chapa, na montagem. Isso não é teoria, é um ensaio que a obra fez sem querer." }
        ] }
    ],

    vitoria: {
      alternativa: "Kramm interdita as três passarelas na manhã do dia 16 e transfere o baile para o piso do átrio, com a banda no palco improvisado. Um escritório independente confere a conexão em dois dias e condena o detalhe. As passarelas voltam meses depois, com hastes contínuas e apoios dimensionados. Na noite de 17 de julho de 1981, o átrio do Hyatt fica cheio, barulhento e inteiro.",
      real: "Na nossa linha do tempo, ninguém comparou as pranchas. Em 17 de julho de 1981, durante o baile de chá, as passarelas do segundo e do quarto andar desabaram sobre o átrio lotado: 114 mortos e mais de 200 feridos, o pior colapso estrutural dos Estados Unidos até então. A investigação do NBS (hoje NIST) mostrou que a carga máxima estimada no colapso chegou a 31% da capacidade última prevista pelo código, e que mesmo o detalhe original já era insuficiente. Os engenheiros responsáveis perderam o registro profissional, e o caso virou aula obrigatória de ética e de revisão de alterações de projeto no mundo inteiro.",
      refs: ["MARSHALL et al. (1982), NBSIR 82-2465 — investigação do colapso",
             "PFRANG; MARSHALL (1982), Civil Engineering ASCE",
             "Referências da Aula 04 do pack"]
    },
    derrota: {
      real: "Kramm agradece, arquiva as anotações e a festa acontece. Em 17 de julho de 1981, com o átrio lotado e o público batendo pé nas passarelas, a conexão do quarto andar rasga: 114 mortos, mais de 200 feridos. A investigação do NBS depois mostraria que a carga máxima estimada no colapso chegou a 31% da capacidade última prevista pelo código, e que a mudança de haste única para haste dupla dobrara a carga sem que ninguém refizesse a conta.",
      refs: ["MARSHALL et al. (1982), NBSIR 82-2465", "Referências da Aula 04 do pack"],
      dica: "Kramm decide com medo do prejuízo e da própria cabeça. Cada objeção dele tem UMA evidência: contra 'está de pé há um ano', o escoamento já visível; contra 'foi conforme o desenho', as duas pranchas lado a lado; contra 'custa caro cancelar', a carga da festa e o teto de 1979."
    }
  });
})(window);
