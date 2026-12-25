// L'officina in tre dimensioni (Three.js): macchine, operatori, pezzi, treno dei rifornimenti.
// Un solo disegnatore WebGL per tutte le figure: disegna fuori schermo e copia nel quadro della figura.
// Se la scheda grafica manca, OFF vale null e le figure usano il disegno piano.
'use strict';
const OFF = (() => {
  if (!window.THREE) return null; const H = THREE; let R;
  try { R = new H.WebGLRenderer({antialias: true, alpha: false, powerPreference: 'high-performance'}); } catch (e) { return null; }
  R.outputEncoding = H.sRGBEncoding; R.toneMapping = H.ACESFilmicToneMapping; R.toneMappingExposure = 1.12; R.shadowMap.enabled = true; R.shadowMap.type = H.PCFSoftShadowMap; R.setPixelRatio(1);
  // riflessi: una stanza con pannelli luminosi, vista dai metalli
  const amb = (() => { const s = new H.Scene(), b = new H.BoxGeometry(1, 1, 1), p = (c, k, x, y, z, a, d, e) => { const m = new H.Mesh(b, new H.MeshBasicMaterial({color: new H.Color(c).multiplyScalar(k), side: H.DoubleSide})); m.position.set(x, y, z); m.scale.set(a, d, e); s.add(m); }; p('#3b4a52', 1, 0, 0, 0, 20, 12, 20); for (let i = -1; i < 2; i++) p('#ffffff', 5, i * 5, 5.6, 0, 1.4, .1, 14); p('#9fc4d6', 2.4, -9.6, 1, 0, .1, 4, 12); p('#5a4a38', 1, 0, -5.8, 0, 19, .1, 19); const g = new H.PMREMGenerator(R), t = g.fromScene(s, .03).texture; g.dispose(); return t; })();
  // i colori sono scritti come si vedono: la luce si calcola in scala lineare
  const col = c => new H.Color(c).convertSRGBToLinear(), M = (c, r = .6, m = 0, o = {}) => new H.MeshStandardMaterial({roughness: r, metalness: m, envMapIntensity: .8, ...o, color: col(c), ...(o.emissive ? {emissive: col(o.emissive)} : {})});
  const mat = {acc: M('#c4ccd1', .28, .95), all: M('#aab4ba', .42, .8), scuro: M('#2b3439', .55, .3), gomma: M('#15191b', .9), piano: M('#d8d4c8', .5), arancio: M('#e8751a', .38, .1), blu: M('#1f6fb2', .35, .15), giallo: M('#f2b705', .5), cartone: M('#b88a57', .92), nastro: M('#d9c29a', .7), macch: M('#dfe5e6', .42, .1), macchS: M('#35505c', .45, .2), pelle: M('#c99a7a', .75), tuta: M('#24506b', .85), tuta2: M('#5b6670', .85), gilet: M('#f27a1a', .7), casco: M('#f4f4f0', .35), cascoG: M('#f2b705', .35), scarpe: M('#1a1d1f', .8), cassetta: M('#1b67a8', .5), vuota: M('#6d7f88', .6), vetro: M('#0c1f28', .15, .2), legno: M('#a5814f', .85), vite: M('#8d979c', .3, 1), schermo: M('#0a2a36', .3, 0, {emissive: '#1fa6c9', emissiveIntensity: .55}), led: M('#ffffff', .4, 0, {emissive: '#fff6df', emissiveIntensity: 1.6})};
  const luce = c => M(c, .4, 0, {emissive: c, emissiveIntensity: 1.5});
  // scatola con gli spigoli smussati
  const memo = {}, smusso = (w, h, d, r = .02) => { const k = [w, h, d, r].join(); if (memo[k]) return memo[k]; r = Math.min(r, w / 2.01, h / 2.01, d / 2.01); const s = new H.Shape(), a = w / 2 - r, b = h / 2 - r; s.moveTo(-a, -b); s.lineTo(a, -b); s.lineTo(a, b); s.lineTo(-a, b); s.closePath(); const g = new H.ExtrudeGeometry(s, {depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 2, curveSegments: 1}); g.translate(0, 0, -d / 2 + r); g.computeVertexNormals(); return memo[k] = g; };
  const cil = (a, b, h, n = 24) => memo['c' + [a, b, h, n]] || (memo['c' + [a, b, h, n]] = new H.CylinderGeometry(a, b, h, n)), sfe = (r, n = 24) => memo['s' + r] || (memo['s' + r] = new H.SphereGeometry(r, n, n * .7 | 0));
  const add = (p, g, m, x = 0, y = 0, z = 0, o = {}) => { const e = new H.Mesh(g, m); e.position.set(x, y, z); e.castShadow = !o.niente; e.receiveShadow = true; if (o.rx) e.rotation.x = o.rx; if (o.ry) e.rotation.y = o.ry; if (o.rz) e.rotation.z = o.rz; p.add(e); return e; };
  const box = (p, m, w, h, d, x, y, z, r, o) => add(p, smusso(w, h, d, r), m, x, y, z, o);

  // ---- capannone
  function mondo(larg = 26, prof = 16) {
    const s = new H.Scene(); s.background = col('#0e1c23'); s.fog = new H.Fog(col('#0e1c23'), 20, 46); s.environment = amb;
    s.add(new H.HemisphereLight('#dcecf2', '#3b3a34', .42)); const L = new H.DirectionalLight('#fff2dc', 1.7); L.position.set(-6, 13, 8); L.castShadow = true; L.shadow.mapSize.set(2048, 2048); const c = L.shadow.camera; c.left = -13; c.right = 13; c.top = 10; c.bottom = -10; c.near = 1; c.far = 34; L.shadow.bias = -.0004; L.shadow.normalBias = .03; s.add(L);
    // pavimento in resina con giunti
    const T = document.createElement('canvas'); T.width = T.height = 512; const g = T.getContext('2d'), r = caso(7); g.fillStyle = '#525c61'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 5200; i++) { g.fillStyle = r() > .5 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.05)'; const q = 1 + r() * 5; g.fillRect(r() * 512, r() * 512, q, q); } g.strokeStyle = 'rgba(20,28,32,.55)'; g.lineWidth = 2; g.strokeRect(0, 0, 512, 512); const t = new H.CanvasTexture(T); t.wrapS = t.wrapT = H.RepeatWrapping; t.repeat.set(20, 14); t.anisotropy = 8; t.encoding = H.sRGBEncoding;
    const f = add(s, new H.PlaneGeometry(80, 56), new H.MeshStandardMaterial({map: t, roughness: .42, metalness: .05, envMapIntensity: .55}), 0, 0, 0, {rx: -PI / 2, niente: 1}); f.receiveShadow = true;
    // parete di fondo con pilastri e finestre
    const z = -prof / 2 - 2.5, par = M('#40545d', .9), pil = M('#2c3d45', .7, .3), fin = M('#a8cfdd', .3, 0, {emissive: '#9ec9da', emissiveIntensity: .55}); add(s, new H.PlaneGeometry(80, 9), par, 0, 4.5, z, {niente: 1}); for (let i = -6; i <= 6; i++) { box(s, pil, .4, 9, .4, i * 5, 4.5, z + .2, .02, {niente: 1}); box(s, fin, 3.6, 1.5, .06, i * 5 + 2.5, 5.6, z + .06, .01, {niente: 1}); }
    return {s, cam: new H.PerspectiveCamera(32, 1, .1, 120), larg};
  }
  const striscia = (s, x, z, w, d, m = mat.giallo) => { const e = add(s, new H.PlaneGeometry(w, d), m, x, .006, z, {rx: -PI / 2, niente: 1}); return e; };

  // ---- persona: manichino in tuta, con braccia e gambe articolate
  const su = new H.Vector3(0, 1, 0), v1 = new H.Vector3(), osso = (m, a, b) => { v1.subVectors(b, a); const l = v1.length() || 1e-4; m.position.copy(a).addScaledVector(v1, .5); m.quaternion.setFromUnitVectors(su, v1.divideScalar(l)); m.scale.y = l; };
  function persona(tuta = mat.tuta, casco = mat.casco) {
    const p = new H.Group(), o = {p, braccia: [], gambe: []}, tors = new H.Group(); p.add(tors); o.tors = tors;
    const bus = add(tors, sfe(1), tuta, 0, 1.2, 0); bus.scale.set(.2, .32, .125); const sp = add(tors, sfe(1), tuta, 0, 1.38, 0); sp.scale.set(.225, .11, .115); const gil = add(tors, cil(.178, .165, .34), mat.gilet, 0, 1.22, 0); gil.scale.z = .68; const ban = add(tors, cil(.181, .178, .035), mat.led.clone(), 0, 1.16, 0); ban.material.emissiveIntensity = .25; ban.scale.z = .68; const bac = add(tors, sfe(1), mat.tuta2, 0, .94, 0); bac.scale.set(.165, .13, .125);
    add(tors, cil(.05, .055, .1), mat.pelle, 0, 1.5, 0); const te = o.testa = new H.Group(); te.position.set(0, 1.62, .01); tors.add(te); const cr = add(te, sfe(.1), mat.pelle); cr.scale.set(.88, 1.15, 1); const ca = add(te, new H.SphereGeometry(.128, 24, 12, 0, 2 * PI, 0, PI / 2), casco, 0, .03, 0); ca.scale.z = 1.12; const vi = add(te, cil(.13, .13, .012), casco, 0, .034, .035); vi.scale.z = 1.18;
    for (const l of [-1, 1]) { const b = {l, a: add(p, cil(.047, .055, 1, 14), tuta), b: add(p, cil(.034, .044, 1, 14), tuta), m: add(p, sfe(.046, 14), mat.scuro), go: add(p, sfe(.05, 14), tuta)}; o.braccia.push(b); const g = {l, a: add(p, cil(.066, .085, 1, 14), mat.tuta2), b: add(p, cil(.05, .064, 1, 14), mat.tuta2), g: add(p, sfe(.066, 14), mat.tuta2), s: box(p, mat.scarpe, .1, .09, .27, 0, 0, 0, .035)}; o.gambe.push(g); }
    const A = new H.Vector3(), B = new H.Vector3(), C = new H.Vector3(), D = new H.Vector3();
    // mani: due punti nello spazio della persona; passo: fase della camminata, o null se è ferma
    o.posa = (mani, passo = null, chino = 0) => {
      tors.rotation.x = chino; const alza = passo === null ? 0 : Math.abs(Math.sin(passo)) * .025 - .015; tors.position.y = alza;
      o.braccia.forEach((b, i) => { A.set(.225 * b.l, 1.4 + alza, 0).applyAxisAngle(v1.set(1, 0, 0), chino); A.y = Math.max(A.y, 1.25); if (mani) C.set(...mani[i]); else { const q = passo === null ? 0 : Math.sin(passo) * -b.l * .24; C.set(.27 * b.l, .9 + Math.abs(q) * .15, q + .04); } const L = .29, d = D.subVectors(C, A), n = Math.min(d.length(), 2 * L - .005); d.normalize(); C.copy(A).addScaledVector(d, n); const h = Math.sqrt(L * L - n * n / 4); B.copy(A).addScaledVector(d, n / 2); const g = v1.set(b.l * .5, -.8, -.45); g.addScaledVector(d, -g.dot(d)).normalize(); B.addScaledVector(g, h); b.go.position.copy(B); b.m.position.copy(C); const b1 = B.clone(), c1 = C.clone(); osso(b.a, A, b1); osso(b.b, b1, c1); });
      o.gambe.forEach(g => { const f = passo === null ? 0 : passo * 1 + (g.l > 0 ? PI : 0), x = .095 * g.l; A.set(x, .92 + alza, 0); const z = passo === null ? .02 * g.l : Math.sin(f) * .3, y = passo === null ? .06 : .06 + Math.max(0, Math.cos(f)) * .11; C.set(x, y + .03, z); const L = .445, d = D.subVectors(C, A), n = Math.min(d.length(), 2 * L - .004); d.normalize(); const h = Math.sqrt(Math.max(0, L * L - n * n / 4)); B.copy(A).addScaledVector(d, n / 2); B.z += h; g.g.position.copy(B); const b1 = B.clone(), c1 = C.clone(); osso(g.a, A, b1); osso(g.b, b1, c1); g.s.position.set(x, y - .012, z + .05); g.s.rotation.x = passo === null ? 0 : -Math.min(0, Math.sin(f)) * .3; });
    };
    o.posa(null); return o;
  }

  // ---- postazioni: 0 pressa, 1 trapano, 2 montaggio, 3 imballo, 4 collaudo
  function postazione(tipo) {
    const p = new H.Group(), o = {p, tipo}, W = 1.25; box(p, mat.piano, W, .05, .72, 0, .9, 0, .012); for (const x of [-1, 1]) for (const z of [-1, 1]) box(p, mat.all, .05, .88, .05, x * (W / 2 - .04), .44, z * .31, .006); box(p, mat.all, W - .06, .04, .04, 0, .22, -.31, .006); box(p, mat.scuro, W - .1, .025, .55, 0, .24, 0, .006);
    for (const x of [-1, 1]) box(p, mat.all, .045, 1.15, .045, x * (W / 2 - .04), 1.5, .33, .006); box(p, mat.all, W, .05, .06, 0, 2.08, .33, .01); box(p, mat.led, W - .2, .025, .07, 0, 2.045, .26, .008, {niente: 1});
    const st = new H.Group(); st.position.set(-W / 2 + .1, 2.1, .33); p.add(st); o.colori = ['#2ecc71', '#f2b705', '#e5392b'].map((c, i) => { const m = luce(c); add(st, cil(.035, .035, .075, 18), m, 0, .06 + i * .078, 0, {niente: 1}); return m; });
    o.stato = q => o.colori.forEach((m, i) => { m.emissiveIntensity = i === q ? 2.2 : .04; }); o.stato(0);
    box(p, mat.scuro, .3, .2, .03, -W / 2 + .24, 1.74, .33, .01); box(p, mat.schermo, .27, .17, .01, -W / 2 + .24, 1.74, .35, .004, {niente: 1});
    if (tipo === 0 || tipo === 1) { box(p, mat.macchS, .2, .8, .3, .4, 1.32, .02, .02); box(p, mat.macch, .66, .25, .34, .17, 1.62, .02, .03); box(p, mat.arancio, .664, .035, .345, .17, 1.52, .02, .006); box(p, mat.acc, .34, .03, .28, 0, .935, 0, .006).position.y = .91; o.mob = new H.Group(); p.add(o.mob); if (tipo === 0) { add(o.mob, cil(.05, .05, .3), mat.acc, 0, 1.42, 0); box(o.mob, mat.acc, .3, .05, .22, 0, 1.27, 0, .008); } else { add(o.mob, cil(.055, .07, .16), mat.acc, 0, 1.42, 0); o.gira = add(o.mob, cil(.012, .012, .16, 8), mat.vite, 0, 1.27, 0); } o.corsa = tipo ? .17 : .2; }
    if (tipo === 2) { add(p, cil(.012, .012, .5, 8), mat.gomma, 0, 1.8, .2); o.mob = new H.Group(); p.add(o.mob); add(o.mob, cil(.032, .026, .2), mat.giallo, 0, 1.46, 0); add(o.mob, cil(.01, .01, .12, 8), mat.vite, 0, 1.31, 0); o.corsa = .16; for (let i = 0; i < 4; i++) { box(p, mat.cassetta, .2, .12, .16, -.42 + i * .28, 1.24, .32, .012); add(p, sfe(.05, 10), [mat.vite, mat.blu, mat.vite, mat.arancio][i], -.42 + i * .28, 1.28, .32); } box(p, mat.all, W - .1, .02, .2, 0, 1.17, .32, .004); }
    if (tipo === 3) { o.mob = new H.Group(); p.add(o.mob); box(o.mob, mat.scuro, .24, .07, .12, 0, 1.52, 0, .015); add(o.mob, cil(.055, .055, .05), mat.nastro, 0, 1.6, 0, {rz: PI / 2}); o.corsa = .16; for (let i = 0; i < 5; i++) box(p, mat.cartone, .42, .016, .32, -.36, 1.2 + i * .018, .3, .004); }
    if (tipo === 4) { o.mob = new H.Group(); p.add(o.mob); box(o.mob, mat.macch, .3, .12, .2, 0, 1.6, .02, .02); add(o.mob, cil(.03, .04, .08), mat.vetro, 0, 1.51, .02); box(p, mat.all, .05, .7, .05, 0, 1.4, .3, .006); o.corsa = .05; }
    // u = avanzamento del lavoro, fra 0 e 1; 0 = ferma
    o.lavora = (u, t) => { const c = u > 0 ? Math.sin(clamp((u - .2) / .6, 0, 1) * PI) : 0; if (o.mob) o.mob.position.y = -o.corsa * (c > 0 ? Math.min(1, c * 1.7) : 0); if (o.gira) o.gira.rotation.y = t * 40; }; return o;
  }
  // ---- il prodotto: una lampada da tavolo, che cresce di fase in fase
  function pezzo() {
    const p = new H.Group(), F = []; F[0] = add(p, cil(.1, .11, .026), mat.scuro, 0, .013, 0); const a = new H.Group(); add(a, cil(.016, .016, .15, 16), mat.arancio, 0, .1, 0); add(a, cil(.03, .045, .03), mat.arancio, 0, .04, 0); const b = new H.Group(); add(b, cil(.022, .022, .03, 16), mat.acc, 0, .18, 0); add(b, sfe(.03), mat.nastro, 0, .21, 0); const c = new H.Group(); add(c, cil(.062, .125, .12), mat.blu, 0, .205, 0); add(c, cil(.126, .126, .008), mat.acc, 0, .147, 0); const d = new H.Group(); box(d, mat.cartone, .3, .29, .27, 0, .145, 0, .006); box(d, mat.nastro, .302, .292, .05, 0, .145, 0, .004); [a, b, c, d].forEach((g, i) => { p.add(g); F[i + 1] = g; });
    return {p, fase(n) { F.forEach((f, i) => { f.visible = n >= 4 ? i === 4 : i <= n && i < 4; }); }};
  }
  const carrello = (p, x, z, m = mat.all) => { const g = new H.Group(); g.position.set(x, 0, z); box(g, m, .98, .05, .68, 0, .52, 0, .012); box(g, m, .98, .03, .68, 0, .2, 0, .01); for (const a of [-1, 1]) for (const b of [-1, 1]) { box(g, m, .035, .85, .035, a * .47, .52, b * .32, .005); add(g, cil(.05, .05, .03, 16), mat.gomma, a * .44, .05, b * .3, {rx: PI / 2}); } p.add(g); return g; };
  const pallet = (p, x, z) => { const g = new H.Group(); g.position.set(x, 0, z); for (let i = 0; i < 6; i++) box(g, mat.legno, .13, .02, .84, -.52 + i * .208, .13, 0, .004); for (const a of [-1, 0, 1]) box(g, mat.legno, 1.17, .09, .09, 0, .07, a * .36, .004); p.add(g); return g; };
  const rulliera = (p, x, z, l) => { const g = new H.Group(); g.position.set(x, 0, z); for (const a of [-1, 1]) { box(g, mat.all, l, .07, .035, 0, .89, a * .22, .006); box(g, mat.all, .045, .86, .045, 0, .43, a * .22, .005); } const n = Math.round(l / .09); for (let i = 0; i < n; i++) add(g, cil(.026, .026, .42, 12), mat.acc, -l / 2 + (i + .5) * l / n, .892, 0, {rx: PI / 2}); p.add(g); return g; };

  // ---- vista: il dito gira intorno
  const vista = (s, {y = .35, x = 0, d = 12, c = [0, 1, 0]} = {}) => Object.assign(s, {vy: s.vy ?? x, vx: s.vx ?? y, vd: d, vc: c});
  function disegna(g, w, h, m, s, sposta = 0) {
    const a = w / h, cam = m.cam; cam.aspect = a; cam.fov = 32; const d = s.vd * Math.max(1, 1.75 / a); cam.position.set(s.vc[0] + d * Math.sin(s.vy) * Math.cos(s.vx), s.vc[1] + d * Math.sin(s.vx), s.vc[2] + d * Math.cos(s.vy) * Math.cos(s.vx)); cam.lookAt(...s.vc); if (sposta) cam.setViewOffset(w, h, 0, sposta * h, w, h); else cam.clearViewOffset(); cam.updateProjectionMatrix(); m.s.fog.near = d + 8; m.s.fog.far = d + 38;
    const k = Math.min(2, devicePixelRatio || 1) * Math.min(1, 1500 / w), W = Math.round(w * k), Q = Math.round(h * k), z = R.getSize(new H.Vector2()); if (z.x !== W || z.y !== Q) R.setSize(W, Q, false); R.render(m.s, cam); g.drawImage(R.domElement, 0, 0, w, h);
  }
  const gira = (s, x, y, f) => { if (!f) { s._g = [x, y, s.vy, s.vx]; return false; } s.vy = clamp(s._g[2] - (x - s._g[0]) * .006, -1.25, 1.25); s.vx = clamp(s._g[3] + (y - s._g[1]) * .005, .12, 1.3); return true; };
  const pt = new H.Vector3(), punto = (m, w, h, x, y, z) => { pt.set(x, y, z).project(m.cam); return [(pt.x + 1) / 2 * w, (1 - pt.y) / 2 * h]; };
  const verso = (e, x, y, z, k) => { e.x += (x - e.x) * k; e.y += (y - e.y) * k; e.z += (z - e.z) * k; };

  // ================= scena 1: a lotti contro un pezzo alla volta
  const N = 12, PZ = 4, DX = 3.05, X = j => (j - 1.5) * DX; let conf = null;
  function creaConfronto() {
    const m = mondo(), linee = []; for (const [z, flusso] of [[-2.35, 0], [1.75, 1]]) {
      const L = {z, flusso, st: [], op: [], pz: []}; for (let j = 0; j < PZ; j++) { const q = postazione(j); q.p.position.set(X(j), 0, z); m.s.add(q.p); L.st.push(q); const o = persona(flusso ? mat.tuta : mat.tuta2); o.p.position.set(X(j), 0, z - .72); m.s.add(o.p); L.op.push(o); if (flusso) { if (j < PZ - 1) rulliera(m.s, X(j) + DX / 2, z, DX - 1.3); } else { carrello(m.s, X(j) - 1.2 + .02, z); if (j < PZ - 1) carrello(m.s, X(j) + 1.2 - .33 + .01, z).visible = false; } }
      pallet(m.s, X(0) - (flusso ? 1.42 : 2.5), z); pallet(m.s, X(3) + 1.6, z); if (!flusso) m.s.children.filter(c => c.visible === false).forEach(c => m.s.remove(c));
      if (!flusso) for (let j = 0; j < PZ; j++) L['c' + j] = 1;
      for (const b of [-1, 1]) striscia(m.s, 0, z + b * 1.35 - .1, 17, .08); for (let i = 0; i < N; i++) { const q = pezzo(); q.fase(0); m.s.add(q.p); L.pz.push(q); } linee.push(L); }
    return conf = {m, linee, t: -1};
  }
  const griglia = (k, n) => { const c = k % 3, r = Math.floor(k / 3) % 2, l = Math.floor(k / 6); return [(c - 1) * .33, l * (n ? .275 : .24), (r - .5) * .3]; };
  function confronto(g, w, h, s, t, B, dt, o = {}) {
    const C = conf || creaConfronto(), salto = Math.abs(t - C.t) > 1.5 || t < C.t; C.t = t; const fatti = [];
    for (const L of C.linee) { const b = L.flusso ? 1 : B, uso = [0, 0, 0, 0]; let fin = 0;
      for (let i = 0; i < N; i++) { const [j, f, a] = dove(i, b, PZ, t), q = L.pz[i]; q.fase(f === 3 ? 4 : f === 2 ? j + 1 : f === 1 && a > .55 ? j + 1 : j); let x, y, z = L.z;
        if (f === 3) { const u = griglia(fin++, 1); x = X(3) + 1.6 + u[0] * 1.12; y = .145 + u[1]; z += u[2]; }
        else if (f === 1) { uso[j] = a || .001; x = X(j); y = .925; }
        else if (L.flusso) { if (j === 0) { const u = griglia(i); x = X(0) - 1.42 + u[0]; y = .145 + u[1] * .35; z += u[2]; } else { x = X(j) - .85; y = .92; } }
        else if (f === 0) { const u = griglia(j ? i % b : i - 0); x = X(j) - 1.18 + u[0] * .92; y = .55 + u[1] * (j ? 1 : .3); z += u[2]; }
        else { const u = griglia(i % b); x = X(j) + (j < 3 ? .9 : .9) + u[0] * .6; y = .925 + u[1]; z += u[2] * .9; if (j < 3) { x = X(j + 1) - 1.18 + u[0] * .92; y = .55 + u[1]; z = L.z + u[2]; } else { x = X(3) + .62 + u[0] * .0; const v = griglia(i); x = X(3) + 1.6 + v[0] * 1.12; y = .145 + v[1]; z = L.z + v[2]; } }
        const e = q.p.position, k = salto ? 1 : 1 - Math.exp(-dt * 9), lon = Math.hypot(e.x - x, e.z - z); verso(e, x, y + Math.min(.25, lon * .3), z, k); }
      L.st.forEach((st, j) => { const u = uso[j], O = L.op[j]; st.lavora(u, t); st.stato(u ? 0 : 1); if (u) { const p = u < .22 ? u / .22 : u > .85 ? (1 - u) / .15 : 1, m = Math.sin(t * 14 + j) * .02 * p; O.posa([[-.17 - (1 - p) * .16, 1.02 + m, .66], [.17 + (1 - p) * .16, 1.02 - m, .66]], null, .16); } else O.posa(null, null, 0); }); fatti.push(L.flusso ? [L, fin] : [L, fin]); }
    vista(s, o.v || {y: .5, x: .12, d: 14.5, c: [0, .6, .1]}); disegna(g, w, h, C.m, s, o.su || 0); return {fatti: fatti.map(f => f[1]), P: (x, y, z) => punto(C.m, w, h, x, y, z), X, zl: -2.35, zf: 1.75};
  }

  // ================= scena 2: la cella a U
  let cel = null; const POS = [[-2.3, -1.75], [0, -1.75], [2.3, -1.75], [2.3, 1.75], [0, 1.75], [-2.3, 1.75]];
  function cella(g, w, h, s, t, giri, attesa) {
    if (!cel) { const m = mondo(22, 13); cel = {m, st: POS.map(([x, z], i) => { const q = postazione([0, 1, 4, 2, 4, 3][i]); q.p.position.set(x, 0, z); if (z > 0) q.p.rotation.y = 0; else q.p.rotation.y = PI; m.s.add(q.p); return q; }), op: [0, 1, 2, 3, 4, 5].map(i => { const o = persona(mat.tuta, i % 2 ? mat.cascoG : mat.casco); m.s.add(o.p); return o; }), pz: POS.map((p, i) => { const q = pezzo(); q.fase([0, 1, 2, 3, 3, 3][i]); q.p.position.set(p[0], .925, p[1]); m.s.add(q.p); return q; })}; rulliera(m.s, -1.15, -1.75, 1); rulliera(m.s, 1.15, -1.75, 1); rulliera(m.s, 1.15, 1.75, 1); rulliera(m.s, -1.15, 1.75, 1); const r = rulliera(m.s, 3.25, 0, 3.3); r.rotation.y = PI / 2; r.position.x = 3.15; pallet(m.s, -3.75, -1.75); pallet(m.s, -3.75, 1.75); for (let i = 0; i < 4; i++) { const u = griglia(i), a = pezzo(), b = pezzo(); a.fase(0); b.fase(4); a.p.position.set(-3.75 + u[0], .145, -1.75 + u[2]); b.p.position.set(-3.75 + u[0] * 1.12, .145, 1.75 + u[2]); m.s.add(a.p, b.p); } for (const z of [-2.75, 2.75]) striscia(m.s, -.3, z, 9, .08); striscia(m.s, 4.2, 0, .08, 5.5); }
    const lav = Array(6).fill(0); cel.op.forEach((o, i) => { const q = giri[i]; o.p.visible = !!q; if (!q) return; o.p.position.set(q.x, 0, q.z); o.p.rotation.y = q.r; if (q.u > 0) { lav[q.st] = q.u; const m = Math.sin(t * 13 + i) * .025; o.posa([[-.17, 1.02 + m, .6], [.17, 1.02 - m, .6]], null, .14); } else o.posa(null, q.cam ? t * 9 : null); }); cel.st.forEach((q, i) => { q.lavora(lav[i], t); q.stato(lav[i] ? 0 : 1); });
    vista(s, {y: .82, x: -.25, d: 12.5, c: [-.2, .3, 0]}); disegna(g, w, h, cel.m, s); return (x, y, z) => punto(cel.m, w, h, x, y, z);
  }

  // ================= scena 3: il water spider, che rifornisce a giro fisso
  let ws = null; const SX = [-4.05, -1.35, 1.35, 4.05], VIA = [[-7, 1.35], [6.2, 1.35], [6.2, 3.3], [-7, 3.3]];
  const LV = VIA.map((p, i) => Math.hypot(VIA[(i + 1) % 4][0] - p[0], VIA[(i + 1) % 4][1] - p[1])), TV = LV.reduce((a, b) => a + b);
  const via = u => { let q = ((u % 1) + 1) % 1 * TV; for (let i = 0; i < 4; i++) { if (q <= LV[i]) { const a = VIA[i], b = VIA[(i + 1) % 4], k = q / LV[i]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, Math.atan2(b[0] - a[0], b[1] - a[1])]; } q -= LV[i]; } return [VIA[0][0], VIA[0][1], 0]; };
  const fermate = SX.map(x => (x + .25 - VIA[0][0]) / TV);
  function cassetta(p, piena) { const g = new H.Group(); box(g, piena ? mat.cassetta : mat.vuota, .36, .16, .27, 0, .08, 0, .012); const k = new H.Group(); g.add(k); for (let i = 0; i < 6; i++) add(k, sfe(.045, 10), i % 2 ? mat.vite : mat.arancio, -.11 + (i % 3) * .11, .155, (i < 3 ? -1 : 1) * .06); box(g, mat.led.clone(), .12, .07, .006, 0, .09, .137, .002, {niente: 1}).material.emissiveIntensity = .1; p.add(g); return {g, k, f(n) { k.visible = n; g.children[0].material = n ? mat.cassetta : mat.vuota; }}; }
  function spider(g, w, h, s, t, q) {
    if (!ws) { const m = mondo(24, 13); ws = {m, st: SX.map((x, i) => { const p = postazione([0, 1, 2, 3][i]); p.p.position.set(x, 0, -1.5); m.s.add(p.p); const o = persona(); o.p.position.set(x, 0, -2.25); m.s.add(o.p); const pz = pezzo(); pz.p.position.set(x, .925, -1.5); m.s.add(pz.p);
        // scaffale a gravità di fianco alla postazione, rivolto verso il corridoio
        const r = new H.Group(); r.position.set(x, 0, -.35); m.s.add(r); for (const a of [-1, 1]) for (const b of [-1, 1]) box(r, mat.all, .04, 1.3, .04, a * .66, .65, b * .3, .005); for (const y of [.42, .72, 1.02]) box(r, mat.all, 1.3, .025, .62, 0, y, 0, .005, {rx: -.06}); const c = []; for (let k = 0; k < 9; k++) { const e = cassetta(r, 1); e.g.position.set(-.42 + (k % 3) * .42, .74 + (k < 3 ? .3 : k < 6 ? 0 : -.3), .05); c.push(e); } return {p, o, pz, c}; })}; for (let i = 0; i < 3; i++) rulliera(m.s, SX[i] + 1.35, -1.5, 1.4);
      const mer = new H.Group(); mer.position.set(-8.4, 0, 2.3); m.s.add(mer); for (const z of [-1.2, 0, 1.2]) for (const b of [-1, 1]) box(mer, mat.arancio, .06, 2.1, .06, b * .4, 1.05, z, .006); for (const y of [.3, .85, 1.4, 1.95]) { box(mer, mat.all, .84, .03, 2.46, 0, y, 0, .005); if (y < 1.9) for (let i = 0; i < 6; i++) { const e = cassetta(mer, 1); e.g.position.set(.12, y + .015, -1 + i * .4); e.g.rotation.y = PI / 2; } }
      for (const z of [.72, 2, 2.66, 3.95]) striscia(m.s, -.4, z, 13.4, .07); const tr = ws.tr = new H.Group(), mo = ws.mo = new H.Group(); m.s.add(tr); box(mo, mat.giallo, .62, .42, .95, 0, .4, .1, .05); box(mo, mat.scuro, .56, .06, .5, 0, .2, -.55, .02); box(mo, mat.scuro, .5, .5, .06, 0, .8, .52, .02); add(mo, cil(.02, .02, .45, 10), mat.scuro, 0, 1, .5); add(mo, cil(.15, .15, .02, 20), mat.gomma, 0, 1.18, .44, {rx: .7}); for (const a of [-1, 1]) for (const b of [-1, 1]) add(mo, cil(.13, .13, .08, 20), mat.gomma, a * .28, .13, b * .4, {rz: PI / 2}); tr.add(mo); ws.gu = persona(mat.tuta2, mat.cascoG); ws.gu.p.position.set(0, .23, -.55); mo.add(ws.gu.p); ws.lam = luce('#f2b705'); add(mo, cil(.04, .04, .06, 12), ws.lam, .2, .65, .4, {niente: 1});
      ws.wa = [0, 1].map(() => { const v = carrello(m.s, 0, 0); v.children.forEach(e => e); const c = []; for (let k = 0; k < 6; k++) { const e = cassetta(v, 1); e.g.position.set(-.3 + (k % 3) * .3, k < 3 ? .55 : .23, 0); e.g.scale.x = .75; e.g.rotation.y = 0; c.push(e); } return {v, c}; }); }
    const {u, sc, lav, ferm} = q, L = d => via(u - d / TV), [x, z, r] = L(0); ws.mo.position.set(x, 0, z); ws.mo.rotation.y = r; ws.gu.posa([[-.13, 1, .85 - .0], [.13, 1, .85]].map(p => [p[0], p[1] - .06, .5]), null, .06); ws.lam.emissiveIntensity = Math.sin(t * 7) > 0 ? 2.5 : .2; ws.wa.forEach((v, i) => { const [a, b, c] = L(1.45 + i * 1.2); v.v.position.set(a, 0, b); v.v.rotation.y = c + PI / 2; v.c.forEach((e, k) => e.f(k + i * 6 < q.pieni)); });
    ws.st.forEach((p, i) => { const f = ferm[i]; p.p.lavora(f ? 0 : lav[i], t); p.p.stato(f ? 2 : 0); p.pz.fase(i + (lav[i] > .55 ? 1 : 0)); if (f) p.o.posa(null); else { const m = Math.sin(t * 12 + i) * .02; p.o.posa([[-.17, 1.02 + m, .66], [.17, 1.02 - m, .66]], null, .16); } p.c.forEach((e, k) => { e.g.visible = k < q.n; e.f(k < sc[i]); }); });
    vista(s, {y: .55, x: .1, d: 15, c: [-1, .4, .6]}); disegna(g, w, h, ws.m, s); return (a, b, c) => punto(ws.m, w, h, a, b, c);
  }
  return {confronto, cella, spider, gira, POS, SX, fermate};
})();
