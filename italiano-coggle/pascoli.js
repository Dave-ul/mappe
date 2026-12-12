// Mappa di Giovanni Pascoli (A4 verticale fronte-retro, nero + blu, forme miste): tutte le parole dei nodi della mappa
// Coggle "Giovanni Pascoli" (90 nodi, 2026-12-01) e, dal 2026-12-09, date, temi e parole chiave della spiegazione
// completa (decadentismo/cap8_pascoli.js e inventario): linee del tempo, catene, confronti, tabelle.
// Dalla radice del repo: node genera_albero.js italiano-coggle/pascoli.js ~/Documenti/Scuola/Mappe/Italiano/Mappa_pascoli.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

const facciate = [
  {
    centro: "Giovanni Pascoli<br><small>vita e poetica</small>",
    rami: [
      { n: 1, h: "Nascita e traumi", forma: "tempo", foglie: [
        { l: "1855", t: "nasce a San Mauro di Romagna, quarto di dieci figli; famiglia agiata (il padre Ruggero amministra una tenuta)" },
        { l: "1867", t: "<b>10 agosto</b>: muore il padre, ucciso da due sicari; delitto impunito" },
        { l: "1868", t: "morte madre e sorella (Margherita)" },
        { l: "1871", t: "morte fratello Luigi" },
        { l: "1912", t: "muore a Bologna (56 anni)" },
      ] },
      { n: 2, h: "Studi", forma: "tempo", foglie: [
        { l: "7 anni", t: "collegio a Urbino: eccelle in lingue classiche" },
        { l: "1871", t: "scuola a Firenze dopo i lutti" },
        { l: "1873", t: "università: Lettere a Bologna, sotto Carducci" },
        { l: "1876-78", t: "borse di studio: perde e riottiene (cause politiche)" },
        { l: "1882", t: "laurea (tesi su Alceo)" },
      ] },
      { n: 3, h: "Lavoro e politica", forma: "tempo", foglie: [
        { l: "1882-95", t: "insegna nei licei: Matera, Massa, Livorno" },
        { l: "1895", t: "con Maria a Castelvecchio di Barga" },
        { l: "1897-1903", t: "latino a Messina, poi Pisa" },
        { l: "1905", t: "cattedra di letteratura italiana a Bologna (dopo Carducci)" },
      ] },
      { n: 4, h: "Da socialista a nazionalista", forma: "confronto", colonne: [
        { h: "giovane", foglie: [{ t: "giovane socialista: arrestato (1878, tre mesi)" }, { t: "amico di Andrea Costa" }] },
        { h: "anziano", foglie: [{ t: "anziano nazionalista: poeta-vate" }, { t: "«socialismo patriottico»" }] },
      ] },
      { n: 5, h: "Il nido", forma: "catena", foglie: [
        { t: "morte del padre" },
        { t: "la famiglia da ricostruire dopo i lutti (con Ida e Maria)" },
        { t: "trauma: resta sempre bambino" },
        { t: "<b>1895</b> Ida si sposa: tradimento del nido" },
        { t: "<b>1896</b> rinuncia alle nozze (Imelde Morri)" },
      ] },
      { n: 6, h: "Il fanciullino (1897)", forma: "mentale", centro: "fanciullino", foglie: [
        { t: "meraviglia: vede le cose come la prima volta" },
        { t: "no retorica: poesia pura" },
        { t: "poeta delle piccole cose" },
        { t: "ogni cosa ha lo stesso valore" },
      ] },
      { n: 7, h: "Il fanciullino: idee", foglie: [
        { t: "vedere e nominare (come Adamo)" },
        { t: "contro l'accademismo: togliere, non aggiungere" },
        { t: "è in tutti, ma pochi lo fanno parlare: poeta mediatore" },
        { t: "poesia = «visione di un particolare inavvertito»" },
        { t: "scopre somiglianze fra cose lontane" },
        { t: "utilità morale e sociale, senza scopi pratici" },
      ] },
      { n: 8, h: "Simbolismo e Decadentismo", foglie: [
        { t: "sapere analogico" },
        { t: "mondo = simbolo da interpretare" },
        { t: "critica alla società borghese" },
        { t: "«sempre lì e altrove» (Mengaldo): un secondo discorso" },
      ] },
      { n: 9, h: "Simboli", foglie: [
        { t: tab(["simbolo", "significato"], [
          ["<b>nido</b>", "affetti, protezione dal mondo ostile"],
          ["<b>siepe</b>", "barriera fra sé e il mondo"],
          ["<b>nebbia</b>", "scioglie i ricordi dolorosi"],
          ["<b>sera</b>", "quiete o morte"],
          ["<b>natura</b>", "consola o inquieta (lampi, tuoni)"],
          ["<b>morti</b>", "colpa del sopravvissuto"],
        ]) },
      ] },
      { n: 10, h: "Myricae: il titolo", foglie: [
        { t: "Virgilio: «arbusta iuvant humilesque myricae»" },
        { t: "toglie il «non»: piacciono le cose umili" },
      ] },
      { n: 11, h: "Modelli", forma: "gruppo", foglie: [
        { t: "Omero, Virgilio" }, { t: "Dante" }, { t: "Leopardi: vago e indefinito" }, { t: "Carducci" },
        { t: "D'Annunzio (<i>Poema paradisiaco</i>)" },
      ] },
      { n: 12, h: "Poemetti e Poemi conviviali", largo: true, forma: "confronto", colonne: [
        { h: "Poemetti (1897, 1904, 1909)", foglie: [{ t: "racconti in terzine, campagna, pace sociale" }, { t: "<i>Italy</i>: migranti tornati a Caprona (Molly)" }] },
        { h: "Poemi conviviali (1904-05)", foglie: [{ t: "miti greci (Ulisse, Calypso)" }, { t: "la vita perde senso" }] },
        { h: "La grande Proletaria (1911)", foglie: [{ t: "Libia: terra per i migranti" }, { t: "socialismo patriottico" }] },
      ] },

    ],
  },
  {
    centro: "Giovanni Pascoli<br><small>opere, testi e stile</small>",
    rami: [
      { n: 1, h: "Raccolte", forma: "tempo", foglie: [
        { l: "1891", t: "<b>Myricae</b>: tamerici (Virgilio): cose umili; natura e morte dei familiari (def. 1903, 156 poesie)" },
        { l: "1897", t: "<b>Poemetti</b>: terzine dantesche, racconti (<i>Italy</i>: migranti)" },
        { l: "1903", t: "<b>Canti di Castelvecchio</b>: il nido ricostruito con Maria; per stagioni, più simbolismo, eros" },
        { l: "1904", t: "<b>Poemi conviviali</b>: miti classici (Ulisse), perdita di senso" },
        { l: "1906-11", t: "<i>Odi e inni</i>, <i>Poemi italici</i>: poeta-vate" },

        { l: "1911", t: "Discorso <b>La grande Proletaria si è mossa</b>: guerra in Libia: nazionalismo" },
      ] },
      { n: 2, h: "Myricae: opposizioni", foglie: [
        { t: tab(null, [
          ["ripetizione / sperimentalismo", "stessi temi, forme nuove"],
          ["determinato / indeterminato", "nomi precisi in atmosfere sfumate (Contini)"],
          ["liricità / narrazione", "dettaglio, ma anche racconto"],
        ]) },
      ] },
      { n: 3, h: "X agosto", foglie: [
        { t: "morte del padre: 10 agosto 1867" },
        { t: tab(["rondine", "uomo"], [
          ["torna al tetto", "torna al nido"],
          ["l'uccisero", "l'uccisero"],
          ["un insetto ai rondinini", "due bambole"],
        ]) },
        { t: "rondine ↔ uomo: il nido (strofe 1 e 6 cornice)" },
        { t: "il padre come Gesù: vittima che perdona" },
        { t: "cielo infinito e immortale, lontano dal male" },
        { t: "come il Pastore errante di Leopardi" },
      ] },
      { n: 4, h: "L'assiuolo", foglie: [
        { t: "«chiù»: onomatopea del verso dell'uccello" },
        { t: "notte di luna: mistero e presagio di morte" },
        { t: "climax: voce → singulto → pianto di morte" },
        { t: "bianco (perla, latte) / nero (nubi)" },
      ] },
      { n: 5, h: "Temporale · Il lampo · Il tuono", largo: true, forma: "confronto", colonne: [
        { h: "Temporale", foglie: [{ t: "impressionismo: immagini rapide" }, { t: "frasi nominali e onomatopee («bubbolio»)" }, { t: "casolare = nido" }] },
        { h: "Il lampo", foglie: [{ t: "il lampo: la casa appare e sparisce (il nido)" }, { t: "solo vista («tacito»)" }, { t: "agonia del padre (Nava)" }] },
        { h: "Il tuono", foglie: [{ t: "solo udito: /r/, fr, tr, /u/" }, { t: "sventure → canto della madre presso la culla" }] },
      ] },
      { n: 6, h: "Novembre", foglie: [
        { t: "mattinata dei primi di novembre" },
        { t: "sembra primavera ma è morte (vita, morte, morte)" },
        { t: "estate di san Martino: estate fredda dei morti" },
        { t: "sensi: olfatto, vista, udito" },
        { t: "zeugma: cielo e terra" },
        { t: "orti / morti: luoghi vitali inghiottiti dalla morte" },
        { t: "la punteggiatura scandisce ogni dettaglio" },
      ] },
      { n: 7, h: "Il gelsomino notturno", foglie: [
        { t: "scritta per le nozze di un amico (Briganti): epitalamio" },
        { t: "fiori che si aprono di notte: eros visto da fuori" },
        { t: "dentro / fuori: escluso, come l'ape tardiva" },
        { t: "sinestesia: «odore di fragole rosse»" },
      ] },
      { n: 8, h: "La mia sera", foglie: [
        { t: "la quiete dopo il temporale" },
        { t: "le campane riportano all'infanzia e alla madre" },
        { t: "giorno = infanzia di lutti, sera = pace" },
        { t: "piacere come fine del dolore (Leopardi)" },
      ] },
      { n: 9, h: "Stile", largo: true, foglie: [
        { t: tab(null, [
          ["<b>Suono</b>", "onomatopee («chiù», «bubbolio»), fonosimbolismo, rime interne, allitterazioni · Contini: linguaggio pre-grammaticale"],
          ["<b>Lessico e sintassi</b>", "semplice e umile; tecnicismi (botanica, zoologia); dialettismi e parole campagnole (plurilinguismo) · paratassi: frasi brevi e nominali"],
          ["<b>Significato</b>", "metafore, analogie, sinestesie"],
          ["<b>Metrica</b>", "sperimenta: novenario, senario, enjambement · recupera la letteratura latina · grande latinista ma non grande critico"],
        ]) },
      ] },
    ],
  },
];

facciate.legenda = "Giovanni Pascoli · dalla mappa Coggle";
module.exports = facciate;
