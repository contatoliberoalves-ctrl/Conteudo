// Épocas: cor, frase, atalhos, fotografias e anos. Palco com troca de foto e capas fotográficas.
import { $, $$, esc, IX, EPOCAS, CREDITOS, credito, ico, reduz } from './base.js';
export const EP = [
  ['#5b6a3a', 'Uma família de pastores sai de Ur atrás de uma promessa.', [['Seguir a viagem de Abraão', 'trilha-abraao'], ['Do começo de tudo', 'trilha-comeco']], ['ur', 'hebrom', 'dan'], 'até 1700 a.C.', '50% 40%'],
  ['#96632a', 'Escravos fogem do Egito e aprendem a viver com pouco, quarenta anos no deserto.', [['Entrar no tabernáculo', 'mapa-obra-tabernaculo'], ['Trilha do êxodo', 'trilha-exodo']], ['nebo', 'hermom'], '1400 a 1200 a.C.', '50% 62%'],
  ['#3c6f64', 'O povo cruza o Jordão e aprende, aos tropeços, a viver sem rei.', [['Mulheres da Bíblia', 'trilha-mulheres'], ['Entrar numa casa israelita', 'mapa-obra-casa']], ['jordao', 'silo', 'tabor', 'jerico'], '1200 a 1050 a.C.', '50% 60%'],
  ['#8a3b2c', 'Saul, Davi e Salomão. Muita canção, muita sabedoria e um templo de cedro.', [['Entrar no templo de Salomão', 'mapa-obra-templo'], ['A vida de Davi', 'trilha-davi']], ['jerusalem', 'ela'], '1050 a 930 a.C.', '50% 45%'],
  ['#54507e', 'Israel ao norte, Judá ao sul, e profetas que falam mais alto que os reis.', [['Ver reis e profetas', 'historia'], ['Samaria no mapa', 'mapa-a041bb3']], ['hermom', 'megido', 'samaria', 'carmelo', 'laquis'], '930 a 586 a.C.', '50% 70%'],
  ['#2a5291', 'Jerusalém queima, e o povo aprende a ser povo longe de casa.', [['Trilha do exílio', 'trilha-exilio'], ['Babilônia no mapa', 'mapa-a217d18']], ['ishtar', 'ciro'], '586 a 539 a.C.', '50% 45%'],
  ['#6d6353', 'Um rei persa libera a volta. Falta reconstruir a casa, o muro e a esperança.', [['Ver o que aconteceu', 'historia'], ['Provérbios e sabedoria', 'trilha-sabedoria']], ['persepolis', 'ciro'], '539 a 430 a.C.', '50% 35%'],
  ['#1f6c80', 'Barcos, estradas de terra e mesas cheias. Quatro pessoas contam a mesma vida.', [['Andar com Jesus', 'trilha-jesus'], ['Entrar num barco da Galileia', 'mapa-obra-barco']], ['galileia', 'getsemani', 'oliveiras', 'jordao'], '5 a.C. a 30 d.C.', '50% 60%'],
  ['#7a3a55', 'Em uma geração, a notícia sai de um quarto em Jerusalém e chega a Roma.', [['Viajar com Paulo', 'trilha-paulo'], ['Ver as cidades no mapa', 'mapa']], ['sardes', 'corinto-g', 'efeso', 'filipos', 'roma'], '30 a 95 d.C.', '50% 55%']];
const L = { exo: 'nebo', deu: 'nebo', jos: 'jerico', jdg: 'tabor', rut: 'belem', '1sa': 'ela', '2ki': 'samaria', hos: 'samaria', amo: 'samaria', isa: 'jerusalem', jer: 'laquis', mic: 'laquis', '2ch': 'megido', jon: 'hermom', job: 'nebo', psa: 'getsemani', sng: 'getsemani', dan: 'ishtar', ezr: 'ciro', neh: 'jerusalem', est: 'persepolis', luk: 'belem', mrk: 'panias', jhn: 'jordao', act: 'areopago', rom: 'roma', '1co': 'corinto-g', '2co': 'corinto', eph: 'efeso', php: 'filipos', '1th': 'tessalonica', '2th': 'tessalonica', rev: 'patmos' };
export const epocaDe = l => Math.max(0, EPOCAS.findIndex(e => e[1].includes(l)));
export const fotoDe = l => L[l] || EP[epocaDe(l)][3][0];
export const capa = (k, pos = '50% 55%') => `<span class="cort"><img src="fotos/${k}.webp" alt="" loading="lazy" style="object-position:${pos}"></span>`;
// quadro que troca de fotografia com fusão e aproximação lenta
export function quadro(el, i0) {
  let i = -1; el.classList.add('qdr');
  const vai = k => { if (k === i) return; i = k; const im = new Image(); im.alt = ''; im.src = `fotos/${EP[k][3][0]}.webp`; im.style.objectPosition = EP[k][5]; el.append(im); const pronta = () => { if (i !== k) return im.remove(); im.classList.add('on'); setTimeout(() => $$('img', el).forEach(x => x !== im && x.remove()), reduz.matches ? 0 : 1100); }; im.decode ? im.decode().then(pronta, pronta) : im.onload = pronta; };
  vai(i0); return { vai, get i() { return i; } };
}
export function palco(r, i0, aoEscolher) {
  r.innerHTML = `<div class="palco"><div class="pl-f"></div><div class="pl-t" aria-live="polite"></div><div class="pl-n" role="group" aria-label="Épocas da Bíblia">${EPOCAS.map((e, i) => `<button type="button" data-e="${i}"><b>${esc(e[0])}</b><span>${EP[i][4]}</span></button>`).join('')}</div></div>`;
  const p = $('.palco', r), q = quadro($('.pl-f', p), i0), t = $('.pl-t', p), n = $('.pl-n', p), B = $$('button', n); let i = -1;
  const vai = (k, avisa = true) => { if (k < 0 || k > 8 || k === i) return; i = k; q.vai(k); const e = EP[k]; t.innerHTML = `<h1>${esc(EPOCAS[k][0])}</h1><p>${e[1]}</p><div>${e[2].map(([a, h], j) => `<a class="${j ? 'btn-v' : 'btn-w'}" href="#${h}">${a}</a>`).join('')}</div>${credito(e[3][0])}`; B.forEach((b, j) => { b.setAttribute('aria-pressed', j === k); b.classList.toggle('foi', j < k); }); const b = B[k]; n.scrollTo({ left: b.offsetLeft - (n.clientWidth - b.offsetWidth) / 2, behavior: avisa && !reduz.matches ? 'smooth' : 'instant' }); if (avisa) aoEscolher(k); if (k < 8) new Image().src = `fotos/${EP[k + 1][3][0]}.webp`; };
  B.forEach((b, k) => b.onclick = () => vai(k)); n.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d && B[i + d]) { e.preventDefault(); vai(i + d); B[i].focus(); } };
  let x0 = null; p.ontouchstart = e => { x0 = e.target.closest('.pl-n') ? null : e.touches[0].clientX; }; p.ontouchend = e => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 60) vai(i + (d < 0 ? 1 : -1)); }; vai(i0, false); return { vai };
}
