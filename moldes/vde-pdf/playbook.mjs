// "Playbook de Recursos · Direito Constitucional (OAB 2ª fase)": manual interno do time de recursos do VDE,
// em PDF A4 na identidade do Método VDE (degradê roxo → índigo, Poppins) com a didática dos materiais de concurso
// (linha do tempo, termômetro de viabilidade, certo × errado, fichas por exame, se → então, checklist).
// O conteúdo é interno e fica fora do git: privado/playbook-dados.mjs. Este arquivo só monta o layout.
// Uso (nuvem): CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node playbook.mjs
//   -> saida/playbook-recursos/Playbook-de-Recursos-Constitucional.pdf e 1.png … N.png
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { W, H, M, COR, DEGRADE, DEG_H, FONTES, F, TIT, PERFIS, esc, lista, dois, rico, arcos, kick, quadro, chip } from './template.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const { P } = await import('./privado/playbook-dados.mjs');

const grad = t => `<span style="background:${DEG_H};-webkit-background-clip:text;background-clip:text;color:transparent">${t}</span>`;
const VERDE = '#1C9B6C';
let num = 0;

// ---------- peças ----------
function pg(corpo, cab, bg = '#fff') {
  const n = ++num;
  return `<section class="pagina" style="background:${bg}">
    <div style="position:absolute;left:0;right:0;top:0;height:7px;background:${DEG_H}"></div>
    <div style="position:absolute;left:${M}px;right:${M}px;top:30px;display:flex;justify-content:space-between;${F};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${COR.indigo}"><span>Playbook de Recursos · Constitucional</span><span style="color:${COR.cinza}">${esc(cab)}</span></div>
    <div class="cabe" style="position:absolute;left:${M}px;right:${M}px;top:68px;bottom:70px;overflow:hidden"><div class="fit" style="display:flex;flex-direction:column">${corpo}</div></div>
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:28px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid ${COR.borda};padding-top:10px;${F};font-size:10px;font-weight:500;color:${COR.cinza}"><span>Método VDE · uso interno do time de recursos</span><span style="font-weight:700;color:${COR.roxo}">${dois(n)}</span></div>
  </section>`;
}
// Abertura de parte: faixa em degradê com o número gigante.
const parte = (n, nome, sub) => `<div style="background:${DEGRADE};border-radius:18px;padding:18px 24px;color:#fff;display:flex;align-items:center;gap:20px;position:relative;overflow:hidden;flex:none">
  <svg width="260" height="160" style="position:absolute;right:-60px;top:-40px">${[0, 1, 2, 3, 4].map(k => `<circle cx="160" cy="80" r="${30 + k * 20}" fill="none" stroke="rgba(201,184,255,.28)" stroke-width="1.2"/>`).join('')}</svg>
  <div style="${TIT};font-size:58px;line-height:1;color:${COR.lavanda}">${dois(n)}</div>
  <div style="position:relative"><div style="${F};font-size:10px;font-weight:700;letter-spacing:.18em;color:${COR.lavanda}">PARTE ${n}</div>
  <div style="${TIT};font-size:27px;line-height:1.08">${nome}</div>${sub ? `<div style="${F};font-size:11.5px;color:#ECE8FF;margin-top:3px">${rico(sub, true)}</div>` : ''}</div></div>`;
// Subseção numerada (2.1, 2.2…).
const sec = (n, t, mt = 20) => `<div style="display:flex;align-items:center;gap:10px;margin-top:${mt}px;flex:none"><span style="flex:none;background:${COR.lavandaClara};color:${COR.roxo};border:1px solid ${COR.borda};${F};font-weight:800;font-size:11px;padding:3px 9px;border-radius:8px">${n}</span><span style="${TIT};font-size:19px;color:${COR.tinta}">${t}</span><span style="flex:1;height:1px;background:${COR.borda}"></span></div>`;
const txt = (s, tam = 12) => `<p style="${F};font-size:${tam}px;line-height:1.55;color:${COR.tinta};margin-top:8px">${rico(s)}</p>`;
// Caixas didáticas.
const CAIXAS = {
  ouro: [DEGRADE, '#fff', COR.lavanda, 'none'],
  atencao: ['#FFF1F4', COR.tinta, COR.vermelho, '1px solid #F8C9D4'],
  dica: [COR.lavandaClara, COR.tinta, COR.roxo, `1px solid ${COR.borda}`],
  ok: ['#EAF7F1', COR.tinta, VERDE, '1px solid #BFE6D4'],
};
const caixa = (tipo, rot, corpo, mt = 14) => {
  const [bg, cor, rc, borda] = CAIXAS[tipo];
  return `<div style="margin-top:${mt}px;background:${bg};border:${borda};border-left:${tipo === 'ouro' ? 'none' : `4px solid ${rc}`};border-radius:12px;padding:12px 16px;color:${cor};flex:none">
    <div style="${F};font-size:9.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:${rc}">${esc(rot)}</div>
    <div style="${F};font-size:11.8px;line-height:1.5;margin-top:4px">${corpo}</div></div>`;
};
const bullets = (itens, tam = 11.8, gap = 6) => `<div style="display:flex;flex-direction:column;gap:${gap}px;margin-top:8px">${lista(itens).map(t => `<div style="display:flex;gap:9px;${F};font-size:${tam}px;line-height:1.5;color:${COR.tinta}"><span style="flex:none;width:6px;height:6px;border-radius:2px;background:${DEG_H};margin-top:${tam * .55}px"></span><span>${rico(t)}</span></div>`).join('')}</div>`;
const numerados = (itens, tam = 11.8) => `<div style="display:flex;flex-direction:column;gap:8px;margin-top:10px">${lista(itens).map((t, i) => `<div style="display:flex;gap:11px;align-items:flex-start">${quadro(i + 1, 24)}<span style="${F};font-size:${tam}px;line-height:1.5;color:${COR.tinta};padding-top:2px">${rico(t)}</span></div>`).join('')}</div>`;
// Cards com título + texto, em grade.
const cards = (itens, cols = 2, tam = 11) => `<div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:10px;margin-top:10px">${itens.map(([t, d], i) => `<div style="background:#fff;border:1px solid ${COR.borda};border-radius:12px;padding:11px 13px">
  <div style="display:flex;gap:9px;align-items:center">${quadro(i + 1, 22)}<span style="${F};font-size:12px;font-weight:700;line-height:1.25;color:${COR.tinta}">${rico(t)}</span></div>
  <div style="${F};font-size:${tam}px;line-height:1.48;color:${COR.cinza};margin-top:6px">${rico(d)}</div></div>`).join('')}</div>`;
