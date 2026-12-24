// Scene realistiche calcolate dalla scheda grafica (WebGL), copiate dentro le figure.
// SC.frag(g,[x,y,w,h],nome,valori)  scena a tutto riquadro, calcolata punto per punto
// SC.solidi(g,[x,y,w,h],matrice,[corpi],opzioni)  oggetti in tre dimensioni con luce e profondità
// SC.alone(g,w,h,k)  alone luminoso attorno alle parti chiare già disegnate
// Senza WebGL SC.ok è falso e le figure usano il disegno semplice.
'use strict';
const SC=(()=>{
const cv=document.createElement('canvas');cv.width=1024;cv.height=768;
const gl=cv.getContext('webgl',{antialias:true,preserveDrawingBuffer:true,alpha:true,premultipliedAlpha:true});
if(!gl)return{ok:false,buco(){},frag(){return false},solidi(){return false},alone(){}};
const base=document.getElementById('fs').textContent.trim(),COM=base.slice(base.indexOf('const float PI'),base.indexOf('vec3 lines('));
const testa='precision highp float;\nuniform vec2 res;uniform float time;\n'+COM+`mat3 RO=mat3(.0,.8,.6,-.8,.36,-.48,-.6,-.48,.64);
float ff(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*noise(p);p=RO*p*2.07+1.3;a*=.5;}return s;}
vec3 sf(vec2 q){vec3 n=normalize(vec3(.35,.86,.3)),x=normalize(cross(n,vec3(0.,0.,1.))),y=cross(x,n);return stars(normalize(q.x*x+q.y*y+1.5*n),1.);}
`+'vec3 toni(vec3 c,float e){return pow(1.-exp(-c*e),vec3(1./2.2));}\n';
const F={};
// ---- stella con superficie che ribolle, corona e guscio di gas attorno
F.stella=testa+`
uniform vec2 c;uniform float R,T,gran,att,expo,lum,nR,nA,nTipo,lampo,pul,cielo,seme;
float cel(vec3 p){float n=noise(p),m=noise(p*2.1+7.);return .65*n+.35*m;}
vec3 guscio(vec2 q){vec3 s=vec3(0.);if(nA<.002||length(q)>nR*1.35)return s;
 for(int i=0;i<30;i++){float z=(float(i)+h1(vec3(gl_FragCoord.xy,float(i))))/30.*2.6-1.3;vec3 p=vec3(q/nR,z);float ro=length(p);if(ro>1.3)continue;
  if(nTipo<.5){float n=ff(p*3.2+seme),b=1.+.5*abs(p.x*.8+p.y*.6)/max(ro,.1);float d=exp(-pow((ro*(1.18-.18*b)-.62-.32*n)/.10,2.));
   vec3 k=mix(vec3(.10,.55,1.),vec3(.12,.95,.62),smoothstep(.30,.62,ro));k=mix(k,vec3(1.,.20,.10),smoothstep(.68,.95,ro));s+=k*d*(.45+1.3*n);}
  else{vec3 w=p*2.6+seme;w+=1.5*vec3(noise(w*1.3),noise(w*1.3+7.),noise(w*1.3+13.));float n=ff(w),m2=ff(w*2.3+5.),r=1.-abs(2.06*n-1.),r3=1.-abs(2.06*m2-1.);r=pow(clamp(r,0.,1.),22.)+.55*pow(clamp(r3,0.,1.),26.);float bd=1.+.16*(noise(p*2.2+seme)-.5);float e=smoothstep(.30,.9,ro)*smoothstep(1.06*bd,.92*bd,ro);
   vec3 k=mix(vec3(1.,.42,.12),vec3(1.,.12,.10),smoothstep(.5,1.,fbm(p*2.+4.)*1.6));k=mix(k,vec3(.25,.9,.65),smoothstep(.62,.75,noise(p*3.+seme+9.))*.7);
   s+=k*e*r*5.2+vec3(.16,.34,1.)*.085*smoothstep(1.,.05,ro)*(.2+1.6*n*n)+vec3(.35,.55,1.)*.16*exp(-pow((ro-1.03*bd)/.02,2.))*noise(p*6.);}}
 return s/30.*nA*7.;}
void main(){
 vec2 q=(gl_FragCoord.xy-.5*res)/min(res.x,res.y)*2.-c;float r=length(q),a=time*.05;vec3 col=cielo*sf(q*.55);
 col+=guscio(q);vec3 K=bb(T);float cf=smoothstep(9000.,6200.,T);K=pow(K,mix(vec3(1.35,1.08,.9),mix(vec3(1.,1.95,2.7),vec3(1.,1.4,1.8),smoothstep(3300.,5600.,T)),cf));
 if(R>0.){
  if(r<R){float mu=sqrt(1.-r*r/(R*R));vec3 n=vec3(q/R,mu);n.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*n.xz;
   vec3 w=n*gran;float t2=time*(gran>9.?.35:.12);float g=cel(w+vec3(0,t2,0)+1.6*noise(w*.6+t2*.5));g=smoothstep(.25,.75,g);
   float mac=smoothstep(.70,.80,fbm(n*3.1+seme)*1.18)*att;
   float Tl=T*(.84+.19*g)*(1.-.30*mac),I=(1.-.70*(1.-mu)-.16*(1.-mu)*(1.-mu))*pow(Tl/T,5.);Tl*=.82+.18*mu;
   vec3 k=bb(Tl);k=pow(k,mix(vec3(1.45,1.1,.9),mix(vec3(1.,1.8,2.7),vec3(1.,1.4,1.8),smoothstep(3300.,5600.,T)),cf));col=k*I*lum*2.3;}
  else{float x=r/R-1.;vec2 u=q/r;float f=fbm(vec3(u*3.4,time*.05+seme)+vec3(0.,0.,x*.5)),s=fbm(vec3(u*9.,time*.03+4.));
   col+=K*lum*(.55*exp(-x*7.)+.22*exp(-x*2.1)*(.35+1.5*f*s*2.));
   float pr=fbm(vec3(u*7.,time*.10)+vec3(0.,0.,x*6.));col+=vec3(1.,.22,.10)*att*lum*1.4*smoothstep(.50,.72,pr)*exp(-x*22.);}}
 col+=K*lampo*(.10/(r*r+.012)+.8*exp(-r*1.4));
 if(pul>0.){float ang=time*3.;vec3 ax=normalize(vec3(.75*cos(ang),.62,.75*sin(ang)));vec2 b=normalize(ax.xy);float L=length(ax.xy);
  float d=abs(q.x*b.y-q.y*b.x),al=abs(dot(q,b));float cono=exp(-pow(d/(.012+.085*al),2.))*exp(-al*1.9/L)*pow(1.-abs(ax.z)*.75,1.);
  float verso=pow(max(0.,abs(ax.z)-.55)/.45,3.);col+=pul*vec3(.55,.72,1.)*(1.7*cono+verso*.09/(r*r+.02));col+=pul*vec3(.7,.82,1.)*.0016/(r*r+.0004);
  float tor=exp(-pow((length(vec2(q.x,q.y*2.6))-.20)/.035,2.))+.6*exp(-pow((length(vec2(q.x,q.y*2.6))-.34)/.04,2.));col+=pul*vec3(.25,.42,1.)*.30*tor*(.6+.8*noise(vec3(q*14.,time)));}
 gl_FragColor=vec4(toni(col,expo),1.);}`;
// ---- nube che crolla: polvere scura, gas illuminato dal centro, disco e getti
F.nube=testa+`
uniform float dens,Rn,crollo,acc,giro,caldo;
void main(){
 vec2 q=(gl_FragCoord.xy-.5*res)/min(res.x,res.y)*2.;float ci=cos(.40),si=sin(.40);
 vec3 o=vec3(q.x,q.y*ci,-q.y*si),d=vec3(0.,si,ci);vec3 col=sf(q*.5)*.8,s=vec3(0.);float tr=1.;
 float Rm=max(Rn*1.35,.95*crollo);float L=max(Rm,.2);
 for(int i=0;i<52;i++){float t=((float(i)+h1(vec3(gl_FragCoord.xy,3.)))/52.*2.-1.)*L;vec3 p=o+d*t;float ro=length(p),R=length(p.xz);
  float w=giro*(.35/(.25+R*1.5));vec3 pr=vec3(cos(w)*p.x-sin(w)*p.z,p.y,sin(w)*p.x+cos(w)*p.z);
  vec3 wp=pr/max(Rn,.18)*1.7+4.;wp+=.9*vec3(noise(wp*1.7),noise(wp*1.7+5.),noise(wp*1.7+11.));float n=ff(wp),de=smoothstep(1.15,.35,ro/Rn+2.1*(.5-n))*(1.-.86*acc);
  de*=dens*(.10+7.*pow(n,3.4)*3.);
  float H=.035+.055*R,lw=giro*(.16/pow(R+.12,1.5));float ds=0.;
  if(crollo>.02&&R<.98){float an=atan(p.z,p.x)+lw;ds=exp(-pow(p.y/H,2.))*smoothstep(.96,.70,R)*smoothstep(.05,.12,R)*(.45+.9*fbm(vec3(cos(an)*3.,sin(an)*3.,R*13.)))*(1.-.55*exp(-pow((R-.46)/.022,2.))-.45*exp(-pow((R-.68)/.02,2.)))*crollo;}
  float luce=.02/(ro*ro+.02)*(caldo+3.*acc);
  float bo=smoothstep(.55,.36,n);vec3 em=de*(vec3(1.,.20,.22)*(.05+.55*bo)*smoothstep(.25,1.,ro/Rn)+vec3(.16,.34,1.)*.16*pow(max(0.,dot(normalize(p+.001),normalize(vec3(-.6,.7,-.4)))*.5+.5),2.)+bb(3000.+2600.*acc)*luce*1.7);
  em+=ds*bb(1100.+2600.*exp(-R*4.)*(.4+acc))*(.32+1.9*luce)*2.6;
  float dx=2.*L/52.;s+=tr*em*dx*2.4;tr*=exp(-(de*3.4+ds*5.)*dx);
  float ay=abs(p.y);if(acc>.02){float jr=R/(.012+.045*ay);float j=exp(-jr*jr)*smoothstep(1.25*acc,.2,ay)*smoothstep(.03,.1,ay);j*=.5+1.1*smoothstep(.35,.7,noise(vec3(p.xz*5.,ay*9.-time*1.6)));s+=tr*j*acc*dx*vec3(.42,.62,1.)*3.4;}}
 col=col*tr+s;float r=length(q);col+=bb(2600.+3400.*acc)*(caldo*.004+acc*.020)/(r*r+.0016+.001*acc)*mix(1.,tr,.3);
 gl_FragColor=vec4(toni(col,1.25),1.);}`;
// ---- cielo visto da chi viaggia: aberrazione, colore e luminosità di corpo nero esatti
F.cielo=testa+`
uniform float G,b,em,ez,verso,luceE,off,alz;
float pl(float T){return 1./(exp(min(26160./max(T,300.),60.))-1.)*90.;}
void main(){
 vec2 q=(gl_FragCoord.xy-.5*res)/res.y*2.*ez;vec3 n=normalize(vec3(q,1.));
 vec3 v=verso>.5?vec3(0.,0.,1.):verso<-.5?vec3(0.,0.,-1.):vec3(1.,0.,0.);
 float s2=.25*dot(n-v,n-v),c=1.-2.*s2;float den=G*b*2.*s2+em,D=1./den;
 float ct=clamp(1.-2.*s2*D/(G*(1.+b)*1.)*1.,-1.,1.);float k=2.*s2*D*(G*(1.+b));ct=clamp(1.-k,-1.,1.);
 vec3 e=n-v*c;float le=length(e);e=le>1e-6?e/le:vec3(0.,1.,0.);vec3 d=v*ct+e*sqrt(max(0.,1.-ct*ct));
 d=vec3(d.x,d.y*cos(alz)+d.z*sin(alz),-d.y*sin(alz)+d.z*cos(alz));
 d=vec3(d.x*cos(off)-d.z*sin(off),d.y,d.x*sin(off)+d.z*cos(off));
 float s=dot(d,normalize(vec3(.30,.90,.28)));float band=exp(-s*s*13.);float N=ff(d*5.+2.),P=smoothstep(.42,.62,ff(d*7.+1.5*noise(d*4.)))*exp(-s*s*80.);
 float bulge=exp(-7.*(1.-dot(d,normalize(vec3(-.25,-.22,.95)))));
 float T1=5200.*D,T2=7600.*D;vec3 col=(band*(.05+.55*N*N)+bulge*.45*band)*(1.-.8*P)*bb(T1)*min(pl(T1),40.)*luceE;
 col+=band*.05*smoothstep(.50,.80,ff(d*7.+3.))*bb(T2)*min(pl(T2),40.)*luceE;
 float Tc=2.725*D;if(Tc>500.)col+=bb(Tc)*min(pl(Tc),6.);
 float th=2.*sqrt(s2),T0=2.725/em;if(T0>1500.&&verso>.5)col+=bb(T0)*min(pl(T0),6.)*(.000030/(th*th+.00002)+.012*exp(-th*5.));
 gl_FragColor=vec4(toni(col,1.5),1.);}`;
// ---- nuclei: sfere luminose dentro un plasma
F.nuclei=testa+`
uniform vec4 pn[8];uniform float lampo,sc;
void main(){
 vec2 q=(gl_FragCoord.xy-.5*res)/res.y*2.;vec3 p=vec3(q*1.4,time*.10);float a=fbm(p+1.7*vec3(fbm(p+time*.06),fbm(p+5.2),0.)),f=fbm(p*2.7+a*2.4);
 vec3 col=mix(vec3(.012,.004,.010),vec3(.42,.085,.015),pow(a*1.15,4.))+vec3(1.,.42,.10)*pow(f,7.)*.8;col*=.42*(1.-.32*dot(q*.6,q*.6));
 float zb=-9.;
 for(int i=0;i<8;i++){vec4 s=pn[i];if(s.z<=0.)continue;vec2 u=q-s.xy;float r=length(u)/s.z;vec3 K=s.w>.5?vec3(1.,.27,.12):vec3(.20,.42,1.);
  col+=K*.16*exp(-max(0.,r-1.)*2.6)*(1.+.4*sin(time*5.+float(i)));}
 for(int i=0;i<8;i++){vec4 s=pn[i];if(s.z<=0.)continue;vec2 u=(q-s.xy)/s.z;float r2=dot(u,u);if(r2>1.)continue;float z=sqrt(1.-r2),dz=z*s.z+.004*float(i);if(dz<zb)continue;zb=dz;
  vec3 n=vec3(u,z),K=s.w>.5?vec3(1.,.13,.035):vec3(.05,.20,1.),L=normalize(vec3(-.5,.65,.75));float dif=max(0.,dot(n,L)),sp=pow(max(0.,dot(reflect(-L,n),vec3(0.,0.,1.))),38.),fr=pow(1.-z,2.6);
  float t=time*1.2+float(i)*2.;float v=fbm(n*2.6+vec3(0.,t*.35,t*.2));vec3 e=vec3(0.);
  for(int j=0;j<3;j++){float A=t+float(j)*2.094;vec3 c=vec3(.42*cos(A),.42*sin(A*1.13),.30*sin(A));e+=.045/(dot(n.xy*.9-c.xy,n.xy*.9-c.xy)+.07)*mix(K,vec3(1.,.8,.5),.35);}
  col=K*(.13+.62*dif)*(.75+.6*v)+e*.22+K*fr*.9+vec3(1.)*sp*.75;}
 float r=length(q);col+=vec3(1.,.86,.60)*lampo*(.05/(r*r+.01)+.7*exp(-r*1.5));
 gl_FragColor=vec4(toni(col,1.35),1.);}`;
// ---- le mete viste al telescopio: 0 Proxima e Alfa Centauri, 1 centro della galassia, 2 Andromeda, 3 ammasso della Vergine
F.meta=testa+`
uniform float tipo,vicino;
float gal(vec2 q,vec2 c,float r,float s,float a){vec2 d=q-c;d=mat2(cos(a),-sin(a),sin(a),cos(a))*d;d.y/=s;return exp(-pow(length(d)/r,.55)*4.2);}
void main(){vec2 q=(gl_FragCoord.xy-.5*res)/min(res.x,res.y)*2.;float r=length(q);vec3 col=vec3(0.);
 if(tipo<.5){col=sf(q*.5)*.9;vec2 a=q-vec2(-.36,.30),b=q-vec2(-.17,.17);
  col+=vec3(1.,.93,.78)*(.0042/(dot(a,a)+.0009))+vec3(1.,.74,.45)*(.0020/(dot(b,b)+.0007));
  vec2 p=q-vec2(.26,-.24);float R=.13+.05*vicino,x=length(p);if(x<R){float mu=sqrt(1.-x*x/(R*R));float n=fbm(vec3(p*22.,time*.08));col=vec3(1.,.27,.09)*(.35+.75*mu)*(.65+.7*n)*1.25;}else col+=vec3(1.,.25,.08)*(.42*exp(-(x-R)*13.)+.06/(1.+x*9.));}
 else if(tipo<1.5){float n=fbm(vec3(q*2.2,3.)),m=fbm(vec3(q*4.6+7.,1.));col=vec3(1.,.60,.26)*.55*exp(-r*2.1)*(.5+n)+vec3(.75,.24,.10)*.30*smoothstep(.45,.75,m);
  for(int i=0;i<3;i++){float k=16.+float(i)*15.;vec2 g=q*k,c=floor(g),f=fract(g)-.5;float h=h1(vec3(c,float(i)));vec2 o=vec2(h1(vec3(c,9.)),h1(vec3(c,17.)))-.5;float d=length(f-o*.6),z=step(.18+1.0*length(c/k),h+.25);col+=z*mix(vec3(1.,.62,.32),vec3(.72,.84,1.),step(.72,fract(h*7.)))*(.012/(d*d+.012))*(.25+h);}
  col*=mix(1.,.25,smoothstep(.50,.66,fbm(vec3(q*3.+vec2(4.,9.),5.)))*smoothstep(.12,.5,abs(q.y+.25*q.x)));
  col*=smoothstep(.075,.10,r);col+=vec3(1.,.70,.36)*1.6*exp(-pow((r-.115)/.017,2.))*(1.+.6*q.x/max(r,.01));}
 else if(tipo<2.5){float A=.62;vec2 d=mat2(cos(A),-sin(A),sin(A),cos(A))*q;vec2 e=vec2(d.x,d.y/.27);float R=length(e),an=atan(e.y,e.x);
  float sp=cos(2.*an-7.5*log(R+.12)+1.2),n=fbm(vec3(e*5.,2.)),l=smoothstep(.98,.25,R);col=sf(q*.6)*.8;
  col+=l*mix(vec3(.62,.60,.72),vec3(.45,.62,1.),smoothstep(.25,.8,R))*(.22+.42*smoothstep(.1,.95,sp)*n*1.7)*exp(-R*1.2)*1.7;
  col*=1.-.72*smoothstep(.15,.95,cos(2.*an-7.5*log(R+.12)-.5))*smoothstep(.12,.3,R)*l*smoothstep(.35,.6,n)*(d.y<0.?1.:.55);
  float bu=length(vec2(d.x,d.y/.62));col+=vec3(1.,.83,.56)*1.35*exp(-bu*8.5)+vec3(1.,.8,.5)*.5*exp(-bu*3.6)*l;
  col+=vec3(1.,.86,.66)*(gal(q,vec2(.18,-.36),.17,.85,.3)*1.1+gal(q,vec2(-.42,.46),.24,.55,1.)*.8);}
 else{col=vec3(0.);for(int i=0;i<22;i++){float f=float(i);vec2 c=vec2(h1(vec3(f,1.,2.)),h1(vec3(f,5.,3.)))*2.-1.;float k=h1(vec3(f,8.,1.));col+=mix(vec3(1.,.80,.58),vec3(.62,.76,1.),step(.68,k))*gal(q,c,.05+.10*k*k,.35+.6*h1(vec3(f,2.,7.)),f*2.1)*(.7+k);}
  col+=vec3(1.,.82,.58)*1.9*gal(q,vec2(-.08,.02),.62,.92,.4);vec2 j=q-vec2(-.08,.02);j=mat2(cos(.42),sin(.42),-sin(.42),cos(.42))*j;
  float no=noise(vec3(j.x*26.,1.,1.));col+=vec3(.42,.62,1.)*1.7*exp(-pow(j.y/(.010+.035*max(j.x,0.)),2.))*smoothstep(0.,.05,j.x)*smoothstep(.56,.12,j.x)*(.35+1.2*no);
  col+=vec3(1.,.95,.85)*.0012/(dot(j,j)+.0006)+sf(q*.7)*.25;}
 col*=smoothstep(1.02,.74,r);
 gl_FragColor=vec4(toni(col,1.15),1.);}`;
// ---- mare e cielo al tramonto
F.mare=testa+`
uniform float oriz,sx,sole;
vec3 ciel(vec3 d){float y=max(d.y,0.);vec3 S=normalize(vec3(sole,.10,1.));float m=max(0.,dot(d,S));vec3 c=mix(vec3(.95,.40,.16),vec3(.05,.10,.26),smoothstep(0.,.42,y));c=mix(c,vec3(.36,.18,.30),.45*smoothstep(.02,.18,y)*smoothstep(.5,.2,y));
 c+=vec3(1.,.55,.22)*(.55*pow(m,24.)+.35*pow(m,5.))+vec3(1.,.85,.6)*8.*smoothstep(.99955,.99985,m);
 vec2 u=d.xz/(d.y+.09)*.55+vec2(sx*.02,0.);float n=fbm(vec3(u,time*.012)+3.),k=smoothstep(.44,.78,n)*smoothstep(.0,.10,d.y);
 return mix(c,mix(vec3(.17,.12,.22),vec3(1.,.55,.30),pow(m,3.)*.8+.12),k*.75);}
void main(){vec2 q=vec2((gl_FragCoord.x-.5*res.x)/res.y,gl_FragCoord.y/res.y-oriz);vec3 d=normalize(vec3(q.x,q.y,.95));vec3 col;
 if(q.y>0.)col=ciel(d);
 else{float t=.30/max(-d.y,.0012);vec2 p=vec2(d.x*t+sx,d.z*t);float e=.02+.012*t,l=1./(1.+t*.055);
  #define O(P) (noise(vec3((P)*vec2(1.5,2.6),time*.8))*.55+noise(vec3((P)*vec2(4.1,7.)+3.,time*1.3))*.25+noise(vec3((P)*vec2(10.,17.),time*2.))*.10)
  float h=O(p),hx=O(p+vec2(e,0.)),hz=O(p+vec2(0.,e));vec3 n=normalize(vec3(-(hx-h)/e*.17*l,1.,-(hz-h)/e*.17*l));
  vec3 r=reflect(d,n);r.y=abs(r.y)+.01;float fr=.03+.97*pow(1.-max(0.,dot(-d,n)),5.);col=vec3(.006,.035,.060)+vec3(0.,.05,.055)*h*.6;col=mix(col,ciel(normalize(r)),clamp(fr,0.,1.));
  col=mix(col,ciel(vec3(d.x,.01,d.z)),smoothstep(12.,120.,t)*.75);}
 gl_FragColor=vec4(toni(col,1.35),1.);}`;
// ---- pianeta con mari, terre, nubi e atmosfera
F.pianeta=testa+`
uniform vec2 c;uniform float R,cielo;uniform vec3 L;
void main(){vec2 q=(gl_FragCoord.xy-.5*res)/min(res.x,res.y)*2.-c;float r=length(q)/R;vec3 col=cielo*sf(q*.5),l=normalize(L);
 if(r<1.){float z=sqrt(1.-r*r);vec3 n=vec3(q/R,z),m=n;float a=time*.02;m.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*m.xz;
  float t=fbm(m*2.3+11.)+.25*fbm(m*9.),te=smoothstep(.56,.60,t),la=abs(m.y);vec3 k=mix(vec3(.010,.045,.14),vec3(.012,.10,.19),smoothstep(.48,.57,t));
  vec3 g=mix(vec3(.06,.12,.035),vec3(.30,.22,.11),smoothstep(.35,.62,fbm(m*4.+2.)));g=mix(g,vec3(.75,.78,.82),smoothstep(.76,.88,la+.1*fbm(m*7.)));k=mix(k,g,te);
  float nu=smoothstep(.47,.72,fbm(m*3.4+vec3(a*2.,0.,4.)+.9*fbm(m*5.)));k=mix(k,vec3(.82,.85,.9),nu*.85);
  float df=max(0.,dot(n,l)),sp=(1.-te)*(1.-nu)*pow(max(0.,dot(reflect(-l,n),vec3(0,0,1))),40.);col=k*(df*2.2+.006)+vec3(1.,.9,.7)*sp*.8;
  col+=vec3(.20,.45,1.)*pow(1.-z,3.)*(.08+1.3*smoothstep(-.2,.6,dot(n,l)));}
 else{float x=(r-1.)*R;col+=vec3(.22,.48,1.)*exp(-x*26./max(R,.3)*.6)*.8*smoothstep(-.35,.6,dot(vec3(q/length(q),0.),l));}
 gl_FragColor=vec4(toni(col,1.7),1.);}`;
F.fondo=testa+`uniform float a;void main(){vec2 q=(gl_FragCoord.xy-.5*res)/res.y*2.;q=mat2(cos(a),-sin(a),sin(a),cos(a))*q;gl_FragColor=vec4(toni(sf(q*.55)*.8,1.),1.);}`;
F.bn=base;
// ---- programmi
const P={},quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const comp=(v,f,at)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}at.forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);const u={},N=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<N;i++){const a=gl.getActiveUniform(p,i),n=a.name.replace('[0]','');u[n]=[gl.getUniformLocation(p,a.name),a.type]}return{p,u}};
const prog=n=>P[n]||(P[n]=comp('attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',F[n],['p']));
const metti=(q,U)=>{for(const k in U){const a=q.u[k];if(!a)continue;const v=U[k];switch(a[1]){case gl.INT:gl.uniform1i(a[0],v);break;case gl.FLOAT:gl.uniform1f(a[0],v);break;case gl.FLOAT_VEC2:gl.uniform2fv(a[0],v);break;case gl.FLOAT_VEC3:gl.uniform3fv(a[0],v);break;case gl.FLOAT_VEC4:gl.uniform4fv(a[0],v);break;case gl.FLOAT_MAT4:gl.uniformMatrix4fv(a[0],false,v)}}};
// la nitidezza si adatta alla velocità del computer
const Q={},qual=(n,area)=>{const o=Q[n]||(Q[n]={q:n==='nube'||n==='bn'?.6:.8,t:0,l:0,v:0}),t=performance.now(),d=t-o.t;o.t=t;if(d<400){if(d>38){if(++o.l>10){o.q=Math.max(.28,o.q*.85);o.l=0;o.v=0}}else if(d<22&&++o.v>140){o.q=Math.min(1.25,o.q*1.1);o.v=0;o.l=0}}return Math.min(o.q,Math.sqrt(900000/area))};
const misura=(w,h)=>{const W=Math.max(cv.width,w),H=Math.max(cv.height,h);if(W!==cv.width||H!==cv.height){cv.width=W;cv.height=H}};
const copia=(g,[x,y,w,h],W,H)=>{g.imageSmoothingQuality='high';g.drawImage(cv,0,cv.height-H,W,H,x,y,w,h)};
const passa=(n,W,H,U)=>{const q=prog(n);gl.useProgram(q.p);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.viewport(0,0,W,H);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.enableVertexAttribArray(0);for(let i=1;i<4;i++)gl.disableVertexAttribArray(i);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);metti(q,{res:[W,H],...U});gl.drawArrays(gl.TRIANGLES,0,3)};
function frag(g,r,n,U){if(r[2]<2||r[3]<2)return true;const k=qual(n,r[2]*r[3]),W=Math.max(8,Math.round(r[2]*k)),H=Math.max(8,Math.round(r[3]*k));misura(W,H);passa(n,W,H,U);copia(g,r,W,H);return true}
// ---- solidi: vertici con posizione, normale, colore (il quarto numero è quanto brilla da sé) e coordinate della trama
const SV='attribute vec3 a,n;attribute vec4 c;attribute vec2 u;uniform mat4 M;varying vec3 N,V;varying vec4 C;varying vec2 U;varying float D;void main(){gl_Position=M*vec4(a,1.);N=n;V=a;C=c;U=u;D=gl_Position.w;}';
const SF_='precision highp float;varying vec3 N,V;varying vec4 C;varying vec2 U;varying float D;uniform vec3 occ,L;uniform float orto,neb,vetro;'+COM+`
void main(){vec3 v=orto>.5?normalize(occ):normalize(occ-V),n=normalize(N);if(dot(n,v)<0.)n=-n;vec3 l=normalize(L);vec3 k=C.rgb;float gl=.55;
 if(U.x>-90.){vec2 f=abs(fract(U)-.5);float w=.035;float ch=mod(floor(U.x)+floor(U.y),2.);k*=mix(.62,1.05,ch);float g=smoothstep(.5-w,.5-w*.35,max(f.x,f.y));k=mix(k,k*.12,g);k*=.86+.28*fbm(V*7.);gl=mix(.75,.1,g);}
 float d=max(0.,dot(n,l)),am=.16+.10*n.z,s=pow(max(0.,dot(n,normalize(l+v))),46.),fr=pow(1.-max(0.,dot(n,v)),3.5),r2=max(0.,dot(n,normalize(vec3(-l.x,-l.y,.25))));
 vec3 q=k*(am+1.05*d*vec3(1.,.95,.86)+.20*r2*vec3(.35,.5,1.))+vec3(1.,.93,.82)*s*gl*.55+vec3(.30,.48,1.)*fr*.38;
 q=mix(q,k*1.25,C.a);float o=1.;if(orto<.5)q*=mix(1.,exp(-max(0.,D-1.5)*neb),1.-C.a*.6);
 q=1.-exp(-q*1.45);gl_FragColor=vec4(pow(q,vec3(1./1.9)),1.)*o;}`;
