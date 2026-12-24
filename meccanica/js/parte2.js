// L'azione: tempo minimo della luce, l'azione di un lancio, un punto alla volta, Eulero-Lagrange, la ricetta, la brachistocrona
'use strict';
{
// ============================================================ IL BAGNINO
const Ba = {A: [0, 40], B: [100, -40], t(x, v, r) { return Math.hypot(x, 40) / v + Math.hypot(100 - x, 40) / r; }, min(v, r) { let a = 0, b = 100; for (let i = 0; i < 60; i++) { const p = a + (b - a) / 3, q = b - (b - a) / 3; this.t(p, v, r) < this.t(q, v, r) ? b = q : a = p; } return (a + b) / 2; }};
FIG.bagnino = {nome: 'La strada più rapida', h: 460, anim: 1,
  c: [['x', 'Dove entri in acqua', 0, 100, .5, 50, v => it(v, 1) + ' m'], ['v', 'Velocità sulla sabbia', 2, 9, .1, 7, v => it(v, 1) + ' m/s'], ['r', 'Velocità in acqua', 1, 9, .1, 2, v => it(v, 1) + ' m/s']],
  dice: 'Trascina il punto bianco lungo la riva.',
  q: (w, h) => ({z: Math.min((w - 60) / 100, h * .58 / 100), x0: 0, y: h * .33}),
  d(g, w, h, s, t) {
    const q = this.q(w, h), x0 = (w - 100 * q.z) / 2, P = (x, y) => [x0 + x * q.z, q.y - y * q.z], H = h * .66, m = Ba.min(s.v, s.r), C = P(s.x, 0);
    let G = g.createLinearGradient(0, 0, 0, q.y); G.addColorStop(0, '#8a6a43'); G.addColorStop(1, '#c79f66'); g.fillStyle = G; g.fillRect(0, 0, w, q.y); G = g.createLinearGradient(0, q.y, 0, H); G.addColorStop(0, '#2b93b0'); G.addColorStop(1, '#0c3a5c'); g.fillStyle = G; g.fillRect(0, q.y, w, H - q.y);
    for (let i = 0; i < 4; i++) { const S = []; for (let x = 0; x <= w; x += 8) S.push([x, q.y + 14 + i * 26 + 3 * Math.sin(x / 26 + t * .9 + i * 2)]); Ln(g, S, '#ffffff22', 1.5); }
    Ln(g, [P(...Ba.A), P(...Ba.B)], '#ffffff66', 1.5, [4, 6]); Ln(g, [P(...Ba.A), P(m, 0), P(...Ba.B)], K.oro, 2, [8, 6]); Ln(g, [P(...Ba.A), C, P(...Ba.B)], '#fff', 3.5);
    const T0 = Ba.t(s.x, s.v, s.r), u = still ? 0 : (t * 6) % (T0 + 6), a = Math.hypot(s.x, 40) / s.v, k = u < a ? u / a : Math.min(1, (u - a) / (T0 - a)); const p = u < a ? P(s.x * k, 40 * (1 - k)) : P(s.x + (100 - s.x) * k, -40 * k); Dot(g, ...p, 7, K.hot);
    Dot(g, ...P(...Ba.A), 7, '#5a1d1d'); T(g, 'bagnino', P(...Ba.A)[0] + 12, P(...Ba.A)[1] + 5, '#2b1508', 'left', 15); Dot(g, ...P(...Ba.B), 7, '#fff'); T(g, 'aiuto!', P(...Ba.B)[0] - 12, P(...Ba.B)[1] + 5, '#fff', 'right', 15); Presa(g, ...C);
    const T1 = [Ba.t(0, s.v, s.r), Ba.t(100, s.v, s.r), Ba.t(m, s.v, s.r)], hi = Math.max(...T1), a2 = Graf(g, [x0, H + 26, 100 * q.z, h - H - 48], [0, 100], [T1[2] - .06 * (hi - T1[2]), hi]);
    a2.f(x => Ba.t(x, s.v, s.r), K.ac, 2.5); Dot(g, ...a2.P(m, T1[2]), 5, K.oro); Dot(g, ...a2.P(s.x, T0), 7, '#fff'); T(g, 'tempo totale, per ogni punto della riva', x0, H + 18, K.dim, 'left', 13);
  },
  m(s, x, y, w, h) { const q = this.q(w, h); s.x = clamp(Math.round((x - (w - 100 * q.z) / 2) / q.z * 2) / 2, 0, 100); return true; },
  o(s) { const m = Ba.min(s.v, s.r), a = s.x / Math.hypot(s.x, 40), b = (100 - s.x) / Math.hypot(100 - s.x, 40); return `Tempo: <b>${it(Ba.t(s.x, s.v, s.r), 2)} s</b>. Il migliore possibile: <b>${it(Ba.t(m, s.v, s.r), 2)} s</b>, entrando a ${it(m, 1)} m.<br>sen θ / v: sulla sabbia <b>${it(a / s.v, 4)}</b>, in acqua <b>${it(b / s.r, 4)}</b>.`; },
  g: [['In linea retta la strada è la più corta, ma si nuota troppo.', {x: 50, v: 7, r: 2}], ['Corri di più sulla sabbia: il tempo scende.', {x: 75}], ['Troppo: ora allunghi inutilmente.', {x: 99}], ['Questo è il punto migliore. Il grafico qui sotto è piatto.', {x: 89.2}], ['Se in acqua vai veloce come sulla sabbia, la strada migliore è quella dritta.', {x: 50, r: 7}]],
  sf: [['Trova il punto della riva che dà il tempo minimo, con velocità diverse sui due lati.', s => Math.abs(s.v - s.r) > .5 && Math.abs(s.x - Ba.min(s.v, s.r)) < .7, 'In quel punto i due valori di sen θ / v diventano uguali. È la legge della rifrazione.']]};
L({id: 'fermat', parte: 'azione', t: 'La luce ha fretta', tc: 'Il principio di Fermat', f: 'bagnino',
  lega: 'Abbiamo imparato a chiedere «e se lo spostassi?» per un punto. Ora chiediamolo per una strada intera.',
  sem: R`<p>Un bagnino vede una persona in difficoltà. Sulla sabbia corre a 7 metri al secondo, in acqua nuota a 2. Per quale punto della riva deve passare?</p>
<p>La strada dritta è la più corta, ma non la più rapida: si nuota troppo. Conviene correre un po' di più e nuotare un po' di meno. Se però si esagera, si perde tempo. Da qualche parte, in mezzo, c'è il punto migliore.</p>
<h3>Come si riconosce il punto migliore</h3>
<p>Guarda il grafico del tempo sotto la spiaggia: è una valle. In fondo la curva è <b>piatta</b>. Vuol dire che se ti sposti di pochissimo il tempo quasi non cambia. È la {{derivata}} uguale a zero.</p>
<p>Questo è il modo giusto di dirlo, e lo useremo sempre: la strada migliore è quella che, <b>se la cambi di un soffio, il risultato non cambia</b>.</p>
<h3>La luce fa lo stesso</h3>
<p>Nel 1662 Pierre de Fermat capì che la luce si comporta come il bagnino. Nell'acqua va più piano che nell'aria, e quando entra piega proprio dell'angolo che rende il viaggio più rapido. Per questo un cucchiaio nel bicchiere sembra spezzato.</p>
<p>Viene spontaneo chiedersi: e i <b>corpi</b>? Un sasso lanciato sceglie anche lui la strada migliore, secondo qualche conto? La risposta è sì. Resta da scoprire quale conto.</p>`,
  com: R`<p>Fra due punti la luce percorre il cammino che rende stazionario il tempo di percorrenza. Con velocità $v_1$ e $v_2$ nei due mezzi, e punto di passaggio $x$:</p>
$$T(x)=\frac{\sqrt{x^2+a^2}}{v_1}+\frac{\sqrt{(d-x)^2+b^2}}{v_2}$$
<p>Annullando la derivata:</p>
$$\frac{x}{v_1\sqrt{x^2+a^2}}-\frac{d-x}{v_2\sqrt{(d-x)^2+b^2}}=0\quad\Longrightarrow\quad\frac{\sin\theta_1}{v_1}=\frac{\sin\theta_2}{v_2}$$
<p>È la <b>legge di Snell</b>, con $n=c/v$. La derivata seconda è positiva, quindi qui si tratta davvero di un minimo.</p>
<h3>Da una funzione a un funzionale</h3>
<p>Con due mezzi l'incognita è un numero, $x$. Se la velocità varia con continuità, $v(x,y)$, l'incognita diventa un'intera curva $y(x)$, e il tempo è un <b>funzionale</b>, cioè una regola che a ogni curva associa un numero:</p>
$$T[y]=\int_{x_1}^{x_2}\frac{\sqrt{1+y'^2}}{v(x,y)}\,dx$$
<p>Cercarne i punti stazionari è il problema del <b>calcolo delle variazioni</b>.</p>
<div class="uni"><h3>Minimo o stazionario?</h3><p>Il principio corretto chiede che il cammino sia <b>stazionario</b>, non per forza minimo. Uno specchio più curvo dell'ellisse con i fuochi nei due punti riflette la luce lungo un cammino che è un massimo rispetto a quelli vicini. La luce non «sceglie»: tutte le onde vicine a un cammino stazionario arrivano in fase e si rinforzano. Ci torneremo nell'ultima parte, dove la stessa spiegazione varrà per la materia.</p></div>
<div class="conto"><h3>Conto svolto</h3><p>Sabbia 7 m/s, acqua 2 m/s, $a=b=40$ m, $d=100$ m. L'equazione dà $x\approx89{,}2$ m. Allora $\sin\theta_1=0{,}912$ e $\sin\theta_2=0{,}261$: i rapporti valgono entrambi circa $0{,}13$ s/m. Il tempo scende da 41,2 s della via dritta a 34,7 s.</p></div>`,
  q: ['Il punto è già nel posto migliore. Se lo sposti di mezzo metro, che cosa succede al tempo?', ['Cambia molto', 'Quasi non cambia', 'Diminuisce'], 1, 'In fondo alla valle la curva è piatta. È il segno con cui si riconosce il punto giusto.', {x: 89.2, v: 7, r: 2}]});

// ============================================================ L'AZIONE DI UN LANCIO
// y = parabola vera + a1 sen(πt/T) + a2 sen(2πt/T) + a3 sen(3πt/T); massa 1 kg, g = 9,8
const TT = 2, GG = 9.8, vera = t => GG / 2 * t * (TT - t), dvera = t => GG / 2 * (TT - 2 * t);
const mod = (a, t) => a.reduce((S, v, k) => S + v * Math.sin((k + 1) * PI * t / TT), 0), dmod = (a, t) => a.reduce((S, v, k) => S + v * (k + 1) * PI / TT * Math.cos((k + 1) * PI * t / TT), 0);
const TH = [.5, 1, 1.5];
// dai tre punti presi con il dito ai tre modi (matrice dei seni ortogonale, a meno di 1/2)
const aModi = e => [1, 2, 3].map(k => TH.reduce((S, t, i) => S + e[i] * Math.sin(k * PI * t / TT), 0) / 2);
FIG.azione = {nome: 'L\'azione di un lancio', h: 480, st: {e: [0, 0, 0]}, b: [['v', 'La strada vera'], ['p', 'Resta fermo a terra'], ['l', 'Vai più in alto']],
  B(s, k) { s.e = k === 'v' ? [0, 0, 0] : TH.map(t => k === 'p' ? -vera(t) : vera(t) * .7); },
  dice: 'Trascina i tre punti in su e in giù. Partenza e arrivo sono fissi: a terra al secondo 0 e al secondo 2.',
  q: (w, h) => [[46, 22, w - 66, h * .5], [0, TT], [-1.5, 10]],
  k(s) { const a = aModi(s.e), y = t => vera(t) + mod(a, t), v = t => dvera(t) + dmod(a, t); return {y, v, l: t => v(t) ** 2 / 2 - GG * y(t), T: integra(t => v(t) ** 2 / 2, 0, TT, 300), V: integra(t => GG * y(t), 0, TT, 300)}; },
  d(g, w, h, s) {
    const q = this.q(w, h), a = Graf(g, ...q), k = this.k(s), b = Graf(g, [46, h * .66, w - 66, h * .28], [0, TT], [-100, 90]);
    a.assi('tempo', 'altezza (metri)'); a.f(vera, K.oro, 2, 0, TT, 120, [7, 6]); a.f(k.y, '#fff', 3.5);
    TH.forEach((t, i) => Presa(g, ...a.P(t, k.y(t)))); for (const t of [0, TT]) Dot(g, ...a.P(t, 0), 6, K.hot);
    const n = 60; for (let i = 0; i < n; i++) { const t = (i + .5) * TT / n, v = clamp(k.l(t), -100, 90), x = b.X(i * TT / n); g.fillStyle = v > 0 ? 'rgba(255,122,89,.75)' : 'rgba(127,214,255,.6)'; g.fillRect(x, Math.min(b.Y(0), b.Y(v)), b.X((i + 1) * TT / n) - x - 1, Math.abs(b.Y(v) - b.Y(0))); }
    b.assi('', 'T − V in ogni istante'); T(g, 'l\'area delle strisce è l\'azione', w - 20, h - 6, K.dim, 'right', 13);
  },
  m(s, x, y, w, h, f) { const q = this.q(w, h), a = Graf(null, ...q); if (f === 0) s.i = TH.map((t, i) => [Math.abs(a.X(t) - x), i]).sort((u, v) => u[0] - v[0])[0][1]; const Y = q[2][0] + (q[0][1] + q[0][3] - y) / q[0][3] * (q[2][1] - q[2][0]); s.e[s.i] = clamp(Y, -1.4, 9.8) - vera(TH[s.i]); if (Math.abs(s.e[s.i]) < .12) s.e[s.i] = 0; return true; },
  o(s) { const k = this.k(s), S = k.T - k.V; return `<div class="numeri"><span>movimento ∫T dt = <b>${it(k.T, 1)}</b></span><span>altezza ∫V dt = <b>${it(k.V, 1)}</b></span></div>Azione S = ${it(k.T, 1)} − ${it(k.V, 1)} = <b>${it(S, 2)} J·s</b>. ${Math.abs(S + 32.013) < .02 ? 'È la più bassa possibile.' : `La strada vera ha −32,01: qui sei <b>${it(S + 32.013, 2)}</b> sopra.`}`; },
  g: [['Un sasso da un chilo, lanciato in su, ricade dopo 2 secondi. La linea gialla è ciò che fa davvero.', {e: [0, 0, 0]}], ['Se stesse fermo a terra: niente movimento, niente altezza, azione zero.', {cmd: 'p'}], ['Più in alto del vero: l\'altezza aiuta, ma deve correre troppo.', {cmd: 'l'}], ['La strada vera è il compromesso con l\'azione più bassa.', {cmd: 'v'}]],
  sf: [['Deforma la strada, poi cerca di riportare l\'azione sotto −31,9 usando solo le mani.', s => { const k = FIG.azione.k(s); s.sp = s.sp || k.T - k.V > -25; return s.sp && k.T - k.V < -31.9; }, 'Sei tornato sulla parabola, senza aver usato nessuna forza: solo un numero da abbassare.']]};
L({id: 'azione1', parte: 'azione', t: 'Il conto della natura', tc: 'Il principio di Hamilton', f: 'azione',
  lega: 'La luce rende minimo il tempo. Un sasso, il tempo ce l\'ha fissato: parte ora e arriva fra due secondi. Che cosa rende minimo?',
  sem: R`<p>Lanci in aria un sasso da un chilo e lo riprendi dopo 2 secondi. Fra la partenza e l'arrivo poteva fare mille cose: restare a terra, schizzare altissimo, fermarsi a metà. Ne fa una sola: sale fino a 4,9 metri e scende.</p>
<p>Prova a dare un voto a ogni strada possibile. A ogni istante calcola</p>$$L=T-V$$
<p>cioè {{energia}} di movimento <b>meno</b> energia di altezza. Poi somma le strisce per tutto il viaggio, come facevi con l'{{integrale}}. Il voto finale si chiama <b>azione</b>:</p>$$S=\int_{t_1}^{t_2}(T-V)\,dt$$
<p>La strada vera è quella che ha l'azione <b>più bassa</b>. Prova con le mani: qualunque deformazione la fa salire.</p>
<h3>Che cosa vuole il sasso</h3>
<p>Leggi il voto così: stare in alto abbassa il conto, perché $V$ si sottrae. Allora conviene salire. Ma per salire e tornare in tempo bisogna correre, e correre alza $T$, con il quadrato della velocità.</p>
<ul><li><b>Fermo a terra:</b> 0 meno 0. Azione 0.</li><li><b>La strada vera:</b> 32 di movimento, 64 di altezza. Azione −32.</li><li><b>Troppo in alto:</b> l'altezza cresce, ma il movimento cresce di più.</li></ul>
<p>La parabola è il compromesso perfetto. E l'abbiamo trovata senza parlare di forze.</p>
<h3>Una precisazione onesta</h3>
<p>Il sasso non fa conti e non conosce il futuro. L'azione è un modo di <b>riconoscere</b> la strada giusta fra tutte. Perché funzioni lo si capisce davvero solo con la meccanica quantistica, e ci arriveremo.</p>`,
  com: R`<p>Ogni sistema meccanico è descritto da una funzione $L(q,\dot q,t)$, la <b>lagrangiana</b>. Fra tutte le curve $q(t)$ con estremi fissati $q(t_1)=q_1$ e $q(t_2)=q_2$, il moto reale rende stazionaria l'<b>azione</b></p>
$$S[q]=\int_{t_1}^{t_2}L(q,\dot q,t)\,dt,\qquad \delta S=0$$
<p>È il <b>principio di Hamilton</b>. Per una particella in un potenziale $L=T-V$.</p>
<div class="uni"><h3>Dimostrazione: per il lancio è proprio un minimo</h3>
<p>Sia $y_0(t)$ la strada vera, con $m\ddot y_0=-mg$, e sia $y=y_0+\eta$ con $\eta(0)=\eta(\tau)=0$. Allora</p>
$$S[y_0+\eta]=S[y_0]+\int_0^\tau(m\dot y_0\dot\eta-mg\,\eta)\,dt+\frac m2\int_0^\tau\dot\eta^2\,dt$$
<p>Si integra per parti il primo termine: $\int m\dot y_0\dot\eta\,dt=[m\dot y_0\eta]_0^\tau-\int m\ddot y_0\eta\,dt=\int mg\,\eta\,dt$. Il pezzo lineare si cancella <b>esattamente</b>, e resta</p>
$$S[y_0+\eta]-S[y_0]=\frac m2\int_0^\tau\dot\eta^2\,dt\ \ge\ 0$$
<p>L'uguaglianza vale solo se $\eta=0$. Nota chi garantisce il segno: è $m>0$. Ci torneremo.</p></div>
<h3>In numeri</h3>
<p>Con $y_0=\tfrac g2t(\tau-t)$ si trova $\int T\,dt=\tfrac{mg^2\tau^3}{24}$ e $\int V\,dt=\tfrac{mg^2\tau^3}{12}$, quindi</p>$$S_0=-\frac{mg^2\tau^3}{24}=-32{,}0\ \text{J·s}\quad(m=1\text{ kg},\ \tau=2\text{ s})$$
<p>Scrivendo la deformazione in serie di seni, $\eta=\sum_ka_k\sin\frac{k\pi t}\tau$, l'eccesso è una somma di quadrati:</p>
$$S-S_0=\frac{m\pi^2}{4\tau}\sum_kk^2a_k^2$$
<p>L'azione è una <b>scodella</b> in infinite dimensioni, più ripida lungo le deformazioni che oscillano di più. La strada vera ne è il fondo. L'eccesso scritto sotto la figura è calcolato proprio così.</p>
<div class="fis"><h3>Che cosa significa</h3><p>Le equazioni di Newton sono locali: date posizione e velocità ora, dicono che cosa succede fra un istante. Il principio di Hamilton è globale: dati gli estremi, seleziona l'intera storia. Sono equivalenti, e le prossime due tappe mostrano come si passa dall'uno all'altro.</p></div>`,
  q: ['Premi «Vai più in alto». L\'altezza media aumenta e V si sottrae. Allora perché l\'azione non scende?', ['Perché cresce di più il movimento', 'Perché la massa cambia', 'Perché il viaggio dura di più'], 0, 'Per andare più su nello stesso tempo bisogna correre di più, e T cresce con il quadrato della velocità.', {cmd: 'l'}]});

// ============================================================ UN PUNTO ALLA VOLTA
const NN = 7, DT = 2 / NN; // 8 punti, 6 liberi
const veroS = i => { const t = i * DT; return GG / 2 * t * (2 - t); };
const Ssp = y => { let S = 0; for (let i = 0; i < NN; i++) S += (y[i + 1] - y[i]) ** 2 / 2 / DT - GG * (y[i] + y[i + 1]) / 2 * DT; return S; };
FIG.spezzata = {nome: 'Un punto alla volta', h: 460, st: {y: [0, 3.2, 1, 5.4, 2.2, 6, 1.6, 0], j: 3}, b: [['u', 'Porta questo punto al suo minimo'], ['g', 'Un giro su tutti i punti'], ['r', 'Scompiglia']],
  best: (s, j) => (s.y[j - 1] + s.y[j + 1]) / 2 + GG * DT * DT / 2,
  B(s, k) { if (k === 'u') s.y[s.j] = this.best(s, s.j); if (k === 'g') for (let i = 1; i < NN; i++) s.y[i] = this.best(s, i); if (k === 'r') s.y = [0, 3.2, 1, 5.4, 2.2, 6, 1.6, 0]; },
  dice: 'Trascina un punto in su e in giù e guarda la parabola a destra.',
  q: (w, h) => w > 520 ? [[40, 22, w * .56, h - 60], [0, 2], [-1, 7.5]] : [[36, 20, w - 56, h * .48], [0, 2], [-1, 7.5]],
  q2: (w, h) => w > 520 ? [w * .56 + 84, 46, w * .44 - 108, h - 100] : [36, h * .62, w - 56, h * .3],
  d(g, w, h, s) {
    const a = Graf(g, ...this.q(w, h)), j = s.j; a.assi('tempo', 'altezza'); a.f(vera, K.oro, 1.5, 0, 2, 100, [6, 6]);
    Ln(g, s.y.map((v, i) => a.P(i * DT, v)), '#fff', 2.5); Ln(g, [a.P((j - 1) * DT, s.y[j - 1]), a.P(j * DT, s.y[j]), a.P((j + 1) * DT, s.y[j + 1])], K.hot, 4);
    s.y.forEach((v, i) => i === j ? Presa(g, ...a.P(i * DT, v), K.hot, 8) : (g._pr && i && i < NN && g._pr.push(a.P(i * DT, v)), Dot(g, ...a.P(i * DT, v), i && i < NN ? 7 : 5, i && i < NN ? '#fff' : K.dim)));
    const f = u => Ssp(s.y.map((v, i) => i === j ? u : v)), b0 = this.best(s, j), r = 5, b = Graf(g, this.q2(w, h), [b0 - r, b0 + r], [f(b0) - 4, f(b0 + r)]);
    b.f(f, K.hot, 2.5); Ln(g, [b.P(b0 - 1.6, f(b0)), b.P(b0 + 1.6, f(b0))], K.oro, 2); Dot(g, ...b.P(clamp(s.y[j], b0 - r, b0 + r), Math.min(f(s.y[j]), f(b0 + r))), 7, '#fff'); const Q = this.q2(w, h); T(g, 'azione totale', Q[0], Q[1] - 10, K.ink, 'left', 14); T(g, 'altezza del punto scelto', Q[0] + Q[2], Q[1] + Q[3] + 18, K.dim, 'right', 13);
  },
  m(s, x, y, w, h, f) { const q = this.q(w, h); if (x > q[0][0] + q[0][2] + 20 || y > q[0][1] + q[0][3] + 24) return false; if (f === 0) s.j = clamp(Math.round((x - q[0][0]) / q[0][2] * NN), 1, NN - 1); s.y[s.j] = clamp(q[2][0] + (q[0][1] + q[0][3] - y) / q[0][3] * 8.5, -.9, 7.4); return true; },
  o(s) { const j = s.j, a = (s.y[j - 1] - 2 * s.y[j] + s.y[j + 1]) / DT / DT; return `Azione di tutta la strada: <b>${it(Ssp(s.y), 2)}</b> (il minimo è ${it(Ssp(Array.from({length: NN + 1}, (_, i) => veroS(i))), 2)}).<br>Accelerazione letta nel punto scelto: <b>${it(a, 1)} m/s²</b>. ${Math.abs(a + GG) < .15 ? 'È quella di Newton, −9,8.' : 'Quella giusta è −9,8.'}`; },
  g: [['Una strada sbagliata, fatta di tratti dritti. Scelgo un punto: a destra vedi l\'azione per ogni sua altezza.', {y: [0, 3.2, 1, 5.4, 2.2, 6, 1.6, 0], j: 3}], ['Lo metto nel fondo della parabola. Guarda l\'accelerazione: è diventata −9,8.', {cmd: 'u'}], ['Lo faccio con tutti, uno dopo l\'altro. Ma spostare un punto rovina un po\' i vicini.', {cmd: 'g'}], ['Un altro giro. La strada si avvicina a quella gialla.', {cmd: 'g'}], ['Ancora uno. Premi tu «Un giro» finché non cambia più niente.', {cmd: 'g'}]],
  sf: [['Porta l\'accelerazione letta in un punto a −9,8 muovendolo a mano.', s => { const a = (s.y[s.j - 1] - 2 * s.y[s.j] + s.y[s.j + 1]) / DT / DT; return Math.abs(a + GG) < .5; }, 'Hai trovato il fondo della sua parabola. Punto più basso dell\'azione e legge di Newton sono la stessa cosa.'], ['Fai arrivare tutta la strada al minimo con i giri.', s => Ssp(s.y) < Ssp(Array.from({length: NN + 1}, (_, i) => veroS(i))) + .02, 'Ogni punto è al suo minimo, quindi in ogni punto vale Newton. La strada è la parabola.']]};
L({id: 'punto', parte: 'azione', t: 'Un punto alla volta', tc: 'Dall\'azione discreta a Newton', f: 'spezzata',
  lega: 'Una strada intera che «sceglie» il minimo sembra magia. Smontiamola: spostiamo un solo punto.',
  sem: R`<p>Dividiamo il viaggio in 7 tratti dritti. Ora la strada non è più una curva misteriosa: sono 6 punti, ognuno con la sua altezza. Partenza e arrivo sono fissi.</p>
<p>Scegli un punto e muovi <b>solo quello</b>. Che cosa cambia nell'azione? Solo i due tratti che lo toccano. Se lo alzi troppo, i due tratti diventano ripidi e il movimento costa. Se lo abbassi troppo, perdi altezza. Il grafico a destra è una parabola con un fondo.</p>
<h3>Che cosa c'è in fondo</h3>
<p>Metti il punto proprio nel fondo e leggi l'accelerazione: viene <b>−9,8</b>. È la gravità. È la legge di Newton.</p>
<p>Ecco il segreto, senza magia: «l'azione è la più bassa possibile» vuol dire «<b>ogni punto</b>, preso da solo, sta nel fondo della sua parabola». E stare nel fondo vuol dire avere l'accelerazione giusta in quell'istante.</p>
<p>Il sasso non deve conoscere il futuro. Rispetta Newton istante per istante, e per questo, alla fine, la somma risulta minima.</p>
<h3>Rimettere a posto tutta la strada</h3>
<p>Se sistemi un punto, i vicini non sono più al loro minimo. Allora fai un giro su tutti, poi un altro. A ogni giro l'azione scende, e la strada storta si stende da sola fino a diventare la parabola.</p>`,
  com: R`<p>Dividiamo il tempo in intervalli $\varepsilon$ e poniamo $q_i=q(t_i)$. L'azione diventa una funzione ordinaria di un numero finito di variabili:</p>
$$S(q_1,\dots,q_{N-1})=\sum_{i=0}^{N-1}\left[\frac m2\frac{(q_{i+1}-q_i)^2}{\varepsilon}-\varepsilon\,\frac{V(q_i)+V(q_{i+1})}2\right]$$
<p>La variabile $q_j$ compare in due soli termini. Derivando rispetto a lei:</p>
$$\frac{\partial S}{\partial q_j}=\frac m\varepsilon\left(2q_j-q_{j-1}-q_{j+1}\right)-\varepsilon V'(q_j)=0$$
<p>Dividendo per $-\varepsilon$ e riordinando:</p>
$$m\,\frac{q_{j+1}-2q_j+q_{j-1}}{\varepsilon^2}=-V'(q_j)$$
<p>Il rapporto a sinistra è la derivata seconda discreta. Per $\varepsilon\to0$ è $m\ddot q=-V'(q)$. <b>La stazionarietà rispetto a un solo punto è la legge di Newton in quell'istante.</b></p>
<div class="conto"><h3>Il punto migliore, in numeri</h3><p>Con la gravità $V'=mg$ e quindi $q_j=\tfrac12(q_{j-1}+q_{j+1})+\tfrac12g\varepsilon^2$: la media dei vicini, più un po'. Con $\varepsilon=2/7$ s il «po'» è 0,40 m. È la formula usata dai pulsanti della figura.</p></div>
<div class="uni"><h3>Quando è un minimo: la matrice delle derivate seconde</h3><p>La matrice hessiana è tridiagonale:</p>$$\frac{\partial^2S}{\partial q_j^2}=\frac{2m}\varepsilon-\varepsilon V''(q_j),\qquad \frac{\partial^2S}{\partial q_j\partial q_{j\pm1}}=-\frac m\varepsilon$$<p>Per intervalli brevi domina la parte cinetica, che è definita positiva se $m>0$. Per tempi lunghi la parte con $V''$ può prevalere in qualche direzione. Per l'oscillatore $V''=m\omega^2$ succede appena la durata supera mezzo periodo, $\tau>\pi/\omega$: oltre quel punto la strada vera è una <b>sella</b>, non un minimo. L'istante critico si chiama <b>punto coniugato</b>, o fuoco cinetico.</p><p>Per questo si dice «azione stazionaria». Che sia minima vale sempre per tratti abbastanza brevi, ed è tutto ciò che serve.</p></div>
<div class="fis"><h3>A che cosa serve oltre alla teoria</h3><p>Gli algoritmi che ricavano il passo numerico da un'azione discreta, detti integratori variazionali, conservano molto bene energia e momento angolare anche dopo milioni di giri. Si usano in meccanica celeste.</p></div>`,
  q: ['Porti il punto scelto nel fondo della sua parabola. Che cosa leggi per l\'accelerazione in quel punto?', ['Zero', 'Circa −9,8 m/s²', 'Dipende dai vicini'], 1, 'I vicini cambiano la posizione del fondo, non l\'accelerazione: quella viene sempre −9,8.', {cmd: 'u'}]});

// ============================================================ EULERO-LAGRANGE
const EL = {molla: {q: t => Math.sin(t), v: t => Math.cos(t), a: t => -Math.sin(t), dL: t => -Math.sin(t), n: 'Molla: L = ½ẋ² − ½x²'}, grav: {q: t => 1.2 * t - .2 * t * t * 1.2, v: t => 1.2 - .48 * t, dL: () => -.48, n: 'Gravità: L = ½ẋ² − gx'}};
FIG.euler = {nome: 'Eulero-Lagrange, istante per istante', h: 460, s: [['k', [['molla', 'Una molla'], ['grav', 'Un lancio']]]],
  c: [['a', 'Quanto deformi la strada', -1, 1, .01, 0, v => it(v, 2)], ['t', 'Istante', .3, 4.7, .01, 1.6, v => it(v, 2) + ' s']], dice: 'Trascina in orizzontale per scegliere l\'istante.',
  // deformazione η = a · sen(πt/5) · t(5−t)/6, nulla agli estremi
  k(s, t) { const E = EL[s.k], e = u => s.a * Math.sin(PI * u / 5) * u * (5 - u) / 6, h = 1e-3, x = u => E.q(u) + e(u), v = u => (x(u + h) - x(u - h)) / 2 / h, acc = (x(t + h) - 2 * x(t) + x(t - h)) / h / h; return {x, v, pd: acc, F: s.k === 'molla' ? -x(t) : -.48}; },
  d(g, w, h, s) {
    const a = Graf(g, [40, 20, w - 60, h * .4], [0, 5], [-2.4, 2.8]), b = Graf(g, [40, h * .55, w - 60, h * .38], [0, 5], [-2.6, 2.6]), k = this.k(s, s.t);
    a.assi('', 'la strada x(t)'); a.f(EL[s.k].q, K.oro, 1.8, 0, 5, 120, [6, 6]); a.f(k.x, '#fff', 3); for (const t of [0, 5]) Dot(g, ...a.P(t, EL[s.k].q(t)), 6, K.hot);
    b.assi('tempo', ''); b.f(t => this.k(s, t).pd, K.hot, 3, .02, 4.98); b.f(t => this.k(s, t).F, K.ac, 3, 0, 5, 120, [9, 5]); T(g, 'd/dt (∂L/∂ẋ)', 44, b.Y(2.6) + 2, K.hot, 'left', 14); T(g, '∂L/∂x', 44 + 116, b.Y(2.6) + 2, K.ac, 'left', 14);
    Ln(g, [[a.X(s.t), 20], [a.X(s.t), h * .93]], '#ffffff44', 1.5, [3, 5]); Presa(g, ...a.P(s.t, k.x(s.t)), '#fff', 6); Dot(g, ...b.P(s.t, clamp(k.pd, -2.6, 2.6)), 6, K.hot); Dot(g, ...b.P(s.t, k.F), 6, K.ac);
  },
  m(s, x, y, w) { s.t = clamp(Math.round((x - 40) / (w - 60) * 500) / 100, .3, 4.7); return true; },
  o(s) { const k = this.k(s, s.t); return `${EL[s.k].n}. In questo istante: d/dt(∂L/∂ẋ) = <b>${it(k.pd, 2)}</b>, ∂L/∂x = <b>${it(k.F, 2)}</b>, differenza <b>${it(k.pd - k.F, 2)}</b>. ${Math.abs(s.a) < .01 ? 'Le due curve si sovrappongono: la strada è quella vera.' : 'Le due curve si staccano: questa strada non può essere percorsa.'}`; },
  g: [['La strada vera di una massa attaccata a una molla. Sotto, i due lati dell\'equazione: coincidono.', {k: 'molla', a: 0}], ['Deformo la strada: i due lati si separano.', {a: .6}], ['Dall\'altra parte: si separano al contrario.', {a: -.6}], ['Lo stesso per un lancio. Il lato azzurro è la gravità, sempre uguale.', {k: 'grav', a: 0}]],
  sf: [['Con la strada deformata di almeno 0,3, trova un istante in cui i due lati sono comunque uguali.', s => Math.abs(s.a) >= .3 && (() => { const k = FIG.euler.k(s, s.t); return Math.abs(k.pd - k.F) < .06; })(), 'Un istante non basta: l\'equazione deve valere in tutti. Per questo la strada è comunque sbagliata.']]};
L({id: 'eulero', parte: 'azione', t: 'L\'equazione che vale per tutto', tc: 'Le equazioni di Eulero-Lagrange', f: 'euler',
  lega: 'Un punto nel fondo della sua parabola dà Newton. Scriviamolo una volta per tutte, per qualunque sistema.',
  sem: R`<p>Con i 6 punti abbiamo visto la regola al lavoro. Ora la vogliamo scritta in modo che funzioni con qualunque coordinata $q$: un'altezza, un angolo, quello che ci pare.</p>
<p>Spostare un punto fa due cose alla $L=T-V$:</p>
<ul><li>cambia la <b>posizione</b> in quell'istante. Quanto cambia $L$ se cambi solo la posizione si scrive $\dfrac{\partial L}{\partial q}$;</li><li>cambia la <b>velocità</b> prima e dopo. Quanto cambia $L$ se cambi solo la velocità si scrive $\dfrac{\partial L}{\partial\dot q}$.</li></ul>
<p>La $\partial$ si legge «de» come la $d$. Avverte che si sta cambiando una cosa sola e si tiene ferma l'altra.</p>
<p>Nel fondo della parabola i due effetti si compensano. Scritto bene, è l'<b>equazione di Eulero-Lagrange</b>:</p>$$\frac{d}{dt}\left(\frac{\partial L}{\partial\dot q}\right)=\frac{\partial L}{\partial q}$$
<h3>Leggiamola con il sasso</h3>
<p>Qui $L=\tfrac12m\dot y^2-mgy$.</p>
<ul><li>A destra: cambiando l'altezza, $L$ cambia di $-mg$. È la <b>forza</b>.</li><li>Dentro la parentesi: cambiando la velocità, $L$ cambia di $m\dot y$. Si chiama <b>quantità di moto</b>.</li></ul>
<p>L'equazione dice: la quantità di moto cambia nel tempo quanto vale la forza. È $m\ddot y=-mg$, Newton.</p>
<p>La differenza è che Newton con gli angoli va riscritto da capo. Questa no: <b>la forma resta la stessa con qualunque coordinata</b>.</p>`,
  com: R`<p>Sia $q(t)$ la strada cercata e $q+\delta q$ una vicina, con $\delta q(t_1)=\delta q(t_2)=0$. Al primo ordine</p>
$$\delta S=\int_{t_1}^{t_2}\left(\frac{\partial L}{\partial q}\,\delta q+\frac{\partial L}{\partial\dot q}\,\delta\dot q\right)dt$$
<p>Poiché $\delta\dot q=\frac d{dt}\delta q$, si integra per parti il secondo termine:</p>
$$\delta S=\left[\frac{\partial L}{\partial\dot q}\,\delta q\right]_{t_1}^{t_2}+\int_{t_1}^{t_2}\left(\frac{\partial L}{\partial q}-\frac d{dt}\frac{\partial L}{\partial\dot q}\right)\delta q\,dt$$
<p>Il primo pezzo è zero perché gli estremi sono fissi. Il secondo deve annullarsi per <b>ogni</b> $\delta q$, quindi la parentesi è nulla in ogni istante:</p>
$$\frac d{dt}\frac{\partial L}{\partial\dot q^j}-\frac{\partial L}{\partial q^j}=0,\qquad j=1,\dots,n$$
<div class="uni"><h3>Perché «per ogni δq» basta: il lemma fondamentale</h3><p>Supponiamo che la parentesi $f(t)$ sia positiva in un istante $t_0$. Per continuità è positiva in un intorno. Si sceglie $\delta q$ positiva in quell'intorno e nulla fuori: allora $\int f\,\delta q\,dt>0$, contro l'ipotesi. Quindi $f\equiv0$. È la versione continua di «muovo un punto solo».</p></div>
<div class="uni"><h3>Vale in tutte le coordinate</h3><p>Se $q=q(Q,t)$ è un cambio di coordinate, l'azione di una strada è lo stesso numero comunque la si descriva. Se è stazionaria in $q$ lo è in $Q$, e l'equazione ha la stessa forma con $\tilde L(Q,\dot Q,t)=L(q(Q,t),\dot q,t)$. Newton in coordinate polari fa comparire termini centrifughi e di Coriolis; qui escono da soli.</p></div>
<h3>La lagrangiana non è unica</h3>
<p>Se si aggiunge a $L$ la derivata totale di una funzione $f(q,t)$, l'azione cambia solo di termini agli estremi, che sono fissi:</p>
$$L'=L+\frac{d}{dt}f(q,t)\ \Longrightarrow\ S'=S+f(q_2,t_2)-f(q_1,t_1)\ \Longrightarrow\ \delta S'=\delta S$$
<p>Le equazioni del moto sono <b>le stesse</b>. Anche moltiplicare $L$ per una costante non cambia niente. Queste due libertà saranno la chiave dell'argomento di Landau.</p>
<div class="fis"><h3>I nomi</h3><p>$p_j=\partial L/\partial\dot q^j$ è il <b>momento coniugato</b> a $q^j$; $\partial L/\partial q^j$ è la forza generalizzata. Per una coordinata cartesiana $p=m\dot x$, per un angolo $p_\theta$ è un momento angolare.</p></div>`,
  q: ['La strada è deformata. Nel grafico in basso, che cosa rivela che non può essere quella vera?', ['Le due curve non coincidono', 'Una delle due curve è negativa', 'La curva calda è più alta'], 0, 'L\'equazione chiede che i due lati siano uguali in ogni istante. Basta un tratto in cui si staccano.', {k: 'molla', a: .6}]});

// ============================================================ LA RICETTA
FIG.ricetta = {nome: 'La ricetta di Lagrange', h: 430, anim: 1, live: 1, st: {q: 1.2, v: 0, pr: false, tr: []},
  s: [['k', [['pend', 'Pendolo'], ['molla', 'Molla'], ['atw', 'Due pesi e una carrucola']]]],
  c: [['a', 'Primo parametro', .5, 3, .05, 1.5, (v, s) => ({pend: 'filo ' + it(v, 2) + ' m', molla: 'massa ' + it(v, 2) + ' kg', atw: 'peso a sinistra ' + it(v, 2) + ' kg'})[s.k]], ['b', 'Secondo parametro', .5, 3, .05, 1, (v, s) => ({pend: 'massa ' + it(v, 2) + ' kg', molla: 'rigidità ' + it(v * 4, 1) + ' N/m', atw: 'peso a destra ' + it(v, 2) + ' kg'})[s.k]]],
  dice: 'Prendi il corpo caldo e lascialo da un altro punto.',
  ch(s, k) { if (k === 'k') { s.q = {pend: 1.2, molla: .8, atw: 0}[s.k]; s.v = 0; s.tr = []; } },
  acc(s) { return s.k === 'pend' ? -9.8 / s.a * Math.sin(s.q) : s.k === 'molla' ? -4 * s.b / s.a * s.q : (s.a - s.b) / (s.a + s.b) * 9.8; },
  TV(s) { return s.k === 'pend' ? [s.b * s.a ** 2 * s.v ** 2 / 2, s.b * 9.8 * s.a * (1 - Math.cos(s.q))] : s.k === 'molla' ? [s.a * s.v ** 2 / 2, 2 * s.b * s.q ** 2] : [(s.a + s.b) * s.v ** 2 / 2, (s.b - s.a) * 9.8 * s.q]; },
  d(g, w, h, s, t) {
    const dt = passo(s, t); if (!s.pr) for (let i = 0; i < 6; i++) { s.v += this.acc(s) * dt / 6; s.q += s.v * dt / 6; }
    if (s.k === 'atw' && Math.abs(s.q) > 1.25) { s.q = 0; s.v = 0; s.tr = []; }
    const [T_, V] = this.TV(s); s.tr.push([T_, V]); if (s.tr.length > 300) s.tr.shift(); const H = h * .66;
    if (s.k === 'pend') { const O = [w / 2, 34], l = s.a / 3 * (H - 70) + 20, P = [O[0] + l * Math.sin(s.q), O[1] + l * Math.cos(s.q)]; Ln(g, [[O[0] - 40, 34], [O[0] + 40, 34]], K.dim, 4); Ln(g, [O, [O[0], O[1] + l]], K.line, 1.5, [4, 5]); Ln(g, [O, P], K.ink, 2.5); g.beginPath(); g.arc(...O, 44, PI / 2 - Math.max(0, s.q), PI / 2 - Math.min(0, s.q)); g.strokeStyle = K.oro; g.lineWidth = 2.5; g.stroke(); T(g, 'θ', O[0] + 58 * Math.sin(s.q / 2) - 4, O[1] + 62 * Math.cos(s.q / 2), K.oro, 'left', 17); if (g._pr) g._pr.push(P); Palla(g, ...P, 11 + 5 * s.b ** .5, K.hot); s.P = O.concat(l); }
    if (s.k === 'molla') { const x0 = 40, c = w * .52, X = c + s.q * w * .22, y = H * .5, n = 14, S = [[x0, y]]; for (let i = 0; i <= n; i++) S.push([x0 + 14 + (X - 50 - x0) * i / n, y + (i % 2 ? 13 : -13) * (i && i < n ? 1 : 0)]); S.push([X - 24, y]); Ln(g, [[x0, y - 50], [x0, y + 34], [w - 30, y + 34]], K.dim, 4); Ln(g, S, K.ac, 2.5); Ln(g, [[c, y - 40], [c, y + 34]], K.line, 1.5, [4, 5]); const r = 16 + 5 * s.a; g.fillStyle = K.hot; g.fillRect(X - 24, y + 32 - 2 * r, 48, 2 * r); if (g._pr) g._pr.push([X, y]); Arr(g, c, y - 46, X, y - 46, K.oro, 2.5); T(g, 'x', (c + X) / 2, y - 54, K.oro, 'center', 17); s.P = [c, w * .22]; }
    if (s.k === 'atw') { const O = [w / 2, 58], r = 32, m = H * .5, dy = s.q * H * .27; g.beginPath(); g.arc(...O, r, 0, 7); g.strokeStyle = K.dim; g.lineWidth = 5; g.stroke(); for (let i = 0; i < 4; i++) { const a = s.q * 3 + i * PI / 4; Ln(g, [[O[0] - r * Math.cos(a), O[1] - r * -Math.sin(a) * -1], [O[0] + r * Math.cos(a), O[1] + r * Math.sin(a) * -1 * -1]], K.line, 2); } for (const [sg, M, c, y] of [[-1, s.a, K.hot, m + dy], [1, s.b, K.ac, m - dy]]) { const z = 18 + 9 * M; Ln(g, [[O[0] + sg * r, O[1]], [O[0] + sg * r, y]], K.ink, 2); g.fillStyle = c; g.fillRect(O[0] + sg * r - z / 2, y, z, z); T(g, it(M, 2) + ' kg', O[0] + sg * (r + z / 2 + 8), y + z / 2 + 5, c, sg < 0 ? 'right' : 'left'); } if (g._pr) g._pr.push([O[0] - r, m + dy + 16]); s.P = [m, H * .27]; }
    const mx = Math.max(1, ...s.tr.map(v => Math.max(Math.abs(v[0]), Math.abs(v[1])))) * 1.05, a = Graf(g, [16, H + 24, w - 32, h - H - 34], [0, 300], [-mx, mx]); a.assi(); Ln(g, s.tr.map((v, i) => a.P(i, v[0])), K.hot, 2); Ln(g, s.tr.map((v, i) => a.P(i, v[1])), K.ac, 2); Ln(g, s.tr.map((v, i) => a.P(i, v[0] - v[1])), K.oro, 2.5); T(g, 'T', 18, H + 16, K.hot); T(g, 'V', 40, H + 16, K.ac); T(g, 'L = T − V', 62, H + 16, K.oro);
  },
  m(s, x, y, w, h) { s.pr = true; s.v = 0; s.tr = []; if (s.k === 'pend') s.q = clamp(Math.atan2(x - s.P[0], y - s.P[1]), -3, 3); if (s.k === 'molla') s.q = clamp((x - s.P[0]) / s.P[1], -1.1, 1.3); if (s.k === 'atw') s.q = clamp((y - s.P[0]) / s.P[1] - .2, -1, 1); return true; }, lascia(s) { s.pr = false; },
  o(s) { return {pend: `L = ½mℓ²θ̇² + mgℓ cos θ → <b>θ̈ = −(g/ℓ) sen θ</b>. Piccole oscillazioni: ${it(2 * PI * Math.sqrt(s.a / 9.8), 2)} secondi. La massa è sparita.`, molla: `L = ½mẋ² − ½kx² → <b>ẍ = −(k/m) x</b>. Periodo: ${it(2 * PI * Math.sqrt(s.a / 4 / s.b), 2)} secondi, qualunque sia l'ampiezza.`, atw: `L = ½(m₁+m₂)ẋ² + (m₁−m₂)gx → <b>ẍ = ${it(this.acc(s), 2)} m/s²</b>. Il tiro della corda non è mai comparso.`}[s.k]; },
  g: [['Il pendolo: un solo numero, l\'angolo. Sotto, T, V e la loro differenza.', {k: 'pend', a: 1.5, b: 1}], ['Cambio la massa: il movimento è identico. Nell\'equazione m si semplifica.', {b: 3}], ['Una molla: qui la massa conta.', {k: 'molla', a: 1, b: 1.5}], ['Due pesi legati da una corda. Uno scende quanto l\'altro sale: basta un numero.', {k: 'atw', a: 1.5, b: 1}]],
  sf: [['Fai oscillare il pendolo con un periodo di circa 3 secondi.', s => s.k === 'pend' && vic(2 * PI * Math.sqrt(s.a / 9.8), 3, .06), 'Serve un filo di circa 2,25 metri. La massa non conta.'], ['Metti la carrucola in equilibrio.', s => s.k === 'atw' && s.a === s.b, 'Pesi uguali: accelerazione zero.']]};
L({id: 'ricetta', parte: 'azione', t: 'La ricetta in quattro passi', tc: 'La ricetta, su tre sistemi', f: 'ricetta',
  lega: 'L\'equazione c\'è. Vediamo quanto è comoda, su cose che si possono toccare.',
  sem: R`<p>Per qualunque sistema la strada è la stessa.</p>
<ol><li><b>Scegli le coordinate.</b> Meno numeri possibile.</li><li><b>Scrivi $T$ e $V$</b> con quelle coordinate.</li><li><b>Fai la differenza</b>, $L=T-V$.</li><li><b>Metti $L$ nell'equazione</b> e leggi l'accelerazione.</li></ol>
<h3>Il pendolo, dall'inizio alla fine</h3>
<ol class="passi-l"><li>Un filo lungo $\ell$: basta l'angolo $\theta$.</li>
<li>Se l'angolo cambia di $\dot\theta$ al secondo, la palla percorre $\ell\dot\theta$ metri al secondo. Quindi $T=\tfrac12m\ell^2\dot\theta^2$. L'altezza sopra il punto più basso è $\ell(1-\cos\theta)$, quindi $V=mg\ell(1-\cos\theta)$. Il {{coseno}} vale 1 quando il filo è verticale: lì l'altezza è zero.</li>
<li>$L=\tfrac12m\ell^2\dot\theta^2-mg\ell(1-\cos\theta)$.</li>
<li>Cambiando la velocità: $m\ell^2\dot\theta$. Cambiando l'angolo: $-mg\ell\sin\theta$. Uguagliando:</li></ol>
$$m\ell^2\ddot\theta=-mg\ell\sin\theta\quad\Rightarrow\quad\ddot\theta=-\frac g\ell\sin\theta$$
<p>La massa si semplifica: due pendoli di peso diverso, stesso filo, battono insieme. Se ne accorse Galileo.</p>
<p>E il tiro del filo? Non l'abbiamo mai nominato. Nelle coordinate giuste non c'è.</p>`,
  com: R`<p>Tre sistemi con un grado di libertà. In ognuno la lagrangiana si scrive in una riga.</p>
<h3>Pendolo</h3>$$L=\tfrac12m\ell^2\dot\theta^2+mg\ell\cos\theta,\qquad \ddot\theta=-\frac g\ell\sin\theta$$
<p>La costante $-mg\ell$ in $V$ è stata omessa: non cambia le equazioni.</p>
<h3>Oscillatore</h3>$$L=\tfrac12m\dot x^2-\tfrac12kx^2,\qquad \ddot x=-\frac km\,x,\qquad \omega=\sqrt{k/m}$$
<h3>Macchina di Atwood</h3>
<p>Corda inestensibile: se $m_1$ scende di $x$, $m_2$ sale di $x$. Trascurando la carrucola:</p>$$L=\tfrac12(m_1+m_2)\dot x^2+(m_1-m_2)gx,\qquad \ddot x=\frac{m_1-m_2}{m_1+m_2}\,g$$
<p>Con Newton servirebbero due equazioni e la tensione $\tau$ da eliminare.</p>
<div class="uni"><h3>E se voglio proprio la tensione? I moltiplicatori di Lagrange</h3><p>Si tengono entrambe le coordinate e si aggiunge il vincolo $f=x_1+x_2-\ell=0$ con un coefficiente incognito $\lambda(t)$:</p>$$L'=\tfrac12m_1\dot x_1^2+\tfrac12m_2\dot x_2^2+m_1gx_1+m_2gx_2+\lambda(x_1+x_2-\ell)$$<p>Le equazioni sono $m_1\ddot x_1=m_1g+\lambda$, $m_2\ddot x_2=m_2g+\lambda$, $\ddot x_1=-\ddot x_2$. Risolvendo:</p>$$\lambda=-\frac{2m_1m_2}{m_1+m_2}\,g$$<p>$\lambda$ è la forza del vincolo: la tensione della corda, diretta verso l'alto. In generale $\sum_\alpha\lambda_\alpha\,\partial f_\alpha/\partial q^j$ è la reazione vincolare lungo $q^j$.</p></div>
<div class="uni"><h3>Un esempio in cui Newton è scomodo: le polari</h3><p>In coordinate polari $T=\tfrac12m(\dot r^2+r^2\dot\varphi^2)$. L'equazione per $r$ dà</p>$$m\ddot r-mr\dot\varphi^2=-\frac{\partial V}{\partial r}$$<p>Il termine $mr\dot\varphi^2$ è la <b>forza centrifuga</b>. Non è stata introdotta: esce dalla derivata di $T$ rispetto a $r$. In termini geometrici è un simbolo di Christoffel della metrica piana in coordinate polari, $\Gamma^r{}_{\varphi\varphi}=-r$.</p></div>`,
  q: ['Nella figura scegli il pendolo e triplichi la massa. Come cambia il tempo di un\'oscillazione?', ['Si allunga', 'Si accorcia', 'Non cambia'], 2, 'T e V crescono insieme, tutti e due di tre volte: nell\'equazione la massa si semplifica.', {k: 'pend', a: 1.5, b: 3}]});

// ============================================================ LA BRACHISTOCRONA
// scivolo da A(0,0) a B(1.6,1), y verso il basso, g = 1. La curva a mano è una Bézier con due maniglie.
const XB = 1.6, YB = 1;
const cic = (() => { let a = .1, b = 2 * PI - .01; const f = p => (p - Math.sin(p)) / (1 - Math.cos(p)) - XB / YB; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; f(m) > 0 ? b = m : a = m; } return {p: a, r: YB / (1 - Math.cos(a))}; })();
const PISTE = {retta: Array.from({length: 401}, (_, i) => [XB * (i / 400) ** 2, YB * (i / 400) ** 2]), ciclo: Array.from({length: 401}, (_, i) => { const p = cic.p * i / 400; return [cic.r * (p - Math.sin(p)), cic.r * (1 - Math.cos(p))]; })};
const mano = m => Array.from({length: 401}, (_, i) => { const u = (i / 400) ** 1.5, v = 1 - u; return [3 * v * v * u * m[0][0] + 3 * v * u * u * m[1][0] + u ** 3 * XB, 3 * v * v * u * m[0][1] + 3 * v * u * u * m[1][1] + u ** 3 * YB]; });
// tempi lungo una spezzata: su ogni tratto l'accelerazione è costante
const tempi = P => { const t = [0]; for (let i = 1; i < P.length; i++) { const v1 = Math.sqrt(2 * Math.max(0, P[i - 1][1])), v2 = Math.sqrt(2 * Math.max(0, P[i][1])), l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); t.push(t[i - 1] + (v1 + v2 > 1e-9 ? 2 * l / (v1 + v2) : 1e3)); } return t; };
const dove = (P, t, u) => { let i = 1; while (i < t.length - 1 && t[i] < u) i++; const k = clamp((u - t[i - 1]) / (t[i] - t[i - 1] || 1), 0, 1); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k]; };
const tR = tempi(PISTE.retta), tC = tempi(PISTE.ciclo), UN = 1 / Math.sqrt(9.8); // con lo scivolo alto 1 metro
FIG.brachi = {nome: 'Lo scivolo più veloce', h: 420, anim: 1, st: {M: [[.05, .55], [.7, 1.25]], t0: -9, va: 0}, b: [['v', 'Via!']],
  B(s) { s.t0 = null; s.va = 1; }, dice: 'Trascina i due punti bianchi e disegna il tuo scivolo. Poi premi «Via!».',
  q: (w, h) => { const z = Math.min((w - 70) / XB, (h - 90) / 1.3); return {z, x: (w - XB * z) / 2, y: 40}; },
  k(s) { if (s.kk !== JSON.stringify(s.M)) { s.kk = JSON.stringify(s.M); const P = mano(s.M); Object.defineProperty(s, 'pp', {value: [P, tempi(P)], configurable: true, enumerable: false}); } return s.pp; },
  d(g, w, h, s, t) {
    const q = this.q(w, h), P = p => [q.x + p[0] * q.z, q.y + p[1] * q.z], [Pm, tm] = this.k(s); if (s.t0 === null) s.t0 = t; const u = (t - s.t0) * .75;
    Ln(g, PISTE.retta.map(P), K.ac, 3); Ln(g, PISTE.ciclo.map(P), K.oro, 3); Ln(g, Pm.map(P), '#fff', 3.5);
    s.M.forEach((m, i) => { Ln(g, [i ? P([XB, YB]) : P([0, 0]), P(m)], '#ffffff55', 1.5, [4, 5]); Presa(g, ...P(m), '#fff', 6); }); Dot(g, ...P([0, 0]), 6, K.hot); T(g, 'A', P([0, 0])[0] - 18, P([0, 0])[1] + 5, K.hot, 'center', 17); Dot(g, ...P([XB, YB]), 6, K.hot); T(g, 'B', P([XB, YB])[0] + 16, P([XB, YB])[1] + 5, K.hot, 'center', 17);
    for (const [p, tt, c] of [[PISTE.retta, tR, K.ac], [PISTE.ciclo, tC, K.oro], [Pm, tm, '#fff']]) { const e = P(dove(p, tt, u)); Palla(g, e[0], e[1] - 8, 9, c); }
    T(g, 'dritto', ...P([.95, .56]), K.ac, 'left', 14); T(g, 'il migliore', P([.42, .86])[0], P([.42, .86])[1], K.oro, 'right', 14);
  },
  m(s, x, y, w, h, f) { const q = this.q(w, h), p = [clamp((x - q.x) / q.z, -.05, XB), clamp((y - q.y) / q.z, .02, 1.28)]; if (f === 0) { const D = s.M.map(m => Math.hypot(m[0] - p[0], m[1] - p[1])); s.i = D[0] < D[1] ? 0 : 1; if (D[s.i] > .25) s.i = -1; } if (s.i < 0) return false; s.M[s.i] = p; s.t0 = -9; return true; },
  o(s) { const [, tm] = this.k(s), a = tR[400] * UN, b = tC[400] * UN, c = tm[400] * UN; return `Scivolo alto 1 metro. Dritto: <b>${it(a, 3)} s</b>. Il migliore: <b>${it(b, 3)} s</b>. Il tuo: <b>${it(c, 3)} s</b>, ${it((c / b - 1) * 100, 1)}% in più del migliore.`; },
  g: [['Tre scivoli da A a B. Quale arriva prima? Premi «Via!».', {M: [[.05, .55], [.7, 1.25]]}], ['La strada più corta è l\'ultima. Conviene prendere velocità subito.', {cmd: 'v'}], ['Troppo profondo: si corre, ma la strada è troppo lunga.', {M: [[-.05, 1.25], [.2, 1.28]]}], ['Riguarda la gara.', {cmd: 'v'}]],
  sf: [['Disegna uno scivolo che perda meno dell\'1% dal migliore.', s => FIG.brachi.k(s)[1][400] / tC[400] < 1.01, 'La tua curva quasi coincide con quella gialla. Vicino al minimo gli errori piccoli costano pochissimo: è la solita curva piatta in fondo alla valle.']]};
