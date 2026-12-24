// Hamilton: Legendre, spazio delle fasi, Liouville, parentesi di Poisson, trasformazioni canoniche, Hamilton-Jacobi
'use strict';
{
// ============================================================ LEGENDRE
const LG = {
  newt: ['Newton', (v, m) => m * v * v / 2, (v, m) => m * v, (p, m) => p * p / 2 / m, [-3, 3], [-3.2, 5], 'H = p²/2m'],
  eins: ['Einstein (c = 1)', (v, m) => -m * Math.sqrt(Math.max(0, 1 - v * v)), (v, m) => m * v / Math.sqrt(1 - v * v), (p, m) => Math.sqrt(m * m + p * p), [-1, 1], [-4, 2], 'H = √(m² + p²)']};
FIG.legendre = {nome: 'Dalla velocità alla spinta', h: 420, s: [['k', Object.entries(LG).map(([k, v]) => [k, v[0]])]], c: [['v', 'Velocità v (in frazione del massimo)', -.97, .97, .01, .5, (v, s) => it(v * (s.k === 'newt' ? 3 : 1), 2)], ['M', 'Massa', .5, 2, .05, 1, v => it(v, 2)]], dice: 'Trascina il punto lungo la curva.',
  q: (w, h) => w > 520 ? [[24, 30, w * .56 - 34, h - 66], [w * .56 + 26, 30, w * .44 - 44, h - 66]] : [[24, 26, w - 48, h * .46], [24, h * .62, w - 48, h * .32]],
  d(g, w, h, s) {
    const [, L_, p_, H, X, Y] = LG[s.k], v = s.v * X[1], [A, B] = this.q(w, h), a = Graf(g, A, X, Y), l = L_(v, s.M), p = p_(v, s.M), pm = s.k === 'newt' ? 6 : 4.2, E = H(p, s.M), b = Graf(g, B, [-pm, pm], [-.6, s.k === 'newt' ? 9 : 5]);
    a.assi('v', 'L(v)'); a.f(v => L_(v, s.M), K.oro, 3.5, X[0] * .9999, X[1] * .9999, 300); a.f(x => l + p * (x - v), K.hot, 2.5, ...X, 2); const q0 = clamp(l - p * v, ...Y); Ln(g, [a.P(0, 0), a.P(0, q0)], K.ver, 5); Dot(g, ...a.P(0, q0), 5, K.ver); T(g, 'H', a.X(0) + (p > 0 ? -18 : 10), (a.Y(0) + a.Y(q0)) / 2 + 5, K.ver, 'left', 17); Presa(g, ...a.P(v, l));
    T(g, 'pendenza = p', a.X(X[0]) + 4, A[1] + A[3] + 20, K.hot, 'left', 13); b.assi('p', 'H(p)'); b.f(q => H(q, s.M), K.ver, 3.5); if (Math.abs(p) <= pm) { Ln(g, [b.P(p, 0), b.P(p, E)], K.ver, 1.5, [4, 5]); Dot(g, ...b.P(p, E), 7, '#fff'); }
  },
  m(s, x, y, w, h) { const A = this.q(w, h)[0]; s.v = clamp(Math.round(((x - A[0]) / A[2] * 2 - 1) * 100) / 100, -.97, .97); return true; },
  o(s) { const [, L_, p_, H, X, , n] = LG[s.k], v = s.v * X[1], p = p_(v, s.M); return `v = ${it(v, 2)}, pendenza <b>p = ${it(p, 2)}</b>. H = p·v − L = ${it(p * v, 2)} − (${it(L_(v, s.M), 2)}) = <b>${it(p * v - L_(v, s.M), 2)}</b>. In funzione di p: ${n}.`; },
  g: [['La curva è L in funzione della velocità. La retta calda la tocca in un punto: la sua pendenza è p.', {k: 'newt', v: .5, M: 1}], ['Cambio velocità: cambia la pendenza. A ogni v corrisponde una sola p.', {v: -.7}], ['Il tratto verde, dove la retta taglia l\'asse, è lungo H. A destra lo disegno in funzione di p.', {v: .6}], ['Con Einstein la velocità si ferma a 1, ma p può crescere senza limite.', {k: 'eins', v: .9}]],
  sf: [['Con Einstein, trova la velocità a cui l\'energia è il doppio di quella da fermo.', s => s.k === 'eins' && vic(1 / Math.sqrt(1 - s.v * s.v), 2, .05), 'Circa l\'87% della velocità della luce. Da fermo H non è zero: vale m, cioè mc².']]};
L({id: 'legendre', parte: 'hamilton', t: 'Cambiare domanda: da velocità a spinta', tc: 'La trasformata di Legendre', f: 'legendre',
  lega: 'Finora: posizione e velocità. Hamilton, nel 1833, propone di usare posizione e quantità di moto. Perché mai?',
  sem: R`<p>In un urto non conta solo la velocità. Un camion a 5 metri al secondo e una bicicletta a 5 metri al secondo non sono la stessa cosa. Conta la {{impulso|quantità di moto}}, $p=mv$. Ed è lei che si conserva quando lo spazio è uguale dappertutto.</p>
<p>Allora l'idea è: descriviamo lo stato con $q$ e <b>$p$</b>, invece che con $q$ e $v$. Bisogna però tradurre anche $L$.</p>
<h3>La traduzione, con un disegno</h3>
<p>Disegna $L$ in funzione della velocità: è una curva a scodella. In ogni punto appoggia una retta. La sua pendenza è proprio $p$. A ogni velocità corrisponde una pendenza, e viceversa: le due informazioni sono equivalenti.</p>
<p>La retta taglia l'asse verticale in un punto. Quanto sta in basso quel punto? È la nuova funzione, che si chiama <b>hamiltoniana</b>:</p>$$H=p\,v-L$$
<p>Con i numeri: 1 chilo a 1,5 metri al secondo ha $p=1{,}5$ e $L=1{,}125$. Quindi $H=2{,}25-1{,}125=1{,}125$. È l'energia di movimento. E se c'è anche un potenziale, viene $H=T+V$: l'<b>energia totale</b>. Il meno di $L$ è tornato più.</p>
<h3>Attenzione alla massa</h3>
<p>Il gioco funziona perché la curva è una scodella: pendenze tutte diverse. Se la massa fosse zero la curva sarebbe piatta e ogni velocità avrebbe la stessa pendenza. La traduzione si romperebbe.</p>`,
  com: R`<p>Le equazioni di Lagrange sono $n$ equazioni del secondo ordine in $(q,\dot q)$. Si cercano $2n$ equazioni del primo ordine in $(q,p)$, con $p_j=\partial L/\partial\dot q^j$. La funzione adatta è la <b>trasformata di Legendre</b> di $L$ rispetto alle velocità:</p>
$$H(q,p,t)=\sum_jp_j\dot q^j-L(q,\dot q,t)\Big|_{\dot q=\dot q(q,p,t)}$$
<div class="uni"><h3>Perché H dipende da p e non da v</h3><p>Si differenzia:</p>$$dH=\sum_j\left(\dot q^jdp_j+\underbrace{p_jd\dot q^j-\frac{\partial L}{\partial\dot q^j}d\dot q^j}_{0}-\frac{\partial L}{\partial q^j}dq^j\right)-\frac{\partial L}{\partial t}dt$$<p>I termini in $d\dot q$ si cancellano per definizione di $p$. Confrontando con $dH=\frac{\partial H}{\partial p}dp+\frac{\partial H}{\partial q}dq+\frac{\partial H}{\partial t}dt$ si leggono già le equazioni di Hamilton della prossima tappa.</p></div>
<h3>Quando si può fare</h3>
<p>Serve poter invertire $p(\dot q)$, cioè che la matrice hessiana $\dfrac{\partial^2L}{\partial\dot q^j\partial\dot q^k}$ sia non singolare. Per $T=\tfrac12a_{jk}\dot q^j\dot q^k$ è la matrice $a_{jk}$, definita positiva se le masse lo sono. In quel caso $L$ è convessa nelle velocità e</p>
$$H(p)=\max_v\,[\,p\,v-L(v)\,]$$
<p>La positività della massa compare ancora: garantisce che il massimo esista e sia unico.</p>
<h3>Due esempi</h3>
<ul><li>Particella in un potenziale: $p=mv$, $H=\dfrac{p^2}{2m}+V(q)=T+V$.</li><li>Particella relativistica: $L=-mc^2\sqrt{1-v^2/c^2}$ dà $H=\sqrt{m^2c^4+p^2c^2}$. Per $m=0$ la $L$ di partenza si annulla, ma $H=pc$ ha senso: è il fotone.</li></ul>
<div class="uni"><h3>Se la hessiana è singolare</h3><p>Succede in tutte le teorie con libertà di gauge, elettromagnetismo e gravità compresi: alcuni momenti sono identicamente nulli. Le relazioni che ne seguono sono <b>vincoli</b>, e il metodo che le tratta è di Dirac.</p></div>
<div class="fis"><h3>La stessa trasformata altrove</h3><p>In termodinamica si passa dall'energia interna $U(S,V)$ all'energia libera $F(T,V)=U-TS$ nello stesso identico modo: si scambia una variabile con la pendenza rispetto a lei.</p></div>`,
  q: ['Nella figura aumenti la velocità verso destra. Che cosa fa la pendenza della retta calda?', ['Cresce', 'Diminuisce', 'Resta uguale'], 0, 'La scodella diventa più ripida. La pendenza è p = mv: cresce insieme alla velocità.', {k: 'newt', v: .85, M: 1}]});

// ============================================================ LO SPAZIO DELLE FASI
const Hp = (q, p) => p * p / 2 - Math.cos(q), pend = (y, k, h) => { for (let i = 0; i < k; i++) { y[1] -= Math.sin(y[0]) * h / 2; y[0] += y[1] * h; y[1] -= Math.sin(y[0]) * h / 2; } return y; };
const mappaFasi = (g, a) => { for (const E of [-.9, -.6, -.2, .25, .7, 1, 1.5, 2.3, 3.3]) { for (const sg of [1, -1]) { let S = []; const fl = () => { if (S.length > 1) Ln(g, S, E === 1 ? '#c6b8ff' : '#c6b8ff44', E === 1 ? 2 : 1.2); S = []; }; const q0 = E < 1 ? Math.acos(-E) : PI, giri = E < 1 ? [-1, 0, 1] : [0]; for (const n of giri) { const A = E < 1 ? 2 * PI * n - q0 : -PI * 1.5, B = E < 1 ? 2 * PI * n + q0 : PI * 1.5; for (let i = 0; i <= 200; i++) { const q = E < 1 ? (A + B) / 2 - q0 * Math.cos(PI * i / 200) : A + (B - A) * i / 200; if (Math.abs(q) > PI * 1.5 + 1e-9) { fl(); continue; } S.push(a.P(q, sg * Math.sqrt(Math.max(0, 2 * (E + Math.cos(q)))))); } fl(); } } } };
FIG.fasi = {nome: 'Lo spazio delle fasi', h: 480, anim: 1, live: 1, st: {y: [1.2, 0], tr: []}, dice: 'Trascina il punto bianco: scegli angolo e spinta di partenza.', b: [['c', 'Un giro completo'], ['s', 'In bilico']],
  B(s, k) { s.y = k === 'c' ? [-PI, .7] : [PI - .02, 0]; s.tr = []; },
  q: (w, h) => [[16, 20, w - 32, h * .60], [-PI * 1.5, PI * 1.5], [-3, 3]],
  d(g, w, h, s, t) {
    const dt = passo(s, t) * 1.6, a = Graf(g, ...this.q(w, h)); if (!s.pr) for (let i = 0; i < 5; i++) { pend(s.y, 4, dt / 20); s.tr.push(s.y.slice()); } if (Math.abs(s.y[0]) > PI * 1.5) { s.y[0] -= 2 * PI * Math.sign(s.y[0]); s.tr.push(null); } while (s.tr.length > 1100) s.tr.shift();
    mappaFasi(g, a); a.assi('angolo q', 'spinta p'); let S = []; for (const p of s.tr) { if (p) S.push(a.P(...p)); else { Ln(g, S, K.oro, 3); S = []; } } Ln(g, S, K.oro, 3); Presa(g, ...a.P(...s.y)); T(g, 'separatrice', a.X(0), a.Y(2) - 8, '#c6b8ff', 'center', 13);
    const O = [w / 2, h * .83], l = h * .13; Ln(g, [O, [O[0] + l * Math.sin(s.y[0]), O[1] + l * Math.cos(s.y[0])]], K.ink, 3); Dot(g, ...O, 4, K.dim); Palla(g, O[0] + l * Math.sin(s.y[0]), O[1] + l * Math.cos(s.y[0]), 11, K.hot); T(g, 'il pendolo vero', O[0] - l - 24, O[1] + 4, K.dim, 'right', 13);
  },
  m(s, x, y, w, h) { const [A, X, Y] = this.q(w, h); if (y > A[1] + A[3] + 20) return false; s.pr = true; s.tr = []; s.y = [clamp(X[0] + (x - A[0]) / A[2] * (X[1] - X[0]), ...X), clamp(Y[0] + (A[1] + A[3] - y) / A[3] * 6, -2.9, 2.9)]; return true; }, lascia(s) { s.pr = false; },
  o(s) { const E = Hp(...s.y); return `q = ${it(s.y[0], 2)}, p = ${it(s.y[1], 2)}. Energia H = p²/2 − cos q = <b>${it(E, 3)}</b>. ${E < .995 ? 'Sotto 1: il pendolo <b>oscilla</b>, la curva è chiusa.' : E > 1.005 ? 'Sopra 1: il pendolo <b>gira</b> sempre nello stesso verso.' : 'Proprio 1: arriva in cima e ci mette un tempo infinito.'}`; },
  g: [['Ogni punto del piano è uno stato completo del pendolo. Il punto si muove da solo.', {y: [1.2, 0], tr: []}], ['Più energia: gira invece di oscillare. La curva non si chiude.', {cmd: 'c'}], ['Quasi fermo a testa in giù: resta lì a lungo, poi cade.', {cmd: 's'}]],
  sf: [['Metti il pendolo in uno stato in cui sta fermo per sempre, in basso.', s => Math.hypot(...s.y) < .12, 'Il centro del disegno: angolo zero, spinta zero. L\'energia è minima.'], ['Fai girare il pendolo all\'indietro senza che si fermi mai.', s => !s.pr && s.y[1] < 0 && Hp(...s.y) > 1.02, 'Le curve in basso vanno verso sinistra: spinta negativa.']]};
L({id: 'fasi', parte: 'hamilton', t: 'Un punto che contiene tutto', tc: 'Equazioni di Hamilton e spazio delle fasi', f: 'fasi',
  lega: 'Con posizione e spinta si può disegnare tutto il futuro di un pendolo su un foglio.',
  sem: R`<p>Se ti dico solo dove sta un pendolo, non sai che cosa farà: può essere fermo o in piena corsa. Se ti dico <b>anche la spinta</b>, sai tutto. Due numeri, $q$ e $p$: uno stato completo.</p>
<p>Disegniamoli su un foglio, $q$ in orizzontale e $p$ in verticale. Si chiama <b>spazio delle fasi</b>. Attenzione: non è il posto dove si muove il pendolo. È una mappa di tutti gli stati possibili. Il pendolo vero lo vedi in basso.</p>
<h3>Come si muove il punto</h3>
<p>Le regole sono due, e sono quasi uguali:</p>$$\dot q=\frac{\partial H}{\partial p},\qquad\dot p=-\frac{\partial H}{\partial q}$$
<p>La prima dice: la posizione cambia secondo la spinta. La seconda dice: la spinta cambia secondo la forza. Sono le <b>equazioni di Hamilton</b>.</p>
<p>Siccome l'energia $H$ si conserva, il punto si muove lungo una linea di uguale energia, come un sentiero in piano sul fianco di una collina.</p>
<h3>Leggere la mappa</h3>
<ul><li><b>Curve chiuse</b> attorno al centro: il pendolo oscilla.</li><li><b>Linee ondulate</b> in alto e in basso: il pendolo gira su sé stesso.</li><li><b>La linea più chiara</b> le separa: è il pendolo che arriva in cima con l'ultima energia rimasta.</li></ul>
<p>Due linee non si incrociano mai. Se lo facessero, dallo stesso stato potrebbero uscire due futuri diversi.</p>`,
  com: R`<p>Dal differenziale di $H$ si leggono le <b>equazioni di Hamilton</b>:</p>
$$\dot q^j=\frac{\partial H}{\partial p_j},\qquad\dot p_j=-\frac{\partial H}{\partial q^j},\qquad\frac{\partial H}{\partial t}=-\frac{\partial L}{\partial t}$$
<p>Con $z=(q,p)$ e la matrice simplettica, qui per un grado di libertà:</p>
$$\dot z=J\,\nabla H,\qquad J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$$
<p>$\nabla H$ è perpendicolare alle curve di livello, e $J$ lo ruota di 90°: il moto avviene <b>lungo</b> le curve di livello. Infatti $\dot H=\nabla H\cdot J\nabla H=0$.</p>
<h3>Il pendolo</h3>$$H=\frac{p^2}2-\cos q,\qquad\dot q=p,\quad\dot p=-\sin q$$
<ul><li>$(0,0)$: minimo di $H$, punto fisso <b>ellittico</b>. Linearizzando, autovalori $\pm i$.</li><li>$(\pm\pi,0)$: sella, punto fisso <b>iperbolico</b>. Autovalori $\pm1$.</li><li>$H=1$: la <b>separatrice</b>, $p=\pm2\cos(q/2)$, che collega le selle in un tempo infinito.</li></ul>
<div class="uni"><h3>Il principio variazionale in forma hamiltoniana</h3><p>Le stesse equazioni escono da</p>$$\delta\int\left(\sum_jp_j\dot q^j-H(q,p,t)\right)dt=0$$<p>variando $q$ e $p$ in modo <b>indipendente</b>, con $\delta q=0$ agli estremi. La variazione rispetto a $p$ dà la prima equazione, quella rispetto a $q$, dopo un'integrazione per parti, la seconda.</p></div>
<div class="uni"><h3>Lo spazio giusto</h3><p>Lo spazio delle fasi è il fibrato cotangente $T^*Q$: $p$ è un <b>covettore</b>, con l'indice in basso, perché $p_jdq^j$ dev'essere uno scalare. Lì vive la forma simplettica $\omega=\sum dp_j\wedge dq^j$, che ha il ruolo che la metrica ha in relatività, ma è antisimmetrica. Per il pendolo $Q=S^1$, e lo spazio delle fasi è un <b>cilindro</b>: i bordi $q=\pm\pi$ vanno incollati.</p></div>`,
  q: ['Il punto si trova nella metà bassa della mappa, dove p è negativa. In che verso si sposta?', ['Verso destra', 'Verso sinistra', 'Resta fermo'], 1, 'La spinta è negativa, quindi l\'angolo diminuisce: verso sinistra. Le curve chiuse si percorrono in senso orario.', {y: [2.6, -2.1], tr: []}]});

// ============================================================ LIOUVILLE
FIG.liouville = {nome: 'La goccia che non si comprime', h: 460, anim: 1, live: 1, st: {c: [1.5, 0], T: 0, va: 1}, c: [['f', 'Attrito', 0, .4, .01, 0, v => v ? it(v, 2) : 'nessuno'], ['r', 'Dimensione della goccia', .2, .8, .05, .5, v => it(v, 2)]], b: [['z', 'Ricomincia']],
  init(s) { this.B(s); }, B(s) { s.T = 0; s.P = Array.from({length: 420}, (_, i) => { const a = i / 420 * 2 * PI; return [s.c[0] + s.r * Math.cos(a), s.c[1] + s.r * Math.sin(a)]; }); s.D = Array.from({length: 260}, (_, i) => { const a = i * 2.39996, r = s.r * Math.sqrt((i + .5) / 260); return [s.c[0] + r * Math.cos(a), s.c[1] + r * Math.sin(a)]; }); s.A0 = this.ar(s); }, ch(s) { this.B(s); }, dice: 'Trascina la goccia in un altro punto della mappa.',
  ar(s) { let A = 0; const P = s.P; for (let i = 0; i < P.length; i++) { const q = P[(i + 1) % P.length]; A += P[i][0] * q[1] - q[0] * P[i][1]; } return Math.abs(A) / 2; },
  d(g, w, h, s, t) {
    const dt = passo(s, t) * .9, a = Graf(g, [16, 20, w - 32, h - 50], [-PI * 1.5, PI * 1.5], [-3, 3]); if (!s.pr && s.T < 16) { const n = 4, k = dt / n, e = Math.exp(-s.f * k); for (const p of s.P.concat(s.D)) for (let i = 0; i < n; i++) { p[1] *= e; pend(p, 1, k); } s.T += dt; }
    mappaFasi(g, a); a.assi('angolo q', 'spinta p'); g.save(); g.beginPath(); g.rect(16, 20, w - 32, h - 50); g.clip(); for (const o of [-2 * PI, 0, 2 * PI]) { Pol(g, s.P.map(p => a.P(p[0] + o, p[1])), '#ff7a5966'); Ln(g, s.P.concat([s.P[0]]).map(p => a.P(p[0] + o, p[1])), K.hot, 2); for (const p of s.D) { g.fillStyle = K.oro; const q = a.P(p[0] + o, p[1]); g.fillRect(q[0] - 1, q[1] - 1, 2.2, 2.2); } } g.restore();
  },
  m(s, x, y, w, h) { s.pr = true; s.c = [clamp(((x - 16) / (w - 32) - .5) * 3 * PI, -4, 4), clamp((.5 - (y - 20) / (h - 50)) * 6, -2.3, 2.3)]; this.B(s); return true; }, lascia(s) { s.pr = false; },
  o(s) { const A = this.ar(s); return `Area all'inizio: <b>${it(s.A0, 3)}</b>. Area ora: <b>${it(A, 3)}</b>. ${s.f ? 'Con l\'attrito l\'area si restringe: tutti gli stati finiscono verso il riposo.' : s.T >= 16 ? 'Mi fermo qui. Il filo è lunghissimo, ma l\'area è quella di prima.' : 'La forma si allunga e si arrotola, l\'area no.'}`; },
  g: [['Una goccia di stati: 260 pendoli partiti in modo quasi uguale. Guarda l\'area.', {f: 0, c: [1.5, 0], r: .5}], ['Vicino alla separatrice si strappa: una parte gira, una parte oscilla. L\'area resta.', {c: [2.7, .3], f: 0}], ['Ora metto un attrito. La goccia si rimpicciolisce.', {c: [1.5, 0], f: .25}]],
  sf: [['Fai scendere l\'area sotto un quarto di quella iniziale.', s => s.f > 0 && s.A0 && FIG.liouville.ar(s) < s.A0 / 4, 'Serve l\'attrito. Senza, non ci riesci in nessun modo: è il teorema di Liouville.']]};
L({id: 'liouville', parte: 'hamilton', t: 'La goccia che non si comprime', tc: 'Il teorema di Liouville', f: 'liouville',
  lega: 'Un punto è uno stato noto con precisione infinita. Nella realtà c\'è sempre un po\' di incertezza: non un punto, una goccia.',
  sem: R`<p>Nessuna misura è perfetta. Se dici «il pendolo sta più o meno qui, con più o meno questa spinta», sulla mappa non hai segnato un punto, ma una <b>macchia</b>. Lasciamo che ogni punto della macchia segua la sua strada.</p>
<p>La macchia si muove, si allunga, si piega, si arrotola come panna nel caffè. Ma c'è una cosa che non cambia mai: <b>la sua area</b>. Gli stati scorrono sulla mappa come un liquido che non si può comprimere.</p>
<p>È il <b>teorema di Liouville</b>, del 1838.</p>
<h3>Che cosa significa</h3>
<ul><li>L'incertezza non sparisce da sola. Se la riduci sulla posizione, cresce sulla spinta.</li><li>Due stati diversi non diventano mai uguali. L'informazione sul passato resta, anche se attorcigliata.</li><li>L'attrito viola la regola: con l'attrito tutti i pendoli finiscono fermi, e la macchia si riduce a un punto. Ma l'attrito, in realtà, è energia che passa ai miliardi di molecole intorno. Se si contano anche loro, l'area si conserva di nuovo.</li></ul>
<p>Da qui partono due strade importanti: la termodinamica, che chiede dove va a finire l'informazione, e la meccanica quantistica, che dice che la macchia non può essere più piccola di un certo limite.</p>`,
  com: R`<p>Una regione dello spazio delle fasi trasportata dal flusso hamiltoniano conserva il volume $\int d^nq\,d^np$.</p>
<div class="uni"><h3>Dimostrazione</h3><p>Il campo di velocità nello spazio delle fasi è $(\dot q,\dot p)$, e la sua divergenza è</p>$$\sum_j\left(\frac{\partial\dot q^j}{\partial q^j}+\frac{\partial\dot p_j}{\partial p_j}\right)=\sum_j\left(\frac{\partial^2H}{\partial q^j\partial p_j}-\frac{\partial^2H}{\partial p_j\partial q^j}\right)=0$$<p>Un flusso a divergenza nulla conserva i volumi. Vale anche se $H$ dipende dal tempo.</p></div>
<h3>In termini di densità</h3>
<p>Se $\rho(q,p,t)$ è una densità di stati, l'equazione di continuità diventa l'<b>equazione di Liouville</b>:</p>
$$\frac{d\rho}{dt}=\frac{\partial\rho}{\partial t}+\{\rho,H\}=0$$
<p>dove $\{\cdot,\cdot\}$ è la parentesi di Poisson della prossima tappa. Le distribuzioni stazionarie sono funzioni di $H$ e delle altre costanti del moto: per esempio $\rho\propto e^{-H/k_BT}$, da cui parte la meccanica statistica.</p>
<div class="conto"><h3>Con attrito</h3><p>Se $\dot p=-V'(q)-\gamma p$ la divergenza vale $-\gamma$, e l'area cala come $e^{-\gamma t}$. Con $\gamma=0{,}25$ dopo 8 unità di tempo resta $e^{-2}=13{,}5\%$. Controllalo nella figura.</p></div>
<div class="uni"><h3>C'è di più: Poincaré e il cammello simplettico</h3><p>Con più gradi di libertà non si conserva solo il volume: anche la somma delle aree proiettate sui piani $(q^j,p_j)$ è invariante. Nel 1985 Gromov dimostrò che una palla di raggio $r$ non può essere infilata, con una trasformazione canonica, in un cilindro $\{q_1^2+p_1^2\lt R^2\}$ con $R\lt r$, anche se il volume basterebbe. È un parente classico del principio di indeterminazione.</p></div>
<div class="fis"><h3>Il ritorno di Poincaré</h3><p>Se la regione accessibile è limitata, la conservazione del volume obbliga quasi ogni stato a tornare, prima o poi, arbitrariamente vicino a dov'era. «Prima o poi», per un gas, è però molto più dell'età dell'universo.</p></div>`,
  q: ['Senza attrito la goccia si è arrotolata in un filo lungo e sottile. La sua area, rispetto all\'inizio, è…', ['più piccola', 'uguale', 'più grande'], 1, 'Più lunga ma più sottile, esattamente quanto basta. Leggi i due numeri sotto la figura.', {f: 0, c: [2.4, 0], r: .5}]});

// ============================================================ PARENTESI DI POISSON
const GEN = {px: ['pₓ: sposta', (a, e) => [a[0] + e, a[1], a[2], a[3]]], l: ['ℓ: gira', (a, e) => { const c = Math.cos(e), s = Math.sin(e); return [c * a[0] - s * a[1], s * a[0] + c * a[1], c * a[2] - s * a[3], s * a[2] + c * a[3]]; }], x: ['x: dà una spinta', (a, e) => [a[0], a[1], a[2] - e, a[3]]], d: ['x·p: ingrandisce', (a, e) => [a[0] * Math.exp(e), a[1] * Math.exp(e), a[2] * Math.exp(-e), a[3] * Math.exp(-e)]], H: ['H: fa passare il tempo', (a, e) => { const c = Math.cos(e), s = Math.sin(e); return [a[0] * c + a[2] * s, a[1] * c + a[3] * s, a[2] * c - a[0] * s, a[3] * c - a[1] * s]; }]};
const EFFE = []; for (const [x, y] of [[0, 0], [0, .3], [0, .6], [0, .9], [0, 1.2], [.3, 1.2], [.6, 1.2], [.3, .6]]) EFFE.push([x + .5, y - .4, .15 + .45 * (y / 1.2), .45 - .5 * x]);
FIG.poisson = {nome: 'Chi muove che cosa', h: 420, s: [['k', Object.entries(GEN).map(([k, v]) => [k, v[0]])]], c: [['e', 'Di quanto', -1.5, 1.5, .01, .8, v => it(v, 2)]], dice: 'Trascina a destra e a sinistra.',
  d(g, w, h, s) {
    const z = Math.min(w / 6, h / 4.8), P = (x, y) => [w / 2 + x * z, h * .53 - y * z]; for (let i = -6; i <= 6; i++) { Ln(g, [P(i, -4), P(i, 4)], i ? '#ffffff0f' : K.line, 1); Ln(g, [P(-6, i), P(6, i)], i ? '#ffffff0f' : K.line, 1); } T(g, 'x', w - 16, P(0, 0)[1] - 8, K.dim, 'right'); T(g, 'y', w / 2 + 8, 16, K.dim);
    const f = GEN[s.k][1]; for (const a of EFFE) { const tr = Array.from({length: 25}, (_, i) => { const q = f(a, s.e * i / 24); return P(q[0], q[1]); }); Ln(g, tr, '#c6b8ff66', 1.5); } const dis = (F, c, r, al) => { g.globalAlpha = al; const Q = F.map(a => P(a[0], a[1])); Ln(g, [Q[0], Q[4], Q[6]], c, 2); Ln(g, [Q[2], Q[7]], c, 2); F.forEach((a, i) => { Arr(g, ...Q[i], ...P(a[0] + a[2] * .7, a[1] + a[3] * .7), K.ac, 2); Dot(g, ...Q[i], r, c); }); g.globalAlpha = 1; };
    dis(EFFE, '#fff', 4, .35); dis(EFFE.map(a => f(a, s.e)), K.oro, 6, 1); T(g, 'punti: posizioni', 14, h - 30, K.oro, 'left', 13); T(g, 'frecce: spinte', 14, h - 12, K.ac, 'left', 13);
  },
  m(s, x, y, w, h, f) { if (f === 0) s.p = [x, s.e]; s.e = clamp(Math.round((s.p[1] + (x - s.p[0]) / w * 3) * 100) / 100, -1.5, 1.5); return true; },
  o(s) { return {px: '{x, pₓ} = 1 e {y, pₓ} = 0: <b>pₓ sposta lungo x</b> e non tocca altro. Le spinte restano uguali.', l: '{x, ℓ} = −y, {y, ℓ} = x: <b>il momento angolare fa girare</b> posizioni e spinte insieme.', x: '{pₓ, x} = −1: <b>la posizione genera un cambio di spinta</b>. I punti non si muovono, le frecce sì.', d: '{x, x·p} = x, {pₓ, x·p} = −pₓ: le posizioni si allargano e <b>le spinte si accorciano</b> in proporzione.', H: '{x, H} = p, {p, H} = −x: <b>l\'energia genera il passare del tempo</b>. Qui H è quella di una molla.'}[s.k]; },
  g: [['La quantità di moto, usata come motore: sposta tutto lungo x.', {k: 'px', e: .8}], ['Il momento angolare: fa girare tutto, frecce comprese.', {k: 'l', e: .8}], ['La posizione: non sposta niente, ma cambia le spinte.', {k: 'x', e: .8}], ['L\'energia: fa passare il tempo.', {k: 'H', e: 1}]],
  sf: [['Trova il motore che non sposta nessun punto, e usalo.', s => s.k === 'x' && Math.abs(s.e) > .3, 'Posizione e quantità di moto sono una coppia: ognuna muove l\'altra.'], ['Fai compiere alla figura un quarto di giro.', s => s.k === 'l' && vic(Math.abs(s.e), PI / 2, .08), 'Il parametro del momento angolare è l\'angolo, in radianti: un quarto di giro è 1,57.']]};
L({id: 'poisson', parte: 'hamilton', t: 'Ogni quantità è un motore', tc: 'Le parentesi di Poisson', f: 'poisson',
  lega: 'L\'energia fa scorrere il punto sulla mappa. E se al suo posto mettessimo un\'altra quantità?',
  sem: R`<p>Nelle equazioni di Hamilton c'è $H$, e il risultato è che passa il tempo. Ma la ricetta «cambia $q$ secondo la derivata rispetto a $p$, cambia $p$ secondo meno la derivata rispetto a $q$» funziona con <b>qualunque</b> quantità. Che cosa succede?</p>
<ul><li>Metti la <b>quantità di moto</b>: tutto si sposta.</li><li>Metti il <b>momento angolare</b>: tutto gira.</li><li>Metti l'<b>energia</b>: passa il tempo.</li></ul>
<p>Riconosci la tabella? È quella di Noether, letta al contrario. Chi si conserva quando sposti è <b>la stessa cosa che sposta</b>. Conservazione e simmetria sono due facce di un solo oggetto.</p>
<h3>La parentesi</h3>
<p>Per dire «quanto cambia $A$ se uso $B$ come motore» si scrive</p>$$\{A,B\}$$
<p>e si chiama <b>parentesi di Poisson</b>. Se fa zero, $B$ non tocca $A$. L'esempio più importante è</p>$$\{x,p\}=1$$
<p>usando la spinta come motore, la posizione cambia, un passo per ogni passo.</p>
<p>In particolare, se $\{A,H\}=0$ il passare del tempo non tocca $A$: <b>$A$ si conserva</b>. Per saperlo basta un conto, senza risolvere il movimento.</p>
<h3>Un anticipo</h3>
<p>In meccanica quantistica questa parentesi sopravvive quasi identica. Al posto dell'1 c'è un numero piccolissimo, e da lì nasce il principio di indeterminazione.</p>`,
  com: R`<p>Per due funzioni sullo spazio delle fasi:</p>
$$\{A,B\}=\sum_j\left(\frac{\partial A}{\partial q^j}\frac{\partial B}{\partial p_j}-\frac{\partial A}{\partial p_j}\frac{\partial B}{\partial q^j}\right)$$
<p>Le equazioni di Hamilton diventano una sola formula, valida per qualunque $A(q,p,t)$:</p>
$$\frac{dA}{dt}=\{A,H\}+\frac{\partial A}{\partial t}$$
<p>Landau definisce la parentesi con il segno opposto. Qui seguiamo Goldstein e Arnol'd nella forma $\{q,p\}=+1$.</p>
<h3>Le proprietà</h3>
<ul><li>antisimmetria: $\{A,B\}=-\{B,A\}$, quindi $\{A,A\}=0$;</li><li>linearità e regola del prodotto: $\{AB,C\}=A\{B,C\}+\{A,C\}B$;</li><li><b>identità di Jacobi</b>: $\{A,\{B,C\}\}+\{B,\{C,A\}\}+\{C,\{A,B\}\}=0$.</li></ul>
<p>Con queste le funzioni sullo spazio delle fasi formano un'<b>algebra di Lie</b>.</p>
<div class="uni"><h3>Teorema di Poisson</h3><p>Se $A$ e $B$ si conservano, si conserva anche $\{A,B\}$. Per Jacobi, $\{\{A,B\},H\}=\{A,\{B,H\}\}-\{B,\{A,H\}\}=0$. Esempio: se si conservano $\ell_x$ e $\ell_y$, si conserva per forza anche $\ell_z=\{\ell_x,\ell_y\}$.</p></div>
<h3>Generatori</h3>
<p>Ogni funzione $G$ genera una trasformazione infinitesima</p>$$\delta q^j=\varepsilon\{q^j,G\}=\varepsilon\frac{\partial G}{\partial p_j},\qquad\delta p_j=\varepsilon\{p_j,G\}=-\varepsilon\frac{\partial G}{\partial q^j}$$
<p><b>Noether in una riga.</b> $G$ genera una simmetria di $H$ se $\{H,G\}=0$. Per antisimmetria $\{G,H\}=0$, cioè $G$ si conserva. Le due frasi sono la stessa equazione.</p>
<div class="conto"><h3>L'algebra delle rotazioni</h3>$$\{\ell_i,\ell_j\}=\sum_k\epsilon_{ijk}\,\ell_k,\qquad\{\ell_i,\ell^2\}=0$$<p>È l'algebra $so(3)$. Il fatto che $\{\ell_x,\ell_y\}\neq0$ riflette che due rotazioni attorno ad assi diversi non commutano.</p></div>
<div class="fis"><h3>Il ponte quantistico</h3><p>La regola di Dirac: $\{A,B\}\to\frac1{i\hbar}[\hat A,\hat B]$. Così $\{q,p\}=1$ diventa $[\hat q,\hat p]=i\hbar$, e l'equazione del moto diventa quella di Heisenberg. La regola è esatta per funzioni al più quadratiche; per potenze più alte l'ordine degli operatori conta e una corrispondenza perfetta non esiste (teorema di Groenewold).</p></div>`,
  q: ['Nella figura scegli «x: dà una spinta» e muovi il cursore. Che cosa cambia?', ['I punti', 'Le frecce', 'Tutti e due'], 1, 'La posizione, usata come motore, cambia solo le spinte. È lo specchio di pₓ, che cambia solo le posizioni.', {k: 'x', e: 1}]});

// ============================================================ TRASFORMAZIONI CANONICHE
// ogni mappa: (q,p)->(Q,P), finestra di arrivo, parentesi {Q,P}
const MAP = {
  gira: ['Gira la mappa', (q, p) => [q * .5 + p * .866, -q * .866 + p * .5], [-2.6, 2.6], [-2.6, 2.6], ['Q', 'P'], () => 1],
  schi: ['Stira e schiaccia', (q, p) => [1.7 * q, p / 1.7], [-3.6, 3.6], [-2.6, 2.6], ['Q = 1,7 q', 'P = p / 1,7'], () => 1],
  stir: ['Stira soltanto', (q, p) => [1.7 * q, p], [-3.6, 3.6], [-2.6, 2.6], ['Q = 1,7 q', 'P = p'], () => 1.7],
  azan: ['Angolo e azione', (q, p) => [(Math.atan2(q, p) + 2 * PI) % (2 * PI), (q * q + p * p) / 2], [0, 6.3], [0, 3.4], ['angolo φ', 'J = (q² + p²)/2'], () => 1],
  pola: ['Angolo e raggio', (q, p) => [(Math.atan2(q, p) + 2 * PI) % (2 * PI), Math.hypot(q, p)], [0, 6.3], [0, 2.8], ['angolo φ', 'r = √(q² + p²)'], (q, p) => 1 / Math.hypot(q, p)]};
FIG.canoniche = {nome: 'Quali cambi sono permessi?', h: 430, anim: 1, st: {c: [1.25, .5]}, s: [['k', Object.entries(MAP).map(([k, v]) => [k, v[0]])]], c: [['l', 'Lato del quadratino', .1, .8, .01, .5, v => it(v, 2)]], dice: 'Trascina il quadratino nella mappa di sinistra.',
  bo(s) { const B = [], n = 24, [a, b] = s.c, l = s.l; for (const [x, y, u, v] of [[-1, -1, 1, 0], [1, -1, 0, 1], [1, 1, -1, 0], [-1, 1, 0, -1]]) for (let i = 0; i < n; i++) B.push([a + l / 2 * (x + 2 * u * i / n), b + l / 2 * (y + 2 * v * i / n)]); return B; },
  ar(P) { let A = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; A += p[0] * q[1] - q[0] * p[1]; }); return A / 2; },
  img(s) { const f = MAP[s.k][1], P = this.bo(s).map(p => f(...p)); if (/azan|pola/.test(s.k)) for (let i = 1; i < P.length; i++) { while (P[i][0] - P[i - 1][0] > PI) P[i][0] -= 2 * PI; while (P[i][0] - P[i - 1][0] < -PI) P[i][0] += 2 * PI; } return P; },
  d(g, w, h, s, t) {
    const W = w > 480, S = Math.min(W ? w / 2 - 34 : w - 48, W ? h - 80 : h / 2 - 44), A = Graf(g, [22, 34, S, S], [-2.6, 2.6], [-2.6, 2.6]), M = MAP[s.k], B = Graf(g, W ? [w - S - 14, 34, S, S] : [22, 34 + S + 48, S, S], M[2], M[3]), f = M[1];
    for (const [G] of [[A], [B]]) G.assi(); T(g, 'p', A.X(0) + 6, 42, K.dim, 'left', 13); T(g, 'q', A.X(2.6), A.Y(0) + 16, K.dim, 'right', 13); T(g, 'prima', 22, 20, K.ink); T(g, 'dopo: ' + M[4][1], B.X(M[2][0]), W ? 20 : 34 + S + 34, K.ink, 'left', 13); T(g, M[4][0], B.X(M[2][1]), B.Y(clamp(0, ...M[3])) + 16, K.dim, 'right', 13);
    // un oscillatore visto nelle due mappe
    for (const r of [.7, 1.4, 2.1]) { const C = Array.from({length: 121}, (_, i) => [r * Math.sin(i / 120 * 2 * PI), r * Math.cos(i / 120 * 2 * PI)]); Ln(g, C.map(p => A.P(...p)), '#c6b8ff55', 1.5); let D = C.map(p => f(...p)); if (/azan|pola/.test(s.k)) D = D.slice(0, 120); Ln(g, D.map(p => B.P(...p)), '#c6b8ff55', 1.5); const p = [r * Math.sin(t), r * Math.cos(t)]; Dot(g, ...A.P(...p), 4, '#c6b8ff'); Dot(g, ...B.P(...f(...p)), 4, '#c6b8ff'); }
    const P = this.bo(s), Q = this.img(s), clip = [B.X(M[2][0]), B.Y(M[3][1]), S, S]; Pol(g, P.map(p => A.P(...p)), '#ff7a5999'); Ln(g, P.concat([P[0]]).map(p => A.P(...p)), K.hot, 2); g._pr.push(A.P(...s.c)); g.save(); g.beginPath(); g.rect(...clip); g.clip(); for (const o of /azan|pola/.test(s.k) ? [-2 * PI, 0, 2 * PI] : [0]) { Pol(g, Q.map(p => B.P(p[0] + o, p[1])), '#ffd23f88'); Ln(g, Q.concat([Q[0]]).map(p => B.P(p[0] + o, p[1])), K.oro, 2); } g.restore();
  },
  m(s, x, y, w, h) { const W = w > 480, S = Math.min(W ? w / 2 - 34 : w - 48, W ? h - 80 : h / 2 - 44); if (x > 40 + S || y > 50 + S) return false; let q = ((x - 22) / S - .5) * 5.2, p = (.5 - (y - 34) / S) * 5.2; q = clamp(q, -1.9, 1.9); p = clamp(p, -1.9, 1.9); const r = Math.hypot(q, p); if (/azan|pola/.test(s.k) && r < .65) { q *= .65 / (r || 1); p *= .65 / (r || 1); } s.c = [q, p]; return true; }, ch(s, k) { if (/azan|pola/.test(s.k) && Math.hypot(...s.c) < .65) s.c = [1.25, .5]; },
  o(s) { const a = this.ar(this.bo(s)), b = this.ar(this.img(s)), J = MAP[s.k][5](...s.c); return `Area prima: <b>${it(a, 3)}</b>. Area dopo: <b>${it(b, 3)}</b>. Parentesi {Q, P} al centro: <b>${it(J, 2)}</b>. ${Math.abs(b / a - 1) < .004 ? 'Permesso: le equazioni di Hamilton mantengono la forma.' : 'Non permesso: l\'area cambia, e le equazioni si guastano.'}`; },
  g: [['Girare la mappa mescola posizione e spinta. L\'area del quadratino resta: è permesso.', {k: 'gira', c: [1.25, .5]}], ['Stirare q e schiacciare p della stessa quantità: ancora permesso.', {k: 'schi'}], ['Stirare solo q: l\'area cresce. Vietato.', {k: 'stir'}], ['Angolo e azione: i cerchi diventano linee dritte, percorse a velocità costante. E l\'area resta.', {k: 'azan'}], ['Con il raggio al posto di J sembra quasi uguale, ma l\'area cambia da punto a punto.', {k: 'pola'}]],
  sf: [['Con «Angolo e raggio», cerca un punto in cui l\'area sembra conservarsi lo stesso.', s => s.k === 'pola' && vic(Math.hypot(...s.c), 1, .05), 'A distanza 1 la parentesi vale 1 per caso. Una trasformazione canonica deve funzionare dappertutto.']]};
