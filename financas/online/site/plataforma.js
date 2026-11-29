/* Casa & Cartórios fora do Claude: implementa, sobre o Supabase, as três peças que a página usa
   (window.claude.use('db' | 'assets' | 'downloads')), com login por e-mail e senha.
   Banco: tabela public.docs (col, id, data jsonb), espelhada em memória e atualizada em tempo real.
   Anexos: bucket privado "anexos"; os links "#anexo:<id>" viram URLs assinadas na hora de mostrar. */
(function () {
  'use strict';
  const C = window.FIN_CONFIG || {};
  const configurado = /^https:\/\/.+/.test(C.supabaseUrl || '') && (C.supabaseAnonKey || '').length > 20;
  const sb = configurado && window.supabase ? window.supabase.createClient(C.supabaseUrl, C.supabaseAnonKey, {
    auth: { persistSession: true, autoRefreshToken: true }
  }) : null;

  /* ---------- tela de login ---------- */
  const css = `#fin-login{position:fixed;inset:0;z-index:100;background:var(--bg,#fff);color:var(--ink,#0e1320);display:grid;place-items:center;padding:24px max(16px,env(safe-area-inset-right,0px)) 24px max(16px,env(safe-area-inset-left,0px));font-family:Inter,system-ui,sans-serif}
#fin-login form{width:min(360px,100%);display:flex;flex-direction:column;gap:12px}
#fin-login h1{font:700 24px 'Inter Tight',Inter,sans-serif;margin:0 0 4px}
#fin-login p{margin:0;color:var(--ink2,#566074);font-size:14px;line-height:1.45}
#fin-login label{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:500;color:var(--ink2,#566074)}
#fin-login input{font:inherit;font-size:16px;padding:10px 12px;border:1px solid var(--line,#e6e9f0);border-radius:10px;background:var(--card,#fff);color:inherit}
#fin-login button{font:inherit;font-weight:600;padding:11px 14px;border-radius:10px;border:0;background:var(--accent,#2457e6);color:#fff;cursor:pointer}
#fin-login button:disabled{opacity:.6;cursor:default}
#fin-login .erro{color:var(--bad,#cc2c3b);font-size:13px;min-height:1em}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function telaLogin(msgInicial) {
    return new Promise(resolve => {
      const el = document.createElement('div'); el.id = 'fin-login';
      el.innerHTML = `<form novalidate><h1>Casa &amp; Cartórios</h1><p>Entre com o e-mail e a senha cadastrados.</p>
        <label>E-mail<input id="fin-email" type="email" autocomplete="username" required></label>
        <label>Senha<input id="fin-senha" type="password" autocomplete="current-password" required></label>
        <span class="erro" role="alert"></span><button type="submit">Entrar</button></form>`;
      document.body.appendChild(el);
      const f = el.querySelector('form'), erro = el.querySelector('.erro'), bt = el.querySelector('button');
      erro.textContent = msgInicial || '';
      el.querySelector('#fin-email').focus();
      f.addEventListener('submit', async e => {
        e.preventDefault();
        const email = el.querySelector('#fin-email').value.trim(), senha = el.querySelector('#fin-senha').value;
        if (!email || !senha) { erro.textContent = 'Preencha o e-mail e a senha.'; return; }
        bt.disabled = true; bt.textContent = 'Entrando…'; erro.textContent = '';
        const r = await sb.auth.signInWithPassword({ email, password: senha });
        bt.disabled = false; bt.textContent = 'Entrar';
        if (r.error) { erro.textContent = /invalid/i.test(r.error.message) ? 'E-mail ou senha incorretos.' : 'Não foi possível entrar agora. Confira a internet e tente de novo.'; return; }
        el.remove(); resolve(r.data.session);
      });
    });
  }
  function telaAviso(titulo, texto) {
    const el = document.createElement('div'); el.id = 'fin-login';
    el.innerHTML = `<form><h1>${titulo}</h1><p>${texto}</p></form>`;
    document.body.appendChild(el);
  }

  /* ---------- banco em memória espelhando public.docs ---------- */
  const cache = new Map();                       // col -> Map(id -> data)
  const subsCol = new Map(), subsDoc = new Map(); // chave -> Set({next, err})
  const col = c => { let m = cache.get(c); if (!m) { m = new Map(); cache.set(c, m); } return m; };
  const copia = o => o === undefined ? undefined : JSON.parse(JSON.stringify(o));
  const meta = { fromCache: false, hasPendingWrites: false };
  const snapDoc = (id, d) => ({ id, exists: d !== undefined, data: () => copia(d), metadata: meta });
  const snapCol = c => { const docs = [...col(c)].map(([id, d]) => snapDoc(id, d)); return { docs, size: docs.length, empty: !docs.length, docChanges: () => [], metadata: meta }; };
  const parte = p => { const i = p.indexOf('/'); return [p.slice(0, i), p.slice(i + 1)]; };

  const sujos = new Set(); let agendado = false;
  function avisar(c, id) {
    sujos.add(c); if (id != null) sujos.add(c + '/' + id);
    if (agendado) return; agendado = true;
    queueMicrotask(() => {
      agendado = false; const ks = [...sujos]; sujos.clear();
      for (const k of ks) {
        const doc = k.includes('/'), set = (doc ? subsDoc : subsCol).get(k); if (!set) continue;
        const snap = doc ? (([c2, i2]) => snapDoc(i2, col(c2).get(i2)))(parte(k)) : snapCol(k);
        for (const s of set) { try { s.next(snap); } catch (e) { console.warn(e); } }
      }
    });
  }
  const avisarTudo = () => { for (const k of subsCol.keys()) sujos.add(k); for (const k of subsDoc.keys()) sujos.add(k); avisar('__', null); };

  let carregando = null, ultimaCarga = 0;
  async function carregarTudo() {
    if (carregando) return carregando;
    carregando = (async () => {
      const novo = new Map(); const passo = 1000;
      for (let i = 0; ; i += passo) {
        const r = await sb.from('docs').select('col,id,data').order('col').order('id').range(i, i + passo - 1);
        if (r.error) throw r.error;
        for (const row of r.data) { let m = novo.get(row.col); if (!m) { m = new Map(); novo.set(row.col, m); } m.set(row.id, row.data || {}); }
        if (r.data.length < passo) break;
      }
      cache.clear(); for (const [k, v] of novo) cache.set(k, v);
      ultimaCarga = Date.now(); avisarTudo();
    })().finally(() => { carregando = null; });
    return carregando;
  }

  function tempoReal() {
    let caiu = false;
    sb.channel('docs').on('postgres_changes', { event: '*', schema: 'public', table: 'docs' }, p => {
      if (p.eventType === 'DELETE') { const o = p.old || {}; if (o.col && o.id != null) { col(o.col).delete(o.id); avisar(o.col, o.id); } return; }
      const n = p.new || {}; if (!n.col) return; col(n.col).set(n.id, n.data || {}); avisar(n.col, n.id);
    }).subscribe(s => {
      if (s === 'SUBSCRIBED' && caiu) { caiu = false; carregarTudo().catch(() => {}); }
      if (s === 'CHANNEL_ERROR' || s === 'TIMED_OUT' || s === 'CLOSED') caiu = true;
    });
    // ao voltar para a aba, confere se perdeu alguma mudança
    document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - ultimaCarga > 30000) carregarTudo().catch(() => {}); });
  }

  const erroDb = e => ({ code: /42501|row-level|permission/i.test((e && (e.code + ' ' + e.message)) || '') ? 'invalid_argument' : 'unavailable', message: (e && e.message) || 'erro' });
  async function gravar(c, id, data) {
    const antes = col(c).get(id);
    col(c).set(id, data); avisar(c, id);
    const r = await sb.from('docs').upsert({ col: c, id, data, atualizado: new Date().toISOString() });
    if (r.error) { if (antes === undefined) col(c).delete(id); else col(c).set(id, antes); avisar(c, id); throw erroDb(r.error); }
  }
  const simples = v => v && typeof v === 'object' && !Array.isArray(v);
  function mesclar(a, b) { const o = { ...a }; for (const k of Object.keys(b)) o[k] = simples(b[k]) && simples(a[k]) ? mesclar(a[k], b[k]) : copia(b[k]); return o; }
  const novoId = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random()).replace(/-/g, '').slice(0, 20);

  function refDoc(c, id) {
    return {
      id, path: c + '/' + id,
      get: async () => snapDoc(id, col(c).get(id)),
      set: async d => gravar(c, id, copia(d)),
      update: async d => { const a = col(c).get(id); if (a === undefined) throw { code: 'invalid_argument', message: 'documento não existe' }; return gravar(c, id, mesclar(a, d)); },
      delete: async () => {
        const antes = col(c).get(id); col(c).delete(id); avisar(c, id);
        const r = await sb.from('docs').delete().eq('col', c).eq('id', id);
        if (r.error) { if (antes !== undefined) { col(c).set(id, antes); avisar(c, id); } throw erroDb(r.error); }
      },
      onSnapshot: (next, err) => inscrever(subsDoc, c + '/' + id, next, err, () => snapDoc(id, col(c).get(id)))
    };
  }
  function inscrever(mapa, k, next, err, agora) {
    let set = mapa.get(k); if (!set) { set = new Set(); mapa.set(k, set); }
    const s = { next, err }; set.add(s);
    queueMicrotask(() => { if (set.has(s)) { try { next(agora()); } catch (e) { console.warn(e); } } });
    return () => set.delete(s);
  }
  const db = {
    doc: p => { const [c, id] = parte(p); return refDoc(c, id); },
    collection: c => ({
      path: c,
      doc: id => refDoc(c, id || novoId()),
      add: async d => { const r = refDoc(c, novoId()); await r.set(d); return r; },
      get: async () => snapCol(c),
      onSnapshot: (next, err) => inscrever(subsCol, c, next, err, () => snapCol(c))
    })
  };

  /* ---------- anexos (Supabase Storage, bucket privado) ---------- */
  const TIPOS = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif', 'application/pdf': 'pdf' };
  const assets = {
    upload: async (blob, opt) => {
      const tipo = (opt && opt.type) || blob.type || '';
      if (!TIPOS[tipo]) throw { code: 'unsupported_type', message: tipo };
      if (blob.size > 20 * 1024 * 1024) throw { code: 'too_large', message: 'acima de 20 MB' };
      const id = novoId() + '.' + TIPOS[tipo];
      const r = await sb.storage.from('anexos').upload(id, blob, { contentType: tipo, upsert: false });
      if (r.error) throw { code: 'upstream_error', message: r.error.message };
      return { id, url: '#anexo:' + id, sizeBytes: blob.size, contentType: tipo };
    },
    delete: async id => { const r = await sb.storage.from('anexos').remove([id]); return { deleted: !r.error }; },
    list: async () => ({ assets: [], usage: {} })
  };
  // Troca "#anexo:<id>" por uma URL assinada (vale 1 hora) em <img src> e <a href>.
  const assinadas = new Map(); let pend = new Set(), timer = 0;
  function resolverAnexos(raiz) {
    const els = (raiz.querySelectorAll ? raiz : document).querySelectorAll('img[src^="#anexo:"],a[href^="#anexo:"]');
    for (const el of els) {
      const at = el.tagName === 'IMG' ? 'src' : 'href', id = decodeURIComponent(el.getAttribute(at).slice(7));
      const ok = assinadas.get(id);
      if (ok && ok.ate > Date.now()) el.setAttribute(at, ok.url); else pend.add(id);
    }
    if (pend.size && !timer) timer = setTimeout(async () => {
      timer = 0; const ids = [...pend]; pend = new Set();
      const r = await sb.storage.from('anexos').createSignedUrls(ids, 3600);
      if (!r.error) for (const x of r.data) if (x.signedUrl) assinadas.set(x.path, { url: x.signedUrl, ate: Date.now() + 50 * 60000 });
      resolverAnexos(document);
    }, 30);
  }

  /* ---------- downloads ---------- */
  const downloads = {
    save: async ({ filename, data }) => {
      const blob = data instanceof Blob ? data : new Blob([data]);
      const url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      return { status: 'saved' };
    }
  };

  /* ---------- início ---------- */
  const pronto = (async () => {
    if (!sb) { telaAviso('Falta configurar', 'Preencha o arquivo config.js com o endereço e a chave pública do Supabase (veja o LEIA-ME).'); return false; }
    let { data: { session } } = await sb.auth.getSession();
    let aviso = '';
    for (;;) {
      if (!session) session = await telaLogin(aviso);
      const m = await sb.from('membros').select('email').limit(1);
      if (!m.error && m.data.length) break;
      await sb.auth.signOut(); session = null;
      aviso = m.error ? 'Não foi possível verificar o acesso. Tente de novo.' : 'Este e-mail não tem acesso ao painel.';
    }
    sb.auth.onAuthStateChange(ev => { if (ev === 'SIGNED_OUT') location.reload(); });
    await carregarTudo();
    tempoReal();
    new MutationObserver(ms => { for (const m of ms) { if (m.type === 'attributes') resolverAnexos(m.target.parentNode || document); else for (const n of m.addedNodes) if (n.nodeType === 1) resolverAnexos(n.parentNode || n); } })
      .observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['src', 'href'] });
    document.addEventListener('click', e => { if (e.target.closest('[data-sair]')) sb.auth.signOut(); });
    return true;
  })().catch(e => { console.error(e); telaAviso('Sem conexão com o banco', 'Não foi possível carregar os dados. Confira a internet e recarregue a página.'); return false; });

  const caps = { db, assets, downloads };
  window.claude = { use: async nome => (await pronto) && caps[nome] ? caps[nome] : null };
})();
