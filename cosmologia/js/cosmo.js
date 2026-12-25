// Attrezzi di cosmologia: modelli d'universo, distanze, campi casuali, cielo di fondo, galassie dipinte, ragnatela in 3D.
// Unità: a = 1 oggi, tempi in 1/H0 dove non è scritto altro.
'use strict';
// ---------- costanti e modello di riferimento (Planck 2018 con BAO, tabella 7)
const cL = 299792458, kB = 1.380649e-23, hP = 6.62607015e-34, eV = 1.602176634e-19, GN = 6.6743e-11, Mpc = 3.0856776e22, AL = 9.4607e15, ANNO = 3.15576e7, Msole = 1.98847e30, T0 = 2.7255;
const REF = {h: .6766, m: .3111, r: 9.13e-5, l: 1 - .3111 - 9.13e-5, b: .0490, w0: -1, wa: 0};
const tH = h => 9.77792 / h;            // 1/H0 in miliardi di anni
const DH = h => 2997.92458 / h;         // c/H0 in megaparsec
const MLA = 3.26156;                    // milioni di anni luce in un megaparsec
// energia oscura con w = w0 + wa(1-a)
const fDE = (a, c) => (c.w0 === undefined || c.w0 === -1) && !c.wa ? 1 : a ** (-3 * (1 + c.w0 + (c.wa || 0))) * Math.exp(-3 * (c.wa || 0) * (1 - a));
const E2 = (a, c) => (c.m || 0) / a ** 3 + (c.r || 0) / a ** 4 + (1 - (c.m || 0) - (c.r || 0) - (c.l || 0)) / a ** 2 + (c.l || 0) * fDE(a, c);
const EE = (a, c) => Math.sqrt(Math.max(1e-12, E2(a, c)));
// età quando il fattore di scala vale a, in 1/H0 (sostituzione a = x² per l'inizio)
const eta = (c, a = 1, n = 400) => integra(x => 2 / (x * EE(x * x, c)), 1e-5, Math.sqrt(a), n);
const tempoG = (c, a = 1) => eta(c, a) * tH(c.h || .6766);
// distanza comovente in c/H0, e curvatura
const chi = (c, z, n = 300) => integra(u => { const a = Math.exp(-u); return 1 / (a * EE(a, c)); }, 0, Math.log(1 + z), n);
const Sk = (c, x) => { const k = 1 - (c.m || 0) - (c.r || 0) - (c.l || 0); return Math.abs(k) < 1e-5 ? x : k > 0 ? Math.sinh(Math.sqrt(k) * x) / Math.sqrt(k) : Math.sin(Math.sqrt(-k) * x) / Math.sqrt(-k); };
// storia completa: [[t, a], ...] con t = 0 oggi, in 1/H0. Integra l'accelerazione, così passa anche dai massimi
function storia(c, avanti = 4, indietro = 4) {
  const acc = a => -.5 * a * ((c.m || 0) / a ** 3 + 2 * (c.r || 0) / a ** 4 + (c.l || 0) * fDE(a, c) * (1 + 3 * ((c.w0 === undefined ? -1 : c.w0) + (c.wa || 0) * (1 - a)))), f = y => [y[1], acc(Math.max(y[0], 1e-4))];
  const via = (s, T) => { let y = [1, 1], t = 0; const P = []; while (Math.abs(t) < T && y[0] > .004 && y[0] < 1e3) { const h = s * Math.min(.01, .02 * y[0] / Math.max(.2, Math.abs(y[1]))); y = rk4(y, f, h); t += h; if (!(y[0] > 0)) { P.push([t, 0]); break; } P.push([t, y[0]]); } return P; };
  const I = via(-1, indietro).reverse(), A = via(1, avanti); return {P: [...I, [0, 1], ...A], nasce: I.length && I[0][1] < .02 ? I[0][0] : null, muore: A.length && A[A.length - 1][1] < .02 ? A[A.length - 1][0] : null, strappo: A.length && A[A.length - 1][1] > 900 ? A[A.length - 1][0] : null};
}
const aQuando = (P, t) => { let i = 0, j = P.length - 1; if (t <= P[0][0]) return P[0][1]; if (t >= P[j][0]) return P[j][1]; while (j - i > 1) { const k = (i + j) >> 1; P[k][0] <= t ? i = k : j = k; } const u = (t - P[i][0]) / (P[j][0] - P[i][0]); return P[i][1] + u * (P[j][1] - P[i][1]); };
// numeri lunghi
const sci = (v, d = 1) => { if (!v) return '0'; const a = Math.abs(v); if (a >= .01 && a < 1e5) return it(v, a < 1 ? d + 2 : a < 100 ? d : 0); let e = Math.floor(Math.log10(a)), m = v / 10 ** e; if (Math.abs(m) > 9.995) { m /= 10; e++; } return `${it(m, d)} × 10<sup>${String(e).replace('-', '−')}</sup>`; };
const SU = n => [...String(n)].map(c => c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
const sciT = (v, d = 1) => sci(v, d).replace(/<sup>(.*?)<\/sup>/, (_, e) => SU(e.replace('−', '-')));   // versione per il disegno
const durata = s => { const a = s / ANNO; return s < 1e-3 ? sciT(s) + ' s' : s < 120 ? it(s, s < 10 ? 2 : 0) + ' secondi' : s < 7200 ? it(s / 60, 0) + ' minuti' : s < 172800 ? it(s / 3600, 0) + ' ore' : a < 2 ? it(s / 86400, 0) + ' giorni' : a < 1e4 ? it(a, 0) + ' anni' : a < 1e6 ? it(Math.round(a / 1e3) * 1e3, 0) + ' anni' : a < 1e9 ? it(a / 1e6, a < 1e7 ? 1 : 0) + ' milioni di anni' : it(a / 1e9, 1) + ' miliardi di anni'; };
const caso = n => Math.floor(Math.random() * n), gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * PI * Math.random());
// generatore ripetibile
const dado = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const gaussDi = r => () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * PI * r());

