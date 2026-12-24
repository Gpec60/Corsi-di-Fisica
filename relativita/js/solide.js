// Le figure in tre dimensioni disegnate con luce, ombre e profondità vere (scene.js).
// Se il computer non ha la grafica 3D restano i disegni originali.
'use strict';
if(SC.ok){
const{pelle,tubo,palla,freccia,astro,solidi,orto,prosp,alone,frag}=SC,{vista,colore,SF}=NOVE,PI=Math.PI;
const cl=(x,a,b)=>Math.min(b,Math.max(a,x)),mx=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),add=(a,b,k=1)=>[a[0]+k*b[0],a[1]+k*b[1],a[2]+k*b[2]];
const CALDO=[.56,.15,.055,0],FREDDO=[.05,.13,.52,0],NEUTRO=[.15,.16,.21,0],perK=k=>k>0?mx(NEUTRO,CALDO,cl(k,0,1)):mx(NEUTRO,FREDDO,cl(-k,0,1));
const HOT=[.95,.20,.08,.55],ACC=[.14,.32,1,.55],ORO=[1,.52,.10,.6],BIA=[1,1,1,.6],SCU=[.42,.48,.66,.2];
const nuovo=(n,d)=>{const F=FIG[n];if(F){F.d2=F.d;F.d=d}};

nuovo('sfera',function(g,w,h,s){
 const R=Math.min(w,h)*.43,cx=w/2,cy=h/2,A=s.a*PI/180,cr=Math.cos(s.ry),sr=Math.sin(s.ry),cq=Math.cos(s.rx),sq=Math.sin(s.rx),S=(th,ph,r=1)=>[r*Math.sin(th)*Math.cos(ph),r*Math.sin(th)*Math.sin(ph),r*Math.cos(th)];
 const P=v=>{const x=v[0]*cr-v[1]*sr,y=v[0]*sr+v[1]*cr;return[cx+R*y,cy-R*(v[2]*cq-x*sq),-(x*cq+v[2]*sq)]},O=orto(P,w,h),B=[],arco=f=>tubo(B,Array.from({length:61},(_,i)=>f(i/60)),.014,HOT,8);
 arco(u=>S(u*PI/2,0,1.008));arco(u=>S(PI/2,u*A,1.008));arco(u=>S(u*PI/2,A,1.008));
 const at=u=>{const L=PI+A,q=u*L;return q<PI/2?[q,0]:q<PI/2+A?[PI/2,q-PI/2]:[Math.max(0,L-q),A]};
 const vec=(u,c,r)=>{const[th,ph]=at(u);freccia(B,S(th,ph,1.03),[Math.cos(th)*Math.cos(ph)*.3,Math.cos(th)*Math.sin(ph)*.3,-Math.sin(th)*.3],r,c)};
 for(let u=0;u<s.p-.02;u+=1/14)vec(u,[.55,.68,.95,.25],.009);vec(0,ORO,.017);vec(s.p,BIA,.02);
 solidi(g,[0,0,w,h],O.M,[{fisso:'globo',v:()=>pelle((u,v)=>S(u*PI,v*2*PI),48,96,()=>[.03,.085,.34,0],(u,v)=>[u*12,v*24])},{v:B}],{orto:1,occ:O.occ,fondo:.6,luce:[cr*.7+sr*-.5,-sr*.7+cr*-.5,.75]});alone(g,w,h,.45)});

