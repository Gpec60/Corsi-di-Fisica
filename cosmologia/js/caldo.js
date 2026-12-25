// Il conto dei primi minuti (nucleosintesi) e della ricombinazione, fatto dal vero nella pagina.
'use strict';
// ---------- nucleosintesi: neutroni, protoni e nuclei leggeri, risolti istante per istante.
// Reazioni nucleari: Smith, Kawano e Malaney (1993). Reazioni deboli: integrali di Fermi, normalizzati alla vita media del neutrone.
// T9 = temperatura in miliardi di kelvin. Indici: 0 neutroni, 1 protoni, 2 deuterio, 3 trizio, 4 elio-3, 5 elio-4
const REAZ = [
  // [reagente, reagente, prodotto, prodotto (-1: un fotone), NA<sv>(T9) in cm³/s/mol, rapporto fra inversa e diretta]
  [0, 1, 2, -1, t => 4.742e4 * (1 - .8504 * t ** .5 + .4895 * t - .09623 * t ** 1.5 + 8.471e-3 * t * t - 2.8e-4 * t ** 2.5), t => 4.71e9 * t ** 1.5 * Math.exp(-25.82 / t)],
  [2, 1, 4, -1, t => 2.65e3 * t ** (-2 / 3) * Math.exp(-3.72 / t ** (1 / 3)) * (1 + .112 * t ** (1 / 3) + 1.99 * t ** (2 / 3) + 1.56 * t + .162 * t ** (4 / 3) + .324 * t ** (5 / 3)), t => 1.63e10 * t ** 1.5 * Math.exp(-63.75 / t)],
  [2, 2, 4, 0, t => 3.95e8 * t ** (-2 / 3) * Math.exp(-4.259 / t ** (1 / 3)) * (1 + .098 * t ** (1 / 3) + .765 * t ** (2 / 3) + .525 * t + 9.61e-3 * t ** (4 / 3) + .0167 * t ** (5 / 3)), t => 1.73 * Math.exp(-37.94 / t)],
  [2, 2, 3, 1, t => 4.17e8 * t ** (-2 / 3) * Math.exp(-4.258 / t ** (1 / 3)) * (1 + .0978 * t ** (1 / 3) + .518 * t ** (2 / 3) + .355 * t - .0104 * t ** (4 / 3) - .0181 * t ** (5 / 3)), t => 1.73 * Math.exp(-46.8 / t)],
  [4, 0, 3, 1, t => 7.21e8 * (1 - .508 * t ** .5 + .228 * t), t => Math.exp(-8.864 / t)],
  [3, 2, 5, 0, t => 1.063e11 * t ** (-2 / 3) * Math.exp(-4.559 / t ** (1 / 3) - (t / .0754) ** 2) * (1 + .092 * t ** (1 / 3) - .375 * t ** (2 / 3) - .242 * t + 33.82 * t ** (4 / 3) + 55.42 * t ** (5 / 3)) + 8.047e8 * t ** (-2 / 3) * Math.exp(-.4857 / t), t => 5.54 * Math.exp(-204.12 / t)],
  [4, 2, 5, 1, t => 5.021e10 * t ** (-2 / 3) * Math.exp(-7.144 / t ** (1 / 3) - (t / .27) ** 2) * (1 + .058 * t ** (1 / 3) + .603 * t ** (2 / 3) + .245 * t + 6.97 * t ** (4 / 3) + 7.19 * t ** (5 / 3)) + 5.212e8 * t ** -.5 * Math.exp(-1.762 / t), t => 5.55 * Math.exp(-212.98 / t)]];

