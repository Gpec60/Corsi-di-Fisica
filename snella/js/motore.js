// Motore delle figure e delle finestre di "Produzione snella 1:1".
//
// Una figura FIG.nome ha:
//   nome    titolo della finestra
//   h       altezza in pixel
//   c       cursori: [chiave, nome, min, max, passo, valore, formato]
//   s       scelte:  [chiave, [[valore, nome], ...]]
//   b       comandi: [chiave, nome, tenutoPremuto?]
//   st      altro stato iniziale;  init(s) lo completa
//   d(g,w,h,s,t)          disegna
//   o(s)                  testo sotto la figura
//   m(s,x,y,w,h,fase)     trascinamento (fase 0 = inizio), restituisce true se ha cambiato qualcosa
//   B(s,chiave,giu)       comando premuto;   ch(s,chiave)  dopo un cambio di valore
//   anim    ridisegna sempre;  live  aggiorna anche il testo mentre si muove
//   dice    come si usa con il dito
//   i punti disegnati con Presa(...) si possono trascinare anche in verticale sul telefono
//   g       guida:  [[testo, valori da raggiungere], ...]
//   sf      "Fallo tu": [[che cosa ottenere, s => riuscito, perché], ...]
'use strict';

// ---------- attrezzi comuni
const it = (v, d = 2) => (Math.abs(v) < .5 * 10 ** -d ? 0 : Number(v)).toLocaleString('it-IT', {maximumFractionDigits: d, minimumFractionDigits: 0}).replace('-', '−');
const K = {bg: '#0a1216', ink: '#f3f6f4', dim: '#b9c8cd', line: '#4a626c', oro: '#ffd23f'};
const PI = Math.PI, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), vic = (a, b, e = .02) => Math.abs(a - b) <= e;
const T = (g, s, x, y, c = K.ink, a = 'left', z = 14) => { g.fillStyle = c; g.font = z + 'px "Albert Sans",system-ui,sans-serif'; g.textAlign = a;
  // le scritte lunghe restano dentro la figura
  if (s.length > 5 && g._pr && !g.getTransform().e) { const W = g._w || g.canvas.clientWidth, n = g.measureText(s).width; if (n > W - 8) { z *= (W - 8) / n; g.font = z + 'px "Albert Sans",system-ui,sans-serif'; } const m = Math.min(n, W - 8), l = a === 'left' ? 0 : a === 'right' ? m : m / 2; x = clamp(x, l + 4, W - m + l - 4); }
  g.fillText(s, x, y); };
