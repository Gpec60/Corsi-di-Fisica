// Attrezzi di fluidodinamica: colori, mappe, trasformata di Fourier veloce, tre simulatori (reticolo di Boltzmann, spettrale, inchiostro sulla scheda grafica), copertina
'use strict';
// colori con un significato fisso in tutto il corso: a = pressione, b = velocità, rosa = attrito interno, ac = forza o risultato. Nelle mappe di rotazione: arancione antiorario, azzurro orario
const scala3 = L => { const C = L.map(rgb); return v => { const x = clamp(v, 0, 1) * (C.length - 1), i = Math.min(C.length - 2, Math.floor(x)), t = x - i; return `rgb(${[0, 1, 2].map(k => C[i][k] + (C[i + 1][k] - C[i][k]) * t | 0)})`; }; };
const Caldo = scala3(['#171440', '#4b2391', '#a5307f', '#ec6447', '#ffc060', '#fff4cf']), TINTE = scala3(['#c8f1ff', '#3ba3e8', '#1b3f86', '#0a0d1f', '#7a3512', '#ee8526', '#ffe2ae']), Tinta = v => TINTE(.5 + .5 * clamp(v, -1, 1)), Vel = scala3(['#0a1030', '#143a78', '#2183bd', '#59cdff', '#e6fbff']), Pres = scala3(['#24142e', '#6b2f2a', '#c4652a', '#ffb052', '#fff0cf']);
const Legenda = (g, x, y, w, f, a, b) => { for (let i = 0; i < 40; i++) { g.fillStyle = f(i / 39); g.fillRect(x + w * i / 40, y, w / 40 + 1, 8); } T(g, a, x, y + 23, K.dim, 'left', 12); T(g, b, x + w, y + 23, K.dim, 'right', 12); };
const rgbHex = c => c[0] === '#' ? c : '#bdb8cc', grad = v => it(v, 0) + '°', pc = v => it(v, 1) + '%';
// numeri molto grandi o molto piccoli, scritti con la potenza di dieci
const pot = (v, d = 1) => { if (!v) return '0'; const e = Math.floor(Math.log10(Math.abs(v)) + 1e-9); return e > -3 && e < 5 ? it(v, Math.max(0, d - e)) : it(v / 10 ** e, d) + ' · 10<sup>' + String(e).replace('-', '−') + '</sup>'; };
// parete tratteggiata: segmento da a a b, muro dalla parte n
const Terra = (g, x, y, X, Y, n = 1, c = K.dim) => { const l = Math.hypot(X - x, Y - y), k = Math.max(2, Math.round(l / 11)), u = (X - x) / l, v = (Y - y) / l; Ln(g, [[x, y], [X, Y]], c, 2.5); for (let i = 0; i <= k; i++) { const p = x + u * l * i / k, q = y + v * l * i / k; Ln(g, [[p, q], [p - v * 9 * n - u * 6, q + u * 9 * n - v * 6]], conA(rgbHex(c), .6), 1.3); } };
// acqua con un po' di profondità, e la sua superficie
const Acqua = (g, x, y, w, h, c = '#1c6fb4', a = .85) => { if (h <= 0 || w <= 0) return; const G = g.createLinearGradient(0, y, 0, y + h); G.addColorStop(0, conA(c, a)); G.addColorStop(1, conA('#0a2350', a)); g.fillStyle = G; g.fillRect(x, y, w, h); Ln(g, [[x, y], [x + w, y]], '#c9efff', 1.8); };
// tavola di 256 colori per riempire le immagini in fretta
const tavola = f => { const t = new Uint8ClampedArray(768); for (let i = 0; i < 256; i++) f(i / 255).match(/\d+/g).forEach((v, k) => t[3 * i + k] = +v); return t; }, TAV = {t: tavola(TINTE), v: tavola(Vel), c: tavola(Caldo), p: tavola(Pres)};
// disegna una griglia nx × ny di valori fra 0 e 1 (riga 0 in basso) nel riquadro r; m = tela tenuta da parte
const Mappa = (g, m, r, nx, ny, val, tav, pieno) => { if (!m.c || m.c.width !== nx || m.c.height !== ny) { m.c = document.createElement('canvas'); m.c.width = nx; m.c.height = ny; m.g = m.c.getContext('2d'); m.d = m.g.createImageData(nx, ny); } const D = m.d.data; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const o = 4 * ((ny - 1 - j) * nx + i), k = j * nx + i; if (pieno && pieno[k]) { D[o] = 150; D[o + 1] = 146; D[o + 2] = 170; } else { const c = 3 * (clamp(val(k, i, j), 0, 1) * 255 | 0); D[o] = tav[c]; D[o + 1] = tav[c + 1]; D[o + 2] = tav[c + 2]; } D[o + 3] = 255; } m.g.putImageData(m.d, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(m.c, ...r); };

