// Lezioni della parte 7: entanglement e buchi neri
'use strict';
L('intreccio','coppie','coppie','Due particelle, uno stato solo','Con le particelle identiche lo stato era uno per tutte e due insieme. Portiamo quest\'idea fino in fondo.',
R$`<p>Due monete. Ognuna ha il suo stato, e per descriverle basta dire «questa è testa, quella è croce». Due particelle quantistiche possono invece trovarsi in uno stato che <b>appartiene alla coppia</b> e non a ciascuna. Si dice che sono <b>intrecciate</b>, in inglese {{entangl|entangled}}:</p>$$\ket\Phi=\tfrac1{\sqrt2}\left(\ket{00}+\ket{11}\right)$$
<p>Leggilo così: «tutte e due 0, più tutte e due 1». Nessuna delle due, da sola, è 0 o 1.</p>
<h3>L'esperimento</h3>
<p>Alice prende una particella, Bob l'altra, e vanno lontano. Alice misura: esce + o −, metà e metà, puro caso. Bob pure. Poi si telefonano. <b>I risultati sono sempre uguali.</b></p>
<h3>Niente di strano, dirai</h3>
<p>Un paio di guanti in due scatole: apro la mia, è il destro, so che la tua ha il sinistro. Nessuna magia. Vero, con un asse solo. Ma ora Alice e Bob <b>girano</b> i loro strumenti tutti e due di 90°, cioè fanno una domanda diversa. I risultati sono <b>ancora</b> sempre uguali. I guanti dovrebbero avere pronta la risposta a ogni domanda possibile. Può darsi. Tra due tappe vedremo se è possibile.</p>
<h3>Si può telefonare così?</h3>
<p>No. Bob vede solo una fila di risultati a caso, sempre metà e metà, qualunque cosa faccia Alice. La relazione si vede solo confrontando le due liste, e per confrontarle serve un messaggio normale. La relatività è salva.</p>`,
R$`<p>Il sistema composto vive in $\mathcal H_A\otimes\mathcal H_B$, di dimensione $d_Ad_B$. Per due qubit la base è $\ket{00},\ket{01},\ket{10},\ket{11}$. Uno stato è <b>separabile</b> se è $\ket\alpha\otimes\ket\beta$, <b>intrecciato</b> altrimenti.</p>
<div class="uni"><h3>Come riconoscerlo</h3><p>Uno stato $\sum c_{ij}\ket{ij}$ è un prodotto se e solo se la matrice $c_{ij}$ ha rango 1; per due qubit, se $c_{00}c_{11}-c_{01}c_{10}=0$. In generale la <b>decomposizione di Schmidt</b> (la decomposizione in valori singolari di $c$) scrive ogni stato come $\sum_k\sqrt{p_k}\ket{u_k}\ket{v_k}$ con due basi ortonormali: è intrecciato se compare più di un termine.</p></div>
<h3>Gli stati di Bell</h3>
$$\ket{\Phi^\pm}=\tfrac1{\sqrt2}(\ket{00}\pm\ket{11}),\qquad\ket{\Psi^\pm}=\tfrac1{\sqrt2}(\ket{01}\pm\ket{10})$$
<p>Formano una base ortonormale. $\ket{\Psi^-}$ è il singoletto.</p>
<h3>Le correlazioni</h3>
<p>Per lo stato della figura, $\cos t\ket{00}+\sin t\ket{11}$, e assi nel piano $xz$ ad angoli $a$ e $b$:</p>$$E(a,b)=\langle\sigma_a\otimes\sigma_b\rangle=\cos a\cos b+\sin2t\,\sin a\sin b$$<p>Con intreccio massimo ($t=45°$) si ha $E=\cos(a-b)$: dipende solo dall'angolo relativo.</p>
<div class="uni"><h3>Il conto</h3><p>$\sigma_a=\cos a\,\sigma_z+\sin a\,\sigma_x$. In questo stato $\langle\sigma_z\otimes\sigma_z\rangle=1$, $\langle\sigma_x\otimes\sigma_x\rangle=2\cos t\sin t=\sin2t$, e i termini misti $\sigma_z\otimes\sigma_x$ sono nulli perché portano $\ket{00}$ in $\ket{01}$, ortogonale allo stato.</p></div>
<h3>Niente segnali</h3>
<p>La probabilità dei risultati di Bob non dipende da che cosa misura Alice: $\sum_{r}\bra\Psi P_r^A\otimes P^B\ket\Psi=\bra\Psi\mathbf 1\otimes P^B\ket\Psi$, perché $\sum_rP^A_r=\mathbf 1$. È una conseguenza della struttura tensoriale, valida per ogni stato.</p>
<div class="fis"><h3>EPR, 1935</h3><p>Einstein, Podolsky e Rosen usarono stati così per sostenere che la teoria è incompleta: se posso prevedere con certezza il risultato di Bob senza toccare la sua particella, quel valore doveva esistere già. Schrödinger, lo stesso anno, diede il nome: <i>Verschränkung</i>, intreccio.</p></div>
<div class="conto"><h3>Conto svolto</h3><p>$t=45°$, $a=0°$, $b=60°$: $E=\cos60°=0{,}5$. Probabilità di risultati uguali: $\tfrac12(1+E)=75\%$. Ripartiti: 37,5% per ++ e per −−, 12,5% per ciascuno degli altri due.</p></div>`,
['Intreccio massimo, assi uguali. Bob guarda solo i propri risultati: che cosa vede?',['Sempre +','Metà + e metà −, a caso','Dipende da Alice'],1,'Da solo ciascuno vede una moneta equa. La relazione compare solo confrontando le due liste.',{t:45,a:0,b:0}]);