let sol=null;const din=gl.createBuffer();
// un corpo è {v:[...12 numeri per vertice]} oppure {fisso:chiave,v:()=>...} se non cambia
const fissi={};
function solidi(g,r,M,corpi,o={}){const k=Math.min(2,(devicePixelRatio||1)*1.15,Math.sqrt(1.6e6/(r[2]*r[3]))),W=Math.round(r[2]*k),H=Math.round(r[3]*k);if(W<4||H<4)return true;misura(W,H);sol=sol||comp(SV,SF_,['a','n','c','u']);
 if(o.fondo!==undefined)passa('fondo',W,H,{a:o.fondo});gl.viewport(0,0,W,H);gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,W,H);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(...(o.colore||[0,0,0]),o.fondo===undefined&&!o.colore?0:1);gl.clear(gl.DEPTH_BUFFER_BIT|(o.fondo===undefined?gl.COLOR_BUFFER_BIT:0));gl.useProgram(sol.p);
 metti(sol,{M:new Float32Array(M),occ:o.occ||[0,-1,1],L:o.luce||[.45,-.35,.85],orto:o.orto?1:0,neb:o.nebbia===undefined?.14:o.nebbia});
 for(const b of corpi){let n;if(b.fisso){let f=fissi[b.fisso];if(!f){const A=new Float32Array(b.v());f=fissi[b.fisso]={b:gl.createBuffer(),n:A.length/12};gl.bindBuffer(gl.ARRAY_BUFFER,f.b);gl.bufferData(gl.ARRAY_BUFFER,A,gl.STATIC_DRAW)}gl.bindBuffer(gl.ARRAY_BUFFER,f.b);n=f.n}else{const A=b.v instanceof Float32Array?b.v:new Float32Array(b.v);gl.bindBuffer(gl.ARRAY_BUFFER,din);gl.bufferData(gl.ARRAY_BUFFER,A,gl.DYNAMIC_DRAW);n=A.length/12}
  for(let i=0;i<4;i++)gl.enableVertexAttribArray(i);gl.vertexAttribPointer(0,3,gl.FLOAT,false,48,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,48,12);gl.vertexAttribPointer(2,4,gl.FLOAT,false,48,24);gl.vertexAttribPointer(3,2,gl.FLOAT,false,48,40);gl.drawArrays(gl.TRIANGLES,0,n)}
 gl.disable(gl.DEPTH_TEST);gl.disable(gl.SCISSOR_TEST);copia(g,r,W,H);return true}
