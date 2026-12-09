// Spiegazione completa sulle figure retoriche (Italiano, verifica del 15/12/2026).
// Contenuto da figure.js (fonti elencate lì e in inventario.tsv). Generare con:
//   node genera_doc.js figure-retoriche/spiegazione.js ~/Documenti/Scuola/Fonti/Italiano/Spiegazioni/Spiegazione_figure_retoriche.pdf
const figure = require("./figure.js");

const FAMIGLIE = [
  ["suono", "3 · Figure di suono", "L'effetto nasce dal <b>suono</b> delle parole (fonetica). Leggi il verso <b>ad alta voce</b>: rime, lettere ripetute, parole che imitano rumori."],
  ["significato", "4 · Figure di significato", "L'effetto nasce dal <b>significato</b> (semantica): una parola è usata in un senso diverso da quello normale, oppure accosta idee, sensi o toni in modo insolito."],
  ["posizione", "5 · Figure di posizione (ordine e ripetizione)", "L'effetto nasce dall'<b>ordine</b> delle parole nella frase e nel verso, o dalla loro <b>ripetizione</b>. Il libro chiama «figure di ripetizione» anafora, epifora e iterazione."],
];

const ORDINE_TESTI = [
  ["L'infinito", "Leopardi, L'infinito (1819)"],
  ["A Silvia", "Leopardi, A Silvia (1828)"],
  ["Il sabato del villaggio", "Leopardi, Il sabato del villaggio (1829)"],
  ["Canto notturno", "Leopardi, Canto notturno di un pastore errante dell'Asia (1829-1830)"],
  ["A se stesso", "Leopardi, A se stesso (1833)"],
  ["Novembre", "Pascoli, Novembre (Myricae)"],
  ["X agosto", "Pascoli, X agosto (Myricae)"],
  ["Il gelsomino notturno", "Pascoli, Il gelsomino notturno (Canti di Castelvecchio)"],
  ["La mia sera", "Pascoli, La mia sera (Canti di Castelvecchio)"],
  ["La pioggia nel pineto", "D'Annunzio, La pioggia nel pineto (Alcyone)"],
];

function scheda(f) {
  const blocchi = [
    { t: "box", tipo: "memo", titolo: f.nome[0].toUpperCase() + f.nome.slice(1), righe: [
      f.def,
      ...(f.es.length ? [`<i>Esempi:</i> ${f.es.join(" · ")}`] : []),
    ] },
    { t: "box", tipo: "facile", titolo: "Detto semplice", righe: [f.semplice] },
  ];
  if (f.testi.length) {
    blocchi.push({ t: "tab", larghezze: ["42%", "23%", "35%"], intest: ["nei testi", "dove", "perché"],
      righe: f.testi.map(([c, d, p]) => [c, d, p]) });
  }
  if (f.occhio) blocchi.push({ t: "box", tipo: "occhio", titolo: "Occhio", righe: [f.occhio] });
  blocchi.push({ t: "p", testo: `<small style="color:#666">Fonti: ${f.fonti.join(" · ")}</small>` });
  return blocchi;
}

function famiglia([fam, titolo, intro]) {
  return [
    { t: "sez", testo: titolo },
    { t: "p", testo: intro },
    ...figure.filter((f) => f.fam === fam).flatMap(scheda),
  ];
}

// Raccoglie, per ogni testo studiato, tutte le figure trovate nelle schede.
function poesiaPerPoesia() {
  return ORDINE_TESTI.flatMap(([chiave, titolo]) => {
    const righe = figure.flatMap((f) => f.testi
      .filter(([, dove]) => dove.startsWith(chiave))
      .map(([c, dove, perche]) => [dove.slice(chiave.length).replace(/^,\s*/, "") || "tutto il testo", c, `<b>${f.nome}</b>: ${perche}`]));
    righe.sort((a, b) => (parseInt(a[0].replace(/\D+/, ""), 10) || 0) - (parseInt(b[0].replace(/\D+/, ""), 10) || 0));
    return righe.length ? [
      { t: "p", testo: `<b>${titolo}</b> · ${righe.length} figure` },
      { t: "tab", larghezze: ["12%", "43%", "45%"], intest: ["versi", "citazione", "figura e perché"], righe },
    ] : [];
  });
}

