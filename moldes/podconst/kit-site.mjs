// Kit visual da campanha do site e do Desafio Esquenta, na identidade do site/app do Podconst
// (não na identidade Bebas/magenta/amarelo dos posts do podcast). Mesmas cores e fonte do site:
// navy #061529, azul #086cf6, menta #06e8ce, dourado #ffc23d, fundo #f4f7fb, tinta #0a2844, Poppins.
// Os prints do site e do app ficam em fotos/ (fora do git): pc-*.jpg (computador, 1920 px de largura)
// e cel-*.jpg (celular, 1170 px de largura). Recrie com os scripts de captura descritos no README.

export const C = { navy: '#061529', navy2: '#0b2442', blue: '#086cf6', mint: '#06e8ce', gold: '#ffc23d', coral: '#ff6b5e', ink: '#0a2844', muted: '#5d7690', bg: '#f4f7fb', soft: '#eef4fb', line: '#dbe6f1' };

export const FONTES = `<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">`;

// Fundos: site (navy do topo do site), claro (seções do site e o app), azul (painel azul do app)
export const FUNDO = {
  site: `radial-gradient(1100px 800px at 90% 0%,#086cf650,transparent 62%),radial-gradient(900px 800px at 0% 100%,#06e8ce2e,transparent 60%),linear-gradient(180deg,#061529,#0b2442)`,
  claro: `radial-gradient(900px 700px at 100% 0%,#086cf61c,transparent 60%),radial-gradient(800px 700px at 0% 100%,#06e8ce22,transparent 60%),#f4f7fb`,
  azul: `radial-gradient(900px 700px at 100% 0%,#3fa1ff66,transparent 60%),radial-gradient(700px 600px at 0% 100%,#06e8ce40,transparent 60%),linear-gradient(140deg,#086cf6,#0a52cc 60%,#0a3f9e)`,
};
export const escuro = f => f !== 'claro';