nuovo('superficie',function(g,w,h,s){
 const z=Math.min(w/4.6,h/3.6),cx=w/2,cy=h/2+10,Z=(x,y)=>(s.k1*x*x+s.k2*y*y)/2,ca=Math.cos(s.ry),sa=Math.sin(s.ry),ce=Math.cos(s.rx),se=Math.sin(s.rx),m0=(s.k1+s.k2)*.45;
 const O=orto(([x,y,q])=>{const X=x*ca-y*sa,Y=x*sa+y*ca;return[cx+X*z,cy-(Y*se+(q-m0)*ce)*z,Y*ce-(q-m0)*se]},w,h),L=1.55,B=[],Kk=s.k1*s.k2;
 const Q=pelle((u,v)=>{const x=L*(2*u-1),y=L*(2*v-1);return[x,y,Z(x,y)]},66,66,p=>{const e=1+(s.k1*p[0])**2+(s.k2*p[1])**2,c=perK(cl(Kk*2.4,-1,1)/(.5+.5*e*e));return mx(mx(c,[.03,.035,.05,0],.6),c,cl((s.r-Math.hypot(p[0],p[1]))*14+.5,0,1))},(u,v)=>[u*22,v*22]);
 const R=this.tr(s),n=R.o.length-1,pt=(t,e)=>{const x=s.r*Math.cos(t),y=s.r*Math.sin(t);return[x,y,Z(x,y)+e]};tubo(B,Array.from({length:97},(_,i)=>pt(i/96*6.283185,.012)),.012,BIA,8);
 const vec=(i,c,r)=>{const[t,V]=R.o[i],p=pt(t,.035);freccia(B,p,[V[0]*.5,V[1]*.5,(s.k1*p[0]*V[0]+s.k2*p[1]*V[1])*.5],r,c)};for(let k=0;k<16;k++)if(k/16<s.p)vec(Math.round(k/16*n),[.62,.72,.95,.25],.010);vec(0,ORO,.021);vec(Math.round(s.p*n),BIA,.024);
 solidi(g,[0,0,w,h],O.M,[{v:Q},{v:B}],{orto:1,occ:O.occ,fondo:1.2,luce:[-.5,-.35,.7]});alone(g,w,h,.35)});

nuovo('geodetiche',function(g,w,h,s,t){
 if(!s.G||s.oq!==s.q||s.ok!==s.k){s.G=this.calc(s);s.oq=s.q;s.ok=s.k;s.t1=t;const H=SF[s.k][0];s.tb=s.G.map((p,i)=>new Float32Array(tubo([],p.filter((_,j)=>j%2===0).map(([x,y])=>[x,y,H(x,y)+.03]),i===5?.026:.018,i===5?BIA:ORO,8)))}
 const H=SF[s.k][0],DD=SF[s.k][1],O=orto(vista(s,w/2,h*.56,Math.min(w/6.6,h/4.6)),w,h),L=2.6,k=s.k,n=still?999:Math.floor((t-s.t1)*75)%480,D=[];
 const C=[{fisso:'geo'+k,v:()=>pelle((u,v)=>{const x=L*(2*u-1),y=L*(2*v-1);return[x,y,H(x,y)]},90,90,p=>{const[a,b,xx,xy,yy]=DD(p[0],p[1]);return perK(cl((xx*yy-xy*xy)/(1+a*a+b*b)**2*1.7,-1,1))},(u,v)=>[u*26,v*26])}];
 s.G.forEach((p,i)=>{const m=Math.min(n,p.length-1),c=m>>1;if(c>0)C.push({v:s.tb[i].subarray(0,c*8*72)});const[x,y]=p[Math.min(m,p.length-1)];palla(D,[x,y,H(x,y)+.05],i===5?.07:.05,i===5?BIA:ORO,8)});C.push({v:D});
 solidi(g,[0,0,w,h],O.M,C,{orto:1,occ:O.occ,fondo:.3,luce:[-.55,-.3,.62]});alone(g,w,h,.4)});

