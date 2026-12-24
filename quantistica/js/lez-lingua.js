// Lezioni della parte 3: il linguaggio di Dirac
'use strict';
L('lingua','ampiezze','frecce','Frecce al posto delle probabilità','Due strade aperte possono dare zero. Le probabilità non ci riescono: servono frecce.',
R$`<p>Le {{proba|probabilità}} sono numeri positivi. Sommandole si ottiene sempre di più, mai di meno. Ma alle due fenditure due strade insieme danno zero. Serve un oggetto che, sommato a un altro, possa <b>cancellarsi</b>. Una freccia ci riesce.</p>
<h3>Le regole del gioco</h3>
<ol><li>A ogni modo in cui una cosa può succedere si associa una freccia, l'{{ampiezza}}.</li><li>Se i modi sono indistinguibili, si mettono le frecce <b>in fila</b>, punta contro coda, e si guarda la freccia totale.</li><li>La probabilità è la <b>lunghezza della freccia totale al quadrato</b>.</li></ol>
<p>Due frecce nello stesso verso: la somma è lunga il doppio, e il quadrato è <b>quattro</b> volte tanto, non due. Versi opposti: zero. Ad angolo retto: ecco Pitagora, la probabilità è la somma delle due, come nel mondo di tutti i giorni.</p>
<h3>Che cosa fa girare la freccia</h3>
<p>La direzione della freccia si chiama {{fase}}. Mentre la particella viaggia, la sua freccia gira come la lancetta di un orologio: un giro ogni {{lung}}. Arrivando sullo schermo dalle due fenditure ha fatto due strade di lunghezza diversa, quindi le due lancette segnano ore diverse. Ecco le righe.</p>
<h3>Scriverle con i numeri</h3>
<p>Una freccia su un foglio ha due numeri: quanto a destra, quanto in alto. Si scrive $a+bi$, un {{complesso|numero complesso}}. La $i$ dice solo «questo va in alto». Moltiplicare per $i$ vuol dire girare la freccia di un quarto di giro. Due quarti di giro la rovesciano: per questo $i\cdot i=-1$. Niente di immaginario.</p>`,
R$`<p>L'ampiezza è un numero complesso $z=a+ib=re^{i\varphi}$, con $r=|z|$ e fase $\varphi$. La formula di Eulero $e^{i\varphi}=\cos\varphi+i\sin\varphi$ dice che moltiplicare per $e^{i\varphi}$ è ruotare di $\varphi$.</p>
<div class="uni"><h3>La formula di Eulero, senza serie</h3><p>Sia $f(\varphi)=\cos\varphi+i\sin\varphi$. Derivando, $f'=-\sin\varphi+i\cos\varphi=i\,f$, e $f(0)=1$. L'unica funzione con derivata $i$ volte sé stessa e valore 1 in zero è, per definizione, $e^{i\varphi}$. Geometricamente: la velocità è sempre perpendicolare alla posizione, quindi il punto gira su un cerchio.</p></div>
<h3>Le regole di Feynman per le ampiezze</h3>
<ul><li><b>Alternative indistinguibili</b>: le ampiezze si sommano, $\psi=\psi_1+\psi_2$.</li><li><b>Passi successivi</b>: le ampiezze si moltiplicano, $\psi_{A\to C}=\psi_{A\to B}\,\psi_{B\to C}$.</li><li><b>Alternative distinguibili</b>, anche solo in linea di principio: si sommano le probabilità.</li><li><b>Probabilità</b>: $P=|\psi|^2=\psi^*\psi$.</li></ul>
<p>Per due ampiezze</p>$$|a+b|^2=|a|^2+|b|^2+2|a||b|\cos(\varphi_a-\varphi_b)$$<p>Conta solo la <b>differenza</b> di fase. Moltiplicare tutte le ampiezze per la stessa $e^{i\alpha}$ non cambia nessuna probabilità: la fase globale non si osserva.</p>
<div class="uni"><h3>Perché il quadrato e non un'altra potenza</h3><p>Se la probabilità totale $\sum_n|\psi_n|^p$ deve conservarsi sotto trasformazioni lineari che mescolano gli stati in modo continuo, l'unico esponente possibile è $p=2$: per $p\ne2$ le trasformazioni lineari che conservano la somma sono solo permutazioni con fasi. Il teorema di Gleason (1957) dà una giustificazione più profonda, per spazi di dimensione almeno 3.</p></div>
<div class="uni"><h3>Perché servono i numeri complessi</h3><p>Un'onda piana reale $\cos(kx)$ non distingue chi va a destra da chi va a sinistra e ha probabilità che si annulla in certi punti. Una particella con impulso preciso deve avere densità uniforme: $|e^{ikx}|^2=1$ lo garantisce. Si può riscrivere tutto con coppie di numeri reali, ma la struttura resta quella complessa. Esperimenti del 2021 hanno escluso le teorie quantistiche solo reali con la stessa regola di composizione dei sistemi.</p></div>
<div class="conto"><h3>Conto svolto</h3><p>$a=1$, $b=e^{2\pi i/3}=-\tfrac12+\tfrac{\sqrt3}2i$. Somma: $\tfrac12+\tfrac{\sqrt3}2i$, di modulo quadro $\tfrac14+\tfrac34=1$. Con la formula: $1+1+2\cos120°=1$. Due strade insieme danno quanto una sola.</p></div>`,
['Due frecce lunghe 1,5 puntano dalla stessa parte. Quanto vale la barra dorata rispetto a quella delle due probabilità sommate?',['Uguale','Il doppio','Il quadruplo'],1,'La freccia somma è lunga 3, il quadrato è 9. Le probabilità da sole farebbero 2,25 + 2,25 = 4,5.',{k:'m',A:[1.5,0],B:[1.5,0]}]);