// ---------- colori
// colore di un corpo nero (approssimato) per T in kelvin
const cn = T => { const t = clamp(T, 800, 40000) / 100, r = t <= 66 ? 255 : 329.7 * (t - 60) ** -.1332, g = t <= 66 ? 99.47 * Math.log(t) - 161.12 : 288.12 * (t - 60) ** -.0755, b = t >= 66 ? 255 : t <= 19 ? 0 : 138.52 * Math.log(t - 10) - 305.04; return [r, g, b].map(v => Math.round(clamp(v, 0, 255))); };
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const scalaC = (S, u) => { const x = clamp(u, 0, .99999) * (S.length - 1), i = Math.floor(x), f = x - i; return S[i].map((v, k) => v + (S[i + 1][k] - v) * f); };
// la scala di colori delle mappe di Planck
const PLK = [[0, 0, 255], [0, 58, 230], [0, 112, 220], [0, 164, 240], [70, 205, 245], [170, 226, 236], [255, 237, 217], [255, 196, 110], [255, 144, 20], [255, 82, 0], [205, 24, 0], [100, 0, 0]].map(c => c);
// colore di una lunghezza d'onda in nanometri
const tintaL = l => { let r = 0, g = 0, b = 0; if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; } else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = (645 - l) / 65; } else r = 1; const k = l < 380 || l > 750 ? .28 : l < 420 ? .3 + .7 * (l - 380) / 40 : l > 700 ? .3 + .7 * (750 - l) / 50 : 1; if (l < 380) { r = .55; g = .2; b = 1; } if (l > 750) { r = 1; g = .1; b = .1; } return [r, g, b].map(v => 255 * clamp(v, 0, 1) * k); };

