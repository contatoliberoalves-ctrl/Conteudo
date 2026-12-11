// Vídeos "Cartório explica": imagem filmada ao fundo (banco gratuito, em broll/, fora do git), cortes a cada frase,
// legenda grande palavra por palavra sincronizada com a narração e passos numerados. Tema: cartório útil para
// qualquer pessoa, com gancho de mito ou surpresa. Substitui os vídeos só de tipografia e de print parado.
//
// Como funciona: cada cena tem uma fala (ElevenLabs, com o tempo de cada letra) e um trecho de vídeo. A legenda
// é desenhada quadro a quadro numa camada transparente (Chromium) e o ffmpeg junta fundo, camada e voz.
// Uso: node videos-broll.mjs [id,id]   → saida/videos/<id>.mp4
//      PREVIA=1 node videos-broll.mjs id → só 6 quadros soltos em saida/videos/<id>-previa.jpg
// Nuvem: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node videos-broll.mjs
// Clipes: baixe de https://assets.mixkit.co/videos/<nº>/<nº>-720.mp4 para broll/<nº>.mp4 (licença gratuita da Mixkit).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, 'package.json'))('playwright');

const W = 1080, H = 1920, FPS = 30;
const VOZ = process.env.ENAC_VOZ || 'Paulo Radames';
const PERFIL = '@enacemdados';
const LIMA = '#C6FF3D', AMARELO = '#FFE600';

