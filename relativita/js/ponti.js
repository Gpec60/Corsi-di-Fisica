// Figure ponte fra una parte e l'altra, mete diverse del viaggio, camminata col dito, figure tutte da trascinare
'use strict';
{
const PI=Math.PI,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),add=(a,b,k=1)=>[a[0]+k*b[0],a[1]+k*b[1],a[2]+k*b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],un=a=>{const n=Math.hypot(...a)||1;return a.map(v=>v/n)};
const sem=()=>document.body.classList.contains('sem');

// ---------- Pitagora con il meno: il triangolo dell'orologio a luce
FIG.meno={h:380,c:[['x','Strada fatta dall\'astronave',0,8,.5,3,v=>it(v,1)+' secondi luce'],['T','Tempo sull\'orologio di bordo',1,6,.5,4,v=>it(v,1)+' s']],
 d(g,w,h,s){const c=Math.hypot(s.x,s.T),x0=Math.max(52,w*.12),y0=h-54,z=Math.min((w-x0-70)/8.2,(h-150)/6.2),X=(a,b)=>[x0+a*z,y0-b*z];
  Ln(g,[X(-.3,s.T),X(8.4,s.T)],'#2b3a63',1.5,[5,6]);for(const q of[1.5,3,4.5,6,7.5])if(Math.abs(q-s.x)>.6)Ln(g,[X(0,0),X(q,s.T)],'#25304d',1.5);
  g.beginPath();g.moveTo(...X(0,0));g.lineTo(...X(s.x,0));g.lineTo(...X(s.x,s.T));g.fillStyle='rgba(156,194,255,.12)';g.fill();
  Ln(g,[X(0,0),X(s.x,0)],K.hot,4);Ln(g,[X(s.x,0),X(s.x,s.T)],K.ac,4);Ln(g,[X(0,0),X(s.x,s.T)],K.oro,4);const q=X(s.x,0);if(s.x>.4)Ln(g,[[q[0]-13,q[1]],[q[0]-13,q[1]-13],[q[0],q[1]-13]],K.dim,1.5);
  const p=X(s.x,s.T);Dot(g,...p,8,'#fff');g.beginPath();g.arc(...p,14,0,7);g.strokeStyle='#fff';g.lineWidth=1.5;g.stroke();
  T(g,'tempo a bordo: '+it(s.T,1),q[0]+10,(q[1]+p[1])/2+5,K.ac,'left',w<480?12:14);T(g,'strada: '+it(s.x,1),(x0+q[0])/2,y0+22,K.hot,'center');const m=X(s.x/2,s.T/2);T(g,'tempo tuo: '+it(c,2),m[0]-12,m[1]-8,K.oro,'right');
  T(g,`${it(c,2)}² − ${it(s.x,1)}² = ${it(s.T,1)}²`,w/2,34,K.ink,'center',24);T(g,`${it(c*c,2)} − ${it(s.x*s.x,2)} = ${it(s.T*s.T,2)}`,w/2,58,K.dim,'center',16)},
 m(s,x,y,w,h){const x0=Math.max(52,w*.12),z=Math.min((w-x0-70)/8.2,(h-150)/6.2);s.x=cl(Math.round((x-x0)/z*2)/2,0,8);return true},dice:'Trascina la punta a destra e a sinistra: cambi chi guarda, non l\'orologio.',
 o(s){const c=Math.hypot(s.x,s.T);return`Per te passano <b>${it(c,2)} secondi</b>, a bordo <b>${it(s.T,1)}</b>. L'astronave va al ${it(s.x/c*100,0)}% della velocità della luce. Chiunque guardi, il tempo suo al quadrato meno la strada al quadrato fa sempre <b>${it(s.T*s.T,2)}</b>.`}};

// ---------- il grafico della macchina che si gira e diventa spaziotempo
FIG.foglio={h:420,anim:1,c:[['f','Gira il foglio',0,1,.005,0,v=>v<.02?'tempo in orizzontale':v>.98?'tempo in verticale':it(v*100,0)+'%'],['v','Velocità dell\'astronave',0,.95,.01,.4,pc]],
 d(g,w,h,s,t){const N=6,z=Math.min((w-130)/N,(h-90)/N),ox=(w-N*z)/2-10,oy=h-44,k=Math.cos(PI*s.f),P=(a,b)=>{const u=(a+b)/2,v=(a-b)/2*k;return[ox+(u+v)*z,oy-(u-v)*z]};
  g.globalAlpha=.25+.75*Math.abs(k);for(let i=0;i<=N;i++){Ln(g,[P(i,0),P(i,N)],i?'#1d2740':K.dim,i?1:2);Ln(g,[P(0,i),P(N,i)],i?'#1d2740':K.dim,i?1:2)}
  Ln(g,[P(0,0),P(N,N)],K.oro,3,[8,6]);Ln(g,[P(0,0),P(N,N*s.v)],K.hot,4);Ln(g,[P(0,0),P(N,0)],'#fff',4);
  const u=still?4:(t*.9)%N;for(const[v,c]of[[1,K.oro],[s.v,K.hot],[0,'#fff']])Dot(g,...P(u,u*v),7,c);for(let i=1;i<=N;i++)Dot(g,...P(i,i*s.v),3.5,K.hot);
  const a=P(N,0),b=P(0,N),su=s.f>.5;T(g,'tempo (secondi)',su?a[0]+4:a[0],su?a[1]-10:a[1]+24,K.ink,su?'left':'right');T(g,'strada (secondi luce)',su?b[0]:b[0]+4,su?b[1]+24:b[1]-10,K.ink,su?'right':'left');g.globalAlpha=1;
  if(Math.abs(k)>.6){const l=P(N*.86,N*.86),f=P(N*.62,0),q=P(N*.8,N*.8*s.v);T(g,'luce',l[0]+(su?-14:-14),l[1]-6,K.oro,'right');T(g,'ferma',su?f[0]-8:f[0],su?f[1]:f[1]-10,'#fff',su?'right':'center');if(s.v>.12&&s.v<.9)T(g,'astronave',q[0]+(su?12:0),q[1]+(su?4:22),K.hot,su?'left':'center')}},
 o:s=>s.f<.5?`È il grafico della macchina: tempo a destra, strada in su. Chi sta fermo è la linea <b>piatta</b>, la luce la diagonale.`:`Lo stesso foglio, girato: tempo in su, strada a destra. Ora chi sta fermo è la linea <b>verticale</b>. La luce è rimasta sulla diagonale. ${s.v>.85?'Quasi alla velocità della luce la linea si appoggia alla diagonale.':'L\'astronave sta in mezzo, sempre più vicina alla verticale che alla luce se va piano.'}`};

