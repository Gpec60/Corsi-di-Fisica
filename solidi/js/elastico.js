// Attrezzi di meccanica dei solidi: colori dello sforzo, frange in luce polarizzata, dischi carichi (soluzione esatta), elementi finiti su griglia, blocchi deformati, copertina
'use strict';
// ---------- colori. Tinta(v): v fra -1 (compressione, azzurro) e 1 (trazione, arancione). Caldo(v): v fra 0 e 1, per grandezze senza segno
const scala3 = L => { const C = L.map(rgb); return v => { const x = clamp(v, 0, 1) * (C.length - 1), i = Math.min(C.length - 2, Math.floor(x)), t = x - i; return `rgb(${[0, 1, 2].map(k => C[i][k] + (C[i + 1][k] - C[i][k]) * t | 0)})`; }; };
const Caldo = scala3(['#171440', '#4b2391', '#a5307f', '#ec6447', '#ffc060', '#fff4cf']), TINTE = scala3(['#8fe0ff', '#2f8fd6', '#1b3566', '#1d1c33', '#6b3013', '#e07a22', '#ffd08a']), Tinta = v => TINTE(.5 + .5 * clamp(v, -1, 1));
// una barra che spiega i colori
const Legenda = (g, x, y, w, f, a, b) => { for (let i = 0; i < 40; i++) { g.fillStyle = f(i / 39); g.fillRect(x + w * i / 40, y, w / 40 + 1, 8); } T(g, a, x, y + 23, K.dim, 'left', 12); T(g, b, x + w, y + 23, K.dim, 'right', 12); };
// frange in luce polarizzata: N è il ritardo in lunghezze d'onda del verde (550 nm). Buio a zero, poi bianco, giallo, rosso, blu, verde...
const FRA = N => [610, 540, 460].map(l => .5 - .5 * Math.cos(2 * PI * N * 550 / l) * Math.exp(-((N * .13) ** 2)));
const Frangia = N => `rgb(${FRA(N).map(v => 255 * v ** .8 | 0)})`;
const FRA_GL = 'vec3 fra(float N){return pow(.5-.5*cos(6.2832*N*550./vec3(610.,540.,460.))*exp(-N*N*.0169),vec3(.8));}';
// sforzo in un disco di raggio 1 e spessore 1 premuto da forze puntiformi radiali f negli angoli a (in equilibrio): somma dei campi di Flamant più una trazione uniforme
const disco = (x, y, L) => { let a = 0, b = 0, c = 0; for (const [q, f] of L) { const X = Math.cos(q), Y = Math.sin(q), u = x - X, v = y - Y, r = Math.max(4e-4, u * u + v * v), k = -2 * f / PI * -(X * u + Y * v) / r / r; a += k * u * u + f / 2 / PI; b += k * v * v + f / 2 / PI; c += k * u * v; } return [a, b, c]; };

// ---------- attrezzi per gli sforzi nel piano: s = [sxx, syy, sxy]
const princ2 = ([a, b, c]) => { const m = (a + b) / 2, r = Math.hypot((a - b) / 2, c); return [m + r, m - r, .5 * Math.atan2(2 * c, a - b)]; };
const mises2 = ([a, b, c]) => Math.sqrt(Math.max(0, a * a - a * b + b * b + 3 * c * c));
const mt = (M, n = '', f) => `<span class="tb">${n}${mat(M, f)}</span>`;
const grad = v => it(v, 0) + '°', pc = v => it(v, 1) + '%';
// tacchettine di un vincolo: segmento da a a b, terreno dalla parte n
const Terra = (g, x, y, X, Y, n = 1, c = K.dim) => { const l = Math.hypot(X - x, Y - y), k = Math.max(2, Math.round(l / 11)), u = (X - x) / l, v = (Y - y) / l; Ln(g, [[x, y], [X, Y]], c, 2.5); for (let i = 0; i <= k; i++) { const p = x + u * l * i / k, q = y + v * l * i / k; Ln(g, [[p, q], [p - v * 9 * n - u * 6, q + u * 9 * n - v * 6]], conA(rgbHex(c), .6), 1.3); } };
const rgbHex = c => c[0] === '#' ? c : '#bdb8cc';
// blocco 3D: un cubo di lato 2e trasformato da X(p) (p con coordinate in [-e, e]); colore col(p, faccia)
const Blocco = (X, col, n = 6, e = .7) => { const L = []; for (let i = 0; i < 3; i++) for (const k of [1, -1]) L.push(['s', (u, v) => { const p = [0, 0, 0]; p[i] = k * e; p[(i + 1) % 3] = (2 * u - 1) * e; p[(i + 2) % 3] = (2 * v - 1) * e * k; return X(p); }, n, n, (q, u, v) => col([i, k], u, v, q), (u, v) => [u * 4, v * 4]]); return L; };

