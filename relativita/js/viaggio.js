// Il viaggio nel buco nero: vista calcolata raggio per raggio e finestre sincronizzate
'use strict';
{
const $=i=>document.getElementById(i),calm=still;
const S={mode:0,r:12,inc:8,az:0,yaw:0,pitch:0,fov:62,M:6.5e9,speed:0,disk:1,dop:1,grid:0,run:false,end:false,cover:false};
let tau=0,dirty=true;
// ---- vettori
const add=(a,b,k=1)=>a.map((v,i)=>v+k*b[i]),mul=(a,k)=>a.map(v=>v*k),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
 cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>mul(a,1/Math.hypot(...a));
function frame(){ // posizione: orbita inclinata di "inc" sul disco
  const i=S.inc*Math.PI/180,c=Math.cos(S.az),s=Math.sin(S.az),
   er=[c*Math.cos(i),c*Math.sin(i),s],et=[-s*Math.cos(i),-s*Math.sin(i),c];
  let up=add([0,1,0],er,-er[1]);if(Math.hypot(...up)<.03)up=mul(et,-1);up=norm(up);
  const f0=mul(er,-1),rt=norm(cross(f0,up)),cy=Math.cos(S.yaw),sy=Math.sin(S.yaw),cp=Math.cos(S.pitch),sp=Math.sin(S.pitch);
  const fl=add(mul(f0,cy),rt,sy),cx=add(mul(rt,cy),f0,-sy),cz=add(mul(fl,cp),up,sp),cu=add(mul(up,cp),fl,-sp);
  return{er,et:mul(et,1),cx,cy:cu,cz};
}
// ---- immagine
const cv=$('view'),gl=cv.getContext('webgl',{antialias:false,preserveDrawingBuffer:true});let U={},q=.6;
if(gl){
  const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
  const p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,$('fs').textContent.trim()));
  gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(p,'p'),2,gl.FLOAT,false,0,0);
  for(const n of['res','r0','tanf','time','Tm','expo','mode','uDisk','uDop','uGrid','er','et','cx','cy','cz'])U[n]=gl.getUniformLocation(p,n);
}else $('sayv').textContent='Questo browser non riesce a disegnare in 3D (WebGL spento). I grafici sotto funzionano lo stesso.';
function draw(dietro){ // con un canvas 2D disegna la vista alle spalle, altrimenti quella principale
  if(!gl)return;let w=Math.max(160,Math.round(cv.clientWidth*q)),h=Math.max(120,Math.round(cv.clientHeight*q));
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const W=w,HH=h;if(dietro){w=Math.min(w,240);h=Math.min(HH,Math.round(w*dietro.clientHeight/dietro.clientWidth))}gl.viewport(0,0,w,h);
  if(dietro)S.yaw+=Math.PI;const F=frame();if(dietro)S.yaw-=Math.PI;
  gl.uniform2f(U.res,w,h);gl.uniform1f(U.r0,S.r);gl.uniform1f(U.tanf,Math.tan(S.fov*Math.PI/360));gl.uniform1f(U.time,tau);gl.uniform1f(U.Tm,5600);const w0=S.mode===2?Math.max(.25,1-1/Math.sqrt(S.r)):Math.sqrt(1-1/S.r);gl.uniform1f(U.expo,2.4*w0**2.2)   /* l'occhio si adatta: vicino la luce diventa fortissima */;
  gl.uniform1i(U.mode,S.mode);gl.uniform1i(U.uDisk,S.disk);gl.uniform1i(U.uDop,S.dop);gl.uniform1i(U.uGrid,S.grid);for(const k of['er','et','cx','cy','cz'])gl.uniform3fv(U[k],F[k]);
  gl.drawArrays(gl.TRIANGLES,0,3);
  if(dietro){if(dietro.width!==w||dietro.height!==h){dietro.width=w;dietro.height=h}dietro.getContext('2d').drawImage(cv,0,HH-h,w,h,0,0,w,h)}
}
// ---- numeri
const rsKm=()=>2.95325*S.M,C=299792.458;
function dur(s){const u=[[31557600,'anni'],[86400,'giorni'],[3600,'ore'],[60,'minuti'],[1,'secondi'],[1e-3,'millesimi di s'],[1e-6,'milionesimi di s']];for(const[k,n]of u)if(s>=k)return it(s/k,s/k<10?1:0)+' '+n;return it(s*1e9,1)+' miliardesimi di s'}
function km(k){return k>=1.496e7?it(k/1.495979e8,k>1.5e9?0:1)+' UA':k>=1e6?it(k/1e6,1)+' milioni di km':it(k,k<100?1:0)+' km'}
const slow=()=>{const r=S.r;return S.mode===0?1/Math.sqrt(1-1/r):S.mode===1?1/Math.sqrt(1-1.5/r):r>1?1/(1-1/r):Infinity};