L({id: 'canoniche', parte: 'hamilton', t: 'La mappa giusta raddrizza tutto', tc: 'Trasformazioni canoniche e variabili azione-angolo', f: 'canoniche',
  lega: 'Con Lagrange si potevano cambiare le coordinate a piacere. Qui si può di più: mescolare posizione e spinta. Ma con una regola.',
  sem: R`<p>Sulla mappa delle fasi posizione e spinta sono sullo stesso piano. Allora si possono anche <b>mescolare</b>: girare il foglio, stirarlo, usare un angolo e una distanza. La vecchia divisione fra «dove» e «quanto spinge» si perde, e non è un problema.</p>
<p>C'è però una condizione. Liouville ci ha detto che le macchie conservano l'<b>area</b>. Una nuova mappa è buona solo se rispetta le aree anche lei: un quadratino di area 0,25 deve diventare una figura di area 0,25, magari storta. Le trasformazioni che lo fanno si chiamano <b>canoniche</b>.</p>
<h3>A che cosa serve: raddrizzare il movimento</h3>
<p>Una molla, sulla mappa, gira su un cerchio. Scegli come nuove coordinate l'<b>angolo</b> $\varphi$ e la quantità</p>$$J=\frac{q^2+p^2}2$$
<p>I cerchi diventano righe orizzontali. $J$ non cambia mai, e $\varphi$ cresce a velocità costante. Non è rimasto niente da risolvere: il movimento più semplice che esista.</p>
<p>$J$ è l'area del cerchio divisa per $2\pi$. Si chiama <b>azione</b>, come la nostra $S$, perché si misura nelle stesse unità.</p>
<p>Nel 1913, e poi negli anni seguenti, Bohr e Sommerfeld osservarono che negli atomi $J$ non prende valori qualunque: solo multipli interi di un numero piccolissimo, $\hbar$. È il punto da cui comincia il corso di meccanica quantistica.</p>`,
  com: R`<p>Una trasformazione $(q,p)\to(Q,P)$ è <b>canonica</b> se conserva le parentesi di Poisson:</p>
$$\{Q^i,P_j\}=\delta^i_j,\qquad\{Q^i,Q^j\}=\{P_i,P_j\}=0$$
<p>Allora per ogni $H$ le equazioni hanno ancora la forma di Hamilton. In termini della matrice jacobiana $\mathcal M$ la condizione è $\mathcal M J\mathcal M^{\mathsf T}=J$: $\mathcal M$ è <b>simplettica</b>. Con un solo grado di libertà equivale a $\det\mathcal M=1$, cioè a conservare le aree.</p>
<p>Il confronto con la relatività è istruttivo: le trasformazioni di Lorentz soddisfano $\Lambda\,\eta\,\Lambda^{\mathsf T}=\eta$, con $\eta$ simmetrica. Qui la matrice conservata è antisimmetrica.</p>
<div class="uni"><h3>Funzioni generatrici</h3><p>Perché i due principi variazionali siano equivalenti basta che gli integrandi differiscano per un differenziale totale:</p>$$p\,dq-H\,dt=P\,dQ-H'\,dt+dF$$<p>Scegliendo $F=F_1(q,Q,t)$: $p=\partial F_1/\partial q$, $P=-\partial F_1/\partial Q$, $H'=H+\partial F_1/\partial t$. Con una trasformata di Legendre si ottiene $F_2(q,P,t)$: $p=\partial F_2/\partial q$, $Q=\partial F_2/\partial P$. L'identità è $F_2=qP$.</p></div>
<h3>Variabili azione-angolo</h3>
<p>Per un moto periodico con un grado di libertà si definisce</p>
$$J=\frac1{2\pi}\oint p\,dq$$
<p>l'area racchiusa dalla traiettoria, divisa per $2\pi$. L'angolo coniugato avanza uniformemente: $\dot\varphi=\partial H/\partial J=\omega(J)$. La frequenza si trova senza risolvere il moto.</p>
<div class="conto"><h3>Oscillatore</h3><p>Con $H=\frac{p^2}{2m}+\tfrac12m\omega^2q^2=E$ la traiettoria è un'ellisse di semiassi $\sqrt{2mE}$ e $\sqrt{2E/m\omega^2}$. L'area è $2\pi E/\omega$, quindi $J=E/\omega$, $H=\omega J$. L'invariante adiabatico dell'altalena era questo.</p></div>
<div class="uni"><h3>Sistemi integrabili</h3><p>Con $n$ gradi di libertà e $n$ costanti del moto indipendenti in involuzione, $\{F_i,F_j\}=0$, il teorema di Liouville-Arnol'd dice che le superfici di livello compatte sono <b>tori</b> $T^n$, su cui il moto è lineare. Sono casi speciali. Se si perturba un sistema integrabile, il teorema KAM assicura che molti tori sopravvivono, deformati. Gli altri si rompono, e lì nasce il caos.</p></div>
<div class="fis"><h3>Bohr e Sommerfeld</h3><p>La vecchia teoria dei quanti imponeva $J=n\hbar$. Per l'oscillatore dà $E=n\hbar\omega$, giusto a meno dell'energia di punto zero $\tfrac12\hbar\omega$. Per l'atomo di idrogeno dà i livelli esatti di Bohr.</p></div>`,
  q: ['Nella figura «Stira soltanto» allarga q di 1,7 volte. Che cosa succede all\'area del quadratino?', ['Resta uguale', 'Cresce di 1,7 volte', 'Si dimezza'], 1, 'Si allarga da un lato e nessuno la compensa dall\'altro. Per rimediare bisogna schiacciare p, come nella mappa accanto.', {k: 'stir', c: [1.25, .5]}]});

