// Monta lezioni, domande, legami e dizionario nella pagina, a partire dall'elenco LEZ
'use strict';
const PARTI = [
  ['zero', 'Da zero', 'Un solido è fatto di molle, tante e piccolissime. Con quattro idee si parte: la molla, la forza divisa per l\'area, l\'allungamento diviso per la lunghezza, la leva. Le parole sottolineate a puntini si toccano: ti ricordano che cosa vogliono dire.'],
  ['sforzo', 'Lo sforzo', 'Dentro un pilastro fermo passa una quantità enorme di forza, e non si vede. Taglia il solido con l\'immaginazione, guarda che cosa si scambiano le due facce, e poi lascia che sia la luce a mostrartelo.'],
  ['deforma', 'La deformazione', 'Un corpo spinto cambia forma, sempre, anche il granito. Qui si misura quanto, si trova la legge che lega forma e forza, e si scopre che un solido sa trasportare onde che un liquido non può avere.'],
  ['strutture', 'Le strutture', 'Travi, colonne, tralicci, caldaie. Quasi tutto lo spessore di una trave lavora per niente, e una colonna può cedere molto prima che il materiale sia stanco. La forma conta quanto la materia.'],
  ['rottura', 'La rottura', 'Perché l\'acciaio avvisa e il vetro no. Difetti che scorrono, fori che triplicano lo sforzo, crepe che aspettano la lunghezza giusta, e la pazienza della fatica.'],
  ['calcolo', 'Calcolare e progettare', 'La natura sceglie la forma che costa meno energia: lo stesso principio fa funzionare i programmi degli ingegneri. Lo vedrai calcolare in diretta, e poi scavare da solo la forma migliore.'],
  ['oltre', 'Oltre', 'Gomma che si allunga di sette volte, materiali che si gonfiano quando li tiri, cristalli dove i difetti sono curvatura. E alla fine lo sforzo esce dai solidi e va a curvare lo spaziotempo.']];
const $ = i => document.getElementById(i), tutti = (s, e = document) => [...e.querySelectorAll(s)];
{
  const testo = h => h.replace(/\$\$[\s\S]+?\$\$|\$[^$]+\$/g, m => m.replace(/<(?=[a-z])/gi, '\\lt ')).replace(/\{\{(\w+)(?:\|([^}]+))?\}\}/g, (_, k, t) => { const d = DIZ[k]; if (!d) throw Error('manca la parola ' + k); return `<button type="button" class="par" data-p="${k}">${t || d.nome.split(',')[0].toLowerCase()}</button>`; });
  const quiz = q => `<div class="prova"><h3>Una domanda sulla figura</h3><p>${q[0]}</p><div class="seg">${q[1].map((o, i) => `<button type="button" data-i="${i}">${o}</button>`).join('')}</div><p class="r" aria-live="polite"></p><button type="button" class="vedi btn sec" hidden>Guardalo nella figura</button></div>`;
  const solo = l => l.solo === 'sem';
  const lezione = l => `<div class="band les" id="${l.id}"><div class="in"><h2${l.com ? ' class="fac"' : ''}>${l.t}</h2>${l.com ? `<h2 class="com">${l.tc || l.t}</h2>` : ''}<p class="lega">${l.lega}</p><figure data-f="${l.f}"></figure><div class="txt fac">${testo(l.sem)}${quiz(l.q)}</div>${l.com ? `<div class="txt com">${testo(l.com)}${quiz(l.q)}</div>` : ''}</div></div>`;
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
  // le dimostrazioni si aprono con un tocco
  tutti('.uni').forEach(u => { const d = document.createElement('details'), h = u.querySelector('h3'), m = document.createElement('summary'); d.className = 'uni'; m.innerHTML = h.innerHTML; h.remove(); d.append(m, ...u.childNodes); u.replaceWith(d); });
}
