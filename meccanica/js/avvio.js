// Percorso a tappe: una sola tappa visibile per volta, indirizzi con #nome. In fondo, la copertina.
'use strict';
{
  const LAB = [['soluzioni', 'Soluzioni svolte'], ['esercizi', 'Esercizi'], ['formule', 'Tutto in una pagina'], ['storia', 'Un po\' di storia'], ['parole', 'Le parole'], ['libri', 'I libri']];
  const leggi = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, scrivi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* senza memoria il corso funziona lo stesso */ } };
  const VIE = {};
  for (const v of ['sem', 'com']) VIE[v] = PARTI.filter(p => v === 'sem' || p[0] !== 'zero').flatMap(([id, n]) => [{id, n, p: id, apre: true}, ...LEZ.filter(l => l.parte === id).map(l => ({id: l.id, n: v === 'com' && l.tc || l.t, p: id}))]);
  let via = leggi('man-via', 'sem'), TAPPE = [], ora = null; const viste = leggi('man-viste', {});
  const nomeParte = id => PARTI.find(p => p[0] === id)[1];
  const mappa = () => {
    $('mappa').innerHTML = PARTI.filter(p => TAPPE.some(t => t.p === p[0])).map(([id, n]) => `<div><h3><a href="#${id}">${n}</a></h3><ol>${TAPPE.filter(t => t.p === id && !t.apre).map(t => `<li><a href="#${t.id}"${viste[t.id] ? ' class="fatta"' : ''}>${t.n}</a></li>`).join('')}</ol></div>`).join('') + `<div><h3>Per esercitarsi e consultare</h3><ol>${LAB.map(([id, n]) => `<li><a href="#${id}">${n}</a></li>`).join('')}</ol></div>`;
    const u = TAPPE.find(t => t.id === viste.ultima); $('ripr').hidden = !u; if (u) { $('ripr').href = '#' + u.id; $('ripr').textContent = 'Riprendi: ' + u.n; }
  };
  const montate = new Set(), monta = root => tutti('figure[data-f]', root).forEach(f => { if (!montate.has(f)) { montate.add(f); mountFig(f, f.dataset.f); } });
  function vai() {
    let id = location.hash.slice(1) || 'partenza', el = $(id); if (!el || !el.closest('main')) { id = 'partenza'; el = $(id); }
    if (via === 'com' && el.closest('#zero')) percorso('sem');
    const sez = el.closest('main>section'); tutti('main>section').forEach(s => s.hidden = s !== sez);
    const i = TAPPE.findIndex(t => t.id === id), t = TAPPE[i];
    if (t) {
      const b = t.apre ? sez.querySelector('.open') : el; tutti(':scope>.band', sez).forEach(x => x.hidden = x !== b); monta(b);
      const p = TAPPE[i - 1], n = TAPPE[i + 1]; $('ind').href = '#' + (p ? p.id : 'partenza'); $('ava').href = '#' + (n ? n.id : 'esercizi'); $('ava').textContent = n ? 'Avanti' : 'Agli esercizi';
      $('qui').textContent = `Tappa ${i + 1} di ${TAPPE.length}: ${t.n}`; document.querySelector('#passo i').style.width = (i + 1) / TAPPE.length * 100 + '%'; viste[id] = 1; viste.ultima = id; scrivi('man-viste', viste);
    }
    $('passo').hidden = !t; $('dove').textContent = t ? nomeParte(t.p) : (LAB.find(l => l[0] === sez.id) || ['', ''])[1];
    if (sez.id === 'partenza') mappa();
    if (ora !== null || id !== sez.id) { if (t || el === sez) scrollTo(0, 0); else el.scrollIntoView(); } ora = id;
  }
  // i due percorsi. Cambiando, le figure si rimontano
  function percorso(v) { via = v; scrivi('man-via', v); document.body.classList.toggle('sem', v === 'sem'); TAPPE = VIE[v]; tutti('[data-via]').forEach(b => b.setAttribute('aria-pressed', b.dataset.via === v)); montate.forEach(f => smonta(f.querySelector('canvas'))); montate.clear(); }
  addEventListener('hashchange', vai);
  tutti('[data-via]').forEach(b => b.onclick = () => { if (b.dataset.via === via) return; percorso(b.dataset.via); const e = $(location.hash.slice(1)); if (via === 'com' && e && e.closest('#zero')) location.hash = '#coordinate'; else vai(); });
  tutti('[data-inizia]').forEach(a => a.addEventListener('click', () => percorso(a.dataset.inizia)));
  percorso(via === 'com' ? 'com' : 'sem');
  // elenco delle finestre
  $('menu').innerHTML = '<p style="margin:0 0 4px">Apri qualunque figura in una finestra: puoi spostarla, ridimensionarla e tenerne più di una insieme.</p>' + PARTI.map(([id, n]) => `<h3>${n}</h3><div class="seg">${LEZ.filter(l => l.parte === id).map(l => `<button type="button" data-apri="${l.f}">${FIG[l.f].nome}</button>`).join('')}</div>`).join('');
  const chiudi = () => { $('menu').hidden = true; $('fin').setAttribute('aria-expanded', false); };
  $('fin').onclick = () => { const h = $('menu').hidden = !$('menu').hidden; $('fin').setAttribute('aria-expanded', !h); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-apri]'); if (b) { apri(b.dataset.apri); chiudi(); } else if (!e.target.closest('#menu,#fin')) chiudi(); });
  document.addEventListener('keydown', e => e.key === 'Escape' && chiudi());
  if (window.renderMathInElement) renderMathInElement(document.querySelector('main'), TEX);

  // ---------- copertina: tante strade fra A e B, colorate secondo la loro azione. Una sola è accesa
  const cv = $('copertina'), B = {x: .9, y: .46}, strade = Array.from({length: 150}, () => Array.from({length: 4}, (_, k) => [(Math.random() - .5) * 1.1 / (k + 1) ** 1.3, .25 + Math.random() * .5, Math.random() * 7]));
  const costo = a => a.reduce((S, v, k) => S + (k + 1) ** 2 * v * v, 0);
  let giu = false, ultimo = 0;
  function disegna(t) {
    const w = cv.clientWidth, h = cv.clientHeight, z = Math.min(1.5, devicePixelRatio || 1); if (!w) return;
    if (cv.width !== Math.round(w * z)) cv.width = Math.round(w * z); if (cv.height !== Math.round(h * z)) cv.height = Math.round(h * z);
    const g = cv.getContext('2d'), A = [w * .08, h * .36], E = [w * B.x, h * B.y], H = h * .27; g.setTransform(z, 0, 0, z, 0, 0);
    const G = g.createRadialGradient(w * .55, h * .2, 0, w * .55, h * .2, w * .8); G.addColorStop(0, '#3a1650'); G.addColorStop(.5, '#1a0b26'); G.addColorStop(1, '#0b0810'); g.fillStyle = G; g.fillRect(0, 0, w, h);
    const strada = a => { g.beginPath(); for (let i = 0; i <= 70; i++) { const u = i / 70; let y = 4 * u * (1 - u) * H * .95; a.forEach((v, k) => y += v * Math.sin((k + 1) * PI * u) * H); const X = A[0] + (E[0] - A[0]) * u, Y = A[1] + (E[1] - A[1]) * u - y; i ? g.lineTo(X, Y) : g.moveTo(X, Y); } };
    g.globalCompositeOperation = 'lighter'; g.lineWidth = 1.3;
    for (const S of strade) { const a = S.map(([v, f, p]) => v * Math.sin(f * t + p)), c = clamp(costo(a) / .55, 0, 1); strada(a); g.strokeStyle = `hsla(${46 - 100 * c + (c > .46 ? 360 : 0)},95%,${64 - 16 * c}%,${.34 - .22 * c})`; g.stroke(); }
    strada([0]); for (const [l, c] of [[26, '#ffd23f12'], [13, '#ffd23f2c'], [6, '#ffd98a88'], [2.6, '#fffbe8']]) { g.lineWidth = l; g.strokeStyle = c; g.stroke(); }
    g.globalCompositeOperation = 'source-over';
    const u = still ? .4 : (t * .16) % 1, X = A[0] + (E[0] - A[0]) * u, Y = A[1] + (E[1] - A[1]) * u - 4 * u * (1 - u) * H * .95, Q = g.createRadialGradient(X, Y, 1, X, Y, 26); Q.addColorStop(0, '#fff'); Q.addColorStop(.3, '#ffe9a8'); Q.addColorStop(1, '#ffd23f00'); Dot(g, X, Y, 26, Q);
    for (const [p, n] of [[A, 'A'], [E, 'B']]) { Dot(g, ...p, 7, '#fff'); g.beginPath(); g.arc(...p, 14, 0, 7); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke(); g.fillStyle = '#fff'; g.font = '500 26px "Bodoni Moda",Didot,Georgia,serif'; g.textAlign = 'center'; g.fillText(n, p[0], p[1] + 42); }
  }
  const muovi = e => { const r = cv.getBoundingClientRect(); B.x = clamp((e.clientX - r.left) / r.width, .4, .95); B.y = clamp((e.clientY - r.top) / r.height, .3, .66); disegna(ultimo); };
  cv.onpointerdown = e => { giu = true; cv.setPointerCapture(e.pointerId); muovi(e); }; cv.onpointermove = e => giu && muovi(e); cv.onpointerup = cv.onpointercancel = () => giu = false;
  (function anima(t) { requestAnimationFrame(anima); if (document.hidden || $('partenza').hidden || scrollY > innerHeight || (still && ultimo)) return; ultimo = t / 1e3 + 1; disegna(ultimo); })(performance.now());
  new ResizeObserver(() => disegna(ultimo)).observe(cv);

  // quando la pagina si aggiorna, si torna alla stessa tappa
  vai();
}
