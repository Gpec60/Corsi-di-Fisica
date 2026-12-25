// Da zero: contare, medie, logaritmo ed esponenziale, pendenze e aree
'use strict';
{
// ============================================================ MONETE
FIG.monete = {nome: 'Le monete', h: 430, st: {m: [1, 0, 1, 1, 0, 0, 1, 0, 1, 1]}, c: [['n', 'Quante monete', 2, 12, 1, 10, v => it(v, 0)]], b: [['l', 'Lanciale tutte']],
  dice: 'Tocca una moneta per girarla.',
  init(s) { while (s.m.length < 12) s.m.push(0); }, ch(s) { s.n = Math.round(s.n); while (s.m.length < 12) s.m.push(0); },
  B(s) { s.m = s.m.map(() => caso(2)); }, k: s => s.m.slice(0, s.n).reduce((a, b) => a + b, 0), P: (i, n, w) => { const q = Math.min(6, n), c = i % q, r = Math.floor(i / q), z = Math.min(w / q, 78); return [w / 2 + (c - (q - 1) / 2) * z, 46 + r * 74, Math.min(29, z * .42)]; },
  d(g, w, h, s) {
    s.m.slice(0, s.n).forEach((v, i) => { const [x, y, r] = this.P(i, s.n, w); const G = g.createLinearGradient(x - r, y - r, x + r, y + r); if (v) { G.addColorStop(0, '#fff0b8'); G.addColorStop(1, '#d98a1f'); } else { G.addColorStop(0, '#b9a9e6'); G.addColorStop(1, '#4b3585'); } Dot(g, x, y, r, G); g.beginPath(); g.arc(x, y, r * .8, 0, 7); g.strokeStyle = v ? '#8a4d06' : '#d9ccff'; g.lineWidth = 1.5; g.stroke(); T(g, v ? 'T' : 'C', x, y + 7, v ? '#5a2d00' : '#fff', 'center', 20); });
    const k = this.k(s), y0 = 215, H = h - y0 - 30, V = Array.from({length: s.n + 1}, (_, i) => Math.exp(lnB(s.n, i))), m = Math.max(...V), W = w - 24; Barre(g, V, [12, y0, W, H], m * 1.05, i => i === k ? K.ac : '#6b4fa3', 4);
    V.forEach((v, i) => { const x = 12 + (i + .5) * W / V.length; T(g, String(i), x, h - 10, i === k ? K.ac : K.dim, 'center', 13); if (W / V.length > 30) T(g, it(v, 0), x, y0 + H - clamp(v / m / 1.05, 0, 1) * H - 5, i === k ? K.ac : K.dim, 'center', 13); }); T(g, 'in quanti modi si ottiene ogni numero di teste', 12, y0 - 14, K.dim, 'left', 13);
  },
  m(s, x, y, w, h, f) { if (f) return false; for (let i = 0; i < s.n; i++) { const p = this.P(i, s.n, w); if (Math.hypot(x - p[0], y - p[1]) < p[2] + 6) { s.m[i] ^= 1; return true; } } return false; },
  o(s) { const k = this.k(s), W = Math.exp(lnB(s.n, k)); return `Hai <b>${k}</b> ${k === 1 ? 'testa' : 'teste'} su ${s.n}. Si può fare in <b>${it(W, 0)}</b> ${Math.round(W) === 1 ? 'modo' : 'modi'}, su ${it(2 ** s.n, 0)} disposizioni possibili: <b>${it(W / 2 ** s.n * 100, 2)}%</b>.`; },
  g: [['Dieci monete. Quella che vedi è una disposizione precisa: queste sì, quelle no.', {n: 10, m: [1, 0, 1, 1, 0, 0, 1, 0, 1, 1]}], ['Tutte teste si ottiene in un solo modo. Ogni moneta è obbligata.', {n: 10, m: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]}], ['Cinque teste si ottiene in 252 modi: puoi scegliere quali cinque.', {n: 10, m: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0]}], ['Con quattro monete puoi contarli a mano: 1, 4, 6, 4, 1.', {n: 4, m: [1, 1, 0, 0]}]],
  sf: [['Con 10 monete, trova un numero di teste che si ottiene esattamente in 45 modi.', s => s.n === 10 && Math.abs(Math.exp(lnB(10, FIG.monete.k(s))) - 45) < .5, 'Due teste, oppure otto: scegliere quali 2 sono teste è come scegliere quali 2 sono croci.'], ['Scegli 6 monete e trova il numero di teste più facile da ottenere.', s => s.n === 6 && FIG.monete.k(s) === 3, '20 modi su 64. Vince sempre la metà.']]};
