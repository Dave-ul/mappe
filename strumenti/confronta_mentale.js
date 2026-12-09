// Confronta il testo di contenuto_mappa.js (vecchio formato a riquadri) con mappa_mentale.js (stile unico).
// Uso: node strumenti/confronta_mentale.js <cartella>  → elenca parole (>= 3 lettere) e formule KaTeX della
// vecchia mappa che non compaiono nella nuova, poi "mancanti: N"; esce con 1 se N > 0.
const fs = require("fs");
const path = require("path");

const [CARTELLA] = process.argv.slice(2);
if (!CARTELLA) {
  console.error("uso: node strumenti/confronta_mentale.js <cartella>");
  process.exit(2);
}
const leggi = (nome) => {
  const file = path.resolve(CARTELLA, nome);
  if (!fs.existsSync(file)) {
    console.error(`manca ${file}`);
    process.exit(2);
  }
  return require(file);
};

const vecchio = leggi("contenuto_mappa.js");
const nuovo = leggi("mappa_mentale.js");

// Tutto il testo del vecchio formato, compresi i titoli di facciata e di sezione.
function testoDiVecchio(facciate) {
  const parti = [];
  for (const f of facciate) {
    parti.push(f.titolo || "");
    for (const s of f.sezioni || []) {
      parti.push(s.titolo || "");
      for (const b of s.box || []) {
        parti.push(b.h || "", b.da || "", ...(b.b || []), ...(b.dopo || []), ...(b.intest || []), ...(b.flow || []));
        for (const r of b.tab || []) parti.push(...r);
        const albero = (n) => { parti.push(n.t || ""); (n.f || []).forEach(albero); };
        if (b.albero) albero(b.albero);
      }
    }
  }
  return parti.join("\n");
}

// Tutto il testo della mappa mentale (centro, titoli dei rami, collegamenti e foglie).
function testoDiNuovo(facciate) {
  const parti = [];
  for (const f of facciate) {
    parti.push(f.centro || "");
    for (const r of f.rami || []) {
      parti.push(r.h || "", r.da || "");
      for (const foglia of r.foglie || []) parti.push(foglia.l || "", foglia.t || "");
    }
  }
  return parti.join("\n");
}

const senzaHtml = (s) => s
  .replace(/<[^>]*>/g, " ")
  .replace(/&nbsp;/g, " ")
  .replace(/&amp;/g, "&")
  .replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">")
  .replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'");

// Parole di almeno 3 lettere, senza guardare dentro le formule, in minuscolo. Le formule vanno tolte prima di
// eliminare l'HTML perché contengono "<" e ">" (es. $\Delta<0$), che altrimenti sembrano tag.
function parole(testo) {
  const senzaFormule = testo.replace(/\$\$[\s\S]+?\$\$|\$[^$]+?\$/g, " ");
  return new Set(senzaHtml(senzaFormule).toLowerCase().match(/\p{L}{3,}/gu) || []);
}

// Formule KaTeX ($...$ e $$...$$), con gli spazi normalizzati, lette prima di togliere l'HTML.
function formule(testo) {
  const out = new Set();
  for (const m of testo.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)) {
    out.add((m[1] !== undefined ? m[1] : m[2]).replace(/\s+/g, " ").trim());
  }
  return out;
}

const testoVecchio = testoDiVecchio(vecchio);
const testoNuovo = testoDiNuovo(nuovo);
const paroleNuove = parole(testoNuovo);
const formuleNuove = formule(testoNuovo);

const paroleMancanti = [...parole(testoVecchio)].filter((p) => !paroleNuove.has(p)).sort();
const formuleMancanti = [...formule(testoVecchio)].filter((f) => !formuleNuove.has(f)).sort();

if (formuleMancanti.length) {
  console.log("formule mancanti:");
  for (const f of formuleMancanti) console.log(`  $${f}$`);
}
if (paroleMancanti.length) {
  console.log("parole mancanti:");
  for (const p of paroleMancanti) console.log(`  ${p}`);
}
const mancanti = paroleMancanti.length + formuleMancanti.length;
console.log(`mancanti: ${mancanti}`);
process.exit(mancanti > 0 ? 1 : 0);
