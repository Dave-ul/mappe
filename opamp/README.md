# Amplificatore operazionale

- `mappa_mentale.js` + `img/` → `~/Documenti/Scuola/Mappe/Elettronica/Mappa_amplificatore_operazionale.pdf` (2026-12-09), nello stile ad albero con `genera_albero.js`; il vecchio `contenuto_mappa.js` resta come storia e per il confronto.
- `spiegazione.js` + `img/` (anche `modello.svg`, `caratteristica.svg`) → `~/Documenti/Scuola/Fonti/Elettronica/Spiegazioni/Spiegazione_amplificatore_operazionale.pdf` (2026-11-11): spiegazione completa da libro e appunti Saber, con dimostrazioni, esempi, domande e correzioni agli appunti. Dal 2026-11-16 scritta in modo semplicissimo (17 pagine): sezione iniziale sulle basi (Ohm, Kirchhoff, partitore, sovrapposizione), riquadri gialli "Detto semplice" (tipo `facile` in `genera_doc.js`) con un paragone per ogni circuito, esempi passo per passo; disegno `img/altalena.svg` per invertente e non invertente.
- Una sola mappa: `mappa_mentale.js` unisce il vecchio `contenuto_mappa.js` e la vecchia mappa mentale orizzontale; non esiste più `Mappa_mentale_amplificatore_operazionale.pdf`.
- `verifica.py`: risolve ogni circuito con guadagno finito e fa il limite, confronta le formule di `mappa_mentale.js` con il vecchio contenuto e controlla passaggi ed esempi della spiegazione (53/53).
- `strumenti/ritaglia_circuiti.py`: ritaglia i circuiti come PNG dalla vecchia mappa fitta (generatore perso), salvata in `~/Documenti/Backup/mappe-opamp-2026-11-10/Mappa_esame_amplificatore_operazionale.pdf`.
- `strumenti/mappa_esame_opamp.py`: toglieva da quella mappa i passaggi "⇐" e la legenda; serve solo come esempio di ritocco di un PDF.

Tolti rispetto alla vecchia mappa: CMRR, amplificatore per strumentazione (differenziale a tre stadi, tolto su richiesta il 2026-11-14), resistenza d'uscita ad anello chiuso, compensazione LM301A, correnti di polarizzazione (Ibias, Ios, R3: tolte su richiesta il 2026-11-16), note su alimentazione e usi.

Dalla radice del repo:

    node genera_albero.js opamp ~/Documenti/Scuola/Mappe/Elettronica/Mappa_amplificatore_operazionale.pdf
    node genera_doc.js opamp/spiegazione.js ~/Documenti/Scuola/Fonti/Elettronica/Spiegazioni/Spiegazione_amplificatore_operazionale.pdf
    venv/bin/python -I opamp/verifica.py
    venv/bin/python -I opamp/strumenti/ritaglia_circuiti.py <vecchia_mappa.pdf> opamp/img