L({id: 'contare', parte: 'zero', solo: 'sem', t: 'Contare in quanti modi', f: 'monete',
  lega: 'Tutto il corso poggia su un gesto da bambini: contare. Cominciamo con qualche moneta.',
  sem: R`<p>Lancia dieci monete. Qualunque cosa esca, quella disposizione precisa (questa testa, questa croce, questa testa…) è una su 1024, ed è rara quanto tutte le altre. Eppure dieci teste ci stupiscono e cinque no. Perché?</p>
<p>Perché di solito non guardiamo quali monete: guardiamo <b>quante teste</b>. E «cinque teste» non è una disposizione: sono 252 disposizioni diverse, che da lontano sembrano uguali.</p>
<h3>Due modi di descrivere la stessa cosa</h3>
<ul><li>Il {{micro|microstato}} è la descrizione completa: moneta per moneta.</li><li>Il {{macro|macrostato}} è quello che si vede da lontano: il numero di teste.</li></ul>
<p>Il numero di microstati dentro un macrostato si indica con $W$, dal tedesco <i>Wahrscheinlichkeit</i>, probabilità. Se tutte le disposizioni sono ugualmente facili, il macrostato con $W$ più grande è quello che si vede più spesso. Tieni stretta questa frase: diventerà l'entropia.</p>
<h3>Come si conta senza sbagliare</h3>
<p>Per mettere in fila $n$ oggetti ci sono $n\times(n-1)\times\dots\times2\times1$ modi. Si scrive $n!$ e si legge «n fattoriale». Per scegliere quali $k$ monete sono teste, su $n$:</p>$$W=\frac{n!}{k!\,(n-k)!}$$
<p>Si divide per $k!$ perché scambiare due teste fra loro non cambia niente, e lo stesso per le croci.</p>
<p class="riga">Prova: 4 monete, 2 teste. $4!=24$, $2!=2$. Quindi $24/(2\times2)=6$. Sono TTCC, TCTC, TCCT, CTTC, CTCT, CCTT.</p>`,
  q: ['Nella figura, con 10 monete, è più facile ottenere proprio TTTTTTTTTT oppure «cinque teste»?', ['Uguale: ogni disposizione vale una su 1024', '«Cinque teste», 252 volte più facile', 'Tutte teste'], 1, 'Dieci teste è una sola disposizione. «Cinque teste» ne raccoglie 252, e ognuna vale una su 1024.', {n: 10, m: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0]}]});

