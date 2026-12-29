/* ============================================================
   Service worker do pack Projeto de Bancadas Experimentais.
   Só atua quando o pack é SERVIDO (http/https); no file:// fica inerte, e é
   por isso que ele não existe dentro dos instaladores .exe e .apk.
   Herdado do sw.js 5.0.1 da Análise de Falhas (PROCEDENCIA data-ok-af: esta
   linha nomeia a disciplina de ORIGEM do motor. A primeira marca faz o
   _renomear_marca.py pular a linha inteira; a segunda faz o verificar_pack.py
   aceitar aqui o NOME da disciplina irmã, exceção da spec 5.2. São scripts
   diferentes, cada um lê a sua marca, e uma não anula a outra). Mesmo motor:
   Range do <audio> servido a partir
   do arquivo inteiro em cache, CORE montado por laço, aviso de versão nova por
   postMessage. Toda correção publicada exige subir VERSAO.
   ============================================================ */
/* 2.0.0 (24/12/2026): as 15 aulas no modelo em telas, os capítulos do Chrono Bancada dentro do curso, o desafio do semestre em
   equipes (portal, trabalho-final/ e Construtor do Projeto) e a página inicial nova. Subir a versão é o que troca o cache antigo. */
const VERSAO = "2.8.0";
const CACHE = "pb-pack-v" + VERSAO;

/* Páginas e código: tudo o que o aluno pode abrir sem rede. O áudio fica de
   fora de propósito (108 MB), e entra no cache conforme ele ouve. */
const CORE = [
  "index.html", "manifest.webmanifest", "favicon.ico",
  "banco.html", "comprovante.html", "diagnostico.html", "flashcards.html",
  "glossario.html", "jogo.html", "revisao.html", "simulado.html",
  "assets/css/blueprint.css", "assets/css/telas.css", "assets/css/resumo.css", "assets/css/tribologia.css",
  "assets/js/theme.js", "assets/js/config.js", "assets/js/common.js",
  "assets/js/narration.js", "assets/js/quiz.js", "assets/js/aluno.js",
  "assets/js/chatbot.js", "assets/js/instrumentos.js", "assets/js/widgets.js", "assets/js/telas.js", "assets/js/telas-aluno.js", "assets/js/visor-bancada.js",
  "assets/js/modelo3d.js", "assets/js/maquete-tribologia.js", "assets/js/contato-hertz.js", "assets/js/mancal-stribeck.js",
  "assets/js/tribometro-fzg.js", "assets/js/portico-isolado.js", "assets/js/atuador-forca.js", "assets/js/celula-wheatstone.js",
  "assets/js/cadeia-aquisicao.js", "assets/js/calibracao-pesos.js", "assets/js/bancada-protegida.js",
  "assets/js/tribometro-aberto.js", "assets/js/bancada-documentada.js", "assets/vendor/three.min.js",
  "exercicios/questoes.js",
  "assets/vendor/fonts.css",
  "assets/icons/icon-192.png", "assets/icons/icon-512.png",
  "assets/icons/apple-touch-icon.png", "assets/icons/favicon-32.png",
  "assets/icons/icon-512-maskable.png",
  /* Arte que vai para o <img> do DOM, e não para o canvas: o emblema do LEAP
     (hub e relatório final) e os retratos e ilustrações do professor no jogo.
     Ficavam fora do CORE, então o jogo abria offline com o retrato quebrado
     em TODA fala do professor até a primeira visita com rede. ~200 KB. */
  "assets/img/leap/leap_cor.png",
  "assets/img/jogo/prof/busto.png", "assets/img/jogo/prof/epoch.png",
  "assets/img/jogo/prof/exp_aula.png", "assets/img/jogo/prof/exp_neutro.png",
  "assets/img/jogo/prof/exp_feliz.png", "assets/img/jogo/prof/exp_empolgado.png",
  "assets/img/jogo/prof/exp_surpreso.png", "assets/img/jogo/prof/exp_pensativo.png",
  "assets/img/jogo/prof/exp_triste.png",
  "assets/img/jogo/prof/oficina.jpg", "assets/img/jogo/prof/sala_aula.jpg",
  "trabalho-final/meu-projeto.html",
  "trabalho-final/briefing.html", "trabalho-final/meu-pitch.html",
  "trabalho-final/ficha-avaliacao.html", "trabalho-final/avaliacao-pares.html",
  "trabalho-final/roteiros-encontros.html", "trabalho-final/ficha-encontro.html"
];
/* a aula 00, as 14 aulas, seus resumos e os módulos do jogo, montados em vez de
   escritos à mão: lista escrita à mão envelhece e ninguém percebe */
