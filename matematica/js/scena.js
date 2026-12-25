// Luce e tre dimensioni: colori, macchina fotografica, fili e comete luminosi (WebGL2 con alone), solidi, fibrazione di Hopf, copertina, collegamenti agli altri corsi
'use strict';
// colori con un significato fisso in tutto il corso: a = primo vettore, b = secondo vettore, ac = risultato, ver = covettori
Object.assign(K, {a: '#ffb052', b: '#59cdff', ver: '#7fe3a8', viola: '#c79bff', rosa: '#ff7fb0', hot: '#ff7d6b', ac: '#ffe08a'});
const rgb = c => c.length === 4 ? [1, 2, 3].map(i => parseInt(c[i] + c[i], 16)) : [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), conA = (c, a) => { const [r, g, b] = rgb(c); return `rgba(${r},${g},${b},${clamp(a, 0, 1)})`; };
// un punto che emana luce
const Luce = (g, x, y, r, c, a = 1) => { if (r <= 0 || a <= 0) return; const G = g.createRadialGradient(x, y, 0, x, y, r); G.addColorStop(0, conA(c, a)); G.addColorStop(.25, conA(c, a * .45)); G.addColorStop(1, conA(c, 0)); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = G; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); };
// una linea che emana luce: tre passate, dalla più larga alla più stretta
const Scia = (g, P, c, w = 2, a = 1) => { if (P.length < 2) return; g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; Ln(g, P, conA(c, .10 * a), w * 6); Ln(g, P, conA(c, .28 * a), w * 2.6); Ln(g, P, conA(c, .95 * a), w); g.restore(); };
// una scia che si spegne verso la coda, a tratti
const Coda = (g, P, c, w = 2, k = 10) => { const n = P.length; for (let i = 0; i < k; i++) { const a = Math.floor(n * i / k), b = Math.min(n, Math.floor(n * (i + 1) / k) + 1); if (b - a > 1) Scia(g, P.slice(a, b), c, w * (.5 + .5 * i / k), ((i + 1) / k) ** 1.6); } };
// scritta su un fondino scuro, leggibile sopra le immagini
const Eti = (g, s, x, y, c = K.ink, a = 'left', z = 14) => { g.font = z + 'px "Albert Sans",system-ui,sans-serif'; const l = Math.min(g.measureText(s).width, g.canvas.clientWidth - 20), X = clamp(a === 'left' ? x : a === 'right' ? x - l : x - l / 2, 8, Math.max(8, g.canvas.clientWidth - l - 8)); g.fillStyle = 'rgba(5,5,12,.74)'; g.beginPath(); g.roundRect ? g.roundRect(X - 7, y - z - 2, l + 14, z + 10, 5) : g.rect(X - 7, y - z - 2, l + 14, z + 10); g.fill(); T(g, s, X, y, c, 'left', z); };
// numeri a caso ripetibili
const dado = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const gaussDi = r => () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * PI * r());

// ---------- la macchina fotografica: il piano x,y è orizzontale, z va in su. Restituisce p => [x sullo schermo, y, profondità]
const Camera = ([x, y, w, h], {ang = .6, inc = .5, d = 3.4, f = 1.7, su = 0, lato = 0} = {}) => {
  const A = Math.cos(ang), B = Math.sin(ang), C = Math.cos(inc), S = Math.sin(inc), m = Math.min(w, h * 1.7) / 2;
  const P = p => { const u = A * p[0] + B * p[1], v = -B * p[0] + A * p[1], D = d + v * C - p[2] * S; return [x + w / 2 + lato * w / 2 + m * f * u / D, y + h / 2 - m * f * (p[2] * C + v * S) / D - su * h, D]; };
  P.q = {A, B, C, S, d, f, kx: m * 2 / w, ky: m * 2 / h, su: su * 2, lato}; return P;
};
// girare con il dito: angolo e inclinazione stanno nello stato
const gira = (s, x, y, f) => { if (f === 0) { s._x = x; s._y = y; return false; } s.ang += (x - s._x) * .008; s.inc = clamp(s.inc + (y - s._y) * .006, -1.45, 1.45); s._x = x; s._y = y; return true; };