// ============================================================ DADI
FIG.dadi = {nome: 'Medie di dadi', h: 400, anim: 1, live: 1, c: [['d', 'Dadi per ogni lancio', 1, 60, 1, 1, v => it(v, 0)]], b: [['z', 'Ricomincia']], st: {va: 1},
  init(s) { s.H = new Float64Array(51); s.N = 0; s.a = s.b = 0; s.u = [4]; }, ch(s) { s.d = Math.round(s.d); this.init(s); }, B(s) { this.init(s); },
  d(g, w, h, s, t) {
    const L_ = s.N < 60 ? 1 : 12; if (s.N < 20000 && passo(s, t) >= 0) for (let q = 0; q < L_; q++) { const u = []; let S = 0; for (let i = 0; i < s.d; i++) { const v = 1 + caso(6); S += v; if (i < 12) u.push(v); } S /= s.d; s.N++; s.a += S; s.b += S * S; s.H[clamp(Math.round((S - 1) * 10), 0, 50)]++; s.u = u; }
    const D = (x, y, v) => { g.beginPath(); g.roundRect(x, y, 34, 34, 7); g.fillStyle = '#f8f3f4'; g.fill(); const q = {1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8]}[v]; q.forEach(i => Dot(g, x + 8 + (i % 3) * 9, y + 8 + Math.floor(i / 3) * 9, 3.2, '#3a1a63')); }; const n = Math.min(s.u.length, Math.floor(w / 40)); for (let i = 0; i < n; i++) D(w / 2 - n * 20 + i * 40 + 3, 8, s.u[i]);
    const m = Math.max(...s.H), Q = [24, 74, w - 48, h - 104]; Barre(g, [...s.H], Q, m || 1, i => tinta(.15 + .75 * i / 50), 1); const X = v => 24 + (v - 1 + .05) / 5.1 * (w - 48); for (let i = 1; i <= 6; i++) T(g, String(i), X(i), h - 10, K.dim, 'center', 13); Ln(g, [[X(3.5), 60], [X(3.5), h - 28]], '#fff', 1.5, [5, 5]); T(g, 'media 3,5', X(3.5) + 6, 70, '#fff', 'left', 13);
  },
  o(s) { const m = s.a / s.N, d = Math.sqrt(Math.max(0, s.b / s.N - m * m)); return `${it(s.N, 0)} lanci da ${s.d} ${s.d === 1 ? 'dado' : 'dadi'}. Media trovata: <b>${it(m, 2)}</b>. Larghezza del mucchio (deviazione standard): <b>${it(d, 2)}</b>. Previsione: 1,71 / √${s.d} = ${it(1.7078 / Math.sqrt(s.d), 2)}.`; },
  g: [['Un dado per volta: escono tutti i numeri, più o meno alla pari.', {d: 1}], ['Due dadi, e segniamo la media dei due. Il centro comincia a vincere.', {d: 2}], ['Con 16 dadi la media sta quasi sempre fra 3 e 4.', {d: 16}], ['Con 60 è quasi un numero sicuro. Il caso, sommato tante volte, diventa preciso.', {d: 60}]],
  sf: [['Trova quanti dadi servono perché la larghezza del mucchio sia circa metà di quella di un dado solo.', s => s.d === 4 && s.N > 60, 'Quattro: la larghezza si divide per la radice di 4, cioè per 2.']]};
L({id: 'medie', parte: 'zero', solo: 'sem', t: 'Tanti casi fanno una certezza', f: 'dadi',
  lega: 'Abbiamo contato i modi. Ora vediamo che cosa succede quando si mettono insieme tanti eventi a caso.',
  sem: R`<p>La {{prob|probabilità}} di un evento è un numero fra 0 e 1: quante volte succede, su tante prove. Per un dado ogni faccia ha probabilità $\frac16$.</p>
<p>La {{media}} si fa pesando ogni valore con la sua probabilità. Si scrive fra parentesi a punta:</p>$$\langle x\rangle=\sum_i p_i\,x_i$$
<p>Il simbolo $\sum$ (sigma) vuol dire «somma tutti». Per un dado: $\frac16(1+2+3+4+5+6)=3{,}5$. Un numero che nessun dado mostra mai.</p>
<h3>Quanto si sta lontani dalla media</h3>
<p>Si prende la distanza dalla media, la si eleva al quadrato, si fa la media, e alla fine si toglie il quadrato con una radice. È la <b>deviazione standard</b>, $\sigma$ (sigma piccolo):</p>$$\sigma=\sqrt{\langle x^2\rangle-\langle x\rangle^2}$$<p>Per un dado vale 1,71.</p>
<h3>La regola della radice</h3>
<p>Se fai la media di $N$ dadi, il mucchio si stringe di $\sqrt N$ volte. Con 100 dadi oscilla dieci volte meno, con 10 000 cento volte meno. E la forma, qualunque sia quella di partenza, diventa la stessa campana.</p>
<p>In un bicchiere d'aria ci sono circa $5\times10^{21}$ molecole. Le loro medie oscillano di una parte su settanta miliardi. Ecco perché un termometro dà un numero fermo, anche se sotto c'è solo caos.</p>
<p class="riga">$10^{21}$ vuol dire 1 seguito da 21 zeri. È un modo corto di scrivere numeri enormi.</p>`,
  q: ['Nella figura passi da 1 dado a 16 dadi per lancio. Il mucchio diventa…', ['Largo uguale, ma più alto', 'Circa 16 volte più stretto', 'Circa 4 volte più stretto'], 2, 'La radice di 16 è 4: da 1,71 si scende a circa 0,43.', {d: 16}]});

