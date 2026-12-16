// Genera le mappe (A4 verticale, titolo in alto, rami numerati in colonne, nero + blu) da mappa_mentale.js, con una
// forma schematica scelta ramo per ramo (dal 2026-12-09 le forme si mescolano secondo l'informazione). Stampa con
// Brave via puppeteer-core come genera_mentale.js.
// Uso: node genera_albero.js <cartella dell'argomento | file di contenuto> <output.pdf>
// Contenuto: [{ centro, colonne, rami: [{ n, h, da, img, alto, largo, forma, centro, colonne, foglie: [{ t, l, img, alto }] }] }]
// (h = titolo del ramo, da = collegamento "⇐", l = etichetta della foglia, t = testo con formule KaTeX,
//  largo = true per un ramo a tutta larghezza; colonne della facciata: 1, 2 o 3, di norma 2).
// Forme del ramo (forma):
//   "albero"    (di norma) foglie appese a una linea: elenchi di formule e fatti
//   "catena"    riquadri in fila uniti da →: procedure, cause → effetti, schemi a blocchi
//   "passi"     passi numerati in ordine: metodi da seguire
//   "tempo"     linea del tempo: l = data, t = fatto
//   "gruppo"    parole chiave in riquadri arrotondati: temi, caratteristiche, elenchi brevi
//   "riquadro"  formule chiave in un riquadro blu, centrate
//   "mentale"   mini mappa mentale: centro (o h) in mezzo, foglie a sinistra e a destra
//   "confronto" colonne affiancate: colonne = [{ h, foglie }] al posto di foglie
//   "flusso"    diagramma di flusso a domande in fila: foglie = [{ l, t, si }]: l = numero, t = domanda,
//               si = dove porta il sì (stringa o array di righe); il no scende alla domanda dopo;
//               r.fine = dove porta l'ultimo no (facoltativo)
const fs = require("fs");
const path = require("path");
const os = require("os");
const katex = require("katex");
const puppeteer = require("puppeteer-core");

const [ARGOMENTO, USCITA] = process.argv.slice(2);
if (!ARGOMENTO || !USCITA) {
  console.error("uso: node genera_albero.js <cartella dell'argomento | file di contenuto> <output.pdf>");
  process.exit(2);
}
const CONTENUTO = fs.existsSync(ARGOMENTO) && fs.statSync(ARGOMENTO).isDirectory()
  ? path.resolve(ARGOMENTO, "mappa_mentale.js") : path.resolve(ARGOMENTO);
const facciate = require(CONTENUTO);

const BRAVE = process.env.BRAVE_BIN || "/opt/brave-origin-bin/brave"; // Brave Origin dal 2026-12-04
const KATEX_DIR = path.join(__dirname, "node_modules/katex/dist");
const MARGINE_MM = 7;
const LARGHEZZA_MM = 210 - 2 * MARGINE_MM;
const ALTEZZA_MM = 297 - 2 * MARGINE_MM;
const PX_PER_MM = 96 / 25.4;
const CORPO_PT = 12; // tutto il testo, tabelle comprese
const ACCENTO = "#1d4ed8";
const NERO = "#111";
const MAX_FACCIATE = 4;

if (facciate.length > MAX_FACCIATE) {
  console.error(`ATTENZIONE: ${facciate.length} facciate, il massimo è ${MAX_FACCIATE}`);
}

function tex(s) {
  return s
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => katex.renderToString("\\displaystyle " + t, { displayMode: true, throwOnError: true }))
    .replace(/\$([^$]+?)\$/g, (_, t) => katex.renderToString("\\displaystyle " + t, { throwOnError: true }));
}

// Le immagini stanno in img/; se il nome ha già un'estensione o un percorso si usa così com'è (le mappe vecchie
// usano .svg, le nuove .png).
const img = (nome, alto) => {
  if (!nome) return "";
  const file = nome.includes("/") ? nome : `img/${nome}`;
  const src = /\.[a-z0-9]+$/i.test(file) ? file : `${file}.png`;
  return `<img src="${src}" style="height:${alto}mm">`;
};