// ---------- elementi finiti: griglia nx × ny di quadrati di lato 1, sforzo piano, E = 1 dove c'è materia. Il nodo (i,j) ha numero j*(nx+1)+i, y verso l'alto
class Fem {
  constructor(nx, ny, nu = .3) {
    Object.assign(this, {nx, ny, nu, N: (nx + 1) * (ny + 1)}); const n = 2 * this.N; this.U = new Float64Array(n); this.F = new Float64Array(n); this.fix = new Uint8Array(n); this.E = new Float64Array(nx * ny).fill(1);
    // rigidezza di un elemento, con quattro punti di Gauss
    const k = 1 / (1 - nu * nu), D = [[k, k * nu, 0], [k * nu, k, 0], [0, 0, 1 / 2 / (1 + nu)]], KE = this.KE = new Float64Array(64), q = .5 / Math.sqrt(3);
    for (const a of [.5 - q, .5 + q]) for (const b of [.5 - q, .5 + q]) { const B = this.B(a, b); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { let S = 0; for (let p = 0; p < 3; p++) for (let r = 0; r < 3; r++) S += B[p][i] * D[p][r] * B[r][j]; KE[8 * i + j] += S / 4; } }
    this.D = D; this.B0 = this.B(.5, .5); this.G = new Int32Array(8 * nx * ny); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const e = j * nx + i, a = j * (nx + 1) + i, L = [a, a + 1, a + nx + 2, a + nx + 1]; for (let m = 0; m < 4; m++) { this.G[8 * e + 2 * m] = 2 * L[m]; this.G[8 * e + 2 * m + 1] = 2 * L[m] + 1; } }
    for (const x of ['r', 'z', 'p', 'q', 'M']) this[x] = new Float64Array(n);
  }
  n(i, j) { return j * (this.nx + 1) + i; }
  // derivate delle funzioni di forma nel punto (a,b) del quadrato unitario: deformazioni = B · spostamenti
  B(a, b) { const X = [b - 1, 1 - b, b, -b], Y = [a - 1, -a, a, 1 - a], R = [[], [], []]; for (let m = 0; m < 4; m++) { R[0].push(X[m], 0); R[1].push(0, Y[m]); R[2].push(Y[m], X[m]); } return R; }
  blocca(i, j, x = 1, y = 1) { const k = 2 * this.n(i, j); if (x) this.fix[k] = 1; if (y) this.fix[k + 1] = 1; }
  per(u, o) { const {G, KE, E, fix} = this, m = E.length; o.fill(0); for (let e = 0; e < m; e++) { const k = E[e]; if (k === 0) continue; const b = 8 * e; for (let i = 0; i < 8; i++) { let S = 0; for (let j = 0; j < 8; j++) S += KE[8 * i + j] * u[G[b + j]]; o[G[b + i]] += k * S; } } for (let i = 0; i < o.length; i++) if (fix[i]) o[i] = 0; }
  // gradiente coniugato, partendo dalla soluzione precedente
  risolvi(max = 400, tol = 1e-5) {
    const {U, F, fix, r, z, p, q, M, G, KE, E} = this, n = U.length; M.fill(0); for (let e = 0; e < E.length; e++) for (let i = 0; i < 8; i++) M[G[8 * e + i]] += E[e] * KE[9 * i];
    for (let i = 0; i < n; i++) if (fix[i]) U[i] = 0; this.per(U, q); let ff = 0, rz = 0; for (let i = 0; i < n; i++) { r[i] = fix[i] || !M[i] ? 0 : F[i] - q[i]; if (!fix[i]) ff += F[i] * F[i]; z[i] = M[i] ? r[i] / M[i] : 0; p[i] = z[i]; rz += r[i] * z[i]; }
    let k = 0; for (; k < max; k++) { let rr = 0; for (let i = 0; i < n; i++) rr += r[i] * r[i]; if (rr <= tol * tol * ff) break; this.per(p, q); let pq = 0; for (let i = 0; i < n; i++) pq += p[i] * q[i]; if (!(pq > 0)) break; const a = rz / pq; let nz = 0; for (let i = 0; i < n; i++) { U[i] += a * p[i]; r[i] -= a * q[i]; z[i] = M[i] ? r[i] / M[i] : 0; nz += r[i] * z[i]; } const b = nz / rz; rz = nz; for (let i = 0; i < n; i++) p[i] = z[i] + b * p[i]; } return k;
  }
  // sforzo al centro dell'elemento e (per E = 1: si moltiplica per la rigidezza dell'elemento)
  sforzo(e, k = this.E[e]) { const d = [0, 0, 0]; for (let p = 0; p < 3; p++) for (let j = 0; j < 8; j++) d[p] += this.B0[p][j] * this.U[this.G[8 * e + j]]; const D = this.D; return [k * (D[0][0] * d[0] + D[0][1] * d[1]), k * (D[1][0] * d[0] + D[1][1] * d[1]), k * D[2][2] * d[2]]; }
  energia(e) { let S = 0; const {G, KE, U} = this; for (let i = 0; i < 8; i++) { let a = 0; for (let j = 0; j < 8; j++) a += KE[8 * i + j] * U[G[8 * e + j]]; S += a * U[G[8 * e + i]]; } return S; }
  // disegna: P(x,y) porta la griglia sullo schermo, k amplifica gli spostamenti, col(e) dà il colore o null
  disegna(g, P, k, col, bordo) { const {nx, ny, U} = this; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const e = j * nx + i, c = col(e); if (!c) continue; const Q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b]) => { const m = 2 * this.n(a, b); return P(a + k * U[m], b + k * U[m + 1]); }); g.beginPath(); Q.forEach((p, m) => m ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = bordo || c; g.lineWidth = bordo ? .7 : .9; g.stroke(); } }
}

