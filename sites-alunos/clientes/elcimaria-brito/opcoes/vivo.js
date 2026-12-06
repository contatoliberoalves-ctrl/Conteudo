// Movimento compartilhado das prévias (rodada 3): rolagem macia, faixa que reage à rolagem,
// carrossel arrastável, botão ímã, texto que sai do desfoque e botão flutuante.
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
const temMouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
gsap.registerPlugin(ScrollTrigger);

let lenis = null;
if (!reduz) {
  lenis = new Lenis({ lerp: 0.085 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const alvo = document.querySelector(a.getAttribute('href'));
    if (alvo) { e.preventDefault(); lenis.scrollTo(alvo, { offset: -10, duration: 1.4 }); }
  }));
}

// Faixa corrida: anda sozinha, acelera com a rolagem e vira de sentido junto com ela.
document.querySelectorAll('[data-faixa]').forEach((f) => {
  const trilho = f.querySelector('.trilho');
  trilho.innerHTML += trilho.innerHTML;
  let x = 0, dir = 1, extra = 0;
  if (lenis) lenis.on('scroll', (e) => { if (e.direction) dir = e.direction; extra = Math.min(Math.abs(e.velocity) * 0.5, 14); });
  if (reduz) return;
  gsap.ticker.add(() => {
    const w = trilho.scrollWidth / 2;
    x -= (0.55 + extra) * dir; extra *= 0.93;
    if (x <= -w) x += w; if (x > 0) x -= w;
    trilho.style.transform = `translate3d(${x}px,0,0)`;
  });
});

// Carrossel: rola com o dedo, arrasta com o mouse, setas e barra de progresso; cartões reagem ao mouse.
document.querySelectorAll('[data-carrossel]').forEach((c) => {
  const pista = c.querySelector('.pista');
  const passo = () => Math.min(pista.clientWidth * 0.8, 460);
  c.querySelector('[data-ant]').addEventListener('click', () => pista.scrollBy({ left: -passo(), behavior: 'smooth' }));
  c.querySelector('[data-prox]').addEventListener('click', () => pista.scrollBy({ left: passo(), behavior: 'smooth' }));
  const barra = c.querySelector('.progresso i');
  const marca = () => { barra.style.transform = `scaleX(${Math.min(1, (pista.scrollLeft + pista.clientWidth) / pista.scrollWidth)})`; };
  pista.addEventListener('scroll', marca, { passive: true }); marca();
  let preso = false, x0 = 0, s0 = 0, andou = false;
  pista.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; preso = true; andou = false; x0 = e.clientX; s0 = pista.scrollLeft; pista.classList.add('arrastando'); });
  addEventListener('pointermove', (e) => { if (!preso) return; const d = e.clientX - x0; if (Math.abs(d) > 4) andou = true; pista.scrollLeft = s0 - d; });
  addEventListener('pointerup', () => { if (!preso) return; preso = false; pista.classList.remove('arrastando'); });
  pista.addEventListener('click', (e) => { if (andou) { e.preventDefault(); e.stopPropagation(); } }, true);
  if (temMouse && !reduz) pista.querySelectorAll('.cartao').forEach((k) => {
    k.addEventListener('pointermove', (e) => {
      const r = k.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(k, { rotateY: px * 5, rotateX: -py * 5, y: -8, duration: 0.5, ease: 'power3.out' });
      k.style.setProperty('--mx', (px + 0.5) * 100 + '%'); k.style.setProperty('--my', (py + 0.5) * 100 + '%');
    });
    k.addEventListener('pointerleave', () => gsap.to(k, { rotateY: 0, rotateX: 0, y: 0, duration: 0.9, ease: 'power3.out' }));
  });
  if (!reduz) gsap.from(pista.querySelectorAll('.cartao'), { x: 120, opacity: 0, stagger: 0.08, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 75%' } });
});

// Botão ímã: segue o mouse de leve.
if (temMouse && !reduz) document.querySelectorAll('[data-ima]').forEach((b) => {
  b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.32, duration: 0.4, ease: 'power3.out' }); });
  b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' }));
});

// Texto que sai do desfoque conforme a rolagem (palavra a palavra, preservando itálicos).
function quebra(no) {
  [...no.childNodes].forEach((n) => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((p) => {
        if (!p) return;
        if (/^\s+$/.test(p)) frag.append(p);
        else { const s = document.createElement('span'); s.className = 'pal'; s.textContent = p; frag.append(s); }
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) quebra(n);
  });
}
document.querySelectorAll('[data-desfoque]').forEach((el) => {
  if (reduz) return;
  quebra(el);
  gsap.fromTo(el.querySelectorAll('.pal'), { opacity: 0.1, filter: 'blur(10px)', y: 6 },
    { opacity: 1, filter: 'blur(0px)', y: 0, stagger: 0.06, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 52%', scrub: true } });
});

// Entrada simples de blocos marcados.
if (!reduz) document.querySelectorAll('[data-sobe]').forEach((el) => {
  gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
});

// Botão flutuante de contato: aparece depois do topo.
const flutua = document.querySelector('.flutua');
if (flutua) ScrollTrigger.create({ trigger: '.heroi', start: 'bottom 70%', onEnter: () => flutua.classList.add('on'), onLeaveBack: () => flutua.classList.remove('on') });

// Cabeçalho ganha fundo depois que a página rola.
const topo = document.querySelector('.topo');
if (topo) { const marca = () => topo.classList.toggle('rolou', scrollY > 40); addEventListener('scroll', marca, { passive: true }); marca(); }
