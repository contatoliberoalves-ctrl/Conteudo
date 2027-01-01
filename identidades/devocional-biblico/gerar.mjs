// Identidade visual do grupo "Devocional Bíblico" (do Líbero): pranchas de exploração.
// Gera entregas/devocional-biblico/01-simbolos.png e 02..05 (uma identidade por prancha), 1920×1080.
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node identidades/devocional-biblico/gerar.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, '../../entregas/devocional-biblico');

// Símbolos (SVG 100×100, traço ou preenchimento na cor c, detalhe na cor d).
export const SIMBOLOS = {
  livro: { nome: 'Livro e luz', ideia: 'A Bíblia aberta com um feixe de luz saindo das páginas.', svg: (c, d) => `
    <path d="M50 74 C40 66 24 64 12 66 V30 C24 28 40 30 50 38 Z" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M50 74 C60 66 76 64 88 66 V30 C76 28 60 30 50 38 Z" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M50 38 V74" stroke="${c}" stroke-width="5"/>
    <path d="M50 30 V10 M38 24 l-6 -10 M62 24 l6 -10" stroke="${d}" stroke-width="5" stroke-linecap="round"/>` },
  lamparina: { nome: 'Lamparina', ideia: '“Lâmpada para os meus pés é a tua palavra” (Sl 119.105).', svg: (c, d) => `
    <path d="M50 12 C57 22 61 28 61 35 A11 11 0 0 1 39 35 C39 28 43 22 50 12 Z" fill="${d}"/>
    <path d="M10 60 C24 50 42 48 56 48 C72 48 84 52 90 58 L80 60 C74 76 60 84 46 84 C30 84 16 74 10 60 Z" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M40 52 C44 46 58 46 62 52" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>` },
  aurora: { nome: 'Aurora', ideia: 'Sol nascendo atrás da cruz: o devocional da manhã (Lm 3.23).', svg: (c, d) => `
    <path d="M14 70 A36 36 0 0 1 86 70" fill="none" stroke="${d}" stroke-width="5"/>
    <path d="M26 70 A24 24 0 0 1 74 70" fill="none" stroke="${d}" stroke-width="5" opacity=".55"/>
    <path d="M50 18 V82 M36 36 H64" stroke="${c}" stroke-width="7" stroke-linecap="round"/>
    <path d="M8 82 H92" stroke="${c}" stroke-width="5" stroke-linecap="round"/>` },
  marcador: { nome: 'Fita marcadora', ideia: 'A fita de marcar a página, que desce e forma uma cruz.', svg: (c, d) => `
    <rect x="18" y="12" width="64" height="76" rx="6" fill="none" stroke="${c}" stroke-width="5"/>
    <path d="M44 12 V70 L50 64 L56 70 V12" fill="${d}"/>
    <path d="M36 34 H64" stroke="${d}" stroke-width="7"/>
    <path d="M30 80 H70" stroke="${c}" stroke-width="4" stroke-linecap="round" opacity=".5"/>` },
  xicara: { nome: 'Café com a Palavra', ideia: 'A xícara do devocional de todo dia, com o vapor formando uma cruz.', svg: (c, d) => `
    <path d="M16 46 H72 V60 C72 76 60 86 44 86 C28 86 16 76 16 60 Z" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M72 52 C86 52 86 70 70 70" fill="none" stroke="${c}" stroke-width="5"/>
    <path d="M44 12 V38 M35 22 H53" stroke="${d}" stroke-width="5" stroke-linecap="round"/>` },
  monograma: { nome: 'Monograma DB', ideia: 'As iniciais, com a cruz escondida no miolo do D.', svg: (c, d) => `
    <path d="M12 14 H30 C50 14 60 30 60 50 C60 70 50 86 30 86 H12 Z" fill="none" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M30 32 V68 M20 44 H40" stroke="${d}" stroke-width="5" stroke-linecap="round"/>
    <path d="M66 14 H76 C86 14 90 22 90 30 C90 38 84 46 76 48 C86 50 92 58 92 68 C92 78 86 86 76 86 H66 Z" fill="none" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>` },
  ramo: { nome: 'Ramo', ideia: 'Um ramo com folhas: permanecer na Palavra e dar fruto (Jo 15.5).', svg: (c, d) => `
    <path d="M50 88 C50 64 50 40 50 14" stroke="${c}" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M50 64 C36 62 26 52 24 40 C38 40 48 50 50 64 Z M50 46 C64 44 74 34 76 22 C62 22 52 32 50 46 Z M50 30 C42 28 36 22 35 14 C44 15 49 21 50 30 Z" fill="${d}"/>
    <path d="M22 88 H78" stroke="${c}" stroke-width="5" stroke-linecap="round"/>` },
  gota: { nome: 'Pão diário', ideia: 'O pão de cada dia com a cruz: “não só de pão viverá o homem” (Mt 4.4).', svg: (c, d) => `
    <path d="M14 60 C14 38 30 26 50 26 C70 26 86 38 86 60 C86 70 80 76 70 76 H30 C20 76 14 70 14 60 Z" fill="none" stroke="${c}" stroke-width="5"/>
    <path d="M50 36 V66 M40 46 H60" stroke="${d}" stroke-width="5" stroke-linecap="round"/>
    <path d="M28 40 C30 46 30 52 28 58 M72 40 C70 46 70 52 72 58" stroke="${c}" stroke-width="4" stroke-linecap="round" fill="none" opacity=".5"/>` },
};