// Linha do tempo vertical.
const linhaTempo = (itens, tam = 11.3) => `<div style="position:relative;margin-top:12px;padding-left:4px">${itens.map(([t, d], i) => `<div style="display:grid;grid-template-columns:34px 1fr;gap:12px;position:relative;padding-bottom:${i < itens.length - 1 ? 11 : 0}px">
  ${i < itens.length - 1 ? `<span style="position:absolute;left:16px;top:30px;bottom:0;width:2px;background:${COR.borda}"></span>` : ''}
  ${quadro(i + 1, 32)}
  <div style="padding-top:2px"><div style="${F};font-size:12.5px;font-weight:700;color:${COR.tinta}">${rico(t)}</div><div style="${F};font-size:${tam}px;line-height:1.45;color:${COR.cinza};margin-top:2px">${rico(d)}</div></div></div>`).join('')}</div>`;
// Quadro "se → então".
const seEntao = (linhas, tam = 11) => `<div style="border:1px solid ${COR.borda};border-radius:12px;overflow:hidden;margin-top:10px">${linhas.map(([se, entao], i) => `<div style="display:grid;grid-template-columns:1fr 24px 1.15fr;align-items:center;gap:8px;padding:8px 13px;background:${i % 2 ? '#FBFAFF' : '#fff'};${i ? `border-top:1px solid ${COR.borda}` : ''}">
  <span style="${F};font-size:${tam}px;line-height:1.42;color:${COR.tinta};font-weight:600">${rico(se)}</span><span style="${F};color:${COR.indigo};font-weight:800;text-align:center">→</span><span style="${F};font-size:${tam}px;line-height:1.42;color:${COR.cinza}">${rico(entao)}</span></div>`).join('')}</div>`;
const cabSeEntao = (a, b) => `<div style="display:grid;grid-template-columns:1fr 24px 1.15fr;gap:8px;padding:0 13px;margin-top:10px;${F};font-size:9.5px;font-weight:800;letter-spacing:.14em;color:${COR.indigo}"><span>${a}</span><span></span><span>${b}</span></div>`;
const caixinha = () => `<span style="flex:none;width:13px;height:13px;border:1.7px solid ${COR.roxo};border-radius:3px;display:inline-block;margin-top:2px"></span>`;

