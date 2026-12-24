// Lezioni della parte 1: il corpo nero
'use strict';
L('nero','forno','forno','Il colore del calore','Una stufa scalda anche al buio. Partiamo da lì: tutto ciò che è caldo emette luce.',
R$`<p>Scalda un pezzo di ferro. Prima senti solo calore sulla mano. Poi diventa rosso cupo, poi arancione, poi quasi bianco. Il colore non dipende dal ferro: un mattone o un carbone, alla stessa {{temp|temperatura}}, fanno la stessa luce, quasi uguale.</p>
<p>Quel «quasi» dà fastidio. Per toglierlo usiamo un trucco: una scatola chiusa con un piccolo <b>foro</b>. La luce che entra rimbalza dentro e praticamente non trova più l'uscita: il foro assorbe tutto. Un oggetto così si chiama {{corponero|corpo nero}}. Se la scatola è calda, dal foro esce una luce che dipende <b>solo dalla temperatura</b>.</p>
<h3>Come si legge la figura</h3>
<p>Sotto il forno c'è un grafico. In orizzontale c'è la {{lung|lunghezza d'onda}}, cioè il tipo di luce: la striscia colorata è quella che l'occhio vede, a destra c'è l'infrarosso, a sinistra l'ultravioletto. L'altezza dice quanta luce c'è di quel tipo. Il punto arancione è il massimo.</p>
<p>Alza la temperatura e guarda il punto: va verso sinistra, verso onde sempre più corte. Per questo il ferro passa dal rosso al bianco.</p>
<h3>La domanda</h3>
<p>La forma di quella curva è sempre la stessa, per ogni materiale, in ogni luogo. Quando in fisica qualcosa non dipende dai dettagli, sotto c'è una legge profonda. Qual è?</p>`,
R$`<p>Ogni corpo a temperatura $T$ emette radiazione elettromagnetica. Nel 1859 Gustav Kirchhoff si chiese che cosa di questa radiazione dipende dal materiale e che cosa no.</p>
<p>Chiamiamo $B(\nu,T)$ la potenza emessa da un corpo per unità di area, di angolo solido e di frequenza, divisa per la sua capacità di assorbire $\alpha(\nu,T)$, compresa fra 0 e 1. Kirchhoff dimostrò che $B$ è la stessa per tutti i corpi. Un corpo con $\alpha=1$ a ogni frequenza si chiama <b>corpo nero</b>, e la sua emissione è direttamente la funzione universale $B(\nu,T)$.</p>
<div class="uni"><h3>Perché la funzione è universale</h3><p>Prendi due cavità alla stessa temperatura $T$, fatte di materiali diversi, e collegale con un tubo che lascia passare solo la frequenza $\nu$. Se la prima avesse più energia a quella frequenza, un flusso netto passerebbe dalla prima alla seconda. La seconda si scalderebbe e la prima si raffredderebbe, senza che nessuno compia lavoro. È vietato dal secondo principio della termodinamica. Quindi la densità di energia $u(\nu,T)$ nella cavità non dipende dalle pareti.</p><p>Un corpo in equilibrio nella cavità deve emettere quanto assorbe, a ogni frequenza: $e(\nu,T)=\alpha(\nu,T)\,B(\nu,T)$. Chi assorbe bene emette bene.</p></div>
<h3>Dalla cavità al foro</h3>
<p>Dal foro esce energia alla velocità della luce, in tutte le direzioni del semispazio. La potenza per unità di area e di frequenza è legata alla densità di energia interna da</p>$$M_\nu=\frac{c}{4}\,u(\nu,T)$$
<div class="uni"><h3>Da dove viene il fattore ¼</h3><p>Metà della radiazione va verso il foro, l'altra metà va via. Di quella che va verso il foro, conta la componente perpendicolare $c\cos\theta$. La media sull'intera sfera dà $$\frac1{4\pi}\int_0^{2\pi}d\varphi\int_0^{\pi/2}\cos\theta\,\sin\theta\,d\theta=\frac1{4\pi}\cdot2\pi\cdot\frac12=\frac14$$</p></div>
<p>Il problema è diventato pulito: <b>trovare $u(\nu,T)$</b>, l'energia per unità di volume e di frequenza della luce in una scatola vuota alla temperatura $T$. Niente materiali, niente chimica. Solo luce e calore.</p>
<div class="conto"><h3>Conto svolto</h3><p>Un forno a $T=1200$ K emette in totale $\sigma T^4=5{,}67\cdot10^{-8}\cdot1200^4\approx1{,}18\cdot10^5$ W per metro quadrato di foro. Da un foro di 1 cm² escono circa 12 W. La legge usata qui la ricaviamo fra cinque tappe.</p></div>`,
['Porta il forno a 300 K, la temperatura di una stanza. Il foro emette qualcosa?',['No, è spento','Sì, ma solo infrarosso','Sì, luce rossa molto debole'],1,'Il massimo cade verso i 10 micrometri, lontano dalla striscia visibile. È la luce che vede una termocamera.',{T:300}]);

