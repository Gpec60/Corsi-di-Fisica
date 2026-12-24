// La musica letta dalla luce: otto colonne dell'immagine, otto note. Luminosità = volume, azzurro = timbro più brillante, sinistra e destra = posizione.
'use strict';
{
let C=null,on=false,V=[],bass=null,out=null,tm=null;const NOTE=[110,146.83,164.81,220,246.94,329.63,369.99,493.88];
window.audio=()=>{try{C=C||new(window.AudioContext||window.webkitAudioContext)();C.resume();return C}catch(e){return null}};
const small=document.createElement('canvas');small.width=16;small.height=6;const sg=small.getContext('2d',{willReadFrequently:true});
function monta(){out=C.createGain();out.gain.value=0;const cmp=C.createDynamicsCompressor(),dl=C.createDelay(1.5),fb=C.createGain(),wet=C.createGain();dl.delayTime.value=.47;fb.gain.value=.42;wet.gain.value=.35;dl.connect(fb).connect(dl);dl.connect(wet).connect(cmp);out.connect(cmp);out.connect(dl);cmp.connect(C.destination);
  V=NOTE.map((f,i)=>{const o=C.createOscillator(),p=C.createOscillator(),lp=C.createBiquadFilter(),g=C.createGain(),pan=C.createStereoPanner();o.type='triangle';p.type='sawtooth';o.frequency.value=f;p.frequency.value=f*1.004;const pg=C.createGain();pg.gain.value=.22;lp.type='lowpass';lp.frequency.value=400;g.gain.value=0;pan.pan.value=(i-3.5)/4.2;o.connect(lp);p.connect(pg).connect(lp);lp.connect(g).connect(pan).connect(out);o.start();p.start();return{o,p,lp,g,f}});
  const o=C.createOscillator(),g=C.createGain();o.type='sine';o.frequency.value=73.4;g.gain.value=0;o.connect(g).connect(out);o.start();bass={o,g}}
// il canvas più vicino al centro dello schermo
function guarda(){const m=innerHeight/2;let b=null,d=1e9;for(const c of document.querySelectorAll('main canvas')){const r=c.getBoundingClientRect();if(!r.width||r.bottom<60||r.top>innerHeight)continue;const e=Math.abs((r.top+r.bottom)/2-m)-(c.id==='view'?200:0);if(e<d){d=e;b=c}}return b}
let fase=0;
function suona(){if(!on||!C||document.hidden)return;const c=guarda(),t=C.currentTime;fase+=.13;const vg=c&&c.id==='view',g=vg?Math.max(0,viaggio.redsh()):1;if(c&&c.width){try{sg.clearRect(0,0,16,6);sg.drawImage(c,0,0,16,6);const D=sg.getImageData(0,0,16,6).data;V.forEach((v,i)=>{let r=0,b=0,l=0;for(let y=0;y<6;y++)for(let x=2*i;x<2*i+2;x++){const k=(y*16+x)*4,a=D[k+3]/255;r+=D[k]*a;b+=D[k+2]*a;l+=(D[k]*.3+D[k+1]*.6+D[k+2]*.1)*a}l/=12*255;const blu=b/(r+b+1),q=vg?1:.55+.45*Math.sin(fase*.5+i*1.7);v.g.gain.setTargetAtTime(Math.min(.16,.30*Math.pow(l,.8)*q),t,.25);v.lp.frequency.setTargetAtTime(250+3800*Math.pow(blu,2.2)+900*l,t,.3)})}catch(e){}}
  bass.g.gain.setTargetAtTime(vg?(g>.02?.13:0):.05,t,.4);bass.o.frequency.setTargetAtTime(vg?Math.max(22,73.4*g):73.4,t,.4)}
const b=document.getElementById('mus'),vol=document.getElementById('vol');
b.onclick=()=>{if(!audio()){b.textContent='Audio non disponibile';return}if(!out)monta();on=!on;b.setAttribute('aria-pressed',on);vol.hidden=!on;out.gain.setTargetAtTime(on?+vol.value:0,C.currentTime,.4);clearInterval(tm);if(on)tm=setInterval(suona,120)};
vol.oninput=()=>out&&on&&out.gain.setTargetAtTime(+vol.value,C.currentTime,.1);
document.addEventListener('visibilitychange',()=>{if(out)out.gain.setTargetAtTime(on&&!document.hidden?+vol.value:0,C.currentTime,.3)});
window.musica={guarda,liv:()=>V.map(v=>v.g.gain.value)};
}
