// Dizionario: le parole del percorso semplice, nell'ordine in cui si incontrano. Nei testi {{chiave}} o {{chiave|parola}} apre la spiegazione.
'use strict';
for (const [k, n, d, w] of [
  ['pressione', 'Pressione, p', 'La forza con cui un fluido spinge su una parete, divisa per l\'area. Spinge sempre dritto contro la parete, e da ogni lato uguale.', 'spinta'],
  ['pascal', 'Pascal', 'L\'unità della pressione: un newton su un metro quadrato. L\'aria al livello del mare spinge con circa centomila.', 'spinta'],
  ['densita', 'Densità, ρ', 'La massa di un metro cubo. Acqua: mille chili. Aria: poco più di uno.', 'litro'],
  ['portata', 'Portata, Q', 'Quanto fluido passa da una sezione in un secondo. È l\'area per la velocità.', 'dito'],
  ['campo', 'Campo di velocità, u', 'Una freccia in ogni punto: dice dove va e quanto corre il fluido che si trova lì.', 'frecce'],
  ['lineacorrente', 'Linea di corrente', 'Una curva che in ogni punto segue le frecce della velocità. Dove due linee si avvicinano, il fluido corre.', 'frecce'],
  ['baricentro', 'Baricentro', 'Il punto in cui si può pensare concentrato tutto il peso di un corpo.', 'nave'],
  ['tensione', 'Tensione superficiale, γ', 'L\'energia che costa ogni metro quadrato di superficie di un liquido. Si comporta come una pelle tesa.', 'bolle'],
  ['divergenza', 'Divergenza', 'Quanto fluido esce in più da una scatolina rispetto a quanto ne entra. Se il fluido non si comprime, è zero ovunque.', 'strozzo'],
  ['vorticita', 'Vorticità, ω', 'Quanto il fluido ruota su se stesso in un punto: il doppio della velocità con cui girerebbe una rotellina messa lì.', 'ruota'],
  ['viscosita', 'Viscosità, μ', 'L\'attrito interno di un fluido: quanto uno strato trascina quello accanto. Divisa per la densità si chiama ν, e dice quanto in fretta il movimento si diffonde.', 'viscosita'],
  ['reynoldsp', 'Numero di Reynolds, Re', 'Velocità per grandezza, diviso ν. Se è grande vince l\'inerzia, se è piccolo vince l\'attrito.', 'reynolds'],
  ['stratop', 'Strato limite', 'Il velo sottile vicino a una parete dove il fluido passa da fermo a tutta velocità. Lì dentro l\'attrito conta sempre.', 'strato'],
  ['distaccop', 'Distacco', 'Quando la corrente non segue più la parete e lascia dietro una scia di vortici a bassa pressione.', 'stacca'],
  ['coriolisp', 'Effetto Coriolis', 'Su un pianeta che gira, tutto quello che si muove a lungo sembra deviare: a destra nell\'emisfero nord, a sinistra in quello sud.', 'ciclone'],
  ['laminarep', 'Moto laminare', 'Un fluido che scorre a strati ordinati, senza mescolarsi.', 'transizione'],
  ['turbolentop', 'Moto turbolento', 'Un fluido pieno di vortici di ogni misura, che cambiano di continuo e non si ripetono mai uguali.', 'transizione'],
  ['orizzontep', 'Orizzonte', 'Un confine che si attraversa in un verso solo. Di là, nessun segnale riesce più a tornare.', 'sordo'],
]) parola(k, n, d, w);
