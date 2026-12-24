// Figure da muovere. Ogni figura: h altezza, c cursori [chiave,nome,min,max,passo,valore,formato], s scelte [chiave,[[valore,nome]...]], d disegno, o testo sotto, m trascinamento
'use strict';
const it=(v,d=2)=>Number(v).toLocaleString('it-IT',{maximumFractionDigits:d,minimumFractionDigits:0});
const K={bg:'#05060a',ink:'#f3f1ec',dim:'#a7abba',line:'#363a47',ac:'#9cc2ff',hot:'#ff8f66',me:'#ffffff',b:'#6f93d8',oro:'#ffd98a'};
const gam=b=>1/Math.sqrt(1-b*b),pc=v=>it(v*100,1)+'% di c';
const T=(g,s,x,y,c=K.ink,a='left',z=14)=>{g.fillStyle=c;g.font=z+'px "Instrument Sans",system-ui,sans-serif';g.textAlign=a;g.fillText(s,x,y)};
const Ln=(g,P,c,w=1.5,dash=[])=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.strokeStyle=c;g.lineWidth=w;g.setLineDash(dash);g.stroke();g.setLineDash([])};
const Dot=(g,x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill()};
const Arr=(g,x,y,X,Y,c,w=2)=>{const a=Math.atan2(Y-y,X-x),l=Math.hypot(X-x,Y-y);if(l<2)return;Ln(g,[[x,y],[X,Y]],c,w);g.beginPath();g.moveTo(X,Y);g.lineTo(X-9*Math.cos(a-.4),Y-9*Math.sin(a-.4));g.lineTo(X-9*Math.cos(a+.4),Y-9*Math.sin(a+.4));g.fillStyle=c;g.fill()};
const mat=(M,f=v=>it(v,3))=>'<div class="mx" style="grid-template-columns:repeat('+M[0].length+',minmax(0,1fr))">'+M.flat().map(v=>`<span class="${Math.abs(v)>5e-4?'d':''}">${Math.abs(v)<5e-4?'0':f(v)}</span>`).join('')+'</div>';

// ---------- RISTRETTA
FIG.orologio={h:270,anim:1,c:[['b','Velocità dell\'orologio',0,.98,.01,.6,pc]],
 d(g,w,h,s,t){const G=gam(s.b),L=130,y0=h-50,c=110,T0=2*L/c,path=s.b*c*T0*G,tt=(t%(Math.max(4,T0*G+1)));
  const clock=(x,p,col)=>{Ln(g,[[x-26,y0],[x+26,y0]],K.ink,4);Ln(g,[[x-26,y0-L],[x+26,y0-L]],K.ink,4)};
  clock(56);const f=(tt%T0)/T0,u=f<.5?2*f:2-2*f;Ln(g,[[56,y0],[56,y0-L]],K.line,2);Dot(g,56,y0-L*u,6,K.hot);T(g,'fermo',56,y0+24,K.dim,'center');
  const z=Math.min(1,(w-190)/Math.max(1,path)),x0=140,X=q=>x0+q*z;const P=[[X(0),y0],[X(path/2),y0-L],[X(path),y0]];Ln(g,P,K.line,2);const q=Math.min(1,tt/(T0*G)),x=X(path*q),yy=y0-L*(q<.5?2*q:2-2*q);
  g.globalAlpha=.35;clock(X(0));g.globalAlpha=1;clock(x);Ln(g,q<.5?[P[0],[x,yy]]:[P[0],P[1],[x,yy]],K.hot,2.5);Dot(g,x,yy,6,K.hot);T(g,'in moto',x,y0+24,K.dim,'center');},
 o:s=>`γ = <b>${it(gam(s.b),3)}</b>. Quando l'orologio in moto segna 1 secondo, il tuo ne ha segnati <b>${it(gam(s.b),2)}</b>.`};

