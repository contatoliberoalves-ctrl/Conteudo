// Desenha os grafismos animados de cada reel (Playwright, quadro a quadro, fundo transparente)
// e compõe sobre build/<id>/fundo.mp4 com build/<id>/audio.wav → saida/<id>.mp4
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node overlay.mjs <id> [--quadros 0,90,300]
import { createRequire } from 'module';
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const AQUI = path.dirname(fileURLToPath(import.meta.url));
const SRC = process.env.REELS_SRC || path.join(AQUI, 'src');
const id = process.argv[2];
const qi = process.argv.indexOf('--quadros');
const SO_QUADROS = qi > 0 ? process.argv[qi + 1].split(',').map(Number) : null;
const B = path.join(AQUI, 'build', id);
const plano = JSON.parse(fs.readFileSync(path.join(B, 'plano.json'), 'utf8'));
const logo = 'data:image/webp;base64,' + fs.readFileSync(path.join(SRC, 'img/fest-churrasco.webp')).toString('base64');

const HTML = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,400..900,100;1,9..144,400..900,100&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,800;9..40,900&display=swap" rel="stylesheet">
<style>
:root{--vi:#6D0F1E;--vi2:#560A17;--vi3:#3F0610;--ou:#E8CF95;--ou2:#C9A050;--cr:#FBF1F1;--amb:#F2AC3E}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px;background:transparent;overflow:hidden;font-family:'DM Sans',sans-serif;color:#fff}
.f{font-family:'Fraunces',serif;font-variation-settings:'SOFT' 100}
.abs{position:absolute}
#grad{inset:0;background:linear-gradient(180deg,rgba(20,3,6,.55) 0%,rgba(20,3,6,0) 22%,rgba(20,3,6,0) 50%,rgba(20,3,6,.6) 80%,rgba(20,3,6,.75) 100%)}
#escuro{inset:0;background:rgba(25,3,8,1);opacity:0}
#flash{inset:0;background:radial-gradient(circle at 50% 45%,rgba(255,236,190,.9),rgba(232,207,149,.0) 70%);opacity:0}
#pts{inset:0}
.pt{position:absolute;border-radius:50%;background:#FFE7B0;box-shadow:0 0 10px 2px rgba(255,214,140,.7)}
#marca{left:0;right:0;top:200px;display:flex;justify-content:center;align-items:center;gap:18px}
#marca .g{font-weight:800;font-size:44px;letter-spacing:-.02em;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.5)}
#marca i{font-style:normal;color:var(--ou);font-size:34px}
#marca img{width:66px;height:66px;border-radius:50%;box-shadow:0 0 0 3px var(--amb)}
#data{left:0;right:0;top:290px;display:flex;justify-content:center}
#data span{background:var(--ou);color:var(--vi3);font-weight:900;font-size:28px;letter-spacing:.14em;padding:12px 26px;border-radius:40px}
/* gancho */
#gancho{left:60px;right:120px;top:640px;text-align:left}
#gancho .gr{font-weight:900;line-height:.92;letter-spacing:-.03em;filter:drop-shadow(0 6px 22px rgba(0,0,0,.55))}
#gancho .gr span{display:inline-block;background:linear-gradient(180deg,#FFF3D6,#E8CF95 45%,#C9A050);-webkit-background-clip:text;background-clip:text;color:transparent;padding-bottom:.08em}
#gancho .sb{margin-top:34px;display:inline-block;font-weight:900;font-size:52px;text-transform:uppercase;letter-spacing:.06em;padding:14px 26px;background:var(--vi);color:#fff;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.4)}
/* título */
#titulo{left:70px;right:130px;top:420px}
#titulo .ap{font-weight:800;font-size:30px;letter-spacing:.32em;color:var(--ou);text-shadow:0 2px 10px rgba(0,0,0,.6)}
#titulo .t1{font-weight:900;font-size:186px;line-height:.9;letter-spacing:-.04em;margin-top:18px;text-shadow:0 8px 30px rgba(0,0,0,.5)}
#titulo .t2{font-style:italic;font-weight:600;font-size:150px;line-height:.95;color:var(--ou);text-shadow:0 8px 30px rgba(0,0,0,.5)}
#titulo .chips{display:flex;gap:14px;margin-top:34px;flex-wrap:wrap}
#titulo .chips b{background:var(--vi);font-size:34px;font-weight:900;letter-spacing:.06em;padding:14px 24px;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.35)}
#titulo .chips b.o{background:var(--ou);color:var(--vi3)}
/* sabores */
#sabores{left:60px;right:120px;top:400px;background:rgba(63,6,16,.86);border-radius:36px;padding:40px 36px 36px;box-shadow:0 20px 60px rgba(0,0,0,.45);border:2px solid rgba(232,207,149,.35)}
#sabores h3{font-weight:900;font-size:76px;letter-spacing:-.02em;line-height:1}
#sabores h3 em{color:var(--ou)}
#sabores .grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:28px}
#sabores .c{position:relative;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.14);border-radius:18px;padding:20px 18px;font-weight:800;font-size:33px;line-height:1.1}
#sabores .c.n{background:var(--ou);color:var(--vi3);border-color:var(--ou)}
#sabores .c.n:after{content:'NOVO';position:absolute;top:-16px;right:12px;background:#fff;color:var(--vi);font-size:20px;font-weight:900;letter-spacing:.12em;padding:5px 12px;border-radius:20px}
/* preço */
#preco{left:0;right:60px;top:470px;display:flex;flex-direction:column;align-items:center}
#preco .tag{background:var(--cr);color:var(--vi);border-radius:44px;padding:40px 70px 46px;text-align:center;box-shadow:0 24px 70px rgba(0,0,0,.5);border:6px solid var(--ou)}
#preco .tag small{display:block;font-weight:900;font-size:34px;letter-spacing:.24em;color:var(--vi2)}
#preco .tag .v{font-weight:900;font-size:230px;line-height:.9;letter-spacing:-.05em}
#preco .tag .v sup{font-size:80px;vertical-align:top;position:relative;top:34px;margin-right:8px;letter-spacing:0}
#preco .tag .q{font-weight:700;font-size:34px;color:var(--vi2);margin-top:6px}
#preco .t2{margin-top:-14px;transform:rotate(-4deg);background:var(--vi);border:4px solid var(--ou);border-radius:22px;padding:18px 30px;font-weight:800;font-size:38px;box-shadow:0 14px 40px rgba(0,0,0,.45)}
#preco .t2 b{color:var(--ou);font-weight:900}
#preco .t3{margin-top:30px;background:rgba(63,6,16,.85);padding:12px 24px;border-radius:40px;font-weight:900;font-size:32px;letter-spacing:.12em;text-transform:uppercase;text-shadow:0 2px 12px rgba(0,0,0,.7)}
/* local */
#local{left:60px;right:120px;top:880px;background:var(--cr);color:var(--vi3);border-radius:36px;padding:34px;box-shadow:0 24px 70px rgba(0,0,0,.5)}
#local .top{display:flex;gap:24px;align-items:center}
#local img{width:130px;height:130px;border-radius:50%;box-shadow:0 0 0 5px var(--amb);flex:none}
#local .k{font-weight:900;font-size:24px;letter-spacing:.24em;color:var(--vi)}
#local h4{font-weight:900;font-size:56px;line-height:1;letter-spacing:-.02em;margin-top:6px}
#local .end{margin-top:26px;padding-top:24px;border-top:2px dashed rgba(109,15,30,.3);font-size:34px;font-weight:700;line-height:1.3;display:flex;gap:16px}
#local .end svg{flex:none;margin-top:4px}
#local .qd{margin-top:18px;display:inline-block;background:var(--vi);color:#fff;font-weight:900;font-size:30px;letter-spacing:.08em;padding:12px 22px;border-radius:12px}
/* sensorial */
#sens{left:60px;right:120px;top:1150px}
#sens p{font-style:italic;font-weight:600;font-size:118px;line-height:.95;text-shadow:0 8px 30px rgba(0,0,0,.6)}
#sens p b{font-weight:900;color:var(--ou);font-style:italic}
/* cta */
#cta{inset:0;background:linear-gradient(170deg,#7a1424 0%,var(--vi2) 50%,var(--vi3) 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 70px 120px}
#cta>*{zoom:1.14}
#cta .k{font-weight:900;font-size:30px;letter-spacing:.3em;color:var(--ou)}
#cta h2{font-weight:900;font-size:136px;line-height:.92;letter-spacing:-.035em;margin-top:22px}
#cta h2 em{color:var(--ou)}
#cta .cup{margin-top:46px;position:relative;background:var(--ou);color:var(--vi3);border-radius:22px;padding:30px 50px;display:flex;align-items:center;gap:26px}
#cta .cup:before,#cta .cup:after{content:'';position:absolute;top:50%;width:44px;height:44px;margin-top:-22px;border-radius:50%;background:var(--vi2)}
#cta .cup:before{left:-22px}#cta .cup:after{right:-22px}
#cta .cup .pc{font-weight:900;font-size:64px;line-height:1;letter-spacing:-.02em}
#cta .cup .tx{text-align:left;font-weight:800;font-size:28px;line-height:1.2;border-left:3px dashed rgba(63,6,16,.4);padding-left:24px}
#cta .bt{margin-top:52px;background:#25D366;color:#fff;font-weight:900;font-size:40px;letter-spacing:.03em;padding:28px 46px;border-radius:70px;display:flex;align-items:center;gap:18px;box-shadow:0 16px 40px rgba(0,0,0,.35)}
#cta .rod{margin-top:50px;font-weight:700;font-size:30px;line-height:1.45;color:rgba(255,255,255,.88)}
#cta .rod b{color:#fff}
#cta .ass{margin-top:34px;display:flex;align-items:center;gap:16px}
#cta .ass .g{font-weight:800;font-size:46px}
#cta .ass i{font-style:normal;color:var(--ou);font-size:34px}
#cta .ass img{width:74px;height:74px;border-radius:50%;box-shadow:0 0 0 3px var(--amb)}
/* legenda */
#leg{left:70px;right:140px;top:1290px;height:260px;display:flex;align-items:center;justify-content:center;text-align:center}
#leg div{font-weight:900;font-size:78px;line-height:1.02;text-transform:uppercase;letter-spacing:-.01em;-webkit-text-stroke:3px rgba(0,0,0,.9);paint-order:stroke fill;text-shadow:0 6px 0 rgba(0,0,0,.55),0 0 30px rgba(0,0,0,.5)}
#leg span{display:inline-block;margin:0 .12em}
#leg span.on{color:var(--ou)}
</style></head><body>
<div id="grad" class="abs"></div><div id="escuro" class="abs"></div><div id="flash" class="abs"></div>
<div id="pts" class="abs"></div>
<div id="marca" class="abs"><span class="g f">Gran Dooces</span><i class="f">×</i><img src="${logo}"></div>
<div id="data" class="abs"><span>QUINTA · 17/12 · 14H</span></div>
<div id="gancho" class="abs"><div class="gr f"></div><div class="sb"></div></div>
<div id="titulo" class="abs"><div class="ap">GRAN DOOCES APRESENTA</div><div class="t1 f">Festival</div><div class="t2 f">de Fatias</div>
 <div class="chips"><b class="o">QUINTA · 17/12</b><b>A PARTIR DAS 14H</b></div></div>
<div id="sabores" class="abs"><h3 class="f"><em>8</em> sabores</h3><div class="grid">
 <div class="c">Chocolate Nobre</div><div class="c">Ninho</div><div class="c">Kinder</div><div class="c">Ninho com Nutella</div>
 <div class="c">Pistache</div><div class="c">Dubai</div><div class="c n">Kinder Bueno</div><div class="c n">Ninho com Morango</div></div></div>
<div id="preco" class="abs"><div class="tag"><small>A FATIA</small><div class="v f"><sup>R$</sup>25</div><div class="q">com qualquer recheio</div></div>
 <div class="t2">Pistache ou Dubai <b>R$ 29</b></div><div class="t3">8 sabores · 2 novidades</div></div>
<div id="local" class="abs"><div class="top"><img src="${logo}"><div><div class="k">NO</div><h4 class="f">Churrasco Grego do Thiago</h4></div></div>
 <div class="end"><svg width="34" height="44" viewBox="0 0 24 32"><path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20C24 5.4 18.6 0 12 0zm0 17a5 5 0 110-10 5 5 0 010 10z" fill="#6D0F1E"/></svg>
 <div>Av. da Integração, 1 · Vila Eduardo<br>Petrolina</div></div><div class="qd">QUINTA 17/12 · A PARTIR DAS 14H</div></div>
<div id="sens" class="abs"><p class="f">do miolo<br>até a <b>borda.</b></p></div>
<div id="cta" class="abs"><div class="k">FESTIVAL DE FATIAS</div><h2 class="f">Entre no grupo e <em>ganhe seu cupom</em></h2>
 <div class="cup"><div class="pc f">CUPOM</div><div class="tx">de desconto<br>só pra quem está<br>no grupo do WhatsApp</div></div>
 <div class="bt"><svg width="46" height="46" viewBox="0 0 24 24"><path fill="#fff" d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.6-.3z"/></svg>ENTRAR NO GRUPO</div>
 <div class="rod"><b>Quinta 17/12 · a partir das 14h</b><br>Churrasco Grego do Thiago<br>Av. da Integração, 1 · Vila Eduardo · Petrolina</div>
 <div class="ass"><span class="g f">Gran Dooces</span><i class="f">×</i><img src="${logo}"></div></div>
<div id="leg" class="abs"><div></div></div>
<script>
const P = ${JSON.stringify(plano)};
const $ = s => document.querySelector(s);
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const eo = x => 1 - Math.pow(1 - cl(x), 3);
const back = x => { x = cl(x); const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
// partículas douradas
const PTS = []; let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
for (let i = 0; i < 46; i++) { const d = document.createElement('div'); d.className = 'pt'; $('#pts').appendChild(d);
  PTS.push({ d, x: rnd() * 1080, y: rnd() * 1920, r: 3 + rnd() * 6, v: 20 + rnd() * 50, f: rnd() * 6, w: 1 + rnd() * 2 }); }
// legendas: blocos de até 3 palavras
const BLOCOS = [];
P.cenas.forEach((c, ci) => { if (c.legenda === false || c.tipo === 'cta' || c.tipo === 'sensorial') return;
  let cur = null; const fecha = () => { if (cur) BLOCOS.push(cur); cur = null; };
  c.palavras.forEach((p, i) => { const prev = c.palavras[i - 1];
    const quebra = !cur || cur.ws.length >= 3 || cur.ws.map(w => w.t).join(' ').length + p.t.length > 15 || (prev && p.ini - (prev.ini + prev.dur) > .3);
    if (quebra) { fecha(); cur = { ini: p.ini, ws: [] }; } cur.ws.push(p); });
  fecha(); });
BLOCOS.forEach((b, i) => { const ult = b.ws[b.ws.length - 1]; const prox = BLOCOS[i + 1];
  b.fim = Math.min(prox ? prox.ini : 1e9, ult.ini + ult.dur + .35); });
let blocoAtual = -1;
function cena(t) { for (let i = P.cenas.length - 1; i >= 0; i--) if (t >= P.cenas[i].ini) return i; return 0; }
function show(el, on, op = 1) { el.style.display = on ? '' : 'none'; if (on) el.style.opacity = op; }
function prep(c) { // textos variáveis do gancho
  if (c.tipo === 'gancho') { const g = $('#gancho .gr'); const n = c.grande.length;
    g.style.fontSize = (n > 16 ? 150 : n > 11 ? 176 : 210) + 'px';
    g.innerHTML = c.grande.split(' ').map(w => '<span>' + w + '</span>').join(' ');
    $('#gancho .sb').textContent = c.sub; }
}
let ultimaCena = -1;
window.render = function (t) {
  const ci = cena(t), c = P.cenas[ci], lt = t - c.ini, fim = c.dur - lt;
  if (ci !== ultimaCena) { prep(c); ultimaCena = ci; }
  const tipo = c.tipo;
  PTS.forEach(p => { const y = (p.y + p.v * t) % 1960 - 20; const x = p.x + Math.sin(t * p.w + p.f) * 18;
    p.d.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + p.r + 'px;height:' + p.r + 'px;opacity:' + (0.25 + 0.5 * (0.5 + 0.5 * Math.sin(t * 3 + p.f)) ) * (tipo === 'cta' ? 1 : .8); });
  $('#flash').style.opacity = ci > 0 ? Math.max(0, .55 - lt * 3) : Math.max(0, .5 - t * 2);
  $('#escuro').style.opacity = tipo === 'gancho' ? .38 : tipo === 'sensorial' ? .15 : tipo === 'titulo' ? .3 : tipo === 'sabores' || tipo === 'local' || tipo === 'preco' ? .22 : .1;
  const sai = cl(fim / .18); // saída rápida no fim da cena
  // marca e data
  show($('#marca'), tipo !== 'cta', eo(t / .5));
  show($('#data'), !['cta', 'titulo', 'gancho'].includes(tipo) && tipo !== 'local', 1);
  // gancho
  show($('#gancho'), tipo === 'gancho', sai);
  if (tipo === 'gancho') { $('#gancho .gr').querySelectorAll('span').forEach((s, i) => { const k = back((lt - i * .12) / .45);
      s.style.transform = 'translateY(' + (1 - cl(k)) * 60 + 'px) scale(' + (0.6 + 0.4 * k) + ')'; s.style.opacity = cl((lt - i * .12) / .2); });
    const k = back((lt - .5) / .4); $('#gancho .sb').style.transform = 'translateX(' + (1 - k) * -80 + 'px) rotate(-2deg)'; $('#gancho .sb').style.opacity = cl((lt - .5) / .2); }
  // título
  show($('#titulo'), tipo === 'titulo', sai);
  if (tipo === 'titulo') { const a = [['.ap', 0], ['.t1', .1], ['.t2', .25], ['.chips', .5]];
    a.forEach(([s, d]) => { const k = back((lt - d) / .5); const e = $('#titulo ' + s); e.style.opacity = cl((lt - d) / .2); e.style.transform = 'translateY(' + (1 - k) * 70 + 'px)'; }); }
  // sabores
  show($('#sabores'), tipo === 'sabores', sai);
  if (tipo === 'sabores') { const k = back(lt / .45); $('#sabores').style.transform = 'scale(' + (0.85 + .15 * k) + ')';
    $('#sabores').querySelectorAll('.c').forEach((e, i) => { const d = .3 + i * .17 + (e.classList.contains('n') ? .25 : 0); const kk = back((lt - d) / .4);
      e.style.opacity = cl((lt - d) / .15); e.style.transform = 'scale(' + (0.5 + .5 * kk) + ')'; }); }
  // preço
  show($('#preco'), tipo === 'preco', sai);
  if (tipo === 'preco') { const k = back(lt / .5); $('#preco .tag').style.transform = 'scale(' + (0.4 + .6 * k) + ') rotate(' + (1 - k) * -8 + 'deg)';
    const k2 = back((lt - .7) / .45); $('#preco .t2').style.transform = 'rotate(-4deg) scale(' + (0.3 + .7 * k2) + ')'; $('#preco .t2').style.opacity = cl((lt - .7) / .15);
    $('#preco .t3').style.opacity = cl((lt - 1.1) / .3); }
  // local
  show($('#local'), tipo === 'local', sai);
  if (tipo === 'local') { const k = back(lt / .55); $('#local').style.transform = 'translateY(' + (1 - k) * 300 + 'px)'; $('#local').style.opacity = cl(lt / .2);
    $('#local .end svg').style.transform = 'translateY(' + -Math.abs(Math.sin(lt * 5)) * 8 * Math.max(0, 1 - lt / 2.5) + 'px)'; }
  // sensorial
  show($('#sens'), tipo === 'sensorial', sai);
  if (tipo === 'sensorial') { const k = back((lt - .1) / .6); $('#sens').style.transform = 'translateX(' + (1 - k) * -120 + 'px)'; $('#sens').style.opacity = cl(lt / .3); }
  // cta
  show($('#cta'), tipo === 'cta', 1);
  if (tipo === 'cta') { const k = eo(lt / .45); $('#cta').style.clipPath = 'circle(' + k * 150 + '% at 50% 100%)';
    [['.k', .25], ['h2', .35], ['.cup', .7], ['.bt', 1.0], ['.rod', 1.3], ['.ass', 1.5]].forEach(([s, d]) => { const kk = back((lt - d) / .45); const e = $('#cta ' + s);
      e.style.opacity = cl((lt - d) / .2); e.style.transform = 'translateY(' + (1 - kk) * 50 + 'px)' + (s === '.bt' && lt > 1.6 ? ' scale(' + (1 + .045 * Math.sin((lt - 1.6) * 6)) + ')' : '') + (s === '.cup' ? ' rotate(-2deg)' : ''); }); }
  // legenda
  let bi = -1; for (let i = 0; i < BLOCOS.length; i++) if (t >= BLOCOS[i].ini && t < BLOCOS[i].fim) bi = i;
  const L = $('#leg div'); if (bi < 0) { L.style.display = 'none'; } else { L.style.display = '';
    const b = BLOCOS[bi]; if (bi !== blocoAtual) { L.innerHTML = b.ws.map(w => '<span>' + w.t + '</span>').join(' '); blocoAtual = bi; }
    const sp = L.querySelectorAll('span'); b.ws.forEach((w, i) => sp[i].classList.toggle('on', t >= w.ini));
    const k = back((t - b.ini) / .18); L.style.transform = 'scale(' + (0.8 + .2 * k) + ')'; }
};
</script></body></html>`;

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
await page.setContent(HTML, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const ok = await page.evaluate(() => document.fonts.check('900 40px Fraunces') && document.fonts.check('900 40px "DM Sans"'));
if (!ok) console.warn('⚠ fontes do Google não carregaram (use RENDER_PROXY)');

const N = Math.round(plano.total * plano.fps);
if (SO_QUADROS) { // prévia: quadros compostos sobre o fundo
  const dir = path.join(B, 'previa'); fs.mkdirSync(dir, { recursive: true });
  for (const q of SO_QUADROS) {
    await page.evaluate(t => window.render(t), q / plano.fps);
    const png = path.join(dir, `ov-${q}.png`);
    await page.screenshot({ path: png, omitBackground: true });
    await new Promise((r, j) => spawn('ffmpeg', ['-v', 'error', '-y', '-ss', String(q / plano.fps), '-i', path.join(B, 'fundo.mp4'), '-i', png,
      '-filter_complex', 'overlay', '-frames:v', '1', path.join(dir, `q-${q}.jpg`)]).on('close', c => c ? j(c) : r()));
  }
  await browser.close(); process.exit(0);
}
fs.mkdirSync(path.join(AQUI, 'saida'), { recursive: true });
const out = path.join(AQUI, 'saida', `${id}.mp4`);
const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-i', path.join(B, 'fundo.mp4'), '-f', 'image2pipe', '-framerate', String(plano.fps), '-i', '-',
  '-i', path.join(B, 'audio.wav'), '-filter_complex', '[0][1]overlay=format=auto,format=yuv420p[v]', '-map', '[v]', '-map', '2:a',
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-profile:v', 'high', '-r', String(plano.fps),
  '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', out], { stdio: ['pipe', 'inherit', 'inherit'] });
const t0 = Date.now();
for (let q = 0; q < N; q++) {
  await page.evaluate(t => window.render(t), q / plano.fps);
  const buf = await page.screenshot({ omitBackground: true });
  if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  if (q % 150 === 0) console.log(id, q, '/', N, ((Date.now() - t0) / 1000).toFixed(0) + 's');
}
ff.stdin.end();
await new Promise(r => ff.on('close', r));
await browser.close();
console.log('✓', out);