function foglia(f) {
  const etichetta = f.l ? `<div class="etichetta">${tex(f.l)}</div>` : "";
  const testo = f.t ? `<div class="testo">${tex(f.t)}</div>` : "";
  if (f.img) return `<li class="foglia con-img">${etichetta}${img(f.img, f.alto)}${testo}</li>`;
  return `<li class="foglia"><div class="testo">${etichetta}${testo}</div></li>`;
}

const FORME = ["albero", "catena", "passi", "tempo", "gruppo", "riquadro", "mentale", "confronto", "flusso"];

const testoFoglia = (f) => [f.l ? `<span class="etichetta">${tex(f.l)}</span>` : "", f.img ? img(f.img, f.alto) : "",
  f.t ? tex(f.t) : ""].filter(Boolean).join(" ");

// Corpo del ramo secondo la forma scelta.
function corpoRamo(r) {
  const foglie = r.foglie || [];
  switch (r.forma || "albero") {
    case "albero": return `<ul class="foglie">${foglie.map(foglia).join("")}</ul>`;
    case "catena": return `<div class="catena">${foglie.map((f) => `<div class="anello">${testoFoglia(f)}</div>`)
      .join('<span class="freccia">→</span>')}</div>`;
    case "passi": return `<ol class="passi">${foglie.map((f) => `<li>${testoFoglia(f)}</li>`).join("")}</ol>`;
    case "tempo": return `<div class="tempo">${foglie.map((f) =>
      `<div class="quando">${f.l ? tex(f.l) : ""}</div><div class="fatto">${f.t ? tex(f.t) : ""}${f.img ? img(f.img, f.alto) : ""}</div>`).join("")}</div>`;
    case "gruppo": return `<div class="gruppo">${foglie.map((f) => `<span class="chiave">${testoFoglia(f)}</span>`).join("")}</div>`;
    case "riquadro": return `<div class="riquadro">${foglie.map((f) => `<div>${testoFoglia(f)}</div>`).join("")}</div>`;
    case "mentale": {
      const meta = Math.ceil(foglie.length / 2);
      const lato = (fs, classe) => `<div class="lato ${classe}">${fs.map((f) => `<div class="nodo">${testoFoglia(f)}</div>`).join("")}</div>`;
      return `<div class="mentale">${lato(foglie.slice(0, meta), "sx")}<div class="perno">${tex(r.centro || r.h)}</div>${lato(foglie.slice(meta), "dx")}</div>`;
    }
    case "confronto": return `<div class="confronto" style="grid-template-columns:repeat(${r.colonne.length}, minmax(0, 1fr))">${
      r.colonne.map((c) => `<div class="colonna"><div class="capo">${tex(c.h)}</div><ul class="foglie">${c.foglie.map(foglia).join("")}</ul></div>`).join("")}</div>`;
    case "flusso": {
      const no = '<div class="no">no ↓</div><div></div><div></div>';
      const righe = (si) => (Array.isArray(si) ? si : [si]).map((x) => `<div>${tex(x)}</div>`).join("");
      const passi = foglie.map((f) => `<div class="domanda">${f.l ? `<span class="etichetta">${tex(f.l)}</span> ` : ""}${tex(f.t)}</div>`
        + `<div class="si">sì →</div><div class="esito">${righe(f.si)}</div>`);
      const fine = r.fine ? `${no}<div class="esito fine">${tex(r.fine)}</div><div></div><div></div>` : "";
      return `<div class="flusso">${passi.join(no)}${fine}</div>`;
    }
    default: throw new Error(`forma sconosciuta "${r.forma}" nel ramo ${r.n} (forme: ${FORME.join(", ")})`);
  }
}

function ramo(r) {
  const da = r.da ? `<div class="da">⇐ ${tex(r.da)}</div>` : "";
  const corpo = r.img ? `<div class="corpo">${img(r.img, r.alto)}</div>` : "";
  return `<section class="ramo${r.largo ? " largo" : ""}">
    <div class="testata"><span class="num">${r.n}</span><span>${tex(r.h)}</span></div>
    ${corpo}${da}
    ${corpoRamo(r)}</section>`;
}