// ---------- sommare le velocità
FIG.somma={h:360,anim:1,c:[['u','Velocità dell\'astronave, vista da terra',-.99,1,.01,.6,pc],['w','Velocità della sonda, vista dall\'astronave',-1,1,.01,.6,pc]],
 v:s=>{const d=1+s.u*s.w;return Math.abs(d)<1e-9?0:(s.u+s.w)/d},
 d(g,w,h,s,t){const v=this.v(s),X=q=>w/2+q*(w-60)/4.1,A=62,q=still?.6:(t*.28)%1,L=w-70;
  T(g,'La gara, vista da terra',20,22,K.ink,'left',13);const sg=Math.sign(v)||1,st=sg>0?34:w-34;[[1,K.oro,'luce'],[Math.abs(v),K.hot,'sonda'],[s.u*sg,K.ac,'astronave']].forEach(([b,c,n],i)=>{const y=42+i*24,x=cl(st+sg*b*q*L*.8,8,w-8);Ln(g,[[st,y],[x,y]],c+'55',2);Dot(g,x,y,7,c);T(g,n,cl(x+sg*13,60,w-60),y+5,c,sg>0?'left':'right',13)});
  const y1=170,y2=250,yb=h-52;Ln(g,[[X(-2),yb],[X(2),yb]],K.dim,1.5);for(const k of[-2,-1,0,1,2])T(g,k?it(k,0)+' c':'0',X(k),yb+20,K.dim,'center',13);for(const k of[-1,1])Ln(g,[[X(k),y1-34],[X(k),yb]],K.oro,2,[6,6]);T(g,'velocità della luce',X(1)+8,y1-26,K.oro,'left',12);T(g,'velocità, viste da terra',w-14,h-6,K.dim,'right',12);Ln(g,[[X(0),y1-20],[X(0),yb]],K.line,1.5);
  T(g,'Sommando come con il treno',20,y1-16,K.ink,'left',13);Arr(g,X(0),y1,X(s.u),y1,K.ac,5);Arr(g,X(s.u),y1+9,X(s.u+s.w),y1+9,'#6f93d8',5);const e=Math.abs(s.u+s.w)>1;T(g,it(s.u+s.w,2)+' c',X(s.u+s.w),y1+30,e?'#ff6a5a':K.ac,'center',16);
  T(g,'Come va davvero',20,y2-16,K.ink,'left',13);Arr(g,X(0),y2,X(v),y2,K.hot,6);T(g,it(v,3)+' c',X(v),y2+24,K.hot,'center',16)},
 o(s){const v=this.v(s),g=s.u+s.w;return`Il conto del treno darebbe ${it(g*100,0)}%${Math.abs(g)>1?', <b>più della luce</b>':''}. Da terra si misura <b>${it(v*100,1)}% di c</b>. ${Math.abs(s.w)===1?'La «sonda» è un raggio di luce: va a c per te e per tutti.':'Il conto giusto divide la somma per 1 + '+it(s.u*s.w,2)+'.'} Con il treno a 20 metri al secondo e una camminata a 2, quel numero in più è 0,0000000000000004: per questo il conto di tutti i giorni funziona.`}};

