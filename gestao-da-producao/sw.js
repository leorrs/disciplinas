/* Service worker do pack Gestão da Produção.
   Só atua quando o pack é SERVIDO (http/https) — no file:// fica inerte.
   Estratégia: cache-first com preenchimento em tempo de uso (a aula vai para o
   cache conforme você navega), para funcionar offline depois da 1ª visita.
   O app-shell é pré-cacheado no install. */
/* O nome do cache leva a versão do app (a mesma do splash do index.html; o
   verificar_pack.py confere as duas). Com nome fixo, o cache-first servia a
   página ANTIGA na primeira abertura depois de atualizar o app, e o splash
   chegava a mostrar a versão anterior. Nome novo = o activate apaga o velho. */
/* v1.25 (18/11/2026): abertura e tela de título do jogo em imagens (pixel art da
   biblioteca da família), no módulo gerado arte_abertura.js. */
/* v1.26 (18/11/2026): arte em imagens no jogo (personagens e salas da biblioteca
   da família), nos módulos arte.js, arte_personagens.js e arte_cenario.js. */
const CACHE = "gp-pack-v1.49";
const CORE = [
  "index.html",
  "comprovante.html",
  "aulas/aula13.html",
  "aulas/resumo13.html",
  "aulas/aula14.html",
  "aulas/resumo14.html",
  "assets/css/figuras-producao.css",
  "assets/js/laboratorios-producao.js",
  "assets/js/modelo3d.js",
  "assets/js/centro-distribuicao.js",
  "assets/js/motor-partida.js",
  "assets/js/aluno.js",
  "assets/vendor/three.min.js",
  "assets/vendor/three-LICENSE.txt",
  "assets/vendor/apexcharts.min.js",
  "assets/vendor/fonts.css",
  "exercicios/questoes.js",
  "exercicios/glossario.js",
  "simulado.html",
  "glossario.html",
  "flashcards.html",
  "revisao.html",
  "trabalho-final/roteiros-encontros.html",
  "trabalho-final/briefing.html",
  "trabalho-final/meu-projeto.html",
  "trabalho-final/ficha-encontro.html",
  "trabalho-final/ficha-avaliacao.html",
  "trabalho-final/avaliacao-pares.html",
  "trabalho-final/oficinas.html",
  "assets/vendor/fonts/ibm-plex-mono-400.woff2",
  "assets/vendor/fonts/ibm-plex-mono-500.woff2",
  "assets/vendor/fonts/ibm-plex-mono-600.woff2",
  "assets/vendor/fonts/ibm-plex-mono-700.woff2",
  "assets/vendor/fonts/ibm-plex-sans-400.woff2",
  "assets/vendor/fonts/ibm-plex-sans-500.woff2",
  "assets/vendor/fonts/ibm-plex-sans-600.woff2",
  "assets/vendor/fonts/ibm-plex-sans-700.woff2",
  "manifest.webmanifest",
  "assets/css/blueprint.css",
  "assets/js/theme.js",
  "assets/js/config.js",
  "assets/js/common.js",
  "assets/js/narration.js",
  "assets/js/quiz.js",
  "assets/js/chatbot.js",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  /* O logo do laboratório vai para um <img> do splash, que é a PRIMEIRA coisa
     que a página desenha. Fora do CORE ele só entraria em cache depois de uma
     abertura com rede, e quem instalasse o site como aplicativo e abrisse pela
     primeira vez offline veria o splash com o buraco da imagem quebrada. */
  "assets/img/leap/leap_cor.png",
  /* O jogo também é app-shell. Sem isto ele só funcionava offline depois de
     aberto uma vez COM rede, porque o cache só se preenche em tempo de uso:
     quem instalasse o site como aplicativo e nunca tivesse aberto o jogo
     ficava sem ele justamente no avião. Um arquivo ausente não derruba a
     instalação, então acrescentar aqui é seguro. */
  "jogo.html",
  "assets/js/jogo/nucleo.js",
  "assets/js/jogo/audio.js",
  "assets/js/jogo/arte.js",
  "assets/js/jogo/arte_personagens.js",
  "assets/js/jogo/arte_cenario.js",
  "assets/js/jogo/trajes.js",
  "assets/js/jogo/arte_trajes.js",
  "assets/js/jogo/sprites.js",
  "assets/js/jogo/cenario.js",
  "assets/js/jogo/luz.js",
  "assets/js/jogo/corpo.js",
  "assets/js/jogo/chefe_arte.js",
  "assets/img/jogo/chefe/busto.png",
  "assets/img/jogo/chefe/chao_fabrica.jpg",
  "assets/img/jogo/chefe/chefe_caneca.png",
  "assets/img/jogo/chefe/exp_aula.png",
  "assets/img/jogo/chefe/exp_empolgado.png",
  "assets/img/jogo/chefe/exp_feliz.png",
  "assets/img/jogo/chefe/exp_neutro.png",
  "assets/img/jogo/chefe/exp_pensativo.png",
  "assets/img/jogo/chefe/exp_surpreso.png",
  "assets/img/jogo/chefe/exp_triste.png",
  "assets/img/jogo/chefe/fachada.jpg",
  "assets/img/jogo/chefe/sala_reunioes.jpg",
  "assets/js/jogo/mapa.js",
  "assets/js/jogo/dialogo.js",
  "assets/js/jogo/depoimento.js",
  "assets/js/jogo/arte_abertura.js",
  "assets/js/jogo/abertura.js",
  "assets/js/jogo/editor.js",
  "assets/js/jogo/campo.js",
  "assets/js/jogo/plano.js",
  "assets/js/jogo/reuniao.js",
  "assets/js/jogo/semana.js",
  "assets/js/jogo/temporada.js",
  "assets/js/jogo/sala_reunioes.js",
  "assets/js/jogo/final.js",
  "assets/js/jogo/episodio.js",
  "assets/js/jogo/conteudo_ep00.js",
  "assets/js/jogo/conteudo_ep01.js",
  "assets/js/jogo/conteudo_ep06.js",
  "assets/js/jogo/conteudo_ep02.js",
  "assets/js/jogo/conteudo_ep03.js",
  "assets/js/jogo/conteudo_ep04.js",
  "assets/js/jogo/conteudo_ep05.js",
  "assets/js/jogo/bancada.js",
  "assets/img/jogo/bancada/ep06_rf.webp",
  "assets/img/jogo/bancada/ep08_solda.webp",
  "assets/img/jogo/bancada/gp_fila.webp",
  "assets/js/jogo/conteudo_ep07.js",
  "assets/js/jogo/conteudo_ep08.js",
  "assets/js/jogo/conteudo_ep09.js",
  "assets/js/jogo/conteudo_ep10.js",
  "assets/js/jogo/conteudo_ep11.js",
  "assets/js/jogo/conteudo_ep12.js",
  "assets/js/jogo/conteudo_ep13.js",
  "assets/js/jogo/conteudo_ep14.js"
];

