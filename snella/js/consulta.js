// Per esercitarsi e consultare: test, casi risolti con calcolatore, esercizi, strumenti da compilare, formule, storia, libri
'use strict';
{
const n0 = v => it(v, 0), n1 = v => it(v, 1), n2 = v => it(v, 2), pc = v => it(v, 0) + '%';
// ---------- casi risolti: [titolo, prologo, passi, commento, cursori, funzione -> [numero, frase], tappa]
const SOL = [
  ['Quante persone servono in questa cella?', 'Un reparto monta lampade. Vuole sapere il ritmo da tenere e quante persone servono davvero.', [
    'Tempo disponibile: un turno di 8 ore, meno 30 minuti di pause e 10 di riunione. Restano 440 minuti, cioè 26.400 secondi.',
    'Il cliente chiede 400 lampade al giorno. Takt: 26.400 diviso 400, uguale <b>66 secondi</b>.',
    'Si misura il lavoro manuale per una lampada, sommando tutti i compiti: 231 secondi.',
    'Persone: 231 diviso 66, uguale 3,5. Non si arrotonda subito a 4: prima si guarda se si possono togliere 33 secondi di camminate e attese.',
    'Se ci si riesce, 198 diviso 66 fa esattamente 3. La quarta persona passa a un altro prodotto o al miglioramento, non a casa.'],
    'Il numero con la virgola è l\'informazione più utile: dice quanto spreco basta togliere per cambiare organico.',
    [['m', 'Minuti disponibili', 200, 480, 5, 440, n0], ['q', 'Pezzi richiesti', 50, 800, 10, 400, n0], ['l', 'Lavoro per pezzo, secondi', 20, 600, 1, 231, n0]],
    s => { const t = s.m * 60 / s.q, p = s.l / t, z = Math.floor(p); return [n2(p) + ' persone', `Takt ${n1(t)} secondi. ${z ? `Per farlo in ${z} bisogna togliere ${n0(Math.max(0, s.l - z * t))} secondi.` : 'Basta una persona, e le avanza tempo.'}`]; }, 'takt'],
  ['Da dodici giorni a tre', 'Un\'officina consegna in dodici giorni e vuole scendere a tre. Dove si agisce?', [
    'Si contano i pezzi in reparto, a piedi: 960. Si consegnano 80 pezzi al giorno.',
    'Legge di Little: 960 diviso 80, uguale 12 giorni. Torna con quello che dice il cliente.',
    'Per arrivare a 3 giorni con lo stesso ritmo, in reparto possono stare 3 per 80, uguale <b>240 pezzi</b>.',
    'Quindi si mette un tetto di 240. Finché non si scende, non entra lavoro nuovo più in fretta di quanto esce.',
    'Il ritmo di 80 resta garantito solo se il collo di bottiglia ha sempre qualcosa da fare: la scorta rimasta va messa davanti a lui.'],
    'Nessuna macchina nuova, nessuno straordinario. Si è solo iniziato meno.',
    [['w', 'Pezzi in reparto', 20, 2000, 20, 960, n0], ['r', 'Pezzi consegnati al giorno', 5, 300, 5, 80, n0], ['g', 'Giorni desiderati', .5, 20, .5, 3, n1]],
    s => [n1(s.w / s.r) + ' giorni', `Per consegnare in ${n1(s.g)} giorni il tetto è ${n0(s.g * s.r)} pezzi. ${s.w > s.g * s.r ? `Oggi ce ne sono ${n0(s.w - s.g * s.r)} di troppo.` : 'Ci sei già.'}`], 'little'],
  ['Quanti cartellini?', 'Fra stampaggio e montaggio si vuole un supermercato. Quanti kanban servono?', [
    'Il montaggio consuma 60 pezzi l\'ora.',
    'Da quando si stacca un cartellino a quando il contenitore torna pieno passano 4 ore, compreso il cambio stampo.',
    'In quel tempo si consumano 240 pezzi. Si aggiunge il 20% di sicurezza: 288.',
    'Un contenitore ne porta 24. 288 diviso 24, uguale <b>12 cartellini</b>.',
    'La scorta massima è quindi 12 per 24, uguale 288 pezzi. Non può crescere: è la regola a impedirlo.'],
    'Se lo SMED porta le 4 ore a 2, i cartellini scendono a 6. Il cambio rapido si vede nel supermercato.',
    [['d', 'Consumo, pezzi l\'ora', 5, 200, 5, 60, n0], ['t', 'Tempo di ripristino, ore', .5, 24, .5, 4, n1], ['s', 'Sicurezza', 0, 100, 5, 20, pc], ['c', 'Pezzi per contenitore', 5, 100, 1, 24, n0]],
    s => { const k = Math.ceil(s.d * s.t * (1 + s.s / 100) / s.c - 1e-9); return [k + ' cartellini', `Scorta massima ${n0(k * s.c)} pezzi, cioè ${n1(k * s.c / s.d)} ore di consumo.`]; }, 'kanban'],
  ['Quanto si guadagna riducendo il cambio', 'Una pressa fa 5 prodotti e ha 3 cambi al giorno da 60 minuti. Conviene lo SMED?', [
    'Oggi si perdono 3 per 60, uguale 180 minuti al giorno su 960. È quasi il 19% del tempo.',
    'Con la separazione fra lavoro a macchina ferma e in marcia, e con l\'area preparata, il cambio scende a 15 minuti.',
    'Prima scelta: stessi 3 cambi, 135 minuti liberati. Se si vende di più, sono pezzi in più.',
    'Seconda scelta: si tiene lo stesso tempo perso, 180 minuti, e si fanno <b>12 cambi</b> invece di 3. I lotti diventano un quarto, e anche la scorta.',
    'La scelta dipende da che cosa manca: capacità, oppure velocità di risposta al cliente.'],
    'Quasi sempre conviene la seconda, e molte aziende fanno la prima senza accorgersi di aver scelto.',
    [['a', 'Cambio di oggi, minuti', 2, 240, 1, 60, n0], ['b', 'Cambio dopo, minuti', .5, 120, .5, 15, n1], ['c', 'Cambi al giorno', 1, 20, 1, 3, n0]],
    s => s.b >= s.a ? ['nessun guadagno', 'Il cambio nuovo deve essere più breve di quello di oggi.'] : [n0(s.a * s.c / s.b) + ' cambi', `Nello stesso tempo in cui oggi se ne fanno ${n0(s.c)}. Oppure, a parità di cambi, ${n0((s.a - s.b) * s.c)} minuti liberi al giorno.`], 'smed'],
  ['La macchina che «va sempre»', 'In 480 minuti previsti una macchina ha fatto 312 pezzi, di cui 15 da scartare. Ritmo ideale: un pezzo al minuto.', [
    'Si è fermata per 72 minuti fra guasti e cambi. Ha lavorato 408 minuti. Disponibilità: 408 diviso 480, uguale 85%.',
    'In 408 minuti poteva fare 408 pezzi, ne ha fatti 312. Prestazione: 76,5%.',
    'Pezzi buoni: 297 su 312. Qualità: 95,2%.',
    'OEE: 0,85 per 0,765 per 0,952, uguale <b>61,9%</b>. Si controlla subito: 297 pezzi buoni diviso 480 possibili.',
    'Il fattore peggiore è la prestazione. Quindi non si comincia dai guasti: si cercano piccoli fermi e rallentamenti, quelli che nessuno registra.'],
    'Tre numeri diversi portano a tre lavori diversi. Il prodotto da solo non dice dove guardare.',
    [['f', 'Minuti di fermo su 480', 0, 300, 2, 72, n0], ['p', 'Pezzi fatti', 0, 480, 1, 312, n0], ['s', 'Pezzi scartati', 0, 100, 1, 15, n0]],
    s => { const l = 480 - s.f, p = Math.min(s.p, l), b = Math.max(0, p - s.s), D = l / 480, P = p / l, Q = p ? b / p : 0; return [n1(b / 4.8) + '%', `Disponibilità ${n1(D * 100)}%, prestazione ${n1(P * 100)}%, qualità ${n1(Q * 100)}%. ${s.p > l ? 'Con questi fermi non si possono fare tanti pezzi: ne conto ' + n0(l) + '.' : 'Il punto debole è ' + [['la disponibilità', D], ['la prestazione', P], ['la qualità', Q]].sort((a, c) => a[1] - c[1])[0][0] + '.'}`]; }, 'oee'],
  ['Conviene un controllo qui?', 'Un difetto nasce alla seconda operazione. Mettere un controllo subito dopo costa 0,30 euro a pezzo. Conviene?', [
    'La probabilità del difetto è 2%.',
    'Se arriva in fondo alla linea, rifare il pezzo costa 25 euro. Trovato subito, ne costa 4.',
    'Senza controllo: 0,02 per 25, uguale 0,50 euro a pezzo.',
    'Con il controllo: 0,30 più 0,02 per 4, uguale 0,38 euro a pezzo. <b>Conviene</b>, di 12 centesimi.',
    'Un poka-yoke che elimina il difetto farebbe scendere entrambi i costi. Il controllo resta la soluzione provvisoria.'],
    'Se il difetto scendesse all\'1%, il controllo diventerebbe inutile: lo stesso controllo può essere giusto oggi e uno spreco domani.',
    [['p', 'Difetti', .1, 10, .1, 2, v => n1(v) + '%'], ['c', 'Costo del controllo, €', .05, 3, .05, .3, n2], ['a', 'Costo se trovato subito, €', 0, 50, 1, 4, n0], ['b', 'Costo se trovato dopo, €', 1, 200, 1, 25, n0]],
    s => { const S_ = s.p / 100 * s.b, C = s.c + s.p / 100 * s.a; return [C < S_ ? 'conviene' : 'non conviene', `Senza: ${n2(S_)} € a pezzo. Con: ${n2(C)} € a pezzo. ${s.b > s.a ? `Il pareggio è con il ${n1(s.c / (s.b - s.a) * 100)}% di difetti.` : ''}`]; }, 'controlli'],
  ['Assumere una persona: quando si ripaga', 'Il collo di bottiglia fa 40 pezzi al giorno, il mercato ne chiederebbe 52. Una persona in più costa 180 euro al giorno.', [
    'Con una seconda persona al collo di bottiglia la sua capacità sale del 35%, a 54 pezzi al giorno.',
    'Se ne vendono 52: dodici in più al giorno.',
    'Ogni pezzo lascia 22 euro dopo i materiali. Beneficio: 12 per 22, uguale 264 euro.',
    'Meno il costo, 180: restano <b>84 euro al giorno</b>.',
    'La stessa persona in un altro punto: zero pezzi in più, 180 euro persi al giorno. E se il mercato ne chiedesse 44, i pezzi in più sarebbero quattro: 88 euro, meno di quanto costa.'],
    'Prima di assumere si prova a togliere spreco dal collo di bottiglia. Se bastano meno cambi e meno attese, il beneficio arriva gratis.',
    [['k', 'Capacità di oggi', 5, 200, 1, 40, n0], ['a', 'Aumento con la persona', 0, 100, 5, 35, pc], ['d', 'Richiesta del mercato', 5, 300, 1, 52, n0], ['m', 'Margine a pezzo, €', 1, 100, 1, 22, n0], ['c', 'Costo al giorno, €', 50, 400, 10, 180, n0]],
    s => { const p = Math.max(0, Math.min(s.d, s.k * (1 + s.a / 100)) - Math.min(s.d, s.k)), b = p * s.m - s.c; return [(b >= 0 ? '+' : '') + n0(b) + ' € al giorno', `${n1(p)} pezzi in più al giorno. ${s.d <= s.k ? 'Il limite è il mercato: più persone non servono.' : b < 0 ? 'Il beneficio non copre il costo.' : 'Il beneficio supera il costo.'}`]; }, 'forza'],
  ['Il macchinario è adatto?', 'Un albero deve misurare 20 millimetri, più o meno 0,06. La macchina ha media 20,02 e scarto tipo 0,012.', [
    'Tolleranza: da 19,94 a 20,06, cioè 0,12 millimetri.',
    'Cp: 0,12 diviso 6 per 0,012, uguale 1,67. La macchina è abbastanza precisa.',
    'Il limite più vicino alla media è 20,06, a 0,04 millimetri. Cpk: 0,04 diviso 3 per 0,012, uguale <b>1,11</b>.',
    'La differenza fra 1,67 e 1,11 dice che il problema è la centratura, non la precisione.',
    'Basta registrare la macchina di due centesimi. Nessun investimento.'],
    'Se invece fosse basso anche il Cp, spostare la media non servirebbe: andrebbe ridotta la dispersione.',
    [['x', 'Media misurata', 19.94, 20.06, .002, 20.02, v => it(v, 3)], ['s', 'Scarto tipo', .004, .04, .001, .012, v => it(v, 3)]],
    s => { const cp = .12 / 6 / s.s, k = Math.min(20.06 - s.x, s.x - 19.94) / 3 / s.s; return ['Cpk ' + n2(k), `Cp ${n2(cp)}. ${k >= 1.33 ? 'Va bene.' : cp >= 1.33 ? 'Va solo centrata.' : 'Va ridotta la dispersione.'}`]; }, 'capacita']];

// ---------- esercizi: [chiave, testo, risposta, unità, passi, tappa]
const EX = [
  ['e1', 'Un turno ha 450 minuti utili e il cliente chiede 300 pezzi. Quanto vale il takt, in secondi?', 90, 'secondi', ['450 minuti sono 27.000 secondi.', '27.000 diviso 300.'], 'takt'],
  ['e2', 'Hai 60 pratiche aperte e ne chiudi 12 a settimana. Quante settimane resta in media una pratica?', 5, 'settimane', ['Legge di Little: pratiche aperte diviso pratiche chiuse a settimana.'], 'little'],
  ['e3', 'Dieci pezzi, quattro postazioni, un minuto a operazione, un lotto unico da dieci. Dopo quanti minuti è pronto il primo pezzo da consegnare, se si consegna solo il lotto intero?', 40, 'minuti', ['Ogni postazione tiene il lotto per 10 minuti.', 'Quattro postazioni per 10 minuti.'], 'lotti'],
  ['e4', 'Gli stessi dieci pezzi, a pezzo singolo. Dopo quanti minuti è finito l\'ultimo?', 13, 'minuti', ['Il primo esce dopo 4 minuti.', 'Poi ne esce uno al minuto: altri 9.'], 'lotti'],
  ['e5', 'Quattro operazioni durano 40, 55, 30 e 45 secondi. Quanti pezzi escono in un\'ora?', 65.45, 'pezzi', ['Decide il più lento: 55 secondi.', '3.600 diviso 55.'], 'bilancia'],
  ['e6', 'Il lavoro totale per un pezzo è 340 secondi e il takt è 60. Qual è il minimo numero intero di persone, senza togliere spreco?', 6, 'persone', ['340 diviso 60 fa 5,67.', 'Si arrotonda in su.'], 'bilancia'],
  ['e7', 'Tre reparti hanno rese al primo colpo del 95%, 90% e 92%. Qual è la resa complessiva, in percento?', 78.66, '%', ['Le rese si moltiplicano.', '0,95 per 0,90 per 0,92.'], 'resa'],
  ['e8', 'Consumo di 30 pezzi l\'ora, ripristino in 5 ore, sicurezza 20%, contenitori da 15. Quanti kanban?', 12, 'cartellini', ['In 5 ore si consumano 150 pezzi.', 'Più il 20%: 180.', '180 diviso 15.'], 'kanban'],
  ['e9', 'Un cambio dura 80 minuti, di cui 50 si possono fare a macchina in marcia. Il resto si riduce della metà. Quanto resta ferma la macchina?', 15, 'minuti', ['A macchina ferma restano 30 minuti.', 'La metà di 30.'], 'smed'],
  ['e10', 'Disponibilità 80%, prestazione 90%, qualità 95%. Quanto vale l\'OEE, in percento?', 68.4, '%', ['0,8 per 0,9 per 0,95.'], 'oee'],
  ['e11', 'Una postazione consuma 90 pezzi l\'ora. Il water spider passa ogni 20 minuti. Quanti pezzi consuma fra un giro e l\'altro?', 30, 'pezzi', ['20 minuti sono un terzo di ora.'], 'mizusumashi'],
  ['e12', 'Una coda molto irregolare: la persona è occupata al 90% e ogni pratica dura in media 10 minuti. Con irregolarità normale (fattore 1), quanto si aspetta in media, in minuti?', 90, 'minuti', ['Attesa: occupazione diviso uno meno occupazione, per la durata.', '0,9 diviso 0,1 fa 9.', '9 per 10 minuti.'], 'code'],
  ['e13', 'Nella stessa situazione l\'occupazione scende all\'80%. Quanto si aspetta adesso, in minuti?', 40, 'minuti', ['0,8 diviso 0,2 fa 4.', '4 per 10 minuti.'], 'code'],
  ['e14', 'Un difetto costa 2 euro se trovato subito e 60 se lo trova il cliente. Difetti: 1%. Quanto si risparmia per ogni pezzo trovandoli tutti subito, in euro?', .58, 'euro', ['La differenza è 58 euro a difetto.', 'Un pezzo su cento: 58 diviso 100.'], 'controlli'],
  ['e15', 'Un processo ha 3 ore di lavoro e 15 giorni di attraversamento, contati di 8 ore. Quale percentuale del tempo è valore?', 2.5, '%', ['15 giorni per 8 ore sono 120 ore.', '3 diviso 120.'], 'vsm'],
  ['e28', 'Una macchina impiega 40 secondi a pezzo. Il turno dura 27.000 secondi, di cui 3.000 se ne vanno in cambi. Qual è il takt più breve che può reggere?', 45, 'secondi', ['Restano 24.000 secondi: 600 pezzi.', '27.000 diviso 600. Il takt si calcola su tutto il turno.'], 'taktmin'],
  ['e27', 'Un processo dura 200 minuti: 30 a valore aggiunto, 50 necessari, il resto non necessario. Togliendo tutto il non necessario, quale percentuale del nuovo tempo è valore aggiunto?', 37.5, '%', ['Il non necessario è 120 minuti: restano 80 minuti.', '30 diviso 80.'], 'vanva'],
  ['e16', 'Tolleranza totale 0,30 millimetri, scarto tipo 0,04. Quanto vale il Cp?', 1.25, 'un numero', ['Cp: tolleranza diviso sei scarti tipo.', '0,30 diviso 0,24.'], 'capacita'],
  ['e17', 'La media dista 0,09 dal limite più vicino, lo scarto tipo è 0,03. Quanto vale il Cpk?', 1, 'un numero', ['Distanza dal limite più vicino diviso tre scarti tipo.', '0,09 diviso 0,09.'], 'capacita'],
  ['e18', 'Domanda annua 12.000 pezzi, 60 euro a cambio, 4 euro l\'anno per tenere un pezzo in scorta. Quanto vale il lotto economico?', 600, 'pezzi', ['Radice di 2 per 12.000 per 60, diviso 4.', 'Radice di 360.000.'], 'lottogiusto'],
  ['e19', 'Se il costo del cambio scende a un quarto, per quanto si divide il lotto economico?', 2, 'un numero', ['Il costo del cambio sta sotto radice.', 'Radice di quattro.'], 'lottogiusto'],
  ['e20', 'Il collo di bottiglia fa 20 pezzi l\'ora. Si ferma mezz\'ora. Ogni pezzo lascia 18 euro. Quanto è costata la fermata, in euro?', 180, 'euro', ['In mezz\'ora si perdono 10 pezzi, che nessun altro può recuperare.', '10 per 18.'], 'herbie'],
  ['e21', 'Una persona in più al collo di bottiglia fa uscire 6 pezzi l\'ora in più, 15 euro di margine l\'uno. Costa 28 euro l\'ora. Qual è il beneficio netto per ora, in euro?', 62, 'euro', ['6 per 15 fa 90.', '90 meno 28.'], 'forza'],
  ['e22', 'Un foglio passa da 6 uffici, ognuno con il 90% di pratiche complete. Quante su cento arrivano in fondo senza ritorni?', 53.14, 'pratiche', ['0,9 moltiplicato per sé stesso sei volte.'], 'ufficio'],
  ['e23', 'Costi fissi 50.000 euro, materiale 30 euro a pezzo, 1.250 pezzi prodotti. Qual è il costo pieno di un pezzo, in euro?', 70, 'euro', ['50.000 diviso 1.250 fa 40.', '40 più 30.'], 'conti'],
  ['e24', 'Un reparto migliora del 2% ogni mese, sempre sul mese prima. Di quanto è migliorato dopo un anno, in percento?', 26.8, '%', ['1,02 moltiplicato per sé stesso dodici volte.', 'Fa 1,268.'], 'pdca'],
  ['e25', 'Una macchina si guasta in media ogni 90 ore di lavoro e serve un\'ora e mezza per ripararla. Quanto tempo è disponibile, in percento?', 98.36, '%', ['Ore di lavoro diviso ore di lavoro più riparazione.', '90 diviso 91,5.'], 'guasti'],
  ['e26', 'Un operatore cammina 24 metri per pezzo e fa 250 pezzi al giorno. Quanti chilometri percorre in 220 giorni?', 1320, 'chilometri', ['24 per 250 fa 6.000 metri al giorno, 6 chilometri.', '6 per 220.'], 'gemba']];

// ---------- domande dei test: [domanda, risposte (la prima è giusta), perché, tappa]
const TEST = {
  idee: [
    ['Il cambio dello stampo: in quale famiglia sta, oggi?', ['Non valore aggiunto, ma necessario (NNVA)', 'Valore aggiunto (VA)', 'Non necessario (NVA)'], 'Il cliente non lo paga, ma senza non si produce. Si riduce al minimo con lo SMED.', 'vanva'],
    ['Rifare una verniciatura venuta male è…', ['non necessario (NVA)', 'valore aggiunto (VA)', 'necessario (NNVA)'], 'Il cliente ne paga una sola, quella giusta al primo colpo.', 'vanva'],
    ['Che cosa si fa con le attività non a valore ma necessarie?', ['Si riducono e si semplificano', 'Si eliminano subito', 'Si lasciano come sono per sempre'], 'Il rosso si toglie, il giallo si riduce. E ogni tanto si controlla se è ancora giallo.', 'vanva'],
    ['Quale di questi è valore per chi compra una bicicletta?', ['La saldatura del telaio', 'Lo spostamento in magazzino', 'Il controllo finale'], 'Il cliente paga un telaio saldato. Il controllo può servire, ma non cambia la bicicletta.', 'valore'],
    ['Perché la sovrapproduzione è considerata lo spreco peggiore?', ['Perché genera quasi tutti gli altri', 'Perché costa più materiale', 'Perché è la più rara'], 'Porta con sé scorte, trasporti, spazio, e nasconde i difetti.', 'sprechi'],
    ['Lunedì straordinari, giovedì tutti fermi. Che cosa è?', ['Mura, lo sbalzo', 'Muda, lo spreco', 'Jidoka'], 'Lo sbalzo genera sia lo sforzo del lunedì sia lo spreco del giovedì.', 'tremu'],
    ['Che cosa significa andare al gemba?', ['Guardare di persona dove si fa il lavoro', 'Riunirsi in ufficio con i dati', 'Visitare un\'altra azienda'], 'Il posto vero è dove si fa il lavoro.', 'gemba'],
    ['Nella casa del sistema Toyota, quali sono i due pilastri?', ['Just in time e jidoka', 'Kanban e 5S', 'Costi e qualità'], 'Flusso da un lato, qualità che si ferma da sola dall\'altro.', 'casa'],
    ['Un\'azienda appende tabelloni e disegna righe a terra, ma non risolve i problemi che emergono. Che cosa manca?', ['Il sistema: ha copiato solo gli attrezzi', 'Tabelloni più grandi', 'Un consulente nuovo'], 'Gli attrezzi servono a far emergere problemi che qualcuno poi risolve.', 'casa']],
  flusso: [
    ['La macchina regge un pezzo ogni 63 secondi, il cliente ne chiede uno ogni 60. Che cosa provi per primo?', ['Accorciare i cambi e i fermi della macchina', 'Aggiungere una persona alla linea', 'Comprare subito un\'altra macchina'], 'Il limite è la macchina: una persona in più non la rende più veloce, e tre secondi si trovano quasi sempre nei cambi.', 'taktmin'],
    ['Che cosa stabilisce il ritmo più breve che un reparto può reggere?', ['La risorsa più lenta, macchina o persona, con cambi e scarti compresi', 'La domanda del cliente', 'La media dei tempi di tutte le operazioni'], 'La domanda dà il takt. La risorsa più lenta dice se riesci a rispettarlo.', 'taktmin'],
    ['Il takt è 60 secondi e la linea fa un pezzo ogni 45. Che cosa succede?', ['Si produce troppo, o ci si ferma ogni tanto', 'Il cliente aspetta', 'Niente, va benissimo'], 'Andare più veloci del cliente crea scorta.', 'takt'],
    ['Con il pezzo singolo, che cosa cala di più?', ['Il tempo per avere il primo pezzo buono', 'Il tempo di lavorazione di un pezzo', 'Il numero di operazioni'], 'Il lavoro è identico. Spariscono le attese del mucchio.', 'lotti'],
    ['Davanti a quale macchina si forma di solito il mucchio più alto?', ['Davanti al collo di bottiglia (bottleneck)', 'Davanti alla prima', 'Davanti alla più veloce'], 'È il modo più rapido per trovarlo: camminare e guardare dove si accumula.', 'herbie'],
    ['Un\'ora guadagnata su una macchina che non è il collo di bottiglia, che cosa porta?', ['Quasi niente', 'Un\'ora di produzione in più', 'Mezz\'ora di produzione in più'], 'Il sistema va al passo di Herbie.', 'herbie'],
    ['Perché tenere una risorsa occupata al 100% è una cattiva idea?', ['Le attese crescono senza limite appena c\'è irregolarità', 'Le persone si annoiano', 'Consuma più energia'], 'Senza margine, ogni imprevisto si somma al successivo.', 'code'],
    ['Aggiungi una persona dove non c\'è il collo di bottiglia. Che cosa vedi?', ['Costo in più, stessi pezzi, più scorta', 'Più pezzi consegnati', 'Meno scorta'], 'Il beneficio dipende dal posto, il costo no.', 'forza'],
    ['Che vantaggio dà una cella a U rispetto a una linea dritta?', ['Si può cambiare il numero di persone con la richiesta', 'Le macchine vanno più veloci', 'Serve più spazio per le scorte'], 'Le persone sono vicine e possono coprire più macchine.', 'cella']],
  tirare: [
    ['In un sistema che tira, chi decide quando produrre?', ['Chi sta a valle, consumando', 'Il programma settimanale', 'La macchina più veloce'], 'Il consumo dà il via.', 'spingere'],
    ['Togli un cartellino kanban e tutto continua bene. Che cosa vuol dire?', ['C\'era scorta di troppo', 'Il sistema è rotto', 'Serve un contenitore più grande'], 'Si toglie poco alla volta finché emerge un problema, e si risolve quello.', 'kanban'],
    ['Che cosa rende efficace un water spider?', ['Il giro fisso, a intervalli regolari', 'La velocità con cui corre', 'Il numero di chiamate a cui risponde'], 'La regolarità permette alle postazioni di fidarsi, e di tenere poco materiale.', 'mizusumashi'],
    ['Qual è la prima mossa dello SMED?', ['Separare ciò che si può fare a macchina in marcia', 'Comprare attrezzature rapide', 'Aggiungere personale'], 'È gratis e spesso toglie da sola la parte più grossa.', 'smed'],
    ['Nello SMED, perché si prepara anche l\'area e non solo l\'attrezzo?', ['Perché cercare, camminare e spostare fanno parte del tempo di fermo', 'Per motivi estetici', 'Per far lavorare più persone'], 'Molto tempo di cambio non è lavoro sull\'attrezzo: è strada.', 'smedarea'],
    ['Qual è il traguardo dello SMED?', ['Il tempo più basso possibile, sempre migliorabile', 'Un tempo uguale per tutte le aziende', 'Eliminare i cambi'], 'Il nome ricorda i minuti a una cifra, ma si continua a scendere.', 'smed'],
    ['A che cosa serve livellare la produzione?', ['A chiedere a tutti un ritmo regolare', 'A fare lotti più grandi', 'A usare meno prodotti diversi'], 'Senza sbalzi bastano meno scorte e meno capacità di riserva.', 'heijunka']],
  qualita: [
    ['Una macchina si ferma da sola al primo pezzo difettoso. Come si chiama?', ['Jidoka', 'Heijunka', 'Kanban'], 'Automazione con giudizio.', 'jidoka'],
    ['Quale di questi è un vero poka-yoke?', ['Una spina che entra in un verso solo', 'Un cartello rosso', 'Un corso di formazione'], 'Impedisce l\'errore senza chiedere attenzione.', 'pokayoke'],
    ['Dove conviene mettere un controllo?', ['Subito dopo l\'operazione che crea il difetto, o prima di una costosa', 'Sempre e solo alla fine', 'Dopo ogni operazione'], 'Vicino all\'origine costa meno, prima di un passaggio caro evita di lavorare scarti.', 'controlli'],
    ['Quale controllo è inutile?', ['Uno che non ha mai cambiato una decisione', 'Uno fatto dalla macchina', 'Uno prima della vernice'], 'Se il risultato non cambia mai quello che fai, è solo tempo.', 'controlli'],
    ['I cinque perché si fermano a «l\'operatore si è distratto». Che cosa fai?', ['Chiedi perché il sistema permette che la distrazione faccia danno', 'Richiami l\'operatore', 'Chiudi l\'analisi'], 'La causa di fondo è quasi sempre una regola o una protezione che manca.', 'perche'],
    ['Un punto dentro i limiti della carta di controllo, un po\' più alto del solito. Che cosa fai?', ['Niente, è oscillazione normale', 'Regoli subito la macchina', 'Fermi la produzione'], 'Regolare a ogni oscillazione aumenta la variabilità.', 'carta'],
    ['Cp alto e Cpk basso. Che cosa significa?', ['Il processo è preciso ma spostato', 'Il processo è troppo variabile', 'La tolleranza è sbagliata'], 'Va centrato.', 'capacita']],
  stabilita: [
    ['Quale delle 5S è la più difficile da mantenere?', ['L\'ultima, sostenere', 'La prima, separare', 'La terza, pulire'], 'Le prime tre si fanno in un giorno, l\'ultima è un\'abitudine.', 'cinqueesse'],
    ['A che cosa serve pulire, nelle 5S?', ['A ispezionare: pulendo si vedono perdite e crepe', 'A fare bella figura', 'A occupare i tempi morti'], 'Pulire è guardare da vicino.', 'cinqueesse'],
    ['Quali sono i tre fattori dell\'OEE?', ['Disponibilità, prestazione, qualità', 'Costo, tempo, qualità', 'Uomo, macchina, metodo'], 'Si moltiplicano fra loro.', 'oee'],
    ['Chi dovrebbe scrivere lo standard di lavoro?', ['Chi fa quel lavoro', 'Solo l\'ufficio tecnico', 'Un consulente esterno'], 'Chi lo fa lo conosce, e lo userà.', 'standard'],
    ['Un buon tabellone di reparto serve soprattutto a…', ['far capire in pochi secondi se c\'è un problema e dove', 'mostrare i risultati ai visitatori', 'raccogliere tutti i dati possibili'], 'Se non porta a un\'azione è un quadro.', 'visuale'],
    ['Che cosa cambia con la manutenzione autonoma?', ['Chi usa la macchina la pulisce, la controlla, la ingrassa', 'La macchina si ripara da sola', 'I manutentori non servono più'], 'Chi la vede ogni giorno si accorge per primo. I manutentori si dedicano a lavori più profondi.', 'guasti']],
  migliorare: [
    ['In una mappa del flusso del valore, dove si trova quasi sempre il guadagno maggiore?', ['Nelle attese fra i processi', 'Nella velocità delle macchine', 'Nel numero di processi'], 'Il lavoro vero è una piccola parte del tempo totale.', 'vsm'],
    ['Quale passo del PDCA si salta più spesso?', ['Il controllo del risultato rispetto alla previsione', 'Il fare', 'L\'idea'], 'Senza previsione scritta non c\'è niente con cui confrontare.', 'pdca'],
    ['Quale domanda è nello spirito del kata?', ['Quale ostacolo affronti adesso, e che cosa ti aspetti?', 'Perché non hai ancora finito?', 'Di chi è la colpa?'], 'Si allena il ragionamento, un ostacolo per volta.', 'kata'],
    ['Che cosa si fa prima di presentare un A3 alla direzione?', ['Se ne parla uno per uno con chi è coinvolto', 'Lo si tiene segreto', 'Lo si allunga'], 'Si chiama nemawashi: si prepara il terreno.', 'a3'],
    ['Dopo un miglioramento avanzano due persone. Che cosa rovina tutto?', ['Licenziarle', 'Affidare loro il prossimo miglioramento', 'Spostarle dove manca capacità'], 'Nessuno propone più idee se il premio è perdere il posto.', 'persone'],
    ['Quanti obiettivi annuali dovrebbe scegliere la direzione?', ['Pochissimi, uno o due che contano', 'Uno per reparto', 'Quindici, per non dimenticare niente'], 'Se tutto è importante, niente lo è.', 'hoshin']],
  oltre: [
    ['Che cosa calma l\'effetto frusta (bullwhip effect)?', ['Far vedere a tutti le vendite vere', 'Aumentare le scorte di tutti', 'Ordinare di più per sicurezza'], 'L\'onda nasce perché ognuno vede solo il vicino.', 'frusta'],
    ['Prima di automatizzare un processo conviene…', ['eliminare i passaggi inutili', 'comprare la macchina più veloce', 'documentarlo così com\'è'], 'Altrimenti si paga per fare più in fretta cose inutili.', 'digitale'],
    ['Perché un rapporto a costo pieno può premiare chi produce troppo?', ['Sposta una parte dei costi fissi nel magazzino', 'Non conta i materiali', 'Ignora le vendite'], 'L\'utile sale e la cassa scende.', 'conti'],
    ['Dove conviene prendere un oggetto usato spesso?', ['Fra anca e petto, vicino al corpo', 'A terra, per non farlo cadere', 'Sopra la testa, per liberare il banco'], 'È la zona d\'oro.', 'sicurezza'],
    ['Quando ha senso una grande scorta?', ['Per un componente economico, critico e difficile da sostituire', 'Mai', 'Per i prodotti più costosi'], 'Snello vuol dire scorte scelte, non zero scorte.', 'limiti'],
    ['Zero quasi incidenti segnalati in un anno. Che cosa pensi?', ['Probabilmente nessuno si sente libero di segnalare', 'È il reparto perfetto', 'La sicurezza si può trascurare'], 'Un reparto vero ha sempre qualcosa da raccontare.', 'sicurezza']]};
// domande con numeri sempre nuovi: funzione -> [domanda, giusta, sbagliate, perché, tappa]
const NUOVE = [
  r => { const q = 100 + 20 * Math.floor(r() * 15), t = [30, 45, 60, 90, 120][Math.floor(r() * 5)], m = q * t / 60; return [`In ${n0(m)} minuti utili il cliente chiede ${q} pezzi. Quanto vale il takt?`, `${t} secondi`, [`${n0(t * 1.5)} secondi`, `${n0(t / 2)} secondi`], `${n0(m * 60)} secondi diviso ${q}.`, 'takt']; },
  r => { const g = 2 + Math.floor(r() * 8), u = 10 * (2 + Math.floor(r() * 10)); return [`In reparto ci sono ${g * u} pezzi e ne escono ${u} al giorno. Quanto impiega un pezzo ad attraversarlo?`, `${g} giorni`, [`${g + 3} giorni`, `${g * 2} giorni`], 'Legge di Little: pezzi dentro diviso pezzi che escono.', 'little']; },
  r => { const a = [80, 85, 90][Math.floor(r() * 3)], b = [75, 80, 90][Math.floor(r() * 3)], c = [95, 98][Math.floor(r() * 2)], v = a * b * c / 1e4; return [`Disponibilità ${a}%, prestazione ${b}%, qualità ${c}%. Quanto vale l'OEE?`, `circa ${n0(v)}%`, [`circa ${n0((a + b + c) / 3)}%`, `circa ${n0(v - 14)}%`], 'I tre fattori si moltiplicano, non si fa la media.', 'oee']; },
  r => { const d = 10 * (2 + Math.floor(r() * 6)), t = 2 + Math.floor(r() * 4), c = 10, k = d * t / c; return [`Consumo ${d} pezzi l'ora, ripristino in ${t} ore, contenitori da ${c}, senza scorta di sicurezza. Quanti kanban?`, `${k}`, [`${k * 2}`, `${Math.max(1, Math.round(k / 2))}`], `In ${t} ore si consumano ${d * t} pezzi.`, 'kanban']; },
  r => { const n = 2 + Math.floor(r() * 4), p = [90, 95][Math.floor(r() * 2)], v = (p / 100) ** n * 100; return [`${n} operazioni in fila, ognuna con il ${p}% di pezzi buoni al primo colpo. Quanti passano tutto senza rifare niente?`, `circa ${n0(v)}%`, [`${p}%`, `circa ${n0(v - 17)}%`], 'Le rese si moltiplicano.', 'resa']; },
  r => { const c = [30, 40, 50, 60].sort(() => r() - .5).slice(0, 3), m = Math.max(...c); return [`Tre postazioni impiegano ${c.join(', ')} secondi. Ogni quanto esce un pezzo?`, `ogni ${m} secondi`, [`ogni ${c.reduce((a, b) => a + b, 0)} secondi`, `ogni ${Math.min(...c)} secondi`], 'Decide il collo di bottiglia, cioè la più lenta.', 'herbie']; },
  r => { const p = 3 + Math.floor(r() * 6), m = 10 + 2 * Math.floor(r() * 6), c = 24 + 4 * Math.floor(r() * 4), v = p * m - c; return [`Una persona in più al collo di bottiglia porta ${p} pezzi l'ora in più, a ${m} euro di margine. Costa ${c} euro l'ora. Risultato?`, `${v >= 0 ? '+' : ''}${n0(v)} euro l'ora`, [`+${n0(p * m)} euro l'ora`, `${n0(-c)} euro l'ora`], `${p} per ${m} fa ${p * m}, meno ${c}.`, 'forza']; }];

const FORM = [
  ['Ritmo e flusso', [['Takt', Fo('', 'takt =', ['tempo disponibile', 'pezzi richiesti'])], ['Legge di Little', Fo('', 'attraversamento =', ['pezzi in reparto', 'pezzi usciti nell\'unità di tempo'])], ['Persone necessarie', Fo('', 'persone =', ['lavoro per pezzo', 'takt'])], ['Lotto intero, m postazioni', Fo('', 'tempo = m × lotto × ciclo')], ['Pezzo singolo', Fo('', 'tempo = (m + pezzi − 1) × ciclo')], ['Attesa in coda', Fo('', 'attesa ≈', ['c₁² + c₂²', '2'], '×', ['ρ', '1 − ρ'], '× durata')]]],
  ['Tirare', [['Cartellini kanban', Fo('', 'numero =', ['consumo × ripristino × (1 + sicurezza)', 'pezzi per contenitore'])], ['Lotto economico', Fo('', 'lotto = √(', ['2 × domanda × costo del cambio', 'costo di scorta a pezzo'], ')')], ['Tempo di cambio', Fo('', 'dall\'ultimo pezzo buono del lotto prima al primo pezzo buono del lotto dopo')], ['Livellamento', Fo('', 'giro completo =', ['tempo libero per i cambi', 'somma dei tempi di cambio'], '= giri al giorno')]]],
  ['Qualità', [['Resa complessiva', Fo('', 'resa = r₁ × r₂ × … × rₙ')], ['Limiti di controllo', Fo('', 'media ± 3 × scarto tipo della media')], ['Cp', Fo('', 'Cp =', ['tolleranza', '6 σ'])], ['Cpk', Fo('', 'Cpk =', ['distanza dal limite più vicino', '3 σ'])], ['Un controllo conviene se', Fo('', 'costo del controllo < % difetti × (costo dopo − costo subito)')]]],
  ['Macchine e conti', [['OEE', Fo('', 'OEE = disponibilità × prestazione × qualità')], ['Disponibilità', Fo('', 'disponibilità =', ['tempo fra guasti', 'tempo fra guasti + riparazione'])], ['Rapporto di valore', Fo('', 'valore % =', ['tempo di lavoro', 'tempo di attraversamento'])], ['Costo pieno', Fo('', 'costo = materiale +', ['costi fissi', 'pezzi prodotti'])], ['Persona in più', Fo('', 'conviene se pezzi venduti in più × margine > costo')]]]];

const STORIA = [
  ['1799', 'Whitney e i fucili uguali', 'Eli Whitney promette al governo americano moschetti con parti intercambiabili. La realtà sarà più lenta della promessa, ma l\'idea resta.', 'origini', 0],
  ['1908', 'La Ford T', 'Pezzi precisi, montaggio semplice. Cinque anni dopo, a Highland Park, il telaio comincia a muoversi e il tempo di montaggio crolla.', 'origini', 1],
  ['1911', 'Taylor misura il lavoro', 'Frederick Taylor studia i gesti con il cronometro. Separa chi pensa da chi esegue: è proprio la separazione che Toyota rifiuterà.', 'standard', 0],
  ['1924', 'Due inventori, due idee', 'Sakichi Toyoda completa il telaio che si ferma da solo quando si rompe un filo. Walter Shewhart disegna la prima carta di controllo.', 'jidoka', 1],
  ['1950', 'Il supermercato', 'Eiji Toyoda visita la fabbrica Ford di River Rouge. Taiichi Ohno guarda ai supermercati americani, dove lo scaffale si riempie quando il cliente prende. Nascono le radici del kanban.', 'kanban', 0],
  ['1950', 'Deming in Giappone', 'W. Edwards Deming insegna il controllo statistico agli ingegneri giapponesi. L\'anno dopo nasce un premio con il suo nome.', 'carta', 0],
  ['1961', 'Una legge semplicissima', 'John Little dimostra il legame fra pezzi in attesa, ritmo e tempo. Vale per le fabbriche, gli ospedali e le code alla posta.', 'little', 0],
  ['1969', 'Da quattro ore a tre minuti', 'Shigeo Shingo lavora sul cambio di una pressa da mille tonnellate alla Toyota. Prima un\'ora e mezza, poi tre minuti.', 'smed', 1],
  ['1973', 'La crisi del petrolio', 'Molte aziende giapponesi vanno in rosso, Toyota molto meno. Per la prima volta le altre vogliono capire come fa.', 'origini', 0],
  ['1984', 'NUMMI', 'Toyota e General Motors riaprono insieme una fabbrica californiana considerata fra le peggiori. Quasi le stesse persone, un sistema diverso: qualità fra le migliori degli Stati Uniti. Esce anche «The Goal», con Herbie.', 'persone', 1],
  ['1988', 'La parola «lean»', 'John Krafcik, che aveva lavorato a NUMMI, la usa in un articolo del MIT. Due anni dopo «La macchina che ha cambiato il mondo» la porta ovunque.', 'principi', 0],
  ['1990', 'Muore Taiichi Ohno', 'Lascia un cerchio di gesso sul pavimento: chi ci stava dentro doveva guardare finché non vedeva lo spreco.', 'gemba', 0],
  ['2011', 'Il terremoto', 'Il Giappone si ferma, e con lui molte filiere del mondo. Toyota mappa i suoi fornitori in profondità e chiede scorte dei componenti critici.', 'limiti', 1]];

const LIBRI = [
  ['Per cominciare', [['Eliyahu Goldratt, Jeff Cox', 'The Goal (L\'obiettivo)', 'Un romanzo: una fabbrica, un matrimonio in crisi e un ragazzo lento di nome Herbie. Si legge in un fine settimana.'], ['Taiichi Ohno', 'Lo spirito Toyota', 'Il metodo raccontato da chi lo ha creato, in poche pagine e senza tecnicismi. Einaudi.'], ['James Womack, Daniel Jones, Daniel Roos', 'La macchina che ha cambiato il mondo', 'La ricerca del MIT che ha fatto conoscere la produzione snella.']]],
  ['Per farlo', [['James Womack, Daniel Jones', 'Lean Thinking', 'I cinque principi con molti casi aziendali.'], ['Mike Rother, John Shook', 'Learning to See', 'Come si disegna una mappa del flusso del valore, passo per passo. In inglese.'], ['Shigeo Shingo', 'A Revolution in Manufacturing: The SMED System', 'Lo SMED spiegato da chi l\'ha inventato, con decine di esempi. In inglese.'], ['Hiroyuki Hirano', '5 Pillars of the Visual Workplace', 'Le 5S in tutti i dettagli. In inglese.']]],
  ['Per capire più a fondo', [['Jeffrey Liker', 'Toyota Way', 'I principi di gestione dietro agli strumenti. Hoepli.'], ['Mike Rother', 'Toyota Kata', 'Come si allenano le persone a migliorare. In inglese e in italiano.'], ['John Shook', 'Managing to Learn', 'Un A3 riscritto molte volte, visto dal capo e dal collaboratore. In inglese.'], ['Wallace Hopp, Mark Spearman', 'Factory Physics', 'Code, variabilità, scorte: la matematica di questo corso, molto più avanti. In inglese.'], ['Donald Wheeler', 'Understanding Variation', 'Le carte di controllo spiegate a chi legge rapporti mensili. In inglese.']]]];

const tappa = id => { const l = LEZ.find(x => x.id === id); return `<a href="#${id}">${l ? l.t : ''}</a>`; };
const apre = (h, p) => `<div class="band"><div class="in"><h1>${h}</h1><p>${p}</p>`, nomeP = id => PARTI.find(p => p[0] === id)[1];
const AUD = [['Separare', 'Sul posto c\'è solo quello che serve questa settimana.'], ['Separare', 'Le cose dubbie hanno un cartellino con una data.'], ['Ordinare', 'Ogni attrezzo ha un posto segnato, e un vuoto si nota.'], ['Ordinare', 'Le cose più usate stanno a portata di mano, senza chinarsi.'], ['Ordinare', 'Passaggi, uscite ed estintori sono liberi.'], ['Pulire', 'Pavimento e macchine sono puliti, senza perdite.'], ['Pulire', 'È chiaro chi pulisce che cosa, e quando.'], ['Standardizzare', 'Una foto mostra com\'è il posto quando è a posto.'], ['Standardizzare', 'Una persona nuova capirebbe dove rimettere ogni cosa.'], ['Sostenere', 'L\'ultimo controllo è stato fatto questa settimana.'], ['Sostenere', 'Le anomalie dell\'ultima volta sono state risolte.']];
const A3V = ['Titolo, responsabile, data', 'Perché ne parliamo adesso', 'Situazione di oggi, con i numeri', 'Obiettivo: quanto, entro quando', 'Cause, con i perché', 'Contromisure: chi, che cosa, quando', 'Risultato confrontato con la previsione', 'Che cosa resta da fare, a chi lo raccontiamo'];
const FC = ['Persone', 'Tipo di cambio o di fermo', 'Azione', 'Secondi', 'A macchina ferma o prima?', 'Si può eliminare, preparare prima, semplificare?'];
$('parole').insertAdjacentHTML('beforebegin',
  `<section id="test" hidden>${apre('I test', 'Un test breve per ogni parte, e uno finale con venti domande mescolate. Domande e numeri cambiano ogni volta. Serve a te per capire che cosa ripassare: non è una certificazione.')}<div class="seg" id="tscelta">${Object.keys(TEST).map(p => `<button type="button" data-t="${p}">${nomeP(p)}</button>`).join('')}<button type="button" class="btn" data-t="tutto">Test finale, 20 domande</button></div><div id="tdom"></div><div id="tris" aria-live="polite"></div></div></div></section>`
  + `<section id="soluzioni" hidden>${apre('Casi risolti', 'Otto problemi veri, dalla domanda al risultato. A destra di ognuno c\'è un calcolatore: mettici i numeri del tuo reparto.')}</div></div>${SOL.map((s, i) => `<div class="band sol"><div class="in"><h2>${s[0]}</h2><div><p>${s[1]}</p><ol>${s[2].map(p => `<li>${p}</li>`).join('')}</ol><p>${s[3]}</p><p>Lezione collegata: ${tappa(s[6])}.</p></div><aside data-s="${i}">${s[4].map(v => `<label for="s${i}${v[0]}">${v[1]}: <span class="v"></span></label><input type="range" id="s${i}${v[0]}" data-k="${v[0]}" min="${v[2]}" max="${v[3]}" step="${v[4]}" value="${v[5]}">`).join('')}<output aria-live="polite"></output><p class="n"></p></aside></div></div>`).join('')}</section>`
  + `<section id="esercizi" hidden>${apre('Esercizi', 'Ventisette conti da reparto. Scrivi solo il numero, con la virgola o con il punto: va bene un\'approssimazione entro il 2%. Se ti blocchi, scopri un passo alla volta.')}<p id="punti" aria-live="polite"></p><div id="prog"><i></i></div><div id="exs">${EX.map(e => `<div class="ex" data-e="${e[0]}"><div><p>${e[1]}</p><ol class="passi" hidden>${e[4].map(x => `<li hidden>${x}</li>`).join('')}</ol><div class="seg"><button type="button" class="pss">Mostra un passo</button></div><p>Ripassa: ${tappa(e[5])}</p></div><div><form><input type="text" inputmode="decimal" autocomplete="off" aria-label="La tua risposta" placeholder="${e[3] === 'un numero' ? e[3] : 'in ' + e[3]}"><button>Controlla</button></form><p class="r" aria-live="polite"></p></div></div>`).join('')}</div></div></div></section>`
  + `<section id="strumenti" hidden>${apre('Strumenti da usare in reparto', 'Tre fogli pronti. Quello che scrivi resta su questo dispositivo. Con «Copia» lo porti dove vuoi.')}<h2>Controllo 5S di un posto di lavoro</h2><p>Da 0, per niente, a 4, sempre. Fallo in due, davanti al posto, non a memoria.</p><div id="audit">${AUD.map(([s, d], i) => `<div class="aud"><span><b>${s}.</b> ${d}</span><span class="seg" data-a="${i}">${[0, 1, 2, 3, 4].map(v => `<button type="button" data-v="${v}" aria-label="${d} Voto ${v}">${v}</button>`).join('')}</span></div>`).join('')}</div><p id="arisu" aria-live="polite"></p><h2 style="margin-top:48px">Un A3 da compilare</h2><p>Otto riquadri, un problema solo. Se non ci sta, non è ancora chiaro.</p><div class="a3">${A3V.map((n, i) => `<label>${n}<textarea data-c="a3${i}"></textarea></label>`).join('')}</div><button type="button" class="btn sec" data-copia="a3">Copia l'A3</button><h2 style="margin-top:48px">Foglio per il cambio rapido (SMED)</h2><p>Guarda il filmato di un cambio e scrivi una riga per azione. Poi decidi che cosa farne.</p><div id="smf"></div><div class="seg"><button type="button" class="btn sec" id="smpiu">Aggiungi una riga</button><button type="button" class="btn sec" data-copia="sm">Copia il foglio</button></div><p id="smris" aria-live="polite"></p><p class="dim" id="copd" aria-live="polite"></p></div></div></section>`
  + `<section id="formule" hidden>${apre('Tutto in una pagina', 'Le formule del corso, una accanto all\'altra.')}${FORM.map(([n, f]) => `<h2>${n}</h2><div class="reg">${f.map(([a, b]) => `<div><b>${a}</b>${b}</div>`).join('')}</div>`).join('')}</div></div></section>`
  + `<section id="storia" hidden>${apre('Un po\' di storia', 'Due secoli di idee, da persone che avevano un problema e pochi soldi per risolverlo.')}${STORIA.map(([a, t, x, l, gr]) => `<div class="anno${gr ? ' g' : ''}"><b>${a}</b><div><h3>${t}</h3><p>${x}</p><p>${tappa(l)}</p></div></div>`).join('')}</div></div></section>`);
$('parole').insertAdjacentHTML('afterend', `<section id="libri" hidden>${apre('I libri', 'Dove andare dopo, dal più semplice al più impegnativo. La storia di Herbie, in questo corso, è raccontata con parole nostre e viene da «The Goal».')}<div class="lib">${LIBRI.map(([n, l]) => `<h3>${n}</h3>${l.map(([a, t, d]) => `<div><b>${t}</b><span>${a}</span><small>${d}</small></div>`).join('')}`).join('')}</div></div></div></section>`);

const mem = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };
// ---------- test
let DOM = [], tipo = '';
const mesc = (A, r) => A.map(x => [r(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const nuovo = p => { tipo = p; const r = caso(Date.now() % 1e9), da = p === 'tutto' ? mesc(Object.values(TEST).flat(), r).slice(0, 15) : mesc(TEST[p], r).slice(0, 5), nn = mesc(NUOVE, r).map(f => f(r)).filter(q => p === 'tutto' || LEZ.find(l => l.id === q[4]).parte === p).slice(0, p === 'tutto' ? 5 : 2);
  DOM = mesc([...da.map(q => [q[0], q[1], q[2], q[3]]), ...nn.map(q => [q[0], [q[1], ...q[2]], q[3], q[4]])], r).map(q => ({d: q[0], R: mesc(q[1].map((t, i) => ({t, ok: !i})), r), p: q[2], l: q[3], s: null})); mostra(); };
const mostra = () => { tutti('#tscelta button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === tipo)); $('tris').innerHTML = ''; $('tdom').innerHTML = DOM.map((q, i) => `<div class="dom" data-q="${i}"><p><b>${i + 1}.</b> ${q.d}</p><div class="seg">${q.R.map((x, j) => `<button type="button" data-j="${j}">${x.t}</button>`).join('')}</div><p class="r" style="margin-top:10px" aria-live="polite"></p></div>`).join(''); };
$('tscelta').onclick = e => { const b = e.target.closest('[data-t]'); if (b) nuovo(b.dataset.t); };
$('tdom').onclick = e => { const b = e.target.closest('[data-j]'); if (!b) return; const D = b.closest('.dom'), q = DOM[D.dataset.q]; if (q.s !== null) return; q.s = +b.dataset.j; const ok = q.R[q.s].ok; b.classList.add(ok ? 'si' : 'no'); tutti('button', D).forEach((x, j) => { x.disabled = j !== q.s && !q.R[j].ok; if (q.R[j].ok) x.classList.add('si'); }); D.querySelector('.r').innerHTML = `${ok ? 'Giusto.' : 'Non è così.'} ${q.p} ${ok ? '' : 'Ripassa: ' + tappa(q.l) + '.'}`;
  if (DOM.every(x => x.s !== null)) { const g = DOM.filter(x => x.R[x.s].ok).length, rip = [...new Set(DOM.filter(x => !x.R[x.s].ok).map(x => x.l))]; $('tris').innerHTML = `<div class="prom"><p class="voto">${g} su ${DOM.length}</p><p>${g === DOM.length ? 'Tutto giusto. Prova a spiegarlo a qualcuno: è il test vero.' : g / DOM.length >= .7 ? 'Bene. Restano pochi punti da rivedere.' : 'Vale la pena di ripassare con calma, e magari rifare un gioco.'}</p>${rip.length ? `<p>Da rivedere: ${rip.map(tappa).join(', ')}.</p>` : ''}<button type="button" class="btn" id="rifa">Un altro test, con domande nuove</button></div>`; $('rifa').onclick = () => { nuovo(tipo); $('tscelta').scrollIntoView(); }; } };
window.CORSO_TEST = TEST;

// ---------- calcolatori
tutti('#soluzioni aside').forEach(a => { const S = SOL[a.dataset.s], conto = () => { const s = {}; S[4].forEach((v, i) => { const e = a.querySelectorAll('input')[i]; s[v[0]] = +e.value; a.querySelectorAll('.v')[i].textContent = v[6](+e.value); }); const [n, t] = S[5](s); a.querySelector('output').textContent = n; a.querySelector('.n').textContent = t; }; a.oninput = conto; conto(); });

// ---------- esercizi
const fatti = mem('snella-esercizi') || {}, bz = mem('snella-bozze') || {};
const punti = () => { const n = EX.filter(e => fatti[e[0]]).length; $('punti').textContent = `${n} su ${EX.length} risolti`; $('prog').firstElementChild.style.width = n / EX.length * 100 + '%'; };
tutti('#exs .ex').forEach(d => {
  const e = EX.find(x => x[0] === d.dataset.e), r = d.querySelector('.r'), passi = d.querySelector('.passi'), b = d.querySelector('.pss'), inp = d.querySelector('input'); if (fatti[e[0]]) r.textContent = 'Già risolto.'; if (bz[e[0]]) inp.value = bz[e[0]];
  inp.oninput = () => { bz[e[0]] = inp.value; mem('snella-bozze', bz); };
  b.onclick = () => { passi.hidden = false; const n = passi.querySelector('li[hidden]'); if (n) n.hidden = false; if (!passi.querySelector('li[hidden]')) b.hidden = true; };
  d.querySelector('form').onsubmit = ev => { ev.preventDefault(); let t = inp.value.trim().replace(/\s/g, '').replace('−', '-'); if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t) && e[2] >= 1000) t = t.replace(/\./g, ''); t = t.replace(',', '.'); const v = parseFloat(t); if (!t || !isFinite(v)) { r.textContent = 'Scrivi un numero.'; return; } const ok = Math.abs(v - e[2]) <= Math.abs(e[2]) * .02 + 1e-9; r.textContent = ok ? 'Giusto.' : 'Non ancora. Prova a scoprire un passo.'; if (ok) { fatti[e[0]] = 1; mem('snella-esercizi', fatti); punti(); } };
});
punti();

// ---------- strumenti
const FO = mem('snella-fogli') || {}, salva = () => mem('snella-fogli', FO); FO.a = FO.a || {};
const audit = () => { tutti('#audit .seg').forEach(g => tutti('button', g).forEach(b => b.setAttribute('aria-pressed', String(FO.a[g.dataset.a]) === b.dataset.v))); const V = Object.values(FO.a), n = V.length; if (!n) { $('arisu').textContent = ''; return; } const S = {}; AUD.forEach(([s], i) => { if (FO.a[i] !== undefined) (S[s] = S[s] || []).push(+FO.a[i]); }); const peg = Object.entries(S).map(([k, v]) => [k, v.reduce((a, b) => a + b, 0) / v.length]).sort((a, b) => a[1] - b[1])[0]; $('arisu').innerHTML = `<b>${n0(V.reduce((a, b) => a + +b, 0) / n / 4 * 100)}%</b> con ${n} ${n === 1 ? 'voce' : 'voci'} su ${AUD.length}. ${peg[1] < 4 ? `Comincia da: <b>${peg[0].toLowerCase()}</b>.` : 'Tutto a posto: rifallo fra una settimana.'}`; };
$('audit').onclick = e => { const b = e.target.closest('button'); if (!b) return; FO.a[b.parentNode.dataset.a] = +b.dataset.v; salva(); audit(); }; audit();
const camp = r => tutti('[data-c]', r).forEach(x => { x.value = FO[x.dataset.c] || ''; x.oninput = () => { FO[x.dataset.c] = x.value; salva(); smr(); }; });
const smr = () => { let f = 0, p = 0; for (let i = 0; i < (FO.sm || 4); i++) { const v = parseFloat(String(FO[`sm${i}s`] || '').replace(',', '.')) || 0; FO[`sm${i}q`] === 'prima' ? p += v : f += v; } $('smris').innerHTML = f + p ? `Macchina ferma: <b>${n0(f)} secondi</b>. Spostati a prima: <b>${n0(p)} secondi</b>.` : ''; };
const smf = () => { $('smf').innerHTML = `<div class="scr"><table><tr><th>Azione</th><th>Secondi</th><th>Quando</th><th>Idea: togliere, preparare, semplificare</th></tr>${Array.from({length: FO.sm || 4}, (_, i) => `<tr><td><input type="text" data-c="sm${i}a" aria-label="Azione ${i + 1}"></td><td><input type="text" inputmode="decimal" data-c="sm${i}s" aria-label="Secondi, azione ${i + 1}" style="width:90px"></td><td><select data-c="sm${i}q" aria-label="Quando, azione ${i + 1}"><option value="">a macchina ferma</option><option value="prima">prima</option></select></td><td><input type="text" data-c="sm${i}i" aria-label="Idea, azione ${i + 1}"></td></tr>`).join('')}</table></div>`; camp($('smf')); smr(); };
$('smpiu').onclick = () => { FO.sm = (FO.sm || 4) + 1; salva(); smf(); }; smf(); camp(document.querySelector('.a3'));
tutti('[data-copia]').forEach(b => b.onclick = async () => { const t = b.dataset.copia === 'a3' ? A3V.map((n, i) => `${n}\n${FO['a3' + i] || ''}`).join('\n\n') : 'Azione\tSecondi\tQuando\tIdea\n' + Array.from({length: FO.sm || 4}, (_, i) => [FO[`sm${i}a`] || '', FO[`sm${i}s`] || '', FO[`sm${i}q`] || 'macchina ferma', FO[`sm${i}i`] || ''].join('\t')).join('\n'); try { await navigator.clipboard.writeText(t); b.textContent = 'Copiato'; } catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); b.textContent = ok ? 'Copiato' : 'Copia non riuscita'; } });
}