// corrente animata: tratti chiari che seguono la velocità f(x,y) (scritta in V2) sul piano Q. chiave: quando cambia si riparte da capo
const Correnti = (g, s, w, h, Q, f, dt, {n = 650, vel = .5, tau = .11, vr = 2, vmax = 3, chiave = '', c = '#bfe8ff', l = 1.5} = {}) => { const X = Math.max(Q.cx, w - Q.cx) / Q.z, Y = Math.max(Q.cy, h - Q.cy) / Q.z, k = chiave + Math.round(w); if (!s._F || s._Fk !== k) { s._F = Flusso(n, X, Y); s._Fk = k; for (let i = 0; i < 30; i++) s._F.passo(.03, f, vmax); } s._F.passo(dt * vel, f, vmax); const B = s._F.comete(f, tau, vr, vmax); g.save(); g.lineCap = 'round'; for (let i = 0; i < n; i++) { const o = 8 * i; Ln(g, [Q.P([B[o], B[o + 1]]), Q.P([B[o + 4], B[o + 5]])], conA(c, .2 + .65 * B[o + 3]), l); } g.restore(); };

// ---------- trasformata di Fourier veloce su n = potenza di 2 punti; re e im, da o con passo p
const FFT = (() => { const C = {}; return (re, im, o, p, n, inv) => {
  let q = C[n]; if (!q) { const b = Math.log2(n), r = new Uint16Array(n), c = new Float64Array(n / 2), s = new Float64Array(n / 2); for (let i = 0; i < n; i++) { let k = 0; for (let j = 0; j < b; j++) k |= (i >> j & 1) << b - 1 - j; r[i] = k; } for (let i = 0; i < n / 2; i++) { c[i] = Math.cos(2 * PI * i / n); s[i] = -Math.sin(2 * PI * i / n); } q = C[n] = {r, c, s, a: new Float64Array(n), b: new Float64Array(n)}; }
  const {r, c, s, a, b} = q, S = inv ? -1 : 1; for (let i = 0; i < n; i++) { a[r[i]] = re[o + i * p]; b[r[i]] = im[o + i * p]; }
  for (let l = 1; l < n; l *= 2) { const m = n / 2 / l; for (let k = 0; k < l; k++) { const u = c[k * m], v = S * s[k * m]; for (let i = k; i < n; i += 2 * l) { const j = i + l, x = a[j] * u - b[j] * v, y = a[j] * v + b[j] * u; a[j] = a[i] - x; b[j] = b[i] - y; a[i] += x; b[i] += y; } } }
  const z = inv ? 1 / n : 1; for (let i = 0; i < n; i++) { re[o + i * p] = a[i] * z; im[o + i * p] = b[i] * z; } }; })();
const FFT2 = (re, im, nx, ny, inv) => { for (let j = 0; j < ny; j++) FFT(re, im, j * nx, 1, nx, inv); for (let i = 0; i < nx; i++) FFT(re, im, i, nx, ny, inv); };