// ---- mattoni per costruire i corpi
const ad=(a,b,k=1)=>[a[0]+k*b[0],a[1]+k*b[1],a[2]+k*b[2]],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],un=a=>{const n=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/n,a[1]/n,a[2]/n]};
const V=(A,p,n,c,u,v)=>{A.push(p[0],p[1],p[2],n[0],n[1],n[2],c[0],c[1],c[2],c[3]||0,u===undefined?-99:u,v===undefined?-99:v)};
// superficie da X(i,j) su griglia: col(p,i,j) colore, tr(i,j) trama
const pelle=(X,nu,nv,col,tr)=>{const A=[],G=[];for(let i=0;i<=nu;i++){G.push([]);for(let j=0;j<=nv;j++)G[i].push(X(i/nu,j/nv))}const nn=(i,j)=>{const a=G[Math.max(0,i-1)][j],b=G[Math.min(nu,i+1)][j],c=G[i][Math.max(0,j-1)],d=G[i][Math.min(nv,j+1)];const n=cr(ad(b,a,-1),ad(d,c,-1));return Math.hypot(...n)<1e-9?null:un(n)};
 const N=G.map((r,i)=>r.map((p,j)=>nn(i,j)||un(p))),C=G.map((r,i)=>r.map((p,j)=>col(p,i/nu,j/nv))),U=G.map((r,i)=>r.map((p,j)=>tr?tr(i/nu,j/nv,p):[-99,-99]));
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++)for(const[a,b]of[[i,j],[i+1,j],[i+1,j+1],[i,j],[i+1,j+1],[i,j+1]])V(A,G[a][b],N[a][b],C[a][b],...U[a][b]);return A};
const tubo=(A,P,r,c,m=8)=>{if(P.length<2)return A;let up=[.13,.27,.95];const R=P.map((p,i)=>{const d=un(ad(P[Math.min(P.length-1,i+1)],P[Math.max(0,i-1)],-1));let a=cr(d,up);if(Math.hypot(...a)<1e-4)a=cr(d,[1,0,0]);a=un(a);const b=cr(a,d);up=b;const o=[];for(let k=0;k<=m;k++){const t=k/m*6.2832,n=[0,1,2].map(q=>a[q]*Math.cos(t)+b[q]*Math.sin(t));o.push([ad(p,n,typeof r==='function'?r(i/(P.length-1)):r),n])}return o});
 for(let i=0;i<R.length-1;i++)for(let k=0;k<m;k++)for(const[a,b]of[[i,k],[i+1,k],[i+1,k+1],[i,k],[i+1,k+1],[i,k+1]])V(A,R[a][b][0],R[a][b][1],c);return A};
