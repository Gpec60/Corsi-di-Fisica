// Lezioni della parte 6: simmetrie e gruppi
'use strict';
L('simmetrie','wigner','wignert','Che cos\'è una simmetria','L\'atomo di idrogeno ha livelli uguali per orientazioni diverse. Dietro c\'è una simmetria, e in fisica quantistica vuol dire una cosa precisa.',
R$`<p>Se giri un quadrato di 90° sembra lo stesso. Quella è una {{simmetria}}: fai qualcosa, e chi guarda dopo non se ne accorge.</p>
<p>Nel mondo quantistico «non accorgersene» vuol dire: <b>nessuna {{proba}} cambia</b>. E le probabilità vengono dai prodotti scalari fra gli stati, cioè da quanto due frecce puntano nella stessa direzione.</p>
<h3>Che cosa si può fare alle frecce</h3>
<ul><li><b>Girarle tutte insieme</b>: gli angoli fra loro restano uguali. Va bene.</li><li><b>Rifletterle tutte in uno specchio</b>: anche.</li><li><b>Stirare il foglio</b>: gli angoli cambiano. Le probabilità cambiano. Non è una simmetria.</li></ul>
<p>Eugene Wigner nel 1931 dimostrò che non c'è altro. Ogni simmetria della fisica quantistica è una «rotazione» dello spazio degli stati (si dice {{unitario|unitaria}}), oppure una rotazione con in più uno specchio che scambia $i$ con $-i$. Il secondo tipo serve per una sola cosa importante: far scorrere il tempo all'indietro.</p>
<p>È un risultato potente. Prima ancora di sapere di che cosa è fatto un oggetto, sappiamo che forma devono avere le sue simmetrie.</p>`,
R$`<p>Una simmetria è una corrispondenza biunivoca fra raggi (stati fisici) che conserva le probabilità di transizione: $\;|\braket{\phi'|\psi'}|^2=|\braket{\phi|\psi}|^2$ per ogni coppia.</p>
<h3>Teorema di Wigner (1931)</h3>
<p>Ogni simmetria è realizzata sui vettori da un operatore $U$, unico a meno di una fase (se $\dim\mathcal H\ge2$), che è</p>
<ul><li>lineare e <b>unitario</b>: $\braket{U\phi|U\psi}=\braket{\phi|\psi}$, oppure</li><li>antilineare e <b>antiunitario</b>: $\braket{U\phi|U\psi}=\braket{\phi|\psi}^*$, con $U(c\ket\psi)=c^*U\ket\psi$.</li></ul>
<div class="uni"><h3>L'idea della dimostrazione</h3><p>Prendiamo una base $\ket n$; le immagini $\ket{n'}$ sono ortonormali. Dello stato $\ket0+\ket n$ l'immagine ha moduli uguali su $0'$ e $n'$: scegliamo le fasi in modo che sia $\ket{0'}+\ket{n'}$. Per $\sum c_n\ket n$ con $c_0$ reale, le probabilità su $\ket{n'}$ e su $\ket{0'}+\ket{n'}$ fissano $|c_n'|=|c_n|$ e $\mathrm{Re}\,c_n'=\mathrm{Re}\,c_n$. Quindi $c_n'=c_n$ oppure $c_n^*$. Il confronto fra coppie di coefficienti mostra che la scelta è la stessa per ogni $n$ e per ogni stato.</p></div>
<h3>Continue e discrete</h3>
<p>Una trasformazione che si raggiunge con continuità dall'identità è il quadrato di un'altra, $U(\theta)=U(\theta/2)^2$. Il quadrato di un operatore antiunitario è unitario, quindi <b>le simmetrie continue sono sempre unitarie</b>. Restano antiunitarie solo quelle che invertono il tempo.</p>
<div class="uni"><h3>Perché l'inversione del tempo è antiunitaria</h3><p>$\mathcal T$ deve lasciare $\hat x$ e cambiare segno a $\hat p$. Allora $\mathcal T[\hat x,\hat p]\mathcal T^{-1}=-[\hat x,\hat p]=-i\hbar$. Ma il primo membro è $\mathcal T\,i\hbar\,\mathcal T^{-1}$: per essere $-i\hbar$, $\mathcal T$ deve coniugare $i$. Per spin ½ risulta $\mathcal T^2=-\mathbf 1$, e da qui viene la degenerazione di Kramers: con un numero dispari di elettroni e senza campo magnetico, ogni livello è almeno doppio.</p></div>
<div class="fis"><h3>Simmetria degli stati, simmetria della dinamica</h3><p>Il teorema riguarda come una simmetria agisce sugli stati. Che sia anche una simmetria delle <b>leggi</b> richiede in più che commuti con l'evoluzione: $U\hat HU^\dagger=\hat H$. È il passo della prossima tappa.</p></div>
<div class="conto"><h3>Conto svolto</h3><p>Stati a 20° e 75°: probabilità $\cos^255°=0{,}329$. Con lo stiramento $\begin{pmatrix}1{,}7&0\\0&0{,}45\end{pmatrix}$ e dopo aver rinormalizzato: $(1{,}597,\ 0{,}154)$ e $(0{,}440,\ 0{,}435)$; coseno $=\dfrac{0{,}703+0{,}067}{1{,}605\cdot0{,}619}=0{,}775$, probabilità $0{,}60$. Non è una simmetria.</p></div>`,
['Applichi lo specchio alle due frecce. Che cosa succede alla probabilità?',['Cambia segno','Resta uguale','Si dimezza'],1,'L\'angolo fra le due frecce è lo stesso, e la probabilità dipende solo da quello.',{k:'s',a:100}]);

