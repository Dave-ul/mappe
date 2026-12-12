// Mappa d'esame di Italiano su Naturalismo, Verismo e Giovanni Verga (A4 verticale fronte-retro, nero + blu, forme miste).
// Parole chiave dalla spiegazione completa; niente citazioni dei testi.
// Dalla radice del repo: node genera_albero.js verga ~/Documenti/Scuola/Mappe/Italiano/Mappa_verga.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

module.exports = [
  {
    centro: "Naturalismo, Verismo e Giovanni Verga (1840-1922)<br><small>vita · visione del mondo · poetica dell'impersonalità</small>",
    rami: [
      { n: 1, h: "Realismo e Naturalismo", foglie: [
        { t: "<b>Stendhal</b>, <b>Balzac</b> (<i>comédie humaine</i>), <b>Flaubert</b> (impersonale)" },
        { t: "Naturalismo: anni '60-'90; metodo <b>sperimentale</b>, romanzo che migliora la società" },
        { t: "<b>Positivismo</b>, <b>Darwin</b>; <b>Taine</b>: race, milieu, moment → <b>determinismo</b>" },
        { t: "<b>Bernard</b>: cause; uomo <b>fisiologico</b>; <b>temperamento</b>" },
      ] },
      { n: 2, h: "Émile Zola (1840-1902)", forma: "tempo", foglie: [
        { l: "1867-68", t: "<i>Thérèse Raquin</i>; prefazione = manifesto" },
        { l: "1871-93", t: "<b>Rougon-Macquart</b>: 20 romanzi, ereditarietà + ambiente" },
        { l: "1877", t: "<i>L'Assommoir</i>: operai, alcol, <b>argot</b>" },
        { l: "1880", t: "<i>Il romanzo sperimentale</i>; Médan" },
        { l: "1898", t: "<b>J'accuse</b>, caso <b>Dreyfus</b>" },
      ] },
      { n: 3, h: "Naturalismo e Verismo", forma: "confronto", colonne: [
        { h: "Naturalismo (Zola)", foglie: [{ t: "metodo scientifico" }, { t: "migliorare la società" }, { t: "proletariato <b>urbano</b>" }, { t: "determinismo sociale" }, { t: "idee socialiste" }] },
        { h: "Verismo (Verga, Capuana)", foglie: [{ t: "metodo scientifico" }, { t: "solo <b>osservare</b>" }, { t: "proletariato <b>rurale</b>" }, { t: "ideale dell'ostrica" }, { t: "conservatore, pessimista" }] },
      ] },
      { n: 4, h: "Veristi italiani", foglie: [
        { t: "<b>Capuana</b>: <i>Giacinta</i> 1879 = manifesto; usa per primo «Verismo»" },
        { t: "<b>De Roberto</b>: <i>I Viceré</i> 1894, Uzeda" },
        { t: "prendono la <b>tecnica</b>, rifiutano la <b>fiducia nel progresso</b>" },
        { t: "Franchetti-Sonnino 1876, Villari 1878: <b>questione meridionale</b>" },
      ] },
      { n: 5, h: "Vita di Verga", forma: "tempo", foglie: [
        { l: "1840", t: "<b>Catania</b>; famiglia antiborbonica, proprietari" },
        { l: "1857-63", t: "romanzi storico-patriottici" },
        { l: "1869", t: "<b>Firenze</b>, Capuana; <i>Storia di una capinera</i> 1871" },
        { l: "1872", t: "<b>Milano</b>: <i>Eva</i>, <i>Tigre reale</i>, <i>Eros</i>" },
        { l: "1874", t: "<i>Nedda</i>: Sicilia, ma narratore onnisciente" },
        { l: "1878", t: "<i>Rosso Malpelo</i>: <b>svolta verista</b>" },
        { l: "1880-83", t: "<i>Vita dei campi</i>, <i>Malavoglia</i> 1881, <i>Novelle rusticane</i>" },
        { l: "1884", t: "<i>Cavalleria rusticana</i> a teatro; Mascagni → causa vinta 1893" },
        { l: "1889", t: "<i>Mastro-don Gesualdo</i>" },
        { l: "1893-1922", t: "Sicilia, <b>reazionario</b>; senatore 1920" },
      ] },
      { n: 6, h: "Visione del mondo", forma: "catena", foglie: [
        { t: "<b>legge dell'utile</b>" }, { t: "lotta per la vita" }, { t: "vince il più forte" }, { t: "legge naturale, immutabile" }, { t: "pessimismo materialista: né pietà né denuncia" },
      ] },
      { n: 7, h: "Tecniche veriste", forma: "gruppo", foglie: [
        { t: "<b>impersonalità</b>, eclissi" }, { t: "<b>regressione</b> (Baldi)" }, { t: "<b>straniamento</b>" }, { t: "focalizzazione variabile" }, { t: "coro popolare" }, { t: "<b>indiretto libero</b>" }, { t: "poche descrizioni, niente presentazioni" }, { t: "fatti minori, niente romanzesco" }, { t: "<b>mimesi</b> del parlato" },
      ] },
      { n: 8, h: "Lingua dei Malavoglia", foglie: [
        { t: "italiano con la fisionomia del <b>dialetto</b>" },
        { t: "«ci» attualizzante · «che» polivalente" },
        { t: "pronomi rafforzativi · indicativo per congiuntivo" },
        { t: "<b>proverbi</b> · nomignoli" },
        { t: "<i>Gesualdo</i>: parlato medio-alto, cadenze siciliane" },
      ] },
      { n: 9, h: "Serie dei Vinti", forma: "passi", foglie: [
        { t: "<i>Malavoglia</i>: bisogni materiali" },
        { t: "<i>Mastro-don Gesualdo</i>: avidità di ricchezza" },
        { t: "<i>Duchessa di Leyra</i>: vanità (incompiuta)" },
        { t: "<i>Onorevole Scipioni</i>: ambizione politica (mai scritto)" },
        { t: "<i>Uomo di lusso</i>: ambizione artistica (mai scritto)" },
      ] },
    ],
  },
  {
    centro: "Testi di poetica, novelle e romanzi<br><small>Vita dei campi · Novelle rusticane · serie dei Vinti</small>",
    rami: [
      { n: 10, h: "Tre testi di poetica", largo: true, foglie: [
        { t: tab(["testo", "anno", "idee chiave"], [
          ["<i>Fantasticheria</i>", "1879", "Aci Trezza; farsi piccoli, microscopio; <b>ideale dell'ostrica</b>; chi lascia la famiglia è travolto"],
          ["lettera a <b>Farina</b> (<i>L'amante di Gramigna</i>)", "1880", "documento umano; <b>fatto nudo</b>; no effetto della catastrofe; opera <b>fatta da sé</b>, mano dell'artista invisibile"],
          ["<b>Prefazione</b> ai <i>Malavoglia</i>", "1881", "<b>fiumana del progresso</b>; i <b>vinti</b>; forma adatta alla classe; chi osserva non giudica"],
        ]) },
      ] },
      { n: 11, h: "Vita dei campi (1880)", foglie: [
        { t: "8 novelle; prima <b>impersonalità</b>" },
        { t: "contenuti passionali, finale tragico" },
        { t: "struttura per balzi; eroi emarginati" },
        { t: "Fantasticheria, Jeli, Rosso Malpelo, Cavalleria rusticana, La Lupa, L'amante di Gramigna, Guerra di santi, Pentolaccia" },
      ] },
      { n: 12, h: "Rosso Malpelo (1878)", foglie: [
        { t: "cava di rena; capelli rossi = cattivo (pregiudizio)" },
        { t: "padre <b>mastro Misciu</b>, <b>Ranocchio</b>, <b>asino grigio</b>" },
        { t: "narratore popolare non credibile → vittima" },
        { t: "legge del più forte; buio, attrazione per la morte" },
      ] },
      { n: 13, h: "La Lupa (1880)", foglie: [
        { t: "gnà Pina, <b>Nanni</b>, la figlia <b>Maricchia</b>" },
        { t: "fame, occhi, diavolo; finale con la scure" },
        { t: "eroina maledetta; condanna patriarcale" },
      ] },
      { n: 14, h: "I Malavoglia (1881)", largo: true, foglie: [
        { t: tab(null, [
          ["famiglia", "padron 'Ntoni → Bastianazzo + Maruzza (la Longa) → 'Ntoni, Mena, Luca, Alessi, Lia; casa del nespolo, barca <b>Provvidenza</b>"],
          ["trama", "1863 leva di 'Ntoni → <b>lupini</b> a credito (zio Crocifisso) → naufragio, muore Bastianazzo → perdono la casa → Lissa 1866, colera 1867 → contrabbando, carcere → Lia perduta, il nonno muore → Alessi ricompra la casa, 'Ntoni se ne va"],
          ["spazio e tempo", "Aci Trezza chiusa; tempo <b>ciclico</b> contro tempo storico; 1863-1878"],
          ["temi", "tradizione / modernità; restare / partire; il desiderio di migliorare porta alla rovina"],
        ]) },
      ] },
      { n: 15, h: "Malavoglia: i capitoli", forma: "tempo", foglie: [
        { l: "I", t: "famiglia come le dita; leva; lupini" },
        { l: "III", t: "naufragio; conta il carico" },
        { l: "XIII", t: "nonno e 'Ntoni: due <b>vinti</b>, fatalismo" },
        { l: "XV", t: "ritorno e addio; ora sa; Rocco Spatu" },
      ] },
      { n: 16, h: "Padron 'Ntoni e 'Ntoni", forma: "confronto", colonne: [
        { h: "padron 'Ntoni", foglie: [{ t: "famiglia, casa, lavoro" }, { t: "rassegnazione" }, { t: "proverbi" }] },
        { h: "'Ntoni", foglie: [{ t: "città, piaceri" }, { t: "protesta senza progetto" }, { t: "escluso, sulla soglia" }] },
      ] },
      { n: 17, h: "Novelle rusticane (1883)", foglie: [
        { t: "12 novelle; fatto qualunque, vita ordinaria" },
        { t: "anche la piccola borghesia" },
        { t: "<b>montaggio</b> di voci e punti di vista" },
        { t: "smascherati i miti di Progresso, Giustizia, Libertà" },
      ] },
      { n: 18, h: "La roba (1880)", foglie: [
        { t: "<b>Mazzarò</b>: da bracciante a padrone" },
        { t: "accumulazione, iperbole; straniamento rovesciato" },
        { t: "si identifica con la roba" },
        { t: "nuova classe di contadini arricchiti: il progresso peggiora lo sfruttamento" },
      ] },
      { n: 19, h: "Mastro-don Gesualdo (1889)", foglie: [
        { t: "<b>self-made man</b>; mastro + don = ascesa fallita" },
        { t: "Bianca Trao, Isabella, duca di Leyra, Diodata" },
        { t: "tempo febbrile; voce medio-alta" },
        { t: "muore solo: diventa roba (contrappasso)" },
        { t: "storia sullo sfondo: 1820, colera 1837, 1848" },
        { t: "affetti e famiglia negati dal calcolo" },
      ] },
    ],
  },
];
