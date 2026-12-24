// Motore delle figure e delle finestre.
// Una figura F ha: h altezza, c cursori [chiave,nome,min,max,passo,valore,formato], s scelte [chiave,[[valore,nome]]],
// b comandi [chiave,nome,tenuto], d(g,w,h,s,t) disegno, o(s) testo, m(s,x,y,w,h,fase) trascinamento, B(s,chiave,giu) comando,
// k(s,tasto,giu) tastiera, guida [[testo,stato]] i passi, sfida [[che cosa ottenere, quando, perché]], dice come si tocca, vero nota sull'immagine, anim ridisegna sempre, live aggiorna anche il testo.
'use strict';
const TEX={delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false,strict:false};
const FIG={},still=matchMedia('(prefers-reduced-motion:reduce)').matches,live=new Set();
const vis=new IntersectionObserver(es=>es.forEach(e=>{const f=e.target._f;if(!f)return;e.isIntersecting?live.add(f):live.delete(f);if(e.isIntersecting)f.draw()}),{rootMargin:'60px'});
const sizeFig=new ResizeObserver(es=>es.forEach(e=>e.target._f&&e.target._f.draw()));
let figN=0;
function mountFig(el,name,o={}){
  const F=Object.create(FIG[name]),s=JSON.parse(JSON.stringify(F.st||{})),id=o.id||name;(F.c||[]).forEach(c=>s[c[0]]=c[5]);(F.s||[]).forEach(c=>s[c[0]]=c[1][0][0]);Object.assign(s,o.set);
  if(F.init)F.init(s);const dice=F.dice;let sf=o.fl?null:F.sfida,nsf=0;
  const testo=x=>F.o(x)+(F.vero?`<br><span class="dim">${F.vero}</span>`:''),gd=o.fl?null:F.guida;
  // la figura si apre già nello stato descritto dal primo passo della guida
  if(gd&&gd[0][1]&&!gd[0][1].cmd&&!o.set)for(const k in gd[0][1]){s[k]=JSON.parse(JSON.stringify(gd[0][1][k]));if(F.ch)F.ch(s,k)}
  el.innerHTML=(gd?'<div class="guida"><p aria-live="polite"><span></span></p><button type="button" class="btn"></button></div>':'')+(F.s||[]).map(([k,q])=>`<div class="seg" data-k="${k}">${q.map(([v,n])=>`<button type="button" data-v="${v}">${n}</button>`).join('')}</div>`).join('')
    +`<canvas style="height:${o.h||F.h}px" ${F.k?'tabindex="0"':''} role="img" aria-label="${F.nome||'Figura interattiva'}"></canvas>`
    +(F.b?`<div class="seg cmd">${F.b.map(([k,n])=>`<button type="button" data-b="${k}">${n}</button>`).join('')}</div>`:'')
    +(F.c||[]).map(c=>`<label><span class="row"><span>${c[1]}</span><span class="v"></span></span><input type="range" id="f-${id}-${c[0]}" min="${c[2]}" max="${c[3]}" step="${c[4]}" value="${s[c[0]]}"></label>`).join('')+(dice?`<p class="tocco">${dice}</p>`:'')+'<p class="out"></p>'+(sf?'<div class="sfida"><h3>Fallo tu</h3><p aria-live="polite"></p><button type="button" class="btn sec" hidden>Un\'altra prova</button></div>':'')+(o.fl?'':'<button type="button" class="stacca">Stacca in finestra</button>');
  const cv=el.querySelector('canvas'),out=el.querySelector('.out'),R=[...el.querySelectorAll('input')],V=[...el.querySelectorAll('.v')];let last=0;
  const f={name,s,cv,anim:F.anim,
   draw(t=performance.now()/1e3){const w=cv.clientWidth,h=cv.clientHeight,k=Math.min(2,devicePixelRatio||1);if(!w||!h)return;if(cv.width!==Math.round(w*k)||cv.height!==Math.round(h*k)){cv.width=Math.round(w*k);cv.height=Math.round(h*k)}const g=cv.getContext('2d');g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,w,h);F.d(g,w,h,s,t);if(F.live&&t-last>.2){last=t;const x=testo(s);if(x!==f.txt)out.innerHTML=f.txt=x}},
   text(){(F.c||[]).forEach((c,i)=>{V[i].textContent=c[6](s[c[0]]);if(+R[i].value!==s[c[0]])R[i].value=s[c[0]]});el.querySelectorAll('.seg[data-k] button').forEach(b=>b.setAttribute('aria-pressed',String(s[b.parentNode.dataset.k])===b.dataset.v));out.innerHTML=f.txt=testo(s);prova()},
   up(){f.draw();f.text()}};
  // «Fallo tu»: una cosa da ottenere muovendo la figura. Vale solo se la muove chi guarda, non la guida
  const ps=el.querySelector('.sfida p'),bs=el.querySelector('.sfida button');let fatta=false;const chiedi=()=>{fatta=false;f.mano=false;ps.parentNode.classList.remove('ok');ps.innerHTML=sf[nsf][0];bs.hidden=true};
  function prova(){if(!sf||fatta||!f.mano||!sf[nsf][1](s))return;fatta=true;ps.parentNode.classList.add('ok');ps.innerHTML=`${sf[nsf][0]}<br><b>Riuscito.</b> ${sf[nsf][2]||''}`;bs.hidden=sf.length<2}
  if(sf){chiedi();bs.onclick=()=>{nsf=(nsf+1)%sf.length;chiedi()}}
  s.up=()=>f.text();
  // porta la figura, con calma, in uno stato scelto
  f.porta=q=>{f.mano=false;if(q.cmd)return F.B(s,q.cmd,true),f.up();const A={},t0=performance.now();for(const k in q)if(typeof q[k]==='number'&&typeof s[k]==='number')A[k]=[s[k],q[k]];else{s[k]=JSON.parse(JSON.stringify(q[k]));if(F.ch)F.ch(s,k)}
    const mio=f.viaggio={},go=t=>{if(f.viaggio!==mio)return;const u=still?1:Math.max(0,Math.min(1,(t-t0)/1100)),e=u*u*(3-2*u);for(const k in A){const c=u<1&&(F.c||[]).find(c=>c[0]===k),v=A[k][0]+(A[k][1]-A[k][0])*e;s[k]=c?+(Math.round(v/c[4])*c[4]).toFixed(6):v;if(u===1&&F.ch)F.ch(s,k)}f.up();if(u<1)requestAnimationFrame(go)};go(performance.now())};
  const tocca=()=>{f.mano=true;f.viaggio=null};
  R.forEach((r,i)=>r.oninput=()=>{tocca();s[F.c[i][0]]=+r.value;if(F.ch)F.ch(s,F.c[i][0]);f.up()});
  el.querySelectorAll('.seg[data-k] button').forEach(b=>b.onclick=()=>{tocca();s[b.parentNode.dataset.k]=b.dataset.v;if(F.ch)F.ch(s,b.parentNode.dataset.k);f.up()});
  el.querySelectorAll('[data-b]').forEach(b=>{const k=b.dataset.b,q=F.b.find(x=>x[0]===k);if(q[2]){b.style.touchAction='none';b.onpointerdown=e=>{tocca();b.setPointerCapture(e.pointerId);F.B(s,k,true)};b.onpointerup=b.onpointercancel=()=>F.B(s,k,false);b.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();F.B(s,k,true)}};b.onkeyup=b.onblur=()=>F.B(s,k,false);b.oncontextmenu=e=>e.preventDefault()}else b.onclick=()=>{tocca();F.B(s,k,true);f.up()}});
  if(F.k){cv.onkeydown=e=>{tocca();if(F.k(s,e.key,true))e.preventDefault()};cv.onkeyup=e=>F.k(s,e.key,false);cv.onblur=()=>F.k(s,null,false)}
  if(F.m){cv.style.touchAction='pan-y';cv.style.cursor='grab';let d=null;const ev=(e,p)=>{const r=cv.getBoundingClientRect();if(F.m(s,e.clientX-r.left,e.clientY-r.top,r.width,r.height,p)){f.up();return true}};cv.onpointerdown=e=>{tocca();d=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);ev(e,0)};cv.onpointermove=e=>d&&ev(e,1);cv.onpointercancel=()=>d=null;cv.onpointerup=e=>{if(d&&F.tap&&Math.hypot(e.clientX-d[0],e.clientY-d[1])<7){const r=cv.getBoundingClientRect();F.tap(s,e.clientX-r.left,e.clientY-r.top,r.width,r.height);f.up()}d=null};
    if(F.presa)cv.addEventListener('touchstart',e=>{if(s.g||s.grab)e.preventDefault()},{passive:false})}
  const st=el.querySelector('.stacca');if(st){st.onclick=()=>apri(name,Object.fromEntries((F.c||[]).concat(F.s||[]).map(c=>[c[0],s[c[0]]])))}
  // guida: ogni passo dice che cosa guardare e sposta la figura da solo
  if(gd){const box=el.querySelector('.guida'),p=box.querySelector('span'),bt=box.lastChild;let n=0;const nome=()=>bt.textContent=n===gd.length-1?'Da capo':'Prossimo';p.innerHTML=gd[0][0];nome();
    bt.onclick=()=>{n=(n+1)%gd.length;p.innerHTML=gd[n][0];nome();f.porta(gd[n][1]||{})}}
  cv._f=f;vis.observe(cv);sizeFig.observe(cv);f.up();return f;
}
(function tick(){requestAnimationFrame(tick);if(!document.hidden)live.forEach(f=>{if(f.anim&&(!still||f.s.va))f.draw()})})();