const Ln = (g, P, c, w = 1.5, dash = []) => { g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.setLineDash(dash); g.stroke(); g.setLineDash([]); };
const Pol = (g, P, c) => { g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fillStyle = c; g.fill(); };
const Dot = (g, x, y, r, c) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = c; g.fill(); };
// punto che si può prendere: ha un anello attorno, e la figura ricorda dove sta
const Presa = (g, x, y, c = '#fff', r = 7) => { if (g._pr) g._pr.push([x, y]); Dot(g, x, y, r, c); g.beginPath(); g.arc(x, y, r + 6, 0, 7); g.strokeStyle = c; g.lineWidth = 1.5; g.stroke(); };
const Arr = (g, x, y, X, Y, c, w = 2.5) => { const a = Math.atan2(Y - y, X - x), l = Math.hypot(X - x, Y - y); if (l < 2) return; const k = Math.min(10, l * .6); Ln(g, [[x, y], [X - k * .6 * Math.cos(a), Y - k * .6 * Math.sin(a)]], c, w); Pol(g, [[X, Y], [X - k * Math.cos(a - .42), Y - k * Math.sin(a - .42)], [X - k * Math.cos(a + .42), Y - k * Math.sin(a + .42)]], c); };
// palla con un po' di volume
const Palla = (g, x, y, r, c) => { const G = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); G.addColorStop(0, '#fff'); G.addColorStop(.25, c); G.addColorStop(1, '#0a1216'); Dot(g, x, y, r, G); };
// grafico: quadro [x,y,larghezza,altezza], intervalli sui due assi
const Graf = (g, [x, y, w, h], [a, b], [c, d]) => {
  const X = v => x + (v - a) / (b - a) * w, Y = v => y + h - (v - c) / (d - c) * h;
  return {X, Y, P: (u, v) => [X(u), Y(v)],
    assi(nx, ny, col = K.dim) { const y0 = Y(clamp(0, c, d)), x0 = X(clamp(0, a, b)); Ln(g, [[x, y0], [x + w, y0]], K.line, 1.5); Ln(g, [[x0, y], [x0, y + h]], K.line, 1.5); if (nx) T(g, nx, x + w, y0 + 16 > y + h + 18 ? y0 - 6 : y0 + 16, col, 'right', 13); if (ny) T(g, ny, x0 + (x0 > x + 1 ? 6 : 0), y + (x0 > x + 1 ? 10 : -8), col, 'left', 13); },
    f(fn, col, l = 2.5, da = a, aa = b, n = 160, dash) { const P = []; for (let i = 0; i <= n; i++) { const u = da + (aa - da) * i / n, v = fn(u); if (isFinite(v)) P.push([X(u), clamp(Y(v), y - 4000, y + h + 4000)]); } g.save(); g.beginPath(); g.rect(x - 1, y - 2, w + 2, h + 4); g.clip(); Ln(g, P, col, l, dash); g.restore(); }};
};
const mat = (M, f = v => it(v, 2)) => '<div class="mx" style="grid-template-columns:repeat(' + M[0].length + ',minmax(0,1fr))">' + M.flat().map(v => `<span class="${Math.abs(v) > 5e-4 ? 'd' : ''}">${Math.abs(v) < 5e-4 ? '0' : f(v)}</span>`).join('') + '</div>';
// un passo di Runge-Kutta del quarto ordine: y' = f(y)
const rk4 = (y, f, h) => { const a = (u, v, k) => u.map((x, i) => x + k * v[i]), k1 = f(y), k2 = f(a(y, k1, h / 2)), k3 = f(a(y, k2, h / 2)), k4 = f(a(y, k3, h)); return y.map((x, i) => x + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])); };
// quanto tempo è passato dall'ultimo disegno, senza salti quando la figura era nascosta
const passo = (s, t, max = .05) => { const d = s._t === undefined ? 0 : clamp(t - s._t, 0, max); s._t = t; return d; };
const integra = (f, a, b, n = 200) => { let S = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) S += f(a + (i + .5) * h); return S * h; };
const copia = v => JSON.parse(JSON.stringify(v));
const TEX = {delimiters: [{left: '$$', right: '$$', display: true}, {left: '$', right: '$', display: false}], throwOnError: false, strict: false};

// ---------- figure
const FIG = {}, live = new Set(), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const vis = new IntersectionObserver(es => es.forEach(e => { const f = e.target._f; if (!f) return; e.isIntersecting ? live.add(f) : live.delete(f); if (e.isIntersecting) f.draw(); }), {rootMargin: '60px'});
const sizeFig = new ResizeObserver(es => es.forEach(e => e.target._f && e.target._f.draw()));
let figN = 0;

