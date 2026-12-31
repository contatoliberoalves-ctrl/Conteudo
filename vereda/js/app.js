import { $, $$, esc, json, inicia, LIVROS, IX, NOTAS, VERSOES, CREDITOS, RE_PAL, lugares, leRef, deHash, deCod, hashRef, nomeRef, siglaRef, textoRef, capitulo, limpo, semAcento, foto, credito, ico, TRANS, reduz, aviso } from './base.js';
import { prefs, salvaPrefs } from './estado.js';
import { ligaConta, chegada, telaConta, privacidade, previa, conf, eu, sai } from './conta.js';
import { abreLeitor, teclas, cartao } from './leitor.js';
import { calar } from './voz.js';
import { abreEstudos } from './estudos.js';
import { abreGuia } from './guia.js';
import { inicio, livro, trilha, rodape } from './inicio.js';
import { mapa, marcaVoo } from './mapa.js';
import { pessoas, retrato } from './personagens.js';
import { historia } from './historia.js';
import { gravuras } from './arte.js';
import { pintaIr } from './ir.js';
import { abrePalavras, verbete } from './palavra.js';
import { devocional } from './devocional.js';
import { convida } from './passeio.js';

const tela = $('#tela'); let vista = '', limpa = null, giro = 0;
$('#abreBusca .ib').innerHTML = ico('busca'); const NI = { inicio: ['M4 11.5L12 4.5l8 7V20H4z', 'M3 12.3L12 4.5l9 7.8M5.5 10.5V20h13v-9.5M10 20v-5h4v5'], ler: ['M12 6.5C9 4.6 6 4.4 3 5v13c3-.6 6-.4 9 1.5z', 'M12 6.5C9 4.6 6 4.4 3 5v13c3-.6 6-.4 9 1.5 3-1.9 6-2.1 9-1.5V5c-3-.6-6-.4-9 1.5zM12 6.5v13'], mapa: ['M3 20l6-10 4 6 2.5-3.5L21 20z', 'M3 20l6-10 4 6 2.5-3.5L21 20zM17 9.5c-2-2-2.6-3-2.6-4.2a2.6 2.6 0 0 1 5.2 0c0 1.200-.6 2.200-2.600 4.200z'], historia: ['M6 9h12v9H6z', 'M4 20.5h16M5 9h14L12 4zM7 9v9M12 9v9M17 9v9M5.5 18h13'], devocional: ['M7 4h10v16l-5-3.500L7 20z', 'M12 3v2.200M4.600 6.600l1.600 1.600M19.400 6.600l-1.600 1.600M2.500 14h2.200M19.300 14h2.200M7.500 14a4.500 4.500 0 0 1 9 0M2.500 18.500h19M7 21.500h10'], mais: ['M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z', 'M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z'], palavras: ['M4 5h16v11H11l-4 4v-4H4z', 'M4 5h16v11H11l-4 4v-4H4zM9 13l3-6 3 6M10 11.3h4'], admin: ['M4 20V10h4v10zM10 20V4h4v16zM16 20v-7h4v7z', 'M4 20V10h4v10zM10 20V4h4v16zM16 20v-7h4v7zM2.5 20h19'], estudos: ['M14.5 5.5l4 4L8.5 19.5l-5 1 1-5z', 'M14.5 5.5l4 4L8.5 19.5l-5 1 1-5zM14.5 5.5l1.700-1.700a1.700 1.700 0 0 1 2.400 0l1.600 1.600a1.700 1.700 0 0 1 0 2.400L18.500 9.500M13 20.5h7.5'] };
const nico = v => `<svg class="ni" viewBox="0 0 24 24" aria-hidden="true"><path class="nf" d="${NI[v][0]}"/><path class="nl" d="${NI[v][1]}"/></svg>`; $$('#nav a,#nav .mais').forEach(x => x.insertAdjacentHTML('afterbegin', nico(x.dataset.v || 'mais')));
// partes que a administração desligou somem do menu
const PARTE = { esboco: 'estudos', guia: 'estudos', palavra: 'palavras', trilha: 'estudos' }, some = () => { $$('#nav [data-v]').forEach(x => { if (['devocional', 'mapa', 'historia', 'palavras', 'estudos'].includes(x.dataset.v)) x.classList.toggle('off', !!conf.oculta?.includes(x.dataset.v)); }); indica(); }; addEventListener('conf', some); addEventListener('DOMContentLoaded', some, { once: true }); setTimeout(some);
// no celular a barra tem quatro lugares e o resto abre em Mais
const NOMAIS = [['historia', 'História', 'Períodos, personagens, achados e vida diária'], ['palavras', 'Palavras', 'Dicionário do hebraico e do grego'], ['estudos', 'Estudos', 'Notas, grifos, esboços e planos'], ['conta', 'Conta', 'Seus números, seus dados e o acesso'], ['admin', 'Administração', 'Alunos, turmas, devocional e avisos']], noMais = v => NOMAIS.some(x => x[0] === v);
$('#nav .mais').onclick = () => { const d = $('#janela'), adm = !$('#nav [data-v=admin]').hidden; d.className = 'jan-mais'; d.innerHTML = `<header><h2>Mais</h2><button class="bi fecha" type="button" aria-label="Fechar">${ico('x')}</button></header><nav aria-label="Outras seções">${NOMAIS.filter(x => (x[0] !== 'admin' || adm) && !conf.oculta?.includes(x[0])).map(([k, n, x]) => `<a href="#${k}"${document.body.dataset.vista === k ? ' aria-current="page"' : ''}>${k === 'conta' ? ico('pessoa') : nico(k)}<span><b>${n}</b>${x}</span></a>`).join('')}<button type="button" data-passeio>${ico('trilha')}<span><b>Conhecer o app</b>Um passeio de um minuto</span></button>${!previa && eu() ? `<button type="button" id="mSai">${ico('seta')}<span><b>Sair da conta</b>${esc(eu().email)}</span></button>` : ''}</nav>`; $('.fecha', d).onclick = () => d.close(); if ($('#mSai', d)) $('#mSai', d).onclick = () => { d.close(); sai(); }; d.showModal(); };
const indica = () => { const a = $$('#nav [aria-current]').find(x => x.offsetWidth), i = $('#nav .ind'); if (!a) { i.style.opacity = 0; return; } i.style.cssText = `opacity:1;width:${a.offsetWidth}px;height:${a.offsetHeight}px;transform:translate(${a.offsetLeft}px,${a.offsetTop}px)`; }; addEventListener('resize', indica); document.fonts?.ready.then(indica);
// ---------- tema
const escuro = () => document.documentElement.dataset.tema === 'escuro'; // branco sempre; escuro só quando a pessoa escolhe
const btT = $('#tema'), pinTema = () => { btT.innerHTML = ico(escuro() ? 'sol' : 'lua'); $('meta[name=theme-color]').content = escuro() ? '#101418' : '#ffffff'; }; pinTema(); btT.onclick = () => { const e = !escuro(); if (e) document.documentElement.dataset.tema = 'escuro'; else delete document.documentElement.dataset.tema; salvaPrefs({ tema: e ? 'escuro' : 'claro' }); pinTema(); };

