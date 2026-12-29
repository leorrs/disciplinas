/* ============================================================
   Service worker do pack Metodologia Científica.
   Só atua quando o pack é SERVIDO (http/https); no file:// fica inerte, e é
   por isso que ele não existe dentro dos instaladores .exe e .apk, onde os
   arquivos já estão no disco.

   REFEITO EM 13/09/2026 no modelo do pack Análise de Falhas (correções de
   20/08 de lá), porque o pack prometia "as aulas ficam disponíveis sem
   internet" e não cumpria:

   1. MP3 NUNCA ENTRAVA NO CACHE. O elemento <audio> pede o arquivo com
      cabeçalho `Range: bytes=0-`, e todo host estático de verdade (nginx,
      Apache, GitHub Pages, Netlify, o WebView do APK) responde 206 Partial
      Content. O filtro antigo era `res.status === 200`, então a narração
      inteira era descartada, mesmo depois de ouvida. Pior: a Cache API nem
      aceita guardar uma resposta 206. Agora o pedido com Range é atendido em
      duas partes: buscamos o arquivo INTEIRO sem Range, guardamos esse 200 no
      cache, e devolvemos ao <audio> a fatia que ele pediu, com Content-Range.
      É o padrão do workbox-range-requests, à mão.
   2. O CORE tinha só o app-shell e o jogo. Aula não visitada, resumo,
      briefing e comprovante não abriam offline. Agora o CORE tem o pacote
      inteiro de páginas e código; o áudio continua entrando por uso, que é o
      certo, porque são dezenas de MB.
   3. Não havia aviso de versão nova. Agora o SW avisa a página quando assume
      o controle (postMessage {tipo:"mc-atualizado"}), e o common.js mostra o
      convite de recarregar.
   ============================================================ */
/* 4.0.0 (24/12/2026): as 14 aulas no modelo em telas, os 12 capítulos do Chrono Método dentro do curso, as páginas do projeto de
   pesquisa e a página inicial novas. Subir a versão é o que troca o cache antigo. */
const VERSAO = "4.8.0";
const CACHE = "mc-pack-v" + VERSAO;

/* Páginas e código: tudo o que o aluno pode abrir sem rede. O áudio fica de
   fora de propósito e entra no cache conforme ele ouve. */
const CORE = [
  "index.html", "manifest.webmanifest", "favicon.ico",
  "comprovante.html", "diagnostico.html", "flashcards.html", "glossario.html",
  "banco.html", "jogo.html", "revisao.html", "simulado.html",
  "assets/css/blueprint.css", "assets/css/telas.css", "assets/css/resumo.css",
  "assets/js/theme.js", "assets/js/config.js", "assets/js/common.js",
  "assets/js/narration.js", "assets/js/quiz.js", "assets/js/aluno.js",
  "assets/js/chatbot.js", "assets/js/instrumentos.js", "assets/js/widgets.js", "assets/js/telas.js", "assets/js/telas-aluno.js",
  "assets/js/modelo3d.js", "assets/js/cenas-pesquisa.js",
  "assets/css/figuras-pesquisa.css", "assets/vendor/three.min.js", "assets/vendor/LICENSES.md",
  "exercicios/questoes.js", "exercicios/dados-sup3d.csv",
  "assets/vendor/fonts.css",
  "assets/vendor/fonts/IBMPlexMono-400-latin-ext.woff2", "assets/vendor/fonts/IBMPlexMono-400-latin.woff2",
  "assets/vendor/fonts/IBMPlexMono-500-latin-ext.woff2", "assets/vendor/fonts/IBMPlexMono-500-latin.woff2",
  "assets/vendor/fonts/IBMPlexMono-600-latin-ext.woff2", "assets/vendor/fonts/IBMPlexMono-600-latin.woff2",
  "assets/vendor/fonts/IBMPlexMono-700-latin-ext.woff2", "assets/vendor/fonts/IBMPlexMono-700-latin.woff2",
  "assets/vendor/fonts/IBMPlexSans-400-latin-ext.woff2", "assets/vendor/fonts/IBMPlexSans-400-latin.woff2",
  "assets/icons/icon-192.png", "assets/icons/icon-512.png",
  "assets/icons/apple-touch-icon.png", "assets/icons/favicon-32.png",
  "assets/icons/icon-512-maskable.png",
  /* Arte que vai para o <img> do DOM, e não para o canvas: o emblema do LEAP
     (splash do hub e relatório final do jogo) e os retratos e ilustrações do
     professor no jogo. Sem eles o jogo abre offline com o retrato quebrado em
     TODA fala do professor até a primeira visita com rede. */
  "assets/img/leap/leap_cor.png",
  "assets/img/jogo/prof/busto.png", "assets/img/jogo/prof/epoch.png",
  "assets/img/jogo/prof/exp_aula.png", "assets/img/jogo/prof/exp_neutro.png",
  "assets/img/jogo/prof/exp_feliz.png", "assets/img/jogo/prof/exp_empolgado.png",
  "assets/img/jogo/prof/exp_surpreso.png", "assets/img/jogo/prof/exp_pensativo.png",
  "assets/img/jogo/prof/exp_triste.png",
  "assets/img/jogo/prof/oficina.jpg", "assets/img/jogo/prof/sala_aula.jpg",
  "trabalho-final/briefing.html", "trabalho-final/meu-projeto.html",
  "trabalho-final/ficha-avaliacao.html", "trabalho-final/avaliacao-pares.html",
  "trabalho-final/roteiros-encontros.html", "trabalho-final/ficha-encontro.html"
];
/* as 14 aulas, os 14 resumos e os módulos do jogo, montados em vez de escritos
   à mão: lista escrita à mão envelhece e ninguém percebe */
