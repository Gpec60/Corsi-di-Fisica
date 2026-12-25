// Attrezzi di disegno del corso e copertina: due linee di montaggio a confronto
'use strict';
// colori con un significato fisso in tutto il corso: a = pezzi, b = flusso, ac = tempo e ritmo, no = spreco e difetto, si = valore
Object.assign(K, {a: '#ff9f43', b: '#5cc8ff', ac: '#ffd23f', no: '#ff6b5e', si: '#6fdca0', leg: '#c98b52'});
const conA = (c, a) => { const n = parseInt(c.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };
const fondo = (g, w, h, c = '#10252d') => { const G = g.createLinearGradient(0, 0, 0, h); G.addColorStop(0, c); G.addColorStop(1, '#0a1216'); g.fillStyle = G; g.fillRect(0, 0, w, h); };
const Rq = (g, x, y, w, h, c, r = 4, bordo) => { g.beginPath(); g.roundRect(x, y, Math.max(0, w), Math.max(0, h), Math.min(r, Math.max(0, w) / 2, Math.max(0, h) / 2)); if (c) { g.fillStyle = c; g.fill(); } if (bordo) { g.strokeStyle = bordo; g.lineWidth = 1.5; g.stroke(); } };
const Luce = (g, x, y, r, c, a = .8) => { const G = g.createRadialGradient(x, y, 0, x, y, r); G.addColorStop(0, conA(c, a)); G.addColorStop(1, conA(c, 0)); Dot(g, x, y, r, G); };
// etichetta su fondo scuro, sempre dentro la figura
const Eti = (g, s, x, y, c = K.ink, a = 'left', z = 14) => { g.font = z + 'px "Albert Sans",system-ui,sans-serif'; const W = g.canvas.clientWidth, n = Math.min(g.measureText(s).width, W - 16); let l = a === 'left' ? x : a === 'right' ? x - n : x - n / 2; l = clamp(l, 8, Math.max(8, W - n - 8)); Rq(g, l - 6, y - z, n + 12, z + 7, 'rgba(6,14,18,.82)', 4); T(g, s, l, y, c, 'left', z); };
// una cassa vista da tre quarti
const Cassa = (g, x, y, z, c = K.a) => { const q = z / 2, k = z * .28; Pol(g, [[x - q, y - q], [x - q + k, y - q - k], [x + q + k, y - q - k], [x + q, y - q]], '#ffffff'); Pol(g, [[x - q, y - q], [x - q + k, y - q - k], [x + q + k, y - q - k], [x + q, y - q]], conA(c, .72)); Pol(g, [[x + q, y - q], [x + q + k, y - q - k], [x + q + k, y + q - k], [x + q, y + q]], c); Pol(g, [[x + q, y - q], [x + q + k, y - q - k], [x + q + k, y + q - k], [x + q, y + q]], 'rgba(0,0,0,.42)'); g.fillStyle = c; g.fillRect(x - q, y - q, z, z); };
const Omino = (g, x, y, z, c = K.b, casco = K.ac) => { Rq(g, x - z * .28, y - z * .62, z * .56, z * .62, c, z * .16); Dot(g, x, y - z * .8, z * .2, '#f1c9a5'); g.beginPath(); g.arc(x, y - z * .84, z * .22, PI, 0); g.fillStyle = casco; g.fill(); };
const Macchina = (g, x, y, w, h, c, acceso) => { Rq(g, x - w / 2, y - h, w, h, '#27424d', 5, '#5d8290'); Rq(g, x - w * .32, y - h * .82, w * .64, h * .34, '#0a1216', 3); if (acceso) Rq(g, x - w * .32, y - h * .82, w * .64 * clamp(acceso, 0, 1), h * .34, conA(c, .85), 3); Dot(g, x + w * .36, y - h * .16, 3.5, acceso ? K.si : K.no); };
// numeri a caso ripetibili
const caso = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const gauss = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * PI * r());
// durate con media 1 e variabilità c (scarto diviso media), distribuzione gamma
const gamma = (r, c) => { if (c < .02) return 1; const k = 1 / c / c; let kk = k, f = 1; if (k < 1) { f = (1 - r()) ** (1 / k); kk = k + 1; } const d = kk - 1 / 3, e = 1 / Math.sqrt(9 * d); for (;;) { const x = gauss(r), v = (1 + e * x) ** 3; if (v > 0 && Math.log(1 - r()) < .5 * x * x + d - d * v + d * Math.log(v)) return d * v * f / k; } };
const minuti = m => m < 1 ? it(m * 60, 0) + ' s' : m < 120 ? it(m, 1) + ' min' : m < 60 * 24 ? it(m / 60, 1) + ' ore' : it(m / 1440, 1) + ' giorni';
// formula in parole: pezzi di testo e frazioni [sopra, sotto]; la voce legge la frase
const Fo = (voce, ...P) => `<div class="fo" data-voce="${voce}">${P.map(p => Array.isArray(p) ? `<span class="fr"><i>${p[0]}</i><i>${p[1]}</i></span>` : `<span>${p}</span>`).join('')}</div>`;

// N pezzi in lotti da B attraverso m postazioni, un'unità di tempo a pezzo. Dove sta il pezzo i al tempo t?
// torna [postazione, fase, avanzamento]: fase 0 = aspetta prima, 1 = in lavorazione, 2 = aspetta il resto del lotto, 3 = finito
const dove = (i, B, m, t) => { const b = Math.floor(i / B), k = i % B; for (let j = 0; j < m; j++) { const S = (j + b) * B, a = S + k; if (t < S) return [j, 0, 0]; if (t < a) return [j, 0, 0]; if (t < a + 1) return [j, 1, t - a]; if (t < S + B) return [j, 2, 0]; } return [m, 3, 0]; };

