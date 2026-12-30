/* As três telas do aplicativo: calcular, peças e custos.
   A conta está em calculo.js; links e arquivos, em links.js e leitor.js; a leitura do site do modelo, em funcao.ts (conector "Leitor 3D").
   Banco da página: `config/geral` (os custos do dono) e `pecas/<id>` (uma peça por documento). */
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

  /* ---------- estado ---------- */
  const EXEMPLO = { nome: "Vaso de mesa", filamentos: [{ id: "petg", tipo: "PETG", gramas: 130 }], horas: 6, minutos: 20, porImpressao: 1, trabalho: 10, extras: [{ nome: "Caixa e etiqueta", valor: 3.5 }], exemplo: true };
  let S = { peca: limpo(EXEMPLO), id: null, se: "", sujo: false }; // a peça aberta
  let salvo = {}, pecas = [], R = null, tela = "calcular";
  const cfg = () => P.completar(salvo);
  const nova = () => { const c = cfg(), f = P.acharFilamento(c); return { nome: "", filamentos: [{ id: f.id, tipo: f.tipo, gramas: 0 }], horas: 0, minutos: 0, porImpressao: 1, trabalho: c.trabalho, extras: [] }; };

  let tRascunho;
  const rascunho = () => { clearTimeout(tRascunho); tRascunho = setTimeout(() => guarda("preco3d-rascunho", S), 300); };
  function mexeu() { if (S.peca.exemplo) { delete S.peca.exemplo; recado(""); } S.sujo = true; mostrar(); rascunho(); }
  function usar(peca, id = null, sujo = true) { vez++; S = { peca, id, se: "", sujo }; preencher(); rascunho(); }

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

  /* ---------- o vaso: 50 camadas, cada uma vale 2% do preço ---------- */
  // o número é o bloco: custo, taxa e lucro ficam separados por um vão maior
  const PARTES = [["material", "Filamento", 0], ["impressora", "Impressora", 0], ["trabalho", "Seu trabalho", 0], ["extras", "Extras", 0], ["taxa", "Taxa", 1], ["lucro", "Lucro", 2]];
  const CAMADAS = 50, PASSO = 4.9, CHAO = 298, CX = 67;
  const RAIO = (() => {
    const k = [[0, 0.6], [0.2, 0.86], [0.42, 1], [0.64, 0.87], [0.84, 0.62], [0.92, 0.6], [1, 0.7]];
    const m = k.map((p, i) => { const a = k[i - 1] || p, b = k[i + 1] || p; return (p[1] - a[1]) * (b[1] - p[1]) < 0 ? 0 : (b[1] - a[1]) / (b[0] - a[0]); });
    return Array.from({ length: CAMADAS }, (_, n) => {
      const t = n / (CAMADAS - 1), i = Math.min(k.length - 2, k.findLastIndex(p => p[0] <= t)), h = k[i + 1][0] - k[i][0], u = (t - k[i][0]) / h, u2 = u * u, u3 = u2 * u;
      return 61 * ((2 * u3 - 3 * u2 + 1) * k[i][1] + (u3 - 2 * u2 + u) * h * m[i] + (3 * u2 - 2 * u3) * k[i + 1][1] + (u3 - u2) * h * m[i + 1]);
    });
  })();
  let rects = [], explica = {};

  function dividir(l, total) {
    for (const x of l) { x.q = (x.v / total) * CAMADAS; x.n = Math.max(1, Math.floor(x.q)); }
    let falta = CAMADAS - l.reduce((s, x) => s + x.n, 0);
    for (; falta > 0; falta--) l.reduce((a, b) => (b.q - b.n > a.q - a.n ? b : a)).n++;
    for (; falta < 0; falta++) l.filter(x => x.n > 1).reduce((a, b) => (b.n - b.q > a.n - a.q ? b : a)).n--;
  }

  function desenhar() {
    const v = $("vaso");
    if (!rects.length) {
      rects = RAIO.map((r, i) => svg("rect", { class: "camada", x: CX - r, width: 2 * r, height: 4.3, rx: 2.1, style: "--i:" + i }));
      v.append(
        svg("rect", { class: "mesa", x: 0, y: CHAO + 1, width: 2 * CX, height: 5, rx: 2.5 }), ...rects,
        svg("g", { id: "bico-lugar" }, svg("path", { class: "bico", d: "M-2.5 0h5l4.5-8h-14zM-9-14H9v6H-9zM-15-28a3 3 0 0 1 3-3h24a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3h-24a3 3 0 0 1-3-3z" })),
        svg("g", { id: "nomes" }),
      );
      v.classList.add("nasce");
      setTimeout(() => v.classList.remove("nasce"), 1100);
      const acha = e => e.target.closest("[data-k]")?.dataset.k;
      v.addEventListener("pointerover", e => destacar(acha(e)));
      v.addEventListener("pointerdown", e => destacar(acha(e)));
      v.addEventListener("pointerleave", () => destacar());
    }
    const valor = { ...R.partes, impressora: R.partes.impressora + R.partes.perdas };
    const l = PARTES.map(([k, nome, bloco]) => ({ k, nome, bloco, v: valor[k] })).filter(x => x.v > 0.004);
    const nomes = $("nomes");
    nomes.replaceChildren();
    if (!l.length) {
      rects.forEach((r, i) => { r.setAttribute("y", CHAO - (i + 1) * PASSO); r.style.fill = "var(--linha)"; delete r.dataset.k; });
      $("bico-lugar").setAttribute("transform", `translate(${CX} ${CHAO - CAMADAS * PASSO - 1.5})`);
      v.setAttribute("aria-label", "Sem peso e tempo ainda não há preço."); $("legenda").textContent = "";
      return;
    }
    dividir(l, l.reduce((s, x) => s + x.v, 0));
    let i = 0, vao = 0;
    l.forEach((x, j) => {
      if (j) vao += x.bloco === l[j - 1].bloco ? 2 : 7;
      const a = i;
      for (; i < a + x.n; i++) { const r = rects[i]; r.setAttribute("y", (CHAO - (i + 1) * PASSO - vao).toFixed(2)); r.style.fill = `var(--c-${x.k})`; r.dataset.k = x.k; }
      const m = Math.min(CAMADAS - 1, Math.floor(a + x.n / 2));
      x.y = CHAO - ((a + i) / 2) * PASSO - vao; x.x = CX + RAIO[m] + 4; x.ly = x.y;
    });
    $("bico-lugar").setAttribute("transform", `translate(${CX} ${(CHAO - CAMADAS * PASSO - vao - 1.5).toFixed(2)})`);
    // nomes à direita, de cima para baixo, sem encostar um no outro
    const d = [...l].reverse(), G = 28;
    d.forEach((x, j) => (x.ly = Math.max(j ? d[j - 1].ly + G : 20, x.ly)));
    for (let j = d.length - 1, teto = CHAO - 6; j >= 0; j--) { d[j].ly = Math.min(d[j].ly, teto); teto = d[j].ly - G; }
    const curto = R.preco >= 1000 ? n => "R$ " + P.numero(n, 0) : P.moeda;
    for (const x of d) nomes.append(svg("g", { class: "parte", "data-k": x.k },
      svg("rect", { x: 150, y: x.ly - 14, width: 190, height: G, fill: "transparent" }),
      svg("path", { class: "guia", d: `M${x.x.toFixed(1)} ${x.y.toFixed(1)}L${(x.x + 8).toFixed(1)} ${x.y.toFixed(1)}L156 ${x.ly.toFixed(1)}H161` }),
      svg("rect", { x: 164, y: x.ly - 5, width: 10, height: 10, rx: 3, style: `fill:var(--c-${x.k})` }),
      svg("text", { x: 180, y: x.ly + 5 }, x.nome), svg("text", { class: "valor", x: 340, y: x.ly + 5 }, curto(x.v))));
    v.setAttribute("aria-label", `Preço de ${P.moeda(R.preco)}: ${junta(l.map(x => `${x.nome.toLowerCase()} ${P.moeda(x.v)}`))}.`);
    destacar();
  }
  function destacar(k) {
    const v = $("vaso");
    v.classList.toggle("foco", !!k);
    for (const e of v.querySelectorAll("[data-k]")) e.classList.toggle("sim", e.dataset.k === k);
    $("legenda").textContent = k ? explica[k] : "Cada camada do vaso vale 2% do preço.";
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
    $("r-sub").textContent = R.gramas > 0 && R.horas > 0 ? `por peça · ${R.canal.nome}` : "Falta o peso ou o tempo de impressão.";
    $("r-custo").textContent = q(R.custo);
    $("r-lucro").textContent = q(R.lucro);
    $("r-hora").textContent = q(R.porHora);
    $("b-lucro").textContent = `Lucro de ${q(R.lucro)}`;
    const gasto = c.impressora.preco / Math.max(1, i.vida) + i.manutencao;
    explica = {
      material: `${junta(R.linhas.map(l => `${P.numero(l.gramas, 1)} g de ${l.filamento.nome}`))}${div}.`,
      impressora: `${P.tempo(R.horas)} ligada: ${q(R.detalhe.energia)} de energia, ${q(R.detalhe.desgaste)} de desgaste e ${q(R.partes.perdas)} de impressões perdidas.`,
      trabalho: `${P.numero(p.trabalho || 0)} min da sua hora de ${q(c.maoDeObra)}${div}.`,
      extras: junta((p.extras || []).filter(e => e.valor > 0).map(e => e.nome || "Extra")) + ".",
      taxa: `${R.canal.nome} fica com ${textoFaixa(fx)}.`,
      lucro: `${P.numero(sobre, 0)}% sobre o custo, já arredondado.`,
    };
    desenhar();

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
    $("zap").href = "https://wa.me/?text=" + encodeURIComponent(orcamento());
    $("salvar").textContent = $("b-salvar").textContent = S.id ? "Salvar alterações" : "Salvar peça";
    mostrarSe();
  }

  function mostrarSe() {
    const v = lido(S.se), o = $("se-r"), s = v ? P.seVender(v, R) : 0;
    o.classList.toggle("ruim", v > 0 && s < -0.004);
    o.textContent = !(R.custo > 0) ? "" : !v ? `Abaixo de ${P.moeda(R.minimo)} você perde dinheiro.` : s < -0.004 ? `Prejuízo de ${P.moeda(-s)} por peça.` : `Sobram ${P.moeda(s)} por peça, ${P.numero((s / R.custo) * 100, 0)}% sobre o custo.`;
  }

  const orcamento = () => {
    const mat = junta([...new Set(R.linhas.filter(l => l.gramas > 0).map(l => l.filamento.tipo))]);
    return `${S.peca.nome || "Peça"}\nImpressão 3D${mat ? " em " + mat : ""}\n${P.moeda(R.preco)} cada`;
  };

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
        l.length > 1 ? el("button", { type: "button", class: "tira", "aria-label": `Tirar o filamento ${i + 1}`, onclick: () => { l.splice(i, 1); linhasFilamento(); mexeu(); } }) : null);
    }));
  }
  function linhasExtras(novo) {
    const l = S.peca.extras || (S.peca.extras = []);
    $("extras").replaceChildren(...l.map((x, i) => el("div", { class: "item" },
      el("span", { class: "caixa" }, el("input", { "aria-label": `Nome do extra ${i + 1}`, maxlength: 40, value: x.nome || "", placeholder: "Nome", oninput: e => { x.nome = e.target.value; mexeu(); } })),
      el("span", { class: "caixa" }, el("i", {}, "R$"), el("input", { inputmode: "decimal", "aria-label": `Valor do extra ${i + 1}`, value: x.valor ? reais(x.valor) : "", oninput: e => { x.valor = lido(e.target.value); mexeu(); } })),
      el("button", { type: "button", class: "tira", "aria-label": `Tirar o extra ${i + 1}`, onclick: () => { l.splice(i, 1); linhasExtras(); mexeu(); } }))));
    if (novo) $("extras").lastElementChild.querySelector("input").focus();
  }
  function escolhas() {
    const c = cfg(), p = S.peca, margem = p.lucro ?? c.lucro, canal = c.canais.find(x => x.id === p.canal) || c.canais.find(x => x.id === c.canal) || c.canais[0];
    $("lucros").replaceChildren(...[50, 100, 150, 200].map(v => pilula("lucros", v, v + "%", v === margem, () => { p.lucro = v; $("lucro").value = dec(v); mexeu(); })));
    $("canais").replaceChildren(...c.canais.map(x => pilula("canais", x.id, x.nome, x === canal, () => { p.canal = x.id; $("canal-dica").textContent = `Taxa: ${resumoCanal(x)}.`; mexeu(); })));
    $("canal-dica").textContent = `Taxa: ${resumoCanal(canal)}.`;
    $("arredondar").value = p.arredondar || c.arredondar;
  }
  function mostrarOrigem() {
    const p = S.peca, o = $("origem"), l = p.link ? L.reconhecer(p.link) : null, itens = [];
    if (l && /^https?:/.test(l.url)) itens.push(el("a", { href: l.url, target: "_blank", rel: "noopener" }, `Ver no ${l.nome}`), ". ");
    if (p.perfil) itens.push(`Perfil: ${p.perfil}. `);
    if (p.original && p.ajustado) itens.push(`No site: ${P.numero(p.original.gramas, 1)} g de ${p.original.tipo} e ${P.tempo(p.original.segundos / 3600)}. O peso e o tempo abaixo já estão ajustados para ${P.acharFilamento(cfg(), p.filamentos[0]).tipo}. `);
    if (p.estimado) itens.push("O peso é uma estimativa: confira no fatiador antes de fechar o preço.");
    o.replaceChildren(...itens); o.hidden = !itens.length;
    // o site oferece mais de um perfil: deixa trocar
    const v = doSite && doSite.link === p.link && doSite.perfis.length > 1 ? doSite : null;
    $("perfis").hidden = !v;
    if (v) { $("perfil").replaceChildren(...v.perfis.map(x => new Option(`${P.numero(x.gramas, 0)} g, ${P.tempo(x.segundos / 3600)} · ${x.nome || "sem nome"}`, x.ids[0]))); $("perfil").value = v.usado; }
  }
  function preencher() {
    const p = S.peca, c = cfg();
    $("nome").value = p.nome || "";
    for (const k of ["horas", "minutos", "porImpressao", "trabalho"]) $(k).value = p[k] || p[k] === 0 ? dec(p[k]) : "";
    $("lucro").value = dec(p.lucro ?? c.lucro);
    $("se").value = S.se;
    linhasFilamento(); linhasExtras(); escolhas(); mostrarOrigem(); mostrar();
  }

  $("nome").addEventListener("input", e => { S.peca.nome = e.target.value; mexeu(); });
  for (const k of ["horas", "minutos", "porImpressao", "trabalho"]) $(k).addEventListener("input", e => { S.peca[k] = lido(e.target.value); mexeu(); });
  $("lucro").addEventListener("input", e => { S.peca.lucro = lido(e.target.value); for (const r of $("lucros").querySelectorAll("input")) r.checked = +r.value === S.peca.lucro; mexeu(); });
  for (const [k, t] of Object.entries(P.MODOS)) $("arredondar").append(new Option(t, k));
  $("arredondar").addEventListener("change", e => { S.peca.arredondar = e.target.value; mexeu(); });
  $("se").addEventListener("input", e => { S.se = e.target.value; mostrarSe(); rascunho(); });
  $("mais-cor").addEventListener("click", () => { const f = P.acharFilamento(cfg()); S.peca.filamentos.push({ id: f.id, tipo: f.tipo, gramas: 0 }); linhasFilamento(); $("filamentos").lastElementChild.querySelector("input").focus(); mexeu(); });
  $("mais-extra").addEventListener("click", () => { (S.peca.extras ||= []).push({ nome: "", valor: 0 }); linhasExtras(true); });
  $("nova").addEventListener("click", () => {
    const antes = S;
    usar(nova(), null, false); recado(""); $("link").value = "";
    avisar("Peça nova, tudo zerado.", "Desfazer", () => { S = antes; preencher(); rascunho(); });
    scrollTo({ top: 0 }); $("nome").focus({ preventScroll: true });
  });
  $("dados").addEventListener("submit", e => e.preventDefault());
  $("copiar").addEventListener("click", async () => {
    const t = orcamento();
    try { await navigator.clipboard.writeText(t); avisar("Orçamento copiado."); } catch { recado(t); avisar("Não consegui copiar. O texto está no topo da página."); }
  });

  /* ---------- link e arquivo ---------- */
  // A página não abre outros sites: quem lê o modelo é o conector, com a permissão do dono. Sem ele, o link vai pela conversa.
  const CONECTOR = "Leitor 3D";
  let ponte = null, vez = 0, doSite = null; // doSite: o último modelo lido, para trocar de perfil
  const pedirPonte = async () => { try { return (await window.claude?.use?.("mcp")) || null; } catch { return null; } };
  async function lerNoSite(l) {
    const mcp = await Promise.race([(ponte ||= pedirPonte()), new Promise(r => setTimeout(r, 10000, null))]);
    if (!mcp) return { falta: "ponte" };
    try { const r = (await mcp.callTool(CONECTOR, "ler_modelo_3d", { link: l.url })).payload; return { modelo: P.montar(r, cfg()), lido: r }; }
    catch (e) {
      const c = e?.code, m = c === "tool_error" && e.result?.structuredContent;
      if (m) return { falta: m.codigo === "rede" ? "tentar" : "dados", texto: String(m.mensagem) };
      if (["not_granted", "capability_disabled", "capability_removed", "held_export"].includes(c)) return { falta: "ponte" };
      if (["server_not_connected", "server_not_found", "needs_reauth", "selection_required"].includes(c)) return { falta: "conector" };
      if (["not_in_manifest", "consent_required", "approval_required", "blocked_by_policy", "cancelled"].includes(c)) return { falta: "tentar", texto: "A leitura do link não foi permitida." };
      return { falta: "tentar", texto: `Não consegui ler o ${l.nome} agora.` };
    }
  }
  $("perfil").addEventListener("change", e => {
    const m = P.montar(doSite, cfg(), "", (doSite.usado = e.target.value)).peca;
    for (const k of ["perfil", "filamentos", "horas", "minutos", "original", "ajustado", "estimado"]) S.peca[k] = m[k];
    S.sujo = true; preencher(); rascunho();
  });

  $("form-link").addEventListener("submit", e => { e.preventDefault(); usarLink($("link").value); });
  async function usarLink(texto) {
    const n = ++vez;
    const l = L.reconhecer(texto);
    if (!l) return recado("Não achei um link aí. Copie o endereço da página do modelo e cole no campo.");
    if (l.semModelo) return recado(`Esse link do ${l.nome} não é da página de um modelo. Abra o modelo que você quer e copie o endereço dele.`);
    const ja = pecas.find(x => { const k = x.p.link && L.reconhecer(x.p.link); return k && k.site === l.site && (l.id ? k.id === l.id && (!l.perfil || !k.perfil || k.perfil === l.perfil) : k.url === l.url); });
    if (ja) { abrir(ja.id); return recado("Esse link já estava calculado. Abri a peça."); }
    const digitar = () => { usar({ ...nova(), link: l.url, site: l.nome }); recado(""); $("gramas").focus(); };
    const copiar = async () => { try { await navigator.clipboard.writeText(l.url); avisar("Link copiado. Agora é só colar na conversa com o Claude."); } catch { avisar("Não consegui copiar. Copie direto do campo."); } };
    let r = {};
    if (l.le) {
      recado(`Lendo o modelo no ${l.nome}…`);
      const demora = setTimeout(() => n === vez && recado(`Ainda lendo no ${l.nome}. Se o Claude pediu permissão, escolha Permitir.`), 8000);
      r = await lerNoSite(l); clearTimeout(demora);
      if (n !== vez) return; // já pediram outro link ou outra peça
    }
    if (r.modelo) {
      const antes = S;
      doSite = { ...r.lido, usado: r.modelo.perfil.ids[0] };
      ir("calcular"); usar(r.modelo.peca);
      recado(`Li o modelo no ${l.nome}. Confira o nome, o peso e o tempo e salve a peça.`); scrollTo({ top: 0 });
      if (antes.sujo) avisar("A peça que estava aberta saiu da tela.", "Desfazer", () => { S = antes; preencher(); rascunho(); recado(""); });
      return;
    }
    if (r.falta === "tentar") return recado(`${r.texto} Tente de novo ou mande o link na conversa com o Claude.`, [["Tentar de novo", () => usarLink(texto)], ["Copiar o link", copiar], ["Digitar peso e tempo", digitar]]);
    if (r.falta === "dados") return recado(`${r.texto} Se já tem o arquivo fatiado, abra aqui.`, [["Digitar peso e tempo", digitar]]);
    if (r.falta === "conector") return recado([`Falta ligar o conector ${CONECTOR}, que lê o link para esta página. `, el("a", { href: "https://claude.ai/customize/connectors", target: "_blank", rel: "noopener" }, "Abrir os conectores"), ". Enquanto isso, mande o link na conversa com o Claude e a peça aparece aqui já com o preço."], [["Tentar de novo", () => usarLink(texto)], ["Copiar o link", copiar], ["Digitar peso e tempo", digitar]]);
    const porque = l.le
      ? `É um modelo do ${l.nome}. Aqui a página não consegue abrir outros sites, mas o Claude consegue: mande o link na conversa e a peça aparece aqui já com o preço.`
      : l.loja
        ? `Anúncio de loja não mostra peso nem tempo de impressão. Mande o link na conversa com o Claude, que ele procura o modelo e estima, ou digite os números.`
        : `O site ${l.nome} não mostra peso e tempo de impressão. Baixe o modelo, fatie e abra o arquivo aqui, ou digite os números.`;
    recado(porque, [["Copiar o link", copiar], ["Digitar peso e tempo", digitar]]);
  }

  async function abrirArquivo(arq) {
    if (!arq) return;
    recado(`Lendo ${arq.name}…`);
    try {
      const c = cfg(), r = await L.lerArquivo(arq), malha = r.fonte === "malha", x = malha ? P.estimar(r.malhas, P.acharFilamento(c).tipo, c) : r;
      const min = Math.max(1, Math.round(x.segundos / 60)), g = x.filamentos.reduce((s, f) => s + f.gramas, 0);
      ir("calcular");
      usar({ ...nova(), nome: r.nome.slice(0, 90), horas: Math.floor(min / 60), minutos: min % 60, filamentos: x.filamentos.map(f => { const k = P.acharFilamento(c, f); return { id: k.id, tipo: k.tipo, gramas: Math.round(f.gramas * 10) / 10 }; }), ...(malha ? { estimado: true } : {}) });
      recado(malha
        ? `O arquivo traz só o modelo, sem fatiar. Pelo volume, estimei ${P.numero(g, 0)} g e ${P.tempo(min / 60)} (2 paredes, 15% de preenchimento). Para o número certo, abra aqui o arquivo já fatiado.`
        : `Li do arquivo fatiado: ${P.numero(g, 1)} g e ${P.tempo(min / 60)}${r.mesas > 1 ? `, somando ${r.mesas} mesas` : ""}.`);
    } catch (e) { recado(e && e.codigo ? e.message : "Não consegui ler esse arquivo. Tente o .gcode ou o .3mf fatiado."); }
  }
  $("arquivo").addEventListener("change", e => { abrirArquivo(e.target.files[0]); e.target.value = ""; });
  addEventListener("dragover", e => { if ([...e.dataTransfer.types].some(t => t === "Files" || t === "text/uri-list")) { e.preventDefault(); document.body.classList.add("solta"); } });
  addEventListener("dragleave", e => { if (!e.relatedTarget) document.body.classList.remove("solta"); });
  addEventListener("drop", e => {
    document.body.classList.remove("solta");
    const f = e.dataTransfer.files[0], t = e.dataTransfer.getData("text/uri-list");
    if (!f && !t) return;
    e.preventDefault();
    if (f) abrirArquivo(f); else { $("link").value = t; ir("calcular"); usarLink(t); }
  });

  /* ---------- peças salvas ---------- */
  const data = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
  function abrir(id) {
    const x = pecas.find(k => k.id === id);
    if (!x) return;
    usar(limpo(x.p), id, false); recado(""); ir("calcular"); scrollTo({ top: 0 });
    if (x.p.novo) { S.peca.novo = false; mudarPeca(id, { novo: false }); }
  }
  function listar() {
    const q = semAcento($("busca").value.trim()), c = cfg(), l = pecas.filter(x => !q || semAcento(`${x.p.nome} ${x.p.site || ""}`).includes(q));
    $("ir-pecas").textContent = pecas.length ? `Peças (${pecas.length})` : "Peças";
    $("vazio").hidden = !!l.length;
    $("vazio").textContent = q && pecas.length ? "Nenhuma peça com esse nome." : modo === "abrindo" ? "Abrindo as suas peças…" : "Nenhuma peça salva ainda. Calcule uma e toque em Salvar peça, ou mande um link na conversa com o Claude.";
    $("lista").replaceChildren(...l.map(({ id, p }) => {
      const hoje = P.calcular(p, c), r = p.resultado || hoje, k = p.link ? L.reconhecer(p.link) : null, mudou = Math.abs(hoje.preco - r.preco) > 0.009, dia = p.atualizado ? new Date(p.atualizado) : null;
      return el("li", {},
        el("button", { type: "button", class: "nome", onclick: () => abrir(id) }, p.nome || "Peça sem nome"), el("span", { class: "quanto" }, P.moeda(r.preco)),
        el("p", {}, `Custo ${P.moeda(r.custo)}, lucro ${P.moeda(r.lucro)}. ${P.numero(hoje.gramas, 0)} g, ${P.tempo(hoje.horas)}.${dia && !isNaN(dia) ? " " + data.format(dia) + "." : ""}`),
        mudou ? el("p", {}, `Com os custos de hoje, sairia por ${P.moeda(hoje.preco)}.`) : null,
        el("div", { class: "botoes" },
          el("button", { type: "button", class: "leve", onclick: () => abrir(id) }, "Abrir"),
          mudou ? el("button", { type: "button", class: "leve", onclick: () => mudarPeca(id, { resultado: resumo(hoje), atualizado: new Date().toISOString() }) }, "Atualizar o preço") : null,
          el("button", { type: "button", class: "leve", onclick: () => { const d = limpo(p); delete d.criado; delete d.novo; d.nome = `${d.nome || "Peça"} (cópia)`; usar(d); recado(""); ir("calcular"); scrollTo({ top: 0 }); } }, "Duplicar"),
          k && /^https?:/.test(k.url) ? el("a", { href: k.url, target: "_blank", rel: "noopener" }, `Ver no ${k.nome}`) : null,
          el("button", { type: "button", class: "leve", onclick: () => apagar(id) }, "Excluir")));
    }));
  }
  $("busca").addEventListener("input", listar);

  const resumo = r => ({ preco: r.preco, custo: Math.round(r.custo * 100) / 100, lucro: Math.round(r.lucro * 100) / 100 });
  async function salvar() {
    if (!(R.gramas > 0 && R.horas > 0)) { avisar("Informe o peso e o tempo antes de salvar."); return $(R.gramas > 0 ? "horas" : "gramas").focus(); }
    const agora = new Date().toISOString(), p = limpo(S.peca), id = S.id || novoId();
    delete p.exemplo;
    Object.assign(p, { nome: (p.nome || "").trim() || "Peça sem nome", lucro: R.margem, canal: R.canal.id, arredondar: p.arredondar || cfg().arredondar, resultado: resumo(R), novo: false, criado: p.criado || agora, atualizado: agora });
    S.peca = p; S.id = id; S.sujo = false; recado(""); preencher(); rascunho();
    if (await gravarPeca(id, p)) avisar("Peça salva.", "Ver peças", () => ir("pecas"));
  }
  $("salvar").addEventListener("click", salvar);
  $("b-salvar").addEventListener("click", salvar);
  async function apagar(id) {
    const x = pecas.find(k => k.id === id);
    if (!x || !(await gravarPeca(id, null))) return;
    if (S.id === id) { S.id = null; mostrar(); rascunho(); }
    avisar(`${x.p.nome} foi excluída.`, "Desfazer", () => gravarPeca(id, x.p));
  }
  const mudarPeca = (id, m) => { const x = pecas.find(k => k.id === id); return x && gravarPeca(id, { ...x.p, ...m }); };

  // peça que chegou pela conversa: abre sozinha se nada estiver em edição; senão, avisa
  const vistas = new Set();
  function chegou() {
    const l = pecas.filter(x => x.p.novo && !vistas.has(x.id));
    if (!l.length) return;
    l.forEach(x => vistas.add(x.id));
    const x = l[0], outras = l.length > 1 ? ` Chegaram mais ${l.length - 1}, veja em Peças.` : "";
    if (!S.sujo && tela === "calcular") { abrir(x.id); recado(`Chegou pela conversa: ${x.p.nome}.${outras}`); }
    else recado(`Chegou pela conversa: ${x.p.nome}, ${P.moeda((x.p.resultado || P.calcular(x.p, cfg())).preco)}.${outras}`, [["Abrir", () => abrir(x.id)]]);
  }

  /* ---------- custos ---------- */
  const CAMPOS = [...document.querySelectorAll("[data-cfg]")];
  const COM_MEDIA = ["impressora.preco", "impressora.vida", "impressora.manutencao", "impressora.watts", "energia", "maoDeObra", "trabalho", "perdas", "petgTempo"];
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
      l.length > 1 ? el("button", { type: "button", class: "tira", "aria-label": `Tirar ${f.nome}`, onclick: () => { const antes = cfg().filamentos; mudar({ filamentos: antes.filter(x => x.id !== f.id) }); preencherCustos(); custosFilamentos(); avisar(`${f.nome} saiu da lista.`, "Desfazer", () => { mudar({ filamentos: antes }); preencherCustos(); custosFilamentos(); }); } }) : null)));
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
            c.faixas.length > 1 ? el("button", { type: "button", class: "tira", "aria-label": "Tirar esta faixa", onclick: () => refaz(um(c.id).faixas.filter((_, k) => k !== j)) }) : null)),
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
  const TITULOS = { calcular: "Quanto cobrar por esta peça?", pecas: "Peças calculadas", custos: "Meus custos" };
  function ir(t) { if (location.hash !== "#" + t) location.hash = t; else trocar(); }
  function trocar() {
    const t = location.hash.slice(1), antes = tela;
    tela = TITULOS[t] ? t : "calcular";
    for (const k in TITULOS) $(k).hidden = k !== tela;
    $("titulo").textContent = TITULOS[tela];
    $("form-link").hidden = tela !== "calcular"; $("recado").style.display = tela === "calcular" ? "" : "none";
    for (const a of document.querySelectorAll("nav a")) if (a.hash === "#" + tela) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    if (tela === "custos") preencherCustos();
    if (tela === "pecas") listar();
    if (tela === "calcular" && antes !== tela) preencher();
    if (antes !== tela) scrollTo({ top: 0 });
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
  async function gravarPeca(id, p) {
    if (modo === "abrindo") { avisar("Salvando…"); await pronto; }
    if (modo === "local") {
      pecas = pecas.filter(x => x.id !== id);
      if (p) pecas.unshift({ id, p });
      local(); listar();
      return true;
    }
    try { const d = db.doc("pecas/" + id); await (p ? d.set(limpo(p)) : d.delete()); return true; }
    catch (e) { avisar(e?.code === "quota_exceeded" ? "O espaço do aplicativo acabou. Exclua peças antigas." : "Não consegui salvar. Confira a internet e tente de novo."); return false; }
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
      salvo = { ...(g.config || {}), ...(pendente || {}) }; pecas = g.pecas || []; modo = "local"; abriu(); gravarCfg(); refazer();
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
  }

  /* ---------- começo ---------- */
  function comecar(quente) {
    const r = quente?.peca ? quente : guarda("preco3d-rascunho");
    if (r?.peca?.filamentos?.length) S = { se: "", id: null, sujo: false, ...r };
    preencher(); trocar(); listar();
    if (S.peca.exemplo) recado("Este vaso é um exemplo. Mude os números ou cole o link do seu modelo.");
    ligar(); ponte = pedirPonte();
  }
  window.claude?.hot?.snapshot?.(() => S);
  if (window.claude?.hot?.ready) window.claude.hot.ready(comecar); else comecar(window.claude?.hot?.data ?? {});
}
