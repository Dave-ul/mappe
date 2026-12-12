// Mappa di Storia (A4 verticale fronte-retro, nero + blu, forme miste): dopoguerra italiano e fascismo, crisi del
// 1929, regime fascista. Tutte le parole di contenuto_mappa.js (versione a riquadri, sostituita) e, dal 2026-12-09,
// date e parole chiave della spiegazione completa (cap7, cap8, cap9) e dell'inventario: linee del tempo, catene
// causa → effetto, confronti, tabelle. Da ricopiare a mano.
// Dalla radice del repo: node genera_albero.js storia-fascismo ~/Documenti/Scuola/Mappe/Storia/Mappa_dopoguerra_crisi29_regime_fascista.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

const facciate = [
  {
    centro: "Dopoguerra, fascismo, crisi del 1929<br><small>Italia 1919-1921: dopoguerra e partiti nuovi · 1921-1925 · crisi del 1929 e New Deal</small>",
    rami: [
      { n: 1, h: "Dopoguerra: catena", forma: "catena", foglie: [
        { t: "<b>debito pubblico</b> 15 → 92 miliardi" }, { t: "<b>inflazione</b>, lira svalutata" }, { t: "scontento" },
      ] },
      { n: 2, h: "Chi è scontento → che cosa vuole", foglie: [
        { t: tab(null, [
          ["<b>contadini Sud</b>", "la terra promessa in guerra"],
          ["<b>operai</b>", "8 ore, salari contro l'inflazione"],
          ["<b>ceto medio</b>", "impoverito dall'inflazione"],
          ["<b>reduci, mutilati</b>", "lavoro, vita normale"],
        ]) },
      ] },
      { n: 3, h: "Vittoria mutilata", forma: "tempo", foglie: [
        { l: "1915", t: "patto di <b>Londra</b>: Istria, Dalmazia" },
        { l: "1919", t: "non rispettato: niente Dalmazia né Fiume (Wilson)" },
        { l: "12/9/1919", t: "D'Annunzio occupa Fiume" },
        { l: "12/11/1920", t: "Rapallo: Fiume città-Stato, Zara all'Italia" },
        { l: "dic. 1920", t: "«Natale di sangue» (Giolitti)" },
      ] },
      { n: 4, h: "Partiti nuovi e biennio rosso", forma: "tempo", foglie: [
        { l: "gen. 1919", t: "PPI (cattolici, don Sturzo)" },
        { l: "23/3/1919", t: "Fasci di combattimento (Milano, piazza San Sepolcro)" },
        { l: "nov. 1919", t: "elezioni con il proporzionale: primi i socialisti, poi i popolari; fascisti 0" },
        { l: "1919-1920", t: "biennio rosso: scioperi, fabbriche occupate al Nord, terre occupate al Sud → paura di industriali e agrari" },
        { l: "21/1/1921", t: "Livorno: nasce il PCd'I (Gramsci) · <b>1922</b> PSU (Matteotti)" },
      ] },
      { n: 5, h: "Squadrismo agrario", foglie: [
        { t: "<b>ras</b>: Balbo, Grandi, Farinacci" },
        { t: "<b>21/11/1920</b> Palazzo d'Accursio (Bologna)" },
        { t: "pagato da agrari e industriali; complicità di polizia e prefetti" },
        { t: "<b>1921</b> Blocchi nazionali: 35 deputati fascisti" },
      ] },
      { n: 6, h: "1921-1925: dal fascismo agrario alla dittatura", forma: "tempo", foglie: [
        { l: "nov. 1921", t: "PNF" },
        { l: "27-28/10/1922", t: "marcia su Roma" },
        { l: "30/10/1922", t: "Mussolini capo del governo · 16/11 discorso del bivacco" },
        { l: "dic. 1922", t: "pieni poteri, Gran Consiglio" },
        { l: "1923", t: "MVSN, legge Acerbo (25% → 2/3 dei seggi)" },
        { l: "1924", t: "elezioni: Lista nazionale 65%" },
        { l: "10/6/1924", t: "Matteotti ucciso → Aventino" },
        { l: "3/1/1925", t: "discorso della responsabilità" },
      ] },
      { n: 7, h: "Doppio binario", forma: "confronto", colonne: [
        { h: "legalità", foglie: [{ t: "governo, pieni poteri" }] },
        { h: "violenza", foglie: [{ t: "squadre, MVSN" }] },
      ] },
      { n: 8, h: "Crisi del 1929: catena", forma: "catena", foglie: [
        { t: "anni Venti: boom e speculazione in Borsa" },
        { t: "<b>sovrapproduzione</b>: salari fermi" },
        { t: "<b>24/10/1929</b> giovedì nero" },
        { t: "fallimenti, disoccupazione (25% nel 1933)" },
        { t: "prestiti USA ritirati → crisi mondiale" },
      ] },
      { n: 9, h: "Hoover → Roosevelt", forma: "confronto", colonne: [
        { h: "<b>Hoover</b> (liberismo)", foglie: [{ t: "pareggio di bilancio, dollaro stabile, dazi" }] },
        { h: "<b>Roosevelt</b> (Keynes)", foglie: [{ t: "eletto nov. 1932: spesa pubblica, Stato che interviene, dollaro svalutato" }, { t: "<i>fireside chats</i> alla radio" }] },
      ] },
      { n: 10, h: "New Deal (1933)", foglie: [
        { t: tab(null, [
          ["<b>Emergency Banking Act</b>", "Federal Reserve = Banca centrale"],
          ["<b>AAA</b>", "prezzi agricoli, eccedenze"],
          ["<b>NIRA</b>", "lavori pubblici, quote"],
          ["<b>TVA</b>", "elettricità dal Tennessee"],
          ["<b>1935 Social Security Act</b>", "primo Stato sociale"],
        ]) },
      ] },
      { n: 11, h: "Grande Depressione", largo: true, foglie: [
        { t: "dazi, svalutazioni competitive → commercio mondiale −50% (1929-33) · <b>Dust Bowl</b> (1931-39): siccità + sovrasfruttamento" },
      ] },
      { n: 12, h: "Nel mondo", largo: true, foglie: [
        { t: tab(null, [
          ["<b>Europa</b>", "<b>1931</b> sterlina svalutata, Commonwealth · Germania autoritaria, Giappone militarista"],
          ["<b>periferie</b>", "<b>1930</b> marcia del sale (Gandhi) → <b>1935</b> Indian Government Act · <b>1936-38</b> rivolta araba in Palestina · <b>1930</b> Vargas (Brasile), populismi"],
        ]) },
      ] },
    ],
  },
  {
    centro: "Il regime fascista<br><small>la dittatura · consenso ed economia · politica estera e razzismo</small>",
    rami: [
      { n: 1, h: "Leggi fascistissime e repressione", largo: true, foglie: [
        { t: tab(null, [
          ["<b>24/12/1925</b>", "capo del governo responsabile solo davanti al re"],
          ["<b>31/1/1926</b>", "il governo fa le leggi (legislativo + esecutivo, contro lo Statuto albertino)"],
          ["<b>4/2/1926</b>", "podestà nominato al posto del sindaco; prefetti"],
          ["<b>3/4/1926</b>", "niente sciopero; solo il sindacato fascista"],
          ["<b>fine 1926</b>", "attentato di Bologna (31/10) → partito unico, stampa chiusa, Tribunale speciale, pena di morte, confino"],
          ["<b>1927-1930</b>", "<b>1927</b> OVRA · <b>1928</b> Gran Consiglio organo supremo · <b>1929</b> plebiscito 98% · <b>1930</b> Codice Rocco"],
        ]) },
      ] },
      { n: 2, h: "Repressione", foglie: [
        { t: "<b>OVRA</b>, <b>Tribunale speciale</b> (9 a morte)" },
        { t: "<b>confino</b>: Ponza, Ventotene, Lipari; senza processo" },
        { t: "Gramsci arrestato (1926); uccisi Gobetti, Amendola, Rosselli" },
      ] },
      { n: 3, h: "Codice Rocco (1930)", forma: "confronto", colonne: [
        { h: "Zanardelli (1889)", foglie: [{ t: "tutela il singolo" }] },
        { h: "Rocco", foglie: [{ t: "la collettività: famiglia, stirpe, Stato" }] },
      ] },
      { n: 4, h: "Antifascismo e manifesti (1925)", forma: "confronto", colonne: [
        { h: "Gentile (21/4)", foglie: [{ t: "intellettuali fascisti" }] },
        { h: "Croce (1/5)", foglie: [{ t: "antifascisti; fascismo = parentesi" }] },
      ] },
      { n: 5, h: "Fuori dall'Italia", foglie: [
        { t: "fuoriusciti: Sturzo, Turati, Salvemini, Togliatti" },
        { t: "<b>1929</b> Giustizia e Libertà (Rosselli, Lussu)" },
      ] },
      { n: 6, h: "Totalitarismo", forma: "gruppo", foglie: [
        { t: "partito unico" }, { t: "<b>duce</b>" }, { t: "ideologia ufficiale" }, { t: "imperfetto: re e Chiesa" },
      ] },
      { n: 7, h: "Consenso", foglie: [
        { t: tab(null, [
          ["<b>duce</b>", "culto del capo, romanità"],
          ["<b>media</b>", "radio EIAR, Istituto Luce, Minculpop, Cinecittà"],
          ["<b>scuola</b>", "riforma Gentile (1923)"],
          ["<b>giovani</b>", "ONB → 1937 GIL; Balilla 8-14"],
          ["<b>donne</b>", "mogli e madri, battaglia demografica"],
          ["<b>svago</b>", "<b>1925</b> OND"],
        ]) },
      ] },
      { n: 8, h: "Chiesa", forma: "tempo", foglie: [
        { l: "11/2/1929", t: "Patti lateranensi: trattato, convenzione finanziaria, concordato" },
        { l: "1931", t: "Azione cattolica sciolta → Pio XI: <i>Non abbiamo bisogno</i>" },
      ] },
      { n: 9, h: "Economia", forma: "tempo", foglie: [
        { l: "1922-25", t: "liberismo (De Stefani)" },
        { l: "1925", t: "inflazione → protezionismo (Volpi), battaglia del grano, bonifica (Littoria)" },
        { l: "1926-27", t: "Quota 90 (lire per sterlina)" },
        { l: "1927", t: "Carta del Lavoro → corporativismo (<b>1934</b> corporazioni)" },
        { l: "1931", t: "IMI, <b>1933</b> IRI (Ansaldo, Ilva)" },
        { l: "1936", t: "sanzioni → autarchia" },
      ] },
      { n: 10, h: "Politica estera", forma: "tempo", foglie: [
        { l: "1924-1925", t: "Fiume all'Italia · patto di Locarno" },
        { l: "1923-1932", t: "Libia riconquistata (Omar al-Mukhtar impiccato, 1931)" },
        { l: "apr. 1935", t: "Stresa con Francia e Gran Bretagna (Austria)" },
        { l: "1935-1936", t: "Etiopia (gas, 230.000 morti) → sanzioni della Società delle Nazioni (51 su 54)" },
        { l: "9/5/1936", t: "impero" },
        { l: "ott. 1936", t: "Asse Roma-Berlino · <b>1938</b> Monaco · <b>apr. 1939</b> Albania" },
      ] },
      { n: 11, h: "Leggi razziali (1938-1939)", largo: true, forma: "catena", foglie: [
        { t: "Manifesto degli scienziati razzisti" },
        { t: "<b>6/10/1938</b> Dichiarazione sulla razza" },
        { t: "ebrei fuori da scuole, esercito, enti pubblici; niente matrimoni misti" },
        { t: "poche proteste; Pio XI: «inammissibile»" },

      ] },
    ],
  },
];

facciate.legenda = "Storia · dopoguerra, fascismo, crisi del '29";
module.exports = facciate;
