/* ============================================================
   Chrono Método — conteudo_cap07.js
   Capítulo 7 (Aula 07): Laboratórios Bell, Murray Hill, dezembro
   de 2001, os gráficos repetidos. Missão: convencer a chefe de
   departamento a exigir dados brutos, caderno datado e replicação
   independente antes da próxima submissão.
   NPCs fictícios; Schön, a comissão de 2002 e a história real
   ficam no cartão e no epílogo (refs da Aula 07).
   ============================================================ */
(function (w) {
  "use strict";

  var KESSLER = { sprite: "mc_kessler", corpo: "B", pele: 0, cabelo: { estilo: 2, cor: 6 }, mobilidade: "pe", roupa: "terno", oculos: true };
  var RAJ = { sprite: "mc_raj", corpo: "A", pele: 4, cabelo: { estilo: 2, cor: 0 }, mobilidade: "pe", roupa: "jaleco" };
  var MEI = { sprite: "mc_mei", corpo: "B", pele: 2, cabelo: { estilo: 5, cor: 0 }, mobilidade: "pe", roupa: "campo" };
  var LARS = { sprite: "mc_lars", corpo: "A", pele: 0, cabelo: { estilo: 1, cor: 6 }, mobilidade: "pe", roupa: "terno", barba: true };

  w.Capitulo.montar({
    id: "cap07", aula: 7,
    titulo: "Capítulo 7: os gráficos repetidos",
    epoca: "Laboratórios Bell · Murray Hill · dezembro de 2001",
    conceitoChave: "integridade: registro, replicação e a responsabilidade de quem assina",
    viagem: { ano: 2001, lugar: "MURRAY HILL", detalhe: "dezembro · os Laboratórios Bell" },
    kit: "Caderno datado e mapa de riscos éticos",
    cartao: {
      titulo: "OS GRÁFICOS REPETIDOS",
      sub: "Murray Hill · dezembro de 2001 · um artigo a cada oito dias",
      texto: "O laboratório mais famoso da física aplicada tem uma estrela: um jovem pesquisador que publica um artigo " +
             "novo a cada oito dias, em revistas de capa, com resultados que ninguém consegue reproduzir. Dezessete " +
             "coautores assinam sem ver um arquivo bruto. Uma pesquisadora de patentes acabou de notar a mesma curva em " +
             "dois trabalhos diferentes. A próxima submissão à Science é na sexta-feira.",
      botao: "Entrar em 2001 ▶",
      citacao: { texto: "Se quisermos preservar uma sociedade livre, um objetivo desejável não basta para justificar o uso da coerção.",
                 autor: "Friedrich A. Hayek, The Constitution of Liberty (1960)" }
    },
    elenco: {
      kessler: { nome: "Dra. Kessler", tag: "chefe de departamento", av: KESSLER },
      raj: { nome: "Raj", tag: "pós-doutorando, tenta replicar", av: RAJ },
      mei: { nome: "Mei", tag: "pesquisadora de patentes", av: MEI },
      lars: { nome: "Lars", tag: "coautor sênior", av: LARS }
    },
    chegada: [
      "Você está no laboratório de dispositivos dos Laboratórios Bell. A estrela do prédio publica a cada oito dias; ninguém reproduz nada; e uma curva de ruído acabou de aparecer duas vezes.",
      "Seis evidências entre o laboratório e a sala da chefe. Aula 07 na veia: o que é integridade, o que é FFP, quem descobre a fraude e o que uma retratação custa a quem assinou. Quem decide é a chefe de departamento, e ela mede pela produtividade."
    ],

    ev: {
      curvas: { nome: "A mesma curva de ruído em dois artigos diferentes", conceito: "FFP: fabricação e falsificação",
        sec: "sec-ffp", secTitulo: "As três más condutas clássicas: FFP",
        texto: "Dois artigos, dois dispositivos, duas temperaturas, e a mesma curva, ruído por ruído, ponto por ponto. Ruído de medição não se repete: se a curva é igual, um dos dois dados não foi medido. Fabricação ou falsificação; erro honesto não desenha o mesmo ruído duas vezes." },
      caderno: { nome: "Sem caderno de laboratório, sem dado bruto", conceito: "Integridade: o que se relata tem de ser conferível",
        sec: "sec-integridade", secTitulo: "O que é integridade científica",
        texto: "Pedidos os dados brutos, a resposta: os arquivos foram apagados por falta de espaço em disco, e os dispositivos foram descartados. Sem caderno datado e sem arquivo original, ninguém pode conferir; e conferir é exatamente o que a integridade exige." },
      replicacao: { nome: "Ninguém reproduz, nem no prédio", conceito: "Casos reais: o resultado que ninguém reproduz",
        sec: "sec-casos", secTitulo: "Casos reais documentados",
        texto: "Seis meses tentando reproduzir o dispositivo com a mesma receita, aqui e em dois laboratórios de fora. Nada. Todo mundo culpa a própria mão; ninguém pergunta se o problema é o dado. Nos casos reais, é assim que a fraude sempre começou a aparecer." },
      coautores: { nome: "Coautores que não viram os dados", conceito: "Reputação: quem assina responde",
        sec: "sec-reputacao", secTitulo: "Reputação: o capital de longo prazo",
        texto: "Dezenas de artigos no ano, dezessete coautores diferentes, um nome em todos. Nenhum coautor viu um arquivo bruto; todos assinaram. Quem assina responde: dezessete reputações penduradas num dado que ninguém conferiu." },
      retratacao: { nome: "O que uma retratação custa", conceito: "Retrações: o custo cai sobre a área inteira",
        sec: "sec-retracoes", secTitulo: "Retrações em números",
        texto: "O aviso de retratação de outro caso: o artigo removido da literatura, as citações dele contaminadas, anos de trabalho de terceiros construídos sobre um dado que não existia. Uma retratação não apaga só um artigo; apaga a confiança em tudo o que se apoiou nele." },
      denuncia: { nome: "Quem avisa e como", conceito: "Quem descobre a fraude: a vigilância distribuída",
        sec: "sec-deteccao", secTitulo: "Quem descobre a fraude",
        texto: "Quem notou a curva repetida foi quem montava as figuras da patente, não um comitê. A fraude é descoberta por muitos olhos independentes; o que falta, quase sempre, é o caminho para levar o que se viu, com data, a quem pode exigir os dados." }
    },

    mapaA: {
      sala: "cap07_a",
      linhas: [
        "######################",
        "#..cc....Gee....ZZ...#",
        "#....................#",
        "#...mm.......mm......#",
        "#....................#",
        "#..bb..........bb....#",
        "#....................#",
        "#.........pp.........#",
        "######################"
      ],
      legenda: {
        ".": { tile: "chao_lab" }, "#": { tile: "parede", solido: true },
        c: { tile: "console", solido: true },
        G: { tile: "chao_lab", solido: true, obj: "prateleira" }, e: { tile: "chao_lab", solido: true },
        Z: { tile: "maquina", solido: true }, m: { tile: "mesa", solido: true },
        b: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 10, y: 4 },
      local: "🧪 Laboratório de dispositivos · Bell Labs · dezembro de 2001",
      luz: { cor: "#cdd9ff", alpha: 0.10 },
      pontos: [
        { x: 3, y: 1, id: "curvas", rotulo: "Tela: dois artigos lado a lado" },
        { x: 9, y: 1, id: "caderno", rotulo: "Prateleira: os cadernos de laboratório" },
        { x: 10, y: 7, id: "porta_chefe", rotulo: "Sala da chefe de departamento" }
      ],
      npcs: [
        { x: 7, y: 2, id: "raj", nome: "Raj", avatar: RAJ, dir: 0 },
        { x: 17, y: 4, id: "mei", nome: "Mei", avatar: MEI, dir: 1 },
        { x: 4, y: 6, id: "lars", nome: "Lars", avatar: LARS, dir: 2 }
      ]
    },

    mapaB: {
      sala: "cap07_b",
      linhas: [
        "##############",
        "#..qq...mmm..#",
        "#............#",
        "#............#",
        "#............#",
        "#.....p......#",
        "##############"
      ],
      legenda: {
        ".": { tile: "carpete" }, "#": { tile: "parede", solido: true },
        q: { tile: "quadro", solido: true }, m: { tile: "mesa", solido: true },
        p: { tile: "porta", solido: true }
      },
      spawn: { x: 6, y: 4 },
      local: "🏢 Sala da chefe de departamento · a lista de artigos do ano",
      luz: { cor: "#e9dccb", alpha: 0.10 },
      pontos: [
        { x: 3, y: 1, id: "coautores", rotulo: "Quadro: os artigos e os coautores do ano" },
        { x: 8, y: 1, id: "retratacao", rotulo: "Mesa: o aviso de retratação de outro caso" },
        { x: 6, y: 5, id: "porta_lab", rotulo: "Voltar ao laboratório" }
      ],
      npcs: [
        { x: 10, y: 3, id: "kessler", nome: "Dra. Kessler", avatar: KESSLER, dir: 1 }
      ]
    },
    portas: { porta_chefe: "B", porta_lab: "A" },

    achados: {
      curvas: {
        bancada: {
          titulo: "Três curvas, dois artigos", conceito: "Indícios de má conduta científica", aviso: "Curvas de treino, geradas por computador, e não as dos artigos do caso.", refs: ["Aula 07"],
          etapas: [
            { tipo: "escolher", desenho: function () { return w.Bancada.ruido(); }, instrucao: "Três medições de dispositivos diferentes. Olhe só o tremor de cada curva. Quais têm o mesmo ruído?",
              pista: "compare os picos, um por um, da esquerda para a direita.",
              opcoes: [
                { t: "A e B", retorno: "Os picos de A e de B caem em lugares diferentes. Em medições independentes, o ruído costuma variar." },
                { t: "B e C", retorno: "Veja o maior pico de cada uma: não estão no mesmo lugar." },
                { t: "A e C", certo: true, retorno: "Isso. C é A mais alta e esticada. Pico por pico, é o mesmo tremor." }
              ] },
            { tipo: "escolher", instrucao: "O que esse achado autoriza você a fazer agora?",
              pista: "você tem um sinal forte, e ainda não ouviu a explicação.",
              opcoes: [
                { t: "Pedir os dados brutos das duas medições", certo: true, retorno: "Isso. É muito improvável que dois ruídos independentes coincidam pico por pico. Quem mediu tem de mostrar os arquivos." },
                { t: "Avisar a imprensa de que houve fraude", retorno: "Pode ter sido troca de figura. Primeiro os dados, pelo caminho certo." },
                { t: "Esperar que alguém da revista perceba", retorno: "Quem viu tem de dizer, por escrito e com data. Muitos esperam, e ninguém fala." }
              ] }
          ],
          registro: function () { return "Ruídos independentes quase nunca coincidem pico por pico. Duas curvas com o mesmo ruído pedem os dados brutos das duas medições."; }
        },
        falas: [
          "Na tela, dois artigos abertos lado a lado: dois dispositivos diferentes, duas temperaturas diferentes, e a mesma curva de ruído, ponto por ponto.",
          "Ruído de medição não se repete. Se a curva é igual, um dos dois dados não foi medido."
        ],
        ev: "curvas",
        prof: "FFP, Aula 07: fabricação é inventar dado; falsificação é manipular dado real. Erro honesto não desenha o mesmo ruído duas vezes. Guarde a figura."
      },
      caderno: {
        falas: [
          "Na prateleira, os cadernos de laboratório do grupo. O do autor mais produtivo do prédio está quase vazio, e os arquivos de medição, dizem, foram apagados por falta de espaço em disco. Os dispositivos, descartados.",
          "Sem caderno datado e sem arquivo original, ninguém confere. E conferir é exatamente o que a integridade exige."
        ],
        ev: "caderno",
        prof: "Integridade, Aula 07: coerência entre o que se faz e o que se relata, e rastreabilidade para que outros verifiquem. Dado que ninguém pode conferir não é dado, é afirmação."
      },
      raj: {
        falas: [
          { q: "raj", t: "Faz seis meses que eu tento reproduzir o dispositivo dele, com a mesma receita. Nada. Nem aqui, nem nos dois laboratórios de fora que tentaram." },
          { q: "raj", t: "Todo mundo acha que o problema é a nossa mão. Ninguém pergunta se o problema é o dado." },
          "Um resultado que ninguém reproduz, nem no mesmo prédio, é o sinal que os casos reais sempre deram."
        ],
        ev: "replicacao",
        prof: "Casos reais, Aula 07: os grandes fraudadores passaram por todos os filtros formais. O que os expôs foi replicação que falhava e olhos independentes que estranharam. Seis meses sem reproduzir é um dado."
      },
      mei: {
        bancada: {
          titulo: "Quantos olhos", conceito: "Revisão independente", quando: "depois", aviso: "A chance de 25% por leitor é o exemplo da Aula 07.", refs: ["Aula 07"],
          etapas: [
            { tipo: "regua", varia: { instrucao: "E para passar de 95% de chance de alguém perceber? No mínimo, quantos leitores?", pista: "continue multiplicando 0,75 até sobrar menos de 5%.", aceita: [11, 11], alvo: 11, linha: [95, "95%"], antes: "Ainda não chega a 95%.", depois: "Já passou de 95% antes disso. Ache o menor número.", certo: "Onze leitores. De 80% para 95%, a equipe quase dobra." }, instrucao: "Cada leitor percebe o problema sozinho em 25% das vezes. No mínimo, quantos leitores independentes para passar de 80% de chance de alguém perceber?",
              pista: "todos falham juntos em 0,75 × 0,75 × 0,75... O resto é a chance de alguém ver.", rotulo: "Leitores independentes", un: "leitores", min: 1, max: 12, passo: 1, inicio: 2, casas: 0, aceita: [6, 6], alvo: 6,
              leitura: function (n) { return w.Bancada.num(n) + (n > 1 ? " leitores" : " leitor") + " → " + w.Bancada.num(100 * (1-Math.pow(0.75, n))) + "% de chance"; },
              desenhar: function (n) { return w.Bancada.grafico({ x: [1, 12], y: [0, 100], mx: [1, 3, 5, 7, 9, 11], my: [0, 20, 40, 60, 80, 100], ex: "leitores independentes", ey: "chance de alguém perceber (%)",
                f: function (v) { return 100 * (1-Math.pow(0.75, v)); }, v: n, linhas: [{ y: 80, t: "80%" }], alt: "Chance de alguém perceber por número de leitores", leitura: this.leitura(n) }); },
              retorno: function (n) { return n < 6 ? "Ainda não chega a 80%." : "Já passou de 80% antes disso. Ache o menor número."; },
              certo: function () { return "Seis leitores: 82%. Dois pareceristas, sozinhos, dão só 44%."; } },
            { tipo: "escolher", instrucao: "Dezessete coautores assinaram. Por que isso não garante dezessete leitores?",
              pista: "a conta só vale para quem olha por conta própria.",
              opcoes: [
                { t: "Porque são poucos para um artigo", retorno: "Dezessete seriam mais que suficientes, se cada um tivesse olhado." },
                { t: "Porque assinar não mostra que cada um abriu os dados", certo: true, retorno: "Isso. Quem só confia no olhar do vizinho não acrescenta verificação independente." },
                { t: "Porque coautor não pode conferir o próprio artigo", retorno: "Pode e deve. Quem assina responde." }
              ] }
          ],
          registro: function () { return "Seis leitores independentes, a 25% cada, passam de 80%. Coautor que não abre os dados não conta como leitor."; }
        },
        falas: [
          { q: "mei", t: "Eu preparo as patentes. Ao montar as figuras de dois pedidos diferentes, vi a mesma curva. Falei com o advogado; ele disse que não é problema jurídico." },
          { q: "mei", t: "Eu não sei a quem contar sem parecer invejosa. Ele é a estrela do laboratório." },
          "Quem descobre a fraude quase nunca é o comitê: é quem olha de perto e tem coragem de dizer."
        ],
        ev: "denuncia",
        prof: "Quem descobre a fraude, Aula 07: uma vigilância distribuída de muitos olhos independentes, não uma autoridade central. O caminho é registrar o que viu, com data, e levar a quem pode exigir os dados."
      },
      lars: {
        falas: [
          { q: "lars", t: "Eu assino os artigos dele porque desenhei os dispositivos. Os dados? Ele mede sozinho, à noite. Eu nunca vi um arquivo bruto." },
          { q: "lars", t: "Dezessete coautores e nenhum viu o dado. Se der errado, o nome de todos vai junto." }
        ]
      },
      coautores: {
        falas: [
          "No quadro da chefe, a lista dos artigos do ano: dezenas de trabalhos, dezessete coautores diferentes, e um nome em todos. Nenhum coautor viu um arquivo bruto; todos assinaram.",
          "Quem assina responde. Dezessete reputações penduradas num dado que ninguém conferiu."
        ],
        ev: "coautores",
        prof: "Reputação, Aula 07: o ativo mais valioso e mais frágil. Assinar é responder, e pele em jogo é o que mantém o sistema honesto. Coautor que não viu o dado apostou a reputação no escuro."
      },
      retratacao: {
        falas: [
          "Na mesa, o aviso de retratação de outro caso, de outro laboratório: o artigo removido da literatura, as citações dele contaminadas, dois anos de trabalho de terceiros construídos sobre um dado que não existia.",
          "Uma retratação não apaga só um artigo; apaga a confiança em tudo o que se apoiou nele."
        ],
        ev: "retratacao",
        prof: "Retrações em números, Aula 07: cada caso corrói a confiança de uma área inteira. Exigir o dado antes de submeter custa uma semana; retratar custa carreiras."
      }
    },

    decisor: { elenco: "kessler", npc: "kessler", cargo: "chefe do departamento de física de dispositivos", credibilidade: 3 },
    gate: {
      incompleto: "Você tem {n} de {total} evidências e quer que eu trave a submissão do pesquisador mais produtivo do prédio? Volte com o caso inteiro.",
      pedeLaudo: "Antes de me convencer, organize: o que deve ficar registrado, qual é a conduta exigida antes de submeter, e o que acontece se eu não exigir.",
      posLaudo: "Está organizado. Agora me convença, porque a Science espera o manuscrito na sexta-feira e o comitê de patentes já marcou a foto."
    },

    laudo: {
      retornos: {
        registro: { 1: "Memória não se confere. O caderno pede arquivo e data.", 2: "O gráfico já é escolha do autor. Falta o que veio antes dele." },
        conduta: { 1: "Foi assim que chegamos até aqui. O histórico não substitui o dado.", 2: "Se alguém reclamar, o erro já se espalhou." },
        consequencia: { 1: "A revista retira o artigo, mas o tempo de quem se apoiou nele não volta.", 2: "Dezessete pessoas assinaram junto." }
      },
      sub: "A tríade da Aula 07: registro, conduta, consequência.",
      niveis: [
        { chave: "registro", titulo: "O REGISTRO", sub: "o dado que qualquer um confere",
          opcoes: ["Caderno datado, dado bruto guardado e disponível para qualquer coautor",
                   "A memória do autor",
                   "Só o gráfico final do artigo"],
          correta: 0 },
        { chave: "conduta", titulo: "A CONDUTA", sub: "o que se exige antes de submeter",
          opcoes: ["Exigir dados brutos e replicação independente antes da próxima submissão",
                   "Confiar no histórico de quem sempre entregou",
                   "Publicar primeiro e verificar se alguém reclamar"],
          correta: 0 },
        { chave: "consequencia", titulo: "A CONSEQUÊNCIA", sub: "sobre quem cai",
          opcoes: ["Retratações, carreiras de coautores e a confiança no laboratório inteiro",
                   "Nada: a revista corrige",
                   "Só o autor perde"],
          correta: 0 }
      ],
      erro: "O caso não fecha. O registro é o dado conferível; a conduta é exigir antes de submeter; a consequência cai sobre todos que assinaram."
    },

    objecoes: [
      { texto: "Ele é o pesquisador mais produtivo da história do laboratório. Um artigo a cada oito dias. Você quer travá-lo por uma curva parecida?",
        errado: "A objeção confunde produtividade com prova. Qual evidência mostra que o dado, e não a mão do replicador, é o problema?",
        respostas: [
          { ev: "curvas", ganho: 20, reacao: "Não é parecida, é idêntica, ruído por ruído, em dois dispositivos a duas temperaturas. Produtividade não faz o ruído se repetir." },
          { ev: "replicacao", ganho: 20, reacao: "E ninguém reproduz o resultado em seis meses, nem aqui, nem fora. Um artigo a cada oito dias que ninguém reproduz é sinal, não recorde." }
        ] },
      { texto: "Pedir os dados brutos é ofender um colega. Aqui a gente confia.",
        errado: "A objeção trata rastreabilidade como ofensa. Qual evidência mostra que o dado conferível é o mínimo, e que os coautores já estão expostos?",
        respostas: [
          { ev: "caderno", ganho: 20, reacao: "Caderno vazio, arquivos apagados, dispositivos descartados. Confiar é bonito; conferível é o mínimo que a integridade pede." },
          { ev: "coautores", ganho: 15, reacao: "Dezessete coautores assinaram sem ver um arquivo. Quem assina responde: exigir o dado protege os seus pesquisadores, não os ofende." }
        ] },
      { texto: "Se estiver errado, a revista corrige. Para isso existe a retratação.",
        errado: "A objeção terceiriza a correção. Qual evidência mostra o custo de esperar a revista, e quem de fato descobre a fraude?",
        respostas: [
          { ev: "retratacao", ganho: 20, reacao: "A retratação não apaga só um artigo: contamina cada citação e cada projeto construído em cima. Exigir antes custa uma semana; retratar custa carreiras." },
          { ev: "denuncia", ganho: 15, reacao: "E a revista não descobre nada. Quem descobriu foi quem montou as figuras da patente e teve coragem de falar. Ouça quem viu." }
        ] }
    ],

    vitoria: {
      alternativa: "Kessler segura o manuscrito e escreve a regra na mesma tarde: nenhum artigo do departamento sai sem os dados brutos arquivados, o caderno datado e uma replicação independente; e os coautores só assinam o que viram. A estrela do laboratório recebe o pedido com a data de hoje. <b>Você não abriu um arquivo sequer</b>: quem decidia mudou de ideia porque o registro, a conduta e a consequência estavam na mesa.",
      real: "Jan Hendrik Schön entrou nos Laboratórios Bell no fim de 1997 e, em 2001, assinava em média um artigo novo a cada oito dias. Em abril de 2002, duas pesquisadoras que preparavam pedidos de patente notaram a mesma curva de ruído em trabalhos diferentes, e outra física encontrou ruído idêntico em experimentos a temperaturas distintas. Em maio de 2002 foi formada uma comissão externa; o relatório de 25 de setembro de 2002 examinou 24 alegações e encontrou má conduta em pelo menos 16. A Science retratou oito artigos em outubro de 2002 e mais dois em 2003, a Physical Review seis em dezembro de 2002 e a Nature sete em março de 2003. Em 2004 a Universidade de Konstanz revogou o doutorado, decisão mantida nos tribunais até 2014. <b>Nenhum comitê pegou: pegaram olhos independentes que estranharam uma curva.</b>",
      refs: [6, 5, 3],
      fonte: "Beasley, M. R. et al. Report of the investigation committee (Lucent Technologies, 2002); Reich, E. S. Plastic Fantastic (2009)."
    },
    derrota: {
      real: "A submissão seguiu na sexta-feira, e o laboratório passou mais um ano assinando dados que ninguém tinha visto. Na história real a fraude só veio à tona em abril de 2002, pela vigilância de quem olhou de perto; seguiram-se a comissão, mais de vinte retratações e o doutorado revogado.",
      refs: [6],
      fonte: "Beasley, M. R. et al. Report of the investigation committee (Lucent Technologies, 2002).",
      dica: "Ela mede pela produtividade. Comece pela curva idêntica e pela replicação que falha, depois mostre o caderno vazio e os coautores expostos, e feche com o custo da retratação e com quem de fato descobre."
    }
  });
})(window);