FIG.minkowski={h:430,c:[['b','Velocità del secondo osservatore',-.9,.9,.01,.5,pc]],st:{A:[1.5,1],B:[-1.5,2]},
 geo:(w,h)=>({z:Math.min(w,h)/9,ox:w/2,oy:h*.62}),
 d(g,w,h,s){const{z,ox,oy}=this.geo(w,h),X=(x,t)=>[ox+x*z,oy-t*z],G=gam(s.b),b=s.b,R=14;
  Ln(g,[X(-R,-R),X(R,R)],K.hot,1.5,[6,6]);Ln(g,[X(-R,R),X(R,-R)],K.hot,1.5,[6,6]);
  for(let k=-9;k<=9;k++){const e=(xp,tp)=>X(G*(xp+b*tp),G*(tp+b*xp));Ln(g,[e(k,-R),e(k,R)],k?'#1d2a49':K.b,k?1:2.2);Ln(g,[e(-R,k),e(R,k)],k?'#1d2a49':K.b,k?1:2.2)}
  Arr(g,...X(0,-3),...X(0,Math.min(5,oy/z-.3)),K.ink,2);Arr(g,...X(-4.3,0),...X(Math.min(4.3,w/2/z-.2),0),K.ink,2);T(g,'ct: il tuo tempo',ox+8,18);T(g,'x: il tuo spazio',Math.min(w-8,ox+4.3*z),oy+20,K.ink,'right');T(g,'luce',Math.max(6,X(-3.5,3.5)[0]-34),X(-3.5,3.5)[1]+4,K.hot,'left',13);
  const e=(xp,tp)=>X(G*(xp+b*tp),G*(tp+b*xp)),a1=e(0,3.1/G),a2=e(3.4/G,0);T(g,'ct′',a1[0]+8,a1[1],K.ac);T(g,'x′',a2[0],a2[1]-8,K.ac);
  for(const[k,c]of[['A',K.me],['B',K.me]]){const p=X(...s[k]);Dot(g,...p,8,c);T(g,k,p[0]+13,p[1]-9,c,'left',16)}},
 o(s){const G=gam(s.b),f=([x,t])=>[G*(x-s.b*t),G*(t-s.b*x)],A=f(s.A),B=f(s.B),dt=s.B[1]-s.A[1],dx=s.B[0]-s.A[0],S=dx*dx-dt*dt,dp=B[1]-A[1];
  return`Δs² = −c²Δt² + Δx² = <b>${it(S,2)}</b>, uguale per tutti: intervallo di tipo <b>${Math.abs(S)<.04?'luce':S>0?'spazio':'tempo'}</b>. Per te cΔt = ${it(dt,2)}, per l'altro cΔt′ = ${it(dp,2)}${dt*dp<-1e-6?': l\'ordine dei due eventi si è <b>invertito</b>, e può succedere solo se nessun segnale li collega':''}.`},
 m(s,x,y,w,h,ph){const{z,ox,oy}=this.geo(w,h),p=[(x-ox)/z,(oy-y)/z],q=k=>Math.hypot(p[0]-s[k][0],p[1]-s[k][1]);if(ph===0){s.grab=q('A')<q('B')?'A':'B';if(q(s.grab)>.9)s.grab=null}if(s.grab){s[s.grab]=p;return true}}};

FIG.treno={h:300,c:[['b','Velocità del treno',.1,.98,.01,.8,pc],['t','Istante',0,1,.005,.5,v=>it(v*100,0)+'%']],
 d(g,w,h,s){const G=gam(s.b),L=100,l=L/G,z=(w-40)/330,X=x=>20+(x+115)*z;
  const row=(y,Lt,Lg,xt,tit,A,B)=>{T(g,tit,20,y-46,K.dim);g.fillStyle='#24345c';g.fillRect(X(0),y-34,Lg*z,62);T(g,'galleria '+it(Lg,0)+' m',X(Lg/2),y+48,K.dim,'center');g.fillStyle=K.hot;g.fillRect(X(xt-Lt),y-14,Lt*z,26);T(g,'treno '+it(Lt,0)+' m',X(xt-Lt/2),y-20,K.ink,'center')};
  const tot=L+l,x1=-10+s.t*(tot+20);row(78,l,L,x1,'Visto dalla galleria');
  // sistema del treno: la galleria (corta l) viene incontro al treno lungo L
  const xt=-10+s.t*(L+l+20);const y=218;T(g,'Visto dal treno',20,y-46,K.dim);const tx=60,gx=tx+10-s.t*(L+l+20);g.fillStyle='#24345c';g.fillRect(X(gx),y-34,l*z,62);T(g,'galleria '+it(l,0)+' m',X(gx+l/2),y+48,K.dim,'center');g.fillStyle=K.hot;g.fillRect(X(tx-L),y-14,L*z,26);T(g,'treno '+it(L,0)+' m',X(tx-L/2),y-20,K.ink,'center')},
 o(s){const l=100/gam(s.b);return`Tutti e due misurano 100 m da fermi. Per la galleria il treno è lungo ${it(l,1)} m e per un attimo <b>sta tutto dentro</b>. Per il treno è la galleria a misurare ${it(l,1)} m, e il muso <b>esce prima</b> che la coda sia entrata. Hanno ragione entrambi: "nello stesso momento" dipende da chi guarda.`}};

FIG.gemelli={h:400,c:[['b','Velocità di crociera',.1,.99,.01,.8,pc],['D','Distanza della stella',1,20,.1,4.3,v=>it(v,1)+' anni luce']],
 d(g,w,h,s){const T0=2*s.D/s.b,z=(h-50)/T0,ox=Math.max(50,w*.28),oy=h-24,zx=Math.min(z,(w-ox-90)/s.D),X=(x,t)=>[ox+x*zx,oy-t*z],G=gam(s.b),tau=T0/G,W=t=>t<T0/2?s.b*t:s.b*(T0-t);
  Ln(g,[X(0,0),X(0,T0)],K.ink,3);Ln(g,[X(0,0),X(s.D,T0/2),X(0,T0)],K.hot,3);const st=Math.max(1,Math.ceil(T0/28));
  for(let k=0;k<=T0;k+=st)Dot(g,...X(0,k),3.2,K.ink);for(let k=0;k<=tau;k+=st){const t=k*G,x=W(t);if(z/zx<1.02)Ln(g,[X(x,t),X(0,t+x)],'#4a5f94',1);Dot(g,...X(x,t),3.6,K.hot)}
  T(g,'tempo ↑   spazio →',ox-10,h-4,K.dim,'left',12);T(g,'chi resta: '+it(T0,1)+' anni',ox-10,16,K.ink,'center');const m=X(s.D,T0/2);T(g,'chi parte:',m[0]+12,m[1]-4,K.hot);T(g,it(tau,1)+' anni',m[0]+12,m[1]+14,K.hot)},
 o(s){const T0=2*s.D/s.b;return`Al ritorno chi è partito è più giovane di <b>${it(T0-T0/gam(s.b),2)} anni</b>. I puntini sono i compleanni, le righe sottili i segnali di auguri mandati ogni anno.`}};