module.exports = {
  titolo: "Italiano · Le figure retoriche",
  blocchi: [
    { t: "titolo", testo: "Le figure retoriche",
      sotto: "spiegazione completa per la verifica del 15/12/2026 · dispensa, mappa, schede del libro e testi studiati · riquadri gialli = detto semplice · bordo spesso = da sapere" },
    { t: "box", tipo: "facile", titolo: "Come usare questa spiegazione", righe: [
      "1) Leggi il <b>detto semplice</b> di ogni figura, poi la definizione completa.",
      "2) Guarda gli esempi <b>nei testi studiati</b>: la verifica chiede di riconoscere le figure nelle poesie fatte in classe.",
      "3) Alla fine (sezione 7) ripassa <b>poesia per poesia</b>, poi fai gli esercizi (file Esercizi_figure_retoriche.pdf) rispondendo a parole tue.",
    ] },

    { t: "sez", testo: "1 · Che cosa sono le figure retoriche" },
    { t: "p", testo: "Le figure retoriche sono procedimenti dello stile che servono a creare un <b>effetto</b> in una frase o in un verso: dare risalto a un'idea, creare musica, sorprendere, commuovere. Il linguaggio normale dice le cose nel modo più diretto; la figura retorica le dice in modo <b>diverso dal solito</b>, e quella differenza ha un significato. Si dividono in <b>tre categorie</b> (famiglie), secondo dove nasce l'effetto." },
    { t: "tab", larghezze: ["22%", "39%", "39%"], intest: ["famiglia", "dove nasce l'effetto", "domanda da farsi"], righe: [
      ["<b>suono</b>", "nella fonetica, cioè nel suono delle parole", "Se leggo ad alta voce, che cosa sento?"],
      ["<b>significato</b>", "nella semantica, cioè nel senso delle parole", "La parola vuol dire proprio quello che dice?"],
      ["<b>posizione</b>", "nell'ordine delle parole nella frase e nel verso, e nelle ripetizioni", "Le parole sono al loro posto normale? Qualcosa si ripete?"],
    ] },
    { t: "box", tipo: "occhio", titolo: "Le classificazioni cambiano da libro a libro", righe: [
      "La dispensa mette <b>poliptoto</b> e <b>figura etimologica</b> tra le figure di suono; altri manuali le mettono tra quelle di ripetizione. Il libro parla di «figure di ripetizione» per anafora, epifora e iterazione. In verifica conta <b>riconoscere la figura e spiegarne l'effetto</b>, non la famiglia.",
    ] },

    { t: "sez", testo: "2 · Come trovarle in una poesia: il metodo" },
    { t: "box", tipo: "passi", titolo: "Quattro passaggi, verso per verso", righe: [
      "<b>1. Leggi ad alta voce</b> → suono: rime (anche interne), lettere che tornano (allitterazione), parole che imitano rumori (onomatopea), parole quasi uguali (paronomasia).",
      "<b>2. Cerca il senso spostato</b> → significato: c'è «come»? (similitudine); una cosa è chiamata con il nome di un'altra? (metafora, metonimia, sineddoche, perifrasi); ci sono opposti? (antitesi, ossimoro); sensi mescolati? (sinestesia); il poeta parla a qualcuno? (apostrofe); domande senza risposta? puntini? (interrogativa retorica, reticenza).",
      "<b>3. Guarda inizio e fine dei versi e l'ordine</b> → posizione: parole uguali all'inizio (anafora) o alla fine (epifora), fine → inizio (anadiplosi), ripetute di fila (iterazione); frase che scavalca il verso (enjambement); parole invertite (anastrofe, iperbato); schemi ABBA o ABAB (chiasmo, parallelismo); elenchi con o senza «e» (polisindeto, asindeto); scale di intensità (climax).",
      "<b>4. Scrivi la risposta completa</b>: <b>nome</b> della figura + <b>citazione</b> tra virgolette con il numero del verso + <b>effetto</b> (che cosa ottiene il poeta). Esempio di struttura: «Al v. 15 c'è un ossimoro, “il naufragar m'è dolce”: il naufragio, che è morte, diventa piacere, perché perdersi nell'infinito è dolce».",
    ] },

    ...FAMIGLIE.flatMap(famiglia),

    { t: "sez", testo: "6 · Coppie da non confondere" },
    { t: "tab", larghezze: ["26%", "37%", "37%"], intest: ["coppia", "la prima", "la seconda"], righe: [
      ["similitudine / metafora", "c'è «come», «simile a», «sembra»", "il paragone è sottinteso: una cosa <b>è</b> l'altra"],
      ["metafora / allegoria", "una parola o un'espressione", "un'immagine lunga o un testo intero da interpretare"],
      ["metonimia / sineddoche", "legame <b>logico</b> (contenente, autore, causa, materia, luogo)", "legame di <b>quantità</b> (parte/tutto, singolare/plurale)"],
      ["antitesi / ossimoro", "opposti in parti diverse, messi a confronto", "opposti fusi in una sola espressione"],
      ["anafora / epifora", "ripetizione all'<b>inizio</b> dei versi", "ripetizione alla <b>fine</b> dei versi"],
      ["anadiplosi / iterazione", "fine di un verso → inizio del successivo", "parola ripetuta subito, di fila"],
      ["anastrofe / iperbato", "due parole vicine invertite", "parole legate separate da altre"],
      ["chiasmo / parallelismo", "incrociato ABBA", "stesso ordine ABAB"],
      ["preterizione / reticenza", "fingo di tacere, ma dico", "mi interrompo davvero (...)"],
      ["onomatopea / fonosimbolismo", "la parola imita un rumore", "i suoni creano un'atmosfera senza imitare un rumore"],
      ["paronomasia / figura etimologica / poliptoto", "suono simile, senso diverso", "stessa radice · stessa parola in altra forma"],
      ["asindeto / polisindeto", "elenco con sole virgole: ritmo rapido, spezzato", "elenco con «e» ripetute: ritmo lento, che si allarga"],
      ["climax / anticlimax", "intensità crescente", "intensità decrescente"],
    ] },

    { t: "sez", testo: "7 · Le figure poesia per poesia" },
    { t: "p", testo: "Tutte le figure delle sezioni 3-5 trovate nei testi studiati in classe (lezioni su ClasseViva dal 17/9 al 17/11), riordinate per poesia e per verso. Ripassa una poesia per volta con il testo davanti." },
    ...poesiaPerPoesia(),

    { t: "sez", testo: "8 · Errori e dubbi delle fonti" },
    { t: "tab", larghezze: ["25%", "75%"], intest: ["dove", "che cosa"], righe: [
      ["dispensa del prof, anadiplosi", "La definisce «ripetizione a breve distanza della stessa parola» con l'esempio «Ma perché, perché...». Per i manuali e per il libro quella è l'<b>iterazione</b>; l'anadiplosi è la ripresa della parola finale di un verso all'inizio del successivo («Ahi come, / come passata sei»). È la dispensa del prof: in verifica dai la definizione giusta e, se serve, cita anche la sua («secondo la dispensa è anadiplosi; in senso stretto è un'iterazione»). Si può anche chiedere al prof prima della verifica quale definizione vuole."],
      ["mappa di 1 pagina, rima", "«accento tonico identico» non basta: nella rima sono uguali <b>tutti i suoni</b> dalla vocale accentata in poi."],
      ["mappa di 1 pagina, anadiplosi", "«enfatizzare ripetendo una parola»: stesso errore della dispensa."],
      ["dispensa, metafora", "L'esempio «Le spighe di grano ondeggiavano lente» è debole: il mare non viene nominato, quindi il paragone si intuisce appena. Meglio «mi perdo nel tuo sorriso» o «fango è il mondo»."],
      ["dispensa, sineddoche", "«L'Italia ha vinto» per molti manuali è metonimia (luogo per gli abitanti), per altri sineddoche (il tutto per la parte). Se capita in verifica, scrivi il ragionamento."],
      ["dispensa, preterizione", "Chiede quale altra figura sia «tuo figlio» detto al genitore invece del nome: è una <b>perifrasi</b> (giro di parole al posto del nome)."],
    ] },

    { t: "sez", testo: "9 · Fonti" },
    { t: "p", testo: "Dispensa «Figure retoriche» del prof (7 pagine, ClasseViva → Didattica, 14/9/2026) e mappa di 1 pagina dell'utente (~/Documenti/Scuola/Fonti/Italiano) · libro «Una grande esperienza di sé» vol. 5, schede «Illuminare le figure»: onomatopea p. 355, sinestesia p. 379, epifora p. 454, iterazione p. 455; volume su Leopardi: apostrofe p. 80, antitesi p. 100, perifrasi p. 105, domande sulle figure (Ultimo canto di Saffo, L'infinito, Dialogo della Natura e di un Islandese) · analisi già fatte: Spiegazione_decadentismo_pascoli_dannunzio.pdf (appunti Saber 4/11 e 6/11) e «Leopardi e Verga - parafrasi commento figure.docx» · testi delle poesie da Wikisource (Canti ed. Ginzburg 1938, Myricae, Canti di Castelvecchio, Alcyone), versi numerati e controllati." },
  ],
};