// ---------- scheda grafica: un solo contesto nascosto; si disegna in luce «vera» (oltre il bianco), poi si aggiunge l'alone e si copia nella figura
const GL = (() => {
  const c = document.createElement('canvas'), gl = c.getContext('webgl2', {antialias: false, preserveDrawingBuffer: true, premultipliedAlpha: true}); if (!gl) return {ok: false};
  const largo = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
  const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, '#version 300 es\n' + s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); p.u = {}; return p; };
  const U = (p, k) => p.u[k] === undefined ? p.u[k] = gl.getUniformLocation(p, k) : p.u[k];
  const tela = (w, h) => { const t = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, largo ? gl.RGBA16F : gl.RGBA8, w, h, 0, gl.RGBA, largo ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return {t, f, w, h}; };
  const T_ = new Map(), tele = (w, h) => { const k = w + 'x' + h; let v = T_.get(k); if (!v) { if (T_.size > 5) { const [k0, x] = T_.entries().next().value; x.forEach(q => { gl.deleteTexture(q.t); gl.deleteFramebuffer(q.f); }); T_.delete(k0); } const a = Math.max(1, w >> 2), b = Math.max(1, h >> 2); v = [tela(w, h), tela(a, b), tela(a, b), tela(Math.max(1, a >> 2), Math.max(1, b >> 2)), tela(Math.max(1, a >> 2), Math.max(1, b >> 2))]; T_.set(k, v); } return v; };
  const O = {ok: true, gl, c, prog, U, tele, vuoto: gl.createVertexArray(), misura(w, h) { if (c.width < w || c.height < h) { c.width = Math.max(c.width, w); c.height = Math.max(c.height, h); } }};
  // copia nella figura la parte disegnata (l'origine della scheda grafica è in basso)
  O.copia = (g, r, w, h) => g.drawImage(c, 0, c.height - h, w, h, ...r);
  c.addEventListener('webglcontextlost', () => { O.ok = false; }); return O;
})();
const PIENO = 'out vec2 u;void main(){vec2 p=vec2(gl_VertexID%2,gl_VertexID/2)*2.;u=p;gl_Position=vec4(p*2.-1.,0.,1.);}';
const RAGGI = {
  B: new Map(),
  prepara() {
    const gl = GL.gl;
    // ogni istanza è un segmento da a a b; quattro vertici ne fanno una striscia larga w pixel
    this.p = GL.prog(`in vec4 a,b;uniform vec4 r,k,e;uniform vec2 px;uniform float w,da,quanti,cometa,coda;uniform vec3 c0,c1,c2;uniform float luce;out float s,l,v,q;flat out vec3 col;
      vec3 P(vec3 p){float u=r.x*p.x+r.y*p.y,z=-r.y*p.x+r.x*p.y;float D=e.x+z*r.z-p.z*r.w;return vec3(vec2(e.y*u*k.x,e.y*(p.z*r.z+z*r.w)*k.y)/D+e.wz,D);}
      void main(){vec3 A=P(a.xyz),B=P(b.xyz);float t=float(gl_VertexID/2),o=float(gl_VertexID%2)*2.-1.;vec2 d=(B.xy-A.xy)*px;float n=length(d);d=n>1e-4?d/n:vec2(1.,0.);vec2 N=vec2(-d.y,d.x);vec3 X=t<.5?A:B;float W=max(w*e.x/X.z,1.2);
      float x=cometa>.5?(t<.5?-W*.5:W*.5):0.;gl_Position=X.z<.05?vec4(3.,3.,0.,1.):vec4(X.xy+(N*o*W+d*x)/px,0.,1.);s=o;l=t;float V=clamp(a.w,0.,1.);
      float i=(da+float(gl_InstanceID)+t-coda)/quanti;v=cometa>.5?1.:clamp(i,0.,1.);q=w*e.x/X.z/W;float m=pow(e.x/X.z,1.6);col=(V<.5?mix(c0,c1,V*2.):mix(c1,c2,V*2.-1.))*luce*m;if(a.w>1.5)col=vec3(2.6,2.4,2.1)*luce*m*2.2;}`,
    `precision highp float;in float s,l,v,q;flat in vec3 col;uniform float cometa,sfuma;out vec4 o;void main(){float f=exp(-3.2*s*s)-.04;if(f<=0.)discard;if(cometa>.5)f*=l*l;else f*=mix(1.,v*v,sfuma);o=vec4(col*f*min(1.,q),1.);}`);
    this.f = GL.prog(PIENO, `precision highp float;in vec2 u;uniform sampler2D t;uniform vec2 d;out vec4 o;void main(){vec3 c=texture(t,u).rgb*.227;vec2 a=d*1.385,b=d*3.231;c+=(texture(t,u+a).rgb+texture(t,u-a).rgb)*.316+(texture(t,u+b).rgb+texture(t,u-b).rgb)*.0703;o=vec4(c,1.);}`);
    this.m = GL.prog(PIENO, `precision highp float;in vec2 u;uniform sampler2D t,b1,b2;uniform float al,ex;out vec4 o;void main(){vec3 c=texture(t,u).rgb+al*(texture(b1,u).rgb*.75+texture(b2,u).rgb*.6);c=1.-exp(-c*ex);o=vec4(c,max(c.r,max(c.g,c.b)));}`);
    this.din = gl.createBuffer();
  },
  // L: elenco di {P: Float32Array [x,y,z,valore]..., n, k: nome se non cambia mai, cometa: se vero P contiene coppie coda-testa, w, c: [tre colori], luce, da, a, sfuma, coda}
  scena(g, r, cam, L, {q = 1.5, alone = 1, ex = 1.1} = {}) {
    if (!GL.ok) return this.piano(g, r, cam, L); const gl = GL.gl, W = Math.round(r[2] * q), H = Math.round(r[3] * q); if (W < 8 || H < 8) return; if (!this.p) this.prepara();
    const V = GL.tele(W, H), U = k => GL.U(this.p, k), c = cam.q, col = x => rgb(x).map(v => (v / 255) ** 1.7); gl.bindVertexArray(null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, V[0].f); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.useProgram(this.p);
    gl.uniform4f(U('r'), c.A, c.B, c.C, c.S); gl.uniform4f(U('k'), c.kx, c.ky, 0, 0); gl.uniform4f(U('e'), c.d, c.f, c.su, c.lato); gl.uniform2f(U('px'), W / 2, H / 2);
    const la = gl.getAttribLocation(this.p, 'a'), lb = gl.getAttribLocation(this.p, 'b'); gl.enableVertexAttribArray(la); gl.enableVertexAttribArray(lb); gl.vertexAttribDivisor(la, 1); gl.vertexAttribDivisor(lb, 1);
    for (const o of L) {
      let b = this.din; if (o.k) { b = this.B.get(o.k); if (!b) { this.B.set(o.k, b = gl.createBuffer()); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, o.P, gl.STATIC_DRAW); } }
      gl.bindBuffer(gl.ARRAY_BUFFER, b); if (!o.k) gl.bufferData(gl.ARRAY_BUFFER, o.P, gl.DYNAMIC_DRAW);
      const st = o.cometa ? 32 : 16, da = Math.max(0, Math.floor(o.da || 0)), a = Math.min(o.n, Math.floor(o.a === undefined ? o.n : o.a)), n = a - da - (o.cometa ? 0 : 1); if (n < 1) continue;
      gl.vertexAttribPointer(la, 4, gl.FLOAT, false, st, da * st); gl.vertexAttribPointer(lb, 4, gl.FLOAT, false, st, da * st + 16);
      gl.uniform1f(U('w'), (o.w || 2) * q); gl.uniform1f(U('da'), da); gl.uniform1f(U('coda'), o.coda === undefined ? da : o.coda); gl.uniform1f(U('quanti'), Math.max(1, a - (o.coda === undefined ? da : o.coda))); gl.uniform1f(U('cometa'), o.cometa ? 1 : 0); gl.uniform1f(U('sfuma'), o.sfuma || 0); gl.uniform1f(U('luce'), o.luce || 1);
      o.c.forEach((x, i) => gl.uniform3f(U('c' + i), ...col(x))); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
    }
    gl.vertexAttribDivisor(la, 0); gl.vertexAttribDivisor(lb, 0); gl.disable(gl.BLEND); gl.bindVertexArray(GL.vuoto);
    const pas = (da, a, x, y) => { gl.bindFramebuffer(gl.FRAMEBUFFER, a.f); gl.viewport(0, 0, a.w, a.h); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, da.t); gl.uniform2f(GL.U(this.f, 'd'), x / a.w, y / a.h); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    gl.useProgram(this.f); if (alone) { pas(V[0], V[1], .6, 0); pas(V[1], V[2], 0, 1); pas(V[2], V[1], 1.4, 0); pas(V[1], V[2], 0, 1.4); pas(V[2], V[3], .6, 0); pas(V[3], V[4], 0, 1); pas(V[4], V[3], 1.6, 0); pas(V[3], V[4], 0, 1.6); }
    GL.misura(W, H); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.useProgram(this.m); [V[0], V[2], V[4]].forEach((v, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, v.t); gl.uniform1i(GL.U(this.m, ['t', 'b1', 'b2'][i]), i); }); gl.uniform1f(GL.U(this.m, 'al'), alone); gl.uniform1f(GL.U(this.m, 'ex'), ex); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null);
    GL.copia(g, r, W, H);
  },
  // senza scheda grafica: linee e punti semplici
  piano(g, r, cam, L) { g.save(); g.globalCompositeOperation = 'lighter'; for (const o of L) { const st = o.cometa ? 8 : 4, da = Math.floor(o.da || 0), a = Math.min(o.n, Math.floor(o.a === undefined ? o.n : o.a)); if (o.cometa) { const k = Math.max(1, Math.floor((a - da) / 2500)); g.fillStyle = conA(o.c[1], .7); for (let i = da; i < a; i += k) { const p = cam([o.P[i * st + 4], o.P[i * st + 5], o.P[i * st + 6]]); g.fillRect(p[0], p[1], 1.6, 1.6); } } else { const P = [], k = Math.max(1, Math.floor((a - da) / 5000)); for (let i = da; i < a; i += k) P.push(cam([o.P[i * 4], o.P[i * 4 + 1], o.P[i * 4 + 2]])); Ln(g, P, conA(o.c[1], .6), 1.2); } } g.restore(); }
};

