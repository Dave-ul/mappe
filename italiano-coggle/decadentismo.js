// Mappa del Decadentismo (A4 verticale fronte-retro, nero + blu, forme miste): tutte le parole dei nodi della mappa
// Coggle "Decadentismo" (70 nodi, 2026-12-01) e, dal 2026-12-09, date, temi e parole chiave della spiegazione
// completa (decadentismo/cap6_simbolismo.js, cap7_decadentismo.js e inventario): linee del tempo, catene, confronti,
// tabelle. Dalla radice del repo: node genera_albero.js italiano-coggle/decadentismo.js ~/Documenti/Scuola/Mappe/Italiano/Mappa_decadentismo.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

const facciate = [
  {
    centro: "Decadentismo<br><small>origini, caratteri, correnti</small>",
    rami: [
      { n: 1, h: "Origini", forma: "tempo", foglie: [
        { l: "1850-85", t: "parnassiani: forma perfetta contro il sentimentalismo romantico" },
        { l: "1880-1900", t: "fine Ottocento (1880-1900): tra Romanticismo e Naturalismo" },
        { l: "1883", t: "Verlaine, «Languore»: «Sono l'Impero alla fine della decadenza»" },
        { l: "1886", t: "rivista «Le Décadent» (Baju)" },
      ] },
      { n: 2, h: "La parola «decadente»", forma: "catena", foglie: [
        { t: "decadente: prima insulto (positivisti)" }, { t: "poi orgoglio" },
      ] },
      { n: 3, h: "Due fasi", forma: "confronto", colonne: [
        { h: "decadente", foglie: [{ t: "fine Ottocento" }, { t: "Pascoli, D'Annunzio" }] },
        { h: "modernista", foglie: [{ t: "Novecento" }, { t: "Svevo, Pirandello, Ungaretti, Montale" }] },
      ] },
      { n: 4, h: "Caratteri", forma: "mentale", centro: "nuovo<br>clima", foglie: [
        { t: "sfiducia nella ragione scientifica" },
        { t: "critica al progresso" },
        { t: "critica alla società borghese" },
        { t: "arte = conoscenza superiore (intuizione)" },
      ] },
      { n: 5, h: "Filosofi", foglie: [
        { t: tab(null, [
          ["Kierkegaard: angoscia", "esistenziale: né scienza né metafisica spiegano la vita"],
          ["Schopenhauer: pessimismo", "valore dell'arte"],
          ["Nietzsche: superuomo, «Dio è morto»", "individualista, vitalista, nichilista"],
        ]) },
      ] },
      { n: 6, h: "Dai parnassiani ai simbolisti", forma: "confronto", colonne: [
        { h: "parnassiani (Gautier)", foglie: [{ t: "forma perfetta, metrica classica" }, { t: "temi antichi, freddi" }] },
        { h: "simbolisti", foglie: [{ t: "musica, mistero, intuizione" }, { t: "anacoluti, ellissi (Moréas)" }] },
      ] },
      { n: 7, h: "Correnti", largo: true, forma: "confronto", colonne: [
        { h: "Simbolismo", foglie: [
          { t: "sapere analogico" }, { t: "mondo = simbolo da decifrare" }, { t: "musica: fonosimbolismo, sinestesie" },
          { t: "→ il fanciullino (Pascoli)" },
        ] },
        { h: "Estetismo", foglie: [
          { t: "esteta = dandy (Oscar Wilde)" }, { t: "vita come opera d'arte" }, { t: "culto della bellezza, sensuale" },
          { t: "contro la morale borghese" }, { t: "Nietzsche + estetismo → superomismo → poeta-vate" },
        ] },
        { h: "Maledettismo", foglie: [
          { t: "vita sregolata, contro il perbenismo" }, { t: "miseria, malattia, morte precoce" },
          { t: "aristocratico: «vivere inimitabile»" }, { t: "poeti assoluti, in urto con il loro tempo" },
        ] },
      ] },
      { n: 8, h: "Parole chiave", largo: true, foglie: [
        { t: tab(["parola", "che cosa vuol dire"], [
          ["poeta-vate: sacerdote, veggente", "la poesia è sacra; il poeta ridà purezza alle parole"],
          ["panismo: fusione con la natura", "l'io diventa pianta, animale (D'Annunzio)"],
          ["languore e decadenza", "epoca in declino, incapacità di agire"],
          ["malattia, oppio e morte", "esibite con compiacimento: affinano la sensibilità"],
          ["femme fatale: Salomè", "sensualità esasperata: lussuria e morte"],
          ["gusto per l'esotico", "fuga in luoghi raffinati o lontani"],
          ["arte gratuita: «l'arte per l'arte»", "senza scopi morali, quindi libera"],
          ["superomismo e vitalismo", "l'artista guida le masse, cerca il «bel gesto»"],
          ["fanciullino", "maschera opposta all'esteta: poeta ingenuo, libero da ragione e scienza (Pascoli)"],
        ]) },
      ] },
    ],
  },
  {
    centro: "Decadentismo<br><small>autori e parole chiave</small>",
    rami: [
      { n: 1, h: "Francia: Baudelaire", foglie: [
        { t: "prima: parnassiani, «l'arte per l'arte» (Gautier)" },
        { t: "<b>1857</b> I fiori del male (fiori malsani): 6 sezioni, alessandrino" },
        { t: "spleen (noia) e ideale" },
        { t: "l'albatro: in volo ammirato, a terra deriso" },
        { t: "corrispondenze: sinestesie" },
        { t: "perdita d'aureola: il poeta perde il ruolo" },
        { t: "figlio della città (<i>A una passante</i>)" },
        { t: "donna: demonio (strega, felino) o angelo (guida verso il Bello)" },
      ] },
      { n: 2, h: "I fiori del male: percorso", forma: "catena", foglie: [
        { t: "spleen" }, { t: "fughe: vizio o ideale" }, { t: "vino, oppio, eros" }, { t: "fallimento: Satana, la Morte" },
      ] },
      { n: 3, h: "Francia: simbolisti", foglie: [
        { t: tab(null, [
          ["Verlaine: musica e sfumatura", "«Musica, prima d'ogni altra cosa»; assonanza, non rima"],
          ["Rimbaud: poeta veggente", "«disordine di tutti i sensi»; <i>Vocali</i>"],
          ["Mallarmé: parola pura, pagina bianca", "Azur e Nulla; mistero"],
        ]) },
      ] },
      { n: 4, h: "Francia: date", forma: "tempo", foglie: [
        { l: "1873", t: "Rimbaud, <i>Una stagione all'inferno</i>" },
        { l: "1884", t: "«I poeti maledetti» (Verlaine): Rimbaud, Mallarmé, Corbière" },
        { l: "1884", t: "Huysmans: «Controcorrente» (Des Esseintes): l'artificio sopra la natura" },
        { l: "1886", t: "Manifesto del Simbolismo (Moréas, «Le Figaro»)" },
      ] },
      { n: 8, h: "Testi francesi", largo: true, foglie: [
        { t: tab(null, [
          ["<i>L'albatro</i>", "similitudine albatro = poeta: «re dell'azzurro», goffo sul ponte"],
          ["<i>Corrispondenze</i>", "Natura = tempio, «foresta di simboli»; suoni, colori, profumi si rispondono"],
          ["<i>Spleen</i>", "cielo «come un coperchio»; l'Angoscia pianta la bandiera nera"],
          ["<i>A una passante</i>", "donna in lutto, angelo o demonio; «Un lampo... e poi il buio!»"],
          ["<i>Perdita d'aureola</i>", "allegoria: il poeta perde prestigio nel mondo moderno"],
          ["<i>Canzone d'autunno</i>", "«singhiozzi lunghi dei violini»; il poeta come «foglia morta»"],
          ["<i>Vocali</i>", "«A nera, E bianca, I rossa, U verde, O blu»: sinestesia"],
        ]) },
      ] },
      { n: 9, h: "Verlaine: <i>Arte poetica</i>", forma: "gruppo", foglie: [
        { t: "«Musica, prima d'ogni altra cosa»" }, { t: "sfumatura, non colore" }, { t: "niente eloquenza" },
        { t: "assonanza, non rima" }, { t: "leggerezza" }, { t: "verso imparisillabo" },
      ] },
      { n: 10, h: "Rimbaud: lettera del veggente (1871)", forma: "catena", foglie: [
        { t: "«disordine di tutti i sensi»" }, { t: "ogni sensazione, amore, pazzia" }, { t: "maledetto e «sommo Sapiente»" },
        { t: "l'ignoto" }, { t: "«trovare una lingua»: evoca, suggerisce" },
      ] },
      { n: 5, h: "Inghilterra", foglie: [


        { t: "Oscar Wilde: il dandy" },
        { t: "<b>1891</b> «Il ritratto di Dorian Gray»" },
        { t: "edonismo: il piacere sopra la morale" },
        { t: "«tutta l'arte è perfettamente inutile»" },
        { t: "pittori preraffaelliti (<b>1848</b>)" },
      ] },
      { n: 6, h: "Dorian Gray: trama", forma: "catena", foglie: [
        { t: "Basil lo ritrae" }, { t: "Lord Henry: la bellezza sfiorisce" }, { t: "il ritratto invecchia al posto suo" },
        { t: "vizi; uccide Basil" }, { t: "colpisce il quadro e muore" },
      ] },
      { n: 7, h: "Italia", largo: true, foglie: [
        { t: tab(null, [
          ["Pascoli: simbolismo, il fanciullino", "<b>1891</b> Myricae"],
          ["D'Annunzio: estetismo, superuomo, poeta-vate", "<b>1889</b> Il piacere"],
          ["Grazia Deledda: Nobel 1926", "Sardegna, crisi della famiglia, eros e colpa, «spavento della vita» (<i>Canne al vento</i>, 1913)"],
          ["Fogazzaro", "<i>Malombra</i>"],
        ]) },
      ] },
    ],
  },
];

facciate.legenda = "Decadentismo · dalla mappa Coggle";
module.exports = facciate;