const B3=(bx,by)=>{const b2=bx*bx+by*by,G=1/Math.sqrt(1-b2),k=b2?(G-1)/b2:0;return[[G,-G*bx,-G*by],[-G*bx,1+k*bx*bx,k*bx*by],[-G*by,k*bx*by,1+k*by*by]]};
const MM=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((a,v,k)=>a+v*B[k][j],0)));
const wig=(b1,b2,a)=>{const L=MM(B3(b2*Math.cos(a),b2*Math.sin(a)),B3(b1,0)),G=L[0][0],v=[-L[0][1]/G,-L[0][2]/G],R=MM(L,B3(-v[0],-v[1]));return{L,G,v,R,th:Math.atan2(R[2][1],R[1][1])}};
FIG.wigner={h:290,c:[['b1','Prima spinta, lungo x',0,.98,.01,.8,pc],['b2','Seconda spinta',0,.98,.01,.8,pc],['a','Angolo fra le due',0,180,1,90,v=>it(v,0)+'°']],
 d(g,w,h,s){const o=wig(s.b1,s.b2,s.a*Math.PI/180),cx=w*.3,cy=h/2+8,z=100;Ln(g,[[cx-z,cy],[cx+z,cy]],K.line);Ln(g,[[cx,cy-z],[cx,cy+z]],K.line);g.beginPath();g.arc(cx,cy,z,0,7);g.strokeStyle=K.line;g.stroke();
  Arr(g,cx,cy,cx+s.b1*z,cy,K.b,3);const a=s.a*Math.PI/180;Arr(g,cx,cy,cx+s.b2*z*Math.cos(a),cy-s.b2*z*Math.sin(a),K.b,3);Arr(g,cx,cy,cx+o.v[0]*z,cy-o.v[1]*z,K.hot,4);T(g,'velocità composta',cx,20,K.hot,'center');
  const X=w*.73,R=54,sq=(th,c,d)=>{const P=[[1,1],[-1,1],[-1,-1],[1,-1],[1,1]].map(([x,y])=>[X+R*(x*Math.cos(th)-y*Math.sin(th)),cy-R*(x*Math.sin(th)+y*Math.cos(th))]);Ln(g,P,c,2.5,d);Ln(g,[[X,cy],[X+R*Math.cos(th),cy-R*Math.sin(th)]],c,2.5,d)};sq(0,K.dim,[5,5]);sq(o.th,K.ac,[]);T(g,'gli assi sono girati',X,20,K.ac,'center')},
 o(s){const o=wig(s.b1,s.b2,s.a*Math.PI/180);return`Velocità finale ${pc(Math.hypot(...o.v))}, γ = ${it(o.G,3)}. Rotazione di Wigner: <b>${it(o.th*180/Math.PI,2)}°</b>. La matrice Λ₂Λ₁ su (ct, x, y):${mat(o.L)}Se non è simmetrica, non è un boost puro.`}};

let sky=null;const skyInit=()=>{if(sky)return;let q=7;const r=()=>(q=(q*16807)%2147483647)/2147483647;sky=Array.from({length:1500},()=>{const z=2*r()-1,a=6.2832*r(),k=Math.sqrt(1-z*z);return[z,k*Math.cos(a),k*Math.sin(a),3200+11000*r()**2,r()**5]})};
const bbody=T=>{T=Math.max(900,Math.min(40000,T))/100;const c=v=>Math.max(0,Math.min(255,v))|0;return[T<=66?255:c(329.7*(T-60)**-.1332),T<=66?c(99.47*Math.log(T)-161.1):c(288.1*(T-60)**-.0755),T>=66?255:T<=19?0:c(138.5*Math.log(T-10)-305)]};
FIG.nave={h:380,c:[['b','Velocità dell\'astronave',0,.995,.001,.8,pc]],s:[['dir',[['1','Avanti'],['0','Di lato'],['-1','Indietro']]]],
 d(g,w,h,s){skyInit();g.fillStyle='#000';g.fillRect(0,0,w,h);const z=h*.45,dir=+s.dir,b=s.b,G=gam(b),vero=SC.ok&&SC.frag(g,[0,0,w,h],'cielo',{time:0,G,b,em:1/(G*(1+b)),ez:.5/.45,verso:dir,luceE:.6,off:0,alz:0});g.save();if(vero)g.globalCompositeOperation='lighter';
  for(const[cx,sy,sz,T0,m]of sky){const c=(cx+b)/(1+b*cx),k=Math.sqrt(Math.max(0,(1-c*c)/Math.max(1e-9,1-cx*cx))),D=G*(1+b*cx),y=sy*k,q=sz*k;let f,u;if(dir){f=c*dir;u=y*dir}else{f=y;u=c}if(f<.12)continue;const X=w/2+z*u/f,Y=h/2-z*q/f;if(X<0||X>w||Y<0||Y>h)continue;const I=(.25+3*m)*Math.min(20,D**2.5),[r,gg,bl]=bbody(T0*D);g.fillStyle=`rgba(${r},${gg},${bl},${Math.min(1,I)})`;g.beginPath();g.globalAlpha=vero?.3:1;g.arc(X,Y,vero?Math.min(1.7,.5+Math.sqrt(I)*.3):Math.min(3.4,.8+Math.sqrt(I)*.6),0,7);g.fill()}g.restore();if(vero)SC.alone(g,w,h,.3);
  T(g,dir?dir>0?'davanti a te':'dietro di te':'di lato: la prua è a destra',14,h-14,K.ink)},
 o(s){const b=s.b,D=Math.sqrt((1+b)/(1-b));return`Davanti le frequenze sono moltiplicate per <b>${it(D,2)}</b>, dietro per ${it(1/D,2)}. Le stelle che stavano a 90° ora ti appaiono a <b>${it(Math.acos(b)*180/Math.PI,1)}°</b> dalla prua: il cielo si raccoglie in avanti.`}};

