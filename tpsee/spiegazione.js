// Spiegazione completa di TPSEE per l'interrogazione (prof. Petrella), riscritta il 2026-12-15 nell'ordine del libro:
// basi, UDA 1 tiristori (pp. 12-15), UDA 2 misure, sensori e trasduttori (pp. 48-51, TMP36, pp. 77-84),
// UDA 3 acquisizione e A/D, UDA 5 motore in c.c. (pp. 286-289), L298 e passo-passo, domande e correzioni.
// Fonti: foto del libro in ~/Documenti/Scuola/Fonti/TPSEE/Foto libro/, note Saber TPSEE dal 28/9 all'1/12,
// lavagne della chiavetta, dispense Classroom in ~/Documenti/Scuola/Fonti/Sistemi Automatici/Dispense prof 2026-27/.
// Inventario in inventario.tsv; figure in img/ (disegna.py) e ../tpsee2/img/; formule in verifica.py.
// Le sezioni hanno un id e si numerano da sole: nei testi un rimando si scrive §{id} e diventa «§N».
// Generare dalla radice del repo: node genera_doc.js tpsee/spiegazione.js <file.pdf>
const PARTI = ["a_basi", "b_tiristori", "c_misure", "c_tmp36", "d_movimento", "d_encoder", "e_acquisizione",
  "f_motore", "g_azionamenti", "h_fine"];

function numera(blocchi) {
  const ordine = [];
  const raccogli = (b) => {
    if (Array.isArray(b)) return b.forEach(raccogli);
    if (b && typeof b === "object") {
      if (b.t === "sez" && b.id) {
        if (ordine.includes(b.id)) throw new Error(`id di sezione ripetuto: ${b.id}`);
        ordine.push(b.id);
      }
      Object.values(b).forEach(raccogli);
    }
  };
  raccogli(blocchi);
  const rimanda = (s) => s.replace(/§\{([a-z0-9-]+)\}/g, (_, id) => {
    const k = ordine.indexOf(id);
    if (k < 0) throw new Error(`rimando a una sezione che non c'è: ${id}`);
    return `§${k + 1}`;
  });
  const copia = (b) => {
    if (typeof b === "string") return rimanda(b);
    if (Array.isArray(b)) return b.map(copia);
    if (b && typeof b === "object") {
      const c = Object.fromEntries(Object.entries(b).map(([k, v]) => [k, copia(v)]));
      if (b.t === "sez" && b.id) c.testo = `${ordine.indexOf(b.id) + 1} · ${c.testo}`;
      return c;
    }
    return b;
  };
  return copia(blocchi);
}

module.exports = {
  titolo: "TPSEE",
  blocchi: numera([
    { t: "titolo", testo: "TPSEE, spiegata semplice",
      sotto: "basi · SCR e TRIAC · misure, sensori e trasduttori · TMP36 · dinamo tachimetrica, effetto Hall, encoder · sensori capacitivi · acquisizione e A/D · motore in c.c. · L298 e passo-passo · dal libro (pp. 12-15, 48-51, 77-84, 286-289), dagli appunti dal 28/9 all'1/12 e dalle dispense del prof · giallo = detto semplice · bordo spesso = da sapere a memoria" },
    { t: "p", testo: "Come leggerla: prima il riquadro <b>giallo</b>, che spiega l'idea con un paragone; poi le formule nel riquadro a <b>bordo spesso</b>, che vanno sapute; poi gli <b>esempi</b> con i numeri, passo per passo. L'ordine è quello del libro. In fondo a ogni sezione ci sono le fonti; gli errori trovati nel libro, negli appunti e nelle dispense sono nell'ultima sezione." },
    ...PARTI.flatMap((p) => require(`./parti/${p}`)),
  ]),
};