// cena: fala (o que o locutor diz; números em algarismos), clip (nº do arquivo em broll/), ss (segundo inicial),
// cx (0 a 1, onde cortar na horizontal; padrão .5), passo (número do passo), fonte (base legal no rodapé),
// forte (palavras que ficam em lima na legenda)
// Público: quem estuda para concurso de cartório (não o cidadão). Os vídeos "Mito de cartório", "Registro civil"
// e "Registro de imóveis", mais abaixo, foram reprovados por parecerem post institucional de cartório.
const VIDEOS = {
  'pegadinhas-de-cartorio': { tema: 'Concurso de cartório', rotulo: 'pegadinha', cenas: [
    { fala: '3 pegadinhas que derrubam quem estuda pra cartório.', clip: '50111', ss: 1, forte: ['pegadinhas'] },
    { fala: 'Uma: título prescrito pode ser protestado? O tabelião não analisa prescrição.', clip: '38512', ss: 1, passo: 1, fonte: 'Lei 9.492/97, art. 9º', forte: ['não'] },
    { fala: 'Duas: a dúvida registral faz coisa julgada? Não. Ela é administrativa.', clip: '24632', ss: 1, passo: 2, fonte: 'Lei 6.015/73, art. 204', forte: ['Não', 'administrativa'] },
    { fala: 'Três: ata de usucapião, qualquer tabelião lavra? Só o do município do imóvel.', clip: '30461', ss: 1, passo: 3, fonte: 'Código Nacional de Normas, art. 402', forte: ['Só', 'município'] },
    { fala: 'As três caíram na última prova da FGV.', clip: '34170', ss: 2, forte: ['caíram'] },
    { fala: 'Salva e manda pra quem estuda com você.', clip: '4761', ss: 2, forte: ['Salva'], fim: true },
  ] },
  'prova-oral-nao-elimina': { tema: 'Concurso de cartório', cenas: [
    { fala: 'O concurso de cartório mudou. E a prova oral não elimina mais ninguém.', clip: '46533', ss: 3, forte: ['não', 'elimina'] },
    { fala: 'Pela nova regra do CNJ, a oral só classifica.', clip: '23115', ss: 2, fonte: 'Nova resolução do CNJ, ago/2026', forte: ['classifica'] },
    { fala: 'A discursiva passa a pesar mais na nota final.', clip: '34170', ss: 5, forte: ['discursiva'] },
    { fala: 'Os títulos pesam menos.', clip: '24632', ss: 3, forte: ['menos'] },
    { fala: 'E o concurso inteiro tem prazo: 365 dias.', clip: '50111', ss: 3, forte: ['365'] },
    { fala: 'Ou seja: seu plano de estudo precisa de mais discursiva.', clip: '4761', ss: 5, forte: ['discursiva'] },
    { fala: 'Manda pra quem tem pavor de prova oral.', clip: '23222', ss: 2, forte: ['pavor'], fim: true },
  ] },
  'por-onde-comecar-cartorio': { tema: 'Concurso de cartório', rotulo: 'comece por', cenas: [
    { fala: 'Vai começar a estudar pra cartório? Não comece pelo Código Civil.', clip: '48607', ss: 1, forte: ['Não'] },
    { fala: '60% da prova do ENAC é uma matéria só: Notarial e Registral.', clip: '50111', ss: 6, fonte: 'Edital do ENAC 2026.2', forte: ['60%'] },
    { fala: 'Então comece por aqui. Um: Lei 8.935, a lei dos cartórios.', clip: '34170', ss: 8, passo: 1, forte: ['8.935,'] },
    { fala: 'Dois: Lei 6.015, a de registros públicos.', clip: '24632', ss: 5, passo: 2, forte: ['6.015,'] },
    { fala: 'Três: Lei 9.492, a do protesto.', clip: '38512', ss: 4, passo: 3, forte: ['9.492,'] },
    { fala: 'E quatro: o Código Nacional de Normas do CNJ.', clip: '4761', ss: 8, passo: 4, forte: ['Código', 'Nacional'] },
    { fala: 'Salva essa ordem e manda pra quem tá começando.', clip: '50128', ss: 2, forte: ['Salva'], fim: true },
  ] },
  'cartorio-nao-e-heranca': { tema: 'Mito de cartório', cenas: [
    { fala: 'Cartório não passa de pai pra filho.', clip: '7761', ss: 6, forte: ['não'] },
    { fala: 'Desde 1988, só existe um jeito de virar dono: concurso público.', clip: '14734', ss: 2, fonte: 'Constituição, art. 236, § 3º', forte: ['concurso', 'público'] },
    { fala: 'Primeiro: diploma de Direito.', clip: '50128', ss: 1, passo: 1, forte: ['Direito'] },
    { fala: 'Depois: passar no ENAC, o exame nacional dos cartórios.', clip: '50112', ss: 1, passo: 2, forte: ['ENAC'] },
    { fala: 'E então encarar o concurso do Tribunal de Justiça do seu estado.', clip: '23112', ss: 3, passo: 3, forte: ['Tribunal'] },
    { fala: 'Passou? Você escolhe o cartório pela ordem de classificação.', clip: '24047', ss: 2, forte: ['escolhe'] },
    { fala: 'Manda pra quem ainda acha que cartório é herança.', clip: '6042', ss: 4, forte: ['herança'], fim: true },
  ] },
  'mudar-de-nome-sem-juiz': { tema: 'Registro civil', cenas: [
    { fala: 'Você pode mudar de nome sem juiz e sem explicar o motivo.', clip: '49952', ss: .5, forte: ['sem', 'juiz'] },
    { fala: 'Está na lei desde 2022.', clip: '48385', ss: 2, fonte: 'Lei 6.015/73, art. 56', forte: ['lei'] },
    { fala: 'Tem que ser maior de 18 anos.', clip: '4661', ss: 1, passo: 1, forte: ['18'] },
    { fala: 'Você vai ao cartório de registro civil e pede pessoalmente.', clip: '46533', ss: 3, passo: 2, forte: ['registro', 'civil'] },
    { fala: 'Só vale uma vez. Pra desfazer, aí sim, só com juiz.', clip: '38512', ss: 1, passo: 3, forte: ['uma', 'vez'] },
    { fala: 'E o sobrenome da família? Também dá pra incluir direto no cartório.', clip: '7761', ss: 14, fonte: 'Lei 6.015/73, art. 57', forte: ['sobrenome'] },
    { fala: 'Salva e manda pra quem odeia o próprio nome.', clip: '27691', ss: 3, forte: ['nome'], fim: true },
  ] },
  'so-contrato-nao-e-dono': { tema: 'Registro de imóveis', cenas: [
    { fala: 'Comprou um imóvel e só tem o contrato? Você ainda não é o dono.', clip: '36136', ss: 1, forte: ['não', 'dono'] },
    { fala: 'Pela lei, dono é quem está no registro de imóveis.', clip: '30461', ss: 1, fonte: 'Código Civil, art. 1.245', forte: ['registro'] },
    { fala: 'Enquanto não registra, o imóvel continua no nome de quem vendeu.', clip: '12877', ss: 1, forte: ['vendeu'] },
    { fala: 'E aí você corre risco: dívida do vendedor, ou venda pra outra pessoa.', clip: '5717', ss: 2, forte: ['risco'] },
    { fala: 'O caminho certo tem 2 passos. Um: escritura no tabelionato de notas.', clip: '23115', ss: 2, passo: 1, forte: ['escritura'] },
    { fala: 'Dois: registro na matrícula, no cartório de imóveis.', clip: '34096', ss: 3, passo: 2, forte: ['matrícula'] },
    { fala: 'Manda pra quem comprou casa e guardou o contrato na gaveta.', clip: '15064', ss: 1, forte: ['gaveta'], fim: true },
  ] },
};