const esse=(e,a,cx,cy,z)=>([x,y,q])=>{const X=x*Math.cos(a)-y*Math.sin(a),Y=x*Math.sin(a)+y*Math.cos(a);return[cx+X*z,cy+Y*Math.sin(e)*z-q*Math.cos(e)*z,-(Y*Math.cos(e)+q*Math.sin(e))]};
nuovo('imbuto',function(g,w,h,s){
 const e=s.e*PI/180,z=Math.min(w/15,h/11),cx=w/2,S=s.k==='s',cy=S?h*.32:h*.5,Rm=7,f=S?r=>2*Math.sqrt(Math.max(0,r-1)):r=>Math.asinh(Math.sqrt(Math.max(0,r*r-1))),top=f(Rm),O=orto(esse(e,s.a,cx,cy,z),w,h,30),B=[];
 // u = profilo: r cresce con il quadrato, così la gola resta liscia
 const X=S?(u,v)=>{const r=1+6*u*u,a=v*2*PI;return[r*Math.cos(a),r*Math.sin(a),f(r)-top]}:(u,v)=>{const q=(2*u-1)*top,r=Math.cosh(q),a=v*2*PI;return[r*Math.cos(a),r*Math.sin(a),q]};
 tubo(B,Array.from({length:97},(_,i)=>{const a=i/96*2*PI;return[1.01*Math.cos(a),1.01*Math.sin(a),S?-top:0]}),.05,HOT,8);
 solidi(g,[0,0,w,h],O.M,[{fisso:'imb'+s.k,v:()=>pelle(X,S?60:90,120,p=>mx([.035,.09,.38,0],[.60,.13,.05,0],Math.exp(-(Math.hypot(p[0],p[1])-1)*1.4)),(u,v)=>[u*(S?14:22),v*36])},{v:B}],{orto:1,occ:O.occ,fondo:.9,luce:[Math.cos(-s.a+.9)*.7,Math.sin(-s.a+.9)*.7,.7]});alone(g,w,h,.4);
 T(g,S?'orizzonte':'gola',cx+z*1.3,(S?cy+top*Math.cos(e)*z:cy)+5,K.hot)});

const RP=60,AP=96,ond=new Float32Array(RP*AP*72),nod=new Float32Array((RP+1)*(AP+1)*9);
nuovo('chirp',function(g,w,h,s,t){
 if(!s.t2)s.t2=t;const TC=15,tt=(t-s.t2)%20,ph=u=>u<TC?-9.5*(TC-u)**.625:(u-TC)*7.2,am=u=>u<TC?Math.min(1.5,.55*(TC-u+.12)**-.25):1.5*Math.exp(-(u-TC)*1.3),z=Math.min(w/15,h/9.4),P=vista(s,w/2,h*.44,z),O=orto(P,w,h,30),R=7.6,c=3.2,fr=x=>[.05+.65*Math.max(0,x),.08+.12*Math.max(0,x)+.10*Math.max(0,-x),.22-.14*Math.max(0,x)+.42*Math.max(0,-x)];
 const am1=[],p1=[];for(let i=0;i<=RP;i++){const r=.02+R*i/RP;am1.push(am(tt-r/c)*(r/(r+1.1))**3*(1.6/(1+.28*r))*.62*cl((R-r)*1.2,0,1)**.5);p1.push(2*ph(tt-r/c))}
 for(let i=0;i<=RP;i++){const r=.02+R*i/RP,b=-.9*Math.exp(-r*r*.7);for(let j=0;j<=AP;j++){const a=j/AP*2*PI,H=am1[i]*Math.cos(2*a-p1[i]),o=(i*(AP+1)+j)*9;nod[o]=r*Math.cos(a);nod[o+1]=r*Math.sin(a);nod[o+2]=H+b;const q=fr(cl(H*1.7,-1,1)),l=cl((R-r)*1.1,0,1);nod[o+6]=q[0]*l;nod[o+7]=q[1]*l;nod[o+8]=q[2]*l}}
 for(let i=0;i<=RP;i++)for(let j=0;j<=AP;j++){const r=.02+R*i/RP,a=j/AP*2*PI,o=(i*(AP+1)+j)*9,A=(i>0?i-1:0),B=(i<RP?i+1:RP),dr=(nod[(B*(AP+1)+j)*9+2]-nod[(A*(AP+1)+j)*9+2])/((B-A)*R/RP),da=(nod[(i*(AP+1)+(j+1)%AP)*9+2]-nod[(i*(AP+1)+(j+AP-1)%AP)*9+2])/(4*PI/AP*Math.max(r,.12)),ca=Math.cos(a),sa=Math.sin(a),nx=-(dr*ca-da*sa),ny=-(dr*sa+da*ca),n=Math.hypot(nx,ny,1);nod[o+3]=nx/n;nod[o+4]=ny/n;nod[o+5]=1/n}
 let k=0;const met=(i,j)=>{const o=(i*(AP+1)+j)*9;for(let q=0;q<9;q++)ond[k++]=nod[o+q];ond[k++]=0;ond[k++]=i*.5;ond[k++]=j*.5};for(let i=0;i<RP;i++)for(let j=0;j<AP;j++){met(i,j);met(i+1,j);met(i+1,j+1);met(i,j);met(i+1,j+1);met(i,j+1)}
 const D=[],e=O.occ,bh=(x,y,r)=>{const p=[x,y,.55],u=un(cr(e,[0,0,1])),v=cr(u,e);palla(D,p,r,[0,0,0,1],16);tubo(D,Array.from({length:49},(_,i)=>{const a=i/48*2*PI;return add(add(p,u,1.10*r*Math.cos(a)),v,1.10*r*Math.sin(a))}),r*.055,[1,.74,.40,1],6)};
 if(tt<TC-.05){const d=.24+1.5*((TC-tt)/TC)**.25,q=ph(tt);bh(d*Math.cos(q),d*Math.sin(q),.38);bh(-d*Math.cos(q),-d*Math.sin(q),.38)}else bh(0,0,.66);
 solidi(g,[0,0,w,h],O.M,[{v:ond},{v:D}],{orto:1,occ:e,fondo:2.1,luce:[-.6,-.25,.5]});alone(g,w,h,.6);
 const y0=h-34,S=[];for(let i=0;i<=w;i+=1.5){const u=i/w*20;if(u>tt)break;S.push([i,y0-am(u)*16*Math.cos(2*ph(u))])}Ln(g,S,'#fff',1.4);T(g,'il segnale che arriva a noi',10,y0-34,K.dim,'left',13)});
const cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],un=a=>{const n=Math.hypot(...a)||1;return a.map(v=>v/n)};

NOVE.onda=(g,w,h,s,t,k)=>{const O=orto(vista(s,w/2,h*.42,Math.min(w/9,h/5.4)),w,h,20),c=colore(10**s.l*1e9),v=c?c.match(/\d+/g).map(q=>q/255):[.45,.47,.55],B=[],E=[],M=[],L=4,n=110;
 for(let i=0;i<=n;i++){const x=-L+2*L*i/n,a=1.35*Math.sin(k*x-t*2.4*Math.min(1.6,k));E.push([x,0,a]);M.push([x,-a,0]);if(i%3===0&&Math.abs(a)>.06){tubo(B,[[x,0,0],[x,0,a]],.012,[1,.47,.30,.35],5);tubo(B,[[x,0,0],[x,-a,0]],.012,[.40,.60,1,.35],5)}}
 tubo(B,E,.05,HOT,9);tubo(B,M,.05,ACC,9);tubo(B,[[-L-.4,0,0],[L+.3,0,0]],.035,[...v,1],8);freccia(B,[L+.1,0,0],[.7,0,0],.035,[...v,1]);
 solidi(g,[0,0,w,h-62],orto(vista(s,w/2,h*.42,Math.min(w/9,h/5.4)),w,h-62,20).M,[{v:B}],{orto:1,occ:O.occ,fondo:1.7,luce:[.3,-.6,.75]});alone(g,w,h,c?1:.55)};

nuovo('levicivita',function(g,w,h,s){
 const P=vista(s,w/2,h/2,Math.min(w,h)*.27),O=orto(P,w,h),B=[],e=(a,b)=>tubo(B,[a,b],.012,SCU,6),lc=(i,j,k)=>(i-j)*(j-k)*(k-i)/2,E=[];
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){e([-1,a,b],[1,a,b]);e([a,-1,b],[a,1,b]);e([a,b,-1],[a,b,1])}
 for(let i=1;i<4;i++)for(let j=1;j<4;j++)for(let k=1;k<4;k++){const q=lc(i,j,k),p=[i-2,j-2,k-2],me=i==s.i&&j==s.j&&k==s.k;palla(B,p,q?.17:.055,q>0?[.95,.36,.18,0]:q<0?[.20,.40,.95,0]:[.42,.45,.55,0],q?18:8);if(q||me)E.push([P(p),q,me])}
 [[1.55,-1,-1],[-1,1.55,-1],[-1,-1,1.55]].forEach(p=>freccia(B,[-1,-1,-1],add(p,[-1,-1,-1],-1),.014,[.8,.84,.95,.2]));
 solidi(g,[0,0,w,h],O.M,[{v:B}],{orto:1,occ:O.occ,luce:[-.5,-.6,.8]});
 E.sort((a,b)=>b[0][2]-a[0][2]).forEach(([p,q,me])=>{if(q)T(g,q>0?'+1':'−1',p[0],p[1]+5,'#fff','center',14);if(me){g.beginPath();g.arc(p[0],p[1],q?28:13,0,7);g.strokeStyle='#fff';g.lineWidth=3;g.stroke()}});
 [['i',[1.55,-1,-1]],['j',[-1,1.55,-1]],['k',[-1,-1,1.55]]].forEach(([t,p])=>{const q=P(p);T(g,t,q[0]+8,q[1]-6,K.ink,'left',18)})});

