// Oggetti in tre dimensioni con luce e profondità, calcolati dalla scheda grafica (WebGL) e copiati dentro le figure.
// SC.solidi(g,[x,y,w,h],matrice,[corpi],opzioni) disegna; SC.alone(g,w,h,k) aggiunge l'alone attorno alle parti chiare.
// Senza WebGL SC.ok è falso e le figure usano un disegno semplice. È il motore del corso "Relatività 1:1", ridotto ai solidi.
'use strict';
const SC=(()=>{
const cv=document.createElement('canvas');cv.width=1024;cv.height=768;
const gl=cv.getContext('webgl',{antialias:true,preserveDrawingBuffer:true,alpha:true,premultipliedAlpha:true});
if(!gl)return{ok:false,solidi(){return false},alone(){}};
const COM=`const float PI=3.14159265;
float h1(vec3 p){p=fract(p*.3183099+vec3(.1,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .5*noise(p)+.25*noise(p*2.03)+.125*noise(p*4.1)+.0625*noise(p*8.2);}
vec3 bb(float T){T=clamp(T,800.,40000.)/100.;vec3 c;
 c.r=T<=66.?1.:1.2929*pow(T-60.,-.1332);
 c.g=T<=66.?.39008*log(T)-.63184:1.1299*pow(T-60.,-.0755);
 c.b=T>=66.?1.:(T<=19.?0.:.54321*log(T-10.)-1.19625);
 c=clamp(c,0.,1.);return c*c;}
vec3 stars(vec3 d,float g){vec3 col=vec3(0.);
 for(int k=0;k<2;k++){float N=k==0?34.:78.;vec3 p=d*N,c=floor(p);float h=h1(c+float(k)*31.);
  if(h>.90){vec3 q=c+.25+.5*vec3(h1(c+3.1),h1(c+7.7),h1(c+1.9));float w=length(normalize(q)-d)*N;
   float b=pow(h1(c+5.5),6.)*5.+.25;col+=bb((3000.+14000.*h1(c+9.2))*g)*b*exp(-w*w*(k==0?150.:75.));}}
 float s=dot(d,normalize(vec3(.35,.86,.3)));float band=exp(-s*s*16.);float n=fbm(d*5.+2.);
 col+=band*(.05+.34*n*n)*bb(5200.*g)*(1.-.75*smoothstep(.42,.6,fbm(d*8.))*exp(-s*s*90.));
 return col*min(pow(g,3.),14.);}
`;
const comp=(v,f,at)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}at.forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);const u={},N=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<N;i++){const a=gl.getActiveUniform(p,i),n=a.name.replace('[0]','');u[n]=[gl.getUniformLocation(p,a.name),a.type]}return{p,u}};
const metti=(q,U)=>{for(const k in U){const a=q.u[k];if(!a)continue;const v=U[k];switch(a[1]){case gl.INT:gl.uniform1i(a[0],v);break;case gl.FLOAT:gl.uniform1f(a[0],v);break;case gl.FLOAT_VEC2:gl.uniform2fv(a[0],v);break;case gl.FLOAT_VEC3:gl.uniform3fv(a[0],v);break;case gl.FLOAT_VEC4:gl.uniform4fv(a[0],v);break;case gl.FLOAT_MAT4:gl.uniformMatrix4fv(a[0],false,v)}}};
const misura=(w,h)=>{const W=Math.max(cv.width,w),H=Math.max(cv.height,h);if(W!==cv.width||H!==cv.height){cv.width=W;cv.height=H}};
const copia=(g,[x,y,w,h],W,H)=>{g.imageSmoothingQuality='high';g.drawImage(cv,0,cv.height-H,W,H,x,y,w,h)};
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
 gl.viewport(0,0,W,H);gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,W,H);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(...(o.colore||[0,0,0]),o.fondo===undefined&&!o.colore?0:1);gl.clear(gl.DEPTH_BUFFER_BIT|(o.fondo===undefined?gl.COLOR_BUFFER_BIT:0));gl.useProgram(sol.p);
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
// matrici: ortogonale a partire dalla loro funzione P
const orto=(P,w,h,L=12)=>{const o=P([0,0,0]),e=[[1,0,0],[0,1,0],[0,0,1]].map(P),R=[[],[],[],[0,0,0,1]];for(let i=0;i<3;i++){R[0].push((e[i][0]-o[0])*2/w);R[1].push(-(e[i][1]-o[1])*2/h);R[2].push((e[i][2]-o[2])/L)}R[0].push(o[0]*2/w-1);R[1].push(1-o[1]*2/h);R[2].push(o[2]/L);const q=[];for(let c=0;c<4;c++)for(let r=0;r<4;r++)q.push(R[r][c]);return{M:q,occ:un(e.map(x=>-(x[2]-o[2])))}};
// ---- alone
const pc=document.createElement('canvas'),pg=pc.getContext('2d');
function alone(g,w,h,k=.5){const s=g.canvas,W=Math.max(8,s.width>>2),H=Math.max(8,s.height>>2);if(pc.width<W||pc.height<H){pc.width=Math.max(pc.width,W);pc.height=Math.max(pc.height,H)}pg.globalCompositeOperation='copy';pg.imageSmoothingQuality='high';pg.drawImage(s,0,0,W,H);pg.globalCompositeOperation='multiply';pg.drawImage(pc,0,0,W,H,0,0,W,H);
 g.save();g.globalCompositeOperation='lighter';g.imageSmoothingQuality='high';for(const[d,a]of[[2,.55],[5,.45],[12,.4]]){const a2=Math.max(2,W/d|0),b2=Math.max(2,H/d|0);pg.globalCompositeOperation='source-over';if(pc.height<H*2)pc.height=H*2,pg.drawImage(s,0,0,W,H);pg.clearRect(0,H,W,H);pg.drawImage(pc,0,0,W,H,0,H,a2,b2);g.globalAlpha=k*a;g.drawImage(pc,0,H,a2,b2,0,0,w,h)}g.restore()}
return{ok:true,solidi,alone,pelle,tubo,palla,freccia,orto,cv};
})();