L('intreccio','decoerenza','densita','Perché non vediamo gatti sovrapposti','Bob da solo vede una moneta. Che stato ha allora la sua metà? Non una freccia: serve un oggetto nuovo.',
R$`<p>Una coppia intrecciata è in uno stato preciso. Ma se guardi solo una delle due particelle, <b>non ha uno stato preciso</b>. Non è una freccia sulla sfera di Bloch: è un punto <b>dentro</b> la palla. Si dice che è in uno stato {{misto}}.</p>
<h3>Il bordo e l'interno</h3>
<ul><li><b>Sul bordo</b>: stato puro. C'è una domanda la cui risposta è certa.</li><li><b>Al centro</b>: ignoranza totale. Qualunque cosa chiedi, metà e metà.</li><li><b>In mezzo</b>: un po' e un po'.</li></ul>
<h3>L'ambiente guarda sempre</h3>
<p>Un oggetto grande non è mai solo. Aria, luce, calore lo urtano miliardi di volte al secondo, e ogni urto porta via un'informazione: «era qui», «era là». L'oggetto si intreccia con tutto ciò che ha intorno. La {{fase}} fra «qui» e «là» si sparge nell'ambiente e non si recupera più. Si chiama {{decoer|decoerenza}}.</p>
<p>Nella figura aumenta il contatto con l'ambiente: i due numeri fuori dalla diagonale, che contengono la fase, si spengono. Resta una comune moneta.</p>
<h3>Il gatto di Schrödinger</h3>
<p>Nel 1935 Schrödinger immaginò un gatto vivo e morto insieme, per mostrare quanto suonasse assurdo. La decoerenza spiega perché non lo vediamo mai: per un gatto dura un tempo così breve che non lo si può nemmeno misurare. Non spiega però tutto. Resta aperto <b>perché</b> esca proprio «vivo» o proprio «morto».</p>
<p>Per i computer quantistici la decoerenza è il nemico: per questo molti lavorano a un centesimo di grado dallo zero assoluto.</p>`,
R$`<p>Lo stato più generale è un operatore, la <b>matrice densità</b>:</p>$$\hat\rho=\sum_kp_k\ket{\psi_k}\bra{\psi_k},\qquad\hat\rho=\hat\rho^\dagger,\quad\hat\rho\ge0,\quad\mathrm{Tr}\,\hat\rho=1$$
<p>I valori medi sono $\langle A\rangle=\mathrm{Tr}(\hat\rho\hat A)$. Lo stato è puro se e solo se $\mathrm{Tr}\,\hat\rho^2=1$.</p>
<h3>Metà di un sistema</h3>
<p>Per descrivere solo $A$ si fa la <b>traccia parziale</b>: $\hat\rho_A=\mathrm{Tr}_B\,\hat\rho$. Per $\ket{\Phi^+}$:</p>$$\hat\rho_A=\tfrac12\begin{pmatrix}1&0\\0&1\end{pmatrix}$$<p>Il tutto è puro, la parte è al massimo del disordine. Si può conoscere perfettamente un sistema e non sapere niente dei suoi pezzi: nessuna teoria classica lo permette.</p>
<h3>Un qubit</h3>
$$\hat\rho=\tfrac12\left(\mathbf 1+\vec r\cdot\vec\sigma\right)=\frac12\begin{pmatrix}1+z&x-iy\\x+iy&1-z\end{pmatrix},\qquad|\vec r|\le1$$<p>La purezza è $\mathrm{Tr}\,\hat\rho^2=\tfrac12(1+|\vec r|^2)$. La sfera di Bloch diventa una palla.</p>
<h3>Entropia</h3>
<p>$S(\hat\rho)=-k\,\mathrm{Tr}\,\hat\rho\ln\hat\rho$ (von Neumann): zero per gli stati puri, $k\ln2$ per il centro della palla. Per uno stato puro di due sistemi $S(\hat\rho_A)=S(\hat\rho_B)$ misura quanto sono intrecciati.</p>
<div class="uni"><h3>Come agisce l'ambiente</h3><p>Se l'ambiente parte da $\ket e$ e distingue i due stati, $\ket0\ket e\to\ket0\ket{e_0}$ e $\ket1\ket e\to\ket1\ket{e_1}$, allora la traccia sull'ambiente lascia la diagonale e moltiplica i termini fuori diagonale per $\braket{e_1|e_0}$. Quando gli stati dell'ambiente diventano ortogonali l'interferenza sparisce. Con molti gradi di libertà il fattore decade di solito come $e^{-t/\tau_D}$. In forma differenziale si ha l'equazione di <b>Lindblad</b>.</p></div>
<div class="uni"><h3>Quale base sopravvive</h3><p>Quella che l'interazione con l'ambiente non disturba, gli «stati puntatore» di Zurek. Poiché le interazioni dipendono dalla distanza, per gli oggetti grandi sono stati ben localizzati. Ecco perché vediamo cose <b>in un posto</b>.</p></div>
<div class="fis"><h3>Che cosa resta aperto</h3><p>Dopo la decoerenza $\hat\rho_A$ ha la stessa forma di una moneta ignota, ma il sistema totale è ancora in sovrapposizione. Si dice «miscela impropria». Passare da «le probabilità non interferiscono più» a «è uscito questo» richiede un'interpretazione.</p></div>
<div class="conto"><h3>Conto svolto</h3><p>Granello da 1 mg in due posti distanti 1 cm, in aria a 300 K. Una stima di Zurek: $\tau_D\approx\tau_R\left(\dfrac{\lambda_T}{\Delta x}\right)^2$, con $\lambda_T=\dfrac\hbar{\sqrt{2mkT}}\approx1{,}2\cdot10^{-21}$ m. Il rapporto al quadrato è $1{,}3\cdot10^{-38}$: anche se il rilassamento $\tau_R$ durasse miliardi di anni ($10^{17}$ s) la coerenza sparirebbe in $10^{-21}$ s.</p></div>`,
['Contatto forte con l\'ambiente, partendo dall\'equatore. Dove finisce il punto?',['Resta sul bordo','Al centro della palla','Al polo nord'],1,'La fase è persa: resta metà e metà, uno stato misto senza nessuna direzione preferita.',{th:90,d:1}]);