L('simmetrie','conservazione','conserva','Ogni simmetria conserva qualcosa','Ora chiediamo che la simmetria valga anche mentre il tempo scorre. Ne esce una legge di conservazione.',
R$`<p>A scuola si impara: l'{{energia}} si conserva, la {{impulso|quantità di moto}} si conserva. Perché? Sembrano regole piovute dal cielo. Emmy Noether nel 1918 trova la ragione: <b>dietro ogni quantità che si conserva c'è una simmetria</b>.</p>
<ul><li>Le leggi sono uguali <b>qui e un metro più in là</b> → si conserva la quantità di moto.</li><li>Le leggi sono uguali <b>oggi e domani</b> → si conserva l'energia.</li><li>Le leggi sono uguali <b>in ogni direzione</b> → si conserva la rotazione (il momento angolare).</li></ul>
<h3>Guardala rompersi</h3>
<p>Nella figura scegli «Piatto»: il terreno è uguale dappertutto, e la linea della quantità di moto resta dritta. Ora «Pendio»: un metro più in là il terreno è più alto, la simmetria è rotta, e la quantità di moto cala. L'energia invece resta dritta, perché il terreno non cambia nel tempo.</p>
<h3>Perché nel mondo quantistico è quasi ovvio</h3>
<p>Un {{operatore}} può fare due mestieri. Può essere una grandezza da misurare, e può essere quello che <b>muove</b> gli stati, il {{generatore}} di uno spostamento. La quantità di moto è tutte e due le cose: è ciò che si misura, ed è ciò che sposta. Se spostare non disturba l'energia, allora l'energia non disturba la quantità di moto. È la stessa frase letta da destra a sinistra.</p>`,
R$`<h3>I generatori</h3>
<p>Per il teorema di Stone ogni gruppo di simmetrie continue a un parametro si scrive $U(s)=e^{-is\hat G/\hbar}$ con $\hat G$ autoaggiunto: il <b>generatore</b>. Una simmetria continua porta con sé un'osservabile.</p>
<div class="uni"><h3>La quantità di moto genera le traslazioni</h3><p>$\left(e^{-ia\hat p/\hbar}\psi\right)(x)=e^{-a\,d/dx}\psi(x)=\displaystyle\sum_n\frac{(-a)^n}{n!}\psi^{(n)}(x)=\psi(x-a)$: è la serie di Taylor. La funzione è spostata di $a$ verso destra. Questa si può prendere come <b>definizione</b> di quantità di moto.</p></div>
<h3>Il teorema</h3>
<p>Per un'osservabile che non dipende esplicitamente dal tempo, dall'equazione di Schrödinger e dalla sua coniugata:</p>$$\frac{d}{dt}\langle\hat G\rangle=\frac i\hbar\left\langle[\hat H,\hat G]\right\rangle$$
<p>Ora leggiamo $[\hat H,\hat G]=0$ nei due sensi:</p>$$e^{is\hat G/\hbar}\hat He^{-is\hat G/\hbar}=\hat H\iff[\hat H,\hat G]=0\iff e^{i\hat Ht/\hbar}\hat Ge^{-i\hat Ht/\hbar}=\hat G$$
<p>A sinistra: $\hat H$ è simmetrica sotto $\hat G$. A destra: $\hat G$ è conservata sotto $\hat H$. Il teorema di Noether, in meccanica quantistica, è <b>una riga</b>, e non riguarda solo la media: è l'intera distribuzione dei risultati a restare costante.</p>
<table><tr><th>Simmetria</th><th>Generatore</th><th>Si conserva</th></tr><tr><td>Spostamento nello spazio</td><td>$\hat p$</td><td>quantità di moto</td></tr><tr><td>Spostamento nel tempo</td><td>$\hat H$</td><td>energia</td></tr><tr><td>Rotazione</td><td>$\hat{\vec J}$</td><td>momento angolare</td></tr><tr><td>Fase globale</td><td>carica</td><td>carica elettrica</td></tr></table>
<div class="uni"><h3>Le simmetrie discrete</h3><p>Anche senza generatore, se $[U,\hat H]=0$ gli autovalori di $U$ si conservano. La parità ha autovalori $\pm1$ e spiega le regole di selezione. In un cristallo le traslazioni ammesse sono solo quelle di un passo $d$, con autovalori $e^{ikd}$: $k$ è definito a meno di $2\pi/d$, e gli stati hanno la forma di Bloch $\psi=e^{ikx}u(x)$ con $u$ periodica.</p></div>
<div class="fis"><h3>Il ponte con la relatività</h3><p>Nel corso di relatività le simmetrie dello spaziotempo erano i vettori di Killing, e ognuno dava una quantità conservata lungo le geodetiche. Qui i generatori sono operatori, ma il legame è lo stesso.</p></div>
<div class="conto"><h3>Conto svolto: il pendio</h3><p>$V=Fx$: $\;\dfrac{d\langle p\rangle}{dt}=\dfrac i\hbar\langle[Fx,\hat p]\rangle=\dfrac i\hbar\,F\,i\hbar=-F$. La quantità di moto scende in linea retta. È la retta che vedi nella figura.</p></div>`,
['Sul pendio, quale delle due linee resta dritta e orizzontale?',['La quantità di moto','L\'energia','Tutte e due'],1,'Il terreno cambia da un punto all\'altro ma non cambia nel tempo: si conserva solo l\'energia.',{k:'r',p0:1.6}]);