// ---------- dischi in luce polarizzata sulla scheda grafica: ogni disco ha centro, raggio e fino a otto forze [angolo, forza]
const DISCHI = {
  prepara() {
    const gl = GL.gl; this.p = GL.prog(`in vec4 c,f0,f1,f2,f3;uniform vec4 r;out vec2 u;flat out vec4 a,b,d,e;flat out float R,l;void main(){vec2 q=vec2(gl_VertexID%2,gl_VertexID/2)*2.-1.;u=q*1.04;a=f0;b=f1;d=f2;e=f3;R=c.z;l=c.w;vec2 p=c.xy+u*c.z;gl_Position=vec4(p.x*r.x+r.z,p.y*r.y+r.w,0.,1.);}`,
    `precision highp float;in vec2 u;flat in vec4 a,b,d,e;flat in float R,l;uniform float k,px;out vec4 o;vec3 S;float P;${FRA_GL}
     void una(vec2 q){if(q.y<=0.)return;vec2 A=vec2(cos(q.x),sin(q.x)),v=u-A;float r=max(dot(v,v),.003);float s=2.*q.y/3.14159*dot(A,v)/(r*r);S+=vec3(s*v.x*v.x,s*v.y*v.y,s*v.x*v.y);}
     void main(){float m=length(u);S=vec3(0.);una(a.xy);una(a.zw);una(b.xy);una(b.zw);una(d.xy);una(d.zw);una(e.xy);una(e.zw);float N=k*length(vec2(S.x-S.y,2.*S.z));vec3 c=fra(N);
     float t=smoothstep(1.,1.-2.5/(R*px),m),z=sqrt(max(0.,1.-m*m));float bordo=smoothstep(.90,1.,m);c=c*(.62+.26*z)+vec3(.035,.04,.075)+bordo*vec3(.10,.13,.24)*(.6+.4*u.y)+l*.10;float sp=pow(max(0.,dot(normalize(vec3(u,z+.25)),normalize(vec3(-.45,.6,.7)))),60.);c+=sp*.16;o=vec4(c*t,t);}`); this.b = gl.createBuffer();
  },
  // D: Float32Array con 20 numeri per disco; r = [scalaX, scalaY, spostaX, spostaY] in coordinate della scheda
  disegna(g, riq, D, n, r, k, q = 1.5, Z = 1) {
    if (!this.p) this.prepara(); const gl = GL.gl, W = Math.round(riq[2] * q), H = Math.round(riq[3] * q); GL.misura(W, H); gl.bindVertexArray(null); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.disable(gl.SCISSOR_TEST); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(this.p);
    gl.uniform4f(GL.U(this.p, 'r'), ...r); gl.uniform1f(GL.U(this.p, 'k'), k); gl.uniform1f(GL.U(this.p, 'px'), Z * q); gl.bindBuffer(gl.ARRAY_BUFFER, this.b); gl.bufferData(gl.ARRAY_BUFFER, D, gl.DYNAMIC_DRAW);
    const A = ['c', 'f0', 'f1', 'f2', 'f3'].map(x => gl.getAttribLocation(this.p, x)); A.forEach((a, i) => { gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 4, gl.FLOAT, false, 80, 16 * i); gl.vertexAttribDivisor(a, 1); }); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); A.forEach(a => { gl.vertexAttribDivisor(a, 0); gl.disableVertexAttribArray(a); }); gl.disable(gl.BLEND); GL.copia(g, riq, W, H);
  }
};

