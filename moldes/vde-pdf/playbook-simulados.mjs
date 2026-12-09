// "Playbook de Correção de Simulados · Direito Constitucional (OAB 2ª fase)": manual interno do time de correção
// do VDE, em PDF A4 na identidade do Método VDE, com as mesmas peças do Playbook de Recursos (playbook-comum.mjs)
// e quadros de decisão com selo (zera / não pontua / pontua / com alerta / corrige).
// O conteúdo é interno e fica fora do git: privado/simulados-dados.mjs. Este arquivo só monta o layout.
// Uso (nuvem): CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node playbook-simulados.mjs
//   -> saida/playbook-simulados/Playbook-de-Correcao-de-Simulados-Constitucional.pdf e 1.png … N.png
import { W, M, COR, DEGRADE, DEG_H, F, TIT, PERFIS, esc, dois, rico, arcos, kick, quadro,
  VERDE, config, pg, parte, sec, txt, caixa, bullets, numerados, cards, linhaTempo, seEntao, cabSeEntao, caixinha, gerarPdf } from './playbook-comum.mjs';

const { S } = await import('./privado/simulados-dados.mjs');
config('Playbook de Correção de Simulados · Constitucional', 'Método VDE · uso interno do time de correção');

// Selos das decisões.
const SELO = {
  zera: ['ZERA', COR.vermelho, '#fff'], nao: ['NÃO PONTUA', '#FFE3EA', COR.vermelho], pontua: ['PONTUA', VERDE, '#fff'],
  parcial: ['COM ALERTA', '#FFF1D6', '#A76A00'], corrige: ['CORRIGE + ORIENTA', COR.lavandaClara, COR.roxo],
};
const selo = k => { const [t, bg, c] = SELO[k]; return `<span style="display:inline-block;background:${bg};color:${c};${F};font-size:8.6px;font-weight:800;letter-spacing:.1em;padding:3px 7px;border-radius:6px;white-space:nowrap">${t}</span>`; };
const legenda = (ks = ['zera', 'nao', 'parcial', 'pontua', 'corrige']) => `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">${ks.map(selo).join('')}</div>`;
// Quadro de decisões: situação | selo | o que fazer.
const decisoes = (linhas, tam = 10.6) => `<div style="border:1px solid ${COR.borda};border-radius:12px;overflow:hidden;margin-top:10px;flex:none">${linhas.map(([s, k, d], i) => `<div style="display:grid;grid-template-columns:1fr 112px 1.15fr;gap:10px;align-items:center;padding:8px 13px;background:${i % 2 ? '#FBFAFF' : '#fff'};${i ? `border-top:1px solid ${COR.borda}` : ''}">
  <span style="${F};font-size:${tam}px;line-height:1.42;font-weight:600;color:${COR.tinta}">${rico(s)}</span><span style="text-align:center">${selo(k)}</span><span style="${F};font-size:${tam}px;line-height:1.42;color:${COR.cinza}">${d ? rico(d) : '—'}</span></div>`).join('')}</div>`;
const cabDec = () => `<div style="display:grid;grid-template-columns:1fr 112px 1.15fr;gap:10px;padding:0 13px;margin-top:10px;${F};font-size:9.5px;font-weight:800;letter-spacing:.14em;color:${COR.indigo}"><span>SITUAÇÃO</span><span style="text-align:center">DECISÃO</span><span>COMO FAZER</span></div>`;
const semTag = n => sec(n, '', 0);
const tituloSec = (t, mt = 20) => `<div style="${TIT};font-size:19px;color:${COR.tinta};margin-top:${mt}px;flex:none">${t}</div>`;