for (let n = 1; n <= 14; n++) {
  const nn = String(n).padStart(2, "0");
  CORE.push("aulas/aula" + nn + ".html");
  CORE.push("aulas/resumo" + nn + ".html");
}
/* --- CHRONO MÉTODO: motor, referências e conteúdo dos 12 capítulos --- */
/* os capítulos ficam escritos um a um de propósito: o verificar_pack.py
   confere cada nome de módulo aqui dentro, e é assim que um capítulo novo
   que entrou no jogo.html mas não aqui é apanhado antes de sumir offline */
[
  "nucleo", "audio", "arte", "arte_personagens", "arte_cenario", "trajes", "arte_trajes", "corpo", "cenario", "luz", "sprites", "prof_arte", "mapa",
  "dialogo", "arte_abertura", "abertura", "editor", "investigacao", "bancada", "bancada_desenhos", "campanha", "viagem",
  "final", "sala_aula", "capitulo", "refs_aulas", "conteudo_prologo",
  "conteudo_cap01", "conteudo_cap02", "conteudo_cap03", "conteudo_cap04",
  "conteudo_cap05", "conteudo_cap06", "conteudo_cap07", "conteudo_cap08",
  "conteudo_cap09", "conteudo_cap10", "conteudo_cap11", "conteudo_cap12"
].forEach((m) => CORE.push("assets/js/jogo/" + m + ".js"));
/* fotos da bancada de análise do jogo */
["hpylori", "snow_mapa", "nightingale", "mc_copias"].forEach((n) => CORE.push("assets/img/jogo/bancada/" + n + ".webp"));