// ---------- un mucchio di dischi che si spingono: forza proporzionale alla compenetrazione, senza attrito
const Mucchio = (n, a, b, seme = 5) => {
  const r = dado(seme), M = {a, b, n, X: new Float64Array(n), Y: new Float64Array(n), VX: new Float64Array(n), VY: new Float64Array(n), R: new Float64Array(n), D: new Float32Array(20 * n), dito: null, k: 900}, R0 = Math.sqrt(4 * a * b * .852 / PI / n / 1.03);
  for (let i = 0; i < n; i++) { M.R[i] = R0 * (.8 + .4 * r()); M.X[i] = (2 * r() - 1) * a * .95; M.Y[i] = (2 * r() - 1) * b * .95; }
  M.passo = (dt, A, B, attrito = 5) => { const {X, Y, VX, VY, R, D, k} = M; const C = M.C || (M.C = new Uint8Array(n)); C.fill(0); D.fill(0); const FX = M.FX || (M.FX = new Float64Array(n)), FY = M.FY || (M.FY = new Float64Array(n)); FX.fill(0); FY.fill(0);
    const add = (i, q, f) => { if (C[i] < 8) { const o = 20 * i + 4 + 2 * C[i]++; D[o] = q; D[o + 1] = f / R[i]; } };
    for (let i = 0; i < n; i++) { for (let j = i + 1; j < n; j++) { const x = X[j] - X[i], y = Y[j] - Y[i], s = R[i] + R[j], q = x * x + y * y; if (q >= s * s) continue; const d = Math.sqrt(q) || 1e-6, f = k * (s - d), u = x / d, v = y / d, c = 6 * ((VX[j] - VX[i]) * u + (VY[j] - VY[i]) * v), F = f - c; FX[i] -= F * u; FY[i] -= F * v; FX[j] += F * u; FY[j] += F * v; const w = Math.atan2(y, x); add(i, w, f); add(j, w + PI, f); }
      for (const [d, u, v, w] of [[A - X[i], 1, 0, 0], [A + X[i], -1, 0, PI], [B - Y[i], 0, 1, PI / 2], [B + Y[i], 0, -1, -PI / 2]]) if (d < R[i]) { const f = 2 * k * (R[i] - d); FX[i] -= f * u; FY[i] -= f * v; add(i, w, f); }
      if (M.dito) { const x = X[i] - M.dito[0], y = Y[i] - M.dito[1], s = R[i] + M.dito[2], q = Math.hypot(x, y) || 1e-6; if (q < s) { const f = k * .8 * (s - q); FX[i] += f * x / q; FY[i] += f * y / q; add(i, Math.atan2(-y, -x), f); } } }
    for (let i = 0; i < n; i++) { VX[i] = (VX[i] + dt * FX[i] / R[i] ** 2 * R0 * R0) * Math.exp(-attrito * dt); VY[i] = (VY[i] + dt * FY[i] / R[i] ** 2 * R0 * R0) * Math.exp(-attrito * dt); const v = Math.hypot(VX[i], VY[i]); if (v > 4) { VX[i] *= 4 / v; VY[i] *= 4 / v; } X[i] += dt * VX[i]; Y[i] += dt * VY[i]; D[20 * i] = X[i]; D[20 * i + 1] = Y[i]; D[20 * i + 2] = R[i]; } };
  M.assesta = (N = 900) => { const k = M.k; for (let i = 0; i < N; i++) { M.k = k * (.15 + .85 * i / N); M.passo(.008, a, b, 6); } M.k = k; }; M.R0 = R0; return M;
};
// senza scheda grafica: cerchi e segmenti spessi quanto la forza
const catene = (g, M, P, Z, k) => { for (let i = 0; i < M.n; i++) { const o = 20 * i, p = P(M.D[o], M.D[o + 1]), r = M.D[o + 2] * Z; let S = 0; for (let j = 0; j < 8; j++) S += M.D[o + 5 + 2 * j]; Dot(g, ...p, r, Frangia(k * S * .35)); for (let j = 0; j < 8; j++) { const f = M.D[o + 5 + 2 * j], q = M.D[o + 4 + 2 * j]; if (f > 0) Ln(g, [p, [p[0] + r * Math.cos(q), p[1] - r * Math.sin(q)]], '#fff', Math.min(6, 1 + f * k * 3)); } } };

