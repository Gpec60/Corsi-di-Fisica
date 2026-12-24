// Lezioni della parte 4: misurare
'use strict';
L('misura','operatori','operatore','Le macchine che agiscono sugli stati','Abbiamo stati e basi. Ora servono le grandezze da misurare: energia, posizione, spin.',
R$`<p>Uno stato è una freccia. Una grandezza che si può misurare, come l'{{energia}}, è una <b>macchina</b>: prende una freccia e ne restituisce un'altra. Si chiama {{operatore}}, e quando le direzioni sono poche si scrive come una tabella di numeri, una {{matrice}}.</p>
<h3>Come lavora una tabella</h3>
<p>Prendi la riga di sopra, moltiplicala per la colonna, somma: è il primo numero nuovo. Riga di sotto: il secondo.</p>$$\begin{pmatrix}2&1\\1&0\end{pmatrix}\begin{pmatrix}3\\4\end{pmatrix}=\begin{pmatrix}2\cdot3+1\cdot4\\1\cdot3+0\cdot4\end{pmatrix}=\begin{pmatrix}10\\3\end{pmatrix}$$
<h3>Le direzioni speciali</h3>
<p>Quasi sempre la macchina <b>gira</b> la freccia. Ma ci sono direzioni in cui non la gira: la allunga e basta. Una freccia così si chiama {{autov|autovettore}}, e il numero che dice di quanto si allunga è l'<b>autovalore</b>.</p>
<p>Trascina la freccia dorata nella figura finché quella arancio le sta sopra. Le direzioni che trovi sono due, sempre ad angolo retto.</p>
<h3>Perché ci interessano</h3>
<p>Perché la natura funziona così:</p>
<ul><li>gli <b>autovalori</b> sono i soli risultati che una misura può dare;</li><li>gli <b>autovettori</b> sono gli stati in cui quel risultato è sicuro.</li></ul>
<p>I pioli di Bohr sono autovalori dell'operatore energia. Ecco da dove vengono i {{livello|livelli}}: dalla stessa matematica di una freccia che non gira.</p>`,
R$`<p>A ogni grandezza osservabile corrisponde un operatore lineare $\hat A$ su $\mathcal H$. I suoi elementi di matrice in una base sono $A_{mn}=\bra m\hat A\ket n$, e</p>$$\hat A=\sum_{mn}\ket m A_{mn}\bra n$$
<h3>L'aggiunto</h3>
<p>L'operatore $\hat A^\dagger$ è definito da $\bra\phi\hat A^\dagger\ket\psi=\bra\psi\hat A\ket\phi^*$. In matrici: trasposta e coniugata, $(A^\dagger)_{mn}=A_{nm}^*$. Il bra corrispondente a $\hat A\ket\psi$ è $\bra\psi\hat A^\dagger$, e $(\hat A\hat B)^\dagger=\hat B^\dagger\hat A^\dagger$.</p>
<h3>Le osservabili sono autoaggiunte</h3>
<p>$\hat A=\hat A^\dagger$. In dimensione finita si dice hermitiana. Due conseguenze immediate:</p>
<div class="uni"><h3>Autovalori reali, autovettori ortogonali</h3><p>Sia $\hat A\ket a=a\ket a$. Allora $\bra a\hat A\ket a=a\braket{a|a}$. Coniugando, $a^*\braket{a|a}=\bra a\hat A^\dagger\ket a=\bra a\hat A\ket a=a\braket{a|a}$, quindi $a=a^*$. Se poi $\hat A\ket b=b\ket b$, calcoliamo $\bra b\hat A\ket a$ in due modi: agendo a destra $a\braket{b|a}$, agendo a sinistra $b\braket{b|a}$. Dunque $(a-b)\braket{b|a}=0$: per $a\ne b$ sono ortogonali.</p></div>
<h3>Teorema spettrale</h3>
<p>Un operatore autoaggiunto ha una base ortonormale di autovettori (in dimensione finita), e si scrive</p>$$\hat A=\sum_na_n\ket{a_n}\bra{a_n}$$
<p>Nella propria base è diagonale. Da qui si definisce qualunque funzione: $f(\hat A)=\sum_nf(a_n)\ket{a_n}\bra{a_n}$.</p>
<div class="uni"><h3>In dimensione infinita: hermitiano non basta</h3><p>Operatori come $\hat p=-i\hbar\,d/dx$ non sono limitati e non sono definiti su tutto $\mathcal H$ (Hellinger-Toeplitz: un operatore simmetrico definito ovunque è limitato). Occorre che $\hat A$ e $\hat A^\dagger$ abbiano anche lo stesso <b>dominio</b>. Esempio: su $[0,1]$ con $\psi(0)=\psi(1)=0$ l'operatore $-i\,d/dx$ è simmetrico ma non autoaggiunto, e non ha autovettori. Con $\psi(1)=e^{i\alpha}\psi(0)$ lo diventa, e ogni $\alpha$ dà uno spettro diverso: fisica diversa. Il teorema spettrale vale nella forma $\hat A=\int a\,dP(a)$, che comprende spettro discreto e continuo.</p></div>
<div class="conto"><h3>Conto svolto: autovalori 2×2</h3><p>$A=\begin{pmatrix}1{,}5&0{,}6\\0{,}6&0{,}5\end{pmatrix}$. Traccia 2, determinante $0{,}75-0{,}36=0{,}39$. Equazione $\lambda^2-2\lambda+0{,}39=0$: $\lambda=1\pm\sqrt{0{,}61}$, cioè $1{,}781$ e $0{,}219$. Controllo: somma 2, prodotto 0,39.</p></div>`,
['Metti la freccia dorata su una delle linee tratteggiate. Che cosa fa l\'operatore?',['La gira di 90°','La allunga o accorcia senza girarla','Niente, mai'],1,'È un autovettore. Se l\'autovalore è negativo la rovescia, ma resta sulla stessa retta.',{a:1.5,b:.6,d:.5,p:25}]);

