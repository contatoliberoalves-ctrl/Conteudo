/* As telas do dinheiro: a imagem do orçamento, a cobrança por Pix ou cartão e o financeiro do mês.
   A conta está em financeiro.js. Quem chama é tela.js, que entrega as ferramentas da página em `kit`.
   Banco da página: `config/pagamento` (chave Pix, nome, cidade, link do cartão e como contar os gastos), `vendas/<id>` e `gastos/<id>`. */
window.telaDinheiro = kit => {
  const { $, el, svg, pilula, avisar, copiar, desenho, ir, cfg, pecas, urlFoto, lido, reais, novoId, guarda, pedir, junta, foco, trilha } = kit;
  const P = window.Preco3D, F = window.Financeiro3D, q = P.moeda, cent = v => Math.round(v * 100) / 100;
  const hoje = () => new Date().toLocaleDateString("sv-SE"), mesAtual = () => hoje().slice(0, 7); // "2026-12-30" e "2026-12"
  const dia = d => d.split("-").reverse().slice(0, 2).join("/");
  const nomeMes = (m, ano) => new Date(m + "-15T12:00").toLocaleDateString("pt-BR", { month: "long", ...(ano ? { year: "numeric" } : {}) });
  const zap = t => "https://wa.me/?text=" + encodeURIComponent(t);

  const T = { vendas: [], gastos: [] };
  let dados = {}, tela = "";
  const recebe = () => ({ nome: "3D GRAN", cidade: "BRASIL", contar: "pecas", ...dados });

  /* ---------- a imagem para mandar ao cliente ---------- */
  const carregar = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
  // Foto em cima, etiqueta laranja com nome e preço, e a logo. Com `qr`, também o QR Code e como pagar.
  async function pintar({ foto, nome, det, preco, lado, qr, chamada, passos, rodape }) {
    const G = "#222220", L = "#fc6d01", M = "Montserrat, sans-serif", I = "Inter, sans-serif", W = 1080, B = 64;
    await Promise.all([`700 52px ${M}`, `800 140px ${M}`, `500 34px ${I}`].map(f => document.fonts.load(f, nome + " R$ 0").catch(() => 0)));
    const [im, l1, l2] = await Promise.all([foto ? carregar(foto) : null, carregar("logo-grafite.svg"), carregar("logo-laranja.svg")]);
    const c = el("canvas"), x = c.getContext("2d"), letra = (f, cor = G, esp = 0) => { x.font = f; x.fillStyle = cor; if ("letterSpacing" in x) x.letterSpacing = esp + "px"; };
    const quebrar = (t, larg, max) => {
      const r = [""];
      for (const p of t.split(/\s+/)) { const n = (r[r.length - 1] + " " + p).trim(); if (!r[r.length - 1] || x.measureText(n).width <= larg) r[r.length - 1] = n; else r.push(p); }
      if (r.length > max) { r.length = max; let u = r[max - 1]; while (u && x.measureText(u + "…").width > larg) u = u.slice(0, -1); r[max - 1] = u.trim() + "…"; }
      return r;
    };
    // duas linhas de tamanho parecido, em vez de uma palavra sozinha na segunda
    const equilibrar = (t, larg) => { let r = quebrar(t, larg, 2); if (r.length === 2 && !r[1].endsWith("…")) for (let l = larg - 40; l > larg / 2; l -= 40) { const m = quebrar(t, l, 3); if (m.length > 2) break; r = m; } return r; };
    const logo = (px, py, h) => { if (l1 && l2) for (const l of [l1, l2]) x.drawImage(l, px, py, h * 3.748, h); else { letra(`800 ${h}px ${M}`, G, -h / 20); x.fillText("3DGRAN", px, py + h * 0.86); } };
    letra(`700 52px ${M}`, G, -1);
    const linhas = equilibrar(nome, W - 2 * B), proporcao = im ? (W * im.height) / im.width : 0;
    const hf = im ? Math.round(Math.min(qr ? 720 : 1200, Math.max(qr ? 420 : 700, proporcao))) : qr ? 0 : 560, he = 264 + linhas.length * 62, hp = qr ? 520 : 132;
    c.width = W; c.height = hf + he + hp;
    x.fillStyle = "#fff"; x.fillRect(0, 0, W, c.height);
    x.fillStyle = "#ececea"; x.fillRect(0, 0, W, hf);
    if (im) {
      const k = Math.max(W / im.width, hf / im.height), w = im.width * k, h = im.height * k;
      x.save(); x.beginPath(); x.rect(0, 0, W, hf); x.clip(); x.drawImage(im, (W - w) / 2, (hf - h) / 2, w, h); x.restore();
    } else if (hf) logo((W - 640) / 2, hf / 2 - 86, 171);
    x.fillStyle = L; x.fillRect(0, hf, W, he);
    let y = hf + 88;
    letra(`700 52px ${M}`, G, -1); for (const l of linhas) { x.fillText(l, B, y, W - 2 * B); y += 62; }
    letra(`500 34px ${I}`); x.fillText(det, B, y - 6, W - 2 * B);
    letra(`500 40px ${I}`); const wl = lado ? x.measureText(lado).width + 18 : 0; // "cada" ou "no total", ao lado do preço
    letra(`800 132px ${M}`, G, -6); x.fillText(preco, B, y + 138, W - 2 * B - wl);
    if (lado) { const w = Math.min(x.measureText(preco).width, W - 2 * B - wl); letra(`500 40px ${I}`); x.fillText(lado, B + w + 18, y + 138); }
    y = hf + he;
    if (qr) {
      const n = qr.length, k = Math.floor(424 / n), t = n * k, ty = y + 48;
      x.fillStyle = "#000"; qr.forEach((l, j) => l.forEach((e, i) => e && x.fillRect(B + i * k, ty + j * k, k, k)));
      const px = B + t + 48, larg = W - px - B;
      letra(`700 46px ${M}`, G, -1); let yy = ty + 38; for (const l of quebrar(chamada, larg, 2)) { x.fillText(l, px, yy); yy += 54; }
      letra(`500 32px ${I}`, "#5c5c58"); yy += 4; for (const l of quebrar(passos, larg, 6)) { x.fillText(l, px, yy); yy += 45; }
      logo(px, ty + t - 60, 60);
    } else {
      logo(B, y + 36, 60);
      letra(`500 30px ${I}`, "#5c5c58"); x.textAlign = "right"; x.fillText(rodape, W - B, y + 78);
    }
    return c;
  }

  const podeCopiar = !!(window.ClipboardItem && navigator.clipboard?.write);
  let atual = null, baixar = null; // a imagem na tela; a permissão de salvar arquivos
  async function imagem(o) {
    const mesma = !!o.de && atual?.de === o.de, esta = (atual = { ...o, arquivo: `${o.arquivo}-${trilha(o.nome).slice(0, 50) || "peca"}.jpg` }), f = $("im-foto");
    $("im-titulo").textContent = o.titulo; $("im-volta").href = "#" + o.volta;
    $("zap").href = zap(o.texto);
    $("im-ajuste").hidden = !o.de;
    if (o.de) ajustes(o);
    if (!mesma) { f.removeAttribute("src"); f.alt = ""; } // só mudou a quantidade ou o valor: a imagem de antes fica até a nova ficar pronta
    const libera = sim => { $("im-baixar").disabled = $("im-copiar").disabled = $("zap").inert = !sim; }; // o WhatsApp também espera: ele leva a imagem copiada
    libera(false);
    ir("imagem");
    if (mesma) await new Promise(r => setTimeout(r, 150)); // digitando: desenha só o último valor
    if (atual !== esta) return;
    const c = await pintar(o);
    if (atual !== esta) return;
    f.src = c.toDataURL("image/jpeg", 0.92); f.alt = `${o.titulo}: ${o.nome}, ${o.preco}`;
    [esta.jpg, esta.png] = await Promise.all(["image/jpeg", "image/png"].map(t => new Promise(r => c.toBlob(r, t, 0.92))));
    if (atual === esta) libera(true);
  }
  // Orçamento de uma peça ou de várias iguais: a imagem e o texto mostram a quantidade, o preço de cada uma e o total.
  // `o.cada` é o preço da peça. O dono pode mudar o valor de cada uma (`cada`) ou fechar o total (`fechado`), só neste orçamento.
  function orcamento(o, { qtd = 1, cada = o.cada, fechado = 0 } = {}) {
    const n = Math.min(9999, Math.max(1, Math.round(qtd) || 1)), total = cent((n > 1 && fechado) || cada * n), um = total / n;
    const nome = (n > 1 ? `${n} × ` : "") + o.peca, porUma = Math.abs(cent(um) * n - total) < 0.005 ? `${q(um)} cada` : ""; // 3 por R$ 100 não dá um valor certo para cada
    return imagem({ de: o, qtd: n, cada, fechado: n > 1 ? fechado : 0, um, total, titulo: "Orçamento", volta: o.volta, arquivo: "orcamento", foto: o.foto, nome, det: n > 1 && porUma ? `${o.det} · ${porUma}` : o.det, preco: q(total), lado: n > 1 ? "no total" : "cada",
      rodape: `Orçamento de ${new Date().toLocaleDateString("pt-BR")}`, texto: [nome, o.det, porUma, n > 1 && `Total: ${q(total)}`].filter(Boolean).join("\n") });
  }
  // os campos do orçamento: quantidade, valor de cada uma e, com mais de uma, o total
  const CAMPOS = { "im-n": a => String(a.qtd), "im-cada": a => reais(cent(a.um)), "im-total": a => reais(a.total) };
  function ajustes(a) {
    const perde = -a.de.lucro(a.um), mudado = Math.abs(a.total - cent(a.de.cada * a.qtd)) > 0.004;
    for (const id in CAMPOS) if (!foco(id)) $(id).value = CAMPOS[id](a);
    $("im-menos").disabled = a.qtd < 2; $("im-tudo").hidden = a.qtd < 2; $("im-mudou").hidden = !mudado;
    $("im-nota").textContent = `${perde > 0.004 ? `Nesse valor você perde ${q(perde)} em cada peça. ` : ""}O valor muda só neste orçamento.`;
    $("im-desfaz").textContent = `Voltar para ${q(a.de.cada)}${a.qtd > 1 ? " cada" : ""}`;
  }
  const mudar = m => atual?.de && orcamento(atual.de, { qtd: atual.qtd, cada: atual.cada, fechado: 0, ...m });
  const digitou = (id, f) => {
    $(id).addEventListener("input", e => { const v = Math.min(lido(e.target.value), 999999); if (v > 0) f(v); });
    $(id).addEventListener("change", e => { if (atual?.de) e.target.value = CAMPOS[id](atual); });
  };
  digitou("im-n", v => v >= 1 && mudar({ qtd: v }));
  digitou("im-cada", v => mudar({ cada: cent(v) }));
  digitou("im-total", v => mudar({ fechado: cent(v) }));
  $("im-menos").addEventListener("click", () => mudar({ qtd: atual.qtd - 1 }));
  $("im-mais").addEventListener("click", () => mudar({ qtd: atual.qtd + 1 }));
  $("im-desfaz").addEventListener("click", () => { mudar({ cada: atual.de.cada }); $("im-mais").focus(); });
  const copiarImagem = () => navigator.clipboard.write([new ClipboardItem({ "image/png": atual.png })]);
  if (/iPhone|iPad/.test(navigator.userAgent) || navigator.canShare?.({ files: [new File(["x"], "x.jpg", { type: "image/jpeg" })] })) $("im-baixar").textContent = "Enviar imagem";
  $("im-copiar").hidden = !podeCopiar;
  $("im-dica").textContent = podeCopiar ? "O WhatsApp abre com o texto e a imagem já fica copiada. Cole na conversa para a foto ir junto." : "O WhatsApp abre só com o texto. Baixe a imagem e mande junto na conversa.";
  $("im-baixar").addEventListener("click", async () => {
    const { jpg, arquivo } = atual, arq = new File([jpg], arquivo, { type: "image/jpeg" });
    if (navigator.canShare?.({ files: [arq] })) return navigator.share({ files: [arq] }).catch(() => {});
    if (!window.claude) return el("a", { href: $("im-foto").src, download: arquivo }).click();
    const d = await (baixar ||= pedir("downloads"));
    if (!d) return avisar("Aqui não dá para baixar. Segure o dedo na imagem e escolha salvar.");
    try { await d.save({ filename: arquivo, data: jpg }); }
    catch (e) { if (e?.code !== "declined") avisar(e?.code === "host_unavailable" ? "Este aplicativo não salva arquivos. Copie a imagem ou abra a página no navegador." : "Não consegui salvar a imagem. Tente de novo."); }
  });
  $("im-copiar").addEventListener("click", () => copiarImagem().then(() => avisar("Imagem copiada. Cole na conversa com o cliente."), () => avisar("Não consegui copiar a imagem. Baixe e mande na conversa.")));
  $("zap").addEventListener("click", () => { if (podeCopiar && atual?.png) copiarImagem().catch(() => {}); });
  $("copiar").addEventListener("click", () => copiar(atual.texto, "Texto copiado."));

  /* ---------- guardar ---------- */
  const arrumar = l => l.sort((a, b) => (b.pago || b.dia).localeCompare(a.pago || a.dia) || String(b.criado).localeCompare(String(a.criado)));
  async function gravar(col, id, d) {
    const r = await kit.noBanco(`${col}/${id}`, d);
    if (r !== null) return r;
    if (col === "config") dados = d; else { T[col] = T[col].filter(x => x.id !== id); if (d) T[col].push({ ...d, id }); arrumar(T[col]); }
    guarda("preco3d-dinheiro", { ...T, dados }); mudou();
    return true;
  }
  const semId = ({ id, ...d }) => d;
  const guardarDados = m => { dados = { ...recebe(), ...m, atualizado: new Date().toISOString() }; return gravar("config", "pagamento", dados); };
  function ligar(db, falhou) {
    if (!db) { const g = guarda("preco3d-dinheiro") || {}; T.vendas = g.vendas || []; T.gastos = g.gastos || []; dados = g.dados || {}; return mudou(); }
    for (const col of ["vendas", "gastos"]) db.collection(col).orderBy("dia", "desc").limit(500).onSnapshot(s => { T[col] = arrumar(s.docs.map(x => ({ ...x.data(), id: x.id }))); mudou(); }, falhou);
    db.doc("config/pagamento").onSnapshot(s => { if (s.exists) { dados = s.data(); mudou(); } }, falhou);
  }

  /* ---------- a venda ---------- */
  const semTaxa = (id, nome) => ({ id, nome, faixas: [{ ate: null, taxa: 0, fixo: 0 }] });
  const canais = () => { const l = cfg().canais, tem = id => l.find(c => c.id === id); return [tem("direto") || semTaxa("direto", "Pix"), tem("cartao") || semTaxa("cartao", "Cartão"), semTaxa("dinheiro", "Dinheiro"), ...l.filter(c => c.id !== "direto" && c.id !== "cartao")]; };
  // o que cada unidade gastou, para a conta do mês (o trabalho do dono não é gasto: fica no que sobrou)
  const custosDe = r => ({ material: r.partes.material, energia: r.detalhe.energia, desgaste: r.detalhe.desgaste, perdas: r.partes.perdas, extras: r.partes.extras });
  const produto = (p, id, r) => { const c = r || P.calcular(p, cfg()); return { peca: id, nome: p.nome || "Peça sem nome", preco: (r || p.resultado || c).preco, custos: custosDe(c), foto: urlFoto(p) }; };
  const nomeDe = v => junta(v.itens.map(i => (i.qtd > 1 ? `${i.qtd} × ` : "") + i.nome));
  const fotos = new Map(); // venda → foto de peça que não foi salva, só enquanto a página está aberta
  const fotoDe = v => { const ids = v.itens.map(i => i.peca), x = pecas().find(k => ids.includes(k.id)); return fotos.get(v.id) || (x ? urlFoto(x.p) : ""); };

  let aberta = null, venda = null, C; // a peça que veio da calculadora sem estar salva; a cobrança na tela; o formulário
  const vazia = () => ({ itens: [{ de: pecas().length ? "" : "outra", nome: "", qtd: 1 }], valor: null, canal: "direto", somou: false });
  const achar = i => { if (i.de === "aberta") return aberta; const x = pecas().find(k => k.id === i.de); return x ? produto(x.p, x.id) : null; };
  const soma = () => C.itens.reduce((s, i) => s + (achar(i)?.preco || 0) * i.qtd, 0);
  const total = () => C.valor ?? soma();
  const canal = () => canais().find(c => c.id === C.canal) || canais()[0];
  // Pix, cartão e dinheiro cobram pela venda inteira; loja cobra por unidade
  function taxaDe(v) {
    const c = canal(), l = C.itens.map(i => [achar(i)?.preco || 0, i.qtd]), k = v / (soma() || 1);
    return cent(["direto", "cartao", "dinheiro"].includes(c.id) || l.some(([p]) => !p) ? v - P.liquidoEm(v, c) : l.reduce((s, [p, n]) => s + n * (p * k - P.liquidoEm(p * k, c)), 0));
  }

  function linhasItens() {
    const l = C.itens, opcoes = pecas().map(x => [x.id, `${x.p.nome || "Peça sem nome"} · ${q((x.p.resultado || P.calcular(x.p, cfg())).preco)}`]);
    if (aberta) opcoes.unshift(["aberta", `${aberta.nome} · ${q(aberta.preco)}`]);
    $("v-itens").replaceChildren(...l.flatMap((i, n) => {
      const s = el("select", { "aria-label": `Peça ${n + 1}`, onchange: e => { i.de = e.target.value; C.valor = null; C.somou = false; linhasItens(); if (i.de === "outra") $("v-itens").querySelector(".caixa input[maxlength]")?.focus(); } }, ...[["", "Escolha a peça"], ...opcoes, ["outra", "Outra coisa"]].map(([v, t]) => new Option(t, v)));
      s.value = i.de;
      return [
        el("div", { class: "item", ...(l.length === 1 ? { style: "grid-template-columns:1fr 104px" } : {}) }, s,
          el("span", { class: "caixa" }, el("input", { inputmode: "numeric", "aria-label": `Quantidade da peça ${n + 1}`, value: String(i.qtd), oninput: e => { i.qtd = Math.max(1, Math.round(lido(e.target.value))); if (i.de !== "outra") C.valor = null; C.somou = false; contas(); } }), el("i", {}, "un.")),
          l.length > 1 ? el("button", { type: "button", class: "tira-fora", "aria-label": `Tirar a peça ${n + 1}`, onclick: () => { l.splice(n, 1); C.valor = null; linhasItens(); } }) : null),
        ...(i.de === "outra" ? [el("span", { class: "caixa" }, el("input", { maxlength: 60, "aria-label": "O que foi vendido", placeholder: "O que foi vendido?", value: i.nome, oninput: e => (i.nome = e.target.value) }))] : []),
      ];
    }));
    contas();
  }
  function contas() {
    const c = canal(), v = total(), t = taxaDe(v), gera = c.id === "direto" || c.id === "cartao", com = c.id === "cartao" && t > 0 && !C.somou ? P.precoNoCanal(v, c, "inteiro") : 0;
    if (!foco("v-valor")) $("v-valor").value = v ? reais(v) : "";
    $("v-taxa").textContent = !(v > 0) ? "" : t > 0 ? `${c.nome} fica com ${q(t)} e sobram ${q(cent(v - t))}.` : `${c.nome} não tem taxa.`;
    $("v-somar").hidden = !com; $("v-somar").textContent = `Passar a taxa para o cliente: ${q(com)}`;
    $("v-gerar").textContent = gera ? "Gerar cobrança" : "Registrar venda"; $("v-pago").hidden = !gera;
  }
  function formulario() {
    $("v-canais").replaceChildren(...canais().map(c => pilula("v-canais", c.id, c.nome, c.id === C.canal, () => { C.canal = c.id; if (C.somou) { C.somou = false; C.valor = C.antes; } contas(); })));
    if (!$("v-dia").value) $("v-dia").value = hoje();
    $("v-dia").max = hoje();
    linhasItens();
  }
  async function registrar(jaPago) {
    const c = canal(), v = cent(total()), gera = !jaPago && (c.id === "direto" || c.id === "cartao"), k = recebe();
    const itens = C.itens.map(i => { const x = achar(i); return x ? { ...x, qtd: i.qtd } : i.de === "outra" && i.nome.trim() ? { nome: i.nome.trim(), qtd: i.qtd } : null; });
    if (itens.includes(null)) { avisar(C.itens.some(i => i.de === "outra" && !i.nome.trim()) ? "Escreva o que foi vendido." : "Escolha a peça que foi vendida."); return $("v-itens").querySelector("input[maxlength], select").focus(); }
    if (!(v > 0)) { avisar("Informe o valor."); return $("v-valor").focus(); }
    if (gera && !(c.id === "direto" ? k.chave : F.linkCartao(k.link, v))) return avisar(c.id === "direto" ? "Falta a sua chave Pix." : "Falta o seu link do cartão.", "Colocar", () => { ir("financeiro"); setTimeout(() => $(c.id === "direto" ? "d-chave" : "d-link").focus(), 60); });
    const custos = { material: 0, energia: 0, desgaste: 0, perdas: 0, extras: 0 }, agora = new Date().toISOString(), quando = $("v-dia").value || hoje(), id = novoId();
    for (const x of itens) for (const y in custos) custos[y] = cent(custos[y] + (x.custos?.[y] || 0) * x.qtd);
    const d = { criado: agora, atualizado: agora, dia: quando, cliente: $("v-cliente").value.trim(), itens: itens.map(({ peca, nome, qtd, preco }) => ({ peca: peca || null, nome, qtd, preco: preco || null })), valor: v, canal: c.id, meio: c.nome, taxa: taxaDe(v), custos, pago: gera ? null : quando };
    const foto = itens.find(x => x.foto)?.foto;
    if (foto) fotos.set(id, foto);
    venda = { ...d, id }; aberta = null; C = vazia(); $("v-cliente").value = $("v-dia").value = "";
    cobrar(); scrollTo({ top: 0 });
    if ((await gravar("vendas", id, d)) && !gera) avisar("Venda registrada.");
  }
  $("form-cobrar").addEventListener("submit", e => { e.preventDefault(); registrar(false); });
  $("v-pago").addEventListener("click", () => registrar(true));
  $("v-valor").addEventListener("input", e => { C.valor = lido(e.target.value); C.somou = false; contas(); });
  $("v-mais").addEventListener("click", () => { C.itens.push({ de: "", nome: "", qtd: 1 }); linhasItens(); $("v-itens").querySelectorAll("select")[C.itens.length - 1].focus(); });
  $("v-somar").addEventListener("click", () => { C.antes = C.valor; C.valor = P.precoNoCanal(total(), canal(), "inteiro"); C.somou = true; contas(); avisar("A taxa entrou no valor."); });

  /* ---------- a cobrança pronta ---------- */
  function codigo(v) {
    const k = recebe();
    if (v.canal === "direto") return k.chave ? { texto: F.pix({ ...k, valor: v.valor }) } : null;
    const l = F.linkCartao(k.link, v.valor);
    return l && { texto: l.url, cartao: true, comValor: l.comValor };
  }
  function desenharQR(m, rotulo) {
    const n = m.length + 8;
    return svg("svg", { viewBox: `0 0 ${n} ${n}`, role: "img", "aria-label": rotulo, "shape-rendering": "crispEdges" }, svg("path", { fill: "#000", d: m.map((l, y) => l.map((e, x) => (e ? `M${x + 4} ${y + 4}h1v1h-1z` : "")).join("")).join("") }));
  }
  const pagar = (v, sim) => gravar("vendas", v.id, { ...semId(v), pago: sim ? hoje() : null, atualizado: new Date().toISOString() }).then(ok => ok && avisar(sim ? `${q(v.valor)} entrou no financeiro.` : "Voltou para a lista do que falta receber.", "Desfazer", () => gravar("vendas", v.id, semId(v))));
  function mensagem(v, c) {
    const ola = v.cliente ? `Olá, ${v.cliente}!\n` : "";
    return `${ola}${nomeDe(v)}\nTotal: ${q(v.valor)}\n\n` + (c.cartao ? `Pague com cartão neste link: ${c.texto}${c.comValor ? "" : `\nLá, digite o valor de ${q(v.valor)}.`}` : "Pague com Pix pelo QR Code da imagem ou pelo código copia e cola da próxima mensagem.");
  }
  function cobrar() {
    const v = venda && (T.vendas.find(x => x.id === venda.id) || venda), c = v && !v.pago ? codigo(v) : null;
    $("form-cobrar").hidden = !!v; $("cobranca").hidden = $("v-depois").hidden = !v;
    $("v-titulo").textContent = !v ? "Cobrar cliente" : v.pago ? "Venda" : "Cobrança";
    if (!v) { if (!$("form-cobrar").contains(document.activeElement)) formulario(); return; }
    const custo = Object.values(v.custos || {}).reduce((a, b) => a + b, 0), fig = $("v-figura"), u = fotoDe(v), botao = (t, f, cl = "botao") => el("button", { type: "button", class: cl, onclick: f }, t), link = (t, texto, cl = "botao") => el("a", { class: cl, target: "_blank", rel: "noopener", href: zap(texto) }, t);
    fig.classList.toggle("qr", !!c);
    const matriz = c && F.qr(c.texto);
    fig.replaceChildren(c ? desenharQR(matriz, `QR Code para pagar ${q(v.valor)}`) : u ? el("img", { src: u, alt: "", onerror: () => fig.replaceChildren(desenho()) }) : desenho());
    $("v-nome").textContent = nomeDe(v);
    $("v-preco").textContent = q(v.valor); $("v-preco").style.setProperty("--n", q(v.valor).length);
    $("v-sub").textContent = [v.cliente, v.meio, v.pago ? `recebido em ${dia(v.pago)}` : "a receber"].filter(Boolean).join(" · ");
    $("v-fatos").hidden = !!c; // com o QR Code na tela, o cliente pode estar olhando
    $("v-f-taxa").textContent = q(v.taxa || 0); $("v-f-custo").textContent = q(cent(custo)); $("v-f-sobra").textContent = q(cent(v.valor - (v.taxa || 0) - custo));
    const foto = c && botao(u ? "Imagem com a foto" : "Imagem com o QR Code", () => imagem({ titulo: "Cobrança", volta: "cobrar", arquivo: "cobranca", nome: nomeDe(v), det: v.cliente ? `Para ${v.cliente}` : "Impressão 3D", preco: q(v.valor), foto: u, qr: matriz, texto: mensagem(v, c),
      chamada: c.cartao ? "Pague com cartão" : "Pague com Pix", passos: c.cartao ? `Aponte a câmera para abrir o pagamento${c.comValor ? "." : ` e digite o valor de ${q(v.valor)}.`}` : "No app do banco, entre em Pix e leia este QR Code. Ou use o código copia e cola que vai na mensagem." }));
    $("v-acoes").replaceChildren(...(c
      ? [...(c.cartao ? [link("Mandar no WhatsApp", mensagem(v, c), "botao cheio"), botao("Copiar link", () => copiar(c.texto, "Link copiado."))] : [botao("Copiar código Pix", () => copiar(c.texto, "Código Pix copiado."), "botao cheio"), link("Código no WhatsApp", c.texto)]), foto, botao("Já recebi", () => pagar(v, true), "botao inteiro")]
      : [v.pago ? botao("Ainda não recebi", () => pagar(v, false)) : botao("Já recebi", () => pagar(v, true), "botao cheio")]));
    $("v-codigo").hidden = !c; $("v-codigo").textContent = c ? c.texto : "";
    $("v-nota").textContent = !c ? (v.pago || !["direto", "cartao"].includes(v.canal) ? "" : "Falta a sua chave Pix ou o link do cartão. Coloque em Financeiro, Meus dados para receber.")
      : c.cartao ? (c.comValor ? "O link já abre com o valor." : `O link abre sem valor: o cliente digita ${q(v.valor)}. A mensagem já avisa.`) + " Quando cair, toque em Já recebi."
      : "Mande a imagem e, na mensagem seguinte, só o código: o cliente copia e cola no app do banco. O banco não avisa esta página, então, quando o Pix cair, toque em Já recebi.";
  }
  $("v-nova").addEventListener("click", () => { venda = null; cobrar(); scrollTo({ top: 0 }); });
  $("v-excluir").addEventListener("click", async () => {
    const v = T.vendas.find(x => x.id === venda.id) || venda;
    if (!(await gravar("vendas", v.id, null))) return;
    ir("financeiro"); avisar("Venda excluída.", "Desfazer", () => gravar("vendas", v.id, semId(v)));
  });
  const abrirVenda = v => { venda = v; ir("cobrar"); };
  // chamada da calculadora ou da lista de peças: `id` de uma peça salva sem mudança, ou a peça como está na tela
  function cobrarPeca(id, p, r) {
    venda = null; aberta = p ? { ...produto(p, id, r) } : null;
    C = { ...vazia(), itens: [{ de: p ? "aberta" : id, nome: "", qtd: 1 }] };
    ir("cobrar");
  }

  /* ---------- o mês ---------- */
  let mes = mesAtual();
  const COR = { embalagem: "extras" };
  const mini = v => { const u = fotoDe(v), m = el("span", { class: "mini" }, u ? el("img", { src: u, alt: "", loading: "lazy", onerror: () => m.replaceChildren(desenho()) }) : desenho()); return m; };
  function linhaVenda(v) {
    return el("li", {}, el("button", { type: "button", onclick: () => abrirVenda(v) }, mini(v), el("span", {}, el("b", {}, nomeDe(v)), el("small", {}, [v.cliente, v.meio, dia(v.pago || v.dia)].filter(Boolean).join(" · ")))),
      el("div", {}, el("strong", {}, q(v.valor)), v.pago ? null : el("button", { type: "button", class: "leve", onclick: () => pagar(v, true) }, "Já recebi")));
  }
  function financeiro() {
    const contar = recebe().contar, r = F.resumir({ ...T, mes, contar }), n = nomeMes(mes), sobrou = q(Math.abs(r.sobrou));
    $("f-mes").textContent = nomeMes(mes, true); $("mes-depois").disabled = mes >= mesAtual();
    $("f-titulo").textContent = `${r.sobrou < 0 ? "Faltou" : "Sobrou"} em ${n}`;
    $("f-sobrou").textContent = sobrou; $("f-sobrou").style.setProperty("--n", Math.max(6, sobrou.length));
    $("f-entrou").textContent = q(r.entrou); $("f-gastou").textContent = q(r.gastou); $("f-receber").textContent = q(Math.round(r.receber));
    const l = [...r.tipos, ...(r.sobrou > 0 ? [{ tipo: "lucro", nome: "Sobrou", valor: r.sobrou }] : [])], nada = !l.length;
    $("f-faixa").hidden = nada; $("f-faixa").replaceChildren(...l.map(t => el("i", { class: "p-" + (COR[t.tipo] || t.tipo), style: `flex-grow:${t.valor}` })));
    $("f-partes").replaceChildren(...l.map(t => el("li", {}, el("i", { class: "p-" + (COR[t.tipo] || t.tipo) }), el("b", {}, t.nome), el("strong", {}, q(t.valor)))));
    $("f-nada").hidden = !nada; $("f-nada").textContent = `Nada em ${n} ainda. Cobre um cliente ou registre uma venda, e a conta aparece aqui.`;
    $("f-como").textContent = contar === "compras" ? "Conta só os gastos que você anota." : "Filamento, energia, impressora e embalagem vêm do cálculo de cada peça vendida. O seu trabalho não é gasto: está no que sobrou.";
    $("f-contar").textContent = contar === "compras" ? "Contar pelas peças vendidas" : "Contar só o que eu anotar";
    for (const [id, itens] of [["f-abertas", r.abertas.map(linhaVenda)], ["f-vendas", r.pagas.map(linhaVenda)], ["f-gastos", r.gastos.map(x => el("li", {}, el("div", {}, el("b", {}, x.nome || F.TIPOS[x.tipo] || "Gasto"), el("small", {}, [x.nome && F.TIPOS[x.tipo], dia(x.dia), r.jaConta(x) && "já contado nas peças"].filter(Boolean).join(" · "))),
      el("div", { class: "linha" }, el("strong", {}, q(x.valor)), el("button", { type: "button", class: "tira-fora", "aria-label": `Excluir ${x.nome || F.TIPOS[x.tipo]}`, onclick: () => gravar("gastos", x.id, null).then(ok => ok && avisar("Gasto excluído.", "Desfazer", () => gravar("gastos", x.id, semId(x)))) }))))]]) { $(id).replaceChildren(...itens); $(id).parentElement.hidden = !itens.length; }
    if (!$("form-receber").contains(document.activeElement)) for (const [id, k] of DADOS) $(id).value = recebe()[k] || "";
  }
  const andar = n => { const [a, m] = mes.split("-").map(Number); mes = new Date(a, m - 1 + n, 15).toLocaleDateString("sv-SE").slice(0, 7); financeiro(); };
  $("mes-antes").addEventListener("click", () => andar(-1));
  $("mes-depois").addEventListener("click", () => andar(1));
  $("f-contar").addEventListener("click", () => { guardarDados({ contar: recebe().contar === "compras" ? "pecas" : "compras" }); financeiro(); });

  // gasto anotado
  let tipo = "material";
  const dicaGasto = () => ($("g-dica").textContent = recebe().contar !== "compras" && ["material", "energia", "impressora", "embalagem"].includes(tipo) ? `${F.TIPOS[tipo]} já entra na conta pelas peças vendidas. A compra fica anotada, mas não soma outra vez.` : "");
  function abrirGasto(sim) {
    $("form-gasto").hidden = !sim; $("gasto-novo").setAttribute("aria-expanded", String(sim));
    if (!sim) return;
    $("g-tipos").replaceChildren(...Object.entries(F.TIPOS).filter(([k]) => k !== "taxa").map(([k, t]) => pilula("g-tipos", k, t, k === tipo, () => { tipo = k; dicaGasto(); })));
    $("g-dia").value = $("g-dia").max = hoje(); $("g-nome").value = $("g-valor").value = ""; dicaGasto(); $("g-valor").focus();
  }
  $("gasto-novo").addEventListener("click", () => abrirGasto($("form-gasto").hidden));
  $("g-cancelar").addEventListener("click", () => { abrirGasto(false); $("gasto-novo").focus(); });
  $("form-gasto").addEventListener("submit", async e => {
    e.preventDefault();
    const valor = cent(lido($("g-valor").value)), quando = $("g-dia").value || hoje();
    if (!valor) { avisar("Informe o valor do gasto."); return $("g-valor").focus(); }
    if (!(await gravar("gastos", novoId(), { criado: new Date().toISOString(), dia: quando, tipo, nome: $("g-nome").value.trim(), valor }))) return;
    mes = quando.slice(0, 7); abrirGasto(false); financeiro(); avisar("Gasto anotado.");
  });

  // os dados para receber
  const DADOS = [["d-chave", "chave"], ["d-nome", "nome"], ["d-cidade", "cidade"], ["d-link", "link"]];
  $("form-receber").addEventListener("submit", e => { e.preventDefault(); document.activeElement.blur(); });
  for (const [id, k] of DADOS) $(id).addEventListener("change", async e => {
    const t = e.target.value.trim(), v = !t ? "" : k === "chave" ? F.chavePix(t) : k === "link" ? F.linkCartao(t, 1) && (/^https?:/i.test(t) ? t : "https://" + t) : t;
    $("d-erro").textContent = v !== null ? "" : k === "chave" ? "Essa chave não parece certa. Use e-mail, CPF, CNPJ, celular com DDD ou chave aleatória." : "Esse link não parece certo. Ele começa com https://.";
    e.target.toggleAttribute("aria-invalid", v === null);
    if (v === null) return;
    e.target.value = v;
    if (await guardarDados({ [k]: v })) avisar(k === "chave" && v ? `Chave Pix salva: ${F.tipoChave(v)}.` : "Salvo.");
  });

  /* ---------- início ---------- */
  function inicio() {
    const n = pecas().length, r = F.resumir({ ...T, mes: mesAtual(), contar: recebe().contar });
    $("in-pecas").textContent = n ? `${n} ${n > 1 ? "salvas" : "salva"}` : "Os produtos que você salvar";
    $("in-mes").textContent = r.entrou || r.gastou ? `Entrou ${q(r.entrou)} em ${nomeMes(mesAtual())}` : "Quanto entrou e quanto gastou";
    $("in-receber").textContent = r.receber ? `${q(Math.round(r.receber))} a receber` : "Pix com QR Code ou cartão";
  }
  function mudou() { if (tela === "financeiro") financeiro(); else if (tela === "cobrar") cobrar(); else if (tela === "inicio") inicio(); }
  // a tela mudou: sair da cobrança limpa o que estava nela
  function entrou(t) {
    tela = t;
    if (t !== "cobrar" && t !== "imagem") { venda = aberta = null; C = vazia(); $("v-cliente").value = $("v-dia").value = ""; }
    if (t === "imagem" && !atual) return ir("inicio");
    if (t === "financeiro") { mes = mesAtual(); abrirGasto(false); }
    C ||= vazia(); mudou();
  }
  return { orcamento, cobrarPeca, ligar, mudou, entrou, volta: () => (atual?.volta === "cobrar" ? "financeiro" : atual?.volta) };
};
