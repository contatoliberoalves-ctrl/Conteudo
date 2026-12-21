/* Adaptador: liga o módulo VisaoGeral ao painel Casa & Cartórios (financas/index.html).
   Cole este bloco no <script> principal do painel, depois das funções mesDe, agenda e do objeto ACOES,
   e troque o corpo de vGeral() como mostrado no fim. O conteúdo de visao-geral.js vai num <script>
   próprio, ANTES do script principal (o painel é um arquivo só: cole o código, não use src). */

const CORES_VG = { casa: '#2F6BFF', c1: '#14A05A', c2: '#E0812B' };
const curtoVG = t => t.length > 12 ? t.split(' ')[0] : t;

// Monta os dados no formato que o módulo espera (ver LEIA-ME.md).
function dadosVisaoGeral() {
  const P = [['casa', 'Casa', 'casa'], ['c1', cfg().c1.nome, 'cartorio'], ['c2', cfg().c2.nome, 'cartorio']]
    .map(([id, nome, tipo]) => ({ id, nome, curto: curtoVG(nome), cor: CORES_VG[id], tipo }));
  // Entradas e saídas dos últimos 7 meses, como o painel já calcula (inclui contas fixas pagas e
  // compras no cartão no mês da fatura). Só entra o que já foi pago ou recebido.
  const lancamentos = [];
  for (let i = 6; i >= 0; i--) {
    const m = addMes(MES_HOJE, -i);
    for (const e of ['casa', 'c1', 'c2']) {
      const x = mesDe(e, m);
      for (const r of x.rec) if (r.pago !== false) lancamentos.push({ id: r.ref + '|' + r.id + '|' + m, painel: e, tipo: 'rec', data: r.data, valor: r.valor, desc: r.desc, cat: r.cat, tags: r.tags || [], interno: /retirada/i.test(r.cat || '') });
      for (const g of x.gastos) if (g.pago !== false) lancamentos.push({ id: g.ref + '|' + g.id + '|' + m, painel: e, tipo: 'desp', data: g.data, valor: g.valor, desc: g.desc, cat: g.cat, tags: g.tags || [], interno: /retirada/i.test(g.cat || '') });
    }
  }
  // "a conferir" vem direto dos lançamentos, de qualquer mês.
  const tagsPorId = new Map(S.lanc.map(l => [l.id, l.tags || []]));
  for (const l of lancamentos) if (!l.tags.length) { const id = l.id.split('|')[1]; if (tagsPorId.has(id)) l.tags = tagsPorId.get(id); }
  // Contas em aberto (atrasadas e futuras), da mesma agenda que o painel usa.
  const contas = agenda().todos.map(x => ({ id: `${x.ref}|${x.id}|${x.data.slice(0, 7)}`, painel: x.esp, desc: x.desc, cat: x.cat, valor: x.valor, venc: x.data, pago: false }));
  // Investimentos: total e variação do mês pelo histórico de saldos.
  let investimentos = null;
  if (S.invest && S.invest.length) {
    const tot = S.invest.reduce((t, v) => t + (+v.saldo || 0), 0), ant = addMes(MES_HOJE, -1);
    const antes = S.invest.reduce((t, v) => t + (+((v.hist || {})[ant] ?? v.saldo) || 0), 0);
    investimentos = { total: tot, variacaoMes: tot - antes };
  }
  return {
    hoje: HOJE, nome: cfg().p1, paineis: P, lancamentos, contas, investimentos,
    acoes: {
      pagar: id => { const [ref, cid, mes] = id.split('|'); ACOES.pagar({ ref, id: cid, mes }); },
      novo: (t, painel) => t === 'fixa' ? ACOES.fixa({}) : t === 'invest' ? ACOES.investir() : ACOES.rapido({ tipo: t === 'rec' ? 'rec' : 'desp', esp: painel || '' }),
      irPara: (onde, x) => {
        if (onde === 'dia') return ACOES.lancDia({ id: x });
        if (onde === 'lancamentos') return ACOES.verLanc(x ? { tag: x } : {});
        if (onde === 'painel') return ACOES.ir({ id: x === 'c1' ? 'cartorio-1' : x === 'c2' ? 'cartorio-2' : 'casa' });
        if (onde === 'investimentos') return ACOES.ir({ id: 'investimentos' });
        if (onde === 'contas') return ACOES.ir({ id: 'casa' });
      }
    }
  };
}

// O elemento da Visão geral é criado uma vez e reaproveitado: assim a animação de entrada roda
// só ao abrir a tela, e não a cada gravação no banco.
const VG_EL = document.createElement('div');
let vgVisivel = false;

/* Novo corpo de vGeral(): devolve só um marcador. */
function vGeral() { return '<div id="vg-raiz"></div>'; }

// Encaixa e atualiza a Visão geral nova. Chame montaVG() em DOIS lugares de render():
//   1) troque   if(corpo===ULT)return;   por   if(corpo===ULT){montaVG();return}
//   2) acrescente   montaVG();   como última linha de render().
function montaVG() {
  const raiz = document.getElementById('vg-raiz');
  if (raiz || (S.view === 'geral' && VG_EL.isConnected)) {
    if (raiz) {
      if (!vgVisivel) VG_EL._vgMontado = false;   // reabriu a tela: anima de novo
      raiz.replaceWith(VG_EL);
    }
    vgVisivel = true;
    try { VisaoGeral.render(VG_EL, dadosVisaoGeral()); } catch (e) { console.warn(e); }
  } else vgVisivel = false;
}