// ---------- finestre volanti: si trascinano dal titolo, si ridimensionano dall'angolo
let zTop=20;
function apri(name,set){
  const deck=document.getElementById('deck'),n=deck.children.length,el=document.createElement('div');el.className='fl';el.setAttribute('role','dialog');el.setAttribute('aria-label',FIG[name].nome);
  el.innerHTML=`<div><span>${FIG[name].nome}</span><button type="button" aria-label="Riduci o riapri la finestra">Riduci</button><button type="button" aria-label="Chiudi la finestra">Chiudi</button></div><figure></figure>`;
  if(innerWidth<620&&n)[...deck.children].forEach(c=>c.classList.add('min'));
  deck.append(el);const W=el.offsetWidth;el.style.left=Math.max(8,innerWidth-W-16-(n%5)*36)+'px';el.style.top=(76+(n%5)*40)+'px';el.style.zIndex=++zTop;
  const f=mountFig(el.lastChild,name,{fl:true,id:'w'+(++figN),set,h:Math.min(FIG[name].h,300)}),bar=el.firstChild,[rid,ch]=bar.querySelectorAll('button');
  el.onpointerdown=()=>el.style.zIndex=++zTop;let g=null;
  bar.onpointerdown=e=>{if(e.target.closest('button'))return;g=[e.clientX-el.offsetLeft,e.clientY-el.offsetTop];bar.setPointerCapture(e.pointerId)};
  bar.onpointermove=e=>{if(!g)return;el.style.left=Math.max(8-el.offsetWidth+80,Math.min(innerWidth-80,e.clientX-g[0]))+'px';el.style.top=Math.max(4,Math.min(innerHeight-50,e.clientY-g[1]))+'px'};bar.onpointerup=bar.onpointercancel=()=>g=null;
  rid.onclick=()=>{const m=el.classList.toggle('min');rid.textContent=m?'Riapri':'Riduci'};
  const chiudi=()=>{live.delete(f);vis.unobserve(f.cv);sizeFig.unobserve(f.cv);el.remove()};ch.onclick=chiudi;el.onkeydown=e=>{if(e.key==='Escape')chiudi()};return f;
}