// ---------- rotas
const ROTAS = { inicio: r => inicio(r, { abreBusca }), fontes, privacidade: r => { privacidade(r); r.insertAdjacentHTML('beforeend', rodape()); } };
async function rota() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'inicio'; let [a, ...resto] = h.split('-'); const arg = resto.join('-'); calar(); $('#janela').close?.(); $('#busca').close?.();
  const g = ++giro; let f, v = a;
  if (a === 'ler') { const p = deHash(arg) || prefs.pos || { l: 'jhn', c: 1 }; if (!IX[p.l] || p.c > IX[p.l].caps) p.c = 1; f = r => abreLeitor(r, p); }
  else if (a === 'livro' && IX[arg]) { v = 'ler'; f = r => livro(r, arg); }
  else if (a === 'trilha') { v = 'inicio'; f = r => trilha(r, arg); }
  else if (a === 'estudos') f = r => abreEstudos(r, null, arg);
  else if (a === 'historia') f = r => historia(r, arg);
  else if (a === 'palavras') f = r => abrePalavras(r, arg);
  else if (conf.oculta?.includes(PARTE[a] || a)) f = async r => { r.innerHTML = '<div class="pag"><p class="vazio">Esta parte está desligada no momento. <a href="#inicio">Voltar ao início</a></p></div>'; };
  else if (a === 'devocional') f = r => devocional(r, arg);
  else if (a === 'conta') f = r => telaConta(r, arg);
  else if (a === 'admin') f = async r => { let m; try { m = await import('./admin.js'); } catch { r.innerHTML = '<div class="pag"><p class="vazio" role="alert">O painel não carregou. Confira a internet e tente de novo.</p><p class="vazio"><button class="btn" type="button">Tentar de novo</button></p></div>'; $('button', r).onclick = () => location.reload(); return; } return m.telaAdmin(r, arg); };
  else if (a === 'esboco') { v = 'estudos'; f = r => abreEstudos(r, arg); }
  else if (a === 'guia') { v = 'estudos'; f = r => abreGuia(r, arg); }
  else if (a === 'palavra') { v = 'palavras'; f = r => abrePalavras(r, arg); }
  else if (a === 'mapa') f = r => mapa(r, arg, f => limpa = f);
  else { f = ROTAS[a] || ROTAS.inicio; if (!ROTAS[a]) v = 'inicio'; }
  const troca = async () => { limpa?.(); limpa = null; const w = ['livro', 'trilha', 'palavra', 'esboco', 'guia', 'estudos', 'conta', 'admin', 'historia', 'palavras', 'devocional'].includes(a) ? h : v; if (w !== 'ler' || vista !== 'ler') tela.replaceChildren(); document.body.dataset.vista = v; if (vista !== w) scrollTo(0, 0); vista = w; $$('#nav a').forEach(x => x.dataset.v === v ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current')); const bm = $('#nav .mais'); noMais(v) ? bm.setAttribute('aria-current', 'page') : bm.removeAttribute('aria-current'); indica(); await f(tela); };
  if (document.startViewTransition && !reduz.matches && (v !== vista || a !== v) && vista && vista.split('-')[0] !== v) { try { const t = document.startViewTransition(() => { const p = troca(); return Promise.race([p, new Promise(r => setTimeout(r, 350))]); }); t.ready.catch(() => { }); t.finished.catch(() => { }); await t.updateCallbackDone; } catch (e) { console.error(e); } } else await troca().catch(e => { console.error(e); if (g === giro) tela.innerHTML = '<p class="carrega">Não consegui abrir esta parte. Confira a conexão e recarregue.</p>'; });
}
addEventListener('click', e => { const a = e.target.closest?.('[data-voa]'); if (a) marcaVoo(a.dataset.voa.split(',').map(Number)); const c = e.target.closest?.('[data-cap]'); if (c) { const [l, k] = c.dataset.cap.split('-'), i = IX[l].i * 1e6 + k * 1e3; lugares().then(X => { const x = X.find(x => x.vs.some(v => v >= i && v < i + 1000)); if (x) location.hash = 'mapa-' + x.id; }); e.preventDefault(); } }, true);

async function fontes(r) { const G = await gravuras();
  r.innerHTML = `<div class="pag txt"><h1>Fontes e licenças</h1><h2>Textos</h2><ul>${Object.values(VERSOES).map(v => `<li>${esc(v.lic)}</li>`).join('')}<li>Textos distribuídos por ebible.org e pela Free Use Bible API.</li></ul><p>Almeida Revista e Atualizada, NVI, NVT e outras versões comerciais dependem de licença das editoras. Por isso não estão aqui.</p><h2>Original e dicionário</h2><p>Hebraico, aramaico, grego, morfologia e léxicos: STEPBible.org, Tyndale House, Cambridge. CC BY 4.0. A ligação entre as palavras do português e as do original foi calculada por alinhamento estatístico e pode errar em versículos com ordem muito diferente. Os sentidos do dicionário foram traduzidos por máquina.</p><h2>Mapa</h2><p>Lugares: OpenBible.info Bible Geocoding, CC BY 4.0. Referências cruzadas: OpenBible.info, CC BY. Relevo: Terrain Tiles, AWS Open Data. Imagem: Sentinel-2 cloudless 2016, da EOX IT Services GmbH (contém dados Copernicus Sentinel modificados de 2016), CC BY 4.0.</p><h2>Notas históricas</h2><p>Escritas para a Vereda a partir de informação de uso comum em história e arqueologia bíblica. Datas antigas são aproximadas, e pontos em debate estão indicados. Vale a revisão de um especialista antes de citar em trabalho acadêmico.</p><h2>Gravuras</h2><p>Gustave Doré, La Grande Bible de Tours, 1866. Domínio público. Digitalização do Projeto Gutenberg, livro 8710. São ${G.length} pranchas, uma leitura de artista do século XIX, e não um registro de como as cenas foram.</p><h2>Construções em 3D</h2><p>Modelos feitos para a Vereda a partir das medidas do texto bíblico e, quando ele não basta, de escavações e de autores antigos. Cada um explica a sua escala e o que é suposição.</p><h2>Fotos</h2><ul class="creds">${Object.values(CREDITOS).map(c => `<li>${foto(c[0])}<a href="${esc(c[3])}" target="_blank" rel="noopener">${esc(c[1])}, ${esc(c[2])}</a></li>`).join('')}</ul></div>${rodape()}`;
}
// ---------- busca
let tb; async function abreBusca(q = '', pos) {
  const d = $('#busca'); d.innerHTML = `<i class="puxa"></i><form method="dialog" class="campo g">${ico('busca')}<label class="so-leitor" for="qB">Buscar</label><input id="qB" type="search" autocomplete="off" placeholder="João 3.16, graça, Belém"><button class="bi" type="button" aria-label="Fechar">${ico('x')}</button></form><div class="bres" tabindex="-1" autofocus></div>`; if (!d.open) d.showModal();
  const i = $('#qB', d), re = $('.bres', d); $('.bi', d).onclick = () => d.close(); d.onclick = e => { if (e.target === d || e.target.closest('a')) d.close(); }; $('form', d).onsubmit = e => { e.preventDefault(); $('a', re)?.click(); }; i.value = q;
  let n = 0; const roda = async () => {
    const t = i.value.trim(), g = ++n; if (t.length < 2) { pintaIr(re, pos || prefs.pos || { l: 'jhn', c: 1 }); return; }
    const s = semAcento(t), rf = leRef(t), [X, V] = await Promise.all([lugares(), json('lexico-indice.json')]); if (g !== n) return; let h = '';
    if (rf) h += `<h3>Passagem</h3>${rf.soLivro ? `<a class="br" href="#livro-${rf.l}"><b>${IX[rf.l].n}</b><span>Partes, capítulos e contexto do livro</span></a>` : ''}<a class="br" href="${hashRef(rf.l, rf.c, rf.v)}"><b>${nomeRef(rf.l, rf.c, rf.v, rf.v2)}</b><span>${rf.v ? esc((await textoRef(prefs.ver, rf.l, rf.c, rf.v, rf.v2 || rf.v)).slice(0, 160)) : esc(IX[rf.l].tema)}</span></a>`;
    const G = (await pessoas()).p.filter(x => semAcento(x.n).split(/[\s,]+/).some(w => w.startsWith(s)) || semAcento(x.n).startsWith(s)).slice(0, 4); if (g !== n) return; if (G.length) h += `<h3>Personagens</h3><div class="br-p">${G.map(x => `<a href="#historia-pessoa-${x.id}">${retrato(x)}<span><b>${esc(x.n)}</b>${esc(x.q)}</span></a>`).join('')}</div>`;
    const L = X.filter(x => semAcento(x.n).startsWith(s)).slice(0, 4); if (L.length) h += `<h3>Lugares</h3>${L.map(x => `<a class="br" href="#mapa-${x.id}"><b>${esc(x.n)}</b><span>${esc(x.tipo)}, ver no mapa 3D</span></a>`).join('')}`;
    const P = V.filter(x => x[4].slice(0, 3).some(w => semAcento(w) === s) || semAcento(x[2]).replace(/[^a-z]/g, '') === s).sort((a, b) => b[5] - a[5]).slice(0, 5); if (P.length) h += `<h3>No original</h3>${P.map(x => `<a class="br" href="#palavra-${x[0]}"><b lang="${x[0][0] === 'G' ? 'grc' : 'hbo'}">${esc(x[1])}</b><span>${esc(TRANS(x[2]))}: ${esc(x[4].slice(0, 3).join(', '))}</span></a>`).join('')}`;
    re.innerHTML = h + (rf && rf.v ? '' : '<h3>No texto</h3><div class="bt"><p class="peq">Procurando…</p></div>'); const bt = $('.bt', re); if (!bt) return; const nt = VERSOES[prefs.ver].nt, A = []; let tot = 0, ok = 0; const livs = LIVROS.filter(l => !nt || l.nt);
    await Promise.all(livs.map(async l => { const c = await json(`biblia/${prefs.ver}/${l.id}.json`).catch(() => []); if (g !== n) return; ok++; c.forEach((k, ci) => k.v.forEach((x, vi) => { if (semAcento(x).includes(s)) { tot++; A.push([l.i * 1e6 + (ci + 1) * 1e3 + vi + 1, limpo(x)]); } })); if (ok % 12 === 0) bt.firstElementChild.textContent = `Procurando… ${ok} de ${livs.length} livros`; })); if (g !== n) return; A.sort((a, b) => a[0] - b[0]);
    bt.innerHTML = tot ? `<p class="peq">${tot.toLocaleString('pt-BR')} ${tot === 1 ? 'versículo' : 'versículos'} na ${VERSOES[prefs.ver].n}${tot > 80 ? ', aqui os 80 primeiros' : ''}</p>${A.slice(0, 80).map(([c, x]) => { const v = deCod(c), sx = semAcento(x), p = sx.length === x.length ? sx.indexOf(s) : -1; return `<a class="br" href="${hashRef(v.l, v.c, v.v)}"><b>${siglaRef(v.l, v.c, v.v)}</b><span>${p < 0 ? esc(x) : esc(x.slice(0, p)) + '<mark>' + esc(x.slice(p, p + s.length)) + '</mark>' + esc(x.slice(p + s.length))}</span></a>`; }).join('')}` : `<p class="peq">Nada com essas palavras na ${VERSOES[prefs.ver].n}.</p>`;
  }; i.oninput = () => { clearTimeout(tb); tb = setTimeout(roda, 220); }; roda(); if (q || (!pos && !matchMedia('(pointer:coarse)').matches)) i.focus(); arrasta(d);
}
// folha do celular: puxar para baixo fecha
function arrasta(d) { const a = $('.puxa', d); let y0 = 0; a.onpointerdown = e => { y0 = e.clientY; a.setPointerCapture(e.pointerId); d.style.transition = 'none'; a.onpointermove = m => { d.style.translate = `0 ${Math.max(0, m.clientY - y0)}px`; }; a.onpointerup = a.onpointercancel = u => { a.onpointermove = null; d.style.transition = ''; d.style.translate = ''; if (u.clientY - y0 > 90) d.close(); }; }; }
$('#abreBusca').onclick = () => abreBusca(); addEventListener('ir', e => abreBusca('', e.detail)); $('#janela').addEventListener('click', e => { if (e.target.id === 'janela' || e.target.closest('a')) e.currentTarget.close(); });
addEventListener('keydown', e => { if ((e.key === '/' && !e.target.closest('input,textarea,select')) || (e.key === 'k' && (e.metaKey || e.ctrlKey))) { e.preventDefault(); abreBusca(); } else teclas(e); });
addEventListener('hashchange', rota);
chegada(); $('#nav [data-v=admin]').hidden = !previa; inicia().then(rota).then(() => { if (!location.hash || location.hash === '#inicio') setTimeout(convida, 700); return ligaConta(); }).catch(e => { console.error(e); tela.innerHTML = '<p class="carrega">Não consegui abrir a Vereda. Confira a conexão e recarregue.</p>'; });
if ('serviceWorker' in navigator && !self.claude && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