L('lingua','stati','polari','Uno stato si chiama ket','Le frecce hanno bisogno di un nome. Un paio di occhiali da sole basta per trovarlo.',
R$`<p>La luce può vibrare in orizzontale, in verticale o in diagonale: è la sua <b>polarizzazione</b>. Un filtro polarizzatore, come quello di certi occhiali da sole, lascia passare solo una direzione.</p>
<p>Prendi un {{fotone}} orizzontale e un filtro inclinato di 45°. Che cosa fa? Non può passare a metà: è un {{quanto}}. Passa intero o viene fermato, a caso, una volta su due. E se passa, ne esce <b>inclinato di 45°</b>.</p>
<h3>Un nome per gli stati</h3>
<p>Tutto ciò che si può sapere del fotone lo scriviamo così: $\ket{\ }$, con dentro un'etichetta. Si chiama {{ket}}. $\ket{\rightarrow}$ è il fotone orizzontale, $\ket{\uparrow}$ quello verticale. È Paul Dirac che inventò il simbolo.</p>
<p>Un fotone inclinato è una {{sovra|sovrapposizione}}: un po' di orizzontale e un po' di verticale, come una freccia obliqua sul foglio:</p>$$\ket{\nearrow}=0{,}71\,\ket{\rightarrow}+0{,}71\,\ket{\uparrow}$$
<p>I due numeri sono {{ampiezza|ampiezze}}: 0,71 al quadrato fa circa 0,5, il 50% di prima.</p>
<h3>Il trucco dei tre filtri</h3>
<p>Un filtro a 0° e uno a 90°: buio, nessuno passa. Ora <b>aggiungi</b> un filtro in mezzo, a 45°. Aggiungi un ostacolo, e passa luce! Il filtro in mezzo non si limita a scartare: trasforma chi passa in $\ket{\nearrow}$, e quello ha di nuovo una possibilità su due.</p>
<p>Prova a casa con tre paia di occhiali polarizzati: funziona davvero.</p>`,
R$`<p>La polarizzazione di un fotone è il sistema quantistico più semplice: due stati di base, $\ket{\rightarrow}$ e $\ket{\uparrow}$. Lo stato generico è una combinazione lineare a coefficienti complessi:</p>$$\ket\psi=\alpha\ket\rightarrow+\beta\ket\uparrow,\qquad|\alpha|^2+|\beta|^2=1$$
<p>Il simbolo $\ket{\ \cdot\ }$, <b>ket</b>, indica un vettore di uno spazio vettoriale complesso. Quello che c'è dentro è solo un'etichetta: $\ket{\psi}$, $\ket{3}$, $\ket{\text{gatto vivo}}$.</p>
<h3>Polarizzazione lineare e circolare</h3>
<p>Un filtro a angolo $\theta$ lascia passare lo stato $\ket\theta=\cos\theta\ket\rightarrow+\sin\theta\ket\uparrow$. Con coefficienti complessi si hanno anche le polarizzazioni circolari</p>$$\ket{R}=\frac{1}{\sqrt2}\left(\ket\rightarrow+i\ket\uparrow\right),\qquad\ket{L}=\frac1{\sqrt2}\left(\ket\rightarrow-i\ket\uparrow\right)$$
<p>(quale delle due si chiami destra dipende dalla convenzione). La fase relativa ha conseguenze fisiche: $\ket\nearrow$ e $\ket R$ hanno le stesse probabilità nella base $\rightarrow,\uparrow$, ma sono stati diversi.</p>
<h3>La legge di Malus, fotone per fotone</h3>
<p>Un fotone nello stato $\ket\theta$ supera un filtro a $\theta'$ con probabilità $\cos^2(\theta-\theta')$ e ne esce nello stato $\ket{\theta'}$. Con tre filtri a $0,\ a,\ b$, per i fotoni usciti dal primo:</p>$$P=\cos^2a\;\cos^2(b-a)$$
<p>Senza quello in mezzo, con $b=90°$, si ha $\cos^290°=0$. Con $a=45°$ si ha $\tfrac12\cdot\tfrac12=\tfrac14$.</p>
<div class="uni"><h3>Sovrapposizione non è miscela</h3><p>Un fascio metà $\ket\rightarrow$ e metà $\ket\uparrow$, a caso, supera un filtro a 45° nel 50% dei casi. Un fascio di $\ket\nearrow$ lo supera sempre. Nella base $\rightarrow,\uparrow$ danno gli stessi numeri: per distinguerli bisogna cambiare domanda. Dire che un fotone in $\ket\nearrow$ «in realtà» è orizzontale o verticale contraddice l'esperimento.</p></div>
<div class="uni"><h3>Tanti filtri, nessuna perdita</h3><p>Mettiamo $N$ filtri che ruotano di $90°/N$ ciascuno. La probabilità di superarli tutti è $\cos^{2N}\!\left(\dfrac{\pi}{2N}\right)\approx1-\dfrac{\pi^2}{4N}\to1$. Misurando spesso, la polarizzazione viene accompagnata da orizzontale a verticale quasi senza perdite. È parente dell'<b>effetto Zenone</b> quantistico.</p></div>
<div class="conto"><h3>Conto svolto</h3><p>Con $b=90°$ la probabilità è $\cos^2a\sin^2a=\tfrac14\sin^2(2a)$: massima a 45°. Con $a=30°$: $\tfrac14\cdot\tfrac34=0{,}1875$.</p></div>`,
['Fra due filtri incrociati, a 0° e 90°, inserisci un filtro a 45°. Quanti fotoni passano in fondo, di quelli usciti dal primo?',['Nessuno, come prima','Uno su quattro','Uno su due'],1,'Metà supera il secondo e ne esce a 45°. Di questi, metà supera il terzo.',{m:'1',a:45,b:90}]);

