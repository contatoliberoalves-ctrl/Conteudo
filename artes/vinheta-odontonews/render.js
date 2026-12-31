// node render.js [story|horizontal|noite|sorriso|plantao] [--quadros=1.2,2.4,6.5]
// Renderiza a vinheta quadro a quadro (30 qps) e junta com o som (saida/*.wav, do som.py) num MP4; com --quadros, grava
// só imagens. noite, sorriso e plantao são as variações em story (variacoes.html). Nelas, duas páginas dividem os quadros.
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path"), { spawn } = require("child_process");
const FORMATOS = { story: [1080, 1920], horizontal: [1920, 1080], noite: [1080, 1920], sorriso: [1080, 1920], plantao: [1080, 1920] };
const args = process.argv.slice(2), nome = args.find((a) => !a.startsWith("--")) || "story";
const [W, H] = FORMATOS[nome], FPS = 30, DUR = 7;
const VARIACOES = ["noite", "sorriso", "plantao"], variacao = VARIACOES.includes(nome), som = variacao ? nome : "vinheta";
const PAGINAS = variacao ? 2 : 1; // a vinheta original só sai idêntica, ponto a ponto, desenhada numa página só
const quadros = (args.find((a) => a.startsWith("--quadros=")) || "").split("=")[1];
const aqui = (...p) => path.join(__dirname, ...p);
(async () => {
  const logo = JSON.parse(fs.readFileSync(aqui("entrada", "logo.json"), "utf8"));
  const CAMINHO = aqui("entrada", "caneta.json"), caneta = fs.existsSync(CAMINHO) ? JSON.parse(fs.readFileSync(CAMINHO, "utf8")) : null;
  fs.mkdirSync(aqui("saida"), { recursive: true });
  const b = await chromium.launch();
  const abrir = async () => {
    const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
    p.on("pageerror", (e) => console.log("[erro]", e.message));
    await p.addInitScript(([l, c]) => { window.LOGO = l; window.CANETA_NEWS = c; }, [logo, caneta]);
    await p.goto("file://" + (variacao ? aqui("variacoes.html") + `?v=${nome}` : aqui("vinheta.html") + `?w=${W}&h=${H}`));
    await p.waitForFunction("window.pronto === true", null, { timeout: 30000 });
    return p;
  };
  if (quadros) {
    const p = await abrir();
    for (const t of quadros.split(",").map(Number)) {
      await p.evaluate((t) => window.setTime(t), t);
      await p.screenshot({ path: aqui("saida", `${nome}-${t.toFixed(2)}.png`) });
    }
    await b.close();
    return;
  }
  const destino = aqui("saida", `vinheta-odontonews-${variacao ? `${VARIACOES.indexOf(nome) + 1}-` : ""}${nome}.mp4`);
  const ff = spawn("ffmpeg", ["-loglevel", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "png", "-i", "-", "-i", aqui("saida", `${som}.wav`),
    "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-c:v", "libx264", ...(variacao ? ["-preset", "medium", "-crf", "20", "-aq-mode", "3", "-maxrate", "11M", "-bufsize", "11M"] : ["-preset", "slow", "-crf", "15"]), "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
    "-c:a", "aac", "-b:a", "192k", "-t", String(DUR), "-movflags", "+faststart", destino], { stdio: ["pipe", "inherit", "inherit"] });
  const fim = new Promise((ok, erro) => ff.on("close", (c) => (c === 0 ? ok() : erro(new Error("ffmpeg saiu com " + c)))));
  // cada página desenha um quadro sim, outro não; a gravação segue a ordem
  const total = FPS * DUR, feitos = Array.from({ length: total }, () => { const q = {}; q.pronto = new Promise((ok) => (q.ok = ok)); return q; });
  const desenhar = async (k) => {
    const p = await abrir(), cdp = await p.context().newCDPSession(p);
    for (let i = k; i < total; i += PAGINAS) {
      await p.evaluate((t) => window.setTime(t), i / FPS);
      feitos[i].ok(Buffer.from((await cdp.send("Page.captureScreenshot", { format: "png", optimizeForSpeed: true })).data, "base64"));
    }
  };
  const equipe = Promise.all(Array.from({ length: PAGINAS }, (_, k) => desenhar(k)));
  equipe.catch((e) => { console.error(e.message); process.exit(1); });
  for (const q of feitos) if (!ff.stdin.write(await q.pronto)) await new Promise((r) => ff.stdin.once("drain", r));
  ff.stdin.end();
  await fim;
  await b.close();
  console.log("gravado", destino);
})();
