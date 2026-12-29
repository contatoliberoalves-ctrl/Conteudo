// Motor 3D: maquete de relevo real, rotas animadas, pinos e construções. Uma cena só, que muda de lugar na página.
import * as T from './vendor/three.module.min.js';
import { OrbitControls } from './vendor/OrbitControls.js';
import { esc, reduz } from './base.js';
import { OBRAS } from './obras.js';

const L = 100;                                  // largura da maquete
const EXAG = { santa: 7, sinai: 6, mundo: 26 };  // exagero vertical (só para leitura do relevo)
const merc = la => Math.asinh(Math.tan(la * Math.PI / 180));
const suave = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const RAMPA = [[-430, 176, 150, 112], [-200, 190, 170, 120], [0, 205, 194, 142], [150, 214, 200, 146], [400, 222, 199, 145], [800, 212, 176, 121], [1300, 187, 144, 99], [2000, 160, 122, 92], [2800, 236, 229, 220], [5000, 255, 255, 255]];
const cor = m => { let i = 1; while (i < RAMPA.length - 1 && m > RAMPA[i][0]) i++; const a = RAMPA[i - 1], b = RAMPA[i], t = Math.max(0, Math.min(1, (m - a[0]) / (b[0] - a[0]))); return [1, 2, 3].map(k => a[k] + (b[k] - a[k]) * t); };
const imagem = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });

