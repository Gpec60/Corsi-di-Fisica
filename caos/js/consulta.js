// Per esercitarsi e consultare: soluzioni svolte con calcolatore, esercizi, formulario, storia, libri
'use strict';
{
const R_ = String.raw;
// ---------- soluzioni: [titolo, prologo, passi, commento, cursori [chiave, nome, min, max, passo, valore, formato], funzione -> [numero, frase], tappa]
const SOL = [
  ['Da un equilibrio a un ciclo di due', 'La mappa dei conigli, $x_{n+1}=rx_n(1-x_n)$. Dove si ferma, e quando comincia a oscillare fra due valori?', [
    R_`Punto fisso: $x=rx(1-x)$, con $x\ne0$: $x^*=1-\dfrac1r$.`,
    R_`Una piccola deviazione si moltiplica a ogni passo per $f'(x^*)=r(1-2x^*)=2-r$. Si spegne se $|2-r|\lt1$, cioè $1\lt r\lt3$.`,
    R_`Ciclo di due: $f(f(x))=x$. È di quarto grado, ma due soluzioni le conosco già, $0$ e $x^*$. Divido per $x$ e per $x-x^*$ e resta $$r^2x^2-r(r+1)x+(r+1)=0$$`,
    R_`$$x_\pm=\frac{r+1\pm\sqrt{(r-3)(r+1)}}{2r}$$ Reali solo se $r\ge3$: nascono esattamente quando l'equilibrio si rompe.`,
    R_`Stabilità del ciclo: $f'(x_+)f'(x_-)=r^2\left(1-2(x_++x_-)+4x_+x_-\right)=4+2r-r^2$. Vale $1$ a $r=3$ e $-1$ a $r=1+\sqrt6=3{,}4495$, dove nasce il ciclo di quattro.`],
    R_`Il segno meno del moltiplicatore è la firma del raddoppio: la deviazione cambia lato a ogni passo, e quando smette di spegnersi il sistema rimbalza fra due posti.`,
    [['r', 'Crescita r', 1.05, 3.6, .001, 3.2, v => it(v, 3)]],
    s => { const r = s.r; return r <= 3 ? [it(1 - 1 / r, 4), `Equilibrio stabile: ogni deviazione si moltiplica per ${it(2 - r, 3)}.`] : [[1, -1].map(q => it((r + 1 + q * Math.sqrt((r - 3) * (r + 1))) / 2 / r, 4)).join(' e '), `Moltiplicatore del ciclo: ${it(4 + 2 * r - r * r, 3)}. ${4 + 2 * r - r * r > -1 ? 'Stabile.' : 'Instabile: si è già sdoppiato di nuovo.'}`]; }, 'conigli'],
  ['L\'esponente di Lyapunov a r = 4', 'L\'unico caso caotico della mappa dei conigli che si risolve per intero.', [
    R_`Cambio variabile: $x=\sin^2\left(\frac\pi2y\right)$, con $y$ fra 0 e 1.`,
    R_`$4x(1-x)=4\sin^2\cos^2=\sin^2(\pi y)$. Quindi in $y$ la mappa è la <b>tenda</b>: $y\to2y$ se $y\lt\frac12$, $y\to2-2y$ altrimenti.`,
    R_`La tenda ha pendenza $\pm2$ ovunque: ogni errore raddoppia a ogni passo, e $\lambda=\ln2=0{,}693$.`,
    R_`La tenda conserva la densità uniforme in $y$. Tornando a $x$: $$\rho(x)=\frac{dy}{dx}=\frac1{\pi\sqrt{x(1-x)}}$$`,
    R_`Controllo diretto: $\lambda=\int_0^1\ln|4(1-2x)|\,\rho(x)\,dx=\int_0^1\ln|4\cos\pi y|\,dy=\ln4-\ln2=\ln2$, usando $\int_0^1\ln|\cos\pi y|\,dy=-\ln2$.`],
    R_`Un esponente non dipende dalle coordinate scelte. Per gli altri valori di $r$ non c'è una formula: il calcolatore qui accanto fa la media di $\ln|r(1-2x)|$ su ventimila passi.`,
    [['r', 'Crescita r', 2.8, 4, .0005, 4, v => it(v, 4)]],
    s => { let x = .3123, S = 0; for (let i = 0; i < 500; i++) x = s.r * x * (1 - x); for (let i = 0; i < 20000; i++) { S += Math.log(Math.abs(s.r * (1 - 2 * x)) + 1e-15); x = s.r * x * (1 - x); if (x <= 0 || x >= 1) x = .3123; } const l = S / 20000; return ['λ = ' + it(l, 3), l > .002 ? `Caos: un errore raddoppia ogni ${it(Math.LN2 / l, 1)} passi.` : 'Ordine: gli errori si spengono.']; }, 'lyapunov'],
  ['Quando si accende la farfalla', 'I punti fermi delle equazioni di Lorenz, e il valore esatto in cui le due spirali smettono di essere stabili.', [
    R_`$\dot x=0$ dà $y=x$. $\dot z=0$ dà $z=x^2/b$. $\dot y=0$ dà $x(r-1-z)=0$.`,
    R_`Quindi l'origine, e per $r>1$ altri due punti: $C_\pm=\left(\pm\sqrt{b(r-1)},\ \pm\sqrt{b(r-1)},\ r-1\right)$.`,
    R_`Jacobiana in $C_+$, con $c=\sqrt{b(r-1)}$: $$J=\begin{pmatrix}-\sigma&\sigma&0\\1&-1&-c\\c&c&-b\end{pmatrix}$$`,
    R_`Polinomio caratteristico: $$\mu^3+(\sigma+b+1)\mu^2+b(\sigma+r)\mu+2b\sigma(r-1)=0$$`,
    R_`Si perde stabilità quando $\mu=\pm i\omega$. Sostituendo, parte reale e immaginaria danno $(\sigma+b+1)\,b(\sigma+r)=2b\sigma(r-1)$, cioè $$r_H=\frac{\sigma(\sigma+b+3)}{\sigma-b-1}$$`],
    R_`Con $\sigma=10$, $b=\frac83$: $r_H=24{,}74$. Ma l'attrattore strano esiste già da $24{,}06$: per un tratto convivono, e il finale dipende da dove si parte. È una biforcazione di Hopf <b>subcritica</b>: niente ciclo piccolo che cresce, si salta subito nel caos.`,
    [['s', 'σ', 4, 20, .1, 10, v => it(v, 1)], ['b', 'b', .5, 4, .01, 2.6667, v => it(v, 2)], ['r', 'r', 1.1, 60, .1, 28, v => it(v, 1)]],
    s => { const d = s.s - s.b - 1, H = d > 0 ? s.s * (s.s + s.b + 3) / d : Infinity; return [isFinite(H) ? 'r = ' + it(H, 2) : 'mai', `I due punti stanno a z = ${it(s.r - 1, 1)}, x = ±${it(Math.sqrt(s.b * (s.r - 1)), 2)}. Con r = ${it(s.r, 1)} sono ${s.r > H ? 'instabili' : 'stabili'}.`]; }, 'lorenz'],
  ['Fino a quando vale una previsione', 'Hai uno strumento con un certo errore e un sistema con un certo orologio. Quanto lontano vedi?', [
    R_`Un errore piccolo cresce come $\delta(t)=\delta_0e^{\lambda t}$.`,
    R_`La previsione è inutile quando $\delta$ arriva alla tolleranza $\Delta$: $$T=\frac1\lambda\ln\frac\Delta{\delta_0}$$`,
    R_`Se conosci il tempo di raddoppio $T_2$, allora $\lambda=\dfrac{\ln2}{T_2}$ e $T=T_2\log_2\dfrac\Delta{\delta_0}$.`,
    R_`Migliorare lo strumento di un fattore $k$ aggiunge $T_2\log_2k$: sempre lo stesso, da qualunque punto si parta.`],
    R_`Un fattore 1000 vale dieci raddoppi. Per l'atmosfera, con raddoppi di un giorno e mezzo, sono quindici giorni in teoria. In pratica molti di meno, perché gli errori piccoli stanno a scale piccole e lì raddoppiano in ore.`,
    [['d', 'Errore iniziale / tolleranza', -12, -.3, .1, -2, v => sci(10 ** v)], ['t', 'Tempo di raddoppio (giorni)', .1, 5, .1, 1.5, v => it(v, 1)], ['k', 'Strumento migliore di', 0, 6, .1, 3, v => it(10 ** v, 0) + ' volte']],
    s => [it(-s.d * Math.log2(10) * s.t, 1) + ' giorni', `Con lo strumento migliore: ${it((-s.d + s.k) * Math.log2(10) * s.t, 1)} giorni, ${it(s.k * Math.log2(10) * s.t, 1)} in più.`], 'previsione'],
  ['Risonanze che si toccano', 'Perché una luna a forma di patata non può ruotare tranquilla. Il criterio di Chirikov, su Iperione.', [
    R_`Equazione: $\ddot\theta+\dfrac{\omega_0^2}2\left(\dfrac ar\right)^3\sin2(\theta-f)=0$, con il tempo misurato in modo che $n=1$.`,
    R_`Vicino a $\dot\theta=p$, con $\gamma=\theta-pt$, medio sull'orbita: sopravvive solo un termine, $$\ddot\gamma+\frac{\omega_0^2}2H(p,e)\sin2\gamma=0$$`,
    R_`È un pendolo. L'energia $\frac12\dot\gamma^2-\frac{\omega_0^2}4H\cos2\gamma$ sulla separatrice dà la semiampiezza $\dot\gamma_{\max}=\omega_0\sqrt{|H|}$.`,
    R_`$H(1,e)\simeq1$ e $H\left(\frac32,e\right)\simeq\frac72e$. I centri distano $\frac12$.`,
    R_`Si toccano se $\omega_0+\omega_0\sqrt{\frac72e}\ge\frac12$: $$\omega_0^{RO}=\frac1{2+\sqrt{14e}}$$`],
    R_`Il criterio non è un teorema: confronta zone calcolate una per volta, come se le altre non ci fossero. Ma indovina l'ordine di grandezza quasi sempre, ed è servito a progettare acceleratori e a capire i plasmi.`,
    [['e', 'Eccentricità', 0, .3, .001, .1, v => it(v, 3)], ['w', 'Allungamento ω₀', .05, 1.2, .01, .89, v => it(v, 2)]],
    s => { const c = 1 / (2 + Math.sqrt(14 * s.e)); return ['ω₀ = ' + it(c, 3), s.w > c ? `Questa luna è ${it(s.w / c, 1)} volte oltre la soglia: le risonanze si sovrappongono, mare caotico.` : 'Questa luna è sotto la soglia: risonanze separate, con strisce sottili di caos ai bordi.']; }, 'iperione'],
  ['La dimensione di una forma fatta di copie', 'Una figura è l\'unione di copie più piccole di sé stessa. Quanto vale la dimensione, se le copie hanno grandezze diverse?', [
    R_`Sia $M(\ell)$ la «quantità» di figura in una copia di lato $\ell$. Se scala come $\ell^D$, l'intero di lato 1 è la somma delle copie: $$1=\sum_ir_i^D$$`,
    R_`Con $N$ copie uguali: $Nr^D=1$, cioè $D=\dfrac{\ln N}{\ln(1/r)}$.`,
    R_`Con copie diverse non c'è una formula, ma $\sum r_i^D$ è decrescente in $D$: la soluzione è unica e si trova per bisezione.`,
    R_`Esempio: due copie, $r_1=\frac12$ e $r_2=\frac14$. Con $x=2^{-D}$: $x+x^2=1$, $x=\dfrac{\sqrt5-1}2$. Quindi $D=\log_2\varphi=0{,}694$. Compare il rapporto aureo.`],
    R_`Vale come dimensione di Hausdorff se le copie non si sovrappongono (teorema di Moran, 1946; Hutchinson, 1981).`,
    [['n', 'Copie del primo tipo', 1, 9, 1, 4, v => it(v, 0)], ['r', 'Grandezza', .05, .9, .001, .3333, v => it(v, 3)], ['m', 'Copie del secondo tipo', 0, 9, 1, 0, v => it(v, 0)], ['q', 'Grandezza', .05, .9, .001, .25, v => it(v, 3)]],
    s => { let a = 0, b = 60; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; s.n * s.r ** m + s.m * s.q ** m > 1 ? a = m : b = m; } return ['D = ' + it(a, 3), a > 2 ? 'Più di 2: nel piano queste copie si sovrappongono per forza.' : a < 1 ? 'Meno di 1: è polvere.' : 'Fra una linea e una superficie.']; }, 'dimensione'],
  ['Quando le lucciole si accordano', 'La soglia di Kuramoto, ricavata senza approssimazioni per una distribuzione lorentziana.', [
    R_`Con $z=re^{i\psi}$ il campo medio, ogni lucciola obbedisce a $\dot\theta=\omega+\operatorname{Im}\left(Kze^{-i\theta}\right)$.`,
    R_`Per infinite lucciole uso la densità $f(\theta,\omega,t)=\dfrac{g(\omega)}{2\pi}\left(1+\sum_{n\ge1}\left[\alpha^ne^{in\theta}+\text{c.c.}\right]\right)$, con $\alpha(\omega,t)$ complesso (Ott e Antonsen).`,
    R_`L'equazione di continuità è soddisfatta se $\dot\alpha+i\omega\alpha+\dfrac K2\left(z\alpha^2-z^*\right)=0$.`,
    R_`$z^*=\int g(\omega)\,\alpha\,d\omega$. La lorentziana ha un polo in $\omega=-i\gamma$: chiudendo il cammino in basso, $z^*=\alpha(-i\gamma,t)$.`,
    R_`Sostituisco: $\dot r=\left(\dfrac K2-\gamma\right)r-\dfrac K2r^3$. Equilibri: $r=0$, e $$r=\sqrt{1-\frac{2\gamma}K}\quad\text{se }K>K_c=2\gamma$$`],
    R_`Vicino alla soglia $r\sim\sqrt{K-K_c}$: l'esponente $\frac12$ è quello di campo medio, lo stesso della magnetizzazione nel modello di Ising con interazioni a tutti.`,
    [['g', 'Diversità γ', .05, 2, .01, .5, v => it(v, 2)], ['K', 'Influenza K', 0, 6, .01, 2, v => it(v, 2)]],
    s => { const c = 2 * s.g; return ['soglia ' + it(c, 2), s.K > c ? `Accordo r = ${it(Math.sqrt(1 - c / s.K), 3)}, raggiunto in un tempo dell'ordine di ${it(2 / (s.K - c), 1)}.` : `Sotto la soglia: un accordo iniziale svanisce in un tempo ${it(2 / Math.max(.001, c - s.K), 1)}.`]; }, 'lucciole'],
  ['Quanto più in fretta deve correre l\'inibitore', 'Il modello più semplice che fa macchie di Turing nel senso stretto (Schnakenberg): $f=a-u+u^2v$, $g=b-u^2v$.', [
    R_`Stato uniforme: sommando, $u_0=a+b$; poi $v_0=\dfrac b{(a+b)^2}$.`,
    R_`Jacobiana: $$J=\begin{pmatrix}\dfrac{b-a}{a+b}&(a+b)^2\\[2mm]-\dfrac{2b}{a+b}&-(a+b)^2\end{pmatrix},\qquad\det J=(a+b)^2$$`,
    R_`Senza diffusione è stabile se la traccia è negativa: $b-a\lt(a+b)^3$. E $u$ è un attivatore se $b>a$.`,
    R_`Con $d=D_v/D_u$ la condizione di Turing è $d\,f_u+g_v>2\sqrt{d\det J}$.`,
    R_`È di secondo grado in $\sqrt d$: $$\sqrt{d_c}=\frac{\sqrt{\det J}+\sqrt{\det J-f_ug_v}}{f_u}$$`],
    R_`Con $a=0{,}1$ e $b=0{,}9$ viene $d_c=8{,}6$. Un rapporto così grande fra due molecole simili è difficile da ottenere, ed è la critica storica alla teoria. Nella chimica CIMA lo si ottiene legando l'attivatore a un gel che lo rallenta.`,
    [['a', 'a', 0, .5, .005, .1, v => it(v, 3)], ['b', 'b', .3, 2, .01, .9, v => it(v, 2)]],
    s => { const { a, b } = s, q = a + b, fu = (b - a) / q, gv = -q * q, D = q * q; if (fu <= 0) return ['nessuna', 'u non è un attivatore: niente macchie.']; if (fu + gv >= 0) return ['oscilla', 'Già senza diffusione lo stato uniforme è instabile: pulsa.']; const r = (Math.sqrt(D) + Math.sqrt(D - fu * gv)) / fu, d = r * r, k = Math.sqrt((d * fu + gv) / 2 / d); return [it(d, 1) + ' volte', `Distanza fra le macchie alla soglia: ${it(2 * PI / k, 1)}, in unità di √(Dᵤ·tempo di reazione).`]; }, 'turing']];

