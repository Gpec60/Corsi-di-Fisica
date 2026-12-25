// Attrezzi di disegno del corso, il corpo umano stilizzato e la copertina
'use strict';
// colori con un significato fisso in tutto il corso
// nervo = segnali nervosi, orm = ormoni, ac = acido, bic = bicarbonato e acqua, enz = enzimi, mus = muscolo, muc = mucosa, bile, cibo
Object.assign(K, {nervo: '#ffd23f', orm: '#e58bff', ac: '#e6f04a', bic: '#7cc8ff', enz: '#ff9a4d', mus: '#d9566a', muc: '#f0a39a', bile: '#9ccc3c', cibo: '#d9a066', no: '#ff6b5e', si: '#7fe0a4', na: '#8ff0e0'});
const conA = (c, a) => { const n = parseInt(c.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };
const fondo = (g, w, h, c = '#3a171e') => { const G = g.createLinearGradient(0, 0, 0, h); G.addColorStop(0, c); G.addColorStop(1, '#160a0d'); g.fillStyle = G; g.fillRect(0, 0, w, h); };
const Rq = (g, x, y, w, h, c, r = 4, bordo) => { g.beginPath(); g.roundRect(x, y, Math.max(0, w), Math.max(0, h), Math.min(r, Math.max(0, w) / 2, Math.max(0, h) / 2)); if (c) { g.fillStyle = c; g.fill(); } if (bordo) { g.strokeStyle = bordo; g.lineWidth = 1.5; g.stroke(); } };
const Luce = (g, x, y, r, c, a = .8) => { const G = g.createRadialGradient(x, y, 0, x, y, r); G.addColorStop(0, conA(c, a)); G.addColorStop(1, conA(c, 0)); Dot(g, x, y, r, G); };
// etichetta su fondo scuro, sempre dentro la figura
const Eti = (g, s, x, y, c = K.ink, a = 'left', z = 14) => { g.font = z + 'px "Albert Sans",system-ui,sans-serif'; const W = g.canvas.clientWidth, n = Math.min(g.measureText(s).width, W - 16); let l = a === 'left' ? x : a === 'right' ? x - n : x - n / 2; l = clamp(l, 8, Math.max(8, W - n - 8)); Rq(g, l - 6, y - z, n + 12, z + 7, 'rgba(22,10,13,.84)', 4); T(g, s, l, y, c, 'left', z); };
// testo su più righe
const Righe = (g, s, x, y, larg, c = K.ink, z = 14, a = 'left') => { g.font = z + 'px "Albert Sans",system-ui,sans-serif'; let r = ''; for (const p of s.split(' ')) { if (r && g.measureText(r + ' ' + p).width > larg) { T(g, r, x, y, c, a, z); y += z * 1.32; r = p; } else r = r ? r + ' ' + p : p; } T(g, r, x, y, c, a, z); return y; };
// curva morbida per una lista di punti (Catmull-Rom)
const liscia = (P, n = 8, chiusa) => { const O = [], N = P.length, q = i => chiusa ? P[(i + N) % N] : P[clamp(i, 0, N - 1)]; for (let i = 0; i < (chiusa ? N : N - 1); i++) { const [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; for (let k = 0; k < n; k++) { const t = k / n, u = t * t, v = u * t; O.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * v))); } } if (!chiusa) O.push(P[N - 1]); return O; };
// punto a una frazione u della lunghezza di una spezzata
const lungo = (P, u) => { let L = 0; const D = [0]; for (let i = 1; i < P.length; i++) D.push(L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const s = clamp(u, 0, 1) * L; let i = 1; while (i < P.length - 1 && D[i] < s) i++; const k = (s - D[i - 1]) / (D[i] - D[i - 1] || 1); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k]; };
// palline che corrono lungo un percorso: v = percorsi al secondo
const Corre = (g, P, t, c, n = 3, v = .5, r = 4) => { for (let i = 0; i < n; i++) { const u = ((t * v + i / n) % 1 + 1) % 1, p = lungo(P, u); Luce(g, p[0], p[1], r * 2.6, c, .55); Dot(g, p[0], p[1], r, c); } };
// uno ione o una molecola con il nome
const Ione = (g, x, y, n, c, r = 12) => { Dot(g, x, y, r, c); T(g, n, x, y + r * .33, '#1b0d11', 'center', r * (n.length > 3 ? .72 : .92)); };
// una porta nella membrana
const Porta = (g, x, y, w, h, c, spenta) => { Rq(g, x - w / 2, y - h / 2, w, h, spenta ? '#6b5a5e' : c, Math.min(w, h) * .45, '#1b0d11'); if (spenta) { Ln(g, [[x - 8, y - 8], [x + 8, y + 8]], K.no, 3); Ln(g, [[x + 8, y - 8], [x - 8, y + 8]], K.no, 3); } };
// barra con nome e valore 0..1
const Barra = (g, x, y, w, nome, v, c, z = 14) => { T(g, nome, x, y - 5, K.ink, 'left', z); Rq(g, x, y, w, 11, 'rgba(255,255,255,.12)', 5); Rq(g, x, y, w * clamp(v, 0, 1), 11, c, 5); };
// zone da toccare: durante il disegno Zona(s,...), poi Tocca restituisce la chiave
const Zona = (s, x, y, w, h, k) => (s._z = s._z || []).push([x, y, w, h, k]);
const Tocca = (s, x, y) => { const z = (s._z || []).filter(q => x >= q[0] && x <= q[0] + q[2] && y >= q[1] && y <= q[1] + q[3]).pop(); return z && z[4]; };
const caso = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const Fo = (...P) => `<div class="fo">${P.map(p => Array.isArray(p) ? `<span class="fr"><i>${p[0]}</i><i>${p[1]}</i></span>` : `<span>${p}</span>`).join('')}</div>`;
const gob = (x, m, s) => Math.exp(-((x - m) ** 2) / 2 / s / s), sig = x => 1 / (1 + Math.exp(-x)), pct = v => it(v, 0) + '%';