export const kitCss = (F = '') => `
*{box-sizing:border-box;margin:0}
.k{font-family:Poppins,sans-serif;-webkit-font-smoothing:antialiased}
.k-grade{position:absolute;inset:0;background-image:linear-gradient(#ffffff0c 1px,transparent 1px),linear-gradient(90deg,#ffffff0c 1px,transparent 1px);background-size:72px 72px;-webkit-mask-image:radial-gradient(ellipse at 70% 20%,#000 20%,transparent 70%);mask-image:radial-gradient(ellipse at 70% 20%,#000 20%,transparent 70%)}
.claro .k-grade{background-image:linear-gradient(#0a284410 1px,transparent 1px),linear-gradient(90deg,#0a284410 1px,transparent 1px)}
.k-eye{display:inline-flex;align-items:center;gap:14px;font-weight:700;font-size:26px;letter-spacing:.16em;text-transform:uppercase;color:${C.mint}}
.claro .k-eye{color:${C.blue}}
.k-eye i{width:14px;height:14px;border-radius:50%;background:${C.mint};box-shadow:0 0 0 6px #06e8ce33}
.k-h{font-weight:800;letter-spacing:-.045em;line-height:1.02;color:#fff}
.claro .k-h{color:${C.ink}}
.k-h em{font-style:normal;color:#2ee6d6}
.claro .k-h em{color:${C.blue}}
.azul .k-h em{color:${C.mint}}
.k-p{font-weight:400;font-size:36px;line-height:1.45;color:#b9cbe3}
.claro .k-p{color:${C.muted}}.azul .k-p{color:#dce9ff}
.k-btn{display:inline-flex;align-items:center;gap:16px;background:${C.mint};color:${C.navy};font-weight:700;font-size:34px;padding:24px 38px;border-radius:20px;box-shadow:0 20px 40px -18px #06e8ceaa;white-space:nowrap}
.k-btn svg{width:30px;height:30px}
.k-pill{display:inline-flex;align-items:center;gap:12px;font-weight:600;font-size:26px;padding:12px 22px;border-radius:999px;background:#ffffff14;border:1px solid #ffffff2e;color:#e6efff;white-space:nowrap}
.claro .k-pill{background:#fff;border-color:${C.line};color:${C.ink};box-shadow:0 10px 24px -16px #0a284455}
.k-pill b{color:${C.mint};font-weight:700}.claro .k-pill b{color:${C.blue}}
.k-xp{display:inline-flex;align-items:center;gap:12px;background:#fff;color:${C.blue};font-weight:800;font-size:40px;padding:16px 28px;border-radius:999px;box-shadow:0 24px 50px -20px #061529aa;white-space:nowrap}
.k-xp svg{width:40px;height:40px}
.k-card{background:#fff;border-radius:30px;box-shadow:0 30px 70px -36px #0a284488;border:1px solid ${C.line};color:${C.ink}}
.site .k-card,.azul .k-card{border-color:transparent}
.k-glass{background:linear-gradient(180deg,#ffffff14,#ffffff08);border:1px solid #ffffff22;border-radius:30px;color:#e8eefa}
.k-nav{position:absolute;top:70px;left:80px;right:80px;display:flex;align-items:center;justify-content:space-between;z-index:30}
.k-nav img{height:76px}
.k-win{position:absolute;border-radius:26px;overflow:hidden;background:#fff;box-shadow:0 60px 120px -40px #020a18cc,0 0 0 1px #ffffff22}
.claro .k-win{box-shadow:0 60px 120px -50px #0a2844aa,0 0 0 1px ${C.line}}
.k-win .bar{height:58px;background:#f1f4f9;display:flex;align-items:center;gap:12px;padding:0 22px;border-bottom:1px solid #e3e9f1}
.k-win .bar i{width:16px;height:16px;border-radius:50%;display:block}
.k-win .bar span{margin-left:18px;flex:1;max-width:60%;height:34px;border-radius:10px;background:#fff;border:1px solid #e3e9f1;display:flex;align-items:center;gap:10px;padding:0 16px;font-size:19px;font-weight:500;color:#6b7f96}
.k-win .tela{position:relative;overflow:hidden}
.k-win .tela img{position:absolute;left:0;top:0;height:auto;display:block;max-width:none}
.k-fone .tela img{position:absolute;left:0;top:0;width:100%;height:auto;display:block}
.k-fone{position:absolute;background:#0b0f1c;border-radius:74px;padding:16px;box-shadow:0 60px 110px -40px #020a18dd,inset 0 0 0 3px #2b3450}
.k-fone .tela{position:relative;width:100%;height:100%;border-radius:60px;overflow:hidden;background:#fff}
.k-fone .ilha{position:absolute;top:32px;left:50%;width:32%;height:36px;margin-left:-16%;border-radius:20px;background:#0b0f1c;z-index:2}
.k-fig{position:absolute;filter:drop-shadow(0 30px 34px rgba(5,15,50,.4))}
.k-fig img{height:100%;width:auto;display:block}
.k-cmt{display:flex;align-items:center;gap:24px;background:#fff;color:#111;border-radius:999px;padding:20px 46px 20px 20px;box-shadow:0 30px 60px -20px #020a18aa}
.k-cmt .av{width:88px;height:88px;border-radius:50%;background:conic-gradient(from 200deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75);flex:none;position:relative}
.k-cmt .av::after{content:"";position:absolute;inset:6px;border-radius:50%;background:#e7edf7;border:4px solid #fff}
.k-cmt small{display:block;font-weight:600;font-size:26px;color:#7a8699}
.k-cmt b{font-size:58px;letter-spacing:.02em;font-weight:800;line-height:1.05;color:${C.ink}}
.k-num{font-weight:800;letter-spacing:-.04em;line-height:1}
.k-quote{padding:24px 32px}
.k-quote p{font-size:27px;line-height:1.45;color:#d4e1f2;font-weight:400}
.k-quote footer{display:flex;align-items:center;gap:16px;margin-top:16px;padding-top:14px;border-top:1px solid #ffffff1c}
.k-quote footer .av{width:56px;height:56px;border-radius:50%;flex:none;display:grid;place-items:center;font-weight:800;font-size:26px;color:${C.navy};background:conic-gradient(from 210deg,${C.gold},${C.coral},#d62976,${C.blue},${C.mint},${C.gold})}
.k-quote footer b{display:block;font-size:24px;color:#fff}.k-quote footer small{font-size:20px;color:#8fa6c2}
.k-passo{display:inline-grid;place-items:center;width:96px;height:96px;border-radius:28px;background:${C.mint};color:${C.navy};font-weight:800;font-size:44px;box-shadow:0 20px 40px -18px #06e8ceaa}
.k-check{display:flex;align-items:flex-start;gap:22px;font-size:34px;line-height:1.35;font-weight:500}
.k-check i{flex:none;width:48px;height:48px;border-radius:14px;background:#06e8ce26;color:${C.mint};display:grid;place-items:center;margin-top:2px}
.claro .k-check i{background:#086cf614;color:${C.blue}}
.site .k-check,.azul .k-check{color:#fff}
.k-check i svg{width:30px;height:30px}
${F}`;

// Ícones (traço, no estilo lucide do app)
const svg = (d, w = 2.4) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
export const ICO = {
  seta: svg('<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>'),
  setaDiag: svg('<path d="M7 17 17 7"/><path d="M8 7h9v9"/>'),
  faisca: svg('<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>', 2.6),
  check: svg('<path d="M20 6 9 17l-5-5"/>', 3),
  coracao: `<svg viewBox="0 0 24 24" fill="#ed4956"><path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3.3 5 6.8 5c2 0 3.4 1.1 4.2 2.4C11.8 6.1 13.2 5 15.2 5c3.5 0 5.6 3.6 4.3 6.8C19.5 16.4 12 21 12 21z"/></svg>`,
};