L('intreccio','bell','bell','La prova di Bell','Torniamo ai guanti. I risultati potevano essere scritti prima? John Bell nel 1964 trova il modo di chiederlo alla natura.',
R$`<p>L'idea dei guanti: ogni particella parte con un foglietto che dice che cosa rispondere a ogni domanda. Così Alice e Bob sono d'accordo senza nessun mistero. Einstein ci sperava. Sembra una questione di gusti, impossibile da verificare. E invece si può.</p>
<h3>Il gioco</h3>
<p>Alice sceglie fra due domande, $a$ e $a'$. Bob fra due, $b$ e $b'$. Ogni risposta è +1 o −1. Per tante coppie si calcola quanto le risposte vanno d'accordo, e si mette tutto in un numero solo, $S$.</p>
<h3>Con i foglietti</h3>
<p>Se le risposte sono già scritte, prendi le due di Bob: o sono <b>uguali</b> o sono <b>opposte</b>. Se sono uguali, la loro differenza è zero e la somma è 2. Se sono opposte, il contrario. In ogni caso il totale di quella coppia fa +2 o −2. La media di tanti numeri che valgono 2 o −2 <b>non può superare 2</b>. Niente fisica: solo aritmetica.</p>
<h3>Con i quanti</h3>
<p>Mettendo le lancette ai giusti angoli la meccanica quantistica prevede <b>2,83</b>. Prova nella figura: con i quanti si passa la linea del 2, con le istruzioni scritte non ci si riesce, comunque metti le lancette.</p>
<h3>E la natura?</h3>
<p>L'esperimento è stato fatto, sempre meglio, da John Clauser, da Alain Aspect, da Anton Zeilinger, premiati con il Nobel nel 2022. La linea del 2 viene superata. Nel 2015 si sono chiuse nello stesso esperimento le ultime scappatoie più importanti.</p>
<div class="fis"><h3>Che cosa abbiamo imparato</h3><p>Non che le particelle si telefonano più veloci della luce: di messaggi non ne passano. Abbiamo imparato che non si possono avere insieme due idee molto naturali: che le risposte esistano già prima, e che ciò che fa Alice non conti nulla per quello che esce a Bob.</p></div>`,
R$`<p>Ipotesi di <b>realismo locale</b>: ogni coppia porta una variabile $\lambda$, con distribuzione $\rho(\lambda)$ indipendente dalle scelte degli assi, e i risultati sono $A(a,\lambda)=\pm1$, $B(b,\lambda)=\pm1$. $A$ non dipende da $b$, né $B$ da $a$. Allora $E(a,b)=\int d\lambda\,\rho(\lambda)A(a,\lambda)B(b,\lambda)$.</p>
<h3>La disuguaglianza CHSH</h3>
$$S=E(a,b)-E(a,b')+E(a',b)+E(a',b'),\qquad|S|\le2$$
<div class="uni"><h3>Dimostrazione</h3><p>Per ogni $\lambda$: $\;A(B-B')+A'(B+B')$. Poiché $B,B'=\pm1$, una delle due parentesi è 0 e l'altra $\pm2$. Quindi l'espressione vale $\pm2$, e la media sta fra $-2$ e $2$. (Clauser, Horne, Shimony e Holt, 1969. Vale anche se i risultati sono solo probabilistici dato $\lambda$.)</p></div>
<h3>La previsione quantistica</h3>
<p>Con $E=\cos(a-b)$ e $a=0°$, $a'=90°$, $b=45°$, $b'=135°$:</p>$$S=\tfrac1{\sqrt2}+\tfrac1{\sqrt2}+\tfrac1{\sqrt2}+\tfrac1{\sqrt2}=2\sqrt2\approx2{,}83$$
<div class="uni"><h3>Il limite di Tsirelson</h3><p>Sia $\hat S=\hat A(\hat B-\hat B')+\hat A'(\hat B+\hat B')$, con quadrati uguali a $\mathbf 1$ e gli operatori di Alice che commutano con quelli di Bob. Elevando al quadrato, $\hat S^2=4\,\mathbf 1+[\hat A,\hat A'][\hat B,\hat B']$. Ogni commutatore ha norma al più 2, quindi $\|\hat S\|^2\le8$. Se gli operatori commutano si torna a 2: è la non commutatività a violare Bell.</p></div>
<h3>Gli esperimenti</h3>
<p>Freedman e Clauser (1972); Aspect, Dalibard e Roger (1982), con assi cambiati mentre i fotoni sono in volo; nel 2015 Delft, Vienna e NIST chiudono insieme la scappatoia della località e quella dell'efficienza dei rivelatori.</p>
<div class="fis"><h3>Che cosa si può ancora sostenere</h3><p>Le ipotesi sono: località, risultati definiti, scelte degli assi indipendenti da $\lambda$. Bisogna rinunciare ad almeno una. L'onda pilota abbandona la località (e resta senza segnali superluminali). I molti mondi abbandonano il risultato unico. Il superdeterminismo abbandona l'indipendenza delle scelte. Nessun esperimento, per ora, decide fra queste.</p></div>
<div class="conto"><h3>Conto svolto: un esperimento reale</h3><p>4000 coppie, 1000 per ogni combinazione. Ogni $E\approx0{,}707$ ha errore $\sqrt{(1-E^2)/1000}=0{,}022$. Su $S$: $0{,}022\cdot2=0{,}045$. La violazione $2{,}83-2=0{,}83$ è di circa 18 deviazioni standard.</p></div>`,
['Scegli «Istruzioni scritte prima» con gli angoli migliori. Fin dove arriva S?',['Al massimo a 2','A 2,83','A 4'],0,'Con risposte già scritte ogni coppia contribuisce +2 o −2: la media non può superare 2.',{k:'l',a:0,A:90,b:45,B:135}]);