const redsh=()=>S.r<=1&&S.mode===2?0:S.mode===0?Math.sqrt(1-1/S.r):S.mode===1?Math.sqrt(1-1.5/S.r):Math.max(0,1-1/Math.sqrt(S.r));
function numbers(){
  const r=S.r,k=slow(),v=S.mode===0?0:S.mode===1?Math.sqrt(.5/(r-1)):1/Math.sqrt(r),g=(C*1e3)**2*1.8/(rsKm()*1e3)/(rsKm()*1e3)/r**3/9.80665;
  const N=[['Un\'ora tua, vista da lontano',isFinite(k)?(k>9999?'oltre '+it(9999,0)+' ore':it(k,k<10?3:0)+' ore'):'non si vede più'],
   [S.mode===2?'Velocità di caduta':'La tua velocità',S.mode===0?'fermo':it(v*100,1)+'% di c'+(v>=1?' *':'')],
   ['Forza di marea fra testa e piedi',g<1e-3?'non la senti':g>1e4?it(g/1e3,0)+' mila g':it(g,g<10?3:0)+' g'],
   [S.mode===2?'Tempo che ti resta':'Raggio dell\'orizzonte',S.mode===2?dur(2/3*r**1.5*rsKm()/C):km(rsKm())]];
  $('num').innerHTML=N.map(([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`).join('')+(v>=1?'<small style="grid-column:1/-1">* È la velocità con cui, nella descrizione di chi cade, lo spazio stesso scorre verso il centro. Fuori coincide con quella misurata da un osservatore fermo sul posto. Dentro l\'orizzonte nessun osservatore può restare fermo, quindi il valore supera c senza violare la relatività.</small>':'');
  $('sayv').textContent=S.end?'Sei arrivato alla singolarità: qui la teoria smette di valere.':r<1?'Sei dentro. Il cielo che vedi è luce caduta con te: nessun tuo segnale può più uscire.':S.mode===2?(r<1.6?'Stai per passare l\'orizzonte. Non sentirai nessun gradino.':'Cadi senza peso. Davanti il buio cresce, dietro il cielo si allarga.'):S.mode===1?(r<3?'Orbita instabile: la minima spinta ti fa cadere o scappare.':'Giri con il disco. Il lato che ti viene incontro è più azzurro e più luminoso.'):r<1.51&&r>1.49?'Sei sulla sfera della luce. Guarda di lato: potresti vedere la tua nuca.':r<1.3?'Per restare fermo qui servono motori potentissimi. Il cielo si è chiuso in un cerchio sopra di te.':'L\'arco sopra l\'ombra è la parte di disco che sta dietro: la luce ti arriva girando attorno al buco nero.';
  $('vr').textContent=it(r,2)+' rₛ';$('vi').textContent=it(S.inc,1)+'°';$('vf').textContent=it(S.fov,0)+'°';$('vs').textContent='× '+it(2**S.speed,2);$('dist').value=Math.log10(r);$('inc').value=S.inc;$('fov').value=S.fov;
  for(const m of[0,1,2])$('m'+m).setAttribute('aria-pressed',S.mode===m);$('disk').setAttribute('aria-pressed',!!S.disk);$('dop').setAttribute('aria-pressed',!!S.dop);$('grid').setAttribute('aria-pressed',!!S.grid);$('go').textContent=S.mode===2&&S.run?'Ferma la caduta':'Lasciati cadere';
}
// ---- finestre: [chiave, nome, disegno, didascalia]
let ore=0,oreL=0;const cam=[];
const setup=c=>{const k=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*k)||c.height!==Math.round(h*k)){c.width=Math.round(w*k);c.height=Math.round(h*k)}const g=c.getContext('2d');g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,w,h);return[g,w,h]};
const WIN=[
 ['dietro','Dietro di te',c=>draw(c),()=>S.mode===2&&S.r<1?'Il cielo da cui arrivi, ancora visibile.':'Quello che vedresti voltandoti.'],
 ['mappa','Mappa dall\'alto',c=>{const[g,w,h]=setup(c),R=Math.min(w,h)*.46,z=R/Math.max(4,Math.min(13,S.r*1.25)),x=w/2,y=h/2;if(S.disk){g.beginPath();g.arc(x,y,Math.min(12*z,w),0,7);g.arc(x,y,3*z,0,7,true);const G=g.createRadialGradient(x,y,3*z,x,y,12*z);G.addColorStop(0,'rgba(255,170,110,.75)');G.addColorStop(1,'rgba(160,50,25,.10)');g.fillStyle=G;g.fill()}g.setLineDash([3,4]);g.beginPath();g.arc(x,y,1.5*z,0,7);g.strokeStyle=K.oro;g.lineWidth=1.3;g.stroke();g.setLineDash([]);Dot(g,x,y,z,'#000');g.beginPath();g.arc(x,y,z,0,7);g.strokeStyle=K.hot;g.lineWidth=1.8;g.stroke();Ln(g,cam.map(p=>[x+p[0]*z,y+p[1]*z]),K.ac,1.6);const a=S.az,p=[x+S.r*Math.cos(a)*z,y+S.r*Math.sin(a)*z];Dot(g,...p,5.5,'#fff');const d=S.mode===1?a+Math.PI/2:a+Math.PI;if(S.mode)Arr(g,...p,p[0]+22*Math.cos(d),p[1]+22*Math.sin(d),'#fff',2)},()=>`Sei a ${it(S.r,2)} raggi. Il cerchio a tratti è l'orbita della luce.`],
 ['ore','I due orologi',c=>{const[g,w,h]=setup(c),q=(x,t,n,col)=>{const R=Math.min(w*.2,h*.33),y=h*.45;g.beginPath();g.arc(x,y,R,0,7);g.strokeStyle=col;g.lineWidth=3;g.stroke();for(let i=0;i<12;i++){const a=i*Math.PI/6;Ln(g,[[x+R*.86*Math.cos(a),y+R*.86*Math.sin(a)],[x+R*.95*Math.cos(a),y+R*.95*Math.sin(a)]],K.dim,1.5)}const A=(a,l,W)=>Ln(g,[[x,y],[x+l*R*Math.sin(a),y-l*R*Math.cos(a)]],'#fff',W);A(t*Math.PI/6,.5,4);A(t*2*Math.PI,.78,2.5);T(g,n,x,h-10,col,'center',14)};q(w*.27,oreL,'lontano',K.ac);q(w*.73,ore,'il tuo',K.oro)},()=>{const k=slow();return isFinite(k)?`Il tuo va ${it(k,k<10?2:0)} volte più piano.`:'Da lontano il tuo orologio si è fermato.'}],
 ['coni','Il tuo cono di luce',c=>{const[g,w,h]=setup(c),x0=16,X=r=>x0+(w-x0-10)*r/4,y=h-26,r=Math.min(S.r,3.7),H=Math.min(h*.55,(w-x0)*.22);g.fillStyle='#1c0d0a';g.fillRect(X(0),0,X(1)-X(0),y+6);Ln(g,[[X(1),0],[X(1),y+6]],K.hot,1.5,[4,4]);Ln(g,[[X(0),0],[X(0),y+6]],'#fff',3);const a=[Math.max(X(0),X(r)-H),y-Math.min(H,X(r)-X(0))],b=[X(r)+H*(r-1)/(r+1),y-H];g.beginPath();g.moveTo(X(r),y);g.lineTo(...a);if(X(r)-H<X(0))g.lineTo(X(0),y-H);g.lineTo(...b);g.closePath();g.fillStyle='rgba(255,217,138,.7)';g.fill();Dot(g,X(r),y,5,'#fff');T(g,'centro',x0,h-4,K.dim,'left',12);T(g,'orizzonte',X(1)+4,h-4,K.hot,'left',12)},()=>S.r<1?'Tutto il tuo futuro punta al centro.':S.r>3.7?'Lontano: il cono è quasi dritto.':'Più ti avvicini, più si inclina.'],
 ['maree','Le maree su di te',c=>{const[g,w,h]=setup(c),R=Math.min(w,h)*.22,a=Math.min(.9,.6/(1+.3*Math.max(0,S.r-.6)));g.setLineDash([4,5]);g.beginPath();g.arc(w/2,h/2,R,0,7);g.strokeStyle=K.dim;g.lineWidth=1.3;g.stroke();g.setLineDash([]);g.beginPath();g.ellipse(w/2,h/2,R*(1+a*1.2),R*(1-a*.55),0,0,7);g.fillStyle='rgba(156,194,255,.25)';g.fill();g.strokeStyle=K.ac;g.lineWidth=2.5;g.stroke();Arr(g,w/2-R*(1+a*1.2)-4,h/2,w/2-R*(1+a*1.2)-24,h/2,K.hot,2.5);Arr(g,w/2+R*(1+a*1.2)+4,h/2,w/2+R*(1+a*1.2)+24,h/2,K.hot,2.5);T(g,'verso il centro',8,h-6,K.dim,'left',12)},()=>document.body.classList.contains('sem')?'Ti allunga verso il centro e ti stringe ai lati. È la marea.':`Riemann qui: ${it(1/S.r**3,S.r<3?2:5)} in lungo, ${it(-.5/S.r**3,S.r<3?2:5)} di lato (unità 1/rₛ²).`],
 ['colore','La tua luce da lontano',c=>{const[g,w,h]=setup(c),q=redsh(),X=l=>8+(w-16)*(Math.log(l/300)/Math.log(3000/300)),y=h*.3;g.fillStyle='#1d2029';g.fillRect(8,y,w-16,34);const V=[[380,'#7a3cff'],[440,'#3d49ff'],[490,'#22c7ff'],[530,'#3dff6a'],[580,'#ffee3d'],[620,'#ff8a2b'],[700,'#ff2b2b'],[760,'#500']],G=g.createLinearGradient(X(380),0,X(760),0);V.forEach(([l,k])=>G.addColorStop((X(l)-X(380))/(X(760)-X(380)),k));g.fillStyle=G;g.fillRect(X(380),y,X(760)-X(380),34);const l=q>0?550/q:1e9;Ln(g,[[X(550),y-8],[X(550),y+42]],'#fff',1.5,[3,3]);if(l<3000){Ln(g,[[X(l),y-12],[X(l),y+46]],'#fff',4)}T(g,'visibile',X(530),y+62,K.dim,'center',12);T(g,'infrarosso',X(1500),y+62,K.dim,'center',12)},()=>{const q=redsh();return q>0?`Una lampada verde (550 nm) arriva a ${550/q>9999?'oltre 10 000':it(550/q,0)} nm.`:'Non arriva più niente.'}]];
let aperte=['dietro','mappa','ore','colore'],grande=null;try{const a=JSON.parse(localStorage.getItem('rel-finestre'));if(Array.isArray(a))aperte=a}catch(e){}
$('wins').innerHTML=WIN.map(([k,n])=>`<div class="win" id="w-${k}"><h3>${n}</h3><button type="button">Ingrandisci</button><canvas></canvas><p></p></div>`).join('');$('chips').innerHTML=WIN.map(([k,n])=>`<button type="button" data-k="${k}">${n}</button>`).join('');
function layout(){for(const[k]of WIN){const e=$('w-'+k);e.hidden=!aperte.includes(k);e.classList.toggle('big',grande===k);e.querySelector('button').textContent=grande===k?'Riduci':'Ingrandisci'}[...$('chips').children].forEach(b=>b.setAttribute('aria-pressed',aperte.includes(b.dataset.k)));dirty=true;try{localStorage.setItem('rel-finestre',JSON.stringify(aperte))}catch(e){}}
for(const[k]of WIN)$('w-'+k).querySelector('button').onclick=()=>{grande=grande===k?null:k;layout()};[...$('chips').children].forEach(b=>b.onclick=()=>{const k=b.dataset.k;aperte=aperte.includes(k)?aperte.filter(x=>x!==k):[...aperte,k];layout()});
let fw=0;function finestre(){fw++;for(const[k,,f,d]of WIN){if(!aperte.includes(k))continue;if(k==='dietro'&&fw%3)continue;const e=$('w-'+k),c=e.querySelector('canvas');if(c.clientWidth)f(c);const p=e.querySelector('p'),x=d();if(p.textContent!==x)p.textContent=x}}
// ---- tappe guidate
const TAP=[['Da lontano','Eccolo. Il buio al centro è l\'ombra, il disco è gas rovente che gira. L\'arco sopra è la parte di disco che sta dietro, portata a te dalla luce che si piega.',{mode:0,r:14,inc:8,yaw:0,pitch:0,fov:58}],
 ['Sopra il disco','Alzati. Il disco diventa un anello e dentro ne compare uno sottile: è luce che ha girato attorno al buco nero prima di arrivarti.',{mode:0,r:14,inc:62,yaw:0,pitch:0,fov:58}],
 ['In orbita con il gas','Sei nel disco a sei raggi e giri con lui. Il lato che ti viene incontro è più azzurro e più forte. Un\'ora tua è un\'ora e un quarto da lontano.',{mode:1,r:6,inc:6,yaw:0,pitch:0,fov:80}],
 ['L\'ultima orbita stabile','Tre raggi. È il bordo interno del disco: più in là la materia non trova un\'orbita e cade.',{mode:1,r:3.02,inc:4,yaw:0,pitch:0,fov:90}],
 ['La sfera della luce','A un raggio e mezzo la luce gira in cerchio. Il nero occupa metà del cielo. Guardi di lato, lungo il cerchio che la luce percorre.',{mode:0,r:1.5,inc:5,yaw:1.35,pitch:0,fov:100}],
 ['Un passo dall\'orizzonte','Sei fermo a un centesimo di raggio dall\'orizzonte e guardi indietro. Tutto l\'universo è un cerchio luminoso sopra di te, azzurro perché il tuo orologio va dieci volte più piano.',{mode:0,r:1.0102,inc:20,yaw:3.1416,pitch:0,fov:110}],
 ['Lasciati cadere','Spegni i motori. Il peso sparisce. Guarda l\'orologio lontano, e aspetta l\'orizzonte: non succederà niente di speciale.',{mode:2,r:9,inc:8,yaw:0,pitch:0,fov:100,run:true}],
 ['Dentro','Sei dentro. Davanti il buio, dietro il cielo. Il centro non è un luogo dove puoi evitare di andare: è un momento del tuo futuro.',{mode:2,r:.55,inc:8,yaw:3.1416,pitch:0,fov:110,run:false}]];
let volo=null,tap=0;
$('tappe').innerHTML=TAP.map(([n],i)=>`<button type="button">${n}</button>`).join('');
function tappa(i){tap=i;const[,x,d]=TAP[i];$('tdice').textContent=x;[...$('tappe').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));const da={r:S.r,inc:S.inc,yaw:S.yaw%(2*Math.PI),pitch:S.pitch,fov:S.fov};S.run=false;S.end=false;S.mode=d.mode;S.az%=2*Math.PI;cam.length=0;if(calm){Object.assign(S,d);S.r=Math.max(low(),S.r);refresh();return}volo={t:0,da,a:d}}
[...$('tappe').children].forEach((b,i)=>b.onclick=()=>{tappa(i);if(scrollY>innerHeight*.3)scrollTo({top:0,behavior:calm?'auto':'smooth'})});
function low(){return S.mode===0?1.01:S.mode===1?1.52:.045}
function setR(r){S.r=Math.max(low(),Math.min(30,r));S.end=false;refresh()}
function mode(m){volo=null;S.mode=m;S.run=m===1;cam.length=0;setR(S.r)}
const wide=()=>{if(S.fov<100)S.fov=100},refresh=()=>{dirty=true;if(!S.cover)numbers()};
for(const m of[0,1,2])$('m'+m).onclick=()=>{if(m!==2&&S.r<1.6)S.r=m===1?6:3;if(m===2)wide();mode(m)};
$('go').onclick=()=>{volo=null;if(S.mode===2&&S.run)S.run=false;else{if(S.end||S.r<.1)S.r=12;S.mode=2;S.run=true;S.end=false;cam.length=0;wide()}refresh()};
$('home').onclick=()=>{volo=null;ore=oreL=0;tappa(0)};
for(const k of['disk','dop','grid'])$(k).onclick=()=>{S[k]=S[k]?0:1;refresh()};
$('dist').oninput=e=>{volo=null;if(S.mode===2)S.run=false;const r=10**e.target.value;if(S.mode!==2&&r<low())S.mode=2;setR(r)};
$('inc').oninput=e=>{volo=null;S.inc=+e.target.value;refresh()};$('fov').oninput=e=>{volo=null;S.fov=+e.target.value;refresh()};$('speed').oninput=e=>{S.speed=+e.target.value;refresh()};$('mass').onchange=e=>{S.M=+e.target.value;refresh()};
let g0=null;cv.onpointerdown=e=>{volo=null;g0=[e.clientX,e.clientY,S.yaw,S.pitch];cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!g0)return;const k=2*Math.tan(S.fov*Math.PI/360)/cv.clientHeight;S.yaw=g0[2]-(e.clientX-g0[0])*k;S.pitch=Math.max(-1.55,Math.min(1.55,g0[3]+(e.clientY-g0[1])*k));dirty=true};cv.onpointerup=cv.onpointercancel=()=>g0=null;
cv.onkeydown=e=>{const k={ArrowUp:.96,ArrowDown:1.04}[e.key];if(k){e.preventDefault();volo=null;S.run=false;setR(S.r*k)}else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){S.yaw+=e.key==='ArrowLeft'?-.05:.05;dirty=true}};
// ---- tempo; la nitidezza si regola da sola sul computer
let last=0,slowN=0,fastN=0,shown=0,seen=true,on=false;new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(cv);new ResizeObserver(()=>dirty=true).observe(cv);
function loop(t){requestAnimationFrame(loop);const raw=(t-last)/1000,dt=Math.min(.1,raw);last=t;if(document.hidden||!on)return;const k=2**S.speed;let vivo=false;
  if(volo){volo.t=Math.min(1,volo.t+dt/2.4);const u=volo.t,e=u*u*(3-2*u);for(const n of['inc','yaw','pitch','fov'])S[n]=volo.da[n]+(volo.a[n]-volo.da[n])*e;S.r=Math.max(low(),Math.exp(Math.log(volo.da.r)+(Math.log(volo.a.r)-Math.log(volo.da.r))*e));if(u===1){S.run=volo.a.run??S.mode===1;volo=null}vivo=true}
  if(S.run&&S.mode===2){const c=S.r**1.5-1.5*dt*k*1.3;if(c<=.0096){S.r=.045;S.run=false;S.end=true}else S.r=Math.max(.045,c**(2/3));vivo=true}
  if(S.run&&S.mode===1){S.az+=dt*k*2*Math.sqrt(.5/S.r**3)/Math.sqrt(1-1.5/S.r);vivo=true}
  if(S.cover&&!calm){S.az+=dt*.012;S.inc=9+3*Math.sin(t/9000);vivo=true}
  const f=slow();if(!S.end&&!calm){const d=dt*k*.12;if(isFinite(f)){oreL+=d;ore+=d/f}else ore+=d}
  if(S.mode){const p=[S.r*Math.cos(S.az),S.r*Math.sin(S.az)],l=cam[cam.length-1];if(!l||Math.hypot(p[0]-l[0],p[1]-l[1])>.06){cam.push(p);if(cam.length>400)cam.shift()}}
  if(!calm&&S.disk||vivo){tau+=dt*k*2;dirty=dirty||seen}
  if(!S.cover){if(vivo&&t-shown>120||S.end&&shown){shown=S.end?0:t;numbers()}else if(!vivo&&shown){shown=0;numbers()}finestre()}
  if(dirty&&seen){draw();dirty=false;if(raw>.045){slowN++;fastN=0}else if(raw<.022){fastN++;slowN=0}if(slowN>6&&q>.3){q=Math.max(.3,q*.85);slowN=0}if(fastN>90&&q<Math.min(1.25,devicePixelRatio||1)){q=Math.min(1.25,q*1.1);fastN=0}}}
// la stessa vista fa da copertina e da simulatore
let salvato=null;
window.viaggio={S,cv,draw,redsh,q:v=>q=v,tau:v=>tau=v,tappa,
 dove(p){const era=S.cover;on=p==='partenza'||p==='viaggio';S.cover=p==='partenza';if(S.cover){if(!era&&salvato!==null)salvato={...S};volo=null;Object.assign(S,{mode:0,r:15,inc:9,yaw:.10,pitch:-.13,fov:62,run:false,end:false,disk:1,dop:1,grid:0});$('cophero').append(cv)}else if(p==='viaggio'){$('top').prepend(cv);if(era||salvato===null){if(salvato&&salvato.r)Object.assign(S,salvato,{cover:false});salvato={};tappa(tap)}numbers();layout()}dirty=true}};
layout();requestAnimationFrame(loop);
}
