// Un piccolo disegno animato per ogni corso. EMB[k](g, r, t): centro nell'origine, raggio r, tempo t in secondi
'use strict';
const TAU = 2 * Math.PI, EMB = (() => {
  const {sin, cos, PI, sqrt, abs, exp} = Math, caso = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const linea = (g, P, c, l = 1.2, a = 1) => { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = l; g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.globalAlpha = 1; };
  const punto = (g, x, y, r, c, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.globalAlpha = 1; };
  // Lorenz, calcolato una volta
  const LOR = []; { let x = 1, y = 1, z = 20; for (let i = 0; i < 4200; i++) { const d = .006, a = 10 * (y - x), b = x * (28 - z) - y, c = x * y - 8 / 3 * z; x += a * d; y += b * d; z += c * d; if (i > 400 && i % 2 === 0) LOR.push([x / 25, (25 - z) / 25]); } }
  // orbitale 3d(z²): punti estratti secondo la probabilità
  const ORB = []; { const R = caso(77); while (ORB.length < 420) { const x = R() * 2 - 1, y = R() * 2 - 1, z = R() * 2 - 1, q = x * x + y * y + z * z, f = 3 * z * z - q, p = f * f * exp(-9 * sqrt(q)) * 14; if (q < 1 && R() < p) ORB.push([x, y, z, f > 0]); } }
  const GAS = (() => { const R = caso(5); return Array.from({length: 26}, () => { const a = R() * TAU, v = .3 + R() * 1.1; return {f: R() * TAU, a, v, s: R()}; }); })();
  const COS_ = (() => { const R = caso(31); return Array.from({length: 90}, () => [R() * TAU, sqrt(R()), R()]); })();
  return {
    SNE(g, r, t) { // un pezzo alla volta: quattro postazioni, ognuna aggiunge qualcosa
      const L = r * 1.7, x0 = -L / 2, y = r * .32; linea(g, [[x0, y], [-x0, y]], '#ffd23f', 3, .8); for (let i = 0; i < 9; i++) punto(g, x0 + ((i / 9 + t * .06) % 1) * L, y + r * .1, r * .045, '#ffd23f', .7);
      for (let s = 0; s < 4; s++) { const x = x0 + L * (s + .5) / 4, f = (t * .24 * 4 + 40) % 1, giu = f > .35 && f < .65 ? 1 : 0; linea(g, [[x, -r * .62], [x, -r * (giu ? .06 : .26)]], '#fff3bf', 3); punto(g, x, -r * .62, r * .08, '#ffd23f'); }
      const f = t * .24 * 4, p = f % 1, m = p < .3 ? p / .3 * .5 : p < .7 ? .5 : .5 + (p - .7) / .3 * .5; for (let s = 0; s < 4; s++) { const x = x0 + L * (s + m) / 4, n = s + (p > .5 ? 1 : 0), q = r * .11; g.globalAlpha = 1; g.fillStyle = '#ff8a3d'; g.fillRect(x - q, y - q * 2, q * 2, q * 2 - 2); if (n > 1) { g.fillStyle = '#7fd4ff'; g.fillRect(x - q, y - q * 2.6, q * 2, q * .6); } if (n > 2) punto(g, x, y - q, q * .5, '#fff'); if (n > 3) punto(g, x, y - q * 3, q * .45, '#8be36b'); } },
    MAT(g, r, t) { // fibrazione di Hopf in proiezione stereografica
      const T = .45, ct = cos(T), st = sin(T), W = t * .12;
      for (let k = 0; k < 3; k++) for (let j = 0; j < 10; j++) {
        const eta = .42 + k * .3, ph = j / 10 * TAU + W, P = [];
        for (let i = 0; i <= 44; i++) { const s = i / 44 * TAU, a = cos(eta) * cos(s + ph), b = cos(eta) * sin(s + ph), c = sin(eta) * cos(s), d = sin(eta) * sin(s), w = .36 / (1.02 - d), X = a * w, Y = b * w, Z = c * w; P.push([X * r * 1.25, (Y * st + Z * ct) * r * 1.25]); }
        linea(g, P, `hsl(${30 + j * 9 + k * 22} 95% ${66 + k * 5}%)`, 1.1, .6);
      } },
    MEC(g, r, t) { // orbita di Keplero, con la scia
      const e = .55, a = r * .92, b = a * sqrt(1 - e * e), pos = m => { let E = m; for (let i = 0; i < 7; i++) E -= (E - e * sin(E) - m) / (1 - e * cos(E)); return [a * cos(E), b * sin(E)]; };
      g.save(); g.rotate(-.35); g.globalAlpha = .4; g.strokeStyle = '#ffa25e'; g.lineWidth = 1; g.beginPath(); g.ellipse(0, 0, a, b, 0, 0, TAU); g.stroke();
      const m = t * .9; for (let s = 0; s < 3; s++) { const P = [[a * e, 0]]; for (let i = 0; i <= 14; i++) P.push(pos(s * TAU / 3 + .75 * i / 14)); g.globalAlpha = .2; g.fillStyle = '#ffa25e'; g.beginPath(); P.forEach(p => g.lineTo(...p)); g.fill(); }
      for (let i = 0; i < 26; i++) { const p = pos(m - i * .035); punto(g, p[0], p[1], 3.4 * (1 - i / 30), '#ffe0c2', (1 - i / 26) * .8); }
      const p = pos(m); punto(g, p[0], p[1], r * .085, '#fff'); punto(g, a * e, 0, r * .3, '#ffa25e', .22); punto(g, a * e, 0, r * .15, '#ffd2a0'); g.restore(); },
    SOL(g, r, t) { // trave che si piega
      const f = .34 * sin(t * 1.1), n = 9, m = 3, Q = (i, j) => { const x = i / n * 2 - 1, u = (x + 1) / 2, y = f * u * u * (3 - u) / 2 * 1.4, s = f * 3 * u * (2 - u) / 2 * .7, h = (j / m - .5) * .5; return [(x - s * h) * r * .9, (y + h) * r]; };
      for (let j = 0; j <= m; j++) for (let i = 0; i < n; i++) { const z = (j / m - .5) * f * (1 - i / n) * 6; linea(g, [Q(i, j), Q(i + 1, j)], z < 0 ? `rgb(255 ${200 + z * 120} ${170 + z * 160})` : `rgb(${200 - z * 120} ${210 - z * 30} 255)`, 1.6, .9); }
      for (let i = 0; i <= n; i++) { linea(g, [Q(i, 0), Q(i, m)], '#c9b8a6', 1, .55); for (let j = 0; j <= m; j++) punto(g, ...Q(i, j), 1.7, '#fff', .8); }
      linea(g, [[-r * .92, -r * .5], [-r * .92, r * .5]], '#c9b8a6', 4); },
    FLU(g, r, t) { // corrente attorno a un cilindro (flusso potenziale)
      const R = .34, S = [-.85, -.62, -.42, -.24, -.09, .09, .24, .42, .62, .85];
      S.forEach((y0, k) => { const P = []; for (let i = 0; i <= 40; i++) { const x = i / 20 - 1; let y = y0; for (let q = 0; q < 12; q++) { const d = x * x + y * y; const F = y * (1 - R * R / d) - y0, D = 1 - R * R / d + 2 * R * R * y * y / d / d; y -= F / (D || 1); if (x * x + y * y < R * R) y = Math.sign(y0) * sqrt(Math.max(0, R * R - x * x)) * 1.02; } P.push([x, y]); }
        const V = P.filter(p => p[0] * p[0] + p[1] * p[1] < .98).map(p => [p[0] * r, p[1] * r]); linea(g, V, '#5cc8f2', 1.2, .5); if (V.length > 4) for (let i = 0; i < 2; i++) { const u = ((t * .22 + k * .37 + i * .5) % 1) * (V.length - 1), a = Math.floor(u), b = u - a, A = V[a], B = V[a + 1] || A; punto(g, A[0] + (B[0] - A[0]) * b, A[1] + (B[1] - A[1]) * b, 2, '#dff6ff'); } });
      punto(g, 0, 0, R * r * .96, '#123a4d'); g.strokeStyle = '#a8e6ff'; g.lineWidth = 1.4; g.beginPath(); g.arc(0, 0, R * r * .96, 0, TAU); g.stroke(); },
    CAO(g, r, t) { // attrattore di Lorenz
      const s = r * 1.02, P = LOR.map(p => [p[0] * s, p[1] * s]); linea(g, P, '#ff7f93', .8, .42); const n = LOR.length, i = Math.floor(t * 95) % (n - 130); for (let k = 0; k < 4; k++) linea(g, P.slice(i + k * 30, i + k * 30 + 31), '#ffe1e6', 1 + k * .5, .25 + k * .24); punto(g, ...P[i + 120], 3, '#fff'); },
    ELE(g, r, t) { // dipolo che gira
      g.save(); g.rotate(.5 + .25 * sin(t * .4)); for (const sg of [-1, 1]) for (const L of [.38, .62, .95, 1.6]) { const P = []; for (let i = 1; i < 40; i++) { const a = i / 40 * PI, q = L * sin(a) ** 2; if (q < 1) P.push([sg * q * sin(a) * r, -q * cos(a) * r]); else if (P.length) { linea(g, P, '#46d9c4', 1.2, .7); P.length = 0; } } linea(g, P, '#46d9c4', 1.2, .7);
        const u = ((t * .2 + L) % 1) * PI, q = L * sin(u) ** 2; if (q < 1) punto(g, sg * q * sin(u) * r, -q * cos(u) * r, 2, '#e4fffa'); }
      punto(g, 0, -r * .1, r * .11, '#ff8a7a'); punto(g, 0, r * .1, r * .11, '#7fb2ff'); g.restore(); },
    REL(g, r, t) { // buco nero con il disco
      const D = (da, a, sx) => { for (let k = 0; k < 9; k++) { const q = r * (.56 + k * .055); for (let i = 0; i < 22; i++) { const x = da + (a - da) * i / 22, y = da + (a - da) * (i + 1.4) / 22, m = (x + y) / 2, b = .5 - .42 * cos(m), f = .75 + .25 * sin(m * 5 - t * (3.4 - k * .22) + k); g.globalAlpha = Math.min(1, b * f * (1 - k * .07)); g.strokeStyle = `hsl(${22 + b * 26} 100% ${50 + b * 30}%)`; g.lineWidth = r * .06; g.beginPath(); sx ? g.arc(0, 0, r * (.44 + k * .02), x, y) : g.ellipse(0, 0, q, q * .24, 0, x, y); g.stroke(); } } g.globalAlpha = 1; };
      g.save(); g.rotate(-.18); D(PI, TAU); D(PI, TAU, 1); punto(g, 0, 0, r * .4, '#000'); g.strokeStyle = '#fff0cf'; g.lineWidth = 1.3; g.beginPath(); g.arc(0, 0, r * .405, 0, TAU); g.stroke(); D(0, PI); g.restore(); },
    TER(g, r, t) { // gas in un pallone, colore = velocità
      g.strokeStyle = '#ff6f4d'; g.globalAlpha = .7; g.lineWidth = 1.4; g.beginPath(); g.arc(0, 0, r * .95, 0, TAU); g.stroke(); g.globalAlpha = 1;
      for (const p of GAS) { const c = r * .87, h = p.s * .8, L = 2 * sqrt(1 - h * h), u = t * p.v * .8 / L + p.f, n = Math.floor(u), x = (u - n - .5) * L, a = p.a + n * (PI - 2 * Math.asin(h) * -1) * 1, X = (x * cos(a) - h * sin(a)) * c, Y = (x * sin(a) + h * cos(a)) * c, w = (p.v - .3) / 1.1; for (let k = 3; k >= 0; k--) { const z = k * .035 * p.v * c, S = Math.max(x * c - z, -L / 2 * c); punto(g, S * cos(a) - h * c * sin(a), S * sin(a) + h * c * cos(a), r * .05, `hsl(${215 - w * 205} 95% 68%)`, k ? .16 : 1); } } },
    QUA(g, r, t) { // nuvola 3d
      const a = t * .5, ca = cos(a), sa = sin(a), P = ORB.map(p => [p[0] * ca + p[1] * sa, p[1] * ca - p[0] * sa, p[2], p[3]]); g.save(); g.rotate(.35); for (const p of P) { const y = p[2] * .94 + p[1] * .3, d = .55 + .45 * p[1]; punto(g, p[0] * r * 1.1, -y * r * 1.1, r * .03 * (1 + d), p[3] ? '#9fb0ff' : '#ffb38a', .3 + d * .6); } g.restore(); },
    PAR(g, r, t) { // tracce curve di un evento
      const n = Math.floor(t / 3.2), u = Math.min(1, (t / 3.2 - n) * 2.2), R = caso(n * 97 + 13); R(); R(); g.strokeStyle = '#d58bff'; g.lineWidth = 1; for (const q of [.34, .66, .97]) { g.globalAlpha = .28; g.beginPath(); g.arc(0, 0, r * q, 0, TAU); g.stroke(); }
      for (let i = 0; i < 13; i++) { const a = R() * TAU, k = (R() - .5) * 3.4, c = ['#d58bff', '#7fe0ff', '#ffd36b', '#ff8fb0'][i % 4], P = []; let x = 0, y = 0, h = a; for (let j = 0; j < 30 * u; j++) { x += cos(h) / 30; y += sin(h) / 30; h += k / 30; P.push([x * r * .97, y * r * .97]); } if (P.length > 1) linea(g, P, c, 1.6, .9); } punto(g, 0, 0, 2.5, '#fff'); },
    COS(g, r, t) { // galassie che si allontanano
      for (const [a, q, s] of COS_) { const u = (q + t * .05) % 1, x = u * u * r, w = u; punto(g, x * cos(a), x * sin(a) , .7 + 2.3 * u * (.4 + s), `hsl(${210 - w * 190} 90% ${86 - w * 18}%)`, Math.min(1, (1 - u) * 5) * (.5 + s * .5)); } const G = g.createRadialGradient(0, 0, 0, 0, 0, r * .5); G.addColorStop(0, '#fffbe9'); G.addColorStop(.2, '#bfe6ff88'); G.addColorStop(1, '#7fd4ff00'); g.fillStyle = G; g.beginPath(); g.arc(0, 0, r * .5, 0, TAU); g.fill(); }};
})();