L('misura','regola','misura','Che cosa succede quando si guarda','Gli autovalori sono i risultati possibili. Quale esce, e che cosa resta dopo?',
R$`<p>Uno stato con quattro risultati possibili. Prima di misurare è una {{sovra|sovrapposizione}}: un po' di tutti e quattro. Poi misuri.</p>
<h3>Tre regole</h3>
<ol><li><b>Esce un solo risultato</b>, uno degli autovalori. Mai un valore in mezzo.</li><li><b>È a caso</b>, ma con {{proba|probabilità}} precise: l'{{ampiezza}} al quadrato. È la {{born}}.</li><li><b>Lo stato cambia</b>: dopo la misura è quello del risultato uscito. Se rimisuri subito, esce di nuovo lo stesso numero.</li></ol>
<p>Prova nella figura: «Misura una volta», poi «Rimisura lo stesso». La seconda risposta è sempre uguale alla prima. Poi prepara cinquecento sistemi nuovi e misurali: compaiono le probabilità.</p>
<h3>Media e incertezza</h3>
<p>La {{media}} è quella di sempre. Non è un risultato tipico: con metà 1 e metà 4 la media è 2,5, che non esce mai. L'{{delta|incertezza}} dice quanto i risultati sono sparpagliati.</p>
<div class="fis"><h3>È ignoranza nostra?</h3><p>Il lancio di un dado sembra casuale perché non conosciamo tutti i dettagli. Qui è diverso. Nella parte sull'<a href="#bell">entanglement</a> vedremo un esperimento che esclude che i risultati fossero già scritti da qualche parte, a meno di rinunciare ad altre cose molto care.</p></div>`,
R$`<p>I postulati della misura, per un'osservabile $\hat A=\sum_na_nP_n$, con $P_n$ proiettore sull'autospazio di $a_n$:</p>
<ol><li>I risultati possibili sono gli autovalori $a_n$.</li><li>Regola di Born (Max Born, 1926): $\;p(a_n)=\bra\psi P_n\ket\psi$, che senza degenerazione è $|\braket{a_n|\psi}|^2$.</li><li>Proiezione (von Neumann, Lüders): dopo il risultato $a_n$ lo stato è $\;\dfrac{P_n\ket\psi}{\sqrt{\bra\psi P_n\ket\psi}}$.</li></ol>
<h3>Valore medio e varianza</h3>
$$\langle A\rangle=\sum_na_n\,p(a_n)=\bra\psi\hat A\ket\psi,\qquad(\Delta A)^2=\langle A^2\rangle-\langle A\rangle^2$$
<div class="uni"><h3>ΔA = 0 se e solo se ψ è un autovettore</h3><p>$(\Delta A)^2=\left\|(\hat A-\langle A\rangle)\ket\psi\right\|^2$, che è zero solo se $\hat A\ket\psi=\langle A\rangle\ket\psi$. Un risultato certo richiede un autovettore: non c'è altra possibilità.</p></div>
<h3>Che cosa è una misura</h3>
<p>Il terzo postulato sembra di un'altra natura rispetto al resto: è casuale e irreversibile, mentre l'evoluzione degli stati, che vedremo, è deterministica e reversibile. È il <b>problema della misura</b>.</p>
<div class="uni"><h3>Il modello di von Neumann</h3><p>Accoppiamo il sistema a un apparato con ago in $\ket{0}$. L'interazione produce $\sum_nc_n\ket{a_n}\ket0\to\sum_nc_n\ket{a_n}\ket{n}$: ago e sistema sono intrecciati, ma niente è collassato. L'ambiente poi rende gli stati dell'ago distinguibili in modo irreversibile (<a href="#decoerenza">decoerenza</a>), e l'interferenza fra i vari $n$ diventa inosservabile. Questo spiega perché non vediamo aghi in due posti, e quale base viene scelta. <b>Non</b> spiega perché esca proprio quel risultato.</p></div>
<div class="fis"><h3>Che cosa è stabilito e che cosa no</h3><p>Le tre regole sono verificate con enorme precisione. Sul loro significato non c'è accordo: la lettura di Copenaghen, i molti mondi di Everett, l'onda pilota di de Broglie-Bohm danno le stesse previsioni. I modelli di collasso spontaneo ne danno di leggermente diverse, e si stanno cercando.</p></div>
<div class="conto"><h3>Conto svolto</h3><p>$\ket\psi=\tfrac1{\sqrt2}(\ket1+\ket4)$, con risultati 1 e 4. $\langle A\rangle=2{,}5$, $\langle A^2\rangle=\tfrac12(1+16)=8{,}5$, $\Delta A=\sqrt{8{,}5-6{,}25}=1{,}5$.</p></div>`,
['Misuri un sistema e guardi che numero esce. Lo rimisuri subito, senza prepararne uno nuovo. Che cosa esce?',['Lo stesso numero, sempre','Un valore a caso','Il valore medio'],0,'Dopo la prima misura lo stato è quello del risultato uscito, che è un autovettore. L\'incertezza è zero.',{cmd:'r'}]);

