// Officina di bra e ket, esercizi con soluzione a passi, storia, libri
'use strict';
{
const $=i=>document.getElementById(i),q=(e,s)=>e.querySelector(s);

// ---------- officina: un sistema a due stati, numeri complessi come coppie [a,b]
const P=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],S=(a,b)=>[a[0]+b[0],a[1]+b[1]],D=(a,b)=>[a[0]-b[0],a[1]-b[1]],J=a=>[a[0],-a[1]],M2=a=>a[0]**2+a[1]**2,X=a=>cx(a[0],a[1],3);
const radice=a=>{const r=Math.hypot(...a);return[Math.sqrt(Math.max(0,(r+a[0])/2)),(a[1]<0?-1:1)*Math.sqrt(Math.max(0,(r-a[0])/2))]};
// "1", "-0,5", "i", "1+2i", "0,7i", "1/2" -> [a,b]; null se non si capisce
const leggi=t=>{t=t.replace(/\s/g,'').replace(/−/g,'-').replace(/,/g,'.').replace(/\*/g,'').toLowerCase();if(!t)return null;const R=/([+-]?)(\d*\.?\d+(?:\/\d*\.?\d+)?)?(i?)/y;let p=0,z=[0,0],n=0;while(p<t.length){R.lastIndex=p;const m=R.exec(t);if(!m||!m[0]||(!m[2]&&!m[3])||(n&&!m[1]))return null;let v=m[2]?m[2].split('/').map(Number).reduce((a,b)=>a/b):1;if(m[1]==='-')v=-v;z[m[3]?1:0]+=v;p=R.lastIndex;n++}return z.every(isFinite)?z:null};
const per=(A,B)=>[0,1].map(i=>[0,1].map(j=>S(P(A[i][0],B[0][j]),P(A[i][1],B[1][j])))),ag=A=>[0,1].map(i=>[0,1].map(j=>J(A[j][i]))),app=(A,v)=>A.map(r=>S(P(r[0],v[0]),P(r[1],v[1]))),scal=(a,b)=>S(P(J(a[0]),b[0]),P(J(a[1]),b[1])),dist=(A,B)=>Math.max(...A.flat().map((a,i)=>Math.sqrt(M2(D(a,B.flat()[i]))))),ID=[[[1,0],[0,0]],[[0,0],[1,0]]],tab=A=>mat(A.map(r=>r.map(X))),col=v=>mat(v.map(a=>[X(a)]));
const autov=A=>{const t=S(A[0][0],A[1][1]),d=D(P(A[0][0],A[1][1]),P(A[0][1],A[1][0])),r=radice(D(P(t,t),d.map(x=>4*x)));return[S(t,r),D(t,r)].map(x=>x.map(y=>y/2))};
const vett=(A,l)=>{const a=[A[0][1],D(l,A[0][0])],b=[D(l,A[1][1]),A[1][0]],n=v=>Math.sqrt(M2(v[0])+M2(v[1]));let v=n(a)>=n(b)?a:b,N=n(v);if(N<1e-9)return null;v=v.map(x=>x.map(y=>y/N));const g=M2(v[0])>1e-9?v[0]:v[1],m=Math.sqrt(M2(g)),f=J(g).map(y=>y/m);return v.map(x=>P(x,f))};
const OP={x:['σₓ','0','1','1','0'],y:['σᵧ','0','-i','i','0'],z:['σ_z','1','0','0','-1'],h:['Hadamard','0,70711','0,70711','0,70711','-0,70711'],n:['Un\'osservabile qualunque','2','1-i','1+i','1'],s:['Sali (σ₊)','0','1','0','0']},ST={'0':['|0⟩','1','0'],p:['|+⟩','1','1'],i:['|+i⟩','1','i'],t:['0,6 |0⟩ + 0,8 |1⟩','0,6','0,8']};
const campo=(id,n)=>`<input type="text" id="${id}" aria-label="${n}" autocomplete="off" autocapitalize="off" spellcheck="false">`,pul=(o,w)=>`<div class="seg">${Object.entries(o).map(([k,v])=>`<button type="button" data-w="${w}" data-k="${k}">${v[0].replace('_z','<sub>z</sub>')}</button>`).join('')}</div>`;
$('offin').innerHTML=`<h3>Lo stato |ψ⟩</h3>${pul(ST,'v')}<div class="m2" style="grid-template-columns:1fr;max-width:170px">${campo('o-v0','prima componente dello stato')}${campo('o-v1','seconda componente dello stato')}</div>`+['A','B'].map(n=>`<h3>L'operatore ${n}</h3>${pul(OP,n)}<div class="m2">${[0,1,2,3].map(i=>campo('o-'+n+i,`${n}, riga ${(i>>1)+1}, colonna ${i%2+1}`)).join('')}</div>`).join('');
const metti=(w,k)=>(w==='v'?ST:OP)[k].slice(1).forEach((x,i)=>$('o-'+w+i).value=x);metti('v','i');metti('A','x');metti('B','z');
const conti=()=>{const l=id=>{const e=$(id),z=leggi(e.value);e.setAttribute('aria-invalid',!z);return z},v0=[l('o-v0'),l('o-v1')],[A,B]=['A','B'].map(n=>{const a=[0,1,2,3].map(i=>l('o-'+n+i));return[[a[0],a[1]],[a[2],a[3]]]});
 if([...v0,...A.flat(),...B.flat()].some(z=>!z)){$('offout').innerHTML='<p>C\'è una casella che non riesco a leggere. Scrivi per esempio <b>-0,5</b>, <b>i</b> oppure <b>1+2i</b>.</p>';return}
 const n=Math.sqrt(M2(v0[0])+M2(v0[1]));if(n<1e-9){$('offout').innerHTML='<p>Il vettore nullo non è uno stato: almeno una componente deve essere diversa da zero.</p>';return}
 const v=v0.map(z=>z.map(y=>y/n)),her=A=>dist(A,ag(A))<2e-4,uni=A=>dist(per(A,ag(A)),ID)<2e-4,[l1,l2]=autov(A),Av=app(A,v),m=scal(v,Av),AB=per(A,B),BA=per(B,A),C=AB.map((r,i)=>r.map((a,j)=>D(a,BA[i][j]))),r=[2*P(J(v[0]),v[1])[0],2*P(J(v[0]),v[1])[1],M2(v[0])-M2(v[1])];
 const sg=A=>{const a=scal(v,app(A,v))[0];return Math.sqrt(Math.max(0,scal(app(A,v),app(A,v))[0]-a*a))};let h=`<h3>Lo stato, normalizzato</h3><p>|ψ⟩ = ${col(v)} ⟨ψ| = ${mat([v.map(a=>X(J(a)))])}</p><p>Probabilità di 0: <b>${it(M2(v[0])*100,1)}%</b>, di 1: <b>${it(M2(v[1])*100,1)}%</b>. Sulla sfera di Bloch: (${r.map(x=>it(x,3)).join('; ')}).</p><h3>Che cosa fa A</h3><p>A|ψ⟩ = ${col(Av)} A† = ${tab(ag(A))}</p><p>${her(A)?'A è uguale al suo aggiunto: è un\'<b>osservabile</b>.':'A è diverso dal suo aggiunto: <b>non</b> è un\'osservabile, e la parola «media» qui non ha il solito significato.'} ${uni(A)?'È anche <b>unitario</b>: conserva le probabilità.':''}</p>`;
 if(her(A)){const u=Math.sqrt(M2(D(l1,l2)))<1e-6?null:[vett(A,l1),vett(A,l2)];h+=u?`<p>Risultati possibili di una misura:</p>`+[l1,l2].map((l,i)=>`<p><b>${it(l[0],3)}</b> con probabilità <b>${it(M2(scal(u[i],v))*100,1)}%</b>, e dopo lo stato è ${col(u[i])}</p>`).join(''):`<p>Un solo risultato possibile: <b>${it(l1[0],3)}</b>, sempre.</p>`;h+=`<p>Media ⟨ψ|A|ψ⟩ = <b>${it(m[0],3)}</b>, incertezza ΔA = <b>${it(sg(A),3)}</b>.</p>`}else h+=`<p>⟨ψ|A|ψ⟩ = ${X(m)}. Autovalori: ${X(l1)} e ${X(l2)}.</p>`;
 h+=`<h3>A e B insieme</h3><p>[A, B] = AB − BA = ${tab(C)}</p>`;const com=Math.max(...C.flat().map(M2))<1e-7;h+=`<p>${com?'<b>Commutano</b>'+(her(A)&&her(B)?': si possono conoscere tutte e due insieme.':'.'):'<b>Non commutano</b>: l\'ordine conta.'}</p>`;if(her(A)&&her(B)){const c=scal(v,app(C,v));h+=`<p>Prova di indeterminazione: ΔA · ΔB = <b>${it(sg(A)*sg(B),3)}</b>, e non può essere meno di ½ |⟨[A, B]⟩| = <b>${it(Math.sqrt(M2(c))/2,3)}</b>.</p>`}
 $('offout').innerHTML=h};