// ---------- esercizi: [chiave, testo, risposta, unità, passi, tappa]
const EX = [
  ['log', 'Conigli: $r=2$ e quest\'anno $x=0{,}25$. Quanto vale $x$ l\'anno prossimo?', .375, '', ['$x_{n+1}=rx_n(1-x_n)$.', '$2\\cdot0{,}25\\cdot0{,}75$.'], 'conigli'],
  ['fis', 'Con $r=3{,}2$, a quale valore di $x$ i conigli sono in equilibrio (anche se instabile)?', .6875, '', ['$x^*=1-1/r$.'], 'conigli'],
  ['mul', 'Con $r=3{,}4$, per quanto si moltiplica a ogni passo una piccola deviazione dall\'equilibrio?', -1.4, '', ['$f\'(x^*)=2-r$.', 'Il segno meno vuol dire che cambia lato.'], 'conigli'],
  ['fei', 'I primi due raddoppi sono a $r=3$ e $r=3{,}4495$. Con il rapporto di Feigenbaum 4,669, quanto dista il terzo dal secondo?', .0963, '', ['Ogni distanza è la precedente divisa per 4,669.', '$0{,}4495/4{,}669$. Il valore vero è 0,0946: il rapporto si raggiunge solo al limite.'], 'feigenbaum'],
  ['rad', 'Un errore raddoppia a ogni passo e parte da un milionesimo. Dopo quanti passi vale circa 1?', 20, 'passi', ['$2^n=10^6$.', '$n=6/\\log_{10}2=19{,}9$.'], 'impasto'],
  ['set', 'Mappa del raddoppio, $x\\to2x$ togliendo la parte intera. Partendo da $x=1/7$, dopo quanti passi si torna a $1/7$?', 3, 'passi', ['$1/7\\to2/7\\to4/7\\to8/7$.', 'Tolgo 1: $8/7-1=1/7$.'], 'impasto'],
  ['lya', 'Lorenz ha $\\lambda=0{,}906$. In quanto tempo un errore passa da $10^{-6}$ a 10?', 17.79, '', ['$T=\\ln(\\Delta/\\delta_0)/\\lambda$.', '$\\ln10^7=16{,}12$.'], 'farfalla'],
  ['mig', 'Sempre Lorenz: con uno strumento 1000 volte migliore, quanto tempo di previsione si guadagna?', 7.62, '', ['$\\ln1000/\\lambda$.', '$6{,}908/0{,}906$.'], 'previsione'],
  ['fer', 'Lorenz con $r=28$ e $b=8/3$. A che altezza $z$ stanno i centri delle due ali?', 27, '', ['$\\dot y=0$ con $y=x\\ne0$: $r-1-z=0$.'], 'lorenz'],
  ['xce', 'E quanto vale $x$ nel centro dell\'ala destra?', 8.485, '', ['$z=x^2/b$.', '$x=\\sqrt{72}$.'], 'lorenz'],
  ['vol', 'In Lorenz ogni volume si contrae come $e^{-13{,}67\\,t}$. In quanto tempo si riduce a un milionesimo?', 1.011, '', ['$13{,}67\\,t=\\ln10^6$.', '$13{,}82/13{,}67$.'], 'lorenz'],
  ['hen', 'La mappa di Hénon moltiplica ogni area per 0,3. Dopo 4 passi, che percentuale resta?', .81, '%', ['$0{,}3^4=0{,}0081$.'], 'henon'],
  ['he2', 'Hénon ha $\\lambda_1=0{,}419$. Quanto vale $\\lambda_2$?', -1.623, '', ['La somma è il logaritmo del fattore di area: $\\ln0{,}3=-1{,}204$.', '$-1{,}204-0{,}419$.'], 'henon'],
  ['kay', 'Con quei due esponenti, quanto vale la dimensione di Kaplan-Yorke di Hénon?', 1.258, '', ['$D=1+\\lambda_1/|\\lambda_2|$.'], 'dimensione'],
  ['bil', 'In un biliardo rotondo di raggio 1 una palla passa sempre a 0,6 dal centro. Quanto è lungo ogni tratto fra due rimbalzi?', 1.6, '', ['Mezzo tratto, distanza dal centro e raggio fanno un triangolo rettangolo.', '$2\\sqrt{1-0{,}36}$.'], 'biliardo'],
  ['chi', 'Nella mappa standard la risonanza principale è larga $4\\sqrt K$. Quanto vale con $K=0{,}25$?', 2, '', ['$\\sqrt{0{,}25}=0{,}5$.'], 'kam'],
  ['sol', 'I pianeti interni hanno un tempo di Lyapunov di 5 milioni di anni. Un errore di 15 metri quando diventa di 150 milioni di chilometri?', 115, 'milioni di anni', ['Il fattore è $1{,}5\\cdot10^{11}/15=10^{10}$.', '$\\ln10^{10}=23{,}03$.'], 'trecorpi'],
  ['ipe', 'Con eccentricità 0,1, da quale $\\omega_0$ in poi le risonanze di una luna si sovrappongono?', .3142, '', ['$1/(2+\\sqrt{14e})$.', '$\\sqrt{1{,}4}=1{,}183$.'], 'iperione'],
  ['gat', 'Il gatto da 124 punti torna ogni 15 passi. Dopo 47 passi è uguale a com\'era dopo quanti passi?', 2, '', ['$47=3\\cdot15+2$.'], 'gatto'],
  ['koc', 'Una linea lunga 1 e la regola di Koch. Quanto è lunga dopo 5 ripetizioni?', 4.214, '', ['$(4/3)^5$.'], 'costa'],
  ['fio', 'Un fiocco di neve nasce da un triangolo di area 5. Quale area ha alla fine?', 8, '', ['$A=\\frac85A_0$.'], 'costa'],
  ['tap', 'Il tappeto di Sierpiński: 8 copie ridotte a un terzo. Che dimensione ha?', 1.893, '', ['$8\\cdot3^{-D}=1$.', '$\\ln8/\\ln3$.'], 'dimensione'],
  ['man', 'Con $c=1$, quanto vale $z_3$ nella regola di Mandelbrot ($z_0=0$)?', 5, '', ['$0\\to1\\to2\\to5$.'], 'mandelbrot'],
  ['car', 'Quanto vale il punto più a destra della cardioide di Mandelbrot?', .25, '', ['$c=\\frac{e^{i\\varphi}}2-\\frac{e^{2i\\varphi}}4$ con $\\varphi=0$.'], 'mandelbrot'],
  ['ter', 'In un\'area ci sono 15 terremoti di magnitudo almeno 7 all\'anno. Con la legge di Gutenberg-Richter e $b=1$, quanti di magnitudo almeno 8?', 1.5, '', ['Un grado in più: dieci volte meno.'], 'sabbia'],
  ['kur', 'Lucciole con $\\gamma=0{,}5$ e $K=2$. Quanto vale l\'accordo $r$?', .7071, '', ['$r=\\sqrt{1-2\\gamma/K}$.', '$\\sqrt{0{,}5}$.'], 'lucciole'],
  ['gsc', 'Gray-Scott con $k=0{,}06$ e $F=0{,}04$. Quanto vale $4(F+k)^2$, la quantità da confrontare con $F$?', .04, '', ['$0{,}1^2=0{,}01$.', 'È esattamente uguale a $F$: siamo sulla soglia.'], 'turing'],
  ['epi', 'Una rete con $\\langle k\\rangle=4$ e $\\langle k^2\\rangle=28$, e probabilità di trasmissione 0,2 per legame. Quanti nuovi malati fa in media ogni malato?', 1.2, '', ['$R=T(\\langle k^2\\rangle-\\langle k\\rangle)/\\langle k\\rangle$.', '$0{,}2\\cdot24/4$.'], 'reti'],
  ['cif', 'Un sistema si prevede per 12 giorni conoscendo 6 cifre esatte. Quante cifre servono per 30 giorni?', 15, 'cifre', ['La durata è proporzionale al numero di cifre.', '$6\\cdot30/12$.'], 'confini']];