L('nero','modi','modi','Quante onde stanno in una scatola','Dentro il forno c\'è solo luce che rimbalza. Il primo passo è contare in quanti modi può farlo.',
R$`<p>Pizzica una corda di chitarra. Ai due estremi è fissata, quindi lì deve stare ferma. Questo permette solo certe onde: una mezza onda, due mezze onde, tre… mai due e mezza. Ognuna di queste onde permesse si chiama {{modo}}.</p>
<p>La luce in una scatola con pareti di metallo fa lo stesso: ai bordi il campo elettrico deve annullarsi. Più mezze onde ci stanno, più l'onda è corta e più alta è la sua {{freq|frequenza}}.</p>
<h3>Da una corda a una scatola</h3>
<p>Su una corda, i modi sotto una certa frequenza sono 1, 2, 3, 4… il conto cresce piano. In un quadrato devi scegliere due numeri: quante mezze onde per lato. Ogni coppia è un punto nella figura, e i punti sotto una certa frequenza stanno dentro un quarto di cerchio. In un cubo i numeri sono tre, e i punti riempiono una fetta di palla.</p>
<p>L'area di un cerchio va come il raggio al quadrato, il volume di una palla come il raggio al <b>cubo</b>. Quindi, se raddoppi la frequenza massima, nella scatola ci stanno 2 × 2 × 2 = <b>otto volte</b> più modi.</p>
<div class="conto"><h3>Prova con i numeri</h3><p>Nel quadrato, arco 8: conti 41 punti. Arco 16: ne conti 183. Più di quattro volte tanto, e più l'arco è grande più ci si avvicina a quattro esatto. Per ogni punto la luce ha due versioni, perché può vibrare in due direzioni: si chiamano polarizzazioni, e torneranno fra poco.</p></div>
<p>Tieni a mente una cosa: <b>le frequenze alte hanno moltissimi più modi di quelle basse</b>. È qui che nasceranno i guai.</p>`,
R$`<p>Prendiamo una cavità cubica di lato $L$ con pareti perfettamente conduttrici. Il campo elettrico tangente alle pareti si annulla, quindi le soluzioni stazionarie dell'equazione delle onde sono prodotti di seni e coseni con</p>$$k_x=\frac{\pi n_x}{L},\qquad k_y=\frac{\pi n_y}{L},\qquad k_z=\frac{\pi n_z}{L},\qquad n_i=0,1,2,\dots$$
<p>L'equazione delle onde impone $\omega=c|\vec k|$, cioè</p>$$\nu=\frac{c}{2L}\sqrt{n_x^2+n_y^2+n_z^2}$$
<h3>Il conteggio</h3>
<p>Ogni terna $(n_x,n_y,n_z)$ è un punto di un reticolo di passo 1. Le frequenze fino a $\nu$ corrispondono ai punti entro il raggio $R=2L\nu/c$, nell'ottante positivo. Per $R$ grande il numero di punti è il volume, e ogni punto conta due volte per le due polarizzazioni:</p>
$$N(\nu)=2\cdot\frac18\cdot\frac43\pi R^3=\frac{\pi}{3}\left(\frac{2L\nu}{c}\right)^3=\frac{8\pi}{3}\,\frac{L^3\nu^3}{c^3}$$
<p>Il numero di modi per unità di volume e di frequenza è la derivata, divisa per $L^3$:</p>
$$g(\nu)=\frac1{L^3}\frac{dN}{d\nu}=\frac{8\pi\nu^2}{c^3}$$
<p>Il lato $L$ è sparito: come promesso da Kirchhoff, la cavità non conta.</p>
<div class="uni"><h3>Quanto si sbaglia contando con il volume</h3><p>L'errore viene dai punti vicini alla superficie della palla e ai piani coordinati, che sono in numero proporzionale a $R^2$. L'errore relativo è quindi dell'ordine di $1/R$. Per una scatola di 10 cm e luce visibile $R=2L/\lambda\approx4\cdot10^5$: trascurabile. Un teorema di Weyl del 1911 mostra che il termine dominante dipende solo dal volume, qualunque sia la forma della cavità.</p></div>
<div class="uni"><h3>Perché due polarizzazioni</h3><p>In assenza di cariche $\nabla\cdot\vec E=0$. Per un'onda con vettore $\vec k$ significa $\vec k\cdot\vec E_0=0$: l'ampiezza sta nel piano perpendicolare a $\vec k$, che ha due dimensioni.</p></div>
<div class="conto"><h3>Conto svolto</h3><p>Una scatola di 1 cm³, luce verde fra 540 e 541 nm. $\nu=c/\lambda=5{,}55\cdot10^{14}$ Hz e $d\nu=c\,d\lambda/\lambda^2\approx1{,}03\cdot10^{12}$ Hz. La densità dei modi è $8\pi(5{,}55\cdot10^{14})^2/(2{,}998\cdot10^8)^3=2{,}87\cdot10^5$ per m³ e per Hz. Moltiplicata per $1{,}03\cdot10^{12}$ Hz e per $10^{-6}$ m³ fa circa $3\cdot10^{11}$. Trecento miliardi di modi in un centimetro cubo, per un solo nanometro di colore.</p></div>`,
['Nel quadrato, passando dall\'arco 8 all\'arco 16, i punti dentro diventano circa…',['il doppio','quattro volte tanti','otto volte tanti'],1,'L\'area di un quarto di cerchio va come il raggio al quadrato. Nel cubo sarebbero circa otto volte.',{k:'p',n:16}]);