// ---------- páginas ----------
function capa() {
  return `<section class="pagina" style="background:${DEGRADE};color:#fff">
    ${arcos(W + 120, 640, 260, 9, 'rgba(201,184,255,.26)')}
    <div style="position:absolute;left:${M}px;top:64px;display:flex;align-items:center;gap:12px"><span style="width:34px;height:3px;border-radius:2px;background:#C9B8FF"></span>${kick('Método VDE', '#fff')}</div>
    <div style="position:absolute;left:${M}px;top:92px;${F};font-size:11px;font-weight:500;letter-spacing:.12em;color:#ECE8FF">TIME DE RECURSOS · USO INTERNO</div>
    <div style="position:absolute;left:${M}px;right:${M}px;top:130px;height:1px;background:rgba(255,255,255,.22)"></div>
    <div style="position:absolute;left:${M}px;right:${M + 40}px;top:262px">
      ${kick('Direito Constitucional · OAB 2ª fase', COR.lavanda)}
      <div style="${TIT};font-size:84px;line-height:.98;margin-top:16px">Playbook<br>de <span style="color:${COR.lavanda}">Recursos</span></div>
      <span style="display:block;width:70px;height:5px;border-radius:3px;background:${COR.lavanda};margin-top:26px"></span>
      <p style="${F};font-size:16px;line-height:1.5;color:#ECE8FF;margin:24px 0 0;max-width:500px">Fluxo, análise de viabilidade, redação, teses que funcionam e o que aconteceu em cada exame, do OAB 42 ao OAB 47.</p>
    </div>
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:150px;display:flex;gap:26px">
      ${[['06', 'exames · OAB 42 a 47'], ['1.100', 'mensagens do canal'], ['10', 'partes + checklist']].map(([n, r]) => `<div style="flex:1;border-top:2px solid rgba(255,255,255,.3);padding-top:12px"><div style="${TIT};font-size:42px;line-height:1">${n}</div><div style="${F};font-size:10.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:${COR.lavanda};margin-top:6px">${r}</div></div>`).join('')}
    </div>
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:96px;height:1px;background:rgba(255,255,255,.22)"></div>
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:52px;display:flex;justify-content:space-between;align-items:baseline">
      <span style="${F};font-size:22px;font-weight:700">Natália e Líbero</span><span style="${F};font-size:11px;font-weight:500;color:#ECE8FF">Atualizado em ${P.data}</span></div>
  </section>`;
}

const PARTES = [
  ['Como usar', 'regra de ouro e mapa'], ['Fluxo de trabalho', 'linha do tempo, regras, pastas, revisão'], ['Análise de viabilidade', 'escala e modelos de texto'],
  ['Redação do recurso', 'estrutura, forma, quanto pedir'], ['Peça prático-profissional', 'o que rende e a peça zerada'], ['Questões', 'sim/não e fundamentos'],
  ['Exame por exame', 'OAB 42 a OAB 47'], ['Dúvidas frequentes', '17 perguntas resolvidas'], ['Casos operacionais', 'pagamento, documentos, contato'], ['Checklist final', 'antes de enviar'],
];
function comoUsar() {
  return pg(`${parte(1, 'Como usar este playbook')}
    ${txt(P.intro, 12)}
    ${caixa('ouro', 'Regra de ouro', `<div style="${TIT};font-size:22px;line-height:1.2;color:#fff">${rico(P.regraOuro[0], true).replace(/<b style="font-weight:700">/g, `<b style="font-weight:800;color:${COR.lavanda}">`)}</div><div style="color:#ECE8FF;margin-top:6px">${rico(P.regraOuro[1], true)}</div>`, 16)}
    ${sec('', 'Como ler', 20).replace('<span style="flex:none;background', '<span style="display:none;background')}
    ${seEntao(P.comoLer.map(([a, b]) => [`Partes ${a}`, b]), 11.5)}
    ${sec('', 'Mapa do playbook', 20).replace('<span style="flex:none;background', '<span style="display:none;background')}
    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:12px">${PARTES.map(([t, d], i) => `<div style="background:${i === 0 ? DEG_H : COR.lavandaClara};border-radius:12px;padding:10px 10px 11px;color:${i === 0 ? '#fff' : COR.tinta}">
      <div style="${TIT};font-size:22px;line-height:1;color:${i === 0 ? COR.lavanda : COR.roxo}">${dois(i + 1)}</div>
      <div style="${F};font-size:11px;font-weight:700;line-height:1.2;margin-top:6px">${t}</div><div style="${F};font-size:9.3px;line-height:1.3;margin-top:3px;color:${i === 0 ? '#ECE8FF' : COR.cinza}">${d}</div></div>`).join('')}</div>`, 'Parte 1 · Como usar');
}

