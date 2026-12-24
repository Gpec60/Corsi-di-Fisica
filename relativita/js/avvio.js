// Percorso a tappe: una sola tappa visibile per volta, indirizzi con #nome
'use strict';
{
const $=i=>document.getElementById(i),A=(s,e=document)=>[...e.querySelectorAll(s)];
const PARTI=[['zero','Da zero'],['luce1','La luce'],['ristretta','Relatività ristretta'],['tensori','I tensori'],['generale','Relatività generale'],['stelle','Vita e morte delle stelle'],['viaggio','Il buco nero']],LAB=[['soluzioni','Soluzioni svolte'],['officina','Officina dei tensori'],['esercizi','Esercizi'],['storia','Un po\' di storia'],['parole','Le parole'],['libri','I libri']];
const VIE={};let TAPPE=[];
for(const v of['sem','com']){const L=VIE[v]=[];for(const[id,n]of PARTI){if(id==='zero'&&v==='com')continue;const s=$(id);if(id==='viaggio'){L.push({id,s,n:'Viaggio nel buco nero',p:n,b:[]});continue}A(':scope>.band',s).forEach((b,i)=>{const o=i===0;L.push({id:o?id:b.id,s,b:[b],n:o?n:(b.querySelector(v==='sem'?'h2.fac':'h2.com')||b.querySelector('h2')).textContent.replace(/^Regola \d+\. /,''),p:n,o})})}}
let via='sem';try{via=localStorage.getItem('rel-via')||'sem'}catch(e){}
let viste={};try{viste=JSON.parse(localStorage.getItem('rel-viste'))||{}}catch(e){}
const corto=t=>{const l=document.querySelector(`.open li a[href="#${t.id}"]`);return l?l.textContent:t.n};
const mappa=()=>{$('mappa').innerHTML=PARTI.filter(p=>TAPPE.some(t=>t.p===p[1])).map(([id,n])=>{const T=TAPPE.filter(t=>t.p===n&&!t.o);return`<div><h3><a href="#${id}">${n}</a></h3><ol>${T.map(t=>`<li><a href="#${t.id}"${viste[t.id]?' class="fatta"':''}>${corto(t)}</a></li>`).join('')}</ol></div>`}).join('')+`<div><h3>Per esercitarsi e consultare</h3><ol>${LAB.map(([id,n])=>`<li><a href="#${id}">${n}</a></li>`).join('')}</ol></div>`;
  const u=TAPPE.find(t=>t.id===viste.ultima);$('ripr').hidden=!u;if(u){$('ripr').href='#'+u.id;$('ripr').textContent='Riprendi: '+corto(u)}};
const montate=new Set();function monta(root){A('figure[data-f]',root).forEach(f=>{if(!montate.has(f)){montate.add(f);mountFig(f,f.dataset.f)}})}
let ora=null;
function vai(){let id=location.hash.slice(1)||'partenza',el=$(id);if(!el){id='partenza';el=$(id)}if(via==='com'&&el.closest('#zero'))percorso('sem');let sez=el.closest('main>section');if(!sez){id='partenza';el=sez=$(id)}
  A('main>section').forEach(s=>s.hidden=s!==sez);const i=TAPPE.findIndex(t=>t.id===id),t=TAPPE[i];if(t&&t.b.length)A(':scope>.band',sez).forEach(b=>b.hidden=!t.b.includes(b));
  $('passo').hidden=!t;if(t){monta(t.b[0]||sez);const p=TAPPE[i-1],n=TAPPE[i+1];$('ind').href='#'+(p?p.id:'partenza');$('ava').href='#'+(n?n.id:'esercizi');$('ava').textContent=n?'Avanti':'Agli esercizi';$('qui').textContent=`Tappa ${i+1} di ${TAPPE.length}: ${corto(t)}`;document.querySelector('#passo i').style.width=(i+1)/TAPPE.length*100+'%';viste[id]=1;viste.ultima=id;try{localStorage.setItem('rel-viste',JSON.stringify(viste))}catch(e){}}
  $('dove').textContent=t?t.p:(LAB.find(l=>l[0]===sez.id)||['',''])[1];if(sez.id==='officina')apriOfficina();if(sez.id==='partenza')mappa();viaggio.dove(sez.id);
  if(ora!==null||id!==sez.id){if(t||el===sez)scrollTo(0,0);else el.scrollIntoView()}ora=id}
addEventListener('hashchange',vai);
document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,select,textarea,canvas,button,.fl'))return;if($('passo').hidden)return;if(e.key==='PageDown'&&scrollY+innerHeight>document.body.scrollHeight-4)location.hash=$('ava').hash});
// i due percorsi: semplice e completo
function percorso(v){via=v;try{localStorage.setItem('rel-via',v)}catch(e){}document.body.classList.toggle('sem',v==='sem');TAPPE=window.TAPPE=VIE[v];A('[data-via]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.via===v));montate.forEach(f=>{const c=f.querySelector('canvas');if(c&&c._f){live.delete(c._f);vis.unobserve(c);sizeFig.unobserve(c)}});montate.clear()}
A('[data-via]').forEach(b=>b.onclick=()=>{if(b.dataset.via===via)return;percorso(b.dataset.via);if($(location.hash.slice(1))&&$(location.hash.slice(1)).closest('#zero')&&via==='com')location.hash='#luce1';else vai()});
A('[data-inizia]').forEach(a=>a.addEventListener('click',()=>percorso(a.dataset.inizia)));percorso(via);
// elenco delle finestre
$('menu').innerHTML='<p style="margin:0 0 4px">Apri qualunque figura in una finestra: puoi spostarla, ridimensionarla e tenerne più di una insieme.</p>'+GRUPPI.map(([n,l])=>`<h3>${n}</h3><div class="seg">${l.split(' ').map(k=>`<button type="button" data-apri="${k}">${NOMI[k]}</button>`).join('')}</div>`).join('');
const chiudi=()=>{$('menu').hidden=true;$('fin').setAttribute('aria-expanded',false)};$('fin').onclick=()=>{const h=$('menu').hidden=!$('menu').hidden;$('fin').setAttribute('aria-expanded',!h)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-apri]');if(b){apri(b.dataset.apri);chiudi()}else if(!e.target.closest('#menu,#fin'))chiudi()});document.addEventListener('keydown',e=>e.key==='Escape'&&chiudi());
if(window.renderMathInElement)renderMathInElement(document.querySelector('main'),TEX);
// stato conservato quando la pagina si aggiorna
const start=d=>{const V=viaggio.S;if(d&&d.S){Object.assign(V,d.S,{cover:false})}vai();const h=window.claude&&window.claude.hot;if(h&&h.snapshot)h.snapshot(()=>({S:{M:V.M,speed:V.speed,disk:V.disk,dop:V.dop,grid:V.grid}}))};
const h=window.claude&&window.claude.hot;h&&h.ready?h.ready(start):start(h&&h.data);
}