function mountFig(el, name, o = {}) {
  const F = Object.create(FIG[name]), s = copia(F.st || {}), id = o.id || name;
  (F.c || []).forEach(c => s[c[0]] = c[5]);
  (F.s || []).forEach(c => s[c[0]] = c[1][0][0]);
  Object.assign(s, o.set);
  if (F.init) F.init(s);
  const gd = o.fl ? null : F.g, sf = o.fl ? null : F.sf;
  if (gd && gd[0][1] && !gd[0][1].cmd && !o.set) for (const k in gd[0][1]) { s[k] = copia(gd[0][1][k]); if (F.ch) F.ch(s, k); }
  const pe = o.fl ? '' : '</div><div class="dx">'; // a sinistra la figura, a destra comandi e risultati
  el.innerHTML = (o.fl ? '' : '<div class="sx">') + (gd ? '<div class="guida"><p aria-live="polite"><span></span></p><button type="button" class="btn"></button></div>' : '')
    + `<canvas style="${o.fl ? `height:${o.h || F.h}px` : `--h:${F.h}`}" role="img" aria-label="${F.nome || 'Figura interattiva'}"></canvas>`
    + pe
    + (F.s || []).map(([k, q]) => `<div class="seg" data-k="${k}">${q.map(([v, n]) => `<button type="button" data-v="${v}">${n}</button>`).join('')}</div>`).join('')
    + (F.b ? `<div class="seg cmd">${F.b.map(([k, n]) => `<button type="button" data-b="${k}">${n}</button>`).join('')}</div>` : '')
    + (F.c || []).map(c => `<label><span class="row"><span>${c[1]}</span><span class="v"></span></span><input type="range" id="f-${id}-${c[0]}" min="${c[2]}" max="${c[3]}" step="${c[4]}" value="${s[c[0]]}"></label>`).join('')
    + (F.dice ? `<p class="tocco">${F.dice}</p>` : '') + '<div class="out"></div>'
    + (sf ? '<div class="sfida"><h3>Fallo tu</h3><p aria-live="polite"></p><button type="button" class="btn sec" hidden>Un\'altra prova</button></div>' : '')
    + (o.fl ? '' : '<button type="button" class="stacca">Stacca in finestra</button></div>');
  const cv = el.querySelector('canvas'), out = el.querySelector('.out'), R = [...el.querySelectorAll('input')], V = [...el.querySelectorAll('.v')];
  let last = 0, nsf = 0, fatta = false;
  const f = {name, s, cv, anim: F.anim,
    draw(t = performance.now() / 1e3) {
      if (f.fz) t = f.fz; t -= f.sal || 0;
      const cw = cv.clientWidth, ch = cv.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
      if (!cw || !ch) return;
      if (cv.width !== Math.round(cw * dpr) || cv.height !== Math.round(ch * dpr)) { cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr); }
      // ogni figura è disegnata per la sua altezza: in una finestra bassa si rimpicciolisce tutta, invece di ammucchiare le scritte
      const z = f.z = Math.min(Math.max(1, cw / 800), ch / (F.hm || F.h)), w = cw / z, h = ch / z, k = dpr * z;
      const g = cv.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h); g._pr = []; g._w = w;
      F.d(g, w, h, s, t);
      if (F.live && t - last > .2) { last = t; const x = F.o(s); if (x !== f.txt) out.innerHTML = f.txt = x; prova(); }
    },
    text() {
      (F.c || []).forEach((c, i) => { V[i].textContent = c[6](s[c[0]], s); if (+R[i].value !== s[c[0]]) R[i].value = s[c[0]]; });
      el.querySelectorAll('.seg[data-k] button').forEach(b => b.setAttribute('aria-pressed', String(s[b.parentNode.dataset.k]) === b.dataset.v));
      out.innerHTML = f.txt = F.o(s); prova();
    },
    up() { f.draw(); f.text(); }};
  // "Fallo tu" vale solo se la figura la muove chi guarda, non la guida
  const ps = el.querySelector('.sfida p'), bs = el.querySelector('.sfida button');
  const chiedi = () => { fatta = false; f.mano = false; ps.parentNode.classList.remove('ok'); ps.innerHTML = sf[nsf][0]; bs.hidden = true; };
  function prova() { if (!sf || fatta || !f.mano || !sf[nsf][1](s)) return; fatta = true; ps.parentNode.classList.add('ok'); ps.innerHTML = `${sf[nsf][0]}<br><b>Riuscito.</b> ${sf[nsf][2] || ''}`; bs.hidden = sf.length < 2; }
  if (sf) { chiedi(); bs.onclick = () => { nsf = (nsf + 1) % sf.length; chiedi(); }; }
  // porta la figura, con calma, in uno stato scelto
  f.porta = q => {
    f.mano = false;
    const cmd = () => { if (q.cmd) F.B(s, q.cmd, true); };
    const A = {}, t0 = performance.now(), mio = f.viaggio = {};
    for (const k in q) if (k !== 'cmd') if (typeof q[k] === 'number' && typeof s[k] === 'number') A[k] = [s[k], q[k]]; else { s[k] = copia(q[k]); if (F.ch) F.ch(s, k); }
    const go = t => {
      if (f.viaggio !== mio) return;
      const u = still ? 1 : clamp((t - t0) / 1100, 0, 1), e = u * u * (3 - 2 * u);
      for (const k in A) { s[k] = u === 1 ? A[k][1] : A[k][0] + (A[k][1] - A[k][0]) * e; if (F.ch) F.ch(s, k); }
      if (u === 1) cmd(); f.up(); if (u < 1) requestAnimationFrame(go);
    };
    if (Object.keys(A).length) go(performance.now()); else { cmd(); f.up(); }
  };
  // ferma l'orologio della figura e poi lo fa ripartire da dov'era
  f.congela = v => { const o = performance.now() / 1e3; if (v && !f.fz) f.fz = o; if (!v && f.fz) { f.sal = (f.sal || 0) + o - f.fz; f.fz = 0; } };
  const tocca = () => { f.mano = true; f.viaggio = null; };
  R.forEach((r, i) => r.oninput = () => { tocca(); s[F.c[i][0]] = +r.value; if (F.ch) F.ch(s, F.c[i][0]); f.up(); });
  el.querySelectorAll('.seg[data-k] button').forEach(b => b.onclick = () => { tocca(); s[b.parentNode.dataset.k] = b.dataset.v; if (F.ch) F.ch(s, b.parentNode.dataset.k); f.up(); });
  el.querySelectorAll('[data-b]').forEach(b => {
    const k = b.dataset.b, q = F.b.find(x => x[0] === k);
    if (!q[2]) { b.onclick = () => { tocca(); F.B(s, k, true); f.up(); }; return; }
    b.style.touchAction = 'none';
    b.onpointerdown = e => { tocca(); b.setPointerCapture(e.pointerId); F.B(s, k, true); };
    b.onpointerup = b.onpointercancel = b.onkeyup = b.onblur = () => F.B(s, k, false);
    b.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); tocca(); F.B(s, k, true); } };
    b.oncontextmenu = e => e.preventDefault();
  });
  if (F.m) {
    cv.style.touchAction = 'pan-y'; cv.style.cursor = 'grab'; let giu = false;
    const ev = (e, p) => { const r = cv.getBoundingClientRect(); if (F.m(s, (e.clientX - r.left) / f.z, (e.clientY - r.top) / f.z, r.width / f.z, r.height / f.z, p)) f.up(); };
    cv.onpointerdown = e => { tocca(); giu = true; cv.setPointerCapture(e.pointerId); ev(e, 0); };
    cv.onpointermove = e => giu && ev(e, 1);
    cv.onpointercancel = cv.onpointerup = () => { giu = false; if (F.lascia) { F.lascia(s); f.up(); } };
    // sul telefono: se si è preso un oggetto la pagina non scorre
    cv.addEventListener('touchstart', e => { const r = cv.getBoundingClientRect(), q = e.touches[0]; if ((cv.getContext('2d')._pr || []).some(p => Math.hypot(p[0] * f.z - q.clientX + r.left, p[1] * f.z - q.clientY + r.top) < 36)) e.preventDefault(); }, {passive: false});
  }
  const st = el.querySelector('.stacca');
  if (st) st.onclick = () => apri(name, Object.fromEntries((F.c || []).concat(F.s || []).map(c => [c[0], s[c[0]]])));
  if (gd) {
    const box = el.querySelector('.guida'), p = box.querySelector('span'), bt = box.lastChild; let n = 0;
    const nome = () => bt.textContent = n === gd.length - 1 ? 'Da capo' : 'Prossimo';
    p.innerHTML = gd[0][0]; nome();
    bt.onclick = () => { n = (n + 1) % gd.length; p.innerHTML = gd[n][0]; nome(); f.porta(gd[n][1] || {}); };
    f.passo = i => { if (!gd[i]) return; n = i; p.innerHTML = gd[n][0]; nome(); f.porta(gd[n][1] || {}); };
  }
  cv._f = f; vis.observe(cv); sizeFig.observe(cv); f.up(); return f;
}
(function tick() { requestAnimationFrame(tick); if (!document.hidden) live.forEach(f => { if (f.anim && !f.fz && (!still || f.s.va || f.mano)) f.draw(); }); })();

