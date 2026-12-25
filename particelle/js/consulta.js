// Per esercitarsi e consultare: soluzioni svolte con calcolatore, esercizi, formulario, storia, libri
'use strict';
{
const R_ = String.raw, mp = MASSE.p, me = MASSE.e, mmu = MASSE.mu;
// ---------- soluzioni: [titolo, prologo, passi, commento, cursori [chiave, nome, min, max, passo, valore, formato], funzione -> [numero, frase], tappa]
const SOL = [
  ['Quanta energia serve per un antiprotone', 'Un fascio di protoni colpisce protoni fermi. Quale energia serve per creare una coppia protone e antiprotone? È il conto che decise la grandezza del Bevatron.', [
    R_`Il numero di barioni si conserva, quindi il processo minimo è $pp\to ppp\bar p$: quattro particelle, di massa $m_p$ ognuna.`,
    R_`Uso l'invariante $s=(p_1+p_2)^2$, uguale in ogni riferimento. Nel laboratorio, con il bersaglio fermo: $$s=(E+m_p)^2-p^2=2m_p^2+2m_pE$$`,
    R_`Nel riferimento del centro di massa la soglia è quando tutto nasce fermo: $\sqrt s=4m_p$.`,
    R_`Uguaglio: $16m_p^2=2m_p^2+2m_pE$, quindi $E=7m_p$ ed energia cinetica $T=6m_p$.`,
    R_`In generale, per creare una massa in più $M$: $$T=\frac{(2m_p+M)^2-4m_p^2}{2m_p}=2M+\frac{M^2}{2m_p}$$`,
    R_`Con due fasci uguali e opposti, invece, basta $T=M/2$ per ciascuno: tutta l'energia è disponibile.`],
    R_`$T=5{,}63$ GeV: il Bevatron di Berkeley fu costruito per 6,2, e nel 1955 trovò l'antiprotone. Per masse grandi il termine $M^2$ domina. È la ragione per cui oggi i fasci si scontrano fra loro: per un Higgs su bersaglio fermo servirebbero più di ottomila GeV invece di una sessantina per fascio.`,
    [['M', 'Massa da creare', -1, 3.3, .001, .273, v => ener(10 ** v, 2)]],
    s => { const M = 10 ** s.M, T = 2 * M + M * M / 2 / mp; return [ener(T, 2), `Con due fasci opposti basterebbero ${ener(M / 2, 2)} ciascuno: ${it(T / M, 1)} volte meno in totale.`]; }, 'antimateria'],
  ['La sezione d\'urto di e⁺e⁻ → μ⁺μ⁻', 'Il conto più classico dell\'elettrodinamica quantistica, con tutti i passaggi. Un diagramma solo, un fotone.', [
    R_`Ampiezza dalle regole di Feynman, con $q=p_1+p_2$ e $q^2=s$: $$i\mathcal M=\bar v(p_2)(ie\gamma^\mu)u(p_1)\,\frac{-ig_{\mu\nu}}s\,\bar u(k_1)(ie\gamma^\nu)v(k_2)$$`,
    R_`Quadrato, media sui 4 stati di spin iniziali, somma sui finali, trascurando le masse: $$\overline{|\mathcal M|^2}=\frac{e^4}{4s^2}\,\mathrm{tr}[\not p_2\gamma^\mu\not p_1\gamma^\nu]\;\mathrm{tr}[\not k_1\gamma_\mu\not k_2\gamma_\nu]$$`,
    R_`Ogni traccia vale $4\left(p_2^\mu p_1^\nu+p_2^\nu p_1^\mu-g^{\mu\nu}p_1\cdot p_2\right)$. Il prodotto: $$\overline{|\mathcal M|^2}=\frac{8e^4}{s^2}\left[(p_1\cdot k_1)(p_2\cdot k_2)+(p_1\cdot k_2)(p_2\cdot k_1)\right]$$`,
    R_`Nel centro di massa $p_1\cdot k_1=\frac s4(1-\cos\theta)$ e $p_1\cdot k_2=\frac s4(1+\cos\theta)$, quindi $\overline{|\mathcal M|^2}=e^4(1+\cos^2\theta)$.`,
    R_`$$\frac{d\sigma}{d\Omega}=\frac{\overline{|\mathcal M|^2}}{64\pi^2s}=\frac{\alpha^2}{4s}(1+\cos^2\theta)$$`,
    R_`Integro sull'angolo, $\int(1+\cos^2\theta)\,d\Omega=\frac{16\pi}3$: $$\sigma=\frac{4\pi\alpha^2}{3s}=\frac{86{,}8\ \mathrm{nb}}{s\,[\mathrm{GeV}^2]}$$`],
    R_`La forma $1+\cos^2\theta$ è la somma di due casi: elicità conservata lungo e contro il moto, $(1+\cos\theta)^2+(1-\cos\theta)^2$. Sopra i 30-40 GeV comincia a contare anche la Z. Sostituendo $e\to Q_qe$ e moltiplicando per tre colori si ha la produzione di quark.`,
    [['E', 'Energia totale', 1, 40, .1, 10, v => it(v, 1) + ' GeV'], ['c', 'Angolo di uscita', 0, 180, 1, 90, v => it(v, 0) + '°']],
    s => { const S = 86.8 / s.E ** 2, d = ALFA ** 2 / 4 / s.E ** 2 * (1 + Math.cos(s.c * PI / 180) ** 2) * HC2; return [sciT(S, 2) + ' nb', `A ${s.c}° la densità è ${sciT(d, 2)} nb per steradiante, ${it(1 + Math.cos(s.c * PI / 180) ** 2, 2)} volte quella a 90°. Con una luminosità di 10³⁴ cm⁻²s⁻¹ sarebbero ${sciT(S * 10, 1)} eventi al secondo.`]; }, 'regole'],
  ['La vita del muone', 'Da una costante misurata, un tempo. Funziona con ogni leptone pesante, e dice anche quanto pesa la W.', [
    R_`Interazione di Fermi: $\mathcal M=\dfrac{G_F}{\sqrt2}\left[\bar u_{\nu_\mu}\gamma^\alpha(1-\gamma^5)u_\mu\right]\left[\bar u_e\gamma_\alpha(1-\gamma^5)v_{\nu_e}\right]$.`,
    R_`Tracce e media sugli spin: $\overline{|\mathcal M|^2}=64\,G_F^2\,(p_\mu\cdot p_{\bar\nu_e})(p_e\cdot p_{\nu_\mu})$.`,
    R_`Integro sui due neutrini, che non si vedono. Con $x=2E_e/m_\mu$ e massa dell'elettrone trascurata: $$\frac{d\Gamma}{dx}=\frac{G_F^2m_\mu^5}{96\pi^3}\,x^2(3-2x)$$`,
    R_`$\int_0^1x^2(3-2x)\,dx=1-\frac12=\frac12$, quindi $$\Gamma=\frac{G_F^2m_\mu^5}{192\pi^3},\qquad\tau=\frac\hbar\Gamma$$`,
    R_`Se i canali possibili sono di più, $\Gamma$ si moltiplica per il loro numero. Per il tau: $e\nu$, $\mu\nu$ e $u\bar d$ in tre colori, cioè circa 5.`],
    R_`La quinta potenza fa tutto: un tau pesa 17 volte un muone, e vive milioni di volte meno. La dimensione lo impone: $G_F$ è energia$^{-2}$, $\Gamma$ è energia, quindi $G_F^2m^5$.`,
    [['m', 'Massa', 1, 3.5, .001, 2.0239, v => ener(10 ** v / 1000, 1)], ['n', 'Canali di decadimento', 1, 9, 1, 1, v => it(v, 0)]],
    s => { const m = 10 ** s.m / 1000, t = HBAR / (GF ** 2 * m ** 5 / 192 / PI ** 3 * s.n); return [sciT(t, 2) + ' s', 'Misurati: muone 2,197·10⁻⁶ s (un canale), tau 2,90·10⁻¹³ s (circa cinque).']; }, 'beta'],
  ['Quanto è libera la forza forte', 'Dalla forza misurata a 91 GeV a quella a qualunque energia, e alla scala in cui i calcoli si arrendono.', [
    R_`Equazione a un anello: $\mu^2\dfrac{d\alpha_s}{d\mu^2}=-b_0\alpha_s^2$, con $b_0=\dfrac{33-2n_f}{12\pi}$.`,
    R_`Separo: $-\dfrac{d\alpha_s}{\alpha_s^2}=b_0\,d\ln\mu^2$, cioè $\dfrac1{\alpha_s(Q)}=\dfrac1{\alpha_s(M_Z)}+b_0\ln\dfrac{Q^2}{M_Z^2}$.`,
    R_`$$\alpha_s(Q)=\frac{\alpha_s(M_Z)}{1+b_0\,\alpha_s(M_Z)\ln(Q^2/M_Z^2)}$$`,
    R_`Il denominatore si annulla a $$\Lambda=M_Z\,e^{-1/(2b_0\alpha_s(M_Z))}$$ e si può riscrivere tutto con un parametro solo: $\alpha_s=1/\left(b_0\ln Q^2/\Lambda^2\right)$.`,
    R_`Con $n_f=5$ e 0,118: $b_0=0{,}610$, $\Lambda=88$ MeV. A due anelli, nello schema usuale, il valore corrispondente è circa 210 MeV.`],
    R_`Un numero puro è stato scambiato con un'energia: è la trasmutazione dimensionale. La divergenza a $\Lambda$ non è fisica, segnala solo che lo sviluppo non vale più. Prova $n_f=17$: il segno di $b_0$ si rovescia.`,
    [['q', 'Energia Q', -.3, 4, .01, 1, v => ener(10 ** v)], ['n', 'Quark leggeri nf', 0, 18, 1, 5, v => it(v, 0)], ['a', 'αs a 91 GeV', .1, .13, .001, .118, v => it(v, 3)]],
    s => { const b = (33 - 2 * s.n) / 12 / PI, d = 1 + 2 * b * s.a * Math.log(10 ** s.q / MZ), L = MZ * Math.exp(-1 / 2 / b / s.a); return [d > 0 ? it(s.a / d, 4) : 'fuori portata', b > 0 ? `Λ = ${ener(L)} a un anello.` : 'Niente libertà asintotica: la forza cresce con l\'energia.']; }, 'liberta'],
  ['Le masse di W e Z da tre misure', 'Prima del 1983 nessuno le aveva viste. Si sapeva dove cercarle.', [
    R_`Dal limite di bassa energia: $\dfrac{G_F}{\sqrt2}=\dfrac{g^2}{8M_W^2}$. E $M_W=\dfrac{gv}2$ dà subito $v=(\sqrt2\,G_F)^{-1/2}=246{,}22$ GeV.`,
    R_`$e=g\sin\theta_W$ e $e^2=4\pi\alpha$. Quindi $$M_W^2=\frac{\pi\alpha}{\sqrt2\,G_F\sin^2\theta_W}$$`,
    R_`Con $\alpha=1/137$: $M_W=\dfrac{37{,}28\ \mathrm{GeV}}{\sin\theta_W}$. Ma alla scala della W conta $\alpha(M_Z)\simeq1/128$, e il numeratore diventa 38,6.`,
    R_`$M_Z=M_W/\cos\theta_W$.`,
    R_`Le correzioni a un anello aggiungono un termine $\Delta\rho=\dfrac{3G_Fm_t^2}{8\sqrt2\pi^2}\simeq0{,}9\%$: il top si sente anche se non lo si produce.`],
    R_`Da qui nel 1994 si dedusse la massa del top, circa 175 GeV, un anno prima di vederlo. Lo stesso gioco, con le masse di W e top, indicò poi un Higgs leggero.`,
    [['s', 'sin²θ', .2, .3, .0001, .2312, v => it(v, 4)], ['a', '1/α', 125, 137.036, .01, 127.95, v => it(v, 2)]],
    s => { const W = Math.sqrt(PI / s.a / Math.SQRT2 / GF / s.s); return [`W: ${it(W, 2)} GeV`, `La Z: ${it(W / Math.sqrt(1 - s.s), 2)} GeV. Misurate: 80,36 e 91,19.`]; }, 'unione'],
  ['Quanto vive il bosone di Higgs', 'L\'ampiezza più semplice del Modello Standard: un vertice, due fermioni.', [
    R_`Vertice $-i\,m_f/v$: $\mathcal M=\dfrac{m_f}v\,\bar u(p_1)v(p_2)$.`,
    R_`Somma sugli spin: $\sum|\mathcal M|^2=\dfrac{m_f^2}{v^2}\,\mathrm{tr}[(\not p_1+m)(\not p_2-m)]=\dfrac{m_f^2}{v^2}\,4(p_1\cdot p_2-m_f^2)$.`,
    R_`$m_h^2=2m_f^2+2p_1\cdot p_2$, da cui $\sum|\mathcal M|^2=\dfrac{2m_f^2m_h^2}{v^2}\,\beta^2$, con $\beta=\sqrt{1-4m_f^2/m_h^2}$.`,
    R_`Due corpi: $\Gamma=\dfrac{\beta}{16\pi m_h}\sum|\mathcal M|^2$. Con $N_c$ colori: $$\Gamma=N_c\,\frac{m_f^2\,m_h}{8\pi v^2}\,\beta^3$$`,
    R_`Per il bottom conta la massa alla scala dell'Higgs, $m_b(m_h)\simeq2{,}8$ GeV, non 4,2.`],
    R_`$\beta^3$, e non $\beta$, dice che i due fermioni escono in onda P: con spin 0 e parità +, una coppia fermione-antifermione deve avere momento orbitale 1. Con uno pseudoscalare sarebbe $\beta$. Il canale $b\bar b$ da solo è il 58% di una larghezza totale di 4,1 MeV, cioè $1{,}6\times10^{-22}$ secondi.`,
    [['m', 'Massa del fermione', -1, 1.79, .01, .45, v => ener(10 ** v, 2)], ['n', 'Colori', 1, 3, 2, 3, v => it(v, 0)], ['h', 'Massa dell\'Higgs', 100, 200, .1, 125.1, v => it(v, 1) + ' GeV']],
    s => { const m = 10 ** s.m, b = 1 - 4 * m * m / s.h ** 2; if (b <= 0) return ['0', 'Troppo pesante: l\'Higgs non può decaderci.']; const G_ = s.n * m * m * s.h / 8 / PI / VEV ** 2 * b ** 1.5; return [ener(G_, 2), `Se fosse l'unico canale vivrebbe ${sciT(HBAR / G_, 1)} s. Correzioni di QCD per i quark: circa +20%.`]; }, 'masse'],
  ['Dove mettere un rivelatore di neutrini', 'Hai un fascio di energia nota. A che distanza l\'oscillazione è massima?', [
    R_`Due stati: $|\nu_\mu\rangle=\cos\theta|\nu_2\rangle+\sin\theta|\nu_3\rangle$. Dopo un tempo $t\simeq L$ ogni stato acquista la fase $e^{-iE_it}$.`,
    R_`$E_i=\sqrt{p^2+m_i^2}\simeq p+\dfrac{m_i^2}{2p}$. La differenza di fase è $\dfrac{\Delta m^2L}{2E}$.`,
    R_`$$P(\nu_\mu\to\nu_\tau)=\sin^22\theta\,\sin^2\frac{\Delta m^2L}{4E}$$`,
    R_`In unità pratiche: $\dfrac{1}{4\hbar c}\to1{,}267$ con $\Delta m^2$ in eV², $L$ in km, $E$ in GeV.`,
    R_`Primo massimo quando l'argomento è $\frac\pi2$: $$L=\frac{\pi}{2\cdot1{,}267}\,\frac E{\Delta m^2}=1{,}240\,\frac{E}{\Delta m^2}$$`],
    R_`Con $E=0{,}6$ GeV e $\Delta m^2=2{,}5\times10^{-3}$ vengono 298 km: la distanza fra Tokai e Super-Kamiokande è 295. Il conto con un'onda piana è una scorciatoia; quello corretto, a pacchetti d'onda, dà lo stesso risultato finché i pacchetti non si separano.`,
    [['E', 'Energia', -2.7, 1.3, .01, -.222, v => ener(10 ** v, 2)], ['m', 'Δm²', -5, -2, .01, -2.602, v => sciT(10 ** v, 1) + ' eV²'], ['L', 'Distanza', 0, 4, .01, 2.47, v => it(10 ** v, 0) + ' km']],
    s => { const E = 10 ** s.E, m = 10 ** s.m, L = 10 ** s.L; return [it(Math.sin(1.267 * m * L / E) ** 2 * 100, 1) + '%', `della massima trasformazione possibile. Il primo massimo è a ${sciT(1.24 * E / m, 1)} km.`]; }, 'neutrini']];

// ---------- esercizi: [chiave, testo, risposta, unità, passi, tappa]
const EX = [
  ['ann', 'Un elettrone e un positrone fermi si annichilano in due fotoni. Quanti keV ha ciascuno?', 511, 'keV', ['L\'energia totale è $2m_ec^2$.', 'Due fotoni, uno per parte: $m_ec^2$ a testa.'], 'urto'],
  ['uni', 'Che distanza corrisponde a 1 GeV? Usa $\\hbar c=0{,}197$ GeV·fm.', .197, 'fm', ['$\\lambda=\\hbar c/E$.'], 'unita'],
  ['fre', 'Due strade hanno frecce lunghe 3 e 4, ad angolo retto fra loro. Quanto è lunga la freccia totale?', 5, '', ['Si mettono una in coda all\'altra.', 'Pitagora: $\\sqrt{9+16}$.'], 'frecce'],
  ['ops', 'Due strade con frecce lunghe 3 e 4, opposte. Quanto vale il quadrato della freccia totale?', 1, '', ['$4-3=1$.', 'Le frecce opposte si sottraggono: è l\'interferenza.'], 'frecce'],
  ['kgo', 'Un\'onda con massa 3 e numero d\'onda 4 (stesse unità). Con quale frequenza oscilla?', 5, '', ['$\\omega^2=k^2+m^2$.', '$9+16=25$.'], 'kleingordon'],
  ['yuk', 'La forza fra protoni e neutroni arriva a circa 1,4 fm. Quanti MeV pesa il suo messaggero?', 141, 'MeV', ['$m=\\hbar c/R$.', '$197/1{,}4$.'], 'yukawa'],
  ['raw', 'La W pesa 80,4 GeV. Fin dove arriva la forza debole, in millesimi di fm?', 2.454, '×10⁻³ fm', ['$R=\\hbar c/M_W$.', '$0{,}1973/80{,}4$.'], 'yukawa'],
  ['cas', 'Due piastre metalliche passano da 1 µm a 0,5 µm di distanza. Per quanto si moltiplica la pressione di Casimir?', 16, 'volte', ['$P\\propto1/d^4$.', '$2^4$.'], 'vuoto'],
  ['gam', 'Nella rappresentazione usata nel corso, quanto fa $(\\gamma^0)^2$ meno $(\\gamma^1)^2$, in multipli dell\'identità?', 2, '', ['$\\{\\gamma^\\mu,\\gamma^\\nu\\}=2g^{\\mu\\nu}$.', '$(\\gamma^0)^2=1$, $(\\gamma^1)^2=-1$.'], 'radice'],
  ['cur', 'Un positrone da 63 MeV gira in un campo di 1,5 T. Quanti cm è il raggio? ($p[\\mathrm{GeV}]=0{,}3\\,B\\,R[\\mathrm m]$.)', 14, 'cm', ['$R=0{,}063/(0{,}3\\times1{,}5)$ m.'], 'anderson'],
  ['sch', 'Quanto vale $\\alpha/2\\pi$, il termine di Schwinger, in millesimi? ($\\alpha=1/137{,}036$.)', 1.1614, '×10⁻³', ['$1/(137{,}036\\times6{,}2832)$.'], 'anelli'],
  ['pau', 'Quanti elettroni stanno al massimo in uno strato con $n=3$?', 18, '', ['Per ogni $n$ ci sono $n^2$ stati spaziali.', 'Due di spin per ognuno: $2n^2$.'], 'statistica'],
  ['ver', 'Un processo ha un diagramma con 2 vertici e uno con 4. Quante volte la freccia del secondo è più corta, circa? (Ogni vertice in più vale $\\sqrt\\alpha$, trascura il resto.)', 137, 'volte', ['Due vertici in più: $\\sqrt\\alpha\\cdot\\sqrt\\alpha=\\alpha$.'], 'vertice'],
  ['ruth', 'In una diffusione per scambio di un fotone, l\'energia raddoppia e l\'angolo resta uguale. Per quanto si divide la sezione d\'urto?', 4, '', ['$\\sigma\\propto1/s$ a masse trascurabili.', '$s\\propto E^2$.'], 'scambio'],
  ['mum', 'Quanti nanobarn vale $\\sigma(e^+e^-\\to\\mu^+\\mu^-)$ a 10 GeV? ($\\sigma=86{,}8/s$.)', .868, 'nb', ['$s=100$ GeV².'], 'regole'],
  ['qca', 'Che carica ha una particella formata da u, d, s?', 0, '', ['$\\frac23-\\frac13-\\frac13$.'], 'zoo'],
  ['ome', 'Le masse del decupletto salgono di 1232, 1385, 1533. Seguendo il passo medio, dove cadrebbe la Ω⁻, in MeV?', 1683.5, 'MeV', ['Passo medio: $(1533-1232)/2=150{,}5$.', '$1533+150{,}5$. Fu trovata a 1672.'], 'zoo'],
  ['erre', 'Quanto vale R sopra la soglia del bottom, con tre colori e senza correzioni?', 3.667, '', ['$\\sum Q^2=\\frac49+\\frac19+\\frac19+\\frac49+\\frac19=\\frac{11}9$.', '$3\\times\\frac{11}9$.'], 'colore'],
  ['ott', 'Se i colori fossero 4, quanti gluoni ci sarebbero?', 15, '', ['$SU(N)$ ha $N^2-1$ generatori.', '$16-1$.'], 'gluoni'],
  ['cor', 'La corda fra due quark tira con 0,9 GeV per femtometro. Quanta energia costa allungarla da 0,5 a 1,2 fm?', .63, 'GeV', ['$E=\\sigma\\,\\Delta r=0{,}9\\times0{,}7$.'], 'corda'],
  ['mpr', 'Le masse di u, u, d (2,16; 2,16; 4,70 MeV) quale percentuale della massa del protone fanno, 938,27 MeV?', .961, '%', ['$9{,}02/938{,}27$.'], 'massap'],
  ['bje', 'In un urto profondo $Q^2=10$ GeV² e l\'elettrone perde 20 GeV contro un protone fermo ($m=0{,}938$ GeV). Quanto vale $x$?', .2665, '', ['$x=Q^2/(2m\\nu)$.', '$10/(2\\times0{,}938\\times20)$.'], 'partoni'],
  ['tau', 'Il tau pesa 16,82 volte il muone e ha 5 canali di decadimento invece di uno. Quante volte vive meno, in milioni?', 6.73, 'milioni', ['$\\Gamma\\propto n\\,m^5$.', '$5\\times16{,}82^5$.'], 'beta'],
  ['wei', 'Se $\\sin^2\\theta_W=0{,}223$, quanto vale il rapporto $M_W/M_Z$?', .8815, '', ['$M_W/M_Z=\\cos\\theta_W=\\sqrt{1-0{,}223}$.'], 'unione'],
  ['lam', 'Dal valore $m_h=125{,}1$ GeV e $v=246{,}2$ GeV, quanto vale $\\lambda$?', .1291, '', ['$m_h^2=2\\lambda v^2$.', '$125{,}1^2/(2\\times246{,}2^2)$.'], 'cappello'],
  ['yta', 'Quante volte l\'Higgs decade in τ più spesso che in μ? (1776,9 e 105,66 MeV; trascura il resto.)', 282.8, 'volte', ['$\\Gamma\\propto m_f^2$.', '$(1776{,}9/105{,}66)^2$.'], 'masse'],
  ['sig', 'Con 10 fb⁻¹ un segnale è a 3 deviazioni standard. Quanti fb⁻¹ servono per arrivare a 5?', 27.78, 'fb⁻¹', ['La significatività cresce come $\\sqrt L$.', '$10\\times(5/3)^2$.'], 'scoperta'],
  ['inv', 'Due fotoni da 80 e 60 GeV formano un angolo di 90°. Qual è la massa della coppia?', 97.98, 'GeV', ['$m^2=2E_1E_2(1-\\cos\\theta)$.', '$2\\times80\\times60=9600$.'], 'scoperta'],
  ['pla', 'A quale energia la gravità fra due particelle vale $10^{-10}$? Rispondi in multipli di $10^{14}$ GeV. ($M_P=1{,}22\\times10^{19}$ GeV.)', 1.22, '×10¹⁴ GeV', ['$(E/M_P)^2=10^{-10}$.', '$E=10^{-5}M_P$.'], 'aperto']];

const FORM = [
  ['Unità e cinematica', [['Conversioni', R_`\hbar c=0{,}1973\ \mathrm{GeV\,fm},\quad(\hbar c)^2=0{,}3894\ \mathrm{GeV^2\,mb}`], ['Guscio di massa', R_`p^2=E^2-|\vec p|^2=m^2`], ['Invarianti', R_`s=(p_1+p_2)^2,\;t=(p_1-p_3)^2,\;u=(p_1-p_4)^2,\quad s+t+u=\sum m_i^2`], ['Derivata e impulso', R_`p^\mu\to i\partial^\mu`]]],
  ['Campi liberi', [['Eulero e Lagrange', R_`\partial_\mu\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}=\frac{\partial\mathcal L}{\partial\phi}`], ['Klein e Gordon', R_`(\partial^2+m^2)\phi=0`], ['Commutatore', R_`[a_{\vec p},a^\dagger_{\vec q}]=(2\pi)^3\delta^3(\vec p-\vec q)`], ['Propagatore', R_`\frac{i}{p^2-m^2+i\epsilon}`], ['Yukawa', R_`V(r)=-\frac{g^2}{4\pi}\frac{e^{-mr}}r`]]],
  ['Dirac', [['Equazione', R_`(i\gamma^\mu\partial_\mu-m)\psi=0`], ['Algebra', R_`\{\gamma^\mu,\gamma^\nu\}=2g^{\mu\nu}`], ['Proiettori', R_`P_{L,R}=\tfrac12(1\mp\gamma^5)`], ['Completezza', R_`\sum_su\bar u=\not p+m,\quad\sum_sv\bar v=\not p-m`], ['Tracce', R_`\mathrm{tr}(\gamma^\mu\gamma^\nu)=4g^{\mu\nu}`], ['Quattro gamma', R_`\mathrm{tr}(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma)=4(g^{\mu\nu}g^{\rho\sigma}-g^{\mu\rho}g^{\nu\sigma}+g^{\mu\sigma}g^{\nu\rho})`]]],
  ['Elettrodinamica quantistica', [['Lagrangiana', R_`\mathcal L=\bar\psi(i\not\!D-m)\psi-\tfrac14F_{\mu\nu}F^{\mu\nu}`], ['Due corpi in due', R_`\frac{d\sigma}{d\Omega}=\frac{\overline{|\mathcal M|^2}}{64\pi^2s}\frac{|\vec p_f|}{|\vec p_i|}`], ['Decadimento in due', R_`\Gamma=\frac{|\vec p|}{8\pi M^2}\overline{|\mathcal M|^2}`], ['Coppie di muoni', R_`\sigma=\frac{4\pi\alpha^2}{3s}`], ['Schwinger', R_`\frac{g-2}2=\frac\alpha{2\pi}`], ['Carica che corre', R_`\alpha(Q)=\frac{\alpha}{1-\frac{2\alpha}{3\pi}\sum Q_f^2N_c\ln\frac Q{m_f}}`]]],
  ['Forza forte', [['Campo', R_`F^a_{\mu\nu}=\partial_\mu A^a_\nu-\partial_\nu A^a_\mu+g_sf^{abc}A^b_\mu A^c_\nu`], ['Corsa', R_`\alpha_s(Q)=\frac{12\pi}{(33-2n_f)\ln(Q^2/\Lambda^2)}`], ['Colore', R_`C_F=\tfrac43,\;C_A=3,\;T_R=\tfrac12`], ['Rapporto R', R_`R=3\sum_qQ_q^2\left(1+\frac{\alpha_s}\pi\right)`], ['Cornell', R_`V=-\frac43\frac{\alpha_s}r+\sigma r`], ['Partoni', R_`F_2=\sum_qe_q^2\,x\,(q+\bar q)`]]],
  ['Elettrodebole e Higgs', [['Carica', R_`Q=T_3+Y`], ['Miscela', R_`e=g\sin\theta_W=g'\cos\theta_W`], ['Fermi', R_`\frac{G_F}{\sqrt2}=\frac{g^2}{8M_W^2}=\frac1{2v^2}`], ['Masse', R_`M_W=\tfrac12gv,\;M_Z=\frac{M_W}{\cos\theta_W},\;m_f=\frac{y_fv}{\sqrt2}`], ['Higgs', R_`m_h^2=2\lambda v^2,\quad v=246{,}22\ \mathrm{GeV}`], ['Vita del muone', R_`\Gamma=\frac{G_F^2m_\mu^5}{192\pi^3}`]]],
  ['Oltre', [['Oscillazioni', R_`P=\sin^22\theta\,\sin^2\left(1{,}267\frac{\Delta m^2L}E\right)`], ['Altalena', R_`m_\nu\simeq\frac{m_D^2}M`], ['Unificazione', R_`\alpha_i^{-1}(\mu)=\alpha_i^{-1}(M_Z)-\frac{b_i}{2\pi}\ln\frac\mu{M_Z}`], ['Planck', R_`M_P=\sqrt{\frac{\hbar c}G}=1{,}22\times10^{19}\ \mathrm{GeV}`]]]];

const STORIA = [
  ['1897', 'L\'elettrone', 'J. J. Thomson misura il rapporto fra carica e massa nei raggi catodici: c\'è qualcosa di più piccolo dell\'atomo.', 'scale', 0],
  ['1927-28', 'Un\'equazione per l\'elettrone', 'Paul Dirac quantizza la luce, poi trova l\'equazione che unisce relatività e quantistica. Ne escono lo spin e un\'ombra: soluzioni a energia negativa.', 'radice', 1],
  ['1930', 'Un rimedio disperato', 'Wolfgang Pauli immagina il neutrino, in una lettera ai «cari signori e signore radioattivi».', 'beta', 0],
  ['1932', 'L\'antimateria', 'Carl Anderson fotografa un positrone in una camera a nebbia. Non cercava l\'equazione di Dirac: l\'ha trovata.', 'anderson', 1],
  ['1933-34', 'Fermi e la forza debole', 'La rivista Nature rifiuta l\'articolo perché «troppo lontano dalla realtà». Esce in Italia e in Germania.', 'beta', 0],
  ['1935', 'La forza dei nuclei', 'Hideki Yukawa predice una particella di massa intermedia. Il pione arriva nel 1947, con Lattes, Occhialini e Powell.', 'yukawa', 0],
  ['1947-49', 'Gli infiniti domati', 'Lamb misura uno spostamento minuscolo nell\'idrogeno. Schwinger, Tomonaga e Feynman, ognuno a modo suo, lo calcolano. Dyson mostra che dicono la stessa cosa.', 'infiniti', 1],
  ['1954', 'Yang e Mills', 'Una teoria di gauge con frecce che non commutano. Pauli obietta: le vostre particelle non hanno massa. Aveva ragione, per vent\'anni.', 'gluoni', 0],
  ['1956-57', 'Lo specchio si rompe', 'Lee e Yang lo sospettano, Chien-Shiung Wu lo misura: la forza debole distingue destra e sinistra.', 'specchio', 1],
  ['1956', 'Il neutrino si fa vedere', 'Reines e Cowan lo rivelano accanto a un reattore. Pauli risponde con un telegramma.', 'beta', 0],
  ['1963', 'Un angolo', 'Nicola Cabibbo spiega con un solo numero i decadimenti dei quark strani, prima che si parli di quark.', 'sapori', 0],
  ['1964', 'Un anno pieno', 'Gell-Mann e Zweig propongono i quark. Si trova la Ω⁻. Cronin e Fitch vedono la violazione di CP. Brout, Englert, Higgs, Guralnik, Hagen e Kibble trovano come dare massa ai portatori.', 'zoo', 1],
  ['1967-71', 'Una teoria per due forze', 'Weinberg e Salam mettono insieme luce, debole e Higgs. Quasi nessuno li cita, finché Gerard \'t Hooft dimostra che la teoria è rinormalizzabile.', 'unione', 0],
  ['1968', 'Dentro il protone', 'A Stanford gli elettroni rimbalzano su granelli duri: i quark sono veri.', 'partoni', 0],
  ['1973', 'La libertà asintotica', 'Gross, Wilczek e Politzer trovano che la forza forte svanisce da vicino. Nello stesso anno Gargamelle vede le correnti neutre.', 'liberta', 1],
  ['1974', 'La rivoluzione di novembre', 'Due gruppi annunciano insieme la stessa particella, la J/ψ. È fatta di charm, il quark che Glashow, Iliopoulos e Maiani avevano previsto.', 'sapori', 0],
  ['1979', 'Tre getti', 'Ad Amburgo si vede il gluone.', 'getti', 0],
  ['1983', 'W e Z', 'Al CERN, nell\'esperimento guidato da Carlo Rubbia con i fasci di antiprotoni di Simon van der Meer.', 'unione', 0],
  ['1995', 'Il top', 'Al Fermilab, vicino a dove le correzioni quantistiche avevano detto di cercare.', 'sapori', 0],
  ['1998-2001', 'I neutrini hanno massa', 'Super-Kamiokande e SNO: cambiano identità in volo.', 'neutrini', 1],
  ['2012', 'Il bosone di Higgs', 'ATLAS e CMS, il 4 luglio. Quarantotto anni dopo.', 'scoperta', 1],
  ['2021-2026', 'Il giallo del muone', 'Il Fermilab misura g−2 con nove cifre. Sembra in disaccordo con la teoria; nuovi calcoli su reticolo riducono la differenza fin quasi a niente.', 'anelli', 0],
  ['2025-2026', 'Oggi', 'LHCb vede la violazione di CP nei barioni. JUNO misura le oscillazioni con una precisione mai raggiunta. LHC si ferma per diventare dieci volte più luminoso.', 'triangolo', 1]];

const LIBRI = [
  ['Per cominciare', [
    ['Richard Feynman', 'QED. La strana teoria della luce e della materia', 'Quattro lezioni, solo frecce, nessuna formula. È da qui che viene il linguaggio di questo corso. Adelphi.'],
    ['Frank Close', 'Antimateria', 'La storia vera, senza fantascienza. Einaudi.'],
    ['Leonard Susskind, Art Friedman', 'Meccanica quantistica. Il minimo indispensabile per fare della (buona) fisica', 'Il passo prima di questo corso, con le formule. Raffaello Cortina.']]],
  ['Il corso vero', [
    ['David Griffiths', 'Introduction to Elementary Particles', 'Il primo manuale da leggere: regole di Feynman e conti fatti passo per passo. In inglese, Wiley.'],
    ['Mark Thomson', 'Modern Particle Physics', 'Teoria ed esperimenti insieme, molto chiaro. In inglese, Cambridge.'],
    ['Francis Halzen, Alan Martin', 'Quarks and Leptons', 'Del 1984 e ancora ottimo per QCD e partoni. In inglese, Wiley.']]],
  ['La teoria dei campi', [
    ['Tom Lancaster, Stephen Blundell', 'Quantum Field Theory for the Gifted Amateur', 'Cinquanta capitoli brevi, pensati per chi studia da solo. In inglese, Oxford.'],
    ['Michael Peskin, Daniel Schroeder', 'An Introduction to Quantum Field Theory', 'Il riferimento. Stessa segnatura di questo corso. In inglese.'],
    ['Matthew Schwartz', 'Quantum Field Theory and the Standard Model', 'Moderno, con molta fisica. In inglese, Cambridge.'],
    ['Anthony Zee', 'Quantum Field Theory in a Nutshell', 'Le idee prima dei conti. In inglese, Princeton.'],
    ['Steven Weinberg', 'The Quantum Theory of Fields', 'Tre volumi, dai principi primi. In inglese, Cambridge.']]],
  ['Da consultare', [
    ['Particle Data Group', 'Review of Particle Physics', 'Tutti i valori misurati, aggiornati ogni anno. Gratuito su pdg.lbl.gov: da lì vengono quasi tutti i numeri di questo corso.']]]];

const tappa = id => { const l = LEZ.find(x => x.id === id); return `<a href="#${id}">${l ? l.t : 'Soluzioni svolte'}</a>`; };
const apre = (h, p) => `<div class="band"><div class="in"><h1>${h}</h1><p>${p}</p>`;
$('parole').insertAdjacentHTML('beforebegin',
  `<section id="soluzioni" hidden>${apre('Soluzioni svolte', 'Sette problemi veri, dalla prima riga al risultato. A destra di ognuno c\'è un calcolatore: cambia i numeri e guarda che cosa succede.')}</div></div>${SOL.map((s, i) => `<div class="band sol"><div class="in"><h2>${s[0]}</h2><div><p>${s[1]}</p><ol>${s[2].map(p => `<li>${p}</li>`).join('')}</ol><p>${s[3]}</p><p>Tappa collegata: ${tappa(s[6])}.</p></div><aside data-s="${i}">${s[4].map(v => `<label for="s${i}${v[0]}">${v[1]}: <span class="v"></span></label><input type="range" id="s${i}${v[0]}" data-k="${v[0]}" min="${v[2]}" max="${v[3]}" step="${v[4]}" value="${v[5]}">`).join('')}<output aria-live="polite"></output><p class="n"></p></aside></div></div>`).join('')}</section>`
  + `<section id="esercizi" hidden>${apre('Esercizi', 'Dal più facile al più difficile. Scrivi solo il numero, con la virgola o con il punto: va bene un\'approssimazione entro il 2%. Se ti blocchi, scopri un passo alla volta.')}<p id="punti" aria-live="polite"></p><div id="prog"><i></i></div><div id="exs">${EX.map(e => `<div class="ex" data-e="${e[0]}"><div><p>${e[1]}</p><ol class="passi" hidden>${e[4].map(x => `<li hidden>${x}</li>`).join('')}</ol><div class="seg"><button type="button" class="pss">Mostra un passo</button></div><p>Ripassa: ${tappa(e[5])}</p></div><div><form><input type="text" autocomplete="off" aria-label="La tua risposta" placeholder="${e[3] ? 'in ' + e[3] : 'un numero'}"><button>Controlla</button></form><p class="r" aria-live="polite"></p></div></div>`).join('')}</div></div></div></section>`
  + `<section id="formule" hidden>${apre('Tutto in una pagina', 'Le formule del corso, una accanto all\'altra. Unità con ℏ = c = 1 e segnatura (+,−,−,−), come nei libri di particelle: il corso di relatività usa quella opposta.')}${FORM.map(([n, f]) => `<h2>${n}</h2><div class="reg">${f.map(([a, b]) => `<div><b>${a}</b>$$${b}$$</div>`).join('')}</div>`).join('')}</div></div></section>`
  + `<section id="storia" hidden>${apre('Un po\' di storia', 'Dall\'elettrone al bosone di Higgs in centoquindici anni. Ecco chi ci è riuscito, chi ha sbagliato e chi non è stato premiato.')}${STORIA.map(([a, t, x, l, gr]) => `<div class="anno${gr ? ' g' : ''}"><b>${a}</b><div><h3>${t}</h3><p>${x}</p><p>${tappa(l)}</p></div></div>`).join('')}</div></div></section>`);
$('parole').insertAdjacentHTML('afterend', `<section id="libri" hidden>${apre('I libri', 'Dove andare dopo, dal più semplice al più impegnativo.')}<div class="lib">${LIBRI.map(([n, l]) => `<h3>${n}</h3>${l.map(([a, t, d]) => `<div><b>${t}</b><span>${a}</span><small>${d}</small></div>`).join('')}`).join('')}</div></div></div></section>`);

// calcolatori delle soluzioni
tutti('#soluzioni aside').forEach(a => { const S = SOL[a.dataset.s], conto = () => { const s = {}; S[4].forEach((v, i) => { const e = a.querySelectorAll('input')[i]; s[v[0]] = +e.value; a.querySelectorAll('.v')[i].textContent = v[6](+e.value); }); const [n, t] = S[5](s); a.querySelector('output').textContent = n; a.querySelector('.n').textContent = t; }; a.oninput = conto; conto(); });

// esercizi: quelli risolti restano segnati
let fatti = {}; try { fatti = JSON.parse(localStorage.getItem('par-esercizi')) || {}; } catch (e) { /* senza memoria */ }
const punti = () => { const n = EX.filter(e => fatti[e[0]]).length; $('punti').textContent = `${n} su ${EX.length} risolti`; $('prog').firstElementChild.style.width = n / EX.length * 100 + '%'; };
tutti('#exs .ex').forEach(d => {
  const e = EX.find(x => x[0] === d.dataset.e), r = d.querySelector('.r'), passi = d.querySelector('.passi'), b = d.querySelector('.pss'); if (fatti[e[0]]) r.textContent = 'Già risolto.';
  b.onclick = () => { passi.hidden = false; const n = passi.querySelector('li[hidden]'); if (n) n.hidden = false; if (!passi.querySelector('li[hidden]')) b.hidden = true; };
  d.querySelector('form').onsubmit = ev => { ev.preventDefault(); const t = d.querySelector('input').value.trim().replace(/\s/g, '').replace('−', '-').replace(',', '.'), v = parseFloat(t); if (!t || !isFinite(v)) { r.textContent = 'Scrivi un numero.'; return; } const ok = Math.abs(v - e[2]) <= Math.abs(e[2]) * .02 + 1e-9; r.textContent = ok ? 'Giusto.' : vic(Math.abs(v / e[2]), 10, .3) || vic(Math.abs(v / e[2]), .1, .003) ? 'Le cifre ci sono, controlla la virgola.' : 'Non ancora. Prova a scoprire un passo.'; if (ok) { fatti[e[0]] = 1; try { localStorage.setItem('par-esercizi', JSON.stringify(fatti)); } catch (x) { /* senza memoria */ } punti(); } };
});
punti();
}
