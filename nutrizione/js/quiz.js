// Domande: archivio, memoria delle risposte, esami
'use strict';
const leggi = (k, d) => { try { const v = JSON.parse(localStorage.getItem('nut-' + k)); return v === null ? d : v; } catch (e) { return d; } };
const scrivi = (k, v) => { try { localStorage.setItem('nut-' + k, JSON.stringify(v)); } catch (e) { /* senza memoria il corso funziona lo stesso */ } };
const GIORNO = 864e5, oggi = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return +d; };

// Q: {id, l lezione, p parte, d domanda, r [quattro risposte, la prima è giusta], w perché}
const Q = [], QI = {};
const mettiQ = q => { Q.push(q); QI[q.id] = q; };
LEZ.forEach(l => l.q.forEach((q, i) => mettiQ({id: l.id + ':' + i, l: l.id, p: l.parte, d: q[0], r: q[1], w: q[2]})));

// domande ricavate dalle tabelle: le tre risposte sbagliate vengono da altre righe con contenuto diverso
{
  const fai = (tab, col, dom, righe, spiega) => { const T_ = TAB[tab].r; T_.forEach((r, i) => { if (righe && !righe.includes(i)) return; const g = r[col], A = T_.filter((x, j) => j !== i && x[col] !== g && (!righe || righe.includes(j))); const V = [...new Set(A.map(x => x[col]))].filter(x => x !== g); if (V.length < 3) return; const S = mesc(V, caso(i * 977 + col * 31 + tab.length)).slice(0, 3), l = r[r.length - 1]; mettiQ({id: `t:${tab}:${i}:${col}`, l, p: LEZ.find(x => x.id === l).parte, d: dom(r), r: [g, ...S], w: spiega(r)}); }); };
  const nm = r => r[0].split(', ')[0].replace(/^(B\d+|[ACDEK])$/, 'vitamina $1'), la = s => /^vitamina/.test(s) ? 'della ' + s : s;
  fai('vitamine', 3, r => `Quale quadro è tipico della carenza ${la(nm(r))}?`, [0, 2, 3, 6, 8, 9, 10, 11, 12], r => `${r[0]}: ${r[3]}.`);
  fai('vitamine', 1, r => `Qual è la forma attiva o coenzimatica ${la(nm(r))}?`, [0, 1, 2, 3, 4, 6, 7, 9, 10], r => `${r[0]}: ${r[1]}.`);
  fai('ormoni', 1, r => `Da dove viene ${ARTI[r[0]]}?`, [0, 1, 2, 5, 7, 8, 9, 10, 13, 14, 18, 19, 20, 21, 23], r => `${r[0]}: ${r[1]}. Effetto: ${r[3]}.`);
  fai('ormoni', 3, r => `Qual è l'effetto principale ${DARTI[r[0]]}?`, [1, 2, 5, 7, 9, 10, 13, 14, 18, 19, 21, 24], r => `${r[0]}, da ${r[1]}: ${r[3]}.`);
}

// memoria: per ogni domanda [volte, giuste, scatola, prossimo giorno, sbagliata almeno una volta]
let MEM = leggi('mem', {});
const SALTI = [1, 3, 7, 16];
function segna(id, bene) { const m = MEM[id] || [0, 0, 0, 0, 0]; m[0]++; if (bene) { m[1]++; if (m[4]) { m[3] = oggi() + SALTI[Math.min(m[2], 3)] * GIORNO; m[2]++; if (m[2] > 4) m[4] = 0; } } else { m[4] = 1; m[2] = 0; m[3] = 0; } MEM[id] = m; scrivi('mem', MEM); }
const daRivedere = () => Object.keys(MEM).filter(k => QI[k] && MEM[k][4] && MEM[k][3] <= oggi());
const aperti = () => Object.keys(MEM).filter(k => QI[k] && MEM[k][4]);
// preparazione su una parte: quota di domande con almeno una risposta giusta e senza errori aperti
const pronto = p => { const A = Q.filter(q => q.p === p); return A.filter(q => MEM[q.id] && MEM[q.id][1] && !MEM[q.id][4]).length / A.length; };

// scelta: prima le mai viste, poi le meno viste; non più di "max" per lezione se si può
function pesca(A, n) {
  const P = mesc(A).sort((a, b) => (MEM[a.id] ? MEM[a.id][0] : 0) - (MEM[b.id] ? MEM[b.id][0] : 0)), per = {}, S = [], R_ = [], max = Math.ceil(n / Math.max(1, new Set(A.map(q => q.l)).size)) + 1;
  for (const q of P) { if (S.length < n && (per[q.l] || 0) < max) { per[q.l] = (per[q.l] || 0) + 1; S.push(q); } else R_.push(q); }
  while (S.length < n && R_.length) S.push(R_.shift()); return mesc(S);
}
const compito = (ids, o) => ({...o, q: ids.map(q => [q.id, mesc([0, 1, 2, 3])]), a: {}, m: {}, i: 0, t0: Date.now()});
// esame dopo una parte: 15 domande della parte e 5 di quelle prima
function esameParte(p) { const i = PARTI.findIndex(x => x[0] === p), prima = PARTI.slice(0, i).map(x => x[0]); const A = pesca(Q.filter(q => q.p === p), i ? 15 : 20), B = i ? pesca(Q.filter(q => prima.includes(q.p)), 5) : []; return compito([...A, ...B], {tipo: 'parte', p, pen: 0, min: 0}); }
function simulazione(o) { const S = o.parti.length ? o.parti : PARTI.map(p => p[0]), tot = o.n || 1e9; let X = []; if (!o.n) X = mesc(Q.filter(q => S.includes(q.p))); else { const W = S.map(p => LEZ.filter(l => l.parte === p).length), sw = W.reduce((a, b) => a + b, 0), N = W.map(w => Math.floor(tot * w / sw)); let r = tot - N.reduce((a, b) => a + b, 0); for (let i = 0; r > 0; i = (i + 1) % N.length, r--) N[i]++; S.forEach((p, i) => X.push(...pesca(Q.filter(q => q.p === p), N[i]))); X = mesc(X); } return compito(X, {tipo: 'sim', parti: S, pen: o.pen, min: o.min}); }
const conto = c => { let g = 0, s = 0, v = 0; c.q.forEach(([id], i) => { const a = c.a[i]; a === undefined ? v++ : a === 0 ? g++ : s++; }); const punti = Math.max(0, g - s * c.pen); return {g, s, v, n: c.q.length, punti, voto: Math.round(punti / c.q.length * 30)}; };
