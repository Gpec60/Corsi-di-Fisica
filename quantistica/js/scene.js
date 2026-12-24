// Scene calcolate dalla scheda grafica (WebGL) e copiate dentro le figure.
// SC.frag(g,[x,y,w,h],nome,valori,scala)  disegna la scena nel riquadro; falso se il WebGL non c'è (le figure hanno un disegno di riserva)
'use strict';
const SC=(()=>{
const cv=document.createElement('canvas');cv.width=1024;cv.height=768;
const gl=cv.getContext('webgl',{antialias:false,preserveDrawingBuffer:true,alpha:false});
if(!gl)return{ok:false,frag(){return false},orbitale(){return false}};
const testa=`precision highp float;
uniform vec2 res;uniform float time;const float PI=3.14159265;
float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 bb(float T){float t=clamp(T,800.,40000.)/100.;float r=t<=66.?1.:1.2929*pow(t-60.,-.1332);float g=t<=66.?.39008*log(t)-.63184:1.12989*pow(t-60.,-.0755);float b=t>=66.?1.:t<=19.?0.:.54321*log(t-10.)-1.19625;return pow(clamp(vec3(r,g,b),0.,1.),vec3(2.2));}
vec3 fase(float p){return .56+.44*cos(p-vec3(.25,1.75,3.55));}
vec3 toni(vec3 c){return pow(1.-exp(-c),vec3(1./2.2));}
`;
const F={};
// ---- orbitali dell'idrogeno: |ψ|² è la densità della nebbia, la fase è il colore. Somma di due stati esatti
F.orb=testa+`
uniform vec3 A,B;uniform vec2 pesi,norm;uniform float dfase,Rm,reale,taglio,az,el,dens,zoom,sposta;
float lag(float p,float a,float x){float l0=1.,l1=1.+a-x;if(p<.5)return l0;for(int i=1;i<6;i++){float k=float(i);if(k>=p)break;float l2=((2.*k+1.+a-x)*l1-(k+a)*l0)/(k+1.);l0=l1;l1=l2;}return l1;}
float leg(float l,float m,float c){float s=sqrt(max(0.,1.-c*c)),p=1.;for(int i=1;i<6;i++){if(float(i)>m)break;p*=-(2.*float(i)-1.)*s;}if(l<m+.5)return p;float q=c*(2.*m+1.)*p;for(int i=2;i<7;i++){float L=m+float(i);if(L>l+.5)break;float t=(c*(2.*L-1.)*q-(L+m-1.)*p)/(L-m);p=q;q=t;}return q;}
vec2 psi(vec3 S,float N,vec3 p,float r){float n=S.x,l=S.y,m=abs(S.z),x=2.*r/n;float R=exp(-r/n)*pow(max(x,1e-4),l)*lag(n-l-1.,2.*l+1.,x);float a=N*R*leg(l,m,clamp(p.z/max(r,1e-4),-1.,1.));float f=S.z*atan(p.y,p.x);
 return reale>.5?a*vec2((m>.5?1.4142:1.)*(S.z<0.?sin(-f):cos(f)),0.):a*vec2(cos(f),sin(f));}
vec2 tot(vec3 p){float ro=length(p);vec2 z=pesi.x*psi(A,norm.x,p,ro);if(pesi.y>0.){vec2 w=pesi.y*psi(B,norm.y,p,ro);z+=mat2(cos(dfase),sin(dfase),-sin(dfase),cos(dfase))*w;}return z;}
void main(){vec2 q=(gl_FragCoord.xy-.5*res)/min(res.x,res.y)*2./zoom;q.x-=sposta;
 float ca=cos(az),sa=sin(az),ce=cos(el),se=sin(el);vec3 f=-vec3(ce*ca,ce*sa,se),r=vec3(-sa,ca,0.),u=cross(r,f);
 vec3 o=(-f*3.2+r*q.x*1.02+u*q.y*1.02)*Rm,d=normalize(f+.16*(r*q.x+u*q.y));o-=.16*2.6*(r*q.x+u*q.y)*Rm;
 float b=dot(o,d),D=b*b-dot(o,o)+Rm*Rm;vec3 col=vec3(0.);float tr=1.;
 if(D>0.){float s=sqrt(D),t0=-b-s,dt=2.*s/90.;t0+=dt*h1(vec3(gl_FragCoord.xy,1.));
  vec3 L=normalize(-f*.35+u*.8-r*.55)*Rm*.055;
  for(int i=0;i<90;i++){vec3 p=o+d*(t0+dt*float(i));if(taglio>.5&&p.x>0.)continue;vec2 z=tot(p);float I=dot(z,z)*dens*smoothstep(1.,.85,length(p)/Rm);if(I<.02)continue;
   vec2 z2=tot(p+L);float J=dot(z2,z2)*dens,lu=clamp(.62+1.5*(I-J)/(I+J+.02),.16,1.7);
   float x=min(I,4.),a=1.-exp(-pow(x,1.7)*dt/Rm*13.);float ph=abs(z.y)<1e-5*abs(z.x)?(z.x<0.?PI:0.):atan(z.y,z.x);vec3 k=fase(ph);k=k*k*1.25;col+=tr*a*(k*lu*2.1+vec3(1.)*pow(max(0.,lu-1.),2.)*.55);tr*=1.-a;if(tr<.02)break;}}
 vec3 w=vec3(q*140.,2.);float st=pow(h1(floor(w)),420.);col+=tr*st*vec3(.6,.7,1.)*smoothstep(.5,.0,length(fract(w.xy)-.5));
 gl_FragColor=vec4(toni(col),1.);}`;
// ---- forno: un blocco con un foro, alla temperatura T
F.forno=testa+`
uniform float Tk,lum;
void main(){vec2 q=(gl_FragCoord.xy-.5*res)/res.y*2.;float r=length(q),R=.42;vec3 n3=vec3(q*3.,1.);
 float gr=fbm(n3*vec3(1.,1.,1.))*.6+fbm(vec3(q*vec2(3.,60.),4.))*.4;vec3 K=bb(Tk);
 float luce=clamp(dot(normalize(vec3(.35*(fbm(n3*4.)-.5),.35*(fbm(n3*4.+9.)-.5),1.)),normalize(vec3(-.4,.7,.7))),0.,1.);
 vec3 col=vec3(.10,.105,.12)*(.35+gr)*luce*1.2;
 float buc=1.;for(int i=0;i<8;i++){float a=float(i)*PI/4.+.39;vec2 c=vec2(cos(a),sin(a))*.80;float d=length(q-c);buc*=smoothstep(.030,.045,d);col+=vec3(.12)*smoothstep(.012,.0,abs(d-.055))*luce;}
 col*=mix(.15,1.,buc);
 float an=smoothstep(R+.10,R+.09,r)*smoothstep(R-.01,R+.005,r);col=mix(col,vec3(.16,.165,.19)*(.5+gr)*(1.-.5*dot(q/r,vec2(.5,-.8))),an);
 // le pareti emettono meno del foro: riflettono un po', quindi assorbono meno
 col+=K*lum*.16*(.5+.8*gr)*smoothstep(1.7,.2,r)*buc;
 if(r<R){float g=.97+.05*noise(vec3(q*4.,time*.7));vec3 dentro=K*lum*3.*g;col=dentro+vec3(.0012);}
 col+=K*lum*.5*exp(-max(0.,r-R)*3.2)*step(R,r);
 gl_FragColor=vec4(toni(col),1.);}`;
// ---- onde dietro una doppia fenditura: x da 0 (parete) a D (schermo), somma esatta di sorgenti elementari
F.onde=testa+`
uniform float D,W,d,a,k,spia,xp,f1,f2,cont;
void main(){vec2 p=vec2(gl_FragCoord.x/res.x*(D+xp)-xp,(gl_FragCoord.y/res.y-.5)*W);vec3 col;
 if(p.x<0.){float f=k*p.x-time*5.;float v=.5+.5*cos(f);col=fase(f)*(.10+.55*v*v)*.9;}
 else{vec2 z1=vec2(0.),z2=vec2(0.);for(int i=0;i<7;i++){float s=(float(i)-3.)/6.*a;
   float r=length(p-vec2(0.,d*.5+s))+.02,q=length(p-vec2(0.,-d*.5+s))+.02;z1+=vec2(cos(k*r),sin(k*r))/sqrt(r+.25)/7.;z2+=vec2(cos(k*q),sin(k*q))/sqrt(q+.25)/7.;}
  z1*=f1;z2*=f2;float g=sqrt(p.x+.3)*1.5;float ti=time*5.;
  if(spia>.5){float I=(dot(z1,z1)+dot(z2,z2));vec2 z=dot(z1,z1)>dot(z2,z2)?z1:z2;float v=.5+.5*cos(atan(z.y,z.x)-ti);col=vec3(.55,.62,.75)*I*g*(.25+.6*v*v);}
  else{vec2 z=z1+z2;float I=dot(z,z),ph=atan(z.y,z.x)-ti,v=.5+.5*cos(ph);col=fase(ph)*I*g*(.12+.62*v*v);}}
 gl_FragColor=vec4(toni(col*1.5),1.);}`;
// ---- buco nero che evapora: ombra, luce delle stelle piegata, alone caldo della temperatura di Hawking
F.buco=testa+`
uniform float Tk,lum,R;
vec3 cielo(vec2 q){vec3 c=vec3(0.);for(int k=0;k<3;k++){float z=9.+8.*float(k);vec2 u=q*z+float(k)*3.7,i=floor(u),f=fract(u);float h=h1(vec3(i,float(k)));vec2 o=.25+.5*vec2(h1(vec3(i,5.)),h1(vec3(i,8.)));float d=length(f-o);c+=mix(vec3(1.,.75,.5),vec3(.6,.75,1.),h1(vec3(i,3.)))*step(.72,h)*.0016/(d*d+.0012)*(h-.7);}
 return c+vec3(.10,.08,.12)*pow(fbm(vec3(q*1.6,2.)),2.);}
void main(){vec2 q=(gl_FragCoord.xy-.5*res)/min(res.x,res.y)*2.;float r=length(q);vec3 col=vec3(0.);
 if(r>R){float df=1.15*R*R/(r-.72*R)/r*1.0;col=cielo(q*(1.-df)+vec2(time*.012,0.));}
 float x=max(0.,r-R)/R;vec3 K=bb(Tk);float n=.75+.5*noise(vec3(q/r*4.,time*.8-r*3.));
 col+=K*lum*(.9*exp(-x*9.)+.35*exp(-x*2.2)*n)*step(R,r);col+=vec3(.9,.8,.65)*.35*exp(-pow((r-R*1.01)/(.012),2.));
 col*=smoothstep(R*.985,R,r);gl_FragColor=vec4(toni(col*1.4),1.);}`;
const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',P={};
const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const sh=(t,s,n)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(n+': '+gl.getShaderInfoLog(o));return o};
function prog(n){if(P[n])return P[n];const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS,n));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,F[n],n));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(n+': '+gl.getProgramInfoLog(p));return P[n]={p,u:{}}}
let perso=false;cv.addEventListener('webglcontextlost',e=>{e.preventDefault();perso=true;SC.ok=false});
function frag(g,[x,y,w,h],n,U,scala=1){if(perso)return false;let q;try{q=prog(n)}catch(e){console.error(e.message);return false}
 const k=Math.min(2,devicePixelRatio||1)*scala,W=Math.max(2,Math.round(w*k)),Hh=Math.max(2,Math.round(h*k));if(cv.width<W)cv.width=W;if(cv.height<Hh)cv.height=Hh;
 gl.viewport(0,0,W,Hh);gl.useProgram(q.p);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 for(const[c,v]of Object.entries({res:[W,Hh],time:0,...U})){const l=c in q.u?q.u[c]:q.u[c]=gl.getUniformLocation(q.p,c);if(l==null)continue;typeof v==='number'?gl.uniform1f(l,v):v.length===2?gl.uniform2f(l,...v):gl.uniform3f(l,...v)}
 gl.drawArrays(gl.TRIANGLES,0,3);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(cv,0,cv.height-Hh,W,Hh,x,y,w,h);return true}