const FORM = [
  ['Una variabile che si ripete', [['Mappa logistica', R_`x_{n+1}=rx_n(1-x_n)`], ['Stabilità', R_`|f'(x^*)|\lt1`], ['Ciclo di periodo p', R_`\left|\prod_{i=1}^pf'(x_i)\right|\lt1`], ['Feigenbaum', R_`\delta=4{,}669\,201\ldots,\quad\alpha=2{,}502\,907\ldots`], ['Accumulazione', R_`r_\infty=3{,}569\,945\,67\ldots`], ['Densità a r = 4', R_`\rho(x)=\frac1{\pi\sqrt{x(1-x)}}`]]],
  ['Misurare il caos', [['Lyapunov, mappe', R_`\lambda=\lim\frac1n\sum_{i\lt n}\ln|f'(x_i)|`], ['Lyapunov, flussi', R_`\lambda=\lim_{t\to\infty}\lim_{\delta_0\to0}\frac1t\ln\frac{|\delta(t)|}{|\delta_0|}`], ['Orizzonte', R_`T=\frac1\lambda\ln\frac\Delta{\delta_0}`], ['Somma', R_`\sum_i\lambda_i=\langle\nabla\cdot\mathbf f\rangle`], ['Kaplan e Yorke', R_`D=j+\frac{\sum_{i\le j}\lambda_i}{|\lambda_{j+1}|}`], ['Pesin', R_`h_{KS}\le\sum_{\lambda_i>0}\lambda_i`]]],
  ['Attrattori', [['Lorenz', ATTR.lorenz.eq], ['Rössler', ATTR.rossler.eq], ['Hénon', R_`x'=1-1{,}4x^2+y,\quad y'=0{,}3x`], ['Soglia di Lorenz', R_`r_H=\frac{\sigma(\sigma+b+3)}{\sigma-b-1}`], ['Van der Pol', R_`\ddot x-\mu(1-x^2)\dot x+x=0`]]],
  ['Senza attrito', [['Hamilton', R_`\dot q=\frac{\partial H}{\partial p},\quad\dot p=-\frac{\partial H}{\partial q}`], ['Mappa standard', R_`p'=p+K\sin\theta,\ \theta'=\theta+p'`], ['Ultimo muro', R_`K_c=0{,}971\,635\ldots`], ['Diofantea', R_`|\mathbf k\cdot\boldsymbol\omega|\ge\gamma|\mathbf k|^{-\nu}`], ['Chirikov', R_`\Delta_1+\Delta_2\ge|p_1-p_2|`], ['Gatto', R_`\begin{pmatrix}1&1\\1&2\end{pmatrix},\ \lambda=\ln\frac{3+\sqrt5}2`]]],
  ['Frattali', [['Moran', R_`\sum_ir_i^D=1`], ['Scatole', R_`D_0=\lim_{\varepsilon\to0}\frac{\ln N(\varepsilon)}{\ln1/\varepsilon}`], ['Rényi', R_`D_q=\frac1{q-1}\lim\frac{\ln\sum p_i^q}{\ln\varepsilon}`], ['Mandelbrot', R_`z_{n+1}=z_n^2+c,\ z_0=0`], ['Distanza dal bordo', R_`d\simeq\frac{2|z|\ln|z|}{|dz/dc|}`], ['Incertezza', R_`f(\varepsilon)\sim\varepsilon^{D-D_{bordo}}`]]],
  ['Sistemi complessi', [['Kuramoto', R_`K_c=\frac2{\pi g(0)}`], ['Vicsek', R_`\Phi=\frac1N\Big|\sum_i\hat{\mathbf v}_i\Big|`], ['Turing', R_`D_vf_u+D_ug_v>2\sqrt{D_uD_v\det J}`], ['Epidemia', R_`R=T\,\frac{\langle k^2\rangle-\langle k\rangle}{\langle k\rangle}`], ['Barabási e Albert', R_`P(k)=2m^2k^{-3}`], ['Gutenberg e Richter', R_`\log_{10}N(\ge M)=a-bM`]]]];