// un programma che riempie un rettangolo della figura
const quadro = (g, r, p, U = {}, q = 1.5) => { const gl = GL.gl, W = Math.max(2, Math.round(r[2] * q)), H = Math.max(2, Math.round(r[3] * q)); GL.misura(W, H); gl.bindVertexArray(GL.vuoto); gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.useProgram(p); for (const k in U) { const v = U[k], l = GL.U(p, k); if (typeof v === 'number') gl.uniform1f(l, v); else if (v.v2) gl.uniform2fv(l, v.v2); else if (v.v4) gl.uniform4fv(l, v.v4); else gl['uniform' + v.length + 'f'](l, ...v); } gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null); GL.copia(g, r, W, H); };

// ---------- attrezzi di algebra: vettori e matrici (righe)
const som = (a, b, k = 1) => a.map((v, i) => v + k * b[i]), sca = (a, b) => a.reduce((S, v, i) => S + v * b[i], 0), per = (a, k) => a.map(v => v * k), nor = a => Math.sqrt(sca(a, a)), uni = a => per(a, 1 / (nor(a) || 1)), vet = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const app = (M, v) => M.map(r => sca(r, v)), tra = M => M[0].map((_, j) => M.map(r => r[j])), mul = (A, B) => { const t = tra(B); return A.map(r => t.map(c => sca(r, c))); };
const det2 = M => M[0][0] * M[1][1] - M[0][1] * M[1][0], inv2 = M => { const d = det2(M); return [[M[1][1] / d, -M[0][1] / d], [-M[1][0] / d, M[0][0] / d]]; }, det3 = M => sca(M[0], vet(M[1], M[2]));
// rotazione di angolo q attorno all'asse u (formula di Rodrigues)
const ruota3 = (u, q) => { const [x, y, z] = uni(u), c = Math.cos(q), s = Math.sin(q), k = 1 - c; return [[c + x * x * k, x * y * k - z * s, x * z * k + y * s], [y * x * k + z * s, c + y * y * k, y * z * k - x * s], [z * x * k - y * s, z * y * k + x * s, c + z * z * k]]; };
// autovalori e autovettori di una matrice simmetrica (rotazioni di Jacobi). Restituisce [[valore, vettore], ...] dal più grande
const auto = A => { const n = A.length; A = A.map(r => r.slice()); let V = A.map((_, i) => A.map((_, j) => +(i === j))); for (let k = 0; k < 60; k++) { let m = 0, p = 0, q = 1; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.abs(A[i][j]) > m) { m = Math.abs(A[i][j]); p = i; q = j; } if (m < 1e-12) break; const t = Math.atan2(2 * A[p][q], A[q][q] - A[p][p]) / 2, c = Math.cos(t), s = Math.sin(t), J = A.map((_, i) => A.map((_, j) => +(i === j))); J[p][p] = J[q][q] = c; J[p][q] = s; J[q][p] = -s; A = mul(tra(J), mul(A, J)); V = mul(V, J); } return A.map((r, i) => [r[i], V.map(v => v[i])]).sort((a, b) => b[0] - a[0]); };

