// Criativos autorais dos Mapas do Edital DPE-RN · Defensor (só deste concurso).
// Ideias que não estão nos 30 modelos: ficha de atendimento, os 4 grupos da objetiva, desafio de 3 afirmativas,
// edital × mapa, ritmo até a prova, ranking das matérias, senha de atendimento, custos legis × vulnerabilis,
// capa de autos, polaroides e caixinha de perguntas. Textos no JSON (kits/criativos/mapas-dpe-rn-autoral.json).
// As funções de base (kit) também são usadas pelos autorais de outros concursos do mesmo autor.
import fs from 'node:fs';
import { REG, layouts as NAT } from './nativo.mjs';

const PROP = 2480 / 3508;
const BW = 1400, BH = 990;

// ---------- base comum
export const kit = ctx => {
  const c = ctx.cores;
  const T = `font-family:${c.fTitulo};font-weight:800;letter-spacing:-.03em`;
  const X = `font-family:${c.fTexto}`;
  const M = `font-family:${c.fRotulo};font-weight:500;letter-spacing:.08em;text-transform:uppercase`;
  const r = (s, hl = c.acentoClaro, b = 'inherit') => ctx.r(s, hl, b);
  const folha = (src, w, estilo = '') => `<div style="width:${w}px;height:${Math.round(w * PROP)}px;border-radius:${Math.max(5, Math.round(w / 90))}px;overflow:hidden;background:#fff;box-shadow:0 2px 0 rgba(0,0,0,.04),0 26px 50px -12px rgba(0,0,0,.5),0 10px 20px -8px rgba(0,0,0,.3);${estilo}"><img src="${src}" style="width:100%;height:100%;display:block"></div>`;
  const mini = nome => { const f = ctx.mapa(nome), j = f.replace('/png/', '/mini/').replace(/\.png$/, '.jpg'); return fs.existsSync(j.replace('file://', '')) ? j : f; };
  // recorte do mapa: regiao (nome em REG) ou caixa [x, y, w, h] na base 1400×990; largura em px
  const rec = (nome, reg, largura, estilo = '') => {
    const [x, y, w, h] = Array.isArray(reg) ? reg : REG[reg || 'inteiro'], s = largura / w;
    return `<div style="position:relative;width:${largura}px;height:${Math.round(h * s)}px;overflow:hidden;background:#fff;${estilo}"><img src="${ctx.mapa(nome)}" style="position:absolute;width:${BW * s}px;height:${BH * s}px;left:${-x * s}px;top:${-y * s}px;max-width:none"></div>`;
  };
  const altRec = (reg, largura) => { const [, , w, h] = Array.isArray(reg) ? reg : REG[reg || 'inteiro']; return Math.round(h * largura / w); };
  const st = ctx.st, top = st ? 270 : 60, pe = st ? 350 : 60;
  const btn = (txt, cor = c.acento, corTxt = '#fff', px = 34) => `<span style="${T};font-weight:700;letter-spacing:-.01em;font-size:${px}px;color:${corTxt};background:${cor};padding:24px 38px;border-radius:14px;display:inline-block;white-space:nowrap;box-shadow:0 14px 34px rgba(0,0,0,.25)">${ctx.esc(ctx.sub(txt))} →</span>`;
  const marca = (cor = '#fff', sub = c.acentoClaro) => ctx.marca(28, cor, sub);
  const arroba = (cor) => `<span style="${M};font-size:22px;color:${cor}">${ctx.esc(ctx.fatos.perfil)}</span>`;
  const rodape = (cor = '#fff', btnCor = c.acento, btnTxt = '#fff', txt) => `<div style="position:absolute;left:64px;right:64px;bottom:${pe}px;display:flex;justify-content:space-between;align-items:center;z-index:40">${btn(txt ?? ctx.fatos.cta, btnCor, btnTxt)}${arroba(cor)}</div>`;
  const check = (cor, px = 34, traco = '#fff') => `<svg width="${px}" height="${px}" viewBox="0 0 24 24" style="flex:none"><circle cx="12" cy="12" r="12" fill="${cor}"/><path d="M6.5 12.5l3.5 3.5 7.5-8" fill="none" stroke="${traco}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const grao = `<div style="position:absolute;inset:0;opacity:.35;background-image:radial-gradient(rgba(0,0,0,.06) 1px,transparent 1px);background-size:5px 5px;pointer-events:none"></div>`;
  const dias = iso => { const h = new Date(); h.setHours(0, 0, 0, 0); return Math.round((new Date(iso + 'T00:00:00') - h) / 864e5); };
  return { c, T, X, M, r, folha, mini, rec, altRec, st, top, pe, btn, marca, arroba, rodape, check, grao, dias };
};

// ---------- layouts
export const layouts = {
  // Ficha de atendimento: o candidato é o "assistido"; demanda, situação, encaminhamento e carimbo. Print grampeado.
  // d: titulo, campos [{rot, t}], encaminhamento, carimbo, mapa, legenda
  ficha: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const campos = (d.campos || []).map(f => `<div style="display:grid;grid-template-columns:230px 1fr;gap:18px;padding:16px 0;border-bottom:2px dotted #C9BFAE;align-items:baseline">
      <div style="${M};font-size:19px;color:${c.cinza}">${ctx.esc(f.rot)}</div>
      <div style="font-family:'Caveat',cursive;font-weight:700;font-size:44px;line-height:1.05;color:#1F3B8C">${k.r(f.t, c.acentoTexto)}</div></div>`).join('');
    return `<div style="position:absolute;inset:0;background:${c.fundo}"></div>
    <div style="position:absolute;inset:0;background:radial-gradient(700px 500px at 90% 0%,rgba(255,154,114,.25),transparent 60%),radial-gradient(800px 600px at 0% 100%,rgba(46,170,170,.22),transparent 60%)"></div>
    <div style="position:absolute;left:64px;top:56px;z-index:5">${k.marca()}</div>
    <div style="position:absolute;left:64px;right:64px;top:150px;${T};font-size:64px;line-height:1.04;color:#fff;z-index:5">${k.r(d.titulo)}</div>
    <div style="position:absolute;left:70px;top:330px;width:870px;background:${c.papel};border-radius:8px;transform:rotate(-1.5deg);box-shadow:0 40px 80px rgba(0,0,0,.5);padding:38px 46px 40px;z-index:6">
      ${k.grao}
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:4px solid ${c.tinta};padding-bottom:16px">
        <div style="${T};font-size:34px;color:${c.tinta}">FICHA DE ATENDIMENTO</div>
        <div style="${M};font-size:20px;color:${c.cinza}">nº ${ctx.esc(ctx.sub(d.numero || '{{mapas}}'))}</div></div>
      ${campos}
      <div style="display:flex;gap:16px;align-items:center;margin-top:22px">
        <div style="${M};font-size:19px;color:${c.cinza};width:230px">Encaminhamento</div>
        <div style="${X};font-weight:800;font-size:34px;line-height:1.15;color:${c.tinta}">${k.r(d.encaminhamento, c.acentoTexto)}</div></div>
    </div>
    <div style="position:absolute;left:${d.carimboX ?? 560}px;top:${d.carimboY ?? 760}px;transform:rotate(-14deg);z-index:9;border:7px solid ${c.acento};color:${c.acento};border-radius:12px;padding:10px 26px;${T};font-size:52px;letter-spacing:.04em;opacity:.95;background:rgba(6,38,46,.35)">${ctx.esc(ctx.sub(d.carimbo || 'ATENDIDO'))}</div>
    <div data-livre style="position:absolute;left:620px;top:${d.mapaY ?? 880}px;transform:rotate(7deg);z-index:8">${k.folha(ctx.mapa(d.mapa), 420)}
      <div style="position:absolute;left:60px;top:-18px;width:90px;height:34px;background:linear-gradient(180deg,#d9d9d9,#a9a9a9);border-radius:4px;transform:rotate(-8deg);box-shadow:0 3px 6px rgba(0,0,0,.3)"></div></div>
    ${k.rodape('#fff', c.acento, '#fff', d.cta)}`;
  },

  // Os 4 grupos da objetiva: cartões 2×2 com matérias, nº de mapas e uma miniatura.
  // d: kicker, titulo, grupos [{n, mats, mapas, mapa}], nota
  grupos: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const cards = (d.grupos || []).map((g, i) => `<div style="background:${i % 3 === 0 ? c.fundo2 : 'rgba(255,255,255,.05)'};border:2px solid ${i % 3 === 0 ? 'rgba(255,154,114,.5)' : 'rgba(255,255,255,.14)'};border-radius:20px;padding:26px 26px 0;overflow:hidden;display:flex;flex-direction:column;height:${d.cardH ?? 400}px">
        <div style="display:flex;justify-content:space-between;align-items:baseline"><div style="${M};font-size:20px;color:${c.acentoClaro}">Grupo ${ctx.esc(g.n)} · 25 questões</div></div>
        <div style="display:flex;align-items:baseline;gap:12px;margin-top:14px"><div style="${T};font-size:76px;line-height:.9;color:#fff">${ctx.esc(g.mapas)}</div><div style="${M};font-size:19px;color:rgba(255,255,255,.6)">mapas</div></div>
        <div style="${X};font-weight:600;font-size:25px;line-height:1.28;color:rgba(255,255,255,.86);margin-top:14px;min-height:96px">${k.r(g.mats)}</div>
        <div data-livre style="margin-top:auto;transform:translateY(34px) rotate(-3deg);margin-left:20px">${k.folha(k.mini(g.mapa), 400)}</div></div>`).join('');
    return `<div style="position:absolute;inset:0;background:radial-gradient(900px 600px at 100% 0%,rgba(226,87,58,.28),transparent 60%),${c.fundo}"></div>
    <div style="position:absolute;left:64px;right:64px;top:56px;display:flex;justify-content:space-between;align-items:center">${k.marca()}<span style="${M};font-size:20px;color:${c.acentoClaro};border:2px solid rgba(255,154,114,.45);padding:9px 14px;border-radius:8px">${ctx.esc(ctx.sub(d.tag || ctx.pack.padrao.concurso))}</span></div>
    <div style="position:absolute;left:64px;right:64px;top:146px">
      <div style="${M};font-size:22px;color:${c.acentoClaro};margin-bottom:14px">${ctx.esc(ctx.sub(d.kicker || ''))}</div>
      <div style="${T};font-size:${d.ts ?? 66}px;line-height:1.03;color:#fff">${k.r(d.titulo)}</div></div>
    <div style="position:absolute;left:64px;right:64px;top:${d.gradeY ?? 368}px;display:grid;grid-template-columns:1fr 1fr;gap:22px">${cards}</div>
    ${d.nota ? `<div style="position:absolute;left:64px;right:64px;bottom:170px;${X};font-weight:600;font-size:28px;color:rgba(255,255,255,.82)">${k.r(d.nota, c.acentoClaro, '#fff')}</div>` : ''}
    ${k.rodape('rgba(255,255,255,.6)', c.acento, '#fff', d.cta)}`;
  },

  // Desafio de 3 afirmativas (story): cada uma com "certo ou errado?" e, embaixo, o gabarito em faixa "vire" de cabeça para baixo.
  // d: titulo, itens [{t, g, por, mapa}], sub
  desafio: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const its = (d.itens || []).map((it, i) => `<div style="background:#fff;border-radius:24px;padding:30px 34px;box-shadow:0 20px 40px rgba(0,0,0,.25);display:grid;grid-template-columns:64px 1fr;gap:20px;align-items:start;padding:24px 28px">
      <div style="width:74px;height:74px;border-radius:50%;background:${c.acento};color:#fff;${T};font-size:38px;display:flex;align-items:center;justify-content:center">${i + 1}</div>
      <div><div style="${X};font-weight:600;font-size:${d.px ?? 31}px;line-height:1.28;color:#14262A">${k.r(it.t, c.acentoTexto, '#06262E')}</div>
      <div style="${M};font-size:18px;color:${c.cinza};margin-top:12px">${ctx.esc(it.de || '')}</div></div></div>`).join('');
    const gab = (d.itens || []).map((it, i) => `<span style="display:inline-flex;gap:10px;align-items:center"><b style="${T};font-size:30px">${i + 1}</b><span style="${X};font-weight:800;font-size:30px">${ctx.esc(it.g)}</span></span>`).join('<span style="opacity:.4">·</span>');
    const pq = (d.itens || []).map((it, i) => `<div style="${X};font-weight:500;font-size:25px;line-height:1.3;color:rgba(255,255,255,.88)"><b style="color:${c.acentoClaro}">${i + 1}.</b> ${k.r(it.por, c.acentoClaro, '#fff')}</div>`).join('');
    return `<div style="position:absolute;inset:0;background:linear-gradient(170deg,${c.fundo2},${c.fundo} 60%)"></div>
    <div style="position:absolute;inset:0;background:radial-gradient(800px 600px at 100% 10%,rgba(226,87,58,.3),transparent 60%)"></div>
    <div style="position:absolute;left:64px;right:64px;top:${k.top}px">
      <div style="display:flex;justify-content:space-between;align-items:center">${k.marca()}<span style="${M};font-size:20px;color:${c.acentoClaro}">${ctx.esc(ctx.sub(d.kicker || ''))}</span></div>
      <div style="${T};font-size:${d.ts ?? 74}px;line-height:1.03;color:#fff;margin-top:30px">${k.r(d.titulo)}</div>
      <div style="${X};font-weight:500;font-size:30px;color:rgba(255,255,255,.8);margin-top:18px">${k.r(d.sub || '', c.acentoClaro, '#fff')}</div>
      <div style="display:grid;gap:18px;margin-top:28px">${its}</div>
      <div style="margin-top:26px;border:2px dashed rgba(255,154,114,.6);border-radius:20px;padding:24px 28px">
        <div style="display:flex;justify-content:space-between;align-items:center;color:#fff"><span style="${M};font-size:20px;color:${c.acentoClaro}">gabarito</span><span style="display:flex;gap:16px;align-items:center">${gab}</span></div>
        <div style="display:grid;gap:10px;margin-top:16px">${pq}</div></div>
    </div>
    ${k.rodape('rgba(255,255,255,.6)', c.acento, '#fff', d.cta)}`;
  },

  // Edital × mapa: o trecho do edital (texto) em cima, com marca-texto, e o print do mapa que responde, embaixo.
  // d: kicker, titulo, item (rótulo do edital), trecho (texto com [[marca]]), mapa, regiao, legenda
  editalMapa: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const trecho = ctx.esc(ctx.sub(d.trecho)).replace(/\[\[(.+?)\]\]/g, `<span style="background:linear-gradient(transparent 55%,rgba(255,154,114,.75) 55%);padding:0 2px">$1</span>`);
    const lw = 952, reg = d.regiao || 'cima';
    return `<div style="position:absolute;inset:0;background:${c.papel}"></div>${k.grao}
    <div style="position:absolute;left:64px;right:64px;top:56px;display:flex;justify-content:space-between;align-items:center">${k.marca(c.tinta, c.acentoTexto)}<span style="${M};font-size:20px;color:${c.acentoTexto}">${ctx.esc(ctx.sub(d.kicker || ''))}</span></div>
    <div style="position:absolute;left:64px;right:64px;top:140px;${T};font-size:${d.ts ?? 62}px;line-height:1.04;color:${c.tinta}">${k.r(d.titulo, c.acentoTexto)}</div>
    <div style="position:absolute;left:64px;right:64px;top:${d.trechoY ?? 330}px;background:#fff;border:2px solid ${c.borda};border-radius:14px;padding:26px 30px;box-shadow:0 12px 30px rgba(6,38,46,.08)">
      <div style="${M};font-size:18px;color:${c.cinza};margin-bottom:12px">${ctx.esc(ctx.sub(d.item))}</div>
      <div style="font-family:'Courier New','Liberation Mono',monospace;font-weight:700;font-size:27px;line-height:1.42;color:#2a2a2a">${trecho}</div></div>
    <div style="position:absolute;left:0;right:0;top:${(d.trechoY ?? 330) + (d.trechoH ?? 236)}px;display:flex;justify-content:center;${T};font-size:60px;color:${c.acento}">↓</div>
    <div style="position:absolute;left:64px;top:${(d.trechoY ?? 330) + (d.trechoH ?? 236) + 84}px;border-radius:14px;overflow:hidden;box-shadow:0 24px 50px rgba(6,38,46,.25);border:3px solid ${c.tinta}">${k.rec(d.mapa, reg, lw)}</div>
    ${k.rodape(c.cinza, c.acento, '#fff', d.cta)}`;
  },

  // Ritmo até a prova (story): dias que faltam (calculados no render) ÷ mapas = mapas por dia, e uma barra por grupo.
  // d: prova (AAAA-MM-DD), rotuloProva, barras [{t, n}], titulo
  ritmo: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const dias = k.dias(d.prova), total = Number(ctx.fatos.mapas), porDia = Math.ceil(total / dias);
    const max = Math.max(...(d.barras || []).map(b => b.n));
    const barras = (d.barras || []).map(b => `<div style="display:grid;grid-template-columns:1fr auto;gap:8px 18px;align-items:end;margin-bottom:34px">
      <div style="${X};font-weight:700;font-size:32px;color:#fff">${k.r(b.t)}</div><div style="${M};font-size:22px;color:${c.acentoClaro}">${b.n} mapas · ${Math.ceil(b.n / porDia)} dias</div>
      <div style="grid-column:1/3;height:26px;border-radius:13px;background:rgba(255,255,255,.08)"><div style="height:100%;width:${(b.n / max * 100).toFixed(1)}%;border-radius:11px;background:linear-gradient(90deg,${c.acento},${c.acentoClaro})"></div></div></div>`).join('');
    return `<div style="position:absolute;inset:0;background:linear-gradient(180deg,${c.fundo},#03181D)"></div>
    <div style="position:absolute;left:64px;right:64px;top:${k.top}px">
      ${k.marca()}
      <div style="${M};font-size:24px;color:${c.acentoClaro};margin-top:70px">${ctx.esc(ctx.sub(d.kicker || ''))}</div>
      <div style="display:flex;align-items:flex-end;gap:26px;margin-top:20px">
        <div style="${T};font-size:300px;line-height:.82;color:${c.acentoClaro}">${porDia}</div>
        <div style="${T};font-size:62px;line-height:1.02;color:#fff;padding-bottom:10px">mapas<br>por dia</div></div>
      <div style="${X};font-weight:600;font-size:36px;line-height:1.3;color:rgba(255,255,255,.88);margin-top:30px">${total} mapas ÷ ${dias} dias até ${ctx.esc(ctx.sub(d.rotuloProva || ''))}.<br>${k.r(d.titulo || '', c.acentoClaro, '#fff')}</div>
      <div style="height:2px;background:rgba(255,255,255,.12);margin:40px 0 36px"></div>
      ${barras}
      <div style="${X};font-weight:500;font-size:26px;color:rgba(255,255,255,.6);margin-top:8px">${k.r(d.nota || '', c.acentoClaro, '#fff')}</div>
    </div>
    ${k.rodape('rgba(255,255,255,.6)', c.acento, '#fff', d.cta)}`;
  },

  // Ranking: pódio das 3 matérias com mais mapas e a lista das demais.
  // d: titulo, kicker (itens vêm de fatos.porDisciplina)
  ranking: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const its = String(ctx.fatos.porDisciplina).split(' · ').map(s => { const m = s.match(/^(.*\S)\s+(\d+)$/); return { t: m[1], n: +m[2] }; }).sort((a, b) => b.n - a.n);
    const [a, b, e] = its, resto = its.slice(3);
    const deg = (p, h, x, cor) => `<div style="display:flex;flex-direction:column;align-items:center;width:290px">
      <div style="${X};font-weight:800;font-size:28px;color:#fff;text-align:center;line-height:1.15;min-height:66px;display:flex;align-items:flex-end">${ctx.esc(x.t)}</div>
      <div style="${T};font-size:64px;color:${cor};margin:6px 0 12px">${x.n}</div>
      <div style="width:100%;height:${h}px;border-radius:14px 14px 0 0;background:${p === 1 ? `linear-gradient(180deg,${c.acentoClaro},${c.acento})` : 'rgba(255,255,255,.12)'};display:flex;justify-content:center;padding-top:18px;${T};font-size:70px;color:${p === 1 ? '#fff' : 'rgba(255,255,255,.55)'}">${p}º</div></div>`;
    const lista = resto.map((x, i) => `<div style="display:flex;justify-content:space-between;${X};font-weight:600;font-size:28px;color:rgba(255,255,255,.82);padding:13px 0;border-bottom:1px solid rgba(255,255,255,.1)"><span><b style="color:${c.acentoClaro};${M};font-size:20px;margin-right:12px">${i + 4}º</b>${ctx.esc(x.t)}</span><span style="${T};font-size:26px;color:#fff">${x.n}</span></div>`).join('');
    return `<div style="position:absolute;inset:0;background:radial-gradient(800px 600px at 50% 30%,rgba(226,87,58,.25),transparent 65%),${c.fundo}"></div>
    <div style="position:absolute;left:64px;right:64px;top:56px;display:flex;justify-content:space-between;align-items:center">${k.marca()}<span style="${M};font-size:20px;color:${c.acentoClaro}">${ctx.esc(ctx.sub(d.kicker || ''))}</span></div>
    <div style="position:absolute;left:64px;right:64px;top:140px;${T};font-size:${d.ts ?? 62}px;line-height:1.04;color:#fff">${k.r(d.titulo)}</div>
    <div style="position:absolute;left:64px;right:64px;top:${d.podioY ?? 330}px;display:flex;justify-content:center;align-items:flex-end;gap:16px">${deg(2, 150, b, '#fff')}${deg(1, 210, a, c.acentoClaro)}${deg(3, 110, e, '#fff')}</div>
    <div style="position:absolute;left:64px;right:64px;top:${(d.podioY ?? 330) + 360}px;display:grid;grid-template-columns:1fr 1fr;gap:0 44px">${lista}</div>
    ${k.rodape('rgba(255,255,255,.6)', c.acento, '#fff', d.cta)}`;
  },

  // Senha de atendimento (story): ticket de papel térmico com o número do pack e o "guichê".
  // d: senha, linhas [{rot, t}], titulo, rodapeTicket, mapa
  senha: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const mono = "font-family:'Courier New','Liberation Mono',monospace;font-weight:700";
    const lin = (d.linhas || []).map(l => `<div style="display:flex;justify-content:space-between;gap:20px;${mono};font-size:28px;color:#222;padding:8px 0;border-bottom:2px dashed #bbb"><span style="color:#777">${ctx.esc(l.rot)}</span><span style="text-align:right">${ctx.esc(ctx.sub(l.t))}</span></div>`).join('');
    const serra = `<div style="height:22px;background:linear-gradient(-45deg,transparent 11px,#FBFAF6 0) 0 0/22px 22px repeat-x,linear-gradient(45deg,transparent 11px,#FBFAF6 0) 0 0/22px 22px repeat-x"></div>`;
    return `<div style="position:absolute;inset:0;background:linear-gradient(160deg,${c.acento},${c.acentoTexto} 45%,${c.fundo})"></div>
    <div style="position:absolute;left:64px;right:64px;top:${k.top}px;display:flex;justify-content:space-between;align-items:center">${k.marca('#fff', '#FFD2BE')}</div>
    <div style="position:absolute;left:64px;right:64px;top:${k.top + 100}px;${T};font-size:${d.ts ?? 70}px;line-height:1.04;color:#fff">${k.r(d.titulo, '#FFD2BE')}</div>
    <div style="position:absolute;left:150px;width:780px;top:${d.ticketY ?? 640}px;transform:rotate(-3deg);filter:drop-shadow(0 40px 50px rgba(0,0,0,.4));z-index:6">
      <div style="background:#FBFAF6;padding:40px 46px 30px;text-align:center">
        <div style="${mono};font-size:26px;color:#555;letter-spacing:.1em">${ctx.esc(ctx.sub(d.cabecalho || ''))}</div>
        <div style="${mono};font-size:24px;color:#777;margin-top:26px">SENHA</div>
        <div style="${T};font-size:220px;line-height:.9;color:#111;margin:8px 0 14px">${ctx.esc(ctx.sub(d.senha))}</div>
        <div style="text-align:left;margin-top:12px">${lin}</div>
        <div style="${mono};font-size:22px;color:#777;margin-top:26px;line-height:1.4">${ctx.r(d.rodapeTicket || '', '#111')}</div>
        <div style="height:70px;margin-top:22px;background:repeating-linear-gradient(90deg,#111 0 3px,transparent 3px 7px,#111 7px 8px,transparent 8px 12px,#111 12px 16px,transparent 16px 19px)"></div>
      </div>${serra}</div>
    ${d.mapa ? `<div data-livre style="position:absolute;left:560px;top:${d.mapaY ?? 1310}px;transform:rotate(8deg);z-index:7">${k.folha(ctx.mapa(d.mapa), 440)}</div>` : ''}
    ${k.rodape('rgba(255,255,255,.75)', '#fff', c.acentoTexto, d.cta)}`;
  },

  // Não confunda: dois conceitos lado a lado (fórmula do mapa), com o recorte do esquema do mapa.
  // d: kicker, titulo, a {t, sub, itens}, b {t, sub, itens}, mapa, regiao, legenda
  versus: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const lado = (o, cor, fundoCard) => `<div style="background:${fundoCard};border-radius:22px;padding:30px 30px 32px;border:2px solid ${cor}">
      <div style="${M};font-size:20px;color:${cor}">${ctx.esc(o.sub || '')}</div>
      <div style="${T};font-size:46px;line-height:1.02;color:#fff;margin-top:10px">${k.r(o.t, cor)}</div>
      <div style="display:grid;gap:12px;margin-top:20px">${(o.itens || []).map(i => `<div style="display:flex;gap:12px;${X};font-weight:600;font-size:27px;line-height:1.25;color:rgba(255,255,255,.86)"><span style="color:${cor}">•</span><span>${k.r(i, cor, '#fff')}</span></div>`).join('')}</div></div>`;
    const lw = 952;
    return `<div style="position:absolute;inset:0;background:${c.fundo}"></div>
    <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(46,170,170,.16),transparent 50%,rgba(226,87,58,.18))"></div>
    <div style="position:absolute;left:64px;right:64px;top:56px;display:flex;justify-content:space-between;align-items:center">${k.marca()}<span style="${M};font-size:20px;color:${c.acentoClaro}">${ctx.esc(ctx.sub(d.kicker || ''))}</span></div>
    <div style="position:absolute;left:64px;right:64px;top:140px;${T};font-size:${d.ts ?? 60}px;line-height:1.04;color:#fff">${k.r(d.titulo)}</div>
    <div style="position:absolute;left:64px;right:64px;top:${d.ladosY ?? 300}px;display:grid;grid-template-columns:1fr 1fr;gap:26px">${lado(d.a, c.lilas, 'rgba(46,170,170,.10)')}${lado(d.b, c.acentoClaro, 'rgba(226,87,58,.12)')}</div>
    <div style="position:absolute;left:${540 - 50}px;top:${(d.ladosY ?? 300) + 90}px;width:100px;height:100px;border-radius:50%;background:#fff;color:${c.fundo};${T};font-size:56px;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 30px rgba(0,0,0,.4);z-index:5">≠</div>
    <div style="position:absolute;left:64px;top:${d.printY ?? 760}px;border-radius:14px;overflow:hidden;box-shadow:0 24px 50px rgba(0,0,0,.45)">${k.rec(d.mapa, d.regiao || 'fluxo', lw)}</div>
    ${d.legenda ? `<div style="position:absolute;left:64px;right:64px;top:${(d.printY ?? 760) + k.altRec(d.regiao || 'fluxo', lw) + 22}px;${M};font-size:20px;color:rgba(255,255,255,.6)">${ctx.esc(ctx.sub(d.legenda))}</div>` : ''}
    ${k.rodape('rgba(255,255,255,.6)', c.acento, '#fff', d.cta)}`;
  },

  // Capa de autos (story): capa de processo de cartolina com etiquetas, as partes e carimbos; folhas dos mapas saindo.
  // d: numero, classe, partes [{rot, t}], carimbos [..], mapas [..], titulo, sub
  autos: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const mono = "font-family:'Courier New','Liberation Mono',monospace;font-weight:700";
    const partes = (d.partes || []).map(p => `<div style="display:grid;grid-template-columns:220px 1fr;gap:16px;padding:12px 0;border-bottom:2px solid rgba(60,40,10,.2)"><span style="${mono};font-size:24px;color:#6b5a3a">${ctx.esc(p.rot)}</span><span style="${mono};font-size:28px;color:#2a2010">${ctx.esc(ctx.sub(p.t))}</span></div>`).join('');
    const ms = d.mapas || [];
    const folhas = ms.map((m, i) => `<div data-livre style="position:absolute;left:${170 + i * 26}px;top:${(d.capaY ?? 600) - 70 + i * 14}px;transform:rotate(${-4 + i * 3}deg);z-index:${3 + i}">${k.folha(ctx.mapa(m), 820)}</div>`).join('');
    return `<div style="position:absolute;inset:0;background:linear-gradient(180deg,${c.fundo2},${c.fundo})"></div>
    <div style="position:absolute;left:64px;right:64px;top:${k.top}px">${k.marca()}
      <div style="${T};font-size:${d.ts ?? 72}px;line-height:1.03;color:#fff;margin-top:36px">${k.r(d.titulo)}</div></div>
    ${folhas}
    <div style="position:absolute;left:90px;width:900px;top:${d.capaY ?? 600}px;height:${d.capaH ?? 820}px;background:linear-gradient(160deg,#E9D3A0,#D9BC7E);border-radius:6px 22px 22px 6px;box-shadow:0 40px 80px rgba(0,0,0,.5);transform:rotate(-2deg);z-index:10;padding:50px 56px">
      ${k.grao}
      <div style="position:absolute;right:-14px;top:110px;width:44px;height:140px;background:${c.acento};border-radius:0 8px 8px 0"></div>
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div style="${mono};font-size:24px;color:#6b5a3a">${ctx.esc(ctx.sub(d.classe || ''))}</div>
        <div style="background:#fff;padding:10px 18px;border-radius:4px;${mono};font-size:26px;color:#111;box-shadow:0 2px 4px rgba(0,0,0,.15)">nº ${ctx.esc(ctx.sub(d.numero))}</div></div>
      <div style="${T};font-size:84px;color:#2a2010;margin:36px 0 22px;letter-spacing:.06em">AUTOS</div>
      ${partes}
      <div style="display:flex;gap:24px;flex-wrap:wrap;margin-top:44px">${(d.carimbos || []).map((s, i) => `<span style="border:6px solid ${i ? '#1F3B8C' : c.acentoTexto};color:${i ? '#1F3B8C' : c.acentoTexto};padding:8px 20px;border-radius:10px;${T};font-size:38px;letter-spacing:.05em;transform:rotate(${i ? 5 : -7}deg);opacity:.85;mix-blend-mode:multiply">${ctx.esc(ctx.sub(s))}</span>`).join('')}</div>
    </div>
    ${k.rodape('rgba(255,255,255,.6)', c.acento, '#fff', d.cta)}`;
  },

  // Polaroides: três prints de matérias diferentes como fotos instantâneas, com legenda escrita à mão.
  // d: titulo, fotos [{mapa, regiao, legenda}], sub
  polaroides: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const pos = d.pos || [[60, 330, -6], [560, 300, 5], [300, 710, -2]];
    const fotos = (d.fotos || []).map((f, i) => { const [x, y, g] = pos[i]; return `<div data-livre style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${g}deg);background:#fff;padding:20px 20px 0;box-shadow:0 24px 44px rgba(0,0,0,.35);z-index:${5 + i}">
      ${k.rec(f.mapa, f.regiao || 'inteiro', 420)}
      <div style="font-family:'Caveat',cursive;font-weight:700;font-size:46px;color:#222;text-align:center;padding:12px 0 16px">${k.r(f.legenda, c.acentoTexto)}</div>
      <div style="position:absolute;left:50%;top:-20px;margin-left:-60px;width:120px;height:40px;background:rgba(255,154,114,.75);transform:rotate(${-g}deg)"></div></div>`; }).join('');
    return `<div style="position:absolute;inset:0;background:${c.papel}"></div>${k.grao}
    <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(6,38,46,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(6,38,46,.04) 1px,transparent 1px);background-size:54px 54px"></div>
    <div style="position:absolute;left:64px;right:64px;top:56px;display:flex;justify-content:space-between;align-items:center">${k.marca(c.tinta, c.acentoTexto)}<span style="${M};font-size:20px;color:${c.acentoTexto}">${ctx.esc(ctx.sub(d.kicker || ''))}</span></div>
    <div style="position:absolute;left:64px;right:64px;top:140px;${T};font-size:${d.ts ?? 62}px;line-height:1.04;color:${c.tinta}">${k.r(d.titulo, c.acentoTexto)}</div>
    ${fotos}
    ${k.rodape(c.cinza, c.acento, '#fff', d.cta)}`;
  },

  // Caixinha de perguntas: usa o story nativo (figurinha "caixinha") com a resposta em print.
  caixinha: (d, ctx) => NAT.story(d, ctx),
};
