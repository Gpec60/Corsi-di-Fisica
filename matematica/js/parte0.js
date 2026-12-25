// Da zero: funzioni, angoli, numero e, limiti (solo percorso Semplice)
'use strict';
{
// ============================================================ LA MACCHINA
const MAC = {q: ['quadrato', x => x * x, 'x²'], d: ['doppio più uno', x => 2 * x + 1, '2x + 1'], s: ['seno', x => 2 * Math.sin(x), '2 sen x'], r: ['uno diviso', x => 1 / x, '1/x']};
FIG.macchina = {nome: 'La macchina dei numeri', h: 440, anim: 1, st: {x: 1.5, tr: []}, s: [['f', [['q', 'x²'], ['d', '2x + 1'], ['s', '2 sen x'], ['r', '1/x']]]], dice: 'Trascina il punto arancione avanti e indietro sulla riga in basso: è il numero che entra.',
  q: (w, h) => Graf(null, [44, 26, w - 70, h - 78], [-3.2, 3.2], [-3.2, 6]),
  d(g, w, h, s) {
    fondo(g, w, h, '#161a44'); const G = this.q(w, h), f = MAC[s.f][1], Q = Graf(g, [44, 26, w - 70, h - 78], [-3.2, 3.2], [-3.2, 6]);
    for (let i = -3; i <= 3; i++) { Ln(g, [Q.P(i, -3.2), Q.P(i, 6)], '#ffffff12', 1); if (i < 3) T(g, it(i), Q.X(i), Q.Y(0) + 16, K.dim, 'center', 12); } for (let j = -3; j <= 6; j++) Ln(g, [Q.P(-3.2, j), Q.P(3.2, j)], '#ffffff12', 1);
    Q.assi('entra: x', 'esce: f(x)'); if (s.f === 'r') { Q.f(f, conA(K.dim, .5), 1.6, -3.2, -.05); Q.f(f, conA(K.dim, .5), 1.6, .05, 3.2); } else Q.f(f, conA(K.dim, .5), 1.6);
    s.tr.forEach(([x], i) => Luce(g, Q.X(x), Q.Y(f(x)), 12, K.ac, .5 * i / s.tr.length)); const y = f(s.x), Y = clamp(Q.Y(y), 6, h - 6);
    Scia(g, [[Q.X(s.x), Q.Y(0)], [Q.X(s.x), Y]], K.a, 2); Scia(g, [[Q.X(s.x), Y], [Q.X(0), Y]], K.ac, 2); Luce(g, Q.X(s.x), Y, 26, K.ac, .8); Dot(g, Q.X(s.x), Y, 5, '#fff'); Presa(g, Q.X(s.x), Q.Y(0), K.a, 8);
    Eti(g, `entra ${it(s.x, 2)}`, Q.X(s.x), Q.Y(0) + 40, K.a, 'center'); Eti(g, isFinite(y) ? `esce ${it(y, 2)}` : 'non esce niente', Q.X(0) + (s.x > 0 ? -10 : 10), clamp(Y, 24, h - 20) + 5, K.ac, s.x > 0 ? 'right' : 'left');
  },
  m(s, x, y, w, h) { const G = this.q(w, h); s.x = clamp(Math.round(((x - 44) / (w - 70) * 6.4 - 3.2) * 20) / 20, -3, 3); s.tr.push([s.x]); if (s.tr.length > 60) s.tr.shift(); return true; }, ch(s, k) { if (k === 'f') s.tr = []; },
  o(s) { const y = MAC[s.f][1](s.x); return `La macchina «${MAC[s.f][2]}» prende <b>${it(s.x, 2)}</b> e restituisce <b>${isFinite(y) ? it(y, 3) : 'niente: dividere per zero non si può'}</b>.`; },
  g: [['Entra 1,5 ed esce il suo quadrato, 2,25. L\'altezza della curva è il numero che esce.', {f: 'q', x: 1.5}], ['Entra −1,5: esce lo stesso numero. Due entrate, una sola uscita.', {x: -1.5}], ['Un\'altra macchina: raddoppia e aggiunge uno. La curva è una retta.', {f: 'd', x: 1}], ['Con 1/x, entrando vicino a zero esce un numero enorme.', {f: 'r', x: .2}]],
  sf: [['Con la macchina x², fai uscire 4.', s => s.f === 'q' && vic(Math.abs(s.x), 2, .03), 'Ci sono due modi: 2 e −2. Una funzione dà una sola uscita per ogni entrata, ma non sempre il contrario.'], ['Con la macchina 2x + 1, fai uscire zero.', s => s.f === 'd' && vic(s.x, -.5, .03), 'Hai risolto un\'equazione, 2x + 1 = 0, muovendo un dito.']]};
L({id: 'macchina', solo: 'sem', parte: 'zero', t: 'Una macchina che trasforma numeri', f: 'macchina', lega: 'Ogni formula di fisica è una macchina. Cominciamo dal guardarne una lavorare.',
  sem: R`<p>Una {{funzione}} è una macchina: metti dentro un numero, ne esce un altro. Se dentro metti sempre lo stesso, esce sempre lo stesso. Tutto qui.</p>
<p>Si scrive $f(x)$ e si legge «effe di ics». La $x$ è quello che entra. $f$ è il nome della macchina. $f(x)$ è quello che esce. La parentesi <b>non</b> è una moltiplicazione.</p>
<h3>Leggere il grafico</h3><p>In orizzontale c'è quello che entra, in verticale quello che esce. Per ogni entrata si sale (o si scende) fino all'uscita e si lascia un puntino. Tutti i puntini insieme fanno la {{grafico|curva}}: è il ritratto della macchina, con tutte le sue risposte in una volta.</p>
<h3>In fisica</h3><p>Entra il tempo, esce la posizione di una macchina: $x(t)$. Entra un posto, esce la temperatura: $T(x)$. Più avanti le macchine diventeranno più strane: mangeranno frecce, o addirittura altre funzioni. L'idea resterà questa.</p>
<h3>Come si legge una formula</h3><ul><li>$x^2$ («ics al quadrato»): $x$ per sé stesso.</li><li>$2x$: due per $x$. Il segno di moltiplicazione si sottintende.</li><li>$\sqrt x$: il numero che, moltiplicato per sé stesso, dà $x$.</li><li>$\sum$ («somma»): aggiungi tutti i pezzi della lista.</li></ul>`,
  q: ['Con la macchina x², porti l\'entrata da 1 a 2. Di quanto cresce l\'uscita?', ['Di 1', 'Di 3', 'Di 2'], 1, 'Da 1 a 4. E da 2 a 3 crescerebbe di 5: la curva sale sempre più ripida. Misurare quella ripidità è il compito della derivata.', {f: 'q', x: 2}]});

// ============================================================ IL CERCHIO
FIG.cerchio = {nome: 'Il giro e l\'onda', h: 440, anim: 1, c: [['a', 'Angolo', 0, 720, 1, 40, v => it(v, 0) + '°']], b: [['v', 'Avvia o ferma']], st: {va: 0}, dice: 'Trascina il punto sul cerchio. A destra compare la sua altezza, giro dopo giro.',
  q: (w, h) => { const r = Math.min(w * .19, h * .3); return [r + 26, h / 2, r]; },
  d(g, w, h, s, t) {
    const dt = passo(s, t); if (s.va) { s.a = (s.a + dt * 70) % 720; } fondo(g, w, h, '#161a44'); const [cx, cy, r] = this.q(w, h), a = s.a * PI / 180, x0 = cx + r + 34, k = (w - x0 - 14) / (4 * PI), x = cx + r * Math.cos(a), y = cy - r * Math.sin(a);
    g.beginPath(); g.arc(cx, cy, r, 0, 7); g.strokeStyle = conA('#c9d0ff', .5); g.lineWidth = 1.5; g.stroke(); Ln(g, [[cx - r - 12, cy], [w - 8, cy]], K.line, 1.2); Ln(g, [[cx, cy - r - 12], [cx, cy + r + 12]], K.line, 1.2);
    const P = [], C = []; for (let i = 0; i <= 260; i++) { const u = a * i / 260; P.push([x0 + u * k, cy - r * Math.sin(u)]); C.push([x0 + u * k, cy - r * Math.cos(u)]); } Ln(g, C, conA(K.b, .7), 1.8, [5, 5]); Scia(g, P, K.a, 2.4);
    for (let i = 1; i <= 4; i++) T(g, ['½ giro', '1 giro', '1½', '2 giri'][i - 1], x0 + i * PI * k, cy + 18, K.dim, 'center', 12);
    g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 24, 0, -a % (2 * PI), true); g.closePath(); g.fillStyle = conA('#c9d0ff', .3); g.fill();
    Ln(g, [[cx, cy], [x, y]], '#fff', 2); Scia(g, [[x, cy], [x, y]], K.a, 3); Scia(g, [[cx, cy], [x, cy]], K.b, 3); Ln(g, [[x, y], [x0 + a * k, y]], conA(K.a, .4), 1, [3, 5]); Luce(g, x0 + a * k, y, 20, K.a, .8); Dot(g, x0 + a * k, y, 4, '#fff'); Presa(g, x, y, '#fff', 7);
    T(g, 'altezza = seno', 14, 22, K.a); T(g, 'spostamento a destra = coseno', 14, 42, K.b);
  },
  m(s, x, y, w, h) { const [cx, cy] = this.q(w, h); let a = Math.atan2(cy - y, x - cx) * 180 / PI, d = ((a - s.a) % 360 + 540) % 360 - 180; s.va = 0; s.a = Math.round(((s.a + d) % 720 + 720) % 720); return true; }, B(s) { s.va = s.va ? 0 : 1; },
  o(s) { const a = s.a * PI / 180; return `Seno <b>${it(Math.sin(a), 2)}</b>, coseno <b>${it(Math.cos(a), 2)}</b>. Strada fatta sul bordo: <b>${it(a, 2)}</b> raggi. Seno² + coseno² = 1, sempre.`; },
  g: [['Il punto è a 40 gradi. Il tratto arancione è la sua altezza: il seno.', {a: 40}], ['In cima: altezza 1, spostamento 0.', {a: 90}], ['Mezzo giro: altezza zero, e siamo tutto a sinistra.', {a: 180}], ['Due giri interi. L\'altezza ha disegnato un\'onda.', {a: 720}]],
  sf: [['Porta il punto dove altezza e spostamento sono uguali e positivi.', s => vic(s.a % 360, 45, 1.5), 'A 45 gradi valgono entrambi 0,707, cioè 1/√2: è la diagonale di un quadrato.'], ['Trova un angolo, oltre il primo giro, in cui l\'altezza è −1.', s => vic(s.a, 630, 2), 'Un giro e tre quarti. Ogni giro intero riporta tutto uguale: il seno si ripete ogni 360 gradi.']]};
