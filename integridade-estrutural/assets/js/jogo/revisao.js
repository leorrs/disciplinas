/* ============================================================
   Chrono Prognóstico — revisao.js

   DUAS PERGUNTAS NA ABERTURA DO CAPÍTULO: o conceito de um capítulo já
   vencido volta numa situação NOVA. Repetir a pergunta da bancada mediria a
   lembrança da tela, e não o conceito.

   Usa a tela da bancada (bancada.js): mesmo retorno, sem corações e sem trava.
   O aluno pode pular; o capítulo não volta a perguntar.

   Capítulos 1 a 12: duas perguntas cada um. Capítulo 13: uma, porque só o 14 vem depois.
   As contas de cada pergunta estão no retorno certo: mudou o enunciado, refaça a conta.

   cap    capítulo de onde vem o conceito (tem de estar concluído)
   apos   quantos capítulos depois ela aparece: a 1ª logo no seguinte, a 2ª três depois
   erro   [bancada, etapa]: quem errou essa etapa de primeira recebe a pergunta mais cedo

   state.revisao = { feitas: {cap: true}, q: {id: true|false} } (campo novo e opcional).
   Acertou de primeira, a pergunta não volta. Errou, ela pode voltar noutro capítulo.
   ============================================================ */
(function (w) {
  "use strict";

  var QS = [
    { id: "margem1", cap: 1, apos: 1, erro: ["cap01_elisa", 0],
      instrucao: "Suponha um guindaste que nasceu com fator de segurança 2,4. Hoje ele resiste a 20% menos e levanta 20% mais. Qual é o fator agora?",
      pista: "o fator é capacidade dividida por demanda. Mexa nas duas.",
      opcoes: [
        { t: "2,4: uma mudança compensa a outra", retorno: "As duas empurram para o mesmo lado: resistir menos e carregar mais tiram margem." },
        { t: "1,6", certo: true, retorno: "2,4 × 0,8 ÷ 1,2 = 1,6. A margem encolhe pelos dois lados ao mesmo tempo." },
        { t: "2,0: só a carga mexe no fator", retorno: "A resistência também entra na conta, e ela caiu 20%." }
      ] },
    { id: "margem2", cap: 1, apos: 3, erro: ["cap01_projeto", 0],
      instrucao: "Num tanque semienterrado, a inspeção visual cobriu só a metade de cima, sem encontrar anomalias. O que o laudo pode dizer?",
      pista: "o laudo vale até onde o ensaio chegou.",
      opcoes: [
        { t: "O tanque está íntegro", retorno: "Metade do tanque ninguém viu. É justamente a que fica em contato com o solo." },
        { t: "O tanque está íntegro, com 50% de certeza", retorno: "Área coberta não vira certeza. O dano pode estar todo na parte que ficou de fora." },
        { t: "Não foram vistas anomalias na metade de cima, e a de baixo não foi vista", certo: true, retorno: "Isso. O laudo diz o que foi visto e o que ficou de fora. O que falta pede um ensaio que alcance." }
      ] },
    { id: "critico1", cap: 2, apos: 1, erro: ["cap02_iris", 1],
      instrucao: "Suponha um vaso que tolera uma trinca de até 12 mm. A tensão vai dobrar, com a mesma tenacidade e a mesma forma de trinca. O limite passa a ser:",
      pista: "em K = Y·σ·√(π·a), a tensão entra direto, e o tamanho, com raiz.",
      opcoes: [
        { t: "6 mm", retorno: "Metade seria pouco corte: o tamanho está dentro da raiz. Para compensar o dobro da tensão, a raiz cai à metade." },
        { t: "3 mm", certo: true, retorno: "Dobro da tensão, um quarto do tamanho. A trinca que ontem era aceitável hoje pode romper o vaso." },
        { t: "12 mm: o aço é o mesmo", retorno: "A tenacidade é a mesma, mas com mais tensão uma trinca menor já chega a ela." }
      ] },
    { id: "critico2", cap: 2, apos: 3, erro: ["cap02_iris", 0],
      instrucao: "Suponha duas chapas do mesmo aço-carbono, com trincas iguais e a mesma tensão. A 40 °C, a chapa aguenta; a −20 °C, ela rompe. O que mudou?",
      pista: "a trinca e a tensão são iguais. Sobra o que o aço resiste.",
      opcoes: [
        { t: "O frio aumentou a tensão na chapa", retorno: "A tensão é a mesma nas duas. Compare o quanto cada chapa resiste à trinca." },
        { t: "A trinca já era maior no frio", retorno: "As trincas têm o mesmo tamanho. A diferença está no aço em volta delas." },
        { t: "O frio baixou a tenacidade do aço", certo: true, retorno: "Isso. Com menos tenacidade, o tamanho crítico cai, e a mesma trinca passa do limite." }
      ] },
    { id: "pod1", cap: 3, apos: 1, erro: ["cap03_yuki", 2],
      instrucao: "Suponha que o catálogo diga: 90% de detecção para trincas de 2 mm, em placa lisa de laboratório. Você vai ensaiar uma solda áspera, no alto de uma torre. Que tamanho entra no plano?",
      pista: "a curva vale para a peça e o acesso em que foi levantada.",
      opcoes: [
        { t: "2 mm: o aparelho é o mesmo", retorno: "O aparelho é o mesmo, mas a superfície e o acesso não são. A curva não viaja junto com ele." },
        { t: "1 mm, para ficar do lado seguro", retorno: "É o contrário: supor que o ensaio acha trincas menores alonga o intervalo e tira segurança." },
        { t: "O que for medido em solda e acesso como estes", certo: true, retorno: "Isso. E espere um tamanho maior que 2 mm: superfície ruim e acesso difícil escondem trincas." }
      ] },
    { id: "pod2", cap: 3, apos: 3, erro: ["cap03_yuki", 1],
      instrucao: "Um ensaio acha trincas de 3 mm em 90% das vezes. Num lote, 20 peças têm uma trinca desse tamanho. Em média, quantas passam sem ser vistas?",
      pista: "se 90% são achadas, quanto sobra?",
      opcoes: [
        { t: "Nenhuma: 90% é um ensaio bom", retorno: "É bom, e ainda assim falha uma vez em cada dez. Com muitas peças, alguma passa." },
        { t: "2 peças", certo: true, retorno: "10% de 20. Por isso o plano não confia numa inspeção só: ele repete antes que a trinca chegue ao crítico." },
        { t: "18 peças", retorno: "18 é, em média, o número das que o ensaio acha. A pergunta é sobre as que ele deixa passar." }
      ] },
    { id: "solda1", cap: 4, apos: 1, erro: ["cap04_radiografia", 1],
      instrucao: "Uma chapa pode ter uma separação fina por dentro, paralela à superfície, como uma folha no meio do aço. Qual ensaio tem mais chance de achá-la?",
      pista: "a separação quase não tira metal do caminho. O que ela faz com o som?",
      opcoes: [
        { t: "Radiografia, com o feixe atravessando a chapa", retorno: "Com ou sem a separação, o feixe cruza quase a mesma quantidade de aço. O filme quase não muda." },
        { t: "Ultrassom, com o feixe reto a partir da superfície", certo: true, retorno: "Isso. O som bate de frente na separação e volta. Defeito plano pede um feixe de frente para ele." },
        { t: "Líquido penetrante", retorno: "Ele só mostra o que se abre na superfície. Esta separação está por dentro." }
      ] },
    { id: "solda2", cap: 4, apos: 3, erro: ["cap04_penetracao", 1],
      instrucao: "Suponha uma solda que deveria ter 10 mm de espessura e só tem 6. A pressão admissível é proporcional à espessura soldada: com 10 mm, são 50 bar. E com 6?",
      pista: "que fração da espessura foi soldada?",
      opcoes: [
        { t: "50 bar: a parede do tubo é a mesma", retorno: "A parede é a mesma, mas na solda só 6 mm seguram a pressão." },
        { t: "40 bar", retorno: "Faltam 4 dos 10 mm, ou 40%. São 40% a menos na pressão, e não 10 bar." },
        { t: "30 bar", certo: true, retorno: "50 × 6 ÷ 10 = 30. E a conta nem inclui o efeito de entalhe da parte que não fundiu." }
      ] },
    { id: "defeito1", cap: 5, apos: 1, erro: ["cap05_defeito", 3],
      instrucao: "Suponha um intervalo de inspeção calculado para trincas que começam com 1 mm. Uma peça pode ter saído da fábrica com uma de 8 mm. O que fazer?",
      pista: "a conta partiu de um tamanho inicial. Ele vale para esta peça?",
      opcoes: [
        { t: "Ensaiar antes de usar e refazer a conta", certo: true, retorno: "Isso. O prazo depende do tamanho inicial. Primeiro se mede, depois se refaz a conta." },
        { t: "Manter o intervalo: ele já tem folga", retorno: "A folga foi pensada para uma trinca de 1 mm. Com 8 mm, a vida que resta pode ser muito menor." },
        { t: "Dividir o intervalo por 8 e liberar", retorno: "A vida não cai na mesma proporção do tamanho. E a trinca continuaria sem ser medida." }
      ] },
    { id: "tenac2", cap: 5, apos: 3, erro: ["cap05_dora", 0],
      instrucao: "Suponha uma peça trocada por outra com metade da tenacidade, que vai trabalhar com metade da tensão. A geometria da peça e a da trinca são as mesmas. O tamanho crítico:",
      pista: "o que conta é a razão entre a tenacidade e a tensão.",
      opcoes: [
        { t: "Cai para um quarto", retorno: "Seria assim se só a tenacidade caísse. A tensão também caiu, e compensa." },
        { t: "Não muda", certo: true, retorno: "Isso. A razão entre tenacidade e tensão ficou igual, e é ela que define o tamanho crítico." },
        { t: "Fica quatro vezes maior", retorno: "Seria assim se só a tensão caísse. A tenacidade menor desfaz esse ganho." }
      ] },
    { id: "junta1", cap: 6, apos: 1, erro: ["cap06_hana", 1],
      instrucao: "Suponha uma peça em que a vida em fadiga varia com o inverso da quarta potência da tensão. A tensão sobe 20%. Quanto resta da vida?",
      pista: "calcule 1,2 × 1,2 × 1,2 × 1,2 e inverta.",
      opcoes: [
        { t: "Cerca de 80%", retorno: "A vida não cai na mesma proporção da tensão. O expoente 4 amplia o efeito." },
        { t: "Cerca de 20%", retorno: "Resta mais que isso: 1,2 à quarta potência dá perto de 2, e não de 5." },
        { t: "Cerca de metade", certo: true, retorno: "1 ÷ 1,2⁴ = 0,48. Um aumento pequeno de tensão já leva metade da vida." }
      ] },
    { id: "junta2", cap: 6, apos: 3, erro: ["cap06_hana", 0],
      instrucao: "Suponha quatro fileiras de parafusos que dividem a carga por igual. Uma deixa de trabalhar, e as outras três dividem por igual a mesma carga total. Cada uma leva:",
      pista: "antes, cada uma levava 1/4 do total. E agora?",
      opcoes: [
        { t: "Um terço a mais", certo: true, retorno: "Isso. Cada uma passa de 1/4 para 1/3 da carga. No reforço da Aula 06, as fileiras das pontas levam mais." },
        { t: "Um quarto a mais", retorno: "O quarto que ela largou se divide por três: cada uma passa de 25% para 33%, um terço a mais." },
        { t: "A mesma carga de antes", retorno: "A carga total não diminuiu. O que uma fileira largou, as outras têm de levar." }
      ] },
    { id: "evid1", cap: 7, apos: 1, erro: ["cap07_deposito", 1],
      instrucao: "Um flange vazou e ficou com um pó branco em volta. O vazamento já parou, e a coleta está liberada. O turno quer escovar e pintar. O que fazer primeiro?",
      pista: "o que desaparece depois da escova?",
      opcoes: [
        { t: "Medir a espessura por cima do pó", retorno: "O depósito atrapalha a medida e esconde a superfície. Registre e recolha primeiro." },
        { t: "Fotografar e colher uma amostra do pó", certo: true, retorno: "Isso. O pó pode mostrar o que vazou e por onde. Depois da escova, essa informação some." },
        { t: "Limpar e examinar o aço por baixo", retorno: "Examinar o aço é preciso, mas depois. A limpeza leva embora o pó, que é a pista." }
      ] },
    { id: "taxa2", cap: 7, apos: 3, erro: ["cap07_tess", 1],
      instrucao: "Suponha uma parede que nasceu com 12 mm e hoje, 5 anos depois, tem 11. O mínimo é 8. No mesmo ritmo, quanto falta para chegar a ele?",
      pista: "primeiro ache a perda por ano. Depois veja quanto ainda há para perder.",
      opcoes: [
        { t: "20 anos", retorno: "Vinte é o prazo contado desde os 12 mm. Cinco anos já se passaram." },
        { t: "55 anos", retorno: "Esse é o tempo até a parede sumir. O limite é 8 mm, e não zero." },
        { t: "15 anos", certo: true, retorno: "Perde 0,2 mm por ano, e ainda há 3 mm até o mínimo: 3 ÷ 0,2 = 15." }
      ] },
    { id: "ponto1", cap: 8, apos: 1, erro: ["cap08_geometria", 0],
      instrucao: "Numa linha de água quente, dá para medir mais um trecho. Qual você escolhe para procurar desgaste causado pelo escoamento?",
      pista: "onde o fluxo é mais perturbado?",
      opcoes: [
        { t: "Logo depois de uma válvula que estreita a passagem", certo: true, retorno: "Isso. Ali o fluxo fica agitado e tende a levar mais metal da parede." },
        { t: "O meio de um trecho reto e longo", retorno: "Ali o fluxo é mais calmo. O desgaste tende a ser maior onde ele muda de direção ou de seção." },
        { t: "O trecho reto logo antes dessa válvula", retorno: "Antes dela o fluxo tende a estar mais calmo. O estreitamento agita a água na saída." }
      ] },
    { id: "taxa3", cap: 8, apos: 3, erro: ["cap08_historico", 1],
      instrucao: "Suponha três medidas da mesma parede: 10,0 mm no início, 9,6 mm após 5 anos e 8,6 mm após 10. Qual taxa vai na conta da vida restante?",
      pista: "compare a perda dos primeiros cinco anos com a dos últimos cinco.",
      opcoes: [
        { t: "0,14 mm por ano, a média dos dez anos", retorno: "A média esconde que a perda acelerou: 0,4 mm nos primeiros cinco anos, 1,0 mm nos últimos." },
        { t: "0,20 mm por ano, a dos últimos cinco", certo: true, retorno: "Isso. Entre a taxa longa e a recente, use a maior. E investigue por que a perda acelerou." },
        { t: "0,08 mm por ano, a dos primeiros cinco", retorno: "Essa taxa já ficou para trás. Usá-la daria um prazo longo demais." }
      ] },
    { id: "fole1", cap: 9, apos: 1, erro: ["cap09_colm", 0],
      instrucao: "Um tubo tem um fole. Foram retirados os tirantes que seguravam nele a força da pressão. O que acontece quando a pressão sobe?",
      pista: "a pressão empurra as pontas do fole para fora. O que segura essa força agora?",
      opcoes: [
        { t: "Ele mantém o comprimento e resiste sozinho", retorno: "Ele contém a pressão, mas algo de fora precisa segurar o empurrão nas pontas." },
        { t: "Ele tende a encolher e alivia os apoios", retorno: "A pressão de dentro empurra as pontas para fora. Ele tende a se esticar." },
        { t: "Ele tende a esticar e carrega os apoios", certo: true, retorno: "Isso. Sem os tirantes, os apoios precisam segurar essa força. Foram projetados para ela?" }
      ] },
    { id: "fole2", cap: 9, apos: 3, erro: ["cap09_colm", 1],
      instrucao: "Um trecho reto de tubo vai virar um desvio, com o mesmo material, o mesmo diâmetro e a mesma pressão. Precisa de nova análise?",
      pista: "o que muda quando o tubo deixa de ser reto?",
      opcoes: [
        { t: "Sim: o desvio pode mudar as forças nos apoios", certo: true, retorno: "Isso. Material e pressão são os mesmos, mas o caminho das forças não é." },
        { t: "Não: material, diâmetro e pressão são os mesmos", retorno: "A especificação do tubo não cobre a forma. O desvio muda a flexibilidade da linha e pode mudar a força nos apoios." },
        { t: "Só se a pressão de operação também subir", retorno: "Mesmo com a mesma pressão, a linha com desvio se deforma e se apoia de outro jeito." }
      ] },
    { id: "pontos1", cap: 10, apos: 1, erro: ["cap10_circuito", 1],
      instrucao: "Suponha um relatório com vinte medidas boas, todas em trechos retos. Ele pode aprovar também as curvas da linha?",
      pista: "o desgaste é o mesmo nos dois tipos de trecho?",
      opcoes: [
        { t: "Sim: vinte medidas são uma boa amostra", retorno: "São muitas, mas todas do mesmo tipo de trecho. Nenhuma fala das curvas." },
        { t: "Não: os retos podem não representar as curvas", certo: true, retorno: "Isso. Nas curvas o desgaste pode ser outro. Meça algumas, ou mostre por que seriam iguais." },
        { t: "Sim, se o próximo intervalo for menor", retorno: "Voltar antes aos mesmos pontos continua sem dizer nada sobre as curvas." }
      ] },
    { id: "risco2", cap: 10, apos: 3, erro: ["cap10_rita", 1],
      instrucao: "Suponha dois vasos. A: chance de falha de 1 em 1.000 por ano, prejuízo de R$ 2 milhões. B: 1 em 100, prejuízo de R$ 100 mil. Qual tem o maior risco?",
      pista: "multiplique a chance pela consequência em cada um.",
      opcoes: [
        { t: "B: a chance de falha é dez vezes maior", retorno: "A chance é maior, mas o prejuízo é vinte vezes menor. O risco junta os dois." },
        { t: "São iguais", retorno: "A: R$ 2.000 por ano. B: R$ 1.000 por ano." },
        { t: "A", certo: true, retorno: "R$ 2.000 contra R$ 1.000 por ano. O vaso que falha menos pode pesar mais." }
      ] },
    { id: "tend1", cap: 11, apos: 1, erro: ["cap11_serie", 0],
      instrucao: "Suponha uma vibração de 8 mm/s, que pode subir até 0,5 por mês. O limite é 11, e a próxima medição é daqui a 8 meses. Dá para esperar?",
      pista: "quanto ela pode subir até lá?",
      opcoes: [
        { t: "Sim: até lá ela chega no máximo a 10", retorno: "0,5 por mês em 8 meses são 4. Ela pode chegar a 12." },
        { t: "Não: ela pode chegar ao limite em 6 meses", certo: true, retorno: "Isso. Faltam 3, a 0,5 por mês. A próxima medição tem de vir antes disso." },
        { t: "Sim: ela só chega ao limite em 22 meses", retorno: "22 é 11 ÷ 0,5, a conta de quem parte do zero. Ela já está em 8." }
      ] },
    { id: "irmas2", cap: 11, apos: 3, erro: ["cap11_irmas", 0],
      instrucao: "Suponha quatro bombas iguais, no mesmo serviço. Três vibram a 2 mm/s e uma, a 5. O limite é 7. O que fazer?",
      pista: "as quatro deveriam ser parecidas. Qual não é?",
      opcoes: [
        { t: "Investigar a que vibra a 5", certo: true, retorno: "Isso. A leitura dela destoa das irmãs. Verifique a máquina, a operação e o sensor." },
        { t: "Seguir a rotina: todas abaixo do limite", retorno: "Estar abaixo do limite não explica por que uma vibra mais que o dobro das irmãs." },
        { t: "Acompanhar a média das quatro, 2,75 mm/s", retorno: "A média esconde justamente a máquina que destoa." }
      ] },
    { id: "silencio1", cap: 12, apos: 1, erro: ["cap12_dever", 1],
      instrucao: "Suponha 300 peças independentes, com a mesma chance de falha, e nenhuma falhou no período. Com 95% de confiança, até quanto pode ser essa chance?",
      pista: "com zero falhas, o limite é perto de 3 dividido pelo número de peças.",
      opcoes: [
        { t: "Zero: nenhuma falhou", retorno: "Zero falhas em 300 não prova zero. Uma chance pequena também daria esse resultado." },
        { t: "Cerca de 0,3%", retorno: "Isso é 1 em 300. Com zero falhas, o limite de 95% é de cerca de 3 em 300." },
        { t: "Cerca de 1%", certo: true, retorno: "3 ÷ 300 = 1%. Para demonstrar uma chance menor, são precisas mais peças." }
      ] },
    { id: "padrao2", cap: 12, apos: 3, erro: ["cap12_helga", 1],
      instrucao: "Suponha cinco clientes de cidades diferentes. Todos devolvem o mesmo modelo de cadeira, quebrado no mesmo ponto. O que isso já mostra?",
      pista: "o que se repete: a causa ou a forma de quebrar?",
      opcoes: [
        { t: "Um defeito de fabricação que se repete", retorno: "Pode ser, mas isso é uma causa, e ela ainda não foi mostrada. Falta examinar as peças." },
        { t: "Um modo de falha que se repete", certo: true, retorno: "Isso. O padrão já justifica investigar o modelo, antes mesmo de saber a causa." },
        { t: "Um excesso de peso que se repete", retorno: "Também é uma causa possível, e falta mostrar. O que se viu foi a mesma quebra, no mesmo ponto." }
      ] },
    { id: "conseq1", cap: 13, apos: 1, erro: ["cap13_ocupacao", 1],
      instrucao: "Um vaso de pressão antigo fica ao lado do refeitório. Hoje o refeitório mudou para longe. O que isso mudou?",
      pista: "risco é chance vezes consequência. Em qual das duas se mexeu?",
      opcoes: [
        { t: "Caíram a chance de romper e a consequência", retorno: "O vaso é o mesmo, com a mesma pressão. A chance não mudou." },
        { t: "Nada: a chance e a consequência são as mesmas", retorno: "A chance é a mesma, mas há menos gente exposta se ele romper." },
        { t: "A chance é a mesma, e a consequência caiu", certo: true, retorno: "Isso. O risco para as pessoas caiu hoje. O vaso ainda precisa de avaliação." }
      ] }
  ];

  function concluido(n) { return w.JOGO.state.concluidos.indexOf("cap" + String(n).padStart(2, "0")) >= 0; }
  function errou(q) {
    var s = w.JOGO.state, b = s.bancada && s.bancada[q.erro[0]];
    if (s.revisao && s.revisao.q[q.id] === false) return true;
    return !!(b && b.primeira && b.primeira[q.erro[1]] === false);
  }

  /* até duas: primeiro a de um conceito em que o aluno errou, depois a mais antiga */
  function escolher(aula) {
    var r = w.JOGO.state.revisao || { q: {} };
    return QS.filter(function (q) {
      return q.cap < aula && concluido(q.cap) && r.q[q.id] !== true && (aula >= q.cap + q.apos || errou(q));
    }).sort(function (a, b) { return errou(b) - errou(a) || a.cap - b.cap || a.apos - b.apos; }).slice(0, 2);
  }

  /* antes(capítulo, aula, seguir) → true se abriu as perguntas; `seguir` roda no fim ou se o aluno pular */
  function antes(cap, aula, seguir) {
    var s = w.JOGO.state, qs;
    if (!w.Bancada || (s.revisao && s.revisao.feitas[cap])) return false;
    qs = escolher(aula);
    if (!qs.length) return false;
    function fechar(res) {
      if (!s.revisao) s.revisao = { feitas: {}, q: {} };
      s.revisao.feitas[cap] = true;
      (res || []).forEach(function (x, k) { s.revisao.q[qs[k].id] = x.ok && x.tent === 1; });
      w.JOGO.save();
      seguir();
    }
    w.Bancada.abrir("rev_" + cap, {
      titulo: "Antes de viajar",
      aviso: "Situação de exemplo, criada para a revisão. Não é um caso real.",
      refs: qs.map(function (q) { return "Aula " + String(q.cap).padStart(2, "0"); }).filter(function (t, k, l) { return l.indexOf(t) === k; }),
      etapas: qs.map(function (q) { return { tipo: "escolher", instrucao: q.instrucao, pista: q.pista, opcoes: q.opcoes }; })
    }, function (_, res) { fechar(res); }, { aoSair: function () { fechar(null); }, sair: "Pular", fim: "Abrir o capítulo ▶" });
    return true;
  }

  w.Revisao = { antes: antes, escolher: escolher, perguntas: QS };
})(window);
