// Capitolo 4 di "Noi di ieri, noi di domani" vol. 3: La Prima guerra mondiale. Parte A: nuclei, par. 1-3 (pp. 104-111).
// Parole proprie, informazioni del libro (OCR in Fonti/Storia/Libri/Noi di ieri vol. 3/OCR/pagine) e appunti Saber 28/9.
const facile = (...righe) => ({ t: "box", tipo: "facile", titolo: "Detto semplice", righe });
const memo = (titolo, ...righe) => ({ t: "box", tipo: "memo", titolo, righe });
const parola = (titolo, testo) => ({ t: "box", titolo: `Parola chiave · ${titolo}`, righe: [testo] });
const p = (testo) => ({ t: "p", testo });

module.exports = [
  { t: "salto" },
  { t: "sez", testo: "Capitolo 4 · La Prima guerra mondiale (pp. 104-145)" },
  memo("I tre nuclei del capitolo",
    "<b>Nucleo 1, le cause del conflitto</b> (par. 1, 4). <b>Quando</b>: 1914. <b>Dove</b>: Europa. <b>Chi</b>: le principali potenze europee. <b>Cosa</b>: nel clima di conflitto di inizio Novecento l'assassinio dell'erede al trono asburgico è la <b>scintilla</b> che accende una guerra generale. L'<b>Italia</b> resta neutrale fino al <b>maggio 1915</b>.",
    "<b>Nucleo 2, le fasi e le caratteristiche della guerra</b> (par. 2, 3, 5, 6). <b>Quando</b>: 1914-1918. <b>Dove</b>: Europa, ma anche Medio Oriente, Mare del Nord, Atlantico. <b>Chi</b>: l'Intesa, la Triplice alleanza e i loro alleati. <b>Cosa</b>: diventa subito una <b>guerra di logoramento</b>: vince chi sfianca il nemico togliendogli ogni risorsa. <b>Perché è importante</b>: è una guerra di tipo nuovo, con armi mai viste, il coinvolgimento del fronte interno e dei civili: una <b>guerra di massa</b>.",
    "<b>Nucleo 3, le conseguenze della guerra</b> (par. 7). <b>Chi</b>: vincitori e vinti. <b>Cosa</b>: dopo la guerra si riunisce a <b>Parigi la conferenza di pace</b> e si firmano i trattati tra vincitori e vinti. <b>Perché è importante</b>: l'assetto geopolitico dell'Europa e del mondo cambia in modo irreversibile.",
  ),

  // ---------------- par. 1 ----------------
  { t: "sez", testo: "4.1 · L'Europa alla vigilia della guerra (pp. 104-106)" },
  facile("Nel 1914 l'Europa è una polveriera: la Francia vuole vendicarsi della Germania, la Gran Bretagna teme la flotta tedesca, Austria e Russia litigano per i Balcani, tutti si contendono le colonie e si armano. Basta una scintilla."),
  p("<b>Francia e Gran Bretagna contro l'espansionismo tedesco.</b> A inizio Novecento lo scenario europeo è tutt'altro che pacifico. Tesissimi i rapporti tra <b>Germania e Francia</b>: la sconfitta nella <b>guerra franco-prussiana (1870)</b> era costata alla Francia una pesantissima indennità di guerra, la perdita dell'<b>Alsazia e della Lorena</b> e un'umiliazione nazionale, da cui nasce un forte desiderio di rivincita sui tedeschi, il <b>revanscismo</b>."),
  p("Altra rivalità: <b>impero tedesco contro Gran Bretagna</b>. Il Reich è una grande potenza industriale, concorrente temibile per l'economia britannica; l'imperatore <b>Guglielmo II</b> con la <b><i>Weltpolitik</i></b> («politica mondiale») vuole un grande impero coloniale e per questo ha <b>triplicato le spese militari</b> e ingrandito molto la <b>flotta</b>. Il governo britannico, per conservare il primato, entra con la Germania in una vera <b>corsa agli armamenti</b>. (<i>Caricatura di p. 104</i>: la «piovra tedesca» attaccata da Francia e Russia; <i>cartolina di p. 105</i>: l'«ingordo Kaiser» Guglielmo II che tenta di mangiarsi il mondo.)"),
  p("<b>La «polveriera balcanica».</b> I confini dei Balcani sono ridisegnati dalle <b>guerre balcaniche (1912-1913)</b>: nascono nuovi Stati indipendenti dall'impero ottomano, ma l'area resta instabile, al centro degli interessi di:"),
  { t: "tab", larghezze: ["22%", "78%"], intest: ["chi", "che cosa vuole nei Balcani"], righe: [
    ["<b>Austria-Ungheria</b>", "dopo la sconfitta contro la Germania di Bismarck (<b>1866</b>) e la perdita dei territori italiani nel Risorgimento, concentra le forze nei Balcani"],
    ["<b>Russia</b>", "vuole uno <b>sbocco sul Mediterraneo</b> ed estende la sua influenza in nome della fratellanza tra popoli slavi (<b>panslavismo</b>)"],
    ["<b>Italia</b>", "guarda ai territori del nuovo Stato di <b>Albania (1912)</b>, nato d'intesa con l'Austria anche per impedire uno sbocco sul mare alla <b>Serbia</b>"],
    ["<b>Serbia</b>", "potenza regionale ambiziosa, sostenuta dal panslavismo russo"],
  ] },
  p("Le tensioni crescono per il <b>nazionalismo delle popolazioni slave</b> sotto l'impero austro-ungarico. Situazione incandescente in <b>Bosnia-Erzegovina</b>: amministrata dall'Austria per trent'anni secondo il <b>congresso di Berlino (1878)</b>, nel <b>1908</b> viene <b>annessa unilateralmente</b> all'Austria-Ungheria. Si irritano le altre potenze (tranne la Germania, che sostiene gli Asburgo) e soprattutto i bosniaci <b>filoserbi e ortodossi</b>, che vogliono unirsi alla Serbia; nella regione vivono però anche molti <b>musulmani</b>, ancora legati all'impero ottomano."),
  p("<b>La competizione coloniale.</b> Gli Stati si contendono Asia e Africa e più volte arrivano a un passo dalla guerra: rivalità forte tra <b>Francia e Gran Bretagna</b>, le due maggiori potenze coloniali; attriti tra <b>Londra e Russia</b> per <b>India, Persia e Afghanistan</b>; le due <b>crisi marocchine (1905 e 1911)</b> irrigidiscono i rapporti tra Francia e Germania, che a fatica evitano lo scontro."),
  { t: "tab", larghezze: ["50%", "50%"], intest: ["cause economiche", "cause politiche"], righe: [
    ["aumento della competizione economica anglo-tedesca", "desiderio di <i>revanche</i> francese"],
    ["aumento della competizione coloniale", "tensioni austro-russe nei Balcani; crisi dell'impero ottomano"],
  ] },
  memo("La storia in cifre (p. 106) · Aree critiche e riarmo",
    "l'impero austro-ungarico ha molte <b>minoranze</b> che chiedono autonomia (ruteni, romeni, polacchi, cechi, slovacchi, croati, magiari, sloveni, serbi, tedeschi); le ultime acquisizioni nei Balcani aumentano i sudditi <b>slavi</b>",
    "<b>corsa al riarmo</b> tra fine Ottocento e 1914: le flotte da guerra crescono molto (soprattutto Gran Bretagna e Germania), e nel 1914 è altissimo il numero di soldati già addestrati",
  ),
  { t: "p", testo: "<i>Fonte: libro pp. 104-106.</i>" },

  // ---------------- par. 2 ----------------
  { t: "sez", testo: "4.2 · L'Europa in guerra (pp. 107-110)" },
  facile("28 giugno 1914: a Sarajevo uno studente serbo-bosniaco uccide l'erede al trono austriaco. L'Austria attacca la Serbia, e per le alleanze in un mese entrano in guerra Russia, Germania, Francia e Gran Bretagna. I tedeschi puntano su Parigi passando dal Belgio, ma sulla Marna vengono fermati: la guerra si blocca nelle trincee."),
  p("<b>L'attentato di Sarajevo e l'ultimatum alla Serbia.</b> Il <b>28 giugno 1914</b> a <b>Sarajevo</b>, capitale della Bosnia, l'arciduca <b>Francesco Ferdinando</b>, nipote dell'imperatore <b>Francesco Giuseppe</b> ed erede al trono, viene ucciso con la moglie da <b>Gavrilo Princip</b>, studente serbo-bosniaco di 19 anni dell'associazione nazionalista <b>Mlada Bosna</b> («Giovane Bosnia»). La Serbia, indipendente dal <b>1878</b>, era sospettata dagli austriaci di appoggiare gruppi terroristici che volevano unire tutti gli <b>slavi del sud</b> in un solo Stato. L'Austria coglie l'occasione per togliersi il principale ostacolo nei Balcani e manda alla Serbia un <b>ultimatum</b> così duro che accettarlo avrebbe significato rinunciare alla sovranità."),
  p("<b>Lo scoppio del conflitto e il gioco delle alleanze.</b> L'ultimatum è respinto e il <b>28 luglio 1914</b>, un mese esatto dopo l'attentato, l'<b>Austria-Ungheria dichiara guerra alla Serbia</b>. La <b>Russia</b>, protettrice della Serbia, pochi giorni dopo ordina la <b>mobilitazione</b>. Le alleanze trascinano in guerra un paese dopo l'altro:"),
  { t: "tab", larghezze: ["22%", "78%"], intest: ["data", "fatto"], righe: [
    ["28 giugno 1914", "attentato di Sarajevo"],
    ["28 luglio 1914", "l'Austria-Ungheria dichiara guerra alla Serbia; la Russia mobilita"],
    ["1° agosto", "la <b>Germania</b>, alleata dell'Austria, dichiara guerra alla <b>Russia</b>"],
    ["3 agosto", "la Germania dichiara guerra alla <b>Francia</b>, alleata dello zar, che aveva già mobilitato"],
    ["agosto", "i tedeschi invadono il <b>Belgio neutrale</b>, protetto dai britannici: entra in guerra la <b>Gran Bretagna</b>"],
    ["fine agosto 1914", "con l'Intesa il <b>Giappone</b>, che vuole le colonie tedesche in Estremo Oriente"],
    ["novembre 1914", "con gli Imperi centrali l'<b>impero ottomano</b>, alleato della Germania già prima della guerra"],
  ] },
  parola("Mobilitazione", "insieme delle operazioni per la chiamata alle armi: un esercito è mobilitato quando passa dallo stato di pace alla preparazione alla guerra."),
  { t: "due", sx: "<b>Intesa</b> o <b>Alleati</b>: Francia, Gran Bretagna, Russia; poi Giappone (1914), Italia (1915), Portogallo e Romania (1916), Stati Uniti (1917)", dx: "<b>Imperi centrali</b>: Germania, Austria-Ungheria; poi impero ottomano (1914) e Bulgaria (1915)" },
  { t: "box", tipo: "occhio", titolo: "Quaderno del 12/12", righe: ["Nel quaderno fotografato il 12/12 il Giappone entra nell'Intesa insieme all'Italia nel 1915: per il libro entra nel <b>1914</b>, subito, per prendersi le colonie tedesche in Estremo Oriente."] },
  p("Così, per l'effetto <b>domino delle alleanze</b>, il conflitto tra Austria e Serbia diventa una guerra mondiale."),
  p("<b>L'entusiasmo per la guerra.</b> Le dichiarazioni di guerra sono accolte con favore, perfino con gioia, da molta gente, soprattutto dai <b>ceti medi</b> (<i>foto di p. 108</i>: giovani a Berlino inneggiano alla guerra, 1914). Motivi:"),
  memo("Perché tanti vogliono la guerra",
    "scuole e Stato da tempo diffondono un <b>nazionalismo</b> acceso: ogni nazione ha diritto di affermare la sua superiorità, anche con le armi",
    "molti giovani, soprattutto studenti, credono che combattere uniti annulli le differenze di età, classe e professione: molti partono <b>volontari</b>",
    "quasi ovunque i <b>partiti socialisti</b> abbandonano il <b>pacifismo internazionalista</b> (ogni guerra è da ripudiare perché nasce dai conflitti tra Stati borghesi) e appoggiano i loro governi; la <b>Seconda Internazionale</b> si scioglie per la divisione tra chi aderisce all'unione patriottica e chi resta contro la guerra",
    "<b>ceti industriali e finanziari</b> sperano di arricchirsi con la guerra, dopo la corsa a colonie e armamenti",
  ),
  p("<b>Il fronte occidentale.</b> Lo <b>Stato maggiore</b> tedesco sa di non poter combattere su due fronti e ha un piano per battere in fretta la Francia prima che la Russia si mobiliti: sorprendere i francesi aggirandoli attraverso il <b>Belgio</b>. È la <b>guerra di movimento</b> (avanzare rapidi per accerchiare e battere il nemico in poco tempo), ma fallisce: l'esercito belga resiste quasi <b>due settimane</b>; i tedeschi arrivano a pochi chilometri da Parigi, ma la Francia, aiutata dai britannici, li batte nella <b>battaglia della Marna (5-12 settembre 1914)</b> e in quella delle <b>Fiandre (ottobre-novembre 1914)</b>. I tedeschi arretrano fino ai fiumi <b>Aisne e Somme</b>: diventa una <b>guerra di posizione</b>, con gli eserciti fermi dietro il filo spinato a difendere le posizioni."),
  parola("Stato maggiore", "l'insieme degli ufficiali di vertice delle forze armate di una nazione."),
  p("<b>Il fronte orientale e medio-orientale.</b> I russi combattono insieme contro austro-ungarici e tedeschi: vincono gli austriaci a <b>Leopoli</b> (23 agosto-11 settembre 1914, nell'attuale Ucraina) occupando parte della <b>Galizia</b>, ma quando provano a entrare in Prussia sono sconfitti dai tedeschi a <b>Tannenberg</b> (26-30 agosto) e ai <b>laghi Masuri</b> (5-15 settembre). Nel <b>1915</b> nessuno prevale. Si apre un fronte in <b>Medio Oriente</b>: la Gran Bretagna attacca l'impero ottomano per aiutare i russi e collegare i territori dell'Intesa, a <b>Gallipoli</b> (la didascalia di p. 110 la mette sul Bosforo, ma Gallipoli si affaccia sullo stretto dei <b>Dardanelli</b>), anche con truppe <b>australiane, neozelandesi e indiane</b>; fallisce, perché gli ottomani guidati da <b>Mustafà Kemal</b> fermano la marina britannica. Anche qui guerra di posizione."),
  { t: "p", testo: "<i>Fonte: libro pp. 107-110.</i>" },

  // ---------------- par. 3 (prima parte) ----------------
  { t: "sez", testo: "4.3 · Un conflitto di tipo nuovo (pp. 109-113)" },
  facile("È la prima guerra <b>di massa</b> (60 milioni di soldati), <b>di trincea</b> (anni fermi nel fango, tra topi e cadaveri), <b>industriale</b> (carri armati, sottomarini, aerei, gas) e <b>totale</b> (anche i civili lavorano per la guerra e la propaganda controlla tutto)."),
  p("<b>Una guerra di massa.</b> Presto si capisce che non sarà breve, ma tutti vanno avanti, convinti di vincere, usando ogni risorsa materiale e umana. Ad <b>agosto 1914</b> i soldati chiamati sono circa <b>6 milioni</b>; alla fine della guerra circa <b>60 milioni</b> di uomini hanno combattuto: è la <b>prima guerra di massa</b> della storia."),
  p("<b>Una guerra di trincea.</b> Le armi sono così potenti che i soldati sopravvivono solo chiusi in posizioni scavate nel terreno, le <b>trincee</b>; uscire allo scoperto significa sfidare la morte. Si combatte anche contro <b>intemperie, sporcizia, malattie</b>: topi, pidocchi, parassiti, rifiuti ed escrementi, cadaveri vicino ai cunicoli; il nemico è in un'altra trincea, spesso a un centinaio di metri. Si diffondono <b>epidemie</b> (tifo, colera). Per anni gli eserciti restano fermi dietro i reticolati, poi vengono falcidiati in offensive che nel migliore dei casi conquistano pochi chilometri di deserto. I traumi psichici sono tali che dopo la guerra i medici riconoscono una malattia, lo <b><i>shell-shock</i></b> («shock da bombardamento») o «<b>nevrosi di guerra</b>». (<i>Foto</i>: soldati con il periscopio per guardare il campo senza esporsi; soldati avvolti nelle coperte a Nieuwpoort, Belgio, 1915; cannone britannico sulla Somme.)"),
  p("<b>Una guerra industriale.</b> La guerra tra grandi potenze industriali accelera la tecnologia, perché i governi spendono cifre enormi per l'equipaggiamento: <b>camion, telefono, radio, motocicletta, automobile, aeroplano</b>, già inventati prima, si perfezionano al fronte e dopo la guerra restano nella vita civile. La guerra è un'<b>incubatrice dello sviluppo industriale</b>. Le armi cambiano più di tutto:"),
  { t: "tab", larghezze: ["24%", "76%"], intest: ["arma", "uso"], righe: [
    ["<b>carro armato</b>", "usato soprattutto dai britannici nelle fasi finali (<i>foto p. 111</i>: carro francese del 1918 con mitragliatrice su torretta girevole)"],
    ["<b>sommergibile</b>", "l'<b>U-Boot</b> tedesco (<i>Unterseeboot</i>, «nave sottomarina») affonda navi da guerra e anche <b>navi mercantili</b> che portano materie prime e cibo ai nemici"],
  ] },
];