L({id: 'cerchio', solo: 'sem', parte: 'zero', t: 'Un giro è un\'onda', f: 'cerchio', lega: 'La seconda macchina più importante della fisica prende un angolo e restituisce un\'altezza.',
  sem: R`<p>Un punto gira su un cerchio di raggio 1. A ogni angolo corrispondono due numeri: quanto è in alto e quanto è a destra. Hanno due nomi.</p><ul><li><b>Altezza</b>: {{seno}}, $\sin\theta$.</li><li><b>Spostamento a destra</b>: {{coseno}}, $\cos\theta$.</li></ul><p>La lettera $\theta$ si legge «teta» ed è il nome che si dà di solito a un angolo.</p>
<h3>Perché seno² + coseno² fa sempre 1</h3><p>Altezza, spostamento e raggio formano un triangolo rettangolo. Il teorema di Pitagora dice che i quadrati dei due lati corti, sommati, danno il quadrato di quello lungo. Il lato lungo è il raggio, che vale 1.</p>
<h3>Misurare gli angoli con la strada</h3><p>Dividere il giro in 360 è un'abitudine babilonese. Per i conti c'è un modo più naturale: dire quanta strada si è fatta lungo il bordo, contata in raggi. Si chiama {{radiante}}. Un giro intero sono $2\pi\approx6{,}28$ raggi, mezzo giro $\pi$, un quarto $\pi/2$.</p>
<h3>Dal giro all'onda</h3><p>Se il punto gira a velocità costante e tu segni la sua altezza man mano che passa il tempo, ottieni un'onda. Per questo seno e coseno compaiono dovunque qualcosa oscilla: corde, luce, pendoli, atomi. Dietro ogni oscillazione c'è un giro, anche se non si vede.</p>`,
  q: ['Il punto è in cima al cerchio, a 90°. Lo sposti di pochissimo. Quale dei due numeri cambia di più?', ['L\'altezza', 'Lo spostamento a destra', 'Cambiano uguale'], 1, 'In cima l\'onda arancione è piatta: l\'altezza quasi non cambia, mentre il punto si muove quasi tutto di lato.', {a: 97}]});

