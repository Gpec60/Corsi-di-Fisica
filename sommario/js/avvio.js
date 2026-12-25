// Mappa, scheda del corso scelto, ordine, fili, elenco completo
'use strict';
{
  // nella copia pubblica i corsi non ancora caricati restano «in arrivo», senza collegamenti
  if (document.documentElement.dataset.link === 'cartelle') for (const k of ORDINE) if (CORSI[k].privato) { CORSI[k].arrivo = 1; for (const l of LEGAMI) { if (l[0] === k) l[3] = ''; if (l[1] === k) l[4] = ''; } for (const f of FILI) f[2] = f[2].filter(x => x[0] !== k); }
  const $ = i => document.getElementById(i), tutti = (s, e = document) => [...e.querySelectorAll(s)], K = Object.keys(CORSI), DISP = ORDINE.filter(k => !CORSI[k].arrivo);
  const leggi = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, scrivi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* senza memoria funziona lo stesso */ } };
  const modo = document.documentElement.dataset.link; // web = claude.ai, file = copia senza internet, cartelle = repository
  const url = (k, id) => { const c = CORSI[k]; return (modo === 'file' ? encodeURI(c.f) : modo === 'cartelle' ? `../${c.g || c.d}/index.html` : 'https://claude.ai/artifact/' + c.u) + (id ? '#' + id : ''); };
  const NOMI = {}; for (const k of DISP) { NOMI[k] = {}; for (const [n, id, L] of INDICE[k]) { NOMI[k][id] ??= n; for (const [i, t] of L) NOMI[k][i] = t; } }
  const lez = (k, id, t) => `<a href="${url(k, id)}" target="_blank" rel="noopener">${t || NOMI[k][id]}</a>`;
  const conta = k => INDICE[k].reduce((s, p) => s + p[2].length, 0), fatti = leggi('som-fatti', {});
  const inizio = k => k === 'MAT' || INDICE[k][0][1] !== 'zero' ? INDICE[k][0][1] : 'zero';

  // ---------- scheda
  let scelto = 'MAT';
  const passaggi = (L, verso) => L.map(l => { const o = l[verso], c = CORSI[o], a = l[3] && lez(l[0], l[3]), b = l[4] && lez(l[1], l[4]); return `<li><button type="button" data-vai="${o}" style="--c:${c.c}">${c.n}</button><p>${l[2]}</p>${a || b ? `<small>${a && b ? `Da ${a} a ${b}` : a ? `Da ${a}` : `Porta a ${b}`}</small>` : ''}</li>`; }).join('');
  function scheda(k) {
    scelto = k; const c = CORSI[k], P = LEGAMI.filter(l => l[1] === k), D = LEGAMI.filter(l => l[0] === k), e = $('scheda'); e.style.setProperty('--c', c.c);
    e.innerHTML = `<h2>${c.n}</h2><p class="che">${c.che}</p>${c.arrivo ? '<p class="arr">Questo corso è in arrivo. Il suo posto è già qui.</p>' : `<div class="seg"><a class="btn" href="${url(k)}" target="_blank" rel="noopener">Apri il corso</a><button type="button" data-fatto="${k}" aria-pressed="${!!fatti[k]}">${fatti[k] ? 'Finito' : 'Segna come finito'}</button></div>${modo === 'file' ? `<p class="rete"><a href="https://claude.ai/artifact/${c.u}" target="_blank" rel="noopener">Versione online</a>, la più aggiornata. Serve internet, e si apre solo con l'account Claude di chi l'ha creata.</p>` : ''}`}
      <h3>Perché sta qui</h3><p>${c.qui}</p>${c.solo ? `<h3>Se vuoi solo questo</h3><p>${c.solo}</p>` : ''}
      ${P.length ? `<h3>Che cosa riceve</h3><ul>${passaggi(P, 0)}</ul>` : ''}${D.length ? `<h3>Che cosa apre</h3><ul>${passaggi(D, 1)}</ul>` : ''}`;
    e.scrollTop = 0; tutti('.nodo').forEach(b => { const o = b.dataset.k, v = o === k || LEGAMI.some(l => (l[0] === k && l[1] === o) || (l[1] === k && l[0] === o)); b.setAttribute('aria-pressed', o === k); b.classList.toggle('via', !v); });
    disegna(performance.now() / 1e3);
  }

  // ---------- mappa
  const LARGA = {MAT: [.08, .5], MEC: [.24, .5], SOL: [.33, .14], FLU: [.52, .13], CAO: [.71, .14], ELE: [.41, .47], TER: [.37, .84], REL: [.59, .43], QUA: [.6, .82], PAR: [.76, .62], COS: [.92, .4]};
  const STRETTA = {MAT: [.5, .055], MEC: [.5, .19], SOL: [.17, .27], FLU: [.17, .42], CAO: [.17, .57], ELE: [.53, .36], TER: [.84, .43], REL: [.5, .53], QUA: [.83, .62], PAR: [.62, .76], COS: [.24, .87]};
  const cv = $('mappa'), g = cv.getContext('2d'), box = $('campo'); let W = 0, H = 0, R = 40, pos = {};
  const fermo = matchMedia('(prefers-reduced-motion:reduce)');
  box.insertAdjacentHTML('beforeend', ORDINE.map(k => `<button type="button" class="nodo" data-k="${k}" data-vai="${k}" style="--c:${CORSI[k].c}"><span>${CORSI[k].n}</span>${CORSI[k].arrivo ? '<small>in arrivo</small>' : ''}</button>`).join(''));
  const STELLE = Array.from({length: 150}, (_, i) => [(i * .61803) % 1, (i * .7548777) % 1, (i * .5698) % 1]);
  function misura() {
    W = box.clientWidth; H = box.clientHeight; const d = Math.min(2, devicePixelRatio || 1), s = W < 620; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); R = s ? Math.min(38, W * .1) : Math.min(54, W * .056);
    const Q = s ? STRETTA : LARGA; for (const k of ORDINE) { pos[k] = [Q[k][0] * W, Q[k][1] * H - 8]; const b = box.querySelector(`[data-k=${k}]`); b.style.left = pos[k][0] + 'px'; b.style.top = pos[k][1] - R - 6 + 'px'; b.style.width = Math.max(s ? 104 : 116, R * 2) + 'px'; b.style.paddingTop = R * 2 + 12 + 'px'; }
    disegna(performance.now() / 1e3);
  }
  const curva = (a, b) => { const [x, y] = pos[a], [u, v] = pos[b], dx = u - x, dy = v - y, l = Math.hypot(dx, dy) || 1, k = .1; return [x, y, (x + u) / 2 + dy * k, (y + v) / 2 - dx * k, u, v, l]; };
  const su = (c, t) => [(1 - t) ** 2 * c[0] + 2 * t * (1 - t) * c[2] + t * t * c[4], (1 - t) ** 2 * c[1] + 2 * t * (1 - t) * c[3] + t * t * c[5]];
  function disegna(t) {
    if (!W) return; g.clearRect(0, 0, W, H);
    for (const [x, y, s] of STELLE) { g.globalAlpha = .15 + .4 * s * (.7 + .3 * Math.sin(t * .8 + s * 40)); g.fillStyle = '#fff'; g.fillRect(x * W, y * H, .8 + s, .8 + s); } g.globalAlpha = 1;
    for (const l of LEGAMI) {
      const mio = l[0] === scelto || l[1] === scelto; if (!l[5] && !mio) continue; const c = curva(l[0], l[1]), G = g.createLinearGradient(c[0], c[1], c[4], c[5]); G.addColorStop(0, CORSI[l[0]].c); G.addColorStop(1, CORSI[l[1]].c);
      g.strokeStyle = G; g.globalAlpha = mio ? .95 : .34; g.lineWidth = mio ? 2 : 1.3; g.setLineDash(CORSI[l[0]].arrivo || CORSI[l[1]].arrivo ? [3, 6] : []); g.beginPath(); g.moveTo(c[0], c[1]); g.quadraticCurveTo(c[2], c[3], c[4], c[5]); g.stroke(); g.setLineDash([]);
      const n = Math.max(1, Math.round(c[6] / 130)); for (let i = 0; i < n; i++) { const p = su(c, ((t * 34 / c[6] + i / n) % 1)); g.globalAlpha = mio ? 1 : .5; g.fillStyle = '#fff'; g.beginPath(); g.arc(p[0], p[1], mio ? 2.3 : 1.5, 0, TAU); g.fill(); }
    }
    g.globalAlpha = 1;
    for (const k of ORDINE) {
      const [x, y] = pos[k], me = k === scelto; g.save(); g.translate(x, y); const G = g.createRadialGradient(0, 0, 0, 0, 0, R * 1.5); G.addColorStop(0, '#0b0a16'); G.addColorStop(.72, '#0b0a16'); G.addColorStop(.74, CORSI[k].c + (me ? '66' : '22')); G.addColorStop(1, CORSI[k].c + '00'); g.fillStyle = G; g.beginPath(); g.arc(0, 0, R * 1.5, 0, TAU); g.fill();
      EMB[k](g, R * .96, t + 7); g.globalAlpha = 1; if (me) { g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, R + 7, 0, TAU); g.stroke(); }
      if (fatti[k]) { g.fillStyle = CORSI[k].c; g.beginPath(); g.arc(R * .78, -R * .78, 10, 0, TAU); g.fill(); g.strokeStyle = '#0b0a16'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(R * .78 - 4.5, -R * .78); g.lineTo(R * .78 - 1, -R * .78 + 4); g.lineTo(R * .78 + 5, -R * .78 - 4); g.stroke(); } g.restore();
    }
  }
  let vista = true, prima = 0; new IntersectionObserver(e => vista = e[0].isIntersecting).observe(cv);
  const gira = ms => { if (!fermo.matches && ms - prima > 30) { prima = ms; if (vista) disegna(ms / 1e3); for (const q of quadri) if (q.v) q.fa(ms / 1e3); } requestAnimationFrame(gira); };

  // ---------- ordine e traguardi
  let meta = leggi('som-meta', 0); if (!TRAGUARDI[meta]) meta = 0;
  $('mete').innerHTML = TRAGUARDI.map((m, i) => `<button type="button" data-meta="${i}">${m[0]}</button>`).join('');
  function ordine() {
    const [, frase, T] = TRAGUARDI[meta]; tutti('[data-meta]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.meta === meta));
    const L = ORDINE.filter(k => !T || T[k]), n = L.filter(k => !CORSI[k].arrivo).reduce((s, k) => s + (T ? INDICE[k].filter(p => T[k].includes(p[1])).reduce((a, p) => a + p[2].length, 0) : conta(k)), 0);
    $('frase').textContent = `${frase} ${n} tappe.`;
    $('passi').innerHTML = L.map((k, i) => { const c = CORSI[k], P = c.arrivo ? [] : INDICE[k].filter(p => !T || T[k].includes(p[1]));
      return `<li style="--c:${c.c}"${c.arrivo ? ' class="att"' : ''}><b class="num">${i + 1}</b><div><h3>${c.n}${c.arrivo ? ' <small>in arrivo</small>' : ''}</h3><p>${c.qui}</p>${c.m.length ? `<p class="mat">Dalla matematica: ${c.m.map(([id, n]) => lez('MAT', id, n)).join(', ')}</p>` : ''}</div><div class="parti">${P.map(p => `<a href="${url(k, p[1])}" target="_blank" rel="noopener">${p[0]}<span>${p[2].length}</span></a>`).join('')}</div><div class="fa">${c.arrivo ? '' : `<a class="btn" href="${url(k, T ? P[0][1] : '')}" target="_blank" rel="noopener">Apri</a><button type="button" data-fatto="${k}" aria-pressed="${!!fatti[k]}">${fatti[k] ? 'Finito' : 'Da fare'}</button>`}</div></li>`; }).join('');
  }

  // ---------- fili
  let filo = 6;
  $('fili').innerHTML = FILI.map((f, i) => `<button type="button" data-filo="${i}">${f[0]}</button>`).join('');
  function mostraFilo() {
    const [n, d, L] = FILI[filo]; tutti('[data-filo]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.filo === filo));
    $('filo').innerHTML = `<div><h3>${n}</h3><p>${d}</p></div><ol>${L.map(([k, id, x]) => `<li style="--c:${CORSI[k].c}"><small>${CORSI[k].n}</small><a href="${url(k, id)}" target="_blank" rel="noopener">${NOMI[k][id]}</a><p>${x}</p></li>`).join('')}</ol>`;
  }

  // ---------- fuori dalla fisica
  const altro = (a, id) => (modo === 'file' ? encodeURI('../' + a.cart) : modo === 'cartelle' ? `../${a.d}/index.html` : 'https://claude.ai/artifact/' + a.u) + (id ? '#' + id : '');
  $('altri').innerHTML = ALTRI.map(a => `<div class="altro" style="--c:${a.c}"><canvas data-e="${a.k}" aria-hidden="true"></canvas><div><h3>${a.n}</h3><p>${a.che}</p><p>${a.come}</p><a class="btn" href="${altro(a)}" target="_blank" rel="noopener">Apri il corso</a>${modo === 'file' ? `<p class="rete">Ha la voce registrata e sta in una cartella sua: per aprirlo da qui, copia «${a.cart.split('/')[0]}» accanto a questa cartella. Se sei in rete c'è anche la <a href="https://claude.ai/artifact/${a.u}" target="_blank" rel="noopener">versione online</a>, privata.</p>` : ''}</div><div class="parti">${a.parti.map(([n, id, q]) => `<a href="${altro(a, id)}" target="_blank" rel="noopener">${n}<span>${q}</span></a>`).join('')}</div></div>`).join('');
  const quadri = tutti('canvas[data-e]').map(c => { const d = Math.min(2, devicePixelRatio || 1), q = {c, g: c.getContext('2d'), v: false}; c.width = c.height = 220 * d; q.g.setTransform(d, 0, 0, d, 110 * d, 110 * d); new IntersectionObserver(e => q.v = e[0].isIntersecting).observe(c); q.fa = t => { q.g.clearRect(-110, -110, 220, 220); EMB[c.dataset.e](q.g, 104, t); }; q.fa(1); return q; });

  // ---------- tutte le tappe
  $('indice').innerHTML = DISP.map(k => `<details data-c="${k}" style="--c:${CORSI[k].c}"><summary>${CORSI[k].n}<span>${conta(k)} tappe</span></summary><div class="col">${INDICE[k].map(([n, id, L]) => `<div><h4>${lez(k, id, n)}</h4><ul>${L.map(([i, t]) => `<li>${lez(k, i, t)}</li>`).join('')}</ul></div>`).join('')}</div></details>`).join('');
  const piano = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, '\'');
  const cerca = () => {
    const q = piano($('cerca').value.trim()); let n = 0;
    tutti('#indice details').forEach(d => { let m = 0; const corso = q && piano(CORSI[d.dataset.c].n).includes(q); tutti('.col>div', d).forEach(p => { const parte = corso || q && piano(p.querySelector('h4').textContent).includes(q); let v = 0; tutti('li', p).forEach(l => { const s = !q || parte || piano(l.textContent).includes(q); l.hidden = !s; v += s; }); p.hidden = !v; m += v; }); d.hidden = !m; d.open = !!q && m > 0; n += m; });
    $('quante').textContent = !q ? '' : n ? `${n} tappe trovate` : 'Nessuna tappa con questo nel titolo. Prova una parola più corta.';
  };
  $('cerca').oninput = cerca;

  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.vai) { scheda(d.vai); if (innerWidth < 1000) $('scheda').scrollIntoView({behavior: fermo.matches ? 'auto' : 'smooth', block: 'start'}); }
    if (d.fatto) { fatti[d.fatto] ? delete fatti[d.fatto] : fatti[d.fatto] = 1; scrivi('som-fatti', fatti); const s = $('scheda').scrollTop; const h = b.closest('#scheda'); scheda(scelto); ordine(); $('scheda').scrollTop = s; const f = (h || $('passi')).querySelector(`[data-fatto=${d.fatto}]`); if (f) f.focus({preventScroll: true}); }
    if (d.meta) { meta = +d.meta; scrivi('som-meta', meta); ordine(); }
    if (d.filo) { filo = +d.filo; mostraFilo(); }
  });
  if (modo === 'file') $('online').hidden = false;
  $('conto').textContent = `${DISP.length} corsi, ${DISP.reduce((s, k) => s + conta(k), 0)} tappe, ${(n => n ? n === 1 ? 'un corso in arrivo' : n + ' corsi in arrivo' : 'mappa completa')(K.length - DISP.length)}.`;
  const daCorso = () => K.find(k => CORSI[k].d && location.hash.slice(1) === (CORSI[k].g || CORSI[k].d)); // arrivando da un corso (#quantistica) si apre la sua scheda
  addEventListener('hashchange', () => { const k = daCorso(); if (k) scheda(k); });
  scelto = daCorso() || DISP.find(k => !fatti[k]) || 'MAT'; new ResizeObserver(misura).observe(box); misura(); scheda(scelto); ordine(); mostraFilo(); cerca(); requestAnimationFrame(gira);
}