function facciata(f, i) {
  const rami = [...f.rami].sort((a, b) => a.n - b.n);
  const legenda = facciate.legenda ? `${facciate.legenda} · ` : "";
  return `<section class="page">
    <div class="titolo">${tex(f.centro)}</div>
    <div class="rami" style="column-count:${f.colonne || 2}">${rami.map(ramo).join("")}</div>
    <div class="piede">${legenda}${i + 1}/${facciate.length}</div></section>`;
}

const css = `
@page { size: A4 portrait; margin: ${MARGINE_MM}mm; }
* { box-sizing: border-box; }
:root { --c: ${ACCENTO}; }
body { font-family: "Noto Sans", sans-serif; font-size: ${CORPO_PT}pt; line-height: 1.1; color: ${NERO}; margin: 0; }
.page { position: relative; width: ${LARGHEZZA_MM}mm; height: ${ALTEZZA_MM}mm; overflow: hidden;
  display: flex; flex-direction: column; page-break-after: always; }
.page:last-child { page-break-after: auto; }
.titolo { flex: none; border: 2.2px solid var(--c); border-radius: 2.5mm; padding: 1.3mm 2mm;
  text-align: center; font-weight: 700; margin-bottom: 2.5mm; }
.titolo small { display: block; font-size: ${CORPO_PT}pt; font-weight: 400; }
.rami { flex: 1; column-count: 2; column-gap: 6mm; column-fill: balance; padding-bottom: 4mm; }
.ramo { break-inside: avoid; margin: 0 0 1.5mm 0; }
.ramo.largo { column-span: all; }
.testata { background: var(--c); color: #fff; border-radius: 2mm; padding: 0.7mm 1.5mm;
  display: flex; align-items: center; gap: 1.5mm; font-weight: 700; }
.num { flex: none; width: 5mm; height: 5mm; border: 1.3px solid #fff; border-radius: 50%;
  display: flex; align-items: center; justify-content: center; font-size: ${CORPO_PT}pt; }
.da { font-size: ${CORPO_PT}pt; margin: 0.8mm 0 0.3mm 0; }
.corpo { margin: 1mm 0 0.5mm 0; }
.corpo img { display: block; max-width: 100%; }
.foglie { list-style: none; margin: 0; padding: 0 0 0 4mm; position: relative; }
.foglie::before { content: ""; position: absolute; left: 0; top: 0; bottom: 1mm; border-left: 0.7px solid ${NERO}; }
.foglia { position: relative; margin: 0.3mm 0; break-inside: avoid; }
.foglia::before { content: ""; position: absolute; left: -4mm; top: 0.65em; width: 3mm; border-top: 0.7px solid ${NERO}; }
.foglia.con-img { display: flex; flex-direction: column; align-items: flex-start; gap: 0.5mm; }
.foglia b, .etichetta { color: var(--c); font-weight: 700; }
.foglia img { display: block; max-width: 100%; }
.foglia table { border-collapse: collapse; margin: 0.5mm 0; color: ${NERO}; font-size: ${CORPO_PT}pt; }
.foglia th, .foglia td { border: 0.6px solid ${NERO}; padding: 0.15mm 1.2mm; text-align: left; vertical-align: middle; }
.foglia th { font-weight: 700; }
.katex { font-size: 1em; white-space: nowrap; }
.catena { display: flex; flex-wrap: wrap; align-items: center; gap: 0.8mm 1mm; margin: 1mm 0 0.5mm 0; }
.anello { border: 1px solid ${NERO}; border-radius: 1.5mm; padding: 0.4mm 1.2mm; }
.anello b, .chiave b, .passi b, .fatto b, .nodo b, .riquadro b { color: var(--c); }
.freccia { color: var(--c); font-weight: 700; }
.passi { margin: 0.8mm 0 0.5mm 0; padding-left: 6mm; }
.passi li { margin: 0.3mm 0; }
.passi li::marker { color: var(--c); font-weight: 700; }
.tempo { display: grid; grid-template-columns: max-content minmax(0, 1fr); column-gap: 2.5mm; row-gap: 0.6mm;
  margin: 1mm 0 0.5mm 1mm; border-left: 0.9px solid ${NERO}; padding-left: 2mm; }
.quando { color: var(--c); font-weight: 700; position: relative; }
.quando::before { content: ""; position: absolute; left: -3.3mm; top: 0.45em; width: 2mm; height: 2mm;
  border-radius: 50%; background: var(--c); }
.gruppo { display: flex; flex-wrap: wrap; gap: 0.8mm; margin: 1mm 0 0.5mm 0; }
.chiave { border: 1px solid var(--c); border-radius: 3mm; padding: 0.2mm 1.6mm; }
.riquadro { border: 1.6px solid var(--c); border-radius: 2mm; padding: 1mm 2mm; margin: 1mm 0 0.5mm 0; text-align: center; }
.riquadro > div { margin: 0.6mm 0; }
.mentale { display: grid; grid-template-columns: minmax(0, 1fr) max-content minmax(0, 1fr); align-items: center;
  gap: 0 3mm; margin: 1mm 0 0.5mm 0; }
.mentale .lato { display: flex; flex-direction: column; gap: 0.8mm; }
.mentale .nodo, .anello, .chiave { hyphens: auto; overflow-wrap: anywhere; }
.mentale .sx .nodo { text-align: right; border-right: 1.2px solid var(--c); padding-right: 1.5mm; }
.mentale .dx .nodo { border-left: 1.2px solid var(--c); padding-left: 1.5mm; }
.perno { border: 1.6px solid var(--c); border-radius: 50%; padding: 2mm 3mm; text-align: center; font-weight: 700; color: var(--c); }
.confronto { display: grid; gap: 0 3mm; margin: 1mm 0 0.5mm 0; }
.capo { font-weight: 700; color: var(--c); border-bottom: 1px solid var(--c); margin-bottom: 0.5mm; }
.flusso { display: grid; grid-template-columns: minmax(0, 1fr) max-content minmax(0, 1.3fr); align-items: center;
  column-gap: 1.2mm; margin: 1mm 0 0.5mm 0; }
.flusso .domanda { border: 1.4px solid var(--c); border-radius: 2mm; padding: 0.5mm 1.5mm; }
.flusso .si { color: var(--c); font-weight: 700; }
.flusso .esito { border: 0.9px solid ${NERO}; border-radius: 2mm; padding: 0.4mm 1.5mm; }
.flusso .esito > div { padding: 0.3mm 0; }
.flusso .esito > div + div { border-top: 0.5px dashed ${NERO}; }
.flusso .no { padding-left: 4mm; line-height: 1.25; }
.flusso b, .flusso .etichetta { color: var(--c); }
.piede { position: absolute; right: 0; bottom: 0; font-size: ${CORPO_PT}pt; color: ${NERO}; }
`;