// ---------- il corpo, visto di fronte, in un riquadro 100 x 176. La destra del corpo è a sinistra nel disegno
const CORPO = (() => {
  const c = P => liscia(P, 8, true), a = P => liscia(P, 8);
  const O = {
    busto: c([[44, 34], [42, 40], [26, 45], [14, 52], [10, 70], [15, 80], [18, 96], [18, 118], [14, 138], [14, 160], [22, 176], [78, 176], [86, 160], [86, 138], [82, 118], [82, 96], [85, 80], [90, 70], [86, 52], [74, 45], [58, 40], [56, 34]]),
    testa: c([[50, 1], [37, 6], [35, 18], [39, 29], [50, 37], [61, 29], [65, 18], [63, 6]]),
    cervello: c([[50, 4], [41, 6], [38, 12], [40, 17], [47, 18.5], [50, 17.5], [53, 18.5], [60, 17], [62, 12], [59, 6]]),
    fegato: c([[22, 82], [27, 75], [42, 74], [58, 76], [60, 79], [48, 86], [38, 95], [26, 101], [21, 94]]),
    cistifellea: c([[37, 92], [41, 92], [41.5, 99], [38.5, 102], [36, 99]]),
    stomaco: c([[52, 79], [56, 75], [62, 72], [69, 74], [73, 82], [73, 93], [68, 102], [59, 107], [49, 106], [45, 104], [45, 100], [50, 100], [57, 99], [60, 94], [58, 87], [55, 83]]),
    pancreas: c([[42, 107], [47, 108], [56, 106], [66, 100], [72, 97], [74, 99], [68, 105], [58, 111], [46, 114], [42, 112]]),
    esofago: a([[50, 33], [50, 45], [51, 58], [51, 70], [54, 79]]),
    duodeno: a([[46, 102], [40, 103], [37, 108], [38, 116], [44, 118], [54, 116]]),
    tenue: a([[54, 116], [62, 116], [66, 121], [58, 124], [46, 123], [38, 125], [38, 130], [46, 131], [58, 129], [66, 131], [65, 136], [56, 137], [45, 136], [38, 139], [41, 144], [50, 143], [60, 142], [63, 146], [56, 150], [46, 149], [38, 149], [32, 148]]),
    colon: a([[28, 152], [27, 140], [27, 125], [28, 114], [35, 112], [50, 117], [64, 113], [73, 109], [75, 118], [75, 135], [74, 147], [66, 154], [57, 152], [51, 156], [50, 168]]),
    vago: a([[49, 21], [45, 30], [44, 45], [46, 60], [49, 72], [55, 82], [61, 88]]), bulbo: [50, 21], bocca: [50, 28], ano: [50, 171]};
  O.cibo = [O.bocca, ...O.esofago, ...a([[54, 79], [62, 82], [67, 92], [60, 102], [48, 103]]), ...O.duodeno, ...O.tenue, ...O.colon];
  return O; })();
