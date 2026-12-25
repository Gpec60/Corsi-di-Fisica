// Luce e tre dimensioni: colori, macchina fotografica, fili e comete luminosi (WebGL2 con alone), mappe di densità, attrattori, copertina, collegamenti agli altri corsi
'use strict';
// colori con un significato fisso in tutto il corso: a = la prima partenza, b = la sua gemella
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

// ---------- un campo: una griglia di stati (4 numeri per punto) che la scheda grafica fa avanzare tutti insieme. passo e colore sono pezzi di GLSL
const Campo = (N, passo, colore, liscio = false) => {
  const C = {N, ok: null, prepara() { const gl = GL.gl; if (!GL.ok || !gl.getExtension('EXT_color_buffer_float') || (liscio && !gl.getExtension('OES_texture_float_linear'))) return C.ok = false; const tex = () => { const t = gl.createTexture(), f = gl.createFramebuffer(), F = liscio ? gl.LINEAR : gl.NEAREST, B = liscio ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, N, N, 0, gl.RGBA, gl.FLOAT, null); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, F], [gl.TEXTURE_MAG_FILTER, F], [gl.TEXTURE_WRAP_S, B], [gl.TEXTURE_WRAP_T, B]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return {t, f}; }; C.T = [tex(), tex()]; if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) return C.ok = false; const T_ = 'precision highp float;in vec2 u;uniform sampler2D t;out vec4 o;'; C.p = GL.prog(PIENO, T_ + passo); C.m = GL.prog(PIENO, T_ + colore); return C.ok = true; },
    uni: (p, U) => Campo.uni(p, U),
    giro(k, U) { const gl = GL.gl; gl.bindVertexArray(GL.vuoto); gl.disable(gl.BLEND); gl.useProgram(C.p); gl.activeTexture(gl.TEXTURE0); gl.viewport(0, 0, N, N); C.uni(C.p, U); for (let i = 0; i < k; i++) { gl.bindTexture(gl.TEXTURE_2D, C.T[0].t); gl.bindFramebuffer(gl.FRAMEBUFFER, C.T[1].f); gl.drawArrays(gl.TRIANGLES, 0, 3); C.T.reverse(); } gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.bindVertexArray(null); },
    scrivi(D) { const gl = GL.gl; gl.bindTexture(gl.TEXTURE_2D, C.T[0].t); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, N, N, gl.RGBA, gl.FLOAT, D); },
    mostra(g, r, U = {}, q = 1.5) { quadro(g, r, C.m, U, C.T[0].t, q, C); }};
  return C;
};
// un programma che riempie un rettangolo della figura
const quadro = (g, r, p, U = {}, t = null, q = 1.5, C = {uni: Campo.uni}) => { const gl = GL.gl, W = Math.max(2, Math.round(r[2] * q)), H = Math.max(2, Math.round(r[3] * q)); GL.misura(W, H); gl.bindVertexArray(GL.vuoto); gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.useProgram(p); if (t) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); } C.uni(p, U); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null); GL.copia(g, r, W, H); };
Campo.uni = (p, U) => { const gl = GL.gl; for (const k in U) { const v = U[k], l = GL.U(p, k); if (typeof v === 'number') gl.uniform1f(l, v); else if (v.v2) gl.uniform2fv(l, v.v2); else gl['uniform' + v.length + 'f'](l, ...v); } };