function fluxo1() {
  return pg(`${parte(2, 'Fluxo de trabalho', 'do resultado ao fechamento')}
    ${sec('2.1', 'Linha do tempo de um exame')}
    ${linhaTempo(P.linha, 11)}
    <div style="margin-top:14px;flex:none">${kick('Exemplo real · cronograma da OAB 45')}
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin-top:8px;border-radius:12px;overflow:hidden">${P.prazo45.map(([d, t], i) => `<div style="background:${i % 2 ? COR.meio : COR.roxo};${i === 3 ? `background:${COR.indigo};` : ''}color:#fff;padding:10px 12px"><div style="${TIT};font-size:15px">${d}</div><div style="${F};font-size:10px;line-height:1.35;color:#ECE8FF;margin-top:3px">${esc(t)}</div></div>`).join('')}</div></div>`, 'Parte 2 · Fluxo');
}
function fluxo2() {
  return pg(`${sec('2.2', 'Regras inegociáveis', 0)}
    ${cards(P.inegociaveis, 2, 10.8)}
    ${sec('2.3', 'Organização das pastas no Drive')}
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:10px">${P.pastas.map(([n, d]) => `<div style="border:1px solid ${COR.borda};border-radius:12px;overflow:hidden"><div style="background:${DEG_H};color:#fff;padding:8px 13px;display:flex;align-items:center;gap:8px"><svg width="16" height="13" viewBox="0 0 16 13"><path d="M0 2a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2z" fill="${COR.lavanda}"/></svg><span style="${F};font-weight:800;font-size:12px;letter-spacing:.08em">${n}</span></div><div style="${F};font-size:10.8px;line-height:1.45;color:${COR.cinza};padding:9px 13px">${rico(d)}</div></div>`).join('')}</div>
    ${caixa('dica', 'Nome do arquivo', rico(P.pastasNota))}`, 'Parte 2 · Fluxo', '#FBFAFF');
}
function fluxo3() {
  const t = P.revisao;
  return pg(`${sec('2.4', 'Revisão pelos professores: como evoluiu', 0)}
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin-top:14px;position:relative">
      <span style="position:absolute;left:12%;right:12%;top:17px;height:2px;background:${COR.borda}"></span>
      ${t.map(([e, d], i) => `<div style="position:relative;padding:0 6px;text-align:center">
        <div style="margin:0 auto;width:36px;height:36px;border-radius:50%;background:${i === t.length - 1 ? DEG_H : '#fff'};border:2px solid ${i === t.length - 1 ? COR.roxo : COR.borda};display:flex;align-items:center;justify-content:center;${F};font-weight:800;font-size:12px;color:${i === t.length - 1 ? '#fff' : COR.roxo}">${i + 1}</div>
        <div style="${F};font-size:11.5px;font-weight:800;color:${i === t.length - 1 ? COR.roxo : COR.tinta};margin-top:8px">${e}</div>
        <div style="${F};font-size:10.5px;line-height:1.45;color:${COR.cinza};margin-top:4px;${i === t.length - 1 ? `background:${COR.lavandaClara};border-radius:10px;padding:7px 8px;color:${COR.tinta}` : ''}">${rico(d)}</div></div>`).join('')}
    </div>
    ${caixa('atencao', 'Recursos', rico(P.revisaoRecursos.replace('**Recursos:** ', '')))}
    ${sec('2.5', 'Ferramentas')}
    ${seEntao(P.ferramentas, 11)}`, 'Parte 2 · Fluxo');
}

