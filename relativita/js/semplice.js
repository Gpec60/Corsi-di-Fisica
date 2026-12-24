// Percorso semplice: le stesse tappe raccontate da zero, più le lezioni di base e il dizionario.
// Nel testo {{chiave}} o {{chiave|parola}} apre la spiegazione di una parola già incontrata.
'use strict';
const DIZ={},SEM={};
const par=(k,nome,def,dove)=>DIZ[k]={nome,def,dove};
const lez=(id,t,h,q)=>SEM[id]={t,h,q};
const R$=String.raw;

// ---------- le parole, nell'ordine in cui si incontrano
for(const[k,n,d,w]of[
['simbolo','Simbolo','Una lettera che sta al posto di un numero. Serve a scrivere una regola che vale sempre, prima di sapere i numeri.','leggere'],
['potenza','Potenza','x² vuol dire x per x. 10³ vuol dire 10 per 10 per 10, cioè 1000. 10⁻³ vuol dire uno diviso mille.','leggere'],
['radice','Radice quadrata','Il contrario del quadrato: √9 = 3, perché 3 per 3 fa 9.','leggere'],
['costante','Costante','Un numero che non cambia mai, in nessun luogo e in nessun momento.','leggere'],
['velocita','Velocità','Quanta strada fai diviso quanto tempo ci metti, insieme alla direzione in cui vai.','velocita'],
['grafico','Grafico','Un disegno in cui ogni punto porta due numeri: uno si legge in orizzontale, l\'altro in verticale.','velocita'],
['pendenza','Pendenza','Di quanto si sale per ogni passo in avanti.','velocita'],
['rif','Sistema di riferimento','Il punto di vista da cui misuri: un righello per i luoghi e un orologio per i tempi, fermi rispetto a te.','riferimento'],
['oss','Osservatore','Chiunque misuri qualcosa con il proprio righello e il proprio orologio. Può essere anche uno strumento.','riferimento'],
['ipo','Pitagora','In un triangolo con un angolo retto, il quadrato del lato lungo è la somma dei quadrati dei due lati corti.','pitagora'],
['vettore','Vettore','Una freccia. Dice due cose insieme: quanto (la lunghezza) e verso dove (la direzione).','freccia'],
['componenti','Componenti','I numeri che descrivono una freccia: quanti passi in orizzontale e quanti in verticale.','freccia'],
['derivata','Derivata','Quanto in fretta cambia qualcosa, proprio in quel punto o in quell\'istante.','derivata0'],
['accel','Accelerazione','Quanto in fretta cambia la velocità. Anche frenare e curvare sono accelerazioni.','derivata0'],
['massa','Massa','Quanto è difficile spostare un corpo o fermarlo. Si misura in chilogrammi.','energia0'],
['forza','Forza','Una spinta o un tiro. È ciò che fa cambiare la velocità.','energia0'],
['energia','Energia','Un conto che torna sempre: può cambiare forma, da altezza a movimento a calore, ma il totale resta lo stesso.','energia0'],
['carica','Carica elettrica','Una proprietà di certe particelle. Può essere positiva o negativa: cariche uguali si respingono, cariche opposte si attirano.','che-cose'],
['campo','Campo','Un valore, o una freccia, per ogni punto dello spazio. La temperatura in una stanza è un campo.','che-cose'],
['onda','Onda','Un\'oscillazione che si sposta. Nella ola allo stadio nessuno cambia posto, eppure l\'onda gira.','che-cose'],
['lung','Lunghezza d\'onda','La distanza fra una cresta e la successiva.','che-cose'],
['c','c','La velocità della luce nel vuoto: circa 300 000 chilometri al secondo.','che-cose'],
['etere','Etere','Una sostanza invisibile che si immaginava riempisse lo spazio per portare la luce. Non c\'è.','uguale'],
['evento','Evento','Qualcosa che accade in un luogo preciso e in un istante preciso, come uno schiocco di dita.','limite'],
['uniforme','Moto uniforme','Andare dritti, sempre alla stessa velocità.','moto'],
['simult','Simultanei','Due eventi sono simultanei se accadono nello stesso istante.','moto'],
['gamma','γ (gamma)','Il numero che dice di quanto rallenta un orologio in moto. Da fermi vale 1, vicino alla velocità della luce diventa enorme.','orologio'],
['spaziotempo','Spaziotempo','Tutti i luoghi e tutti gli istanti messi insieme: l\'elenco completo degli eventi.','minkowski'],
['intervallo','Intervallo','La «distanza» fra due eventi nello spaziotempo. È il numero su cui tutti gli osservatori sono d\'accordo.','minkowski'],
['annoluce','Anno luce','La strada che la luce fa in un anno, quasi diecimila miliardi di chilometri. È una distanza, non un tempo.','gemelli'],
['doppler','Effetto Doppler','Se una sorgente ti viene incontro le onde arrivano più fitte, se si allontana più rade. Per il suono cambia la nota, per la luce il colore.','cielo'],
['fotone','Fotone','Un granello di luce. La luce arriva sempre a pezzi interi, mai a metà.','quasi-luce'],
['impulso','Quantità di moto','Quanto è difficile fermare qualcosa che si muove. Conta sia la massa sia la velocità.','quadrivettori'],
['quadri','Quadrivettore','Una freccia nello spaziotempo. Ha quattro numeri: uno per il tempo e tre per lo spazio.','quadrivettori'],
['curvatura','Curvatura','Quanto la geometria di una superficie si allontana da quella di un foglio piano.','cammina'],
['base','Base','I passi scelti per misurare le frecce, per esempio «un passo a destra» e «un passo in avanti».','componenti'],
['indice','Indice','Un numerino accanto a una lettera che dice quale componente si sta guardando: v¹ è la prima, v² la seconda. In questi casi non è una potenza.','componenti'],
['covettore','Covettore','Una pila di linee parallele. Data una freccia, conta quante linee attraversa.','covettori'],
['tensore','Tensore','Una macchina che riceve frecce e dà numeri o altre frecce. Le sue caselle cambiano se giri gli assi, il risultato no.','trasformazione'],
['matrice','Tabella (matrice)','Numeri disposti in righe e colonne.','trasformazione'],
['coordinate','Coordinate','I numeri che dicono dove sei, come latitudine e longitudine.','metrica'],
['metrica','Metrica','La tabella che, punto per punto, trasforma le coordinate in distanze vere.','metrica'],
['gammas','Simboli di Christoffel (Γ)','I numeri che dicono come cambiano le frecce di base quando fai un passo.','christoffel'],
['covariante','Derivata covariante (∇)','Quanto cambia davvero una freccia, dopo aver tolto il cambiamento della base.','derivata'],
['geodetica','Geodetica','La strada di chi va sempre dritto, senza mai girare il volante, anche su una superficie curva.','geodetiche'],
['trasporto','Trasporto parallelo','Portare con sé una freccia senza mai ruotarla.','trasporto'],
['riemann','Tensore di Riemann','La tabella completa della curvatura in un punto: dice di quanto gira una freccia dopo un piccolo giro.','riemann'],
['ricci','Tensore di Ricci','La parte della curvatura che fa restringere una palla di granelli lasciati cadere.','ricci'],
['weyl','Tensore di Weyl','La parte della curvatura che deforma la palla senza cambiarne, all\'inizio, il volume.','ricci'],
['einstein','Tensore di Einstein','Una combinazione della curvatura costruita in modo che i conti tornino sempre.','bianchi'],
['equiv','Principio di equivalenza','In una cabina chiusa e piccola, gravità e accelerazione non si distinguono.','ascensore'],
['pressione','Pressione','Quanto forte un gas o un liquido spinge sulle pareti.','equazioni'],
['orbita','Orbita','La strada di un corpo che gira attorno a un altro cadendo di continuo senza toccarlo.','orbite'],
['bn','Buco nero','Una regione da cui niente può uscire, nemmeno la luce.','orbite'],
['rs','Raggio di Schwarzschild','La dimensione dell\'orizzonte di un buco nero che non ruota. Per la massa del Sole è circa 3 chilometri.','orbite'],
['orizzonte','Orizzonte','Il confine di un buco nero. Si attraversa solo verso l\'interno.','coni'],
['cono','Cono di luce','L\'insieme di tutti gli eventi che puoi ancora raggiungere, o che la tua luce può toccare.','coni'],
['og','Onda gravitazionale','Un\'increspatura dello spaziotempo che viaggia alla velocità della luce.','onde'],
['galassia','Galassia','Un\'isola di miliardi di stelle tenute insieme dalla gravità. La nostra è la Via Lattea.','quasi-luce'],
['atomo','Atomo','Il mattoncino della materia: un nucleo piccolissimo e pesante con elettroni attorno.','nascita'],
['nucleo','Nucleo','Il centro dell\'atomo, fatto di protoni e neutroni.','nascita'],
['protone','Protone','Particella del nucleo con carica positiva. Il numero di protoni decide di quale elemento si tratta.','nascita'],
['elettrone','Elettrone','Particella leggerissima con carica negativa, che sta attorno al nucleo.','nascita'],
['neutrone','Neutrone','Particella del nucleo senza carica, poco più pesante del protone.','fusione'],
['fusione','Fusione','Due nuclei leggeri si uniscono in uno più pesante e liberano energia.','fusione'],
['elio','Elio','Il secondo elemento: due protoni nel nucleo. Quello dei palloncini.','fusione'],
['nana','Nana bianca','Il nucleo rimasto di una stella come il Sole: grande come la Terra, pesante come una stella.','vita'],
['supernova','Supernova','L\'esplosione di una stella pesante quando il suo nucleo crolla.','vita'],
['sneutroni','Stella di neutroni','Più di un Sole schiacciato in una palla di una ventina di chilometri.','vita']])par(k,n,d,w);

// ---------- lezioni di base
const ZERO=[['leggere','leggi'],['velocita','grafico'],['riferimento','chi'],['pitagora','pita'],['freccia','freccia'],['derivata0','pend'],['energia0','valle']];
lez('leggere','Leggere una formula',R$`<p>Una formula è una frase scritta corta. Invece delle parole usa lettere, e ogni lettera sta al posto di un numero. Una lettera usata così si chiama <b>simbolo</b>.</p>
<p>La figura ti fa leggere tre formule famose. Tocca un pezzo della formula e sotto trovi che cosa vuol dire.</p>
<h3>I segni che useremo</h3><ul>
<li>Due lettere vicine si moltiplicano: $mc$ vuol dire $m$ per $c$.</li>
<li>La linea orizzontale divide: $\frac{s}{t}$ vuol dire $s$ diviso $t$.</li>
<li>Il numerino in alto è una <b>potenza</b>: $c^2$ vuol dire $c$ per $c$.</li>
<li>Il segno $\sqrt{\ }$ è la <b>radice quadrata</b>, il contrario del quadrato: $\sqrt 9=3$ perché 3 per 3 fa 9.</li>
<li>$\approx$ vuol dire «circa uguale».</li></ul>
<h3>I numeri molto grandi</h3>
<p>Per non scrivere file di zeri si usano le potenze di dieci. $10^3$ è 1000, un uno con tre zeri. $10^{-3}$ è il contrario: uno diviso 1000.</p>
<p>Una <b>costante</b> è un simbolo che vale sempre lo stesso numero, ovunque e per sempre. Tutto qui: ogni altro segno lo spiegheremo quando arriva.</p>`,['Quanto vale $3^2+4^2$?',['14','25','49'],1,'3 per 3 fa 9, 4 per 4 fa 16. Insieme fanno 25.']);
lez('velocita','Dove, quando, quanto in fretta',R$`<p>Per dire dove sta una macchina su una strada basta un numero: i metri dalla partenza. Per dire quando, ne basta un altro: i secondi sull'orologio.</p>
<p>La <b>velocità</b> mette insieme i due: quanta strada fai diviso quanto tempo ci metti.</p>$$v=\frac{s}{t}$$
<p>Si legge: la velocità $v$ è lo spazio $s$ diviso il tempo $t$. Se fai 20 metri in 4 secondi, vai a 5 metri al secondo.</p>
<h3>Il grafico</h3>
<p>Sotto la strada c'è un <b>grafico</b>, cioè un disegno in cui ogni punto porta due numeri. In orizzontale si legge il tempo, in verticale la posizione. Mentre la macchina va, il grafico disegna la sua storia.</p>
<p>Più la macchina è veloce, più la linea è ripida. La <b>pendenza</b>, cioè quanto si sale per ogni passo in avanti, è proprio la velocità. Una linea piatta è una macchina ferma. Una linea che scende è una macchina che torna indietro.</p>
<p>Tienilo a mente: fra poco disegneremo così anche i viaggi della luce.</p>`,['Nel grafico la linea è orizzontale. Che cosa fa la macchina?',['Va a velocità costante','È ferma','Torna indietro'],1,'Il tempo passa, ma la posizione resta la stessa: è ferma.']);
lez('riferimento','Rispetto a chi?',R$`<p>Sei seduto in treno e leggi. Ti stai muovendo? Per il passeggero accanto no. Per chi è sul marciapiede sì, e anche in fretta. Hanno ragione tutti e due.</p>
<p>Una velocità ha senso solo se dici <b>rispetto a chi</b> la misuri. Il punto di vista da cui si misura si chiama <b>sistema di riferimento</b>: un righello per i luoghi e un orologio per i tempi, fermi rispetto a chi misura. Chi misura si chiama <b>osservatore</b>.</p>
<p>Nella figura una persona cammina dentro un treno. Dal treno vedi solo la sua camminata. Da terra vedi le due velocità sommate.</p>
<p>Se il treno va a 20 metri al secondo e la persona cammina in avanti a 2, da terra va a 22. Se cammina all'indietro, va a 18.</p>
<p>Sembra ovvio, e per i treni funziona. Con la luce non funziona più, e tutta la relatività nasce da lì.</p>`,['Il treno va a 30 metri al secondo e tu corri verso la coda a 5. A che velocità ti vede chi è a terra?',['35','30','25'],2,'Corri nel verso opposto a quello del treno, quindi 30 meno 5.']);
lez('pitagora','Il teorema di Pitagora',R$`<p>Un angolo retto è l'angolo di un foglio. Un triangolo che ne ha uno si chiama triangolo rettangolo. Ha due lati corti, che formano l'angolo retto, e un lato lungo di fronte.</p>
<p>Se costruisci un quadrato su ogni lato, i due quadrati piccoli insieme occupano esattamente la stessa area di quello grande:</p>$$a^2+b^2=c^2$$
<p>Qui $a$ e $b$ sono i lati corti e $c$ quello lungo. Attenzione: più avanti la lettera $c$ indicherà la velocità della luce. Le lettere sono poche e a volte si riusano.</p>
<p>A che cosa serve? A trovare una <b>distanza</b>. Se cammini 3 metri verso est e 4 verso nord, in linea d'aria sei a 5 metri dalla partenza, perché $9+16=25$ e $\sqrt{25}=5$.</p>
<p>È l'attrezzo più importante del corso. Il rallentamento degli orologi si ricava solo con questo.</p>`,['Fai 6 passi a est e 8 a nord. Quanto sei lontano, in linea d\'aria?',['10 passi','14 passi','48 passi'],0,'36 + 64 = 100, e la radice di 100 è 10.']);
lez('freccia','Una freccia per dire quanto e dove',R$`<p>«Spostati di 5 metri» non basta: verso dove? Alcune cose hanno bisogno di due informazioni, quanto e in quale direzione. Si disegnano con una freccia, che si chiama <b>vettore</b>. La lunghezza dice quanto, la punta dice dove.</p>
<p>Sono frecce la velocità, la forza del vento, lo spostamento. Non lo sono la temperatura o l'età: per quelle basta un numero.</p>
<h3>Le componenti</h3>
<p>Una freccia si può anche raccontare con i numeri: quanti passi in orizzontale e quanti in verticale. Questi numeri si chiamano <b>componenti</b>. Trascina la punta e guardali cambiare.</p>
<p>La lunghezza si trova con {{ipo|Pitagora}}, perché i due passi formano un angolo retto.</p>
<h3>Sommare due frecce</h3>
<p>Metti la seconda dove finisce la prima. La somma va dalla partenza all'arrivo. Con i numeri è ancora più facile: si sommano le componenti.</p>
<p>In fisica un vettore si scrive con una freccina sopra: $\vec v$.</p>`,['Quale di queste cose è un vettore?',['La temperatura','Il vento','Il prezzo del pane'],1,'Del vento serve sapere quanto è forte e da che parte soffia.']);
lez('derivata0','Quanto in fretta cambia',R$`<p>Se una strada sale sempre allo stesso modo, la sua {{pendenza}} è un solo numero. Ma una collina vera è ripida qui e dolce più in là. Come si dà un numero a ogni punto?</p>
<p>Prendi due punti vicini e traccia la linea che li unisce. Poi avvicinali. La linea si assesta su una posizione precisa: tocca la curva senza tagliarla. La sua pendenza è la <b>derivata</b> in quel punto.</p>
<p>La derivata risponde sempre alla stessa domanda: <b>quanto in fretta sta cambiando, proprio qui?</b> Si scrive</p>$$\frac{dy}{dx}$$
<p>e si legge «quanto cambia $y$ per un passettino in $x$». La $d$ vuol dire «un pezzettino di», non è un numero.</p>
<ul><li>La derivata della posizione, nel tempo, è la {{velocita}}.</li><li>La derivata della velocità è l'<b>accelerazione</b>: quanto in fretta cambia la velocità.</li></ul>
<p>In macchina a velocità costante non senti niente. Quando acceleri, freni o curvi, lo senti. Questa differenza sarà preziosa.</p>`,['In cima alla collina, dove smette di salire e comincia a scendere, la derivata vale',['zero','il massimo','un numero negativo'],0,'Proprio in cima la curva è piatta: per un attimo non sale e non scende.']);
lez('energia0','Massa, forza, energia',R$`<p>Spingere un carrello vuoto è facile, spingerlo pieno no. La <b>massa</b> dice quanto è difficile cambiare la velocità di un corpo. Si misura in chilogrammi.</p>
<p>Una <b>forza</b> è una spinta o un tiro. Senza forze un corpo va dritto alla stessa velocità, per sempre. Con una forza accelera, tanto più quanto minore è la massa:</p>$$F=m\,a$$
<p>Si legge: la forza $F$ è la massa $m$ per l'{{accel|accelerazione}} $a$.</p>
<h3>Un conto che torna sempre</h3>
<p>Guarda la pallina nella conca. In alto è ferma, in basso è veloce, poi risale. Quello che perde in altezza lo guadagna in movimento, e viceversa. La somma non cambia mai.</p>
<p>Questa somma si chiama <b>energia</b>. Può essere altezza, movimento, calore, luce, ma non si crea e non sparisce. Quando sembra sparita ha solo cambiato forma: se la pallina si ferma, è diventata calore.</p>
<p>Hai tutti gli attrezzi. Si parte.</p>`,['La pallina passa dal punto più basso. Dove sta la sua energia?',['Tutta nell\'altezza','Tutta nel movimento','È sparita'],1,'In basso è alla massima velocità: l\'altezza persa è diventata movimento.']);

