// Scene in tre dimensioni: il campo come un mare luminoso (WebGL), le tracce delle particelle, la copertina, i collegamenti agli altri corsi
'use strict';
// ---------- colori e luce
const rgb = c => c.length === 4 ? [1, 2, 3].map(i => parseInt(c[i] + c[i], 16)) : [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), conA = (c, a) => { const [r, g, b] = rgb(c); return `rgba(${r},${g},${b},${clamp(a, 0, 1)})`; };
// un punto che emana luce
const Luce = (g, x, y, r, c, a = 1) => { if (r <= 0 || a <= 0) return; const G = g.createRadialGradient(x, y, 0, x, y, r); G.addColorStop(0, conA(c, a)); G.addColorStop(.25, conA(c, a * .45)); G.addColorStop(1, conA(c, 0)); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = G; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); };
// una linea che emana luce: tre passate, dalla più larga alla più stretta
const Scia = (g, P, c, w = 2, a = 1) => { if (P.length < 2) return; g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; Ln(g, P, conA(c, .10 * a), w * 6); Ln(g, P, conA(c, .28 * a), w * 2.6); Ln(g, P, conA(c, .95 * a), w); g.restore(); };
// numeri a caso ripetibili
const dado = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const gaussDi = r => () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * PI * r());

// ---------- la macchina fotografica: il piano x,y è orizzontale, z va in su. Restituisce p => [x sullo schermo, y, profondità]
const Camera = ([x, y, w, h], {ang = .6, inc = .5, d = 3.2, f = 1.7, su = 0} = {}) => {
  const A = Math.cos(ang), B = Math.sin(ang), C = Math.cos(inc), S = Math.sin(inc), m = Math.min(w, h * 1.7) / 2;
  const P = p => { const u = A * p[0] + B * p[1], v = -B * p[0] + A * p[1], D = d + v * C - p[2] * S; return [x + w / 2 + m * f * u / D, y + h / 2 - m * f * (p[2] * C + v * S) / D - su * h, D]; };
  P.q = {A, B, C, S, d, f, kx: m * 2 / w, ky: m * 2 / h, su: su * 2}; return P;
};

