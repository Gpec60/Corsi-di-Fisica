// Da zero (derivata, somma di strisce, Newton, energia) e le coordinate (gradi di libertà, vincoli)
'use strict';
{
// ============================================================ DA ZERO
// posizione di una macchina che parte, rallenta, torna un po' indietro e riparte
const strada = t => 1.2 * t - 1.9 * Math.sin(.95 * t) + .5, velo = t => 1.2 - 1.805 * Math.cos(.95 * t);
FIG.pendenza = {nome: 'Pendenza e velocità', h: 430,
  c: [['t', 'Istante che guardi', .2, 7.6, .01, 3, v => it(v, 2) + ' s'], ['d', 'Distanza fra i due istanti', .02, 2, .01, 1.6, v => it(v, 2) + ' s']],
  dice: 'Trascina a destra e a sinistra: sposti l\'istante.',
  d(g, w, h, s) {
    const a = Graf(g, [48, 20, w - 70, h * .52], [0, 9.6], [0, 13]), b = Graf(g, [48, h * .7, w - 70, h * .22], [0, 9.6], [-1, 3.4]);
    a.assi('', 'posizione (metri)'); b.assi('tempo (secondi)', 'velocità (metri al secondo)');
    a.f(strada, K.ac, 3); b.f(velo, '#5b4a6b', 2); b.f(velo, K.oro, 3, 0, s.t);
    const t2 = s.t + s.d, y1 = strada(s.t), y2 = strada(t2), m = (y2 - y1) / s.d;
    a.f(x => y1 + m * (x - s.t), K.hot, 2, Math.max(0, s.t - 1.8), Math.min(9.6, t2 + 1.8));
    Ln(g, [a.P(s.t, y1), a.P(t2, y1), a.P(t2, y2)], K.dim, 1.5, [5, 5]);
    if (s.d > .5) { T(g, it(s.d, 2) + ' s', a.X((s.t + t2) / 2), a.Y(y1) + (m > 0 ? 18 : -8), K.dim, 'center', 13); T(g, it(y2 - y1, 2) + ' m', a.X(t2) + 8, a.Y((y1 + y2) / 2) + 4, K.dim, 'left', 13); }
    Dot(g, ...a.P(t2, y2), 6, K.hot); Presa(g, ...a.P(s.t, y1)); Dot(g, ...b.P(s.t, velo(s.t)), 6, K.oro);
    Ln(g, [a.P(s.t, 0), b.P(s.t, velo(s.t))], K.line, 1, [3, 5]);
  },
  m(s, x, y, w) { s.t = clamp(Math.round((x - 48) / (w - 70) * 960) / 100, .2, 7.6); return true; },
  o(s) { const m = (strada(s.t + s.d) - strada(s.t)) / s.d; return `Strada fatta divisa per il tempo: <b>${it(m, 3)} m/s</b>. Velocità esatta in quell'istante: <b>${it(velo(s.t), 3)} m/s</b>. ${s.d < .1 ? 'I due numeri ormai coincidono.' : 'Avvicina i due istanti e guarda i due numeri incontrarsi.'}`; },
  g: [['Due istanti lontani: la retta calda dà la velocità media fra i due.', {t: 3, d: 1.6}], ['Avvicinali. La retta si appoggia alla curva.', {d: .3}], ['Quasi attaccati: la pendenza della retta è la velocità in quell\'istante.', {d: .02}], ['Qui la curva è in cima a una gobba. La macchina, per un attimo, è ferma.', {t: 5.73, d: .02}]],
  sf: [['Trova un istante in cui la macchina è ferma, con i due punti vicinissimi.', s => s.d <= .1 && Math.abs(velo(s.t)) < .05, 'La curva lì è piatta: pendenza zero, velocità zero.'], ['Trova un tratto in cui la macchina torna indietro.', s => velo(s.t) < -.2 && s.d < .4, 'La curva scende e la velocità è negativa. Il segno dice il verso.']]};
L({id: 'derivata', parte: 'zero', solo: 'sem', t: 'La derivata: quanto in fretta', f: 'pendenza',
  lega: 'Cominciamo dall\'attrezzo che serve ovunque: misurare quanto in fretta cambia una cosa.',
  sem: R`<p>Una macchina si muove su una strada dritta. Segniamo su un {{grafico}} dove si trova a ogni istante: in orizzontale il tempo, in verticale la posizione.</p>
<p>Quanto va veloce? Prendi due istanti, guarda quanta strada ha fatto e dividi per il tempo passato. Se fra il secondo 3 e il secondo 5 è avanzata di 4 metri, va in media a 2 metri al secondo.</p>
<p>Ma «in media» non basta: in quei due secondi può avere frenato e ripreso. Allora avvicina i due istanti. Il rapporto cambia sempre meno e si ferma su un numero preciso. Quel numero è la <b>derivata</b>: la velocità proprio in quell'istante.</p>
$$v=\frac{dx}{dt}$$
<p>Si legge «de x su de t». La $d$ vuol dire «un pezzettino di»: un pezzettino di strada diviso un pezzettino di tempo.</p>
<h3>Il punto e i due punti</h3>
<p>In meccanica si scrive così spesso che c'è un'abbreviazione: un puntino sopra la lettera.</p>
<ul><li>$\dot x$ è la velocità, cioè quanto in fretta cambia $x$.</li><li>$\ddot x$ è l'accelerazione, cioè quanto in fretta cambia la velocità.</li></ul>
<h3>Quando la derivata è zero</h3>
<p>In cima a una gobba o in fondo a una valle la curva è piatta: la derivata vale zero. Tienilo a mente, perché tutto il corso userà questa idea: <b>per trovare il punto più basso, si cerca dove la derivata è zero</b>.</p>`,
  q: ['Guarda la figura all\'inizio del viaggio, al secondo 0,4: la curva della posizione scende. Che segno ha la velocità?', ['Positivo', 'Negativo', 'È zero'], 1, 'La posizione diminuisce, quindi la derivata è negativa: la macchina sta tornando indietro. Nel grafico in basso la linea è sotto lo zero.', {t: .4, d: .1}]});

const NP = 7, vHa = v => { let S = 0; for (let i = 0; i < NP - 1; i++) S += (v[i] + v[i + 1]) / 2; return S; };
const vIn = (v, t) => { const i = clamp(Math.floor(t), 0, NP - 2); return v[i] + (v[i + 1] - v[i]) * (t - i); };
FIG.strisce = {nome: 'L\'area come somma', h: 400, st: {v: [1, 3, 4, 2.5, -1, -1.5, 2]},
  c: [['n', 'Quante strisce', 3, 60, 1, 6, v => it(v, 0)]], dice: 'Trascina i punti gialli: disegni tu la velocità.',
  q(w, h) { return [[46, 24, w - 66, h - 70], [0, 6], [-3, 6]]; },
  sm(s) { let S = 0; for (let i = 0; i < s.n; i++) S += vIn(s.v, i * 6 / s.n) * 6 / s.n; return S; },
  d(g, w, h, s) {
    const a = Graf(g, ...this.q(w, h)), k = 6 / s.n;
    for (let i = 0; i < s.n; i++) { const v = vIn(s.v, i * k), x = a.X(i * k), W = a.X((i + 1) * k) - x; g.fillStyle = v > 0 ? 'rgba(127,214,255,.33)' : 'rgba(255,122,89,.38)'; g.fillRect(x + .5, Math.min(a.Y(v), a.Y(0)), Math.max(1, W - 1), Math.abs(a.Y(v) - a.Y(0))); }
    a.assi('tempo (secondi)', 'velocità (metri al secondo)');
    for (let i = 1; i <= 6; i++) T(g, i, a.X(i), a.Y(-3) + 18, K.dim, 'center', 13);
    Ln(g, s.v.map((v, i) => a.P(i, v)), K.oro, 3); s.v.forEach((v, i) => Presa(g, ...a.P(i, v), K.oro, 6));
  },
  m(s, x, y, w, h, f) { const [q, , r] = this.q(w, h), i = Math.round((x - q[0]) / q[2] * 6); if (f === 0) s.i = clamp(i, 0, 6); s.v[s.i] = clamp(Math.round((r[0] + (q[1] + q[3] - y) / q[3] * 9) * 10) / 10, -3, 6); return true; },
  o(s) { return `Somma delle strisce: <b>${it(this.sm(s), 3)} m</b>. Area esatta: <b>${it(vHa(s.v), 3)} m</b>. Ogni striscia è alta come la velocità al suo inizio. Quelle calde contano con il meno: lì si torna indietro.`; },
  g: [['Ogni striscia è un pezzetto di strada: altezza per larghezza, cioè velocità per tempo.', {n: 6}], ['Strisce più sottili: il gradino segue meglio la linea.', {n: 18}], ['Sottilissime. La somma è l\'area.', {n: 60}]],
  sf: [['Disegna un viaggio che finisce dove era cominciato, senza stare sempre fermo.', s => vic(vHa(s.v), 0, .11) && s.v.some(v => Math.abs(v) > 1), 'L\'area sopra lo zero e quella sotto si pareggiano: tanta strada avanti, tanta indietro.']]};
L({id: 'integrale', parte: 'zero', solo: 'sem', t: 'Sommare tante strisce', f: 'strisce',
  lega: 'La derivata spezza un movimento in istanti. Ora facciamo il contrario: rimettiamo insieme i pezzi.',
  sem: R`<p>Conosci la velocità a ogni istante. Quanta strada hai fatto in tutto?</p>
<p>Se la velocità fosse sempre la stessa sarebbe facile: 3 metri al secondo per 4 secondi fanno 12 metri. Se cambia, si divide il tempo in pezzetti così corti che dentro ognuno la velocità quasi non cambia. In ogni pezzetto si moltiplica, poi si somma tutto.</p>
<p>Sul disegno ogni prodotto è una <b>striscia</b>: alta quanto la velocità, larga quanto il pezzetto di tempo. La somma delle strisce è l'area sotto la linea. Se le strisce sono sottilissime la somma si chiama <b>integrale</b> e si scrive con una S allungata, la S di «somma»:</p>
$$\text{strada}=\int_{t_1}^{t_2} v\,dt$$
<p>Si legge: somma, da $t_1$ a $t_2$, di velocità per pezzettino di tempo.</p>
<h3>Perché ci serve</h3>
<p>Fra poco incontreremo una grandezza chiamata <b>azione</b>. È proprio questo: una somma di strisce lungo tutto il viaggio di un corpo. Se hai capito la figura, hai già capito il simbolo più difficile del corso.</p>`,
  q: ['Nella figura abbassi un punto giallo sotto lo zero. Che cosa succede alla strada totale?', ['Aumenta', 'Diminuisce', 'Resta uguale'], 1, 'Sotto lo zero la velocità è negativa: si torna indietro, e quelle strisce si sottraggono.', {n: 24, v: [1, 3, -2, 2.5, -1, -1.5, 2]}]});

FIG.disco = {nome: 'Forza e accelerazione', h: 330, anim: 1, live: 1, st: {x: 0, v: 0, a: 0, tr: []},
  c: [['F', 'Forza', -20, 20, .5, 6, v => it(v, 1) + ' newton'], ['M', 'Massa', 1, 10, .1, 2, v => it(v, 1) + ' kg']], b: [['z', 'Ferma il disco']],
  B(s) { s.x = 0; s.v = 0; s.F = 0; s.tr = []; },
  dice: 'Trascina sul ghiaccio a destra o a sinistra del disco: scegli la forza.',
  d(g, w, h, s, t) {
    const dt = passo(s, t); if (!still || s.F) { s.v += s.F / s.M * dt; s.x += s.v * dt; } s.tr.push(s.v); if (s.tr.length > 240) s.tr.shift();
    if (Math.abs(s.v) > 40) { s.v = 40 * Math.sign(s.v); }
    const y = 130, G = g.createLinearGradient(0, 60, 0, 190); G.addColorStop(0, '#2b4a63'); G.addColorStop(1, '#12222f'); g.fillStyle = G; g.fillRect(0, 70, w, 110);
    const z = 26, off = ((s.x * z) % 80 + 80) % 80; for (let x = -off; x < w + 80; x += 80) { Ln(g, [[x, 70], [x - 34, 180]], '#5f8ba844', 1.5); }
    T(g, 'il ghiaccio scorre sotto il disco: la camera lo segue', 14, 60, K.dim, 'left', 13);
    const r = 14 + 3.2 * s.M ** .6 * 2, cx = w / 2; g.save(); g.translate(cx, y + r * .45); g.scale(1, .38); Dot(g, 0, 0, r + 4, '#0007'); g.restore();
    g.fillStyle = '#3b2f45'; g.beginPath(); g.ellipse(cx, y + 8, r, r * .42, 0, 0, 7); g.fill(); g.fillStyle = '#c9bfd2'; g.beginPath(); g.ellipse(cx, y, r, r * .42, 0, 0, 7); g.fill();
    Arr(g, cx, y, cx + s.F * w / 60, y, K.hot, 5); if (s.F) T(g, 'forza', cx + s.F * w / 60, y - 12, K.hot, 'center'); Arr(g, cx, y + 38, cx + clamp(s.v * w / 60, -w * .46, w * .46), y + 38, K.ac, 5); if (Math.abs(s.v) > 1) T(g, 'velocità', cx + clamp(s.v * w / 60, -w * .4, w * .4), y + 60 - 4, K.ac, 'center');
    const mv = Math.max(12, ...s.tr.map(Math.abs)) * 1.1, a = Graf(g, [14, 205, w - 28, h - 222], [0, 240], [-mv, mv]); a.assi('', 'la velocità negli ultimi secondi'); Ln(g, s.tr.map((v, i) => a.P(i, v)), K.ac, 2.5);
  },
  m(s, x, y, w) { s.F = clamp(Math.round((x - w / 2) / w * 60 * 2) / 2, -20, 20); return true; },
  o(s) { return `Accelerazione = forza / massa = ${it(s.F, 1)} / ${it(s.M, 1)} = <b>${it(s.F / s.M, 2)} m/s²</b>. Velocità ora: <b>${it(s.v, 1)} m/s</b>.${Math.abs(s.v) >= 40 ? ' Qui la fermo io: la pista è finita.' : ''}`; },
  g: [['Una forza costante. La velocità cresce in linea retta.', {F: 6, M: 2}], ['Togli la forza: il disco non si ferma, continua uguale.', {F: 0}], ['Ora spingi al contrario: rallenta, si ferma e torna indietro.', {F: -10}], ['Stessa forza, massa grande: cambia molto più lentamente.', {F: -10, M: 10}]],
  sf: [['Fai in modo che l\'accelerazione valga esattamente 2, con una massa di almeno 4 kg.', s => s.M >= 4 && vic(s.F / s.M, 2, .02), 'Forza doppia della massa: 8 newton per 4 kg, 10 per 5.'], ['Fai scorrere il disco senza nessuna forza.', s => s.F === 0 && Math.abs(s.v) > 2, 'Per muoversi non serve una forza. Serve per cambiare movimento.']]};
L({id: 'newton', parte: 'zero', solo: 'sem', t: 'Forza, massa, accelerazione', f: 'disco',
  lega: 'Sappiamo descrivere un movimento. Ma perché un corpo si muove proprio così?',
  sem: R`<p>Un disco sul ghiaccio, senza attrito. Se nessuno lo tocca, continua dritto alla stessa velocità, per sempre. Non serve una spinta per muoversi: serve una spinta per <b>cambiare</b> movimento.</p>
<p>Nel 1687 Newton lo scrisse in una riga:</p>$$F=m\,\ddot x$$
<ul><li>$F$ è la <b>forza</b>, quanto si spinge o si tira. Si misura in newton.</li><li>$m$ è la <b>massa</b>, quanto il corpo resiste al cambiamento. Si misura in chilogrammi.</li><li>$\ddot x$ è l'accelerazione, quanto in fretta cambia la velocità.</li></ul>
<p>Con 6 newton su 2 chili la velocità aumenta di 3 metri al secondo ogni secondo. Con 6 newton su 6 chili, solo di 1.</p>
<h3>Che cosa manca</h3>
<p>Questa legge funziona benissimo per un disco. Ma prova con un pendolo, o con un braccio fatto di tre pezzi articolati: su ogni pezzo agiscono fili e perni che tirano, e ogni tiro va scritto e poi eliminato dai conti. Un secolo dopo Newton, <b>Lagrange</b> trova un modo per non doverli scrivere affatto. Questo corso racconta come.</p>`,
  q: ['Metti la forza a zero mentre il disco si muove verso destra. Che cosa fa?', ['Rallenta e si ferma', 'Continua alla stessa velocità', 'Si ferma di colpo'], 1, 'Sul ghiaccio senza attrito niente cambia la sua velocità. Il grafico in basso diventa una linea piatta.', {F: 0}]});

const colle = x => .5 + .22 * x * x * x * x / 4 - .55 * x * x / 2 + .12 * x, dcolle = x => .22 * x ** 3 - .55 * x + .12;
FIG.valle = {nome: 'La pallina e l\'energia', h: 400, anim: 1, live: 1, st: {x: -2.5, v: 0, pr: false},
  c: [['M', 'Massa', .5, 4, .1, 1, v => it(v, 1) + ' kg']], dice: 'Prendi la pallina e lasciala da un altro punto.',
  q: (w, h) => [[16, 24, w - 32, h * .52], [-2.9, 2.9], [-.7, 1.95]],
  d(g, w, h, s, t) {
    let dt = passo(s, t) * 1.6; if (!s.pr) for (let i = 0; i < 8; i++) { s.v -= 4 * dcolle(s.x) * dt / 8; s.x += s.v * dt / 8; }
    const a = Graf(g, ...this.q(w, h)), P = []; for (let i = 0; i <= 160; i++) { const x = -2.9 + 5.8 * i / 160; P.push(a.P(x, colle(x))); }
    const G = g.createLinearGradient(0, 20, 0, h * .6); G.addColorStop(0, '#6b3a52'); G.addColorStop(1, '#23121f'); Pol(g, [...P, [w - 16, h * .6], [16, h * .6]], G); Ln(g, P, '#ffb8c9', 2.5);
    const E = colle(s.x) + s.v * s.v / 8, y = a.Y(E); Ln(g, [[16, y], [w - 16, y]], K.oro, 1.5, [6, 6]); T(g, 'fin qui può salire', w / 2, y - 26, K.oro, 'center', 13);
    const [X, Y] = a.P(s.x, colle(s.x)); if (g._pr) g._pr.push([X, Y - 12]); Palla(g, X, Y - 12, 12, K.ac);
    const B = [['movimento T', s.v * s.v / 8, K.hot], ['altezza V', colle(s.x) + .15, K.ac], ['totale T + V', E + .15, K.oro]], y0 = h * .68, L0 = w > 460 ? 120 : 98; B.forEach(([n, v, c], i) => { const yy = y0 + i * 40; T(g, n, 16, yy + 17, c, 'left', 14); g.fillStyle = '#ffffff12'; g.fillRect(L0 + 16, yy, w - L0 - 32, 24); g.fillStyle = c; g.fillRect(L0 + 16, yy, (w - L0 - 32) * clamp(v / 1.65, 0, 1), 24); });
  },
  m(s, x, y, w, h, f) { const [q, r] = this.q(w, h); s.pr = true; s.v = 0; s.x = clamp(r[0] + (x - q[0]) / q[2] * 5.8, -2.6, 2.6); return true; }, lascia(s) { s.pr = false; },
  o(s) { const T_ = s.v * s.v / 8, V = colle(s.x) + .15; return `T = <b>${it(T_ * s.M * 10, 1)} J</b>, V = <b>${it(V * s.M * 10, 1)} J</b>, somma <b>${it((T_ + V) * s.M * 10, 1)} J</b>. V è contata da una quota poco sotto il fondovalle.`; },
  g: [['La pallina scende: l\'altezza si trasforma in movimento e viceversa.', {x: -2.5, v: 0}], ['Partendo più in basso non riesce a superare la gobba.', {x: -2, v: 0}], ['Con più massa le due energie crescono insieme e il moto resta identico.', {M: 4, x: -2.5, v: 0}]],
  sf: [['Lascia la pallina in modo che resti intrappolata nella valle di destra.', s => !s.pr && s.x > .3 && colle(s.x) + s.v * s.v / 8 < colle(.22), 'La sua energia totale è più bassa della gobba in mezzo: non può passare.']]};
L({id: 'energia', parte: 'zero', solo: 'sem', t: 'Le due energie', f: 'valle',
  lega: 'La forza dice come cambia il movimento istante per istante. C\'è un conto che invece non cambia mai.',
  sem: R`<p>Lascia una pallina su una collina senza attrito. Scendendo perde altezza e guadagna velocità; risalendo, il contrario. C'è una somma che resta sempre uguale.</p>
<ul><li>L'<b>energia cinetica</b>, quella del movimento: $T=\tfrac12 m v^2$. Con 2 chili a 3 metri al secondo fa $\tfrac12\cdot2\cdot9=9$ joule.</li><li>L'<b>energia potenziale</b>, quella della posizione: $V=mgh$, dove $h$ è l'altezza e $g=9{,}8$ è la forza di gravità su ogni chilo. Due chili a un metro d'altezza fanno 19,6 joule.</li></ul>
<p>La somma $E=T+V$ si conserva. La linea gialla tratteggiata è il livello $E$: la pallina non può salire più su.</p>
<h3>La forza è la pendenza</h3>
<p>Dove la collina è ripida la pallina accelera molto, dove è piatta non accelera. La forza è la pendenza di $V$, con il segno meno, perché spinge <b>verso il basso</b>:</p>$$F=-\frac{dV}{dx}$$
<p>Basta quindi conoscere $V$ per sapere tutte le forze. È il primo indizio che si può fare meccanica senza frecce, usando solo numeri come $T$ e $V$.</p>
<h3>Una sorpresa in arrivo</h3>
<p>Viene naturale pensare che conti la somma $T+V$. Invece, per sapere <b>quale strada</b> prenderà un corpo, conterà la <b>differenza</b> $T-V$.</p>`,
  q: ['Guarda le tre barre mentre la pallina passa nel punto più basso della valle. Quale è la più corta?', ['Quella di V', 'Quella del totale', 'Quella di T'], 0, 'In fondo l\'altezza è minima e il movimento massimo. Il totale non si è mosso.', {x: -2.5, v: 0}]});

// ============================================================ LE COORDINATE
FIG.gradi = {nome: 'Quanti numeri servono?', h: 400,
  s: [['k', [['perla', 'Perla su un filo'], ['pend', 'Pendolo'], ['asta', 'Asta sul tavolo'], ['doppio', 'Pendolo doppio']]]],
  c: [['a', 'Primo numero, q₁', 0, 1, .005, .3, (v, s) => FIG.gradi.et(s, 0)], ['b', 'Secondo numero, q₂', 0, 1, .005, .6, (v, s) => FIG.gradi.et(s, 1)], ['e', 'Terzo numero, q₃', 0, 1, .005, .35, (v, s) => FIG.gradi.et(s, 2)]],
  dice: 'Trascina un punto bianco: gli altri seguono come permettono i vincoli.',
  N: {perla: [1, 2, 1, ['lunghezza lungo il filo']], pend: [1, 2, 1, ['angolo']], asta: [3, 4, 1, ['x del centro', 'y del centro', 'inclinazione']], doppio: [2, 4, 2, ['primo angolo', 'secondo angolo']]},
  et(s, i) { const n = this.N[s.k]; return i >= n[0] ? 'non serve' : n[3][i] + ': ' + it([s.a, s.b, s.e][i] * (/angolo|incl/.test(n[3][i]) ? 360 : 10), 0) + (/angolo|incl/.test(n[3][i]) ? '°' : ''); },
  filo: (u, w, h) => [w * (.08 + .84 * u), h * (.5 - .26 * Math.sin(u * 7.2) + .10 * Math.cos(u * 13))],
  pt(s, w, h) {
    const S = Math.min(w, h), A = (u, r, o) => [o[0] + r * Math.sin(u * 2 * PI), o[1] + r * Math.cos(u * 2 * PI)];
    if (s.k === 'perla') return [this.filo(s.a, w, h)];
    if (s.k === 'pend') return [A(s.a, S * .36, [w / 2, h * .5])];
    if (s.k === 'asta') { const c = [w * (.2 + .6 * s.a), h * (.25 + .5 * s.b)], r = S * .2, q = s.e * 2 * PI; return [[c[0] - r * Math.cos(q), c[1] - r * Math.sin(q)], [c[0] + r * Math.cos(q), c[1] + r * Math.sin(q)]]; }
    const p = A(s.a, S * .22, [w / 2, h * .5]); return [p, A(s.b, S * .22, p)];
  },
  d(g, w, h, s) {
    const P = this.pt(s, w, h), O = [w / 2, h * .5];
    if (s.k === 'perla') Ln(g, Array.from({length: 121}, (_, i) => this.filo(i / 120, w, h)), '#c98a6a', 4);
    if (s.k === 'pend' || s.k === 'doppio') { g.beginPath(); g.arc(...O, Math.min(w, h) * (s.k === 'pend' ? .36 : .22), 0, 7); g.strokeStyle = K.line; g.lineWidth = 1.5; g.stroke(); Ln(g, [O, P[0]], K.dim, 3); Dot(g, ...O, 5, K.dim); }
    if (s.k === 'doppio') { g.beginPath(); g.arc(...P[0], Math.min(w, h) * .22, 0, 7); g.strokeStyle = K.line; g.stroke(); Ln(g, P, K.dim, 3); }
    if (s.k === 'asta') { Ln(g, P, '#c98a6a', 10); Dot(g, (P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2, 4, K.ink); }
    P.forEach((p, i) => { Presa(g, ...p, '#fff', 9); T(g, `(${it((p[0] - w / 2) / 40, 1)}; ${it((h / 2 - p[1]) / 40, 1)})`, clamp(p[0], 44, w - 44), p[1] + (p[1] > h * .8 ? -24 : 34), K.dim, 'center', 13); });
  },
  m(s, x, y, w, h, f) {
    const P = this.pt(s, w, h); if (f === 0) { s.i = 0; P.forEach((p, i) => { if (Math.hypot(p[0] - x, p[1] - y) < Math.hypot(P[s.i][0] - x, P[s.i][1] - y)) s.i = i; }); s.f0 = [x, y]; }
    const an = o => { const v = Math.atan2(x - o[0], y - o[1]) / 2 / PI; return (v + 1) % 1; };
    if (s.k === 'perla') { let b = 1e9; for (let i = 0; i <= 200; i++) { const q = this.filo(i / 200, w, h), D = Math.hypot(q[0] - x, q[1] - y); if (D < b) { b = D; s.a = i / 200; } } }
    else if (s.k === 'pend') s.a = an([w / 2, h * .5]);
    else if (s.k === 'doppio') { if (s.i === 0) s.a = an([w / 2, h * .5]); else s.b = an(P[0]); }
    else { const o = P[1 - s.i], q = Math.atan2(y - o[1], x - o[0]) + (s.i ? 0 : PI), r = Math.min(w, h) * .2; const sg = s.i ? 1 : -1, c = [x - sg * r * Math.cos(q), y - sg * r * Math.sin(q)]; s.e = ((q / 2 / PI) % 1 + 1) % 1; s.a = clamp((c[0] / w - .2) / .6, 0, 1); s.b = clamp((c[1] / h - .25) / .5, 0, 1); }
    return true;
  },
  o(s) { const [n, x, v] = this.N[s.k]; return `Coordinate del foglio: <b>${x}</b>. Vincoli: <b>${v}</b>. Numeri che servono davvero: ${x} − ${v} = <b>${n}</b> ${n === 1 ? 'grado' : 'gradi'} di libertà. ${n < 3 ? `${3 - n > 1 ? 'I cursori' : 'Il cursore'} in più non fa${3 - n > 1 ? 'nno' : ''} niente: è informazione inutile.` : 'Servono tutti e tre.'}`; },
  g: [['Una perla infilata: basta dire quanto filo ha percorso.', {k: 'perla', a: .3}], ['Un pendolo: due coordinate sul foglio, ma basta l\'angolo.', {k: 'pend', a: .12}], ['Due angoli bastano per due pendoli in fila.', {k: 'doppio', a: .1, b: .2}], ['Un\'asta sul tavolo: dove sta il centro e come è girata.', {k: 'asta', a: .5, b: .5, e: .1}]],
  sf: [['Metti il pendolo doppio dritto verso l\'alto, tutti e due i pezzi.', s => s.k === 'doppio' && vic(s.a, .5, .02) && vic(s.b, .5, .02), 'Due numeri, 180° e 180°, e la posizione è completa.']]};
L({id: 'libere', parte: 'coordinate', t: 'Quanti numeri servono?', tc: 'Coordinate generalizzate', f: 'gradi',
  lega: 'Prima di chiedersi come si muove un sistema, bisogna saper dire dove sta. Con meno numeri possibile.',
  sem: R`<p>Per dire dove sta un punto su un foglio servono due numeri. Ma se il punto è una perla infilata in un filo di ferro ne basta uno: quanto filo ha percorso. Il filo ha tolto una possibilità.</p>
<p>Un pendolo è lo stesso. Sul foglio ha due coordinate, ma il bastone le obbliga a stare su un cerchio. Basta <b>l'angolo</b>.</p>
<p>Il numero minimo di numeri che servono si chiama numero di <b>gradi di libertà</b>. Ciò che toglie libertà si chiama <b>vincolo</b>.</p>
<h3>Le coordinate giuste</h3>
<p>Quei numeri si scelgono come fa comodo: angoli, lunghezze, qualunque cosa. Si indicano con la lettera $q$: $q_1$, $q_2$ e così via. E la loro velocità, con il puntino, $\dot q_1$, $\dot q_2$.</p>
<p>Si chiamano <b>coordinate generalizzate</b>. «Generalizzate» vuol dire solo che non devono per forza essere metri su un foglio.</p>
<p>Un'idea in più: se segni tutti i valori possibili di $q_1$ e $q_2$ ottieni uno spazio, lo <b>spazio delle configurazioni</b>. Per il pendolo doppio sono due angoli, e due angoli insieme formano la superficie di una ciambella. Tutto il pendolo, in ogni istante, è <b>un solo punto</b> su quella ciambella.</p>`,
  com: R`<p>Un sistema di $N$ punti materiali nello spazio ha $3N$ coordinate cartesiane. Un <b>vincolo olonomo</b> è una relazione fra le coordinate, eventualmente dipendente dal tempo:</p>
$$f_\alpha(\vec r_1,\dots,\vec r_N,t)=0,\qquad \alpha=1,\dots,k$$
<p>Se i $k$ vincoli sono indipendenti restano $n=3N-k$ <b>gradi di libertà</b>, e le posizioni si possono scrivere con $n$ coordinate generalizzate, scelte liberamente:</p>
$$\vec r_i=\vec r_i(q^1,\dots,q^n,t)$$
<p>L'insieme delle configurazioni è una varietà $Q$ di dimensione $n$. Per il pendolo piano è la circonferenza $S^1$, per il pendolo doppio il toro $T^2=S^1\times S^1$, per un corpo rigido con un punto fisso il gruppo delle rotazioni $SO(3)$. Lo stato completo $(q,\dot q)$ è un punto del fibrato tangente $TQ$.</p>
<h3>Le velocità</h3>
<p>Derivando rispetto al tempo:</p>$$\dot{\vec r}_i=\sum_j\frac{\partial\vec r_i}{\partial q^j}\,\dot q^j+\frac{\partial\vec r_i}{\partial t}$$
<p>Da qui due identità che useremo subito, e che si leggono direttamente dalla formula:</p>
$$\frac{\partial\dot{\vec r}_i}{\partial\dot q^j}=\frac{\partial\vec r_i}{\partial q^j},\qquad \frac{d}{dt}\frac{\partial\vec r_i}{\partial q^j}=\frac{\partial\dot{\vec r}_i}{\partial q^j}$$
<div class="uni"><h3>L'energia cinetica è una metrica</h3><p>Se i vincoli non dipendono dal tempo, sostituendo le velocità si ottiene una forma quadratica:</p>$$T=\frac12\sum_{jk}a_{jk}(q)\,\dot q^j\dot q^k,\qquad a_{jk}=\sum_i m_i\,\frac{\partial\vec r_i}{\partial q^j}\cdot\frac{\partial\vec r_i}{\partial q^k}$$<p>La matrice $a_{jk}$ è simmetrica e definita positiva se le masse sono positive. È una <b>metrica</b> su $Q$, nello stesso senso della relatività: senza forze, il sistema percorre le geodetiche di $a_{jk}$.</p></div>
<div class="conto"><h3>Non tutti i vincoli sono così</h3><p>Una ruota che rotola senza strisciare impone una relazione fra le velocità, $\dot x=R\dot\varphi\cos\theta$, che non si riesce a integrare in una relazione fra le sole coordinate. È un vincolo <b>anolonomo</b>: le posizioni raggiungibili restano tutte, ma non ci si può andare in qualunque modo. Per questo si riesce a parcheggiare, ma solo facendo manovra.</p></div>`,
  q: ['Nella figura scegli il pendolo doppio. Quanti cursori lo muovono davvero?', ['Uno', 'Due', 'Tre'], 1, 'Quattro coordinate sul foglio meno due bastoni rigidi: restano due angoli.', {k: 'doppio', a: .1, b: .2}]});

FIG.vincoli = {nome: 'Vincolo e lavoro', h: 420,
  c: [['a', 'Angolo del filo', -80, 80, 1, 40, v => it(v, 0) + '°'], ['e', 'Spostamento di prova δ', -1, 1, .01, .5, v => it(v, 2)], ['f', 'Fuori dal vincolo', 0, 1, .01, 0, v => v < .01 ? 'no, resta sul cerchio' : it(v * 100, 0) + '%']],
  dice: 'Trascina la palla lungo il cerchio.',
  d(g, w, h, s) {
    const O = [w / 2, 46], l = Math.min(h * .58, w * .42), a = s.a * PI / 180, P = [O[0] + l * Math.sin(a), O[1] + l * Math.cos(a)], tg = [Math.cos(a), -Math.sin(a)], rd = [Math.sin(a), Math.cos(a)], D = 74 * s.e, dv = [D * (tg[0] * (1 - s.f) + rd[0] * s.f), D * (tg[1] * (1 - s.f) + rd[1] * s.f)];
    g.beginPath(); g.arc(...O, l, .12, PI - .12); g.strokeStyle = K.line; g.lineWidth = 2; g.setLineDash([5, 6]); g.stroke(); g.setLineDash([]); Ln(g, [O, P], K.ink, 2.5); Dot(g, ...O, 5, K.dim); Ln(g, [[O[0], O[1]], [O[0], O[1] + l]], K.line, 1);
    const N = 92; Arr(g, ...P, P[0], P[1] + N, K.ac, 4); T(g, 'peso', P[0] + 9, P[1] + N, K.ac); const te = N * Math.cos(a); Arr(g, ...P, P[0] - rd[0] * te, P[1] - rd[1] * te, K.viola, 4); T(g, 'tiro del filo', P[0] - rd[0] * te + (a > 0 ? -10 : 10), P[1] - rd[1] * te + 4, K.viola, a > 0 ? 'right' : 'left');
    if (Math.abs(D) > 3) { Arr(g, ...P, P[0] + dv[0], P[1] + dv[1], K.oro, 5); T(g, 'δ', P[0] + dv[0] * 1.2, P[1] + dv[1] * 1.2, K.oro, 'center', 18); }
    if (g._pr) g._pr.push(P); Palla(g, ...P, 15, K.hot);
  },
  lav(s) { const a = s.a * PI / 180, D = s.e; return {p: D * (s.f * Math.cos(a) - (1 - s.f) * Math.sin(a)), t: -D * s.f * Math.cos(a)}; },
  m(s, x, y, w) { s.a = clamp(Math.round(Math.atan2(x - w / 2, y - 46) * 180 / PI), -80, 80); return true; },
  o(s) { const W = this.lav(s); return `Lavoro del tiro del filo: <b>${it(W.t * 100, 1)}</b>. Lavoro del peso: <b>${it(W.p * 100, 1)}</b>. ${s.f < .01 ? 'Lungo il cerchio il filo non lavora mai: è perpendicolare allo spostamento.' : 'Se esci dal cerchio il filo entra nel conto. Ma il filo non lo permette.'}`; },
  g: [['Il filo tira verso il perno. Lo spostamento permesso è lungo il cerchio: i due sono ad angolo retto.', {a: 40, e: .5, f: 0}], ['Cambia angolo: l\'angolo retto resta.', {a: -60}], ['Prova a uscire dal cerchio: ora il filo lavora. È un movimento che il vincolo vieta.', {a: 40, f: 1}], ['Verticale: nemmeno il peso lavora. È la posizione di equilibrio.', {a: 0, f: 0}]],
  sf: [['Restando sul cerchio, trova la posizione in cui nemmeno il peso compie lavoro.', s => s.f < .01 && s.a === 0 && Math.abs(s.e) > .1, 'È l\'equilibrio: nessuna forza lavora in nessuno spostamento permesso.']]};
L({id: 'vincoli', parte: 'coordinate', t: 'Le forze che non lavorano', tc: 'Lavori virtuali e principio di d\'Alembert', f: 'vincoli',
  lega: 'I vincoli tolgono libertà, ma lo fanno tirando e spingendo. Come liberarsi di quelle forze?',
  sem: R`<p>Il pendolo sta sul cerchio perché il filo lo tira. Quanto tira? Dipende dall'angolo e dalla velocità, ed è scomodo da calcolare. Ma guarda la figura: il filo tira <b>verso il perno</b>, e la palla può muoversi solo <b>lungo il cerchio</b>. Le due direzioni formano sempre un angolo retto.</p>
<p>In fisica il <b>lavoro</b> di una forza è quanto aiuta o frena uno spostamento. Se spingi un carrello in avanti, aiuti. Se spingi di traverso, non aiuti e non freni: lavoro zero. È quello che fa il filo.</p>
<p>Allora ecco il trucco, trovato da Johann Bernoulli e da d'Alembert nel Settecento: <b>guarda solo gli spostamenti permessi</b>. Nel conto le forze dei vincoli spariscono, e restano solo quelle che contano davvero, qui il peso.</p>
<h3>Uno spostamento di prova</h3>
<p>Lo spostamento giallo si indica con $\delta$, la lettera greca «delta». Non è un movimento che avviene. È una domanda: «se lo spostassi di un soffio, che cosa succederebbe?» Questa idea del <b>«e se lo spostassi?»</b> ci accompagnerà per tutto il corso.</p>
<p>Un esempio subito: se nessuno spostamento permesso fa lavorare le forze, il corpo è in equilibrio. Per il pendolo succede in basso. E in alto, in bilico.</p>`,
  com: R`<p>Uno <b>spostamento virtuale</b> $\delta\vec r_i$ è uno spostamento infinitesimo compatibile con i vincoli, a tempo fissato: $\delta\vec r_i=\sum_j\frac{\partial\vec r_i}{\partial q^j}\delta q^j$. I vincoli si dicono <b>ideali</b> se le loro reazioni $\vec R_i$ non compiono lavoro virtuale: $\sum_i\vec R_i\cdot\delta\vec r_i=0$.</p>
<p>Scrivendo Newton per ogni punto, $m_i\ddot{\vec r}_i=\vec F_i+\vec R_i$, moltiplicando per $\delta\vec r_i$ e sommando, le reazioni spariscono. È il <b>principio di d'Alembert</b>:</p>
$$\sum_i\left(\vec F_i-m_i\ddot{\vec r}_i\right)\cdot\delta\vec r_i=0$$
<div class="uni"><h3>Da d'Alembert a Lagrange, passo per passo</h3>
<p><b>1. Le forze.</b> Si raccolgono i $\delta q^j$ e si definisce la forza generalizzata $Q_j$:</p>$$\sum_i\vec F_i\cdot\delta\vec r_i=\sum_jQ_j\,\delta q^j,\qquad Q_j=\sum_i\vec F_i\cdot\frac{\partial\vec r_i}{\partial q^j}$$
<p><b>2. L'inerzia.</b> Si usa la regola del prodotto al contrario:</p>$$m_i\ddot{\vec r}_i\cdot\frac{\partial\vec r_i}{\partial q^j}=\frac d{dt}\left(m_i\dot{\vec r}_i\cdot\frac{\partial\vec r_i}{\partial q^j}\right)-m_i\dot{\vec r}_i\cdot\frac d{dt}\frac{\partial\vec r_i}{\partial q^j}$$
<p><b>3. Le due identità.</b> Con quelle della tappa precedente i due termini diventano derivate di $\tfrac12m_i\dot r_i^2$. Sommando su $i$:</p>$$\sum_im_i\ddot{\vec r}_i\cdot\frac{\partial\vec r_i}{\partial q^j}=\frac d{dt}\frac{\partial T}{\partial\dot q^j}-\frac{\partial T}{\partial q^j}$$
<p><b>4. I $\delta q^j$ sono indipendenti</b>, quindi ogni coefficiente è nullo:</p>$$\frac d{dt}\frac{\partial T}{\partial\dot q^j}-\frac{\partial T}{\partial q^j}=Q_j$$
<p><b>5. Se le forze hanno un potenziale</b>, $Q_j=-\partial V/\partial q^j$. Poiché $V$ non dipende dalle velocità, si può scrivere tutto con $L=T-V$.</p></div>
$$\frac d{dt}\frac{\partial L}{\partial\dot q^j}-\frac{\partial L}{\partial q^j}=0$$
<p>Sono le <b>equazioni di Lagrange</b>. Le reazioni vincolari non compaiono più. Ma perché proprio $T-V$? Qui è solo il risultato di un conto. Nella prossima parte la stessa equazione uscirà da un'idea molto più semplice, e il segno meno avrà un significato.</p>
<div class="conto"><h3>Conto svolto: il pendolo</h3><p>$\vec r=(\ell\sin\theta,-\ell\cos\theta)$, quindi $\partial\vec r/\partial\theta=(\ell\cos\theta,\ell\sin\theta)$. Con $\vec F=(0,-mg)$ si trova $Q_\theta=-mg\ell\sin\theta$. Il tiro del filo è diretto come $-\vec r$, e $\vec r\cdot\partial\vec r/\partial\theta=0$: nessun contributo.</p></div>`,
  q: ['La palla resta sul cerchio, a 40°. Quale freccia non compie lavoro, qualunque sia lo spostamento δ?', ['Il peso', 'Il tiro del filo', 'Nessuna delle due lavora'], 1, 'Il filo è sempre perpendicolare al cerchio. Il peso invece ha un pezzo lungo il cerchio e lavora.', {a: 40, e: .5, f: 0}]});
}