L('lingua','braket','braket','Il bra: una domanda','Il ket dice com\'è lo stato. Per avere un numero bisogna fargli una domanda.',
R$`<p>Hai un fotone nello stato $\ket\psi$. Vuoi sapere: supera il filtro $\phi$? La domanda si scrive girando la parentesi: $\bra\phi$. Si chiama {{bra}}.</p>
<p>Domanda e stato, messi insieme, danno un numero:</p>$$\braket{\phi|\psi}$$
<p>Si legge da <b>destra a sinistra</b>: «parto da ψ, quanto c'è di φ?». In inglese <i>bracket</i> è la parentesi: bra + ket. Dirac scherzava, ma il nome è rimasto.</p>
<h3>Che cos'è quel numero</h3>
<p>Per due frecce lunghe 1 è l'<b>ombra</b> dell'una sull'altra: il segmento arancio nella figura. È un'{{ampiezza}}, e il suo quadrato è la {{proba}}.</p>
<ul><li>Stessa freccia: ombra lunga 1, probabilità 100%.</li><li>Ad angolo retto: ombra nulla, probabilità zero. I due stati sono {{orto|ortogonali}}.</li><li>In mezzo: si confondono, un po' sì e un po' no.</li></ul>
<h3>Come si calcola</h3>
<p>Scrivi il ket come una colonna di numeri e il bra come una riga. Moltiplichi il primo per il primo, il secondo per il secondo, e sommi:</p>$$\begin{pmatrix}0{,}6&0{,}8\end{pmatrix}\begin{pmatrix}1\\0\end{pmatrix}=0{,}6\cdot1+0{,}8\cdot0=0{,}6$$
<p>Probabilità: 0,6 × 0,6 = 36%.</p>
<p>Una sola attenzione: se nel bra ci sono numeri con la $i$, si cambia segno alla $i$. Serve perché la lunghezza di una freccia venga sempre positiva.</p>`,
R$`<p>A ogni ket $\ket\phi$ corrisponde un <b>bra</b> $\bra\phi$: una funzione lineare che riceve un ket e restituisce un numero complesso, $\braket{\phi|\psi}$. In una base ortonormale il ket è una colonna, il bra la riga coniugata:</p>
$$\ket\psi=\begin{pmatrix}\psi_1\\\psi_2\end{pmatrix},\qquad\bra\phi=\begin{pmatrix}\phi_1^*&\phi_2^*\end{pmatrix},\qquad\braket{\phi|\psi}=\phi_1^*\psi_1+\phi_2^*\psi_2$$
<h3>Le proprietà</h3>
<ul><li><b>Simmetria coniugata</b>: $\braket{\phi|\psi}=\braket{\psi|\phi}^*$. L'ampiezza di andare e quella di tornare hanno lo stesso modulo.</li><li><b>Linearità nel ket</b>: $\bra\phi\left(a\ket{\psi_1}+b\ket{\psi_2}\right)=a\braket{\phi|\psi_1}+b\braket{\phi|\psi_2}$.</li><li><b>Antilinearità nel bra</b>: il bra di $a\ket\phi$ è $a^*\bra\phi$.</li><li><b>Positività</b>: $\braket{\psi|\psi}\ge0$, zero solo per il vettore nullo. La norma è $\|\psi\|=\sqrt{\braket{\psi|\psi}}$.</li></ul>
<div class="fis"><h3>Un ponte con i tensori</h3><p>Nel corso di relatività un covettore è una pila di linee che conta quante ne attraversa una freccia, e la metrica trasforma vettori in covettori. Qui è lo stesso: il bra è il covettore, il prodotto scalare è la metrica, e «prendere il bra» è abbassare l'indice. La differenza è il coniugato, perché i numeri sono complessi.</p></div>
<div class="uni"><h3>La disuguaglianza di Cauchy-Schwarz</h3><p>Le probabilità devono stare fra 0 e 1. Lo garantisce $|\braket{\phi|\psi}|^2\le\braket{\phi|\phi}\braket{\psi|\psi}$. Dimostrazione: togliamo da $\ket\psi$ la sua parte lungo $\ket\phi$, $\ket\chi=\ket\psi-\dfrac{\braket{\phi|\psi}}{\braket{\phi|\phi}}\ket\phi$. Allora $0\le\braket{\chi|\chi}=\braket{\psi|\psi}-\dfrac{|\braket{\phi|\psi}|^2}{\braket{\phi|\phi}}$. Uguaglianza solo se i due vettori sono proporzionali. Tornerà nella dimostrazione del principio di indeterminazione.</p></div>
<h3>Stati e raggi</h3>
<p>$\ket\psi$ e $e^{i\alpha}\ket\psi$ danno le stesse probabilità in ogni esperimento: sono lo stesso stato fisico. Uno stato è quindi una retta complessa, un <b>raggio</b>, non un singolo vettore. La fase <i>relativa</i> fra due componenti invece si osserva.</p>
<div class="conto"><h3>Conto svolto</h3><p>$\ket\psi=\tfrac1{\sqrt2}\begin{pmatrix}1\\i\end{pmatrix}$ e $\ket\phi=\tfrac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}$. $\braket{\phi|\psi}=\tfrac12(1+i)$, modulo quadro $\tfrac14\cdot2=\tfrac12$. Senza coniugare, $\braket{\psi|\psi}$ verrebbe $\tfrac12(1+i^2)=0$: una freccia lunga 1 con lunghezza zero. Il coniugato serve a questo.</p></div>`,
['Le due frecce sono ad angolo retto e la fase è zero. Se lo stato è ψ, con che probabilità trovi φ?',['0%','50%','100%'],0,'L\'ombra di una freccia su una perpendicolare è un punto. Stati ortogonali non si confondono mai.',{p:20,q:110,f:0}]);