// ---------- simulatore spettrale: rotazione w in un quadro periodico Lx × Ly, dw/dt + u·∇w = nu ∇²w (+ spinta di Archimede se c'è il calore q)
class Spettrale {
  constructor(nx, ny, Lx, Ly, nu, calore) {
    const n = nx * ny, F = () => new Float64Array(n); Object.assign(this, {nx, ny, n, Lx, Ly, nu, calore, w: F(), W: [F(), F()], u: F(), v: F(), A: F(), B: F(), C: F(), D: F(), kx: F(), ky: F(), k2: F(), ok: new Uint8Array(n), t: 0}); if (calore) { this.q = F(); this.Q = [F(), F()]; }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const k = j * nx + i, a = i > nx / 2 ? i - nx : i, b = j > ny / 2 ? j - ny : j; this.kx[k] = 2 * PI * a / Lx; this.ky[k] = 2 * PI * b / Ly; this.k2[k] = this.kx[k] ** 2 + this.ky[k] ** 2; this.ok[k] = Math.abs(a) < nx / 3 && Math.abs(b) < ny / 3 ? 1 : 0; }
  }
  carica(f, campo = 'w') { const {nx, ny} = this, x = this[campo], X = this[campo.toUpperCase()]; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) x[j * nx + i] = f(this.Lx * i / nx, this.Ly * j / ny); X[0].set(x); X[1].fill(0); FFT2(X[0], X[1], nx, ny); for (let k = 0; k < this.n; k++) if (!this.ok[k]) X[0][k] = X[1][k] = 0; }
  // velocità nei punti della griglia, dalla trasformata della rotazione
  veloce([a, b]) { const {n, kx, ky, k2, A, B, nx, ny} = this; for (let k = 0; k < n; k++) { const q = k2[k] ? 1 / k2[k] : 0, p = a[k] * q, r = b[k] * q, x = kx[k], y = ky[k]; A[k] = -y * r + x * p; B[k] = y * p + x * r; } FFT2(A, B, nx, ny, 1); }
  // -u·∇X, trasformata, aggiunta in R
  porta([a, b], R) { const {n, kx, ky, A, B, C, D, ok, nx, ny} = this; for (let k = 0; k < n; k++) { const x = kx[k], y = ky[k]; C[k] = -x * b[k] - y * a[k]; D[k] = x * a[k] - y * b[k]; } FFT2(C, D, nx, ny, 1); for (let k = 0; k < n; k++) { C[k] = -(A[k] * C[k] + B[k] * D[k]); D[k] = 0; } FFT2(C, D, nx, ny); for (let k = 0; k < n; k++) if (ok[k]) { R[0][k] = C[k]; R[1][k] = D[k]; } else R[0][k] = R[1][k] = 0; }
  deriva(W, R, Q, S) { this.veloce(W); this.porta(W, R); if (Q) { const {A, B, n, kx, ky, k2, Ra, Pr} = this; this.porta(Q, S); for (let k = 0; k < n; k++) { const q = k2[k] ? 1 / k2[k] : 0; R[0][k] -= Ra * Pr * kx[k] * Q[1][k]; R[1][k] += Ra * Pr * kx[k] * Q[0][k]; S[0][k] += kx[k] * W[1][k] * q; S[1][k] -= kx[k] * W[0][k] * q; } } }
  passo(dt) {
    const {n, k2} = this, c = this.calore, C = c ? [this.W, this.Q] : [this.W], nu = c ? [this.Pr, 1] : [this.nu], Z = this.Z || (this.Z = Array.from({length: 3}, () => C.map(() => [new Float64Array(n), new Float64Array(n)]))), [K1, S, Y] = Z;
    // Runge-Kutta del quarto ordine, con lo smorzamento risolto esattamente a metà passo
    const sm = h => C.forEach((X, m) => { for (let k = 0; k < n; k++) if (k2[k]) { const e = Math.exp(-nu[m] * k2[k] * h); X[0][k] *= e; X[1][k] *= e; } }); sm(dt / 2);
    C.forEach((X, m) => { for (const r of [0, 1]) { S[m][r].set(X[r]); Y[m][r].set(X[r]); } });
    for (const [p, a] of [[1 / 6, .5], [1 / 3, .5], [1 / 3, 1], [1 / 6, 0]]) { this.deriva(Y[0], K1[0], c ? Y[1] : null, K1[1]); C.forEach((X, m) => { for (const r of [0, 1]) { const x = X[r], y = Y[m][r], s = S[m][r], q = K1[m][r]; for (let k = 0; k < n; k++) { s[k] += p * dt * q[k]; y[k] = x[k] + a * dt * q[k]; } } }); }
    C.forEach((X, m) => { for (const r of [0, 1]) X[r].set(S[m][r]); }); sm(dt / 2); if (c) this.dispari(); this.t += dt;
  }
  // le pareti sono piani di simmetria: temperatura e rotazione restano dispari attorno a loro, senza che gli arrotondamenti crescano
  dispari() { const {nx, ny} = this; for (const X of [this.W, this.Q]) for (const x of X) for (let j = 0; j <= ny / 2; j++) for (let i = 0, J = (ny - j) % ny; i < nx; i++) { const a = j * nx + i, b = J * nx + i, v = (x[a] - x[b]) / 2; x[a] = v; x[b] = -v; }
  }
  mostra() { const {C, D, nx, ny, n, W, Q} = this; for (const [X, x] of this.calore ? [[W, this.w], [Q, this.q]] : [[W, this.w]]) { C.set(X[0]); D.set(X[1]); FFT2(C, D, nx, ny, 1); x.set(C); } this.veloce(W); let m = 0; for (let k = 0; k < n; k++) m = Math.max(m, this.A[k] ** 2 + this.B[k] ** 2); this.u.set(this.A); this.v.set(this.B); return Math.sqrt(m); }
  // energia per anelli di numero d'onda
  spettro() { const E = new Float64Array(Math.floor(this.nx / 3)); for (let k = 0; k < this.n; k++) { if (!this.k2[k]) continue; const r = Math.round(Math.sqrt(this.k2[k])); if (r < E.length) E[r] += .5 * (this.W[0][k] ** 2 + this.W[1][k] ** 2) / this.k2[k] / this.n / this.n; } return E; }
}