L({id: 'brachistocrona', parte: 'azione', t: 'La sfida di Bernoulli', tc: 'La brachistocrona', f: 'brachi',
  lega: 'Trovare la curva che rende minimo un conto. Il metodo è nato proprio da una gara.',
  sem: R`<p>Nel giugno del 1696 Johann Bernoulli lancia una sfida ai matematici d'Europa: due punti, A in alto e B più in basso, di lato. Che forma deve avere lo scivolo perché una pallina, senza attrito, arrivi nel minor tempo?</p>
<p>Non è la linea dritta. Quella è la più corta, ma la pallina parte lenta e ci resta a lungo. Conviene scendere ripidi all'inizio, prendere velocità e poi correre. Se però si scava troppo, la strada si allunga e si perde.</p>
<p>Disegna il tuo scivolo e prova. È lo stesso compromesso del bagnino, solo che ora si sceglie una curva intera.</p>
<h3>La risposta</h3>
<p>La curva migliore è la <b>cicloide</b>: quella disegnata da un punto sul bordo di una ruota che rotola. Arrivarono soluzioni da Leibniz, L'Hôpital, Jakob Bernoulli e da un anonimo inglese. Si racconta che Johann abbia riconosciuto Newton «come si riconosce il leone dall'unghia».</p>
<p>La gara era un gioco, ma il metodo che ne nacque, il calcolo delle variazioni, è quello che Eulero e Lagrange trasformarono nella base di tutta la meccanica. È quello che stai imparando.</p>`,
  com: R`<p>Con $y$ verso il basso, la conservazione dell'energia dà $v=\sqrt{2gy}$. Il tempo è</p>$$T[y]=\int_0^{x_B}\sqrt{\frac{1+y'^2}{2gy}}\,dx$$
<p>È un problema di Eulero-Lagrange con $x$ al posto del tempo e $F(y,y')=\sqrt{(1+y'^2)/y}$.</p>
<div class="uni"><h3>Soluzione</h3><p>$F$ non dipende esplicitamente da $x$, quindi si conserva $y'\frac{\partial F}{\partial y'}-F$, l'analogo dell'energia (lo dimostreremo parlando di simmetrie). Svolgendo:</p>$$y'\frac{\partial F}{\partial y'}-F=\frac{y'^2}{\sqrt{y(1+y'^2)}}-\sqrt{\frac{1+y'^2}y}=-\frac1{\sqrt{y(1+y'^2)}}=\text{costante}$$<p>cioè $y(1+y'^2)=2R$. Ponendo $y=R(1-\cos\varphi)$ si trova $y'=\cot(\varphi/2)$, e quindi $dx=\tan(\varphi/2)\,dy=R(1-\cos\varphi)\,d\varphi$. Integrando:</p>$$x=R(\varphi-\sin\varphi),\qquad y=R(1-\cos\varphi)$$<p>una <b>cicloide</b>. $R$ e l'angolo finale si fissano imponendo il passaggio per $B$.</p></div>
<div class="conto"><h3>Conto svolto</h3><p>Lungo la cicloide $ds=2R\sin(\varphi/2)\,d\varphi$ e $v=2\sqrt{gR}\sin(\varphi/2)$: il tempo è semplicemente $\varphi_B\sqrt{R/g}$. Per la figura, $x_B=1{,}6$ m e $y_B=1$ m, si trova $\varphi_B\approx3{,}18$ e $R\approx0{,}50$ m, quindi $T\approx0{,}72$ s contro $0{,}85$ s della retta.</p></div>
<div class="fis"><h3>Il legame con la luce</h3><p>Bernoulli risolse il problema trattando la pallina come un raggio di luce in un mezzo in cui la velocità cresce come $\sqrt y$, e applicando la legge di Snell strato per strato: $\sin\theta/\sqrt y$ costante. Ottica e meccanica usano la stessa matematica. Hamilton ne farà una teoria.</p></div>
<p>La cicloide ha anche un'altra proprietà: partendo da qualunque altezza si arriva in fondo nello stesso tempo, $\pi\sqrt{R/g}$. La usò Huygens nel 1673 per un pendolo che non sbaglia con l'ampiezza.</p>`,
  q: ['Premi «Via!» e guarda. Chi arriva per ultimo?', ['La pallina sullo scivolo dritto', 'La pallina sullo scivolo giallo', 'La pallina sullo scivolo bianco'], 0, 'La strada più corta non è la più rapida: sulla retta la pallina prende velocità troppo piano.', {M: [[.05, .55], [.7, 1.25]], cmd: 0}]});
}
