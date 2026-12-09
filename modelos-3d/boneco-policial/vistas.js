// node vistas.js cena.glb pasta_de_saida vistas.json   -> um PNG por vista (fundo transparente)
// vistas.json: {"opcoes": {...}, "vistas": [{"nome": "frente", "az": 0, "el": 8, "largura": 900, "altura": 1200}, ...]}
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const [glb, pasta, arq] = process.argv.slice(2);
  const cfg = JSON.parse(fs.readFileSync(arq, 'utf8'));
  fs.mkdirSync(pasta, { recursive: true });
  const env = process.env.HTTPS_PROXY || process.env.https_proxy;
  const op = { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] };
  if (env) {
    const u = new URL(env);
    op.proxy = { server: `${u.protocol}//${u.host}` };
    if (u.username) Object.assign(op.proxy, { username: decodeURIComponent(u.username), password: decodeURIComponent(u.password) });
  }
  const browser = await chromium.launch(op);
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  page.on('pageerror', e => console.log('[erro]', e.message));
  await page.goto('file://' + path.join(__dirname, 'vistas.html'));
  await page.waitForFunction(() => window.pronto === true, null, { timeout: 60000 });
  const info = await page.evaluate(async ([b, o]) => await window.montar(b, o), [fs.readFileSync(glb).toString('base64'), cfg.opcoes || {}]);
  console.log('caixa:', JSON.stringify(info));
  const ss = cfg.superamostra || 2;
  for (const v of cfg.vistas) {
    const url = await page.evaluate(vv => window.vista(vv), Object.assign({}, v, { largura: v.largura * ss, altura: v.altura * ss }));
    fs.writeFileSync(path.join(pasta, v.nome + '.png'), Buffer.from(url.split(',')[1], 'base64'));
    console.log('vista', v.nome);
  }
  await browser.close();
})();