// ---------- reticolo di Boltzmann a nove velocità: in ogni cella nove mucchietti di fluido, che si scontrano e si spostano. L'aria entra da sinistra a velocità U
const EX9 = [0, 1, 0, -1, 0, 1, -1, -1, 1], EY9 = [0, 0, 1, 0, -1, 1, 1, -1, -1], OP9 = [0, 3, 4, 1, 2, 7, 8, 5, 6], W9 = [4 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 36, 1 / 36, 1 / 36, 1 / 36];
class Reticolo {
  constructor(nx, ny) { const n = nx * ny; Object.assign(this, {nx, ny, n, f: new Float32Array(9 * n), g: new Float32Array(9 * n), s: new Uint8Array(n), r: new Float32Array(n).fill(1), u: new Float32Array(n), v: new Float32Array(n), U: .1, nu: .02, F: [0, 0], q: new Float32Array(9), t: 0}); this.riempi(); }
  eq(f, o, r, u, v) { const z = 1 - 1.5 * (u * u + v * v); for (let k = 0; k < 9; k++) { const c = 3 * (EX9[k] * u + EY9[k] * v); f[o + k] = W9[k] * r * (z + c + .5 * c * c); } }
  riempi() { for (let i = 0; i < this.n; i++) { this.u[i] = this.s[i] ? 0 : this.U; this.v[i] = this.s[i] ? 0 : .12 * this.U * Math.sin(i % this.nx / 14); this.eq(this.f, 9 * i, 1, this.u[i], this.v[i]); } this.t = 0; }
  // corpo: funzione (x, y) => c'è materia? Le celle liberate tornano fluido fermo
  corpo(f) { const {nx, ny, s} = this; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const k = j * nx + i, p = i > 1 && i < nx - 2 && j > 0 && j < ny - 1 && f(i, j) ? 1 : 0; if (s[k] && !p) this.eq(this.f, 9 * k, 1, 0, 0); if (p && !s[k]) this.u[k] = this.v[k] = 0; s[k] = p; } }
  passo() {
    const {nx, ny, f, g, s, r, u, v, U, q} = this, t0 = 3 * this.nu + .5; let fx = 0, fy = 0; const D = this.D || (this.D = EX9.map((x, k) => 9 * (EY9[k] * nx + x) + k));
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i; if (s[k]) continue; const o = 9 * k, a0 = f[o], a1 = f[o + 1], a2 = f[o + 2], a3 = f[o + 3], a4 = f[o + 4], a5 = f[o + 5], a6 = f[o + 6], a7 = f[o + 7], a8 = f[o + 8], R_ = a0 + a1 + a2 + a3 + a4 + a5 + a6 + a7 + a8, x = (a1 + a5 + a8 - a3 - a6 - a7) / R_, y = (a2 + a5 + a6 - a4 - a7 - a8) / R_; r[k] = R_; u[k] = x; v[k] = y;
      const z = 1 - 1.5 * (x * x + y * y), A = R_ / 9, B = R_ / 36, d = x + y, e = y - x;
      q[0] = 4 * A * z; q[1] = A * (z + 3 * x + 4.5 * x * x); q[3] = A * (z - 3 * x + 4.5 * x * x); q[2] = A * (z + 3 * y + 4.5 * y * y); q[4] = A * (z - 3 * y + 4.5 * y * y); q[5] = B * (z + 3 * d + 4.5 * d * d); q[7] = B * (z - 3 * d + 4.5 * d * d); q[6] = B * (z + 3 * e + 4.5 * e * e); q[8] = B * (z - 3 * e + 4.5 * e * e);
      // i vortici più piccoli di una cella frenano come una viscosità in più (Smagorinsky)
      const n1 = a1 - q[1], n2 = a2 - q[2], n3 = a3 - q[3], n4 = a4 - q[4], n5 = a5 - q[5], n6 = a6 - q[6], n7 = a7 - q[7], n8 = a8 - q[8], xx = n1 + n3 + n5 + n6 + n7 + n8, yy = n2 + n4 + n5 + n6 + n7 + n8, xy = n5 + n7 - n6 - n8, w = 1 / (.5 * (t0 + Math.sqrt(t0 * t0 + .5 * Math.sqrt(xx * xx + yy * yy + 2 * xy * xy) / R_))), bordo = i === 0 || j === 0 || i === nx - 1 || j === ny - 1;
      for (let m = 0; m < 9; m++) { const p = f[o + m] + w * (q[m] - f[o + m]), b = o + D[m]; if (bordo) { const X = i + EX9[m], Y = j + EY9[m]; if (X < 0 || Y < 0 || X >= nx || Y >= ny) continue; } if (s[(b - m) / 9]) { g[o + OP9[m]] = p; fx += 2 * p * EX9[m]; fy += 2 * p * EY9[m]; } else g[b] = p; }
    }
    for (let i = 0; i < nx; i++) { this.eq(g, 9 * i, 1, U, 0); this.eq(g, 9 * ((ny - 1) * nx + i), 1, U, 0); } for (let j = 0; j < ny; j++) { const o = 9 * j * nx; this.eq(g, o, 1, U, 0); const e = o + 9 * (nx - 1); for (let m = 0; m < 9; m++) g[e + m] = g[e - 9 + m]; }
    this.f = g; this.g = f; this.F = [fx, fy]; this.t++;
  }
  rot(k) { const {nx, u, v} = this; return v[k + 1] - v[k - 1] - u[k + nx] + u[k - nx] || 0; }
}