FIG.energia={h:300,c:[['b','Velocità',0,.999,.001,.8,pc]],
 d(g,w,h,s){const x0=54,y0=h-34,X=b=>x0+b*(w-x0-20),Y=e=>y0-e*(y0-16)/4;Ln(g,[[x0,10],[x0,y0],[w-10,y0]],K.dim);for(let e=0;e<=4;e++){T(g,String(e),x0-10,Y(e)+5,K.dim,'right');Ln(g,[[x0,Y(e)],[w-20,Y(e)]],'#18223c',1)}for(const b of[0,.25,.5,.75,1])T(g,it(b,2)+' c',X(b),y0+20,K.dim,'center');
  const C=f=>{const P=[];for(let b=0;b<.99995;b+=b<.95?.01:.0005){const e=f(b);if(e>4.2)break;P.push([X(b),Y(e)])}return P};Ln(g,C(b=>b*b/2),K.b,2,[6,5]);Ln(g,C(b=>gam(b)-1),K.hot,3);T(g,'energia di movimento, in unità di mc²',x0+8,20,K.dim,'left',13);T(g,'Newton: ½mv²',X(.38),Y(.36),K.b);T(g,'Einstein: (γ − 1)mc²',X(.9)-8,Y(2.7),K.hot,'right');Dot(g,X(s.b),Y(Math.min(4,gam(s.b)-1)),7,K.me)},
 o(s){const e=(gam(s.b)-1)*8.98755e16/3.6e12;return`Per portare 1 kg a questa velocità servono <b>${e>=1000?it(e/1000,1)+' TWh':it(e,1)+' GWh'}</b>, cioè ${it(gam(s.b)-1,2)} volte la sua energia a riposo (${it(8.98755e16/3.6e15,1)} TWh).`}};

FIG.campo={h:250,c:[['b','Velocità lungo x',-.95,.95,.01,.6,pc],['ey','Campo elettrico Ey/c',-1,1,.05,0,v=>it(v,2)],['bz','Campo magnetico Bz',-1,1,.05,.6,v=>it(v,2)]],
 F:s=>[[0,0,s.ey,0],[0,0,s.bz,0],[-s.ey,-s.bz,0,0],[0,0,0,0]],
 L:b=>{const G=gam(b);return[[G,-G*b,0,0],[-G*b,G,0,0],[0,0,1,0],[0,0,0,1]]},
 tr(s){const L=this.L(s.b);return MM(MM(L,this.F(s)),L[0].map((_,j)=>L.map(r=>r[j])))},
 d(g,w,h,s){const F=this.tr(s),dr=(cx,E,B,t)=>{const cy=h/2+16,z=62;T(g,t,cx,20,K.dim,'center');Ln(g,[[cx-80,cy],[cx+80,cy]],K.line);Arr(g,cx-30,cy,cx-30,cy-Math.max(-1.5,Math.min(1.5,E))*z,K.hot,4);T(g,'Ey '+it(E,2),cx-30,h-8,K.hot,'center');const r=Math.min(30,Math.abs(B)*24);g.beginPath();g.arc(cx+40,cy,Math.max(2,r),0,7);g.strokeStyle=K.ac;g.lineWidth=3;g.stroke();if(B>0)Dot(g,cx+40,cy,4,K.ac);else if(B<0){const q=r*.7;Ln(g,[[cx+40-q,cy-q],[cx+40+q,cy+q]],K.ac,2);Ln(g,[[cx+40-q,cy+q],[cx+40+q,cy-q]],K.ac,2)}T(g,'Bz '+it(B,2),cx+40,h-8,K.ac,'center')};
  dr(w*.25,s.ey,s.bz,'per te');dr(w*.75,F[0][2],F[1][2],'per chi si muove')},
 o(s){const F=this.tr(s),I=(e,b)=>e*e-b*b;return`F′ = Λ F Λᵀ:${mat(F)}Invariante E²/c² − B²: ${it(I(s.ey,s.bz),3)} per te, ${it(I(F[0][2],F[1][2]),3)} per l'altro. ${s.ey===0&&s.bz?'Tu vedi solo un magnete, l\'altro vede anche un campo elettrico.':''}`}};

