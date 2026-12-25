// Numeri e conti del corso: valori misurati (PDG 2026, JUNO 2026), costanti che corrono, oscillazioni, matrice CKM, linee dei diagrammi
'use strict';
const HC = .1973269804, HC2 = 389379.37 /* nb GeV² */, HBAR = 6.582119569e-25 /* GeV s */, ALFA = 1 / 137.035999177, GF = 1.1663785e-5, VEV = 246.2196, MZ = 91.1879, MW = 80.3625, MH = 125.13, MT = 172.60, SW2 = .23122, AS = .118;
// masse in GeV e cariche
const MASSE = {e: .51099895e-3, mu: .1056583755, tau: 1.77693, u: .00216, d: .0047, s: .0929, c: 1.2729, b: 4.186, t: MT, W: MW, Z: MZ, H: MH, p: .93827209, n: .93956542, pi: .13957, K: .493677};
// numero in notazione scientifica
const sci = (v, d = 1) => { if (!v) return '0'; let e = Math.floor(Math.log10(Math.abs(v)) + 1e-9), m = v / 10 ** e; if (+m.toFixed(d) >= 10) { m /= 10; e++; } return e > -3 && e < 5 ? it(v, Math.max(0, d - e)) : `${it(m, d)}·10<sup>${String(e).replace('-', '−')}</sup>`; };
const sciT = (v, d = 1) => sci(v, d).replace(/<sup>(.*)<\/sup>/, (_, x) => [...x].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c] || '⁻').join(''));
// un'energia in GeV con l'unità più comoda
const ener = (v, d = 1) => { const a = Math.abs(v); if (a >= .9995e7) return sciT(v, d).replace(/^1(,0)?·/, '') + ' GeV'; const U = [[1e6, 'PeV', 1e6], [1e3, 'TeV', 1e3], [1, 'GeV', 1], [1e-3, 'MeV', 1e-3], [1e-6, 'keV', 1e-6], [1e-9, 'eV', 1e-9], [0, 'meV', 1e-12]], u = U.find(x => a >= x[0] * .9995); return it(v / u[2], a / u[2] >= 100 ? 0 : d) + ' ' + u[1]; };

// ---------- costante forte, due giri, con le soglie dei quark pesanti
const alfaS = (Q, nf0 = 0, A0 = AS) => { let a = A0, l = Math.log(MZ), fine = Math.log(Q); const S = [Math.log(1.2729), Math.log(4.186), Math.log(MT)], nfDi = x => nf0 || 3 + S.filter(s => x > s + 1e-9).length, n = 240, h = (fine - l) / n; for (let i = 0; i < n; i++) { const nf = nfDi(l + h / 2), b0 = (33 - 2 * nf) / 12 / PI, b1 = (153 - 19 * nf) / 24 / PI / PI, f = x => -2 * (b0 * x * x + b1 * x ** 3), k1 = f(a), k2 = f(a + h * k1 / 2); a += h * k2; l += h; if (!(a < 3) || a < 0) return NaN; } return a; };
// costante elettrica: leptoni al primo ordine, quark leggeri con masse efficaci scelte per dare il contributo misurato
const alfaE = Q => { const L = [[1, .000511], [1, .10566], [1, 1.777], [4 / 3, .086], [1 / 3, .086], [1 / 3, .16], [4 / 3, 1.6], [1 / 3, 5]]; let S = 0; for (const [k, m] of L) S += k * Math.log(1 + Q * Q / (m * m * 5.294)); return 1 / (1 / ALFA - S / 3 / PI); };
// Modello Standard a due giri: [g1 (GUT), g2, g3, yt, λ] in funzione di ln μ. V = λ|H|⁴
const RGE = ([g1, g2, g3, y, l]) => { const k = 1 / 16 / PI / PI, a = g1 * g1, b = g2 * g2, c = g3 * g3, t = y * y, p = .6 * a, q = k * k;
  return [k * 4.1 * g1 ** 3 + q * g1 ** 3 * (3.98 * a + 2.7 * b + 8.8 * c - 1.7 * t), -k * 19 / 6 * g2 ** 3 + q * g2 ** 3 * (.9 * a + 35 / 6 * b + 12 * c - 1.5 * t), -k * 7 * g3 ** 3 + q * g3 ** 3 * (1.1 * a + 4.5 * b - 26 * c - 2 * t),
    k * y * (4.5 * t - .85 * a - 2.25 * b - 8 * c) + q * y * (-12 * t * t + 6 * l * l - 12 * l * t + t * (393 / 80 * a + 225 / 16 * b + 36 * c) + 1187 / 600 * a * a - .45 * a * b + 19 / 15 * a * c - 5.75 * b * b + 9 * b * c - 108 * c * c),
    k * (24 * l * l + 12 * l * t - 6 * t * t - 3 * l * (3 * b + p) + .375 * (2 * b * b + (b + p) ** 2)) + q * (-312 * l ** 3 - 144 * l * l * t - 3 * l * t * t + 30 * t ** 3 + 36 * l * l * (3 * b + p) + 80 * l * c * t - 32 * c * t * t - 73 / 8 * l * b * b + 39 / 4 * l * b * p + 629 / 24 * l * p * p + 305 / 16 * b ** 3 - 289 / 48 * b * b * p - 559 / 48 * b * p * p - 379 / 48 * p ** 3 - 8 / 3 * p * t * t - 2.25 * b * b * t + 10.5 * b * p * t - 4.75 * p * p * t + l * t * (22.5 * b + 85 / 6 * p))]; };