/* telas:imagens (gerado por gerar_aulas_telas.py; não edite à mão) */
[
  "aulas/img/aula01/bancada.webp",
  "aulas/img/aula01/caderno.webp",
  "aulas/img/aula01/casas_1.webp",
  "aulas/img/aula01/casas_2.webp",
  "aulas/img/aula01/casas_3.webp",
  "aulas/img/aula01/ficha.webp",
  "aulas/img/aula01/historias.webp",
  "aulas/img/aula01/medir.webp",
  "aulas/img/aula01/naturezas.webp",
  "aulas/img/aula01/pedido.webp",
  "aulas/img/aula01/regua.webp",
  "aulas/img/aula02/estante.webp",
  "aulas/img/aula02/ficha.webp",
  "aulas/img/aula02/leitura.webp",
  "aulas/img/aula02/lupa.webp",
  "aulas/img/aula02/normas.webp",
  "aulas/img/aula02/nove.webp",
  "aulas/img/aula02/pilha_1.webp",
  "aulas/img/aula02/pilha_2.webp",
  "aulas/img/aula02/pilha_3.webp",
  "aulas/img/aula02/pla.webp",
  "aulas/img/aula02/repetida.webp",
  "aulas/img/aula03/aposta.webp",
  "aulas/img/aula03/bandeja_1.webp",
  "aulas/img/aula03/bandeja_2.webp",
  "aulas/img/aula03/bandeja_3.webp",
  "aulas/img/aula03/brasil.webp",
  "aulas/img/aula03/campo.webp",
  "aulas/img/aula03/drone.webp",
  "aulas/img/aula03/ficha.webp",
  "aulas/img/aula03/mapa.webp",
  "aulas/img/aula03/medida.webp",
  "aulas/img/aula03/recorte.webp",
  "aulas/img/aula03/tres.webp",
  "aulas/img/aula04/aletas.webp",
  "aulas/img/aula04/bandeja.webp",
  "aulas/img/aula04/fila_0.webp",
  "aulas/img/aula04/fila_1.webp",
  "aulas/img/aula04/fila_2.webp",
  "aulas/img/aula04/garras.webp",
  "aulas/img/aula04/gaveta.webp",
  "aulas/img/aula04/mapa.webp",
  "aulas/img/aula04/plano.webp",
  "aulas/img/aula04/superficies.webp",
  "aulas/img/aula05/balanca.webp",
  "aulas/img/aula05/bancadas.webp",
  "aulas/img/aula05/campo.webp",
  "aulas/img/aula05/ensaio.webp",
  "aulas/img/aula05/entrevista.webp",
  "aulas/img/aula05/lote_0.webp",
  "aulas/img/aula05/lote_1.webp",
  "aulas/img/aula05/lote_2.webp",
  "aulas/img/aula05/tres_grupos.webp",
  "aulas/img/aula06/chaves.webp",
  "aulas/img/aula06/comprimido.webp",
  "aulas/img/aula06/cp11.webp",
  "aulas/img/aula06/envelope.webp",
  "aulas/img/aula06/mesa_dados.webp",
  "aulas/img/aula06/metrologia.webp",
  "aulas/img/aula06/micrometro.webp",
  "aulas/img/aula06/regua.webp",
  "aulas/img/aula07/caderno.webp",
  "aulas/img/aula07/caneta.webp",
  "aulas/img/aula07/cozinha.webp",
  "aulas/img/aula07/cp_garra.webp",
  "aulas/img/aula07/entrevista.webp",
  "aulas/img/aula07/envelope.webp",
  "aulas/img/aula07/fatias.webp",
  "aulas/img/aula07/ficha.webp",
  "aulas/img/aula07/ponto.webp",
  "aulas/img/aula08/arquivo.webp",
  "aulas/img/aula08/bancadas.webp",
  "aulas/img/aula08/bandeja.webp",
  "aulas/img/aula08/cafe.webp",
  "aulas/img/aula08/calibracao.webp",
  "aulas/img/aula08/chave.webp",
  "aulas/img/aula08/fichas.webp",
  "aulas/img/aula08/gaveta.webp",
  "aulas/img/aula08/plano.webp",
  "aulas/img/aula08/termo.webp",
  "aulas/img/aula09/andaime.webp",
  "aulas/img/aula09/citada.webp",
  "aulas/img/aula09/fichario.webp",
  "aulas/img/aula09/folhas.webp",
  "aulas/img/aula09/moldura.webp",
  "aulas/img/aula09/prateleira.webp",
  "aulas/img/aula09/regua.webp",
  "aulas/img/aula09/seis_quadros.webp",
  "aulas/img/aula09/tiras.webp",
  "aulas/img/aula10/barra1.webp",
  "aulas/img/aula10/barra2.webp",
  "aulas/img/aula10/barra3.webp",
  "aulas/img/aula10/caderno.webp",
  "aulas/img/aula10/ficha.webp",
  "aulas/img/aula10/forno.webp",
  "aulas/img/aula10/leitor.webp",
  "aulas/img/aula10/mesa.webp",
  "aulas/img/aula10/revista.webp",
  "aulas/img/aula10/suportes.webp",
  "aulas/img/aula11/assinatura.webp",
  "aulas/img/aula11/envelope.webp",
  "aulas/img/aula11/estante.webp",
  "aulas/img/aula11/ferramentas.webp",
  "aulas/img/aula11/fontes.webp",
  "aulas/img/aula11/forma.webp",
  "aulas/img/aula11/gaveta.webp",
  "aulas/img/aula11/globo.webp",
  "aulas/img/aula11/maquina.webp",
  "aulas/img/aula11/trinca.webp",
  "aulas/img/aula12/acervo.webp",
  "aulas/img/aula12/bandejas.webp",
  "aulas/img/aula12/chave.webp",
  "aulas/img/aula12/cronometro.webp",
  "aulas/img/aula12/desmontado.webp",
  "aulas/img/aula12/forja.webp",
  "aulas/img/aula12/gavetas.webp",
  "aulas/img/aula12/isca.webp",
  "aulas/img/aula12/parecer.webp",
  "aulas/img/aula12/vitrine.webp",
  "aulas/img/aula13/apagada.webp",
  "aulas/img/aula13/congresso.webp",
  "aulas/img/aula13/corredor.webp",
  "aulas/img/aula13/descuido.webp",
  "aulas/img/aula13/fundo.webp",
  "aulas/img/aula13/porta.webp",
  "aulas/img/aula13/recorte.webp",
  "aulas/img/aula13/roteiro.webp",
  "aulas/img/aula14/biblioteca.webp",
  "aulas/img/aula14/corpo11.webp",
  "aulas/img/aula14/deposito.webp",
  "aulas/img/aula14/envelope.webp",
  "aulas/img/aula14/estante.webp",
  "aulas/img/aula14/mesa.webp",
  "aulas/img/aula14/planilha.webp",
  "aulas/img/aula14/reuso.webp",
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
   Migrar os áudios pouparia download, mas o fetch aqui é cache-first: um MP3
   migrado nunca mais seria buscado, e bastaria uma correção de texto narrado
   para o aluno ouvir para sempre a versão velha dizendo outra coisa. Entre
   baixar de novo e ouvir errado, baixar de novo. */
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k.startsWith("mc-pack-v")).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: "window" }))
      .then((cs) => cs.forEach((c) => c.postMessage({ tipo: "mc-atualizado", versao: VERSAO })))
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