// Controlla che niente esca dalla pagina, che i rami non sbordino dalla colonna e che la facciata non sfori.
function controlla() {
  const errori = [];
  const px = 96 / 25.4;
  const misure = [];
  document.querySelectorAll(".page").forEach((pagina, i) => {
    const o = pagina.getBoundingClientRect();
    const rami = [...pagina.querySelectorAll(".ramo")];
    const piede = pagina.querySelector(".piede");
    const piedeR = piede ? piede.getBoundingClientRect() : null;
    for (const ramo of rami) {
      const b = ramo.getBoundingClientRect();
      if (b.left < o.left - 1 || b.right > o.right + 1 || b.top < o.top - 1 || b.bottom > o.bottom + 1)
        errori.push(`facciata ${i + 1}: fuori pagina: ${ramo.textContent.trim().slice(0, 40)}`);
      if (piedeR && b.left < piedeR.right && piedeR.left < b.right && b.top < piedeR.bottom && piedeR.top < b.bottom)
        errori.push(`facciata ${i + 1}: ramo sopra il piede: ${ramo.textContent.trim().slice(0, 40)}`);
      const colonne = pagina.querySelector(".rami");
      const n = colonne ? Number(getComputedStyle(colonne).columnCount) || 1 : 1;
      const colonna = (colonne.getBoundingClientRect().width - (n - 1) * 6 * px) / n;
      if (!ramo.classList.contains("largo") && b.width > colonna + 2)
        errori.push(`facciata ${i + 1}: ramo più largo della colonna: ${ramo.textContent.trim().slice(0, 40)}`);
      for (const el of ramo.querySelectorAll("table, img, .katex, .anello, .chiave, .perno, .nodo, .domanda, .esito")) {
        const r = el.getBoundingClientRect();
        if (r.right > b.right + 1 || r.left < b.left - 1)
          errori.push(`facciata ${i + 1}: contenuto fuori dal ramo (${el.tagName.toLowerCase()}${el.className ? "." + el.className : ""}, ${Math.round(r.width / px)}mm): ${ramo.textContent.trim().slice(0, 40)}`);
      }
      for (const foglia of ramo.querySelectorAll(".foglia")) {
        const f = foglia.getBoundingClientRect();
        if (f.left < b.left - 1 || f.right > b.right + 1 || f.top < b.top - 1 || f.bottom > b.bottom + 1)
          errori.push(`facciata ${i + 1}: foglia fuori dal ramo: ${ramo.textContent.trim().slice(0, 40)}`);
      }
    }
    rami.forEach((a, j) => rami.slice(j + 1).forEach((c) => {
      const x = a.getBoundingClientRect();
      const y = c.getBoundingClientRect();
      const larghezza = Math.min(x.right, y.right) - Math.max(x.left, y.left);
      const altezza = Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top);
      if (larghezza > 2 && altezza > 2)
        errori.push(`facciata ${i + 1}: rami sovrapposti: ${a.textContent.trim().slice(0, 25)} / ${c.textContent.trim().slice(0, 25)}`);
    }));
    const fondo = rami.reduce((m, r) => Math.max(m, r.getBoundingClientRect().bottom), o.top);
    const libero = Math.round((o.bottom - fondo) / px);
    misure.push({ facciata: i + 1, libero_mm: libero });
    if (libero < 0) errori.push(`facciata ${i + 1}: sfora di ${-libero} mm`);
  });
  for (const m of misure) console.log(`facciata ${m.facciata}: spazio libero in fondo (mm): ${m.libero_mm}`);
  return errori;
}