// ---------- trasformata di Fourier veloce, sul posto. n potenza di due
function fft(re, im, n, o = 0, p = 1, inv = false) {
  for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { const a = o + i * p, c = o + j * p; let t = re[a]; re[a] = re[c]; re[c] = t; t = im[a]; im[a] = im[c]; im[c] = t; } }
  for (let l = 2; l <= n; l <<= 1) { const A = (inv ? 2 : -2) * PI / l, cr = Math.cos(A), ci = Math.sin(A), m = l >> 1; for (let i = 0; i < n; i += l) { let wr = 1, wi = 0; for (let k = 0; k < m; k++) { const a = o + (i + k) * p, c = o + (i + k + m) * p, xr = re[c] * wr - im[c] * wi, xi = re[c] * wi + im[c] * wr; re[c] = re[a] - xr; im[c] = im[a] - xi; re[a] += xr; im[a] += xi; const t = wr * cr - wi * ci; wi = wr * ci + wi * cr; wr = t; } } }
}
const fft2 = (re, im, n, inv) => { for (let i = 0; i < n; i++) fft(re, im, n, i * n, 1, inv); for (let i = 0; i < n; i++) fft(re, im, n, i, n, inv); if (inv) for (let i = 0; i < n * n; i++) { re[i] /= n * n; im[i] /= n * n; } };
// spettro della materia di oggi (Bardeen, Bond, Kaiser, Szalay 1986), k in h/Mpc. caldo > 0 taglia le scale piccole
const PM = (k, G = .21, caldo = 0) => { const q = k / G, T = Math.log(1 + 2.34 * q) / (2.34 * q) * (1 + 3.89 * q + (16.1 * q) ** 2 + (5.46 * q) ** 3 + (6.71 * q) ** 4) ** -.25; return k ** .965 * T * T * Math.exp(-((k * caldo) ** 2)); };
// spostamenti di Zel'dovich in due dimensioni: n×n punti, lato L (Mpc/h). rms degli spostamenti normalizzato a 1 punto di griglia
function zeld2(n, L, seme, caldo = 0) {
  const r = gaussDi(dado(seme)), xr = new Float32Array(n * n), xi = new Float32Array(n * n), yr = new Float32Array(n * n), yi = new Float32Array(n * n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = i > n / 2 ? i - n : i, b = j > n / 2 ? j - n : j, k2 = a * a + b * b, q = j * n + i, u = r(), v = r(); if (!k2 || Math.sqrt(k2) > n / 2.2) continue; const k = 2 * PI / L * Math.sqrt(k2), A = Math.sqrt(PM(k, .21, caldo) * k) / k2; /* k in più: spettro bidimensionale */ xr[q] = -a * A * v; xi[q] = a * A * u; yr[q] = -b * A * v; yi[q] = b * A * u; }
  fft2(xr, xi, n, true); fft2(yr, yi, n, true); let s = 0; for (let q = 0; q < n * n; q++) s += xr[q] ** 2 + yr[q] ** 2; return {x: xr, y: yr, rms: Math.sqrt(s / n / n)};
}

// ---------- galassie dipinte: spirali, ellittiche, irregolari. Una tavolozza di figure già pronte
const galassie = new Map();
function galassia(q) {
  q = ((q % 14) + 14) % 14; if (galassie.has(q)) return galassie.get(q);
  const c = document.createElement('canvas'), n = c.width = c.height = 160, g = c.getContext('2d'), r = dado(q * 97 + 11), G = gaussDi(r); g.translate(n / 2, n / 2); g.globalCompositeOperation = 'lighter';
  const tipo = [0, 1, 0, 0, 1, 0, 2, 0, 1, 0, 0, 0, 1, 0][q], inc = tipo === 1 ? .55 + .45 * r() : .35 + .65 * r(), pa = r() * PI; g.rotate(pa); g.scale(1, inc);
  const mac = (x, y, R, col, a) => { const D = g.createRadialGradient(x, y, 0, x, y, R); D.addColorStop(0, rgb(col, a)); D.addColorStop(.4, rgb(col, a * .35)); D.addColorStop(1, rgb(col, 0)); g.fillStyle = D; g.fillRect(x - R, y - R, 2 * R, 2 * R); };
  if (tipo === 1) { mac(0, 0, 74, [255, 206, 150], .5); mac(0, 0, 40, [255, 220, 170], .7); mac(0, 0, 16, [255, 244, 220], 1); }
  else if (tipo === 2) { for (let i = 0; i < 26; i++) mac(G() * 20, G() * 20, 8 + 12 * r(), r() < .35 ? [255, 120, 150] : [130, 180, 255], .3); for (let i = 0; i < 260; i++) { g.fillStyle = 'rgba(210,228,255,.7)'; g.fillRect(G() * 22, G() * 22, 1.2, 1.2); } }
  else {
    const br = 2 + (q % 3 === 0 ? 2 : 0), av = 2.6 + 1.8 * r(); mac(0, 0, 72, [90, 120, 210], .28);
    for (let i = 0; i < 1500; i++) { const u = r(), R = 8 + 62 * u ** .8, f = Math.floor(r() * br) * 2 * PI / br + av * Math.log(R / 8 + .6) + G() * (.17 + .12 * r()), x = R * Math.cos(f), y = R * Math.sin(f), t = r(); if (t < .05) mac(x, y, 5, [255, 90, 130], .5); else if (t < .2) mac(x, y, 7, [110, 160, 255], .22); g.fillStyle = t < .6 ? 'rgba(170,200,255,.55)' : 'rgba(255,226,190,.5)'; const z = .7 + 1.1 * r(); g.fillRect(x, y, z, z); }
    mac(0, 0, 30, [255, 206, 140], .55); mac(0, 0, 12, [255, 242, 214], 1);
  }
  galassie.set(q, c); return c;
}
const metti = (g, q, x, y, d, a = 1, rot = 0) => { g.save(); g.globalAlpha = a; g.globalCompositeOperation = 'lighter'; g.translate(x, y); if (rot) g.rotate(rot); g.drawImage(galassia(q), -d / 2, -d / 2, d, d); g.restore(); };
// alone luminoso già dipinto, per colore
const alo = new Map();
const alone = (g, x, y, r, col, a = 1) => { const k = col.join(); if (!alo.has(k)) { const c = document.createElement('canvas'); c.width = c.height = 64; const q = c.getContext('2d'), D = q.createRadialGradient(32, 32, 0, 32, 32, 32); D.addColorStop(0, rgb(col, 1)); D.addColorStop(.25, rgb(col, .45)); D.addColorStop(1, rgb(col, 0)); q.fillStyle = D; q.fillRect(0, 0, 64, 64); alo.set(k, c); } const b = g.globalAlpha; g.globalAlpha = b * a; g.drawImage(alo.get(k), x - r, y - r, 2 * r, 2 * r); g.globalAlpha = b; };
// cielo di stelle ferme
const stelle = (g, w, h, n = 140, seme = 5) => { const r = dado(seme); for (let i = 0; i < n; i++) { const x = r() * w, y = r() * h, z = r(); g.fillStyle = rgb(cn(3000 + 9000 * r()), .15 + .6 * z * z); const d = z > .95 ? 2 : 1.1; g.fillRect(x, y, d, d); } };