L('simmetrie','gruppi','gruppo','I gruppi','Le simmetrie si possono fare una dopo l\'altra. Questa idea ha una sua matematica.',
R$`<p>Fai una rotazione. Poi un'altra. Il risultato è ancora una rotazione. Puoi anche tornare indietro, e puoi non fare niente. Un insieme di operazioni con queste proprietà si chiama {{gruppo}}.</p>
<ul><li>Due di fila danno un'altra dello stesso insieme.</li><li>C'è quella che non fa niente.</li><li>Ognuna si può disfare.</li></ul>
<h3>Prendi un libro</h3>
<p>Davvero, prendine uno. Giralo di 90° in avanti, poi di 90° di lato. Guarda com'è messo. Rimettilo a posto e fai le due rotazioni nell'ordine <b>opposto</b>. È messo in un altro modo. Le rotazioni nello spazio {{comm|non commutano}}.</p>
<p>Nella figura vedi le due strade affiancate.</p>
<h3>Rotazioni piccole piccole</h3>
<p>Ora fai girare i libri solo di 10°. I due finiscono quasi uguali, ma non proprio: differiscono di circa un grado e tre quarti. E la piccola differenza è a sua volta <b>una rotazione attorno al terzo asse</b>.</p>
<p>Questo è il segreto. Per conoscere tutto un gruppo di rotazioni basta sapere come non commutano quelle piccolissime. Tre asserzioni in tutto: «x con y dà z», «y con z dà x», «z con x dà y». Da queste tre righe, e da niente altro, verranno fuori gli scatti dello {{spin}} e le forme degli atomi.</p>`,
R$`<p>Un gruppo è un insieme con un prodotto associativo, un'identità e un inverso per ogni elemento. Le rotazioni di $\mathbb R^3$ formano SO(3): matrici reali $3\times3$ con $R^TR=\mathbf 1$ e $\det R=1$. È un <b>gruppo di Lie</b>: i suoi elementi dipendono con continuità da tre parametri.</p>
<h3>L'algebra di Lie</h3>
<p>Vicino all'identità $R=\mathbf 1-i\epsilon\,J+\dots$. I tre generatori sono</p>
$$J_x=\begin{pmatrix}0&0&0\\0&0&-i\\0&i&0\end{pmatrix},\quad J_y=\begin{pmatrix}0&0&i\\0&0&0\\-i&0&0\end{pmatrix},\quad J_z=\begin{pmatrix}0&-i&0\\i&0&0\\0&0&0\end{pmatrix}$$
$$[J_i,J_j]=i\,\varepsilon_{ijk}J_k$$
<div class="uni"><h3>Il commutatore misura la differenza dei due ordini</h3><p>$e^{-i\epsilon J_x}e^{-i\epsilon J_z}-e^{-i\epsilon J_z}e^{-i\epsilon J_x}=-\epsilon^2[J_x,J_z]+O(\epsilon^3)=i\epsilon^2J_y+O(\epsilon^3)$. Quindi i due risultati differiscono di una rotazione di angolo $\epsilon^2$ attorno a $y$. La figura lo misura: con $\epsilon=10°=0{,}1745$ rad si ha $\epsilon^2=0{,}03046$ rad $=1{,}745°$.</p></div>
<h3>Dall'algebra al gruppo</h3>
<p>Tutto il gruppo si ricostruisce con l'esponenziale, $R(\hat n,\theta)=e^{-i\theta\,\hat n\cdot\vec J}$. La formula di Baker-Campbell-Hausdorff assicura che il prodotto dipende solo dai commutatori:</p>$$e^Xe^Y=\exp\left(X+Y+\tfrac12[X,Y]+\tfrac1{12}[X,[X,Y]]-\tfrac1{12}[Y,[X,Y]]+\dots\right)$$
<h3>Rappresentazioni</h3>
<p>In meccanica quantistica il gruppo agisce sugli stati: a ogni $g$ corrisponde $U(g)$ con $U(g)U(h)=U(gh)$. È una <b>rappresentazione</b>. Quando non si può spezzare in pezzi più piccoli che non si mescolano è <b>irriducibile</b>. Le rappresentazioni irriducibili sono i mattoni con cui si costruiscono tutti gli altri spazi.</p>
<div class="uni"><h3>Perché interessano a un fisico: Schur</h3><p>Se $\hat H$ commuta con tutti gli $U(g)$, il lemma di Schur dice che su ogni rappresentazione irriducibile (che compaia una volta sola) $\hat H$ è un multiplo dell'identità. Quindi tutti gli stati di una irriducibile hanno la <b>stessa energia</b>. Le degenerazioni dei livelli sono le dimensioni delle rappresentazioni: $1,3,5,7\dots$ per le rotazioni. Sono i gruppi s, p, d, f.</p></div>
<div class="conto"><h3>Conto svolto</h3><p>Rotazioni di 90°: prima $z$ poi $x$ manda $\hat x\to\hat y\to\hat z$. Prima $x$ poi $z$ manda $\hat x\to\hat x\to\hat y$. Risultati diversi. La rotazione che porta dall'uno all'altro è di 120°.</p></div>`,
['Con rotazioni di 10° i due libri finiscono quasi uguali. Se dimezzi l\'angolo, la differenza…',['si dimezza','diventa circa un quarto','sparisce del tutto'],1,'Va come il quadrato dell\'angolo: metà angolo, un quarto di differenza.',{a:5,t:1}]);