// Peças. "f" é o caminho até fotos/ a partir do HTML gerado.
export function pecas(f) {
  const foto = n => `${f}/${n}`;
  const imgR = (src, est, y0, y1, a, dur) => (y1 !== y0
    ? `<img src="${src}" alt="" class="rola" style="${est}--y0:-${y0}px;--y1:-${y1}px;--a:${a}s;--dur:${dur}s;transform:translateY(-${y0}px)">`
    : `<img src="${src}" alt="" style="${est}transform:translateY(-${y0}px)">`);
  return {
    foto,
    // Janela de navegador com print do computador (1920×1200). y em px da imagem original; z = zoom (mostra um
    // pedaço maior, sem distorcer); x0 = deslocamento horizontal em px da imagem. A rolagem e a altura são
    // limitadas ao tamanho do print, para nunca sobrar faixa vazia.
    win: (img, est, { w = 960, h = 600, y0 = 0, y1 = y0, a = 0, dur = 3, url = 'podconst · site', z = 1, x0 = 0, ih = 1200 } = {}) => {
      const k = (w * z) / 1920;
      h = Math.min(h, Math.floor(58 + ih * k));
      const max = Math.max(0, ih - (h - 58) / k);
      y0 = Math.min(y0, max); y1 = Math.min(y1, max);
      return `<div class="k-win" style="width:${w}px;${est}"><div class="bar"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span>${url}</span></div><div class="tela" style="height:${h - 58}px">${imgR(foto(img), `width:${w * z}px;left:-${Math.round(x0 * k)}px;`, Math.round(y0 * k), Math.round(y1 * k), a, dur)}</div></div>`;
    },
    // Celular com print do celular (1170×1992). A altura sai da proporção do print (sem faixa vazia), a não ser
    // que se passe h para mostrar só o topo de um print mais comprido.
    fone: (img, est, { w = 470, h, y0 = 0, y1 = y0, a = 0, dur = 3, ih = 1992 } = {}) => {
      const k = (w - 32) / 1170;
      const hMax = Math.round(ih * k + 32);
      h = Math.min(h || hMax, hMax);
      const max = Math.max(0, ih - (h - 32) / k);
      y0 = Math.min(y0, max); y1 = Math.min(y1, max);
      return `<div class="k-fone" style="width:${w}px;height:${h}px;${est}"><div class="ilha"></div><div class="tela">${imgR(foto(img), '', Math.round(y0 * k), Math.round(y1 * k), a, dur)}</div></div>`;
    },
    fig: (n, est) => `<div class="k-fig" style="${est}"><img src="${foto('fig-' + n + '.png')}" alt=""></div>`,
    nav: (fundo, direita = '') => `<div class="k-nav"><img src="${foto('logo-app.png')}" alt="Podconst">${direita}</div>`,
  };
}
export const EYE = t => `<div class="k-eye"><i></i>${t}</div>`;
export const BTN = t => `<div class="k-btn">${t}${ICO.seta}</div>`;
export const XP = t => `<div class="k-xp">${ICO.faisca}${t}</div>`;
export const PILL = t => `<div class="k-pill">${t}</div>`;
export const CHECK = t => `<div class="k-check"><i>${ICO.check}</i><span>${t}</span></div>`;
export const CMT = (palavra = 'DESAFIO') => `<div class="k-cmt"><div class="av"></div><div><small>você · agora</small><b>${palavra}</b></div><span style="width:46px;height:46px;margin-left:18px;display:block">${ICO.coracao}</span></div>`;

// Depoimentos reais (comentários no Instagram do @liberofilho; mesmos do site, seção Aprovados)
export const DEPO = {
  tigra: { arroba: 'dra.tigra', exame: 47, texto: 'Fui aprovada no exame 47 da OAB com 47 anos de idade! (…) Eu fui com eles em Constitucional na segunda fase.' },
  ezequias: { arroba: 'ezequiasrpacheco', exame: 46, texto: 'Eu com duas crianças em casa, estudava com muito esforço, trabalhando o dia inteiro (…) deu certo, passei com 9.30.' },
  marcos: { arroba: 'marcoslopes2701', exame: 47, texto: 'Venho de 8 reprovações de segunda fase na área de Penal. Passei pra Constitucional e, de primeira, (…) passei.' },
  bivi: { arroba: 'bivieiira', exame: 46, texto: 'Tenho ZERO experiência nessa parte mais processual e nunca fiz UMA PEÇA de constitucional na minha vida! (…) Obrigada aos dois e ao VDE por essa aprovação.' },
};
export const QUOTE = (d, est = '') => `<div class="k-glass k-quote" style="${est}"><p>“${d.texto}”</p><footer><span class="av">${d.arroba.replace(/^(dra\.|adv\.)/, '')[0].toUpperCase()}</span><span><b>@${d.arroba}</b><small>Aprovado(a) · ${d.exame}º Exame</small></span></footer></div>`;