const STORIA = [
  ['1814', 'L\'intelligenza di Laplace', 'Chi conoscesse posizione e velocità di ogni cosa vedrebbe tutto il futuro. È vero, se le conosce con precisione infinita.', 'previsione', 0],
  ['1887-90', 'Il premio del re di Svezia', 'Henri Poincaré vince, trova un errore, ritira le copie, e correggendolo incontra il caos.', 'trecorpi', 1],
  ['1892', 'Lyapunov', 'La tesi di Aleksandr Lyapunov sulla stabilità del moto. I suoi esponenti serviranno settant\'anni dopo.', 'lyapunov', 0],
  ['1918-19', 'Julia e Fatou', 'Descrivono forme che nessuno potrà vedere per sessant\'anni.', 'julia', 0],
  ['1927', 'Rumore irregolare', 'Balthasar van der Pol, con una lampada al neon e un condensatore, sente nella cornetta un rumore fra una frequenza agganciata e l\'altra. Lo annota come fenomeno secondario.', 'ciclo', 0],
  ['1952', 'Le macchie di Turing', 'La base chimica della morfogenesi. Quasi nessuno la legge.', 'turing', 1],
  ['1954-63', 'KAM', 'Kolmogorov lo annuncia ad Amsterdam, Arnold e Moser lo dimostrano: l\'ordine resiste ai piccoli disturbi.', 'kam', 1],
  ['1955', 'Fermi, Pasta, Ulam e Tsingou', 'A Los Alamos simulano una fila di molle. Si aspettano che l\'energia si mescoli. Invece torna indietro. I programmi li scrive Mary Tsingou.', 'gatto', 0],
  ['1961-63', 'La farfalla', 'Edward Lorenz ricopia 0,506 al posto di 0,506127 e va a prendere un caffè. Al ritorno il tempo è un altro. I calcoli sono di Ellen Fetter e Margaret Hamilton.', 'farfalla', 1],
  ['1963', 'Il biliardo di Sinai', 'Yakov Sinai annuncia che le sfere che si urtano sono ergodiche. La dimostrazione per il biliardo esce nel 1970.', 'biliardo', 0],
  ['1964-75', 'Periodo tre', 'Šarkovskij in Ucraina ordina tutti i periodi. Undici anni dopo Li e Yorke, senza saperlo, riscoprono un caso e danno al caos il suo nome.', 'finestre', 0],
  ['1970', 'Il gioco della vita', 'John Conway lo prova con pedine sul pavimento. Martin Gardner lo pubblica, e i calcolatori di mezzo mondo smettono di lavorare.', 'vita', 0],
  ['1971', 'Attrattori strani', 'Ruelle e Takens propongono che la turbolenza nasca così, e inventano il nome.', 'lorenz', 0],
  ['1975', 'La parola frattale', 'Benoît Mandelbrot la conia. Cinque anni dopo, all\'IBM, vede per la prima volta l\'insieme che porta il suo nome.', 'mandelbrot', 1],
  ['1975', 'Kuramoto', 'Poche pagine in un convegno: la sincronia ha una soglia.', 'lucciole', 0],
  ['1975-78', 'Una calcolatrice tascabile', 'Mitchell Feigenbaum calcola a mano i raddoppi con una HP-65 e trova 4,669. L\'articolo viene rifiutato due volte.', 'feigenbaum', 1],
  ['1980-82', 'La prova in laboratorio', 'Albert Libchaber mette elio liquido in una cella di pochi millimetri e vede i raddoppi. Il rapporto torna.', 'convezione', 0],
  ['1984', 'Iperione', 'Wisdom, Peale e Mignard dicono che quella luna ruzzola. Le osservazioni confermano.', 'iperione', 0],
  ['1987', 'La sabbia', 'Bak, Tang e Wiesenfeld: il punto critico può essere un posto dove si arriva da soli.', 'sabbia', 0],
  ['1998-99', 'Le reti', 'Watts e Strogatz, poi Barabási e Albert.', 'reti', 0],
  ['2002', 'La farfalla esiste', 'Warwick Tucker dimostra, con il calcolatore e l\'aritmetica degli intervalli, che l\'attrattore di Lorenz è davvero strano. Era il quattordicesimo problema di Smale.', 'lorenz', 1],
  ['2008', 'Sette vicini', 'Il gruppo romano misura in tre dimensioni gli stormi sopra Termini.', 'stormi', 0],
  ['2021', 'Un Nobel per la complessità', 'A Giorgio Parisi, per il disordine e le fluttuazioni nei sistemi complessi, insieme a Syukuro Manabe e Klaus Hasselmann, per il clima.', 'stormi', 1],
  ['2023-25', 'Macchine che prevedono', 'Reti neurali addestrate su quarant\'anni di meteo raggiungono i migliori modelli di fisica, in pochi minuti di calcolo.', 'confini', 0]];

