// Per esercitarsi e consultare: soluzioni svolte con calcolatore, esercizi, mappa degli attrezzi, formulario, storia, libri
'use strict';
{
const R_ = String.raw;
const sci = v => { const e = Math.floor(Math.log10(v) + 1e-9), m = v / 10 ** e; return e > -3 ? it(v, 4) : `${it(m, 1)}·10${[...String(e)].map(c => "⁰¹²³⁴⁵⁶⁷⁸⁹"[c] || "⁻").join("")}`; };
// ---------- soluzioni: [titolo, prologo, passi, commento, cursori [chiave, nome, min, max, passo, valore, formato], funzione -> [numero, frase], tappa]
const g2 = v => it(v, 2), SOL = [
  ['Diagonalizzare una matrice', 'La matrice simmetrica più piccola che non è già diagonale. Autovalori, autovettori, e una potenza qualunque senza moltiplicare niente.', [
    R_`$$A=\begin{pmatrix}a&b\\b&d\end{pmatrix}$$ Cerco $v\ne0$ con $Av=\lambda v$, cioè $(A-\lambda\mathbb 1)v=0$. Serve una matrice che schiaccia: $\det(A-\lambda\mathbb 1)=0$.`,
    R_`$(a-\lambda)(d-\lambda)-b^2=0$, cioè $\lambda^2-(a+d)\lambda+(ad-b^2)=0$. I coefficienti sono traccia e determinante.`,
    R_`$$\lambda_\pm=\frac{a+d}2\pm\sqrt{\left(\frac{a-d}2\right)^2+b^2}$$ Sotto radice c'è una somma di quadrati: gli autovalori sono sempre reali.`,
    R_`La prima riga dà $(a-\lambda)x+by=0$, quindi $v_\pm\propto(b,\ \lambda_\pm-a)$. Il prodotto interno è $b^2+(\lambda_+-a)(\lambda_--a)=b^2-b^2=0$: perpendicolari.`,
    R_`Con $P$ la matrice degli autovettori normalizzati in colonna: $$A=P\begin{pmatrix}\lambda_+&0\\0&\lambda_-\end{pmatrix}P^T,\qquad A^n=P\begin{pmatrix}\lambda_+^n&0\\0&\lambda_-^n\end{pmatrix}P^T$$`],
    R_`È il sistema a due livelli della meccanica quantistica: $a$ e $d$ sono le energie, $b$ l'accoppiamento. Anche se $a=d$, i due livelli si separano di $2|b|$: non si incrociano mai.`,
    [['a', 'a', -3, 3, .05, 2, g2], ['b', 'b', -3, 3, .05, 1, g2], ['d', 'd', -3, 3, .05, 0, g2]],
    s => { const m = (s.a + s.d) / 2, r = Math.hypot((s.a - s.d) / 2, s.b); return [`${it(m + r, 3)} e ${it(m - r, 3)}`, `Traccia ${g2(s.a + s.d)}, determinante ${g2(s.a * s.d - s.b * s.b)}. Il primo asse sta a ${it(.5 * Math.atan2(2 * s.b, s.a - s.d) * 180 / PI, 1)}° dall'orizzontale.`]; }, 'autovettori'],
  ['La campana di Gauss', 'L\'integrale più usato di tutta la fisica. La primitiva non si può scrivere con funzioni note, l\'area sì.', [
    R_`$I=\int_{-\infty}^\infty e^{-ax^2}dx$. Da solo non si sa fare. Il trucco è farne <b>due</b>: $$I^2=\int\!\!\int e^{-a(x^2+y^2)}\,dx\,dy$$`,
    R_`Nel piano la funzione è rotonda. In coordinate polari $dx\,dy=r\,dr\,d\theta$: la $r$ è il determinante della jacobiana.`,
    R_`$$I^2=2\pi\int_0^\infty e^{-ar^2}r\,dr=2\pi\cdot\frac1{2a}=\frac\pi a$$ Quella $r$ in più è esattamente ciò che mancava per integrare.`,
    R_`$I=\sqrt{\dfrac\pi a}$. Con un termine lineare completo il quadrato: $-ax^2+bx=-a\left(x-\frac b{2a}\right)^2+\frac{b^2}{4a}$, e $$\int_{-\infty}^\infty e^{-ax^2+bx}dx=\sqrt{\frac\pi a}\ e^{b^2/4a}$$`,
    R_`Derivando rispetto ad $a$: $\int x^2e^{-ax^2}dx=\frac1{2a}\sqrt{\frac\pi a}$. In $n$ dimensioni, con una matrice simmetrica positiva $A$: $\int e^{-x^TAx}d^nx=\dfrac{\pi^{n/2}}{\sqrt{\det A}}$.`],
    R_`Con $b=ik$ è la trasformata di Fourier di una campana: un'altra campana. Con infinite variabili è la teoria dei campi liberi.`,
    [['a', 'a', .1, 5, .05, 1, g2], ['b', 'b', -3, 3, .05, 0, g2]],
    s => ['I = ' + it(Math.sqrt(PI / s.a) * Math.exp(s.b ** 2 / 4 / s.a), 4), `Centro in x = ${g2(s.b / 2 / s.a)}. Larghezza (scarto quadratico medio) ${it(1 / Math.sqrt(2 * s.a), 3)}.`], 'integrale'],
  ['Un integrale reale, passando dai complessi', 'Due poli sopra l\'asse, due residui, nessuna primitiva.', [
    R_`$$I=\int_{-\infty}^\infty\frac{dx}{(x^2+a^2)(x^2+b^2)},\qquad a,b>0,\ a\ne b$$`,
    R_`Chiudo il cammino con una mezza circonferenza di raggio $R$ in alto. Lì la funzione vale circa $R^{-4}$ e l'arco è lungo $\pi R$: contributo $\sim R^{-3}\to0$.`,
    R_`Dentro restano i poli $z=ia$ e $z=ib$. In $ia$: $z^2+a^2=(z-ia)(z+ia)$, quindi $$\operatorname{Res}_{ia}=\frac1{2ia\,(b^2-a^2)}$$ e in $ib$, scambiando: $\dfrac1{2ib\,(a^2-b^2)}$.`,
    R_`$$I=2\pi i\left[\frac1{2ia(b^2-a^2)}-\frac1{2ib(b^2-a^2)}\right]=\frac\pi{b^2-a^2}\left(\frac1a-\frac1b\right)=\frac\pi{ab(a+b)}$$`],
    R_`Il risultato finale non ha problemi per $a=b$, anche se i passaggi sì: dà $\frac\pi{2a^3}$. Il calcolatore confronta la formula con una somma di strisce.`,
    [['a', 'a', .2, 4, .05, 1, g2], ['b', 'b', .2, 4, .05, 2, g2]],
    s => { const f = q => { const x = Math.tan(q); return (1 + x * x) / (x * x + s.a ** 2) / (x * x + s.b ** 2); }; return ['I = ' + it(PI / s.a / s.b / (s.a + s.b), 4), `Con 2000 strisce: ${it(integra(f, -PI / 2 + 1e-6, PI / 2 - 1e-6, 2000), 4)}.`]; }, 'residui'],
  ['Quanto fa 1 + 1/4 + 1/9 + 1/16 + …', 'Il problema di Basilea, risolto con Pitagora in infinite dimensioni.', [
    R_`Prendo $f(x)=x$ fra $-1$ e $1$ e la scrivo con le onde $\sin n\pi x$, che hanno lunghezza al quadrato $\int_{-1}^1\sin^2n\pi x\,dx=1$ e sono perpendicolari.`,
    R_`Componenti, integrando per parti: $$c_n=\int_{-1}^1x\sin n\pi x\,dx=\frac{2(-1)^{n+1}}{n\pi}$$`,
    R_`Pitagora (Parseval): la lunghezza al quadrato è la somma dei quadrati delle componenti, $$\int_{-1}^1x^2dx=\frac23=\sum_{n\ge1}\frac4{n^2\pi^2}$$`,
    R_`$$\sum_{n\ge1}\frac1{n^2}=\frac{\pi^2}6=1{,}6449$$`,
    R_`Con $f=x^2$ lo stesso metodo dà $\sum\frac1{n^4}=\frac{\pi^4}{90}$, il numero che compare nella legge di Stefan e Boltzmann.`],
    R_`Eulero trovò il valore nel 1734 per un'altra strada. La somma arriva piano: dopo $N$ termini manca circa $\frac1N$.`,
    [['n', 'Termini sommati (potenza di dieci)', 0, 6, .1, 1, v => it(Math.round(10 ** v), 0)]],
    s => { const N = Math.round(10 ** s.n); let S = 0; for (let i = N; i; i--) S += 1 / i / i; return [it(S, 6), `Manca ancora ${sci(PI * PI / 6 - S)}; la stima 1/N dà ${sci(1 / N)}.`]; }, 'proiezioni'],
  ['Un oscillatore come esponenziale di matrice', 'Un\'equazione del secondo ordine diventa una freccia che gira e si accorcia.', [
    R_`$\ddot x+2\gamma\dot x+\omega_0^2x=0$. Pongo $v=\dot x$: $$\frac d{dt}\begin{pmatrix}x\\v\end{pmatrix}=\begin{pmatrix}0&1\\-\omega_0^2&-2\gamma\end{pmatrix}\begin{pmatrix}x\\v\end{pmatrix}$$ La soluzione è $e^{At}$ applicata allo stato iniziale.`,
    R_`Traccia $-2\gamma$, determinante $\omega_0^2$: autovalori $\lambda_\pm=-\gamma\pm\sqrt{\gamma^2-\omega_0^2}$.`,
    R_`Tolgo la traccia: $A=-\gamma\mathbb 1+B$, con $B^2=(\gamma^2-\omega_0^2)\mathbb 1=-\Omega^2\mathbb 1$ (Cayley e Hamilton). $B$ si comporta come $i\Omega$.`,
    R_`Quindi, come per $e^{i\theta}$: $$e^{At}=e^{-\gamma t}\left(\cos\Omega t\ \mathbb 1+\frac{\sin\Omega t}\Omega B\right),\qquad\Omega=\sqrt{\omega_0^2-\gamma^2}$$`,
    R_`Prima riga, con $v(0)=0$: $x(t)=x_0e^{-\gamma t}\left(\cos\Omega t+\dfrac\gamma\Omega\sin\Omega t\right)$. Se $\gamma>\omega_0$, coseno e seno diventano iperbolici.`],
    R_`A $\gamma=\omega_0$ i due autovalori coincidono e la matrice <b>non è diagonalizzabile</b>: compare il termine $t\,e^{-\gamma t}$. È il freno ideale per una porta: il ritorno più rapido senza rimbalzi.`,
    [['w', 'Pulsazione ω₀', .2, 5, .05, 2, g2], ['g', 'Attrito γ', 0, 5, .05, .4, g2], ['t', 'Tempo', 0, 20, .1, 3, v => it(v, 1)]],
    s => { const q = s.w ** 2 - s.g ** 2, e = Math.exp(-s.g * s.t), O = Math.sqrt(Math.abs(q)); const x = O < 1e-6 ? e * (1 + s.g * s.t) : q > 0 ? e * (Math.cos(O * s.t) + s.g / O * Math.sin(O * s.t)) : e * (Math.cosh(O * s.t) + s.g / O * Math.sinh(O * s.t)); return ['x = ' + it(x, 4) + ' x₀', O < 1e-6 ? 'Smorzamento critico.' : q > 0 ? `Oscilla: un periodo ogni ${g2(2 * PI / O)}.` : `Non oscilla. Tempi: ${it(1 / (s.g - O), 2)} e ${it(1 / (s.g + O), 2)}.`]; }, 'esponenziale'],
  ['Sommare uno spin 1/2 a un momento qualunque', 'I coefficienti di Clebsch e Gordan che si usano davvero, ricavati in quattro righe.', [
    R_`$l\otimes\frac12=(l+\frac12)\oplus(l-\frac12)$. Con $m$ totale fissato ci sono solo due stati: $|m-\frac12,\uparrow\rangle$ e $|m+\frac12,\downarrow\rangle$. Il problema è una matrice $2\times2$.`,
    R_`$J^2=L^2+S^2+2L\cdot S$, con $2L\cdot S=2L_zS_z+L_+S_-+L_-S_+$. In quella base, con $c=\sqrt{(l+\frac12)^2-m^2}$: $$2L\cdot S=\begin{pmatrix}m-\frac12&c\\c&-m-\frac12\end{pmatrix}$$`,
    R_`Autovalori: $-\frac12\pm\sqrt{m^2+c^2}=-\frac12\pm(l+\frac12)$, cioè $l$ e $-(l+1)$: sono $j=l+\frac12$ e $j=l-\frac12$.`,
    R_`Autovettore per $j=l+\frac12$: $$|j,m\rangle=\sqrt{\frac{l+m+\frac12}{2l+1}}\ |m-\tfrac12,\uparrow\rangle+\sqrt{\frac{l-m+\frac12}{2l+1}}\ |m+\tfrac12,\downarrow\rangle$$`,
    R_`Per $j=l-\frac12$ è quello perpendicolare: si scambiano le radici e una cambia segno.`],
    R_`$L\cdot S$ è l'accoppiamento fra spin e orbita. I due autovalori spiegano perché la riga gialla del sodio è doppia.`,
    [['l', 'l', 1, 5, 1, 1, v => it(v, 0)], ['k', 'Quale m (dal più alto)', 1, 10, 1, 1, v => it(v, 0)]],
    s => { const m = s.l - .5 - Math.min(s.k - 1, 2 * s.l - 1), a = (s.l + m + .5) / (2 * s.l + 1); return [`${it(100 * a, 1)}% su, ${it(100 - 100 * a, 1)}% giù`, `Per j = ${it(2 * s.l + 1)}/2 e m = ${it(2 * m)}/2. Coefficienti ${it(Math.sqrt(a), 3)} e ${it(Math.sqrt(1 - a), 3)}.`]; }, 'comporre'],
  ['Da Roma a Tokyo per la via più corta', 'Geodetiche della sfera, dalla metrica alla rotta di un aereo.', [
    R_`Metrica: $ds^2=R^2(d\varphi^2+\cos^2\varphi\,d\lambda^2)$, con $\varphi$ latitudine e $\lambda$ longitudine: $$g=R^2\begin{pmatrix}1&0\\0&\cos^2\varphi\end{pmatrix}$$`,
    R_`Christoffel non nulli: $\Gamma^\varphi_{\lambda\lambda}=\sin\varphi\cos\varphi$, $\ \Gamma^\lambda_{\varphi\lambda}=-\tan\varphi$. Un parallelo ha $\dot\varphi=0$, ma serve $\ddot\varphi=-\sin\varphi\cos\varphi\,\dot\lambda^2$: è una geodetica <b>solo all'equatore</b>.`,
    R_`$g$ non dipende da $\lambda$: si conserva $\cos^2\varphi\,\dot\lambda$. È la relazione di Clairaut, e la versione geometrica della conservazione del momento angolare.`,
    R_`Le soluzioni sono cerchi massimi. L'angolo al centro è quello fra i due versori: $$\cos\alpha=\sin\varphi_1\sin\varphi_2+\cos\varphi_1\cos\varphi_2\cos\Delta\lambda$$`,
    R_`Roma ($42°$N, $12°$E) e Tokyo ($36°$N, $140°$E): $\alpha=1{,}548$ rad, cioè $9860$ km. La latitudine massima lungo la rotta supera i $60°$.`],
    R_`Restare su un parallelo costa migliaia di chilometri in più. Nel calcolatore i due punti stanno alla stessa latitudine, così il confronto è diretto.`,
    [['f', 'Latitudine', 0, 85, 1, 40, v => it(v, 0) + '°'], ['l', 'Differenza di longitudine', 1, 180, 1, 128, v => it(v, 0) + '°']],
    s => { const f = s.f * PI / 180, l = s.l * PI / 180, a = Math.acos(clamp(Math.sin(f) ** 2 + Math.cos(f) ** 2 * Math.cos(l), -1, 1)), m = Math.atan(Math.tan(f) / Math.max(1e-9, Math.cos(l / 2))); return [it(a * 6371, 0) + ' km', `Lungo il parallelo: ${it(l * Math.cos(f) * 6371, 0)} km. La via corta sale fino a ${it(m * 180 / PI, 0)}° di latitudine.`]; }, 'curvatura'],
  ['Di quanto gira il pendolo di Foucault', 'Trasporto parallelo lungo un parallelo, che non è una geodetica.', [
    R_`Terna lungo il parallelo: $e_1$ a est, $e_2$ a nord. Un vettore di lunghezza 1 che fa un angolo $\alpha$ con l'est: $v=\cos\alpha\,e_1+\sin\alpha\,e_2$.`,
    R_`Spostandosi di $d\lambda$ la terna ruota nello spazio attorno all'asse terrestre. La parte che si vede sulla superficie, cioè attorno alla verticale, è $\sin\varphi\,d\lambda$.`,
    R_`Trasporto parallelo vuol dire non ruotare attorno alla verticale: $\alpha$ deve compensare, $$\frac{d\alpha}{d\lambda}=-\sin\varphi$$`,
    R_`Dopo un giro $\Delta\alpha=-2\pi\sin\varphi$. Controllo con la curvatura: la calotta ha area $2\pi(1-\sin\varphi)$, che è lo stesso angolo a meno di un giro intero.`,
    R_`Il piano del pendolo è trasportato parallelamente, perché nessuna forza lo gira attorno alla verticale. Un giro del parallelo dura un giorno: il periodo è $\dfrac{24\text{ ore}}{\sin\varphi}$ (più esattamente 23 h 56 min).`],
    R_`Foucault lo mostrò a Parigi nel 1851. Si vede la Terra girare senza guardare fuori dalla finestra.`,
    [['f', 'Latitudine', 0, 90, .5, 41.9, v => it(v, 1) + '°']],
    s => { const q = Math.sin(s.f * PI / 180); return [it(360 * q, 1) + '° al giorno', q < 1e-6 ? 'All\'equatore il piano non gira mai.' : `Un giro completo in ${it(23.934 / q, 1)} ore: ${it(15.04 * q, 1)}° ogni ora.`]; }, 'olonomia']];

// ---------- esercizi: [chiave, testo, risposta, unità, passi, tappa]
const EX = [
  ['der', 'Quanto vale la derivata di $x^3$ in $x=2$?', 12, '', ['$(x^3)\'=3x^2$.'], 'derivata'],
  ['are', 'Quanto vale l\'area sotto $x^2$ fra 0 e 3?', 9, '', ['Una funzione che ha per derivata $x^2$ è $\\frac{x^3}3$.', '$\\frac{27}3-0$.'], 'integrale'],
  ['tay', 'Con i primi due termini della serie, quanto vale $\\sin(0{,}3)$?', .2955, '', ['$\\sin x\\simeq x-\\frac{x^3}6$.', '$0{,}3-0{,}0045$.'], 'taylor'],
  ['com', 'Quanto è lunga la freccia del numero complesso $3+4i$?', 5, '', ['Pitagora: $\\sqrt{3^2+4^2}$.'], 'complessi'],
  ['ico', 'Quanto vale $(1+i)^8$?', 16, '', ['$1+i$ ha lunghezza $\\sqrt2$ e angolo 45°.', 'Otto volte 45° fa un giro intero, e $\\sqrt2^{\\,8}=16$.'], 'complessi'],
  ['gra', '$f=x^2+3y^2$. Quanto è lungo il gradiente nel punto $(2,1)$?', 7.211, '', ['$\\nabla f=(2x,6y)=(4,6)$.', '$\\sqrt{52}$.'], 'gradiente'],
  ['lag', 'Un rettangolo ha perimetro 20. Qual è l\'area massima?', 25, '', ['Massimo di $xy$ con $x+y=10$: $\\nabla(xy)=\\lambda\\nabla(x+y)$ dà $y=x$.', '$5\\cdot5$.'], 'vincolo'],
  ['res', 'Quanto vale $\\int_{-\\infty}^\\infty\\frac{dx}{1+x^2}$?', 3.1416, '', ['Un polo in $z=i$, con residuo $\\frac1{2i}$.', '$2\\pi i\\cdot\\frac1{2i}$.'], 'residui'],
  ['bas', 'Nella base $e_1=(1,0)$, $e_2=(1,1)$, quanto vale la prima componente del vettore $(5,2)$?', 3, '', ['$a(1,0)+b(1,1)=(5,2)$.', 'Dalla seconda riga $b=2$, quindi $a=3$.'], 'basi'],
  ['det', 'Le frecce $(3,1)$ e $(1,2)$ formano un parallelogramma. Che area ha?', 5, '', ['È il determinante: $3\\cdot2-1\\cdot1$.'], 'determinante'],
  ['aut', 'Qual è l\'autovalore più grande di $\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$?', 3, '', ['Traccia 4, determinante 3: $\\lambda^2-4\\lambda+3=0$.', 'Le soluzioni sono 1 e 3.'], 'autovettori'],
  ['dex', 'Una matrice $3\\times3$ ha traccia 2. Quanto vale il determinante del suo esponenziale?', 7.389, '', ['$\\det e^A=e^{\\operatorname{tr}A}$.', '$e^2$.'], 'esponenziale'],
  ['met', 'Metrica $g=\\begin{pmatrix}1&0{,}5\\\\0{,}5&1\\end{pmatrix}$. Quanto è lungo il vettore di componenti $(1,1)$?', 1.732, '', ['$|v|^2=g_{ij}v^iv^j=1+0{,}5+0{,}5+1$.', '$\\sqrt3$.'], 'interno'],
  ['cov', 'Il covettore $(2,-1)$ agisce sul vettore $(3,4)$. Che numero dà?', 2, '', ['$\\omega_iv^i=2\\cdot3-1\\cdot4$.'], 'covettori'],
  ['abb', 'Con $\\eta=\\begin{pmatrix}-1&0\\\\0&1\\end{pmatrix}$ e $v^\\mu=(5,3)$, quanto vale $v_\\mu v^\\mu$?', -16, '', ['$v_\\mu=(-5,3)$.', '$-25+9$.'], 'musicali'],
  ['ran', 'Quante componenti ha un tensore di rango 4 in quattro dimensioni?', 256, '', ['Un indice, quattro valori: $4^4$.'], 'prodotto'],
  ['ant', 'E quante componenti indipendenti ha, in quattro dimensioni, un tensore antisimmetrico con due indici?', 6, '', ['Zero sulla diagonale, e metà delle altre: $\\frac{4\\cdot3}2$.', 'Tre sono il campo elettrico, tre il magnetico.'], 'esterno'],
  ['tra', '$T=\\begin{pmatrix}4&1\\\\3&2\\end{pmatrix}$ con indici $T^i{}_j$. Quanto vale la sua traccia dopo un cambio di base qualunque?', 6, '', ['La traccia è un invariante.', '$4+2$.'], 'contrarre'],
  ['par', 'Una curva ha tre componenti perpendicolari: 2, 3 e 6. Quanto è «lunga»?', 7, '', ['Pitagora vale anche per le curve.', '$\\sqrt{4+9+36}$.'], 'proiezioni'],
  ['ind', 'Un pacchetto gaussiano ha $\\Delta x=0{,}2$. Quanto vale $\\Delta k$?', 2.5, '', ['$\\Delta x\\,\\Delta k=\\frac12$.'], 'trasformata'],
  ['dir', 'Quanto vale $\\int\\delta(2x-6)\\,x^2\\,dx$?', 4.5, '', ['Lo zero è in $x=3$, dove $x^2=9$.', '$\\delta(2x-6)=\\frac12\\delta(x-3)$.'], 'delta'],
  ['gru', 'Quante mosse lasciano uguale un pentagono regolare, contando anche «non fare niente»?', 10, '', ['Cinque giri e cinque ribaltamenti.'], 'mosse'],
  ['trr', 'Una rotazione ha per matrice $R$, e la traccia di $R$ vale 2. Di quanti gradi gira?', 60, '°', ['$\\operatorname{tr}R=1+2\\cos\\theta$.', '$\\cos\\theta=\\frac12$.'], 'ordine'],
  ['sun', 'Quanti generatori ha $SU(5)$?', 24, '', ['$n^2-1$.'], 'generatori'],
  ['spi', 'Uno spinore gira di 360°. Per quale numero si moltiplica?', -1, '', ['$\\cos\\frac\\theta2$ con $\\theta=360°$.'], 'cintura'],
  ['clg', 'Componi uno spin 2 e uno spin 1. Quanti stati ha la famiglia più piccola?', 3, '', ['$j$ va da $|2-1|=1$ a 3.', '$2\\cdot1+1$.'], 'comporre'],
  ['mer', 'A 60° di latitudine, di quante volte la mappa di Mercatore ingrandisce le lunghezze?', 2, 'volte', ['$\\frac1{\\cos60°}$.'], 'carte'],
  ['sto', 'Una corrente ha rotazione 1,1 in ogni punto. Quanto vale il giro lungo il bordo di una zona di area 3?', 3.3, '', ['Stokes: rotazione per area.'], 'stokes'],
  ['cur', 'Su una sfera di raggio 2, quanto vale la curvatura di Gauss?', .25, '', ['$K=\\frac1{R^2}$.'], 'curvatura'],
  ['eul', 'Una superficie ha tre buchi. Quanto vale la sua curvatura totale, in multipli di π?', -8, 'π', ['$2\\pi(2-2g)$ con $g=3$.', '$2\\pi\\cdot(-4)$.'], 'gaussbonnet'],
  ['ecc', 'Un triangolo su una sfera di raggio 1 ha angoli 90°, 90° e 60°. Che area ha?', 1.047, '', ['Eccesso: $240°-180°=60°$.', 'In radianti $\\frac\\pi3$.'], 'olonomia'],
  ['hop', 'Uno stato di spin segue un campo il cui verso descrive un cono di angolo solido 1,2. Di quanti radianti cambia la fase, in valore assoluto?', .6, '', ['Metà dell\'angolo solido.'], 'fibrati']];

// ---------- mappa degli attrezzi: [tappa, nome, a che serve, [[corso, tappa, dove]]]
const ATT = [
  ['derivata', 'Derivata e integrale', 'cambiare e accumulare', [['MEC', 'eulero', 'le equazioni di Eulero e Lagrange'], ['TER', 'lavoro', 'il lavoro come area']]],
  ['taylor', 'Serie di Taylor', 'approssimare vicino a un punto', [['MEC', 'piccole', 'piccole oscillazioni'], ['REL', 'energia', 'da E = mc² all\'energia di Newton'], ['TER', 'landau', 'la teoria di Landau delle transizioni']]],
  ['complessi', 'Numeri complessi', 'giri e onde', [['QUA', 'ampiezze', 'le ampiezze di probabilità'], ['CAO', 'mandelbrot', 'l\'insieme di Mandelbrot']]],
  ['gradiente', 'Gradiente', 'in che direzione si sale', [['ELE', 'potenziale', 'campo e potenziale'], ['TER', 'potenziali', 'i potenziali termodinamici']]],
  ['vincolo', 'Moltiplicatori di Lagrange', 'il massimo con una regola da rispettare', [['MEC', 'vincoli', 'i vincoli e le loro forze'], ['TER', 'boltzmann', 'la distribuzione di Boltzmann']]],
  ['risonanza', 'Equazioni lineari e risonanza', 'spingere al momento giusto', [['ELE', 'circuito', 'i circuiti'], ['PAR', 'materasso', 'un campo come un materasso di molle']]],
  ['residui', 'Residui', 'integrare girando intorno', [['PAR', 'causalita', 'il propagatore di Feynman'], ['CAO', 'lucciole', 'la soglia di Kuramoto']]],
  ['basi', 'Basi e cambi di base', 'gli stessi oggetti con altri numeri', [['REL', 'componenti', 'componenti di un vettore'], ['QUA', 'basi', 'le basi degli stati'], ['PAR', 'sapori', 'il mescolamento dei quark']]],
  ['autovettori', 'Autovalori e autovettori', 'le direzioni che non girano', [['MEC', 'modi', 'modi normali'], ['QUA', 'operatori', 'i risultati delle misure'], ['MEC', 'inerzia', 'gli assi di un corpo che ruota'], ['CAO', 'equilibri', 'la stabilità'], ['PAR', 'neutrini', 'le oscillazioni dei neutrini']]],
  ['esponenziale', 'Esponenziale di matrice', 'ripetere una mossa piccolissima', [['QUA', 'schrodinger', 'l\'evoluzione nel tempo'], ['PAR', 'fase', 'le trasformazioni di gauge']]],
  ['interno', 'Metrica', 'lunghezze e angoli', [['REL', 'minkowski', 'lo spaziotempo piatto'], ['REL', 'metrica', 'la metrica in generale'], ['COS', 'allunga', 'la metrica dell\'universo']]],
  ['covettori', 'Covettori', 'macchine che misurano frecce', [['REL', 'covettori', 'covettori nello spaziotempo'], ['QUA', 'braket', 'bra e ket'], ['MEC', 'fasi', 'i momenti']]],
  ['musicali', 'Alzare e abbassare indici', 'da vettori a covettori e ritorno', [['REL', 'indici', 'con la metrica dello spaziotempo'], ['REL', 'quadrivettori', 'quadrivettori']]],
  ['sforzo', 'Tensori', 'relazioni fra direzioni', [['REL', 'misti', 'indici alti, bassi, misti'], ['MEC', 'inerzia', 'il tensore d\'inerzia'], ['ELE', 'tensore', 'il tensore elettromagnetico'], ['REL', 'equazioni', 'il tensore energia-impulso']]],
  ['prodotto', 'Prodotto tensoriale', 'mettere insieme due sistemi', [['QUA', 'coppie', 'due particelle'], ['QUA', 'bell', 'l\'intreccio'], ['QUA', 'decoerenza', 'un sistema e il suo ambiente']]],
  ['esterno', 'Prodotto esterno', 'aree con un verso', [['QUA', 'identiche', 'i fermioni'], ['REL', 'levicivita', 'il tensore di Levi-Civita'], ['TER', 'fermi', 'il gas di Fermi']]],
  ['fourier', 'Serie e trasformata di Fourier', 'scomporre in ritmi', [['TER', 'fourier', 'come si diffonde il calore'], ['ELE', 'spettro', 'lo spettro della luce'], ['QUA', 'indeterminazione', 'l\'indeterminazione'], ['COS', 'bao', 'le onde sonore primordiali']]],
  ['tamburo', 'Operatori e autofunzioni', 'le voci di un sistema', [['QUA', 'buca', 'particella in gabbia'], ['QUA', 'idrogeno', 'l\'atomo di idrogeno'], ['QUA', 'modi', 'contare i modi: il corpo nero']]],
  ['green', 'Delta e funzioni di Green', 'la risposta a un colpo solo', [['ELE', 'coulomb', 'il campo di una carica'], ['ELE', 'scossa', 'il campo ritardato'], ['PAR', 'yukawa', 'la forza di Yukawa'], ['PAR', 'quanti', 'i propagatori']]],
  ['mosse', 'Gruppi', 'le mosse che non si vedono', [['MEC', 'noether', 'simmetrie e conservazioni'], ['REL', 'gruppo', 'Lorentz'], ['PAR', 'gdue', 'simmetrie e precisione'], ['TER', 'ising', 'la simmetria che si rompe']]],
  ['generatori', 'Algebre di Lie', 'i primi passi delle simmetrie', [['QUA', 'commutare', 'i commutatori'], ['REL', 'killing', 'i vettori di Killing'], ['MEC', 'poisson', 'le parentesi di Poisson']]],
  ['cintura', 'SU(2) e spinori', 'due giri per tornare uguali', [['QUA', 'su2', 'lo spin'], ['PAR', 'chirale', 'mancini e destri'], ['PAR', 'specchio', 'lo specchio che non funziona']]],
  ['rappresentazioni', 'Rappresentazioni', 'famiglie di stati', [['QUA', 'momento', 'momento angolare'], ['QUA', 'poincare', 'che cosa è una particella'], ['PAR', 'zoo', 'lo zoo delle particelle']]],
  ['stokes', 'Forme e teorema di Stokes', 'dentro e bordo', [['ELE', 'gauss', 'il teorema di Gauss'], ['ELE', 'ampere', 'la legge di Ampère'], ['ELE', 'faraday', 'l\'induzione'], ['REL', 'bianchi', 'le identità di Bianchi']]],
  ['curvatura', 'Curvatura', 'sentire la forma da dentro', [['REL', 'riemann', 'il tensore di Riemann'], ['REL', 'marea', 'la marea come curvatura'], ['COS', 'curva', 'la forma dell\'universo']]],
  ['olonomia', 'Connessione e trasporto', 'confrontare cose lontane', [['REL', 'trasporto', 'trasporto parallelo'], ['REL', 'nabla', 'derivata covariante'], ['ELE', 'aharonov', 'Aharonov e Bohm'], ['PAR', 'gluoni', 'i gluoni']]],
  ['fibrati', 'Fibrati e gauge', 'una lancetta in ogni punto', [['ELE', 'gauge', 'la libertà del potenziale'], ['PAR', 'fase', 'da una fase nasce il fotone'], ['PAR', 'cappello', 'il campo di Higgs']]]];

const FORM = [
  ['Analisi', [['Derivata', R_`f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h`], ['Teorema fondamentale', R_`\int_a^bf'(x)\,dx=f(b)-f(a)`], ['Taylor', R_`f(x+h)=\sum_n\frac{h^n}{n!}f^{(n)}(x)`], ['Eulero', R_`e^{i\theta}=\cos\theta+i\sin\theta`], ['Lagrange', R_`\nabla f=\lambda\nabla g`], ['Gauss', R_`\int_{-\infty}^\infty e^{-ax^2+bx}dx=\sqrt{\tfrac\pi a}\,e^{b^2/4a}`], ['Residui', R_`\oint f\,dz=2\pi i\sum\operatorname{Res}f`]]],
  ['Algebra lineare', [['Cambio di base', R_`v'=M^{-1}v,\quad A'=M^{-1}AM`], ['Autovalori', R_`\det(A-\lambda\mathbb 1)=0`], ['Due per due', R_`\lambda=\tfrac{\operatorname{tr}A}2\pm\sqrt{\tfrac{(\operatorname{tr}A)^2}4-\det A}`], ['Inversa', R_`\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}`], ['Esponenziale', R_`e^A=\sum_n\frac{A^n}{n!},\quad\det e^A=e^{\operatorname{tr}A}`], ['Cauchy e Schwarz', R_`|\langle v,w\rangle|\le\|v\|\,\|w\|`], ['Teorema spettrale', R_`A=A^\dagger\Rightarrow A=\sum_i\lambda_i|e_i\rangle\langle e_i|`], ['Valori singolari', R_`A=U\Sigma V^\dagger`]]],
  ['Duali e tensori', [['Base duale', R_`e^i(e_j)=\delta^i_j`], ['Abbassare', R_`v_i=g_{ij}v^j,\quad v^i=g^{ij}v_j`], ['Trasformazione', R_`T'^i{}_j=\frac{\partial x'^i}{\partial x^k}\frac{\partial x^l}{\partial x'^j}T^k{}_l`], ['Prodotto tensoriale', R_`(v\otimes w)^{ij}=v^iw^j`], ['Prodotto esterno', R_`(a\wedge b)^{ij}=a^ib^j-a^jb^i`], ['Levi-Civita', R_`\varepsilon_{ijk}\varepsilon_{ilm}=\delta_{jl}\delta_{km}-\delta_{jm}\delta_{kl}`], ['Dimensione di Λᵏ', R_`\dim\Lambda^kV=\binom nk`]]],
  ['Spazi di Hilbert', [['Parseval', R_`\|v\|^2=\sum_k|\langle e_k,v\rangle|^2`], ['Fourier', R_`\hat f(k)=\frac1{\sqrt{2\pi}}\int e^{-ikx}f(x)\,dx`], ['Indeterminazione', R_`\Delta x\,\Delta k\ge\tfrac12`], ['Delta', R_`\delta(x)=\frac1{2\pi}\int e^{ikx}dk`], ['Delta composta', R_`\delta(g(x))=\sum_i\frac{\delta(x-x_i)}{|g'(x_i)|}`], ['Green', R_`\mathcal LG=\delta,\quad u=\int Gf`], ['Punto carico', R_`\nabla^2\frac1r=-4\pi\delta^3(\vec r)`]]],
  ['Gruppi', [['Rotazioni', R_`[J_i,J_j]=\varepsilon_{ijk}J_k`], ['Rodrigues', R_`e^{\theta X}=\mathbb 1+\sin\theta X+(1-\cos\theta)X^2`], ['SU(2)', R_`U=\cos\tfrac\theta2\,\mathbb 1-i\sin\tfrac\theta2\,\hat n\cdot\vec\sigma`], ['Pauli', R_`\sigma_i\sigma_j=\delta_{ij}\mathbb 1+i\varepsilon_{ijk}\sigma_k`], ['Baker, Campbell, Hausdorff', R_`e^Xe^Y=e^{X+Y+\frac12[X,Y]+\dots}`], ['Clebsch e Gordan', R_`j_1\otimes j_2=|j_1-j_2|\oplus\dots\oplus(j_1+j_2)`], ['SU(3)', R_`\mathbf3\otimes\bar{\mathbf3}=\mathbf8\oplus\mathbf1`]]],
  ['Geometria', [['Stokes', R_`\int_Md\omega=\int_{\partial M}\omega,\quad d^2=0`], ['Christoffel', R_`\Gamma^k_{ij}=\tfrac12g^{kl}(\partial_ig_{jl}+\partial_jg_{il}-\partial_lg_{ij})`], ['Geodetiche', R_`\ddot x^k+\Gamma^k_{ij}\dot x^i\dot x^j=0`], ['Riemann', R_`[\nabla_i,\nabla_j]v^k=R^k{}_{lij}v^l`], ['Cerchio piccolo', R_`C=2\pi r\left(1-\tfrac{Kr^2}6+\dots\right)`], ['Gauss e Bonnet', R_`\int K\,dA=2\pi\chi=2\pi(2-2g)`], ['Curvatura di gauge', R_`F=dA+A\wedge A`], ['Hopf', R_`\Delta a=\tfrac12\Omega`]]]];

const STORIA = [
  ['ca. 250 a.C.', 'Archimede e le fette', 'Trova l\'area della parabola e il volume della sfera sommando pezzi sempre più piccoli. È un integrale, diciannove secoli prima.', 'integrale', 0],
  ['1545-72', 'Numeri impossibili', 'Gerolamo Cardano incontra radici di numeri negativi e le chiama torture mentali. Rafael Bombelli, bolognese, impara a usarle.', 'complessi', 0],
  ['1665-84', 'Il calcolo, due volte', 'Isaac Newton lo inventa in campagna durante la peste e lo tiene per sé. Gottfried Leibniz lo pubblica nel 1684, con i simboli che usiamo ancora. Litigheranno per tutta la vita.', 'derivata', 1],
  ['1734-48', 'Eulero', 'Somma gli inversi dei quadrati e trova π²/6. Poi lega e, i e π. Negli ultimi anni è cieco, e scrive ancora di più.', 'proiezioni', 0],
  ['1788', 'Lagrange', 'Nato a Torino, scrive una meccanica «senza figure». I moltiplicatori portano il suo nome.', 'vincolo', 0],
  ['1807-22', 'Fourier e il calore', 'Joseph Fourier sostiene che qualunque funzione è una somma di onde. Lagrange, in commissione, non ci crede.', 'fourier', 1],
  ['1827', 'Il teorema straordinario', 'Carl Friedrich Gauss, che aveva passato anni a misurare il regno di Hannover, scopre che la curvatura si sente da dentro.', 'curvatura', 1],
  ['1828', 'Il mugnaio', 'George Green, che aveva frequentato la scuola per poco più di un anno, pubblica a Nottingham il saggio con il suo teorema e le sue funzioni.', 'green', 0],
  ['1832', 'La notte prima del duello', 'Évariste Galois ha vent\'anni. Lascia una lettera con le sue idee sui gruppi, e muore. Il mondo le capirà quattordici anni dopo.', 'mosse', 1],
  ['1843', 'Sul ponte', 'William Rowan Hamilton, passeggiando a Dublino, trova la regola dei quaternioni e la incide sulla pietra del ponte.', 'cintura', 0],
  ['1844', 'Grassmann', 'Hermann Grassmann, insegnante di scuola, inventa gli spazi vettoriali e il prodotto esterno. Nessuno lo legge. Deluso, si mette a studiare il sanscrito.', 'esterno', 1],
  ['1854', 'La lezione di Riemann', 'Bernhard Riemann, davanti a Gauss, parla di spazi curvi di qualunque dimensione. Quasi senza formule.', 'carte', 1],
  ['1870-90', 'Sophus Lie', 'In Francia, durante la guerra, lo arrestano come spia: i suoi appunti di matematica sembrano messaggi in codice. Studierà i gruppi continui per il resto della vita.', 'generatori', 0],
  ['1900', 'Il calcolo assoluto', 'Gregorio Ricci-Curbastro e Tullio Levi-Civita, a Padova, pubblicano il metodo dei tensori. Dodici anni dopo sarà quello che serve a Einstein.', 'sforzo', 1],
  ['1904-10', 'Hilbert', 'David Hilbert studia equazioni integrali e trova che le funzioni si comportano come vettori con infinite componenti.', 'proiezioni', 0],
  ['1918', 'Emmy Noether', 'Dimostra che ogni simmetria continua di una legge fisica ha una quantità conservata. A Gottinga insegna senza stipendio, con le lezioni annunciate a nome di Hilbert.', 'mosse', 1],
  ['1925-27', 'Matrici e onde', 'Heisenberg usa tabelle di numeri senza sapere che sono matrici: glielo dice Born. Von Neumann mostra che la sua teoria e quella di Schrödinger vivono nello stesso spazio di Hilbert.', 'proiezioni', 0],
  ['1931', 'Una sfera di anelli', 'Heinz Hopf trova una mappa dalla sfera in quattro dimensioni a quella normale che non si può disfare. Lo stesso anno Dirac, per altre strade, la usa per i monopoli.', 'fibrati', 1],
  ['1950', 'Le distribuzioni', 'Laurent Schwartz riceve la medaglia Fields per aver messo in regola la delta di Dirac.', 'delta', 0],
  ['1954', 'Yang e Mills', 'Estendono l\'elettromagnetismo a lancette che non commutano. Sono connessioni su un fibrato, ma i fisici lo capiranno vent\'anni dopo.', 'fibrati', 0],
  ['1961-64', 'La via dell\'ottetto', 'Gell-Mann e Ne\'eman riconoscono SU(3) fra le particelle, e prevedono l\'Ω⁻.', 'comporre', 1],
  ['1992', 'Due tamburi con la stessa voce', 'Gordon, Webb e Wolpert rispondono di no alla domanda di Kac: la forma di un tamburo non si sente.', 'tamburo', 0],
  ['2016', 'Topologia nei materiali', 'Il Nobel per la fisica a Thouless, Haldane e Kosterlitz: numeri interi che resistono allo sporco, come quelli di Gauss e Bonnet.', 'gaussbonnet', 1]];

const LIBRI = [
  ['Per cominciare', [
    ['Richard Courant, Herbert Robbins', 'Che cos\'è la matematica?', 'Un classico che parte da zero e arriva lontano, senza mai barare. Bollati Boringhieri.'],
    ['Steven Strogatz', 'Infinite Powers', 'La storia del calcolo infinitesimale e di che cosa ha reso possibile. In inglese.'],
    ['Hermann Weyl', 'La simmetria', 'Dai vasi greci ai cristalli ai gruppi, in poche pagine. Feltrinelli.']]],
  ['Analisi e algebra lineare', [
    ['Mary L. Boas', 'Mathematical Methods in the Physical Sciences', 'Il più adatto a studiare da soli, con tanti esercizi. In inglese, Wiley.'],
    ['Sheldon Axler', 'Linear Algebra Done Right', 'Gli spazi vettoriali senza affogare nei determinanti. Gratuito in rete, in inglese. Springer.'],
    ['Tristan Needham', 'Visual Complex Analysis', 'L\'analisi complessa per figure. L\'idea di guardare prima di calcolare, in questo corso, gli deve molto. In inglese, Oxford.'],
    ['George Arfken, Hans Weber, Frank Harris', 'Mathematical Methods for Physicists', 'Il riferimento da tenere sullo scaffale. In inglese.']]],
  ['Hilbert e gruppi', [
    ['Michael Reed, Barry Simon', 'Functional Analysis', 'Primo di quattro volumi: operatori e spettri con le dimostrazioni vere. In inglese, Academic Press.'],
    ['Anthony Zee', 'Group Theory in a Nutshell for Physicists', 'Chiaro, chiacchierato, completo. In inglese, Princeton.'],
    ['Brian C. Hall', 'Lie Groups, Lie Algebras, and Representations', 'Con i gruppi di matrici, senza prerequisiti di geometria. In inglese, Springer.']]],
  ['Geometria', [
    ['Bernard Schutz', 'Geometrical Methods of Mathematical Physics', 'Breve e molto geometrico: varietà, forme, gruppi di Lie. In inglese, Cambridge.'],
    ['John Baez, Javier Muniain', 'Gauge Fields, Knots and Gravity', 'Forme, fibrati e connessioni spiegati a un fisico, con allegria. In inglese, World Scientific.'],
    ['Mikio Nakahara', 'Geometry, Topology and Physics', 'Il ponte fra matematici e fisici: omologia, fibrati, classi caratteristiche. In inglese.'],
    ['Tristan Needham', 'Visual Differential Geometry and Forms', 'Curvatura e trasporto parallelo con arance e stuzzicadenti. In inglese, Princeton.']]]];

const tappa = id => { const l = LEZ.find(x => x.id === id); return `<a href="#${id}">${l ? l.t : 'Soluzioni svolte'}</a>`; };
const apre = (h, p) => `<div class="band"><div class="in"><h1>${h}</h1><p>${p}</p>`;
$('parole').insertAdjacentHTML('beforebegin',
  `<section id="soluzioni" hidden>${apre('Soluzioni svolte', 'Otto problemi veri, dalla prima riga al risultato. A destra di ognuno c\'è un calcolatore: cambia i numeri e guarda che cosa succede.')}</div></div>${SOL.map((s, i) => `<div class="band sol"><div class="in"><h2>${s[0]}</h2><div><p>${s[1]}</p><ol>${s[2].map(p => `<li>${p}</li>`).join('')}</ol><p>${s[3]}</p><p>Tappa collegata: ${tappa(s[6])}.</p></div><aside data-s="${i}">${s[4].map(v => `<label for="s${i}${v[0]}">${v[1]}: <span class="v"></span></label><input type="range" id="s${i}${v[0]}" data-k="${v[0]}" min="${v[2]}" max="${v[3]}" step="${v[4]}" value="${v[5]}">`).join('')}<output aria-live="polite"></output><p class="n"></p></aside></div></div>`).join('')}</section>`
  + `<section id="esercizi" hidden>${apre('Esercizi', 'Dal più facile al più difficile. Scrivi solo il numero, con la virgola o con il punto: va bene un\'approssimazione entro il 2%. Se ti blocchi, scopri un passo alla volta.')}<p id="punti" aria-live="polite"></p><div id="prog"><i></i></div><div id="exs">${EX.map(e => `<div class="ex" data-e="${e[0]}"><div><p>${e[1]}</p><ol class="passi" hidden>${e[4].map(x => `<li hidden>${x}</li>`).join('')}</ol><div class="seg"><button type="button" class="pss">Mostra un passo</button></div><p>Ripassa: ${tappa(e[5])}</p></div><div><form><input type="text" autocomplete="off" aria-label="La tua risposta" placeholder="${e[3] ? 'in ' + e[3] : 'un numero'}"><button>Controlla</button></form><p class="r" aria-live="polite"></p></div></div>`).join('')}</div></div></div></section>`
  + `<section id="attrezzi" hidden>${apre('Quale attrezzo, in quale corso', 'Questo corso è la cassetta degli attrezzi degli altri otto. A sinistra l\'attrezzo e la tappa che lo costruisce, a destra i posti dove si usa.')}<div class="attr">${ATT.map(([id, n, d, l]) => `<div><div><b><a href="#${id}">${n}</a></b><small>${d}</small></div><ul>${l.map(([c, a, x]) => `<li><b>${NOMI[c]}</b>${corso(c, a, x)}</li>`).join('')}</ul></div>`).join('')}</div></div></div></section>`
  + `<section id="formule" hidden>${apre('Tutto in una pagina', 'Le formule del corso, una accanto all\'altra.')}${FORM.map(([n, f]) => `<h2>${n}</h2><div class="reg">${f.map(([a, b]) => `<div><b>${a}</b>$$${b}$$</div>`).join('')}</div>`).join('')}</div></div></section>`
  + `<section id="storia" hidden>${apre('Un po\' di storia', 'Quasi ogni attrezzo di questo corso è nato per risolvere un problema preciso, e poi è servito a tutt\'altro.')}${STORIA.map(([a, t, x, l, gr]) => `<div class="anno${gr ? ' g' : ''}"><b>${a}</b><div><h3>${t}</h3><p>${x}</p><p>${tappa(l)}</p></div></div>`).join('')}</div></div></section>`);
$('parole').insertAdjacentHTML('afterend', `<section id="libri" hidden>${apre('I libri', 'Dove andare dopo, dal più semplice al più impegnativo.')}<div class="lib">${LIBRI.map(([n, l]) => `<h3>${n}</h3>${l.map(([a, t, d]) => `<div><b>${t}</b><span>${a}</span><small>${d}</small></div>`).join('')}`).join('')}</div></div></div></section>`);

// calcolatori delle soluzioni
tutti('#soluzioni aside').forEach(a => { const S = SOL[a.dataset.s], conto = () => { const s = {}; S[4].forEach((v, i) => { const e = a.querySelectorAll('input')[i]; s[v[0]] = +e.value; a.querySelectorAll('.v')[i].textContent = v[6](+e.value); }); const [n, t] = S[5](s); a.querySelector('output').textContent = n; a.querySelector('.n').textContent = t; }; a.oninput = conto; conto(); });

// esercizi: quelli risolti restano segnati
let fatti = {}; try { fatti = JSON.parse(localStorage.getItem('mat-esercizi')) || {}; } catch (e) { /* senza memoria */ }
const punti = () => { const n = EX.filter(e => fatti[e[0]]).length; $('punti').textContent = `${n} su ${EX.length} risolti`; $('prog').firstElementChild.style.width = n / EX.length * 100 + '%'; };
tutti('#exs .ex').forEach(d => {
  const e = EX.find(x => x[0] === d.dataset.e), r = d.querySelector('.r'), passi = d.querySelector('.passi'), b = d.querySelector('.pss'); if (fatti[e[0]]) r.textContent = 'Già risolto.';
  b.onclick = () => { passi.hidden = false; const n = passi.querySelector('li[hidden]'); if (n) n.hidden = false; if (!passi.querySelector('li[hidden]')) b.hidden = true; };
  d.querySelector('form').onsubmit = ev => { ev.preventDefault(); const t = d.querySelector('input').value.trim().replace(/\s/g, '').replace('−', '-').replace(',', '.'), v = parseFloat(t); if (!t || !isFinite(v)) { r.textContent = 'Scrivi un numero.'; return; } const ok = Math.abs(v - e[2]) <= Math.abs(e[2]) * .02 + 1e-9; r.textContent = ok ? 'Giusto.' : vic(Math.abs(v / e[2]), 10, .3) || vic(Math.abs(v / e[2]), .1, .003) ? 'Le cifre ci sono, controlla la virgola.' : 'Non ancora. Prova a scoprire un passo.'; if (ok) { fatti[e[0]] = 1; try { localStorage.setItem('mat-esercizi', JSON.stringify(fatti)); } catch (x) { /* senza memoria */ } punti(); } };
});
punti();
// quello che si sta scrivendo resta, anche se la pagina si ricarica
const CB = 'mat-bozze'; let bz = {}; try { bz = JSON.parse(sessionStorage.getItem(CB)) || {}; } catch (e) { /* senza memoria */ }
tutti('#exs .ex').forEach(d => { const i = d.querySelector('input'), k = d.dataset.e; if (bz[k]) i.value = bz[k]; i.addEventListener('input', () => { bz[k] = i.value; try { sessionStorage.setItem(CB, JSON.stringify(bz)); } catch (e) { /* senza memoria */ } }); });
}