L('simmetrie','su2','su2','Il giro da 720 gradi','Lo spin portava sempre «metà angolo». Ora scopriamo che cosa significa.',
R$`<p>Gira qualcosa di 360°. Torna com'era. Così sembra ovvio che non vale la pena dirlo. E invece per uno {{spin}} ½ <b>non è vero</b>.</p>
<p>Siccome conta metà dell'angolo, dopo un giro intero lo stato ha fatto solo mezzo giro: ha <b>cambiato segno</b>. Per tornare davvero come prima servono <b>due giri</b>, 720°.</p>
<h3>Il nastro</h3>
<p>Nella figura una freccia cammina su un nastro di Möbius. Dopo un giro è nello stesso punto, ma a testa in giù. Un secondo giro la raddrizza. Il nastro è un'immagine, non è dentro l'elettrone, ma il conteggio dei giri è quello.</p>
<h3>Ma il segno si vede?</h3>
<p>Se lo stato intero cambia segno, nessuna {{proba}} cambia. Per vederlo ci vuole un confronto. Nel 1975 lo si fece con i <b>neutroni</b>: il fascio viene diviso in due, su una strada si gira lo spin con un campo magnetico, poi le due strade si ricongiungono. Con 360° le due frecce sono opposte e si cancellano dove prima si sommavano. Con 720° tutto torna. È il grafico azzurro della figura.</p>
<h3>Provalo con la mano</h3>
<p>Tieni una tazza sul palmo e girala di 360° senza mai rovesciarla, passando sotto il braccio: il braccio è tutto storto. Continua nello stesso verso per un altro giro, stavolta sopra: il braccio si <b>scioglie</b>. Due giri si possono disfare, uno no. È una proprietà delle rotazioni dello spazio in cui viviamo.</p>`,
R$`<p>Le matrici $U=e^{-i\alpha\,\hat n\cdot\vec\sigma/2}$ formano SU(2): matrici complesse $2\times2$ unitarie con determinante 1. I generatori $\sigma_i/2$ hanno la <b>stessa algebra</b> di SO(3), ma il gruppo è diverso:</p>$$U(\hat n,2\pi)=\cos\pi\,\mathbf 1-i\sin\pi\,\hat n\cdot\vec\sigma=-\mathbf 1$$
<h3>Due a uno</h3>
<p>Il legame con le rotazioni è $U(\vec r\cdot\vec\sigma)U^\dagger=(R\vec r)\cdot\vec\sigma$. Poiché $U$ compare due volte, $U$ e $-U$ danno la stessa $R$:</p>$$\mathrm{SO}(3)\cong\mathrm{SU}(2)/\{+\mathbf 1,-\mathbf 1\}$$
<div class="uni"><h3>La forma dei due gruppi</h3><p>Una matrice di SU(2) è $\begin{pmatrix}a&-b^*\\b&a^*\end{pmatrix}$ con $|a|^2+|b|^2=1$: quattro numeri reali con somma dei quadrati 1, cioè la sfera $S^3$. È semplicemente connessa: ogni cammino chiuso si può stringere in un punto. SO(3) è $S^3$ con i punti opposti identificati, $\mathbb{RP}^3$: il cammino «giro di $2\pi$» parte da $\mathbf 1$, arriva a $-\mathbf 1$, che è lo stesso punto, e non si può stringere. Percorso due volte, sì: $\pi_1(\mathrm{SO}(3))=\mathbb Z_2$. È il gioco della tazza.</p></div>
<h3>Perché è ammesso un segno</h3>
<p>In meccanica quantistica gli stati sono raggi. Basta quindi $U(R_1)U(R_2)=\pm U(R_1R_2)$: una rappresentazione <b>proiettiva</b>. Quelle di SO(3) sono le rappresentazioni ordinarie del suo rivestimento SU(2). Lo spin semintero esiste perché la fase globale non è osservabile.</p>
<div class="uni"><h3>Regola di superselezione</h3><p>Una rotazione di $2\pi$ non può avere effetti osservabili, quindi commuta con ogni osservabile. Vale $+1$ sugli stati di spin intero e $-1$ su quelli semintero: fra i due non può esserci interferenza. Uno stato come $\ket{\text{intero}}+\ket{\text{semintero}}$ non si distingue da una miscela.</p></div>
<h3>L'esperimento</h3>
<p>In un interferometro a neutroni, con una precessione di angolo $\alpha$ su uno dei due rami: $I\propto1+\cos\frac\alpha2$, periodo $4\pi$. Fu misurato nel 1975 dal gruppo di Rauch e da quello di Werner. Qui la rotazione avviene su un ramo solo: non è una fase globale.</p>
<div class="conto"><h3>Conto svolto</h3><p>Rotazione di 180° attorno a $z$: $U=\cos90°\,\mathbf 1-i\sin90°\,\sigma_z=\begin{pmatrix}-i&0\\0&i\end{pmatrix}$. Il suo quadrato è $\begin{pmatrix}-1&0\\0&-1\end{pmatrix}$: due mezzi giri fanno $-\mathbf 1$.</p></div>`,
['Con spin ½, dopo una rotazione di 360° lo stato…',['è identico a prima','ha cambiato segno','è sparito'],1,'L\'ampiezza è moltiplicata per cos(180°) = −1. Ci vogliono 720° per tornare a +1.',{k:'1',a:360}]);