// ---------- piano con unità quadrate e griglia
const Piano = (cx, cy, z) => ({P: v => [cx + v[0] * z, cy - v[1] * z], inv: (X, Y) => [(X - cx) / z, (cy - Y) / z], z, cx, cy});
// la griglia trasformata da M: immagini delle rette x = k, y = k
const Griglia = (g, Q, w, h, M, c = '#5b6bb0', a = .5, n = 9) => { g.save(); for (let k = -n; k <= n; k++) for (const e of [0, 1]) { const p = [k, -n], q = [k, n]; if (e) { p.reverse(); q.reverse(); } Ln(g, [Q.P(app(M, p)), Q.P(app(M, q))], conA(c, k ? a * .55 : a * 1.5), k ? 1 : 1.6); } g.restore(); };
const Fr = (g, Q, a, b, c, w = 3) => Arr(g, ...Q.P(a), ...Q.P(b), c, w);
const fondo = (g, w, h, c = '#10143a') => { const G = g.createRadialGradient(w / 2, h * .45, 0, w / 2, h * .45, Math.max(w, h) * .75); G.addColorStop(0, c); G.addColorStop(1, '#05050c'); g.fillStyle = G; g.fillRect(0, 0, w, h); };
// prende il punto più vicino al dito, fra quelli in pixel
const vicino = (L, x, y, e = 60) => { let k = -1; L.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - y); if (d < e) { e = d; k = i; } }); return k; };