L('lingua','hilbert','hilbert','Lo spazio di Hilbert','Due direzioni bastano per un fotone. Per una particella che può stare ovunque ne servono infinite.',
R$`<p>Finora gli stati erano frecce su un foglio: due direzioni, due numeri. Ma una particella può stare in infiniti posti. Che cos'è allora la sua freccia?</p>
<h3>Una curva è una freccia</h3>
<p>Prendi una curva disegnata su un foglio. Puoi costruirla sommando onde semplici: un po' della prima, un po' della seconda, un po' della terza… come un suono fatto di note. Le <b>quantità</b> di ciascuna onda sono una lista di numeri. E una lista di numeri è una freccia: solo che ha tante direzioni quante sono le onde. Infinite.</p>
<p>Nella figura, sopra c'è la curva, sotto le sue componenti. Sono la stessa cosa scritta in due modi. Trascina una barra e cambi la curva.</p>
<h3>Che cosa si può fare in uno spazio così</h3>
<ul><li>sommare due stati, cioè sommare le curve;</li><li>misurare lunghezze: è Pitagora con infiniti quadrati;</li><li>misurare angoli: due curve possono essere {{orto|ortogonali}}.</li></ul>
<p>Uno spazio di frecce con queste regole si chiama {{hilbert}}. Per un fotone ha 2 dimensioni, per una particella infinite.</p>
<h3>Una condizione</h3>
<p>Con infiniti numeri bisogna stare attenti: la somma dei quadrati deve <b>restare finita</b>, anzi fare 1, perché è la probabilità totale. E se una successione di stati si avvicina sempre di più a qualcosa, quel qualcosa deve esserci: lo spazio non ha buchi. Guarda il «muro»: le onde non hanno spigoli, eppure sommandone sempre di più ci arrivi vicino quanto vuoi.</p>`,
R$`<p>Uno <b>spazio di Hilbert</b> $\mathcal H$ è uno spazio vettoriale complesso con un prodotto scalare $\braket{\phi|\psi}$, <b>completo</b> rispetto alla norma: ogni successione di Cauchy converge a un elemento dello spazio. In meccanica quantistica si chiede anche che sia separabile, cioè che abbia una base numerabile.</p>
<h3>Gli esempi che servono</h3>
<table><tr><th>Sistema</th><th>Spazio</th><th>Prodotto scalare</th></tr><tr><td>Polarizzazione, spin ½</td><td>$\mathbb C^2$</td><td>$\sum_i\phi_i^*\psi_i$</td></tr><tr><td>Livelli numerati</td><td>$\ell^2$</td><td>$\sum_{n=0}^\infty\phi_n^*\psi_n$</td></tr><tr><td>Particella su una retta</td><td>$L^2(\mathbb R)$</td><td>$\int\phi^*(x)\psi(x)\,dx$</td></tr></table>
<p>Nel caso infinito-dimensionale un vettore sta in $\mathcal H$ solo se la norma è finita, $\sum|\psi_n|^2<\infty$ o $\int|\psi|^2dx<\infty$.</p>
<h3>Basi in infinite dimensioni</h3>
<p>Su $[0,1]$ le funzioni $\sqrt2\sin(n\pi x)$ sono ortonormali: $\int_0^12\sin(n\pi x)\sin(m\pi x)dx=\delta_{nm}$. Per ogni $\psi\in L^2$</p>$$\psi=\sum_{n=1}^\infty c_n\ket n,\qquad c_n=\braket{n|\psi},\qquad\sum_n|c_n|^2=\|\psi\|^2$$
<p>L'ultima è l'identità di <b>Parseval</b>: Pitagora con infiniti cateti. La convergenza è <i>in norma</i>: $\left\|\psi-\sum_{n\le N}c_n\ket n\right\|\to0$. Non vuol dire convergenza punto per punto: vicino a un salto la somma parziale supera il valore di circa il 9% del salto, per ogni $N$ (fenomeno di Gibbs). La sporgenza non cala in altezza ma si stringe, e la sua area va a zero.</p>
<div class="uni"><h3>Perché la completezza è indispensabile</h3><p>Le funzioni continue su $[0,1]$ con lo stesso prodotto scalare non sono complete: le somme parziali del «muro» sono continue e formano una successione di Cauchy, ma il limite ha un salto. Senza completezza il limite di una successione di stati potrebbe non essere uno stato, e il teorema spettrale non varrebbe.</p></div>
<div class="uni"><h3>ℓ² e L² sono lo stesso spazio</h3><p>La corrispondenza $\psi\mapsto(c_1,c_2,\dots)$ è lineare, biunivoca e conserva i prodotti scalari (teorema di <b>Riesz-Fischer</b>). Tutti gli spazi di Hilbert separabili di dimensione infinita sono isomorfi. È il motivo per cui la meccanica delle matrici di Heisenberg, che vive in $\ell^2$, e quella ondulatoria di Schrödinger, in $L^2$, danno gli stessi risultati. La fisica non sta nello spazio, che è sempre lo stesso, ma negli operatori che scegliamo.</p></div>
<div class="uni"><h3>Bra e ket: il teorema di Riesz</h3><p>Ogni funzionale lineare <i>continuo</i> $F:\mathcal H\to\mathbb C$ si scrive come $F(\psi)=\braket{\phi|\psi}$ per un unico $\ket\phi\in\mathcal H$. Quindi bra (continui) e ket si corrispondono uno a uno. In dimensione finita è ovvio, in dimensione infinita è un teorema.</p></div>
<div class="conto"><h3>Conto svolto: il tetto</h3><p>Il tetto normalizzato è $\psi=2\sqrt3\,x$ fino a metà, poi simmetrico. $c_n=\dfrac{4\sqrt6}{\pi^2n^2}\sin\dfrac{n\pi}2$. Il primo: $c_1=0{,}9927$, $c_1^2=0{,}9855$. Una sola onda ha già il 98,6% della lunghezza al quadrato, perché i coefficienti calano come $1/n^2$. Per il muro calano solo come $1/n$: gli spigoli costano.</p></div>`,
['Confronta «Tetto» e «Muro» con lo stesso numero di onde. Quale si costruisce meglio?',['Il tetto','Il muro','Uguali'],0,'Il muro ha due salti netti, e per farli servono moltissime onde corte. Più una forma è brusca, più componenti chiede.',{k:'g',N:12}]);