// ---------- luce
lez('che-cose','Che cos\'è la luce',R$`<p>Strofina un palloncino e avvicinalo ai capelli: li tira senza toccarli. Succede perché certe particelle hanno una <b>carica elettrica</b>. Cariche uguali si respingono, cariche opposte si attirano.</p>
<p>Attorno a una carica lo spazio non è più vuoto: in ogni punto c'è una freccia pronta a spingere un'altra carica. Un valore o una freccia per ogni punto dello spazio si chiama <b>campo</b>. Qui sono due: il <b>campo elettrico</b> e il <b>campo magnetico</b>, quello delle calamite.</p>
<p>I due si aiutano. Se uno cambia, fa nascere l'altro. Così l'oscillazione si stacca e viaggia da sola: è un'<b>onda</b>, cioè un'oscillazione che si sposta. Quest'onda è la luce.</p>
<p>La distanza fra due creste si chiama <b>lunghezza d'onda</b>. Per la luce che vediamo è meno di un millesimo di millimetro, e decide il colore. Si misura in nanometri (nm), miliardesimi di metro. Radio, microonde e raggi X sono la stessa cosa, con creste più larghe o più fitte.</p>
<p>Tutte vanno alla stessa velocità, che si indica con <b>$c$</b>: circa 300 000 chilometri al secondo. In un secondo, sette giri e mezzo della Terra.</p>`,['Che differenza c\'è fra le onde radio e la luce verde?',['Sono cose diverse','Solo la distanza fra le creste','Le radio sono più lente'],1,'Sono tutte onde di campo elettrico e magnetico e vanno tutte a c.']);
lez('uguale','Perché va uguale per tutti',R$`<p>Un'onda del mare ha bisogno dell'acqua, il suono dell'aria. Si pensava che anche la luce avesse bisogno di qualcosa, e a quel qualcosa si diede un nome: <b>etere</b>.</p>
<p>Se l'etere c'è, la Terra ci corre dentro e deve sentire un vento, come quando sporgi la mano dal finestrino. Un raggio di luce controvento deve impiegare un po' di più.</p>
<p>Nel 1887 due americani, Michelson e Morley, costruirono uno strumento per accorgersene. Un raggio si divide in due: uno va lungo il vento, l'altro di traverso. Poi tornano e si confrontano, come due nuotatori in un fiume.</p>
<p>Risultato: arrivano insieme, sempre. Nessun vento. L'etere non esiste.</p>
<p>C'è di più. Se insegui un'automobile, la vedi andare più piano. Se insegui la luce, no: la vedi scappare sempre a {{c}}, come se fossi fermo. Vale per {{oss|ogni osservatore}}.</p>
<p>Einstein disse: prendiamolo sul serio. Se quella velocità è uguale per tutti, allora a cambiare devono essere le due cose con cui si misura: lo spazio e il tempo.</p>`,['Corri a metà della velocità della luce dietro a un raggio. A che velocità lo vedi allontanarsi?',['A metà di c','A c','È fermo'],1,'È il fatto strano da cui parte tutto: la vedi andare a c comunque.']);
lez('limite','Perché niente la supera',R$`<p>Una causa viene prima del suo effetto: premi l'interruttore, poi la lampada si accende. Nessuno ha mai visto il contrario.</p>
<p>Chiamiamo <b>evento</b> qualcosa che accade in un luogo e in un istante precisi. Nella figura A è «premo l'interruttore», B è «la lampada si accende». In orizzontale c'è lo spazio, in verticale il tempo, che scorre verso l'alto. Le linee gialle sono la luce.</p>
<p>Se il segnale da A a B è più lento della luce, tutti vedono A prima di B. Si può correre quanto si vuole.</p>
<p>Ora immagina un segnale più veloce della luce. Per te va tutto bene. Ma per qualcuno che corre abbastanza <b>la lampada si accende prima che tu prema</b>. L'effetto verrebbe prima della causa.</p>
<p>Un mondo così non starebbe in piedi: potresti rispondere a una domanda prima che ti venga fatta. Perciò {{c}} non è solo la velocità della luce. È la velocità massima con cui una cosa può influire su un'altra.</p>`,['Perché un segnale più veloce della luce sarebbe un guaio?',['Si scalderebbe troppo','Per qualcuno arriverebbe prima di partire','Non si vedrebbe'],1,'L\'ordine fra causa ed effetto si potrebbe rovesciare.']);

