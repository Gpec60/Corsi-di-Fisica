// Landau: la lagrangiana di una particella libera, la massa e il suo segno, la versione relativistica
'use strict';
{
// ============================================================ QUALI L SONO PERMESSE?
// una strada curva percorsa a velocità variabile; l'azione è calcolata sulla copia spostata o girata
const CU = Array.from({length: 121}, (_, i) => { const u = i / 120, t = 3 * u; return [t, .8 * t - .9, .55 * Math.sin(1.5 * t) + .25 * t - .3]; });
const CAND = {xv: ['x v²', (x, y, a, b) => x * (a * a + b * b)], vx: ['vₓ²', (x, y, a) => a * a], v: ['v', (x, y, a, b) => Math.hypot(a, b)], v2: ['v²', (x, y, a, b) => a * a + b * b], v4: ['v⁴', (x, y, a, b) => (a * a + b * b) ** 2]};
const azC = (P, f) => { let S = 0; for (let i = 1; i < P.length; i++) { const d = P[i][0] - P[i - 1][0]; S += f((P[i][1] + P[i - 1][1]) / 2, (P[i][2] + P[i - 1][2]) / 2, (P[i][1] - P[i - 1][1]) / d, (P[i][2] - P[i - 1][2]) / d) * d; } return S; };
FIG.candidate = {nome: 'Quale L va bene?', h: 400, s: [['k', Object.entries(CAND).map(([k, v]) => [k, 'L = ' + v[0]])]],
  c: [['x', 'Sposta l\'esperimento', -1.5, 1.5, .01, 0, v => it(v, 2)], ['a', 'Gira l\'esperimento', -180, 180, 1, 0, v => it(v, 0) + '°']], dice: 'Trascina di lato per spostare, in verticale per girare.',
  mv(s) { const c = Math.cos(s.a * PI / 180), n = Math.sin(s.a * PI / 180); return CU.map(([t, x, y]) => [t, c * x - n * y + s.x, n * x + c * y]); },
  d(g, w, h, s) {
    const z = Math.min(w / 6.4, h / 4.2), P = p => [w / 2 + p[1] * z, h / 2 - p[2] * z], N = this.mv(s);
    for (let i = -6; i <= 6; i++) { Ln(g, [[w / 2 + i * z, 0], [w / 2 + i * z, h]], i ? '#ffffff0d' : K.line, 1); Ln(g, [[0, h / 2 + i * z], [w, h / 2 + i * z]], i ? '#ffffff0d' : K.line, 1); }
    T(g, 'x', w - 16, h / 2 - 8, K.dim); T(g, 'y', w / 2 + 8, 16, K.dim);
    Ln(g, CU.map(P), '#ffffff66', 2, [6, 6]); Ln(g, N.map(P), K.oro, 4); for (let i = 0; i <= 120; i += 12) Dot(g, ...P(N[i]), 4.5, '#fff'); const e = N[120], f = N[117]; Arr(g, ...P(f), ...P(e), K.oro, 4);
    const S0 = azC(CU, CAND[s.k][1]), S1 = azC(N, CAND[s.k][1]), m = Math.max(Math.abs(S0), Math.abs(S1), .01), ok = Math.abs(S0 - S1) < .01 * Math.max(1, Math.abs(S0)), L0 = w * .32; T(g, 'azione prima', 14, h - 46, K.dim); T(g, 'azione dopo', 14, h - 18, K.dim);
    g.fillStyle = '#ffffff88'; g.fillRect(112, h - 58, Math.abs(S0) / m * L0, 16); g.fillStyle = ok ? K.ver : K.hot; g.fillRect(112, h - 30, Math.abs(S1) / m * L0, 16); T(g, it(S0, 2), 120 + Math.abs(S0) / m * L0, h - 45, K.ink); T(g, it(S1, 2), 120 + Math.abs(S1) / m * L0, h - 17, K.ink);
  },
  m(s, x, y, w, h, f) { if (f === 0) s.p = [x, y, s.x, s.a]; s.x = clamp(Math.round((s.p[2] + (x - s.p[0]) / w * 6.4) * 100) / 100, -1.5, 1.5); s.a = clamp(Math.round(s.p[3] - (y - s.p[1]) * .8), -180, 180); return true; },
  o(s) { const f = CAND[s.k][1], S0 = azC(CU, f), S1 = azC(this.mv(s), f), mosso = Math.abs(s.x) > .05 || Math.abs(s.a) > 2, ok = Math.abs(S0 - S1) < .01 * Math.max(1, Math.abs(S0)); return `${!mosso ? 'Sposta o gira la strada e guarda se l\'azione cambia.' : ok ? `Con <b>L = ${CAND[s.k][0]}</b> non è cambiato niente.` : `Con <b>L = ${CAND[s.k][0]}</b> l'azione è cambiata: questa L distingue un posto o una direzione. Nello spazio vuoto non va bene.`}`; },
  g: [['Lo stesso movimento, fatto qui o un metro più in là. Con L = x v² l\'azione cambia: bocciata.', {k: 'xv', x: 1, a: 0}], ['L = vₓ²: spostare va bene…', {k: 'vx', x: 1, a: 0}], ['…ma girare no. Questa L preferisce una direzione.', {a: 70}], ['Restano quelle fatte solo con la lunghezza della velocità. v² passa le due prove.', {k: 'v2', x: 1, a: 70}], ['Anche v⁴ le passa. Serve ancora qualcosa per scegliere.', {k: 'v4'}]],
  sf: [['Trova una L che resiste allo spostamento ma non al giro.', s => s.k === 'vx' && Math.abs(s.a) > 20, 'vₓ² guarda solo l\'asse x: se giri l\'esperimento se ne accorge.']]};
L({id: 'landau1', parte: 'massa', t: 'Una particella nel vuoto', tc: 'Landau, primo passo: omogeneità e isotropia', f: 'candidate',
  lega: 'Finora T − V l\'abbiamo preso per buono. Landau fa una domanda più profonda: perché proprio ½mv²?',
  sem: R`<p>Lev Landau apre il suo celebre manuale di meccanica in un modo insolito. Non parte da forze e masse. Parte da una particella sola, nello spazio vuoto, e chiede: <b>quale $L$ può avere?</b></p>
<p>Non sappiamo niente di lei. Però sappiamo qualcosa del <b>vuoto</b>:</p>
<ul><li>un posto vale l'altro. Se faccio lo stesso movimento un metro più in là, il conto deve venire uguale. Si dice che lo spazio è <b>omogeneo</b>;</li>
<li>una direzione vale l'altra. Se giro tutto l'esperimento, il conto deve venire uguale. Si dice che lo spazio è <b>isotropo</b>;</li>
<li>un momento vale l'altro. Oggi o domani, stesso conto.</li></ul>
<p>Usiamole come un esame. Una $L$ che contiene la posizione $x$ è bocciata dalla prima regola. Una $L$ che contiene l'ora è bocciata dalla terza. Resta solo la velocità. Ma se conta la velocità verso est più di quella verso nord, la boccia la seconda.</p>
<p>Restano le $L$ fatte solo con <b>quanto</b> si va veloci, non dove né verso dove. Possiamo scriverle usando $v^2$:</p>$$L=\text{qualcosa che dipende solo da }v^2$$
<p>Siamo già molto vicini, e non abbiamo ancora parlato di massa. Passano però l'esame sia $v^2$ sia $v^4$ e infinite altre. Serve una quarta regola.</p>`,
  com: R`<p>È l'argomento dei paragrafi 3 e 4 di <i>Meccanica</i>, primo volume del corso di Landau e Lifšic. La domanda: quale $L(\vec r,\vec v,t)$ può avere una particella libera, in un riferimento inerziale?</p>
<p>In un riferimento inerziale, per definizione, lo spazio è omogeneo e isotropo e il tempo è omogeneo. Allora:</p>
<ul><li><b>omogeneità dello spazio</b>: $L$ non può contenere $\vec r$ esplicitamente;</li><li><b>omogeneità del tempo</b>: $L$ non può contenere $t$;</li><li><b>isotropia</b>: $L$ non può dipendere dalla direzione di $\vec v$, ma solo dal suo modulo, cioè da $v^2=\vec v\cdot\vec v$.</li></ul>
$$L=L(v^2)$$
<h3>Una conseguenza immediata: la legge d'inerzia</h3>
<p>Poiché $\partial L/\partial\vec r=0$, l'equazione di Lagrange dà</p>
$$\frac d{dt}\frac{\partial L}{\partial\vec v}=0\quad\Longrightarrow\quad\frac{\partial L}{\partial\vec v}=2L'(v^2)\,\vec v=\text{costante}$$
<p>dove $L'$ è la derivata rispetto a $v^2$. Questa quantità dipende solo da $\vec v$, quindi anche $\vec v$ è costante. In un riferimento inerziale una particella libera va dritta a velocità costante: la prima legge di Newton è diventata un <b>teorema</b> sulla simmetria dello spazio.</p>
<div class="uni"><h3>Un dettaglio: perché «esplicitamente»?</h3><p>Dire che le equazioni del moto non cambiano per traslazione è un po' più debole che dire che $L$ non cambia: $L$ potrebbe cambiare di una derivata totale $\frac d{dt}f(\vec r,t)$. Landau usa questa libertà solo per i cambi di riferimento, nel passo successivo. Per le traslazioni un termine come $\vec E\cdot\vec r$, che descrive un campo di forze uniforme, darebbe equazioni invarianti pur non lasciando invariata $L$: viene escluso perché segnala una direzione privilegiata, contro l'isotropia.</p></div>
<div class="uni"><h3>E una potenza della velocità diversa da 2?</h3><p>$L=v^4$ rispetta omogeneità e isotropia, e per una particella isolata dà ancora il moto rettilineo uniforme. A questo livello non si può scartare. Serve il confronto fra due osservatori in moto: il principio di relatività di Galileo.</p></div>`,
  q: ['Nella figura scegli L = vₓ² e gira l\'esperimento di 90°. Che cosa succede all\'azione?', ['Resta uguale', 'Cambia'], 1, 'Quella L conta solo la velocità lungo x. Girando la strada, il movimento passa sull\'altro asse e il conto cambia.', {k: 'vx', x: 0, a: 90}]});

// ============================================================ DUE OSSERVATORI
// moto in una dimensione da x=0 a x=4 in 4 secondi; la seconda strada passa per (2, h)
FIG.galileo = {nome: 'Due strade, due osservatori', h: 440, s: [['k', [['2', 'L = v²'], ['4', 'L = v⁴'], ['3', 'L = |v|³']]]],
  c: [['u', 'Velocità del treno su cui sale il secondo osservatore', -2, 2, .05, 0, v => it(v, 2)], ['p', 'Gomito della strada calda', -2, 6, .05, 4.5, v => it(v, 2)]], dice: 'Trascina il gomito della strada calda.',
  S(k, p, u) { const f = v => Math.abs(v) ** +k; return 2 * f(p / 2 + u) + 2 * f((4 - p) / 2 + u); },
  d(g, w, h, s) {
    const W = w > 520, a = Graf(g, W ? [36, 24, w * .5 - 40, h - 64] : [30, 22, w - 50, h * .48], [0, 4], [-6, 12]); a.assi('tempo', 'x′, vista dal treno');
    const G = p => [a.P(0, 0), a.P(2, p + 2 * s.u), a.P(4, 4 + 4 * s.u)], q = G(s.p); Ln(g, G(2), K.ac, 4); Ln(g, q, K.hot, 4); Dot(g, ...q[0], 6, '#fff'); Dot(g, ...q[2], 6, '#fff'); Presa(g, ...q[1], K.hot, 7);
    const D = [2, s.p].map(p => this.S(s.k, p, s.u) - this.S(s.k, p, 0)), m = Math.max(4, ...D.map(Math.abs)) * 1.15, x0 = W ? w * .56 : 30, L0 = W ? w * .42 : w - 50, y0 = W ? 70 : h * .62;
    T(g, 'quanto cambia l\'azione salendo sul treno', x0, y0 - 22, K.ink, 'left', W && w < 640 ? 12 : 14); const c = x0 + L0 / 2; Ln(g, [[c, y0 - 8], [c, y0 + 116]], K.line, 1.5);
    D.forEach((v, i) => { const y = y0 + i * 58, k = v / m * L0 / 2; g.fillStyle = i ? K.hot : K.ac; g.fillRect(Math.min(c, c + k), y, Math.max(2, Math.abs(k)), 26); T(g, (i ? 'strada calda: ' : 'strada azzurra: ') + it(v, 2), x0, y + 44, i ? K.hot : K.ac); });
    const ok = Math.abs(D[0] - D[1]) < .02; if (s.u) T(g, ok ? 'uguale per tutte e due' : 'diverso: il treno rimescola le strade', x0, y0 + 142, ok ? K.ver : K.oro, 'left', 14);
  },
  m(s, x, y, w, h) { const W = w > 520, b = W ? [24, h - 64] : [22, h * .48]; s.p = clamp(-6 + (b[0] + b[1] - y) / b[1] * 18 - 2 * s.u, -2, 6); if (y > b[0] + b[1] + 30 || (W && x > w * .54)) return false; return true; },
  o(s) { const D = [2, s.p].map(p => this.S(s.k, p, s.u) - this.S(s.k, p, 0)); return !s.u ? 'Il treno è fermo: i due osservatori vedono la stessa cosa. Fallo partire.' : Math.abs(D[0] - D[1]) < .02 ? `Le due azioni cambiano <b>della stessa quantità</b>, ${it(D[0], 2)}. La gara fra le strade resta quella di prima: i due osservatori scelgono la stessa vincente.` : `Una cambia di ${it(D[0], 2)}, l'altra di ${it(D[1], 2)}. I due osservatori non farebbero la stessa classifica.`; },
  g: [['Due modi di andare da x = 0 a x = 4 in quattro secondi: diritto, o con un gomito.', {k: '2', u: 0, p: 4.5}], ['Salgo su un treno. Le linee si inclinano tutte e due. Con v² le azioni cambiano della stessa quantità.', {u: 1}], ['Muovo il gomito: la quantità è sempre la stessa.', {p: 6}], ['Ora provo con v⁴. I due cambiamenti sono diversi.', {k: '4', p: 5}], ['E con |v|³? Diversi anche qui. Solo v² passa.', {k: '3'}]],
  sf: [['Con L = v⁴, trova un gomito per cui le due azioni cambiano in modo diverso.', s => s.k === '4' && s.u && Math.abs(s.p - 2) > .6, 'Basta che la strada non sia dritta. Con v² invece non ci riesci in nessun modo.']]};
L({id: 'landau2', parte: 'massa', t: 'Perché proprio v al quadrato', tc: 'Landau, secondo passo: Galileo', f: 'galileo',
  lega: 'Fra v², v⁴ e tutte le altre deve sceglierne una. L\'ultimo esame lo scrive Galileo.',
  sem: R`<p>La quarta regola è di Galileo: chi sta su un treno che va liscio vede <b>le stesse leggi</b> di chi sta a terra. Se per me la strada giusta è una, deve esserlo anche per lui.</p>
<p>Attenzione a che cosa vuol dire. I due vedono velocità diverse, quindi <b>i voti possono cambiare</b>. Quello che non può cambiare è la <b>classifica</b>. Se salendo sul treno tutte le strade guadagnano 10 punti, chi era ultimo resta ultimo. Se una guadagna 10 e un'altra 30, la classifica può ribaltarsi.</p>
<h3>Con i numeri</h3>
<p>Due strade portano da 0 a 4 metri in quattro secondi. Quella dritta va sempre a 1. L'altra va a 2 per due secondi e a 0 per gli altri due. Il treno aggiunge 1 a tutte le velocità.</p>
<ul><li><b>Con $v^2$.</b> Dritta: prima 1·4 = 4, poi 4·4 = 16. Guadagna <b>12</b>. Spezzata: prima 4·2 + 0 = 8, poi 9·2 + 1·2 = 20. Guadagna <b>12</b>. Uguale.</li>
<li><b>Con $v^4$.</b> Dritta: da 4 a 64, guadagna <b>60</b>. Spezzata: da 32 a 164, guadagna <b>132</b>. Diverso.</li></ul>
<p>Perché il quadrato funziona? Perché $(v+u)^2=v^2+2vu+u^2$. Il pezzo aggiunto contiene $v$ solo una volta, e la somma delle $v$ lungo la strada è la distanza totale: uguale per tutte le strade.</p>
<p>Quindi, per una particella nel vuoto:</p>$$L=\text{(un numero)}\cdot v^2$$
<p>Quel numero si chiama <b>metà della massa</b>. La massa entra in scena così: non come «quantità di materia», ma come l'unico numero che lo spazio e Galileo lasciano libero.</p>`,
  com: R`<p>Sia $K'$ in moto con velocità infinitesima $\vec\varepsilon$ rispetto a $K$, così che $\vec v'=\vec v+\vec\varepsilon$. Le equazioni del moto devono avere la stessa forma nei due riferimenti, quindi $L(v'^2)$ può differire da $L(v^2)$ solo per una derivata totale. Al primo ordine</p>
$$L(v'^2)=L(v^2+2\vec v\cdot\vec\varepsilon)=L(v^2)+\frac{\partial L}{\partial v^2}\,2\,\vec v\cdot\vec\varepsilon$$
<p>Il secondo termine è la derivata totale di una funzione di $\vec r$ e $t$ <b>solo se è lineare in $\vec v$</b>. Quindi $\partial L/\partial v^2$ non può dipendere da $v$: è una costante. Chiamandola $m/2$,</p>
$$\boxed{\,L=\tfrac12\,m\,v^2\,}$$
<div class="uni"><h3>Verifica per una velocità finita</h3><p>Con $\vec v'=\vec v+\vec V$:</p>$$L'=\tfrac12m(\vec v+\vec V)^2=L+\frac d{dt}\left(m\,\vec r\cdot\vec V+\tfrac12mV^2t\right)$$<p>La differenza è una derivata totale anche per $\vec V$ finita. L'azione cambia di $m(\vec r_2-\vec r_1)\cdot\vec V+\tfrac12mV^2(t_2-t_1)$, uguale per tutte le strade con gli stessi estremi. È ciò che mostrano le barre della figura, con $m/2=1$.</p></div>
<div class="uni"><h3>Più particelle</h3><p>$L$ è additiva: per sistemi che non interagiscono $L=\sum_a\tfrac12m_av_a^2$. Solo con l'additività le masse acquistano significato: moltiplicare $L$ per una costante non cambia le equazioni, quindi per una sola particella $m$ non si può misurare. Contano i <b>rapporti fra le masse</b>. Tieni a mente questo fatto: serve nella prossima tappa.</p><p>L'interazione si aggiunge come una funzione delle posizioni: $L=\sum_a\tfrac12m_av_a^2-V(\vec r_1,\vec r_2,\dots)$. Il meno è una convenzione che rende $V$ l'energia potenziale: le equazioni diventano $m_a\dot{\vec v}_a=-\partial V/\partial\vec r_a$.</p></div>
<div class="fis"><h3>Che cosa abbiamo usato</h3><p>Solo simmetrie: traslazioni, rotazioni, trasformazioni di Galileo. La massa è il parametro che resta. In linguaggio moderno: $L$ cambia per una derivata totale perché l'algebra del gruppo di Galileo ammette un'estensione centrale, e la carica centrale è $m$. In relatività ristretta il gruppo è quello di Poincaré, la massa è un suo invariante, e la derivata totale non servirà più.</p></div>`,
  q: ['Con L = v² metti in moto il treno e sposta il gomito. Che cosa fanno le due barre?', ['Restano uguali fra loro', 'La calda diventa più lunga', 'Si annullano'], 0, 'Il guadagno dipende solo da partenza e arrivo, che sono gli stessi. Per questo la classifica non cambia.', {k: '2', u: 1, p: 5.5}]});

// ============================================================ IL SEGNO DELLA MASSA
const Sm = (m, x) => m / 2 * (x * x / 5 + (10 - x) ** 2 / 5);
// azione con due deformazioni: x = 2t + a·sen(πt/10) + b·sen(2πt/10)
const Sab = (m, a, b) => m / 2 * 40 + m * PI * PI / 40 * (a * a + 4 * b * b);
FIG.segno = {nome: 'Il segno della massa', h: 450, anim: 1, live: 1, st: {a: 14, b: 6, ry: .6, rx: .5, roll: 0},
  s: [['k', [['linea', 'La strada e il voto'], ['valle', 'Tutte le strade insieme']]]],
  c: [['M', 'Massa', -3, 3, .5, 2, v => it(v, 1) + ' kg'], ['x', 'Dove arrivi a metà viaggio', -45, 55, .5, 55, v => it(v, 1) + ' m']],
  b: [['r', 'Lascia che cerchi il minimo'], ['z', 'Ricomincia']],
  B(s, k) { if (k === 'r') s.roll = 1; else { s.roll = 0; s.x = 40; s.a = 14; s.b = 6; } }, ch(s, k) { if (k === 'x' || k === 'M' || k === 'k') s.roll = 0; },
  dice: 'Trascina il punto caldo in su e in giù. Nella vista «Tutte le strade insieme» trascina per girare.',
  d(g, w, h, s, t) {
    const dt = passo(s, t);
    if (s.roll) { // discesa lungo la pendenza dell'azione
      if (s.k === 'linea') { s.x -= s.M * (2 * s.x - 10) / 5 * dt * 1.6; if (s.x > 55 || s.x < -45 || Math.abs(s.x - 5) < .02) { s.x = clamp(Math.abs(s.x - 5) < .05 ? 5 : s.x, -45, 55); s.roll = 0; } }
      else { const k = s.M * dt * .9; s.a -= k * s.a; s.b -= k * 4 * s.b * .5; if (Math.hypot(s.a, s.b) > 26 || Math.hypot(s.a, s.b) < .05) s.roll = 0; }
    }
    if (s.k === 'valle') { this.d3(g, w, h, s); return; }
    const W = w > 520, a = Graf(g, W ? [40, 24, w * .5 - 44, h - 70] : [34, 20, w - 54, h * .44], [0, 10], [-50, 60]); a.assi('tempo (s)', 'posizione (m)');
    Ln(g, [a.P(0, 0), a.P(10, 10)], K.oro, 2, [7, 6]); Ln(g, [a.P(0, 0), a.P(5, s.x), a.P(10, 10)], '#fff', 4); Dot(g, ...a.P(0, 0), 6, '#fff'); Dot(g, ...a.P(10, 10), 6, '#fff'); T(g, 'arrivo: 10 m', a.X(10), a.Y(10) - 12, K.dim, 'right', 13); Presa(g, ...a.P(5, s.x), K.hot, 8);
    const R_ = 290 * Math.max(.5, Math.abs(s.M)), b = Graf(g, W ? [w * .56, 40, w * .42, h - 86] : [34, h * .56, w - 54, h * .37], [-45, 55], s.M > 0 ? [-.1 * R_, R_ * 1.9] : [-R_ * 1.9, .1 * R_]);
    b.f(x => Sm(s.M, x), s.M > 0 ? K.ver : s.M < 0 ? K.hot : K.dim, 3); b.assi('', ''); T(g, 'azione', b.X(-45), b.Y(s.M > 0 ? R_ * 1.9 : .1 * R_) - 8, K.ink); T(g, 'punto a metà viaggio', b.X(55), b.Y(s.M > 0 ? -.1 * R_ : -R_ * 1.9) + 18, K.dim, 'right', 13);
    if (s.M) { Ln(g, [b.P(5, 0), b.P(5, Sm(s.M, 5))], K.oro, 1.5, [4, 4]); Dot(g, ...b.P(5, Sm(s.M, 5)), 5, K.oro); } Palla(g, b.X(s.x), b.Y(Sm(s.M, s.x)) - (s.M < 0 ? 9 : 9), 9, '#fff');
  },
  d3(g, w, h, s) {
    const z = Math.min(w / 5, h / 3.9), ca = Math.cos(s.ry), sa = Math.sin(s.ry), ce = Math.cos(s.rx), se = Math.sin(s.rx), H = (a, b) => s.M / 3 * (a * a + 4 * b * b) * .75, P = ([x, y, q]) => { const X = x * ca - y * sa, Y = x * sa + y * ca; return [w / 2 + X * z, h * (s.M > 0 ? .68 : s.M < 0 ? .3 : .5) - (Y * se + q * ce) * z, Y * ce - q * se]; };
    const px = s.a / 14, py = s.b / 14, c = s.M > 0 ? [.05, .30, .20, 0] : s.M < 0 ? [.50, .12, .05, 0] : [.2, .2, .24, 0], Rm = 1.55, X = (u, v) => { const r = Rm * u, f = v * 2 * PI, x = r * Math.cos(f), y = r * Math.sin(f) * .62; return [x, y, H(x, y)]; };
    if (SC.ok) { const O = SC.orto(P, w, h), B = []; const v = s.M < 0 ? .09 : .09; SC.palla(B, [px, py, H(px, py) + v], .09, [1, .95, .8, .5], 14); SC.palla(B, [0, 0, .03], .05, [1, .7, .1, .8], 10); SC.solidi(g, [0, 0, w, h], O.M, [{v: SC.pelle(X, 26, 64, () => c, (u, v) => [u * 9, v * 24])}, {v: B}], {orto: 1, occ: O.occ, luce: [-.5, -.3, .75]}); SC.alone(g, w, h, .3); }
    else { for (let i = 1; i <= 8; i++) Ln(g, Array.from({length: 61}, (_, j) => P(X(i / 8, j / 60))), s.M > 0 ? '#3f8a6c' : '#a34a32', 1.5); for (let j = 0; j < 16; j++) Ln(g, [0, .25, .5, .75, 1].map(u => P(X(u, j / 16))), s.M > 0 ? '#3f8a6c' : '#a34a32', 1); const q = P([px, py, H(px, py)]); Dot(g, q[0], q[1], 8, '#fff'); const o = P([0, 0, 0]); Dot(g, o[0], o[1], 6, K.oro); }
    T(g, s.M > 0 ? 'una scodella: c\'è un fondo' : s.M < 0 ? 'una collina: non c\'è nessun fondo' : 'massa zero: tutto piatto', 16, 26, K.ink, 'left', 16); T(g, 'ogni punto della superficie è una strada; l\'altezza è la sua azione', 16, h - 12, K.dim, 'left', w < 480 ? 11 : 13);
  },
  m(s, x, y, w, h, f) { if (s.k === 'valle') { if (f === 0) s.p = [x, y, s.ry, s.rx]; s.ry = s.p[2] + (x - s.p[0]) * .01; s.rx = clamp(s.p[3] + (y - s.p[1]) * .006, .1, 1.3); return true; } const W = w > 520, b = W ? [24, h - 70] : [20, h * .44]; if (W ? x > w * .54 : y > b[0] + b[1] + 24) return false; s.roll = 0; s.x = clamp(Math.round((-50 + (b[0] + b[1] - y) / b[1] * 110) * 2) / 2, -45, 55); if (Math.abs(s.x - 5) < 1.2) s.x = 5; return true; },
  o(s) {
    if (s.k === 'valle') return `Azione della strada scelta: <b>${it(Sab(s.M, s.a, s.b), 1)} J·s</b>. Della via dritta: <b>${it(Sab(s.M, 0, 0), 1)}</b>. ${s.M > 0 ? 'La pallina, lasciata andare, si ferma sulla via dritta.' : s.M < 0 ? 'La pallina, lasciata andare, scappa: esiste sempre una strada con un voto più basso.' : 'Senza massa tutte le strade hanno voto zero.'}`;
    const S = Sm(s.M, s.x), S0 = Sm(s.M, 5); return `Prima metà a ${it(s.x / 5, 1)} m/s, seconda a ${it((10 - s.x) / 5, 1)} m/s. Azione: <b>${it(S, 0)} J·s</b>. Via dritta: <b>${it(S0, 0)} J·s</b>. ${s.M > 0 ? (S > S0 + .01 ? 'Il giro costa di più.' : 'Sei nel minimo.') : s.M < 0 ? (S < S0 - .01 ? '<b>Il giro costa di meno.</b> E un giro più grande, ancora meno.' : 'Sei in cima alla collina: qualunque giro è più basso.') : ''}`; },
  g: [['Massa 2 kg, da 0 a 10 metri in 10 secondi. Con un giro fino a 55 metri il voto è 1010.', {k: 'linea', M: 2, x: 55}], ['La via dritta: voto 10. È il fondo della valle.', {x: 5}], ['Ora massa −2 kg. La valle si rovescia. La via dritta vale −10 ed è in cima.', {M: -2, x: 5}], ['Il giro fino a 55 metri vale −1010: molto più basso. E si può fare un giro ancora più lungo.', {x: 55}], ['Tutte le strade insieme, con massa positiva: una scodella.', {k: 'valle', M: 2, a: 14, b: 6}], ['Con massa negativa: una collina senza fondo.', {k: 'valle', M: -2, a: 14, b: 6}]],
  sf: [['Con massa negativa, trova una strada con il voto sotto −600.', s => s.k === 'linea' && s.M < 0 && Sm(s.M, s.x) < -600, 'E se allungassi il giro scenderebbe ancora. Un minimo non c\'è, perché si può sempre fare di peggio.'], ['Con massa positiva premi «Lascia che cerchi il minimo» e aspetta che si fermi.', s => s.k === 'linea' && s.M > 0 && s.x === 5, 'Si ferma sulla via dritta: la legge d\'inerzia.']]};
L({id: 'segno-massa', parte: 'massa', t: 'Perché la massa non può essere negativa', tc: 'Il segno della massa', f: 'segno',
  lega: 'Un numero davanti a v², libero. Potrebbe essere negativo? Landau risponde con una riga. Noi la svolgiamo tutta.',
  sem: R`<p>La riga di Landau dice: la massa non può essere negativa, altrimenti l'azione non avrebbe un minimo. Detta così è oscura. Facciamola con i numeri.</p>
<h3>Il viaggio</h3>
<p>Devi andare da 0 a 10 metri in 10 secondi. Nessuna forza, quindi $V=0$ e il voto è solo $\tfrac12mv^2$ per il tempo. Confrontiamo due strade.</p>
<ul><li><b>La via dritta.</b> Sempre a 1 metro al secondo.</li><li><b>Il giro.</b> Corri fino a 55 metri in 5 secondi, a 11 metri al secondo. Poi torni a 10 metri in altri 5, a 9 metri al secondo.</li></ul>
<h3>Con massa 2 kg</h3>
<p>Mezza massa fa 1, quindi il voto è velocità al quadrato per tempo.</p>
<p class="riga">Dritta: 1 × 10 = <b>10</b><br>Giro: 121 × 5 + 81 × 5 = <b>1010</b></p>
<p>Vince la via dritta, che ha il voto più basso. È quello che si vede nella realtà: nel vuoto si va dritti.</p>
<h3>Con massa −2 kg</h3>
<p>Mezza massa fa −1. Tutti i voti cambiano segno.</p>
<p class="riga">Dritta: <b>−10</b><br>Giro: <b>−1010</b></p>
<p>Il più basso adesso è il giro. Ma un giro fino a 100 metri sarebbe ancora più basso, e uno fino alla Luna di più. <b>Non c'è una strada migliore</b>: per quanto basso sia il voto, ce n'è sempre uno più basso. La domanda «quale strada ha l'azione minima?» non ha risposta.</p>
<h3>Valle e collina</h3>
<p>Il grafico lo mostra: con massa positiva l'azione è una <b>valle</b>, e una valle ha un fondo. Con massa negativa è una <b>collina</b>, che ai lati scende all'infinito.</p>
<h3>E se scegliessimo il voto più alto?</h3>
<p>Giusta obiezione. Se <b>tutte</b> le masse fossero negative potremmo dire «vince il voto più alto», e non cambierebbe niente: avremmo solo scritto il segno al contrario. Il guaio vero nasce se nello stesso universo ce ne sono <b>di tutti e due i segni</b>. Allora non funziona né il minimo né il massimo. Quello che conta è che i segni siano <b>tutti uguali</b>, e per comodità li scriviamo positivi.</p>`,
  com: R`<p>Landau, alla fine del paragrafo 4: la massa di una particella non può essere negativa, perché per il principio di minima azione l'integrale $S=\int\tfrac12mv^2dt$ deve avere un minimo. Con $m\lt0$, strade che si allontanano in fretta dal punto di partenza e tornano in fretta all'arrivo renderebbero l'azione negativa e arbitrariamente grande in modulo.</p>
<div class="uni"><h3>Lo stesso, senza numeri particolari</h3>
<p>Estremi fissati $x(0)=0$, $x(\tau)=d$. Ogni strada è $x=\frac d\tau t+\eta(t)$ con $\eta(0)=\eta(\tau)=0$. Allora</p>
$$S=\frac m2\int_0^\tau\left(\frac d\tau+\dot\eta\right)^2dt=\frac{md^2}{2\tau}+\frac{md}\tau\underbrace{\int_0^\tau\dot\eta\,dt}_{=\,0}+\frac m2\int_0^\tau\dot\eta^2\,dt$$
<p>Se $m>0$ il terzo termine è positivo per ogni $\eta\neq0$: la via dritta è il <b>minimo assoluto</b>. Se $m\lt0$ è negativo, e prendendo $\eta=a\sin\frac{\pi t}\tau$ vale $\frac{m\pi^2a^2}{4\tau}\to-\infty$ per $a\to\infty$. L'azione non è limitata inferiormente. L'esempio con 0, 10 e 55 metri è questo argomento con un $\eta$ triangolare.</p></div>
<h3>Che cosa dice davvero, e che cosa no</h3>
<p>Presa da sola, la frase ha un punto debole, e conviene vederlo bene.</p>
<ol><li><b>Le equazioni usano solo $\delta S=0$.</b> Con $m\lt0$ la via dritta è un massimo, quindi ancora stazionaria. Una particella libera andrebbe comunque dritta.</li>
<li><b>Il segno globale è convenzionale.</b> $L\to-L$ non cambia le equazioni. Se tutte le masse fossero negative si potrebbe ridefinire $L$ e richiamarle positive.</li>
<li><b>Il segno relativo è fisico.</b> Con masse di segno diverso $\sum_a\tfrac12m_av_a^2$ non è definita, né positiva né negativa. L'azione non ha minimo né massimo, neppure per tempi brevi, e nessuna ridefinizione lo ripara.</li></ol>
<p>Quindi l'enunciato preciso è: <b>le masse hanno tutte lo stesso segno, e lo si sceglie positivo</b>.</p>
<div class="uni"><h3>L'instabilità, detta con l'energia</h3><p>L'energia di un sistema con masse di segno opposto è $E=\sum_a\frac{p_a^2}{2m_a}+V$. Non è limitata inferiormente: una particella di massa negativa può andare sempre più veloce cedendo energia alle altre, senza fine e a energia totale costante. Un gas così non avrebbe uno stato di equilibrio. In meccanica quantistica il vuoto stesso potrebbe decadere, producendo coppie di particelle a costo zero. È questa la ragione fisica profonda dietro alla riga di Landau.</p></div>
<div class="uni"><h3>Un'eccezione istruttiva</h3><p>In un cristallo un elettrone può comportarsi come se avesse una <b>massa efficace</b> negativa: vicino alla cima di una banda di energia $1/m^*=\frac{1}{\hbar^2}\frac{d^2E}{dk^2}\lt0$, e spinto da una parte accelera dall'altra. Non c'è contraddizione: è una descrizione effettiva dell'elettrone insieme al reticolo, valida in un intervallo limitato di energie, e l'energia totale resta limitata dal basso.</p></div>`,
  q: ['Metti massa −2 kg e guarda la curva dell\'azione. Dove si trova la via dritta?', ['Nel fondo di una valle', 'In cima a una collina', 'A metà di un pendio'], 1, 'Con massa negativa la curva è rovesciata. Da lì si può scendere senza fine, quindi un minimo non esiste.', {k: 'linea', M: -2, x: 5}]});

// ============================================================ LA COPPIA IN FUGA
FIG.bondi = {nome: 'Se esistesse la massa negativa', h: 380, anim: 1, live: 1, st: {x: [-1.5, 1.5], v: [0, 0], cam: 0, va: 1, T: 0, fine: 0},
  c: [['A', 'Massa di sinistra', -3, 3, .5, 1, v => it(v, 1)], ['Bm', 'Massa di destra', -3, 3, .5, 1, v => it(v, 1)]], b: [['z', 'Ricomincia']],
  B(s) { s.x = [-1.5, 1.5]; s.v = [0, 0]; s.cam = 0; s.T = 0; s.fine = 0; }, ch(s) { this.B(s); }, dice: 'Trascina una delle due masse per cambiare la distanza.',
  d(g, w, h, s, t) {
    let dt = passo(s, t); if (!s.fine) for (let i = 0; i < 20; i++) { const r = s.x[1] - s.x[0], k = 2.2 / r / r, e = dt / 20; s.v[0] += k * s.Bm * e; s.v[1] -= k * s.A * e; s.x[0] += s.v[0] * e; s.x[1] += s.v[1] * e; s.T += e; if (s.x[1] - s.x[0] < .7) { s.fine = 1; break; } if (s.x[1] - s.x[0] > 13 || Math.abs(s.v[0]) > 60) { s.fine = 2; break; } }
    const c = (s.x[0] + s.x[1]) / 2, z = Math.min(w / 9, 74), y = h * .42, X = x => w / 2 + (x - c) * z;
    for (let i = Math.floor(c - 8); i < c + 9; i++) { if (i % 2) continue; const x = X(i); Ln(g, [[x, 40], [x, h * .74]], '#ffffff18', 1.5); T(g, it(i, 0), x, h * .74 + 18, K.dim, 'center', 12); }
    T(g, 'la camera segue la coppia: guarda i numeri scorrere', 14, 24, K.dim, 'left', 13);
    const a = [2.2 * s.Bm / (s.x[1] - s.x[0]) ** 2, -2.2 * s.A / (s.x[1] - s.x[0]) ** 2];
    [s.A, s.Bm].forEach((m, i) => { const r = 14 + 7 * Math.abs(m) ** .5, x = X(s.x[i]), col = m > 0 ? K.ac : m < 0 ? K.hot : K.dim; if (g._pr) g._pr.push([x, y]); Palla(g, x, y, r, col); T(g, m > 0 ? '+' : m < 0 ? '−' : '0', x, y + 7, '#0b0810', 'center', 22); if (!s.fine) Arr(g, x, y - r - 12, x + clamp(a[i] * 60, -110, 110), y - r - 12, K.oro, 3.5); Arr(g, x, y + r + 14, x + clamp(s.v[i] * 14, -130, 130), y + r + 14, '#fff', 3); });
    T(g, 'accelerazione', 14, h - 14, K.oro, 'left', 13); T(g, 'velocità', 114, h - 14, '#fff', 'left', 13); if (s.fine) T(g, s.fine === 1 ? 'si sono toccate' : 'sono uscite dalla scena', w / 2, h * .84, K.ink, 'center', 16);
  },
  m(s, x, y, w, h, f) { const z = Math.min(w / 9, 74); if (f === 0) this.B(s); const r = clamp(Math.abs(x - w / 2) / z, .6, 4); s.x = [-r, r]; s.v = [0, 0]; s.T = 0; s.fine = 0; return true; },
  o(s) { const p = s.A * s.v[0] + s.Bm * s.v[1], a = s.A * s.Bm; return `Dopo ${it(s.T, 1)} s: velocità ${it(s.v[0], 1)} e ${it(s.v[1], 1)}. Quantità di moto totale: <b>${it(p, 2)}</b>. Energia di movimento totale: <b>${it((s.A * s.v[0] ** 2 + s.Bm * s.v[1] ** 2) / 2, 2)}</b>. ${a > 0 ? (s.A > 0 ? 'Due masse positive: si attirano.' : 'Due masse negative: si allontanano.') : a < 0 ? '<b>La negativa insegue, la positiva scappa.</b>' : ''}`; },
  g: [['Due masse normali si attirano. Tutto come sempre.', {A: 1, Bm: 1}], ['Due masse negative: la forza è di attrazione, ma loro rispondono al contrario. Si allontanano.', {A: -1, Bm: -1}], ['Una negativa e una positiva, uguali. La prima insegue la seconda e tutte e due accelerano per sempre.', {A: -1, Bm: 1}], ['Se la negativa è più pesante, la positiva scappa e la distanza cresce.', {A: -2, Bm: 1}]],
  sf: [['Fai scappare la coppia verso sinistra.', s => s.A > 0 && s.Bm < 0 && s.v[0] < -1.5, 'Basta scambiare i posti: la negativa sta sempre dietro.']]};
L({id: 'fuga', parte: 'massa', t: 'La coppia in fuga', tc: 'Che cosa succederebbe con m < 0', f: 'bondi',
  lega: 'Il conto dice «no». Ma mettiamo per un momento che una massa negativa esista: che cosa si vedrebbe?',
  sem: R`<p>Prendiamo le regole di Newton sul serio e mettiamo un segno meno. Due masse si tirano con una forza</p>$$F=G\,\frac{m_1m_2}{r^2}$$
<p>Se una delle due è negativa, $F$ diventa negativa: le due si <b>respingono</b>. Ma un corpo con massa negativa risponde al contrario: se lo spingi via, viene verso di te, perché $\ddot x=F/m$ e il segno si ribalta.</p>
<p>Allora la positiva scappa e la negativa la insegue. La distanza resta la stessa, la spinta anche, e la coppia accelera, sempre di più, <b>senza che nessuno la spinga</b>. Le notò Hermann Bondi nel 1957, e si chiama <b>coppia in fuga</b>.</p>
<h3>Da dove viene l'energia?</h3>
<p>Il conto, assurdamente, torna. La positiva ha energia di movimento positiva, la negativa ne ha altrettanta negativa. La somma è sempre zero. Lo stesso vale per la quantità di moto. Le leggi di conservazione non protestano, eppure avremmo un motore gratis.</p>
<h3>Che cosa dice la natura</h3>
<ul><li>Nessuno ha mai osservato una massa negativa.</li><li>L'<b>antimateria</b> non lo è. Nel 2023 al CERN hanno lasciato cadere atomi di antidrogeno: cadono verso il basso, come tutto il resto, entro gli errori della misura.</li><li>In {{relgen|relatività generale}} c'è un teorema: se la materia si comporta in modo ragionevole, la massa totale di un oggetto isolato non può essere negativa.</li></ul>
<p>«Non può essere negativa» non è quindi un divieto della logica. È la condizione perché il mondo sia <b>stabile</b>.</p>`,
  com: R`<p>In gravità newtoniana la massa ha tre ruoli: inerziale $m_i$, gravitazionale passiva $m_p$ e attiva $m_a$. Il principio di equivalenza impone $m_i=m_p$, la terza legge $m_p=m_a$. Se le tre restano uguali anche con segno negativo:</p>
$$\ddot x_1=\frac{Gm_2}{r^2},\qquad\ddot x_2=-\frac{Gm_1}{r^2}\qquad(x_2\gt x_1,\ r=x_2-x_1)$$
<p>L'accelerazione di un corpo dipende solo dalla massa <b>dell'altro</b>. Una massa positiva attira tutto, una negativa respinge tutto.</p>
<div class="conto"><h3>La coppia di Bondi</h3><p>Con $m_1=-m$ e $m_2=+m$: $\ddot x_1=\ddot x_2=Gm/r^2$. La distanza è costante, l'accelerazione anche. $P=-mv+mv=0$ e $T=-\tfrac12mv^2+\tfrac12mv^2=0$ in ogni istante. Conservate, e inutili come protezione: la causa è che $T$ non ha un segno definito.</p></div>
<h3>In relatività</h3>
<p>Bondi mostrò nel 1957 che la coppia esiste anche in relatività generale: una soluzione esatta con due corpi di massa opposta uniformemente accelerati. Le equazioni di Einstein, da sole, non vietano $M\lt0$ nella metrica di Schwarzschild: ne viene una singolarità nuda e repulsiva. A vietarla sono condizioni sulla materia.</p>
<div class="uni"><h3>Il teorema della massa positiva</h3><p>Schoen e Yau nel 1979, e Witten nel 1981 con un'altra dimostrazione basata sugli spinori: se uno spazio-tempo è asintoticamente piatto, regolare, e la materia rispetta la <b>condizione di energia dominante</b> (densità di energia non negativa per ogni osservatore, flusso di energia non più veloce della luce), allora la massa totale ADM soddisfa</p>$$M\ge0,\qquad M=0\iff\text{spazio piatto}$$<p>È la versione moderna della stabilità: lo spazio vuoto e piatto è lo stato di energia minima, e non può decadere in qualcos'altro.</p></div>
<div class="uni"><h3>L'esperimento sull'antimateria</h3><p>La collaborazione ALPHA, al CERN, ha pubblicato nel 2023 la prima misura diretta della caduta dell'antidrogeno: $a_g=[0{,}75\pm0{,}13\ (\text{stat.}+\text{sist.})\pm0{,}16\ (\text{simulazione})]\,g$, verso il basso. È compatibile con $g$ e in disaccordo con una repulsione. <a href="https://cerncourier.com/a/alpha-g-clocks-the-freefall-of-antihydrogen/">Il racconto sul CERN Courier</a>.</p></div>
<div class="fis"><h3>Attenzione alle parole</h3><p>L'effetto Casimir produce, fra due lastre, una densità di energia <b>negativa</b> rispetto al vuoto senza lastre. Viola alcune condizioni locali sull'energia, ma la massa totale dell'apparato resta positiva. Energia negativa in una regione non significa oggetto di massa negativa.</p></div>`,
  q: ['Nella figura la massa di sinistra è negativa, quella di destra positiva, uguali. Che cosa fa la distanza fra le due?', ['Si accorcia', 'Resta la stessa', 'Si allunga'], 1, 'Accelerano tutte e due allo stesso modo, nello stesso verso. Una insegue, l\'altra scappa, e non si raggiungono mai.', {A: -1, Bm: 1}]});

// ============================================================ LA VERSIONE RELATIVISTICA
FIG.proprio = {nome: 'L\'azione relativistica', h: 440,
  c: [['x', 'Fin dove vai, in anni luce', -4.9, 4.9, .05, 3, v => it(v, 2)], ['b', 'Velocità nel grafico di L', 0, .99, .01, .5, v => it(v * 100, 0) + '% di c']], dice: 'Trascina il gomito della linea bianca.',
  q: (w, h) => { const z = Math.min((h - 60) / 10, w * .5 / 11); return {z, x: Math.max(w * .25, 5.4 * z), y: h - 28}; },
  d(g, w, h, s) {
    const q = this.q(w, h), P = (x, t) => [q.x + x * q.z, q.y - t * q.z]; Pol(g, [P(0, 0), P(5, 5), P(0, 10), P(-5, 5)], '#ffd23f14'); Ln(g, [P(0, 0), P(5, 5), P(0, 10), P(-5, 5), P(0, 0)], K.oro, 1.5, [6, 6]); T(g, 'luce', ...P(3.6, 2.9), K.oro, 'left', 13);
    Ln(g, [P(0, 0), P(0, 10)], K.ac, 3); const b = Math.abs(s.x) / 5, tau = Math.sqrt(1 - b * b); Ln(g, [P(0, 0), P(s.x, 5), P(0, 10)], '#fff', 4);
    for (let i = 1; i < 10; i++) Dot(g, ...P(0, i), 3.5, K.ac); const N = Math.floor(10 * tau + 1e-9); for (let i = 1; i <= N; i++) { const t = i / tau; if (t < 9.99) Dot(g, ...(t < 5 ? P(s.x * t / 5, t) : P(s.x * (10 - t) / 5, t)), 4, '#fff'); }
    Presa(g, ...P(s.x, 5), K.hot, 7); T(g, 'tempo', q.x + 10, q.y - 10 * q.z - 6, K.dim, 'left', 13); T(g, 'ogni punto è un compleanno', q.x - 5.2 * q.z, h - 6, K.dim, 'left', 12);
    const x0 = Math.max(w * .56, q.x + 5.6 * q.z), a = Graf(g, [x0, 40, w - x0 - 14, h - 90], [0, 1], [-1.05, .15]); a.assi('v / c', ''); T(g, 'L, in unità di mc²', x0, 26, K.dim, 'left', 13); a.f(v => -Math.sqrt(1 - v * v), K.hot, 3, 0, .9999, 300); a.f(v => -1 + v * v / 2, K.ac, 2.5, 0, 1, 100, [7, 5]); Dot(g, ...a.P(s.b, -Math.sqrt(1 - s.b ** 2)), 6, K.hot); Dot(g, ...a.P(s.b, -1 + s.b ** 2 / 2), 6, K.ac); T(g, 'Einstein', a.X(.97), a.Y(-.42), K.hot, 'right', 13); T(g, 'Newton, −1 + v²/2c²', a.X(.98), a.Y(-.93), K.ac, 'right', w < 520 ? 10 : 13);
  },
  m(s, x, y, w, h) { const q = this.q(w, h); if (x > q.x + 5.8 * q.z) return false; s.x = clamp(Math.round((x - q.x) / q.z * 20) / 20, -4.9, 4.9); return true; },
  o(s) { const t = 10 * Math.sqrt(1 - (s.x / 5) ** 2), e = -Math.sqrt(1 - s.b ** 2), n = -1 + s.b ** 2 / 2; return `Tempo sull'orologio di chi viaggia: <b>${it(t, 2)} anni</b> contro 10. Azione: −mc² × ${it(t, 2)} anni, <b>${s.x ? 'più alta' : 'la più bassa'}</b>${s.x ? ' di quella della via dritta' : ''}.<br>A ${it(s.b * 100, 0)}% di c: L = <b>${it(e, 4)}</b> secondo Einstein, <b>${it(n, 4)}</b> secondo Newton.`; },
  g: [['Due modi di arrivare allo stesso appuntamento, fra dieci anni: restare fermi, o andare e tornare.', {x: 0, b: .1}], ['Chi va e torna festeggia meno compleanni. Il suo orologio ha contato meno tempo.', {x: 4}], ['L\'azione è quel tempo, con un meno davanti. Il più lungo ha l\'azione più bassa: vince la via dritta.', {x: 0}], ['A velocità piccole le due L coincidono: ½mv² è il primo pezzo.', {b: .25}], ['Vicino a c si separano del tutto.', {b: .95}]],
  sf: [['Fai un viaggio in cui passano solo 6 anni.', s => vic(10 * Math.sqrt(1 - (s.x / 5) ** 2), 6, .09), 'Serve arrivare a 4 anni luce, all\'80% della velocità della luce.']]};
L({id: 'relativistica', parte: 'massa', t: 'Con Einstein è ancora più semplice', tc: 'L\'azione relativistica S = −mc∫ds', f: 'proprio',
  lega: 'L\'argomento usava il treno di Galileo. Ma sappiamo che la regola giusta è quella di Einstein. Che cosa cambia?',
  sem: R`<p>In relatività i due osservatori non sono d'accordo su distanze e tempi. Sono d'accordo su una cosa sola: <b>quanto tempo segna l'orologio di chi viaggia</b>. È il tempo proprio.</p>
<p>Allora l'azione, che deve scegliere la stessa strada per tutti, può essere fatta solo con quello:</p>$$S=-mc^2\times(\text{tempo sull'orologio di chi viaggia})$$
<p>Non servono altri esami: la simmetria lascia una sola possibilità, a parte il numero davanti. E quel numero è di nuovo la massa.</p>
<h3>Perché il segno meno</h3>
<p>Chi resta fermo e chi va e torna si ritrovano dopo dieci anni. Chi ha viaggiato è più giovane: è la storia dei gemelli. La via dritta è quella con il tempo <b>più lungo</b>. Per farla diventare l'azione <b>più bassa</b> ci vuole un meno davanti.</p>
<p>E la massa? Se fosse negativa il meno sparirebbe, e vincerebbero i giri più folli, quelli quasi alla velocità della luce. È lo stesso ragionamento di prima, e torna allo stesso modo.</p>
<h3>E il mezzo m v quadro?</h3>
<p>È lì dentro. Quando si va piano, quel conto dà $-mc^2+\tfrac12mv^2$. Il primo pezzo è un numero fisso e non cambia la classifica. Il secondo è quello di Landau. Guarda il grafico a destra: le due curve partono attaccate e si separano solo vicino alla velocità della luce.</p>`,
  com: R`<p>Per una particella libera l'azione deve essere uno scalare di Lorentz, e l'unico invariante costruibile con la sola linea d'universo, del primo ordine nei differenziali, è la sua lunghezza (Landau e Lifšic, <i>Teoria dei campi</i>, paragrafo 8):</p>
$$S=-\alpha\int_a^bds,\qquad ds=c\,d\tau=\sqrt{c^2dt^2-dx^2-dy^2-dz^2}$$
<p>Nota la segnatura: Landau usa $(+,-,-,-)$, opposta a quella del corso di relatività. Qui $ds^2\gt0$ per le linee percorribili.</p>
<p>Fra due eventi fissati la linea retta ha $\int ds$ <b>massimo</b>. Perché $S$ abbia un minimo serve quindi il segno meno con $\alpha\gt0$. Esprimendo $ds$ con il tempo $t$:</p>
$$L=-\alpha c\sqrt{1-\frac{v^2}{c^2}}\approx-\alpha c+\frac{\alpha v^2}{2c}$$
<p>Il confronto con $\tfrac12mv^2$ dà $\alpha=mc$, e quindi</p>
$$\boxed{S=-mc\int ds},\qquad L=-mc^2\sqrt{1-\frac{v^2}{c^2}}$$
<p>La condizione $\alpha\gt0$ è la condizione $m\gt0$: il segno della massa e l'esistenza del minimo sono la stessa affermazione.</p>
<div class="uni"><h3>Momento ed energia</h3><p>Derivando:</p>$$\vec p=\frac{\partial L}{\partial\vec v}=\frac{m\vec v}{\sqrt{1-v^2/c^2}},\qquad E=\vec p\cdot\vec v-L=\frac{mc^2}{\sqrt{1-v^2/c^2}}$$<p>A $v=0$ resta $E=mc^2$: l'energia a riposo esce dalla costante che in meccanica classica si buttava via. Da qui $E^2=p^2c^2+m^2c^4$.</p></div>
<div class="uni"><h3>Non serve più la derivata totale</h3><p>Nel caso di Galileo $L$ cambiava di $\frac d{dt}(m\vec r\cdot\vec V+\dots)$. Qui $S$ è invariante esattamente. Lo sviluppo di $-mc^2\sqrt{1-v^2/c^2}$ mostra da dove veniva quel termine: è il residuo, per $c\to\infty$, della trasformazione del termine $-mc^2\,dt$.</p></div>
<div class="fis"><h3>Verso la relatività generale</h3><p>Basta sostituire $ds^2=g_{\mu\nu}dx^\mu dx^\nu$ con una metrica curva e lasciare la stessa azione: le equazioni di Eulero-Lagrange diventano l'equazione delle <b>geodetiche</b>, con i simboli di Christoffel. È il modo più rapido per calcolarli.</p></div>`,
  q: ['Porti il gomito a 4 anni luce. Il tempo proprio scende da 10 a 6 anni. L\'azione, che ha il meno davanti…', ['scende', 'sale', 'resta uguale'], 1, 'Da −10 a −6 (in unità di mc²) si sale. La via dritta ha l\'azione più bassa.', {x: 4}]});
}