// fili di fumo in un Reticolo: entrano da sinistra a righe e seguono la corrente
const Fumo = (L, righe = 13, n = 2200) => { const X = new Float32Array(2 * n), C = new Uint8Array(n); let k = 0; for (let i = 0; i < n; i++) X[2 * i] = -9; return {X, C, n, passo(dt) { const {nx, ny, u, v, s} = L; for (let i = 0; i < n; i++) { let x = X[2 * i], y = X[2 * i + 1]; if (x < 0) continue; const a = Math.min(nx - 2, x | 0), b = Math.min(ny - 2, y | 0), p = x - a, q = y - b, o = b * nx + a, w = (1 - p) * (1 - q), e = p * (1 - q), r = (1 - p) * q, z = p * q; x += dt * (u[o] * w + u[o + 1] * e + u[o + nx] * r + u[o + nx + 1] * z); y += dt * (v[o] * w + v[o + 1] * e + v[o + nx] * r + v[o + nx + 1] * z); if (x > nx - 2 || y < 1 || y > ny - 2 || s[(y | 0) * nx + (x | 0)]) x = -9; X[2 * i] = x; X[2 * i + 1] = y; } for (let j = 0; j < righe; j++) { X[2 * k] = 1 + Math.random() * dt * L.U; X[2 * k + 1] = ny * (j + .5) / righe; C[k] = j; k = (k + 1) % n; } }, disegna(g, r, z = 1.7) { const a = r[2] / L.nx, b = r[3] / L.ny; for (let i = 0; i < n; i++) if (X[2 * i] >= 0) { g.fillStyle = C[i] % 2 ? 'rgba(255,214,150,.9)' : 'rgba(205,240,255,.9)'; g.fillRect(r[0] + X[2 * i] * a - z / 2, r[1] + r[3] - X[2 * i + 1] * b - z / 2, z, z); } }}; };