L('misura','commutare','ordine','L\'ordine conta','Misurare cambia lo stato. Allora fare due misure in ordine diverso può dare risultati diversi.',
R$`<p>Metti le calze e poi le scarpe. Ora prima le scarpe e poi le calze. Non è la stessa cosa. Con i numeri invece 3 × 5 e 5 × 3 sono uguali. Gli {{operatore|operatori}} somigliano alle calze più che ai numeri.</p>
<p>Nella figura due filtri lasciano passare solo la parte della freccia che sta lungo la loro retta. Prima A e poi B: la freccia finisce in un punto. Prima B e poi A: in un altro. <b>Punto d'arrivo diverso, probabilità diversa.</b></p>
<h3>Quando l'ordine non conta</h3>
<p>Se due operazioni danno lo stesso risultato in qualunque ordine, si dice che {{comm|commutano}}. Allora si possono misurare tutte e due senza disturbarsi, e conoscere <b>insieme</b> i due valori.</p>
<p>Se non commutano, no. Misurare la seconda rovina quello che sapevi della prima. Non è colpa di strumenti rozzi: è che <b>non esiste</b> uno stato in cui le due risposte siano tutte e due certe, a parte casi speciali.</p>
<h3>L'esempio più importante</h3>
<p>«Dove sei?» e «quanto corri?» non commutano. La differenza fra i due ordini è piccolissima, circa {{h|h}} diviso 6,28, ma non è zero. Da questo numeretto viene quasi tutta la stranezza del mondo quantistico.</p>`,
R$`<p>Il <b>commutatore</b> di due operatori è</p>$$[\hat A,\hat B]=\hat A\hat B-\hat B\hat A$$
<p>Nella figura $\hat A=\ket a\bra a$ e $\hat B=\ket b\bra b$ sono proiettori, e $\hat B\hat A\ket\psi=\ket b\braket{b|a}\braket{a|\psi}$. Le due catene differiscono: la prima finisce su $\ket b$, la seconda su $\ket a$. Commutano solo se $\braket{a|b}=0$ o se le due rette coincidono.</p>
<h3>Osservabili compatibili</h3>
<p>Due osservabili hanno una base comune di autovettori <b>se e solo se</b> commutano.</p>
<div class="uni"><h3>Dimostrazione</h3><p>Se la base comune esiste, $\hat A$ e $\hat B$ sono entrambe diagonali e le matrici diagonali commutano. Viceversa, sia $[\hat A,\hat B]=0$ e $\hat A\ket a=a\ket a$. Allora $\hat A(\hat B\ket a)=\hat B\hat A\ket a=a(\hat B\ket a)$: $\hat B$ non porta fuori dall'autospazio di $a$. Dentro ciascun autospazio $\hat B$ è ancora autoaggiunto, quindi si può diagonalizzare lì, e il risultato è una base comune.</p></div>
<p>Un insieme massimale di osservabili che commutano (I.C.O.C.) etichetta gli stati senza ambiguità: per l'<a href="#idrogeno">atomo di idrogeno</a> saranno $\hat H$, $\hat L^2$, $\hat L_z$ e lo spin.</p>
<h3>Il commutatore canonico</h3>
$$[\hat x,\hat p]=i\hbar$$
<div class="uni"><h3>Verifica diretta</h3><p>Su una funzione $\psi(x)$: $\hat x\hat p\psi=-i\hbar\,x\psi'$, mentre $\hat p\hat x\psi=-i\hbar(x\psi)'=-i\hbar\psi-i\hbar x\psi'$. La differenza è $i\hbar\psi$, per ogni $\psi$.</p></div>
<div class="uni"><h3>Perché x e p non possono essere matrici finite</h3><p>In dimensione finita $\mathrm{Tr}(\hat x\hat p)=\mathrm{Tr}(\hat p\hat x)$, quindi la traccia del commutatore è zero. Ma $\mathrm{Tr}(i\hbar\mathbf 1)=i\hbar d\ne0$. Lo spazio deve avere dimensione infinita. Il teorema di <b>Stone-von Neumann</b> aggiunge che, nella forma esponenziale, la rappresentazione irriducibile è unica a meno di equivalenza unitaria.</p></div>
<div class="fis"><h3>Il ponte con la meccanica classica</h3><p>Nella meccanica di Hamilton le parentesi di Poisson valgono $\{x,p\}=1$. La regola di Dirac è $\{\cdot,\cdot\}\to\frac1{i\hbar}[\cdot,\cdot]$. La struttura è la stessa, e $\hbar$ misura quanto il mondo si discosta dal commutare.</p></div>
<div class="conto"><h3>Conto svolto</h3><p>Rette a 20° e 65°, stato a 100°. Prima A: $\cos^280°=0{,}0302$, poi B: $\cos^245°=0{,}5$, totale 1,5%. Prima B: $\cos^235°=0{,}671$, poi A: $0{,}5$, totale 33,6%.</p></div>`,
['Con le rette a 20° e 65°, le due strade finiscono nello stesso punto?',['Sì, l\'ordine non conta','No, finiscono su rette diverse','Dipende dallo stato di partenza'],1,'L\'ultima operazione decide su quale retta si finisce: B se è l\'ultima, A nell\'altro caso.',{k:'2',a:20,b:65,p:100}]);