// ---------- scheda grafica: un solo contesto nascosto, copiato nelle figure
const GL = (() => {
  const c = document.createElement('canvas'), gl = c.getContext('webgl', {antialias: true, preserveDrawingBuffer: true, premultipliedAlpha: true}); if (!gl) return {ok: false};
  const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); return p; };
  return {ok: true, gl, c, prog, U: (p, k) => gl.getUniformLocation(p, k), misura(w, h) { if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } gl.viewport(0, 0, w, h); }};
})();
// il campo come superficie: H altezze su una griglia N×N, il quadrato va da -1 a 1. Le creste scaldano verso c1, le valli verso c2
const CAMPO = {
  B: {}, prepara(N) {
    const gl = GL.gl; if (!this.p) this.p = GL.prog(`attribute vec2 a;attribute float z;attribute vec2 n;uniform vec4 r,k;uniform vec4 e;uniform float alt;varying vec3 v,N;varying float h;
     void main(){h=z;vec3 q=vec3(a,z*alt);v=q;N=normalize(vec3(-n*alt,1.));float u=r.x*q.x+r.y*q.y,w=-r.y*q.x+r.x*q.y;float D=e.x+w*r.z-q.z*r.w;gl_Position=vec4(e.y*u*k.x+e.w*D,e.y*(q.z*r.z+w*r.w)*k.y+e.z*D,D-.3,D);}`,
    `precision highp float;varying vec3 v,N;varying float h;uniform vec3 c1,c2,c0,occ;uniform float rete,sfuma,luce,orlo;
     void main(){vec3 n=normalize(N),o=normalize(occ-v),l=normalize(vec3(-.35,.75,.65));float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+o))),60.),f=pow(1.-max(0.,dot(n,o)),3.);
     float a=clamp(abs(h),0.,1.4);vec3 t=h>0.?c1:c2;vec3 c=c0*(.35+.9*d)+t*(a*.75+a*a*1.1)+mix(c0*2.5,t,.4)*f*.55+vec3(.62,.6,1.)*s*.42;
     vec2 g=abs(fract(v.xy*rete+.5)-.5)/rete;float m=length(occ-v)*.0016;float r=1.-smoothstep(m*.5,m*1.9,min(g.x,g.y));c+=r*(t*.5*a+c0*1.6+.05);
     float R=length(v.xy);float A=mix(1.,1.-smoothstep(.72,1.,R),sfuma);if(orlo>0.){if(R>orlo)discard;A=1.;c+=t*smoothstep(orlo-.03,orlo,R)*.8;}if(A<.02)discard;c*=luce;c=1.-exp(-c*1.25);gl_FragColor=vec4(c*A,A);}`);
    if (this.B[N]) return this.B[N]; const V = new Float32Array(N * N * 2), I = new Uint16Array((N - 1) * (N - 1) * 6); let q = 0;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { V[2 * (j * N + i)] = i / (N - 1) * 2 - 1; V[2 * (j * N + i) + 1] = j / (N - 1) * 2 - 1; }
    for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) { const a = j * N + i; I.set([a, a + 1, a + N, a + 1, a + N + 1, a + N], q); q += 6; }
    const b = {v: gl.createBuffer(), i: gl.createBuffer(), z: gl.createBuffer(), Z: new Float32Array(N * N * 3), n: q}; gl.bindBuffer(gl.ARRAY_BUFFER, b.v); gl.bufferData(gl.ARRAY_BUFFER, V, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b.i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, I, gl.STATIC_DRAW); return this.B[N] = b;
  },
  disegna(g, r, H, N, cam, {alt = .3, c1 = K.hig, c2 = K.mat, c0 = '#10203c', rete = 12, sfuma = 1, luce = 1, orlo = 0, q = 1.4} = {}) {
    if (!GL.ok) return this.piano(g, r, H, N, cam, alt, c1, c2); const gl = GL.gl, b = this.prepara(N), W = Math.round(r[2] * q), h = Math.round(r[3] * q), Z = b.Z, k = (N - 1) / 4; if (W < 4 || h < 4) return;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * N + i; Z[3 * a] = H[a]; Z[3 * a + 1] = (H[i < N - 1 ? a + 1 : a] - H[i ? a - 1 : a]) * k; Z[3 * a + 2] = (H[j < N - 1 ? a + N : a] - H[j ? a - N : a]) * k; }
    GL.misura(W, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.useProgram(this.p);
    const at = (n, buf, m, s, o) => { const l = gl.getAttribLocation(this.p, n); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, m, gl.FLOAT, false, s, o); };
    at('a', b.v, 2, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, b.z); gl.bufferData(gl.ARRAY_BUFFER, Z, gl.DYNAMIC_DRAW); at('z', b.z, 1, 12, 0); at('n', b.z, 2, 12, 4); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b.i);
    const c = cam.q, U = k_ => GL.U(this.p, k_), col = x => rgb(x).map(v => (v / 255) ** 1.6); gl.uniform4f(U('r'), c.A, c.B, c.C, c.S); gl.uniform4f(U('k'), c.kx, c.ky, 0, 0); gl.uniform4f(U('e'), c.d, c.f, c.su, c.lato || 0); gl.uniform1f(U('alt'), alt);
    gl.uniform3f(U('c1'), ...col(c1)); gl.uniform3f(U('c2'), ...col(c2)); gl.uniform3f(U('c0'), ...col(c0)); gl.uniform3f(U('occ'), c.B * c.C * c.d, -c.A * c.C * c.d, c.S * c.d); gl.uniform1f(U('rete'), rete); gl.uniform1f(U('sfuma'), sfuma); gl.uniform1f(U('luce'), luce); gl.uniform1f(U('orlo'), orlo);
    gl.drawElements(gl.TRIANGLES, b.n, gl.UNSIGNED_SHORT, 0); gl.disable(gl.DEPTH_TEST); g.drawImage(GL.c, 0, 0, W, h, ...r);
  },
  // senza scheda grafica: una rete di linee
  piano(g, r, H, N, cam, alt, c1, c2) { const s = Math.max(2, Math.round(N / 28)); for (const v of [0, 1]) for (let i = 0; i < N; i += s) { const P = []; for (let j = 0; j < N; j += s) { const a = v ? i * N + j : j * N + i; P.push(cam([(v ? j : i) / (N - 1) * 2 - 1, (v ? i : j) / (N - 1) * 2 - 1, H[a] * alt])); } Ln(g, P, i % (2 * s) ? conA(c2, .5) : conA(c1, .5), 1); } }
};
// un campo di Klein-Gordon su una griglia N×N: φ_tt = ∇²φ − m²φ, con i bordi che assorbono
const Mare = (N, m = 0) => {
  const M = {N, m, u: new Float32Array(N * N), v: new Float32Array(N * N), b: new Float32Array(N * N)}, f = new Float32Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const d = Math.min(i, j, N - 1 - i, N - 1 - j) / (N * .1); M.b[j * N + i] = d < 1 ? (1 - d) ** 2 * .35 : 0; }
  // spinta in un punto (coordinate da -1 a 1), con larghezza s
  M.tocca = (x, y, a, s = .05) => { const I = (x + 1) / 2 * (N - 1), J = (y + 1) / 2 * (N - 1), S = s * N / 2, R = Math.ceil(3 * S); for (let j = Math.max(1, J - R | 0); j < Math.min(N - 1, J + R); j++) for (let i = Math.max(1, I - R | 0); i < Math.min(N - 1, I + R); i++) M.u[j * N + i] += a * Math.exp(-((i - I) ** 2 + (j - J) ** 2) / 2 / S / S); };
  // pacchetto d'onda che viaggia: centro, direzione, numero d'onda (per passo della griglia)
  M.pacco = (x, y, dir, k, a, s = .12) => { const I = (x + 1) / 2 * (N - 1), J = (y + 1) / 2 * (N - 1), S = s * N / 2, w = Math.sqrt(k * k + M.m * M.m), cx = Math.cos(dir), cy = Math.sin(dir); for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) { const X = i - I, Y = j - J, q = a * Math.exp(-(X * X + Y * Y) / 2 / S / S), p = k * (X * cx + Y * cy); M.u[j * N + i] += q * Math.cos(p); M.v[j * N + i] += q * w * Math.sin(p); } };
  M.passo = (n = 1, h = .5, F) => { const {u, v, b} = M, m2 = M.m * M.m; for (; n > 0; n--) { for (let j = 1; j < N - 1; j++) for (let i = 1, a = j * N + 1; i < N - 1; i++, a++) f[a] = u[a - 1] + u[a + 1] + u[a - N] + u[a + N] - 4 * u[a] - m2 * u[a]; for (let a = 0; a < f.length; a++) { v[a] = (v[a] + h * (f[a] + (F ? F[a] : 0))) * (1 - b[a]); u[a] = (u[a] + h * v[a]) * (1 - b[a] * .5); } } };
  M.zero = () => { M.u.fill(0); M.v.fill(0); }; return M;
};