// ---------- due mele e due aerei: perché serve una superficie curva
FIG.mele={h:380,c:[['t','Va avanti',0,1,.005,0,v=>it(v*100,0)+'%'],['a','Quanto sono lontani alla partenza',20,70,1,46,v=>it(v,0)+'°']],s:[['k',[['palla','Aerei sul globo'],['piano','Aerei su un foglio']]]],
 r:s=>1-.667*s.t*s.t,
 d(g,w,h,s){const r=this.r(s),A=s.a*PI/360,cx=w*.25,cy=h-20,H=h-96,R=H/3;
  T(g,'due mele cadono',cx,22,K.ink,'center');T(g,'due aerei vanno dritti verso nord',w*.74,22,K.ink,'center',w<520?11:14);
  g.save();g.beginPath();g.rect(0,30,w*.5,h);g.clip();const G=g.createRadialGradient(cx-R*.3,cy-R*.6,4,cx,cy,R);G.addColorStop(0,'#4d7fd0');G.addColorStop(1,'#142a55');Dot(g,cx,cy,R,G);T(g,'Terra',cx,cy-R*.35,'#fff','center',13);const P=(q,k)=>[cx+q*H*Math.sin(A*k),cy-q*H*Math.cos(A)];
  for(const k of[-1,1]){const p0=[cx+k*H*Math.sin(A),cy-H*Math.cos(A)],p=[cx+k*r*H*Math.sin(A),cy-r*H*Math.cos(A)];Ln(g,[p0,[cx,cy]],'#36456e',1.5,[4,6]);Ln(g,[p0,p],K.hot,3);Dot(g,...p,10,'#d8402f');Dot(g,p[0]-3,p[1]-3,3,'#ff9c86');Ln(g,[[p[0],p[1]-9],[p[0]+3,p[1]-15]],'#8a5a30',2.5)}const y=cy-r*H*Math.cos(A);Ln(g,[[cx-r*H*Math.sin(A),y],[cx+r*H*Math.sin(A),y]],K.oro,2);g.restore();
  const bx=w*.74,by=h*.55,B=Math.min(w*.22,h*.40);
  if(s.k==='palla'){const e=.42,ce=Math.cos(e),se=Math.sin(e),Q=(la,lo)=>{const x=Math.cos(la)*Math.sin(lo),y=Math.sin(la),q=Math.cos(la)*Math.cos(lo);return[bx+x*B,by-(y*ce-q*se)*B,q*ce+y*se]};const G2=g.createRadialGradient(bx-B*.35,by-B*.4,B*.1,bx,by,B);G2.addColorStop(0,'#38558f');G2.addColorStop(1,'#101a33');Dot(g,bx,by,B,G2);
   const cur=(f,c,W)=>{let S=[];const fl=()=>{if(S.length>1)Ln(g,S,c,W);S=[]};for(let i=0;i<=50;i++){const p=Q(...f(i/50));p[2]>-.01?S.push(p):fl()}fl()};for(let i=-2;i<=2;i++)cur(u=>[i*PI/6,u*2*PI-PI],i?'#3f5a94':'#8fa9de',i?1:2);for(let i=0;i<12;i++)cur(u=>[u*PI-PI/2,i*PI/6],'#3f5a94',1);
   const la=Math.acos(r);for(const k of[-1,1]){cur(u=>[u*la,k*A],K.hot,4);const p=Q(la,k*A);Dot(g,p[0],p[1],7,'#fff')}cur(u=>[la,A*(2*u-1)],K.oro,2.5);T(g,'equatore',bx,Q(0,0)[1]+18,'#c6d4f4','center',12)}
  else{const e=B*2*Math.sin(A);g.fillStyle='#1a2338';g.fillRect(bx-B,by-B,2*B,2*B);for(let i=-3;i<=3;i++){Ln(g,[[bx+i*B/3,by-B],[bx+i*B/3,by+B]],'#33466f',1);Ln(g,[[bx-B,by+i*B/3],[bx+B,by+i*B/3]],'#33466f',1)}const y1=by+B*.9-Math.acos(r)/1.24*B*1.7;for(const k of[-1,1]){Ln(g,[[bx+k*e/2,by+B*.9],[bx+k*e/2,y1]],K.hot,4);Dot(g,bx+k*e/2,y1,7,'#fff')}Ln(g,[[bx-e/2,y1],[bx+e/2,y1]],K.oro,2.5)}},
 o(s){const p=this.r(s)*100;return`Distanza fra le mele: <b>${it(p,0)}%</b> di quella iniziale. Distanza fra gli aerei: <b>${s.k==='palla'?it(p,0):100}%</b>. ${s.k==='palla'?'Nessuno li spinge l\'uno verso l\'altro, eppure si avvicinano tutti e due allo stesso modo.':'Su un foglio piatto le strade parallele restano parallele: non assomigliano alle mele.'}`}};
FIG.meno.nome='Triangolo del tempo';

// ---------- quasi come la luce: quattro mete diverse, ognuna nella sua direzione del cielo
const META=[
 {n:'Proxima Centauri',D:4.24,dia:2.3e-8,off:.9,alz:0,e:'la stella più vicina al Sole: una nana rossa. Le due stelle accanto sono Alfa Centauri A e B',c:'nana rossa'},
 {n:'il centro della galassia',D:26e3,dia:30,off:.255,alz:-.22,e:'milioni di stelle attorno a un buco nero di 4,3 milioni di Soli, Sagittarius A*. A occhio nudo la polvere lo nasconde',c:'ammasso e buco nero'},
 {n:'Andromeda',D:2.5e6,dia:152e3,off:2.2,alz:.04,e:'un\'altra galassia a spirale, un po\' più grande della nostra. Nel cielo vero è lunga sei volte la Luna',c:'galassia a spirale'},
 {n:'l\'ammasso della Vergine',D:5.4e7,dia:8e6,off:-.73,alz:1.1,e:'più di mille galassie insieme. Al centro c\'è M87, con il getto lanciato dal suo buco nero',c:'ammasso di galassie'}];
