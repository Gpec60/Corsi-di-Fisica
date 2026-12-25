// Parti, tabelle, punti da controllare e mappe
'use strict';
const PARTI = [
  ['regole', 'Le regole del corpo', 'Omeostasi, riflessi, membrane, recettori', 'melanzana'],
  ['digestione', 'La digestione', 'Nervi e ormoni, saliva, stomaco, pancreas, fegato, acqua', 'pomodoro'],
  ['macro', 'I macronutrienti', 'Glucidi, fibra, proteine, lipidi, lipoproteine', 'carota'],
  ['ormoni', 'Gli ormoni', 'Tiroide, surrene, insulina, crescita, peso', 'mirtillo'],
  ['idro', 'Vitamine idrosolubili', 'Vitamina C, gruppo B, folato, B12, colina', 'limone'],
  ['lipo', 'Vitamine liposolubili e simili', 'A, D, E, K, carnitina, taurina, fitochimici', 'avocado'],
  ['acqua', 'Acqua e minerali', 'Osmolalità, elettroliti, calcio, magnesio, ferro, microbiota', 'goccia']];

// ---------- tabelle. Ogni riga: [nome, celle..., lezione]
const TAB = {
  vitamine: {n: 'Vitamine', c: ['Vitamina', 'Forma attiva', 'A che cosa serve', 'Carenza', 'Assorbimento', 'LARN 2024, uomini / donne'], r: [
    ['B1, tiamina', 'tiamina pirofosfato (TPP)', 'decarbossilazione ossidativa, transchetolasi', 'beri-beri, Wernicke-Korsakoff', 'duodeno e digiuno, trasporto attivo legato a H⁺', '0,4 mg ogni 1000 kcal', 'carenzeb'],
    ['B2, riboflavina', 'FMN e FAD', 'trasporto di elettroni', 'rara, quasi sempre insieme ad altre', 'trasportatori RFT', '1,6 mg', 'energia'],
    ['B3, niacina (PP)', 'NAD⁺ e NADP⁺', 'trasporto di elettroni nelle deidrogenasi', 'pellagra', 'trasportatore a basse dosi, diffusione ad alte', '18 mg', 'carenzeb'],
    ['B5, pantotenato', 'coenzima A e ACP', 'trasporto di gruppi acilici', 'sindrome dei piedi brucianti', 'SMVT, con Na⁺', '5 mg', 'energia'],
    ['B6, piridossina', 'piridossal fosfato (PLP)', 'transaminazione, eme, neurotrasmettitori', 'rarissima', 'solo dopo aver perso il fosfato', '1,6 / 1,4 mg', 'bsei'],
    ['B7, biotina', 'biotina legata all\'enzima', 'carbossilazioni', 'dermatite, perdita di capelli', 'SMVT, dopo la biotinidasi', '40 µg', 'energia'],
    ['B9, folato', 'tetraidrofolato (THF)', 'trasporto di un carbonio, sintesi del DNA', 'anemia megaloblastica, difetti del tubo neurale', 'PCFT, come monoglutammato', '330 µg', 'folato'],
    ['B12, cobalamina', 'metilcobalamina e adenosilcobalamina', 'omocisteina in metionina, metilmalonil-CoA in succinil-CoA', 'anemia megaloblastica e danno neurologico', 'ileo distale, con il fattore intrinseco', '4 µg', 'b12'],
    ['C, acido ascorbico', 'ascorbato', 'idrossilazione del collagene, antiossidante', 'scorbuto', 'SVCT1 con Na⁺, GLUT per il deidroascorbato', '105 / 85 mg', 'vitc'],
    ['A, retinolo', 'retinale e acido retinoico', 'visione, espressione dei geni', 'emeralopia, xeroftalmia', 'con i grassi, nei chilomicroni', '750 / 650 µg', 'vita'],
    ['D, colecalciferolo', '1,25(OH)₂D, calcitriolo', 'assorbimento di calcio e fosfato', 'rachitismo, osteomalacia', 'con i grassi; per lo più dalla pelle', '15 µg', 'vitd'],
    ['E, α-tocoferolo', 'α-tocoferolo', 'protezione dei lipidi di membrana', 'anemia emolitica, danni neurologici', 'con i grassi: SR-B1, CD36, NPC1L1', '13 / 12 mg', 'vite'],
    ['K, fillochinone', 'idrochinone (forma ridotta)', 'carbossilazione del glutammato', 'emorragie', 'con i grassi: SR-B1, CD36, NPC1L1', '135 / 125 µg', 'vitk']]},
  minerali: {n: 'Minerali', c: ['Minerale', 'Dove si trova', 'A che cosa serve', 'Carenza', 'Come entra', 'LARN 2024, uomini / donne'], r: [
    ['Calcio', '99% nello scheletro', 'osso, contrazione, segnale, coagulazione', 'osteoporosi, osteomalacia, tetania', 'TRPV6 e calbindina; paracellulare se è molto', '950 mg (1100 dopo la menopausa e dai 65 anni)', 'calcio'],
    ['Fosforo', 'osso, ATP, acidi nucleici, membrane', 'energia, tampone, idrossiapatite', 'rara', 'NPT2b; paracellulare se è molto', '550 mg', 'calcio'],
    ['Magnesio', '60% nello scheletro', 'enzimi che usano ATP', 'debolezza, crampi', 'paracellulare nel tenue, TRPM6/7 nel colon', '350 mg', 'magnesio'],
    ['Sodio', 'fuori dalle cellule', 'volume, potenziale, cotrasporti', 'iponatremia', 'cotrasporti e scambiatori', '1,5 g', 'elettroliti'],
    ['Potassio', 'dentro le cellule', 'potenziale di membrana', 'debolezza muscolare, aritmie', 'facile e lento', '4,5 g', 'elettroliti'],
    ['Cloro', 'fuori dalle cellule', 'anione principale, acido gastrico', 'alcalosi (vomito)', 'segue il sodio', '2,3 g', 'elettroliti'],
    ['Ferro', '60-70% nell\'emoglobina', 'trasporto di ossigeno, citocromi', 'anemia microcitica', 'DMT1 come Fe²⁺; l\'eme entra intero', '10 / 18 mg (donne in età fertile)', 'ferro'],
    ['Zinco', 'muscolo e osso', 'cofattore di moltissimi enzimi', 'crescita lenta, infezioni, dermatite', 'intestino tenue', '12 / 9 mg', 'microbiota'],
    ['Selenio', 'nelle selenoproteine', 'glutatione perossidasi, deiodinasi', 'malattia di Keshan (cuore)', 'come selenometionina o selenito', '55 µg', 'microbiota'],
    ['Iodio', 'nella tiroide', 'sintesi di T₃ e T₄', 'gozzo, cretinismo', 'come ioduro, poi NIS nella tiroide', '150 µg', 'tiroide']]},
  ormoni: {n: 'Ormoni', c: ['Ormone', 'Da dove viene', 'Stimolo', 'Effetto principale', 'Tipo'], r: [
    ['Gastrina', 'cellule G, antro', 'peptidi, vago (GRP)', 'più acido gastrico', 'peptidico', 'comando'],
    ['Secretina', 'cellule S, duodeno', 'acido nel duodeno', 'bicarbonato dal pancreas', 'peptidico', 'comando'],
    ['CCK', 'cellule I, duodeno', 'grassi e proteine', 'enzimi pancreatici, contrazione della colecisti, sazietà', 'peptidico', 'comando'],
    ['GIP', 'cellule K, duodeno e digiuno', 'glucosio, grassi, aminoacidi', 'più insulina', 'peptidico', 'comando'],
    ['GLP-1', 'cellule L, ileo', 'glucosio e grassi', 'più insulina, stomaco lento, sazietà', 'peptidico', 'insulina'],
    ['Motilina', 'cellule M, duodeno', 'digiuno', 'complesso motorio migrante', 'peptidico', 'motilita'],
    ['Somatostatina', 'cellule D (δ nel pancreas), ipotalamo', 'acido, glucosio', 'freno su quasi tutto', 'peptidico', 'insulina'],
    ['Ghrelina', 'stomaco', 'stomaco vuoto', 'fame, più GH', 'peptidico', 'peso'],
    ['Leptina', 'adipociti', 'massa grassa', 'sazietà', 'peptidico', 'peso'],
    ['Insulina', 'cellule β', 'glucosio alto', 'glucosio nelle cellule, deposito', 'peptidico', 'insulina'],
    ['Glucagone', 'cellule α', 'glucosio basso', 'glicogenolisi e gluconeogenesi', 'peptidico', 'insulina'],
    ['TSH', 'adenoipofisi', 'TRH', 'più T₃ e T₄', 'peptidico', 'assetiroide'],
    ['T₃ e T₄', 'tiroide, follicoli', 'TSH', 'metabolismo basale, sviluppo', 'amminico', 'tiroide'],
    ['Calcitonina', 'tiroide, cellule C', 'calcio alto', 'abbassa la calcemia', 'peptidico', 'calcio'],
    ['PTH', 'paratiroidi', 'calcio basso', 'alza la calcemia, elimina fosfato', 'peptidico', 'calcio'],
    ['Calcitriolo', 'rene', 'PTH', 'assorbimento di calcio e fosfato', 'derivato del colesterolo', 'vitd'],
    ['FGF23', 'osteociti e osteoblasti', 'fosfato alto', 'riduce calcitriolo e fosfato', 'peptidico', 'calcio'],
    ['ACTH', 'adenoipofisi', 'CRH', 'più cortisolo', 'peptidico', 'cortisolo'],
    ['Cortisolo', 'surrene, zona fascicolata', 'ACTH', 'gluconeogenesi, freno all\'infiammazione', 'steroideo', 'cortisolo'],
    ['Aldosterone', 'surrene, zona glomerulare', 'angiotensina II, K⁺ alto', 'trattiene Na⁺, elimina K⁺', 'steroideo', 'aldosterone'],
    ['Adrenalina', 'midollare del surrene', 'simpatico', 'cuore, bronchi, glicemia', 'amminico', 'cortisolo'],
    ['Vasopressina', 'neuroipofisi', 'osmolalità alta', 'riassorbe acqua', 'peptidico', 'osmosi'],
    ['GH', 'adenoipofisi', 'GHRH, sonno, digiuno', 'crescita (con IGF-1), lipolisi', 'peptidico', 'gh'],
    ['IGF-1', 'fegato', 'GH, se c\'è insulina', 'crescita di cartilagine, osso, muscolo', 'peptidico', 'gh'],
    ['Epcidina', 'fegato', 'ferro alto, infiammazione', 'chiude la ferroportina', 'peptidico', 'epcidina']]}};