// ---------- spettro della radiazione di fondo per parametri qualsiasi, dalla tabella SPE
// p = {b: Ωb h², c: Ωc h², k: Ωk, h, ns, As (in 1e-9), tau}
const MULT = SPE.L;
const pesi3 = (V, v) => { let i = 0; while (i < V.length - 2 && V[i + 1] < v) i++; const j = clamp(i - 1, 0, V.length - 4), W = []; for (let q = 0; q < 4; q++) { let w = 1; for (let s = 0; s < 4; s++) if (s !== q) w *= (v - V[j + s]) / (V[j + q] - V[j + s]); W.push([j + q, w]); } return W; };
function spettroCl(p) {
  const wb = pesi3(SPE.B, p.b), wc = pesi3(SPE.C, p.c), nC = SPE.C.length, T = new Float64Array(MULT.length), S = [0, 0, 0, 0];
  for (const [i, u] of wb) for (const [j, v] of wc) { const q = i * nC + j, w = u * v; SPE.T[q].forEach((x, l) => T[l] += w * Math.log(x)); SPE.S[q].forEach((x, l) => S[l] += w * x); }
  // la distanza dall'ultima diffusione cambia con curvatura e H0: i picchi scorrono lungo l
  const m = (p.b + p.c + .00064) / p.h ** 2, r = 4.18e-5 / p.h ** 2, c = {m, r, l: 1 - m - r - (p.k || 0)}, DA = Sk(c, chi(c, S[0])) * DH(p.h), f = DA / (S[2] * 1000);
  return {rs: S[1], z: S[0], DA, theta: S[1] / DA, l1: 0, D(l) { const x = l / f; if (x <= 2) return Math.exp(T[0]) * this.k(l); let i = 0; while (i < MULT.length - 2 && MULT[i + 1] < x) i++; const a = MULT[Math.max(0, i - 1)], b = MULT[i], d = MULT[i + 1], e = MULT[Math.min(MULT.length - 1, i + 2)], t = (x - b) / (d - b), y1 = T[i], y2 = T[i + 1], m1 = (y2 - T[Math.max(0, i - 1)]) / (d - a) * (d - b), m2 = (T[Math.min(MULT.length - 1, i + 2)] - y1) / (e - b) * (d - b); const y = (1 + 2 * t) * (1 - t) ** 2 * y1 + t * (1 - t) ** 2 * m1 + t * t * (3 - 2 * t) * y2 + t * t * (t - 1) * m2; return Math.exp(Math.min(y, 12)) * this.k(l); }, k: l => ((p.As || 2.1) / 2.1) * Math.exp(-2 * ((p.tau === undefined ? .0544 : p.tau) - .0544) * (l > 25 ? 1 : 0)) * (Math.max(l, 2) / 700) ** ((p.ns || .9649) - .9649)};
}
const CIELO = {b: .02237, c: .12, k: 0, h: .6736, ns: .9649, As: 2.1, tau: .0544};
// una mappa del cielo intero: numeri a caso con lo spettro dato. Restituisce {n: 2n×n valori}, l da lmin a lmax
function mappaCielo(D, lmax, seme, n = 200, lmin = 2) {
  const W = n * 2, M = 2 ** Math.ceil(Math.log2(W)), r = gaussDi(dado(seme)), out = new Float32Array(M * n), A = [], B = [];
  for (let m = 0; m <= lmax; m++) { A.push(new Float64Array(lmax + 1)); B.push(new Float64Array(lmax + 1)); }
  for (let l = 2; l <= lmax; l++) { const s = Math.sqrt(D(l) * 2 * PI / l / (l + 1)); for (let m = 0; m <= l; m++) { const u = r(), v = r(); if (l < lmin) continue; A[m][l] = s * u * (m ? Math.SQRT1_2 : 1); B[m][l] = m ? s * v * Math.SQRT1_2 : 0; } }
  const re = new Float64Array(M), im = new Float64Array(M);
  for (let j = 0; j < n; j++) {
    const th = (j + .5) / n * PI, x = Math.cos(th), s = Math.sin(th); re.fill(0); im.fill(0); let pmm = Math.sqrt(1 / 4 / PI);
    for (let m = 0; m <= lmax; m++) {
      if (m) pmm *= -Math.sqrt((2 * m + 1) / (2 * m)) * s; if (Math.abs(pmm) < 1e-30) break; let p0 = 0, p1 = pmm, a = 0, b = 0;
      for (let l = m; l <= lmax; l++) { a += A[m][l] * p1; b += B[m][l] * p1; const l1 = l + 1, c1 = Math.sqrt((4 * l1 * l1 - 1) / (l1 * l1 - m * m)), c0 = Math.sqrt((l * l - m * m) / (4 * l * l - 1)) || 0, p2 = c1 * (x * p1 - c0 * p0); p0 = p1; p1 = p2; }
      if (m) { re[m] = a; im[m] = b; re[M - m] = a; im[M - m] = -b; } else re[0] = a;
    }
    fft(re, im, M, 0, 1, true); out.set(re.map(v => v), j * M);
  }
  return {W: M, H: n, v: out};
}
// guarda una mappa su una sfera (dal di fuori) o distesa in un ovale (proiezione di Mollweide)
function mostraMappa(g, M, [x, y, w, h], modo, ang, inc, max, tav = PLK) {
  const R = 1.25, n = Math.min(520, Math.round(w * R)), m = Math.round(n * h / w), c = M.c || (M.c = document.createElement('canvas')); if (c.width !== n || c.height !== m) { c.width = n; c.height = m; } const q = c.getContext('2d'), I = q.createImageData(n, m), d = I.data;
  if (!tav.lut) { tav.lut = new Uint8Array(768); for (let i = 0; i < 256; i++) scalaC(tav, i / 255).forEach((v, k) => tav.lut[3 * i + k] = v); } const L = tav.lut, ci = Math.cos(inc), si = Math.sin(inc), r = modo === 'sfera' ? Math.min(n, m) / 2 - 1 : Math.min(n / 4, m / 2) - 1;
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
    let X = (i + .5 - n / 2) / r, Y = (m / 2 - j - .5) / r, lat, lon, lu = 1; const p = 4 * (j * n + i);
    if (modo === 'sfera') { const s = X * X + Y * Y; if (s > 1) continue; const Z = Math.sqrt(1 - s), Y2 = Y * ci + Z * si, Z2 = Z * ci - Y * si; lat = Math.asin(clamp(Y2, -1, 1)); lon = Math.atan2(X, Z2) + ang; lu = .42 + .58 * Z; }
    else { if (X * X / 4 + Y * Y > 1) continue; const t = Math.asin(clamp(Y, -1, 1)), cs = Math.cos(t); lat = Math.asin(clamp((2 * t + Math.sin(2 * t)) / PI, -1, 1)); lon = PI * X / 2 / (cs || 1e-6) + ang; }
    const u = Math.floor(((lon / 2 / PI) % 1 + 1) % 1 * M.W), v = clamp(Math.floor((.5 - lat / PI) * M.H), 0, M.H - 1), k = 3 * clamp(Math.round(127.5 + 127.5 * M.v[v * M.W + u] / max), 0, 255);
    d[p] = L[k] * lu; d[p + 1] = L[k + 1] * lu; d[p + 2] = L[k + 2] * lu; d[p + 3] = 255;
  }
  q.putImageData(I, 0, 0); g.imageSmoothingEnabled = true; g.drawImage(c, x, y, w, h);
}

