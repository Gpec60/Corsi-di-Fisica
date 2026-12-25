// Il lettore della lezione: avvia, ferma, indietro, avanti, da capo. Voce e figura vanno insieme.
// La voce è facoltativa: window.VOCE = {ha(chiave), suona(chiave, {velocita, fine, errore}), ferma(), riprendi(), annulla()}
'use strict';
const REGIA = {};
{
  const pulito = s => s.replace(/\s+/g, ' ').trim(), impronta = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); return (h >>> 0).toString(16).padStart(8, '0').slice(0, 4); };
  const punto = s => /[.!?:;]$/.test(s) ? s : s + '.';
  // il testo di un pezzo di pagina, come va detto
  const detto = e => {
    if (e.dataset.voce) return punto(e.dataset.voce);
    if (e.matches('table')) { const R = tutti('tr', e).map(r => [...r.children].map(c => pulito(c.textContent))), th = e.querySelector('th'); return (th ? R.slice(1) : R).map(r => punto(r[0] + (r.length > 1 ? ': ' + r.slice(1).filter(Boolean).join('; ') : ''))).join(' '); }
    return punto(pulito(e.textContent));
  };
  // passi di una lezione in un percorso: {el, testo, guida}
  REGIA.passi = (l, via) => {
    const B = $(l.id), T_ = l.com ? B.querySelector('.txt.' + (via === 'sem' ? 'fac' : 'com')) : B.querySelector('.txt'), P = [], tit = l.com ? (via === 'sem' ? l.t : l.tc || l.t) : l.t;
    P.push({el: B.querySelector('.lega'), testo: punto(tit) + ' ' + l.lega});
    const guida = () => (FIG[l.f].g || []).forEach((q, i) => P.push({guida: i, testo: punto(pulito(q[0].replace(/<[^>]+>/g, '')))})); if (!l.poi) guida();
    let tit3 = null; const agg = (el, extra = '') => { P.push({el, testo: (tit3 ? punto(pulito(tit3.textContent)) + ' ' : '') + extra + detto(el), tit: tit3}); tit3 = null; };
    const gira = r => { for (const e of r.children) { if (e.matches('.dim,details,.scheda,.app')) continue; if (e.matches('h3')) { tit3 = e; continue; } if (e.matches('ul,ol') && !e.dataset.voce) { [...e.children].forEach(x => agg(x)); continue; } if (e.matches('.prova')) { const p = e.querySelector('p'); P.push({el: p, testo: 'Una domanda. ' + punto(pulito(p.textContent)), ultima: 1}); continue; } if (e.matches('div,aside') && !e.matches('.fo')) { gira(e); continue; } agg(e); } };
    gira(T_); if (l.poi) { guida(); gira(B.querySelector('.txt.dopo')); } const V = l.com ? via : 'uno';
    P.forEach((p, i) => { p.testo = p.testo.replace(/([.:;!?»])\./g, '$1'); p.chiave = `${l.id}-${V}-${String(i).padStart(2, '0')}-${impronta(p.testo)}`; }); return P;
  };
  const VEL = [.85, 1, 1.15, 1.3];
  let S = null; // lezione in corso
  const ic = {via: '<path d="M7 4v16l13-8z"/>', fer: '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>', ind: '<path d="M19 5v14l-9-7zM5 5h3v14H5z"/>', ava: '<path d="M5 5v14l9-7zM16 5h3v14h-3z"/>', voce: '<path d="M4 9v6h4l5 4V5L8 9zM15.5 8.2a5 5 0 0 1 0 7.6l1 1.2a6.6 6.6 0 0 0 0-10z"/>', zitta: '<path d="M4 9v6h4l5 4V5L8 9zM16 9.4 17.4 8l2 2 2-2L22.8 9.4l-2 2 2 2-1.4 1.4-2-2-2 2L16 13.4l2-2z"/>', capo: '<path d="M12 5a7 7 0 1 1-6.7 5H2l4.5-5L11 10H7.4A5 5 0 1 0 12 7z"/>'}, svg = k => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">${ic[k]}</svg>`;
  const tempo = p => 900 + p.testo.length * 84;
  const fig = () => { const c = S.B.querySelector('figure canvas'); return c && c._f; };
  const conta = () => { if (!S) return; const n = S.P.length, i = S.i; S.L.querySelector('.bar i').style.width = (S.fine ? 100 : Math.max(0, i) / n * 100) + '%'; S.L.querySelector('.dv').textContent = i < 0 ? `${n} passi` : S.fine ? 'finito: rispondi alla domanda' : `passo ${i + 1} di ${n}`; const b = S.L.querySelector('[data-r=via]'); b.innerHTML = S.va ? svg('fer') + '<span>Ferma</span>' : svg('via') + `<span>${S.i < 0 || S.fine ? 'Avvia<i> la lezione</i>' : 'Riprendi'}</span>`; b.setAttribute('aria-pressed', !!S.va); };
  // porta in vista il passo che si legge, sotto la barra del lettore
  const evid = () => { tutti('.leggo', S.B).forEach(e => e.classList.remove('leggo')); const p = S.P[S.i]; if (!p) return; const gu = p.guida !== undefined, e = gu ? S.B.querySelector('.guida') : p.el; if (!e) return; if (!e.matches('.lega')) e.classList.add('leggo'); if (e.matches('.lega')) { scrollTo({top: 0, behavior: still ? 'auto' : 'smooth'}); return; } const r = e.getBoundingClientRect(), alto = S.L.getBoundingClientRect().height + document.querySelector('header').offsetHeight + 12, giu = gu ? S.B.querySelector('figure canvas').getBoundingClientRect().bottom : r.bottom; if (r.top < alto || giu > innerHeight - 70) scrollTo({top: scrollY + r.top - (gu ? alto : innerHeight * .3), behavior: still ? 'auto' : 'smooth'}); };
  const spegni = () => { clearTimeout(S.tm); S.tm = 0; if (S.voce && window.VOCE) VOCE.annulla(); S.voce = 0; };
  const parti = () => {
    const p = S.P[S.i], mio = S, giro = ++S.giro, dopo = () => { if (S === mio && S.giro === giro && S.va) setTimeout(() => S === mio && S.giro === giro && S.va && vai(S.i + 1), 350); };
    const f = fig(); if (p.guida !== undefined && f && f.passo) f.passo(p.guida); evid(); conta(); S.t0 = Date.now(); S.resta = tempo(p) / S.vel;
    const muto = () => { S.voce = 0; S.tm = setTimeout(dopo, S.resta); };
    if (window.VOCE && VOCE.ha(p.chiave)) { S.voce = 1; VOCE.suona(p.chiave, {velocita: S.vel, fine: dopo, errore: () => { if (S === mio && S.giro === giro && S.va) muto(); }}); } else muto();
  };
  const congela = v => { const f = fig(); if (f && f.congela) f.congela(v); };
  const vai = i => { spegni(); S.fine = i >= S.P.length; if (S.fine) { S.va = 0; S.i = S.P.length - 1; conta(); return; } S.i = Math.max(0, i); S.va = 1; congela(false); parti(); };
  const ferma = () => { S.va = 0; if (S.voce) VOCE.ferma(); else { clearTimeout(S.tm); S.resta = Math.max(400, S.resta - (Date.now() - S.t0)); } congela(true); conta(); };
  const riprendi = () => { S.va = 1; congela(false); conta(); if (S.voce) VOCE.riprendi(); else { const mio = S, giro = S.giro; S.t0 = Date.now(); S.tm = setTimeout(() => S === mio && S.giro === giro && S.va && vai(S.i + 1), S.resta); } };
  // la voce si spegne senza fermare la lezione, e la scelta resta per quelle dopo
  let muta = false; try { muta = localStorage.getItem('snella-muta') === '1'; } catch (e) { /* voce accesa */ } if (window.VOCE && VOCE.silenzio) VOCE.silenzio(muta);
  const scriviVoce = b => { b.innerHTML = svg(muta ? 'zitta' : 'voce') + `<span>${muta ? 'Voce spenta' : 'Voce accesa'}</span>`; b.setAttribute('aria-pressed', !muta); b.title = muta ? 'Riaccendi la voce' : 'Spegni la voce, la lezione va avanti'; };
  const zittisci = () => { muta = !muta; if (window.VOCE && VOCE.silenzio) VOCE.silenzio(muta); try { localStorage.setItem('snella-muta', muta ? '1' : '0'); } catch (e) { /* vale solo adesso */ } if (S) tutti('.vo', S.L).forEach(scriviVoce); };
  REGIA.ferma = () => { if (S && S.va) ferma(); };
  REGIA.chiudi = () => { if (!S) return; S.va = 0; spegni(); S.giro++; tutti('.leggo', S.B).forEach(e => e.classList.remove('leggo')); congela(false); S.L.innerHTML = ''; S = null; };
  REGIA.apri = (l, via) => {
    REGIA.chiudi(); const B = $(l.id), L_ = B.querySelector('.lett'), P = REGIA.passi(l, via); let vel = 1; try { vel = +localStorage.getItem('snella-vel') || 1; } catch (e) { /* velocità normale */ }
    S = {l, B, L: L_, P, i: -1, va: 0, giro: 0, vel, voce: 0};
    // la voce della lezione si carica poco dopo l'apertura, così la prima frase parte subito
    const mio = S; setTimeout(() => { if (S === mio && window.VOCE && VOCE.prepara && P[0]) VOCE.prepara(P[0].chiave); }, 600);
    L_.innerHTML = `<div class="lcom"><button type="button" class="pri" data-r="via"></button><button type="button" data-r="ind" aria-label="Indietro di un passo">${svg('ind')}</button><button type="button" data-r="ava" aria-label="Avanti di un passo">${svg('ava')}</button><button type="button" data-r="capo" aria-label="Da capo">${svg('capo')}</button><button type="button" data-r="vel" aria-label="Velocità"></button>${P.some(p => window.VOCE && VOCE.silenzio && VOCE.ha(p.chiave)) ? '<button type="button" class="vo" data-r="voce"></button>' : ''}<span class="dv" aria-live="polite"></span></div><div class="bar"><i></i></div>`;
    const tv = () => L_.querySelector('[data-r=vel]').textContent = it(S.vel, 2) + '×'; tv(); conta(); tutti('.vo', L_).forEach(scriviVoce);
    L_.onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; const r = b.dataset.r;
      if (r === 'via') { if (S.va) ferma(); else if (S.i < 0 || S.fine) vai(0); else riprendi(); }
      if (r === 'voce') zittisci();
      if (r === 'ind') vai(S.i - 1); if (r === 'ava') vai(S.i + 1); if (r === 'capo') vai(0);
      if (r === 'vel') { S.vel = VEL[(VEL.indexOf(S.vel) + 1) % VEL.length]; try { localStorage.setItem('snella-vel', S.vel); } catch (x) { /* vale solo adesso */ } tv(); if (S.va) { spegni(); parti(); } else if (S.i >= 0) S.resta = tempo(S.P[S.i]) / S.vel; } };
    L_.querySelector('.bar').onclick = e => { const r = e.currentTarget.getBoundingClientRect(); vai(Math.floor((e.clientX - r.left) / r.width * S.P.length)); };
  };
  addEventListener('keydown', e => { if (!S || S.i < 0 || e.target.closest('input,textarea,button,a,select,[role=dialog]')) return; if (e.key === ' ') { e.preventDefault(); S.va ? ferma() : riprendi(); } if (e.key === 'ArrowLeft') vai(S.i - 1); if (e.key === 'ArrowRight') vai(S.i + 1); });
  // chi tocca la figura mentre la lezione va, la ferma: vuol dire che sta provando
  document.addEventListener('pointerdown', e => { if (S && S.va && e.target.closest('figure input,figure canvas,figure button')) { ferma(); congela(false); } });
}