const palla=(A,p,r,c,m=14,ax=null)=>{const [ex,ey,ez]=ax||[[1,0,0],[0,1,0],[0,0,1]],f=(i,j)=>{const t=i/m*Math.PI,a=j/(2*m)*6.2832,n=[Math.sin(t)*Math.cos(a),Math.sin(t)*Math.sin(a),Math.cos(t)],R=Array.isArray(r)?r:[r,r,r];const q=[0,1,2].map(k=>p[k]+ex[k]*n[0]*R[0]+ey[k]*n[1]*R[1]+ez[k]*n[2]*R[2]),w=un([0,1,2].map(k=>ex[k]*n[0]/R[0]+ey[k]*n[1]/R[1]+ez[k]*n[2]/R[2]));return[q,w]};for(let i=0;i<m;i++)for(let j=0;j<2*m;j++)for(const[a,b]of[[i,j],[i+1,j],[i+1,j+1],[i,j],[i+1,j+1],[i,j+1]])V(A,...f(a,b),c);return A};
const freccia=(A,p,d,r,c)=>{const l=Math.hypot(...d),u=un(d),t=Math.min(l*.4,r*7);if(l<1e-4)return A;tubo(A,[p,ad(p,u,l-t)],r,c,10);return tubo(A,[ad(p,u,l-t),ad(p,u,l-t*.99),ad(p,u,l)],x=>x<.2?r*2.6:x<.7?r*2.6:.0005,c,12)};
// astronauta in piedi in p, normale n, rivolto verso d, alto h
const astro=(A,p,n,d,h,c=[.93,.94,.96],passo=0)=>{const s=cr(d,n),ax=[d,s,n],q=(x,y,z)=>ad(ad(ad(p,d,x*h),s,y*h),n,z*h);for(const k of[-1,1]){const a=.10*Math.sin(passo)*k;tubo(A,[q(0,k*.09,.42),q(a*.5,k*.10,.24),q(a,k*.10,.05)],.065*h,c,8);palla(A,q(a+.03,k*.10,.035),[.10*h,.062*h,.045*h],[.35,.37,.42],8,ax);tubo(A,[q(0,k*.17,.66),q(-a*.8+.03,k*.25,.52),q(-a*1.2+.07,k*.24,.38)],.052*h,c,8)}
 palla(A,q(0,0,.55),[.13*h,.17*h,.21*h],c,12,ax);palla(A,q(-.15,0,.60),[.085*h,.135*h,.18*h],[.62,.65,.72],10,ax);palla(A,q(0,0,.85),.155*h,c,14,ax);palla(A,q(.055,0,.855),[.118*h,.125*h,.105*h],[.95,.62,.18],12,ax);return A};
