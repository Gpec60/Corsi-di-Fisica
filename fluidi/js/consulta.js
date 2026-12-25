// Per esercitarsi e consultare: soluzioni svolte con calcolatore, esercizi, tabella dei fluidi, formulario, storia, libri
'use strict';
{
const R_ = String.raw;
const cif = v => v === 0 ? '0' : v >= 1e6 || v < 1e-3 ? pot(v, 1) : it(v, v >= 100 ? 0 : v >= 10 ? 1 : v >= 1 ? 2 : v >= .1 ? 2 : 4);
// ---------- soluzioni: [titolo, prologo, passi, commento, cursori [chiave, nome, min, max, passo, valore, formato], funzione -> [numero, frase], tappa]
const un = (u, d = 0) => v => it(v, d) + ' ' + u, SOL = [
  ['Quanto ci mette a svuotarsi', 'Una botte con un foro sul fondo. Il getto rallenta mentre il livello scende: quanto dura?', [
    R_`Bernoulli dalla superficie al foro, con la superficie quasi ferma: $u=\sqrt{2gh}$.`,
    R_`Il getto si stringe appena uscito, fino a una frazione $C_c\approx0{,}62$ del foro. Portata $Q=C_c\,a\sqrt{2gh}$.`,
    R_`Il volume che esce è quello che manca: $A\,\dfrac{dh}{dt}=-C_c\,a\sqrt{2gh}$.`,
    R_`Separo le variabili: $\dfrac{dh}{\sqrt h}=-\dfrac{C_ca}A\sqrt{2g}\,dt$, cioè $2\sqrt{h_0}-2\sqrt h=\dfrac{C_ca}A\sqrt{2g}\,t$.`,
    R_`$$T=\frac A{C_c\,a}\sqrt{\frac{2h_0}g}$$`],
    R_`$\sqrt{h}$ cala in modo <b>uniforme</b>: per questo il tempo è esattamente il doppio di quello che servirebbe alla portata iniziale. Un orologio ad acqua va fatto con le pareti che si allargano, $r\propto h^{1/4}$, perché il livello scenda regolare.`,
    [['D', 'Diametro della botte', .1, 2, .05, .6, un('m', 2)], ['d', 'Diametro del foro', .5, 10, .1, 2, un('cm', 1)], ['h', 'Livello iniziale', .1, 3, .05, 1, un('m', 2)]],
    s => { const T = (s.D / (s.d / 100)) ** 2 / .62 * Math.sqrt(2 * s.h / 9.81); return [T < 100 ? it(T, 0) + ' secondi' : T < 7200 ? it(T / 60, 1) + ' minuti' : it(T / 3600, 1) + ' ore', `All'inizio il getto va a ${it(Math.sqrt(2 * 9.81 * s.h), 1)} m/s. Metà dell'acqua esce nel primo ${it((1 - Math.SQRT1_2) * 100, 0)}% del tempo.`]; }, 'torricelli'],
  ['Il tubo di Venturi', 'Misurare quanta acqua passa, senza niente che si muova dentro il tubo.', [
    R_`Un tubo di sezione $A_1$ si stringe ad $A_2$. Conservazione della massa: $u_1A_1=u_2A_2=Q$.`,
    R_`Bernoulli alla stessa quota: $p_1-p_2=\tfrac12\rho\,(u_2^2-u_1^2)$.`,
    R_`Elimino le velocità: $p_1-p_2=\tfrac12\rho\,Q^2\left(\dfrac1{A_2^2}-\dfrac1{A_1^2}\right)$.`,
    R_`$$Q=A_2\sqrt{\frac{2\,\Delta p}{\rho\left(1-A_2^2/A_1^2\right)}}$$`,
    R_`Se leggo la pressione con due tubicini verticali, $\Delta p=\rho g\,\Delta h$ e la densità sparisce.`],
    R_`Nella realtà si moltiplica per un coefficiente fra 0,95 e 0,99, per l'attrito. La strozzatura è dolce in uscita: se si allarga troppo in fretta la corrente si stacca e la pressione non torna.`,
    [['a', 'Diametro del tubo', 2, 30, .5, 10, un('cm', 1)], ['b', 'Strozzatura', .3, .9, .01, .5, v => it(v * 100, 0) + '% del diametro'], ['h', 'Differenza fra i tubicini', 1, 200, 1, 30, un('cm')]],
    s => { const A = PI * (s.a / 200) ** 2, r = s.b ** 2, Q = A * r * Math.sqrt(2 * 9.81 * s.h / 100 / (1 - r * r)); return [it(Q * 1000, Q > .01 ? 1 : 2) + ' litri al secondo', `Nel tubo l'acqua va a ${it(Q / A, 2)} m/s, nella strozzatura a ${it(Q / A / r, 2)}.`]; }, 'bernoulli'],
  ['Il flusso di Poiseuille', 'Navier-Stokes in un tubo: una delle poche volte in cui si risolve a mano.', [
    R_`Tubo circolare, moto stazionario lungo $z$: $\mathbf u=(0,0,u(r))$. La divergenza è già zero, e $(\mathbf u\cdot\nabla)\mathbf u=0$.`,
    R_`Restano pressione e attrito: $\dfrac{dp}{dz}=\mu\,\dfrac1r\dfrac d{dr}\left(r\dfrac{du}{dr}\right)$. A sinistra solo $z$, a destra solo $r$: entrambi costanti, $-\dfrac{\Delta p}L$.`,
    R_`Integro: $r\,u'=-\dfrac{\Delta p}{2\mu L}r^2+C_1$. Sull'asse $u'$ è finita, quindi $C_1=0$.`,
    R_`Ancora, con $u(R)=0$: $u=\dfrac{\Delta p}{4\mu L}(R^2-r^2)$.`,
    R_`$$Q=\int_0^Ru\,2\pi r\,dr=\frac{\pi R^4\,\Delta p}{8\mu L}$$`],
    R_`Vale finché il moto è laminare: controlla Reynolds. Quando supera circa 2000, serve molta più pressione di così.`,
    [['d', 'Diametro interno', .1, 20, .1, 4, un('mm', 1)], ['L', 'Lunghezza', .1, 10, .1, 1, un('m', 1)], ['p', 'Differenza di pressione', 10, 5000, 10, 200, un('Pa')], ['m', 'Viscosità', 1, 2000, 1, 1, un('mPa·s')]],
    s => { const R = s.d / 2000, Q = PI * R ** 4 * s.p / 8 / (s.m / 1000) / s.L, U = Q / PI / R / R, Re = 1000 * U * 2 * R / (s.m / 1000); return [Q * 6e4 >= .1 ? it(Q * 6e4, 2) + ' litri al minuto' : it(Q * 6e7, 2) + ' ml al minuto', `Velocità media ${it(U, 3)} m/s, Reynolds ${it(Re, Re < 10 ? 2 : 0)}. ${Re > 2000 ? 'Troppo: il moto vero è turbolento, e passa meno acqua di così.' : 'Il moto è laminare, la formula vale.'}`]; }, 'tubo'],
  ['Una goccia di nebbia', 'Perché le nuvole non cadono.', [
    R_`Reynolds piccolissimo: resta $\nabla p=\mu\nabla^2\mathbf u$, $\nabla\cdot\mathbf u=0$. Sfera di raggio $a$, corrente $U$ lontano.`,
    R_`Funzione di corrente $\psi=U\sin^2\theta\,f(r)$. L'equazione diventa di quarto ordine, con soluzioni $r^4,r^2,r,\frac1r$.`,
    R_`Lontano $\psi\to\frac12Ur^2\sin^2\theta$; sulla sfera $f=f'=0$: $$f=\frac{r^2}2-\frac{3ar}4+\frac{a^3}{4r}$$`,
    R_`Integro gli sforzi sulla superficie: un terzo viene dalla pressione, due terzi dall'attrito. $$F=6\pi\mu aU$$`,
    R_`Velocità di caduta: $6\pi\mu aU=\frac43\pi a^3\Delta\rho\,g$, quindi $U=\dfrac{2a^2\Delta\rho\,g}{9\mu}$.`],
    R_`Il termine in $r$ decade lentissimo: una particella lenta trascina il fluido fino a decine di raggi di distanza. Vale solo per $\mathrm{Re}\lt0{,}5$ circa: una goccia di pioggia è molto oltre.`,
    [['d', 'Diametro della goccia', 1, 100, 1, 20, un('µm')], ['m', 'Viscosità del fluido (aria 0,018)', .018, 2, .002, .018, un('mPa·s', 3)]],
    s => { const a = s.d / 2e6, U = 2 * a * a * 999 * 9.81 / 9 / (s.m / 1000), Re = 1.2 * U * 2 * a / (s.m / 1000); return [U > .01 ? it(U * 100, 1) + ' cm/s' : it(U * 1000, 2) + ' mm/s', `Per scendere di un chilometro impiega ${1000 / U > 172800 ? it(1000 / U / 86400, 1) + ' giorni' : it(1000 / U / 3600, 1) + ' ore'}. ${Re > .5 ? 'Reynolds ' + it(Re, 1) + ': la formula comincia a sbagliare.' : 'Basta un filo d\'aria che sale per tenerla su.'}`]; }, 'lento'],
  ['Il cilindro che gira', 'Portanza dal solo potenziale: niente viscosità, un numero complesso.', [
    R_`Potenziale complesso: corrente, dipolo, vortice. $$w(z)=U\left(z+\frac{a^2}z\right)-\frac{i\Gamma}{2\pi}\ln z$$`,
    R_`Su $|z|=a$ la velocità radiale è zero, quella in tondo $u_\theta=-2U\sin\theta+\dfrac\Gamma{2\pi a}$.`,
    R_`I punti dove l'acqua è ferma: $\sin\theta=\dfrac\Gamma{4\pi aU}$. Oltre $4\pi aU$ si staccano dal cilindro.`,
    R_`Blasius: $F_x-iF_y=\dfrac{i\rho}2\oint\left(\dfrac{dw}{dz}\right)^2dz$. Serve solo il residuo: $\left(\dfrac{dw}{dz}\right)^2=U^2-\dfrac{i\Gamma U}{\pi z}+\dots$`,
    R_`$$F_x=0,\qquad F_y=-\rho U\Gamma$$ La forma del corpo non è mai entrata: vale per qualunque sezione.`],
    R_`$F_x=0$ è il paradosso di d'Alembert. Con $\Gamma\lt0$ (giro orario, corrente da sinistra) la spinta è verso l'alto. Nel calcolatore l'aria segue perfettamente la superficie, $\Gamma=2\pi a^2\Omega$: un rotore vero dà circa la metà.`,
    [['U', 'Vento', 1, 30, .5, 10, un('m/s', 1)], ['a', 'Raggio', .02, 2, .01, .5, un('m', 2)], ['n', 'Giri al minuto', 0, 600, 5, 120, v => it(v, 0)]],
    s => { const W = s.n * 2 * PI / 60, G = 2 * PI * s.a ** 2 * W, F = 1.2 * s.U * G; return [it(F, F < 100 ? 1 : 0) + ' N per metro', `La superficie corre a ${it(W * s.a, 1)} m/s, ${it(W * s.a / s.U, 1)} volte il vento.`]; }, 'magnus'],
  ['L\'onda che si propaga', 'Da dove viene la velocità delle onde del mare.', [
    R_`Fluido perfetto senza rotazione, fondo a $z=-h$, superficie $\eta(x,t)$. $\nabla^2\phi=0$ dentro, $\partial_z\phi=0$ sul fondo.`,
    R_`Onda $\eta=a\cos(kx-\omega t)$. La soluzione è $\phi=b\,\cosh[k(z+h)]\,\sin(kx-\omega t)$.`,
    R_`La superficie segue l'acqua: $\partial_t\eta=\partial_z\phi$ a $z=0$, quindi $a\omega=bk\sinh kh$.`,
    R_`Bernoulli con pressione costante sopra: $\partial_t\phi+g\eta=0$, quindi $b\omega\cosh kh=ga$.`,
    R_`Dividendo: $$\omega^2=gk\tanh kh,\qquad c=\sqrt{\frac{g\lambda}{2\pi}\tanh\frac{2\pi h}\lambda}$$`],
    R_`Due limiti: acqua profonda $c=\sqrt{\frac{g\lambda}{2\pi}}$, acqua bassa $c=\sqrt{gh}$, uguale per tutte. Uno tsunami è lungo 200 km: per lui l'oceano è una pozzanghera.`,
    [['l', 'Lunghezza d\'onda (potenze di dieci)', 0, 5.5, .05, 2, v => it(10 ** v, 10 ** v < 10 ? 1 : 0) + ' m'], ['h', 'Profondità (potenze di dieci)', -1, 3.8, .05, 2, v => it(10 ** v, 10 ** v < 10 ? 1 : 0) + ' m']],
    s => { const l = 10 ** s.l, h = 10 ** s.h, k = 2 * PI / l, c = Math.sqrt(9.81 / k * Math.tanh(k * h)); return [it(c, 1) + ' m/s', `Sono ${it(c * 3.6, 0)} km/h, con un periodo di ${l / c > 300 ? it(l / c / 60, 0) + ' minuti' : it(l / c, 1) + ' secondi'}. ${k * h > 3 ? 'Acqua profonda.' : k * h < .3 ? 'Acqua bassa.' : 'Via di mezzo.'}`]; }, 'onde'],
  ['Il primo problema di Stokes', 'Una lastra parte di colpo. Fin dove se ne accorge il fluido?', [
    R_`Lastra in $y=0$, velocità $U$ da $t=0$. Pressione uniforme: $\partial_tu=\nu\,\partial_y^2u$.`,
    R_`Nel problema non c'è nessuna lunghezza. $u$ può dipendere solo da $\xi=\dfrac y{2\sqrt{\nu t}}$: $u=Uf(\xi)$.`,
    R_`$\partial_t\xi=-\dfrac\xi{2t}$ e $\partial_y^2\to\dfrac1{4\nu t}\dfrac{d^2}{d\xi^2}$, quindi $f''+2\xi f'=0$.`,
    R_`$f'=Ce^{-\xi^2}$, con $f(0)=1$, $f(\infty)=0$: $$u=U\left(1-\frac2{\sqrt\pi}\int_0^\xi e^{-s^2}ds\right)$$`,
    R_`Lo sforzo sulla lastra: $\tau=\mu U/\sqrt{\pi\nu t}$. L'1% della velocità arriva a $\delta=3{,}64\sqrt{\nu t}$.`],
    R_`Un'equazione a derivate parziali è diventata ordinaria grazie a una simmetria di scala. Sostituendo $t$ con $\frac xU$ si ottiene subito l'ordine di grandezza dello strato limite.`,
    [['n', 'Viscosità ν', 0, 4, .05, 0, v => cif(10 ** v) + ' mm²/s'], ['t', 'Tempo', 0, 5, .05, 1, v => { const t = 10 ** v; return t < 120 ? it(t, 0) + ' s' : t < 7200 ? it(t / 60, 0) + ' min' : it(t / 3600, 1) + ' h'; }]],
    s => { const d = 3.64 * Math.sqrt(10 ** s.n * 1e-6 * 10 ** s.t); return [d < .01 ? it(d * 1000, 1) + ' mm' : d < 1 ? it(d * 100, 1) + ' cm' : it(d, 1) + ' m', `Per arrivare al doppio della distanza serve quattro volte il tempo. ν = 1 è l'acqua, 15 l'aria, 1000 un olio denso.`]; }, 'viscosita'],
  ['L\'urto diritto', 'Un gas supersonico si ferma di colpo. Che cosa trova dall\'altra parte?', [
    R_`Nel riferimento dell'urto si conservano $j=\rho u$, $p+\rho u^2$ e $h+\frac{u^2}2$, con $h=\dfrac\gamma{\gamma-1}\dfrac p\rho$.`,
    R_`Divido la seconda per $j$: $u_1-u_2=\dfrac{p_2}{\rho_2u_2}-\dfrac{p_1}{\rho_1u_1}=\dfrac{c_2^2}{\gamma u_2}-\dfrac{c_1^2}{\gamma u_1}$.`,
    R_`Dall'energia $c^2=\dfrac{\gamma+1}2c_*^2-\dfrac{\gamma-1}2u^2$, con $c_*$ uguale dai due lati. Semplificando il fattore $u_1-u_2$: $$u_1u_2=c_*^2$$`,
    R_`È la relazione di Prandtl: se da una parte è supersonico, dall'altra è <b>subsonico</b>.`,
    R_`$$\frac{\rho_2}{\rho_1}=\frac{u_1}{u_2}=\frac{(\gamma+1)\mathrm{Ma}^2}{(\gamma-1)\mathrm{Ma}^2+2},\qquad\frac{p_2}{p_1}=1+\frac{2\gamma(\mathrm{Ma}^2-1)}{\gamma+1}$$`],
    R_`La temperatura cresce senza limite: per questo una capsula che rientra ha uno scudo termico, e il calore viene dall'aria compressa davanti, non dall'attrito. Oltre $\mathrm{Ma}\approx5$ le molecole cominciano a rompersi e $\gamma=1{,}4$ non vale più.`,
    [['M', 'Mach prima dell\'urto', 1, 10, .05, 2, v => it(v, 2)], ['T', 'Temperatura prima', 200, 400, 5, 250, un('K')]],
    s => { const q = s.M ** 2, r = 2.4 * q / (.4 * q + 2), p = 1 + 2.8 * (q - 1) / 2.4, m = Math.sqrt((1 + .2 * q) / (1.4 * q - .2)); return [it(s.T * p / r, 0) + ' K', `Pressione × ${it(p, 1)}, densità × ${it(r, 2)}, Mach dopo l'urto ${it(m, 2)}.${s.M > 5 ? ' Qui la temperatura vera è più bassa: una parte dell\'energia va a rompere le molecole.' : ''}`]; }, 'ugello']];

// ---------- esercizi: [chiave, testo, risposta, unità, passi, tappa]
const EX = [
  ['pre', 'Quanta pressione in più senti a 10 metri sotto l\'acqua dolce?', 98.1, 'kPa', ['$\\rho gh=1000\\cdot9{,}81\\cdot10$.'], 'profondo'],
  ['oce', 'E nella fossa delle Marianne, 10 900 m, con acqua di mare (1050 kg/m³ in media)?', 112.3, 'MPa', ['$1050\\cdot9{,}81\\cdot10\\,900$.', 'Diviso un milione.'], 'profondo'],
  ['tor', 'Torchio idraulico: pistoni di 2 e 100 cm². Spingi con 50 newton sul piccolo. Quanta forza sul grande?', 2500, 'N', ['La pressione è la stessa.', '$50\\cdot100/2$.'], 'pascal'],
  ['arc', 'Un cubo di legno (600 kg/m³) galleggia. Che percentuale resta fuori dall\'acqua?', 40, '%', ['Sotto sta $600/1000$ del volume.'], 'archimede'],
  ['pal', 'Una mongolfiera da 2500 m³: aria fuori 1,20 kg/m³, dentro 0,95. Quanti chili può sollevare in tutto?', 625, 'kg', ['Differenza di densità per volume.'], 'archimede'],
  ['atm', 'Atmosfera a temperatura costante, altezza caratteristica 8,4 km. A che quota la pressione è metà?', 5.82, 'km', ['$e^{-z/H}=\\frac12$.', '$z=H\\ln2$.'], 'atmosfera'],
  ['bol', 'Bolla di sapone, raggio 1 cm, tensione 0,025 N/m. Quanta pressione c\'è in più dentro?', 10, 'Pa', ['Una bolla ha due superfici: $\\Delta p=\\dfrac{4\\gamma}r$.'], 'bolle'],
  ['cap', 'Acqua ($\\gamma=0{,}073$ N/m) in un capillare di raggio 0,1 mm, che bagna perfettamente. Quanto sale?', 14.9, 'cm', ['$h=\\dfrac{2\\gamma}{\\rho gr}$.', '$0{,}146/(9810\\cdot10^{-4})$ metri.'], 'capillare'],
  ['dit', 'Dal tubo esce acqua a 2 m/s. Copri tre quarti dell\'apertura, e la portata resta uguale. A che velocità esce?', 8, 'm/s', ['L\'area diventa un quarto.'], 'dito'],
  ['por', 'Un tubo di 20 mm di diametro porta 0,3 litri al secondo. A che velocità va l\'acqua?', .955, 'm/s', ['Area: $\\pi\\cdot0{,}01^2=3{,}14\\cdot10^{-4}$ m².', '$3\\cdot10^{-4}/3{,}14\\cdot10^{-4}$.'], 'strozzo'],
  ['div', '$\\mathbf u=(3x,\\ ay,\\ -z)$ è il campo di un fluido che non si comprime. Quanto vale $a$?', -2, '', ['$3+a-1=0$.'], 'strozzo'],
  ['vor', 'L\'acqua in un secchio gira tutta insieme a 3 radianti al secondo. Quanto vale la vorticità?', 6, 's⁻¹', ['È il doppio della velocità di rotazione.'], 'ruota'],
  ['acc', 'Campo $u=(2x,-2y)$, stazionario. Quanto accelera la goccia che passa per $x=3$, $y=0$?', 12, 'm/s²', ['$u\\,\\partial_xu=2x\\cdot2$.'], 'ponte'],
  ['ber', 'Vento a 30 m/s sul tetto, aria ferma dentro. Quanta forza su ogni metro quadrato? ($\\rho=1{,}2$)', 540, 'N', ['$\\frac12\\rho u^2$.'], 'bernoulli'],
  ['tri', 'Una botte piena, 1,8 metri d\'acqua sopra il foro. A che velocità esce?', 5.94, 'm/s', ['$\\sqrt{2gh}$.'], 'torricelli'],
  ['pit', 'Il tubo di Pitot di un aereo misura 6000 Pa in più. Aria 1,2 kg/m³. A che velocità vola?', 100, 'm/s', ['$u=\\sqrt{2\\Delta p/\\rho}$.'], 'bernoulli'],
  ['mag', 'Un cilindro in aria (1,2 kg/m³), vento 10 m/s, circolazione 15 m²/s. Che portanza per metro?', 180, 'N', ['$\\rho U\\Gamma$.'], 'magnus'],
  ['ali', 'Ala sottile a 5 gradi, senza curvatura. Quanto vale il coefficiente di portanza?', .548, '', ['$C_L=2\\pi\\alpha$, con $\\alpha$ in radianti.', '$5°=0{,}0873$.'], 'ala'],
  ['tsu', 'Uno tsunami in un oceano profondo 4000 metri. Quanti km/h fa?', 713, 'km/h', ['$c=\\sqrt{gh}=198$ m/s.', 'Per 3,6.'], 'onde'],
  ['ond', 'Onda lunga 100 metri in acqua profonda. A che velocità viaggia?', 12.5, 'm/s', ['$\\sqrt{\\dfrac{g\\lambda}{2\\pi}}$.'], 'onde'],
  ['las', 'Due lastre a 1 mm di distanza, in mezzo olio da 0,1 Pa·s. Una si muove a 0,5 m/s. Che sforzo sente?', 50, 'Pa', ['$\\tau=\\mu U/d$.'], 'viscosita'],
  ['poi', 'Un\'arteria si restringe del 20% in diametro. Di quanto cala la portata, in percentuale, a parità di pressione?', 59, '%', ['Quarta potenza: $0{,}8^4=0{,}41$.'], 'tubo'],
  ['rey', 'Una nuotatrice: 1,8 m, 1,5 m/s, in acqua ($\\nu=10^{-6}$ m²/s). Quanti milioni vale Reynolds?', 2.7, 'milioni', ['$UL/\\nu$.'], 'reynolds'],
  ['mod', 'Modellino di auto in scala 1:5, in aria. Quante volte più in fretta deve andare l\'aria per avere lo stesso Reynolds?', 5, 'volte', ['$UL$ deve restare uguale.'], 'reynolds'],
  ['sto', 'Goccia di 10 micron di raggio in aria ($\\mu=1{,}8\\cdot10^{-5}$ Pa·s). A quanti centimetri al secondo cade?', 1.21, 'cm/s', ['$U=\\dfrac{2a^2\\rho g}{9\\mu}$.', '$2\\cdot10^{-10}\\cdot9810/1{,}62\\cdot10^{-4}$.'], 'lento'],
  ['bla', 'Lastra piana, aria ($\\nu=1{,}5\\cdot10^{-5}$) a 10 m/s. Quanti millimetri è spesso lo strato limite a 30 cm dal bordo?', 3.29, 'mm', ['$\\mathrm{Re}_x=200\\,000$.', '$\\delta=4{,}9\\,x/\\sqrt{\\mathrm{Re}_x}$.'], 'strato'],
  ['res', 'Un ciclista ha $C_DA=0{,}3$ m². Quanta potenza spende contro l\'aria (1,2 kg/m³) a 10 m/s?', 180, 'W', ['Forza $\\frac12\\rho C_DAu^2=18$ N.', 'Potenza = forza per velocità.'], 'resistenza'],
  ['cub', 'E a velocità doppia, quante volte di più?', 8, 'volte', ['La potenza va con il cubo.'], 'resistenza'],
  ['str', 'Una ciminiera di 3 metri di diametro, vento 15 m/s. Quante volte al secondo la spingono i vortici? (St = 0,2)', 1, 'Hz', ['$f=0{,}2\\,U/D$.'], 'karman'],
  ['cor', 'Vento geostrofico: gradiente di 2 millipascal al metro, aria 1,2 kg/m³, $f=10^{-4}$ s⁻¹. A che velocità soffia?', 16.7, 'm/s', ['$u=\\dfrac1{\\rho f}\\dfrac{dp}{dn}$.', '$0{,}002/(1{,}2\\cdot10^{-4})$.'], 'ciclone'],
  ['kol', 'Vortici grandi un metro, Reynolds un milione. Quanti millesimi di millimetro misura il più piccolo?', 31.6, 'µm', ['$\\eta=L\\,\\mathrm{Re}^{-3/4}$.', '$10^{-4{,}5}$ metri.'], 'cascata'],
  ['dns', 'Raddoppi Reynolds. Quante volte più punti servono per calcolare ogni vortice in tre dimensioni?', 4.76, 'volte', ['$\\mathrm{Re}^{9/4}$.', '$2^{2{,}25}$.'], 'cascata'],
  ['mac', 'Un cono di Mach è aperto di 42 gradi per lato. A che Mach vola l\'aereo?', 1.49, '', ['$\\sin\\mu=1/\\mathrm{Ma}$.'], 'suono'],
  ['ray', 'Strato fra pareti ferme, con Ra = 5000. Lo riduci a metà spessore, stessa differenza di temperatura. Quanto vale Ra?', 625, '', ['Va con il cubo dello spessore.', 'È sotto 1708: si ferma.'], 'convezione'],
  ['elo', 'Secchio di elio superfluido, un giro al secondo. Quanti vortici per millimetro quadrato? ($h/m=0{,}0997$ mm²/s)', 126, '', ['$n_v=2\\Omega/(h/m)$, con $\\Omega=2\\pi$.'], 'superfluido']];

const FORM = [
  ['Fluidi fermi', [['Idrostatica', R_`\nabla p=\rho\,\mathbf g,\quad p=p_0+\rho gh`], ['Archimede', R_`F=\rho_f\,V_{imm}\,g`], ['Atmosfera isoterma', R_`p=p_0e^{-z/H},\quad H=\tfrac{RT}{Mg}`], ['Laplace', R_`\Delta p=\gamma\left(\tfrac1{R_1}+\tfrac1{R_2}\right)`], ['Jurin', R_`h=\tfrac{2\gamma\cos\theta}{\rho gr}`], ['Metacentro', R_`GM=\tfrac IV-BG`]]],
  ['Descrivere il moto', [['Derivata materiale', R_`\tfrac D{Dt}=\partial_t+\mathbf u\cdot\nabla`], ['Massa', R_`\partial_t\rho+\nabla\cdot(\rho\mathbf u)=0`], ['Incomprimibile', R_`\nabla\cdot\mathbf u=0`], ['Deformazione', R_`e_{ij}=\tfrac12(\partial_ju_i+\partial_iu_j)`], ['Vorticità', R_`\boldsymbol\omega=\nabla\times\mathbf u`], ['Funzione di corrente', R_`u=\partial_y\psi,\quad v=-\partial_x\psi`]]],
  ['Fluido perfetto', [['Eulero', R_`\rho\tfrac{D\mathbf u}{Dt}=-\nabla p+\rho\mathbf g`], ['Bernoulli', R_`\tfrac12u^2+\tfrac p\rho+gz=\text{cost}`], ['Torricelli', R_`u=\sqrt{2gh}`], ['Kutta e Žukovskij', R_`F=\rho U\Gamma`], ['Kelvin', R_`\tfrac{d}{dt}\oint\mathbf u\cdot d\boldsymbol\ell=0`], ['Onde di gravità', R_`\omega^2=gk\tanh kh`]]],
  ['Fluido viscoso', [['Navier-Stokes', R_`\tfrac{D\mathbf u}{Dt}=-\tfrac1\rho\nabla p+\nu\nabla^2\mathbf u+\mathbf g`], ['Sforzo', R_`\sigma_{ij}=-p\,\delta_{ij}+2\mu e_{ij}`], ['Reynolds', R_`\mathrm{Re}=\tfrac{UL}\nu`], ['Poiseuille', R_`Q=\tfrac{\pi R^4\Delta p}{8\mu L}`], ['Stokes', R_`F=6\pi\mu aU`], ['Strato limite', R_`\delta\approx4{,}9\sqrt{\tfrac{\nu x}U}`], ['Resistenza', R_`F=\tfrac12\rho U^2C_DA`]]],
  ['Vortici', [['Equazione', R_`\tfrac{D\boldsymbol\omega}{Dt}=(\boldsymbol\omega\cdot\nabla)\mathbf u+\nu\nabla^2\boldsymbol\omega`], ['Vortice libero', R_`u_\theta=\tfrac\Gamma{2\pi r}`], ['Strouhal', R_`\tfrac{fD}U\approx0{,}2`], ['Kelvin e Helmholtz', R_`\sigma=\tfrac12k\,\Delta U`], ['Geostrofico', R_`\mathbf u=\tfrac1{\rho f}\hat{\mathbf z}\times\nabla p`], ['Rossby', R_`\mathrm{Ro}=\tfrac U{fL}`]]],
  ['Turbolenza', [['Dissipazione', R_`\varepsilon\sim\tfrac{U^3}L`], ['Scala di Kolmogorov', R_`\eta=\left(\tfrac{\nu^3}\varepsilon\right)^{1/4}`], ['Spettro', R_`E(k)=C\varepsilon^{2/3}k^{-5/3}`], ['Quattro quinti', R_`\langle\delta u_\parallel^3\rangle=-\tfrac45\varepsilon\ell`], ['Tensore di Reynolds', R_`-\rho\,\overline{u_i'u_j'}`], ['Legge di parete', R_`\tfrac{\bar u}{u_\tau}=\tfrac1\kappa\ln\tfrac{yu_\tau}\nu+B`]]],
  ['Oltre', [['Suono', R_`c^2=\left(\tfrac{\partial p}{\partial\rho}\right)_S`], ['Cono di Mach', R_`\sin\mu=\tfrac1{\mathrm{Ma}}`], ['Ugello', R_`\tfrac{dA}A=(\mathrm{Ma}^2-1)\tfrac{du}u`], ['Rayleigh', R_`\mathrm{Ra}=\tfrac{g\alpha\Delta T\,d^3}{\nu\kappa}`], ['Herschel e Bulkley', R_`\tau=\tau_0+K\dot\gamma^n`], ['Vortici quantizzati', R_`\oint\mathbf u\cdot d\boldsymbol\ell=N\tfrac hm`], ['Metrica acustica', R_`ds^2\propto-c^2dt^2+(d\mathbf x-\mathbf u\,dt)^2`]]]];

// densità kg/m3, viscosità mPa s, suono m/s
const FLU_ = [['Idrogeno', '#e8ecf8', .0838, .0088, 1310], ['Aria', '#cfd8ee', 1.204, .0182, 343], ['Vapore d\'acqua, 100 °C', '#cfd8ee', .598, .0123, 473], ['Acetone', '#9fd8e8', 790, .32, 1190], ['Acqua, 0 °C', '#4fb4ff', 1000, 1.79, 1402], ['Acqua, 20 °C', '#4fb4ff', 998, 1.002, 1482], ['Acqua, 100 °C', '#4fb4ff', 958, .282, 1543], ['Acqua di mare', '#2f8fd8', 1025, 1.08, 1522], ['Etanolo', '#9fd8e8', 789, 1.2, 1160], ['Sangue, 37 °C', '#d8473c', 1060, 3.5, 1580], ['Mercurio', '#b9c0cc', 13546, 1.53, 1450], ['Olio d\'oliva', '#c9c04a', 911, 84, 1430], ['Glicerina', '#e8ddc0', 1261, 1410, 1920], ['Miele', '#f0a92c', 1420, 1e4, 0], ['Lava basaltica, 1200 °C', '#ff6a2c', 2700, 1e5, 0], ['Pece', '#6a5a50', 1100, 2.3e11, 0]];
const REY = [['Batterio', 3e-5, 1e-6, 1e-6], ['Goccia di nebbia', .012, 2e-5, 1.5e-5], ['Moscerino in volo', .2, .001, 1.5e-5], ['Pesce rosso', .1, .05, 1e-6], ['Palla da tennis', 50, .067, 1.5e-5], ['Persona che nuota', 1.5, 1.8, 1e-6], ['Delfino', 10, 2.5, 1e-6], ['Automobile', 33, 4, 1.5e-5], ['Ala di un aereo di linea', 240, 6, 3.7e-5], ['Transatlantico', 13, 300, 1e-6], ['Uragano', 50, 5e5, 1.5e-5]];

const STORIA = [
  ['III sec. a.C.', 'Archimede', 'A Siracusa scrive «Sui galleggianti»: la spinta, e perché un corpo a forma di paraboloide si raddrizza. È il primo libro sulla stabilità delle navi.', 'archimede', 1],
  ['1508 circa', 'Leonardo', 'Disegna l\'acqua che cade in uno stagno: vortici grandi, e dentro altri più piccoli. Usa la parola «turbolenza», e scrive che la portata di un fiume è la stessa in ogni tratto.', 'cascata', 1],
  ['1643-48', 'Torricelli e Pascal', 'Evangelista Torricelli pesa l\'aria con un tubo di mercurio. Cinque anni dopo Florin Périer, cognato di Pascal, porta un barometro sul Puy-de-Dôme: in cima il mercurio è più basso di otto centimetri.', 'atmosfera', 1],
  ['1738', 'Daniel Bernoulli', 'Pubblica «Hydrodynamica». Il padre Johann, geloso, ne pubblica una sua con una data falsa, per sembrare arrivato prima.', 'bernoulli', 1],
  ['1752', 'Un paradosso', 'Jean le Rond d\'Alembert dimostra che in un fluido perfetto un corpo non incontra resistenza. Ammette di non sapere che cosa pensarne.', 'cilindro', 1],
  ['1757', 'Eulero', 'Scrive le equazioni del fluido perfetto. Sono fra le prime equazioni alle derivate parziali della storia.', 'curva', 1],
  ['1822-45', 'Navier e Stokes', 'Claude-Louis Navier aggiunge l\'attrito, con un ragionamento sulle molecole che non regge. George Gabriel Stokes arriva alla stessa equazione, per la strada giusta.', 'navier', 1],
  ['1840', 'Un medico e i suoi tubi', 'Jean Poiseuille, che vuole capire il sangue, misura l\'acqua in capillari di vetro e trova la quarta potenza. Gotthilf Hagen c\'era arrivato un anno prima.', 'tubo', 0],
  ['1858', 'Helmholtz', 'Hermann von Helmholtz dimostra che i vortici di un fluido perfetto non nascono e non muoiono.', 'anelli', 0],
  ['1883', 'Il filo di inchiostro', 'Osborne Reynolds mostra che un numero solo decide se il moto è liscio o turbolento.', 'transizione', 1],
  ['1904', 'Dieci minuti a Heidelberg', 'Ludwig Prandtl, ventinove anni, presenta a un congresso di matematici lo strato limite, in dieci minuti. Spiega il paradosso di d\'Alembert e apre la strada agli aerei.', 'strato', 1],
  ['1906', 'Kutta e Žukovskij', 'Martin Kutta e Nikolaj Žukovskij, ognuno per conto suo, trovano la formula della portanza. I fratelli Wright volavano già da tre anni.', 'ala', 0],
  ['1922', 'Una fabbrica di previsioni', 'Lewis Fry Richardson immagina una sala con 64 000 persone che calcolano il tempo di domani a mano. La sua prova, fatta in Francia mentre guidava ambulanze, era sbagliata di cento volte: ma il metodo era quello giusto.', 'cascata', 1],
  ['1941', 'Kolmogorov', 'Andrej Kolmogorov, in tre pagine, trova la legge della turbolenza. Mosca sta per essere evacuata.', 'cascata', 1],
  ['1950', 'La prima previsione', 'Charney, Fjørtoft e von Neumann fanno calcolare il tempo all\'ENIAC. Ventiquattro ore di previsione, ventiquattro ore di calcolo.', 'galleria', 0],
  ['1955-61', 'Mezzo giro non esiste', 'Richard Feynman immagina i vortici dell\'elio superfluido. Joe Vinen ne misura uno con un filo che vibra.', 'superfluido', 0],
  ['1963', 'La farfalla', 'Edward Lorenz riduce la convezione a tre equazioni, e trova il caos.', 'convezione', 1],
  ['1981', 'Il buco nero sordo', 'William Unruh scrive che una corrente più veloce del suono è un orizzonte.', 'sordo', 0],
  ['2000-26', 'Il premio', 'Navier-Stokes diventa uno dei problemi del millennio. Nel 2026 vengono annunciate due dimostrazioni che le soluzioni possono rompersi, trovate con l\'aiuto dell\'intelligenza artificiale. A dicembre l\'esame è ancora in corso.', 'millennio', 1]];

const LIBRI = [
  ['Per cominciare', [
    ['Philip Ball', 'Flow', 'Ruscelli, stormi, vortici, Leonardo: le forme del movimento, senza formule. In inglese, Oxford.'],
    ['Milton Van Dyke', 'An Album of Fluid Motion', 'Quasi trecento fotografie in bianco e nero. Molti hanno deciso di studiare i fluidi sfogliandolo. In inglese, Parabolic Press.'],
    ['Richard Feynman', 'La fisica di Feynman, volume 2', 'I due capitoli sull\'acqua «asciutta» e sull\'acqua «bagnata» sono un capolavoro. Zanichelli.']]],
  ['Per studiarli', [
    ['David J. Acheson', 'Elementary Fluid Dynamics', 'Il migliore per iniziare sul serio: chiaro, breve, con gli esperimenti sempre vicini. In inglese, Oxford.'],
    ['Pijush Kundu, Ira Cohen, David Dowling', 'Fluid Mechanics', 'Completo e paziente, con tutti i passaggi. In inglese, Academic Press.'],
    ['Yunus Çengel, John Cimbala', 'Meccanica dei fluidi', 'Per ingegneri, pieno di figure ed esempi. McGraw-Hill.']]],
  ['I classici', [
    ['Lev Landau, Evgenij Lifšic', 'Meccanica dei fluidi', 'Il sesto volume del corso. Va dai fluidi perfetti ai superfluidi e ai fluidi relativistici. Editori Riuniti.'],
    ['George K. Batchelor', 'An Introduction to Fluid Dynamics', 'Il riferimento: ogni ipotesi è discussa. In inglese, Cambridge.'],
    ['Philip Saffman', 'Vortex Dynamics', 'Tutto sui vortici, dagli anelli alle strade. In inglese, Cambridge.']]],
  ['Turbolenza e oltre', [
    ['Uriel Frisch', 'Turbulence: The Legacy of A. N. Kolmogorov', 'Simmetrie, leggi di scala, intermittenza. Perfetto per un fisico. In inglese, Cambridge.'],
    ['Stephen B. Pope', 'Turbulent Flows', 'Medie, spettri, modelli, simulazioni. In inglese, Cambridge.'],
    ['Vladimir Arnol\'d, Boris Khesin', 'Topological Methods in Hydrodynamics', 'I fluidi come geodetiche su un gruppo infinito. Per chi ama la geometria. In inglese, Springer.'],
    ['Grigory Volovik', 'The Universe in a Helium Droplet', 'Dall\'elio superfluido alla gravità, passando per i buchi neri sordi. In inglese, Oxford.']]]];

const tappa = id => { const l = LEZ.find(x => x.id === id); return `<a href="#${id}">${l ? l.t : 'Soluzioni svolte'}</a>`; };
const apre = (h, p) => `<div class="band"><div class="in"><h1>${h}</h1><p>${p}</p>`;
$('parole').insertAdjacentHTML('beforebegin',
  `<section id="soluzioni" hidden>${apre('Soluzioni svolte', 'Otto problemi veri, dalla prima riga al risultato. A destra di ognuno c\'è un calcolatore: cambia i numeri e guarda che cosa succede.')}</div></div>${SOL.map((s, i) => `<div class="band sol"><div class="in"><h2>${s[0]}</h2><div><p>${s[1]}</p><ol>${s[2].map(p => `<li>${p}</li>`).join('')}</ol><p>${s[3]}</p><p>Tappa collegata: ${tappa(s[6])}.</p></div><aside data-s="${i}">${s[4].map(v => `<label for="s${i}${v[0]}">${v[1]}: <span class="v"></span></label><input type="range" id="s${i}${v[0]}" data-k="${v[0]}" min="${v[2]}" max="${v[3]}" step="${v[4]}" value="${v[5]}">`).join('')}<output aria-live="polite"></output><p class="n"></p></aside></div></div>`).join('')}</section>`
  + `<section id="esercizi" hidden>${apre('Esercizi', 'Dal più facile al più difficile. Scrivi solo il numero, con la virgola o con il punto: va bene un\'approssimazione entro il 2%. Se ti blocchi, scopri un passo alla volta.')}<p id="punti" aria-live="polite"></p><div id="prog"><i></i></div><div id="exs">${EX.map(e => `<div class="ex" data-e="${e[0]}"><div><p>${e[1]}</p><ol class="passi" hidden>${e[4].map(x => `<li hidden>${x}</li>`).join('')}</ol><div class="seg"><button type="button" class="pss">Mostra un passo</button></div><p>Ripassa: ${tappa(e[5])}</p></div><div><form><input type="text" autocomplete="off" aria-label="La tua risposta" placeholder="${e[3] ? 'in ' + e[3] : 'un numero'}"><button>Controlla</button></form><p class="r" aria-live="polite"></p></div></div>`).join('')}</div></div></div></section>`
  + `<section id="numeri" hidden>${apre('I fluidi, con i numeri', 'A 20 gradi e una atmosfera, salvo dove è scritto diverso. ν è la viscosità divisa per la densità: dice quanto in fretta si spegne un vortice. Guarda aria e acqua: l\'aria è cinquanta volte meno viscosa, ma i suoi vortici si spengono prima.')}<div class="mtab"><table><thead><tr><th>Fluido</th><th>Densità ρ<small>kg/m³</small></th><th>Viscosità μ<small>mPa·s</small></th><th>ν = μ/ρ<small>mm²/s</small></th><th>Suono<small>m/s</small></th></tr></thead><tbody>${FLU_.map(m => `<tr><td><i style="background:${m[1]}"></i>${m[0]}</td><td>${cif(m[2])}</td><td>${cif(m[3])}</td><td>${cif(m[3] / m[2] * 1000)}</td><td>${m[4] ? it(m[4], 0) : '–'}</td></tr>`).join('')}</tbody></table></div><h2>Che Reynolds ha?</h2><div class="mtab"><table><thead><tr><th>Chi si muove</th><th>Velocità<small>m/s</small></th><th>Grandezza<small>m</small></th><th>Reynolds</th></tr></thead><tbody>${REY.map(m => `<tr><td><i style="background:${m[3] > 1e-5 ? '#cfd8ee' : '#4fb4ff'}"></i>${m[0]}</td><td>${cif(m[1])}</td><td>${cif(m[2])}</td><td>${pot(m[1] * m[2] / m[3], 0)}</td></tr>`).join('')}</tbody></table></div><p>Azzurro: in acqua. Grigio: in aria. Valori tipici, per farsi un'idea. Che cosa cambia con quel numero lo vedi in ${tappa('reynolds')}.</p></div></div></section>`
  + `<section id="formule" hidden>${apre('Tutto in una pagina', 'Le formule del corso, una accanto all\'altra.')}${FORM.map(([n, f]) => `<h2>${n}</h2><div class="reg">${f.map(([a, b]) => `<div><b>${a}</b>$$${b}$$</div>`).join('')}</div>`).join('')}</div></div></section>`
  + `<section id="storia" hidden>${apre('Un po\' di storia', 'Bagnini, ingegneri, medici, meteorologi: l\'acqua e l\'aria hanno incuriosito tutti.')}${STORIA.map(([a, t, x, l, gr]) => `<div class="anno${gr ? ' g' : ''}"><b>${a}</b><div><h3>${t}</h3><p>${x}</p><p>${tappa(l)}</p></div></div>`).join('')}</div></div></section>`);
$('parole').insertAdjacentHTML('afterend', `<section id="libri" hidden>${apre('I libri', 'Dove andare dopo, dal più semplice al più impegnativo.')}<div class="lib">${LIBRI.map(([n, l]) => `<h3>${n}</h3>${l.map(([a, t, d]) => `<div><b>${t}</b><span>${a}</span><small>${d}</small></div>`).join('')}`).join('')}</div></div></div></section>`);

// calcolatori delle soluzioni
tutti('#soluzioni aside').forEach(a => { const S = SOL[a.dataset.s], conto = () => { const s = {}; S[4].forEach((v, i) => { const e = a.querySelectorAll('input')[i]; s[v[0]] = +e.value; a.querySelectorAll('.v')[i].textContent = v[6](+e.value); }); const [n, t] = S[5](s); a.querySelector('output').textContent = n; a.querySelector('.n').textContent = t; }; a.oninput = conto; conto(); });

// esercizi: quelli risolti restano segnati
let fatti = {}; try { fatti = JSON.parse(localStorage.getItem('flu-esercizi')) || {}; } catch (e) { /* senza memoria */ }
const punti = () => { const n = EX.filter(e => fatti[e[0]]).length; $('punti').textContent = `${n} su ${EX.length} risolti`; $('prog').firstElementChild.style.width = n / EX.length * 100 + '%'; };
tutti('#exs .ex').forEach(d => {
  const e = EX.find(x => x[0] === d.dataset.e), r = d.querySelector('.r'), passi = d.querySelector('.passi'), b = d.querySelector('.pss'); if (fatti[e[0]]) r.textContent = 'Già risolto.';
  b.onclick = () => { passi.hidden = false; const n = passi.querySelector('li[hidden]'); if (n) n.hidden = false; if (!passi.querySelector('li[hidden]')) b.hidden = true; };
  d.querySelector('form').onsubmit = ev => { ev.preventDefault(); const t = d.querySelector('input').value.trim().replace(/\s/g, '').replace('−', '-').replace(',', '.'), v = parseFloat(t); if (!t || !isFinite(v)) { r.textContent = 'Scrivi un numero.'; return; } const ok = Math.abs(v - e[2]) <= Math.abs(e[2]) * .02 + 1e-9; r.textContent = ok ? 'Giusto.' : vic(Math.abs(v / e[2]), 10, .3) || vic(Math.abs(v / e[2]), .1, .003) ? 'Le cifre ci sono, controlla la virgola.' : 'Non ancora. Prova a scoprire un passo.'; if (ok) { fatti[e[0]] = 1; try { localStorage.setItem('flu-esercizi', JSON.stringify(fatti)); } catch (x) { /* senza memoria */ } punti(); } };
});
punti();
// quello che si sta scrivendo resta, anche se la pagina si ricarica
const CB = 'flu-bozze'; let bz = {}; try { bz = JSON.parse(sessionStorage.getItem(CB)) || {}; } catch (e) { /* senza memoria */ }
tutti('#exs .ex').forEach(d => { const i = d.querySelector('input'), k = d.dataset.e; if (bz[k]) i.value = bz[k]; i.addEventListener('input', () => { bz[k] = i.value; try { sessionStorage.setItem(CB, JSON.stringify(bz)); } catch (e) { /* senza memoria */ } }); });
}