const LIBRI = [
  ['Per cominciare', [
    ['James Gleick', 'Caos. La nascita di una nuova scienza', 'La storia raccontata come un romanzo, con i protagonisti ancora in giro. Rizzoli.'],
    ['Giorgio Parisi', 'In un volo di storni', 'Le meraviglie dei sistemi complessi, dal premio Nobel che è salito sul tetto a fotografarle. Rizzoli.'],
    ['Steven Strogatz', 'Sincronia', 'Lucciole, cuori, orbite e il ponte di Londra. Rizzoli.'],
    ['David Ruelle', 'Caso e caos', 'Breve e ironico, da chi ha inventato gli attrattori strani. Bollati Boringhieri.']]],
  ['Il corso vero', [
    ['Steven Strogatz', 'Nonlinear Dynamics and Chaos', 'Il libro da cui partire: chiarissimo, con centinaia di esercizi. L\'ordine delle prime parti di questo corso gli deve molto. In inglese.'],
    ['Massimo Cencini, Fabio Cecconi, Angelo Vulpiani', 'Chaos: From Simple Models to Complex Systems', 'Dalla scuola romana, con molta meccanica statistica. In inglese, World Scientific.'],
    ['Edward Ott', 'Chaos in Dynamical Systems', 'Il riferimento per i fisici: dimensioni, bacini, controllo. In inglese, Cambridge.'],
    ['Predrag Cvitanović e altri', 'Chaos: Classical and Quantum', 'Un manuale intero, gratuito, su chaosbook.org.']]],
  ['Frattali', [
    ['Benoît Mandelbrot', 'Gli oggetti frattali', 'L\'originale, breve. Einaudi.'],
    ['Kenneth Falconer', 'Fractal Geometry', 'Le dimensioni, con le dimostrazioni. In inglese, Wiley.'],
    ['John Milnor', 'Dynamics in One Complex Variable', 'Julia, Fatou e Mandelbrot da una medaglia Fields. In inglese, Princeton.']]],
  ['Sistemi complessi', [
    ['Melanie Mitchell', 'Complexity: A Guided Tour', 'Una panoramica onesta, che dice anche che cosa non funziona. In inglese, Oxford.'],
    ['Albert-László Barabási', 'Network Science', 'Le reti, con figure bellissime, gratuito in rete.'],
    ['James D. Murray', 'Mathematical Biology', 'Macchie, epidemie, popolazioni. Il secondo volume è quasi tutto su Turing. In inglese, Springer.']]]];

