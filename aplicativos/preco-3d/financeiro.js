/* O dinheiro da oficina: só a conta, sem tela. Código Pix, QR Code, link do cartão e o que entrou, saiu e falta receber no mês.
   Script clássico: na página vira window.Financeiro3D; no Node, `await import("./financeiro.js")` e globalThis.Financeiro3D. */
(function (g) {
  "use strict";

  const cent = v => Math.round((+v || 0) * 100) / 100;

  /* ---------- Pix ---------- */
  const simples = (t, n) => String(t || "").normalize("NFD").replace(/[^\x20-\x7e]/g, "").replace(/\s+/g, " ").trim().slice(0, n).trim();
  const campo = (id, v) => id + String(v.length).padStart(2, "0") + v;
  function crc16(s) {
    let c = 0xffff;
    for (const x of s) { c ^= x.charCodeAt(0) << 8; for (let i = 0; i < 8; i++) c = ((c << 1) ^ (c & 0x8000 ? 0x1021 : 0)) & 0xffff; }
    return c.toString(16).toUpperCase().padStart(4, "0");
  }
  // O "copia e cola" do Pix (BR Code estático do Banco Central), já com o valor. O identificador fica em "***": há bancos que recusam outro texto aqui.
  function pix({ chave, nome, cidade, valor }) {
    const s = campo("00", "01") + campo("26", campo("00", "br.gov.bcb.pix") + campo("01", chave)) + campo("52", "0000") + campo("53", "986") + (valor > 0 ? campo("54", cent(valor).toFixed(2)) : "")
      + campo("58", "BR") + campo("59", simples(nome, 25) || "RECEBEDOR") + campo("60", simples(cidade, 15) || "BRASIL") + campo("62", campo("05", "***")) + "6304";
    return s + crc16(s);
  }

  const cpf = d => /^\d{11}$/.test(d) && !/^(\d)\1+$/.test(d) && [9, 10].every(n => { let s = 0; for (let i = 0; i < n; i++) s += d[i] * (n + 1 - i); return ((s * 10) % 11) % 10 === +d[n]; });
  // A chave no formato do Pix: e-mail em minúsculas, CPF e CNPJ sem pontos, celular com +55. Devolve null quando não parece uma chave.
  function chavePix(t) {
    const s = String(t || "").trim(), d = s.replace(/\D/g, ""), junto = s.replace(/[.\s/-]/g, "").toUpperCase();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) return s.length <= 77 ? s.toLowerCase() : null;
    if (/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(s)) return s.toLowerCase();
    if (/^[0-9A-Z]{12}\d{2}$/.test(junto)) return junto; // CNPJ, que desde 2026 pode ter letras
    if (/[^\d\s().+-]/.test(s)) return null;
    if (s.startsWith("+")) return /^55\d{10,11}$/.test(d) ? "+" + d : null;
    if (cpf(d) && !s.includes("(")) return d;
    return /^[1-9]\d9\d{8}$/.test(d) && !s.includes(".") ? "+55" + d : null;
  }
  const tipoChave = c => (c.includes("@") ? "e-mail" : c.startsWith("+") ? "celular" : c.length === 11 ? "CPF" : c.length === 14 ? "CNPJ" : "chave aleatória");

  // Endereço para pagar com cartão. Na InfinitePay o valor vai no próprio link; nos outros, o cliente digita.
  function linkCartao(link, valor) {
    let u;
    try { u = new URL(/^https?:/i.test(link) ? link : "https://" + link); } catch { return null; }
    if (u.protocol !== "https:" || !u.hostname.includes(".")) return null;
    const m = u.hostname === "pay.infinitepay.io" && /^\/([\w.-]+)/.exec(u.pathname);
    return m ? { url: `https://pay.infinitepay.io/${m[1]}/${cent(valor).toFixed(2).replace(".", ",")}`, comValor: true } : { url: u.href, comValor: false };
  }

  /* ---------- QR Code ---------- */
  // Bytes, correção de erro M, versões 1 a 20 (até 666 letras): sobra para um código Pix.
  const CORRECAO = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26], BLOCOS = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16];
  const MASCARAS = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => ((x * y) % 2) + ((x * y) % 3), (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2];
  function inteiros(v) { // quantos bytes cabem na versão, somando dados e correção
    let r = (16 * v + 128) * v + 64;
    if (v > 1) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v > 6) r -= 36; }
    return Math.floor(r / 8);
  }
  function vezes(x, y) { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; } return z; }
  function correcao(dados, n) {
    const div = Array(n).fill(0), r = Array(n).fill(0);
    div[n - 1] = 1;
    for (let i = 0, raiz = 1; i < n; i++, raiz = vezes(raiz, 2)) for (let j = 0; j < n; j++) { div[j] = vezes(div[j], raiz); if (j + 1 < n) div[j] ^= div[j + 1]; }
    for (const b of dados) { const f = b ^ r.shift(); r.push(0); for (let i = 0; i < n; i++) r[i] ^= vezes(div[i], f); }
    return r;
  }
  function codificar(bytes) {
    const cabe = v => (inteiros(v) - CORRECAO[v] * BLOCOS[v]) * 8, conta = v => (v < 10 ? 8 : 16);
    let v = 1;
    while (v < 21 && 4 + conta(v) + bytes.length * 8 > cabe(v)) v++;
    if (v > 20) throw new Error("Texto grande demais para o QR Code.");
    const bits = [], poe = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push((x >>> i) & 1); };
    poe(4, 4); poe(bytes.length, conta(v)); for (const b of bytes) poe(b, 8);
    poe(0, Math.min(4, cabe(v) - bits.length)); poe(0, (8 - (bits.length % 8)) % 8);
    for (let p = 0xec; bits.length < cabe(v); p ^= 0xfd) poe(p, 8);
    const dados = []; for (let i = 0; i < bits.length; i += 8) dados.push(parseInt(bits.slice(i, i + 8).join(""), 2));
    // blocos: os primeiros são um byte menores; depois tudo é intercalado
    const nb = BLOCOS[v], ec = CORRECAO[v], total = inteiros(v), curtos = nb - (total % nb), tam = Math.floor(total / nb) - ec, partes = [];
    for (let i = 0, k = 0; i < nb; i++) { const n = tam + (i < curtos ? 0 : 1), d = dados.slice(k, k + n); k += n; partes.push([d, correcao(d, ec)]); }
    const saida = [];
    for (let i = 0; i <= tam; i++) for (const [d] of partes) if (i < d.length) saida.push(d[i]);
    for (let i = 0; i < ec; i++) for (const [, c] of partes) saida.push(c[i]);
    return { v, saida };
  }
  // devolve a matriz de quadradinhos (true = escuro), sem a margem de 4 que precisa ficar em volta
  function qr(texto) {
    const { v, saida } = codificar([...new TextEncoder().encode(texto)]), n = v * 4 + 17, m = Array.from({ length: n }, () => Array(n).fill(false)), fixo = m.map(l => l.slice());
    const poe = (x, y, e) => { if (x >= 0 && y >= 0 && x < n && y < n) { m[y][x] = !!e; fixo[y][x] = true; } };
    const quadro = (cx, cy, r, claro) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) poe(cx + x, cy + y, !claro.includes(Math.max(Math.abs(x), Math.abs(y)))); };
    for (let i = 0; i < n; i++) { poe(6, i, i % 2 === 0); poe(i, 6, i % 2 === 0); }
    for (const [x, y] of [[3, 3], [n - 4, 3], [3, n - 4]]) quadro(x, y, 4, [2, 4]);
    if (v > 1) {
      const k = Math.floor(v / 7) + 2, passo = Math.floor((v * 4 + k * 2 + 1) / (k * 2 - 2)) * 2, l = [6];
      for (let x = n - 7; l.length < k; x -= passo) l.splice(1, 0, x);
      l.forEach((x, i) => l.forEach((y, j) => { if (!((!i && !j) || (!i && j === k - 1) || (i === k - 1 && !j))) quadro(x, y, 2, [1]); }));
    }
    if (v > 6) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25); const b = (v << 12) | r; for (let i = 0; i < 18; i++) { const x = n - 11 + (i % 3), y = Math.floor(i / 3); poe(x, y, (b >>> i) & 1); poe(y, x, (b >>> i) & 1); } }
    const formato = k => {
      let r = k; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      const b = ((k << 10) | r) ^ 0x5412, bit = i => (b >>> i) & 1;
      for (let i = 0; i < 15; i++) {
        if (i < 6) poe(8, i, bit(i)); else if (i < 8) poe(8, i + 1, bit(i)); else if (i === 8) poe(7, 8, bit(i)); else poe(14 - i, 8, bit(i));
        if (i < 8) poe(n - 1 - i, 8, bit(i)); else poe(8, n - 15 + i, bit(i));
      }
      poe(8, n - 8, true);
    };
    formato(0);
    let i = 0;
    for (let d = n - 1; d > 0; d -= 2) {
      if (d === 6) d = 5;
      for (let k = 0; k < n; k++) for (const x of [d, d - 1]) { const y = (d + 1) & 2 ? k : n - 1 - k; if (!fixo[y][x] && i < saida.length * 8) { m[y][x] = !!((saida[i >>> 3] >>> (7 - (i & 7))) & 1); i++; } }
    }
    const mascarar = k => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fixo[y][x] && !MASCARAS[k](x, y)) m[y][x] = !m[y][x]; };
    let melhor = 0, menos = Infinity;
    for (let k = 0; k < 8; k++) { mascarar(k); formato(k); const p = defeitos(m); if (p < menos) { menos = p; melhor = k; } mascarar(k); }
    mascarar(melhor); formato(melhor);
    return m;
  }
  // As quatro notas da norma: fileiras longas, blocos 2×2, desenhos que parecem um canto e excesso de escuro ou de claro.
  function defeitos(m) {
    const n = m.length; let p = 0, escuros = 0;
    for (const l of [m, m[0].map((_, x) => m.map(q => q[x]))]) for (const f of l) {
      let t = 1; for (let i = 1; i <= n; i++) { if (i < n && f[i] === f[i - 1]) t++; else { if (t > 4) p += t - 2; t = 1; } }
      const s = f.map(e => (e ? 1 : 0)).join(""); for (const a of ["10111010000", "00001011101"]) for (let i = s.indexOf(a); i >= 0; i = s.indexOf(a, i + 1)) p += 40;
    }
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { if (m[y][x]) escuros++; if (x && y && m[y][x] === m[y - 1][x] && m[y][x] === m[y][x - 1] && m[y][x] === m[y - 1][x - 1]) p += 3; }
    return p + Math.floor(Math.abs((escuros * 20) / (n * n) - 10)) * 10;
  }

  /* ---------- o mês ---------- */
  const TIPOS = { material: "Filamento", energia: "Energia", impressora: "Impressora", embalagem: "Embalagem e extras", frete: "Frete", taxa: "Taxas de venda", outros: "Outros" };
  // De onde vem cada gasto quando a conta é feita pelas peças vendidas. Compras anotadas desses tipos não somam de novo.
  const DA_PECA = { material: "material", energia: "energia", desgaste: "impressora", perdas: "impressora", extras: "embalagem" };
  // `mes` é "2026-12"; `contar`: "pecas" (o que as peças vendidas usaram) ou "compras" (só o que foi anotado). Vale o dia em que a venda foi paga.
  function resumir({ vendas, gastos, mes, contar }) {
    const g = Object.fromEntries(Object.keys(TIPOS).map(k => [k, 0])), pagas = vendas.filter(v => v.pago && v.pago.startsWith(mes)), abertas = vendas.filter(v => !v.pago);
    for (const v of pagas) { g.taxa += +v.taxa || 0; if (contar !== "compras") for (const k in DA_PECA) g[DA_PECA[k]] += +(v.custos || {})[k] || 0; }
    const doMes = gastos.filter(x => x.dia.startsWith(mes)), jaConta = x => contar !== "compras" && Object.values(DA_PECA).includes(x.tipo);
    for (const x of doMes) if (!jaConta(x)) g[TIPOS[x.tipo] ? x.tipo : "outros"] += +x.valor || 0;
    const soma = l => cent(l.reduce((s, x) => s + (+x.valor || 0), 0)), entrou = Math.round(soma(pagas)), gastou = Math.round(Object.values(g).reduce((a, b) => a + b, 0));
    return { entrou, gastou, sobrou: entrou - gastou, receber: soma(abertas), pagas, abertas, gastos: doMes, jaConta, tipos: Object.entries(g).filter(([, v]) => v > 0.004).map(([tipo, valor]) => ({ tipo, nome: TIPOS[tipo], valor: cent(valor) })).sort((a, b) => b.valor - a.valor) };
  }

  g.Financeiro3D = { TIPOS, pix, crc16, chavePix, tipoChave, linkCartao, qr, resumir };
})(globalThis);