function analise1() {
  return pg(`${parte(3, 'Análise de viabilidade', 'honesta, realista e rápida (até 24h)')}
    ${sec('3.1', 'Antes de analisar')}
    ${numerados(P.antes)}
    ${sec('3.2', 'Como analisar')}
    ${bullets(P.analisar)}
    ${sec('3.4', 'Qual modelo de texto usar')}
    ${cabSeEntao('SITUAÇÃO', 'O QUE FAZER')}
    ${seEntao(P.modelos, 10.6)}`, 'Parte 3 · Análise');
}
function analise2() {
  const termo = P.escala.map(([n, d, c], i) => `<div style="display:grid;grid-template-columns:150px 1fr;gap:0;border-top:${i ? `1px solid ${COR.borda}` : 'none'}">
      <div style="background:${c};color:#fff;padding:11px 14px;display:flex;flex-direction:column;justify-content:center"><div style="${F};font-size:9px;font-weight:700;letter-spacing:.14em;opacity:.85">${i < 4 ? `NÍVEL ${4 - i}` : 'CASO ESPECIAL'}</div><div style="${TIT};font-size:${n.length > 16 ? 13.5 : 18}px;line-height:1.1;margin-top:2px">${esc(n)}</div></div>
      <div style="${F};font-size:11px;line-height:1.48;color:${COR.tinta};padding:10px 14px;background:#fff">${rico(d)}</div></div>`).join('');
  return pg(`${sec('3.3', 'Escala de viabilidade', 0)}
    <p style="${F};font-size:11px;color:${COR.cinza};margin-top:6px">Do mais favorável ao sem saída. Na dúvida, desça um degrau.</p>
    <div style="border:1px solid ${COR.borda};border-radius:14px;overflow:hidden;margin-top:10px;flex:none">${termo}</div>
    ${sec('', 'Regras práticas de classificação', 18).replace('<span style="flex:none;background', '<span style="display:none;background')}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:10px">${P.praticas.map(([t, d]) => `<div style="background:${COR.lavandaClara};border-radius:12px;padding:10px 13px"><div style="${F};font-size:11.5px;font-weight:700;line-height:1.3;color:${COR.roxo}">${rico(t)}</div><div style="${F};font-size:10.4px;line-height:1.45;color:${COR.tinta};margin-top:4px">${rico(d)}</div></div>`).join('')}</div>`, 'Parte 3 · Análise', '#FBFAFF');
}
function analise3() {
  return pg(`${parte(4, 'Redação do recurso', 'robusto, fundamentado e sem identificar o candidato')}
    ${sec('4.1', 'Estrutura de cada item')}
    <div style="display:flex;gap:6px;margin-top:12px;align-items:stretch">${P.estrutura.map((e, i) => `<div style="flex:1;background:${i === 4 ? DEG_H : COR.lavandaClara};color:${i === 4 ? '#fff' : COR.tinta};border-radius:12px;padding:10px 9px"><div style="${TIT};font-size:18px;color:${i === 4 ? COR.lavanda : COR.roxo}">${i + 1}</div><div style="${F};font-size:10.5px;font-weight:600;line-height:1.3;margin-top:4px">${esc(e)}</div></div>`).join(`<div style="align-self:center;${F};color:${COR.indigo};font-weight:800">›</div>`)}</div>
    ${bullets(P.estruturaDicas, 11)}
    ${sec('4.2', 'Regras formais')}
    <div style="display:grid;grid-template-columns:1fr 1fr;border-radius:12px;overflow:hidden;border:1px solid ${COR.borda};margin-top:12px;flex:none">
      <div style="background:${VERDE};color:#fff;padding:8px 14px;${F};font-size:11px;font-weight:800;letter-spacing:.12em">✓ ESCREVA ASSIM</div><div style="background:${COR.vermelho};color:#fff;padding:8px 14px;${F};font-size:11px;font-weight:800;letter-spacing:.12em">✗ NÃO ESCREVA</div>
      ${P.certoErrado.map(([c, e], i) => `<div style="padding:8px 14px;background:${i % 2 ? '#F4FBF8' : '#fff'};border-top:1px solid ${COR.borda};${F};font-size:11.3px;color:${COR.tinta}">${esc(c)}</div><div style="padding:8px 14px;background:${i % 2 ? '#FFF6F8' : '#fff'};border-top:1px solid ${COR.borda};border-left:1px solid ${COR.borda};${F};font-size:11.3px;color:${COR.cinza};text-decoration:line-through;text-decoration-color:rgba(229,72,106,.6)">${esc(e)}</div>`).join('')}
    </div>
`, 'Parte 4 · Redação');
}
function redacao2() {
  return pg(`${sec('4.2', 'Regras formais (cont.)', 0)}
    ${bullets(P.formais, 11.3)}
    ${sec('4.3', 'Quanto pedir')}
    ${cards(P.quanto.slice(0, 4), 2, 10.6)}
    ${caixa('dica', P.quanto[4][0], rico(P.quanto[4][1]), 10)}`, 'Parte 4 · Redação', '#FBFAFF');
}
function redacao3() {
  return pg(`${sec('4.4', 'Teses "coringa" que valem para qualquer exame', 0)}
    <p style="${F};font-size:11px;color:${COR.cinza};margin-top:6px">Use para engordar recursos enxutos ou fechar a conta do que o aluno precisa.</p>
    <div style="display:flex;flex-direction:column;gap:10px;margin-top:12px">${P.coringas.map(([t, d], i) => `<div style="display:grid;grid-template-columns:62px 1fr;border:1px solid ${COR.borda};border-radius:14px;overflow:hidden;background:#fff">
      <div style="background:${DEGRADE};color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center"><span style="${F};font-size:8px;font-weight:700;letter-spacing:.14em;color:${COR.lavanda}">TESE</span><span style="${TIT};font-size:26px;line-height:1">${dois(i + 1)}</span></div>
      <div style="padding:11px 15px"><div style="${F};font-size:13px;font-weight:700;color:${COR.tinta}">${rico(t)}</div><div style="${F};font-size:11.2px;line-height:1.5;color:${COR.cinza};margin-top:3px">${rico(d)}</div></div></div>`).join('')}</div>
    ${caixa('atencao', 'Limite', 'Tese coringa não salva erro de conteúdo. Quando a resposta não toca o núcleo do espelho, não force (veja a parte 6).', 16)}`, 'Parte 4 · Redação');
}

