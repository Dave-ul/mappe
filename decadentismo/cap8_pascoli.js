// Capitolo 8 del libro "Una grande esperienza di sé" vol. 5 (Sanoma), pp. 316-405: Giovanni Pascoli.
// Parole proprie per le spiegazioni; i testi delle poesie (pubblico dominio) dal libro, con le note del libro.
// Appunti Saber: 26-10-27 (Pascoli), 26-11-03 (metodo di parafrasi e commento), 26-11-04 (Novembre),
// 26-11-06 (Novembre, X agosto), 26-11-10/11 (pagine del Gelsomino notturno e della Mia sera).

const facile = (...righe) => ({ t: "box", tipo: "facile", titolo: "Detto semplice", righe });
const n = (k) => `<small style="color:#777">${k}</small>&nbsp;`;
// Una strofa: [numero del primo verso, [versi], costruzione diretta, parafrasi]
const poesia = (strofe) => ({
  t: "tab", larghezze: ["36%", "30%", "34%"], intest: ["testo", "costruzione diretta", "parafrasi"],
  righe: strofe.map(([da, versi, costr, para]) => [versi.map((v, i) => n(da + i) + v).join("<br>"), costr, para]),
});

module.exports = [
  { t: "sez", testo: "Parte 3 · Giovanni Pascoli (cap. 8)" },
  { t: "box", tipo: "facile", titolo: "In classe (27/10): lo schema del prof", righe: [
    "morte del padre → rimane da solo con le due sorelle <b>Maria e Ida</b>",
    "<b>NIDO</b> → <b>trauma</b> (resta <b>sempre bambino</b>) → <b>Ida si sposa</b> → <b>tradimento del nido</b>",
    "<b>poetica del fanciullino</b> → <b>simbolismo</b> → <b>sapere analogico</b> → <b>ogni cosa ha lo stesso valore</b> → <b>il poeta delle piccole cose</b> → il fanciullino: <b>meraviglia</b>, <b>no retorica</b>",
    "<b>Myricae</b> → <b>tamerici</b> → <b>mondo = simbolo</b> → da <b>interpretare</b>; poi i <b>Canti di Castelvecchio</b>",
    "<b>figure retoriche</b>: <b>suono</b> (onomatopee), <b>lessico</b> (semplice e umile; tecnicismi, parole campagnole, dialettismi), <b>metrica</b> (sperimenta; letteratura latina)",
    "<b>grande latinista ma non grande critico</b>",
  ] },

  { t: "sez", testo: "3.1 · Il ritratto e la vita" },
  { t: "p", testo: "<b>Il ritratto.</b> Il 9 giugno <b>1905</b> Pascoli, professore di Grammatica greca e latina a Pisa, è nominato ordinario di <b>Letteratura italiana a Bologna</b>, sulla cattedra di <b>Carducci</b> appena andato in pensione. A Bologna aveva studiato dai 18 ai 27 anni (1873-1882) e aveva passato tre mesi in carcere per le idee socialiste. Alla prima lezione l'aula è piena di curiosi; lui dice: «Vengono per vedere il poeta [...] questo corpo che sarà mangiato dai vermi. Se c'è in me qualche cosa di buono lo trovano nei miei libri». Non era solo uno studioso ritirato: frequentava i locali con colleghi e studenti; in un biglietto scherzoso del 1908 (in greco e latino) si firma «Johannes Pascoli, paucorum doctor, omnium discipulus» (\"maestro di pochi, discepolo di tutti\")." },
  { t: "tab", larghezze: ["17%", "83%"], intest: ["quando", "cosa succede"], righe: [
    ["1855", "nasce a <b>San Mauro di Romagna</b>, <b>quarto di dieci figli</b>; famiglia non ricca ma agiata grazie al padre <b>Ruggero</b>, amministratore di una grande tenuta nobiliare"],
    ["7 anni", "nel prestigioso <b>collegio di Urbino</b> (Scolopi): eccelle nelle lingue classiche; da adulto scriverà versi latini perfetti (<b>bilinguismo</b> latino/italiano)"],
    ["10 agosto 1867", "il padre è <b>ucciso da due sicari</b> sulla via Emilia; il mandante è un signorotto locale che vuole il suo posto di amministratore; il delitto resta <b>impunito</b> per l'omertà dei compaesani"],
    ["1868-1871", "muoiono la sorella maggiore <b>Margherita</b> (tifo, 1868), la <b>madre</b> (infarto, 1868), il fratello <b>Luigi</b> (meningite, 1871). Niente più soldi per Urbino: finisce gli studi a <b>Firenze</b> in una scuola più economica, per decisione del fratello <b>Giacomo</b>, nuovo capofamiglia; le sorelle piccole <b>Ida e Maria</b> vanno in convento"],
    ["1873", "con una <b>borsa di studio</b> entra a <b>Lettere a Bologna</b>, allievo di <b>Carducci</b>. Legge Hugo, Heine, Tennyson; amici: <b>Severino Ferrari</b> e <b>Andrea Costa</b> (padre del socialismo rivoluzionario italiano), che lo avvicina all'anarchico <b>Bakunin</b>: assemblee socialiste e internazionaliste"],
    ["1876", "perde la borsa per aver <b>fischiato il ministro</b> dell'Istruzione; muore anche Giacomo; non può pagare le tasse e segue da uditore; Carducci lo raccomanda come supplente al ginnasio (1878)"],
    ["1878", "grida in tribunale contro la condanna di amici internazionalisti: <b>tre mesi di carcere</b> e processo, poi <b>prosciolto</b>. Lascia la politica attiva, riottiene la borsa; vendendo la casa di San Mauro i fratelli vivono dignitosamente"],
    ["1882", "<b>laurea</b>, nove anni dopo l'iscrizione, con una tesi sul poeta greco <b>Alceo</b>"],
    ["1882-1884", "insegna latino e greco al liceo di <b>Matera</b> (si mandavano i giovani lontano per unificare culturalmente l'Italia): spaesamento, ma lezioni appassionate; il preside: mette nella lezione «l'anima», ma deve imparare a tenere la disciplina"],
    ["1884", "trasferito a <b>Massa</b>, poi <b>Livorno</b>: affitta una villa e vive con <b>Ida e Maria</b>: prova a ricostruire il <b>\"nido\"</b>; si sente in colpa verso le sorelle e le mantiene. Frequenta però caffè e amici"],
    ["1891-1892", "<b>Myricae</b>: 22 poesie per le nozze di un amico (un centinaio di copie); 1892 edizione ampliata in vendita. <b>D'Annunzio</b> la recensisce con lodi sul \"Mattino\" di Napoli, Carducci è tiepido. Vince il <b>certamen di Amsterdam</b> (poesia latina): medaglia d'oro <b>13 volte</b>"],
    ["anni Novanta", "commissione ministeriale sui libri di testo; antologie scolastiche (<i>Lyra</i> 1895, <i>Epos</i> 1897, <i>Sul limitare</i> 1899, <i>Fior da fiore</i> 1900); a Roma conosce <b>Adolfo De Bosis</b>, rivista <b>\"Il Convito\"</b> (→ <i>Poemi conviviali</i>); scrive sul <b>\"Marzocco\"</b> (→ <i>Il fanciullino</i>, in <i>Pensieri e discorsi</i>, 1907). Saggi su Dante (<i>Minerva oscura</i> 1898, lettura mistico-esoterica: Carducci gli nega il premio dei <b>Lincei</b> del 1899; <i>Sotto il velame</i> 1900; <i>La mirabile visione</i> 1902)"],
    ["1895", "<b>Ida si fidanza e si sposa</b>: il nido a tre si rompe. Pascoli soffre, si indebita per la dote, teme il legame sempre più stretto con <b>Maria (Mariù)</b>: «Abbiamo, io e tu, sbagliata la vita [...] Il mio torto è di avervi considerate come figlie, mentre non ero padre». Si trasferisce con Maria a <b>Castelvecchio di Barga</b> (Lucca), villa in affitto poi comprata con l'oro delle medaglie. Diventa professore universitario (Grammatica greca e latina, Bologna), imbarazzato dal fratello <b>Giuseppe</b> che va a chiedergli soldi"],
    ["1896", "propone in segreto le nozze alla cugina riminese <b>Imelde Morri</b>; Maria lo scopre e mette i due l'uno contro l'altro: lui <b>rinuncia</b>. All'amico Martinozzi: «Mi sono quasi evirato... Ho avuto degli amoretti... ci ho rinunziato»"],
    ["1897", "<b>Poemetti</b>, dedicati a Maria; cattedra di Letteratura latina a <b>Messina</b> (entrambi malati di tifo; vita culturale attiva)"],
    ["1903", "<b>Pisa</b> (Grammatica greca e latina); lavora ai <b>Canti di Castelvecchio</b>"],
    ["1905", "cattedra di <b>Letteratura italiana a Bologna</b> al posto di Carducci; esita (rapporti difficili col maestro, l'amico Severino Ferrari aveva la precedenza, poi si ammala e muore); confronto pesante tra l'eloquenza di Carducci e la sua timidezza"],
    ["ultimi anni", "modello del <b>poeta-vate</b> (Carducci, D'Annunzio): <i>Odi e inni</i> (1906), <i>Canzoni di re Enzio</i> (1909), <i>Poemi italici</i> (1911), <i>Inno a Roma</i> e <i>Inno a Torino</i> (1911, cinquant'anni dell'Unità)"],
    ["1911", "discorso a Barga <b>La grande Proletaria si è mossa</b>: sostiene la <b>guerra di Libia</b>; il socialismo giovanile diventa <b>\"socialismo patriottico\"</b> e nazionalismo"],
    ["1912", "muore (malattia al fegato o allo stomaco) a <b>56 anni</b>. Maria, che vive fino al 1953, custodisce carte e libri a Castelvecchio e costruisce l'immagine di un uomo schivo e semplice; le lettere mostrano invece inquietudini, amori mancati, desideri e contraddizioni"],
  ] },
  { t: "due", sx: [
    { t: "box", titolo: "Pascoli e D'Annunzio: stima e avversione", righe: [
      "carteggio dal <b>1893</b> con tono di \"fratellanza letteraria\" (Pascoli lo chiama «mio fratello maggiore e minore»); si incontrano a Roma nel <b>1895</b>",
      "Pascoli è <b>invidioso</b> della sua fama e ha paura dei <b>plagi</b>: nell'<i>Innocente</i> (1892) D'Annunzio aveva ripreso parole di <b>Novembre</b>",
      "1896: D'Annunzio gli chiede esempi per tradurre un coro dell'<i>Antigone</i>; Pascoli tace per mesi",
      "28 gennaio <b>1900</b>, \"Il Marzocco\": articolo <i>Un fatto personale</i>, caricatura di D'Annunzio a cavallo in frac rosso; risposta offesa di D'Annunzio (Pascoli che «centellina il fiasco» e cura «la stitichezza del suo cagnolino»): rottura",
      "riconciliazione: D'Annunzio gli dedica <b>Commiato</b>, ultima poesia di <i>Alcyone</i>; in fuga per debiti va a salutarlo; dopo la morte di Pascoli scrive <i>Contemplazione della morte</i>",
    ] },
  ], dx: [
    { t: "box", titolo: "Pascoli enigmista", righe: [
      "inventava per le sorelle <b>rebus</b>, acrostici, indovinelli",
      "nel 1882, appena laureato, manda a Mariù e Ida un rebus su un biglietto da visita: I + ova + do re + rose + M + P (re) = <b>«Io v'adorerò sempre»</b>, con la soluzione scritta sotto",
    ] },
    { t: "box", titolo: "A teatro: Un anno nella vita di Giovanni Pascoli", righe: [
      "di Melania G. Mazzucco e Luigi Guarnieri (Torino, 1995): il nido dei «tre capinere» che si spezza con le nozze di Ida, la cugina Imelde, i fratelli Raffaele e Giuseppe; atmosfere alla Ibsen e Čechov",
    ] },
  ] },

  { t: "sez", testo: "3.2 · La poetica: Il fanciullino (1897)" },
  facile("Dentro ognuno di noi c'è un bambino che si stupisce di tutto. Da grandi lo zittiamo, il poeta invece lo lascia parlare: per questo vede cose che gli altri non notano (una chiocciolina, un sassetto) e ci trova un significato nuovo."),
  { t: "p", testo: "Esce a puntate sul <b>\"Marzocco\"</b> nel <b>1897</b>, poi in <i>Miei pensieri di varia umanità</i> (1903) e nei <i>Pensieri e discorsi</i> (<b>1907</b>): <b>venti brevi capitoli</b>. Non è un trattato rigoroso ma un testo appassionato, per immagini. La poesia è un'attività <b>non razionale</b>, spontanea, nata da fantasia e immaginazione; ma il poeta non è un ingenuo: è uno spirito raro e utile agli altri." },
  { t: "box", tipo: "memo", titolo: "t1 · Il «fanciullino» come simbolo della sensibilità poetica: i punti", righe: [
    "1. <b>lo sguardo meravigliato</b>: il fanciullino guarda il mondo con lo <b>stupore</b> di chi vede ogni cosa per la prima volta; è in tutti; da piccoli la sua voce coincide con la nostra, da adulti «ingrossiamo e arrugginiamo la voce» e lui resta piccolo, con il suo squillo «come di campanello». Il filosofo <b>Cebes Tebano</b> (nel <i>Fedone</i> di Platone) diceva che il fanciullo interiore ha «brividi» (paure); per Pascoli ha anche lacrime e gioie",
    "il fanciullino ha paura al buio, parla alle bestie, agli alberi, ai sassi, alle nuvole, alle stelle; piange e ride senza perché; nel lutto dice il particolare infantile che ci fa piangere e ci salva; rende tollerabili felicità e sventura",
    "2. <b>vedere e nominare</b>: si ferma a vedere, ascoltare, toccare; usa punti di vista nuovi: «impicciolisce per poter vedere, ingrandisce per poter ammirare»; scopre <b>somiglianze e relazioni</b> fra cose lontane; come <b>Adamo</b> «mette il nome a tutto», e il nome svela l'essenza",
    "3. <b>un'infanzia mitica</b>: non è un bambino reale ma l'infanzia del mondo, l'età antica del rapporto spontaneo con la natura: «veder nuovo e veder da antico», «dire ciò che non s'è mai detto e dirlo come sempre si è detto»",
    "4. <b>la poesia</b> è «la visione di un particolare inavvertito, fuori e dentro di noi»: come i ragazzi che giocano con «chioccioline, ossiccioli, sassetti»",
    "5. <b>contro l'accademismo</b>: l'arte del poeta è <b>«rinunzia»</b>, deve <b>togliere, non aggiungere</b>: niente ghirigori, bellurie, dorature; «Come è necessaria l'imperfezione per essere perfetti!»; la continua eleganza è stucchevole (come il pranzo che sapeva tutto di pomata, raccontato da De Amicis); ma meritano «scapaccioni» anche gli adulti che <b>fingono</b> di essere bambini",
    "nella poesia <i>Contrasto</i> (Myricae, 1892): l'<b>artista</b> è un soffiatore di vetro (decora); il <b>poeta</b> raccoglie un sasso fra mille, lo ripulisce e ne fa un rubino",
    "6. <b>poesia pura</b>, «senza aggettivo»: non si divide in arcadica, romantica, classica, verista...; una vera poesia di oggi è della stessa qualità di una di quattromila anni fa",
    "7. <b>utilità morale e sociale</b>: la poesia non cerca scopi pratici, ma proprio per questo ispira «buoni e civili costumi, d'amor patrio e familiare e umano»; il poeta dice ciò che il fanciullino «detta dentro» (come Dante per lo Stilnovo, <i>Purgatorio</i> XXIV); è «colui che esprime la parola che tutti avevano sulle labbra», ma non sale sul tavolo ad arringare",
    "8. <b>idea aristocratica</b>: tutti possono capire la poesia, ma solo pochi sanno far parlare il fanciullino. Anche Pascoli, come D'Annunzio (ma con toni modesti), vede il poeta come <b>mediatore indispensabile</b>",
  ] },
  { t: "box", tipo: "facile", titolo: "In classe (27/10 e 4/11)", righe: [
    "fanciullino → <b>meraviglia</b>, <b>no retorica</b>; il <b>poeta delle piccole cose</b>: <b>ogni cosa ha lo stesso valore</b>",
    "fanciullino = <b>sapere analogico</b> (collega le cose per somiglianza, non per logica)",
  ] },

  { t: "sez", testo: "3.3 · Myricae" },
  facile("Sembrano poesie sulla campagna: un aratro, le lavandaie, un uccellino. Ma ogni oggetto nasconde un secondo significato, quasi sempre la morte, il dolore o il mistero. È come una foto che, se la guardi bene, ha un'ombra in un angolo."),
  { t: "due", sx: [
    { t: "p", testo: "<b>Lavoro sincronico.</b> A Castelvecchio Pascoli ha <b>tre scrittoi</b>: poesia italiana, poesia latina, studi su Dante. Lavora in parallelo e le raccolte non sono tappe separate ma un'unica <b>rielaborazione continua</b>, con molte edizioni accresciute." },
    { t: "p", testo: "<b>Edizioni.</b> Prima edizione <b>1891</b> (opuscolo per nozze, 22 poesie); edizione definitiva <b>1903</b> con <b>156</b> componimenti, quasi un altro libro; altre edizioni fino al <b>1911</b> con piccoli cambiamenti. Il libro riassuntivo parla di <b>nove edizioni</b>." },
    { t: "box", tipo: "memo", titolo: "Il titolo: le tamerici", righe: [
      "da <b>Virgilio</b>, <i>Bucoliche</i> IV, v. 2: «non omnes arbusta iuvant humilesque myricae» (\"non a tutti piacciono gli arbusti e le umili tamerici\"): Virgilio vuole <b>alzare</b> il tono",
      "Pascoli toglie <i>non</i> e <i>omnes</i> e rovescia il senso: <b>piacciono</b> gli arbusti e le umili tamerici, cioè le <b>cose umili</b> e la vita di campagna",
    ] },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Il simbolismo pascoliano", righe: [
      "<b>Mengaldo</b>: «Pascoli è sempre lì e altrove»: c'è il significato letterale e un <b>secondo discorso</b> fatto di allusioni (morte, solitudine, dolore senza spiegazione)",
      "<b>simboli fissi</b>: il <b>nido</b> = gli affetti, protezione dal mondo ostile; la <b>siepe</b> = barriera fra sé e il mondo; la <b>nebbia</b> = il tempo che scioglie i ricordi dolorosi",
      "<b>simboli variabili</b>: la <b>sera</b> = quiete o morte; la <b>natura</b> = amica che consola o mistero inquietante (notti, lampi, tuoni, temporali)",
      "l'<b>io lirico</b> a volte è un <b>padre</b> che ricostruisce il nido (<i>Anniversario</i>: «hanno un tetto, hanno un nido, ora, mio vanto»), a volte un <b>bambino</b> ferito",
      "i <b>morti</b> sono rimpianti ma non lo lasciano libero; senso di <b>colpa del sopravvissuto</b>; la regressione all'infanzia è fuga dal presente",
      "la <b>madre</b> è un vero personaggio (parla, consiglia, piange); il <b>padre</b> resta in controluce, solo dettagli della morte (gli occhi sbarrati del <i>Lampo</i>)",
    ] },
  ] },
  { t: "box", tipo: "facile", titolo: "In classe (27/10 e 4/11): Simbolismo", righe: [
    "Myricae → tamerici → <b>mondo = simbolo</b> → <b>interpretare</b>; il simbolo va <b>decifrato</b>; il mondo è <b>mistero</b>",
  ] },
  { t: "p", testo: "<b>Come si è letto Pascoli.</b> La scuola ha privilegiato a lungo le poesie-paesaggio con valori piccolo-borghesi (famiglia, terra, lavoro) e quelle più patetiche sulla tragedia familiare (<i>La cavalla storna</i>). Oggi si preferiscono i testi che hanno influenzato il Novecento: innovazioni formali, senso di incompiutezza, mondo pieno di simboli segreti." },
  { t: "due", sx: [
    { t: "box", titolo: "Modelli e fonti", righe: [
      "<b>classici</b> (studio di <b>Giuseppe Nava</b>): Omero, Virgilio, Catullo, Orazio, imitati nei versi latini, sono un repertorio anche per quelli italiani",
      "<b>Dante</b> (Belacqua in <i>Gloria</i>) e <b>Leopardi</b> (<i>Il passero solitario</i>; in <i>Il passato</i> e <i>Pianto</i> l'idea leopardiana che il dolore sia caro nel ricordo, come in <i>Alla luna</i>; nel Fanciullino la poetica del vago e indefinito)",
      "<b>Carducci</b>: divisione in sezioni per metro e temi (come le <i>Rime nuove</i>, 1887), parole carducciane nelle poesie più antiche (<i>Romagna</i>), ricerca di metri nuovi e antichi",
      "<b>D'Annunzio</b>: riserve, ma influenza del <i>Poema paradisiaco</i> (1893); ampia area lessicale comune",
    ] },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Le scelte formali: un \"accordo eretico\" con la tradizione", righe: [
      "<b>struttura</b>: <b>brevità</b>, frammenti, illuminazioni",
      "<b>sintassi</b>: <b>paratassi</b>, frasi brevi, <b>frasi nominali</b> (l'oggetto conta più dell'azione), pochi nessi logici; accostamenti e salti",
      "<b>suono</b>: rime anche interne, allitterazioni, paronomasie; <b>onomatopee</b> (fruscio, tintinno, rimbomba) e suoni inventati: «chiù» (assiuolo), «fru fru», «bubbolio», «scilp», «vitt... videvitt» (passeri e rondini). <b>Contini</b>: <b>linguaggio pre-grammaticale</b>. <b>Fonosimbolismo</b>: le sillabe significano col suono (<b>Beccaria</b>: «note tenute»; <i>Alba festiva</i>: «Dilla, dilla, la nota d'oro»)",
      "<b>significato</b>: <b>metafore</b>, <b>analogie</b>, <b>sinestesie</b> (la natura come rete di corrispondenze, alla Baudelaire)",
      "<b>lessico</b>: comunicazione diretta, non eloquenza; prosa e dialoghi dentro i versi; <b>termini tecnici</b> di botanica, zoologia, agricoltura; dialetti e gerghi (più nelle raccolte successive: <b>plurilinguismo</b>)",
      "<b>metrica</b>: forme chiuse ma versi poco usati (<b>novenario</b>, senario, decasillabo) e forme rare (ballate, madrigali, stornelli, strambotti, strofe saffiche); il novenario cantilenante spezzato da <b>enjambement</b> e punteggiatura fitta",
    ] },
  ] },
  { t: "box", titolo: "Le opposizioni di Myricae", righe: [
    "<b>ripetizione / sperimentalismo</b>: sempre gli stessi temi (il \"<b>romanzo familiare</b>\": l'uccisione del padre, i lutti, l'essere orfano) ma forme sempre nuove",
    "<b>determinato / indeterminato</b> (Contini): nomi precisissimi («prunalbo», «pervinca», «dittamo», «calandra», «assiuolo», «marra», «falcetto») dentro atmosfere sfumate («Venivano soffi di lampi / da un nero di nubi laggiù»)",
    "<b>liricità / narrazione</b>: il dettaglio isolato, ma anche il gusto di raccontare storie (che crescerà nei <i>Poemetti</i> e nei <i>Poemi conviviali</i>)",
  ] },

  { t: "sez", testo: "3.4 · Come si fanno parafrasi e commento (metodo del prof, 3/11)" },
  { t: "box", tipo: "passi", titolo: "Parafrasi", righe: [
    "1. <b>niente iperbato</b>: si rimettono le parole nell'ordine normale = <b>costruzione diretta</b> (soggetto, verbo, complementi)",
    "2. si riscrive in <b>italiano moderno in prosa</b>, spiegando le parole difficili",
  ] },
  { t: "box", tipo: "passi", titolo: "Commento (sotto il titolo)", righe: [
    "1. <b>strofa per strofa</b> · 2. <b>poetica dell'autore</b> · 3. <b>figure retoriche</b>, da <b>spiegare</b> · 4. <b>parole</b> · 5. <b>sensi</b>",
    "<b>confronto</b> con opere <b>di altri</b> e con opere <b>dello stesso autore</b>",
  ] },
  { t: "p", testo: "Le otto poesie di Pascoli che seguono sono fatte così: testo, costruzione diretta e parafrasi strofa per strofa, note del libro, poi il commento secondo questi punti." },

  // ------------------------------------------------------------------ X AGOSTO
  { t: "sez", testo: "3.5 · X agosto (Myricae, t5)" },
  { t: "p", testo: "<b>Notizie.</b> Ricorda l'assassinio del padre (<b>10 agosto 1867</b>). Pubblicata il 9 agosto <b>1896</b> sul \"Marzocco\", poi nella quarta edizione di <i>Myricae</i> (sezione Elegie). <b>Metro</b>: <b>sei quartine</b> di <b>decasillabi e novenari alternati</b>, rima <b>abab cdcd</b>." },
  poesia([
    [1, ["San Lorenzo, io lo so perché tanto", "di stelle per l'aria tranquilla", "arde e cade, perché sì gran pianto", "nel concavo cielo sfavilla."],
      "San Lorenzo, io so perché tanto di stelle arde e cade per l'aria tranquilla, perché un pianto così grande sfavilla nel cielo concavo.",
      "O San Lorenzo, io so perché nella tua notte tante stelle brillano e cadono nell'aria calma, perché un pianto così grande scintilla nella volta del cielo."],
    [5, ["Ritornava una rondine al tetto:", "l'uccisero: cadde tra spini:", "ella aveva nel becco un insetto:", "la cena de' suoi rondinini."],
      "Una rondine ritornava al tetto: l'uccisero: cadde tra gli spini: ella aveva nel becco un insetto: la cena dei suoi rondinini.",
      "Una rondine tornava al suo nido sotto il tetto: la uccisero e cadde tra i rovi. Aveva nel becco un insetto, la cena per i suoi piccoli."],
    [9, ["Ora è là, come in croce, che tende", "quel verme a quel cielo lontano;", "e il suo nido è nell'ombra, che attende,", "che pigola sempre più piano."],
      "Ora è là, come in croce, che tende quel verme a quel cielo lontano; e il suo nido è nell'ombra, che attende, che pigola sempre più piano.",
      "Ora è lì, con le ali aperte come in croce, e tende quell'insetto verso il cielo lontano; e i piccoli nel nido, al buio, la aspettano e pigolano sempre più debolmente, perché muoiono di fame."],
    [13, ["Anche un uomo tornava al suo nido:", "l'uccisero: disse: Perdono;", "e restò negli aperti occhi un grido:", "portava due bambole in dono..."],
      "Anche un uomo tornava al suo nido: l'uccisero: disse: Perdono; e un grido restò negli occhi aperti: portava due bambole in dono...",
      "Anche un uomo tornava a casa: lo uccisero; disse «Perdono» e nei suoi occhi spalancati rimase un grido. Portava in regalo due bambole..."],
    [17, ["Ora là, nella casa romita,", "lo aspettano, aspettano in vano:", "egli immobile, attonito, addita", "le bambole al cielo lontano."],
      "Ora là, nella casa romita, lo aspettano, aspettano in vano: egli, immobile, attonito, addita le bambole al cielo lontano.",
      "Ora a casa, rimasta sola, lo aspettano inutilmente; lui, immobile e sbigottito, mostra le bambole al cielo lontano."],
    [21, ["E tu, Cielo, dall'alto dei mondi", "sereni, infinito, immortale,", "oh! d'un pianto di stelle lo inondi", "quest'atomo opaco del Male!"],
      "E tu, Cielo, infinito, immortale, dall'alto dei mondi sereni, oh! lo inondi d'un pianto di stelle, quest'atomo opaco del Male!",
      "E tu, Cielo infinito e immortale, dall'alto dei mondi sereni, inondi di un pianto di stelle questa Terra, piccolo atomo buio dominato dal Male!"],
  ]),
  { t: "box", titolo: "Note del libro", righe: [
    "<b>San Lorenzo</b>: martire cristiano festeggiato il 10 agosto, la \"notte delle stelle cadenti\" · <b>tanto di stelle</b>: tante stelle (costruzione partitiva latina) · <b>arde e cade</b>: splende e poi traccia una scia · <b>sì gran pianto</b>: un pianto così abbondante",
    "<b>concavo</b>: ricurvo, ma anche vuoto · <b>tetto</b>: il nido sotto le tegole · <b>spini</b>: rovi · <b>come in croce</b>: impigliata tra le spine con le ali aperte · <b>quel verme</b>: l'insetto per i piccoli · <b>sempre più piano</b>: i piccoli muoiono di fame",
    "<b>al suo nido</b>: alla sua casa · <b>romita</b>: solitaria, abbandonata · <b>attonito</b>: sbigottito · <b>addita</b>: tende con un gesto · <b>sereni</b>: non turbati da nulla · <b>atomo ... Male</b>: la Terra; <b>opaco</b>: senza luce (dal latino <i>opacum</i>, \"all'ombra\")",
  ] },
  { t: "box", tipo: "memo", titolo: "Commento", righe: [
    "<b>strofa per strofa</b>: vv. 1-4 la notte di San Lorenzo: le stelle cadenti sono un <b>pianto</b>; vv. 5-12 l'uccisione della <b>rondine</b>; vv. 13-20 l'uccisione dell'<b>uomo</b> (il padre); vv. 21-24 il <b>pianto del Cielo</b> sulla Terra",
    "<b>struttura (appunti 6/11)</b>: le strofe 1 e 6 fanno da <b>cornice</b> (un solo periodo ciascuna, virgole, ritmo regolare); le strofe <b>2-3</b> (rondine) e <b>4-5</b> (uomo) sono <b>parallele</b>: 2 ↔ 4, 3 ↔ 5",
    "<b>parallelismo rondine ↔ uomo</b>: tornavano al nido/tetto (scambio: la rondine al «tetto», l'uomo al «nido»), «l'uccisero» in tutti e due, un dono per i piccoli (insetto / bambole), il gesto verso il cielo, l'attesa inutile; parole ripetute: «Ritornava/tornava», «Ora è là/Ora là», «a quel cielo lontano/al cielo lontano», «attende/aspettano»",
    "<b>nido = collegamento</b> (appunti): il nido lega la rondine e l'uomo; è il simbolo pascoliano degli affetti familiari distrutti",
    "<b>Cristo</b>: «spini» (corona di spine), «come in croce», «Perdono», «grido»: rondine e padre sono <b>vittime innocenti</b> come Gesù (appunti: <b>perdono → Gesù come vittima</b>). Ma qui non c'è riscatto: nessuna resurrezione, nessun senso superiore",
    "<b>il Cielo</b> (con la maiuscola, <b>apostrofe</b>): «concavo», «lontano», «infinito», «immortale»: è <b>distante</b>, non interviene; può solo piangere. Appunti: il cielo infinito, immortale, <b>impassibile</b>, come la <b>luna</b> nel <i>Canto notturno di un pastore errante dell'Asia</i> di <b>Leopardi</b>: guarda ma non aiuta",
    "<b>poetica</b>: il \"romanzo familiare\", il <b>nido</b>, il Male che domina la Terra; la morte del padre non è detta in modo esplicito ma attraverso il simbolo",
    "<b>figure retoriche</b>: <b>metafora</b> delle stelle-pianto; <b>similitudine</b> «come in croce»; <b>parallelismo</b>; <b>anafora</b>; <b>enjambement</b> forti «tende / quel verme», «addita / le bambole» (fissano il gesto verso il cielo); <b>reticenza</b> v. 16 («portava due bambole in dono...»: tenerezza e assurdità); <b>sinestesia</b> v. 15 «negli aperti occhi un grido» (vista + udito); <b>rime inclusive</b> (una parola contiene l'altra): «tende : attende», «Perdono : dono»; <b>asindeto</b> e due punti nelle strofe centrali (ritmo lento, ogni dettaglio pesa); <b>esclamazione</b> finale (sdegno)",
    "<b>parole</b>: «attonito» come nel <b>Cinque maggio</b> di <b>Manzoni</b> («Così percossa, <b>attonita</b> / la terra al nunzio sta») (appunti 6/11); «opaco», «romita», «concavo»",
    "<b>sensi</b>: vista (stelle, occhi, cielo), udito (pigolio sempre più piano, il grido)",
    "<b>confronti</b>: Leopardi (la luna impassibile); Manzoni (attonito); dello stesso autore: <i>Il lampo</i> (gli ultimi istanti del padre), <i>La cavalla storna</i>, <i>L'assiuolo</i> («un grido che fu»)",
  ] },

  // ------------------------------------------------------------------ L'ASSIUOLO
  { t: "sez", testo: "3.6 · L'assiuolo (Myricae, t6)" },
  { t: "p", testo: "<b>Notizie.</b> Sul \"Marzocco\" nel <b>1897</b>, poi nella quarta edizione di <i>Myricae</i>. Un notturno di luna dominato dal verso dell'<b>assiuolo</b>, piccolo rapace notturno simile al gufo. <b>Metro</b>: <b>tre strofe di sette novenari e un trisillabo tronco</b> («chiù»), rima <b>abab cdcd</b>." },
  poesia([
    [1, ["Dov'era la luna? ché il cielo", "notava in un'alba di perla,", "ed ergersi il mandorlo e il melo", "parevano a meglio vederla."],
      "Dov'era la luna? perché il cielo notava in un'alba di perla, e il mandorlo e il melo parevano ergersi per vederla meglio.",
      "Dov'era la luna? Me lo chiedevo perché il cielo nuotava in un chiarore color madreperla, come un'alba, e il mandorlo e il melo sembravano alzarsi per vederla meglio."],
    [5, ["Venivano soffi di lampi", "da un nero di nubi laggiù;", "veniva una voce dai campi:", "chiù..."],
      "Soffi di lampi venivano da un nero di nubi laggiù; una voce veniva dai campi: chiù...",
      "Da un ammasso di nubi nere, laggiù, arrivavano bagliori di lampi leggeri come soffi; dai campi arrivava una voce: chiù..."],
    [9, ["Le stelle lucevano rare", "tra mezzo alla nebbia di latte:", "sentivo il cullare del mare,", "sentivo un fru fru tra le fratte;"],
      "Le stelle lucevano rare tra mezzo alla nebbia di latte: sentivo il cullare del mare, sentivo un fru fru tra le fratte;",
      "Poche stelle brillavano in mezzo alla nebbia bianca come il latte; sentivo il rumore del mare, che culla, e un fruscio tra i cespugli;"],
    [13, ["sentivo nel cuore un sussulto,", "com'eco d'un grido che fu.", "Sonava lontano il singulto:", "chiù..."],
      "sentivo nel cuore un sussulto, come l'eco d'un grido che fu. Il singulto sonava lontano: chiù...",
      "sentivo nel cuore un sobbalzo, come l'eco di un grido lanciato tanto tempo fa. Lontano risuonava quel singhiozzo: chiù..."],
    [17, ["Su tutte le lucide vette", "tremava un sospiro di vento;", "squassavano le cavallette", "finissimi sistri d'argento"],
      "Un sospiro di vento tremava su tutte le lucide vette; le cavallette squassavano finissimi sistri d'argento",
      "Sulle cime degli alberi illuminate dalla luna tremava un soffio di vento; le cavallette scuotevano le ali con un suono sottile, come antichi sonagli d'argento"],
    [21, ["(tintinni a invisibili porte", "che forse non s'aprono più?...);", "e c'era quel pianto di morte...", "chiù..."],
      "(tintinni a invisibili porte che forse non s'aprono più?...); e c'era quel pianto di morte... chiù...",
      "(tintinnii che bussano a porte invisibili, quelle dell'aldilà, che forse non si aprono più?); e c'era quel pianto di morte... chiù..."],
  ]),
  { t: "box", titolo: "Note del libro", righe: [
    "<b>ché</b>: perché · <b>notava</b>: nuotava · <b>alba di perla</b>: la luce della luna che sorge ha colore di madreperla · <b>ed ergersi ... vederla</b>: mandorlo e melo sembravano drizzarsi per vederla meglio",
    "<b>chiù</b>: il verso dell'assiuolo · <b>tra mezzo</b>: in mezzo · <b>un fru fru tra le fratte</b>: un fruscio tra i cespugli · <b>com'eco ... fu</b>: come l'eco di un grido di tanto tempo prima · <b>singulto</b>: singhiozzo",
    "<b>lucide</b>: illuminate dalla luna · <b>vette</b>: cime degli alberi · <b>squassavano ... d'argento</b>: il frinire delle cavallette ricorda i <b>sistri</b>, strumenti egizi scossi come sonagli nel culto della dea <b>Iside</b>",
    "<b>invisibili porte</b>: Iside (spesso identificata con la luna) aveva riportato in vita lo sposo <b>Osiride</b> (il sole): sono le porte della <b>resurrezione</b> dal mondo dei morti",
  ] },
  { t: "box", tipo: "memo", titolo: "Commento", righe: [
    "<b>strofa per strofa</b>: 1) la luna non si vede, il cielo è bianco di perla, gli alberi si alzano a guardare; in fondo nubi nere e lampi; la prima «voce»; 2) poche stelle nella nebbia di latte; i suoni passano dall'<b>esterno all'interno</b>: mare, fruscio, poi un sussulto nel cuore, eco di un grido antico; il «singulto»; 3) vento sugli alberi, cavallette come sistri egizi che bussano alle porte della morte, che forse non si aprono più; il «pianto di morte»",
    "<b>climax del «chiù»</b>: <b>voce</b> (v. 7) → <b>singulto</b> (v. 15) → <b>pianto di morte</b> (v. 23): il verso dell'uccello diventa sempre più funebre",
    "<b>due colori</b>: il <b>bianco</b> (perla, latte: luce che però nasconde luna e stelle) e il <b>nero</b> delle nubi con i lampi",
    "<b>una resurrezione impossibile</b>: la luna = <b>Iside</b>, dea della resurrezione; i sistri dovrebbero aprire le porte della vita, ma la luna non compare e le porte «forse non s'aprono più»: vince la morte. Il «grido che fu» richiama l'uccisione del padre (in <i>X agosto</i>: «restò negli aperti occhi un grido»), ma resta indeterminato: diventa la condizione di ogni uomo",
    "<b>poetica</b>: simbolismo, natura misteriosa, determinato/indeterminato; <b>Contini</b>: <b>«impressionismo linguistico»</b>: «un nero di nubi» invece di «nubi nere» (conta la qualità, il nero; il nome la precisa). Procedimento dei fratelli <b>de Goncourt</b>; il linguista <b>Charles Bally</b> (scuola di Ginevra): «une blancheur de colonnes»",
    "<b>figure retoriche</b>: <b>onomatopee</b> «chiù», «fru fru», «tintinni»; <b>allitterazione</b> della <b>/u/</b> cupa (laggiù, fru fru, sussulto, singulto, più) e della <b>/s/</b> nell'ultima strofa (sospiro, squassavano, finissimi sistri, forse, s'aprono: un sibilo); <b>anafora</b> «Venivano... veniva», «sentivo... sentivo... sentivo»; <b>sinestesia</b> «soffi di lampi» (tatto/udito + vista); <b>personificazione</b> degli alberi; <b>reticenza</b> (i puntini dopo ogni «chiù»: il suono si prolunga lontano); <b>domanda</b> iniziale e v. 22; <b>analogia</b> cavallette = sistri",
    "<b>parole</b>: «notava», «singulto», «sistri», «fratte»: nomi precisi (assiuolo, mandorlo, melo) in un'atmosfera vaga",
    "<b>sensi</b>: <b>vista</b> nella prima strofa, poi domina l'<b>udito</b> (mare, fruscio, sussulto, vento, cavallette, chiù)",
    "<b>confronti</b>: <i>X agosto</i> (il grido), <i>Il lampo</i> e <i>Il tuono</i> (notte, natura inquietante); Baudelaire, <i>Corrispondenze</i> (la natura come rete di segni)",
  ] },

  // ------------------------------------------------------------------ TEMPORALE
  { t: "sez", testo: "3.7 · Temporale (Myricae, t7)" },
  { t: "p", testo: "<b>Notizie.</b> Sezione <i>In campagna</i> di <i>Myricae</i>: poesie su ore, stagioni, fenomeni naturali, che sembrano solo impressioni ma hanno significati simbolici. <b>Metro</b>: <b>ballata piccola</b> di sei <b>settenari</b> più un verso iniziale detto <b>\"ripresa\"</b>, rime <b>a bcbcca</b>." },
  poesia([
    [1, ["Un bubbolio lontano..."], "Un bubbolio lontano...", "Un brontolio di tuono, lontano..."],
    [2, ["Rosseggia l'orizzonte,", "come affocato, a mare:", "nero di pece, a monte,", "stracci di nubi chiare:", "tra il nero un casolare:", "un'ala di gabbiano."],
      "L'orizzonte rosseggia, a mare, come affocato: a monte, nero di pece, stracci di nubi chiare: tra il nero un casolare: un'ala di gabbiano.",
      "Dalla parte del mare l'orizzonte è rosso, come in fiamme; dalla parte dei monti è nero come la pece, con brandelli di nuvole chiare; in mezzo al nero si vede una casa di campagna, bianca come l'ala di un gabbiano."],
  ]),
  { t: "box", titolo: "Note del libro", righe: [
    "<b>bubbolio</b>: brontolio di tuono; <b>neologismo</b> di Pascoli con valore fonosimbolico · <b>affocato</b>: infuocato · <b>nero</b>: per le nubi temporalesche",
  ] },
  { t: "box", tipo: "memo", titolo: "Commento", righe: [
    "<b>una minaccia</b>: il primo segno è un rumore lontano; «bubbolio» non viene dal temporale (in toscano <i>bubbola</i> è l'upupa) ma la /b/ ripetuta tre volte imita il tuono. Il verso iniziale è <b>isolato</b> dallo spazio bianco, senza verbo, allungato dai puntini: <b>attesa e paura</b>",
    "<b>impressioni visive</b>: <b>rosso</b> (rosseggia, affocato: lampi o ultimo sole) e <b>nero</b> (nero di pece, tra il nero); paesaggio vago, pochi tratti; unico elemento umano il <b>casolare</b>, accostato a «un'ala di gabbiano» (il bianco? la rapidità? una fuga possibile? la rima <b>gabbiano : lontano</b> lega fine e inizio)",
    "<b>simbolo</b>: non è solo un temporale: è il <b>Male</b> che sta per abbattersi sul casolare, cioè sulla <b>famiglia</b>, sul <b>nido</b>, isolato e senza aiuto",
    "<b>sintassi</b>: nessun connettivo, frasi accostate e quasi tutte <b>nominali</b>: un solo verbo, «Rosseggia», che indica un colore; punteggiatura fitta (tre volte i due punti): immagini isolate",
    "<b>figure</b>: <b>onomatopea/neologismo</b> «bubbolio»; <b>similitudine</b> «come affocato»; <b>metafore/analogie</b> «nero di pece», «stracci di nubi»; <b>analogia</b> finale casolare = ala di gabbiano, affidata ai due punti; <b>reticenza</b> v. 1",
    "<b>sensi</b>: <b>udito</b> nel primo verso, poi solo <b>vista</b>. Coggle: <b>impressionismo</b>, immagini rapide come pennellate",
    "<b>confronti</b>: <i>Il lampo</i> (la casa che appare e sparisce), <i>Il tuono</i>, <i>La mia sera</i> (il temporale finito); Verlaine (la sfumatura); nel libro (Oltre nel tempo): <b>Attilio Bertolucci</b>, <i>Le scarpette di chevreau</i>",
  ] },

  // ------------------------------------------------------------------ IL LAMPO
  { t: "sez", testo: "3.8 · Il lampo (Myricae, t8)" },
  { t: "p", testo: "<b>Notizie.</b> Nella terza edizione di <i>Myricae</i> (<b>1894</b>), sezione <i>Tristezze</i>. Un lampo squarcia la notte e mostra terra e cielo sconvolti; per un attimo appare una casa bianca, poi torna il buio. <b>Metro</b>: <b>ballata piccola</b> di sei <b>endecasillabi</b> più la <b>ripresa</b>, rime <b>A BCBCCA</b>." },
  poesia([
    [1, ["E cielo e terra si mostrò qual era:"], "E cielo e terra si mostrò qual era:", "E il cielo e la terra si mostrarono come erano davvero:"],
    [2, ["la terra ansante, livida, in sussulto;", "il cielo ingombro, tragico, disfatto:", "bianca bianca nel tacito tumulto", "una casa apparì sparì d'un tratto;", "come un occhio, che, largo, esterrefatto,", "s'aprì si chiuse, nella notte nera."],
      "la terra ansante, livida, in sussulto; il cielo ingombro, tragico, disfatto: una casa bianca bianca nel tacito tumulto apparì, sparì d'un tratto; come un occhio che, largo, esterrefatto, s'aprì, si chiuse nella notte nera.",
      "la terra affannata, livida, agitata; il cielo pieno di nubi, tragico, squarciato; in quello sconvolgimento ancora silenzioso, una casa bianchissima apparve e sparì di colpo, come un occhio che si spalancò, sbigottito, e si richiuse, nella notte nera."],
  ]),
  { t: "box", titolo: "Note del libro", righe: [
    "<b>in sussulto</b>: in piena agitazione · <b>ingombro</b>: tutto occupato dalle nuvole · <b>disfatto</b>: con le nuvole squarciate dal vento · <b>tacito</b>: silenzioso, perché il lampo viene prima del tuono",
  ] },
  { t: "box", tipo: "memo", titolo: "Commento", righe: [
    "<b>il quadro</b>: terra e cielo come esseri feriti: la terra respira a fatica, è livida e agitata; il cielo invaso, squarciato, \"da tragedia\". Contro lo sconvolgimento, la <b>casa</b> bianca che appare e sparisce come un <b>occhio</b> che si apre e si chiude",
    "<b>simbolo</b>: il lampo = un attimo di <b>lucidità della coscienza</b> che mostra il <b>dolore del mondo</b>; la casa = il <b>nido</b>, unico rifugio (come il casolare di <i>Temporale</i>); l'occhio «esterrefatto» = sbigottimento e paralisi davanti al male, poi di nuovo il buio dell'inconsapevolezza",
    "<b>la genesi</b>: per <b>Giuseppe Nava</b> la poesia è «metafora degli ultimi momenti del padre agonizzante». In una prefazione inedita alla terza edizione Pascoli scrive al padre: i pensieri di quel momento furono «come un lampo in una notte buia buia», che rivela un cielo «squarciato, affannato, tragico» e una terra «piena d'alberi neri [...] e case e croci». Il <b>lampo</b> è la <b>fucilata</b>; l'<b>occhio</b> sono gli occhi sbarrati del padre. Nel testo però il fatto scompare: resta un'immagine universale",
    "<b>figure</b>: <b>polisindeto</b> «E cielo e terra» con il verbo al <b>singolare</b> («si mostrò», «era»): la natura è un tutto unico; <b>tricolon</b> di aggettivi paralleli «ansante, livida, in sussulto» / «ingombro, tragico, disfatto» (<b>personificazione</b>); <b>geminatio</b> «bianca bianca»; <b>ossimoro</b> «tacito tumulto» (l'attimo di silenzio prima del tuono); <b>similitudine</b> finale dell'occhio; <b>asindeto</b> «apparì sparì», «s'aprì si chiuse» (rapidità, quasi simultaneità); <b>allitterazione</b> della /t/ (tacito tumulto, tratto)",
    "<b>ritmo</b>: punteggiatura fitta nei vv. 1-3 (attesa, pause sulle immagini di violenza), assente nei verbi in coppia (velocità); nei due versi finali cinque virgole rallentano, i verbi senza congiunzione accelerano",
    "<b>sensi</b>: solo <b>vista</b> (il suono è negato: «tacito»): il tuono arriverà nella poesia successiva",
    "<b>confronti</b>: <i>Il tuono</i> e <i>Temporale</i> (trittico del temporale); <i>X agosto</i> («negli aperti occhi un grido»)",
  ] },

  // ------------------------------------------------------------------ IL TUONO
  { t: "sez", testo: "3.9 · Il tuono (Myricae, t9)" },
  { t: "p", testo: "<b>Notizie.</b> Nella quinta edizione di <i>Myricae</i> (<b>1900</b>), sezione <i>Tristezze</i>. <b>Metro</b>: <b>ballata piccola</b> di sei <b>endecasillabi</b> più la <b>ripresa</b>, rime <b>A BCBCCA</b> (come <i>Il lampo</i>, di cui è il seguito)." },
  poesia([
    [1, ["E nella notte nera come il nulla,"], "E nella notte nera come il nulla,", "E nella notte, nera come il nulla,"],
    [2, ["a un tratto, col fragor d'arduo dirupo", "che frana, il tuono rimbombò di schianto:", "rimbombò, rimbalzò, rotolò cupo,", "e tacque, e poi rimareggiò rinfranto,", "e poi vanì. Soave allora un canto", "s'udì di madre, e il moto di una culla."],
      "a un tratto il tuono rimbombò di schianto, col fragore d'un arduo dirupo che frana: rimbombò, rimbalzò, rotolò cupo, e tacque, e poi rimareggiò rinfranto, e poi vanì. Allora s'udì un soave canto di madre, e il moto di una culla.",
      "all'improvviso il tuono scoppiò con un boato, come il fragore di una parete di roccia scoscesa che frana: rimbombò, rimbalzò, rotolò cupo, poi tacque, poi risuonò di nuovo più debole, come un'onda che si è rotta sugli scogli e ritorna, e infine sparì. Allora si sentì il canto dolce di una madre e il dondolio di una culla."],
  ]),
  { t: "box", titolo: "Note del libro", righe: [
    "<b>arduo</b>: scosceso · <b>rimareggiò rinfranto</b>: risuonò attenuato, come un'onda del mare che si infrange sugli scogli e ritorna più debole · <b>vanì</b>: scomparve del tutto",
  ] },
  { t: "box", tipo: "memo", titolo: "Commento", righe: [
    "<b>il suono</b>: il tuono è paragonato a una <b>frana</b> di roccia, poi diventa un <b>personaggio</b> che scoppia, si espande, si attenua, ritorna e si spegne",
    "<b>fonosimbolismo</b>: la <b>/r/</b> e i gruppi <b>fr, tr</b> (tratto, fragor, frana, arduo dirupo, rotolò) imitano il rotolare della frana; la vocale cupa <b>/u/</b> (arduo dirupo, tuono, cupo) evoca la paura; il <b>polisindeto</b> «e tacque, e poi... e poi» imita il temporale che si allontana a ondate",
    "<b>il ritorno alla quiete</b>: il punto dopo «vanì» è una forte <b>cesura</b>; il ritmo da affannoso diventa disteso; arrivano vocali aperte (<b>/a/</b>: «Soave allora un canto») e la doppia <b>/l/</b> morbida (allora, culla); il silenzio iniziale era vuoto e ansioso, quello finale è addolcito dalla ninna nanna",
    "<b>simbolo</b>: il tuono = le <b>sventure</b> che crollano addosso, sconvolgono la vita e lasciano strascichi; il canto della madre presso la culla = gli <b>affetti domestici</b>, la protezione dei propri cari, la sicurezza di quando si era bambini",
    "<b>figure</b>: <b>similitudini</b> «nera come il nulla», «col fragor d'arduo dirupo / che frana»; <b>climax</b> e <b>accumulazione</b> di verbi «rimbombò, rimbalzò, rotolò»; <b>onomatopee</b> (rimbombò, schianto); <b>metafora</b> «rimareggiò rinfranto»; <b>allitterazioni</b>; <b>antitesi</b> fragore / canto; la poesia comincia con «E» come se continuasse <i>Il lampo</i>",
    "<b>sensi</b>: solo <b>udito</b> (opposto al <i>Lampo</i>, tutto visivo)",
    "<b>confronti</b>: <i>Il lampo</i>, <i>Temporale</i>; <i>La mia sera</i> (dopo la tempesta, la voce della madre, le ninne nanne)",
  ] },

  // ------------------------------------------------------------------ NOVEMBRE
  { t: "sez", testo: "3.10 · Novembre (Myricae, t10)" },
  { t: "p", testo: "<b>Notizie.</b> Nella prima edizione di <i>Myricae</i> (<b>1891</b>), forse abbozzata nel 1889, sezione <i>In campagna</i>; Pascoli la rielabora a lungo togliendo dettagli troppo realistici e parti in più. Una giornata luminosa di novembre fa pensare alla primavera, ma l'illusione dura poco. <b>Metro</b>: <b>tre strofe saffiche</b>, ciascuna di <b>tre endecasillabi e un quinario</b>, rime alternate <b>ABAb</b>. (D'Annunzio ne riprese alcune parole nell'<i>Innocente</i>.)" },
  poesia([
    [1, ["Gemmea l'aria, il sole così chiaro", "che tu ricerchi gli albicocchi in fiore,", "e del prunalbo l'odorino amaro", "senti nel cuore..."],
      "L'aria è gemmea, il sole è così chiaro che tu ricerchi gli albicocchi in fiore, e senti nel cuore l'odorino amaro del prunalbo...",
      "L'aria è limpida e brillante come una gemma, il sole è così luminoso che viene da cercare con gli occhi gli albicocchi fioriti e sembra di sentire nel cuore il profumo un po' amaro del biancospino..."],
    [5, ["Ma secco è il pruno, e le stecchite piante", "di nere trame segnano il sereno,", "e vuoto il cielo, e cavo al piè sonante", "sembra il terreno."],
      "Ma il pruno è secco, e le piante stecchite segnano il sereno di nere trame, e il cielo sembra vuoto, e il terreno sembra cavo al piè sonante.",
      "Ma il biancospino è secco, e i rami spogli degli alberi disegnano intrecci neri contro il cielo sereno; il cielo sembra vuoto, senza uccelli, e il terreno gelato sembra cavo, risuona sotto i passi."],
    [9, ["Silenzio, intorno: solo, alle ventate,", "odi lontano, da giardini ed orti,", "di foglie un cader fragile. È l'estate,", "fredda, dei morti."],
      "Intorno silenzio: solo, alle ventate, odi lontano, da giardini ed orti, un cader fragile di foglie. È l'estate fredda dei morti.",
      "Intorno c'è silenzio; solo, quando soffia il vento, si sente da lontano, da giardini e orti, il cadere leggero delle foglie. È l'estate di san Martino, l'estate fredda dei morti."],
  ]),
  { t: "box", titolo: "Note del libro", righe: [
    "<b>Gemmea l'aria</b>: l'aria (è) limpida e luminosa come una gemma; si legge <b>gèmmea</b> · <b>prunalbo</b>: biancospino · <b>nere trame</b>: intrecci scuri dei rami spogli · <b>il sereno</b>: il cielo · <b>vuoto</b>: senza uccelli in volo",
    "<b>cavo ... terreno</b>: la terra ghiacciata risuona sotto i piedi come se fosse vuota · <b>ventate</b>: folate di vento",
    "<b>l'estate ... dei morti</b>: il <b>2 novembre</b> si ricordano i defunti; l'<b>11 novembre</b> è l'<b>estate di san Martino</b>, giornate più miti: secondo la tradizione Dio premiò Martino, che aveva dato metà del mantello a un povero, con un clima dolce",
  ] },
  { t: "box", tipo: "memo", titolo: "Commento", righe: [
    "<b>di cosa parla (appunti 4/11)</b>: una <b>mattinata dei primi di novembre</b>. Tema: dietro l'apparenza della vita si nascondono la <b>morte</b> e la desolazione",
    "<b>strofa per strofa</b>: 1) luce, purezza, profumo: <b>illusione</b> di primavera, che inganna anche la ragione («tu ricerchi», «senti»: valore impersonale, vale per tutti); 2) «<b>Ma</b>»: brusca rottura: tutto è secco, vuoto, cavo; i rami sono una nera gabbia sul cielo; 3) silenzio ovattato, solo il cadere delle foglie (simbolo della <b>caducità</b> umana, da Omero e Mimnermo a Dante, Leopardi, Verlaine); il finale chiude ogni illusione",
    "<b>Es. 3 (appunti 6/11)</b>: le tre strofe = <b>vita → morte → morte</b>",
    "<b>Es. 2 (appunti 6/11): i sensi</b>, uno per strofa: 1) <b>olfatto</b> (l'odorino amaro), 2) <b>vista</b> (rami neri, cielo vuoto; ma anche il piede sonante), 3) <b>udito</b> (silenzio, foglie che cadono)",
    "<b>finale</b>: «l'estate, / fredda, dei morti»: <b>ossimoro</b> «estate fredda» rafforzato dall'<b>enjambement</b>; i «morti» non sono solo quelli del 2 novembre ma i cari di Pascoli, che non tornano, e tutti gli uomini",
    "<b>poetica (appunti 4/11)</b>: il <b>fanciullino → analogico</b>; i <b>sensi</b>; la <b>natura viva</b>; <b>lessico + figure retoriche</b>",
    "<b>figure retoriche</b>: <b>chiasmo</b> v. 1 «Gemmea l'aria, il sole così chiaro» (aggettivi agli estremi); <b>frase nominale</b> iniziale + consecutiva sospesa dalla <b>reticenza</b>; rima «fiore : cuore» rinnovata; richiami di suono (aria-chiaro, albicocchi-prunalbo, odorino-amaro); <b>sinestesia</b> «odorino amaro» (olfatto + gusto) sentito «nel cuore»; nella strofa 2 <b>polisindeto</b> «e... e... e», aggettivi aridi prima dei nomi (secco, stecchite, vuoto, cavo), suoni duri, <b>allitterazione</b> di /s/ (secco, segnano, sereno, sembra: un sibilo); <b>zeugma</b> (appunti 4/11: <b>cielo e terra</b>): un solo verbo, «sembra», regge sia «vuoto il cielo» sia «cavo [...] il terreno»; <b>ipallage</b> «di foglie un cader fragile» (fragili sono le foglie, ma l'aggettivo va al cadere)",
    "<b>Es. 4 (appunti)</b>: <b>la punteggiatura scandisce ogni dettaglio</b>",
    "<b>Es. 5 (appunti)</b>: la rima <b>orti / morti</b>: orti e giardini, luoghi della vita, vengono <b>inghiottiti dalla morte</b>",
    "<b>confronti</b>: Leopardi (l'illusione e il \"vero\", <i>Il sabato del villaggio</i>); Verlaine, <i>Canzone d'autunno</i> (le foglie morte); D'Annunzio, che la riprese nell'<i>Innocente</i>",
  ] },

  { t: "sez", testo: "3.11 · Gli altri testi di Myricae nel libro" },
  { t: "due", sx: [
    { t: "box", titolo: "t2 · Rio Salto (sezione Ricordi)", righe: [
      "<b>sonetto</b> ABBA ABBA CDE CDE; scritto a 22 anni (rivista, 1877), in <i>Myricae</i> dal 1892; il Rio Salto è il torrente di San Mauro",
      "il rumore della pioggia sulla grondaia diventa un <b>sogno a occhi aperti</b>: cavalieri erranti al galoppo lungo il fiume, corazze, il loro riflesso nell'acqua; finito il vento restano solo gli «amici pioppi» che frusciano sulla sponda del «mio dolce fiume»",
      "<b>ragione e immaginazione</b> (adulto e fanciullino): «Lo so» (v. 1) contro «Pur» (v. 5); le negazioni delle terzine nominano comunque le fantasie; <b>ipallage</b> «tremando» (v. 10); un ricordo <b>senza ombre</b>, la natura rassicurante",
    ] },
    { t: "box", titolo: "t3 · Arano (apre la sezione L'ultima passeggiata)", righe: [
      "<b>madrigale</b> di due terzine e una quartina di endecasillabi ABA CBC DEDE (1885-1886)",
      "campo con pampini rossicci e nebbia; i contadini arano, uno spinge le vacche, uno semina, uno spiana le <i>porche</i> con la <i>marra</i> (zappa) «paziente» (<b>ipallage</b>); il passero «saputo» spia dal gelso (<i>moro</i>), il pettirosso fa «il suo sottil tintinno come d'oro»",
      "<b>vitalità e malinconia</b> (è l'aratura d'autunno); gli uccelli in primo piano (<b>regressione</b>); finale tutto <b>udito</b>, <b>fonosimbolismo</b> (/s/, /t/), <b>similitudine</b>, <b>onomatopea</b> e <b>sinestesia</b> «sottil tintinno»; termini tecnici + parole comuni",
    ] },
  ], dx: [
    { t: "box", titolo: "t4 · Lavandare (L'ultima passeggiata, 1894)", righe: [
      "<b>madrigale</b> ABA CBC DEDE; un <b>aratro senza buoi</b>, «dimenticato» nel campo mezzo arato; dal canale (<i>gora</i>) lo «sciabordare» e i «tonfi» delle lavandaie e le loro cantilene",
      "il canto (da uno <b>stornello marchigiano</b>): «Il vento soffia e nevica la frasca, / e tu non torni ancora al tuo paese! / quando partisti, come son rimasta! / come l'aratro in mezzo alla maggese» (<i>maggese</i> = campo lasciato a riposo)",
      "l'<b>oggetto</b> (l'aratro) diventa simbolo di <b>solitudine e abbandono</b>: \"<b>poetica degli oggetti</b>\" (Carla Chiummo); metafora «nevica la frasca», <b>chiasmo</b> v. 7, rima interna «sciabordare : lavandare», onomatopee",
      "critica: Chiummo, contro la «rivoluzione inconsapevole» di Debenedetti, segue Contini (Pascoli «rivoluzionario nella tradizione»): Pascoli sapeva di scrivere per i «poeti futuri»; l'inanimato che si anima (<i>Già dalla mattina</i>) è una tecnica espressionista",
    ] },
    { t: "box", titolo: "t11 · In alto (Le gioie del poeta)", righe: [
      "<b>ballata piccola</b> A BCBCCA (per nozze, 1889); i <b>rondoni</b> (non rondini: vivono in volo; si credeva non potessero posarsi) girano nel cielo dorato; il poeta vorrebbe la loro forza per amare la «negra terra infida» toccandola appena; invece il cielo lo deride mentre va «grondon grondoni» (curvo, lento)",
      "<b>cielo</b> = arte, poesia, libertà; <b>terra</b> = fatiche e dolori quotidiani; paronomasia «dorato rotano rondoni»; <b>rima inclusiva</b> rondoni : grondoni (toscano)",
    ] },
    { t: "box", titolo: "t12 · Ultimo canto (Palestra di prima prova)", righe: [
      "<b>madrigale</b> (1892): un campo di pannocchie, il «solicello», il vento fra i <i>cartocci</i>, i passeri, un cielo color viola; una <b>sfogliatrice</b> canta: «Amor comincia con canti e con suoni / e poi finisce con lacrime al cuore» (canto popolare marchigiano)",
    ] },
  ] },

  { t: "sez", testo: "3.12 · I Canti di Castelvecchio (1903)" },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Caratteri", righe: [
      "prima edizione <b>1903</b>, sesta postuma <b>1912</b>: una <b>settantina</b> di poesie",
      "titolo: <b>Castelvecchio di Barga</b> (Garfagnana, Lucca), dove vive con Maria per ricreare il nido; richiamo ai <b>Canti di Leopardi</b> (vago e indefinito, sofferenza del mondo, <b>piacere come fine del dolore</b>: <i>La mia sera</i>)",
      "come <i>Myricae</i>: stessa epigrafe virgiliana («arbusta iuvant humilesque myricae»), dedica a un genitore (qui la <b>madre</b>; Myricae al <b>padre</b>), paesaggio (Toscana invece di Romagna), i morti, la morte",
      "ordine <b>tematico</b>, per <b>stagioni</b> («prime emozioni, affetti d'inverno, poi d'estate, d'autunno, poi ancora un po' d'inverno mistico, poi un po' di primavera triste»): nella natura vita e morte si alternano, nell'uomo la morte è irreparabile",
    ] },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Novità rispetto a Myricae", righe: [
      "testi <b>più lunghi</b> e articolati; <b>novenari e senari</b>, ritmi spezzati, punteggiatura fitta, enjambement",
      "<b>simbolismo più forte</b>: dichiarato (<i>La cavalla storna</i>: dialogo impossibile fra la madre e la cavalla che tirava il calesse del padre) o misterioso (<i>Il gelsomino notturno</i>: l'<b>eros</b> desiderato e mai vissuto)",
      "più <b>plurilinguismo</b>: termini tecnici e <b>garfagnini</b>; dalla seconda edizione un <b>glossario</b> delle parole dialettali",
    ] },
  ] },

  // ------------------------------------------------------------------ IL GELSOMINO NOTTURNO
  { t: "sez", testo: "3.13 · Il gelsomino notturno (Canti di Castelvecchio, t13)" },
  { t: "p", testo: "<b>Notizie.</b> Scritta come <b>omaggio nuziale</b> (epitalamio) per l'amico <b>Gabriele Briganti</b>, in un opuscolo, due anni prima dei <i>Canti di Castelvecchio</i> (1903). Dalla sera all'alba: il gelsomino notturno apre la corolla la sera e la chiude al mattino; tra la natura, una casa con un lume. <b>Metro</b>: <b>quartine di novenari</b>, rime alternate <b>abab</b>. (Fatta in classe: pagina del libro negli appunti del 10/11.)" },
  poesia([
    [1, ["E s'aprono i fiori notturni,", "nell'ora che penso a' miei cari.", "Sono apparse in mezzo ai viburni", "le farfalle crepuscolari."],
      "E i fiori notturni s'aprono nell'ora che penso ai miei cari. Le farfalle crepuscolari sono apparse in mezzo ai viburni.",
      "E i fiori notturni si aprono al tramonto, nell'ora in cui penso ai miei cari. In mezzo ai cespugli di viburno sono comparse le falene."],
    [5, ["Da un pezzo si tacquero i gridi:", "là sola una casa bisbiglia.", "Sotto l'ali dormono i nidi,", "come gli occhi sotto le ciglia."],
      "I gridi si tacquero da un pezzo: là una casa sola bisbiglia. I nidi dormono sotto l'ali, come gli occhi sotto le ciglia.",
      "Da tempo gli uccelli hanno smesso di cantare; solo da una casa, laggiù, arriva un bisbiglio. Gli uccellini dormono nei nidi sotto le ali delle madri, come gli occhi sotto le palpebre."],
    [9, ["Dai calici aperti si esala", "l'odore di fragole rosse.", "Splende un lume là nella sala.", "Nasce l'erba sopra le fosse."],
      "L'odore di fragole rosse si esala dai calici aperti. Un lume splende là nella sala. L'erba nasce sopra le fosse.",
      "Dai fiori aperti si diffonde un profumo di fragole rosse. Nella sala della casa brilla una lampada. Sopra le fosse cresce l'erba."],
    [13, ["Un'ape tardiva sussurra", "trovando già prese le celle.", "La Chioccetta per l'aia azzurra", "va col suo pigolio di stelle."],
      "Un'ape tardiva sussurra trovando le celle già prese. La Chioccetta va per l'aia azzurra col suo pigolio di stelle.",
      "Un'ape rimasta fuori ronza perché trova le cellette dell'alveare già occupate. La costellazione delle Pleiadi attraversa il cielo azzurro come una chioccia con i pulcini, con le stelle che brillano come pigolano."],
    [17, ["Per tutta la notte s'esala", "l'odore che passa col vento.", "Passa il lume su per la scala;", "brilla al primo piano: s'è spento..."],
      "Per tutta la notte s'esala l'odore che passa col vento. Il lume passa su per la scala; brilla al primo piano: s'è spento...",
      "Per tutta la notte si diffonde il profumo portato dal vento. La lampada sale le scale, brilla al primo piano, poi si spegne..."],
    [21, ["È l'alba: si chiudono i petali", "un poco gualciti; si cova,", "dentro l'urna molle e segreta,", "non so che felicità nuova."],
      "È l'alba: i petali, un poco gualciti, si chiudono; dentro l'urna molle e segreta si cova non so che felicità nuova.",
      "È l'alba: i petali, un po' sgualciti, si richiudono; dentro l'ovario morbido e nascosto del fiore si sta formando una felicità nuova, che non so dire."],
  ]),
  { t: "box", titolo: "Note del libro", righe: [
    "<b>fiori notturni</b>: Pascoli in una nota: Gabriele Briganti, sentendo l'odore del gelsomino notturno, penserà a lui; in quelle ore «sbocciò un fiorellino», cioè gli nacque il figlio <b>Dante Gabriele Giovanni</b> · <b>nell'ora</b>: al tramonto; <b>che</b>: in cui · <b>viburni</b>: arbusti dai fiori bianchi",
    "<b>i gridi</b>: i versi degli uccelli · <b>i nidi</b>: gli uccellini nei nidi (<b>metonimia</b>) · <b>Dai calici</b>: dei fiori notturni · <b>là</b>: nella casa · <b>tardiva</b>: ritardataria · <b>prese</b>: occupate; <b>celle</b>: cellette dell'alveare",
    "<b>la Chioccetta</b>: la costellazione delle <b>Pleiadi</b> · <b>pigolio di stelle</b>: la luce pulsante delle stelle lontane · <b>s'esala</b>: si diffonde · <b>Passa ... scala</b>: da fuori si vede il lume salire fino al primo piano · <b>gualciti</b>: stropicciati · <b>urna</b>: la parte del fiore dove avviene la fecondazione",
  ] },
  { t: "box", tipo: "memo", titolo: "Commento", righe: [
    "<b>la lettura simbolica</b>: è un <b>epitalamio</b>: allude alla <b>prima notte di nozze</b> degli sposi, quando fu concepito il primogenito. Il poeta sta <b>fuori</b>: sente i bisbigli, vede il lume salire in camera e spegnersi; il resto è taciuto (<b>reticenza</b> v. 20). All'alba l'«<b>urna</b> molle e segreta» è il fiore e insieme l'<b>utero</b> dove è cominciata una vita",
    "<b>sensualità</b>: i fiori che si aprono, il profumo che seduce tutta la notte, l'«odore di fragole <b>rosse</b>» (<b>sinestesia</b>), la luce, i mormorii. Ma anche <b>dissonanze</b>: i petali all'alba sono «gualciti»: la notte d'amore è anche una violazione (la perdita della verginità)",
    "<b>dentro / fuori</b>: l'io lirico sta fuori e <b>contempla</b>, non agisce; gli avverbi «là» segnano la distanza: è <b>escluso</b> dall'eros e dalla paternità; come l'<b>ape tardiva</b> è arrivato tardi all'amore; «non so che felicità»: attrazione e timore insieme (Coggle: eros visto da fuori)",
    "<b>morte o vita?</b>: «penso a' miei cari» = i <b>familiari morti</b> (o gli amici sposi?); «Nasce l'erba sopra le <b>fosse</b>» = le tombe (o, per <b>Mengaldo</b>, in romagnolo i <b>fossati</b>, e allora annuncia la nascita). La parola «<b>urna</b>» tiene insieme le due cose: urna delle ceneri e luogo della generazione (<b>polisemia</b>)",
    "<b>Gioanola</b> (critica psicoanalitica): poesia «al posto dell'amore», che ne dice l'assenza e la nostalgia; il lume acceso e spento = voglia di vedere e senso di colpa; il «là» ripetuto allontana ma concentra lo sguardo. Una redazione precedente finiva con «nella notte dolce e segreta»",
    "<b>sintassi e figure</b>: comincia con «<b>E</b>» (un discorso già iniziato, segreto); frasi brevi, <b>paratattiche</b>, a coppie di versi separate dal punto e legate dalla rima; nessun connettivo; <b>similitudine</b> «come gli occhi sotto le ciglia»; <b>metonimia</b> «i nidi»; <b>metafora</b> «aia azzurra» (il cielo come un'aia); <b>sinestesie</b> «odore di fragole rosse», «<b>pigolio di stelle</b>» (vista + udito: le stelle come pulcini); <b>personificazione</b> «una casa bisbiglia»; <b>reticenza</b>",
    "<b>sensi</b>: <b>vista</b> (fiori, farfalle, stelle, lume), <b>udito</b> (silenzio, bisbigli, ronzio), <b>olfatto</b> (profumo)",
    "<b>confronti</b>: <i>La mia sera</i> (la sera, i nidi), <i>X agosto</i> (il nido); Baudelaire, <i>Corrispondenze</i> (i profumi); D'Annunzio, <i>La pioggia nel pineto</i> (la natura e l'eros, ma vissuto dall'io)",
  ] },

  // ------------------------------------------------------------------ LA MIA SERA
  { t: "sez", testo: "3.14 · La mia sera (Canti di Castelvecchio, t14)" },
  { t: "p", testo: "<b>Notizie.</b> Composta nel <b>1903</b>. Dopo una giornata di lampi e tuoni arriva un tramonto sereno: forse anche per il poeta, dopo una vita di dolore, è possibile un po' di quiete. <b>Metro</b>: <b>cinque strofe</b> di <b>sette novenari e un senario</b>, rime <b>ababcdcd</b>. (Fatta in classe: pagina del libro negli appunti dell'11/11.)" },
  poesia([
    [1, ["Il giorno fu pieno di lampi;", "ma ora verranno le stelle,", "le tacite stelle. Nei campi", "c'è un breve gre gre di ranelle.", "Le tremule foglie dei pioppi", "trascorre una gioia leggiera.", "Nel giorno, che lampi! che scoppi!", "Che pace, la sera!"],
      "Il giorno fu pieno di lampi; ma ora verranno le stelle, le tacite stelle. Nei campi c'è un breve gre gre di ranelle. Una gioia leggiera trascorre le tremule foglie dei pioppi. Nel giorno, che lampi! che scoppi! Che pace, la sera!",
      "Il giorno è stato pieno di lampi, ma ora arriveranno le stelle, silenziose. Nei campi si sente il breve gracidare delle ranocchie. Una gioia leggera attraversa le foglie tremanti dei pioppi. Di giorno quanti lampi e tuoni! E che pace, la sera!"],
    [9, ["Si devono aprire le stelle", "nel cielo sì tenero e vivo.", "Là, presso le allegre ranelle,", "singhiozza monotono un rivo.", "Di tutto quel cupo tumulto,", "di tutta quell'aspra bufera,", "non resta che un dolce singulto", "nell'umida sera."],
      "Le stelle si devono aprire nel cielo sì tenero e vivo. Là, presso le allegre ranelle, un rivo singhiozza monotono. Di tutto quel cupo tumulto, di tutta quell'aspra bufera, non resta che un dolce singulto nell'umida sera.",
      "Le stelle stanno per accendersi nel cielo così dolce e luminoso. Laggiù, vicino alle rane allegre, un ruscello gorgoglia sempre uguale, come un singhiozzo. Di tutto quel fragore cupo e di quella tempesta violenta resta solo un dolce singhiozzo nella sera umida."],
    [17, ["È, quella infinita tempesta,", "finita in un rivo canoro.", "Dei fulmini fragili restano", "cirri di porpora e d'oro.", "O stanco dolore, riposa!", "La nube nel giorno più nera", "fu quella che vedo più rosa", "nell'ultima sera."],
      "Quella tempesta infinita è finita in un rivo canoro. Dei fulmini fragili restano cirri di porpora e d'oro. O dolore stanco, riposa! La nube più nera nel giorno fu quella che vedo più rosa nell'ultima sera.",
      "Quella tempesta che sembrava non finire mai è finita in un ruscello che canta. Dei fulmini sottili restano nuvole allungate rosse e dorate. O dolore stanco, riposati! La nube più nera del giorno è quella che ora, alla fine della sera, vedo più rosa."],
    [25, ["Che voli di rondini intorno!", "che gridi nell'aria serena!", "La fame del povero giorno", "prolunga la garrula cena.", "La parte, sì piccola, i nidi", "nel giorno non l'ebbero intera.", "Né io... e che voli, che gridi,", "mia limpida sera!"],
      "Che voli di rondini intorno! che gridi nell'aria serena! La fame del povero giorno prolunga la garrula cena. I nidi nel giorno non ebbero intera la parte, sì piccola. Né io... e che voli, che gridi, mia limpida sera!",
      "Quanti voli di rondini intorno, quante grida nell'aria serena! La fame patita nel giorno di temporale fa durare di più la cena chiassosa. I piccoli nei nidi, durante il giorno, non hanno avuto nemmeno la loro piccola porzione di cibo. Neanche io (ho avuto ciò che mi spettava)... e che voli, che grida, mia sera limpida!"],
    [33, ["Don... Don... E mi dicono, Dormi!", "mi cantano, Dormi! sussurrano,", "Dormi! bisbigliano, Dormi!", "là, voci di tenebra azzurra...", "Mi sembrano canti di culla,", "che fanno ch'io torni com'era...", "sentivo mia madre... poi nulla...", "sul far della sera."],
      "Don... Don... E là voci di tenebra azzurra mi dicono, Dormi! mi cantano, Dormi! sussurrano, Dormi! bisbigliano, Dormi! Mi sembrano canti di culla che fanno ch'io torni com'ero... sentivo mia madre... poi nulla... sul far della sera.",
      "Don... Don... Le campane, voci che vengono dal cielo buio e azzurro, mi dicono «Dormi!», me lo cantano, lo sussurrano, lo bisbigliano. Mi sembrano ninne nanne che mi fanno tornare bambino com'ero... sentivo mia madre... poi più nulla (mi addormentavo)... al calare della sera."],
  ]),
  { t: "box", titolo: "Note del libro", righe: [
    "<b>ranelle</b>: piccole rane · <b>Le ... leggiera</b>: un vento leggero attraversa le foglie dei pioppi e le fa tremare; <b>una gioia leggiera</b> è il soggetto di <i>trascorre</i> · <b>sì</b>: così · <b>tenero e vivo</b>: sereno e luminoso · <b>tumulto</b>: il fragore del temporale",
    "<b>un dolce singulto</b>: il gorgoglio del ruscello, che sembra un singhiozzo · <b>rivo canoro</b>: ruscello melodioso · <b>fragili</b>: sottili, che svaniscono subito · <b>cirri ... oro</b>: nubi allungate, rosse e dorate per il tramonto · <b>nell'ultima sera</b>: alla fine della giornata, quando la sera cede alla notte",
    "<b>gridi</b>: i versi degli uccelli · <b>La fame ... cena</b>: la fame non saziata di giorno fa durare di più il pasto allegro e chiassoso (<i>garrula</i>) della sera · <b>La parte</b>: la porzione di cibo; <b>i nidi</b>: i piccoli nei nidi (metonimia) · <b>Né io...</b>: neanche a me è toccato ciò che mi spettava",
    "<b>voci ... azzurra</b>: voci che sembrano venire dal cielo buio ma sereno · <b>canti di culla</b>: ninne nanne · <b>poi nulla</b>: il momento in cui ci si addormenta",
  ] },
  { t: "box", tipo: "memo", titolo: "Commento", righe: [
    "<b>strofa per strofa</b>: 1) il giorno di lampi e scoppi, ora la pace: stelle, rane, pioppi; 2) le stelle stanno per aprirsi; del temporale resta solo il «dolce singulto» del ruscello; 3) la tempesta «infinita» è «finita»; il poeta dice al dolore di riposare; la nube più nera è ora la più rosa; 4) le rondini e i piccoli che di giorno non hanno avuto cibo: «Né io...»; 5) le campane dicono «Dormi!»: ninne nanne, la voce della madre, il sonno",
    "<b>doppio piano</b> (il titolo: <b>La «mia» sera</b>): Pascoli ha 47 anni e fa un bilancio: il <b>giorno</b> tempestoso = infanzia e giovinezza piene di lutti; la <b>sera</b> = un po' di pace nell'età adulta. Il dolore non sparisce ma si attenua («O stanco dolore, riposa!»); resta il rimpianto dell'infanzia negata («Né io...»), ma c'è fiducia di non soffrire per sempre (Coggle: <b>la quiete dopo il temporale</b>, come Leopardi; le campane riportano all'<b>infanzia</b> e alla <b>madre</b>)",
    "<b>il piacere come fine del dolore</b>: idea leopardiana (<i>La quiete dopo la tempesta</i>), citata dal libro per i <i>Canti di Castelvecchio</i>",
    "<b>fonosimbolismo</b>: «Don... Don...» delle campane si fonde con «Dormi!»: messaggi dal cielo che invitano al riposo; per un attimo torna «com'era», un bambino che si addormenta sentendo la madre",
    "<b>antitesi</b> giorno/sera: «scoppi - pace», «cupo tumulto - dolce singulto», «fulmini - cirri», «più nera - più rosa», soprattutto «<b>infinita - finita</b>» (<b>paronomasia</b>)",
    "<b>altre figure</b>: <b>onomatopee</b> «gre gre», «Don... Don...»; <b>allitterazione</b> delle liquide /l/ /r/ (stelle, allegre ranelle, prolunga la garrula cena, culla, nulla): dolcezza; <b>undici esclamazioni</b> (stupore per la violenza e gioia per la pace); <b>reticenze</b> (v. 31: le ferite; vv. 38-39: le dolcezze ritrovate); <b>anticlimax</b> vv. 33-35 «dicono → cantano → sussurrano → bisbigliano» (la voce scende fino al sonno); <b>sinestesia e ossimoro</b> «voci di tenebra azzurra» (udito + vista; nero e azzurro insieme: inquietudine e pace); <b>metonimia</b> «i nidi»; <b>personificazioni</b> (il rivo singhiozza, il dolore stanco)",
    "<b>sensi</b>: <b>udito</b> (rane, ruscello, rondini, campane) e <b>vista</b> (lampi, stelle, nubi rosa); tatto («umida sera»)",
    "<b>confronti</b>: Leopardi, <i>La quiete dopo la tempesta</i> e <i>Il sabato del villaggio</i>; Pascoli, <i>Il tuono</i> (il canto della madre e la culla dopo il tuono), <i>X agosto</i> e il <i>Gelsomino</i> (i nidi)",
  ] },
  { t: "box", tipo: "memo", titolo: "Illuminare le figure: onomatopea e sinestesia (dal libro)", righe: [
    "<b>onomatopea</b>: parola che imita un suono; pura («chiù», «fru fru», come <i>bong</i> o <i>crash</i> nei fumetti) o normalizzata («tintinnio» da \"tin-tin\"). Nell'<i>Assiuolo</i> il «chiù» chiude ogni strofa e, con la /u/ cupa, si lega alla morte (arte: Roy Lichtenstein, <i>Pop!</i>)",
    "<b>sinestesia</b>: accostare parole di sensi diversi («fredde luci», Montale); tipica del simbolismo. Esempio: «voci di tenebra azzurra» (udito + vista) nella <i>Mia sera</i> (arte: Munch, <i>L'urlo</i>: il suono reso visibile)",
  ] },
  { t: "box", titolo: "Contini: il linguaggio pre-grammaticale e post-grammaticale", righe: [
    "<b>pre-grammaticale</b>: le onomatopee e i suoni («videvitt», «scilp», «trr trr terit tirit» di passeri e rondini in <i>Dialogo</i>), prima della grammatica",
    "<b>post-grammaticale</b>: le \"lingue speciali\" (tecnicismi, gerghi, nomi propri) che allargano l'italiano oltre la norma",
    "chi usa una lingua normale crede in un mondo certo e ordinato; le eccezioni di Pascoli mostrano che il rapporto fra <b>io e mondo è in crisi</b>",
  ] },

  { t: "sez", testo: "3.15 · Poemetti, Italy, Poemi conviviali, La grande Proletaria" },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "I Poemetti (1897; Primi poemetti 1904, Nuovi poemetti 1909)", righe: [
      "<b>narrazione</b>: racconti in versi in <b>terzine dantesche</b> di endecasillabi a rima incatenata",
      "temi: natura, mistero del mondo, figura femminile, sensualità, <b>ritorno dei migranti</b>",
      "<i>Primi poemetti</i> dedicati a <b>Maria</b>; <i>Nuovi poemetti</i> agli <b>studenti</b> (Matera, Massa, Livorno, Messina, Pisa, Bologna); epigrafe virgiliana «paulo maiora» (cose un po' più importanti)",
      "più lunghezza, simbolo, sperimentalismo linguistico; Romagna dell'infanzia + Castelvecchio; ideologia: cose semplici, <b>pace sociale</b>, accontentarsi, aiutare chi ha bisogno (solidarietà utopistica)",
      "figure femminili: <b>Rosa</b> (una Nausicaa domestica, <i>La sementa</i>, <i>L'accestire</i>), <b>Rachele</b> che tocca un fiore proibito (<i>Digitale purpurea</i>), <b>Molly</b> (<i>Italy</i>)",
    ] },
    { t: "box", titolo: "t15 · Italy (Primi poemetti)", righe: [
      "poemetto di <b>450 versi</b> in due canti, terzine incatenate; epigrafe «Sacro all'Italia raminga»",
      "una sera di febbraio tornano a <b>Caprona</b> (vicino a Castelvecchio) i migranti <b>Beppe</b> e <b>Ghita</b> con la figlia <b>Maria \"Molly\"</b>, 8 anni, nata in America e malata ai polmoni: sperano che l'Italia la guarisca. La casa dei nonni è poverissima, Molly la odia, parla inglese; poi si affeziona alla <b>nonna</b>, che però muore (contagiata e consumata dal dolore). Alla partenza Molly promette di tornare <b>in italiano</b>: «Sì» invece di «Yes»",
      "punti di vista: i migranti (delusione per la patria «senza pane», entusiasmo per l'America, nostalgia, umiliazioni: «Dago!»), i vecchi che restano (amarezza del distacco)",
      "<b>novità</b>: il tema dell'<b>emigrazione</b>; una <b>lingua ibrida</b>: italiano, inglese («what means...»), inglese italianizzato («fleva», «stima»), toscano («nieva»: Molly lo capisce come <i>never</i> e piange), dialoghi quotidiani, discorso indiretto libero; la nonna impara solo la parola «die», morire",
      "confronto: Melania G. Mazzucco, <i>Vita</i> (2003)",
    ] },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "I Poemi conviviali (1904-1905)", righe: [
      "<b>venti</b> componimenti lunghi e narrativi; titolo dai <i>carmina convivialia</i> (canti dei banchetti romani) e dalla rivista <b>\"Il Convito\"</b> di Adolfo De Bosis",
      "epigrafe virgiliana <b>completa</b>, con il <i>non omnes</i>: tono più alto. Miti dalla Grecia arcaica a Roma imperiale e al Medioevo cristiano (<i>Solon</i>, <i>Il sonno di Odisseo</i>, <i>L'ultimo viaggio</i>, <i>Alexandros</i>, <i>Gog e Magog</i>, <i>La buona novella</i>)",
      "per lo più <b>endecasillabi sciolti</b>; <b>\"arte allusiva\"</b> come gli alessandrini (citazioni intrecciate); sotto l'erudizione una visione tristissima, quasi <b>nichilista</b>: i miti non possono rivivere e non danno certezze",
      "<b>Renato Serra</b>: il libro più antico è il più <b>moderno</b>, perché esprime la perdita di senso della modernità",
    ] },
    { t: "box", titolo: "t17 · Calypso (da L'ultimo viaggio)", righe: [
      "Odisseo vecchio riparte, ma il mondo è senza magia (niente Ciclope, Circe introvabile, Sirene mute come scogli): la nave si schianta; il mare porta il <b>cadavere</b> sull'isola di <b>Calypso</b>, che lo copre con i capelli e grida: «Non esser mai! non esser mai! più nulla, / ma meno morte, che non esser più!»",
      "morte <b>senza epos</b>, senza gloria; meglio non nascere che perdere la vita; Calypso = \"colei che nasconde\" (greco <i>kalýpto</i>); linguaggio omerico",
      "Pascoli unisce l'Ulisse di <b>Omero</b>, di <b>Dante</b> (<i>Inferno</i> XXVI, «virtute e canoscenza») e di <b>Tennyson</b> (<i>Ulysses</i>), ma il suo viaggio non porta a <b>nessuna conoscenza</b>: simbolo della crisi dell'uomo moderno",
      "confronto (Oltre nel tempo): <b>Antonio Tabucchi</b>, <i>I volatili del Beato Angelico</i>",
    ] },
    { t: "box", tipo: "memo", titolo: "t16 · La grande Proletaria si è mossa (Barga, novembre 1911)", righe: [
      "discorso a favore della <b>guerra di Libia</b>",
      "l'Italia è una madre <b>«Proletaria»</b>: ricca solo di figli, costretta a mandarli a fare i lavori più duri e umili nel mondo (scavare, forare monti, pulire scarpe)",
      "all'estero sono pagati poco, disprezzati («Carcamanos! Gringos! Cincali! Degos!»), derisi per analfabetismo, mafia (la «mano nera») e la sconfitta di <b>Adua</b> (1896)",
      "la Libia, \"deserto per l'inerzia\" dei nomadi, diventerà fertile: lì saranno «agricoltori sul suo» sotto il tricolore (i diritti degli arabi non sono considerati)",
      "la guerra è <b>dovere</b> (\"incivilire\") e <b>diritto</b>, un «materno ufficio»; rievoca coloni dorici e <b>legioni romane</b>; l'<b>esercito</b> unisce tutta Italia e supera la <b>lotta di classe</b>",
      "il socialismo umanitario giovanile si rovescia in <b>nazionalismo</b>: Pascoli <b>poeta-vate</b>",
    ] },
  ] },

  { t: "box", tipo: "memo", titolo: "Visione d'insieme: Pascoli (1855-1912)", righe: [
    "<b>la figura</b>: vita segnata dai lutti e dall'assassinio del padre; il <b>nido</b> con le sorelle; formazione classica e moderna; docente, riviste, conferenze, editoria scolastica; giovane <b>socialista</b>, da adulto <b>nazionalista</b>; inquietudini e contraddizioni che nutrono la poesia",
    "<b>Il fanciullino</b> (1897): poesia non razionale, fanciullino in tutti ma pochi lo fanno parlare; stupore, punti di vista nuovi, linguaggio semplice; contro l'accademismo; poesia pura ma utile",
    "<b>Myricae</b> (1891, nove edizioni): tamerici = cose umili; simbolismo; natura serena o inquietante; padre/bambino; fonosimbolismo, paratassi, frasi nominali, lessico misto e tecnico, metri desueti; ripetizione/sperimentalismo, determinato/indeterminato, liricità/narrazione",
    "<b>Canti di Castelvecchio</b> (1903): il nido con Maria; testi più ampi, più simbolismo, eros inappagato, plurilinguismo · <b>Poemetti</b> (1897): racconti in terzine · <b>Poemi conviviali</b> (1904-05): miti classici, perdita di senso · <b>La grande Proletaria</b> (1911): colonialismo e nazionalismo",
    "<b>i luoghi</b>: San Mauro (nascita), Urbino e Firenze (scuola), Bologna (università, cattedra 1895 e 1905), Matera, Massa, Livorno (licei 1882-1895), Castelvecchio di Barga (dal 1895, dove muore), Messina (1897-1903), Pisa",
  ] },
  { t: "p", testo: "<i>Fonti: libro pp. 316-405 e proposte di analisi pp. 481-483; appunti 27/10, 3/11, 4/11, 6/11, 10/11, 11/11; mappa Coggle \"Giovanni Pascoli\".</i>" },
];