// ---------- ristretta
lez('moto','Perché il moto è relativo',R$`<p>Guarda i tre filmati, uno alla volta.</p>
<p><b>La nave.</b> Dalla cima dell'albero cade una palla. Chi è sulla nave la vede scendere dritta. Chi è a riva la vede fare una curva, perché la nave intanto va avanti. La caduta è una sola, i racconti sono due, e sono giusti entrambi.</p>
<p>Galileo se ne accorse nel Seicento. Chiuso in una cabina, se la nave va dritta e senza scosse, non hai modo di sapere se si muove. Andare dritti sempre alla stessa velocità si chiama <b>moto uniforme</b>.</p>
<p><b>I due astronauti.</b> Nello spazio vuoto si incrociano. Chi si muove dei due? La domanda non ha risposta. Si può dire solo che si muovono <b>l'uno rispetto all'altro</b>.</p>
<p><b>Il lampo.</b> Al centro di un vagone si accende una lampada. Per chi è a bordo la luce tocca le due pareti nello stesso istante. Da terra la parete di dietro va incontro alla luce, quella davanti scappa. La luce va a {{c}} per tutti, quindi tocca prima quella di dietro.</p>
<p>Due eventi nello stesso istante si dicono <b>simultanei</b>. Il filmato mostra che anche «nello stesso istante» dipende da chi guarda.</p>`,['Sei in una nave senza finestre, su un mare liscissimo. Puoi scoprire se la nave si muove?',['Sì, lasciando cadere una palla','Sì, con una bussola','No'],2,'Se il moto è uniforme tutto va come se fossi fermo. Senti solo le accelerazioni.']);
lez('orologio','L\'orologio a luce',R$`<p>Costruiamo l'orologio più semplice che c'è: due specchi e un lampo che rimbalza. Ogni volta che torna giù, tic.</p>
<p>Ora mettiamolo su un'astronave. Chi è a bordo vede il lampo salire e scendere dritto. Tu, che la vedi passare, vedi il lampo fare una strada obliqua, più lunga.</p>
<p>La luce però va a {{c}} per tutti e due. Se la strada è più lunga e la velocità è la stessa, <b>ci vuole più tempo</b>. Per te quell'orologio batte più piano.</p>
<h3>Di quanto?</h3>
<p>La strada obliqua, l'altezza e il tratto percorso dall'astronave formano un triangolo rettangolo. Con {{ipo|Pitagora}} si trova un numero, che si indica con la lettera greca <b>gamma</b>, $\gamma$:</p>$$\gamma=\frac{1}{\sqrt{1-v^2/c^2}}$$
<p>Qui $v$ è la velocità dell'astronave. Se è ferma, $\gamma=1$ e non cambia niente. A 60% di $c$ vale 1,25: quando il suo orologio segna 4 secondi, il tuo ne segna 5.</p>
<p>Non è un difetto dell'orologio. A bordo rallenta tutto allo stesso modo: il cuore, i pensieri, la crescita dei capelli. Per questo a bordo nessuno se ne accorge.</p>`,['A bordo di un\'astronave velocissima, come vedi andare il tuo orologio?',['Più piano','Normale','Più in fretta'],1,'Il tuo va sempre normale. Sono gli altri a vederlo lento.']);
lez('minkowski','Il diagramma di Minkowski',R$`<p>Disegniamo le storie su un foglio. In orizzontale lo spazio, in verticale il tempo che scorre verso l'alto. È un {{grafico}} come quello della macchina, solo con il tempo in piedi.</p>
<p>Ogni punto del foglio è un {{evento}}. Tutti gli eventi insieme formano lo <b>spaziotempo</b>.</p>
<p>Le scale sono scelte in modo che la luce sia una linea a metà strada fra i due assi: le due diagonali tratteggiate. Tu, che stai fermo, sei la linea verticale: non cambi posto, ma il tempo passa.</p>
<p>Le linee azzurre sono la griglia di un altro osservatore, che si muove. Sposta il cursore: i suoi assi si chiudono verso la luce come una forbice. Gli stessi eventi A e B hanno per lui altri numeri, a volte in un altro ordine.</p>
<h3>Su che cosa sono d'accordo?</h3>
<p>Su una sola cosa: l'<b>intervallo</b>, una specie di distanza fra eventi. È quasi {{ipo|Pitagora}}, ma con un segno meno davanti al tempo:</p>$$s^2=-(c\,t)^2+x^2$$
<p>$x$ è la distanza nello spazio, $t$ quella nel tempo. Moltiplicare $t$ per $c$ serve a misurare anche il tempo in metri. Nei tuoi libri potresti trovare i segni scambiati: è solo una scelta, il contenuto è lo stesso.</p>`,['In questo disegno, come appare una persona che sta ferma?',['Un punto','Una linea verticale','Una diagonale'],1,'Resta nello stesso posto, ma il tempo passa: la sua storia è una linea verso l\'alto.']);
lez('treno','Il treno nella galleria',R$`<p>Un treno e una galleria, misurati da fermi, sono lunghi uguali: 100 metri. Ora il treno passa a gran velocità.</p>
<p>Chi è nella galleria vede il treno <b>accorciato</b>, e dice: per un attimo ci stava tutto dentro. Il macchinista vede accorciata la galleria, che per lui è lei a muoversi, e dice: non ci sono mai stato tutto dentro.</p>
<p>Chi ha ragione? Tutti e due. «Ci stava tutto dentro» vuol dire: la coda era già entrata <b>quando</b> il muso stava per uscire. Ma quel «quando» confronta due posti lontani, e abbiamo visto che due eventi {{simult|simultanei}} per uno non lo sono per l'altro.</p>
<p>L'accorciamento vale solo nella direzione del moto, e il numero è sempre {{gamma|γ}}: la lunghezza si divide per γ. A 80% di {{c}}, γ vale 1,67 e il treno di 100 metri ne misura 60.</p>
<p>Nessuno si sente schiacciato. Chi è sul treno, il suo metro lo trova giusto.</p>`,['Il macchinista misura il proprio treno mentre corre. Quanto lo trova lungo?',['60 metri','100 metri','167 metri'],1,'Rispetto a lui il treno è fermo, quindi la lunghezza è quella normale.']);
lez('gemelli','I gemelli',R$`<p>Due gemelli. Uno resta a casa, l'altro va fino a una stella a gran velocità e torna. Quando si riabbracciano, chi ha viaggiato è <b>più giovane</b>. Non «sembra»: ha meno rughe e meno compleanni.</p>
<p>Le distanze fra le stelle si misurano in <b>anni luce</b>: un anno luce è la strada che la luce fa in un anno. È una distanza, non un tempo.</p>
<p>Nella figura il tempo va verso l'alto. La linea dritta è chi resta, quella spezzata chi parte. I puntini sono i compleanni: contali.</p>
<h3>Ma il moto non era relativo?</h3>
<p>Sì, se è {{uniforme|uniforme}}. Ma chi viaggia a un certo punto deve girarsi, e mentre lo fa si sente premere contro il sedile. L'altro non sente niente. I due non sono nella stessa situazione.</p>
<p>Sul foglio normale la strada dritta è la più corta. Nello {{spaziotempo}}, per via di quel segno meno, la linea dritta è quella su cui passa <b>più</b> tempo.</p>
<p>È stato controllato davvero, con orologi precisissimi portati in giro su aerei di linea.</p>`,['Chi dei due gemelli invecchia di più?',['Chi viaggia','Chi resta a casa','Uguale'],1,'La linea dritta nello spaziotempo è quella con più compleanni.']);
lez('cielo','Volare fra le stelle',R$`<p>Quando corri sotto la pioggia, le gocce sembrano venirti addosso da davanti, anche se cadono dritte. Con la luce delle stelle succede lo stesso.</p>
<p>Su un'astronave velocissima le stelle che avevi di lato si spostano in avanti. Tutto il cielo si raccoglie davanti a te e dietro resta quasi vuoto.</p>
<p>Cambiano anche i colori. Conosci la sirena di un'ambulanza: acuta quando arriva, grave quando se ne va. Le onde davanti si infittiscono, quelle dietro si allargano. È l'<b>effetto Doppler</b>. Per la luce, onde più fitte vogliono dire più azzurro, onde più larghe più rosso.</p>
<p>Prova: aumenta la velocità, poi voltati.</p>
<h3>Due velocità non si sommano più</h3>
<p>Da un'astronave a 60% di {{c}} lanci una sonda, in avanti, a 60% di $c$. Da terra non va a 120%, ma a 88%. Anche sommando mille spinte non si arriva mai a $c$.</p>`,['Corri verso una stella gialla. Come cambia il suo colore?',['Verso l\'azzurro','Verso il rosso','Non cambia'],0,'Le vai incontro: le creste ti arrivano più fitte, cioè più azzurre.']);
lez('quasi-luce','Quasi come la luce',R$`<p>Scegli una meta e spingi. Che cosa provi?</p>
<p><b>Niente di strano nel corpo.</b> A velocità costante il cuore batte normale e il caffè resta nella tazza.</p>
<p><b>Le distanze si accorciano.</b> La nostra <b>galassia</b>, un'isola di centinaia di miliardi di stelle, ha il centro a 26 000 {{annoluce|anni luce}}. Se {{gamma|γ}} è 1000, per te diventano 26. Ci arrivi in 26 anni della tua vita, mentre a casa ne passano 26 000.</p>
<p><b>Il cielo si chiude.</b> Tutte le stelle finiscono in un cerchietto davanti a te, e il loro colore va oltre l'azzurro, dove l'occhio non vede più.</p>
<h3>E proprio alla velocità della luce?</h3>
<p>Qui bisogna essere onesti. Non si può. Per spingere fino a {{c}} qualcosa che ha una {{massa}} servirebbe un'{{energia}} infinita. E la domanda «che cosa vede la luce?» non ha risposta, perché nessuno può viaggiare fermo accanto a lei.</p>
<p>Si può dire questo. La luce arriva in granelli chiamati <b>fotoni</b>. Più ti avvicini a $c$, meno tempo passa per te durante il viaggio. Lungo la strada della luce l'{{intervallo}} fra partenza e arrivo è zero. Ma nessun orologio può viaggiare con lei, quindi non c'è un «punto di vista del fotone» da raccontare.</p>`,['Perché non puoi raggiungere la velocità della luce?',['I motori sono deboli','Servirebbe energia infinita','C\'è attrito nello spazio'],1,'Vicino a c ogni piccolo aumento di velocità costa sempre di più, senza fine.']);
lez('wigner','La rotazione di Wigner',R$`<p>Un'astronave riceve una spinta in avanti. Poi una seconda spinta, di lato. Ti aspetti che vada in diagonale, e basta.</p>
<p>Invece succede anche altro: l'astronave si ritrova <b>girata</b>, senza che nessuno l'abbia ruotata. A velocità normali l'effetto è così piccolo che nessuno l'aveva mai notato. Vicino a {{c}} è grande.</p>
<p>Perché? Ognuna delle due spinte cambia che cosa vuol dire {{simult|«nello stesso istante»}}. E per dire com'è orientata un'astronave devi sapere dove stanno prua e poppa nello stesso istante. Cambiando il «nello stesso istante», cambia anche l'orientamento.</p>
<p>Nella figura il quadrato tratteggiato è come te lo aspetti, quello pieno è com'è. Mettendo le due spinte nella stessa direzione la rotazione sparisce.</p>
<p>Succede davvero dentro la materia, dove particelle minuscole corrono e cambiano direzione di continuo. L'effetto si vede nei colori della luce che la materia emette.</p>`,['Quando le due spinte non producono nessuna rotazione?',['Quando sono nella stessa direzione','Quando sono perpendicolari','Mai'],0,'Se spingono lungo la stessa linea, la direzione dell\'astronave resta quella.']);
lez('energia','Energia e massa',R$`<p>Spingi una palla: va più veloce. Continua a spingere. A un certo punto la velocità quasi non aumenta più, anche se continui a spendere {{energia}}. Dove va a finire quell'energia?</p>
<p>Guarda la curva calda. Vicino a {{c}} sale dritta verso l'alto: per ogni passetto in più serve un'energia enorme. La linea tratteggiata è il conto di prima di Einstein, che a bassa velocità è giusto.</p>
<h3>La formula più famosa</h3>$$E=m\,c^2$$
<p>$E$ è l'energia, $m$ la {{massa}}, $c$ la velocità della luce. Dice che anche una cosa <b>ferma</b> possiede energia, per il solo fatto di avere massa. E siccome $c^2$ è un numero gigantesco, è tantissima.</p>
<p>Un grammo di materia, trasformato tutto, darebbe 25 milioni di chilowattora: l'elettricità di circa diecimila famiglie per un anno.</p>
<p>Vale anche al contrario. Una molla compressa pesa un pochino più di una molla distesa. Il Sole brilla perché ogni secondo dimagrisce di oltre quattro milioni di tonnellate.</p>`,['Una tazza di tè caldo e la stessa tazza fredda. Quale ha più massa?',['Quella calda, di pochissimo','Quella fredda','Uguale'],0,'Il calore è energia, e l\'energia ha massa. La differenza è troppo piccola per qualunque bilancia.']);
lez('quadrivettori','I quadrivettori',R$`<p>Una {{vettore|freccia}} sul foglio ha due numeri. Nello spazio ne ha tre: lunghezza, larghezza, altezza. Nello {{spaziotempo}} si aggiunge il tempo e diventano quattro. Una freccia con quattro numeri si chiama <b>quadrivettore</b>.</p>
<p>Perché serve? Perché osservatori diversi vedono numeri diversi, ma la freccia è la stessa. È come guardare una matita da due lati: sembra più lunga o più corta, ma la matita è una.</p>
<p>Nella figura ci sono due frecce, A e B. Cambia osservatore: le {{componenti}} cambiano, la lunghezza della freccia no. Qui «lunghezza» è l'{{intervallo}}, quello con il segno meno.</p>
<h3>La freccia più utile</h3>
<p>Mette insieme due cose che sembravano diverse. Nel posto del tempo c'è l'{{energia}}. Nei tre posti dello spazio c'è la <b>quantità di moto</b>, cioè quanto è difficile fermare qualcosa che si muove. Un camion lento e un proiettile ne hanno molta entrambi.</p>
<p>La lunghezza di questa freccia è la {{massa}}. Per la luce la lunghezza è zero: ha energia, ma non ha massa.</p>`,['Cambi osservatore. Che cosa resta uguale di una freccia nello spaziotempo?',['Le componenti','La lunghezza','Niente'],1,'Le componenti dipendono da chi guarda, la lunghezza no.']);
lez('campo','Il campo elettromagnetico',R$`<p>Una {{carica|carica elettrica}} ferma crea un {{campo}} elettrico. Una carica che si muove crea anche un campo magnetico: è così che funziona un'elettrocalamita.</p>
<p>Ma «si muove» rispetto a chi? Se corri accanto alla carica, per te è ferma, e il campo magnetico <b>sparisce</b>. Allora i due campi non sono due cose. Sono una cosa sola, vista da persone diverse.</p>
<p>Nella figura a sinistra ci sei tu, a destra qualcuno che si muove. Lascia solo la calamita (il cerchio azzurro) e aumenta la velocità: per l'altro compare una freccia calda, un campo elettrico, che per te non c'è.</p>
<p>È la domanda con cui Einstein aprì il suo articolo del 1905.</p>
<p>Dentro una centrale, una dinamo fa proprio questo: muove dei fili accanto a delle calamite, e nei fili nasce una corrente. La luce di casa tua è relatività.</p>
<p>Le sei caselle che descrivono il campo completo si scrivono in una tabella. È il primo esempio di <b>tensore</b>: la prossima parte spiega che cosa sono, un passo alla volta.</p>`,['Per te c\'è solo una calamita. Per chi le passa accanto veloce?',['Solo una calamita','Anche un campo elettrico','Niente'],1,'Elettrico e magnetico sono due facce della stessa cosa.']);

