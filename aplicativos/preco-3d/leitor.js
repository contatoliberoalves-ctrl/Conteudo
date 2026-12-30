/* Tira peso, tempo e foto de um arquivo (.gcode, .3mf fatiado, .3mf ou .stl só com a malha).
   Script clássico, carregado depois de links.js: completa window.Leitor3D / globalThis.Leitor3D. */
(function (g) {
  "use strict";

  const { duracao } = g.Leitor3D;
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
      async ler(nome) { const b = await this.bytes(nome); return b && texto(b); },
      async bytes(nome) {
        const e = itens.get(nome);
        if (!e) return null;
        const h = await ver(e.off, 30), a = e.off + 30 + h.getUint16(26, true) + h.getUint16(28, true), b = arq.slice(a, a + e.comp);
        if (e.met === 0) return b.arrayBuffer();
        if (e.met !== 8) throw erro("formato", "O 3MF usa uma compactação que não sei abrir.");
        return new Response(b.stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer();
      },
    };
  }

  /* ---------- foto ---------- */
  // do melhor para o pior: foto do autor, capa do projeto, imagem da mesa
  const FOTOS = [/^Auxiliaries\/Model Pictures\/.+\.(png|jpe?g|webp)$/i, /^Auxiliaries\/\.thumbnails\/thumbnail_middle\.png$/i, /^Metadata\/plate_1\.png$/i, /(^|\/)thumbnail[^/]*\.(png|jpe?g)$/i];
  async function foto3mf(zip) {
    const n = FOTOS.map(re => zip.nomes.find(x => re.test(x) && zip.tamanho(x) > 500 && zip.tamanho(x) < 30e6)).find(Boolean);
    return n ? new Blob([await zip.bytes(n)]) : null;
  }
  function fotoGcode(t) {
    // a maior; a vista de cima do Anycubic ("512x512 4652 top") é só a silhueta e fica por último
    const l = [...t.matchAll(/^; thumbnail(?:_JPG)? begin (.*)\n((?:;.*\n)+?); thumbnail(?:_JPG)? end/gm)].map(m => ({ cima: /\btop\b/i.test(m[1]), b: m[2].replace(/[;\s]/g, "") })).filter(x => /^(iVBOR|\/9j\/)[\w+/]+=*$/.test(x.b)).sort((x, y) => x.cima - y.cima || y.b.length - x.b.length);
    return l.length ? new Blob([Uint8Array.from(atob(l[0].b), x => x.charCodeAt(0))]) : null;
  }

  /* ---------- fatiado ---------- */
  const attr = (s, n) => (s.match(new RegExp("(?:^|\\s)" + n + '="([^"]*)"')) || [])[1];

  function juntar(mesas) {
    const f = new Map();
    for (const m of mesas) for (const x of m.filamentos) {
      const k = x.tipo + x.cor, a = f.get(k) || { tipo: x.tipo, cor: x.cor, gramas: 0 };
      a.gramas += x.gramas; f.set(k, a);
    }
    return { segundos: soma(mesas, m => m.segundos), gramas: soma(mesas, m => m.gramas), filamentos: [...f.values()].filter(x => x.gramas > 0), mesas };
  }

  // Metadata/slice_info.config do Bambu Studio, OrcaSlicer e Anycubic Slicer Next
  function lerFatia(xml) {
    const mesas = [];
    for (const [, m] of String(xml || "").matchAll(/<plate>([\s\S]*?)<\/plate>/g)) {
      const meta = k => parseFloat((m.match(new RegExp('<metadata\\s+key="' + k + '"\\s+value="([^"]*)"')) || [])[1]) || 0;
      const filamentos = [...m.matchAll(/<filament\b([^>]*)>/g)].map(([, a]) => ({ tipo: attr(a, "type") || "", cor: attr(a, "color") || "", gramas: parseFloat(attr(a, "used_g")) || 0 }));
      const segundos = meta("prediction"), gramas = meta("weight") || soma(filamentos, f => f.gramas);
      if (segundos > 0 && gramas > 0) mesas.push({ indice: meta("index"), segundos, gramas, filamentos });
    }
    return mesas.length ? juntar(mesas) : null;
  }

  // só as pontas do G-code, onde ficam os comentários com o resumo e as fotos
  const textoGcode = async arq => (arq.size > 3e6 ? texto(await arq.slice(0, 1e6).arrayBuffer()) + "\n" + texto(await arq.slice(arq.size - 2e6).arrayBuffer()) : texto(await arq.arrayBuffer())).replaceAll("\r", "");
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
  // STL → 9 números por triângulo
  function lerStl(buf) {
    const d = new DataView(buf), n = buf.byteLength >= 84 ? d.getUint32(80, true) : 0;
    let p, k = 0;
    if (n > 0 && 84 + n * 50 <= buf.byteLength) {
      p = new Float32Array(n * 9);
      for (let i = 0; i < n; i++) for (let j = 0; j < 9; j++) p[k++] = d.getFloat32(84 + i * 50 + 12 + j * 4, true);
    } else {
      const l = [], re = /vertex\s+(\S+)\s+(\S+)\s+(\S+)/g, t = texto(buf);
      for (let m; (m = re.exec(t)); ) l.push(+m[1], +m[2], +m[3]);
      p = Float32Array.from(l.slice(0, l.length - (l.length % 9)));
    }
    if (p.length < 36 || p.some(x => !Number.isFinite(x))) throw erro("formato", "Não consegui ler esse STL.");
    return p;
  }

  // As matrizes do 3MF: [x y z 1] × m, com 4 linhas de 3 números. `vezes(a, b)`: primeiro a, depois b.
  const RETA = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0];
  const matriz = (t, un) => { const m = (t || "").trim().split(/\s+/).map(Number); return m.length < 12 || m.some(x => !Number.isFinite(x)) ? RETA : m.map((x, i) => (i > 8 ? x * un : x)); };
  const vezes = (a, b) => a.map((_, i) => { const l = i - (i % 3), c = i % 3; return a[l] * b[c] + a[l + 1] * b[3 + c] + a[l + 2] * b[6 + c] + (l === 9 ? b[9 + c] : 0); });

  // → as mesas do projeto, cada uma com os triângulos dos objetos dela na posição de impressão
  async function lerMalha3mf(zip) {
    const modelos = zip.nomes.filter(n => /\.model$/i.test(n));
    if (soma(modelos, zip.tamanho) > LIMITE) throw erro("grande", "O 3MF é grande demais para medir aqui.");
    // partes que não gastam filamento (modificador, negativo, bloqueador de suporte) e a mesa de cada objeto
    const fora = new Set(), mesaDe = new Map(), aj = (await zip.ler("Metadata/model_settings.config")) || "", dado = (s, k) => (s.match(new RegExp('key="' + k + '"\\s+value="([^"]*)"')) || [])[1];
    for (const [, o, corpo] of aj.matchAll(/<object id="(\d+)">([\s\S]*?)<\/object>/g))
      for (const [, a] of corpo.matchAll(/<part\b([^>]*)>/g)) if ((attr(a, "subtype") || "normal_part") !== "normal_part") fora.add(o + "/" + attr(a, "id"));
    for (const [, p] of aj.matchAll(/<plate>([\s\S]*?)<\/plate>/g))
      for (const [, q] of p.matchAll(/<model_instance>([\s\S]*?)<\/model_instance>/g)) mesaDe.set(dado(q, "object_id") + "/" + (dado(q, "instance_id") || 0), +dado(p, "plater_id") || 1);
    const objetos = new Map(), itens = [];
    for (const nome of modelos) {
      const xml = await zip.ler(nome), un = { micron: 1e-3, centimeter: 10, meter: 1000, inch: 25.4, foot: 304.8 }[attr((xml.match(/<model\b([^>]*)>/) || [])[1] || "", "unit")] || 1;
      const chave = (id, arq) => (arq ? arq.replace(/^\//, "") : nome) + "#" + id;
      for (const [, a, corpo] of xml.matchAll(/<object\b([^>]*)>([\s\S]*?)<\/object>/g)) {
        const id = attr(a, "id");
        if (corpo.includes("<components")) {
          objetos.set(chave(id), { id, partes: [...corpo.matchAll(/<component\b([^>]*)>/g)].map(([, c]) => ({ alvo: chave(attr(c, "objectid"), attr(c, "p:path")), id: attr(c, "objectid"), m: matriz(attr(c, "transform"), un) })) });
          continue;
        }
        const p = [], f = [], rv = /<vertex\s+x="([^"]+)"\s+y="([^"]+)"\s+z="([^"]+)"/g, rt = /<triangle\s+v1="(\d+)"\s+v2="(\d+)"\s+v3="(\d+)"/g;
        for (let m; (m = rv.exec(corpo)); ) p.push(m[1] * un, m[2] * un, m[3] * un);
        for (let m; (m = rt.exec(corpo)); ) f.push(+m[1], +m[2], +m[3]);
        if (f.length) objetos.set(chave(id), { id, p, f });
      }
      const build = (xml.match(/<build\b[\s\S]*?<\/build>/) || [""])[0], vistos = new Map();
      for (const [, a] of build.matchAll(/<item\b([^>]*)>/g)) {
        const o = attr(a, "objectid"), n = vistos.get(o) || 0; vistos.set(o, n + 1);
        if (attr(a, "printable") !== "0") itens.push({ alvo: chave(o, attr(a, "p:path")), m: matriz(attr(a, "transform"), un), mesa: mesaDe.get(o + "/" + n) ?? (mesaDe.size ? 0 : 1) }); // fora de todas as mesas: não é impresso
      }
    }
    const mesas = new Map();
    for (const i of itens) {
      const malhas = [];
      const desce = (alvo, m, nivel) => {
        const o = objetos.get(alvo);
        if (!o || nivel > 8) return;
        if (o.partes) for (const p of o.partes) { if (!fora.has(o.id + "/" + p.id)) desce(p.alvo, vezes(p.m, m), nivel + 1); }
        else malhas.push([o, m]);
      };
      if (i.mesa) desce(i.alvo, i.m, 0);
      const t = new Float32Array(3 * soma(malhas, ([o]) => o.f.length));
      let k = 0;
      for (const [{ p, f }, m] of malhas) for (const v of f) { const x = p[v * 3], y = p[v * 3 + 1], z = p[v * 3 + 2]; for (let c = 0; c < 3; c++) t[k++] = x * m[c] + y * m[3 + c] + z * m[6 + c] + m[9 + c]; }
      if (t.length >= 36 && !t.some(x => !Number.isFinite(x))) mesas.set(i.mesa, [...(mesas.get(i.mesa) || []), t]);
    }
    return [...mesas].sort((a, b) => a[0] - b[0]).map(([indice, itens]) => ({ indice, itens }));
  }

  /* ---------- de qual impressora ---------- */
  // O arquivo baixado de um site vem fatiado para a impressora de quem publicou. Sem o nome dela, o arquivo vale como do dono.
  const limpo = t => String(t || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const deOutra = (modelo, dono) => { const m = limpo(modelo), d = limpo(dono); return !!m && !!d && !m.includes(d) && !d.includes(m); };
  // ajustes do projeto (Bambu, Orca e Anycubic guardam em JSON)
  async function lerProjeto(zip) {
    let j = {}; try { j = JSON.parse((await zip.ler("Metadata/project_settings.config")) || "{}"); } catch { /* sem os ajustes */ }
    const n = k => parseFloat([].concat(j[k] ?? "")[0]) || 0;
    return { impressora: String([].concat(j.printer_model || "")[0]).slice(0, 60), paredes: n("wall_loops"), preenchimento: n("sparse_infill_density"), camada: n("layer_height"), suporte: n("enable_support") > 0 };
  }

  // File/Blob → { nome, fonte, foto, … }. `dono`: o nome da impressora de quem usa.
  // "fatiado" traz segundos, gramas, filamentos e mesas (e `outra`, os ajustes de lá, se foi fatiado para outra impressora);
  // "malha" traz as mesas com os triângulos, para estimar camada por camada (e `fatiado`, o que o arquivo dizia para a outra impressora).
  async function lerArquivo(arq, nomeArq, dono) {
    const nome = nomeArq || arq.name || "", base = nome.replace(/(\.gcode)?\.(3mf|gcode|gco|g|stl)$/i, "").replace(/[_+]+/g, " ").trim();
    if (/\.(gcode|gco|g)$/i.test(nome)) {
      const t = await textoGcode(arq), r = lerGcode(t), pega = k => (t.match(new RegExp("^; *" + k + " *= *(.+)$", "m")) || [])[1] || "";
      if (!r) throw erro("sem-dados", "Esse G-code não traz o peso e o tempo nos comentários.");
      const impressora = pega("printer_model").trim().slice(0, 60), outra = deOutra(impressora, dono) ? { impressora, paredes: parseFloat(pega("wall_loops") || pega("perimeters")) || 0, preenchimento: parseFloat(pega("sparse_infill_density") || pega("fill_density")) || 0, camada: parseFloat(pega("layer_height")) || 0 } : null;
      return { nome: base, fonte: "fatiado", foto: fotoGcode(t), ...r, ...(outra ? { outra } : {}) };
    }
    if (/\.stl$/i.test(nome)) {
      if (arq.size > LIMITE) throw erro("grande", "O STL é grande demais para medir aqui.");
      return { nome: base, fonte: "malha", foto: null, mesas: [{ indice: 1, itens: [lerStl(await arq.arrayBuffer())] }] };
    }
    if (!/\.3mf$/i.test(nome)) throw erro("tipo", "Abra um arquivo .3mf, .gcode ou .stl.");
    const zip = await abrirZip(arq), foto = await foto3mf(zip).catch(() => null), { suporte, ...projeto } = await lerProjeto(zip);
    // com mais de uma mesa, a imagem de cada uma ajuda a escolher as que entram na peça
    const comFotos = async mesas => { if (mesas.length > 1) for (const m of mesas) { const b = m.indice && (await zip.bytes(`Metadata/plate_${m.indice}_small.png`) || await zip.bytes(`Metadata/plate_${m.indice}.png`)); if (b && b.byteLength < 2e6) m.foto = new Blob([b]); } return mesas; };
    let r = lerFatia(await zip.ler("Metadata/slice_info.config"));
    if (!r) {
      const mesas = [];
      for (const n of zip.nomes.filter(x => /\.gcode$/i.test(x) && zip.tamanho(x) < LIMITE)) { const q = lerGcode(await zip.ler(n)); if (q) mesas.push({ ...q, indice: +(n.match(/(\d+)\.gcode$/i) || [])[1] || 0 }); }
      if (mesas.length) r = juntar(mesas);
    }
    const outra = r && deOutra(projeto.impressora, dono) ? projeto : null;
    if (r && !outra) { await comFotos(r.mesas); return { nome: base, fonte: "fatiado", foto, ...r }; }
    const mesas = await lerMalha3mf(zip);
    if (mesas.length) { await comFotos(mesas); return { nome: base, fonte: "malha", foto, mesas, suporte, ...(r ? { fatiado: r, outra } : {}) }; }
    if (!r) throw erro("formato", "Não achei nenhuma peça nesse arquivo.");
    await comFotos(r.mesas);
    return { nome: base, fonte: "fatiado", foto, ...r, outra };
  }

  Object.assign(g.Leitor3D, { lerArquivo, lerGcode, lerFatia, fotoGcode, textoGcode });
})(globalThis);