/* telas:imagens (gerado por gerar_aulas_telas.py; não edite à mão) */
[
  "assets/css/telas.css",
  "assets/js/telas.js",
  "assets/js/telas-aluno.js",
  "assets/js/widgets.js",
  "assets/js/instrumentos.js",
  "aulas/img/aula00/biblioteca.webp",
  "aulas/img/aula00/caderno.webp",
  "aulas/img/aula00/celular.webp",
  "aulas/img/aula00/equipe.webp",
  "aulas/img/aula00/plantao.webp",
  "aulas/img/aula00/quadro.webp",
  "aulas/img/aula00/sala.webp",
  "aulas/img/aula01/bikes.webp",
  "aulas/img/aula01/chao.webp",
  "aulas/img/aula01/escritorio.webp",
  "aulas/img/aula01/fachada.webp",
  "aulas/img/aula01/gemba.webp",
  "aulas/img/aula01/montagem.webp",
  "aulas/img/aula01/painel.webp",
  "aulas/img/aula02/cronometro.webp",
  "aulas/img/aula02/estufa.webp",
  "aulas/img/aula02/fila.webp",
  "aulas/img/aula02/inspecao.webp",
  "aulas/img/aula02/loja.webp",
  "aulas/img/aula02/mapeamento.webp",
  "aulas/img/aula02/software.webp",
  "aulas/img/aula03/corredor.webp",
  "aulas/img/aula03/doca.webp",
  "aulas/img/aula03/equipe.webp",
  "aulas/img/aula03/montagem.webp",
  "aulas/img/aula03/painel.webp",
  "aulas/img/aula03/supermercado.webp",
  "aulas/img/aula03/telefone.webp",
  "aulas/img/aula04/apontamento.webp",
  "aulas/img/aula04/calendario.webp",
  "aulas/img/aula04/deposito.webp",
  "aulas/img/aula04/hangar.webp",
  "aulas/img/aula04/patio.webp",
  "aulas/img/aula04/pecas.webp",
  "aulas/img/aula04/reuniao.webp",
  "aulas/img/aula05/conversa.webp",
  "aulas/img/aula05/encalhe.webp",
  "aulas/img/aula05/estacoes.webp",
  "aulas/img/aula05/monitor.webp",
  "aulas/img/aula05/presentes.webp",
  "aulas/img/aula05/relatorio.webp",
  "aulas/img/aula05/vitrine.webp",
  "aulas/img/aula06/corrente.webp",
  "aulas/img/aula06/corte.webp",
  "aulas/img/aula06/fila.webp",
  "aulas/img/aula06/linha.webp",
  "aulas/img/aula06/linha_corte.webp",
  "aulas/img/aula06/linha_hoje.webp",
  "aulas/img/aula06/linha_solda.webp",
  "aulas/img/aula06/montador.webp",
  "aulas/img/aula06/proposta.webp",
  "aulas/img/aula06/pulmao.webp",
  "aulas/img/aula06/simulacao.webp",
  "aulas/img/aula07/almoxarifado.webp",
  "aulas/img/aula07/caixas.webp",
  "aulas/img/aula07/contagem.webp",
  "aulas/img/aula07/estoque_cheio.webp",
  "aulas/img/aula07/estoque_enxuto.webp",
  "aulas/img/aula07/estoque_medio.webp",
  "aulas/img/aula07/leitor.webp",
  "aulas/img/aula07/porto.webp",
  "aulas/img/aula07/selins.webp",
  "aulas/img/aula08/cabine.webp",
  "aulas/img/aula08/camera.webp",
  "aulas/img/aula08/gabarito.webp",
  "aulas/img/aula08/operador.webp",
  "aulas/img/aula08/paquimetro.webp",
  "aulas/img/aula08/quadros.webp",
  "aulas/img/aula08/tubos.webp",
  "aulas/img/aula09/bloqueio.webp",
  "aulas/img/aula09/cnc.webp",
  "aulas/img/aula09/madrugada.webp",
  "aulas/img/aula09/operador_cnc.webp",
  "aulas/img/aula09/rolamento.webp",
  "aulas/img/aula09/sensor.webp",
  "aulas/img/aula09/solda_vazia.webp",
  "aulas/img/aula10/equipe.webp",
  "aulas/img/aula10/loja.webp",
  "aulas/img/aula10/mesa.webp",
  "aulas/img/aula10/painel.webp",
  "aulas/img/aula10/pousada.webp",
  "aulas/img/aula10/prontas.webp",
  "aulas/img/aula10/tubos.webp",
  "aulas/img/aula11/auditor.webp",
  "aulas/img/aula11/camera.webp",
  "aulas/img/aula11/cnc.webp",
  "aulas/img/aula11/dados.webp",
  "aulas/img/aula11/sensor.webp",
  "aulas/img/aula11/solda.webp",
  "aulas/img/aula11/tablet.webp",
  "aulas/img/aula12/diretoria.webp",
  "aulas/img/aula12/fila.webp",
  "aulas/img/aula12/gemba.webp",
  "aulas/img/aula12/parada.webp",
  "aulas/img/aula12/reuniao.webp",
  "aulas/img/aula12/selim.webp",
  "aulas/img/aula12/torre.webp",
  "aulas/img/aula13/centro.webp",
  "aulas/img/aula13/doca.webp",
  "aulas/img/aula13/estrada.webp",
  "aulas/img/aula13/loja.webp",
  "aulas/img/aula13/navio.webp",
  "aulas/img/aula13/recebimento.webp",
  "aulas/img/aula13/reposicao.webp",
  "aulas/img/aula13/selim.webp",
  "aulas/img/aula14/cabine.webp",
  "aulas/img/aula14/carpete.webp",
  "aulas/img/aula14/energia.webp",
  "aulas/img/aula14/explodida.webp",
  "aulas/img/aula14/motor.webp",
  "aulas/img/aula14/nucleo.webp",
  "aulas/img/aula14/quadros.webp",
  "aulas/img/aula14/triagem.webp",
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

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k.startsWith("gp-pack-v")).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* devolve ao <audio> ou <video> a fatia pedida, a partir da resposta inteira do cache */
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

  /* áudio e vídeo com Range: guarda o arquivo INTEIRO e serve a fatia (funciona offline e permite avançar) */
  if (req.headers.has("range") && new URL(req.url).origin === self.location.origin) {
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      let inteira = await c.match(req.url);
      if (!inteira) {
        try {
          const r = await fetch(req.url);          // sem Range: vem 200 completo
          if (r && r.ok && r.status === 200) { await c.put(req.url, r.clone()); inteira = r; }
        } catch (err) { /* offline e sem cache: cai no fetch normal abaixo */ }
      }
      return inteira ? fatia(req, inteira.clone()) : fetch(req);
    })());
    return;
  }

  e.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const hit = await cache.match(req) || (req.mode === "navigate" && await cache.match(req, {ignoreSearch:true}));
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.status === 200 && (res.type === "basic" || res.type === "cors")) {
          const copy = res.clone();
          if (new URL(req.url).origin === self.location.origin) e.waitUntil(cache.put(req, copy));
        }
        return res;
      });
    })
  );
});