// ---------- tensori
lez('cammina','Camminare su un mondo curvo',R$`<p>Sei una formica su una superficie. Non puoi alzarti a guardarla dall'alto. Puoi scoprire se è curva? Sì, <b>camminando</b>.</p>
<p>Fai questa prova: avanti di un tratto, gira ad angolo retto, avanti dello stesso tratto, gira, e così via quattro volte. Sul pavimento di casa torni al punto di partenza. Su una palla no.</p>
<p>La <b>curvatura</b> misura quanto la geometria si allontana da quella di un foglio piano. Ce ne sono di due tipi.</p>
<ul><li><b>Come una palla</b> (positiva, colori caldi): le strade che partono parallele si avvicinano. Le somme degli angoli dei triangoli superano 180°.</li>
<li><b>Come una sella</b> (negativa, colori freddi): le strade si allontanano, c'è più spazio del previsto. Il piano iperbolico è così in ogni punto.</li></ul>
<h3>E il cilindro?</h3><p>Sembra curvo, ma il quadrato si chiude. Infatti è un foglio arrotolato: srotolandolo non si strappa niente. Per la formica è piatto.</p>
<p>Porti con te anche una freccia gialla che non ruoti mai. Dopo un giro completo su una palla la ritrovi girata. È il segno più sicuro della curvatura, e ci torneremo.</p>`,['Come può una formica scoprire di vivere su una palla?',['Non può','Facendo un quadrato e vedendo che non si chiude','Guardando in alto'],1,'Bastano misure fatte sulla superficie, senza mai uscirne.']);
lez('componenti','Indici in alto e in basso',R$`<p>Trascina le punte. La {{vettore|freccia}} bianca è una cosa vera, per esempio uno spostamento. Le due azzurre sono i <b>passi</b> con cui la misuri. L'insieme dei passi scelti si chiama <b>base</b>.</p>
<p>Le {{componenti}} rispondono a: quanti passi del primo tipo e quanti del secondo servono per arrivare in punta?</p>
<p>Se allunghi i passi, ne servono di meno. La freccia però non si è mossa. È come dire la tua altezza in metri o in centimetri: cambia il numero, non tu.</p>
<h3>I numerini</h3>
<p>Per dire «la prima componente» e «la seconda» si mette un numerino, l'<b>indice</b>: $v^1$ e $v^2$. Attenzione: qui il 2 in alto <b>non</b> vuol dire «al quadrato», è solo un'etichetta.</p>
<p>A volte il numerino sta in basso, $v_1$. È un secondo modo di leggere la stessa freccia: invece di contare i passi, si guarda quanto la freccia «va d'accordo» con ciascun passo. Se i passi sono lunghi uno e ad angolo retto, i due modi danno lo stesso numero. Per questo a scuola non se ne parla.</p>`,['Raddoppi la lunghezza del passo. Che cosa succede al numero di passi?',['Raddoppia','Si dimezza','Resta uguale'],1,'La freccia è la stessa: con passi doppi ne serve la metà.']);
lez('covettori','I covettori',R$`<p>Sulle carte di montagna ci sono linee che uniscono i punti alla stessa altezza. Se il sentiero ne attraversa molte, sali parecchio. Se cammina lungo una linea, resti in piano.</p>
<p>Una pila di linee parallele come queste si chiama <b>covettore</b>. È un contatore: gli dai una {{vettore|freccia}} e lui risponde <b>quante linee attraversa</b>.</p>
<p>Nella figura le linee calde sono quelle attraversate. Gira la freccia finché corre lungo le linee: il conto va a zero.</p>
<p>Frecce e pile di linee sono due famiglie diverse che si completano. Le frecce portano il numerino in alto, le pile in basso. Quando incontri lo stesso {{indice}} una volta in alto e una in basso, vuol dire: <b>fai il conto delle linee</b>.</p>
<p>Il bello è che il conto non dipende da come tieni il foglio. Tutti contano le stesse linee.</p>`,['Cammini lungo una linea della carta di montagna. Quanto sali?',['Molto','Niente','Dipende dalla velocità'],1,'La linea unisce punti alla stessa altezza: resti in piano.']);
lez('trasformazione','Che cos\'è un tensore',R$`<p>Prendi una gomma da cancellare e tirala. Dentro, ogni pezzetto è tirato in una direzione e magari schiacciato in un'altra. Se la tagliassi, che {{forza}} troveresti sul taglio? Dipende da <b>come</b> tagli.</p>
<p>Serve quindi una macchina: le dai la direzione del taglio, cioè una {{vettore|freccia}}, e lei ti dà la forza, un'altra freccia. Una macchina così si chiama <b>tensore</b>. Il nome viene proprio da «tensione».</p>
<p>Per scriverla si usa una tabella di numeri. In matematica si dice <b>matrice</b>.</p>
<p>Ora gira gli assi con il cursore. Tutti i numeri della tabella cambiano, ma la gomma è sempre tirata allo stesso modo: l'ellisse nella figura, il cerchio allungato che riassume la tensione, non si muove.</p>
<h3>L'idea da portare via</h3>
<p>Un tensore è una cosa vera. I suoi numeri dipendono da come la guardi, e cambiano seguendo una regola precisa, così che il risultato sia lo stesso per tutti. Se una legge della fisica è scritta con i tensori, vale per tutti gli osservatori. Era quello che Einstein cercava.</p>`,['Giri gli assi e i numeri della tabella cambiano. La gomma è cambiata?',['Sì','No'],1,'È cambiato solo il modo di descriverla.']);
lez('metrica','La metrica',R$`<p>Ogni carta geografica mente un po'. Sul planisfero la Groenlandia sembra grande come l'Africa, ma è quattordici volte più piccola. Un centimetro sulla carta vale chilometri diversi in punti diversi.</p>
<p>I numeri che dicono dove sei, come latitudine e longitudine, si chiamano <b>coordinate</b>. Per avere le distanze vere serve una tabella di correzione, diversa in ogni punto. Questa tabella è la <b>metrica</b>, e si indica con $g$.</p>
<p>Nella figura ogni ellisse calda è, nella realtà, un cerchio: tutti della stessa grandezza. La carta li deforma. La metrica è ciò che serve per rimetterli a posto.</p>
<h3>Pitagora, corretto</h3>
<p>Per un passo piccolissimo la distanza si trova ancora con {{ipo|Pitagora}}, ma con dei numeri davanti che cambiano da un punto all'altro. Quei numeri sono le caselle di $g$.</p>
<p>Nello {{spaziotempo}} la metrica corregge anche i secondi. Vicino a una massa un orologio batte più piano, e a dirlo è una casella di $g$. Per Einstein <b>la metrica è la gravità</b>.</p>`,['A che cosa serve la metrica?',['A sapere che ora è','A trasformare i numeri della carta in distanze vere','A disegnare meglio'],1,'È il righello giusto per ogni punto.']);
lez('levicivita','Il tensore di Levi-Civita',R$`<p>Tullio Levi-Civita era un matematico di Padova. Il {{tensore}} che porta il suo nome fa una cosa sola: misura <b>aree e volumi con un segno</b>.</p>
<p>Che vuol dire «con un segno»? Guarda le tue mani. Sono uguali, ma la destra non entra nel guanto sinistro. Pollice, indice e medio aperti come tre assi formano due disposizioni diverse. Il segno più o meno dice quale delle due hai.</p>
<p>Il cubo ha 27 caselle, 3 per 3 per 3. Ogni casella ha un'etichetta di tre numeri. La regola è facile:</p>
<ul><li>1, 2, 3 in ordine, anche partendo da un altro numero: <b>+1</b>.</li><li>Ne scambi due: <b>−1</b>.</li><li>Un numero ripetuto: <b>0</b>.</li></ul>
<p>Perché zero? Con due direzioni uguali la scatola è schiacciata e non ha volume.</p>
<p>Questo piccolo oggetto sta dietro a tutto ciò che gira: la trottola, il cacciavite, la forza sui fili di un motore elettrico.</p>`,['Quanto vale la casella 1, 1, 3?',['+1','−1','0'],2,'Un numero è ripetuto: la scatola è piatta e il volume è zero.']);
lez('christoffel','I simboli di Christoffel',R$`<p>Pensa a una bussola speciale con due frecce: una indica «via dal centro della piazza», l'altra «in tondo». Sono la tua {{base}}. Fai un passo in tondo e guardale di nuovo: <b>sono girate</b>. Tu non hai ruotato niente, è cambiato il significato di «via dal centro».</p>
<p>I <b>simboli di Christoffel</b> sono i numeri che dicono di quanto. Si indicano con la lettera greca <b>gamma maiuscola</b>, $\Gamma$. Non è il {{gamma|γ}} minuscolo degli orologi, anche se si legge uguale.</p>
<p>Ogni $\Gamma$ porta tre numerini, perché le domande sono tre:</p>
<ol><li>in quale direzione faccio il passo?</li><li>quale delle due frecce guardo?</li><li>verso dove si è spostata?</li></ol>
<p>Trascina il punto e guarda. Le frecce tratteggiate sono la base nuova, riportata indietro per confrontarla. La differenza, in oro, divisa per la lunghezza del passo, è $\Gamma$.</p>
<h3>Che cosa significa</h3>
<p>In un'auto che curva ti senti spinto verso lo sportello. Nessuno ti spinge: è l'auto che gira sotto di te. Quella «spinta» è un $\Gamma$. Per Einstein <b>il peso è la stessa cosa</b>: è un effetto del punto di vista, e chi cade non lo sente.</p>`,['Che cosa misurano i simboli di Christoffel?',['Come cambiano le frecce di base da un punto all\'altro','Quanto è lunga una strada','La temperatura'],0,'Dicono di quanto girano o si allungano i passi con cui misuri.']);
lez('derivata','La derivata covariante',R$`<p>Il vento soffia uguale dappertutto, sempre verso est. Lo descrivi con le due frecce della lezione scorsa, «via dal centro» e «in tondo». Cammini, e i tuoi numeri cambiano. Vuol dire che il vento è cambiato? No, sono girate le frecce con cui lo misuri.</p>
<p>La {{derivata}} normale non lo sa: vede numeri che cambiano e dice «cambia». Serve una derivata più onesta, che tolga la parte dovuta alla {{base}}. Si chiama <b>derivata covariante</b> e si scrive $\nabla$, un triangolo a testa in giù che si legge «nabla».</p>
<p>La ricetta sta in una riga:</p>
<p class="riga">cambiamento vero = cambiamento dei numeri + correzione $\Gamma$</p>
<p>Nella figura la freccia bianca è il vento. Nel calcolo sotto i due pezzi si cancellano e resta zero: il vento non è cambiato.</p>
<p>Perché è importante? Le leggi della fisica parlano di cambiamenti: l'{{energia}} si conserva, la luce si propaga. Con $\nabla$ si possono scrivere una volta sola, giuste per qualunque mappa e anche dove lo spazio è curvo.</p>`,['Il vento è uguale ovunque, ma i numeri cambiano. Che cosa dice la derivata covariante?',['Zero: il vento non cambia','Che il vento cambia'],0,'Toglie il cambiamento della base e lascia solo quello vero.']);
lez('geodetiche','Le geodetiche',R$`<p>Come si va dritti su una collina? Con un triciclo dal manubrio bloccato: mai una sterzata. La strada che percorre si chiama <b>geodetica</b>. È la linea «più dritta possibile».</p>
<p>Nella figura undici tricicli partono paralleli. Sul piano restano paralleli per sempre. Sulla collina si piegano verso la cima e si incrociano. Sulla sella si aprono. Nessuno ha girato il manubrio: è stata la forma della superficie.</p>
<p>Un esempio che conosci: l'aereo da Roma a New York passa molto a nord. Sulla carta sembra una curva, sulla Terra è la strada dritta.</p>
<h3>La gravità secondo Einstein</h3>
<p>Una mela che cade non è tirata da niente. Va dritta, ma nello {{spaziotempo}}, che vicino alla Terra è curvo. Anche la Luna va dritta. Siamo noi, in piedi sul pavimento, a <b>non</b> andare dritti: il pavimento ci spinge in su di continuo. Quella spinta è il peso.</p>`,['Due formiche partono parallele e si incontrano senza mai girare. Dove sono?',['Su un piano','Su una superficie curva come una palla','Su una sella'],1,'Come due aerei che partono dall\'equatore verso nord: si incontrano al polo.']);
lez('trasporto','Il trasporto parallelo',R$`<p>Parti dal polo Nord con una freccia in mano. Regola: non la ruoti <b>mai</b>. Scendi fino all'equatore, cammini di lato per un quarto di giro, risali al polo. Sei tornato al punto di partenza.</p>
<p>La freccia no: ora punta a 90° da com'era. Non l'hai girata tu. L'ha girata la Terra, perché è curva.</p>
<p>Portare una freccia senza ruotarla si chiama <b>trasporto parallelo</b>. Se dopo un giro chiuso la freccia torna diversa, la superficie è curva. Se torna uguale per qualunque giro, è piatta.</p>
<p>Prova a cambiare l'apertura del triangolo. Più è grande l'area racchiusa, più la freccia gira. È una regola esatta: l'angolo dipende solo dall'area.</p>
<p>Una trottola che gira attorno alla Terra, su un satellite, fa proprio questo. Nel 2004 la missione Gravity Probe B ne ha portate lassù quattro, le più perfette mai costruite, e le ha viste girare di quanto previsto: meno di due millesimi di grado all'anno.</p>`,['Fai un giro chiuso e la freccia torna ruotata. Che cosa hai scoperto?',['Che hai sbagliato strada','Che la superficie è curva','Che la freccia è rotta'],1,'Su una superficie piatta sarebbe tornata uguale.']);
lez('riemann','Il tensore di Riemann',R$`<p>Il giro della freccia rivela la {{curvatura}}. Ma un giro grande mescola posti diversi. Per sapere com'è curvo <b>questo punto</b>, si fa un giro piccolissimo.</p>
<p>Rimpicciolendo il giro cala anche l'angolo, sempre in proporzione all'area. Il rapporto fra angolo e area invece si assesta su un numero: è la curvatura in quel punto. Prova con il cursore «Grandezza del giro».</p>
<p>Su una superficie basta un numero. Nello {{spaziotempo}} a quattro dimensioni le direzioni sono di più, e bisogna dire quale giro hai fatto e quale freccia portavi. Serve una tabella più grande: è il <b>tensore di Riemann</b>, da Bernhard Riemann, il matematico tedesco che nel 1854 ne pose le basi.</p>
<p>Ha 256 caselle, ma molte si ripetono: i numeri davvero diversi sono 20.</p>
<h3>Che cosa significa</h3>
<p>Abbiamo detto che chi cade non sente il peso. Ma due sassi che cadono lontani uno dall'altro si avvicinano, perché puntano entrambi al centro della Terra. Quell'effetto non si cancella cadendo. Si chiama <b>marea</b>, è lo stesso che alza il mare, ed è Riemann.</p>`,['Il tensore di Riemann vale zero in ogni punto. Com\'è lo spazio?',['Piatto','Curvo','Vuoto'],0,'Niente frecce che girano, niente maree: è piatto.']);
lez('ricci','Il tensore di Ricci',R$`<p>Lascia cadere una palla fatta di granelli di polvere, tutti fermi all'inizio. Guarda la sua forma: racconta la {{curvatura}} dello {{spaziotempo}}.</p>
<p>Può succedere in due modi.</p>
<ul><li><b>Si restringe tutta.</b> Dentro la palla c'è della materia che attira i granelli da ogni parte. A dirlo è il <b>tensore di Ricci</b>, dal nome di Gregorio Ricci-Curbastro, che inventò il calcolo dei tensori a Padova.</li>
<li><b>Si allunga da una parte e si stringe dall'altra</b>, senza cambiare volume all'inizio. La materia è fuori, lontana. Questa è la parte di <b>Weyl</b>: sono le maree.</li></ul>
<p>Riemann, visto prima, contiene tutte e due.</p>
<p>Ricci quindi è un cercatore di materia: vale zero dove non c'è niente. È il motivo per cui Einstein lo volle nelle sue equazioni.</p>
<p>Attenzione: Ricci zero non vuol dire spazio piatto. La Luna gira nel vuoto, dove Ricci è zero, eppure sente benissimo la Terra. Lì lavora Weyl.</p>`,['Una palla di polvere in caduta si restringe da ogni parte. Che cosa c\'è dentro?',['Niente','Materia','Un\'onda'],1,'È Ricci che la fa restringere, e Ricci segnala la materia.']);
lez('bianchi','Le identità di Bianchi',R$`<p>Prendi un cubo e fai il giro del bordo di ogni faccia, sempre nello stesso verso se la guardi da fuori. Ogni spigolo appartiene a due facce, quindi lo percorri due volte, una per verso. Andata e ritorno: totale zero.</p>
<p>Aggiungi le facce una alla volta: gli spigoli caldi sono quelli non ancora cancellati. Con tutte e sei non ne resta nessuno. Un cubo intero non ha un bordo.</p>
<p>Sembra un gioco, ma applicato alla {{curvatura}} diventa una legge che vale sempre: le curvature di punti vicini non sono libere, devono tornare fra loro. Sono le <b>identità di Bianchi</b>, da Luigi Bianchi, matematico di Parma.</p>
<h3>Perché ci serve</h3>
<p>In natura l'{{energia}} non compare e non sparisce. Einstein cercava una combinazione della curvatura con la stessa proprietà, da mettere accanto alla materia. Bianchi dice qual è. Si chiama <b>tensore di Einstein</b> e si indica con $G$. Abbiamo l'ultimo pezzo.</p>`,['Percorri un tratto di strada avanti e poi indietro. Di quanto ti sei spostato in tutto?',['Del doppio','Di zero'],1,'È tutto qui il trucco: ogni spigolo è fatto una volta per verso.']);
lez('regole','Che cosa abbiamo costruito',R$`<p>Ecco tutti gli attrezzi, uno per riga. Se uno non ti torna, tocca il nome e rileggi la lezione.</p><div class="fasi">
<div><a href="#componenti">Freccia</a><small>Una cosa vera. I suoi numeri dipendono dai passi scelti.</small></div>
<div><a href="#covettori">Covettore</a><small>Una pila di linee: conta quante ne attraversa una freccia.</small></div>
<div><a href="#trasformazione">Tensore</a><small>Una macchina: entrano frecce, esce un risultato uguale per tutti.</small></div>
<div><a href="#metrica">Metrica, g</a><small>Trasforma i numeri della mappa in distanze e tempi veri.</small></div>
<div><a href="#levicivita">Levi-Civita, ε</a><small>Volumi con un segno: distingue la mano destra dalla sinistra.</small></div>
<div><a href="#christoffel">Christoffel, Γ</a><small>Come cambiano i passi quando ti sposti. È il peso.</small></div>
<div><a href="#derivata">Derivata covariante, ∇</a><small>Il cambiamento vero, tolto quello dei passi.</small></div>
<div><a href="#geodetiche">Geodetica</a><small>Andare dritti dove tutto è curvo. È la caduta libera.</small></div>
<div><a href="#trasporto">Trasporto parallelo</a><small>Portare una freccia senza girarla, e ritrovarla girata.</small></div>
<div><a href="#riemann">Riemann</a><small>Tutta la curvatura in un punto. Sono le maree.</small></div>
<div><a href="#ricci">Ricci</a><small>La parte che fa restringere: segnala la materia.</small></div>
<div><a href="#bianchi">Einstein, G</a><small>La combinazione che fa tornare i conti dell'energia.</small></div></div>
<p>Ora mettiamo la materia da una parte e la curvatura dall'altra.</p>`);

