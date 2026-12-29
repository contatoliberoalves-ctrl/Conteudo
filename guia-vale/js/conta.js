// Contas do PetroJua (usuário e comerciante) em cima do Supabase.
// A biblioteca só é baixada quando alguém abre a conta ou já tem sessão guardada: o guia continua leve para quem só consulta.
import { SUPABASE_URL, SUPABASE_KEY } from './config.js';

const CHAVE = 'pj:sessao';
let sb = null;
let baixando = null;
let iniciando = null;
let avisa = () => {};

export const C = {
  user: null,        // usuário logado (ou null)
  perfil: null,      // { nome, tipo: 'usuario' | 'comerciante', telefone }
  negocios: [],      // cadastros e atualizações enviados por este comerciante
  interesses: [],    // serviços que ele pediu
  carregando: false,
  falhou: false,     // não deu para falar com o servidor
};

export const temSessaoGuardada = () => { try { return !!localStorage.getItem(CHAVE); } catch { return false; } };
export const aoMudar = (f) => { avisa = f; };

function cliente() {
  if (sb) return Promise.resolve(sb);
  return (baixando ||= new Promise((ok, erro) => {
    const s = document.createElement('script');
    s.src = 'vendor/supabase.js';
    s.onload = () => {
      try {
        sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { storageKey: CHAVE, persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
        ok(sb);
      } catch (e) { baixando = null; erro(e); }
    };
    s.onerror = () => { baixando = null; s.remove(); erro(new Error('rede')); };
    document.head.append(s);
  }));
}

const ERROS = [
  [/invalid login credentials/i, 'E-mail ou senha não conferem.'],
  [/email not confirmed/i, 'Falta confirmar o e-mail: abra a mensagem que enviamos e toque no link.'],
  [/already registered|already been registered/i, 'Esse e-mail já tem conta. Entre com a sua senha.'],
  [/password should be at least/i, 'A senha precisa ter pelo menos 6 caracteres.'],
  [/rate limit|too many|security purposes/i, 'Muitas tentativas seguidas. Espere um minuto e tente de novo.'],
  [/unable to validate email|invalid.*email/i, 'Esse e-mail não parece válido.'],
  [/failed to fetch|networkerror|rede|load failed/i, 'Sem conexão com o servidor agora. Tente de novo em instantes.'],
];
export const traduz = (e) => { const m = String(e?.message || e || ''); return (ERROS.find(([re]) => re.test(m)) || [0, 'Não deu certo agora. Tente de novo.'])[1]; };

async function carregaTudo() {
  const u = C.user;
  if (!u) { C.perfil = null; C.negocios = []; C.interesses = []; return; }
  let { data: perfil } = await sb.from('petrojua_perfis').select('nome,tipo,telefone').eq('id', u.id).maybeSingle();
  if (!perfil) {
    // Primeiro acesso depois de confirmar o e-mail: o perfil nasce do que a pessoa informou no cadastro.
    const m = u.user_metadata || {};
    const novo = { id: u.id, nome: String(m.pj_nome || m.nome || u.email.split('@')[0]).slice(0, 80).padEnd(2, ' '), tipo: m.pj_tipo === 'comerciante' ? 'comerciante' : 'usuario' };
    const r = await sb.from('petrojua_perfis').insert(novo).select('nome,tipo,telefone').maybeSingle();
    perfil = r.data || { nome: novo.nome, tipo: novo.tipo, telefone: null };
  }
  C.perfil = perfil;
  const [n, i] = await Promise.all([
    sb.from('petrojua_negocios').select('id,lugar_id,dados,status,atualizado').order('atualizado', { ascending: false }),
    sb.from('petrojua_interesses').select('servico,criado').order('criado', { ascending: false }),
  ]);
  C.negocios = n.data || [];
  C.interesses = i.data || [];
}

// Liga a conta: baixa a biblioteca, lê a sessão guardada e carrega os dados da pessoa.
export function inicia() {
  return (iniciando ||= (async () => {
    C.carregando = true; C.falhou = false; avisa();
    try {
      await cliente();
      const { data } = await sb.auth.getSession();
      C.user = data.session?.user || null;
      await carregaTudo();
      sb.auth.onAuthStateChange((ev, sessao) => {
        const antes = C.user?.id;
        C.user = sessao?.user || null;
        if (C.user?.id !== antes) setTimeout(async () => { await carregaTudo().catch(() => {}); avisa(ev); }, 0);
      });
    } catch { C.falhou = true; iniciando = null; }
    C.carregando = false; avisa('pronto');
  })());
}

export async function entrar(email, senha) {
  await inicia();
  if (!sb) throw new Error('rede');
  const { data, error } = await sb.auth.signInWithPassword({ email, password: senha });
  if (error) throw error;
  C.user = data.user; await carregaTudo(); avisa('entrou');
}

// Devolve true quando a pessoa já entra direto, false quando falta confirmar o e-mail.
export async function criar({ nome, email, senha, tipo }) {
  await inicia();
  if (!sb) throw new Error('rede');
  const { data, error } = await sb.auth.signUp({
    email, password: senha,
    options: { data: { pj_nome: nome, pj_tipo: tipo, pj_app: 'petrojua' }, emailRedirectTo: location.origin + location.pathname },
  });
  if (error) throw error;
  if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) throw new Error('already registered');
  if (!data.session) return false;
  C.user = data.user; await carregaTudo(); avisa('entrou');
  return true;
}

