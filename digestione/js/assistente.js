// Assistente: risponde sulla lezione aperta e fa l'interrogazione. C'è solo dove la pagina può chiamare Claude, e si può escludere.
'use strict';
(async () => {
  const riq = $('assriq'), stato = $('assstato'), int = $('assint'), bt = $('assb');
  if (!window.claude || !claude.use) return; let chiedi; try { chiedi = await claude.use('sample'); } catch (e) { return; } if (!chiedi) return;
  let acceso = true; try { acceso = localStorage.getItem('dig-assistente') !== 'no'; } catch (e) { /* resta acceso */ }
  const P = document.createElement('div'); P.id = 'ass'; P.hidden = true; P.setAttribute('role', 'dialog'); P.setAttribute('aria-label', 'Assistente del corso');
  P.innerHTML = '<div><span>Assistente</span><button type="button" class="esc">Escludi</button><button type="button" class="ch">Chiudi</button></div><div class="conv" aria-live="polite"></div><div class="pro"></div><form><input id="assdom" type="text" autocomplete="off" aria-label="La tua domanda" placeholder="Chiedi qualcosa"><button>Invia</button></form><small class="dim">Può sbagliare. Serve per studiare, non per avere consigli medici.</small>'; document.body.append(P);
  const C = P.querySelector('.conv'), I = P.querySelector('input'), B = P.querySelector('form button'); let storia = [], stop = null;
  // acceso o escluso: la scelta resta su questo dispositivo
  const metti = v => { acceso = v; try { localStorage.setItem('dig-assistente', v ? 'si' : 'no'); } catch (e) { /* vale finché la pagina è aperta */ } bt.hidden = !v; if (!v) { P.hidden = true; if (stop) stop.abort(); } stato.textContent = v ? 'L\'assistente è attivo: risponde sulla lezione aperta e ti interroga.' : 'L\'assistente è escluso. Il corso è completo anche senza.'; int.textContent = v ? 'Escludi l\'assistente' : 'Attiva l\'assistente'; };
  riq.hidden = false; int.onclick = () => metti(!acceso); metti(acceso);
  const riga = (t, c) => { const p = document.createElement('p'); if (c) p.className = c; p.textContent = t; C.append(p); C.scrollTop = 1e6; return p; };
  const lez = () => window.TAPPA && TAPPA.l, spoglia = h => (h || '').replace(/\{\{\w+\|([^}]*)\}\}/g, '$1').replace(/\{\{(\w+)\}\}/g, (_, k) => DIZ[k] ? DIZ[k].nome : k).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 4500);
  const pronte = () => { const Q = window.SEZIONE === 'mappe' ? ['Interrogami su questa mappa', 'Collega fra loro due rami della mappa'] : lez() ? ['Interrogami su questa lezione', 'Spiegamelo con un altro esempio', 'Dammi un trucco per ricordarlo'] : ['Interrogami sulle tre fasi della secrezione gastrica', 'Che differenza c\'è fra riflesso lungo e corto?']; P.querySelector('.pro').innerHTML = ''; Q.forEach(q => { const b = document.createElement('button'); b.type = 'button'; b.textContent = q; b.onclick = () => invia(q); P.querySelector('.pro').append(b); }); };
  async function invia(q) {
    if (stop || !q.trim()) return; riga(q, 'io'); const r = riga('Sto pensando…'), l = lez(); I.value = ''; B.textContent = 'Ferma'; stop = new AbortController();
    const M = window.SEZIONE === 'mappe' && window.MAPPA_ORA ? MAPPA_ORA() : null;
    const ctx = `Sei l'assistente di un corso italiano di fisiologia dell'apparato digerente, per chi studia medicina, scienze infermieristiche o biologia. Rispondi in italiano corretto e semplice, dando del tu, in meno di 150 parole. Scrivi testo semplice, senza simboli di formattazione. Se ti chiede di essere interrogato, fai una sola domanda alla volta e aspetta la risposta; poi di' se è giusta, correggi in una o due frasi, e fai la domanda seguente. Se i libri danno numeri diversi, dillo. Se non sai qualcosa, dillo. Non fare diagnosi e non dare consigli di cura: se la persona parla di un proprio disturbo, invitala a sentire un medico. ${l ? `Lezione aperta: "${l.t}". Testo: ${spoglia(l.sem)} ${spoglia(l.com)}` : M ? `Mappa mentale aperta: ${M[0]}. Rami: ${M.slice(1).map(x => x[0] + ': ' + x[1].map(f => f[0] + ' (' + f[1] + ')').join('; ')).join(' | ')}` : 'La persona non è in una lezione precisa.'}\n\nConversazione finora:\n${storia.slice(-10).join('\n')}\nPersona: ${q}\nAssistente:`;
    try { const x = await chiedi(ctx, {cache: false, signal: stop.signal, onText: t => { r.textContent = typeof t === 'string' ? t : t.text; C.scrollTop = 1e6; }}); r.textContent = x.text + (x.truncated ? ' […]' : ''); storia.push('Persona: ' + q, 'Assistente: ' + x.text); }
    catch (e) { const c = e && e.code; if (c === 'not_granted') { r.textContent = 'L\'assistente non è attivo per te. Il corso funziona lo stesso.'; bt.hidden = true; } else if (c === 'rate_limited') r.textContent = 'Troppe domande in poco tempo. Riprova fra un minuto.'; else if (e && e.name === 'AbortError' || c === 'aborted') r.textContent = 'Fermato.'; else r.textContent = 'Non sono riuscito a rispondere. Riprova.'; }
    stop = null; B.textContent = 'Invia';
  }
  P.querySelector('form').onsubmit = e => { e.preventDefault(); if (stop) stop.abort(); else invia(I.value); };
  bt.onclick = () => { P.hidden = !P.hidden; if (!P.hidden) { pronte(); I.focus(); } }; P.querySelector('.ch').onclick = () => { P.hidden = true; bt.focus(); }; P.querySelector('.esc').onclick = () => metti(false); addEventListener('hashchange', () => { if (!P.hidden) setTimeout(pronte); });
  P.onkeydown = e => { if (e.key === 'Escape') { P.hidden = true; bt.focus(); } };
})();