// ---------- generale
lez('ascensore','L\'ascensore di Einstein',R$`<p>Sei in una cabina senza finestre. I piedi premono sul pavimento e le chiavi, se le lasci, cadono. Sei fermo sulla Terra? Oppure sei nello spazio, dentro un razzo che accelera? <b>Non puoi saperlo.</b> È il <b>principio di equivalenza</b>.</p>
<p>Einstein lo chiamò il pensiero più felice della sua vita: chi cade da un tetto, mentre cade, non sente il proprio peso.</p>
<p>Ora usiamolo. Un raggio di luce attraversa la cabina del razzo. Da fuori va dritto. Ma mentre passa, il pavimento gli sale incontro: per chi è dentro, il raggio si abbassa, è <b>curvo</b>.</p>
<p>Se gravità e accelerazione non si distinguono, deve succedere anche qui. <b>La gravità piega la luce.</b> Nella figura l'effetto è esagerato: in una stanza vera è molto più piccolo di un {{atomo0|atomo}}, il mattoncino della materia.</p>
<p>Con lo stesso ragionamento si trova che un orologio in basso va più piano di uno in alto. Il tuo naso invecchia un pochino più in fretta dei tuoi piedi. Con gli orologi di oggi si misura su un dislivello di un millimetro.</p>`,['Sei in un ascensore a cui hanno tagliato il cavo. Lasci le chiavi. Che cosa fanno?',['Cadono sul pavimento','Restano a mezz\'aria accanto a te','Salgono'],1,'Cadete insieme alla stessa velocità: per te galleggiano.']);
lez('equazioni','Le equazioni di campo',R$`<p>Tutti gli attrezzi servivano per questa riga:</p>$$G_{\mu\nu}=\frac{8\pi G}{c^4}\,T_{\mu\nu}$$
<p>Leggiamola pezzo per pezzo.</p><ul>
<li>$G_{\mu\nu}$, a sinistra, è il {{einstein|tensore di Einstein}}: <b>quanto e come è curvo lo spaziotempo</b>.</li>
<li>$T_{\mu\nu}$, a destra, è <b>tutto ciò che c'è lì</b>: massa, energia, movimento e pressione. La <b>pressione</b> è quanto forte una cosa spinge sulle pareti, come l'aria in una gomma.</li>
<li>$\mu$ e $\nu$ (si leggono «mu» e «nu») sono {{indice|indici}}: dicono quale casella della tabella guardare. Valgono 0 per il tempo e 1, 2, 3 per lo spazio.</li>
<li>$\pi$ è 3,14, quello del cerchio. La $G$ da sola è la costante della gravità, un numero che si misura in laboratorio.</li></ul>
<p>Quel numero $8\pi G/c^4$ è piccolissimo: dopo la virgola ci sono quarantadue zeri, e solo poi un 2. Vuol dire che lo spaziotempo è rigidissimo, e per piegarlo un po' serve una stella intera.</p>
<p>Il fisico John Wheeler la riassunse così: la materia dice allo spazio come curvarsi, lo spazio dice alla materia come muoversi.</p>
<p>Nella figura vedi la tabella $T$. Polvere ferma: una sola casella piena. Muoviti, e se ne accendono altre.</p>`,['Che cosa c\'è a sinistra dell\'equazione?',['La materia','La curvatura','La luce'],1,'A sinistra la forma dello spaziotempo, a destra ciò che la produce.']);
lez('orbite','Schwarzschild e le orbite',R$`<p>Se lanci un sasso, cade. Se lo lanci più forte, cade più lontano. Se lo lanci fortissimo, la Terra curva via sotto di lui e lui continua a cadere senza mai toccarla. Questa è un'<b>orbita</b>.</p>
<p>Alla fine del 1915 Karl Schwarzschild, soldato al fronte russo, risolse le equazioni di Einstein per lo spazio attorno a una palla. Trovò che ogni massa ha una sua misura speciale, il <b>raggio di Schwarzschild</b>, $r_s$. Per il Sole è circa 3 chilometri, per la Terra 9 millimetri.</p>
<p>Se schiacci tutta la massa dentro quella misura ottieni un <b>buco nero</b>: una regione da cui niente può uscire.</p>
<h3>Orbite che non si chiudono</h3>
<p>Per Newton un pianeta ripete sempre la stessa ellisse, un cerchio allungato. Per Einstein l'ellisse <b>ruota</b> un po' a ogni giro, e il disegno diventa un fiore.</p>
<p>Mercurio lo fa davvero. Gran parte dell'effetto viene dagli altri pianeti, ma ne avanzava un pezzettino, circa un centesimo di grado al secolo, che da cinquant'anni nessuno sapeva spiegare. Einstein fece il conto e il numero tornò. Raccontò di aver avuto il cuore in gola per giorni.</p>
<p>Avvicina l'orbita con il cursore e guarda i petali aprirsi.</p>`,['Perché la Luna non ci cade addosso?',['Perché è ferma','Cade di continuo, ma ci manca sempre','Perché è lontana dalla gravità'],1,'Va così veloce di lato che, cadendo, gira attorno.']);
lez('luce','La luce che si piega',R$`<p>La luce non ha {{massa}}. Perché allora la gravità la piega? Perché la gravità non tira: curva lo {{spaziotempo}}. La luce va dritta, cioè lungo una {{geodetica}}, in un posto dove «dritto» è curvo.</p>
<p>Un raggio che sfiora il Sole si piega di mezzo millesimo di grado. Nel 1919, durante un'eclissi, gli astronomi fotografarono le stelle vicino al Sole oscurato: erano spostate proprio di tanto. Einstein divenne famoso in una notte.</p>
<h3>Vicino a un buco nero</h3>
<p>Segui il raggio chiaro nella figura mentre lo avvicini.</p>
<ul><li>Lontano: si piega appena.</li><li>Più vicino: curva netta.</li><li>Quasi al limite: fa uno o più giri prima di andarsene.</li><li>Appena sotto il limite: non torna più.</li></ul>
<p>Per questo un {{bn|buco nero}} appare come un disco nero più grande di quello che è: tutta la luce che passa troppo vicino manca all'appello. È l'<b>ombra</b>, quella fotografata nel 2019.</p>`,['Perché la gravità piega la luce, che non ha massa?',['La tira lo stesso','Lo spazio in cui viaggia è curvo','Perché è calda'],1,'La luce va dritta in uno spaziotempo che dritto non è.']);
lez('coni','L\'orizzonte',R$`<p>Accendi una lampada per un istante. La luce si allarga in ogni direzione. Se disegni lo spazio in orizzontale e il tempo verso l'alto, ottieni un cono. È il <b>cono di luce</b>. Niente va più veloce, quindi <b>tutto il tuo futuro sta dentro quel cono</b>.</p>
<p>Lontano dal buco nero il cono è dritto: puoi andare a destra o a sinistra.</p>
<p>Avvicinati. Il cono si inclina verso il centro. A un certo punto il suo lato esterno è verticale: la luce lanciata verso fuori resta dov'è, come un nuotatore che nuota controcorrente alla stessa velocità del fiume. Quel confine è l'<b>orizzonte</b>.</p>
<p>Più dentro, tutto il cono punta verso il centro. Ogni cosa che puoi fare, compreso stare fermo, ti porta lì. Il centro non è più un posto davanti a te: è un momento del tuo futuro, come domani.</p>
<p>Passando l'orizzonte di un buco nero grande <b>non sentiresti niente</b>. Nessun muro, nessun lampo. Lo scopriresti solo provando a tornare.</p>`,['Sei dentro l\'orizzonte e accendi i motori verso l\'esterno. Che cosa succede?',['Esci lentamente','Resti fermo','Vai comunque verso il centro'],2,'Tutto il tuo futuro punta lì, qualunque cosa tu faccia.']);
lez('kerr','Kerr, il buco nero che gira',R$`<p>Le stelle ruotano, come la Terra. Quando una stella crolla e diventa piccola, gira sempre più in fretta, come una pattinatrice che chiude le braccia. Per questo quasi tutti i {{bn|buchi neri}} girano.</p>
<p>Un buco nero che gira <b>trascina con sé lo spazio attorno</b>, un po' come un cucchiaio nel miele. Molto vicino, stare fermi è impossibile: nemmeno la luce riesce ad andare controcorrente.</p>
<p>Nella figura guardi dall'alto. Da una parte la luce viaggia nel verso della rotazione e riesce a passare molto vicino. Dall'altra va contro e viene presa. Aumenta la rotazione e guarda quanto diventa diverso.</p>
<p>Il numero del cursore va da 0, fermo, a quasi 1, il massimo possibile. La soluzione la trovò Roy Kerr, un matematico neozelandese, nel 1963.</p>
<p>Anche la Terra trascina lo spazio attorno a sé, di pochissimo. È stato misurato con dei satelliti.</p>`,['Perché la luce passa meglio da un lato che dall\'altro?',['Da un lato va nel verso della rotazione','Da un lato è più fredda','Il buco nero è storto'],0,'È trascinata nel verso giusto, come chi nuota con la corrente.']);
lez('onde','Le onde gravitazionali',R$`<p>Butta un sasso nello stagno: l'acqua si increspa. Se due masse enormi si girano attorno, si increspa lo {{spaziotempo}}. Sono le <b>onde gravitazionali</b>, e viaggiano a {{c}}.</p>
<p>Che cosa fanno quando passano? Allungano ogni cosa in una direzione e la accorciano nell'altra, poi viceversa. Lo fanno anche con te, in questo momento, ma di pochissimo.</p>
<p>Due buchi neri che si girano attorno perdono {{energia}} in onde, quindi si avvicinano e girano più in fretta. L'onda diventa sempre più fitta e forte, fino allo scontro. Trasformata in suono è un <b>fischio che sale</b>, come il verso di un uccellino. Premi «Ascolta».</p>
<p>Il 14 settembre 2015 due strumenti negli Stati Uniti l'hanno sentito per la prima volta. Ognuno ha due bracci lunghi 4 chilometri. L'onda ne ha cambiato la lunghezza di qualche miliardesimo di miliardesimo di metro. Veniva da due buchi neri che si erano fusi più di un miliardo di anni prima.</p>`,['Perché i due buchi neri si avvicinano?',['Perdono energia in onde','Li spinge il vento','Diventano più pesanti'],0,'L\'energia se ne va con le onde e l\'orbita si stringe.']);
lez('universo','L\'universo',R$`<p>Quasi tutte le {{galassia|galassie}} si allontanano da noi, e quelle più lontane vanno più in fretta. Siamo al centro? No. Pensa a un panettone che lievita: ogni uvetta vede tutte le altre allontanarsi, e nessuna è al centro.</p>
<p>Non sono le galassie a correre nello spazio. È <b>lo spazio fra loro che cresce</b>.</p>
<p>Se torni indietro nel tempo tutto si avvicina, fino a uno stato caldissimo e denso: il <b>Big Bang</b>, 13,8 miliardi di anni fa. Non fu un'esplosione in un punto. Accadde ovunque.</p>
<h3>La figura</h3>
<p>In orizzontale il tempo, in verticale quanto sono grandi le distanze (oggi vale 1). Con i cursori scegli che cosa c'è nell'universo.</p>
<ul><li><b>Materia</b>: attira e frena la crescita.</li><li><b>Energia oscura</b>: la spinge. Non sappiamo che cosa sia. È circa il 70% di tutto.</li></ul>
<p>Metti molta materia e niente energia oscura: l'universo si ferma e ricade su sé stesso. Con i valori veri cresce sempre più in fretta.</p>`,['Dov\'è il centro dell\'espansione?',['Da noi','In un punto lontano','Da nessuna parte'],2,'Come nel panettone: da ogni uvetta si vede la stessa cosa.']);

// ---------- stelle
lez('nascita','La nascita',R$`<p>Tutta la materia è fatta di <b>atomi</b>. Un atomo ha al centro un <b>nucleo</b>, piccolissimo e pesante, e attorno degli <b>elettroni</b>, leggerissimi. Nel nucleo ci sono i <b>protoni</b>: il loro numero decide di quale elemento si tratta. L'idrogeno ne ha uno solo ed è l'elemento più semplice e più comune.</p>
<p>Fra le stelle ci sono nubi enormi di idrogeno, freddissime. La gravità le stringe. Il calore invece agita gli atomi e le tiene gonfie, come l'aria in un pallone. Chi vince?</p>
<p>Prova: una nube <b>pesante e fredda</b> crolla. Una <b>leggera o calda</b> si disperde.</p>
<p>La temperatura è in <b>kelvin</b> (K): gli stessi gradi che conosci, contati però dal freddo più freddo possibile, che è −273 °C. Quindi 10 K sono −263 °C.</p>
<p>Cadendo, la nube si scalda, come la pompa della bicicletta quando comprimi l'aria. Gira anche sempre più in fretta e si appiattisce in un disco: lì nasceranno i pianeti. Quando il centro arriva a circa dieci milioni di gradi, succede qualcosa di nuovo.</p>`,['Quale nube diventa una stella?',['Calda e leggera','Fredda e pesante','Calda e piccola'],1,'Poco calore per resistere e tanta gravità per crollare.']);
lez('fusione','Dall\'idrogeno all\'elio',R$`<p>Due {{protone|protoni}} si respingono, perché hanno la stessa {{carica}}. Ma nel cuore del Sole corrono così tanto che a volte si toccano. Allora una forza ancora più grande, che agisce solo a contatto, li incolla. Unire due nuclei si chiama <b>fusione</b>.</p>
<p>Segui i passi nella figura.</p><ol>
<li>Due protoni si toccano. Quasi sempre si staccano subito.</li>
<li>Rarissimamente uno dei due si trasforma in <b>neutrone</b>, una particella simile ma senza carica. Ora stanno insieme: è l'idrogeno pesante, il <b>deuterio</b>, che si scrive ²H.</li>
<li>Si aggiunge un altro protone: due protoni e un neutrone. È <b>elio</b>-3, ³He.</li>
<li>Due elio-3 si scontrano: nasce l'elio-4, ⁴He, e due protoni tornano liberi.</li></ol>
<p>Il numerino in alto conta le particelle nel nucleo. He è l'elio, quello dei palloncini, H l'idrogeno. Le unità di energia nella figura, MeV, sono fatte apposta per i nuclei.</p>
<h3>Da dove viene la luce</h3>
<p>L'elio pesa lo 0,7% in meno dei quattro protoni di partenza. La {{massa}} mancante è diventata {{energia}}: $E=mc^2$. È la luce del giorno.</p>`,['Da dove viene l\'energia del Sole?',['Brucia come il legno','Da un po\' di massa che sparisce nella fusione','Dalla gravità'],1,'L\'elio pesa meno dei pezzi che lo formano: la differenza è energia.']);
lez('elementi','Dall\'elio al ferro',R$`<p>Finito l'idrogeno, una stella pesante fonde l'{{elio}} e fa carbonio. Poi fonde il carbonio, poi l'ossigeno, e così via. Ogni passo richiede più calore e rende meno energia.</p>
<p>Il grafico dice quanto è <b>ben legato</b> ogni nucleo. In orizzontale c'è quante particelle contiene. In verticale quanto sono incollate: più in alto, più saldo.</p>
<p>Pensa a una salita. Finché sali, la fusione regala energia. In cima c'è il <b>ferro</b>. Da lì in poi si scende, e fondere costa invece di rendere.</p>
<p>Perciò il ferro è la fine: una stella con il cuore di ferro resta senza combustibile.</p>
<p>Dall'altra parte, i nuclei più pesanti come l'uranio rendono energia se li <b>spezzi</b>. È la fissione, quella delle centrali nucleari.</p>
<h3>Siamo fatti di questo</h3>
<p>Il carbonio della tua pelle, l'ossigeno che respiri, il ferro del tuo sangue sono nati dentro stelle morte prima che nascesse il Sole. L'oro viene in buona parte da scontri fra stelle ancora più strane, che incontrerai fra poco.</p>`,['Perché una stella si ferma al ferro?',['Il ferro è troppo duro','Fondere il ferro non dà energia','Non c\'è altro'],1,'È il nucleo più saldo: da lì in poi la fusione costa.']);
lez('vita','Una vita intera',R$`<p>Una stella è un tiro alla fune. La gravità stringe, il calore della {{fusione}} spinge in fuori. Finché c'è combustibile sono pari, e la stella resta uguale per milioni o miliardi di anni.</p>
<p>Scegli la massa e guarda il filmato. La massa si misura in «Soli»: 12 Soli vuol dire dodici volte il Sole.</p>
<ul><li><b>Come il Sole.</b> Vive 10 miliardi di anni, e ne ha già passati quasi 5. Poi si gonfia in una gigante rossa, perde gli strati esterni e lascia un nucleo nudo: una <b>nana bianca</b>, grande come la Terra.</li>
<li><b>Dodici Soli.</b> Vive solo qualche decina di milioni di anni, poi il nucleo crolla e il resto esplode: è una <b>supernova</b>. Resta una <b>stella di neutroni</b>, più di un Sole in una ventina di chilometri.</li>
<li><b>Quaranta Soli.</b> Vita brevissima, e alla fine un {{bn|buco nero}}.</li></ul>
<p>Sembra strano che le più pesanti vivano meno, avendo più combustibile. Ma per reggere il loro peso devono bruciarlo molto più in fretta.</p>
<p>Il riquadro piccolo segna quanto la stella è calda e quanto è luminosa, mentre invecchia. Le masse di confine sono indicative.</p>`,['Quale stella vive di più?',['Una molto pesante','Una leggera'],1,'Brucia piano. Le più leggere possono durare più di mille miliardi di anni.']);
lez('morte','Nane, neutroni, buchi neri',R$`<p>Spenta la {{fusione}}, che cosa tiene su una stella morta? Non il calore, ma una regola della natura: due {{elettrone|elettroni}} non possono stare nello stesso posto con lo stesso movimento. Più li stringi, più si agitano e spingono. Funziona anche a freddo.</p>
<p>Sposta il cursore della massa e segui la discesa.</p><ol>
<li><b>Nana bianca.</b> Reggono gli elettroni. Stranezza: più massa metti, più diventa <b>piccola</b>.</li>
<li><b>Oltre 1,4 Soli</b> gli elettroni non bastano più. È il limite di Chandrasekhar, che lo calcolò a diciannove anni, su una nave. Gli elettroni vengono spinti dentro i {{protone|protoni}} e nascono neutroni: <b>stella di neutroni</b>. Un cucchiaino peserebbe qualche miliardo di tonnellate.</li>
<li><b>Oltre 2 o 3 Soli</b> cedono anche i {{neutrone|neutroni}}. Non conosciamo niente che resista. Resta un {{bn|buco nero}}.</li></ol>
<p>Nel grafico la scala verticale è speciale: ogni tacca vale dieci volte quella sotto. Così ci stanno insieme 10 000 chilometri e 10.</p>`,['Aggiungi massa a una nana bianca. Che cosa fa?',['Cresce','Si restringe','Resta uguale'],1,'La gravità stringe di più e la palla diventa più piccola, fino a cedere.']);
lez('collasso','Il collasso',R$`<p>Il nucleo di una stella pesantissima cade su sé stesso, e niente lo ferma. Come si vede? Dipende da <b>dove sei</b>.</p>
<p><b>Se sei sulla superficie</b>, cadi con lei. Attraversi l'{{orizzonte}} senza notare niente, e in una frazione di secondo è tutto finito.</p>
<p><b>Se guardi da lontano</b>, vedi un'altra storia. Ogni lampo partito vicino all'orizzonte fa più fatica ad allontanarsi, e arriva sempre più tardi. La stella sembra rallentare e fermarsi. Intanto diventa rossa, poi buia. Non la vedrai mai passare.</p>
<p>Nel disegno a destra il tempo va verso l'alto. La curva bianca è la superficie che cade. Le linee dorate sono i lampi: quelli partiti tardi salgono quasi in verticale.</p>
<p>Non c'è contraddizione. Sono due {{oss|osservatori}} con due orologi, come nella prima lezione sul moto. Qui la differenza è diventata infinita.</p>
<p>Per questo i primi studiosi le chiamavano «stelle congelate». Ora andiamo a vederne una da vicino.</p>`,['Un amico cade in un buco nero e tu guardi da lontano. Che cosa vedi?',['Sparisce di colpo','Rallenta, arrossisce, si spegne','Torna indietro'],1,'I suoi ultimi segnali ti arrivano sempre più tardi e sempre più deboli.']);
par('atomo0','Atomo','Il mattoncino della materia, circa un decimo di miliardesimo di metro. Com\'è fatto lo vedremo con le stelle.','ascensore');