export async function sair() {
  if (sb) await sb.auth.signOut().catch(() => {});
  C.user = null; C.perfil = null; C.negocios = []; C.interesses = [];
  avisa('saiu');
}

export async function viraComerciante() {
  const { error } = await sb.from('petrojua_perfis').update({ tipo: 'comerciante' }).eq('id', C.user.id);
  if (error) throw error;
  C.perfil.tipo = 'comerciante'; avisa();
}

// Salvos: junta os do aparelho com os da conta e devolve a lista completa.
export async function juntaSalvos(locais) {
  if (!C.user || !sb) return locais;
  const { data, error } = await sb.from('petrojua_salvos').select('lugar_id');
  if (error) return locais;
  const remotos = new Set(data.map((d) => d.lugar_id));
  const faltam = locais.filter((id) => !remotos.has(id)).slice(0, 300);
  if (faltam.length) await sb.from('petrojua_salvos').upsert(faltam.map((lugar_id) => ({ lugar_id, user_id: C.user.id })), { onConflict: 'user_id,lugar_id', ignoreDuplicates: true });
  return [...new Set([...locais, ...remotos])];
}
export function poeSalvo(id, vai) {
  if (!C.user || !sb) return;
  const q = vai
    ? sb.from('petrojua_salvos').upsert({ lugar_id: id, user_id: C.user.id }, { onConflict: 'user_id,lugar_id', ignoreDuplicates: true })
    : sb.from('petrojua_salvos').delete().eq('user_id', C.user.id).eq('lugar_id', id);
  q.then(() => {}, () => {});
}

// Cadastro ou atualização de um negócio. Sempre entra como 'pendente': a equipe confere antes de publicar.
export async function salvaNegocio({ id, lugar_id, dados }) {
  const linha = { lugar_id: lugar_id || null, dados, status: 'pendente', atualizado: new Date().toISOString() };
  const q = id
    ? sb.from('petrojua_negocios').update(linha).eq('id', id)
    : sb.from('petrojua_negocios').insert({ ...linha, dono: C.user.id });
  const { error } = await q;
  if (error) throw error;
  await carregaTudo(); avisa();
}

export async function pedeServico(servico, contato) {
  const { error } = await sb.from('petrojua_interesses').insert({ servico, contato: contato || C.user.email, user_id: C.user.id });
  if (error) throw error;
  C.interesses.unshift({ servico, criado: new Date().toISOString() }); avisa();
}
