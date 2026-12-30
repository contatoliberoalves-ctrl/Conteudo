// Conta: entrar, criar, recuperar senha, perfil, avisos e sincronização com o Supabase (tabelas vereda_*, em supabase/).
// Aberto dentro do Claude a página não alcança a internet: ali os dados ficam na conta do Claude e estas telas servem de prévia.
import { $, $$, esc, ico, aviso } from './base.js';
import { itens, lista, recebe, ligaGravador, desligaGravador, limpaTudo, esvazia, pendentes, ligaClaude } from './estado.js';
const API = 'https://loqepvclohxogkvvnggs.supabase.co', CHAVE = 'sb_publishable_3sOdvpo5HsZzQWEj92fPtQ_jSvjZatz'; // chave publicável: quem protege os dados são as regras do banco
const KS = 'vereda:sessao', KD = 'vereda:dono', KN = 'vereda:nova';
const le = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, poe = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { } };
export const previa = !!self.claude?.use;
let ses = previa ? null : le(KS), perfil = null, erroP = '', desde = '1970-01-01', avisos = [], renova = null;
export const eu = () => perfil;
const TXT = { confere: 'O e-mail não confere.',  sem_sessao: 'Confirme o seu e-mail e entre de novo.', cadastro_fechado: 'O cadastro está fechado no momento. Se você tem um código de turma, escreva-o aqui.', codigo_invalido: 'Esse código de turma não existe ou não está mais ativo.', falta_aceite: 'Marque que você concorda para continuar.', sem_permissao: 'Você não tem permissão para isso.', nome_curto: 'Escreva o seu nome.', comentarios_fechados: 'Os comentários estão fechados no momento.', comentario_vazio: 'Escreva o comentário antes de enviar.', comentario_longo: 'O comentário passa de 1000 letras.', muitos_comentarios: 'Você já enviou 10 comentários hoje. Volte amanhã.', dia_ocupado: 'Já existe uma mensagem sua nesse dia.', passagem: 'Não entendi a passagem. Escreva como João 4.13-14.', invalid_credentials: 'E-mail ou senha não conferem.', email_not_confirmed: 'Falta confirmar o e-mail. Procure a nossa mensagem na caixa de entrada ou no spam.', user_already_exists: 'Já existe uma conta com esse e-mail. Entre com a senha dela.', weak_password: 'Essa senha é fraca. Use 8 caracteres ou mais.', same_password: 'A senha nova precisa ser diferente da atual.', over_email_send_rate_limit: 'Muitos e-mails em pouco tempo. Espere alguns minutos e tente de novo.', over_request_rate_limit: 'Muitas tentativas. Espere um minuto e tente de novo.', email_address_invalid: 'Esse e-mail não parece certo.', email_invalido: 'Esse e-mail não parece certo.', voce_mesmo: 'Você não pode tirar o próprio acesso.', rede: 'Sem conexão com o servidor. Confira a internet e tente de novo.' };
export const msg = e => TXT[e.cod] || 'Não deu certo agora. Tente de novo daqui a pouco.';
class Erro extends Error { constructor(cod, st) { super(cod); this.cod = cod; this.st = st; } }
async function pede(cam, { metodo = 'POST', corpo, livre, cab = {} } = {}) {
  if (!livre) await valida(); let r; try { r = await fetch(API + cam, { method: metodo, headers: { apikey: CHAVE, 'Content-Type': 'application/json', ...(ses && !livre ? { Authorization: 'Bearer ' + ses.access_token } : {}), ...cab }, body: corpo === undefined ? undefined : JSON.stringify(corpo) }); } catch { throw new Erro('rede'); }
  const t = await r.text(); let j = null; try { j = t ? JSON.parse(t) : null; } catch { }
  if (!r.ok) throw new Erro(j?.error_code || (j?.code === 'P0001' && j.message) || (/already registered/i.test(j?.msg || '') ? 'user_already_exists' : j?.message || j?.msg || 'erro'), r.status); return j;
}
const guarda = s => { ses = s ? { access_token: s.access_token, refresh_token: s.refresh_token, expira: Date.now() + (s.expires_in || 3600) * 1000 } : null; poe(KS, ses); };
async function valida() {
  if (!ses) throw new Erro('sem_sessao', 401); if (ses.expira - Date.now() > 6e4) return; const s2 = le(KS); if (s2 && s2.expira > ses.expira) { ses = s2; if (ses.expira - Date.now() > 6e4) return; }
  renova ??= pede('/auth/v1/token?grant_type=refresh_token', { corpo: { refresh_token: ses.refresh_token }, livre: 1 }).then(guarda).catch(e => { if (e.st === 400 || e.st === 401 || e.st === 403) { guarda(null); perfil = null; desligaGravador(); pinta(); } throw e; }).finally(() => renova = null); await renova;
}
export const rpc = (n, corpo = {}) => pede('/rest/v1/rpc/' + n, { corpo });
export const tabela = q => pede('/rest/v1/' + q, { metodo: 'GET' });
// leitura pública: com sessão vai como a pessoa, sem sessão vai como visitante
export const publico = q => ses ? tabela(q) : pede('/rest/v1/' + q, { metodo: 'GET', livre: 1 });
const volta = () => encodeURIComponent(location.origin + location.pathname);

