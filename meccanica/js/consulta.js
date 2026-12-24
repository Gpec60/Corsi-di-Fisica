// Per esercitarsi e consultare: soluzioni svolte con calcolatore, esercizi, formulario, storia, libri
'use strict';
{
const rad = PI / 180, g0 = 9.8;
// ---------- soluzioni: [titolo, prologo, passi, commento, cursori [chiave, nome, min, max, passo, valore, formato], funzione -> [numero, frase], tappa]
const SOL = [
  ['Due pesi e una carrucola', 'Due masse appese ai capi di un filo che passa su una carrucola leggera. Con quale accelerazione si muovono?', [
    'Il filo ha lunghezza fissa: se una massa scende di $x$, l\'altra sale di $x$. Un solo grado di libertà.',
    'Le due velocità sono uguali: $T=\\tfrac12(m_1+m_2)\\dot x^2$.',
    'La prima perde quota e la seconda la guadagna: $V=-m_1gx+m_2gx$.',
    'Quindi $L=\\tfrac12(m_1+m_2)\\dot x^2+(m_1-m_2)gx$.',
    'La ricetta: $(m_1+m_2)\\ddot x=(m_1-m_2)g$, cioè $$\\ddot x=\\frac{m_1-m_2}{m_1+m_2}\\,g$$'],
    'La tensione del filo non è mai comparsa. Se serve, si ricava dopo: $m_1g-m_1\\ddot x=\\dfrac{2m_1m_2}{m_1+m_2}\\,g$. La massa che <b>pesa</b> è la differenza, la massa che <b>resiste</b> è la somma.',
    [['a', 'Prima massa', .5, 5, .1, 3, v => it(v, 1) + ' kg'], ['b', 'Seconda massa', .5, 5, .1, 2, v => it(v, 1) + ' kg']],
    s => [it((s.a - s.b) / (s.a + s.b) * g0, 2) + ' m/s²', `Il filo è teso con ${it(2 * s.a * s.b / (s.a + s.b) * g0, 1)} newton.`], 'vincoli'],
  ['Rotolare o scivolare?', 'Una palla, un disco e un anello scendono da un piano inclinato rotolando senza strisciare. Chi arriva primo?', [
    'Senza strisciare, la strada percorsa e l\'angolo di rotazione sono legati: $x=R\\varphi$. Un solo grado di libertà.',
    'C\'è energia nello spostamento e nella rotazione: $T=\\tfrac12m\\dot x^2+\\tfrac12I\\dot\\varphi^2=\\tfrac12\\left(m+\\frac I{R^2}\\right)\\dot x^2$.',
    'Scriviamo $I=k\\,mR^2$. Per un anello $k=1$, per un disco $\\tfrac12$, per una palla piena $\\tfrac25$.',
    '$L=\\tfrac12(1+k)m\\dot x^2+mgx\\sin\\alpha$, e quindi $$\\ddot x=\\frac{g\\sin\\alpha}{1+k}$$'],
    'Massa e raggio non contano. Conta solo quanto la massa sta lontana dal centro: prima la palla, poi il disco, ultimo l\'anello.',
    [['k', 'k (0,4 palla, 0,5 disco, 1 anello)', 0, 1, .05, .4, v => it(v, 2)], ['a', 'Pendenza', 2, 60, 1, 20, v => it(v, 0) + '°']],
    s => [it(g0 * Math.sin(s.a * rad) / (1 + s.k), 2) + ' m/s²', `Scivolando senza attrito sarebbe ${it(g0 * Math.sin(s.a * rad), 2)} m/s². Per rotolare 2 metri servono ${it(Math.sqrt(4 * (1 + s.k) / g0 / Math.sin(s.a * rad)), 2)} secondi.`], 'inerzia'],
  ['La perla sull\'anello che gira', 'Una perla scorre su un anello verticale di raggio $R$, che ruota attorno al diametro verticale con velocità angolare fissa $\\omega$. Dove si ferma?', [
    'L\'angolo $\\theta$ dal punto più basso è l\'unica coordinata: la rotazione è imposta.',
    'Velocità lungo l\'anello $R\\dot\\theta$, velocità di trascinamento $\\omega R\\sin\\theta$, ad angolo retto fra loro.',
    '$$L=\\tfrac12mR^2\\left(\\dot\\theta^2+\\omega^2\\sin^2\\theta\\right)+mgR\\cos\\theta$$',
    'Raccogliendo i termini senza $\\dot\\theta$ si legge un potenziale efficace: $V_{\\rm eff}=-mgR\\cos\\theta-\\tfrac12mR^2\\omega^2\\sin^2\\theta$.',
    'La sua pendenza si annulla se $\\sin\\theta\\,(g-\\omega^2R\\cos\\theta)=0$: in basso, in alto, oppure per $$\\cos\\theta_0=\\frac g{\\omega^2R}$$',
    'Quest\'ultimo equilibrio esiste solo se $\\omega^2\\gt g/R$. In quel caso il fondo diventa instabile.'],
    'Sotto la soglia la perla sta in fondo. Sopra, il fondo da valle diventa cima e la perla deve <b>scegliere</b>: a destra o a sinistra. Il problema è simmetrico, la soluzione no. È una rottura spontanea di simmetria, la stessa idea del meccanismo di Higgs. Qui $H=T_\\theta+V_{\\rm eff}$ si conserva ma <b>non</b> è l\'energia: il motore che fa girare l\'anello ne dà e ne prende.',
    [['w', 'Velocità di rotazione', 1, 20, .1, 9, v => it(v, 1) + ' rad/s'], ['R', 'Raggio', .05, .5, .01, .2, v => it(v * 100, 0) + ' cm']],
    s => { const q = g0 / s.w / s.w / s.R; return [it(q < 1 ? Math.acos(q) / rad : 0, 1) + '°', `La soglia è ${it(Math.sqrt(g0 / s.R), 2)} rad/s. ${q < 1 ? 'Sei sopra: due posizioni possibili, a destra e a sinistra.' : 'Sei sotto: la perla resta in fondo.'}`]; }, 'ricetta'],
  ['Il pendolo sul carrello', 'Un pendolo è appeso a un carrello che scorre senza attrito. Oscilla più in fretta o più piano di uno appeso al muro?', [
    'Due gradi di libertà: $x$ del carrello (massa $M$) e l\'angolo $\\theta$ del pendolo (massa $m$, lunghezza $\\ell$).',
    'La pallina ha velocità $(\\dot x+\\ell\\dot\\theta\\cos\\theta,\\;\\ell\\dot\\theta\\sin\\theta)$.',
    '$$L=\\tfrac12(M+m)\\dot x^2+m\\ell\\,\\dot x\\dot\\theta\\cos\\theta+\\tfrac12m\\ell^2\\dot\\theta^2+mg\\ell\\cos\\theta$$',
    '$x$ non compare: è ciclica. Si conserva $p_x=(M+m)\\dot x+m\\ell\\dot\\theta\\cos\\theta$. Partendo da fermo, $p_x=0$.',
    'Per angoli piccoli $\\dot x=-\\dfrac{m\\ell}{M+m}\\dot\\theta$. Sostituendo nell\'equazione di $\\theta$: $\\ddot x+\\ell\\ddot\\theta+g\\theta=0$.',
    '$$\\omega^2=\\frac g\\ell\\left(1+\\frac mM\\right)$$'],
    'Il carrello va incontro al pendolo e lo fa oscillare più in fretta. Se il carrello è pesantissimo si ritrova il pendolo di sempre.',
    [['m', 'Massa del pendolo', .1, 5, .1, 1, v => it(v, 1) + ' kg'], ['M', 'Massa del carrello', .2, 20, .1, 2, v => it(v, 1) + ' kg'], ['l', 'Lunghezza', .1, 3, .05, 1, v => it(v, 2) + ' m']],
    s => [it(2 * PI / Math.sqrt(g0 / s.l * (1 + s.m / s.M)), 2) + ' s', `È il periodo. Appeso al muro sarebbe ${it(2 * PI * Math.sqrt(s.l / g0), 2)} s.`], 'cicliche'],
  ['Il pendolo che sta in piedi', 'Un pendolo rovesciato cade. Ma se il perno vibra in su e in giù abbastanza in fretta, resta dritto. Quanto in fretta?', [
    'Il perno sta all\'altezza $a\\cos\\nu t$. L\'angolo $\\theta$ si misura dalla verticale in alto.',
    'Togliendo da $L$ le derivate totali, che non contano, la vibrazione equivale a una gravità variabile: $\\ddot\\theta=\\dfrac{g-a\\nu^2\\cos\\nu t}{\\ell}\\sin\\theta$.',
    'Si separano due moti: uno lento $\\Theta(t)$ e un tremolio piccolo e rapido $\\xi$. Per il tremolio $\\ddot\\xi\\approx-\\dfrac{a\\nu^2}\\ell\\cos\\nu t\\,\\sin\\Theta$, quindi $\\xi=\\dfrac a\\ell\\cos\\nu t\\,\\sin\\Theta$.',
    'Si sostituisce e si fa la media su una vibrazione, con $\\overline{\\cos^2}=\\tfrac12$. Il moto lento sente il potenziale $$V_{\\rm eff}=mg\\ell\\cos\\Theta+\\tfrac14ma^2\\nu^2\\sin^2\\Theta$$',
    'Vicino a $\\Theta=0$ il coefficiente di $\\Theta^2$ è $-\\tfrac12mg\\ell+\\tfrac14ma^2\\nu^2$. È una valle se $$a^2\\nu^2\\gt2g\\ell$$'],
    'È il pendolo di Kapica, 1951. Vibrare crea una valle dove c\'era una cima. Vale se $a\\ll\\ell$ e la vibrazione è molto più rapida dell\'oscillazione. Lo stesso principio tiene fermi gli ioni nelle trappole di Paul.',
    [['l', 'Lunghezza', .05, 1, .01, .2, v => it(v * 100, 0) + ' cm'], ['a', 'Ampiezza della vibrazione', .2, 5, .1, 1, v => it(v, 1) + ' cm']],
    s => [it(Math.sqrt(2 * g0 * s.l) / (s.a / 100) / 2 / PI, 0) + ' Hz', 'È il numero minimo di vibrazioni al secondo.' + (s.a / 100 > s.l / 5 ? ' Attenzione: con un\'ampiezza così grande rispetto alla lunghezza la formula è solo indicativa.' : '')], 'piccole'],
  ['Quali orbite si chiudono?', 'Una forza attrattiva va come $r^n$. Un\'orbita quasi circolare torna su sé stessa?', [
    'Con il momento angolare $\\ell$ fisso, il moto radiale ha $V_{\\rm eff}=V(r)+\\dfrac{\\ell^2}{2mr^2}$, con $V\'=kr^n$.',
    'Orbita circolare in $r_0$: $V_{\\rm eff}\'(r_0)=0$, cioè $kr_0^n=\\dfrac{\\ell^2}{mr_0^3}$.',
    'Piccole oscillazioni attorno a $r_0$: $V_{\\rm eff}\'\'=nkr_0^{n-1}+\\dfrac{3\\ell^2}{mr_0^4}=(n+3)\\dfrac{\\ell^2}{mr_0^4}$.',
    'Quindi $\\omega_r=\\sqrt{n+3}\\;\\dfrac{\\ell}{mr_0^2}$, mentre il giro ha velocità angolare $\\omega_\\varphi=\\dfrac\\ell{mr_0^2}$.',
    'Fra un punto di massima vicinanza e il successivo l\'angolo percorso è $$\\Delta\\varphi=\\frac{2\\pi}{\\sqrt{n+3}}$$'],
    'Per $n=-2$, la gravità, è un giro esatto: l\'orbita si chiude. Per $n=1$, la molla, mezzo giro: si chiude anche lei. Il teorema di Bertrand (1873) dice che sono le <b>uniche</b> due forze per cui ogni orbita limitata si chiude. Se $n\\le-3$ le orbite circolari sono instabili. La relatività generale aggiunge alla gravità un pezzetto più ripido: da lì viene la rotazione dell\'orbita di Mercurio.',
    [['n', 'Esponente n della forza', -2.9, 3, .1, -2, v => it(v, 1)]],
    s => [it(360 / Math.sqrt(s.n + 3), 1) + '°', vic(s.n, -2) ? 'Un giro esatto: l\'orbita si chiude.' : vic(s.n, 1) ? 'Mezzo giro esatto: si chiude.' : 'L\'orbita quasi circolare è una rosetta. Si chiude solo se l\'angolo è una frazione semplice di 360°.'], 'keplero']];

// ---------- esercizi: [chiave, testo, risposta, unità, passi, tappa]
const EX = [
  ['der', 'Una palla ha posizione $x=3t^2$ metri. Che velocità ha dopo 2 secondi?', 12, 'm/s', ['La velocità è la derivata di $3t^2$.', '$v=6t$', 'Con $t=2$: 12 m/s.'], 'derivata'],
  ['int', 'Un\'auto accelera: $v=2t$ m/s. Quanta strada fa nei primi 5 secondi?', 25, 'm', ['La strada è l\'area sotto il grafico della velocità.', 'È un triangolo: base 5, altezza 10.', '$\\tfrac12\\cdot5\\cdot10=25$ m.'], 'integrale'],
  ['ene', 'Una pallina scende da ferma lungo uno scivolo liscio alto 5 m. Che velocità ha in fondo? ($g=9{,}8$)', Math.sqrt(98), 'm/s', ['Si conserva l\'energia: $mgh=\\tfrac12mv^2$.', 'La massa si semplifica: $v=\\sqrt{2gh}$.', '$\\sqrt{98}=9{,}9$ m/s, qualunque sia la forma dello scivolo.'], 'energia'],
  ['gra', 'Due punti nello spazio sono uniti da un\'asta rigida. Quanti gradi di libertà hanno insieme?', 5, '', ['Due punti liberi nello spazio: 6 numeri.', 'L\'asta fissa la distanza: un vincolo.', '$6-1=5$: tre per dove sta il centro, due per la direzione.'], 'libere'],
  ['fer', 'Un raggio esce dal vetro ($n=1{,}5$) verso l\'aria, con un angolo di 30° dalla perpendicolare. Con quale angolo prosegue, in gradi?', Math.asin(.75) / rad, '°', ['Legge di Snell: $n_1\\sin\\theta_1=n_2\\sin\\theta_2$.', '$1{,}5\\cdot0{,}5=0{,}75=\\sin\\theta_2$', '$\\theta_2=48{,}6°$.'], 'fermat'],
  ['az1', 'Particella libera, $m=2$ kg, da 0 a 10 metri in 10 secondi a velocità costante. Quanto vale l\'azione?', 10, 'J·s', ['$v=1$ m/s, sempre.', '$L=\\tfrac12\\cdot2\\cdot1^2=1$ joule.', 'Per 10 secondi: 10 J·s.'], 'segno-massa'],
  ['az2', 'Stessa particella, stessi estremi. Va avanti a 3 m/s per 5 secondi, poi indietro a 1 m/s per 5 secondi. Quanto vale l\'azione?', 50, 'J·s', ['Arriva dove deve: $15-5=10$ m.', 'Primo tratto: $\\tfrac12\\cdot2\\cdot9\\cdot5=45$. Secondo: $\\tfrac12\\cdot2\\cdot1\\cdot5=5$.', 'Totale 50: molto più di 10. Con $m=-2$ sarebbe $-50$, molto <b>meno</b> di $-10$: ecco perché il minimo sparisce.'], 'segno-massa'],
  ['pen', 'Un pendolo lungo 1 metro fa oscillazioni piccole. Quanto dura un\'oscillazione completa? ($g=9{,}8$)', 2 * PI / Math.sqrt(9.8), 's', ['Per angoli piccoli $\\ddot\\theta=-\\frac g\\ell\\theta$.', '$\\omega=\\sqrt{9{,}8}=3{,}13$ al secondo.', '$2\\pi/\\omega=2{,}01$ s.'], 'ricetta'],
  ['per', 'La perla sull\'anello che gira, $R=20$ cm. Sopra quale velocità angolare lascia il fondo?', 7, 'rad/s', ['Il fondo diventa instabile quando $\\omega^2\\gt g/R$.', '$9{,}8/0{,}2=49$', '$\\omega=7$ rad/s, poco più di un giro al secondo.'], 'soluzioni'],
  ['gam', 'Una particella va a $0{,}8c$. Quante volte la sua energia supera quella che ha da ferma?', 5 / 3, '', ['$E=\\gamma mc^2$.', '$\\gamma=1/\\sqrt{1-0{,}64}=1/0{,}6$', '1,67 volte.'], 'relativistica'],
  ['kep', 'Un asteroide gira attorno al Sole a una distanza media quattro volte quella della Terra. Quanti anni dura un suo giro?', 8, 'anni', ['Terza legge di Keplero: $T^2$ è proporzionale ad $a^3$.', '$T^2=4^3=64$', '$T=8$ anni.'], 'keplero'],
  ['are', 'Una cometa passa vicino al Sole a 60 km/s, a distanza 1. Nel punto più lontano la distanza è 30. Che velocità ha lì?', 2, 'km/s', ['Nei due punti estremi la velocità è perpendicolare al raggio.', 'Si conserva il momento angolare: $r_1v_1=r_2v_2$.', '$60/30=2$ km/s.'], 'keplero'],
  ['bat', 'Due pendoli accoppiati hanno modi normali con $\\omega_1=2{,}0$ e $\\omega_2=2{,}2$ rad/s. Dopo quanti secondi il movimento, passato tutto al secondo, è tornato al primo?', 2 * PI / .2, 's', ['Il moto è la somma dei due modi, che vanno pian piano fuori passo.', 'Tornano d\'accordo quando la differenza di fase è $2\\pi$.', '$2\\pi/0{,}2=31{,}4$ s.'], 'modi'],
  ['ham', '$m=2$ kg, $p=4$ kg·m/s, $V=3$ J. Quanto vale $H$?', 7, 'J', ['$H=\\dfrac{p^2}{2m}+V$', '$16/4=4$', '$4+3=7$ J.'], 'legendre'],
  ['fas', 'Un oscillatore ha energia 10 J e $\\omega=2$ rad/s. Quanto vale l\'area racchiusa dalla sua curva nello spazio delle fasi?', 10 * PI, 'J·s', ['La curva è un\'ellisse di semiassi $\\sqrt{2mE}$ e $\\sqrt{2E/m\\omega^2}$.', 'Area $=\\pi\\cdot\\dfrac{2E}\\omega$: la massa sparisce.', '$2\\pi\\cdot10/2=31{,}4$ J·s. In meccanica quantistica quest\'area è $h$ per un numero semintero.'], 'fasi'],
  ['poi', 'Quanto vale la parentesi di Poisson $\\{x^2,p\\}$ nel punto $x=3$?', 6, '', ['$\\{f,g\\}=\\partial_xf\\,\\partial_pg-\\partial_pf\\,\\partial_xg$', '$=2x\\cdot1-0$', 'In $x=3$: 6.'], 'poisson'],
  ['ine', 'Un\'asta sottile di 2 kg, lunga 3 m, gira attorno a un estremo. Quanto vale il suo momento d\'inerzia?', 6, 'kg·m²', ['Attorno al centro: $\\tfrac1{12}M\\ell^2=1{,}5$.', 'L\'estremo dista $\\ell/2$: si aggiunge $M(\\ell/2)^2=4{,}5$.', 'Totale $\\tfrac13M\\ell^2=6$ kg·m².'], 'inerzia'],
  ['tro', 'Una trottola di 100 g ha il baricentro a 5 cm dalla punta e momento angolare 0,007 kg·m²/s. Con quale velocità angolare precede?', .1 * 9.8 * .05 / .007, 'rad/s', ['$\\Omega\\approx Mg\\ell/\\ell_3$', '$0{,}1\\cdot9{,}8\\cdot0{,}05=0{,}049$', '$0{,}049/0{,}007=7$ rad/s.'], 'trottola'],
  ['cam', 'Campo elettrico di 300 V/m perpendicolare a un campo magnetico di 0,1 T. Con quale velocità media deriva una carica?', 3000, 'm/s', ['La deriva è $E/B$, uguale per ogni carica.', '$300/0{,}1$', '3000 m/s, ad angolo retto con entrambi i campi.'], 'magnetismo'],
  ['cao', 'In un sistema caotico gli errori crescono come $e^{\\lambda t}$ con $\\lambda=1$ al secondo. Misuri la partenza mille volte meglio. Quanti secondi di previsione guadagni?', Math.log(1000), 's', ['Serve il tempo in cui l\'errore cresce di un fattore 1000.', '$e^t=1000$, cioè $t=\\ln1000$.', '6,9 secondi. Un milione di volte meglio: solo 13,8.'], 'doppio']];

const FORM = [
  ['Lagrange', [['L\'azione', 'S[q]=\\int_{t_1}^{t_2}L(q,\\dot q,t)\\,dt'], ['La lagrangiana', 'L=T-V'], ['Eulero-Lagrange', '\\frac d{dt}\\frac{\\partial L}{\\partial\\dot q_i}-\\frac{\\partial L}{\\partial q_i}=0'], ['Stessa fisica', 'L\\to L+\\frac{d}{dt}f(q,t)'], ['Se x non compare in F (Beltrami)', 'y\'\\frac{\\partial F}{\\partial y\'}-F=\\text{costante}'], ['Vincoli con moltiplicatore', '\\frac d{dt}\\frac{\\partial L}{\\partial\\dot q_i}-\\frac{\\partial L}{\\partial q_i}=\\lambda\\frac{\\partial\\phi}{\\partial q_i}']]],
  ['La massa', [['Particella libera', 'L=\\tfrac12mv^2'], ['Particella libera relativistica', 'L=-mc^2\\sqrt{1-v^2/c^2}'], ['Energia e impulso', 'E^2=(pc)^2+(mc^2)^2'], ['Azione minima solo se', 'm\\gt0']]],
  ['Simmetrie', [['Momento coniugato', 'p_i=\\frac{\\partial L}{\\partial\\dot q_i}'], ['Noether', '\\delta q_i=\\varepsilon K_i\\;\\Rightarrow\\;\\sum_ip_iK_i=\\text{costante}'], ['Energia', 'E=\\sum_i\\dot q_ip_i-L'], ['Moto centrale', 'V_{\\rm eff}=V(r)+\\frac{\\ell^2}{2mr^2}'], ['Keplero', 'T^2=\\frac{4\\pi^2}{GM}\\,a^3'], ['Laplace-Runge-Lenz', '\\vec A=\\vec p\\times\\vec\\ell-GMm^2\\,\\hat r']]],
  ['Oscillare', [['Vicino a un minimo', '\\omega^2=\\frac{V\'\'(q_0)}m'], ['Modi normali', '\\det(K-\\omega^2M)=0'], ['Un campo', '\\partial_\\mu\\frac{\\partial\\mathcal L}{\\partial(\\partial_\\mu\\phi)}-\\frac{\\partial\\mathcal L}{\\partial\\phi}=0']]],
  ['Hamilton', [['Hamiltoniana', 'H(q,p)=\\sum_ip_i\\dot q_i-L'], ['Equazioni', '\\dot q_i=\\frac{\\partial H}{\\partial p_i},\\quad\\dot p_i=-\\frac{\\partial H}{\\partial q_i}'], ['Parentesi di Poisson', '\\{f,g\\}=\\sum_i\\left(\\frac{\\partial f}{\\partial q_i}\\frac{\\partial g}{\\partial p_i}-\\frac{\\partial f}{\\partial p_i}\\frac{\\partial g}{\\partial q_i}\\right)'], ['Evoluzione', '\\dot f=\\{f,H\\}+\\frac{\\partial f}{\\partial t}'], ['Trasformazioni canoniche', '\\{Q_i,P_j\\}=\\delta_{ij},\\;\\{Q_i,Q_j\\}=\\{P_i,P_j\\}=0'], ['Hamilton-Jacobi', 'H\\!\\left(q,\\frac{\\partial S}{\\partial q},t\\right)+\\frac{\\partial S}{\\partial t}=0']]],
  ['Corpi rigidi', [['Tensore d\'inerzia', 'I_{ij}=\\sum_am_a(r_a^2\\delta_{ij}-x_{a,i}x_{a,j})'], ['Energia e momento', 'T=\\tfrac12\\vec\\omega\\cdot I\\vec\\omega,\\quad\\vec\\ell=I\\vec\\omega'], ['Eulero', 'I_1\\dot\\omega_1=(I_2-I_3)\\,\\omega_2\\omega_3\\ \\text{ e cicliche}'], ['Trottola veloce', '\\Omega\\approx\\frac{Mg\\ell}{\\ell_3}']]],
  ['Oltre', [['Carica in un campo', 'L=\\tfrac12mv^2-q\\phi+q\\,\\vec v\\cdot\\vec A'], ['Momento canonico', '\\vec p=m\\vec v+q\\vec A'], ['Ljapunov', '|\\delta z|\\approx|\\delta z_0|\\,e^{\\lambda t}'], ['Feynman', 'K=\\int\\mathcal D[x]\\;e^{iS[x]/\\hbar}']]]];

const STORIA = [
  ['1662', 'La luce ha fretta', 'Pierre de Fermat spiega la rifrazione con un principio: la luce prende la strada più rapida. I seguaci di Cartesio protestano: come può la luce sapere dove arriverà?', 'fermat', 1],
  ['1696', 'La sfida di Bernoulli', 'Johann Bernoulli sfida «i matematici più acuti del mondo»: quale scivolo è il più veloce? Rispondono Leibniz, L\'Hôpital, suo fratello Jakob, e Newton, in forma anonima. Si racconta che Bernoulli lo riconobbe «dall\'unghia, il leone».', 'brachistocrona', 1],
  ['1744', 'La minima azione', 'Maupertuis annuncia che la natura risparmia sempre una quantità, l\'azione, e ci vede una prova della saggezza divina. Nello stesso anno Eulero pubblica il metodo per trovare le curve che rendono minima o massima una somma.', 'azione1', 0],
  ['1755', 'Un ragazzo di Torino', 'Giuseppe Lodovico Lagrangia, diciannove anni, scrive a Eulero: c\'è un modo più semplice, si varia tutta la curva insieme, con un simbolo nuovo, δ. Eulero, entusiasta, adotta il suo metodo e lo chiama calcolo delle variazioni. In Francia diventerà Joseph-Louis Lagrange.', 'eulero', 1],
  ['1788', 'Un libro senza figure', 'Esce la «Mécanique analytique». Nella prefazione Lagrange avverte: non si troveranno figure in quest\'opera, solo operazioni algebriche. Questo corso, con rispetto, ha fatto il contrario.', 'ricetta', 1],
  ['1809', 'Le parentesi', 'Siméon-Denis Poisson, studiando i disturbi delle orbite, introduce le sue parentesi. Più di un secolo dopo Dirac vi riconoscerà lo scheletro della meccanica quantistica.', 'poisson', 0],
  ['1834', 'Hamilton', 'William Rowan Hamilton, che aveva cominciato dall\'ottica, tratta le particelle come raggi di luce. Fra il 1834 e il 1835 pubblica i due saggi da cui vengono le sue equazioni. Jacobi le perfezionerà negli anni seguenti.', 'jacobi', 1],
  ['1890', 'Poincaré e il caos', 'Studiando tre corpi che si attirano, Henri Poincaré trova traiettorie così intricate che rinuncia a disegnarle. È la nascita del caos. Aveva già vinto un premio per quel lavoro, e dovette correggerlo e ristamparlo a sue spese.', 'doppio', 0],
  ['1918', 'Il teorema di Noether', 'Emmy Noether, a Gottinga, dimostra che a ogni simmetria continua corrisponde una legge di conservazione. Insegnava da tre anni senza stipendio, con le lezioni annunciate a nome di Hilbert, perché era una donna.', 'noether', 1],
  ['1940', 'La «Meccanica» di Landau', 'Lev Landau, con Pjatigorskij, pubblica la prima versione del volume che, riscritto con Lifšic nel 1958, aprirà il suo Corso di fisica teorica. Comincia dal principio di minima azione, a pagina 2. La massa ne esce dalle simmetrie dello spazio e del tempo.', 'landau1', 1],
  ['1948', 'Tutte le strade', 'Richard Feynman riscrive la meccanica quantistica come somma su tutti i cammini. Lo spunto era un\'osservazione di Dirac del 1933. La minima azione smette di essere un mistero.', 'feynman', 1],
  ['1954', 'Ordine nel caos', 'Andrej Kolmogorov annuncia che un sistema regolare, disturbato poco, resta in gran parte regolare. Arnol\'d e Moser completano la dimostrazione. È il teorema KAM.', 'canoniche', 0],
  ['1957', 'Masse negative', 'Hermann Bondi si chiede che cosa accadrebbe, in relatività generale, a una massa negativa accanto a una positiva: si inseguirebbero, accelerando insieme per sempre. Nessuno ne ha mai vista una.', 'fuga', 0],
  ['1985', 'Il dado di Džanibekov', 'Sulla stazione Saljut 7, un dado a farfalla si capovolge da solo. Il teorema era noto a Poinsot dal 1834, ma vederlo galleggiare è un\'altra cosa.', 'dzhanibekov', 1],
  ['2023', 'L\'antimateria cade', 'Al CERN l\'esperimento ALPHA-g osserva atomi di antiidrogeno cadere verso il basso, come la materia. L\'antimateria non ha massa negativa.', 'fuga', 0]];

const LIBRI = [
  ['Per cominciare', [
    ['Leonard Susskind, George Hrabovsky', 'Il minimo teorico', 'Meccanica classica fino a Hamilton e Poisson, con pochissima matematica di partenza. Raffaello Cortina.'],
    ['Richard Feynman', 'La fisica di Feynman, volume 2, capitolo 19', 'Una lezione intera sulla minima azione, raccontata come una storia. Si legge gratis, in inglese, su <a href="https://www.feynmanlectures.caltech.edu/II_19.html" target="_blank" rel="noopener">feynmanlectures.caltech.edu</a>.'],
    ['John R. Taylor', 'Meccanica classica', 'Il più paziente: moltissimi esempi svolti. Zanichelli.']]],
  ['Il corso vero', [
    ['Lev Landau, Evgenij Lifšic', 'Meccanica', 'Il primo volume del Corso di fisica teorica. Poche pagine, densissime. I paragrafi 1-5 sono la parte «Landau e la massa» di questo corso. Editori Riuniti.'],
    ['Herbert Goldstein, Charles Poole, John Safko', 'Meccanica classica', 'Il riferimento classico: corpi rigidi, trasformazioni canoniche, Hamilton-Jacobi. Zanichelli.'],
    ['Antonio Fasano, Stefano Marmi', 'Meccanica analitica', 'Testo italiano completo, con caos e meccanica statistica. Bollati Boringhieri.']]],
  ['Più in alto', [
    ['Vladimir Arnol\'d', 'Metodi matematici della meccanica classica', 'La meccanica come geometria: varietà simplettiche, tori, KAM. Editori Riuniti.'],
    ['Cornelius Lanczos', 'The Variational Principles of Mechanics', 'Il significato dei principi variazionali, scritto con amore. In inglese, Dover.'],
    ['Richard Feynman, Albert Hibbs', 'Quantum Mechanics and Path Integrals', 'Il seguito dell\'ultima tappa. In inglese, Dover.']]]];

const tappa = id => { const l = LEZ.find(x => x.id === id); return `<a href="#${id}">${l ? l.t : 'Soluzioni svolte'}</a>`; };
const apre = (h, p) => `<div class="band"><div class="in"><h1>${h}</h1><p>${p}</p>`;
$('parole').insertAdjacentHTML('beforebegin',
  `<section id="soluzioni" hidden>${apre('Soluzioni svolte', 'Sei problemi veri, dalla scelta delle coordinate al risultato. A destra di ognuno c\'è un calcolatore: cambia i numeri e guarda che cosa succede.')}</div></div>${SOL.map((s, i) => `<div class="band sol"><div class="in"><h2>${s[0]}</h2><div><p>${s[1]}</p><ol>${s[2].map(p => `<li>${p}</li>`).join('')}</ol><p>${s[3]}</p><p>Tappa collegata: ${tappa(s[6])}.</p></div><aside data-s="${i}">${s[4].map(v => `<label for="s${i}${v[0]}">${v[1]}: <span class="v"></span></label><input type="range" id="s${i}${v[0]}" data-k="${v[0]}" min="${v[2]}" max="${v[3]}" step="${v[4]}" value="${v[5]}">`).join('')}<output aria-live="polite"></output><p class="n"></p></aside></div></div>`).join('')}</section>`
  + `<section id="esercizi" hidden>${apre('Esercizi', 'Dal più facile al più difficile. Scrivi solo il numero, con la virgola o con il punto: va bene un\'approssimazione entro il 2%. Se ti blocchi, scopri un passo alla volta.')}<p id="punti" aria-live="polite"></p><div id="prog"><i></i></div><div id="exs">${EX.map(e => `<div class="ex" data-e="${e[0]}"><div><p>${e[1]}</p><ol class="passi" hidden>${e[4].map(x => `<li hidden>${x}</li>`).join('')}</ol><div class="seg"><button type="button" class="pss">Mostra un passo</button></div><p>Ripassa: ${tappa(e[5])}</p></div><div><form><input type="text" autocomplete="off" aria-label="La tua risposta" placeholder="${e[3] ? 'in ' + e[3] : 'un numero'}"><button>Controlla</button></form><p class="r" aria-live="polite"></p></div></div>`).join('')}</div></div></div></section>`
  + `<section id="formule" hidden>${apre('Tutto in una pagina', 'Le formule del corso, una accanto all\'altra. Segnatura (−,+,+,+) dove compare lo spaziotempo.')}${FORM.map(([n, f]) => `<h2>${n}</h2><div class="reg">${f.map(([a, b]) => `<div><b>${a}</b>$$${b}$$</div>`).join('')}</div>`).join('')}</div></div></section>`
  + `<section id="storia" hidden>${apre('Un po\' di storia', 'Tre secoli e mezzo per capire perché la natura sceglie proprio quella strada.')}${STORIA.map(([a, t, x, l, gr]) => `<div class="anno${gr ? ' g' : ''}"><b>${a}</b><div><h3>${t}</h3><p>${x}</p><p>${tappa(l)}</p></div></div>`).join('')}</div></div></section>`);
$('parole').insertAdjacentHTML('afterend', `<section id="libri" hidden>${apre('I libri', 'Dove andare dopo, dal più semplice al più impegnativo.')}<div class="lib">${LIBRI.map(([n, l]) => `<h3>${n}</h3>${l.map(([a, t, d]) => `<div><b>${t}</b><span>${a}</span><small>${d}</small></div>`).join('')}`).join('')}</div></div></div></section>`);

// calcolatori delle soluzioni
tutti('#soluzioni aside').forEach(a => { const S = SOL[a.dataset.s], conto = () => { const s = {}; S[4].forEach((v, i) => { const e = a.querySelectorAll('input')[i]; s[v[0]] = +e.value; a.querySelectorAll('.v')[i].textContent = v[6](+e.value); }); const [n, t] = S[5](s); a.querySelector('output').textContent = n; a.querySelector('.n').textContent = t; }; a.oninput = conto; conto(); });

// esercizi: quelli risolti restano segnati
let fatti = {}; try { fatti = JSON.parse(localStorage.getItem('man-esercizi')) || {}; } catch (e) { /* senza memoria */ }
const punti = () => { const n = EX.filter(e => fatti[e[0]]).length; $('punti').textContent = `${n} su ${EX.length} risolti`; $('prog').firstElementChild.style.width = n / EX.length * 100 + '%'; };
tutti('#exs .ex').forEach(d => {
  const e = EX.find(x => x[0] === d.dataset.e), r = d.querySelector('.r'), passi = d.querySelector('.passi'), b = d.querySelector('.pss'); if (fatti[e[0]]) r.textContent = 'Già risolto.';
  b.onclick = () => { passi.hidden = false; const n = passi.querySelector('li[hidden]'); if (n) n.hidden = false; if (!passi.querySelector('li[hidden]')) b.hidden = true; };
  d.querySelector('form').onsubmit = ev => { ev.preventDefault(); const t = d.querySelector('input').value.trim().replace(/\s/g, '').replace('−', '-').replace(',', '.'), v = parseFloat(t); if (!t || !isFinite(v)) { r.textContent = 'Scrivi un numero.'; return; } const ok = Math.abs(v - e[2]) <= Math.abs(e[2]) * .02 + 1e-9; r.textContent = ok ? 'Giusto.' : vic(Math.abs(v / e[2]), 10, .3) || vic(Math.abs(v / e[2]), .1, .003) ? 'Le cifre ci sono, controlla la virgola.' : 'Non ancora. Prova a scoprire un passo.'; if (ok) { fatti[e[0]] = 1; try { localStorage.setItem('man-esercizi', JSON.stringify(fatti)); } catch (x) { /* senza memoria */ } punti(); } };
});
punti();
}
