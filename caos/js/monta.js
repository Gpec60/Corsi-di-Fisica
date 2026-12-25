// Monta lezioni, domande, legami e dizionario nella pagina, a partire dall'elenco LEZ
'use strict';
const PARTI = [
  ['zero', 'Da zero', 'Non serve sapere niente prima. Quattro idee semplici reggono tutto il corso: ripetere una regola, raddoppiare, dire lo stato di una cosa con un punto, seguire una corrente. Le parole sottolineate a puntini si toccano: ti ricordano che cosa vogliono dire.'],
  ['ordine', 'L\'ordine', 'Prima del caos, il suo contrario. Che cosa può fare un sistema quando è tranquillo: fermarsi, cadere, girare in tondo. E perché, in due sole dimensioni, non può fare altro.'],
  ['nascita', 'Nasce il caos', 'Una moltiplicazione ripetuta, e una manopola. La giri piano e il futuro si divide in due, in quattro, in otto, finché diventa imprevedibile. Dietro c\'è un numero uguale per tutti.'],
  ['strani', 'Attrattori strani', 'Aria calda, tre equazioni, una farfalla. Traiettorie che non si ripetono mai e non se ne vanno mai: che forma ha il posto dove abitano?'],
  ['conserva', 'Caos senza attrito', 'Pendoli, biliardi, pianeti. Dove l\'energia si conserva non ci sono attrattori: ordine e caos convivono, mescolati come isole e mare.'],
  ['frattali', 'Frattali', 'La geometria che il caos si lascia dietro. Coste senza lunghezza, felci fatte di felci, e una formula di cinque lettere che contiene un universo.'],
  ['complessi', 'Sistemi complessi', 'Il contrario del caos semplice: tantissime parti, regole banali, e dal nulla compaiono stormi, onde, macchie di leopardo, valanghe.']];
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