export const pedeSenhaPara = e => pede('/auth/v1/recover?redirect_to=' + volta(), { corpo: { email: e }, livre: 1 });

// ---------- entrada na página
export async function ligaConta() {
  pinta(); if (previa) return ligaClaude(); if (!ses) return;
  try { await abre(); } catch (e) { erroP = e.cod; if (e.cod !== 'rede') pinta(); }
}
// links de confirmação e de senha chegam com a sessão depois do #
export function chegada() {
  const h = new URLSearchParams(location.hash.slice(1)); if (h.get('error_code')) { history.replaceState(null, '', '#conta'); setTimeout(() => aviso('Esse link venceu. Peça outro.'), 600); return; }
  if (!h.get('access_token') || previa) return; guarda({ access_token: h.get('access_token'), refresh_token: h.get('refresh_token'), expires_in: +h.get('expires_in') }); history.replaceState(null, '', h.get('type') === 'recovery' ? '#conta-senha' : '#conta');
}
async function abre(dados = {}) {
  const n = le(KN) || {}, p = await rpc('vereda_entrar', { p_nome: dados.nome || n.nome || null, p_codigo: dados.codigo ?? n.codigo ?? null, p_aceite: !!(dados.aceite || n.aceite) }); poe(KN, null); perfil = p; erroP = '';
  if (p.status !== 'ativo') { pinta(); return p; }
  if (le(KD) && le(KD) !== p.id) limpaTudo(); poe(KD, p.id); await puxa(true); avisos = await carregaAvisos().catch(() => []); pinta(); dispatchEvent(new Event('conta')); return p;
}
async function puxa(tudo) {
  if (tudo) desde = '1970-01-01'; const la = {}, inicio = desde; let de = 0, L;
  do { L = await tabela(`vereda_itens?select=dados,srv&srv=gt.${encodeURIComponent(inicio)}&order=srv.asc,id.asc&limit=1000&offset=${de}`); recebe(L.map(x => x.dados)); L.forEach(x => { la[x.dados.id] = x.dados.upd || 0; if (x.srv > desde) desde = x.srv; }); de += L.length; } while (L.length === 1000);
  if (tudo) ligaGravador((X, at) => rpc('vereda_salvar', { p_itens: X, p_leituras: at.leituras, p_marcas: at.marcas, p_minutos: at.minutos }), la);
}
addEventListener('visibilitychange', () => { if (!document.hidden && perfil?.status === 'ativo') puxa().catch(() => { }); });
async function sai() { await esvazia(); if (pendentes()) return aviso('Há anotações que ainda não subiram. Confira a internet e tente de novo.'); const t = ses?.access_token; desligaGravador(); if (t) fetch(API + '/auth/v1/logout?scope=local', { method: 'POST', headers: { apikey: CHAVE, Authorization: 'Bearer ' + t } }).catch(() => { }); guarda(null); perfil = null; avisos = []; poe(KD, null); limpaTudo(); pinta(); location.hash = 'inicio'; aviso('Você saiu'); }