function peca1() {
  return pg(`${parte(5, 'Peça prático-profissional', 'onde estão os pontos e como salvar a peça zerada')}
    ${sec('5.1', 'O que mais rende ponto')}
    <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px">${P.rende.map(([t, d], i) => `<div style="display:flex;gap:12px;align-items:flex-start;padding:9px 13px;border-radius:12px;background:${i === 0 ? COR.lavandaClara : '#fff'};border:1px solid ${COR.borda}">
      ${i === 0 ? `<span style="flex:none;background:${DEG_H};color:#fff;${F};font-size:8.5px;font-weight:800;letter-spacing:.12em;padding:4px 7px;border-radius:6px;margin-top:1px">Nº 1</span>` : quadro(i + 1, 22)}
      <div><div style="${F};font-size:12px;font-weight:700;color:${COR.tinta}">${rico(t)}</div><div style="${F};font-size:10.8px;line-height:1.48;color:${COR.cinza};margin-top:2px">${rico(d)}</div></div></div>`).join('')}</div>`, 'Parte 5 · Peça');
}
function peca2() {
  return pg(`${sec('5.2', 'Peça zerada', 0)}
    ${txt(P.zeradaVariacao, 11.8)}
    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:7px;margin-top:12px">${P.zeradaArgs.map((a, i) => `<div style="background:${i === 4 ? DEG_H : COR.lavandaClara};color:${i === 4 ? '#fff' : COR.tinta};border-radius:12px;padding:10px 9px"><div style="${TIT};font-size:18px;line-height:1;color:${i === 4 ? COR.lavanda : COR.roxo}">${i + 1}</div><div style="${F};font-size:10.3px;font-weight:600;line-height:1.35;margin-top:5px">${rico(a)}</div></div>`).join('')}</div>
    ${bullets(P.zeradaMais, 11.3, 7)}
    ${sec('5.3', 'Quando não há saída')}
    <div style="margin-top:12px;background:#FFF1F4;border:1px solid #F8C9D4;border-radius:14px;padding:14px 18px;flex:none">
      <div style="display:flex;align-items:center;gap:10px"><span style="width:26px;height:26px;border-radius:50%;background:${COR.vermelho};color:#fff;display:inline-flex;align-items:center;justify-content:center;${F};font-weight:800;font-size:15px">!</span><span style="${F};font-size:10px;font-weight:800;letter-spacing:.16em;color:${COR.vermelho}">SINALIZAR NA ANÁLISE</span></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 18px;margin-top:10px">${P.semSaida.map(s => `<div style="display:flex;gap:8px;${F};font-size:11.2px;line-height:1.45;color:${COR.tinta}"><span style="color:${COR.vermelho};font-weight:800">✗</span><span>${rico(s)}</span></div>`).join('')}</div></div>`, 'Parte 5 · Peça', '#FBFAFF');
}
function questoes() {
  return pg(`${parte(6, 'Questões', 'onde muita gente fica por pouco')}
    ${sec('6.1', 'O problema')}${caixa('atencao', 'O que mais derruba', rico(P.problema), 10)}
    ${sec('6.2', 'Boas práticas')}
    ${cards(P.boasQ, 2, 10.5)}
    ${sec('6.3', 'Erros recuperáveis x não recuperáveis')}
    <div style="display:flex;flex-direction:column;gap:7px;margin-top:10px">${P.recuperaveis.map(([t, d, f]) => `<div style="display:grid;grid-template-columns:1fr 150px;gap:14px;align-items:center;border:1px solid ${COR.borda};border-radius:12px;padding:9px 13px;background:#fff">
      <div><div style="${F};font-size:11.5px;font-weight:700;color:${COR.tinta}">${rico(t)}</div><div style="${F};font-size:10.5px;color:${COR.cinza};margin-top:1px">${rico(d)}</div></div>
      <div><div style="display:flex;gap:4px">${[1, 2, 3].map(k => `<span style="flex:1;height:7px;border-radius:4px;background:${k <= f ? DEG_H : COR.borda}"></span>`).join('')}</div><div style="${F};font-size:9px;font-weight:700;letter-spacing:.1em;color:${COR.indigo};margin-top:4px;text-align:right">${['', 'CHANCE FRACA', 'VALE TENTAR', 'BOA CHANCE'][f]}</div></div></div>`).join('')}</div>`, 'Parte 6 · Questões');
}

