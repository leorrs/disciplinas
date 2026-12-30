/* ============================================================
   Service worker do pack Análise de Falhas.
   Só atua quando o pack é SERVIDO (http/https); no file:// fica inerte, e é
   por isso que ele não existe dentro dos instaladores .exe e .apk, onde os
   arquivos já estão no disco.

   TRÊS CORREÇÕES DE 20/08, todas com a mesma raiz: o pack prometia
   "as aulas ficam disponíveis sem internet" e não cumpria.

   1. MP3 NUNCA ENTRAVA NO CACHE. O elemento <audio> pede o arquivo com
      cabeçalho `Range: bytes=0-`, e todo host estático de verdade (nginx,
      Apache, GitHub Pages, Netlify) responde 206 Partial Content. O filtro
      antigo era `res.status === 200`, então a narração inteira era
      descartada, mesmo depois de ouvida. Pior: a Cache API nem aceita
      guardar uma resposta 206. Agora o pedido com Range é atendido em duas
      partes: buscamos o arquivo INTEIRO sem Range, guardamos esse 200 no
      cache, e devolvemos ao <audio> a fatia que ele pediu, com
      Content-Range. É o padrão do workbox-range-requests, à mão.
   2. O CORE tinha 18 entradas, só o app-shell. Aula não visitada, resumo,
      jogo e comprovante não abriam offline. Agora o CORE tem o pacote
      inteiro de páginas e código; o áudio continua entrando por uso, que é
      o certo, porque são 108 MB.
   3. Não havia aviso de versão nova. Agora o SW avisa a página quando
      assume o controle, e o common.js mostra o convite de recarregar.
   ============================================================ */
/* 6.0.0 (24/12/2026): as 15 aulas no modelo em telas, o capítulo 14 do Chrono Falha, o desafio do semestre em equipes
   (portal, trabalho-final/ e Caderno da Perícia) e a página inicial nova. Subir a versão é o que troca o cache antigo. */
const VERSAO = "6.9.0";
const CACHE = "af-pack-v" + VERSAO;

/* Páginas e código: tudo o que o aluno pode abrir sem rede. O áudio fica de
   fora de propósito (108 MB), e entra no cache conforme ele ouve. */
const CORE = [
  "index.html", "manifest.webmanifest", "favicon.ico",
  "banco.html", "comprovante.html", "diagnostico.html", "flashcards.html",
  "glossario.html", "jogo.html", "revisao.html", "simulado.html",
  "assets/css/blueprint.css", "assets/css/telas.css", "assets/css/resumo.css",
  "assets/css/aula05-figuras.css", "assets/css/aula14-figuras.css",
  "assets/js/theme.js", "assets/js/config.js", "assets/js/common.js",
  "assets/js/narration.js", "assets/js/quiz.js", "assets/js/aluno.js",
  "assets/js/chatbot.js", "assets/js/instrumentos.js", "assets/js/widgets.js", "assets/js/telas.js", "assets/js/telas-aluno.js",
  "assets/js/modelo3d.js", "assets/js/fadiga-eixo.js", "assets/js/laminado-impacto.js",
  "exercicios/questoes.js",
  "assets/vendor/apexcharts.min.js", "assets/vendor/tabulator.min.js", "assets/vendor/three.min.js",
  "assets/vendor/tabulator_midnight.min.css", "assets/vendor/fonts.css",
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
  "aulas/slides/index.html",
  "trabalho-final/briefing.html", "trabalho-final/meu-pitch.html",
  "trabalho-final/ficha-avaliacao.html", "trabalho-final/avaliacao-pares.html",
  "trabalho-final/roteiros-encontros.html", "trabalho-final/ficha-encontro.html"
];
/* a metodologia, as 14 aulas, os resumos e os módulos do jogo, montados em vez de
   escritos à mão: lista escrita à mão envelhece e ninguém percebe */
for (let n = 0; n <= 14; n++) {
  const nn = String(n).padStart(2, "0");
  CORE.push("aulas/aula" + nn + ".html");
  if (n >= 1) CORE.push("aulas/resumo" + nn + ".html", "aulas/slides/aula" + nn + ".html");
}
[
  "nucleo", "audio", "arte", "arte_personagens", "arte_cenario", "trajes", "arte_trajes", "corpo", "cenario", "luz", "sprites", "prof_arte", "mapa",
  "dialogo", "arte_abertura", "abertura", "editor", "investigacao", "bancada", "bancada_desenhos", "campanha", "viagem",
  "final", "sala_aula", "capitulo", "conteudo_prologo"
].concat(
  Array.from({ length: 14 }, (_, i) => "conteudo_cap" + String(i + 1).padStart(2, "0"))
).forEach((m) => CORE.push("assets/js/jogo/" + m + ".js"));

/* fotos da bancada de análise do jogo */
["fadiga_pedal", "dimples", "fretting_eixo", "scc_solda", "cavitacao_rotor", "intergranular", "clivagem", "af_caixao", "af_penetrante"].forEach((n) => CORE.push("assets/img/jogo/bancada/" + n + ".webp"));

