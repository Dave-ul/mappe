// Mappa d'esame di Italiano su Giacomo Leopardi (A4 verticale fronte-retro, nero + blu, forme miste): vita, pensiero,
// poetica, Canti, Operette e testi fatti in classe. Parole chiave dalla spiegazione completa; niente citazioni dei testi.
// Dalla radice del repo: node genera_albero.js leopardi ~/Documenti/Scuola/Mappe/Italiano/Mappa_leopardi.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

module.exports = [
  {
    centro: "Giacomo Leopardi (1798-1837)<br><small>vita · pensiero · poetica · Zibaldone</small>",
    rami: [
      { n: 1, h: "Vita", forma: "tempo", foglie: [
        { l: "1798", t: "Recanati, Stato della Chiesa; padre <b>Monaldo</b>, madre <b>Adelaide Antici</b>" },
        { l: "1809-16", t: "«studio matto e disperatissimo»; greco, ebraico, traduzioni" },
        { l: "1817", t: "<b>Giordani</b>; inizia lo <b>Zibaldone</b>" },
        { l: "1819", t: "fuga fallita; malattia agli occhi; «mutazione»; <i>L'infinito</i>" },
        { l: "1822-23", t: "Roma: delusione" },
        { l: "1824", t: "<i>Operette morali</i>; svolta pessimista" },
        { l: "1825-28", t: "Milano (Stella), Bologna (Malvezzi), Firenze, Pisa (<i>A Silvia</i>)" },
        { l: "1828-30", t: "Recanati, «notte orribile»; canti pisano-recanatesi" },
        { l: "1830", t: "Firenze: sussidio degli amici, <b>Ranieri</b>, <b>Fanny</b>" },
        { l: "1831", t: "prima edizione dei <i>Canti</i>" },
        { l: "1833", t: "Napoli con Ranieri; censura borbonica" },
        { l: "1836-37", t: "Torre del Greco (<i>La ginestra</i>); muore a Napoli 14/6/1837" },
      ] },
      { n: 2, h: "Malattia e famiglia", forma: "catena", foglie: [
        { t: "educazione chiusa" }, { t: "deformazione (tubercolosi ossea?)" }, { t: "fuga fallita" }, { t: "padre = autorità e rifugio" },
      ] },
      { n: 3, h: "Zibaldone", foglie: [
        { t: "1817-1832 · 4526 pagine · «a penna corrente»" },
        { t: "pubblicato 1898-1900 (Carducci)" },
        { t: "pensiero in movimento, contraddittorio" },
        { t: "ragione + immaginazione + sentimento = conoscenza" },
      ] },
      { n: 4, h: "Teoria del piacere (1820)", forma: "passi", foglie: [
        { t: "desiderio di piacere <b>infinito</b> (durata, estensione)" },
        { t: "piaceri reali <b>limitati</b> → vuoto, noia" },
        { t: "rimedio: <b>immaginazione</b> e <b>illusioni</b>" },
        { t: "antichi, fanciulli più felici" },
      ] },
      { n: 5, h: "Natura e ragione", largo: true, foglie: [
        { t: tab(["fase", "natura", "colpa dell'infelicità", "opere"], [
          ["fino al 1824 (pessimismo <b>storico</b>)", "madre benigna, dà illusioni", "<b>ragione</b>, civiltà moderna", "canzoni, idilli"],
          ["dal 1824 (pessimismo <b>cosmico</b>)", "<b>matrigna</b>, meccanismo di produzione e distruzione", "la <b>natura</b>; infelicità di tutti i viventi", "<i>Islandese</i>, canti pisano-recanatesi"],
          ["ultimi anni", "nemica comune", "natura; uomini tutti vittime", "<i>Plotino e Porfirio</i>, <i>La ginestra</i>: <b>solidarietà</b>"],
        ]) },
      ] },
      { n: 6, h: "Noia", foglie: [
        { t: "«vuoto dell'anima», come l'aria" },
        { t: "solo negli spiriti elevati (i cani no)" },
        { t: "⇐ si collega a Schopenhauer: dolore / noia" },
      ] },
      { n: 7, h: "Poetica del vago e indefinito", forma: "gruppo", foglie: [
        { t: "parole vaghe" }, { t: "ostacolo alla vista (siepe, torre)" }, { t: "suoni lontani" }, { t: "rimembranza" }, { t: "notte, luna" }, { t: "uomo «sensibile e immaginoso»: mondo doppio" },
      ] },
      { n: 8, h: "Filosofia e idee del tempo", foglie: [
        { t: "<b>materialismo</b>, <b>sensismo</b> (Locke, Condillac)" },
        { t: "ateismo, no antropocentrismo, no spiritualismo" },
        { t: "contro il mito del <b>progresso</b> e la Restaurazione" },
        { t: "pessimismo ≠ malattia (contro Tommaseo)" },
      ] },
      { n: 9, h: "Classicismo e Romanticismo", forma: "confronto", colonne: [
        { h: "classici", foglie: [{ t: "naturalezza, «bellissima negligenza»" }, { t: "pochi tratti, spazio al vago" }, { t: "Lettera 1816, Discorso 1818" }] },
        { h: "romantici", foglie: [{ t: "eccesso, orrido, patetico" }, { t: "fine civile (Manzoni)" }, { t: "ma: fantasia, io, protesta" }] },
      ] },
    ],
  },
  {
    centro: "Canti e Operette morali<br><small>pensiero poetante · testi fatti in classe</small>",
    rami: [
      { n: 10, h: "Canti: edizioni", forma: "tempo", foglie: [
        { l: "1831", t: "Firenze, «Agli amici suoi di Toscana»" },
        { l: "1835", t: "Napoli, ampliata" },
        { l: "1845", t: "Ranieri: + <i>La ginestra</i>, <i>Il tramonto della luna</i>" },
      ] },
      { n: 11, h: "«Canti»", foglie: [
        { t: "canto = <b>lirica</b>, superiore a epica e dramma" },
        { t: "libertà dalle forme metriche; consolazione" },
        { t: "opera in movimento, «pensiero poetante»" },
      ] },
      { n: 12, h: "Cinque gruppi", largo: true, foglie: [
        { t: tab(["gruppo", "anni", "temi", "metro e stile"], [
          ["<b>canzoni</b>", "1818-23", "patria, decadenza dell'Italia, antichi; canzoni del suicidio (Bruto, Saffo)", "canzone con forzature, stile alto, inversioni"],
          ["<b>idilli</b>", "1819-21", "«avventure storiche del mio animo», illusioni, ricordo", "endecasillabi sciolti, lessico vago"],
          ["<b>pisano-recanatesi</b>", "1828-30", "ricordo, illusioni perdute, natura indifferente, dolore universale", "<b>canzone libera</b> (da <i>A Silvia</i>)"],
          ["<b>ciclo di Aspasia</b>", "1830-35", "amore per Fanny: illusione, amore e morte, disinganno", "teso, incalzante, frasi brevi"],
          ["<b>ultimi canti</b>", "1831-36", "sepolcrali, <i>Palinodia</i>, <i>La ginestra</i>: solidarietà", "sintassi ampia, sarcasmo"],
        ]) },
      ] },
      { n: 13, h: "L'infinito (1819)", foglie: [
        { t: "idillio · endecasillabi sciolti · 15 vv." },
        { t: "siepe → infinito <b>spazio</b> · vento → infinito <b>tempo</b>" },
        { t: "deittici questo / quello; enjambement" },
        { t: "infinito immanente; naufragio dolce" },
      ] },
      { n: 14, h: "A Silvia (1828)", foglie: [
        { t: "Pisa · prima canzone libera · 6 strofe" },
        { t: "Teresa Fattorini; destini paralleli" },
        { t: "Silvia = <b>speranza</b>; natura ingannatrice" },
        { t: "imperfetto → presente; «salivi» anagramma" },
      ] },
      { n: 15, h: "Il sabato del villaggio (1829)", foglie: [
        { t: "canzone libera · 4 strofe · dittico con <i>La quiete</i>" },
        { t: "piacere = <b>attesa</b>; sabato = giovinezza" },
        { t: "descrizione lunga, riflessione breve, reticenza" },
      ] },
      { n: 16, h: "Canto notturno (1829-30)", foglie: [
        { t: "Kirghisi (Meyendorff) · 6 strofe in «-ale»" },
        { t: "domande alla <b>luna</b> che tace; gregge" },
        { t: "alto / basso; noia; nascere è sventura" },
      ] },
      { n: 17, h: "A se stesso (1833-35)", foglie: [
        { t: "ciclo di Aspasia · 16 vv. · 7-11-11-7-11 ×3 + 11" },
        { t: "fine dell'«inganno estremo» (amore)" },
        { t: "colloquio interiore; lessico assoluto; Ecclesiaste" },
      ] },
      { n: 18, h: "Operette morali", foglie: [
        { t: "1824 · 1827 (20) → 1845 (24) · Indice 1850" },
        { t: "dialoghi «lucianei», ironia, «armi del ridicolo»" },
        { t: "umanesimo laico; Tommaseo: «freddezza»" },
      ] },
      { n: 19, h: "Islandese (1824)", forma: "catena", foglie: [
        { t: "fugge la Natura" }, { t: "accusa" }, { t: "«produzione e distruzione»" }, { t: "a chi giova?" }, { t: "morte ironica" },
      ] },
      { n: 20, h: "Venditore d'almanacchi (1832)", foglie: [
        { t: "dialogo socratico, struttura circolare" },
        { t: "vita bella = vita <b>futura</b>, non conosciuta" },
        { t: "speranza e gentilezza: fratellanza" },
      ] },
      { n: 21, h: "Idee delle Operette", forma: "gruppo", foglie: [
        { t: "uomo non centro dell'universo" }, { t: "natura indifferente" }, { t: "piacere e illusioni" }, { t: "contro il progresso" }, { t: "no al suicidio" }, { t: "aiuto reciproco" },
      ] },
      { n: 22, h: "Lingua delle Operette", foglie: [
        { t: "modello: prosa del Cinquecento" },
        { t: "no puristi, no latinismi, no francesismi" },
        { t: "varietà di registri; lingua illustre (come Dante)" },
        { t: "Calvino: opera «senza eguali»" },
      ] },
      { n: 23, h: "Appunti di classe", foglie: [
        { t: "<i>Canto notturno</i>: grande (luna) e piccolo (pastore) non si capiscono; scopo della vita?" },
        { t: "<i>Ruysch e le sue mummie</i>: che cosa si prova nel morire" },
        { t: "<i>Operette</i> = filosofia · <i>Canti</i> = letteratura" },
      ] },
    ],
  },
];