function copertina(cv, ep, attiva) {
  const N = 12, M = 4, LOTTI = [12, 6, 4]; let q = 0, t0 = performance.now(), ferma = 0;
  const NOMI = ['Taglio', 'Foratura', 'Montaggio', 'Imballo'];
  function linea(g, B, t, y, L, col, nome) {
    const [x0, dx, z] = L, X = j => x0 + dx * (j + .5), sotto = y + z * .9;
    // nastro
    Pol(g, [[x0 - dx * .25, sotto], [x0 + dx * M + dx * .5, sotto], [x0 + dx * M + dx * .5 + z * .5, sotto - z * .5], [x0 - dx * .25 + z * .5, sotto - z * .5]], '#1d3a45'); g.fillStyle = '#122730'; g.fillRect(x0 - dx * .25, sotto, dx * (M + .75), z * .45);
    for (let j = 0; j < M; j++) { let ac = 0; for (let i = 0; i < N; i++) { const d = dove(i, B, M, t); if (d[0] === j && d[1] === 1) ac = d[2] || .01; } Macchina(g, X(j), y - z * .5, z * 2.1, z * 2.5, col, ac); if (dx > 90) T(g, NOMI[j], X(j), sotto + z * .45 + 17, K.dim, 'center', 13); Omino(g, X(j) + z * 1.75, y + z * .1, z * 1.7, conA(col, 1)); if (ac) Luce(g, X(j), y - z * 1.9, z * 2.2, col, .28); }
    const conta = {}; let fin = 0;
    for (let i = 0; i < N; i++) { const [j, f, a] = dove(i, B, M, t); if (f === 3) { const c = fin % 4, r = Math.floor(fin / 4); fin++; Cassa(g, x0 + dx * M + dx * .12 + c * z * .78, sotto - z * .4 - r * z * .72, z * .66, K.si); continue; }
      if (f === 1) { Cassa(g, X(j) - z * .5 + a * z, sotto - z * .38, z * .7, col); continue; }
      const k = j + '-' + f, n = conta[k] = (conta[k] || 0) + 1, r = Math.floor((n - 1) / 3), c = (n - 1) % 3; Cassa(g, X(j) + (f ? z * 1.35 : -z * 2.1) + (c - 1) * z * .5 * (dx > z * 5 ? 1 : .6), sotto - z * .36 - r * z * .52, z * .48, col); }
    Eti(g, nome, x0 - dx * .2, y - z * 3.35, col, 'left', innerWidth < 640 ? 14 : 17); return fin;
  }
  const S3 = {};
  function scrivi(f1, f2) { if (ferma !== f1 * 100 + f2 + q * 1e4) { ferma = f1 * 100 + f2 + q * 1e4; ep.innerHTML = `<b>${f1} pronti contro ${f2}</b><span>Dietro, lotti da ${LOTTI[q]}. Davanti, un pezzo alla volta.</span>`; } }
  function draw(now) {
    const w = cv.clientWidth, h = cv.clientHeight, k = Math.min(2, devicePixelRatio || 1); if (!w || !h) return; if (cv.width !== Math.round(w * k) || cv.height !== Math.round(h * k)) { cv.width = Math.round(w * k); cv.height = Math.round(h * k); }
    const g = cv.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); const B = LOTTI[q], fine = (M + N / B - 1) * B, dur = fine + 5; let t = (now - t0) / 1000 * 2.2; if (t > dur) { t0 = now; t = 0; }
    if (still) t = 15;
    if (OFF) { const dt = Math.min(.05, (now - (draw.u || now)) / 1000); draw.u = now; const st = w < 700, R_ = OFF.confronto(g, w, h, S3, t, B, dt, {v: {y: st ? .62 : .42, x: .2, d: st ? 18 : 13.5, c: [0, st ? -1.6 : -.7, .4]}}); scrivi(...R_.fatti); return; }
    const G = g.createLinearGradient(0, 0, 0, h); G.addColorStop(0, '#0f3a4a'); G.addColorStop(.6, '#0b1f28'); G.addColorStop(1, '#0a1216'); g.fillStyle = G; g.fillRect(0, 0, w, h);
    // lucernari
    for (let i = 0; i < 7; i++) { const x = w * (i / 6), f = g.createLinearGradient(0, 0, 0, h * .5); f.addColorStop(0, 'rgba(255,210,63,.10)'); f.addColorStop(1, 'rgba(255,210,63,0)'); Pol(g, [[x - w * .03, 0], [x + w * .03, 0], [x + w * .1, h * .5], [x - w * .04, h * .5]], f); }
    const x0 = Math.max(16, w * .06), dx = (w - 2 * x0) / (M + .62), z = Math.min(dx / 4.4, h * .042), H = [h * .24, h * .5];
    const f1 = linea(g, B, t, H[0], [x0, dx, z], K.a, `A lotti di ${B}`), f2 = linea(g, 1, t, H[1], [x0, dx, z], K.b, 'Un pezzo alla volta');
    scrivi(f1, f2);
  }
  cv.onclick = () => { q = (q + 1) % LOTTI.length; t0 = performance.now(); draw(t0); };
  new ResizeObserver(() => draw(performance.now())).observe(cv);
  (function gira(n) { requestAnimationFrame(gira); if (attiva() && !document.hidden && !still) draw(n || 0); })(performance.now());
}