// ============================================================ LOGARITMO
FIG.regolo = {nome: 'Il regolo e il decadimento', h: 380, s: [['k', [['r', 'Moltiplicare sommando'], ['e', 'La curva che si dimezza']]]], c: [['a', 'Primo numero, oppure x', .1, 10, .05, 2, (v, s) => it(v, 2)], ['b', 'Secondo numero', 1, 10, .05, 3, v => it(v, 2)]],
  dice: 'Trascina il righello di sotto, o il punto sulla curva.',
  d(g, w, h, s) {
    if (s.k === 'r') {
      const z = (w - 30) / 2, a = Math.max(1, s.a), x0 = 15, X = v => x0 + Math.log10(v) * z, sg = X(a) - x0, riga = (y, dx, c, su, max) => { g.fillStyle = c; g.beginPath(); g.roundRect(x0 + dx - 10, y, Math.log10(max) * z + 20, 62, 8); g.fill(); for (let d = 1; d < max; d *= 10) for (let i = 1; i < 10; i++) for (let q = 0; q < (i < 5 ? 5 : 2); q++) { const v = d * (i + q / (i < 5 ? 5 : 2)); if (v > max) break; const x = X(v) + dx; Ln(g, su ? [[x, y + 62], [x, y + 62 - (q ? 9 : 18)]] : [[x, y], [x, y + (q ? 9 : 18)]], '#2a1440', 1.4); if (!q && (i < 6 || w > 520)) T(g, String(v), x, su ? y + 34 : y + 38, '#2a1440', 'center', 13); } T(g, String(max), X(max) + dx, su ? y + 34 : y + 38, '#2a1440', 'center', 13); };
      riga(90, 0, '#ffe0a8', true, 100); g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip(); riga(152, sg, '#d9c4ff', false, 10); g.restore();
      Arr(g, x0, 72, X(a), 72, K.C, 4); T(g, `ln ${it(a, 2)} = ${it(Math.log(a), 2)}`, x0, 60, K.C, 'left', 14); Arr(g, X(a), 238, X(a) + X(s.b) - x0, 238, K.viola, 4); T(g, `ln ${it(s.b, 2)} = ${it(Math.log(s.b), 2)}`, Math.min(X(a), w - 130), 260, K.viola, 'left', 14); const xp = X(a * s.b); Ln(g, [[xp, 84], [xp, 232]], K.hot, 2.5); Arr(g, x0, 296, xp, 296, K.oro, 4); T(g, `insieme: ln ${it(a * s.b, 2)} = ${it(Math.log(a * s.b), 2)}`, x0, 320, K.oro, 'left', 14); if (g._pr) g._pr.push([X(a) + 40, 180], [xp, 180]);
    } else {
      const G = Graf(g, [40, 24, w - 64, h - 70], [0, 5], [0, 1.05]); G.assi('x', 'e⁻ˣ'); G.f(x => Math.exp(-x), K.C, 3.5); for (let i = 1; i < 7; i++) { const x = i * Math.LN2; Ln(g, [G.P(x, 0), G.P(x, .5 ** i)], K.line, 1.5, [4, 4]); Dot(g, ...G.P(x, .5 ** i), 4, K.oro); if (i < 4) T(g, '1/' + 2 ** i, G.X(x) + 8, G.Y(.5 ** i) - 6, K.oro, 'left', 13); } const x = clamp(s.a, .1, 5), y = Math.exp(-x); Ln(g, [G.P(x + 1, 0), G.P(x - .35, y * 1.35)], '#fff', 1.5); Presa(g, ...G.P(x, y), K.C);
    }
  },
  m(s, x, y, w, h, f) { if (s.k === 'e') { s.a = clamp((x - 40) / (w - 64) * 5, .1, 5); return true; } const z = (w - 30) / 2; if (!f) s._x = [x, Math.log10(Math.max(1, s.a))]; else s.a = clamp(10 ** (s._x[1] + (x - s._x[0]) / z), 1, 10); return true; },
  o(s) { if (s.k === 'e') { const x = clamp(s.a, .1, 5); return `e<sup>−${it(x, 2)}</sup> = <b>${it(Math.exp(-x), 3)}</b>. Ogni volta che x cresce di 0,69 il valore si dimezza. La pendenza è ${it(-Math.exp(-x), 3)}: uguale all'altezza, col segno meno.`; } const a = Math.max(1, s.a); return `Lunghezza ${it(Math.log(a), 2)} più lunghezza ${it(Math.log(s.b), 2)} fa ${it(Math.log(a * s.b), 2)}, che sul righello è <b>${it(a * s.b, 2)}</b> = ${it(a, 2)} × ${it(s.b, 2)}.`; },
  g: [['Sul righello di sopra ogni numero sta a una distanza uguale al suo logaritmo. Il 10 è a metà del 100.', {k: 'r', a: 1, b: 3}], ['Sposta il righello di sotto fino al 2. Sopra il suo 3 leggi 6: hai moltiplicato mettendo in fila due lunghezze.', {k: 'r', a: 2, b: 3}], ['La funzione opposta è l\'esponenziale. Con il segno meno scende, dimezzandosi a passi uguali.', {k: 'e', a: .69}]],
  sf: [['Con il regolo fai 4 × 5. Che cosa leggi sopra?', s => s.k === 'r' && vic(s.a, 4, .06) && vic(s.b, 5, .06), 'Venti. Fino agli anni Settanta gli ingegneri facevano i conti così.'], ['Sulla curva trova x in modo che il valore sia un ottavo (0,125).', s => s.k === 'e' && vic(s.a, 2.079, .04), 'x = 2,08, cioè tre volte 0,69: tre dimezzamenti.']]};
