// Mappa di Italiano nello stile ad albero (A4 verticale, nero + blu): le figure retoriche (verifica del 15/12/2026).
// Definizioni brevi da figure.js (stesse fonti della spiegazione), come in contenuto_mappa.js; niente esempi né rimandi.
// Dalla radice del repo: node genera_albero.js figure-retoriche ~/Documenti/Scuola/Mappe/Italiano/Mappa_figure_retoriche.pdf
const figure = require("./figure.js");

const righe = (fam) => figure.filter((f) => f.fam === fam).map((f) => [`<b>${f.nome}</b>`, f.breve]);
const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

const facciate = [
  {
    centro: "Figure retoriche<br><small>tre famiglie · suono · significato: paragoni e scambi</small>",
    rami: [
      { n: 1, h: "Che cosa guardo", largo: true, forma: "mentale", centro: "figure<br>retoriche", foglie: [
        { t: "<b>suono</b>: come <b>suonano</b> le parole (fonetica)" },
        { t: "<b>significato</b>: che cosa <b>vogliono dire</b>: senso spostato (semantica)" },
        { t: "<b>posizione</b>: <b>ordine</b> e <b>ripetizione</b> delle parole nella frase e nel verso" },
        { t: "sempre: <b>figura</b> + <b>effetto</b> (che cosa ottiene)" },
      ] },
      { n: 2, h: "Suono", largo: true, foglie: [
        { t: tab(null, righe("suono")) },
      ] },
      { n: 3, h: "Significato", largo: true, foglie: [
        { t: tab(null, righe("significato").slice(0, 9)) },

      ] },
      { n: 5, h: "Vedo → è", foglie: [
        { t: tab(null, [
          ["paragone con «come»", "similitudine · senza → metafora · testo intero → allegoria"],
          ["scambio di parole", "legame logico → metonimia · quantità → sineddoche"],
          ["parola ripetuta", "inizio → anafora · fine → epifora · fine→inizio → anadiplosi · di fila → iterazione"],
          ["suoni ripetuti", "rima: tutto dalla vocale accentata · solo vocali → assonanza · solo consonanti → consonanza · lettera iniziale o vicina → allitterazione"],
        ]) },
      ] },
      { n: 4, h: "Metodo, verso per verso", largo: true, forma: "passi", foglie: [
        { t: "leggi ad <b>alta voce</b> → suono: rime, lettere che tornano, rumori" },
        { t: "cerca il <b>senso spostato</b> → significato: «come»? nome di un'altra cosa? opposti? sensi mescolati? parla a qualcuno? domande, puntini?" },
        { t: "guarda <b>inizio e fine</b> dei versi e l'<b>ordine</b> → posizione" },
        { t: "scrivi: <b>nome</b> + <b>citazione</b> con il n° del verso + <b>effetto</b>" },
      ] },
      { n: 6, h: "Da non confondere", foglie: [
        { t: tab(null, [
          ["onomatopea", "<b>imita</b> un rumore"],
          ["fonosimbolismo", "crea un'<b>impressione</b>, non imita"],
          ["paronomasia", "suono simile, significato diverso"],
          ["figura etimologica", "stessa <b>radice</b>"],
          ["poliptoto", "stessa <b>parola</b>, forma diversa"],
          ["metafora", "una parola"],
          ["allegoria", "un'immagine lunga o un testo intero"],
        ]) },
        { t: "Pascoli, D'Annunzio: «metafora (analogia)»" },
      ] },
    ],
  },
  {
    centro: "Figure retoriche<br><small>significato: opposti e tono · posizione</small>",
    rami: [
      { n: 1, h: "Significato", largo: true, foglie: [
        { t: tab(null, righe("significato").slice(9)) },
      ] },
      { n: 3, h: "Vedo → è", foglie: [
        { t: tab(null, [
          ["opposti", "in una sola espressione → ossimoro · in parti diverse → antitesi"],
          ["frase che si ferma", "fingo di tacere ma dico → preterizione · taccio davvero (...) → reticenza"],
          ["elenco", "sale o scende → climax, anticlimax · ordinato → enumerazione · caotico → accumulazione"],
          ["ordine delle parole", "2 vicine scambiate → anastrofe · legate ma separate → iperbato"],
          ["sensi diversi", "vista + tatto, udito + vista… → sinestesia"],
        ]) },
      ] },
      { n: 4, h: "Incrociato o parallelo", forma: "confronto", colonne: [
        { h: "chiasmo", foglie: [{ t: "<b>A B · B A</b>, incrociato" }] },
        { h: "parallelismo", foglie: [{ t: "<b>A B · A B</b>, stesso ordine" }] },
      ] },
      { n: 5, h: "Elenco senza o con «e»", forma: "confronto", colonne: [
        { h: "asindeto", foglie: [{ t: "solo virgole: ritmo rapido, spezzato" }] },
        { h: "polisindeto", foglie: [{ t: "«e... e... e»: ritmo lento, che si allarga" }] },
      ] },
      { n: 6, h: "Opposti", forma: "confronto", colonne: [
        { h: "antitesi", foglie: [{ t: "in parti diverse, in parallelo" }] },
        { h: "ossimoro", foglie: [{ t: "fusi in una sola espressione" }] },
      ] },
      { n: 7, h: "Intensità", forma: "confronto", colonne: [
        { h: "climax", foglie: [{ t: "crescente" }] },
        { h: "anticlimax", foglie: [{ t: "decrescente" }] },
      ] },


      { n: 2, h: "Posizione", largo: true, foglie: [
        { t: tab(null, righe("posizione")) },
      ] },
    ],
  },
];

facciate.legenda = "Figure retoriche · suono, significato, posizione";
module.exports = facciate;