// ---------- collisioni: quadrimpulsi [E, x, y, z] in GeV
const CIN = {
  versore: r => { const c = 2 * r() - 1, f = 2 * PI * r(), s = Math.sqrt(1 - c * c); return [s * Math.cos(f), s * Math.sin(f), c]; },
  boost(p, b) { const b2 = b[0] ** 2 + b[1] ** 2 + b[2] ** 2; if (b2 < 1e-12) return p.slice(); const y = 1 / Math.sqrt(1 - b2), k = b[0] * p[1] + b[1] * p[2] + b[2] * p[3], q = (y - 1) / b2 * k + y * p[0]; return [y * (p[0] + k), p[1] + q * b[0], p[2] + q * b[1], p[3] + q * b[2]]; },
  massa: p => Math.sqrt(Math.max(0, p[0] ** 2 - p[1] ** 2 - p[2] ** 2 - p[3] ** 2)), somma: (...L) => L.reduce((a, b) => a.map((v, i) => v + b[i])),
  // decadimento in due corpi del quadrimpulso P, masse a e b
  due(P, a, b, r, n = this.versore(r)) { const M = this.massa(P), k = Math.sqrt(Math.max(0, (M * M - (a + b) ** 2) * (M * M - (a - b) ** 2))) / 2 / M, v = P.slice(1).map(x => x / P[0]); return [[Math.hypot(k, a), n[0] * k, n[1] * k, n[2] * k], [Math.hypot(k, b), -n[0] * k, -n[1] * k, -n[2] * k]].map(q => this.boost(q, v)); },
  // un quark diventa un getto: si divide l'energia in tanti adroni quasi allineati
  getto(P, r) { const L = [], E0 = P[0], n = P.slice(1).map(x => x / Math.hypot(...P.slice(1))), G = gaussDi(r), a = Math.abs(n[2]) < .9 ? [0, 0, 1] : [1, 0, 0], u = [n[1] * a[2] - n[2] * a[1], n[2] * a[0] - n[0] * a[2], n[0] * a[1] - n[1] * a[0]], q = Math.hypot(...u); u.forEach((_, i) => u[i] /= q); const w = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]]; let E = E0; while (E > .8 && L.length < 26) { const z = 1 - (1 - r()) ** .45, e = Math.min(E, Math.max(.6, z * E)), kx = G() * .35, ky = G() * .35; E -= e; const t = r(); L.push({t: t < .62 ? 'h' : t < .88 ? 'gamma' : 'h0', q: t < .62 ? (r() < .5 ? 1 : -1) : 0, p: [e, ...n.map((v, i) => v * e + u[i] * kx + w[i] * ky)]}); } return L; },
  // eventi interi. Restituisce {nome, tracce}
  evento(k, r) {
    const T_ = [], add = (t, q, p) => T_.push({t, q, p}), ZL = (P, t) => { const [a, b] = this.due(P, .1, .1, r); add(t, -1, a); add(t, 1, b); }, J = P => T_.push(...this.getto(P, r)), n = [0, 0, (r() - .5) * .6], moto = M => this.boost([M, 0, 0, 0], [(r() - .5) * .3, (r() - .5) * .3, n[2]]);
    if (k === 'H4l') { const [Z, S] = this.due(moto(125.13), 91.19, 28, r); ZL(Z, 'mu'); ZL(S, 'e'); } else if (k === 'Hgg') { const [a, b] = this.due(moto(125.13), 0, 0, r); add('gamma', 0, a); add('gamma', 0, b); } else if (k === 'Zll') ZL(moto(91.19), r() < .5 ? 'mu' : 'e'); else if (k === 'Wln') { const [a, b] = this.due(moto(80.36), .1, 0, r); add('mu', r() < .5 ? 1 : -1, a); add('nu', 0, b); }
    else if (k === 'tt') { const tt = this.due(this.boost([400, 0, 0, 0], n), 172.6, 172.6, r); tt.forEach((t, i) => { const [W, b] = this.due(t, 80.36, 4.2, r); J(b); const [x, y] = this.due(W, .1, .1, r); if (i) { J(x); J(y); } else { add('mu', 1, x); add('nu', 0, y); } }); } else { const [a, b] = this.due(this.boost([k === 'jj' ? 300 : 91.19, 0, 0, 0], n), 0, 0, r); J(a); J(b); }
    return T_;
  },
  col: {mu: '#ff6f91', e: '#6fd8ff', gamma: '#ffe066', h: '#9ef0b0', h0: '#c9a0ff', nu: '#8a86a0'}, nomi: {mu: 'muone', e: 'elettrone', gamma: 'fotone', h: 'adrone carico', h0: 'adrone neutro', nu: 'neutrino'},
  // la strada nello spazio: elica nel campo magnetico (asse z). L lunghezza massima, B curvatura
  strada(t, u, B = 1, L = 1, n = 36) { const [, x, y, z] = t.p, P = Math.hypot(x, y, z), pt = Math.hypot(x, y) || 1e-6, k = t.q * B / pt, f0 = Math.atan2(y, x), S = L * u, o = []; for (let i = 0; i <= n; i++) { const s = S * i / n, a = s * pt / P * k; const c = Math.abs(k) < 1e-6 ? [s * x / P, s * y / P] : [(Math.sin(f0 + a) - Math.sin(f0)) / k, -(Math.cos(f0 + a) - Math.cos(f0)) / k]; o.push([c[0], c[1], s * z / P]); } return o; }
};

