// Gas di particelle, colori da termocamera e piccoli attrezzi di calcolo.
// Unità del gas: massa 1, k = 1. In due dimensioni l'energia media per particella è T.
'use strict';
const CT = [[84, 104, 246], [150, 78, 235], [228, 62, 160], [252, 108, 62], [255, 190, 62], [255, 250, 214]];
const tintaV = u => { const x = clamp(u, 0, .9999) * (CT.length - 1), i = Math.floor(x), f = x - i; return CT[i].map((v, k) => Math.round(v + (CT[i + 1][k] - v) * f)); };
const tinta = (u, a = 1) => { const c = tintaV(u); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };
// palline e aloni già dipinti, uno per ogni tinta: disegnarne mille costa poco
const TI = 28, palle = [], aloni = [];
const dipinta = (u, al) => { const q = clamp(Math.round(u * (TI - 1)), 0, TI - 1), A = al ? aloni : palle; if (A[q]) return A[q]; const c = document.createElement('canvas'), z = c.width = c.height = 64, g = c.getContext('2d'), t = tintaV(q / (TI - 1)), G = al ? g.createRadialGradient(32, 32, 0, 32, 32, 32) : g.createRadialGradient(24, 21, 1, 32, 32, 31);
  if (al) { G.addColorStop(0, `rgba(${t},.9)`); G.addColorStop(.35, `rgba(${t},.28)`); G.addColorStop(1, `rgba(${t},0)`); } else { G.addColorStop(0, '#fff'); G.addColorStop(.3, `rgb(${t})`); G.addColorStop(1, `rgb(${t.map(v => v * .3 | 0)})`); }
  g.fillStyle = G; if (al) g.fillRect(0, 0, z, z); else { g.beginPath(); g.arc(32, 32, 31, 0, 7); g.fill(); } return A[q] = c; };
const sfera = (g, x, y, r, u) => g.drawImage(dipinta(u), x - r, y - r, 2 * r, 2 * r);
const alone = (g, x, y, r, u) => g.drawImage(dipinta(u, true), x - r, y - r, 2 * r, 2 * r);
// numeri a caso
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * PI * Math.random());
const caso = n => Math.floor(Math.random() * n);

