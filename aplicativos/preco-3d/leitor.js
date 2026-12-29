/* Lê de onde vem a peça: reconhece o link do modelo e tira peso e tempo de um arquivo
   (.gcode, .3mf fatiado, .3mf ou .stl só com a malha). Script clássico: window.Leitor3D / globalThis.Leitor3D.
   Os sites em si são lidos por sites.mjs, fora da página: a página não pode abrir outros sites. */
(function (g) {
  "use strict";

  const SITES = [
    { id: "makerworld", nome: "MakerWorld", host: /(^|\.)makerworld\.com$/, modelo: /\/models\/(\d+)/, perfil: /profileId-(\d+)/, le: true },
    { id: "printables", nome: "Printables", host: /(^|\.)printables\.com$/, modelo: /\/model\/(\d+)/, le: true },
    { id: "makeronline", nome: "MakerOnline", host: /(^|\.)makeronline\.com$/, modelo: /\/model\/(?:[^?#]*\/)?(\d+)(?:\.html)?(?:[?#]|$)/, le: true },
    { id: "thingiverse", nome: "Thingiverse", host: /(^|\.)thingiverse\.com$/ },
    { id: "cults", nome: "Cults3D", host: /(^|\.)cults3d\.com$/ },
    { id: "creality", nome: "Creality Cloud", host: /(^|\.)crealitycloud\.com$/ },
    { id: "thangs", nome: "Thangs", host: /(^|\.)thangs\.com$/ },
    { id: "shopee", nome: "Shopee", host: /(^|\.)(shopee\.com\.br|shp\.ee)$/, loja: true },
    { id: "mercadolivre", nome: "Mercado Livre", host: /(^|\.)(mercadolivre\.com\.br|mercadolivre\.com|mercadolibre\.com)$/, loja: true },
    { id: "aliexpress", nome: "AliExpress", host: /(^|\.)aliexpress\.com$/, loja: true },
    { id: "amazon", nome: "Amazon", host: /(^|\.)amazon\.com(\.br)?$/, loja: true },
    { id: "elo7", nome: "Elo7", host: /(^|\.)elo7\.com\.br$/, loja: true },
  ];

  // devolve { site, nome, id, perfil, url, le, loja } ou null se não houver link no texto
  function reconhecer(texto) {
    const s = String(texto || "").trim(), m = s.match(/https?:\/\/[^\s<>"']+/i) || s.match(/^(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)+\/\S+$/i);
    if (!m) return null;
    let u;
    try { u = new URL(/^https?:/i.test(m[0]) ? m[0] : "https://" + m[0]); } catch { return null; }
    const host = u.hostname.toLowerCase(), x = SITES.find(k => k.host.test(host));
    if (!x) return { site: "outro", nome: host.replace(/^www\./, ""), id: null, perfil: null, url: u.href, le: false, loja: false };
    const alvo = u.pathname + u.search + u.hash, id = x.modelo ? (alvo.match(x.modelo) || [])[1] || null : null;
    return { site: x.id, nome: x.nome, id, perfil: x.perfil ? (alvo.match(x.perfil) || [])[1] || null : null, url: u.href, le: !!(x.le && id), loja: !!x.loja };
  }

  const erro = (codigo, msg) => Object.assign(new Error(msg), { codigo });
  const texto = b => new TextDecoder().decode(b);
  const soma = (l, f = x => x) => l.reduce((s, x) => s + f(x), 0);
  const LIMITE = 350e6; // bytes de malha já descompactados; acima disso o navegador do celular não aguenta

  /* ---------- zip (o .3mf é um zip) ---------- */
  async function abrirZip(arq) {
    const ver = async (a, n) => new DataView(await arq.slice(a, a + n).arrayBuffer());
    const cauda = Math.min(arq.size, 65557), v = await ver(arq.size - cauda, cauda);
    let i = v.byteLength - 22;
    while (i >= 0 && v.getUint32(i, true) !== 0x06054b50) i--;
    if (i < 0) throw erro("formato", "O arquivo não é um 3MF válido.");
    let n = v.getUint16(i + 10, true), tam = v.getUint32(i + 12, true), ini = v.getUint32(i + 16, true);
    if ((ini === 0xffffffff || tam === 0xffffffff || n === 0xffff) && i >= 20 && v.getUint32(i - 20, true) === 0x07064b50) {
      const z = await ver(Number(v.getBigUint64(i - 12, true)), 56);
      n = Number(z.getBigUint64(32, true)); tam = Number(z.getBigUint64(40, true)); ini = Number(z.getBigUint64(48, true));
    }
    const d = await ver(ini, tam), itens = new Map();
    for (let p = 0, k = 0; k < n && p + 46 <= d.byteLength && d.getUint32(p, true) === 0x02014b50; k++) {
      const nl = d.getUint16(p + 28, true), xl = d.getUint16(p + 30, true), cl = d.getUint16(p + 32, true);
      const e = { met: d.getUint16(p + 10, true), comp: d.getUint32(p + 20, true), cru: d.getUint32(p + 24, true), off: d.getUint32(p + 42, true) };
      const nome = texto(new Uint8Array(d.buffer, d.byteOffset + p + 46, nl)).replace(/^\//, "");
      for (let x = p + 46 + nl, fim = x + xl; x + 4 <= fim; x += 4 + d.getUint16(x + 2, true)) {
        if (d.getUint16(x, true) !== 1) continue;
        let q = x + 4;
        for (const c of ["cru", "comp", "off"]) if (e[c] === 0xffffffff && q + 8 <= fim) { e[c] = Number(d.getBigUint64(q, true)); q += 8; }
      }
      itens.set(nome, e);
      p += 46 + nl + xl + cl;
    }
    return {
      nomes: [...itens.keys()],
      tamanho: nome => (itens.get(nome) || { cru: 0 }).cru,
      async ler(nome) {
        const e = itens.get(nome);
        if (!e) return null;
        const h = await ver(e.off, 30), a = e.off + 30 + h.getUint16(26, true) + h.getUint16(28, true), b = arq.slice(a, a + e.comp);
        if (e.met === 0) return texto(await b.arrayBuffer());
        if (e.met !== 8) throw erro("formato", "O 3MF usa uma compactação que não sei abrir.");
        return texto(await new Response(b.stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());
      },
    };
  }

  /* ---------- fatiado ---------- */
  const attr = (s, n) => (s.match(new RegExp("(?:^|\\s)" + n + '="([^"]*)"')) || [])[1];

  function juntar(mesas) {
    const f = new Map();
    for (const m of mesas) for (const x of m.filamentos) {
      const k = x.tipo + x.cor, a = f.get(k) || { tipo: x.tipo, cor: x.cor, gramas: 0 };
      a.gramas += x.gramas; f.set(k, a);
    }
    return { segundos: soma(mesas, m => m.segundos), gramas: soma(mesas, m => m.gramas), filamentos: [...f.values()].filter(x => x.gramas > 0), mesas: mesas.length };
  }

  // Metadata/slice_info.config do Bambu Studio, OrcaSlicer e Anycubic Slicer Next
  function lerFatia(xml) {
    const mesas = [];
    for (const [, m] of String(xml || "").matchAll(/<plate>([\s\S]*?)<\/plate>/g)) {
      const meta = k => parseFloat((m.match(new RegExp('<metadata\\s+key="' + k + '"\\s+value="([^"]*)"')) || [])[1]) || 0;
      const filamentos = [...m.matchAll(/<filament\b([^>]*)>/g)].map(([, a]) => ({ tipo: attr(a, "type") || "", cor: attr(a, "color") || "", gramas: parseFloat(attr(a, "used_g")) || 0 }));
      const segundos = meta("prediction"), gramas = meta("weight") || soma(filamentos, f => f.gramas);
      if (segundos > 0 && gramas > 0) mesas.push({ segundos, gramas, filamentos });
    }
    return mesas.length ? juntar(mesas) : null;
  }

  const duracao = s => soma([...String(s).matchAll(/([\d.]+)\s*([dhms])/g)], ([, n, u]) => n * { d: 86400, h: 3600, m: 60, s: 1 }[u]);

  // comentários do começo e do fim do G-code (Bambu, Orca, Anycubic, Prusa e Cura)
  function lerGcode(t) {
    const pega = re => (t.match(re) || [])[1];
    const lista = s => (s ? s.split(/[,;]/).map(x => parseFloat(x) || 0) : []);
    let g = lista(pega(/^; *total filament weight \[g\] *[:=] *(.+)$/m));
    if (!soma(g)) g = lista(pega(/^; *filament used \[g\] *= *(.+)$/m));
    const total = parseFloat(pega(/^; *total filament used \[g\] *= *([\d.]+)/m)) || 0;
    const tipos = (pega(/^; *filament_type *= *(.+)$/m) || "").split(/[;,]/).map(x => x.trim());
    if (!soma(g) && total) g = [total];
    if (!soma(g)) g = lista((pega(/^; *Filament used: *(.+)$/m) || "").replace(/m/g, "")).map(m => m * 2.405 * 1.24); // Cura: metros de fio de 1,75 mm
    const k = total > soma(g) && soma(g) ? total / soma(g) : 1;
    const segundos =
      duracao(pega(/total estimated time: *([^;\r\n]+)/) || "") ||
      duracao(pega(/^; *estimated printing time \(normal mode\) *= *(.+)$/m) || "") ||
      parseFloat(pega(/^; *TIME: *([\d.]+)/m)) || 0;
    const filamentos = g.map((x, i) => ({ tipo: tipos[i] || tipos[0] || "", cor: "", gramas: x * k })).filter(f => f.gramas > 0);
    return segundos && filamentos.length ? juntar([{ segundos, gramas: soma(filamentos, f => f.gramas), filamentos }]) : null;
  }

  /* ---------- só a malha ---------- */
  function medir(pontos, faces) {
    let v = 0, a = 0;
    for (let i = 0; i < faces.length; i += 3) {
      const p = faces[i] * 3, q = faces[i + 1] * 3, r = faces[i + 2] * 3;
      const ax = pontos[p], ay = pontos[p + 1], az = pontos[p + 2];
      const ux = pontos[q] - ax, uy = pontos[q + 1] - ay, uz = pontos[q + 2] - az, wx = pontos[r] - ax, wy = pontos[r + 1] - ay, wz = pontos[r + 2] - az;
      const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
      v += ax * nx + ay * ny + az * nz; a += Math.sqrt(nx * nx + ny * ny + nz * nz);
    }
    return { volume: Math.abs(v) / 6, area: a / 2 };
  }

  function lerStl(buf) {
    const d = new DataView(buf), n = buf.byteLength >= 84 ? d.getUint32(80, true) : 0;
    let p, k = 0;
    if (n > 0 && 84 + n * 50 <= buf.byteLength) {
      p = new Float32Array(n * 9);
      for (let i = 0; i < n; i++) for (let j = 0; j < 9; j++) p[k++] = d.getFloat32(84 + i * 50 + 12 + j * 4, true);
    } else {
      const l = [], re = /vertex\s+(\S+)\s+(\S+)\s+(\S+)/g, t = texto(buf);
      for (let m; (m = re.exec(t)); ) l.push(+m[1], +m[2], +m[3]);
      p = Float32Array.from(l);
    }
    if (p.length < 36 || p.some(x => !Number.isFinite(x))) throw erro("formato", "Não consegui ler esse STL.");
    const faces = new Uint32Array(p.length / 3).map((_, i) => i);
    return [medir(p, faces)];
  }

  async function lerMalha3mf(zip) {
    const modelos = zip.nomes.filter(n => /\.model$/i.test(n));
    if (soma(modelos, zip.tamanho) > LIMITE) throw erro("grande", "O 3MF é grande demais para medir aqui.");
    // partes que não gastam filamento (modificador, negativo, bloqueador de suporte)
    const fora = new Set(), aj = (await zip.ler("Metadata/model_settings.config")) || "";
    for (const [, o, corpo] of aj.matchAll(/<object id="(\d+)">([\s\S]*?)<\/object>/g))
      for (const [, a] of corpo.matchAll(/<part\b([^>]*)>/g)) if ((attr(a, "subtype") || "normal_part") !== "normal_part") fora.add(o + "/" + attr(a, "id"));
    const objetos = new Map(), itens = [];
    const escala = t => { const m = (t || "").trim().split(/\s+/).map(Number); return m.length < 9 || m.some(x => !Number.isFinite(x)) ? 1 : Math.abs(m[0] * (m[4] * m[8] - m[5] * m[7]) - m[1] * (m[3] * m[8] - m[5] * m[6]) + m[2] * (m[3] * m[7] - m[4] * m[6])); };
    for (const nome of modelos) {
      const xml = await zip.ler(nome), un = { micron: 1e-3, centimeter: 10, meter: 1000, inch: 25.4, foot: 304.8 }[attr((xml.match(/<model\b([^>]*)>/) || [])[1] || "", "unit")] || 1;
      const chave = (id, arq) => (arq ? arq.replace(/^\//, "") : nome) + "#" + id;
      for (const [, a, corpo] of xml.matchAll(/<object\b([^>]*)>([\s\S]*?)<\/object>/g)) {
        const id = attr(a, "id");
        if (corpo.includes("<components")) {
          objetos.set(chave(id), { id, partes: [...corpo.matchAll(/<component\b([^>]*)>/g)].map(([, c]) => ({ alvo: chave(attr(c, "objectid"), attr(c, "p:path")), id: attr(c, "objectid"), det: escala(attr(c, "transform")) })) });
          continue;
        }
        const p = [], f = [], rv = /<vertex\s+x="([^"]+)"\s+y="([^"]+)"\s+z="([^"]+)"/g, rt = /<triangle\s+v1="(\d+)"\s+v2="(\d+)"\s+v3="(\d+)"/g;
        for (let m; (m = rv.exec(corpo)); ) p.push(m[1] * un, m[2] * un, m[3] * un);
        for (let m; (m = rt.exec(corpo)); ) f.push(+m[1], +m[2], +m[3]);
        if (f.length) objetos.set(chave(id), { id, ...medir(p, f) });
      }
      const build = (xml.match(/<build\b[\s\S]*?<\/build>/) || [""])[0];
      for (const [, a] of build.matchAll(/<item\b([^>]*)>/g)) if (attr(a, "printable") !== "0") itens.push({ alvo: chave(attr(a, "objectid"), attr(a, "p:path")), det: escala(attr(a, "transform")) });
    }
    const malhas = [];
    const desce = (alvo, det, nivel) => {
      const o = objetos.get(alvo);
      if (!o || nivel > 8) return;
      if (o.partes) for (const p of o.partes) { if (!fora.has(o.id + "/" + p.id)) desce(p.alvo, det * p.det, nivel + 1); }
      else malhas.push({ volume: o.volume * det, area: o.area * Math.pow(det, 2 / 3) });
    };
    for (const i of itens) desce(i.alvo, i.det, 0);
    return malhas;
  }

  // File/Blob → { nome, fonte: "fatiado" | "malha", … }: "fatiado" traz segundos, gramas e filamentos; "malha", só as medidas
  async function lerArquivo(arq, nomeArq) {
    const nome = nomeArq || arq.name || "", base = nome.replace(/(\.gcode)?\.(3mf|gcode|gco|g|stl)$/i, "").replace(/[_+]+/g, " ").trim();
    if (/\.(gcode|gco|g)$/i.test(nome)) {
      const t = arq.size > 3e6 ? texto(await arq.slice(0, 1e6).arrayBuffer()) + "\n" + texto(await arq.slice(arq.size - 2e6).arrayBuffer()) : texto(await arq.arrayBuffer());
      const r = lerGcode(t);
      if (!r) throw erro("sem-dados", "Esse G-code não traz o peso e o tempo nos comentários.");
      return { nome: base, fonte: "fatiado", ...r };
    }
    let malhas;
    if (/\.3mf$/i.test(nome)) {
      const zip = await abrirZip(arq);
      let r = lerFatia(await zip.ler("Metadata/slice_info.config"));
      if (!r) {
        const mesas = [];
        for (const n of zip.nomes.filter(x => /\.gcode$/i.test(x) && zip.tamanho(x) < LIMITE)) { const q = lerGcode(await zip.ler(n)); if (q) mesas.push(q); }
        if (mesas.length) r = juntar(mesas);
      }
      if (r) return { nome: base, fonte: "fatiado", ...r };
      malhas = await lerMalha3mf(zip);
    } else if (/\.stl$/i.test(nome)) {
      if (arq.size > LIMITE) throw erro("grande", "O STL é grande demais para medir aqui.");
      malhas = lerStl(await arq.arrayBuffer());
    } else throw erro("tipo", "Abra um arquivo .3mf, .gcode ou .stl.");
    malhas = malhas.filter(m => m.volume > 1);
    if (!malhas.length) throw erro("formato", "Não achei nenhuma peça nesse arquivo.");
    return { nome: base, fonte: "malha", malhas };
  }

  g.Leitor3D = { SITES, reconhecer, lerArquivo, lerGcode, lerFatia, duracao };
})(globalThis);
