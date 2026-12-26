// Babbo Natale, slitta e sei renne in 3D per LONEBURDEGAZZ 2.0.
// Tutto generato da codice: nessun file di modello da scaricare.
// Misure in pixel come nel disegno 2D: x avanti, y in alto, z verso chi guarda.
import * as T from './three.min.js';
const V = (x, y, z = 0) => new T.Vector3(x, y, z), PI = Math.PI;
export const RENNE = [300, 215, 130]; // distanza dalla slitta, dalla prima fila all'ultima

/* ---------- attrezzi per modellare ---------- */
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
const hash = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
function rumore(x, y, z) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), f = t => t * t * (3 - 2 * t), u = f(x - i), v = f(y - j), w = f(z - k), m = (a, b, t) => a + (b - a) * t;
  return m(m(m(hash(i, j, k), hash(i + 1, j, k), u), m(hash(i, j + 1, k), hash(i + 1, j + 1, k), u), v), m(m(hash(i, j, k + 1), hash(i + 1, j, k + 1), u), m(hash(i, j + 1, k + 1), hash(i + 1, j + 1, k + 1), u), v), w);
}
// superficie da una griglia di punti: f(u, v) -> Vector3
function griglia(f, nu, nv, chiusa) {
  const p = [], uv = [], ix = [], q = nv + 1;
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const a = f(i / nu, j / nv); p.push(a.x, a.y, a.z); uv.push(i / nu, j / nv); }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * q + j; ix.push(a, a + 1, a + q, a + 1, a + q + 1, a + q); }
  // verso delle facce: volume con segno
  if (chiusa) {
    let vol = 0; const c = V(0, 0), n = p.length / 3; for (let i = 0; i < n; i++) { c.x += p[i * 3] / n; c.y += p[i * 3 + 1] / n; c.z += p[i * 3 + 2] / n; }
    const A = V(0, 0), B = V(0, 0), C = V(0, 0); for (let i = 0; i < ix.length; i += 3) { A.fromArray(p, ix[i] * 3).sub(c); B.fromArray(p, ix[i + 1] * 3).sub(c); C.fromArray(p, ix[i + 2] * 3).sub(c); vol += A.dot(B.cross(C)); }
    if (vol < 0) for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
  if (chiusa) { const n = g.attributes.normal, a = V(0, 0), b = V(0, 0); for (let i = 0; i <= nu; i++) { const s = i * q, e = s + nv; a.fromBufferAttribute(n, s).add(b.fromBufferAttribute(n, e)).normalize(); n.setXYZ(s, a.x, a.y, a.z); n.setXYZ(e, a.x, a.y, a.z); } }
  return g;
}
// corpo morbido lungo una linea nel piano xy. sezioni: [x, y, raggio nel piano, raggio in z, z]
function profilo(sez) {
  const c = new T.CatmullRomCurve3(sez.map(s => V(s[0], s[1], s[4] || 0)), false, 'centripetal'), r = new T.CatmullRomCurve3(sez.map(s => V(s[2], s[3])), false, 'centripetal');
  return (t, a, piu = 0) => {
    const p = c.getPoint(t), d = c.getTangent(t), e = r.getPoint(t), n = V(-d.y, d.x).normalize();
    return p.addScaledVector(n, Math.cos(a) * (Math.max(0, e.x) + piu)).add(V(0, 0, Math.sin(a) * (Math.max(0, e.y) + piu)));
  };
}
function corpo(sez, { n = 22, m = 22, punta = [.7, .7] } = {}) {
  const f = profilo(sez), K = 5, tot = n + K * 2, c = new T.CatmullRomCurve3(sez.map(s => V(s[0], s[1], s[4] || 0)), false, 'centripetal');
  const capo = t => { const s = sez[t ? sez.length - 1 : 0]; return Math.min(s[2], s[3]); };
  return griglia((u, v) => {
    const i = Math.round(u * tot), a = v * PI * 2;
    if (i >= K && i <= tot - K) return f((i - K) / n, a);
    const t = i < K ? 0 : 1, k = (t ? i - tot + K : K - i) / K * PI / 2 * .999, o = c.getPoint(t), d = c.getTangent(t).multiplyScalar((t ? 1 : -1) * capo(t) * punta[t] * Math.sin(k));
    return f(t, a).sub(o).multiplyScalar(Math.cos(k)).add(o).add(d);
  }, tot, m, true);
}
// tubo con raggio che cambia; r numero o funzione di t
function tubo(pt, r, n = 16, m = 8) {
  const c = new T.CatmullRomCurve3(pt.map(p => p.isVector3 ? p : V(...p)), false, 'centripetal'), F = c.computeFrenetFrames(n), R = typeof r === 'function' ? r : () => r;
  return griglia((u, v) => {
    const i = Math.round(u * (n + 2)), k = Math.min(n, Math.max(0, i - 1)), a = v * PI * 2, q = i === 0 || i === n + 2 ? .01 : R(k / n);
    return c.getPoint(k / n).addScaledVector(F.normals[k], Math.cos(a) * q).addScaledVector(F.binormals[k], Math.sin(a) * q);
  }, n + 2, m, true);
}
const M = (p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => new T.Matrix4().compose(V(...p), new T.Quaternion().setFromEuler(new T.Euler(...r)), V(...s));
const palla = (x, y, z, a, b = a, c = a, n = 20) => new T.SphereGeometry(1, n, Math.round(n * .7)).applyMatrix4(M([x, y, z], [0, 0, 0], [a, b, c]));
function scatola(w, h, d, r = 1.5) { // scatola smussata
  const s = new T.Shape(), a = w / 2 - r, b = h / 2 - r; s.moveTo(-a, -b); s.lineTo(a, -b); s.lineTo(a, b); s.lineTo(-a, b);
  return new T.ExtrudeGeometry(s, { depth: d - r * 2, bevelSize: r, bevelThickness: r, bevelSegments: 3 }).translate(0, 0, -(d / 2 - r));
}
// superficie pelosa: vertici mossi dal rumore
function soffice(g, forza = 1, passo = .35) {
  g = g.clone(); for (const k of Object.keys(g.attributes)) if (k !== 'position') g.deleteAttribute(k);
  g = T.mergeVertices(g, .02); g.computeVertexNormals(); const p = g.attributes.position, n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), d = forza * ((rumore(x * passo, y * passo, z * passo) - .5) * 1.6 + (rumore(x * passo * 2.7, y * passo * 2.7, z * passo * 2.7) - .5) * .9); p.setXYZ(i, x + n.getX(i) * d, y + n.getY(i) * d, z + n.getZ(i) * d); }
  g.computeVertexNormals(); return g;
}