L('intreccio','teletrasporto','teletrasporto','Il teletrasporto','L\'intreccio non serve a mandare messaggi da solo. Con una telefonata, però, fa una cosa notevole.',
R$`<p>Alice ha una particella in uno {{sovra|stato}} che non conosce, e vuole farlo avere a Bob. Non può guardarlo: misurarlo lo rovinerebbe. Non può nemmeno copiarlo: è <b>vietato</b>, e fra poco si vede perché. Sembra impossibile.</p>
<h3>La ricetta</h3>
<ol><li>Prima di tutto Alice e Bob si dividono una <b>coppia intrecciata</b>.</li><li>Alice unisce la particella misteriosa alla sua metà della coppia.</li><li>Le misura insieme. Escono due bit a caso: 00, 01, 10 o 11. Non dicono <b>niente</b> dello stato.</li><li>Telefona a Bob e gli legge i due bit.</li><li>Bob fa una delle quattro operazioni della ricetta: niente, un mezzo giro, un altro, o tutti e due.</li></ol>
<p>La particella di Bob ora è <b>esattamente</b> nello stato misterioso. Quella di Alice non lo è più.</p>
<h3>Che cosa NON è</h3>
<ul><li>Non viaggia materia. Bob la particella ce l'aveva già.</li><li>Non è più veloce della luce. Senza telefonata Bob ha solo rumore.</li><li>Non è una copia. L'originale è distrutto.</li></ul>
<p>È stato fatto per la prima volta nel 1997 con un {{fotone}}, e nel 2017 da terra a un satellite, fino a 1400 chilometri.</p>
<h3>Perché non si può copiare</h3>
<p>Una fotocopiatrice di stati dovrebbe copiare bene 0, copiare bene 1, e anche 0+1. Ma le regole quantistiche sono fatte di somme: se copia 0 in «00» e 1 in «11», allora trasforma 0+1 in «00 + 11». Che non è due copie: è una coppia intrecciata. L'intreccio salta fuori proprio dove volevi una copia.</p>`,
R$`<h3>Il teorema di non clonazione</h3>
<p>Non esiste $U$ unitario con $U\ket\psi\ket0=\ket\psi\ket\psi$ per ogni $\ket\psi$ (Wootters e Zurek; Dieks, 1982).</p>
<div class="uni"><h3>Dimostrazione in una riga</h3><p>Se valesse per $\ket\psi$ e $\ket\phi$, prendendo il prodotto scalare dei due membri: $\braket{\phi|\psi}=\braket{\phi|\psi}^2$. Quindi $\braket{\phi|\psi}$ vale 0 o 1: si possono copiare solo stati ortogonali fra loro, cioè informazione classica.</p></div>
<h3>Il protocollo</h3>
<p>Stato da spedire $\ket\psi=\alpha\ket0+\beta\ket1$ e coppia $\ket{\Phi^+}$ condivisa. Riscriviamo il prodotto nella base di Bell delle due particelle di Alice:</p>
$$\begin{aligned}\ket\psi\ket{\Phi^+}=\tfrac12\Big[&\ket{\Phi^+}(\alpha\ket0+\beta\ket1)+\ket{\Phi^-}(\alpha\ket0-\beta\ket1)\\+&\ket{\Psi^+}(\alpha\ket1+\beta\ket0)+\ket{\Psi^-}(\alpha\ket1-\beta\ket0)\Big]\end{aligned}$$
<p>È un'identità: nessuno ha ancora fatto niente. La misura di Alice sceglie uno dei quattro termini, ciascuno con probabilità ¼ <b>qualunque sia</b> $\ket\psi$. A Bob resta $\ket\psi$ a meno di $\mathbf 1$, $Z$, $X$ o $ZX$. I due bit dicono quale.</p>
<div class="uni"><h3>Il circuito</h3><p>La misura di Bell si fa con un CNOT (controllo la particella misteriosa, bersaglio la metà di Alice), un Hadamard sulla prima, poi due misure lungo $z$. Con risultati $m_1,m_2$ Bob applica $Z^{m_1}X^{m_2}$.</p></div>
<h3>Prima della telefonata</h3>
<p>Mediando sui quattro casi: $\tfrac14(\rho+Z\rho Z+X\rho X+ZX\rho XZ)=\tfrac12\mathbf 1$. Bob non sa niente, e la relatività è rispettata.</p>
<div class="fis"><h3>Il bilancio</h3><p>Un ebit di intreccio più due bit classici trasferiscono un qubit. L'inverso, la codifica superdensa: un ebit più un qubit spedito trasferiscono due bit classici. È la base dei ripetitori quantistici e delle reti quantistiche.</p></div>
<div class="conto"><h3>Conto svolto</h3><p>$\ket\psi=0{,}6\ket0+0{,}8\ket1$. Alice ottiene $m_1m_2=01$, cioè $\ket{\Psi^+}$. Bob ha $0{,}6\ket1+0{,}8\ket0$. Applica $X$: $0{,}6\ket0+0{,}8\ket1$. Arrivato.</p></div>`,
['Al passo 3 Alice ha misurato, ma non ha ancora telefonato. Che cosa può sapere Bob dello stato?',['Tutto','Niente: ha solo rumore','La metà'],1,'Senza i due bit la sua particella è una moneta equa. L\'informazione arriva alla velocità della telefonata.',{p:2}]);