L('nero','boltzmann','boltz','Come si divide il calore','Sappiamo quanti modi ci sono. Ora serve sapere quanta energia tocca a ciascuno.',
R$`<p>Immagina quattrocento persone, ognuna con tre gettoni. A ogni istante una persona a caso ne dà uno a un'altra a caso. Dopo un po', quanti gettoni hanno?</p>
<p>Verrebbe da dire: circa tre a testa. Invece no. Guarda la figura: <b>il gruppo più numeroso è quello che ne ha zero</b>. Poi vengono quelli con uno, poi con due, e così via, sempre meno. Qualcuno, raro, ne ha quindici.</p>
<h3>Perché</h3>
<p>Nessuno imbroglia. È solo conteggio: ci sono moltissimi più modi di distribuire i gettoni con pochi ricchi e tanti poveri che in parti uguali. Il caso, senza preferenze, finisce quasi sempre lì.</p>
<p>Metti «{{energia}}» al posto di gettoni e «atomi» al posto di persone: questa è la <b>regola di Boltzmann</b>. Ogni gettone in più rende il caso più raro dello stesso fattore. La {{temp}} misura quanta energia c'è in media: si scrive <b>kT</b>, dove {{kb|k}} è una costante che traduce i gradi in energia.</p>
<h3>La fisica dell'Ottocento</h3>
<p>Se l'energia si può dividere in pezzetti piccoli quanto vuoi, il conto dà una media semplicissima: <b>ogni modo riceve in media kT</b>, tutti uguali, qualunque sia la frequenza. È una regola democratica, ed era provata su molti gas. Ricordati di lei: fra poco farà un disastro.</p>`,
R$`<p>Un sistema piccolo in contatto con un ambiente grande alla temperatura $T$ non ha energia fissa: la scambia. La probabilità di trovarlo in uno stato di energia $E$ è</p>$$P(E)=\frac{e^{-E/kT}}{Z},\qquad Z=\sum_{\text{stati}}e^{-E/kT}$$
<p>La costante $k=1{,}381\cdot10^{-23}$ J/K converte la temperatura in energia. A 300 K vale $kT\approx0{,}026$ eV.</p>
<div class="uni"><h3>Da dove viene l'esponenziale</h3><p>Il sistema più l'ambiente hanno energia totale fissa $E_0$, e tutte le configurazioni con quell'energia sono ugualmente probabili. Se il sistema è in un certo stato di energia $E$, l'ambiente ha energia $E_0-E$ e può trovarsi in $\Omega(E_0-E)$ configurazioni. Quindi $P(E)\propto\Omega(E_0-E)$. L'entropia dell'ambiente è $S=k\ln\Omega$. Poiché $E\ll E_0$, sviluppiamo al primo ordine:</p>$$\ln\Omega(E_0-E)\approx\ln\Omega(E_0)-\frac{E}{k}\frac{\partial S}{\partial E_0}=\text{costante}-\frac{E}{kT}$$<p>dove si è usata la definizione termodinamica $1/T=\partial S/\partial E$. Esponenziando si ottiene la regola.</p></div>
<h3>Il conto dei gettoni</h3>
<p>Nella figura $E=n\varepsilon$ e la distribuzione è geometrica: $P(n)=(1-x)\,x^n$ con $x=e^{-\varepsilon/kT}$. La media è $\bar n=\dfrac{x}{1-x}$, cioè $x=\dfrac{\bar n}{1+\bar n}$. Con $\bar n=3$ si ha $x=\tfrac34$ e un quarto delle caselle è a zero.</p>
<h3>Equipartizione</h3>
<p>Un modo del campo elettromagnetico è un oscillatore: la sua energia è $E=\tfrac12(P^2+\omega^2Q^2)$, somma di due quadrati. Classicamente $Q$ e $P$ sono continui, e la media di ciascun quadrato si calcola con un integrale gaussiano:</p>
$$\left\langle\tfrac12P^2\right\rangle=\frac{\int\tfrac12P^2e^{-P^2/2kT}dP}{\int e^{-P^2/2kT}dP}=\frac12kT$$
<p>Lo stesso per $Q$, qualunque sia $\omega$. Ogni modo ha in media $\bar E=kT$. È il <b>teorema di equipartizione</b>.</p>
<div class="uni"><h3>L'integrale, passo per passo</h3><p>Poniamo $I(b)=\int_{-\infty}^{\infty}e^{-bP^2}dP=\sqrt{\pi/b}$. Derivando rispetto a $b$ si ottiene $\int P^2e^{-bP^2}dP=-I'(b)=\tfrac12\sqrt\pi\,b^{-3/2}$. Il rapporto è $\langle P^2\rangle=\dfrac1{2b}$. Con $b=1/2kT$: $\langle P^2\rangle=kT$.</p></div>
<div class="conto"><h3>Un campanello d'allarme</h3><p>L'equipartizione prevede per una molecola biatomica come N₂ un calore specifico molare di $\tfrac72R$, contando la vibrazione. A temperatura ambiente si misura $\tfrac52R$: la vibrazione sembra non esistere. Maxwell lo considerava la difficoltà più grave della teoria. Era lo stesso problema del corpo nero.</p></div>`,
['Dopo molti scambi a caso, qual è il gruppo più numeroso?',['Quelli con la media dei gettoni','Quelli con zero gettoni','Tutti i gruppi sono uguali'],1,'La distribuzione scende sempre: zero è il valore più frequente, anche se la media è tre.',{q:3}]);