const anni=a=>a>=1e6?it(a/1e6,1)+' milioni di anni':a>=1?it(a,a<10?1:0)+' anni':a*365.25>=1?it(a*365.25,1)+' giorni':a*8766>=1?it(a*8766,1)+' ore':it(a*525960,1)+' minuti',al=a=>a>=1e6?it(a/1e6,1)+' milioni di anni luce':a>=1?it(a,a<10?2:0)+' anni luce':a*365.25>=1?it(a*365.25,1)+' giorni luce':a*8766>=1?it(a*8766,1)+' ore luce':it(a*525960,1)+' minuti luce';
const T0=2.725;let cieli={};
const cieloDi=i=>{skyInit();if(!cieli[i]){const{off:o,alz:a}=META[i],c=Math.cos(o),s=Math.sin(o),C=Math.cos(a),S=Math.sin(a);cieli[i]=sky.map(([z,x,y,T,m])=>{const X=x*c+z*s,Z=-x*s+z*c;return[Z*C+y*S,X,y*C-Z*S,T,m]})}return cieli[i]};
FIG.corsa={h:450,anim:1,s:[['m',[['0','Proxima'],['1','Centro galassia'],['2','Andromeda'],['3','Vergine']]]],c:[['e','Spinta (rapidità)',0,11,.01,0,v=>'γ = '+it(Math.cosh(v),Math.cosh(v)<100?2:0)],['p','Strada già fatta',0,.999,.001,0,v=>it(v*100,1)+'%']],
 d(g,w,h,s,t){const I=+s.m,M=META[I],b=Math.tanh(s.e),G=Math.cosh(s.e),em=Math.exp(-s.e),z=h*.5,cx=w/2,cy=h*.46;g.fillStyle='#000';g.fillRect(0,0,w,h);
  const vero=SC.ok&&SC.frag(g,[0,cy-z,w,h],'cielo',{time:0,G,b,em:Math.max(em,1e-7),ez:1,verso:1,luceE:.6,off:M.off,alz:M.alz});const Tb=th=>T0/(G*(2*Math.sin(th/2)**2*b)+em),Tc=Tb(0);
  if(Tc>650&&!vero){const R=Math.max(8,Math.min(w*.7,z*Math.tan(Math.min(1.35,Math.max(.05,14/G))))),gr=g.createRadialGradient(cx,cy,0,cx,cy,R);for(let i=0;i<=26;i++){const q=Tb(Math.atan(i/26*R/z));gr.addColorStop(i/26,`rgba(${bbody(q)},${cl((q/2400)**4,0,1)*(i<26)})`)}g.fillStyle=gr;g.fillRect(0,0,w,h)}
  g.save();if(vero)g.globalCompositeOperation='lighter';for(const[c0,sy,sz,Ts,m]of cieloDi(I)){const den=1+b*c0,c=(c0+b)/den,sn=Math.sqrt(Math.max(0,1-c0*c0))/(G*den),D=G*den;if(c<.1)continue;const r0=Math.max(1e-9,Math.sqrt(1-c0*c0)),X=cx+z*sy/r0*sn/c,Y=cy-z*sz/r0*sn/c;if(X<0||X>w||Y<0||Y>h)continue;const Tm=Ts*D,vv=Tm>4e4?Math.max(0,1-Math.log10(Tm/4e4)*1.1):1,Q=(.25+3*m)*Math.min(16,D**2)*vv;if(Q<.02)continue;g.fillStyle=`rgba(${bbody(Tm)},${Math.min(1,Q)})`;g.beginPath();g.globalAlpha=vero?.3:1;g.arc(X,Y,vero?Math.min(1.7,.5+Math.sqrt(Q)*.3):Math.min(3.2,.8+Math.sqrt(Q)*.55),0,7);g.fill()}g.globalAlpha=1;g.restore();
  // la meta, con la grandezza apparente vera: tan(θ'/2) = tan(θ/2)·e^−η
  const res=M.D*(1-s.p),th=Math.atan(M.dia/2/res),t2=2*Math.atan(Math.tan(th/2)*em),Rm=Math.min(h*.44,z*Math.tan(Math.min(1.2,t2))),vv=cl(1-Math.log10(Math.max(1,em>0?1/em/12:1))/1.1,0,1);
  if(Rm>3&&vv>0&&SC.ok){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=vv;SC.frag(g,[cx-Rm*1.15,cy-Rm*1.15,Rm*2.3,Rm*2.3],'meta',{time:t%1e3,tipo:I,vicino:s.p});g.restore()}else if(vv>0){g.globalAlpha=vv;Dot(g,cx,cy,I?2.2:2.6,I?'#ffe2b8':'#ff9a66');g.globalAlpha=1}if(vero)SC.alone(g,w,h,.3);
  const rr=Math.max(15,Math.min(Rm+8,h*.40));g.beginPath();g.arc(cx,cy,rr,0,7);g.strokeStyle='rgba(255,217,138,.75)';g.lineWidth=1.5;g.setLineDash([4,5]);g.stroke();g.setLineDash([]);
  // riquadro del telescopio
  const q=Math.min(w*.155,82),qx=w-q-14,qy=q+34;g.save();g.beginPath();g.arc(qx,qy,q,0,7);g.fillStyle='#000';g.fill();g.clip();if(SC.ok)SC.frag(g,[qx-q,qy-q,2*q,2*q],'meta',{time:t%1e3,tipo:I,vicino:s.p});g.restore();g.beginPath();g.arc(qx,qy,q,0,7);g.strokeStyle=K.oro;g.lineWidth=2;g.stroke();Ln(g,[[cx+rr*.9,cy-rr*.4],[qx-q*.96,qy+q*.25]],'rgba(255,217,138,.4)',1);T(g,'la meta al telescopio',w-14,20,K.ink,'right',13);T(g,M.c,qx,qy+q+18,K.oro,'center',13);
  T(g,M.n[0].toUpperCase()+M.n.slice(1),14,24,K.ink,'left',18);T(g,al(M.D),14,44,K.dim);
  const y=h-24,W=w-32,R=1-s.p;g.shadowColor='#000';g.shadowBlur=5;T(g,'strada che resta, misurata da terra: '+al(res),16,y-34,'#d6d9e2','left',13);T(g,'strada che resta, misurata da bordo: '+al(res/G),16,y-4,'#d6d9e2','left',13);g.shadowBlur=0;g.fillStyle='#ffffff22';g.fillRect(16,y-28,W,6);g.fillRect(16,y+2,W,6);g.fillStyle='#aab0c4';g.fillRect(16,y-28,W*R,6);g.fillStyle=K.hot;g.fillRect(16,y+2,Math.max(2,W*R/G),6)},
 o(s){const G=Math.cosh(s.e),b=Math.tanh(s.e),M=META[+s.m],r=M.D*(1-s.p),ch=`<br><span class="dim">Meta: ${M.e}.</span>`;if(s.e<.02)return`Fermo. Restano <b>${al(r)}</b>.${ch}`;const e2=1/(2*G*G),q=T0*Math.exp(s.e);return`Per arrivare: <b>${anni(r/G/b)} a bordo</b>, ${anni(r/b)} a terra. ${G>40?`Ti mancano ${it(e2*299792458,e2*3e8>1?0:3)} m/s per la velocità della luce.`:`Velocità ${it(b*100,2)}% di c.`} ${sem()&&q<650?'':`Fondo cosmico davanti a te: ${it(q,q<100?1:0)} K${q>4500&&q<7500?', come la superficie del Sole':q>12000?', ormai ultravioletto':''}.`}${ch}`}};
