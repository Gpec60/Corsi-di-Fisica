// Per esercitarsi e consultare: soluzioni svolte con calcolatore, esercizi, formulario, storia, libri
'use strict';
{
const R_ = String.raw, me = 9.1093837e-31, mp = 1.6726219e-27, uma = 1.66053907e-27;
// ---------- soluzioni: [titolo, prologo, passi, commento, cursori [chiave, nome, min, max, passo, valore, formato], funzione -> [numero, frase], tappa]
const SOL = [
  ['Una centrale con fretta', 'Il rendimento di Carnot si raggiunge solo andando infinitamente piano, cioè a potenza zero. Quanto rende una macchina che deve anche produrre?', [
    R_`Modello semplice: dentro il motore il ciclo è reversibile, fra temperature $T_1$ e $T_2$. Ma il calore, per entrare e uscire, ha bisogno di un salto: $\dot Q_1=k(T_c-T_1)$ e $\dot Q_2=k(T_2-T_f)$.`,
    R_`Il ciclo interno è reversibile: $\dot Q_1/T_1=\dot Q_2/T_2$. Poniamo $x=T_2/T_1$, così $\eta=1-x$.`,
    R_`Con le due espressioni sopra diventa $\dfrac{T_c}{T_1}-1=1-\dfrac{T_f}{xT_1}$, quindi $2T_1=T_c+T_f/x$ e $\dot Q_1=\dfrac k2\left(T_c-\dfrac{T_f}x\right)$.`,
    R_`Potenza: $P=(1-x)\dot Q_1=\dfrac k2\left(T_c+T_f-xT_c-\dfrac{T_f}x\right)$.`,
    R_`Derivata nulla: $T_c=T_f/x^2$, cioè $$\eta_{P\,max}=1-\sqrt{\frac{T_f}{T_c}}$$`],
    R_`È la formula di Curzon e Ahlborn (1975), già nota a Novikov e Chambadal. Le centrali vere le stanno sorprendentemente vicine: una centrale a carbone fra 565 e 25 °C ha un limite di Carnot del 64%, questa formula dà il 40%, e la realtà era il 36%.`,
    [['c', 'Sorgente calda', 100, 1500, 5, 565, v => it(v, 0) + ' °C'], ['f', 'Sorgente fredda', 0, 60, 1, 25, v => it(v, 0) + ' °C']],
    s => { const r = (s.f + 273.15) / (s.c + 273.15); return [it((1 - Math.sqrt(r)) * 100, 1) + ' %', `Limite di Carnot: ${it((1 - r) * 100, 1)}%. Per ogni kilowattora di lavoro finiscono nel fiume ${it(1 / (1 - Math.sqrt(r)) - 1, 2)} kilowattora di calore.`]; }, 'carnot'],
  ['Acqua calda e acqua fredda', 'Mescoli acqua calda e acqua fredda in un thermos. Quanta entropia hai creato, e quanto lavoro hai buttato?', [
    R_`L'energia si conserva: $T=\dfrac{m_1T_1+m_2T_2}{m_1+m_2}$.`,
    R_`L'entropia è funzione di stato: per calcolarla scelgo un percorso reversibile, scaldando ogni parte a piccoli passi. $\Delta S_i=\int\dfrac{m_ic\,dT}T=m_ic\ln\dfrac T{T_i}$.`,
    R_`$$\Delta S=m_1c\ln\frac T{T_1}+m_2c\ln\frac T{T_2}$$`,
    R_`È sempre positiva: per masse uguali vale $2mc\ln\dfrac{(T_1+T_2)/2}{\sqrt{T_1T_2}}$, e la media aritmetica supera sempre quella geometrica.`,
    R_`Un motore reversibile messo fra le due acque si fermerebbe a $T_{rev}=T_1^{m_1/(m_1+m_2)}\,T_2^{m_2/(m_1+m_2)}$, più in basso. Il lavoro perso è $(m_1+m_2)c\,(T-T_{rev})$.`],
    R_`L'energia non è sparita: è tutta nell'acqua tiepida. Ma nessuno potrà più usarla. È questo che si intende quando si dice, un po' male, che «consumiamo energia». Consumiamo entropia bassa.`,
    [['a', 'Acqua calda', .1, 5, .1, 1, v => it(v, 1) + ' kg'], ['A', 'Sua temperatura', 20, 100, 1, 90, v => it(v, 0) + ' °C'], ['b', 'Acqua fredda', .1, 5, .1, 1, v => it(v, 1) + ' kg'], ['B', 'Sua temperatura', 0, 100, 1, 10, v => it(v, 0) + ' °C']],
    s => { const c = 4186, A = s.A + 273.15, B = s.B + 273.15, m = s.a + s.b, T_ = (s.a * A + s.b * B) / m, S = c * (s.a * Math.log(T_ / A) + s.b * Math.log(T_ / B)), r = Math.exp((s.a * Math.log(A) + s.b * Math.log(B)) / m); return [it(Math.max(0, S), 1) + ' J/K', `Temperatura finale ${it(T_ - 273.15, 1)} °C. Lavoro buttato: ${it(Math.max(0, m * c * (T_ - r)) / 1000, 1)} kJ, abbastanza per sollevare un'auto di una tonnellata di ${it(Math.max(0, m * c * (T_ - r)) / 9810, 2)} metri.`]; }, 'entropia'],
  ['Cuocere la pasta in montagna', 'A che temperatura bolle l\'acqua in quota?', [
    R_`L'acqua bolle quando la sua pressione di vapore raggiunge quella dell'aria. Prima la pressione dell'aria: dal fattore di Boltzmann, $p=p_0e^{-Mgh/RT}$, con $RT/Mg\approx8$ km.`,
    R_`Poi la curva di equilibrio, da Clausius e Clapeyron: $\dfrac{dp}{dT}=\dfrac{\lambda}{T\,\Delta V}$.`,
    R_`Il volume del liquido è trascurabile e il vapore è un gas ideale: $\Delta V\simeq RT/p$. Allora $\dfrac{dp}p=\dfrac{\lambda}{R}\dfrac{dT}{T^2}$.`,
    R_`Integrando, con $\lambda=40{,}7$ kJ/mol: $\ln\dfrac p{p_0}=-\dfrac\lambda R\left(\dfrac1T-\dfrac1{T_0}\right)$.`,
    R_`I due logaritmi si uguagliano: $$\frac1T=\frac1{T_0}+\frac{Mgh}{\lambda T_{aria}}$$`],
    R_`Bella formula: a sinistra una molecola che scappa dal liquido, a destra una che sale in quota. Il costo di energia di una vaporizzazione, 40,7 kJ/mol, equivale a sollevare la stessa mole d'aria di 143 km. La pentola a pressione fa il contrario: a 2 atmosfere si arriva a 120 °C.`,
    [['h', 'Quota', 0, 8849, 10, 2000, v => it(v, 0) + ' m']],
    s => { const p = Math.exp(-.028965 * 9.81 * s.h / RG / 273), T_ = 1 / (1 / 373.15 - RG / 40700 * Math.log(p)); return [it(T_ - 273.15, 1) + ' °C', `Pressione: ${it(p, 2)} atmosfere.${s.h > 8000 ? ' Un tè sull\'Everest è tiepido.' : s.h > 4000 ? ' Le patate restano crude per ore.' : ''}`]; }, 'stati'],
  ['Quando l\'idrogeno si rompe', 'A che temperatura un gas di idrogeno perde i suoi elettroni? Serviranno 13,6 eV per atomo?', [
    R_`Un atomo $H$ può diventare $p+e$. All'equilibrio i potenziali chimici si pareggiano: $\mu_H=\mu_p+\mu_e$.`,
    R_`Per un gas classico $\mu=\varepsilon_0+kT\ln\dfrac{n\lambda^3}g$, con $\lambda=h/\sqrt{2\pi mkT}$ e $g$ il numero di stati di spin.`,
    R_`$\lambda_H\simeq\lambda_p$, e $g_H=4=g_pg_e$. Resta $\;\dfrac{n_pn_e}{n_H}=\dfrac1{\lambda_e^3}\,e^{-I/kT}$, con $I=13{,}6$ eV.`,
    R_`Con $x$ la frazione ionizzata e $n$ il numero totale di protoni: $$\frac{x^2}{1-x}=\frac1{n\lambda_e^3}\,e^{-I/kT}$$`],
    R_`È l'equazione di Saha (1920). La sorpresa: l'idrogeno si rompe già a $kT\approx0{,}3$ eV, quaranta volte meno di $I$. Vince l'entropia: un elettrone libero ha uno spazio enorme di posti dove stare. Con la densità dell'universo a 380 000 anni, $3\times10^8$ protoni al metro cubo, il conto dà circa 3700 K per metà. Sotto, l'universo diventa trasparente: è la luce di fondo che vediamo ancora.`,
    [['t', 'Temperatura', 2500, 20000, 20, 3740, v => it(v, 0) + ' K'], ['n', 'Protoni al metro cubo (potenza di dieci)', 6, 26, .1, 8.5, v => sci(10 ** v, 1).replace(/<sup>(.*?)<\/sup>/, (_, e) => [...e].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c] || '').join(''))]],
    s => { const l = hP / Math.sqrt(2 * PI * me * kB * s.t), A = Math.exp(-13.6057 * eV / kB / s.t - Math.log(l ** 3) - s.n * Math.LN10), x = A > 1e8 ? 1 : A * (Math.sqrt(1 + 4 / A) - 1) / 2; return [it(x * 100, x < .001 ? 5 : x > .999 ? 3 : 1) + ' %', `Idrogeno ionizzato.${vic(s.n, 23, .4) ? ' È la densità della superficie del Sole: a 5800 K quasi tutto è neutro.' : ''}`]; }, 'partizione'],
  ['Quanto è caldo un pianeta', 'Un pianeta senza atmosfera gira attorno a una stella. Che temperatura ha?', [
    R_`La stella irradia come un corpo nero: $L=4\pi R_*^2\sigma T_*^4$.`,
    R_`Al pianeta, a distanza $d$, arrivano $L/4\pi d^2$ watt per metro quadro. Li intercetta con il suo disco, $\pi r^2$, e ne riflette una frazione $A$ (albedo).`,
    R_`Emette da tutta la superficie: $4\pi r^2\sigma T^4$.`,
    R_`All'equilibrio le due cose sono uguali. Raggio del pianeta e $\sigma$ si semplificano: $$T=T_*\sqrt{\frac{R_*}{2d}}\,(1-A)^{1/4}$$`],
    R_`Il pianeta fa anche un lavoro di entropia. Riceve fotoni a 5800 K e ne restituisce, con la stessa energia, venti volte di più a 255 K: tanta entropia in più. È questo flusso, non l'energia in sé, che permette alla vita di costruire ordine. La Terra vera è più calda di 33 gradi per l'effetto serra; Venere di quasi 500.`,
    [['T', 'Temperatura della stella', 2500, 12000, 50, 5772, v => it(v, 0) + ' K'], ['R', 'Raggio della stella (Sole = 1)', .1, 5, .05, 1, v => it(v, 2)], ['d', 'Distanza', .02, 10, .01, 1, v => it(v, 2) + ' UA'], ['A', 'Frazione riflessa', 0, .9, .01, .3, v => it(v, 2)]],
    s => { const T_ = s.T * Math.sqrt(s.R * 6.957e8 / 2 / s.d / 1.495979e11) * (1 - s.A) ** .25; return [it(T_ - 273.15, 0) + ' °C', `${it(T_, 0)} K. ${T_ > 273 && T_ < 373 ? 'Acqua liquida possibile anche senza effetto serra.' : T_ > 230 && T_ < 273 ? 'Con un po\' di effetto serra ci sarebbe acqua liquida.' : T_ >= 373 ? 'Troppo caldo.' : 'Un mondo di ghiaccio.'} Riceve ${it(s.R ** 2 * (s.T / 5772) ** 4 / s.d ** 2, 2)} volte la luce della Terra.`]; }, 'nero'],
  ['Quando gli atomi si riconoscono', 'A che temperatura un gas di bosoni inizia a condensare?', [
    R_`Ogni atomo ha un'onda lunga $\lambda=\dfrac h{\sqrt{2\pi mkT}}$. Più freddo, più lunga.`,
    R_`Finché $\lambda$ è molto più corta della distanza fra gli atomi, $n^{-1/3}$, il gas è classico.`,
    R_`Negli stati eccitati possono stare al massimo $2{,}612\,V/\lambda^3$ atomi. Il tetto si tocca quando $n\lambda^3=2{,}612$.`,
    R_`Risolvendo per $T$: $$T_c=\frac{h^2}{2\pi mk}\left(\frac n{2{,}612}\right)^{2/3}$$`],
    R_`Non serve soltanto freddo, serve freddo <b>e</b> densità. Ma se il gas è troppo denso diventa liquido o solido. Per questo si lavora con gas centomila volte più radi dell'aria e si scende ai miliardesimi di grado.`,
    [['m', 'Massa dell\'atomo', 1, 180, 1, 87, v => it(v, 0) + ' unità'], ['n', 'Atomi per metro cubo (potenza di dieci)', 17, 23, .1, 20, v => sci(10 ** v, 1).replace(/<sup>(.*?)<\/sup>/, (_, e) => [...e].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c] || '').join(''))]],
    s => { const m = s.m * uma, T_ = hP * hP / (2 * PI * m * kB) * (10 ** s.n / 2.612) ** (2 / 3); return [T_ < 1e-6 ? it(T_ * 1e9, 1) + ' nK' : it(T_ * 1e6, 1) + ' µK', `A quella temperatura un atomo si muove a ${it(Math.sqrt(3 * kB * T_ / m) * 1000, 1)} millimetri al secondo, e la sua onda è lunga ${it(hP / Math.sqrt(2 * PI * m * kB * T_) * 1e6, 2)} millesimi di millimetro.`]; }, 'bose'],
  ['Una stella tenuta su dagli elettroni', 'Che raggio ha una nana bianca?', [
    R_`Una stella di massa $M$ con un elettrone ogni due nucleoni ha $N=M/2m_p$ elettroni.`,
    R_`Energia del mare di elettroni, densità uniforme: $K=\dfrac35N\varepsilon_F=\dfrac3{10}\dfrac{\hbar^2}{m_e}\left(\dfrac{9\pi}4\right)^{2/3}\dfrac{N^{5/3}}{R^2}$.`,
    R_`Energia gravitazionale: $U=-\dfrac35\dfrac{GM^2}R$.`,
    R_`Il totale è minimo dove $-\dfrac{2K}R-\dfrac UR=0$, il viriale. Ne segue $$R=\left(\frac{9\pi}4\right)^{2/3}\frac{\hbar^2}{Gm_e}\,\frac{N^{5/3}}{M^2}\ \propto M^{-1/3}$$`],
    R_`Per una massa solare circa 7200 km: grande come la Terra. Un cucchiaino pesa più di una tonnellata. Sirio B, compagna della stella più luminosa del cielo, è così. La formula ignora la relatività: sopra 0,8 masse solari gli elettroni corrono quasi come la luce, il raggio vero è più piccolo, e a 1,4 si annulla.`,
    [['M', 'Massa (Sole = 1)', .1, 1.4, .02, .6, v => it(v, 2)]],
    s => { const M = s.M * 1.98847e30, N = M / 2 / mp, R = (9 * PI / 4) ** (2 / 3) * hb * hb / 6.6743e-11 / me * N ** (5 / 3) / M / M, r = M / (4 / 3 * PI * R ** 3), pF = hb * (3 * PI * PI * r / 2 / mp) ** (1 / 3) / me / cL; return [it(R / 1000, 0) + ' km', `Un centimetro cubo pesa ${it(r / 1e6, r > 1e8 ? 0 : 2)} chili${r > 1e9 ? ', più di una tonnellata' : ''}. ${pF > 1 ? 'Qui gli elettroni sono relativistici: il raggio vero è minore.' : 'Gli elettroni più veloci vanno a ' + it(pF / Math.sqrt(1 + pF * pF), 2) + ' c.'}`]; }, 'fermi']];

