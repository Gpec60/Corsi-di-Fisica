// Percorso a tappe: una sola tappa visibile per volta, indirizzi con #nome. In fondo, la copertina.
'use strict';
{
  const LAB = [['soluzioni', 'Soluzioni svolte'], ['esercizi', 'Esercizi'], ['formule', 'Tutto in una pagina'], ['storia', 'Un po\' di storia'], ['parole', 'Le parole'], ['libri', 'I libri']];
  const leggi = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, scrivi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* senza memoria il corso funziona lo stesso */ } };
  const VIE = {};
  for (const v of ['sem', 'com']) VIE[v] = PARTI.filter(p => v === 'sem' || p[0] !== 'zero').flatMap(([id, n]) => [{id, n, p: id, apre: true}, ...LEZ.filter(l => l.parte === id).map(l => ({id: l.id, n: v === 'com' && l.tc || l.t, p: id}))]);
  let via = leggi('ter-via', 'sem'), TAPPE = [], ora = null; const viste = leggi('ter-viste', {});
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
      $('qui').textContent = `Tappa ${i + 1} di ${TAPPE.length}: ${t.n}`; document.querySelector('#passo i').style.width = (i + 1) / TAPPE.length * 100 + '%'; viste[id] = 1; viste.ultima = id; scrivi('ter-viste', viste);
    }
    $('passo').hidden = !t; $('dove').textContent = t ? nomeParte(t.p) : (LAB.find(l => l[0] === sez.id) || ['', ''])[1];
    if (sez.id === 'partenza') mappa();
    if (ora !== null || id !== sez.id) { if (t || el === sez) scrollTo(0, 0); else el.scrollIntoView(); } ora = id;
  }
  // i due percorsi. Cambiando, le figure si rimontano
  function percorso(v) { via = v; scrivi('ter-via', v); document.body.classList.toggle('sem', v === 'sem'); TAPPE = VIE[v]; tutti('[data-via]').forEach(b => b.setAttribute('aria-pressed', b.dataset.via === v)); montate.forEach(f => smonta(f.querySelector('canvas'))); montate.clear(); }
  addEventListener('hashchange', vai);
  tutti('[data-via]').forEach(b => b.onclick = () => { if (b.dataset.via === via) return; percorso(b.dataset.via); const e = $(location.hash.slice(1)); if (via === 'com' && e && e.closest('#zero')) location.hash = '#calore'; else vai(); });
  tutti('[data-inizia]').forEach(a => a.addEventListener('click', () => percorso(a.dataset.inizia)));
  percorso(via === 'com' ? 'com' : 'sem');
  // elenco delle finestre
  $('menu').innerHTML = '<p style="margin:0 0 4px">Apri qualunque figura in una finestra: puoi spostarla, ridimensionarla e tenerne più di una insieme.</p>' + PARTI.map(([id, n]) => `<h3>${n}</h3><div class="seg">${LEZ.filter(l => l.parte === id).map(l => `<button type="button" data-apri="${l.f}">${FIG[l.f].nome}</button>`).join('')}</div>`).join('');
  const chiudi = () => { $('menu').hidden = true; $('fin').setAttribute('aria-expanded', false); };
  $('fin').onclick = () => { const h = $('menu').hidden = !$('menu').hidden; $('fin').setAttribute('aria-expanded', !h); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-apri]'); if (b) { apri(b.dataset.apri); chiudi(); } else if (!e.target.closest('#menu,#fin')) chiudi(); });
  document.addEventListener('keydown', e => e.key === 'Escape' && chiudi());
  if (window.renderMathInElement) renderMathInElement(document.querySelector('main'), TEX);

  // ---------- copertina: mille particelle, metà calde e metà fredde. Il dito le agita, poi il calore si sparge
  const cv = $('copertina'), C = {G: null, M: null, V: [0, 0], t: 0}; let ultimo = 0, prima = 0;
  function gas(a) { const N = Math.round(clamp(560 * a, 420, 1250)), G = C.G = creaGas({n: N, w: a, h: 1, r: .0088, T: 1}); C.a = a; for (let i = 0; i < N; i++) { const c = G.x[i] > a * (a > 1.2 ? .52 : .5) ? 2.3 : .42; G.vx[i] *= c; G.vy[i] *= c; } }
  function muovi(dt) {
    const G = C.G, v = .13; if (C.M) { const [X, Y] = C.M, R = .13; for (let i = 0; i < G.n; i++) { const dx = G.x[i] - X, dy = G.y[i] - Y, d = Math.hypot(dx, dy); if (d < R) { const k = (1 - d / R) * 1.4; G.vx[i] += k * (dx / d * 1.4 + C.V[0] * 3); G.vy[i] += k * (dy / d * 1.4 + C.V[1] * 3); } } }
    // le pareti riportano piano il gas verso la temperatura di partenza: caldo a destra, freddo a sinistra
    for (let i = 0; i < G.n; i++) { const s = Math.hypot(G.vx[i], G.vy[i]); if (s > 6) { G.vx[i] *= 6 / s; G.vy[i] *= 6 / s; } } G.par = {l: .16, r: 5.2}; avanza(G, dt * v);
  }
  function disegna() {
    const w = cv.clientWidth, h = cv.clientHeight, z = Math.min(1.5, devicePixelRatio || 1); if (!w) return; const a = w / h; if (!C.G || Math.abs(a - C.a) > .02) gas(a);
    if (cv.width !== Math.round(w * z)) cv.width = Math.round(w * z); if (cv.height !== Math.round(h * z)) cv.height = Math.round(h * z);
    const g = cv.getContext('2d'), G = C.G; g.setTransform(z, 0, 0, z, 0, 0); const L_ = g.createLinearGradient(0, 0, w, 0); L_.addColorStop(0, '#0d0a2e'); L_.addColorStop(.45, '#2a0f46'); L_.addColorStop(.78, '#5c1236'); L_.addColorStop(1, '#7a2212'); g.fillStyle = L_; g.fillRect(0, 0, w, h);
    g.globalCompositeOperation = 'lighter'; for (let i = 0; i < G.n; i++) { const u = Math.hypot(G.vx[i], G.vy[i]) / 4.2; g.globalAlpha = .22 + .3 * Math.min(1, u); alone(g, G.x[i] * h, G.y[i] * h, 13 + 26 * Math.min(1, u), u); } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    for (let i = 0; i < G.n; i++) sfera(g, G.x[i] * h, G.y[i] * h, G.r * h * .94, Math.hypot(G.vx[i], G.vy[i]) / 4.2);
  }
  const dito = e => { const r = cv.getBoundingClientRect(), p = [(e.clientX - r.left) / r.height, (e.clientY - r.top) / r.height]; if (C.M) C.V = [clamp((p[0] - C.M[0]) * 20, -1, 1), clamp((p[1] - C.M[1]) * 20, -1, 1)]; C.M = p; };
  cv.onpointerdown = e => { C.V = [0, 0]; dito(e); }; cv.onpointermove = e => { if (e.buttons || e.pointerType === 'mouse') dito(e); }; cv.onpointerup = cv.onpointercancel = cv.onpointerleave = () => C.M = null;
  (function anima(t) { requestAnimationFrame(anima); const dt = clamp((t - prima) / 1e3, 0, .034); prima = t; if (document.hidden || $('partenza').hidden || scrollY > innerHeight || (still && ultimo && !C.M) || !C.G) return; ultimo = 1; muovi(dt); disegna(); })(performance.now());
  new ResizeObserver(disegna).observe(cv);

  // quando la pagina si aggiorna, si torna alla stessa tappa
  vai();
}