// ---------- la passeggiata
{const F=FIG.cammina,{SUP,nor}=CAMMINO;F.d3v=F.d3;
F.d3=function(g,w,h,s){
 const S=SUP[s.S],n=nor(S,s.P),out=s.cam==='fuori';let E,at,up;
 if(out){const r=S.chiusa?(s.S==='toro'?6.4:3.4):9;at=[0,0,0];E=[r*Math.cos(s.yaw)*Math.cos(s.pit),r*Math.sin(s.yaw)*Math.cos(s.pit),r*Math.sin(s.pit)];up=[0,0,1];s.E=null}
 else{const k=s.S==='sfera'?.95:1.1;const oa=s.oy||0,oe=.859+(s.op||0),Hc=add(s.H.map(v=>v*Math.cos(oa)),cr(n,s.H),Math.sin(oa));E=add(add(s.P,Hc,-1.914*k*Math.cos(oe)),n,1.914*k*Math.sin(oe));at=add(s.P,s.H,.12);up=n;if(!s.E||Math.hypot(...add(E,s.E,-1))>3){s.E=E;s.at=at;s.upv=up}else{const q=still?1:.14;s.E=add(s.E,add(E,s.E,-1),q);s.at=add(s.at,add(at,s.at,-1),q);s.upv=un(add(s.upv,add(up,s.upv,-1),q))}E=s.E;at=s.at;up=s.upv}
 const f=un(add(at,E,-1)),rg=un(cr(f,up)),u2=cr(rg,f),z=Math.min(w,h*1.35)*(out?1.05:s.S==='sfera'?1.15:.9),cy=out?h/2:h*.42,M=prosp(E,f,rg,u2,z,cy,w,h),pr=p=>{const q=add(p,E,-1),d=dot(q,f);return[w/2+z*dot(q,rg)/d,cy-z*dot(q,u2)/d,d]};s.pr=pr;s.cE=E;
 const nu=S.U.length-1,nv=S.V.length-1,m=S.chiusa?3:2,at2=(L,u)=>L[0]+(L[L.length-1]-L[0])*u,lift=p=>add(p,nor(S,p),.012);
 const C=[{fisso:'cam'+s.S,v:()=>pelle((u,v)=>S.X(at2(S.U,u),at2(S.V,v)),nu*m,nv*m,p=>perK(cl(S.K(p)*(s.S==='sfera'?1:3.5),-1,1)),(u,v)=>[u*nu,v*nv])}];
 // la scia: i tratti già fatti si costruiscono una volta sola
 const N=80;if(s.scia!==s.path){s.scia=s.path;s.pz=[]}if(s.path.length>1500){s.path.splice(0,N);s.pz.shift()}
 while((s.pz.length+1)*N<s.path.length){const a=s.pz.length*N;s.pz.push({v:new Float32Array(tubo([],s.path.slice(a,a+N+1).map(lift),.014,BIA,6))})}C.push(...s.pz);
 const B=tubo([],s.path.slice(s.pz.length*N).concat([s.P]).filter((p,i,a)=>!i||Math.hypot(...add(p,a[i-1],-1))>1e-4).map(lift),.014,BIA,6),G=add(s.H.map(v=>v*Math.cos(s.a)),cr(n,s.H),Math.sin(s.a)),hh=s.S==='sfera'?.27:.36;
 palla(B,add(s.P00,nor(S,s.P00),.02),.035,ACC,10);astro(B,add(s.P,n,.012),n,s.H,hh,undefined,s.len*22);const o=add(s.P,n,.035);freccia(B,add(o,s.H,.10),s.H.map(v=>v*.42),.007,[1,1,1,.5]);freccia(B,add(o,G,.08),G.map(v=>v*.52),.016,ORO);C.push({v:B});
 solidi(g,[0,0,w,h],M,C,{occ:E,fondo:.4+s.yaw*.1,luce:S.chiusa&&!out?un(add(add(n,s.H,-.5),cr(n,s.H),.7)):out&&S.chiusa?un(add(un(E),[-.3,.5,.9],.8)):[.45,-.30,.55],nebbia:out?.02:.10});alone(g,w,h,.35);
 const st=pr(add(s.P00,nor(S,s.P00),.02));if(s.len>.35&&st[2]>.1&&!(S.chiusa&&dot(nor(S,s.P00),add(E,s.P00,-1))<0))T(g,'partenza',st[0]+12,st[1]-10,K.ac)};
F.dhv=F.dh;F.dh=function(g,w,h,s){frag(g,[0,0,w,h],'fondo',{time:0,a:.8});this.dhv(g,w,h,s);const R=Math.min(w,h)*.485,G=g.createRadialGradient(w/2-R*.3,h/2-R*.4,R*.05,w/2,h/2,R);G.addColorStop(0,'rgba(255,255,255,.14)');G.addColorStop(.55,'rgba(0,0,0,0)');G.addColorStop(1,'rgba(0,0,10,.62)');g.beginPath();g.arc(w/2,h/2,R,0,7);g.fillStyle=G;g.fill();alone(g,w,h,.4)};
}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}

