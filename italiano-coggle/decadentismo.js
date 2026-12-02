// Mappa mentale del Decadentismo: stessi contenuti della mappa Coggle "Decadentismo" (70 nodi, 2026-12-01),
// riordinati nel formato delle altre mappe mentali (A4 orizzontale fronte-retro, rami numerati, 12 pt).
// Generatore: node genera_mentale.js italiano-coggle/decadentismo.js ~/Documenti/Scuola/Mappe/Mappa_mentale_Decadentismo.pdf

const COLORI = ["#3d64d8", "#1597d8", "#19a9ab", "#2e9e3a", "#6a9f12", "#d9701a"];

const facciate = [
  {
    centro: "Decadentismo<br><small>origini, caratteri, correnti</small>",
    rami: [
      { n: 1, h: "Origini", lato: "dx", colore: COLORI[0], foglie: [
        { t: "fine Ottocento (1880-1900)" },
        { t: "tra Romanticismo e Naturalismo" },
        { t: "<b>1883</b> Verlaine, «Languore»" },
        { t: "<b>1886</b> rivista «Le Décadent»" },
        { t: "decadente: prima insulto, poi orgoglio" },
      ] },
      { n: 2, h: "Caratteri", lato: "dx", colore: COLORI[1], foglie: [
        { t: "sfiducia nella ragione scientifica" },
        { t: "critica al progresso" },
        { t: "critica alla società borghese" },
        { t: "arte = conoscenza superiore (intuizione)" },
      ] },
      { n: 3, h: "Filosofi", lato: "dx", colore: COLORI[2], foglie: [
        { t: "Kierkegaard: angoscia" },
        { t: "Schopenhauer: pessimismo" },
        { t: "Nietzsche: superuomo, «Dio è morto»" },
      ] },
      { n: 6, h: "Maledettismo", lato: "sx", colore: COLORI[5], foglie: [
        { t: "vita sregolata, contro il perbenismo" },
        { t: "miseria, malattia, morte precoce" },
        { t: "aristocratico: «vivere inimitabile»" },
      ] },
      { n: 5, h: "Estetismo", lato: "sx", colore: COLORI[4], foglie: [
        { t: "esteta = dandy (Oscar Wilde)" },
        { t: "vita come opera d'arte" },
        { t: "culto della bellezza, sensuale" },
        { t: "contro la morale borghese" },
        { t: "Nietzsche + estetismo → superomismo → poeta-vate" },
      ] },
      { n: 4, h: "Simbolismo", lato: "sx", colore: COLORI[3], foglie: [
        { t: "sapere analogico" },
        { t: "mondo = simbolo da decifrare" },
        { t: "musica: fonosimbolismo, sinestesie" },
        { t: "→ il fanciullino (Pascoli)" },
      ] },
    ],
  },
  {
    centro: "Decadentismo<br><small>autori e parole chiave</small>",
    rami: [
      { n: 7, h: "Francia: Baudelaire", lato: "dx", colore: COLORI[0], foglie: [
        { t: "prima: parnassiani, «l'arte per l'arte»" },
        { t: "<b>1857</b> I fiori del male (fiori malsani)" },
        { t: "spleen (noia) e ideale" },
        { t: "l'albatro: in volo ammirato, a terra deriso" },
        { t: "corrispondenze: sinestesie" },
        { t: "perdita d'aureola: il poeta perde il ruolo" },
      ] },
      { n: 8, h: "Francia: simbolisti", lato: "dx", colore: COLORI[1], foglie: [
        { t: "Verlaine: musica e sfumatura" },
        { t: "Rimbaud: poeta veggente" },
        { t: "Mallarmé: parola pura, pagina bianca" },
        { t: "<b>1884</b> «I poeti maledetti»" },
        { t: "<b>1886</b> Manifesto del Simbolismo" },
        { t: "Huysmans: «Controcorrente» (Des Esseintes)" },
      ] },
      { n: 11, h: "Parole chiave", lato: "sx", colore: COLORI[4], foglie: [
        { t: "poeta-vate: sacerdote, veggente" },
        { t: "panismo: fusione con la natura" },
        { t: "languore e decadenza" },
        { t: "malattia, oppio e morte" },
        { t: "femme fatale: Salomè" },
        { t: "gusto per l'esotico" },
        { t: "arte gratuita: «l'arte per l'arte»" },
      ] },
      { n: 10, h: "Italia", lato: "sx", colore: COLORI[3], foglie: [
        { t: "Pascoli: simbolismo, il fanciullino" },
        { t: "<b>1891</b> Myricae" },
        { t: "D'Annunzio: estetismo, superuomo, poeta-vate" },
        { t: "<b>1889</b> Il piacere" },
        { t: "Grazia Deledda: Nobel 1926" },
        { t: "Fogazzaro" },
      ] },
      { n: 9, h: "Inghilterra", lato: "sx", colore: COLORI[2], foglie: [
        { t: "Oscar Wilde: il dandy" },
        { t: "<b>1891</b> «Il ritratto di Dorian Gray»" },
        { t: "edonismo: il piacere sopra la morale" },
        { t: "«tutta l'arte è perfettamente inutile»" },
        { t: "pittori preraffaelliti" },
      ] },
    ],
  },
];

facciate.legenda = "Decadentismo · dalla mappa Coggle";
module.exports = facciate;