// ---------- esercizi: [chiave, testo, risposta, unità, passi, tappa]
const EX = [
  ['dad', 'Lanci tre dadi. In quanti modi diversi puoi ottenere 4 come somma?', 3, '', ['La somma 4 si fa solo con due 1 e un 2.', 'Il 2 può essere su uno qualunque dei tre dadi.'], 'contare'],
  ['log', 'Un foglio viene piegato a metà più volte, fino ad avere 1024 strati. Quante pieghe?', 10, '', ['Ogni piega raddoppia: $2^n=1024$.', '$n=\\ln1024/\\ln2=10$.'], 'logaritmo'],
  ['kel', 'Un gas è a 27 °C. A quanti gradi Celsius l\'energia media delle sue molecole è doppia?', 327, '°C', ['L\'energia va con i kelvin: 27 °C sono 300 K.', 'Il doppio è 600 K, cioè 327 °C.'], 'temperatura'],
  ['vel', 'Alla stessa temperatura, quante volte sono più veloci le molecole di elio (massa 4) di quelle di ossigeno (massa 32)?', 2.828, 'volte', ['Stessa energia media: $m_1v_1^2=m_2v_2^2$.', '$\\sqrt{32/4}=\\sqrt8=2{,}83$.'], 'temperatura'],
  ['pre', 'Una bombola chiusa è a 2 atmosfere e 300 K. La scaldi a 450 K. Che pressione ha?', 3, 'atmosfere', ['A volume fisso $p\\propto T$.', '$2\\cdot450/300=3$.'], 'pressione'],
  ['lav', 'Un gas si espande da 2 a 5 litri a una pressione costante di 100 000 pascal. Quanto lavoro fa?', 300, 'joule', ['$W=p\\,\\Delta V$.', '$10^5\\cdot0{,}003=300$ J.'], 'lavoro'],
  ['gra', 'Quanta energia serve per scaldare di 10 K due moli d\'aria a volume costante? ($c_v=\\frac52R$, $R=8{,}314$.)', 415.7, 'joule', ['$Q=nc_v\\Delta T$.', '$2\\cdot2{,}5\\cdot8{,}314\\cdot10=416$ J.'], 'gradi'],
  ['adi', 'Un gas monoatomico isolato viene compresso a un ottavo del volume. Per quanto si moltiplica la temperatura in kelvin?', 4, 'volte', ['$TV^{\\gamma-1}$ è costante, con $\\gamma-1=\\frac23$.', '$8^{2/3}=4$.'], 'adiabatica'],
  ['car', 'Una macchina lavora fra 500 K e 300 K. Qual è il suo rendimento massimo?', 40, '%', ['$\\eta=1-T_f/T_c$.', '$1-0{,}6=0{,}4$.'], 'carnot'],
  ['fri', 'Un frigorifero ideale lavora fra 270 K dentro e 300 K fuori. Quanti joule di calore porta via per ogni joule di lavoro?', 9, 'joule', ['Reversibile: $Q_f/T_f=Q_c/T_c$ e $W=Q_c-Q_f$.', '$T_f/(T_c-T_f)=270/30=9$.'], 'secondo'],
  ['ghi', 'Quanto aumenta l\'entropia di 1 kg di ghiaccio che fonde a 273 K? (Servono 334 000 joule.)', 1223, 'J/K', ['Temperatura costante: $\\Delta S=Q/T$.', '$334\\,000/273=1223$ J/K.'], 'entropia'],
  ['lib', 'Una mole di gas raddoppia il volume in un\'espansione libera. Quanta entropia si crea?', 5.763, 'J/K', ['$\\Delta S=nR\\ln(V_2/V_1)$, anche se il calore scambiato è zero.', '$8{,}314\\cdot0{,}693=5{,}76$.'], 'reversibile'],
  ['mon', 'Con 20 monete, quante volte è più probabile avere 10 teste che averne 5?', 11.92, 'volte', ['Conta i modi: $\\binom{20}{10}=184\\,756$ e $\\binom{20}5=15\\,504$.', 'Il rapporto è 11,9.'], 'disordine'],
  ['atm', 'La pressione dell\'aria si riduce di un fattore $e$ ogni 8 km. Quale percentuale di quella al suolo resta a 16 km?', 13.53, '%', ['Due volte 8 km: $e^{-2}$.', '$e^{-2}=0{,}135$.'], 'boltzmann'],
  ['due', 'Un sistema ha due stati, separati da un\'energia uguale a $kT$. Quale percentuale del tempo sta in quello alto?', 26.89, '%', ['$P=\\dfrac{e^{-1}}{1+e^{-1}}$.', '$0{,}368/1{,}368=0{,}269$.'], 'partizione'],
  ['bit', 'Pesco una carta da un mazzo di 32. Quante domande sì/no ti servono, al minimo, per indovinarla?', 5, '', ['Ogni domanda buona dimezza le possibilità.', '$\\log_232=5$.'], 'informazione'],
  ['lan', 'Qual è il calore minimo per cancellare un bit a 300 K, in zeptojoule ($10^{-21}$ J)?', 2.871, 'zJ', ['$Q=kT\\ln2$.', '$1{,}38\\times10^{-23}\\cdot300\\cdot0{,}693=2{,}87\\times10^{-21}$.'], 'demone'],
  ['bro', 'Un granello in acqua si allontana in media di 3 micrometri in 10 secondi. Di quanti in 1000 secondi?', 30, 'micrometri', ['La distanza cresce come $\\sqrt t$.', 'Tempo per cento, distanza per dieci.'], 'browniano'],
  ['bos', 'In quanti modi diversi due bosoni identici possono occupare 4 stati?', 10, '', ['Insieme: 4 modi. Separati: le coppie di stati, $\\binom42=6$.', '$4+6=10$, come dà $\\binom{n+g-1}n$.'], 'identiche'],
  ['fer', 'Comprimi un gas di elettroni freddo finché la densità è 8 volte maggiore. Per quanto si moltiplica l\'energia di Fermi?', 4, 'volte', ['$\\varepsilon_F\\propto n^{2/3}$.', '$8^{2/3}=4$.'], 'fermi'],
  ['deb', 'A temperature molto basse, quante volte cala la capacità termica di un cristallo isolante se la temperatura si divide per 3?', 27, 'volte', ['Legge di Debye: $C\\propto T^3$.', '$3^3=27$.'], 'cristallo'],
  ['ste', 'Per quanto si moltiplica la potenza irradiata da un corpo nero se la sua temperatura triplica?', 81, 'volte', ['Stefan-Boltzmann: $P\\propto T^4$.', '$3^4=81$.'], 'luce'],
  ['wie', 'Una stella ha il massimo di luce a 290 nm. Che temperatura ha la sua superficie?', 9993, 'kelvin', ['Wien: $\\lambda T=2{,}898\\times10^{-3}$ m K.', '$2{,}898\\times10^{-3}/2{,}9\\times10^{-7}=9993$ K.'], 'nero'],
  ['ter', 'Ogni giro di un refrigeratore magnetico divide la temperatura per 3. Partendo da 1 K, a quanti millikelvin sei dopo 4 giri?', 12.35, 'mK', ['$T_4=T_0/3^4$.', '$1000/81=12{,}3$ mK.'], 'assoluto'],
  ['are', 'Due buchi neri senza rotazione, da 30 masse solari ciascuno, si fondono. Qual è la massa finale minima permessa, in masse solari?', 42.43, 'masse solari', ['L\'area va come $M^2$ e non può diminuire: $M^2\\ge30^2+30^2$.', '$30\\sqrt2=42{,}4$.'], 'buchi']];