L('nero','catastrofe','spettro','La catastrofe ultravioletta','Abbiamo i due ingredienti: quanti modi e quanta energia per modo. Moltiplichiamoli.',
R$`<p>Il conto sembra fatto. Energia della luce a una certa {{freq}} = quanti {{modo|modi}} ci sono × quanta energia ha ciascuno. I modi crescono come il quadrato della frequenza. L'energia per modo è sempre kT. Quindi la curva deve <b>salire, salire, salire</b>.</p>
<p>È la linea calda della figura, la formula di <b>Rayleigh e Jeans</b>. A sinistra, alle frequenze basse, passa proprio sopra i punti veri. Poi i punti scendono e lei continua a salire.</p>
<h3>Quanto è grave</h3>
<p>Gravissimo. Se fosse vera, qualunque oggetto tiepido emetterebbe un'energia infinita, soprattutto ultravioletti e raggi X. Aprire il forno di casa ti ucciderebbe. La chiamarono poi <b>catastrofe ultravioletta</b>.</p>
<p>E non c'era un errore di conto. Ogni passaggio era giusto. Se la conclusione è assurda e i passaggi sono corretti, allora è sbagliata una <b>premessa</b>.</p>
<h3>L'altra formula</h3>
<p>Wilhelm Wien ne aveva proposta una diversa, la linea azzurra: funziona bene a destra e sbaglia a sinistra. Nel 1900 quindi c'erano due formule, ognuna giusta da una parte sola. Planck cercò una curva che le unisse. La trovò, dorata, e passa per tutti i punti. Poi dovette capire <b>perché</b> funzionava.</p>`,
R$`<p>Densità di energia = densità di modi × energia media per modo:</p>$$u_{\rm RJ}(\nu,T)=\frac{8\pi\nu^2}{c^3}\,kT$$
<p>È la legge di <b>Rayleigh-Jeans</b>. A basse frequenze coincide con le misure, senza parametri liberi. Ma l'energia totale è</p>$$\int_0^\infty\frac{8\pi\nu^2}{c^3}kT\,d\nu=\infty$$
<p>Nessuna cavità potrebbe mai raggiungere l'equilibrio: i modi ad alta frequenza, infiniti, assorbirebbero tutta l'energia disponibile. Paul Ehrenfest nel 1911 la battezzò catastrofe ultravioletta.</p>
<h3>Il lato opposto</h3>
<p>Nel 1896 Wien aveva proposto, con argomenti in parte termodinamici e in parte empirici,</p>$$u_{\rm W}(\nu,T)=\frac{8\pi h\nu^3}{c^3}\,e^{-h\nu/kT}$$
<p>(qui scritta con le costanti che si usano oggi). Funziona per $h\nu\gg kT$ e fallisce nell'infrarosso lontano. Nell'autunno del 1900 Rubens e Kurlbaum misurarono proprio lì e trovarono $u\propto T$, come vuole Rayleigh-Jeans.</p>
<div class="uni"><h3>Che cosa la termodinamica sa già dire</h3><p>Comprimendo lentamente una cavità a specchi, ogni modo conserva il suo numero di mezze onde, quindi $\nu\propto1/L$. Per un oscillatore variato lentamente $E/\nu$ è un invariante adiabatico. La temperatura segue: $T\propto1/L$. Ne segue la <b>legge di spostamento</b> di Wien: $u(\nu,T)=\nu^3F(\nu/T)$. Una funzione di due variabili si riduce a una di una sola. Ma $F$ la termodinamica non la può trovare: serve una teoria microscopica, e deve contenere una costante nuova, perché $\nu/T$ non è un numero puro.</p></div>
<h3>L'interpolazione di Planck</h3>
<p>Planck ragionò sull'entropia $S$ di un oscillatore di energia $U$. La legge di Wien corrisponde a $\dfrac{\partial^2S}{\partial U^2}=-\dfrac{\text{cost}}{U}$, quella di Rayleigh-Jeans a $-\dfrac{\text{cost}}{U^2}$. Scelse la più semplice che le unisce:</p>$$\frac{\partial^2S}{\partial U^2}=-\frac{k}{U(h\nu+U)}$$
<div class="uni"><h3>Dall'entropia alla formula</h3><p>Integrando una volta, con $\partial S/\partial U=1/T$ e la condizione $1/T\to0$ per $U\to\infty$:</p>$$\frac1T=\frac{k}{h\nu}\ln\frac{h\nu+U}{U}\quad\Longrightarrow\quad U=\frac{h\nu}{e^{h\nu/kT}-1}$$<p>Moltiplicando per $8\pi\nu^2/c^3$ si ha la legge che presentò il 19 ottobre 1900. Era un'interpolazione fortunata. Per dimostrarla gli servirono altri due mesi e un'ipotesi che non gli piaceva.</p></div>
<div class="conto"><h3>Conto svolto</h3><p>Luce verde, $\nu=5{,}5\cdot10^{14}$ Hz, corpo a 1200 K. $h\nu/kT=\dfrac{6{,}626\cdot10^{-34}\cdot5{,}5\cdot10^{14}}{1{,}381\cdot10^{-23}\cdot1200}=22{,}0$. Rayleigh-Jeans sbaglia di un fattore $(e^{22}-1)/22\approx1{,}6\cdot10^8$: centosessanta milioni di volte.</p></div>`,
['Guarda la curva di Rayleigh-Jeans insieme ai punti. Dove va d\'accordo con la realtà?',['Alle frequenze basse','Alle frequenze alte','Da nessuna parte'],0,'A sinistra curva e punti coincidono. Lì i quanti sono piccoli rispetto a kT e non si notano.',{k:'r',f:.05}]);