for (let n = 0; n <= 14; n++) {
  const nn = String(n).padStart(2, "0");
  CORE.push("aulas/aula" + nn + ".html");
  if (n >= 1) CORE.push("aulas/resumo" + nn + ".html");
}
[
  "nucleo", "audio", "arte", "arte_personagens", "arte_cenario", "trajes", "arte_trajes", "corpo", "cenario", "sprites", "prof_arte", "mapa",
  "dialogo", "arte_abertura", "abertura", "editor", "investigacao", "bancada", "bancada_desenhos", "campanha", "viagem",
  "final", "sala_aula", "capitulo", "conteudo_prologo"
].concat(
  Array.from({ length: 13 }, (_, i) => "conteudo_cap" + String(i + 1).padStart(2, "0"))
).forEach((m) => CORE.push("assets/js/jogo/" + m + ".js"));
/* fotos da bancada de análise do jogo */
["fadiga_pedal", "tunel_wright", "pb_braco", "pb_bloqueio", "pb_cascata", "pb_marcas"].forEach((n) => CORE.push("assets/img/jogo/bancada/" + n + ".webp"));

/* telas:imagens (gerado por gerar_aulas_telas.py; não edite à mão) */
[
  "aulas/img/aula00/ajuste.webp",
  "aulas/img/aula00/bancada_vazia.webp",
  "aulas/img/aula00/biblioteca.webp",
  "aulas/img/aula00/caderno.webp",
  "aulas/img/aula00/defesa.webp",
  "aulas/img/aula00/equipe.webp",
  "aulas/img/aula00/espelho.webp",
  "aulas/img/aula00/estudo.webp",
  "aulas/img/aula00/ficha.webp",
  "aulas/img/aula00/relatorio.webp",
  "aulas/img/aula00/treinador.webp",
  "aulas/img/aula01/alinhar.webp",
  "aulas/img/aula01/bancada.webp",
  "aulas/img/aula01/caderno.webp",
  "aulas/img/aula01/eixo_partido.webp",
  "aulas/img/aula01/folha.webp",
  "aulas/img/aula01/maquina.webp",
  "aulas/img/aula01/medidor.webp",
  "aulas/img/aula01/oficina.webp",
  "aulas/img/aula01/padrao.webp",
  "aulas/img/aula01/papeis.webp",
  "aulas/img/aula01/vizinhas.webp",
  "aulas/img/aula02/balanca.webp",
  "aulas/img/aula02/camara.webp",
  "aulas/img/aula02/cascos.webp",
  "aulas/img/aula02/familias.webp",
  "aulas/img/aula02/ficha.webp",
  "aulas/img/aula02/galeria.webp",
  "aulas/img/aula02/oceano.webp",
  "aulas/img/aula02/planador.webp",
  "aulas/img/aula02/roda.webp",
  "aulas/img/aula02/tanque.webp",
  "aulas/img/aula02/trilha.webp",
  "aulas/img/aula02/tunel.webp",
  "aulas/img/aula03/alinhamento.webp",
  "aulas/img/aula03/caixas.webp",
  "aulas/img/aula03/configuracoes.webp",
  "aulas/img/aula03/ficha.webp",
  "aulas/img/aula03/fracao.webp",
  "aulas/img/aula03/limpeza.webp",
  "aulas/img/aula03/marca.webp",
  "aulas/img/aula03/mesa.webp",
  "aulas/img/aula03/padrao.webp",
  "aulas/img/aula03/tribometro.webp",
  "aulas/img/aula03/vizinhos.webp",
  "aulas/img/aula04/aparelho_contato.webp",
  "aulas/img/aula04/calha_minerio.webp",
  "aulas/img/aula04/cambridge_noite.webp",
  "aulas/img/aula04/contato_100.webp",
  "aulas/img/aula04/contato_200.webp",
  "aulas/img/aula04/contato_400.webp",
  "aulas/img/aula04/contato_fundo.webp",
  "aulas/img/aula04/hertz_forte.webp",
  "aulas/img/aula04/hertz_leve.webp",
  "aulas/img/aula04/hertz_media.webp",
  "aulas/img/aula04/pista_riscos.webp",
  "aulas/img/aula05/bancada_polia.webp",
  "aulas/img/aula05/berlim_sala.webp",
  "aulas/img/aula05/bucha_fundo.webp",
  "aulas/img/aula05/bucha_parado.webp",
  "aulas/img/aula05/bucha_partida.webp",
  "aulas/img/aula05/bucha_regime.webp",
  "aulas/img/aula05/regime_filme.webp",
  "aulas/img/aula05/regime_limite.webp",
  "aulas/img/aula05/regime_misto.webp",
  "aulas/img/aula05/regime_rapido.webp",
  "aulas/img/aula05/usinagem_mql.webp",
  "aulas/img/aula05/vedacao.webp",
  "aulas/img/aula06/bancada_circuito.webp",
  "aulas/img/aula06/flanco_escoriado.webp",
  "aulas/img/aula06/laco_aberto.webp",
  "aulas/img/aula06/laco_fechado.webp",
  "aulas/img/aula06/laco_fundo.webp",
  "aulas/img/aula06/marca_servico.webp",
  "aulas/img/aula06/munique_sala.webp",
  "aulas/img/aula06/pino_disco.webp",
  "aulas/img/aula06/quatro_esferas.webp",
  "aulas/img/aula07/apoio_cinematico.webp",
  "aulas/img/aula07/hanford_tubo.webp",
  "aulas/img/aula07/laje_acelerometros.webp",
  "aulas/img/aula07/martelo_impacto.webp",
  "aulas/img/aula07/materiais_base.webp",
  "aulas/img/aula07/plataforma_isolada.webp",
  "aulas/img/aula07/portico_fundo.webp",
  "aulas/img/aula07/relogio_pratos.webp",
  "aulas/img/aula07/relogio_travessao.webp",
  "aulas/img/aula08/agua_media.webp",
  "aulas/img/aula08/agua_parada.webp",
  "aulas/img/aula08/agua_rapida.webp",
  "aulas/img/aula08/braco_pesos.webp",
  "aulas/img/aula08/cabos_motor.webp",
  "aulas/img/aula08/estaleiro.webp",
  "aulas/img/aula08/freio_fundo.webp",
  "aulas/img/aula08/indicador.webp",
  "aulas/img/aula08/malha_forca.webp",
  "aulas/img/aula08/motores.webp",
  "aulas/img/aula09/aneis.webp",
  "aulas/img/aula09/forca_centro.webp",
  "aulas/img/aula09/forca_longe.webp",
  "aulas/img/aula09/forca_perto.webp",
  "aulas/img/aula09/lamina.webp",
  "aulas/img/aula09/mesa_fundo.webp",
  "aulas/img/aula09/oficina.webp",
  "aulas/img/aula09/quartzo.webp",
  "aulas/img/aula09/sensores.webp",
  "aulas/img/aula09/termovisor.webp",
  "aulas/img/aula10/corredor_fundo.webp",
  "aulas/img/aula10/detector.webp",
  "aulas/img/aula10/galeria.webp",
  "aulas/img/aula10/laco_terra.webp",
  "aulas/img/aula10/luz_curta.webp",
  "aulas/img/aula10/luz_longa.webp",
  "aulas/img/aula10/luz_media.webp",
  "aulas/img/aula10/placas.webp",
  "aulas/img/aula10/relogio.webp",
  "aulas/img/aula11/cadeia.webp",
  "aulas/img/aula11/espelho.webp",
  "aulas/img/aula11/instalada.webp",
  "aulas/img/aula11/liberacao.webp",
  "aulas/img/aula11/massa_1.webp",
  "aulas/img/aula11/massa_10.webp",
  "aulas/img/aula11/massa_4.webp",
  "aulas/img/aula11/mesma_peca.webp",
  "aulas/img/aula11/padrao_fundo.webp",
  "aulas/img/aula11/sala_optica.webp",
  "aulas/img/aula12/grade_sonda.webp",
  "aulas/img/aula12/guarda_caixa.webp",
  "aulas/img/aula12/mola_comprimida.webp",
  "aulas/img/aula12/oficina_noite.webp",
  "aulas/img/aula12/posto_corta.webp",
  "aulas/img/aula12/posto_fundo.webp",
  "aulas/img/aula12/posto_tampa.webp",
  "aulas/img/aula12/posto_trava.webp",
  "aulas/img/aula12/quadro_cadeado.webp",
  "aulas/img/aula13/bancada_manha.webp",
  "aulas/img/aula13/montagem_disco.webp",
  "aulas/img/aula13/montagem_eixo.webp",
  "aulas/img/aula13/montagem_fechada.webp",
  "aulas/img/aula13/montagem_fundo.webp",
  "aulas/img/aula13/pasta_comissionamento.webp",
  "aulas/img/aula13/recebimento.webp",
  "aulas/img/aula13/relogio_pista.webp",
  "aulas/img/aula13/suportes_lote.webp",
  "aulas/img/aula13/tribometro_aberto.webp",
  "aulas/img/aula14/celula_pesos.webp",
  "aulas/img/aula14/celulas_gemeas.webp",
  "aulas/img/aula14/copia_aprovado.webp",
  "aulas/img/aula14/copia_construido.webp",
  "aulas/img/aula14/copia_fundo.webp",
  "aulas/img/aula14/filtro_saturado.webp",
  "aulas/img/aula14/manual_painel.webp",
  "aulas/img/aula14/microscopio_aberto.webp",
  "aulas/img/aula14/segundo_laboratorio.webp",
  "aulas/img/aula14/volta_laboratorio.webp",
].forEach((u) => CORE.push(u));
/* /telas:imagens */

