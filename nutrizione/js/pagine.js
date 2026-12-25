// Pagine: ogni funzione riempie <main> e, se serve, restituisce che cosa fare dopo il montaggio
'use strict';
const $ = i => document.getElementById(i), tutti = (q, r = document) => [...r.querySelectorAll(q)];
const parte = id => PARTI.find(p => p[0] === id), lez = id => LEZ.find(l => l.id === id), LETT = 'ABCD';
const TAPPE = PARTI.flatMap(p => [...LEZ.filter(l => l.parte === p[0]).map(l => ({id: l.id, n: l.t, p: p[0], l})), {id: 'esame-' + p[0], n: 'Esame: ' + p[1], p: p[0], e: 1}]);
let VISTE = leggi('viste', {});
const pct = v => Math.round(v * 100) + '%';
const fatte = p => { const A = TAPPE.filter(t => t.p === p); return A.filter(t => VISTE[t.id]).length / A.length; };
const dataIt = t => new Date(t).toLocaleDateString('it-IT', {weekday: 'long', day: 'numeric', month: 'long'});
const senza = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const plur = (n, uno, tanti) => n === 1 ? '1 ' + uno : n + ' ' + tanti;
const PAG = {};

// ---------- domanda con risposta immediata, usata nelle lezioni e nel ripasso
function domande(el, A, fine) {
  let i = 0, g = 0; const uno = () => {
    if (i >= A.length) { el.innerHTML = fine(g, A.length); return; }
    const q = A[i], o = mesc([0, 1, 2, 3]);
    el.innerHTML = chi(`<div class="dom"><p class="dim">Domanda ${i + 1} di ${A.length}</p><p class="d">${q.d}</p><div class="opz">${o.map((k, j) => `<button type="button" data-k="${k}"><b>${LETT[j]}</b><span>${q.r[k]}</span></button>`).join('')}</div><div class="r" aria-live="polite"></div></div>`);
    tutti('.opz button', el).forEach(b => b.onclick = () => { if (el.querySelector('.si')) return; const k = +b.dataset.k, bene = k === 0; if (bene) g++; else b.classList.add('no'); el.querySelector('[data-k="0"]').classList.add('si'); segna(q.id, bene); i++; const r = el.querySelector('.r'); r.innerHTML = chi(`<p><b>${bene ? 'Giusto.' : 'Sbagliato.'}</b> ${q.w}</p><button type="button" class="btn">${i < A.length ? 'Prossima domanda' : 'Fine'}</button>`); const n = r.querySelector('button'); n.onclick = uno; n.focus({preventScroll: true}); }); };
  uno();
}