$('offin').addEventListener('input',conti);$('offin').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(b){metti(b.dataset.w,b.dataset.k);conti()}});conti();

// ---------- esercizi: [id, testo, risposta, unità, passi, figura, stato]
const hc=H*C0/QE*1e9,EX=[
['wien','La Stella Polare ha una superficie a circa 6000 K. A che lunghezza d\'onda, in nanometri, è massima la sua luce?',2.897772e6/6000,'nm',['Legge di Wien: $\\lambda_{max}T=2{,}898\\cdot10^{-3}$ m·K','$\\lambda=\\dfrac{2{,}898\\cdot10^{-3}}{6000}$','$=4{,}83\\cdot10^{-7}$ m, cioè 483 nm'],'wien',{T:6000,q:'0'}],
['stefan','Un ferro passa da 900 K a 1800 K. Quante volte di più irradia in tutto?',16,'',['Stefan-Boltzmann: la potenza va come $T^4$','La temperatura raddoppia','$2^4=16$'],'forno',{T:1800}],
['medio','Un modo ha gradini alti $h\\nu=2\\,kT$. Quanto vale la sua energia media, in unità di $kT$?',2/(Math.E**2-1),'kT',['$\\langle E\\rangle=\\dfrac{h\\nu}{e^{h\\nu/kT}-1}$','$e^2=7{,}389$','$\\dfrac{2}{6{,}389}=0{,}313$: molto meno del valore classico, che è 1'],'gradini',{x:2}],
['fotone','Quanti elettronvolt trasporta un fotone di luce verde da 520 nm?',hc/520,'eV',['$E=hc/\\lambda$','$hc=1239{,}8$ eV·nm','$1239{,}8/520=2{,}38$ eV'],'foto',{m:'cs',l:520}],
['cesio','Luce da 400 nm sul cesio, che ha lavoro di estrazione 1,95 eV. Con che energia massima escono gli elettroni, in eV?',hc/400-1.95,'eV',['Energia del fotone: $1239{,}8/400=3{,}10$ eV','Se ne spendono 1,95 per uscire','$3{,}10-1{,}95=1{,}15$ eV'],'foto',{m:'cs',l:400,V:0}],
['compton','Un raggio X rimbalza all\'indietro (180°) su un elettrone. Di quanti picometri si allunga la sua onda?',2*H/ME/C0*1e12,'pm',['$\\Delta\\lambda=\\dfrac{h}{mc}(1-\\cos\\theta)$','$h/mc=2{,}426$ pm e $\\cos180°=-1$','$2\\cdot2{,}426=4{,}85$ pm'],'compton',{th:180}],
['balmer','L\'idrogeno salta dal livello 4 al livello 2. Che lunghezza d\'onda emette, in nanometri?',hc/(13.6057*(1/4-1/16)),'nm',['$\\Delta E=13{,}606\\left(\\tfrac14-\\tfrac1{16}\\right)=2{,}551$ eV','$\\lambda=1239{,}8/2{,}551$','486 nm: la riga azzurro-verde'],'bohr',{a:4,b:2}],
['broglie','Un elettrone va a 2000 km/s. Quanto è lunga la sua onda, in nanometri?',H/ME/2e6*1e9,'nm',['$\\lambda=h/(mv)$','$\\dfrac{6{,}626\\cdot10^{-34}}{9{,}109\\cdot10^{-31}\\cdot2\\cdot10^6}$','$=3{,}64\\cdot10^{-10}$ m = 0,364 nm: poco più di un atomo'],'giro',{n:3}],
['due','Due ampiezze valgono $1$ e $i$. Senza normalizzare, quanto vale il modulo quadro della somma?',2,'',['La somma è $1+i$','$|1+i|^2=1^2+1^2$','$=2$. Le frecce sono ad angolo retto: nessuna interferenza.'],'frecce',{k:'m',A:[1,0],B:[0,1]}],
['norma','Lo stato $3\\ket0+4i\\ket1$ non è normalizzato. Dopo averlo normalizzato, che probabilità ha il risultato 1?',.64,'',['Norma al quadrato: $3^2+|4i|^2=9+16=25$','Probabilità di 1: $|4i|^2/25$','$16/25=0{,}64$'],'bloch',{k:'s',th:106.26,ph:90}],
['braket','$\\ket\\psi=\\tfrac1{\\sqrt2}(\\ket0+i\\ket1)$ e $\\ket\\phi=\\tfrac1{\\sqrt2}(\\ket0-i\\ket1)$. Quanto vale $\\braket{\\phi|\\psi}$?',0,'',['Il bra è coniugato: $\\bra\\phi=\\tfrac1{\\sqrt2}(\\bra0+i\\bra1)$','$\\tfrac12(1\\cdot1+i\\cdot i)$','$\\tfrac12(1-1)=0$: sono ortogonali. Senza coniugare avresti trovato 1.'],'braket',{p:45,q:45,f:180}],
['filtri','Luce verticale su un filtro a 30° dalla verticale, poi su uno a 60°. Che frazione di fotoni passa tutti e due?',Math.cos(PI/6)**4,'',['Primo filtro: $\\cos^230°=0{,}75$','Fra i due filtri ci sono altri 30°: di nuovo $0{,}75$','$0{,}75^2=0{,}5625$'],'polari',{m:'1',a:30,b:60}],
['autov','Quanto vale l\'autovalore più grande di $\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}$?',2,'',['Traccia 2, determinante 0','$\\lambda^2-2\\lambda=0$','$\\lambda=0$ e $\\lambda=2$. L\'autovettore di 2 è a 45°.'],'operatore',{a:1,b:1,d:1,p:45}],
['delta','I risultati 1 e 4 hanno probabilità uguali. Quanto vale l\'incertezza $\\Delta A$?',1.5,'',['$\\langle A\\rangle=2{,}5$','$\\langle A^2\\rangle=\\tfrac12(1+16)=8{,}5$','$\\sqrt{8{,}5-6{,}25}=1{,}5$'],'misura',{c:[1,0,0,1]}],
['spin60','Uno spin «su» entra in un magnete girato di 60°. Con che probabilità esce «su» lungo il nuovo asse?',.75,'',['$p=\\cos^2(\\theta/2)$, metà angolo','$\\cos^230°$','$=0{,}75$'],'sg',{m:'1',t:60}],
['indet','Un elettrone è localizzato entro $\\Delta x=0{,}1$ nm. Quanto vale almeno l\'incertezza sulla velocità, in km/s?',HB/2/1e-10/ME/1e3,'km/s',['$\\Delta p\\ge\\dfrac{\\hbar}{2\\Delta x}=5{,}27\\cdot10^{-25}$ kg·m/s','Si divide per la massa: $\\Delta v\\ge5{,}79\\cdot10^5$ m/s','579 km/s. Ecco perché un atomo non può essere fermo.'],'indet',{f:'g',s:.5}],
['buca','In una buca il primo livello è a 0,4 eV. Quanta energia serve per portare la particella dal secondo al terzo, in eV?',2,'eV',['$E_n=n^2E_1$','$(9-4)\\cdot0{,}4$','$=2$ eV'],'buca',{A:[0,1,1,0,0,0]}],
['tunnel','Un muro spesso lascia passare circa una particella su 1000, e conta solo l\'esponenziale. Con un muro spesso il doppio, quante su un milione?',1,'',['$T\\approx e^{-2\\kappa a}=10^{-3}$','Raddoppiare $a$ eleva al quadrato: $10^{-6}$','Una su un milione'],'tunnel',{V:8,a:.8,E:6}],
['osc','Un oscillatore è nel livello $n=3$. Quanto vale la sua energia in unità di $\\hbar\\omega$?',3.5,'ħω',['$E_n=(n+\\tfrac12)\\hbar\\omega$','$3+\\tfrac12$','$=3{,}5$. Sotto di sé ha tre quanti da togliere, non di più.'],'osc',{k:'n',n:3}],
['stati','Quanti stati ha il livello $n=3$ dell\'idrogeno, contando anche lo spin?',18,'',['$l=0,1,2$ con $2l+1$ valori di $m$: $1+3+5=9$','Due orientazioni dello spin per ognuno','$2\\cdot9=18=2n^2$'],'orbitali',{n:3,l:2,m:0}],
['j','Uno spin ha 6 stati possibili. Quanto vale $j$?',2.5,'',['Gli stati sono $2j+1$','$2j+1=6$','$j=\\tfrac52$'],'momento',{j:2.5,m:2.5}],
['bell','Coppia con intreccio massimo e assi a 120° l\'uno dall\'altro. Con che probabilità i due risultati sono uguali?',.25,'',['$E=\\cos120°=-0{,}5$','Probabilità di risultati uguali: $\\tfrac12(1+E)$','$=0{,}25$'],'coppie',{t:45,a:0,b:120}],
['purezza','Un qubit ha $\\vec r=(0{,}6;\\ 0;\\ 0)$. Quanto vale la purezza $\\mathrm{Tr}\\,\\hat\\rho^2$?',.68,'',['$\\mathrm{Tr}\\,\\hat\\rho^2=\\tfrac12(1+|\\vec r|^2)$','$\\tfrac12(1+0{,}36)$','$=0{,}68$'],'densita',{th:90,d:.13}],
['hawk','Un buco nero ha la massa di 10 Soli. Qual è la sua temperatura, in miliardesimi di kelvin?',HB*C0**3/(8*PI*6.6743e-11*10*1.98847e30*KB)*1e9,'nK',['Con una massa solare: $6{,}17\\cdot10^{-8}$ K, cioè 61,7 miliardesimi','La massa è a denominatore','Dieci volte meno: 6,17'],'hawking',{q:'0',m:31.3}]];
window.ESERCIZI=EX;
let fatti={};try{fatti=JSON.parse(localStorage.getItem('qua-esercizi'))||{}}catch(e){}
const conta=()=>{const n=EX.filter(e=>fatti[e[0]]).length;$('punti').textContent=`${n} su ${EX.length} risolti`;q($('prog'),'i').style.width=n/EX.length*100+'%'};
$('exs').innerHTML=EX.map(([id,t,,u,p])=>`<div class="ex"><div><p>${t}</p><ol class="passi" hidden>${p.map(x=>`<li hidden>${x}</li>`).join('')}</ol><div class="seg"><button type="button" data-p>Mostra un passo</button><button type="button" data-f>Provalo nella figura</button></div></div><div><form><input type="text" id="ex-${id}" inputmode="text" autocomplete="off" aria-label="La tua risposta" placeholder="${u?'in '+u:'risposta'}"><button>Controlla</button></form><p class="r" aria-live="polite">${fatti[id]?'Già risolto.':''}</p></div></div>`).join('');
[...$('exs').children].forEach((el,i)=>{const[id,,a,u,,f,set]=EX[i],r=q(el,'.r');
 q(el,'form').onsubmit=e=>{e.preventDefault();const t=q(el,'input').value.trim().replace(/\s/g,'').replace('−','-').replace(',','.'),pc=/%$/.test(t),v=(/^-?\d*\.?\d+\/\d*\.?\d+$/.test(t)?t.split('/').reduce((x,y)=>x/y):parseFloat(t))/(pc&&!u?100:1);if(t===''||isNaN(v)){r.textContent='Scrivi un numero.';return}const ok=Math.abs(v-a)<=Math.max(.02*Math.abs(a),1e-9);if(ok){fatti[id]=1;try{localStorage.setItem('qua-esercizi',JSON.stringify(fatti))}catch(e){}conta()}r.innerHTML=ok?`<b>Giusto.</b> Il valore è ${it(a,a<.01?4:3)}${u?' '+u:''}.`:a&&Math.abs(v+a)<=.02*Math.abs(a)?'Il numero è giusto, il segno no.':v>a?'Troppo grande. Apri un passo se ti serve.':'Troppo piccolo. Apri un passo se ti serve.'};
 q(el,'[data-p]').onclick=e=>{const o=q(el,'.passi');o.hidden=false;const n=q(o,'li[hidden]');if(n)n.hidden=false;if(!q(o,'li[hidden]')){e.target.disabled=true;e.target.textContent='Soluzione completa'}};q(el,'[data-f]').onclick=()=>apri(f,set)});conta();