// ---------- GENERALE
const GMc=4.4350e-3,RE=6371; // GM/c² della Terra in metri, raggio in km
const gps=h=>{const r=(RE+h)*1e3,k=86400e6;return[GMc*(1/(RE*1e3)-1/r)*k,-GMc/(2*r)*k]};
FIG.gps={h:300,c:[['h','Quota del satellite',200,40000,50,20200,v=>it(v,0)+' km']],
 d(g,w,h,s){const x0=50,X=q=>x0+q/40000*(w-x0-16),Y=v=>h*.62-v*(h*.52)/60;for(let v=-30;v<=60;v+=30){Ln(g,[[x0,Y(v)],[w-16,Y(v)]],v?'#18223c':K.dim,1);T(g,it(v,0),x0-8,Y(v)+5,K.dim,'right')}T(g,'microsecondi al giorno',x0+4,14,K.dim);T(g,'quota del satellite, da 0 a 40 000 km →',w-16,h-6,K.dim,'right',13);
  const C=f=>{const P=[];for(let q=200;q<=40000;q+=200)P.push([X(q),Y(f(gps(q)))]);return P};Ln(g,C(a=>a[0]),K.b,2,[6,5]);Ln(g,C(a=>a[1]),K.hot,2,[6,5]);Ln(g,C(a=>a[0]+a[1]),K.me,3);const a=gps(s.h);Dot(g,X(s.h),Y(a[0]+a[1]),7,K.me);T(g,'gravità',w-20,Y(gps(38000)[0])-10,K.b,'right');T(g,'velocità',w-20,Y(gps(38000)[1])+22,K.hot,'right')},
 o(s){const a=gps(s.h),t=a[0]+a[1];return`Gravità più debole: ${it(a[0],1)} µs al giorno. Velocità: ${it(a[1],1)}. Totale <b>${it(t,1)} µs al giorno</b>. Senza correggerlo, la posizione sbaglierebbe di circa ${it(Math.abs(t)*.299792,1)} km ogni giorno.`}};

FIG.sfera={h:400,c:[['a','Apertura del triangolo',10,180,1,90,v=>it(v,0)+'°'],['p','Punto del percorso',0,1,.005,1,v=>it(v*100,0)+'%']],st:{ry:-.5,rx:.42},
 d(g,w,h,s){const R=Math.min(w,h)*.43,cx=w/2,cy=h/2,A=s.a*Math.PI/180,cr=Math.cos(s.ry),sr=Math.sin(s.ry),cq=Math.cos(s.rx),sq=Math.sin(s.rx),P=(th,ph)=>[Math.sin(th)*Math.cos(ph),Math.sin(th)*Math.sin(ph),Math.cos(th)],pr=v=>{const x=v[0]*cr-v[1]*sr,y=v[0]*sr+v[1]*cr;return[cx+R*y,cy-R*(v[2]*cq-x*sq),x*cq+v[2]*sq]};
  const gr=g.createRadialGradient(cx-R*.3,cy-R*.4,R*.1,cx,cy,R);gr.addColorStop(0,'#263b6c');gr.addColorStop(1,'#101a33');g.beginPath();g.arc(cx,cy,R,0,7);g.fillStyle=gr;g.fill();
  const cur=(f,c,W)=>{let S=[];const fl=()=>{if(S.length>1)Ln(g,S,c,W);S=[]};for(let i=0;i<=60;i++){const p=pr(f(i/60));if(p[2]>-.01)S.push(p);else fl()}fl()};
  for(let k=1;k<6;k++)cur(u=>P(k*Math.PI/6,u*6.2832),'#31477c',1);for(let k=0;k<12;k++)cur(u=>P(u*Math.PI,k*Math.PI/6),'#31477c',1);
  cur(u=>P(u*Math.PI/2,0),K.hot,3);cur(u=>P(Math.PI/2,u*A),K.hot,3);cur(u=>P(u*Math.PI/2,A),K.hot,3);
  const at=u=>{const L=Math.PI+A,q=u*L;return q<Math.PI/2?[q,0]:q<Math.PI/2+A?[Math.PI/2,q-Math.PI/2]:[Math.max(0,L-q),A]};
  const vec=(u,c,W)=>{const[th,ph]=at(u),p=P(th,ph),e=[Math.cos(th)*Math.cos(ph),Math.cos(th)*Math.sin(ph),-Math.sin(th)],a=pr(p),b=pr(p.map((v,i)=>v+.3*e[i]));if(a[2]>-.05)Arr(g,a[0],a[1],b[0],b[1],c,W)};
  for(let u=0;u<s.p-.02;u+=1/14)vec(u,'#8ea6d8',1.6);vec(0,K.dim,3);vec(s.p,K.me,4)},
 m(s,x,y,w,h,ph){if(ph===0)s.g=[x,y,s.ry,s.rx];else if(s.g){s.ry=s.g[2]+(x-s.g[0])/160;s.rx=Math.max(-1.4,Math.min(1.4,s.g[3]+(y-s.g[1])/160));return true}},
 o:s=>`La freccia bianca non ruota mai durante il viaggio, eppure torna girata di <b>${it(s.a,0)}°</b>. L'area del triangolo, su una sfera di raggio 1, è ${it(s.a*Math.PI/180,3)}: <b>lo stesso angolo in radianti</b>. Trascina la sfera per girarla.`};