const FORM = [
  ['I principi', [['Primo', R_`dU=\delta Q-\delta L`], ['Secondo', R_`dS\ge\frac{\delta Q}T,\qquad\Delta S_{univ}\ge0`], ['Terzo', R_`S\to0\ \text{ per }\ T\to0`], ['Identità fondamentale', R_`dU=T\,dS-p\,dV+\mu\,dN`]]],
  ['Gas ideale', [['Equazione di stato', R_`pV=NkT=nRT`], ['Energia', R_`U=\frac f2NkT,\quad\gamma=1+\frac2f`], ['Teoria cinetica', R_`p=\tfrac13\rho\langle v^2\rangle,\quad\tfrac12m\langle v^2\rangle=\tfrac32kT`], ['Adiabatica', R_`pV^\gamma=\text{cost},\quad TV^{\gamma-1}=\text{cost}`], ['Entropia (Sackur-Tetrode)', R_`S=Nk\left[\ln\frac{V}{N\lambda^3}+\frac52\right]`], ['Onda termica', R_`\lambda=\frac h{\sqrt{2\pi mkT}}`]]],
  ['Macchine e potenziali', [['Carnot', R_`\eta=1-\frac{T_f}{T_c}`], ['Energia libera', R_`F=U-TS,\quad dF=-S\,dT-p\,dV`], ['Gibbs', R_`G=F+pV,\quad dG=-S\,dT+V\,dp`], ['Una relazione di Maxwell', R_`\left(\frac{\partial S}{\partial V}\right)_T=\left(\frac{\partial p}{\partial T}\right)_V`], ['Clausius-Clapeyron', R_`\frac{dp}{dT}=\frac{\lambda}{T\,\Delta V}`]]],
  ['Contare', [['Boltzmann', R_`S=k\ln W`], ['Temperatura', R_`\frac1T=\frac{\partial S}{\partial U}`], ['Gibbs e Shannon', R_`S=-k\sum_ip_i\ln p_i`], ['Stirling', R_`\ln N!\simeq N\ln N-N`], ['Landauer', R_`Q\ge kT\ln2`]]],
  ['Canonico', [['Probabilità', R_`p_i=\frac{e^{-E_i/kT}}Z`], ['Funzione di partizione', R_`Z=\sum_ie^{-E_i/kT}`], ['Energia libera', R_`F=-kT\ln Z`], ['Energia', R_`U=-\frac{\partial\ln Z}{\partial\beta},\quad\beta=\frac1{kT}`], ['Fluttuazioni', R_`\langle\Delta E^2\rangle=kT^2C_V`], ['Maxwell', R_`f(v)=4\pi v^2\left(\frac m{2\pi kT}\right)^{3/2}e^{-mv^2/2kT}`]]],
  ['Materia', [['Van der Waals', R_`\left(p+\frac{aN^2}{V^2}\right)(V-Nb)=NkT`], ['Ising', R_`E=-J\sum_{\langle ij\rangle}s_is_j`], ['Temperatura critica in 2D', R_`kT_c=\frac{2J}{\ln(1+\sqrt2)}`], ['Landau', R_`f=a(T-T_c)m^2+bm^4`], ['Einstein-Smoluchowski', R_`\langle x^2\rangle=2Dt,\quad D=\frac{kT}{6\pi\eta r}`], ['Calore', R_`\frac{\partial T}{\partial t}=D\,\nabla^2T`]]],
  ['Quanti', [['Bose e Fermi', R_`\langle n\rangle=\frac1{e^{(\varepsilon-\mu)/kT}\mp1}`], ['Energia di Fermi', R_`\varepsilon_F=\frac{\hbar^2}{2m}(3\pi^2n)^{2/3}`], ['Condensazione', R_`n\lambda^3=2{,}612`], ['Debye, a freddo', R_`C=\frac{12\pi^4}5Nk\left(\frac T{\theta_D}\right)^3`], ['Planck', R_`u(\nu)=\frac{8\pi h\nu^3}{c^3}\frac1{e^{h\nu/kT}-1}`], ['Stefan-Boltzmann', R_`\frac PA=\sigma T^4,\quad\sigma=\frac{\pi^2k^4}{60\hbar^3c^2}`], ['Wien', R_`\lambda_{max}T=2{,}898\times10^{-3}\ \text{m K}`]]],
  ['Oltre', [['Jarzynski', R_`\langle e^{-W/kT}\rangle=e^{-\Delta F/kT}`], ['Viriale', R_`2K+U=0`], ['Temperatura di Hawking', R_`T=\frac{\hbar c^3}{8\pi GMk}`], ['Entropia di un buco nero', R_`S=\frac{kc^3A}{4\hbar G}`]]]];