VERO.corsa='Immagine: la luminosità è adattata, come fa la pupilla. Dentro il cerchio tratteggiato la meta ha la grandezza che avrebbe davvero; nel riquadro è ingrandita da un telescopio. Le quattro mete stanno in direzioni diverse, per questo cambia anche lo sfondo.';

// ---------- la passeggiata: tocca un punto e ci vai, trascina e giri
{const F=FIG.cammina,{SUP,nor}=CAMMINO;F.s[1]=['cam',[['fuori','Da fuori'],['dietro','Dietro di te']]];F.st={yaw:.22,pit:.6,oy:0,op:0};F.dice='<b>Tocca un punto</b> e ci cammini. <b>Trascina</b> per girare la vista. Un tocco sui pulsanti fa un passo, tenendo premuto non ti fermi.';
 F.step=function(s,dt){const S=SUP[s.S];if(s.auto){let d=(s.nl?1.1:1.5)*dt,q;const a=s.auto;while(d>0&&s.auto){if(!(q=a[0])){s.auto=null;s.tg=null;if(s.nl)s.fin={d:this.dist(s),n:s.nl};s.va=0;s.up();break}
    if(q[0]==='g'){const k=Math.min(d,q[1]);for(let i=0;i<4;i++)this.go(s,k/4);q[1]-=k;d-=k;if(q[1]<1e-9)a.shift()}
    else if(q[0]==='r'){const k=Math.min(d*2.2,q[1]);this.turn(s,k*(q[2]||1));q[1]-=k;d-=k/2.2;if(q[1]<1e-9)a.shift()}
    else{const n=nor(S,s.P),w=add(q[1],s.P,-1),D=Math.hypot(...w);if(D<.03||(q[2]-=d)<0){a.shift();continue}const e=un(add(w,n,-dot(w,n))),k=Math.atan2(dot(cr(n,s.H),e),dot(s.H,e));this.turn(s,cl(k,-4.5*dt,4.5*dt));if(Math.abs(k)<.3)for(let i=0;i<4;i++)if(s.auto)this.go(s,Math.min(d,D)/4);d=0}}}
  else{if(s.key.l)this.turn(s,1.6*dt);if(s.key.r)this.turn(s,-1.6*dt);if(s.key.f)for(let i=0;i<4;i++)this.go(s,.9*dt/4);if(s.key.b)for(let i=0;i<4;i++)this.go(s,-.9*dt/4)}
  // la telecamera segue chi cammina, così non sparisce dietro la palla
  if((s.auto||s.key.f||s.key.b)&&S){s.oy*=.95;s.op*=.95;if(S.chiusa){const u=un(s.P),y=Math.atan2(s.P[1],s.P[0]);let k=((y-s.yaw+PI)%(2*PI)+2*PI)%(2*PI)-PI;const f=[Math.cos(s.yaw)*Math.cos(s.pit),Math.sin(s.yaw)*Math.cos(s.pit),Math.sin(s.pit)];if(dot(f,u)<.82){s.yaw+=k*.05*(1-Math.abs(u[2])*.8);s.pit+=(cl(Math.asin(cl(u[2],-1,1)),-1.2,1.2)-s.pit)*.05}}}};
 const B0=F.B;F.B=function(s,k,on){if(k==='q'||k==='t'||k==='z'){s.tg=null;return B0.call(this,s,k,on)}s.nl=0;s.tg=null;const ora=performance.now();if(on){if(s.key[k])return;s.g0=[ora,s.len,s.gir];B0.call(this,s,k,true);return}const era=s.key[k];B0.call(this,s,k,false);
  if(era&&s.g0&&ora-s.g0[0]<230&&!Object.values(s.key).some(Boolean)){if(k==='f')s.auto=[['g',Math.max(.01,.3-(s.len-s.g0[1]))]];else if(k==='l'||k==='r')s.auto=[['r',Math.max(.01,PI/12-Math.abs(s.gir-s.g0[2])),k==='l'?1:-1]];if(s.auto)s.va=1}};
 F.m=function(s,x,y,w,h,ph){if(ph===0){s.gr=[x,y,s.yaw,s.pit,s.oy||0,s.op||0,0];return}const G=s.gr,dx=x-G[0],dy=y-G[1];if(!SUP[s.S]){if(Math.abs(dx)>6)this.turn(s,(dx-G[6])/120);G[6]=dx;return true}if(s.cam==='fuori'){s.yaw=G[2]-dx/140;s.pit=cl(G[3]+dy/140,-1.35,1.4)}else{s.oy=G[4]-dx/130;s.op=cl(G[5]+dy/160,-.62,.6)}return true};
 F.tap=function(s,x,y,w,h){const S=SUP[s.S];s.fin=null;s.nl=0;s.key={};
  if(!S){const R=Math.min(w,h)*.485,X=(x-w/2)/R,Y=(h/2-y)/R,r=Math.hypot(X,Y);if(r<.03)return;const k=Math.atan2(-X,Y);s.auto=[['r',Math.abs(k),Math.sign(k)],['g',2*Math.atanh(Math.min(r,.95))]];s.va=1;return}
  if(!s.pr)return;let b=null,m=1e9;const u0=S.U[0],u1=S.U[S.U.length-1],v0=S.V[0],v1=S.V[S.V.length-1];for(let i=0;i<=70;i++)for(let j=0;j<=130;j++){const p=S.X(u0+(u1-u0)*i/70,v0+(v1-v0)*j/130),q=s.pr(p);if(q[2]<.1)continue;if(S.chiusa||s.S==='cilindro'){if(dot(nor(S,p),add(s.cE,p,-1))<0)continue}const d=Math.hypot(q[0]-x,q[1]-y)+q[2]*3;if(d<m){m=d;b=p;var dd=Math.hypot(q[0]-x,q[1]-y)}}
  if(b&&dd<46){s.tg=b;s.auto=[['v',b,14]];s.va=1}};
 const d0=F.d;F.d=function(g,w,h,s,t){d0.call(this,g,w,h,s,t);if(s.tg&&s.pr&&SUP[s.S]){const p=s.pr(add(s.tg,nor(SUP[s.S],s.tg),.02));if(p[2]>.1){g.beginPath();g.ellipse(p[0],p[1],11,7,0,0,7);g.strokeStyle='#ffe27a';g.lineWidth=2.5;g.stroke()}}};
}