// ============================================================ IL NUMERO e
FIG.numeroe = {nome: 'Crescere a rate', h: 440, c: [['n', 'Quante volte all\'anno si calcolano gli interessi', 0, 3.5, .01, 0, v => it(Math.round(10 ** v), 0)], ['a', 'Interesse in un anno', 10, 150, 5, 100, v => it(v, 0) + '%']], dice: 'Sposta la prima manopola: gli scalini diventano più piccoli e più numerosi.',
  d(g, w, h, s) {
    fondo(g, w, h, '#161a44'); const n = Math.round(10 ** s.n), a = s.a / 100, M = Math.exp(a) * 1.08, Q = Graf(g, [46, 26, w - 66, h - 66], [0, 1], [0, M]); Q.assi('tempo (un anno)', 'euro');
    for (let j = 1; j < M; j++) { Ln(g, [Q.P(0, j), Q.P(1, j)], '#ffffff14', 1); T(g, it(j), 38, Q.Y(j) + 4, K.dim, 'right', 12); } Ln(g, [Q.P(0, Math.exp(a)), Q.P(1, Math.exp(a))], conA(K.ac, .6), 1.3, [6, 6]); Eti(g, `il limite: ${it(Math.exp(a), 4)}`, 60, Q.Y(Math.exp(a)) + 24, K.ac);
    const P = [Q.P(0, 1)], m = Math.min(n, 800); for (let i = 0; i < m; i++) { const u = i / m, v = (1 + a / n) ** (i * n / m), z = (1 + a / n) ** ((i + 1) * n / m); P.push(Q.P((i + 1) / m, v), Q.P((i + 1) / m, z)); } Pol(g, [...P, Q.P(1, 0), Q.P(0, 0)], conA(K.a, .12)); Q.f(x => Math.exp(a * x), conA(K.ac, .7), 1.5); Scia(g, P, K.a, 2.2);
    const f = (1 + a / n) ** n; Luce(g, ...Q.P(1, f), 24, K.a, .9); Dot(g, ...Q.P(1, f), 5, '#fff'); Eti(g, `${it(f, 4)} euro`, Q.X(1) - 12, Q.Y(f) + 28, K.a, 'right');
  },
  o(s) { const n = Math.round(10 ** s.n), a = s.a / 100, f = (1 + a / n) ** n; return `Un euro diventa <b>${it(f, 5)}</b>. Con infinite rate diventerebbe ${it(Math.exp(a), 5)}: mancano ${it(Math.exp(a) - f, 5)}.`; },
  g: [['Interesse del 100%, calcolato una volta sola: un euro diventa due.', {n: 0, a: 100}], ['Due volte all\'anno, metà per volta: anche gli interessi fruttano. Viene 2,25.', {n: .30103}], ['Ogni mese: 2,613.', {n: 1.07918}], ['Tremila volte. Non cresce più: si ferma a 2,718. È il numero e.', {n: 3.5}]],
  sf: [['Con il 100%, supera 2,7 euro.', s => s.a === 100 && Math.round(10 ** s.n) >= 74, 'Servono 74 rate. Da lì in poi si guadagnano solo centesimi: il tetto è 2,71828…'], ['Trova l\'interesse per cui, con tantissime rate, l\'euro raddoppia.', s => vic(s.a, 70, 1) && s.n > 2.5, 'Circa 69%: è 0,693, il logaritmo di 2. Lo stesso numero dà il tempo di dimezzamento di un atomo radioattivo.']]};