L('lingua','basi','base','Cambiare punto di vista','Lo spazio c\'è. Per scrivere dei numeri bisogna scegliere gli assi, e la scelta è libera.',
R$`<p>«Vai tre passi a est e due a nord.» Oppure: «Vai quasi quattro passi verso nord-est». È lo stesso posto, detto con assi diversi. Lo stesso vale per gli stati.</p>
<p>Un insieme di stati {{orto|ortogonali}} che basta a costruire tutti gli altri si chiama {{base}}. Per il fotone una base è orizzontale-verticale. Un'altra è diagonale-antidiagonale. Vanno bene tutte e due.</p>
<h3>Ogni base è una domanda</h3>
<p>Scegliere una base vuol dire scegliere <b>che cosa chiedere</b>. Con la prima base chiedi «orizzontale o verticale?», con la seconda «diagonale di qua o di là?». I risultati possibili sono gli stati della base, e le loro {{proba|probabilità}} sono i quadrati delle componenti.</p>
<p>Gira la base nella figura. La freccia dorata non si muove, le due barre cambiano. Ma sommate fanno <b>sempre 100%</b>: qualche risultato deve uscire. È Pitagora.</p>
<h3>Certo o incerto?</h3>
<p>Se un asse della base è allineato con lo stato, la risposta è sicura. Se gira di 45°, è come lanciare una moneta. Lo <b>stesso</b> stato è certissimo per una domanda e a caso per un'altra. Non esistono stati «confusi» in assoluto.</p>
<h3>Il trucco dell'uno</h3>
<p>Un modo utile per scriverlo: la somma di tutti i «$\ket n\bra n$» di una base non fa niente. È come moltiplicare per 1. I fisici la infilano dove serve, per passare da un linguaggio a un altro.</p>`,
R$`<p>Sia $\{\ket n\}$ una base ortonormale, $\braket{m|n}=\delta_{mn}$. Ogni stato si scrive $\ket\psi=\sum_n\ket n\braket{n|\psi}$. Poiché vale per ogni $\ket\psi$, abbiamo la <b>relazione di completezza</b>:</p>$$\sum_n\ket n\bra n=\mathbf 1$$
<p>L'oggetto $\ket n\bra n$, un ket seguito da un bra, è un operatore: prende uno stato e ne restituisce la parte lungo $\ket n$. È un <b>proiettore</b>, $P_n^2=P_n$.</p>
<h3>Inserire l'identità</h3>
<p>È il gesto più frequente della meccanica quantistica. Un prodotto scalare in componenti:</p>$$\braket{\phi|\psi}=\bra\phi\left(\sum_n\ket n\bra n\right)\ket\psi=\sum_n\braket{\phi|n}\braket{n|\psi}$$
<p>Si legge anche come somma sulle strade: per andare da $\psi$ a $\phi$ si passa per tutti gli stati intermedi $n$, con le ampiezze moltiplicate lungo ogni strada e sommate fra strade diverse.</p>
<h3>Cambio di base</h3>
<p>Se $\{\ket{n'}\}$ è un'altra base, $\braket{n'|\psi}=\sum_n\braket{n'|n}\braket{n|\psi}$. La matrice $U_{n'n}=\braket{n'|n}$ è <b>unitaria</b>:</p>$$(UU^\dagger)_{n'm'}=\sum_n\braket{n'|n}\braket{n|m'}=\braket{n'|m'}=\delta_{n'm'}$$
<p>Per la rotazione di un angolo $\beta$ nella figura</p>$$U=\begin{pmatrix}\cos\beta&\sin\beta\\-\sin\beta&\cos\beta\end{pmatrix}$$
<div class="uni"><h3>Le probabilità sommano a uno in ogni base</h3><p>$\sum_{n'}|\braket{n'|\psi}|^2=\sum_{n'}\braket{\psi|n'}\braket{n'|\psi}=\braket{\psi|\psi}=1$. Una riga, grazie alla completezza.</p></div>
<div class="uni"><h3>Basi mutuamente imparziali</h3><p>Due basi in dimensione $d$ sono mutuamente imparziali se $|\braket{n'|n}|^2=1/d$ per ogni coppia: conoscere con certezza la risposta in una rende completamente casuale quella nell'altra. Per un qubit ce ne sono tre: $\{\rightarrow,\uparrow\}$, $\{\nearrow,\nwarrow\}$, $\{R,L\}$. Su questo si basa la crittografia quantistica BB84: chi intercetta nella base sbagliata lascia errori.</p></div>
<div class="conto"><h3>Conto svolto</h3><p>$\ket\psi$ a 35°, base ruotata di 25°. Componenti: $\cos10°=0{,}985$ e $\sin10°=0{,}174$. Quadrati: $0{,}970+0{,}030=1$.</p></div>`,
['Giri la base e lasci fermo lo stato. Che cosa non cambia mai?',['La prima componente','La somma dei due quadrati','Il risultato più probabile'],1,'Fa sempre 1: è la probabilità che esca un risultato qualsiasi.',{p:35,b:25}]);