// ---------- gas di dischi duri in una scatola [0,w]×[0,h]
function creaGas({n, w = 1, h = 1, r = .01, T = 1, x0 = 0, x1 = w, y0 = 0, y1 = h, uguali = false}) {
  const G = {n, w, h, r, g: 0, vp: 0, par: {}, x: new Float64Array(n), y: new Float64Array(n), vx: new Float64Array(n), vy: new Float64Array(n), k: new Uint8Array(n), J: {l: 0, r: 0, t: 0, b: 0}, Q: 0, L: 0, t: 0};
  const c = Math.ceil(Math.sqrt(n * (x1 - x0) / (y1 - y0))), q = Math.ceil(n / c), P = []; for (let i = 0; i < c * q; i++) P.push(i); for (let i = P.length - 1; i > 0; i--) { const j = caso(i + 1); [P[i], P[j]] = [P[j], P[i]]; }
  for (let i = 0; i < n; i++) { const a = P[i] % c, b = Math.floor(P[i] / c); G.x[i] = x0 + (a + .5 + .3 * (Math.random() - .5)) / c * (x1 - x0); G.y[i] = y0 + (b + .5 + .3 * (Math.random() - .5)) / q * (y1 - y0); if (uguali) { const f = 2 * PI * Math.random(); G.vx[i] = Math.sqrt(2 * T) * Math.cos(f); G.vy[i] = Math.sqrt(2 * T) * Math.sin(f); } else { G.vx[i] = Math.sqrt(T) * gauss(); G.vy[i] = Math.sqrt(T) * gauss(); } }
  return G;
}
const energia = (G, f) => { let E = 0, n = 0; for (let i = 0; i < G.n; i++) if (!f || f(i)) { E += (G.vx[i] ** 2 + G.vy[i] ** 2) / 2; n++; } return n ? E / n : 0; };
const portaT = (G, T, f) => { const e = energia(G, f), k = e > 0 ? Math.sqrt(T / e) : 0; for (let i = 0; i < G.n; i++) if (!f || f(i)) { if (e > 0) { G.vx[i] *= k; G.vy[i] *= k; } else { G.vx[i] = Math.sqrt(T) * gauss(); G.vy[i] = Math.sqrt(T) * gauss(); } } };
// una parete a temperatura T rimanda la particella con una velocità pescata dal suo termostato. G.Q conta il calore entrato
const riscalda = (G, i, T, asse, verso) => { const e = G.vx[i] ** 2 + G.vy[i] ** 2, n = verso * Math.sqrt(-2 * T * Math.log(1 - Math.random())), t = Math.sqrt(T) * gauss(); if (asse) { G.vy[i] = n; G.vx[i] = t; } else { G.vx[i] = n; G.vy[i] = t; } G.Q += (G.vx[i] ** 2 + G.vy[i] ** 2 - e) / 2; };
// muro(i, x prima, y prima): regole in più (divisori, porte)
function avanza(G, dt, muro) {
  const {n, x, y, vx, vy, r, J, par} = G; let vm = 0; for (let i = 0; i < n; i++) vm = Math.max(vm, vx[i] ** 2 + vy[i] ** 2); const S = clamp(Math.ceil(Math.sqrt(vm) * dt / (r * .9)), 1, 12), d = dt / S;
  for (let s = 0; s < S; s++) {
    G.w += G.vp * d;
    for (let i = 0; i < n; i++) {
      const X = x[i], Y = y[i]; vy[i] += G.g * d; x[i] += vx[i] * d; y[i] += vy[i] * d; if (muro) muro(i, X, Y);
      if (x[i] < r) { x[i] = 2 * r - x[i]; if (vx[i] < 0) { J.l -= vx[i]; if (par.l !== undefined) riscalda(G, i, par.l, 0, 1); else vx[i] = -vx[i]; J.l += vx[i]; } }
      if (x[i] > G.w - r) { x[i] = Math.max(r, 2 * (G.w - r) - x[i]); const u = vx[i]; if (u > G.vp) { if (par.r !== undefined) riscalda(G, i, par.r, 0, -1); else { vx[i] = 2 * G.vp - u; G.L += (u * u - vx[i] * vx[i]) / 2; } J.r += u - vx[i]; } }
      if (y[i] < r) { y[i] = 2 * r - y[i]; if (vy[i] < 0) { J.t -= vy[i]; if (par.t !== undefined) riscalda(G, i, par.t, 1, 1); else vy[i] = -vy[i]; J.t += vy[i]; } }
      if (y[i] > G.h - r) { y[i] = 2 * (G.h - r) - y[i]; if (vy[i] > 0) { J.b += vy[i]; if (par.b !== undefined) riscalda(G, i, par.b, 1, -1); else vy[i] = -vy[i]; J.b -= vy[i]; } }
    }
    urti(G);
  }
  G.t += dt;
}
let testa = new Int32Array(0), segue = new Int32Array(0);
function urti(G) {
  const {n, x, y, vx, vy, r} = G, l = Math.max(2 * r, .012), c = Math.ceil(G.w / l) + 1, q = Math.ceil(G.h / l) + 1; if (testa.length < c * q) testa = new Int32Array(c * q); if (segue.length < n) segue = new Int32Array(n); testa.fill(-1, 0, c * q);
  for (let i = 0; i < n; i++) {
    const a = clamp(Math.floor(x[i] / l), 0, c - 1), b = clamp(Math.floor(y[i] / l), 0, q - 1);
    for (let B = Math.max(0, b - 1); B <= Math.min(q - 1, b + 1); B++) for (let A = Math.max(0, a - 1); A <= Math.min(c - 1, a + 1); A++) for (let j = testa[B * c + A]; j >= 0; j = segue[j]) {
      const dx = x[i] - x[j], dy = y[i] - y[j], D = dx * dx + dy * dy; if (D >= 4 * r * r || D === 0) continue; const p = (vx[i] - vx[j]) * dx + (vy[i] - vy[j]) * dy; if (p >= 0) continue; const k = p / D; vx[i] -= k * dx; vy[i] -= k * dy; vx[j] += k * dx; vy[j] += k * dy;
    }
    segue[i] = testa[b * c + a]; testa[b * c + a] = i;
  }
}
// disegna il gas nel quadro [x,y] con z pixel per unità; vmax è la velocità della tinta più calda
const mostraGas = (g, G, X, Y, z, vmax, col) => { for (let i = 0; i < G.n; i++) { const u = Math.hypot(G.vx[i], G.vy[i]) / vmax; if (u > .55) { g.globalAlpha = .5; alone(g, X + G.x[i] * z, Y + G.y[i] * z, G.r * z * 3, u); g.globalAlpha = 1; } sfera(g, X + G.x[i] * z, Y + G.y[i] * z, G.r * z, col ? col(i, u) : u); } };
const cassa = (g, x, y, w, h, c = K.dim, l = 3) => { g.strokeStyle = c; g.lineWidth = l; g.strokeRect(x - l / 2, y - l / 2, w + l, h + l); };
// istogramma di barre: valori V nel quadro [x,y,w,h], massimo m
const Barre = (g, V, [x, y, w, h], m, col, st = 1) => V.forEach((v, i) => { const b = clamp(v / m, 0, 1.02) * h; g.fillStyle = typeof col === 'function' ? col(i) : col; g.fillRect(x + i * w / V.length + st / 2, y + h - b, w / V.length - st, b); });
// ln n! e ln del binomiale
const lnF = (() => { const M = [0]; return n => { n = Math.round(n); if (n < 2) return 0; if (n > 4000) return n * Math.log(n) - n + .5 * Math.log(2 * PI * n) + 1 / 12 / n; while (M.length <= n) M.push(M[M.length - 1] + Math.log(M.length)); return M[n]; }; })();
const lnB = (n, k) => k < 0 || k > n ? -Infinity : lnF(n) - lnF(k) - lnF(n - k);
// numeri scritti con la potenza di dieci
const sci = (v, d = 1) => { if (!v) return '0'; const a = Math.abs(v); if (a >= .01 && a < 1e5) return it(v, a < 1 ? d + 2 : a < 100 ? d : 0); let e = Math.floor(Math.log10(a)), m = v / 10 ** e; if (Math.abs(m) > 9.995) { m /= 10; e++; } return `${it(m, d)} × 10<sup>${String(e).replace('-', '−')}</sup>`; };
const kB = 1.380649e-23, NA = 6.02214076e23, RG = 8.314462618, hP = 6.62607015e-34, hb = hP / 2 / PI, cL = 299792458, eV = 1.602176634e-19;
// collegamenti agli altri corsi: corso('MEC','fasi','testo del link')
const CORSI = {REL: '../relativita/index.html', QUA: '../quantistica/index.html', MEC: '../meccanica/index.html', ELE: '../elettromagnetismo/index.html'};
const corso = (c, id, t) => `<a href="${CORSI[c]}${id ? '#' + id : ''}" target="_blank" rel="noopener">${t}</a>`;