async function main() {
  const out = path.resolve(USCITA);
  const katexCss = fs.readFileSync(path.join(KATEX_DIR, "katex.min.css"), "utf8")
    .replace(/url\(fonts\//g, `url(file://${KATEX_DIR}/fonts/`);
  const html = `<!doctype html><html lang="it"><head><meta charset="utf-8">
    <style>${katexCss}</style><style>${css}</style></head>
    <body>${facciate.map(facciata).join("")}</body></html>`;
  const htmlPath = path.join(path.dirname(CONTENUTO), "mappa_albero.html");
  fs.writeFileSync(htmlPath, html);

  const profilo = fs.mkdtempSync(path.join(os.tmpdir(), "brave-pdf-"));
  const browser = await puppeteer.launch({
    executablePath: BRAVE, headless: true, userDataDir: profilo,
    args: ["--no-first-run", "--disable-extensions", "--allow-file-access-from-files"],
  });
  try {
    const page = await browser.newPage();
    page.on("console", (m) => console.log(m.text()));
    await page.setViewport({ width: Math.round(LARGHEZZA_MM * PX_PER_MM), height: Math.round(ALTEZZA_MM * PX_PER_MM) });
    await page.emulateMediaType("print");
    await page.goto(`file://${htmlPath}`, { waitUntil: "networkidle0" });
    await page.evaluateHandle("document.fonts.ready");
    const errori = await page.evaluate(controlla);
    if (errori.length) console.error("ATTENZIONE:\n" + errori.join("\n"));
    await page.pdf({ path: out, printBackground: true, preferCSSPageSize: true });
    console.log("PDF scritto:", out);
    console.log("Copia su Saber: venv/bin/python -I strumenti/saber.py aggiorna");
  } finally {
    await browser.close();
    fs.rmSync(profilo, { recursive: true, force: true });
  }
}

main().catch((e) => { console.error("ERRORE:", e.message); process.exit(1); });