function capa() {
  return `<section class="pagina" style="background:${DEGRADE};color:#fff">
    ${arcos(W + 120, 640, 260, 9, 'rgba(201,184,255,.26)')}
    <div style="position:absolute;left:${M}px;top:64px;display:flex;align-items:center;gap:12px"><span style="width:34px;height:3px;border-radius:2px;background:#C9B8FF"></span>${kick('Método VDE', '#fff')}</div>
    <div style="position:absolute;left:${M}px;top:92px;${F};font-size:11px;font-weight:500;letter-spacing:.12em;color:#ECE8FF">TIME DE CORREÇÃO · USO INTERNO</div>
    <div style="position:absolute;left:${M}px;right:${M}px;top:130px;height:1px;background:rgba(255,255,255,.22)"></div>
    <div style="position:absolute;left:${M}px;right:${M + 40}px;top:250px">
      ${kick('Direito Constitucional · OAB 2ª fase', COR.lavanda)}
      <div style="${TIT};font-size:72px;line-height:.98;margin-top:16px">Playbook de<br><span style="color:${COR.lavanda}">Correção</span><br>de Simulados</div>
      <span style="display:block;width:70px;height:5px;border-radius:3px;background:${COR.lavanda};margin-top:26px"></span>
      <p style="${F};font-size:16px;line-height:1.5;color:#ECE8FF;margin:24px 0 0;max-width:500px">Como o trabalho funciona, como escrever a correção, o que pontua e o que não pontua, recursos dos alunos e o que cada turma ensinou.</p>
    </div>
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:150px;display:flex;gap:26px">
      ${[['06', 'turmas · OAB 42 a 47'], ['2.500', 'mensagens do canal'], ['12', 'partes + checklist']].map(([n, r]) => `<div style="flex:1;border-top:2px solid rgba(255,255,255,.3);padding-top:12px"><div style="${TIT};font-size:42px;line-height:1">${n}</div><div style="${F};font-size:10.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:${COR.lavanda};margin-top:6px">${r}</div></div>`).join('')}
    </div>
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:96px;height:1px;background:rgba(255,255,255,.22)"></div>
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:52px;display:flex;justify-content:space-between;align-items:baseline">
      <span style="${F};font-size:22px;font-weight:700">Natália e Líbero</span><span style="${F};font-size:11px;font-weight:500;color:#ECE8FF">Atualizado em ${S.data}</span></div>
  </section>`;
}

const PARTES = [
  ['Como usar', 'princípio e mapa'], ['Como funciona', 'papéis, calendário, meta'], ['A base', 'personalizar e revisar'], ['Escrever a correção', 'tom, itens, abas'],
  ['Critérios: peça', 'nomen iuris a pedidos'], ['Critérios: questões', 'sim/não e fundamentos'], ['Forma e envio', 'digitado, arquivos'], ['Recursos dos alunos', 'responder item a item'],
  ['Por turma', 'OAB 42 a OAB 47'], ['Dúvidas', '20 respostas adotadas'], ['Modelos', '9 mensagens prontas'], ['Checklist', 'antes de enviar'],
];
function comoUsar() {
  return pg(`${parte(1, 'Como usar este playbook')}
    ${txt(S.intro, 12)}
    ${caixa('ouro', 'Princípio que guia tudo', `<div style="${TIT};font-size:21px;line-height:1.22;color:#fff">${rico(S.principio[0], true).replace(/<b style="font-weight:700">/g, `<b style="font-weight:800;color:${COR.lavanda}">`)}</div><div style="color:#ECE8FF;margin-top:6px">${rico(S.principio[1], true)}</div>`, 16)}
    ${tituloSec('Como ler')}
    ${seEntao(S.comoLer, 11.2)}
    ${tituloSec('Mapa do playbook')}
    <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:7px;margin-top:12px">${PARTES.map(([t, d], i) => `<div style="background:${i === 0 ? DEG_H : COR.lavandaClara};border-radius:12px;padding:9px 9px 10px;color:${i === 0 ? '#fff' : COR.tinta}">
      <div style="${TIT};font-size:19px;line-height:1;color:${i === 0 ? COR.lavanda : COR.roxo}">${dois(i + 1)}</div>
      <div style="${F};font-size:10.2px;font-weight:700;line-height:1.2;margin-top:5px">${t}</div><div style="${F};font-size:8.8px;line-height:1.3;margin-top:3px;color:${i === 0 ? '#ECE8FF' : COR.cinza}">${d}</div></div>`).join('')}</div>`, 'Parte 1 · Como usar');
}