// ---------- [argomento, che cosa c'è scritto, che cosa dicono i libri, lezione]
const PUNTI = [
  ['Fattore per la vitamina B12', 'fattore «estrinseco»', 'La cellula parietale secerne il fattore <b>intrinseco</b>. Quello estrinseco è un vecchio nome della B12 stessa.', 'stomaco'],
  ['Somatostatina nello stomaco', 'cellule «T»', 'La producono le cellule <b>D</b>.', 'stomaco'],
  ['Parotidi e paratiroidi', 'scambiate fra loro', '<b>Parotidi</b>: ghiandole salivari. <b>Paratiroidi</b>: producono PTH.', 'saliva'],
  ['Secondo messaggero di Gq', 'EP3', '<b>IP₃</b>, inositolo trifosfato. EP3 è un recettore delle prostaglandine.', 'recettori'],
  ['Recettori di GH e leptina', 'tirosinchinasici', 'Recettori per <b>citochine</b>: la chinasi è JAK2, associata al recettore.', 'recettori'],
  ['Cotrasportatore del cloro', '3 Na⁺, 3 K⁺, 6 Cl⁻', 'Il rapporto è <b>1 Na⁺, 1 K⁺, 2 Cl⁻</b>.', 'pancreas'],
  ['Recettori della CCK', 'CCK1 lega anche la gastrina', '<b>CCK1</b> è selettivo per la CCK. <b>CCK2</b> lega CCK e gastrina.', 'comando'],
  ['Lunghezza del colon', '2,4 metri', 'Circa <b>1,5 metri</b>.', 'motilita'],
  ['GLUT5', 'glucosio e fruttosio', 'Solo <b>fruttosio</b>.', 'zuccheri'],
  ['α-amilasi', 'taglia anche i legami α(1→6)', 'Solo gli <b>α(1→4)</b> interni. Gli α(1→6) li taglia l\'isomaltasi.', 'zuccheri'],
  ['Fegato e insulina', 'usa GLUT4', 'Usa <b>GLUT2</b>, che non dipende dall\'insulina. GLUT4 è di muscolo, cuore e tessuto adiposo.', 'insulina'],
  ['Glucagone', '31 aminoacidi', '<b>29</b> aminoacidi.', 'insulina'],
  ['Stimolo più forte per l\'insulina', 'il glucagone', 'Il <b>glucosio</b>.', 'insulina'],
  ['Neuroni dell\'ipotalamo e cortisolo', 'rilasciano ACTH', 'Rilasciano <b>CRH</b>. L\'ACTH è dell\'adenoipofisi.', 'cortisolo'],
  ['Dove si sintetizzano gli steroidi', 'nel fegato', 'In <b>surrene e gonadi</b> (e placenta). Il fegato li inattiva.', 'classi'],
  ['Proteina che lega la tiroxina', 'TGB', '<b>TBG</b>, thyroxine-binding globulin.', 'tiroide'],
  ['Enzima delle catecolamine', 'CONT', '<b>COMT</b>, catecol-O-metiltransferasi.', 'cortisolo'],
  ['Area ipotalamica laterale', 'rilascia melanina', 'Rilascia <b>MCH</b>, ormone concentrante la melanina, e <b>orexine</b>.', 'peso'],
  ['Metabolismo basale per 70 kg', '2100 kcal', 'Circa <b>1600-1700 kcal</b>. 2100 è la spesa totale di un sedentario.', 'peso'],
  ['Fabbisogno di vitamina B6', '500 mg al giorno', '<b>1,6 mg</b> uomini, <b>1,4 mg</b> donne (LARN 2024). Limite EFSA: 12 mg.', 'bsei'],
  ['Colina', 'interviene come coenzima', 'È un <b>nutriente</b> simile alle vitamine: serve a costruire fosfatidilcolina, acetilcolina e betaina.', 'bsei'],
  ['Sintesi del coenzima A', 'con la cistina', 'Con la <b>cisteina</b>.', 'energia'],
  ['Superossido', 'O•', '<b>O₂•⁻</b>.', 'vitc'],
  ['Fabbisogno di vitamina E', '8 mg al giorno', '<b>13 mg</b> uomini, <b>12 mg</b> donne (LARN 2024).', 'vite'],
  ['Assorbimento della creatina', 'γ-butirrobetaina, TMA, OCTN2', 'Quel testo descrive la <b>carnitina</b>.', 'simili'],
  ['pH del sangue arterioso', '7,33-7,43', '<b>7,35-7,45</b>.', 'elettroliti'],
  ['Tampone del sangue', 'ione carbonato', 'Ione <b>bicarbonato</b>, HCO₃⁻.', 'elettroliti'],
  ['Sodio dentro la cellula', '2 mmol/L', '<b>10-15 mmol/L</b>.', 'elettroliti'],
  ['Solfato', 'SO₄ con tre cariche', '<b>SO₄²⁻</b>, due cariche.', 'elettroliti'],
  ['Magnesio al giorno', '320 e 420 mg', 'Sono valori degli Stati Uniti. LARN 2024: <b>350 mg</b>.', 'magnesio'],
  ['Regolazione del ferro nella cellula', 'IRBP1 e IRBP2', '<b>IRP1 e IRP2</b>. IRBP è una proteina della retina.', 'epcidina'],
  ['TfR1', '«transferrina TFR1»', 'È il <b>recettore</b> della transferrina.', 'epcidina']];

