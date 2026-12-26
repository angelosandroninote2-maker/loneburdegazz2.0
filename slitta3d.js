// Slitta 3D sulla scena di Natale: stesso percorso, stessi tempi e stesso saluto del disegno 2D di natale.js.
// avvia(tela, alPassaggio, torna2D) mette il modello al posto della tela; torna2D() se il computer non ce la fa.
import * as T from './three.min.js';
import { creaModello, luci, RENNE } from './santa3d.js';

export function avvia(vecchia, alPassaggio, torna2D) {
  const PI = Math.PI, fermo = matchMedia('(prefers-reduced-motion: reduce)').matches, caso = (a, b) => a + Math.random() * (b - a);
  const tela = document.createElement('canvas'); tela.className = vecchia.className;
  const r = new T.WebGLRenderer({ canvas: tela, antialias: true, alpha: true }); // se manca WebGL lancia un errore e resta il 2D
  r.toneMapping = T.NeutralToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap;
  const s = new T.Scene(), L = luci(s, r), m = creaModello(), cam = new T.PerspectiveCamera(20, 1, 100, 9000); s.add(m.gruppo);
  let W = 0, H = 0, X = 0, fase = 0, attesa = 0, prima = 0, passati = {}, qualita = Math.min(2, window.devicePixelRatio || 1), via = false;

  // percorso: quota dal fondo, come nel 2D
  const collina = u => 26 + 13 * Math.cos(u * PI * 2);
  const quota = x => fase ? 285 + 45 * Math.sin(x / W * PI) + 7 * Math.sin(x / 95) : collina(x / W) - 3 + 235 * Math.pow(Math.max(0, (x - W * .5) / (W * .5 + 100)), 1.8);
  const vola = x => fase || quota(x) - collina(x / W) > 5;

  // neve dagli zoccoli e polvere di stelle: punti riciclati
  const N = 300, g = new T.BufferGeometry(), P = new T.BufferAttribute(new Float32Array(N * 3).fill(-9999), 3), K = new T.BufferAttribute(new Float32Array(N * 4), 4), v = []; let ip = 0, resto = 0;
  const c = document.createElement('canvas'); c.width = c.height = 32; { const x = c.getContext('2d'), a = x.createRadialGradient(16, 16, 0, 16, 16, 16); a.addColorStop(0, '#fff'); a.addColorStop(.55, 'rgba(255,255,255,.9)'); a.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = a; x.fillRect(0, 0, 32, 32); }
  g.setAttribute('position', P); g.setAttribute('color', K); const mp = new T.PointsMaterial({ map: new T.CanvasTexture(c), size: 6, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, toneMapped: false }), pt = new T.Points(g, mp); pt.frustumCulled = false; s.add(pt);
  function lancia(x, stella, forza) {
    const i = ip++ % N; P.setXYZ(i, x, quota(x) + (stella ? caso(-6, 10) * m.gruppo.scale.x : 1), caso(-26, 26)); const col = stella ? (Math.random() < .7 ? [1, .55, .06] : [1, .85, .5]) : [1, 1, 1]; K.setXYZW(i, ...col, 1);
    const d = stella ? caso(.9, 2) : caso(.45, .85); v[i] = { x: -caso(20, 90) * (fase ? -1 : 1), y: stella ? caso(-28, 12) : caso(35, 110) * forza, g: stella ? 22 : 300, d, t: d };
  }
  function particelle(dt) {
    for (let i = 0; i < N; i++) { const q = v[i]; if (!q) continue; q.t -= dt; if (q.t <= 0) { v[i] = 0; P.setY(i, -9999); continue; } q.y -= q.g * dt; P.setXYZ(i, P.getX(i) + q.x * dt, P.getY(i) + q.y * dt, P.getZ(i)); K.setW(i, Math.min(1, q.t / q.d * 1.6)); }
    P.needsUpdate = K.needsUpdate = true;
  }

  function passo(dt) {
    if (attesa > 0) { attesa -= dt; particelle(dt); if (attesa > 0) return; fase = 1 - fase; passati = {}; X = fase ? W + 220 : -RENNE[0] - 90; }
    const u = X / W;
    if (fase) X -= 135 * dt; else X += (175 - 55 * Math.exp(-Math.pow((u - .3) / .16, 2)) + 190 * Math.pow(Math.max(0, u - .45), 1.2)) * dt;
    if (fase ? X < -RENNE[0] * .42 - 60 : X > W + 130) attesa = fase ? .9 : 1.4;
    if (!fase && alPassaggio) alPassaggio(X, passati);
    posa(dt, !fase && u > .1 && u < .46);
    resto += dt; while (resto > .014) { resto -= .014; const k = m.gruppo.scale.x, d = fase ? -1 : 1; if (vola(X)) { if (Math.random() < (fase ? .35 : .8)) lancia(X + d * k * caso(-70, fase ? 60 : 300), 1); } else { lancia(X + RENNE[Math.random() * 3 | 0] + caso(-16, 16), 0, 1); if (Math.random() < .6) lancia(X + (Math.random() < .6 ? -66 : 62), 0, .7); } }
    particelle(dt);
  }
  function posa(dt, saluta) {
    const k = fase ? .42 : 1, d = fase ? -1 : 1; m.gruppo.scale.setScalar(k); m.gruppo.rotation.y = fase ? PI : 0; m.gruppo.position.x = X;
    m.aggiorna(dt, { quota: q => quota(X + q * k * d) / k, vola: vola(X) ? 1 : 0, ritmo: 11, saluta });
    L.sole.position.set(X + 210, 460, 420); L.sole.target.position.set(X + 130, quota(X) + 40, 0);
  }
  function disegna() { m.gruppo.visible = attesa <= 0; r.render(s, cam); }
  function misura() {
    const w = tela.clientWidth, h = tela.clientHeight; if (!w || !h || via) { W = 0; return; } // telefono: fermo
    const nuova = !W; W = w; H = h; r.setPixelRatio(qualita); r.setSize(W, H, false);
    const D = Math.max(1500, W * 1.05); cam.aspect = W / H; cam.fov = 2 * Math.atan(H / 2 / D) * 180 / PI; cam.position.set(W / 2, H / 2 + D * .127, D); cam.lookAt(W / 2, H / 2, 0); cam.updateProjectionMatrix(); mp.size = 6 * qualita;
    if (nuova && !prima) X = fermo ? W * .3 : -RENNE[0] - 90;
    if (fermo) { m.stato.saluto = 1; posa(0, true); disegna(); } else if (nuova) { prima = performance.now(); requestAnimationFrame(ciclo); }
  }
  function chiudi() { via = true; W = 0; oss.disconnect(); s.traverse(o => { if (o.geometry) o.geometry.dispose(); }); r.dispose(); r.forceContextLoss(); }

  // se va a scatti: prima meno pixel e niente ombre, poi torna il disegno 2D
  let somma = 0, conta = 0, livello = 0;
  function controllaFluidita(ms) {
    if (ms > 400) return; somma += ms; if (++conta < 75) return; const media = somma / conta; somma = conta = 0; if (media < 30) return;
    if (++livello === 1) { qualita = 1; L.sole.castShadow = false; W = W || 1; r.setPixelRatio(1); r.setSize(W, H, false); mp.size = 6; }
    else { chiudi(); tela.replaceWith(vecchia); torna2D(); }
  }
  function ciclo(ora) {
    if (via) return; if (!tela.isConnected) return chiudi(); if (!W) return; // tema spento o telefono
    const ms = Math.max(0, ora - prima); prima = ora; if (attesa <= 0) controllaFluidita(ms); if (via) return;
    passo(Math.min(.05, ms / 1000)); disegna(); requestAnimationFrame(ciclo);
  }
  vecchia.replaceWith(tela); const oss = new ResizeObserver(misura); oss.observe(tela);
  return { vai: (x, f = 0) => { fase = f; attesa = 0; X = x; } }; // solo per le prove
}
