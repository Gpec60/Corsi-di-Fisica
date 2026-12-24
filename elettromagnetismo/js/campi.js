// Attrezzi per i campi: cariche, linee di campo, frecce, camera e oggetti in tre dimensioni
'use strict';
// carica disegnata come una pallina con il segno
const Carica = (g, x, y, q, r = 13, presa = true) => { if (presa && g._pr) g._pr.push([x, y]); const c = q > 0 ? K.piu : q < 0 ? K.meno : '#8fa39d'; Palla(g, x, y, r, c); g.strokeStyle = '#fff'; g.lineWidth = Math.max(1.6, r / 6); g.beginPath(); if (q) { g.moveTo(x - r * .45, y); g.lineTo(x + r * .45, y); } if (q > 0) { g.moveTo(x, y - r * .45); g.lineTo(x, y + r * .45); } g.stroke(); };
// linea che segue un campo piano E(x,y), a passi uguali. v = 1 nel verso del campo, -1 contro
const linea = (E, x, y, v, stop, ds = .06, max = 420) => { const P = [[x, y]]; for (let i = 0; i < max; i++) { let [a, b] = E(x, y), n = Math.hypot(a, b); if (!(n > 1e-9)) break; const [c, d] = E(x + a / n * ds * v / 2, y + b / n * ds * v / 2), m = Math.hypot(c, d); if (!(m > 1e-9)) break; x += c / m * ds * v; y += d / m * ds * v; P.push([x, y]); if (stop(x, y)) break; } return P; };
// punta di freccia a metà di una spezzata già in pixel
const Punta = (g, P, i, c, k = 8, v = 1) => { const a = P[i], b = P[i + 1]; if (!a || !b) return; const q = Math.atan2((b[1] - a[1]) * v, (b[0] - a[0]) * v), [x, y] = a; Pol(g, [[x + k * Math.cos(q), y + k * Math.sin(q)], [x + k * Math.cos(q + 2.5), y + k * Math.sin(q + 2.5)], [x + k * Math.cos(q - 2.5), y + k * Math.sin(q - 2.5)]], c); };
// piano con unità quadrate: centro in pixel e scala
const Piano = (cx, cy, z) => ({P: (x, y) => [cx + x * z, cy - y * z], inv: (X, Y) => [(X - cx) / z, (cy - Y) / z], z});
// frecciolina di lunghezza compressa, per disegnare un campo su una griglia
const Freccina = (g, X, Y, a, b, c, L, rif) => { const n = Math.hypot(a, b); if (!(n > 1e-9)) return; const l = L * n / (n + rif); if (l < 2) { Dot(g, X, Y, 1.2, c); return; } const u = a / n, v = b / n; Arr(g, X - u * l / 2, Y + v * l / 2, X + u * l / 2, Y - v * l / 2, c, 1.8); };
// sceglie il più vicino di una lista di punti, entro il raggio e
const vicino = (L, x, y, e = 1e9) => { let k = -1; L.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - y); if (d < e) { e = d; k = i; } }); return k; };

// ---------- tre dimensioni: asse z verso l'alto, si gira con il dito (s.ry, s.rx)
const Vista = (s, cx, cy, z) => { const a = Math.cos(s.ry), b = Math.sin(s.ry), c = Math.cos(s.rx), d = Math.sin(s.rx); return p => { const X = p[0] * a - p[1] * b, Y = p[0] * b + p[1] * a; return [cx + z * X, cy - z * (p[2] * c + Y * d), Y * c - p[2] * d]; }; };
const Gira = (s, x, y, f) => { if (f) { s.ry += (x - s._x) * .01; s.rx = clamp(s.rx + (y - s._y) * .008, -.3, 1.5); } s._x = x; s._y = y; return true; };
const rgb = (h, b = 0) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255].map(v => v ** 1.9).concat(b); };
// scena: elenco di ['t', punti, raggio, colore, luce] tubo, ['f', punto, vettore, raggio, colore, luce] freccia, ['p', punto, raggio, colore, luce] palla, ['s', X(i,j), nu, nv, colore(p,i,j)] superficie
const Scena = (g, w, h, P, L, o = {}) => {
  if (SC.ok) {
    const A = [], S = []; for (const e of L) { if (e[0] === 't') SC.tubo(A, e[1], e[2], rgb(e[3], e[4]), e[5] || 7); else if (e[0] === 'f') SC.freccia(A, e[1], e[2], e[3], rgb(e[4], e[5])); else if (e[0] === 'p') SC.palla(A, e[1], e[2], rgb(e[3], e[4]), 10); else S.push({v: SC.pelle(...e.slice(1))}); }
    const O = SC.orto(P, w, h, 14); SC.solidi(g, [0, 0, w, h], O.M, [...S, {v: A}], {orto: 1, occ: O.occ, luce: O.occ.map((v, i) => v + [-.3, -.2, .8][i])}); SC.alone(g, w, g.canvas.clientHeight, o.alone === undefined ? .3 : o.alone); return;
  }
  const z = Math.hypot(...[0, 1].map(i => P([1, 0, 0])[i] - P([0, 0, 0])[i])) || 40;
  for (const e of L.filter(e => e[0] === 's')) { const [, X, a, b] = e; for (let i = 0; i <= a; i += 2) Ln(g, Array.from({length: b + 1}, (_, j) => P(X(i / a, j / b))), '#5a8078', 1); for (let j = 0; j <= b; j += 2) Ln(g, Array.from({length: a + 1}, (_, i) => P(X(i / a, j / b))), '#5a8078', 1); }
  for (const e of L.filter(e => e[0] !== 's').sort((a, b) => P(b[0] === 't' ? b[1][b[1].length >> 1] : b[1])[2] - P(a[0] === 't' ? a[1][a[1].length >> 1] : a[1])[2])) { if (e[0] === 't') Ln(g, e[1].map(P), e[3], Math.max(1.5, 2 * z * (typeof e[2] === 'number' ? e[2] : .03))); else if (e[0] === 'f') { const a = P(e[1]), b = P(e[1].map((v, i) => v + e[2][i])); Arr(g, a[0], a[1], b[0], b[1], e[4], 2.5); } else { const a = P(e[1]); Palla(g, a[0], a[1], Math.max(3, z * (Array.isArray(e[2]) ? e[2][0] : e[2])), e[3]); } }
};
const vet = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], sca = (a, b) => a.reduce((S, v, i) => S + v * b[i], 0), piuV = (a, b, k = 1) => a.map((v, i) => v + k * b[i]);
// sistema lineare con eliminazione di Gauss
const risolvi = (A, b) => { const n = b.length; A = A.map((r, i) => [...r, b[i]]); for (let i = 0; i < n; i++) { let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[p][i])) p = k; [A[i], A[p]] = [A[p], A[i]]; for (let k = i + 1; k < n; k++) { const q = A[k][i] / A[i][i]; if (q) for (let j = i; j <= n; j++) A[k][j] -= q * A[i][j]; } } const x = Array(n); for (let i = n - 1; i >= 0; i--) { let S = A[i][n]; for (let j = i + 1; j < n; j++) S -= A[i][j] * x[j]; x[i] = S / A[i][i]; } return x; };
// numero in potenza di dieci, per i testi
const sci = (v, d = 1) => { if (!v) return '0'; const e = Math.floor(Math.log10(Math.abs(v)) + 1e-9); if (e > -3 && e < 5) return it(v, Math.max(0, d + (e < 0 ? -e : 0))); return it(v / 10 ** e, d) + ' × 10<sup>' + String(e).replace('-', '−') + '</sup>'; };