// ---------- inchiostro sulla scheda grafica: velocità, pressione e colore in tre immagini, aggiornate a ogni fotogramma
const INK = {
  ok() { return GL.ok && !!(GL.gl.getExtension('EXT_color_buffer_float') || GL.gl.getExtension('EXT_color_buffer_half_float')); },
  prepara() { if (this.p) return; const P = (n, s) => GL.prog(PIENO, 'precision highp float;in vec2 u;out vec4 o;uniform vec2 px;' + s);
    this.p = {
      porta: P('', 'uniform sampler2D v,t;uniform float dt,sm;uniform vec2 un;void main(){vec2 a=texture(v,u).xy;vec2 m=u-.5*dt*a*un;vec2 q=u-dt*texture(v,m).xy*un;o=texture(t,q)*sm;}'),
      spinta: P('', `uniform sampler2D v;uniform vec4 S[4],F[4];uniform float asp,U,dt,conf;float W(vec2 q){return texture(v,q+vec2(px.x,0.)).y-texture(v,q-vec2(px.x,0.)).y-texture(v,q+vec2(0.,px.y)).x+texture(v,q-vec2(0.,px.y)).x;}
        void main(){vec2 a=texture(v,u).xy;float w=W(u);vec2 n=vec2(abs(W(u+vec2(px.x,0.)))-abs(W(u-vec2(px.x,0.))),abs(W(u+vec2(0.,px.y)))-abs(W(u-vec2(0.,px.y))));n/=length(n)+1e-4;a+=conf*dt*vec2(n.y,-n.x)*w;
        for(int i=0;i<4;i++){if(S[i].z<=0.)continue;vec2 d=(u-S[i].xy)*vec2(asp,1.);float r=length(d);if(S[i].w>.5)a=mix(F[i].xy,a,smoothstep(S[i].z-.004,S[i].z+.004,r));else a+=F[i].xy*exp(-r*r/S[i].z/S[i].z)*dt;}
        if(U>0.){a=mix(vec2(U,0.),a,smoothstep(0.,.03,u.x));}o=vec4(clamp(a,-3.,3.),0.,1.);}`),
      div: P('', 'uniform sampler2D v;void main(){vec2 l=texture(v,u-vec2(px.x,0.)).xy,r=texture(v,u+vec2(px.x,0.)).xy,b=texture(v,u-vec2(0.,px.y)).xy,t=texture(v,u+vec2(0.,px.y)).xy;if(u.y<px.y)b.y=-texture(v,u).y;if(u.y>1.-px.y)t.y=-texture(v,u).y;o=vec4(.5*(r.x-l.x+t.y-b.y),0.,0.,1.);}'),
      jac: P('', 'uniform sampler2D p,d;void main(){float l=texture(p,u-vec2(px.x,0.)).x,r=u.x>1.-px.x?0.:texture(p,u+vec2(px.x,0.)).x,b=texture(p,u-vec2(0.,px.y)).x,t=texture(p,u+vec2(0.,px.y)).x;o=vec4((l+r+b+t-texture(d,u).x)*.25,0.,0.,1.);}'),
      gra: P('', 'uniform sampler2D p,v;void main(){float l=texture(p,u-vec2(px.x,0.)).x,r=u.x>1.-px.x?0.:texture(p,u+vec2(px.x,0.)).x,b=texture(p,u-vec2(0.,px.y)).x,t=texture(p,u+vec2(0.,px.y)).x;o=vec4(texture(v,u).xy-.5*vec2(r-l,t-b),0.,1.);}'),
      tinta: P('', 'uniform sampler2D t;uniform vec4 S[4],C[4];uniform float asp,righe,T,dt;vec3 pal(float x){vec3 a=vec3(.02,.85,.9),b=vec3(.10,.28,1.),c=vec3(1.,.13,.42),d=vec3(1.,.62,.08);x*=3.;return x<1.?mix(a,b,x):x<2.?mix(b,c,x-1.):mix(c,d,x-2.);}void main(){vec4 a=texture(t,u);if(righe>0.&&u.x<.035){float k=u.y*righe,i=floor(k),f=abs(fract(k)-.5);a.rgb=pal(clamp(u.y,0.,1.))*smoothstep(.34,.12,f)*1.15;}for(int i=0;i<4;i++){if(C[i].w<=0.)continue;vec2 d=(u-S[i].xy)*vec2(asp,1.);a.rgb+=C[i].rgb*exp(-dot(d,d)/C[i].w/C[i].w)*dt*4.;}o=vec4(min(a.rgb,vec3(3.)),1.);}'),
      vedi: P('', `uniform sampler2D t;uniform vec4 S[4];uniform float asp;void main(){vec3 c=texture(t,u).rgb;float l=dot(texture(t,u-vec2(px.x,0.)).rgb,vec3(.33)),r=dot(texture(t,u+vec2(px.x,0.)).rgb,vec3(.33)),b=dot(texture(t,u-vec2(0.,px.y)).rgb,vec3(.33)),h=dot(texture(t,u+vec2(0.,px.y)).rgb,vec3(.33));vec3 n=normalize(vec3((l-r)*1.6,(b-h)*1.6,.55));float d=.55+.6*max(0.,dot(n,normalize(vec3(-.4,.6,.7)))),s=pow(max(0.,dot(n,normalize(vec3(-.25,.45,1.)))),40.);
        c=c*d+s*.18*min(1.,dot(c,vec3(.4)));c+=vec3(.012,.02,.055)*(1.2-length(u-.5));for(int i=0;i<4;i++){if(S[i].z<=0.||S[i].w<.5)continue;vec2 q=(u-S[i].xy)*vec2(asp,1.)/S[i].z;float R=length(q);float m=smoothstep(1.03,.97,R);vec3 N=vec3(q,sqrt(max(0.,1.-R*R)));float L=max(0.,dot(N,normalize(vec3(-.45,.6,.65))));float F=pow(1.-N.z,3.);vec3 k=vec3(.035,.04,.07)+vec3(.30,.33,.44)*L*L+vec3(.35,.55,.8)*F*.5+pow(L,30.)*.6;c=mix(c*(1.-.55*smoothstep(1.5,.9,R)),k,m);}c=1.-exp(-c*1.5);o=vec4(pow(c,vec3(.82)),1.);}`)}; },
  tela(w, h) { const gl = GL.gl, t = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); return {t, f, w, h}; },
  // una vasca: n righe per la velocità, m per il colore, asp = larghezza / altezza. Le lunghezze si misurano in altezze
  vasca(n, m, asp) { this.prepara(); const c = k => [this.tela(Math.round(k * asp), k), this.tela(Math.round(k * asp), k)]; return {asp, v: c(n), p: c(n), d: this.tela(Math.round(n * asp), n), t: c(m), n, U: 0, conf: .6, righe: 0, sm: 1, S: [], T: 0}; },
  libera(V) { const gl = GL.gl; [...V.v, ...V.p, V.d, ...V.t].forEach(q => { gl.deleteTexture(q.t); gl.deleteFramebuffer(q.f); }); },
  // S: elenco di {x, y, r, solido?, vx, vy, col, rc}: x e y in altezze dal basso a sinistra; un solido si muove a (vx,vy), altrimenti (vx,vy) è una spinta
  usa(p, V, dst, tex, U) { const gl = GL.gl; gl.useProgram(p); gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f); gl.viewport(0, 0, dst.w, dst.h); gl.uniform2f(GL.U(p, 'px'), 1 / dst.w, 1 / dst.h); Object.entries(tex).forEach(([k, q], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, q.t); gl.uniform1i(GL.U(p, k), i); }); for (const k in U) { const v = U[k]; v.v4 ? gl.uniform4fv(GL.U(p, k), v.v4) : v.length ? gl.uniform2f(GL.U(p, k), ...v) : gl.uniform1f(GL.U(p, k), v); } gl.drawArrays(gl.TRIANGLES, 0, 3); },
  vett(V) { const S = new Float32Array(16), F = new Float32Array(16), C = new Float32Array(16); V.S.slice(0, 4).forEach((q, i) => { S.set([q.x / V.asp, q.y, q.r, q.solido ? 1 : 0], 4 * i); F.set([q.vx || 0, q.vy || 0, 0, 0], 4 * i); if (q.col) C.set([...q.col, q.rc || q.r], 4 * i); }); return {S: {v4: S}, F: {v4: F}, C: {v4: C}}; },
  passo(V, dt, giri = 22) { const gl = GL.gl, p = this.p, un = [1 / V.asp, 1], {S, F, C} = this.vett(V), gira = k => V[k].reverse(); gl.disable(gl.BLEND); gl.bindVertexArray(GL.vuoto); V.T += dt;
    this.usa(p.porta, V, V.v[1], {v: V.v[0], t: V.v[0]}, {dt, sm: 1, un}); gira('v'); this.usa(p.spinta, V, V.v[1], {v: V.v[0]}, {S, F, asp: V.asp, U: V.U, dt, conf: V.conf * V.n / 10}); gira('v');
    this.usa(p.div, V, V.d, {v: V.v[0]}, {}); for (let i = 0; i < giri; i++) { this.usa(p.jac, V, V.p[1], {p: V.p[0], d: V.d}, {}); gira('p'); } this.usa(p.gra, V, V.v[1], {p: V.p[0], v: V.v[0]}, {}); gira('v');
    this.usa(p.porta, V, V.t[1], {v: V.v[0], t: V.t[0]}, {dt, sm: V.sm, un}); gira('t'); this.usa(p.tinta, V, V.t[1], {t: V.t[0]}, {S, C, asp: V.asp, righe: V.righe, T: V.T, dt}); gira('t'); gl.bindVertexArray(null); },
  mostra(g, r, V, q = 1) { const gl = GL.gl, W = Math.round(r[2] * q), H = Math.round(r[3] * q); GL.misura(W, H); gl.bindVertexArray(GL.vuoto); gl.disable(gl.BLEND); this.usa(this.p.vedi, V, {f: null, w: W, h: H}, {t: V.t[0]}, {S: this.vett(V).S, asp: V.asp, px: [1 / V.t[0].w, 1 / V.t[0].h]}); gl.bindVertexArray(null); GL.copia(g, r, W, H); }
};