FIG.rotta={h:330,c:[['q','Direzione di partenza',0,360,1,45,v=>it(v,0)+'° da nord'],['L','Distanza',1000,40000,100,15000,v=>it(v,0)+' km']],
 go(s){let th=(90-46.06)*Math.PI/180,ph=13.24*Math.PI/180;const q=s.q*Math.PI/180,n=600,d=s.L/RE/n;let u=-Math.cos(q),v=Math.sin(q)/Math.sin(th);const P=[[th,ph]],f=(t,p,u,v)=>[u,v,Math.sin(t)*Math.cos(t)*v*v,-2*Math.cos(t)/Math.sin(t)*u*v];
  for(let i=0;i<n;i++){const y=[th,ph,u,v],a=(k,c)=>f(...y.map((z,j)=>z+c*d*k[j])),k1=f(...y),k2=a(k1,.5),k3=a(k2,.5),k4=a(k3,1);[th,ph,u,v]=y.map((z,j)=>z+d/6*(k1[j]+2*k2[j]+2*k3[j]+k4[j]));P.push([th,ph])}return P},
 d(g,w,h,s){const X=l=>w/2+l/360*(w-20),Y=b=>h/2-b/180*(h-20);for(let l=-180;l<=180;l+=30)Ln(g,[[X(l),Y(90)],[X(l),Y(-90)]],l?'#1d2a49':K.b,1);for(let b=-90;b<=90;b+=30)Ln(g,[[X(-180),Y(b)],[X(180),Y(b)]],b?'#1d2a49':K.b,1);T(g,'equatore',X(-178),Y(0)-6,K.dim);
  let S=[],o=null;for(const[t,p]of this.go(s)){let l=((p*180/Math.PI+180)%360+360)%360-180;if(o!==null&&Math.abs(l-o)>180){Ln(g,S,K.hot,3);S=[]}S.push([X(l),Y(90-t*180/Math.PI)]);o=l}Ln(g,S,K.hot,3);Dot(g,X(13.24),Y(46.06),6,K.me);T(g,'Udine',X(13.24)+10,Y(46.06)-8)},
 o(s){const P=this.go(s),[t,p]=P[P.length-1],l=((p*180/Math.PI+180)%360+360)%360-180;return`Vai sempre dritto, senza mai girare il volante, e arrivi a ${it(Math.abs(90-t*180/Math.PI),1)}° ${t<Math.PI/2?'nord':'sud'}, ${it(Math.abs(l),1)}° ${l>0?'est':'ovest'}. Sulla carta la linea è curva perché è curva la Terra. È l'equazione delle geodetiche, integrata passo per passo.`}};

FIG.nube={h:380,c:[['t','Tempo di caduta',0,1,.005,.6,v=>it(v*100,0)+'%']],
 d(g,w,h,s){const cx=w*.5,cy=h-46,R=30;const D=8.6,z=(h-96)/D;Dot(g,cx,cy,R*.7,'#33508f');T(g,'pianeta',cx+30,cy+6,K.dim);
  const f=(x,y)=>{let r=Math.hypot(x,y),r0=r,v=0,n=400,dt=s.t*13.5/n;for(let i=0;i<n;i++){const a=-1/(r*r*.35)*.35;v+=a*dt;r+=v*dt;if(r<1.2)return 1.2/r0}return r/r0};
  const P=[],Q=[];for(let i=0;i<=40;i++){const a=i/40*6.2832,x=1.15*Math.sin(a),y=7.2+1.15*Math.cos(a),k=f(x,y);P.push([cx+x*z,cy-y*z]);Q.push([cx+x*k*z,cy-y*k*z])}Ln(g,P,K.dim,1.5,[5,5]);const k=f(0,7.2);g.beginPath();Q.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fillStyle='rgba(185,208,255,.25)';g.fill();Q.forEach((p,i)=>i%2||Dot(g,...p,3.5,K.ac));Dot(g,cx,cy-7.2*k*z,4,K.me);this.r=s.r=[(Q[0][1]-Q[20][1])/(-2.3*z),(Q[10][0]-Q[30][0])/(2.3*z)]},
 o(){const r=this.r||[1,1];return`Lunghezza ${it(r[0]*100,0)}%, larghezza ${it(r[1]*100,0)}% di quella iniziale. Ogni granello è in caduta libera e non sente nulla: la gravità che resta, quella che nessun ascensore può cancellare, è la <b>deformazione</b>.`}};

FIG.imbuto={h:380,s:[['k',[['s','Schwarzschild'],['w','Cunicolo di Ellis']]]],c:[['e','Inclinazione',5,85,1,24,v=>it(v,0)+'°']],st:{a:.4},
 d(g,w,h,s){const e=s.e*Math.PI/180,z=Math.min(w/15,h/11),cx=w/2,cy=s.k==='s'?h*.32:h*.5,f=s.k==='s'?r=>2*Math.sqrt(Math.max(0,r-1)):r=>Math.asinh(Math.sqrt(Math.max(0,r*r-1))),p=(r,a,q)=>[cx+r*Math.cos(a+s.a)*z,cy+r*Math.sin(a+s.a)*Math.sin(e)*z-q*Math.cos(e)*z];
  const Rm=7,top=f(Rm);for(const sg of s.k==='s'?[1]:[1,-1])for(let i=0;i<=16;i++){const r=1+(Rm-1)*(i/16)**1.7,P=[];for(let k=0;k<=72;k++)P.push(p(r,k/72*6.2832,s.k==='s'?f(r)-top:sg*f(r)));Ln(g,P,i?'#54709f':K.hot,i?1:3)}
  for(const sg of s.k==='s'?[1]:[1,-1])for(let k=0;k<24;k++){const P=[];for(let i=0;i<=30;i++){const r=1+(Rm-1)*(i/30)**2;P.push(p(r,k/24*6.2832,s.k==='s'?f(r)-top:sg*f(r)))}Ln(g,P,'#54709f',1)}
  T(g,s.k==='s'?'orizzonte':'gola',cx+z*1.2,(s.k==='s'?cy+top*Math.cos(e)*z:cy)+5,K.hot)},
 m(s,x,y,w,h,ph){if(ph===0)s.g=[x,s.a];else if(s.g){s.a=s.g[1]-(x-s.g[0])/160;return true}},
 o:s=>s.k==='s'?'Lo spazio attorno a una massa, fotografato in un istante: le distanze misurate <b>lungo la superficie</b> sono quelle vere. È il paraboloide di Flamm, z = 2√(r<sub>s</sub>(r − r<sub>s</sub>)). L\'altezza non esiste, serve solo a disegnare.':'Due universi uniti da una gola. È una metrica possibile, ma per tenerla aperta serve <b>energia negativa</b>: verificalo nell\'officina.'};