const inizioSM = (mh = MH, mt = MT, as = AS) => { const d = mt - 173.34, s = (as - .1184) / .0007; return [Math.sqrt(5 / 3) * (.3583 + .00011 * d), .64779 + .00004 * d, 1.1666 + .00314 * s - .00046 * d, .9369 + .00556 * d - .00042 * s, .12604 + .00206 * (mh - 125.15) - .00004 * d]; };
// la corsa intera: un punto ogni decimo di decade, da mt a 10^19 GeV
const corsaSM = (mh, mt, as) => { let y = inizioSM(mh, mt, as); const l0 = Math.log10(mt || MT), o = [[l0, ...y]], h = .05; for (let l = l0; l < 19; l += h) { y = rk4(y, RGE, h * Math.LN10); if (y.some(v => !isFinite(v) || Math.abs(v) > 9)) break; o.push([l + h, ...y]); } return o; };

// ---------- neutrini: angoli e differenze di massa
const NU = {s12: .3036, s13: .0217, s23: .533, d: 1.21, m21: 7.388e-5, m31: 2.509e-3};
const PMNS = (o = NU) => { const s = [o.s12, o.s13, o.s23].map(Math.sqrt), c = s.map(x => Math.sqrt(1 - x * x)), D = o.d * PI, e = [Math.cos(D), Math.sin(D)], C = (r, i = 0) => [r, i], k = (a, b) => [a * e[0] * b, a * e[1] * b]; const [s1, s3, s2] = s, [c1, c3, c2] = c;
  return [[C(c1 * c3), C(s1 * c3), [s3 * e[0], -s3 * e[1]]], [[-s1 * c2 - c1 * s2 * s3 * e[0], -c1 * s2 * s3 * e[1]], [c1 * c2 - s1 * s2 * s3 * e[0], -s1 * s2 * s3 * e[1]], C(s2 * c3)], [[s1 * s2 - c1 * c2 * s3 * e[0], -c1 * c2 * s3 * e[1]], [-c1 * s2 - s1 * c2 * s3 * e[0], -s1 * c2 * s3 * e[1]], C(c2 * c3)]]; };
// probabilità a → b dopo L chilometri con energia E in GeV
const oscilla = (a, b, LE, o = NU, anti = false) => { const U = PMNS(anti ? {...o, d: -o.d} : o), f = [0, o.m21, o.m31]; let R_ = 0, I = 0; for (let i = 0; i < 3; i++) { const x = U[a][i], y = U[b][i], r = x[0] * y[0] + x[1] * y[1], m = x[0] * y[1] - x[1] * y[0], p = -2.53386 * f[i] * LE; R_ += r * Math.cos(p) - m * Math.sin(p); I += r * Math.sin(p) + m * Math.cos(p); } return R_ * R_ + I * I; };
// moduli della matrice CKM (fit globale, PDG 2026)
const VCKM = [[.97431, .22517, .003763], [.22503, .97345, .04189], [.00863, .04117, .999115]];

// ---------- linee dei diagrammi di Feynman
const Linea = {
  // fermione: freccia verso B; se è antimateria la freccia va al contrario del moto
  f(g, a, b, c = K.mat, w = 3) { Ln(g, [a, b], c, w); const x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, t = Math.atan2(b[1] - a[1], b[0] - a[0]), k = 7 + w; Pol(g, [[x + k * Math.cos(t), y + k * Math.sin(t)], [x - k * Math.cos(t - .6), y - k * Math.sin(t - .6)], [x - k * Math.cos(t + .6), y - k * Math.sin(t + .6)]], c); },
  // onda: fotone, W, Z
  o(g, a, b, c = K.fot, w = 3, fase = 0) { const L_ = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(L_ / 17)), t = Math.atan2(b[1] - a[1], b[0] - a[0]), P = [], m = n * 12; for (let i = 0; i <= m; i++) { const u = i / m, s = L_ * u, y = 6 * Math.sin(2 * PI * n * u + fase) * Math.min(1, 6 * u, 6 * (1 - u)); P.push([a[0] + s * Math.cos(t) - y * Math.sin(t), a[1] + s * Math.sin(t) + y * Math.cos(t)]); } Ln(g, P, c, w); },
  // ricciolo: gluone
  g(g, a, b, c = K.glu, w = 2.6) { const L_ = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(L_ / 14)), t = Math.atan2(b[1] - a[1], b[0] - a[0]), P = [], m = n * 16, r = 8; for (let i = 0; i <= m; i++) { const u = i / m, k = 2 * PI * n * u, e = Math.min(1, 8 * u, 8 * (1 - u)), s = L_ * u - r * Math.sin(k) * e, y = r * (1 - Math.cos(k)) * e - r * .6 * e; P.push([a[0] + s * Math.cos(t) - y * Math.sin(t), a[1] + s * Math.sin(t) + y * Math.cos(t)]); } Ln(g, P, c, w); },
  // tratteggio: Higgs
  h(g, a, b, c = K.hig, w = 3) { Ln(g, [a, b], c, w, [9, 7]); }
};
const Vert = (g, p, c = '#fff') => Dot(g, p[0], p[1], 5, c);