L('intreccio','hawking','hawking','Un buco nero è un corpo nero','Siamo partiti da un forno. Finiamo con l\'oggetto più nero che esista, che si rivela il corpo nero più perfetto.',
R$`<p>Un buco nero non lascia uscire niente. Eppure nel 1974 Stephen Hawking mette insieme relatività e quanti, fa il conto, e trova che un buco nero <b>emette</b>. E lo spettro è quello della prima parte del corso: un {{corponero|corpo nero}}, con la curva di Planck.</p>$$T=\frac{\hbar c^3}{8\pi GMk}$$
<h3>Guarda che cosa c'è dentro</h3>
<ul><li>{{hbar|ħ}}: i quanti.</li><li>$c$: la relatività.</li><li>$G$: la gravità.</li><li>{{kb|k}}: il calore.</li></ul>
<p>In una sola formula ci sono tutte le costanti della fisica. La massa $M$ è <b>sotto</b>: più il buco nero è grande, più è freddo.</p>
<h3>Quanto è caldo</h3>
<p>Uno con la massa del Sole: 62 miliardesimi di grado sopra lo zero assoluto. Molto più freddo del {{fondo|fondo cosmico}}: oggi riceve più di quanto emette. Uno molto leggero sarebbe rovente. Perdendo energia perde massa, si scalda, emette di più: finisce in un lampo. Per quelli grandi serve un tempo inconcepibile.</p>
<h3>Da dove esce la luce?</h3>
<p>Spesso si racconta che vicino all'{{orizz|orizzonte}} nascono coppie di particelle, una cade e l'altra scappa. È un'immagine utile ma approssimativa. Meglio così: il vuoto è la molla nel suo stato più basso, quello con il «mezzo in più». Ma quale sia il vuoto <b>dipende da chi guarda</b>. Il vuoto di chi cade nel buco nero, per chi sta lontano, contiene particelle. E le particelle dentro e fuori sono <b>intrecciate</b>: chi è fuori ne vede solo metà. E la metà di una coppia intrecciata, lo sappiamo, sembra puro caso. Sembra <b>calore</b>.</p>
<h3>Dove finisce la strada</h3>
<p>Se il buco nero evapora del tutto, dove va a finire quello che c'era scritto dentro? Le regole quantistiche dicono che l'informazione non si perde. Il calcolo di Hawking sembrava dire di sì. Se ne discute da cinquant'anni, con progressi veri negli ultimi anni e nessuna risposta completa. Nessuno ha ancora osservato la radiazione di Hawking di un buco nero.</p>
<p><b>Ed eccoci qui.</b> Sei partito dal colore di un ferro rovente e sei arrivato al bordo di quello che si sa. Se vuoi vedere l'altra metà della storia, la caduta oltre l'orizzonte, c'è il corso <a href="../relativita/index.html" target="_blank" rel="noopener">Relatività 1:1</a>.</p>`,
R$`$$T_H=\frac{\hbar\kappa}{2\pi ck}=\frac{\hbar c^3}{8\pi GMk},\qquad\kappa=\frac{c^4}{4GM}$$
<p>dove $\kappa$ è la gravità di superficie dell'orizzonte di Schwarzschild. È stata ricavata in molti modi. Eccone due, con gli strumenti del corso.</p>
<div class="uni"><h3>1. Tempo immaginario</h3><p>Il propagatore $e^{-i\hat Ht/\hbar}$ con $t=-i\tau$ diventa $e^{-\hat H\tau/\hbar}$, e la traccia su un periodo $\tau=\beta\hbar$ è la funzione di partizione a temperatura $kT=1/\beta$. Prendiamo ora la metrica di Schwarzschild vicino all'orizzonte, con $\rho$ distanza propria: $\;ds^2\simeq-\left(\dfrac{\kappa\rho}{c^2}\right)^2c^2dt^2+d\rho^2+r_s^2d\Omega^2$. Con $t=-i\tau$: $\;\rho^2d\left(\dfrac{\kappa\tau}{c}\right)^2+d\rho^2$, che è il piano in coordinate polari. È regolare in $\rho=0$, senza punta di cono, solo se l'angolo $\kappa\tau/c$ ha periodo $2\pi$. Quindi $\tau$ ha periodo $2\pi c/\kappa=\hbar/kT$, da cui la formula.</p></div>
<div class="uni"><h3>2. Due vuoti diversi</h3><p>Un modo di frequenza $\omega$ per l'osservatore lontano, seguito all'indietro fino all'orizzonte, ha fase $\sim\dfrac{\omega c}\kappa\ln(\cdot)$ nel tempo di chi cade. Decomposto nei modi di quest'ultimo contiene frequenze positive e negative, legate da una trasformazione di <b>Bogoliubov</b> $\hat b=\alpha\hat a+\beta\hat a^\dagger$ con $|\beta|^2/|\alpha|^2=e^{-2\pi\omega c/\kappa}$. Da $|\alpha|^2-|\beta|^2=1$ si ha $\langle\hat b^\dagger\hat b\rangle=|\beta|^2=\dfrac1{e^{2\pi\omega c/\kappa}-1}$. È la distribuzione di Planck con $kT=\hbar\kappa/2\pi c$.</p></div>
<h3>L'intreccio attraverso l'orizzonte</h3>
<p>Per ciascun modo il vuoto di chi cade è $\;\dfrac1{\cosh r}\sum_n\tanh^nr\,\ket n_{dentro}\ket n_{fuori}$, con $\tanh r=e^{-\pi\omega c/\kappa}$. È una decomposizione di Schmidt. Traccia parziale sull'interno: $\hat\rho_{fuori}\propto\sum_ne^{-n\hbar\omega/kT}\ket n\bra n$, uno stato <b>termico</b>. Il calore del buco nero è l'ignoranza di metà di uno stato puro.</p>
<h3>Entropia e vita</h3>
$$S_{BH}=\frac{kc^3A}{4G\hbar}$$
<p>Da $dS=dE/T$ con $E=Mc^2$. È proporzionale all'<b>area</b>, non al volume. Per una massa solare vale circa $10^{77}\,k$. Con la legge di Stefan-Boltzmann, trascurando i fattori di trasmissione, $P\propto1/M^2$ e la vita è $t=\dfrac{5120\,\pi G^2M^3}{\hbar c^4}\approx2\cdot10^{67}$ anni per il Sole.</p>
<div class="fis"><h3>Il paradosso dell'informazione</h3><p>Uno stato puro che collassa e poi evapora in radiazione esattamente termica diventerebbe misto: vietato dall'evoluzione unitaria. Page (1993) mostrò che, se l'evoluzione è unitaria, l'entropia della radiazione deve crescere e poi tornare a zero. Dal 2019 calcoli semiclassici con le «isole» riproducono quella curva in modelli semplificati. Come l'informazione esca, in dettaglio, non si sa.</p></div>
<div class="fis"><h3>Che cosa è verificato</h3><p>Analoghi in laboratorio (orizzonti sonori in condensati di Bose-Einstein) mostrano emissione compatibile con la previsione. Per un buco nero vero non c'è nessuna osservazione: è troppo freddo. Il ragionamento è considerato solido, ma il suo ambito, campi quantistici su uno spaziotempo classico, cessa di valere vicino alla massa di Planck.</p></div>
<div class="conto"><h3>Conto svolto</h3><p>$M=2\cdot10^{30}$ kg:</p>$$T=\dfrac{1{,}0546\cdot10^{-34}\cdot2{,}694\cdot10^{25}}{8\pi\cdot6{,}674\cdot10^{-11}\cdot2\cdot10^{30}\cdot1{,}381\cdot10^{-23}}=6{,}1\cdot10^{-8}\text{ K}$$<p>Con Wien, il massimo è a $\lambda=b/T=47$ km: sedici volte il raggio dell'orizzonte.</p></div>`,
['Rendi il buco nero più leggero. Che cosa fa la sua temperatura?',['Scende','Sale','Resta uguale'],1,'La massa è a denominatore. Un buco nero che evapora si scalda, al contrario di un pezzo di ferro.',{q:'0',m:19.3}]);