class Cena {
  constructor() {
    this.el = document.createElement('div'); this.el.className = 'cena';
    this.r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.r.outputColorSpace = T.SRGBColorSpace;
    this.rot = document.createElement('div'); this.rot.className = 'rotulos';
    this.el.append(this.r.domElement, this.rot);
    this.r.shadowMap.enabled = true; this.r.shadowMap.type = T.PCFSoftShadowMap;
    this.s = new T.Scene(); this.cam = new T.PerspectiveCamera(36, 1, .1, 900); this.cam.position.set(0, 90, 110);
    this.c = new OrbitControls(this.cam, this.r.domElement);
    Object.assign(this.c, { enableDamping: true, dampingFactor: .07, minDistance: 3, maxDistance: 230, maxPolarAngle: 1.5, autoRotateSpeed: .45, zoomToCursor: true });
    this.c.addEventListener('start', () => { this.voo = null; this.c.autoRotate = false; });
    this.sol = new T.DirectionalLight(0xfff4e6, 2.5); this.sol.position.set(-60, 55, -35);
    this.hemi = new T.HemisphereLight(0xffffff, 0xc4bdb2, 1.05); this.s.add(this.sol, this.hemi);
    this.reg = {}; this.pinos = []; this.estilo = 'satelite'; this.t0 = performance.now();
    this.ro = new ResizeObserver(() => this.mede());
    new IntersectionObserver(e => { this.visivel = e[0].isIntersecting; }).observe(this.el);
    this.quadro = this.quadro.bind(this); requestAnimationFrame(this.quadro);
  }
  monta(pai, { controla = true, roda = true } = {}) {
    if (this.el.parentNode !== pai) { pai.append(this.el); this.ro.disconnect(); this.ro.observe(pai); }
    this.c.enabled = controla; this.c.enableZoom = controla; this.r.domElement.style.touchAction = controla ? 'none' : 'auto'; this.podeZoom = roda; this.mede();
  }
  mede() {
    const p = this.el.parentNode; if (!p) return; const w = p.clientWidth, h = p.clientHeight; if (!w || !h) return;
    this.r.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.6 : 2)); this.r.setSize(w, h); this.cam.aspect = w / h;
    this.cam.fov = w / h < .8 ? 48 : 36; this.cam.updateProjectionMatrix(); this.w = w; this.h = h;
    this.desvio(...(this.desv || [0, 0]));
  }
  desvio(x, y) { this.desv = [x, y]; if (x || y) this.cam.setViewOffset(this.w, this.h, x, y, this.w, this.h); else this.cam.clearViewOffset(); }
  // ---------- relevo
  async regiao(id) {
    this.saiObra();
    this.quer = id;
    const m = await (this.reg[id] ??= this.constroi(id).catch(e => { delete this.reg[id]; throw e; }));
    if (this.quer !== id) return m;
    if (this.at !== m) { if (this.at) this.s.remove(this.at.g); this.tiraRota(); this.at = m; this.s.add(m.g); }
    this.sol.position.set(-60, 55, -35); this.c.maxDistance = 230; this.aplicaEstilo(); return m;
  }
  async constroi(id) {
    this.meta ??= await (await fetch('dados/relevo/regioes.json')).json();
    const R = this.meta[id], im = await imagem(`dados/relevo/${id}.png`);
    const cv = document.createElement('canvas'); cv.width = R.w; cv.height = R.h;
    const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(im, 0, 0); const d = cx.getImageData(0, 0, R.w, R.h);
    const n = R.w * R.h, alt = new Float32Array(n), agua = new Uint8Array(n);
    for (let i = 0; i < n; i++) { alt[i] = d.data[i * 4] * 256 + d.data[i * 4 + 1] - 1000; agua[i] = d.data[i * 4 + 2]; }
    const km = (R.l - R.o) * 111.32 * Math.cos((R.n + R.s) / 2 * Math.PI / 180), P = L * R.h / R.w, k = L / km / 1000 * EXAG[id];
    const M = { id, R, alt, agua, P, k, y0: merc(R.n), y1: merc(R.s) };
    M.xz = (lon, lat) => [((lon - R.o) / (R.l - R.o) - .5) * L, ((M.y0 - merc(lat)) / (M.y0 - M.y1) - .5) * P];
    M.dentro = (lon, lat) => lon > R.o && lon < R.l && lat > R.s && lat < R.n;
    const am = (u, v) => {
      const x = Math.max(0, Math.min(R.w - 1.001, u * (R.w - 1))), y = Math.max(0, Math.min(R.h - 1.001, v * (R.h - 1))), i = x | 0, j = y | 0, a = x - i, b = y - j, q = j * R.w + i;
      const g = p => agua[p] === 255 ? 0 : alt[p];            // 255 mar (nível 0), 128 lago (cota própria)
      return (g(q) * (1 - a) + g(q + 1) * a) * (1 - b) + (g(q + R.w) * (1 - a) + g(q + R.w + 1) * a) * b;
    };
    M.y = (x, z) => am(x / L + .5, z / P + .5) * k;
    const sx = innerWidth < 700 ? 300 : 460, sz = Math.round(sx * P / L);
    const g = new T.PlaneGeometry(L, P, sx, sz); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, M.y(p.getX(i), p.getZ(i)));
    g.computeVertexNormals();
    // pintura do relevo, com sombra do próprio terreno
    const px = L / R.w; for (let j = 0; j < R.h; j++) for (let i = 0; i < R.w; i++) {
      const q = j * R.w + i, o = q * 4; let c;
      if (agua[q]) { const f = agua[q] === 128 ? .35 : Math.min(1, Math.max(0, -alt[q] / (id === 'mundo' ? 3500 : 1400))) ** .5; c = [118 - 78 * f, 176 - 72 * f, 196 - 52 * f]; }
      else { const e = alt[q + (i < R.w - 1 ? 1 : 0)] - alt[q - (i ? 1 : 0)], s = alt[q + (j < R.h - 1 ? R.w : 0)] - alt[q - (j ? R.w : 0)], lz = Math.max(.62, Math.min(1.22, 1 + (e + s) * k / px * .16)); c = cor(alt[q]).map(v => v * lz); }
      d.data[o] = c[0]; d.data[o + 1] = c[1]; d.data[o + 2] = c[2]; d.data[o + 3] = 255;
    }
    cx.putImageData(d, 0, 0); const tr = new T.CanvasTexture(cv); tr.colorSpace = T.SRGBColorSpace; tr.anisotropy = 8;
    const ts = new T.Texture(await imagem(`dados/relevo/${id}.webp`)); ts.colorSpace = T.SRGBColorSpace; ts.anisotropy = 8; ts.needsUpdate = true;
    M.tex = { relevo: tr, satelite: ts }; M.mat = new T.MeshStandardMaterial({ map: ts, roughness: 1, metalness: 0 });
    const gr = M.g = new T.Group(); gr.add(new T.Mesh(g, M.mat));
    // laterais da maquete
    const base = -5.5, v = [], cs = [], topo = new T.Color(0xcdb892), fim = new T.Color(0x9c8764), lado = (a, b, N) => { for (let i = 0; i < N; i++) { const f = i / N, h = (i + 1) / N, A = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], B = [a[0] + (b[0] - a[0]) * h, a[1] + (b[1] - a[1]) * h], ya = M.y(...A), yb = M.y(...B); v.push(A[0], ya, A[1], A[0], base, A[1], B[0], yb, B[1], B[0], yb, B[1], A[0], base, A[1], B[0], base, B[1]); for (const c of [topo, fim, topo, topo, fim, fim]) cs.push(c.r, c.g, c.b); } };
    const X = L / 2, Z = P / 2; lado([-X, Z], [X, Z], sx); lado([X, Z], [X, -Z], sz); lado([X, -Z], [-X, -Z], sx); lado([-X, -Z], [-X, Z], sz);
    const gl = new T.BufferGeometry(); gl.setAttribute('position', new T.Float32BufferAttribute(v, 3)); gl.setAttribute('color', new T.Float32BufferAttribute(cs, 3)); gl.computeVertexNormals();
    gr.add(new T.Mesh(gl, new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: T.DoubleSide }))); gr.add(this.sombra(L * 1.5, P * 1.5, base - 1.5));
    return M;
  }
  sombra(w, h, y) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 18, 64, 64, 64); g.addColorStop(0, 'rgba(40,30,20,.42)'); g.addColorStop(1, 'rgba(40,30,20,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = y; return m;
  }
  aplicaEstilo(e) { if (e) this.estilo = e; if (this.at) { this.at.mat.map = this.at.tex[this.estilo]; this.at.mat.needsUpdate = true; } }
  // ---------- pinos e rótulos: {p:[lon,lat]} ou {xyz}, n, sub, forte, clique
  poePinos(L0) {
    this.rot.textContent = ''; this.pinos = L0.filter(x => x.xyz || (this.at && this.at.dentro(...x.p))).map(x => {
      const b = document.createElement('button'); b.className = 'pino' + (x.forte ? ' forte' : '') + (x.num ? ' num' : ''); b.type = 'button'; b.innerHTML = `<span>${x.num ? `<b>${x.num}</b>` : ''}${esc(x.n)}</span><i></i>`;
      b.onclick = () => x.clique?.(x); this.rot.append(b);
      let v; if (x.xyz) v = new T.Vector3(...x.xyz); else { const [a, c] = this.at.xz(...x.p); v = new T.Vector3(a, this.at.y(a, c) + .2, c); }
      return { ...x, b, v };
    }); return this.pinos;
  }
  ativaPino(i) { this.pinos.forEach((x, j) => x.b.classList.toggle('on', j === i)); this.pinoAt = i; }
  // ---------- rota
  tiraRota() { if (this.rota) { this.rota.g.parent?.remove(this.rota.g); this.rota = null; } }
  poeRota(pts, corR) {
    this.tiraRota(); const M = this.at, P = pts.map(p => { const [x, z] = M.xz(...p); return new T.Vector3(x, 0, z); });
    const cv = new T.CatmullRomCurve3(P, false, 'centripetal'), N = 60 * (P.length - 1), S = [], par = [0]; let ac = 0;
    for (let i = 0; i <= N; i++) { const q = cv.getPoint(i / N); q.y = M.y(q.x, q.z) + .4; if (i) { ac += q.distanceTo(S[i - 1]); if (i % 60 === 0) par.push(ac); } S.push(q); }
    for (let k = 0; k < 6; k++) for (let i = 1; i < N; i++) S[i].y = Math.max(S[i].y, (S[i - 1].y + S[i + 1].y) / 2);
    const seg = Math.min(1400, N * 3), tb = new T.TubeGeometry(new T.CatmullRomCurve3(S), seg, .15, 7), g = new T.Group();
    const m = new T.Mesh(tb, new T.MeshBasicMaterial({ color: 0xc23a18 })), f = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(S), seg, .07, 5), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .75 }));
    const cab = new T.Mesh(new T.SphereGeometry(.75, 20, 14), new T.MeshBasicMaterial({ color: 0xc23a18 })), halo = new T.Mesh(new T.SphereGeometry(1.25, 20, 14), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .45 }));
    g.add(m, f, cab, halo); this.s.add(g); this.rota = { g, m, tb, cab, halo, S, ac, par, x: 0, alvo: 0, tot: tb.index.count, seg }; this.andaRota(0, true);
  }
  andaRota(i, ja) { const r = this.rota; if (!r) return; r.alvo = r.par[i] / r.ac; r.de = r.x; r.t0 = performance.now(); r.dur = ja || reduz.matches ? 1 : 1900; }
  // ---------- câmera
  alvoDe(p) { const [x, z] = this.at.xz(...p); return [x, this.at.y(x, z), z]; }
  voa({ p, xyz, r = 60, inc = .9, giro, ms = 2200, orbita = false }) {
    const a = new T.Vector3(...(xyz || this.alvoDe(p))), o = this.cam.position.clone().sub(this.c.target), e = new T.Spherical().setFromVector3(o);
    let g = giro ?? e.theta; while (g - e.theta > Math.PI) g -= 2 * Math.PI; while (g - e.theta < -Math.PI) g += 2 * Math.PI;
    if (reduz.matches) ms = 1; this.c.autoRotate = false;
    this.voo = { a0: this.c.target.clone(), a, r0: e.radius, r, i0: e.phi, i: inc, g0: e.theta, g, t0: performance.now(), ms, arco: this.obra ? 0 : Math.min(40, this.c.target.distanceTo(a) * .55), orbita: orbita && !reduz.matches };
  }
  // ---------- construções
  ambiente(cores) { // o que o ouro e o bronze refletem
    const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128); cores.forEach((q, i) => g.addColorStop([0, .4, .5, .56, 1][i], q)); x.fillStyle = g; x.fillRect(0, 0, 64, 128);
    const s = new T.Scene(), t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; s.add(new T.Mesh(new T.SphereGeometry(50, 32, 16), new T.MeshBasicMaterial({ map: t, side: T.BackSide }))); const P = new T.PMREMGenerator(this.r), e = P.fromScene(s, .02).texture; P.dispose(); return e;
  }
  ceu() { // cúpula em degradê, com sol, lua e estrelas
    if (this.cup) return this.cup; const m = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { alto: { value: new T.Color() }, baixo: { value: new T.Color() }, sol: { value: new T.Vector3() }, corSol: { value: new T.Color() }, noite: { value: 0 } },
      vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec3 d;uniform vec3 alto,baixo,sol,corSol;uniform float noite;float h(vec3 p){return fract(sin(dot(p,vec3(12.98,78.23,37.7)))*43758.5);}void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 c=mix(baixo,alto,pow(min(1.,y*1.5),.62));float s=max(dot(n,normalize(sol)),0.);c+=corSol*(pow(s,900.)*(noite>.5?1.2:3.)+pow(s,10.)*(noite>.5?.05:.22));if(noite>.5){vec3 g=floor(n*170.);float r=h(g);vec3 f=fract(n*170.)-.5;if(r>.988&&n.y>.02)c+=vec3(.95,.93,.85)*smoothstep(.42,.0,length(f))*(.4+.6*h(g+3.));}gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}' });
    return this.cup = new T.Mesh(new T.SphereGeometry(620, 48, 32), m);
  }
  corta(p) { const o = this.obra; if (!o) return; o.teto?.forEach(m => m.visible = !p?.aberto); o.veu?.forEach(m => m.visible = !(p?.aberto > 1)); }
  hora(noite) {
    const o = this.obra; if (!o) return; this.noite = noite; const H = { deserto: [0x3f82c4, 0xf3dfc0, [90, 78, 74], 3.6, 0xffe9cb], chuva: [0x5c7489, 0xd9dcd0, [-70, 82, 96], 2.7, 0xfff0d6], cidade: [0x4a8bcb, 0xf6e6cd, [96, 84, 62], 3.4, 0xffecd0] }[o.ceu];
    const [alto, baixo, sol, f, cs] = noite ? [0x060a1c, 0x27304f, [-70, 84, 60], 1.05, 0x9fb4e6] : H, u = this.ceu().material.uniforms;
    u.alto.value.set(alto); u.baixo.value.set(baixo); u.sol.value.set(...sol); u.corSol.value.set(noite ? 0xdfe6ff : 0xffe2b0); u.noite.value = noite ? 1 : 0; this.sol.position.set(...sol); this.sol.color.set(cs); this.sol.intensity = f; this.hemi.color.set(noite ? 0x6d83bf : 0xdbe8fb); this.hemi.groundColor.set(noite ? 0x2a2430 : 0xc9a877); this.hemi.intensity = noite ? .8 : .75;
    this.s.fog = new T.Fog(baixo, o.ceu === 'chuva' ? 190 : 230, o.ceu === 'chuva' ? 540 : 640); this.amb ??= {}; const k = noite ? 'n' : 'd'; this.s.environment = this.amb[k] ??= this.ambiente(noite ? ['#0a1026', '#232c4d', '#8a6a45', '#3a2c22', '#1c1714'] : ['#5f92cf', '#dbe8f6', '#fff4dc', '#cba877', '#7a6040']);
    o.g.traverse(m => { if (m.isMesh && m.material.isMeshStandardMaterial) m.material.envMapIntensity = m.material.metalness > .5 ? 1.15 : noite ? .12 : .3; }); this.r.toneMappingExposure = noite ? 1.15 : .92; o.noite?.(noite); 
  }
  saiObra() { if (!this.obra) return; this.s.remove(this.obra.g, this.ceu()); this.obra = null; this.s.environment = null; this.s.fog = null; this.r.toneMapping = T.NoToneMapping; this.hemi.color.set(0xffffff); this.hemi.groundColor.set(0xc4bdb2); this.hemi.intensity = 1.05; this.sol.color.set(0xfff4e6); this.sol.intensity = 2.5; this.sol.castShadow = false; this.c.minDistance = 3; this.c.maxPolarAngle = 1.5; }
  async mostraObra(id) {
    this.quer = null; if (this.at) { this.s.remove(this.at.g); this.at = null; } this.tiraRota(); if (this.obra) this.s.remove(this.obra.g);
    const o = OBRAS.find(x => x.id === id); if (!o.g) { o.g = o.faz(T); o.g.traverse(m => { if (m.isMesh) { m.receiveShadow = true; m.castShadow = !m.userData.chao && !m.material.transparent; } }); }
    this.obra = o; this.s.add(o.g, this.ceu()); this.r.toneMapping = T.ACESFilmicToneMapping; const S = this.sol, k = S.shadow.camera; S.castShadow = true; Object.assign(k, { left: -100, right: 100, top: 100, bottom: -100, near: 1, far: 340 }); k.updateProjectionMatrix(); S.shadow.mapSize.set(innerWidth < 700 ? 2048 : 4096, innerWidth < 700 ? 2048 : 4096); Object.assign(S.shadow, { bias: -.0004, normalBias: .09 });
    this.c.maxDistance = 215; this.c.maxPolarAngle = 1.53; this.hora(false); return o;
  }
  quadro(t) {
    requestAnimationFrame(this.quadro); if (!this.visivel || !this.w || document.hidden) return;
    if (this.voo) {
      const v = this.voo, f = Math.min(1, (t - v.t0) / v.ms), e = suave(Math.max(0, f)); this.c.target.lerpVectors(v.a0, v.a, e);
      const s = new T.Spherical(v.r0 + (v.r - v.r0) * e + Math.sin(e * Math.PI) * v.arco, v.i0 + (v.i - v.i0) * e, v.g0 + (v.g - v.g0) * e); this.cam.position.copy(this.c.target).add(new T.Vector3().setFromSpherical(s));
      if (f >= 1) { this.voo = null; this.c.autoRotate = v.orbita; } this.cam.lookAt(this.c.target);
    } else this.c.update();
    if (this.at) { const q = this.cam.position; if (Math.abs(q.x) < L / 2 && Math.abs(q.z) < this.at.P / 2) { const h = this.at.y(q.x, q.z) + .9; if (q.y < h) { q.y = h; this.cam.lookAt(this.c.target); } } }
    const r = this.rota; if (r) {
      const f = Math.min(1, (t - r.t0) / r.dur); r.x = r.de + (r.alvo - r.de) * suave(Math.max(0, f)); r.tb.setDrawRange(0, Math.floor(r.x * r.seg) * 42);
      const q = r.x * (r.S.length - 1); let ac = r.x * r.ac, i = 1; while (i < r.S.length - 1 && ac > r.S[i].distanceTo(r.S[i - 1])) { ac -= r.S[i].distanceTo(r.S[i - 1]); i++; }
      r.cab.position.copy(r.S[i - 1]).lerp(r.S[i], Math.min(1, ac / (r.S[i].distanceTo(r.S[i - 1]) || 1))); r.halo.position.copy(r.cab.position);
      const d = this.cam.position.distanceTo(r.cab.position) / 130, pul = 1 + .25 * Math.sin(t / 300); r.cab.scale.setScalar(Math.max(.25, d)); r.halo.scale.setScalar(Math.max(.25, d) * pul);
    }
    this.obra?.anima?.(t); this.r.render(this.s, this.cam); this.rotula();
  }
  rotula() {
    const q = new T.Vector3(), usados = [];
    const L1 = this.pinos.map((p, i) => { q.copy(p.v).project(this.cam); return { p, i, x: (q.x + 1) / 2 * this.w, y: (1 - q.y) / 2 * this.h, z: q.z }; }).sort((a, b) => (b.i === this.pinoAt) - (a.i === this.pinoAt) || !!b.p.forte - !!a.p.forte || a.i - b.i);
    for (const e of L1) {
      let ok = e.z < 1 && e.x > -40 && e.x < this.w + 40 && e.y > 0 && e.y < this.h + 30; const l = e.p.larg ??= e.p.b.offsetWidth || 80;
      const cx = [e.x - l / 2, e.y - 40, e.x + l / 2, e.y + 2], bate = usados.some(u => cx[0] < u[2] && cx[2] > u[0] && cx[1] < u[3] && cx[3] > u[1]);
      e.p.b.classList.toggle('so', bate); e.p.b.style.visibility = ok ? 'visible' : 'hidden'; if (!bate && ok) usados.push(cx);
      e.p.b.style.transform = `translate(${e.x.toFixed(1)}px,${e.y.toFixed(1)}px) translate(-50%,-100%)`;
    }
  }
}
let unica; export function cena() { if (unica !== undefined) return unica; try { unica = new Cena(); } catch { unica = null; } return unica; }
export const melhorRegiao = ps => { const d = (o, s, l, n) => ps.length && ps.every(([x, y]) => x > o && x < l && y > s && y < n); return d(33.95, 30.75, 36.55, 33.7) ? 'santa' : d(29.9, 27.7, 36.5, 32.35) ? 'sinai' : 'mundo'; };
