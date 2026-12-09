// Mappa di Storia nello stile unico (mappa mentale, nero + blu, A4 orizzontale fronte-retro): dopoguerra italiano e
// fascismo, crisi del 1929, regime fascista. Da ricopiare a mano; solo date, parole chiave e catene, niente frasi pronte.
// Stessi fatti di contenuto_mappa.js (versione a riquadri, sostituita) e della spiegazione.
// Dalla radice del repo: node genera_mentale.js storia-fascismo ~/Documenti/Scuola/Mappe/Mappa_storia_fascismo.pdf

const d = (data, testo) => ({ t: `<b>${data}</b> ${testo}` });

const facciate = [
  {
    centro: "L'Italia dal dopoguerra al fascismo<br><small>1919-1925</small>",
    rami: [
      { n: 1, h: "Crisi del dopoguerra", lato: "dx", foglie: [
        { t: "<b>contadini</b> del Sud → la terra promessa" },
        { t: "<b>operai</b> → 8 ore, salari" },
        { t: "<b>ceto medio</b> → impoverito dall'inflazione" },
        { t: "<b>reduci</b> e mutilati → lavoro" },
      ] },
      { n: 2, h: "Vittoria mutilata", lato: "dx", foglie: [
        { t: "patto di <b>Londra</b> non rispettato: niente Dalmazia né Fiume" },
        d("12/9/1919", "D'Annunzio occupa Fiume"),
        d("12/11/1920", "Rapallo: Fiume città-Stato"),
        d("dic. 1920", "«Natale di sangue»"),
      ] },
      { n: 3, h: "Partiti e biennio rosso", lato: "sx", foglie: [
        d("gen. 1919", "PPI · <b>23/3/1919</b> Fasci (San Sepolcro)"),
        d("nov. 1919", "proporzionale: 1° PSI, 2° PPI"),
        d("1919-1920", "biennio rosso → paura di industriali e agrari"),
        d("21/1/1921", "PCd'I (Livorno) · <b>1922</b> PSU"),
      ] },
      { n: 4, h: "Il fascismo al potere", lato: "sx", foglie: [
        { t: "<b>squadrismo</b> agrario" },
        d("nov. 1921", "PNF"),
        d("27-28/10/1922", "marcia su Roma"),
        d("30/10/1922", "Mussolini capo del governo"),
        d("dic. 1922", "pieni poteri, Gran Consiglio"),
        d("1923", "MVSN, legge Acerbo"),
      ] },
      { n: 5, h: "Verso la dittatura", lato: "sx", foglie: [
        d("1924", "elezioni: Lista nazionale 65%"),
        d("10/6/1924", "Matteotti ucciso → Aventino"),
        d("3/1/1925", "discorso della responsabilità"),
      ] },
    ],
  },
  {
    centro: "Regime fascista e crisi del '29<br><small>1925-1939</small>",
    rami: [
      { n: 1, h: "La dittatura", lato: "dx", foglie: [
        d("24/12/1925", "capo del governo risponde solo al re"),
        d("1926", "il governo fa le leggi · podestà · niente sciopero"),
        d("fine 1926", "partito unico, Tribunale speciale, confino"),
        d("1927", "OVRA · <b>1929</b> plebiscito 98% · <b>1930</b> Codice Rocco"),
      ] },
      { n: 2, h: "Il consenso", lato: "dx", foglie: [
        { t: "<b>duce</b> · radio EIAR · Istituto Luce · Minculpop" },
        { t: "scuola <b>Gentile</b> (1923) · ONB → GIL" },
        { t: "<b>donne</b>: mogli e madri" },
        d("11/2/1929", "Patti lateranensi"),
      ] },
      { n: 3, h: "L'economia", lato: "dx", foglie: [
        d("1922-25", "liberismo"),
        d("1925", "protezionismo · battaglia del grano · bonifica"),
        d("1926-27", "Quota 90 · <b>1927</b> Carta del Lavoro"),
        d("1931", "IMI · <b>1933</b> IRI"),
        d("1936", "sanzioni → autarchia"),
      ] },
      { n: 4, h: "Politica estera", lato: "sx", foglie: [
        d("1924", "Fiume · <b>1925</b> Locarno"),
        { t: "<b>Libia</b>: Omar al-Mukhtar (1931)" },
        d("apr. 1935", "Stresa"),
        d("1935-36", "Etiopia → sanzioni · <b>9/5/1936</b> impero"),
        d("ott. 1936", "Asse · <b>1938</b> Monaco · <b>1939</b> Albania"),
      ] },
      { n: 5, h: "Leggi razziali", lato: "sx", foglie: [
        d("1938", "Manifesto degli scienziati razzisti"),
        d("6/10/1938", "Dichiarazione sulla razza"),
        { t: "ebrei fuori da scuole, esercito, enti pubblici" },
      ] },
      { n: 6, h: "Crisi del '29", lato: "sx", foglie: [
        { t: "speculazione, salari fermi → <b>sovrapproduzione</b>" },
        d("24/10/1929", "giovedì nero"),
        { t: "<b>Hoover</b>: liberismo, dazi" },
        d("1933", "<b>New Deal</b> (Roosevelt, Keynes)"),
        { t: "<b>1931</b> sterlina · <b>1930</b> marcia del sale" },
      ] },
    ],
  },
];

facciate.legenda = "Storia · dopoguerra, fascismo, crisi del '29";
module.exports = facciate;