L('nero','planck','gradini','L\'atto di disperazione','Due formule, ognuna giusta a metà. L\'idea che le unisce cambia la natura dell\'energia.',
R$`<p>Planck provò un'ipotesi che definì poi «un atto di disperazione». E se l'energia di un {{modo}} non potesse avere un valore qualsiasi? Se dovesse salire a <b>gradini</b>, tutti uguali, e più alti quanto più alta è la {{freq}}?</p>
<p>L'altezza del gradino la scrisse così:</p>$$E=h\,\nu$$
<p>$E$ è l'energia di un gradino, $\nu$ («nu») la frequenza, $h$ una costante nuova, oggi chiamata {{h|costante di Planck}}. Ogni gradino è un {{quanto}}.</p>
<h3>Perché i gradini salvano tutto</h3>
<p>Ricordi la regola di Boltzmann? Avere molta energia è raro. L'energia tipica che gira è kT.</p>
<ul><li><b>Gradini bassi</b> (frequenza bassa): kT basta per salirne tanti. La scala sembra una rampa, e il modo riceve in media kT, come prima.</li>
<li><b>Gradini alti</b> (frequenza alta): il primo passo costa molto più di kT. Quasi nessuno ci riesce, e il modo resta a zero.</li></ul>
<p>È come una macchinetta che accetta solo monete da due euro in un paese dove tutti hanno in tasca venti centesimi: non incassa niente. I modi ad alta frequenza sono tantissimi, ma sono <b>spenti</b>. La catastrofe non avviene.</p>
<p>Muovi il primo gradino nella figura e guarda la linea dorata, l'energia media vera: scende dalla linea azzurra fino quasi a zero.</p>
<div class="conto"><h3>Prova con i numeri</h3><p>Se il gradino vale 4,5 kT, l'oscillatore è a zero quasi 99 volte su 100. La media è 0,05 kT invece di 1: venti volte meno.</p></div>`,
R$`<p>Il 14 dicembre 1900 Planck presenta la derivazione. Un oscillatore di frequenza $\nu$ può avere solo le energie</p>$$E_n=n\,h\nu,\qquad n=0,1,2,\dots\qquad h=6{,}626\cdot10^{-34}\ \text{J·s}$$
<p>L'integrale dell'equipartizione diventa una somma. Poniamo $x=h\nu/kT$:</p>
$$\bar E=\frac{\sum_nnh\nu\,e^{-nx}}{\sum_ne^{-nx}}$$
<div class="uni"><h3>Le due somme</h3><p>Il denominatore è una serie geometrica: $Z=\sum_{n\ge0}e^{-nx}=\dfrac{1}{1-e^{-x}}$. Il numeratore si ottiene derivando, perché $\sum_nn\,e^{-nx}=-\dfrac{dZ}{dx}=\dfrac{e^{-x}}{(1-e^{-x})^2}$. Il rapporto è $\dfrac{e^{-x}}{1-e^{-x}}=\dfrac1{e^x-1}$.</p></div>
$$\bar E=\frac{h\nu}{e^{h\nu/kT}-1}$$
<p>Moltiplicando per la densità dei modi si ha la <b>legge di Planck</b>:</p>
$$u(\nu,T)=\frac{8\pi h\nu^3}{c^3}\,\frac{1}{e^{h\nu/kT}-1}$$
<h3>I due limiti</h3>
<ul><li>$h\nu\ll kT$: $e^x-1\approx x$, quindi $\bar E\to kT$. Si ritrova Rayleigh-Jeans. Il quanto è troppo piccolo per essere notato.</li>
<li>$h\nu\gg kT$: $\bar E\to h\nu\,e^{-h\nu/kT}$. Si ritrova Wien. I modi sono congelati.</li></ul>
<div class="fis"><h3>Che cosa vuol dire</h3><p>Il numero $\bar n=1/(e^{h\nu/kT}-1)$ è quanti quanti ci sono in media nel modo. Oggi lo leggiamo come numero medio di fotoni, e la formula è la distribuzione di Bose-Einstein: la ritroverai studiando le <a href="#identiche">particelle identiche</a>. E la scala a gradini uguali tornerà come soluzione esatta dell'<a href="#oscillatore">oscillatore quantistico</a>, con un mezzo quanto in più sul fondo che qui non cambia lo spettro.</p></div>
<div class="uni"><h3>Una precisazione storica</h3><p>Planck quantizzò l'energia degli oscillatori nelle pareti, non la luce, e contò le configurazioni con un metodo combinatorio. Non è chiaro se nel 1900 considerasse i gradini reali. Fu Einstein, nel 1905, a dire che la luce stessa è fatta di quanti.</p></div>
<div class="conto"><h3>Il congelamento della vibrazione</h3><p>La molecola N₂ vibra a $\nu=7{,}1\cdot10^{13}$ Hz: $h\nu=0{,}29$ eV. A 300 K $h\nu/kT\approx11$ e $\bar E/kT=11/(e^{11}-1)\approx2\cdot10^{-4}$. La vibrazione è spenta, e il calore specifico è $\tfrac52R$. Il campanello d'allarme di Maxwell è spiegato.</p></div>`,
['Alza il gradino fino a 4,5 kT. Che cosa fa l\'oscillatore per quasi tutto il tempo?',['Sale e scende di continuo','Resta a energia zero','Sta sul primo gradino'],1,'Il primo salto costa troppo. Un modo che non prende energia non emette luce, e la catastrofe sparisce.',{x:4.5}]);