L('misura','spin','sg','Lo spin','L\'esempio più puro di grandezze che non commutano sta dentro ogni elettrone.',
R$`<p>Nel 1922 Otto Stern e Walther Gerlach fanno passare atomi d'argento fra due magneti di forma speciale. Ogni atomo è una piccola calamita. Se la calamita potesse puntare ovunque, sullo schermo si vedrebbe una striscia continua. Invece compaiono <b>due macchie</b>: su e giù. Nient'altro.</p>
<p>Questa proprietà è lo {{spin}}. Il nome vuol dire «trottola», ma l'elettrone non è una pallina che gira: è una rotazione che non si può fermare né accelerare. Esiste e basta, come la carica.</p>
<h3>Tre magneti in fila</h3>
<ol><li>Il primo separa su e giù. Tieni solo i «su».</li><li>Un secondo uguale conferma: tutti «su». Bene.</li><li>Ora, fra i due, infila un magnete <b>girato di 90°</b> e tieni una delle sue uscite. Il terzo, uguale al primo, trova <b>metà su e metà giù</b>.</li></ol>
<p>Ma erano tutti «su»! La domanda in mezzo, «destra o sinistra?», ha cancellato la prima risposta. Sono i tre filtri della luce, in un altro vestito.</p>
<h3>Una differenza curiosa</h3>
<p>Con la luce, stati opposti sono a 90° (orizzontale e verticale). Con lo spin sono a <b>180°</b> (su e giù). Per lo spin entra sempre <b>metà</b> dell'angolo. Sembra un dettaglio. È invece la porta di una storia bellissima, che arriva con i gruppi.</p>`,
R$`<p>Il fascio si divide in due: la componente dello spin lungo l'asse del magnete vale solo $\pm\hbar/2$. (Nel 1922 l'esperimento fu letto come prova delle orbite di Bohr. Lo spin fu proposto da Uhlenbeck e Goudsmit nel 1925.) Lo spazio degli stati è $\mathbb C^2$ e gli operatori sono $\hat S_i=\tfrac\hbar2\sigma_i$, con le <b>matrici di Pauli</b></p>
$$\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\qquad\sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$$
<h3>L'algebra</h3>
$$\sigma_i\sigma_j=\delta_{ij}\mathbf 1+i\,\varepsilon_{ijk}\sigma_k\quad\Longrightarrow\quad[\hat S_i,\hat S_j]=i\hbar\,\varepsilon_{ijk}\hat S_k$$
<p>dove $\varepsilon_{ijk}$ è il simbolo di Levi-Civita, lo stesso del corso di relatività. Le tre componenti non commutano: al massimo una può avere un valore certo.</p>
<div class="uni"><h3>Da dove vengono queste matrici</h3><p>Fissiamo $\sigma_z$ diagonale con autovalori $\pm1$. Per simmetria, in uno stato $\ket\uparrow$ una misura lungo $x$ dà $\pm1$ con probabilità uguali: gli autovettori di $\sigma_x$ hanno la forma $\tfrac1{\sqrt2}(\ket\uparrow\pm\ket\downarrow)$, scegliendo la fase di $\ket\downarrow$. Lungo $y$ le componenti devono ancora avere modulo $\tfrac1{\sqrt2}$, e il prodotto scalare con gli autovettori di $\sigma_x$ deve avere modulo quadro $\tfrac12$: questo obbliga a una fase relativa $\pm i$. I numeri complessi non sono un lusso: tre direzioni equivalenti non ci starebbero in $\mathbb R^2$.</p></div>
<h3>Una direzione qualunque</h3>
<p>Lungo $\hat n=(\sin\theta,0,\cos\theta)$ l'operatore è $\hat n\cdot\vec\sigma=\begin{pmatrix}\cos\theta&\sin\theta\\\sin\theta&-\cos\theta\end{pmatrix}$ con autovettore $+1$</p>$$\ket{\uparrow_\theta}=\cos\tfrac\theta2\ket\uparrow+\sin\tfrac\theta2\ket\downarrow$$
<p>Quindi, dopo «su» lungo $\theta$, il terzo magnete trova giù con probabilità $\sin^2(\theta/2)$.</p>
<div class="uni"><h3>E se non blocco niente?</h3><p>Se il magnete in mezzo separa i due fasci e poi li ricombina senza registrare da dove passa l'atomo, lo stato torna $\ket\uparrow$ e l'ultimo magnete trova tutti su. Non è il magnete a disturbare: è l'<b>informazione</b> lasciata. Lo stesso della doppia fenditura.</p></div>
<div class="conto"><h3>Conto svolto</h3><p>Prendi $\theta=90°$. Dopo il primo «su», il secondo lascia passare il 50%, il terzo divide a metà: 25% su e 25% giù degli atomi usciti dal primo. Senza il secondo sarebbero 100% e 0%.</p></div>`,
['Con il magnete in mezzo a 90°, che cosa trova l\'ultimo, uguale al primo?',['Tutti su, come prima','Metà su e metà giù','Tutti giù'],1,'La misura in mezzo ha preparato uno stato nuovo, che lungo z è metà e metà. La prima risposta non vale più.',{m:'1',t:90}]);