const orb=(a,b)=>{const D=(1-1/a)/(a*a)-(1-1/b)/(b*b),L2=(1/a-1/b)/D;return D>0&&L2>0?{L2,E2:(1-1/a)*(1+L2/(a*a))}:null};
FIG.orbita={h:400,c:[['a','Punto più vicino',2.2,20,.05,6,v=>it(v,2)+' rₛ'],['f','Quanto è allungata',1,6,.05,3,v=>'× '+it(v,2)]],
 run(s){const a=s.a,b=a*s.f,o=orb(a,Math.max(b,a*1.0005));if(!o)return null;const F=u=>-u+1/(2*o.L2)+1.5*u*u;let u=1/a,v=0,ph=0;const P=[[u,0]],d=.01;let per=null,fall=false;for(let i=0;i<6000;i++){const k1=F(u),k2=F(u+d/2*v),k3=F(u+d/2*v+d*d/4*k1),k4=F(u+d*v+d*d/2*k2),v0=v;const un=u+d*v+d*d/6*(k1+k2+k3);v+=d/6*(k1+2*k2+2*k3+k4);u=un;ph+=d;P.push([u,ph]);if(u>1){fall=true;break}if(per===null&&v0>0&&v<=0&&i>5)per=ph-d+d*v0/(v0-v)}return{P,per,o,fall}},
 d(g,w,h,s){const R=this.run(s),W=w>560?w*.62:w,b=s.a*s.f,z=Math.min(W,h)*.46/Math.max(b,3),cx=W/2,cy=h/2;Dot(g,cx,cy,z,'#000');g.beginPath();g.arc(cx,cy,z,0,7);g.strokeStyle=K.hot;g.lineWidth=2;g.stroke();
  if(!R){T(g,'Nessuna orbita chiusa così: troppo vicina.',cx,30,K.hot,'center');return}
  Ln(g,R.P.map(([u,p])=>[cx+Math.cos(p)/u*z,cy-Math.sin(p)/u*z]),K.ac,1.6);Dot(g,cx+s.a*z,cy,5,K.me);
  if(w>560){const x0=W+30,X=r=>x0+Math.log(r)/Math.log(80)*(w-x0-10),V=r=>(1-1/r)*(1+R.o.L2/(r*r)),lo=Math.min(V(2.2),R.o.E2)-.04,hi=Math.max(1.02,R.o.E2,...[1.5,2,2.5,3].map(V))+.02,Y=e=>h-36-(e-lo)/(hi-lo)*(h-70);const P=[];for(let r=1.05;r<80;r*=1.02){const e=V(r);if(e>lo-.2)P.push([X(r),Math.max(20,Math.min(h-36,Y(e)))])}Ln(g,P,K.b,2);Ln(g,[[X(s.a),Y(R.o.E2)],[X(b),Y(R.o.E2)]],K.hot,3);T(g,'potenziale efficace',x0,16,K.dim);for(const r of[1,3,10,30])T(g,String(r),X(r),h-18,K.dim,'center');T(g,'distanza, in rₛ',w-6,h-2,K.dim,'right',12)}},
 o(s){const R=this.run(s);if(!R||!R.per)return'Avvicina o allontana il punto più vicino.';const p=2*s.a*s.f/(1+s.f),d=(R.per-2*Math.PI)*180/Math.PI;return R.fall?'Questa orbita finisce dentro.':`A ogni giro il punto più vicino avanza di <b>${it(d,1)}°</b>. La formula di Einstein per campi deboli, Δφ = 3πr<sub>s</sub>/p, darebbe ${it(3*Math.PI/p*180/Math.PI,1)}°: buona da lontano, scarsa da vicino.`}};

FIG.onda={h:300,anim:1,c:[['p','Ampiezza +',0,.5,.01,.35,v=>it(v,2)],['x','Ampiezza ×',0,.5,.01,0,v=>it(v,2)],['f','Sfasamento fra le due',0,90,1,90,v=>it(v,0)+'°']],
 d(g,w,h,s,t){const cx=w/2,cy=h/2,R=h*.29,a=s.p*Math.cos(t*2.2),b=s.x*Math.cos(t*2.2-s.f*Math.PI/180);g.beginPath();g.arc(cx,cy,R,0,7);g.strokeStyle=K.line;g.stroke();const P=[];for(let i=0;i<=24;i++){const q=i/24*6.2832,x=Math.cos(q),y=Math.sin(q);P.push([cx+R*(x+.5*(a*x+b*y)*2*.7),cy-R*(y+.5*(b*x-a*y)*2*.7)])}Ln(g,P,'#54709f',1.5);P.forEach(p=>Dot(g,...p,5,K.ac));T(g,'l\'onda ti viene incontro',14,h-12,K.dim)},
 o:s=>s.x>0&&s.p>0&&s.f>60?'Le due polarizzazioni sfasate fanno <b>girare</b> la deformazione: è l\'onda di due buchi neri visti dall\'alto.':'I granelli sono liberi e fermi nelle loro coordinate: è la <b>distanza</b> fra loro che cambia. LIGO misura questo, con ampiezza 10⁻²¹ invece che ½.'};

