// Mappa di Italiano a diagramma di flusso (A4 verticale, nero + blu): le figure retoriche (verifica del 15/12/2026).
// Richiesta dell'utente del 2026-12-14: domande in fila che portano a riconoscere la figura; il sì porta alla figura,
// il no scende alla domanda dopo. Tutte le 44 figure di figure.js (controllo in fondo al file); niente esempi dai testi.
// Versione precedente (tabelle e forme miste): ~/Documenti/Backup/mappa-figure-retoriche-prima-flusso-2026-12-14/
// Dalla radice del repo: node genera_albero.js figure-retoriche ~/Documenti/Scuola/Mappe/Italiano/Mappa_figure_retoriche.pdf
const figure = require("./figure.js");

const facciate = [
  {
    centro: "Figure retoriche: domande in fila<br><small>sì → figura · no ↓ domanda dopo · dopo un sì vai avanti lo stesso: un verso ha spesso più figure</small>",
    colonne: 1,
    rami: [
      { n: 1, h: "Da dove parto (leggi il verso ad alta voce)", forma: "flusso", fine: "<b>senso spostato</b> → vai al ramo <b>4 Significato</b>", foglie: [
        { l: "A", t: "Colpisce il <b>suono</b>? (rime, lettere che tornano, rumori)", si: "ramo <b>2 Suono</b>" },
        { l: "B", t: "Colpiscono l'<b>ordine</b> o la <b>ripetizione</b> delle parole?", si: "ramo <b>3 Posizione</b>" },
      ] },
      { n: 2, h: "Suono", forma: "flusso", fine: "nessuna di suono → torna a <b>B</b>", foglie: [
        { l: "S1", t: "Le parole <b>imitano un rumore</b>?", si: ["<b>onomatopea</b> · pura (miao) · normalizzata: parola vera (ticchettare)"] },
        { l: "S2", t: "I suoni danno solo un'<b>impressione</b> (cupo, aspro, dolce)?", si: "<b>fonosimbolismo</b> (/u/ cupa, /s/ sibilo, /r/ aspra)" },
        { l: "S3", t: "Due parole sono uguali <b>dalla vocale accentata in poi</b>?", si: [
          "tutti i suoni → <b>rima</b> · dentro il verso: <i>interna</i>",
          "solo le <b>vocali</b> → <b>assonanza</b>",
          "solo le <b>consonanti</b> → <b>consonanza</b>",
        ] },
        { l: "S4", t: "Una lettera o sillaba <b>torna</b> in parole vicine?", si: "<b>allitterazione</b>" },
        { l: "S5", t: "Due parole vicine <b>si somigliano</b>?", si: [
          "significato diverso → <b>paronomasia</b>",
          "stessa <b>radice</b> → <b>figura etimologica</b>",
          "stessa parola, <b>forma</b> diversa (genere, numero, tempo, caso) → <b>poliptoto</b>",
        ] },
      ] },
      { n: 5, h: "Alla fine, per ogni figura", forma: "passi", foglie: [
        { t: "<b>nome</b> della figura" },
        { t: "<b>citazione</b> con il n° del verso" },
        { t: "<b>effetto</b>: che cosa ottiene (ritmo, suono, enfasi, immagine)" },
      ] },
    ],
  },
  {
    centro: "Figure retoriche: domande in fila<br><small>posizione: ordine e ripetizione delle parole nella frase e nel verso</small>",
    colonne: 1,
    rami: [
      { n: 3, h: "Posizione", forma: "flusso", fine: "nessuna → passa al ramo <b>4 Significato</b>", foglie: [
        { l: "P1", t: "La stessa <b>parola si ripete</b>?", si: [
          "all'<b>inizio</b> di più versi o frasi → <b>anafora</b>",
          "alla <b>fine</b> di più versi o frasi → <b>epifora</b>",
          "<b>fine</b> di un verso → <b>inizio</b> del successivo → <b>anadiplosi</b>",
          "<b>subito</b>, di fila → <b>iterazione</b> (geminatio)",
          "a breve distanza, non di fila → <b>epanalessi</b>",
        ] },
        { l: "P2", t: "C'è un <b>elenco</b>?", si: [
          "intensità <b>crescente</b> → <b>climax</b> · decrescente → <b>anticlimax</b>",
          "elenco ordinato → <b>enumerazione</b>: solo virgole → <b>asindeto</b> (ritmo rapido) · «e… e… e» → <b>polisindeto</b> (ritmo lento)",
          "disordinato, caotico → <b>accumulazione</b>",
        ] },
        { l: "P3", t: "Due coppie di parole hanno lo stesso schema?", si: [
          "<b>A B · B A</b>, incrociato → <b>chiasmo</b>",
          "<b>A B · A B</b>, stesso ordine → <b>parallelismo</b>",
        ] },
        { l: "P4", t: "L'<b>ordine normale</b> delle parole è cambiato?", si: [
          "<b>due</b> parole vicine invertite → <b>anastrofe</b>",
          "parole legate <b>separate</b> da altre → <b>iperbato</b>",
        ] },
        { l: "P5", t: "Un verbo regge <b>due termini</b> ma si adatta a uno solo?", si: "<b>zeugma</b>" },
        { l: "P6", t: "La frase <b>non finisce</b> col verso e continua nel successivo?", si: "<b>enjambement</b>" },
      ] },
    ],
  },
  {
    centro: "Figure retoriche: domande in fila<br><small>significato: parole con un senso diverso da quello normale</small>",
    colonne: 1,
    rami: [
      { n: 4, h: "Significato", forma: "flusso", fine: "nessuna → torna ad <b>A</b> con il verso dopo", foglie: [
        { l: "G1", t: "C'è un <b>paragone</b>?", si: [
          "con <b>come</b>, simile a, sembra, pare → <b>similitudine</b>",
          "<b>senza</b> come: un termine al posto di uno simile → <b>metafora</b>",
          "realtà lontane, senza nessi logici → <b>analogia</b>",
          "un'immagine o un testo <b>intero</b> dice altro → <b>allegoria</b>",
        ] },
        { l: "G2", t: "Una cosa, un animale o un'idea fa o ha qualcosa di <b>umano</b>?", si: "<b>personificazione</b>" },
        { l: "G3", t: "Una parola sta <b>al posto</b> di un'altra (non simile)?", si: [
          "legame <b>logico</b>: contenente→contenuto, autore→opera, causa↔effetto, materia→oggetto, luogo→abitanti → <b>metonimia</b>",
          "<b>quantità</b>: parte↔tutto, singolare↔plurale, genere↔specie → <b>sineddoche</b>",
          "nome comune ↔ nome <b>proprio</b> → <b>antonomasia</b>",
          "un <b>giro di parole</b> al posto di un nome → <b>perifrasi</b>",
        ] },
        { l: "G4", t: "Ci sono due concetti <b>opposti</b>?", si: [
          "fusi in <b>una</b> espressione → <b>ossimoro</b>",
          "in parti <b>diverse</b> della frase → <b>antitesi</b>",
        ] },
        { l: "G5", t: "Sono unite parole di <b>sensi diversi</b> (vista, udito, tatto…)?", si: "<b>sinestesia</b>" },
        { l: "G6", t: "Un aggettivo è sulla parola <b>vicina</b>, a cui non spetta?", si: "<b>ipallage</b>" },
        { l: "G7", t: "Dice <b>di più</b>, <b>di meno</b> o il <b>contrario</b> del vero?", si: [
          "esagera, per eccesso o per difetto → <b>iperbole</b>",
          "nega il contrario (non è male) → <b>litote</b>",
          "attenua una cosa dura → <b>eufemismo</b>",
          "dice il contrario di ciò che pensa → <b>ironia</b>",
        ] },
        { l: "G8", t: "Si rivolge di colpo <b>a qualcuno</b> o a qualcosa («o…»)?", si: "<b>apostrofe</b>" },
        { l: "G9", t: "Fa una <b>domanda</b> che non aspetta risposta?", si: "<b>interrogativa retorica</b>" },
        { l: "G10", t: "Il discorso <b>si ferma</b> o dice di tacere?", si: [
          "interrotto davvero, in sospeso (…) → <b>reticenza</b>",
          "finge di non dirlo ma lo dice → <b>preterizione</b>",
        ] },
      ] },
    ],
  },
];

// Controllo: ogni figura di figure.js deve comparire in un esito della mappa.
const testo = JSON.stringify(facciate).toLowerCase();
const mancanti = figure.map((f) => f.nome.split(" (")[0].toLowerCase()).filter((n) => !testo.includes(`<b>${n}</b>`));
if (mancanti.length) throw new Error(`figure mancanti nel flusso: ${mancanti.join(", ")}`);

facciate.legenda = "Figure retoriche · diagramma di flusso";
module.exports = facciate;