L('misura','bloch','bloch','La sfera di Bloch','Tutti gli stati di uno spin, dal primo all\'ultimo, stanno sulla superficie di una palla.',
R$`<p>Uno {{spin}} ha due stati di base, che chiamiamo $\ket0$ (su) e $\ket1$ (giù). Un sistema così si dice {{qubit}}. In mezzo ci sono tutte le {{sovra|sovrapposizioni}}. Quante? Tante quanti i punti di una sfera.</p>
<h3>Come si legge</h3>
<ul><li><b>Polo nord</b>: $\ket0$, su. <b>Polo sud</b>: $\ket1$, giù.</li><li><b>Latitudine</b>: quanto c'è dell'uno e dell'altro. All'equatore, metà e metà.</li><li><b>Longitudine</b>: la {{fase}} fra i due. È il colore delle altre figure.</li></ul>
<p>Sull'equatore, misurando su/giù, tutti gli stati sembrano uguali: 50 e 50. Ma se misuri «avanti/dietro», il punto davanti risponde sempre avanti e quello dietro sempre dietro. La fase, che sembrava nascosta, <b>conta</b>.</p>
<h3>Girare la sfera</h3>
<p>Ogni operazione che si può fare su un qubit senza guardarlo è una <b>rotazione della sfera</b>. X è un mezzo giro attorno all'asse avanti-dietro: scambia su e giù. Z è un mezzo giro attorno all'asse verticale: cambia solo la fase. I computer quantistici fanno questo, rotazione dopo rotazione.</p>
<p>Attento a una cosa: sulla sfera su e giù sono <b>opposti</b>, a 180°. Come stati però sono {{orto|ortogonali}}, a 90°. È di nuovo il «metà angolo».</p>`,
R$`<p>A meno della fase globale, ogni stato normalizzato di $\mathbb C^2$ si scrive</p>$$\ket\psi=\cos\frac\theta2\ket0+e^{i\varphi}\sin\frac\theta2\ket1$$
<p>con $0\le\theta\le\pi$, $0\le\varphi\lt2\pi$: sono le coordinate di un punto su una sfera. Il punto è il vettore dei valori medi delle matrici di Pauli:</p>$$\vec r=\bra\psi\vec\sigma\ket\psi=(\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ \cos\theta)$$
<div class="uni"><h3>Verifica di una componente</h3><p>$\langle\sigma_x\rangle=\begin{pmatrix}c&e^{-i\varphi}s\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}c\\e^{i\varphi}s\end{pmatrix}=cs(e^{i\varphi}+e^{-i\varphi})=2cs\cos\varphi=\sin\theta\cos\varphi$, con $c=\cos\frac\theta2$ e $s=\sin\frac\theta2$.</p></div>
<h3>Le probabilità sono proiezioni</h3>
<p>La probabilità di trovare $+1$ lungo $\hat n$ è $\;p=\tfrac12(1+\vec r\cdot\hat n)$. Per due stati qualunque</p>$$|\braket{\phi|\psi}|^2=\frac{1+\vec r_\phi\cdot\vec r_\psi}{2}=\cos^2\frac{\gamma}2$$<p>con $\gamma$ angolo fra i due punti. Stati ortogonali: punti antipodali.</p>
<h3>Le operazioni sono rotazioni</h3>
<p>Ogni matrice unitaria $2\times2$, a meno di una fase, è</p>$$U_{\hat n}(\alpha)=e^{-i\alpha\,\hat n\cdot\vec\sigma/2}=\cos\frac\alpha2\,\mathbf 1-i\sin\frac\alpha2\;\hat n\cdot\vec\sigma$$<p>e ruota $\vec r$ di $\alpha$ attorno a $\hat n$. $X,Y,Z$ sono mezzi giri. Hadamard, $H=\tfrac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, è un mezzo giro attorno alla bisettrice fra $x$ e $z$.</p>
<div class="uni"><h3>L'esponenziale si somma in chiuso</h3><p>Poiché $(\hat n\cdot\vec\sigma)^2=\mathbf 1$, nella serie di $e^{-i\alpha\hat n\cdot\vec\sigma/2}$ i termini pari danno $\cos\frac\alpha2\,\mathbf 1$ e i dispari $-i\sin\frac\alpha2\,\hat n\cdot\vec\sigma$. È la formula di Eulero con $\hat n\cdot\vec\sigma$ al posto di 1.</p></div>
<div class="fis"><h3>Che cos'è la sfera, matematicamente</h3><p>L'insieme dei raggi di $\mathbb C^2$ è la retta proiettiva complessa $\mathbb{CP}^1\cong S^2$. Gli stati normalizzati formano $S^3$, e dimenticare la fase è la <b>fibrazione di Hopf</b> $S^3\to S^2$, con fibra un cerchio. La stessa sfera descrive la polarizzazione della luce: lì si chiama sfera di Poincaré.</p></div>
<div class="conto"><h3>Conto svolto</h3><p>$\ket\psi=\tfrac1{\sqrt2}(\ket0+i\ket1)$: $\theta=90°$, $\varphi=90°$, $\vec r=(0,1,0)$. Lungo $z$ e lungo $x$ è 50 e 50, lungo $y$ risponde sempre $+1$.</p></div>`,
['Sull\'equatore giri la longitudine φ da 0° a 180°. Che cosa cambia nella probabilità di «su» lungo z?',['Passa da 0 a 100%','Resta 50%','Si annulla'],1,'Lungo z la fase non si vede. Lungo x invece la probabilità passa da 100% a 0%.',{k:'s',th:90,ph:180}]);

