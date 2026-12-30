// Leitura em voz alta: tocador, vozes naturais (página do Claude) e vozes do aparelho.
import { $, $$, esc, ico, aviso, reduz } from './base.js';
import { prefs, salvaPrefs } from './estado.js';

const NATURAIS = [['buttery', 'Macia'], ['airy', 'Leve'], ['glassy', 'Clara'], ['rounded', 'Encorpada']], AMOSTRA = 'O Senhor é o meu pastor, nada me faltará.', SS = self.speechSynthesis;
let T = null, F = null, i = 0, tk = 0, est = 'parado', refaz = false, pendente = '', alarme = 0, tAl = 0;
// faixa: { chave, nome, L: [título, versículo 1, …], alvo(v), prox: { chave, hash } }

const pronto = self.claude?.use ? Promise.resolve(claude.use('tts')).then(t => {
  if (!t) return; T = t;
  t.onLine(({ id }) => { const [k, n] = String(id ?? '').split(':').map(Number); if (k === tk && F) { marca(n); fila?.(n); } });
  t.onState(({ state, reason }) => { if (state !== 'idle' || !F) return; if (reason === 'viewer_stopped') calar(); else if (reason === 'time_limit') { refaz = true; muda('pausa'); } });
}).catch(() => { }) : Promise.resolve();
SS?.addEventListener?.('voiceschanged', () => { if ($('#janela')?.open && $('#vozes')) pintaVozes(); }); SS?.getVoices();

const nota = v => (/natural|neural|premium|enhanced|aprimorad/i.test(v.name) ? 8 : 0) + (/google|siri/i.test(v.name) ? 4 : 0) + (/^pt[-_]BR/i.test(v.lang) ? 2 : 0) - (/espeak|compact/i.test(v.name + v.voiceURI) ? 6 : 0);
const doAparelho = () => (SS?.getVoices() || []).filter(v => /^pt/i.test(v.lang)).sort((a, b) => nota(b) - nota(a));
const nomeVoz = v => v.name.replace(/^(Microsoft|Google)\s+/i, (m, a) => /google/i.test(a) ? 'Google ' : '').replace(/\s*(Online)?\s*\(Natural\)/i, '').replace(/\s+-\s+.*$/, '').replace(/portugu[êe]s( do brasil)?/i, 'português').trim();
function escolhida() {
  const [q, ...r] = (prefs.voz || '').split(':'), k = r.join(':'), D = doAparelho();
  if (q === 'c' && T && NATURAIS.some(n => n[0] === k)) return { c: k };
  if (q === 'd') { const v = D.find(v => v.voiceURI === k); if (v) return { d: v }; }
  return T ? { c: NATURAIS[0][0] } : { d: D[0] || null };
}
const ritmo = () => +prefs.ritmo || 1;
export const temVoz = () => !!SS || !!self.claude?.use;

