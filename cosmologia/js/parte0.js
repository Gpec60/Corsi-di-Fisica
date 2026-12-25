// Da zero: quanto è grande, luce e distanza, righe e colori, tassi di crescita
'use strict';
{
// ============================================================ POTENZE DI DIECI
const COSE = [['tu', 1.7, 'u'], ['il Duomo di Milano', 158, 'd'], ['il monte Bianco', 4805, 'm'], ['la Terra', 1.27e7, 't'], ['il Sole', 1.39e9, 's'], ['l\'orbita della Terra', 2.99e11, 'o'], ['l\'orbita di Nettuno', 9e12, 'o'], ['da qui a Proxima Centauri', 4.02e16, 'p'], ['la Via Lattea', 9.5e20, 'g', 0], ['da qui ad Andromeda', 2.4e22, 'p'], ['l\'ammasso della Vergine', 1.4e23, 'a'], ['il superammasso Laniakea', 4.9e24, 'r'], ['l\'universo osservabile', 8.8e26, 'c']];
let ovale = null;
FIG.zoom = {nome: 'Dal tuo corpo all\'universo', h: 440, c: [['e', 'Larghezza della scena', 0, 27, .02, .6, v => sciT(10 ** v, 1) + ' m']], dice: 'Trascina il disegno verso l\'alto o il basso per allontanarti o avvicinarti.',
  m(s, x, y, w, h, f) { if (!f) s._y = [y, s.e]; else s.e = clamp(s._y[1] + (s._y[0] - y) / 40, 0, 27); return true; },
  d(g, w, h, s) {
    stelle(g, w, h, 90); const W = 10 ** s.e, z = Math.min(w, h * .95) / W, cx = w / 2, cy = h / 2 - 8;
    [...COSE].reverse().forEach(([n, d, k, q]) => {
      const p = d * z; if (p < 2.5 || p > 14 * w) return; const a = clamp((p - 2.5) / 12, 0, 1) * clamp((14 * w - p) / (9 * w), 0, 1); g.save(); g.globalAlpha = a; g.translate(cx, cy);
      if (k === 'u') { g.fillStyle = '#ffe7c4'; Dot(g, 0, -p * .42, p * .075, '#ffe7c4'); g.beginPath(); g.roundRect(-p * .11, -p * .33, p * .22, p * .42, p * .08); g.fill(); g.fillRect(-p * .095, 0, p * .075, p * .5); g.fillRect(p * .02, 0, p * .075, p * .5); }
      else if (k === 'd') { const b = p / 2; g.fillStyle = '#d8cfc4'; Pol(g, [[-b * .3, b * .35], [-b * .3, -b * .1], [0, -b * .42], [b * .3, -b * .1], [b * .3, b * .35]], '#c9bfb4'); for (let i = -3; i <= 3; i++) Pol(g, [[i * b * .1 - b * .02, b * .35], [i * b * .1, -b * .5 + Math.abs(i) * b * .08], [i * b * .1 + b * .02, b * .35]], '#efe6da'); Ln(g, [[-b, b * .35], [b, b * .35]], '#7f8896', 2); }
      else if (k === 'm') { Pol(g, [[-p / 2, p * .5], [-p * .22, -p * .1], [-p * .1, 0], [0, -p * .5], [p * .16, -p * .12], [p * .24, -p * .18], [p / 2, p * .5]], '#54627a'); Pol(g, [[-p * .055, -p * .22], [0, -p * .5], [p * .1, -p * .26], [p * .03, -p * .2], [0, -p * .28]], '#f4f8ff'); }
      else if (k === 't') { const r = p / 2, G = g.createRadialGradient(-r * .4, -r * .4, r * .1, 0, 0, r); G.addColorStop(0, '#9fd6ff'); G.addColorStop(.5, '#2a6fc0'); G.addColorStop(1, '#061630'); Dot(g, 0, 0, r, G); g.save(); g.beginPath(); g.arc(0, 0, r, 0, 7); g.clip(); const R_ = dado(3); g.globalAlpha = a * .55; for (let i = 0; i < 16; i++) { g.fillStyle = i % 3 ? '#5f9a5a' : '#f3f7ff'; g.beginPath(); g.ellipse((R_() - .5) * 2 * r, (R_() - .5) * 2 * r, r * (.12 + .2 * R_()), r * (.05 + .13 * R_()), R_() * 3, 0, 7); g.fill(); } g.restore(); }
      else if (k === 's') { alone(g, 0, 0, p * 1.1, [255, 170, 70], .8); const G = g.createRadialGradient(0, 0, 0, 0, 0, p / 2); G.addColorStop(0, '#fffbe6'); G.addColorStop(.7, '#ffdb7a'); G.addColorStop(1, '#ff9a2e'); Dot(g, 0, 0, p / 2, G); }
      else if (k === 'o') { alone(g, 0, 0, Math.max(5, p * .05), [255, 210, 120], 1); g.beginPath(); g.ellipse(0, 0, p / 2, p * .2, 0, 0, 7); g.strokeStyle = n.includes('Terra') ? '#7fc4ff' : '#8fa0ff'; g.lineWidth = 2; g.stroke(); Dot(g, p / 2, 0, 4, '#7fc4ff'); }
      else if (k === 'p') { const l = [-p / 2, p / 2]; Ln(g, [[l[0], 0], [l[1], 0]], '#ffd9a0', 1.5, [6, 6]); if (n.includes('Andr')) { metti(g, 3, l[0], 0, Math.max(14, p * .04), a); metti(g, 5, l[1], 0, Math.max(18, p * .07), a); } else { alone(g, l[0], 0, 12, [255, 220, 140]); alone(g, l[1], 0, 9, [255, 110, 70]); } }
      else if (k === 'g') { metti(g, 0, 0, 0, p, a); }
      else if (k === 'a') { const R_ = gaussDi(dado(8)); for (let i = 0; i < 46; i++) metti(g, i, R_() * p * .2, R_() * p * .2, p * (.02 + .05 * Math.abs(R_())), a, i); }
      else if (k === 'r') { const R_ = dado(12); for (let q = 0; q < 9; q++) { const A = q * .7 + R_(), P = []; for (let i = 0; i <= 14; i++) { const r = p / 2 * i / 14, f = A + .5 * Math.sin(i * .5 + q); P.push([r * Math.cos(f), r * Math.sin(f) * .8]); if (R_() < .85) alone(g, r * Math.cos(f) + (R_() - .5) * p * .04, r * Math.sin(f) * .8 + (R_() - .5) * p * .04, 2 + p * .016, R_() < .3 ? [255, 200, 140] : [130, 170, 255], .9); } Ln(g, P, '#6f94ff44', Math.max(1, p * .01)); } }
      else { ovale = ovale || mappaCielo(l => spettroCl(CIELO).D(l), 60, 3, 96); if (p < 3 * w) { g.save(); g.beginPath(); g.arc(0, 0, p / 2, 0, 7); g.clip(); RETE.disegna(g, [-p / 2, -p / 2, p, p], {a: 1, ang: .4, zoom: .72, luce: a, q: Math.min(1, 420 / p)}); g.restore(); g.beginPath(); g.arc(0, 0, p / 2, 0, 7); g.strokeStyle = '#ff8a4c'; g.lineWidth = Math.max(2, p * .012); g.stroke(); } }
      g.restore();
      if (p > 34 && p < 1.25 * w) { g.globalAlpha = a; T(g, n, cx, clamp(cy + p / 2 * (k === 'o' ? .4 : k === 'p' ? 0 : 1) + 20, 24, h - 44), K.ink, 'center', 15); g.globalAlpha = 1; }
    });
    const L_ = 10 ** Math.floor(s.e), p = L_ * z; Ln(g, [[16, h - 16], [16 + Math.min(p, w - 32), h - 16]], K.ac, 3); T(g, sciT(L_, 0) + ' m', 16, h - 24, K.ac, 'left', 14);
  },
  o(s) { const W = 10 ** s.e, t = W / cL, q = COSE.reduce((a, b) => Math.abs(Math.log(b[1] / W * 2)) < Math.abs(Math.log(a[1] / W * 2)) ? b : a); return `Larghezza: <b>${sci(W)} metri</b>${W > 1e15 ? `, cioè <b>${sci(W / AL)} anni luce</b>` : ''}. La luce la attraversa in <b>${durata(t)}</b>.<br>Alla tua scala: ${q[0]} (${sci(q[1])} m).`; },
  g: [['Parti da te. La scena è larga quattro metri.', {e: .6}], ['Nove zeri dopo: il Sole. La luce lo attraversa in quasi cinque secondi.', {e: 9.4}], ['Altri dodici zeri: la Via Lattea, centomila anni luce.', {e: 21.2}], ['E l\'universo osservabile. In ventisette passi hai visto tutto quello che si può vedere.', {e: 27}]],
  sf: [['Trova la larghezza che la luce attraversa in circa un anno.', s => vic(s.e, 15.976, .06), 'Quasi diecimila miliardi di chilometri: è un anno luce. È una distanza, non un tempo.']]};
L({id: 'scale', parte: 'zero', solo: 'sem', t: 'Quanto è grande', f: 'zoom',
  lega: 'La cosmologia studia l\'oggetto più grande che c\'è. Prima di tutto serve un modo di scrivere le sue misure.',
  sem: R`<p>Se scrivi in metri la larghezza dell'universo che vediamo, ti servono 27 cifre. Contare gli zeri è scomodo, perciò si usa un'abbreviazione: $10^{3}$ vuol dire 1 seguito da tre zeri, cioè mille; $10^{27}$ è 1 seguito da ventisette zeri. Il numerino in alto si chiama <b>esponente</b>.</p>
<p>Ogni volta che l'esponente cresce di uno, la cosa è dieci volte più grande. Nella figura ti allontani proprio così, un fattore dieci dopo l'altro.</p>
<h3>Le unità del cielo</h3>
<ul><li>L'{{al|anno luce}} è la strada che la luce fa in un anno: $9{,}46\times10^{15}$ metri. È una distanza, anche se dentro c'è la parola «anno».</li><li>Il {{mpc|megaparsec}}, abbreviato Mpc, è l'unità degli astronomi: 3,26 milioni di anni luce. Pressappoco la distanza fra due grandi galassie vicine.</li></ul>
<h3>Guardare lontano è guardare indietro</h3>
<p>La luce va velocissima, 300 000 chilometri al secondo, ma non arriva subito. Il Sole lo vedi com'era otto minuti fa. Andromeda com'era due milioni e mezzo di anni fa. Una galassia a dieci miliardi di anni luce ti mostra com'era l'universo da giovane.</p>
<p>Un geologo deve scavare per leggere il passato. Un cosmologo deve solo guardare più lontano. Tutto il corso vive di questa fortuna.</p>
<p class="riga">Perché l'universo osservabile è largo 93 miliardi di anni luce, se ha solo 13,8 miliardi di anni? Perché mentre la luce viaggiava lo spazio si allungava. Lo calcoleremo.</p>`,
  q: ['Nella figura, porta la scena alla Via Lattea. Un messaggio luminoso da un bordo all\'altro impiega circa…', ['un anno', 'centomila anni', '13,8 miliardi di anni'], 1, 'È larga 9,5 × 10²⁰ metri, cioè centomila anni luce. Per definizione la luce ci mette centomila anni.', {e: 20.98}]});

// ============================================================ LUCE E DISTANZA
FIG.lampada = {nome: 'Luce e distanza', h: 420, anim: 1, st: {va: 1}, c: [['d', 'Distanza', 1, 6, .05, 1, v => it(v, 2) + ' m'], ['L', 'Potenza della lampada', 10, 400, 5, 100, v => it(v, 0) + ' W']], dice: 'Trascina il rilevatore.',
  X: w => [46, (w - 96) / 6], m(s, x, y, w) { const [x0, z] = this.X(w); s.d = clamp((x - x0) / z, 1, 6); return true; },
  d(g, w, h, s, t) {
    const [x0, z] = this.X(w), cy = 165, X = d => x0 + d * z, a = Math.min(36, z * .55), k = .5 * a, K_ = s.L / 100; alone(g, x0, cy, 60 + 50 * Math.sqrt(K_), [255, 214, 140], .95); Dot(g, x0, cy, 9, '#fff6dc');
    const q = (d, m) => { const b = a * d, o = k * d * .55, P = [[X(d) - o / 2, cy - b / 2 + o / 2], [X(d) + o / 2, cy - b / 2 - o / 2], [X(d) + o / 2, cy + b / 2 - o / 2], [X(d) - o / 2, cy + b / 2 + o / 2]]; if (m) { P.forEach(p => Ln(g, [[x0, cy], p], '#ffd9a044', 1)); Pol(g, P, rgb([255, 214, 140], clamp(.75 * K_ / d / d, .03, .95))); } Ln(g, [...P, P[0]], m ? '#fff' : '#ffffff40', m ? 2 : 1); return P; };
    for (let d = 1; d <= 6; d++) q(d, false); const P = q(s.d, true), n = Math.round(s.d); for (let i = 1; i < n; i++) { const u = i / n, l = (A, B) => [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u]; Ln(g, [l(P[0], P[1]), l(P[3], P[2])], '#fff8', 1); Ln(g, [l(P[0], P[3]), l(P[1], P[2])], '#fff8', 1); }
    const R_ = dado(5); for (let i = 0; i < 70 * Math.min(2.4, K_ + .4); i++) { const f = (R_() + t * .35) % 1, u = (R_() - .5), v = (R_() - .5), d = f * s.d; Dot(g, X(d) + v * k * d * .55, cy + (u * a - v * k * .55) * d, 1.8, '#ffe9b8'); } Presa(g, X(s.d), cy, '#fff');
    const G = Graf(g, [46, h - 96, w - 70, 68], [0, 6.3], [0, 10]); G.assi('distanza (m)', 'luce raccolta (W/m²)'); G.f(d => s.L / 4 / PI / d / d, K.R, 3, .8, 6.3); Dot(g, G.X(s.d), clamp(G.Y(s.L / 4 / PI / s.d ** 2), h - 100, h), 5, '#fff');
  },
  o(s) { const F = s.L / 4 / PI / s.d ** 2; return `Arrivano <b>${it(F, 3)} watt</b> per ogni metro quadro. Se conosci la potenza (${it(s.L, 0)} W), risali alla distanza: √(${it(s.L, 0)} / 4π·${it(F, 3)}) = <b>${it(s.d, 2)} m</b>.`; },
  g: [['A un metro, la luce passa tutta nel quadretto.', {d: 1, L: 100}], ['A due metri la stessa luce riempie quattro quadretti: su ognuno ne arriva un quarto.', {d: 2}], ['A tre metri, nove quadretti. La regola è 1 diviso la distanza al quadrato.', {d: 3}], ['Attenzione: una lampada quattro volte più potente, lontana il doppio, sembra uguale alla prima.', {d: 2, L: 400}]],
  sf: [['Porta la lampada da 100 watt dove arriva circa mezzo watt per metro quadro.', s => s.L === 100 && vic(100 / 4 / PI / s.d ** 2, .5, .02), 'A quattro metri: un sedicesimo di quello che arriva a un metro.']]};
L({id: 'candele', parte: 'zero', solo: 'sem', t: 'Misurare con la luce', f: 'lampada',
  lega: 'Le distanze del cielo sono enormi, e nessuno può stendere un metro. Resta la luce: impariamo a usarla come righello.',
  sem: R`<p>Una lampada manda luce in tutte le direzioni. Allontanandosi, la stessa luce si sparge su una sfera sempre più grande. La superficie di una sfera di raggio $d$ è $4\pi d^2$ ($\pi$, «pi greco», vale circa 3,14). Quindi a distanza $d$, su ogni metro quadro, arriva:</p>$$F=\frac{L}{4\pi d^2}$$
<p>$L$ è la {{lumin|luminosità}}, cioè quanta energia al secondo parte dalla lampada. $F$ si chiama {{flusso}}, ed è quella che arriva a te. Il quadrato è tutto: raddoppi la distanza, la luce diventa un quarto.</p>
<h3>La candela campione</h3>
<p>Ora rovescia la formula. Se <b>sai già</b> quanto è potente la lampada, misuri quanta luce arriva e trovi la distanza:</p>$$d=\sqrt{\frac{L}{4\pi F}}$$
<p>Un oggetto del cielo di cui si conosce la luminosità si chiama {{candela|candela campione}}. È il righello della cosmologia.</p>
<h3>Una donna, una classifica di stelle</h3>
<p>Ma come fai a sapere quanto è potente una stella? Nel 1912 Henrietta Leavitt, all'osservatorio di Harvard, notò che certe stelle, le <b>cefeidi</b>, si gonfiano e si sgonfiano con regolarità, e che le più luminose pulsano più lentamente. Conti i giorni fra un massimo e l'altro e conosci la luminosità. Con quella regola Edwin Hubble dimostrò che Andromeda è un'altra galassia.</p>
<p class="riga">Il punto debole è scritto nella figura: se sbagli la potenza, sbagli la distanza. Su questo punto si discute ancora oggi, lo vedrai verso la fine del corso.</p>`,
  q: ['Una lampada da 100 W è a 1 metro. Con la figura, di quanto si riduce la luce raccolta se la porti a 5 metri?', ['5 volte', '10 volte', '25 volte'], 2, 'La superficie da illuminare cresce col quadrato: 5 × 5 = 25.', {d: 5, L: 100}]});

// ============================================================ RIGHE E ROSSO
const RIG = [['Hα', 656.3], ['Hβ', 486.1], ['Hγ', 434], ['O III', 500.7], ['Na', 589.3], ['Ca K', 393.4]];
const LAM = (w, l) => 24 + (l - 350) / 650 * (w - 48);
FIG.righe = {nome: 'Lo spostamento delle righe', h: 400, c: [['z', 'Redshift z', -.05, .5, .001, 0, v => it(v, 3)]], dice: 'Trascina lo spettro della galassia.',
  m(s, x, y, w, h, f) { if (!f) s._x = [x, s.z]; else s.z = clamp(s._x[1] + (x - s._x[0]) / (w - 48) * 650 / 600, -.05, .5); return true; },
  d(g, w, h, s) {
    const S = (y, H, z, t) => { for (let x = 24; x < w - 24; x += 1) { const l = 350 + (x - 24) / (w - 48) * 650, c = tintaL(l); g.fillStyle = rgb(c); g.fillRect(x, y, 1.6, H); } RIG.forEach(([n, l]) => { const x = LAM(w, l * (1 + z)); if (x > 24 && x < w - 24) { g.fillStyle = '#02040a'; g.fillRect(x - 1.6, y, 3.2, H); if (H > 40) T(g, n, x + (n === 'O III' ? 13 : n === 'Hβ' ? -5 : n === 'Ca K' && w < 420 ? -8 : n === 'Hγ' && w < 420 ? 4 : 0), t ? y - 8 : y + H + 18, K.ink, 'center', 13); } }); };
    T(g, 'in laboratorio, ferma', 24, 26, K.dim); S(54, 62, 0, true); T(g, 'nella galassia', 24, 276, K.dim); S(172, 62, s.z, false); RIG.forEach(([n, l]) => { const a = LAM(w, l), b = LAM(w, l * (1 + s.z)); if (b < w - 24) Ln(g, [[a, 118], [b, 170]], '#ffffff88', 1.2, [4, 4]); });
    for (let l = 400; l <= 1000; l += 100) T(g, String(l), LAM(w, l), h - 96, K.dim, 'center', 13); T(g, 'lunghezza d\'onda (nanometri)', w - 24, h - 78, K.dim, 'right', 13);
    const l0 = 656.3, l1 = l0 * (1 + s.z), on = (l, y, c) => { const P = []; for (let x = 24; x < w - 24; x++) P.push([x, y + 9 * Math.sin((x - 24) / l * 22 * 2 * PI / (w / 520))]); Ln(g, P, c, 2.2); }; on(l0, h - 50, '#ff5a4a'); on(l1, h - 20, rgb(tintaL(Math.min(l1, 720)))); T(g, 'Hα partita', 24, h - 62, K.dim, 'left', 13);
  },
  o(s) { return `La riga rossa dell'idrogeno parte a 656,3 nm e arriva a <b>${it(656.3 * (1 + s.z), 1)} nm</b>. Tutte le righe sono moltiplicate per lo stesso numero, <b>1 + z = ${it(1 + s.z, 3)}</b>.${Math.abs(s.z) < .1 && s.z ? ` Letto come velocità: circa ${it(s.z * 299792, 0)} km/s${s.z < 0 ? ', verso di noi' : ''}.` : ''}`; },
  g: [['Ogni elemento assorbe colori precisi: righe scure, come un codice a barre.', {z: 0}], ['Questa galassia ha lo stesso codice, ma spostato verso il rosso. z = 0,05.', {z: .05}], ['Più lontana, più spostata. Le righe si allargano anche fra loro: è una moltiplicazione, non un\'aggiunta.', {z: .35}], ['Andromeda invece si avvicina, e le sue righe vanno un filo verso il blu.', {z: -.001}]],
  sf: [['Sposta lo spettro finché la riga Hβ (486,1) cade dove in laboratorio c\'era la Hα (656,3).', s => vic(s.z, .3501, .004), 'z = 0,35: basta il rapporto 656,3 / 486,1 = 1,35.']]};
L({id: 'spettri', parte: 'zero', solo: 'sem', t: 'Il codice a barre della luce', f: 'righe',
  lega: 'Dalla quantità di luce abbiamo tirato fuori una distanza. Dal colore tireremo fuori un movimento.',
  sem: R`<p>La luce è un'onda. La distanza fra due creste si chiama {{lambda|lunghezza d'onda}} e si scrive $\lambda$ («lambda»). Corta è blu, lunga è rossa. Per la luce visibile va da 400 a 700 nanometri: un nanometro è un miliardesimo di metro.</p>
<p>Se fai passare la luce di una stella in un prisma, nell'arcobaleno mancano dei colori: righe scure sottili. Sono i colori assorbiti dagli atomi, e ogni atomo ha i suoi. È un codice a barre: dice di che cosa è fatta una stella senza andarci.</p>
<h3>Il codice spostato</h3>
<p>Nello spettro di una galassia lontana ritrovi lo stesso codice, ma tutto spostato verso il rosso. Si misura così:</p>$$1+z=\frac{\lambda_{\text{arrivo}}}{\lambda_{\text{partenza}}}$$
<p>$z$ si chiama {{redshift}}, «spostamento verso il rosso». $z=0$: nessuno spostamento. $z=1$: le onde arrivano lunghe il doppio.</p>
<h3>Come si legge</h3>
<p>Se una sirena si allontana il suono è più grave: le creste arrivano più rade. È l'effetto Doppler. Per piccoli spostamenti vale anche per la luce, e la velocità è circa $z$ volte quella della luce, $v\approx cz$.</p>
<p>Per le galassie lontane però la storia vera è un'altra, più bella: non è la galassia che corre, è lo spazio che si allunga e allunga l'onda con sé. Ci arriveremo presto. Per ora tieni la definizione, che è sempre giusta.</p>`,
  q: ['Nella figura metti z = 0,2. La distanza fra due righe, rispetto al laboratorio…', ['resta uguale: si spostano insieme', 'aumenta del 20%', 'diminuisce'], 1, 'Ogni lunghezza d\'onda è moltiplicata per 1,2, quindi anche le differenze. È così che si distingue un redshift da un errore di taratura.', {z: .2}]});

// ============================================================ TASSI
const CUR = {c: ['costante', t => t, () => 1], m: ['frena', t => t ** (2 / 3), t => 2 / 3 * t ** (-1 / 3)], e: ['accelera', t => Math.exp(1.1 * (t - 1)), t => 1.1 * Math.exp(1.1 * (t - 1))]};
FIG.tasso = {nome: 'Velocità e tasso di crescita', h: 420, s: [['k', [['c', 'Crescita costante'], ['m', 'Che frena'], ['e', 'Che accelera']]]], c: [['t', 'Istante', .15, 2, .01, 1, v => it(v, 2)]], dice: 'Trascina il punto sulla curva.', G: (w, h) => [44, 20, w - 64, h - 72],
  m(s, x, y, w, h) { const q = this.G(w, h); s.t = clamp(-1 + (x - q[0]) / q[2] * 3.2, .15, 2); return true; },
  d(g, w, h, s) { const G = Graf(g, this.G(w, h), [-1, 2.2], [0, 3]), [n, f, d] = CUR[s.k], a = f(s.t), v = d(s.t); G.assi('tempo', 'grandezza a'); G.f(f, K.oro, 4, s.k === 'e' ? -1 : 0, 2.2); const t0 = s.t - a / v; Ln(g, [G.P(Math.max(t0, -1), a + v * (Math.max(t0, -1) - s.t)), G.P(2.2, a + v * (2.2 - s.t))], K.F || '#8fc0ff', 2.5); Ln(g, [G.P(s.t, 0), G.P(s.t, a)], K.dim, 1.5, [4, 4]); if (t0 > -1) { Dot(g, ...G.P(t0, 0), 5, '#8fc0ff'); const y = G.Y(0) + 26; Arr(g, G.X(s.t), y, G.X(t0), y, '#8fc0ff', 3); T(g, 'a / velocità', (G.X(t0) + G.X(s.t)) / 2, y + 17, '#8fc0ff', 'center', 13); } T(g, 'a', G.X(s.t) + 8, G.Y(a / 2) + 4, K.oro, 'left', 15); Presa(g, ...G.P(s.t, a), '#fff'); },
  o(s) { const [, f, d] = CUR[s.k], a = f(s.t), v = d(s.t); return `Grandezza a = ${it(a, 2)}. Velocità ȧ = ${it(v, 2)}. Tasso <b>H = ȧ/a = ${it(v / a, 2)}</b>: cresce del ${it(v / a, 1)}% ogni centesimo di tempo. Se fosse sempre andata così, sarebbe partita da zero ${it(a / v, 2)} fa.`; },
  g: [['Cresce sempre alla stessa velocità. La retta azzurra è la pendenza, e torna esattamente alla partenza.', {k: 'c', t: 1}], ['Più avanti la velocità è la stessa, ma la cosa è più grande: in percentuale cresce meno.', {k: 'c', t: 2}], ['Qui la crescita frena. La retta torna a zero prima della vera partenza: il tempo a/ȧ è più lungo dell\'età.', {k: 'm', t: 1}], ['Crescita esponenziale: la percentuale H non cambia mai.', {k: 'e', t: 1.6}]],
  sf: [['Sulla curva che frena, trova l\'istante in cui il tasso H vale 1.', s => s.k === 'm' && vic(s.t, .667, .02), 'A t = 2/3. Per questa curva H = 2/(3t): l\'età è due terzi di 1/H. Ti servirà fra poco.']]};
L({id: 'tassi', parte: 'zero', solo: 'sem', t: 'Quanto in fretta cresce una cosa', f: 'tasso',
  lega: 'Ultimo attrezzo. L\'universo cresce: bisogna saper dire quanto in fretta, e ci sono due modi diversi.',
  sem: R`<p>Una pianta alta un metro cresce di un centimetro al giorno. Un germoglio di due centimetri cresce anche lui di un centimetro al giorno. La <b>velocità</b> è uguale. Ma il germoglio aumenta del 50%, la pianta dell'1%.</p>
<p>Chiamiamo $a$ la grandezza. La velocità con cui cambia si scrive $\dot a$, «a punto»: è la {{derivata}}, la pendenza della curva. Dividendo per $a$ si ottiene il {{tasso|tasso di crescita}}:</p>$$H=\frac{\dot a}{a}$$
<p>Dice di quale frazione cresce la cosa per ogni unità di tempo. Per l'universo la lettera $H$ è quella di Hubble, e sarà la protagonista.</p>
<h3>Un tempo nascosto</h3>
<p>Un tasso è «qualcosa per secondo», quindi $1/H$ è un tempo. La figura mostra che cos'è: è quanto indietro bisogna andare, lungo la retta della pendenza, per arrivare a zero. È una prima stima dell'età.</p>
<p>La stima è giusta solo se la crescita è sempre stata uguale. Se ha frenato, la cosa è più giovane di $1/H$. Se ha accelerato, più vecchia.</p>
<h3>Le somme di pezzettini</h3>
<p>Un ultimo simbolo: $\int$, l'{{integrale}}, che vuol dire «somma tanti pezzettini». Se sai la velocità in ogni istante, sommando ritrovi la strada. Lo useremo per l'età e per le distanze.</p>
<p class="riga">Vuoi più allenamento su pendenze e somme? Le prime tappe di ${corso('MEC', 'derivata', 'Meccanica analitica 1:1')} le costruiscono da capo.</p>`,
  q: ['Nella figura, sulla curva che frena, la retta azzurra tocca lo zero…', ['prima della vera nascita', 'esattamente alla nascita', 'dopo la vera nascita'], 0, 'In passato cresceva più in fretta di adesso, quindi ci ha messo meno di quanto dica la retta.', {k: 'm', t: 1.4}]});
}