/* ---------- materiali ---------- */
function stoffa(tipo) { // rilievo: pelo o velluto
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#808080'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < (tipo ? 5200 : 3000); i++) { const g = 70 + rnd() * 120 | 0, a = rnd() * 256, b = rnd() * 256; x.strokeStyle = `rgba(${g},${g},${g},.5)`; x.lineWidth = tipo ? 1.3 : 1; x.beginPath(); x.moveTo(a, b); x.lineTo(a + (rnd() - .5) * (tipo ? 5 : 3), b + (tipo ? 14 : 3) * rnd()); x.stroke(); }
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(tipo ? 1.6 : 4, tipo ? 2 : 4); t.anisotropy = 4; return t;
}
function materiali() {
  const S = o => new T.MeshStandardMaterial({ vertexColors: true, ...o }), F = o => new T.MeshPhysicalMaterial({ vertexColors: true, ...o });
  return {
    pelo: F({ roughness: .82, bumpMap: stoffa(1), bumpScale: 4, sheen: .4, sheenRoughness: .5, sheenColor: '#e8b98a' }),
    velluto: F({ roughness: .78, bumpMap: stoffa(0), bumpScale: 2.5, sheen: .3, sheenRoughness: .4, sheenColor: '#ff6a6a' }),
    soffice: F({ roughness: 1, sheen: .6, sheenColor: '#ffffff', sheenRoughness: .6 }),
    oro: S({ metalness: .9, roughness: .26, emissive: '#6b3d00', emissiveIntensity: .55 }),
    lacca: F({ roughness: .32, clearcoat: 1, clearcoatRoughness: .08 }),
    lucido: F({ roughness: .1, clearcoat: 1, clearcoatRoughness: .03 }),
    opaco: S({ roughness: .62, side: T.DoubleSide }),
    fiamma: new T.MeshStandardMaterial({ color: '#ffdf9a', emissive: '#ffb94a', emissiveIntensity: 2.2 }),
    naso: new T.MeshPhysicalMaterial({ color: '#b8000f', emissive: '#ff0010', emissiveIntensity: .45, roughness: .3, clearcoat: .6, envMapIntensity: .5 })
  };
}
const tinte = {}; const C = h => tinte[h] || (tinte[h] = new T.Color(h));
// raccoglie i pezzi e li fonde per materiale: poche chiamate di disegno
class Pezzi {
  constructor() { this.m = {}; }
  piu(mat, g, colore, mtx) {
    g = g.index ? g : (() => { const n = g.attributes.position.count, h = g.clone(); h.setIndex([...Array(n).keys()]); return h; })();
    const n = g.attributes.position.count, k = new Float32Array(n * 3), p = V(0, 0), no = V(0, 0), t = new T.Color();
    for (let i = 0; i < n; i++) {
      if (typeof colore === 'function') { p.fromBufferAttribute(g.attributes.position, i); no.fromBufferAttribute(g.attributes.normal, i); t.copy(colore(p, no, i)); } else t.copy(C(colore));
      k[i * 3] = t.r; k[i * 3 + 1] = t.g; k[i * 3 + 2] = t.b;
    }
    const h = new T.BufferGeometry(); h.setAttribute('position', g.attributes.position.clone()); h.setAttribute('normal', g.attributes.normal.clone());
    h.setAttribute('uv', g.attributes.uv ? g.attributes.uv.clone() : new T.Float32BufferAttribute(new Float32Array(n * 2), 2)); h.setAttribute('color', new T.BufferAttribute(k, 3)); h.setIndex([...g.index.array]);
    if (mtx) h.applyMatrix4(mtx); (this.m[mat] || (this.m[mat] = [])).push(h); return this;
  }
  fondi() { if (!this.f) this.f = Object.entries(this.m).map(([k, l]) => [k, T.mergeGeometries(l)]); return this.f; }
  gruppo(mat, dove = new T.Group()) { for (const [k, g] of this.fondi()) { const m = new T.Mesh(g, mat[k]); m.castShadow = k !== 'fiamma' && k !== 'naso'; m.receiveShadow = true; dove.add(m); } return dove; }
}
const mix = (a, b, t) => new T.Color().copy(C(a)).lerp(C(b), Math.min(1, Math.max(0, t)));
const sfuma = (a, b, t) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); }; // vale anche con a > b