// disegna il corpo: S scala, x0,y0 angolo; o = {luce:{organo:colore}, tenui:1}. Restituisce p(punto) in pixel
function Corpo(g, x0, y0, S, o = {}) {
  const p = q => [x0 + q[0] * S, y0 + q[1] * S], M = P => P.map(p), L = o.luce || {}, C = CORPO, col = (k, b) => L[k] || (o.luce ? conA(b, .5) : b);
  Pol(g, M(C.busto), 'rgba(255,190,170,.10)'); Pol(g, M(C.testa), 'rgba(255,190,170,.16)'); Ln(g, [...M(C.busto), p(C.busto[0])], 'rgba(255,200,185,.35)', 1.5); Ln(g, [...M(C.testa), p(C.testa[0])], 'rgba(255,200,185,.35)', 1.5);
  Pol(g, M(C.cervello), col('cervello', '#d8a7b8')); Ln(g, M([[50, 5], [50, 17]]), 'rgba(60,20,30,.5)', 1.2); Rq(g, ...p([48.4, 18]), 3.2 * S, 7 * S, col('bulbo', '#e8c07a'), 2 * S);
  const tubo = (P, r, c, b = 'rgba(30,8,12,.85)') => { g.lineCap = 'round'; Ln(g, M(P), b, r * S + 3); Ln(g, M(P), c, r * S); Ln(g, M(P).map(q => [q[0] - r * S * .18, q[1] - r * S * .2]), 'rgba(255,255,255,.18)', r * S * .26); g.lineCap = 'butt'; };
  tubo(C.esofago, 3, col('esofago', '#c96a72'));
  const org = (P, c) => { const Q = M(P), G = g.createLinearGradient(Q[0][0], Math.min(...Q.map(q => q[1])), Q[0][0], Math.max(...Q.map(q => q[1]))); G.addColorStop(0, c); G.addColorStop(1, c); g.fillStyle = c; Pol(g, Q, c); Ln(g, [...Q, Q[0]], 'rgba(30,8,12,.7)', 1.5); };
  org(C.pancreas, col('pancreas', '#e2b25e')); tubo(C.duodeno, 5, col('duodeno', '#d98a6a')); org(C.stomaco, col('stomaco', '#d4636f'));
  org(C.fegato, col('fegato', '#8d3a34')); org(C.cistifellea, col('cistifellea', '#7fa83a'));
  tubo(C.tenue, 4.6, col('tenue', '#e59a86')); tubo(C.colon, 7, col('colon', '#a9717f'));
  if (!o.luce || L.bocca) Dot(g, ...p(C.bocca), 2.6 * S, col('bocca', '#c94a5c')); return p; }