// ---------- scheda grafica: un solo contesto nascosto, copiato nelle figure
const GL = (() => {
  const c = document.createElement('canvas'), gl = c.getContext('webgl', {antialias: false, preserveDrawingBuffer: true, premultipliedAlpha: true}); if (!gl) return {ok: false};
  const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); return p; };
  const P = {}, U = (p, k) => gl.getUniformLocation(p, k), tri = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, tri); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const misura = (w, h) => { if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } gl.viewport(0, 0, w, h); };
  // scena a tutto riquadro
  const frag = (g, [x, y, w, h], nome, sorgente, val, q = 1) => {
    const p = P[nome] || (P[nome] = prog('attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}', 'precision highp float;uniform vec2 res;\n' + sorgente)); const W = Math.round(w * q), H = Math.round(h * q); misura(W, H); gl.useProgram(p); gl.disable(gl.BLEND);
    gl.bindBuffer(gl.ARRAY_BUFFER, tri); const a = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0); gl.uniform2f(U(p, 'res'), W, H);
    for (const k in val) { const v = val[k]; typeof v === 'number' ? gl.uniform1f(U(p, k), v) : gl['uniform' + v.length + 'f'](U(p, k), ...v); } gl.drawArrays(gl.TRIANGLES, 0, 3); g.drawImage(c, 0, 0, W, H, x, y, w, h);
  };
  return {ok: true, gl, c, prog, U, misura, frag};
})();
// ---------- la ragnatela cosmica: 80 000 punti di una simulazione vera (js/simula.js). D(a) è la crescita
const crescitaD = (() => { const V = [], c = {m: .3111, l: .6889}; let S = 0; for (let i = 0; i <= 200; i++) { const a = Math.max(1e-4, i / 200); if (i) for (let q = 0; q < 8; q++) { const u = (i - 1 + (q + .5) / 8) / 200; S += 1 / (u * EE(u, c)) ** 3 / 1600; } V.push(EE(a, c) * S); } const n = V[200]; return a => { if (a < .02) return a * 1.285; const x = clamp(a, 0, 1) * 200, i = Math.min(199, Math.floor(x)); return (V[i] + (V[i + 1] - V[i]) * (x - i)) / n; }; })();
const RETE = {N: 0, prepara() {
  if (this.N || !GL.ok) return; const gl = GL.gl, t = atob(SIMULA), B = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) B[i] = t.charCodeAt(i); this.N = B.length / 16; this.buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.buf); gl.bufferData(gl.ARRAY_BUFFER, B, gl.STATIC_DRAW);
  // la particella va dal reticolo iniziale alla posizione ad a = 0,3 e poi a quella di oggi, per la via più corta nella scatola periodica
  this.p = GL.prog(`attribute vec3 q,m,x;attribute float d;uniform float D,an,inc,zoom,asp,px,luce,fetta;varying vec3 c;
   vec3 corta(vec3 v){return fract(v+.5)-.5;}
   void main(){vec3 h=fract(sin(q*12.9898+q.yzx*78.233)*437.585);vec3 q0=(q+h)/128.;vec3 p=D<.39?q0+corta(m-q0)*D/.39:m+corta(x-m)*(D-.39)/.61;p=fract(p)-.5;
   float A=cos(an),B=sin(an);p.xz=mat2(A,-B,B,A)*p.xz;float C=cos(inc),S=sin(inc);p.yz=mat2(C,-S,S,C)*p.yz;float z=1.3-p.z;gl_Position=vec4(p.x*zoom*2./asp,p.y*zoom*2.,0.,z);
   float k=clamp((d*4.-1.)/2.6,0.,1.)*D;gl_PointSize=clamp(px*(1.9+.3*k)/z,1.3,10.);float f=exp(-p.z*p.z/fetta/fetta)+.12;
   vec3 v=mix(vec3(.16,.30,.95),vec3(.62,.42,1.),smoothstep(0.,.45,k));v=mix(v,vec3(1.,.70,.40),smoothstep(.3,.62,k));v=mix(v,vec3(1.,.93,.8),smoothstep(.7,1.,k));c=v*mix(.28+.68*smoothstep(.05,.4,k),.34,smoothstep(.45,.95,k))*f*luce;}`,
  `precision mediump float;varying vec3 c;void main(){vec2 u=gl_PointCoord*2.-1.;float r=dot(u,u);if(r>1.)discard;float a=exp(-r*3.2)-.04;gl_FragColor=vec4(c*a,1.);}`);
}, disegna(g, [x, y, w, h], {a = 1, ang = 0, inc = .3, zoom = 1, q = 1, luce = 1, fetta = .2}) {
  if (!GL.ok) return false; this.prepara(); const gl = GL.gl, W = Math.round(w * q), H = Math.round(h * q), D = crescitaD(a), M = Math.max(1, W / H); GL.misura(W, H); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(this.p); gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
  const att = [['q', 3, gl.UNSIGNED_BYTE, false, 0], ['d', 1, gl.UNSIGNED_BYTE, true, 3], ['m', 3, gl.UNSIGNED_SHORT, true, 4], ['x', 3, gl.UNSIGNED_SHORT, true, 10]].map(([k, n, t, v, o]) => { const i = gl.getAttribLocation(this.p, k); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, v, 16, o); return i; });
  for (const [k, v] of [['D', D], ['an', ang], ['inc', inc], ['zoom', zoom * M], ['asp', W / H], ['px', H / 420 * Math.sqrt(M) * zoom], ['luce', luce], ['fetta', fetta]]) gl.uniform1f(GL.U(this.p, k), v);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.drawArrays(gl.POINTS, 0, this.N); gl.disable(gl.BLEND); att.forEach(i => gl.disableVertexAttribArray(i));
  // alone luminoso: la stessa immagine rimpicciolita due volte e ridistesa
  const s = this.s || (this.s = [0, 1].map(() => document.createElement('canvas'))); [[4, GL.c, W, H], [14, null, 0, 0]].forEach(([k, src, sw, sh], i) => { const c = s[i], u = c.getContext('2d'); c.width = Math.ceil(W / k); c.height = Math.ceil(H / k); u.imageSmoothingQuality = 'high'; const S = src || s[0]; u.drawImage(S, 0, 0, src ? sw : S.width, src ? sh : S.height, 0, 0, c.width, c.height); });
  g.save(); g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(GL.c, 0, 0, W, H, x, y, w, h); g.globalAlpha = .9; g.drawImage(s[0], x, y, w, h); g.globalAlpha = .8; g.drawImage(s[1], x, y, w, h); g.restore(); return true;
}};
// ---------- copertina: dal plasma alla ragnatela. Il dito, in orizzontale, sceglie il momento
function copertina(cv, scr, attiva) {
  const S = {u: 0, M: null, prima: 0, m: null}, c = REF, eti = [];
  const aDi = u => 10 ** (-3.35 + 3.35 * u);
  function disegna(t) {
    const w = cv.clientWidth, h = cv.clientHeight, z = Math.min(1.5, devicePixelRatio || 1); if (!w) return; if (cv.width !== Math.round(w * z)) cv.width = Math.round(w * z); if (cv.height !== Math.round(h * z)) cv.height = Math.round(h * z);
    const g = cv.getContext('2d'), u = S.u, a = aDi(u), T_ = T0 / a; g.setTransform(z, 0, 0, z, 0, 0); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#020409'; g.fillRect(0, 0, w, h);
    // la nebbia: finché l'idrogeno è ionizzato la luce non passa, poi si raffredda e si spegne al nostro occhio
    const neb = 1 / (1 + Math.exp((3000 - T_) / 160)), lu = clamp((T_ - 650) / 2300, 0, 1), W2 = Math.max(w, 2 * h);
    if (lu > 0) {   // plasma: un campo di macchie periodico, in due strati che scorrono piano
      if (!S.m) { const n = 256, G = gaussDi(dado(12)), re = new Float32Array(n * n), im = new Float32Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const A = i > n / 2 ? i - n : i, B = j > n / 2 ? j - n : j, k = Math.hypot(A, B); if (!k) continue; const v = k ** -1.25 * (1 + 1.6 * Math.exp(-(((k - 9) / 4) ** 2))) * Math.exp(-((k / 34) ** 2)); re[j * n + i] = v * G(); im[j * n + i] = v * G(); } fft2(re, im, n, true); let q = 0; re.forEach(x => q += x * x); q = Math.sqrt(q) / n; S.m = re.map(x => x / q); }
      const n = 256, col = cn(T_), q = S.t || (S.t = document.createElement('canvas')); if (Math.abs((S.T || 0) / T_ - 1) > .01) { S.T = T_; q.width = q.height = n; const G = q.getContext('2d'), I = G.createImageData(n, n), f = .3 - .08 * neb; for (let i = 0; i < n * n; i++) { const k = clamp(.74 + f * S.m[i], .1, 1.25); I.data[4 * i] = col[0] * Math.min(1, .25 + .8 * k); I.data[4 * i + 1] = col[1] * k ** 1.25 * .95; I.data[4 * i + 2] = col[2] * k ** 2.2 * .85; I.data[4 * i + 3] = 255; } G.putImageData(I, 0, 0); }
      g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; [[1, 1.15, 7, 3], [.5, 1.7, -11, 5]].forEach(([al, sc, vx, vy]) => { const L = Math.ceil(W2 * .75 * sc); g.globalAlpha = lu ** 1.6 * al; for (let x = ((t * vx) % L + L) % L - L; x < w; x += L) for (let y = ((t * vy) % L + L) % L - L; y < h; y += L) g.drawImage(q, 1, 1, n - 2, n - 2, Math.floor(x), Math.floor(y), L, L); }); g.globalAlpha = 1; }
    RETE.disegna(g, [0, 0, w, h], {a, ang: t * .035 + (S.M ? (S.M[0] - .5) * .5 : 0), inc: .25, zoom: 1.2, q: z * (w > 900 ? .8 : 1), luce: (1 - lu) * (.55 + .75 * Math.sqrt(a))});
    if (a > .055) { const r = dado(77), k = clamp((a - .055) / .25, 0, 1); for (let i = 0; i < 26; i++) { const x = r() * w, y = r() * h, d = (10 + 46 * r() ** 4) * (.5 + .5 * k), v = (r() - .5) * 6; metti(g, i, (x + t * v + w * 4) % w, y, d, .75 * k * (r() < k ? 1 : 0), i); } }
    const s = tempoG(c, a) * 1e9 * ANNO; if (!(scr.quando > t - .12)) { scr.quando = t; scr.innerHTML = `<b>${u > .995 ? 'Oggi: 13,8 miliardi di anni' : durata(s)}</b><span>${it(T_, T_ < 100 ? 1 : 0)} K · l'universo è ${a > .985 ? 'grande come ora' : it(1 / a, a > .2 ? 1 : 0) + ' volte più piccolo'}</span>`; }
  }
  const dito = e => { const r = cv.getBoundingClientRect(); S.M = [clamp((e.clientX - r.left) / r.width, 0, 1)]; };
  cv.onpointerdown = dito; cv.onpointermove = e => { if (e.buttons || e.pointerType === 'mouse') dito(e); }; cv.onpointerleave = () => S.M = null; cv.onpointerup = e => { if (e.pointerType !== 'mouse') S.M = null; };
  let fatta = false; S.u = still ? 1 : 0; S.fermo = 0;
  (function anima(t) { requestAnimationFrame(anima); const dt = clamp((t - S.prima) / 1e3, 0, .05); S.prima = t; if (document.hidden || !attiva() || (still && fatta && !S.M)) return; if (S.M) { S.u += (S.M[0] - S.u) * Math.min(1, dt * 5); S.fermo = 0; } else if (!still) { S.u += dt / 26; if (S.u > 1) { S.u = 1; S.fermo += dt; if (S.fermo > 9) { S.u = 0; S.fermo = 0; } } } fatta = true; disegna(t / 1e3); })(performance.now());
  new ResizeObserver(() => disegna(performance.now() / 1e3)).observe(cv); cv._S = S;
}
// ---------- collegamenti agli altri corsi: corso('REL','universo','testo del link')
const CORSI = {REL: '../relativita/index.html', QUA: '../quantistica/index.html', MEC: '../meccanica/index.html', ELE: '../elettromagnetismo/index.html', TER: '../termodinamica/index.html'};
const corso = (c, id, t) => `<a href="${CORSI[c]}${id ? '#' + id : ''}" target="_blank" rel="noopener">${t}</a>`;