// ---------- solidi: la vista è p => [x, y sullo schermo, profondità]; stessa convenzione di Camera
const Vista = (s, cx, cy, Z) => { const A = Math.cos(s.ang), B = Math.sin(s.ang), C = Math.cos(s.inc), S = Math.sin(s.inc); return p => { const u = A * p[0] + B * p[1], v = -B * p[0] + A * p[1]; return [cx + Z * u, cy - Z * (p[2] * C + v * S), v * C - p[2] * S]; }; };
const C3 = (h, b = 0) => rgb(h).map(v => (v / 255) ** 1.9).concat(b);
// elenco: ['t', punti, raggio, colore, luce] tubo, ['f', da, vettore, raggio, colore, luce] freccia, ['p', punto, raggio, colore, luce] palla, ['s', X(u,v), nu, nv, colore(p,u,v), trama?] superficie, ['F', nome, funzione che la costruisce] superficie che non cambia, ['V', nome, funzione che dà i vertici] corpo che non cambia
// spostamento del dito in pixel -> spostamento sul piano orizzontale
const suolo = (s, dx, dy, Z) => { const A = Math.cos(s.ang), B = Math.sin(s.ang), S = Math.max(.25, Math.abs(Math.sin(s.inc))) * (Math.sin(s.inc) < 0 ? -1 : 1), u = dx / Z, v = -dy / (Z * S); return [A * u - B * v, B * u + A * v]; };
// linee di livello f(x,y) = k su un rettangolo: elenco di segmenti
const livelli = (f, [x0, x1], [y0, y1], n, k) => { const V = [], S = [], X = i => x0 + (x1 - x0) * i / n, Y = j => y0 + (y1 - y0) * j / n; for (let i = 0; i <= n; i++) { V.push([]); for (let j = 0; j <= n; j++) V[i].push(f(X(i), Y(j)) - k); } for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], P = []; for (let e = 0; e < 4; e++) { const [a, b] = c[e], [d, q] = c[(e + 1) % 4], u = V[a][b], v = V[d][q]; if (u < 0 !== v < 0) { const t = u / (u - v); P.push([X(a + (d - a) * t), Y(b + (q - b) * t)]); } } if (P.length > 1) S.push([P[0], P[1]]); if (P.length > 3) S.push([P[2], P[3]]); } return S; };
const Scena3 = (g, r, P, L, o = {}) => {
  const Q = p => { const q = P(p); return [q[0] - r[0], q[1] - r[1], q[2]]; }, A = [], S = [];
  for (const e of L) { if (e[0] === 't') SC.tubo(A, e[1], e[2], C3(e[3], e[4]), e[5] || 7); else if (e[0] === 'f') SC.freccia(A, e[1], e[2], e[3], C3(e[4], e[5])); else if (e[0] === 'p') SC.palla(A, e[1], e[2], C3(e[3], e[4]), e[5] || 10); else if (e[0] === 'F') S.push({fisso: e[1], v: () => SC.pelle(...e[2]())}); else if (e[0] === 'V') S.push({fisso: e[1], v: e[2]}); else S.push({v: SC.pelle(...e.slice(1))}); }
  if (A.length) S.push({v: A}); const O = SC.orto(Q, r[2], r[3], o.L || 14);
  if (SC.ok) { SC.solidi(g, r, O.M, S, {orto: 1, occ: O.occ, luce: O.occ.map((v, i) => v + [-.35, -.2, .8][i])}); if (o.alone !== 0) SC.alone(g, g.canvas.clientWidth, g.canvas.clientHeight, o.alone || .28); return; }
  // senza scheda grafica: triangoli ordinati per profondità
  const T3 = [], l = uni(som(O.occ, [-.35, -.2, .8])); for (const b of S) { const v = Scena3.c[b.fisso] || b.v; const V = typeof v === 'function' ? Scena3.c[b.fisso] = v() : v, k = Math.max(1, Math.floor(V.length / 36 / 9000)); for (let i = 0; i < V.length; i += 36 * k) { const p = [0, 12, 24].map(j => Q([V[i + j], V[i + j + 1], V[i + j + 2]])), d = V[i + 9] > .4 ? 1.3 : .35 + .9 * Math.abs(V[i + 3] * l[0] + V[i + 4] * l[1] + V[i + 5] * l[2]); T3.push([p[0][2] + p[1][2] + p[2][2], p, [6, 7, 8].map(j => Math.min(255, 255 * (V[i + j] * d) ** .52) | 0)]); } }
  T3.sort((a, b) => b[0] - a[0]); g.save(); g.translate(r[0], r[1]); for (const [, p, c] of T3) { g.fillStyle = g.strokeStyle = `rgb(${c})`; g.lineWidth = .8; g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fill(); g.stroke(); } g.restore();
}; Scena3.c = {};
if (!SC.ok) Object.assign(SC, (() => { // i mattoni servono anche senza scheda grafica
  const ad = (a, b, k = 1) => som(a, b, k), V = (A, p, n, c) => A.push(...p, ...n, c[0], c[1], c[2], c[3] || 0, -99, -99), quad = (A, X, nu, nv, col) => { const G = []; for (let i = 0; i <= nu; i++) { G.push([]); for (let j = 0; j <= nv; j++) G[i].push(X(i / nu, j / nv)); } for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const p = G[i][j], q = G[i + 1][j], r = G[i + 1][j + 1], s = G[i][j + 1], n = uni(vet(som(r, p, -1), som(s, q, -1))), c = col(p, i / nu, j / nv); for (const x of [p, q, r, p, r, s]) V(A, x, n, c); } return A; };
  const pelle = (X, nu, nv, col) => quad([], X, nu, nv, col), palla = (A, p, r, c, m = 10) => quad(A, (u, v) => { const t = u * PI, a = v * 2 * PI, R = Array.isArray(r) ? r : [r, r, r]; return [p[0] + R[0] * Math.sin(t) * Math.cos(a), p[1] + R[1] * Math.sin(t) * Math.sin(a), p[2] + R[2] * Math.cos(t)]; }, Math.min(m, 8), Math.min(m, 8) * 2, () => c);
  const tubo = (A, P, r, c) => { if (P.length < 2) return A; const f = P.map((p, i) => { const d = uni(som(P[Math.min(P.length - 1, i + 1)], P[Math.max(0, i - 1)], -1)); let a = vet(d, [.13, .27, .95]); if (nor(a) < 1e-4) a = vet(d, [1, 0, 0]); a = uni(a); return [p, a, vet(a, d), typeof r === 'function' ? r(i / (P.length - 1)) : r]; }); return quad(A, (u, v) => { const [p, a, b, R] = f[Math.round(u * (P.length - 1))], q = v * 2 * PI; return ad(ad(p, a, R * Math.cos(q)), b, R * Math.sin(q)); }, P.length - 1, 4, () => c); };
  const freccia = (A, p, d, r, c) => { const l = nor(d); if (l < 1e-4) return A; const u = uni(d), t = Math.min(l * .4, r * 7); tubo(A, [p, ad(p, u, l - t)], r, c); return tubo(A, [ad(p, u, l - t), ad(p, u, l)], x => x < .5 ? r * 2.6 : .0005, c); };
  const orto = (P, w, h) => { const o = P([0, 0, 0]), e = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(P); return {occ: uni(e.map(x => -(x[2] - o[2])))}; };
  return {pelle, palla, tubo, freccia, orto}; })());

