// La musica: campanelli lenti. La luce della figura più vicina al centro sceglie le note, il suo colore il timbro.
'use strict';
{
let C=null,on=false,out=null,tm=null,k=0;const NOTE=[146.83,220,246.94,293.66,329.63,369.99,440,493.88,587.33,659.26,739.99,880];
const pic=document.createElement('canvas');pic.width=12;pic.height=4;const pg=pic.getContext('2d',{willReadFrequently:true}),b=document.getElementById('mus'),vol=document.getElementById('vol');
function monta(){out=C.createGain();out.gain.value=0;const cv=C.createConvolver(),wet=C.createGain(),cmp=C.createDynamicsCompressor(),n=C.sampleRate*4,B=C.createBuffer(2,n,C.sampleRate);for(let c=0;c<2;c++){const d=B.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3.2}cv.buffer=B;wet.gain.value=.5;out.connect(cmp);out.connect(cv).connect(wet).connect(cmp);cmp.connect(C.destination)}
// una campana: tre parziali che si spengono a velocità diverse
const suona=(f,v,chiaro,pan,t)=>{const p=C.createStereoPanner();p.pan.value=pan;p.connect(out);for(const[r,a,d]of[[1,1,3.6],[2.003,.32*chiaro,2.1],[3.01,.18*chiaro,1.1]]){const o=C.createOscillator(),g=C.createGain();o.frequency.value=f*r;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*a,t+.02);g.gain.exponentialRampToValueAtTime(1e-4,t+d);o.connect(g).connect(p);o.start(t);o.stop(t+d+.05)}};
const guarda=()=>{let m=null,d=1e9;for(const c of document.querySelectorAll('main canvas')){const r=c.getBoundingClientRect();if(!r.width||r.bottom<60||r.top>innerHeight)continue;const e=Math.abs((r.top+r.bottom-innerHeight)/2);if(e<d){d=e;m=c}}return m};
function passo(){if(!on||document.hidden)return;const c=guarda();k++;if(c&&c.width){pg.clearRect(0,0,12,4);pg.drawImage(c,0,0,12,4);const D=pg.getImageData(0,0,12,4).data,L=[];let r=1,z=1;for(let x=0;x<12;x++){let s=0;for(let y=0;y<4;y++){const i=(y*12+x)*4;s+=D[i]+D[i+1]+D[i+2];r+=D[i];z+=D[i+2]}L.push(s/3060)}const T=L.reduce((a,v)=>a+v+.02,0);let u=Math.random()*T,i=0;while(i<11&&(u-=L[i]+.02)>0)i++;if(Math.random()<.35+L[i]*2.5)suona(NOTE[i],.10+.12*Math.min(1,L[i]*3),.4+1.4*z/(r+z),(i-5.5)/7,C.currentTime+.02)}if(k%14===1)suona(73.42,.20,.5,0,C.currentTime+.02)}
b.onclick=()=>{try{C=C||new(window.AudioContext||window.webkitAudioContext)();C.resume()}catch(e){b.textContent='Audio non disponibile';return}if(!out)monta();on=!on;b.setAttribute('aria-pressed',on);vol.hidden=!on;out.gain.setTargetAtTime(on?+vol.value:0,C.currentTime,.3);clearInterval(tm);if(on)tm=setInterval(passo,420)};
vol.oninput=()=>out&&on&&out.gain.setTargetAtTime(+vol.value,C.currentTime,.1);
}
