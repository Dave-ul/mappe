// Leopardi, parte M: appunti di classe dal quaderno Saber (25/9, 29/9, 30/9/2026) e testi esclusi.
const classe = (data, ...righe) => ({ t: "box", tipo: "facile", titolo: `Appunti di classe · ${data}`, righe });
const occhio = (titolo, ...righe) => ({ t: "box", tipo: "occhio", titolo, righe });

module.exports = [
  { t: "sez", testo: "13 · Appunti di classe e collegamenti" },
  classe("25/9 (quaderno Saber)",
    "<i>A se stesso</i>; collegamento <b>Leopardi → Schopenhauer</b>: <b>noia contro dolore</b> (la vita oscilla tra il dolore del desiderio e la noia quando manca)",
    "in <i>A se stesso</i> non c'è la poetica del vago e dell'indefinito: <b>no</b>",
    "<i>A se stesso</i> è emotivamente <b>auto-distruttiva</b>; i <b>punti</b> sono essenziali per lo <b>spezzamento</b> della poesia (frasi brevissime)",
  ),
  classe("29/9 (quaderno Saber)",
    "<i>Canto notturno di un pastore errante dell'Asia</i>: il <b>grande</b> (la luna) e il <b>piccolo</b> (il pastore) <b>non si capiscono</b>; domanda centrale: <b>qual è lo scopo della vita?</b>",
    "operetta morale <i>Dialogo di Federico Ruysch e delle sue mummie</i>: <b>che cosa c'è dopo la morte</b> → <b>che cosa si prova nel morire</b> (Ruysch, anatomista olandese, e le mummie del suo laboratorio che a mezzanotte cantano; agosto 1824, vedi tabella delle <i>Operette</i>)",
  ),
  classe("30/9 (quaderno Saber)",
    "<b>Operette morali = filosofia</b> contro <b>Canti = letteratura</b>; esempio di operetta: <i>Venditore d'almanacchi</i>",
  ),
  occhio("Attenzione allo schema del 30/9",
    "«Operette = filosofia, Canti = letteratura» va bene come prima distinzione (prosa filosofica e ironica contro lirica), ma il libro insiste che in Leopardi pensiero e poesia vanno <b>sempre insieme</b> («pensiero poetante», p. 36) e che le <i>Operette</i> sono anch'esse letteratura, che anzi anticipa lo <i>Zibaldone</i> (<i>Islandese</i>, p. 127). All'orale dì tutte e due le cose.",
  ),
  occhio("Testi del libro non fatti in classe",
    "ClasseViva registra: vita, opere, temi (17/9), <i>Dialogo di un venditore d'almanacchi</i> (18/9), i <i>Canti</i> e il vago e indefinito, <i>L'infinito</i> (22/9), <i>A Silvia</i> (23/9), <i>Il sabato del villaggio</i> (24/9), <i>A se stesso</i> e <i>Canto notturno</i> (25/9 e 29/9), <i>Operette morali</i> e <i>Dialogo della Natura e di un Islandese</i> (30/9). Per questo la spiegazione non tratta per esteso <i>Ragione e religione</i>, <i>Il giardino sofferente</i>, <i>Ultimo canto di Saffo</i>, <i>La sera del dì di festa</i>, <i>La quiete dopo la tempesta</i>, <i>Il passero solitario</i>, <i>La ginestra</i>, <i>Alla luna</i>, <i>Folletto e Gnomo</i>, <i>Colombo e Gutierrez</i>, <i>Plotino e Porfirio</i>: parafrasi, commento e figure di tutti questi testi sono nel docx «Leopardi e Verga - parafrasi commento figure».",
  ),
  { t: "p", testo: "<i>Fonti: libro di letteratura, capitolo su Leopardi pp. 3-163 (OCR in Fonti/Italiano/Libri/Leopardi); quaderno Saber 25/9, 29/9, 30/9/2026; argomenti delle lezioni su ClasseViva.</i>" },
];