L('nero','wien','wien','Leggere una stella','La formula c\'è. Ora la spremiamo: da lei escono il colore e la potenza di qualunque cosa calda.',
R$`<p>Dalla curva di Planck escono due regole semplici, che si possono usare subito.</p>
<h3>Prima regola: il colore</h3>
<p>Più un corpo è caldo, più corta è la {{lung}} del suo massimo. Il prodotto dei due numeri è sempre lo stesso:</p>$$\lambda_{\max}\cdot T=2898\ \mu\text{m}\cdot\text{K}$$
<p>Un micrometro (µm) è un millesimo di millimetro. È la <b>legge di Wien</b>, e funziona come un termometro a distanza: guardi il colore e sai la temperatura.</p>
<div class="conto"><h3>Prova con il Sole</h3><p>Il massimo cade a 0,502 µm. Temperatura: 2898 : 0,502 = 5773 kelvin. Nessuno ci ha mai messo un termometro.</p></div>
<h3>Seconda regola: la potenza</h3>
<p>L'energia emessa cresce come la temperatura <b>alla quarta potenza</b>. Raddoppi la temperatura e la potenza diventa 2 × 2 × 2 × 2 = 16 volte più grande. È la <b>legge di Stefan-Boltzmann</b>. Nella figura è l'area sotto la curva.</p>
<p>Betelgeuse, rossa, per ogni metro quadrato emette solo il 15% del Sole. Eppure è una delle stelle più luminose del cielo: ha tantissimi metri quadrati. Colore e luminosità insieme ti dicono quanto è <b>grande</b>.</p>
<p>E le lampadine a filamento? A 2700 K il massimo è nell'infrarosso: scaldano molto e illuminano poco. Per questo le abbiamo sostituite.</p>`,
R$`<p>La legge di Planck contiene, come conseguenze, le due leggi empiriche dell'Ottocento.</p>
<h3>Wien: dove cade il massimo</h3>
<p>Passiamo alla lunghezza d'onda. Da $\nu=c/\lambda$ segue $|d\nu|=c\,d\lambda/\lambda^2$, quindi</p>$$u_\lambda(\lambda,T)=\frac{8\pi hc}{\lambda^5}\,\frac{1}{e^{hc/\lambda kT}-1}$$
<p>Con $y=hc/\lambda kT$ la funzione è proporzionale a $y^5/(e^y-1)$. Annullando la derivata:</p>$$5\,(1-e^{-y})=y\quad\Longrightarrow\quad y=4{,}9651,\qquad \lambda_{\max}T=\frac{hc}{4{,}9651\,k}=2{,}898\cdot10^{-3}\ \text{m·K}$$
<div class="uni"><h3>Attenzione: il massimo dipende da come si misura</h3><p>Lo spettro per unità di <i>frequenza</i>, $u_\nu\propto x^3/(e^x-1)$, ha il massimo dove $3(1-e^{-x})=x$, cioè $x=2{,}821$: $\nu_{\max}/T=5{,}879\cdot10^{10}$ Hz/K. Per il Sole dà $3{,}39\cdot10^{14}$ Hz, che corrisponde a 883 nm, non a 502. Nessuna contraddizione: sono densità rispetto a variabili diverse, e il fattore $d\nu/d\lambda$ sposta il massimo. «Il colore più intenso del Sole» non è una domanda ben posta finché non si dice per unità di che cosa.</p></div>
<h3>Stefan-Boltzmann: l'energia totale</h3>
$$u(T)=\int_0^\infty\frac{8\pi h\nu^3}{c^3}\frac{d\nu}{e^{h\nu/kT}-1}=\frac{8\pi(kT)^4}{(hc)^3}\int_0^\infty\frac{x^3dx}{e^x-1}=\frac{8\pi^5k^4}{15\,h^3c^3}\,T^4$$
<div class="uni"><h3>L'integrale vale π⁴/15</h3><p>Scriviamo $\dfrac1{e^x-1}=\sum_{m\ge1}e^{-mx}$ e integriamo termine a termine. Con $t=mx$: $\int_0^\infty x^3e^{-mx}dx=\dfrac{1}{m^4}\int_0^\infty t^3e^{-t}dt=\dfrac{3!}{m^4}$. Resta $6\sum_m\dfrac1{m^4}=6\,\zeta(4)=6\cdot\dfrac{\pi^4}{90}=\dfrac{\pi^4}{15}\approx6{,}494$.</p></div>
<p>Il flusso che esce dal foro è $\frac c4u$, quindi</p>$$M=\sigma T^4,\qquad\sigma=\frac{2\pi^5k^4}{15\,h^3c^2}=5{,}670\cdot10^{-8}\ \frac{\text{W}}{\text{m}^2\text{K}^4}$$
<div class="fis"><h3>Che cosa vuol dire</h3><p>Dalle due costanti misurate, $\sigma$ e quella di Wien, si ricavano $h$ e $k$. Planck lo fece nel 1900 e da $k=R/N_A$ ottenne il numero di Avogadro e la carica dell'elettrone, con pochi per cento di errore. Un forno aveva pesato gli atomi.</p></div>
<div class="conto"><h3>Conto svolto: il raggio di Betelgeuse</h3><p>Dalla luminosità $L=4\pi R^2\sigma T^4$ segue $\dfrac{R}{R_\odot}=\sqrt{\dfrac{L}{L_\odot}}\left(\dfrac{T_\odot}{T}\right)^2$. Con $L\approx10^5L_\odot$ e $T=3600$ K: $316\cdot2{,}57\approx810$. Al posto del Sole arriverebbe oltre l'orbita di Marte. La luminosità è nota con un'incertezza notevole, quindi anche il raggio.</p></div>`,
['Una stella passa da 5000 a 10 000 kelvin. Quanta energia in più emette ogni metro quadrato?',['Il doppio','Quattro volte tanta','Sedici volte tanta'],2,'Quarta potenza: 2⁴ = 16. E il massimo della curva si sposta a metà della lunghezza d\'onda.',{q:'0',T:10000}]);

