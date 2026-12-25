// Da zero: carica, frecce, pendenze, flusso
'use strict';
{
// ============================================================ LA CARICA
FIG.strofina = {nome: 'Il palloncino e la lana', h: 400, anim: 1, live: 1, st: {x: .7, y: .3, n: 0, u: 0}, b: [['z', 'Tocca terra: ricomincia']],
  dice: 'Prendi il palloncino e strofinalo sulla lana, avanti e indietro. Poi allontanalo.',
  B(s) { s.n = 0; s.u = 0; s.x = .7; s.y = .3; },
  d(g, w, h, s) {
    const lx = w * .06, lw = w * .4, ly = h * .3, lh = h * .56, X = s.x * w, Y = s.y * h, R = Math.min(w * .15, 74);
    g.save(); g.beginPath(); g.roundRect(lx, ly, lw, lh, 14); g.fillStyle = '#5b3a2c'; g.fill(); g.clip(); for (let i = 0; i < 26; i++) for (let j = 0; j < 16; j++) { g.beginPath(); g.arc(lx + i * lw / 24, ly + j * lh / 15 + (i % 2) * 6, 7, .3, 2.8); g.strokeStyle = '#8a5b45'; g.lineWidth = 1.5; g.stroke(); } g.restore();
    T(g, 'lana', lx + 8, ly - 10, K.dim);
    const G = g.createRadialGradient(X - R * .3, Y - R * .4, 4, X, Y, R * 1.1); G.addColorStop(0, '#d9fff6'); G.addColorStop(.3, '#2fa796'); G.addColorStop(1, '#0a3a34'); Ln(g, [[X, Y + R], [X - 6, Y + R + 26], [X + 5, Y + R + 50]], '#7fb8ac', 1.5); Dot(g, X, Y, R, G); if (g._pr) g._pr.push([X, Y]);
    // 14 cariche più ferme per parte, gli elettroni si spostano
    const segno = (x, y, q) => { Dot(g, x, y, 7, q > 0 ? K.piu : K.meno); Ln(g, [[x - 3.5, y], [x + 3.5, y]], '#fff', 1.6); if (q > 0) Ln(g, [[x, y - 3.5], [x, y + 3.5]], '#fff', 1.6); };
    for (let i = 0; i < 14; i++) { const x = lx + lw * (.16 + .23 * (i % 4)), y = ly + lh * (.14 + .24 * (i >> 2)); segno(x, y, 1); if (i < 14 - s.n) segno(x + 12, y + 7, -1); }
    for (let i = 0; i < 14 + s.n; i++) { const r = R * .84 * Math.sqrt((i + .5) / 24), a = i * 2.4; if (i < 14) segno(X + r * Math.cos(a), Y + r * Math.sin(a), 1); const r2 = R * .84 * Math.sqrt((i + 1) / 25), b = i * 2.4 + 1.1; segno(X + r2 * Math.cos(b), Y + r2 * Math.sin(b), -1); }
    const d = X - R - lx - lw; if (s.n && d > 0) { const l = Math.min(d / 2 - 2, 12 + s.n * 7 * (60 / (60 + d)) ** 2); Arr(g, X - R, Y, X - R - l, Y, K.F, 4); Arr(g, lx + lw, Y > ly ? Y : ly + 20, lx + lw + l, Y > ly ? Y : ly + 20, K.F, 4); T(g, 'si attirano', (X - R + lx + lw) / 2, Y - 14, K.F, 'center', 13); }
  },
  m(s, x, y, w, h, f) { const X = clamp(x / w, .1, .88), Y = clamp(y / h, .2, .74); if (f && X < .52 && Y > .24) { s.u += Math.hypot(X - s.x, Y - s.y); while (s.u > .22 && s.n < 10) { s.u -= .22; s.n++; } } s.x = X; s.y = Y; return true; },
  o(s) { const n = s.n; return `Lana: 14 più e ${14 - n} meno, carica <b>${n ? '+' + n : 0}</b>. Palloncino: 14 più e ${14 + n} meno, carica <b>${n ? '−' + n : 0}</b>. Somma: <b>0</b>.${n === 10 ? ' Oltre non ne passano: quelli già arrivati respingono i nuovi.' : ''}`; },
  g: [['Ogni palla rossa è una carica più, ogni palla viola è un elettrone, cioè una carica meno. All\'inizio si pareggiano.', {n: 0, x: .7, y: .3}], ['Strofinando, qualche elettrone passa dalla lana al palloncino. I più restano dove sono.', {n: 6, x: .4, y: .5}], ['Ora sono carichi, uno al contrario dell\'altro, e si attirano. La somma è rimasta zero.', {n: 6, x: .74, y: .4}]],
  sf: [['Carica il palloncino con almeno 5 elettroni in più, poi allontanalo dalla lana.', s => s.n >= 5 && s.x > .68, 'Non hai creato carica: l\'hai spostata. Quello che manca da una parte c\'è in più dall\'altra.']]};
L({id: 'carica', parte: 'zero', solo: 'sem', t: 'La carica elettrica', f: 'strofina',
  lega: 'Tutto comincia da un gesto che hai già fatto: un palloncino strofinato su un maglione, che poi resta attaccato al muro.',
  sem: R`<p>La materia è fatta di atomi. Al centro di ogni atomo c'è un nucleo, attorno ci sono gli elettroni. Nucleo ed elettroni si tirano, e quella proprietà che li fa tirare si chiama {{carica|carica elettrica}}.</p>
<p>Di cariche ne esistono di due tipi. Per convenzione si chiamano <b>più</b> (quella dei nuclei) e <b>meno</b> (quella degli elettroni). Le regole sono due:</p>
<ul><li>cariche dello stesso segno si respingono;</li><li>cariche di segno opposto si attirano.</li></ul>
<p>Di solito in un oggetto i più e i meno sono esattamente tanti quanti: gli effetti si cancellano e non ci accorgiamo di nulla. Strofinando si strappano alcuni elettroni da una parte e si lasciano dall'altra. Il pareggio salta, e la forza si vede.</p>
<h3>Due fatti che non hanno eccezioni</h3>
<p><b>La carica non si crea e non si distrugge.</b> Si sposta soltanto. Nella figura il totale resta sempre zero. Alla fine del corso scopriremo che questa legge viene da una simmetria.</p>
<p><b>La carica è a pezzetti.</b> Quella di un elettrone è sempre la stessa, e non se n'è mai vista una libera più piccola. Si indica con la lettera $e$:</p>$$e=1{,}602\times10^{-19}\ \text{coulomb}$$
<p>Il <b>coulomb</b>, simbolo C, è l'unità di misura. È enorme rispetto a un elettrone: per farne uno ne servono più di sei miliardi di miliardi. Il tuo palloncino ne porta appena qualche miliardesimo.</p>
<p class="riga">$10^{-19}$ vuol dire: 1 diviso 1 seguito da 19 zeri. È un modo corto di scrivere numeri piccolissimi.</p>`,
  q: ['Nella figura passano 6 elettroni dalla lana al palloncino. Che carica ha la lana?', ['−6', '0', '+6'], 2, 'Ha perso 6 cariche meno, quindi 6 dei suoi più non sono più pareggiati. La carica positiva compare senza che si sia mosso nemmeno un più.', {n: 6, x: .74, y: .4}]});

// ============================================================ FRECCE
FIG.vettori = {nome: 'Le frecce', h: 400, st: {a: [2, .6], b: [.6, 1.8]}, s: [['k', [['s', 'Somma'], ['p', 'Quanto vanno d\'accordo'], ['c', 'L\'area fra le due']]]],
  dice: 'Trascina le due punte.',
  q: (w, h) => Piano(w / 2, h * .56, Math.min(w / 7, h / 5.4)),
  d(g, w, h, s) {
    const {P, z} = this.q(w, h), O = P(0, 0), [a, b] = [s.a, s.b]; for (let i = -8; i <= 8; i++) { Ln(g, [P(i, -4), P(i, 4)], i ? '#ffffff0d' : K.line, 1); Ln(g, [P(-8, i), P(8, i)], i ? '#ffffff0d' : K.line, 1); }
    if (s.k === 's') { const c = piuV(a, b); Ln(g, [P(...a), P(...c), P(...b)], K.dim, 1.5, [5, 5]); Arr(g, ...O, ...P(...c), K.oro, 5); T(g, 'a + b', P(...c)[0], P(...c)[1] - 12, K.oro, 'center', 15); }
    if (s.k === 'p') { const n = Math.hypot(...b) || 1, k = (a[0] * b[0] + a[1] * b[1]) / n, q = [b[0] / n * k, b[1] / n * k]; Ln(g, [P(...a), P(...q)], K.dim, 1.5, [4, 4]); Ln(g, [O, P(...q)], k > 0 ? K.oro : K.hot, 9); if (Math.abs(k) > .25) T(g, 'ombra di a su b', P(...q)[0], P(...q)[1] + 26, K.oro, 'center', 13); }
    if (s.k === 'c') { const v = a[0] * b[1] - a[1] * b[0]; Pol(g, [O, P(...a), P(...piuV(a, b)), P(...b)], v > 0 ? '#5fe0e655' : '#ff7a5955'); const [X, Y] = P(...piuV(a, b, 1).map(v => v / 2)); g.beginPath(); g.arc(X, Y, 11, 0, 7); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke(); if (v > 0) Dot(g, X, Y, 3.5, '#fff'); else { Ln(g, [[X - 7, Y - 7], [X + 7, Y + 7]], '#fff', 2); Ln(g, [[X - 7, Y + 7], [X + 7, Y - 7]], '#fff', 2); } }
    Arr(g, ...O, ...P(...a), K.E, 4); Arr(g, ...O, ...P(...b), K.B, 4); Presa(g, ...P(...a), K.E, 6); Presa(g, ...P(...b), K.B, 6); T(g, 'a', P(...a)[0] + 16, P(...a)[1] + 5, K.E, 'left', 17); T(g, 'b', P(...b)[0] + 16, P(...b)[1] + 5, K.B, 'left', 17);
  },
  m(s, x, y, w, h, f) { const p = this.q(w, h).inv(x, y).map(v => clamp(Math.round(v * 10) / 10, -3, 3)); if (!f) s.i = vicino([s.a, s.b], ...p) ? 'b' : 'a'; p[1] = clamp(p[1], -2.3, 2.5); s[s.i] = p; return true; },
  o(s) { const [a, b] = [s.a, s.b], c = (x, y) => `(${it(x, 1)} ; ${it(y, 1)})`, p = sca(a, b), v = a[0] * b[1] - a[1] * b[0], A = Math.acos(clamp(p / Math.hypot(...a) / Math.hypot(...b), -1, 1)) * 180 / PI; return s.k === 's' ? `a = ${c(...a)}, b = ${c(...b)}. Somma: <b>${c(...piuV(a, b))}</b>.` : s.k === 'p' ? `a · b = ${it(a[0], 1)} × ${it(b[0], 1)} + ${it(a[1], 1)} × ${it(b[1], 1)} = <b>${it(p, 2)}</b>. Angolo fra le due: ${it(A, 0)}°.` : `Area: <b>${it(Math.abs(v), 2)}</b>. Il prodotto vettoriale ${vic(v, 0, .005) ? 'è zero: le frecce sono allineate.' : v > 0 ? 'esce dal foglio, verso di te (il cerchio con il punto).' : 'entra nel foglio (il cerchio con la croce).'}`; },
  g: [['Per sommare due frecce si fanno un passo dopo l\'altro: prima a, poi b.', {k: 's', a: [2, .6], b: [.6, 1.8]}], ['Il prodotto scalare misura quanto due frecce puntano dalla stessa parte: qui poco.', {k: 'p', a: [2, .6], b: [.6, 1.8]}], ['Ad angolo retto è zero: l\'ombra sparisce.', {k: 'p', a: [2, -1], b: [1, 2]}], ['Il prodotto vettoriale misura l\'area, e punta fuori dal piano delle due frecce.', {k: 'c', a: [2, .4], b: [.4, 2]}]],
  sf: [['Scegli «Quanto vanno d\'accordo» e metti le due frecce ad angolo retto, tutte e due lunghe almeno 1.', s => s.k === 'p' && vic(sca(s.a, s.b), 0, .051) && Math.hypot(...s.a) > 1 && Math.hypot(...s.b) > 1, 'Prodotto scalare zero: nessuna delle due va nella direzione dell\'altra.'], ['Scegli «Somma» e ottieni zero, senza che le frecce siano nulle.', s => s.k === 's' && Math.hypot(...piuV(s.a, s.b)) < .15 && Math.hypot(...s.a) > 1, 'Due frecce uguali e opposte si cancellano. Succederà spesso con i campi.']]};
L({id: 'frecce', parte: 'zero', solo: 'sem', t: 'Fare i conti con le frecce', f: 'vettori',
  lega: 'La carica è un numero. La forza invece ha anche una direzione: per descriverla serve una freccia.',
  sem: R`<p>Una {{vettore|freccia}}, o <b>vettore</b>, dice due cose insieme: quanto e verso dove. Si scrive con una freccetta sopra la lettera: $\vec a$. La sua lunghezza si scrive senza freccetta, $a$.</p>
<p>In un foglio bastano due numeri per descriverla: quanto va a destra e quanto va in alto. Sono le sue <b>componenti</b>, $a_x$ e $a_y$. Nello spazio ne serve una terza, $a_z$.</p>
<h3>Sommare</h3><p>Se due forze tirano la stessa carica, l'effetto è quello della loro somma: si mette la seconda freccia in fondo alla prima. Con i numeri è ancora più facile: si sommano le componenti.</p>
<h3>Moltiplicare in due modi</h3>
<p>Il <b>prodotto scalare</b> $\vec a\cdot\vec b$ risponde alla domanda «quanto vanno d'accordo?». Dà un numero: grande se puntano dalla stessa parte, zero se sono ad angolo retto, negativo se si oppongono.</p>$$\vec a\cdot\vec b=a_xb_x+a_yb_y=a\,b\cos\theta$$
<p>$\theta$ (teta) è l'angolo fra le due frecce e $\cos\theta$ (coseno) è un numero che vale 1 a zero gradi e 0 a novanta.</p>
<p>Il <b>prodotto vettoriale</b> $\vec a\times\vec b$ dà una nuova freccia, ad angolo retto con entrambe, lunga quanto l'area che le due racchiudono. Serve per il magnetismo, che fa sempre le cose di traverso.</p>
<p class="riga">Per trovare il verso: indice della mano destra lungo $\vec a$, medio lungo $\vec b$. Il pollice indica $\vec a\times\vec b$. Se scambi le due frecce, il verso si rovescia.</p>`,
  q: ['Nella figura, con «Quanto vanno d\'accordo», giri a finché punta quasi all\'opposto di b. Il prodotto scalare è…', ['Zero', 'Positivo', 'Negativo'], 2, 'L\'ombra di a cade dalla parte opposta di b, e il suo numero ha il segno meno.', {k: 'p', a: [-1.5, -1.6], b: [.6, 1.8]}]});

// ============================================================ PENDENZE
const alt = (x, y) => 60 + 34 * Math.exp(-((x - 1.1) ** 2 + (y - .5) ** 2) / 1.3) - 30 * Math.exp(-((x + 1.2) ** 2 + (y + .4) ** 2) / 1.1) + 4 * x;
const grd = (x, y) => [(alt(x + .001, y) - alt(x - .001, y)) / .002, (alt(x, y + .001) - alt(x, y - .001)) / .002];
let mappaT = null; const colT = u => { const c = [[20, 40, 110], [20, 120, 130], [90, 170, 110], [240, 190, 90], [255, 110, 60]], x = clamp(u, 0, .999) * 4, i = Math.floor(x), f = x - i; return c[i].map((v, k) => v + (c[i + 1][k] - v) * f); };
FIG.pendii = {nome: 'La mappa e le sue pendenze', h: 440, st: {x: .2, y: 1}, dice: 'Trascina il punto sulla mappa della temperatura.',
  q: (w, h) => Piano(w / 2, h / 2, Math.min(w / 6, h / 4)),
  d(g, w, h, s) {
    const {P, z} = this.q(w, h); if (!mappaT) { mappaT = document.createElement('canvas'); mappaT.width = 240; mappaT.height = 160; const c = mappaT.getContext('2d'), D = c.createImageData(240, 160); for (let j = 0; j < 160; j++) for (let i = 0; i < 240; i++) { const v = alt(-3 + i / 40, 2 - j / 40), l = Math.abs(((v / 5) % 1 + 1) % 1 - .5) > .46 ? .62 : 1; D.data.set([...colT((v - 25) / 75).map(q => q * l * .85), 255], (j * 240 + i) * 4); } c.putImageData(D, 0, 0); }
    g.imageSmoothingEnabled = true; g.drawImage(mappaT, ...P(-3, 2), 6 * z, 4 * z);
    const [X, Y] = P(s.x, s.y), G = grd(s.x, s.y), k = 2.2; Arr(g, X, Y, X + G[0] * k, Y, '#fff', 2.5); Arr(g, X, Y, X, Y - G[1] * k, '#fff', 2.5); Ln(g, [[X + G[0] * k, Y], [X + G[0] * k, Y - G[1] * k], [X, Y - G[1] * k]], '#ffffff88', 1, [4, 4]); Arr(g, X, Y, X + G[0] * k, Y - G[1] * k, '#04100f', 8); Arr(g, X, Y, X + G[0] * k, Y - G[1] * k, K.oro, 4.5); Presa(g, X, Y);
    T(g, 'freddo', ...P(-1.2, -.45), '#fff', 'center'); T(g, 'caldo', ...P(1.1, .42), '#1b0d05', 'center');
  },
  m(s, x, y, w, h) { const p = this.q(w, h).inv(x, y); s.x = clamp(p[0], -2.8, 2.8); s.y = clamp(p[1], -1.8, 1.8); return true; },
  o(s) { const G = grd(s.x, s.y), f = v => (v > 0 ? '+' : '') + it(v, 1); return `Temperatura <b>${it(alt(s.x, s.y), 1)}°</b>. Andando a destra cambia di <b>${f(G[0])}</b> gradi al metro, andando in alto di <b>${f(G[1])}</b>. Pendenza più ripida: <b>${it(Math.hypot(...G), 1)}</b>, nel verso della freccia gialla.`; },
  g: [['Ogni colore è una temperatura. Le righe scure uniscono i punti con la stessa temperatura.', {x: .2, y: 1}], ['Le frecce bianche sono le due pendenze: verso destra e verso l\'alto. Quella gialla le mette insieme.', {x: -.1, y: .2}], ['In cima alla zona calda è tutto piatto: le frecce spariscono.', {x: 1.177, y: .5}]],
  sf: [['Trova un punto in cui il gradiente è quasi zero (meno di 1 grado al metro).', s => Math.hypot(...grd(s.x, s.y)) < 1, 'È un massimo, un minimo oppure un punto lontano da tutto: lì la temperatura non cambia in nessuna direzione.']]};
L({id: 'pendenze', parte: 'zero', solo: 'sem', t: 'Pendenze: la derivata e il nabla', f: 'pendii',
  lega: 'Sappiamo usare le frecce. Ora serve dire quanto in fretta cambia una cosa quando ci si sposta.',
  sem: R`<p>La {{derivata}} dice quanto in fretta cambia qualcosa. Se in un metro la temperatura sale di 3 gradi, la derivata è 3 gradi al metro. Se il cambiamento non è regolare, si guarda un tratto cortissimo.</p>
<p>In una stanza, però, puoi muoverti in più direzioni. Allora ci sono più derivate, una per direzione. Per distinguerle si usa una d tonda, $\partial$:</p>
<ul><li>$\dfrac{\partial T}{\partial x}$: quanto cambia $T$ se ti sposti solo verso destra;</li><li>$\dfrac{\partial T}{\partial y}$: quanto cambia se ti sposti solo verso l'alto;</li><li>$\dfrac{\partial T}{\partial t}$: quanto cambia se stai fermo e passa il tempo.</li></ul>
<h3>Il gradiente</h3><p>Metti le pendenze una accanto all'altra e ottieni una freccia. Si chiama <b>gradiente</b> e punta sempre nella direzione in cui si sale più in fretta. Guarda la figura: attraversa le righe scure ad angolo retto.</p>$$\nabla T=\left(\frac{\partial T}{\partial x},\ \frac{\partial T}{\partial y},\ \frac{\partial T}{\partial z}\right)$$
<p>Il triangolo rovesciato si chiama {{nabla}}. Non è un numero: è un ordine, «calcola le pendenze». Tutte le leggi di questo corso si scrivono con lui.</p>
<h3>L'operazione contraria: sommare</h3><p>Il simbolo $\int$ è una S allungata e vuol dire {{integrale|somma di tantissimi pezzettini}}. Se il cerchietto lo chiude, $\oint$, si somma lungo un giro completo o su una superficie chiusa, come la buccia di un'arancia.</p>
<p class="riga">Se vuoi più esercizio su derivate e integrali, le prime tappe di <a href="../meccanica/index.html" target="_blank" rel="noopener">Meccanica analitica 1:1</a> li costruiscono da capo.</p>`,
  q: ['Metti il punto fra la zona fredda e quella calda. Dove punta la freccia gialla?', ['Verso il freddo', 'Verso il caldo', 'Lungo le righe scure'], 1, 'Il gradiente va sempre in salita, verso i valori più alti. Il calore invece scorre al contrario, dal caldo al freddo: per questo in molte leggi compare un segno meno davanti al gradiente.', {x: 0, y: .05}]});

// ============================================================ IL FLUSSO
FIG.rete = {nome: 'La rete nel fiume', h: 380, anim: 1, st: {p: Array.from({length: 130}, () => [Math.random(), Math.random(), 0])},
  c: [['a', 'Inclinazione della rete', 0, 180, 1, 0, v => it(v, 0) + '°'], ['l', 'Larghezza della rete', .4, 2, .05, 1.4, v => it(v, 2) + ' m'], ['v', 'Velocità dell\'acqua', .2, 3, .1, 1, v => it(v, 1) + ' m/s']], dice: 'Trascina attorno alla rete per girarla.',
  f: s => s.v * s.l * Math.cos(s.a * PI / 180),
  d(g, w, h, s, t) {
    const dt = passo(s, t), z = h / 2.6, cx = w / 2, cy = h / 2, q = s.a * PI / 180, u = [-Math.sin(q), -Math.cos(q)], n = [Math.cos(q), -Math.sin(q)], l = s.l * z / 2, W = w / z; const G = g.createLinearGradient(0, 0, 0, h); G.addColorStop(0, '#0b3a48'); G.addColorStop(1, '#062029'); g.fillStyle = G; g.fillRect(0, 0, w, h);
    for (const p of s.p) { const x0 = p[0] * w, y = p[1] * h; p[0] += s.v * dt / W * .7; const x1 = p[0] * w, a = (x0 - cx) * n[0] + (y - cy) * n[1], b = (x1 - cx) * n[0] + (y - cy) * n[1]; if (a * b < 0 && Math.abs((x1 - cx) * u[0] + (y - cy) * u[1]) < l) p[2] = b > 0 ? 1 : -1; if (p[0] > 1) { p[0] = 0; p[1] = Math.random(); p[2] = 0; } const c = p[2] > 0 ? K.oro : p[2] < 0 ? K.hot : '#8fd6e6'; Ln(g, [[x1 - 8 - 6 * s.v, y], [x1, y]], c + '77', 2); Dot(g, x1, y, p[2] ? 4 : 3, c); }
    const A = [cx + u[0] * l, cy + u[1] * l], B = [cx - u[0] * l, cy - u[1] * l]; for (let i = 0; i < 18; i++) { const k = (i + .5) / 18; Dot(g, A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, 2.4, '#fff'); } Ln(g, [A, B], '#fff', 2); Dot(g, ...A, 5, '#fff'); Dot(g, ...B, 5, '#fff'); Arr(g, cx, cy, cx + n[0] * 58, cy + n[1] * 58, K.viola, 4); T(g, 'n', cx + n[0] * 74, cy + n[1] * 74 + 5, K.viola, 'center', 17); if (g._pr) g._pr.push(A, B, [cx + n[0] * 58, cy + n[1] * 58]);
  },
  m(s, x, y, w, h) { const a = Math.atan2(h / 2 - y, x - w / 2) * 180 / PI; s.a = Math.round(Math.abs(a)); return true; },
  o(s) { return `Flusso = velocità × larghezza × coseno dell'angolo = ${it(s.v, 1)} × ${it(s.l, 2)} × ${it(Math.cos(s.a * PI / 180), 2)} = <b>${it(this.f(s), 2)}</b>. ${s.a === 90 ? 'L\'acqua scorre lungo la rete e non la attraversa.' : s.a > 90 ? 'Negativo: l\'acqua entra dalla parte opposta alla freccia viola.' : 'Le gocce gialle sono passate attraverso.'}`; },
  g: [['Rete di fronte alla corrente: passa più acqua possibile.', {a: 0, l: 1.4, v: 1}], ['La inclini: passa meno acqua, anche se la rete è la stessa.', {a: 60}], ['Di taglio non passa niente.', {a: 90}], ['Girata dall\'altra parte, il flusso si conta con il meno.', {a: 180}]],
  sf: [['Ottieni metà del flusso massimo solo inclinando la rete.', s => vic(Math.cos(s.a * PI / 180), .5, .012), 'A 60 gradi il coseno vale un mezzo. Non a 45, come verrebbe da pensare.']]};
L({id: 'flusso', parte: 'zero', solo: 'sem', t: 'Quanto attraversa: il flusso', f: 'rete',
  lega: 'L\'ultimo attrezzo. Le leggi dell\'elettricità contano quante frecce attraversano una superficie.',
  sem: R`<p>Metti una rete in un fiume. Quanta acqua la attraversa ogni secondo? Dipende da tre cose: quanto corre l'acqua, quanto è grande la rete, com'è girata.</p>
<p>Per dire com'è girata si pianta una freccia ad angolo retto sulla rete, lunga 1: la {{normale}}, scritta $\hat n$. Il cappello ricorda che è lunga 1.</p>$$\text{flusso}=\vec v\cdot\hat n\ A=v\,A\cos\theta$$
<p>È il prodotto scalare di prima: conta quanto l'acqua va d'accordo con la normale. $A$ è l'area.</p>
<h3>Se la rete è storta</h3><p>Si divide in quadratini così piccoli da sembrare piatti, si calcola il flusso di ciascuno e si somma. Ecco la scrittura che troverai ovunque:</p>$$\Phi=\int\vec v\cdot d\vec A$$
<p>$\Phi$ (fi maiuscola) è il flusso, $d\vec A$ un quadratino con la sua normale.</p>
<h3>Che cosa c'entra con l'elettricità</h3><p>Nel campo elettrico non scorre niente. Ma ci sono frecce in ogni punto, e il conto si fa allo stesso modo. Ti accorgerai che il flusso attraverso una superficie chiusa sa <b>quanta carica c'è dentro</b>, senza doverci guardare.</p>`,
  q: ['La rete è a 60 gradi e raddoppi la sua larghezza. Rispetto alla rete dritta e larga la metà, il flusso è…', ['Uguale', 'Il doppio', 'La metà'], 0, 'Il doppio di area per un mezzo di coseno fa uno. Contano insieme.', {a: 60, l: 2, v: 1}]});
}