// ---------- copertina: dischi trasparenti compressi, visti fra due filtri polarizzatori
function copertina(cv, scr, attiva) {
  const S = {T: 0, k: 0, giu: null, prima: 0, luce: 0}, MODI = [
    ['Schiacciati da ogni lato', 'la forza sceglie poche strade, e lascia al buio molti dischi', t => [1 - .020 * t, 1 - .020 * t]],
    ['Schiacciati dall\'alto', 'le catene di forza si mettono in verticale', t => [1 + .012 * t, 1 - .045 * t]],
    ['Schiacciati dai fianchi', 'le stesse catene si girano di novanta gradi', t => [1 - .045 * t, 1 + .012 * t]]], DUR = 9; let M = null, asp = 0, e = [1, 1];
  const prepara = (w, h) => { const q = w / h; if (M && Math.abs(q - asp) < .02) return; asp = q; const n = w < 760 ? 80 : 170; M = Mucchio(n, q, 1, 11); M.assesta(1100); e = [1, 1]; };
  function mondo(dt) { if (!M) return; S.T += dt; if (S.T > DUR) { S.T = 0; S.k = (S.k + 1) % MODI.length; } const t = Math.sin(PI * clamp(S.T / DUR, 0, 1)) ** .8, m = MODI[S.k][2](t); e = e.map((v, i) => v + (m[i] - v) * Math.min(1, dt * 2)); const N = 5; for (let i = 0; i < N; i++) M.passo(dt / N, M.a * e[0], M.b * e[1], 7); }
  function disegna() {
    const w = cv.clientWidth, h = cv.clientHeight, z = Math.min(1.5, devicePixelRatio || 1); if (!w || !h) return; prepara(w, h); if (cv.width !== Math.round(w * z)) cv.width = Math.round(w * z); if (cv.height !== Math.round(h * z)) cv.height = Math.round(h * z);
    const g = cv.getContext('2d'); g.setTransform(z, 0, 0, z, 0, 0); const G = g.createRadialGradient(w * .6, h * .4, 0, w * .6, h * .4, Math.max(w, h) * .75); G.addColorStop(0, '#0d1126'); G.addColorStop(1, '#020206'); g.fillStyle = G; g.fillRect(0, 0, w, h); const Z = h / 2 * 1.03;
    if (GL.ok) { DISCHI.disegna(g, [0, 0, w, h], M.D, M.n, [2 * Z / w, 2 * Z / h, 0, 0], .0125, Math.min(z, 1.5), Z); SC.alone(g, w, h, .3); } else catene(g, M, (x, y) => [w / 2 + x * Z, h / 2 - y * Z], Z, .012);
    if (M.dito) { g.beginPath(); g.arc(w / 2 + M.dito[0] * Z, h / 2 - M.dito[1] * Z, M.dito[2] * Z, 0, 7); g.fillStyle = '#ffffff22'; g.fill(); g.strokeStyle = '#ffffffaa'; g.lineWidth = 1.5; g.stroke(); }
    const b = M.dito ? 'd' : S.k; if (scr.n !== b) { scr.n = b; scr.innerHTML = b === 'd' ? '<b>Il tuo dito</b><span>la spinta corre lontano, da un disco all\'altro</span>' : `<b>${MODI[S.k][0]}</b><span>${MODI[S.k][1]}</span>`; } S.M = M;
  }
  cv.style.touchAction = 'pan-y'; cv.style.cursor = 'pointer'; const dove = ev => { const r = cv.getBoundingClientRect(), Z = r.height / 2 * 1.03; if (M) M.dito = [(ev.clientX - r.left - r.width / 2) / Z, (r.height / 2 - ev.clientY + r.top) / Z, .11]; };
  cv.onpointerdown = ev => { S.giu = 1; dove(ev); }; cv.onpointermove = ev => S.giu && dove(ev); cv.onpointerup = cv.onpointercancel = cv.onpointerleave = () => { S.giu = null; if (M) M.dito = null; };
  let fatta = false; (function anima(t) { requestAnimationFrame(anima); const dt = clamp((t - S.prima) / 1e3, 0, .034); S.prima = t; if (document.hidden || !attiva() || (still && fatta && !S.giu)) return; if (!still || S.giu) mondo(dt); fatta = true; disegna(); })(performance.now());
  new ResizeObserver(() => attiva() && disegna()).observe(cv); cv._S = S; S.mondo = mondo; S.disegna = disegna;
}
