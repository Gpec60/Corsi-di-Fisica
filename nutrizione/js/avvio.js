// Indirizzi con #nome, barra in basso, ricerca
'use strict';
{
  const m = document.querySelector('main'); let primo = true, ora = '';
  function vai() {
    const h = decodeURIComponent(location.hash.slice(1)), [a, b] = h.split(/-(.*)/), l = lez(h);
    if (ora === 'esame' && h !== 'esame') clearInterval(orologio);
    tutti('canvas', m).forEach(smonta); PAG.tasto = null; ora = h; m.className = '';
    let t = null, tit = '';
    if (l) { PAG.lezione(m, l); t = TAPPE.find(x => x.id === h); }
    else if (a === 'p' && parte(b)) { PAG.parte(m, b); tit = parte(b)[1]; }
    else if (a === 'esame' && parte(b)) { PAG.esamePrima(m, b); t = TAPPE.find(x => x.id === h); }
    else if (a === 'mappe' || a === 'tabelle') { PAG[a](m, b); tit = STRUM.find(s => s[0] === a)[1]; }
    else if (['simulazione', 'esame', 'esito', 'risultati', 'errori', 'fissare', 'punti', 'fonti', 'piano'].includes(h)) { PAG[h](m); tit = (STRUM.find(s => s[0] === h) || ['', 'Esame'])[1]; }
    else { PAG.casa(m); ora = ''; }
    if (t) { if (!t.e) VISTE[t.id] = 1; VISTE.ultima = t.id; scrivi('viste', VISTE); const i = TAPPE.indexOf(t), p = TAPPE[i - 1], n = TAPPE[i + 1]; $('ind').href = '#' + (p ? p.id : ''); $('ava').href = '#' + (n ? n.id : 'simulazione'); $('ava').textContent = !n ? 'Simulazione' : n.e ? 'All\'esame' : 'Avanti'; $('qui').textContent = `Tappa ${i + 1} di ${TAPPE.length}`; document.querySelector('#passo .bar i').style.width = pct((i + 1) / TAPPE.length); tit = parte(t.p)[1]; }
    $('passo').hidden = !t; $('dove').textContent = tit; document.title = (t ? senza(t.n) + ', ' : tit ? tit + ', ' : '') + 'Nutrizione 1:1';
    if (!primo) { scrollTo(0, 0); const x = m.querySelector('h1'); if (x) { x.tabIndex = -1; x.focus({preventScroll: true}); } } primo = false; chiudiC();
  }
  addEventListener('hashchange', vai);
  const box = $('cerca'), inp = $('cq'), ris = $('cr'), chiudiC = () => { box.hidden = true; $('lente').setAttribute('aria-expanded', false); };
  $('lente').onclick = () => { box.hidden = !box.hidden; $('lente').setAttribute('aria-expanded', !box.hidden); if (!box.hidden) inp.focus(); };
  inp.oninput = () => { const S = cerca(inp.value); ris.innerHTML = chi(S.map(s => `<a href="#${s.l.id}"><b>${s.l.t}</b><span>${s.f.replace(/</g, '&lt;')}</span></a>`).join('') || (inp.value.trim() ? '<p>Nessuna lezione contiene queste parole.</p>' : '')); };
  inp.onkeydown = e => { if (e.key === 'Enter') { const a = ris.querySelector('a'); if (a) location.hash = a.hash; } };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!box.hidden) { chiudiC(); $('lente').focus(); } return; } if (e.target.matches('input') || e.ctrlKey || e.metaKey || e.altKey) return; if (PAG.tasto) PAG.tasto(e.key); });
  document.addEventListener('click', e => { if (!box.hidden && !e.target.closest('#cerca,#lente')) chiudiC(); });
  vai();
}