// ============================================================ HAMILTON-JACOBI
const MZ = {vuoto: ['Nel vuoto', () => 0, () => [0, 0]], grav: ['Con la gravità', (x, y) => .42 * y, () => [0, -.42]], centro: ['Un centro che attira', (x, y) => -1 / Math.hypot(x + 1.2 * 0 - .2, y - 1.4), (x, y) => { const a = x - .2, b = y - 1.4, r = Math.hypot(a, b) ** 3; return [-a / r, -b / r]; }]};
FIG.fronti = {nome: 'Onde d\'azione', h: 460, s: [['k', Object.entries(MZ).map(([k, v]) => [k, v[0]])]], c: [['W', 'Quanta azione hanno percorso', .1, 5, .02, 2.2, v => it(v, 2)], ['a', 'Direzione della particella in evidenza', 0, 360, 1, 50, v => it(v, 0) + '°']], dice: 'Trascina attorno alla sorgente per scegliere una particella.',
  raggi(k) {
    this._r = this._r || {}; if (this._r[k]) return this._r[k]; const [, V, F] = MZ[k], x0 = [0, -1.1], E = .5 + V(...x0) + (k === 'centro' ? .35 : 0), R_ = [];
    for (let i = 0; i < 180; i++) { const a = i / 180 * 2 * PI, v0 = Math.sqrt(2 * (E - V(...x0))); let y = [x0[0], x0[1], v0 * Math.cos(a), v0 * Math.sin(a)], W = 0; const P = [[x0[0], x0[1], 0]]; let next = .05; while (W < 5.05 && P.length < 140) { const r = k === 'centro' ? Math.hypot(y[0] - .2, y[1] - 1.4) : 1, h = .01 * Math.min(1, r * r + .02); const u = y[2] ** 2 + y[3] ** 2; y = rk4(y, z => { const f = F(z[0], z[1]); return [z[2], z[3], f[0], f[1]]; }, h); W += (u + y[2] ** 2 + y[3] ** 2) / 2 * h; if (W >= next) { P.push([y[0], y[1], W]); next += .05; } if (r < .06) break; } R_.push(P); } return this._r[k] = R_;
  },
  d(g, w, h, s) {
    const z = Math.min(w / 5.4, h / 4.6), P = p => [w / 2 + p[0] * z, h / 2 - p[1] * z], R_ = this.raggi(s.k), n = R_.length;
    for (let i = 0; i < n; i += 5) Ln(g, R_[i].filter(p => p[2] <= s.W + .01).map(P), '#c6b8ff44', 1.3);
    for (let W = .4; W <= s.W + .001; W += .4) this.fronte(g, R_, W, P, '#7fd6ff88', 1.5); this.fronte(g, R_, s.W, P, K.ac, 4);
    const j = Math.round(s.a / 360 * n) % n, Q = R_[j].filter(p => p[2] <= s.W + .01); Ln(g, Q.map(P), K.oro, 4); const e = Q.length - 1; if (e > 1) { const a = P(Q[e - 1]), b = P(Q[e]), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; Arr(g, ...b, b[0] + u[0] * 46, b[1] + u[1] * 46, K.hot, 4); T(g, 'p', b[0] + u[0] * 60, b[1] + u[1] * 60 + 5, K.hot, 'center', 17); }
    const o = P([0, -1.1]); Dot(g, ...o, 6, '#fff'); if (s.k === 'centro') { const c = P([.2, 1.4]), G = g.createRadialGradient(...c, 1, ...c, 24); G.addColorStop(0, '#fff6cf'); G.addColorStop(.4, '#ffd23f'); G.addColorStop(1, '#ffd23f00'); Dot(g, ...c, 24, G); } T(g, 'linee azzurre: stessa azione. Linee viola: particelle', 14, h - 12, K.dim, 'left', w < 480 ? 11 : 13);
  },
  fronte(g, R_, W, P, c, l) { const i = Math.round(W / .05); let S = []; const fl = () => { if (S.length > 1) Ln(g, S, c, l); S = []; }; let pr = null; for (let j = 0; j <= R_.length; j++) { const p = R_[j % R_.length][i]; if (!p || (pr && Math.hypot(p[0] - pr[0], p[1] - pr[1]) > .45)) fl(); if (p) S.push(P(p)); pr = p; } fl(); },
  m(s, x, y, w, h) { const z = Math.min(w / 5.4, h / 4.6); s.a = Math.round((Math.atan2(h / 2 + 1.1 * z - y, x - w / 2) * 180 / PI + 360) % 360); return true; },
  o(s) { return `${{vuoto: 'I fronti sono cerchi, le particelle vanno dritte.', grav: 'Le particelle cadono e i fronti si deformano. Ma ogni strada li taglia ad angolo retto.', centro: 'Vicino al centro i fronti rallentano e si piegano, come un\'onda che passa in una lente.'}[s.k]} La spinta p è sempre <b>perpendicolare</b> al fronte: p = ∇W.`; },
  g: [['Tante particelle partono da un punto con la stessa energia. Le linee azzurre uniscono quelle che hanno accumulato la stessa azione.', {k: 'vuoto', W: 1.6}], ['Lascio crescere l\'azione: il fronte avanza come un\'onda.', {W: 2.8}], ['Con la gravità. Guarda l\'angolo fra strada gialla e fronte: sempre retto.', {k: 'grav', W: 2.2, a: 60}], ['Attorno a un centro che attira, il fronte si piega e si incrocia.', {k: 'centro', W: 3, a: 80}]],
  sf: [['Con la gravità, trova una particella lanciata in su che alla fine sta cadendo.', s => { const n = 180, Q = FIG.fronti.raggi(s.k)[Math.round(s.a / 2) % n].filter(p => p[2] <= s.W + .01), e = Q.length - 1; return s.k === 'grav' && s.a > 10 && s.a < 170 && e > 2 && Q[e][1] < Q[e - 1][1]; }, 'Ha superato il punto più alto. Il fronte che la accompagna, intanto, ha girato con lei.']]};
