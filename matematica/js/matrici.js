// Matrici da zero: sistemi, matrice per vettore, colonne, prodotto, inversa, determinante, matrici 3×3
'use strict';
{
const FV = '#0a2a34';
const I2 = [[1, 0], [0, 1]], mix = (A, B, t) => A.map((r, i) => r.map((v, j) => v + (B[i][j] - v) * t));
const VOLTO = [[[0, 0], [1, 0], [1, .8], [.5, 1.25], [0, .8]], [[.35, 0], [.35, .42], [.6, .42], [.6, 0]], [[.72, .5], [.9, .5], [.9, .68], [.72, .68]], [[.72, .98], [.72, 1.3], [.86, 1.3], [.86, .88]]], CV = ['#ffd9a0', '#6b3d22', '#59cdff', '#c86a4a'];
const casa = (g, f, a = 1) => { VOLTO.forEach((P, i) => Pol(g, P.map(f), conA(CV[i], a * (i ? 1 : .9)))); Ln(g, [...VOLTO[0], VOLTO[0][0]].map(f), conA('#ffffff', a), 1.6); };
const n_ = (x, d = 2) => it(x, d), pn = (x, d = 2) => x < 0 ? `(${it(x, d)})` : it(x, d), sg = (x, d = 2) => (x < 0 ? '− ' : '+ ') + it(Math.abs(x), d);
const snap = v => Math.round(v * 2) / 2;
// una tabella scritta per intero, con le righe e le colonne
const tab = (M, n = '') => `<span class="tb">${n}${mat(M)}</span>`, col = v => tab(v.map(x => [x]));
// righe del piano, per una retta a·x + b·y = c dentro un riquadro di un grafico
const retta = (g, Q, [a, b, c], [x0, x1], [y0, y1], col_, w = 2) => { let P; if (Math.abs(b) > Math.abs(a)) P = [[x0, (c - a * x0) / b], [x1, (c - a * x1) / b]]; else P = [[(c - b * y0) / a, y0], [(c - b * y1) / a, y1]]; Scia(g, P.map(p => Q.P(...p)), col_, w); };
const quadretti = (g, Q, [x0, x1], [y0, y1], k = 1) => { for (let x = Math.ceil(x0 / k) * k; x <= x1; x += k) Ln(g, [Q.P(x, y0), Q.P(x, y1)], x ? '#ffffff10' : '#ffffff50', 1); for (let y = Math.ceil(y0 / k) * k; y <= y1; y += k) Ln(g, [Q.P(x0, y), Q.P(x1, y)], y ? '#ffffff10' : '#ffffff50', 1); };

// ============================================================ 1. DUE EQUAZIONI, DUE INCOGNITE
FIG.rette = {nome: 'Due equazioni, due rette, un incrocio', h: 500, anim: 1, s: [['k', [['b', 'La barca'], ['m', 'Due fotografie'], ['p', 'Misure incompatibili']]]],
  c: [['p', 'Prima misura', 0, 24, .5, 12, (v, s) => s.k === 'b' ? 'in discesa ' + it(v, 1) + ' km/h' : s.k === 'm' ? 'a 1 s: x = ' + it(v, 1) + ' m' : 'qui non serve'], ['q', 'Seconda misura', 0, 24, .5, 4, (v, s) => s.k === 'b' ? 'in salita ' + it(v, 1) + ' km/h' : s.k === 'm' ? 'a 3 s: x = ' + it(v, 1) + ' m' : 'k = ' + it(v, 1)]],
  dice: 'Trascina il punto dove le rette si incrociano: cambiano le misure. Oppure muovi i cursori.',
  eq(s) { return s.k === 'b' ? [[1, 1, s.p], [1, -1, s.q]] : s.k === 'm' ? [[1, 1, s.p], [1, 3, s.q]] : [[1, 1, 3], [2, 2, s.q]]; },
  vista(s) { return s.k === 'b' ? [[-2, 24], [-12, 12], 'V, velocità della barca (km/h)', 'C, corrente'] : s.k === 'm' ? [[-14, 24], [-6, 12], 'x₀, posizione di partenza (m)', 'v, velocità (m/s)'] : [[-4, 8], [-4, 8], 'x', 'y']; },
  R: (w, h) => [46, h * .26, w - 70, h * .66],
  d(g, w, h, s, t) {
    fondo(g, w, h, FV); const [X, Y, nx, ny] = this.vista(s), r = this.R(w, h), Q = Graf(g, r, X, Y), E = this.eq(s), D = E[0][0] * E[1][1] - E[0][1] * E[1][0];
    quadretti(g, Q, X, Y, s.k === 'p' ? 1 : 2); Q.assi(nx, ny);
    g.save(); g.beginPath(); g.rect(r[0], r[1], r[2], r[3]); g.clip(); retta(g, Q, E[0], X, Y, K.a, 2.2); retta(g, Q, E[1], X, Y, K.b, 2.2); g.restore();
    if (Math.abs(D) > 1e-9) { const x = (E[0][2] * E[1][1] - E[0][1] * E[1][2]) / D, y = (E[0][0] * E[1][2] - E[0][2] * E[1][0]) / D, P = Q.P(x, y); Luce(g, ...P, 30, K.ac, 1); Presa(g, ...P, K.ac); Eti(g, `${s.k === 'b' ? 'V' : 'x₀'} = ${it(x, 2)},  ${s.k === 'b' ? 'C' : 'v'} = ${it(y, 2)}`, P[0] + 16, P[1] - 14, K.ac, 'left', 13); }
    else Eti(g, Math.abs(s.q - 6) < .01 ? 'le due rette sono la stessa: infinite soluzioni' : 'rette parallele: nessuna soluzione', w / 2, r[1] + 22, K.hot, 'center', 13);
    // la scena in alto: un fiume o una pista
    const top = 12, H = h * .17, y0 = top + H / 2; g.save(); g.beginPath(); g.rect(14, top, w - 28, H); g.clip();
    if (s.k === 'b') { const v = (s.p + s.q) / 2, c = (s.p - s.q) / 2, Gd = g.createLinearGradient(0, top, 0, top + H); Gd.addColorStop(0, '#0d3f55'); Gd.addColorStop(1, '#082a3a'); g.fillStyle = Gd; g.fillRect(14, top, w - 28, H);
      for (let i = 0; i < 40; i++) { const xx = 14 + ((i * 97.3 + t * c * 9) % (w - 28) + (w - 28)) % (w - 28), yy = top + 6 + (i * 37 % (H - 12)); Ln(g, [[xx, yy], [xx + 10, yy]], '#8fe6e044', 1.2); }
      const L = w - 90, T_ = L / Math.max(1, Math.abs(s.p)) + L / Math.max(1, Math.abs(s.q)), ph = (t * 9) % T_, giu = ph < L / Math.max(1, Math.abs(s.p)), xb = giu ? 40 + ph * Math.abs(s.p) : 40 + L - (ph - L / Math.max(1, Math.abs(s.p))) * Math.abs(s.q);
      Pol(g, [[xb - 16, y0 - 5], [xb + 16, y0 - 5], [xb + (giu ? 22 : -22), y0], [xb + 16, y0 + 5], [xb - 16, y0 + 5]], '#ffd9a0'); T(g, giu ? `discesa: V + C = ${it(s.p, 1)} km/h` : `salita: V − C = ${it(s.q, 1)} km/h`, 22, top + 16, K.ink, 'left', 12); T(g, `corrente C = ${it(c, 1)}`, w - 22, top + H - 6, '#8fe6e0', 'right', 12); }
    else { g.fillStyle = '#0b1f28'; g.fillRect(14, top, w - 28, H); const sx = x => 30 + (x + 2) / 30 * (w - 60); for (let x = 0; x <= 26; x += 2) { Ln(g, [[sx(x), y0 + 10], [sx(x), y0 + 16]], '#ffffff55', 1); if (x % 4 === 0) T(g, x + ' m', sx(x), y0 + 28, '#ffffff66', 'center', 10); } Ln(g, [[sx(-2), y0 + 10], [sx(28), y0 + 10]], '#ffffff44', 1);
      if (s.k === 'm') { const v = (s.q - s.p) / 2, x0 = s.p - v, tt = (t * .9) % 5, x = x0 + v * tt; for (const [tk, xk] of [[1, s.p], [3, s.q]]) { Dot(g, sx(xk), y0, 7, conA(tk === 1 ? K.a : K.b, .6)); T(g, `foto a ${tk} s`, sx(xk), top + 13, tk === 1 ? K.a : K.b, 'center', 11); } Luce(g, sx(x), y0, 18, K.ac, .8); Palla(g, sx(x), y0, 7, K.ac); } else T(g, 'x + y = 3 e 2x + 2y = k: il doppio della prima dovrebbe valere k', w / 2, y0 + 4, K.dim, 'center', 13); }
    g.restore(); T(g, s.k === 'p' ? 'x + y = 3' : s.k === 'b' ? 'V + C = ' + it(s.p, 1) : 'x₀ + v = ' + it(s.p, 1), r[0] + r[2] - 8, r[1] + 16, K.a, 'right', 13); T(g, s.k === 'p' ? '2x + 2y = ' + it(s.q, 1) : s.k === 'b' ? 'V − C = ' + it(s.q, 1) : 'x₀ + 3v = ' + it(s.q, 1), r[0] + r[2] - 8, r[1] + 34, K.b, 'right', 13);
  },
  m(s, x, y, w, h, f) { const [X, Y] = this.vista(s), r = this.R(w, h), u = X[0] + (x - r[0]) / r[2] * (X[1] - X[0]), v = Y[0] + (r[1] + r[3] - y) / r[3] * (Y[1] - Y[0]); if (s.k === 'p') { s.q = clamp(snap(2 * (u + v)), 0, 24); return true; } const a = snap(u), b = snap(v); if (s.k === 'b') { s.p = clamp(a + b, 0, 24); s.q = clamp(a - b, 0, 24); } else { s.p = clamp(a + b, 0, 24); s.q = clamp(a + 3 * b, 0, 24); } return true; },
  o(s) {
    if (s.k === 'b') { const v = (s.p + s.q) / 2, c = (s.p - s.q) / 2; return `Le due equazioni: V + C = ${it(s.p, 1)} e V − C = ${it(s.q, 1)}.<br>Sommandole, C sparisce: 2V = ${it(s.p + s.q, 1)}, quindi <b>V = ${it(v, 2)}</b>. Sottraendole, sparisce V: 2C = ${it(s.p - s.q, 1)}, quindi <b>C = ${it(c, 2)}</b> km/h.`; }
    if (s.k === 'm') { const v = (s.q - s.p) / 2, x0 = s.p - v; return `Le due equazioni: x₀ + v = ${it(s.p, 1)} e x₀ + 3v = ${it(s.q, 1)}.<br>Tolgo la prima dalla seconda: 2v = ${it(s.q - s.p, 1)}, quindi <b>v = ${it(v, 2)}</b> m/s. Lo metto nella prima: x₀ = ${it(s.p, 1)} − ${pn(v)} = <b>${it(x0, 2)}</b> m.`; }
    return `Raddoppio la prima: 2x + 2y = 6. La seconda dice 2x + 2y = ${it(s.q, 1)}. ${Math.abs(s.q - 6) < .01 ? '<b>Dicono la stessa cosa</b>: ogni punto della retta va bene, le soluzioni sono infinite.' : `6 non è ${it(s.q, 1)}: <b>non possono essere vere tutte e due</b>. Nessuna soluzione.`} In entrambi i casi la tabella dei numeri davanti alle incognite, 1 1 sopra e 2 2 sotto, ha le righe proporzionali.`;
  },
  g: [['In discesa la barca fa 12 km/h, in salita 4. Due misure, due incognite: la velocità della barca e quella della corrente.', {k: 'b', p: 12, q: 4}], ['Ogni equazione, da sola, ha infinite soluzioni: tutti i punti della sua retta. Insieme ne hanno una: l\'incrocio, V = 8 e C = 4.', {p: 12, q: 4}], ['Una pallina fotografata due volte: a 1 secondo è a 5 metri, a 3 secondi a 11. Dove è partita, e quanto va veloce?', {k: 'm', p: 5, q: 11}], ['Due misure che si contraddicono: rette parallele, nessuna soluzione.', {k: 'p', q: 8}], ['Due misure che dicono la stessa cosa: la stessa retta, infinite soluzioni.', {q: 6}]],
  sf: [['Con «La barca», trova le misure che danno una corrente nulla.', s => s.k === 'b' && Math.abs(s.p - s.q) < .01 && s.p > 0, 'Senza corrente la barca va uguale in discesa e in salita: le due rette si incrociano sull\'asse orizzontale.'], ['Con «Due fotografie», fai in modo che la pallina sia ferma.', s => s.k === 'm' && Math.abs(s.p - s.q) < .01, 'Velocità zero: è nello stesso posto in tutte e due le foto.']]};

// ============================================================ 2. UNA TABELLA CHE AGISCE SU DUE NUMERI
const TAB = {b: [[1, 1], [1, -1]], a: [[2, 1], [1, 3]], r: [[0, -1], [1, 0]]};
FIG.tabella = {nome: 'Una tabella che trasforma una coppia di numeri', h: 480, anim: 1, st: {x: [1, 2]}, s: [['k', [['a', 'Una tabella qualunque'], ['b', 'La barca'], ['r', 'Un quarto di giro']]]],
  dice: 'Trascina la punta arancione: è la coppia che entra. La freccia azzurra è quello che esce.',
  Q: (w, h) => Piano(w * .56, h * .56, Math.min(w / 20, h / 15)),
  d(g, w, h, s, t) {
    fondo(g, w, h, FV); const Q = this.Q(w, h), A = TAB[s.k], y = app(A, s.x), O = [0, 0]; Griglia(g, Q, w, h, I2, '#ffffff', .1, 14);
    for (let k = -8; k <= 8; k += 2) if (k) { T(g, it(k), Q.P([k, 0])[0], Q.cy + 14, '#ffffff66', 'center', 10); T(g, it(k), Q.cx - 5, Q.P([0, k])[1] + 4, '#ffffff66', 'right', 10); }
    Scia(g, [Q.P(O), Q.P(y)], K.b, 2.2); Fr(g, Q, O, y, K.b, 3.2); Luce(g, ...Q.P(y), 24, K.b, .9); Fr(g, Q, O, s.x, K.a, 3.5); Presa(g, ...Q.P(s.x), K.a);
    Eti(g, `entra (${it(s.x[0])}; ${it(s.x[1])})`, Q.P(s.x)[0] + 14, Q.P(s.x)[1] - 12, K.a, 'left', 13); Eti(g, `esce (${it(y[0])}; ${it(y[1])})`, Q.P(y)[0] + 14, Q.P(y)[1] + 22, K.b, 'left', 13);
    // il conto, una riga alla volta
    const r = still ? 0 : Math.floor(t / 1.8) % 2, x0 = 16, y0 = 30, c = 26; T(g, 'tabella', x0, y0 - 10, K.dim, 'left', 12);
    for (let i = 0; i < 2; i++) { if (i === r) { g.fillStyle = '#ffe08a2a'; g.fillRect(x0 - 4, y0 + i * c - 4, 2 * 34 + 8, c - 2); } for (let j = 0; j < 2; j++) T(g, it(A[i][j]), x0 + 16 + j * 34, y0 + i * c + 14, i === r ? K.ac : K.ink, 'center', 16); }
    for (let i = 0; i < 2; i++) T(g, it(s.x[i]), x0 + 100, y0 + i * c + 14, K.a, 'center', 16); Ln(g, [[x0 - 6, y0 - 4], [x0 - 6, y0 + 2 * c - 6]], K.ink, 1.5); Ln(g, [[x0 + 74, y0 - 4], [x0 + 74, y0 + 2 * c - 6]], K.ink, 1.5); Ln(g, [[x0 + 88, y0 - 4], [x0 + 88, y0 + 2 * c - 6]], K.a, 1.5); Ln(g, [[x0 + 112, y0 - 4], [x0 + 112, y0 + 2 * c - 6]], K.a, 1.5);
    T(g, `riga ${r + 1}: ${pn(A[r][0])}·${pn(s.x[0])} ${sg(A[r][1] * s.x[1])} = ${it(y[r])}`, x0, y0 + 2 * c + 16, K.ac, 'left', 14);
  },
  m(s, x, y, w, h) { const Q = this.Q(w, h); s.x = Q.inv(x, y).map(u => snap(clamp(u, -3, 3))); return true; },
  o(s) { const A = TAB[s.k], x = s.x, y = app(A, x); return `${tab(A)}${col(x)}<span class="op">=</span>${col(y)}<br>Prima riga per la colonna: ${pn(A[0][0])}·${pn(x[0])} + ${pn(A[0][1])}·${pn(x[1])} = <b>${it(y[0])}</b>. Seconda riga per la colonna: ${pn(A[1][0])}·${pn(x[0])} + ${pn(A[1][1])}·${pn(x[1])} = <b>${it(y[1])}</b>.${s.k === 'b' ? ' Se entra (V; C), escono le velocità in discesa e in salita.' : s.k === 'r' ? ' La freccia esce girata di un quarto di giro: è quello che faceva il numero i.' : ''}`; },
  g: [['La tabella ha due righe. Ogni riga, moltiplicata per la coppia che entra, dà un numero di quella che esce.', {k: 'a', x: [1, 2]}], ['Entra (1; 2). Prima riga: 2·1 + 1·2 = 4. Seconda: 1·1 + 3·2 = 7. Esce (4; 7).', {x: [1, 2]}], ['La barca: entrano velocità della barca e della corrente, escono le velocità in discesa e in salita.', {k: 'b', x: [2.5, 1]}], ['Questa tabella gira ogni freccia di un quarto di giro, come la moltiplicazione per i.', {k: 'r', x: [3, 2]}]],
  sf: [['Con «Una tabella qualunque», trova la coppia che entra per avere in uscita (5; 5).', s => s.k === 'a' && Math.abs(app(TAB.a, s.x)[0] - 5) < .01 && Math.abs(app(TAB.a, s.x)[1] - 5) < .01, 'È (2; 1): 2·2 + 1·1 = 5 e 1·2 + 3·1 = 5. Hai risolto un sistema guardando la figura.'], ['Con «La barca», fai uscire (6; 2).', s => s.k === 'b' && Math.abs(s.x[0] - 4) < .01 && Math.abs(s.x[1] - 2) < .01, 'Barca a 4 km/h, corrente a 2: in discesa 6, in salita 2.']]};

// ============================================================ 3. LE COLONNE DICONO TUTTO
const GIRO = q => [[Math.cos(q), -Math.sin(q)], [Math.sin(q), Math.cos(q)]];
FIG.colonne = {nome: 'Le colonne dicono dove va tutto il piano', h: 480, st: {M: [[1, .5], [0, 1]]}, c: [['t', 'Quanto è avvenuto', 0, 1, .01, 1, v => it(v * 100, 0) + '%']], b: [['s', 'Taglio'], ['r', 'Quarto di giro'], ['l', 'Stiro'], ['f', 'Specchio'], ['g', 'Giro di 30°']],
  dice: 'Trascina le punte arancione e azzurra: sono le due colonne. La griglia, la casa e il punto giallo le seguono.',
  Q: (w, h) => Piano(w * .45, h * .6, Math.min(w, h) / 6.2),
  d(g, w, h, s) {
    fondo(g, w, h, FV); const Q = this.Q(w, h), M = mix(I2, s.M, s.t), f = v => Q.P(app(M, v)), O = [0, 0], c = tra(M); Griglia(g, Q, w, h, I2, '#ffffff', .08); Griglia(g, Q, w, h, M, '#8fe6e0', .4, 12); casa(g, Q.P, .2); casa(g, f, 1);
    const p = [2, 1], a = per(c[0], 2), y = app(M, p); Ln(g, [Q.P(O), Q.P(a)], conA(K.a, .55), 2, [6, 5]); Ln(g, [Q.P(a), Q.P(y)], conA(K.b, .55), 2, [6, 5]); Luce(g, ...Q.P(y), 22, K.ac, .9); Dot(g, ...Q.P(y), 5, K.ac); Eti(g, 'dove va (2; 1)', Q.P(y)[0] + 10, Q.P(y)[1] - 10, K.ac, 'left', 12);
    Fr(g, Q, O, c[0], K.a, 4.5); Fr(g, Q, O, c[1], K.b, 4.5); if (s.t > .98) { Presa(g, ...Q.P(c[0]), K.a); Presa(g, ...Q.P(c[1]), K.b); }
    Eti(g, 'dove va (1; 0)', Q.P(c[0])[0] + 12, Q.P(c[0])[1] + 24, K.a, 'left', 12); Eti(g, 'dove va (0; 1)', Q.P(c[1])[0] + 12, Q.P(c[1])[1] - 12, K.b, 'left', 12);
  },
  m(s, x, y, w, h, f) { const Q = this.Q(w, h), a = tra(s.M); if (f === 0) { s.t = 1; s.p = vicino(a.map(Q.P), x, y, 60); } if (s.p < 0) return false; const v = Q.inv(x, y).map(u => Math.round(clamp(u, -2.5, 2.5) * 10) / 10); s.M[0][s.p] = v[0]; s.M[1][s.p] = v[1]; return true; },
  B(s, k) { s.t = 1; s.M = {s: [[1, .5], [0, 1]], r: [[0, -1], [1, 0]], l: [[2, 0], [0, 1]], f: [[1, 0], [0, -1]], g: GIRO(PI / 6).map(r => r.map(v => Math.round(v * 1000) / 1000))}[k]; },
  o(s) { const M = s.M; return `${tab(M)} &nbsp;Prima colonna (${it(M[0][0])}; ${it(M[1][0])}): dove finisce (1; 0). Seconda colonna (${it(M[0][1])}; ${it(M[1][1])}): dove finisce (0; 1).<br>Il punto (2; 1) è «2 volte (1; 0) più 1 volta (0; 1)», quindi finisce in 2·(${it(M[0][0])}; ${it(M[1][0])}) + 1·(${it(M[0][1])}; ${it(M[1][1])}) = <b>(${it(2 * M[0][0] + M[0][1])}; ${it(2 * M[1][0] + M[1][1])})</b>.`; },
  g: [['Il taglio: come un mazzo di carte spinto di lato. La prima colonna resta (1; 0), la seconda diventa (0,5; 1).', {M: [[1, .5], [0, 1]], t: 1}], ['Prima del taglio: la griglia azzurra coincide con quella dei quadretti.', {t: 0}], ['Dopo: ogni riga orizzontale scivola tanto più quanto è alta. Le rette restano rette.', {t: 1}], ['Un quarto di giro: (1; 0) va in (0; 1), e (0; 1) va in (−1; 0).', {M: [[0, -1], [1, 0]]}], ['Uno specchio: la seconda colonna si rovescia, la casa si capovolge.', {M: [[1, 0], [0, -1]]}]],
  sf: [['Costruisci a mano la tabella che raddoppia tutto: ogni freccia lunga il doppio, stessa direzione.', s => s.t > .98 && nor(som(s.M.flat(), [2, 0, 0, 2], -1)) < .05, 'Colonne (2; 0) e (0; 2): la casa è uguale, solo più grande.'], ['Schiaccia la casa su una retta, senza schiacciarla in un punto.', s => s.t > .98 && Math.abs(det2(s.M)) < .02 && nor(s.M.flat()) > .6, 'Le due colonne stanno sulla stessa retta: tutto il piano finisce lì sopra.']]};

// ============================================================ 4. UNA DOPO L'ALTRA
const MS = {S: [[2, 0], [0, 1]], R: [[0, -1], [1, 0]], T: [[1, 1], [0, 1]]}, NOME = {S: 'stiro S', R: 'giro R', T: 'taglio T'};
FIG.compone = {nome: 'Una trasformazione dopo l\'altra', h: 480, st: {v: [1, 1]}, s: [['k', [['SR', 'Prima stiro, poi giro'], ['RS', 'Prima giro, poi stiro'], ['TR', 'Prima taglio, poi giro'], ['RT', 'Prima giro, poi taglio']]]], c: [['t', 'Quanto è avvenuto', 0, 1, .01, 1, v => v < .5 ? 'prima mossa, ' + it(v * 200, 0) + '%' : 'seconda mossa, ' + it(v * 200 - 100, 0) + '%']],
  dice: 'Trascina la punta arancione: segui la freccia nelle due mosse. Il cursore fa avvenire le mosse una alla volta.',
  Q: (w, h) => Piano(w * .5, h * .56, Math.min(w, h) / 7),
  ab(s) { return [MS[s.k[0]], MS[s.k[1]]]; },
  d(g, w, h, s) {
    fondo(g, w, h, FV); const Q = this.Q(w, h), [A, B] = this.ab(s), a = clamp(2 * s.t, 0, 1), b = clamp(2 * s.t - 1, 0, 1), M = mul(mix(I2, B, b), mix(I2, A, a)), O = [0, 0];
    Griglia(g, Q, w, h, I2, '#ffffff', .08); Griglia(g, Q, w, h, M, '#8fe6e0', .35, 12); casa(g, Q.P, .2); casa(g, v => Q.P(app(M, v)), 1);
    const v1 = app(A, s.v), v2 = app(B, v1); Ln(g, [Q.P(s.v), Q.P(v1), Q.P(v2)], '#ffffff55', 1.2, [4, 4]); Dot(g, ...Q.P(v1), 4, '#fff'); Eti(g, 'dopo la prima mossa', Q.P(v1)[0] + 10, Q.P(v1)[1] + 18, '#ffffffaa', 'left', 11);
    Fr(g, Q, O, v2, K.ac, 3); Luce(g, ...Q.P(v2), 22, K.ac, .9); Eti(g, 'alla fine', Q.P(v2)[0] + 10, Q.P(v2)[1] - 10, K.ac, 'left', 12); Fr(g, Q, O, s.v, K.a, 3.5); Presa(g, ...Q.P(s.v), K.a);
  },
  m(s, x, y, w, h) { const Q = this.Q(w, h); s.v = Q.inv(x, y).map(u => snap(clamp(u, -2, 2))); return true; },
  o(s) {
    const [A, B] = this.ab(s), P = mul(B, A), e = (i, j) => `${pn(B[i][0], 0)}·${pn(A[0][j], 0)} + ${pn(B[i][1], 0)}·${pn(A[1][j], 0)}`, v1 = app(A, s.v), v2 = app(B, v1);
    return `Prima ${NOME[s.k[0]]}, poi ${NOME[s.k[1]]}. La tabella unica si scrive con la seconda mossa a sinistra: ${s.k[1]}·${s.k[0]}.<br>${tab(B, s.k[1])}<span class="op">·</span>${tab(A, s.k[0])}<span class="op">=</span>${tab(P)}<br>Riga 1 per colonna 1: ${e(0, 0)} = ${it(P[0][0])}. Riga 1 per colonna 2: ${e(0, 1)} = ${it(P[0][1])}. Riga 2 per colonna 1: ${e(1, 0)} = ${it(P[1][0])}. Riga 2 per colonna 2: ${e(1, 1)} = ${it(P[1][1])}.<br>La freccia (${it(s.v[0])}; ${it(s.v[1])}) diventa (${it(v1[0])}; ${it(v1[1])}) e poi <b>(${it(v2[0])}; ${it(v2[1])})</b>. Con la tabella unica, in un colpo solo: (${it(app(P, s.v)[0])}; ${it(app(P, s.v)[1])}).`;
  },
  g: [['Prima stiro la casa in larghezza, poi la giro di un quarto: finisce coricata su un fianco, e lunga in verticale.', {k: 'SR', t: 1, v: [1, 1]}], ['Rallentiamo: a metà del cursore c\'è stata solo la prima mossa.', {t: .5}], ['E poi la seconda.', {t: 1}], ['Ordine scambiato: prima giro, poi stiro. Ora la casa già coricata viene stirata in orizzontale: finisce bassa e larga.', {k: 'RS'}], ['Con il taglio la differenza è ancora più evidente.', {k: 'TR'}]],
  sf: [['Trova un ordine e una freccia per cui la freccia, alla fine, è (−1; 2).', s => { const [A, B] = FIG.compone.ab(s), v = app(B, app(A, s.v)); return Math.abs(v[0] + 1) < .01 && Math.abs(v[1] - 2) < .01; }, 'Per esempio prima stiro, poi giro, partendo da (1; 1): (1; 1) → (2; 1) → (−1; 2).']]};
FIG.compone.sf.push(['Con «Prima stiro, poi giro», trova la freccia che alla fine è (0; 4).', s => s.k === 'SR' && Math.abs(s.v[0] - 2) < .01 && Math.abs(s.v[1]) < .01, 'È (2; 0): lo stiro la porta a (4; 0), il giro a (0; 4).']);

// ============================================================ 5. TORNARE INDIETRO
FIG.inversa = {nome: 'Fare e disfare: la tabella inversa', h: 480, anim: 1, st: {M: [[2, 1], [1, 1]], ph: 1, a: 1}, b: [['f', 'Applica la tabella'], ['i', 'Torna indietro con l\'inversa'], ['z', 'Da capo']],
  dice: 'Trascina le due colonne. Poi premi i pulsanti: la casa va e torna.',
  Q: (w, h) => Piano(w * .45, h * .55, Math.min(w, h) / 7.5),
  d(g, w, h, s, t) {
    fondo(g, w, h, FV); const dt = passo(s, t); s.a = still ? s.ph : s.a + (s.ph - s.a) * Math.min(1, dt * 2.6); if (Math.abs(s.a - s.ph) < .003) s.a = s.ph;
    const Q = this.Q(w, h), A = s.M, D = det2(A), ok = Math.abs(D) > .02, Ai = ok ? inv2(A) : I2, M = s.a <= 1 ? mix(I2, A, s.a) : mul(mix(I2, Ai, ok ? s.a - 1 : 0), A), O = [0, 0], c = tra(A);
    Griglia(g, Q, w, h, I2, '#ffffff', .08); Griglia(g, Q, w, h, M, ok ? '#8fe6e0' : K.hot, .35, 12); casa(g, Q.P, .2); casa(g, v => Q.P(app(M, v)), 1);
    if (s.ph === 1 && s.a > .98) { Fr(g, Q, O, c[0], K.a, 4); Fr(g, Q, O, c[1], K.b, 4); Presa(g, ...Q.P(c[0]), K.a); Presa(g, ...Q.P(c[1]), K.b); }
    T(g, s.a < .02 ? 'la casa com\'era' : s.a <= 1 ? 'dopo la tabella A' : ok ? 'dopo A e poi l\'inversa' : 'nessuna inversa: non si torna indietro', 14, 24, ok ? K.ink : K.hot, 'left', 14);
    if (!ok && s.ph === 2) T(g, 'Tutto il piano è finito su una retta: punti diversi sono finiti nello stesso punto.', 14, 44, K.hot, 'left', 12);
  },
  m(s, x, y, w, h, f) { const Q = this.Q(w, h), a = tra(s.M); if (f === 0) { s.ph = 1; s.a = 1; s.p = vicino(a.map(Q.P), x, y, 60); } if (s.p < 0) return false; const v = Q.inv(x, y).map(u => snap(clamp(u, -2.5, 2.5))); s.M[0][s.p] = v[0]; s.M[1][s.p] = v[1]; return true; },
  B(s, k) { if (k === 'z') { s.ph = 0; s.a = 0; } else if (k === 'f') { s.ph = 1; if (s.a > 1) s.a = 0; } else { if (s.a < .99) s.a = 1; s.ph = 2; } },
  o(s) { const A = s.M, [a, b] = A[0], [c, d] = A[1], D = det2(A); if (Math.abs(D) < .02) return `${tab(A, 'A')} ad − bc = ${pn(a)}·${pn(d)} − ${pn(b)}·${pn(c)} = <b>0</b>. Le colonne stanno sulla stessa retta: la tabella schiaccia il piano, e <b>non ha inversa</b>.`; const Ai = inv2(A); return `${tab(A, 'A')} ad − bc = ${pn(a)}·${pn(d)} − ${pn(b)}·${pn(c)} = <b>${it(D)}</b>.<br>${tab(Ai, 'A⁻¹')} = 1/${pn(D)} · ${tab([[d, -b], [-c, a]])}. Prova: A⁻¹·A dà ${tab(mul(Ai, A).map(r => r.map(v => Math.round(v * 1e6) / 1e6)))}, la tabella che non fa niente.`; },
  g: [['La tabella A ha colonne (2; 1) e (1; 1). La casa è stata storta.', {M: [[2, 1], [1, 1]], ph: 1}], ['L\'inversa la riporta esattamente com\'era.', {ph: 2}], ['Se le colonne stanno sulla stessa retta, la casa diventa una riga. E da una riga non si torna indietro.', {M: [[1, 2], [.5, 1]], ph: 1, a: 1}], ['Infatti ad − bc = 1·1 − 2·0,5 = 0: nella formula dell\'inversa si dovrebbe dividere per zero.', {ph: 2}]],
  sf: [['Costruisci una tabella diversa da quella che non fa niente, ma uguale alla sua inversa.', s => Math.abs(det2(s.M)) > .02 && nor(som(inv2(s.M).flat(), s.M.flat(), -1)) < .01 && nor(som(s.M.flat(), [1, 0, 0, 1], -1)) > .1, 'Uno specchio, per esempio (1; 0) e (0; −1): rifatto due volte riporta tutto com\'era. Anche mezzo giro, colonne (−1; 0) e (0; −1).'], ['Trova una tabella senza inversa con entrambe le colonne diverse da zero.', s => Math.abs(det2(s.M)) < .01 && nor(tra(s.M)[0]) > .1 && nor(tra(s.M)[1]) > .1, 'Colonne sulla stessa retta, ad − bc = 0.']]};

// ============================================================ 6. IL DETERMINANTE: DI QUANTO CAMBIA L'AREA
FIG.area = {nome: 'Di quanto cambia l\'area', h: 480, st: {M: [[3, 1], [1, 2]]}, s: [['k', [['a', 'Il parallelogramma'], ['p', 'Perché ad − bc']]]],
  dice: 'Trascina le due colonne: il quadretto di lato 1 diventa il parallelogramma giallo.',
  Q: (w, h) => Piano(w * .38, h * .7, Math.min(w / 9, h / 6.4)),
  d(g, w, h, s) {
    fondo(g, w, h, FV); const Q = this.Q(w, h), M = s.M, c = tra(M), D = det2(M), O = [0, 0], P = [O, c[0], som(c[0], c[1]), c[1]];
    Griglia(g, Q, w, h, I2, '#ffffff', .1, 14); Pol(g, [[0, 0], [1, 0], [1, 1], [0, 1]].map(Q.P), '#ffffff30'); T(g, '1', Q.P([.5, .5])[0], Q.P([.5, .5])[1] + 5, '#fff', 'center', 13);
    const [a, b] = M[0], [cc, d] = M[1];
    if (s.k === 'p' && a > 0 && b >= 0 && cc >= 0 && d > 0) {
      Ln(g, [[0, 0], [a + b, 0], [a + b, cc + d], [0, cc + d], [0, 0]].map(Q.P), '#ffffff99', 1.4, [5, 4]);
      const pz = [[[0, 0], [a, 0], [a, cc]], [[b, d], [a + b, cc + d], [b, cc + d]], [[0, 0], [b, d], [0, d]], [[a, cc], [a + b, cc], [a + b, cc + d]], [[a, 0], [a + b, 0], [a + b, cc], [a, cc]], [[0, d], [b, d], [b, cc + d], [0, cc + d]]], cl = [K.a, K.a, K.b, K.b, K.viola, K.viola];
      pz.forEach((p, i) => Pol(g, p.map(Q.P), conA(cl[i], .28)));
      Eti(g, `rettangolo grande: ${it(a + b)} × ${it(cc + d)} = ${it((a + b) * (cc + d))}`, w - 14, 24, '#fff', 'right', 13); Eti(g, `due triangoli arancioni: ${it(a)} × ${it(cc)} = ${it(a * cc)}`, w - 14, 46, K.a, 'right', 13); Eti(g, `due triangoli azzurri: ${it(b)} × ${it(d)} = ${it(b * d)}`, w - 14, 68, K.b, 'right', 13); Eti(g, `due rettangolini viola: 2 × ${it(b)} × ${it(cc)} = ${it(2 * b * cc)}`, w - 14, 90, K.viola, 'right', 13);
    } else if (s.k === 'p') Eti(g, 'Il disegno della dimostrazione vale con la prima colonna in basso a destra e la seconda in alto a sinistra.', w / 2, 24, K.dim, 'center', 12);
    Pol(g, P.map(Q.P), conA(D >= 0 ? K.ac : K.hot, s.k === 'p' ? .35 : .4)); Ln(g, [...P, O].map(Q.P), D >= 0 ? K.ac : K.hot, 2);
    if (Math.abs(D) > .05) { const ce = Q.P(per(som(c[0], c[1]), .5)); Eti(g, `area ${it(Math.abs(D))}`, ce[0], ce[1] + 5, D >= 0 ? K.ac : K.hot, 'center', 14); }
    Fr(g, Q, O, c[0], K.a, 4); Fr(g, Q, O, c[1], K.b, 4); Presa(g, ...Q.P(c[0]), K.a); Presa(g, ...Q.P(c[1]), K.b);
    Eti(g, `(${it(a)}; ${it(cc)})`, Q.P(c[0])[0] + 12, Q.P(c[0])[1] + 22, K.a, 'left', 12); Eti(g, `(${it(b)}; ${it(d)})`, Q.P(c[1])[0] + 12, Q.P(c[1])[1] - 10, K.b, 'left', 12);
  },
  m(s, x, y, w, h, f) { const Q = this.Q(w, h), a = tra(s.M); if (f === 0) s.p = vicino(a.map(Q.P), x, y, 60); if (s.p < 0) return false; const v = Q.inv(x, y).map(u => snap(clamp(u, -3, 4))); s.M[0][s.p] = v[0]; s.M[1][s.p] = v[1]; return true; },
  o(s) { const [a, b] = s.M[0], [c, d] = s.M[1], D = det2(s.M); return `${tab(s.M)} det = ad − bc = ${pn(a)}·${pn(d)} − ${pn(b)}·${pn(c)} = <b>${it(D)}</b>. ${Math.abs(D) < .01 ? 'Area zero: il parallelogramma è schiacciato su una retta.' : D < 0 ? `Negativo: l'area è ${it(-D)}, ma il piano si è rovesciato, come allo specchio. Le due colonne si susseguono in senso orario.` : `Ogni figura del piano, grande o piccola, ha ora un'area ${it(D)} volte quella di prima.`}${s.k === 'p' && a > 0 && b >= 0 && c >= 0 && d > 0 ? `<br>Il conto del disegno: ${it((a + b) * (c + d))} − ${it(a * c)} − ${it(b * d)} − ${it(2 * b * c)} = ${it((a + b) * (c + d) - a * c - b * d - 2 * b * c)}.` : ''}`; },
  g: [['Colonne (3; 1) e (1; 2). Il quadretto di area 1 diventa un parallelogramma di area 3·2 − 1·1 = 5.', {k: 'a', M: [[3, 1], [1, 2]]}], ['Perché proprio ad − bc: il rettangolo che lo contiene, meno i pezzi che avanzano.', {k: 'p'}], ['Un taglio: le carte scivolano, ma l\'area non cambia. 1·1 − 1·0 = 1.', {k: 'a', M: [[1, 1], [0, 1]]}], ['Uno specchio: l\'area resta 1, ma il segno dice che il piano si è rovesciato.', {M: [[1, 0], [0, -1]]}], ['Colonne sulla stessa retta: area zero. È la tabella senza inversa.', {M: [[1, 2], [.5, 1]]}]],
  sf: [['Costruisci un parallelogramma di area 6 con nessuna colonna sugli assi.', s => Math.abs(det2(s.M) - 6) < .01 && s.M[1][0] !== 0 && s.M[0][1] !== 0 && s.M[0][0] !== 0 && s.M[1][1] !== 0, 'Sulla griglia di mezzi quadretti, per esempio (2; 1) e (2; 4): 2·4 − 2·1 = 6.'], ['Ottieni un determinante negativo senza muovere la prima colonna da (3; 1).', s => s.M[0][0] === 3 && s.M[1][0] === 1 && det2(s.M) < -.01, 'La seconda colonna è passata dall\'altra parte della prima: il verso di percorrenza si è rovesciato.']]};

// ============================================================ 7. TRE INCOGNITE
FIG.gauss = {nome: 'Tre fotografie di una palla: la gravità con il metodo di Gauss', h: 480, anim: 1, st: {y: [2, 7, 2]},
  dice: 'Trascina in su e in giù le tre fotografie della palla: la parabola passa sempre per tutte e tre.',
  R: (w, h) => [48, 24, w - 70, h - 64],
  abc(y) { const a = y[0], c = (y[2] - 2 * y[1] + y[0]) / 2, b = y[1] - a - c; return [a, b, c]; },
  d(g, w, h, s, t) {
    fondo(g, w, h, FV); const r = this.R(w, h), Q = Graf(g, r, [-.2, 3.2], [-2, 26]), [a, b, c] = this.abc(s.y), f = x => a + b * x + c * x * x;
    for (let k = 5; k <= 25; k += 5) { Ln(g, [Q.P(-.2, k), Q.P(3.2, k)], '#ffffff10', 1); T(g, k + ' m', r[0] - 6, Q.Y(k) + 4, '#ffffff66', 'right', 11); } for (let k = 1; k <= 3; k++) T(g, k + ' s', Q.X(k), r[1] + r[3] + 16, '#ffffff66', 'center', 11);
    Q.assi('tempo', 'altezza'); Pol(g, [Q.P(-.2, 0), Q.P(3.2, 0), Q.P(3.2, -2), Q.P(-.2, -2)], '#14323c');
    const P = []; for (let i = 0; i <= 160; i++) { const x = -.2 + 3.4 * i / 160; P.push(Q.P(x, f(x))); } g.save(); g.beginPath(); g.rect(r[0], r[1], r[2], r[3]); g.clip(); Scia(g, P, K.b, 2); g.restore();
    const tt = still ? 1.5 : (t * .8) % 3.4 - .2; for (let k = 5; k >= 0; k--) { const x = tt - k * .08; if (x > -.2) Dot(g, Q.X(x), Q.Y(f(x)), 5, conA(K.b, .08 + .05 * (5 - k))); } Palla(g, Q.X(tt), Q.Y(f(tt)), 7, K.b);
    s.y.forEach((v, i) => { const p = Q.P(i, v); Luce(g, ...p, 22, K.a, .8); Presa(g, ...p, K.a); Eti(g, `t = ${i} s: ${it(v, 1)} m`, p[0] + 14, p[1] - 12, K.a, 'left', 12); });
    Eti(g, `g = ${it(-2 * c, 2)} m/s²`, w - 14, 30, K.ac, 'right', 16);
  },
  m(s, x, y, w, h, f) { const r = this.R(w, h), Q = Graf(null, r, [-.2, 3.2], [-2, 26]); if (f === 0) s.p = vicino(s.y.map((v, i) => Q.P(i, v)), x, y, 60); if (s.p < 0) return false; s.y[s.p] = clamp(snap((r[1] + r[3] - y) / r[3] * 28 - 2), 0, 25); return true; },
  o(s) { const [y0, y1, y2] = s.y, [a, b, c] = this.abc(s.y); return `h = a + b·t + c·t². Le tre foto danno tre equazioni:<br>t = 0: a = ${it(y0, 1)} &nbsp; t = 1: a + b + c = ${it(y1, 1)} &nbsp; t = 2: a + 2b + 4c = ${it(y2, 1)}<br>Tolgo la prima dalle altre due: b + c = ${it(y1 - y0, 1)} e 2b + 4c = ${it(y2 - y0, 1)}. Tolgo il doppio della prima di queste dalla seconda: 2c = ${it(y2 - y0 - 2 * (y1 - y0), 1)}, quindi <b>c = ${it(c, 2)}</b>. Poi <b>b = ${it(b, 2)}</b> e <b>a = ${it(a, 2)}</b>.<br>La gravità è g = −2c = <b>${it(-2 * c, 2)} m/s²</b>${c >= 0 ? ': non è verso il basso, quindi queste tre foto non possono venire da una palla che cade' : ''}.`; },
  g: [['Tre fotografie: a 0 secondi la palla è a 2 metri, a 1 secondo a 7, a 2 secondi di nuovo a 2.', {y: [2, 7, 2]}], ['Una sola parabola passa per tre punti. Trovarla è risolvere tre equazioni con tre incognite. Viene g = 10.', {y: [2, 7, 2]}], ['Lanciata più forte, dallo stesso punto: cambia la velocità iniziale b, non la gravità.', {y: [2, 12, 12]}], ['Tre punti in fila: c = 0, nessuna curvatura. Non è una palla che cade.', {y: [4, 8, 12]}]],
  sf: [['Sistema le tre foto in modo che la gravità venga 5 m/s², come su un pianeta più piccolo.', s => Math.abs(-2 * FIG.gauss.abc(s.y)[2] - 5) < .01, 'Serve c = −2,5: per esempio 0, 10 e 15 metri.'], ['Fai partire la palla da terra e falla ricadere a terra dopo 2 secondi, con g = 10.', s => s.y[0] === 0 && s.y[2] === 0 && Math.abs(-2 * FIG.gauss.abc(s.y)[2] - 10) < .01, 'A 1 secondo deve essere a 5 metri: b = 10 m/s, la velocità di lancio.']]};
}