const cosmo=s=>{const m=s.m,l=s.l,k=1-m-l,H=1/(977.8/s.H),f=a=>m/a+l*a*a+k,A=[];let age=0;const N=20000;for(let i=0;i<N;i++){const a=(i+.5)/N,q=f(a);if(q<=0){age=NaN;break}age+=1/N/Math.sqrt(q)}age/=H;let a=1e-4,t=0,dir=1;const st=.02;while(t<70&&a>0&&a<12){A.push([t,a]);const q=f(a);if(dir>0&&q<1e-3&&a>.5&&l<=0)dir=-1;a+=dir*H*Math.sqrt(Math.max(1e-6,q))*st*(a<.01?.05:1);t+=st*(a<.01?.05:1)}return{A,age}};
FIG.universo={h:330,c:[['m','Materia Ωₘ',0,3,.005,.315,v=>it(v,3)],['l','Energia oscura Ω_Λ',-.5,1.2,.005,.685,v=>it(v,3)],['H','Espansione oggi H₀',55,80,.1,67.4,v=>it(v,1)+' km/s/Mpc']],
 d(g,w,h,s){const{A,age}=cosmo(s),x0=44,y0=h-34,X=t=>x0+t/50*(w-x0-14),Y=a=>y0-a*(y0-14)/4;Ln(g,[[x0,10],[x0,y0],[w-10,y0]],K.dim);for(let t=0;t<=50;t+=10)T(g,String(t),X(t),y0+20,K.dim,'center');for(let a=1;a<4;a++){T(g,String(a),x0-10,Y(a)+5,K.dim,'right');Ln(g,[[x0,Y(a)],[w-14,Y(a)]],'#18223c',1)}Ln(g,A.filter(([t,a])=>t<50&&a<4).map(([t,a])=>[X(t),Y(a)]),K.hot,3);if(age){Ln(g,[[X(age),Y(1)],[X(age),y0]],K.dim,1,[4,4]);Dot(g,X(age),Y(1),7,K.me);T(g,'oggi',X(age)+12,Y(1)+18)}T(g,'grandezza dell\'universo (oggi = 1)',x0+8,20,K.dim,'left',13);T(g,'miliardi di anni dal Big Bang',w-14,y0-8,K.dim,'right',13)},
 o(s){const{A,age}=cosmo(s),e=A[A.length-1];return isNaN(age)?'Con questi numeri un Big Bang non c\'è mai stato.':`Età dell'universo: <b>${it(age,2)} miliardi di anni</b>. Curvatura Ω<sub>k</sub> = ${it(1-s.m-s.l,3)}. ${e[1]<.1&&e[0]>1?'Questo universo ricollassa dopo '+it(e[0],0)+' miliardi di anni.':s.l>0?'L\'espansione finisce per accelerare.':'L\'espansione rallenta per sempre.'}`}};

const isco=a=>{const f=(1-a*a)**(1/3),Z=1+f*((1+a)**(1/3)+(1-a)**(1/3)),Y=Math.sqrt(3*a*a+Z*Z),q=Math.sqrt((3-Z)*(3+Z+2*Y));return[3+Y-q,3+Y+q]};
FIG.kerr={h:360,c:[['a','Rotazione a/M',0,.998,.001,.9,v=>it(v,3)]],
 d(g,w,h,s){const z=Math.min(w/6.4,h/4.8),cx=w/2,cy=h/2,a=s.a,rp=1+Math.sqrt(1-a*a),rm=1-Math.sqrt(1-a*a),C=(f,c,W,fill)=>{const P=[];for(let i=0;i<=120;i++){const t=i/120*6.2832,r=f(t),R=Math.sqrt(r*r+a*a);P.push([cx+z*R*Math.sin(t),cy-z*r*Math.cos(t)])}if(fill){g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fillStyle=fill;g.fill()}Ln(g,P,c,W)};
  C(t=>1+Math.sqrt(Math.max(0,1-(a*Math.cos(t))**2)),K.hot,2.5,'rgba(255,157,122,.18)');C(()=>rp,K.ink,2.5,'#000');C(()=>rm,K.dim,1.5);if(a>.05){Dot(g,cx-a*z,cy,4,K.ac);Dot(g,cx+a*z,cy,4,K.ac)}Ln(g,[[cx,10],[cx,h-10]],K.line,1,[4,5]);T(g,'asse di rotazione',cx+8,18,K.dim);T(g,'ergosfera',cx+z*2.3,cy-z*.9,K.hot);T(g,'orizzonte',cx+8,cy-z*rp-6,K.ink);if(a>.3)T(g,'singolarità ad anello',cx,cy+22,K.ac,'center')},
 o(s){const[p,r]=isco(s.a),q=1+Math.sqrt(1-s.a*s.a);const e=1-Math.sqrt(1-2/(3*p));return`Orizzonte a ${it(q,3)} M. Ultima orbita stabile: <b>${it(p,2)} M</b> girando con il buco nero, ${it(r,2)} M contro. La materia che cade libera il <b>${it(e*100,1)}%</b> della sua massa in energia: la fusione dell'idrogeno ne libera lo 0,7%.`}};