const STORIA = [
  ['1798', 'I cannoni di Monaco', 'Benjamin Thompson, conte di Rumford, osserva che trapanando cannoni si produce calore senza fine. Se il calore fosse una sostanza, finirebbe. Dunque è movimento.', 'lavoro', 0],
  ['1824', 'La potenza del fuoco', 'Sadi Carnot, a ventotto anni, pubblica un libretto su quanto può rendere una macchina a vapore. Quasi nessuno lo legge. Muore di colera nel 1832.', 'carnot', 1],
  ['1845', 'Le palette nell\'acqua', 'James Joule, figlio di un birraio, misura quanto lavoro serve per scaldare l\'acqua. In viaggio di nozze porta un termometro alle cascate. Calore e lavoro sono la stessa moneta.', 'lavoro', 1],
  ['1860-1867', 'Legge statistica', 'James Clerk Maxwell trova come sono distribuite le velocità in un gas: la prima legge fisica fatta di probabilità. Poi immagina un essere minuscolo, il suo demone.', 'maxwell', 1],
  ['1865', 'Una parola nuova', 'Rudolf Clausius chiama «entropia» la grandezza che cresce sempre, dal greco per trasformazione, apposta simile a «energia». Scrive: l\'energia del mondo è costante, l\'entropia tende a un massimo.', 'entropia', 1],
  ['1872-1877', 'Boltzmann conta', 'Ludwig Boltzmann lega l\'entropia al numero di modi. Loschmidt e Zermelo obiettano, lui risponde: non impossibile, solo improbabile.', 'disordine', 1],
  ['1876-1878', 'Un genio silenzioso', 'Josiah Willard Gibbs pubblica la sua termodinamica su una piccola rivista del Connecticut. Maxwell, colpito, gli costruisce con le mani un modello in gesso della superficie dell\'acqua.', 'potenziali', 0],
  ['1900', 'Un atto di disperazione', 'Max Planck usa il conteggio di Boltzmann per spiegare la luce di un forno, e trova i quanti.', 'nero', 1],
  ['1905', 'Il granello che trema', 'Albert Einstein calcola il moto browniano. Tre anni dopo Jean Perrin lo misura: gli atomi esistono.', 'browniano', 1],
  ['1906', 'Duino', 'Boltzmann, malato e stanco di difendere gli atomi, si toglie la vita a Duino, vicino a Trieste. Sulla sua tomba a Vienna c\'è la formula S = k log W, scritta in quella forma da Planck.', 'disordine', 0],
  ['1924-1926', 'Due statistiche', 'Bose, Einstein, Fermi e Dirac trovano i due modi di contare particelle identiche. Fermi ci arriva a Firenze, a venticinque anni.', 'identiche', 1],
  ['1944', 'La soluzione esatta', 'Lars Onsager risolve il modello di Ising in due dimensioni. Per la prima volta si vede una transizione di fase uscire da un conto esatto.', 'ising', 0],
  ['1948', 'L\'altra entropia', 'Claude Shannon fonda la teoria dell\'informazione. Si racconta che von Neumann gli suggerì di chiamarla entropia: tanto nessuno sa bene che cosa sia.', 'informazione', 1],
  ['1961', 'Dimenticare costa', 'Rolf Landauer capisce che cancellare un bit produce calore. Nel 1982 Charles Bennett usa l\'idea per sconfiggere il demone di Maxwell.', 'demone', 0],
  ['1971', 'Guardare da lontano', 'Kenneth Wilson trasforma il gruppo di rinormalizzazione in un metodo di calcolo, e spiega perché sostanze diversissime si comportano allo stesso modo al punto critico.', 'scala', 1],
  ['1974', 'Il nero brilla', 'Stephen Hawking scopre che i buchi neri hanno una temperatura.', 'buchi', 1],
  ['1995', 'La materia nuova', 'Cornell e Wieman ottengono il primo condensato di Bose-Einstein in un gas. Pochi mesi dopo ci riesce anche Ketterle.', 'bose', 0],
  ['1997', 'Un\'uguaglianza', 'Christopher Jarzynski trova un\'uguaglianza esatta dentro il secondo principio.', 'jarzynski', 0]];

