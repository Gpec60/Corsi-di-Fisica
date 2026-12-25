// Da zero: valore, coda, soldi fermi (solo percorso Semplice)
'use strict';
{
const C0 = '#123f50';
// ============================================================ IL VALORE
FIG.valore = {nome: 'La giornata di un ordine', h: 400, c: [['v', 'Macchine più veloci', 0, 100, 1, 0, v => '+' + it(v, 0) + '%'], ['a', 'Attese tolte', 0, 95, 1, 0, v => '−' + it(v, 0) + '%']], dice: 'Sposta le due manopole una alla volta e guarda quale accorcia davvero la barra.',
  k: s => { const L = [['ordine in ufficio', 26, .3], ['attesa del materiale', 40, 0], ['taglio', 0, .8], ['attesa', 22, 0], ['verniciatura', 0, 1.1], ['attesa', 31, 0], ['montaggio', 0, .8], ['attesa spedizione', 17, 0]]; return L.map(([n, at, la]) => [n, at * (1 - s.a / 100), la / (1 + s.v / 100)]); },
  d(g, w, h, s) {
    fondo(g, w, h, C0); const P = this.k(s), tot = 139, x0 = 18, W = w - 36, y = h * .34; let x = x0; T(g, 'Dal primo contatto alla consegna: ore di lavoro in calendario', x0, 26, K.dim);
    Rq(g, x0, y, W, 62, '#ffffff0a', 4); for (const [n, a, l] of P) { const wa = a / tot * W, wl = Math.max(l ? 2.5 : 0, l / tot * W); if (a) { Rq(g, x, y, wa - 1, 62, conA(K.no, .75), 2); x += wa; } if (l) { Rq(g, x, y - 12, wl, 86, K.si, 1); x += wl; } }
    for (let i = 0; i <= 136; i += 24) { const X = x0 + i / tot * W; Ln(g, [[X, y + 78], [X, y + 86]], K.dim, 1); T(g, i ? it(i / 8) + ' g' : '0', X, y + 104, K.dim, 'center', 12); }
    const A = P.reduce((q, p) => q + p[1], 0), B = P.reduce((q, p) => q + p[2], 0); Rq(g, x0, h - 74, 14, 14, K.no, 3); T(g, `attesa: ${it(A, 1)} ore`, x0 + 22, h - 62); Rq(g, x0, h - 46, 14, 14, K.si, 3); T(g, `lavoro che cambia il prodotto: ${it(B, 1)} ore`, x0 + 22, h - 34);
  },
  o(s) { const P = this.k(s), A = P.reduce((q, p) => q + p[1], 0), B = P.reduce((q, p) => q + p[2], 0); return `Il cliente aspetta <b>${it((A + B) / 8, 1)} giorni</b>. Il lavoro vero è il <b>${it(100 * B / (A + B), 1)}%</b> del tempo.`; },
  g: [['Una sedia su misura: 17 giorni di attesa per tre ore di lavoro. Le strisce verdi sono il lavoro.', {v: 0, a: 0}], ['Compri macchine due volte più veloci. La barra quasi non si muove.', {v: 100, a: 0}], ['Lasci le macchine com\'erano e togli metà delle attese.', {v: 0, a: 50}], ['Togli il 90% delle attese: la sedia arriva in due giorni.', {v: 0, a: 90}]],
  sf: [['Porta la consegna sotto i 5 giorni.', s => { const P = FIG.valore.k(s); return P.reduce((q, p) => q + p[1] + p[2], 0) < 40; }, 'Si può fare solo con la manopola delle attese. Le macchine, da sole, tolgono un\'ora e mezza.']]};
L({id: 'valore', solo: 'sem', parte: 'zero', t: 'Che cosa paga il cliente', f: 'valore', lega: 'Prima di ogni tecnica c\'è una domanda sola: chi compra, che cosa sta comprando?',
  sem: `<p>Ordini una sedia su misura. Arriva dopo diciassette giorni. Se segui la sedia minuto per minuto scopri una cosa strana: qualcuno ci ha lavorato per tre ore. Per tutto il resto del tempo la sedia, o il foglio con il tuo ordine, stava fermo ad aspettare.</p>
<p>Il lavoro che trasforma il prodotto, e che tu saresti disposto a pagare, si chiama {{valore}}. Tagliare il legno è valore. Spostare il legno da un magazzino all'altro no: la sedia non diventa più bella perché ha viaggiato.</p>
<h3>Tre tipi di attività</h3><ul><li><b>Valore</b>: cambia il prodotto come lo vuole il cliente.</li><li><b>Necessario ma senza valore</b>: oggi non puoi farne a meno, come un controllo di legge. Si riduce, non si cancella.</li><li><b>{{spreco|Spreco}}</b>: non serve a nessuno. Si toglie.</li></ul>
<h3>L'errore più comune</h3><p>Quando un'azienda vuole andare più in fretta compra macchine più veloci. Così migliora le tre ore e lascia stare i diciassette giorni. La {{snella|produzione snella}} fa il contrario: guarda prima le attese, perché è lì che si nasconde quasi tutto il tempo.</p>`,
  q: ['Le macchine diventano due volte più veloci. Di quanto si accorcia la consegna?', ['Della metà', 'Di circa un quarto', 'Quasi per niente'], 2, 'Si risparmia un\'ora e mezza su diciassette giorni. Il lavoro era già la parte piccola.', {v: 100, a: 0}]});

// ============================================================ LA FILA
FIG.fila = {nome: 'La scorta fra due reparti', h: 420, anim: 1, live: 1, c: [['p', 'Pezzi che arrivano ogni ora', 0, 20, 1, 12, v => it(v, 0)], ['u', 'Pezzi che escono ogni ora', 0, 20, 1, 10, v => it(v, 0)]], b: [['z', 'Ricomincia']], st: {q: 6, H: [], t: 0, va: 1}, dice: 'Cambia quanto entra e quanto esce. Il livello è la scorta fra i due reparti.',
  init(s) { s.H = [6]; }, B(s) { s.q = 6; s.H = [6]; s.t = 0; },
  d(g, w, h, s, t) {
    const dt = passo(s, t) * .9; s.t += dt; const esce = s.q > 0 ? s.u : Math.min(s.u, s.p); s.q = clamp(s.q + (s.p - esce) * dt, 0, 60); while (s.H.length < s.t * 12) s.H.push(s.q); if (s.H.length > 240) { s.H.shift(); s.t = s.H.length / 12; }
    fondo(g, w, h, C0); const x = w * .06, W = w * .32, y = 74, H = h - 118, l = s.q / 60 * H; Rq(g, x, y, W, H, '#0a1216', 8, K.line); g.save(); g.beginPath(); g.roundRect(x, y, W, H, 8); g.clip(); const G = g.createLinearGradient(0, y, 0, y + H); G.addColorStop(0, '#ff9f43'); G.addColorStop(1, '#a85a14'); g.fillStyle = G; g.beginPath(); g.moveTo(x, y + H); for (let i = 0; i <= 30; i++) g.lineTo(x + W * i / 30, y + H - l + Math.sin(i * .7 + t * 3) * Math.min(3, l * .1)); g.lineTo(x + W, y + H); g.fill(); g.restore();
    if (s.p) Ln(g, [[x + W * .25, 30], [x + W * .25, y + H - l]], conA(K.a, .85), s.p * .7); if (esce > 0) Ln(g, [[x + W * .75, y + H - 3], [x + W * .75, h - 12]], conA(K.b, .9), esce * .7); T(g, 'entra', x + W * .25 + 14, 44, K.a); T(g, 'esce', x + W * .75 + 14, h - 14, K.b); Eti(g, `${it(s.q, 0)} pezzi`, x + W / 2, y + H - l - 10 < y + 20 ? y + 26 : y + H - l - 10, K.ink, 'center', 16);
    const Q = Graf(g, [w * .47, y, w * .49, H], [0, 20], [0, 60]); Q.assi('ore', 'scorta nel tempo'); Ln(g, s.H.map((v, i) => Q.P(i / 12, v)), K.a, 2.5);
  },
  o(s) { const e = s.p - s.u; return `${e > 0 ? `La scorta cresce di <b>${e}</b> pezzi all'ora.` : e < 0 ? (s.q > .5 ? `La scorta cala di <b>${-e}</b> pezzi all'ora.` : 'Scorta finita: chi sta a valle <b>aspetta</b>.') : 'Entra quanto esce: la scorta <b>resta com\'è</b>, anche se è troppa.'} Un pezzo che arriva ora esce fra <b>${s.u ? it(s.q / s.u, 1) + ' ore' : 'chissà quando'}</b>.`; },
  g: [['Arrivano 12 pezzi all\'ora, ne escono 10. La vasca si riempie, piano ma sempre.', {p: 12, u: 10}], ['Il primo reparto corre ancora di più: 18 all\'ora. Produce di più, consegna uguale.', {p: 18, u: 10}], ['Rallenta a 10. La scorta smette di crescere, ma quella accumulata resta lì.', {p: 10, u: 10}], ['Per svuotare la vasca il primo deve, per un po\', fare meno del secondo.', {p: 6, u: 10}]],
  sf: [['Porta la scorta vicino a zero e tienila lì, con almeno 8 pezzi all\'ora in uscita.', s => s.q < 3 && s.u >= 8 && Math.abs(s.p - s.u) <= 1, 'Prima svuoti, poi fai andare i due reparti allo stesso passo.']]};
L({id: 'fila', solo: 'sem', parte: 'zero', t: 'La vasca che si riempie', f: 'fila', lega: 'Le attese non nascono dal nulla: le crea chi produce più in fretta di chi viene dopo.',
  sem: `<p>Immagina due reparti in fila. Il primo prepara i pezzi, il secondo li monta. Fra i due c'è una {{scorta}}: i pezzi fatti dal primo e non ancora presi dal secondo. Funziona come una vasca, con un rubinetto e uno scarico.</p>
<p>Se il rubinetto butta più dello scarico, l'acqua sale. Non importa quanto sia bravo il primo reparto: dalla fabbrica escono i pezzi del secondo. Correre di più a monte riempie solo la vasca.</p>
<h3>Ogni pezzo in fila è tempo</h3><p>Se davanti a te ci sono sessanta pezzi e ne escono dieci all'ora, il tuo aspetterà sei ore. Quindi una scorta non è solo ingombro: è <b>attesa in forma di oggetti</b>. Ridurre le scorte e ridurre i tempi di consegna sono la stessa cosa.</p>
<h3>Sembra ovvio, ma</h3><p>In molte fabbriche i reparti si giudicano da quanto producono, ognuno per conto suo. Così il primo ha tutto l'interesse a correre, e la vasca trabocca. Il problema non sono le persone. È la regola con cui le misuriamo.</p>`,
  q: ['Il primo reparto passa da 12 a 18 pezzi all\'ora, il secondo resta a 10. Quanti pezzi in più riceve il cliente?', ['Sei all\'ora', 'Nessuno', 'Tre all\'ora'], 1, 'Il cliente riceve quello che esce dal secondo reparto: dieci all\'ora, come prima. Il resto finisce in magazzino.', {p: 18, u: 10}]});

// ============================================================ I SOLDI FERMI
FIG.soldi = {nome: 'Quanto costa tenere fermo', h: 410, c: [['g', 'Giorni di scorta', 1, 90, 1, 45, v => it(v, 0)], ['c', 'Materiale consumato ogni giorno', 1, 50, 1, 10, v => it(v, 0) + ' mila €'], ['p', 'Costo annuo di tenerlo', 5, 35, 1, 20, v => it(v, 0) + '%']], dice: 'Ogni cassa sullo scaffale vale diecimila euro.',
  d(g, w, h, s) {
    fondo(g, w, h, C0); const n = Math.round(s.g * s.c / 10), per = Math.floor((w - 40) / 23), righe = Math.max(5, Math.ceil(450 / per)), z = Math.min(17, (h - 96) / righe / 1.25); const pc = Math.floor((w - 44) / (z * 1.4)); T(g, 'capitale fermo in magazzino', 20, 28, K.dim);
    const R_ = Math.ceil(450 / pc); for (let r = 0; r < R_; r++) Ln(g, [[16, h - 44 - r * z * 1.42 + z * .5], [w - 16, h - 44 - r * z * 1.42 + z * .5]], '#2f5868', 2); for (let i = 0; i < Math.min(n, pc * R_); i++) Cassa(g, 26 + (i % pc) * z * 1.4, h - 44 - Math.floor(i / pc) * z * 1.42, z * .82, i < n ? K.a : K.dim);
    Eti(g, it(s.g * s.c * 1000, 0) + ' €', w - 20, 34, K.a, 'right', 22);
  },
  o(s) { const V = s.g * s.c * 1000; return `Fermi <b>${it(V, 0)} €</b>. Tenerli lì costa circa <b>${it(V * s.p / 100, 0)} € all'anno</b>. La scorta «gira» ${it(365 / s.g, 1)} volte all'anno.`; },
  g: [['Quarantacinque giorni di materiale, diecimila euro al giorno: quasi mezzo milione fermo.', {g: 45, c: 10, p: 20}], ['Con dieci giorni la stessa fabbrica lavora uguale, e libera 350 mila euro.', {g: 10}], ['Se il materiale costa di più, la differenza pesa di più.', {g: 45, c: 30}]],
  sf: [['Con 10 mila euro al giorno, spendi meno di 20 mila euro all\'anno per tenere la scorta, lasciando il costo al 20%.', s => s.c === 10 && s.p === 20 && s.g < 10, 'Servono meno di dieci giorni di scorta. Come arrivarci senza restare a secco è l\'argomento della parte «Tirare».']]};
L({id: 'soldi', solo: 'sem', parte: 'zero', t: 'I soldi fermi sullo scaffale', f: 'soldi', lega: 'La scorta è attesa. Ma è anche denaro, già speso e non ancora tornato.',
  sem: `<p>Tutto quello che vedi su uno scaffale è stato pagato. Finché non esce dalla porta come prodotto venduto, quei soldi non lavorano. Li hai prestati al tuo magazzino.</p>
<p>E tenerli lì non è gratis: ci sono l'affitto dello spazio, l'assicurazione, chi li sposta, i pezzi che si rovinano o passano di moda, gli interessi alla banca. Messi insieme, si usa spesso una stima fra il quindici e il trenta per cento del valore ogni anno. Il numero giusto è quello della tua azienda: si calcola, non si copia.</p>
<h3>Le scorte nascondono i problemi</h3><p>C'è un'immagine famosa. La fabbrica è una barca, le scorte sono l'acqua, i problemi sono le rocce sul fondo. Con l'acqua alta la barca passa e nessuno vede le rocce: la macchina che si ferma, il fornitore in ritardo, il pezzo difettoso. Abbassi l'acqua e le rocce spuntano.</p>
<p>Attenzione al verso, però. Non si abbassa l'acqua di colpo per far vedere che si è coraggiosi: ci si sfonda la chiglia. Si abbassa un poco, si toglie la prima roccia, si abbassa ancora.</p>
<h3>Ora hai le tre idee di base</h3><p>Valore, scorta, tempo. Con queste si capisce tutto il resto del corso.</p>`,
  q: ['Dimezzi i giorni di scorta. Che cosa succede al capitale fermo?', ['Si dimezza', 'Cala di un quarto', 'Resta uguale'], 0, 'Capitale e giorni vanno di pari passo: metà giorni, metà soldi fermi, metà costo per tenerli.', {g: 22}]});
}