// ---------- storia: [anno, titolo, testo, rilievo]
$('anni').innerHTML=[
[1859,'La domanda di Kirchhoff','Gustav Kirchhoff dimostra che la luce dentro un forno chiuso dipende solo dalla temperatura, non dal materiale. E sfida i colleghi a trovare la formula. Ci vorranno quarantun anni.'],
[1893,'La legge di Wien','Wilhelm Wien trova che scaldando il corpo il massimo si sposta verso il blu, in proporzione esatta.'],
[1900,'Un atto di disperazione','Max Planck indovina la formula in ottobre. Il 14 dicembre la giustifica dividendo l\'energia in pacchetti. Più tardi chiamerà quel passo «un atto di disperazione».',1],
[1905,'La luce è fatta di quanti','Einstein prende i pacchetti sul serio: la luce stessa è a grani. È l\'articolo che cita il Nobel, non la relatività.',1],
[1913,'I gradini di Bohr','Niels Bohr mette i livelli nell\'atomo e ritrova i colori dell\'idrogeno. Funziona, e nessuno sa perché.'],
[1916,'Millikan ci prova','Robert Millikan passa dieci anni a cercare di smentire Einstein sull\'effetto fotoelettrico. Finisce per misurare <i>h</i> con precisione, confermandolo.'],
[1922,'Due macchie','Stern e Gerlach vedono dividersi in due un fascio di atomi d\'argento. Hanno trovato lo spin, ma ancora non lo sanno.'],
[1923,'Raggi X come biliardo','Arthur Compton mostra che i fotoni urtano gli elettroni come palline.'],
[1924,'Onde di materia','Louis de Broglie, nella tesi di dottorato, propone che anche la materia sia onda. Bose ricava la legge di Planck contando particelle indistinguibili; Einstein traduce e fa pubblicare il lavoro.'],
[1925,'Helgoland','In giugno Werner Heisenberg, in fuga dal polline su un\'isola del Mare del Nord, scrive tabelle che non commutano. Born e Jordan riconoscono le matrici. A dicembre Schrödinger parte per Arosa con l\'idea delle onde.',1],
[1926,'L\'equazione e il caso','Schrödinger pubblica la sua equazione e mostra che dice le stesse cose delle matrici. Max Born capisce che il quadrato dell\'onda è una probabilità.',1],
[1927,'Indeterminazione','Heisenberg trova il limite. Davisson e Germer, e separatamente George Paget Thomson, vedono gli elettroni diffrangere. Suo padre J.J. aveva scoperto l\'elettrone come particella.'],
[1930,'Il libro di Dirac','Paul Dirac pubblica i <i>Principi della meccanica quantistica</i>. I nomi <i>bra</i> e <i>ket</i>, da <i>bracket</i>, arrivano nel 1939.',1],
[1931,'Wigner e i gruppi','Eugene Wigner porta la teoria dei gruppi negli atomi. Alcuni colleghi parlano di «peste dei gruppi».'],
[1932,'Von Neumann','John von Neumann dà alla teoria la sua casa matematica: lo spazio di Hilbert.'],
[1935,'EPR e il gatto','Einstein, Podolsky e Rosen sostengono che la teoria è incompleta. Schrödinger risponde con la parola <i>intreccio</i> e con un gatto.'],
[1948,'Tutte le strade','Richard Feynman riscrive la teoria come somma su tutti i cammini, partendo da un\'idea di Dirac.'],
[1964,'Bell','John Bell, fisico del CERN, scrive nel tempo libero l\'articolo che trasforma un dibattito filosofico in un esperimento.',1],
[1974,'I buchi neri brillano','Stephen Hawking mette insieme quanti e gravità e ritrova la curva di Planck.',1],
[1989,'Un elettrone alla volta','Akira Tonomura e i suoi colleghi filmano la figura della doppia fenditura che si forma punto per punto. A Bologna, nel 1974, Merli, Missiroli e Pozzi avevano già fatto interferire elettroni singoli.'],
[1992,'Il corpo nero più perfetto','Il satellite COBE aveva misurato il fondo cosmico già dal 1989: la curva di Planck, disegnata dall\'universo intero. Nel 1992 trova le piccole increspature da cui nasceranno le galassie.'],
[2015,'Senza scappatoie','Tre esperimenti, a Delft, Vienna e Boulder, violano la disuguaglianza di Bell chiudendo insieme le scappatoie principali.'],
[2022,'Il Nobel dell\'intreccio','Ad Alain Aspect, John Clauser e Anton Zeilinger.'],
[2025,'Cento anni','Il Nobel va a John Clarke, Michel Devoret e John Martinis: hanno visto l\'effetto tunnel e i livelli di energia in un circuito abbastanza grande da tenere in mano.',1]
].map(([a,t,s,g])=>`<div class="anno${g?' g':''}"><b>${a}</b><div><h3>${t}</h3><p>${s}</p></div></div>`).join('');