/* ---------- renna ---------- */
function stampoRenna() {
  const B = '#9a5a2c', S = '#6b3a1b', L = '#ecd0a6', O = '#ffc33d', R = '#c9132b', s = {};
  const macchia = (p, n) => mix(B, S, .55 * sfuma(.35, 1, n.y) * (.7 + .5 * rumore(p.x * .15, p.y * .15, p.z * .15))).lerp(C(L), .95 * sfuma(-.25, -.8, n.y));
  // tronco
  let P = s.tronco = new Pezzi(); const sT = [[-28, 47, 7, 6.5], [-22, 47.5, 10.6, 10], [-12, 46.5, 11.6, 11.2], [0, 45.5, 10.8, 10.6], [12, 46, 11.8, 11], [22, 48, 10.4, 9]], fT = profilo(sT);
  P.piu('pelo', corpo(sT, { n: 30, m: 28 }), macchia);
  P.piu('soffice', soffice(corpo([[-31, 52, 3, 2.6], [-36, 55, 4.4, 3.4], [-41, 60, 2, 1.6]], { n: 12, m: 14 }), .9, .5), '#f6ead8');
  // gualdrappa con bordo e nappine d'oro
  const arco = 1.95, qt = (u, v) => fT(.3 + u * .42, (v * 2 - 1) * arco, 1.1);
  P.piu('velluto', griglia((u, v) => qt(u, v), 14, 26), R); P.piu('opaco', griglia((u, v) => fT(.3 + u * .42, (v * 2 - 1) * arco, .7), 14, 26), '#7d0f1e');
  const orlo = []; for (let i = 0; i <= 14; i++) orlo.push(qt(i / 14, 0)); for (let i = 1; i <= 26; i++) orlo.push(qt(1, i / 26)); for (let i = 13; i >= 0; i--) orlo.push(qt(i / 14, 1)); for (let i = 25; i >= 0; i--) orlo.push(qt(0, i / 26));
  P.piu('oro', tubo(orlo, .75, 110, 6), O);
  for (const v of [0, 1]) for (let i = 0; i <= 6; i++) { const q = qt(i / 6, v); P.piu('oro', palla(q.x, q.y - 1.6, q.z, 1.1, 1.5, 1.1, 8), O); }
  // sottopancia e finimenti
  const cint = []; for (let i = 0; i <= 30; i++) cint.push(fT(.53, i / 30 * PI * 2, .5)); P.piu('lacca', tubo(cint, .95, 48, 6), '#5d0c18');
  for (const z of [-1, 1]) P.piu('lacca', tubo([fT(.53, 1.75 * z, 1), fT(.8, 1.65 * z, 1), fT(1, 1.4 * z, .9)], .95, 14, 6), '#5d0c18');

  // collo: perno alle spalle (18, 46)
  P = s.collo = new Pezzi(); const sC = [[14, 46, 11, 8.6], [20, 54, 9.4, 7.4], [25.5, 63, 7, 5.9], [30, 72, 5.6, 5], [32, 78, 5, 4.7]], fC = profilo(sC), sc = M([-18, -46, 0]);
  P.piu('pelo', corpo(sC, { n: 22, m: 24 }), (p, n) => mix(B, S, .5 * sfuma(-.2, -.9, n.x)).lerp(C(L), sfuma(.35, .85, n.x)), sc);
  for (let i = 0; i < 26; i++) { const t = .1 + rnd() * .6, a = PI + (rnd() - .5) * 1.7, p = fC(t, a, -.8), q = fC(Math.max(0, t - .22), a, 1.6 + rnd() * 1.4), e = fC(Math.max(0, t - .34), a, 1.6); P.piu('soffice', tubo([p, q, e], u => 2.1 * Math.sin(PI * (.25 + u * .74)) + .08, 7, 6), rnd() < .5 ? '#f4e3c6' : '#ead2aa', sc); }
  const giro = []; for (let i = 0; i <= 32; i++) giro.push(fC(.36, i / 32 * PI * 2, 1.6)); P.piu('lacca', tubo(giro, 1.9, 48, 8), R, sc);
  for (let i = 0; i < 9; i++) { const q = fC(.33, PI + (i - 4) * .52, 4); P.piu('oro', palla(q.x, q.y, q.z, 2.1, 2.1, 2.1, 12), O, sc); P.piu('opaco', palla(q.x, q.y - 1.5, q.z, 1.1, .8, 1.1, 8), '#4d3205', sc); }

  // testa: perno alla nuca (31, 76)
  const testa = capo => {
    const P = new Pezzi(), t = M([-31, -76, 0]), sH = [[25, 79.5, 5, 4.6], [31, 79.2, 8, 7.3], [38, 77.8, 8, 7.4], [46, 74.6, 6.4, 5.8], [54, 71.6, 5.4, 4.9], [60.5, 69.6, 5, 5]], fH = profilo(sH);
    P.piu('pelo', corpo(sH, { n: 26, m: 26, punta: [.8, .75] }), (p, n) => mix('#a8662f', S, .45 * sfuma(.5, 1, n.y)).lerp(C(L), Math.max(sfuma(-.1, -.7, n.y), sfuma(50, 58, p.x + rumore(p.x, p.y, p.z) * 2) * .95)), t);
    for (const z of [-1, 1]) {
      // occhio grande, palpebra, ciglia, riflesso
      const o = fH(.42, .93 * z, -1.3); P.piu('lucido', palla(o.x, o.y, o.z, 2.9, 3.4, 2.2, 18), '#160d08', t);
      P.piu('lucido', palla(o.x + 1.1, o.y + 1.4, o.z + 1.75 * z, .85, .95, .55, 10), '#ffffff', t); P.piu('lucido', palla(o.x - .9, o.y - 1.2, o.z + 1.85 * z, .4, .4, .3, 8), '#d8e8ff', t);
      P.piu('pelo', tubo([[o.x - 3.3, o.y + .8, o.z + .6 * z], [o.x - .6, o.y + 3.6, o.z + .9 * z], [o.x + 3, o.y + 1.6, o.z + .8 * z]], u => .9 * Math.sin(PI * (.12 + u * .76)), 10, 7), '#4b2712', t);
      // orecchio
      const f = (k, c, r, mat) => P.piu(mat, corpo([[0, 0, 1.4, 1.6], [4, .4, r, 3.6 * k], [9, .8, r * .8, 3.4 * k], [14, .6, .35, .5]], { n: 12, m: 14 }), c, t.clone().multiply(M([27, 82.5, 5.2 * z], [0, z * (PI - 2.0), .42]))); f(1, B, 1.5, 'pelo');
      P.piu('soffice', corpo([[2, 0, .8, 1], [6, .2, 1, 2.3], [11, .6, .4, .6]], { n: 10, m: 10 }), '#e7b9a0', t.clone().multiply(M([27, 83.2, 5.2 * z], [0, z * (PI - 2.0), .42]).multiply(M([1, .75, .3]))));
      // palco: ramo principale e punte
      const c = p => mix('#7a5328', '#e6c994', sfuma(84, 114, p.y)), ramo = (l, a, b) => P.piu('opaco', tubo(l.map(q => [q[0], q[1], q[2] * z]), u => a + (b - a) * u + (u < .06 ? .5 : 0), 14, 8), c, t);
      ramo([[29, 84.5, 3.6], [24.5, 92, 8], [18.5, 101, 12.5], [19.5, 110, 15], [24, 118, 14.5]], 1.9, .55); ramo([[24, 93, 8.5], [29, 97.500, 11], [32, 104, 12.5]], 1.4, .45); ramo([[19, 101.500, 12.6], [13, 105, 15.5], [10, 112, 16.5]], 1.3, .4); ramo([[28.500, 86, 4.2], [35, 89.500, 5.6], [39.5, 95, 5.4]], 1.3, .4); ramo([[19.5, 109, 15], [16, 113.500, 18], [16, 118, 18.5]], 1, .35);
      // briglia
      P.piu('lacca', tubo([fH(.71, .95 * z, .5), fH(.55, 1.45 * z, .55), fH(.3, 1.35 * z, .5), fH(.12, .8 * z, .4)], .75, 18, 6), R, t); const b = fH(.71, 1.35 * z, .9); P.piu('oro', palla(b.x, b.y, b.z, 1.4, 1.4, .8, 10), O, t);
      P.piu('opaco', tubo([fH(1, 2.05 * z, .1), fH(.88, 2.02 * z, .12), fH(.76, 1.85 * z, .16)], u => .42 * (1 - u * .6), 10, 5), '#5a3018', t); // sorriso
    }
    const m = []; for (let i = 0; i <= 26; i++) m.push(fH(.71, i / 26 * PI * 2, .5)); P.piu('lacca', tubo(m, .85, 40, 6), R, t);
    for (let i = 0; i < 9; i++) { const q = [27 + rnd() * 5, 86, (rnd() - .5) * 5]; P.piu('soffice', tubo([q, [q[0] + 3, 89.5 + rnd() * 1.5, q[2] * 1.2], [q[0] + 7.5, 88 + rnd() * 2, q[2] * 1.4]], u => 1.35 * Math.sin(PI * (.25 + u * .74)), 7, 6), '#8a4f26', t); }
    if (capo) { P.piu('naso', palla(65.4, 71.6, 0, 4.3, 4, 4.3, 24), '#ffffff', t); P.piu('lucido', palla(67.4, 74, 1.8, .9, .7, .9, 8), '#ffd5da', t); } else { P.piu('lucido', palla(65, 71.4, 0, 3, 2.7, 3.4), '#1a100b', t); }
    return P;
  };
  s.testa = testa(0); s.testaCapo = testa(1);
  // zampe: coscia e stinco con zoccolo
  s.coscia = [new Pezzi().piu('pelo', corpo([[1.5, 3, 8.2, 5], [.5, -5, 6.2, 4.2], [0, -12, 3.7, 3], [0, -18, 2.9, 2.6]], { n: 16, m: 16 }), B), new Pezzi().piu('pelo', corpo([[0, 3, 6, 4.4], [0, -5, 4.7, 3.7], [0, -12, 3.2, 2.8], [0, -18, 2.8, 2.5]], { n: 16, m: 16 }), B)];
  s.stinco = new Pezzi().piu('pelo', corpo([[0, 0, 2.8, 2.5], [0, -6, 2.1, 1.9], [0, -11.5, 2.2, 2.1]], { n: 12, m: 12 }), p => mix(B, '#3b1f10', sfuma(-3, -10, p.y)))
    .piu('soffice', soffice(palla(0, -11.6, 0, 3, 2, 2.9, 14), .8, .8), '#f1dfc2').piu('lucido', new T.CylinderGeometry(2.3, 3.5, 5, 14), '#24160e', M([.5, -15.2, 0], [0, 0, .12]));
  return s;
}
class Renna {
  constructor(st, mat, capo) {
    const g = this.g = new T.Group(), c = this.c = new T.Group(); g.add(c); st.tronco.gruppo(mat, c);
    this.collo = new T.Group(); this.collo.position.set(18, 46, 0); st.collo.gruppo(mat, this.collo); c.add(this.collo);
    this.testa = new T.Group(); this.testa.position.set(13, 30, 0); (capo ? st.testaCapo : st.testa).gruppo(mat, this.testa); this.collo.add(this.testa);
    this.zampe = [[-19, 40, 6.4, 0, 0], [-19, 40, -6.4, .7, 0], [18.5, 39.5, 5.8, PI, 1], [18.5, 39.5, -5.8, PI + .7, 1]].map(([x, y, z, f, a]) => { const h = new T.Group(), k = new T.Group(); h.position.set(x, y, z); k.position.y = -18; st.coscia[a].gruppo(mat, h); st.stinco.gruppo(mat, k); h.add(k); c.add(h); return { h, k, f, a }; });
    this.capo = capo; this.passo = 0;
  }
  muovi(p, volo) {
    const c = this.c; c.position.y = 1 + 4 * Math.max(0, Math.sin(p + .6)); c.rotation.z = -.075 * Math.sin(p);
    this.collo.rotation.z = .1 * Math.sin(p + .5) + volo * .04; this.testa.rotation.z = -.09 * Math.sin(p + 1.4); this.testa.rotation.y = .05 * Math.sin(p * .31 + this.g.position.z);
    for (const l of this.zampe) {
      const q = p + l.f, s = .08 + (.62 + volo * .1) * Math.sin(q), k = .12 + 1.2 * Math.pow(Math.max(0, -Math.cos(q)), 1.2);
      l.h.rotation.z = l.a ? -s : -s + .16; l.k.rotation.z = l.a ? -k : -k * .85 - .22;
    }
  }
}

