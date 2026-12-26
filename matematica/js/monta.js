// Monta lezioni, domande, legami e dizionario nella pagina, a partire dall'elenco LEZ
'use strict';
const PARTI = [
  ['zero', 'Da zero', 'Non serve ricordare la scuola. Quattro idee reggono tutto il resto: una funzione è una macchina, un angolo è un giro, crescere in proporzione porta al numero e, avvicinarsi senza arrivare è un modo di calcolare. Le parole sottolineate a puntini si toccano: ti ricordano che cosa vogliono dire.'],
  ['analisi', 'Analisi', 'La matematica di ciò che cambia. Ingrandisci una curva finché diventa dritta, somma strisce sempre più sottili, poi indovina una curva intera guardandone un punto solo.'],
  ['numeri', 'Numeri complessi', 'Si parte da una palla lanciata in alto e da un\'equazione che sembra non avere soluzione. Per risolverla serve un numero nuovo. Lo costruiamo un passo alla volta: come si scrive, come si somma, come si moltiplica a mano, come si divide. Alla fine diventa il modo più comodo di descrivere tutto ciò che oscilla.'],
  ['vettori', 'Spazi vettoriali', 'Frecce, forze, colori, suoni, funzioni: cose diverse che ubbidiscono alle stesse due regole, sommare e moltiplicare per un numero. Da qui nascono le matrici, che partono da un problema di scuola, due equazioni con due incognite, e arrivano a descrivere rotazioni, deformazioni e volumi. Poi autovettori, lunghezze e angoli.'],
  ['tensori', 'Duali e tensori', 'Accanto a ogni spazio di vettori ce n\'è un altro, fatto delle macchine che li misurano. Mettendo insieme i due si costruiscono i tensori: oggetti che restano gli stessi anche quando tutti i loro numeri cambiano.'],
  ['hilbert', 'Spazi di Hilbert', 'Vettori con infinite componenti. Un suono è un punto, una corda che vibra è una somma di direzioni perpendicolari, e il principio di indeterminazione diventa un fatto di geometria.'],
  ['gruppi', 'Gruppi e simmetrie', 'Le mosse che lasciano una cosa uguale formano un\'algebra tutta loro. Si parte da un cubo e si arriva allo spin dell\'elettrone, passando per una cintura attorcigliata.'],
  ['geometria', 'Geometria differenziale', 'Il calcolo sulle superfici curve, senza guardarle da fuori. Mappe, forme, curvatura, trasporto: la lingua della relatività generale e di tutte le forze.']];
// l'ordine delle tappe: ogni lezione usa solo cose spiegate prima
const ORDINE = [['zero', 'macchina cerchio numeroe limite'], ['analisi', 'derivata integrale taylor'], ['numeri', 'complessi cpiano cprodotto cpolare eulero fasori risonanza'],
  ['vettori', 'spazio basi sistemi tabella matrici composizione inversa area gauss determinante funzioni autovettori esponenziale interno spettrale gradiente vincolo'],
  ['tensori', 'covettori baseduale musicali sforzo prodotto contrarre esterno'], ['hilbert', 'fourier proiezioni trasformata tamburo delta green'], ['gruppi', 'mosse ordine generatori cintura rappresentazioni comporre'],
  ['geometria', 'carte campi stokes buco residui curvatura gaussbonnet olonomia fibrati']];
{ const pos = {}; let n = 0; for (const [p, l] of ORDINE) for (const id of l.split(' ')) pos[id] = [p, n++];
  for (const l of LEZ) { if (!pos[l.id]) throw Error('lezione non in ORDINE: ' + l.id); l.parte = pos[l.id][0]; }
  if (n !== LEZ.length) throw Error('in ORDINE ci sono lezioni che non esistono: ' + Object.keys(pos).filter(k => !LEZ.some(l => l.id === k)));
  LEZ.sort((a, b) => pos[a.id][1] - pos[b.id][1]); }