// ---------- pagina iniziale
PAG.casa = m => {
  const ult = TAPPE.find(t => t.id === VISTE.ultima), n = daRivedere().length, es = leggi('data', null), prima = TAPPE.find(t => !VISTE[t.id]) || TAPPE[0], u = ult || prima;
  const gg = es ? Math.round((new Date(es + 'T00:00') - oggi()) / GIORNO) : null, storia = leggi('storia', []), aperto = leggi('esame', null);
  m.innerHTML = `<section class="hero"><div class="in"><div class="htit"><h1>Nutrizione 1:1</h1><p>Tutto il programma, dal riflesso vagale all'epcidina, per arrivare pronti a un esame a risposta multipla.</p><div class="seg"><a class="btn" href="#${u.id}">${ult ? 'Riprendi' : 'Comincia'}</a><a class="btn sec" href="#simulazione">Simula l'esame</a></div>${ult ? `<p class="dim">Eri a: ${chi(u.n)}</p>` : ''}</div>
<nav class="cassetta" aria-label="Le parti del corso"><div class="asse">${PARTI.map((p, i) => `<a href="#p-${p[0]}" style="--i:${i}" class="p-${p[0]}">${frutto(p[3])}<span>${p[1]}</span><i class="bar" role="img" aria-label="Fatto ${pct(fatte(p[0]))}"><i style="width:${pct(fatte(p[0]))}"></i></i></a>`).join('')}</div></nav></div></section>
<section class="fascia"><div class="in oggi"><div><h2>Oggi</h2>${gg === null ? '<p>Hai già la data dell\'esame? Il corso divide le lezioni che restano fra i giorni a disposizione.</p><a href="#piano">Prepara il piano di studio</a>' : gg < 0 ? '<p>La data dell\'esame è passata.</p><a href="#piano">Cambia data</a>' : `<p>${gg === 0 ? 'L\'esame è <b>oggi</b>. In bocca al lupo.' : `All'esame ${gg === 1 ? 'manca <b>un giorno</b>' : `mancano <b>${gg} giorni</b>`}.`}</p><a href="#piano">Vedi il piano</a>`}</div>
<div><h2>Errori</h2>${n ? `<p><b>${plur(n, 'domanda sbagliata è pronta', 'domande sbagliate sono pronte')}</b> per essere riprovat${n === 1 ? 'a' : 'e'}.</p><a href="#errori">Ripassa gli errori</a>` : '<p>Le domande sbagliate tornano dopo 1, 3, 7 e 16 giorni, finché non le sai.</p><a href="#errori">Come funziona</a>'}</div>
<div><h2>Esami</h2>${aperto ? '<p>Hai un esame iniziato e non consegnato.</p><a href="#esame">Riprendilo</a>' : storia.length ? `<p>Ultimo risultato: <b>${storia[0].voto}/30</b>, ${storia[0].g} giuste su ${storia[0].n}.</p><a href="#risultati">Tutti i risultati</a>` : `<p>${Q.length} domande a quattro opzioni. Un esame breve dopo ogni parte, poi la simulazione completa.</p><a href="#simulazione">Vai alla simulazione</a>`}</div></div></section>
<section class="fascia"><div class="in"><h2>Il programma</h2><div class="prog">${PARTI.map(p => `<div class="p-${p[0]}"><h3><a href="#p-${p[0]}">${p[1]}</a></h3><ol>${TAPPE.filter(t => t.p === p[0]).map(t => `<li><a href="#${t.id}" class="${VISTE[t.id] ? 'fatta' : ''}${t.e ? ' es' : ''}"><span>${chi(t.e ? 'Esame della parte' : t.n)}</span></a></li>`).join('')}</ol></div>`).join('')}<div><h3>Per ripassare</h3><ol>${STRUM.map(s => `<li><a href="#${s[0]}">${s[1]}</a></li>`).join('')}</ol></div></div><p class="firma">by Giuseppe Pecoraro</p></div></section>`;
};
const STRUM = [['fissare', 'Tutto da fissare'], ['tabelle', 'Tabelle da coprire'], ['mappe', 'Mappe mentali'], ['errori', 'Ripasso degli errori'], ['simulazione', 'Simulazione d\'esame'], ['risultati', 'Risultati'], ['punti', 'Punti da controllare negli appunti'], ['piano', 'Piano di studio'], ['fonti', 'Fonti e avvertenze']];

// ---------- apertura di una parte
PAG.parte = (m, id) => {
  const p = parte(id), A = TAPPE.filter(t => t.p === id), s = A.find(t => !VISTE[t.id]) || A[0];
  m.innerHTML = `<section class="aper p-${id}"><div class="in"><div>${frutto(p[3], 'gran')}</div><div><h1>${p[1]}</h1><p>${p[2]}.</p><div class="seg"><a class="btn" href="#${s.id}">${VISTE[A[0].id] ? 'Continua' : 'Comincia'}</a><a class="btn sec" href="#mappe-${id}">Mappa</a><a class="btn sec" href="#esame-${id}">Esame della parte</a></div></div></div></section>
<section class="fascia"><div class="in"><p>${Q.filter(q => q.p === id).length} domande su questa parte. Ne sai già <b>${pct(pronto(id))}</b>.</p><ol class="lista">${A.map(t => `<li><a href="#${t.id}" class="${VISTE[t.id] ? 'fatta' : ''}"><b>${chi(t.e ? 'Esame della parte' : t.n)}</b><span>${chi(t.e ? '20 domande, anche sulle parti precedenti' : t.l.lega)}</span></a></li>`).join('')}</ol></div></section>`;
};

// ---------- lezione
PAG.lezione = (m, l) => {
  const A = Q.filter(q => q.l === l.id), tre = () => pesca(A, Math.min(3, A.length));
  m.innerHTML = `<article class="les p-${l.parte}"><header class="lt"><div class="in"><h1>${chi(l.t)}</h1><p>${chi(l.lega)}</p></div></header><div class="in due"><figure data-f="${l.f}"></figure><div class="txt">${chi(l.x)}<div class="fiss"><h3>Da fissare</h3><ul>${l.k.map(k => `<li>${chi(k)}</li>`).join('')}</ul></div></div></div>
<section class="prova"><div class="in"><h2>Prova subito</h2><div id="pr"></div></div></section></article>`;
  const f = m.querySelector('figure'); SMI[l.f] ? mountSmista(f, l.f) : mountFig(f, l.f);
  const giro = () => domande($('pr'), tre(), (g, n) => `<p class="voto">${g} su ${n}</p><p>Su questa lezione ci sono ${A.length} domande. Le sbagliate tornano nel ripasso degli errori.</p><button type="button" class="btn sec" id="altre">Altre domande</button>`);
  giro(); $('pr').addEventListener('click', e => e.target.id === 'altre' && giro());
};