L({id: 'numeroe', solo: 'sem', parte: 'zero', t: 'Un numero che si nasconde nella crescita', f: 'numeroe', lega: 'La terza macchina è quella di tutto ciò che cresce in proporzione a quanto è già grande.',
  sem: R`<p>Metti un euro in una banca generosa: 100% di interesse in un anno. A fine anno hai due euro. Chiedi alla banca di darti la metà ogni sei mesi: dopo sei mesi hai 1,50, e il secondo mezzo interesse si calcola su quello. Fine anno: 2,25. Conviene.</p>
<p>E ogni mese? Ogni giorno? Ogni secondo? Verrebbe da pensare che si diventi ricchissimi. Invece no: ci si ferma a <b>2,71828…</b> Questo numero si chiama $e$.</p><p>$$\left(1+\frac1n\right)^n\;\longrightarrow\;e\qquad\text{quando $n$ diventa enorme}$$</p>
<h3>Perché è così importante</h3><p>La curva liscia della figura è l'{{esponenziale}}, $e^x$. Ha una proprietà che nessun'altra ha: <b>cresce esattamente quanto vale</b>. Dove vale 1 cresce di 1 al passo, dove vale 100 cresce di 100.</p>
<p>In natura succede di continuo. I batteri si moltiplicano in proporzione a quanti sono già. Gli atomi radioattivi spariscono in proporzione a quanti ne restano. Il caffè si raffredda in proporzione a quanto è più caldo della stanza. Stessa macchina, $e^{x}$, con segno più o meno.</p>
<h3>La macchina al contrario</h3><p>Il {{log|logaritmo}} fa la domanda inversa: «a che cosa devo elevare $e$ per ottenere questo numero?». Si scrive $\ln$. Trasforma le moltiplicazioni in somme: $\ln(ab)=\ln a+\ln b$.</p>`,
  q: ['Passi da 1000 rate all\'anno a 3000. Che cosa succede all\'euro?', ['Triplica', 'Quasi niente', 'Raddoppia'], 1, 'Da 2,7169 a 2,7178: un millesimo di euro. Ci si avvicina a un tetto senza superarlo. È un limite, ed è l\'argomento della prossima tappa.', {n: 3.477, a: 100}]});