const LIBRI = [
  ['Per cominciare', [
    ['Richard Feynman', 'La fisica di Feynman, volume 1', 'I capitoli dal 39 al 46: teoria cinetica, termodinamica e la ruota dentata che spiega il secondo principio. In inglese si legge gratis su <a href="https://www.feynmanlectures.caltech.edu/I_toc.html" target="_blank" rel="noopener">feynmanlectures.caltech.edu</a>.'],
    ['Carlo Rovelli', 'L\'ordine del tempo', 'La freccia del tempo e l\'entropia, senza formule. Adelphi.'],
    ['Enrico Fermi', 'Termodinamica', 'Le lezioni del 1936 alla Columbia. Breve, limpidissimo, ancora perfetto. Bollati Boringhieri.']]],
  ['Il corso vero', [
    ['Daniel Schroeder', 'An Introduction to Thermal Physics', 'Parte dal conteggio dei microstati, come questo corso, con problemi bellissimi. In inglese.'],
    ['Stephen e Katherine Blundell', 'Concepts in Thermal Physics', 'Capitoli brevi, dai gas alle stelle e ai buchi neri. In inglese, Oxford.'],
    ['Kerson Huang', 'Meccanica statistica', 'Il manuale universitario classico, dal gas di Boltzmann alla rinormalizzazione. Zanichelli.']]],
  ['Più in alto', [
    ['Lev Landau, Evgenij Lifšic', 'Fisica statistica', 'Denso ed elegante. Seguilo accanto alle tappe su Landau e sui gas quantistici. Editori Riuniti.'],
    ['James Sethna', 'Entropy, Order Parameters, and Complexity', 'Moderno e curioso, con esercizi su tutto, dalle onde nel pubblico degli stadi ai buchi neri. In inglese, Oxford; l\'autore ne offre una versione gratuita sul suo sito.'],
    ['Mehran Kardar', 'Statistical Physics of Particles / of Fields', 'Due volumi nati dai corsi del MIT. In inglese, Cambridge.'],
    ['Carlo Cercignani', 'Ludwig Boltzmann. The Man Who Trusted Atoms', 'La vita e le battaglie dell\'uomo che ha capito l\'entropia. In inglese, Oxford.']]]];