// ---------- motores
let fila = null;
function peloClaude(k, voz) {
  let f = i; const lote = n => { const L = []; while (n-- > 0 && f < F.L.length) { L.push({ text: F.L[f], voice: voz, language: 'pt-BR', id: `${k}:${f}` }); f++; } return L; };
  const manda = (L, novo) => { const fim = f >= F.L.length; (novo ? T.speak(L, { rate: ritmo() }) : T.add(L)).then(() => { if (k === tk && fim) acabou(); }, e => falhou(k, e?.code)); };
  fila = n => { if (f < F.L.length && f - n < 4) manda(lote(4)); }; manda(lote(5), true);
}
function falhou(k, cod) {
  if (k !== tk || !F) return; if (cod === 'viewer_stopped') return calar();
  if (cod === 'rate_limited' || cod === 'busy') { refaz = true; muda('pausa'); return aviso(cod === 'busy' ? 'O microfone está em uso. Toque em continuar depois.' : 'Muitas leituras seguidas. Espere um pouco e toque em continuar.'); }
  if (cod === 'not_granted') T = null; if (doAparelho().length) { aviso('A voz natural não respondeu. Segui com a voz do aparelho.'); vai(true); } else { calar(); aviso('Não consegui ler em voz alta aqui'); }
}
const pedacos = t => (t.match(/[^.;:!?]+[.;:!?”"’)]*\s*/g) || [t]).reduce((R, p) => { R.length && (R.at(-1) + p).length < 170 ? R[R.length - 1] += p : R.push(p); return R; }, []); // frases curtas: o Chrome corta falas longas
const enuncia = (t, voz, fim, erro) => { const u = new SpeechSynthesisUtterance(t); u.lang = voz?.lang || 'pt-BR'; if (voz) u.voice = voz; u.rate = ritmo(); u.onend = fim; u.onerror = e => erro(e.error); enuncia.u = u; SS.speak(u); };
function peloAparelho(k, voz) {
  const linha = () => { if (k !== tk) return; if (i >= F.L.length) return acabou(); marca(i); const P = pedacos(F.L[i]); const um = () => { if (k !== tk) return; if (!P.length) { i++; return linha(); } enuncia(P.shift(), voz, um, () => { if (k === tk) { calar(); aviso('A leitura em voz alta não funciona neste aparelho'); } }); }; um(); }; linha();
}
function vai(semClaude) {
  const k = ++tk; fila = null; refaz = false; SS?.cancel(); while (F.L[i] === '') i++; const v = semClaude ? { d: doAparelho()[0] } : escolhida(); muda('tocando');
  if (v.c) peloClaude(k, v.c); else { T?.stop?.(); if (!SS) { calar(); return aviso('Não consegui ler em voz alta aqui'); } peloAparelho(k, v.d); }
}

// ---------- tocador
function marca(n) {
  i = n; $$('.lendo').forEach(x => x.classList.remove('lendo')); const e = n ? F.alvo(n) : null; if (e) { e.classList.add('lendo'); const r = e.getBoundingClientRect(); if (r.top < 120 || r.bottom > innerHeight - 190) e.scrollIntoView({ block: 'center', behavior: reduz.matches ? 'instant' : 'smooth' }); }
  const b = $('#toca'); if (b) { $('.tc-n b', b).textContent = F.nome + (n && !F.sem ? '.' + n : ''); $('.pg', b).style.setProperty('--p', Math.round(n / (F.L.length - 1) * 100) + '%'); }
}
function muda(s) { est = s; const b = $('#toca .tc-p'); if (b) { b.innerHTML = ico(s === 'tocando' ? 'pausa' : 'toca'); b.setAttribute('aria-label', s === 'tocando' ? 'Pausar' : 'Continuar'); } rotulo(); }
const rotulo = () => { const s = $('#toca .tc-n span'); if (!s) return; const v = escolhida(); s.textContent = `${v.c ? 'Voz ' + NATURAIS.find(n => n[0] === v.c)[1].toLowerCase() : v.d ? nomeVoz(v.d) : 'Voz do aparelho'}${ritmo() !== 1 ? `, ${String(ritmo()).replace('.', ',')}×` : ''}`; };
function monta() {
  let b = $('#toca'); if (!b) { b = document.createElement('div'); b.id = 'toca'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Leitura em voz alta'); document.body.append(b); }
  b.innerHTML = `<i class="pg"></i><button type="button" class="bi" data-t="-1" aria-label="Versículo anterior">${ico('esq')}</button><button type="button" class="tc-p"></button><button type="button" class="bi" data-t="1" aria-label="Próximo versículo">${ico('dir')}</button><button type="button" class="tc-n" aria-label="Escolher voz e velocidade"><b></b><span></span></button><button type="button" class="btn-c tc-v">${ico('som')}<span>Voz</span></button><button type="button" class="bi tc-x" aria-label="Parar a leitura">${ico('x')}</button>`;
  $$('[data-t]', b).forEach(x => x.onclick = () => { i = Math.max(1, Math.min(F.L.length - 1, i + +x.dataset.t)); marca(i); vai(); });
  $('.tc-p', b).onclick = alterna; $('.tc-n', b).onclick = $('.tc-v', b).onclick = escolheVoz; $('.tc-x', b).onclick = calar; document.body.classList.add('com-toca'); requestAnimationFrame(() => b.classList.add('on'));
}
function alterna() {
  if (est === 'tocando') { if (escolhida().c && T) T.pause(); else { tk++; refaz = true; SS.cancel(); } muda('pausa'); }
  else if (refaz) vai(); else { T.resume(); muda('tocando'); }
}
export async function toca(faixa, de = 1) { calar(); await Promise.race([pronto, new Promise(r => setTimeout(r, 1500))]); F = faixa; i = de > 1 ? de : 0; monta(); marca(i); vai(); }
export const tocando = () => !!F;
export function calar() {
  tk++; fila = null; if (!F) return; F = null; est = 'parado'; T?.stop?.(); SS?.cancel(); $$('.lendo').forEach(e => e.classList.remove('lendo')); document.body.classList.remove('com-toca'); $('#toca')?.remove();
}
function acabou() { const d = $('#janela'); if (d.open && $('#vozes', d)) return d.addEventListener('close', () => F && est === 'tocando' && acabou(), { once: true }); const p = prefs.seguir !== false && F.prox; if (!p) return calar(); calar(); pendente = p.chave; location.hash = p.hash; }
export function retoma(faixa) { if (pendente && pendente === faixa.chave) { pendente = ''; toca(faixa); } else pendente = ''; }

// ---------- escolher voz
function pintaVozes() {
  const m = $('#vozes'), D = doAparelho(), v = escolhida(), sel = v.c ? 'c:' + v.c : v.d ? 'd:' + v.d.voiceURI : '', bt = (k, n, s) => `<li><button type="button" role="radio" aria-checked="${k === sel}" data-k="${esc(k)}"><i></i><b>${esc(n)}</b><span>${s}</span></button></li>`;
  m.innerHTML = `${T ? `<h3>Vozes naturais</h3><ul role="radiogroup" aria-label="Vozes naturais">${NATURAIS.map(([k, n]) => bt('c:' + k, n, 'Natural')).join('')}</ul>` : ''}${D.length ? `<h3>Vozes deste aparelho</h3><ul role="radiogroup" aria-label="Vozes deste aparelho">${D.map(x => bt('d:' + x.voiceURI, nomeVoz(x), [nota(x) >= 8 ? 'Natural' : nota(x) >= 4 ? 'Boa' : 'Simples', /BR/i.test(x.lang) ? 'Brasil' : 'Portugal'].join(', '))).join('')}</ul>` : ''}${!T && !D.length ? '<p class="peq">Este aparelho não tem voz em português instalada.</p>' : ''}${!T && !D.some(x => nota(x) >= 8) ? '<p class="peq">As vozes daqui soam mais robóticas. No computador, o navegador Edge traz vozes naturais em português sem custo.</p>' : ''}`;
  $$('[data-k]', m).forEach(b => b.onclick = () => { const f = est === 'tocando'; salvaPrefs({ voz: b.dataset.k }); pintaVozes(); $(`[aria-checked=true]`, m)?.focus(); rotulo(); f ? vai() : amostra(); });
}
function amostra() {
  const v = escolhida(), k = ++tk; refaz = true; SS?.cancel(); if (v.c) T.speak(AMOSTRA, { voice: v.c, language: 'pt-BR', rate: ritmo() }).catch(e => { if (k === tk && !['viewer_stopped', 'replaced'].includes(e?.code)) aviso('Esta voz não respondeu agora'); }); else { T?.stop?.(); enuncia(AMOSTRA, v.d, () => { }, () => { }); }
}
export async function escolheVoz() {
  await pronto; const d = $('#janela'); d.className = 'jan-voz';
  const linha = (n, k, op, at) => `<div class="aj"><span>${n}</span><div role="group" aria-label="${n}">${op.map(([v, t]) => `<button type="button" data-j="${k}" data-v="${v}" aria-pressed="${String(at) === String(v)}">${t}</button>`).join('')}</div></div>`;
  const pin = () => { $('#vzAj').innerHTML = linha('Velocidade', 'ritmo', [[.8, '0,8×'], [1, 'Normal'], [1.15, '1,15×'], [1.3, '1,3×'], [1.5, '1,5×']], ritmo()) + linha('No fim do capítulo', 'seguir', [[true, 'Continuar'], [false, 'Parar']], prefs.seguir !== false) + linha('Desligar sozinho', 'alarme', [[0, 'Não'], [15, '15 min'], [30, '30 min'], [60, '1 hora']], alarme);
    $$('[data-j]', d).forEach(b => b.onclick = () => { const { j, v } = b.dataset; if (j === 'alarme') { alarme = +v; clearTimeout(tAl); if (alarme) tAl = setTimeout(() => { alarme = 0; calar(); }, alarme * 6e4); } else { salvaPrefs({ [j]: j === 'seguir' ? v === 'true' : +v }); if (j === 'ritmo') { rotulo(); if (est === 'tocando') { escolhida().c && T.setRate ? T.setRate(ritmo()) : vai(); } else refaz = true; } } pin(); }); };
  d.innerHTML = `<header><h2>Voz da leitura</h2><button class="bi fecha" type="button" aria-label="Fechar">${ico('x')}</button></header><p class="peq">Toque numa voz para ouvir.</p><div id="vozes"></div><div id="vzAj"></div>`;
  $('.fecha', d).onclick = () => d.close(); d.onclose = () => { d.onclose = null; if (est !== 'tocando') { refaz = true; T?.stop?.(); SS?.cancel(); } }; pintaVozes(); pin(); d.showModal();
}
