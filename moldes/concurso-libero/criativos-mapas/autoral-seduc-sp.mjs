// Criativos autorais dos Mapas do Edital SEDUC-SP Professor (FGV): peças que não existem nos 30 modelos,
// no clima do tema "Lousa e caderno" do kit, pensadas para professor: lição na lousa, diário de classe,
// boletim da nota final, avaliação corrigida em vermelho, mural das técnicas do vídeo, câmera gravando a aula,
// agenda de março e abril, régua da média em gestão, lápis por matéria, plano de aula da revisão e caderno de castigo.
// Também a oferta com a capa do pack sem o selo "100% do edital" (o pack cobre a parte comum e 5 disciplinas).
// Textos no JSON (kits/criativos/mapas-seduc-sp-autoral.json); cores e fontes de fatos.cores.
import { aux } from './autoral-tj-sp.mjs';
import { layouts as MARCA } from './marca.mjs';

const { PROP, F, folha, mini, corte, REG, diasAte, area, topo, botao, fundoEscuro, fundoPapel, titulo, texto, kicker, lista } = aux;
const W = 1080;
const GIZ = '#F4F1E6', AZUL = '#1F3A8C', VERMELHO = '#D7263D';

const cabeca = (ctx, d, y, { cor = '#fff', ts, sub = true, centro = false, max = 952 } = {}) => {
  const c = ctx.cores, hl = cor === '#fff' ? c.acentoClaro : c.acentoTexto;
  return `<div style="position:absolute;left:64px;right:64px;top:${y}px;z-index:10;${centro ? 'text-align:center' : ''}">
    ${kicker(ctx, d.kicker, cor === '#fff' ? c.acentoClaro : c.acentoTexto, 'margin-bottom:16px')}
    ${titulo(ctx, d.titulo, ts ?? d.ts ?? (ctx.st ? 92 : 78), cor, hl)}
    ${sub && d.sub ? texto(ctx, d.sub, d.ss ?? (ctx.st ? 34 : 30), cor === '#fff' ? 'rgba(255,255,255,.8)' : c.corpo, hl, `margin-top:18px;max-width:${max}px;${centro ? 'margin-left:auto;margin-right:auto' : ''}`) : ''}</div>`;
};
// lousa: verde do tema com manchas de giz apagado
const fundoLousa = c => `<div style="position:absolute;inset:0;background:
    radial-gradient(520px 260px at 22% 30%,rgba(255,255,255,.07),transparent 70%),
    radial-gradient(640px 300px at 78% 62%,rgba(255,255,255,.06),transparent 70%),
    radial-gradient(420px 220px at 40% 88%,rgba(255,255,255,.05),transparent 70%),${c.fundo}"></div>
  <div style="position:absolute;inset:0;opacity:.5;background-image:repeating-linear-gradient(97deg,rgba(255,255,255,.025) 0 2px,transparent 2px 9px)"></div>`;
const giz = (px, cor = GIZ) => `font-family:'Caveat',cursive;font-weight:700;font-size:${px}px;color:${cor};text-shadow:0 0 1px ${cor},0 0 6px rgba(255,255,255,.18)`;
// caderno: papel pautado com margem vermelha
const fundoCaderno = (c, { lh = 64, y0 = 0, margem = 120 } = {}) => `<div style="position:absolute;inset:0;background:#FFFDF6"></div>
  <div style="position:absolute;left:0;right:0;top:${y0}px;bottom:0;background-image:linear-gradient(transparent ${lh - 2}px,#BCD3EA ${lh - 2}px);background-size:100% ${lh}px"></div>
  ${margem ? `<div style="position:absolute;top:0;bottom:0;left:${margem}px;width:3px;background:#F0A4AE"></div>` : ''}`;
const fita = (giro = -4, w = 150) => `<div style="width:${w}px;height:42px;background:rgba(243,226,124,.82);transform:rotate(${giro}deg);box-shadow:0 2px 6px rgba(0,0,0,.12)"></div>`;
const tachinha = cor => `<div style="width:34px;height:34px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff8,transparent 45%),${cor};box-shadow:0 6px 10px rgba(0,0,0,.35)"></div>`;
const porDisc = ctx => String(ctx.fatos.porDisciplina || '').split(' · ').map(s => { const m = s.match(/^(.*\S)\s+(\d+)$/); return m ? { t: m[1], n: +m[2] } : null; }).filter(Boolean);
const coresPack = ctx => Object.values(ctx.pack.materias || {}).map(m => m.cor);