// ---------- immagini a punti: una tela W×H di colori, e una che accumula passaggi e li mostra in scala logaritmica
const rampa = (...C) => { const L = new Uint32Array(1024); for (let i = 0; i < 1024; i++) { const t = i / 1023 * (C.length - 1), k = Math.min(C.length - 2, Math.floor(t)), a = rgb(C[k]), b = rgb(C[k + 1]), f = t - k; L[i] = 255 << 24 | (a[2] + (b[2] - a[2]) * f) << 16 | (a[1] + (b[1] - a[1]) * f) << 8 | (a[0] + (b[0] - a[0]) * f); } return L; };
const Tela = (W, H) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), I = x.createImageData(W, H), px = new Uint32Array(I.data.buffer); return {W, H, c, px, su() { x.putImageData(I, 0, 0); }, mostra(g, r, liscio = true) { g.imageSmoothingEnabled = liscio; if (liscio) g.imageSmoothingQuality = 'high'; g.drawImage(c, ...r); g.imageSmoothingEnabled = true; }}; };
const Densita = (W, H, pal) => { const t = Tela(W, H), D = new Float32Array(W * H); let M = 1; return {t, D, W, H, zero() { D.fill(0); M = 1; }, metti(i, j, q = 1) { if (i >= 0 && j >= 0 && i < W && j < H) { const v = D[(j | 0) * W + (i | 0)] += q; if (v > M) M = v; } }, mostra(g, r, gam = 1, sat = 1) { const k = 1023 / Math.log(1 + M * sat); for (let i = 0; i < D.length; i++) { const v = D[i]; t.px[i] = pal[v ? Math.min(1023, gam === 1 ? Math.log(1 + v) * k : 1023 * (Math.log(1 + v) * k / 1023) ** gam) | 0 : 0]; } t.su(); t.mostra(g, r); }}; };
const PAL = {fuoco: rampa('#05060f', '#2a0f4e', '#8c1f6b', '#f0603e', '#ffc55c', '#fffbe6'), mare: rampa('#04060f', '#0b2350', '#0f6a8f', '#38c5c9', '#c6f7d8', '#ffffff'), notte: rampa('#05050c', '#1c1a4d', '#5a3fb0', '#c77bf0', '#ffd0e6', '#ffffff'), foglia: rampa('#04080a', '#0c3a2c', '#2b8f4e', '#a6e05c', '#fffcd0')};

