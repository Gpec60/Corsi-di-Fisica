// Tre tipi di figura riusati in tutto il corso: schemi a passi, assi ormonali, giochi di smistamento
'use strict';
const conA = (c, a) => { const n = parseInt(c.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };
const Rq = (g, x, y, w, h, c, r = 8, bordo, l = 1.5) => { w = Math.max(0, w); h = Math.max(0, h); g.beginPath(); g.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); if (c) { g.fillStyle = c; g.fill(); } if (bordo) { g.strokeStyle = bordo; g.lineWidth = l; g.stroke(); } };
const caso = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const mesc = (A, r = Math.random) => A.map(x => [r(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const FONT = 'Figtree,system-ui,sans-serif';
// scritta su fondo bianco, sempre dentro la figura
const Eti = (g, s, x, y, c = K.ink, a = 'left', z = 13) => { g.font = `600 ${z}px ${FONT}`; const W = g.canvas.clientWidth, n = Math.min(g.measureText(s).width, W - 12); let l = a === 'left' ? x : a === 'right' ? x - n : x - n / 2; l = clamp(l, 6, Math.max(6, W - n - 6)); Rq(g, l - 4, y - z, n + 8, z + 6, 'rgba(255,255,255,.93)', 4); g.fillStyle = c; g.textAlign = 'left'; g.fillText(s, l, y); };
const aCapo = (g, s, larg) => { const O = []; for (const riga of s.split('|')) { let r = ''; for (const p of riga.split(' ')) { if (r && g.measureText(r + ' ' + p).width > larg) { O.push(r); r = p; } else r = r ? r + ' ' + p : p; } O.push(r); } return O; };
const scatola = (g, x, y, testo, w, tipo, col, z, larg) => {
  g.font = `600 ${z}px ${FONT}`; const R_ = aCapo(g, testo, larg), n = Math.max(...R_.map(r => g.measureText(r).width)), W = n + 18, H = R_.length * z * 1.22 + 11, px = clamp(x, W / 2 + 4, w - W / 2 - 4);
  return {x: px, y, W, H, R_, tipo, col, z}; };
const disegnaScatola = (g, b, acceso, spento) => {
  const c = spento ? '#8d8596' : b.col;
  if (b.tipo === 'p') Rq(g, b.x - b.W / 2, b.y - b.H / 2, b.W, b.H, c, 14, acceso ? K.ink : null, 2.5);
  else if (b.tipo !== 't') Rq(g, b.x - b.W / 2, b.y - b.H / 2, b.W, b.H, '#fff', 7, acceso ? K.ink : c, acceso ? 3 : 1.8);
  g.font = `600 ${b.z}px ${FONT}`; g.textAlign = 'center'; g.fillStyle = b.tipo === 'p' ? '#fff' : spento ? '#6c6476' : b.tipo === 't' ? b.col : K.ink;
  b.R_.forEach((r, i) => g.fillText(r, b.x, b.y - b.H / 2 + 5.5 + b.z * (.9 + i * 1.22)));
  if (spento) { const q = Math.min(16, b.H * .42); Ln(g, [[b.x - q, b.y - q], [b.x + q, b.y + q]], K.no, 4); Ln(g, [[b.x + q, b.y - q], [b.x - q, b.y + q]], K.no, 4); } };
// dove il segmento dal centro verso (X,Y) esce dalla scatola
const bordo = (b, X, Y, m = 4) => { const dx = X - b.x, dy = Y - b.y, k = Math.min(Math.abs((b.W / 2 + m) / (dx || 1e-9)), Math.abs((b.H / 2 + m) / (dy || 1e-9)), 1); return [b.x + dx * k, b.y + dy * k]; };
const curva = (A, B, c) => { const mx = (A[0] + B[0]) / 2 - (B[1] - A[1]) * c, my = (A[1] + B[1]) / 2 + (B[0] - A[0]) * c, P = []; for (let i = 0; i <= 24; i++) { const u = i / 24, v = 1 - u; P.push([v * v * A[0] + 2 * u * v * mx + u * u * B[0], v * v * A[1] + 2 * u * v * my + u * u * B[1]]); } return P; };
const freccia = (g, P, c, w) => { Ln(g, P.slice(0, -2), c, w); const n = P.length; Arr(g, P[n - 4][0], P[n - 4][1], P[n - 1][0], P[n - 1][1], c, w); };

// Schema a passi. S = {nome, h, cella: [xa, xb, [nome sinistra, nome cellula, nome destra]], n: {chiave: [x, y, scritta, tipo, colore]}, casi: {k: {n nome, ko: [spenti], p: [[frecce, testo], ...]}}}
// frecce: 'a>b:scritta:colore:curva' separate da ';'. 'a!b' = strada bloccata. tipo: b scatola, p porta, t solo testo
// Su schermi stretti le caselle possono toccarsi: le allontana del minimo necessario.
// Quelle sulla membrana (tipo 'p') si spostano di lato il meno possibile.
function scosta(B, chiavi, fissa, w, h, alto) {
  for (let giro = 0; giro < 60; giro++) { let mosso = false;
    for (let i = 0; i < chiavi.length; i++) for (let j = i + 1; j < chiavi.length; j++) { const p = B[chiavi[i]], q = B[chiavi[j]], ox = (p.W + q.W) / 2 + 4 - Math.abs(p.x - q.x), oy = (p.H + q.H) / 2 + 4 - Math.abs(p.y - q.y); if (ox <= .5 || oy <= .5) continue; mosso = true;
      const fp = fissa(chiavi[i]) ? .15 : 1, fq = fissa(chiavi[j]) ? .15 : 1, oriz = ox < oy * 1.1 && giro < 25;
      if (oriz) { const v = p.x < q.x ? 1 : -1; p.x -= v * ox * fp / (fp + fq); q.x += v * ox * fq / (fp + fq); } else { const v = p.y <= q.y ? 1 : -1; p.y -= v * oy / 2; q.y += v * oy / 2; }
      for (const b of [p, q]) { b.x = clamp(b.x, b.W / 2 + 3, w - b.W / 2 - 3); b.y = clamp(b.y, alto + b.H / 2, h - b.H / 2 - 3); } }
    if (!mosso) break; }
}

function schema(nome, S) {
  const C = Object.entries(S.casi), passi = s => S.casi[s.q].p;
  const leggi = f => f.split(';').filter(Boolean).map(x => { const m = x.trim().match(/^(\w+)([>!])(\w+)(?::([^:]*))?(?::(\w+))?(?::(-?[\d.]+))?$/); if (!m) throw Error(nome + ' freccia ' + x); for (const k of [m[1], m[3]]) if (!S.n[k]) throw Error(nome + ' nodo ' + k); if (m[5] && !K[m[5]]) throw Error('colore ' + m[5]); return {a: m[1], b: m[3], no: m[2] === '!', t: m[4], c: K[m[5]] || K.ink, u: +(m[6] || 0)}; });
  for (const [, c] of C) { c.f = c.p.map(p => leggi(p[0])); (c.ko || []).forEach(k => { if (!S.n[k]) throw Error(nome + ' ko ' + k); }); c.usa = new Set([...(c.ko || []), ...c.f.flat().flatMap(f => [f.a, f.b])]); }
  FIG[nome] = {nome: S.nome, h: S.h || 460, anim: 1, st: {i: 0, q: C[0][0]}, s: C.length > 1 ? [['q', C.map(([k, c]) => [k, c.n])]] : null, b: [['a', 'Avanti'], ['r', 'Indietro'], ['t', 'Tutto insieme']], dice: S.dice,
    ch(s, k) { if (k === 'q') s.i = 0; }, B(s, k) { const n = passi(s).length; s.i = k === 'a' ? (s.i + 1) % n : k === 'r' ? Math.max(0, s.i - 1) : n - 1; },
    d(g, w, h, s, t) {
      const c = S.casi[s.q], st = w < 470, z = st ? 12 : 14; g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
      if (S.cella) { const [a, b, N] = S.cella, xa = a * w, xb = b * w; Rq(g, 0, 0, xa, h, '#fdf3cf', 0); Rq(g, xb, 0, w - xb, h, '#fbdcd8', 0); Rq(g, xa, 34, xb - xa, h - 46, '#e4f0da', 14);
        if (S.villi) for (let y = 48; y < h - 20; y += 11) { Rq(g, xa - 9, y, 14, 6, '#8fb56a', 3); } else Ln(g, [[xa, 46], [xa, h - 24]], '#8fb56a', 5); Ln(g, [[xb, 46], [xb, h - 24]], '#8fb56a', 5);
        g.font = `700 ${z}px ${FONT}`; g.fillStyle = K.ink; g.textAlign = 'left'; g.fillText(N[0], 8, 21); g.textAlign = 'center'; g.fillText(N[1], (xa + xb) / 2, 21); g.textAlign = 'right'; g.fillText(N[2], w - 8, 21); }
      if (S.sfondo) S.sfondo(g, w, h, s, t);
      const B = {}; for (const k in S.n) { const [x, y, tx, tp = 'b', cl = 'ink'] = S.n[k]; B[k] = scatola(g, x * w, y * h, tx, w, tp, K[cl] || cl, z, S.lw ? S.lw * w : w * .27); }
      scosta(B, [...c.usa], k => S.n[k][3] === 'p', w, h, S.cella ? 28 : 3);
      const F = c.f, ora = F[s.i], su = new Set(ora.flatMap(f => [f.a, f.b]));
      const riga = (f, forte) => { const p = B[f.a], q = B[f.b]; let P = curva(bordo(p, q.x, q.y), bordo(q, p.x, p.y), f.u); if (f.no) { P = P.slice(0, 16); Ln(g, P, forte ? K.no : conA(K.no, .4), forte ? 3 : 2, [6, 5]); const e = P[15]; Ln(g, [[e[0] - 7, e[1] - 7], [e[0] + 7, e[1] + 7]], K.no, 3.5); Ln(g, [[e[0] + 7, e[1] - 7], [e[0] - 7, e[1] + 7]], K.no, 3.5); } else { g.globalAlpha = forte ? 1 : .62; freccia(g, P, f.c, forte ? 3.2 : 2); g.globalAlpha = 1; if (forte && !still) for (let i = 0; i < 3; i++) { const u = (t * .55 + i / 3) % 1, o = P[Math.floor(u * 24)]; Dot(g, o[0], o[1], 5, f.c); } } f.P = P; };
      // le caselle che questo caso non usa restano sullo sfondo, appena visibili
      g.globalAlpha = .2; for (const k in B) if (!c.usa.has(k)) disegnaScatola(g, B[k], false, false); g.globalAlpha = 1;
      for (let j = 0; j < s.i; j++) F[j].forEach(f => riga(f, false)); ora.forEach(f => riga(f, true));
      for (const k in B) if (c.usa.has(k)) disegnaScatola(g, B[k], su.has(k), (c.ko || []).includes(k));
      const occ = [...c.usa].map(k => [B[k].x - B[k].W / 2, B[k].y - B[k].H / 2, B[k].x + B[k].W / 2, B[k].y + B[k].H / 2]);
      ora.forEach(f => { if (f.t) { const m = f.P[f.no ? 8 : 12]; g.font = `600 ${z}px ${FONT}`; const n = Math.min(g.measureText(f.t).width, w - 12) + 8; let best = null;
        // la scritta va dove non copre nessuna casella, il più vicino possibile alla freccia
        for (const dy of [0, 14, -14, 24, -24, 34, -34, 46, -46, 58, -58]) for (const dx of [0, 24, -24, 50, -50, 80, -80]) { const x = clamp(m[0] + dx, n / 2 + 3, w - n / 2 - 3), y = m[1] + 4 + dy, r = [x - n / 2, y - z, x + n / 2, y + 6]; if (r[1] < (S.cella ? 26 : 2) || r[3] > h - 2) continue; const ov = occ.reduce((a, o) => a + Math.max(0, Math.min(r[2], o[2]) - Math.max(r[0], o[0])) * Math.max(0, Math.min(r[3], o[3]) - Math.max(r[1], o[1])), 0), v = ov * 40 + Math.abs(dy) * 1.2 + Math.abs(x - m[0]); if (!best || v < best[0]) best = [v, x, y, r]; }
        Eti(g, f.t, best[1], best[2], f.no ? K.no : f.c, 'center', z); occ.push(best[3]); } }); },
    o: s => { const p = passi(s); return `<span class="np">${s.i + 1} di ${p.length}</span>${p[s.i][1]}`; }};
}

// Asse ormonale. S = {nome, h, n: {chiave: [x, y, scritta, colore]}, f: [[da, a, '+' o '-', curva]], casi: {k: {n, l: {chiave: -2..2}, t}}}
function asse(nome, S) {
  const SEG = {'-2': '↓↓', '-1': '↓', 0: '=', 1: '↑', 2: '↑↑'}, C = Object.entries(S.casi), quali = S.chiedi || Object.keys(S.n);
  FIG[nome] = {nome: S.nome, h: S.h || 480, anim: 1, st: {mio: {}, ok: 0}, s: [['m', [['g', 'Guarda'], ['i', 'Interrogami']]], ['q', C.map(([k, c]) => [k, c.n])]], b: [['v', 'Controlla']], dice: S.dice || 'In «Interrogami» tocca ogni casella finché la freccia dice quello che pensi, poi premi «Controlla».',
    ch(s) { s.mio = {}; s.ok = 0; }, B(s) { if (s.m === 'i') s.ok = 1; },
    m(s, x, y, w, h, f) { if (f || s.m !== 'i' || s.ok) return false; const k = quali.find(q => { const b = s._b[q]; return Math.abs(x - b.x) < b.W / 2 + 34 && Math.abs(y - b.y) < b.H / 2 + 14; }); if (!k) return false; const v = s.mio[k] || 0; s.mio[k] = v === 0 ? 1 : v > 0 ? -1 : 0; return true; },
    d(g, w, h, s, t) { const c = S.casi[s.q], z = w < 470 ? 12.5 : 14.5; g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); const B = s._b = {}; for (const k in S.n) { const [x, y, tx, cl = 'ink'] = S.n[k]; B[k] = scatola(g, x * w, y * h, tx, w, 'b', K[cl], z, w * .36); }
      for (const [a, b, sg, u = 0] of S.f) { const p = B[a], q = B[b], lato = Math.sign((p.y - q.y) * u), fia = o => [o.x + lato * (o.W / 2 + (lato > 0 ? 36 : 4)), o.y], gira = v => { const P = curva(fia(p), fia(q), v); return Math.abs(v) > .1 && P.some(o => o[0] < 13 || o[0] > w - 13) ? gira(v * .9) : P; }, P = lato ? gira(u) : curva(bordo(p, q.x, q.y), bordo(q, p.x, p.y), 0), col = sg === '-' ? K.no : K.si, l = s.m === 'g' ? c.l[a] || 0 : 0, ly = l > 0 ? 4 : l < 0 ? 1.6 : 2.5; if (l < 0 || (c.ko || []).includes(b)) { Ln(g, P, conA(col, .5), ly, [5, 5]); } else freccia(g, P, col, ly); if (l > 0 && !still) { const o = P[Math.floor((t * .6 % 1) * 24)]; Dot(g, o[0], o[1], 5.5, col); } const m = P[12]; Dot(g, m[0], m[1], 10, col); T(g, sg === '-' ? '−' : '+', m[0], m[1] + 5, '#fff', 'center', 16); }
      for (const k in B) { const b = B[k]; disegnaScatola(g, b, false, false); if (!quali.includes(k)) continue; const vero = c.l[k] || 0, v = s.m === 'g' ? vero : s.mio[k] || 0, giu = s.m === 'i' && s.ok, bene = Math.sign(v) === Math.sign(vero), col = giu ? (bene ? K.si : K.no) : v > 0 ? K.h : v < 0 ? K.ner : K.dim, X = b.x + b.W / 2 + 20 > w - 14 ? b.x - b.W / 2 - 18 : b.x + b.W / 2 + 18; Dot(g, X, b.y, 15, col); T(g, SEG[giu ? vero : v], X, b.y + 5, '#fff', 'center', 15); } },
    o: s => { const c = S.casi[s.q]; if (s.m === 'g') return `<b>${c.n}</b>. ${c.t}`; if (!s.ok) return `<b>${c.n}</b>. Che cosa succede a ogni livello? Freccia in su, in giù, o uguale.`; const n = quali.filter(k => Math.sign(s.mio[k] || 0) === Math.sign(c.l[k] || 0)).length; return `<b>${n} su ${quali.length}</b>. Le frecce ora mostrano la risposta giusta. ${c.t}`; }};
}

// Smista: una voce per volta, si sceglie il cesto
const smista = (nome, S) => { SMI[nome] = S; };
function mountSmista(el, nome) {
  const S = SMI[nome]; let Q, n, ok, sb;
  const via = () => { Q = mesc(S.voci); n = ok = 0; sb = []; passo_(); };
  const passo_ = () => {
    if (n >= Q.length) { el.innerHTML = `<div class="smi"><p class="voto">${ok} su ${Q.length}</p>${sb.length ? `<p>Da rivedere:</p><ul>${sb.map(v => `<li><b>${v[0]}</b>: ${S.cesti[v[1]]}. ${v[2] || ''}</li>`).join('')}</ul>` : '<p>Tutto al suo posto.</p>'}<button type="button" class="btn">Rifai</button></div>`; el.innerHTML = chi(el.innerHTML); el.querySelector('.btn').onclick = via; return; }
    const v = Q[n]; el.innerHTML = chi(`<div class="smi"><p class="dim">${S.nome}${/[?!]$/.test(S.nome) ? '' : '.'} ${n + 1} di ${Q.length}</p><p class="voce">${v[0]}</p><div class="seg">${S.cesti.map((c, i) => `<button type="button" data-i="${i}">${c}</button>`).join('')}</div><p class="r" aria-live="polite"></p></div>`);
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { if (el.querySelector('.si')) return; const g = +b.dataset.i === v[1]; if (g) ok++; else { sb.push(v); b.classList.add('no'); } el.querySelector(`[data-i="${v[1]}"]`).classList.add('si'); const r = el.querySelector('.r'); r.innerHTML = chi(`<b>${g ? 'Giusto.' : 'No: ' + S.cesti[v[1]] + '.'}</b> ${v[2] || ''} <button type="button" class="btn">Avanti</button>`); n++; r.querySelector('button').onclick = passo_; r.querySelector('button').focus({preventScroll: true}); });
  }; via();
}
