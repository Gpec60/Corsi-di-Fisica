// Numeri complessi da zero: l'equazione senza soluzione, il piano, il prodotto, modulo e divisione, Eulero, oscillazioni
'use strict';
{
const FC = '#1f2606';
const cmul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cdiv = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
// un numero complesso scritto come a + bi, senza «1i» e senza «+ −»
const fz = (z, d = 2) => { const a = it(z[0], d), b = it(Math.abs(z[1]), d); if (b === '0') return a; const bi = (b === '1' ? '' : b) + 'i'; return a === '0' ? (z[1] < 0 ? '−' : '') + bi : `${a} ${z[1] < 0 ? '−' : '+'} ${bi}`; };
const par = (z, d) => `(${fz(z, d)})`, pn = (x, d = 2) => x < 0 ? `(${it(x, d)})` : it(x, d), sg = (x, d = 2) => (x < 0 ? '− ' : '+ ') + it(Math.abs(x), d);
const ang = z => Math.atan2(z[1], z[0]) * 180 / PI, gr = (v, d = 1) => it(v, d) + '°', modu = z => Math.hypot(z[0], z[1]);
const snap = v => Math.round(v * 2) / 2;
// il piano complesso: quadretti, assi, numeri sugli assi
function assi(g, Q, w, h, nomi = true) {
  const X = Math.ceil(Math.max(Q.cx, w - Q.cx) / Q.z), Y = Math.ceil(Math.max(Q.cy, h - Q.cy) / Q.z), ogni = Q.z < 26 ? 2 : 1;
  for (let k = -X; k <= X; k++) Ln(g, [[Q.cx + k * Q.z, 0], [Q.cx + k * Q.z, h]], k ? '#ffffff12' : '#ffffff55', k ? 1 : 1.4);
  for (let k = -Y; k <= Y; k++) Ln(g, [[0, Q.cy - k * Q.z], [w, Q.cy - k * Q.z]], k ? '#ffffff12' : '#ffffff55', k ? 1 : 1.4);
  for (let k = -X; k <= X; k++) if (k && k % ogni === 0) T(g, it(k), Q.cx + k * Q.z, Q.cy + 15, '#ffffff70', 'center', 11);
  for (let k = -Y; k <= Y; k++) if (k && k % ogni === 0) T(g, (k === 1 ? '' : k === -1 ? '−' : it(k)) + 'i', Q.cx - 6, Q.cy - k * Q.z + 4, '#ffffff70', 'right', 11);
  if (nomi) { T(g, 'parte reale →', w - 10, Q.cy - 8, K.dim, 'right', 12); T(g, '↑ parte immaginaria', Q.cx + 8, 16, K.dim, 'left', 12); }
}
// arco d'angolo attorno all'origine, in gradi
const arco = (g, Q, r, a, c, da = 0) => { if (Math.abs(a) < .5) return; g.beginPath(); g.arc(Q.cx, Q.cy, r, -da * PI / 180, -(da + a) * PI / 180, a > 0); g.strokeStyle = c; g.lineWidth = 2; g.stroke(); };
const punta = (g, Q, z, c, r = 18) => { Luce(g, ...Q.P(z), r, c, .9); Dot(g, ...Q.P(z), 4.5, c); };

// ============================================================ 1. LA PALLA E L'EQUAZIONE
FIG.palla = {nome: 'La palla, il traguardo e il numero che manca', h: 470, anim: 1, st: {a: 0, q: 0, ni: 0, mm: false},
  s: [['k', [['p', 'La palla'], ['g', 'Mezzo giro e quarto di giro']]]],
  c: [['v', 'Velocità di lancio', 10, 30, 1, 20, v => it(v, 0) + ' m/s'], ['h', 'Altezza del traguardo', 0, 45, .5, 15, v => it(v, 1) + ' m']],
  b: [['m', '× (−1)'], ['i', '× i'], ['z', 'Da capo']],
  dice: 'Con «La palla», trascina la retta azzurra in su e in giù. Con «Mezzo giro e quarto di giro» usa i tre pulsanti.',
  R(w, h) { const L = Math.min(120, w * .2); return [L + 34, 26, w - L - 56, h - 70, L]; },
  d(g, w, h, s, t) {
    fondo(g, w, h, FC); const dt = passo(s, t);
    if (s.k === 'g') return this.giro(g, w, h, s, dt);
    const [x0, y0, W, H, L] = this.R(w, h), Q = Graf(g, [x0, y0, W, H], [0, 6.4], [0, 48]), v = s.v, hf = x => v * x - 5 * x * x, T_ = v / 5;
    for (let k = 10; k <= 40; k += 10) { Ln(g, [Q.P(0, k), Q.P(6.4, k)], '#ffffff10', 1); T(g, k + ' m', x0 - 6, Q.Y(k) + 4, '#ffffff66', 'right', 11); }
    for (let k = 1; k <= 6; k++) T(g, k + ' s', Q.X(k), y0 + H + 16, '#ffffff66', 'center', 11);
    Q.assi('tempo', 'altezza');
    // la scena a sinistra: terreno, palla che sale e scende
    Pol(g, [[8, Q.Y(0)], [L + 10, Q.Y(0)], [L + 10, h], [8, h]], '#3a4a14'); Ln(g, [[8, Q.Y(0)], [L + 10, Q.Y(0)]], '#c9dd7a', 1.5);
    const P = []; for (let i = 0; i <= 120; i++) { const u = T_ * i / 120; P.push(Q.P(u, hf(u))); } Scia(g, P, K.a, 2.2);
    const yh = Q.Y(s.h); Ln(g, [[8, yh], [x0 + W, yh]], conA(K.b, .9), 1.6, [8, 6]); Presa(g, x0 + W - 16, yh, K.b); Eti(g, `traguardo ${it(s.h, 1)} m`, x0 + W - 34, yh - 10, K.b, 'right', 12);
    const tau = still ? T_ / 2 : Math.min(T_, (t * 1.1) % (T_ + 1.2)), xb = L / 2 + 8;
    for (let k = 6; k >= 1; k--) { const u = tau - k * .22; if (u > 0) Dot(g, xb, Q.Y(hf(u)), 6, conA(K.a, .1 + .04 * (6 - k))); }
    Luce(g, xb, Q.Y(hf(tau)), 22, K.a, .6); Palla(g, xb, Q.Y(hf(tau)) - 7, 8, K.a); Luce(g, ...Q.P(tau, hf(tau)), 16, K.a, .8); Dot(g, ...Q.P(tau, hf(tau)), 4, '#fff');
    const D = v * v - 20 * s.h;
    if (D >= 0) { const r = Math.sqrt(D); for (const u of D < 1e-9 ? [v / 10] : [(v - r) / 10, (v + r) / 10]) { Luce(g, ...Q.P(u, s.h), 24, K.ac, .9); Dot(g, ...Q.P(u, s.h), 5, K.ac); Ln(g, [Q.P(u, s.h), Q.P(u, 0)], conA(K.ac, .5), 1, [3, 4]); Eti(g, `t = ${it(u, 2)} s`, Q.X(u), Q.Y(0) - 8, K.ac, 'center', 12); } }
    else { const m = [v / 10, v * v / 20]; Ln(g, [Q.P(...m), [Q.X(m[0]), yh]], conA(K.hot, .9), 2, [4, 4]); Eti(g, `la palla si ferma a ${it(m[1], 1)} m`, Q.X(m[0]), Q.Y(m[1]) + 22, K.hot, 'center', 12); }
  },
  giro(g, w, h, s, dt) {
    s.a = still ? s.q : s.a + (s.q - s.a) * Math.min(1, dt * 3.2); if (Math.abs(s.a - s.q) < .002) s.a = s.q;
    const cx = w / 2, cy = h * .5, u = Math.min(w / 11, h / 8.5), q = s.a * PI / 2, d = [Math.cos(q), Math.sin(q)], P = k => [cx + k * u * d[0], cy - k * u * d[1]];
    Ln(g, [[cx - 5.3 * u, cy], [cx + 5.3 * u, cy]], '#ffffff22', 1.2); Ln(g, [[cx, cy - 4 * u], [cx, cy + 4 * u]], '#ffffff22', 1.2);
    T(g, 'la retta dei numeri di sempre', cx + 5.2 * u, cy + 18, '#ffffff66', 'right', 12); T(g, 'qui, prima, non c\'era nessun numero', cx + 8, cy - 3.6 * u, '#ffffff66', 'left', 12);
    g.beginPath(); g.arc(cx, cy, u, 0, -q, s.a > 0); g.strokeStyle = conA(K.ac, .6); g.lineWidth = 2; if (Math.abs(s.a) > .01) g.stroke();
    Ln(g, [P(-5), P(5)], conA('#e3ef8a', .8), 2.2);
    for (let k = -4; k <= 4; k++) { const p = P(k), c = k > 0 ? K.a : k < 0 ? K.b : '#fff'; Dot(g, ...p, k === 1 ? 7 : 5, c); if (k !== 1) T(g, it(k), p[0] + 10 * d[1] + 4, p[1] + 10 * d[0] + 6, conA(c, .9), 'left', 13); }
    const p1 = P(1); Luce(g, ...p1, 30, K.ac, 1); Eti(g, '1 è qui: ' + ['1', 'i', '−1', '−i'][((Math.round(s.a) % 4) + 4) % 4], p1[0] + 14, p1[1] - 12, K.ac, 'left', 14);
    T(g, `quarti di giro: ${Math.round(s.q)}`, 14, 24, K.dim, 'left', 14);
  },
  m(s, x, y, w, h) { if (s.k !== 'p') return false; const [, y0, , H] = this.R(w, h); s.h = clamp(Math.round((y0 + H - y) / H * 48 * 2) / 2, 0, 45); return true; },
  B(s, k) { if (k === 'z') { s.q = 0; s.a = 0; s.ni = 0; s.mm = false; } else if (k === 'm') { s.q += 2; s.mm = true; } else { s.q += 1; s.ni++; } s.k = 'g'; },
  o(s) {
    if (s.k === 'g') { const m = ((Math.round(s.q) % 4) + 4) % 4; return `Ogni «× i» è un quarto di giro in senso antiorario, ogni «× (−1)» è mezzo giro. Il numero 1 è finito in <b>${['1', 'i', '−1', '−i'][m]}</b>. ${m === 2 ? 'Mezzo giro: ecco perché i · i = −1.' : m === 0 && s.q ? 'Quattro quarti di giro riportano tutto al suo posto: i⁴ = 1.' : ''}`; }
    const v = s.v, h = s.h, D = v * v - 20 * h, r = Math.sqrt(Math.abs(D));
    let x = `Altezza: h = ${v}t − 5t². Il traguardo chiede ${v}t − 5t² = ${it(h, 1)}, cioè <b>5t² − ${v}t + ${it(h, 1)} = 0</b>.<br>Formula: t = (${v} ± √(${v}² − 4·5·${it(h, 1)})) / 10 = (${v} ± √${D < 0 ? '(' + it(D, 0) + ')' : it(D, 0)}) / 10. `;
    x += D > 1e-9 ? `Due soluzioni: <b>${it((v - r) / 10, 2)} s</b> salendo e <b>${it((v + r) / 10, 2)} s</b> scendendo.` : D > -1e-9 ? `Una soluzione sola, <b>${it(v / 10, 2)} s</b>: il traguardo è proprio in cima.` : `Sotto la radice c'è un numero negativo: nessun tempo vero. Con il numero i: <b>t = ${it(v / 10, 2)} ± ${it(r / 10, 2)}i</b>.`;
    return x + ` Altezza massima: ${it(v * v / 20, 1)} m.`;
  },
  g: [['Lanci la palla a 20 metri al secondo. A 15 metri ci passa due volte: dopo 1 secondo salendo, dopo 3 scendendo.', {k: 'p', v: 20, h: 15}], ['A 20 metri ci arriva una volta sola, in cima. Le due soluzioni sono diventate una.', {h: 20}], ['A 25 metri non arriva mai. La formula chiede la radice di −100.', {h: 25}], ['Moltiplicare per −1 fa fare mezzo giro alla retta dei numeri: 1 va in −1, 3 va in −3.', {k: 'g', q: 2, ni: 0, mm: true}], ['Un quarto di giro porta 1 fuori dalla retta, un passo sopra lo zero. Quel punto è il numero i.', {q: 1, a: 0, ni: 1, mm: false}]],
  sf: [['Con il lancio a 20 m/s, metti il traguardo all\'altezza massima che la palla raggiunge.', s => s.k === 'p' && s.v === 20 && Math.abs(s.h - 20) < .3, 'In cima le due soluzioni si fondono in una: il numero sotto la radice è zero.'], ['Con «Mezzo giro e quarto di giro», porta 1 dove stava −1 premendo solo «× i».', s => s.k === 'g' && ((s.q % 4) + 4) % 4 === 2 && !s.mm && s.ni >= 2, 'Due quarti di giro fanno mezzo giro. È il significato di i · i = −1.']]};

// ============================================================ 2. IL PIANO, LA SOMMA, IL CONIUGATO
FIG.cpiano = {nome: 'Un numero è un punto del piano', h: 470, st: {z: [3, 2], w: [1, -4]}, s: [['k', [['s', 'Somma'], ['d', 'Differenza'], ['c', 'Coniugato']]]],
  dice: 'Trascina le punte delle frecce: arancione è z, azzurra è w. Si fermano ogni mezzo quadretto.',
  Q: (w, h) => Piano(w / 2, h / 2, Math.min(w / 15, h / 12)),
  d(g, w, h, s) {
    fondo(g, w, h, FC); const Q = this.Q(w, h), {z, w: v} = s, O = [0, 0]; assi(g, Q, w, h);
    if (s.k === 's') { const S = som(z, v); Pol(g, [O, z, S, v].map(Q.P), conA(K.ac, .08)); Fr(g, Q, O, v, conA(K.b, .4), 2.5); Ln(g, [Q.P(v), Q.P(S)], conA(K.a, .35), 1.5, [5, 5]); Fr(g, Q, z, S, K.b, 3.5); Scia(g, [Q.P(O), Q.P(S)], K.ac, 2.2); Fr(g, Q, O, S, K.ac, 3); Fr(g, Q, O, z, K.a, 3.5); punta(g, Q, S, K.ac, 26); Eti(g, 'z + w = ' + fz(S), Q.P(S)[0] + 14, Q.P(S)[1] + (S[1] < z[1] ? 24 : -12), K.ac, 'left', 13); }
    if (s.k === 'd') { const D = som(z, v, -1), mv = per(v, -1); Fr(g, Q, O, v, K.b, 3); Ln(g, [Q.P(O), Q.P(mv)], conA(K.b, .7), 2, [6, 5]); Eti(g, '−w', Q.P(mv)[0] + 10, Q.P(mv)[1] + 4, K.b, 'left', 12); Ln(g, [Q.P(v), Q.P(z)], conA(K.ac, .55), 2, [6, 5]); Fr(g, Q, O, z, K.a, 3.5); Scia(g, [Q.P(O), Q.P(D)], K.ac, 2.2); Fr(g, Q, O, D, K.ac, 3); punta(g, Q, D, K.ac, 26); Eti(g, 'z − w = ' + fz(D), Q.P(D)[0] + 14, Q.P(D)[1] - 12, K.ac, 'left', 13); }
    if (s.k === 'c') { const c = [z[0], -z[1]]; Scia(g, [[0, Q.cy], [w, Q.cy]], '#e3ef8a', 1.4, .6); T(g, 'lo specchio', 12, Q.cy - 8, '#e3ef8a', 'left', 12); Ln(g, [Q.P(z), Q.P(c)], '#ffffff55', 1.2, [3, 4]); Fr(g, Q, O, c, K.viola, 3.5); Eti(g, 'z̄ = ' + fz(c), Q.P(c)[0] + 14, Q.P(c)[1] + 22, K.viola, 'left', 13); const A = [2 * z[0], 0], B = [0, 2 * z[1]]; Fr(g, Q, O, A, K.ac, 4); punta(g, Q, A, K.ac); Eti(g, 'z + z̄ = ' + fz(A), Q.P(A)[0], Q.P(A)[1] + 24, K.ac, 'center', 12); Fr(g, Q, O, B, K.ver, 4); Eti(g, 'z − z̄ = ' + fz(B), Q.P(B)[0] + 10, Q.P(B)[1], K.ver, 'left', 12); Fr(g, Q, O, z, K.a, 3.5); }
    Presa(g, ...Q.P(z), K.a); Eti(g, 'z = ' + fz(z), Q.P(z)[0] + 14, Q.P(z)[1] - 12, K.a, 'left', 13);
    if (s.k !== 'c') { Presa(g, ...Q.P(v), K.b); Eti(g, 'w = ' + fz(v), Q.P(v)[0] + 14, Q.P(v)[1] + (v[1] < 0 ? 22 : -12), K.b, 'left', 13); }
  },
  m(s, x, y, w, h, f) { const Q = this.Q(w, h), L = s.k === 'c' ? [s.z] : [s.z, s.w]; if (f === 0) s.p = vicino(L.map(Q.P), x, y, 60); if (s.p < 0) return false; s[s.p ? 'w' : 'z'] = Q.inv(x, y).map(u => snap(clamp(u, -4, 4))); return true; },
  o(s) {
    const {z, w} = s;
    if (s.k === 's') return `z + w = ${par(z)} + ${par(w)} = (${it(z[0])} + ${pn(w[0])}) + (${it(z[1])} + ${pn(w[1])})i = <b>${fz(som(z, w))}</b>. Reale con reale, immaginaria con immaginaria.`;
    if (s.k === 'd') return `z − w = ${par(z)} − ${par(w)} = (${it(z[0])} − ${pn(w[0])}) + (${it(z[1])} − ${pn(w[1])})i = <b>${fz(som(z, w, -1))}</b>. È la freccia tratteggiata gialla, dalla punta di w a quella di z, portata nell'origine.`;
    return `z = ${fz(z)}, il suo specchio z̄ = <b>${fz([z[0], -z[1]])}</b>. Sommandoli resta ${fz([2 * z[0], 0])}, il doppio della parte reale. Sottraendoli resta ${fz([0, 2 * z[1]])}, il doppio della parte immaginaria, con la i.`;
  },
  g: [['z = 3 + 2i è il punto 3 a destra e 2 in su. La freccia arancione parte dallo zero e lo indica.', {k: 's', z: [3, 2], w: [1, -4]}], ['Sommare vuol dire mettere le frecce in fila: w riparte dalla punta di z. Si arriva a 4 − 2i.', {w: [1, -4]}], ['Nell\'ordine opposto si arriva allo stesso punto: le due strade sono i lati di un parallelogramma.', {w: [-2, 2]}], ['Sottrarre è sommare la freccia rovesciata: z − w = z + (−w).', {k: 'd', w: [1, -4]}], ['Il coniugato è lo specchio dall\'altra parte dell\'asse orizzontale.', {k: 'c', z: [2, 3]}]],
  sf: [['Con «Somma», trova w in modo che z + w faccia esattamente 0.', s => s.k === 's' && modu(som(s.z, s.w)) < .01 && modu(s.z) > .1, 'w è l\'opposto di z: stessa lunghezza, verso contrario. Si scrive −z.'], ['Con «Coniugato», porta z in un punto, diverso da zero, che sia uguale al suo specchio.', s => s.k === 'c' && Math.abs(s.z[1]) < .01 && Math.abs(s.z[0]) > .1, 'Solo i numeri reali coincidono con il proprio coniugato: lo specchio li lascia dove sono.']]};

// ============================================================ 3. IL PRODOTTO
FIG.cprod = {nome: 'Moltiplicare a mano, e vedere che è girare', h: 480, st: {z: [1, 2], w: [1, 1]}, c: [['t', 'Quanto è avvenuto della moltiplicazione per w', 0, 1, .01, 1, v => it(v * 100, 0) + '%']], b: [['i', 'Moltiplica z per i'], ['r', 'Da capo']],
  dice: 'Trascina z (arancione) e w (azzurro). Il cursore fa avvenire la moltiplicazione per w poco a poco.',
  Q: (w, h) => Piano(w / 2, h * .54, Math.min(w / 12, h / 10)),
  d(g, w, h, s) {
    fondo(g, w, h, FC); const Q = this.Q(w, h), {z, w: v} = s, r = modu(v), a = Math.atan2(v[1], v[0]), m = [r ** s.t * Math.cos(a * s.t), r ** s.t * Math.sin(a * s.t)], O = [0, 0]; assi(g, Q, w, h);
    Griglia(g, Q, w, h, [[m[0], -m[1]], [m[1], m[0]]], K.ac, .2, 9);
    const Sq = [[0, 0], [1, 0], [1, 1], [0, 1]]; Ln(g, [...Sq, Sq[0]].map(Q.P), '#ffffffaa', 1.4); const Im = Sq.map(p => cmul(p, m)); Pol(g, Im.map(Q.P), conA(K.ac, .25)); Ln(g, [...Im, Im[0]].map(Q.P), K.ac, 1.8);
    Fr(g, Q, O, cmul([1, 0], m), conA(K.ac, .9), 2.2); Fr(g, Q, O, cmul([0, 1], m), conA(K.ac, .9), 2.2);
    const p = cmul(z, v), zt = cmul(z, m), A = ang(z), B = ang(v);
    arco(g, Q, 24, A, K.a); arco(g, Q, 36, B, K.b); arco(g, Q, 50, A + B * s.t, conA(K.ac, .9));
    const scia = []; for (let i = 0; i <= 40; i++) { const u = s.t * i / 40; scia.push(Q.P(cmul(z, [r ** u * Math.cos(a * u), r ** u * Math.sin(a * u)]))); } Scia(g, scia, K.ac, 1.4, .7);
    Fr(g, Q, O, v, K.b, 3.2); Fr(g, Q, O, z, K.a, 3.5); Fr(g, Q, O, zt, K.ac, 3); punta(g, Q, zt, K.ac, 26);
    const P = Q.P(zt), dentro = P[0] > 0 && P[0] < w && P[1] > 0 && P[1] < h; Eti(g, s.t > .99 ? 'z · w = ' + fz(p) : 'z sta diventando z · w', dentro ? P[0] + 14 : w / 2, dentro ? P[1] - 12 : 22, K.ac, dentro ? 'left' : 'center', 13);
    Presa(g, ...Q.P(z), K.a); Eti(g, 'z = ' + fz(z), Q.P(z)[0] + 14, Q.P(z)[1] + 22, K.a, 'left', 13); Presa(g, ...Q.P(v), K.b); Eti(g, 'w = ' + fz(v), Q.P(v)[0] + 14, Q.P(v)[1] + 22, K.b, 'left', 13);
  },
  m(s, x, y, w, h, f) { const Q = this.Q(w, h); if (f === 0) s.p = vicino([s.z, s.w].map(Q.P), x, y, 60); if (s.p < 0) return false; s.t = 1; s[s.p ? 'w' : 'z'] = Q.inv(x, y).map(u => snap(clamp(u, -3, 3))); return true; },
  B(s, k) { s.t = 1; if (k === 'r') { s.z = [1, 2]; s.w = [1, 1]; } else s.z = cmul(s.z, [0, 1]).map(v => v + 0); },
  o(s) {
    const [a, b] = s.z, [c, d] = s.w, p = cmul(s.z, s.w);
    return `${par(s.z)} · ${par(s.w)} = ${pn(a)}·${pn(c)} + ${pn(a)}·${pn(d)}i + ${pn(b)}i·${pn(c)} + ${pn(b)}i·${pn(d)}i<br>= ${it(a * c)} ${sg(a * d)}i ${sg(b * c)}i ${sg(b * d)}i² &nbsp;e, siccome i² = −1, <b>= ${fz(p)}</b><br>Lunghezze: ${it(modu(s.z))} × ${it(modu(s.w))} = ${it(modu(p))}. Angoli: ${gr(ang(s.z))} + ${gr(ang(s.w))} = ${gr(ang(s.z) + ang(s.w))}${Math.abs(ang(s.z) + ang(s.w) - ang(p)) > 1 ? `, cioè ${gr(ang(p))}, perché un giro intero è 360°` : ''}.`;
  },
  g: [['z = 1 + 2i e w = 1 + i. A mano: 1 + i + 2i + 2i² = −1 + 3i. È la punta gialla.', {z: [1, 2], w: [1, 1], t: 1}], ['Torniamo a prima della moltiplicazione: il quadretto bianco ha per lati 1 e i.', {t: 0}], ['Ora la moltiplicazione avviene: il quadretto gira di 45° e si allunga di 1,41. E tutto il piano con lui.', {t: 1}], ['Con w = i si gira di un quarto, senza allungare: 1 + 2i diventa −2 + i.', {w: [0, 1]}], ['i per i: due quarti di giro, cioè mezzo giro. Fa −1.', {z: [0, 1], w: [0, 1]}]],
  sf: [['Scegli w in modo che z · w sia un numero reale positivo (con z non reale).', s => Math.abs(s.z[1]) > .1 && Math.abs(cmul(s.z, s.w)[1]) < .01 && cmul(s.z, s.w)[0] > .1, 'L\'angolo di w cancella quello di z. Un numero che fa questo è il coniugato di z, o un suo multiplo positivo.'], ['Trova due numeri, nessuno dei due reale, il cui prodotto sia −4.', s => modu(som(cmul(s.z, s.w), [4, 0])) < .01 && Math.abs(s.z[1]) > .1 && Math.abs(s.w[1]) > .1, 'Per esempio 2i · 2i: lunghezze 2 × 2 = 4, angoli 90° + 90° = 180°. Oppure (1 + i)(−2 + 2i).']]};

// ============================================================ 4. MODULO, ARGOMENTO, DIVISIONE
FIG.radar = {nome: 'Distanza e direzione, come un radar', h: 480, anim: 1, st: {z: [3, 4], w: [1, 2]}, s: [['k', [['p', 'Distanza e angolo'], ['c', 'Per il coniugato'], ['d', 'Divisione']]]],
  dice: 'Trascina la punta arancione. Nella divisione si sposta anche quella azzurra.',
  Q: (w, h) => Piano(w / 2, h * .53, Math.min(w / 13, h / 12.5)),
  d(g, w, h, s, t) {
    fondo(g, w, h, FC); const Q = this.Q(w, h), {z, w: v} = s, O = [0, 0], sw = still ? .9 : t * .9 % (2 * PI);
    for (let r = 1; r <= 7; r++) { g.beginPath(); g.arc(Q.cx, Q.cy, r * Q.z, 0, 7); g.strokeStyle = r % 5 ? '#c9dd7a1c' : '#c9dd7a40'; g.lineWidth = 1; g.stroke(); }
    for (let k = 0; k < 12; k++) { const q = k * PI / 6; Ln(g, [[Q.cx, Q.cy], [Q.cx + 8 * Q.z * Math.cos(q), Q.cy - 8 * Q.z * Math.sin(q)]], '#c9dd7a14', 1); }
    for (let i = 0; i < 26; i++) { const q0 = sw - i * .04; g.beginPath(); g.moveTo(Q.cx, Q.cy); g.arc(Q.cx, Q.cy, 7.5 * Q.z, -q0, -q0 + .045); g.closePath(); g.fillStyle = conA('#b6e85a', .16 * (1 - i / 26)); g.fill(); }
    assi(g, Q, w, h, false); const blip = q => { const d = ((sw - q) % (2 * PI) + 2 * PI) % (2 * PI); return Math.exp(-d * 1.4); };
    if (s.k === 'p') { const [a, b] = z, A = ang(z); Ln(g, [Q.P(O), Q.P([a, 0])], K.a, 2.5, [7, 5]); Ln(g, [Q.P([a, 0]), Q.P(z)], K.b, 2.5, [7, 5]); if (Math.abs(a) > .2 && Math.abs(b) > .2) { const k = .3, sx = -Math.sign(a), sy = Math.sign(b); Ln(g, [Q.P([a + sx * k, 0]), Q.P([a + sx * k, sy * k]), Q.P([a, sy * k])], '#ffffffaa', 1.2); }
      Scia(g, [Q.P(O), Q.P(z)], K.ac, 2.4); arco(g, Q, 30, A, K.ac); Eti(g, `a = ${it(a)}`, Q.P([a / 2, 0])[0], Q.cy + (b < 0 ? -10 : 26), K.a, 'center', 13); Eti(g, `b = ${it(b)}`, Q.P(z)[0] + (a < 0 ? -12 : 12), Q.P([a, b / 2])[1] + 4, K.b, a < 0 ? 'right' : 'left', 13); Eti(g, `|z| = ${it(modu(z))}`, Q.P(per(z, .5))[0] + (a * b > 0 ? -14 : 14), Q.P(per(z, .5))[1] - 8, K.ac, a * b > 0 ? 'right' : 'left', 13); Eti(g, `θ = ${gr(A)}`, Q.cx + 38 * Math.cos(A * PI / 360) , Q.cy - 38 * Math.sin(A * PI / 360) - 4, K.ac, 'left', 12); }
    if (s.k === 'c') { const c = [z[0], -z[1]], p = [modu(z) ** 2, 0], A = ang(z); arco(g, Q, 30, A, K.a); arco(g, Q, 30, -A, K.viola); Fr(g, Q, O, c, K.viola, 3.5); Eti(g, 'z̄ = ' + fz(c), Q.P(c)[0] + 12, Q.P(c)[1] + 22, K.viola, 'left', 13); const P = Q.P(p), fuori = P[0] > w - 20; if (fuori) { Arr(g, w - 120, Q.cy, w - 12, Q.cy, K.ac, 3); Eti(g, `z · z̄ = ${it(p[0])}, più in là`, w - 14, Q.cy - 12, K.ac, 'right', 13); } else { Scia(g, [Q.P(O), P], K.ac, 2.4); punta(g, Q, p, K.ac, 26); Eti(g, `z · z̄ = ${it(p[0])}`, P[0], P[1] + 26, K.ac, 'center', 13); } }
    if (s.k === 'd') { const q = cdiv(z, v), A = ang(z), B = ang(v); arco(g, Q, 26, A, K.a); arco(g, Q, 38, B, K.b); arco(g, Q, 50, ang(q), K.ver); Fr(g, Q, O, v, K.b, 3.2); Presa(g, ...Q.P(v), K.b); Eti(g, 'w = ' + fz(v), Q.P(v)[0] + 14, Q.P(v)[1] + 22, K.b, 'left', 13); Scia(g, [Q.P(O), Q.P(q)], K.ver, 2.2); Fr(g, Q, O, q, K.ver, 3); punta(g, Q, q, K.ver, 24); Eti(g, 'z / w = ' + fz(q), Q.P(q)[0] + 14, Q.P(q)[1] + 22, K.ver, 'left', 13); }
    Fr(g, Q, O, z, K.a, 3.5); Luce(g, ...Q.P(z), 40, '#b6e85a', blip(Math.atan2(z[1], z[0]))); Presa(g, ...Q.P(z), K.a); Eti(g, 'z = ' + fz(z), Q.P(z)[0] + 14, Q.P(z)[1] - 12, K.a, 'left', 13);
  },
  m(s, x, y, w, h, f) { const Q = this.Q(w, h), L = s.k === 'd' ? [s.z, s.w] : [s.z]; if (f === 0) s.p = vicino(L.map(Q.P), x, y, 60); if (s.p < 0) return false; const v = Q.inv(x, y).map(u => snap(clamp(u, -4, 4))); if (s.p) { if (modu(v) < .01) v[0] = .5; s.w = v; } else s.z = v; return true; },
  o(s) {
    const {z, w} = s, [a, b] = z;
    if (s.k === 'p') { if (modu(z) < .01) return 'Lo zero ha lunghezza 0 e nessuna direzione.'; const A = ang(z), c = a !== 0 ? Math.atan(b / a) * 180 / PI : null; return `Lunghezza: |z| = √(${pn(a)}² + ${pn(b)}²) = √${it(a * a + b * b)} = <b>${it(modu(z))}</b>. Angolo: <b>θ = ${gr(A)}</b>${a < 0 ? `. La calcolatrice, con arctan(${it(b)} / ${it(a)}), darebbe ${gr(c)}: ma a è negativo, la freccia punta a sinistra, quindi va aggiunto ${A < 0 ? '−' : ''}180°` : a === 0 ? ': la freccia è verticale' : ''}.<br>Quindi ${fz(z)} = ${it(modu(z))} · (cos ${gr(A)} + i sen ${gr(A)}).`; }
    if (s.k === 'c') return `z · z̄ = ${par(z)} · ${par([a, -b])} = ${pn(a)}² + ${pn(b)}² = <b>${it(a * a + b * b)}</b>. Le lunghezze si moltiplicano, ${it(modu(z))} × ${it(modu(z))}; gli angoli si sommano, ${gr(ang(z))} ${sg(-ang(z), 1)}° = 0°. Il risultato è reale, ed è il quadrato della lunghezza.`;
    const wb = [w[0], -w[1]], n = cmul(z, wb), d = w[0] * w[0] + w[1] * w[1], q = cdiv(z, w), dA = ang(z) - ang(w);
    return `z / w = ${par(z)}·${par(wb)} / (${pn(w[0])}² + ${pn(w[1])}²) = ${par(n)} / ${it(d)} = <b>${fz(q)}</b><br>Lunghezze: ${it(modu(z))} : ${it(modu(w))} = ${it(modu(q))}. Angoli: ${gr(ang(z))} − ${gr(ang(w))} = ${gr(dA)}${Math.abs(dA - ang(q)) > 1 ? `, cioè ${gr(ang(q))}` : ''}.`;
  },
  g: [['Il radar dice quanto è lontano e in che direzione. La carta dice quanto a destra e quanto in su. Per 3 + 4i: lunghezza 5, angolo 53,1°.', {k: 'p', z: [3, 4]}], ['Dall\'altra parte: −1 + i. L\'angolo è 135°, non −45° come direbbe la calcolatrice.', {z: [-1, 1]}], ['Un numero per il suo specchio: gli angoli si annullano, e si finisce sull\'asse reale, a distanza |z|².', {k: 'c', z: [1.5, 1]}], ['Dividere: le lunghezze si dividono, gli angoli si sottraggono. (3 + 4i) / (1 + 2i) = 2,2 − 0,4i.', {k: 'd', z: [3, 4], w: [1, 2]}]],
  sf: [['Con «Distanza e angolo», porta z a lunghezza esattamente 5, senza metterlo su un asse.', s => s.k === 'p' && Math.abs(modu(s.z) - 5) < .01 && Math.abs(s.z[0] * s.z[1]) > .1, 'Sulla griglia di mezzi quadretti ci si arriva solo con 3 e 4, in qualche ordine e con qualche segno: è la terna di Pitagora 3, 4, 5.'], ['Con «Divisione», fai in modo che z / w sia esattamente i.', s => s.k === 'd' && modu(som(cdiv(s.z, s.w), [0, -1])) < .01, 'Allora z = i · w: z è w girato di un quarto di giro, con la stessa lunghezza.']]};

// ============================================================ 5. EULERO
FIG.eulero = {nome: 'Interessi di lato: la formula di Eulero', h: 480, anim: 1, st: {va: 0}, c: [['t', 'Angolo θ', 0, 6.28, .01, 3.14, v => it(v, 2) + ' rad = ' + it(v * 180 / PI, 0) + '°'], ['n', 'Numero di passi', 1, 200, 1, 4, v => it(v, 0)]], b: [['v', 'Fai crescere θ da zero']],
  dice: 'Cambia il numero di passi e l\'angolo. Ogni passo è una moltiplicazione per 1 + iθ/n.',
  lay(w, h) { const due = w > 620, R = due ? Math.min(w * .14, h * .26) : Math.min(w * .2, h * .16); return due ? {Q: Piano(w * .3, h * .5, R), G: [w * .58, h * .2, w * .38, h * .6]} : {Q: Piano(w / 2, h * .34, R), G: [40, h * .7, w - 64, h * .24]}; },
  d(g, w, h, s, t) {
    fondo(g, w, h, FC); const dt = passo(s, t); if (s.va) { s.t = Math.min(6.28, s.t + dt * 1.1); if (s.t >= 6.28) s.va = 0; }
    const {Q, G} = this.lay(w, h), n = Math.round(s.n), q = [1, s.t / n], P = [[1, 0]]; for (let i = 0; i < n; i++) P.push(cmul(P[i], q));
    g.save(); g.beginPath(); if (G[1] > Q.cy) g.rect(0, 0, w, G[1] - 30); else g.rect(0, 0, G[0] - 30, h); g.clip(); assi(g, Q, w, h, false); g.beginPath(); g.arc(Q.cx, Q.cy, Q.z, 0, 7); g.strokeStyle = '#ffffff66'; g.lineWidth = 1.5; g.stroke();
    const e = [Math.cos(s.t), Math.sin(s.t)], arcP = []; for (let i = 0; i <= 80; i++) { const u = s.t * i / 80; arcP.push(Q.P([Math.cos(u), Math.sin(u)])); } Scia(g, arcP, K.ac, 1.6, .55);
    if (n <= 60) for (let i = 0; i < n; i++) Pol(g, [Q.P([0, 0]), Q.P(P[i]), Q.P(P[i + 1])], conA(i % 2 ? K.a : K.b, .14));
    Scia(g, P.map(Q.P), K.a, 2.2); if (n <= 30) P.forEach(p => Dot(g, ...Q.P(p), 3, '#fff'));
    if (n <= 12) { const p = P[0], d = cmul(p, [0, s.t / n]); Ln(g, [Q.P(p), Q.P(som(p, d))], K.b, 2.5); }
    Ln(g, [Q.P(e), Q.P([e[0], 0])], conA(K.a, .6), 1.2, [3, 4]); Ln(g, [Q.P(e), Q.P([0, e[1]])], conA(K.b, .6), 1.2, [3, 4]);
    punta(g, Q, P[n], K.a, 20); g.restore(); g.save(); Luce(g, ...Q.P(e), 30, K.ac, 1); Dot(g, ...Q.P(e), 5.5, K.ac); Eti(g, 'e^iθ'.replace('^iθ', 'ⁱᶿ'), Q.P(e)[0] + 12, Q.P(e)[1] - 12, K.ac, 'left', 14); T(g, '1', Q.P([1, 0])[0] + 6, Q.cy + 16, '#fff', 'left', 13); g.restore();
    // le due ombre
    const [x0, y0, W, H] = G, X = u => x0 + u / (2 * PI) * W, Y = v => y0 + H / 2 - v * H / 2.4; Ln(g, [[x0, Y(0)], [x0 + W, Y(0)]], '#ffffff44', 1); Ln(g, [[x0, y0], [x0, y0 + H]], '#ffffff44', 1);
    for (const [k, l] of [[PI, 'π'], [2 * PI, '2π']]) T(g, l, X(k), Y(0) + 16, '#ffffff77', 'center', 12);
    const C = [], S = []; for (let i = 0; i <= 120; i++) { const u = s.t * i / 120; C.push([X(u), Y(Math.cos(u))]); S.push([X(u), Y(Math.sin(u))]); } Scia(g, C, K.a, 1.8); Scia(g, S, K.b, 1.8);
    Dot(g, X(s.t), Y(e[0]), 4, K.a); Dot(g, X(s.t), Y(e[1]), 4, K.b); T(g, 'cos θ: ombra orizzontale', x0 + 6, y0 - 22, K.a, 'left', 12); T(g, 'sen θ: ombra verticale', x0 + 6, y0 - 6, K.b, 'left', 12);
    s.f_ = P[n];
  },
  B(s) { s.t = 0; s.va = 1; },
  o(s) { const n = Math.round(s.n), z = s.f_ || [1, 0], e = [Math.cos(s.t), Math.sin(s.t)]; return `${n} ${n === 1 ? 'passo' : 'passi'}: (1 + ${it(s.t / n, 4)}i)<sup>${n}</sup> = <b>${fz(z)}</b>, a distanza ${it(modu(z), 3)} dallo zero. Il limite, con infiniti passi, è e<sup>iθ</sup> = cos θ + i sen θ = <b>${fz(e)}</b>, sul cerchio.`; },
  g: [['Mezzo giro, θ = 3,14, in un passo solo: da 1 si va dritti in su di 3,14. Si finisce lontanissimi dal cerchio.', {t: 3.14, n: 1}], ['Quattro passi, ognuno di lato rispetto alla freccia del momento: si comincia a girare.', {n: 4}], ['Sessanta passi: si resta quasi sul cerchio.', {n: 60}], ['Duecento passi: si arriva quasi esattamente a −1. È e elevato a iπ.', {n: 200}]],
  sf: [['Con almeno 100 passi, arriva al punto i.', s => s.n >= 100 && Math.abs(s.t - PI / 2) < .03, 'Un quarto di giro, θ = π/2: e elevato a iπ/2 fa i.'], ['Con almeno 100 passi, fai un giro intero.', s => s.n >= 100 && Math.abs(s.t - 2 * PI) < .03, 'Si torna a 1: e elevato a 2πi fa 1. Gli angoli si contano a meno di giri interi.']]};

// ============================================================ 6. FASORI
FIG.fasori = {nome: 'Sommare oscillazioni sommando frecce', h: 500, anim: 1, st: {va: 1, tt: 0}, s: [['k', [['d', 'Due onde'], ['s', 'Con attrito']]]],
  c: [['A', 'Seconda freccia: lunghezza', 0, 2, .05, 1, v => it(v, 2)], ['p', 'Seconda freccia: anticipo φ', 0, 360, 5, 90, v => it(v, 0) + '°'], ['g', 'Attrito γ (solo «Con attrito»)', 0, .6, .01, .2, v => it(v, 2) + ' al secondo']], b: [['f', 'Ferma o fai ripartire']],
  dice: 'Le frecce girano; sotto, le loro ombre scendono come su un foglio che scorre.',
  d(g, w, h, s, t) {
    fondo(g, w, h, FC); const dt = passo(s, t); if (s.va && !still) s.tt += dt; const om = 1.6, u = Math.min(w * .1, h * .085), cx = w / 2, cy = h * .3, y0 = cy + 3.2 * u, vel = 34;
    const fr = (g_, a, b, c, l = 3) => Arr(g_, cx + a[0] * u, cy - a[1] * u, cx + b[0] * u, cy - b[1] * u, c, l);
    Ln(g, [[cx - 3.4 * u, cy], [cx + 3.4 * u, cy]], '#ffffff33', 1); Ln(g, [[cx, cy - 3 * u], [cx, cy + 3 * u]], '#ffffff22', 1); Ln(g, [[0, y0], [w, y0]], '#ffffff22', 1);
    for (let k = 1; k <= 3; k++) { g.beginPath(); g.arc(cx, cy, k * u, 0, 7); g.strokeStyle = '#ffffff10'; g.stroke(); }
    const tr = (f, c, l) => { const P = []; for (let y = y0; y < h; y += 3) { const v = f(s.tt - (y - y0) / vel); if (v === null) break; P.push([cx + v * u, y]); } Scia(g, P, c, l); };
    if (s.k === 'd') {
      const ph = s.p * PI / 180, z1 = [Math.cos(om * s.tt), Math.sin(om * s.tt)], z2 = [s.A * Math.cos(om * s.tt + ph), s.A * Math.sin(om * s.tt + ph)], S = som(z1, z2), F = [1 + s.A * Math.cos(ph), s.A * Math.sin(ph)], M = modu(F);
      g.beginPath(); g.arc(cx, cy, M * u, 0, 7); g.strokeStyle = conA(K.ac, .3); g.setLineDash([4, 5]); g.stroke(); g.setLineDash([]);
      tr(x => Math.cos(om * x), conA(K.a, .7), 1.2); if (s.A > 0) tr(x => s.A * Math.cos(om * x + ph), conA(K.b, .7), 1.2); tr(x => M * Math.cos(om * x + Math.atan2(F[1], F[0])), K.ac, 2.4);
      fr(g, [0, 0], z1, K.a, 3.5); if (s.A > 0) fr(g, z1, S, K.b, 3.5); Scia(g, [[cx, cy], [cx + S[0] * u, cy - S[1] * u]], K.ac, 2.2); fr(g, [0, 0], S, K.ac, 3); Luce(g, cx + S[0] * u, cy - S[1] * u, 22, K.ac, .9);
      Ln(g, [[cx + S[0] * u, cy - S[1] * u], [cx + S[0] * u, y0]], conA(K.ac, .5), 1, [3, 4]); Dot(g, cx + S[0] * u, y0, 4, K.ac);
      T(g, 'prima onda', 12, 22, K.a, 'left', 13); T(g, 'seconda onda', 12, 40, K.b, 'left', 13); T(g, 'somma', 12, 58, K.ac, 'left', 13);
    } else {
      const per_ = 14, x = (s.tt % per_), z = tt_ => [Math.exp(-s.g * tt_) * 2.6 * Math.cos(om * tt_), Math.exp(-s.g * tt_) * 2.6 * Math.sin(om * tt_)], Pz = []; for (let i = 0; i <= 200; i++) { const q = x * i / 200; Pz.push([cx + z(q)[0] * u, cy - z(q)[1] * u]); } Coda(g, Pz, K.a, 2);
      const Z = z(x); fr(g, [0, 0], Z, K.ac, 3.5); Luce(g, cx + Z[0] * u, cy - Z[1] * u, 22, K.ac, .9); Ln(g, [[cx + Z[0] * u, cy - Z[1] * u], [cx + Z[0] * u, y0]], conA(K.ac, .5), 1, [3, 4]);
      const val = q => { const r = x - q; return r < 0 ? null : z(r)[0]; }, P = []; for (let y = y0; y < h; y += 3) { const v = val((y - y0) / vel); if (v === null) break; P.push([cx + v * u, y]); } Scia(g, P, K.ac, 2.2);
      const E = sgn => { const Q_ = []; for (let y = y0; y < h; y += 4) { const r = x - (y - y0) / vel; if (r < 0) break; Q_.push([cx + sgn * 2.6 * Math.exp(-s.g * r) * u, y]); } Ln(g, Q_, conA(K.viola, .7), 1.2, [5, 5]); }; E(1); E(-1);
      T(g, 'la freccia si accorcia mentre gira', 12, 22, K.ac, 'left', 13); T(g, 'tratteggio: quanto è lunga la freccia', 12, 40, K.viola, 'left', 13);
    }
  },
  B(s) { s.va = s.va ? 0 : 1; },
  o(s) {
    if (s.k === 's') return s.g < .005 ? 'Senza attrito la freccia non si accorcia: gira su un cerchio, e l\'onda non si spegne mai.' : `La freccia è e<sup>−${it(s.g)}t</sup> · e<sup>iωt</sup> = e<sup>(−${it(s.g)} + iω)t</sup>. La parte reale dell'esponente la accorcia: ogni ${it(Math.LN2 / s.g, 1)} secondi diventa lunga la metà. La parte immaginaria la fa girare.`;
    const ph = s.p * PI / 180, z2 = [s.A * Math.cos(ph), s.A * Math.sin(ph)], F = som([1, 0], z2);
    return `Fasori: 1 e ${it(s.A)} · e<sup>i·${it(s.p, 0)}°</sup> = ${fz(z2)}. Somma: 1 + ${par(z2)} = ${fz(F)}.<br>L'onda gialla ha ampiezza <b>${it(modu(F))}</b> e anticipo <b>${gr(modu(F) < .005 ? 0 : ang(F))}</b>.${modu(F) < .02 ? ' Le due onde si cancellano: silenzio.' : ''}`;
  },
  g: [['Ogni oscillazione è l\'ombra di una freccia che gira. Qui c\'è solo l\'arancione: sotto, la sua ombra scende come su un foglio che scorre.', {k: 'd', A: 0, p: 90}], ['Una seconda freccia, lunga uguale, un quarto di giro più avanti: girano saldate. L\'onda gialla è alta 1,41.', {A: 1, p: 90}], ['Mezzo giro di differenza: le frecce si annullano, l\'onda gialla è piatta.', {A: 1, p: 180}], ['Nessuna differenza: le frecce sono in fila, l\'onda gialla è alta il doppio.', {p: 0}], ['Con l\'attrito la freccia si accorcia mentre gira: disegna una spirale, e la sua ombra si spegne.', {k: 's', g: .2}]],
  sf: [['Con «Due onde», rendi l\'onda gialla alta esattamente 2, con la seconda freccia lunga 1.', s => s.k === 'd' && Math.abs(s.A - 1) < .01 && Math.abs(Math.hypot(1 + s.A * Math.cos(s.p * PI / 180), s.A * Math.sin(s.p * PI / 180)) - 2) < .01, 'Anticipo zero: le due frecce sono allineate e le onde si rinforzano.'], ['Con due frecce lunghe 1, ottieni un\'onda alta √3, circa 1,73.', s => s.k === 'd' && Math.abs(s.A - 1) < .01 && Math.abs(Math.hypot(1 + Math.cos(s.p * PI / 180), Math.sin(s.p * PI / 180)) - Math.sqrt(3)) < .02, 'Le frecce formano un angolo di 60° (o di 300°): la somma è la diagonale lunga di un rombo con gli angoli di 60° e 120°.']]};

window.FZ = {fz, cmul, cdiv};
}
