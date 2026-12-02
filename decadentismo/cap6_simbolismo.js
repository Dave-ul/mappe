// Capitolo 6 del libro "Una grande esperienza di sé" vol. 5 (Sanoma), pp. 249-290:
// una nuova idea di poesia in Francia, Baudelaire e il Simbolismo. Parole proprie, informazioni del libro.
// Appunti Saber: 26-10-27 (2) Baudelaire, L'albatro; 26-11-04 Simbolismo.

const facile = (...righe) => ({ t: "box", tipo: "facile", titolo: "Detto semplice", righe });

module.exports = [
  { t: "sez", testo: "Parte 1 · Le radici francesi: Baudelaire e il Simbolismo (cap. 6)" },
  { t: "p", testo: "Il Decadentismo italiano (Pascoli, D'Annunzio) nasce da una rivoluzione cominciata in <b>Francia</b> a metà Ottocento. Per capire Pascoli e D'Annunzio bisogna partire da qui: prima i <b>parnassiani</b>, poi <b>Baudelaire</b>, poi i poeti <b>simbolisti</b> e \"maledetti\" (Verlaine, Rimbaud, Mallarmé)." },

  { t: "sez", testo: "1.1 · Dal Romanticismo ai parnassiani: «l'arte per l'arte»" },
  facile("I romantici scrivevano col cuore in mano, a volte esagerando con i sentimenti. I parnassiani reagiscono come un orafo: niente sfoghi, solo forma perfetta, lucidata verso per verso."),
  { t: "due", sx: [
    { t: "p", testo: "<b>Lamartine</b> (1790-1869), poeta romantico, si vantava di aver «fatto scendere la poesia dal Parnaso» (il monte delle Muse), cioè di averla liberata dalle regole del <b>Classicismo</b> per dare spazio all'espressione soggettiva." },
    { t: "p", testo: "Verso metà Ottocento in Francia arriva la <b>reazione</b> contro i romantici, accusati di: troppo <b>sentimentalismo</b> (Lamartine, Alfred de Musset), <b>retorica</b> sovrabbondante (Victor Hugo), forma trascurata." },
  ], dx: [
    { t: "p", testo: "Tra il <b>1850 e il 1885</b> nasce il movimento dei <b>parnassiani</b>: tornano ai classici, curano lo stile, rispettano la metrica. La raccolta <i>Il Parnaso contemporaneo</i> (<b>1866</b>) riunisce una trentina di autori legati dal culto della forma limpida e perfetta." },
    { t: "box", tipo: "memo", titolo: "Théophile Gautier (1811-1872)", righe: [
      "precursore e ispiratore dei parnassiani; già dagli anni Trenta versi raffinati",
      "niente abbandono sentimentale, niente impegno ideologico",
      "<b>«l'arte per l'arte»</b>: l'arte non ha scopi morali o civili, basta a se stessa",
      "temi convenzionali (storia antica, mitologia, paesaggio) cantati con fredda perfezione",
    ] },
  ] },

  { t: "sez", testo: "1.2 · La rivoluzione di Baudelaire: la poetica" },
  facile("Baudelaire prende da Gautier la cura maniacale della forma, ma butta via la freddezza: per lui il poeta è un decifratore che sente i legami segreti fra le cose, come uno che capisce una lingua che gli altri non sentono."),
  { t: "due", sx: [
    { t: "p", testo: "<i>I fiori del male</i> (<b>1857</b>) di <b>Charles Baudelaire</b> (1821-1867) sono dedicati proprio a Gautier, chiamato nella dedica «poeta impeccabile», «mago forbito delle lettere francesi», «maestro» e «amico»; Baudelaire gli offre «questi fiori malsani»." },
    { t: "p", testo: "<b>Cosa prende da Gautier:</b> la cura formale, il lavoro minuzioso su ogni verso.<br><b>Dove se ne stacca:</b> nei contenuti e nell'idea stessa di poesia. L'io del poeta torna al centro, ma non per sfogare i sentimenti come i romantici: serve a <b>dilatare la sensibilità</b>, il potere conoscitivo dei <b>sensi</b>." },
    { t: "p", testo: "Il poeta, con <b>immaginazione e intuizione</b>, coglie i <b>legami misteriosi</b> fra gli elementi della natura (<i>Corrispondenze</i>). Non cerca una conoscenza razionale e oggettiva, ma <b>l'anima segreta delle cose</b>. Per Baudelaire l'universo visibile è come un «pascolo» che l'immaginazione deve digerire e trasformare." },
  ], dx: [
    { t: "p", testo: "Le cose nascondono un <b>mistero</b> che solo il poeta può sfiorare: lo rappresenta con <b>simboli, analogie, sinestesie</b>, accostamenti inattesi, ma sempre in una forma \"classica\" e perfetta." },
    { t: "p", testo: "Non ha fiducia nel <b>progresso</b>: rappresenta anche gli aspetti più oscuri e scabrosi della realtà. Il poeta è un <b>esiliato</b>, un <b>angelo decaduto</b>, un uccello maestoso che a terra inciampa nelle sue ali (<i>L'albatro</i>)." },
    { t: "p", testo: "Per il critico <b>Giovanni Macchia</b> (1912-2001) la poesia di Baudelaire è un oggetto prezioso, lavorato come un gioiello ma «nutrito dall'ombra»: non è improvvisazione ma <b>fatica</b> e leggi formali. Baudelaire stesso, nei <i>Consigli ai giovani scrittori</i> (1846): «L'ispirazione è decisamente la sorella del lavoro quotidiano»." },
  ] },

  { t: "sez", testo: "1.3 · Verlaine: la poesia come musica" },
  { t: "p", testo: "Negli anni <b>Settanta</b> alcuni poeti prendono Baudelaire come modello e vanno oltre. Per <b>Paul Verlaine</b> (1844-1896) la poesia è soprattutto <b>musicalità</b>: precisione, realismo e oggettività devono sciogliersi nella <b>nuance</b>, la \"sfumatura\"." },
  { t: "box", tipo: "memo", titolo: "Arte poetica (t1, scritta tra il 1871 e il 1874): i punti", righe: [
    "1. <b>«Musica, prima d'ogni altra cosa»</b>: la poesia deve diventare musica, l'arte più libera, che parla all'anima senza legami logici; per questo consiglia il verso <b>imparisillabo</b>, più vago e leggero",
    "2. <b>la Sfumatura, non il Colore</b>: parole vaghe e indefinite invece di quelle oggettive; non è dilettantismo: la «canzone grigia» unisce <b>il Preciso</b> (tecnica accurata) e <b>l'Indeciso</b> (gusto per l'indeterminato)",
    "3. <b>no agli eccessi</b>: niente comicità («il Riso impuro», la «Frecciata assassina»), niente retorica: «Prendi l'eloquenza e torcile il collo!»; evitare l'«aglio di bassa cucina», cioè ciò che fa ridere o commuovere facilmente",
    "4. <b>polemica contro la rima</b> («Oh, chi dirà i torti della Rima?»), un «gioiello da un soldo» che suona falso: meglio l'<b>assonanza</b>, musicale ma meno costrittiva",
    "5. <b>leggerezza</b>: il verso deve essere «la cosa che vola via», «la buona avventura» nel vento del mattino che sa di menta e di timo; ciò che è pesante non è poesia ma «letteratura» (costruzione artificiale senz'anima): «E tutto il resto è letteratura»",
  ] },
  facile("Verlaine vuole che una poesia si ascolti come una canzone: conta il suono, non che il significato sia nitido. Meglio un'immagine sfumata, come «begli occhi dietro dei veli», che una descrizione precisa."),

  { t: "sez", testo: "1.4 · Rimbaud, il poeta \"veggente\"" },
  { t: "due", sx: [
    { t: "p", testo: "Baudelaire aveva detto che la poesia deve esplorare l'ignoto (nel <i>Viaggio</i>: «discendere l'Ignoto / per trovarvi nel fondo, alfine, il nuovo!»). <b>Arthur Rimbaud</b> (1854-1891) porta l'idea all'estremo: scrive quasi tutto tra i <b>17 e i 20 anni</b> ed è il modello dell'artista <b>ribelle e maledetto</b>, dalla vita breve e sregolata." },
    { t: "p", testo: "<i>Il battello ebbro</i> (<b>1871</b>): un battello parla in prima persona e scende la corrente in un viaggio folle che ha come scopo la <b>conoscenza</b>." },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Lettera del veggente (maggio 1871, all'amico Paul Demeny)", righe: [
      "il poeta si fa <b>veggente</b> (<i>voyant</i>) con un lungo, immenso e ragionato <b>«disordine di tutti i sensi»</b> (<i>dérèglement</i>, \"deragliamento\")",
      "prova ogni sensazione, ogni amore, sofferenza e pazzia, e ne tiene la <b>quintessenza</b>",
      "è una tortura: diventa «il grande infermo, il grande criminale, il grande maledetto» ma anche <b>«il sommo Sapiente»</b> e arriva all'<b>ignoto</b>",
      "è un nuovo Prometeo, <b>«ladro di fuoco»</b> al servizio degli uomini: deve far sentire, palpare, ascoltare ciò che ha visto",
      "il problema è <b>«trovare una lingua»</b>: una lingua dell'anima per l'anima che unisce profumi, suoni, colori; il poeta non comunica, <b>evoca e suggerisce</b>",
    ] },
  ] },

  { t: "sez", testo: "1.5 · Mallarmé: la parola pura e la pagina bianca" },
  { t: "due", sx: [
    { t: "p", testo: "Con <b>Stéphane Mallarmé</b> (1842-1898) la parola poetica si allontana dalla realtà al massimo. Il poeta è quasi un <b>sacerdote</b> di un rito fatto di <b>parole e simboli</b>." },
    { t: "p", testo: "Aveva pubblicato le prime poesie nel <i>Parnaso contemporaneo</i>, ma critica i parnassiani: le loro descrizioni precise tolgono il <b>mistero</b>. Nell'intervista <i>L'Évolution de la littérature</i> (\"Écho de Paris\", <b>1891</b>) dice che <b>nominare</b> un oggetto toglie <b>tre quarti</b> del piacere della poesia: il poeta deve <b>suggerire</b>, evocare a poco a poco, e il lettore decifra." },
    { t: "p", testo: "La parola ha il potere magico di <b>creare la realtà</b>, ma va ripulita dalle incrostazioni dell'uso quotidiano: bisogna «dare un senso più puro alle parole della tribù» (la \"tribù\" è la società borghese e anche la tradizione letteraria)." },
  ], dx: [
    { t: "p", testo: "La parola reinventata punta a una purezza assoluta, <b>«l'azzurro»</b> (<i>Azur</i>), anche simbolo di una dimensione spirituale irraggiungibile. I simboli sono soggettivi e spesso <b>indecifrabili</b>." },
    { t: "p", testo: "Dall'Azur il poeta arriva al <b>Néant</b>, il <b>Nulla</b>: gli oppone il <i>métier</i> (il lavoro umano, l'opera creatrice) e denuncia la distruzione che tocca tutte le cose. Influenza la poesia del Novecento soprattutto come modello di <b>fede nella scrittura</b>, anche quando ammette la sconfitta." },
    { t: "box", tipo: "memo", titolo: "La paralisi davanti alla pagina bianca", righe: ["ciò che il poeta vuole dire è così oltre l'umano da essere <b>ineffabile</b>: non ci sono mezzi per esprimerlo"] },
    { t: "p", testo: "Opere: <i>Il pomeriggio di un fauno</i> (1876), <i>Poesie</i> (1887; seconda edizione postuma 1899), <i>Divagazioni</i> (1897)." },
  ] },
  { t: "box", titolo: "t2 · Il sonetto del cigno (dai Sonetti diversi)", righe: [
    "un <b>cigno</b> guarda il cielo azzurro ma è <b>imprigionato nel ghiaccio</b> dello stagno; ricorda i voli passati ma non riesce più a sollevarsi; resta immobile nel «sogno freddo di disprezzo», nell'«esilio inutile»",
    "lettura più diffusa: il cigno è il <b>poeta paralizzato dalla pagina bianca</b>, incapace di raggiungere la purezza del linguaggio; ma il testo resta enigmatico e aperto ad altre letture",
  ] },

  { t: "sez", testo: "1.6 · Poeti maledetti e Simbolismo" },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "I poeti maledetti (Verlaine, 1884)", righe: [
      "antologia con poesie di <b>Rimbaud, Mallarmé, Tristan Corbière</b> (1845-1875)",
      "spartiacque: il <b>1873</b> (<i>Una stagione all'inferno</i> di Rimbaud); per questo <b>Baudelaire</b>, maestro e ispiratore, non c'è",
      "in un'edizione successiva Verlaine aggiunge testi suoi come <b>Pauvre Lelian</b> (anagramma del suo nome)",
      "\"maledetti\" = poeti <b>assoluti</b>, veri creatori, in urto con il loro tempo perché anticipatori e rivoluzionari",
      "il titolo viene da <i>Benedizione</i> di Baudelaire: una madre maledice la sorte di aver avuto un figlio poeta",
      "oggi: autori che uniscono arte e vita, autodistruttivi e sregolati, in <b>ribellione alla società borghese</b>",
    ] },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Manifesto del Simbolismo (Jean Moréas, \"Le Figaro\", 18 settembre 1886)", righe: [
      "nascita ufficiale del movimento <b>simbolista</b>",
      "<b>Baudelaire</b> = precursore; <b>Mallarmé</b> = «senso del mistero e dell'ineffabile»; <b>Verlaine</b> = ha spezzato «le pastoie del verso» (nuovi ritmi, ma non il verso libero)",
      "stile: «stranezza della metafora», «lessico nuovo», periodi dalla sintassi complessa, <b>«anacoluti sospesi»</b> (cambi improvvisi di soggetto), <b>«ellissi misteriose»</b> (parti del discorso omesse), «tropi audaci e multiformi», pleonasmi",
      "riviste: \"Le Symboliste\", \"La Plume\", \"La Revue blanche\"; il Simbolismo domina fine Ottocento e influenza la poesia europea del Novecento",
    ] },
    { t: "p", testo: "Nel manifesto è citato <b>Théodore de Banville</b> (1823-1891), poeta parnassiano (<i>Odi funambolesche</i>, 1857), che aveva già reso il verso più agile." },
  ] },
  { t: "box", tipo: "facile", titolo: "In classe (4/11): il Simbolismo", righe: [
    "<b>sapere analogico</b>: si conosce per somiglianze e intuizioni, non con la logica",
    "il mondo è <b>mistero</b>; il <b>simbolo</b> va <b>decifrato</b>",
  ] },

  { t: "sez", testo: "1.7 · Baudelaire: la vita" },
  { t: "tab", larghezze: ["20%", "80%"], intest: ["quando", "cosa succede"], righe: [
    ["1821", "nasce a <b>Parigi</b>; a <b>6 anni</b> perde il padre; un anno dopo la madre sposa <b>Jacques Aupick</b>, ufficiale austero con cui non andrà mai d'accordo. Con la famiglia rapporto di <b>odio-amore</b>; scrive alla madre, amatissima, lettere per tutta la vita (rabbiose, tenere, disperate)"],
    ["anni di scuola", "a <b>Lione</b> (trasferimento per il lavoro del patrigno) è ribelle; tornato a Parigi, nel <b>1839</b> è espulso dal collegio per non aver consegnato un biglietto di un compagno. Elegante (guanti, camicie, foulard), appassionato d'arte: anticipa il <b>dandy</b> e l'<b>esteta</b>"],
    ["politica", "da un lato spirito aristocratico, <b>antiborghese e antidemocratico</b>; dall'altro slanci rivoluzionari: nel <b>1848</b> combatte sulle barricate per la repubblica (pare che incitasse a fucilare il patrigno, schierato con i monarchici)"],
    ["1841", "la famiglia lo manda in nave verso l'<b>India</b> per allontanarlo dai vizi (10 mesi): si ferma alle isole Maurice e Bourbon e torna in Francia"],
    ["Parigi", "il vero centro della sua vita e poesia; vede con sgomento la trasformazione urbanistica: le vie antiche sostituite dai <b>boulevards</b>, segno di modernità ma anche di <b>controllo</b> (cariche di cavalleria, niente più barricate come nel 1848). Conosce Balzac, Nerval, Gautier, Courbet, Sainte-Beuve e il fotografo <b>Nadar</b>"],
    ["maestri", "«De Maistre e Poe mi hanno insegnato a pensare»: da <b>Joseph de Maistre</b> (1753-1821), cattolico reazionario, una religiosità tormentata fatta di colpa e peccato; da <b>Edgar Allan Poe</b> (1809-1849) l'esplorazione degli aspetti oscuri dell'anima"],
    ["1842", "a 21 anni riceve l'<b>eredità</b> paterna (circa 75.000 franchi d'oro): vita di lusso, circolo dei fumatori di <b>hashish</b>, debiti con un usuraio. In due anni ha speso metà del patrimonio: la famiglia lo mette <b>sotto tutela</b> (un notaio gli dà una quota al mese). Per lui è un'umiliazione"],
    ["1852", "colpo di Stato di <b>Napoleone III</b> e <b>Secondo impero</b> (1852-1870): al controllo della famiglia si aggiunge quello politico, entrambi vissuti come soffocamento"],
    ["amori", "dal 1842 <b>Jeanne Duval</b>, attrice e ballerina di origine haitiana, sua musa (esotismo, sensualità), fino alla morte di lei (forse 1862); poi l'attrice <b>Marie Daubrun</b> e <b>Madame Sabatier</b>. Frequenta prostitute: dal 1839 una malattia venerea gli rovina la salute"],
    ["1857", "<b>I fiori del male</b>: scandalo, sequestro, <b>processo</b> al poeta e all'editore (stesso pubblico ministero di <i>Madame Bovary</i> di Flaubert, che però fu assolto): multa e <b>sei poesie</b> eliminate (sull'amore tra donne). Seconda edizione rivista nel <b>1861</b>"],
    ["traduttore e critico", "traduce <b>Poe</b> e scrive un saggio su di lui; critica su Flaubert, Gautier, Hugo; critica d'arte (<i>Salons</i> 1845, 1846, 1859), studi su Delacroix (1863) e su Constantin Guys (<i>Il pittore della vita moderna</i>, 1863)"],
    ["1851-1860", "<i>I paradisi artificiali</i> (dall'articolo <i>Sul vino e sull'hashish</i>, 1851): effetti di vino, oppio e hashish senza moralismi; l'<b>arte</b> è il paradiso <b>naturale</b> che rende liberi, la droga un paradiso <b>artificiale</b> che annulla la volontà"],
    ["39 anni", "lascia i versi per il <b>\"poemetto in prosa\"</b> (<i>Lo spleen di Parigi</i>, su \"Le Figaro\" e \"Revue de Paris\"); diario mai finito: <i>Razzi</i> (<i>Fusées</i>), poi <i>Il mio cuore messo a nudo</i>"],
    ["1864-1867", "in <b>Belgio</b> per conferenze (in realtà fugge dai creditori): delusione, odio per il Belgio, «caricatura» della Francia. Marzo <b>1866</b>: cade in una chiesa, <b>ictus</b>, semiparalizzato e senza parola. Muore a Parigi il <b>31 agosto 1867</b>"],
  ] },

  { t: "sez", testo: "1.8 · I fiori del male (1857, definitivo 1861)" },
  facile("\"Antologia\" vuol dire \"raccolta dei fiori più belli\". Baudelaire fa il contrario: raccoglie i fiori malati, cioè esplora il male fino in fondo. Ma il fango, passando dalla sua forma perfetta, diventa oro."),
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Struttura", righe: [
      "<b>sei sezioni</b> in ordine <b>tematico</b>, non cronologico: <b>Spleen e ideale · Quadri di Parigi · Il vino · Fiori del male · Rivolta · La morte</b>",
      "i «fiori malsani» (<i>fleurs maladives</i>) della dedica: le regioni del male esplorate a fondo",
      "contenuti controllati da uno stile perfetto, quasi \"matematico\": «Tu mi hai dato il tuo fango ed io ne ho fatto oro»",
      "metro: l'<b>alessandrino</b>, verso classico francese = <b>doppio settenario</b> italiano",
    ] },
    { t: "p", testo: "<b>Al lettore</b> (poesia proemiale): l'abbrutimento non riguarda solo il poeta ma anche il lettore, che finge di non conoscere il mostro peggiore, la <b>Noia</b> (<i>Ennui</i>): «ipocrita lettore, mio simile, mio fratello!»." },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Il percorso: spleen → ideale → fallimento", righe: [
      "<b>spleen</b>: noia esistenziale, malessere assoluto e angoscioso, sentirsi esiliati nel mondo",
      "fughe: più <b>voluttà e vizio</b>, oppure slancio verso l'<b>ideale</b> (<i>idéal</i>: bellezza, purezza, pienezza del vivere)",
      "nuovi paradisi: vino, oppio, l'altrove, l'erotismo sfrenato",
      "approdo: <b>fallimento</b>, invocazione a <b>Satana</b> e appello alla <b>Morte</b>, ultimo viaggio verso l'ignoto: «giù nell'Ignoto, sia l'Inferno o il Cielo, / scendiamo alla ricerca di qualcosa di nuovo!» (<i>Il viaggio</i>)",
    ] },
  ] },
  { t: "due", sx: [
    { t: "p", testo: "<b>La città.</b> Baudelaire è un \"figlio della città\": al posto dei paesaggi naturali dei romantici, strade, piazze, mercati. La metropoli è luogo di incontri fugaci (<i>A una passante</i>), labirintica, squallida, fonte di <b>alienazione e solitudine</b>. Il suo sguardo si posa sugli <b>scarti della modernità</b>: senzatetto (<i>clochards</i>), ciechi, vecchie, zingari, straccivendoli." },
    { t: "p", testo: "<b>La donna</b>, vista con misoginia o con adorazione:<br>• <b>donna-demonio</b>: vicina alla natura, non sa separare anima e corpo; strega, serpente, felino; sessualità legata a sadismo; in <i>Il vampiro</i> la lega a sé «come il forzato alla catena»;<br>• <b>donna-angelo</b>: ideale e guida («Angelo della gioia e della luce», <i>Reversibilità</i>; occhi che guidano «verso il Bello», <i>Fiaccola viva</i>). Ma non è mai un approdo stabile: la sensualità torna e l'amore diventa scontro." },
  ], dx: [
    { t: "p", testo: "<b>Il poeta esiliato.</b> Immagini di sconfitta: viaggiatore senza lanterna, prigioniero tra quattro mura, cigno respinto dal suo lago, <b>albatro deriso</b>. In un mondo dominato da <b>merce, progresso, utile</b> il poeta non porta messaggi per migliorare l'umanità e non cerca una conoscenza razionale." },
    { t: "p", testo: "Invece crea <b>associazioni misteriose</b> di immagini, suoni, colori che suggeriscono la rete di legami del mondo. Usa <b>simboli</b>, follia, delirio, temi scandalosi; lessico <b>impoetico</b> e basso («rognoso», «lunghi vermi», «coperchio», «soffitto marcito»). Ma <b>sintassi solida</b> e metrica impeccabile: saranno i simbolisti, soprattutto Mallarmé, a rompere la frase e spingere l'analogia fino all'oscurità." },
  ] },

  { t: "sez", testo: "1.9 · I testi di Baudelaire" },
  { t: "box", titolo: "t3 · L'albatro (seconda poesia, sezione Spleen e ideale) · fatto in classe 27/10", righe: [
    "<b>metro</b>: in francese 4 quartine di alessandrini a rima alternata; la traduzione di <b>Giovanni Raboni</b> tiene 4 quartine ma in versi liberi",
    "<b>contenuto</b>: i marinai, «per divertirsi», catturano un albatro, grande uccello che segue le navi; il «re dell'azzurro» sul ponte (la <i>tolda</i>) è goffo, trascina le ali come remi; uno gli mette la pipa sotto il becco, un altro lo imita zoppicando. Ultima strofa: <b>il Poeta è come lui</b>, «principe dei nembi» che ride degli arcieri, ma a terra, deriso, «con le sue ali da gigante non riesce a camminare»",
    "<b>struttura</b>: una lunga <b>similitudine</b> (tre strofe all'albatro, l'ultima al Poeta) con scambi: l'albatro diventa re (personificazione), il poeta ha le ali; il cielo è reale per l'uccello, metaforico (immaginazione, ideale) per il poeta",
    "<b>i marinai e la folla</b>: degradare un essere superiore li rassicura, riduce la distanza fra la loro mediocrità e la bellezza; forse li distrae dagli «atroci abissi» (la vita come viaggio esposto alla morte). Così la società borghese giudica il poeta con il criterio dell'<b>utile</b>",
    "<b>novità</b>: nella tradizione l'uccello indica la superiorità del poeta (Dante chiama Omero colui «che sovra li altri com'aquila vola»); Baudelaire ci aggiunge l'<b>emarginazione</b>: le stesse doti lo rendono «principe dei nembi» ed esule in terra",
    "<b>appunti 27/10</b>: <b>in volo → ammirato; a terra → deriso</b>",
    "confronto (Oltre nel tempo): <b>Alda Merini</b>, <i>L'albatros</i> (1984): la poetessa, internata in manicomio, si identifica con l'albatro a cui «qualcuno ha fermato il viaggio», ma continua a cantare",
    "note: albatro = apertura alare fino a 3,5 m, plana per ore; <i>indolenti</i> = pigri (dal latino <i>in</i>- + <i>dolens</i>), perché in volo sembrano fermi; <i>nembi</i> = nubi temporalesche",
  ] },
  { t: "box", titolo: "t4 · Corrispondenze (quarta poesia di Spleen e ideale)", righe: [
    "<b>metro</b>: in francese sonetto di alessandrini (abba cddc efe fgg); traduzione in versi liberi",
    "<b>metafore</b>: la Natura è un <b>tempio</b> con pilastri vivi che mormorano «incerte parole» (luogo di contatto con il divino) e una <b>«foresta di simboli»</b> che guardano l'uomo con «sguardi familiari» (non minacciano: parlano all'intuizione)",
    "<b>unità del mondo</b>: come echi lontani che convergono, «i suoni rispondono ai colori, i colori ai profumi»; l'unità è «profonda e buia», grande «come le tenebre o la luce»: si intuisce, non si spiega",
    "<b>profumi e sinestesie</b>: le terzine parlano di profumi, le sensazioni più evanescenti; due tipi: <b>puri</b> («freschi come la pelle d'un bambino», «vellutati come l'oboe», «verdi come i prati») e <b>corrotti</b>, eccessivi (ambra, muschio, incenso, benzoino: erotismo, lusso, misticismo)",
    "la <b>sinestesia</b> (accostare sensi diversi) diventa lo strumento per mostrare i legami fra mondo visibile e mondo profondo",
    "critica (Antonio Prete): le <i>correspondances</i> sono un principio dell'arte; il poeta è «un traduttore, un decifratore», ma resta nell'apparenza, al di qua dell'enigma",
  ] },
  { t: "box", titolo: "t5 · Spleen (LXXVIII, l'ultima delle quattro poesie intitolate così)", righe: [
    "<b>spleen</b> = in inglese \"milza\", sede dell'umor nero (malinconia) per gli antichi: disperazione assoluta senza cause precise",
    "<b>immagini di oppressione</b>: il cielo «basso e greve» pesa «come un coperchio»; la terra è un'umida <b>segreta</b> (prigione sotterranea) dove la <b>Speranza</b>, come un pipistrello, sbatte contro i muri e il «soffitto marcito»; la pioggia sembra le inferriate di una prigione; un «popolo di ragni» tesse reti nei cervelli",
    "<b>anafora</b> del «quando» (vv. 1, 5, 9) e subordinate che fanno aspettare la principale: «furiose a un tratto esplodono campane» (v. 13), non di festa ma urlo di sconfitta",
    "finale: funerali «senza tamburi, senza musica»; l'<b>Angoscia</b> pianta la bandiera nera sul cranio del poeta (come in un duello medievale: la Speranza ha perso)",
    "critica (Erich Auerbach, critica stilistica): la poesia non è realistica come descrizione, ma è di un <b>realismo estremo</b> nell'evocare il brutto e l'orrore: immagini simboliche che colpiscono come cose vere",
  ] },
  { t: "box", titolo: "t6 · A una passante (sezione Quadri di Parigi)", righe: [
    "<b>metro</b>: in francese sonetto (ABBA CDDC EFE FGG); traduzione di Raboni con versi di lunghezza varia",
    "nel caos di una strada di Parigi passa una donna alta, snella, in <b>lutto</b>, solenne; solleva l'orlo della veste; gambe da scultura antica; occhi «vividi di tempesta» che danno «la dolcezza che incanta e il piacere che uccide»",
    "<b>angelo o demonio</b>: ha i tratti di entrambi; con uno sguardo lo richiama «da morte» (gli ridà la vita)",
    "<b>amore mancato</b>: il poeta resta «istupidito» (in francese \"teso come un folle\"); «Un lampo... e poi il buio!» (antitesi luce/buio, come la fotografia dell'Ottocento, nota Antonio Prete); Walter Benjamin: lo <b>choc</b> della vita moderna, «un amore non tanto al primo quanto all'ultimo sguardo»",
    "finale: «so che t'avrei amata, e so che tu lo sai!»; la parola «mai» chiude ogni speranza",
    "mescolanza di <b>comico</b> (la strada caotica) e <b>sublime</b> (la donna regale); la <i>flânerie</i>, il girovagare senza meta in città",
    "confronto: <b>Fabrizio De André</b>, <i>Le passanti</i> (1974), dal testo di Antoine Pol musicato da Georges Brassens: tante donne incontrate per un attimo e il rimpianto che diventa abitudine",
  ] },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Lo spleen di Parigi (1869, postumo)", righe: [
      "<b>cinquanta \"piccoli poemi in prosa\"</b> scritti tra il 1857 e il 1864",
      "tono <b>satirico</b>, sguardo disincantato sul mondo moderno, dove non c'è più spazio per il sublime",
      "la Bellezza non si separa dal contesto (strade, folla) e ha sempre una natura <b>doppia</b>, smascherata con un riso amaro",
      "fughe dal mondo: l'<b>ebbrezza</b> (<i>Ubriacatevi</i>: di vino, di poesia o di virtù), il <b>viaggio</b> (<i>L'invito al viaggio</i>), la «camera spirituale»; ma l'evasione fallisce: un colpo alla porta riporta la realtà e il Tempo (<i>La camera doppia</i>)",
    ] },
  ], dx: [
    { t: "box", titolo: "t7 · Perdita d'aureola (XLVI)", righe: [
      "un conoscente stupito trova il poeta in un posto malfamato; il poeta racconta che, attraversando di corsa la strada tra carrozze e cavalli, la sua <b>aureola</b> è caduta nel fango del <i>macadam</i> e non l'ha raccolta: meglio perdere le insegne che rompersi le ossa",
      "ora gira <b>in incognito</b>, libero di fare cose vili come tutti; spera che un «poeta spregevole» la raccolga e se la metta: riderà di lui",
      "<b>allegoria</b>: l'aureola (dalla corona d'alloro) è il prestigio del poeta; nel mondo moderno (rapidità, efficienza, denaro) il poeta ha perso il ruolo di guida civile e culturale",
      "chi crede ancora di essere vate è una <b>caricatura</b>; il poeta moderno si distingue perché è <b>consapevole della perdita</b>",
      "lessico misto: alto («quintessenze», «ambrosia») e basso («melma», «fanghiglia», «farmi spezzare le ossa»)",
    ] },
  ] },

  { t: "sez", testo: "1.10 · Verlaine: vita e Canzone d'autunno" },
  { t: "due", sx: [
    { t: "p", testo: "Nasce nel <b>1844 a Metz</b>, famiglia cattolica piccolo-borghese. A Parigi si entusiasma per i <i>Fiori del male</i>; lascia Legge, lavora come impiegato comunale. <i>Poemi saturnini</i> (<b>1866</b>, grazie ai soldi di una cugina; Saturno = influenza che dà malinconia) e <i>Feste galanti</i> (1869) passano inosservati." },
    { t: "p", testo: "Vita sregolata: alcol, soprattutto <b>assenzio</b> («la fata verde»). Nel <b>1870</b> sposa Mathilde Mauté de Fleurville, unione infelice. Nel <b>1871</b> conosce il diciassettenne <b>Rimbaud</b>: relazione burrascosa, viaggi in Inghilterra e Belgio. Luglio <b>1873</b>: ubriaco, gli spara e lo ferisce al braccio; <b>18 mesi</b> di carcere in Belgio, dove torna al cattolicesimo." },
    { t: "p", testo: "Poi <i>Romanze senza parole</i> (1874) e <i>Saggezza</i> (1881): poesia sempre più libera dalla logica, affidata alla <b>musica</b> delle parole. 1884: <i>I poeti maledetti</i>. Diviso tra religione e sessualità perversa; prose autobiografiche (<i>Memorie di un vedovo</i> 1886, <i>I miei ospedali</i> 1891, <i>Confessioni</i> 1895). Muore povero a Parigi nel <b>1896</b>." },
  ], dx: [
    { t: "box", titolo: "t8 · Canzone d'autunno (Poemi saturnini, sezione Paesaggi tristi)", righe: [
      "3 strofe di 6 versi; in francese rime <b>aabccb</b>",
      "i «singhiozzi lunghi / dei violini / d'autunno» feriscono il cuore «con languore / monotono»: <b>metafora e personificazione</b> della malinconia autunnale (pioggia, vento, ultimi tramonti)",
      "corrispondenza fra <b>paesaggio e anima</b>: quando l'ora rintocca il poeta, «ansimante e smorto», ricorda i giorni antichi e piange",
      "finale: si lascia portare dal «vento ostile» «di qua e di là» come una <b>«foglia morta»</b>: dalla personificazione dell'autunno alla <b>reificazione</b> del poeta (diventa una cosa inerte)",
      "<b>musicalità</b>: suoni /l/, /n/, /on/; versi brevi, <b>enjambement</b> forti («violini / d'autunno», «foglia / morta») che imitano i singhiozzi",
      "curiosità: i primi versi furono letti da <b>Radio Londra</b> il 1° giugno 1944 per avvisare la Resistenza dello <b>sbarco in Normandia</b>; i versi successivi, la sera del 5 giugno",
      "confronto: <b>Giovanni Raboni</b>, <i>L'autunno ha a volte luci così terse</i> (da <i>Quare tristis</i>)",
    ] },
  ] },

  { t: "sez", testo: "1.11 · Rimbaud: vita e Vocali" },
  { t: "due", sx: [
    { t: "p", testo: "Nasce nel <b>1854 a Charleville</b> (Ardenne), figlio di un ufficiale e di una proprietaria terriera. Poesia e <b>viaggio</b> sono i suoi modi per fuggire dal mondo borghese." },
    { t: "p", testo: "<b>1871</b>: <i>Lettera del veggente</i> e <i>Il battello ebbro</i> (<i>Le bateau ivre</i>): il battello senza equipaggio viaggia per mari remoti («arcipelaghi siderali», «la notte verde») e alla fine rimpiange l'Europa, vista come una pozzanghera dove un bambino triste lascia «un battello fragile come farfalla di maggio». Verlaine, entusiasta, lo chiama a Parigi: relazione di circa tre anni, finita con lo sparo del 1873." },
    { t: "p", testo: "Scrive tutto tra i <b>16 e i 20 anni</b>, poi lascia la letteratura. Non cura le sue pubblicazioni (eccetto <i>Una stagione all'inferno</i>, 1873); <i>Illuminazioni</i> esce nel <b>1886</b> grazie a Verlaine. Viaggia (Nord Europa, Italia, Egitto, Cipro), dal <b>1880</b> in <b>Africa</b> come commerciante di caffè, pelli e armi. Tumore al ginocchio, gamba amputata a Marsiglia; muore nel novembre <b>1891</b> a 37 anni." },
  ], dx: [
    { t: "box", titolo: "t9 · Vocali (1872 circa)", righe: [
      "sonetto di alessandrini in francese; a ogni vocale un <b>colore</b>: «A nera, E bianca, I rossa, U verde, O blu», poi per ognuna immagini e sensazioni (A: mosche, fetori; E: vapori, ghiacciai, «bianchi re»; I: sangue, labbra; U: mari, pace dei pascoli, rughe dello studioso; O: la Tromba del giudizio, gli Angeli, l'Omega)",
      "struttura semplice e paratattica, ma <b>associazioni arbitrarie</b>, non spiegate",
      "<b>linguaggio elusivo</b>: parole comuni che non si riferiscono a qualcosa di preciso («bianchi re» = re, monti innevati...; «Suoi Occhi» = Dio, una donna, il poeta)",
      "<b>sinestesia</b> come filo conduttore (vista, udito, tatto, olfatto per ogni vocale), come in <i>Corrispondenze</i>",
      "lettura <b>metapoetica</b>: l'ordine finale è AEIUO, dall'<b>alfa</b> all'<b>omega</b>, origine e fine dei tempi: la poesia come universo compiuto e il poeta veggente che rivela le origini del linguaggio",
      "altre letture: sensazioni astratte, fasi della vita, il corpo femminile; origini: l'abbecedario colorato dei bambini o il \"cromatismo musicale\" del maestro di piano Ernest Cabaner",
      "Rimbaud: «Va presa alla lettera»: conta il <b>significante</b>; il significato lo aggiunge il lettore",
      "confronto italiano: Iginio Ugo <b>Tarchetti</b>, <i>La lettera U</i>: la U come vocale «terribile», infernale",
    ] },
  ] },

  { t: "box", tipo: "memo", titolo: "Sintesi del capitolo 6", righe: [
    "<b>Parnassianesimo</b>: contro il sentimentalismo romantico, rigore formale classico; precursore <b>Gautier</b>, «l'arte per l'arte»",
    "<b>Baudelaire</b>: precursore del Simbolismo; il poeta coglie l'essenza segreta delle cose con i simboli; esiliato e deriso nella società borghese",
    "<b>Verlaine</b>: musica e sfumatura · <b>Rimbaud</b>: veggente, disordine dei sensi · <b>Mallarmé</b>: parola pura, Azur e Nulla, pagina bianca",
    "<b>poeti maledetti</b> (1884) e <b>Manifesto del Simbolismo</b> (1886)",
  ] },
  { t: "p", testo: "<i>Fonti: libro pp. 249-290; appunti 27/10 (Baudelaire, L'albatro) e 4/11 (Simbolismo).</i>" },
];
