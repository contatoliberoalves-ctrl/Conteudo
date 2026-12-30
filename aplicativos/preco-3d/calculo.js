/* Preço de uma peça impressa em 3D: só a conta, sem tela.
   Script clássico: na página vira window.Preco3D; no Node, `await import("./calculo.js")` e globalThis.Preco3D. */
(function (g) {
  "use strict";

  // Valores de partida: Anycubic Kobra X + PETG, médias de anúncios e tarifas de dez/2026.
  // O dono troca pelos dele em "Meus custos"; o que ele já conferiu fica marcado em `conferidos`.
  const PADRAO = {
    filamentos: [
      { id: "petg", nome: "PETG", tipo: "PETG", precoKg: 100 },
      { id: "pla", nome: "PLA", tipo: "PLA", precoKg: 110 },
    ],
    filamento: "petg",
    impressora: { nome: "Anycubic Kobra X", preco: 3300, vida: 5000, manutencao: 0.3, watts: 150 },
    energia: 1, // R$ por kWh, com impostos
    maoDeObra: 20, // R$ por hora
    trabalho: 10, // minutos por impressão, para peça nova
    perdas: 10, // % sobre filamento, energia e desgaste
    lucro: 100, // % sobre o custo
    canal: "direto",
    arredondar: "90",
    petgTempo: 20, // % a mais de tempo quando o site mostra o perfil em PLA
    // `ate`: preço máximo da faixa (null = sem limite); `taxa` em %; `fixo` em R$ por venda
    canais: [
      { id: "direto", nome: "Pix", faixas: [{ ate: null, taxa: 0, fixo: 0 }] },
      { id: "cartao", nome: "Cartão", faixas: [{ ate: null, taxa: 5, fixo: 0 }] },
      {
        id: "shopee",
        nome: "Shopee",
        faixas: [
          { ate: 79.99, taxa: 20, fixo: 4.5 },
          { ate: 99.99, taxa: 14, fixo: 16 },
          { ate: 199.99, taxa: 14, fixo: 20 },
          { ate: null, taxa: 14, fixo: 26 },
        ],
      },
      { id: "mercadolivre", nome: "Mercado Livre", faixas: [{ ate: 78.99, taxa: 14, fixo: 6.75 }, { ate: null, taxa: 14, fixo: 0 }] },
    ],
    conferidos: {},
  };

  // g/cm³
  const DENSIDADE = { PLA: 1.24, PETG: 1.27, PCTG: 1.23, ABS: 1.04, ASA: 1.07, TPU: 1.21, PC: 1.2, PA: 1.14 };
  // "PETG HF", "Voolt PETG preto" → PETG; nome sem material conhecido → PLA
  const TIPOS = Object.keys(DENSIDADE).sort((a, b) => b.length - a.length);
  const familia = t => { const s = String(t || "").toUpperCase(); return TIPOS.find(k => new RegExp("(^|[^A-Z])" + k + "(?![A-Z])").test(s)) || TIPOS.find(k => s.startsWith(k)) || "PLA"; };
  const densidade = t => DENSIDADE[familia(t)];

  const N = (v, padrao = 0) => (typeof v === "number" && Number.isFinite(v) ? v : padrao);
  const pos = (v, padrao = 0) => Math.max(0, N(v, padrao));
  const soma = (l, f = x => x) => l.reduce((s, x) => s + f(x), 0);
  const cent = v => Math.round(v * 100) / 100;
  const paraCima = v => Math.ceil(v * 100 - 1e-6) / 100;

  // junta o que o dono salvou com os valores de partida
  function completar(cfg) {
    const c = cfg || {};
    const r = { ...PADRAO, ...c, impressora: { ...PADRAO.impressora, ...(c.impressora || {}) }, conferidos: { ...(c.conferidos || {}) } };
    if (!Array.isArray(r.filamentos) || !r.filamentos.length) r.filamentos = PADRAO.filamentos;
    if (!Array.isArray(r.canais) || !r.canais.length) r.canais = PADRAO.canais;
    return r;
  }

  function acharFilamento(c, f) {
    return (
      c.filamentos.find(x => x.id === (f && f.id)) ||
      c.filamentos.find(x => f && f.tipo && familia(x.tipo) === familia(f.tipo)) ||
      c.filamentos.find(x => x.id === c.filamento) ||
      c.filamentos[0]
    );
  }

  const MODOS = { 90: "Terminar em ,90", inteiro: "Real inteiro", 5: "De 5 em 5 reais", nao: "Não arredondar" };
  function arredondar(v, modo) {
    if (!(v > 0)) return 0;
    const p = paraCima(v);
    if (modo === "90") return cent(Math.max(0, Math.ceil(p - 0.9 - 1e-9)) + 0.9);
    if (modo === "inteiro") return Math.ceil(p - 1e-9);
    if (modo === "5") return Math.ceil(p / 5 - 1e-9) * 5;
    return p;
  }

  function faixas(canal) {
    const l = ((canal && canal.faixas) || []).map(f => ({ ate: N(f.ate, Infinity) || Infinity, taxa: Math.min(95, pos(f.taxa)) / 100, fixo: pos(f.fixo) }));
    l.sort((a, b) => a.ate - b.ate);
    if (!l.length) return [{ ate: Infinity, taxa: 0, fixo: 0 }];
    if (l[l.length - 1].ate !== Infinity) l.push({ ...l[l.length - 1], ate: Infinity });
    return l;
  }

  // o que sobra de uma venda depois da taxa do canal
  function liquidoEm(preco, canal) {
    const f = faixas(canal).find(x => preco <= x.ate + 1e-9);
    return preco * (1 - f.taxa) - (preco > 0 ? f.fixo : 0);
  }

  // menor preço que deixa pelo menos `liquido` depois das taxas, respeitando as faixas do canal
  function precoNoCanal(liquido, canal, modo) {
    if (!(liquido > 0)) return 0;
    let melhor = Infinity, de = 0;
    for (const f of faixas(canal)) {
      const base = Math.max(de, (liquido + f.fixo) / (1 - f.taxa)), r = arredondar(base, modo);
      melhor = Math.min(melhor, r <= f.ate ? r : paraCima(base) <= f.ate ? f.ate : Infinity);
      de = cent(f.ate + 0.01);
    }
    return melhor;
  }

  const horasDe = p => pos(p.horas) + pos(p.minutos) / 60;

  function calcular(peca, cfg) {
    const c = completar(cfg), n = Math.max(1, Math.round(N(peca.porImpressao, 1))), horas = horasDe(peca), i = c.impressora;
    const linhas = (peca.filamentos || []).map(f => {
      const fil = acharFilamento(c, f);
      return { filamento: fil, gramas: pos(f.gramas), valor: (pos(f.gramas) * pos(fil.precoKg)) / 1000 };
    });
    const material = soma(linhas, l => l.valor);
    const energia = ((horas * pos(i.watts)) / 1000) * pos(c.energia);
    const desgaste = horas * (pos(i.preco) / Math.max(1, pos(i.vida, 1)) + pos(i.manutencao));
    const perdas = ((material + energia + desgaste) * pos(c.perdas)) / 100;
    const trabalho = (pos(peca.trabalho) / 60) * pos(c.maoDeObra);
    const extras = soma(peca.extras || [], e => pos(e.valor));
    const custo = (material + energia + desgaste + perdas + trabalho) / n + extras;
    const canal = c.canais.find(x => x.id === peca.canal) || c.canais.find(x => x.id === c.canal) || c.canais[0];
    const margem = pos(peca.lucro, pos(c.lucro));
    const preco = precoNoCanal(custo * (1 + margem / 100), canal, peca.arredondar || c.arredondar);
    const taxa = preco - liquidoEm(preco, canal), lucro = preco - taxa - custo;
    return {
      preco, custo, lucro, taxa, canal, horas, margem, porImpressao: n, linhas,
      gramas: soma(linhas, l => l.gramas),
      minimo: precoNoCanal(custo, canal, "nao"),
      porHora: horas > 0 ? (lucro * n) / horas : 0,
      partes: { material: material / n, impressora: (energia + desgaste) / n, trabalho: trabalho / n, perdas: perdas / n, extras, taxa, lucro: Math.max(0, lucro) },
      detalhe: { energia: energia / n, desgaste: desgaste / n },
    };
  }

  // lucro se vender por outro preço
  const seVender = (preco, r) => liquidoEm(preco, r.canal) - r.custo;

  // Leva o peso e o tempo de um perfil para o filamento do dono.
  // Peso: pela densidade. Tempo: PETG imprime mais devagar que PLA (`petgTempo`, em %).
  function converter(perfil, tipo, cfg) {
    const c = completar(cfg), para = familia(tipo);
    const lista = perfil.filamentos && perfil.filamentos.length ? perfil.filamentos : [{ tipo: "PLA", gramas: perfil.gramas }];
    const total = soma(lista, f => pos(f.gramas)) || 1, k = pos(perfil.gramas) ? perfil.gramas / total : 1;
    const filamentos = lista.map(f => ({ tipo: para, gramas: Math.round(pos(f.gramas) * k * (DENSIDADE[para] / densidade(f.tipo)) * 10) / 10 }));
    const emPla = soma(lista, f => (familia(f.tipo) === "PLA" ? pos(f.gramas) : 0)) / total;
    const fator = para === "PETG" ? 1 + (emPla * pos(c.petgTempo)) / 100 : 1;
    return { filamentos, gramas: soma(filamentos, f => f.gramas), segundos: Math.round(perfil.segundos * fator), ajustado: lista.some(f => familia(f.tipo) !== para) };
  }

  // Peso e tempo a partir da malha (2 paredes, 15% de preenchimento). O tempo vem de 134 perfis reais de
  // uma cor, bico 0,4 mm: horas = 0,107 × gramas^0,78; o erro típico é de uma vez e meia para mais ou para menos.
  function estimar(malhas, tipo, cfg) {
    const c = completar(cfg), cm3 = soma(malhas, m => { const casca = Math.min(m.volume, m.area * 0.9); return casca + (m.volume - casca) * 0.15; }) / 1000;
    const horas = 0.107 * Math.pow(Math.max(0.1, cm3 * DENSIDADE.PLA), 0.78) * (familia(tipo) === "PETG" ? 1 + pos(c.petgTempo) / 100 : 1);
    const gramas = Math.round(cm3 * densidade(tipo) * 10) / 10;
    return { gramas, segundos: Math.round(horas * 3600), filamentos: [{ tipo: familia(tipo), gramas }] };
  }

  /* ---------- do site para a peça ---------- */
  // Perfil de impressão, nesta ordem: o pedido (`id`, ou o do link); o da impressora do dono; o padrão do autor ou o mais usado; no Printables, o do meio.
  function escolher(lido, c, id) {
    const pedido = lido.perfis.find(x => x.ids.includes(id || lido.perfil));
    if (pedido) return { ...pedido, motivo: "o perfil pedido" };
    const limpo = t => String(t).toLowerCase().replace(/[^a-z0-9]/g, ""), dono = limpo(c.impressora.nome), tipo = familia(acharFilamento(c).tipo);
    const minha = x => x.impressoras.some(i => limpo(i).length > 1 && dono.endsWith(limpo(i)));
    const do04 = lido.perfis.filter(x => x.bico === 0.4), lista = do04.length ? do04 : lido.perfis;
    const meus = lista.filter(minha).sort((a, b) => (familia(b.filamentos[0]?.tipo) === tipo) - (familia(a.filamentos[0]?.tipo) === tipo) || b.usos - a.usos);
    if (meus.length) return { ...meus[0], impressoras: [c.impressora.nome], motivo: "feito para a sua impressora" };
    if (lido.site === "Printables") {
      const c02 = lista.filter(x => x.camada === 0.2), q = [...(c02.length ? c02 : lista)].sort((a, b) => a.segundos - b.segundos);
      return { ...q[Math.floor((q.length - 1) / 2)], motivo: `o do meio entre ${q.length} arquivos` };
    }
    const q = [...lista].sort((a, b) => b.padrao - a.padrao || b.usos - a.usos)[0];
    return { ...q, motivo: q.padrao ? "o padrão do autor" : "o mais usado" };
  }

  // O que `lerSite` (sites.mjs) devolve vira { peca, perfil, resultado }, já no filamento e com os custos do dono.
  function montar(lido, cfg, nome, id) {
    const c = completar(cfg), perfil = escolher(lido, c, id), meu = acharFilamento(c), k = converter(perfil, meu.tipo, c), min = Math.max(1, Math.round(k.segundos / 60));
    const peca = {
      nome: String(nome || lido.titulo || "Peça sem nome").trim().slice(0, 90), link: lido.link, site: lido.site,
      perfil: [perfil.nome, perfil.impressoras.find(Boolean), `bico ${String(perfil.bico).replace(".", ",")}`].filter(Boolean).join(" · ").slice(0, 160),
      filamentos: k.filamentos.map(f => ({ id: meu.id, tipo: f.tipo, gramas: f.gramas })), horas: Math.floor(min / 60), minutos: min % 60,
      porImpressao: 1, trabalho: c.trabalho, extras: [], original: { tipo: perfil.filamentos[0]?.tipo || "PLA", gramas: Math.round(perfil.gramas * 10) / 10, segundos: perfil.segundos },
      ajustado: k.ajustado, estimado: !!perfil.incompleto,
    };
    return { peca, perfil, resultado: calcular(peca, c) };
  }

  const fmt = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  const moeda = v => fmt.format(Math.abs(v) < 0.005 ? 0 : v).replace(/\u00a0/g, " ");
  const numero = (v, casas = 2) => new Intl.NumberFormat("pt-BR", { maximumFractionDigits: casas }).format(v);
  function tempo(horas) {
    const m = Math.round(horas * 60), h = Math.floor(m / 60);
    return h && m % 60 ? `${h} h ${m % 60} min` : h ? `${h} h` : `${m} min`;
  }
  // "1.234,56", "1234.56", "1.000" e "0.799" viram número; texto vazio ou inválido vira NaN
  function lerNumero(t) {
    let s = String(t ?? "").replace(/[R$\s\u00a0%]/g, "");
    if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
    else if (/^[1-9]\d{0,2}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
    return /^-?\d*\.?\d+$|^-?\d+\.$/.test(s) ? parseFloat(s) : NaN;
  }

  g.Preco3D = { PADRAO, MODOS, completar, calcular, precoNoCanal, liquidoEm, seVender, arredondar, converter, estimar, montar, familia, acharFilamento, horasDe, moeda, numero, tempo, lerNumero };
})(globalThis);