// ---------- correnti nel piano: migliaia di comete che seguono una velocità f(x,y), scritta in V2
const V2 = new Float64Array(2);
// macchina fotografica a piombo: r è il riquadro, (cx,cy) il punto dello schermo dove sta l'origine, Z i pixel per unità
const Piatta = (r, cx, cy, Z) => { const m = Math.min(r[2], r[3] * 1.7) / 2, d = 4; return Camera(r, {ang: 0, inc: PI / 2, d, f: Z * d / m, lato: (cx - r[0] - r[2] / 2) * 2 / r[2], su: (r[1] + r[3] / 2 - cy) / r[3]}); };
const Flusso = (n, X, Y, seme = 3) => {
  const F = {n, X: new Float32Array(2 * n), e: new Float32Array(n), B: new Float32Array(8 * n)}, r = dado(seme), nasce = i => { F.X[2 * i] = (2 * r() - 1) * X; F.X[2 * i + 1] = (2 * r() - 1) * Y; F.e[i] = 1 + 4 * r(); };
  for (let i = 0; i < n; i++) { nasce(i); F.e[i] *= r(); }
  F.passo = (dt, f, vmax = 1e9) => { for (let i = 0; i < n; i++) { let x = F.X[2 * i], y = F.X[2 * i + 1]; f(x, y); let a = V2[0], b = V2[1], v = Math.hypot(a, b), q = v > vmax ? vmax / v : 1; f(x + dt / 2 * a * q, y + dt / 2 * b * q); a = V2[0]; b = V2[1]; v = Math.hypot(a, b); q = v > vmax ? vmax / v : 1; F.X[2 * i] = x += dt * a * q; F.X[2 * i + 1] = y += dt * b * q; if ((F.e[i] -= dt) < 0 || Math.abs(x) > X * 1.15 || Math.abs(y) > Y * 1.15) nasce(i); } };
  F.comete = (f, tau, vr, vmax = 1e9) => { const B = F.B; for (let i = 0, k = 0; i < n; i++, k += 8) { const x = F.X[2 * i], y = F.X[2 * i + 1]; f(x, y); const v = Math.hypot(V2[0], V2[1]), q = tau * (v > vmax ? vmax / v : 1); B[k + 4] = x; B[k + 5] = y; B[k] = x - V2[0] * q; B[k + 1] = y - V2[1] * q; B[k + 3] = B[k + 7] = clamp(v / vr, 0, 1); } return B; };
  return F;
};

// ---------- la fibrazione di Hopf: a ogni punto (th, ph) di una sfera corrisponde un cerchio nello spazio
// il punto della sfera in quattro dimensioni è (cos(th/2) e^{i(a+ph)}, sin(th/2) e^{ia}); M lo ruota; poi si proietta in tre dimensioni
const HOPF = {n: 150, punto(th, ph, a, r1, r2) { let c = Math.cos(th / 2), s = Math.sin(th / 2), x = c * Math.cos(a + ph), y = c * Math.sin(a + ph), z = s * Math.cos(a), u = s * Math.sin(a), k = Math.cos(r1), q = Math.sin(r1); [y, u] = [k * y - q * u, q * y + k * u]; k = Math.cos(r2); q = Math.sin(r2); [x, z] = [k * x - q * z, q * x + k * z]; const d = 1 / Math.max(.045, 1 - u); return [x * d, y * d, z * d]; },
  // un anello come filo per RAGGI: valore costante = tinta
  filo(th, ph, r1, r2, val, S = .55) { const n = this.n, P = new Float32Array(4 * n + 4); for (let i = 0; i <= n; i++) { const p = this.punto(th, ph, i / n * 2 * PI, r1, r2); P[4 * i] = p[0] * S; P[4 * i + 1] = p[1] * S; P[4 * i + 2] = p[2] * S; P[4 * i + 3] = val; } return {P, n: n + 1}; }};

