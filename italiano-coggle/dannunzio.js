// Mappa di Gabriele d'Annunzio (A4 verticale fronte-retro, nero + blu, forme miste): tutte le parole dei nodi della
// mappa Coggle "Gabriele D'annunzio" (77 nodi, 2026-12-01) e, dal 2026-12-09, date, temi e parole chiave della
// spiegazione completa (decadentismo/cap9_dannunzio.js e inventario): linee del tempo, catene, confronti, tabelle.
// Dalla radice del repo: node genera_albero.js italiano-coggle/dannunzio.js ~/Documenti/Scuola/Mappe/Italiano/Mappa_dannunzio.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

const facciate = [
  {
    centro: "Gabriele d'Annunzio<br><small>vita e poetica</small>",
    rami: [
      { n: 1, h: "Nascita e studi", forma: "tempo", foglie: [
        { l: "1863", t: "nasce a Pescara, famiglia benestante" },
        { l: "1874-81", t: "collegio Cicognini a Prato: primo in tutto" },
        { l: "1879", t: "<i>Primo vere</i>; finge la propria morte: sa vendersi: pubblicità e mass media" },
        { l: "1881", t: "Roma: salotti mondani e giornali («Cronaca Bizantina», «Tribuna»)" },
        { l: "1882", t: "<i>Canto novo</i>" },
      ] },
      { n: 2, h: "Amori e debiti", forma: "tempo", foglie: [
        { l: "1883", t: "sposa Maria Hardouin, poi la lascia" },
        { l: "1884-88", t: "Barbara Leoni" },
        { l: "1897", t: "Eleonora Duse (attrice)" },
        { l: "1898-1910", t: "vita di lusso alla Capponcina (Settignano)" },
        { l: "1910", t: "scappa in Francia dai creditori" },
      ] },
      { n: 3, h: "Guerra e politica", forma: "tempo", foglie: [
        { l: "1915", t: "interventista (discorso di Quarto): si arruola nella 1ª guerra a 52 anni" },
        { l: "1916", t: "incidente aereo, perde un occhio" },
        { l: "1918", t: "beffa di Buccari, volo su Vienna" },
        { l: "1919-1920", t: "impresa di Fiume (vittoria mutilata): entra il 12/9/1919 con 2500 uomini, resta fino a dic. 1920 (Rapallo)" },
        { l: "1921", t: "si ritira al Vittoriale (lago di Garda); vicino al fascismo ma messo da parte" },
        { l: "1938", t: "muore a Gardone" },
      ] },
      { n: 4, h: "Le fasi", forma: "catena", foglie: [
        { t: "estetismo (<i>Il piacere</i>)" }, { t: "«bontà» (<i>L'innocente</i>)" }, { t: "superuomo (<i>Le vergini delle rocce</i>)" },
        { t: "<i>Laudi</i>" }, { t: "<i>Alcyone</i>: panismo" }, { t: "«notturno»" },
      ] },
      { n: 5, h: "Estetismo", largo: true, forma: "mentale", centro: "estetismo", foglie: [
        { t: "Decadentismo: critica alla società borghese" },
        { t: "esteta = dandy (Oscar Wilde)" },
        { t: "vita come opera d'arte" },
        { t: "culto della bellezza, sensuale" },
        { t: "contro la morale borghese" },
        { t: "Wagner: opera d'arte totale" },
        { t: "<i>art pour l'art</i>, Huysmans" },
      ] },
      { n: 6, h: "Superomismo", forma: "catena", foglie: [
        { t: "Nietzsche + estetismo" },
        { t: "superuomo: agisce al di là del bene e del male" },
        { t: "poeta-vate: guida il popolo" },
        { t: "élite raffinata contro la borghesia mediocre" },
        { t: "nazionalismo e colonialismo" },

      ] },
      { n: 7, h: "Nietzsche: preso e tradito", forma: "confronto", colonne: [
        { h: "prende", foglie: [{ t: "vitalismo dionisiaco, culto della bellezza" }, { t: "rifiuto della morale borghese e della pietà" }] },
        { h: "banalizza", foglie: [{ t: "il superuomo domina gli altri: violenza, bellicismo, disprezzo delle masse" }, { t: "rifiuto della democrazia" }] },
      ] },
      { n: 8, h: "Nuovo Rinascimento", foglie: [
        { t: "nuovo Rinascimento: antico + modernità industriale" },
        { t: "accoglie la modernità (contro i futuristi, ama il passato)" },
        { t: "popolo capace di bellezza, borghesia no" },
        { t: "fotografia, cinema; difende i beni culturali" },
        { t: "<i>Maia</i>: eroe «ulisside» torna alle origini greco-latine" },

      ] },
      { n: 9, h: "Arte = vita", foglie: [
        { t: "«fare la propria vita come un'opera d'arte»" },
        { t: "artefice: l'arte continua ed eleva la vita" },
        { t: "prosa «come un poema» (<i>Trionfo della morte</i>)" },
      ] },
      { n: 10, h: "«Vita inimitabile»", forma: "gruppo", foglie: [
        { t: "autopromozione" }, { t: "scandali" }, { t: "lusso e debiti" }, { t: "motti e slogan" }, { t: "primo «influencer»" },
      ] },
      { n: 11, h: "Panismo e lingua", largo: true, forma: "confronto", colonne: [

        { h: "panismo", foglie: [{ t: "panismo: l'io si fonde con la natura (Alcyone)" }, { t: "<i>pàn</i> = tutto: metamorfosi panica, religiosità dei sensi" }] },
        { h: "lingua", foglie: [{ t: "artefice della lingua: parole rare e preziose, «sacre»" }, { t: "lessico «falso-antico», lessici speciali; accusato di plagio" }] },
        { h: "eredità", foglie: [{ t: "influenza sul Novecento: nomi in -io («balenio»), verbi in -eggiare" }, { t: "Montale, Ungaretti" }] },
      ] },
    ],
  },
  {
    centro: "Gabriele d'Annunzio<br><small>opere e testi</small>",
    rami: [
      { n: 1, h: "Il piacere (1889)", foglie: [
        { t: "Andrea Sperelli: l'esteta (alter ego)" },
        { t: tab(null, [
          ["Elena Muti: la passione", "Maria Ferres: l'amore spirituale"],
          ["donna fatale, eros", "donna pura, arte"],
        ]) },
        { t: "finisce solo: crisi dell'esteta (chiama Maria «Elena»)" },
        { t: "ambiente mondano (Verismo) + introspezione psicologica" },
        { t: "corrispondenze simboliche; come <i>Dorian Gray</i>" },
        { t: "<i>testi:</i> un destino eccezionale intaccato dallo squilibrio · un ambiguo culto della purezza" },
      ] },
      { n: 2, h: "Romanzi del superuomo", forma: "tempo", foglie: [
        { l: "1894", t: "<i>Trionfo della morte</i> (Giorgio Aurispa)" },
        { l: "1895", t: "Le vergini delle rocce (1895): Claudio Cantelmo" },
        { l: "1900", t: "<i>Il fuoco</i> (Stelio Effrena, la Duse)" },
        { l: "", t: "<i>testo:</i> la malinconia di Cantelmo" },
      ] },
      { n: 3, h: "Teatro", foglie: [
        { t: "scritto per Eleonora Duse" },
        { t: "«di poesia»: eroi eccezionali, tragedia antica" },
        { t: "<i>La città morta</i> (1896), <i>Francesca da Rimini</i> (1901)" },
        { t: "La figlia di Iorio (1904)" },
        { t: "musica: Debussy (1911), Mascagni" },
      ] },
      { n: 4, h: "Laudi: 7 libri = stelle delle Pleiadi", forma: "tempo", foglie: [
        { l: "1903", t: "<b>Maia</b> (1903): viaggio del nuovo Ulisse (<i>Laus vitae</i>, «città terribili»)" },
        { l: "1903", t: "<b>Alcyone</b> (1903): estate, panismo" },
        { l: "1904", t: "<b>Elettra</b> (1904): nazionalismo" },
        { l: "1912", t: "<b>Merope</b> (1912): guerra di Libia" },
        { l: "1949", t: "<b>Asterope</b>: guerra (postumo)" },
        { l: "metro", t: "verso libero, rime senza schema" },
      ] },
      { n: 5, h: "Alcyone", forma: "catena", foglie: [
        { t: "giugno: Fiesole" }, { t: "estate in Versilia: metamorfosi panica" }, { t: "settembre: fine dell'estate = fine del mito (Icaro)" },
      ] },
      { n: 6, h: "Testi di Alcyone", foglie: [
        { t: "la sera fiesolana" },
        { t: "le stirpi canore" },
        { t: "la pioggia nel pineto: Ermione, si trasformano in piante; musicalità, suoni della pioggia" },
        { t: "i pastori: settembre, transumanza, nostalgia dell'Abruzzo" },
      ] },
      { n: 11, h: "Gli altri testi di Alcyone", largo: true, forma: "confronto", colonne: [
        { h: "La sera fiesolana (1899)", foglie: [{ t: "prima lirica; antifone «Laudata sii» (francescane)" }, { t: "la Sera come donna; parole «fresche», «dolci»" }] },
        { h: "Le stirpi canore", foglie: [{ t: "metapoetica: i versi figli di foreste, onde, sole" }, { t: "la parola crea: poeta demiurgo" }] },
        { h: "I pastori", foglie: [{ t: "«Settembre, andiamo. È tempo di migrare»" }, { t: "stazzi, tratturo; anafora «Ora»" }] },
      ] },
      { n: 7, h: "La pioggia nel pineto: figure", foglie: [

        { t: "anafora «piove»; epanalessi «chi sa dove, chi sa dove»" },
        { t: "lessico botanico (tamerici, mirti, ginepri)" },
        { t: "sensi: tatto, vista, olfatto, poi udito" },
        { t: "superuomo attenuato: «odo parole più nuove»" },
        { t: "metamorfosi: Ermione «virente», la «favola bella»" },
      ] },
      { n: 8, h: "Notturno (1921)", foglie: [
        { t: "scritto bendato dopo l'incidente" },
        { t: "frammenti: sensi, ricordi, morte" },
        { t: "prosa lirica: più umano" },
        { t: "frasi brevissime, libere associazioni, eterno presente" },
        { t: "udito, tatto, olfatto al posto della vista" },

        { t: "<i>testi:</i> in balìa di un udito ossessivo · l'allucinazione del giacinto" },
      ] },
      { n: 9, h: "Notturno: come nasce", forma: "catena", foglie: [
        { t: "<b>1916</b> cieco, al buio (Casa Rossa, Venezia)" }, { t: "una riga per striscia di carta" },
        { t: "la figlia Renata decifra" }, { t: "tre «offerte»" },
      ] },
      { n: 10, h: "D'Annunzio e Pascoli", largo: true, forma: "confronto", colonne: [
        { h: "D'Annunzio", foglie: [{ t: "superuomo, vate, «vita inimitabile»" }, { t: "si fonde con la natura (<i>La pioggia nel pineto</i>)" }, { t: "parole rare e auliche" }] },
        { h: "Pascoli", foglie: [{ t: "fanciullino, piccole cose, nido" }, { t: "resta fuori a guardare (<i>Il gelsomino notturno</i>)" }, { t: "parole umili e tecniche" }] },
      ] },
    ],
  },
];

facciate.legenda = "Gabriele d'Annunzio · dalla mappa Coggle";
module.exports = facciate;