// ---------- narração com o tempo de cada palavra ----------
const dirVoz = path.join(root, 'build', 'voz-tempo');
const curl = (args) => execFileSync('curl', ['-sS', '-f', ...args], { maxBuffer: 1 << 27 });
let vozId;
function idDaVoz() {
  if (vozId) return vozId;
  const vs = JSON.parse(curl(['https://api.elevenlabs.io/v1/voices'])).voices.filter(v => v.name === VOZ);
  if (!vs.length) throw new Error('voz não encontrada: ' + VOZ);
  return vozId = (vs.find(v => v.category === 'professional') || vs[0]).voice_id;
}
function narrar(texto) {
  const base = path.join(dirVoz, crypto.createHash('sha1').update(VOZ + '|' + texto).digest('hex').slice(0, 16));
  if (!fs.existsSync(base + '.json')) {
    fs.mkdirSync(dirVoz, { recursive: true });
    const r = JSON.parse(curl(['-X', 'POST', `https://api.elevenlabs.io/v1/text-to-speech/${idDaVoz()}/with-timestamps?output_format=mp3_44100_128`, '-H', 'Content-Type: application/json',
      '-d', JSON.stringify({ text: texto, model_id: 'eleven_multilingual_v2', voice_settings: { stability: .4, similarity_boost: .8, style: .25, speed: 1.1 } })]));
    fs.writeFileSync(base + '.mp3', Buffer.from(r.audio_base64, 'base64'));
    fs.writeFileSync(base + '.json', JSON.stringify(r.alignment));
  }
  const al = JSON.parse(fs.readFileSync(base + '.json', 'utf8'));
  const dur = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', base + '.mp3']).toString());
  // letras → palavras com início e fim
  const palavras = []; let w = null;
  al.characters.forEach((c, i) => {
    if (/\s/.test(c)) { w = null; return; }
    if (!w) { w = { t: '', ini: al.character_start_times_seconds[i], fim: 0 }; palavras.push(w); }
    w.t += c; w.fim = al.character_end_times_seconds[i];
  });
  return { mp3: base + '.mp3', dur, palavras };
}
// junta as palavras em blocos curtos (até 3 palavras ou 17 letras; quebra depois de pontuação)
function blocos(palavras) {
  const out = []; let b = [];
  const fecha = () => { if (b.length) { out.push(b); b = []; } };
  for (const p of palavras) {
    const letras = b.reduce((a, x) => a + x.t.length, 0) + p.t.length;
    if (b.length && (b.length >= 3 || letras > 17)) fecha();
    b.push(p);
    if (/[.?!:,;]$/.test(p.t)) fecha();
  }
  fecha();
  return out;
}

