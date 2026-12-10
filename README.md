# Mappe di studio

Mappe di formule da ricopiare a mano e portare in verifica e all'esame di Stato come strumento compensativo: una sola mappa per argomento, generata con `genera_albero.js`. Dal 2026-12-09 la forma segue l'informazione: ogni ramo sceglie la sua forma schematica (albero di foglie, riquadro, passi numerati, catena con frecce, linea del tempo, confronto a colonne, tabella, gruppo di parole chiave, mini mappa mentale, immagine) e una mappa ne mescola più d'una. Restano comuni A4 verticale, testo nero e blu, rami numerati in colonne e corpo 12 pt per tutto (tabelle e didascalie comprese); di norma un foglio fronte-retro, al massimo due (4 facciate: `studio-funzione` e `tpsee`), con lo spazio riempito al massimo. Il contenuto sta in `<cartella>/mappa_mentale.js`, le forme sono descritte nell'intestazione di `genera_albero.js` e il controllo dei contenuti è `strumenti/confronta_mentale.js`. Criteri (ordinanza d'esame, Linee guida DSA 2011, vademecum DSA del Majorana) e procedura nella skill `mappe-studio`.

| Cartella | Mappa | Altro |
|---|---|---|
| `integrali/` | `~/Documenti/Scuola/Mappe/Mappa_integrali.pdf` | prova, soluzioni e spiegazione |
| `opamp/` | `~/Documenti/Scuola/Mappe/Mappa_amplificatore_operazionale.pdf` | spiegazione, circuiti in `img/`; una sola mappa |
| `inglese-unit13-15/` | `~/Documenti/Scuola/Mappe/Mappa_inglese_unit13-15.pdf` | Electronics: Sensing Technologies e The Automotive Industry and the Environment; spiegazione |
| `tpsee/` | `~/Documenti/Scuola/Mappe/Mappa_TPSEE.pdf` | TPSEE: motore in c.c. a regime e dinamico, collaudo, encoder, passo-passo, acquisizione, SCR; una sola mappa (anche il vecchio foglio 2), spiegazione, schemi SVG in `img/`, `verifica.py`. `tpsee2/` conserva solo il vecchio contenuto e le immagini |
| `sistemi-2ordine/` | `~/Documenti/Scuola/Mappe/Mappa_sistemi_secondo_ordine.pdf` | Sistemi Automatici, sistemi del secondo ordine; spiegazione per l'interrogazione, grafici in `img/`, `verifica.py` |
| `sistemi-laplace/` | `~/Documenti/Scuola/Mappe/Mappa_sistemi_laplace.pdf` | Sistemi Automatici: trasformata e antitrasformata di Laplace, funzioni di trasferimento e risposte; spiegazione e `verifica.py` |
| `laboratorio/` | `~/Documenti/Scuola/Mappe/Mappa_laboratorio_elettronica.pdf` | laboratorio di elettronica: strumenti, segnali, comparatore, amplificatori e condizionamento; spiegazione, schemi SVG in `img/`, `verifica.py` |
| `studio-funzione/` | `~/Documenti/Scuola/Mappe/Mappa_studio_di_funzione.pdf` | Matematica: procedura e strumenti dello studio di funzione (derivate, limiti, forme indeterminate, disequazioni, grafici); una sola mappa (anche il vecchio foglio 2), spiegazione, grafici in `img/`, `verifica.py`. `studio-funzione2/` conserva solo il vecchio contenuto e le immagini |
| `derivate-integrali/` | `~/Documenti/Scuola/Mappe/Mappa_derivate_integrali.pdf` | Matematica: derivate e integrali indefiniti in un foglio; `verifica.py` |
| `figure-retoriche/` | `~/Documenti/Scuola/Mappe/Mappa_figure_retoriche.pdf` | Italiano, figure retoriche: dati in `figure.js`, spiegazione, esercizi e versi in `testi.json`; controlli `controlla.js` e `copertura.py` |
| `storia-fascismo/` | `~/Documenti/Scuola/Mappe/Mappa_storia_fascismo.pdf` | Storia: dopoguerra, crisi del 1929 e regime fascista; mappa (`mappa_mentale.js`) e spiegazione (`spiegazione.js`, `inventario.tsv`) |
| `italiano-coggle/` | `~/Documenti/Scuola/Mappe/Mappa_mentale_{Pascoli,DAnnunzio,Decadentismo}.pdf` | Italiano: mappe su Pascoli, d'Annunzio e Decadentismo dai contenuti Coggle, generate con `genera_albero.js`; spiegazione in `decadentismo/` |
| `storia-1-4-5/` | `~/Documenti/Scuola/Mappe/Mappa_belle_epoque_guerra_rivoluzione_russa.pdf` | Storia: belle époque, Prima guerra mondiale, Rivoluzione russa; spiegazione, domande, `inventario.tsv`; 4 facciate |
| `leopardi/` | `~/Documenti/Scuola/Mappe/Mappa_leopardi.pdf` | Italiano: Leopardi, spiegazione in più parti |
| `verga/` | `~/Documenti/Scuola/Mappe/Mappa_verga.pdf` | Italiano: Naturalismo, Verismo e Verga, spiegazione in più parti |
| `derivate-rolle/` | `~/Documenti/Scuola/Mappe/Mappa_rolle_lagrange.pdf` | Matematica: derivata, Lagrange, Rolle e conseguenze; spiegazione, esercizi, soluzioni, `verifica.py` |
| `lab-lm35/` | (usa la mappa di `laboratorio/`) | esercizio di simulazione del 10/12/2026: LM35 0-70 °C condizionato a 0-5 V con il non invertente; spiegazione, figure da `disegna.py`, `verifica.py` |

In comune nella radice:

- `genera_albero.js`: genera la mappa da `<argomento>/mappa_mentale.js` (o da un file), con la forma `forma` scelta per ogni ramo (`albero`, `riquadro`, `passi`, `catena`, `tempo`, `gruppo`, `mentale`, `confronto`), stampa in PDF con Brave e segnala spazio libero, sforamenti, sovrapposizioni e contenuti fuori colonna. Il contenuto è `{ centro, rami: [{ n, h, da, largo, img, alto, foglie: [{ t, l, img, alto }] }] }`; `da` è solo un collegamento breve «⇐» a un altro concetto, `largo: true` fa occupare al ramo tutta la larghezza, le formule stanno tra `$...$` (display tra `$$...$$`).
- `strumenti/confronta_mentale.js <cartella> [<altra cartella vecchia> ...]`: confronta parole e formule di `mappa_mentale.js` con l'unione dei `contenuto_mappa.js` indicati; per le mappe unite si passano tutte le cartelle (es. `studio-funzione studio-funzione2`).
- `genera_mappa.js` e `genera_mentale.js`: restano solo per le versioni vecchie da `contenuto_mappa.js` (riquadri e mappa mentale orizzontale). I `contenuto_mappa.js` sono tenuti come storia e per il confronto, non sono più la mappa vera.
- `genera_doc.js`: documenti a scorrimento (prove, soluzioni, spiegazioni; blocchi descritti nell'intestazione del file).
- `strumenti/controlla_esame.sh <file.pdf>`: parole vietate dai criteri d'esame e righe con "⇐" da guardare a mano.
- `strumenti/togli_rif.py`: toglie i rimandi al libro da un PDF senza generatore.
- `strumenti/render_saber.py`: converte le note Saber `.sbn2` (BSON) in PNG.
- `strumenti/saber.py`: tiene le note Saber allineate ai PDF. `saber.tsv` associa ogni PDF (relativo a `~/Documenti/Scuola`: `Mappe/…` o `Fonti/<Materia>/Spiegazioni/…`) alla sua nota (`Materia/AA-MM-GG Materia - Titolo`) e allo sha256 caricato l'ultima volta. `stato` dice cosa è cambiato o manca; `aggiorna` carica i PDF cambiati con la procedura della skill `note-saber` (Saber chiuso, sync prima e dopo, rifiuto se la nota ha tratti a mano, backup in `~/Documenti/Backup/saber-<data>-mappe`); `aggiungi <pdf> <nota>` mette un PDF nuovo nell'elenco. `saber-esclusi.tsv` (colonne `pdf` e `motivo`) elenca i PDF da non caricare: `stato` li mostra come `escluso` e non li conta. Test: `venv/bin/python -I strumenti/test_saber.py`.

Uso:

    npm install
    node genera_albero.js integrali ~/Documenti/Scuola/Mappe/Mappa_integrali.pdf
    node genera_albero.js opamp ~/Documenti/Scuola/Mappe/Mappa_amplificatore_operazionale.pdf
    node genera_albero.js inglese-unit13-15 ~/Documenti/Scuola/Mappe/Mappa_inglese_unit13-15.pdf
    node genera_albero.js tpsee ~/Documenti/Scuola/Mappe/Mappa_TPSEE.pdf
    node genera_albero.js sistemi-2ordine ~/Documenti/Scuola/Mappe/Mappa_sistemi_secondo_ordine.pdf
    node genera_albero.js sistemi-laplace ~/Documenti/Scuola/Mappe/Mappa_sistemi_laplace.pdf
    node genera_albero.js laboratorio ~/Documenti/Scuola/Mappe/Mappa_laboratorio_elettronica.pdf
    node genera_albero.js studio-funzione ~/Documenti/Scuola/Mappe/Mappa_studio_di_funzione.pdf
    node genera_albero.js derivate-integrali ~/Documenti/Scuola/Mappe/Mappa_derivate_integrali.pdf
    node genera_albero.js figure-retoriche ~/Documenti/Scuola/Mappe/Mappa_figure_retoriche.pdf
    node genera_albero.js storia-fascismo ~/Documenti/Scuola/Mappe/Mappa_storia_fascismo.pdf
    node genera_albero.js italiano-coggle/pascoli.js ~/Documenti/Scuola/Mappe/Mappa_mentale_Pascoli.pdf
    node genera_albero.js italiano-coggle/dannunzio.js ~/Documenti/Scuola/Mappe/Mappa_mentale_DAnnunzio.pdf
    node genera_albero.js italiano-coggle/decadentismo.js ~/Documenti/Scuola/Mappe/Mappa_mentale_Decadentismo.pdf
    node strumenti/confronta_mentale.js studio-funzione studio-funzione2
    node strumenti/confronta_mentale.js tpsee tpsee2
    strumenti/controlla_esame.sh ~/Documenti/Scuola/Mappe/Mappa_*.pdf
    python3 -m venv venv && venv/bin/pip install sympy pymupdf pymongo pillow
    venv/bin/python -I integrali/verifica.py
    venv/bin/python -I opamp/verifica.py
    venv/bin/python -I tpsee/verifica.py
    venv/bin/python -I laboratorio/verifica.py
    venv/bin/python -I tpsee2/verifica.py
    venv/bin/python -I sistemi-2ordine/verifica.py
    venv/bin/python -I sistemi-laplace/verifica.py
    venv/bin/python -I sistemi-laplace/grafici.py
    venv/bin/python -I sistemi-laplace/img_mappa.py     # copie nero e blu dei grafici per la mappa
    venv/bin/python -I sistemi-2ordine/img_mappa.py
    venv/bin/python -I studio-funzione/verifica.py
    venv/bin/python -I studio-funzione/grafici.py
    venv/bin/python -I derivate-integrali/verifica.py
    node figure-retoriche/controlla.js
    venv/bin/python -I strumenti/saber.py stato
    venv/bin/python -I strumenti/saber.py aggiorna

Per un argomento nuovo: crea `<argomento>/mappa_mentale.js` e, se servono, `<argomento>/img/` e `<argomento>/verifica.py`; genera con `node genera_albero.js <argomento> <pdf>`. I vecchi `contenuto_mappa.js` restano solo come storia e per `strumenti/confronta_mentale.js`.

La storia dei vecchi repo `mappe-integrali` e `mappe-opamp` è unita a questa (2026-11-10).
