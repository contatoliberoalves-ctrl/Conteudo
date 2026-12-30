/* As telas do aplicativo: início, calcular, peças e custos. As do dinheiro (financeiro, cobrar e a imagem do orçamento) estão em tela-dinheiro.js.
   A conta está em calculo.js; links e arquivos, em links.js e leitor.js; a leitura do site do modelo, em funcao.ts (conector "Leitor 3d").
   Quem procura peças parecidas à venda e lê o print do fatiador é o Claude de quem usa a página (`sample`, com pesquisa na web e com imagem).
   Banco da página: `config/geral` (os custos do dono) e `pecas/<id>` (uma peça por documento). As fotos ficam nos arquivos da página (`assets`). */
{
  const P = window.Preco3D, L = window.Leitor3D;
  const $ = id => document.getElementById(id);
  const el = (tag, props = {}, ...filhos) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (k === "value" || k === "checked") e[k] = v;
      else if (v !== null && v !== false) e.setAttribute(k, v === true ? "" : v);
    }
    e.append(...filhos.filter(x => x !== null && x !== undefined));
    return e;
  };
  const svg = (tag, attrs = {}, ...filhos) => {
    const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    e.append(...filhos);
    return e;
  };
  const guarda = (chave, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(chave)); localStorage.setItem(chave, JSON.stringify(v)); } catch { return null; } };
  const limpo = o => JSON.parse(JSON.stringify(o));
  const dec = v => (Number.isFinite(v) ? String(Math.round(v * 100) / 100).replace(".", ",") : "");
  const reais = v => (Number.isFinite(v) ? new Intl.NumberFormat("pt-BR", { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 4, useGrouping: false }).format(v) : "");
  const lido = v => { const n = P.lerNumero(v); return Number.isFinite(n) && n > 0 ? n : 0; };
  const semAcento = t => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const novoId = () => "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const junta = l => (l.length > 1 ? l.slice(0, -1).join(", ") + " e " + l[l.length - 1] : l[0] || "");
  const foco = id => { const e = $(id); return e && document.activeElement === e; };
  const trilha = t => semAcento(t).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  /* ---------- estado ---------- */
  const EXEMPLO = { nome: "Vaso de mesa", filamentos: [{ id: "petg", tipo: "PETG", gramas: 130 }], horas: 6, minutos: 20, porImpressao: 1, trabalho: 10, extras: [{ nome: "Caixa e etiqueta", valor: 3.5 }], exemplo: true };
  let S = { peca: limpo(EXEMPLO), id: null, se: "", sujo: false }; // a peça aberta
  let salvo = {}, pecas = [], R = null, tela = "";
  const cfg = () => P.completar(salvo);
  const nova = () => { const c = cfg(), f = P.acharFilamento(c); return { nome: "", filamentos: [{ id: f.id, tipo: f.tipo, gramas: 0 }], horas: 0, minutos: 0, porImpressao: 1, trabalho: c.trabalho, extras: [] }; };

  let tRascunho;
  const gravarRascunho = () => { clearTimeout(tRascunho); tRascunho = 0; guarda("preco3d-rascunho", S); };
  const rascunho = () => { clearTimeout(tRascunho); tRascunho = setTimeout(gravarRascunho, 300); };
  addEventListener("pagehide", () => tRascunho && gravarRascunho());
  function mexeu() { if (S.peca.exemplo) { delete S.peca.exemplo; recado(""); } S.sujo = true; mostrar(); rascunho(); }
  function usar(peca, id = null, sujo = true) { vez++; $("form-link").classList.remove("lendo"); pararBusca(); S = { peca, id, se: "", sujo }; preencher(); rascunho(); }

  /* ---------- recados e avisos ---------- */
  function recado(texto, botoes = []) {
    const r = $("recado");
    r.replaceChildren(); r.hidden = !texto;
    if (!texto) return;
    r.append(el("p", {}, ...[].concat(texto)));
    if (botoes.length) r.append(el("div", { class: "botoes" }, ...botoes.map(([t, f]) => el("button", { type: "button", class: "leve", onclick: f }, t))));
  }
  let tAviso;
  function avisar(texto, botao, acao) {
    const a = $("aviso");
    a.replaceChildren(el("span", {}, texto), botao ? el("button", { type: "button", onclick: () => { a.hidden = true; acao(); } }, botao) : "");
    a.hidden = false; clearTimeout(tAviso); tAviso = setTimeout(() => (a.hidden = true), botao ? 9000 : 4000);
  }

  /* ---------- foto ---------- */
  // Enquanto a peça não é salva, a foto é um data: dentro dela. Ao salvar, vira um arquivo da página e a peça guarda só o id.
  const locais = {}; // id → data:, para a foto não piscar logo depois de salvar
  const ehData = f => typeof f === "string" && /^data:image\/(webp|jpeg|png);base64,[\w+/]+=*$/.test(f);
  const urlFoto = p => (ehData(p.foto) ? p.foto : typeof p.foto === "string" && /^[\w-]{8,64}$/.test(p.foto) ? locais[p.foto] || "/_blob/" + p.foto : "");
  const pedir = async n => { try { return (await window.claude?.use?.(n)) || null; } catch { return null; } };
  let arquivos = null;
  async function subirFoto(f) {
    try {
      const [tipo, b] = f.slice(5).split(";base64,"), { id } = await (await (arquivos ||= pedir("assets"))).upload(new Blob([Uint8Array.from(atob(b), x => x.charCodeAt(0))], { type: tipo }));
      locais[id] = f;
      return id;
    } catch { return null; }
  }
  // apaga o arquivo quando nenhuma peça usa mais aquela foto
  async function largarFoto(id) {
    if (!id || ehData(id) || S.peca.foto === id || pecas.some(x => x.p.foto === id)) return;
    try { await (await (arquivos ||= pedir("assets")))?.delete(id); } catch { /* sobra um arquivo sem uso */ }
  }
  // imagem (ou só a `caixa` dela, em frações: esquerda, topo, direita, base) → JPEG de até 960 px em fundo claro (a imagem do fatiador vem com fundo transparente)
  async function reduzir(arq, [a, b, d, e] = [0, 0, 1, 1]) {
    const i = await createImageBitmap(arq), w = (d - a) * i.width, h = (e - b) * i.height, k = Math.min(1, 960 / Math.max(w, h)), c = el("canvas"), x = c.getContext("2d");
    c.width = Math.round(w * k) || 1; c.height = Math.round(h * k) || 1;
    x.fillStyle = "#ececea"; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, a * i.width, b * i.height, w, h, 0, 0, c.width, c.height); i.close();
    return c.toDataURL("image/jpeg", 0.84);
  }
  // o desenho de quando não há foto: um vaso saindo da impressora
  {
    const k = [0.6, 0.78, 0.93, 1, 0.97, 0.86, 0.7, 0.6, 0.62, 0.74], N = 27, v = $("vaso");
    v.append(svg("rect", { x: 18, y: 172, width: 164, height: 7, rx: 3.5, style: "fill:var(--borda)" }), svg("path", { d: "M128 172h42l-14-6h-32z", style: "fill:rgb(0 0 0/.16)" }));
    for (let n = 0; n < N; n++) {
      const t = (n / (N - 1)) * (k.length - 1), i = Math.min(k.length - 2, Math.floor(t)), u = t - i, r = 47 * (k[i] + (k[i + 1] - k[i]) * u * u * (3 - 2 * u)), y = 167 - n * 4.8;
      v.append(svg("rect", { x: 100 - r, y, width: 2 * r, height: 4.2, rx: 2.1, fill: "#fc6d01" }), svg("rect", { x: 100 + r * 0.34, y, width: r * 0.66, height: 4.2, rx: 2.1, fill: "#d05700" }));
    }
    v.append(svg("path", { transform: "translate(100 39)", d: "M-2.5 0h5l4.5-8h-14zM-9-14H9v6H-9zM-15-30a3 3 0 0 1 3-3h24a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3h-24a3 3 0 0 1-3-3z", style: "fill:var(--borda)" }));
  }
  const desenho = () => svg("svg", { "aria-hidden": "true" }, svg("use", { href: "#vaso" }));
  function mostrarFoto() {
    const u = urlFoto(S.peca);
    for (const i of [$("r-foto"), $("b-foto")]) { if (!u) i.removeAttribute("src"); else if (i.getAttribute("src") !== u) i.src = u; i.hidden = !u; }
    $("r-foto").alt = u ? `Foto de ${S.peca.nome || "peça sem nome"}` : "";
    $("r-vaso").toggleAttribute("hidden", !!u);
    $("foto-texto").textContent = u ? "Trocar foto" : "Colocar foto";
  }
  $("r-foto").addEventListener("error", () => { $("r-foto").hidden = $("b-foto").hidden = true; $("r-vaso").removeAttribute("hidden"); });
  const porFoto = (p, arq, caixa) => reduzir(arq, caixa).then(f => { p.foto = f; if (S.peca === p) { mostrarFoto(); rascunho(); } });
  $("foto-arquivo").addEventListener("change", e => {
    const a = e.target.files[0], p = S.peca;
    e.target.value = "";
    if (a) porFoto(p, a).then(() => S.peca === p && mexeu(), () => avisar("Não consegui abrir essa imagem. Tente uma foto em JPG ou PNG."));
  });

  /* ---------- para onde vai o preço ---------- */
  // "129,3 g de PETG em 2 cores"
  function porTipo(linhas) {
    const m = new Map();
    for (const l of linhas) { const x = m.get(l.filamento.nome) || [0, 0]; m.set(l.filamento.nome, [x[0] + l.gramas, x[1] + 1]); }
    return [...m].map(([nome, [g, n]]) => `${P.numero(g, 1)} g de ${nome}${n > 1 ? ` em ${n} cores` : ""}`);
  }
  const PARTES = [["material", "Filamento"], ["impressora", "Impressora"], ["trabalho", "Seu trabalho"], ["extras", "Extras"], ["taxa", "Taxa"], ["lucro", "Lucro"]];
  function desenhar(explica) {
    const valor = { ...R.partes, impressora: R.partes.impressora + R.partes.perdas }, l = PARTES.filter(([k]) => valor[k] > 0.004);
    $("faixa").replaceChildren(...l.map(([k]) => el("i", { class: "p-" + k, style: `flex-grow:${valor[k].toFixed(3)}` })));
    $("partes").replaceChildren(...l.map(([k, nome]) => el("li", {}, el("i", { class: "p-" + k }), el("div", {}, el("b", {}, nome), el("small", {}, explica[k])), el("strong", {}, P.moeda(valor[k])))));
  }

  /* ---------- resultado ---------- */
  const textoFaixa = f => `${P.numero(f.taxa)}%${f.fixo ? " + " + P.moeda(f.fixo) : ""}`;
  const faixaDe = (canal, preco) => canal.faixas.find(f => !f.ate || preco <= f.ate) || canal.faixas[canal.faixas.length - 1];
  const resumoCanal = c => (c.faixas.length === 1 ? (c.faixas[0].taxa || c.faixas[0].fixo ? textoFaixa(c.faixas[0]) : "sem taxa") : c.faixas.map(f => textoFaixa(f) + (f.ate ? ` até ${P.moeda(f.ate)}` : " acima disso")).join("; "));

  function mostrar() {
    const c = cfg(), p = S.peca, q = P.moeda;
    R = P.calcular(p, c);
    const n = R.porImpressao, div = n > 1 ? `, dividido por ${n} peças` : "", i = c.impressora, fx = faixaDe(R.canal, R.preco), sobre = R.custo > 0 ? (R.lucro / R.custo) * 100 : 0;
    $("r-nome").textContent = p.nome || "Peça sem nome";
    $("r-preco").textContent = $("b-preco").textContent = q(R.preco);
    $("r-preco").style.setProperty("--n", q(R.preco).length);
    $("r-sub").textContent = R.gramas > 0 && R.horas > 0 ? `por peça · ${R.canal.nome}${p.estimado ? " · peso e tempo estimados" : ""}` : "Falta o peso ou o tempo de impressão.";
    $("r-custo").textContent = q(R.custo);
    $("r-lucro").textContent = q(R.lucro);
    $("r-hora").textContent = q(R.porHora);
    $("b-lucro").textContent = `Lucro de ${q(R.lucro)}`;
    const gasto = c.impressora.preco / Math.max(1, i.vida) + i.manutencao;
    desenhar({
      material: `${junta(porTipo(R.linhas))}${div}.`,
      impressora: `${P.tempo(R.horas)}: ${q(R.detalhe.energia)} de energia, ${q(R.detalhe.desgaste)} de desgaste e ${q(R.partes.perdas)} de impressões perdidas.`,
      trabalho: `${P.numero(p.trabalho || 0)} min da sua hora de ${q(c.maoDeObra)}${div}.`,
      extras: junta((p.extras || []).filter(e => e.valor > 0).map(e => e.nome || "Extra")) + ".",
      taxa: `${R.canal.nome} fica com ${textoFaixa(fx)}.`,
      lucro: `${P.numero(sobre, 0)}% sobre o custo, já arredondado.`,
    });

    const linha = (nome, det, v, total) => el("tr", total ? { class: "total" } : {}, el("td", {}, nome, det ? el("small", {}, det) : null), el("td", {}, q(v)));
    $("tabela").replaceChildren(
      ...R.linhas.map(l => linha(l.filamento.nome, `${P.numero(l.gramas, 1)} g a ${q(l.filamento.precoKg)} o quilo${div}`, l.valor / n)),
      linha("Energia", `${P.tempo(R.horas)} a ${P.numero(i.watts)} W${div}`, R.detalhe.energia),
      linha("Desgaste da impressora", `${q(gasto)} por hora${div}`, R.detalhe.desgaste),
      linha("Impressões perdidas", `${P.numero(c.perdas)}% do filamento, da energia e do desgaste`, R.partes.perdas),
      linha("Seu trabalho", `${P.numero(p.trabalho || 0)} min a ${q(c.maoDeObra)} a hora${div}`, R.partes.trabalho),
      ...(p.extras || []).filter(e => e.valor > 0).map(e => linha(e.nome || "Extra", "", e.valor)),
      linha("Custo", "", R.custo, true),
      linha("Taxa", `${R.canal.nome}: ${textoFaixa(fx)}`, R.taxa),
      linha("Lucro", `${P.numero(sobre, 0)}% sobre o custo`, R.lucro),
      linha("Preço", "", R.preco, true),
    );

    const falta = [...new Set(R.linhas.filter(l => !c.conferidos["fil:" + l.filamento.id]).map(l => l.filamento.nome))].map(x => "o " + x);
    for (const [k, t] of [["impressora.preco", "a impressora"], ["energia", "a energia"], ["maoDeObra", "a sua hora de trabalho"]]) if (!c.conferidos[k]) falta.push(t);
    $("medias").replaceChildren(...(falta.length ? [`Usei valores médios para ${junta(falta)}. `, el("a", { href: "#custos" }, "Colocar os meus valores")] : []));
    $("salvar").textContent = S.id ? "Salvar alterações" : "Salvar peça";
    mostrarSe(); mostrarParecidos();
  }

  function mostrarSe() {
    const v = lido(S.se), o = $("se-r"), s = v ? P.seVender(v, R) : 0;
    $("se-usar").hidden = !(v >= 1 && R.custo > 0 && s >= 0 && Math.round(v) !== R.preco);
    o.classList.toggle("ruim", v > 0 && s < -0.004);
    o.textContent = !(R.custo > 0) ? "" : !v ? `Abaixo de ${P.moeda(R.minimo)} você perde dinheiro.` : s < -0.004 ? `Prejuízo de ${P.moeda(-s)} por peça.` : `Sobram ${P.moeda(s)} por peça, ${P.numero((s / R.custo) * 100, 0)}% sobre o custo.`;
  }

  // Fecha a peça num preço escolhido; a margem se ajusta para dar nele. `base` guarda a margem da conta do dono, que é a que entra no preço sugerido.
  function usarPreco(v) {
    const p = S.peca, antes = { lucro: p.lucro, arredondar: p.arredondar, base: p.base };
    p.base ??= { lucro: R.margem, arredondar: p.arredondar || "" }; Object.assign(p, P.paraPreco(v, R)); mexeu(); $("lucro").value = dec(p.lucro); escolhas();
    avisar(R.preco === v ? `Preço mudado para ${P.moeda(v)}.` : `Em ${R.canal.nome}, ${P.moeda(R.preco)} deixa o mesmo lucro, por causa das taxas.`, "Desfazer", () => { if (S.peca !== p) return; Object.assign(p, antes); preencher(); rascunho(); });
  }

  // o orçamento é uma imagem com a foto da peça, mais o texto para o WhatsApp
  function orcar(p, r, preco, volta) {
    const mat = junta([...new Set(r.linhas.filter(l => l.gramas > 0).map(l => l.filamento.tipo))]);
    dinheiro.orcamento({ volta, peca: p.nome || "Peça", det: "Impressão 3D" + (mat ? " em " + mat : ""), cada: preco, lucro: v => P.seVender(v, r), foto: urlFoto(p) });
  }
  const semNumeros = () => { if (R.gramas > 0 && R.horas > 0) return false; avisar("Informe o peso e o tempo para ter o preço."); $(R.gramas > 0 ? "horas" : "gramas").focus(); return true; };
  $("orcar").addEventListener("click", () => semNumeros() || orcar(S.peca, R, R.preco, "calcular"));
  $("cobrar-peca").addEventListener("click", () => {
    if (semNumeros()) return;
    const x = pecas.find(k => k.id === S.id), igual = x && !S.sujo && (!x.p.resultado || x.p.resultado.preco === R.preco); // cobra sempre o preço que está na tela
    if (igual) dinheiro.cobrarPeca(S.id); else dinheiro.cobrarPeca(S.id, S.peca, R);
  });
  async function copiar(t, ok) { try { await navigator.clipboard.writeText(t); avisar(ok); } catch { avisar("Não consegui copiar. Segure o dedo no texto e copie."); } }

  /* ---------- formulário ---------- */
  const pilula = (grupo, valor, texto, marcada, aoMarcar) => el("label", {}, el("input", { type: "radio", name: grupo, value: valor, checked: marcada, onchange: aoMarcar }), el("span", {}, texto));

  function linhasFilamento() {
    const c = cfg(), l = S.peca.filamentos;
    $("filamentos").replaceChildren(...l.map((f, i) => {
      const s = el("select", { "aria-label": `Filamento ${i + 1}`, onchange: e => { const x = c.filamentos.find(k => k.id === e.target.value); f.id = x.id; f.tipo = x.tipo; mexeu(); } }, ...c.filamentos.map(x => new Option(x.nome, x.id)));
      s.value = P.acharFilamento(c, f).id;
      const g = el("input", { inputmode: "decimal", "aria-label": `Gramas do filamento ${i + 1}`, value: f.gramas ? dec(f.gramas) : "", oninput: e => { f.gramas = lido(e.target.value); mexeu(); } });
      if (i === 0) g.id = "gramas";
      return el("div", { class: "item", ...(l.length === 1 ? { style: "grid-template-columns:1fr 118px" } : {}) }, s, el("span", { class: "caixa" }, g, el("i", {}, "g")),
        l.length > 1 ? el("button", { type: "button", class: "tira-fora", "aria-label": `Tirar o filamento ${i + 1}`, onclick: () => { l.splice(i, 1); linhasFilamento(); mexeu(); } }) : null);
    }));
  }
  function linhasExtras(novo) {
    const l = S.peca.extras || (S.peca.extras = []);
    $("extras").replaceChildren(...l.map((x, i) => el("div", { class: "item" },
      el("span", { class: "caixa" }, el("input", { "aria-label": `Nome do extra ${i + 1}`, maxlength: 40, value: x.nome || "", placeholder: "Nome", oninput: e => { x.nome = e.target.value; mexeu(); } })),
      el("span", { class: "caixa" }, el("i", {}, "R$"), el("input", { inputmode: "decimal", "aria-label": `Valor do extra ${i + 1}`, value: x.valor ? reais(x.valor) : "", oninput: e => { x.valor = lido(e.target.value); mexeu(); } })),
      el("button", { type: "button", class: "tira-fora", "aria-label": `Tirar o extra ${i + 1}`, onclick: () => { l.splice(i, 1); linhasExtras(); mexeu(); } }))));
    if (novo) $("extras").lastElementChild.querySelector("input").focus();
  }
  function escolhas() {
    const c = cfg(), p = S.peca, margem = p.lucro ?? c.lucro, canal = c.canais.find(x => x.id === p.canal) || c.canais.find(x => x.id === c.canal) || c.canais[0];
    $("lucros").replaceChildren(...[50, 100, 150, 200].map(v => pilula("lucros", v, v + "%", v === margem, () => { p.lucro = v; delete p.base; $("lucro").value = dec(v); mexeu(); })));
    $("canais").replaceChildren(...c.canais.map(x => pilula("canais", x.id, x.nome, x === canal, () => { p.canal = x.id; $("canal-dica").textContent = `Taxa: ${resumoCanal(x)}.`; mexeu(); })));
    $("canal-dica").textContent = `Taxa: ${resumoCanal(canal)}.`;
    $("arredondar").value = P.calcular(p, c).modo;
  }
  function mostrarOrigem() {
    const p = S.peca, o = $("origem"), l = p.link ? L.reconhecer(p.link) : null, itens = [];
    if (l && /^https?:/.test(l.url)) itens.push(el("a", { href: l.url, target: "_blank", rel: "noopener" }, `Ver no ${l.nome}`), ". ");
    if (p.perfil) itens.push(`Perfil: ${p.perfil}. `);
    if (p.original) { const a = p.ajustes || {}; itens.push(`No ${l ? "site" : "arquivo"}: ${P.numero(p.original.gramas, 1)} g de ${p.original.tipo} e ${P.tempo(p.original.segundos / 3600)}${a.paredes ? `, com ${a.paredes} paredes e ${P.numero(a.preenchimento || 0)}% de preenchimento` : ""}. `); }
    if (p.estimado) itens.push(`Abaixo, a estimativa para a sua ${cfg().impressora.nome} em ${P.acharFilamento(cfg(), p.filamentos[0]).tipo}, com 2 paredes e 15%.`);
    if (p.print) itens.push(p.print === "fatiador" ? "Peso e tempo puxados do fatiador." : "Peso e tempo tirados do print do fatiador.");
    o.replaceChildren(...itens); o.hidden = !itens.length;
    // o site oferece mais de um perfil: deixa trocar
    const v = doSite && doSite.link === p.link && doSite.perfis.length > 1 ? doSite : null;
    $("perfis").hidden = !v;
    if (v) { $("perfil").replaceChildren(...v.perfis.map(x => new Option(`${P.numero(x.gramas, 0)} g, ${P.tempo(x.segundos / 3600)} · ${x.nome || "sem nome"}`, x.ids[0]))); $("perfil").value = v.usado; }
  }
  // O projeto pode ter várias mesas (partes da peça ou peças diferentes): "Todas" ou só as que a pessoa marcar.
  const miniaturas = new Map(); // mesasId → a imagem de cada mesa, só enquanto a página está aberta
  function mostrarMesas() {
    const l = S.peca.mesas || [], g = $("mesas-lista"), id = S.peca.mesasId || "", todas = l.every(m => m.usar);
    $("mesas").hidden = l.length < 2;
    if (l.length < 2) return g.replaceChildren();
    if (g.dataset.de !== id || g.children.length !== l.length + 1) {
      const fotos = miniaturas.get(id) || [], botao = (i, nome, fig) => el("button", { type: "button", onclick: () => marcarMesa(i) }, el("span", { class: "figura" }, fig), el("b", {}, nome), el("small"));
      g.dataset.de = id;
      g.replaceChildren(botao(-1, "Todas", String(l.length)), ...l.map((m, i) => botao(i, m.nome || `Mesa ${i + 1}`, fotos[i] ? el("img", { src: fotos[i], alt: "" }) : String(i + 1))));
      $("mesas-titulo").textContent = `Este projeto tem ${l.length} mesas. Qual entra na sua peça?`;
    }
    // os números são os mesmos que vão para o peso e o tempo, já convertidos para a impressora do dono
    [...g.children].forEach((b, i) => {
      const r = P.medir((i ? [l[i - 1]] : l).map(m => ({ ...m, usar: true })), S.peca.ajustes, cfg()), h = P.tempo(P.horasDe(r));
      b.setAttribute("aria-pressed", String(i ? !todas && l[i - 1].usar : todas)); b.querySelector("small").textContent = i ? `${P.numero(r.filamentos.reduce((s, f) => s + f.gramas, 0), 1)} g, ${h}` : h;
    });
  }
  function marcarMesa(i) {
    const p = S.peca, l = p.mesas, todas = l.every(m => m.usar);
    if (i < 0) l.forEach(m => (m.usar = true)); else if (todas) l.forEach((m, k) => (m.usar = k === i)); else l[i].usar = !l[i].usar;
    if (!l.some(m => m.usar)) l.forEach(m => (m.usar = true));
    Object.assign(p, P.medir(l, p.ajustes, cfg())); S.sujo = true; preencher(); rascunho();
  }
  function preencher() {
    const p = S.peca, c = cfg();
    $("nome").value = p.nome || "";
    for (const k of ["horas", "minutos", "porImpressao", "trabalho"]) $(k).value = p[k] || p[k] === 0 ? dec(p[k]) : "";
    $("lucro").value = dec(p.lucro ?? c.lucro);
    $("se").value = S.se;
    linhasFilamento(); linhasExtras(); escolhas(); mostrarOrigem(); mostrarMesas(); mostrar(); mostrarFoto();
  }

  $("nome").addEventListener("input", e => { S.peca.nome = e.target.value; mexeu(); });
  for (const k of ["horas", "minutos", "porImpressao", "trabalho"]) $(k).addEventListener("input", e => { S.peca[k] = lido(e.target.value); mexeu(); });
  $("lucro").addEventListener("input", e => { S.peca.lucro = lido(e.target.value); delete S.peca.base; for (const r of $("lucros").querySelectorAll("input")) r.checked = +r.value === S.peca.lucro; mexeu(); });
  for (const [k, t] of Object.entries(P.MODOS)) $("arredondar").append(new Option(t, k));
  $("arredondar").addEventListener("change", e => { S.peca.arredondar = e.target.value; mexeu(); });
  $("se").addEventListener("input", e => { S.se = e.target.value; mostrarSe(); rascunho(); });
  $("mais-cor").addEventListener("click", () => { const f = P.acharFilamento(cfg()); S.peca.filamentos.push({ id: f.id, tipo: f.tipo, gramas: 0 }); linhasFilamento(); $("filamentos").lastElementChild.querySelector("input").focus(); mexeu(); });
  $("mais-extra").addEventListener("click", () => { (S.peca.extras ||= []).push({ nome: "", valor: 0 }); linhasExtras(true); });
  $("nova").addEventListener("click", () => {
    const antes = S;
    ir("calcular"); usar(nova(), null, false); recado(""); $("link").value = "";
    avisar("Peça nova, tudo zerado.", "Desfazer", () => { S = antes; preencher(); rascunho(); });
    scrollTo({ top: 0 }); $("link").focus({ preventScroll: true });
  });
  $("dados").addEventListener("submit", e => e.preventDefault());

  /* ---------- peças parecidas à venda ---------- */
  // Só entra na lista o anúncio com preço e com endereço de um site que a pesquisa achou: preço tirado da memória fica de fora.
  const LOJAS = [
    ["Shopee", t => "https://shopee.com.br/search?keyword=" + encodeURIComponent(t)],
    ["Mercado Livre", t => "https://lista.mercadolivre.com.br/" + trilha(t)],
    ["Elo7", t => "https://www.elo7.com.br/lista/" + trilha(t)],
    ["Google", t => "https://www.google.com/search?tbm=shop&q=" + encodeURIComponent(t)],
  ];
  $("lojas").append(...LOJAS.map(([nome]) => el("a", { target: "_blank", rel: "noopener noreferrer" }, nome)));
  const curto = (t, n) => String(t ?? "").replace(/\s+/g, " ").trim().slice(0, n);
  const dominio = u => { try { const x = new URL(u); return x.protocol === "https:" ? x.hostname.split(".").slice(/\.(com|net|org)\.br$/.test(x.hostname) ? -3 : -2).join(".") : ""; } catch { return ""; } };
  // o que a pessoa escreveu; senão, o nome em português que veio da última busca; senão, o nome da peça
  const termoDe = p => curto(String(p.termo ?? p.parecidos?.termo ?? p.nome ?? "").replace(/[^\p{L}\p{N}.,-]+/gu, " "), 80);
  const pergunta = (termo, gramas) => `Procure na internet peças à venda no Brasil parecidas com a minha, para eu comparar o preço.
A minha peça: "${termo}", impressa em 3D${gramas > 0 ? `, com cerca de ${P.numero(gramas, 0)} g de plástico` : ""}.
Se o nome estiver em inglês ou for o de um modelo, procure pelo que a peça é, em português, do jeito que se procura numa loja.
Faça uma busca com "impressão 3D" e outra com "elo7", onde há muita peça impressa em 3D. Depois tente Mercado Livre, Shopee, Magalu e lojas de impressão 3D.
Primeiro as que têm o mesmo tema e servem para a mesma coisa. Se forem menos de quatro, complete com peças impressas em 3D que servem para a mesma coisa, com outro tema. Deixe de fora o que só tem "3D" no nome, como luz com efeito 3D. Três bem parecidas valem mais que oito forçadas.
Use só preços em reais que você viu nos resultados desta pesquisa, de uma unidade. Nunca estime nem converta preço. Deixe de fora kits, impressoras, filamentos e arquivos para imprimir.
Responda só com este JSON, sem nada antes nem depois:
{"termo":"2 a 4 palavras em português para procurar na loja","itens":[{"nome":"nome curto do anúncio","preco":46.54,"loja":"Elo7","detalhe":"15 cm, PLA","impressa":true,"url":"https://…"}]}
Traga até 8 itens, de lojas diferentes se der. "detalhe" é só o tamanho ou o material, ou fica vazio. "url" é a página onde você viu o preço. "impressa" só é true quando o anúncio diz que é impressão 3D. Se não achar nenhuma parecida com preço, mande "itens":[].`;

  // o primeiro JSON inteiro que houver na resposta
  function acharJson(t) {
    for (let i = t.indexOf("{"); i >= 0; i = t.indexOf("{", i + 1)) try { return JSON.parse(t.slice(i, t.lastIndexOf("}") + 1)); } catch { /* tenta da próxima chave */ }
    return null;
  }
  function entender({ text, sources }) {
    const d = acharJson(text), achados = new Set((sources || []).map(s => dominio(s.url)).filter(Boolean)), vistos = new Set();
    const itens = [].concat(d?.itens || []).map(x => {
      const url = String(x?.url ?? ""), l = L.reconhecer(url);
      return { nome: curto(x?.nome, 90), preco: Math.round(P.lerNumero(x?.preco) * 100) / 100, loja: l?.loja ? l.nome : curto(x?.loja, 24) || dominio(url), detalhe: curto(x?.detalhe, 50), impressa: x?.impressa === true, url };
    }).filter(x => { const k = x.nome + x.preco; return x.nome && x.preco >= 1 && x.preco < 1e5 && achados.has(dominio(x.url)) && !vistos.has(k) && vistos.add(k); });
    return { termo: curto(d?.termo, 60), itens: itens.slice(0, 10) };
  }

  // a conta do dono entra com a margem dele, e não com a que sobrou de um preço já escolhido: senão, a cada toque a sugestão andaria mais um pouco
  // `base`: a margem e o arredondamento de antes de escolher um preço, para a sugestão não mudar com a escolha
  const sugestao = itens => { const r = S.peca.base ? P.calcular({ ...S.peca, ...S.peca.base }, cfg()) : R; return P.sugerir(itens, r, r.preco); };

  function mostrarParecidos() {
    const p = S.peca, t = termoDe(p), b = p.parecidos, q = v => P.moeda(Math.round(v)).replace(" ", "\u00a0"), meu = R.gramas > 0 && R.horas > 0 ? R.preco : 0;
    if (!foco("termo")) $("termo").value = t;
    $("lojas").hidden = !t;
    LOJAS.forEach(([, url], i) => ($("lojas").children[i + 1].href = url(/3d/i.test(t) ? t : t + " 3d")));
    const l = (b?.itens || []).filter(x => dominio(x.url) && x.preco > 0).sort((x, y) => x.preco - y.preco), n = l.length, abaixo = l.filter(x => x.preco < meu).length, acima = l.filter(x => x.preco > meu).length;
    const linhas = l.map(x => el("li", {}, el("a", { href: x.url, target: "_blank", rel: "noopener noreferrer" }, el("b", {}, x.nome), el("small", {}, [x.loja, x.detalhe, x.impressa && "impressa em 3D"].filter(Boolean).join(" · "))), el("strong", {}, q(x.preco))));
    if (n && meu) linhas.splice(n - acima, 0, el("li", { class: "sua" }, el("b", {}, "A sua peça"), el("strong", {}, q(meu))));
    $("vendas").replaceChildren(...linhas);
    $("par-resumo").textContent = !n ? "" : (n > 1 ? `Achei ${n}, de ${q(l[0].preco)} a ${q(l[n - 1].preco)}.` : `Achei uma, por ${q(l[0].preco)}.`)
      + (!meu ? "" : !abaixo ? " A sua é a mais barata." : !acima ? " A sua é a mais cara." : ` A sua é mais cara que ${abaixo} e mais barata que ${acima}.`);
    const s = meu && sugestao(l);
    $("sugestao").hidden = !s;
    if (s) {
      $("sug-preco").textContent = q(s.preco);
      $("sug-porque").textContent = (s.abaixo ? "A média com as parecidas daria prejuízo. Este é o menor preço que paga os seus gastos." : `É a média entre ${s.n > 1 ? `as parecidas${s.so3d ? " impressas em 3D" : ""}, que saem por ${q(s.mercado)},` : `a única parecida, de ${q(s.mercado)},`} e a sua conta de gastos mais lucro, que dá ${q(s.conta)}.${s.fora ? ` Deixei de fora ${s.fora > 1 ? `${s.fora} com preço muito diferente` : "uma com preço muito diferente"}.` : ""}`) + ` Sobram ${P.moeda(Math.max(0, P.seVender(s.preco, R)))} por peça.`;
      $("sug-usar").hidden = s.preco === meu;
    }
    const dia = new Date(b?.quando);
    $("par-nota").textContent = n ? `Busca por “${b.termo}”${isNaN(dia) ? "" : ` em ${dia.toLocaleDateString("pt-BR")}`}. Confira o preço e o frete no anúncio.` : "";
  }

  let perguntar = null, olhar = null, busca = null; // o Claude que procura na internet, o que lê imagem e o controle da busca em andamento
  function ligarClaude() {
    const c = pedir("sample").then(async s => { const l = s && (await s.limits().catch(() => null)); return { busca: l?.webSearch ? s : null, imagem: l?.images ? { s, max: l.images.maxCount || 1 } : null }; });
    perguntar = c.then(x => x.busca); olhar = c.then(x => x.imagem);
    perguntar.then(s => ($("par-buscar").hidden = !s));
    olhar.then(s => { $("l-print").hidden = !s; $("l-corrigir").hidden = !s || !!desktop; });
  }
  const estadoBusca = (texto, botao, acao) => $("par-estado").replaceChildren(...(texto ? [el("span", {}, texto), ...(botao ? [el("button", { type: "button", class: "leve", onclick: acao }, botao)] : [])] : []));
  const fimBusca = (texto = "") => { busca = null; $("form-parecidos").classList.remove("lendo"); estadoBusca(texto); };
  function pararBusca() { busca?.abort(); fimBusca(); }
  async function procurar() {
    if (busca) return;
    const termo = termoDe(S.peca);
    if (!termo) { estadoBusca("Escreva o nome da peça para procurar."); return $("termo").focus(); }
    const esta = (busca = new AbortController());
    $("form-parecidos").classList.add("lendo");
    estadoBusca("Procurando na internet. Costuma levar até um minuto.", "Parar", pararBusca);
    const demora = setTimeout(() => busca === esta && estadoBusca("Ainda procurando. Se o Claude pediu permissão, escolha Permitir.", "Parar", pararBusca), 25000);
    try {
      const s = await perguntar;
      if (!s) throw { code: "web_search_unavailable" };
      const r = entender(await s(pergunta(termo, R.gramas / R.porImpressao), { webSearch: true, signal: esta.signal, cache: false }));
      if (busca !== esta) return;
      if (r.itens.length) S.peca.parecidos = { termo: r.termo || termo, quando: new Date().toISOString(), itens: r.itens }; else delete S.peca.parecidos;
      fimBusca(r.itens.length ? "" : `Não achei preço de “${termo}”. Tente um nome mais comum ou procure direto na loja.`);
      mostrarParecidos(); rascunho();
      if (S.id && !S.sujo) mudarPeca(S.id, { parecidos: S.peca.parecidos });
    } catch (e) {
      if (busca !== esta) return;
      const c = e?.code, fora = ["sampling_disabled", "not_declared", "capability_disabled", "capability_removed", "web_search_unavailable"].includes(c);
      if (fora || c === "not_granted") $("par-buscar").hidden = true;
      fimBusca(c === "not_granted" ? "A busca precisa da sua permissão para usar o Claude. Recarregue a página para tentar de novo ou procure direto na loja."
        : fora ? "A busca automática não funciona aqui. Procure direto na loja."
        : c === "rate_limited" ? "O limite de uso do Claude acabou por enquanto. Tente mais tarde ou procure direto na loja."
        : c === "session_expired" ? "Entre de novo no Claude e tente outra vez."
        : "A busca falhou. Tente de novo ou procure direto na loja.");
    } finally { clearTimeout(demora); }
  }
  $("form-parecidos").addEventListener("submit", e => { e.preventDefault(); procurar(); });
  $("sug-usar").addEventListener("click", () => { const s = sugestao(S.peca.parecidos?.itens); if (s) usarPreco(s.preco); });
  $("se-usar").addEventListener("click", () => { const v = lido(S.se); if (!v) return $("se").focus(); S.se = $("se").value = ""; usarPreco(Math.round(v)); });
  $("termo").addEventListener("input", e => { if (e.target.value.trim()) S.peca.termo = e.target.value; else delete S.peca.termo; mostrarParecidos(); rascunho(); });
  $("termo").addEventListener("change", e => (e.target.value = termoDe(S.peca)));

  /* ---------- link e arquivo ---------- */
  // A página não abre outros sites: quem lê o modelo é o conector, com a permissão do dono. Sem ele, o link vai pela conversa.
  const CONECTOR = "Leitor 3d";
  let ponte = null, vez = 0, doSite = null; // doSite: o último modelo lido, para trocar de perfil
  async function lerNoSite(l) {
    const mcp = await Promise.race([(ponte ||= pedir("mcp")), new Promise(r => setTimeout(r, 10000, null))]);
    if (!mcp) return { falta: "ponte" };
    try {
      const x = await mcp.callTool(CONECTOR, "ler_modelo_3d", { link: l.url + "#com-foto" }), r = x.payload, modelo = P.montar(r, cfg()), f = r.fotoDados || x.structuredContent?.fotoDados;
      if (ehData(f)) modelo.peca.foto = f;
      comMiniaturas(modelo);
      return { modelo, lido: r };
    } catch (e) {
      const c = e?.code, m = c === "tool_error" && e.result?.structuredContent;
      if (m?.codigo) return { falta: m.codigo === "rede" ? "tentar" : "dados", texto: String(m.mensagem) };
      if (["not_granted", "capability_disabled", "capability_removed", "held_export"].includes(c)) return { falta: "ponte" };
      if (["server_not_connected", "server_not_found", "needs_reauth", "selection_required"].includes(c)) return { falta: "conector" };
      if (["not_in_manifest", "consent_required", "approval_required", "blocked_by_policy", "cancelled"].includes(c)) return { falta: "tentar", texto: "A leitura do link não foi permitida." };
    }
    return { falta: "tentar", texto: `Não consegui ler o ${l.nome} agora.` };
  }
  function comMiniaturas({ peca, perfil }) {
    if (peca.mesas) miniaturas.set((peca.mesasId = novoId()), perfil.partes.map(q => (ehData(q.foto) ? q.foto : "")));
  }
  $("perfil").addEventListener("change", e => {
    const x = P.montar(doSite, cfg(), "", (doSite.usado = e.target.value)), m = x.peca;
    comMiniaturas(x);
    for (const k of ["perfil", "filamentos", "horas", "minutos", "original", "ajustes", "estimado", "mesas", "mesasId", "print"]) if (m[k] === undefined) delete S.peca[k]; else S.peca[k] = m[k];
    S.sujo = true; preencher(); rascunho();
  });

  $("form-link").addEventListener("submit", e => { e.preventDefault(); usarLink($("link").value); });
  async function usarLink(texto, outra) {
    const n = ++vez;
    const l = L.reconhecer(texto);
    if (!l) return recado("Não achei um link aí. Copie o endereço da página do modelo e cole no campo.");
    if (l.semModelo) return recado(`Esse link do ${l.nome} não é da página de um modelo. Abra o modelo que você quer e copie o endereço dele.`);
    const ja = pecas.find(x => { const k = x.p.link && L.reconhecer(x.p.link); return k && k.site === l.site && (l.id ? k.id === l.id && (!l.perfil || !k.perfil || k.perfil === l.perfil) : k.url === l.url); });
    if (ja && !outra) { abrir(ja.id); return recado("Esse link já estava calculado. Abri a peça.", [["Fazer outra peça com ele", () => usarLink(texto, true)]]); }
    const digitar = () => { usar({ ...nova(), link: l.url, site: l.nome }); recado(""); $("gramas").focus(); };
    const levar = () => copiar(l.url, "Link copiado. Agora é só colar na conversa com o Claude.");
    let r = {};
    if (l.le) {
      recado(`Lendo o modelo no ${l.nome}…`); $("form-link").classList.add("lendo");
      const demora = setTimeout(() => n === vez && recado(`Ainda lendo no ${l.nome}. Se o Claude pediu permissão, escolha Permitir.`), 8000);
      r = await lerNoSite(l); clearTimeout(demora);
      if (n !== vez) return; // já pediram outro link ou outra peça
      $("form-link").classList.remove("lendo");
    }
    if (r.modelo) {
      const antes = S;
      doSite = { ...r.lido, usado: r.modelo.perfil.ids[0] };
      ir("calcular"); usar(r.modelo.peca);
      scrollTo({ top: 0 });
      const doLink = c => recado(`Li o modelo no ${l.nome}. ${S.peca.mesas ? "Escolha a mesa que você vai vender. " : ""}${S.peca.estimado ? `O peso e o tempo são estimados${c ? `. Para o número certo, fatie a peça e ${c.jeito}` : ": confira no fatiador"}.` : "Confira o nome, o peso e o tempo e salve a peça."}`, c && S.peca.estimado ? [c.botao] : []);
      doLink(null); certo().then(c => c && S.peca === r.modelo.peca && S.peca.estimado && doLink(c));
      perguntar.then(s => s && S.peca === r.modelo.peca && procurar());
      if (antes.sujo) avisar("A peça que estava aberta saiu da tela.", "Desfazer", () => { S = antes; preencher(); rascunho(); recado(""); });
      return;
    }
    if (r.falta === "tentar") return recado(`${r.texto} Tente de novo ou mande o link na conversa com o Claude.`, [["Tentar de novo", () => usarLink(texto)], ["Copiar o link", levar], ["Digitar peso e tempo", digitar]]);
    if (r.falta === "dados") return recado(`${r.texto} Se já tem o arquivo fatiado, abra aqui.`, [["Digitar peso e tempo", digitar]]);
    if (r.falta === "conector") return recado([`Falta ligar o conector ${CONECTOR}, que lê o link para esta página. `, el("a", { href: "https://claude.ai/customize/connectors", target: "_blank", rel: "noopener" }, "Abrir os conectores"), ". Enquanto isso, mande o link na conversa com o Claude e a peça aparece aqui já com o preço."], [["Tentar de novo", () => usarLink(texto)], ["Copiar o link", levar], ["Digitar peso e tempo", digitar]]);
    const porque = l.le
      ? `É um modelo do ${l.nome}. Aqui a página não consegue abrir outros sites, mas o Claude consegue: mande o link na conversa e a peça aparece aqui já com o preço.`
      : l.loja
        ? `Anúncio de loja não mostra peso nem tempo de impressão. Mande o link na conversa com o Claude, que ele procura o modelo e estima, ou digite os números.`
        : `O site ${l.nome} não mostra peso e tempo de impressão. Baixe o modelo, fatie e abra o arquivo aqui, ou digite os números.`;
    recado(porque, [["Copiar o link", levar], ["Digitar peso e tempo", digitar]]);
  }

  async function abrirArquivo(arq) {
    if (!arq) return;
    const n = ++vez, c = cfg(), meu = P.acharFilamento(c).tipo;
    $("form-link").classList.remove("lendo"); ir("calcular"); scrollTo({ top: 0 });
    recado(`Lendo ${arq.name}…`);
    try {
      const r = await L.lerArquivo(arq, "", c.impressora.nome), malha = r.fonte === "malha", exato = await Promise.race([certo(), new Promise(ok => setTimeout(ok, 300, null))]);
      if (malha) for (const m of r.mesas) {
        const e = n === vez && (await Fatia3D.estimar(m.itens));
        if (n !== vez) return;
        if (!e) throw { codigo: "grande", message: `Esse modelo é grande demais para calcular aqui. Confira se ele está em milímetros ou ${exato ? `fatie e ${exato.jeito}` : "digite os números do fatiador"}.` };
        Object.assign(m, { segundos: e.segundos, filamentos: [{ tipo: meu, gramas: (e.mm3 / 1000) * P.densidade(meu) }] });
      }
      if (n !== vez) return; // já pediram outra coisa
      // `x`: a leitura; `outra`: os ajustes de quem fatiou, quando os números precisam ser convertidos para a impressora do dono
      const poe = (x, outra, estimado) => {
        const l = x.mesas.map(m => ({ nome: "", segundos: m.segundos, filamentos: m.filamentos, usar: true })), id = novoId(), varias = l.length > 1;
        if (varias) miniaturas.set(id, x.mesas.map(m => (m.foto ? URL.createObjectURL(m.foto) : "")));
        usar({ ...nova(), nome: r.nome.slice(0, 90), ...P.medir(l, outra, c), ...(varias ? { mesas: l, mesasId: id } : {}), ...(outra ? { ajustes: outra } : {}), ...(estimado ? { estimado: true } : {}) });
        if (r.foto) porFoto(S.peca, r.foto).catch(() => {});
        return `${P.numero(S.peca.filamentos.reduce((s, f) => s + f.gramas, 0), 1)} g e ${P.tempo(P.horasDe(S.peca))}${varias ? `, somando ${l.length} mesas. Escolha abaixo a que você vai vender` : ""}.`;
      };
      const dele = () => recado(`Usei os números que estavam no arquivo: ${poe(r.fatiado, null, false)}`), de = r.outra && `O arquivo veio fatiado para ${r.outra.impressora}`;
      const depois = exato ? `para o número certo, ${exato.jeito}` : "confira no fatiador", botoes = [exato?.botao, r.fatiado && ["Usar os números do arquivo", dele]].filter(Boolean);
      if (malha) recado(`Calculei pelo modelo para a sua impressora, com 2 paredes e 15% de preenchimento${r.suporte ? ", sem contar o suporte" : ""}: ${poe(r, null, true)} O tempo pode variar uns 15%: ${depois}.${r.fatiado ? ` ${de}, com ${P.numero(r.fatiado.gramas, 1)} g e ${P.tempo(r.fatiado.segundos / 3600)}.` : ""}`, botoes);
      else if (r.outra) recado(`${de}. Converti para a sua impressora: ${poe(r, r.outra, true)} É uma estimativa: ${depois}.`, botoes);
      else recado(`Li do arquivo fatiado: ${poe(r, null, false)}`);
    } catch (e) { if (n === vez) recado(e && e.codigo ? e.message : "Não consegui ler esse arquivo. Tente o .gcode ou o .3mf fatiado."); }
  }
  $("arquivo").addEventListener("change", e => { abrirArquivo(e.target.files[0]); e.target.value = ""; });
  addEventListener("dragover", e => { if ([...e.dataTransfer.types].some(t => t === "Files" || t === "text/uri-list")) { e.preventDefault(); document.body.classList.add("solta"); } });
  addEventListener("dragleave", e => { if (!e.relatedTarget) document.body.classList.remove("solta"); });
  addEventListener("drop", e => {
    document.body.classList.remove("solta");
    const f = e.dataTransfer.files[0], t = e.dataTransfer.getData("text/uri-list");
    if (!f && !t) return;
    e.preventDefault();
    if (f && /^image\//.test(f.type)) lerPrint(f); else if (f) abrirArquivo(f); else { $("link").value = t; ir("calcular"); usarLink(t); }
  });

  /* ---------- print do fatiador ---------- */
  // Serve para a peça que a própria pessoa criou, sem link nenhum, e para trocar a estimativa de um link pelo número certo.
  const PRINT = `A imagem é a tela de um fatiador de impressão 3D depois de fatiar (Anycubic Slicer Next, OrcaSlicer, Bambu Studio, Creality Print, PrusaSlicer, Cura ou outro), num print ou numa foto do monitor. Copie dela os números da impressão.
Responda só com um JSON neste formato, sem nada antes nem depois:
{"fatiador": true, "nome": texto, "horas": número, "minutos": número, "filamentos": [{"tipo": texto, "metros": número, "gramas": número}], "total": número, "caixa": [esquerda, topo, direita, base]}
- "horas" e "minutos": o tempo total da impressão. Dias viram horas.
- "filamentos": uma entrada por filamento usado, com os metros e as gramas dele. Se houver colunas separadas para modelo, suporte, purga e torre, some. "tipo" é só o material (PLA, PETG…) e fica vazio se não aparece. A linha do total não entra aqui.
- "total": as gramas da impressão inteira, se esse total aparece.
- Copie os números como estão, com todas as casas, trocando a vírgula decimal por ponto. O que não aparece na imagem é null: nunca estime nem calcule.
- "nome": o nome da peça ou do projeto, se aparece. "Sem título" fica vazio.
- "caixa": o retângulo justo em volta da peça desenhada, sem a mesa, em frações da largura e da altura da imagem, de 0 a 1. null se ela não aparece.
- Se houver uma segunda imagem, é a metade direita da primeira, ampliada. A "caixa" vale para a primeira.
- Se não for a tela de um fatiador, responda só {"fatiador": false}.`;
  // A imagem inteira e, quando ela é grande, também a metade direita, onde os fatiadores mostram o resumo: o Claude recebe cada uma reduzida.
  async function paraLer(arq, max) {
    const i = await createImageBitmap(arq);
    const parte = (x, w) => new Promise(r => { const k = Math.min(1, 2400 / Math.max(w, i.height)), c = el("canvas"); c.width = w * k; c.height = i.height * k; c.getContext("2d").drawImage(i, x, 0, w, i.height, 0, 0, c.width, c.height); c.toBlob(r, "image/jpeg", 0.92); });
    const l = [await parte(0, i.width)];
    if (max > 1 && i.width > i.height && i.width * i.height > 1.6e6) l.push(await parte(i.width / 2, i.width / 2));
    i.close();
    return l;
  }
  // `nesta`: os números vão para a peça aberta. Sem isso, só vão para ela se o que ela tem é estimativa; senão, começa outra peça.
  async function lerPrint(arq, nesta = false) {
    if (!arq) return;
    ir("calcular"); scrollTo({ top: 0 });
    const n = ++vez, para = new AbortController(), claude = await olhar, digitar = ["Digitar peso e tempo", () => { recado(""); $("gramas").focus(); }];
    $("form-link").classList.remove("lendo");
    if (!claude) return recado("Aqui eu não consigo ler imagem. Digite o peso e o tempo que aparecem no fatiador.", [digitar]);
    const espera = t => n === vez && recado(t, [["Parar", () => { para.abort(); vez++; recado(""); }]]);
    espera("Lendo o print. Costuma levar menos de um minuto.");
    const demora = setTimeout(espera, 15000, "Ainda lendo o print. Se o Claude pediu permissão, escolha Permitir.");
    let d = null, falha = "";
    try {
      const fotos = await paraLer(arq, claude.max).catch(() => { throw { code: "image_rejected" }; });
      d = acharJson((await claude.s(PRINT, { images: fotos, signal: para.signal, cache: false })).text);
    } catch (e) {
      const c = e?.code;
      falha = c === "not_granted" ? "Para ler o print, o Claude precisa da sua permissão. Recarregue a página e escolha Permitir."
        : c === "rate_limited" ? "O limite de uso do Claude acabou por enquanto. Digite o peso e o tempo ou tente mais tarde."
        : c === "session_expired" ? "Entre de novo no Claude e tente outra vez."
        : c === "image_rejected" ? "Não consegui abrir essa imagem. Tente um print em PNG ou JPG."
        : ["images_unavailable", "sampling_disabled", "not_declared", "capability_disabled", "capability_removed"].includes(c) ? "Aqui eu não consigo ler imagem. Digite o peso e o tempo que aparecem no fatiador."
        : "Não consegui ler o print agora. Tente de novo ou digite os números.";
    } finally { clearTimeout(demora); }
    if (n !== vez) return; // já pediram outra coisa
    if (falha) return recado(falha, [["Tentar de novo", () => lerPrint(arq, nesta)], digitar]);
    const x = d && d.fatiador !== false ? P.doPrint(d, cfg()) : null, g = x ? x.filamentos.reduce((s, f) => s + f.gramas, 0) : 0, t = x ? x.horas * 60 + x.minutos : 0;
    if (!g && !t) return recado("Não achei o peso e o tempo nessa imagem. Mande o print da tela do fatiador depois de fatiar, com o resumo de filamento e de tempo à vista.", [["Usar como foto da peça", () => { const p = S.peca; recado(""); porFoto(p, arq).then(() => S.peca === p && mexeu(), () => {}); }], digitar]);
    const dados = { ...(g ? { filamentos: x.filamentos } : {}), ...(t ? { horas: x.horas, minutos: x.minutos } : {}), print: true };
    const li = `Li no print: ${[g && `${P.numero(g, 1)} g`, t && P.tempo(t / 60)].filter(Boolean).join(" e ")}.`, falta = !g ? " O peso não aparece: digite ao lado do filamento." : !t ? " O tempo não aparece: digite abaixo do peso." : x.torto ? " Confira o peso, porque ele não bate com os metros de fio." : "";
    entregar({ nome: x.nome, dados, li, falta, nesta, foto: x.caixa && [arq, x.caixa] });
    if (falta && !x.torto) $(g ? "horas" : "gramas").focus();
  }
  // Os números do fatiador vão para a peça aberta se `nesta` ou se o que ela tem é estimativa; senão, começam outra peça.
  function entregar({ nome, dados, li, falta = "", nesta, foto }) {
    const antes = { ...S, peca: limpo(S.peca) }, comFoto = () => { if (foto && !S.peca.foto) porFoto(S.peca, ...foto).catch(() => {}); };
    const outra = () => {
      usar({ ...nova(), nome, ...dados }); comFoto();
      recado(`${li}${falta}${nome ? " Confira o nome e salve a peça." : " Agora dê um nome à peça e salve."}`, falta ? [] : [[nome ? "Mudar o nome" : "Dar um nome", () => { $("nome").focus(); $("nome").select(); }]]);
      if (antes.sujo && !antes.peca.exemplo) avisar("A peça que estava aberta saiu da tela.", "Desfazer", () => { S = antes; preencher(); rascunho(); recado(""); });
    };
    if (!nesta && !S.peca.estimado) return outra();
    for (const k of ["original", "ajustes", "estimado", "mesas", "mesasId"]) delete S.peca[k];
    Object.assign(S.peca, dados); delete S.peca.exemplo; S.sujo = true; preencher(); rascunho(); comFoto();
    recado(`${li}${falta} Já ${dados.filamentos && "horas" in dados ? "troquei o peso e o tempo" : "coloquei"} em ${S.peca.nome || "peça sem nome"}.`, nesta ? [] : [["É outra peça", () => { S = { ...antes, sujo: false }; outra(); }]]);
  }
  for (const [id, nesta] of [["print", false], ["corrigir", true]]) $(id).addEventListener("change", e => { lerPrint(e.target.files[0], nesta); e.target.value = ""; });
  addEventListener("paste", e => {
    const f = [...(e.clipboardData?.files || [])].find(x => /^image\//.test(x.type));
    if (!f || !["inicio", "calcular"].includes(tela) || e.clipboardData.getData("text/plain")) return;
    e.preventDefault(); lerPrint(f);
  });

  /* ---------- direto do fatiador ---------- */
  // Só no 3d Gran instalado no computador: `desktop` lê a pasta em que o fatiador guarda o que acabou de fatiar.
  let desktop = null;
  // o jeito de ter o número exato onde a página está aberta, para oferecer junto de uma estimativa
  const certo = async () => (desktop ? { jeito: "puxe do fatiador", botao: ["Puxar do fatiador", () => puxar()] } : (await olhar) ? { jeito: "use o print do fatiador", botao: ["Usar o print", () => $("print").click()] } : null);
  async function ligarComputador() {
    const d = await pedir("desktop"), faz = (id, sim) => ($(id).hidden = !sim);
    if (d?.fs) {
      desktop = d; faz("puxar", true); faz("puxar-aqui", true); faz("l-corrigir", false);
      return icone().then(png => d.app.dock.setIcon(png)).catch(() => {});
    }
    const ver = async () => { const e = await d?.install?.state().catch(() => ""); faz("instalar", e === "available" || (e === "installed" && d.install.open)); $("instalar-ja").textContent = e === "installed" ? "Abrir o instalado" : "Instalar"; return e; };
    let estado = await ver();
    $("instalar-ja").onclick = async () => {
      const r = await (estado === "installed" ? d.install.open() : d.install.request()).catch(() => "failed"); // tem de ser direto do toque
      if (r === "installed") recado("Pronto. Abra o 3d Gran pelo atalho da área de trabalho: lá aparece o botão Puxar do fatiador.");
      else if (r === "failed" || r === "unavailable") recado("Não deu certo agora. Tente de novo daqui a pouco.");
      estado = await ver();
    };
  }
  // o ícone do app instalado: o símbolo da logo, que são os primeiros 102 dos 374,8 de largura
  async function icone() {
    const c = el("canvas", { width: 256, height: 256 }), x = c.getContext("2d"), h = 160, l = h * 1.02, a = (256 - l) / 2, b = (256 - h) / 2;
    x.fillStyle = "#fff"; x.beginPath(); x.roundRect(8, 8, 240, 240, 52); x.fill();
    x.beginPath(); x.rect(a, b, l + 2, h); x.clip();
    for (const src of ["logo-grafite.svg", "logo-laranja.svg"]) { const i = new Image(); i.src = src; await i.decode(); x.drawImage(i, a, b, h * 3.748, h); }
    return c.toDataURL("image/png");
  }
  const quando = d => { const h = d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }); return d.toDateString() === new Date().toDateString() ? `às ${h}` : `em ${d.toLocaleDateString("pt-BR")} às ${h}`; };
  async function puxar(nesta = false) {
    ir("calcular"); scrollTo({ top: 0 });
    const n = ++vez, outroJeito = (await Promise.race([olhar, null])) ? "mande o print" : "digite os números", deNovo = ["Tentar de novo", () => puxar(nesta)];
    const acesso = () => desktop.permissions.state("full-access").catch(() => "");
    $("form-link").classList.remove("lendo"); recado("Procurando o último fatiamento…");
    if ((await acesso()) === "prompt") recado("O Claude vai pedir permissão para o 3d Gran mexer em arquivos do computador. Escolha permitir: ele só lê a pasta do fatiador e não muda nada.");
    let r = null, falha = "";
    try { r = await Fatiador3D.ultimo(desktop); } catch (e) { falha = (/^[A-Z]+/.exec(e?.message) || ["?"])[0]; }
    if (n !== vez) return; // já pediram outra coisa
    if (falha === "EPERM" && (await acesso()) === "denied") return recado(`Sem a sua permissão, eu não consigo ler a pasta do fatiador. Libere o acesso ou ${outroJeito}.`, [["Liberar o acesso", () => desktop.permissions.manage().then(() => puxar(nesta), () => {})]]);
    if (falha) return recado(falha === "EPERM" || falha === "ENOSYS" ? `O acesso aos arquivos do computador está desligado aqui. Enquanto isso, ${outroJeito}.` : falha === "EFBIG" ? `Esse fatiamento é grande demais para ler daqui. Dessa vez, ${outroJeito}.` : `Não consegui ler a pasta do fatiador agora. Tente de novo ou ${outroJeito}.`, falha === "EFBIG" ? [] : [deNovo]);
    if (!r) return recado("Não achei nada fatiado. No Anycubic Slicer Next, clique em Fatiar, deixe o programa aberto e tente de novo.", [deNovo]);
    const l = r.mesas.map(m => ({ nome: "", segundos: m.segundos, filamentos: m.filamentos, usar: true })), dados = { ...P.medir(l, null, cfg()), print: "fatiador" }, varias = l.length > 1;
    if (varias) { dados.mesas = l; dados.mesasId = novoId(); miniaturas.set(dados.mesasId, r.mesas.map(m => (m.foto ? URL.createObjectURL(m.foto) : ""))); }
    // fatiou de novo o mesmo projeto: é a mesma peça
    entregar({ nome: r.nome, dados, nesta: nesta || (S.peca.print === "fatiador" && S.peca.nome === r.nome), foto: r.foto && [r.foto], li: `Puxei do ${r.programa}, fatiado ${quando(r.quando)}: ${P.numero(dados.filamentos.reduce((s, f) => s + f.gramas, 0), 1)} g e ${P.tempo(P.horasDe(dados))}${varias ? `, somando ${l.length} mesas. Escolha abaixo a que você vai vender` : ""}.` });
  }
  $("puxar").addEventListener("click", () => puxar());
  $("puxar-aqui").addEventListener("click", () => puxar(true));

  /* ---------- peças salvas ---------- */
  function abrir(id) {
    const x = pecas.find(k => k.id === id);
    if (!x) return;
    usar(limpo(x.p), id, false); recado(""); ir("calcular"); scrollTo({ top: 0 });
    if (x.p.novo) { S.peca.novo = false; mudarPeca(id, { novo: false }); }
  }
  function listar() {
    dinheiro.mudou();
    const q = semAcento($("busca").value.trim()), c = cfg(), l = pecas.filter(x => !q || semAcento(`${x.p.nome} ${x.p.site || ""}`).includes(q));
    $("ir-pecas").textContent = pecas.length ? `Peças (${pecas.length})` : "Peças";
    $("vazio").hidden = !!l.length;
    $("vazio-texto").textContent = q && pecas.length ? "Nenhuma peça com esse nome." : modo === "abrindo" ? "Abrindo as suas peças…" : "Nenhuma peça salva ainda. Calcule uma e toque em Salvar peça, ou mande um link na conversa com o Claude.";
    $("lista").replaceChildren(...l.map(({ id, p }) => {
      const hoje = P.calcular(p, c), r = p.resultado || hoje, k = p.link ? L.reconhecer(p.link) : null, mudou = Math.abs(hoje.preco - r.preco) > 0.009;
      const u = urlFoto(p), mini = el("span", { class: "mini" }, u ? el("img", { src: u, alt: "", loading: "lazy", onerror: () => mini.replaceChildren(desenho()) }) : desenho());
      return el("li", {},
        el("button", { type: "button", class: "abre", onclick: () => abrir(id) }, mini, el("span", { class: "nome" }, p.nome || "Peça sem nome"), el("span", { class: "quanto" }, P.moeda(r.preco)), el("small", {}, `Lucro de ${P.moeda(r.lucro)}`)),
        mudou ? el("div", { class: "hoje" }, `Com os custos de hoje, sairia por ${P.moeda(hoje.preco)}.`, el("button", { type: "button", class: "leve", onclick: () => mudarPeca(id, { resultado: resumo(hoje), atualizado: new Date().toISOString() }) }, "Atualizar")) : null,
        el("details", { class: "menu" }, el("summary", { "aria-label": `Mais opções de ${p.nome || "peça sem nome"}` }, svg("svg", { class: "ico" }, svg("use", { href: "#i-pontos" }))), el("div", {},
          el("button", { type: "button", onclick: () => orcar(p, hoje, r.preco, "pecas") }, "Orçamento com foto"),
          el("button", { type: "button", onclick: () => dinheiro.cobrarPeca(id) }, "Cobrar cliente"),
          el("button", { type: "button", onclick: () => { const d = limpo(p); delete d.criado; delete d.novo; d.nome = `${d.nome || "Peça"} (cópia)`; usar(d); recado(""); ir("calcular"); scrollTo({ top: 0 }); } }, "Duplicar"),
          k && /^https?:/.test(k.url) ? el("a", { href: k.url, target: "_blank", rel: "noopener" }, `Ver no ${k.nome}`) : null,
          el("button", { type: "button", onclick: () => apagar(id) }, "Excluir"))));
    }));
  }
  $("busca").addEventListener("input", listar);
  addEventListener("click", e => { for (const d of document.querySelectorAll(".menu[open]")) if (!d.contains(e.target)) d.open = false; });
  addEventListener("keydown", e => { const d = e.key === "Escape" && document.querySelector(".menu[open]"); if (d) { d.open = false; d.firstChild.focus(); } });

  const resumo = r => ({ preco: r.preco, custo: Math.round(r.custo * 100) / 100, lucro: Math.round(r.lucro * 100) / 100 });
  let salvando = false;
  async function salvar() {
    if (salvando) return;
    if (!(R.gramas > 0 && R.horas > 0)) { avisar("Informe o peso e o tempo antes de salvar."); return $(R.gramas > 0 ? "horas" : "gramas").focus(); }
    const agora = new Date().toISOString(), p = limpo(S.peca), id = S.id || novoId();
    delete p.exemplo;
    Object.assign(p, { nome: (p.nome || "").trim() || "Peça sem nome", lucro: R.margem, canal: R.canal.id, arredondar: R.modo, resultado: resumo(R), novo: false, criado: p.criado || agora, atualizado: agora });
    S.peca = p; S.id = id; S.sujo = false; recado(""); preencher(); rascunho();
    const d = limpo(p), antiga = pecas.find(x => x.id === id)?.p.foto;
    let fim = "Peça salva.";
    if (ehData(d.foto)) {
      salvando = true; avisar("Salvando…");
      if (modo === "abrindo") await pronto;
      const f = modo === "local" ? d.foto : await subirFoto(d.foto);
      salvando = false;
      if (!f) { delete d.foto; fim = "Salvei a peça, mas a foto não subiu. Toque em salvar para tentar de novo."; }
      else { if (S.id === id && S.peca.foto === d.foto) { S.peca.foto = f; rascunho(); } d.foto = f; }
    }
    if (!(await gravarPeca(id, d))) return;
    avisar(fim, "Ver peças", () => ir("pecas"));
    if (d.foto && antiga !== d.foto) largarFoto(antiga);
  }
  $("salvar").addEventListener("click", salvar);
  $("b-salvar").addEventListener("click", salvar);
  async function apagar(id) {
    const x = pecas.find(k => k.id === id);
    if (!x || !(await gravarPeca(id, null))) return;
    if (S.id === id) { S.id = null; mostrar(); rascunho(); }
    avisar(`${x.p.nome} foi excluída.`, "Desfazer", () => gravarPeca(id, x.p));
    setTimeout(largarFoto, 10000, x.p.foto); // depois do prazo de desfazer
  }
  const mudarPeca = (id, m) => { const x = pecas.find(k => k.id === id); return x && gravarPeca(id, { ...x.p, ...m }); };

  // peça que chegou pela conversa: abre sozinha se nada estiver em edição; senão, avisa
  const vistas = new Set();
  function chegou() {
    const l = pecas.filter(x => x.p.novo && !vistas.has(x.id));
    if (!l.length) return;
    l.forEach(x => vistas.add(x.id));
    const x = l[0], outras = l.length > 1 ? ` Chegaram mais ${l.length - 1}, veja em Peças.` : "";
    if (!S.sujo && ["calcular", "inicio"].includes(tela)) { abrir(x.id); recado(`Chegou pela conversa: ${x.p.nome}.${outras}`); }
    else if (tela !== "calcular") avisar(`Chegou pela conversa: ${x.p.nome}.`, "Abrir", () => abrir(x.id));
    else recado(`Chegou pela conversa: ${x.p.nome}, ${P.moeda((x.p.resultado || P.calcular(x.p, cfg())).preco)}.${outras}`, [["Abrir", () => abrir(x.id)]]);
  }

  /* ---------- custos ---------- */
  const CAMPOS = [...document.querySelectorAll("[data-cfg]")];
  const COM_MEDIA = ["impressora.preco", "impressora.vida", "impressora.manutencao", "impressora.watts", "energia", "maoDeObra", "trabalho", "perdas"];
  const pegar = k => k.split(".").reduce((o, x) => o[x], cfg());
  const mostrarCampo = e => { const v = pegar(e.dataset.cfg); e.value = "texto" in e.dataset ? v : "reais" in e.dataset ? reais(v) : dec(v); };
  const marca = k => (cfg().conferidos[k] ? "" : " (média)");
  function mudar(m, conferido) {
    const c = cfg();
    m = { ...m, conferidos: { ...c.conferidos, ...(conferido ? { [conferido]: true } : {}) } };
    salvo = { ...salvo, ...m }; pendente = { ...(pendente || {}), ...m };
    clearTimeout(tCfg); tCfg = setTimeout(gravarCfg, 700);
    mostrar(); rotulos();
  }
  function rotulos() {
    const c = cfg();
    for (const k of COM_MEDIA) { const r = document.querySelector(`label[for="${document.querySelector(`[data-cfg="${k}"]`).id}"]`); r.textContent = (r.dataset.t ||= r.textContent) + marca(k); }
    $("custos-recado").hidden = COM_MEDIA.every(k => c.conferidos[k]) && c.filamentos.every(f => c.conferidos["fil:" + f.id]);
  }
  const opcoes = (s, l, valor) => { s.replaceChildren(...l.map(x => new Option(x.nome, x.id))); s.value = valor; };

  function listasCustos() {
    const c = cfg();
    opcoes($("c-filamento"), c.filamentos, P.acharFilamento(c).id);
    opcoes($("c-canal"), c.canais, (c.canais.find(x => x.id === c.canal) || c.canais[0]).id);
  }
  function preencherCustos() {
    const c = cfg();
    for (const e of CAMPOS) if (!foco(e.id)) mostrarCampo(e);
    rotulos(); listasCustos();
    if (!$("c-filamentos").contains(document.activeElement)) custosFilamentos();
    if (!$("c-canais").contains(document.activeElement)) custosCanais();
  }
  // Os campos se atualizam no lugar: refazer a lista no meio da digitação tiraria o foco do campo seguinte.
  function custosFilamentos() {
    const l = cfg().filamentos, troca = (id, m, conferido) => mudar({ filamentos: cfg().filamentos.map(f => (f.id === id ? { ...f, ...m } : f)) }, conferido);
    $("c-filamentos").replaceChildren(...l.map(f => el("div", { class: "item", style: "grid-template-columns:1fr 156px 40px" },
      el("span", { class: "caixa" }, el("input", { "aria-label": "Nome do filamento", maxlength: 40, value: f.nome, onchange: e => { const nome = e.target.value.trim() || f.nome; e.target.value = nome; troca(f.id, { nome, tipo: P.familia(nome) }); listasCustos(); } })),
      el("span", { class: "caixa" }, el("i", {}, "R$"), el("input", { inputmode: "decimal", "aria-label": `Preço do quilo de ${f.nome}`, value: reais(f.precoKg), onchange: e => { const v = lido(e.target.value); e.target.value = reais(v); troca(f.id, { precoKg: v }, "fil:" + f.id); } }), el("i", {}, "o kg")),
      l.length > 1 ? el("button", { type: "button", class: "tira-fora", "aria-label": `Tirar ${f.nome}`, onclick: () => { const antes = cfg().filamentos; mudar({ filamentos: antes.filter(x => x.id !== f.id) }); preencherCustos(); custosFilamentos(); avisar(`${f.nome} saiu da lista.`, "Desfazer", () => { mudar({ filamentos: antes }); preencherCustos(); custosFilamentos(); }); } }) : null)));
  }
  function custosCanais() {
    const l = cfg().canais, um = id => cfg().canais.find(c => c.id === id), troca = (id, m) => mudar({ canais: cfg().canais.map(c => (c.id === id ? { ...c, ...m } : c)) });
    const abertos = new Set([...$("c-canais").querySelectorAll("details[open]")].map(d => d.dataset.id));
    const campo = (rot, v, un, antes, aoMudar) => el("label", {}, el("span", { class: "rotulo" }, rot), el("span", { class: "caixa" }, antes ? el("i", {}, antes) : null, el("input", { inputmode: "decimal", value: v, onchange: e => { const n = aoMudar(lido(e.target.value)); e.target.value = n === null ? "" : antes ? reais(n) : dec(n); } }), un ? el("i", {}, un) : null));
    $("c-canais").replaceChildren(...l.map(c => {
      const nome = el("b", { style: "font-weight:500" }, c.nome), resumoDele = el("span", {}, resumoCanal(c));
      const faixa = (j, k, v) => { troca(c.id, { faixas: um(c.id).faixas.map((f, i) => (i === j ? { ...f, [k]: v } : f)) }); resumoDele.textContent = resumoCanal(um(c.id)); return v; };
      const refaz = faixas => { troca(c.id, { faixas }); custosCanais(); };
      return el("details", { class: "canal", "data-id": c.id, open: abertos.has(c.id) },
        el("summary", {}, el("div", {}, nome, " ", resumoDele)),
        el("div", { class: "corpo" },
          el("label", {}, el("span", { class: "rotulo" }, "Nome do canal"), el("span", { class: "caixa" }, el("input", { maxlength: 30, value: c.nome, onchange: e => { const v = e.target.value.trim() || c.nome; e.target.value = nome.textContent = v; troca(c.id, { nome: v }); listasCustos(); } }))),
          ...c.faixas.map((f, j) => el("div", { class: "faixa-taxa" },
            campo("Preço até", f.ate ? reais(f.ate) : "", "", "R$", v => faixa(j, "ate", v || null)),
            campo("Taxa", dec(f.taxa), "%", "", v => faixa(j, "taxa", Math.min(95, v))),
            campo("Por venda", reais(f.fixo), "", "R$", v => faixa(j, "fixo", v)),
            c.faixas.length > 1 ? el("button", { type: "button", class: "tira-fora", "aria-label": "Tirar esta faixa", onclick: () => refaz(um(c.id).faixas.filter((_, k) => k !== j)) }) : null)),
          el("p", { class: "dica" }, "Deixe “Preço até” vazio na última faixa, que vale para os preços maiores."),
          el("div", { class: "botoes", style: "display:flex;gap:0 20px;flex-wrap:wrap" },
            el("button", { type: "button", class: "leve", onclick: () => refaz([...um(c.id).faixas, { ate: null, taxa: 0, fixo: 0 }]) }, "Adicionar faixa de preço"),
            l.length > 1 ? el("button", { type: "button", class: "leve", onclick: () => { const antes = cfg().canais; mudar({ canais: antes.filter(x => x.id !== c.id) }); listasCustos(); custosCanais(); avisar(`${um(c.id)?.nome || c.nome} saiu da lista.`, "Desfazer", () => { mudar({ canais: antes }); listasCustos(); custosCanais(); }); } }, "Excluir canal") : null)));
    }));
  }
  for (const e of CAMPOS) {
    e.addEventListener("input", () => {
      const k = e.dataset.cfg, v = "texto" in e.dataset ? e.value : P.lerNumero(e.value);
      if (typeof v === "number" && !(v >= 0)) return;
      const [a, b] = k.split(".");
      mudar(b ? { [a]: { ...cfg()[a], [b]: v } } : { [a]: v }, k);
    });
    e.addEventListener("blur", () => mostrarCampo(e));
  }
  $("form-custos").addEventListener("submit", e => e.preventDefault());
  $("c-filamento").addEventListener("change", e => mudar({ filamento: e.target.value }));
  $("c-canal").addEventListener("change", e => mudar({ canal: e.target.value }));
  $("mais-filamento").addEventListener("click", () => { const id = novoId(); mudar({ filamentos: [...cfg().filamentos, { id, nome: "PETG novo", tipo: "PETG", precoKg: 100 }] }); preencherCustos(); const i = $("c-filamentos").lastElementChild.querySelector("input"); i.focus(); i.select(); });
  $("mais-canal").addEventListener("click", () => { mudar({ canais: [...cfg().canais, { id: novoId(), nome: "Outro canal", faixas: [{ ate: null, taxa: 10, fixo: 0 }] }] }); preencherCustos(); const d = $("c-canais").lastElementChild; d.open = true; const i = d.querySelector("input"); i.focus(); i.select(); });
  $("confirmar").addEventListener("click", () => {
    const antes = cfg().conferidos, todos = Object.fromEntries([...COM_MEDIA, ...cfg().filamentos.map(f => "fil:" + f.id)].map(k => [k, true]));
    salvo = { ...salvo, conferidos: { ...antes, ...todos } }; mudar({}); preencherCustos();
    avisar("Marquei tudo como conferido.", "Desfazer", () => { salvo = { ...salvo, conferidos: antes }; mudar({}); preencherCustos(); });
  });

  /* ---------- telas ---------- */
  const TELAS = ["inicio", "calcular", "pecas", "financeiro", "cobrar", "imagem", "custos"];
  function ir(t) { if (location.hash !== "#" + t) location.hash = t; else trocar(); }
  function trocar() {
    const t = location.hash.slice(1), antes = tela;
    tela = TELAS.includes(t) ? t : "inicio";
    for (const k of TELAS) $(k).hidden = k !== tela;
    const dona = tela === "cobrar" ? "financeiro" : tela === "imagem" ? dinheiro.volta() : tela;
    for (const a of document.querySelectorAll("nav a")) if (a.hash === "#" + dona) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    if (tela === "custos") preencherCustos();
    if (tela === "pecas") { listar(); if (/Ver peças$/.test($("aviso").textContent)) $("aviso").hidden = true; }
    if (tela === "calcular" && antes !== tela) preencher();
    if (antes !== tela) { scrollTo({ top: 0 }); dinheiro.entrou(tela); }
    barra();
  }
  addEventListener("hashchange", trocar);
  let precoNaTela = true;
  const barra = () => ($("barra").hidden = precoNaTela || tela !== "calcular");
  new IntersectionObserver(([e]) => { precoNaTela = e.isIntersecting; barra(); }).observe($("r-preco"));

  /* ---------- guardar ---------- */
  let db = null, modo = "abrindo", cfgLida = false, pendente = null, gravando = false, tCfg, tDemora, abriu;
  const pronto = new Promise(r => (abriu = r));
  const local = () => guarda("preco3d", { config: salvo, pecas });
  // grava um documento do banco (com null, apaga); devolve null quando a página está sem banco e quem chamou guarda no aparelho
  async function noBanco(caminho, x) {
    if (modo === "abrindo") { avisar("Salvando…"); await pronto; }
    if (modo === "local") return null;
    try { const d = db.doc(caminho); await (x ? d.set(limpo(x)) : d.delete()); return true; }
    catch (e) { avisar(e?.code === "quota_exceeded" ? "O espaço do aplicativo acabou. Exclua peças antigas." : "Não consegui salvar. Confira a internet e tente de novo."); return false; }
  }
  async function gravarPeca(id, p) {
    const r = await noBanco("pecas/" + id, p);
    if (r !== null) return r;
    pecas = pecas.filter(x => x.id !== id);
    if (p) pecas.unshift({ id, p });
    local(); listar();
    return true;
  }
  async function gravarCfg() {
    if (!pendente || gravando) return;
    if (modo === "local") { pendente = null; return local(); }
    if (!cfgLida) return; // a primeira leitura chama de novo
    const m = pendente; pendente = null; gravando = true;
    try { await db.doc("config/geral").set(limpo({ ...salvo, atualizado: new Date().toISOString() })); }
    catch { pendente = { ...m, ...(pendente || {}) }; avisar("Não consegui guardar os custos. Tento de novo na próxima mudança."); gravando = false; return; }
    gravando = false;
    if (pendente) gravarCfg();
  }
  function refazer() { if (tela === "custos") preencherCustos(); else if (tela === "pecas") listar(); if (tela === "calcular" && !$("dados").contains(document.activeElement)) preencher(); else mostrar(); listar(); }
  function falhou(e) { clearTimeout(tDemora); if (modo !== "nuvem") return; recado(e?.code === "revoked" ? "A página perdeu a ligação com as peças salvas. Recarregue para continuar." : "Não consegui abrir as peças salvas. Recarregue a página para tentar de novo."); }

  async function ligar() {
    let d = null;
    try { d = (await window.claude?.use?.("db")) || null; } catch { d = null; }
    if (!d) {
      const g = guarda("preco3d") || {};
      salvo = { ...(g.config || {}), ...(pendente || {}) }; pecas = g.pecas || []; modo = "local"; abriu(); gravarCfg(); refazer(); dinheiro.ligar(null);
      return;
    }
    db = d; modo = "nuvem"; abriu();
    tDemora = setTimeout(() => avisar("As peças salvas estão demorando para abrir."), 10000);
    db.doc("config/geral").onSnapshot(s => {
      if (!s.metadata.fromCache) cfgLida = true;
      if (s.exists) { salvo = { ...s.data(), ...(pendente || {}) }; refazer(); }
      if (cfgLida) gravarCfg();
    }, falhou);
    db.collection("pecas").orderBy("atualizado", "desc").limit(500).onSnapshot(s => {
      if (!s.metadata.fromCache) clearTimeout(tDemora);
      pecas = s.docs.map(x => ({ id: x.id, p: x.data() })); listar();
      if (!s.metadata.fromCache) chegou();
    }, falhou);
    dinheiro.ligar(db, falhou);
  }

  const dinheiro = window.telaDinheiro({ $, el, svg, pilula, avisar, copiar, desenho, ir, cfg, pecas: () => pecas, urlFoto, lido, reais, novoId, guarda, pedir, junta, foco, trilha, noBanco });

  /* ---------- começo ---------- */
  function comecar(quente) {
    const r = quente?.peca ? quente : guarda("preco3d-rascunho");
    if (r?.peca?.filamentos?.length) S = { se: "", id: null, sujo: false, ...r };
    preencher(); trocar(); listar();
    if (S.peca.exemplo) recado("Este vaso é um exemplo. Mude os números ou cole o link do seu modelo.");
    ligar(); ponte = pedir("mcp"); ligarClaude(); ligarComputador();
  }
  window.claude?.hot?.snapshot?.(() => S);
  if (window.claude?.hot?.ready) window.claude.hot.ready(comecar); else comecar(window.claude?.hot?.data ?? {});
}
