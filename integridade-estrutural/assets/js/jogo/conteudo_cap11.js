/* ============================================================
   Chrono Prognóstico — conteudo_cap11.js
   Capítulo 11 (Aula 11): usina hidrelétrica na Sibéria, 16 de agosto
   de 2009, na noite anterior ao acidente. Missão: convencer a
   direção a tirar a unidade 2 de operação, com a tendência de
   vibração medida semana a semana. NPCs fictícios; refs Aula 11.
   ============================================================ */
(function (w) {
  "use strict";

  var ORLOV = { sprite: "fig_vance", corpo: "A", pele: 0, cabelo: { estilo: 5, cor: 4 }, mobilidade: "pe", roupa: "terno" };
  var VERA = { sprite: "fig_vera", corpo: "B", pele: 0, cabelo: { estilo: 6, cor: 5 }, mobilidade: "pe", roupa: "jaleco", oculos: true };
  var PYOTR = { sprite: "fig_pyotr", corpo: "A", pele: 1, cabelo: { estilo: 1, cor: 1 }, mobilidade: "pe", roupa: "macacao", barba: true };
  var NINA = { sprite: "fig_nina", corpo: "B", pele: 1, cabelo: { estilo: 3, cor: 0 }, mobilidade: "pe", roupa: "uniforme" };

  /* pior caso da Aula 11: leitura de 4,5 mm/s com 20% de incerteza, subindo 0,35 por mês */
  function piorCaso(t) { return 4.5 * 1.2 + 0.35 * t; }

  w.Capitulo.montar({
    id: "cap11", aula: 11,
    titulo: "Capítulo 11: a tendência que ninguém interrompeu",
    epoca: "Usina hidrelétrica · Sibéria · 16 de agosto de 2009",
    conceitoChave: "monitoramento: tendência sem ação vinculada é documentação",
    viagem: { ano: 2009, lugar: "SIBÉRIA, RÚSSIA", detalhe: "16 de agosto, noite · incêndio em outra usina joga a regulação de carga aqui" },
    kit: "Série semanal de vibração",
    cartao: {
      titulo: "SALA DE CONTROLE DA USINA",
      sub: "16 de agosto de 2009, noite · unidade 2 assumindo a regulação de carga do sistema",
      texto: "A unidade geradora 2, de 640 MW, comissionada em 1978, tem a vibração medida toda semana " +
             "e registrada em planilha. Os números vêm subindo desde abril. Nesta noite, um incêndio " +
             "em outra usina do sistema fez com que esta unidade passasse a regular a carga, o que a " +
             "obriga a atravessar repetidamente a faixa de potência que ela não suporta. " +
             "Você tem esta noite.",
      botao: "Entrar em 2009 ▶"
    },
    elenco: {
      orlov: { nome: "Orlov", tag: "direção técnica da usina", av: ORLOV },
      vera: { nome: "Vera", tag: "engenharia de vibração", av: VERA },
      pyotr: { nome: "Pyotr", tag: "manutenção mecânica", av: PYOTR },
      nina: { nome: "Nina", tag: "operação e despacho de carga", av: NINA }
    },
    chegada: [
      "Sala de controle iluminada, telas de potência, e uma planilha de vibração que todo mundo conhece e ninguém interrompe.",
      "Seis evidências. Aqui não falta medição, não falta limite e não falta gente competente. Falta uma ação vinculada ao número, com dono e prazo."
    ],

    ev: {
      serie: { nome: "A série semanal de vibração", conceito: "A tendência está medida",
        texto: "A vibração da unidade é medida toda semana e registrada. De abril para cá ela aumentou por um fator de quatro, e há semanas a máquina opera acima de 600 micrômetros. O máximo aceitável para essa unidade é 160. Nenhuma leitura foi perdida, nenhuma foi contestada, e todas estão na planilha. Pela conta da Aula 11, em tendência e margem real: no exemplo da aula, 19,1 meses até o limite viram 10,6 meses de margem real, descontadas a incerteza de 20% da leitura e o intervalo de 6 meses entre medições. Nesta máquina a conta nem começa: a leitura de 600 micrômetros está quase quatro vezes acima do limite de 160, e a margem real é negativa há semanas." },
      irmas: { nome: "As unidades irmãs, na mesma época", conceito: "Comparação entre máquinas iguais",
        texto: "As outras unidades da casa de força, no mesmo período e no mesmo regime, não passam de 200 micrômetros. Máquinas iguais, no mesmo sistema e na mesma semana, formam a melhor referência de comportamento esperado que existe, e a diferença aqui é de três vezes." },
      faixa: { nome: "A faixa de potência que ela não suporta", conceito: "A condição que produz o dano",
        texto: "Esta unidade tem uma faixa recomendada de potência muito estreita. Operar fora dela produz vibração excessiva, e isso é conhecido e documentado internamente. A vibração não é o dano: é a carga cíclica que produz o dano, e ela é criada por uma decisão de despacho." },
      regulacao: { nome: "O incêndio na outra usina", conceito: "A mudança de regime que ninguém avaliou",
        texto: "Um incêndio numa outra usina do sistema, ontem à noite, derrubou linhas de comunicação e mudou o arranjo de regulação. Esta unidade passou a ser a que ajusta a carga do sistema, o que a obriga a atravessar repetidamente a faixa não recomendada. Ninguém avaliou o que essa mudança faz com a máquina." },
      tampa: { nome: "O que segura a máquina no lugar", conceito: "Fixação sob carga cíclica",
        texto: "A tampa da turbina é presa ao anel de sustentação por prisioneiros. São eles que seguram o conjunto contra a pressão da coluna d'água. Elemento de fixação submetido a carga cíclica é item de integridade, e não item de montagem: trinca de fadiga em prisioneiro não dá aviso visual e não tem barreira seguinte." },
      acao: { nome: "O limite existe e não manda fazer nada", conceito: "Limite sem dono e sem prazo",
        texto: "O valor de 160 micrômetros está escrito e é conhecido por todos. O que não existe em lugar nenhum é o que acontece quando ele é ultrapassado, quem tem autoridade para fazer acontecer, e em quanto tempo. Sem essas três coisas, o limite é um número num painel." }
    },

    mapaA: {
      sala: "cap11_a",
      linhas: [
        "eeeeeeeeeeeeeeeeeeeeeeee",
        "e..qq......cc......cc..e",
        "e......................e",
        "e..GGGGGGGGGGGGGGGG....e",
        "e..GGGGGGGGGGGGGGGG....e",
        "e......................e",
        "e..mm....mm....mm..gg..e",
        "e......................e",
        "e....................p.e",
        "eeeeeeeeeeeeeeeeeeeeeeee"
      ],
      legenda: {
        ".": { tile: "piso_epoxi" }, e: { tile: "parede", solido: true },
        G: { tile: "maquina", solido: true }, m: { tile: "mesa", solido: true },
        q: { tile: "quadro", solido: true }, c: { tile: "console", solido: true },
        g: { tile: "caixote", solido: true }, p: { tile: "porta", solido: true }
      },
      spawn: { x: 12, y: 7 },
      local: "💧 Casa de força · sala de controle · 16/ago/2009",
      luz: { cor: "#cfe4f2", alpha: 0.12 },
      pontos: [
        { x: 3, y: 1, id: "serie", rotulo: "Planilha de vibração" },
        { x: 8, y: 3, id: "tampa", rotulo: "Tampa da unidade 2" },
        { x: 16, y: 4, id: "irmas", rotulo: "Painel das outras unidades" },
        { x: 19, y: 1, id: "acao", rotulo: "Procedimento de limites" },
        { x: 21, y: 8, id: "porta_sala", rotulo: "Sala da direção" }
      ],
      npcs: [
        { x: 4, y: 5, id: "vera", nome: "Vera", avatar: VERA, dir: 0 },
        { x: 10, y: 5, id: "pyotr", nome: "Pyotr", avatar: PYOTR, dir: 0 },
        { x: 15, y: 5, id: "nina", nome: "Nina", avatar: NINA, dir: 0 }
      ]
    },

    mapaB: {
      sala: "cap11_b",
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
      local: "🏛️ Sala da direção técnica da usina",
      luz: { cor: "#ffe4bd", alpha: 0.09 },
      pontos: [{ x: 6, y: 5, id: "porta_controle", rotulo: "Voltar à sala de controle" }],
      npcs: [{ x: 4, y: 2, id: "orlov", nome: "Orlov", avatar: ORLOV, dir: 0 }]
    },
    portas: { porta_sala: "B", porta_controle: "A" },

    achados: {
      serie: {
        ev: "serie",
        bancada: {
          titulo: "Até quando dá para decidir", conceito: "Tendência e prazo para decidir",
          aviso: "Máquina do exemplo da Aula 11, medida em mm/s. Não é a turbina desta usina.",
          refs: ["Aula 11"],
          etapas: [
            { tipo: "regua", varia: { instrucao: "Agora dá para medir a cada 3 meses. Qual é o último mês em que ainda dá para esperar pela próxima medição?", pista: "ache onde a reta toca o limite e desconte três meses.", aceita: [13.5, 13.5], alvo: 13.5, antes: "Dá para esperar um pouco mais.", depois: "A próxima medição só chega depois do limite.", certo: "Mês 13,5, três meses a mais. Medir mais vezes compra tempo para decidir." }, instrucao: "A curva já é o pior caso da leitura. O limite é 11,2, e as medições são a cada 6 meses. Marque o último mês em que ainda dá para esperar por ela.",
              rotulo: "Meses a partir de hoje", un: "meses", min: 0, max: 24, passo: 0.5, inicio: 0, casas: 1, aceita: [10.5, 10.5], alvo: 10.5,
              pista: "ache onde a reta toca o limite e desconte os seis meses entre medições.",
              leitura: function (t) { return "mês " + w.Bancada.num(t, 1) + " → pior caso de " + w.Bancada.num(piorCaso(t), 1) + " mm/s"; },
              desenhar: function (t) {
                return w.Bancada.grafico({ x: [0, 24], y: [0, 15], mx: [0, 6, 12, 18, 24], my: [0, 5, 10, 15], ex: "meses", ey: "pior caso (mm/s)",
                  f: piorCaso, v: t, linhas: [{ y: 11.2, t: "limite 11,2" }], alt: "Pior caso da vibração subindo até cruzar o limite", leitura: this.leitura(t) });
              },
              retorno: function (t) { return t > 16.6 ? "Neste mês o pior caso já passou do limite." : t > 10.5 ? "O limite ainda não foi tocado, mas a próxima medição só chega depois dele." : "Dá para esperar um pouco mais: há tempo de medir de novo antes do limite."; },
              certo: function () { return "A margem real é de 10,6 meses. A conta apressada, sem incerteza nem intervalo, daria 19,1: quase o dobro."; } },
            { tipo: "escolher", instrucao: "Agora esta turbina: leitura de 600 micrômetros, limite de 160. Qual é a margem?",
              pista: "de que lado do limite está a leitura de hoje?",
              opcoes: [
                { t: "Depende da taxa de crescimento", retorno: "A taxa diz quando se chega ao limite. Aqui o limite já ficou para trás." },
                { t: "Não há: a leitura já passou do limite", certo: true, retorno: "Isso. São quase quatro vezes o limite. A pergunta não é mais quanto falta, e sim quem manda parar." },
                { t: "Seis meses, até a próxima medição", retorno: "Intervalo de medição não é margem. E aqui se mede toda semana." }
              ] }
          ],
          registro: function (r) { return "No exemplo, 19,1 meses viram 10,6 de margem real. Nesta turbina, 600 contra 160: a margem acabou há semanas."; }
        },
        falas: ["Na planilha de vibração, coluna por coluna, semana a semana desde abril: os números sobem sem interrupção.",
                "De abril para agora, um fator de quatro. Há semanas acima de 600 micrômetros. O máximo aceitável para esta unidade é 160."],
        prof: "O sensor funcionou, o dado foi registrado, a tendência é clara. Guarde esta planilha: ela é a prova de que dava para saber, e depois do acidente é exatamente assim que ela vai ser lida."
      },
      irmas: {
        ev: "irmas",
        bancada: {
          titulo: "Uma máquina e as irmãs", conceito: "Comparar máquinas iguais",
          aviso: "Leituras do capítulo, em micrômetros, na mesma semana e no mesmo regime.",
          refs: ["Aula 11"],
          etapas: [
            { tipo: "escolher", desenho: function () {
                return w.Bancada.barras({ max: 650, un: " µm", itens: [{ t: "Esta unidade", v: 600 }, { t: "Irmãs (até)", v: 200 }], linha: { v: 160, t: "limite 160" },
                  alt: "Esta unidade: 600 micrômetros. Irmãs: até 200. Limite: 160" });
              },
              instrucao: "O que a comparação com as irmãs acrescenta ao limite?",
              pista: "o que só esta tem?",
              opcoes: [
                { t: "Que o limite é apertado demais", retorno: "Limite não se ajusta para caber na leitura. E nada nele explica o triplo." },
                { t: "Que o sensor está com defeito", retorno: "Vale conferir, mas defeito raramente sobe um pouco por semana, durante meses." },
                { t: "Que a leitura desta unidade difere das demais e pede investigação", certo: true, retorno: "Isso. Mesmo projeto e mesma semana. Pode ser a máquina, a operação ou o sensor." }
              ] }
          ],
          registro: function () { return "Três vezes a leitura das irmãs, no mesmo regime: a causa está só nesta unidade: máquina, operação ou sensor."; }
        },
        falas: ["No painel das outras unidades, no mesmo período e no mesmo regime, os valores não passam de 200 micrômetros.",
                "Máquinas iguais, mesmo sistema, mesma semana. Três vezes de diferença."],
        prof: "Comparar a máquina com as irmãs é a referência mais barata e mais forte que existe. Uma em 600 e as outras em 200 é um sinal por si só, mesmo antes de qualquer limite."
      },
      tampa: {
        ev: "tampa",
        bancada: {
          titulo: "Um prisioneiro de treinamento", conceito: "Onde a trinca de fadiga começa",
          aviso: "Imagem ilustrativa de uma fratura por fadiga, para treinar a leitura. Não é peça desta turbina.",
          refs: ["Aula 11"],
          etapas: [
            { tipo: "marcar", img: "cap11_prisioneiro.webp", larg: [1200, 660], alt: "Face de um parafuso rompido, com marcas curvas de um lado e uma área lisa do outro",
              descr: "Parafuso grosso visto pela face quebrada. À esquerda, marcas curvas concêntricas; à direita, uma área maior e uniforme.",
              instrucao: "Esta peça trincou por fadiga e rompeu. Marque onde a trinca começou.",
              pista: "as marcas curvas se abrem como ondas. Siga-as ao contrário, até o ponto da borda de onde partem.",
              fora: "Aqui é o fundo da foto. Marque sobre a peça.",
              regioes: [
                { id: "origem", x: 444, y: 371, l: 90, a: 142, nome: "ponto de onde as marcas partem", certo: true, retorno: "Aqui, na borda, junto à raiz da rosca. As marcas se abrem a partir deste ponto." },
                { id: "marcas", x: 525, y: 360, l: 188, a: 420, nome: "marcas curvas", retorno: "Estas são as marcas de avanço: a frente da trinca em momentos diferentes. Elas apontam a origem, no centro das curvas." },
                { id: "final", x: 750, y: 352, l: 300, a: 510, nome: "área uniforme", retorno: "Foi a última a ceder: é o pedaço que ainda segurava a carga quando a peça rompeu de vez." },
                { id: "rosca", x: 322, y: 300, l: 188, a: 540, nome: "filetes da rosca", retorno: "A raiz da rosca concentra tensão, e por isso a trinca nasce na borda. Mas só um ponto dela deu início." }
              ] },
            { tipo: "escolher", instrucao: "Na tampa montada, uma trinca dessas seria achada na inspeção visual?",
              pista: "onde fica a rosca quando a porca está no lugar?",
              opcoes: [
                { t: "Sim, com boa luz e tempo", retorno: "A rosca está escondida dentro da porca e do anel. Não há luz que resolva." },
                { t: "Não: pede ensaio que alcance dentro da rosca", certo: true, retorno: "Isso. Com procedimento adequado, o ultrassom pela ponta do prisioneiro pode alcançar a rosca sem desmontar. O olho, não." },
                { t: "Só se a porca afrouxar", retorno: "A trinca pode cruzar boa parte da seção com a porca apertada." }
              ] }
          ],
          registro: function (r) { return (r[0].deprimeira ? "Localizei de primeira" : "Localizei") + " a origem da fadiga na raiz da rosca. Montado, o prisioneiro esconde a trinca: pede ultrassom."; }
        },
        falas: ["A tampa da turbina é presa ao anel de sustentação por uma coroa de prisioneiros. São eles que seguram a máquina contra a coluna d'água.",
                "Prisioneiro sob carga cíclica trinca por dentro, sem aviso visual. E não há nada depois deles."],
        prof: "Elemento de fixação submetido a carga cíclica é item de integridade, e não item de montagem. Essa reclassificação vale para chumbador, para parafuso de flange e para tirante, em qualquer setor."
      },
      vera: {
        ev: "acao",
        falas: [{ q: "vera", t: "O limite de 160 está escrito e todo mundo conhece. Eu reporto a ultrapassagem toda semana." },
                { q: "vera", t: "O que não existe em lugar nenhum é o que acontece quando ele é ultrapassado. Quem para a máquina, em quanto tempo, com que critério." },
                { q: "vera", t: "Eu vejo a tendência e não tenho autoridade para parar. Quem tem autoridade responde pela geração do sistema." }],
        prof: "Ela acabou de descrever o elo mais frágil da cadeia. Quem enxerga a tendência costuma ter menos poder de parar do que quem responde pela produção, e sem dono escrito a decisão vai por gravidade para o lado errado."
      },
      pyotr: {
        ev: "faixa",
        falas: [{ q: "pyotr", t: "Essa unidade tem uma faixa de potência muito estreita. Fora dela ela treme de um jeito que a gente sente no piso." },
                { q: "pyotr", t: "Todo mundo aqui sabe disso. Está documentado internamente, e a gente evita, quando dá para evitar." }],
        prof: "A vibração não é o dano: é a carga cíclica que produz o dano. E ela está sendo criada por uma decisão de despacho, não por desgaste natural. Isso muda quem precisa ser convencido."
      },
      nina: {
        falas: [{ q: "nina", t: "Depois do incêndio de ontem em outra usina, esta unidade virou a que regula a carga do sistema." },
                { q: "nina", t: "Regular carga significa subir e descer potência o tempo todo, atravessando a faixa que o Pyotr acabou de te descrever. E eu não escolhi isso: o sistema escolheu por mim." }]
      },
      acao: {
        ev: "regulacao",
        falas: ["No procedimento de limites, o valor de 160 micrômetros aparece como referência de acompanhamento.",
                "Não há linha dizendo o que fazer na ultrapassagem, nem quem decide, nem em quanto tempo. E não há nenhuma linha sobre o que fazer quando o regime de operação da máquina muda de um dia para o outro."],
        prof: "Duas ausências no mesmo documento: a ação vinculada ao limite e a reavaliação obrigatória quando o regime muda. Qualquer uma das duas, sozinha, teria parado esta máquina."
      }
    },

    decisor: { npc: "orlov", elenco: "orlov", cargo: "direção técnica da usina" },
    gate: {
      incompleto: "Você quer que eu tire 640 megawatts do sistema com {n} de {total} observações? Traga o resto.",
      pedeLaudo: "A espinha primeiro: o que ameaça a unidade, o que revelaria isso a tempo, e o que se faz com a informação. Depois falamos do sistema.",
      posLaudo: "Fadiga nos prisioneiros da tampa, tendência de vibração, e parar. Continue. E o sistema está contando com esta máquina esta noite."
    },
    laudo: {
      dano: ["Cavitação nas pás da turbina, com perda progressiva de material",
             "Fadiga nos prisioneiros que prendem a tampa da turbina ao anel de sustentação, alimentada pela vibração excessiva",
             "Desgaste dos mancais de guia por falha de lubrificação"],
      deteccao: ["Inspeção visual da tampa e dos prisioneiros na próxima parada programada",
                 "A tendência de vibração, que já é medida semanalmente, comparada com o limite e com as unidades irmãs",
                 "Análise da água de vedação para detectar partículas metálicas"],
      decisao: ["Manter em operação e aumentar a frequência de medição para duas vezes por semana",
                "Manter em operação, mas fora da faixa não recomendada, o que o regime de regulação não permite",
                "Tirar a unidade 2 de operação agora e transferir a regulação de carga para outra máquina, antes de qualquer inspeção"],
      corretas: { dano: 1, deteccao: 1, decisao: 2 }
    },

    objecoes: [
      { texto: "A vibração é medida toda semana e registrada. Nós temos um programa de monitoramento funcionando. Onde está a falha?",
        errado: "Medir não é decidir. Que evidências mostram o que falta no programa?",
        respostas: [
          { ev: "acao", ganho: 30, reacao: "O limite está escrito e não manda fazer nada. Sem dono e sem prazo, é um número num painel. Eu nunca tinha visto assim." },
          { ev: "serie", ganho: 25, reacao: "E a série sobe desde abril, com semanas acima de 600 contra 160 aceitáveis. Continue." }
        ] },
      { texto: "Máquina grande vibra. Sempre vibrou. Como eu sei que 600 é grave e não apenas alto?",
        errado: "A resposta está nas máquinas ao lado. Que evidências dão a referência?",
        respostas: [
          { ev: "irmas", ganho: 30, reacao: "As irmãs em 200, no mesmo período, no mesmo regime. Três vezes. Isso responde a minha pergunta e eu não gostei da resposta." },
          { ev: "tampa", ganho: 20, reacao: "E o que segura a máquina no lugar são prisioneiros sob carga cíclica, que trincam por dentro. Prossiga." }
        ] },
      { texto: "Esta unidade está regulando a carga do sistema por causa do incêndio de ontem. Tirar ela agora é problema para muita gente.",
        errado: "Foi exatamente essa mudança que piorou tudo. Que evidências mostram isso?",
        respostas: [
          { ev: "faixa", ganho: 25, reacao: "A faixa recomendada é estreita e fora dela a máquina treme. Regular carga é justamente atravessar essa faixa o tempo todo." },
          { ev: "regulacao", ganho: 25, reacao: "E o regime mudou de um dia para o outro sem que ninguém reavaliasse nada. Está bem. Tire a unidade 2." }
        ] }
    ],

    vitoria: {
      alternativa: "Orlov tira a unidade 2 de operação naquela noite e transfere a regulação para outra máquina, contra a vontade do despacho do sistema. Na inspeção seguinte, os prisioneiros da tampa mostram trincas de fadiga cobrindo boa parte da seção, e algumas posições aparecem sem porca. A usina passa a ter ação escrita vinculada ao limite de vibração, com dono e prazo, e reavaliação obrigatória sempre que o regime de operação de uma máquina mudar.",
      real: "Em 17 de agosto de 2009, às 8h13, a unidade geradora 2 de uma grande usina hidrelétrica na Sibéria foi arrancada do seu assento. O salão de máquinas inundou, parte do telhado desabou e nove das dez unidades foram destruídas ou danificadas. Setenta e cinco trabalhadores morreram. A unidade, de 640 MW, fora comissionada em 1978, e a vibração era medida semanalmente: entre abril e agosto aumentou por um fator de quatro, passou a operar acima de 600 micrômetros por período prolongado e chegou a 840 no momento da falha, contra um máximo aceitável de 160, enquanto as unidades irmãs não passavam de 200. O relatório oficial, de 3 de outubro de 2009, atribuiu a causa à vibração intensa que, combinada com práticas frouxas de manutenção e inspeção, levou à falha por fadiga dos prisioneiros que prendiam a tampa da turbina ao anel de sustentação: o dano por fadiga cobria em média 65% da área da seção dos parafusos rompidos, e alguns não tinham marca de rompimento de porca, o que indica que as porcas não haviam sido instaladas. Na véspera, um incêndio em outra usina fizera com que essa unidade passasse a regular a carga do sistema, atravessando repetidamente a faixa de potência não recomendada.",
      refs: ["Relatório oficial da investigação técnica do acidente, 3 de outubro de 2009",
             "Referências da Aula 11 do pack"]
    },
    derrota: {
      real: "Orlov agradece, manda dobrar a frequência de medição e a unidade segue regulando a carga. Em 17 de agosto de 2009, às 8h13, ela é arrancada do assento: o salão de máquinas inunda, nove das dez unidades são destruídas ou danificadas e 75 trabalhadores morrem. A vibração chegou a 840 micrômetros contra 160 aceitáveis, com as irmãs em 200, e a série semanal mostrava a subida desde abril. O dano por fadiga cobria em média 65% da seção dos prisioneiros da tampa, e algumas porcas nunca haviam sido instaladas. A evidência estava toda na planilha; faltou entrar na ordem certa.",
      refs: ["Relatório oficial da investigação técnica (2009)", "Referências da Aula 11 do pack"],
      dica: "Contra a defesa do programa de monitoramento, mostre o limite sem dono e sem prazo. Contra a dúvida sobre gravidade, use as unidades irmãs. Contra a necessidade do sistema, mostre a faixa estreita e a mudança de regime de ontem."
    }
  });
})(window);
