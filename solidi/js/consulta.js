// Per esercitarsi e consultare: soluzioni svolte con calcolatore, esercizi, tabella dei materiali, formulario, storia, libri
'use strict';
{
const R_ = String.raw;
// ---------- soluzioni: [titolo, prologo, passi, commento, cursori [chiave, nome, min, max, passo, valore, formato], funzione -> [numero, frase], tappa]
const un = (u, d = 0) => v => it(v, d) + ' ' + u, SOL = [
  ['Dal tensore agli sforzi principali', 'Tre numeri letti da un programma di calcolo. In che direzione il pezzo è più tirato, e di quanto?', [
    R_`$$\sigma=\begin{pmatrix}\sigma_x&\tau\\\tau&\sigma_y\end{pmatrix}$$ Cerco una faccia $n$ dove la forza è perpendicolare: $\sigma n=\lambda n$.`,
    R_`$\det(\sigma-\lambda\mathbb 1)=0$ dà $\lambda^2-(\sigma_x+\sigma_y)\lambda+\sigma_x\sigma_y-\tau^2=0$.`,
    R_`$$\sigma_{1,2}=\frac{\sigma_x+\sigma_y}2\pm\sqrt{\left(\frac{\sigma_x-\sigma_y}2\right)^2+\tau^2}$$ È il cerchio di Mohr: centro e raggio.`,
    R_`Direzione: $\tan2\theta=\dfrac{2\tau}{\sigma_x-\sigma_y}$. Nel cerchio gli angoli sono doppi.`,
    R_`Il taglio massimo nel piano è il raggio, su facce a 45° da quelle principali. Von Mises: $\sqrt{\sigma_1^2-\sigma_1\sigma_2+\sigma_2^2}$.`],
    R_`Attenzione alla terza direzione: se $\sigma_1$ e $\sigma_2$ hanno lo stesso segno, il taglio più grande non sta nel piano, vale $\frac{\sigma_1}2$ e coinvolge la faccia libera.`,
    [['x', 'σx', -200, 200, 5, 80, un('MPa')], ['y', 'σy', -200, 200, 5, 20, un('MPa')], ['t', 'τ', -200, 200, 5, 40, un('MPa')]],
    s => { const [a, b, q] = princ2([s.x, s.y, s.t]); return [`${it(a, 0)} e ${it(b, 0)} MPa`, `Il più grande sta a ${it(q * 180 / PI, 1)}° dall'asse x. Taglio nel piano ${it((a - b) / 2, 0)} MPa, von Mises ${it(mises2([s.x, s.y, s.t]), 0)} MPa.`]; }, 'mohr'],
  ['Una mensola in legno', 'Quanto scende la punta, e quanto lavora la fibra più tesa? Sono due domande diverse.', [
    R_`Lunghezza $L$, peso $P$ in punta, sezione $b\times h$. Taglio a distanza $x$ dal muro: la parte di fuori pesa $P$, quindi $M(x)=P(L-x)$, massimo al muro.`,
    R_`$EI\,v''=M$. Integro due volte, con $v(0)=v'(0)=0$: $$v(x)=\frac P{EI}\left(\frac{Lx^2}2-\frac{x^3}6\right)$$`,
    R_`In punta: $\delta=\dfrac{PL^3}{3EI}$, con $I=\dfrac{bh^3}{12}$.`,
    R_`Fibra più tesa: $\sigma=\dfrac{M\,h/2}I=\dfrac{6PL}{bh^2}$.`],
    R_`$\delta\propto h^{-3}$ e $\sigma\propto h^{-2}$: la rigidezza cresce più in fretta della resistenza. Nel calcolatore: legno di abete, larghezza 20 cm, $E=11$ GPa. Uno sforzo ragionevole per un uso di anni è 10 MPa.`,
    [['P', 'Peso in punta', 5, 150, 5, 30, un('kg')], ['L', 'Lunghezza', .2, 2, .05, .6, un('m', 2)], ['h', 'Spessore', 10, 80, 1, 25, un('mm')]],
    s => { const F = s.P * 9.81, h = s.h / 1000, I = .2 * h ** 3 / 12, d = F * s.L ** 3 / 3 / 11e9 / I * 1000, q = 6 * F * s.L / .2 / h / h / 1e6; return [it(d, 1) + ' mm', `Sforzo massimo ${it(q, 1)} MPa. ${q > 40 ? 'Si rompe.' : q > 10 ? 'Regge oggi, non per anni.' : 'Va bene.'}`]; }, 'linea'],
  ['Il carico di Eulero', 'Una colonna perfettamente dritta, con un peso perfettamente centrato. Perché si piega lo stesso?', [
    R_`La suppongo appena piegata: $v(x)$, incernierata alle estremità. Nel punto $x$ la forza ha braccio $v$: $M=-Pv$.`,
    R_`$EI\,v''+Pv=0$. È l'oscillatore, con $k^2=\dfrac P{EI}$: $v=A\sin kx+B\cos kx$.`,
    R_`$v(0)=0$ dà $B=0$. $v(L)=0$ dà $A\sin kL=0$: o $A=0$ (dritta), o $kL=n\pi$.`,
    R_`$$P_{cr}=\frac{\pi^2EI}{L^2}$$ Sotto questo valore esiste solo la soluzione dritta. Sopra, quella dritta è instabile.`,
    R_`Altri vincoli cambiano solo la lunghezza efficace: $L_e=2L$ con un estremo libero, $\frac L2$ con due incastri.`],
    R_`La resistenza del materiale non compare. L'acciaio più pregiato non aiuta: contano $E$ e la forma. Nel calcolatore un tondo d'acciaio pieno.`,
    [['d', 'Diametro', 5, 60, 1, 12, un('mm')], ['L', 'Lunghezza', .2, 4, .05, 1, un('m', 2)], ['e', 'Vincoli (lunghezza efficace)', .5, 2, .5, 1, v => ({.5: 'due incastri', 1: 'due cerniere', 1.5: 'intermedio', 2: 'un estremo libero'})[v]]],
    s => { const I = PI * (s.d / 1000) ** 4 / 64, P = PI ** 2 * 205e9 * I / (s.L * s.e) ** 2, q = P / (PI * (s.d / 1000) ** 2 / 4) / 1e6; return [it(P / 9.81, 0) + ' kg', q > 250 ? `Ma lo sforzo sarebbe ${it(q, 0)} MPa: prima cede l'acciaio, a ${it(250e6 * PI * (s.d / 1000) ** 2 / 4 / 9.81, 0)} kg.` : `Lo sforzo in quel momento è solo ${it(q, 0)} MPa: il materiale è lontano dal limite.`]; }, 'eulero'],
  ['Il tubo spesso di Lamé', 'La formula della caldaia vale per pareti sottili. Un cannone o un tubo idraulico non lo sono.', [
    R_`Simmetria: solo $\sigma_r(r)$ e $\sigma_\theta(r)$. Equilibrio di un anello: $$\frac{d\sigma_r}{dr}+\frac{\sigma_r-\sigma_\theta}r=0$$`,
    R_`Lo spostamento è solo radiale: $\varepsilon_r=u'$, $\varepsilon_\theta=\frac ur$. Con la legge di Hooke, $u''+\frac{u'}r-\frac u{r^2}=0$, che ha soluzioni $r$ e $\frac1r$.`,
    R_`Quindi $\sigma_r=A-\dfrac B{r^2}$, $\ \sigma_\theta=A+\dfrac B{r^2}$. La somma è costante in tutto lo spessore.`,
    R_`$\sigma_r(a)=-p$ e $\sigma_r(b)=0$: $A=\dfrac{pa^2}{b^2-a^2}$, $\ B=Ab^2$.`,
    R_`Il massimo è <b>sulla parete interna</b>: $$\sigma_\theta(a)=p\,\frac{b^2+a^2}{b^2-a^2}$$`],
    R_`Con $b\to\infty$ resta $\sigma_\theta=p$: per quanto acciaio aggiungi, non scendi sotto la pressione. Per questo i cannoni si facevano con anelli montati a caldo, che strizzano il tubo interno.`,
    [['p', 'Pressione', 1, 300, 1, 50, un('MPa')], ['k', 'Raggio esterno / interno', 1.02, 4, .02, 1.5, v => it(v, 2)]],
    s => { const q = s.k ** 2, m = s.p * (q + 1) / (q - 1); return [it(m, 0) + ' MPa', `Sulla parete esterna ${it(2 * s.p / (q - 1), 0)} MPa. La formula sottile, con il raggio interno, darebbe ${it(s.p / (s.k - 1), 0)}.`]; }, 'caldaia'],
  ['Il foro di Kirsch', 'Da dove viene quel tre.', [
    R_`Lontano: trazione $S$ lungo $y$. In coordinate polari, con $\theta$ misurato da $y$: $\sigma_{rr}=\frac S2(1+\cos2\theta)$, $\ \sigma_{r\theta}=-\frac S2\sin2\theta$.`,
    R_`Divido in due problemi: una parte rotonda, $\frac S2$ da ogni lato, e una parte in $\cos2\theta$.`,
    R_`Parte rotonda: è Lamé con foro libero, $\sigma_{\theta\theta}=\frac S2\left(1+\frac{a^2}{r^2}\right)$.`,
    R_`Parte in $\cos2\theta$: funzione di Airy $\chi=\left(Ar^2+\frac B{r^2}+C\right)\cos2\theta$. Le condizioni $\sigma_{rr}=\sigma_{r\theta}=0$ a $r=a$ danno $A=-\frac S4$, $B=-\frac{Sa^4}4$, $C=\frac{Sa^2}2$.`,
    R_`Sul bordo: $\sigma_{\theta\theta}=S\,(1-2\cos2\theta)$. Ai lati, $\theta=90°$, vale $3S$. In cima, $-S$.`],
    R_`Nessuna lunghezza oltre ad $a$: il fattore 3 vale per un foro di un millimetro e per una galleria. Il calcolatore dà lo sforzo di traverso al foro, a distanza $r$ dal centro.`,
    [['S', 'Trazione lontano', 10, 200, 5, 100, un('MPa')], ['r', 'Distanza r/a', 1, 6, .05, 1, v => it(v, 2)]],
    s => { const q = 1 / s.r ** 2, v = s.S / 2 * (2 + q + 3 * q * q); return [it(v, 0) + ' MPa', `${it(v / s.S, 2)} volte la trazione lontana. A un diametro dal bordo l'effetto è già quasi sparito.`]; }, 'foro'],
  ['Quanto può essere lunga una crepa', 'Un controllo trova una crepa. L\'aereo può volare?', [
    R_`Aprire una crepa di lunghezza $2a$ libera l'energia elastica $\frac{\pi a^2\sigma^2}E$ per unità di spessore.`,
    R_`Costa $G_c$ per unità di superficie nuova, cioè $2aG_c$.`,
    R_`Avanza da sola quando il guadagno supera la spesa per ogni passo $da$: $\dfrac{2\pi a\sigma^2}E=2G_c$.`,
    R_`Cioè $\sigma\sqrt{\pi a}=\sqrt{EG_c}=K_c$, la tenacità, che si misura in laboratorio.`,
    R_`$$a_c=\frac1\pi\left(\frac{K_c}\sigma\right)^2$$ Per una crepa che parte dal bordo si aggiunge un fattore: $K=1{,}12\,\sigma\sqrt{\pi a}$.`],
    R_`Raddoppiare lo sforzo riduce di quattro volte la crepa tollerata. Se $a_c$ è più grande di quello che un controllo riesce a vedere, il pezzo è sicuro: si trova la crepa prima che la crepa trovi noi.`,
    [['K', 'Tenacità Kc', .5, 150, .5, 30, un('MPa·√m', 1)], ['s', 'Sforzo', 10, 600, 5, 150, un('MPa')]],
    s => { const a = (s.K / s.s) ** 2 / PI * 1000; return ['2a = ' + (a < .05 ? it(2 * a * 1000, 1) + ' µm' : it(2 * a, a < 5 ? 2 : 0) + ' mm'), s.K < 1.5 ? 'È un vetro o una ceramica: la crepa critica non si vede a occhio.' : a > 2 ? 'Si trova con un controllo.' : 'Troppo piccola per fidarsi di un controllo.']; }, 'crepa'],
  ['Un albero che gira e porta un peso', 'Flessione e torsione insieme: è il caso di quasi tutte le macchine.', [
    R_`Albero pieno di diametro $d$, momento flettente $M$, coppia $T$. Sulla superficie: $$\sigma=\frac{32M}{\pi d^3},\qquad\tau=\frac{16T}{\pi d^3}$$`,
    R_`Nel punto più caricato lo sforzo è piano, con $\sigma_x=\sigma$, $\sigma_y=0$, $\tau_{xy}=\tau$.`,
    R_`Von Mises: $\sigma_{vM}=\sqrt{\sigma^2+3\tau^2}=\dfrac{32}{\pi d^3}\sqrt{M^2+\tfrac34T^2}$.`,
    R_`Con limite $\sigma_y$ e sicurezza $n$: $$d=\left(\frac{32\,n}{\pi\sigma_y}\sqrt{M^2+\tfrac34T^2}\right)^{1/3}$$`],
    R_`La radice cubica perdona molto: il doppio del carico chiede solo il 26% di diametro in più. Ma l'albero gira, e la fibra tirata mezzo giro dopo è compressa: $\sigma$ va confrontato con il limite di <b>fatica</b>, circa metà. Nel calcolatore $\sigma_y=350$ MPa e $n=2$.`,
    [['M', 'Momento flettente', 0, 2000, 10, 300, un('N·m')], ['T', 'Coppia', 0, 2000, 10, 400, un('N·m')]],
    s => { const e = Math.sqrt(s.M ** 2 + .75 * s.T ** 2), d = Math.cbrt(64 * e / PI / 350e6) * 1000; return ['d = ' + it(d, 1) + ' mm', `A 1500 giri al minuto questa coppia trasporta ${it(s.T * 157.08 / 1000, 0)} kW.`]; }, 'torsione'],
  ['Le due velocità del suono in un solido', 'Dalla legge di Hooke alle onde dei terremoti.', [
    R_`$\rho\,\ddot u_i=\sigma_{ij,j}$ e $\sigma_{ij}=\lambda\,\varepsilon_{kk}\delta_{ij}+2G\,\varepsilon_{ij}$. Sostituisco: $$\rho\,\ddot{\mathbf u}=(\lambda+G)\,\nabla(\nabla\cdot\mathbf u)+G\,\nabla^2\mathbf u$$`,
    R_`Onda piana $\mathbf u=\mathbf a\,f(\mathbf n\cdot\mathbf x-ct)$: $\ \rho c^2\mathbf a=(\lambda+G)\,(\mathbf n\cdot\mathbf a)\,\mathbf n+G\,\mathbf a$.`,
    R_`È un problema agli autovalori. $\mathbf a\parallel\mathbf n$: $c_P=\sqrt{\dfrac{\lambda+2G}\rho}$. $\mathbf a\perp\mathbf n$: $c_S=\sqrt{\dfrac G\rho}$, due volte.`,
    R_`Con $\lambda=\dfrac{E\nu}{(1+\nu)(1-2\nu)}$ e $G=\dfrac E{2(1+\nu)}$: $$\frac{c_P}{c_S}=\sqrt{\frac{2-2\nu}{1-2\nu}}\ >\ \sqrt2$$`],
    R_`Il rapporto dipende solo da $\nu$: misurando i due arrivi si conosce il coefficiente di Poisson della roccia. Per $\nu=\frac14$ è $\sqrt3$, per $\nu\to\frac12$ diverge.`,
    [['E', 'Modulo di Young', 1, 400, 1, 70, un('GPa')], ['n', 'Poisson', 0, .49, .01, .25, v => it(v, 2)], ['r', 'Densità', 500, 12000, 50, 2700, un('kg/m³')]],
    s => { const G = s.E * 1e9 / 2 / (1 + s.n), l = s.E * 1e9 * s.n / (1 + s.n) / (1 - 2 * s.n), p = Math.sqrt((l + 2 * G) / s.r), q = Math.sqrt(G / s.r); return [`${it(p, 0)} e ${it(q, 0)} m/s`, `Rapporto ${it(p / q, 2)}. A 100 km dal terremoto le S arrivano ${it(1e5 / q - 1e5 / p, 0)} secondi dopo le P.`]; }, 'onde']];

// ---------- esercizi: [chiave, testo, risposta, unità, passi, tappa]
const EX = [
  ['mol', 'Una molla tirata con 200 newton si allunga di 4 centimetri. Quanto è rigida?', 5000, 'N/m', ['Rigidezza = forza diviso allungamento.', '$200/0{,}04$.'], 'molla'],
  ['are', 'Una persona di 700 newton sta in equilibrio su un tacco di 2 cm². Quanta pressione fa?', 3.5, 'MPa', ['$2\\ \\text{cm}^2=2\\cdot10^{-4}\\ \\text{m}^2$.', '$700/(2\\cdot10^{-4})=3{,}5\\cdot10^6$ pascal.'], 'area'],
  ['all', 'Un cavo di 2 metri ha deformazione 0,001. Di quanto si è allungato?', 2, 'mm', ['Allungamento = deformazione per lunghezza.'], 'allunga'],
  ['fil', 'Filo d\'acciaio ($E=200$ GPa) lungo 2 m, sezione 1 mm². Ci appendi 100 newton. Di quanto si allunga?', 1, 'mm', ['Sforzo: $100$ MPa.', 'Deformazione: $100/200\\,000=0{,}0005$.', 'Per 2000 mm.'], 'allunga'],
  ['lev', 'Leva: 300 newton a 40 cm dal perno. Quanta forza serve a 1,2 m dall\'altra parte?', 100, 'N', ['$300\\cdot0{,}4=F\\cdot1{,}2$.'], 'leva'],
  ['tag', 'Un\'asta è tirata con 100 MPa. Quanto vale lo sforzo di taglio su un piano a 45°?', 50, 'MPa', ['$\\tau=\\frac\\sigma2\\sin2\\theta$.'], 'taglio'],
  ['cau', '$\\sigma=\\begin{pmatrix}50&20\\\\20&10\\end{pmatrix}$ MPa. Quanto vale lo sforzo normale sulla faccia con $n=(0{,}6,\\ 0{,}8)$?', 43.6, 'MPa', ['$t=\\sigma n=(46,\\ 20)$.', '$t\\cdot n=27{,}6+16$.'], 'cauchy'],
  ['moh', '$\\sigma_x=80$, $\\sigma_y=20$, $\\tau=40$ MPa. Quanto vale il più grande sforzo principale?', 100, 'MPa', ['Centro 50, raggio $\\sqrt{30^2+40^2}=50$.'], 'mohr'],
  ['pri', 'Una torsione dà taglio puro di 60 MPa. Qual è la trazione massima, su una faccia a 45°?', 60, 'MPa', ['Cerchio con centro zero e raggio 60.'], 'principali'],
  ['col', 'Quanto preme la roccia a un chilometro di profondità? Densità 2700 kg/m³.', 26.5, 'MPa', ['$\\rho gh=2700\\cdot9{,}81\\cdot1000$.'], 'colonna'],
  ['poi', 'Tondino d\'acciaio, diametro 20 mm, $\\nu=0{,}3$, allungato dell\'uno per mille. Di quanti micrometri si stringe il diametro?', 6, 'µm', ['Deformazione di traverso: $-0{,}3\\cdot0{,}001$.', 'Per 20 mm.'], 'hooke'],
  ['bul', '$E=200$ GPa, $\\nu=0{,}3$. Quanto vale il modulo di compressibilità?', 166.7, 'GPa', ['$K=\\dfrac E{3(1-2\\nu)}$.', '$200/1{,}2$.'], 'hooke'],
  ['she', 'E il modulo di taglio, con gli stessi numeri?', 76.9, 'GPa', ['$G=\\dfrac E{2(1+\\nu)}$.'], 'hooke'],
  ['ene', 'Quanta energia elastica c\'è in un metro cubo di acciaio ($E=200$ GPa) a 200 MPa?', 100, 'kJ', ['$\\dfrac{\\sigma^2}{2E}=\\dfrac{4\\cdot10^{16}}{4\\cdot10^{11}}$ joule per metro cubo.'], 'energia'],
  ['ond', 'Quanto va veloce il suono in una sbarra sottile di alluminio? $E=70$ GPa, $\\rho=2700$ kg/m³.', 5092, 'm/s', ['Nella sbarra $c=\\sqrt{E/\\rho}$.'], 'onde'],
  ['sis', 'Le onde P viaggiano a 8 km/s, le S a 4,5. Le S arrivano 100 secondi dopo. Quanto è lontano il terremoto?', 1029, 'km', ['$\\dfrac d{4{,}5}-\\dfrac d8=100$.', '$d\\cdot0{,}0972=100$.'], 'sisma'],
  ['ine', 'Momento d\'inerzia di una sezione larga 5 cm e alta 10 cm?', 416.7, 'cm⁴', ['$\\dfrac{bh^3}{12}$.'], 'sezione'],
  ['fle', 'Su quella sezione agisce un momento di 1000 N·m. Quanto vale lo sforzo massimo?', 12, 'MPa', ['$\\sigma=\\dfrac{6M}{bh^2}$.', '$6000/(0{,}05\\cdot0{,}01)$.'], 'flessione'],
  ['lin', 'Allunghi una mensola del doppio, con lo stesso peso in punta. Quante volte di più scende?', 8, 'volte', ['La freccia va con il cubo della lunghezza.'], 'linea'],
  ['tor', 'Albero pieno, diametro 40 mm, coppia 500 N·m. Quanto vale il taglio in superficie?', 39.8, 'MPa', ['$\\tau=\\dfrac{16T}{\\pi d^3}$.', '$8000/(\\pi\\cdot6{,}4\\cdot10^{-5})$.'], 'torsione'],
  ['eul', 'Asta d\'acciaio ($E=200$ GPa) lunga 1 m, incernierata, $I=500$ mm⁴. A quanti newton si piega di lato?', 987, 'N', ['$500\\ \\text{mm}^4=5\\cdot10^{-10}\\ \\text{m}^4$.', '$\\pi^2EI/L^2=\\pi^2\\cdot100$.'], 'eulero'],
  ['cal', 'Serbatoio di raggio 0,5 m, parete 10 mm, pressione 1 MPa. Quanto è tirata la parete attorno al cilindro?', 50, 'MPa', ['$\\sigma=pr/t$.'], 'caldaia'],
  ['vib', 'Accorci un righello che vibra a metà della lunghezza. Quante volte sale la frequenza?', 4, 'volte', ['La frequenza di una trave va come $1/L^2$.'], 'vibrare'],
  ['mis', 'In un punto $\\sigma=100$ e $\\tau=80$ MPa. Quanto vale von Mises?', 170.9, 'MPa', ['$\\sqrt{\\sigma^2+3\\tau^2}=\\sqrt{29\\,200}$.'], 'vonmises'],
  ['ell', 'Lamiera tirata a 60 MPa, con un foro ellittico largo di traverso tre volte la sua altezza. Sforzo massimo?', 420, 'MPa', ['$K_t=1+2\\dfrac ab=7$.'], 'foro'],
  ['cre', 'Vetro, $K_c=0{,}75$ MPa·√m, crepa con $a=1$ mm. A che sforzo si rompe?', 13.4, 'MPa', ['$\\sigma=K_c/\\sqrt{\\pi a}$.', '$0{,}75/0{,}056$.'], 'crepa'],
  ['fat', 'Legge di Paris con $m=3$. Raddoppi l\'oscillazione dello sforzo: per quanto si divide la vita?', 8, '', ['$da/dN\\propto\\Delta\\sigma^3$.'], 'fatica'],
  ['rel', 'Liquido viscoelastico di Maxwell: $E=1$ GPa, $\\eta=10^{12}$ Pa·s. In quanto tempo si rilassa?', 1000, 's', ['$\\tau=\\eta/E$.'], 'scorrimento'],
  ['her', 'Una biglia preme su un piano. Forza otto volte più grande: quante volte cresce il raggio del contatto?', 2, 'volte', ['Per una sfera $a^3\\propto F$.'], 'hertz'],
  ['ash', 'Trave di alluminio (2700 kg/m³, 69 GPa) rigida come una di acciaio (7850, 205). Quanto pesa, in rapporto?', .593, '', ['Massa $\\propto\\rho/\\sqrt E$.', '$(2700/7850)\\cdot\\sqrt{205/69}$.'], 'ashby'],
  ['ter', 'Rotaia bloccata, 40 gradi più calda di quando è stata posata: $E=205$ GPa, $\\alpha=12\\cdot10^{-6}$. Quanta compressione?', 98.4, 'MPa', ['$E\\alpha\\Delta T$.'], 'caldo'],
  ['aux', 'Rete rientrante con $\\theta=-30°$ e $h=2l$. Quanto vale il coefficiente di Poisson?', -1, '', ['$\\nu=\\dfrac{\\cos^2\\theta}{(h/l+\\sin\\theta)\\sin\\theta}$.', '$0{,}75/(1{,}5\\cdot(-0{,}5))$.'], 'auxetici'],
  ['dis', 'Da un foglio di esagoni togli due spicchi. Di quanti gradi torna ruotata una freccia dopo un giro?', 120, '°', ['Ogni spicchio è di 60°.'], 'difetti'],
  ['pes', 'Un gas ha pressione pari a un decimo della sua densità di energia. Quante volte più della sola energia attira?', 1.3, 'volte', ['$1+3p/\\rho c^2$.'], 'pesa']];

const FORM = [
  ['Sforzo', [['Cauchy', R_`t_i=\sigma_{ij}n_j`], ['Simmetria', R_`\sigma_{ij}=\sigma_{ji}`], ['Principali (piano)', R_`\sigma_{1,2}=\tfrac{\sigma_x+\sigma_y}2\pm\sqrt{\left(\tfrac{\sigma_x-\sigma_y}2\right)^2+\tau^2}`], ['Taglio massimo', R_`\tau_{max}=\tfrac12(\sigma_1-\sigma_3)`], ['Deviatore', R_`s_{ij}=\sigma_{ij}-\tfrac13\sigma_{kk}\delta_{ij}`], ['Equilibrio', R_`\sigma_{ij,j}+f_i=\rho\,\ddot u_i`]]],
  ['Deformazione', [['Piccole deformazioni', R_`\varepsilon_{ij}=\tfrac12(u_{i,j}+u_{j,i})`], ['Volume', R_`\Delta V/V=\varepsilon_{kk}=\nabla\cdot\mathbf u`], ['Compatibilità (piano)', R_`\varepsilon_{xx,yy}+\varepsilon_{yy,xx}=2\varepsilon_{xy,xy}`], ['Green', R_`E=\tfrac12(F^TF-\mathbb 1)`]]],
  ['Elasticità', [['Hooke', R_`\sigma_{ij}=\lambda\varepsilon_{kk}\delta_{ij}+2G\varepsilon_{ij}`], ['Inversa', R_`\varepsilon_{ij}=\tfrac{1+\nu}E\sigma_{ij}-\tfrac\nu E\sigma_{kk}\delta_{ij}`], ['Moduli', R_`G=\tfrac E{2(1+\nu)},\quad K=\tfrac E{3(1-2\nu)}`], ['Energia', R_`w=\tfrac12\sigma_{ij}\varepsilon_{ij}`], ['Onde', R_`c_P=\sqrt{\tfrac{\lambda+2G}\rho},\quad c_S=\sqrt{\tfrac G\rho}`], ['Fotoelasticità', R_`N=\tfrac{C\,t}\lambda(\sigma_1-\sigma_2)`]]],
  ['Strutture', [['Flessione', R_`\sigma=\tfrac{My}I,\quad EI\,v''=M`], ['Rettangolo', R_`I=\tfrac{bh^3}{12}`], ['Tondo', R_`I=\tfrac{\pi d^4}{64},\quad J=\tfrac{\pi d^4}{32}`], ['Mensola', R_`\delta=\tfrac{PL^3}{3EI}`], ['Due appoggi', R_`\delta=\tfrac{PL^3}{48EI}`], ['Torsione', R_`\tau=\tfrac{Tr}J,\quad\theta=\tfrac{TL}{GJ}`], ['Eulero', R_`P_{cr}=\tfrac{\pi^2EI}{L_e^2}`], ['Caldaia', R_`\sigma_\theta=\tfrac{pr}t,\quad\sigma_z=\tfrac{pr}{2t}`]]],
  ['Rottura', [['Von Mises', R_`\sigma_{vM}^2=\tfrac12\sum_{i<j}(\sigma_i-\sigma_j)^2`], ['Foro ellittico', R_`K_t=1+\tfrac{2a}b`], ['Frattura', R_`K=Y\sigma\sqrt{\pi a},\quad\mathcal G=\tfrac{K^2}E`], ['Paris', R_`\tfrac{da}{dN}=C(\Delta K)^m`], ['Peach e Koehler', R_`F=\tau b`], ['Maxwell', R_`\dot\varepsilon=\tfrac{\dot\sigma}E+\tfrac\sigma\eta`]]],
  ['Calcolo e oltre', [['Energia minima', R_`\Pi=\int\tfrac12\varepsilon:C:\varepsilon-\int\mathbf f\cdot\mathbf u`], ['Elementi finiti', R_`K_e=\int B^TDB\,dV`], ['Hertz (sfera)', R_`F=\tfrac43E^*\sqrt R\,\delta^{3/2}`], ['Hertz (linea)', R_`a=\sqrt{\tfrac{4PR}{\pi E^*}}`], ['Sforzo termico', R_`\sigma=-E\alpha\Delta T`], ['Palloncino', R_`p=\tfrac{2\mu t_0}{R_0}(\lambda^{-1}-\lambda^{-7})`], ['Burgers', R_`b_i=\oint du_i`], ['Energia-impulso', R_`T^{ij}=-\sigma_{ij},\quad\nabla_\nu T^{\mu\nu}=0`]]]];

const STORIA = [
  ['1638', 'Galileo e la trave', 'Agli arresti in casa, Galileo pubblica i «Discorsi intorno a due nuove scienze». Una è il moto. L\'altra è la resistenza dei solidi: capisce che una trave alta regge più di una larga, e sbaglia il conto di tre volte.', 'flessione', 1],
  ['1676-78', 'Un anagramma', 'Robert Hooke annuncia la sua legge come anagramma, ceiiinosssttuv, per non farsela rubare. Due anni dopo dà la soluzione: «ut tensio, sic vis».', 'molla', 1],
  ['1744', 'Le curve elastiche', 'Leonhard Euler calcola tutte le forme di un\'asta piegata, e trova il peso a cui una colonna cede di lato.', 'eulero', 1],
  ['1773', 'Coulomb, ingegnere militare', 'Di ritorno dalla Martinica, dove ha costruito un forte, risolve bene la trave di Galileo e scrive la prima teoria dell\'attrito interno dei terreni. L\'elettricità verrà dopo.', 'vonmises', 0],
  ['1816', 'Colori nel vetro', 'David Brewster scopre che il vetro sotto sforzo, fra due polarizzatori, si colora.', 'frange', 0],
  ['1816', 'Sophie Germain', 'Vince il premio dell\'Accademia di Parigi per la teoria delle lastre che vibrano. Aveva studiato da sola, firmandosi con un nome maschile.', 'vibrare', 1],
  ['1821-28', 'Navier e Cauchy', 'Claude-Louis Navier scrive le equazioni dell\'elasticità. Augustin-Louis Cauchy inventa lo sforzo: è il primo tensore della storia, prima ancora della parola.', 'cauchy', 1],
  ['1855', 'Saint-Venant', 'Risolve la torsione di una sbarra qualunque, e capisce che le sezioni non restano piane.', 'torsione', 0],
  ['1857-70', 'Gli assi dei treni', 'August Wöhler, delle ferrovie prussiane, fa girare assi milioni di volte finché si rompono. È la prima indagine sulla fatica.', 'fatica', 1],
  ['1873', 'Castigliano', 'Alberto Castigliano, ventisei anni, discute a Torino una tesi sull\'energia elastica. I suoi teoremi si usano ancora.', 'minimo', 0],
  ['1881-82', 'Hertz e Mohr', 'Heinrich Hertz risolve il contatto fra due lenti. Otto Mohr, ingegnere delle ferrovie, disegna il suo cerchio.', 'hertz', 0],
  ['1907', 'Volterra', 'Vito Volterra, a Roma, studia che cosa accade tagliando un anello elastico e ricucendolo storto. Le chiama distorsioni. Sono le dislocazioni e le disclinazioni.', 'difetti', 1],
  ['1920', 'Griffith', 'Alan Arnold Griffith tira fili di vetro sempre più sottili e li trova sempre più forti: hanno crepe più piccole.', 'crepa', 1],
  ['1934', 'Tre lettere nello stesso anno', 'Geoffrey Taylor, Egon Orowan e Michael Polanyi propongono la dislocazione, senza averne mai vista una.', 'dislocazioni', 1],
  ['1943', 'La Schenectady', 'In gennaio una petroliera appena costruita si spezza in due, ferma in porto, con il mare calmo. L\'acciaio saldato, al freddo, era diventato fragile.', 'trazione', 0],
  ['1954', 'I Comet', 'Due aerei di linea a reazione si aprono in volo. Uno dei due viene ripescato vicino all\'Elba. Una fusoliera provata in una vasca d\'acqua mostra la causa: fatica, a partire dagli angoli delle aperture.', 'foro', 1],
  ['1955-60', 'Elementi e difetti', 'Nell\'industria aeronautica nascono gli elementi finiti; il nome è di Ray Clough. Negli stessi anni Kondo, Bilby e Kröner scoprono che i cristalli difettosi hanno la geometria di Cartan.', 'elementi', 1],
  ['1987-88', 'Forme nuove', 'Roderic Lakes fabbrica la prima schiuma auxetica. Martin Bendsøe e Noboru Kikuchi fanno trovare al computer la forma migliore.', 'ottimo', 0]];

const LIBRI = [
  ['Per cominciare', [
    ['James E. Gordon', 'Strutture, ovvero perché le cose stanno in piedi', 'Archi, ali, tendini, vestiti. Il libro più divertente mai scritto sull\'argomento. Mondadori.'],
    ['James E. Gordon', 'The New Science of Strong Materials', 'Il gemello: perché il legno, il vetro e l\'osso si rompono come si rompono. In inglese, Princeton.'],
    ['Mario Salvadori', 'Perché gli edifici stanno in piedi', 'Dalle piramidi ai grattacieli, da un ingegnere romano che insegnava anche ai bambini di Harlem. Bompiani.']]],
  ['Elasticità e strutture', [
    ['Lev Landau, Evgenij Lifšic', 'Teoria dell\'elasticità', 'Centocinquanta pagine dense, dal punto di vista di un fisico: travi, lastre, onde, dislocazioni. Editori Riuniti.'],
    ['Stephen Timoshenko, James Goodier', 'Theory of Elasticity', 'Il riferimento classico, con tutte le soluzioni esatte: fori, dischi, contatti. In inglese, McGraw-Hill.'],
    ['Leone Corradi Dell\'Acqua', 'Meccanica delle strutture', 'Tre volumi universitari in italiano, dal continuo al collasso. McGraw-Hill.']]],
  ['Materiali e rottura', [
    ['Michael Ashby', 'Materials Selection in Mechanical Design', 'Le mappe dei materiali e gli indici, da chi li ha inventati. In inglese, Butterworth-Heinemann.'],
    ['Ted L. Anderson', 'Fracture Mechanics', 'Crepe, tenacità, fatica. In inglese, CRC Press.'],
    ['Derek Hull, David Bacon', 'Introduction to Dislocations', 'Breve e pieno di figure. In inglese, Butterworth-Heinemann.'],
    ['Kenneth L. Johnson', 'Contact Mechanics', 'Tutto quello che succede quando due corpi si toccano. In inglese, Cambridge.']]],
  ['Calcolo e oltre', [
    ['Thomas J. R. Hughes', 'The Finite Element Method', 'Preciso e completo, con un prezzo da edizione economica. In inglese, Dover.'],
    ['Martin Bendsøe, Ole Sigmund', 'Topology Optimization', 'La teoria dietro la figura che si scava da sola. In inglese, Springer.'],
    ['Gerhard Holzapfel', 'Nonlinear Solid Mechanics', 'Grandi deformazioni, gomma, tessuti biologici. In inglese, Wiley.'],
    ['Hagen Kleinert', 'Gauge Fields in Condensed Matter', 'Il secondo volume tratta difetti, torsione e curvatura. In inglese, World Scientific.']]]];

const tappa = id => { const l = LEZ.find(x => x.id === id); return `<a href="#${id}">${l ? l.t : 'Soluzioni svolte'}</a>`; };
const apre = (h, p) => `<div class="band"><div class="in"><h1>${h}</h1><p>${p}</p>`;
$('parole').insertAdjacentHTML('beforebegin',
  `<section id="soluzioni" hidden>${apre('Soluzioni svolte', 'Otto problemi veri, dalla prima riga al risultato. A destra di ognuno c\'è un calcolatore: cambia i numeri e guarda che cosa succede.')}</div></div>${SOL.map((s, i) => `<div class="band sol"><div class="in"><h2>${s[0]}</h2><div><p>${s[1]}</p><ol>${s[2].map(p => `<li>${p}</li>`).join('')}</ol><p>${s[3]}</p><p>Tappa collegata: ${tappa(s[6])}.</p></div><aside data-s="${i}">${s[4].map(v => `<label for="s${i}${v[0]}">${v[1]}: <span class="v"></span></label><input type="range" id="s${i}${v[0]}" data-k="${v[0]}" min="${v[2]}" max="${v[3]}" step="${v[4]}" value="${v[5]}">`).join('')}<output aria-live="polite"></output><p class="n"></p></aside></div></div>`).join('')}</section>`
  + `<section id="esercizi" hidden>${apre('Esercizi', 'Dal più facile al più difficile. Scrivi solo il numero, con la virgola o con il punto: va bene un\'approssimazione entro il 2%. Se ti blocchi, scopri un passo alla volta.')}<p id="punti" aria-live="polite"></p><div id="prog"><i></i></div><div id="exs">${EX.map(e => `<div class="ex" data-e="${e[0]}"><div><p>${e[1]}</p><ol class="passi" hidden>${e[4].map(x => `<li hidden>${x}</li>`).join('')}</ol><div class="seg"><button type="button" class="pss">Mostra un passo</button></div><p>Ripassa: ${tappa(e[5])}</p></div><div><form><input type="text" autocomplete="off" aria-label="La tua risposta" placeholder="${e[3] ? 'in ' + e[3] : 'un numero'}"><button>Controlla</button></form><p class="r" aria-live="polite"></p></div></div>`).join('')}</div></div></div></section>`
  + `<section id="materiali" hidden>${apre('I materiali, con i numeri', 'Valori tipici, utili per farsi un\'idea: per un progetto vero servono quelli del fornitore. L\'ultima colonna è la velocità del suono in una sbarra: guarda quanto si somigliano i primi.')}<div class="mtab"><table><thead><tr><th>Materiale</th><th>Densità<small>kg/m³</small></th><th>Rigidezza E<small>GPa</small></th><th>Resistenza<small>MPa</small></th><th>√(E/ρ)<small>m/s</small></th></tr></thead><tbody>${FIG.ashby.mater.map(m => `<tr><td><i style="background:${FIG.ashby.fam[m[1]][1]}"></i>${m[0]}</td><td>${it(m[2], 0)}</td><td>${it(m[3], 3)}</td><td>${it(m[4], 2)}</td><td>${it(Math.sqrt(m[3] * 1e9 / m[2]), 0)}</td></tr>`).join('')}</tbody></table></div><p>Per i metalli la resistenza è lo snervamento, per i fragili e le fibre la rottura in trazione. Per confrontarli a parità di lavoro c\'è la mappa: ${tappa('ashby')}.</p></div></div></section>`
  + `<section id="formule" hidden>${apre('Tutto in una pagina', 'Le formule del corso, una accanto all\'altra.')}${FORM.map(([n, f]) => `<h2>${n}</h2><div class="reg">${f.map(([a, b]) => `<div><b>${a}</b>$$${b}$$</div>`).join('')}</div>`).join('')}</div></div></section>`
  + `<section id="storia" hidden>${apre('Un po\' di storia', 'Quasi ogni pagina di questa scienza è nata da qualcosa che si è rotto.')}${STORIA.map(([a, t, x, l, gr]) => `<div class="anno${gr ? ' g' : ''}"><b>${a}</b><div><h3>${t}</h3><p>${x}</p><p>${tappa(l)}</p></div></div>`).join('')}</div></div></section>`);
$('parole').insertAdjacentHTML('afterend', `<section id="libri" hidden>${apre('I libri', 'Dove andare dopo, dal più semplice al più impegnativo.')}<div class="lib">${LIBRI.map(([n, l]) => `<h3>${n}</h3>${l.map(([a, t, d]) => `<div><b>${t}</b><span>${a}</span><small>${d}</small></div>`).join('')}`).join('')}</div></div></div></section>`);

// calcolatori delle soluzioni
tutti('#soluzioni aside').forEach(a => { const S = SOL[a.dataset.s], conto = () => { const s = {}; S[4].forEach((v, i) => { const e = a.querySelectorAll('input')[i]; s[v[0]] = +e.value; a.querySelectorAll('.v')[i].textContent = v[6](+e.value); }); const [n, t] = S[5](s); a.querySelector('output').textContent = n; a.querySelector('.n').textContent = t; }; a.oninput = conto; conto(); });

// esercizi: quelli risolti restano segnati
let fatti = {}; try { fatti = JSON.parse(localStorage.getItem('sol-esercizi')) || {}; } catch (e) { /* senza memoria */ }
const punti = () => { const n = EX.filter(e => fatti[e[0]]).length; $('punti').textContent = `${n} su ${EX.length} risolti`; $('prog').firstElementChild.style.width = n / EX.length * 100 + '%'; };
tutti('#exs .ex').forEach(d => {
  const e = EX.find(x => x[0] === d.dataset.e), r = d.querySelector('.r'), passi = d.querySelector('.passi'), b = d.querySelector('.pss'); if (fatti[e[0]]) r.textContent = 'Già risolto.';
  b.onclick = () => { passi.hidden = false; const n = passi.querySelector('li[hidden]'); if (n) n.hidden = false; if (!passi.querySelector('li[hidden]')) b.hidden = true; };
  d.querySelector('form').onsubmit = ev => { ev.preventDefault(); const t = d.querySelector('input').value.trim().replace(/\s/g, '').replace('−', '-').replace(',', '.'), v = parseFloat(t); if (!t || !isFinite(v)) { r.textContent = 'Scrivi un numero.'; return; } const ok = Math.abs(v - e[2]) <= Math.abs(e[2]) * .02 + 1e-9; r.textContent = ok ? 'Giusto.' : vic(Math.abs(v / e[2]), 10, .3) || vic(Math.abs(v / e[2]), .1, .003) ? 'Le cifre ci sono, controlla la virgola.' : 'Non ancora. Prova a scoprire un passo.'; if (ok) { fatti[e[0]] = 1; try { localStorage.setItem('sol-esercizi', JSON.stringify(fatti)); } catch (x) { /* senza memoria */ } punti(); } };
});
punti();
// quello che si sta scrivendo resta, anche se la pagina si ricarica
const CB = 'sol-bozze'; let bz = {}; try { bz = JSON.parse(sessionStorage.getItem(CB)) || {}; } catch (e) { /* senza memoria */ }
tutti('#exs .ex').forEach(d => { const i = d.querySelector('input'), k = d.dataset.e; if (bz[k]) i.value = bz[k]; i.addEventListener('input', () => { bz[k] = i.value; try { sessionStorage.setItem(CB, JSON.stringify(bz)); } catch (e) { /* senza memoria */ } }); });
}