// normalizzazione esatta di R_nl·Y_lm
const f_=n=>{let r=1;for(;n>1;n--)r*=n;return r},norma=(n,l,m)=>{m=Math.abs(m);return Math.sqrt((2/n)**3*f_(n-l-1)/(2*n*f_(n+l)))*Math.sqrt((2*l+1)/(4*Math.PI)*f_(l-m)/f_(l+m))};
// raggio della scena e densità di riferimento: la più alta fuori dalla zona vicina al nucleo
const raggio=(n,l)=>(3*n*n-l*(l+1))/2*1.28+1.9*n,RIF={};
const rif=(n,l,m)=>RIF[[n,l,m]]??=(()=>{const a=(3*n*n-l*(l+1))/2;let M=0;for(let i=0;i<60;i++)for(let j=0;j<=24;j++){const r=a*(.45+i/60*1.3),v=Rnl(n,l,r)*Ylm(l,m,j/24);M=Math.max(M,v*v)}m=Math.abs(m);let k=1;for(let i=l-m+1;i<=l+m;i++)k*=i;return M*(2*l+1)/(4*Math.PI)/k})();
function orbitale(g,r,o){const A=o.A,B=o.B||[1,0,0],R=o.Rm||Math.max(raggio(A[0],A[1]),o.B?raggio(B[0],B[1]):0);
 return frag(g,r,'orb',{A,B,pesi:o.B?(o.pesi||[.7071,.7071]):[1,0],norm:[norma(...A),norma(...B)],dfase:o.dfase||0,Rm:R,reale:o.reale?1:0,taglio:o.taglio?1:0,az:o.az||0,el:o.el||0,zoom:o.zoom||1,sposta:o.sposta||0,dens:(o.dens||1)/(o.B?((o.pesi||[.7071])[0]**2)*Math.max(rif(...A),rif(...B)):rif(...A))},o.scala||.75)}
return{ok:true,frag,orbitale,norma,raggio,cv,prova:()=>Object.keys(F).map(n=>{prog(n);return n})};
})();
