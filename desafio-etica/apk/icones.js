// Desenha o ícone do app (símbolo "E" com a bolinha de gabarito) em PNG.
const { chromium } = require('playwright');
const path = require('path');
const MARK = '<svg viewBox="0 0 24 24" width="62%" height="62%"><rect x="5" y="4" width="4" height="16" rx="1.5" fill="#fff"/><rect x="5" y="4" width="13" height="3.6" rx="1.8" fill="#fff"/><rect x="5" y="16.4" width="13" height="3.6" rx="1.8" fill="#fff"/><rect x="5" y="10.2" width="7.4" height="3.6" rx="1.8" fill="#fff"/><circle cx="16.4" cy="12" r="2.7" fill="#f4a3c4"/></svg>';
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const p = await b.newPage();
  for (const [dir, s] of [['mipmap-xhdpi', 96], ['mipmap-xxxhdpi', 192]]) {
    await p.setViewportSize({ width: s, height: s });
    await p.setContent(`<body style="margin:0;background:transparent"><div style="width:${s}px;height:${s}px;border-radius:${s * .22}px;background:linear-gradient(140deg,#812152,#351022);display:grid;place-items:center">${MARK}</div></body>`);
    await p.screenshot({ path: path.join(__dirname, 'res', dir, 'ic_launcher.png'), omitBackground: true });
  }
  await p.setViewportSize({ width: 512, height: 512 });
  await p.setContent(`<body style="margin:0"><div style="width:512px;height:512px;background:linear-gradient(140deg,#812152,#351022);display:grid;place-items:center">${MARK}</div></body>`);
  await p.screenshot({ path: path.join(__dirname, 'build', 'icone-512.png') });
  await b.close();
})();