L({id: 'logaritmo', parte: 'zero', solo: 'sem', t: 'Il logaritmo e l\'esponenziale', f: 'regolo',
  lega: 'I modi di disporre miliardi di atomi sono numeri impossibili da scrivere. Serve uno strumento che li renda maneggiabili.',
  sem: R`<p>Due sacchetti di monete. Il primo si può disporre in 252 modi, il secondo in 20. Insieme? Per ogni modo del primo ce ne sono 20 del secondo: $252\times20=5040$. <b>I modi si moltiplicano.</b></p>
<p>Moltiplicare è scomodo quando i numeri hanno miliardi di cifre. Il {{log|logaritmo}} risolve tutto, perché trasforma i prodotti in somme:</p>$$\ln(a\times b)=\ln a+\ln b$$
<p>Il logaritmo dice, in pratica, <b>quanto è lungo un numero</b>. Quello che usiamo qui si chiama naturale, si scrive $\ln$, e per ogni cifra in più cresce di circa 2,3.</p>
<h3>La funzione contraria</h3>
<p>Se $\ln y=x$, allora $y=e^x$, dove $e=2{,}718\dots$ L'{{exp|esponenziale}} fa la cosa opposta: trasforma somme in prodotti, $e^{a+b}=e^a\,e^b$.</p>
<p>Con il segno meno, $e^{-x}$ è la curva di ciò che si consuma in proporzione a quanto ce n'è: il caffè che si raffredda, l'aria che si dirada salendo. Fra qualche tappa sarà la formula più importante del corso.</p>
<p class="riga">Perché proprio $e$? Perché $e^x$ è l'unica curva la cui pendenza, in ogni punto, è uguale alla sua altezza. Guarda la retta bianca nella figura.</p>
<p>Un aiuto per i fattoriali: per numeri grandi vale la <b>formula di Stirling</b>, $\ln n!\approx n\ln n-n$. Per $n=100$ dà 360,5 invece di 363,7. Per gli atomi di un bicchiere l'errore è invisibile.</p>`,
  q: ['Sulla «curva che si dimezza», a x = 0,69 il valore è ½. A x = 1,38 quanto vale?', ['0', '¼', '⅓'], 1, 'Un altro passo da 0,69, un altro dimezzamento. A zero non arriva mai.', {k: 'e', a: 1.386}]});

