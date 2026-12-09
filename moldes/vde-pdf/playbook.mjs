// "Playbook de Recursos · Direito Constitucional (OAB 2ª fase)": manual interno do time de recursos do VDE,
// em PDF A4 na identidade do Método VDE (degradê roxo → índigo, Poppins) com a didática dos materiais de concurso
// (linha do tempo, termômetro de viabilidade, certo × errado, fichas por exame, se → então, checklist).
// O conteúdo é interno e fica fora do git: privado/playbook-dados.mjs. Este arquivo só monta o layout.
// Uso (nuvem): CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node playbook.mjs
//   -> saida/playbook-recursos/Playbook-de-Recursos-Constitucional.pdf e 1.png … N.png
import { W, H, M, COR, DEGRADE, DEG_H, F, TIT, PERFIS, esc, lista, dois, rico, arcos, kick, quadro, chip,
  grad, VERDE, config, pg, parte, sec, txt, caixa, bullets, numerados, cards, linhaTempo, seEntao, cabSeEntao, caixinha, gerarPdf } from './playbook-comum.mjs';

const { P } = await import('./privado/playbook-dados.mjs');
config('Playbook de Recursos · Constitucional');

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
await gerarPdf(pags, 'playbook-recursos', 'Playbook-de-Recursos-Constitucional.pdf');
