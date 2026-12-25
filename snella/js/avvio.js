// Percorso a tappe: una sola tappa visibile per volta, indirizzi con #nome. In fondo, la copertina.
'use strict';
{
  const LAB = [['test', 'Test per parte e test finale'], ['esercizi', 'Esercizi'], ['soluzioni', 'Casi risolti con calcolatore'], ['strumenti', 'Strumenti da compilare'], ['materiali', 'Che cosa serve per i giochi'], ['formule', 'Tutto in una pagina'], ['storia', 'Un po\' di storia'], ['parole', 'Le parole, italiano e inglese'], ['libri', 'I libri']];
  const leggi = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, scrivi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* senza memoria il corso funziona lo stesso */ } };
  const VIE = {}, gio = id => GIOCHI.some(G => G.id === id);
  for (const v of ['sem', 'com']) VIE[v] = PARTI.filter(p => v === 'sem' || p[0] !== 'zero').flatMap(([id, n]) => [{id, n, p: id, apre: true}, ...LEZ.filter(l => l.parte === id).map(l => ({id: l.id, n: v === 'com' && l.tc || l.t, p: id, l}))]);
  let via = leggi('snella-via', 'sem'), TAPPE = [], ora = null; const viste = leggi('snella-viste', {});
  const nomeParte = id => PARTI.find(p => p[0] === id)[1];
  const mappa = () => {
    $('mappa').innerHTML = PARTI.filter(p => TAPPE.some(t => t.p === p[0])).map(([id, n]) => `<div data-p="${id}"><h3><a href="#${id}">${n}</a></h3><ol>${TAPPE.filter(t => t.p === id && !t.apre).map(t => `<li><a href="#${t.id}" class="${viste[t.id] ? 'fatta' : ''}${gio(t.id) ? ' gio' : ''}">${t.n}</a></li>`).join('')}</ol></div>`).join('') + `<div><h3>Per esercitarsi e consultare</h3><ol>${LAB.map(([id, n]) => `<li><a href="#${id}">${n}</a></li>`).join('')}</ol></div>`;
    const u = TAPPE.find(t => t.id === viste.ultima); $('ripr').hidden = !u; if (u) { $('ripr').href = '#' + u.id; $('ripr').textContent = 'Riprendi: ' + u.n; }
  };
  const montate = new Set(), monta = root => tutti('figure[data-f]', root).forEach(f => { if (!montate.has(f)) { montate.add(f); mountFig(f, f.dataset.f); } });
  function vai() {
    let id = location.hash.slice(1) || 'partenza', el = $(id); if (!el || !el.closest('main')) { id = 'partenza'; el = $(id); }
    REGIA.chiudi(); if (via === 'com' && el.closest('#zero')) percorso('sem');
    const sez = el.closest('main>section'); tutti('main>section').forEach(s => s.hidden = s !== sez);
    const i = TAPPE.findIndex(t => t.id === id), t = TAPPE[i];
    if (t) {
      const b = t.apre ? sez.querySelector('.open') : el; tutti(':scope>.band', sez).forEach(x => x.hidden = x !== b); monta(b);
      const p = TAPPE[i - 1], n = TAPPE[i + 1]; $('ind').href = '#' + (p ? p.id : 'partenza'); $('ava').href = '#' + (n ? n.id : 'test'); $('ava').textContent = n ? 'Avanti' : 'Ai test';
      $('qui').textContent = `Tappa ${i + 1} di ${TAPPE.length}: ${t.n}`; document.querySelector('#passo i').style.width = (i + 1) / TAPPE.length * 100 + '%'; viste[id] = 1; viste.ultima = id; scrivi('snella-viste', viste);
      if (t.l) REGIA.apri(t.l, via);
    }
    $('passo').hidden = !t; $('dove').textContent = t ? nomeParte(t.p) : (LAB.find(l => l[0] === sez.id) || ['', ''])[1];
    if (sez.id === 'partenza') mappa();
    if (ora !== null || id !== sez.id) { if (t || el === sez) scrollTo(0, 0); else el.scrollIntoView(); } ora = id; window.TAPPA = t;
  }
  // i due percorsi. Cambiando, le figure si rimontano
  function percorso(v) { REGIA.chiudi(); via = v; scrivi('snella-via', v); document.body.classList.toggle('sem', v === 'sem'); TAPPE = VIE[v]; tutti('[data-via]').forEach(b => b.setAttribute('aria-pressed', b.dataset.via === v)); montate.forEach(f => smonta(f.querySelector('canvas'))); montate.clear(); }
  addEventListener('hashchange', vai); document.addEventListener('visibilitychange', () => { if (document.hidden) REGIA.ferma(); });
  tutti('[data-via]').forEach(b => b.onclick = () => { if (b.dataset.via === via) return; percorso(b.dataset.via); const e = $(location.hash.slice(1)); if (via === 'com' && e && e.closest('#zero')) location.hash = '#idee'; else vai(); });
  tutti('[data-inizia]').forEach(a => a.addEventListener('click', () => percorso(a.dataset.inizia)));
  percorso(via === 'com' ? 'com' : 'sem');
  // elenco delle finestre
  $('menu').innerHTML = '<p style="margin:0 0 4px">Apri qualunque figura in una finestra: puoi spostarla, ridimensionarla e tenerne più di una insieme.</p>' + PARTI.map(([id, n]) => `<h3>${n}</h3><div class="seg">${LEZ.filter(l => l.parte === id).map(l => `<button type="button" data-apri="${l.f}">${FIG[l.f].nome}</button>`).join('')}</div>`).join('');
  const chiudi = () => { $('menu').hidden = true; $('fin').setAttribute('aria-expanded', false); };
  $('fin').onclick = () => { const h = $('menu').hidden = !$('menu').hidden; $('fin').setAttribute('aria-expanded', !h); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-apri]'); if (b) { apri(b.dataset.apri); chiudi(); } else if (!e.target.closest('#menu,#fin')) chiudi(); });
  document.addEventListener('keydown', e => e.key === 'Escape' && chiudi());
  // copia su disco: se c'è la rete, un collegamento porta alla pagina online
  if (window.ONLINE && location.protocol === 'file:') { const r = $('rete'), v = () => r.hidden = !navigator.onLine; r.href = window.ONLINE; addEventListener('online', v); addEventListener('offline', v); v(); }

  copertina($('copertina'), $('epoca'), () => !$('partenza').hidden && scrollY < innerHeight);
  vai();
}