// ---------- esami
PAG.esamePrima = (m, id) => {
  const p = parte(id), i = PARTI.indexOf(p), S = leggi('storia', []).filter(s => s.p === id);
  m.innerHTML = `<section class="aper p-${id}"><div class="in"><div>${frutto(p[3], 'gran')}</div><div><h1>Esame: ${p[1]}</h1><p>20 domande, quattro opzioni, una sola giusta. ${i ? '15 su questa parte e 5 su quelle già studiate.' : 'Tutte su questa parte. Dalla prossima, cinque domande riprenderanno le parti già studiate.'}</p><p>Le risposte si vedono solo dopo la consegna.</p><div class="seg"><button type="button" class="btn" id="via">Inizia l'esame</button></div></div></div></section>${S.length ? `<section class="fascia"><div class="in"><h2>Tentativi</h2>${tabStoria(S)}</div></section>` : ''}`;
  $('via').onclick = () => { VISTE['esame-' + id] = VISTE['esame-' + id] || 0; scrivi('esame', esameParte(id)); location.hash = '#esame'; };
};
PAG.simulazione = m => {
  const o = {n: 30, min: 30, pen: 0, parti: PARTI.map(p => p[0]), ...leggi('sim', {})};
  const G = (k, V) => `<div class="seg" data-g="${k}">${V.map(([v, n]) => `<button type="button" data-v="${v}">${n}</button>`).join('')}</div>`;
  m.innerHTML = `<section class="fascia prima"><div class="in stretta"><h1>Simulazione d'esame</h1><p>Le regole del tuo esame non sono ancora note: scegli tu numero di domande, tempo e penalità. Quando le saprai, imposta quelle vere.</p>
<h3>Domande</h3>${G('n', [[20, '20'], [30, '30'], [40, '40'], [60, '60'], [100, '100'], [0, 'Tutte, ' + Q.length]])}<h3>Tempo</h3>${G('min', [[0, 'Libero'], [30, '30 minuti'], [45, '45 minuti'], [60, '1 ora'], [90, '1 ora e mezza']])}<h3>Risposta sbagliata</h3>${G('pen', [[0, 'Nessuna penalità'], [.25, '−0,25'], [.33, '−0,33']])}<h3>Parti</h3><div class="seg" id="spar">${PARTI.map(p => `<button type="button" data-p="${p[0]}">${p[1]}</button>`).join('')}</div>
<p class="nota" id="sdet" aria-live="polite"></p><button type="button" class="btn" id="via">Inizia la simulazione</button></div></section>`;
  const agg = () => { tutti('[data-g]').forEach(d => tutti('button', d).forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === o[d.dataset.g]))); tutti('#spar button').forEach(b => b.setAttribute('aria-pressed', o.parti.includes(b.dataset.p))); const disp = Q.filter(q => o.parti.includes(q.p)).length, n = Math.min(o.n || disp, disp); $('sdet').innerHTML = o.parti.length ? `${n} domande${o.min ? `, circa ${it(o.min * 60 / n, 0)} secondi l'una` : ''}. ${o.pen === .25 ? 'Tirare a caso rende quasi nulla: 0,06 punti in media. Se escludi anche una sola opzione, rispondere conviene.' : o.pen ? 'Tirare a caso rende zero in media. Se escludi anche una sola opzione, rispondere conviene.' : 'Senza penalità conviene rispondere sempre, anche a caso.'}` : 'Scegli almeno una parte.'; $('via').disabled = !o.parti.length; scrivi('sim', o); };
  tutti('[data-g] button').forEach(b => b.onclick = () => { o[b.parentNode.dataset.g] = +b.dataset.v; agg(); });
  tutti('#spar button').forEach(b => b.onclick = () => { const p = b.dataset.p; o.parti = o.parti.includes(p) ? o.parti.filter(x => x !== p) : PARTI.map(x => x[0]).filter(x => x === p || o.parti.includes(x)); agg(); });
  $('via').onclick = () => { scrivi('esame', simulazione(o)); location.hash = '#esame'; }; agg();
};
let orologio = 0;
PAG.esame = m => {
  const c = leggi('esame', null); if (!c || c.q.some(([id]) => !QI[id])) { location.replace('#simulazione'); return; }
  m.innerHTML = `<section class="foglio${c.p ? ' p-' + c.p : ''}"><div class="in"><div class="etes"><h1>${c.p ? 'Esame: ' + parte(c.p)[1] : 'Simulazione d\'esame'}</h1><span id="orol" role="timer"></span></div><div class="due2"><div id="edom"></div><aside><div class="num" id="enum"></div><p class="dim" id="esta"></p><button type="button" class="btn" id="cons">Consegna</button><button type="button" class="btn sec" id="lascia">Abbandona</button><p id="conf" aria-live="polite"></p></aside></div></div></section>`;
  const salva = () => scrivi('esame', c), n = c.q.length;
  const dis = () => {
    const [id, o] = c.q[c.i], q = QI[id];
    $('edom').innerHTML = chi(`<p class="dim">Domanda ${c.i + 1} di ${n}</p><p class="d">${q.d}</p><div class="opz" role="radiogroup" aria-label="Risposte">${o.map((k, j) => `<button type="button" role="radio" aria-checked="${c.a[c.i] === k}" data-k="${k}"><b>${LETT[j]}</b><span>${q.r[k]}</span></button>`).join('')}</div><div class="seg"><button type="button" class="btn sec" id="epr"${c.i ? '' : ' disabled'}>Precedente</button><button type="button" id="edu" aria-pressed="${!!c.m[c.i]}">Da rivedere</button><button type="button" class="btn" id="esu"${c.i < n - 1 ? '' : ' disabled'}>Successiva</button></div>`);
    $('enum').innerHTML = c.q.map((_, i) => `<button type="button" data-i="${i}" class="${c.a[i] !== undefined ? 'data' : ''}${c.m[i] ? ' dub' : ''}"${i === c.i ? ' aria-current="true"' : ''} aria-label="Domanda ${i + 1}${c.a[i] !== undefined ? ', con risposta' : ''}${c.m[i] ? ', da rivedere' : ''}">${i + 1}</button>`).join('');
    const r = Object.keys(c.a).length; $('esta').textContent = `${plur(r, 'risposta data', 'risposte date')} su ${n}.`;
    tutti('#edom .opz button').forEach(b => b.onclick = () => { const k = +b.dataset.k; if (c.a[c.i] === k) delete c.a[c.i]; else c.a[c.i] = k; salva(); dis(); $('edom').querySelector(`[data-k="${k}"]`).focus({preventScroll: true}); });
    const va = i => { c.i = clamp(i, 0, n - 1); salva(); dis(); $('conf').textContent = ''; if ($('edom').getBoundingClientRect().top < 60) $('edom').scrollIntoView(); };
    $('epr').onclick = () => va(c.i - 1); $('esu').onclick = () => va(c.i + 1); $('edu').onclick = () => { c.m[c.i] ? delete c.m[c.i] : c.m[c.i] = 1; salva(); dis(); }; tutti('#enum button').forEach(b => b.onclick = () => va(+b.dataset.i));
    PAG.tasto = k => { const j = LETT.indexOf(k.toUpperCase()), jj = j >= 0 ? j : '1234'.indexOf(k); if (jj >= 0) tutti('#edom .opz button')[jj].click(); else if (k === 'ArrowRight') va(c.i + 1); else if (k === 'ArrowLeft') va(c.i - 1); };
  };
  const chiudi = () => { clearInterval(orologio); const r = conto(c); c.q.forEach(([id], i) => c.a[i] !== undefined && segna(id, c.a[i] === 0)); const S = leggi('storia', []); S.unshift({t: Date.now(), dur: Date.now() - c.t0, tipo: c.tipo, p: c.p, pen: c.pen, min: c.min, ...r}); scrivi('storia', S.slice(0, 60)); if (c.p) { VISTE['esame-' + c.p] = 1; scrivi('viste', VISTE); } scrivi('ultimo', c); scrivi('esame', null); location.replace('#esito'); };
  $('cons').onclick = () => { const v = n - Object.keys(c.a).length; if (v && !$('conf').dataset.ok) { $('conf').innerHTML = `${v === 1 ? 'Manca una risposta' : `Mancano ${v} risposte`}. Tocca di nuovo «Consegna» per finire lo stesso.`; $('conf').dataset.ok = 1; return; } chiudi(); };
  $('lascia').onclick = () => { if ($('lascia').dataset.ok) { clearInterval(orologio); scrivi('esame', null); location.replace(c.p ? '#p-' + c.p : '#simulazione'); return; } $('lascia').dataset.ok = 1; $('lascia').textContent = 'Sì, abbandona'; };
  const tic = () => { const e = $('orol'); if (!e) { clearInterval(orologio); return; } const s = Math.floor((Date.now() - c.t0) / 1000), r = c.min ? c.min * 60 - s : s; if (c.min && r <= 0) { chiudi(); return; } const mm = Math.floor(r / 60), ss = String(r % 60).padStart(2, '0'); e.textContent = `${mm}:${ss}`; e.classList.toggle('poco', !!c.min && r < 300); };
  clearInterval(orologio); orologio = setInterval(tic, 1000); tic(); dis();
};
PAG.esito = m => {
  const c = leggi('ultimo', null); if (!c || c.q.some(([id]) => !QI[id])) { location.replace('#risultati'); return; }
  const r = conto(c), P = PARTI.map(p => { const I = c.q.map(([id], i) => [QI[id], i]).filter(([q]) => q.p === p[0]); return [p, I.filter(([, i]) => c.a[i] === 0).length, I.length]; }).filter(x => x[2]), deb = P.filter(x => x[1] / x[2] < .6), sb = c.q.map((x, i) => i).filter(i => c.a[i] !== 0);
  const riga = i => { const [id, o] = c.q[i], q = QI[id], a = c.a[i]; return `<li class="${a === 0 ? 'ok' : 'ko'}"><p class="d">${i + 1}. ${q.d}</p><ul>${o.map((k, j) => `<li class="${k === 0 ? 'si' : k === a ? 'no' : ''}"><b>${LETT[j]}</b> ${q.r[k]}${k === 0 ? ' <em>giusta</em>' : k === a ? ' <em>la tua</em>' : ''}</li>`).join('')}</ul><p>${a === undefined ? '<b>Senza risposta.</b> ' : ''}${q.w} <a href="#${q.l}">Lezione: ${lez(q.l).t}</a></p></li>`; };
  m.innerHTML = chi(`<section class="esito"><div class="in"><h1>${r.g === r.n ? '30 e lode' : r.voto + ' su 30'}</h1><p>${plur(r.g, 'giusta', 'giuste')}, ${plur(r.s, 'sbagliata', 'sbagliate')}, ${plur(r.v, 'senza risposta', 'senza risposta')}. ${c.pen ? `Punti: ${it(r.punti)} su ${r.n}, con ${it(c.pen)} tolti per ogni errore. ` : ''}Il voto è una semplice proporzione: il docente può usare una scala diversa.</p><div class="barre">${P.map(([p, g, n]) => `<div class="p-${p[0]}"><span>${p[1]}</span><i class="bar"><i style="width:${pct(g / n)}"></i></i><b>${g}/${n}</b></div>`).join('')}</div>${deb.length ? `<p>Da ripassare: ${deb.map(x => `<a href="#p-${x[0][0]}">${x[0][1]}</a>`).join(', ')}.</p>` : ''}<div class="seg"><a class="btn" href="#${c.p ? 'esame-' + c.p : 'simulazione'}">Rifai</a>${c.p ? (() => { const n = PARTI[PARTI.indexOf(parte(c.p)) + 1]; return `<a class="btn sec" href="#${n ? 'p-' + n[0] : 'simulazione'}">${n ? 'Prossima parte: ' + n[1] : 'Simulazione completa'}</a>`; })() : ''}</div></div></section>
<section class="fascia"><div class="in stretta"><h2>${sb.length ? 'Che cosa rivedere' : 'Tutto giusto'}</h2>${sb.length ? `<ol class="corr">${sb.map(riga).join('')}</ol>` : ''}<details><summary>Le domande giuste</summary><ol class="corr">${c.q.map((x, i) => i).filter(i => c.a[i] === 0).map(riga).join('')}</ol></details></div></section>`);
};
const tabStoria = S => `<div class="scorri"><table><tr><th>Quando</th><th>Esame</th><th>Voto</th><th>Giuste</th><th>Durata</th></tr>${S.map(s => `<tr><td>${new Date(s.t).toLocaleDateString('it-IT', {day: 'numeric', month: 'short'})}</td><td>${s.p ? parte(s.p)[1] : 'Simulazione'}${s.pen ? `, −${it(s.pen)}` : ''}</td><td><b>${s.voto}/30</b></td><td>${s.g} su ${s.n}</td><td>${Math.max(1, Math.round(s.dur / 6e4))} min</td></tr>`).join('')}</table></div>`;
PAG.risultati = m => {
  const S = leggi('storia', []);
  m.innerHTML = `<section class="fascia prima"><div class="in"><h1>Risultati</h1><p>Quanto sai di ogni parte: conta le domande a cui hai risposto bene almeno una volta e che non sono fra gli errori aperti.</p><div class="barre">${PARTI.map(p => `<div class="p-${p[0]}"><span>${p[1]}</span><i class="bar"><i style="width:${pct(pronto(p[0]))}"></i></i><b>${pct(pronto(p[0]))}</b></div>`).join('')}</div><h2>Esami fatti</h2>${S.length ? tabStoria(S) : '<p>Ancora nessuno. <a href="#simulazione">Prova la simulazione</a>.</p>'}
<h2>Dati</h2><p>I progressi restano solo in questo browser, su questo dispositivo.</p><div class="seg"><button type="button" id="cop">Salva una copia</button><button type="button" id="car">Carica una copia</button><button type="button" id="az">Azzera tutto</button><input type="file" id="fil" accept=".json" hidden></div><p id="dst" aria-live="polite"></p></div></section>`;
  const C = ['mem', 'viste', 'storia', 'data', 'sim'];
  $('cop').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(Object.fromEntries(C.map(k => [k, leggi(k, null)])))], {type: 'application/json'})); a.download = 'nutrizione-progressi.json'; a.click(); };
  $('car').onclick = () => $('fil').click(); $('fil').onchange = async e => { try { const d = JSON.parse(await e.target.files[0].text()); C.forEach(k => k in d && d[k] !== null && scrivi(k, d[k])); MEM = leggi('mem', {}); VISTE = leggi('viste', {}); PAG.risultati(m); $('dst').textContent = 'Copia caricata.'; } catch (x) { $('dst').textContent = 'Il file non è una copia dei progressi.'; } };
  $('az').onclick = () => { if ($('az').dataset.ok) { [...C, 'esame', 'ultimo'].forEach(k => { try { localStorage.removeItem('nut-' + k); } catch (x) { /* niente da togliere */ } }); MEM = {}; VISTE = {}; PAG.risultati(m); return; } $('az').dataset.ok = 1; $('az').textContent = 'Sì, cancella i progressi'; };
};

