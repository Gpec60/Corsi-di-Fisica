// Lezioni semplici, domande, prove e legami per indici, derivata covariante con i numeri, gruppi e quantità conservate
'use strict';
{
const R=String.raw,vic=(a,b,e=.02)=>Math.abs(a-b)<=e;
const cambia=(id,a,b)=>{if(!SEM[id].h.includes(a))throw Error('testo non trovato in '+id+': '+a.slice(0,40));SEM[id].h=SEM[id].h.replace(a,()=>b)};
par('controvariante','Controvariante','Con l\'indice in alto: conta i passi. Se il passo raddoppia, il numero si dimezza.','componenti');
par('covar','Covariante','Con l\'indice in basso: conta le linee attraversate. Se il passo raddoppia, raddoppia anche il numero.','componenti');
par('traccia','Traccia','La somma della diagonale di una tabella con un indice in alto e uno in basso. È uguale per tutti.','misti');
par('divergenza','Divergenza','Quanto un vento esce da un punto in tutte le direzioni.','nabla');
par('simmetria','Simmetria','Una mossa che lascia una cosa com\'era.','gruppo');
par('gruppo','Gruppo','Un insieme di mosse che si possono fare una dopo l\'altra, e disfare, senza uscire dall\'insieme.','gruppo');
par('giro','Quantità di giro','Quanto qualcosa gira attorno a un centro: distanza per velocità di traverso. In fisica si chiama momento angolare.','killing');

// ---------- testi già presenti, resi più espliciti
cambia('componenti',R`<p>A volte il numerino sta in basso, $v_1$. È un secondo modo di leggere la stessa freccia: invece di contare i passi, si guarda quanto la freccia «va d'accordo» con ciascun passo. Se i passi sono lunghi uno e ad angolo retto, i due modi danno lo stesso numero. Per questo a scuola non se ne parla.</p>`,
R`<p>A volte il numerino sta in basso, $v_1$. È un secondo modo di leggere la stessa freccia: invece di contare i passi, si guarda quanto la freccia «va d'accordo» con ciascun passo. Per saperlo si moltiplicano i due spostamenti verso destra, poi i due verso l'alto, e si somma.</p>
<h3>Con i numeri</h3>
<p>È la figura come la trovi all'inizio.</p>
<ul><li>La freccia va 3 a destra e 1 in su.</li><li>Il primo passo va 1 a destra.</li><li>Il secondo va 1 a destra e 1 in su.</li></ul>
<p><b>Contiamo i passi.</b> Due del primo tipo e uno del secondo: 2 + 1 = 3 a destra, e 1 in su. Ci siamo. Quindi $v^1=2$ e $v^2=1$.</p>
<p><b>Guardiamo l'accordo.</b> Con il primo passo: 3 per 1, più 1 per 0, fa 3. Con il secondo: 3 per 1, più 1 per 1, fa 4. Quindi $v_1=3$ e $v_2=4$.</p>
<h3>I due nomi</h3>
<p>Raddoppia il primo passo. I passi che servono si dimezzano, da 2 a 1: il numero in alto va <b>contro</b> il cambiamento e si chiama {{controvariante|<b>controvariante</b>}}. L'accordo invece raddoppia, da 3 a 6: va <b>insieme</b> al cambiamento e si chiama {{covar|<b>covariante</b>}}.</p>
<p>Moltiplica le coppie e somma: 2 per 3, più 1 per 4, fa 10. È il quadrato della lunghezza della freccia, e viene 10 con qualunque passo.</p>
<p>Se i passi sono lunghi uno e ad angolo retto, i due modi danno gli stessi numeri. Per questo a scuola non se ne parla.</p>`);
cambia('covettori',R`<p>Il bello è che il conto non dipende da come tieni il foglio. Tutti contano le stesse linee.</p>`,
R`<h3>Con i numeri</h3>
<p>Una pila si descrive dicendo quante linee attraversa <b>ogni passo</b>. Diciamo 1 per il primo e 2 per il secondo. Una freccia fatta di 2 passi del primo tipo e 1 del secondo ne attraversa</p>
<p class="riga">1 × 2 + 2 × 1 = 4 linee</p>
<p>Se raddoppi il primo passo, ogni passo attraversa il doppio delle linee, ma di passi ne serve la metà: 2 × 1 + 2 × 1, ancora 4. I due cambiamenti si cancellano. Ecco perché si moltiplica sempre un numero in alto con uno in basso.</p>
<h3>Chi sta in alto, chi sta in basso</h3>
<ul><li><b>In alto</b> ciò che si percorre: uno spostamento, una {{velocita}}. Si disegna con una freccia.</li><li><b>In basso</b> ciò che si misura a ogni passo: una salita, quanto si scalda l'aria camminando, le creste di un'onda. Si disegna con una pila di linee.</li></ul>
<p>Tutti contano le stesse linee, comunque tengano il foglio.</p>`);
cambia('trasformazione',R`<h3>L'idea da portare via</h3>`,R`<h3>Quanti numerini</h3>
<p>Un numero semplice, come la temperatura, non ha numerini. Una freccia ne ha uno. Questa tabella ne ha due, perché le domande sono due: in che direzione taglio, e in che direzione guardo la forza. Ogni numerino può stare in alto o in basso, e si comporta come hai visto: in alto va contro il cambiamento dei passi, in basso lo segue. Fra due tappe lo proviamo.</p>
<h3>L'idea da portare via</h3>`);
cambia('derivata',R`<p>Perché è importante?`,R`<h3>Con i numeri</h3>
<p>Il vento va a 10 verso est. Tu sei a est del centro: soffia tutto «via dal centro», quindi leggi 10 e 0. Cammini in tondo per un quarto di giro e arrivi a nord. Ora lo stesso vento soffia tutto di traverso: leggi 0 e 10. I numeri sono cambiati completamente, il vento per niente. La correzione $\Gamma$ rimette a posto proprio questo.</p>
<p>Perché è importante?`);
cambia('regole',R`<div><a href="#levicivita">`,R`<div><a href="#indici">Alzare e abbassare</a><small>La metrica traduce una freccia nella sua pila di linee, e viceversa.</small></div>
<div><a href="#misti">Tre forme</a><small>La stessa macchina con i numerini in alto, in basso o misti.</small></div>
<div><a href="#levicivita">`);
cambia('regole',R`<div><a href="#geodetiche">`,R`<div><a href="#nabla">∇ con i numeri</a><small>Più Γ per ogni numerino in alto, meno Γ per ogni numerino in basso.</small></div>
<div><a href="#geodetiche">`);
cambia('orbite',R`<p>Avvicina l'orbita`,R`<p>Per disegnarla bastano due numeri che non cambiano mai lungo la strada: l'{{energia}} e la {{giro|quantità di giro}}. Ci sono perché lo spazio attorno a una palla è uguale in ogni momento e da ogni lato. È la regola della tappa scorsa.</p>
<p>Avvicina l'orbita`);

// ---------- lezioni nuove
lez('indici','Alzare e abbassare i numerini',R`<p>Una {{vettore|freccia}} e una {{covettore|pila di linee}} sembrano cose diverse. Eppure a ogni freccia ne corrisponde una: le linee che le stanno di traverso, più fitte quanto più la freccia è lunga. Trascina la punta bianca e guarda le linee calde seguirla.</p>
<p>Chi fa la traduzione? La {{metrica}}, il righello. È il suo secondo mestiere.</p>
<ul><li><b>Abbassare</b> il numerino: dalla freccia alle linee, da $v^1$ a $v_1$.</li><li><b>Alzare</b> il numerino: dalle linee alla freccia.</li></ul>
<h3>Con i numeri</h3>
<p>Nella figura la freccia è fatta di 2 passi del primo tipo e 1 del secondo. La tabella della metrica è scritta sotto. Si prende la prima riga, 1 e 1, e si moltiplica con i passi:</p>
<p class="riga">1 × 2 + 1 × 1 = 3</p>
<p>Poi la seconda, 1 e 2:</p>
<p class="riga">1 × 2 + 2 × 1 = 4</p>
<p>3 e 4 sono i numeri in basso. Controlla sulla figura: il primo passo attraversa 3 linee, il secondo 4. I puntini le contano.</p>
<h3>Nello spaziotempo</h3>
<p>Tocca «Spaziotempo». Qui il righello ha il segno meno davanti al tempo, e abbassare un numerino vuol dire una cosa sola: <b>cambiare segno alla parte di tempo</b>.</p>
<p>Guarda le linee: non stanno più di traverso alla freccia. Se la freccia è la strada di un viaggiatore, quelle linee sono i suoi {{simult|«nello stesso istante»}}. Sono le stesse linee inclinate del diagramma di Minkowski, e saltano fuori da sole.</p>`,
['Nella figura il primo passo attraversa 3 linee calde. Quanto vale v₁, il numero in basso?',['1','2','3'],2,'Il numero in basso è proprio questo: quante linee attraversa quel passo.',{k:'s',v:[3,1],e1:[1,0],e2:[1,1]}]);

lez('misti','Una macchina, tre tabelle',R`<p>Un {{tensore}} è una macchina: entra una {{vettore|freccia}}, ne esce un'altra. Quella nella figura raddoppia tutto ciò che va in orizzontale. Le frecce azzurre entrano, le calde escono.</p>
<p>Per scriverla con i numeri servono due numerini. Ognuno può stare in alto o in basso, quindi ci sono tre modi:</p>
<ul><li><b>Uno in alto e uno in basso</b>, $T^i{}_j$: «metto dentro il passo numero $j$, quanti passi numero $i$ escono?»</li><li><b>Tutti e due in basso</b>, $T_{ij}$: «quanto va d'accordo ciò che esce con il passo numero $i$?»</li><li><b>Tutti e due in alto</b>, $T^{ij}$: la stessa macchina, che accetta pile di linee al posto delle frecce.</li></ul>
<p>Dall'uno all'altro si passa con la {{metrica}}, come nella tappa scorsa. Tre tabelle diverse, una macchina sola.</p>
<h3>Con i numeri</h3>
<p>Il primo passo va 1 a destra. La macchina lo raddoppia: ne escono 2 del primo tipo e 0 del secondo. Il secondo passo va 1 a destra e 1 in su, e diventa 2 a destra e 1 in su: cioè 1 passo del primo tipo e 1 del secondo. Metti le due risposte in colonna: è la prima tabella sotto la figura.</p>
<h3>Che cosa resta uguale</h3>
<p>Trascina le punte azzurre. I numeri cambiano tutti, ma nella tabella mista la somma della diagonale resta 3. Si chiama {{traccia|<b>traccia</b>}}. Funziona solo con un numerino in alto e uno in basso, perché i loro cambiamenti si cancellano. Nelle altre due tabelle la stessa somma non vuol dire niente.</p>
<p>Tocca «Non fa niente». La tabella mista ha 1 sulla diagonale e 0 altrove, con qualunque passo. E la tabella con i numerini in basso è proprio la metrica.</p>`,
['Trascini le punte azzurre. Quale somma della diagonale resta uguale?',['Quella della tabella mista','Quella con gli indici in basso','Tutte e tre'],0,'Un numerino in alto e uno in basso: i due cambiamenti si cancellano.',{k:'a',e1:[1.6,.4],e2:[-.4,1.2]}]);

lez('nabla','La derivata covariante con i numeri',R`<p>Ora il vento può cambiare davvero da un punto all'altro. Come si misura il cambiamento vero?</p>
<ol><li>Parti da un punto e guarda la {{vettore|freccia}} del vento, quella bianca.</li><li>Fai un passo, portandola con te senza girarla. È la freccia grigia.</li><li>Confrontala con il vento che trovi lì, la freccia calda.</li></ol>
<p>La differenza, in <b>oro</b>, è la {{covariante|derivata covariante}} in quella direzione. Trascina il punto e cambia la direzione del passo.</p>
<h3>Con i numeri</h3>
<p>Scegli «Sorgente»: il vento esce dal centro, e a distanza $r$ la sua forza è $r$. Lo leggi con le due frecce «via dal centro» e «in tondo».</p>
<ul><li>Fai un passo di 1 <b>via dal centro</b>: il numero cresce di 1. Fin qui basta la {{derivata}} normale.</li><li>Ora un passo <b>in tondo</b>: i numeri non cambiano, la derivata normale dice zero. Ma guarda la freccia d'oro: il vento è cambiato, perché ha girato. La correzione $\Gamma$ aggiunge il pezzo che mancava, e fa 1 anche lei.</li></ul>
<p>In tutto 1 + 1 = 2. Questa somma si chiama {{divergenza|<b>divergenza</b>}} e dice quanto vento nasce in quel punto. Senza $\Gamma$ avresti trovato 1, cioè metà.</p>
<h3>Più o meno?</h3>
<p>La regola è corta:</p>
<p class="riga">più Γ per ogni numerino in alto, meno Γ per ogni numerino in basso</p>
<p>Il motivo lo conosci già. I numeri in alto e quelli in basso cambiano in versi opposti, quindi anche le correzioni sono opposte. Tocca «Indice in basso» e guarda i segni nella tabella di mezzo.</p>
<h3>A che cosa serve</h3>
<p>«L'{{energia}} non sparisce» si scrive con questa derivata: in ogni punto quello che esce è quello che manca dentro. Funziona con qualunque carta e in qualunque spazio curvo.</p>`,
['Con la sorgente, fai un passo in tondo. Che cosa dice la freccia d\'oro?',['Il vento non è cambiato','Il vento è cambiato nella direzione del passo','Il vento si è fermato'],1,'I numeri letti sono gli stessi, ma il vento ha girato. È il pezzo che la derivata normale non vede.',{f:'s',i:'su',p:[2,0],a:90}]);

lez('gruppo','Simmetrie e gruppi',R`<p>Chiudi gli occhi mentre qualcuno gira un triangolo come quello della figura di un terzo di giro. Li riapri: ti sembra tutto come prima. Una mossa che lascia una cosa com'era si chiama <b>simmetria</b>.</p>
<p>Il triangolo ne ha sei: tre giri e tre specchi. (Anche «non fare niente» è una mossa: vale come giro di zero gradi.) Trovale tutte con i bottoni.</p>
<h3>Che cos'è un gruppo</h3>
<p>Prova a combinare le mosse quanto vuoi. Finisci sempre in una delle sei posizioni. Un insieme di mosse così si chiama {{gruppo|<b>gruppo</b>}}:</p>
<ul><li>due mosse di fila sono ancora una mossa dell'insieme;</li><li>c'è la mossa «sto fermo»;</li><li>ogni mossa si può disfare.</li></ul>
<h3>L'ordine conta</h3>
<p>Gira e poi specchia. Rimetti a posto. Specchia e poi gira. Arrivi in due posizioni diverse. Succede anche nella vita: prima i calzini e poi le scarpe non è come prima le scarpe e poi i calzini.</p>
<h3>Il cerchio</h3>
<p>Il triangolo si può girare solo a scatti. Il cerchio di quanto vuoi, anche di pochissimo. Le sue mosse sono infinite e scivolano l'una nell'altra.</p>
<p>Che c'entra con la relatività? Anche le leggi della fisica hanno mosse che le lasciano com'erano: spostarsi, girarsi, aspettare, salire su un treno che va dritto. Nella prossima tappa le mettiamo in fila.</p>`,
['Giri il triangolo di 120° per tre volte. Dove ti ritrovi?',['Alla posizione di partenza','A testa in giù','In una posizione nuova'],0,'Tre volte 120° fa 360°: un giro intero, cioè la mossa «sto fermo».',{k:'tri'}]);

lez('poincare','Le dieci mosse dello spaziotempo',R`<p>La bandierina bianca è piantata nello {{spaziotempo}}. L'asta va verso il futuro, il cono è la strada della luce. Quali mosse puoi fare senza cambiare le leggi della fisica?</p>
<div class="fasi"><div><b>Aspettare</b><small>1 mossa. Un esperimento fatto domani dà lo stesso risultato.</small></div><div><b>Spostarsi</b><small>3 mosse: avanti, di lato, in su. A Roma e a Tokyo la fisica è la stessa.</small></div><div><b>Girarsi</b><small>3 mosse, una per ogni asse. Nello spazio non c'è una direzione speciale.</small></div><div><b>Correre</b><small>3 mosse, una per direzione. Su un treno che va dritto tutto funziona come da fermi.</small></div></div>
<p>In tutto <b>dieci</b>. Insieme formano il {{gruppo}} di <b>Poincaré</b>. Se togli attese e spostamenti e tieni giri e corse, ne restano sei: è il gruppo di <b>Lorentz</b>.</p>
<p>Che cosa resta uguale, come il triangolo di prima? L'{{intervallo}}, il Pitagora con il meno. Tutta la relatività ristretta sta in questa frase: <b>le mosse che non cambiano l'intervallo</b>.</p>
<h3>Anche qui l'ordine conta</h3>
<p>Scegli due mosse. La figura le fa in un ordine e nell'altro, e pianta due bandierine.</p>
<ul><li><b>Gira e aspetta</b>: coincidono. L'ordine non conta.</li><li><b>Corri e aspetta</b>: si staccano. Se aspetti un'ora mentre corri, alla fine sei anche altrove.</li><li><b>Corri in due direzioni</b>: si staccano, e quello che avanza è un giro. È la rotazione di Wigner della tappa di prima, vista dall'alto.</li></ul>
<h3>Un regalo per ogni mossa</h3>
<p>La matematica Emmy Noether scoprì una cosa bellissima: ogni simmetria di questo tipo regala una quantità che non cambia mai. Le leggi sono uguali domani? Allora l'{{energia}} si conserva. Sono uguali qui e là? Si conserva la {{impulso|quantità di moto}}. Sono uguali in ogni direzione? Si conserva la {{giro|quantità di giro}}. Più avanti lo proverai con una collina.</p>`,
['Scegli «Gira» e «Aspetta». Che cosa fanno le due bandierine?',['Si staccano','Coincidono','Spariscono'],1,'Girarsi e poi aspettare, o aspettare e poi girarsi: è lo stesso.',{A:'g',B:'t',a:.8,b:.9}]);

lez('killing','Ogni simmetria conserva qualcosa',R`<p>Una pallina attraversa una collina andando sempre dritta: niente la spinge di lato. Sulla collina però «dritto» è una strada che piega, una {{geodetica}}.</p>
<p>In basso ci sono due linee. Quella azzurra è la {{velocita}} al quadrato. Quella calda è la {{giro|<b>quantità di giro</b>}}: quanto la pallina gira attorno alla cima. Si dice $L$. La strada piega, ma la linea calda resta <b>piatta</b>.</p>
<h3>Perché?</h3>
<p>La collina è rotonda: girala attorno alla cima e sembra ferma. È una {{simmetria}}. Le freccette verdi mostrano come si gira.</p>
<p>Ora <b>rovina la simmetria</b> con il cursore. La collina si schiaccia, le freccette la portano fuori posto, e la linea calda comincia a ondulare. La quantità di giro non è più al sicuro.</p>
<p class="riga">una simmetria → una quantità che non cambia</p>
<p>La linea azzurra invece resta piatta comunque. Anche lei ha la sua simmetria: la collina è uguale oggi e domani.</p>
<h3>Con i numeri</h3>
<p>Lontano dalla collina, dove è quasi piatto, $L$ è facile: quanto passi lontano dal centro, per la velocità. All'inizio la pallina è lanciata a 0,7 dal centro e va a 1, quindi $L=0{,}7$. Dall'altra parte la strada è diversa, ma il conto fa ancora 0,7.</p>
<h3>Attorno a un buco nero</h3>
<p>Lo spazio attorno a una palla è uguale in ogni momento e da ogni lato. Due simmetrie, due quantità al sicuro: l'{{energia}} e la quantità di giro. Bastano queste per disegnare tutte le orbite della prossima tappa.</p>
<p>La freccia che dice «spostati così e non cambia niente» porta il nome di Wilhelm Killing, un matematico tedesco: è un <b>vettore di Killing</b>.</p>`,
['Schiacci la collina. Quale delle due linee smette di essere piatta?',['Quella azzurra, la velocità','Quella calda, la quantità di giro','Nessuna'],1,'La collina non è più uguale da tutte le parti. Resta però uguale nel tempo, e la velocità si salva.',{A:1.2,b:.7,e:.9,p:1}]);

Object.assign(LEGA,{
wigner:'Abbiamo sommato velocità sulla stessa linea. E se la seconda spinta va di lato?',
gruppo:'Due spinte hanno dato una spinta più un giro. Per capire perché, bisogna guardare le mosse tutte insieme.',
poincare:'Dal triangolo allo spaziotempo: stesse regole, mosse diverse.',
indici:'La metrica misura le frecce. Sa anche trasformarle in pile di linee.',
misti:'Sappiamo alzare e abbassare un indice. Con due indici le forme possibili diventano tre.',
levicivita:'Metrica e macchine misurano lunghezze e direzioni. Per aree e volumi serve un\'altra tabella.',
nabla:'Il vento di prima era costante, e il risultato era zero. Prendiamone uno che cambia davvero.',
killing:'Risolvere quell\'equazione è difficile. C\'è una scorciatoia: cercare le simmetrie.',
orbite:'Abbiamo l\'equazione e due quantità che non cambiano. La prima soluzione è lo spazio attorno a una palla sola.'});
Object.assign(SFIDE,{
indici:[['Muovi e₁ finché non attraversa nessuna linea calda.',s=>s.k==='s'&&Math.abs(FIG.indici.k(s).lo[0])<.06&&Math.hypot(...s.e1)>.4&&Math.abs(FIG.indici.k(s).D)>.1,'Corre lungo le linee, di traverso alla freccia: v₁ vale zero, anche se di passi e₁ ne servono comunque.'],['Nello spaziotempo, trova una freccia le cui linee le corrono accanto.',s=>s.k==='m'&&Math.abs(FIG.indici.k(s).q)<.12&&Math.hypot(...s.v)>1,'È una freccia di luce: v in alto per v in basso fa zero.']],
misti:[['Con «Fa scivolare», trova una base in cui la tabella T con gli indici in basso ha la prima casella uguale a 4.',s=>{const o=s.k==='t'&&FIG.misti.k(s);return!!o&&vic(o.giu[0][0],4,.12)},'Per esempio e₁ lungo 2 in orizzontale: due indici in basso, due fattori 2. La traccia è rimasta 2.'],['Con «Allunga», trova due passi per cui la tabella mista ha zero fuori dalla diagonale.',s=>{const o=s.k==='a'&&FIG.misti.k(s);return!!o&&Math.abs(o.mi[0][1])<.05&&Math.abs(o.mi[1][0])<.05},'Un passo in orizzontale e uno in verticale: la macchina allunga ciascuno senza spostarlo. Sono le sue direzioni proprie.']],
nabla:[['Con il vento di taglio, trova un passo lungo il quale il vento non cambia.',s=>s.f==='t'&&s.a%180===0,'Se ti muovi in orizzontale il vento resta uguale: la freccia d\'oro sparisce.'],['Trova un vento che cambia in ogni direzione, ma con divergenza zero.',s=>s.f==='v','Il vortice: gira tutto insieme, quindi niente nasce e niente sparisce.']],
gruppo:[['Trova tutte e sei le posizioni del triangolo.',s=>s.k==='tri'&&s.vis.length===6,'Tre giri e tre specchi. Qualunque altra combinazione ricade qui.'],['Con il quadrato, torna alla partenza usando almeno due specchi.',s=>s.k==='quad'&&s.gg===0&&s.f===0&&s.sto.filter(q=>q==='m').length>=2,'Due specchi di fila si cancellano: ogni specchio disfa sé stesso.']],
poincare:[['Trova due mosse diverse, tutte e due di almeno 0,5, per cui l\'ordine non conta.',s=>s.A!==s.B&&Math.min(Math.abs(s.a),Math.abs(s.b))>=.5&&FIG.poincare.gap(s)<.004,'Per esempio girare e aspettare, oppure aspettare e spostarsi.'],['Corri e poi spostati: fai staccare le due bandierine il più possibile.',s=>s.A==='x'&&s.B==='s'&&Math.abs(s.a)===1&&Math.abs(s.b)===1,'Chi corre non è d\'accordo su «nello stesso istante»: uno spostamento gli diventa anche un\'attesa.']],
killing:[['Rovina la simmetria finché L cambia di almeno 0,3 lungo la strada.',s=>FIG.killing.va(s)>=.3,'Collina storta, garanzia caduta. La linea azzurra invece non si è mossa.'],['Sulla collina rotonda, fai passare la pallina senza nessuna quantità di giro.',s=>s.e===0&&s.b===0&&s.p>.6,'Passa dritta sulla cima: non gira attorno a niente, quindi L è zero.']]});
Object.assign(FSEM,{
indici:{n:{'Assi obliqui':'Sul foglio'},o:s=>{const o=FIG.indici.k(s);if(s.k==='m')return`In alto: tempo <b>${it(o.up[0],2)}</b>, strada <b>${it(o.up[1],2)}</b>. In basso: tempo <b>${it(o.lo[0],2)}</b>, strada <b>${it(o.lo[1],2)}</b>. È cambiato solo il segno del tempo. ${Math.abs(o.q)<.12?'Questa è una freccia di luce: le linee le corrono accanto.':o.q<0?'Le linee sono i «nello stesso istante» di chi viaggia lungo la freccia.':'Nessuno può viaggiare lungo questa freccia: è più inclinata della luce.'}`;return Math.abs(o.D)<.08?'I due passi vanno nella stessa direzione: così non si può raggiungere ogni punto.':`In alto, passi da fare: <b>${it(o.up[0],2)}</b> e <b>${it(o.up[1],2)}</b>. In basso, linee attraversate da ogni passo: <b>${it(o.lo[0],2)}</b> e <b>${it(o.lo[1],2)}</b>.<br>La tabella della metrica che traduce:${mat(o.g,v=>it(v,2))}`}},
nabla:{c:{a:'Direzione del passo'},n:{'Di taglio':'Più forte in alto'}},
killing:{c:{b:'Quanto passa lontano dal centro'}}});
}