// introduzioni delle parti
const APRE={luce1:'<p>Comincia tutto da una domanda che Einstein si faceva da ragazzo: che cosa vedrei se corressi accanto a un raggio di luce? Per rispondere servono tre passi: che cos\'è la luce, perché va uguale per tutti, perché niente va più veloce.</p>',
ristretta:'<p>È la relatività del 1905, quella senza gravità. Si chiama «ristretta» perché vale per chi va dritto a velocità costante. Prende sul serio un solo fatto, che la luce va uguale per tutti, e ne tira le conseguenze. Orologi, metri e perfino la parola «adesso» cambiano significato.</p>',
tensori:'<p>La parola spaventa, l\'idea no. Un tensore è un modo per descrivere una cosa vera senza dipendere dal punto di vista. Prima si cammina su superfici curve, poi si costruisce un attrezzo per volta. Alla fine sai leggere le equazioni di Einstein.</p>',
generale:'<p>È la relatività del 1915, quella con la gravità. Dice che la gravità non è una forza che tira, ma la forma dello spaziotempo. Dove c\'è massa lo spaziotempo è curvo, e le cose che vanno dritte seguono la curva.</p>',
stelle:'<p>I buchi neri nascono dalle stelle. Per capire come, bisogna seguire una stella dall\'inizio: perché si accende, che cosa brucia, che cosa succede quando finisce.</p>'};

// ---------- figure più semplici da leggere: guida, testo sotto, nomi dei cursori
const FSEM=window.FSEM={
ondaluce:{f:{l:()=>''},o:s=>{const l=10**s.l*1e9;return`Distanza fra due creste: <b>${l<1e3?it(l,l<1?3:0)+' nanometri':l<1e6?it(l/1e3,1)+' millesimi di millimetro':l<1e9?it(l/1e6,1)+' millimetri':it(l/1e9,1)+' metri'}</b>. ${l<10?'Raggi X o ancora più fitti: attraversano il corpo.':l<380?'Ultravioletto: abbronza, ma non si vede.':l<=760?'Luce che vedi.':l<1e6?'Infrarosso: lo senti come calore.':l<1e9?'Microonde: il forno, il telefono.':'Onde radio.'}`}},
michelson:{c:{v:'Forza del vento di etere (esagerata)'},o:s=>s.e==='si'?'Con il vento, il lampo che va avanti e indietro lungo il vento torna <b>dopo</b>.':'Tornano <b>sempre insieme</b>. È quello che si misura davvero.'},
causa:{g:[['A è la causa, B l\'effetto. Il segnale è più lento della luce.',{u:.6,b:0}],['Qualcuno corre veloce: anche per lui A viene prima.',{u:.6,b:.8}],['Ora un segnale che va al doppio della luce. Per te B viene ancora dopo.',{u:2,b:0}],['Per chi corre a 80% della velocità della luce <b>B viene prima di A</b>.',{u:2,b:.8}]],o:s=>s.u*s.b>1?'Per chi corre, <b>l\'effetto viene prima della causa</b>. Impossibile.':s.u>1?'Il segnale è più veloce della luce. Per questo osservatore l\'ordine è ancora giusto: fallo correre di più.':'A viene prima di B per tutti.'},
minkowski:{g:[['A e B sono due eventi. Le linee azzurre sono la griglia dell\'altro osservatore, ora fermo rispetto a te.',{b:0}],['Parte. I suoi assi si chiudono verso la luce, come una forbice.',{b:.6}],['Metto A e B lontani nello spazio e vicini nel tempo. Leggi l\'ordine qui sotto.',{A:[-2,1],B:[2,1.6],b:0}],['Cambio velocità: <b>l\'ordine si inverte</b>.',{b:.5}]],o:s=>{const G=gam(s.b),a=s.B[1]-s.A[1],b=G*(a-s.b*(s.B[0]-s.A[0])),n=v=>Math.abs(v)<.03?'insieme':v>0?'prima A, poi B':'prima B, poi A';return`Per te: <b>${n(a)}</b>. Per l'altro: <b>${n(b)}</b>.${a*b<-1e-6?' L\'ordine si è rovesciato: può succedere solo se nemmeno la luce fa in tempo ad andare da uno all\'altro.':' Trascina A e B e cambia velocità.'}`}},
corsa:{c:{e:'Quanto spingi'},g:[['Sei fermo: la distanza è quella vera.',{e:0}],['γ = 10: le stelle si raccolgono davanti, il viaggio si accorcia dieci volte.',{e:3}],['γ ≈ 1000: la luce delle stelle non si vede più. Si accende quella debolissima rimasta dal Big Bang.',{e:7.6}],['γ ≈ 11 000: tutto il cielo è un punto.',{e:10}]]},
wigner:{c:{b1:'Prima spinta',b2:'Seconda spinta',a:'Angolo fra le due spinte'},o:s=>{const g1=gam(s.b1),g2=gam(s.b2),a=s.a*Math.PI/180,D=Math.sqrt((g1+1)*(g2+1)/Math.max(1e-9,(g1-1)*(g2-1))),w=2*Math.atan2(Math.sin(a),D+Math.cos(a))*180/Math.PI;return`L'astronave si ritrova girata di <b>${it(w,1)}°</b>, senza che nessuno l'abbia ruotata.`}},
energia:{o:s=>{const k=gam(s.b)-1;return`Per portare un chilo a questa velocità serve l'energia contenuta in <b>${it(k,k<.1?4:2)} chili</b> di materia.`}},
quadri:{g:[['Due frecce nello spaziotempo. Il tempo va verso l\'alto.',{A:[0,1.6],B:[1.2,2],b:0}],['Cambio osservatore: le frecce sembrano diverse, la loro «lunghezza» no.',{b:.6}],['Una freccia lungo la strada della luce: la sua lunghezza è zero.',{A:[2,2],b:0}],['Vista da un altro, resta sulla strada della luce.',{A:[2,2],b:-.6}]],o:s=>{const G=gam(s.b),B=[G*(s.B[0]-s.b*s.B[1]),G*(s.B[1]-s.b*s.B[0])],q=B[1]**2-B[0]**2;return`Freccia B, vista così: tempo ${it(B[1],2)}, spazio ${it(B[0],2)}. Tempo al quadrato meno spazio al quadrato: <b>${it(Math.abs(q)<.005?0:q,2)}</b>, sempre lo stesso.`}},
campo:{c:{b:'Velocità dell\'altro',ey:'Campo elettrico per te',bz:'Campo magnetico per te'},g:[['Per te c\'è solo il campo magnetico, il cerchio azzurro.',{b:0,ey:0,bz:.8}],['L\'altro si muove: per lui compare anche una freccia calda, un campo elettrico.',{b:.6}],['Si muove al contrario: la freccia si rovescia.',{b:-.6}]],o:s=>{const e=gam(s.b)*(s.ey-s.b*s.bz),b=gam(s.b)*(s.bz-s.b*s.ey);return`Per te: elettrico ${it(s.ey,2)}, magnetico ${it(s.bz,2)}. Per l'altro: elettrico <b>${it(e,2)}</b>, magnetico <b>${it(b,2)}</b>. Una cosa sola, vista in due modi.`}},
cammina:{o:s=>FIG.cammina.o(s).split('<br>')[0]},
basi:{g:[['Trascina le punte. La freccia bianca è la cosa vera, le azzurre i passi per misurarla.'],['Raddoppio il primo passo: ne serve la metà.',{e1:[2.6,.4],e2:[.5,1.2],v:[2.4,1.9]}],['Passi lunghi uno e ad angolo retto: il caso della scuola.',{e1:[1,0],e2:[0,1],v:[2.4,1.9]}]],o:s=>{const[a,b,v]=[s.e1,s.e2,s.v],D=a[0]*b[1]-a[1]*b[0];if(Math.abs(D)<.02)return'I due passi vanno nella stessa direzione: così non si può raggiungere ogni punto.';return`Per arrivare in punta servono <b>${it((v[0]*b[1]-v[1]*b[0])/D,2)}</b> passi del primo tipo e <b>${it((a[0]*v[1]-a[1]*v[0])/D,2)}</b> del secondo.`}},
covettore:{g:[['Conta le linee calde: sono quelle che la freccia attraversa.'],['Linee più fitte: il conto sale.',{w:[1.5,1.1]}],['Freccia parallela alle linee: non ne attraversa nessuna.',{w:[.9,.7],v:[-1.75,2.25]}]],o:s=>`Linee attraversate: <b>${it(s.w[0]*s.v[0]+s.w[1]*s.v[1],2)}</b>. Trascina la freccia o le linee.`},
sforzo:{c:{sx:'Tiro in orizzontale',sy:'Tiro in verticale',t:'Taglio (sforzo di traverso)',a:'Giri gli assi di'},g:[['Un pezzetto di gomma. Le frecce calde tirano, le bianche sforzano di traverso.',{a:0}],['Giro gli assi: i numeri cambiano, l\'ellisse no.',{a:60}],['Con la direzione giusta resta solo il tiro, niente di traverso.',{sx:80,sy:20,t:30,a:22.5}]],o:s=>'La tabella vista con questi assi:'+(()=>{const a=s.a*Math.PI/180,c=Math.cos(a),n=Math.sin(a),x=c*c*s.sx+2*c*n*s.t+n*n*s.sy,y=n*n*s.sx-2*c*n*s.t+c*c*s.sy,t=(s.sy-s.sx)*c*n+(c*c-n*n)*s.t;return mat([[x,t],[t,y]],v=>it(v,1))+`I numeri cambiano, ma i due sulla diagonale sommati fanno sempre <b>${it(x+y,0)}</b>.`})()},
regoli:{n:{'Coordinate polari':'Bersaglio (cerchi e raggi)','Buco nero':'Vicino a una massa'},g:[['Ogni ellisse è un cerchio vero, disegnato sulla carta.',{k:'s'}],['Un foglio piano descritto con cerchi e raggi: anche qui la carta deforma, ma il foglio è piatto.',{k:'p'}],['Attorno a una massa enorme la carta deforma sia i metri sia i secondi.',{k:'b'}]],o:s=>s.k==='s'?'Tutte le ellissi sono, sulla Terra, cerchi uguali. Vicino ai poli la carta li stira.':s.k==='p'?'Lontano dal centro lo stesso angolo vale più metri: la metrica lo sa.':'Più vicino alla massa, più la carta ha bisogno di correzioni.'},
levicivita:{n:{'i = 1':'primo: 1','i = 2':'primo: 2','i = 3':'primo: 3','j = 1':'secondo: 1','j = 2':'secondo: 2','j = 3':'secondo: 3','k = 1':'terzo: 1','k = 2':'terzo: 2','k = 3':'terzo: 3'},g:[['Il cubo delle 27 caselle: calde +1, azzurre −1, le altre zero. Trascina per girarlo.',{i:1,j:2,k:3}],['Scambio due numeri: il segno si ribalta.',{i:2,j:1,k:3}],['Li faccio girare tutti e tre: torna positivo.',{i:2,j:3,k:1}],['Un numero ripetuto: zero.',{i:1,j:1,k:3}]],o:s=>{const e=(s.i-s.j)*(s.j-s.k)*(s.k-s.i)/2;return`Casella ${s.i}, ${s.j}, ${s.k}: vale <b>${e>0?'+1':e<0?'−1':'0'}</b>.`}},
christoffel:{n:{'Piano polare':'Piazza (piano)','Passo lungo θ (φ sulla sfera)':'Passo in tondo','Passo lungo r (θ sulla sfera)':'Passo via dal centro'},g:[['Un punto nella piazza, con le sue due frecce. Trascinalo.',{k:'p',v:'2',d:.5,P:[1.9,.9]}],['Un passo in tondo: le frecce girano.',{k:'p',v:'2',d:.8}],['Un passo via dal centro: non girano più, ma quella «in tondo» si allunga.',{v:'1',d:.8}],['Un passo piccolissimo: così si ottiene il valore giusto.',{v:'2',d:.05}],['Sulla palla: la stessa cosa, su una superficie curva.',{k:'s',v:'2',d:.6}]],o:s=>'e<sub>r</sub> è la freccia «via dal centro», e<sub>θ</sub> quella «in tondo». Freccia piena: la base qui. Tratteggiata: la base dopo il passo. In oro: <b>la differenza</b>. Divisa per il passo, è Γ.'+(s.v==='2'?' Facendo un passo in tondo, la base gira.':' Andando via dal centro, la base non gira.')},
polari:{c:{a:'Direzione del vento'},g:[['La freccia bianca è il vento, uguale ovunque. Quelle colorate sono i passi per misurarlo, che girano da punto a punto.'],['Mi sposto: il vento è lo stesso, i numeri no.',{p:[-1.2,2]}],['Lontano dal centro i passi girano più lentamente.',{p:[3.6,.8]}]],o:()=>'Il vento è sempre lo stesso. Cambiano solo le frecce con cui lo misuri: la correzione Γ toglie questa differenza e il risultato è <b>zero cambiamento</b>. Trascina il punto.'},
sfera:{o:s=>`Punto del giro: ${it(s.p*100,0)}%. A giro finito la freccia è girata di <b>${it(s.a,0)}°</b>, senza che nessuno l'abbia ruotata. Trascina per girare la palla.`},
superficie:{c:{k1:'Curva in un verso',k2:'Curva nell\'altro verso'},o:s=>{const k=s.k1*s.k2;return`${Math.abs(k)<.01?'Curva al massimo in un verso solo: per la formica è <b>piatta</b>, la freccia non gira.':k>0?'Forma a <b>cupola</b>: la freccia gira in un verso.':'Forma a <b>sella</b>: la freccia gira nel verso opposto.'} Curvatura in cima: ${it(k,2)}.`}},
riccibola:{c:{R:'Materia dentro la palla (Ricci)',W:'Massa lontana (Weyl)'},o:s=>s.R<.03&&s.W<.03?'Spazio piatto: la palla resta com\'è.':s.R>=.03&&s.W>=.03?'Si restringe <b>e</b> si deforma: ci sono tutte e due.':s.R>=.03?'Si restringe da ogni parte: dentro <b>c\'è materia</b>.':'Si allunga e si stringe: la materia è <b>altrove</b>.'},
bianchi:{g:[['Una faccia del cubo, con il suo giro. Trascina per girarlo.',{n:1}],['Due facce: lo spigolo in comune è percorso in versi opposti e si cancella.',{n:2}],['Tre facce: resta solo il contorno.',{n:3}],['Tutte e sei: non resta niente.',{n:6}]],o:s=>s.n>=6?'Nessuno spigolo rimasto: <b>tutto si è cancellato</b>.':'Gli spigoli caldi sono quelli non ancora cancellati. Quelli tratteggiati sono stati percorsi due volte, una per verso.'},
materia:{c:{w:'Pressione',b:'Ti muovi a'},g:[['Polvere ferma: una sola casella piena, quella dell\'energia.',{w:0,b:0}],['Mettiti in moto: se ne accendono altre.',{b:.6}],['Luce: oltre all\'energia ha anche pressione.',{w:.333,b:0}],['Energia del vuoto: anche se ti muovi, la tabella non cambia.',{w:-1,b:.7}]],o:()=>'La prima casella è l\'energia. Quelle accanto dicono dove va. Le altre tre in diagonale sono la spinta, cioè la pressione. (t è il tempo; x, y, z le tre direzioni dello spazio.)'},
orbita:{c:{a:'Punto più vicino al buco nero',f:'Quanto è allungata'},g:[['Un\'orbita vicino al buco nero: a ogni giro si sposta e disegna un fiore.',{a:6,f:3}],['Più lontano lo spostamento quasi sparisce, come per Mercurio.',{a:18,f:2}],['Vicinissimo: gira più volte attorno al centro prima di ripartire.',{a:2.25,f:5}]],o:s=>s.a>14?'Lontano: l\'ellisse quasi si richiude, come per i pianeti.':s.a>4?'A ogni giro l\'ellisse ruota: nasce il fiore.':'Molto vicino: più giri stretti, poi di nuovo lontano. Il disegno di destra mostra la «conca» in cui si muove il corpo.'},
luce:{c:{b:'Quanto passa lontano il raggio bianco'},g:[['Un fascio di raggi. Segui quello chiaro.',{b:6}],['Lo avvicino: la curva è netta.',{b:3}],['Quasi al limite: gira attorno e poi se ne va.',{b:2.602}],['Appena sotto: preso.',{b:2.55}]],o:s=>s.b<2.598?'<b>Preso.</b> Non torna più.':s.b<2.75?'Fa un giro attorno, poi scappa.':s.b<5?'Si piega molto, ma passa.':'Si piega un po\'.'},
coni:{n:{'Coordinate di Eddington':'Mappa buona','Coordinate di Schwarzschild':'Mappa che inganna'},o:s=>s.k==='s'?'In questa mappa sembra che all\'orizzonte tutto si fermi. È un difetto della mappa, come il Polo Nord stirato sul planisfero.':s.r<1?'Sei <b>dentro</b>: tutto il cono punta al centro.':s.r<1.05?'Sei <b>all\'orizzonte</b>: la luce lanciata in fuori resta ferma.':'Puoi ancora andartene. Il cono però è inclinato verso il centro.'},
raggikerr:{g:[['Non gira: i raggi passano uguali sopra e sotto.',{a:0}],['Gira: da una parte la luce passa, dall\'altra viene presa.',{a:.7}],['Gira al massimo.',{a:.998}]],c:{a:'Quanto gira (0 fermo, 1 massimo)'},o:s=>s.a<.05?'Fermo: la luce passa uguale sopra e sotto.':'Gira: chi viaggia nel suo verso passa più vicino, chi va contro viene preso prima.'},
chirp:{g:[['Due buchi neri si avvicinano e increspano lo spaziotempo.',{m:28}],['Ascolta: è il segnale trasformato in suono.',{cmd:'play'}],['Ora due corpi molto più leggeri: nota più acuta e più lunga.',{m:1.2}],['Ascoltali.',{cmd:'play'}]],c:{m:'Quanto sono pesanti i due corpi (in Soli)'},o:s=>s.m>5?'Due buchi neri: un colpo breve e grave. Si sente meglio in cuffia.':'Corpi leggeri, come le stelle di neutroni che incontrerai più avanti: nota più acuta e più lunga.'},
universo:{f:{H:v=>it(v/67.4*100,0)+'% del valore vero'},c:{m:'Materia',l:'Energia oscura',H:'Velocità di espansione di oggi'},o:s=>{const x=FIG.universo.o(s);return x.replace(/Curvatura.*?\. /,'')}},
nascita:{o:s=>FIG.nascita.o(s).replace(/Massa di Jeans a (.*?): (.*?)\./,'A $1 una nube crolla se pesa più di <b>$2</b>.')},
legame:{c:{A:'Quante particelle nel nucleo'},o:s=>s.A<5?'Leggeri: unendoli si guadagna moltissimo.':s.A<50?'Si sale ancora, ma ogni passo rende meno.':s.A<70?'<b>Ferro e vicini</b>: i più saldi di tutti.':'Pesanti: conviene spezzarli, non unirli.'},
collasso:{c:{q:'Punto della caduta'}}
};