const tappa = id => { const l = LEZ.find(x => x.id === id); return `<a href="#${id}">${l ? l.t : 'Soluzioni svolte'}</a>`; };
const apre = (h, p) => `<div class="band"><div class="in"><h1>${h}</h1><p>${p}</p>`;
$('parole').insertAdjacentHTML('beforebegin',
  `<section id="soluzioni" hidden>${apre('Soluzioni svolte', 'Sette problemi veri, dalla prima riga al risultato. A destra di ognuno c\'è un calcolatore: cambia i numeri e guarda che cosa succede.')}</div></div>${SOL.map((s, i) => `<div class="band sol"><div class="in"><h2>${s[0]}</h2><div><p>${s[1]}</p><ol>${s[2].map(p => `<li>${p}</li>`).join('')}</ol><p>${s[3]}</p><p>Tappa collegata: ${tappa(s[6])}.</p></div><aside data-s="${i}">${s[4].map(v => `<label for="s${i}${v[0]}">${v[1]}: <span class="v"></span></label><input type="range" id="s${i}${v[0]}" data-k="${v[0]}" min="${v[2]}" max="${v[3]}" step="${v[4]}" value="${v[5]}">`).join('')}<output aria-live="polite"></output><p class="n"></p></aside></div></div>`).join('')}</section>`
  + `<section id="esercizi" hidden>${apre('Esercizi', 'Dal più facile al più difficile. Scrivi solo il numero, con la virgola o con il punto: va bene un\'approssimazione entro il 2%. Se ti blocchi, scopri un passo alla volta.')}<p id="punti" aria-live="polite"></p><div id="prog"><i></i></div><div id="exs">${EX.map(e => `<div class="ex" data-e="${e[0]}"><div><p>${e[1]}</p><ol class="passi" hidden>${e[4].map(x => `<li hidden>${x}</li>`).join('')}</ol><div class="seg"><button type="button" class="pss">Mostra un passo</button></div><p>Ripassa: ${tappa(e[5])}</p></div><div><form><input type="text" autocomplete="off" aria-label="La tua risposta" placeholder="${e[3] ? 'in ' + e[3] : 'un numero'}"><button>Controlla</button></form><p class="r" aria-live="polite"></p></div></div>`).join('')}</div></div></div></section>`
  + `<section id="formule" hidden>${apre('Tutto in una pagina', 'Le formule del corso, una accanto all\'altra. Unità del Sistema Internazionale. Il lavoro L è quello fatto dal gas.')}${FORM.map(([n, f]) => `<h2>${n}</h2><div class="reg">${f.map(([a, b]) => `<div><b>${a}</b>$$${b}$$</div>`).join('')}</div>`).join('')}</div></div></section>`
  + `<section id="storia" hidden>${apre('Un po\' di storia', 'Dalle macchine a vapore ai buchi neri: come una domanda da ingegneri è diventata la legge più generale della fisica.')}${STORIA.map(([a, t, x, l, gr]) => `<div class="anno${gr ? ' g' : ''}"><b>${a}</b><div><h3>${t}</h3><p>${x}</p><p>${tappa(l)}</p></div></div>`).join('')}</div></div></section>`);