// ============================================================ AVVICINARSI
FIG.pigreco = {nome: 'Archimede stringe il cerchio', h: 430, c: [['n', 'Numero di lati', 3, 96, 1, 6, v => it(v, 0)]], dice: 'Aumenta i lati. Il cerchio resta chiuso fra due poligoni sempre più vicini.',
  d(g, w, h, s) {
    fondo(g, w, h, '#161a44'); const r = Math.min(w * .3, h * .36), x = w / 2, y = h / 2 + 8, n = Math.round(s.n), pol = (R_, d) => Array.from({length: n + 1}, (_, i) => [x + R_ * Math.cos(2 * PI * (i + d) / n - PI / 2), y + R_ * Math.sin(2 * PI * (i + d) / n - PI / 2)]), a = pol(r, 0), b = pol(r / Math.cos(PI / n), .5);
    Pol(g, b, conA(K.b, .16)); Dot(g, x, y, r, '#0c1030'); Pol(g, a, conA(K.a, .28)); g.beginPath(); g.arc(x, y, r, 0, 7); g.strokeStyle = '#fff'; g.lineWidth = 1.6; g.stroke(); Scia(g, a, K.a, 1.8); Scia(g, b, K.b, 1.8);
    if (n < 40) a.forEach(p => Luce(g, ...p, 12, K.a, .8)); T(g, 'poligono dentro', 14, 22, K.a); T(g, 'poligono fuori', w - 14, 22, K.b, 'right');
    const X = v => w * .06 + (v - 2.5) / 2.75 * w * .88; Ln(g, [[X(2.5), h - 16], [X(5.25), h - 16]], K.line, 1.5); const A = n * Math.sin(PI / n), B = n * Math.tan(PI / n); Ln(g, [[X(A), h - 16], [X(B), h - 16]], K.ac, 5); Dot(g, X(A), h - 16, 5, K.a); Dot(g, X(B), h - 16, 5, K.b); Luce(g, X(PI), h - 16, 16, '#ffffff', .9);
  },
  o(s) { const n = s.n, A = n * Math.sin(PI / n), B = n * Math.tan(PI / n); return `π sta fra <b>${it(A, 4)}</b> e <b>${it(B, 4)}</b>. L'incertezza è ${it(B - A, 4)}.`; },
  g: [['Esagono dentro, esagono fuori: π sta fra 3 e 3,46.', {n: 6}], ['Dodici lati: la forbice si chiude.', {n: 12}], ['Novantasei lati, come fece Archimede a mano. π sta fra 3,1410 e 3,1427.', {n: 96}]],
  sf: [['Usa meno lati possibile per stringere π in un intervallo più piccolo di 0,1.', s => { const n = s.n; return n * (Math.tan(PI / n) - Math.sin(PI / n)) < .1 && n <= 14; }, 'Bastano 13 lati. Raddoppiando i lati l\'incertezza diventa quattro volte più piccola.']]};