export const layouts = {
  // A oferta da família marca com a capa do pack, tapando o selo "100% do edital" da capa (o pack é parcial).
  ofertaCapa: (d, ctx) => {
    const html = MARCA.oferta(d, ctx), img = `<img src="${ctx.capa()}" style="width:100%;height:100%;display:block">`;
    return html.replace(img, img + '<div style="position:absolute;left:23.9%;top:67.3%;width:11.4%;height:10.6%;background:#fff"></div>');
  },

  // Lição na lousa: passos em giz e o mapa preso com fita. d: kicker, titulo, passos [], giz (frase), mapa, nota
  lousa: (d, ctx) => {
    const c = ctx.cores, { M } = F(c);
    const passos = lista(d.passos).map((p, i) => `<div style="display:flex;align-items:center;gap:20px;margin-bottom:20px">
        <div style="width:58px;height:58px;flex:none;border-radius:50%;border:4px solid ${c.acentoClaro};display:flex;align-items:center;justify-content:center;${giz(40, c.acentoClaro)}">${i + 1}</div>
        <div style="${giz(56)};line-height:1">${ctx.esc(ctx.sub(p))}</div></div>`).join('');
    return `${fundoLousa(c)}
    <div style="position:absolute;inset:0;border:22px solid #6B4A2B;box-shadow:inset 0 0 0 4px #8A6440,inset 0 10px 30px rgba(0,0,0,.4)"></div>
    ${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    ${cabeca(ctx, d, 150, { ts: 74 })}
    <div style="position:absolute;left:70px;top:${d.passosY ?? 440}px;width:540px;z-index:6">${passos}</div>
    <div data-livre style="position:absolute;left:610px;top:${d.mapaY ?? 470}px;transform:rotate(4deg);z-index:5">
      <div style="position:absolute;left:170px;top:-18px;z-index:2">${fita(-3)}</div>${folha(mini(ctx, d.mapa), 410)}</div>
    ${d.giz ? `<div style="position:absolute;left:70px;right:70px;top:${d.gizY ?? 930}px;${giz(72, c.acentoClaro)};z-index:6">${ctx.esc(ctx.sub(d.giz))}</div>` : ''}
    ${d.nota ? `<div style="position:absolute;left:70px;right:70px;top:${d.notaY ?? 1040}px;z-index:6">${texto(ctx, d.nota, 32, 'rgba(255,255,255,.85)', c.acentoClaro)}</div>` : ''}
    <div style="position:absolute;left:300px;bottom:44px;width:130px;height:26px;border-radius:5px;background:#F7F4EC;transform:rotate(-6deg);box-shadow:0 4px 8px rgba(0,0,0,.35);z-index:3"></div>
    ${botao(ctx, { ...d, ctaNota: '' }, {})}`;
  },

  // Diário de classe com as matérias do pack e a chamada. d: kicker, titulo, sub, itens? (porDisciplina)
  chamada: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), it = d.itens || porDisc(ctx), cs = coresPack(ctx);
    const rh = 74, top = d.tabelaY ?? 420;
    const linhas = it.map((i, k) => `<div style="display:grid;grid-template-columns:70px 1fr 140px 150px;align-items:center;height:${rh}px;border-top:2px solid ${c.borda};${k % 2 ? 'background:#FAF8F2' : ''}">
        <div style="${M};font-size:22px;color:${c.cinza};text-align:center">${String(k + 1).padStart(2, '0')}</div>
        <div style="display:flex;align-items:center;gap:14px"><span style="width:16px;height:16px;border-radius:4px;background:${cs[k] || c.acento}"></span><span style="${X};font-weight:700;font-size:29px;color:${c.tinta}">${ctx.esc(i.t)}</span></div>
        <div style="${T};font-size:34px;color:${c.tinta};text-align:center">${i.n}</div>
        <div style="text-align:center;font-family:'Caveat',cursive;font-weight:700;font-size:52px;line-height:1;color:${AZUL};transform:rotate(-5deg)">P</div></div>`).join('');
    return `${fundoPapel(c)}${topo(ctx, c.tinta, c.acentoTexto, d.tag)}
    ${cabeca(ctx, d, 150, { cor: c.tinta, sub: false, ts: 74 })}
    <div style="position:absolute;left:64px;right:64px;top:${top}px;background:#fff;border:2px solid ${c.borda};border-radius:14px;overflow:hidden;box-shadow:0 24px 50px -20px rgba(0,0,0,.3);z-index:5">
      <div style="display:grid;grid-template-columns:70px 1fr 140px 150px;align-items:center;height:64px;background:${c.fundo}">
        <div style="${M};font-size:18px;color:${c.acentoClaro};text-align:center">Nº</div>
        <div style="${M};font-size:18px;color:${c.acentoClaro}">Matéria</div>
        <div style="${M};font-size:18px;color:${c.acentoClaro};text-align:center">Mapas</div>
        <div style="${M};font-size:18px;color:${c.acentoClaro};text-align:center">Chamada</div></div>
      ${linhas}</div>
    ${d.sub ? `<div style="position:absolute;left:64px;right:64px;top:${top + 64 + it.length * rh + 34}px;z-index:6">${texto(ctx, d.sub, 28, c.corpo, c.acentoTexto)}</div>` : ''}
    ${botao(ctx, d, { claro: true })}`;
  },

  // Boletim da nota final. d: kicker, titulo, linhas [{etapa, vale, min, quando, mapa?}], total, nota
  boletim: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), rh = 96, top = d.tabelaY ?? 400;
    const cols = '1fr 110px 150px 200px';
    const linhas = lista(d.linhas).map((l, k) => `<div style="display:grid;grid-template-columns:${cols};align-items:center;min-height:${rh}px;border-top:2px solid ${c.borda};${l.mapa ? `background:${c.realce}` : ''}">
        <div style="padding-left:26px"><div style="${X};font-weight:700;font-size:28px;color:${c.tinta}">${ctx.esc(ctx.sub(l.etapa))}</div>${l.mapa ? `<div style="${M};font-size:16px;color:${c.acentoTexto};margin-top:6px">${ctx.esc(ctx.sub(l.mapa))}</div>` : ''}</div>
        <div style="${T};font-size:40px;color:${c.tinta};text-align:center">${ctx.esc(l.vale)}</div>
        <div style="${X};font-weight:600;font-size:24px;color:${c.corpo};text-align:center">${ctx.esc(l.min)}</div>
        <div style="${X};font-weight:600;font-size:22px;color:${c.cinza};text-align:center;padding-right:10px">${ctx.esc(l.quando)}</div></div>`).join('');
    const n = lista(d.linhas).length;
    return `${fundoPapel(c)}${topo(ctx, c.tinta, c.acentoTexto, d.tag)}
    ${cabeca(ctx, d, 150, { cor: c.tinta, sub: false, ts: 74 })}
    <div style="position:absolute;left:64px;right:64px;top:${top}px;background:#fff;border:3px solid ${c.fundo};border-radius:14px;overflow:hidden;box-shadow:0 24px 50px -20px rgba(0,0,0,.3);z-index:5">
      <div style="display:grid;grid-template-columns:${cols};align-items:center;height:62px;background:${c.fundo}">
        <div style="${M};font-size:18px;color:${c.acentoClaro};padding-left:26px">Etapa</div>
        <div style="${M};font-size:18px;color:${c.acentoClaro};text-align:center">Vale</div>
        <div style="${M};font-size:18px;color:${c.acentoClaro};text-align:center">Mínimo</div>
        <div style="${M};font-size:18px;color:${c.acentoClaro};text-align:center">Quando</div></div>
      ${linhas}
      <div style="display:grid;grid-template-columns:${cols};align-items:center;height:84px;border-top:3px solid ${c.fundo}">
        <div style="${M};font-size:22px;color:${c.tinta};padding-left:26px">Nota final</div>
        <div style="${T};font-size:46px;color:${c.acentoTexto};text-align:center">${ctx.esc(d.total || '100')}</div><div></div><div></div></div></div>
    ${d.nota ? `<div style="position:absolute;left:64px;right:64px;top:${top + 62 + n * rh + 84 + 30}px;z-index:6">${texto(ctx, d.nota, 27, c.corpo, c.acentoTexto)}</div>` : ''}
    ${botao(ctx, d, { claro: true })}`;
  },

  // Avaliação de certo ou errado corrigida a caneta vermelha. d: kicker, titulo, itens [{t, g: 'C'|'E'}], comentario
  correcao: (d, ctx) => {
    const c = ctx.cores, { M, MAQ } = F(c), ih = d.ih ?? 150, top = d.folhaY ?? 380;
    const its = lista(d.itens).map((i, k) => {
      const opc = ['C', 'E'].map(o => `<div style="position:relative;width:58px;height:58px;border:2px solid ${c.borda};border-radius:8px;display:flex;align-items:center;justify-content:center;${MAQ};font-weight:700;font-size:32px;color:${c.tinta}">${o}
          ${o === i.g ? `<div style="position:absolute;left:-12px;top:-10px;width:80px;height:76px;border:4px solid ${VERMELHO};border-radius:50%;transform:rotate(-10deg)"></div>` : ''}</div>`).join('');
      return `<div style="display:grid;grid-template-columns:54px 1fr 180px;gap:14px;align-items:center;height:${ih}px;border-top:2px dashed ${c.borda}">
        <div style="${MAQ};font-weight:700;font-size:30px;color:${c.tinta}">${k + 1}.</div>
        <div style="${MAQ};font-size:26px;line-height:1.32;color:${c.tinta}">${ctx.esc(ctx.sub(i.t))}</div>
        <div style="display:flex;gap:30px;justify-content:center">${opc}</div></div>`;
    }).join('');
    return `${fundoLousa(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    ${cabeca(ctx, d, 150, { sub: false, ts: 74 })}
    <div style="position:absolute;left:52px;right:52px;top:${top}px;background:#fff;border-radius:6px;padding:22px 34px 18px;box-shadow:0 30px 60px -20px rgba(0,0,0,.6);transform:rotate(-1deg);z-index:5">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;padding-bottom:14px">
        <div style="${M};font-size:22px;color:${c.tinta}">Avaliação · certo ou errado</div>
        <div style="${MAQ};font-size:24px;color:${c.cinza}">Nome: <span style="font-family:'Caveat',cursive;font-weight:700;font-size:38px;color:${AZUL}">${ctx.esc(ctx.sub(d.aluno || 'candidato(a)'))}</span></div></div>
      ${its}
      ${d.comentario ? `<div style="font-family:'Caveat',cursive;font-weight:700;font-size:44px;color:${VERMELHO};transform:rotate(-2deg);padding-top:10px;border-top:2px dashed ${c.borda}">${ctx.esc(ctx.sub(d.comentario))}</div>` : ''}</div>
    ${botao(ctx, { ...d, ctaNota: '' }, {})}`;
  },

  // Mural de cortiça com os títulos dos mapas presos por tachinhas. d: kicker, titulo, sub, mapas [], tachas?
  mural: (d, ctx) => {
    const c = ctx.cores, a = area(ctx), ms = lista(d.mapas), cores = [c.acento, '#2F7DE1', '#F3B13C', '#1E9E6A', '#8B5CF6'];
    const y0 = d.y0 ?? 730, passo = d.passo ?? 146, lw = 800;
    const tiras = ms.map((m, i) => `<div data-livre style="position:absolute;left:${i % 2 ? 190 : 90}px;top:${y0 + i * passo}px;transform:rotate(${i % 2 ? 2 : -2.4}deg);z-index:${6 + i}">
        <div style="position:absolute;left:${lw / 2 - 17}px;top:-14px;z-index:2">${tachinha(cores[i % 5])}</div>
        ${corte(ctx.mapa(m), REG.titulo, lw, 'border-radius:6px;box-shadow:0 16px 30px -10px rgba(0,0,0,.55)')}</div>`).join('');
    return `<div style="position:absolute;inset:0;background:radial-gradient(circle at 30% 20%,#D9A86B,#B98349 70%)"></div>
    <div style="position:absolute;inset:0;opacity:.55;background-image:radial-gradient(rgba(90,50,20,.45) 1.4px,transparent 1.6px),radial-gradient(rgba(255,235,200,.35) 1.2px,transparent 1.4px);background-size:17px 19px,23px 21px;background-position:0 0,9px 7px"></div>
    <div style="position:absolute;inset:0;border:26px solid #6B4A2B;box-shadow:inset 0 0 0 4px #8A6440"></div>
    ${topo(ctx, c.tinta, c.acentoTexto, d.tag)}
    <div style="position:absolute;left:84px;right:84px;top:${a.t + 80}px;background:#FFFDF6;border-radius:6px;padding:34px 38px 32px;box-shadow:0 22px 40px -14px rgba(0,0,0,.5);transform:rotate(-1deg);z-index:5">
      <div style="position:absolute;left:50%;top:-16px;margin-left:-17px">${tachinha(c.acento)}</div>
      ${kicker(ctx, d.kicker, c.acentoTexto, 'margin-bottom:14px')}
      ${titulo(ctx, d.titulo, d.ts ?? 80, c.tinta, c.acentoTexto)}
      ${texto(ctx, d.sub, 31, c.corpo, c.acentoTexto, 'margin-top:16px')}</div>
    ${tiras}
    ${botao(ctx, { ...d, ctaNota: '' }, { centro: true })}`;
  },

  // Câmera gravando a aula: REC, tempo mínimo e máximo, as 4 dimensões da rubrica. d: kicker, titulo, sub, dims [{n, t}], frase, mapa
  gravando: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), a = area(ctx), x0 = 56, y0 = a.t + 70, y1 = 1920 - a.b - 130;
    const canto = (l, t, r, b) => `<div style="position:absolute;${l}${t}${r}${b}width:64px;height:64px;border-color:#fff;border-style:solid;border-width:${t ? '6px' : '0'} ${r ? '6px' : '0'} ${b ? '6px' : '0'} ${l ? '6px' : '0'}"></div>`;
    const dims = lista(d.dims).map(i => `<div style="background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.18);border-radius:16px;padding:22px 24px">
        <div style="${T};font-size:64px;line-height:1;color:${c.acentoClaro}">${ctx.esc(i.n)}</div>
        <div style="${X};font-weight:700;font-size:28px;line-height:1.2;color:#fff;margin-top:10px">${ctx.esc(ctx.sub(i.t))}</div></div>`).join('');
    return `<div style="position:absolute;inset:0;background:radial-gradient(800px 900px at 50% 40%,${c.fundo2},#0B1714)"></div>
    ${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    <div style="position:absolute;left:${x0}px;right:${x0}px;top:${y0}px;height:${y1 - y0}px">
      ${canto('left:0;', 'top:0;', '', '')}${canto('', 'top:0;', 'right:0;', '')}${canto('left:0;', '', '', 'bottom:0;')}${canto('', '', 'right:0;', 'bottom:0;')}
      <div style="position:absolute;left:34px;top:30px;display:flex;align-items:center;gap:14px"><span style="width:26px;height:26px;border-radius:50%;background:#FF3B30;box-shadow:0 0 18px #FF3B30"></span><span style="${M};font-size:28px;color:#fff">REC ${ctx.esc(d.tempo || '05:00')}</span></div>
      <div style="position:absolute;right:34px;top:34px;${M};font-size:22px;color:rgba(255,255,255,.75)">${ctx.esc(ctx.sub(d.limite || 'mín. 5 · máx. 7 min'))}</div>
      <div style="position:absolute;left:40px;right:40px;top:110px">
        ${kicker(ctx, d.kicker, c.acentoClaro, 'margin-bottom:14px')}
        ${titulo(ctx, d.titulo, d.ts ?? 84, '#fff', c.acentoClaro)}
        ${texto(ctx, d.sub, 31, 'rgba(255,255,255,.82)', c.acentoClaro, 'margin-top:16px')}
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:34px">${dims}</div>
        ${d.frase ? `<div style="${giz(60, c.acentoClaro)};margin-top:26px;transform:rotate(-2deg)">${ctx.esc(ctx.sub(d.frase))}</div>` : ''}
      </div>
      ${d.mapa ? `<div data-livre style="position:absolute;left:60px;right:60px;bottom:40px;transform:rotate(-1.5deg)">${corte(ctx.mapa(d.mapa), REG.titulo, 848, 'border-radius:8px;box-shadow:0 18px 34px -10px rgba(0,0,0,.6)')}</div>` : ''}
    </div>
    ${botao(ctx, { ...d, ctaNota: '' }, { centro: true })}`;
  },

  // Agenda com março e abril: a janela do vídeo e a prova. d: kicker, titulo, ano, janela [ini, fim] ISO, prova ISO, legenda []
  agenda: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), a = area(ctx);
    const ini = new Date(d.janela[0] + 'T12:00:00'), fim = new Date(d.janela[1] + 'T12:00:00'), prova = new Date(d.prova + 'T12:00:00');
    const nomes = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    const cel = 60;
    const mes = (ano, m) => {
      const pri = new Date(ano, m, 1, 12), dias = new Date(ano, m + 1, 0).getDate(), off = pri.getDay();
      let html = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(s => `<div style="${M};font-size:16px;color:${c.cinza};text-align:center">${s}</div>`).join('');
      for (let i = 0; i < off; i++) html += '<div></div>';
      for (let dd = 1; dd <= dias; dd++) {
        const dt = new Date(ano, m, dd, 12), naJanela = dt >= ini && dt <= fim, ehProva = +dt === +prova;
        html += `<div style="position:relative;height:${cel}px;display:flex;align-items:center;justify-content:center;${naJanela ? `background:${c.realce};` : ''}">
          <span style="${X};font-weight:${naJanela || ehProva ? 800 : 500};font-size:26px;color:${ehProva ? c.acentoTexto : naJanela ? c.acentoTexto : c.tinta}">${dd}</span>
          ${ehProva ? `<div style="position:absolute;inset:-2px 0;border:4px solid ${c.acento};border-radius:50%;transform:rotate(-8deg)"></div>` : ''}</div>`;
      }
      return `<div style="background:#fff;border-radius:16px;padding:22px 18px 16px;box-shadow:0 20px 40px -18px rgba(0,0,0,.3);border:2px solid ${c.borda}">
        <div style="${T};font-size:40px;color:${c.tinta};margin:0 0 12px 8px">${nomes[m]}</div>
        <div style="display:grid;grid-template-columns:repeat(7,${cel}px);row-gap:4px">${html}</div></div>`;
    };
    const ano = +d.prova.slice(0, 4);
    const leg = lista(d.legenda).map(l => `<div style="display:flex;align-items:center;gap:18px;margin-top:16px">
        <span style="flex:none;width:40px;height:34px;border-radius:8px;${l.tipo === 'prova' ? `border:4px solid ${c.acento};border-radius:50%` : `background:${c.realce};border:2px solid ${c.lilas}`}"></span>
        <span style="${X};font-weight:600;font-size:30px;color:${c.tinta}">${ctx.r(l.t, c.acentoTexto, c.tinta)}</span></div>`).join('');
    const dias = diasAte(d.prova);
    return `${fundoPapel(c)}${topo(ctx, c.tinta, c.acentoTexto, d.tag)}
    ${cabeca(ctx, d, a.t + 90, { cor: c.tinta, sub: false })}
    <div style="position:absolute;left:40px;right:40px;top:${d.calY ?? 700}px;display:flex;gap:20px;justify-content:center">${mes(ano, prova.getMonth() - 1)}${mes(ano, prova.getMonth())}</div>
    <div style="position:absolute;left:64px;right:64px;top:${d.legY ?? 1185}px">${leg}
      <div style="${T};font-size:48px;color:${c.acentoTexto};margin-top:26px">${ctx.esc(ctx.sub((d.faltam || 'Faltam {n} dias para a prova.').replace('{n}', dias)))}</div></div>
    ${botao(ctx, { ...d, ctaNota: '' }, { centro: true, claro: true })}`;
  },

  // Régua escolar de 0 a 10 com a média dos aprovados. d: kicker, titulo, sub, valor, max, rotValor, rotMax, nota, fonte
  regua: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), max = d.max ?? 10, x0 = 96, larg = 888, y = d.reguaY ?? 690;
    const px = v => x0 + (v / max) * larg;
    let ticks = '';
    for (let i = 0; i <= max * 10; i++) {
      const v = i / 10, h = i % 10 === 0 ? 54 : i % 5 === 0 ? 36 : 22;
      ticks += `<div style="position:absolute;left:${px(v) - 1.5}px;top:${y}px;width:3px;height:${h}px;background:#5A4520"></div>`;
      if (i % 10 === 0) ticks += `<div style="position:absolute;left:${px(v) - 30}px;width:60px;top:${y + 62}px;text-align:center;${T};font-size:34px;color:#5A4520">${v}</div>`;
    }
    const v = +String(d.valor).replace(',', '.');
    return `${fundoLousa(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    ${cabeca(ctx, d, 150, { ts: 76 })}
    <div style="position:absolute;left:${x0 - 40}px;width:${larg + 80}px;top:${y - 6}px;height:150px;border-radius:12px;background:linear-gradient(180deg,#F7DE8E,#EBC566);box-shadow:0 24px 40px -14px rgba(0,0,0,.6),inset 0 -6px 0 rgba(0,0,0,.08)"></div>
    ${ticks}
    <div style="position:absolute;left:${px(0)}px;width:${px(v) - px(0)}px;top:${y + 112}px;height:16px;border-radius:8px;background:${c.acento};opacity:.9"></div>
    <div style="position:absolute;left:${px(v) - 2}px;top:${y - 120}px;width:4px;height:120px;background:${c.acento}"></div>
    <div style="position:absolute;left:${px(v) - 210}px;width:420px;top:${y - 206}px;text-align:center">
      <div style="${T};font-size:64px;line-height:1;color:${c.acento}">${ctx.esc(d.valor)}</div>
      <div style="${M};font-size:18px;color:#fff;margin-top:8px">${ctx.esc(ctx.sub(d.rotValor || ''))}</div></div>
    <div style="position:absolute;right:${1080 - px(max) - 30}px;top:${y - 98}px;text-align:right;${M};font-size:18px;color:${c.acentoClaro}">${ctx.esc(ctx.sub(d.rotMax || ''))}<div style="width:4px;height:60px;background:${c.acentoClaro};margin:8px 28px 0 auto"></div></div>
    ${d.nota ? `<div style="position:absolute;left:64px;right:64px;top:${y + 190}px">${texto(ctx, d.nota, 32, '#fff', c.acentoClaro)}</div>` : ''}
    ${d.fonte ? `<div style="position:absolute;left:64px;right:64px;top:${y + 300}px;${X};font-size:20px;color:rgba(255,255,255,.55)">${ctx.esc(ctx.sub(d.fonte))}</div>` : ''}
    ${botao(ctx, d, {})}`;
  },

  // Lápis de cor com o tamanho do número de mapas de cada matéria. d: kicker, titulo, itens? (porDisciplina)
  lapis: (d, ctx) => {
    const c = ctx.cores, { T, X } = F(c), it = d.itens || porDisc(ctx), cs = coresPack(ctx), max = Math.max(...it.map(i => i.n));
    const top = d.y0 ?? 400, passo = d.passo ?? 96, lmax = 740, h = 58;
    const lapis = it.map((i, k) => {
      const corpo = 140 + (i.n / max) * (lmax - 140), cor = cs[k] || c.acento;
      return `<div style="position:absolute;left:64px;top:${top + k * passo}px;height:${h}px;display:flex;align-items:center">
        <div style="width:34px;height:${h}px;border-radius:12px 0 0 12px;background:#F2A0B5"></div>
        <div style="width:30px;height:${h}px;background:repeating-linear-gradient(90deg,#C9CED3 0 6px,#9AA1A8 6px 9px)"></div>
        <div style="width:${corpo}px;height:${h}px;background:linear-gradient(180deg,rgba(255,255,255,.25),transparent 35%,rgba(0,0,0,.18)),${cor};display:flex;align-items:center;padding-left:20px">
          <span style="${X};font-weight:800;font-size:26px;color:#fff;white-space:nowrap;text-shadow:0 1px 2px rgba(0,0,0,.35)">${ctx.esc(i.t)}</span></div>
        <div style="width:0;height:0;border-top:${h / 2}px solid transparent;border-bottom:${h / 2}px solid transparent;border-left:60px solid #EBC99A;position:relative">
          <div style="position:absolute;left:-22px;top:-9px;width:0;height:0;border-top:9px solid transparent;border-bottom:9px solid transparent;border-left:22px solid ${cor}"></div></div>
        <div style="${T};font-size:40px;color:#fff;margin-left:18px">${i.n}</div></div>`;
    }).join('');
    return `${fundoLousa(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    ${cabeca(ctx, d, 150, { ts: 76, sub: false })}
    ${lapis}
    ${d.sub ? `<div style="position:absolute;left:64px;right:64px;top:${top + it.length * passo + 14}px">${texto(ctx, d.sub, 28, 'rgba(255,255,255,.82)', c.acentoClaro)}</div>` : ''}
    ${botao(ctx, d, {})}`;
  },

  // Plano de aula da revisão, preenchido à mão no caderno. d: kicker, titulo, campos [{rot, t}]
  plano: (d, ctx) => {
    const c = ctx.cores, { M } = F(c), a = area(ctx), lh = 58, top = d.folhaY ?? 640;
    const campos = lista(d.campos).map(f => `<div style="display:grid;grid-template-columns:230px 1fr;align-items:start;margin-bottom:${d.gap ?? 34}px">
        <div style="${M};font-size:20px;color:${c.acentoTexto};padding-top:18px">${ctx.esc(ctx.sub(f.rot))}</div>
        <div style="font-family:'Caveat',cursive;font-weight:700;font-size:48px;line-height:${lh}px;color:${AZUL}">${ctx.r(f.t, VERMELHO, AZUL)}</div></div>`).join('');
    return `${fundoCaderno(c, { lh, y0: 0, margem: 0 })}
    ${topo(ctx, c.tinta, c.acentoTexto, d.tag)}
    ${cabeca(ctx, d, a.t + 90, { cor: c.tinta, sub: false })}
    <div style="position:absolute;left:44px;right:44px;top:${top}px;background:#fff;border:3px solid ${c.tinta};border-radius:10px;padding:0 30px 10px;box-shadow:0 24px 50px -20px rgba(0,0,0,.35)">
      <div style="${M};font-size:26px;color:#fff;background:${c.tinta};margin:0 -30px 18px;padding:18px 30px">${ctx.esc(ctx.sub(d.cabecalho || 'Plano de aula'))}</div>
      ${campos}</div>
    ${botao(ctx, { ...d, ctaNota: '' }, { centro: true, claro: true })}`;
  },

  // Caderno de castigo: a frase repetida à mão e o mapa colado. d: kicker, titulo, frase, vezes, mapa, nota
  caderno: (d, ctx) => {
    const c = ctx.cores, lh = 66, y0 = d.linhasY ?? 462, n = d.vezes ?? 5;
    const linhas = Array.from({ length: n }, (_, i) => `<div style="position:absolute;left:150px;right:40px;top:${y0 + i * lh + 12}px;font-family:'Caveat',cursive;font-weight:700;font-size:50px;line-height:${lh}px;color:${AZUL};white-space:nowrap;opacity:${1 - i * .06};transform:rotate(${(i % 2 ? .4 : -.3)}deg)">${ctx.esc(ctx.sub(d.frase))}</div>`).join('');
    return `${fundoCaderno(c, { lh, y0: 0 })}
    ${topo(ctx, c.tinta, c.acentoTexto, d.tag)}
    <div style="position:absolute;left:150px;right:64px;top:150px;z-index:10">
      ${kicker(ctx, d.kicker, c.acentoTexto, 'margin-bottom:14px')}${titulo(ctx, d.titulo, d.ts ?? 70, c.tinta, c.acentoTexto)}</div>
    ${linhas}
    ${d.nota ? `<div style="position:absolute;left:150px;width:410px;top:${y0 + n * lh + 40}px;z-index:6">${texto(ctx, d.nota, 30, c.tinta, c.acentoTexto)}</div>` : ''}
    <div data-livre style="position:absolute;left:585px;top:${y0 + n * lh + 44}px;transform:rotate(3deg);z-index:5">
      <div style="position:absolute;left:150px;top:-18px;z-index:2">${fita(-4)}</div>${folha(mini(ctx, d.mapa), 430)}</div>
    ${botao(ctx, { ...d, ctaNota: '' }, { claro: true })}`;
  },
};
