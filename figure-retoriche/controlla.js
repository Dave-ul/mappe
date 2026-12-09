// Controlli automatici di figure.js, domande.js e testi.json (come verifica.py per le mappe di matematica).
// Uso: node figure-retoriche/controlla.js  → stampa "N/N" e termina con errore se qualcosa non torna.
const figure = require("./figure.js");
const testi = require("./testi.json");
const { B, BRANI } = require("./domande.js");

const CHIAVI = {
  "L'infinito": "infinito", "A Silvia": "silvia", "Il sabato del villaggio": "sabato", "Canto notturno": "canto_notturno",
  "A se stesso": "se_stesso", "Novembre": "novembre", "X agosto": "x_agosto", "Il gelsomino notturno": "gelsomino",
  "La mia sera": "mia_sera", "La pioggia nel pineto": "pioggia",
};
const norm = (s) => s.replace(/[’']/g, "'").replace(/[«»"]/g, "").replace(/\[\.\.\.\]|\.\.\.$/g, "").replace(/\s+/g, " ").trim().toLowerCase();
let ok = 0, tot = 0;
const errori = [];
const verifica = (cond, msg) => { tot++; if (cond) ok++; else errori.push(msg); };

// Versi citati in "dove" (es. "vv. 11-13", "v. 5"; più gruppi separati da virgola o "e").
function versi(dove) {
  const m = dove.match(/vv?\. ([\d\s,\-e]+)/);
  if (!m) return null;
  const nums = [];
  for (const parte of m[1].split(/,|\se\s/)) {
    const [a, b] = parte.trim().split("-").map(Number);
    if (!a) continue;
    for (let i = a; i <= (b || a); i++) nums.push(i);
  }
  return nums;
}

// Ogni pezzo di citazione (diviso da " / " o da [...]) deve stare nei versi indicati.
function citazioneNeiVersi(cit, dove, etichetta) {
  const titolo = Object.keys(CHIAVI).find((t) => dove.startsWith(t));
  if (!titolo) return;
  const vv = versi(dove);
  if (!vv) return;
  const righe = testi[CHIAVI[titolo]];
  const pezzi = [...cit.matchAll(/«([^»]+)»/g)].map((m) => m[1]);
  for (const pezzo of pezzi) {
    for (const p of pezzo.split(/\s\/\s|\[\.\.\.\]/).map(norm).filter((x) => x.length > 2)) {
      const finestra = norm(vv.map((i) => righe[i - 1] || "").join(" "));
      verifica(finestra.includes(p), `${etichetta}: «${p}» non è in ${dove}`);
    }
  }
}

// 1. figure.js: campi presenti, nomi unici, famiglie note.
const nomi = new Set();
for (const f of figure) {
  verifica(["suono", "significato", "posizione"].includes(f.fam), `${f.nome}: famiglia ${f.fam}`);
  verifica(f.breve && f.def && f.semplice && Array.isArray(f.es) && Array.isArray(f.testi) && f.fonti.length, `${f.nome}: campi mancanti`);
  verifica(!nomi.has(f.nome), `${f.nome}: doppione`);
  nomi.add(f.nome);
  for (const [cit, dove] of f.testi) citazioneNeiVersi(cit, dove, f.nome);
}
// 2. testi.json: numero di versi.
const ATTESI = { canto_notturno: 143, gelsomino: 24, infinito: 15, mia_sera: 40, novembre: 12, pioggia: 128, sabato: 51, se_stesso: 16, silvia: 63, x_agosto: 24 };
for (const [k, n] of Object.entries(ATTESI)) verifica(testi[k] && testi[k].length === n, `${k}: ${testi[k] && testi[k].length} versi invece di ${n}`);
// 3. domande B: citazioni nei versi, figure attese che esistono in figure.js.
const esiste = (nome) => [...nomi].some((n) => n.startsWith(nome) || n.includes(`(${nome}`) || n.includes(` ${nome}`));
for (const [num, cit, dove, attese, effetto, due] of B) {
  citazioneNeiVersi(cit, dove, num);
  for (const a of attese) verifica(esiste(a), `${num}: la figura «${a}» non ha una scheda`);
  verifica(Boolean(due) === (attese.length === 2), `${num}: «2 figure» non coincide con le figure attese`);
  verifica(effetto.length > 10, `${num}: manca l'effetto`);
}
// 4. brani C: intervallo valido e soluzioni con versi dentro l'intervallo.
for (const [k, da, a, titolo, sol] of BRANI) {
  verifica(testi[k] && da >= 1 && a <= testi[k].length, `${titolo}: versi fuori dal testo`);
  for (const s of sol) {
    const vv = versi(s) || [];
    verifica(vv.every((v) => v >= (k === "x_agosto" ? 5 : da) && v <= a), `${titolo}: «${s.slice(0, 40)}» cita versi fuori dal brano`);
    citazioneNeiVersi(s.replace(/<[^>]+>/g, ""), `${Object.keys(CHIAVI).find((t) => CHIAVI[t] === k)}, ${s.match(/vv?\. [\d\-, e]+/)?.[0] || ""}`, titolo);
  }
}

console.log(`${ok}/${tot}`);
if (errori.length) { console.log(errori.join("\n")); process.exit(1); }