// ============================================================ PENDENZE E AREE
FIG.pendenze = {nome: 'Pendenze e aree', h: 420, c: [['v', 'Volume', 6, 30, .1, 12, v => it(v, 1) + ' litri'], ['t', 'Temperatura', 200, 600, 5, 300, v => it(v, 0) + ' K']], s: [['k', [['p', 'Le due pendenze'], ['a', 'L\'area sotto la curva']]]], dice: 'Trascina il punto.',
  G: (g, w, h) => Graf(g, [46, 22, w - 62, h - 62], [0, 32], [0, 9]), p: (v, t) => .08314 * t / v * 1,
  d(g, w, h, s) {
    const G = this.G(g, w, h), p = this.p; G.assi('volume (litri)', 'pressione (bar)'); if (s.k === 'a') { const P = [G.P(6, 0)]; for (let i = 0; i <= 80; i++) { const v = 6 + (s.v - 6) * i / 80; P.push(G.P(v, p(v, s.t))); } P.push(G.P(s.v, 0)); Pol(g, P, '#8df0b055'); T(g, 'area', G.X((6 + s.v) / 2), G.Y(p(s.v, s.t) * .4) + 5, '#fff', 'center', 15); }
    for (let t = 200; t <= 600; t += 100) { G.f(v => p(v, t), tinta((t - 150) / 560, .65), 2, 1.5, 32); } G.f(v => p(v, s.t), '#fff', 3, 1.5, 32); T(g, '600 K', G.X(9.5), G.Y(p(9.5, 600)) - 8, tinta(.8), 'left', 13); T(g, '200 K', G.X(3.2), G.Y(p(3.2, 200)) + 20, tinta(.15), 'right', 13);
    const P0 = G.P(s.v, p(s.v, s.t)); if (s.k === 'p') { const m = -p(s.v, s.t) / s.v, q = 6; Ln(g, [G.P(s.v - q, p(s.v, s.t) - q * m), G.P(s.v + q, p(s.v, s.t) + q * m)], K.F, 3); T(g, 'solo V', G.X(s.v + q) + 4, clamp(G.Y(p(s.v, s.t) + q * m) + 4, 30, h - 46), K.F, 'left', 14); Arr(g, ...P0, P0[0], G.Y(p(s.v, s.t + 100)), K.C, 4); T(g, '+100 K', P0[0] + 8, G.Y(p(s.v, s.t + 100)) + 2, K.C, 'left', 14); } Presa(g, ...P0, '#fff');
  },
  m(s, x, y, w, h) { const v = clamp((x - 46) / (w - 62) * 32, 6, 30), p = (22 + h - 62 - y) / (h - 62) * 9; s.v = v; s.t = clamp(p * v / .08314, 200, 600); return true; },
  o(s) { const p = this.p(s.v, s.t); return s.k === 'p' ? `Pressione <b>${it(p, 2)} bar</b>. Se allarghi di un litro (stessa temperatura) cambia di <b>${it(-p / s.v, 3)}</b> bar. Se scaldi di un grado (stesso volume) cambia di <b>+${it(p / s.t, 4)}</b> bar.` : `Area da 6 a ${it(s.v, 1)} litri: <b>${it(100 * .08314 * s.t * Math.log(s.v / 6), 0)} joule</b>. Più avanti scoprirai che è il lavoro fatto dal gas.`; },
  g: [['Ogni curva è una temperatura. Il punto dice quanto volume e quanta pressione ha un gas.', {k: 'p', v: 12, t: 300}], ['La retta azzurra è la pendenza se cambi solo il volume. Dove la curva è ripida, è ripida anche lei.', {k: 'p', v: 6.5, t: 400}], ['La freccia arancio è l\'altra pendenza: volume fermo, si scalda.', {k: 'p', v: 12, t: 300}], ['L\'area sotto la curva somma tante strisce sottili: pressione per un pezzetto di volume.', {k: 'a', v: 24, t: 400}]],
  sf: [['Trova un punto in cui, scaldando di 100 gradi, la pressione sale di circa 1 bar.', s => vic(8.314 / s.v, 1, .03), 'A circa 8,3 litri. La temperatura del punto non conta: conta solo il volume.'], ['Scegli «L\'area sotto la curva» e ottieni circa 3000 joule.', s => s.k === 'a' && vic(8.314 * s.t * Math.log(s.v / 6), 3000, 60), 'Ci sono tanti modi: gas più caldo e poca espansione, o il contrario.']]};