// ---------- attrattori: la regola (scrive la velocità in V), il centro e la grandezza per portarli tutti alla stessa scala, la velocità con cui mostrarli
const VV = new Float64Array(3), A_ = (nome, f, c, r, vel, eq, su = 0) => ({nome, f, c, r, vel, eq, su});
const ATTR = {
  lorenz: A_('Lorenz', (x, y, z) => { VV[0] = 10 * (y - x); VV[1] = x * (28 - z) - y; VV[2] = x * y - 8 / 3 * z; }, [0, 0, 25], 25, .55, R`\dot x=10(y-x),\quad\dot y=x(28-z)-y,\quad\dot z=xy-\tfrac83z`),
  rossler: A_('Rössler', (x, y, z) => { VV[0] = -y - z; VV[1] = x + .2 * y; VV[2] = .2 + z * (x - 5.7); }, [.5, -1, 7], 13, 3.2, R`\dot x=-y-z,\quad\dot y=x+0{,}2\,y,\quad\dot z=0{,}2+z(x-5{,}7)`),
  thomas: A_('Thomas', (x, y, z) => { VV[0] = Math.sin(y) - .18 * x; VV[1] = Math.sin(z) - .18 * y; VV[2] = Math.sin(x) - .18 * z; }, [0, 0, 0], 4.6, 5.5, R`\dot x=\sin y-0{,}18\,x,\quad\dot y=\sin z-0{,}18\,y,\quad\dot z=\sin x-0{,}18\,z`),
  aizawa: A_('Aizawa', (x, y, z) => { VV[0] = (z - .7) * x - 3.5 * y; VV[1] = 3.5 * x + (z - .7) * y; VV[2] = .6 + .95 * z - z * z * z / 3 - (x * x + y * y) * (1 + .1 * z) + .1 * z * x * x * x; }, [0, 0, .6], 1.55, 1.3, R`\dot x=(z-0{,}7)x-3{,}5y,\ \ \dot y=3{,}5x+(z-0{,}7)y,\ \ \dot z=0{,}6+0{,}95z-\tfrac{z^3}3-(x^2+y^2)(1+\tfrac z{10})+\tfrac{zx^3}{10}`),
  halvorsen: A_('Halvorsen', (x, y, z) => { VV[0] = -1.4 * x - 4 * y - 4 * z - y * y; VV[1] = -1.4 * y - 4 * z - 4 * x - z * z; VV[2] = -1.4 * z - 4 * x - 4 * y - x * x; }, [-3.2, -3.2, -3.2], 10, .75, R`\dot x=-1{,}4x-4y-4z-y^2\ \text{ e le due regole ottenute girando } x\to y\to z\to x`),
  dadras: A_('Dadras', (x, y, z) => { VV[0] = y - 3 * x + 2.7 * y * z; VV[1] = 1.7 * y - x * z + z; VV[2] = 2 * x * y - 9 * z; }, [0, 0, 0], 16, 1.3, R`\dot x=y-3x+2{,}7\,yz,\quad\dot y=1{,}7y-xz+z,\quad\dot z=2xy-9z`),
  chen: A_('Chen', (x, y, z) => { VV[0] = 35 * (y - x); VV[1] = -7 * x - x * z + 28 * y; VV[2] = x * y - 3 * z; }, [0, 0, 24], 25, .3, R`\dot x=35(y-x),\quad\dot y=-7x-xz+28y,\quad\dot z=xy-3z`)
};
// un passo di Runge-Kutta per un punto dell'attrattore, senza creare oggetti: X è un vettore, i la posizione
const passoA = (f, X, i, h) => { const x = X[i], y = X[i + 1], z = X[i + 2]; f(x, y, z); const a = VV[0], b = VV[1], c = VV[2]; f(x + h / 2 * a, y + h / 2 * b, z + h / 2 * c); const d = VV[0], e = VV[1], g = VV[2]; f(x + h / 2 * d, y + h / 2 * e, z + h / 2 * g); const k = VV[0], l = VV[1], m = VV[2]; f(x + h * k, y + h * l, z + h * m); X[i] = x + h / 6 * (a + 2 * d + 2 * k + VV[0]); X[i + 1] = y + h / 6 * (b + 2 * e + 2 * l + VV[1]); X[i + 2] = z + h / 6 * (c + 2 * g + 2 * m + VV[2]); };
// una nube di punti che seguono tutti la stessa regola. Le posizioni sono nelle unità dell'attrattore; il disegno le porta fra −1 e 1
const Nube = (n, chi, seme = 7) => {
  const N = {n, X: new Float64Array(3 * n), B: new Float32Array(8 * n), segno: new Uint8Array(n), A: ATTR[chi], P: [1, 1, 1]}, r = dado(seme);
  for (let i = 0; i < 3 * n; i++) N.X[i] = N.A.c[i % 3] + (r() - .5) * N.A.r * 1.2;
  // cambia la regola senza spostare i punti sullo schermo
  N.cambia = k => { const a = N.A, b = N.A = ATTR[k]; for (let i = 0; i < 3 * n; i++) N.X[i] = (N.X[i] - a.c[i % 3]) / a.r * b.r + b.c[i % 3]; };
  N.passo = dt => { const {f, c, r: R_, vel} = N.A, T_ = dt * vel, m = Math.max(1, Math.ceil(T_ * N.rig(f))), h = T_ / m; for (let j = 0; j < 3 * n; j += 3) { for (let q = 0; q < m; q++) passoA(f, N.X, j, h); const d = Math.abs(N.X[j] - c[0]) + Math.abs(N.X[j + 1] - c[1]) + Math.abs(N.X[j + 2] - c[2]); if (!(d < 7 * R_)) { const o = 3 * Math.floor(r() * n), k = isFinite(N.X[o] + N.X[o + 1] + N.X[o + 2]) && Math.abs(N.X[o] - c[0]) < 3 * R_; for (let e = 0; e < 3; e++) N.X[j + e] = k ? N.X[o + e] + (r() - .5) * .02 * R_ : c[e] + (r() - .5) * .3 * R_; } } };
  N.rig = () => 1 / ({lorenz: .012, rossler: .05, thomas: .12, aizawa: .025, halvorsen: .012, dadras: .02, chen: .006}[Object.keys(ATTR).find(k => ATTR[k] === N.A)]);
  // comete: la coda è dove il punto stava tau secondi fa, circa
  N.comete = (tau = .06) => { const {f, c, r: R_, vel} = N.A, B = N.B; for (let i = 0, j = 0, k = 0; i < n; i++, j += 3, k += 8) { const x = N.X[j], y = N.X[j + 1], z = N.X[j + 2]; f(x, y, z); const V = Math.hypot(VV[0], VV[1], VV[2]) * vel / R_, q = tau * vel * Math.min(1, 3.5 / V) / R_; B[k + 4] = (x - c[0]) / R_; B[k + 5] = (y - c[1]) / R_; B[k + 6] = (z - c[2]) / R_; B[k] = B[k + 4] - VV[0] * q; B[k + 1] = B[k + 5] - VV[1] * q; B[k + 2] = B[k + 6] - VV[2] * q; B[k + 3] = B[k + 7] = N.segno[i] ? 2 : clamp(V / 5, 0, 1); } return B; };
  // una goccia: q punti raccolti attorno a un punto (nelle coordinate dell'attrattore)
  N.goccia = (p, q, larga) => { N.segno.fill(0); for (let i = 0; i < q; i++) { const u = 2 * r() - 1, a = 2 * PI * r(), s = Math.sqrt(1 - u * u), l = larga * Math.cbrt(r()); N.X[3 * i] = p[0] + l * s * Math.cos(a); N.X[3 * i + 1] = p[1] + l * s * Math.sin(a); N.X[3 * i + 2] = p[2] + l * u; N.segno[i] = 1; } };
  return N;
};
// il filo di una traiettoria lunga: Float32Array [x,y,z,valore], valore = velocità
const FILI = {}, filo = (chi, n = 24000, h = 0) => { const k = chi + n; if (FILI[k]) return FILI[k]; const A = ATTR[chi], X = new Float64Array(3), P = new Float32Array(4 * n), d = h || {lorenz: .006, rossler: .03, thomas: .06, aizawa: .012, halvorsen: .006, dadras: .008, chen: .0025}[chi]; for (let e = 0; e < 3; e++) X[e] = A.c[e] + A.r * [.11, .07, .05][e]; for (let i = 0; i < 4000; i++) passoA(A.f, X, 0, d); let M = 0; for (let i = 0; i < n; i++) { passoA(A.f, X, 0, d); A.f(X[0], X[1], X[2]); const v = Math.hypot(VV[0], VV[1], VV[2]); M = Math.max(M, v); P[4 * i] = (X[0] - A.c[0]) / A.r; P[4 * i + 1] = (X[1] - A.c[1]) / A.r; P[4 * i + 2] = (X[2] - A.c[2]) / A.r; P[4 * i + 3] = v; } for (let i = 0; i < n; i++) P[4 * i + 3] /= M; return FILI[k] = {P, n, k}; };
const COL = {lorenz: ['#2a63ff', '#ff5a8a', '#ffd27a'], rossler: ['#00a88f', '#7ad7ff', '#fff0a8'], thomas: ['#8a3cff', '#ff6a5a', '#ffd98a'], aizawa: ['#1f8bff', '#58e6c8', '#f6ffd0'], halvorsen: ['#ff3f6e', '#ff9d3c', '#fff2a0'], dadras: ['#3b5bff', '#b26bff', '#ffc0dc'], chen: ['#0fb0a0', '#5fa8ff', '#ffd0a0']};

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

