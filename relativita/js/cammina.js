// La passeggiata sulle superfici. La direzione viene trasportata in modo parallelo a ogni passo; la bussola è un angolo rispetto ad essa.
'use strict';
{
const add=(a,b,k=1)=>[a[0]+k*b[0],a[1]+k*b[1],a[2]+k*b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],un=a=>{const n=Math.hypot(...a);return[a[0]/n,a[1]/n,a[2]/n]},sc=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const lin=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
// superfici come grafico z=h(x,y)
const gr=(h,o)=>({F:p=>p[2]-h(p[0],p[1]),X:(u,v)=>[u,v,h(u,v)],U:lin(-4,4,32),V:lin(-4,4,32),lim:3.9,P0:[0,-1.5,h(0,-1.5)],H0:[0,1,0],
  K(p){const e=1e-3,[x,y]=p,z=h(x,y),xx=(h(x+e,y)+h(x-e,y)-2*z)/e/e,yy=(h(x,y+e)+h(x,y-e)-2*z)/e/e,xy=(h(x+e,y+e)-h(x+e,y-e)-h(x-e,y+e)+h(x-e,y-e))/4/e/e,a=(h(x+e,y)-h(x-e,y))/2/e,b=(h(x,y+e)-h(x,y-e))/2/e;return(xx*yy-xy*xy)/(1+a*a+b*b)**2},...o});
const Rt=1.7,rt=.75;
const SUP={
 sfera:{F:p=>(dot(p,p)-1)/2,X:(u,v)=>[Math.sin(u)*Math.cos(v),Math.sin(u)*Math.sin(v),Math.cos(u)],U:lin(0,Math.PI,16),V:lin(0,2*Math.PI,32),P0:[1,0,0],H0:[0,0,1],K:()=>1,chiusa:1,
  g:p=>`Coordinate θ = ${it(Math.acos(Math.max(-1,Math.min(1,p[2])))*180/Math.PI,1)}°, φ = ${it(Math.atan2(p[1],p[0])*180/Math.PI,1)}°. Metrica qui: g<sub>θθ</sub> = 1, g<sub>φφ</sub> = sin²θ = ${it(1-p[2]*p[2],3)}.`},
 toro:{F:p=>((Math.hypot(p[0],p[1])-Rt)**2+p[2]*p[2]-rt*rt)/2,X:(u,v)=>[(Rt+rt*Math.cos(u))*Math.cos(v),(Rt+rt*Math.cos(u))*Math.sin(v),rt*Math.sin(u)],U:lin(0,2*Math.PI,20),V:lin(0,2*Math.PI,44),P0:[Rt+rt,0,0],H0:[0,1,0],K:p=>{const c=(Math.hypot(p[0],p[1])-Rt)/rt;return c/(rt*(Rt+rt*c))},chiusa:1,
  g:p=>{const c=(Math.hypot(p[0],p[1])-Rt)/rt;return`Metrica qui: g<sub>θθ</sub> = r² = ${it(rt*rt,3)}, g<sub>φφ</sub> = (R + r cosθ)² = ${it((Rt+rt*c)**2,3)}. Fuori la curvatura è positiva, dalla parte del buco negativa.`}},
 sella:gr((x,y)=>.22*(x*x-y*y),{g:p=>{const a=.44*p[0],b=-.44*p[1];return`Metrica qui: g<sub>xx</sub> = ${it(1+a*a,3)}, g<sub>xy</sub> = ${it(a*b,3)}, g<sub>yy</sub> = ${it(1+b*b,3)}.`}}),
 collina:gr((x,y)=>1.5*Math.exp(-(x*x+y*y)/1.6),{P0:[0,-2.6,1.5*Math.exp(-(2.6**2)/1.6)],g:p=>{const e=1.5*Math.exp(-(p[0]**2+p[1]**2)/1.6),a=-e*p[0]/.8,b=-e*p[1]/.8;return`Metrica qui: g<sub>xx</sub> = ${it(1+a*a,3)}, g<sub>xy</sub> = ${it(a*b,3)}, g<sub>yy</sub> = ${it(1+b*b,3)}. In cima K è positiva, sul fianco basso negativa.`}}),
 piano:gr(()=>0,{g:()=>'Metrica: g<sub>xx</sub> = g<sub>yy</sub> = 1. È il foglio di Euclide.'}),
 cilindro:{F:p=>(p[0]*p[0]+p[2]*p[2]-1)/2,X:(u,v)=>[Math.cos(u),v,Math.sin(u)],U:lin(0,2*Math.PI,24),V:lin(-4,4,30),P0:[0,-1.5,1],H0:[0,1,0],K:()=>0,limy:3.9,g:()=>'Metrica: g<sub>φφ</sub> = g<sub>yy</sub> = 1, come sul piano. Curvo per chi guarda da fuori, piatto per chi ci abita.'}};
const nor=(S,p)=>{const e=1e-5,f=S.F;return un([f([p[0]+e,p[1],p[2]])-f([p[0]-e,p[1],p[2]]),f([p[0],p[1]+e,p[2]])-f([p[0],p[1]-e,p[2]]),f([p[0],p[1],p[2]+e])-f([p[0],p[1],p[2]-e])])};
const onto=(S,p)=>{for(let i=0;i<4;i++){const e=1e-5,f=S.F,G=[(f([p[0]+e,p[1],p[2]])-f([p[0]-e,p[1],p[2]]))/2/e,(f([p[0],p[1]+e,p[2]])-f([p[0],p[1]-e,p[2]]))/2/e,(f([p[0],p[1],p[2]+e])-f([p[0],p[1],p[2]-e]))/2/e];p=add(p,G,-f(p)/dot(G,G))}return p};
// rotazione minima che porta la normale vecchia sulla nuova: è il trasporto parallelo di un passo
const tras=(v,a,b)=>{const k=cr(a,b),c=dot(a,b);return add(add(sc(v,c),cr(k,v)),k,dot(k,v)/(1+c))};
// ----- piano iperbolico: iperboloide t²−x²−y²=1 nello spazio di Minkowski a tre dimensioni
const md=(a,b)=>-a[0]*b[0]+a[1]*b[1]+a[2]*b[2],m3=(A,B)=>A.map(r=>B[0].map((_,j)=>r[0]*B[0][j]+r[1]*B[1][j]+r[2]*B[2][j])),ap=(A,v)=>A.map(r=>dot(r,v));
const bo=d=>[[Math.cosh(d),Math.sinh(d),0],[Math.sinh(d),Math.cosh(d),0],[0,0,1]],ro=a=>[[1,0,0],[0,Math.cos(a),-Math.sin(a)],[0,Math.sin(a),Math.cos(a)]];
const inv=M=>[[M[0][0],-M[1][0],-M[2][0]],[-M[0][1],M[1][1],M[2][1]],[-M[0][2],M[1][2],M[2][2]]];
const Rc=Math.acosh(1/Math.tan(Math.PI/5));
const T0={c:[1,0,0],v:[0,1,2,3,4].map(i=>[Math.cosh(Rc),Math.sinh(Rc)*Math.cos(i*1.2566+.3),Math.sinh(Rc)*Math.sin(i*1.2566+.3)]),p:0};
function tass(seed,c,D){const out=[seed],key=q=>q.c.map(v=>Math.round(v*50)).join(),S=new Set([key(seed)]);for(let i=0;i<out.length&&out.length<700;i++){const t=out[i];for(let j=0;j<5;j++){const a=t.v[j],b=t.v[(j+1)%5],n=[-(a[1]*b[2]-a[2]*b[1]),a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],q=md(n,n),f=x=>{const k=2*md(x,n)/q;return[x[0]-k*n[0],x[1]-k*n[1],x[2]-k*n[2]]},u={c:f(t.c),p:1-t.p};if(-md(u.c,c)>Math.cosh(D))continue;const kk=key(u);if(S.has(kk))continue;S.add(kk);u.v=t.v.map(f);out.push(u)}}return out}

FIG.cammina={h:480,anim:1,live:1,nome:'Superficie su cui camminare con le frecce della tastiera',
 s:[['S',[['sfera','Sfera'],['iper','Piano iperbolico'],['toro','Toro'],['sella','Sella'],['collina','Collina'],['cilindro','Cilindro'],['piano','Piano']]],['cam',[['dietro','Dietro di te'],['fuori','Da fuori']]]],
 b:[['l','Gira a sinistra',1],['f','Avanti',1],['r','Gira a destra',1],['q','Fai il quadrato'],['t','Fai il triangolo'],['z','Ricomincia']],
 c:[['L','Lato del percorso',.3,2,.01,1.2,v=>it(v,2)]],st:{yaw:.7,pit:.5},
 init(s){this.rs(s)},ch(s,k){if(k==='S'||k==='L')this.rs(s)},
 rs(s){const S=SUP[s.S];s.a=0;s.gir=0;s.len=0;s.key={};s.auto=null;s.fin=null;s.sum=0;s.ini=null;if(S){s.P=onto(S,S.P0);s.H=S.H0;const n=nor(S,s.P);s.H=un(add(s.H,n,-dot(s.H,n)));s.G0=s.H;s.path=[s.P]}else{s.M=[[1,0,0],[0,1,0],[0,0,1]];s.path=[[1,0,0]];s.til=tass(T0,[1,0,0],3.6);s.tc=[1,0,0]}s.P00=s.path[0]},
 turn(s,a){s.a-=a;s.gir+=a;const S=SUP[s.S];if(S){const n=nor(S,s.P);s.H=un(add(sc(s.H,Math.cos(a)),cr(n,s.H),Math.sin(a)))}else s.M=m3(s.M,ro(a))},
 go(s,d){const S=SUP[s.S];if(S){const n=nor(S,s.P),q=onto(S,add(s.P,s.H,d));if(S.lim&&Math.max(Math.abs(q[0]),Math.abs(q[1]))>S.lim||S.limy&&Math.abs(q[1])>S.limy){s.auto=null;return}s.H=tras(s.H,n,nor(S,q));const m=nor(S,q);s.H=un(add(s.H,m,-dot(s.H,m)));s.P=q}else{s.M=m3(s.M,bo(d));const c=s.M.map(r=>r[0]);if(-md(c,s.tc)>1.35){let b=null,k=1e99;for(const t of s.til){const q=-md(t.c,c);if(q<k){k=q;b=t}}s.til=tass(b,c,3.6);s.tc=c}}
  s.len+=d;const c=S?s.P:s.M.map(r=>r[0]),l=s.path[s.path.length-1];if(Math.hypot(c[0]-l[0],c[1]-l[1],c[2]-l[2])>.04)s.path.push(c);if(s.path.length>1500)s.path.shift()},
 dist(s){const S=SUP[s.S];return S?Math.hypot(...add(s.P,s.P00,-1)):Math.acosh(Math.max(1,-md(s.M.map(r=>r[0]),s.P00)))},
 step(s,dt){if(s.auto){let d=1.1*dt;const a=s.auto;while(d>0&&s.auto){const q=a[0];if(!q){s.auto=null;s.fin={d:this.dist(s),n:s.nl};s.va=0;s.up();break}if(q[0]==='g'){const k=Math.min(d,q[1]);for(let i=0;i<4;i++)this.go(s,k/4);q[1]-=k;d-=k;if(q[1]<1e-9)a.shift()}else{const k=Math.min(d*2.2,q[1]);this.turn(s,k);q[1]-=k;d-=k/2.2;if(q[1]<1e-9)a.shift()}}}
  else{if(s.key.l)this.turn(s,1.6*dt);if(s.key.r)this.turn(s,-1.6*dt);if(s.key.f){for(let i=0;i<4;i++)this.go(s,.9*dt/4)}if(s.key.b)for(let i=0;i<4;i++)this.go(s,-.9*dt/4)}},
 B(s,k,on){if(k==='z')return this.rs(s);if(k==='q'||k==='t'){this.rs(s);const n=k==='q'?4:3,L=s.L,Kc={sfera:1,iper:-1}[s.S]||0;let A=Math.PI/3;if(n===3&&Kc>0)A=Math.acos(Math.cos(L)/(1+Math.cos(L)));if(n===3&&Kc<0)A=Math.acos(Math.cosh(L)/(1+Math.cosh(L)));const e=n===4?Math.PI/2:Math.PI-A;s.nl=n;s.A=n===3?A:null;s.auto=[];for(let i=0;i<n;i++)s.auto.push(['g',L],['r',e]);s.va=1;return}
  if(on){s.auto=null;s.fin=null;s.va=1}s.key[k]=on;if(!on&&!Object.values(s.key).some(Boolean))s.va=0},
 k(s,k,on){if(k===null){s.key={};return}const q={ArrowUp:'f',w:'f',ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowDown:'b',s:'b'}[k];if(!q)return false;this.B(s,q,on);return true},
 m(s,x,y,w,h,ph){if(ph===0)s.gr=[x,y,s.yaw,s.pit];else{s.yaw=s.gr[2]-(x-s.gr[0])/140;s.pit=Math.max(-1.3,Math.min(1.4,s.gr[3]+(y-s.gr[1])/140));return true}},
 d(g,w,h,s,t){const dt=Math.min(.05,Math.max(0,t-(s.t0||t)));s.t0=t;this.step(s,dt);SUP[s.S]?this.d3(g,w,h,s):this.dh(g,w,h,s)},
 d3(g,w,h,s){const S=SUP[s.S],n=nor(S,s.P),out=s.cam==='fuori';let E,at,up;
  if(out){const r=S.chiusa?(s.S==='toro'?6.4:3.4):9;at=[0,0,0];E=[r*Math.cos(s.yaw)*Math.cos(s.pit),r*Math.sin(s.yaw)*Math.cos(s.pit),r*Math.sin(s.pit)];up=[0,0,1]}
  else{const k=s.S==='sfera'?.95:1.1;E=add(add(s.P,s.H,-1.25*k),n,1.75*k);at=add(s.P,s.H,.12);up=n;if(!s.E||Math.hypot(...add(E,s.E,-1))>3){s.E=E;s.at=at;s.upv=up}else{const q=still?1:.14;s.E=add(s.E,add(E,s.E,-1),q);s.at=add(s.at,add(at,s.at,-1),q);s.upv=un(add(s.upv,add(up,s.upv,-1),q))}E=s.E;at=s.at;up=s.upv}
  if(out)s.E=null;const f=un(add(at,E,-1)),rg=un(cr(f,up)),u2=cr(rg,f),z=Math.min(w,h*1.35)*(out?1.05:s.S==='sfera'?1.15:.9),cy=out?h/2:h*.34,pr=p=>{const q=add(p,E,-1),d=dot(q,f);return[w/2+z*dot(q,rg)/d,cy-z*dot(q,u2)/d,d]};
  s.pr=pr;s.cE=E;const key=s.S;if(this.mk!==key){this.mk=key;this.mv=S.U.map(u=>S.X?S.V.map(v=>S.X(u,v)):0)}const Mv=this.mv,Q=[],Pm=Mv.map(r=>r.map(pr)),far=out?14:9;
  for(let i=0;i<S.U.length-1;i++)for(let j=0;j<S.V.length-1;j++){const a=Pm[i][j],b=Pm[i+1][j],c=Pm[i+1][j+1],e=Pm[i][j+1];if(Math.min(a[2],b[2],c[2],e[2])<.12)continue;const m=sc(add(add(Mv[i][j],Mv[i+1][j]),add(Mv[i+1][j+1],Mv[i][j+1])),.25),nn=nor(S,m),d=(a[2]+b[2]+c[2]+e[2])/4;if(S.chiusa&&dot(nn,add(E,m,-1))<0)continue;const l=.45+.55*Math.max(0,dot(nn,S.chiusa?un(add(E,[0,0,2])):[.35,.25,.9])),k=S.K(m),ch=(i+j)%2,base=k>.02?[255,150,105]:k<-.02?[120,165,255]:[190,195,210],q=(ch?.62:.42)*l*Math.max(.12,1-d/far);Q.push([d,()=>{g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(e[0],e[1]);g.closePath();const cc=`rgb(${base.map(v=>v*q|0)})`;g.fillStyle=cc;g.strokeStyle=cc;g.lineWidth=.8;g.fill();g.stroke()}])}
  const lift=p=>add(p,nor(S,p),.012),pa=s.path.concat([s.P]);for(let i=1;i<pa.length;i++){const a=pr(lift(pa[i-1])),b=pr(lift(pa[i]));if(Math.min(a[2],b[2])<.1)continue;if(S.chiusa&&dot(nor(S,pa[i]),add(E,pa[i],-1))<0)continue;Q.push([Math.min(a[2],b[2])-.18,()=>Ln(g,[a,b],'#fff',Math.max(1.5,5/a[2]))])}
  const st=pr(add(s.P00,nor(S,s.P00),.02));if(st[2]>.1&&!(S.chiusa&&dot(nor(S,s.P00),add(E,s.P00,-1))<0))Q.push([st[2]-.2,()=>{Dot(g,st[0],st[1],Math.max(3,9/st[2]),K.ac);T(g,'partenza',st[0]+10,st[1]-8,K.ac)}]);
  const me=pr(s.P);Q.push([me[2]-.3,()=>{const hh=.26,top=pr(add(s.P,n,hh)),R=Math.max(3,.05*z/me[2]);g.beginPath();g.ellipse(me[0],me[1],R*1.5,R*.7,0,0,7);g.fillStyle='rgba(0,0,0,.5)';g.fill();Ln(g,[pr(add(s.P,n,.03)),top],'#fff',R*1.1);Dot(g,...top.slice(0,2),R*1.05,'#fff');
   const G=add(sc(s.H,Math.cos(s.a)),cr(n,s.H),Math.sin(s.a)),o=add(s.P,n,.05),A=(v,c,W)=>{const a=pr(o),b=pr(add(o,v,.5));Arr(g,a[0],a[1],b[0],b[1],c,W)};A(s.H,'#ffffff',2);A(G,K.oro,4.5)}]);
  Q.sort((a,b)=>b[0]-a[0]);Q.forEach(q=>q[1]())},
 dh(g,w,h,s){const R=Math.min(w,h)*.485,cx=w/2,cy=h/2,I=m3(ro(0),inv(s.M)),D=q=>{const p=ap(I,q),k=R/(1+p[0]);return[cx-p[2]*k,cy-p[1]*k]};g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.fillStyle='#0a1226';g.fill();g.clip();
  const seg=(a,b,n)=>{const o=[];for(let i=0;i<n;i++){const k=i/n,q=[0,1,2].map(j=>a[j]*(1-k)+b[j]*k),l=Math.sqrt(-md(q,q));o.push(D(q.map(v=>v/l)))}return o};
  for(const t of s.til){const c=D(t.c),e=Math.hypot(c[0]-cx,c[1]-cy)/R,n=e<.6?7:e<.85?4:2,P=t.v.flatMap((v,i)=>seg(v,t.v[(i+1)%5],n));g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();const q=(t.p?.62:.34)*(1-.45*e);g.fillStyle=`rgb(${[120,165,255].map(v=>v*q|0)})`;g.fill();g.strokeStyle='#0a1226';g.lineWidth=.7;g.stroke()}
  const c=s.M.map(r=>r[0]);Ln(g,s.path.concat([c]).map(D),'#fff',3);const p0=D(s.P00);Dot(g,...p0,6,K.ac);T(g,'partenza',p0[0]+9,p0[1]-8,K.ac);g.restore();g.beginPath();g.arc(cx,cy,R,0,7);g.strokeStyle=K.b;g.lineWidth=2;g.stroke();
  Dot(g,cx,cy,8,'#fff');Arr(g,cx,cy,cx,cy-46,'#fff',2);Arr(g,cx,cy,cx-54*Math.sin(s.a),cy-54*Math.cos(s.a),K.oro,4.5)},
 o(s){const S=SUP[s.S],k=S?S.K(s.P):-1,d=this.dist(s);let q='';
  const D=180/Math.PI,nm=a=>{a=((a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return a};
  if(s.auto)q=s.nl===4?'Quattro lati uguali, quattro angoli retti…':`Tre lati uguali, angoli interni di ${it(s.A*D,1)}°…`;
  else if(s.fin){const f=s.fin;if(f.n===4)q=f.d<.02?'<b>Il quadrato si è chiuso</b>: qui la superficie è piatta.':`<b>Il quadrato non si è chiuso</b>: sei a ${it(f.d,2)} dal punto di partenza. ${k>0?'Le rette vicine si avvicinano.':'Le rette vicine si allontanano.'}`;
   else q=f.d<.03?`<b>Triangolo chiuso.</b> Somma degli angoli ${it(3*s.A*D,1)}°. La bussola è girata di <b>${it(Math.abs(nm(s.a))*D,1)}°</b>, cioè la differenza da 180°.`:`Con tre angoli di 60° qui il triangolo <b>non si chiude</b>: mancano ${it(f.d,2)}. La curvatura cambia da punto a punto.`}
  else q=s.len<.05?'Cammina con le frecce o con i pulsanti. Trascina la figura nella vista da fuori per girarla.':`Strada fatta ${it(s.len,2)}, distanza dalla partenza ${it(d,2)}.`;
  return`${q}<br><span class="dim">Curvatura qui K = <b>${it(k,3)}</b>. ${S?S.g(s.P):'Metrica nel semipiano: g = (dx² + dy²)/y², curvatura −1 dappertutto.'}</span>`}};
window.CAMMINO={SUP,nor};
}
