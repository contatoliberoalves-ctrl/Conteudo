/* Versão aplicativo: instalar na tela inicial, funcionar sem internet e avisar quando há versão nova.
   Só vale no site hospedado (https ou localhost); na prévia e em file:// nada disto é ligado. */
const App = {
  chave: 'arpen-pe-app-v1',
  convite: null, // evento do navegador que abre a instalação (Chrome, Edge, Android)
  instalado: matchMedia('(display-mode: standalone)').matches || navigator.standalone === true,
  ios: /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1),
  guardado() { try { return JSON.parse(localStorage.getItem(this.chave)) || {}; } catch { return {}; } },
  guardar(d) { try { localStorage.setItem(this.chave, JSON.stringify(Object.assign(this.guardado(), d))); } catch { /* segue */ } },
  podeInstalar() { return !this.instalado && !PREVIA && (!!this.convite || this.ios); },
  /* O convite aparece só na área do aluno, no painel e na tela de entrar, e some por 30 dias se for dispensado. */
  pintar() {
    const onde = document.body.classList.contains('app-modo') || !!$('#app .entrar');
    const dispensado = Date.now() - (this.guardado().dispensou || 0) < 30 * 864e5;
    let el = $('#instalar');
    if (!this.podeInstalar() || !onde || dispensado) return el?.remove();
    if (el) return;
    el = document.createElement('aside');
    el.id = 'instalar'; el.className = 'instalar'; el.setAttribute('aria-label', 'Instalar o aplicativo');
    el.innerHTML = `<img src="icones/icone-192.png" alt="" width="44" height="44">
      <div><strong>ARPEN Capacita no seu celular</strong><small>${this.convite ? 'Abra as aulas direto da tela inicial, como um aplicativo.' : 'Toque em Compartilhar e depois em “Adicionar à Tela de Início”.'}</small></div>
      ${this.convite ? '<button type="button" class="bt bt-verde bt-p" data-app="instalar"><span>Instalar</span></button>' : ''}
      <button type="button" class="instalar-x" data-app="dispensar" aria-label="Agora não">${ico('x')}</button>`;
    document.body.append(el);
  },
  async instalar() {
    if (!this.convite) return;
    this.convite.prompt();
    const { outcome } = await this.convite.userChoice;
    this.convite = null;
    if (outcome !== 'accepted') this.guardar({ dispensou: Date.now() });
    this.pintar();
  },
  rede() {
    const fora = !navigator.onLine;
    if (fora !== document.documentElement.classList.contains('sem-rede')) {
      document.documentElement.classList.toggle('sem-rede', fora);
      if (this.jaViuRede) aviso(fora ? 'Sem internet. O que já foi aberto continua disponível.' : 'Conexão de volta.');
    }
    this.jaViuRede = true;
  },
  async ligar() {
    document.documentElement.classList.toggle('instalado', this.instalado);
    this.rede();
    addEventListener('online', () => this.rede()); addEventListener('offline', () => this.rede());
    addEventListener('beforeinstallprompt', ev => { ev.preventDefault(); this.convite = ev; this.pintar(); });
    addEventListener('appinstalled', () => { this.instalado = true; this.convite = null; this.pintar(); aviso('Aplicativo instalado.'); });
    new MutationObserver(() => this.pintar()).observe($('#app'), { childList: true }); // cada troca de tela
    document.addEventListener('click', ev => {
      const el = ev.target.closest('[data-app]'); if (!el) return;
      if (el.dataset.app === 'instalar') this.instalar();
      if (el.dataset.app === 'dispensar') { this.guardar({ dispensou: Date.now() }); this.pintar(); }
    });
    this.pintar();
    if (PREVIA || !('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    try {
      const reg = await navigator.serviceWorker.register('sw.js');
      const oferecer = sw => aviso('Há uma versão nova do portal.', { rotulo: 'Atualizar', fazer: () => sw.postMessage('atualizar') });
      if (reg.waiting && navigator.serviceWorker.controller) oferecer(reg.waiting);
      reg.addEventListener('updatefound', () => {
        const novo = reg.installing;
        novo?.addEventListener('statechange', () => { if (novo.state === 'installed' && navigator.serviceWorker.controller) oferecer(novo); });
      });
      let recarregou = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => { if (!recarregou && this.pediuTroca) { recarregou = true; location.reload(); } });
      navigator.serviceWorker.addEventListener('message', ev => { if (ev.data === 'trocando') this.pediuTroca = true; });
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
    } catch { /* sem aplicativo instalado o site funciona igual */ }
  },
};
App.ligar();