L('nero','cobe','cobe','Il corpo nero più grande','Una formula nata per i forni. La prova più bella che abbia mai superato arriva da tutto il cielo.',
R$`<p>Il cielo di notte sembra nero, ma non è vuoto. In ogni centimetro cubo, anche nella tua stanza, ci sono circa 400 granelli di luce che viaggiano da quasi quattordici miliardi di anni. È il {{fondo|fondo cosmico}}.</p>
<p>All'inizio l'universo era caldo e opaco, come l'interno di una fiamma. A 380 000 anni, raffreddato a circa 3000 kelvin, diventò trasparente e la luce partì. Da allora lo spazio si è allargato di 1100 volte, e con lui le onde: quella luce arancione oggi è una {{temp}} di appena <b>2,725 kelvin</b>.</p>
<h3>La prova</h3>
<p>Nel 1989 il satellite COBE la misurò per bene. I punti della figura sono le sue misure vere. La curva è la formula di Planck, con <b>una sola manopola</b>: la temperatura. Girala finché la curva passa per i punti.</p>
<p>Quando John Mather mostrò il grafico al congresso degli astronomi, nel gennaio 1990, la sala si alzò ad applaudire. Gli errori erano così piccoli che non si vedevano nel disegno: più sottili della linea.</p>
<p>Fermati un attimo su questo. Una formula inventata per capire un forno descrive la luce dell'intero universo neonato. L'universo è stato, ed è, un {{corponero}}.</p>`,
R$`<p>Nel 1965 Penzias e Wilson trovano un rumore di microonde che arriva da ogni direzione. È la radiazione emessa quando l'universo, a circa 3000 K, divenne trasparente. Lo strumento FIRAS del satellite COBE ne misurò lo spettro fra 2 e 21 onde per centimetro.</p>
<p>In quell'intervallo il risultato è uno spettro di Planck con $T=2{,}7255\pm0{,}0006$ K. Le deviazioni quadratiche medie sono inferiori a 50 parti per milione del valore di picco.</p>
<h3>Perché resta un corpo nero mentre si espande</h3>
<p>L'espansione allunga ogni onda: $\nu\to\nu/a$. Il numero di fotoni in ciascun modo non cambia. Poiché</p>$$\bar n=\frac{1}{e^{h\nu/kT}-1}$$<p>dipende solo dal rapporto $\nu/T$, una distribuzione di Planck resta di Planck, con $T\to T/a$. È la stessa invarianza adiabatica che stava dietro la legge di Wien. Non serve nessun contatto termico: lo spettro si conserva da solo.</p>
<div class="uni"><h3>Quanti fotoni ci sono</h3><p>La densità numerica è $n=\displaystyle\int_0^\infty\frac{8\pi\nu^2}{c^3}\frac{d\nu}{e^{h\nu/kT}-1}=16\pi\,\zeta(3)\left(\frac{kT}{hc}\right)^3$. Con $\zeta(3)=1{,}202$ e $T=2{,}725$ K si ottiene $4{,}1\cdot10^8$ per metro cubo, cioè 411 per centimetro cubo. Per ogni protone dell'universo ci sono più di un miliardo di fotoni del fondo.</p></div>
<div class="fis"><h3>Che cosa vuol dire</h3><p>Una miscela di gas a temperature diverse non darebbe uno spettro di Planck. L'accordo dice che l'universo primordiale era in equilibrio termico quasi perfetto. Le piccole differenze fra una direzione e l'altra, una parte su centomila, sono i semi delle galassie: secondo l'ipotesi più accreditata sono fluttuazioni quantistiche stirate dall'inflazione.</p></div>
<div class="conto"><h3>Da ricordare per l'ultima tappa</h3><p>Il cielo è a 2,725 K. Alla fine del viaggio confronteremo questo numero con la temperatura di un <a href="#hawking">buco nero</a>, e servirà per capire se cresce o evapora.</p></div>`,
['Quante manopole ha la curva dorata da regolare per farla passare per tutti i punti?',['Una: la temperatura','Due: temperatura e altezza','Una per ogni punto'],0,'Altezza e forma dipendono tutte dalla temperatura. È questo che rende la prova così severa.',{T:2.725}]);