// ---------- ripasso
PAG.errori = m => {
  const A = daRivedere(), T_ = aperti().length, pr = aperti().map(k => MEM[k][3]).filter(t => t > oggi()).sort()[0];
  m.innerHTML = `<section class="fascia prima"><div class="in stretta"><h1>Ripasso degli errori</h1><p>Una domanda sbagliata torna subito. Se la indovini, ricompare dopo 1, 3, 7 e 16 giorni. Dopo cinque risposte giuste di fila esce dall'elenco. Se sbagli di nuovo, si ricomincia.</p>${A.length ? `<p><b>${plur(A.length, 'domanda pronta', 'domande pronte')}</b> oggi, ${T_} in tutto nell'elenco.</p><div id="pr"></div>` : `<p class="nota">${T_ ? `Per oggi hai finito. La prossima torna ${dataIt(pr)}.` : 'Nessun errore da ripassare. Fai un esame o qualche domanda in fondo a una lezione.'}</p>`}</div></section>`;
  if (A.length) domande($('pr'), mesc(A).slice(0, 20).map(k => QI[k]), (g, n) => `<p class="voto">${g} su ${n}</p><button type="button" class="btn" id="anc">${daRivedere().length ? 'Continua' : 'Finito'}</button>`);
  if (A.length) $('pr').addEventListener('click', e => e.target.id === 'anc' && PAG.errori(m));
};
PAG.fissare = m => { m.innerHTML = chi(`<section class="fascia prima"><div class="in"><h1>Tutto da fissare</h1><p>Tre righe per lezione. Ideale la sera prima, e si può stampare.</p><button type="button" class="btn sec" onclick="print()">Stampa</button><div class="fisst">${PARTI.map(p => `<h2 class="p-${p[0]}">${p[1]}</h2><div>${LEZ.filter(l => l.parte === p[0]).map(l => `<section><h3><a href="#${l.id}">${l.t}</a></h3><ul>${l.k.map(k => `<li>${k}</li>`).join('')}</ul></section>`).join('')}</div>`).join('')}</div></div></section>`); };
PAG.tabelle = (m, q) => {
  q = TAB[q] ? q : 'vitamine'; const t = TAB[q]; let cop = new Set();
  m.innerHTML = `<section class="fascia prima"><div class="in"><h1>Tabelle da coprire</h1><p>Tocca il titolo di una colonna per coprirla, poi prova a dire che cosa c'è. Tocca una casella per scoprirla.</p><div class="seg">${Object.entries(TAB).map(([k, x]) => `<a class="btn sec" href="#tabelle-${k}"${k === q ? ' aria-current="page"' : ''}>${x.n}</a>`).join('')}</div><div class="scorri" id="tt"></div>${q !== 'ormoni' ? '<p class="dim">LARN: livelli di assunzione di riferimento per la popolazione italiana, V revisione, 2024. Valori per adulti.</p>' : ''}</div></section>`;
  const dis = () => { $('tt').innerHTML = chi(`<table class="cop"><thead><tr>${t.c.map((c, i) => `<th>${i ? `<button type="button" data-c="${i}" aria-pressed="${cop.has(i)}">${c}</button>` : c}</th>`).join('')}</tr></thead><tbody>${t.r.map((r, y) => `<tr>${r.slice(0, -1).map((x, i) => i ? `<td${cop.has(i) ? ` class="nasc" tabindex="0" role="button" aria-label="Scopri"` : ''}><span>${x}</span></td>` : `<th scope="row"><a href="#${r[r.length - 1]}">${x}</a></th>`).join('')}</tr>`).join('')}</tbody></table>`); tutti('[data-c]', $('tt')).forEach(b => b.onclick = () => { const i = +b.dataset.c; cop.has(i) ? cop.delete(i) : cop.add(i); dis(); }); };
  $('tt').onclick = e => { const d = e.target.closest('td.nasc'); if (d) { d.classList.remove('nasc'); d.removeAttribute('role'); d.removeAttribute('aria-label'); } }; $('tt').onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('td.nasc')) { e.preventDefault(); e.target.click(); } }; dis();
};
const fonte = k => `<a href="${FONTI[k][1]}" target="_blank" rel="noopener">${FONTI[k][0]}</a>`;
PAG.punti = m => { m.innerHTML = `<section class="fascia prima"><div class="in"><h1>Punti da controllare negli appunti</h1><p>In ${PUNTI.length} punti dispense e appunti non coincidono con le fonti consultate. Alcuni sono refusi, altri valori vecchi. Accanto a ognuno c'è la fonte letta per controllarlo.</p><p>All'esame conta quello che ha detto il docente: prima di correggere gli appunti, chiedi conferma.</p><p class="dim">Fonti consultate il 25 dicembre 2026, quasi tutte in inglese. I link si aprono solo con internet.</p><div class="scorri"><table class="punti"><thead><tr><th>Argomento</th><th>Negli appunti</th><th>Secondo le fonti</th><th>Fonte</th></tr></thead><tbody>${PUNTI.map(p => `<tr><th scope="row"><a href="#${p[3]}">${chi(p[0])}</a></th><td data-t="Negli appunti: ">${chi(p[1])}</td><td data-t="Secondo le fonti: ">${chi(p[2])}</td><td data-t="Fonte: " class="fonte">${p[4].split(' ').map(fonte).join('<br>')}</td></tr>`).join('')}</tbody></table></div></div></section>`; };
PAG.fonti = m => { m.innerHTML = `<section class="fascia prima"><div class="in stretta"><h1>Fonti e avvertenze</h1><p>Il corso segue il programma delle dispense e degli appunti del corso di nutrizione a livello dell'organismo. Testi, figure e domande sono scritti da capo.</p><p>Le domande <b>non</b> sono quelle dell'esame: servono a verificare che tu abbia capito.</p><h3>Valori di riferimento</h3><ul><li>SINU, LARN V revisione, 2024, valori per adulti, dalle tabelle SmartFood dell'Istituto Europeo di Oncologia: smartfood.ieo.it</li><li>EFSA, 2023, livello massimo tollerabile di vitamina B6: 12 mg al giorno per gli adulti.</li></ul><h3>Fonti dei punti da controllare</h3><p>Lette il 25 dicembre 2026 per confrontare i ${PUNTI.length} <a href="#punti">punti da controllare</a>. Il resto del corso segue le dispense e non è stato confrontato riga per riga con queste fonti.</p><ul>${Object.keys(FONTI).map(k => `<li>${fonte(k)}</li>`).join('')}</ul><h3>Che cosa è semplificato</h3><p>Le grandezze delle figure con i cursori sono indicative: mostrano in che direzione cambia una cosa, non quanto. Le curve della glicemia sono d'esempio.</p><p>È materiale di studio, non un consiglio medico o dietetico.</p></div></section>`; };

