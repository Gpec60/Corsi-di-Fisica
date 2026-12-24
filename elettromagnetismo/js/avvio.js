// Percorso a tappe: una sola tappa visibile per volta, indirizzi con #nome. In fondo, la copertina.
'use strict';
{
  const LAB = [['soluzioni', 'Soluzioni svolte'], ['esercizi', 'Esercizi'], ['formule', 'Tutto in una pagina'], ['storia', 'Un po\' di storia'], ['parole', 'Le parole'], ['libri', 'I libri']];
  const leggi = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, scrivi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* senza memoria il corso funziona lo stesso */ } };
  const VIE = {};
  for (const v of ['sem', 'com']) VIE[v] = PARTI.filter(p => v === 'sem' || p[0] !== 'zero').flatMap(([id, n]) => [{id, n, p: id, apre: true}, ...LEZ.filter(l => l.parte === id).map(l => ({id: l.id, n: v === 'com' && l.tc || l.t, p: id}))]);
  let via = leggi('ele-via', 'sem'), TAPPE = [], ora = null; const viste = leggi('ele-viste', {});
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
      $('qui').textContent = `Tappa ${i + 1} di ${TAPPE.length}: ${t.n}`; document.querySelector('#passo i').style.width = (i + 1) / TAPPE.length * 100 + '%'; viste[id] = 1; viste.ultima = id; scrivi('ele-viste', viste);
    }
    $('passo').hidden = !t; $('dove').textContent = t ? nomeParte(t.p) : (LAB.find(l => l[0] === sez.id) || ['', ''])[1];
    if (sez.id === 'partenza') mappa();
    if (ora !== null || id !== sez.id) { if (t || el === sez) scrollTo(0, 0); else el.scrollIntoView(); } ora = id;
  }
  // i due percorsi. Cambiando, le figure si rimontano
  function percorso(v) { via = v; scrivi('ele-via', v); document.body.classList.toggle('sem', v === 'sem'); TAPPE = VIE[v]; tutti('[data-via]').forEach(b => b.setAttribute('aria-pressed', b.dataset.via === v)); montate.forEach(f => smonta(f.querySelector('canvas'))); montate.clear(); }
  addEventListener('hashchange', vai);
  tutti('[data-via]').forEach(b => b.onclick = () => { if (b.dataset.via === via) return; percorso(b.dataset.via); const e = $(location.hash.slice(1)); if (via === 'com' && e && e.closest('#zero')) location.hash = '#ferme'; else vai(); });
  tutti('[data-inizia]').forEach(a => a.addEventListener('click', () => percorso(a.dataset.inizia)));
  percorso(via === 'com' ? 'com' : 'sem');
  // elenco delle finestre
  $('menu').innerHTML = '<p style="margin:0 0 4px">Apri qualunque figura in una finestra: puoi spostarla, ridimensionarla e tenerne più di una insieme.</p>' + PARTI.map(([id, n]) => `<h3>${n}</h3><div class="seg">${LEZ.filter(l => l.parte === id).map(l => `<button type="button" data-apri="${l.f}">${FIG[l.f].nome}</button>`).join('')}</div>`).join('');
  const chiudi = () => { $('menu').hidden = true; $('fin').setAttribute('aria-expanded', false); };
  $('fin').onclick = () => { const h = $('menu').hidden = !$('menu').hidden; $('fin').setAttribute('aria-expanded', !h); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-apri]'); if (b) { apri(b.dataset.apri); chiudi(); } else if (!e.target.closest('#menu,#fin')) chiudi(); });
  document.addEventListener('keydown', e => e.key === 'Escape' && chiudi());
  if (window.renderMathInElement) renderMathInElement(document.querySelector('main'), TEX);

  // ---------- copertina: una carica e le sue linee di campo. Scuotendola, le pieghe che si allontanano sono luce
  const cv = $('copertina'), C = {p: [0, 0], v: [0, 0], M: null, H: [], T: 0}; let ultimo = 0, prima = 0;
  function muovi(dt) {
    C.T += dt; const M = C.M || [.55 * Math.sin(C.T * 1.05) * Math.sin(C.T * .31 + 1), .5 * Math.sin(C.T * 2.3)], D = [M[0] - C.p[0], M[1] - C.p[1]], d = Math.hypot(...D), u = Math.min(.78, d * 6), f = 1 - Math.exp(-dt * 12);
    C.v = C.v.map((v, i) => v + ((d > 1e-4 ? D[i] / d * u : 0) - v) * f); C.p = C.p.map((x, i) => x + C.v[i] * dt); C.H.push([C.T, ...C.p, ...C.v]); while (C.T - C.H[0][0] > 5) C.H.shift();
  }
  for (let i = 0; i < 300; i++) muovi(1 / 60);
  function disegna() {
    const w = cv.clientWidth, h = cv.clientHeight, z = Math.min(1.5, devicePixelRatio || 1); if (!w) return;
    if (cv.width !== Math.round(w * z)) cv.width = Math.round(w * z); if (cv.height !== Math.round(h * z)) cv.height = Math.round(h * z);
    const g = cv.getContext('2d'), k = Math.min(w / 4.6, h / 3.1), O = [w * (w > 800 ? .66 : .5), h * (w > 800 ? .44 : .32)], P = (x, y) => [O[0] + x * k, O[1] - y * k]; g.setTransform(z, 0, 0, z, 0, 0);
    const G = g.createRadialGradient(...O, 0, ...O, Math.max(w, h) * .8); G.addColorStop(0, '#7a3414'); G.addColorStop(.32, '#33200f'); G.addColorStop(.7, '#07211d'); G.addColorStop(1, '#04100f'); g.fillStyle = G; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'lighter';
    const N = 56, H = C.H; for (let q = 0; q < N; q++) {
      const f = (q + .5) / N * 2 * PI, c = [Math.cos(f), Math.sin(f)], L_ = [];
      for (let i = H.length - 1; i >= 0; i -= 2) { const [t, x, y, a, b] = H[i], R = C.T - t, B = Math.hypot(a, b); let n = c; if (B > 1e-6) { const u = [a / B, b / B], l = c[0] * u[0] + c[1] * u[1], s = c[1] * u[0] - c[0] * u[1], D = 1 + B * l, A = (l + B) / D, S = s * Math.sqrt(1 - B * B) / D; n = [A * u[0] - S * u[1], A * u[1] + S * u[0]]; } L_.push([x + R * n[0], y + R * n[1], R, c]); }
      // la luce è dove la linea corre di traverso: lì si accende
      for (let i = 0; i + 1 < L_.length; i++) { const A = L_[i], B = L_[i + 1], dx = B[0] - A[0], dy = B[1] - A[1], m = Math.hypot(dx, dy) || 1, r = Math.hypot(A[0] - C.p[0], A[1] - C.p[1]) || 1, tr = Math.abs(dx * (A[1] - C.p[1]) - dy * (A[0] - C.p[0])) / m / r, e = clamp(tr * 1.35, 0, 1), sp = clamp(1.15 - A[2] / 4.6, 0, 1); const a = P(A[0], A[1]), b = P(B[0], B[1]); g.beginPath(); g.moveTo(...a); g.lineTo(...b); if (e > .3) { g.strokeStyle = `rgba(255,190,110,${.16 * e * sp})`; g.lineWidth = 11; g.stroke(); } g.strokeStyle = `rgba(255,${Math.round(150 + 90 * e)},${Math.round(80 + 130 * e)},${(.3 + .7 * e) * sp})`; g.lineWidth = 1.2 + 1.7 * e; g.stroke(); }
    }
    g.globalCompositeOperation = 'source-over'; const [X, Y] = P(...C.p), Q = g.createRadialGradient(X, Y, 2, X, Y, 60); Q.addColorStop(0, 'rgba(255,240,210,.9)'); Q.addColorStop(.3, 'rgba(255,150,90,.45)'); Q.addColorStop(1, 'rgba(255,100,60,0)'); Dot(g, X, Y, 60, Q); Carica(g, X, Y, 1, 17, false);
    C.q = k; C.O = O;
  }
  const dito = e => { const r = cv.getBoundingClientRect(); C.M = [clamp((e.clientX - r.left - C.O[0]) / C.q, -1.6, 1.4), clamp((C.O[1] - e.clientY + r.top) / C.q, -.95, 1)]; };
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); dito(e); }; cv.onpointermove = e => e.buttons && dito(e); cv.onpointerup = cv.onpointercancel = () => setTimeout(() => C.M = null, 1200);
  cv.addEventListener('touchstart', e => { const r = cv.getBoundingClientRect(), t = e.touches[0]; if (C.O && Math.hypot(t.clientX - r.left - C.O[0] - C.p[0] * C.q, t.clientY - r.top - C.O[1] + C.p[1] * C.q) < 60) e.preventDefault(); }, {passive: false});
  (function anima(t) { requestAnimationFrame(anima); const dt = clamp((t - prima) / 1e3, 0, .05); prima = t; if (document.hidden || $('partenza').hidden || scrollY > innerHeight || (still && ultimo && !C.M)) return; ultimo = 1; muovi(dt / 2); muovi(dt / 2); disegna(); })(performance.now());
  new ResizeObserver(disegna).observe(cv);

  // quando la pagina si aggiorna, si torna alla stessa tappa
  vai();
}