L('lingua','continuo','fourier','Dove sei e quanto corri','Con infinite direzioni si può chiedere «dove sei?». La risposta è la funzione d\'onda.',
R$`<p>Una particella su una strada. La domanda «dove sei?» ha una risposta possibile per ogni punto. Quindi lo stato ha un'{{ampiezza}} per ogni punto: una freccia qui, una freccia là. Tutte insieme formano la {{onda|funzione d'onda}} $\psi(x)$.</p>
<p>Nella figura l'<b>altezza</b> è la lunghezza della freccia, il <b>colore</b> la sua direzione, cioè la {{fase}}. Dove è alta, la particella si trova facilmente.</p>
<h3>L'altra domanda</h3>
<p>Si può chiedere invece «quanto corri?», cioè qual è la {{impulso|quantità di moto}}. È un'altra {{base}}, e lo <b>stesso</b> stato diventa un'altra curva, quella di sotto. Non sono due cose: è una sola freccia, vista da due lati.</p>
<h3>Dove si nasconde la velocità?</h3>
<p>Trascina la curva di sotto verso destra: la particella corre di più. Guarda sopra: la forma <b>non cambia</b>. Cambiano i colori, che girano più in fretta. Ricordi de Broglie? Onda corta, grande quantità di moto. I colori fitti sono un'onda corta.</p>
<h3>Una forbice</h3>
<p>Ora stringi la curva di sopra. Quella di sotto si <b>allarga</b>. Per fare un picco stretto servono tante onde diverse sommate, come hai visto con le componenti. Tante onde vuol dire tante velocità possibili. Sapere bene il «dove» costa il «quanto». Fra poco ne faremo una legge.</p>`,
R$`<p>Se una grandezza ha valori continui, la somma sulla base diventa un integrale:</p>$$\ket\psi=\int dx\,\ket x\braket{x|\psi},\qquad\psi(x)\equiv\braket{x|\psi},\qquad\int dx\,\ket x\bra x=\mathbf 1$$
<p>La <b>funzione d'onda</b> non è lo stato: è la sua lista di componenti nella base della posizione. $|\psi(x)|^2dx$ è la probabilità di trovare la particella fra $x$ e $x+dx$.</p>
<h3>La delta di Dirac</h3>
<p>Perché l'identità sia coerente deve valere $\psi(x)=\int dx'\braket{x|x'}\psi(x')$, cioè $\braket{x|x'}=\delta(x-x')$: una «funzione» nulla ovunque tranne in zero, con integrale 1. I ket $\ket x$ hanno norma infinita e non stanno nello spazio di Hilbert.</p>
<div class="uni"><h3>Come si rende rigoroso</h3><p>$\delta$ è una distribuzione: una regola lineare $\varphi\mapsto\varphi(0)$ su funzioni regolari. Si lavora con una terna $\Phi\subset\mathcal H\subset\Phi^\times$, lo <b>spazio di Hilbert equipaggiato</b>: $\Phi$ contiene funzioni molto regolari, $\Phi^\times$ i funzionali su di esse, dove abitano $\ket x$ e $\ket p$. L'alternativa di von Neumann evita del tutto gli autovettori e usa misure a valori di proiettori: $P(a\lt x\lt b)=\int_a^b\ket x\bra x\,dx$ è un proiettore ordinario.</p></div>
<h3>La base dell'impulso</h3>
<p>Per de Broglie, uno stato con impulso $p$ è un'onda piana:</p>$$\braket{x|p}=\frac{1}{\sqrt{2\pi\hbar}}\,e^{ipx/\hbar}$$
<p>Inserendo l'identità si passa da una base all'altra. È la trasformata di Fourier:</p>$$\tilde\psi(p)=\braket{p|\psi}=\int dx\,\braket{p|x}\braket{x|\psi}=\frac1{\sqrt{2\pi\hbar}}\int dx\,e^{-ipx/\hbar}\,\psi(x)$$
<div class="uni"><h3>La gaussiana, per esteso</h3><p>$\psi(x)=(2\pi\sigma^2)^{-1/4}e^{-x^2/4\sigma^2}e^{ip_0x/\hbar}$. Completando il quadrato nell'esponente, $-\dfrac{x^2}{4\sigma^2}-\dfrac{iqx}\hbar=-\dfrac1{4\sigma^2}\left(x+\dfrac{2i\sigma^2q}{\hbar}\right)^2-\dfrac{\sigma^2q^2}{\hbar^2}$ con $q=p-p_0$, si ottiene ancora una gaussiana centrata in $p_0$, di larghezza $\sigma_p=\dfrac{\hbar}{2\sigma}$. Il prodotto $\sigma\sigma_p=\hbar/2$ non dipende da $\sigma$.</p></div>
<h3>L'operatore impulso</h3>
<p>Nella base dell'impulso, $\hat p$ moltiplica per $p$. Trasformando all'indietro, il fattore $p$ davanti a $e^{ipx/\hbar}$ si ottiene derivando:</p>$$\bra x\hat p\ket\psi=-i\hbar\,\frac{d}{dx}\psi(x)$$
<p>La pendenza della fase è l'impulso. Per questo nella figura i colori girano più in fretta quando $p$ cresce.</p>
<div class="conto"><h3>Conto svolto</h3><p>Un elettrone confinato in un atomo, $\sigma=0{,}05$ nm. $\sigma_p=\hbar/2\sigma=1{,}05\cdot10^{-24}$ kg·m/s, cioè $\sigma_v=1{,}2\cdot10^6$ m/s. Energia tipica $\sigma_p^2/2m\approx3{,}8$ eV per direzione: proprio la scala delle energie atomiche.</p></div>`,
['Sposti verso destra la curva della quantità di moto. Che cosa cambia in quella della posizione?',['Si sposta anche lei','Si stringe','Solo i colori: girano più in fretta'],2,'La forma resta uguale. La velocità sta nella fase, cioè nel ritmo dei colori.',{x0:0,p0:5,s:.8}]);