L({id: 'jacobi', parte: 'hamilton', t: 'Le particelle come raggi di un\'onda', tc: 'L\'equazione di Hamilton-Jacobi', f: 'fronti',
  lega: 'Eravamo partiti da un raggio di luce. Hamilton, che veniva dall\'ottica, chiude il cerchio.',
  sem: R`<p>Lancia da un punto tante particelle, in tutte le direzioni, con la stessa energia. Ognuna, mentre va, accumula la sua azione. Unisci con una linea tutte quelle che ne hanno accumulata la stessa quantità: ottieni un cerchio che si allarga, un <b>fronte</b>, come quello di un sasso nello stagno.</p>
<p>Ora metti la gravità. Le strade si piegano, il fronte si deforma. Ma c'è una regola che resta sempre: ogni strada taglia i fronti <b>ad angolo retto</b>. La spinta della particella punta sempre dritta fuori dal fronte.</p>
<p>È esattamente quello che fa la luce: i raggi sono perpendicolari alle onde. Hamilton se ne accorse intorno al 1830. Si può descrivere la meccanica in due modi:</p>
<ul><li>con le <b>strade</b> delle particelle, come i raggi di luce;</li><li>con i <b>fronti</b> d'azione, come le onde di luce.</li></ul>
<h3>Una domanda che restò in sospeso</h3>
<p>Per la luce si sapeva che i raggi sono un'approssimazione, e che la cosa vera è l'onda. E per le particelle? Hamilton aveva la matematica pronta, ma nessuna ragione per pensare che ci fosse davvero un'onda.</p>
<p>La ragione arrivò un secolo dopo, con de Broglie e Schrödinger. L'onda c'è.</p>`,
  com: R`<p>Consideriamo l'azione come funzione del punto d'arrivo: $S(q,t)$ è l'azione lungo il moto reale che parte da un punto fissato e arriva in $q$ al tempo $t$. Dalla formula della variazione con estremo mobile:</p>
$$\frac{\partial S}{\partial q^j}=p_j,\qquad\frac{\partial S}{\partial t}=-H$$
<div class="uni"><h3>Perché</h3><p>Fissato il tempo e spostando l'arrivo di $\delta q$, il termine integrale di $\delta S$ si annulla perché il moto è reale, e resta il termine di bordo $p\,\delta q$. Per la seconda, $dS/dt=L$ lungo il moto, ma anche $dS/dt=\partial S/\partial t+p\,\dot q$, quindi $\partial S/\partial t=L-p\dot q=-H$.</p></div>
<p>Sostituendo $p=\partial S/\partial q$ in $H$ si ottiene un'unica equazione alle derivate parziali, l'<b>equazione di Hamilton-Jacobi</b>:</p>
$$\frac{\partial S}{\partial t}+H\!\left(q,\frac{\partial S}{\partial q},t\right)=0$$
<p>Se $H$ non dipende dal tempo, $S=W(q)-Et$, e per una particella</p>
$$\frac{(\nabla W)^2}{2m}+V(\vec r)=E\quad\Longrightarrow\quad|\nabla W|=\sqrt{2m(E-V)}$$
<p>È identica all'<b>equazione dell'iconale</b> dell'ottica, $|\nabla\Psi|=n(\vec r)$, con indice di rifrazione $n\propto\sqrt{E-V}$. I fronti azzurri della figura sono le superfici $W=$ costante, con $W=\int\vec p\cdot d\vec r$.</p>
<div class="uni"><h3>Risolvere un problema: separazione delle variabili</h3><p>Un <b>integrale completo</b> $S(q,\alpha,t)$ con $n$ costanti $\alpha$ genera una trasformazione canonica verso variabili tutte costanti: il moto si ricava da $\partial S/\partial\alpha_j=\beta_j$, senza altre integrazioni. Per Keplero in polari $S=-Et+\ell\varphi+W_r(r)$ con</p>$$W_r=\int\sqrt{2\mu\left(E+\frac kr\right)-\frac{\ell^2}{r^2}}\,dr$$<p>e $\partial S/\partial\ell=$ costante dà direttamente l'orbita. Carter usò lo stesso metodo nel 1968 per trovare la quarta costante del moto attorno a un buco nero di Kerr.</p></div>
<div class="uni"><h3>Verso Schrödinger</h3><p>Se si pone $\psi=e^{iS/\hbar}$ nell'equazione di Schrödinger si ottiene</p>$$\frac{\partial S}{\partial t}+\frac{(\nabla S)^2}{2m}+V=\frac{i\hbar}{2m}\nabla^2S$$<p>Per $\hbar\to0$ il secondo membro sparisce: resta Hamilton-Jacobi. La meccanica classica sta a quella quantistica come l'ottica geometrica sta a quella ondulatoria.</p></div>`,
  q: ['Con la gravità, sposta la particella in evidenza. Che angolo forma la freccia p con il fronte azzurro?', ['Sempre 90°', 'Dipende dalla direzione', 'Diminuisce cadendo'], 0, 'La spinta è la pendenza dell\'azione, e la pendenza è sempre perpendicolare alle linee di livello.', {k: 'grav', W: 2.2, a: 130}]});
}