/* ---------- slitta ---------- */
function curvaSlitta(pts, n) { return new T.CatmullRomCurve3(pts.map(p => V(p[0], p[1])), false, 'centripetal').getSpacedPoints(n); }
function creaSlitta(mat) {
  const P = new Pezzi(), O = '#ffc33d', R = '#c40f26', L = 27, g = new T.Group();
  // sagoma: orlo superiore (dallo schienale al ricciolo) e fondo
  const sopra = curvaSlitta([[-72, 66], [-62, 73.5], [-49, 72], [-41, 62], [-34, 49], [-22, 41], [-6, 38.5], [14, 38], [31, 39.5], [43, 46], [50, 56.500], [56, 62], [63, 60.500], [66, 53]], 46);
  const sotto = curvaSlitta([[-72, 66], [-75, 52], [-73, 36], [-64, 22], [-50, 14], [-34, 12], [0, 12], [32, 12], [49, 14.5], [60, 24], [65.500, 38], [66, 53]], 46);
  const lato = (a, b, sp) => { const s = new T.Shape(); a.forEach((p, i) => i ? s.lineTo(p.x, p.y) : s.moveTo(p.x, p.y)); b.slice(0, -1).reverse().forEach(p => s.lineTo(p.x, p.y)); return new T.ExtrudeGeometry(s, { depth: sp, bevelSize: .9, bevelThickness: .9, bevelSegments: 2 }); };
  for (const z of [-1, 1]) {
    const m = M([0, 0, z > 0 ? L - 3 : -L]); P.piu('lacca', lato(sopra, sotto, 3), p => mix('#8f0a1b', R, sfuma(10, 46, p.y)), m);
    // fascia bassa in rilievo
    const a = curvaSlitta([[-69, 44], [-62, 30], [-48, 24], [-30, 22.500], [28, 22.500], [45, 24.5], [55, 31], [60.500, 40]], 40), b = curvaSlitta([[-69, 44], [-68, 34], [-60, 23], [-48, 16.5], [-32, 15], [30, 15], [47, 17], [57, 27], [60.500, 40]], 40);
    P.piu('lacca', lato(a, b, 1.2), '#7a0716', M([0, 0, z > 0 ? L + .2 : -L - 1.4]));
    P.piu('oro', tubo(sopra.map(p => V(p.x, p.y, z * (L - 1.5))), 2.1, 90, 10), O); P.piu('oro', tubo(sotto.map(p => V(p.x, p.y, z * (L - .3))), 1.2, 80, 8), O); P.piu('oro', tubo(a.map(p => V(p.x, p.y, z * (L + 1.4))), .8, 60, 6), O);
    // volute
    const vol = (cx, cy, r, vr, a0) => { const l = []; for (let i = 0; i <= 26; i++) { const t = i / 26, q = a0 + vr * t * PI * 3.2; l.push(V(cx + Math.cos(q) * r * (1 - t * .85), cy + Math.sin(q) * r * (1 - t * .85), z * (L + 1.1))); } P.piu('oro', tubo(l, u => 1.05 - u * .45, 44, 6), O); P.piu('oro', palla(l[26].x, l[26].y, z * (L + 1.1), 1.7, 1.7, 1.2, 10), O); };
    vol(-55, 53, 10, 1, -1.2); vol(51, 44.5, 7.500, -1, 4); 
    // stella
    const st = new T.Shape(); for (let i = 0; i < 10; i++) { const q = i * PI / 5 + PI / 2, r = i % 2 ? 3 : 7; i ? st.lineTo(Math.cos(q) * r, Math.sin(q) * r) : st.moveTo(0, r); } P.piu('oro', new T.ExtrudeGeometry(st, { depth: .6, bevelSize: .6, bevelThickness: 1.2, bevelSegments: 1 }), O, M([-8, 30.500, z > 0 ? L + .5 : -L - 1.2]));
    for (const x of [-34, -24, 8, 18, 28]) P.piu('oro', palla(x, 30.500, z * (L + .3), 1.5, 1.5, 1.1, 10), O);
    // pattino e sostegni
    const pat = [[-78, 7], [-72, 2.800], [-50, 2], [0, 2], [46, 2], [64, 4.500], [75, 13], [78, 25], [73, 34], [65.500, 33.500], [64, 27], [67.500, 25]].map(p => V(p[0], p[1], z * 21)); P.piu('oro', tubo(pat, u => 2.3 - (u > .9 ? (u - .9) * 9 : 0), 90, 10), O);
    for (const x of [-46, -6, 34]) { P.piu('oro', tubo([[x - 4, 2, z * 21], [x - 2, 7, z * 21], [x, 14, z * 19]], u => 1.5 + u * .8, 8, 8), '#e0a02c'); P.piu('oro', tubo([[x + 5, 2, z * 21], [x + 3, 7, z * 21], [x, 14, z * 19]], u => 1.1 + u * .6, 8, 8), '#e0a02c'); }
  }
  for (const x of [-46, -6, 34]) P.piu('oro', tubo([[x, 9, -20], [x, 9, 20]], 1.4, 4, 8), '#e0a02c');
  // guscio: fondo, schienale e ricciolo davanti
  P.piu('lacca', griglia((u, v) => { const p = sotto[Math.round(u * 46)]; return V(p.x, p.y, (v * 2 - 1) * (L - 1)); }, 46, 2), R); const din = sotto.map((p, i) => { const a = sotto[Math.max(0, i - 1)], b = sotto[Math.min(46, i + 1)], d = V(b.x - a.x, b.y - a.y).normalize(); return V(p.x - d.y * 2.5, p.y + d.x * 2.5); });
  P.piu('velluto', griglia((u, v) => { const p = din[Math.round(u * 46)]; return V(p.x, p.y, (1 - v * 2) * (L - 2)); }, 46, 2), '#7e1522');
  P.piu('oro', tubo([[-72, 66, -L + 1], [-72, 66, L - 1]], 2.1, 4, 10), O); P.piu('oro', tubo([[66, 53, -L + 1], [66, 53, L - 1]], 2.1, 4, 10), O);
  // sedile imbottito
  P.piu('velluto', scatola(30, 9, 48, 3), '#8d1626', M([0, 28, 0])); P.piu('velluto', scatola(7, 30, 48, 3), '#8d1626', M([-19, 44, 0], [0, 0, .12]));
  // sacco: iuta con pieghe, bocca arricciata, cordone
  const sS = [[-46, 22, 15, 17], [-47, 34, 21.500, 21.500], [-47, 50, 22.5, 22.5], [-46, 66, 19, 20], [-44.500, 77, 13.5, 14], [-44, 82, 11, 11.500], [-44, 88, 14, 14.5]], fS = profilo(sS), sc = new Pezzi();
  let gs = corpo(sS, { n: 34, m: 44, punta: [.3, .01] }); { const p = gs.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), x = p.getX(i) + 45, z = p.getZ(i), a = Math.atan2(z, x), k = sfuma(48, 82, y), d = 1 + .055 * k * Math.sin(a * 13) + .06 * (rumore(x * .09 + 9, y * .09, z * .09 + 5) - .5) * 2; p.setX(i, x * d - 45); p.setZ(i, z * d); } gs.computeVertexNormals(); }
  sc.piu('pelo', gs, p => mix('#7d5426', '#c4914f', sfuma(24, 80, p.y) * .8 + rumore(p.x * .3, p.y * .3, p.z * .3) * .25)); const cor = []; for (let i = 0; i <= 36; i++) cor.push(fS(.8, i / 36 * PI * 2, .8)); sc.piu('oro', tubo(cor, 1.4, 50, 8), O);
  for (const k of [[-31.5, 74, 7], [-31, 72, 10.5]]) sc.piu('oro', tubo([[-33, 82, 5], [k[0], 79, k[2]], [k[0], k[1] - 2, k[2] + 1.5]], .85, 10, 6), O).piu('oro', palla(k[0], k[1] - 3.5, k[2] + 1.5, 2, 2.6, 2, 10), O);
  const pacco = (p, r, d, c, n) => { const m = M(p, r); sc.piu('lacca', scatola(d[0], d[1], d[2], .8), c, m); sc.piu('lacca', scatola(d[0] + .7, d[1] + .7, 4, .4), n, m); sc.piu('lacca', scatola(4, d[1] + .7, d[2] + .7, .4), n, m); for (const s of [-1, 1]) sc.piu('lacca', tubo([[0, d[1] / 2, 0], [s * 4, d[1] / 2 + 4.500, 1], [s * 7, d[1] / 2 + 2.500, 0], [s * 3.500, d[1] / 2 + .6, -.6], [0, d[1] / 2 + .4, 0]], 1.05, 18, 7), n, m); sc.piu('lacca', palla(0, d[1] / 2 + 1, 0, 1.8, 1.5, 1.8, 10), n, m); };
  pacco([-53, 93, 6], [.12, .4, .25], [17, 17, 15], '#1f6fd0', '#ffffff'); pacco([-36, 91, -7], [-.1, -.3, -.22], [16, 16, 15], '#1f9a4b', '#ffcf4a'); pacco([-55, 90, -9], [-.2, .2, .3], [12, 13, 12], '#7a3fc4', '#ffd76a');
  // bastoncino di zucchero a strisce
  const bas = tubo([[-43, 82, 11], [-41.500, 100, 12], [-40.500, 108, 12.500], [-36, 113, 13], [-31, 109.500, 13.500], [-31, 105, 13.500]], 1.95, 64, 14), bu = bas.attributes.uv; sc.piu('lacca', bas, (p, n, i) => Math.sin((bu.getX(i) * 11 + bu.getY(i)) * PI * 2) > 0 ? C('#e0182e') : C('#ffffff'));
  // orsacchiotto che spunta dal sacco
  const or = '#b57a42', o2 = '#e9c794'; sc.piu('pelo', palla(-36, 87, 8, 6.500, 7, 6.500), or).piu('pelo', palla(-34.5, 98, 9, 6.200, 5.800, 6.200), or).piu('soffice', palla(-30, 96.500, 11.5, 3, 2.400, 3), o2);
  for (const z of [-1, 1]) { const dx = -z * 2.6; sc.piu('pelo', palla(-36 + dx * .8, 103, 9 + z * 4.600, 2.500, 2.500, 2.200, 12), or); } sc.piu('lucido', palla(-28.500, 98.900, 8.7, .8, .9, .8, 8), '#120b07').piu('lucido', palla(-31, 98.900, 14.3, .8, .9, .8, 8), '#120b07').piu('lucido', palla(-27.600, 97.300, 12.8, .9, .7, .9, 8), '#120b07').piu('pelo', palla(-29, 88, 14, 2.700, 4.200, 2.700, 12), or);
  P.piu('soffice', scatola(1, 1, 1, .2), '#fff', M([0, 14, 0]));
  P.gruppo(mat, g); const sacco = new T.Group(); sacco.position.set(-45, 30, 0); const interno = sc.gruppo(mat); interno.position.set(45, -30, 0); sacco.add(interno); g.add(sacco);
  // lanterne sul ricciolo davanti
  const lan = new Pezzi(); for (const z of [-1, 1]) { const m = M([66, 0, z * 21]); lan.piu('fiamma', new T.CylinderGeometry(3.6, 4.4, 9.500, 6), '#ffffff', m.clone().multiply(M([0, 63, 0]))); for (const [a, b, h, y, c] of [[4.200, 5.600, 1.800, 57.600, 0], [5.400, 4.600, 1.300, 68.300, 0], [.8, 4.800, 4.200, 71, 0]]) lan.piu('oro', new T.CylinderGeometry(a, b, h, 6), '#c98a1e', m.clone().multiply(M([0, y, 0]))); for (let i = 0; i < 6; i++) { const q = i * PI / 3; lan.piu('oro', tubo([[Math.sin(q) * 4.500, 58, Math.cos(q) * 4.500], [Math.sin(q) * 4, 68, Math.cos(q) * 4]], .42, 3, 5), '#c98a1e', m); } lan.piu('oro', new T.TorusGeometry(1.700, .45, 6, 16), '#c98a1e', m.clone().multiply(M([0, 74.300, 0]))); }
  lan.gruppo(mat, g); return { g, sacco };
}