// la nube che cade: granelli luminosi e un pianeta vero
nuovo('nube',function(g,w,h,s){
 const cx=w*.5,cy=h-46,D=8.6,z=(h-96)/D,m=Math.min(w,h)/2;frag(g,[0,0,w,h],'pianeta',{time:0,c:[0,(h/2-cy)/m],R:24/m,cielo:1,L:[-.6,.6,.55]});T(g,'pianeta',cx+36,cy+6,K.dim);
 const f=(x,y)=>{let r=Math.hypot(x,y),r0=r,v=0,n=160,dt=s.t*13.5/n;for(let i=0;i<n;i++){v-=dt/(r*r);r+=v*dt;if(r<1.2)return 1.2/r0}return r/r0};
 const P=[],Q=[];for(let i=0;i<=40;i++){const a=i/40*2*PI,x=1.15*Math.sin(a),y=7.2+1.15*Math.cos(a),k=f(x,y);P.push([cx+x*z,cy-y*z]);Q.push([cx+x*k*z,cy-y*k*z])}Ln(g,P,K.dim,1.5,[5,5]);
 g.save();g.globalCompositeOperation='lighter';for(let i=0;i<620;i++){const r=1.13*Math.sqrt((i+.5)/620),a=Math.sin(i*12.9898)*43758.5%6.2832,x=r*Math.sin(a),y=7.2+r*Math.cos(a),k=f(x,y),q=(Math.sin(i*91.7)+1)/2;Dot(g,cx+x*k*z,cy-y*k*z,1+1.1*q,`rgba(${150+90*q|0},${185+30*q|0},255,${.16+.3*q})`)}g.restore();Q.forEach((p,i)=>i%2||Dot(g,...p,3,K.ac));alone(g,w,h,.35);const k=f(0,7.2);Dot(g,cx,cy-7.2*k*z,4,K.me);
 this.r=s.r=[(Q[0][1]-Q[20][1])/(-2.3*z),(Q[10][0]-Q[30][0])/(2.3*z)]});

// le altre figure restano disegni puliti (niente stelle dietro, si confonderebbero con i dati), con la luce che si diffonde
for(const[n,c,k]of[['orbita',0,.5],['luce',0,.6],['raggikerr',0,.6],['orologio',0,.5],['michelson',0,.6],['ascensore',0,.45],['somma',0,.4],['coni',0,.4],['onda',0,.4],['riccibola',0,.7],['bianchi',0,.4]])if(FIG[n]){const F=FIG[n],d=F.d;F.d=function(g,w,h,s,t){if(c)frag(g,[0,0,w,h],'fondo',{time:0,a:n.length*.7});d.call(this,g,w,h,s,t);alone(g,w,h,k)}}
}