// ---------- il righello della carta: porti in giro un cerchietto vero
{const F=FIG.regoli,d0=F.d,o0=F.o;F.st={q:[.62,.24]};F.ch=s=>{s.q=s.k==='s'?[.62,.24]:s.k==='p'?[.7,.45]:[.36,.5]};
 F.m=(s,x,y,w,h)=>{s.q=[cl(x/w,.02,.98),cl(y/h,.03,.97)];return true};F.dice='Trascina il cerchietto bianco: è sempre lo stesso cerchio vero, portato in un altro punto.';
 const dove=(s,w,h)=>{const x=s.q[0]*w,y=s.q[1]*h;if(s.k==='s'){const l=cl((h/2-y)/(h-20)*180,-86,86);return{x,y:h/2-l/180*(h-20),l,a:8/360*(w-20)/Math.cos(l*PI/180),b:8/180*(h-20)}}if(s.k==='p'){const r=cl((x-40)/(w-54)*6,.3,6);return{x:40+r/6*(w-54),y,r,a:.22/6*(w-54),b:.22/r/6.283*(h-50)}}const r=cl((x-30)/(w-44)*6,1.005,6),f=Math.sqrt(1-1/r);return{x:30+r/6*(w-44),y:h*.5,r,f,a:26*f,b:26}};
 F.d=function(g,w,h,s){d0.call(this,g,w,h,s);const e=dove(s,w,h);g.beginPath();g.ellipse(e.x,e.y,Math.max(1.5,e.a),Math.max(1.5,e.b),0,0,7);g.fillStyle='rgba(255,255,255,.30)';g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke();if(s.k==='b')Ln(g,[[e.x,h*.5-46],[e.x,h*.5-46-40*e.f]],'#fff',6);s.w=w;s.h=h};
 F.qui=s=>{const e=dove(s,s.w||600,s.h||360);return s.k==='s'?`Qui, a ${it(Math.abs(e.l),0)}° di latitudine, un grado verso est vale <b>${it(111.2*Math.cos(e.l*PI/180),0)} km</b>. Un grado verso nord vale sempre 111 km.`:s.k==='p'?`Qui, a distanza r = ${it(e.r,2)}, girare di un grado sposta di <b>${it(e.r*PI/180*100,1)} cm</b> se r è in metri.`:`Qui, a r = ${it(e.r,2)} rₛ, un metro di carta sono <b>${it(1/e.f,2)} metri</b> veri. Mentre lontano passa un secondo, qui ne passano <b>${it(e.f,2)}</b>.`};F.dove=dove;
 F.o=function(s){return F.qui(s)+'<br>'+o0.call(this,s)}}

