// Monta lezioni, domande e dizionario nella pagina, a partire dall'elenco LEZ
'use strict';
const PARTI = [
  ['zero', 'Da zero', 'Tre idee per partire, con parole di tutti i giorni: il tubo, le forbici, i messaggi. Le parole sottolineate a puntini si toccano: ti ricordano che cosa vogliono dire.'],
  ['comando', 'Chi comanda', 'La parete, i suoi due plessi, il nervo vago, gli ormoni, il ritmo. Qui ci sono il riflesso lungo e il riflesso corto, da accendere e da tagliare.'],
  ['bocca', 'Bocca ed esofago', 'Un litro di saliva al giorno e un riflesso che, una volta partito, non si ferma più.'],
  ['stomaco', 'Lo stomaco', 'Una fabbrica di acido che non digerisce sé stessa. Le cellule, la pompa, i tre segnali, le tre fasi: cefalica, gastrica, intestinale.'],
  ['duodeno', 'Il duodeno e i suoi aiuti', 'Arrivano pancreas e bile. L\'acido si spegne, gli enzimi si accendono, l\'intestino mescola.'],
  ['assorbi', 'Assorbire', 'Ogni molecola ha la sua porta. Zuccheri, proteine, grassi, acqua, ferro e vitamine: come entrano, dove, e che cosa succede se la porta è chiusa.'],
  ['oltre', 'Fino in fondo', 'Il colon e i suoi batteri, l\'ultima decisione, la sazietà. E poi si gira tutto al contrario: dal sintomo al guasto.']];
const $ = i => document.getElementById(i), tutti = (s, e = document) => [...e.querySelectorAll(s)];
{
  const testo = h => h.replace(/\{\{(\w+)(?:\|([^}]+))?\}\}/g, (_, k, t) => { const d = DIZ[k]; if (!d) throw Error('manca la parola ' + k); const n = d.nome.split(/[,(]/)[0].trim(); return `<button type="button" class="par" data-p="${k}">${t || (/^(pH|CCK|SGLT|CFTR|GRP|FANS)/.test(n) ? n : n.toLowerCase())}</button>`; }).replace(/([^\s<>]*')(<button[^>]*>[^<]*<\/button>[.,;:]?)/g, '<span class="nw">$1$2</span>');
  const quiz = q => `<div class="prova"><h3>Una domanda</h3><p>${q[0]}</p><div class="seg">${q[1].map((o, i) => `<button type="button" data-i="${i}">${o}</button>`).join('')}</div><p class="r" aria-live="polite"></p><button type="button" class="vedi btn sec" hidden>Guardalo nella figura</button></div>`;
  const solo = l => l.solo === 'sem';
  const lezione = l => `<div class="band les" id="${l.id}"><div class="in"><h2${l.com ? ' class="fac"' : ''}>${l.t}</h2>${l.com ? `<h2 class="com">${l.tc || l.t}</h2>` : ''}<p class="lega">${l.lega}</p><figure data-f="${l.f}"></figure><div class="txt fac">${testo(l.sem)}${quiz(l.q)}</div>${l.com ? `<div class="txt com">${testo(l.com)}${quiz(l.q)}</div>` : ''}</div></div>`;
  $('qui-le-parti').outerHTML = PARTI.map(([id, n, intro]) => { const T_ = LEZ.filter(l => l.parte === id); return `<section id="${id}" hidden><div class="band open"><div class="in"><div><h1>${n}</h1><p>${intro}</p><p class="andmap"><a class="btn sec" href="#mappe" data-mappa="${id}">Mappa mentale di questa parte</a></p></div><ol>${T_.map(l => `<li><a href="#${l.id}">${solo(l) ? l.t : `<span class="fac">${l.t}</span><span class="com">${l.tc || l.t}</span>`}</a></li>`).join('')}</ol></div></div>${T_.map(lezione).join('')}</section>`; }).join('')
    + `<section id="parole" hidden><div class="band"><div class="in"><h1>Le parole</h1><p>Le parole del corso, nell'ordine in cui compaiono. Il titolo porta alla lezione che le spiega.</p><label for="cercap">Cerca una parola</label><input id="cercap" type="text" autocomplete="off"><div class="fasi" id="lpar">${Object.values(DIZ).map(d => `<div><a href="#${d.dove}">${d.nome}</a><small>${d.def}</small></div>`).join('')}</div></div></div></section>`;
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
    const ok = +b.dataset.i === q[2]; p.querySelector('.vedi').hidden = false; tutti('.seg button', p).forEach(x => x.classList.remove('si', 'no')); b.classList.add(ok ? 'si' : 'no');
    p.querySelector('.r').textContent = ok ? 'Giusto. ' + q[3] : 'Non ancora. Riguarda la figura e riprova.';
  });
}