/* ---------- Babbo Natale ---------- */
function creaBabbo(mat) {
  const g = new T.Group(), R = '#d5122a', W = '#fbfdff', PE = '#f3b78e';
  // gambe sedute e stivali
  let P = new Pezzi(); for (const z of [-1, 1]) P.piu('velluto', corpo([[-2, 37, 9.500, 9], [13, 41, 9, 8.500], [25, 41.500, 7.800, 7.500]], { n: 14, m: 18 }), R, M([0, 0, z * 10.500])).piu('velluto', corpo([[26, 41, 7.500, 7.200], [29, 33, 6.500, 6.500]], { n: 8, m: 18 }), R, M([0, 0, z * 10.500])).piu('soffice', soffice(new T.TorusGeometry(6, 2.600, 12, 34).rotateX(PI / 2).applyMatrix4(M([29.500, 31, z * 10.500])), 1, .5), W).piu('lucido', corpo([[29.500, 30, 6, 6], [30, 20, 6, 6], [35, 16.500, 5, 5.700], [42, 16.500, 4, 5]], { n: 16, m: 18 }), '#14161b', M([0, 0, z * 10.500]));
  P.gruppo(mat, g);
  const t = new T.Group(); t.position.set(0, 36, 0); g.add(t); const giu = M([0, -36, 0]); P = new Pezzi(); // busto: perno al bacino
  const sB = [[-1, 33, 21, 20], [1, 43, 24, 22.500], [1, 54, 22.500, 21.500], [0, 65, 18, 18.500], [1, 74, 12.500, 13.500], [3, 79, 8, 8.500]], fB = profilo(sB);
  P.piu('velluto', corpo(sB, { n: 30, m: 34 }), R, giu);
  const fascia = (t0, t1, a0, a1, o) => griglia((u, v) => fB(t0 + (t1 - t0) * u, a0 + (a1 - a0) * v, o), 30, 24);
  P.piu('soffice', soffice(tubo(Array.from({ length: 18 }, (_, i) => fB(.08 + i / 17 * .84, PI, -.2)), 2.700, 70, 16), 1, .5), W, giu); // bordo davanti
  const orl = []; for (let i = 0; i <= 40; i++) orl.push(fB(.09, i / 40 * PI * 2, .6)); P.piu('soffice', soffice(tubo(orl, 3.400, 120, 14), 1, .5), W, giu);
  P.piu('lucido', fascia(.3, .46, 0, PI * 2, 3.100), '#171a20', giu); for (const k of [.3, .46]) { const l = []; for (let i = 0; i <= 40; i++) l.push(fB(k, i / 40 * PI * 2, 2.600)); P.piu('lucido', tubo(l, .8, 80, 6), '#171a20', giu); }
  const fb = fB(.38, PI, 3.700), q = giu.clone().multiply(M([fb.x, fb.y, 0], [0, 0, -.06])); for (const [y, z, h, w] of [[5.200, 0, 2.200, 14], [-5.200, 0, 2.200, 14], [0, 6, 12.500, 2.200], [0, -6, 12.500, 2.200], [0, 1.500, 1.600, 9]]) P.piu('oro', scatola(2, h, w, .6), '#ffc33d', q.clone().multiply(M([0, y, z])));
  P.piu('soffice', soffice(new T.TorusGeometry(9.500, 4.400, 16, 56).rotateX(PI / 2).applyMatrix4(M([3, 77, 0], [0, 0, -.15])), 1.300, .45), W, giu); P.gruppo(mat, t);

  // testa: perno al collo (4, 78)
  const h = new T.Group(); h.position.set(4, 42, 0); t.add(h); const su = M([-4, -78, 0]); P = new Pezzi(); const cx = 5, cy = 91;
  P.piu('soffice', palla(cx, cy, 0, 12.800, 13.200, 12.600, 30), (p, n) => mix(PE, '#e98872', .75 * Math.exp(-((p.y - 87.500) ** 2) / 10 - ((Math.abs(p.z) - 7) ** 2) / 9) * (n.x > 0 ? 1 : 0)), su);
  P.piu('soffice', palla(cx + 13.300, 88.800, 0, 3.500, 3.200, 3.700), '#ec8f78', su); for (const z of [-1, 1]) P.piu('soffice', palla(cx + 9.200, 87.200, z * 6.300, 3.600, 3, 3.600), '#f0a083', su).piu('soffice', palla(cx - .5, 89, z * 12.600, 2.200, 3.300, 1.500, 12), '#eda987', su);
  // barba: base piena e ciocche su quattro giri
  P.piu('soffice', soffice(palla(cx + 4, 78.500, 0, 11, 11, 11.500, 40), 1.200, .3), '#e9f0f7', su);
  for (let k = 0; k < 4; k++) { const n = 17 - k * 2; for (let i = 0; i < n; i++) { const a = (i / (n - 1) - .5) * (3.700 - k * .45) + (k % 2) * .08, ca = Math.cos(a), sa = Math.sin(a), y0 = 88.500 - k * 3.400 + (1 - ca) * 2.500, lu = 12 + 7 * Math.max(0, ca) + rnd() * 2.5, rr = 12.300 + k * .5, sg = (rnd() - .5) * 5; P.piu('soffice', tubo([[cx + 1 + ca * rr * .95, y0, sa * rr], [cx + 2 + ca * (rr + 3.500), y0 - lu * .4, sa * (rr + 2.200) + sg * .25], [cx + 3.500 + ca * (rr + 1.500), y0 - lu * .8, sa * rr * .82 + sg * .7], [cx + 5 + ca * (rr + 2.500), y0 - lu, sa * rr * .6 + sg]], u => 3.300 * Math.pow(Math.sin(PI * (.16 + u * .83)), .8), 13, 9), rnd() < .5 ? '#ffffff' : '#edf3f9', su); } }
  for (let i = 0; i < 15; i++) { const a = PI + (i / 14 - .5) * 2.700, ca = Math.cos(a), sa = Math.sin(a); P.piu('soffice', tubo([[cx + ca * 12, 95, sa * 12], [cx + ca * 14.500, 87, sa * 14], [cx + ca * 13, 79 - rnd() * 2, sa * 12.500]], u => 3.400 * Math.pow(Math.sin(PI * (.2 + u * .78)), .8), 10, 8), '#f2f6fb', su); }
  // baffi, bocca, sopracciglia
  for (const z of [-1, 1]) { for (const [d, r] of [[0, 2.900], [1.900, 2.300], [-1.700, 2]]) P.piu('soffice', tubo([[cx + 13.500, 85.700 - d * .3, z * .8], [cx + 14.500, 84.300 - d * .6, z * 5], [cx + 11.300, 82.700 - d, z * 10], [cx + 8, 85 - d * 1.100, z * 14]], u => r * Math.pow(Math.sin(PI * (.2 + u * .79)), .75), 18, 10), '#ffffff', su); P.piu('soffice', tubo([[cx + 12.400, 98.300, z * 2], [cx + 11.800, 99.800, z * 5.500], [cx + 8.500, 98.200, z * 9.600]], u => 1.700 * Math.sin(PI * (.18 + u * .74)), 10, 8), '#ffffff', su); }
  P.piu('opaco', palla(cx + 13.300, 81.500, 0, 2, 1.700, 3.400, 14), '#7c1f22', su).piu('soffice', palla(cx + 14, 80.400, 0, 1.800, 1.100, 3, 14), '#e07a70', su);
  // occhiali da sole
  for (const z of [-1, 1]) { const s = new T.Shape(); s.moveTo(-4.900, 3); s.lineTo(4.900, 3); s.quadraticCurveTo(5.300, -2.500, 1.800, -3.900); s.quadraticCurveTo(-3.500, -4.800, -4.900, 3); const e = new T.ExtrudeGeometry(s, { depth: .8, bevelSize: .7, bevelThickness: .7, bevelSegments: 3, curveSegments: 12 }); if (z < 0) e.applyMatrix4(M([0, 0, 0], [0, PI, 0])).translate(0, 0, .8); P.piu('lucido', e, '#0a0d13', su.clone().multiply(M([cx + 12, 93.400, z * 6], [0, PI / 2 - z * .24, 0]))); P.piu('lucido', tubo([[cx + 11, 95.600, z * 11], [cx + 3, 95.500, z * 13.900], [cx - 2, 94, z * 13.300]], .75, 10, 6), '#0a0d13', su); }
  P.piu('lucido', tubo([[cx + 13, 95, -2], [cx + 13.800, 95.500, 0], [cx + 13, 95, 2]], .8, 8, 6), '#0a0d13', su);
  // cappello
  P.piu('velluto', corpo([[cx - 1.500, 99, 13.300, 13.300], [cx - 2, 106, 12, 12], [cx - 4, 113, 9.500, 9.500]], { n: 14, m: 28, punta: [.1, .9] }), R, su);
  P.piu('soffice', soffice(new T.TorusGeometry(12.600, 4, 18, 70).rotateX(PI / 2).applyMatrix4(M([cx - .8, 100.300, 0], [0, 0, .1])), 1.500, .45), W, su); P.gruppo(mat, h);
  const punta = new T.Group(); punta.position.set(cx - 8, 33, 0); h.add(punta); P = new Pezzi();
  P.piu('velluto', corpo([[2, -7, 12.500, 12.500], [-1, 0, 11, 11], [-7, 5, 8.600, 8.600], [-15, 5, 6.200, 6.200], [-22, -1, 4, 4], [-26, -9, 2.400, 2.400]], { n: 22, m: 24 }), (p, n) => mix(R, '#a50d1f', .5 * rumore(p.x * .3, p.y * .3, p.z * .3)));
  P.piu('soffice', soffice(palla(-27.500, -13, 0, 6.200, 6.200, 6.200, 40), 1.900, .5), W); P.gruppo(mat, punta);

  // braccia: due segmenti da 21, guanto con pollice
  const braccio = z => {
    const a = new T.Group(), b = new T.Group(), m = new T.Group(); new Pezzi().piu('velluto', corpo([[0, 0, 8, 8], [0, 9, 7.500, 7.500], [0, 21, 6.700, 6.700]], { n: 12, m: 18 }), R).gruppo(mat, a);
    new Pezzi().piu('velluto', corpo([[0, 0, 6.700, 6.700], [0, 9, 6.900, 6.900], [0, 16, 7.300, 7.300]], { n: 12, m: 18, punta: [.8, .1] }), R).piu('soffice', soffice(new T.TorusGeometry(5.900, 3, 14, 44).rotateX(PI / 2).translate(0, 16.500, 0), 1.200, .5), W).gruppo(mat, b);
    new Pezzi().piu('velluto', corpo([[0, 0, 4, 4.500], [0, 5, 4.200, 6], [0, 10, 3.600, 5.600], [0, 13, 2.500, 4]], { n: 14, m: 18 }), '#168a45').piu('velluto', corpo([[0, 2, 2.300, 2.300], [0, 6, 2.500, 2.500], [0, 9, 2, 2]], { n: 10, m: 12 }), '#168a45', M([0, 1, -z * 3], [-z * .75, 0, 0])).gruppo(mat, m);
    t.add(a, b, m); return { a, b, m, z };
  };
  return { g, t, h, punta, vicino: braccio(1), lontano: braccio(-1) };
}
const SU = V(0, 1), _a = V(0, 0), _b = V(0, 0), _c = V(0, 0), _d = V(0, 0);
function piega(br, sp, ma, polo, giro) { // cinematica inversa: spalla, mano, verso del gomito
  const L = 21; _a.copy(ma).sub(sp); const d = Math.min(_a.length(), L * 1.97); _a.normalize(); _b.copy(polo).addScaledVector(_a, -polo.dot(_a)).normalize();
  _c.copy(sp).addScaledVector(_a, d / 2).addScaledVector(_b, Math.sqrt(L * L - d * d / 4)); _d.copy(sp).addScaledVector(_a, d);
  br.a.position.copy(sp); br.a.quaternion.setFromUnitVectors(SU, _b.copy(_c).sub(sp).normalize()); br.b.position.copy(_c); br.b.quaternion.setFromUnitVectors(SU, _b.copy(_d).sub(_c).normalize());
  br.m.position.copy(_c).addScaledVector(_b, 18.500); br.m.quaternion.copy(br.b.quaternion); br.m.rotateY(giro);
}
// corda elastica ricalcolata a ogni fotogramma
class Corda {
  constructor(r, mat, colore) { this.r = r; this.n = 14; this.k = 6; const N = (this.n + 1) * (this.k + 1), g = this.geo = new T.BufferGeometry(), ix = [], q = this.k + 1; this.p = new T.BufferAttribute(new Float32Array(N * 3), 3); this.no = new T.BufferAttribute(new Float32Array(N * 3), 3); const c = new Float32Array(N * 3), t = C(colore); for (let i = 0; i < N; i++) { c[i * 3] = t.r; c[i * 3 + 1] = t.g; c[i * 3 + 2] = t.b; } g.setAttribute('position', this.p); g.setAttribute('normal', this.no); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(N * 2), 2)); g.setAttribute('color', new T.BufferAttribute(c, 3)); for (let i = 0; i < this.n; i++) for (let j = 0; j < this.k; j++) { const a = i * q + j; ix.push(a, a + 1, a + q, a + 1, a + q + 1, a + q); } g.setIndex(ix); this.mesh = new T.Mesh(g, mat); this.mesh.castShadow = true; this.mesh.frustumCulled = false; }
  tendi(a, b, giu) {
    const n = this.n, k = this.k; let w = 0;
    for (let i = 0; i <= n; i++) { const t = i / n, y = 4 * t * (1 - t), dy = (b.y - a.y) - giu * 4 * (1 - 2 * t); const px = a.x + (b.x - a.x) * t, py = a.y + (b.y - a.y) * t - giu * y, pz = a.z + (b.z - a.z) * t; const l = Math.hypot(b.x - a.x, dy) || 1, nx = -dy / l, ny = (b.x - a.x) / l; for (let j = 0; j <= k; j++, w++) { const q = j / k * PI * 2, c = Math.cos(q), s = Math.sin(q); this.no.setXYZ(w, nx * c, ny * c, s); this.p.setXYZ(w, px + nx * c * this.r, py + ny * c * this.r, pz + s * this.r); } }
    this.p.needsUpdate = this.no.needsUpdate = true;
  }
}