// Identidades: paleta, fontes, símbolo e como os versículos aparecem.
const IDS = [
  { id: 'aurora', nome: 'Aurora', simbolo: 'aurora', clima: 'Calma de manhã cedo: creme, terracota e dourado, serifa clássica.',
    fonte: ['Fraunces', 'Inter'], cores: [['Creme', '#FBF4EA'], ['Areia', '#EFDCC4'], ['Terracota', '#C0643B'], ['Dourado', '#D9A441'], ['Café', '#3A2418']],
    bg: '#FBF4EA', tinta: '#3A2418', acento: '#C0643B', detalhe: '#D9A441', titulo: "'Fraunces',serif", peso: 600, corpo: "'Inter',sans-serif",
    versiculo: ['As misericórdias do Senhor', 'renovam-se cada manhã.'], ref: 'Lamentações 3.22-23' },
  { id: 'oliveira', nome: 'Oliveira', simbolo: 'ramo', clima: 'Natural e serena: verde-oliva, sálvia e papel, serifa elegante.',
    fonte: ['Cormorant Garamond', 'DM Sans'], cores: [['Papel', '#F7F5EE'], ['Sálvia', '#C9D3BC'], ['Oliva', '#6B7A4F'], ['Musgo', '#2F3A24'], ['Mel', '#C9A24B']],
    bg: '#F7F5EE', tinta: '#2F3A24', acento: '#6B7A4F', detalhe: '#C9A24B', titulo: "'Cormorant Garamond',serif", peso: 700, corpo: "'DM Sans',sans-serif",
    versiculo: ['Eu sou a videira,', 'vós, os ramos.'], ref: 'João 15.5' },
  { id: 'lamparina', nome: 'Lamparina', simbolo: 'lamparina', clima: 'Luz no escuro: azul-noite, âmbar e creme, contraste forte e moderno.',
    fonte: ['Instrument Serif', 'Manrope'], cores: [['Noite', '#101A2E'], ['Tinta', '#1F2B47'], ['Âmbar', '#F2A93B'], ['Chama', '#FFD27A'], ['Creme', '#FFF6E6']],
    bg: '#101A2E', tinta: '#FFF6E6', acento: '#F2A93B', detalhe: '#FFD27A', titulo: "'Instrument Serif',serif", peso: 400, corpo: "'Manrope',sans-serif", escuro: true,
    versiculo: ['Lâmpada para os meus pés', 'é a tua palavra.'], vpx: 38, ref: 'Salmo 119.105' },
  { id: 'cafe', nome: 'Café', simbolo: 'xicara', clima: 'Leve e jovem: off-white, azul-céu e pêssego, letra redonda e bold.',
    fonte: ['Bricolage Grotesque', 'Inter'], cores: [['Off-white', '#FFFBF5'], ['Pêssego', '#FFD9C2'], ['Céu', '#8EC5E8'], ['Azul', '#2D5DA8'], ['Grafite', '#1E2330']],
    bg: '#FFFBF5', tinta: '#1E2330', acento: '#2D5DA8', detalhe: '#F08A5D', titulo: "'Bricolage Grotesque',sans-serif", peso: 800, corpo: "'Inter',sans-serif",
    versiculo: ['De manhã, Senhor,', 'ouves a minha voz.'], ref: 'Salmo 5.3' },
];