/* telas:imagens (gerado por gerar_aulas_telas.py; não edite à mão) */
[
  "aulas/img/aula00/bancada.webp",
  "aulas/img/aula00/biblioteca.webp",
  "aulas/img/aula00/caderno.webp",
  "aulas/img/aula00/estudo.webp",
  "aulas/img/aula00/grupo.webp",
  "aulas/img/aula00/haste.webp",
  "aulas/img/aula00/laudo.webp",
  "aulas/img/aula00/pitch.webp",
  "aulas/img/aula00/sala.webp",
  "aulas/img/aula00/treinador.webp",
  "aulas/img/aula01/escova.webp",
  "aulas/img/aula01/iceberg.webp",
  "aulas/img/aula01/laboratorio.webp",
  "aulas/img/aula01/lamina_1.webp",
  "aulas/img/aula01/lamina_2.webp",
  "aulas/img/aula01/lamina_3.webp",
  "aulas/img/aula01/maquete_h.webp",
  "aulas/img/aula01/ponte_vento.webp",
  "aulas/img/aula01/quatro_falhas.webp",
  "aulas/img/aula01/superficie_fratura.webp",
  "aulas/img/aula01/tacoma_abertura.webp",
  "aulas/img/aula01/whiskers.webp",
  "aulas/img/aula02/detec_1.webp",
  "aulas/img/aula02/detec_2.webp",
  "aulas/img/aula02/detec_3.webp",
  "aulas/img/aula02/eixo_bancada.webp",
  "aulas/img/aula02/estrias_finas.webp",
  "aulas/img/aula02/estrias_largas.webp",
  "aulas/img/aula02/evidencia.webp",
  "aulas/img/aula02/fadiga_macro.webp",
  "aulas/img/aula02/marcas_praia.webp",
  "aulas/img/aula02/mev.webp",
  "aulas/img/aula02/mev_fundo.webp",
  "aulas/img/aula02/ventilador.webp",
  "aulas/img/aula03/cam_cinta.webp",
  "aulas/img/aula03/cam_rebitado.webp",
  "aulas/img/aula03/cam_soldado.webp",
  "aulas/img/aula03/chapa_rompida.webp",
  "aulas/img/aula03/charpy_maquina.webp",
  "aulas/img/aula03/clivagem_mev.webp",
  "aulas/img/aula03/conves_fundo.webp",
  "aulas/img/aula03/dimples_mev.webp",
  "aulas/img/aula03/escotilha.webp",
  "aulas/img/aula03/estaleiro.webp",
  "aulas/img/aula03/schenectady.webp",
  "aulas/img/aula03/sup_fria.webp",
  "aulas/img/aula03/sup_meio.webp",
  "aulas/img/aula03/sup_quente.webp",
  "aulas/img/aula04/aco_fundo.webp",
  "aulas/img/aula04/atrio.webp",
  "aulas/img/aula04/dimples_mev.webp",
  "aulas/img/aula04/fratura_plana.webp",
  "aulas/img/aula04/halo_porca.webp",
  "aulas/img/aula04/hastes_alterado.webp",
  "aulas/img/aula04/hastes_original.webp",
  "aulas/img/aula04/hotel.webp",
  "aulas/img/aula04/passarelas_fundo.webp",
  "aulas/img/aula04/taca_cone.webp",
  "aulas/img/aula04/vazio_1.webp",
  "aulas/img/aula04/vazio_2.webp",
  "aulas/img/aula04/vazio_3.webp",
  "aulas/img/aula04/viga_caixao.webp",
  "aulas/img/aula05/beach_marks.webp",
  "aulas/img/aula05/chapa_fim.webp",
  "aulas/img/aula05/chapa_fundo.webp",
  "aulas/img/aula05/chapa_inicio.webp",
  "aulas/img/aula05/chapa_meio.webp",
  "aulas/img/aula05/comet_aircraft.webp",
  "aulas/img/aula05/eixo_alta.webp",
  "aulas/img/aula05/eixo_baixa.webp",
  "aulas/img/aula05/eixo_media.webp",
  "aulas/img/aula05/estrias.webp",
  "aulas/img/aula05/hangar.webp",
  "aulas/img/aula05/kielland.webp",
  "aulas/img/aula06/estrias.webp",
  "aulas/img/aula06/estrias_sem.webp",
  "aulas/img/aula06/fileira_curtas.webp",
  "aulas/img/aula06/fileira_fundo.webp",
  "aulas/img/aula06/fileira_ligada.webp",
  "aulas/img/aula06/fileira_longas.webp",
  "aulas/img/aula06/hangar_noite.webp",
  "aulas/img/aula06/marcas_praia.webp",
  "aulas/img/aula06/psb.webp",
  "aulas/img/aula06/sonda.webp",
  "aulas/img/aula07/foto_fretting.webp",
  "aulas/img/aula07/foto_pites.webp",
  "aulas/img/aula07/fretting_adere.webp",
  "aulas/img/aula07/fretting_franco.webp",
  "aulas/img/aula07/fretting_fundo.webp",
  "aulas/img/aula07/fretting_parcial.webp",
  "aulas/img/aula07/lasca_1.webp",
  "aulas/img/aula07/lasca_2.webp",
  "aulas/img/aula07/lasca_3.webp",
  "aulas/img/aula07/lasca_fundo.webp",
  "aulas/img/aula07/oficina.webp",
  "aulas/img/aula07/roda_corte.webp",
  "aulas/img/aula08/corrente.webp",
  "aulas/img/aula08/elo_corte.webp",
  "aulas/img/aula08/foto_galvanica.webp",
  "aulas/img/aula08/foto_pite.webp",
  "aulas/img/aula08/foto_scc.webp",
  "aulas/img/aula08/pite_corte.webp",
  "aulas/img/aula08/tripe_fundo.webp",
  "aulas/img/aula08/tripe_juntos.webp",
  "aulas/img/aula08/tripe_outra_liga.webp",
  "aulas/img/aula08/tripe_sem_meio.webp",
  "aulas/img/aula08/tripe_sem_tracao.webp",
  "aulas/img/aula09/labios.webp",
  "aulas/img/aula09/pa_ds.webp",
  "aulas/img/aula09/pa_equiaxial.webp",
  "aulas/img/aula09/pa_fundo.webp",
  "aulas/img/aula09/pa_sx.webp",
  "aulas/img/aula09/registrador.webp",
  "aulas/img/aula09/superaquecedor.webp",
  "aulas/img/aula09/tbc_hot_rig.webp",
  "aulas/img/aula09/tubo_1.webp",
  "aulas/img/aula09/tubo_2.webp",
  "aulas/img/aula09/tubo_3.webp",
  "aulas/img/aula09/tubo_fundo.webp",
  "aulas/img/aula09/vazios.webp",
  "aulas/img/aula10/aco_frente.webp",
  "aulas/img/aula10/aco_raso.webp",
  "aulas/img/aula10/bico.webp",
  "aulas/img/aula10/casa_forca.webp",
  "aulas/img/aula10/cavitation_impeller.webp",
  "aulas/img/aula10/ceramica_frente.webp",
  "aulas/img/aula10/ceramica_raso.webp",
  "aulas/img/aula10/corpos.webp",
  "aulas/img/aula10/francis_worn.webp",
  "aulas/img/aula10/galling_thread.webp",
  "aulas/img/aula10/hvof.webp",
  "aulas/img/aula10/impacto_fundo.webp",
  "aulas/img/aula10/mining_bucket.webp",
  "aulas/img/aula11/banho.webp",
  "aulas/img/aula11/bay_bridge_east_span.webp",
  "aulas/img/aula11/contorno_fosforo.webp",
  "aulas/img/aula11/contorno_limpo.webp",
  "aulas/img/aula11/contorno_trinca.webp",
  "aulas/img/aula11/ensaio_fundo.webp",
  "aulas/img/aula11/haste_2ppm.webp",
  "aulas/img/aula11/haste_5ppm.webp",
  "aulas/img/aula11/hastes.webp",
  "aulas/img/aula11/hic_steel.webp",
  "aulas/img/aula11/hidrogenio_ponta.webp",
  "aulas/img/aula11/intergranular_sem.webp",
  "aulas/img/aula12/alfa_duro.webp",
  "aulas/img/aula12/def_forja.webp",
  "aulas/img/aula12/def_fundicao.webp",
  "aulas/img/aula12/def_solda.webp",
  "aulas/img/aula12/def_tempera.webp",
  "aulas/img/aula12/oficina.webp",
  "aulas/img/aula12/olho_de_peixe.webp",
  "aulas/img/aula12/peca_fundo.webp",
  "aulas/img/aula12/penetrante.webp",
  "aulas/img/aula12/ua232_dc10.webp",
  "aulas/img/aula12/welding_gmaw.webp",
  "aulas/img/aula13/anel_fresco.webp",
  "aulas/img/aula13/anel_frio.webp",
  "aulas/img/aula13/anel_fuligem.webp",
  "aulas/img/aula13/anel_quente.webp",
  "aulas/img/aula13/bancada.webp",
  "aulas/img/aula13/gelo.webp",
  "aulas/img/aula13/junta_fundo.webp",
  "aulas/img/aula13/painel.webp",
  "aulas/img/aula13/sala.webp",
  "aulas/img/aula13/sensor.webp",
  "aulas/img/aula13/talude.webp",
  "aulas/img/aula13/tripulacao_51l.webp",
  "aulas/img/aula14/bancada_ut.webp",
  "aulas/img/aula14/choque.webp",
  "aulas/img/aula14/columbia_sts1.webp",
  "aulas/img/aula14/conexao.webp",
  "aulas/img/aula14/crazing.webp",
  "aulas/img/aula14/espelho.webp",
  "aulas/img/aula14/fibras.webp",
  "aulas/img/aula14/painel_fundo.webp",
  "aulas/img/aula14/painel_interno.webp",
  "aulas/img/aula14/painel_mossa.webp",
  "aulas/img/aula14/rcc.webp",
  "aulas/img/aula14/tubo.webp",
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
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k.startsWith("af-pack-v")).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: "window" }))
      .then((cs) => cs.forEach((c) => c.postMessage({ tipo: "af-atualizado", versao: VERSAO })))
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