// ---------- finestre volanti: si trascinano dal titolo, si ridimensionano dall'angolo
let zTop = 20;
function apri(name, set) {
  const deck = document.getElementById('deck'), n = deck.children.length, el = document.createElement('div'), tit = FIG[name].nome;
  el.className = 'fl'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', tit);
  el.innerHTML = `<div><span>${tit}</span><button type="button" aria-label="Riduci o riapri la finestra">Riduci</button><button type="button" aria-label="Chiudi la finestra">Chiudi</button></div><figure></figure>`;
  if (innerWidth < 620) [...deck.children].forEach(c => c.classList.add('min'));
  deck.append(el);
  el.style.left = Math.max(8, innerWidth - el.offsetWidth - 16 - (n % 5) * 36) + 'px'; el.style.top = 76 + (n % 5) * 40 + 'px'; el.style.zIndex = ++zTop;
  const f = mountFig(el.lastChild, name, {fl: true, id: 'w' + (++figN), set, h: Math.min(FIG[name].h, 300)}), bar = el.firstChild, [rid, ch] = bar.querySelectorAll('button');
  el.onpointerdown = () => el.style.zIndex = ++zTop; let g = null;
  bar.onpointerdown = e => { if (e.target.closest('button')) return; g = [e.clientX - el.offsetLeft, e.clientY - el.offsetTop]; bar.setPointerCapture(e.pointerId); };
  bar.onpointermove = e => { if (!g) return; el.style.left = clamp(e.clientX - g[0], 88 - el.offsetWidth, innerWidth - 80) + 'px'; el.style.top = clamp(e.clientY - g[1], 4, innerHeight - 50) + 'px'; };
  bar.onpointerup = bar.onpointercancel = () => g = null;
  rid.onclick = () => rid.textContent = el.classList.toggle('min') ? 'Riapri' : 'Riduci';
  const chiudi = () => { smonta(f.cv); el.remove(); };
  ch.onclick = chiudi; el.onkeydown = e => { if (e.key === 'Escape') chiudi(); };
  return f;
}
const smonta = c => { if (c && c._f) { live.delete(c._f); vis.unobserve(c); sizeFig.unobserve(c); } };

// ---------- lezioni: L({id, parte, t titolo, f figura, lega, q domanda, sem testo semplice, com testo completo})
// 'dopo' mette la lezione subito dopo un'altra, anche se è scritta in un altro file
const LEZ = [], DIZ = {}, L = l => { const i = l.dopo ? LEZ.findIndex(x => x.id === l.dopo) : -1; if (l.dopo && i < 0) throw Error('manca la lezione ' + l.dopo); i < 0 ? LEZ.push(l) : LEZ.splice(i + 1, 0, l); }, R = String.raw;
const parola = (k, nome, def, dove) => DIZ[k] = {nome, def, dove};