const tappa = id => { const l = LEZ.find(x => x.id === id); return `<a href="#${id}">${l ? l.t : 'Soluzioni svolte'}</a>`; };
const apre = (h, p) => `<div class="band"><div class="in"><h1>${h}</h1><p>${p}</p>`;
$('parole').insertAdjacentHTML('beforebegin',
  `<section id="soluzioni" hidden>${apre('Soluzioni svolte', 'Otto problemi veri, dalla prima riga al risultato. A destra di ognuno c\'è un calcolatore: cambia i numeri e guarda che cosa succede.')}</div></div>${SOL.map((s, i) => `<div class="band sol"><div class="in"><h2>${s[0]}</h2><div><p>${s[1]}</p><ol>${s[2].map(p => `<li>${p}</li>`).join('')}</ol><p>${s[3]}</p><p>Tappa collegata: ${tappa(s[6])}.</p></div><aside data-s="${i}">${s[4].map(v => `<label for="s${i}${v[0]}">${v[1]}: <span class="v"></span></label><input type="range" id="s${i}${v[0]}" data-k="${v[0]}" min="${v[2]}" max="${v[3]}" step="${v[4]}" value="${v[5]}">`).join('')}<output aria-live="polite"></output><p class="n"></p></aside></div></div>`).join('')}</section>`
  + `<section id="esercizi" hidden>${apre('Esercizi', 'Dal più facile al più difficile. Scrivi solo il numero, con la virgola o con il punto: va bene un\'approssimazione entro il 2%. Se ti blocchi, scopri un passo alla volta.')}<p id="punti" aria-live="polite"></p><div id="prog"><i></i></div><div id="exs">${EX.map(e => `<div class="ex" data-e="${e[0]}"><div><p>${e[1]}</p><ol class="passi" hidden>${e[4].map(x => `<li hidden>${x}</li>`).join('')}</ol><div class="seg"><button type="button" class="pss">Mostra un passo</button></div><p>Ripassa: ${tappa(e[5])}</p></div><div><form><input type="text" autocomplete="off" aria-label="La tua risposta" placeholder="${e[3] ? 'in ' + e[3] : 'un numero'}"><button>Controlla</button></form><p class="r" aria-live="polite"></p></div></div>`).join('')}</div></div></div></section>`
  + `<section id="formule" hidden>${apre('Tutto in una pagina', 'Le formule del corso, una accanto all\'altra.')}${FORM.map(([n, f]) => `<h2>${n}</h2><div class="reg">${f.map(([a, b]) => `<div><b>${a}</b>$$${b}$$</div>`).join('')}</div>`).join('')}</div></div></section>`
  + `<section id="storia" hidden>${apre('Un po\' di storia', 'Il caos è stato scoperto molte volte, e quasi sempre da qualcuno che cercava altro.')}${STORIA.map(([a, t, x, l, gr]) => `<div class="anno${gr ? ' g' : ''}"><b>${a}</b><div><h3>${t}</h3><p>${x}</p><p>${tappa(l)}</p></div></div>`).join('')}</div></div></section>`);
