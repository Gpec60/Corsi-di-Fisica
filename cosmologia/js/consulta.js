// Per esercitarsi e consultare: soluzioni svolte con calcolatore, esercizi, formulario, storia, libri
'use strict';
{
const R_ = String.raw, mp = 1.67262192e-27, me = 9.1093837e-31, as = PI / 648000;
const piatto = m => ({m, r: 9.1e-5, l: 1 - m - 9.1e-5});
// ---------- soluzioni: [titolo, prologo, passi, commento, cursori [chiave, nome, min, max, passo, valore, formato], funzione -> [numero, frase], tappa]
const SOL = [
  ['L\'età dell\'universo, in una riga', 'Un universo piatto con materia ed energia oscura costante. Quanti anni ha? L\'integrale si fa per intero, senza computer.', [
    R_`Equazione di Friedmann, trascurando la radiazione: $\dot a^2=H_0^2\left(\dfrac{\Omega_m}a+\Omega_\Lambda a^2\right)$, con $\Omega_\Lambda=1-\Omega_m$.`,
    R_`Separo le variabili: $H_0\,t=\displaystyle\int_0^a\frac{\sqrt{a'}\,da'}{\sqrt{\Omega_m+\Omega_\Lambda a'^3}}$.`,
    R_`Sostituisco $u=\sqrt{\Omega_\Lambda/\Omega_m}\;a'^{3/2}$, quindi $\sqrt{a'}\,da'=\dfrac23\sqrt{\dfrac{\Omega_m}{\Omega_\Lambda}}\,du$.`,
    R_`L'integrale diventa $\dfrac2{3\sqrt{\Omega_\Lambda}}\displaystyle\int\frac{du}{\sqrt{1+u^2}}$, cioè un seno iperbolico inverso.`,
    R_`$$t_0=\frac2{3H_0\sqrt{\Omega_\Lambda}}\,\mathrm{arsinh}\sqrt{\frac{\Omega_\Lambda}{\Omega_m}}$$`,
    R_`Invertendo: $a(t)=\left(\dfrac{\Omega_m}{\Omega_\Lambda}\right)^{1/3}\sinh^{2/3}\left(\tfrac32\sqrt{\Omega_\Lambda}\,H_0t\right)$. All'inizio va come $t^{2/3}$, alla fine come un'esponenziale.`],
    R_`Per $\Omega_\Lambda\to0$ si ritrova $\frac23H_0^{-1}$: 9,6 miliardi di anni, meno delle stelle più vecchie. Era il «problema dell'età» degli anni Novanta, e l'energia oscura l'ha risolto. Trascurare la radiazione costa meno di dieci milioni di anni.`,
    [['h', 'Costante di Hubble', 60, 80, .1, 67.7, v => it(v, 1) + ' km/s/Mpc'], ['m', 'Materia Ωm', .1, .99, .01, .31, v => it(v, 2)]],
    s => { const l = 1 - s.m, t = 977.792 / s.h * 2 / 3 / Math.sqrt(l) * Math.asinh(Math.sqrt(l / s.m)); return [it(t, 2) + ' miliardi di anni', `Se l'espansione fosse sempre andata come oggi: ${it(977.792 / s.h, 1)}. ${t < 12.5 ? 'Troppo giovane: ci sono stelle con più di 12 miliardi di anni.' : 'Compatibile con le stelle più antiche.'}`]; }, 'eta'],
  ['Da un redshift a una distanza', 'Una galassia ha redshift z. Quanto è lontana adesso? E quanto lo era quando la luce è partita?', [
    R_`La luce segue $ds^2=0$: $c\,dt=a\,d\chi$. Quindi $\chi=\displaystyle\int\frac{c\,dt}a$.`,
    R_`Cambio variabile. Da $1+z=1/a$ segue $dt/a=-dz/H(z)$: $$\chi=\int_0^z\frac{c\,dz'}{H(z')}$$`,
    R_`Caso risolvibile a mano, sola materia: $H=H_0(1+z)^{3/2}$, da cui $$\chi=\frac{2c}{H_0}\left(1-\frac1{\sqrt{1+z}}\right)$$`,
    R_`Con l'energia oscura l'integrale si fa al calcolatore. Il pannello qui accanto lo somma in 300 passi.`,
    R_`Alla partenza la distanza era più piccola: $D_A=\chi/(1+z)$. E la luminosità cala come se la distanza fosse $D_L=(1+z)\chi$.`],
    R_`Cerca il redshift che rende massima la distanza alla partenza: è circa 1,6. Oltre, le galassie erano <b>più vicine</b> di così quando ci hanno mandato la luce, che ha dovuto risalire l'espansione. È il motivo per cui le più lontane non appaiono sempre più piccole.`,
    [['z', 'Redshift', .01, 14.5, .01, 2, v => it(v, 2)], ['m', 'Materia Ωm', .1, 1, .01, .31, v => it(v, 2)]],
    s => { const x = chi(piatto(s.m), s.z) * DH(.677) * MLA / 1000; return [it(x, 1) + ' miliardi di anni luce', `Alla partenza era a ${it(x / (1 + s.z), 2)}. La luce ha viaggiato ${it((eta(piatto(s.m)) - eta(piatto(s.m), 1 / (1 + s.z))) * tH(.677), 1)} miliardi di anni. Con sola materia sarebbe ${it(2 * DH(.677) * (1 - 1 / Math.sqrt(1 + s.z)) * MLA / 1000, 1)}.`]; }, 'distanze'],
  ['Pesare un ammasso con un anello', 'Un ammasso di galassie trasforma una galassia retrostante in un anello. Quanto pesa?', [
    R_`Una massa $M$ piega un raggio che le passa a distanza $b$ di $\alpha=\dfrac{4GM}{c^2b}$. È il risultato della relatività generale, doppio di quello newtoniano.`,
    R_`Geometria con sorgente esattamente dietro: l'angolo osservato $\theta$ soddisfa $\theta D_s=\alpha D_{ls}$.`,
    R_`Il raggio passa a $b=\theta D_l$. Sostituendo: $$\theta_E^2=\frac{4GM}{c^2}\frac{D_{ls}}{D_lD_s}$$`,
    R_`Le $D$ sono distanze di diametro angolare. In uno spazio piatto $D_{ls}=(\chi_s-\chi_l)/(1+z_s)$: attenzione, <b>non</b> è $D_s-D_l$.`,
    R_`Risolvo: $$M=\frac{c^2\theta_E^2}{4G}\frac{D_lD_s}{D_{ls}}$$`],
    R_`È la massa totale dentro l'anello, qualunque cosa la componga e comunque si muova. Per gli ammassi il risultato è circa cinque-sei volte quello di stelle e gas insieme. Zwicky propose di usare così le galassie già nel 1937; il primo sistema fu trovato nel 1979.`,
    [['t', 'Raggio dell\'anello', 1, 60, .5, 30, v => it(v, 1) + '″'], ['l', 'Redshift dell\'ammasso', .05, 1, .01, .3, v => it(v, 2)], ['s', 'Redshift della sorgente', 1.05, 6, .05, 2, v => it(v, 2)]],
    s => { const c = piatto(.31), k = DH(.677) * Mpc, a = chi(c, s.l) * k, b = chi(c, s.s) * k, M = cL ** 2 * (s.t * as) ** 2 / 4 / GN * (a / (1 + s.l)) * (b / (1 + s.s)) / ((b - a) / (1 + s.s)) / Msole; return [sci(M, 1) + ' Soli', `Raggio dell'anello all'ammasso: ${it(s.t * as * a / (1 + s.l) / Mpc * 1000, 0)} mila parsec. ${M > 5e13 ? 'È la massa del cuore di un ammasso ricco.' : M > 3e12 ? 'Un gruppo di galassie.' : 'Una singola galassia massiccia.'}`]; }, 'lenti'],
  ['Un quarto di elio', 'Perché le stelle più antiche hanno sempre circa il 25% di elio? Si calcola in cinque righe.', [
    R_`Finché le reazioni deboli sono rapide, neutroni e protoni sono in equilibrio: $\dfrac np=e^{-\Delta/kT}$, con $\Delta=(m_n-m_p)c^2=1{,}293$ MeV.`,
    R_`Il tasso delle reazioni deboli va come $G_F^2T^5$, l'espansione come $T^2$. Si pareggiano a $kT_f\approx0{,}75$ MeV, un secondo dopo l'inizio: il rapporto si congela, $n/p\simeq0{,}18\simeq1/5{,}6$.`,
    R_`Poi i neutroni decadono, con vita media $\tau_n=878$ s. Il deuterio regge solo sotto $kT\simeq0{,}07$ MeV, dopo circa tre minuti: la frazione di neutroni $X_n$ scende di $e^{-t/\tau_n}$.`,
    R_`Restano $n/p\simeq1/7$. Praticamente tutti i neutroni finiscono in elio-4, il nucleo leggero più legato.`,
    R_`Ogni nucleo usa due neutroni e due protoni, quindi $$Y=\frac{2n}{n+p}=2X_n(T_f)\,e^{-t/\tau_n}$$`],
    R_`Il numero dipende dalla forza debole, dalla differenza di massa fra due particelle e dalla velocità dell'espansione, cioè dalla gravità. Se i neutrini leggeri fossero quattro, l'espansione sarebbe stata più rapida e l'elio di più: la cosmologia l'aveva detto prima degli acceleratori. Misurato: $0{,}245\pm0{,}003$.`,
    [['T', 'Temperatura di congelamento', .5, 1.2, .01, .75, v => it(v, 2) + ' MeV'], ['t', 'Attesa del deuterio', 0, 900, 5, 180, v => it(v, 0) + ' s'], ['n', 'Vita media del neutrone', 300, 1500, 5, 880, v => it(v, 0) + ' s']],
    s => { const r = Math.exp(-1.293 / s.T), X = r / (1 + r) * Math.exp(-s.t / s.n); return [it(200 * X, 1) + ' %', `Un neutrone ogni ${it((1 - X) / X, 1)} protoni al momento della fusione. ${vic(2 * X, .245, .008) ? 'È quello che si osserva.' : 2 * X > .5 ? 'Un universo quasi tutto di elio: stelle dalla vita breve e poca acqua.' : 'Diverso da quello che si osserva, 24,5%.'}`]; }, 'nuclei'],
  ['A che temperatura si alza la nebbia', 'Servono 13,6 eV per rompere un atomo di idrogeno: 158 000 gradi. Perché l\'universo diventa neutro solo a 3000-3700?', [
    R_`Equilibrio $H\leftrightarrow p+e$: i potenziali chimici si pareggiano. Ne segue l'equazione di Saha: $$\frac{x^2}{1-x}=\frac1{n_b}\left(\frac{m_ekT}{2\pi\hbar^2}\right)^{3/2}e^{-B/kT}$$`,
    R_`$x$ è la frazione ionizzata. La densità dei barioni si scrive con quella dei fotoni: $n_b=\eta\,n_\gamma$, con $n_\gamma=0{,}244\left(\dfrac{kT}{\hbar c}\right)^3$.`,
    R_`Quindi $\dfrac{x^2}{1-x}=\dfrac{0{,}26}{\eta}\left(\dfrac{m_ec^2}{kT}\right)^{3/2}e^{-B/kT}$.`,
    R_`Con $\eta=6\times10^{-10}$ il primo fattore è enorme. L'esponenziale lo compensa solo quando $B/kT\simeq\ln(10^{18})\simeq42$: non a 1, a 42.`,
    R_`Per $x=0{,}5$ risulta $kT\simeq0{,}32$ eV, $T\simeq3740$ K, $z\simeq1370$.`],
    R_`Ci sono quasi due miliardi di fotoni per ogni atomo: basta la minuscola coda di fotoni energetici per tenere tutto ionizzato. La nebbia vera si dirada un po' dopo, a $z=1090$, perché l'ultimo passaggio è lento e l'equilibrio non regge: serve il calcolo di Peebles, che trovi nella figura della tappa.`,
    [['z', 'Redshift', 1000, 1800, 1, 1372, v => it(v, 0)], ['e', 'Barioni per 10 miliardi di fotoni', .1, 1000, .1, 6.1, v => it(v, 1)]],
    s => { const T_ = T0 * (1 + s.z), k = kB * T_, n = s.e * 1e-10 * 410.7e6 * (1 + s.z) ** 3, S = (2 * PI * me * k / hP / hP) ** 1.5 * Math.exp(-13.6057 * eV / k) / n, x = S > 1e7 ? 1 : S * (Math.sqrt(1 + 4 / S) - 1) / 2; return [it(100 * x, x < .01 ? 3 : 1) + ' % ionizzato', `Temperatura ${it(T_, 0)} K, cioè ${it(k / eV, 3)} eV: ${it(13.6057 * eV / k, 0)} volte meno di quanto serve per rompere un atomo.`]; }, 'nebbia'],
  ['Una nuvola che si stacca dall\'espansione', 'Una sfera un po\' più densa del resto rallenta, si ferma, ricade. Che cosa diventa?', [
    R_`Dentro la sfera vale l'equazione di un piccolo universo chiuso: $\ddot r=-\dfrac{GM}{r^2}$. Soluzione parametrica: $r=A(1-\cos\theta)$, $t=B(\theta-\sin\theta)$, con $A^3=GMB^2$.`,
    R_`Massima espansione a $\theta=\pi$, $t=\pi B$. In quel momento la sfera è $\dfrac{9\pi^2}{16}\simeq5{,}55$ volte più densa del resto.`,
    R_`Poi ricade. Non diventa un punto: le particelle si incrociano e si arriva all'equilibrio viriale, $2K+U=0$. Con l'energia conservata, il raggio finale è <b>metà</b> di quello massimo.`,
    R_`Rapporto di densità al tempo di collasso $t=2\pi B$. La sfera si è addensata di 8, il resto si è diluito di 4: $\;5{,}55\times8\times4=18\pi^2\simeq178$.`,
    R_`Sviluppando a tempi piccoli si ha $\delta_{lin}=\dfrac3{20}\left(\dfrac{6t}B\right)^{2/3}$. Al collasso: $\delta_c=\dfrac3{20}(12\pi)^{2/3}=1{,}686$.`,
    R_`Quindi un alone di massa $M$ nato al redshift $z$ ha $$R=\left(\frac{3M}{4\pi\cdot178\,\bar\rho_m(1+z)^3}\right)^{1/3},\qquad v=\sqrt{\frac{GM}R}$$`],
    R_`Con $10^{12}$ Soli nati a $z=1$ si ottiene una velocità di circa 160 km/s: quella di una galassia a spirale. Il gas che cade si scalda a $kT\sim\frac12\mu m_pv^2$: sotto $10^4$ K non riesce a raffreddarsi e non fa stelle, sopra $10^7$ K non fa in tempo. Le galassie stanno in mezzo.`,
    [['m', 'Massa (potenza di dieci, in Soli)', 6, 15.5, .1, 12, v => '10' + SU(Math.floor(v)) + ' × ' + it(10 ** (v % 1), 1)], ['z', 'Redshift di formazione', 0, 25, .1, 1, v => it(v, 1)]],
    s => { const H = 67.7e3 / Mpc, r = .31 * 3 * H * H / 8 / PI / GN * (1 + s.z) ** 3 * 178, M = 10 ** s.m * Msole, R = (3 * M / 4 / PI / r) ** (1 / 3), v = Math.sqrt(GN * M / R), T_ = .5 * .6 * mp * v * v / kB; return [it(v / 1000, v < 3e4 ? 1 : 0) + ' km/s', `Raggio ${it(R / Mpc * 1000, 1)} mila parsec, gas a ${sci(T_, 1)} K. ${T_ < 8e3 ? 'Troppo freddo: solo l\'idrogeno molecolare può raffreddarlo. Qui nascono le primissime stelle.' : T_ < 3e6 ? 'Il gas si raffredda e forma una galassia.' : 'Il gas resta caldo e brilla nei raggi X: è un gruppo o un ammasso.'}`]; }, 'crescita'],
  ['Che cosa prevede un\'inflazione', 'Prendiamo un potenziale $V\\propto\\varphi^p$. Quanto vale l\'inclinazione delle macchie? E quante onde gravitazionali?', [
    R_`Parametri di rotolamento lento, con $M$ la massa di Planck ridotta: $\epsilon=\dfrac{M^2}2\left(\dfrac{V'}V\right)^2=\dfrac{p^2M^2}{2\varphi^2}$ e $\eta_V=M^2\dfrac{V''}V=\dfrac{p(p-1)M^2}{\varphi^2}$.`,
    R_`Numero di e-fold dalla fine: $N\simeq\dfrac1{M^2}\displaystyle\int\frac V{V'}d\varphi=\dfrac{\varphi^2}{2pM^2}$, trascurando il punto finale.`,
    R_`Elimino il campo: $\epsilon=\dfrac p{4N}$, $\;\eta_V=\dfrac{p-1}{2N}$.`,
    R_`$$n_s=1-6\epsilon+2\eta_V=1-\frac{p+2}{2N},\qquad r=16\epsilon=\frac{4p}N$$`],
    R_`Due numeri misurabili oggi, che parlano di energie mille miliardi di volte più alte di quelle di LHC. Con $r<0{,}036$ sono esclusi tutti gli esponenti da $2/3$ in su, anche quelli che per trent'anni sono stati gli esempi da manuale.`,
    [['p', 'Esponente p', .2, 4, .1, 2, v => it(v, 1)], ['N', 'Potenze di e osservate', 50, 65, 1, 60, v => it(v, 0)]],
    s => { const n = 1 - (s.p + 2) / 2 / s.N, r = 4 * s.p / s.N; return ['r = ' + it(r, 3), `nₛ = ${it(n, 4)} (misurato 0,9665 ± 0,0038). ${r > .036 ? 'Escluso: r deve stare sotto 0,036.' : 'Ancora permesso.'}`]; }, 'inflaz']];

// ---------- esercizi: [chiave, testo, risposta, unità, passi, tappa]
const EX = [
  ['sol', 'Il Sole dista 150 milioni di chilometri. Quanti minuti impiega la sua luce ad arrivare? ($c=300\\,000$ km/s.)', 8.333, 'minuti', ['$150\\,000\\,000/300\\,000=500$ secondi.', '$500/60=8{,}3$ minuti.'], 'scale'],
  ['can', 'Due stelle identiche, una tre volte più lontana. Quante volte appare più debole?', 9, 'volte', ['Il flusso cala come $1/d^2$.', '$3^2=9$.'], 'candele'],
  ['red', 'La riga rossa dell\'idrogeno, 656 nm, arriva a 984 nm. Quanto vale il redshift?', .5, '', ['$1+z=\\lambda_{oss}/\\lambda_{em}$.', '$984/656=1{,}5$.'], 'spettri'],
  ['hub', 'Con $H_0=70$ km/s per megaparsec, a che velocità si allontana una galassia a 100 Mpc?', 7000, 'km/s', ['$v=H_0d$.'], 'hubble'],
  ['thu', 'Se l\'espansione fosse sempre andata alla velocità di oggi, con $H_0=70$, quanti miliardi di anni avrebbe l\'universo? (1 Mpc = $3{,}086\\times10^{19}$ km; un anno = $3{,}156\\times10^7$ s.)', 13.97, 'miliardi di anni', ['L\'età è $1/H_0$.', '$3{,}086\\times10^{19}/70=4{,}41\\times10^{17}$ s.', 'Diviso $3{,}156\\times10^{16}$: 13,97.'], 'hubble'],
  ['sca', 'Vediamo una galassia a redshift 3. Quando la luce è partita, quante volte più piccole erano le distanze fra le galassie?', 4, 'volte', ['$a=1/(1+z)$.', '$1/(1+3)=1/4$.'], 'allunga'],
  ['tem', 'La luce di fondo oggi è a 2,7255 K. A che temperatura era a redshift 9?', 27.255, 'K', ['$T\\propto1/a=1+z$.', '$2{,}7255\\times10$.'], 'termometro'],
  ['cri', 'La densità critica è $\\rho_c=3H_0^2/8\\pi G$. Con $H_0=70$ km/s/Mpc, a quanti protoni per metro cubo corrisponde?', 5.5, 'protoni', ['$H_0=70\\,000/3{,}086\\times10^{22}=2{,}27\\times10^{-18}$ s$^{-1}$.', '$\\rho_c=9{,}2\\times10^{-27}$ kg/m³.', 'Un protone pesa $1{,}67\\times10^{-27}$ kg.'], 'sasso'],
  ['rad', 'Lo spazio raddoppia in ogni direzione. Per quanto si divide la densità di energia della luce?', 16, '', ['I fotoni per volume: diviso 8.', 'Ogni fotone ha l\'onda lunga il doppio: energia divisa per 2.'], 'miscela'],
  ['equ', 'Oggi $\\Omega_m=0{,}31$ e $\\Omega_r=9{,}1\\times10^{-5}$. A quale valore di $1+z$ erano uguali?', 3407, '', ['$\\rho_m\\propto(1+z)^3$, $\\rho_r\\propto(1+z)^4$.', '$1+z=\\Omega_m/\\Omega_r$.'], 'miscela'],
  ['eds', 'Quanti miliardi di anni avrebbe un universo piatto di sola materia, con $1/H_0=14$ miliardi di anni?', 9.333, 'miliardi di anni', ['$a\\propto t^{2/3}$, quindi $H=\\frac2{3t}$.', '$t_0=\\frac23\\times14$.'], 'eta'],
  ['lum', 'Per una galassia a redshift 2, quante volte la distanza di luminosità è più grande di quella di diametro angolare?', 9, 'volte', ['$D_L=(1+z)\\chi$ e $D_A=\\chi/(1+z)$.', '$D_L/D_A=(1+z)^2$.'], 'distanze'],
  ['rot', 'In una galassia la velocità di rotazione resta costante. Quanta massa in più c\'è dentro un raggio doppio?', 2, 'volte', ['$v^2=GM(r)/r$.', 'Se $v$ non cambia, $M(r)\\propto r$.'], 'rotazione'],
  ['mas', 'Una stella gira a 200 km/s a 50 mila parsec dal centro. Quanta massa c\'è dentro, in centinaia di miliardi di Soli? ($G=4{,}30\\times10^{-6}$ kpc km²/s² per massa solare.)', 4.65, '×10¹¹ Soli', ['$M=v^2r/G$.', '$200^2\\times50/4{,}30\\times10^{-6}=4{,}65\\times10^{11}$.'], 'rotazione'],
  ['len', 'Una lente quattro volte più pesante, alla stessa distanza. Per quanto si moltiplica il raggio dell\'anello di Einstein?', 2, 'volte', ['$\\theta_E\\propto\\sqrt M$.'], 'lenti'],
  ['sup', 'Una supernova appare 0,2 magnitudini più debole del previsto. Di quale percentuale è più lontana?', 9.65, '%', ['Cinque magnitudini valgono un fattore 10 in distanza.', '$10^{0{,}2/5}=10^{0{,}04}=1{,}0965$.'], 'supernove'],
  ['acc', 'Con $\\Omega_m=0{,}31$ e $\\Omega_\\Lambda=0{,}69$, a quale redshift l\'espansione ha cominciato ad accelerare?', .645, '', ['$\\ddot a>0$ quando $\\rho_m<2\\rho_\\Lambda$.', '$(1+z)^3=2\\Omega_\\Lambda/\\Omega_m=4{,}45$.', '$1+z=1{,}645$.'], 'supernove'],
  ['des', 'In un futuro dominato dall\'energia oscura, $1/H=17$ miliardi di anni e resta costante. Ogni quanti miliardi di anni raddoppiano le distanze?', 11.78, 'miliardi di anni', ['$a\\propto e^{Ht}$.', '$t=\\ln2/H=0{,}693\\times17$.'], 'destino'],
  ['eli', 'Quando si formano i nuclei c\'è un neutrone ogni 7 protoni. Se finiscono tutti in elio-4, quale percentuale della massa è elio?', 25, '%', ['Su 16 particelle: 2 neutroni e 14 protoni.', 'Un nucleo di elio ne usa 4.', '$4/16$.'], 'nuclei'],
  ['fot', 'Ci sono 411 fotoni di fondo per centimetro cubo e 0,25 atomi per metro cubo. Quanti miliardi di fotoni per ogni atomo?', 1.644, 'miliardi', ['411 per cm³ sono $4{,}11\\times10^8$ per m³.', 'Diviso 0,25.'], 'avanzo'],
  ['neb', 'La nebbia si è alzata a 2970 K. Oggi quella luce è a 2,7255 K. A quale redshift è successo?', 1088.7, '', ['$1+z=2970/2{,}7255$.'], 'nebbia'],
  ['mul', 'A quale multipolo corrispondono macchie di 0,6 gradi?', 300, '', ['$\\ell\\simeq180°/\\theta$.'], 'macchie'],
  ['var', 'Abbiamo un solo cielo. Quale incertezza percentuale non si può togliere sul quadrupolo, $\\ell=2$?', 63.2, '%', ['$\\sqrt{2/(2\\ell+1)}$.', '$\\sqrt{2/5}=0{,}632$.'], 'macchie'],
  ['bao', 'Il righello del suono misura 147 Mpc. Sotto quale angolo, in gradi, si vede a una distanza comovente di 3174 Mpc?', 2.654, '°', ['$147/3174=0{,}0463$ radianti.', 'Per $180/\\pi$.'], 'bao'],
  ['cre', 'Nell\'era della materia un eccesso di densità vale 0,0002 a redshift 999. Quanto vale a redshift 9?', .02, '', ['$\\delta\\propto a=1/(1+z)$.', 'Cresce di $1000/10=100$ volte.'], 'crescita'],
  ['inf', 'L\'inflazione ingrandisce lo spazio di $e^{60}$. A quale potenza di dieci corrisponde?', 26.06, '', ['$e^{60}=10^{60\\log_{10}e}$.', '$60\\times0{,}4343$.'], 'enigmi'],
  ['ten', 'Due misure: $73{,}5\\pm0{,}8$ e $67{,}2\\pm0{,}4$. A quante deviazioni standard sono?', 7.04, 'σ', ['Differenza: 6,3.', 'Errore: $\\sqrt{0{,}8^2+0{,}4^2}=0{,}894$.'], 'tensione']];

const FORM = [
  ['Lo spazio che si allarga', [['Metrica', R_`ds^2=-c^2dt^2+a^2(t)\left[\frac{dr^2}{1-kr^2}+r^2d\Omega^2\right]`], ['Redshift', R_`1+z=\frac{\lambda_{oss}}{\lambda_{em}}=\frac1a`], ['Hubble-Lemaître', R_`v=H_0d,\qquad H=\frac{\dot a}a`], ['Temperatura', R_`T=2{,}7255\,(1+z)\ \mathrm K`]]],
  ['Equazioni di Friedmann', [['Energia', R_`H^2=\frac{8\pi G}3\rho-\frac{kc^2}{a^2}+\frac{\Lambda c^2}3`], ['Accelerazione', R_`\frac{\ddot a}a=-\frac{4\pi G}3\left(\rho+\frac{3p}{c^2}\right)+\frac{\Lambda c^2}3`], ['Conservazione', R_`\dot\rho=-3H\left(\rho+\frac p{c^2}\right)\Rightarrow\rho\propto a^{-3(1+w)}`], ['Con le Ω', R_`\frac{H^2}{H_0^2}=\frac{\Omega_r}{a^4}+\frac{\Omega_m}{a^3}+\frac{\Omega_k}{a^2}+\Omega_\Lambda`], ['Densità critica', R_`\rho_c=\frac{3H^2}{8\pi G}`]]],
  ['Distanze e tempi', [['Comovente', R_`\chi=\int_0^z\frac{c\,dz'}{H(z')}`], ['Luminosità e angolo', R_`D_L=(1+z)D_M,\qquad D_A=\frac{D_M}{1+z}`], ['Età, spazio piatto', R_`t_0=\frac{2}{3H_0\sqrt{\Omega_\Lambda}}\,\mathrm{arsinh}\sqrt{\frac{\Omega_\Lambda}{\Omega_m}}`], ['Orizzonte', R_`d_{oriz}=a\int_0^t\frac{c\,dt'}{a(t')}`]]],
  ['Materia oscura', [['Rotazione', R_`v^2=\frac{GM(r)}r`], ['Profilo NFW', R_`\rho=\frac{\rho_s}{(r/r_s)(1+r/r_s)^2}`], ['Anello di Einstein', R_`\theta_E^2=\frac{4GM}{c^2}\frac{D_{ls}}{D_lD_s}`], ['Boltzmann', R_`\dot n+3Hn=-\langle\sigma v\rangle(n^2-n_{eq}^2)`]]],
  ['Energia oscura', [['Equazione di stato', R_`w=\frac p{\rho c^2},\qquad w(a)=w_0+w_a(1-a)`], ['Accelera se', R_`\rho c^2+3p<0`], ['Vuoto', R_`T^{\mu\nu}_{vuoto}=-\rho_\Lambda c^2g^{\mu\nu}`]]],
  ['Universo caldo', [['Densità di energia', R_`u=\frac{\pi^2}{30}g_*\frac{(kT)^4}{(\hbar c)^3}`], ['Tempo e temperatura', R_`t\simeq\frac{2{,}4}{\sqrt{g_*}}\left(\frac{1\,\mathrm{MeV}}{kT}\right)^2\mathrm s`], ['Neutroni e protoni', R_`\frac np=e^{-\Delta mc^2/kT}`], ['Saha', R_`\frac{x^2}{1-x}=\frac1{n_b}\left(\frac{m_ekT}{2\pi\hbar^2}\right)^{3/2}e^{-B/kT}`]]],
  ['Macchie e strutture', [['Spettro del cielo', R_`\langle a_{\ell m}a^*_{\ell'm'}\rangle=C_\ell\delta_{\ell\ell'}\delta_{mm'}`], ['Suono', R_`c_s=\frac c{\sqrt{3(1+R)}},\qquad r_s=\int c_s\,d\eta`], ['Righello', R_`\theta_*=\frac{r_s}{D_M}=0{,}597°`], ['Crescita', R_`\ddot\delta+2H\dot\delta=4\pi G\bar\rho_m\delta`]]],
  ['Inflazione', [['Campo', R_`\ddot\varphi+3H\dot\varphi+V'=0`], ['Rotolamento lento', R_`\epsilon=\frac{M^2}2\left(\frac{V'}V\right)^2,\quad\eta_V=M^2\frac{V''}V`], ['Previsioni', R_`n_s=1-6\epsilon+2\eta_V,\qquad r=16\epsilon`], ['Fluttuazioni', R_`\delta\varphi=\frac H{2\pi}`]]]];

const STORIA = [
  ['1823-1848', 'La notte buia', 'Heinrich Olbers rilancia la domanda, già di Keplero: con infinite stelle il cielo dovrebbe essere luminoso. Nel 1848 Edgar Allan Poe, un poeta, intuisce la risposta: la luce più lontana non è ancora arrivata.', 'olbers', 0],
  ['1912', 'Il metro delle Cefeidi', 'Henrietta Leavitt, assunta a Harvard per esaminare lastre fotografiche, scopre che certe stelle pulsanti sono tanto più luminose quanto più lente. Nasce il metro per misurare le galassie.', 'candele', 1],
  ['1917', 'Un universo fermo', 'Albert Einstein applica le sue equazioni al cosmo e trova che non sta fermo. Aggiunge un termine, la costante cosmologica, per bloccarlo.', 'vuoto', 0],
  ['1922', 'Le soluzioni di Friedmann', 'Aleksandr Friedmann, meteorologo di Pietrogrado, trova universi che si espandono e si contraggono. Einstein crede in un errore di calcolo, poi si ricrede. Friedmann muore di tifo a 37 anni, nel 1925.', 'piano', 1],
  ['1927-1929', 'Le galassie si allontanano', 'Georges Lemaître, sacerdote belga e fisico, ricava la legge dell\'espansione e la confronta con i dati. Due anni dopo Edwin Hubble la rende convincente. Dal 2018 si chiama legge di Hubble-Lemaître.', 'hubble', 1],
  ['1933', 'Dunkle Materie', 'Fritz Zwicky misura le velocità nell\'ammasso della Chioma: troppo alte. Deve esserci materia che non si vede. Per quarant\'anni quasi nessuno lo segue.', 'rotazione', 1],
  ['1948', 'Alfa, beta, gamma', 'Ralph Alpher calcola la nascita degli elementi con George Gamow, che aggiunge Bethe alla firma per il gioco di parole. Lo stesso anno Alpher e Robert Herman prevedono una radiazione residua a circa 5 kelvin. Nessuno la cerca.', 'nuclei', 0],
  ['1965', 'Un rumore da togliere', 'Arno Penzias e Robert Wilson non riescono a eliminare un disturbo dalla loro antenna. Puliscono anche gli escrementi dei piccioni. È la luce del Big Bang.', 'fondo', 1],
  ['1970-1980', 'Galassie troppo veloci', 'Vera Rubin e Kent Ford misurano la rotazione di Andromeda, poi di decine di spirali: le stelle esterne non rallentano mai. La materia oscura diventa un problema di tutti.', 'rotazione', 1],
  ['1980-1982', 'L\'inflazione', 'Aleksej Starobinskij a Mosca e Alan Guth a Stanford propongono un\'espansione accelerata iniziale. Mukhanov e Chibisov calcolano che dal vuoto quantistico nascerebbero le galassie.', 'inflaz', 1],
  ['1992', 'Le prime macchie', 'Il satellite COBE vede differenze di una parte su centomila nel cielo di fondo.', 'macchie', 1],
  ['1998', 'Accelera', 'Due gruppi rivali, guidati da Saul Perlmutter e da Brian Schmidt con Adam Riess, misurano supernove lontane per vedere quanto rallenta l\'universo. Scoprono il contrario.', 'supernove', 1],
  ['2000', 'Un pallone in Antartide', 'BOOMERanG, guidato da Paolo de Bernardis e Andrew Lange, misura la grandezza delle macchie: lo spazio è piatto.', 'spettro', 0],
  ['2005', 'Il righello fra le galassie', 'Due mappe di galassie, SDSS e 2dF, trovano l\'impronta del suono primordiale.', 'bao', 0],
  ['2013-2018', 'Planck', 'Il satellite europeo misura le macchie quasi fino al limite del possibile. Sei numeri descrivono tutto.', 'spettro', 1],
  ['2017', 'Una sirena nel cielo', 'La fusione di due stelle di neutroni, GW170817, dà una misura di distanza dalle onde gravitazionali, senza alcuna scala di candele.', 'tensione', 0],
  ['2022-2026', 'Webb e le prime galassie', 'Il telescopio Webb trova galassie luminose già a 280 milioni di anni dall\'inizio. Euclid, lanciato nel 2023, comincia la sua mappa.', 'alba', 0],
  ['2024-2026', 'Crepe?', 'DESI trova indizi che l\'energia oscura cambi. La tensione su H₀ supera i 5σ. O qualcosa si aggiusta, o serve un\'idea nuova.', 'desi', 1]];

const LIBRI = [
  ['Per cominciare', [
    ['Steven Weinberg', 'I primi tre minuti', 'Il classico, scritto nel 1977 da un premio Nobel. Le misure sono cambiate, la storia no. Mondadori.'],
    ['Amedeo Balbi', 'La musica del Big Bang', 'La radiazione di fondo e il suo suono, raccontati da un cosmologo italiano. Springer.'],
    ['Alan Guth', 'The Inflationary Universe', 'L\'inflazione raccontata da chi l\'ha proposta, dubbi compresi. In inglese.']]],
  ['Il corso vero', [
    ['Barbara Ryden', 'Introduction to Cosmology', 'Il miglior primo manuale: chiaro, breve, con pochissima relatività. In inglese, Cambridge.'],
    ['Sean Carroll', 'Spacetime and Geometry', 'Il capitolo 8 ricava le equazioni di Friedmann dalla relatività generale, con la stessa segnatura di questo corso. In inglese.'],
    ['Daniel Baumann', 'Cosmology', 'Moderno, dalle basi all\'inflazione, con problemi. In inglese, Cambridge 2022.']]],
  ['Più in alto', [
    ['Scott Dodelson, Fabian Schmidt', 'Modern Cosmology', 'Come si calcolano davvero macchie e strutture. In inglese, seconda edizione 2020.'],
    ['Steven Weinberg', 'Cosmology', 'Rigoroso, con molti conti fatti a mano. In inglese, Oxford 2008.'],
    ['Viatcheslav Mukhanov', 'Physical Foundations of Cosmology', 'Di chi ha calcolato per primo i semi quantistici delle galassie. In inglese, Cambridge.'],
    ['P. James E. Peebles', 'Cosmology\'s Century', 'Un secolo di cosmologia raccontato da un protagonista, errori e vicoli ciechi compresi. In inglese, Princeton.']]]];

const tappa = id => { const l = LEZ.find(x => x.id === id); return `<a href="#${id}">${l ? l.t : 'Soluzioni svolte'}</a>`; };
const apre = (h, p) => `<div class="band"><div class="in"><h1>${h}</h1><p>${p}</p>`;
$('parole').insertAdjacentHTML('beforebegin',
  `<section id="soluzioni" hidden>${apre('Soluzioni svolte', 'Sette problemi veri, dalla prima riga al risultato. A destra di ognuno c\'è un calcolatore: cambia i numeri e guarda che cosa succede.')}</div></div>${SOL.map((s, i) => `<div class="band sol"><div class="in"><h2>${s[0]}</h2><div><p>${s[1]}</p><ol>${s[2].map(p => `<li>${p}</li>`).join('')}</ol><p>${s[3]}</p><p>Tappa collegata: ${tappa(s[6])}.</p></div><aside data-s="${i}">${s[4].map(v => `<label for="s${i}${v[0]}">${v[1]}: <span class="v"></span></label><input type="range" id="s${i}${v[0]}" data-k="${v[0]}" min="${v[2]}" max="${v[3]}" step="${v[4]}" value="${v[5]}">`).join('')}<output aria-live="polite"></output><p class="n"></p></aside></div></div>`).join('')}</section>`
  + `<section id="esercizi" hidden>${apre('Esercizi', 'Dal più facile al più difficile. Scrivi solo il numero, con la virgola o con il punto: va bene un\'approssimazione entro il 2%. Se ti blocchi, scopri un passo alla volta.')}<p id="punti" aria-live="polite"></p><div id="prog"><i></i></div><div id="exs">${EX.map(e => `<div class="ex" data-e="${e[0]}"><div><p>${e[1]}</p><ol class="passi" hidden>${e[4].map(x => `<li hidden>${x}</li>`).join('')}</ol><div class="seg"><button type="button" class="pss">Mostra un passo</button></div><p>Ripassa: ${tappa(e[5])}</p></div><div><form><input type="text" autocomplete="off" aria-label="La tua risposta" placeholder="${e[3] ? 'in ' + e[3] : 'un numero'}"><button>Controlla</button></form><p class="r" aria-live="polite"></p></div></div>`).join('')}</div></div></div></section>`
  + `<section id="formule" hidden>${apre('Tutto in una pagina', 'Le formule del corso, una accanto all\'altra. Segnatura (−,+,+,+). Il fattore di scala vale 1 oggi; H è il tasso di espansione, H₀ il suo valore di oggi.')}${FORM.map(([n, f]) => `<h2>${n}</h2><div class="reg">${f.map(([a, b]) => `<div><b>${a}</b>$$${b}$$</div>`).join('')}</div>`).join('')}</div></div></section>`
  + `<section id="storia" hidden>${apre('Un po\' di storia', 'In poco più di un secolo si è passati da una sola galassia a un universo pesato al percento. Ecco chi ci è riuscito, e con quali dubbi.')}${STORIA.map(([a, t, x, l, gr]) => `<div class="anno${gr ? ' g' : ''}"><b>${a}</b><div><h3>${t}</h3><p>${x}</p><p>${tappa(l)}</p></div></div>`).join('')}</div></div></section>`);
$('parole').insertAdjacentHTML('afterend', `<section id="libri" hidden>${apre('I libri', 'Dove andare dopo, dal più semplice al più impegnativo.')}<div class="lib">${LIBRI.map(([n, l]) => `<h3>${n}</h3>${l.map(([a, t, d]) => `<div><b>${t}</b><span>${a}</span><small>${d}</small></div>`).join('')}`).join('')}</div></div></div></section>`);

// calcolatori delle soluzioni
tutti('#soluzioni aside').forEach(a => { const S = SOL[a.dataset.s], conto = () => { const s = {}; S[4].forEach((v, i) => { const e = a.querySelectorAll('input')[i]; s[v[0]] = +e.value; a.querySelectorAll('.v')[i].textContent = v[6](+e.value); }); const [n, t] = S[5](s); a.querySelector('output').textContent = n; a.querySelector('.n').textContent = t; }; a.oninput = conto; conto(); });

// esercizi: quelli risolti restano segnati
let fatti = {}; try { fatti = JSON.parse(localStorage.getItem('cos-esercizi')) || {}; } catch (e) { /* senza memoria */ }
const punti = () => { const n = EX.filter(e => fatti[e[0]]).length; $('punti').textContent = `${n} su ${EX.length} risolti`; $('prog').firstElementChild.style.width = n / EX.length * 100 + '%'; };
tutti('#exs .ex').forEach(d => {
  const e = EX.find(x => x[0] === d.dataset.e), r = d.querySelector('.r'), passi = d.querySelector('.passi'), b = d.querySelector('.pss'); if (fatti[e[0]]) r.textContent = 'Già risolto.';
  b.onclick = () => { passi.hidden = false; const n = passi.querySelector('li[hidden]'); if (n) n.hidden = false; if (!passi.querySelector('li[hidden]')) b.hidden = true; };
  d.querySelector('form').onsubmit = ev => { ev.preventDefault(); const t = d.querySelector('input').value.trim().replace(/\s/g, '').replace('−', '-').replace(',', '.'), v = parseFloat(t); if (!t || !isFinite(v)) { r.textContent = 'Scrivi un numero.'; return; } const ok = Math.abs(v - e[2]) <= Math.abs(e[2]) * .02 + 1e-9; r.textContent = ok ? 'Giusto.' : vic(Math.abs(v / e[2]), 10, .3) || vic(Math.abs(v / e[2]), .1, .003) ? 'Le cifre ci sono, controlla la virgola.' : 'Non ancora. Prova a scoprire un passo.'; if (ok) { fatti[e[0]] = 1; try { localStorage.setItem('cos-esercizi', JSON.stringify(fatti)); } catch (x) { /* senza memoria */ } punti(); } };
});
punti();
}