// ---------- campi di cariche e di fili
// campo di cariche puntiformi: posizioni in cm, cariche in nC, risultato in kV/m
const campo = Q => (x, y) => { let a = 0, b = 0; for (const [u, v, q] of Q) { const X = x - u, Y = y - v, r2 = X * X + Y * Y + 1e-6, k = 89.88 * q / r2 / Math.sqrt(r2); a += k * X; b += k * Y; } return [a, b]; };
// linee: partono dalle cariche positive, a ventaglio, e in mancanza da quelle negative
const disegnaLinee = (g, P, E, Q, W, H, n0, col, ds = .07) => {
  const vicinaA = (x, y, s) => Q.some(q => q[2] * s > 0 && Math.hypot(x - q[0], y - q[1]) < .16), fuori = (x, y) => Math.abs(x) > W || Math.abs(y) > H, usate = Q.map(() => []);
  const tira = (i, v) => { const q = Q[i], n = Math.round(n0 * Math.abs(q[2])), off = usate[i].length ? usate[i][0] : .13; for (let k = 0; k < n; k++) { const a = off + k * 2 * PI / n; if (usate[i].some(u => Math.abs(Math.atan2(Math.sin(u - a), Math.cos(u - a))) < PI / n * .98)) continue; const L_ = linea(E, q[0] + .18 * Math.cos(a), q[1] + .18 * Math.sin(a), v, (x, y) => fuori(x, y) || vicinaA(x, y, -v), ds), f = L_[L_.length - 1]; Q.forEach((o, j) => { if (o[2] * v < 0 && Math.hypot(f[0] - o[0], f[1] - o[1]) < .3) usate[j].push(Math.atan2(f[1] - o[1], f[0] - o[0])); }); const px = L_.map(p => P(...p)); Ln(g, px, col, 1.7); const m = Math.min(px.length - 2, Math.max(6, Math.min(px.length >> 1, 22))); Punta(g, px, m, col, 6, v); } };
  Q.forEach((q, i) => q[2] > 0 && tira(i, 1)); Q.forEach((q, i) => q[2] < 0 && tira(i, -1));
};
const griglia = (g, P, E, w, h, z, col, rif, passoG = 34) => { for (let X = passoG / 2; X < w; X += passoG) for (let Y = passoG / 2; Y < h; Y += passoG) { const [x, y] = [(X - P(0, 0)[0]) / z, (P(0, 0)[1] - Y) / z]; Freccina(g, X, Y, ...E(x, y), col, passoG * .95, rif); } };
const forma = s => Array.from({length: 361}, (_, i) => { const t = i / 360 * 2 * PI, c = Math.cos(t), n = Math.sin(t), r = s.k === 'c' ? 1 : s.k === 'q' ? 1 / Math.max(Math.abs(c), Math.abs(n)) : .95 + .28 * Math.cos(3 * t + .6) - .2 * n; return [s.x + s.R * r * c, s.y + s.R * r * n]; });
const dentroP = (P, x, y) => { let k = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) k = !k; return k; };
const campo2 = Q => (x, y) => { let a = 0, b = 0; for (const [u, v, q] of Q) { const X = x - u, Y = y - v, r2 = X * X + Y * Y + 1e-9; a += q * X / r2; b += q * Y / r2; } return [a, b]; };
