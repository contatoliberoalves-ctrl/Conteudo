/* Estima o peso e o tempo de uma peça a partir da malha, camada por camada, com os ajustes do fatiador do dono:
   perfil oficial da Kobra X de 0,20 mm (2 paredes, 15% de preenchimento, 4 camadas em cima e 3 embaixo), em PETG.
   Cada camada vira uma máscara de bits: o miolo é o que sobra depois das paredes; onde falta peça logo acima ou logo abaixo ele é cheio, e o resto leva preenchimento.
   Script clássico: na página vira window.Fatia3D; no Node, `await import("./fatia.js")` e globalThis.Fatia3D. */
(function (g) {
  "use strict";

  const CAMADA = 0.2, TOPO = 4, BASE = 3, PASSO = 0.4; // mm, camadas, camadas, mm por ponto da máscara
  const conta = v => { v -= (v >>> 1) & 0x55555555; v = (v & 0x33333333) + ((v >>> 2) & 0x33333333); return (((v + (v >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; };

  // `t`: 9 números por triângulo, em mm, na posição de impressão. Devolve, por camada, as áreas (mm²) e as bordas (mm) de cada tipo de região.
  // Para de vez em quando, para a página não travar.
  async function medirCamadas(t) {
    const n = t.length / 9;
    let folego = Date.now();
    let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
    for (let i = 0; i < t.length; i += 3) {
      if (t[i] < x0) x0 = t[i]; if (t[i] > x1) x1 = t[i]; if (t[i + 1] < y0) y0 = t[i + 1]; if (t[i + 1] > y1) y1 = t[i + 1]; if (t[i + 2] < z0) z0 = t[i + 2]; if (t[i + 2] > z1) z1 = t[i + 2];
    }
    x0 -= 0.0173; y0 -= 0.0231; // tira a malha de cima dos pontos da máscara
    const nz = Math.max(1, Math.round((z1 - z0) / CAMADA)), M = 4; // M: folga em volta, para olhar o vizinho sem sair da máscara
    const w = Math.ceil((x1 - x0) / PASSO) + 2 * M, h = Math.ceil((y1 - y0) / PASSO) + 2 * M, L = (w + 31) >> 5, tam = L * h;
    if (!(nz <= 6000 && tam * nz < 4e8)) return null; // grande demais para contar aqui
    // triângulos na ordem da camada em que começam
    const altura = i => [Math.min(t[i + 2], t[i + 5], t[i + 8]), Math.max(t[i + 2], t[i + 5], t[i + 8])], corte = k => z0 + (k + 0.4987) * CAMADA;
    const comeca = new Int32Array(n), acaba = new Int32Array(n), cabe = new Int32Array(nz + 1);
    for (let i = 0; i < n; i++) {
      const [a, b] = altura(i * 9), p = Math.max(0, Math.ceil((a - z0) / CAMADA - 0.501)), q = Math.min(nz - 1, Math.floor((b - z0) / CAMADA - 0.499)); // com folga: quem decide é a conta em `fatiar`
      comeca[i] = p; acaba[i] = q; if (q >= p) cabe[p + 1]++;
    }
    for (let k = 0; k < nz; k++) cabe[k + 1] += cabe[k];
    const ordem = new Int32Array(cabe[nz]), pos = cabe.slice();
    for (let i = 0; i < n; i++) if (acaba[i] >= comeca[i]) ordem[pos[comeca[i]]++] = i;

    const fila = new Map(), vazia = new Int32Array(tam); // máscaras das camadas em uso
    const linhas = Array.from({ length: h }, () => []);
    let ativos = [];
    function fatiar(k) {
      const z = corte(k), m = new Int32Array(tam);
      ativos = ativos.filter(i => acaba[i] >= k);
      for (let j = cabe[k]; j < cabe[k + 1]; j++) ativos.push(ordem[j]);
      for (const l of linhas) l.length = 0;
      for (const i of ativos) {
        const p = i * 9; let ax = 0, ay = 0, bx = 0, by = 0, achou = 0;
        for (let e = 0; e < 3; e++) {
          let a = p + e * 3, b = p + ((e + 1) % 3) * 3;
          const sobe = t[a + 2] < z;
          if (sobe === t[b + 2] < z) continue;
          if (!sobe) [a, b] = [b, a]; // sempre de baixo para cima: os dois triângulos da aresta dão o mesmo ponto
          const f = (z - t[a + 2]) / (t[b + 2] - t[a + 2]), x = t[a] + (t[b] - t[a]) * f, y = t[a + 1] + (t[b + 1] - t[a + 1]) * f;
          if (sobe) { ax = x; ay = y; } else { bx = x; by = y; } achou++; // sobe por A e desce por B: o sentido do contorno sai daí
        }
        if (achou !== 2) continue;
        const s = ay < by ? 1 : -1, yb = Math.min(ay, by), ya = Math.max(ay, by);
        for (let r = Math.max(0, Math.ceil((yb - y0) / PASSO + M - 0.5)), fim = Math.min(h - 1, Math.ceil((ya - y0) / PASSO + M - 0.5) - 1); r <= fim; r++) linhas[r].push([ax + ((y0 + (r - M + 0.5) * PASSO - ay) / (by - ay)) * (bx - ax), s]);
      }
      for (let r = 0; r < h; r++) {
        const l = linhas[r]; if (l.length < 2) continue;
        l.sort((a, b) => a[0] - b[0]);
        let v = 0;
        for (let q = 0; q + 1 < l.length; q++) {
          v += l[q][1]; if (!v) continue; // partes que se atravessam contam uma vez só
          const a = Math.max(0, Math.ceil((l[q][0] - x0) / PASSO + M - 0.5)), b = Math.min(w - 1, Math.ceil((l[q + 1][0] - x0) / PASSO + M - 0.5) - 1);
          for (let c = a; c <= b; ) { const ate = Math.min(b, c | 31), nb = ate - c + 1; m[r * L + (c >> 5)] |= nb === 32 ? -1 : ((1 << nb) - 1) << (c & 31); c = ate + 1; }
        }
      }
      return m;
    }
    const camada = k => { if (k < 0 || k >= nz) return vazia; let m = fila.get(k); if (!m) fila.set(k, (m = fatiar(k))); return m; };
    // desloca a máscara em (dx, dy) pontos e junta com `e`
    function eDeslocada(d, m, dx, dy) {
      for (let r = 0; r < h; r++) {
        const o = r + dy;
        if (o < 0 || o >= h) { d.fill(0, r * L, r * L + L); continue; }
        for (let c = 0; c < L; c++) {
          const i = o * L + c;
          d[r * L + c] &= dx > 0 ? (m[i] >>> dx) | (c + 1 < L ? m[i + 1] << (32 - dx) : 0) : dx < 0 ? (m[i] << -dx) | (c ? m[i - 1] >>> (32 + dx) : 0) : m[i];
        }
      }
    }
    // área em pontos e borda (Crofton nas duas direções)
    function mede(m) {
      let a = 0, b = 0;
      for (let r = 0; r < h; r++) for (let c = 0; c < L; c++) {
        const i = r * L + c, v = m[i]; if (v) a += conta(v);
        const lado = (v >>> 1) | (c + 1 < L ? m[i + 1] << 31 : 0), baixo = r + 1 < h ? m[i + L] : 0;
        if (v !== lado) b += conta(v ^ lado); if (v !== baixo) b += conta(v ^ baixo);
      }
      return [a * PASSO * PASSO, (b * PASSO * Math.PI) / 4];
    }
    const DISCO = [[2, 0], [-2, 0], [0, 2], [0, -2], [1, 1], [-1, 1], [1, -1], [-1, -1]], r = [], miolo = new Int32Array(tam), cheio = new Int32Array(tam), ralo = new Int32Array(tam), ar = new Int32Array(tam), ponte = new Int32Array(tam);
    for (let k = 0; k < nz; k++) {
      if (Date.now() - folego > 60) { await new Promise(f => setTimeout(f)); folego = Date.now(); }
      const m = camada(k);
      miolo.set(m); for (const [dx, dy] of DISCO) eDeslocada(miolo, m, dx, dy);
      ponte.set(ralo); ralo.set(miolo); // cheio em cima do preenchimento da camada anterior: sai devagar, como ponte
      for (let j = -BASE; j <= TOPO; j++) if (j) { const v = camada(k + j); for (let i = 0; i < tam; i++) ralo[i] &= v[i]; }
      const abaixo = camada(k - 1);
      for (let i = 0; i < tam; i++) { cheio[i] = miolo[i] & ~ralo[i]; ponte[i] &= cheio[i]; ar[i] = k ? m[i] & ~abaixo[i] : 0; }
      const [am, bm] = mede(m), [ai] = mede(miolo), [ac, bc] = mede(cheio), [arr, br] = mede(ralo), [aa] = mede(ar), [ap] = mede(ponte);
      r.push({ area: am, borda: bm, parede: am - ai, cheio: ac, bordaCheio: bc, ralo: arr, bordaRalo: br, ar: aa, ponte: ap });
      fila.delete(k - BASE);
    }
    return r;
  }

  // Os números abaixo saem de 30 formas fatiadas com os ajustes do dono e de duas peças que ele fatiou: o peso erra uns 4% e o tempo, uns 10%.
  const FLUXO = 10, VAO = 45, FIO = 0.0754; // mm³/s (os filamentos do dono vão de 8 a 12), mm/s nas pontes de dentro, mm² do fio com 0,42 mm de largura
  // `itens`: os triângulos de cada objeto da mesa, 9 números por triângulo, em mm. → { mm3, segundos }, ou null se for grande demais
  async function estimar(itens) {
    const camadas = [];
    for (const t of itens) {
      const l = await medirCamadas(t); if (!l) return null;
      l.forEach((c, k) => { const s = (camadas[k] ||= {}); for (const q in c) s[q] = (s[q] || 0) + c[q]; });
    }
    let mm3 = 0, segundos = 62;
    for (const c of camadas) {
      const v = CAMADA * (1.1875 * c.parede + 1.0125 * c.cheio + 0.152 * c.ralo), ponte = CAMADA * 1.0125 * c.ponte, ar = CAMADA * c.ar;
      const t = (v - Math.min(v, ponte + ar)) / FLUXO + ponte / (FIO * VAO) + ar / (FIO * 51) + 0.1162 * (c.bordaCheio / (Math.PI * 0.38)) + 0.00732 * c.borda + 1.55;
      mm3 += v; segundos += Math.max(t, Math.min(10, v / FIO / 20 + 1.55)); // o fatiador segura cada camada por 10 s, para esfriar
    }
    return { mm3, segundos: Math.round(segundos) };
  }

  g.Fatia3D = { estimar, medirCamadas };
})(globalThis);