$('parole').insertAdjacentHTML('afterend', `<section id="libri" hidden>${apre('I libri', 'Dove andare dopo, dal più semplice al più impegnativo.')}<div class="lib">${LIBRI.map(([n, l]) => `<h3>${n}</h3>${l.map(([a, t, d]) => `<div><b>${t}</b><span>${a}</span><small>${d}</small></div>`).join('')}`).join('')}</div></div></div></section>`);

// calcolatori delle soluzioni
tutti('#soluzioni aside').forEach(a => { const S = SOL[a.dataset.s], conto = () => { const s = {}; S[4].forEach((v, i) => { const e = a.querySelectorAll('input')[i]; s[v[0]] = +e.value; a.querySelectorAll('.v')[i].textContent = v[6](+e.value); }); const [n, t] = S[5](s); a.querySelector('output').textContent = n; a.querySelector('.n').textContent = t; }; a.oninput = conto; conto(); });

// esercizi: quelli risolti restano segnati
let fatti = {}; try { fatti = JSON.parse(localStorage.getItem('ter-esercizi')) || {}; } catch (e) { /* senza memoria */ }
const punti = () => { const n = EX.filter(e => fatti[e[0]]).length; $('punti').textContent = `${n} su ${EX.length} risolti`; $('prog').firstElementChild.style.width = n / EX.length * 100 + '%'; };
tutti('#exs .ex').forEach(d => {
  const e = EX.find(x => x[0] === d.dataset.e), r = d.querySelector('.r'), passi = d.querySelector('.passi'), b = d.querySelector('.pss'); if (fatti[e[0]]) r.textContent = 'Già risolto.';
  b.onclick = () => { passi.hidden = false; const n = passi.querySelector('li[hidden]'); if (n) n.hidden = false; if (!passi.querySelector('li[hidden]')) b.hidden = true; };
  d.querySelector('form').onsubmit = ev => { ev.preventDefault(); const t = d.querySelector('input').value.trim().replace(/\s/g, '').replace('−', '-').replace(',', '.'), v = parseFloat(t); if (!t || !isFinite(v)) { r.textContent = 'Scrivi un numero.'; return; } const ok = Math.abs(v - e[2]) <= Math.abs(e[2]) * .02 + 1e-9; r.textContent = ok ? 'Giusto.' : vic(Math.abs(v / e[2]), 10, .3) || vic(Math.abs(v / e[2]), .1, .003) ? 'Le cifre ci sono, controlla la virgola.' : 'Non ancora. Prova a scoprire un passo.'; if (ok) { fatti[e[0]] = 1; try { localStorage.setItem('ter-esercizi', JSON.stringify(fatti)); } catch (x) { /* senza memoria */ } punti(); } };
});
punti();
}
