// Verga, parte G: La Lupa (libro pp. 143-147 e proposta di analisi pp. 480-481; doppie 78-80 e 247). Parafrasi nel docx.
const facile = (...righe) => ({ t: "box", tipo: "facile", titolo: "Detto semplice", righe });
const memo = (titolo, ...righe) => ({ t: "box", tipo: "memo", titolo, righe });

module.exports = [
  { t: "sez", testo: "8 · La Lupa (Vita dei campi) (pp. 143-147, 480-481)" },
  memo("Scheda",
    "pubblicata il <b>15 febbraio 1880</b> sulla «Rivista nuova di scienze, lettere e arti», poi in <i>Vita dei campi</i> (1880); riduzione teatrale dal 1891, pubblicata nel <b>1896</b>",
  ),
  facile("La <b>gnà Pina</b>, detta «la Lupa» perché non è mai sazia, si innamora del giovane <b>Nanni</b>, che però vuole sua figlia <b>Maricchia</b>. Lei gliela dà in sposa per stargli vicino, e alla fine lo seduce. Nanni prova in tutti i modi a liberarsene (brigadiere, prete, penitenze), poi la minaccia di morte. Lei va da lui lo stesso: lui prende la <b>scure</b>."),
  memo("La trama",
    "ritratto: alta, magra, pallida «come se avesse sempre addosso la malaria», occhi grandi, labbra fresche e rosse «che vi mangiavano»; non più giovane",
    "detta la Lupa perché «non era sazia giammai — di nulla»; le donne si fanno la croce; va «sola come una cagnaccia», con l'andare della «lupa affamata»; occhi «da satanasso»; non va mai in chiesa; padre Angiolino ha «perso l'anima» per lei",
    "<b>Maricchia</b>, la figlia, piange: nessuno la sposerà perché è figlia della Lupa, pur avendo la sua «roba» e la sua terra",
    "si innamora di <b>Nanni</b>, tornato da soldato, mentre mietono nei campi del notaio: lavora senza fermarsi pur di stargli dietro; «Te voglio! Te che sei bello come il sole, e dolce come il miele»; lui ride: vuole la figlia, «che è zitella»",
    "a ottobre, al frantoio, gli offre Maricchia con la roba del padre e la propria casa, riservandosi un <b>cantuccio</b> in cucina; Maricchia non lo vuole, la madre la prende per i capelli: «Se non lo pigli, ti ammazzo!»",
    "la Lupa sembra calmarsi («il diavolo quando invecchia si fa eremita»); il genero ride dei suoi occhi e si segna con l'abitino della Madonna; lei lavora nei campi «proprio come un uomo», con ogni vento e stagione",
    "nell'ora calda «fra vespero e nona», in cui non va in giro «femmina buona», gli porta il vino e lo seduce; lui la caccia («Andatevene!»), ma poi va ad aspettarla",
    "Maricchia, gelosa (ora ama il marito), la chiama «scellerata», «ladra» e la denuncia al <b>brigadiere</b>; Nanni chiede la galera pur di non vederla («la tentazione dell'inferno»); la Lupa: la casa è sua, non se ne va",
    "Nanni, colpito da un <b>calcio di mulo</b>, sta per morire; il parroco non gli porta il Signore finché la Lupa non esce di casa; lei se ne va, lui si confessa; guarito, il diavolo torna a tentarlo",
    "tenta di tutto: messe per le anime del Purgatorio, parroco, brigadiere, a Pasqua la <b>penitenza</b> di strisciare la lingua per sei palmi sul sagrato; poi: «se tornate a cercarmi... vi ammazzo!»; lei: «Ammazzami, ché non me ne importa; ma senza di te non voglio starci»",
    "finale: la vede venire tra i seminati, stacca la <b>scure</b> dall'olmo; lei non arretra né abbassa gli occhi, avanza con le mani piene di <b>papaveri rossi</b>, «mangiandoselo con gli occhi neri»; Nanni balbetta «malanno all'anima vostra!» (finale aperto: il colpo non si racconta)",
  ),
  memo("Analisi (pp. 146, 480-481)",
    "<b>le dicerie</b>: il soprannome lo inventa il villaggio per marchiare ed escludere una donna diversa e temuta; bellezza ridotta ai dettagli provocanti (seno, occhi, labbra); andatura <b>randagia</b> da bestia; campo semantico della <b>fame</b> (all'inizio e nel finale) = desiderio insaziabile",
    "<b>il diavolo</b>: le si attribuisce un potere diabolico; né religione né legge proteggono; occhi «da satanasso», «da spiritata» (<b>spiritato</b>, lat. <i>spiritus</i> = posseduto dal demonio; in senso figurato agitato); scongiuri: croce, abitino della Madonna",
    "<b>lo sguardo che ammalia</b>: tutto passa dagli sguardi; occhi di lei fissi e neri «come il carbone», quelli di Nanni «imbambolati», vorrebbe strapparseli; nel finale lei lo sfida con gli occhi",
    "<b>due parti</b>: prima Nanni ride e rifiuta; dalla seduzione nell'aia diventa debole e dipendente: singhiozza, supplica, chiede aiuto a tutti; alla fine la scure è meno pericolosa degli occhi di lei",
    "come i «<b>maledetti</b>» romantici: alone eroico e destino tragico; ostinata, sceglie e decide, se ne va fiera («riannodando le trecce superbe») ma torna sempre; non teme scongiuri né brigadiere; la morte la trova in piedi",
    "<b>condanna della gente</b>: infrange le norme e i vincoli familiari; in un sistema <b>patriarcale</b> il desiderio libero di una donna è inammissibile, quello di un uomo si giustifica",
    "<b>impersonalità e ideologia</b>: voce interna al villaggio, proverbi («fra vespero e nona...»); ma, a differenza di <i>Rosso Malpelo</i>, qui lo sguardo di Verga non si distingue da quello del paese: nessun fatto smentisce il pregiudizio; condivide il misto di <b>attrazione e paura</b> per la sessualità femminile, tra leggenda e stregoneria",
    "confronto contemporaneo: <b>Concita De Gregorio</b>, <i>Turandot</i> (in <i>Cosa pensano le ragazze</i>, 2016): Clara, conduttrice a Palermo di un programma sul sesso, mette a tacere le battute dei colleghi; a differenza della Lupa reagisce ai pregiudizi e si fa rispettare",
  ),
];
