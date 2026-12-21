/* Visão geral do Casa & Cartórios, como módulo independente.
   Uso:  VisaoGeral.render(elemento, dados)   (chame de novo sempre que os dados mudarem)
   O formato de `dados` está descrito em LEIA-ME.md. O módulo não grava nada: cliques chamam dados.acoes.*.
   Todas as classes começam com "vg-"; as cores vêm de variáveis --vg-*, que herdam as do painel quando existem. */
(function () {
  'use strict';

  /* ---------- estilo (injetado uma vez) ---------- */
  const CSS = `
.vg{--vg-bg:var(--bg,#fff);--vg-card:var(--card,#fff);--vg-soft:var(--soft,#F4F6FA);--vg-line:var(--line,#E6E9F0);
  --vg-ink:var(--ink,#0E1320);--vg-ink2:var(--ink2,#566074);--vg-ink3:var(--ink3,#6B7588);
  --vg-acc:var(--accent,#2457E6);--vg-acc-soft:var(--accent-soft,#E6EDFF);
  --vg-good:var(--good,#0E8A4B);--vg-good-soft:var(--good-soft,#E2F5EA);--vg-warn:var(--warn,#A86400);--vg-warn-soft:var(--warn-soft,#FFF1D6);
  --vg-bad:var(--bad,#CC2C3B);--vg-bad-soft:var(--bad-soft,#FDE7E9);
  --vg-entra:#14A05A;--vg-sai:#E5484D;--vg-noite:#0F1626;--vg-noite2:#1B2438;--vg-noite-ink:#E8ECF5;--vg-noite-ink2:#93A0BA;
  --vg-sombra:0 1px 2px rgba(14,19,32,.04),0 6px 24px rgba(14,19,32,.06);--vg-sombra2:0 10px 30px rgba(14,19,32,.12);
  --vg-raio:20px;--vg-f:inherit;--vg-fd:'Inter Tight','Inter',system-ui,sans-serif;
  display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:16px;color:var(--vg-ink);font-variant-numeric:tabular-nums}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .vg{--vg-entra:#2FBF76;--vg-sai:#FF6B6E;--vg-noite:#0A0F1A;--vg-noite2:#162033;
  --vg-sombra:0 1px 2px rgba(0,0,0,.4);--vg-sombra2:0 10px 30px rgba(0,0,0,.5)}}
:root[data-theme="dark"] .vg{--vg-entra:#2FBF76;--vg-sai:#FF6B6E;--vg-noite:#0A0F1A;--vg-noite2:#162033;--vg-sombra:0 1px 2px rgba(0,0,0,.4);--vg-sombra2:0 10px 30px rgba(0,0,0,.5)}
.vg *{box-sizing:border-box}
.vg-c{background:var(--vg-card);border:1px solid var(--vg-line);border-radius:var(--vg-raio);box-shadow:var(--vg-sombra);padding:22px;min-width:0;display:flex;flex-direction:column;gap:14px;position:relative}
.vg-s12{grid-column:span 12}.vg-r2{grid-row:span 2}.vg-inv{flex-direction:row;flex-wrap:wrap;align-items:center;gap:12px 24px}.vg-inv .vg-hd{flex:1 1 220px}.vg-s8{grid-column:span 8}.vg-s7{grid-column:span 7}.vg-s5{grid-column:span 5}.vg-s4{grid-column:span 4}
.vg-hd{display:flex;align-items:flex-start;gap:10px;flex-wrap:wrap}.vg-hd>div{min-width:0;flex:1}
.vg-t{font:600 16px/1.3 var(--vg-fd);margin:0}.vg-ex{margin:2px 0 0;color:var(--vg-ink3);font-size:13px;line-height:1.4}
.vg-n{font-family:var(--vg-fd);font-weight:700;letter-spacing:-.02em;white-space:nowrap;font-size:28px;line-height:1.1}
.vg-n i{font-style:normal;font-size:max(12px,.5em);color:var(--vg-ink3);margin-right:.15em;font-weight:600}.vg-n small{font-size:max(12px,.5em);color:var(--vg-ink3);font-weight:600}.vg-n.vg-neg{color:var(--vg-sai)}
.vg-seg{display:inline-flex;background:var(--vg-soft);border-radius:999px;padding:3px;gap:2px;flex-wrap:wrap}
.vg-seg button{border:0;background:none;border-radius:999px;padding:6px 12px;font:500 13px var(--vg-f);color:var(--vg-ink2);cursor:pointer;min-height:32px}
.vg-seg button[aria-pressed="true"]{background:var(--vg-card);color:var(--vg-ink);box-shadow:0 1px 3px rgba(14,19,32,.12);font-weight:600}
.vg-btn{border:1px solid var(--vg-line);background:var(--vg-card);color:var(--vg-ink);border-radius:10px;padding:8px 14px;font:600 13px var(--vg-f);cursor:pointer;min-height:36px;display:inline-flex;align-items:center;gap:6px}
.vg-btn:hover{background:var(--vg-soft)}
.vg :focus-visible{outline:2px solid var(--vg-acc);outline-offset:2px}
.vg-dot{width:8px;height:8px;border-radius:50%;display:inline-block;flex:none}
/* herói */
.vg-hero{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:20px 28px;align-items:center}
.vg-dia{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap}
.vg-dia b{font:800 56px/1 var(--vg-fd);letter-spacing:-.04em}.vg-dia b::after{content:"";display:inline-block;width:12px;height:12px;border-radius:50%;background:#F08A24;margin-left:4px;vertical-align:top;animation:vg-pulso 2.4s ease-in-out infinite}
.vg-dia span{color:var(--vg-ink3);font-size:14px}
.vg-ola{font:700 22px/1.25 var(--vg-fd);margin:10px 0 4px}
.vg-frase{color:var(--vg-ink2);font-size:16px;line-height:1.55;margin:0;max-width:56ch}.vg-frase b{color:var(--vg-ink);font-weight:600}
.vg-frase .vg-ic{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:7px;vertical-align:-5px;margin-right:4px}
.vg-anel{position:relative;width:132px;height:132px;flex:none}
.vg-anel svg{width:100%;height:100%;transform:rotate(-90deg)}
.vg-anel .vg-meio{position:absolute;inset:0;display:grid;place-items:center;text-align:center;line-height:1.15}
.vg-anel .vg-meio b{font:700 26px var(--vg-fd)}.vg-anel .vg-meio span{font-size:12px;color:var(--vg-ink3)}
.vg-pulso{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.vg-stat{background:var(--vg-soft);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:2px;min-width:0}
.vg-stat label{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--vg-ink2);font-weight:500}
.vg-stat .vg-n{font-size:22px}
.vg-delta{font-size:12px;font-weight:600;display:inline-flex;align-items:center;gap:3px}
.vg-delta.bom{color:var(--vg-good)}.vg-delta.ruim{color:var(--vg-bad)}.vg-delta.neutro{color:var(--vg-ink3)}
.vg-ritmo{grid-column:1/-1;display:flex;flex-direction:column;gap:6px}
.vg-ritmo-barra{position:relative;height:10px;border-radius:99px;background:var(--vg-soft);overflow:visible}
.vg-ritmo-barra i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:linear-gradient(90deg,var(--vg-acc),#6E8BFF)}
.vg-ritmo-barra u{position:absolute;top:-5px;bottom:-5px;width:2px;background:var(--vg-ink);border-radius:2px}
.vg-ritmo p{margin:0;font-size:13px;color:var(--vg-ink2)}
/* atalhos */
.vg-at{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.vg-at button{border:1px solid var(--vg-line);background:var(--vg-card);border-radius:16px;padding:14px;display:flex;flex-direction:column;align-items:flex-start;gap:10px;cursor:pointer;font:600 14px var(--vg-f);color:var(--vg-ink);text-align:left;transition:transform .2s,box-shadow .2s,border-color .2s;min-height:92px}
.vg-at button:hover{transform:translateY(-2px);box-shadow:var(--vg-sombra2);border-color:transparent}
.vg-at button small{font-weight:400;color:var(--vg-ink3);font-size:12px}
.vg-at .vg-ic{width:36px;height:36px;border-radius:11px;display:grid;place-items:center}
/* rosca */
.vg-rosca{display:grid;grid-template-columns:180px minmax(0,1fr);gap:18px;align-items:center}
.vg-rosca svg{width:180px;height:180px;overflow:visible}
.vg-rosca circle.vg-arco{transition:stroke-dashoffset .9s cubic-bezier(.2,.8,.2,1),opacity .2s,stroke-width .2s;cursor:pointer}
.vg-rosca svg:hover circle.vg-arco{opacity:.35}.vg-rosca svg circle.vg-arco:hover,.vg-rosca circle.vg-arco.ativo{opacity:1;stroke-width:22}
.vg-leg{display:flex;flex-direction:column;gap:8px;min-width:0}
.vg-leg button{display:grid;grid-template-columns:10px minmax(0,1fr) auto;gap:4px 10px;align-items:center;border:0;background:none;padding:4px 6px;border-radius:8px;text-align:left;font:inherit;color:inherit;cursor:pointer}
.vg-leg button:hover{background:var(--vg-soft)}
.vg-leg span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px}
.vg-leg em{font-style:normal;font-weight:600;font-size:13px}
.vg-leg .vg-mini{grid-column:2/-1;height:4px;border-radius:2px;background:var(--vg-soft);overflow:hidden}.vg-leg .vg-mini i{display:block;height:100%;border-radius:2px;transition:width .9s cubic-bezier(.2,.8,.2,1)}
/* barras */
.vg-barras svg{width:100%;height:auto;display:block;overflow:visible}
.vg-barras rect.vg-b{transform-box:fill-box;transform-origin:bottom;transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.vg-barras .vg-col:hover rect.vg-fundo{fill:var(--vg-soft)}
.vg-leg-h{display:flex;gap:14px;flex-wrap:wrap;font-size:12px;color:var(--vg-ink2)}.vg-leg-h span{display:inline-flex;align-items:center;gap:6px}
/* próximos dias */
.vg-dias{display:grid;grid-template-columns:repeat(14,minmax(34px,1fr));gap:6px;overflow-x:auto;padding:2px 2px 6px;scrollbar-width:thin}
.vg-d{border:1px solid var(--vg-line);background:var(--vg-card);border-radius:12px;padding:8px 2px;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;font:inherit;color:var(--vg-ink);min-height:64px;transition:transform .15s}
.vg-d:hover{transform:translateY(-1px)}
.vg-d small{font-size:11px;color:var(--vg-ink3);text-transform:capitalize}.vg-d b{font:700 15px var(--vg-fd)}
.vg-d .vg-pts{display:flex;gap:2px;height:6px}.vg-d .vg-pts i{width:6px;height:6px;border-radius:50%}
.vg-d.hoje{border-color:var(--vg-ink)}.vg-d[aria-pressed="true"]{background:var(--vg-ink);color:var(--vg-card);border-color:var(--vg-ink)}.vg-d[aria-pressed="true"] small{color:inherit;opacity:.75}
.vg-d.fds{background:var(--vg-soft)}.vg-d.fds[aria-pressed="true"]{background:var(--vg-ink)}
.vg-lst{display:flex;flex-direction:column}
.vg-it{display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--vg-line);min-width:0}.vg-it:first-child{border-top:0}
.vg-it .vg-t2{flex:1;min-width:0}.vg-it .vg-t2 b{display:block;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px}
.vg-it .vg-t2 small{display:flex;align-items:center;gap:6px;color:var(--vg-ink3);font-size:12px;overflow:hidden;white-space:nowrap}
.vg-chk{position:relative;flex:none;width:24px;height:24px;border-radius:50%;border:2px solid var(--vg-line);background:none;cursor:pointer;display:grid;place-items:center;color:#fff;padding:0;transition:background .2s,border-color .2s}
.vg-chk::after{content:"";position:absolute;inset:-10px}.vg-chk:hover{border-color:var(--vg-good)}
.vg-chk[aria-pressed="true"]{background:var(--vg-good);border-color:var(--vg-good)}
.vg-val{text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:2px;flex:none}.vg-val b{font-weight:600;font-size:14px}
.vg-tag{font-size:11px;font-weight:600;border-radius:99px;padding:2px 8px;white-space:nowrap}
.vg-tag.bad{background:var(--vg-bad-soft);color:var(--vg-bad)}.vg-tag.warn{background:var(--vg-warn-soft);color:var(--vg-warn)}.vg-tag.good{background:var(--vg-good-soft);color:var(--vg-good)}.vg-tag.neu{background:var(--vg-soft);color:var(--vg-ink2)}
.vg-vazio{display:flex;gap:14px;align-items:center;background:var(--vg-soft);border-radius:14px;padding:14px 16px;color:var(--vg-ink2);font-size:14px}
.vg-vazio svg{flex:none}
/* calendário escuro */
.vg-noite{background:var(--vg-noite);border-color:transparent;color:var(--vg-noite-ink)}
.vg-noite .vg-ex,.vg-noite .vg-n i,.vg-noite .vg-n small{color:var(--vg-noite-ink2)}
.vg-cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}
.vg-cal span{font-size:11px;color:var(--vg-noite-ink2);text-align:center}
.vg-cal button{aspect-ratio:1;border:0;border-radius:10px;font:600 12px var(--vg-f);color:var(--vg-noite-ink);cursor:pointer;background:var(--vg-noite2);transition:transform .15s;min-height:32px}
.vg-cal button:hover{transform:scale(1.08)}.vg-cal button.hoje{box-shadow:0 0 0 2px var(--vg-noite),0 0 0 4px #fff}
.vg-cal button.fut{opacity:.35}
.vg-esc{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--vg-noite-ink2)}.vg-esc i{flex:1;height:6px;border-radius:3px;background:linear-gradient(90deg,#1B2438,#2C4BA8,#5B82FF,#B8CBFF)}
/* cartórios */
.vg-cart{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}
.vg-cx{border:1px solid var(--vg-line);border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:12px;cursor:pointer;background:var(--vg-card);transition:box-shadow .2s,transform .2s;text-align:left;font:inherit;color:inherit}
.vg-cx:hover{box-shadow:var(--vg-sombra2);transform:translateY(-2px)}
.vg-cx header{display:flex;align-items:center;gap:8px}.vg-cx header b{font-weight:600;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.vg-cx .vg-n{font-size:28px}
.vg-par{display:flex;flex-direction:column;gap:6px}
.vg-par div{display:grid;grid-template-columns:64px minmax(0,1fr) auto;gap:8px;align-items:center;font-size:12px;color:var(--vg-ink2)}
.vg-par div b{font-weight:600;color:var(--vg-ink)}
.vg-par i{display:block;height:8px;border-radius:4px;transform-origin:left;transition:transform .9s cubic-bezier(.2,.8,.2,1)}
.vg-spk{width:100%;height:42px;display:block}
.vg-spk path.l{stroke-dasharray:400;stroke-dashoffset:0;transition:stroke-dashoffset 1.2s ease}
/* dicas */
.vg-dicas{display:flex;flex-direction:column;gap:10px}
.vg-dica{display:grid;grid-template-columns:36px minmax(0,1fr);gap:12px;align-items:start;padding:12px;border-radius:14px;background:var(--vg-soft)}
.vg-dica .vg-ic{width:36px;height:36px;border-radius:11px;display:grid;place-items:center}
.vg-dica p{margin:0;font-size:14px;line-height:1.45;color:var(--vg-ink2)}.vg-dica p b{color:var(--vg-ink);font-weight:600}
.vg-dica .vg-btn{margin-top:8px;min-height:32px;padding:5px 12px}
/* movimento: entrada escalonada, números contando, desenho dos gráficos */
@keyframes vg-sobe{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes vg-pulso{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.35);opacity:.6}}
@keyframes vg-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
.vg.vg-entra>.vg-c{animation:vg-sobe .55s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i,0)*70ms)}
.vg.vg-entra .vg-cal button{animation:vg-pop .35s ease both;animation-delay:calc(200ms + var(--k,0)*12ms)}
.vg-pre rect.vg-b{transform:scaleY(0)}.vg-pre .vg-par i{transform:scaleX(0)}.vg-pre .vg-leg .vg-mini i{width:0!important}
.vg-pre .vg-spk path.l{stroke-dashoffset:400}
@media (prefers-reduced-motion:reduce){.vg *,.vg.vg-entra>.vg-c{animation:none!important;transition:none!important}}
/* dica flutuante */
.vg-tip{position:fixed;z-index:80;background:var(--vg-ink);color:var(--vg-card);font-size:12px;line-height:1.4;padding:8px 10px;border-radius:10px;pointer-events:none;white-space:pre-line;max-width:240px;box-shadow:var(--vg-sombra2)}
/* larguras */
@media (max-width:1100px){.vg-s8,.vg-s7,.vg-s5,.vg-s4{grid-column:span 12}.vg-r2{grid-row:auto}}
@media (max-width:640px){.vg{gap:12px}.vg-c{padding:16px;border-radius:18px}
  .vg-hero{grid-template-columns:minmax(0,1fr)}.vg-anel{width:88px;height:88px;position:absolute;top:14px;right:14px}.vg-anel .vg-meio b{font-size:18px}.vg-anel .vg-meio span{font-size:12px}.vg-anel .vg-lg{display:none}.vg-dia{padding-right:92px}.vg-dia b{font-size:44px}.vg-ola{padding-right:92px}
  .vg-pulso{grid-template-columns:minmax(0,1fr)}.vg-stat{flex-direction:row;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
  .vg-rosca{grid-template-columns:minmax(0,1fr);justify-items:center}.vg-leg{width:100%}
  .vg-dias{grid-template-columns:repeat(14,48px)}}
`;
  function estilo() { if (document.getElementById('vg-css')) return; const s = document.createElement('style'); s.id = 'vg-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ---------- utilidades ---------- */
  const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const r2 = v => Math.round((+v || 0) * 100) / 100;
  const fmt = v => r2(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const brl = v => (v < 0 ? '− ' : '') + 'R$ ' + fmt(Math.abs(v));
  const curto = v => { const a = Math.abs(v); const s = a >= 1e6 ? (a / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mi' : a >= 1e3 ? (a / 1e3).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mil' : Math.round(a).toString(); return (v < 0 ? '− ' : '') + s; };
  const dinheiro = (v, cls = '') => { v = r2(v); const [a, b] = fmt(Math.abs(v)).split(','); return `<span class="vg-n ${cls}" data-vg-num="${v}">${v < 0 ? '− ' : ''}<i>R$</i><span class="vg-int">${a}</span><small>,${b}</small></span>`; };
  const pct = (a, b) => b > 0 ? Math.round(a / b * 100) : 0;
  const soma = (l, f) => l.reduce((t, x) => t + (+f(x) || 0), 0);
  const pad = n => String(n).padStart(2, '0');
  const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const SEM = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const dt = s => new Date(s + 'T12:00');
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const maisDias = (s, n) => { const d = dt(s); d.setDate(d.getDate() + n); return iso(d); };
  const mesMais = (m, n) => { const [y, mm] = m.split('-').map(Number); const i = y * 12 + mm - 1 + n; return `${Math.floor(i / 12)}-${pad(i % 12 + 1)}`; };
  const diasNoMes = m => new Date(+m.slice(0, 4), +m.slice(5, 7), 0).getDate();
  const mesNome = m => MES[+m.slice(5, 7) - 1];
  const difDias = (a, b) => Math.round((dt(a) - dt(b)) / 864e5);
  const ICS = {
    desce: '<path d="M12 5v14M6 13l6 6 6-6"/>', sobe: '<path d="M12 19V5M6 11l6-6 6 6"/>', repete: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>',
    invest: '<path d="M3 17l6-6 4 4 7-7M14 8h6v6"/>', alerta: '<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5h.01"/>', relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    ok: '<path d="M5 12l5 5 9-10"/>', etiqueta: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.5"/>', luz: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
    calend: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', parcela: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/>',
    cartorio: '<path d="M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6M8 11h8"/>', moeda: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.4 0-2.5.8-2.5 2s1.1 1.6 2.5 2 2.5.9 2.5 2-1.1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5v1.5M12 16v1.5"/>'
  };
  const ic = (n, s = 18, cor = 'currentColor') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${cor}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICS[n] || ''}</svg>`;
  const PALETA = ['#4B3FB5', '#2F8BFF', '#D9457A', '#14A05A', '#E0812B', '#0E9F9A'];
  const OUTROS = '#A9B1C2';

  /* ---------- cálculos ---------- */
  function calcular(D, ui) {
    const hoje = D.hoje, M = hoje.slice(0, 7), A = mesMais(M, -1), dia = +hoje.slice(8, 10), nd = diasNoMes(M);
    const P = D.paineis || [], cor = Object.fromEntries(P.map(p => [p.id, p.cor || '#2457E6'])), nome = Object.fromEntries(P.map(p => [p.id, p.nome]));
    const L = (D.lancamentos || []).filter(l => l && l.data && l.valor != null).map(l => ({ ...l, valor: Math.abs(+l.valor || 0) }));
    const doPainel = p => l => p === 'tudo' ? !l.interno : l.painel === p && !(l.interno && l.tipo !== 'rec');
    const mov = (m, p, ate) => { const ls = L.filter(l => l.data.startsWith(m) && doPainel(p)(l) && (!ate || +l.data.slice(8, 10) <= ate)); return { ent: soma(ls.filter(l => l.tipo === 'rec'), l => l.valor), sai: soma(ls.filter(l => l.tipo !== 'rec'), l => l.valor), ls }; };
    const atual = mov(M, 'tudo'), ant = mov(A, 'tudo');
    const ritmoAtual = mov(M, 'tudo', dia).sai, ritmoAnt = mov(A, 'tudo', dia).sai;
    // contas a pagar
    const C = (D.contas || []).filter(c => c && c.venc && !c.pago).map(c => ({ ...c, valor: Math.abs(+c.valor || 0) }));
    const atras = C.filter(c => c.venc < hoje).sort((a, b) => a.venc.localeCompare(b.venc));
    const fim = maisDias(hoje, 13), prox = C.filter(c => c.venc >= hoje && c.venc <= fim).sort((a, b) => a.venc.localeCompare(b.venc));
    const depois = C.filter(c => c.venc > fim).sort((a, b) => a.venc.localeCompare(b.venc))[0];
    const semana = prox.filter(c => c.venc <= maisDias(hoje, 6));
    // categorias do painel escolhido
    const pc = ui.painel, mc = mov(M, pc);
    const porCat = {}; for (const l of mc.ls) if (l.tipo !== 'rec') porCat[l.cat || 'Outros'] = (porCat[l.cat || 'Outros'] || 0) + l.valor;
    let cats = Object.entries(porCat).sort((a, b) => b[1] - a[1]);
    if (cats.length > 6) { const resto = soma(cats.slice(5), c => c[1]); cats = [...cats.slice(0, 5), ['Outros', resto]]; }
    // seis meses
    const serie = []; for (let i = 5; i >= 0; i--) { const m = mesMais(M, -i), x = mov(m, ui.painel2); serie.push({ m, ent: x.ent, sai: x.sai }); }
    // calendário
    const porDia = {}; for (const l of atual.ls) if (l.tipo !== 'rec') { const d = +l.data.slice(8, 10); porDia[d] = (porDia[d] || 0) + l.valor; }
    // cartórios
    const carts = P.filter(p => p.tipo === 'cartorio').map(p => {
      const x = mov(M, p.id), s = []; for (let i = 5; i >= 0; i--) { const y = mov(mesMais(M, -i), p.id); s.push(y.ent - y.sai); }
      return { ...p, ent: x.ent, sai: x.sai, res: x.ent - x.sai, serie: s, conferir: L.filter(l => l.painel === p.id && (l.tags || []).includes('a conferir')).length, nLanc: x.ls.length };
    });
    const conferir = L.filter(l => (l.tags || []).includes('a conferir')).length;
    return { hoje, M, A, dia, nd, cor, nome, P, L, atual, ant, ritmoAtual, ritmoAnt, atras, prox, depois, semana, cats, catTotal: mc.sai, serie, porDia, carts, conferir, mov };
  }

  /* ---------- dicas automáticas ---------- */
  function dicas(D, k) {
    const out = [], M = k.M, mn = mesNome(M);
    const casa = k.P.find(p => p.id === 'casa');
    if (casa) { const c = k.mov(M, 'casa'); if (!c.ent && c.sai) out.push({ tom: 'warn', ic: 'luz', txt: `Nenhuma renda da <b>${h(casa.nome)}</b> lançada em ${mn}. Por isso a sobra da Casa aparece negativa: lance salário e outras entradas para ver o saldo real.`, acao: ['Lançar recebido', 'novo', 'rec'] }); }
    for (const c of k.carts) if (k.dia >= 10 && !c.ent && c.sai) out.push({ tom: 'warn', ic: 'cartorio', txt: `<b>${h(c.nome)}</b> ainda não tem receita lançada em ${mn}. Lance emolumentos, FERC e rateios para o resultado do mês fazer sentido.`, acao: ['Lançar receita', 'novo', 'rec', c.id] });
    if (k.cats.length && k.catTotal) { const [n, v] = k.cats[0]; out.push({ tom: 'info', ic: 'moeda', txt: `<b>${h(n)}</b> é o maior gasto de ${mn}: ${brl(v)}, ou ${pct(v, k.catTotal)}% do que saiu.` }); }
    if (k.ritmoAnt > 0) { const d = Math.round((k.ritmoAtual / k.ritmoAnt - 1) * 100); if (Math.abs(d) >= 5) out.push({ tom: d > 0 ? 'bad' : 'good', ic: d > 0 ? 'sobe' : 'desce', txt: `Até o dia ${k.dia}, você gastou <b>${Math.abs(d)}% ${d > 0 ? 'a mais' : 'a menos'}</b> que no mesmo ponto de ${mesNome(k.A)} (${brl(k.ritmoAtual)} contra ${brl(k.ritmoAnt)}).` }); }
    const parc = {}; for (const l of k.L) { const m = /(\d{1,3})\s*\/\s*(\d{1,3})/.exec(l.desc || ''); if (m && +m[2] > 1 && +m[1] <= +m[2]) { const chave = (l.desc || '').replace(m[0], '').replace(/parcela.*$/i, '').trim().toLowerCase(); const x = parc[chave]; if (!x || +m[1] > x.n) parc[chave] = { nome: (l.desc || '').split(/\s\d/)[0].trim(), n: +m[1], t: +m[2], v: l.valor }; } }
    const longa = Object.values(parc).filter(p => p.t - p.n > 0).sort((a, b) => (b.t - b.n) * b.v - (a.t - a.n) * a.v)[0];
    if (longa) out.push({ tom: 'info', ic: 'parcela', txt: `<b>${h(longa.nome)}</b>: parcela ${longa.n} de ${longa.t}. Faltam ${longa.t - longa.n}, cerca de ${brl((longa.t - longa.n) * longa.v)} até o fim.` });
    if (k.conferir) out.push({ tom: 'warn', ic: 'etiqueta', txt: `<b>${k.conferir} ${k.conferir === 1 ? 'lançamento marcado' : 'lançamentos marcados'} "a conferir"</b>. Confira o comprovante e tire a etiqueta.`, acao: ['Ver itens', 'irPara', 'lancamentos', 'a conferir'] });
    if (!k.atras.length && !k.prox.length) out.push({ tom: 'good', ic: 'ok', txt: `Nenhuma conta atrasada nem vencendo nas próximas duas semanas.${k.depois ? ` A próxima é <b>${h(k.depois.desc)}</b>, em ${k.depois.venc.slice(8)}/${k.depois.venc.slice(5, 7)}.` : ''}` });
    return out.slice(0, 4);
  }

  /* ---------- blocos ---------- */
  const tomCor = { good: ['var(--vg-good-soft)', 'var(--vg-good)'], bad: ['var(--vg-bad-soft)', 'var(--vg-bad)'], warn: ['var(--vg-warn-soft)', 'var(--vg-warn)'], info: ['var(--vg-acc-soft)', 'var(--vg-acc)'] };
  const bolha = (n, tom, s = 16) => `<span class="vg-ic" style="background:${tomCor[tom][0]};color:${tomCor[tom][1]}">${ic(n, s)}</span>`;
  const delta = (a, b, menosEhBom) => { if (!b) return '<span class="vg-delta neutro">sem dados do mês passado</span>'; const d = Math.round((a / b - 1) * 100); if (!d) return '<span class="vg-delta neutro">igual ao mês passado</span>'; const bom = menosEhBom ? d < 0 : d > 0; return `<span class="vg-delta ${bom ? 'bom' : 'ruim'}">${ic(d > 0 ? 'sobe' : 'desce', 12)}${Math.abs(d)}% vs mês passado</span>`; };

  function heroi(D, k) {
    const hr = new Date().getHours(), ola = hr < 12 ? 'Bom dia' : hr < 18 ? 'Boa tarde' : 'Boa noite';
    const d = dt(k.hoje), sem = SEM[d.getDay()];
    const partes = [];
    if (k.atras.length) partes.push(`${bolha('alerta', 'bad', 13)}<b>${k.atras.length} ${k.atras.length === 1 ? 'conta atrasada' : 'contas atrasadas'}</b>`);
    if (k.semana.length) partes.push(`${bolha('relogio', 'warn', 13)}<b>${k.semana.length} vencendo esta semana</b> (${brl(soma(k.semana, c => c.valor))})`);
    if (k.conferir) partes.push(`${bolha('etiqueta', 'info', 13)}<b>${k.conferir} para conferir</b>`);
    const frase = partes.length ? `Hoje você tem ${partes.length > 1 ? partes.slice(0, -1).join(', ') + ' e ' + partes.at(-1) : partes[0]}.` : `${bolha('ok', 'good', 13)}<b>Tudo em dia.</b> Nada atrasado e nada vencendo nos próximos 7 dias.`;
    const res = k.atual.ent - k.atual.sai, resAnt = k.ant.ent - k.ant.sai;
    const fr = k.dia / k.nd, R = 54, C = 2 * Math.PI * R;
    const rit = k.ritmoAnt ? Math.min(1.6, k.ritmoAtual / k.ritmoAnt) : 0;
    return `<section class="vg-c vg-s8" style="--i:0"><div class="vg-hero">
      <div><div class="vg-dia"><b>${sem.slice(0, 3).replace(/^./, c => c.toUpperCase())}</b><span>${d.getDate()} de ${MES[d.getMonth()]} de ${d.getFullYear()}</span></div>
        <p class="vg-ola">${ola}${D.nome ? ', ' + h(D.nome) : ''}.</p><p class="vg-frase">${frase}</p></div>
      <div class="vg-anel" title="Quanto do mês já passou"><svg viewBox="0 0 132 132"><circle cx="66" cy="66" r="${R}" fill="none" stroke="var(--vg-soft)" stroke-width="12"/>
        <circle class="vg-arco-mes" cx="66" cy="66" r="${R}" fill="none" stroke="var(--vg-acc)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - fr)}" style="transition:stroke-dashoffset 1.1s cubic-bezier(.2,.8,.2,1)" data-vg-off="${C * (1 - fr)}" data-vg-c="${C}"/></svg>
        <div class="vg-meio"><div><b>${Math.round(fr * 100)}%</b><br><span>do mês<span class="vg-lg"> passou<br>dia ${k.dia} de ${k.nd}</span></span></div></div></div>
      <div class="vg-pulso">
        <div class="vg-stat"><label><span class="vg-dot" style="background:var(--vg-entra)"></span>Entrou em ${mesNome(k.M)}</label>${dinheiro(k.atual.ent)}${delta(k.atual.ent, k.ant.ent, false)}</div>
        <div class="vg-stat"><label><span class="vg-dot" style="background:var(--vg-sai)"></span>Saiu em ${mesNome(k.M)}</label>${dinheiro(k.atual.sai)}${delta(k.atual.sai, k.ant.sai, true)}</div>
        <div class="vg-stat"><label><span class="vg-dot" style="background:var(--vg-ink)"></span>Sobrou (entrou − saiu)</label>${dinheiro(res, res < 0 ? 'vg-neg' : '')}<span class="vg-delta ${res >= resAnt ? 'bom' : 'ruim'}">${resAnt || k.ant.sai ? `${brl(resAnt)} em ${mesNome(k.A)}` : 'primeiro mês com dados'}</span></div>
      </div>
      ${k.ritmoAnt ? `<div class="vg-ritmo"><div style="display:flex;justify-content:space-between;gap:4px 12px;font-size:12px;color:var(--vg-ink2);flex-wrap:wrap"><span>Ritmo de gastos até hoje</span><span><b style="color:var(--vg-ink)">${brl(k.ritmoAtual)}</b> agora · ${brl(k.ritmoAnt)} em ${mesNome(k.A)}</span></div>
        <div class="vg-ritmo-barra" title="Barra = o que saiu até o dia ${k.dia}. Traço = o que tinha saído até o mesmo dia em ${mesNome(k.A)}."><i class="vg-cresce" style="width:${Math.min(100, rit / 1.6 * 100)}%"></i><u style="left:${100 / 1.6}%" data-r="${mesNome(k.A)}"></u></div>
        <p>${rit > 1.05 ? 'Você está gastando mais rápido que no mês passado.' : rit < .95 ? 'Você está gastando mais devagar que no mês passado.' : 'Ritmo parecido com o do mês passado.'} O traço marca onde ${mesNome(k.A)} estava no dia ${k.dia}.</p></div>` : ''}
    </div></section>`;
  }

  function atalhos() {
    const b = (rot, sub, icn, tom, ac, v) => `<button type="button" data-vg="${ac}" data-v="${v || ''}">${bolha(icn, tom, 18)}<span>${rot}<br><small>${sub}</small></span></button>`;
    return `<section class="vg-c vg-s4" style="--i:1"><div class="vg-hd"><div><h3 class="vg-t">Lançar</h3><p class="vg-ex">O que aconteceu agora?</p></div></div>
      <div class="vg-at">${b('Gasto', 'compra, conta, boleto', 'desce', 'bad', 'novo', 'desp')}${b('Recebido', 'salário, emolumentos', 'sobe', 'good', 'novo', 'rec')}${b('Conta fixa', 'se repete todo mês', 'repete', 'info', 'novo', 'fixa')}${b('Investimento', 'aporte ou resgate', 'invest', 'warn', 'novo', 'invest')}</div></section>`;
  }

  function rosca(D, k, ui) {
    const tot = soma(k.cats, c => c[1]), R = 70, C = 2 * Math.PI * R, gap = k.cats.length > 1 ? 3 : 0;
    let ac = 0;
    const arcos = k.cats.map(([n, v], i) => { const len = Math.max(0, v / tot * C - gap), cor = n === 'Outros' ? OUTROS : PALETA[i % PALETA.length]; const s = `<circle class="vg-arco${ui.cat === n ? ' ativo' : ''}" data-vg="cat" data-v="${h(n)}" data-tip="${h(n)}\n${brl(v)} · ${pct(v, tot)}%" cx="90" cy="90" r="${R}" fill="none" stroke="${cor}" stroke-width="18" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-ac}" data-vg-arco="${-ac}" data-vg-c="${C}"/>`; ac += v / tot * C; return s; }).join('');
    const sel = k.cats.find(c => c[0] === ui.cat);
    const seg = [['tudo', 'Tudo'], ...k.P.map(p => [p.id, p.curto || p.nome])].map(([id, r]) => `<button type="button" data-vg="painel" data-v="${id}" aria-pressed="${ui.painel === id}">${h(r)}</button>`).join('');
    return `<section class="vg-c vg-s5" style="--i:2"><div class="vg-hd"><div><h3 class="vg-t">Para onde foi o dinheiro</h3><p class="vg-ex">Gastos de ${mesNome(k.M)} por categoria. Toque numa fatia para destacar.</p></div></div>
      <div class="vg-seg" role="group" aria-label="Painel">${seg}</div>
      ${tot ? `<div class="vg-rosca"><svg viewBox="0 0 180 180" role="img" aria-label="Gastos por categoria"><g transform="rotate(-90 90 90)"><circle cx="90" cy="90" r="${R}" fill="none" stroke="var(--vg-soft)" stroke-width="18"/>${arcos}</g>
          <text x="90" y="84" text-anchor="middle" font-size="12" fill="var(--vg-ink3)">${sel ? h(sel[0].length > 16 ? sel[0].slice(0, 15) + '…' : sel[0]) : 'Total gasto'}</text>
          <text x="90" y="106" text-anchor="middle" font-size="19" font-weight="700" fill="var(--vg-ink)" font-family="Inter Tight,Inter,sans-serif">${curto(sel ? sel[1] : tot)}</text></svg>
        <div class="vg-leg">${k.cats.map(([n, v], i) => { const cor = n === 'Outros' ? OUTROS : PALETA[i % PALETA.length]; return `<button type="button" data-vg="cat" data-v="${h(n)}"><span class="vg-dot" style="background:${cor}"></span><span>${h(n)}</span><em>${pct(v, tot)}%</em><span class="vg-mini"><i style="width:${pct(v, k.cats[0][1])}%;background:${cor}"></i></span></button>`; }).join('')}</div></div>`
      : `<div class="vg-vazio">${bolha('moeda', 'info', 18)}<span>Nenhum gasto ${ui.painel === 'tudo' ? '' : 'neste painel '}em ${mesNome(k.M)} ainda. Quando você lançar, a divisão por categoria aparece aqui.</span></div>`}</section>`;
  }

  function barras(D, k, ui) {
    const s = k.serie, W = Math.round(Math.max(300, Math.min(560, (ui.w || 560) - 44))), H = W < 420 ? 190 : 210, L = 44, B = 26, T = 8, pw = (W - L) / s.length, max = Math.max(1, ...s.map(x => Math.max(x.ent, x.sai)));
    const passo = (() => { const p = Math.pow(10, Math.floor(Math.log10(max))); return [1, 2, 2.5, 5, 10].map(x => x * p).find(x => max / x <= 4) || p * 10; })(), top = Math.ceil(max / passo) * passo, y = v => T + (H - T - B) * (1 - v / top);
    let g = ''; for (let v = 0; v <= top + 1e-9; v += passo) g += `<line x1="${L}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="var(--vg-line)"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="var(--vg-ink3)">${curto(v)}</text>`;
    const bw = Math.min(22, pw * .28);
    const pts = [];
    s.forEach((x, i) => {
      const cx = L + i * pw + pw / 2, res = x.ent - x.sai;
      const barra = (v, dx, cor) => { const yy = y(v), hh = H - B - yy; return hh > .5 ? `<rect class="vg-b" x="${cx + dx}" y="${yy}" width="${bw}" height="${hh}" rx="${Math.min(5, bw / 2)}" fill="${cor}" style="transition-delay:${i * 60}ms"/>` : ''; };
      g += `<g class="vg-col"><rect class="vg-fundo" x="${L + i * pw + 2}" y="${T}" width="${pw - 4}" height="${H - T - B}" rx="8" fill="transparent" data-tip="${mesNome(x.m)} de ${x.m.slice(0, 4)}\nEntrou ${brl(x.ent)}\nSaiu ${brl(x.sai)}\nSobrou ${brl(res)}"/>${barra(x.ent, -bw - 2, 'var(--vg-entra)')}${barra(x.sai, 2, 'var(--vg-sai)')}
        <text x="${cx}" y="${H - 8}" text-anchor="middle" font-size="11" fill="${x.m === k.M ? 'var(--vg-ink)' : 'var(--vg-ink3)'}" font-weight="${x.m === k.M ? 700 : 400}">${mesNome(x.m).slice(0, 3)}</text></g>`;
      pts.push([cx, y(Math.max(0, res)), res]);
    });
    const temRes = s.some(x => x.ent > 0);
    const linha = temRes ? `<path d="${pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join(' ')}" fill="none" stroke="var(--vg-ink)" stroke-width="2" stroke-dasharray="4 4" opacity=".5"/>${pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="var(--vg-card)" stroke="${p[2] >= 0 ? 'var(--vg-ink)' : 'var(--vg-sai)'}" stroke-width="2"/>`).join('')}` : '';
    const seg = [['tudo', 'Tudo'], ...k.P.map(p => [p.id, p.curto || p.nome])].map(([id, r]) => `<button type="button" data-vg="painel2" data-v="${id}" aria-pressed="${ui.painel2 === id}">${h(r)}</button>`).join('');
    const vazio = !s.some(x => x.ent || x.sai);
    return `<section class="vg-c vg-s7" style="--i:3"><div class="vg-hd"><div><h3 class="vg-t">Entrou e saiu, mês a mês</h3><p class="vg-ex">Últimos 6 meses. Passe o dedo ou o mouse numa coluna para ver os valores.</p></div></div>
      <div class="vg-seg" role="group" aria-label="Painel">${seg}</div>
      ${vazio ? `<div class="vg-vazio">${bolha('calend', 'info', 18)}<span>Sem lançamentos nos últimos 6 meses neste painel.</span></div>` : `<div class="vg-barras"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Entradas e saídas dos últimos 6 meses">${g}${linha}</svg></div>
      <div class="vg-leg-h"><span><span class="vg-dot" style="background:var(--vg-entra)"></span>Entrou</span><span><span class="vg-dot" style="background:var(--vg-sai)"></span>Saiu</span>${temRes ? '<span><span class="vg-dot" style="background:var(--vg-card);border:2px solid var(--vg-ink)"></span>Sobrou (quando positivo)</span>' : ''}</div>`}</section>`;
  }

  function proximos(D, k, ui) {
    const dias = []; for (let i = 0; i < 14; i++) dias.push(maisDias(k.hoje, i));
    const porDia = {}; for (const c of k.prox) (porDia[c.venc] = porDia[c.venc] || []).push(c);
    const sel = ui.dia && dias.includes(ui.dia) ? ui.dia : null;
    const cel = dias.map(d => { const x = dt(d), its = porDia[d] || [], fds = x.getDay() === 0 || x.getDay() === 6; return `<button type="button" class="vg-d${d === k.hoje ? ' hoje' : ''}${fds ? ' fds' : ''}" data-vg="dia" data-v="${d}" aria-pressed="${sel === d}" aria-label="${x.getDate()} de ${MES[x.getMonth()]}: ${its.length} ${its.length === 1 ? 'conta' : 'contas'}"><small>${d === k.hoje ? 'hoje' : SEM[x.getDay()].slice(0, 3)}</small><b>${x.getDate()}</b><span class="vg-pts">${its.slice(0, 3).map(c => `<i style="background:${k.cor[c.painel] || 'var(--vg-acc)'}"></i>`).join('')}</span></button>`; }).join('');
    const lista = sel ? (porDia[sel] || []) : [...k.atras, ...k.prox];
    const item = c => { const dd = difDias(c.venc, k.hoje), [tom, txt] = dd < 0 ? ['bad', `venceu ${-dd === 1 ? 'ontem' : 'há ' + (-dd) + ' dias'}`] : dd === 0 ? ['warn', 'vence hoje'] : dd === 1 ? ['warn', 'amanhã'] : ['neu', `${c.venc.slice(8)}/${c.venc.slice(5, 7)}`];
      return `<div class="vg-it"><button type="button" class="vg-chk" data-vg="pagar" data-v="${h(c.id)}" aria-pressed="false" aria-label="Marcar ${h(c.desc)} como pago"></button><span class="vg-t2"><b>${h(c.desc)}</b><small><span class="vg-dot" style="background:${k.cor[c.painel] || 'var(--vg-acc)'}"></span>${h(k.nome[c.painel] || '')}${c.cat ? ' · ' + h(c.cat) : ''}</small></span><span class="vg-val"><b>${brl(c.valor)}</b><span class="vg-tag ${tom}">${txt}</span></span></div>`; };
    const tot = soma(lista, c => c.valor);
    const titulo = sel ? `${dt(sel).getDate()} de ${MES[dt(sel).getMonth()]}` : (k.atras.length ? 'Atrasadas e próximas duas semanas' : 'Próximas duas semanas');
    return `<section class="vg-c vg-s7" style="--i:4"><div class="vg-hd"><div><h3 class="vg-t">Contas a pagar</h3><p class="vg-ex">Cada bolinha é uma conta, na cor do painel. Toque num dia para ver só ele.</p></div>
        ${k.atras.length ? `<span class="vg-tag bad" style="align-self:center">${k.atras.length} ${k.atras.length === 1 ? 'atrasada' : 'atrasadas'}</span>` : ''}</div>
      <div class="vg-dias" role="group" aria-label="Próximos 14 dias">${cel}</div>
      <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap"><b style="font-size:14px">${titulo}</b><span style="font-size:13px;color:var(--vg-ink2)">${lista.length ? `${lista.length} ${lista.length === 1 ? 'conta' : 'contas'} · <b style="color:var(--vg-ink)">${brl(tot)}</b>` : ''}${sel ? ' · <button type="button" class="vg-btn" style="min-height:28px;padding:3px 10px" data-vg="dia" data-v="">Ver todas</button>' : ''}</span></div>
      ${lista.length ? `<div class="vg-lst">${lista.slice(0, 7).map(item).join('')}</div>${lista.length > 7 ? `<button type="button" class="vg-btn" data-vg="irPara" data-v="contas">Ver as ${lista.length} contas</button>` : ''}`
      : `<div class="vg-vazio">${bolha('ok', 'good', 18)}<span>${sel ? 'Nada vence neste dia.' : `Nada vence nas próximas duas semanas.${k.depois ? ` A próxima é <b>${h(k.depois.desc)}</b>, em ${k.depois.venc.slice(8)}/${k.depois.venc.slice(5, 7)} (${brl(k.depois.valor)}).` : ' Cadastre as contas fixas para elas aparecerem aqui sozinhas.'}`}</span></div>`}</section>`;
  }

  function calendario(D, k) {
    const ini = dt(k.M + '-01').getDay(), max = Math.max(1, ...Object.values(k.porDia)), tot = soma(Object.values(k.porDia), v => v);
    const corDe = v => { if (!v) return '#1B2438'; const t = Math.sqrt(v / max); const a = [[27, 36, 56], [44, 75, 168], [91, 130, 255], [184, 203, 255]]; const p = t * 3, i = Math.min(2, Math.floor(p)), f = p - i; const c = a[i].map((x, j) => Math.round(x + (a[i + 1][j] - x) * f)); return `rgb(${c})`; };
    const maior = Object.entries(k.porDia).sort((a, b) => b[1] - a[1])[0];
    let cel = ''; for (let i = 0; i < ini; i++) cel += '<span></span>';
    for (let d = 1; d <= k.nd; d++) { const v = k.porDia[d] || 0, ds = `${k.M}-${pad(d)}`, fut = ds > k.hoje, claro = v && Math.sqrt(v / max) > .72; cel += `<button type="button" style="--k:${d};background:${corDe(v)};${claro ? 'color:#0F1626' : ''}" class="${ds === k.hoje ? 'hoje' : ''}${fut ? ' fut' : ''}" data-vg="irPara" data-v="dia:${ds}" data-tip="${d} de ${mesNome(k.M)}\n${v ? 'Saiu ' + brl(v) : 'Nenhum gasto'}">${d}</button>`; }
    return `<section class="vg-c vg-noite vg-s5" style="--i:5"><div class="vg-hd"><div><h3 class="vg-t">Calendário de gastos</h3><p class="vg-ex">Quanto mais claro o dia, mais dinheiro saiu.</p></div></div>
      <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap">${dinheiro(tot)}<span style="text-align:right;font-size:12px;color:var(--vg-noite-ink2)">${maior ? `dia mais caro<br><b style="color:var(--vg-noite-ink);font-size:14px">${maior[0]}/${k.M.slice(5)} · ${brl(maior[1])}</b>` : 'nenhum gasto ainda'}</span></div>
      <div class="vg-cal">${['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(x => `<span>${x}</span>`).join('')}${cel}</div>
      <div class="vg-esc"><span>Menos</span><i></i><span>Mais</span></div></section>`;
  }

  function cartorios(D, k) {
    if (!k.carts.length) return '';
    const max = Math.max(1, ...k.carts.map(c => Math.max(c.ent, c.sai)));
    const spark = s => { if (!s.some(Boolean)) return ''; const W = 240, H = 42, mx = Math.max(...s, 0), mn = Math.min(...s, 0), x = i => 4 + i * (W - 8) / (s.length - 1), y = v => H - 4 - (v - mn) / (mx - mn || 1) * (H - 8); const p = s.map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join(' ');
      return `<svg class="vg-spk" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><line x1="0" x2="${W}" y1="${y(0)}" y2="${y(0)}" stroke="var(--vg-line)" stroke-dasharray="3 3"/><path class="l" d="${p}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/><circle cx="${x(s.length - 1)}" cy="${y(s.at(-1))}" r="3.5" fill="currentColor"/></svg>`; };
    return `<section class="vg-c vg-s8" style="--i:6"><div class="vg-hd"><div><h3 class="vg-t">Cartórios em ${mesNome(k.M)}</h3><p class="vg-ex">Resultado = receitas − despesas do mês. A linha mostra o resultado dos últimos 6 meses.</p></div></div>
      <div class="vg-cart">${k.carts.map(c => `<button type="button" class="vg-cx" data-vg="irPara" data-v="painel:${h(c.id)}"><header><span class="vg-dot" style="background:${c.cor}"></span><b>${h(c.nome)}</b>${c.conferir ? `<span class="vg-tag warn">${c.conferir} a conferir</span>` : ''}</header>
        <div>${dinheiro(c.res, c.res < 0 ? 'vg-neg' : '')}<div style="font-size:12px;color:var(--vg-ink3)">${c.ent ? `margem de ${pct(c.res, c.ent)}%` : c.sai ? 'sem receita lançada no mês' : 'sem lançamentos no mês'}</div></div>
        <div class="vg-par"><div><span>Receitas</span><span><i style="width:${Math.max(1, c.ent / max * 100)}%;background:var(--vg-entra)"></i></span><b>${brl(c.ent)}</b></div><div><span>Despesas</span><span><i style="width:${Math.max(1, c.sai / max * 100)}%;background:var(--vg-sai)"></i></span><b>${brl(c.sai)}</b></div></div>
        <span style="color:${c.res >= 0 ? 'var(--vg-good)' : 'var(--vg-sai)'}">${spark(c.serie)}</span></button>`).join('')}</div></section>`;
  }

  function dicasHtml(D, k) {
    const ds = dicas(D, k);
    return `<section class="vg-c ${k.carts.length ? 'vg-s4' + (D.investimentos ? ' vg-r2' : '') : 'vg-s12'}" style="--i:7"><div class="vg-hd"><div><h3 class="vg-t">O que olhar agora</h3><p class="vg-ex">Leituras automáticas dos seus números.</p></div></div>
      <div class="vg-dicas">${ds.length ? ds.map(d => `<div class="vg-dica">${bolha(d.ic, d.tom, 18)}<div><p>${d.txt}</p>${d.acao ? `<button type="button" class="vg-btn" data-vg="${d.acao[1]}" data-v="${h(d.acao[2] || '')}" data-p="${h(d.acao[3] || '')}">${d.acao[0]}</button>` : ''}</div></div>`).join('') : `<div class="vg-vazio">${bolha('luz', 'info', 18)}<span>Lance alguns gastos e recebimentos e as leituras aparecem aqui.</span></div>`}</div></section>`;
  }

  function extras(D, k) {
    const iv = D.investimentos;
    if (!iv) return '';
    return `<section class="vg-c ${k.carts.length ? 'vg-s8 vg-inv' : 'vg-s4'}" style="--i:8"><div class="vg-hd"><div><h3 class="vg-t">Investimentos</h3><p class="vg-ex">Patrimônio somado de todas as aplicações.</p></div></div>
      ${iv.total ? `${dinheiro(iv.total)}${iv.variacaoMes != null ? `<span class="vg-delta ${iv.variacaoMes >= 0 ? 'bom' : 'ruim'}">${ic(iv.variacaoMes >= 0 ? 'sobe' : 'desce', 12)}${brl(iv.variacaoMes)} no mês</span>` : ''}` : `<div class="vg-vazio">${bolha('invest', 'warn', 18)}<span>Nenhum investimento cadastrado.</span></div>`}
      <button type="button" class="vg-btn" data-vg="irPara" data-v="investimentos">Abrir investimentos</button></section>`;
  }

  /* ---------- movimento ---------- */
  const calmo = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  function animar(el) {
    if (calmo()) return;
    el.classList.add('vg-entra', 'vg-pre');
    // anéis e arcos começam "vazios" e se desenham
    el.querySelectorAll('[data-vg-c]').forEach(c => { const C = +c.dataset.vgC; c.style.transition = 'none'; c.setAttribute('stroke-dashoffset', c.dataset.vgArco != null ? String(+c.dataset.vgArco + 0) : String(C)); if (c.dataset.vgArco != null) { c.dataset.vgDa = c.getAttribute('stroke-dasharray'); c.setAttribute('stroke-dasharray', `0 ${C}`); } });
    el.querySelectorAll('.vg-cresce').forEach(b => { b.dataset.w = b.style.width; b.style.width = '0%'; b.style.transition = 'none'; });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.classList.remove('vg-pre');
      el.querySelectorAll('[data-vg-c]').forEach((c, i) => { c.style.transition = 'stroke-dashoffset 1.1s cubic-bezier(.2,.8,.2,1),stroke-dasharray .9s cubic-bezier(.2,.8,.2,1)'; c.style.transitionDelay = (200 + i * 60) + 'ms'; if (c.dataset.vgDa) c.setAttribute('stroke-dasharray', c.dataset.vgDa); else c.setAttribute('stroke-dashoffset', c.dataset.vgOff); });
      el.querySelectorAll('.vg-cresce').forEach(b => { b.style.transition = 'width 1.1s cubic-bezier(.2,.8,.2,1) .3s'; b.style.width = b.dataset.w; });
      contar(el);
    }));
    setTimeout(() => el.classList.remove('vg-entra'), 2000);
  }
  function contar(el) {
    el.querySelectorAll('[data-vg-num]').forEach((n, i) => {
      const alvo = +n.dataset.vgNum, int = n.querySelector('.vg-int'); if (!int || !alvo) return;
      const fim = int.textContent, ini = performance.now() + i * 40, dur = 900;
      const passo = t => { const p = Math.min(1, Math.max(0, (t - ini) / dur)), e = 1 - Math.pow(1 - p, 3); int.textContent = Math.floor(Math.abs(alvo) * e).toLocaleString('pt-BR'); if (p < 1) requestAnimationFrame(passo); else int.textContent = fim; };
      requestAnimationFrame(passo);
    });
  }

  /* ---------- dica flutuante ---------- */
  let tip;
  function dicaFlutuante(e) {
    const a = e.target.closest && e.target.closest('.vg [data-tip]');
    if (!a) { if (tip) tip.hidden = true; return; }
    if (!tip) { tip = document.createElement('div'); tip.className = 'vg-tip'; document.body.appendChild(tip); }
    tip.textContent = a.dataset.tip; tip.hidden = false;
    const x = Math.min(innerWidth - 250, Math.max(8, e.clientX + 12)), y = Math.max(8, e.clientY - tip.offsetHeight - 12);
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  }

  /* ---------- render ---------- */
  function render(el, D) {
    estilo();
    const ui = el._vgUi || (el._vgUi = { painel: 'tudo', painel2: 'tudo', cat: '', dia: '' });
    ui.w = (el.clientWidth || 1000) >= 1100 ? Math.round(el.clientWidth * 7 / 12) : el.clientWidth;
    el._vgD = D;
    const k = calcular(D, ui);
    el.classList.add('vg');
    el.innerHTML = heroi(D, k) + atalhos() + rosca(D, k, ui) + barras(D, k, ui) + proximos(D, k, ui) + calendario(D, k) + cartorios(D, k) + dicasHtml(D, k) + extras(D, k);
    if (!el._vgMontado) { el._vgMontado = true; animar(el); }
    if (!el._vgOuvindo) {
      el._vgOuvindo = true;
      el.addEventListener('click', e => {
        const b = e.target.closest('[data-vg]'); if (!b || !el.contains(b)) return;
        const a = b.dataset.vg, v = b.dataset.v, A = (el._vgD && el._vgD.acoes) || {}, u = el._vgUi;
        if (a === 'painel') { u.painel = v; u.cat = ''; return render(el, el._vgD); }
        if (a === 'painel2') { u.painel2 = v; return render(el, el._vgD); }
        if (a === 'cat') { u.cat = u.cat === v ? '' : v; return render(el, el._vgD); }
        if (a === 'dia') { u.dia = u.dia === v ? '' : v; return render(el, el._vgD); }
        if (a === 'pagar') { b.setAttribute('aria-pressed', 'true'); b.innerHTML = ic('ok', 14, '#fff'); if (A.pagar) A.pagar(v); return; }
        if (a === 'novo') { if (A.novo) A.novo(v, b.dataset.p || ''); return; }
        if (a === 'irPara') { if (A.irPara) { const [t, x] = v.includes(':') ? v.split(/:(.*)/) : [v, b.dataset.p || '']; A.irPara(t, x); } }
      });
      if (!window.__vgDica) { window.__vgDica = true; document.addEventListener('pointermove', dicaFlutuante, { passive: true }); document.addEventListener('pointerdown', dicaFlutuante, { passive: true }); }
    }
  }

  window.VisaoGeral = { render, versao: '1.0' };
})();
