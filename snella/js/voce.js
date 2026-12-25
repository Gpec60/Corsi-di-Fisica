// Voce registrata delle lezioni. Un file voce/<lezione>-<percorso>.js per lezione, caricato quando serve; durate in js/voce-elenco.js.
// Le registrazioni sono dentro script e non MP3 sciolti, così la pagina parla anche aperta da una chiavetta. I comandi stanno in regia.js.
'use strict';
{
  const E = window.VOCE_ELENCO || {}, A = new Audio(), DATI = {}, ATTESE = {}; let turno = 0, ora = null, ferma = false, pronto = false, indirizzo = '';
  const MUTO = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
  const pacco = c => c.split('-').slice(0, -2).join('-');
  const carica = g => ATTESE[g] = ATTESE[g] || new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = `voce/${g}.js`;
    s.onload = () => DATI[g] ? ok() : no(Error('registrazioni vuote: ' + g)); s.onerror = () => { delete ATTESE[g]; s.remove(); no(Error('registrazioni non caricate: ' + g)); };
    document.head.append(s);
  });
  const guasto = e => { const o = ora; ora = null; if (o) o.errore(e); };
  const via = t => A.play().catch(e => { if (t === turno && pronto && e.name !== 'AbortError') guasto(e); });
  A.onended = () => { if (!pronto) return; const o = ora; ora = null; if (o) o.fine(); };
  A.onerror = () => { if (pronto) guasto(A.error); };
  window.VOCE = {
    arriva(g, d) { DATI[g] = d; },
    ha: c => Object.hasOwn(E, c),
    durata: c => E[c] || 0,
    // carica in anticipo la lezione del passo che viene dopo, così non c'è attesa
    prepara(c) { if (this.ha(c)) carica(pacco(c)).catch(() => {}); },
    suona(c, {velocita = 1, fine = () => {}, errore = () => {}} = {}) {
      this.annulla(); if (!this.ha(c)) return void errore(Error('manca la registrazione ' + c));
      const t = turno, g = pacco(c); ora = {fine, errore}; ferma = false; A.defaultPlaybackRate = velocita; A.preservesPitch = true;
      const parti = () => {
        if (t !== turno) return; const b = atob(DATI[g][c]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
        URL.revokeObjectURL(indirizzo); A.src = indirizzo = URL.createObjectURL(new Blob([u], {type: 'audio/mpeg'})); A.playbackRate = A.defaultPlaybackRate; pronto = true; if (!ferma) via(t);
      };
      if (DATI[g]) return parti();
      // il primo clic deve far partire subito qualcosa, altrimenti Safari poi rifiuta l'audio
      A.src = MUTO; A.play().catch(() => {}); carica(g).then(parti, e => { if (t === turno) guasto(e); });
    },
    // senza audio la registrazione scorre lo stesso: testo e figure tengono il passo, e l'audio si riaccende a metà frase
    silenzio(v) { A.muted = !!v; },
    velocita(v) { A.defaultPlaybackRate = A.playbackRate = v; },
    ferma() { ferma = true; A.pause(); },
    riprendi() { ferma = false; if (ora && pronto) via(turno); },
    annulla() { turno++; ora = null; pronto = false; A.pause(); }
  };
}