// ---------- copertina: quarantamila punti ubbidiscono a una regola; ogni tanto la regola cambia
function copertina(cv, scr, attiva) {
  const ORD = ['lorenz', 'thomas', 'aizawa', 'halvorsen', 'dadras', 'rossler'], picc = innerWidth < 760, n = picc ? 14000 : 26000, N = Nube(n, 'lorenz'), S = {ang: .55, inc: .12, k: 0, T: 0, giu: null, moto: 0, prima: 0, N}, DUR = 17;
  const passa = k => { S.k = k; S.T = 0; N.cambia(ORD[k]); N.segno.fill(0); };
  function mondo(dt) { S.T += dt; if (S.T > DUR) passa((S.k + 1) % ORD.length); N.passo(dt); }
  const cam = (w, h) => { const l = w > 760; return Camera([0, 0, w, h], {ang: S.ang, inc: S.inc, d: 3.5, f: l ? 2.05 : 2.2, su: l ? .05 : .17, lato: l ? .28 : 0}); };
  function disegna(t) {
    const w = cv.clientWidth, h = cv.clientHeight, z = Math.min(1.5, devicePixelRatio || 1); if (!w) return; if (cv.width !== Math.round(w * z)) cv.width = Math.round(w * z); if (cv.height !== Math.round(h * z)) cv.height = Math.round(h * z);
    const g = cv.getContext('2d'); g.setTransform(z, 0, 0, z, 0, 0); const G = g.createRadialGradient(w * .62, h * .42, 0, w * .62, h * .42, Math.max(w, h) * .75); G.addColorStop(0, '#0e1230'); G.addColorStop(.5, '#080818'); G.addColorStop(1, '#030308'); g.fillStyle = G; g.fillRect(0, 0, w, h);
    const F = filo(ORD[S.k], 9000), e = clamp((S.T - 2.5) / 4, 0, 1) * clamp((DUR - S.T) / 1.2, 0, 1);
    RAGGI.scena(g, [0, 0, w, h], cam(w, h), [{P: N.comete(.075), n, cometa: 1, w: 1.5, c: COL[ORD[S.k]], luce: picc ? 1 : .8}, {...F, w: 1.1, c: COL[ORD[S.k]], luce: .13 * e}], {q: Math.min(z, 1.25), alone: 1.1, ex: 1.25});
    const b = N.segno[0] ? 'g' : S.k; if (scr.n !== b) { scr.n = b; const A = ATTR[ORD[S.k]]; scr.innerHTML = b === 'g' ? '<b>Una goccia</b><span>tremila punti quasi identici: guarda quanto restano insieme</span>' : `<b>Attrattore di ${A.nome}</b><span>tre righe di regole, nessun caso</span>`; }
  }
  cv.style.touchAction = 'pan-y';
  cv.onpointerdown = e => { S.giu = [e.clientX, e.clientY]; S.moto = 0; }; cv.onpointermove = e => { if (!S.giu) return; const dx = e.clientX - S.giu[0], dy = e.clientY - S.giu[1]; S.moto += Math.abs(dx) + Math.abs(dy); S.ang += dx * .006; S.inc = clamp(S.inc + dy * .005, -1.4, 1.4); S.giu = [e.clientX, e.clientY]; };
  // la goccia cade sul punto della nube più vicino al dito
  cv.onpointerup = e => { if (S.giu && S.moto < 6) { const r = cv.getBoundingClientRect(), c = cam(r.width, r.height), A = N.A; let m = 1e9, o = 0; for (let i = 0; i < n; i += 5) { const p = c([0, 1, 2].map(j => (N.X[3 * i + j] - A.c[j]) / A.r)), d = Math.hypot(p[0] - e.clientX + r.left, p[1] - e.clientY + r.top); if (d < m) { m = d; o = i; } } N.goccia([N.X[3 * o], N.X[3 * o + 1], N.X[3 * o + 2]], 3000, A.r * .012); S.T = Math.min(S.T, 3); scr.n = null; } S.giu = null; }; cv.onpointercancel = cv.onpointerleave = () => S.giu = null;
  for (let i = 0; i < 40; i++) N.passo(1 / 30);
  let fatta = false;
  (function anima(t) { requestAnimationFrame(anima); const dt = clamp((t - S.prima) / 1e3, 0, .034); S.prima = t; if (document.hidden || !attiva() || (still && fatta && !S.giu)) return; if (!still) { mondo(dt); if (!S.giu) S.ang += dt * .09; } fatta = true; disegna(t / 1e3); })(performance.now());
  new ResizeObserver(() => attiva() && disegna(performance.now() / 1e3)).observe(cv); cv._S = S; S.mondo = mondo; S.disegna = disegna; S.passa = passa;
}
// ---------- collegamenti agli altri corsi: corso('MEC','fasi','testo del link'). Unico punto da cambiare per GitHub
const CORSI = {REL: '../relativita/index.html', QUA: '../quantistica/index.html', MEC: '../meccanica/index.html', ELE: '../elettromagnetismo/index.html', TER: '../termodinamica/index.html', COS: '../cosmologia/index.html', PAR: '../particelle/index.html'};
const corso = (c, id, t) => `<a href="${CORSI[c]}${id ? '#' + id : ''}" target="_blank" rel="noopener">${t}</a>`;