function montar(v) {
  let t = 0;
  const cenas = v.cenas.map(c => {
    const n = narrar(c.fala), dur = n.dur + .16, ini = t; t += dur;
    const forte = (c.forte || []).map(x => x.toLowerCase());
    const bl = blocos(n.palavras).map(b => ({ ini: ini + b[0].ini, pal: b.map(p => ({ t: p.t, ini: ini + p.ini, forte: forte.map(x => x.replace(/[^\p{L}\p{N}]/gu, '')).includes(p.t.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')) })) }));
    return { ...c, ini, dur, mp3: n.mp3, blocos: bl };
  });
  return { cenas, total: t };
}

const pagina = (v, m) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@700;800;900&family=IBM+Plex+Mono:wght@600&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0}html,body{background:transparent}
.q{position:relative;width:${W}px;height:${H}px;overflow:hidden;font-family:Inter,sans-serif;color:#fff}
.sombra{position:absolute;left:0;right:0;top:0;bottom:0;background:linear-gradient(#000a 0%,#0000 22%,#0000 40%,#000b 62%,#000b 78%,#0006 100%)}
.tema{position:absolute;left:70px;top:170px;font:600 30px 'IBM Plex Mono';letter-spacing:.14em;text-transform:uppercase;background:${LIMA};color:#0B0D10;padding:10px 18px}
.barra{position:absolute;left:70px;right:70px;top:248px;height:6px;background:#fff3}.barra i{display:block;height:100%;background:${LIMA}}
.passo{position:absolute;left:70px;top:330px;display:flex;align-items:center;gap:20px;transform-origin:left center}
.passo b{width:150px;height:150px;display:grid;place-items:center;background:${LIMA};color:#0B0D10;font:900 110px/1 Inter}
.passo span{font:800 44px Inter;text-transform:uppercase;letter-spacing:.04em;text-shadow:0 3px 12px #000}
.leg{position:absolute;left:50px;right:50px;top:1010px;height:420px;display:flex;align-items:center;justify-content:center;text-align:center}
.leg div{font:900 112px/1.08 Inter;text-transform:uppercase;letter-spacing:-.02em;-webkit-text-stroke:14px #0B0D10;paint-order:stroke fill;text-shadow:0 8px 24px #000a}
.leg span{display:inline-block;margin:0 .2em}
.fonte{position:absolute;left:70px;bottom:400px;font:600 30px 'IBM Plex Mono';letter-spacing:.06em;background:#0B0D10;color:#fff;padding:12px 18px;border-left:8px solid ${LIMA}}
.perfil{position:absolute;right:70px;top:176px;font:700 28px Inter;opacity:.9;text-shadow:0 2px 8px #000}
.flash{position:absolute;inset:0;background:#fff}
</style></head><body><div class="q"><div class="sombra"></div><div class="tema">${v.tema}</div><div class="perfil">${PERFIL}</div>
<div class="barra"><i id="bar"></i></div><div id="passo"></div><div class="leg"><div id="leg"></div></div><div id="fonte"></div><div class="flash" id="flash"></div></div>
<script>
const M = ${JSON.stringify(m)};
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
window.desenha = t => {
  const c = M.cenas.filter(x => t >= x.ini).pop() || M.cenas[0], k = t - c.ini;
  document.getElementById('bar').style.width = (t / M.total * 100) + '%';
  document.getElementById('flash').style.opacity = c.ini > 0 && k < .1 ? .55 * (1 - k / .1) : 0;
  const pe = Math.min(1, k / .18), z = .6 + .4 * (1 - Math.pow(1 - pe, 3));
  document.getElementById('passo').innerHTML = c.passo ? '<div class="passo" style="transform:scale(' + z + ');opacity:' + pe + '"><b>' + c.passo + '</b><span>' + (M.rotulo || 'passo') + ' ' + c.passo + '</span></div>' : '';
  document.getElementById('fonte').innerHTML = c.fonte && k > .25 ? '<div class="fonte">' + esc(c.fonte) + '</div>' : '';
  const todos = M.cenas.flatMap(x => x.blocos), b = todos.filter(x => t >= x.ini - .04).pop();
  const leg = document.getElementById('leg');
  if (!b) { leg.innerHTML = ''; return; }
  const kb = Math.min(1, (t - b.ini + .04) / .09), zb = .82 + .18 * kb;
  leg.style.transform = 'scale(' + zb + ')';
  leg.innerHTML = b.pal.map(p => { const dita = t >= p.ini - .02; return '<span style="color:' + (p.forte ? '${LIMA}' : dita ? '${AMARELO}' : '#fff') + ';transform:scale(' + (dita && t < p.ini + .14 ? 1.1 : 1) + ')">' + esc(p.t) + '</span>'; }).join('');
};
</script></body></html>`;

async function main() {
  const so = process.argv[2]?.split(',');
  const launch = {};
  if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
  if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
  const browser = await chromium.launch(launch);
  const out = path.join(root, 'saida', 'videos'); fs.mkdirSync(out, { recursive: true });
  for (const [id, v] of Object.entries(VIDEOS)) {
    if (so && !so.includes(id)) continue;
    const m = montar(v);
    const tmp = path.join(root, 'build', 'broll-' + id); fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
    // fundo: um trecho de vídeo por cena, cortado em 9:16, levemente escurecido, com aproximação lenta
    const partes = m.cenas.map((c, i) => {
      const f = path.join(tmp, `bg${i}.mp4`), src = path.join(root, 'broll', c.clip + '.mp4');
      const [w, h] = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', src]).toString().trim().split(',').map(Number);
      const larg = Math.round(1920 * w / h / 2) * 2, x = Math.round(Math.max(0, larg * 1.12 - 1080) * (c.cx ?? .5));
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-stream_loop', '-1', '-ss', String(c.ss || 0), '-i', src, '-t', c.dur.toFixed(3), '-an',
        '-vf', `fps=${FPS},scale=${Math.round(larg * 1.12 / 2) * 2}:${Math.round(1920 * 1.12 / 2) * 2},crop=1080:1920:${x}:${Math.round(1920 * .06)},eq=brightness=-0.06:saturation=1.12:contrast=1.05`,
        '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f]);
      return f;
    });
    fs.writeFileSync(path.join(tmp, 'lista.txt'), partes.map(f => `file '${f}'`).join('\n'));
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'lista.txt'), '-c', 'copy', path.join(tmp, 'fundo.mp4')]);
    // camada de legenda, quadro a quadro, com fundo transparente
    const page = await browser.newPage({ viewport: { width: W, height: H } });
    await page.setContent(pagina(v, { total: m.total, rotulo: v.rotulo, cenas: m.cenas.map(({ ini, dur, passo, fonte, blocos }) => ({ ini, dur, passo, fonte, blocos })) }));
    await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(600);
    const n = Math.round(m.total * FPS);
    if (process.env.PREVIA) {
      const ts = [.3, .2, .45, .6, .75, .92].map(f => f * m.total), fr = [];
      for (const [i, t] of ts.entries()) {
        await page.evaluate(t => window.desenha(t), t);
        const png = path.join(tmp, `p${i}.png`), jpg = path.join(tmp, `p${i}.jpg`);
        await page.screenshot({ path: png, omitBackground: true });
        execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', t.toFixed(2), '-i', path.join(tmp, 'fundo.mp4'), '-i', png, '-filter_complex', 'overlay,scale=360:640', '-frames:v', '1', jpg]);
        fr.push(jpg);
      }
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...fr.flatMap(f => ['-i', f]), '-filter_complex', `hstack=inputs=${fr.length}`, path.join(out, id + '-previa.jpg')]);
      await page.close(); console.log('prévia', id, m.total.toFixed(1) + 's'); continue;
    }
    for (let i = 0; i < n; i++) {
      await page.evaluate(t => window.desenha(t), i / FPS);
      await page.screenshot({ path: path.join(tmp, `${String(i).padStart(5, '0')}.png`), omitBackground: true });
    }
    await page.close();
    const filtro = `[0:v][1:v]overlay=format=auto[v];${m.cenas.map((c, i) => `[${i + 2}:a]adelay=${Math.round((c.ini + .05) * 1000)}:all=1[a${i}]`).join(';')};${m.cenas.map((_, i) => `[a${i}]`).join('')}amix=inputs=${m.cenas.length}:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]`;
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(tmp, 'fundo.mp4'), '-framerate', String(FPS), '-i', path.join(tmp, '%05d.png'), ...m.cenas.flatMap(c => ['-i', c.mp3]),
      '-filter_complex', filtro, '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '19', '-preset', 'medium', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', m.total.toFixed(3), '-movflags', '+faststart', path.join(out, id + '.mp4')]);
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log('✓', id, m.total.toFixed(1) + 's');
  }
  await browser.close();
}
main();