// ---------- ogni figura si muove anche col dito
const passo=(F,s,k,v)=>{const c=F.c.find(q=>q[0]===k);v=cl(Math.round(v/c[4])*c[4],c[2],c[3]);v=+v.toFixed(6);if(v===s[k])return;s[k]=v;if(F.ch)F.ch(s,k)};
const rel=(dice,kx,ky)=>({dice,m(s,x,y,w,h,ph){if(ph===0){s.tk=[x,y,s[kx],s[ky]];return}if(!s.tk)return;if('va' in s&&(kx==='p'||kx==='q'))s.va=0;const L=k=>{const c=this.c.find(q=>q[0]===k);return c[3]-c[2]},dx=(x-s.tk[0])/w*1.15,dy=(s.tk[1]-y)/h*1.15;if(ky){passo(this,s,kx,s.tk[2]+dx*L(kx));passo(this,s,ky,s.tk[3]+dy*L(ky))}else passo(this,s,kx,s.tk[2]+(dx+dy)*L(kx));return true}});
const ass=(dice,k,f)=>({dice,m(s,x,y,w,h){passo(this,s,k,f(x,y,w,h,s));return true}});
Object.assign(TOCCO,{
 film:rel('Trascina di lato per mandare il filmato avanti e indietro.','p'),
 chi:rel('Trascina a destra o a sinistra per far camminare più in fretta, in avanti o verso la coda.','p'),
 grafico:rel('Trascina in su o a destra per andare più veloce, in giù per rallentare, fermarti e tornare indietro.','v'),
 pita:rel('Trascina: di lato cambi il lato b, in su e in giù il lato a.','b','a'),
 valle:{dice:'Trascina la pallina in alto o in basso e lasciala andare.',m(s,x,y,w,h){passo(this,s,'A',(h-46-y)/(h-90));s.tz=performance.now()/1e3;return true}},
 pend:{dice:'Trascina il punto bianco lungo la curva, o avvicinagli quello arancione.',m(s,x,y,w,h,ph){const X=(x-20)/((w-40)/11);if(ph===0)s.tk=Math.abs(X-s.x)<=Math.abs(X-s.x-s.q)||s.q<.3?'x':'q';passo(this,s,s.tk,s.tk==='x'?X:X-s.x);return true}},
 michelson:rel('Trascina di lato per aumentare o togliere il vento.','v'),
 causa:{dice:'Trascina B: più è in basso, più il segnale è veloce. Trascina altrove e fai correre l\'osservatore.',m(s,x,y,w,h,ph){const z=Math.min(w,h)/8.2,oy=h*.66,bx=w*.36+2.6*z,by=oy-2.6/s.u*z;if(ph===0)s.tk=[x,s.b,Math.hypot(x-bx,y-by)<44];if(!s.tk)return;if(s.tk[2])passo(this,s,'u',2.6/Math.max(.5,(oy-y)/z));else if(ph)passo(this,s,'b',s.tk[1]+(x-s.tk[0])/w*2);return true}},
 orologio:rel('Trascina di lato per cambiare la velocità dell\'orologio.','b'),
 foglio:rel('Trascina di lato per girare il foglio.','f'),somma:rel('Trascina: di lato cambi l\'astronave, in su e in giù la sonda.','u','w'),mele:rel('Trascina di lato per far cadere le mele e volare gli aerei.','t'),
 treno:rel('Trascina di lato per far passare il treno.','t'),gemelli:rel('Trascina: di lato allontani la stella, in su vai più veloce.','D','b'),
 nave:rel('Trascina di lato per accelerare.','b'),corsa:rel('Trascina: di lato avanzi lungo la strada, in su acceleri.','p','e'),
 wigner:{dice:'Trascina le punte delle due frecce azzurre.',m(s,x,y,w,h,ph){const X=(x-w*.3)/100,Y=(h/2+8-y)/100,a=s.a*PI/180;if(ph===0)s.tk=Math.hypot(X-s.b1,Y)<Math.hypot(X-s.b2*Math.cos(a),Y-s.b2*Math.sin(a))?1:2;if(s.tk===1)passo(this,s,'b1',X);else{passo(this,s,'b2',Math.hypot(X,Y));passo(this,s,'a',Math.abs(Math.atan2(Math.max(0,Y),X))*180/PI)}return true}},
 energia:ass('Trascina il punto lungo la curva.','b',(x,y,w)=>(x-54)/(w-74)),campo:rel('Trascina di lato per far muovere l\'altro osservatore.','b'),
 sforzo:rel('Trascina di lato per girare il quadratino.','a'),
 riccibola:rel('Trascina: a destra metti materia dentro la palla, in su avvicini una massa da fuori.','R','W'),
 ascensore:rel('Trascina di lato per dare più o meno motore.','a'),materia:rel('Trascina di lato per metterti in moto.','b'),nube:rel('Trascina di lato per far cadere la nube.','t'),
 orbita:rel('Trascina: di lato allontani l\'orbita, in su la allunghi.','a','f'),luce:ass('Trascina il raggio bianco più vicino o più lontano dal buco nero.','b',(x,y,w,h)=>(h/2-y)/Math.min(w/17,h/13)),
 coni:ass('Trascina il cono giallo verso l\'orizzonte.','r',(x,y,w)=>(x-44)/(w-64)*6.6),kerr:rel('Trascina di lato per farlo ruotare di più.','a'),raggikerr:rel('Trascina di lato per farlo ruotare di più.','a'),
 onda:rel('Trascina: di lato l\'ampiezza +, in su l\'ampiezza ×.','p','x'),universo:rel('Trascina: di lato aggiungi energia oscura, in su materia.','l','m'),gps:ass('Trascina il punto: cambi la quota del satellite.','h',(x,y,w)=>(x-50)/(w-66)*4e4),
 rotta:rel('Trascina: di lato cambi direzione, in su vai più lontano.','q','L'),
 nascita:rel('Trascina: di lato aggiungi massa, in su scaldi la nube.','M','T'),fusione:rel('Trascina di lato per passare da una reazione all\'altra.','n'),
 legame:ass('Trascina il punto lungo la curva.','A',(x,y,w)=>cl((x-46)/(w-66),0,1)**2*238),vita:rel('Trascina di lato per far scorrere la vita della stella.','p'),
 morte:ass('Trascina il punto sul grafico: aggiungi o togli massa.','m',(x,y,w)=>(x-50)/(w*.52-50)*5),collasso:rel('Trascina di lato per far scorrere il tempo sulla superficie.','q')});
