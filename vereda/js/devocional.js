// Devocional: uma mensagem por dia, com capa, anotação pessoal e comentários que só aparecem depois de aprovados.
// As mensagens do app entram em rodízio; as que a administração programa para uma data passam na frente.
import { $, $$, esc, json, IX, nomeRef, hashRef, textoRef, credito, CREDITOS, capaDe, ico, aviso, copiar } from './base.js';
export { capaDe };
import { prefs, itens, lista, salva } from './estado.js';
import { rpc, publico, eu, previa, msg } from './conta.js';
import { hojeISO } from './planos.js';
import { toca, tocando, calar } from './voz.js';
import { revela } from './arte.js';
import { rodape } from './inicio.js';

const D0 = s => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d); }, nd = s => Math.round(Date.UTC(...(([a, m, d]) => [a, m - 1, d])(s.split('-').map(Number))) / 864e5);
export const maisDias = (s, n) => { const d = D0(s); d.setDate(d.getDate() + n); return hojeISO(d); };
export const porExtenso = (s, curto) => D0(s).toLocaleDateString('pt-BR', curto ? { day: 'numeric', month: 'short' } : { weekday: 'long', day: 'numeric', month: 'long' });
export const parteRef = r => { const [l, c, v, v2] = r.split('-'); return [l, +c, +v, +(v2 || v)]; };
// versículo cortado no meio de uma fala: fecha as aspas
export const fecha = t => (t.match(/“/g) || []).length > (t.match(/”/g) || []).length ? t + '”' : t;
const cap1 = s => s[0].toUpperCase() + s.slice(1);

// na prévia, comentários e mensagens programadas ficam só na memória, com pessoas inventadas
export const ENS = { abertos: true, dev: [], com: null, trocas: {} };
export const ensCom = () => ENS.com ??= [['Raquel Dias', 0, 'Li no ônibus e fiquei pensando o dia todo. Vou ler de novo à noite.', 'aprovado', 7], ['Samuel Rocha', 0, 'Compartilhei com o meu grupo. Rendeu conversa boa.', 'aprovado', 5], ['Lívia Nunes', 0, 'Nunca tinha reparado nesse detalhe.', 'pendente', 2], ['Hugo Freitas', 1, 'Obrigado por esta mensagem. Chegou no dia certo.', 'pendente', 22], ['Tânia Pires', 1, 'Visitem a minha loja, link no perfil!', 'pendente', 26], ['Caio Lima', 2, 'Essa parte eu preciso reler com calma.', 'aprovado', 50]].map(([nome, d, texto, estado, h], i) => ({ id: 'c' + i, nome, dias: d, texto, estado, criado: new Date(Date.now() - h * 36e5).toISOString() }));

let BASE = null, PROG = null, quando = 0;
// as mensagens que vêm no app, já com a capa que a administração tiver trocado
export const base = async () => { BASE ??= await json('devocionais.json'); const T = previa ? ENS.trocas : await trocas(); return BASE.map(d => T[d.id] ? { ...d, f: T[d.id], f0: d.f } : d); };
let TRO = null; const trocas = () => TRO ??= Promise.race([publico('vereda_trocas?select=dev,capa').then(L => Object.fromEntries(L.map(x => [x.dev, x.capa]))), new Promise(r => setTimeout(r, 2500, null))]).then(x => { if (!x) TRO = null; return x || {}; }).catch(() => { TRO = null; return {}; });
export const esqueceTrocas = () => { TRO = null; PROG = null; };
export const doBanco = x => ({ id: 'd-' + x.dia, t: x.titulo, ref: x.ref, f: x.capa, tx: x.texto.split(/\n\s*\n|\n/).map(s => s.trim()).filter(Boolean), q: x.pergunta, o: x.oracao, dia: x.dia });
async function programadas() {
  if (previa) return ENS.dev.filter(x => x.ativo && x.dia <= hojeISO()).map(doBanco);
  if (PROG && Date.now() - quando < 3e5) return PROG; quando = Date.now();
  const L = await Promise.race([publico(`vereda_devocionais?select=dia,titulo,ref,capa,texto,pergunta,oracao&ativo=is.true&dia=lte.${hojeISO()}&order=dia.desc&limit=400`).catch(() => null), new Promise(r => setTimeout(r, 2500, null))]);
  if (L) PROG = L.map(doBanco); return PROG || [];
}
export const rodizio = (B, s) => ({ ...B[((nd(s) % B.length) + B.length) % B.length], dia: s });
export async function doDia(s = hojeISO()) { const [B, P] = await Promise.all([base(), programadas()]); return P.find(x => x.dia === s) || rodizio(B, s); }
async function acha(id) { const [B, P] = await Promise.all([base(), programadas()]); return P.find(x => x.id === id) || B.find(x => x.id === id); }
const meu = id => itens['dev-' + id]?.del ? null : itens['dev-' + id];
const guarda = (id, o) => salva({ ...(meu(id) || {}), id: 'dev-' + id, t: 'dv', dev: id, ...o }, true);
export const feitos = () => new Set(lista('dv').flatMap(x => x.ok || []));
export const sequencia = () => { const S = feitos(); let n = 0, d = hojeISO(); if (!S.has(d)) d = maisDias(d, -1); while (S.has(d)) { n++; d = maisDias(d, -1); } return n; };
const imagem = (f, x = '') => `<img src="${capaDe(f)}" alt="" ${x}>`, cred = f => f.startsWith('g-') ? '<p class="cred">Gravura de Gustave Doré, 1866</p>' : CREDITOS[f] ? credito(f) : '';