// ---------- le figure delle lezioni di base
const FORM={v:{p:['v','=','s','/','t'],d:['La <b>velocità</b>: quanto in fretta ti muovi.','«È uguale a».','Lo <b>spazio</b>: quanta strada hai fatto, in metri.','«Diviso».','Il <b>tempo</b> che ci hai messo, in secondi.'],e:'Esempio: 100 metri in 20 secondi fanno 100 diviso 20, cioè 5 metri al secondo.'},
 p:{p:['a²','+','b²','=','c²'],d:['Il lato corto <b>a</b> moltiplicato per sé stesso.','«Più».','L\'altro lato corto, <b>b</b>, moltiplicato per sé stesso.','«È uguale a».','Il lato lungo <b>c</b> moltiplicato per sé stesso.'],e:'Esempio: 3 per 3 più 4 per 4 fa 25, che è 5 per 5.'},
 e:{p:['E','=','m','c²'],d:['L\'<b>energia</b>. La incontri fra poco.','«È uguale a».','La <b>massa</b>, in chilogrammi. È moltiplicata per ciò che segue, anche se il segno «per» non si scrive.','La <b>velocità della luce</b> moltiplicata per sé stessa: un numero gigantesco.'],e:'È la più famosa di tutte. Ci arriveremo.'}};
FIG.leggi={h:240,s:[['k',[['v','Velocità'],['p','Pitagora'],['e','Einstein']]]],st:{n:0},ch(s){s.n=0},
 pos(g,w,s){g.font='500 '+Math.min(84,w/6)+'px "Bodoni Moda",Didot,Georgia,serif';const P=FORM[s.k].p,W=P.map(q=>g.measureText(q).width),sp=w*.022;let x=(w-W.reduce((a,b)=>a+b,0)-sp*(P.length-1))/2;return P.map((q,i)=>{const o=[x,W[i],q];x+=W[i]+sp;return o})},
 d(g,w,h,s){const A=s.pp=this.pos(g,w,s);A.forEach(([x,l,q],i)=>{const on=i===s.n;g.textAlign='left';if(on){g.fillStyle='#22304d';g.beginPath();g.roundRect(x-8,h/2-64,l+16,104,8);g.fill()}g.fillStyle=on?K.oro:K.ink;g.fillText(q,x,h/2+22)});T(g,'tocca un pezzo della formula',w/2,h-20,K.dim,'center')},
 m(s,x,y,w,h,ph){if(ph!==0||!s.pp)return;const i=s.pp.findIndex(([a,l])=>x>a-10&&x<a+l+10);if(i>=0){s.n=i;return true}},o:s=>FORM[s.k].d[s.n]+`<br><span class="dim">${FORM[s.k].e}</span>`};
FIG.grafico={h:400,anim:1,c:[['v','Velocità',-4,8,.5,4,v=>it(v,1)+' metri al secondo']],st:{t:0},b:[['z','Riparti']],B(s){s.t0=null},ch(s){s.t0=null},
 d(g,w,h,s,t){if(s.t0==null)s.t0=t;const u=still?5:Math.min(10,(t-s.t0)*1.4),x0=s.v<0?40:0,x=x0+s.v*u,X=q=>30+(w-60)*Math.max(0,Math.min(80,q))/80;Ln(g,[[20,78],[w-20,78]],K.line,3);for(let i=0;i<=80;i+=20)T(g,i+' m',X(i),100,K.dim,'center',13);
  const a=X(x);g.fillStyle=K.hot;g.beginPath();g.roundRect(a-22,48,44,18,5);g.fill();g.beginPath();g.roundRect(a-12,36,24,16,5);g.fill();Dot(g,a-12,68,7,'#ddd');Dot(g,a+12,68,7,'#ddd');
  const gx=54,gy=h-36,gw=w-gx-20,gh=h-170,GX=q=>gx+q/10*gw,GY=q=>gy-Math.max(0,Math.min(80,q))/80*gh;Arr(g,gx,gy,gx,gy-gh-14,K.dim,1.5);Arr(g,gx,gy,gx+gw+8,gy,K.dim,1.5);T(g,'posizione',gx+8,gy-gh-4,K.dim,'left',13);T(g,'tempo',gx+gw,gy-8,K.dim,'right',13);for(let i=0;i<=10;i+=2)T(g,i+' s',GX(i),gy+18,K.dim,'center',12);
  Ln(g,[[GX(0),GY(x0)],[GX(u),GY(x)]],K.hot,3);Ln(g,[[GX(u),gy],[GX(u),GY(x)],[gx,GY(x)]],K.line,1,[4,4]);Dot(g,GX(u),GY(x),6,'#fff')},
 o:s=>s.v===0?'Ferma: la linea è piatta.':`In ogni secondo ${s.v>0?'avanza':'torna indietro'} di <b>${it(Math.abs(s.v),1)} metri</b>. ${s.v>5?'Linea ripida: va veloce.':s.v<0?'La linea scende.':'Linea dolce: va piano.'}`};
FIG.chi={h:270,anim:1,s:[['k',[['t','Guardi da terra'],['b','Guardi dal treno']]]],c:[['V','Velocità del treno',0,40,1,20,v=>v+' metri al secondo'],['p','Velocità di chi cammina',-3,3,.5,2,v=>it(v,1)+' metri al secondo']],
 d(g,w,h,s,t){const dt=Math.min(.05,Math.max(0,t-(s.t0||t)));s.t0=t;s.X=(s.X||0)+s.V*5*dt;s.x=(s.x||0)+s.p*9*dt;const L=Math.min(w*.62,360);if(s.x>L/2-30)s.x=-L/2+30;if(s.x<-L/2+30)s.x=L/2-30;const da=s.k==='t',P=w+L+80,cx=da?((s.X+w/2+L/2+40)%P)-L/2-40:w/2,mv=da?0:s.X,y=h-66;
  for(let i=0;i<9;i++){const q=(((i*w/6-mv)%(w*1.5))+w*1.5)%(w*1.5)-w*.2;g.fillStyle='#1c3a2c';g.beginPath();g.moveTo(q,y-90);g.lineTo(q-20,y+12);g.lineTo(q+20,y+12);g.fill()}
  Ln(g,[[0,y+26],[w,y+26]],K.dim,3);for(let i=0;i<30;i++){const q=(((i*50-mv)%1500)+1500)%1500-60;Ln(g,[[q,y+30],[q+18,y+30]],K.line,4)}
  g.fillStyle='#24345cee';g.strokeStyle=K.ac;g.lineWidth=2;g.beginPath();g.roundRect(cx-L/2,y-86,L,100,10);g.fill();g.stroke();for(const q of[-.36,-.12,.12,.36])Dot(g,cx+q*L,y+16,9,'#8d93a5');
  const a=cx+s.x,om=(x,c,yy)=>{Dot(g,x,yy-42,8,c);Ln(g,[[x,yy-34],[x,yy-14]],c,5);Ln(g,[[x-6,yy],[x,yy-14],[x+6,yy]],c,4)};om(a,K.hot,y+8);om(w*.12,'#fff',h-6);const v=da?s.V+s.p:s.p;if(v)Arr(g,a,y-58,a+Math.sign(v)*(14+Math.abs(v)*2.6),y-58,K.oro,4);T(g,da?'sei tu, fermo a terra':'per te il treno è fermo e il paesaggio scorre',da?w*.12+16:16,da?h-14:24,K.dim)},
 o:s=>s.k==='t'?`Da terra: ${s.V} ${s.p<0?'meno '+it(-s.p,1):'più '+it(s.p,1)} fa <b>${it(s.V+s.p,1)} metri al secondo</b>.`:`Dal treno: <b>${it(s.p,1)} metri al secondo</b>. La velocità del treno non si vede.`};