const FN = {pronto: false, prepara() {
  if (this.pronto) return; this.pronto = true;
  // entropia ed energia di elettroni e positroni, rispetto ai fotoni, in funzione di z = m/T
  this.el = []; for (let i = 0; i <= 120; i++) { const z = i * .25, n = 60, M = 22 + z; let s = 0, u = 0; for (let j = 0; j < n; j++) { const p = (j + .5) * M / n, E = Math.sqrt(p * p + z * z), f = 1 / (Math.exp(E) + 1); s += p * p * (E + p * p / 3 / E) * f; u += p * p * E * f; } const k = M / n * 2 / PI ** 2; this.el.push([s * k * 45 / 4 / PI ** 2, u * k * 15 / PI ** 2]); }
  // n <-> p, con i neutrini alla loro temperatura
  const Q = 1.29333, me = .510999, ex = x => Math.exp(clamp(x, -700, 700)); let W = 0; for (let i = 0, d = (Q - me) / 400; i < 400; i++) { const E = me + (i + .5) * d; W += E * Math.sqrt(E * E - me * me) * (Q - E) ** 2 * d; }
  this.W = []; for (let q = 0; q <= 90; q++) { const T9 = 60 * Math.exp(-q * .085), T = T9 * .0861733, Tn = this.Tnu(T9) * .0861733, M = 30 * Math.max(T, Tn), n = 300; let a = 0, b = 0; const f = (x, d) => { const E = Q + x; if (Math.abs(E) <= me) return; const k = Math.sqrt(1 - me * me / E / E) * E * E * x * x * d; a += k / ((1 + ex(x / Tn)) * (1 + ex(-E / T))); b += k / ((1 + ex(-x / Tn)) * (1 + ex(E / T))); }; for (let i = 0; i < n; i++) { f((i + .5) * M / n, M / n); f(-Q - me - (i + .5) * M / n, M / n); } for (let i = 0, d = (Q - me) / 200; i < 200; i++) f(-(i + .5) * d, d); this.W.push([a / W, b / W]); }
}, e(T9) { const x = Math.min(119.99, 5.9299 / T9 / .25), i = x | 0, f = x - i, A = this.el[i], B = this.el[i + 1]; return [A[0] + f * (B[0] - A[0]), A[1] + f * (B[1] - A[1])]; },
Tnu(T9) { return T9 * ((1 + this.e(T9)[0]) * 4 / 11) ** (1 / 3); }, debole(T9) { const x = Math.min(89.99, Math.log(60 / T9) / .085), i = x | 0, f = x - i, A = this.W[i], B = this.W[i + 1]; return [0, 1].map(k => A[k] * ((B[k] / A[k]) || 0) ** f); }};
function nuclei(eta10, tau = 878.4, Nnu = 3.044) {
  FN.prepara(); const Y = new Float64Array(6), P = [], q = 15.0087; let T = 60, t = .027; Y[0] = 1 / (1 + Math.exp(q / T)); Y[1] = 1 - Y[0];
  const H = T => { const [, u] = FN.e(T), r = 8.418 * T ** 4 * (1 + u + Nnu * 7 / 8 * (FN.Tnu(T) / T) ** 4); return Math.sqrt(8 * PI * 6.6743e-8 / 3 * r); }, sT = T => T * (1 + FN.e(T)[0]) ** (1 / 3);
  while (T > .05) {
    const T2 = T * (T > 1.05 ? .988 : T > .3 ? .997 : .985), dt = Math.log(sT(T) / sT(T2)) / H((T + T2) / 2); T = T2; t += dt; const rho = eta10 * 1e-10 * 20.28 * (T * 1e9) ** 3 * 1.6735e-24 * (1 + FN.e(T)[0]), w = FN.debole(T).map(v => v / tau), K_ = REAZ.map(r => r[4](T) * rho), I_ = REAZ.map(r => r[5](T)); let X = Float64Array.from(Y);
    // passo implicito, linearizzato attorno all'ultima stima
    for (let giro = 0; giro < 2; giro++) {
      const A = []; for (let i = 0; i < 6; i++) { const r = new Float64Array(7); r[i] = 1; r[6] = Y[i]; A.push(r); } const ag = (i, j, v) => A[i][j] -= v * dt; ag(0, 0, -w[0]); ag(1, 0, w[0]); ag(0, 1, w[1]); ag(1, 1, -w[1]);
      REAZ.forEach(([a, b, c, e], r) => { const m = a === b ? .5 : 1, k = K_[r], inv = I_[r] * (e < 0 ? k / rho : k), D = [[a, -1], [b, -1], [c, 1]]; if (e >= 0) D.push([e, 1]); const c0 = k * m * X[a] * X[b]; for (const [i, s] of D) { ag(i, b, s * k * m * X[a]); ag(i, a, s * k * m * X[b]); A[i][6] -= s * c0 * dt; if (e >= 0) { ag(i, e, -s * inv * X[c]); ag(i, c, -s * inv * X[e]); A[i][6] += s * inv * X[c] * X[e] * dt; } else ag(i, c, -s * inv); } });
      for (let i = 0; i < 6; i++) { let m = i; for (let r = i + 1; r < 6; r++) if (Math.abs(A[r][i]) > Math.abs(A[m][i])) m = r; [A[i], A[m]] = [A[m], A[i]]; for (let r = i + 1; r < 6; r++) { const f = A[r][i] / A[i][i]; if (f) for (let c = i; c < 7; c++) A[r][c] -= f * A[i][c]; } }
      for (let i = 5; i >= 0; i--) { let v = A[i][6]; for (let c = i + 1; c < 6; c++) v -= A[i][c] * X[c]; X[i] = v / A[i][i]; }
    }
    for (let i = 0; i < 6; i++) Y[i] = Math.max(X[i], 1e-30); P.push([T, t, ...Y]);
  }
  const L_ = P[P.length - 1]; return {P, Yp: 4 * L_[7], D: L_[4] / L_[3], He3: (L_[5] + L_[6]) / L_[3]};
}
// ---------- ricombinazione: equazione di Peebles. Restituisce [z, frazione ionizzata, opacità accumulata, visibilità]
function ricombina(wb = .0224, wm = .1424, h = .677) {
  const nH = .755 * wb * 1.8784e-26 / 1.6735e-27, H0 = h * 3.2408e-18, m = wm / h / h, r = 4.18e-5 / h / h, P = [], B = 13.6057, me = 9.1093837e-31; let x = 1;
  for (let z = 1900; z >= 150; z -= 2) { const T = T0 * (1 + z), kT = kB * T / eV, n = nH * (1 + z) ** 3, H = H0 * Math.sqrt(m * (1 + z) ** 3 + r * (1 + z) ** 4 + 1 - m), q = (2 * PI * me * kB * T / hP / hP) ** 1.5, S = q * Math.exp(-B / kT) / n, xs = S > 1e6 ? 1 : S * (Math.sqrt(1 + 4 / S) - 1) / 2; if (xs > .985) { x = xs; } else { const t = T / 1e4, al = 1.14e-19 * 4.309 * t ** -.6166 / (1 + .6703 * t ** .53), be = al * q * Math.exp(-B / 4 / kT), dt = 2 / (H * (1 + z)); for (let i = 0; i < 3; i++) { const La = 8 * PI * H / (Math.max(1 - x, 1e-6) * n * (1.21567e-7) ** 3), C = (8.227 + La) / (8.227 + La + be), a = C * al * n * dt, b = C * be * Math.exp(-.75 * B / kT) * dt, x0 = P[P.length - 1][1]; x = (-(1 + b) + Math.sqrt((1 + b) ** 2 + 4 * a * (x0 + b))) / 2 / a; } } P.push([z, x, 0, 0, n, H]); }
  let tau = 0; for (let i = P.length - 1; i >= 0; i--) { const [z, y, , , n, H] = P[i], d = y * n * 6.6524e-29 * cL / (H * (1 + z)); tau += d * 2; P[i][2] = tau; P[i][3] = d * Math.exp(-tau); } return P;
}