// ---------- copertina: un fiume visto dall'alto, con righe di inchiostro, e un sasso che si sposta con il dito
function copertina(cv, scr, attiva) {
  const S = {T: 0, k: 0, giu: 0, prima: 0}, MODI = [['Un sasso nel fiume', 'dietro, i vortici si staccano uno a destra e uno a sinistra', a => a < .8 ? [[a * .42, .72, .075]] : [[a * .5, .56, .085]]], ['Due sassi vicini', 'le due scie si parlano, e si mettono a tempo', a => a < .8 ? [[a * .4, .82, .045], [a * .4, .62, .045]] : [[a * .5, .74, .06], [a * .5, .44, .06]]], ['Tre sassi in fila storta', 'ognuno riceve l\'acqua già agitata da quello prima', a => a < .8 ? [[a * .25, .76, .04], [a * .5, .62, .04], [a * .7, .84, .04]] : [[a * .42, .66, .05], [a * .54, .4, .05], [a * .64, .74, .05]]]], DUR = 22; let V = null, L = null, img = {}, dito = null, pos = [];
  const gpu = INK.ok();
  const prepara = (w, h) => { const a = w / h; if (gpu) { if (V && Math.abs(V.asp - a) < .03) return; if (V) INK.libera(V); const pic = w < 760; V = INK.vasca(pic ? 200 : 216, pic ? 520 : 640, a); V.U = .55; V.righe = pic ? 26 : 22; V.conf = .2; V.sm = .9995; for (let i = 0; i < 24; i++) mondo(.03); } else if (!L) { L = new Reticolo(170, 95); L.nu = .012; L.a = a; } };
  function mondo(dt) { S.T += dt; if (S.T > DUR) { S.T = 0; S.k = (S.k + 1) % MODI.length; } const a = gpu ? V.asp : 170 / 95, M = MODI[S.k][2](a).map(q => [...q]); if (dito) M[0] = [dito[0], dito[1], .085];
    pos = M.map((q, i) => { const p = pos[i] || [q[0], q[1], 0], c = Math.min(1, dt * 7), n = [p[0] + (q[0] - p[0]) * c, p[1] + (q[1] - p[1]) * c, p[2] + (q[2] - p[2]) * Math.min(1, dt * 2)]; n.v = [(n[0] - p[0]) / Math.max(dt, .001), (n[1] - p[1]) / Math.max(dt, .001)]; return n; });
    if (gpu) { V.S = pos.map(p => ({x: p[0], y: p[1], r: p[2], solido: 1, vx: clamp(p.v[0], -1.5, 1.5), vy: clamp(p.v[1], -1.5, 1.5)})); INK.passo(V, dt, 24); } else { L.corpo((x, y) => pos.some(p => (x / 95 - p[0]) ** 2 + (y / 95 - p[1]) ** 2 < p[2] ** 2)); for (let i = 0; i < 6; i++) L.passo(); } }
  function disegna() { const w = cv.clientWidth, h = cv.clientHeight, z = Math.min(1.5, devicePixelRatio || 1); if (!w || !h) return; prepara(w, h); if (cv.width !== Math.round(w * z)) cv.width = Math.round(w * z); if (cv.height !== Math.round(h * z)) cv.height = Math.round(h * z); const g = cv.getContext('2d'); g.setTransform(z, 0, 0, z, 0, 0);
    if (gpu) INK.mostra(g, [0, 0, w, h], V, z); else { const q = Math.max(w / 170, h / 95); Mappa(g, img, [(w - 170 * q) / 2, (h - 95 * q) / 2, 170 * q, 95 * q], 170, 95, k => .5 + L.rot(k) * 9, TAV.t, L.s); }
    const b = dito ? 'd' : S.k; if (scr.n !== b) { scr.n = b; scr.innerHTML = b === 'd' ? '<b>Il tuo sasso</b><span>spostalo: la corrente ha memoria di dove sei passato</span>' : `<b>${MODI[S.k][0]}</b><span>${MODI[S.k][1]}</span>`; } }
  cv.style.touchAction = 'pan-y'; cv.style.cursor = 'pointer'; const dove = e => { const r = cv.getBoundingClientRect(); dito = [(e.clientX - r.left) / r.height, 1 - (e.clientY - r.top) / r.height]; };
  cv.onpointerdown = e => { S.giu = 1; dove(e); }; cv.onpointermove = e => S.giu && dove(e); cv.onpointerup = cv.onpointercancel = cv.onpointerleave = () => { S.giu = 0; dito = null; };
  let fatta = false; (function anima(t) { requestAnimationFrame(anima); const dt = clamp((t - S.prima) / 1e3, 0, .03); S.prima = t; if (document.hidden || !attiva() || (still && fatta && !S.giu)) return; if ((V || L) && (!still || S.giu)) mondo(dt || .016); fatta = true; disegna(); })(performance.now());
  new ResizeObserver(() => attiva() && disegna()).observe(cv); cv._S = S; S.mondo = mondo; S.disegna = disegna;
}
