// Construções da Bíblia em 3D, a partir das medidas do texto. 1 unidade = 1 côvado (cerca de 45 cm).
const kit = T => {
  const g = new T.Group(), M = {}, mat = (c, o = {}) => M[c + JSON.stringify(o)] ??= new T.MeshStandardMaterial({ color: c, roughness: .85, side: T.DoubleSide, ...o });
  const bota = (geo, c, x, y, z, o) => { const m = new T.Mesh(geo, mat(c, o)); m.position.set(x, y, z); g.add(m); return m; };
  const cx = (w, h, d, c, x, y, z, o) => bota(new T.BoxGeometry(w, h, d), c, x, y + h / 2, z, o);
  const cil = (r, h, c, x, y, z, o, r2 = r) => bota(new T.CylinderGeometry(r2, r, h, 20), c, x, y + h / 2, z, o);
  const chao = (w, d, c, r) => { const m = bota(new T.CylinderGeometry(r, r * 1.02, 3, 80), c, 0, -1.5, 0); m.material = new T.MeshStandardMaterial({ map: grao(T, c), roughness: 1 }); return m; };
  return { g, mat, bota, cx, cil, chao };
};
function grao(T, c) { const k = document.createElement('canvas'); k.width = k.height = 512; const x = k.getContext('2d'); x.fillStyle = '#' + c.toString(16).padStart(6, '0'); x.fillRect(0, 0, 512, 512); let s = 7; const a = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 9000; i++) { x.fillStyle = a() > .5 ? 'rgba(255,246,222,.2)' : 'rgba(95,66,34,.18)'; const r = a() ** 5 * 5 + .5; x.beginPath(); x.ellipse(a() * 512, a() * 512, r, r * .5, a() * 3, 0, 7); x.fill(); } const t = new T.CanvasTexture(k); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(3, 3); return t; }
const OURO = { metalness: .75, roughness: .32 }, BRONZE = { metalness: .6, roughness: .45 }, PRATA = { metalness: .7, roughness: .4 };
const luzes = (T, k, x, z) => { // candelabro de sete braços
  const { bota, cil } = k; cil(.5, .25, 0xd9a520, x, 0, z, OURO); cil(.08, 3, 0xd9a520, x, 0, z, OURO);
  for (const r of [.5, .95, 1.4]) { const t = bota(new T.TorusGeometry(r, .06, 8, 24, Math.PI), 0xd9a520, x, 2.6, z, OURO); t.rotation.z = Math.PI; }
  const L = []; for (const i of [-1.4, -.95, -.5, 0, .5, .95, 1.4]) { cil(.1, .15, 0xd9a520, x + i, i ? 2.55 : 2.9, z, OURO, .16); L.push(bota(new T.SphereGeometry(.1, 10, 8), 0xffc45e, x + i, i ? 2.82 : 3.17, z, { emissive: 0xff9a2e, emissiveIntensity: 2 })); }
  const p = new T.PointLight(0xffb45e, 6, 10, 1.6); p.position.set(x, 3.4, z + .2); k.g.add(p); return L;
};
const arca = (T, k, x, z, e = 1) => { const { cx, cil, bota } = k; cx(2.5 * e, 1.5 * e, 1.5 * e, 0xd9a520, x, .2, z, OURO); cx(2.6 * e, .15, 1.6 * e, 0xf0c040, x, .2 + 1.5 * e, z, OURO);
  for (const s of [-1, 1]) { const v = bota(new T.CylinderGeometry(.06, .06, 5 * e, 8), 0xd9a520, x, .7, z + s * .85 * e, OURO); v.rotation.z = Math.PI / 2; const a = bota(new T.ConeGeometry(.28 * e, .9 * e, 12), 0xf0c040, x + s * .8 * e, 2.25 * e, z, OURO); a.rotation.z = s * .25; const w = bota(new T.BoxGeometry(.95 * e, .08, .7 * e), 0xf0c040, x + s * .45 * e, 2.6 * e, z, OURO); w.rotation.z = -s * .3; bota(new T.SphereGeometry(.17 * e, 14, 10), 0xf0c040, x + s * .75 * e, 2.85 * e, z, OURO); } };
