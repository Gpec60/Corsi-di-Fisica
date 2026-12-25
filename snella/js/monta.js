// Monta lezioni, domande, promemoria dei giochi e dizionario nella pagina, a partire dall'elenco LEZ
'use strict';
const PARTI = [
  ['aula', 'Prima di cominciare', 'Come funziona il corso, da soli o in gruppo, e la lista di quello che serve per i giochi. Meglio leggerla adesso, così c\'è il tempo di procurarsi tutto con calma.'],
  ['zero', 'Da zero', 'Tre idee, senza parole difficili: che cosa paga il cliente, perché si formano le file, quanto costano le cose ferme. Le parole sottolineate a puntini si toccano: ti ricordano che cosa vogliono dire.'],
  ['idee', 'Le idee', 'Da dove viene la produzione snella, su quali princìpi si regge, e come si impara a vedere gli sprechi che abbiamo sotto gli occhi tutti i giorni.'],
  ['flusso', 'Il flusso', 'Il ritmo del cliente, il pezzo singolo contro il lotto, le code, il collo di bottiglia. Alla fine una linea dritta si ripiega e diventa una cella.'],
  ['tirare', 'Tirare, non spingere', 'Si produce quello che è stato consumato, niente di più. Servono un cartellino, qualcuno che rifornisce le postazioni e cambi ridotti al minimo.'],
  ['qualita', 'La qualità alla fonte', 'Fermarsi al primo errore, rendere impossibile sbagliare, mettere i controlli dove servono e trovare la causa vera. Poi i numeri che distinguono un problema dal caso.'],
  ['stabilita', 'La stabilità', 'Senza ordine, metodo e macchine affidabili tutto il resto crolla. È la parte meno spettacolare e quella che fa la differenza.'],
  ['migliorare', 'Migliorare ogni giorno', 'Disegnare il viaggio del prodotto, fare piccoli esperimenti, raccontare un problema in un foglio. E mettere le persone al centro, davvero.'],
  ['oltre', 'Oltre la fabbrica', 'Uffici, fornitori, sicurezza, conti, digitale. E i limiti: dove il metodo si ferma, e perché tante aziende non ci riescono.'],
  ['palestra', 'Palestra', 'Una fabbrica in difficoltà da rimettere in piedi, il gioco finale con gli aeroplani e un piano per i primi novanta giorni.']];
{ const O = PARTI.map(p => p[0]), I = new Map(LEZ.map((l, i) => [l, i])); LEZ.sort((a, b) => O.indexOf(a.parte) - O.indexOf(b.parte) || I.get(a) - I.get(b)); }
const $ = i => document.getElementById(i), tutti = (s, e = document) => [...e.querySelectorAll(s)];
const DURATE = {smed: 20, fabbrica: 30, comefunziona: 10, materiali: 10, smedarea: 20, herbie: 20}, durata = l => { const G = GIOCHI.find(x => x.id === l.id); return G ? G.dur : DURATE[l.id] || (l.parte === 'zero' ? 12 : l.com && l.com.length > 2600 ? 20 : 15); };
{
  const testo = h => h.replace(/\{\{(\w+)(?:\|([^}]+))?\}\}/g, (_, k, t) => { const d = DIZ[k]; if (!d) throw Error('manca la parola ' + k); return `<button type="button" class="par" data-p="${k}">${t || (n => /^[A-Z5][A-Z0-9S]|^Cp|Ohno/.test(n) ? n : n.toLowerCase())(d.nome.split(/[,(]/)[0].trim())}</button>`; });
  const quiz = q => `<div class="prova"><h3>Una domanda</h3><p>${q[0]}</p><div class="seg">${q[1].map((o, i) => `<button type="button" data-i="${i}">${o}</button>`).join('')}</div><p class="r" aria-live="polite"></p>${q[4] ? '<button type="button" class="vedi btn sec" hidden>Guardalo nella figura</button>' : ''}</div>`;
  const solo = l => l.solo === 'sem', pra = l => PRATICA[l.id] ? `<div class="prat"><h3>In pratica</h3><p>${PRATICA[l.id]}</p></div>` : '';
  // un gioco si legge in quest'ordine: istruzioni, giri, schermo con il tempo, discussione
  const giri = l => GIOCHI.find(G => G.id === l.id).giri.map(([n, m, x], i) => `<li><b>${l.id === 'reparto' ? 'Fase' : 'Giro'} ${i + 1}: ${n}</b><span>${m} minuti</span><p>${x}</p></li>`).join('');
  const gioca = l => `<div class="band les gioca" id="${l.id}"><div class="in"><div class="capo"><h2>${l.t}</h2><p class="sot"><span>Gioco di gruppo</span>${INGL[l.id] ? `<span lang="en">${INGL[l.id]}</span>` : ''}<span>circa ${durata(l)} minuti</span></p><p class="lega">${l.lega}</p></div><div class="lett"></div><div class="txt">${testo(l.sem)}</div><div class="campo"><h3>${l.id === 'reparto' ? 'Le quattro fasi di ogni turno' : 'I giri'}</h3><ol class="giri">${giri(l)}</ol><h3>Lo schermo del gioco</h3><p class="dim">Proiettalo mentre giocate: scegli il giro, fai partire il tempo e segna il risultato.</p></div><figure data-f="${l.f}"></figure><div class="txt dopo"><div class="cor">${testo(l.poi)}</div><aside>${pra(l)}${quiz(l.q)}</aside></div></div></div>`;
  const corpo = (l, x, c = '') => `<div class="txt${c}"><div class="cor">${testo(x)}</div><aside>${pra(l)}${quiz(l.q)}</aside></div>`;
  const lezione = l => l.poi ? gioca(l) : `<div class="band les" id="${l.id}"><div class="in"><div class="capo"><h2${l.com ? ' class="fac"' : ''}>${l.t}</h2>${l.com ? `<h2 class="com">${l.tc || l.t}</h2>` : ''}<p class="sot">${INGL[l.id] ? `<span lang="en">${INGL[l.id]}</span>` : ''}<span>circa ${durata(l)} minuti</span></p><p class="lega">${l.lega}</p></div><div class="lett"></div><figure data-f="${l.f}"></figure>${l.com ? corpo(l, l.sem, ' fac') + corpo(l, l.com, ' com') : corpo(l, l.sem)}</div></div>`;
  // promemoria: i giochi di questa parte e quelli della prossima
  const O = PARTI.map(p => p[0]).filter(p => GIOCHI.some(G => G.parte === p)), riga = p => GIOCHI.filter(G => G.parte === p).map(G => `<p><a href="#${G.id}">${G.t}</a>: ${Object.keys(G.mat).filter(k => k !== 'orologio').map(k => MAT[k][0].replace(/^./, c => c.toLowerCase())).join(', ')}.</p>`).join('');
  const prom = id => { const i = O.indexOf(id), n = O[i + 1]; if (id === 'aula' || id === 'zero') return ''; return `<div class="prom"><h3>Da avere pronto per i giochi di questa parte</h3>${riga(id)}${n ? `<h3>Da cercare con calma, per la parte dopo</h3>${riga(n)}` : ''}<p class="dim">Quantità per il tuo gruppo: <a href="#materiali">Che cosa serve per i giochi</a>.</p></div>`; };
  $('qui-le-parti').outerHTML = PARTI.map(([id, n, intro]) => { const T_ = LEZ.filter(l => l.parte === id); return `<section id="${id}" hidden><div class="band open"><div class="in"><div><h1>${n}</h1><p>${intro}</p></div><ol>${T_.map(l => `<li><a href="#${l.id}"${GIOCHI.some(G => G.id === l.id) ? ' class="gio"' : ''}>${solo(l) || !l.com ? l.t : `<span class="fac">${l.t}</span><span class="com">${l.tc || l.t}</span>`}</a></li>`).join('')}</ol>${prom(id)}</div></div>${T_.map(lezione).join('')}</section>`; }).join('')
    + `<section id="parole" hidden><div class="band"><div class="in"><h1>Le parole</h1><p>Le parole del corso, in italiano e in inglese. Il titolo porta alla lezione che le spiega.</p><label for="cercap">Cerca una parola</label><input id="cercap" type="text" autocomplete="off"><div class="fasi" id="lpar">${Object.values(DIZ).map(d => `<div><a href="#${d.dove}">${d.nome}</a><small>${d.def}</small></div>`).join('')}</div></div></div></section>`;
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
    const b = e.target.closest('.prova button'); if (!b || !b.closest('.les')) return;
    const p = b.closest('.prova'), band = p.closest('.band'), q = LEZ.find(l => l.id === band.id).q;
    if (b.classList.contains('vedi')) { const c = band.querySelector('figure canvas'); c.closest('figure').scrollIntoView({block: 'start', behavior: still ? 'auto' : 'smooth'}); c._f.porta(q[4]); return; }
    const ok = +b.dataset.i === q[2], v = p.querySelector('.vedi'); if (v) v.hidden = false; tutti('.seg button', p).forEach(x => x.classList.remove('si', 'no')); b.classList.add(ok ? 'si' : 'no');
    p.querySelector('.r').textContent = ok ? 'Giusto. ' + q[3] : 'Non ancora. Riguarda la figura e riprova.';
  });
}