/* Um arquivo por vez em cada uma das 8 filas, com até três tentativas. Pedir os
   duzentos e tantos de uma vez estourava a rede, e o que falhava ficava faltando,
   calado, para quem abrisse a aula sem internet. Arquivo que não existe é pulado:
   ele não derruba a instalação. */
async function guardar(c, u) {
  for (let vez = 1; vez <= 3; vez++) {
    try {
      const r = await fetch(u);
      if (r.ok) { await c.put(u, r); return; }
      if (r.status < 500) return;
    } catch (err) { /* a conexão caiu: tenta de novo */ }
    if (vez < 3) await new Promise((segue) => setTimeout(segue, 400 * vez));
  }
}
async function instalar() {
  const c = await caches.open(CACHE), fila = CORE.slice();
  const puxa = async () => { while (fila.length) await guardar(c, fila.shift()); };
  await Promise.all(Array.from({ length: 8 }, puxa));
}

self.addEventListener("install", (e) => {
  e.waitUntil(instalar().then(() => self.skipWaiting()));
});

/* Versão nova APAGA o cache antigo inteiro, MP3 junto, e isso é escolha.
   A alternativa seria migrar os áudios para o cache novo e poupar ao aluno uns
   53 MB de download depois de cada atualização. Não dá: o fetch aqui é
   cache-first, então um MP3 migrado nunca mais seria buscado, e bastaria uma
   correção de texto narrado para o aluno ouvir para sempre a versão velha
   dizendo outra coisa. Entre baixar de novo e ouvir errado, baixar de novo.
   Atualização de pack é rara; narração errada é permanente. */
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k.startsWith("pb-pack-v")).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: "window" }))
      .then((cs) => cs.forEach((c) => c.postMessage({ tipo: "pb-atualizado", versao: VERSAO })))
  );
});