$('parole').insertAdjacentHTML('afterend', `<section id="libri" hidden>${apre('I libri', 'Dove andare dopo, dal più semplice al più impegnativo.')}<div class="lib">${LIBRI.map(([n, l]) => `<h3>${n}</h3>${l.map(([a, t, d]) => `<div><b>${t}</b><span>${a}</span><small>${d}</small></div>`).join('')}`).join('')}</div></div></div></section>`);

// calcolatori delle soluzioni
tutti('#soluzioni aside').forEach(a => { const S = SOL[a.dataset.s], conto = () => { const s = {}; S[4].forEach((v, i) => { const e = a.querySelectorAll('input')[i]; s[v[0]] = +e.value; a.querySelectorAll('.v')[i].textContent = v[6](+e.value); }); const [n, t] = S[5](s); a.querySelector('output').textContent = n; a.querySelector('.n').textContent = t; }; a.oninput = conto; conto(); });

// esercizi: quelli risolti restano segnati
let fatti = {}; try { fatti = JSON.parse(localStorage.getItem('cao-esercizi')) || {}; } catch (e) { /* senza memoria */ }
const punti = () => { const n = EX.filter(e => fatti[e[0]]).length; $('punti').textContent = `${n} su ${EX.length} risolti`; $('prog').firstElementChild.style.width = n / EX.length * 100 + '%'; };
tutti('#exs .ex').forEach(d => {
  const e = EX.find(x => x[0] === d.dataset.e), r = d.querySelector('.r'), passi = d.querySelector('.passi'), b = d.querySelector('.pss'); if (fatti[e[0]]) r.textContent = 'Già risolto.';
  b.onclick = () => { passi.hidden = false; const n = passi.querySelector('li[hidden]'); if (n) n.hidden = false; if (!passi.querySelector('li[hidden]')) b.hidden = true; };
  d.querySelector('form').onsubmit = ev => { ev.preventDefault(); const t = d.querySelector('input').value.trim().replace(/\s/g, '').replace('−', '-').replace(',', '.'), v = parseFloat(t); if (!t || !isFinite(v)) { r.textContent = 'Scrivi un numero.'; return; } const ok = Math.abs(v - e[2]) <= Math.abs(e[2]) * .02 + 1e-9; r.textContent = ok ? 'Giusto.' : vic(Math.abs(v / e[2]), 10, .3) || vic(Math.abs(v / e[2]), .1, .003) ? 'Le cifre ci sono, controlla la virgola.' : 'Non ancora. Prova a scoprire un passo.'; if (ok) { fatti[e[0]] = 1; try { localStorage.setItem('cao-esercizi', JSON.stringify(fatti)); } catch (x) { /* senza memoria */ } punti(); } };
});
punti();
// quello che si sta scrivendo resta, anche se la pagina si ricarica
const CB = 'cao-bozze'; let bz = {}; try { bz = JSON.parse(sessionStorage.getItem(CB)) || {}; } catch (e) { /* senza memoria */ }
tutti('#exs .ex').forEach(d => { const i = d.querySelector('input'), k = d.dataset.e; if (bz[k]) i.value = bz[k]; i.addEventListener('input', () => { bz[k] = i.value; try { sessionStorage.setItem(CB, JSON.stringify(bz)); } catch (e) { /* senza memoria */ } }); });
}