L('simmetrie','momento','momento','La rotazione è a scatti','Dalle tre righe che dicono come non commutano le rotazioni si ricava tutto il resto.',
R$`<p>Quanto può girare un oggetto? Una trottola, quanto vuole. Un atomo no: la sua rotazione, il <b>momento angolare</b>, va a scatti di {{hbar|ħ}}. E a scatti è anche la direzione.</p>
<h3>Due numeri</h3>
<ul><li><b>j</b> dice quanto è grande la rotazione: 0, ½, 1, 1½, 2…</li><li><b>m</b> dice quanta ne punta in su: va da $-j$ a $+j$, un passo per volta.</li></ul>
<p>Con $j=1$: tre possibilità, $-1$, $0$, $+1$. Con $j=\tfrac12$: due. Ecco le due macchie di Stern e Gerlach!</p>
<h3>Mai perfettamente dritta</h3>
<p>Guarda la freccia nella figura. Anche quando punta «in su» il più possibile, resta un po' inclinata. Se fosse dritta sapremmo tutte e tre le sue componenti insieme, e le rotazioni {{comm|non commutano}}: vietato. Per questo si disegna un cono: l'altezza è certa, il resto no.</p>
<h3>La scala</h3>
<p>Due operatori fanno salire e scendere $m$ di uno, proprio come per la molla. Solo che questa scala ha un fondo <b>e una cima</b>. E una scala con gradini di 1, simmetrica fra su e giù, può avere la cima solo a un numero intero o a un mezzo intero. È tutta qui la ragione per cui esiste lo spin ½. Nessuno l'ha deciso: è la geometria delle rotazioni.</p>`,
R$`<p>Partiamo solo da $[\hat J_i,\hat J_j]=i\hbar\,\varepsilon_{ijk}\hat J_k$. L'operatore $\hat J^2=\hat J_x^2+\hat J_y^2+\hat J_z^2$ commuta con tutte le componenti (è il <b>Casimir</b>). Scegliamo come etichette $\hat J^2$ e $\hat J_z$, e definiamo $\hat J_\pm=\hat J_x\pm i\hat J_y$:</p>$$[\hat J_z,\hat J_\pm]=\pm\hbar\hat J_\pm,\qquad\hat J_\mp\hat J_\pm=\hat J^2-\hat J_z^2\mp\hbar\hat J_z$$
<div class="uni"><h3>Lo spettro, per intero</h3><p><b>1.</b> Sia $\hat J^2=\hbar^2\lambda$ e $\hat J_z=\hbar m$. $\hat J_\pm$ cambia $m$ di $\pm1$ senza cambiare $\lambda$. <b>2.</b> $\langle J_x^2+J_y^2\rangle\ge0$, quindi $m^2\le\lambda$: la scala deve fermarsi da entrambe le parti. <b>3.</b> In cima, $m=j$: $\hat J_+\ket{j}=0$, quindi $0=\hat J_-\hat J_+\ket j=\hbar^2(\lambda-j^2-j)\ket j$, cioè $\lambda=j(j+1)$. <b>4.</b> In fondo, $m=j'$: $\lambda=j'(j'-1)$. Le due danno $j'=-j$. <b>5.</b> Dalla cima al fondo ci sono $2j$ passi interi: $2j$ è un intero non negativo. Fine.</p></div>
$$\hat J^2\ket{j,m}=\hbar^2j(j+1)\ket{j,m},\qquad\hat J_z\ket{j,m}=\hbar m\ket{j,m}$$
$$\hat J_\pm\ket{j,m}=\hbar\sqrt{j(j+1)-m(m\pm1)}\,\ket{j,m\pm1}$$
<p>$j=0,\tfrac12,1,\tfrac32,\dots$ e $m=-j,\dots,j$: $2j+1$ stati. Ogni $j$ è una rappresentazione irriducibile di SU(2). Solo quelle con $j$ intero sono rappresentazioni ordinarie di SO(3); il momento angolare orbitale, $\hat{\vec L}=\hat{\vec x}\times\hat{\vec p}$, dà solo quelle.</p>
<h3>Matrici di spin 1</h3>
$$S_z=\hbar\begin{pmatrix}1&0&0\\0&0&0\\0&0&-1\end{pmatrix},\qquad S_x=\frac\hbar{\sqrt2}\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix}$$
<h3>Comporre due momenti angolari</h3>
<p>Il prodotto di due irriducibili si spezza: $\;j_1\otimes j_2=|j_1-j_2|\oplus\dots\oplus(j_1+j_2)$. Per due spin ½: $\tfrac12\otimes\tfrac12=1\oplus0$.</p>
<div class="uni"><h3>Tripletto e singoletto</h3><p>Tripletto ($j=1$, simmetrico): $\ket{\uparrow\uparrow}$, $\tfrac1{\sqrt2}(\ket{\uparrow\downarrow}+\ket{\downarrow\uparrow})$, $\ket{\downarrow\downarrow}$. Singoletto ($j=0$, antisimmetrico): $\tfrac1{\sqrt2}(\ket{\uparrow\downarrow}-\ket{\downarrow\uparrow})$, che non cambia sotto nessuna rotazione. I coefficienti sono i <b>Clebsch-Gordan</b>. Il singoletto tornerà nella parte sull'entanglement.</p></div>
<div class="conto"><h3>Conto svolto</h3><p>$j=\tfrac12$: lunghezza $\sqrt{\tfrac34}\,\hbar=0{,}866\,\hbar$, proiezione $0{,}5\,\hbar$, angolo $\arccos(0{,}577)=54{,}7°$. $j=100$: angolo minimo $5{,}7°$. Più grande è la rotazione, più la freccia può raddrizzarsi.</p></div>`,
['Metti j = 1. Quante posizioni può avere la freccia rispetto all\'asse z?',['Due','Tre','Infinite'],1,'m = −1, 0, +1: sono 2j + 1 = 3.',{j:1,m:1}]);