// ---------- avisos da administração
const carregaAvisos = async () => { const [A, Q] = await Promise.all([tabela('vereda_avisos?select=id,titulo,texto,link,inicio,fim,ativo,turma_id&order=inicio.desc&limit=20'), tabela(`vereda_avisos_lidos?select=aviso_id&user_id=eq.${perfil.id}`)]), S = new Set(Q.map(x => x.aviso_id)), g = Date.now(); return A.filter(a => !S.has(a.id) && a.ativo && +new Date(a.inicio) <= g && (!a.fim || +new Date(a.fim) > g) && (!a.turma_id || a.turma_id === perfil.turma_id)); };
export function avisosNaTela(el) {
  if (!el) return; el.innerHTML = avisos.slice(0, 2).map(a => `<article class="avz"><div><b>${esc(a.titulo)}</b>${a.texto ? `<p>${esc(a.texto)}</p>` : ''}${a.link ? `<a href="${esc(a.link)}"${a.link[0] === '#' ? '' : ' target="_blank" rel="noopener"'}>Abrir</a>` : ''}</div><button type="button" class="bi" data-av="${a.id}" aria-label="Fechar aviso">${ico('x')}</button></article>`).join('');
  $$('[data-av]', el).forEach(b => b.onclick = () => { const id = b.dataset.av; avisos = avisos.filter(a => a.id !== id); rpc('vereda_li_aviso', { p_id: id }).catch(() => { }); avisosNaTela(el); });
}
addEventListener('conta', () => avisosNaTela($('.avs')));

// ---------- botão da barra
const iniciais = n => n.trim().split(/\s+/).filter((_, i, a) => !i || i === a.length - 1).map(x => x[0]).join('').toUpperCase();
function pinta() { const b = $('#eu'); if (!b) return; b.innerHTML = perfil ? `<i>${esc(iniciais(perfil.nome))}</i><span>${esc(perfil.nome.split(' ')[0])}</span>` : `${ico('pessoa')}<span>${previa ? 'Conta' : 'Entrar'}</span>`; b.setAttribute('aria-label', perfil ? 'Minha conta' : 'Entrar ou criar conta'); const a = $('#nav [data-v=admin]'); if (a) a.hidden = !(previa || perfil?.admin); dispatchEvent(new Event('resize')); if (document.body.dataset.vista === 'conta' && raiz?.isConnected && !raiz.contains(document.activeElement)) telaConta(raiz, sub); }