for(const[k,t]of Object.entries({minkowski:'Trascina A e B dove vuoi.',quadri:'Trascina le punte delle frecce.',basi:'Trascina le punte delle tre frecce.',covettore:'Trascina la punta della freccia o il cerchio ω.',polari:'Trascina il punto.',christoffel:'Trascina il punto.',ondaluce:'Trascina per girare l\'onda.',levicivita:'Trascina per girare il cubo.',geodetiche:'Trascina per girare la superficie.',sfera:'Trascina per girare la palla.',superficie:'Trascina per girare la superficie.',bianchi:'Trascina per girare il cubo.',imbuto:'Trascina per girare l\'imbuto.',chirp:'Trascina per girare la scena.'}))if(FIG[k])FIG[k].dice=t;
// testi che prima dicevano di trascinare in fondo alla spiegazione: ora c'è una riga apposta
for(const k of['geodetiche','sfera','superficie']){const o=FIG[k].o;FIG[k].o=function(s){return o.call(this,s).replace(/ Trascina [^.]*\./,'')}}

Object.assign(GUIDA,{
meno:[['Il triangolo dell\'orologio a luce. In altezza il tempo di bordo, alla base la strada, il lato lungo è il tuo tempo.',{x:3,T:4}],['Un altro osservatore lo vede correre di più: strada e tempo si allungano tutti e due…',{x:7.5,T:4}],['…e uno che ci sta seduto sopra non vede strada. Il conto finale è sempre 16.',{x:0,T:4}]],
foglio:[['Questo grafico lo conosci: tempo a destra, strada in su. Chi è fermo fa una linea piatta.',{f:0,v:.4}],['Ora giro il foglio, senza cambiare niente di quello che c\'è scritto.',{f:1}],['Tempo in su: chi è fermo adesso è una linea verticale.',{f:1,v:0}],['Più veloce, più inclinata. La diagonale della luce non la supera nessuno.',{f:1,v:.95}]],
somma:[['Astronave a 60%, sonda lanciata in avanti a 60%. Sommando come sul treno si supererebbe la luce.',{u:.6,w:.6}],['Più veloci tutte e due: la somma vera si avvicina alla luce e non la tocca.',{u:.9,w:.9}],['Al posto della sonda, un raggio di luce: va a c per l\'astronave e a c per te.',{u:.6,w:1}],['A velocità piccole i due conti coincidono: è il treno della prima lezione.',{u:.05,w:.03}]],
mele:[['Due mele partono ferme, una accanto all\'altra. Due aerei partono dall\'equatore verso nord, paralleli.',{t:0,k:'palla'}],['Vanno avanti. Nessuno sterza, nessuno li spinge di lato, eppure si avvicinano.',{t:1}],['Su un foglio piatto gli aerei resterebbero paralleli. Le mele no: allora il foglio giusto per loro non è piatto.',{t:1,k:'piano'}]]});
GUIDA.corsa=[['Sei fermo davanti a Proxima, la stella più vicina. Nel riquadro la vedi al telescopio.',{m:'0',e:0,p:0}],['γ = 10: le stelle si raccolgono davanti, la strada si accorcia di dieci volte.',{e:3}],['γ ≈ 1000: le stelle sono uscite dal visibile e <b>si accende il fondo cosmico</b>.',{e:7.6}],['γ ≈ 11 000: anche lui diventa ultravioletto, tutto il cielo è un punto.',{e:10}],['Fermati e cambia meta: il centro della galassia. È dietro la fascia di polvere della Via Lattea.',{m:'1',e:0,p:0}],['Andromeda, un\'altra galassia. Si vede già da qui, grande e debole.',{m:'2',e:0,p:0}],['Mettiti a tre quarti della strada: cresce.',{m:'2',p:.8}],['L\'ammasso della Vergine: più di mille galassie, lontano dalla fascia della Via Lattea.',{m:'3',p:0}]];
GUIDA.cammina[0]=['Sei su una sfera. Tocca un punto davanti a te e ci cammini. La freccia gialla mantiene la sua direzione.',{S:'sfera'}];
}