const FONTES = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@500;600;700;800&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=DM+Sans:wght@500;700&family=Instrument+Serif:ital@0;1&family=Manrope:wght@500;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&display=swap';
const svg = (k, c, d, px) => `<svg viewBox="0 0 100 100" width="${px}" height="${px}">${SIMBOLOS[k].svg(c, d)}</svg>`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function pranchaSimbolos() {
  const ks = Object.keys(SIMBOLOS);
  return `<section style="width:1920px;height:1080px;background:#F6F2EA;padding:70px 90px;box-sizing:border-box;font-family:Inter">
    <div style="display:flex;justify-content:space-between;align-items:flex-end">
      <div><div style="font-size:18px;font-weight:800;letter-spacing:.24em;color:#A0683F">DEVOCIONAL BÍBLICO · EXPLORAÇÃO</div>
      <div style="font-family:Fraunces;font-weight:600;font-size:64px;color:#2A1D14;margin-top:10px">8 caminhos de símbolo</div></div>
      <div style="font-size:20px;color:#6B5A4C;max-width:520px;text-align:right;line-height:1.45">Todos desenhados do zero, em traço simples, para funcionar pequeno (foto de perfil) e grande (capa).</div></div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:30px;margin-top:70px">
      ${ks.map((k, i) => `<div style="background:#fff;border-radius:22px;padding:26px 26px 24px;box-shadow:0 10px 30px rgba(60,40,20,.07)">
        <div style="display:flex;align-items:center;gap:20px">
          <div style="width:150px;height:150px;border-radius:50%;background:#FBF4EA;display:flex;align-items:center;justify-content:center">${svg(k, '#3A2418', '#C0643B', 96)}</div>
          <div style="display:flex;flex-direction:column;gap:12px">
            <div style="width:62px;height:62px;border-radius:50%;background:#101A2E;display:flex;align-items:center;justify-content:center">${svg(k, '#FFF6E6', '#F2A93B', 40)}</div>
            <div style="width:62px;height:62px;border-radius:50%;background:#6B7A4F;display:flex;align-items:center;justify-content:center">${svg(k, '#F7F5EE', '#F7F5EE', 40)}</div></div></div>
        <div style="font-size:15px;font-weight:800;letter-spacing:.14em;color:#A0683F;margin-top:20px">${String(i + 1).padStart(2, '0')}</div>
        <div style="font-family:Fraunces;font-weight:600;font-size:30px;color:#2A1D14;margin-top:2px">${esc(SIMBOLOS[k].nome)}</div>
        <div style="font-size:17px;line-height:1.45;color:#6B5A4C;margin-top:6px">${esc(SIMBOLOS[k].ideia)}</div></div>`).join('')}
    </div></section>`;
}

