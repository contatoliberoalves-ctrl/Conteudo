// node render.js [story|horizontal] [--quadros=1.2,2.4,6.5]
// Renderiza a vinheta quadro a quadro (30 qps) e junta com saida/vinheta.wav num MP4; com --quadros, grava só imagens.
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path"), { spawn } = require("child_process");
const FORMATOS = { story: [1080, 1920], horizontal: [1920, 1080] };
const args = process.argv.slice(2), nome = args.find((a) => !a.startsWith("--")) || "story";
const [W, H] = FORMATOS[nome], FPS = 30, DUR = 7;
const quadros = (args.find((a) => a.startsWith("--quadros=")) || "").split("=")[1];
const aqui = (...p) => path.join(__dirname, ...p);
(async () => {
  const logo = JSON.parse(fs.readFileSync(aqui("entrada", "logo.json"), "utf8"));
  fs.mkdirSync(aqui("saida"), { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  p.on("pageerror", (e) => console.log("[erro]", e.message));
  await p.addInitScript((l) => { window.LOGO = l; }, logo);
  await p.goto("file://" + aqui("vinheta.html") + `?w=${W}&h=${H}`);
  await p.waitForFunction("window.pronto === true", null, { timeout: 30000 });
  if (quadros) {
    for (const t of quadros.split(",").map(Number)) {
      await p.evaluate((t) => window.setTime(t), t);
      await p.screenshot({ path: aqui("saida", `${nome}-${t.toFixed(2)}.png`) });
    }
    await b.close();
    return;
  }
  const destino = aqui("saida", `vinheta-odontonews-${nome}.mp4`);
  const ff = spawn("ffmpeg", ["-loglevel", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "png", "-i", "-", "-i", aqui("saida", "vinheta.wav"),
    "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-c:v", "libx264", "-preset", "slow", "-crf", "15", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
    "-c:a", "aac", "-b:a", "192k", "-t", String(DUR), "-movflags", "+faststart", destino], { stdio: ["pipe", "inherit", "inherit"] });
  const fim = new Promise((ok, erro) => ff.on("close", (c) => (c === 0 ? ok() : erro(new Error("ffmpeg saiu com " + c)))));
  for (let i = 0; i < FPS * DUR; i++) {
    await p.evaluate((t) => window.setTime(t), i / FPS);
    const png = await p.screenshot({ type: "png" });
    if (!ff.stdin.write(png)) await new Promise((r) => ff.stdin.once("drain", r));
  }
  ff.stdin.end();
  await fim;
  await b.close();
  console.log("gravado", destino);
})();
