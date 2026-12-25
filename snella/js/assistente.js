// Assistente: risponde alle domande sulla lezione e inventa casi per giochi e test. C'è solo dove la pagina può chiamare Claude.
'use strict';
(async () => {
  if (!window.claude || !claude.use) return; let chiedi; try { chiedi = await claude.use('sample'); } catch (e) { return; } if (!chiedi) return;
  const bt = $('assb'), P = document.createElement('div'); bt.hidden = false; P.id = 'ass'; P.hidden = true; P.setAttribute('role', 'dialog'); P.setAttribute('aria-label', 'Assistente del corso');
  P.innerHTML = '<div><span>Assistente</span><button type="button" class="ch">Chiudi</button></div><div class="conv" aria-live="polite"></div><div class="pro"></div><form><input type="text" autocomplete="off" aria-label="La tua domanda" placeholder="Chiedi qualcosa"><button>Invia</button></form><small class="dim">Può sbagliare: per i numeri fidati del corso.</small>'; document.body.append(P);
  const C = P.querySelector('.conv'), I = P.querySelector('input'), B = P.querySelector('form button'); let storia = [], stop = null;
  const riga = (t, c) => { const p = document.createElement('p'); if (c) p.className = c; p.textContent = t; C.append(p); C.scrollTop = 1e6; return p; };
  const lez = () => window.TAPPA && TAPPA.l, spoglia = h => (h || '').replace(/\{\{\w+\|?([^}]*)\}\}/g, '$1').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 3500);
  const pronte = () => { const l = lez(), G = l && GIOCHI.find(x => x.id === l.id), Q = G ? ['Inventa una variante nuova di questo gioco', 'Inventa un cliente buffo e un imprevisto', 'Dammi tre domande per la discussione finale'] : ['Spiegamelo con un altro esempio', 'Fammi un esempio per il mio mestiere: ', 'Fammi una domanda nuova su questa lezione']; P.querySelector('.pro').innerHTML = ''; Q.forEach(q => { const b = document.createElement('button'); b.type = 'button'; b.textContent = q.replace(/: $/, '…'); b.onclick = () => { if (q.endsWith(': ')) { I.value = q; I.focus(); } else invia(q); }; P.querySelector('.pro').append(b); }); };
  async function invia(q) {
    if (stop || !q.trim()) return; REGIA.ferma(); riga(q, 'io'); const r = riga('Sto pensando…'), l = lez(); I.value = ''; B.textContent = 'Ferma'; stop = new AbortController();
    const ctx = `Sei l'assistente di un corso italiano di produzione snella (Lean Manufacturing). Rispondi in italiano corretto e semplice, dando del tu, in meno di 150 parole, con un esempio pratico quando serve. Scrivi testo semplice, senza simboli di formattazione. Metti il termine inglese fra parentesi alla prima occorrenza, come "collo di bottiglia (bottleneck)". Lo SMED mira al tempo minimo possibile e riguarda anche la preparazione dell'area. Se inventi un gioco o una domanda, usa solo materiali semplici e dai anche la soluzione. Se non sai qualcosa, dillo. ${l ? `Lezione aperta: "${l.t}". Testo della lezione: ${spoglia(l.sem)} ${spoglia(l.com)}` : 'La persona non è in una lezione precisa.'}\n\nConversazione finora:\n${storia.slice(-6).join('\n')}\nPersona: ${q}\nAssistente:`;
    try { const x = await chiedi(ctx, {cache: false, signal: stop.signal, onText: t => { r.textContent = typeof t === 'string' ? t : t.text; C.scrollTop = 1e6; }}); r.textContent = x.text + (x.truncated ? ' […]' : ''); storia.push('Persona: ' + q, 'Assistente: ' + x.text); }
    catch (e) { if (e && e.code === 'not_granted') { r.textContent = 'L\'assistente non è attivo per te. Il corso funziona lo stesso.'; bt.hidden = true; } else if (e && e.code === 'rate_limited') r.textContent = 'Troppe domande in poco tempo. Riprova fra un minuto.'; else if (e && e.name === 'AbortError' || e && e.code === 'aborted') r.textContent = 'Fermato.'; else r.textContent = 'Non sono riuscito a rispondere. Riprova.'; }
    stop = null; B.textContent = 'Invia';
  }
  P.querySelector('form').onsubmit = e => { e.preventDefault(); if (stop) stop.abort(); else invia(I.value); };
  bt.onclick = () => { P.hidden = !P.hidden; if (!P.hidden) { pronte(); I.focus(); } }; P.querySelector('.ch').onclick = () => { P.hidden = true; bt.focus(); }; addEventListener('hashchange', () => { if (!P.hidden) setTimeout(pronte); });
  P.onkeydown = e => { if (e.key === 'Escape') { P.hidden = true; bt.focus(); } };
})();