L({id: 'pendenze', parte: 'zero', solo: 'sem', t: 'Pendenze e aree, con due manopole', f: 'pendenze',
  lega: 'Ultimo attrezzo. Un gas ha più manopole insieme, volume e temperatura: bisogna saper dire quale si sta girando.',
  sem: R`<p>La {{derivata}} dice quanto in fretta cambia una cosa quando se ne cambia un'altra di poco. Su un grafico è la pendenza della curva.</p>
<p>La pressione di un gas dipende da <b>due</b> cose: il volume $V$ e la temperatura $T$. Allora le pendenze sono due, e va detto che cosa si tiene fermo. Si scrive con una $\partial$ tonda, e la cosa ferma va in basso a destra:</p>$$\left(\frac{\partial p}{\partial V}\right)_{T}\qquad\left(\frac{\partial p}{\partial T}\right)_{V}$$
<p>La prima: «quanto cambia $p$ se allargo, a temperatura fissa». La seconda: «quanto cambia $p$ se scaldo, a volume fisso». In termodinamica quella letterina in basso è essenziale: cambiarla cambia il risultato.</p>
<h3>Le aree</h3>
<p>L'{{integrale}} fa il contrario: somma tante strisce sottilissime. Ogni striscia è alta $p$ e larga un pezzettino di volume $dV$:</p>$$\int p\,dV$$
<p>Il simbolo $\int$ è una esse allungata, da «somma». Il risultato è l'area sotto la curva.</p>
<p class="riga">Se vuoi più esercizio su derivate e integrali, le prime tappe di ${corso('MEC', 'derivata', 'Meccanica analitica 1:1')} li costruiscono da capo.</p>`,
  q: ['Nella figura, scaldi di 100 gradi tenendo fermo il volume. L\'aumento di pressione è più grande quando il gas è…', ['stretto in pochi litri', 'sparso in molti litri', 'uguale in tutti e due i casi'], 0, 'A 6 litri la freccia arancio è lunga cinque volte quella a 30 litri: nello spazio stretto gli urti in più pesano di più.', {k: 'p', v: 6.5, t: 300}]});
}