L('simmetrie','identiche','identiche','Due elettroni sono lo stesso elettrone','Un\'altra simmetria, senza rotazioni: lo scambio di due particelle uguali.',
R$`<p>Due palline rosse uguali: puoi sempre segnarne una con la penna. Due elettroni no. Sono uguali in tutto, e non c'è nessun segno da fare. Se li scambi, <b>nessun esperimento</b> se ne accorge.</p>
<p>Quindi lo scambio non cambia le {{proba}}. Ma la freccia, l'{{ampiezza}}? Scambiando due volte si torna al punto di partenza. Perciò uno scambio può moltiplicarla solo per $+1$ o per $-1$. La natura usa tutte e due le possibilità.</p>
<ul><li>Segno <b>+</b>: i {{bosone|bosoni}}. Fotoni, atomi di elio-4.</li><li>Segno <b>−</b>: i {{fermione|fermioni}}. Elettroni, protoni, neutroni.</li></ul>
<h3>Che cosa cambia un segno</h3>
<p>Metti due fermioni nello stesso posto. Scambiarli non cambia niente, eppure la freccia deve cambiare segno. L'unica freccia uguale al suo opposto è <b>zero</b>. Quindi non succede mai. Nella figura è la linea buia sulla diagonale.</p>
<p>È il <b>principio di esclusione</b> di Wolfgang Pauli: due elettroni non possono stare nello stesso stato. Da qui la risposta alla domanda sugli orbitali: due per ognuno, uno con lo spin su e uno con lo spin giù, e poi tocca salire. Senza quel segno meno tutti gli elettroni starebbero nell'orbitale più basso, e non ci sarebbe chimica.</p>
<p>I bosoni fanno il contrario: <b>preferiscono</b> stare insieme. Così funzionano i laser.</p>
<div class="fis"><h3>Tiene su le stelle</h3><p>Quando una stella come il Sole finisce il combustibile, non resta che questo a sostenerla: elettroni che non possono occupare lo stesso stato. È una nana bianca. Se la massa è troppa non basta più, e può nascere una stella di neutroni o un buco nero.</p></div>`,
R$`<p>Lo spazio di due particelle è il <b>prodotto tensoriale</b> $\mathcal H\otimes\mathcal H$. L'operatore di scambio $\hat P\ket a\ket b=\ket b\ket a$ commuta con ogni osservabile, perché le particelle sono indistinguibili. Da $\hat P^2=\mathbf 1$ gli autovalori sono $\pm1$:</p>$$\psi(x_1,x_2)=\pm\,\psi(x_2,x_1)$$
<h3>Stati di due particelle</h3>
$$\Psi_\pm(x_1,x_2)=\frac1{\sqrt2}\left[\psi_a(x_1)\psi_b(x_2)\pm\psi_b(x_1)\psi_a(x_2)\right]$$
<p>Con il segno meno, $a=b$ dà zero. Per $N$ fermioni si usa il <b>determinante di Slater</b>: scambiare due particelle scambia due righe, e due stati uguali sono due colonne uguali.</p>
<h3>Spin e statistica</h3>
<p>Spin intero: bosoni. Spin semintero: fermioni. In meccanica quantistica non relativistica è un'aggiunta. Il <b>teorema spin-statistica</b> (Fierz, Pauli, 1939-1940) lo dimostra per campi relativistici, dalla causalità e dalla positività dell'energia.</p>
<div class="uni"><h3>Solo due possibilità? Dipende dalla dimensione</h3><p>Lo scambio è un cammino nello spazio delle configurazioni. In tre dimensioni un doppio scambio si può contrarre: il gruppo dei cammini è il gruppo delle permutazioni, e per particelle ordinarie restano $+1$ e $-1$. In due dimensioni il doppio scambio è un giro completo attorno all'altra particella e non si contrae: il gruppo è quello delle <b>trecce</b>, e la fase può essere $e^{i\theta}$ qualunque. Sono gli <b>anioni</b>, osservati nell'effetto Hall quantistico frazionario.</p></div>
<h3>La forza che non è una forza</h3>
<p>$\langle(x_1-x_2)^2\rangle_\pm=\langle x^2\rangle_a+\langle x^2\rangle_b-2\langle x\rangle_a\langle x\rangle_b\mp2|\bra a\hat x\ket b|^2$. I bosoni sono in media più vicini, i fermioni più lontani, senza nessun potenziale. Con lo spin: elettroni in singoletto (parte di spin antisimmetrica) hanno parte spaziale simmetrica, e nella molecola H₂ si addensano fra i due nuclei. È il legame covalente.</p>
<div class="fis"><h3>Il ritorno a Planck</h3><p>In equilibrio termico il numero medio di particelle in uno stato di energia $\epsilon$ è $\dfrac1{e^{(\epsilon-\mu)/kT}\mp1}$: meno per i bosoni (Bose-Einstein), più per i fermioni (Fermi-Dirac). Per i fotoni $\mu=0$, e si ha di nuovo la formula di Planck. Bose nel 1924 la ricavò proprio così, contando particelle indistinguibili.</p></div>
<div class="conto"><h3>Conto svolto: nane bianche</h3><p>La pressione degli elettroni degeneri va come $\rho^{5/3}$; quando diventano relativistici come $\rho^{4/3}$, e non basta più a contrastare la gravità. La massa limite è $M_{Ch}\approx\dfrac{3{,}1}{\mu_e^2}\left(\dfrac{\hbar c}{G}\right)^{3/2}\dfrac1{m_p^2}$. Con $\mu_e=2$: $\left(\hbar c/G\right)^{3/2}/m_p^2=3{,}69\cdot10^{30}$ kg, quindi $M_{Ch}\approx2{,}9\cdot10^{30}$ kg, circa 1,4 masse solari.</p></div>`,
['Scegli «Fermioni» sui livelli 1 e 2. Che cosa c\'è sulla diagonale, dove le due particelle sono nello stesso punto?',['Il massimo di probabilità','Probabilità zero','Dipende dal momento'],1,'La funzione cambia segno attraversando la diagonale, quindi lì vale zero. È il principio di esclusione.',{k:'f',a:1,b:2}]);