const NOMIORG = {bocca: 'Bocca', esofago: 'Esofago', stomaco: 'Stomaco', duodeno: 'Duodeno', tenue: 'Digiuno e ileo', colon: 'Colon', fegato: 'Fegato', cistifellea: 'Cistifellea', pancreas: 'Pancreas', cervello: 'Encefalo'};

// Copertina: il corpo, il cibo che scende e il segnale del vago che arriva prima
function copertina(cv, ep, attiva) {
  let t0 = performance.now() - 2500, fase = '';
  const fasi = [[0, 'Lo vedi', 'Il cervello avvisa lo stomaco, prima del primo boccone.'], [5, 'Lo mandi giù', 'Dieci secondi di esofago, un\'onda alla volta.'], [8, 'Lo stomaco impasta', 'Acido, pepsina e tre onde al minuto.'], [13, 'L\'intestino assorbe', 'Pancreas e bile fanno il lavoro, trenta metri quadrati di parete assorbono.'], [20, 'Il colon recupera l\'acqua', 'E miliardi di batteri fanno il resto.']];
  function draw(now) {
    const w = cv.clientWidth, h = cv.clientHeight, k = Math.min(2, devicePixelRatio || 1); if (!w || !h) return; if (cv.width !== Math.round(w * k) || cv.height !== Math.round(h * k)) { cv.width = Math.round(w * k); cv.height = Math.round(h * k); }
    const g = cv.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); g._pr = [];
    const t = still ? 11 : (now - t0) / 1000 % 25, G = g.createRadialGradient(w * .68, h * .4, 0, w * .68, h * .4, Math.max(w, h) * .8); G.addColorStop(0, '#a13a3c'); G.addColorStop(.45, '#5c1c26'); G.addColorStop(1, '#1b0d11'); g.fillStyle = G; g.fillRect(0, 0, w, h);
    const st = w < 760, S = st ? Math.min(h * .62 / 160, w / 100) : h * .97 / 176, x0 = st ? w / 2 - 50 * S : w * .69 - 50 * S, y0 = st ? 96 : h * .02, p = Corpo(g, x0, y0, S);
    // segnale nervoso
    const V = CORPO.vago.map(p); Ln(g, V, conA(K.nervo, .55), 2); if (t < 9) { Luce(g, ...p([50, 12]), 16 * S, K.nervo, .35 + .2 * Math.sin(now / 160)); Corre(g, V, now / 1000, K.nervo, 4, .6, 1.1 * S); }
    if (t > 1 && t < 13) Luce(g, ...p([63, 90]), 17 * S, K.ac, .32 + .12 * Math.sin(now / 300));
    if (t > 12 && t < 19) { Luce(g, ...p([45, 108]), 12 * S, K.bile, .5); }
    // cibo
    const u = t < 5 ? 0 : t < 8 ? (t - 5) / 3 * .135 : t < 13 ? .135 + (t - 8) / 5 * .1 : t < 20 ? .235 + (t - 13) / 7 * .43 : .665 + (t - 20) / 5 * .33;
    if (t > 4.6) for (let i = 0; i < 5; i++) { const q = p(lungo(CORPO.cibo, clamp(u - i * .012, 0, 1))); Dot(g, q[0], q[1], (2.1 - i * .25) * S, i ? '#e8b878' : '#ffe2b0'); }
    const f = fasi.filter(x => x[0] <= t).pop(); if (f[1] !== fase) { fase = f[1]; ep.innerHTML = `<b>${f[1]}</b><span>${f[2]}</span>`; }
  }
  cv.onclick = () => { const t = (performance.now() - t0) / 1000 % 25, n = fasi.find(f => f[0] > t) || fasi[0]; t0 = performance.now() - (n[0] + .05) * 1000; draw(performance.now()); };
  new ResizeObserver(() => draw(performance.now())).observe(cv);
  (function gira(n) { requestAnimationFrame(gira); if (attiva() && !document.hidden && !still) draw(n || 0); })(performance.now());
}