function pranchaId(x, n) {
  const sub = x.escuro ? 'rgba(255,246,230,.72)' : 'rgba(0,0,0,.55)';
  const logo = (px, cor = x.tinta, col = false) => `<div style="display:flex;${col ? 'flex-direction:column;text-align:center;' : ''}align-items:center;gap:${px * .28}px">${svg(x.simbolo, cor, x.detalhe, px)}
    <div style="font-family:${x.titulo};font-weight:${x.peso};color:${cor};line-height:.95;font-size:${px * .42}px">Devocional<br><span style="color:${x.acento}${x.peso < 500 ? ';font-style:italic' : ''}">Bíblico</span></div></div>`;
  const vers = (px, cor) => `<div style="font-family:${x.titulo};font-weight:${x.peso};font-size:${px}px;line-height:1.08;color:${cor}">“${esc(x.versiculo[0])}<br><span style="color:${x.acento}${x.peso < 500 ? ';font-style:italic' : ''}">${esc(x.versiculo[1])}</span>”</div>`;
  return `<section style="width:1920px;height:1080px;background:${x.escuro ? '#0B1322' : '#F2EFE9'};padding:64px 80px;box-sizing:border-box;font-family:${x.corpo};display:grid;grid-template-columns:540px 1fr;gap:50px;align-items:center">
    <div style="display:flex;flex-direction:column;gap:30px">
      <div><div style="font-size:16px;font-weight:800;letter-spacing:.24em;color:${x.acento}">IDENTIDADE ${String(n).padStart(2, '0')}</div>
      <div style="font-family:${x.titulo};font-weight:${x.peso};font-size:76px;line-height:1;color:${x.escuro ? '#FFF6E6' : x.tinta};margin-top:8px">${esc(x.nome)}</div>
      <div style="font-size:21px;line-height:1.45;color:${x.escuro ? 'rgba(255,246,230,.75)' : 'rgba(0,0,0,.6)'};margin-top:12px">${esc(x.clima)}</div></div>
      <div style="background:${x.bg};border-radius:24px;padding:40px;display:flex;justify-content:center">${logo(120)}</div>
      <div style="display:flex;gap:12px">${x.cores.map(([nm, hx]) => `<div style="flex:1"><div style="height:92px;border-radius:14px;background:${hx};border:1px solid rgba(0,0,0,.08)"></div>
        <div style="font-size:15px;font-weight:700;color:${x.escuro ? '#FFF6E6' : '#2A2A2A'};margin-top:8px">${nm}</div><div style="font-size:13px;color:${x.escuro ? 'rgba(255,246,230,.6)' : '#777'}">${hx}</div></div>`).join('')}</div>
      <div style="display:flex;gap:30px;color:${x.escuro ? '#FFF6E6' : '#2A2A2A'}">
        <div><div style="font-family:${x.titulo};font-weight:${x.peso};font-size:54px;line-height:1">Aa</div><div style="font-size:15px;margin-top:6px">${x.fonte[0]} · títulos</div></div>
        <div><div style="font-family:${x.corpo};font-weight:700;font-size:54px;line-height:1">Aa</div><div style="font-size:15px;margin-top:6px">${x.fonte[1]} · textos</div></div></div>
    </div>
    <div style="display:grid;grid-template-columns:210px 520px 366px;gap:30px;align-items:start">
      <div style="display:flex;flex-direction:column;gap:22px;align-items:center">
        <div style="font-size:14px;font-weight:800;letter-spacing:.18em;color:${x.escuro ? '#9FB0D0' : '#888'}">FOTO DO GRUPO</div>
        <div style="width:200px;height:200px;border-radius:50%;background:${x.escuro ? x.bg : x.acento};display:flex;align-items:center;justify-content:center;box-shadow:0 14px 34px rgba(0,0,0,.18)">${svg(x.simbolo, x.escuro ? x.tinta : x.bg, x.escuro ? x.detalhe : x.bg, 130)}</div>
        <div style="width:110px;height:110px;border-radius:50%;background:${x.bg};display:flex;align-items:center;justify-content:center;border:1px solid rgba(0,0,0,.08)">${svg(x.simbolo, x.tinta, x.detalhe, 66)}</div>
        <div style="font-size:14px;line-height:1.4;color:${x.escuro ? '#9FB0D0' : '#888'};text-align:center">Versões para WhatsApp e Instagram, legíveis pequenas.</div>
      </div>
      <div><div style="font-size:14px;font-weight:800;letter-spacing:.18em;color:${x.escuro ? '#9FB0D0' : '#888'};margin-bottom:14px">POST · VERSÍCULO DO DIA</div>
        <div style="width:520px;height:650px;background:${x.bg};border-radius:18px;box-shadow:0 18px 44px rgba(0,0,0,.16);position:relative;overflow:hidden;padding:46px 42px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between">
          <div style="font-size:14px;font-weight:800;letter-spacing:.22em;color:${x.acento}">VERSÍCULO DO DIA</div>
          ${vers(x.vpx ? x.vpx * 1.14 : 50, x.tinta)}
          <div style="display:flex;justify-content:space-between;align-items:flex-end"><div style="font-size:16px;font-weight:700;color:${sub}">${esc(x.ref)}</div>${svg(x.simbolo, x.tinta, x.detalhe, 50)}</div></div></div>
      <div><div style="font-size:14px;font-weight:800;letter-spacing:.18em;color:${x.escuro ? '#9FB0D0' : '#888'};margin-bottom:14px">STORIES · LEITURA DE HOJE</div>
        <div style="width:366px;height:650px;background:${x.escuro ? x.bg : x.acento};border-radius:18px;box-shadow:0 18px 44px rgba(0,0,0,.16);padding:40px 28px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;text-align:center;gap:18px;color:${x.escuro ? x.tinta : x.bg}">
          ${svg(x.simbolo, x.escuro ? x.tinta : x.bg, x.escuro ? x.detalhe : x.bg, 64)}
          <div style="font-size:12px;font-weight:800;letter-spacing:.22em;opacity:.85">LEITURA DE HOJE</div>
          <div style="font-family:${x.titulo};font-weight:${x.peso};font-size:58px;line-height:1">Dia 1</div>
          <div style="background:${x.escuro ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.18)'};border-radius:14px;padding:16px 18px;width:100%;box-sizing:border-box;font-size:17px;font-weight:700;line-height:1.5">Gênesis 1 e 2<br>Salmo 1</div>
          <div style="margin-top:auto;font-size:13px;font-weight:700;opacity:.8">Comenta “li” quando terminar</div></div></div>
    </div></section>`;
}

const html = `<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>body{margin:0;font-variant-numeric:lining-nums}section{overflow:hidden}</style></head><body>
${pranchaSimbolos()}${IDS.map((x, i) => pranchaId(x, i + 1)).join('')}</body></html>`;
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'pranchas.html'), html);
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const b = await chromium.launch(launch);
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.goto('file://' + path.join(OUT, 'pranchas.html'), { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
const secs = await p.$$('section');
const nomes = ['01-simbolos', ...IDS.map((x, i) => `${String(i + 2).padStart(2, '0')}-${x.id}`)];
for (let i = 0; i < secs.length; i++) await secs[i].screenshot({ path: path.join(OUT, nomes[i] + '.png') });
await b.close();
console.log('✓', secs.length, 'pranchas em', OUT);