function ficha(e) {
  return `<div style="border:1px solid ${COR.borda};border-radius:16px;overflow:hidden;background:#fff;flex:none">
    <div style="background:${DEGRADE};color:#fff;display:flex;align-items:center;gap:16px;padding:12px 18px;position:relative;overflow:hidden">
      <div style="${TIT};font-size:46px;line-height:.9;color:transparent;-webkit-text-stroke:1.4px ${COR.lavanda}">${e.n}</div>
      <div><div style="${F};font-size:9.5px;font-weight:700;letter-spacing:.18em;color:${COR.lavanda}">OAB ${e.n} · ${e.quando.toUpperCase()}</div><div style="${TIT};font-size:21px;line-height:1.1">${esc(e.peca)}</div></div>
      <span style="margin-left:auto;border:1.5px solid ${COR.lavanda};color:${COR.lavanda};${F};font-size:9px;font-weight:800;letter-spacing:.14em;padding:4px 9px;border-radius:6px;transform:rotate(-4deg)">PEÇA COBRADA</span>
    </div>
    <div style="padding:6px 18px 10px">${e.linhas.map(([r, t], i) => `<div style="display:grid;grid-template-columns:104px 1fr;gap:12px;padding:6px 0;${i ? `border-top:1px dashed ${COR.borda}` : ''}">
      <span style="${F};font-size:9.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:${COR.indigo};padding-top:2px">${esc(r)}</span><span style="${F};font-size:10.6px;line-height:1.48;color:${COR.tinta}">${rico(t)}</span></div>`).join('')}</div></div>`;
}
function exames() {
  const e = P.exames;
  const out = [];
  out.push(pg(`${parte(7, 'Exame por exame', 'peça cobrada, polêmicas e teses usadas, para servir de precedente')}
    <div style="display:flex;gap:6px;margin-top:12px;flex:none">${e.map(x => `<div style="flex:1;text-align:center;background:${COR.lavandaClara};border-radius:10px;padding:7px 4px"><div style="${TIT};font-size:16px;color:${COR.roxo}">OAB ${x.n}</div><div style="${F};font-size:8.8px;font-weight:600;line-height:1.25;color:${COR.cinza};margin-top:2px">${esc(x.peca)}</div></div>`).join('')}</div>
    <div style="display:flex;flex-direction:column;gap:14px;margin-top:14px">${ficha(e[0])}${ficha(e[1])}</div>`, 'Parte 7 · OAB 42 e 43'));
  out.push(pg(`<div style="display:flex;flex-direction:column;gap:14px">${ficha(e[2])}${ficha(e[3])}</div>`, 'Parte 7 · OAB 44 e 45', '#FBFAFF'));
  out.push(pg(`<div style="display:flex;flex-direction:column;gap:14px">${ficha(e[4])}${ficha(e[5])}</div>`, 'Parte 7 · OAB 46 e 47'));
  return out;
}
function duvidas() {
  const item = ([q, r], i) => `<div style="display:grid;grid-template-columns:30px 1fr;gap:10px;padding:8px 0;border-top:${i && i !== 8 ? `1px solid ${COR.borda}` : 'none'}">
    <span style="${TIT};font-size:15px;color:${COR.lavanda}">${dois(i + 1)}</span>
    <div><div style="${F};font-size:11.6px;font-weight:700;line-height:1.35;color:${COR.tinta}">${rico(q)}</div>
    <div style="display:flex;gap:7px;margin-top:3px"><span style="flex:none;${F};font-size:8.5px;font-weight:800;letter-spacing:.1em;color:#fff;background:${DEG_H};padding:2px 6px;border-radius:5px;height:fit-content;margin-top:1px">R</span><span style="${F};font-size:11px;line-height:1.45;color:${COR.cinza}">${rico(r)}</span></div></div></div>`;
  const d = P.duvidas, k = 8;
  return [
    pg(`${parte(8, 'Dúvidas frequentes', 'com a decisão tomada pelos professores')}<div style="margin-top:8px">${d.slice(0, k).map((x, i) => item(x, i)).join('')}</div>`, 'Parte 8 · Dúvidas'),
    pg(`<div>${d.slice(k).map((x, i) => item(x, i + k)).join('')}</div>
      ${caixa('ouro', 'Na dúvida', `<span style="color:#fff">Volte à regra de ouro: honesto na análise, combativo no recurso. E pergunte no canal antes de enviar.</span>`, 16)}`, 'Parte 8 · Dúvidas', '#FBFAFF'),
  ];
}
function operacionais() {
  const bloco = ([t, q, linhas, nota], mt) => `<div style="margin-top:${mt}px;flex:none"><div style="display:flex;align-items:baseline;gap:10px"><span style="${TIT};font-size:17px;color:${COR.roxo}">${t}</span>${q ? chip(q) : ''}</div>
    ${seEntao(linhas, 10.8)}${nota ? `<p style="${F};font-size:10.4px;color:${COR.cinza};margin-top:5px">${rico(nota)}</p>` : ''}</div>`;
  const [pag, doc, com] = P.operacionais;
  const escada = ['E-mail institucional', 'Reforço do e-mail', 'WhatsApp', 'Coordenação'];
  return [
    pg(`${parte(9, 'Casos operacionais', 'se acontecer isto, faça aquilo')}
      ${cabSeEntao('SE…', 'ENTÃO…')}${bloco(pag, 4)}${bloco(doc, 16)}`, 'Parte 9 · Operacional'),
    pg(`${bloco(com, 0)}
      <div style="margin-top:18px;flex:none">${kick('Aluno sumiu? Suba um degrau por vez')}
      <div style="display:flex;gap:6px;margin-top:10px;align-items:flex-end">${escada.map((e, i) => `<div style="flex:1;height:${46 + i * 16}px;background:${i === 3 ? DEG_H : COR.lavandaClara};border-radius:12px;padding:9px 11px;display:flex;flex-direction:column;justify-content:flex-end;color:${i === 3 ? '#fff' : COR.tinta}"><span style="${TIT};font-size:15px;color:${i === 3 ? COR.lavanda : COR.roxo}">${i + 1}</span><span style="${F};font-size:10.5px;font-weight:700;line-height:1.2">${e}</span></div>`).join('')}</div></div>
      ${caixa('dica', 'Reembolso', rico(P.reembolso), 18)}
      ${caixa('atencao', 'Sempre', 'Um e-mail por aluno. Nunca enviar um e-mail coletivo com todos os alunos em cópia.', 12)}`, 'Parte 9 · Operacional', '#FBFAFF'),
  ];
}
function checklistPg() {
  const col = (titulo, itens, sub) => `<div style="border:1px solid ${COR.borda};border-radius:16px;overflow:hidden;background:#fff;display:flex;flex-direction:column">
    <div style="background:${DEGRADE};color:#fff;padding:12px 16px"><div style="${F};font-size:9px;font-weight:700;letter-spacing:.16em;color:${COR.lavanda}">${sub}</div><div style="${TIT};font-size:20px">${titulo}</div></div>
    <div style="padding:6px 16px 12px">${itens.map((t, i) => `<div style="display:flex;gap:10px;padding:6.5px 0;${i ? `border-top:1px dashed ${COR.borda}` : ''}">${caixinha()}<span style="${F};font-size:10.8px;line-height:1.42;color:${COR.tinta}">${rico(t)}</span></div>`).join('')}</div></div>`;
  return pg(`${parte(10, 'Checklist final', 'marque tudo antes de enviar')}
    <div style="display:grid;grid-template-columns:1fr 1.12fr;gap:14px;margin-top:14px;align-items:start">${col('Análise', P.checkAnalise, `${P.checkAnalise.length} ITENS`)}${col('Recurso', P.checkRecurso, `${P.checkRecurso.length} ITENS`)}</div>`, 'Parte 10 · Checklist', '#FBFAFF');
}
function fim() {
  return `<section class="pagina" style="background:${DEGRADE};color:#fff">
    ${arcos(W + 120, 560, 240, 9, 'rgba(201,184,255,.24)')}
    <div style="position:absolute;left:${M}px;right:${M}px;top:50%;transform:translateY(-58%);text-align:center">
      ${kick('Regra de ouro', COR.lavanda)}
      <div style="${TIT};font-size:56px;line-height:1.06;margin-top:16px">Honesto na análise.<br><span style="color:${COR.lavanda}">Combativo no recurso.</span></div>
      <span style="display:block;width:70px;height:5px;border-radius:3px;background:${COR.lavanda};margin:26px auto 0"></span>
    </div>
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:110px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:14px 18px">
      <div style="${F};font-size:9.5px;font-weight:700;letter-spacing:.16em;color:${COR.lavanda}">FONTES</div>
      <div style="${F};font-size:10.5px;line-height:1.5;color:#ECE8FF;margin-top:4px">${esc(P.fontes)}</div></div>
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:52px;display:flex;justify-content:space-between;${F};font-size:11px;font-weight:600"><span>Método VDE · Natália e Líbero</span><span>${PERFIS}</span></div>
  </section>`;
}