// ---------- copertina: centinaia di anelli, uno per ogni punto di una sfera
function copertina(cv, scr, attiva) {
  const picc = innerWidth < 760, N = picc ? 110 : 190, S = {ang: .4, inc: .42, k: 0, T: 0, giu: null, moto: 0, prima: 0, r1: 0, r2: 0, sc: null, B: []}, DUR = 15;
  // le disposizioni dei punti sulla sfera: i-esimo di N, restituisce [th, ph]
  const FORME = [
    ['Tori uno dentro l\'altro', 'cinque paralleli su una sfera: ogni parallelo diventa un toro di anelli', i => { const k = i % 5; return [[.42, .95, 1.45, 1.95, 2.35][k], 2 * PI * i / N * 5 / 5 + k * .4]; }],
    ['Una spirale', 'i punti salgono a spirale sulla sfera, gli anelli si avvolgono', i => { const u = i / N; return [.3 + 2.25 * u, 2 * PI * 4 * u]; }],
    ['Un fiore', 'i punti disegnano un fiore di cinque petali sulla sfera', i => { const a = 2 * PI * i / N; return [1.35 + .72 * Math.cos(5 * a), a]; }],
    ['Un solo toro', 'tutti gli anelli su un parallelo: due qualunque sono allacciati, mai in contatto', i => [1.6, 2 * PI * i / N]]];
  S.B = Array.from({length: N}, (_, i) => FORME[0][2](i));
  const passa = k => { S.k = k; S.T = 0; S.da = S.B.map(b => b.slice()); };
  function mondo(dt) { S.T += dt; S.r1 += dt * .16; S.r2 = .42 * Math.sin(S.r1 * .7); if (S.T > DUR) passa((S.k + 1) % FORME.length); if (S.da) { const u = clamp(S.T / 3.2, 0, 1), e = u * u * (3 - 2 * u), F = FORME[S.k][2]; for (let i = 0; i < N; i++) { const b = F(i), a = S.da[i]; let d = ((b[1] - a[1]) % (2 * PI) + 3 * PI) % (2 * PI) - PI; S.B[i] = [a[0] + (b[0] - a[0]) * e, a[1] + d * e]; } if (u === 1) S.da = null; } if (S.sc) S.sc.t += dt; }
  const cam = (w, h) => { const l = w > 760; return Camera([0, 0, w, h], {ang: S.ang, inc: S.inc, d: 4.4, f: l ? 2.3 : 2.35, su: l ? .05 : .16, lato: l ? .3 : 0}); };
  const TIN = [['#1e6bff', '#35d6d0', '#eafff2'], ['#7a2cff', '#ff4fa0', '#ffd9b0'], ['#ff5a2c', '#ffc04a', '#fff7d0']];
  function anelli() { const L = []; for (let i = 0; i < N; i++) { const [th, ph] = S.B[i], f = HOPF.filo(th, ph, S.r1, S.r2, .15 + .75 * (.5 + .5 * Math.cos(ph))), sc = S.sc && S.sc.i === i && S.sc.t < 6; L.push({...f, w: sc ? 4.2 : picc ? 1.5 : 1.7, c: sc ? ['#ffffff', '#ffffff', '#ffffff'] : TIN[th < 1.1 ? 0 : th < 1.75 ? 1 : 2], luce: sc ? 2.4 : .5}); } return L; }
  function disegna(t) {
    const w = cv.clientWidth, h = cv.clientHeight, z = Math.min(1.5, devicePixelRatio || 1); if (!w) return; if (cv.width !== Math.round(w * z)) cv.width = Math.round(w * z); if (cv.height !== Math.round(h * z)) cv.height = Math.round(h * z);
    const g = cv.getContext('2d'); g.setTransform(z, 0, 0, z, 0, 0); const G = g.createRadialGradient(w * .64, h * .42, 0, w * .64, h * .42, Math.max(w, h) * .75); G.addColorStop(0, '#141038'); G.addColorStop(.5, '#090818'); G.addColorStop(1, '#030308'); g.fillStyle = G; g.fillRect(0, 0, w, h);
    S.L = anelli(); RAGGI.scena(g, [0, 0, w, h], cam(w, h), S.L, {q: Math.min(z, 1.3), alone: 1.15, ex: 1.2});
    const b = S.sc && S.sc.t < 6 ? 'g' : S.k; if (scr.n !== b) { scr.n = b; scr.innerHTML = b === 'g' ? '<b>Un punto, un anello</b><span>attraversa tutti gli altri senza toccarne nessuno</span>' : `<b>${FORME[S.k][0]}</b><span>${FORME[S.k][1]}</span>`; }
  }
  cv.style.touchAction = 'pan-y';
  cv.onpointerdown = e => { S.giu = [e.clientX, e.clientY]; S.moto = 0; }; cv.onpointermove = e => { if (!S.giu) return; const dx = e.clientX - S.giu[0], dy = e.clientY - S.giu[1]; S.moto += Math.abs(dx) + Math.abs(dy); S.ang += dx * .006; S.inc = clamp(S.inc + dy * .005, -1.5, 1.5); S.giu = [e.clientX, e.clientY]; };
  // un tocco accende l'anello più vicino al dito
  cv.onpointerup = e => { if (S.giu && S.moto < 6) { const r = cv.getBoundingClientRect(), c = cam(r.width, r.height); let m = 1e9, o = 0; S.L.forEach((f, i) => { for (let j = 0; j < f.n; j += 3) { const p = c([f.P[4 * j], f.P[4 * j + 1], f.P[4 * j + 2]]), d = Math.hypot(p[0] - e.clientX + r.left, p[1] - e.clientY + r.top); if (d < m) { m = d; o = i; } } }); S.sc = {i: o, t: 0}; scr.n = null; } S.giu = null; }; cv.onpointercancel = cv.onpointerleave = () => S.giu = null;
  let fatta = false;
  (function anima(t) { requestAnimationFrame(anima); const dt = clamp((t - S.prima) / 1e3, 0, .034); S.prima = t; if (document.hidden || !attiva() || (still && fatta && !S.giu)) return; if (!still) { mondo(dt); if (!S.giu) S.ang += dt * .08; } fatta = true; disegna(t / 1e3); })(performance.now());
  new ResizeObserver(() => attiva() && disegna(performance.now() / 1e3)).observe(cv); cv._S = S; S.mondo = mondo; S.disegna = disegna; S.passa = passa;
}
// ---------- collegamenti agli altri corsi: corso('MEC','fasi','testo del link'). Unico punto da cambiare per GitHub
const CORSI = {REL: '../relativita/index.html', QUA: '../quantistica/index.html', MEC: '../meccanica/index.html', ELE: '../elettromagnetismo/index.html', TER: '../termodinamica/index.html', COS: '../cosmologia/index.html', PAR: '../particelle/index.html', CAO: '../caos/index.html'};
const NOMI = {REL: 'Relatività', QUA: 'Quantistica', MEC: 'Meccanica analitica', ELE: 'Elettromagnetismo', TER: 'Termodinamica', COS: 'Cosmologia', PAR: 'Campi e particelle', CAO: 'Caos e complessità'};
const corso = (c, id, t) => `<a href="${CORSI[c]}${id ? '#' + id : ''}" target="_blank" rel="noopener">${t || NOMI[c] + ' 1:1'}</a>`;
// riquadro «Dove ti serve»: elenco di [corso, tappa, frase]
const serve = (...L) => `<div class="fis"><h3>Dove ti serve</h3>${L.map(([c, id, t]) => `<p>${corso(c, id)}: ${t}</p>`).join('')}</div>`;
// sposta un punto dello spazio di (dx,dy) pixel sullo schermo, restando sul piano parallelo allo schermo (P è una Vista)
const tira = (P, v, dx, dy) => { const o = P([0, 0, 0]), E = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(P), a = E.map(e => e[0] - o[0]), b = E.map(e => e[1] - o[1]), Z = sca(a, a); return som(som(v, a, dx / Z), b, dy / Z); };
// superficie di una sfera di raggio R, con colore col(n)
const sfera = (R, col, n = 40, tr) => ['s', (u, t) => { const a = u * PI, b = t * 2 * PI; return [R * Math.sin(a) * Math.cos(b), R * Math.sin(a) * Math.sin(b), R * Math.cos(a)]; }, n, n * 2 - 16, p => col(per(p, 1 / R)), tr];
// il punto della sfera di raggio R (centrata nell'origine) che sta sotto il pixel (x,y); fuori dal disco dà il bordo
const tocca = (P, x, y, R = 1) => { const o = P([0, 0, 0]), E = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(P), a = E.map(e => e[0] - o[0]), b = E.map(e => e[1] - o[1]), Z = nor(a), v = uni(E.map(e => -(e[2] - o[2]))); let X = (x - o[0]) / Z / R, Y = (y - o[1]) / Z / R, q = Math.hypot(X, Y); if (q > .999) { X *= .999 / q; Y *= .999 / q; q = .999; } return som(som(per(a, X / Z), b, Y / Z), v, Math.sqrt(1 - q * q)); };
// arco di cerchio massimo da a a b, in n passi
const arco = (a, b, n = 40, R = 1) => { const q = Math.acos(clamp(sca(a, b), -1, 1)), s = Math.sin(q); return Array.from({length: n + 1}, (_, i) => per(s < 1e-6 ? a : som(per(a, Math.sin(q * (1 - i / n)) / s), b, Math.sin(q * i / n) / s), R)); };
