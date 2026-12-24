// Monta lezioni, domande, legami e dizionario nella pagina
'use strict';
// ---------- montaggio nella pagina
{
const mk=h=>{const d=document.createElement('template');d.innerHTML=h.trim();return d.content.firstElementChild},G=id=>document.getElementById(id);
const testo=h=>h.replace(/\{\{(\w+)(?:\|([^}]+))?\}\}/g,(_,k,t)=>{const d=DIZ[k];if(!d)throw Error('manca '+k);return`<button type="button" class="par" data-p="${k}">${t||(k==='c'?'<i>c</i>':d.nome.toLowerCase())}</button>`});
const quiz=q=>q?`<div class="prova"><h3>Una domanda sulla figura</h3><p>${q[0]}</p><div class="seg">${q[1].map((o,i)=>`<button type="button" data-i="${i}">${o}</button>`).join('')}</div><p class="r" aria-live="polite"></p><button type="button" class="vedi btn sec" hidden>Guardalo nella figura</button></div>`:'';
const corpo=(id,L)=>testo(L.h)+quiz(L.q);
// parte "Da zero"
const z=mk(`<section id="zero" hidden><div class="band open"><div class="in"><div><h1>Da zero</h1><p>Non serve sapere niente prima. Qui trovi i sette attrezzi che useremo: come si legge una formula, che cosa sono velocità, punto di vista, frecce, derivata, energia. Ogni lezione ha una figura da muovere e una domanda alla fine.</p><p>Le parole sottolineate a puntini si toccano: ti ricordano che cosa vogliono dire.</p></div><ol>${ZERO.map(([i])=>`<li><a href="#${i}">${SEM[i].t}</a></li>`).join('')}</ol></div></div>
${ZERO.map(([i,f])=>`<div class="band les" id="${i}"><div class="in"><h2>${SEM[i].t}</h2><figure data-f="${f}"></figure><div class="txt fac">${corpo(i,SEM[i])}</div></div></div>`).join('')}</section>`);
G('luce1').before(z);
for(const id in SEM){if(ZERO.some(q=>q[0]===id))continue;const b=G(id),inn=b.querySelector('.in');inn.querySelector('h2').after(mk(`<h2 class="fac">${SEM[id].t}</h2>`));inn.querySelector('h2').classList.add('com');const tc=[...inn.querySelectorAll('.txt')].pop();if(tc&&SEM[id].q)tc.append(mk(`<div class="com">${testo(quiz(SEM[id].q))}</div>`));inn.append(mk(`<div class="txt fac">${corpo(id,SEM[id])}</div>`));for(const e of inn.children)if(e.matches('.txt:not(.fac),.two,.reg'))e.classList.add('com')}
for(const id in APRE){const d=G(id).querySelector('.open .in>div'),p=d.querySelector('p');p.classList.add('com');p.after(mk(APRE[id].replace('<p','<p class="fac"')))}
// una riga che lega ogni tappa a quella prima
for(const id in LEGA){const b=G(id),h=b&&b.querySelector('.in');if(h&&LEGA[id]){const t=[...h.children].filter(e=>e.tagName==='H2').pop();t.after(mk(`<p class="lega">${LEGA[id]}</p>`))}}
// dizionario
const s=mk(`<section id="parole" hidden><div class="band"><div class="in"><h1>Le parole</h1><p>Tutte le parole e i simboli del percorso semplice, nell'ordine in cui compaiono. Il titolo porta alla lezione che li spiega.</p><label for="cercap">Cerca una parola</label><input id="cercap" type="text" autocomplete="off"><div class="fasi" id="lpar">${Object.entries(DIZ).filter(([k])=>k!=='atomo0').map(([k,d])=>`<div><a href="#${d.dove}">${d.nome}</a><small>${d.def}</small></div>`).join('')}</div></div></div></section>`);
G('libri').before(s);G('cercap').oninput=e=>{const q=e.target.value.toLowerCase();for(const d of G('lpar').children)d.hidden=!d.textContent.toLowerCase().includes(q)};
// fumetto con la spiegazione
const f=mk('<div id="fum" role="status" hidden></div>');document.body.append(f);
document.addEventListener('click',e=>{const b=e.target.closest('.par');if(!b||(!f.hidden&&f._b===b)){f.hidden=true;return}const d=DIZ[b.dataset.p];f._b=b;f.innerHTML=`<b>${d.nome}</b><span>${d.def}</span>`;f.hidden=false;const r=b.getBoundingClientRect(),w=f.offsetWidth,h=f.offsetHeight;f.style.left=Math.max(10,Math.min(innerWidth-w-10,r.left))+'px';f.style.top=(r.bottom+h+12<innerHeight-60?r.bottom+6:r.top-h-6)+'px'});
document.addEventListener('keydown',e=>{if(e.key==='Escape')f.hidden=true});addEventListener('scroll',()=>f.hidden=true,{passive:true});
document.addEventListener('click',e=>{const b=e.target.closest('.prova button');if(!b)return;const p=b.closest('.prova'),id=p.closest('.band').id,q=SEM[id].q;if(b.classList.contains('vedi')){const c=p.closest('.band').querySelector('figure canvas');c.closest('figure').scrollIntoView({block:'start',behavior:still?'auto':'smooth'});c._f.porta(q[4]);return}const ok=+b.dataset.i===q[2];p.querySelector('.vedi').hidden=!q[4];p.querySelectorAll('.seg button').forEach(x=>x.classList.remove('si','no'));b.classList.add(ok?'si':'no');p.querySelector('.r').textContent=ok?'Giusto. '+q[3]:'Non ancora. Riguarda la figura e riprova.'});
// le dimostrazioni del percorso completo si aprono con un tocco
document.querySelectorAll('.uni').forEach(u=>{const d=document.createElement('details'),h=u.querySelector('h3'),m=document.createElement('summary');d.className='uni';m.textContent=h?h.textContent:'Dimostrazione';if(h){m.innerHTML=h.innerHTML;h.remove()}d.append(m,...u.childNodes);u.replaceWith(d)});
}