// ---------- montagem e render ----------
const pags = [capa(), comoUsar(), fluxo1(), fluxo2(), fluxo3(), analise1(), analise2(), analise3(), redacao2(), redacao3(), peca1(), peca2(), questoes(), ...exames(), ...duvidas(), ...operacionais(), checklistPg(), fim()];
const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet">
<style>@page{size:210mm 297mm;margin:0}*{box-sizing:border-box}body{margin:0;${F};-webkit-font-smoothing:antialiased;-webkit-print-color-adjust:exact;print-color-adjust:exact}
p{margin:0}.pagina{position:relative;width:${W}px;height:${H}px;overflow:hidden;break-after:page}.pagina:last-child{break-after:auto}</style></head><body>
${pags.join('\n')}
<script>document.fonts.ready.then(() => {
  // Cada página cresce até preencher o espaço (no máximo 32% maior; encolhe até 10% se passar).
  window.__avisos = [...document.querySelectorAll('.pagina')].flatMap((s, i) => {
    const c = s.querySelector('.cabe'); if (!c) return [];
    const f = c.firstElementChild, w = c.clientWidth, h = c.clientHeight;
    let z = Math.max(.9, Math.min(1.42, h / f.scrollHeight * .985));
    f.style.zoom = z; f.style.width = (w / z) + 'px';
    for (let k = 0; k < 20 && c.scrollHeight > h + 1 && z > .9; k++) { z -= .01; f.style.zoom = z; f.style.width = (w / z) + 'px'; }
    return ['página ' + (i + 1) + (c.scrollHeight > h + 1 ? ': passa ' + (c.scrollHeight - h) + ' px' : ': zoom ' + z.toFixed(2))];
  });
  window.__pronto = true; });</script></body></html>`;

const id = 'playbook-recursos';
fs.mkdirSync(path.join(root, 'build'), { recursive: true });
const htmlPath = path.join(root, 'build', `${id}.html`);
fs.writeFileSync(htmlPath, html);
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1080 / W });
await page.goto('file://' + htmlPath);
await page.waitForFunction(() => window.__pronto === true, null, { timeout: 30000 });
const avisos = await page.evaluate(() => window.__avisos);
const out = path.join(root, 'saida', id);
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const secoes = await page.$$('section.pagina');
for (let i = 0; i < secoes.length; i++) await secoes[i].screenshot({ path: path.join(out, `${i + 1}.png`) });
await page.pdf({ path: path.join(out, 'Playbook-de-Recursos-Constitucional.pdf'), width: '210mm', height: '297mm', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
await browser.close();
const ruim = avisos.filter(a => a.includes('passa'));
console.log(ruim.length ? '!' : '✓', `${secoes.length} páginas`);
avisos.forEach(a => console.log('   ', a));
if (ruim.length) process.exitCode = 1;
