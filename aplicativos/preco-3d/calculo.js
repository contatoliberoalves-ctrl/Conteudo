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
    arredondar: "redondo",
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

  // g/cm³; o do PETG é o dos perfis da Anycubic
  const DENSIDADE = { PLA: 1.24, PETG: 1.23, PCTG: 1.23, ABS: 1.04, ASA: 1.07, TPU: 1.21, PC: 1.2, PA: 1.14 };
  // "PETG HF", "Voolt PETG preto" → PETG; nome sem material conhecido → PLA
  const TIPOS = Object.keys(DENSIDADE).sort((a, b) => b.length - a.length);
  const familia = t => { const s = String(t || "").toUpperCase(); return TIPOS.find(k => new RegExp("(^|[^A-Z])" + k + "(?![A-Z])").test(s)) || TIPOS.find(k => s.startsWith(k)) || "PLA"; };
  const densidade = t => DENSIDADE[familia(t)];

  const N = (v, padrao = 0) => (typeof v === "number" && Number.isFinite(v) ? v : padrao);
  const pos = (v, padrao = 0) => Math.max(0, N(v, padrao));
  const soma = (l, f = x => x) => l.reduce((s, x) => s + f(x), 0);
  const cent = v => Math.round(v * 100) / 100;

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

  // Preço nunca tem centavos. "redondo" anda de 1 em 1 até R$ 20, de 5 em 5 até R$ 200 e de 10 em 10 daí em diante.
  const MODOS = { redondo: "Redondo: 70, 75, 80", inteiro: "Real inteiro: 71, 72, 73" };
  const passo = (v, modo) => (modo === "inteiro" || v <= 20 ? 1 : v <= 200 ? 5 : 10);
  const arredondar = (v, modo) => (v > 0 ? Math.max(1, Math.ceil(v / passo(v, modo) - 1e-6)) * passo(v, modo) : 0);
  const modoDe = (peca, c) => [peca.arredondar, c.arredondar].find(m => Object.hasOwn(MODOS, m)) || PADRAO.arredondar;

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
      const base = Math.max(de, (liquido + f.fixo) / (1 - f.taxa)), r = arredondar(base, modo), teto = Math.floor(f.ate);
      melhor = Math.min(melhor, r <= f.ate ? r : base <= teto ? teto : Infinity);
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
    const modo = modoDe(peca, c), preco = precoNoCanal(custo * (1 + margem / 100), canal, modo);
    const taxa = preco - liquidoEm(preco, canal), lucro = preco - taxa - custo;
    return {
      preco, custo, lucro, taxa, canal, horas, margem, modo, porImpressao: n, linhas,
      gramas: soma(linhas, l => l.gramas),
      minimo: precoNoCanal(custo, canal, "inteiro"),
      porHora: horas > 0 ? (lucro * n) / horas : 0,
      partes: { material: material / n, impressora: (energia + desgaste) / n, trabalho: trabalho / n, perdas: perdas / n, extras, taxa, lucro: Math.max(0, lucro) },
      detalhe: { energia: energia / n, desgaste: desgaste / n },
    };
  }

  // lucro se vender por outro preço
  const seVender = (preco, r) => liquidoEm(preco, r.canal) - r.custo;

  // O que muda na peça para ela sair por `preco`: a margem que dá nele e, se ele não for redondo, o arredondamento de real em real.
  function paraPreco(preco, r) {
    const p = Math.max(1, Math.round(preco)), modo = arredondar(p, r.modo) === p ? r.modo : "inteiro";
    return { lucro: Math.max(0, Math.floor((seVender(p, r) / r.custo) * 1e4) / 100), arredondar: modo };
  }

  // Preço sugerido: a média entre o que as peças parecidas custam e a conta do dono (gastos mais lucro), em preço redondo e nunca abaixo do custo.
  // Das parecidas, vale a média das impressas em 3D (de todas, se forem menos de três), sem as que custam muito mais ou muito menos que a do meio.
  function sugerir(itens, r, conta) {
    const l = (itens || []).filter(x => x.preco > 0), im = l.filter(x => x.impressa), so3d = im.length > 2, v = (so3d ? im : l).map(x => x.preco).sort((a, b) => a - b);
    if (!v.length || !(r.custo > 0) || !(conta > 0)) return null;
    const meio = (v[(v.length - 1) >> 1] + v[v.length >> 1]) / 2, perto = v.length > 2 ? v.filter(x => x <= meio * 2.5 && x >= meio / 2.5) : v, mercado = soma(perto) / perto.length;
    const media = (mercado + conta) / 2, k = passo(media, r.modo), redondo = Math.max(1, Math.round(media / k)) * k, piso = arredondar(r.minimo, r.modo);
    return { preco: Math.max(redondo, piso), mercado, conta, n: perto.length, fora: v.length - perto.length, so3d, abaixo: redondo < piso };
  }

  // O que o Claude leu no print do fatiador vira peso e tempo da peça. Os metros de fio conferem as gramas: um metro de fio de 1,75 mm tem 2,405 cm³.
  const FIO = 2.405;
  function doPrint(d, cfg) {
    const c = completar(cfg), num = v => { const n = typeof v === "number" ? v : lerNumero(v); return n > 0 && n < 1e5 ? n : 0; }, dig = v => Math.round(v * 10) / 10;
    let l = [].concat(d?.filamentos || []).slice(0, 16).map(f => ({ fil: acharFilamento(c, { tipo: String(f?.tipo || "").slice(0, 30) }), g: num(f?.gramas), m: num(f?.metros) }));
    const torto = l.some(f => f.g && f.m && (f.g / (f.m * FIO) < 0.6 || f.g / (f.m * FIO) > 3));
    l = l.map(f => ({ id: f.fil.id, tipo: f.fil.tipo, gramas: f.g || f.m * FIO * densidade(f.fil.tipo) })).filter(f => f.gramas > 0);
    const total = num(d?.total), s = soma(l, f => f.gramas), k = total && s ? total / s : 1;
    if (total && !s) { const f = acharFilamento(c); l = [{ id: f.id, tipo: f.tipo, gramas: total }]; }
    else if (Math.abs(k - 1) > 0.02 && k > 0.3 && k < 3) l = l.map(f => ({ ...f, gramas: f.gramas * k })); // a tabela separa modelo, suporte e purga: vale o total
    const min = Math.round(num(d?.horas) * 60 + num(d?.minutos)), q = [].concat(d?.caixa || []).map(Number), nome = String(d?.nome || "").replace(/\s+/g, " ").trim().slice(0, 90);
    const [a, b, x, y] = q, certa = q.length === 4 && q.every(v => v >= 0 && v <= 1) && x - a > 0.04 && y - b > 0.04 && (x - a) * (y - b) < 0.9, folga = 0.06;
    return {
      filamentos: l.map(f => ({ ...f, gramas: dig(f.gramas) })), horas: Math.floor(min / 60), minutos: min % 60, torto,
      nome: /^(sem t[ií]tulo|untitled|plate|placa|mesa)\b/i.test(nome) ? "" : nome,
      caixa: certa ? [Math.max(0, a - folga * (x - a)), Math.max(0, b - folga * (y - b)), Math.min(1, x + folga * (x - a)), Math.min(1, y + folga * (y - b))] : null,
    };
  }

  // Leva o peso e o tempo de um perfil do site para a impressora do dono, com o perfil oficial da Kobra X (0,2 mm, 2 paredes, 15%) e o filamento dele.
  // O site mostra outra impressora e outros ajustes: `aj` traz as paredes, o preenchimento (%) e a camada (mm) de lá, quando ele informa; `minha`: já é a impressora do dono.
  // As contas saem de 30 formas fatiadas nos dois jeitos e de 3 peças que o dono fatiou: o peso costuma errar uns 5% e o tempo, uns 20%.
  function converter(perfil, tipo, aj) {
    const a = aj || {}, para = familia(tipo), lista = perfil.filamentos && perfil.filamentos.length ? perfil.filamentos : [{ tipo: "PLA", gramas: perfil.gramas }];
    const total = soma(lista, f => pos(f.gramas)) || 1, k = pos(perfil.gramas) ? perfil.gramas / total : 1, h = (a.camada || 0.2) / 0.2, tem = (paredes, cheio) => paredes * 0.235 + (cheio / 100) * 3.434 + 1;
    const r = a.minha ? 1 : 0.955 * (tem(2, 15) / tem(a.paredes || 2, a.preenchimento || 15)) * h ** 0.154;
    const filamentos = lista.map(f => ({ tipo: para, gramas: Math.round(pos(f.gramas) * k * r * (DENSIDADE[para] / densidade(f.tipo)) * 10) / 10 })), gramas = soma(filamentos, f => f.gramas);
    // o PETG sai mais devagar que o PLA: na impressora do dono, perto de 20% a mais
    const segundos = a.minha ? pos(perfil.segundos) * (para === "PETG" && familia(lista[0].tipo) === "PLA" ? 1.2 : 1) : Math.exp(3.025) * (gramas / DENSIDADE[para]) ** 0.27 * pos(perfil.segundos) ** 0.557 * h ** 0.266 * r ** 0.377;
    return { filamentos, gramas, segundos: Math.round(segundos) };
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
    if (meus.length) return { ...meus[0], impressoras: [c.impressora.nome], minha: true, motivo: "feito para a sua impressora" };
    if (lido.site === "Printables") {
      const c02 = lista.filter(x => x.camada === 0.2), q = [...(c02.length ? c02 : lista)].sort((a, b) => a.segundos - b.segundos);
      return { ...q[Math.floor((q.length - 1) / 2)], motivo: `o do meio entre ${q.length} arquivos` };
    }
    const q = [...lista].sort((a, b) => b.padrao - a.padrao || b.usos - a.usos)[0];
    return { ...q, motivo: q.padrao ? "o padrão do autor" : "o mais usado" };
  }

  // Um projeto pode ter várias mesas: as partes de uma peça ou peças diferentes. As marcadas (`usar`) dão o peso e o tempo da peça.
  // Com `ajustes` (o que veio de um site ou de um arquivo fatiado para outra impressora), cada mesa é convertida para a impressora e o filamento do dono; sem eles, os números valem como estão.
  function medir(mesas, ajustes, cfg) {
    const c = completar(cfg), meu = acharFilamento(c), uso = mesas.filter(m => m.usar !== false), junto = new Map(), feitas = ajustes ? uso.map(m => converter({ gramas: 0, ...m }, meu.tipo, ajustes)) : uso;
    for (const f of feitas.flatMap(m => m.filamentos)) { const k = familia(f.tipo) + "/" + (f.cor || ""), a = junto.get(k) || { tipo: f.tipo, gramas: 0 }; a.gramas += pos(f.gramas); junto.set(k, a); }
    const min = Math.max(1, Math.round(soma(feitas, m => pos(m.segundos)) / 60)), la = uso.flatMap(m => m.filamentos);
    return {
      filamentos: [...junto.values()].map(f => { const t = ajustes ? meu : acharFilamento(c, f); return { id: t.id, tipo: t.tipo, gramas: Math.round(f.gramas * 10) / 10 }; }), horas: Math.floor(min / 60), minutos: min % 60,
      ...(ajustes ? { original: { tipo: la[0]?.tipo || "PLA", gramas: Math.round(soma(la, f => pos(f.gramas)) * 10) / 10, segundos: soma(uso, m => pos(m.segundos)) } } : {}),
    };
  }

  // O que `lerSite` (sites.mjs) devolve vira { peca, perfil, resultado }, já no filamento e com os custos do dono.
  function montar(lido, cfg, nome, id) {
    const c = completar(cfg), perfil = escolher(lido, c, id), mesas = (perfil.partes || []).length > 1 ? perfil.partes.map(m => ({ nome: m.nome || "", segundos: m.segundos, filamentos: m.filamentos, usar: true })) : null;
    const ajustes = { paredes: perfil.paredes || 0, preenchimento: perfil.preenchimento || 0, camada: perfil.camada || 0, minha: !!perfil.minha }, igual = ajustes.minha && perfil.filamentos.every(f => familia(f.tipo) === familia(acharFilamento(c).tipo));
    const peca = {
      nome: String(nome || lido.titulo || "Peça sem nome").trim().slice(0, 90), link: lido.link, site: lido.site,
      perfil: [perfil.nome, perfil.impressoras.find(Boolean), `bico ${String(perfil.bico).replace(".", ",")}`].filter(Boolean).join(" · ").slice(0, 160),
      ...medir(mesas || [perfil], ajustes, c), ...(mesas ? { mesas } : {}), ajustes, porImpressao: 1, trabalho: c.trabalho, extras: [], estimado: !igual || !!perfil.incompleto,
    };
    return { peca, perfil, resultado: calcular(peca, c) };
  }

  // "R$ 70" e "R$ 4,38": centavos só aparecem quando existem
  const fmt = casas => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: casas, maximumFractionDigits: casas }), semCent = fmt(0), comCent = fmt(2);
  const moeda = v => { const x = cent(v) || 0; return (Number.isInteger(x) ? semCent : comCent).format(x).replace(/\u00a0/g, " "); };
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

  g.Preco3D = { PADRAO, MODOS, completar, calcular, precoNoCanal, liquidoEm, seVender, paraPreco, sugerir, doPrint, arredondar, densidade, converter, medir, montar, familia, acharFilamento, horasDe, moeda, numero, tempo, lerNumero };
})(globalThis);