export async function devocional(r, arg = '') {
  if (arg === 'todos') return arquivo(r);
  const hj = hojeISO(), porData = /^dia-(\d{4}-\d\d-\d\d)$/.exec(arg)?.[1], dia = porData && porData <= hj ? porData : arg && !porData ? '' : hj;
  const d = dia ? await doDia(dia) : await acha(arg) || await doDia(hj), id = d.id, S = feitos(), [l, c, v, v2] = parteRef(d.ref), vt = fecha(await textoRef(prefs.ver, l, c, v, v2).catch(() => '')), sq = sequencia(), quandoLeu = dia || d.dia || hj;
  if (!r.isConnected) return;
  r.innerHTML = `<div class="dvc"><nav class="dv-s" aria-label="Últimos sete dias">${Array.from({ length: 7 }, (_, i) => maisDias(hj, i - 6)).map(s => `<a href="#devocional${s === hj ? '' : '-dia-' + s}" class="${S.has(s) ? 'ok' : ''}"${s === dia ? ' aria-current="date"' : ''} aria-label="${porExtenso(s)}${S.has(s) ? ', lido' : ''}"><span>${s === hj ? 'Hoje' : D0(s).toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')}</span><i>${S.has(s) ? ico('ok') : +s.slice(8)}</i></a>`).join('')}<a class="dv-t" href="#devocional-todos">${ico('cal')}<span>Todas</span></a></nav>
  <header class="dv-h">${imagem(d.f)}<div><p>${dia ? cap1(porExtenso(dia)) : 'Devocional'}</p><h1>${esc(d.t)}</h1></div>${cred(d.f)}</header>
  <div class="dv-g"><article class="dv-x"><blockquote><p>${esc(vt)}</p><a href="${hashRef(l, c, v)}">${nomeRef(l, c, v, v2)}</a></blockquote>${d.tx.map((t, i) => `<p data-l="${i + 2}">${esc(t)}</p>`).join('')}
    ${d.q ? `<div class="dv-q" data-l="${d.tx.length + 2}"><h2>Para pensar</h2><p>${esc(d.q)}</p></div>` : ''}${d.o ? `<div class="dv-o" data-l="${d.tx.length + (d.q ? 3 : 2)}"><h2>Oração</h2><p>${esc(d.o)}</p></div>` : ''}
    <div class="dv-a"><button type="button" class="btn" id="dvOk" aria-pressed="false"></button><button type="button" class="btn-c" id="dvOu">${ico('som')}Ouvir</button><button type="button" class="btn-c" id="dvFv" aria-pressed="false">${ico('fav')}<span></span></button><button type="button" class="btn-c" id="dvCp">${ico('copia')}Copiar</button><a class="btn-c" href="${hashRef(l, c, v)}">${ico('livro')}Ler o capítulo</a></div></article>
  <aside class="dv-l"><section class="dv-n"><h2>Sua anotação</h2><label class="so-leitor" for="dvN">Sua anotação</label><textarea id="dvN" rows="7" maxlength="6000" placeholder="O que ficou desta leitura?">${esc(meu(id)?.tx || '')}</textarea><p class="peq" role="status">Só você vê.</p></section>${sq > 1 ? `<p class="dv-sq"><b>${sq}</b> dias seguidos</p>` : ''}</aside>
  <section class="dv-c" aria-label="Comentários"><h2>Comentários</h2><div class="dv-cl"><p class="peq">Abrindo…</p></div></section></div></div>${rodape()}`;
  const T = $('#dvN', r), st = $('.dv-n .peq', r); let tm; T.oninput = () => { clearTimeout(tm); st.textContent = 'Guardando…'; tm = setTimeout(() => { guarda(id, { tx: T.value.trim() }); st.textContent = 'Guardada. Só você vê.'; }, 500); };
  T.onchange = () => { clearTimeout(tm); guarda(id, { tx: T.value.trim() }); st.textContent = 'Guardada. Só você vê.'; };
  const pinta = () => { const ok = (meu(id)?.ok || []).includes(quandoLeu), fv = !!meu(id)?.fav, a = $('#dvOk', r), b = $('#dvFv', r); a.setAttribute('aria-pressed', ok); a.innerHTML = ok ? ico('ok') + 'Lido' : 'Marcar como lido'; a.className = ok ? 'btn-c on' : 'btn'; b.setAttribute('aria-pressed', fv); $('span', b).textContent = fv ? 'Guardado' : 'Guardar'; const s = $('.dv-s [aria-current]', r); if (s) { s.classList.toggle('ok', ok); $('i', s).innerHTML = ok ? ico('ok') : +quandoLeu.slice(8); } }; pinta();
  $('#dvOk', r).onclick = () => { const S = new Set(meu(id)?.ok || []); S.has(quandoLeu) ? S.delete(quandoLeu) : S.add(quandoLeu); guarda(id, { ok: [...S].sort() }); pinta(); if (S.has(quandoLeu)) { const n = sequencia(); aviso(n > 1 ? `${n} dias seguidos` : 'Lido'); } };
  $('#dvFv', r).onclick = () => { guarda(id, { fav: !meu(id)?.fav }); pinta(); };
  $('#dvCp', r).onclick = () => copiar([d.t, `${vt}\n${nomeRef(l, c, v, v2)}`, ...d.tx, d.q, d.o].filter(Boolean).join('\n\n'), 'Mensagem copiada');
  $('#dvOu', r).onclick = () => { if (tocando()) return calar(); toca({ L: [d.t + '.', `${nomeRef(l, c, v, v2).replace('.', ', versículo ')}. ${vt}`, ...d.tx, d.q ? 'Para pensar. ' + d.q : '', d.o ? 'Oração. ' + d.o : ''].filter((x, i) => x || i < 2), nome: d.t, sem: 1, chave: 'dev-' + id, alvo: n => n === 1 ? $('.dv-x blockquote', r) : $(`[data-l="${n}"]`, r) }); };
  revela(r); comentarios($('.dv-cl', r), id, dia);
}

async function comentarios(c, id, dia) {
  if (!previa && !eu()) { c.innerHTML = '<div class="dv-e"><p>Entre na sua conta para ler e escrever comentários.</p><p><a class="btn" href="#conta-entrar">Entrar</a><a class="btn-c" href="#conta-criar">Criar conta</a></p></div>'; addEventListener('conta', () => c.isConnected && eu() && comentarios(c, id, dia), { once: true }); return; }
  const dn = dia ? nd(hojeISO()) - nd(dia) : -1, fala = previa ? { le: async () => ensCom().filter(x => (x.dev === id || (x.dias ?? -9) === dn) && (x.estado === 'aprovado' || x.meu)).map(x => ({ ...x, nome: x.nome.split(' ')[0] })).sort((a, b) => a.criado < b.criado ? -1 : 1), manda: async t => { ensCom().unshift({ id: 'c' + Date.now(), nome: 'Você', dev: id, texto: t, estado: 'pendente', criado: new Date().toISOString(), meu: true }); }, tira: async i => { ENS.com = ensCom().filter(x => x.id !== i); }, abertos: async () => ENS.abertos }
    : { le: () => rpc('vereda_comentarios_de', { p_dev: id }), manda: t => rpc('vereda_comentar', { p_dev: id, p_texto: t }), tira: i => rpc('vereda_apagar_comentario', { p_id: i }), abertos: () => publico('vereda_config?select=comentarios_abertos').then(x => x[0]?.comentarios_abertos !== false).catch(() => true) };
  let L, ab; try { [L, ab] = await Promise.all([fala.le(), fala.abertos()]); } catch (e) { if (c.isConnected) { c.innerHTML = `<div class="dv-e"><p>${msg(e)}</p><p><button type="button" class="btn-c">Tentar de novo</button></p></div>`; $('button', c).onclick = () => comentarios(c, id, dia); } return; } if (!c.isConnected) return;
  const ha = t => { const m = Math.floor((Date.now() - new Date(t)) / 6e4); return m < 1 ? 'agora' : m < 60 ? `há ${m} min` : m < 1440 ? `há ${Math.floor(m / 60)} h` : m < 43200 ? `há ${Math.floor(m / 1440)} ${m < 2880 ? 'dia' : 'dias'}` : new Date(t).toLocaleDateString('pt-BR'); };
  c.innerHTML = `${L.length ? `<ul class="cms">${L.map(x => `<li><i aria-hidden="true">${esc(x.nome[0].toUpperCase())}</i><div><p class="cm-n"><b>${esc(x.meu ? 'Você' : x.nome)}</b><span>${ha(x.criado)}</span>${x.meu && x.estado !== 'aprovado' ? `<em class="sit s-${x.estado === 'pendente' ? 'esp' : 'blo'}">${x.estado === 'pendente' ? 'Aguardando aprovação' : 'Não publicado'}</em>` : ''}</p><p>${esc(x.texto)}</p></div>${x.meu ? `<button type="button" class="bi" data-x="${x.id}" aria-label="Apagar o meu comentário">${ico('lixo')}</button>` : ''}</li>`).join('')}</ul>` : `<p class="peq">${ab ? 'Ninguém comentou ainda.' : 'Sem comentários nesta mensagem.'}</p>`}${ab ? `<form class="cm-f"><label for="cmT">Escreva um comentário</label><textarea id="cmT" rows="3" maxlength="1000" required minlength="2"></textarea><p class="pf-e" role="alert" hidden></p><div><small>Aparece com o seu primeiro nome, depois de aprovado.</small><button class="btn" type="submit">Enviar</button></div></form>` : '<p class="peq">Os comentários estão fechados no momento.</p>'}${previa ? '<p class="peq">Prévia: para aprovar, abra <a href="#admin-comentarios">Admin, Comentários</a>.</p>' : ''}`;
  $$('[data-x]', c).forEach(b => b.onclick = async () => { b.disabled = true; try { await fala.tira(b.dataset.x); aviso('Comentário apagado'); comentarios(c, id, dia); } catch (e) { b.disabled = false; aviso(msg(e)); } });
  const f = $('.cm-f', c); if (f) f.onsubmit = async e => { e.preventDefault(); const t = $('#cmT', f).value.trim(), er = $('.pf-e', f), b = $('[type=submit]', f); if (t.length < 2) return; b.disabled = true; er.hidden = true; try { await fala.manda(t); aviso('Enviado para aprovação'); await comentarios(c, id, dia); } catch (x) { er.textContent = msg(x); er.hidden = false; b.disabled = false; } };
}

// ---------- todas as mensagens
async function arquivo(r) {
  const [B, P] = await Promise.all([base(), programadas()]), hj = hojeISO(), vs = new Set(), L = []; if (!r.isConnected) return;
  for (let i = 0; i < 400 && L.length < P.length + B.length; i++) { const s = maisDias(hj, -i), d = P.find(x => x.dia === s) || rodizio(B, s); if (!vs.has(d.id)) { vs.add(d.id); L.push(d); } }
  let f = ''; const F = { '': ['Todas', () => 1], fav: ['Guardadas', d => meu(d.id)?.fav], not: ['Com anotação', d => meu(d.id)?.tx], ler: ['Por ler', d => !meu(d.id)?.ok?.length] };
  r.innerHTML = `<div class="dvc"><header class="tl-h"><div><p class="mig"><a href="#devocional">Devocional</a></p><h1>Todas as mensagens</h1></div><div class="filtro" role="group" aria-label="Mostrar">${Object.entries(F).map(([k, x]) => `<button type="button" data-f="${k}" aria-pressed="${!k}">${x[0]}</button>`).join('')}</div></header><div class="dv-m"></div></div>${rodape()}`;
  const pin = () => { const V = L.filter(F[f][1]); $('.dv-m', r).innerHTML = V.length ? V.map((d, i) => { const m = meu(d.id), [l, c, v, v2] = parteRef(d.ref); return `<a href="#devocional-${d.id}" style="--i:${Math.min(i, 8)}"><span class="cort">${imagem(d.f, 'loading="lazy"')}</span><b>${esc(d.t)}</b><span>${nomeRef(l, c, v, v2)}</span>${m?.ok?.length || m?.tx ? `<small>${[m.ok?.length ? 'Lido' : '', m.tx ? 'com anotação' : ''].filter(Boolean).join(', ')}</small>` : ''}</a>`; }).join('') : `<div class="vazio"><h2>${{ fav: 'Nada guardado ainda', not: 'Nenhuma anotação ainda', ler: 'Você leu todas' }[f]}</h2><p>${{ fav: 'Use Guardar em uma mensagem para achar rápido depois.', not: 'O que você escrever em uma mensagem aparece aqui.', ler: 'Amanhã tem outra.' }[f]}</p></div>`; };
  $$('[data-f]', r).forEach(b => b.onclick = () => { f = b.dataset.f; $$('[data-f]', r).forEach(x => x.setAttribute('aria-pressed', x === b)); pin(); }); pin();
}