export const OBRAS = [
  { id: 'tabernaculo', n: 'O tabernáculo', d: 'A tenda do deserto, 100 por 50 côvados', ref: 'exo-26-1', capa: 'Êxodo 25 a 27', nota: 'Medidas de Êxodo 25 a 40. Formas dos querubins e detalhes de acabamento são uma interpretação.',
    faz(T) {
      const k = kit(T), { g, cx, cil, bota, chao } = k; chao(0, 0, 0xe0c9a0, 78);
      // pátio: x ao longo de 100 (leste = +x), z = 50
      const poste = (x, z) => { cil(.18, 5, 0xb08d57, x, 0, z); cil(.32, .35, 0xa9713a, x, 0, z, BRONZE); cil(.24, .3, 0xd6d6d6, x, 4.9, z, PRATA); };
      for (let i = 0; i <= 20; i++) { poste(-50 + i * 5, -25); poste(-50 + i * 5, 25); } for (let i = 1; i < 10; i++) { poste(-50, -25 + i * 5); if (i < 4 || i > 6) poste(50, -25 + i * 5); } poste(50, -10); poste(50, 10);
      const pano = (w, d, x, z) => cx(w, 4.7, d, 0xf6f1e4, x, .15, z); pano(100, .06, 0, -25); pano(100, .06, 0, 25); pano(.06, 50, -50, 0); pano(.06, 15, 50, -17.5); pano(.06, 15, 50, 17.5);
      [0x3a4fa0, 0x7a2f7d, 0xb3202c, 0xf6f1e4].forEach((c, i) => { for (let j = 0; j < 5; j++) cx(.08, 4.7, 1, c, 50, .15, -9.5 + (j * 4 + i)); });
      // altar e bacia
      cx(5, 3, 5, 0xa9713a, 28, 0, 0, BRONZE); for (const a of [-1, 1]) for (const b of [-1, 1]) { const c = bota(new T.ConeGeometry(.3, .9, 8), 0xa9713a, 28 + a * 2.2, 3.4, b * 2.2, BRONZE); } const fogo = []; for (let i = 0; i < 9; i++) fogo.push(bota(new T.ConeGeometry(.5, 1.8, 7), i % 2 ? 0xff7a1a : 0xffb52e, 28 + (i % 3 - 1) * 1.1, 3.8, (Math.floor(i / 3) - 1) * 1.1, { emissive: 0xff5a00, emissiveIntensity: 1.1 }));
      cil(1.1, .5, 0xa9713a, 14, 0, 0, BRONZE); cil(.35, 1.2, 0xa9713a, 14, .4, 0, BRONZE); cil(.7, .7, 0xa9713a, 14, 1.5, 0, BRONZE, 1.5); cil(1.4, .06, 0x6fb6d6, 14, 2.2, 0, { roughness: .1 });
      // tenda: 30 x 10 x 10, entrada a leste
      const X0 = -40, X1 = -10; for (let i = 0; i < 20; i++) for (const s of [-1, 1]) { cx(1.44, 10, .25, 0xd9a520, X0 + .75 + i * 1.5, 0, s * 5, OURO); cx(1.44, .5, .5, 0xd6d6d6, X0 + .75 + i * 1.5, 0, s * 5, PRATA); } cx(.25, 10, 10, 0xd9a520, X0, 0, 0, OURO);
      const teto = [cx(30.4, .12, 10.6, 0x3a4fa0, -25, 10, 0), cx(31, .14, 11.4, 0xcfc3ae, -25, 10.15, 0), cx(31.6, .16, 12, 0x9e3b2f, -25, 10.32, 0), cx(32, .2, 12.6, 0x5c4a3d, -25, 10.5, 0)]; for (const s of [-1, 1]) { const a = cx(32, 9.2, .15, 0x5c4a3d, -25, 1.2, s * 6.2); teto.push(a); }
      const veu = x => [0x3a4fa0, 0x7a2f7d, 0xb3202c].forEach((c, i) => { for (let j = 0; j < 4; j++) cx(.1, 9.6, .83, c, x, .1, -4.55 + (j * 3 + i) * .83); }); veu(X0 + 10); for (let i = 0; i < 5; i++) cil(.18, 10, 0xd9a520, X1, 0, -4 + i * 2, OURO);
      cx(1, 1.5, 2, 0xd9a520, -20, 0, -3.4, OURO); for (let i = 0; i < 12; i++) cil(.3, .1, 0xc98f4a, -20 + (i % 2 ? .25 : -.25), 1.5 + Math.floor(i / 4) * .11, -4 + (i % 4) * .4); cx(1, 2, 1, 0xd9a520, -28, 0, 0, OURO); const L = luzes(T, k, -20, 3.2); arca(T, k, -35, 0, 1);
      const pl = new T.PointLight(0xffd9a0, 11, 9, 1.4); pl.position.set(-35, 7, 0); g.add(pl);
      this.teto = teto; this.anima = t => { fogo.forEach((f, i) => { f.scale.y = .8 + .4 * Math.sin(t / 130 + i * 1.7); }); L.forEach((f, i) => { f.scale.y = 1.2 + .3 * Math.sin(t / 110 + i); }); }; return g;
    },
    p: [
      { t: 'O pátio', ref: 'exo-27-9', x: 'Um cercado de linho branco com cerca de 45 por 22 metros. De fora, só se via o pano branco e a fumaça.', xyz: [0, 0, 0], r: 135, inc: 1.0, giro: 1.0 },
      { t: 'A porta', ref: 'exo-27-16', x: 'Uma só entrada, virada para o nascente, com pano azul, roxo e carmesim.', xyz: [50, 3, 0], r: 34, inc: 1.35, giro: 1.45 },
      { t: 'O altar', ref: 'exo-27-1', x: 'Madeira de acácia coberta de bronze, com cinco côvados de lado e um chifre em cada canto. O fogo ficava sempre aceso.', xyz: [28, 2, 0], r: 18, inc: 1.15, giro: 1.1 },
      { t: 'A bacia', ref: 'exo-30-18', x: 'De bronze, para os sacerdotes lavarem mãos e pés antes de entrar.', xyz: [14, 1.5, 0], r: 11, inc: 1.2, giro: .9 },
      { t: 'O Lugar Santo', ref: 'exo-26-35', x: 'Dentro da tenda: o candelabro de um lado, a mesa com doze pães do outro e o altar do incenso ao fundo. A única luz vinha das lâmpadas.', xyz: [-24, 2.6, 0], r: 13, inc: 1.42, giro: 1.57, aberto: 1 },
      { t: 'O Santo dos Santos', ref: 'exo-25-10', x: 'Um cubo de dez côvados, atrás do véu, com a arca. Só o sumo sacerdote entrava, uma vez por ano.', xyz: [-35, 1.8, 0], r: 8.5, inc: 1.05, giro: .9, aberto: 1 }] },
  { id: 'arca', n: 'A arca de Noé', d: '300 por 50 por 30 côvados', ref: 'gen-6-14', capa: 'Gênesis 6 a 8', nota: 'Comprimento, largura, altura, três andares, porta e abertura vêm de Gênesis 6. A forma do casco é uma suposição: o texto só dá as medidas.',
    faz(T) {
      const k = kit(T), { g, cx, bota, cil } = k, MAD = 0x8a5a34, E = .5; // meia escala para caber na cena
      const s = new T.Shape(); s.moveTo(-75, 0); s.quadraticCurveTo(-79, 7, -78, 15); s.lineTo(78, 15); s.quadraticCurveTo(79, 7, 75, 0); s.closePath();
      const c = bota(new T.ExtrudeGeometry(s, { depth: 25, bevelEnabled: true, bevelSize: 1.2, bevelThickness: 1.2, bevelSegments: 3, curveSegments: 16 }), MAD, 0, 0, -12.5);
      for (let i = 1; i < 8; i++) for (const z of [-13.75, 13.75]) cx(154, .12, .1, 0x5f3b20, 0, i * 1.9, z); for (let i = -14; i <= 14; i++) for (const z of [-13.9, 13.9]) cx(.35, 15, .3, 0x744a29, i * 5.2, 0, z);
      cx(158, .5, 29, 0x6e4526, 0, 15, 0); const t1 = cx(150, .4, 13.8, 0x7b4d2b, 0, 17.4, 6.6), t2 = cx(150, .4, 13.8, 0x7b4d2b, 0, 17.4, -6.6); t1.rotation.x = .28; t2.rotation.x = -.28; cx(140, .9, 1, 0x3a2413, 0, 19, 0); cx(142, .3, 2.2, 0x6e4526, 0, 19.9, 0);
      cx(8, 6.5, .3, 0x3a2413, 20, 2, 13.95); const ra = cx(7.6, .3, 15, 0x7b4d2b, 20, 0, 20.5); ra.rotation.x = .17;
      const p = (x, z) => { cil(.22, .5, 0x3b4d7a, x, 0, z); cil(.2, .35, 0xd8b48a, x, .5, z); }; p(28, 24); p(30, 25); p(13, 27);
      const bicho = (x, z, e, cor) => { cx(1.6 * e, .8 * e, .7 * e, cor, x, .7 * e, z); cx(.5 * e, .6 * e, .4 * e, cor, x, 1.3 * e, z).position.x += .9 * e; for (const a of [-.6, .6]) for (const b of [-.25, .25]) cx(.15 * e, .75 * e, .15 * e, cor, x + a * e, 0, z + b * e); };
      bicho(36, 30, 1.4, 0x8d8d8d); bicho(40, 32, 1.4, 0x8d8d8d); bicho(33, 36, .9, 0xc68b4c); bicho(37, 38, .9, 0xc68b4c); bicho(24, 33, .6, 0xe8e2d6); bicho(27, 35, .6, 0xe8e2d6);
      const m = bota(new T.CylinderGeometry(105, 107, 3, 90), 0x9aa36a, 0, -1.6, 0); m.material = new T.MeshStandardMaterial({ map: grao(T, 0x9aa36a), roughness: 1 }); return g;
    },
    p: [
      { t: 'O tamanho', ref: 'gen-6-15', x: 'Perto de 135 metros de comprimento, 22 de largura e 13 de altura. Mais comprida que um campo de futebol. Repare nas pessoas perto da rampa.', xyz: [0, 6, 0], r: 235, inc: 1.12, giro: .55 },
      { t: 'A porta ao lado', ref: 'gen-6-16', x: 'Uma porta só, na lateral. No relato, quem a fecha é Deus.', xyz: [22, 4, 18], r: 38, inc: 1.3, giro: .45 },
      { t: 'A abertura no alto', ref: 'gen-6-16', x: 'O texto fala de uma abertura a um côvado do teto. Pode ser uma claraboia ou um vão de ar em toda a volta.', xyz: [-20, 18, 0], r: 48, inc: .95, giro: -.5 },
      { t: 'O casco', ref: 'gen-6-14', x: 'Madeira de gofer, palavra que só aparece aqui, coberta de betume por dentro e por fora. Não se fala de leme nem de vela: ela só flutua.', xyz: [-66, 7, 0], r: 44, inc: 1.35, giro: -1.1 }] },
  { id: 'templo', n: 'O templo de Salomão', d: '60 por 20 por 30 côvados', ref: '1ki-6-1', capa: '1 Reis 6 e 7', nota: 'Baseado em 1 Reis 6 e 7 e em templos da mesma época na Síria. Nada do edifício foi escavado, então a fachada e o pátio são uma reconstrução possível.',
    faz(T) {
      const k = kit(T), { g, cx, cil, bota, chao } = k, P = 0xe6d8ba, P2 = 0xd3c19c; chao(0, 0, 0xcdbb95, 88); cx(120, .8, 84, 0xddceab, 8, 0, 0);
      // eixo x: entrada a leste (+x). Casa de 60 x 20 x 30, pórtico de 10
      const y = .8; cx(72, 2, 32, P2, -10, y, 0); const b = y + 2, par = (w, h, d, x, z, c = P) => cx(w, h, d, c, x, b, z);
      const abre = [par(60, 30, 1.6, -12, 10.8), par(60, 30, 1.6, -12, -10.8)]; par(1.6, 30, 23, -42.8, 0); for (const s of [-1, 1]) par(1.6, 30, 7, 18, s * 7.6); cx(1.6, 14, 8.4, P, 18, b + 16, 0); const teto = [cx(63, 1.4, 25, P2, -12, b + 30, 0)];
      for (let i = 0; i < 3; i++) for (const s of [-1, 1]) cx(60, 5, 5 + i, P2, -12, b + i * 5, s * (14 + i * .5)); for (let i = 0; i < 14; i++) for (const s of [-1, 1]) cx(1.2, 1.8, .5, 0x4a3b28, -38 + i * 4, b + 22, s * 11.6);
      for (const s of [-1, 1]) cx(10, 30, 1.6, P, 23.5, b, s * 10.8); teto.push(cx(12, 1.4, 25, P2, 24, b + 30, 0)); for (let i = 0; i < 6; i++) cx(1.2, .35 * (6 - i), 16, P2, 27 + i * 1.2, y, 0);
      for (const s of [-1, 1]) { cil(1.9, 18, 0xa9713a, 31, b - 1.4, s * 7, BRONZE); const c = bota(new T.SphereGeometry(2.6, 24, 16), 0xb67d42, 31, b + 18.3, s * 7, BRONZE); c.scale.y = .9; for (let i = 0; i < 16; i++) bota(new T.SphereGeometry(.32, 8, 6), 0x9c3b2c, 31 + Math.cos(i / 8 * Math.PI) * 2.6, b + 16.9, s * 7 + Math.sin(i / 8 * Math.PI) * 2.6); }
      // dentro: ouro e cedro
      cx(58, .1, 19.8, 0xc99a3a, -12, b, 0, OURO); for (const s of [-1, 1]) cx(38, 29, .15, 0x9a6233, -1.5, b, s * 9.9); cx(.4, 29, 7, 0xd9a520, -22, b, -6.4, OURO); cx(.4, 29, 7, 0xd9a520, -22, b, 6.4, OURO); cx(20, 20, .2, 0xd9a520, -32, b, 9.7, OURO); cx(20, 20, .2, 0xd9a520, -32, b, -9.7, OURO);
      for (const s of [-1, 1]) { cil(1, 7, 0xd9a520, -34, b, s * 4.6, OURO, .55); bota(new T.SphereGeometry(.9, 18, 14), 0xf0c040, -34, b + 8.6, s * 4.6, OURO); for (const q of [-1, 1]) { const w = bota(new T.BoxGeometry(.25, 1.6, 5), 0xf0c040, -34, b + 7.2, s * 4.6 + q * 2.4, OURO); w.rotation.x = q * -.35; } }
      const k2 = { ...k, cx: (w, h, d, c, x, yy, z, o) => cx(w, h, d, c, x, yy + b, z, o), cil: (r, h, c, x, yy, z, o, r2) => cil(r, h, c, x, yy + b, z, o, r2), bota: (ge, c, x, yy, z, o) => bota(ge, c, x, yy + b, z, o) }; arca(T, k2, -34, 0, 1); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) luzes(T, { ...k2, g: { add() { } } }, -14 + i * 6, s * 6.5);
      for (const [x, i] of [[-32, 60], [-6, 70], [10, 60]]) { const l = new T.PointLight(0xffce8a, i, 34, 1.4); l.position.set(x, b + 14, 0); g.add(l); }
      // pátio: mar de bronze e altar
      cil(4.6, 4.4, 0xa9713a, 46, 2.6, -22, BRONZE, 5); cil(4.8, .1, 0x6fb6d6, 46, 7.02, -22, { roughness: .1 }); for (let i = 0; i < 12; i++) { const a = Math.floor(i / 3) * Math.PI / 2 + (i % 3 - 1) * .35, m = cx(2.6, 1.7, 1, 0x8f5d2e, 46 + Math.cos(a) * 3.6, .9, -22 + Math.sin(a) * 3.6, BRONZE); m.rotation.y = -a; }
      cx(20, 4, 20, 0xa9713a, 54, .8, 8, BRONZE); cx(16, 6, 16, 0xa9713a, 54, .8, 8, BRONZE); const F = []; for (let i = 0; i < 16; i++) F.push(bota(new T.ConeGeometry(1.1, 4, 7), i % 2 ? 0xff7a1a : 0xffb52e, 54 + (i % 4 - 1.5) * 2.6, 8.4, 8 + (Math.floor(i / 4) - 1.5) * 2.6, { emissive: 0xff5a00, emissiveIntensity: 1 }));
      const pes = (x, z) => { cil(.55, 2.4, 0xf2ead9, x, .8, z, {}, .4); bota(new T.SphereGeometry(.42, 10, 8), 0xb98a62, x, 3.6, z); }; pes(38, 3); pes(40, 5); pes(41, -14); pes(64, -6);
      this.teto = [...teto, abre[0]]; g.children.filter(m => Math.abs(m.position.z - 9.9) < .02 && m.position.x > -2).forEach(m => this.teto.push(m));
      this.anima = t => F.forEach((f, i) => { f.scale.y = .8 + .4 * Math.sin(t / 140 + i * 1.3); }); return g;
    },
    p: [
      { t: 'A casa', ref: '1ki-6-2', x: 'Uns 30 metros de comprimento, 10 de largura e 15 de altura. Menor do que se imagina: o povo ficava no pátio, e só os sacerdotes entravam.', xyz: [0, 10, 0], r: 150, inc: 1.12, giro: .95 },
      { t: 'Jaquim e Boaz', ref: '1ki-7-21', x: 'Duas colunas de bronze com nome próprio na entrada, cobertas de romãs. Ninguém sabe ao certo o que os nomes queriam dizer.', xyz: [31, 14, 0], r: 46, inc: 1.4, giro: 1.35 },
      { t: 'O mar de bronze', ref: '1ki-7-23', x: 'Um tanque de dez côvados de boca sobre doze bois, três para cada ponto cardeal.', xyz: [46, 4, -22], r: 26, inc: 1.15, giro: 2.2 },
      { t: 'O Lugar Santo', ref: '1ki-6-17', x: 'Paredes de cedro entalhadas, chão coberto de ouro e dez candelabros, cinco de cada lado.', xyz: [-6, 8, 0], r: 42, inc: 1.15, giro: .62, aberto: 1 },
      { t: 'O Santo dos Santos', ref: '1ki-6-20', x: 'Um cubo de vinte côvados com dois querubins de oliveira cobertos de ouro. As asas iam de parede a parede, por cima da arca.', xyz: [-33, 9, 0], r: 31, inc: 1.12, giro: .55, aberto: 1 }] }
];