L('simmetrie','poincare','massa','Che cos\'è una particella','Abbiamo rotazioni e scambi. Aggiungiamo tutte le simmetrie dello spaziotempo e facciamo la domanda più grande.',
R$`<p>Che cos'è un elettrone? Una pallina? Una nuvola? Wigner nel 1939 dà una risposta sorprendente: <b>una particella è un modo di rispondere alle simmetrie dello spaziotempo</b>.</p>
<p>Le simmetrie dello spaziotempo sono: spostarsi, aspettare, girarsi, e cambiare velocità. Le hai incontrate nel corso di relatività: insieme fanno il {{gruppo}} di Poincaré.</p>
<h3>Che cosa resta uguale per tutti</h3>
<p>L'energia di una particella dipende da chi guarda. Anche la quantità di moto. Ma c'è una combinazione su cui tutti sono d'accordo: la <b>massa</b>. Nella figura cambia osservatore: il punto scivola lungo la curva, e la curva resta la stessa. Quella curva <b>è</b> la massa.</p>
<h3>E lo spin</h3>
<p>Mettiti accanto alla particella, così che per te sia ferma. Che simmetrie restano? Solo girarle intorno. E sai già che le rotazioni danno $j$: 0, ½, 1… Quello è lo spin.</p>
<p>Fine. Massa e spin. Non serve altro (a parte le cariche) per dire che tipo di particella è. Ogni elettrone ha gli stessi due numeri, per questo sono tutti uguali.</p>
<h3>La luce è un caso a parte</h3>
<p>Un {{fotone}} non è mai fermo per nessuno. Non puoi metterti accanto a lui. Per questo le sue possibilità non sono tre, come per una particella con spin 1 e massa, ma <b>due</b>: le due polarizzazioni da cui eravamo partiti con gli occhiali da sole.</p>`,
R$`<p>Il gruppo di Poincaré ha dieci generatori: $\hat P^\mu$ (quattro traslazioni) e $\hat M^{\mu\nu}$ (tre rotazioni, tre boost). In meccanica quantistica si cercano le sue rappresentazioni <b>unitarie irriducibili</b> (proiettive, quindi del rivestimento $\mathrm{SL}(2,\mathbb C)\ltimes\mathbb R^{4}$). Ognuna è un tipo di particella elementare.</p>
<h3>I due Casimir</h3>
$$\hat P^\mu\hat P_\mu=-m^2c^2,\qquad\hat W^\mu\hat W_\mu=m^2c^2\hbar^2s(s+1)$$
<p>con la segnatura $(-,+,+,+)$ del corso di relatività e $\hat W_\mu=\tfrac12\varepsilon_{\mu\nu\rho\sigma}\hat M^{\nu\rho}\hat P^\sigma$, il vettore di <b>Pauli-Lubański</b>. Commutano con tutti i generatori: sono le etichette.</p>
<p>La prima dice $E^2=(pc)^2+(mc^2)^2$: l'iperbole della figura. Un boost sposta lungo di essa.</p>
<div class="uni"><h3>Il gruppo piccolo</h3><p>Si sceglie un impulso di riferimento $k$ e si cercano le trasformazioni di Lorentz che lo lasciano fermo. <b>Massa positiva</b>: $k=(mc,0,0,0)$, restano le rotazioni, SU(2): spin $s$, con $2s+1$ stati. <b>Massa zero</b>: $k=(\kappa,0,0,\kappa)$, il gruppo piccolo è ISO(2), le isometrie di un piano. Le sue «traslazioni» darebbero uno spin continuo, mai osservato; se agiscono in modo banale resta la rotazione attorno alla direzione del moto, con autovalore l'<b>elicità</b> $h=0,\pm\tfrac12,\pm1,\dots$ (multipli di ½ per la doppia connessione). La parità unisce $+h$ e $-h$: due stati. Vale per il fotone ($h=\pm1$) e per il gravitone ($h=\pm2$).</p></div>
<h3>Perché non matrici finite</h3>
<p>Il gruppo di Lorentz non è compatto (la rapidità non ha limite): le sue rappresentazioni unitarie non banali hanno dimensione infinita. Per questo lo spazio di una particella è uno spazio di Hilbert di funzioni $\psi_\sigma(\vec p)$, con un indice di spin finito.</p>
<div class="fis"><h3>Perché la massa non è negativa</h3><p>Il segno di $m$ non compare nel Casimir, che contiene $m^2$. Quello che conta è il segno di $E$: si scelgono le rappresentazioni con $E\ge0$, perché l'energia sia limitata dal basso. Con $m^2<0$ si avrebbero i tachioni, segno in genere di un vuoto instabile più che di particelle più veloci della luce.</p></div>
<h3>Dove finisce la meccanica quantistica di una particella</h3>
<p>Mettere insieme relatività e quanti rende variabile il numero di particelle: confinando un elettrone sotto la lunghezza Compton ridotta $\hbar/mc$ l'incertezza in energia basta a creare coppie. Serve la <b>teoria quantistica dei campi</b>, dove ogni modo di un campo è un oscillatore e gli $\hat a^\dagger$ creano particelle.</p>
<div class="uni"><h3>E le altre cariche</h3><p>Al gruppo dello spaziotempo si aggiungono simmetrie interne: $\mathrm{SU}(3)\times\mathrm{SU}(2)\times\mathrm U(1)$ nel Modello Standard. Il teorema di Coleman-Mandula (1967) dice, sotto ipotesi ampie, che le due famiglie possono combinarsi solo come prodotto diretto. La supersimmetria è la scappatoia: i suoi generatori anticommutano.</p></div>
<div class="conto"><h3>Conto svolto</h3><p>Elettrone con $pc=0{,}511$ MeV: $E=\sqrt2\cdot0{,}511=0{,}723$ MeV, $v/c=pc/E=0{,}707$, rapidità $\mathrm{arctanh}\,0{,}707=0{,}881$. Per l'osservatore con questa rapidità è fermo.</p></div>`,
['Cambi osservatore con il cursore. Che cosa fa il punto azzurro?',['Salta su un\'altra curva','Scivola lungo la stessa curva','Resta fermo'],1,'Energia e quantità di moto cambiano, la massa no. La curva è l\'insieme dei punti con la stessa massa.',{M:1.2,b:1.05,p:1.5}]);
