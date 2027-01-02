/* Autorais · identidades visuais completas, cada uma com os SEUS moldes (capas, tipos de miolo, fechamento, tela única, stories).
   Diferente das outras coleções (um desenho que troca de cor), aqui cada identidade desenha o próprio sistema.
   As identidades ficam em src/autorais-*.js e se registram em window.AUTORAIS_REG; este arquivo monta a coleção
   window.AUTORAIS com a mesma API das extras (slides, ajusta, TPL, IDT...) e o catálogo de capas por identidade (capasDe).

   Contrato de uma identidade (ver autorais-*.js):
   { id, nome, desc, ideal:[áreas], c:{bg,sf,ink,mu,ac,ac2,on, ...}, f:{t,b,s?,fam:['Família:eixos', ...]}, hl,
     capas:[[chave,'Nome','fundo'|'lado'|'separada'|'tipo'], ...], capa?:padrão, miolos:[tipos], fim?:[variações],
     render:{ capa(v, x), miolo(tipo, it, x), fim(x), unica?(v, x) }, escolhe?(it, i, n) }
   Cada render devolve o MIOLO do slide (a raiz .mx.au é do núcleo). x traz os dados e os ajudantes (ver `ajudantes`). */
window.AUTORAIS = (() => {
const REG = (window.AUTORAIS_REG || []).filter(r => r && r.id && r.render?.capa && r.capas?.length);
if (!REG.length) return null;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const limpa = s => String(s ?? '').replace(/\*(.+?)\*/g, '$1').replace(/_(.+?)_/g, '$1');
const marca = s => esc(s).replace(/\*(.+?)\*/g, '<span class="hl">$1</span>').replace(/_(.+?)_/g, '<b>$1</b>').replace(/\n/g, '<br>');
const pad = n => String(n).padStart(2, '0');
const hash = s => [...String(s || '')].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);

// Ícones de traço (nada de emoji)
const P_ = (d, w = 2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const IC = { seta:P_('M4 12h16 M14 6l6 6-6 6'), check:P_('M5 12l4 4L19 6', 2.6), x:P_('M6 6l12 12 M18 6L6 18', 2.6), salva:P_('M6 3h12v18l-6-4-6 4z', 1.8),
  envia:P_('M2 13l20-8-6 16-4-7z M12 14l-3 3', 1.8), fala:P_('M4 5h16v11H9l-5 4z', 1.8), doc:P_('M6 2h8l5 5v15H6z M14 2v5h5 M9 13h7 M9 17h5', 1.8),
  balanca:P_('M12 3v18 M5 21h14 M4 7h16 M7 7l-3 7a3 3 0 0 0 6 0z M17 7l-3 7a3 3 0 0 0 6 0z', 1.6), relogio:P_('M12 7v5l3 2 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0', 1.8),
  alerta:P_('M12 9v4 M12 17h.01 M10.3 3.9L2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z', 1.8), pessoa:P_('M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0') };

// Placeholder desenhado (nunca foto pessoal): retrato sóbrio nos tons da identidade (--p1 fundo, --p2 figura, --p3 luz).
const PH = {
  retrato:() => `<svg class="au-ph" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="aug-l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--p3)"/><stop offset=".55" stop-color="var(--p1)"/></linearGradient></defs><rect width="100" height="125" fill="url(#aug-l)"/><rect x="64" y="10" width="26" height="40" fill="var(--p3)" opacity=".35"/><path d="M64 30h26 M77 10v40" stroke="var(--p1)" stroke-width="1.2" opacity=".6"/><circle cx="48" cy="52" r="15" fill="var(--p2)"/><path d="M41 66h14l2 8H39z" fill="var(--p2)"/><path d="M12 128c2-30 17-48 36-48s34 18 36 48z" fill="var(--p2)"/><path d="M44 80l4 18 4-18" fill="var(--p1)" opacity=".5"/></svg>`,
  mesa:() => `<svg class="au-ph" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice"><rect width="100" height="125" fill="var(--p1)"/><rect x="0" y="80" width="100" height="45" fill="var(--p2)"/><rect x="18" y="62" width="38" height="20" rx="1" fill="var(--p3)" transform="rotate(-6 37 72)"/><path d="M24 68h26 M24 73h20" stroke="var(--p2)" stroke-width="1.4" transform="rotate(-6 37 72)"/><rect x="64" y="48" width="4" height="34" fill="var(--p2)"/><path d="M58 48h16l-3-10h-10z" fill="var(--p3)"/><circle cx="80" cy="76" r="6" fill="none" stroke="var(--p3)" stroke-width="2"/></svg>`,
  fachada:() => `<svg class="au-ph" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice"><rect width="100" height="125" fill="var(--p3)"/><path d="M8 40L50 14l42 26z" fill="var(--p2)"/><rect x="8" y="40" width="84" height="6" fill="var(--p2)"/>${[16, 32, 48, 64, 80].map(x => `<rect x="${x - 3}" y="48" width="7" height="58" fill="var(--p1)"/>`).join('')}<rect x="4" y="106" width="92" height="8" fill="var(--p2)"/><rect x="0" y="114" width="100" height="11" fill="var(--p1)"/></svg>`,
  livros:() => `<svg class="au-ph" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice"><rect width="100" height="125" fill="var(--p1)"/>${[0, 1, 2].map(r => `<rect x="0" y="${38 + r * 32}" width="100" height="3" fill="var(--p2)"/>` + [6, 15, 22, 33, 41, 52, 60, 71, 79, 88].map((x, j) => `<rect x="${x}" y="${16 + r * 32 + (j % 3) * 2}" width="${6 + (j % 2) * 2}" height="${22 - (j % 3) * 2}" fill="${j % 3 ? 'var(--p2)' : 'var(--p3)'}" opacity="${.6 + (j % 4) * .1}"/>`).join('')).join('')}</svg>`
};

// Ajudantes entregues a cada render (x). Os campos editáveis levam data-k (caminho no pacote) quando o editor está aberto.
function ajudantes(idt, d, ctx, extra) {
  const { edit, handle = '@seuperfil', nome = '', fotos = {} } = ctx;
  const E = (k, v, cls = '', tag = 'div') => `<${tag} class="${cls}"${edit ? ` contenteditable="true" spellcheck="false" data-k="${k}"` : ''}>${marca(v)}</${tag}>`;
  const x = {
    d, idt, edit, fotos, story:extra.story, i:extra.i, n:extra.n, v:extra.v,
    handle:esc(handle), nome:esc(nome || handle), area:esc(limpa(d.area || d.tag || '')), AREA:esc(limpa(d.area || d.tag || '').toUpperCase()),
    esc, limpa, marca, pad, IC, E,
    T:(k, v, cls = '') => E(k, v, 'au-fit ' + cls),                                   // título que encolhe até caber
    B:(k, v, cls = '', tag) => E(k, v, 'au-b ' + cls, tag),                           // corpo
    tag:(cls = '') => E('tag', d.tag || d.area || '', 'au-tag ' + cls, 'span'),
    sub:(cls = '') => d.sub ? E('sub', d.sub, 'au-sub au-b ' + cls) : '',
    titulo:(cls = '') => E('titulo', d.titulo || '', 'au-fit au-tit ' + cls),
    marcaP:(cls = '') => `<span class="au-marca ${cls}">${x.handle}</span>`,            // @ do perfil (liga/desliga em Elementos)
    nomeP:(cls = '') => `<span class="au-marca ${cls}">${x.nome}</span>`,
    pag:(cls = '') => `<span class="au-pag ${cls}">${extra.i} / ${extra.n}</span>`,
    tem:k => !!fotos[k],
    foto:(slot = 'f1', cls = '', ph = idt.ph || 'retrato') => `<div class="au-foto ${cls}" data-foto="${slot}">${fotos[slot] ? `<img src="${fotos[slot]}" alt="">` : `${(PH[ph] || PH.retrato)()}${edit ? '<i class="au-phi">Toque para pôr a sua foto</i>' : ''}`}</div>`,
    num:t => { const m = limpa(t).match(/(\d+[.,]?\d*\s?(%|dias?|anos?|meses|horas?|x|vezes)?)/i); return m ? m[1] : '' }
  };
  return x;
}

function vars(idt) { const c = idt.c, f = idt.f, p = idt.p || {};
  return `--bg:${c.bg};--sf:${c.sf || c.bg};--ink:${c.ink};--mu:${c.mu || c.ink};--ac:${c.ac};--ac2:${c.ac2 || c.ac};--on:${c.on || c.bg};--x3:${c.x3 || c.ac2 || c.ac};--x4:${c.x4 || c.ink};`
    + `--p1:${p.p1 || `color-mix(in srgb, ${c.ink} 18%, ${c.bg})`};--p2:${p.p2 || `color-mix(in srgb, ${c.ink} 55%, ${c.bg})`};--p3:${p.p3 || `color-mix(in srgb, ${c.ac} 35%, ${c.bg})`};`
    + `--ft:${f.t};--fb:${f.b};--fs:${f.s || f.t};--fn:${f.n || f.b};--tw:${f.tw || 700};--tt:${f.tt || 'none'};--tl:${f.tl || '-0.01em'};--lh:${f.lh || 1.02}` }

// Miolo do carrossel: rodízio dos tipos da identidade, começando num ponto que depende do título (posts diferentes, sequências diferentes).
function tiposMiolo(R, d) { const L = R.miolos || ['topico'], its = d.itens || [], h = hash(limpa(d.titulo));
  return its.map((it, i) => { const sug = R.escolhe?.(it, i, its.length); return sug && L.includes(sug) ? sug : L[(h + i) % L.length] }) }

const EX = {
  tag:'Direito do Consumidor', titulo:'Comprou pela internet e *se arrependeu?*', sub:'Você tem 7 dias para desistir, sem precisar explicar o motivo.',
  itens:[
    { t:'O prazo', d:'São 7 dias contados da assinatura ou do recebimento do produto.', lei:'CDC, art. 49' },
    { t:'Onde vale', d:'Compras fora da loja física: site, aplicativo, telefone, catálogo ou venda em domicílio.' },
    { t:'O dinheiro volta inteiro', d:'A devolução deve ser integral, corrigida, incluindo o frete pago.', dado:'100%' },
    { t:'Como pedir', d:'Avise a loja por escrito (e-mail ou chat) e guarde o protocolo e os prints da conversa.' }
  ],
  fim:{ titulo:'Salve para quando precisar', sub:'Mande para quem vive comprando on-line.' }
};
const EX_STO = { ...EX, tag:'Trabalhista', titulo:'Foi demitido? *Confira estes 3 pontos*', sub:'Sem justa causa, o acerto tem prazo e regras.',
  itens:[{ t:'Prazo do acerto', d:'As verbas rescisórias devem ser pagas em até 10 dias do fim do contrato.', lei:'CLT, art. 477, § 6º', dado:'10 dias' },
    { t:'Multa do FGTS', d:'Na dispensa sem justa causa, a empresa deposita 40% sobre o saldo do FGTS.', dado:'40%' },
    { t:'Guarde os papéis', d:'Termo de rescisão, holerites e extrato do FGTS provam o que foi pago.' }],
  fim:{ titulo:'Salve e mande para quem precisa', sub:'Dúvidas? Responda a caixinha.' } };
const EX_UNI = { tag:'Família', titulo:'Pensão alimentícia *não acaba sozinha* aos 18 anos', sub:'O fim depende de decisão judicial. Se o filho estuda, ela pode continuar.' };

const TPL = [
  { id:'au-car', nome:'Carrossel da identidade', desc:'Capa, miolos em tipos diferentes e fechamento, todos no desenho da identidade.', tipo:'carrossel' },
  { id:'au-uni', nome:'Tela única', desc:'Post de uma imagem no desenho da identidade.', tipo:'unica' },
  { id:'au-sto', nome:'Sequência de stories', desc:'Capa, miolos e fechamento em 9:16.', tipo:'stories' }
];
const PACKS = { 'au-car':EX, 'au-uni':EX_UNI, 'au-sto':EX_STO };
const IDT = REG.map(r => ({ id:r.id, nome:r.nome, desc:r.desc, ideal:r.ideal || [], c:r.c, f:r.f, hl:r.hl || 'cor', capa:r.capa || r.capas[0][0], ph:r.ph, p:r.p, ex:r.ex }));
const porId = Object.fromEntries(REG.map(r => [r.id, r]));

function slides(tid, ctx) {
  const idt = ctx.idt || IDT[0], R = porId[idt.id] || REG[0], base = PACKS[tid] || EX, proprio = !!ctx.d?.titulo;
  const d = { ...(proprio ? {} : base), ...(R.ex?.[tid] && !proprio ? R.ex[tid] : {}), ...ctx.d };
  if (!d.tag) d.tag = d.area || base.tag; if (!d.area) d.area = d.tag;
  const story = tid === 'au-sto', fmt = story ? 'story' : 'feed', caps = R.capas.map(c => c[0]);
  let v = ctx.v || d.capa || idt.capa || caps[0]; if (!caps.includes(v)) v = caps[0];
  const tipos = tid === 'au-uni' ? [] : tiposMiolo(R, d), n = tid === 'au-uni' ? 1 : tipos.length + 2;
  const raiz = (k, i, corpo, cl = '') => `<div class="mx au au-${idt.id} au-hl-${idt.hl || R.hl || 'cor'} ${fmt} au-k-${k} ${cl}" style="${vars(idt)}">${corpo}</div>`;
  const X = (i, extra = {}) => ajudantes(idt, d, ctx, { story, i, n, v, ...extra });
  if (tid === 'au-uni') return [raiz('capa', 1, (R.render.unica || R.render.capa)(v, X(1)), `au-capa au-v-${v} au-uni`)];
  const out = [raiz('capa', 1, R.render.capa(v, X(1)), `au-capa au-v-${v}`)];
  tipos.forEach((t, j) => { const it = { ...d.itens[j], p:`itens.${j}`, n:j + 1, tot:tipos.length }, x = X(j + 2);
    out.push(raiz('miolo', j + 2, (R.render.miolo)(t, it, x), `au-meio au-m-${t} ${j % 2 ? 'au-impar' : 'au-par'}`)) });
  out.push(raiz('fim', n, R.render.fim(X(n)), 'au-fim'));
  return out;
}

// Pacote a partir de uma peça do cronograma (roteiro com telas).
function dePeca(tid, p) {
  const [a, b] = p.partes || [p.titulo, ''], telas = (p.telas || []).filter(t => t.titulo || t.texto);
  const d = { area:p.area, tag:p.area, titulo:b ? `${a} *${b}*` : a, sub:(telas[0]?.texto || '').slice(0, 140) };
  if (tid === 'au-uni') return d;
  const meio = telas.length > 2 ? telas.slice(1, -1) : [], u = telas.length > 1 ? telas[telas.length - 1] : null;
  d.itens = (meio.length ? meio : (PACKS[tid] || EX).itens).slice(0, 6).map(t => ({ t:t.titulo || t.t, d:t.texto || t.d || '', ...(t.lei ? { lei:t.lei } : {}), ...(t.dado ? { dado:t.dado } : {}) }));
  d.fim = u ? { titulo:u.titulo || 'Salve para quando precisar', sub:u.texto || '' } : { ...(PACKS[tid] || EX).fim };
  return d;
}

// Ajuste: aplica --tk e encolhe .au-fit (depois .au-b) até nada estourar o seu .au-box; marca data-estouro se não couber.
function ajusta(raiz) {
  const sls = raiz.classList?.contains('au') ? [raiz] : [...raiz.querySelectorAll('.mx.au')];
  sls.forEach(sl => {
    const tk = parseFloat(sl.style.getPropertyValue('--tk')) || 1;
    const fits = [...sl.querySelectorAll('.au-fit')], bs = [...sl.querySelectorAll('.au-b')];
    [...fits, ...bs].forEach(t => { if (!t.dataset.fs) t.dataset.fs = parseFloat(getComputedStyle(t).fontSize); t.style.fontSize = t.dataset.fs * (t.classList.contains('au-fit') ? tk : 1) + 'px' });
    const caixas = [...sl.querySelectorAll('.au-box')];
    const fora = el => { if (el.scrollWidth > el.clientWidth + 2) return true; const mh = parseFloat(getComputedStyle(el).maxHeight); return mh > 0 && el.scrollHeight > el.clientHeight + 2 };
    const vaza = b => { const r = b.getBoundingClientRect(), k = r.width / (b.offsetWidth || 1) || 1;
      if (b.scrollHeight > b.clientHeight + 2 && getComputedStyle(b).overflow !== 'visible') return true;
      return [...b.children].some(f => { const q = f.getBoundingClientRect(); return q.height && (q.bottom > r.bottom + 2 * k || q.right > r.right + 3 * k || q.left < r.left - 3 * k || q.top < r.top - 2 * k) }) };
    const sR = sl.getBoundingClientRect(), k0 = sR.width / (sl.offsetWidth || 1) || 1;
    const foraSl = el => { const q = el.getBoundingClientRect(); return q.height && (q.bottom > sR.bottom - 20 * k0 || q.right > sR.right - 20 * k0 || q.left < sR.left + 20 * k0 || q.top < sR.top + 14 * k0) };
    const ruim = () => [...new Set(fits.filter(t => fora(t) || foraSl(t)).concat(caixas.filter(b => vaza(b) || foraSl(b)).flatMap(b => [...b.querySelectorAll('.au-fit')])))];
    for (let n = 0, r; n < 44 && (r = ruim()).length; n++) {
      let mexeu = false;
      r.forEach(t => { const fs = parseFloat(t.style.fontSize), min = Math.max(18, t.dataset.fs * .4); if (fs * .94 >= min) { t.style.fontSize = fs * .94 + 'px'; mexeu = true } });
      if (!mexeu) { const b = bs.filter(t => parseFloat(t.style.fontSize) * .95 >= Math.max(13, t.dataset.fs * .78)); if (!b.length) break; b.forEach(t => t.style.fontSize = parseFloat(t.style.fontSize) * .95 + 'px') }
    }
    if (ruim().length) sl.dataset.estouro = '1'; else delete sl.dataset.estouro;
    porId[[...sl.classList].find(c => c.startsWith('au-') && porId[c.slice(3)])?.slice(3)]?.ajusta?.(sl);
  });
}

const comCores = (idt, ov) => ({ ...idt, c:{ ...idt.c, ...Object.fromEntries(Object.entries(ov || {}).filter(([, v]) => v)) } });
const FAMILIAS = [...new Set(REG.flatMap(r => r.f.fam || []))];
const urlDe = fams => 'https://fonts.googleapis.com/css2?' + fams.map(f => 'family=' + f.replace(/ /g, '+')).join('&') + '&display=swap';
const capasDe = idt => (porId[idt?.id] || REG[0]).capas;
return { nome:'Autorais', cls:'au', IDT, PACKS, TPL, slides, ajusta, dePeca, comCores, capasDe, CAPAS:REG[0].capas,
  FONTES_URL:urlDe(FAMILIAS), FAMILIAS, fontesDe:idt => urlDe(porId[idt.id]?.f.fam || []), HL:['cor', 'italico', 'sublinhado', 'marcatexto', 'caixa'], temFoto:true,
  CAMPOS_COR:[['bg', 'Fundo'], ['ink', 'Texto'], ['ac', 'Destaque'], ['ac2', 'Apoio']], EL:['tag', 'sub', 'marca', 'pag', 'deco', 'selo'],
  FONTES_ALT:['elegante', 'editorial', 'grotesca', 'condensada', 'serifa', 'geometrica'], REG };
})();
if (!window.AUTORAIS) delete window.AUTORAIS;