function funciona1() {
  return pg(`${parte(2, 'Como o trabalho funciona', 'quem faz o quê, quando e quanto')}
    ${sec('2.1', 'Papéis')}
    ${cards(S.papeis, 2, 10.8)}
    ${sec('2.2', 'Calendário-tipo de uma turma')}
    <p style="${F};font-size:10.8px;color:${COR.cinza};margin-top:6px">5 simulados com correção personalizada. Cada rodada:</p>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);margin-top:10px;border-radius:12px;overflow:hidden;flex:none">${S.calendario.map(([d, t], i) => `<div style="background:${[COR.roxo, COR.meio, '#22289E', COR.indigo][i]};color:#fff;padding:11px 12px"><div style="${F};font-size:9px;font-weight:800;letter-spacing:.14em;color:${COR.lavanda}">PASSO ${i + 1}</div><div style="${TIT};font-size:15px;line-height:1.15;margin-top:3px">${d}</div><div style="${F};font-size:10.5px;color:#ECE8FF;margin-top:3px">${t}</div></div>`).join('')}</div>
    ${caixa('dica', 'Atenção', rico(S.calNota), 12)}`, 'Parte 2 · Como funciona');
}
function funciona2() {
  const barras = [10, 20, 30, 40, 50];
  return pg(`${sec('2.3', 'Fluxo de cada simulado', 0)}
    ${linhaTempo(S.fluxo, 11)}
    ${sec('2.4', 'Meta diária (inegociável)')}
    <div style="display:grid;grid-template-columns:250px 1fr;gap:18px;margin-top:12px;align-items:center;flex:none">
      <div style="background:${COR.lavandaClara};border-radius:14px;padding:14px 16px">
        <div style="${F};font-size:9.5px;font-weight:800;letter-spacing:.14em;color:${COR.roxo}">MÍNIMO 10 POR DIA · SALDO ACUMULADO</div>
        <div style="display:flex;gap:8px;align-items:flex-end;height:96px;margin-top:10px">${barras.map((b, i) => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px"><span style="${F};font-size:10px;font-weight:800;color:${COR.roxo}">${b}</span><span style="width:100%;height:${b * 1.4}px;border-radius:6px 6px 2px 2px;background:${DEG_H};opacity:${.5 + i * .12}"></span></div>`).join('')}</div>
        <div style="display:flex;gap:8px;margin-top:5px">${['seg', 'ter', 'qua', 'qui', 'sex'].map(d => `<span style="flex:1;text-align:center;${F};font-size:9px;color:${COR.cinza}">${d}</span>`).join('')}</div>
      </div>
      <div>${bullets(S.meta, 10.8)}</div>
    </div>
    ${sec('2.5', 'Comunicação')}
    ${caixa('ouro', 'Na dúvida, pergunte antes de enviar a correção', `<span style="${TIT};font-size:17px;color:#fff">"A gente prefere mil mensagens a uma correção errada."</span>`, 12)}
    ${bullets(S.comunicacao, 10.8)}`, 'Parte 2 · Como funciona', '#FBFAFF');
}
function base() {
  return pg(`${parte(3, 'A base de correção', 'o ponto de partida de toda correção')}
    ${cards(S.base, 2, 10.6)}
    ${caixa('dica', 'Mudança para as próximas turmas', rico(S.baseMudanca), 14)}`, 'Parte 3 · A base');
}
function escrever1() {
  return pg(`${parte(4, 'Como escrever a correção', 'personalizar e humanizar')}
    ${sec('4.1', 'Tom')}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:10px">${S.tom.map(([t, d]) => `<div style="background:${COR.lavandaClara};border-radius:12px;padding:10px 13px"><div style="${F};font-size:11.5px;font-weight:700;line-height:1.3;color:${COR.roxo}">${rico(t)}</div><div style="${F};font-size:10.5px;line-height:1.45;color:${COR.tinta};margin-top:4px">${rico(d)}</div></div>`).join('')}</div>
    ${caixa('atencao', 'Cuidados', bullets(S.tomNao, 10.8, 4).replace('margin-top:8px', 'margin-top:2px'), 12)}
    ${sec('4.2', 'Conteúdo de cada item')}
    ${bullets(S.item, 10.8)}`, 'Parte 4 · Correção');
}
function escrever2() {
  return pg(`${sec('4.3', 'Padrão de formatação na plataforma', 0)}
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-top:12px">${S.formato.map((f, i) => `<div style="background:${i === 0 || i === 7 ? DEG_H : COR.lavandaClara};color:${i === 0 || i === 7 ? '#fff' : COR.tinta};border-radius:12px;padding:10px 11px;min-height:74px"><div style="${TIT};font-size:17px;color:${i === 0 || i === 7 ? COR.lavanda : COR.roxo}">${i + 1}</div><div style="${F};font-size:10.4px;font-weight:600;line-height:1.3;margin-top:3px">${esc(f)}</div></div>`).join('')}</div>
    ${sec('4.4', 'Onde vai cada feedback (plataforma nova, OAB 47)')}
    <div style="margin-top:12px;border:1px solid ${COR.borda};border-radius:14px;overflow:hidden;background:#fff;flex:none">
      <div style="display:flex;background:${COR.lavandaClara};border-bottom:1px solid ${COR.borda}">${S.abas.map(([t], i) => `<div style="flex:1;padding:9px 12px;${F};font-size:10.5px;font-weight:800;color:${i === 0 ? '#fff' : COR.roxo};background:${i === 0 ? DEG_H : 'transparent'};${i ? `border-left:1px solid ${COR.borda}` : ''}">${esc(t)}</div>`).join('')}</div>
      <div style="display:flex">${S.abas.map(([, d], i) => `<div style="flex:1;padding:10px 12px;${F};font-size:10.4px;line-height:1.45;color:${COR.tinta};${i ? `border-left:1px solid ${COR.borda}` : ''}">${rico(d)}</div>`).join('')}</div></div>
    <p style="${F};font-size:10.2px;color:${COR.cinza};margin-top:6px">${esc(S.abasNota)}</p>
    ${sec('4.5', 'O feedback geral: tópicos fixos')}
    <p style="${F};font-size:10.8px;color:${COR.cinza};margin-top:6px">Sempre preencha todos, mesmo quando não há problema:</p>
    <div style="display:flex;flex-direction:column;gap:6px;margin-top:8px">${S.topicos.map(t => `<div style="display:flex;gap:10px;align-items:center;border:1px solid ${COR.borda};border-radius:10px;padding:7px 12px;background:#fff">${caixinha()}<span style="${F};font-size:11px;font-weight:600;color:${COR.tinta}">${esc(t)}</span></div>`).join('')}</div>
    ${sec('4.6', 'Segurança do trabalho')}
    ${bullets(S.seguranca, 10.8)}`, 'Parte 4 · Correção', '#FBFAFF');
}

function peca1() {
  return pg(`${parte(5, 'Critérios: peça', 'o que pontua e o que não pontua')}
    ${caixa('ouro', 'Regra-mãe', `<div style="${TIT};font-size:17px;line-height:1.25;color:#fff">${rico(S.regraMae[0], true)}</div><div style="color:#ECE8FF;margin-top:5px">${rico(S.regraMae[1], true)}</div>`, 14)}
    ${sec('5.1', 'Identificação da peça (nomen iuris)')}
    ${legenda()}
    ${cabDec()}${decisoes(S.nomen, 10.2)}`, 'Parte 5 · Peça');
}
function peca2() {
  return pg(`${sec('5.2', 'Endereçamento e qualificação', 0)}
    ${cabDec()}${decisoes(S.enderecamento, 10.4)}
    ${sec('5.3', 'Legitimidade')}
    ${bullets(S.legitimidade, 10.8)}`, 'Parte 5 · Peça', '#FBFAFF');
}
function peca3() {
  return pg(`${sec('5.4', 'Fundamentos jurídicos', 0)}
    ${cabDec()}${decisoes(S.fundamentos, 10.4)}
    ${sec('5.5', 'Tutela de urgência / cautelar')}
    ${caixa('atencao', 'Onde os alunos mais erram', bullets(S.tutela, 10.8, 4).replace('margin-top:8px', 'margin-top:2px'), 10)}
    ${sec('5.6', 'Pedidos e fechamento')}
    ${decisoes(S.pedidos, 10.4)}`, 'Parte 5 · Peça');
}
function questoes() {
  return pg(`${parte(6, 'Critérios: questões', 'sim/não, tese e fundamento')}
    ${cabDec()}${decisoes(S.questoes, 10)}
    <div style="margin-top:12px;flex:none">${kick('Erros de conteúdo que mais se repetiram', COR.vermelho)}
    <div style="display:flex;gap:6px;margin-top:8px">${S.errosQ.map((e, i) => `<div style="flex:1;background:#FFF1F4;border:1px solid #F8C9D4;border-radius:10px;padding:8px 9px"><div style="${TIT};font-size:15px;color:${COR.vermelho}">${i + 1}</div><div style="${F};font-size:9.6px;font-weight:600;line-height:1.3;color:${COR.tinta};margin-top:2px">${esc(e)}</div></div>`).join('')}</div></div>`, 'Parte 6 · Questões', '#FBFAFF');
}
function forma1() {
  return pg(`${parte(7, 'Forma e envio', 'condições de realização e arquivos')}
    ${sec('7.1', 'Condições de realização')}
    ${cabDec()}${decisoes(S.condicoes, 10.3)}`, 'Parte 7 · Forma e envio');
}
function forma2() {
  return pg(`${sec('7.2', 'Arquivos e envio', 0)}
    ${cabSeEntao('SE…', 'ENTÃO…')}${seEntao(S.arquivos, 10.6)}`, 'Parte 7 · Forma e envio', '#FBFAFF');
}
function recursos() {
  return pg(`${parte(8, 'Recursos dos alunos', 'contra a correção, na plataforma')}
    ${txt(S.recursosIntro, 11.6)}
    ${cards(S.recursos, 2, 10.6)}`, 'Parte 8 · Recursos');
}
function ficha(t) {
  return `<div style="border:1px solid ${COR.borda};border-radius:16px;overflow:hidden;background:#fff;flex:none">
    <div style="background:${DEGRADE};color:#fff;display:flex;align-items:center;gap:16px;padding:11px 18px">
      <div style="${TIT};font-size:42px;line-height:.9;color:transparent;-webkit-text-stroke:1.4px ${COR.lavanda}">${t.n}</div>
      <div><div style="${F};font-size:9.5px;font-weight:700;letter-spacing:.18em;color:${COR.lavanda}">TURMA</div><div style="${TIT};font-size:21px;line-height:1.1">OAB ${t.n}</div></div>
      <span style="margin-left:auto;border:1.5px solid ${COR.lavanda};color:${COR.lavanda};${F};font-size:9px;font-weight:800;letter-spacing:.14em;padding:4px 9px;border-radius:6px">${esc(t.quando.toUpperCase())}</span>
    </div>
    <div style="padding:5px 18px 9px">${t.linhas.map(([r, x], i) => `<div style="display:grid;grid-template-columns:122px 1fr;gap:12px;padding:6px 0;${i ? `border-top:1px dashed ${COR.borda}` : ''}">
      <span style="${F};font-size:9.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:${COR.indigo};padding-top:2px">${esc(r)}</span><span style="${F};font-size:10.6px;line-height:1.48;color:${COR.tinta}">${rico(x)}</span></div>`).join('')}</div></div>`;
}
function turmas() {
  const t = S.turmas;
  return [
    pg(`${parte(9, 'Por turma', 'o que cada turma ensinou')}
      <p style="${F};font-size:10.4px;color:${COR.cinza};margin-top:8px">${esc(S.turmasNota)}</p>
      <div style="display:flex;flex-direction:column;gap:12px;margin-top:10px">${ficha(t[0])}${ficha(t[1])}</div>`, 'Parte 9 · OAB 42 e 43'),
    pg(`<div style="display:flex;flex-direction:column;gap:14px">${ficha(t[2])}${ficha(t[3])}</div>`, 'Parte 9 · OAB 44 e 45', '#FBFAFF'),
    pg(`<div style="display:flex;flex-direction:column;gap:14px">${ficha(t[4])}${ficha(t[5])}</div>
      ${caixa('ouro', 'Para a próxima turma', `<span style="color:#fff">Base antes do gabarito, pontuação mais simples e na ordem da peça, prazos que deixem tempo para corrigir com qualidade.</span>`, 16)}`, 'Parte 9 · OAB 46 e 47'),
  ];
}
function duvidas() {
  const k = 10;
  const item = ([q, r], i) => `<div style="display:grid;grid-template-columns:30px 1fr;gap:10px;padding:7px 0;border-top:${i && i !== k ? `1px solid ${COR.borda}` : 'none'}">
    <span style="${TIT};font-size:15px;color:${COR.lavanda}">${dois(i + 1)}</span>
    <div><div style="${F};font-size:11.4px;font-weight:700;line-height:1.35;color:${COR.tinta}">${rico(q)}</div>
    <div style="display:flex;gap:7px;margin-top:3px"><span style="flex:none;${F};font-size:8.5px;font-weight:800;letter-spacing:.1em;color:#fff;background:${DEG_H};padding:2px 6px;border-radius:5px;height:fit-content;margin-top:1px">R</span><span style="${F};font-size:10.8px;line-height:1.45;color:${COR.cinza}">${rico(r)}</span></div></div></div>`;
  const d = S.duvidas;
  return [
    pg(`${parte(10, 'Principais dúvidas', 'com a resposta adotada')}<div style="margin-top:8px">${d.slice(0, k).map((x, i) => item(x, i)).join('')}</div>`, 'Parte 10 · Dúvidas'),
    pg(`<div>${d.slice(k).map((x, i) => item(x, i + k)).join('')}</div>`, 'Parte 10 · Dúvidas', '#FBFAFF'),
  ];
}
function modelos() {
  const balao = ([t, m]) => `<div style="flex:none"><div style="${F};font-size:9.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${COR.indigo};margin:0 0 5px 4px">${esc(t)}</div>
    <div style="background:${COR.lavandaClara};border:1px solid ${COR.borda};border-radius:16px 16px 16px 4px;padding:11px 15px;${F};font-size:10.8px;line-height:1.5;color:${COR.tinta}">${rico(m)}</div></div>`;
  const m = S.modelos;
  return [
    pg(`${parte(11, 'Modelos de mensagem', 'adapte ao seu estilo · os completos ficam na base do Drive')}
      <div style="display:flex;flex-direction:column;gap:12px;margin-top:14px">${m.slice(0, 4).map(balao).join('')}</div>`, 'Parte 11 · Modelos'),
    pg(`<div style="display:flex;flex-direction:column;gap:12px">${m.slice(4).map(balao).join('')}</div>
      <div style="margin-top:16px;flex:none">${kick('Orientações na base (sugestão da equipe)')}
      <p style="${F};font-size:10.6px;color:${COR.cinza};margin-top:5px">Alguns corretores incluíram no início da base um bloco "Orientações importantes para o simulado":</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 14px;margin-top:8px">${S.orientacoes.map((o, i) => `<div style="display:flex;gap:8px;align-items:flex-start">${quadro(i + 1, 20)}<span style="${F};font-size:10.6px;line-height:1.4;color:${COR.tinta};padding-top:2px">${esc(o)}</span></div>`).join('')}</div></div>`, 'Parte 11 · Modelos', '#FBFAFF'),
  ];
}
function checklist() {
  return pg(`${parte(12, 'Checklist', 'antes de enviar a correção')}
    <div style="border:1px solid ${COR.borda};border-radius:16px;background:#fff;padding:6px 20px 10px;margin-top:14px">${S.checklist.map((t, i) => `<div style="display:flex;gap:12px;align-items:flex-start;padding:8px 0;${i ? `border-top:1px dashed ${COR.borda}` : ''}">${caixinha()}<span style="${F};font-size:11.4px;line-height:1.45;color:${COR.tinta}">${rico(t)}</span></div>`).join('')}</div>`, 'Parte 12 · Checklist', '#FBFAFF');
}
function fim() {
  return `<section class="pagina" style="background:${DEGRADE};color:#fff">
    ${arcos(W + 120, 560, 240, 9, 'rgba(201,184,255,.24)')}
    <div style="position:absolute;left:${M}px;right:${M}px;top:50%;transform:translateY(-58%);text-align:center">
      ${kick('Princípio que guia tudo', COR.lavanda)}
      <div style="${TIT};font-size:50px;line-height:1.08;margin-top:16px">Rigor da FGV.<br><span style="color:${COR.lavanda}">Cuidado de mentor.</span></div>
      <span style="display:block;width:70px;height:5px;border-radius:3px;background:${COR.lavanda};margin:26px auto 0"></span>
    </div>
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:110px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:14px 18px">
      <div style="${F};font-size:9.5px;font-weight:700;letter-spacing:.16em;color:${COR.lavanda}">FONTES</div>
      <div style="${F};font-size:10.5px;line-height:1.5;color:#ECE8FF;margin-top:4px">${esc(S.fontes)}</div></div>
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:52px;display:flex;justify-content:space-between;${F};font-size:11px;font-weight:600"><span>Método VDE · Natália e Líbero</span><span>${PERFIS}</span></div>
  </section>`;
}

const pags = [capa(), comoUsar(), funciona1(), funciona2(), base(), escrever1(), escrever2(), peca1(), peca2(), peca3(), questoes(), forma1(), forma2(), recursos(), ...turmas(), ...duvidas(), ...modelos(), checklist(), fim()];
await gerarPdf(pags, 'playbook-simulados', 'Playbook-de-Correcao-de-Simulados-Constitucional.pdf');