// ---------- telas
let raiz = null, sub = '';
const campo = (id, r, tipo, extra = '') => `<label for="${id}">${r}<input id="${id}" name="${id}" type="${tipo}" ${extra}></label>`;
const senha = (id, r, ac) => `<label for="${id}">${r}<span class="cs"><input id="${id}" name="${id}" type="password" autocomplete="${ac}" minlength="${ac === 'new-password' ? 8 : 1}" required><button type="button" class="bi" data-olho="${id}" aria-label="Mostrar a senha">${ico('olho')}</button></span></label>`;
const moldura = h => `<div class="ent"><div class="ent-f"><img src="fotos/galileia.webp" alt=""><div><h2>A sua Bíblia de estudo, com tudo o que você escreveu nela</h2><ul><li>Grifos, notas e esboços em qualquer aparelho</li><li>Planos de leitura e progresso guardados</li><li>Só você lê o que escreve</li></ul></div></div><div class="ent-c">${h}</div></div>`;
const aceite = `<label class="ck"><input type="checkbox" id="cAc" required><span>Li e concordo com o <a href="#privacidade">uso dos meus dados</a>.</span></label>`;
export function telaConta(r, s = '') {
  raiz = r; sub = s; const erro = t => { const e = $('.ent-e', r) || $('.pf-e', r); if (e) { e.textContent = t; e.hidden = !t; } };
  const envia = (f, faz) => f.onsubmit = async e => { e.preventDefault(); if (previa) return erro('Aqui é uma prévia. O cadastro funciona no endereço próprio do app.'); const b = $('[type=submit]', f); erro(''); b.disabled = true; f.setAttribute('aria-busy', true); try { await faz(); } catch (x) { erro(msg(x)); } b.disabled = false; f.removeAttribute('aria-busy'); };
  const olhos = () => $$('[data-olho]', r).forEach(b => b.onclick = () => { const i = $('#' + b.dataset.olho, r); i.type = i.type === 'password' ? 'text' : 'password'; b.setAttribute('aria-pressed', i.type === 'text'); });
  if (previa && !s) { const g = { lidos: lista('l').reduce((n, x) => n + x.caps.length, 0), m: lista('m').length, n: lista('n').length }; r.innerHTML = `<div class="pf"><header class="tl-h"><div><h1>Sua conta</h1><p>Aqui dentro, tudo o que você marca fica guardado na sua conta do Claude, e só você vê.</p></div></header><dl class="nums"><div><dd>${g.lidos}</dd><dt>capítulos lidos</dt></div><div><dd>${g.m}</dd><dt>grifos</dt></div><div><dd>${g.n}</dd><dt>notas</dt></div></dl><p class="pf-ps"><button type="button" class="btn-c" data-passeio>Rever o passeio pelo app</button></p><section class="pf-pv"><h2>Prévia do acesso dos alunos</h2><p>No endereço próprio do app, cada pessoa cria a conta dela e você acompanha pelo painel. Esta página não alcança o servidor de contas, então o painel aqui usa pessoas inventadas.</p><p><a class="btn" href="#admin">Ver o painel de administração</a><a class="btn-c" href="#conta-criar">Ver a tela de cadastro</a><a class="btn-c" href="#conta-entrar">Ver a tela de entrada</a></p></section></div>`; return; }
  if (s === 'senha' && ses) { r.innerHTML = moldura(`<h1>Senha nova</h1><form>${senha('cS', 'Escolha uma senha', 'new-password')}<p class="ent-e" role="alert" hidden></p><button class="btn" type="submit">Guardar a senha</button></form>`); olhos(); envia($('form', r), async () => { await pede('/auth/v1/user', { metodo: 'PUT', corpo: { password: $('#cS', r).value } }); aviso('Senha trocada'); await abre().catch(() => { }); location.hash = 'conta'; }); return; }
  if (perfil?.status === 'bloqueado') { r.innerHTML = moldura(`<h1>Acesso suspenso</h1><p>Esta conta está suspensa pela administração. Seus dados continuam guardados.</p><p><button type="button" class="btn-c" id="cSai">Sair desta conta</button></p>`); $('#cSai', r).onclick = sai; return; }
  if (perfil) return telaPerfil(r, erro, envia);
  if (ses && ['falta_aceite', 'cadastro_fechado', 'codigo_invalido'].includes(erroP)) { // já tem conta em outra plataforma do mesmo projeto
    r.innerHTML = moldura(`<h1>Falta pouco</h1><p>Sua conta já existe. Só falta ativar a Vereda nela.</p><form>${campo('cN', 'Nome', 'text', 'autocomplete="name" required minlength="2" maxlength="80"')}${campo('cT', 'Código da turma, se tiver', 'text', 'autocomplete="off" maxlength="12"')}${aceite}<p class="ent-e" role="alert" ${erroP === 'falta_aceite' ? 'hidden' : ''}>${TXT[erroP]}</p><button class="btn" type="submit">Ativar</button></form><p class="ent-o"><button type="button" class="lk" id="cSai">Usar outra conta</button></p>`);
    $('#cSai', r).onclick = () => { guarda(null); erroP = ''; telaConta(r, 'entrar'); pinta(); }; envia($('form', r), async () => { const p = await abre({ nome: $('#cN', r).value, codigo: $('#cT', r).value, aceite: true }); aviso('Tudo pronto, ' + p.nome.split(' ')[0]); location.hash = 'inicio'; }); return; }
  if (ses && !erroP) { r.innerHTML = '<p class="carrega">Abrindo a sua conta…</p>'; return; }
  if (ses && erroP === 'rede') { r.innerHTML = moldura(`<h1>Sem conexão</h1><p>${TXT.rede} O que você marcar continua guardado neste aparelho.</p><p><button type="button" class="btn" id="cRe">Tentar de novo</button></p>`); $('#cRe', r).onclick = async () => { await ligaConta(); telaConta(r, s); }; return; }
  if (s === 'criar') {
    r.innerHTML = moldura(`<h1>Criar conta</h1><p>É grátis e leva um minuto.</p><form>${campo('cN', 'Nome', 'text', 'autocomplete="name" required minlength="2" maxlength="80"')}${campo('cE', 'E-mail', 'email', 'autocomplete="email" required')}${senha('cS', 'Senha, com 8 caracteres ou mais', 'new-password')}${campo('cT', 'Código da turma, se tiver', 'text', 'autocomplete="off" maxlength="12"')}${aceite}<p class="ent-e" role="alert" hidden></p><button class="btn" type="submit">Criar conta</button></form><p class="ent-o">Já tem conta? <a href="#conta-entrar">Entrar</a></p>`); olhos();
    envia($('form', r), async () => { const e = $('#cE', r).value.trim(), nome = $('#cN', r).value.trim(); poe(KN, { nome, codigo: $('#cT', r).value.trim(), aceite: true }); const j = await pede('/auth/v1/signup?redirect_to=' + volta(), { corpo: { email: e, password: $('#cS', r).value, data: { nome, name: nome, app: 'vereda' } }, livre: 1 }); if (j?.access_token) { guarda(j); await abre(); location.hash = 'inicio'; return; } if (j?.identities && !j.identities.length) throw new Erro('user_already_exists');
      r.innerHTML = moldura(`<h1>Confirme o seu e-mail</h1><p>Mandamos uma mensagem para <b>${esc(e)}</b>. Abra o link dela para ativar a conta. Se não chegar em alguns minutos, olhe o spam.</p><p><a class="btn" href="#conta-entrar">Já confirmei, entrar</a></p>`); }); return; }
  if (s === 'esqueci') {
    r.innerHTML = moldura(`<h1>Recuperar a senha</h1><p>Mandamos um link para você escolher outra.</p><form>${campo('cE', 'E-mail', 'email', 'autocomplete="email" required')}<p class="ent-e" role="alert" hidden></p><button class="btn" type="submit">Mandar o link</button></form><p class="ent-o"><a href="#conta-entrar">Voltar</a></p>`);
    envia($('form', r), async () => { await pede('/auth/v1/recover?redirect_to=' + volta(), { corpo: { email: $('#cE', r).value.trim() }, livre: 1 }); $('form', r).innerHTML = '<p>Se houver uma conta com esse e-mail, o link chega em alguns minutos. Olhe também o spam.</p>'; }); return; }
  r.innerHTML = moldura(`<h1>Entrar</h1><p>Continue de onde parou, em qualquer aparelho.</p><form>${campo('cE', 'E-mail', 'email', 'autocomplete="email" required')}${senha('cS', 'Senha', 'current-password')}<p class="ent-e" role="alert" hidden></p><button class="btn" type="submit">Entrar</button><a class="lk" href="#conta-esqueci">Esqueci a senha</a></form><p class="ent-o">Ainda não tem conta? <a href="#conta-criar">Criar conta</a></p><p class="peq">Também dá para usar sem conta. O que você marcar fica só neste navegador.</p>`); olhos();
  envia($('form', r), async () => { guarda(await pede('/auth/v1/token?grant_type=password', { corpo: { email: $('#cE', r).value.trim(), password: $('#cS', r).value }, livre: 1 })); try { const p = await abre(); if (p.status === 'ativo') { aviso('Olá, ' + p.nome.split(' ')[0]); location.hash = 'inicio'; } else telaConta(r); } catch (e) { erroP = e.cod; if (e.cod === 'rede') throw e; document.activeElement?.blur(); telaConta(r, s); } });
}
function telaPerfil(r, erro, envia) {
  const lidos = lista('l').reduce((n, x) => n + x.caps.length, 0), p = perfil, d = t => new Date(t).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
  r.innerHTML = `<div class="pf"><header class="tl-h"><div><h1>${esc(p.nome)}</h1><p>${esc(p.email)}. Na Vereda desde ${d(p.criado)}${p.turma ? `, turma ${esc(p.turma.nome)}` : ''}.</p></div>${p.admin ? '<a class="btn" href="#admin">Painel de administração</a>' : ''}</header>
  <dl class="nums"><div><dd>${lidos}</dd><dt>capítulos lidos</dt></div><div><dd>${lista('m').length}</dd><dt>grifos</dt></div><div><dd>${lista('n').length}</dd><dt>notas</dt></div><div><dd>${lista('e').length + lista('g').length}</dd><dt>estudos e esboços</dt></div></dl>
  <div class="pf-g"><section><h2>Seus dados</h2><form class="frm">${campo('pN', 'Nome', 'text', `value="${esc(p.nome)}" required minlength="2" maxlength="80" autocomplete="name"`)}${campo('pT', 'Telefone', 'tel', `value="${esc(p.telefone || '')}" maxlength="30" autocomplete="tel"`)}${campo('pC', 'Cidade', 'text', `value="${esc(p.cidade || '')}" maxlength="80"`)}${campo('pI', 'Igreja', 'text', `value="${esc(p.igreja || '')}" maxlength="80"`)}<p class="pf-e" role="alert" hidden></p><button class="btn" type="submit">Guardar</button></form></section>
  <div><section><h2>Turma</h2><p>${p.turma ? `Você está na turma <b>${esc(p.turma.nome)}</b>.` : 'Recebeu um código de turma? Escreva aqui.'}</p><form class="lin" id="fTu"><label class="so-leitor" for="pK">Código da turma</label><input id="pK" maxlength="12" autocomplete="off" placeholder="Código" required><button class="btn-c" type="submit">${p.turma ? 'Trocar' : 'Entrar na turma'}</button></form></section>
  <section><h2>Acesso</h2><p class="bts"><a class="btn-c" href="#conta-senha">Trocar a senha</a><button type="button" class="btn-c" data-passeio>Rever o passeio</button><button type="button" class="btn-c" id="pB">Baixar os meus dados</button><button type="button" class="btn-c" id="pS">Sair</button></p></section>
  <section><h2>Apagar os meus dados</h2><p>Remove da Vereda o seu perfil, grifos, notas, esboços e leitura. Não dá para desfazer.</p><details><summary>Quero apagar</summary><form class="lin" id="fAp"><label for="pX">Escreva APAGAR para confirmar</label><input id="pX" autocomplete="off" required pattern="APAGAR"><button class="btn-r" type="submit">Apagar tudo</button></form></details></section></div></div></div>`;
  const F = $('.pf-g .frm', r); envia(F, async () => { await rpc('vereda_meu_perfil', { p_nome: $('#pN', r).value, p_telefone: $('#pT', r).value, p_cidade: $('#pC', r).value, p_igreja: $('#pI', r).value }); Object.assign(perfil, { nome: $('#pN', r).value.trim(), telefone: $('#pT', r).value, cidade: $('#pC', r).value, igreja: $('#pI', r).value }); aviso('Dados guardados'); pinta(); });
  envia($('#fTu', r), async () => { await abre({ codigo: $('#pK', r).value }); aviso('Você entrou na turma'); telaConta(r); });
  envia($('#fAp', r), async () => { await rpc('vereda_apagar_meus_dados'); desligaGravador(); guarda(null); perfil = null; poe(KD, null); limpaTudo(); pinta(); location.hash = 'inicio'; aviso('Seus dados foram apagados'); });
  $('#pS', r).onclick = sai; $('#pB', r).onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ perfil: p, itens: Object.values(itens).filter(x => !x.del) }, null, 1)], { type: 'application/json' })); a.download = 'meus-dados-vereda.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
}
export function privacidade(r) {
  r.innerHTML = `<div class="pag txt"><h1>Privacidade</h1><h2>O que a Vereda guarda</h2><p>Com conta: seu nome, e-mail e, se você quiser, telefone, cidade e igreja. Também guarda o que você cria (grifos, notas, esboços, planos e capítulos lidos), os dias em que usou e o tempo aproximado de uso.</p><p>Os comentários do Devocional aparecem para quem tem conta, com o seu primeiro nome, depois que a administração aprova. Você pode apagar os seus quando quiser.</p><p>Sem conta, tudo fica só no seu navegador.</p><h2>Quem vê</h2><p>O texto das suas notas, grifos e esboços aparece só para você no app. A administração vê o seu cadastro, os capítulos lidos, os planos e quantas notas e grifos você fez, sem o conteúdo. Ela também lê os comentários enviados, para aprovar ou não.</p><h2>Para que serve</h2><p>Para mostrar seus dados em outros aparelhos, acompanhar turmas e melhorar o app. Os dados não são vendidos.</p><h2>Seus direitos</h2><p>Na página da conta você corrige seus dados, baixa uma cópia e apaga tudo quando quiser.</p></div>`;
}
