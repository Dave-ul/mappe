// Spiegazione completa di Sistemi Automatici, Moduli G e H1: trasformata e antitrasformata di Laplace,
// funzioni di trasferimento e risposte dei sistemi del primo ordine. Vale quanto il libro: ogni elemento
// delle pp. 414-443 (G1, G2) e 446-480 (H1) è in inventario.tsv con la sua sezione.
// Il secondo ordine (H2) è in sistemi-2ordine/spiegazione.js. Lo schema a blocchi (H3) non è ancora stato fatto in classe.
// Fonte: libro «Nuovo Corso di sistemi automatici» vol. 2 (Hoepli); nessun appunto Saber (lezioni del 22/9 e 24/9).
// Uso, dalla radice del repo: node genera_doc.js sistemi-laplace/spiegazione.js <pdf>
const parti = ["teoria_g1", "g1_verifica", "teoria_g2", "g2_verifica", "teoria_h1", "h1_verifica", "h1_schede", "finale"];

module.exports = {
  titolo: "Sistemi automatici: Laplace e funzioni di trasferimento",
  blocchi: [
    { t: "titolo", testo: "Trasformata di Laplace e funzioni di trasferimento, spiegate semplice",
      sotto: "Sistemi Automatici · libro, Moduli G e H, unità G1, G2 e H1 (pp. 414-480) · giallo = detto semplice, per capire · bordo spesso = da sapere a memoria" },
    { t: "p", testo: "Come leggerla: prima il riquadro <b>giallo</b>, che spiega l'idea con un paragone; poi le formule nel riquadro a <b>bordo spesso</b>, che vanno sapute; poi gli <b>esempi</b> con i numeri, passo per passo. Le parti seguono l'ordine del libro: per ogni unità prima la teoria, poi test, esercizi e schede di laboratorio, con tutte le soluzioni. Le correzioni al libro sono in fondo (§24). Il secondo ordine (H2) è nella spiegazione «Sistemi del secondo ordine»." },
    { t: "box", tipo: "passi", titolo: "Il filo del discorso", righe: [
      "<b>G1</b>: la trasformata porta derivate e integrali in moltiplicazioni e divisioni per $s$ (§1-8)",
      "<b>G2</b>: l'antitrasformata riporta il risultato nel tempo, con i fratti semplici (§9-13)",
      "<b>H1</b>: la funzione di trasferimento $G(s)$ descrive un sistema; uscita $=G\\cdot$ ingresso (§14-22)",
    ] },
    ...parti.flatMap((p) => require(`./${p}.js`)),
  ],
};