// ---------- libri: [gruppo, [titolo, autore, perché]]
$('lib').innerHTML=[
['Per cominciare senza paura',[
['QED. La strana teoria della luce e della materia','Richard Feynman','Le frecce che girano, spiegate dal loro inventore a chi non sa la matematica. La tappa sulle ampiezze viene da qui.'],
['Meccanica quantistica. Il minimo indispensabile per fare della (buona) fisica','Leonard Susskind, Art Friedman','Parte dallo spin e usa subito bra e ket. Il miglior ponte fra i due percorsi del corso.'],
['La fisica di Feynman, volume III','Feynman, Leighton, Sands','Comincia dalle due fenditure e dai sistemi a due stati.']]],
['I testi universitari',[
['Introduzione alla meccanica quantistica','David Griffiths','Chiaro, con tanti esercizi. Parte dalle onde.'],
['Meccanica quantistica moderna','J. J. Sakurai, Jim Napolitano','Parte da Stern e Gerlach e costruisce tutto con bra, ket e simmetrie. È il modello delle parti 3, 4 e 6.'],
['Principles of Quantum Mechanics','Ramamurti Shankar','Un lungo primo capitolo di matematica, poi postulati, cammini e simmetrie.'],
['Quantum Mechanics, volumi I e II','Cohen-Tannoudji, Diu, Laloë','Il più completo. Ogni passaggio è scritto.'],
['Meccanica quantistica. Teoria non relativistica','Lev Landau, Evgenij Lifšic','Denso ed elegante, volume 3 del corso. Per chi ha già le basi.'],
['I principi della meccanica quantistica','Paul Dirac','L\'originale. La notazione viene da qui.']]],
['Per andare oltre',[
['Quantum Theory: Concepts and Methods','Asher Peres','La misura, Bell e la matrice densità trattati senza misticismi.'],
['Quantum Computation and Quantum Information','Michael Nielsen, Isaac Chuang','Qubit, intreccio, teletrasporto, decoerenza.'],
['Quantum Theory, Groups and Representations','Peter Woit','Gruppi e algebre di Lie come linguaggio di base.'],
['The Quantum Theory of Fields, volume I','Steven Weinberg','Il capitolo 2 classifica le particelle con il gruppo di Poincaré, alla Wigner.'],
['Quantum Theory for Mathematicians','Brian Hall','Operatori illimitati, domini, Stone-von Neumann: il rigore che nei testi di fisica manca.']]]
].map(([g,L])=>`<h3>${g}</h3>`+L.map(([t,a,p])=>`<div><b>${t}</b><small>${a}</small><small>${p}</small></div>`).join('')).join('');
}