FIG.pita={h:400,c:[['a','Lato a',1,6,.5,3,v=>it(v,1)],['b','Lato b',1,6,.5,4,v=>it(v,1)]],
 d(g,w,h,s){const c=Math.hypot(s.a,s.b),A=s.a,B=s.b,P=[[0,0],[B,0],[0,A],[0,-B],[B,-B],[-A,0],[-A,A],[B+A,B],[A,A+B]],mx=Math.min(...P.map(p=>p[0])),Mx=Math.max(...P.map(p=>p[0])),my=Math.min(...P.map(p=>p[1])),My=Math.max(...P.map(p=>p[1])),z=Math.min((w-20)/(Mx-mx),(h-20)/(My-my)),X=p=>[w/2+(p[0]-(mx+Mx)/2)*z,h/2-(p[1]-(my+My)/2)*z],Q=(L,f,k,t)=>{g.beginPath();L.map(X).forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle=f;g.fill();g.strokeStyle=k;g.lineWidth=2;g.stroke();if(t){const m=X([0,1].map(i=>L.reduce((q,p)=>q+p[i],0)/L.length));T(g,t,m[0],m[1]+7,K.ink,'center',18)}};
  Q([[0,0],[B,0],[B,-B],[0,-B]],'#22375f',K.ac,'b² = '+it(B*B,2));Q([[0,0],[0,A],[-A,A],[-A,0]],'#22375f',K.ac,'a² = '+it(A*A,2));Q([[B,0],[B+A,B],[A,A+B],[0,A]],'#5a2c1e',K.hot,'c² = '+it(c*c,2));Q([[0,0],[B,0],[0,A]],'#f3f1ec',K.ink);const q=X([0,0]);Ln(g,[[q[0]+12,q[1]],[q[0]+12,q[1]-12],[q[0],q[1]-12]],'#333',1.5)},
 o:s=>`${it(s.a*s.a,2)} + ${it(s.b*s.b,2)} = <b>${it(s.a**2+s.b**2,2)}</b>. Il lato lungo è la radice: <b>${it(Math.hypot(s.a,s.b),2)}</b>.`};
FIG.freccia={h:380,s:[['k',[['1','Una freccia'],['2','Somma di due']]]],st:{A:[4,3],B:[-1,2]},presa:1,ge:(w,h)=>({z:Math.min(w/14,h/9),ox:w/2-Math.min(w/14,h/9)*1.5,oy:h*.72}),
 d(g,w,h,s){const{z,ox,oy}=this.ge(w,h),X=p=>[ox+p[0]*z,oy-p[1]*z];for(let i=-14;i<=14;i++){Ln(g,[[ox+i*z,0],[ox+i*z,h]],'#141a29',1);Ln(g,[[0,oy-i*z],[w,oy-i*z]],'#141a29',1)}const O=X([0,0]),a=X(s.A);
  Ln(g,[O,X([s.A[0],0])],K.ac,3,[6,5]);Ln(g,[X([s.A[0],0]),a],K.hot,3,[6,5]);Arr(g,...O,...a,'#fff',4);if(s.k==='2'){const S=[s.A[0]+s.B[0],s.A[1]+s.B[1]];Arr(g,...a,...X(S),K.ac,4);Arr(g,...O,...X(S),K.oro,4);g.beginPath();g.arc(...X(S),13,0,7);g.strokeStyle=K.ac;g.lineWidth=1.5;g.stroke()}else{T(g,it(s.A[0],1)+' di lato',(O[0]+a[0])/2,O[1]+22,K.ac,'center');T(g,it(s.A[1],1)+' in su',a[0]+10,(O[1]+a[1])/2+4,K.hot)}
  g.beginPath();g.arc(...a,13,0,7);g.strokeStyle='#fff';g.lineWidth=1.5;g.stroke();Dot(g,...O,5,K.dim)},
 m(s,x,y,w,h,ph){const{z,ox,oy}=this.ge(w,h),p=[(x-ox)/z,(oy-y)/z];if(ph===0){const a=Math.hypot(p[0]-s.A[0],p[1]-s.A[1]),b=s.k==='2'?Math.hypot(p[0]-s.A[0]-s.B[0],p[1]-s.A[1]-s.B[1]):99;s.g=Math.min(a,b)>1.3?null:a<b?'A':'B'}if(!s.g)return;const r=v=>Math.round(v*2)/2;if(s.g==='A')s.A=p.map(r);else s.B=[r(p[0]-s.A[0]),r(p[1]-s.A[1])];return true},
 o:s=>{const n=p=>`(${it(p[0],1)}; ${it(p[1],1)})`,S=[s.A[0]+s.B[0],s.A[1]+s.B[1]];return s.k==='1'?`Componenti <b>${n(s.A)}</b>. Lunghezza: radice di ${it(s.A[0]**2+s.A[1]**2,2)}, cioè <b>${it(Math.hypot(...s.A),2)}</b>.`:`${n(s.A)} più ${n(s.B)} fa <b>${n(S)}</b>: la freccia dorata.`}};
FIG.pend={h:340,c:[['x','Dove sei',.3,9,.05,2.2,v=>it(v,1)],['q','Distanza fra i due punti',.02,3,.02,2.4,v=>it(v,2)]],f:x=>2+1.5*Math.sin(x*.62-.4)+.18*x,
 d(g,w,h,s){const z=(w-40)/11,X=(x,y)=>[20+x*z,h-34-y*(h-60)/6],f=this.f,P=[];for(let x=0;x<=11;x+=.06)P.push(X(x,f(x)));g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.lineTo(...X(11,0));g.lineTo(...X(0,0));g.fillStyle='#14203a';g.fill();Ln(g,P,K.ac,3);const a=[s.x,f(s.x)],b=[s.x+s.q,f(s.x+s.q)],m=(b[1]-a[1])/s.q;Ln(g,[X(a[0]-2.4,a[1]-2.4*m),X(b[0]+2.4,b[1]+2.4*m)],K.hot,2.5);if(s.q>.5)Ln(g,[X(...a),X(b[0],a[1]),X(...b)],K.dim,1.5,[4,4]);Dot(g,...X(...b),6,K.hot);Dot(g,...X(...a),8,'#fff')},
 o(s){const f=this.f,m=(f(s.x+s.q)-f(s.x))/s.q;return`Per ogni passo avanti si ${m<0?'scende':'sale'} di <b>${it(Math.abs(m),2)}</b>. ${s.q>.3?'Avvicina i due punti.':'I due punti quasi coincidono: questa è la derivata.'}`}};
FIG.valle={h:320,anim:1,c:[['A','Da quanto in alto parte',.3,1,.05,.85,v=>it(v*100,0)+'%']],
 d(g,w,h,s,t){const W=w-130,cx=W/2+10,y0=h-34,R=Math.min(W*.44,220),H=h-90,Y=u=>y0-u*u*H,A=Math.sqrt(s.A),u=still?A*.5:A*Math.cos(t*2),P=[];for(let i=-1.08;i<=1.08;i+=.03)P.push([cx+i*R,Y(i)]);Ln(g,P,K.ac,4);Ln(g,[[cx-A*R,Y(A)],[cx+A*R,Y(A)]],K.line,1,[4,5]);Dot(g,cx+u*R,Y(u)-12,12,K.hot);
  const alt=u*u/1,tot=s.A,bx=w-104,bh=H,bar=(x,v,c,n)=>{g.fillStyle='#1a1e2a';g.fillRect(x,y0-bh,30,bh);g.fillStyle=c;g.fillRect(x,y0-bh*v,30,bh*v);T(g,n,x+15,y0+18,K.dim,'center',12)};bar(bx,alt,K.ac,'altezza');bar(bx+52,tot-alt,K.hot,'moto');Ln(g,[[bx-6,y0-bh*tot],[bx+90,y0-bh*tot]],K.oro,1.5,[5,4]);T(g,'totale',bx+38,y0-bh*tot-8,K.oro,'center',12)},
 o:()=>'Le due barre insieme fanno sempre lo stesso totale. Una scende mentre l\'altra sale.'};
Object.assign(NOMI,{leggi:'Leggere una formula',grafico:'Posizione e tempo',chi:'Rispetto a chi',pita:'Pitagora',freccia:'Vettori',pend:'Derivata',valle:'Energia che si scambia'});GRUPPI.unshift(['Da zero','leggi grafico chi pita freccia pend valle']);
Object.assign(GUIDA,{leggi:[['Una formula è una frase. Tocca un pezzo per leggerlo.',{k:'v'}],['Questa parla dei lati di un triangolo.',{k:'p'}],['E questa è la più famosa del mondo.',{k:'e'}]],
grafico:[['La macchina va, il grafico scrive la sua storia.',{v:4}],['Il doppio più veloce: linea più ripida.',{v:8}],['Ferma: linea piatta.',{v:0}],['Torna indietro: la linea scende.',{v:-4}]],
chi:[['Sei a terra. Il treno passa e qualcuno ci cammina dentro.',{k:'t',V:20,p:2}],['Sali sul treno: ora scorre il paesaggio.',{k:'b'}],['Cammina verso la coda: da terra è un po\' più lento del treno.',{k:'t',p:-2}]],
pita:[['Lati 3 e 4: il lungo misura 5.',{a:3,b:4}],['Lati uguali: due quadrati uguali fanno quello grande.',{a:3,b:3}],['Un lato molto più corto: il lungo è quasi come l\'altro.',{a:1,b:6}]],
freccia:[['Trascina la punta e leggi i due numeri.',{k:'1',A:[4,3]}],['Una freccia verso sinistra: il primo numero è negativo.',{k:'1',A:[-3,2]}],['Due frecce in fila: la dorata è la somma.',{k:'2',A:[4,1],B:[-1,2]}]],
pend:[['Due punti sulla curva e la linea che li unisce.',{x:1.4,q:2.4}],['Li avvicino: la linea sfiora la curva.',{q:.02}],['In cima: linea piatta, derivata zero.',{x:3.36}],['Più in là si scende: derivata negativa.',{x:5.6}]],
valle:[['Altezza e movimento si scambiano di continuo.',{A:.85}],['Parte da più in basso: il totale è minore, e resta minore.',{A:.4}]]});

// ---------- montaggio nella pagina
{
const mk=h=>{const d=document.createElement('template');d.innerHTML=h.trim();return d.content.firstElementChild},G=id=>document.getElementById(id);
const testo=h=>h.replace(/\{\{(\w+)(?:\|([^}]+))?\}\}/g,(_,k,t)=>{const d=DIZ[k];if(!d)throw Error('manca '+k);return`<button type="button" class="par" data-p="${k}">${t||(k==='c'?'<i>c</i>':d.nome.toLowerCase())}</button>`});
const quiz=q=>q?`<div class="prova"><h3>Prova tu</h3><p>${q[0]}</p><div class="seg">${q[1].map((o,i)=>`<button type="button" data-i="${i}">${o}</button>`).join('')}</div><p class="r" aria-live="polite"></p></div>`:'';
const corpo=(id,L)=>testo(L.h)+quiz(L.q);
// parte "Da zero"
const z=mk(`<section id="zero" hidden><div class="band open"><div class="in"><div><h1>Da zero</h1><p>Non serve sapere niente prima. Qui trovi i sette attrezzi che useremo: come si legge una formula, che cosa sono velocità, punto di vista, frecce, derivata, energia. Ogni lezione ha una figura da muovere e una domanda alla fine.</p><p>Le parole sottolineate a puntini si toccano: ti ricordano che cosa vogliono dire.</p></div><ol>${ZERO.map(([i])=>`<li><a href="#${i}">${SEM[i].t}</a></li>`).join('')}</ol></div></div>
${ZERO.map(([i,f])=>`<div class="band les" id="${i}"><div class="in"><h2>${SEM[i].t}</h2><figure data-f="${f}"></figure><div class="txt fac">${corpo(i,SEM[i])}</div></div></div>`).join('')}</section>`);
G('luce1').before(z);
for(const id in SEM){if(ZERO.some(q=>q[0]===id))continue;const b=G(id),inn=b.querySelector('.in');inn.querySelector('h2').after(mk(`<h2 class="fac">${SEM[id].t}</h2>`));inn.querySelector('h2').classList.add('com');inn.append(mk(`<div class="txt fac">${corpo(id,SEM[id])}</div>`));for(const e of inn.children)if(e.matches('.txt:not(.fac),.two,.reg'))e.classList.add('com')}
for(const id in APRE){const d=G(id).querySelector('.open .in>div'),p=d.querySelector('p');p.classList.add('com');p.after(mk(APRE[id].replace('<p','<p class="fac"')))}
// dizionario
const s=mk(`<section id="parole" hidden><div class="band"><div class="in"><h1>Le parole</h1><p>Tutte le parole e i simboli del percorso semplice, nell'ordine in cui compaiono. Il titolo porta alla lezione che li spiega.</p><label for="cercap">Cerca una parola</label><input id="cercap" type="text" autocomplete="off"><div class="fasi" id="lpar">${Object.entries(DIZ).filter(([k])=>k!=='atomo0').map(([k,d])=>`<div><a href="#${d.dove}">${d.nome}</a><small>${d.def}</small></div>`).join('')}</div></div></div></section>`);
G('libri').before(s);G('cercap').oninput=e=>{const q=e.target.value.toLowerCase();for(const d of G('lpar').children)d.hidden=!d.textContent.toLowerCase().includes(q)};
// fumetto con la spiegazione
const f=mk('<div id="fum" role="status" hidden></div>');document.body.append(f);
document.addEventListener('click',e=>{const b=e.target.closest('.par');if(!b||(!f.hidden&&f._b===b)){f.hidden=true;return}const d=DIZ[b.dataset.p];f._b=b;f.innerHTML=`<b>${d.nome}</b><span>${d.def}</span>`;f.hidden=false;const r=b.getBoundingClientRect(),w=f.offsetWidth,h=f.offsetHeight;f.style.left=Math.max(10,Math.min(innerWidth-w-10,r.left))+'px';f.style.top=(r.bottom+h+12<innerHeight-60?r.bottom+6:r.top-h-6)+'px'});
document.addEventListener('keydown',e=>{if(e.key==='Escape')f.hidden=true});addEventListener('scroll',()=>f.hidden=true,{passive:true});
document.addEventListener('click',e=>{const b=e.target.closest('.prova button');if(!b)return;const p=b.closest('.prova'),id=p.closest('.band').id,q=SEM[id].q,ok=+b.dataset.i===q[2];p.querySelectorAll('button').forEach(x=>x.classList.remove('si','no'));b.classList.add(ok?'si':'no');p.querySelector('.r').textContent=ok?'Giusto. '+q[3]:'Non ancora. Riguarda la figura e riprova.'});
// le dimostrazioni del percorso completo si aprono con un tocco
document.querySelectorAll('.uni').forEach(u=>{const d=document.createElement('details'),h=u.querySelector('h3'),m=document.createElement('summary');d.className='uni';m.textContent=h?h.textContent:'Dimostrazione';if(h){m.innerHTML=h.innerHTML;h.remove()}d.append(m,...u.childNodes);u.replaceWith(d)});
}
