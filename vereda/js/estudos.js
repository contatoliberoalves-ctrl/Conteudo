// Caderno: esboços, notas, grifos, salvos e progresso de leitura.
import { $, $$, esc, LIVROS, IX, VERSOES, leRef, nomeRef, siglaRef, hashRef, textoRef, copiar, aviso, ico } from './base.js';
import { itens, prefs, lista, salva, apaga, novoId, nuvem, aoMudar } from './estado.js';
import { cartaoNota, ligaNotas, desfaz } from './leitor.js';
const TP = { secao: ['Parte', 'Título da parte'], ponto: ['Ponto', 'Ideia principal deste ponto'], texto: ['Texto', 'Escreva aqui'], versiculo: ['Versículo', 'João 3.16'], ilustracao: ['Ilustração', 'Uma história, uma imagem, um exemplo'], aplicacao: ['Aplicação', 'O que muda na prática?'] };
const b = (tp, tx = '') => ({ id: novoId(), tp, tx });
const MODELOS = {
  expositivo: ['Expositivo', 'Introdução, três pontos e conclusão', () => [b('secao', 'Introdução'), b('texto'), b('secao', 'Contexto'), b('texto'), b('secao', 'Desenvolvimento'), b('ponto'), b('texto'), b('ponto'), b('texto'), b('ponto'), b('texto'), b('secao', 'Conclusão'), b('aplicacao')]],
  indutivo: ['Indutivo', 'Observar, interpretar, aplicar', () => [b('secao', 'O que o texto diz'), b('texto'), b('secao', 'O que o texto quer dizer'), b('texto'), b('secao', 'O que muda para mim'), b('aplicacao')]],
  aula: ['Aula ou célula', 'Quebra-gelo, texto, perguntas', () => [b('secao', 'Para começar'), b('texto'), b('secao', 'Leitura'), b('versiculo'), b('secao', 'Perguntas para conversar'), b('ponto'), b('ponto'), b('ponto'), b('secao', 'Para a semana'), b('aplicacao')]],
  branco: ['Em branco', 'Você monta a estrutura', () => [b('texto')]]
};
let el, tab = 'esbocos', aberto = null;
const data = t => new Date(t).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' });
export function abreEstudos(raiz, id) {
  el = raiz; if (id && itens[id] && !itens[id].del) return editor(id); aberto = null;
  const N = { esbocos: lista('e').length, notas: lista('n').length, grifos: lista('m').length, salvos: lista('f').length };
  el.innerHTML = `<div class="pag estd"><header class="est-c"><h1>Estudos</h1><p class="lead">${nuvem ? 'Guardado na sua conta. Só você vê.' : 'Guardado neste navegador.'}</p></header><div class="abas largo" role="tablist">${[['esbocos', 'Esboços'], ['notas', 'Notas'], ['grifos', 'Grifos'], ['salvos', 'Salvos'], ['leitura', 'Leitura']].map(([k, n]) => `<button type="button" role="tab" data-t="${k}" aria-selected="${tab === k}">${n}${N[k] ? ` <i>${N[k]}</i>` : ''}</button>`).join('')}</div><div id="est"></div></div>`;
  $$('[data-t]', el).forEach(x => x.onclick = () => { tab = x.dataset.t; abreEstudos(el); }); const c = $('#est', el);
  ({ esbocos, notas, grifos, salvos, leitura })[tab](c);
}
const ordena = L => L.sort((a, z) => IX[a.l].i - IX[z.l].i || a.c - z.c || a.v - z.v);
function esbocos(c) {
  const L = lista('e').sort((a, z) => z.upd - a.upd);
  c.innerHTML = `<h2>Começar um esboço</h2><div class="mods">${Object.entries(MODELOS).map(([k, m]) => `<button type="button" data-m="${k}"><svg viewBox="0 0 60 44" aria-hidden="true">${m[2]().slice(0, 9).map((x, i) => `<rect x="${x.tp === 'secao' ? 4 : x.tp === 'ponto' ? 9 : 14}" y="${3 + i * 4.6}" width="${x.tp === 'secao' ? 26 : x.tp === 'ponto' ? 34 : 40}" height="2.6" rx="1" class="${x.tp}"/>`).join('')}</svg><b>${m[0]}</b><span>${m[1]}</span></button>`).join('')}</div>${L.length ? `<h2>Seus esboços</h2><ul class="lst">${L.map(e => `<li><a href="#esboco-${e.id}"><b>${esc(e.ti || 'Sem título')}</b><span>${e.pas ? esc(e.pas) + ', ' : ''}${e.bl.length} blocos, ${data(e.upd)}</span></a></li>`).join('')}</ul>` : ''}`;
  $$('[data-m]', c).forEach(x => x.onclick = () => { const e = salva({ t: 'e', ti: '', pas: '', bl: MODELOS[x.dataset.m][2]() }, true); location.hash = 'esboco-' + e.id; });
}
function notas(c) {
  const L = ordena(lista('n')); if (!L.length) return c.innerHTML = '<div class="vazio"><h2>Nenhuma nota ainda</h2><p>Na leitura, toque num versículo e escolha Anotar.</p></div>';
  c.innerHTML = `<label class="campo">${ico('busca')}<span class="so-leitor">Filtrar notas</span><input id="fNota" type="search" placeholder="Filtrar suas notas"></label><div class="grade-n">${L.map(n => `<div class="gn"><a href="${hashRef(n.l, n.c, n.v)}">${nomeRef(n.l, n.c, n.v, n.v2)}</a>${cartaoNota(n)}</div>`).join('')}</div>`; ligaNotas(c, () => abreEstudos(el)); $('#fNota', c).oninput = e => { const q = e.target.value.toLowerCase(); $$('.gn', c).forEach(g => g.hidden = !(g.textContent + $('textarea', g).value).toLowerCase().includes(q)); };
}
async function versos(c, L, vazio) {
  if (!L.length) return c.innerHTML = vazio; c.innerHTML = '<div class="vers"></div>'; const d = $('.vers', c);
  const T = await Promise.all(L.map(async m => m.tx || await textoRef(m.ver || prefs.ver, m.l, m.c, m.v, m.v2 || m.v).catch(() => '')));
  d.innerHTML = L.map((m, i) => `<a class="cp" href="${hashRef(m.l, m.c, m.v)}"><b>${nomeRef(m.l, m.c, m.v, m.v2)}</b><p>${m.cor ? `<span class="g-${m.cor} g-e-${m.est}">${esc(T[i])}</span>` : esc(T[i])}</p></a>`).join('');
}
let fc = '';
function grifos(c) {
  const L = ordena(lista('m')), cs = [...new Set(L.map(m => m.cor))]; const d = document.createElement('div');
  c.innerHTML = L.length ? `<div class="filtro-c">${['', ...cs].map(k => `<button type="button" data-c="${k}" class="${k ? 'cor c-' + k : 'todas'}" aria-pressed="${fc === k}" aria-label="${k ? 'Só ' + k : 'Todas as cores'}">${k ? '' : 'Todos'}</button>`).join('')}</div>` : ''; c.append(d); $$('[data-c]', c).forEach(x => x.onclick = () => { fc = x.dataset.c; grifos(c); });
  versos(d, L.filter(m => !fc || m.cor === fc).slice(0, 200), '<div class="vazio"><h2>Nenhum grifo ainda</h2><p>Toque num versículo e escolha uma cor. Para grifar só um trecho, arraste sobre as palavras.</p></div>');
}
const salvos = c => versos(c, ordena(lista('f')), '<div class="vazio"><h2>Nada salvo ainda</h2><p>Toque num versículo e escolha Salvar.</p></div>');
function leitura(c) {
  const f = l => itens['lido-' + l]?.caps?.length || 0, tot = LIVROS.reduce((s, l) => s + f(l.id), 0), gs = [...new Set(LIVROS.map(l => l.g))];
  c.innerHTML = `<div class="prog"><p><b>${tot}</b> de 1.189 capítulos</p><i style="--p:${tot / 11.89}%"></i></div>${gs.map(g => `<h2>${g}</h2><div class="livros-p">${LIVROS.filter(l => l.g === g).map(l => `<a href="${hashRef(l.id, Math.min(l.caps, Array.from({ length: l.caps }, (_, i) => i + 1).find(i => !itens['lido-' + l.id]?.caps?.includes(i)) || 1))}"><i style="--p:${f(l.id) / l.caps * 100}%"></i><b>${l.n}</b><span>${f(l.id)}/${l.caps}</span></a>`).join('')}</div>`).join('')}`;
}
// ---------- editor
export async function poeNoEsboco(r) {
  const d = $('#janela'), L = lista('e').sort((a, z) => z.upd - a.upd), bl = { ...b('versiculo', nomeRef(r.l, r.c, r.v, r.v2)), cit: r.tx, ver: r.ver }; d.className = 'jan-esb';
  d.innerHTML = `<header><h2>Pôr no esboço</h2><button class="bi fecha" type="button" aria-label="Fechar">${ico('x')}</button></header><ul class="lst">${L.map(e => `<li><button type="button" data-e="${e.id}"><b>${esc(e.ti || 'Sem título')}</b><span>${esc(e.pas || data(e.upd))}</span></button></li>`).join('')}<li><button type="button" data-e=""><b>${ico('mais')}Novo esboço com este texto</b></button></li></ul>`;
  $('.fecha', d).onclick = () => d.close(); $$('[data-e]', d).forEach(x => x.onclick = () => { d.close(); const e = itens[x.dataset.e]; if (e) { salva({ ...e, bl: [...e.bl, bl] }); aviso('Posto em ' + (e.ti || 'Sem título')); } else { const n = salva({ t: 'e', ti: '', pas: bl.tx, bl: [bl, ...MODELOS.expositivo[2]()] }); location.hash = 'esboco-' + n.id; } }); d.showModal();
}
function editor(id) {
  aberto = id; let e = structuredClone(itens[id]); const g = () => { itens[id] && salva(e, true); };
  el.innerHTML = `<div class="pag ed"><nav class="ed-b"><a href="#estudos">${ico('esq')}Estudos</a><span></span><button type="button" data-x="apres">${ico('tela')}Apresentar</button><button type="button" data-x="copia">${ico('copia')}Copiar</button><button type="button" data-x="baixa">${ico('baixa')}Baixar</button><button type="button" data-x="apaga" aria-label="Apagar esboço">${ico('lixo')}</button></nav><input id="edTi" class="ed-ti" placeholder="Título do esboço" aria-label="Título" value="${esc(e.ti)}"><input id="edPas" class="ed-pas" placeholder="Passagem base, como Lucas 15.11-32" aria-label="Passagem base" value="${esc(e.pas)}"><div class="bls"></div><div class="addb">${Object.entries(TP).map(([k, t]) => `<button type="button" data-n="${k}">${ico('mais')}${t[0]}</button>`).join('')}</div></div>`;
  $('#edTi', el).oninput = x => { e.ti = x.target.value; g(); }; $('#edPas', el).oninput = x => { e.pas = x.target.value; g(); }; const bs = $('.bls', el);
  const alt = t => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; };
  const pin = foco => {
    let np = 0; bs.innerHTML = e.bl.map((x, i) => { if (x.tp === 'secao') np = 0; if (x.tp === 'ponto') np++; return `<div class="bl t-${x.tp}" data-i="${i}"><div class="bl-r">${x.tp === 'ponto' ? `<b class="np">${np}</b>` : ''}<span>${TP[x.tp][0]}</span></div><div class="bl-c"><textarea id="b-${x.id}" rows="1" aria-label="${TP[x.tp][0]}" placeholder="${TP[x.tp][1]}">${esc(x.tx)}</textarea>${x.cit ? `<blockquote>${esc(x.cit)}<cite>${VERSOES[x.ver]?.n || ''}</cite></blockquote>` : ''}</div><div class="bl-a"><button type="button" data-a="cima" aria-label="Subir" ${i ? '' : 'disabled'}>${ico('cima')}</button><button type="button" data-a="baixo" aria-label="Descer" ${i < e.bl.length - 1 ? '' : 'disabled'}>${ico('baixo')}</button><button type="button" data-a="fora" aria-label="Tirar bloco">${ico('x')}</button></div></div>`; }).join('');
    $$('textarea', bs).forEach(t => { alt(t); const i = +t.closest('.bl').dataset.i; t.oninput = () => { e.bl[i].tx = t.value; alt(t); g(); if (e.bl[i].tp === 'versiculo') cita(i); };
      t.onkeydown = k => { if (k.key === 'Enter' && !k.shiftKey && ['secao', 'ponto', 'versiculo'].includes(e.bl[i].tp)) { k.preventDefault(); poe('texto', i + 1); } if (k.key === 'Backspace' && !t.value && e.bl.length > 1) { k.preventDefault(); e.bl.splice(i, 1); g(); pin(e.bl[Math.max(0, i - 1)].id); } }; });
    if (foco) { const t = $('#b-' + foco); t?.focus(); t?.scrollIntoView({ block: 'nearest' }); }
  };
  let tc; const cita = i => { clearTimeout(tc); tc = setTimeout(async () => { const x = e.bl[i], r = leRef(x.tx); if (!r || !r.v) return; const c = await textoRef(prefs.ver, r.l, r.c, r.v, r.v2 || r.v).catch(() => ''); if (c && c !== x.cit) { x.cit = c; x.ver = prefs.ver; g(); const f = document.activeElement?.id; pin(); const t = $('#' + CSS.escape(f || 'x')); if (t) { t.focus(); t.setSelectionRange?.(t.value.length, t.value.length); } } }, 600); };
  const poe = (tp, i = e.bl.length) => { const n = b(tp); e.bl.splice(i, 0, n); g(); pin(n.id); };
  bs.onclick = k => { const a = k.target.closest('[data-a]'); if (!a) return; const i = +a.closest('.bl').dataset.i; if (a.dataset.a === 'fora') { e.bl.splice(i, 1); } else { const j = i + (a.dataset.a === 'cima' ? -1 : 1);[e.bl[i], e.bl[j]] = [e.bl[j], e.bl[i]]; } g(); pin(); };
  $$('[data-n]', el).forEach(x => x.onclick = () => poe(x.dataset.n)); $$('[data-x]', el).forEach(x => x.onclick = () => ({ apres: () => apresenta(e), copia: () => copiar(texto(e), 'Esboço copiado'), baixa: () => baixa(e), apaga: () => { const v = apaga(id); location.hash = 'estudos'; setTimeout(() => desfaz('Esboço apagado', v, () => location.hash = 'esboco-' + id), 80); } })[x.dataset.x]()); pin(); if (!e.ti) $('#edTi', el).focus({ preventScroll: true });
}
function texto(e) { let n = 0; return [e.ti || 'Sem título', e.pas, '', ...e.bl.filter(x => x.tx || x.cit).map(x => { if (x.tp === 'secao') { n = 0; return `\n${x.tx.toUpperCase()}`; } if (x.tp === 'ponto') return `\n${++n}. ${x.tx}`; if (x.tp === 'versiculo') return `${x.tx}${x.cit ? `\n"${x.cit}" (${VERSOES[x.ver]?.n || ''})` : ''}`; return x.tp === 'texto' ? x.tx : `${TP[x.tp][0]}: ${x.tx}`; })].join('\n').replace(/\n{3,}/g, '\n\n').trim(); }
async function baixa(e) {
  const nome = (e.ti || 'esboco').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w ]/g, '').trim().replace(/ +/g, '-').toLowerCase() + '.txt', bl = new Blob([texto(e)], { type: 'text/plain' });
  if (self.claude?.use) { const d = await claude.use('downloads').catch(() => null); if (!d) return aviso('Não dá para baixar aqui. Use Copiar.'); try { await d.save({ filename: nome, data: bl }); } catch { aviso('Não consegui baixar. Use Copiar.'); } return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function apresenta(e) {
  const d = document.createElement('dialog'); d.className = 'apres'; const T = [{ tp: 'capa', tx: e.ti || 'Sem título', sub: e.pas }, ...e.bl.filter(x => x.tx || x.cit)]; let i = 0, t0 = Date.now(), iv; document.body.append(d);
  const pin = () => { const x = T[i]; d.innerHTML = `<div class="ap-t"><span>${i + 1} de ${T.length}</span><time></time><button class="bi" type="button" aria-label="Fechar">${ico('x')}</button></div><div class="ap-c t-${x.tp}">${x.cit ? `<blockquote>${esc(x.cit)}</blockquote><p>${esc(x.tx)}</p>` : `<p>${esc(x.tx)}</p>${x.sub ? `<small>${esc(x.sub)}</small>` : ''}`}</div><div class="ap-n"><button type="button" ${i ? '' : 'disabled'} data-d="-1">${ico('esq')}Voltar</button><button type="button" ${i < T.length - 1 ? '' : 'disabled'} data-d="1">Avançar${ico('dir')}</button></div>`; $('.bi', d).onclick = () => d.close(); $$('[data-d]', d).forEach(b => b.onclick = () => { i += +b.dataset.d; pin(); }); hora(); };
  const hora = () => { const s = Math.floor((Date.now() - t0) / 1000), h = $('time', d); if (h) h.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  d.onkeydown = k => { const q = ['ArrowRight', ' ', 'PageDown'].includes(k.key) ? 1 : ['ArrowLeft', 'PageUp'].includes(k.key) ? -1 : 0; if (q && T[i + q]) { k.preventDefault(); i += q; pin(); } }; d.onclose = () => { clearInterval(iv); d.remove(); }; iv = setInterval(hora, 1000); d.showModal(); pin();
}
aoMudar(x => { if (x === null && el?.isConnected && $('.est', el) && !el.contains(document.activeElement)) abreEstudos(el); });