const $ = i => document.getElementById(i), tutti = (s, e = document) => [...e.querySelectorAll(s)];
{
  const testo = h => h.replace(/\$\$[\s\S]+?\$\$|\$[^$]+\$/g, m => m.replace(/<(?=[a-z])/gi, '\\lt ')).replace(/\{\{(\w+)(?:\|([^}]+))?\}\}/g, (_, k, t) => { const d = DIZ[k]; if (!d) throw Error('manca la parola ' + k); return `<button type="button" class="par" data-p="${k}">${t || d.nome.split(',')[0].toLowerCase()}</button>`; });
  const quiz = q => `<div class="prova"><h3>Una domanda sulla figura</h3><p>${q[0]}</p><div class="seg">${q[1].map((o, i) => `<button type="button" data-i="${i}">${o}</button>`).join('')}</div><p class="r" aria-live="polite"></p><button type="button" class="vedi btn sec" hidden>Guardalo nella figura</button></div>`;
  const solo = l => l.solo === 'sem';
  const lezione = l => `<div class="band les" id="${l.id}"><div class="in"><h2${l.com ? ' class="fac"' : ''}>${l.t}</h2>${l.com ? `<h2 class="com">${l.tc || l.t}</h2>` : ''}<p class="lega">${l.lega}</p><figure data-f="${l.f}"></figure><div class="txt fac">${testo(l.sem)}</div>${l.com ? `<div class="txt com">${testo(l.com)}</div>` : ''}<div class="txt">${esempi(l)}${eserc(l)}${quiz(l.q)}</div></div></div>`;
  const esempi = l => (l.es || []).map(([t, h], i) => `<div class="es"><h3>Esempio svolto ${i + 1}. ${t}</h3>${testo(h)}</div>`).join('');
  const segnaposto = r => Array.isArray(r) || (r && r.in) ? 'numeri separati da ;' : typeof r === 'string' ? 'per esempio 3 − 2i' : 'un numero';
  const eserc = l => l.ex ? `<div class="esl"><h3>Ora tocca a te</h3><p class="tocco">Con carta e penna. Scrivi il risultato e controlla. Se ti blocchi, scopri un passo alla volta.</p>${l.ex.map((e, i) => `<div class="ex1" data-i="${i}"><p>${testo(e[0])}</p><form><input type="text" autocomplete="off" inputmode="text" aria-label="La tua risposta" placeholder="${e[3] || segnaposto(e[1])}"><button>Controlla</button></form><p class="r" aria-live="polite"></p><ol class="passi" hidden>${e[2].map(x => `<li hidden>${testo(x)}</li>`).join('')}</ol><button type="button" class="pss btn sec">Mostra un passo</button></div>`).join('')}</div>` : '';
  $('qui-le-parti').outerHTML = PARTI.map(([id, n, intro]) => { const T_ = LEZ.filter(l => l.parte === id); return `<section id="${id}" hidden><div class="band open"><div class="in"><div><h1>${n}</h1><p>${intro}</p></div><ol>${T_.map(l => `<li><a href="#${l.id}">${solo(l) ? l.t : `<span class="fac">${l.t}</span><span class="com">${l.tc || l.t}</span>`}</a></li>`).join('')}</ol></div></div>${T_.map(lezione).join('')}</section>`; }).join('')
    + `<section id="parole" hidden><div class="band"><div class="in"><h1>Le parole</h1><p>Le parole e i simboli del corso, nell'ordine in cui compaiono. Il titolo porta alla tappa che li spiega.</p><label for="cercap">Cerca una parola</label><input id="cercap" type="text" autocomplete="off"><div class="fasi" id="lpar">${Object.values(DIZ).map(d => `<div><a href="#${d.dove}">${d.nome}</a><small>${d.def}</small></div>`).join('')}</div></div></div></section>`;
  $('cercap').oninput = e => { const q = e.target.value.toLowerCase(); for (const d of $('lpar').children) d.hidden = !d.textContent.toLowerCase().includes(q); };
  // fumetto con la spiegazione di una parola
  const f = document.createElement('div'); f.id = 'fum'; f.setAttribute('role', 'status'); f.hidden = true; document.body.append(f); let di = null;
  document.addEventListener('click', e => {
    const b = e.target.closest('.par'); if (!b || (!f.hidden && di === b)) { f.hidden = true; return; }
    const d = DIZ[b.dataset.p]; di = b; f.innerHTML = `<b>${d.nome}</b><span>${d.def}</span>`; f.hidden = false;
    const r = b.getBoundingClientRect(), w = f.offsetWidth, h = f.offsetHeight; f.style.left = clamp(r.left, 10, innerWidth - w - 10) + 'px'; f.style.top = (r.bottom + h + 12 < innerHeight - 60 ? r.bottom + 6 : r.top - h - 6) + 'px';
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') f.hidden = true; }); addEventListener('scroll', () => f.hidden = true, {passive: true});
  // risposte alle domande
  document.addEventListener('click', e => {
    const b = e.target.closest('.prova button'); if (!b) return;
    const p = b.closest('.prova'), band = p.closest('.band'), q = LEZ.find(l => l.id === band.id).q;
    if (b.classList.contains('vedi')) { const c = band.querySelector('figure canvas'); c.closest('figure').scrollIntoView({block: 'start', behavior: still ? 'auto' : 'smooth'}); c._f.porta(q[4]); return; }
    const ok = +b.dataset.i === q[2]; p.querySelector('.vedi').hidden = false; tutti('.seg button', p).forEach(x => x.classList.remove('si', 'no')); b.classList.add(ok ? 'si' : 'no');
    p.querySelector('.r').textContent = ok ? 'Giusto. ' + q[3] : 'Non ancora. Riguarda la figura e riprova.';
  });
  // esercizi dentro le lezioni: numeri, numeri complessi (a + bi), liste separate da ;
  const num = t => { t = t.replace(/−|–/g, '-').replace(/,/g, '.'); const m = t.match(/^([+-]?[\d.]+)\/([\d.]+)$/); if (m) return +m[1] / +m[2]; return t === '' || t === '+' || t === '-' ? NaN : Number(t); };
  const cplx = t => { t = t.replace(/[\s*·()]/g, '').replace(/−|–/g, '-').replace(/,/g, '.').replace(/j/g, 'i'); if (!t) return null; let re = 0, im = 0; for (const p of t.replace(/(?!^)([+-])/g, ' $1').split(' ')) { if (p.endsWith('i')) { let c = p.slice(0, -1); if (c === '' || c === '+') c = '1'; if (c === '-') c = '-1'; const v = num(c); if (isNaN(v)) return null; im += v; } else { const v = num(p); if (isNaN(v)) return null; re += v; } } return [re, im]; };
  const vicinoA = (a, b) => Math.abs(a - b) <= Math.max(.011, Math.abs(b) * .02);
  const zc = s => { const m = s.replace(/\s/g, '').replace(/−/g, '-').match(/^([+-]?[\d.]*)([+-][\d.]*)i$|^([+-]?[\d.]*)i$|^([+-]?[\d.]+)$/); if (!m) return null; const n = x => x === '' || x === '+' ? 1 : x === '-' ? -1 : +x; return m[4] !== undefined ? [+m[4], 0] : m[3] !== undefined ? [0, n(m[3])] : [+m[1], n(m[2])]; };
  const giusto = (r, t) => { if (r && r.in) { const v = t.replace(/[()[\]]/g, '').trim().split(/\s*;\s*|\s+/).filter(Boolean).map(num).sort((a, b) => a - b), q = [...r.in].sort((a, b) => a - b); return v.some(isNaN) || v.length !== q.length ? `Servono ${q.length} numeri, separati da punto e virgola.` : v.every((x, i) => vicinoA(x, q[i])) ? 1 : 0; } if (Array.isArray(r)) { const v = t.replace(/[()[\]]/g, '').trim().split(/\s*;\s*|\s+/).filter(Boolean).map(num); return v.length === r.length && v.every((x, i) => vicinoA(x, r[i])) ? 1 : v.some(isNaN) || v.length !== r.length ? `Servono ${r.length} numeri, separati da punto e virgola.` : 0; } if (typeof r === 'string') { const z = cplx(t), w = zc(r); if (!z) return 'Scrivilo nella forma a + bi, per esempio 3 − 2i.'; return vicinoA(z[0], w[0]) && vicinoA(z[1], w[1]) ? 1 : 0; } const v = num(t.replace(/\s/g, '')); if (isNaN(v)) return 'Scrivi un numero.'; return vicinoA(v, r) ? 1 : 0; };
  let fatti = {}; try { fatti = JSON.parse(localStorage.getItem('mat-ex')) || {}; } catch (e) { /* senza memoria */ }
  document.addEventListener('submit', e => { const d = e.target.closest('.ex1'); if (!d) return; e.preventDefault(); const l = LEZ.find(x => x.id === d.closest('.band').id), k = +d.dataset.i, x = l.ex[k], r = d.querySelector('.r'), v = giusto(x[1], d.querySelector('input').value); r.textContent = v === 1 ? 'Giusto. ' + (x[4] || '') : v || 'Non ancora. Ricontrolla i segni e i conti, oppure scopri un passo.'; d.classList.toggle('ok', v === 1); if (v === 1) { fatti[l.id + k] = 1; try { localStorage.setItem('mat-ex', JSON.stringify(fatti)); } catch (er) { /* senza memoria */ } } });
  document.addEventListener('click', e => { const b = e.target.closest('.ex1 .pss'); if (!b) return; const p = b.parentNode.querySelector('.passi'); p.hidden = false; const n = p.querySelector('li[hidden]'); if (n) n.hidden = false; if (!p.querySelector('li[hidden]')) b.hidden = true; });
  tutti('.ex1').forEach(d => { if (fatti[d.closest('.band').id + d.dataset.i]) { d.classList.add('ok'); d.querySelector('.r').textContent = 'Già risolto.'; } });
  // le dimostrazioni si aprono con un tocco
  tutti('.uni').forEach(u => { const d = document.createElement('details'), h = u.querySelector('h3'), m = document.createElement('summary'); d.className = 'uni'; m.innerHTML = h.innerHTML; h.remove(); d.append(m, ...u.childNodes); u.replaceWith(d); });
}
