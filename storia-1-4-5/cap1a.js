// Capitolo 1 di "Noi di ieri, noi di domani" vol. 3 (Zanichelli): La belle époque tra luci e ombre, pp. 2-31.
// Parte A: apertura e par. 1 con documenti, cifre ed educazione civica (pp. 2-11). Parole proprie, informazioni del
// libro (OCR in Fonti/Storia/Libri/Noi di ieri vol. 3/OCR/pagine, controllato sulle doppie 0011-0016).
const facile = (...righe) => ({ t: "box", tipo: "facile", titolo: "Detto semplice", righe });
const memo = (titolo, ...righe) => ({ t: "box", tipo: "memo", titolo, righe });
const parola = (titolo, testo) => ({ t: "box", titolo: `Parola chiave · ${titolo}`, righe: [testo] });
const p = (testo) => ({ t: "p", testo });

module.exports = [
  { t: "sez", testo: "Capitolo 1 · La belle époque tra luci e ombre (pp. 2-31)" },
  memo("I tre nuclei del capitolo",
    "<b>Nucleo 1, trasformazioni economiche e migrazioni</b> (par. 1). <b>Quando</b>: tra XIX e XX secolo. <b>Dove</b>: Europa, Americhe, Australia. <b>Cosa</b>: in una fase di crescita e trasformazioni economiche aumentano le <b>migrazioni</b> verso le grandi città del Nord Europa e verso l'Oltreoceano, per cercare lavoro o una vita migliore. <b>Perché è importante</b>: le città si ingrandiscono, le campagne si spopolano.",
    "<b>Nucleo 2, urbanizzazione e società di massa</b> (par. 1, 2, 3). <b>Quando</b>: tra XIX e XX secolo. <b>Dove</b>: Europa occidentale e Stati Uniti. <b>Cosa</b>: periodo di espansione economica e urbanizzazione in cui nasce la <b>società di massa</b>. <b>Perché è importante</b>: partono trasformazioni economiche e comportamenti collettivi che segneranno gran parte del Novecento.",
    "<b>Nucleo 3, la politica di massa</b> (par. 4, 5). <b>Quando</b>: tra XIX e XX secolo. <b>Cosa</b>: nascono <b>partiti e movimenti di massa</b>; le <b>donne</b> si organizzano per ottenere la parità di genere. <b>Perché è importante</b>: grazie ai partiti di massa si fanno <b>riforme sociali</b> che migliorano la vita delle persone.",
  ),

  // ---------------- par. 1 ----------------
  { t: "sez", testo: "1.1 · Un'età di crescita e trasformazioni (pp. 2-6)" },
  facile("Tra fine Ottocento e 1914 l'Occidente vive anni di benessere: elettricità, automobili, aerei, cinema, radio, nuove cure. Per questo quegli anni si chiamano <b>belle époque</b>, «epoca bella». Ma nelle campagne c'è crisi e povertà: milioni di europei partono per le Americhe in cerca di lavoro."),
  p("<b>Modernizzazione e benessere.</b> Tra XIX e XX secolo l'Occidente, grazie alla <b>Seconda rivoluzione industriale</b>, vive una fortissima espansione. Dopo i decenni di crisi della cosiddetta <b>«Grande Depressione» (1873-1896)</b> l'economia riprende forza e cresce fino alla Prima guerra mondiale, salvo una breve frenata nel <b>1907-1908</b>."),
  memo("I segni della crescita",
    "la <b>produzione manifatturiera</b>, soprattutto di <b>acciaio, ferro e carbone</b>, aumenta in modo esponenziale e spinge gli <b>scambi internazionali</b>, commerciali e finanziari",
    "nascono grandi banche, industrie navali, società di commercio che operano in tutto il mondo",
    "in Occidente non si temono più le grandi <b>carestie</b>: con lo <b>sviluppo delle ferrovie</b> grano e cibo arrivano ovunque, in fretta e a basso costo",
    "l'<b>energia elettrica</b> non serve più solo alle industrie: illumina strade e locali, muove i trasporti pubblici (<b>tram elettrico</b>, inventato nel <b>1879</b>), entra nelle case dei benestanti con le prime <b>lampadine a incandescenza</b>, insieme a <b>riscaldamento centralizzato</b>, <b>ascensore</b> e <b>servizi igienici</b>",
    "si intensifica lo sfruttamento del <b>petrolio</b>, materia prima che diventerà fondamentale per le economie occidentali e scatenerà la rivalità tra Stati per le aree ricche di giacimenti",
  ),
  p("<i>Immagine di p. 2</i>: la prima illuminazione elettrica a Berlino, in un dipinto di Carl Saltzmann del 1884."),
  { t: "p", testo: "<b>Nuovi mezzi di trasporto e di comunicazione.</b>" },
  { t: "tab", larghezze: ["18%", "82%"], intest: ["anno", "novità"], righe: [
    ["1876", "<b>Nikolaus August Otto</b> realizza il primo <b>motore a scoppio</b>, poi perfezionato da <b>Karl Friedrich Benz</b> e <b>Gottlieb Daimler</b>; dal loro prototipo a <b>benzina</b> (un derivato del petrolio) nasce l'<b>automobile</b>, il mezzo che segnerà il XX secolo"],
    ["1903", "i fratelli <b>Wilbur e Orville Wright</b> montano il motore a scoppio su un telaio con le ali: nasce l'<b>aeroplano</b>; il primo volo dura poco più di <b>10 secondi</b>"],
    ["1909", "prima traversata aerea della <b>Manica</b>: comincia la strada verso l'aeronautica civile"],
    ["fine Ottocento", "la <b>bicicletta</b>: da oggetto stravagante per aristocratici diventa economica, mezzo di trasporto di massa e attrezzo per le gare sportive"],
    ["1837", "<b>telegrafo elettrico</b>; intanto crescono molto le tirature dei <b>giornali</b>"],
    ["1895", "<b>telegrafo senza fili</b> di <b>Guglielmo Marconi</b> (1874-1937): da qui le telecomunicazioni e la <b>radio</b>, uno dei grandi mass media del Novecento"],
    ["1895", "i fratelli <b>Auguste e Louis Lumière</b> inventano il <b>cinema</b>, arte amata da tutti i ceti e mezzo potentissimo per trasmettere idee ed emozioni"],
  ] },
  p("<b>Le esposizioni universali.</b> Dalla fine dell'Ottocento la borghesia organizza grandi <b>esposizioni universali</b> dove si mostrano le ultime novità tecniche e scientifiche. <b>Parigi</b> le ospita nel <b>1889</b> (quando si costruisce la <b>Torre Eiffel</b>) e nel <b>1900</b>, e diventa il cuore di cultura, moda e divertimenti. Per questo il periodo dal <b>1890 circa al 1914</b> si chiama con un'espressione francese <b><i>belle époque</i></b>, «epoca bella»."),
  p("<i>Foto di p. 3</i>: le fasi di costruzione della Torre Eiffel, struttura temporanea per l'esposizione, tutta in <b>ferro</b>, costruita in meno di due anni (<b>1887-1889</b>); ancora oggi esempio straordinario di architettura moderna e simbolo della belle époque."),
  { t: "p", testo: "<b>I progressi della medicina.</b>" },
  { t: "tab", larghezze: ["24%", "76%"], intest: ["chi e quando", "scoperta"], righe: [
    ["<b>Louis Pasteur</b>, anni '60 dell'Ottocento", "<b>pastorizzazione</b>: scaldando gli alimenti ad alte temperature uccide i germi di liquidi come latte, vino, birra; mostra l'importanza della <b>sterilizzazione</b> contro le infezioni in medicina e chirurgia"],
    ["vaccinazioni", "frenano malattie infettive come <b>vaiolo, rabbia, colera</b>"],
    ["<b>Robert Koch</b>, 1882", "individua il <b>bacillo della tubercolosi</b> («bacillo di Koch»); premio <b>Nobel nel 1905</b>"],
    ["<b>Wilhelm Conrad Röntgen</b>, 1895", "scopre i <b>raggi X</b> e fa la prima <b>radiografia</b>: si vedono fratture e lesioni senza bisturi"],
  ] },
  p("<i>Immagini di p. 4</i>: la copertina della rivista <i>Scienza per tutti</i> (1909) con il corpo di una donna ai raggi X (manifesto di Aldo Mazza) e il dipinto <i>L'inserimento di un tubo</i> (1909) di Georges Chicotot, che mostra l'intubazione di un paziente giovanissimo."),
  p("<b>Una popolazione in rapida espansione.</b> Crescita economica, benessere e medicina accelerano la crescita demografica di tutto l'Ottocento: gli europei passano da circa <b>188 milioni</b> a inizio secolo a circa <b>400 milioni</b> alla fine, più del doppio. La mortalità (soprattutto infantile) scende, mentre la fecondità resta alta. Si pongono così le basi della <b>transizione demografica</b>."),
  parola("Transizione demografica", "passaggio da un modello con <b>alta mortalità e alta natalità</b> (tipico di XVIII e XIX secolo) a uno con <b>bassa mortalità e bassa natalità</b> (tipico dell'età contemporanea)."),
  p("<b>Le trasformazioni nelle campagne.</b> L'aumento della popolazione fa crescere in fretta le città, anche perché le campagne sono in crisi: lì la <b>Grande Depressione</b> iniziata nel <b>1873</b> (crisi industriale e agraria, 1873-1896) colpisce più forte. Le nuove tecnologie aumentano le rese agricole: si produce troppo (<b>sovrapproduzione</b> strutturale) e i prezzi calano."),
  p("A peggiorare le cose c'è la <b>concorrenza americana</b>: dagli anni Quaranta dell'Ottocento negli Stati Uniti la produzione, soprattutto di cereali, cresce in modo esponenziale e le eccedenze, grazie alla rivoluzione dei trasporti, arrivano in Europa. L'«invasione» del grano <b>americano</b>, poi <b>canadese, australiano, argentino e russo</b>, fa crollare il prezzo dei cereali europei. Pagano soprattutto <b>piccoli proprietari</b> e <b>braccianti</b>, che lasciano le campagne per lavorare nelle fabbriche delle città."),
  p("<b>I limiti del benessere.</b> Industria e città non cancellano l'<b>arretratezza delle campagne</b>, economica e culturale: molti <b>analfabeti</b>, soprattutto nei paesi poveri e poco industrializzati dell'Europa meridionale e orientale, compreso il <b>Mezzogiorno</b> d'Italia; malattie della povertà come <b>malaria</b> e <b>tubercolosi</b>, in calo ma non scomparse. C'è un divario enorme tra un mondo industriale con stili di vita già simili ai nostri e un mondo rurale ancora nella povertà di secoli."),
  p("<b>L'emigrazione transoceanica.</b> Crescono le migrazioni, soprattutto verso il <b>Nuovo Mondo</b>: già forti nell'ultimo quarto dell'Ottocento, raggiungono il <b>culmine a inizio Novecento</b>, con circa <b>un milione di persone all'anno</b>. Partono soprattutto dai paesi poveri (<b>Italia, Irlanda, Europa orientale</b>), ma anche da Germania e Scandinavia. Si cerca lavoro e una società più libera: molti fuggono anche da <b>persecuzioni religiose e politiche</b> (per esempio gli <b>ebrei russi</b>)."),
  memo("Che cosa favorisce l'emigrazione",
    "trasporti, anche transoceanici, più veloci e meno cari",
    "i governi dei paesi di arrivo, interessati a nuova manodopera per industria e agricoltura in crescita, aprono le porte",
    "diventa una <b>valvola di sfogo</b>: i paesi di partenza mandano la forza lavoro in eccesso dove serve: <b>Stati Uniti</b> prima di tutto, poi <b>Canada</b>, <b>Australia</b>, e in Sud America <b>Argentina, Brasile, Uruguay</b>",
  ),
  p("<b>Schema di p. 5</b> (crescita e trasformazioni nella belle époque): innovazioni tecnologiche → aumento della produzione industriale → aumento degli scambi → maggiore concorrenza → crisi delle campagne; progressi medico-scientifici → aumento della popolazione e transizione demografica; espansione delle città; tutto porta alle <b>grandi migrazioni</b>."),
  p("<b>La dura vita degli emigranti.</b> Sono per lo più <b>uomini giovani e in forze</b>, in paesi di cui non sanno la lingua; molti vengono dalle campagne e si ritrovano in enormi città industriali, spesso <b>discriminati</b> dai datori di lavoro e dai locali più poveri, con cui competono per il lavoro. Per ambientarsi abitano nei quartieri dei loro connazionali: <b>Chinatown</b> e <b>Little Italy</b> a New York prendono un'identità etnica. Con l'aiuto dei compatrioti arrivati prima trovano lavoro, spesso il più faticoso e pericoloso: a New York tanti italiani fanno gli <b>sterratori e scavatori</b> per strade e gallerie della metropolitana."),
  p("<i>Foto di p. 6</i>: una madre italiana e sua figlia a <b>Ellis Island</b>, nella baia di New York, nel 1908 (Ellis Island era il centro di accoglienza dei migranti)."),
  { t: "box", tipo: "memo", titolo: "Documento (p. 7) · I quartieri italiani in America", righe: [
    "articolo del <b>«Chicago Tribune»</b> del <b>24 luglio 1884</b> su un quartiere italiano di <b>Chicago</b>, vicino a Michigan Avenue",
    "lo descrive come candidato al primo caso di <b>colera</b>, peggiore delle «topaie» di Pechino e Costantinopoli: case piccole e malridotte, due o tre stanze con decine di persone, odori nauseabondi; il peggio non è l'affollamento ma lo <b>sporco</b>",
    "gli italiani sono definiti «creature allegre», tra fisarmoniche, bucce di banana e scacciapensieri, che la sera ascoltano la musica davanti a casa; e il giornalista trova «un mistero» che siano <b>più sani della media</b>",
    "l'immagine dei migranti è tutt'altro che lusinghiera: <b>stereotipi</b> e senso di <b>superiorità</b>, quasi razzismo, degli americani",
  ] },
  { t: "box", tipo: "memo", titolo: "La storia in cifre (pp. 8-9) · Popolazione e migrazioni", righe: [
    "Europa: da <b>188 milioni</b> (1800) a <b>402 milioni</b> (1900), <b>+113%</b>: la popolazione raddoppia in 100 anni",
    "la mortalità cala grazie ai vaccini: il secolo si apre con il vaccino di <b>Edward Jenner</b> contro il vaiolo (<b>1796</b>) e si chiude con quelli di Koch e Pasteur contro <b>tubercolosi (1882), colera (1883), rabbia (1885)</b>; la natalità resta alta nonostante il controllo volontario delle nascite",
    "il peso dell'Europa nel mondo passa da un quinto a un quarto della popolazione mondiale",
    "<b>Stati Uniti</b>: la popolazione aumenta più di <b>10 volte</b> in 100 anni (<b>+1420%</b>), grazie a milioni di immigrati: è l'America settentrionale ad avere la crescita più forte",
    "<b>emigrazione italiana 1884-1913</b>: in tutto <b>11.431.811</b> persone; le mete cambiano da regione a regione (dal Nord soprattutto verso l'Europa, dal Sud soprattutto verso gli Stati Uniti), e questo «regionalismo» si vede ancora nelle comunità italiane all'estero (fonte: F. Fauri, <i>Storia economica delle migrazioni italiane</i>)",
    "negli Stati Uniti gli arrivi sono favoriti dalla richiesta di manodopera; solo nei primi decenni del XX secolo arrivano leggi per limitarli; il grafico mostra gli arrivi per paese 1831-1910 (Italia, Irlanda, Germania, Asia, Russia e Finlandia, Austria-Ungheria)",
  ] },
  { t: "box", tipo: "memo", titolo: "Educazione civica (pp. 10-11) · Le migrazioni internazionali", righe: [
    "le migrazioni sono antiche quanto l'umanità; oggi riguardano <b>più di 250 milioni</b> di persone, che producono più del <b>9%</b> del PIL mondiale: sono una risorsa per i paesi di arrivo (lavoro, cultura) e per quelli di origine (soldi e competenze rimandati a casa)",
    "<b>interne</b> (nello stesso paese, per esempio da una regione povera a una ricca o dalla campagna alla città) o <b>internazionali</b> (attraverso i confini); <b>temporanee</b> (anche stagionali) o <b>definitive</b> (spesso famiglie intere)",
    "motivi: <b>migranti economici</b> (lavoro, vita migliore), ragioni personali, persone costrette a fuggire da guerre e <b>persecuzioni</b>, che possono chiedere il <b>diritto d'asilo</b> e lo status di <b>rifugiati</b>; in aumento i <b>migranti ambientali</b> (siccità, desertificazione, terremoti, esondazioni)",
    "<b>regolari</b> (entrano dopo un controllo alla frontiera) e <b>irregolari</b> (senza visto o con permesso scaduto): più vulnerabili, ricattati dalla criminalità, spesso nelle mani di <b>trafficanti</b> che li costringono a viaggi pericolosi, come la traversata del Mediterraneo su barconi sovraccarichi",
    "<b>Costituzione italiana</b>: <b>art. 10</b>, lo straniero a cui nel suo paese è impedito l'esercizio delle libertà democratiche ha <b>diritto d'asilo</b> (in pratica riconosciuto solo davanti a pericoli gravi come guerre o persecuzioni concrete); <b>art. 16</b>, ogni cittadino è libero di uscire dall'Italia e di rientrare (libertà negata a lungo, per esempio dal fascismo); <b>art. 2</b> diritti umani fondamentali per tutti; <b>art. 3</b> niente discriminazioni per etnia, religione, lingua, condizioni sociali",
    "l'Italia, a lungo paese di emigrazione, è diventata anche paese di <b>immigrazione</b>, ma molti italiani partono ancora per studio e lavoro; la Costituzione (1946-1947) non parla di chi arriva per motivi economici, fenomeno allora trascurabile",
    "<b>xenofobia</b> = paura di chi è diverso e straniero: nasce soprattutto quando gli immigrati vengono da paesi poveri e hanno colore della pelle o religione diversi",
    "<i>foto</i>: Idomeni (Grecia), 19 agosto 2015, centinaia di migranti al confine con la Macedonia del Nord; <i>testo</i> di <b>Igiaba Scego</b> («Internazionale», 2016): viaggiare è impossibile se non sei nato nel paese giusto; servono modi per un <b>viaggio legale</b> e «circolare», in cui chi parte possa anche tornare",
  ] },
  { t: "p", testo: "<i>Fonte: libro pp. 2-11.</i>" },
];