L('misura','indeterminazione','indet','Il principio di indeterminazione','Due domande che non commutano non possono avere tutte e due una risposta certa. Di quanto?',
R$`<p>«Dove sei?» e «quanto corri?» non {{comm|commutano}}. Quindi non possono essere tutte e due precise. Werner Heisenberg nel 1927 trovò il prezzo esatto:</p>$$\Delta x\cdot\Delta p\ \ge\ \frac\hbar2$$
<p>$\Delta x$ è l'{{delta|incertezza}} sulla posizione, $\Delta p$ quella sulla {{impulso|quantità di moto}}, {{hbar|ħ}} una costante minuscola. Il prodotto non può scendere sotto quel numero. Se stringi una, l'altra si allarga.</p>
<h3>Che cosa NON vuol dire</h3>
<p>Spesso si racconta che guardando l'elettrone lo si urta e lo si disturba. È vero, ma non è questo il punto. Il principio parla dello <b>stato</b>, prima che qualcuno guardi: non esiste nessuno stato con posizione e velocità tutte e due precise. È come chiedere la nota esatta di uno schiocco di dita: uno schiocco è troppo breve per averne una.</p>
<h3>Prova a barare</h3>
<p>Nella figura cambia la forma della curva, allargala, stringila. Il prodotto scritto sotto non scende mai sotto ½. La curva a campana, la <b>gaussiana</b>, è l'unica che arriva esattamente al minimo.</p>
<h3>A che cosa serve</h3>
<p>Risponde a una domanda lasciata aperta: perché l'elettrone non cade sul nucleo? Cadere vorrebbe dire stare in un posto piccolissimo, quindi correre velocissimo, quindi avere moltissima {{energia}}. Non conviene. Si ferma alla distanza in cui il conto è in pari: la grandezza degli atomi, e la tua, dipende da questo.</p>
<div class="conto"><h3>Prova con i numeri</h3><p>Una biglia di un grammo localizzata entro un millesimo di millimetro: l'incertezza sulla velocità è di circa 0,00…05 metri al secondo, con venticinque zeri. Per le biglie il principio c'è, ma non si nota.</p></div>`,
R$`<p>Per due osservabili qualunque e qualunque stato vale la disuguaglianza di <b>Robertson</b> (1929):</p>$$\Delta A\,\Delta B\ \ge\ \frac12\left|\bra\psi[\hat A,\hat B]\ket\psi\right|$$
<div class="uni"><h3>Dimostrazione completa</h3><p>Poniamo $\ket f=(\hat A-\langle A\rangle)\ket\psi$ e $\ket g=(\hat B-\langle B\rangle)\ket\psi$. Allora $(\Delta A)^2=\braket{f|f}$ e $(\Delta B)^2=\braket{g|g}$. Per Cauchy-Schwarz</p>$$(\Delta A)^2(\Delta B)^2\ge|\braket{f|g}|^2\ge\left(\mathrm{Im}\braket{f|g}\right)^2=\left(\frac{\braket{f|g}-\braket{g|f}}{2i}\right)^2$$<p>Ora $\braket{f|g}=\langle AB\rangle-\langle A\rangle\langle B\rangle$ e $\braket{g|f}=\langle BA\rangle-\langle A\rangle\langle B\rangle$. La differenza è $\langle[A,B]\rangle$. Prendendo la radice si ha il risultato.</p></div>
<p>Con $[\hat x,\hat p]=i\hbar$ il secondo membro non dipende dallo stato:</p>$$\Delta x\,\Delta p\ge\frac\hbar2$$
<div class="uni"><h3>Chi raggiunge il minimo</h3><p>Serve uguaglianza in entrambi i passaggi: $\ket g=\lambda\ket f$ (Cauchy-Schwarz) e $\mathrm{Re}\braket{f|g}=0$, quindi $\lambda=i\mu$ con $\mu$ reale. Per $x$ e $p$: $(-i\hbar\tfrac{d}{dx}-p_0)\psi=i\mu(x-x_0)\psi$, che si integra in $\psi\propto e^{ip_0x/\hbar}e^{-\mu(x-x_0)^2/2\hbar}$. Solo la gaussiana, con $\mu\gt0$ per la normalizzazione. La quarta forma della figura ha una fase quadratica: $\mathrm{Re}\braket{f|g}\ne0$ e il prodotto è più grande a parità di forma.</p></div>
<h3>La stima della materia</h3>
<p>Un elettrone confinato entro $r$ ha $p\sim\hbar/r$. L'energia è $E(r)\approx\dfrac{\hbar^2}{2mr^2}-\dfrac{e^2}{4\pi\varepsilon_0r}$. Annullando la derivata: $r=\dfrac{4\pi\varepsilon_0\hbar^2}{me^2}=a_0$ ed $E=-13{,}6$ eV. (Il valore esatto è una fortuna della stima, l'ordine di grandezza no.)</p>
<div class="uni"><h3>Energia e tempo sono un'altra cosa</h3><p>$\Delta E\,\Delta t\ge\hbar/2$ non segue da Robertson, perché il tempo non è un operatore. Se $\hat H$ è limitato dal basso non può esistere un $\hat T$ autoaggiunto con $[\hat T,\hat H]=i\hbar$ (Pauli). Il significato corretto, di Mandelstam e Tamm: $\Delta t=\Delta A/|d\langle A\rangle/dt|$ è il tempo che impiega un'osservabile a cambiare in modo apprezzabile. Uno stato con energia precisa non cambia mai.</p></div>
<div class="uni"><h3>Preparazione e disturbo</h3><p>Robertson riguarda le statistiche di misure separate su copie dello stesso stato. Il microscopio di Heisenberg riguarda invece il disturbo che una misura arreca all'altra: è un enunciato diverso, con disuguaglianze proprie (Ozawa 2003; Busch, Lahti e Werner 2013).</p></div>
<div class="conto"><h3>Conto svolto: spin</h3><p>Stato $\ket\uparrow$ lungo $z$. $\Delta S_x=\Delta S_y=\hbar/2$. Secondo membro: $\tfrac12|\langle i\hbar S_z\rangle|=\tfrac12\hbar\cdot\tfrac\hbar2=\hbar^2/4$. Prodotto: $\hbar^2/4$. Raggiunge il minimo.</p></div>`,
['Stringi la gaussiana di sopra. Che cosa fa il prodotto delle due incertezze?',['Scende','Sale','Resta ½'],2,'Una larghezza si dimezza, l\'altra raddoppia. Per la gaussiana il prodotto è sempre il minimo.',{f:'g',s:.3}]);
