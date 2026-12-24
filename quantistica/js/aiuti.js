// Attrezzi comuni alle figure: disegno, numeri, colore della fase, corpo nero, equazione di Schrödinger
'use strict';
const it=(v,d=2)=>{const s=Number(v).toLocaleString('it-IT',{maximumFractionDigits:d,minimumFractionDigits:0}).replace('-','−');return/^−0(,0+)?$/.test(s)?'0':s};
// notazione scientifica leggibile: 1,2 · 10⁻⁷
const sci=(v,d=2)=>{if(!v)return'0';let e=Math.floor(Math.log10(Math.abs(v)));if(e>=-2&&e<4)return it(v,e<0?d-e:d);let m=v/10**e;if(+m.toFixed(d)>=10){m/=10;e++}return it(m,d)+' · 10<sup>'+String(e).replace('-','−')+'</sup>'};
// potenze di dieci dove il testo non può avere esponenti veri
const apice=h=>h.replace(/<sup>(.*?)<\/sup>/g,(_,e)=>e.replace(/[−\d]/g,c=>c==='−'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]));
const K={bg:'#05060a',ink:'#f3f1ec',dim:'#a7abba',line:'#363a47',ac:'#9cc2ff',hot:'#ff8f66',b:'#6f93d8',oro:'#ffd98a',ver:'#8fd6b0'};
const PI=Math.PI,TAU=2*PI,H=6.62607015e-34,HB=H/TAU,KB=1.380649e-23,C0=299792458,QE=1.602176634e-19,ME=9.1093837e-31;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),vic=(a,b,e=.02)=>Math.abs(a-b)<=e,grad=v=>it(v,0)+'°';
const T=(g,s,x,y,c=K.ink,a='left',z=14)=>{g.fillStyle=c;g.font=z+'px "Instrument Sans",system-ui,sans-serif';g.textAlign=a;g.fillText(s,x,y)};
const Ln=(g,P,c,w=1.5,dash=[])=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.strokeStyle=c;g.lineWidth=w;g.setLineDash(dash);g.stroke();g.setLineDash([])};
const Dot=(g,x,y,r,c)=>{g.beginPath();g.arc(x,y,Math.max(0,r),0,7);g.fillStyle=c;g.fill()};
const Cer=(g,x,y,r,c,w=1.5,dash=[])=>{g.beginPath();g.arc(x,y,Math.max(0,r),0,7);g.strokeStyle=c;g.lineWidth=w;g.setLineDash(dash);g.stroke();g.setLineDash([])};
const Arr=(g,x,y,X,Y,c,w=2)=>{const a=Math.atan2(Y-y,X-x),l=Math.hypot(X-x,Y-y);if(l<2)return;const q=Math.min(11,l*.6);Ln(g,[[x,y],[X-q*.7*Math.cos(a),Y-q*.7*Math.sin(a)]],c,w);g.beginPath();g.moveTo(X,Y);g.lineTo(X-q*Math.cos(a-.4),Y-q*Math.sin(a-.4));g.lineTo(X-q*Math.cos(a+.4),Y-q*Math.sin(a+.4));g.fillStyle=c;g.fill()};
const Box=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
// curva y=f(x) in un riquadro: X e Y portano dai numeri ai pixel
const Cur=(g,f,a,b,X,Y,c,w=2,fill)=>{const n=Math.max(60,Math.round(Math.abs(X(b)-X(a))/2)),P=[];for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;P.push([X(x),Y(f(x))])}if(fill){g.beginPath();g.moveTo(X(a),Y(0));P.forEach(p=>g.lineTo(...p));g.lineTo(X(b),Y(0));g.fillStyle=fill;g.fill()}if(c)Ln(g,P,c,w)};
const mat=(M,f=v=>it(v,2))=>'<span class="mx" style="display:inline-grid;vertical-align:middle;margin:4px 8px;grid-template-columns:repeat('+M[0].length+',auto);column-gap:16px">'+M.flat().map(v=>`<span class="d">${typeof v==='number'?f(Math.abs(v)<5e-4?0:v):v}</span>`).join('')+'</span>';
// numero complesso scritto per intero
const cx=(a,b,d=2)=>{a=Math.abs(a)<5e-3?0:a;b=Math.abs(b)<5e-3?0:b;if(!b)return it(a,d);const m=vic(Math.abs(b),1,.004)?'':it(Math.abs(b),d)+' ';return(a?it(a,d)+(b<0?' − ':' + '):b<0?'−':'')+m+'<i>i</i>'};
// il colore è sempre la fase: 0 caldo, π azzurro, un giro completo torna al colore di partenza
const fase=(p,l=1)=>{const f=q=>Math.round(255*clamp(l*(.56+.44*Math.cos(p-q)),0,1));return`rgb(${f(.25)},${f(1.75)},${f(3.55)})`};
// funzione d'onda: altezza = grandezza, colore = fase
const Onda=(g,n,re,im,X,Y,y0,mod=(r)=>r)=>{for(let i=0;i<n-1;i++){const a=Math.hypot(re[i],im[i]),b=Math.hypot(re[i+1],im[i+1]);if(a<.002&&b<.002)continue;const x=X(i),z=X(i+1);g.fillStyle=fase(Math.atan2(im[i],re[i]));g.beginPath();g.moveTo(x,y0);g.lineTo(x,Y(mod(a)));g.lineTo(z+.6,Y(mod(b)));g.lineTo(z+.6,y0);g.fill()}};
// colore di un corpo a temperatura t, luminosità al massimo
const kelvin=t=>{t=clamp(t,800,40000)/100;const r=t<=66?255:329.7*(t-60)**-.1332,v=t<=66?99.47*Math.log(t)-161.12:288.12*(t-60)**-.0755,b=t>=66?255:t<=19?0:138.52*Math.log(t-10)-305.04;return[r,v,b].map(x=>clamp(x,0,255))};
const kel=(t,a=1)=>`rgba(${kelvin(t).map(Math.round).join()},${a})`;
// colore della luce di una sola lunghezza d'onda (nm); fuori dal visibile grigio
const nmCol=(l,a=1)=>{let r=0,v=0,b=0;if(l<380||l>750)return`rgba(150,150,170,${a})`;if(l<440){r=(440-l)/60;b=1}else if(l<490){v=(l-440)/50;b=1}else if(l<510){v=1;b=(510-l)/20}else if(l<580){r=(l-510)/70;v=1}else if(l<645){r=1;v=(645-l)/65}else r=1;const f=l<420?.45+.55*(l-380)/40:l>700?.45+.55*(750-l)/50:1;return`rgba(${[r,v,b].map(x=>Math.round(255*(.12+.88*x*f))).join()},${a})`};
// vedute in tre dimensioni: gira attorno a z di a, inclina di e
const V3=(a,e,cx0,cy,z)=>{const ca=Math.cos(a),sa=Math.sin(a),ce=Math.cos(e),se=Math.sin(e);return p=>{const x=ca*p[0]-sa*p[1],y=sa*p[0]+ca*p[1];return[cx0+x*z,cy-(p[2]*ce+y*se)*z,-(y*ce-p[2]*se)]}};
const gira3=(s,x,y,ph)=>{if(ph===0){s._g=[x,y,s.a,s.e];return true}if(!s._g)return;s.a=s._g[2]+(x-s._g[0])*.01;s.e=clamp(s._g[3]+(y-s._g[1])*.01,-1.5,1.5);return true};
const gauss=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(TAU*Math.random());
// trasformata di Fourier veloce sul posto, n potenza di 2
const FFT=(re,im,inv)=>{const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}for(let l=2;l<=n;l<<=1){const a=(inv?1:-1)*TAU/l,wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<n;i+=l){let c=1,d=0;for(let k=0;k<l/2;k++){const p=i+k,q=p+l/2,x=re[q]*c-im[q]*d,y=re[q]*d+im[q]*c;re[q]=re[p]-x;im[q]=im[p]-y;re[p]+=x;im[p]+=y;const t=c*wr-d*wi;d=c*wi+d*wr;c=t}}}if(inv)for(let i=0;i<n;i++){re[i]/=n;im[i]/=n}};
// particella in una dimensione, ħ = m = 1: passo cinetico in p, passo potenziale in x (Trotter-Strang)
const Schr=(n,L,V)=>{const dx=L/n,x=i=>(i-n/2)*dx,k=i=>TAU/L*(i<n/2?i:i-n),S={n,L,dx,x,k,re:new Float64Array(n),im:new Float64Array(n),V:Float64Array.from({length:n},(_,i)=>V(x(i)))};
 S.pacco=(x0,s,p)=>{let N=0;for(let i=0;i<n;i++){const u=x(i)-x0,a=Math.exp(-u*u/4/s/s);S.re[i]=a*Math.cos(p*u);S.im[i]=a*Math.sin(p*u);N+=a*a*dx}N=Math.sqrt(N);for(let i=0;i<n;i++){S.re[i]/=N;S.im[i]/=N}return S};
 S.passo=(dt,m=1)=>{const{re,im}=S,rot=(i,f)=>{const c=Math.cos(f),s=Math.sin(f),a=re[i];re[i]=a*c+im[i]*s;im[i]=im[i]*c-a*s};for(let q=0;q<m;q++){for(let i=0;i<n;i++)rot(i,S.V[i]*dt/2);FFT(re,im);for(let i=0;i<n;i++)rot(i,k(i)**2/2*dt);FFT(re,im,1);for(let i=0;i<n;i++)rot(i,S.V[i]*dt/2)}};
 S.prob=(a,b)=>{let q=0;for(let i=0;i<n;i++)if(x(i)>=a&&x(i)<b)q+=(S.re[i]**2+S.im[i]**2)*dx;return q};
 S.mom=()=>{const a=S.re.slice(),b=S.im.slice();FFT(a,b);return{a,b}};
 S.medie=()=>{let X=0,V=0,P=0,E=0,N=0;for(let i=0;i<n;i++){const d=(S.re[i]**2+S.im[i]**2)*dx;X+=x(i)*d;V+=S.V[i]*d}const{a,b}=S.mom();for(let i=0;i<n;i++){const d=a[i]**2+b[i]**2;N+=d;P+=k(i)*d;E+=k(i)**2/2*d}return{x:X,p:P/N,E:V+E/N}};return S};
// funzioni di Hermite normalizzate, stato n dell'oscillatore (x in unità della sua lunghezza)
const herm=(n,x)=>{let a=PI**-.25*Math.exp(-x*x/2),b=0;for(let k=0;k<n;k++){const c=Math.sqrt(2/(k+1))*x*a-Math.sqrt(k/(k+1))*b;b=a;a=c}return a};
