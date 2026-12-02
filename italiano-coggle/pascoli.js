// Mappa mentale di Giovanni Pascoli: stessi contenuti della mappa Coggle "Giovanni Pascoli" (90 nodi, 2026-12-01),
// riordinati nel formato delle altre mappe mentali (A4 orizzontale, rami numerati, 12 pt).
// Generatore: node genera_mentale.js italiano-coggle/pascoli.js ~/Documenti/Scuola/Mappe/Mappa_mentale_Pascoli.pdf

const COLORI = ["#3d64d8", "#1597d8", "#19a9ab", "#2e9e3a", "#6a9f12", "#d9701a", "#c2410c", "#b4235a", "#7c3aed",
  "#0f766e", "#a16207"];

const facciate = [
  {
    centro: "Giovanni Pascoli<br><small>vita e poetica</small>",
    rami: [
      { n: 1, h: "Nascita e traumi", lato: "dx", colore: COLORI[0], foglie: [
        { t: "<b>1855</b> nasce a San Mauro di Romagna" },
        { t: "famiglia agiata" },
        { t: "<b>10 agosto 1867</b> muore il padre" },
        { t: "<b>1868</b> morte madre e sorella" },
        { t: "<b>1871</b> morte fratello Luigi" },
        { t: "<b>1912</b> muore" },
      ] },
      { n: 2, h: "Studi", lato: "dx", colore: COLORI[1], foglie: [
        { t: "collegio a Urbino: eccelle in lingue classiche" },
        { t: "scuola a Firenze dopo i lutti" },
        { t: "università: Lettere a Bologna, sotto Carducci" },
        { t: "borse di studio: perde e riottiene (cause politiche)" },
      ] },
      { n: 3, h: "Lavoro e politica", lato: "dx", colore: COLORI[2], foglie: [
        { t: "insegna nei licei: Matera, Massa, Livorno" },
        { t: "<b>1895</b> con Maria a Castelvecchio di Barga" },
        { t: "<b>1905</b> cattedra di letteratura italiana a Bologna" },
        { t: "giovane socialista: arrestato" },
        { t: "anziano nazionalista: poeta-vate" },
      ] },
      { n: 6, h: "Simbolismo e Decadentismo", lato: "sx", colore: COLORI[5], foglie: [
        { t: "sapere analogico" },
        { t: "mondo = simbolo da interpretare" },
        { t: "critica alla società borghese" },
      ] },
      { n: 5, h: "Il fanciullino (1897)", lato: "sx", colore: COLORI[4], foglie: [
        { t: "meraviglia: vede le cose come la prima volta" },
        { t: "no retorica: poesia pura" },
        { t: "poeta delle piccole cose" },
        { t: "ogni cosa ha lo stesso valore" },
      ] },
      { n: 4, h: "Il nido", lato: "sx", colore: COLORI[3], foglie: [
        { t: "la famiglia da ricostruire dopo i lutti" },
        { t: "trauma: resta sempre bambino" },
        { t: "<b>1895</b> Ida si sposa: tradimento del nido" },
      ] },
    ],
  },
  {
    centro: "Giovanni Pascoli<br><small>opere, testi e stile</small>",
    rami: [
      { n: 7, h: "Raccolte", lato: "dx", colore: COLORI[0], foglie: [
        { l: "Myricae (1891)", t: "tamerici (Virgilio): cose umili; natura e morte dei familiari" },
        { l: "Poemetti (1897)", t: "terzine dantesche, racconti" },
        { l: "Canti di Castelvecchio (1903)", t: "il nido ricostruito con Maria" },
        { l: "Poemi conviviali (1904)", t: "miti classici (Ulisse)" },
      ] },
      { n: 8, h: "Discorso", lato: "dx", colore: COLORI[1], foglie: [
        { l: "La grande Proletaria si è mossa (1911)", t: "guerra in Libia: nazionalismo" },
      ] },
      { n: 9, h: "X agosto", lato: "dx", colore: COLORI[2], foglie: [
        { t: "morte del padre: 10 agosto 1867" },
        { t: "rondine ↔ uomo: il nido" },
        { t: "il padre come Gesù: vittima che perdona" },
        { t: "cielo infinito e immortale, lontano dal male" },
        { t: "come il Pastore errante di Leopardi" },
      ] },
      { n: 10, h: "L'assiuolo", lato: "dx", colore: COLORI[3], foglie: [
        { t: "«chiù»: onomatopea del verso dell'uccello" },
        { t: "notte di luna: mistero e presagio di morte" },
      ] },
      { n: 11, h: "Temporale · Il lampo · Il tuono", lato: "dx", colore: COLORI[4], foglie: [
        { t: "impressionismo: immagini rapide" },
        { t: "frasi nominali e onomatopee" },
        { t: "il lampo: la casa appare e sparisce (il nido)" },
      ] },
      { n: 17, h: "Metrica", lato: "sx", colore: COLORI[10], foglie: [
        { t: "sperimenta" },
        { t: "recupera la letteratura latina" },
        { t: "grande latinista ma non grande critico" },
      ] },
      { n: 16, h: "Lessico e sintassi", lato: "sx", colore: COLORI[9], foglie: [
        { t: "semplice e umile" },
        { t: "tecnicismi (botanica, zoologia)" },
        { t: "dialettismi e parole campagnole" },
        { t: "paratassi: frasi brevi e nominali" },
      ] },
      { n: 15, h: "Suono", lato: "sx", colore: COLORI[8], foglie: [
        { t: "onomatopee" },
        { t: "fonosimbolismo" },
      ] },
      { n: 14, h: "La mia sera", lato: "sx", colore: COLORI[7], foglie: [
        { t: "la quiete dopo il temporale" },
        { t: "le campane riportano all'infanzia e alla madre" },
      ] },
      { n: 13, h: "Il gelsomino notturno", lato: "sx", colore: COLORI[6], foglie: [
        { t: "scritta per le nozze di un amico" },
        { t: "fiori che si aprono di notte: eros visto da fuori" },
      ] },
      { n: 12, h: "Novembre", lato: "sx", colore: COLORI[5], foglie: [
        { t: "mattinata dei primi di novembre" },
        { t: "sembra primavera ma è morte (vita, morte, morte)" },
        { t: "sensi: olfatto, vista, udito" },
        { t: "zeugma: cielo e terra" },
        { t: "orti / morti: luoghi vitali inghiottiti dalla morte" },
        { t: "la punteggiatura scandisce ogni dettaglio" },
      ] },
    ],
  },
];

facciate.legenda = "Giovanni Pascoli · dalla mappa Coggle";
module.exports = facciate;