// ---------- mappe: parte: [centro, [ramo, [[foglia, spiegazione, lezione], ...]], ...]
const MAPPE = {
  regole: ['Regole', ['Omeostasi', [['Feedback negativo', 'Riporta il valore verso il punto di riferimento.', 'omeostasi'], ['Feedback positivo', 'Si amplifica fino a un evento, come il parto.', 'omeostasi'], ['Controllo anticipatorio', 'Agisce prima che il valore cambi.', 'omeostasi']]], ['Membrane', [['Diffusione semplice', 'Molecole piccole e apolari, secondo gradiente.', 'membrane'], ['Diffusione facilitata', 'Con una proteina, senza energia.', 'membrane'], ['Attivo primario', 'Consuma ATP, come la Na⁺/K⁺ ATPasi.', 'membrane'], ['Attivo secondario', 'Sfrutta un gradiente già creato, come SGLT1.', 'membrane']]], ['Recettori', [['Canali ionici', 'I più rapidi: millisecondi.', 'recettori'], ['Proteine G', 'cAMP, oppure IP₃ e calcio.', 'recettori'], ['Tirosinchinasici', 'Insulina e IGF-1.', 'recettori'], ['Nucleari', 'Steroidi, T₃, vitamine A e D: cambiano i geni.', 'recettori']]], ['Riflessi', [['Simpatico', 'Attacco o fuga: noradrenalina.', 'riflessi'], ['Parasimpatico', 'Riposo e digestione: acetilcolina.', 'riflessi']]]],
  digestione: ['Digestione', ['Comando', [['Gastrina', 'Cellule G: più acido.', 'comando'], ['Secretina', 'Acido nel duodeno: bicarbonato.', 'comando'], ['CCK', 'Grassi e proteine: enzimi e colecisti.', 'comando'], ['Vago', 'Riflesso lungo e fase cefalica.', 'comando']]], ['Stomaco', [['Cellule parietali', 'HCl e fattore intrinseco.', 'stomaco'], ['Cellule principali', 'Pepsinogeno.', 'stomaco'], ['Istamina', 'Amplifica l\'acido, sui recettori H₂.', 'stomaco']]], ['Pancreas', [['Acini', 'Enzimi e zimogeni.', 'pancreas'], ['Dotti', 'Bicarbonato, con CFTR.', 'pancreas'], ['Enteropeptidasi', 'Accende la tripsina.', 'pancreas']]], ['Fegato', [['Sali biliari', 'Emulsione e micelle.', 'fegato'], ['Circolo enteroepatico', 'L\'ileo recupera il 95% dei sali biliari.', 'fegato'], ['Bilirubina', 'Scarto dell\'eme, coniugata nel fegato.', 'fegato']]], ['Movimento', [['Peristalsi', 'Contrae dietro, rilascia davanti.', 'motilita'], ['Segmentazione', 'Mescola senza spingere.', 'motilita'], ['Complesso migrante', 'Pulizia a digiuno, con la motilina.', 'motilita']]]],
  macro: ['Macronutrienti', ['Glucidi', [['Amilasi', 'Taglia α(1→4).', 'zuccheri'], ['SGLT1', 'Glucosio e galattosio con 2 Na⁺.', 'zuccheri'], ['GLUT5', 'Fruttosio.', 'zuccheri'], ['GLUT2', 'Uscita verso il sangue.', 'zuccheri']]], ['Fibra', [['Insolubile', 'Volume, transito rapido.', 'fibra'], ['Solubile', 'Gel, assorbimento lento.', 'fibra']]], ['Proteine', [['Pepsina', 'Endopeptidasi dello stomaco.', 'proteine'], ['Tripsina', 'Accende gli altri zimogeni.', 'proteine'], ['PEPT1', 'Di- e tripeptidi con H⁺.', 'proteine']]], ['Lipidi', [['Colipasi', 'Ancora la lipasi alla goccia.', 'grassi'], ['Micelle', 'Portano i prodotti ai microvilli.', 'grassi'], ['Chilomicroni', 'Escono nella linfa.', 'grassi']]], ['Lipoproteine', [['VLDL', 'Trigliceridi dal fegato.', 'lipoproteine'], ['LDL', 'Colesterolo ai tessuti.', 'lipoproteine'], ['HDL', 'Colesterolo di ritorno al fegato.', 'lipoproteine']]]],
  ormoni: ['Ormoni', ['Tiroide', [['NIS', 'Fa entrare lo ioduro.', 'tiroide'], ['TPO', 'Attacca lo iodio alla tireoglobulina.', 'tiroide'], ['Deiodinasi', 'Da T₄ a T₃.', 'tiroide'], ['TSH', 'Alto se la tiroide non produce.', 'assetiroide']]], ['Surrene', [['Aldosterone', 'Glomerulare: trattiene Na⁺.', 'aldosterone'], ['Cortisolo', 'Fascicolata: alza la glicemia.', 'cortisolo'], ['Adrenalina', 'Midollare.', 'cortisolo']]], ['Pancreas endocrino', [['Insulina', 'Cellule β.', 'insulina'], ['Glucagone', 'Cellule α.', 'insulina'], ['Peptide C', 'Misura l\'insulina propria.', 'insulina'], ['Incretine', 'GLP-1 e GIP.', 'insulina']]], ['Crescita', [['GHRH', 'Stimola il GH.', 'gh'], ['IGF-1', 'Dal fegato, fa crescere.', 'gh'], ['Acromegalia', 'Troppo GH nell\'adulto.', 'gh']]], ['Peso', [['POMC e CART', 'Sazietà.', 'peso'], ['NPY e AgRP', 'Fame.', 'peso'], ['Leptina', 'Dal grasso: sazietà.', 'peso'], ['Ghrelina', 'Dallo stomaco: fame.', 'peso']]]],
  idro: ['Idrosolubili', ['Energia', [['Tiamina', 'TPP: decarbossilazione ossidativa.', 'energia'], ['Riboflavina', 'FMN e FAD.', 'energia'], ['Niacina', 'NAD⁺ e NADP⁺.', 'energia'], ['Pantotenato', 'Coenzima A.', 'energia'], ['Biotina', 'Porta CO₂.', 'energia']]], ['Sangue e DNA', [['Folato', 'Trasporta un carbonio.', 'folato'], ['B12', 'Fattore intrinseco, ileo.', 'b12']]], ['Aminoacidi', [['Piridossal fosfato', 'Transaminazione.', 'bsei'], ['Colina', 'Acetilcolina e fosfatidilcolina.', 'bsei']]], ['Vitamina C', [['Collagene', 'Idrossila prolina e lisina.', 'vitc'], ['Ferro', 'Riduce Fe³⁺ a Fe²⁺.', 'vitc'], ['Scorbuto', 'Gengive sanguinanti, emorragie.', 'vitc']]], ['Carenze', [['Beri-beri', 'Tiamina.', 'carenzeb'], ['Pellagra', 'Niacina.', 'carenzeb'], ['Anemia perniciosa', 'Manca il fattore intrinseco.', 'b12']]]],
  lipo: ['Liposolubili', ['Vitamina A', [['Retinale', 'Visione.', 'visione'], ['Acido retinoico', 'RAR e RXR.', 'vita'], ['Cellule stellate', 'Deposito nel fegato.', 'vita']]], ['Vitamina D', [['CYP2R1', 'Fegato: 25(OH)D.', 'vitd'], ['CYP27B1', 'Rene: calcitriolo.', 'vitd'], ['Rachitismo', 'Carenza nel bambino.', 'vitd']]], ['Vitamina E', [['α-TTP', 'Sceglie l\'α-tocoferolo nel fegato.', 'vite'], ['Perossidazione', 'La reazione a catena che la vitamina E ferma.', 'vite']]], ['Vitamina K', [['Residui Gla', 'Legano il calcio.', 'vitk'], ['Fattori II, VII, IX, X', 'Coagulazione.', 'vitk'], ['Warfarin', 'Blocca il riciclo.', 'vitk']]], ['Simili', [['Carnitina', 'Acidi grassi nel mitocondrio.', 'simili'], ['Taurina', 'Acidi biliari.', 'simili'], ['Creatina', 'Riserva di fosfato.', 'simili'], ['Polifenoli', 'Fitochimici, non indispensabili.', 'fitochimici']]]],
  acqua: ['Acqua e minerali', ['Acqua', [['Osmolalità', 'Numero di particelle per chilo di solvente.', 'osmosi'], ['Vasopressina', 'Riassorbe acqua.', 'osmosi']]], ['Elettroliti', [['Sodio', 'Fuori dalla cellula.', 'elettroliti'], ['Potassio', 'Dentro la cellula.', 'elettroliti'], ['Bicarbonato', 'Tampone principale.', 'elettroliti']]], ['Calcio', [['PTH', 'Calcio su, fosfato giù.', 'calcio'], ['Calcitriolo', 'Calcio e fosfato su.', 'calcio'], ['TRPV6', 'Ingresso nell\'enterocita.', 'entracalcio'], ['Calbindina', 'Trasporto dentro la cellula.', 'entracalcio']]], ['Magnesio', [['TRPM6 e TRPM7', 'Ingresso nel colon.', 'magnesio'], ['CNNM4', 'Uscita, con il sodio.', 'magnesio']]], ['Ferro', [['DMT1', 'Ingresso come Fe²⁺.', 'ferro'], ['Ferroportina', 'Unica uscita.', 'ferro'], ['Epcidina', 'Fa degradare la ferroportina.', 'epcidina'], ['Transferrina', 'Trasporto nel sangue.', 'ferro']]]]};

// articoli per le domande ricavate dalle tabelle
const ARTI = {}, DARTI = {};
for (const x of 'la Gastrina,la Secretina,la CCK,il GIP,il GLP-1,la Motilina,la Somatostatina,la Ghrelina,la Leptina,l\'Insulina,il Glucagone,il TSH,gli T₃ e T₄,la Calcitonina,il PTH,il Calcitriolo,l\'FGF23,l\'ACTH,il Cortisolo,l\'Aldosterone,l\'Adrenalina,la Vasopressina,il GH,l\'IGF-1,l\'Epcidina'.split(',')) {
  const [, a, n] = x.match(/^(il |la |gli |l')(.*)$/), b = /^[A-Z][a-z]/.test(n) ? n[0].toLowerCase() + n.slice(1) : n;
  ARTI[n] = a + b; DARTI[n] = ({'il ': 'del ', 'la ': 'della ', 'gli ': 'degli ', "l'": "dell'"})[a] + b;
}