/* ---------- modello completo ---------- */
export function creaModello() {
  const mat = materiali(), g = new T.Group(), st = stampoRenna(), SC = .8, renne = [];
  const carro = new T.Group(), sl = creaSlitta(mat), bn = creaBabbo(mat); carro.add(sl.g, bn.g); g.add(carro);
  RENNE.forEach((d, i) => { for (const z of [1, -1]) { const r = new Renna(st, mat, i === 0 && z === 1); r.x = d + (z < 0 ? 9 : 0); r.g.position.z = z * 21; r.g.scale.setScalar(SC); r.fase = i * 1.3 + (z < 0 ? 1 : 0); r.lato = z; r.fila = i; g.add(r.g); renne.push(r); } });
  const redini = [], tiri = []; for (let i = 0; i < 6; i++) { const a = new Corda(.85, mat.lacca, '#e0a126'), b = new Corda(1.350, mat.lacca, '#5b3412'); redini.push(a); tiri.push(b); g.add(a.mesh, b.mesh); }
  const luce = new T.PointLight('#ffb65a', 5200, 260, 1.900); luce.position.set(74, 66, 0); carro.add(luce); const rosso = new T.PointLight('#ff2a3c', 450, 90, 2); const capo = renne.find(r => r.capo); rosso.position.set(41, -4, 0); capo.testa.add(rosso);
  const s = { giro: 0, t: 0, saluto: 0, vS: 0, punta: 0, vP: 0, volo: 0 }, va = V(0, 0), vb = V(0, 0), sp = V(0, 0), ma = V(0, 0), po = V(0, 0), locale = (o, x, y, z, d) => g.worldToLocal(o.localToWorld(d.set(x, y, z)));
  const piano = () => 0;
  // o.quota(dx): altezza del terreno o della rotta; o.vola 0..1; o.saluta; o.ritmo passi al secondo
  function aggiorna(dt, o = {}) {
    const q = o.quota || piano, vola = o.vola || 0; s.t += dt; s.giro += dt * (o.ritmo || 11); s.volo += (vola - s.volo) * Math.min(1, dt * 4); const p = s.giro, t = s.t, v = s.volo;
    s.vS += (((o.saluta ? 1 : 0) - s.saluto) * 90 - s.vS * 11) * dt; s.saluto += s.vS * dt; s.vP += ((.28 * v + .1 * Math.sin(p * 2) - s.punta) * 60 - s.vP * 6) * dt; s.punta += s.vP * dt;
    const pend = x => Math.atan2(q(x + 26) - q(x - 26), 52);
    carro.position.y = q(0) + v * 1.500 * Math.sin(t * 2.600) - (1 - v) * .9 * Math.sin(p * 2); carro.rotation.z = pend(0) + .012 * Math.sin(p * 2 - 1) * (1 - v * .6); carro.rotation.x = .02 * Math.sin(t * 1.300) * (.3 + v);
    sl.sacco.rotation.z = .02 * Math.sin(p * 2 - 1.100); sl.sacco.rotation.x = .012 * Math.sin(p - .5);
    for (const r of renne) { const y = v * 2.500 * Math.sin(t * 2.100 + r.fila * .9 + r.lato * .5); r.g.position.x = r.x + 1.500 * Math.sin(t * 1.700 + r.fase * 2); r.g.position.y = q(r.x) + y; r.g.rotation.z = pend(r.x); r.muovi(p + r.fase, v); }
    // Babbo Natale
    const S = s.saluto, S1 = Math.max(0, Math.min(1, S)); bn.t.rotation.z = -.02 * Math.sin(p * 2 - .6) + v * .04; bn.t.rotation.x = .02 * Math.sin(p + 1); bn.h.rotation.z = -.045 * Math.sin(p * 2 - 1.300); bn.h.rotation.y = -.42 - .38 * S + .05 * Math.sin(t * .9); bn.h.rotation.x = .1 * S; bn.punta.rotation.z = -s.punta * .9; bn.punta.rotation.y = .1 * Math.sin(p - .7);
    const on = Math.sin(t * 9.500) * 8 * S1; piega(bn.vicino, sp.set(4, 31, 16.500), ma.set(37 - S + on * .7, 20 + 37 * S - Math.abs(on) * .25, 14 + 8 * S), po.set(-.3, -1, .8 * (1 - S1) + .35), S * .4 + PI / 2 * S1); piega(bn.lontano, sp.set(4, 31, -16.500), ma.set(38, 21, -13), po.set(-.3, -1, -.8), 0);
    g.updateMatrixWorld(true); // finimenti e redini
    const mani = { 1: bn.vicino.m, [-1]: bn.lontano.m }, onda = 1.500 * Math.sin(p * 2); let k = 0;
    for (const z of [1, -1]) { const file = renne.filter(r => r.lato === z).sort((a, b) => b.fila - a.fila); locale(S1 > .4 && z > 0 ? bn.lontano.m : mani[z], 0, 6, 0, va); locale(carro, 66, 24, z * 19, vb); let a = va.clone(), b = vb.clone(); for (const r of file) { locale(r.collo, 6, 13, 9.500, va); redini[k].tendi(a, va, (r.fila === 2 ? 7 : 4) + onda); a = va.clone(); locale(r.c, -13, 46, z * 12, vb); tiri[k].tendi(b, vb, 2.500 + onda * .5); b = locale(r.c, 20, 47, z * 10, vb).clone(); k++; } }
  }
  return { gruppo: g, renne, carro, aggiorna, stato: s, mat, luce, rosso };
}

// luci e riflessi uguali in ogni scena
export function luci(scena, render, { ombre = true, forza = 1 } = {}) {
  const pm = new T.PMREMGenerator(render); scena.environment = pm.fromScene(new T.RoomEnvironment(), .04).texture; scena.environmentIntensity = .42 * forza;
  const sole = new T.DirectionalLight('#fff0dc', 2.700 * forza); sole.position.set(210, 420, 420); scena.add(sole, sole.target); const retro = new T.DirectionalLight('#86b4ff', 2.400 * forza); retro.position.set(-300, 260, -380); scena.add(retro, retro.target); scena.add(new T.HemisphereLight('#cfe2ff', '#7d89a8', .75 * forza));
  if (ombre) { sole.castShadow = true; sole.shadow.mapSize.set(2048, 2048); const c = sole.shadow.camera; c.left = -270; c.right = 270; c.top = 190; c.bottom = -190; c.near = 50; c.far = 1300; sole.shadow.bias = -.0006; sole.shadow.normalBias = .7; sole.shadow.radius = 4; }
  return { sole, retro };
}