// matrici: prospettiva costruita come nelle figure, oppure ortogonale a partire dalla loro funzione P
const prosp=(E,f,rg,u2,z,cy,w,h,n=.05,F_=40)=>{const a=(F_+n)/(F_-n),b=-2*F_*n/(F_-n),row=(v,k)=>[...v.map(x=>x*k),-(v[0]*E[0]+v[1]*E[1]+v[2]*E[2])*k],D=row(f,1),X=row(rg,2*z/w),Y0=row(u2,2*z/h),Y=Y0.map((v,i)=>v+D[i]*(1-2*cy/h)),Z=D.map((v,i)=>v*a+(i===3?b:0));const R=[X,Y,Z,D],o=[];for(let c=0;c<4;c++)for(let r=0;r<4;r++)o.push(R[r][c]);return o};
const orto=(P,w,h,L=12)=>{const o=P([0,0,0]),e=[[1,0,0],[0,1,0],[0,0,1]].map(P),R=[[],[],[],[0,0,0,1]];for(let i=0;i<3;i++){R[0].push((e[i][0]-o[0])*2/w);R[1].push(-(e[i][1]-o[1])*2/h);R[2].push((e[i][2]-o[2])/L)}R[0].push(o[0]*2/w-1);R[1].push(1-o[1]*2/h);R[2].push(o[2]/L);const q=[];for(let c=0;c<4;c++)for(let r=0;r<4;r++)q.push(R[r][c]);return{M:q,occ:un(e.map(x=>-(x[2]-o[2])))}};
// ---- alone
const pc=document.createElement('canvas'),pg=pc.getContext('2d');
function alone(g,w,h,k=.5){const s=g.canvas,W=Math.max(8,s.width>>2),H=Math.max(8,s.height>>2);if(pc.width<W||pc.height<H){pc.width=Math.max(pc.width,W);pc.height=Math.max(pc.height,H)}pg.globalCompositeOperation='copy';pg.imageSmoothingQuality='high';pg.drawImage(s,0,0,W,H);pg.globalCompositeOperation='multiply';pg.drawImage(pc,0,0,W,H,0,0,W,H);
 g.save();g.globalCompositeOperation='lighter';g.imageSmoothingQuality='high';for(const[d,a]of[[2,.55],[5,.45],[12,.4]]){const a2=Math.max(2,W/d|0),b2=Math.max(2,H/d|0);pg.globalCompositeOperation='source-over';if(pc.height<H*2)pc.height=H*2,pg.drawImage(s,0,0,W,H);pg.clearRect(0,H,W,H);pg.drawImage(pc,0,0,W,H,0,H,a2,b2);g.globalAlpha=k*a;g.drawImage(pc,0,H,a2,b2,0,0,w,h)}g.restore()}
// il buco nero del viaggio, visto da r0 raggi e da 'inc' gradi sopra il disco
const buco=(g,r,t,r0,inc,fov=52)=>{const i=inc*Math.PI/180,c=Math.cos(i),s=Math.sin(i);return frag(g,r,'bn',{time:t%4e3,r0,tanf:Math.tan(fov*Math.PI/360),Tm:5600,expo:2.2,mode:0,uDisk:1,uDop:1,uGrid:0,er:[c,s,0],et:[0,0,1],cx:[0,0,1],cy:[-s,c,0],cz:[-c,-s,0]})};
return{ok:true,frag,buco,solidi,alone,pelle,tubo,palla,freccia,astro,prosp,orto,cv,Q,prova:()=>Object.keys(F).map(n=>{prog(n);return n})};
})();