// ---------- piano di studio
PAG.piano = m => {
  const d = leggi('data', ''), min = new Date(Date.now() + GIORNO).toLocaleDateString('sv');
  let corpo = '';
  if (d) {
    const fine = +new Date(d + 'T00:00'), n = Math.round((fine - oggi()) / GIORNO), R_ = TAPPE.filter(t => !VISTE[t.id]);
    if (n <= 0) corpo = '<p class="nota">La data è passata: scegline un\'altra.</p>'; else {
      const rip = R_.length ? Math.min(Math.max(1, Math.round(n * .2)), n - 1) : n, st = n - rip, G = [];
      for (let i = 0; i < n; i++) { const t = oggi() + i * GIORNO + 36e5 * 3; if (i < st) { const A = R_.slice(Math.round(i * R_.length / st), Math.round((i + 1) * R_.length / st)); G.push([t, A.length ? A.map(x => `<a href="#${x.id}">${chi(x.n)}</a>`).join(', ') : 'Ripasso degli errori']); } else G.push([t, i === n - 1 ? (st || !R_.length ? '<a href="#fissare">Tutto da fissare</a> e <a href="#errori">ultimi errori</a>. Poi riposo.' : R_.map(x => `<a href="#${x.id}">${chi(x.n)}</a>`).join(', ')) : '<a href="#simulazione">Una simulazione</a>, poi <a href="#errori">gli errori</a>']); }
      const q = st ? R_.length / st : 0; corpo = `<p>${R_.length ? `Restano ${plur(R_.length, 'tappa', 'tappe')}: ${st ? `circa ${it(q, 1)} al giorno, e ${plur(rip, 'giorno', 'giorni')} di ripasso alla fine` : 'tutte oggi'}. ${q > 8 ? '<b>È un ritmo pesante</b>: parti dagli esami delle parti e studia solo dove sbagli.' : ''}` : 'Hai visto tutte le tappe: restano simulazioni ed errori.'}</p><table class="piano"><tbody>${G.map(([t, x], i) => `<tr${i ? '' : ' class="ora"'}><th scope="row">${i ? dataIt(t) : 'Oggi'}</th><td>${x}</td></tr>`).join('')}<tr class="es"><th scope="row">${dataIt(fine)}</th><td><b>Esame</b></td></tr></tbody></table>`; } }
  m.innerHTML = `<section class="fascia prima"><div class="in stretta"><h1>Piano di studio</h1><p>Scegli la data: le tappe che non hai ancora aperto si dividono fra i giorni che restano. Il piano si aggiorna da solo.</p><label for="dt">Data dell'esame</label><div class="seg"><input type="date" id="dt" value="${d}" min="${min}">${d ? '<button type="button" id="dno">Togli la data</button>' : ''}</div>${corpo}</div></section>`;
  $('dt').onchange = e => { if (e.target.value) { scrivi('data', e.target.value); PAG.piano(m); } }; if ($('dno')) $('dno').onclick = () => { scrivi('data', ''); PAG.piano(m); };
};

// ---------- ricerca
const piano_ = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[₀-₉]/g, c => PEDICI[c]).replace(/[⁺⁻¹²³]/g, c => APICI[c]);
let INDICE = null;
function cerca(q) {
  if (!INDICE) INDICE = LEZ.map(l => ({l, t: piano_(l.t), x: piano_(senza(l.x) + ' ' + l.k.join(' ')), v: senza(l.x)}));
  const P = piano_(q).split(/\s+/).filter(Boolean); if (!P.length) return [];
  return INDICE.map(e => { let s = 0; for (const p of P) { const a = e.t.includes(p) ? 12 : 0, n = Math.min(6, e.x.split(p).length - 1); if (!a && !n) return null; s += a + n; } const i = e.x.indexOf(P[0]); return {l: e.l, s, f: i < 0 ? e.l.lega : (i > 50 ? '…' : '') + e.v.slice(Math.max(0, i - 50), i + 90).replace(/\s+([.,;:])/g, '$1') + '…'}; }).filter(Boolean).sort((a, b) => b.s - a.s).slice(0, 8);
}