L({id: 'limite', solo: 'sem', parte: 'zero', t: 'Avvicinarsi quanto si vuole', f: 'pigreco', lega: 'La banca si avvicinava a un numero senza raggiungerlo. Quel gesto ha un nome, ed è la chiave di tutta l\'analisi.',
  sem: R`<p>Quanto è lungo il bordo di un cerchio? Con un righello dritto non si misura. Archimede, nel terzo secolo avanti Cristo, trovò il modo: chiuderlo fra due poligoni, uno dentro e uno fuori. I poligoni hanno lati dritti, e quelli si sanno misurare.</p>
<p>Il bordo del cerchio sta in mezzo. Con sei lati si sa poco. Con novantasei, Archimede arrivò a dire che $\pi$, il rapporto fra bordo e diametro, sta fra $3\frac{10}{71}$ e $3\frac17$.</p>
<h3>Che cos'è un limite</h3><p>Nessun poligono è un cerchio. Ma puoi avvicinarti <b>quanto vuoi</b>: scegli tu un errore, anche un miliardesimo, e c'è un numero di lati che lo batte. Quando è così, si dice che il risultato ha un {{limite}}.</p><p>$$\lim_{n\to\infty}\;n\sin\frac\pi n=\pi$$</p><p>Si legge: «il limite di questa cosa, per $n$ che va all'infinito, è $\pi$». La freccia $\to$ vuol dire «si avvicina a». Il simbolo $\infty$, infinito, non è un numero: è un modo di dire «sempre più grande, senza fermarsi».</p>
<h3>Una sfida, non un mistero</h3><p>La parola infinito fa pensare a qualcosa di vago. Qui è precisissima: è un gioco fra due persone. Una dice un errore, l'altra risponde con un numero di lati. Se la seconda può sempre rispondere, il limite c'è.</p><p>Con questo gioco faremo due cose che sembrano impossibili: misurare la velocità in un istante, e sommare infiniti pezzetti piccolissimi.</p>`,
  q: ['Passi da 12 lati a 24. La striscia gialla in basso, che è l\'incertezza su π, come cambia?', ['Si dimezza', 'Diventa circa quattro volte più corta', 'Resta uguale'], 1, 'Da 0,109 a 0,027. Il doppio della fatica, un quarto dell\'errore: ci si avvicina in fretta.', {n: 24}]});
}
