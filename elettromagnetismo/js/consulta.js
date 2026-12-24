// Per esercitarsi e consultare: soluzioni svolte con calcolatore, esercizi, formulario, storia, libri
'use strict';
{
const R_ = String.raw, c0 = 299792458, e0 = 8.8541878e-12, m0 = 1.25663706e-6, qe = 1.602176634e-19, me = 9.1093837e-31;
// ---------- soluzioni: [titolo, prologo, passi, commento, cursori [chiave, nome, min, max, passo, valore, formato], funzione -> [numero, frase], tappa]
const SOL = [
  ['Il campo di un anello carico', 'Una carica $Q$ è distribuita su un anello di raggio $a$. Quanto vale il campo sull\'asse, a distanza $z$ dal centro?', [
    R_`Ogni pezzetto $dq$ dista $r=\sqrt{a^2+z^2}$ dal punto.`,
    R_`Per simmetria le componenti di traverso si cancellano a coppie. Resta quella lungo l'asse, con $\cos\alpha=z/r$.`,
    R_`$$E_z=\oint\frac{dq}{4\pi\varepsilon_0r^2}\,\frac zr$$`,
    R_`$r$ e $z$ sono uguali per tutti i pezzetti, quindi escono dall'integrale: $$E_z=\frac{Qz}{4\pi\varepsilon_0(a^2+z^2)^{3/2}}$$`,
    R_`Il massimo si ha dove la derivata è zero: $a^2+z^2-3z^2=0$, cioè $z=a/\sqrt2$.`],
    R_`Due controlli. Al centro, $z=0$, il campo è zero: tutte le spinte si pareggiano. Da lontano, $z\gg a$, diventa $Q/4\pi\varepsilon_0z^2$: l'anello sembra un punto. Un elettrone messo vicino al centro di un anello positivo oscilla come una molla.`,
    [['Q', 'Carica', .1, 10, .1, 1, v => it(v, 1) + ' nC'], ['a', 'Raggio', 1, 20, .5, 5, v => it(v, 1) + ' cm'], ['z', 'Distanza dal centro', 0, 40, .5, 3.5, v => it(v, 1) + ' cm']],
    s => [it(8.98755e9 * s.Q * 1e-9 * s.z / 100 / ((s.a * s.a + s.z * s.z) / 1e4) ** 1.5, 0) + ' V/m', `Il campo è massimo a ${it(s.a / Math.SQRT2, 1)} cm dal centro.`], 'campo'],
  ['La carica e lo specchio', 'Una carica $q$ è a distanza $d$ da una grande lastra di metallo collegata a terra. Con che forza viene attirata?', [
    R_`Sulla lastra $V=0$. Le cariche del metallo si dispongono, ma non sappiamo come.`,
    R_`Trucco: togliamo la lastra e mettiamo una carica $-q$ nel punto speculare. Sul piano di mezzo ogni punto è equidistante dalle due, quindi $V=0$.`,
    R_`Dalla parte di $q$ le sorgenti e i valori al bordo sono gli stessi. Per il teorema di unicità anche il campo è lo stesso.`,
    R_`La forza è quella fra $q$ e l'immagine, a distanza $2d$: $$F=\frac{q^2}{4\pi\varepsilon_0(2d)^2}$$`,
    R_`La carica indotta si legge dal campo sulla lastra: $\sigma(s)=-\dfrac{q\,d}{2\pi(s^2+d^2)^{3/2}}$. Integrata dà esattamente $-q$.`],
    R_`Per allontanare la carica serve un lavoro $W=\dfrac{q^2}{16\pi\varepsilon_0d}$: la <b>metà</b> dell'energia di due cariche vere, perché il campo esiste solo da una parte. Questa attrazione contribuisce all'energia che serve per strappare un elettrone da un metallo.`,
    [['q', 'Carica', .1, 10, .1, 2, v => it(v, 1) + ' nC'], ['d', 'Distanza dalla lastra', .2, 10, .1, 1, v => it(v, 1) + ' cm']],
    s => [it(8.98755e9 * (s.q * 1e-9) ** 2 / (2 * s.d / 100) ** 2 * 1e6, 1) + ' µN', `Lavoro per portarla lontanissimo: ${it(8.98755e9 * (s.q * 1e-9) ** 2 / (4 * s.d / 100) * 1e9, 1)} nanojoule.`], 'conduttori'],
  ['Pesare gli atomi', 'Uno ione di massa $m$ e carica $e$ viene accelerato da una tensione $V$ ed entra in un campo magnetico. Dove finisce?', [
    R_`L'energia guadagnata è $eV=\tfrac12mv^2$, quindi $v=\sqrt{2eV/m}$.`,
    R_`Nel campo la forza $evB$ è perpendicolare alla velocità e fa da forza centripeta: $evB=mv^2/r$.`,
    R_`Da cui $r=\dfrac{mv}{eB}$ e, sostituendo $v$, $$r=\frac1B\sqrt{\frac{2mV}e}$$`,
    R_`Dopo mezzo giro lo ione colpisce la lastra a distanza $2r$ dall'ingresso.`],
    R_`Masse diverse finiscono in punti diversi: è lo <b>spettrometro di massa</b>. Così Aston, nel 1919, scoprì che il neon ha atomi di massa 20 e di massa 22. Gli isotopi.`,
    [['m', 'Massa', 1, 240, 1, 20, v => it(v, 0) + ' unità'], ['V', 'Tensione', .5, 20, .5, 5, v => it(v, 1) + ' kV'], ['B', 'Campo', .05, 2, .05, .5, v => it(v, 2) + ' T']],
    s => { const r = Math.sqrt(2 * s.m * 1.66054e-27 * s.V * 1000 / qe) / s.B; return [it(2 * r * 100, 1) + ' cm', `Punto di arrivo dall'ingresso. Un isotopo con due unità in più cadrebbe ${it(2 * r * 1000 * (Math.sqrt((s.m + 2) / s.m) - 1), 1)} mm più in là.`]; }, 'lorentz'],
  ['La calamita che cade piano', 'Una calamita cade dentro un tubo di rame. Il rame non è magnetico, eppure la calamita scende lentissima. Perché?', [
    R_`Mentre passa, il flusso attraverso ogni anello di tubo cambia. Nasce una f.e.m. e quindi una corrente.`,
    R_`La f.e.m. in un anello è $\dfrac{d\Phi}{dt}=v\,\dfrac{d\Phi}{dz}$: proporzionale alla velocità.`,
    R_`La potenza dissipata, sommata su tutti gli anelli, va come $v^2$: la chiamiamo $kv^2$.`,
    R_`Quella potenza la fornisce la forza frenante: $Fv=kv^2$, dunque $F=kv$.`,
    R_`La velocità limite si ha quando il freno pareggia il peso: $v_\infty=\dfrac{mg}k$. Per una calamita piccola, di momento $\mu$, in un tubo di raggio $a$ e spessore $w\ll a$: $$k=\frac{45\,\mu_0^2\mu^2\sigma w}{1024\,a^4}$$`],
    R_`È il freno a correnti parassite dei treni ad alta velocità e delle montagne russe: nessun contatto, nessuna usura. Ma a velocità zero non frena, quindi non può tenere fermo niente. Con un superconduttore, invece, la calamita resterebbe sospesa.`,
    [['u', 'Momento della calamita', .1, 2, .05, .6, v => it(v, 2) + ' A·m²'], ['a', 'Raggio del tubo', 5, 20, .5, 8, v => it(v, 1) + ' mm'], ['w', 'Spessore', .5, 3, .1, 1.5, v => it(v, 1) + ' mm'], ['m', 'Massa', 2, 50, 1, 8, v => it(v, 0) + ' g']],
    s => { const k = 45 * m0 * m0 * s.u * s.u * 5.96e7 * s.w * 1e-3 / 1024 / (s.a * 1e-3) ** 4, v = s.m * 1e-3 * 9.8 / k; return [it(v * 100, v < 1 ? 1 : 0) + ' cm/s', `Velocità limite. Un metro di tubo in ${it(1 / v, 1)} secondi, contro 0,45 in caduta libera.${v > 1.5 ? ' Con un freno così debole non fa in tempo a raggiungerla.' : ''}`]; }, 'faraday'],
  ['Quanto entra la luce in un metallo', 'Un\'onda di frequenza $f$ arriva su un metallo. Fin dove penetra?', [
    R_`Nel metallo la corrente $\vec J=\sigma\vec E$ domina su quella di spostamento.`,
    R_`Prendendo il rotore di Faraday: $\nabla^2\vec E=\mu_0\sigma\,\partial_t\vec E$. Non è un'equazione d'onda ma di <b>diffusione</b>, come quella del calore.`,
    R_`Con $\vec E\propto e^{i(kz-\omega t)}$: $k^2=i\omega\mu_0\sigma$.`,
    R_`$\sqrt i=(1+i)/\sqrt2$, quindi $k=\dfrac{1+i}\delta$ con $$\delta=\sqrt{\frac{2}{\omega\mu_0\sigma}}$$`,
    R_`Il campo si riduce a un terzo circa ($1/e$) ogni $\delta$: è l'<b>effetto pelle</b>.`],
    R_`A 50 Hz nel rame quasi un centimetro, a 1 GHz due millesimi di millimetro. Per questo la griglia del microonde basta a fermare le onde, e nelle radiofrequenze i conduttori si argentano solo in superficie.`,
    [['f', 'Frequenza (potenza di dieci, in Hz)', 1, 11, .1, 9, v => sciP(10 ** v)], ['s', 'Conducibilità', 1, 63, 1, 60, v => it(v, 0) + ' milioni di S/m']],
    s => { const d = Math.sqrt(2 / (2 * PI * 10 ** s.f * m0 * s.s * 1e6)); return [d > 1e-3 ? it(d * 1000, 1) + ' mm' : it(d * 1e6, 2) + ' µm', 'Rame 60, alluminio 37, ferro 10. (Per il ferro la permeabilità magnetica accorcia ancora la profondità.)']; }, 'conduttori'],
  ['Una vela spinta dalla luce', 'Una vela a specchio di massa $m$ e area $A$ è illuminata dal Sole a distanza $r$. La luce può battere la gravità?', [
    R_`La luce porta quantità di moto: densità di flusso $S/c$ per ogni metro quadro.`,
    R_`Uno specchio la rimanda indietro, quindi riceve il doppio: pressione $P=2S/c$.`,
    R_`A distanza $r$ dal Sole $S=\dfrac{L_\odot}{4\pi r^2}$. Forza della luce: $F_l=\dfrac{2L_\odot A}{4\pi r^2c}$.`,
    R_`Gravità: $F_g=\dfrac{GM_\odot m}{r^2}$. Anche lei va come $1/r^2$!`,
    R_`Il rapporto non dipende dalla distanza: $$\frac{F_l}{F_g}=\frac{L_\odot}{2\pi cGM_\odot}\,\frac Am$$`],
    R_`Conta solo quanto pesa un metro quadro di vela. Sotto circa 1,5 grammi al metro quadro vince la luce, ovunque nel sistema solare. IKAROS (2010) e LightSail 2 (2019) hanno volato con vele più pesanti, che sentivano la spinta senza battere la gravità.`,
    [['g', 'Massa per metro quadro, tutto compreso', .2, 100, .2, 10, v => it(v, 1) + ' g'], ['r', 'Distanza dal Sole', .2, 5, .05, 1, v => it(v, 2) + ' UA']],
    s => { const k = 3.828e26 / (2 * PI * c0 * 1.32712e20) / (s.g / 1000), a = k * 1.32712e20 / (s.r * 1.495979e11) ** 2; return [it(k, 3), `Rapporto fra spinta della luce e gravità. Accelerazione data dalla luce: ${it(a * 1000, 2)} mm/s²${k >= 1 ? ': la vela si allontana senza motore.' : `, cioè ${it(a * 86400, 0)} m/s guadagnati ogni giorno.`}`]; }, 'poynting'],
  ['La velocità di un campo che sparisce', 'Vedi $\\vec E$ ed $\\vec B$ ad angolo retto. A che velocità devi correre per vederne uno solo?', [
    R_`Se $\vec E\cdot\vec B=0$ è possibile, perché questo prodotto è invariante e resta zero.`,
    R_`Sia $\vec E=E\hat z$, $\vec B=B\hat y$. Correndo lungo $x$ a velocità $v$: $E'_z=\gamma(E+vB)$, $B'_y=\gamma(B+vE/c^2)$.`,
    R_`$E'=0$ richiede $v=-E/B$. È possibile solo se $E\lt cB$.`,
    R_`$B'=0$ richiede $v=-c^2B/E$. È possibile solo se $E\gt cB$.`,
    R_`Il campo che resta si trova dall'altro invariante: $B'=\sqrt{B^2-E^2/c^2}$ oppure $E'=\sqrt{E^2-c^2B^2}$.`],
    R_`Se $E=cB$ esatto servirebbe $v=c$, e non si può: è un'onda di luce. È anche il modo più rapido di risolvere il moto di una carica in campi incrociati: si va nel riferimento giusto, si risolve il caso facile, si torna indietro.`,
    [['E', 'Campo elettrico', 0, 600, 5, 100, v => it(v, 0) + ' MV/m'], ['B', 'Campo magnetico', .05, 2, .05, 1, v => it(v, 2) + ' T']],
    s => { const E = s.E * 1e6, cB = c0 * s.B; return Math.abs(E - cB) < 1e-3 * cB ? ['c', 'È luce: nessuno può raggiungerla.'] : E < cB ? [it(E / cB, 3) + ' c', `Sparisce E. Resta B′ = ${it(Math.sqrt(s.B ** 2 - (E / c0) ** 2), 3)} T.`] : [it(cB / E, 3) + ' c', `Sparisce B. Resta E′ = ${it(Math.sqrt(E * E - cB * cB) / 1e6, 0)} MV/m.`]; }, 'tensore']];
function sciP(v) { const u = [[1e9, 'GHz'], [1e6, 'MHz'], [1e3, 'kHz'], [1, 'Hz']].find(q => v >= q[0] * .999); return it(v / u[0], v / u[0] < 10 ? 1 : 0) + ' ' + u[1]; }

// ---------- esercizi: [chiave, testo, risposta, unità, passi, tappa]
const EX = [
  ['ele', 'Un palloncino ha una carica di −1,6 nanocoulomb. Quanti <b>miliardi</b> di elettroni in più ha?', 10, '', ['Ogni elettrone porta $1{,}6\\times10^{-19}$ C.', '$1{,}6\\times10^{-9}/1{,}6\\times10^{-19}=10^{10}$, cioè 10 miliardi.'], 'carica'],
  ['cou', 'Due cariche da 1 µC si respingono con 9 newton a 10 cm. Con quanti newton a 30 cm?', 1, 'newton', ['La distanza triplica.', 'La forza si divide per $3^2=9$.'], 'coulomb'],
  ['camp', 'Una carica di 2 nC sente una forza di 6 micronewton. Quanto vale il campo in quel punto?', 3000, 'V/m', ['$E=F/q$.', '$6\\times10^{-6}/2\\times10^{-9}=3000$ N/C, che è lo stesso di V/m.'], 'campo'],
  ['gau', 'Una scatola chiusa contiene cariche per +5, −2 e +1 nC. Fuori ce n\'è una da +10 nC. Quale carica totale (in nC) conta per il flusso?', 4, 'nC', ['Contano solo quelle dentro.', '$5-2+1=4$.'], 'gauss'],
  ['vol', 'Un elettrone attraversa una differenza di potenziale di 100 volt partendo da fermo. Quanta energia guadagna, in elettronvolt?', 100, 'eV', ['L\'elettronvolt è definito così: l\'energia di una carica $e$ che scende di un volt.', '100 volt, 100 eV.'], 'potenziale'],
  ['cap', 'Un condensatore da 10 µF è carico a 200 volt. Quanta energia contiene?', .2, 'joule', ['$U=\\tfrac12CV^2$.', '$0{,}5\\cdot10^{-5}\\cdot4\\times10^4=0{,}2$ J.'], 'condensatore'],
  ['ohm', 'Una stufa da 2300 watt funziona a 230 volt. Qual è la sua resistenza?', 23, 'ohm', ['$I=P/V=10$ A.', '$R=V/I=23$ Ω.'], 'corrente'],
  ['rc', 'Un condensatore da 200 µF si scarica su 50 kΩ. Dopo quanti secondi la tensione è scesa al 37% (cioè a 1/e)?', 10, 'secondi', ['È il tempo caratteristico $\\tau=RC$.', '$5\\times10^4\\cdot2\\times10^{-4}=10$ s.'], 'circuito'],
  ['fil', 'Che campo magnetico c\'è a 2 cm da un filo con 5 ampere?', 50, 'microtesla', ['$B=\\mu_0I/2\\pi r=2\\times10^{-7}\\,I/r$.', '$2\\times10^{-7}\\cdot5/0{,}02=5\\times10^{-5}$ T, come la Terra.'], 'oersted'],
  ['cic', 'Un elettrone a $8{,}8\\times10^6$ m/s entra ad angolo retto in un campo di 1 millitesla. Raggio del cerchio, in centimetri? (Massa $9{,}11\\times10^{-31}$ kg.)', 5, 'cm', ['$r=mv/eB$.', '$9{,}11\\times10^{-31}\\cdot8{,}8\\times10^6/(1{,}6\\times10^{-19}\\cdot10^{-3})\\approx0{,}05$ m.'], 'lorentz'],
  ['sol', 'Un solenoide ha 2000 spire al metro e 4 ampere. Quanto vale il campo dentro, in millitesla?', 10.05, 'mT', ['$B=\\mu_0nI$.', '$1{,}257\\times10^{-6}\\cdot2000\\cdot4=0{,}01005$ T.'], 'bobina'],
  ['far', 'In una bobina di 100 spire il flusso per spira passa da 0 a 3 mWb in 0,1 secondi. Tensione media?', 3, 'volt', ['$|\\mathcal E|=N\\,\\Delta\\Phi/\\Delta t$.', '$100\\cdot0{,}003/0{,}1=3$ V.'], 'faraday'],
  ['lc', 'Una bobina da 1 mH e un condensatore da 1 nF. A che frequenza oscillano, in kilohertz?', 159.2, 'kHz', ['$f=\\dfrac1{2\\pi\\sqrt{LC}}$.', '$\\sqrt{10^{-3}\\cdot10^{-9}}=10^{-6}$ s, quindi $f=10^6/2\\pi=159$ kHz.'], 'induttanza'],
  ['spo', 'Un condensatore si carica con 3 ampere. Quanto vale la corrente di spostamento fra le lastre?', 3, 'ampere', ['$I_s=\\varepsilon_0\\,d\\Phi_E/dt$ e $\\Phi_E=Q/\\varepsilon_0$.', 'Quindi $I_s=dQ/dt$: la stessa corrente del filo.'], 'spostamento'],
  ['lam', 'La tua radio riceve a 100 MHz. Quanto è lunga l\'onda?', 3, 'metri', ['$\\lambda=c/f$.', '$3\\times10^8/10^8=3$ m.'], 'spettro'],
  ['eb', 'Un\'onda ha campo elettrico massimo di 300 V/m. Quanto vale al massimo B, in microtesla?', 1, 'microtesla', ['In un\'onda $B=E/c$.', '$300/3\\times10^8=10^{-6}$ T.'], 'luce3d'],
  ['mal', 'Luce non polarizzata attraversa due filtri con un angolo di 60° fra loro. Quale percentuale esce?', 12.5, '%', ['Il primo ne lascia metà.', 'Il secondo $\\cos^260°=\\tfrac14$: in tutto un ottavo.'], 'polarizzazione'],
  ['sne', 'La luce passa dall\'aria all\'acqua ($n=1{,}33$) con angolo di 45°. A che angolo prosegue?', 32.1, 'gradi', ['$\\sin\\theta_2=\\sin45°/1{,}33=0{,}532$.', '$\\theta_2=32{,}1°$.'], 'rifrazione'],
  ['ray', 'Quante volte la luce a 400 nm è diffusa più di quella a 800 nm?', 16, 'volte', ['Conta $1/\\lambda^4$.', 'Metà lunghezza d\'onda, $2^4=16$ volte.'], 'cielo'],
  ['lar', 'Raddoppi l\'accelerazione di una carica. Per quanto si moltiplica la potenza che emette?', 4, 'volte', ['Formula di Larmor: $P\\propto a^2$.', '$2^2=4$.'], 'scossa'],
  ['ab', 'Con quale flusso, in unità di $h/e$, le frange di Aharonov-Bohm tornano per la prima volta identiche?', 1, 'h/e', ['La fase è $2\\pi\\Phi/\\Phi_0$.', 'Torna uguale dopo un giro intero.'], 'aharonov'],
  ['inv', 'In un riferimento $E=5$ e $cB=3$ (stesse unità), ad angolo retto. Quanto vale E per chi vede solo un campo elettrico?', 4, '', ['$E^2-c^2B^2$ è lo stesso per tutti: $25-9=16$.', 'Se $B=0$, $E^2=16$.'], 'tensore'],
  ['gam', 'Una carica corre a 0,8 c. Di fianco a lei il campo è più forte di quanto, rispetto a una carica ferma?', 1.667, 'volte', ['Di fianco il fattore è $\\gamma$.', '$1/\\sqrt{1-0{,}64}=1/0{,}6=1{,}67$.'], 'covariante']];

const FORM = [
  ['Le equazioni', [['Gauss', R_`\nabla\cdot\vec E=\frac{\rho}{\varepsilon_0}`], ['Niente cariche magnetiche', R_`\nabla\cdot\vec B=0`], ['Faraday', R_`\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}`], ['Ampère-Maxwell', R_`\nabla\times\vec B=\mu_0\vec J+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}`], ['Forza di Lorentz', R_`\vec F=q(\vec E+\vec v\times\vec B)`], ['Conservazione della carica', R_`\frac{\partial\rho}{\partial t}+\nabla\cdot\vec J=0`]]],
  ['Cariche ferme', [['Coulomb', R_`F=\frac{q_1q_2}{4\pi\varepsilon_0r^2}`], ['Potenziale', R_`\vec E=-\nabla V,\quad\nabla^2V=-\frac\rho{\varepsilon_0}`], ['Dipolo elettrico', R_`\vec E=\frac{3(\vec p\cdot\hat r)\hat r-\vec p}{4\pi\varepsilon_0r^3}`], ['Condensatore', R_`C=\varepsilon_0\varepsilon_r\frac Ad,\quad U=\tfrac12CV^2`], ['Alla superficie di un metallo', R_`\vec E=\frac\sigma{\varepsilon_0}\hat n`]]],
  ['Correnti', [['Ohm', R_`V=RI,\quad\vec J=\sigma\vec E`], ['Biot-Savart', R_`\vec B=\frac{\mu_0I}{4\pi}\oint\frac{d\vec\ell\times\hat r}{r^2}`], ['Filo e solenoide', R_`B=\frac{\mu_0I}{2\pi r},\qquad B=\mu_0nI`], ['Dipolo magnetico', R_`\vec B=\frac{\mu_0}{4\pi}\frac{3(\vec m\cdot\hat r)\hat r-\vec m}{r^3}`], ['Ciclotrone', R_`r=\frac{mv_\perp}{qB},\quad\omega=\frac{qB}m`], ['Circuiti', R_`\tau=RC,\qquad\omega_0=\frac1{\sqrt{LC}}`]]],
  ['Energia', [['Densità', R_`u=\tfrac12\varepsilon_0E^2+\frac{B^2}{2\mu_0}`], ['Vettore di Poynting', R_`\vec S=\frac1{\mu_0}\vec E\times\vec B`], ['Bilancio', R_`\partial_tu+\nabla\cdot\vec S=-\vec J\cdot\vec E`], ['Quantità di moto', R_`\vec g=\frac{\vec S}{c^2}`]]],
  ['Onde', [['Velocità', R_`c=\frac1{\sqrt{\mu_0\varepsilon_0}}=\lambda f`], ['Onda piana', R_`\vec B=\frac1c\hat k\times\vec E`], ['Malus', R_`I=I_0\cos^2\theta`], ['Snell', R_`n_1\sin\theta_1=n_2\sin\theta_2`], ['Brewster', R_`\tan\theta_B=\frac{n_2}{n_1}`], ['Larmor', R_`P=\frac{q^2a^2}{6\pi\varepsilon_0c^3}`], ['Dipolo oscillante', R_`\langle P\rangle=\frac{p_0^2\omega^4}{12\pi\varepsilon_0c^3}`]]],
  ['Un solo campo', [['Potenziali', R_`\vec B=\nabla\times\vec A,\quad\vec E=-\nabla\phi-\partial_t\vec A`], ['Gauge', R_`A_\mu\to A_\mu+\partial_\mu\chi`], ['Tensore', R_`F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu`], ['Maxwell in due righe', R_`\partial_\mu F^{\nu\mu}=\mu_0J^\nu,\quad\partial_{[\lambda}F_{\mu\nu]}=0`], ['Invarianti', R_`E^2-c^2B^2,\qquad\vec E\cdot\vec B`], ['Forza', R_`\frac{dp^\mu}{d\tau}=qF^{\mu\nu}u_\nu`], ['Azione', R_`S=\int\left(-\frac1{4\mu_0}F_{\mu\nu}F^{\mu\nu}+A_\mu J^\mu\right)d^4x`], ['Aharonov-Bohm', R_`\Delta\varphi=\frac{q\Phi}\hbar`]]]];

const STORIA = [
  ['VI sec. a.C.', 'L\'ambra e la pietra', 'Secondo la tradizione Talete osserva che l\'ambra strofinata attira le pagliuzze e che certe pietre attirano il ferro. Ambra in greco si dice «élektron», e le pietre venivano da una regione chiamata Magnesia.', 'carica', 0],
  ['1600', 'Due cose diverse', 'William Gilbert, medico della regina Elisabetta, separa per la prima volta i fenomeni elettrici da quelli magnetici, e capisce che la Terra è una grande calamita.', 'bobina', 0],
  ['1785', 'La bilancia di Coulomb', 'Charles-Augustin de Coulomb misura con un filo che si torce la legge dell\'inverso del quadrato. Cavendish l\'aveva già provata, con più precisione, ma non pubblicò.', 'coulomb', 1],
  ['1800', 'La pila', 'Alessandro Volta impila dischi di zinco e rame separati da panno bagnato. Per la prima volta si ha una corrente che dura.', 'corrente', 1],
  ['1820', 'L\'ago si muove', 'Hans Christian Ørsted vede una corrente spostare una bussola. In poche settimane Ampère, Biot e Savart trovano le leggi.', 'oersted', 1],
  ['1831', 'Il campo che cambia', 'Michael Faraday, figlio di un fabbro ed ex rilegatore di libri, scopre l\'induzione. Disegna linee di campo dove i matematici scrivono formule. Joseph Henry arriva allo stesso risultato in America.', 'faraday', 1],
  ['1865', 'La luce è un\'onda elettromagnetica', 'James Clerk Maxwell pubblica «Una teoria dinamica del campo elettromagnetico». Aggiunge la corrente di spostamento e trova la velocità della luce fra le costanti dell\'elettricità.', 'onda', 1],
  ['1884', 'Quattro righe', 'Oliver Heaviside riscrive la teoria di Maxwell con i vettori. Le equazioni che studiamo oggi hanno la sua forma. Nello stesso anno Poynting descrive il viaggio dell\'energia.', 'maxwell', 0],
  ['1888', 'Le onde di Hertz', 'Heinrich Hertz produce e riceve onde radio nel suo laboratorio. A chi gli chiede a che cosa servano, secondo un racconto celebre, risponde: a niente. Muore nel 1894, a 36 anni.', 'antenna', 0],
  ['1905', 'Sui corpi in movimento', 'Albert Einstein parte dalla calamita e dalla bobina di Faraday e arriva alla relatività. Le equazioni di Maxwell non hanno bisogno di nessuna correzione.', 'filo', 1],
  ['1908', 'La tabella', 'Hermann Minkowski unisce E e B in un tensore a quattro dimensioni.', 'tensore', 0],
  ['1918', 'La gauge', 'Hermann Weyl cerca di unire gravità ed elettromagnetismo chiedendo la libertà di cambiare unità di misura in ogni punto. Così com\'è l\'idea è sbagliata. Dieci anni dopo, applicata alla fase dell\'elettrone, diventa la base della fisica delle particelle.', 'gauge', 0],
  ['1947-1949', 'Luce e materia', 'Tomonaga, Schwinger, Feynman e Dyson completano l\'elettrodinamica quantistica. Oggi la teoria e l\'esperimento concordano sul magnetismo dell\'elettrone per una dozzina di cifre.', 'fotone', 1],
  ['1959', 'Il potenziale si vede', 'Aharonov e Bohm prevedono che un elettrone senta A anche dove i campi sono zero. Tonomura lo conferma senza ambiguità nel 1986.', 'aharonov', 0]];

const LIBRI = [
  ['Per cominciare', [
    ['Richard Feynman', 'La fisica di Feynman, volume 2', 'Tutto l\'elettromagnetismo raccontato da chi ne ha costruito la versione quantistica. In inglese si legge gratis su <a href="https://www.feynmanlectures.caltech.edu/II_toc.html" target="_blank" rel="noopener">feynmanlectures.caltech.edu</a>.'],
    ['Leonard Susskind, Art Friedman', 'Relatività ristretta e teoria classica dei campi (Il minimo teorico)', 'Arriva al tensore F con pochissima matematica di partenza. Raffaello Cortina.'],
    ['Daniel Fleisch', 'A Student\'s Guide to Maxwell\'s Equations', 'Un intero libretto per spiegare quattro righe, simbolo per simbolo. In inglese, Cambridge.']]],
  ['Il corso vero', [
    ['David Griffiths', 'Introduction to Electrodynamics', 'Il più chiaro di tutti, con moltissimi problemi. Seguilo accanto al percorso Completo. In inglese, Cambridge.'],
    ['Edward Purcell, David Morin', 'Electricity and Magnetism', 'Il magnetismo ricavato dalla relatività, come nella tappa sul filo. In inglese, Cambridge.'],
    ['Corrado Mencuccini, Vittorio Silvestrini', 'Fisica. Elettromagnetismo e ottica', 'Testo italiano di riferimento per i corsi universitari del secondo semestre.']]],
  ['Più in alto', [
    ['Lev Landau, Evgenij Lifšic', 'Teoria dei campi', 'Parte dalla relatività e dall\'azione, e ne deduce Maxwell. Unità di Gauss e segnatura (+,−,−,−). Editori Riuniti.'],
    ['John David Jackson', 'Elettrodinamica classica', 'Il riferimento per tutti, temuto dagli studenti di mezzo mondo. Zanichelli.'],
    ['John Baez, Javier Muniain', 'Gauge Fields, Knots and Gravity', 'Forme differenziali, connessioni, Yang-Mills e gravità, con grande chiarezza. In inglese, World Scientific.']]]];

const tappa = id => { const l = LEZ.find(x => x.id === id); return `<a href="#${id}">${l ? l.t : 'Soluzioni svolte'}</a>`; };
const apre = (h, p) => `<div class="band"><div class="in"><h1>${h}</h1><p>${p}</p>`;
$('parole').insertAdjacentHTML('beforebegin',
  `<section id="soluzioni" hidden>${apre('Soluzioni svolte', 'Sette problemi veri, dalla prima riga al risultato. A destra di ognuno c\'è un calcolatore: cambia i numeri e guarda che cosa succede.')}</div></div>${SOL.map((s, i) => `<div class="band sol"><div class="in"><h2>${s[0]}</h2><div><p>${s[1]}</p><ol>${s[2].map(p => `<li>${p}</li>`).join('')}</ol><p>${s[3]}</p><p>Tappa collegata: ${tappa(s[6])}.</p></div><aside data-s="${i}">${s[4].map(v => `<label for="s${i}${v[0]}">${v[1]}: <span class="v"></span></label><input type="range" id="s${i}${v[0]}" data-k="${v[0]}" min="${v[2]}" max="${v[3]}" step="${v[4]}" value="${v[5]}">`).join('')}<output aria-live="polite"></output><p class="n"></p></aside></div></div>`).join('')}</section>`
  + `<section id="esercizi" hidden>${apre('Esercizi', 'Dal più facile al più difficile. Scrivi solo il numero, con la virgola o con il punto: va bene un\'approssimazione entro il 2%. Se ti blocchi, scopri un passo alla volta.')}<p id="punti" aria-live="polite"></p><div id="prog"><i></i></div><div id="exs">${EX.map(e => `<div class="ex" data-e="${e[0]}"><div><p>${e[1]}</p><ol class="passi" hidden>${e[4].map(x => `<li hidden>${x}</li>`).join('')}</ol><div class="seg"><button type="button" class="pss">Mostra un passo</button></div><p>Ripassa: ${tappa(e[5])}</p></div><div><form><input type="text" autocomplete="off" aria-label="La tua risposta" placeholder="${e[3] ? 'in ' + e[3] : 'un numero'}"><button>Controlla</button></form><p class="r" aria-live="polite"></p></div></div>`).join('')}</div></div></div></section>`
  + `<section id="formule" hidden>${apre('Tutto in una pagina', 'Le formule del corso, una accanto all\'altra. Unità del Sistema Internazionale, segnatura (−,+,+,+).')}${FORM.map(([n, f]) => `<h2>${n}</h2><div class="reg">${f.map(([a, b]) => `<div><b>${a}</b>$$${b}$$</div>`).join('')}</div>`).join('')}</div></div></section>`
  + `<section id="storia" hidden>${apre('Un po\' di storia', 'Dall\'ambra dei Greci alla fibra ottica: come tre misteri diversi sono diventati una cosa sola.')}${STORIA.map(([a, t, x, l, gr]) => `<div class="anno${gr ? ' g' : ''}"><b>${a}</b><div><h3>${t}</h3><p>${x}</p><p>${tappa(l)}</p></div></div>`).join('')}</div></div></section>`);
$('parole').insertAdjacentHTML('afterend', `<section id="libri" hidden>${apre('I libri', 'Dove andare dopo, dal più semplice al più impegnativo.')}<div class="lib">${LIBRI.map(([n, l]) => `<h3>${n}</h3>${l.map(([a, t, d]) => `<div><b>${t}</b><span>${a}</span><small>${d}</small></div>`).join('')}`).join('')}</div></div></div></section>`);

// calcolatori delle soluzioni
tutti('#soluzioni aside').forEach(a => { const S = SOL[a.dataset.s], conto = () => { const s = {}; S[4].forEach((v, i) => { const e = a.querySelectorAll('input')[i]; s[v[0]] = +e.value; a.querySelectorAll('.v')[i].textContent = v[6](+e.value); }); const [n, t] = S[5](s); a.querySelector('output').textContent = n; a.querySelector('.n').textContent = t; }; a.oninput = conto; conto(); });

// esercizi: quelli risolti restano segnati
let fatti = {}; try { fatti = JSON.parse(localStorage.getItem('ele-esercizi')) || {}; } catch (e) { /* senza memoria */ }
const punti = () => { const n = EX.filter(e => fatti[e[0]]).length; $('punti').textContent = `${n} su ${EX.length} risolti`; $('prog').firstElementChild.style.width = n / EX.length * 100 + '%'; };
tutti('#exs .ex').forEach(d => {
  const e = EX.find(x => x[0] === d.dataset.e), r = d.querySelector('.r'), passi = d.querySelector('.passi'), b = d.querySelector('.pss'); if (fatti[e[0]]) r.textContent = 'Già risolto.';
  b.onclick = () => { passi.hidden = false; const n = passi.querySelector('li[hidden]'); if (n) n.hidden = false; if (!passi.querySelector('li[hidden]')) b.hidden = true; };
  d.querySelector('form').onsubmit = ev => { ev.preventDefault(); const t = d.querySelector('input').value.trim().replace(/\s/g, '').replace('−', '-').replace(',', '.'), v = parseFloat(t); if (!t || !isFinite(v)) { r.textContent = 'Scrivi un numero.'; return; } const ok = Math.abs(v - e[2]) <= Math.abs(e[2]) * .02 + 1e-9; r.textContent = ok ? 'Giusto.' : vic(Math.abs(v / e[2]), 10, .3) || vic(Math.abs(v / e[2]), .1, .003) ? 'Le cifre ci sono, controlla la virgola.' : 'Non ancora. Prova a scoprire un passo.'; if (ok) { fatti[e[0]] = 1; try { localStorage.setItem('ele-esercizi', JSON.stringify(fatti)); } catch (x) { /* senza memoria */ } punti(); } };
});
punti();
}