// ---------- copertina: due onde del campo si scontrano, l'energia diventa particelle
const SPETT = [['H4l', 'Un bosone di Higgs', 'due Z, poi due muoni e due elettroni'], ['tt', 'Un quark top e il suo antiquark', 'getti di adroni, un muone, un neutrino che non si vede'], ['Zll', 'Un bosone Z', 'due leptoni in direzioni opposte'], ['Hgg', 'Un bosone di Higgs', 'due fotoni, lo stesso segnale del 2012'], ['jj', 'Due quark', 'due getti: i quark da soli non escono mai']];
function copertina(cv, scr, attiva) {
  const N = 150, M = Mare(N, .1), S = {ang: .5, inc: .46, T: 0, n: -1, ev: [], prima: 0, giu: null, moto: 0}, F = 5.2, DUR = 15;
  const via = () => { S.n = (S.n + 1) % SPETT.length; S.T = 0; S.fatta = false; S.ev = CIN.evento(SPETT[S.n][0], dado(911 + S.giri * 7 + S.n)); S.giri = (S.giri || 0) + (S.n ? 0 : 1); M.pacco(-.62, 0, 0, .55, .95, .13); M.pacco(.62, 0, PI, .55, .95, .13); };
  function mondo(dt) { S.T += dt; if (S.T > DUR || S.n < 0) via(); const n = Math.round(dt * 60); for (let i = 0; i < n; i++) { if (Math.random() < .5) M.tocca(Math.random() * 1.5 - .75, Math.random() * 1.5 - .75, (Math.random() - .5) * .22, .035); M.passo(1, .42); } if (!S.fatta && S.T > 1.9) { S.fatta = true; M.tocca(0, 0, 3.4, .05); } }
  function disegna(t) {
    const w = cv.clientWidth, h = cv.clientHeight, z = Math.min(1.5, devicePixelRatio || 1); if (!w) return; if (cv.width !== Math.round(w * z)) cv.width = Math.round(w * z); if (cv.height !== Math.round(h * z)) cv.height = Math.round(h * z);
    const g = cv.getContext('2d'); g.setTransform(z, 0, 0, z, 0, 0); const G = g.createLinearGradient(0, 0, 0, h); G.addColorStop(0, '#080616'); G.addColorStop(.45, '#140c2c'); G.addColorStop(1, '#030308'); g.fillStyle = G; g.fillRect(0, 0, w, h);
    const larga = w > 760, cam = Camera([larga ? w * .12 : 0, 0, larga ? w * .98 : w, h], {ang: S.ang, inc: S.inc, d: 2.5, f: larga ? 2.05 : 2.5, su: larga ? .02 : .14}); CAMPO.disegna(g, [0, 0, w, h], M.u, N, Object.assign(p => cam(p), {q: {...cam.q, ...spost(cam, w, h)}}), {alt: .2, rete: 16, c0: '#1b1c4e', c1: '#ff9a4d', c2: '#35c9ff', q: Math.min(z, 1.3)});
    const e = S.T - 1.9; if (e > 0) { const c = cam([0, 0, .02]), fl = Math.exp(-e * 1.3); Luce(g, c[0], c[1], 60 + 420 * Math.min(1, e * 2) * (.4 + fl), '#ffd9a0', .95 * fl + .12 * clamp(1 - e / 9, 0, 1)); const u = 1 - Math.exp(-e * 1.1), vita = clamp((DUR - 1.9 - e) / 3, 0, 1);
      for (const q of S.ev) { if (q.t === 'nu') continue; const c_ = CIN.col[q.t], p = q.p, v = {t: q.t, q: q.q, p: [p[0], p[1], p[3], Math.abs(p[2]) + p[0] * .16]}, P = CIN.strada(v, u, 9, q.t === 'mu' ? 1.35 : q.t === 'gamma' ? 1.2 : .55 + .5 * Math.min(1, p[0] / 30), 30).map(cam), l = clamp(p[0] / 14, .35, 1); Scia(g, P, c_, 1 + 1.4 * l, vita * (.45 + .55 * l)); const f = P[P.length - 1]; Luce(g, f[0], f[1], 9 + 14 * l, c_, .9 * vita); } }
    if (!(scr.quando > t - .3) || scr.n !== S.n + (e > 0 ? .5 : 0)) { scr.quando = t; scr.n = S.n + (e > 0 ? .5 : 0); const q = SPETT[Math.max(0, S.n)]; scr.innerHTML = e > 0 ? `<b>${q[1]}</b><span>${q[2]}</span>` : '<b>Due onde si avvicinano</b><span>la loro energia sta per diventare materia</span>'; }
  }
  // la macchina fotografica è spostata di lato: lo stesso spostamento va dato alla scheda grafica
  const spost = (cam, w, h) => { const o = cam([0, 0, 0]), q = cam.q, m = Math.min((w > 760 ? w * .98 : w), h * 1.7) / 2; return {kx: m * 2 / w, ky: m * 2 / h, lato: (o[0] - w / 2) * 2 / w}; };
  cv.style.touchAction = 'pan-y';
  cv.onpointerdown = e => { S.giu = [e.clientX, e.clientY]; S.moto = 0; }; cv.onpointermove = e => { if (!S.giu) return; const dx = e.clientX - S.giu[0], dy = e.clientY - S.giu[1]; S.moto += Math.abs(dx) + Math.abs(dy); S.ang += dx * .006; S.inc = clamp(S.inc + dy * .004, .15, 1.3); S.giu = [e.clientX, e.clientY]; };
  cv.onpointerup = e => { if (S.giu && S.moto < 6) { const r = cv.getBoundingClientRect(), nx = ((e.clientX - r.left) / r.width - .5) * 2, ny = ((e.clientY - r.top) / r.height - .5) * 2; const A = Math.cos(S.ang), B = Math.sin(S.ang), u = nx * .9, v = -ny * 1.1; M.tocca(clamp(A * u - B * v, -.8, .8), clamp(B * u + A * v, -.8, .8), 1.3, .045); } S.giu = null; }; cv.onpointercancel = cv.onpointerleave = () => S.giu = null;
  if (still) { via(); for (let i = 0; i < 200; i++) mondo(1 / 60); }
  let fatta = false;
  (function anima(t) { requestAnimationFrame(anima); const dt = clamp((t - S.prima) / 1e3, 0, .05); S.prima = t; if (document.hidden || !attiva() || (still && fatta && !S.giu)) return; if (!still) { mondo(dt); if (!S.giu) S.ang += dt * .04; } fatta = true; disegna(t / 1e3); })(performance.now());
  new ResizeObserver(() => disegna(performance.now() / 1e3)).observe(cv); cv._S = S; S.mondo = mondo; S.disegna = disegna;
}
// ---------- collegamenti agli altri corsi: corso('REL','tensori','testo del link')
const CORSI = {REL: '../relativita/index.html', QUA: '../quantistica/index.html', MEC: '../meccanica/index.html', ELE: '../elettromagnetismo/index.html', TER: '../termodinamica/index.html', COS: '../cosmologia/index.html'};
const corso = (c, id, t) => `<a href="${CORSI[c]}${id ? '#' + id : ''}" target="_blank" rel="noopener">${t}</a>`;