/* devolve ao <audio> a fatia pedida, a partir da resposta inteira do cache */
async function fatia(req, inteira) {
  const faixa = req.headers.get("range") || "";
  const m = /bytes=(\d*)-(\d*)/.exec(faixa);
  const buf = await inteira.arrayBuffer();
  const total = buf.byteLength;
  let ini = m && m[1] ? parseInt(m[1], 10) : 0;
  let fim = m && m[2] ? parseInt(m[2], 10) : total - 1;
  if (isNaN(ini) || ini < 0) ini = 0;
  if (isNaN(fim) || fim >= total) fim = total - 1;
  if (ini > fim) return new Response(null, { status: 416 });
  return new Response(buf.slice(ini, fim + 1), {
    status: 206,
    headers: {
      "Content-Type": inteira.headers.get("Content-Type") || "audio/mpeg",
      "Content-Range": "bytes " + ini + "-" + fim + "/" + total,
      "Content-Length": String(fim - ini + 1),
      "Accept-Ranges": "bytes"
    }
  });
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;

  /* mídia com Range: guarda o arquivo INTEIRO e serve a fatia */
  if (req.headers.has("range")) {
    e.respondWith((async () => {
      const url = new URL(req.url);
      const c = await caches.open(CACHE);
      let inteira = await c.match(url.pathname + url.search, { ignoreSearch: false })
                 || await c.match(req.url);
      if (!inteira) {
        try {
          const r = await fetch(req.url);          // sem Range: vem 200 completo
          if (r && r.ok && r.status === 200) {
            await c.put(req.url, r.clone());
            inteira = r;
          }
        } catch (err) { /* offline e sem cache: cai no fetch normal abaixo */ }
      }
      if (inteira) return fatia(req, inteira.clone());
      return fetch(req);
    })());
    return;
  }

  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && res.status === 200 && (res.type === "basic" || res.type === "cors")) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
