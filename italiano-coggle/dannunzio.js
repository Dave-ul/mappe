// Mappa mentale di Gabriele d'Annunzio: stessi contenuti della mappa Coggle "Gabriele D'annunzio" (77 nodi,
// 2026-12-01), riordinati nel formato delle altre mappe mentali (A4 orizzontale fronte-retro, rami numerati, 12 pt).
// Generatore: node genera_mentale.js italiano-coggle/dannunzio.js ~/Documenti/Scuola/Mappe/Mappa_mentale_DAnnunzio.pdf

const COLORI = ["#3d64d8", "#1597d8", "#19a9ab", "#2e9e3a", "#6a9f12", "#d9701a"];

const facciate = [
  {
    centro: "Gabriele d'Annunzio<br><small>vita e poetica</small>",
    rami: [
      { n: 1, h: "Nascita e studi", lato: "dx", colore: COLORI[0], foglie: [
        { t: "<b>1863</b> nasce a Pescara, famiglia benestante" },
        { t: "collegio Cicognini a Prato: primo in tutto" },
        { t: "Roma: salotti mondani e giornali" },
        { t: "sa vendersi: pubblicità e mass media" },
      ] },
      { n: 2, h: "Amori e debiti", lato: "dx", colore: COLORI[1], foglie: [
        { t: "<b>1883</b> sposa Maria Hardouin, poi la lascia" },
        { t: "Eleonora Duse (attrice)" },
        { t: "vita di lusso alla Capponcina" },
        { t: "<b>1910</b> scappa in Francia dai creditori" },
      ] },
      { n: 3, h: "Guerra e politica", lato: "dx", colore: COLORI[2], foglie: [
        { t: "interventista: si arruola nella 1ª guerra" },
        { t: "<b>1916</b> incidente aereo, perde un occhio" },
        { t: "<b>1919-1920</b> impresa di Fiume" },
        { t: "vicino al fascismo ma messo da parte" },
        { t: "<b>1921</b> si ritira al Vittoriale (lago di Garda)" },
        { t: "<b>1938</b> muore a Gardone" },
      ] },
      { n: 6, h: "Panismo e lingua", lato: "sx", colore: COLORI[5], foglie: [
        { t: "panismo: l'io si fonde con la natura (Alcyone)" },
        { t: "nuovo Rinascimento: antico + modernità industriale" },
        { t: "artefice della lingua: parole rare e preziose" },
      ] },
      { n: 5, h: "Superomismo", lato: "sx", colore: COLORI[4], foglie: [
        { t: "Nietzsche" },
        { t: "superuomo: agisce al di là del bene e del male" },
        { t: "poeta-vate: guida il popolo" },
        { t: "nazionalismo e colonialismo" },
      ] },
      { n: 4, h: "Estetismo", lato: "sx", colore: COLORI[3], foglie: [
        { t: "Decadentismo: critica alla società borghese" },
        { t: "esteta = dandy (Oscar Wilde)" },
        { t: "vita come opera d'arte" },
        { t: "culto della bellezza, sensuale" },
        { t: "contro la morale borghese" },
      ] },
    ],
  },
  {
    centro: "Gabriele d'Annunzio<br><small>opere e testi</small>",
    rami: [
      { n: 7, h: "Il piacere (1889)", lato: "dx", colore: COLORI[0], foglie: [
        { t: "Andrea Sperelli: l'esteta" },
        { t: "Elena Muti: la passione" },
        { t: "Maria Ferres: l'amore spirituale" },
        { t: "finisce solo: crisi dell'esteta" },
        { t: "<i>testi:</i> un destino eccezionale intaccato dallo squilibrio · un ambiguo culto della purezza" },
      ] },
      { n: 8, h: "Romanzi del superuomo", lato: "dx", colore: COLORI[1], foglie: [
        { t: "Le vergini delle rocce (1895): Claudio Cantelmo" },
        { t: "<i>testo:</i> la malinconia di Cantelmo" },
      ] },
      { n: 9, h: "Teatro", lato: "dx", colore: COLORI[2], foglie: [
        { t: "scritto per Eleonora Duse" },
        { t: "La figlia di Iorio (1904)" },
      ] },
      { n: 12, h: "Notturno (1921)", lato: "sx", colore: COLORI[5], foglie: [
        { t: "scritto bendato dopo l'incidente" },
        { t: "frammenti: sensi, ricordi, morte" },
        { t: "prosa lirica: più umano" },
        { t: "<i>testi:</i> in balìa di un udito ossessivo · l'allucinazione del giacinto" },
      ] },
      { n: 11, h: "Testi di Alcyone", lato: "sx", colore: COLORI[4], foglie: [
        { t: "la sera fiesolana" },
        { t: "le stirpi canore" },
        { t: "la pioggia nel pineto: Ermione, si trasformano in piante; musicalità, suoni della pioggia" },
        { t: "i pastori: settembre, transumanza, nostalgia dell'Abruzzo" },
      ] },
      { n: 10, h: "Laudi", lato: "sx", colore: COLORI[3], foglie: [
        { t: "7 libri = stelle delle Pleiadi" },
        { t: "<b>Maia</b> (1903): viaggio del nuovo Ulisse" },
        { t: "<b>Elettra</b> (1904): nazionalismo" },
        { t: "<b>Alcyone</b> (1903): estate, panismo" },
        { t: "<b>Merope</b> (1912): guerra di Libia" },
      ] },
    ],
  },
];

facciate.legenda = "Gabriele d'Annunzio · dalla mappa Coggle";
module.exports = facciate;
