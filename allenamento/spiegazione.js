// Spiegazione completa: Metodologia dell'allenamento (Scienze motorie), per la verifica scritta.
// Fonte unica: dispensa del prof "ALLENAMENTO dispensa .pdf" (10 pagine), Classroom "Sc motorie 5BEM 26-27", 7/11.
// Copia in ~/Documenti/Scuola/Fonti/Scienze motorie/Dispense prof 2026-27/. Nessun appunto Saber per questa materia.
// Generare con:
//   node genera_doc.js allenamento/spiegazione.js "~/Documenti/Scuola/Fonti/Scienze motorie/Spiegazioni/Spiegazione_metodologia_allenamento.pdf"
const fig = require("./figure");

module.exports = {
  titolo: "Scienze motorie · Metodologia dell'allenamento",
  blocchi: [
    { t: "titolo", testo: "Metodologia dell'allenamento",
      sotto: "spiegazione completa della dispensa del prof (10 pagine) · riquadri gialli = detto semplice · bordo spesso = da sapere · in fondo: domande da verifica" },

    // ---------------------------------------------------------------- 1
    { t: "sez", testo: "1. Che cos'è l'allenamento" },
    { t: "box", tipo: "facile", titolo: "Detto semplice", righe: [
      "Allenarsi vuol dire ripetere con regolarità certi esercizi, così il corpo cambia e diventa più bravo proprio in quello che gli chiedi. Lo scopo è arrivare al massimo della forma <b>il giorno della gara</b>, non un giorno qualsiasi.",
    ] },
    { t: "box", tipo: "memo", titolo: "Definizione", righe: [
      "L'<b>allenamento</b> è la <b>ripetizione sistematica</b> di determinate esercitazioni, che produce <b>modificazioni strutturali, metaboliche e funzionali</b>, più o meno specifiche.",
    ] },
    { t: "p", testo: "<b>Obiettivo:</b> migliorare la prestazione sportiva dell'atleta e portarlo nello <b>stato di forma ottimale</b> proprio nel momento in cui deve affrontare la competizione." },
    { t: "p", testo: "È un <b>processo lungo e complesso</b>, organizzato in modo da agire in modo <b>sistematico e globale</b> sia sul fisico sia sulla mente della persona." },
    { t: "p", testo: "L'allenamento sportivo comprende l'insieme dei lavori che garantiscono:" },
    { t: "es", col: 1, righe: [
      ["•", "una buona salute;"],
      ["•", "un'educazione;"],
      ["•", "uno sviluppo armonioso del corpo;"],
      ["•", "la padronanza della tecnica e della tattica;"],
      ["•", "un alto livello delle qualità specifiche della disciplina praticata."],
    ] },
    { t: "p", testo: "Negli ultimi anni lo <b>studio scientifico</b> dei metodi di allenamento e le <b>conoscenze mediche</b> hanno fatto crescere molte discipline e hanno permesso di battere molti record che sembravano imbattibili ancora a lungo." },
    { t: "p", testo: "<i>Fonte: dispensa p. 1 (con la foto di un gruppo che si allena con pesi e manubri).</i>" },

    // ---------------------------------------------------------------- 2
    { t: "sez", testo: "2. La metodologia dell'allenamento" },
    { t: "box", tipo: "facile", titolo: "Detto semplice", righe: [
      "La metodologia è la \"teoria\" che vale per tutti gli sport: spiega <b>come</b> allenarsi per migliorare. Ma ogni sport chiede cose diverse, quindi prima si studia bene lo sport (il <b>modello di prestazione</b>) e poi si costruisce l'allenamento su misura.",
    ] },
    { t: "box", tipo: "memo", titolo: "Definizione", righe: [
      "La <b>metodologia dell'allenamento</b> fornisce i <b>principi teorici comuni a tutti gli sport</b> e <b>studia i metodi che permettono di elevare le prestazioni individuali in base al tipo di sport e al tipo di gara</b>.",
    ] },
    { t: "p", testo: "Gli obiettivi dell'allenamento cambiano da una disciplina all'altra:" },
    { t: "tab", intest: ["Cosa si cerca di sviluppare", "Esempio della dispensa"], larghezze: ["58%", "42%"], righe: [
      ["<b>fattori condizionali</b>: forza", "sollevamento pesi"],
      ["<b>fattori condizionali</b>: resistenza", "maratona"],
      ["<b>fattori condizionali</b>: velocità", "100 m di atletica"],
      ["<b>regolazione senso-motoria</b> e <b>abilità motorie</b>", "ginnastica artistica"],
      ["<b>fattori cognitivi</b>: capacità strategiche e tattiche", "giochi sportivi di situazione (es. calcio, pallavolo, basket)"],
    ] },
    { t: "box", tipo: "memo", titolo: "Il modello di prestazione", righe: [
      "Quando si costruiscono le capacità e le abilità che servono alla prestazione, bisogna orientarle <b>selettivamente</b>, partendo dalle <b>caratteristiche della disciplina</b>: queste caratteristiche formano il <b>modello di prestazione</b>, il riferimento dell'allenamento.",
      "Si ricava analizzando la prestazione specifica sotto ogni aspetto:",
      "① l'<b>impegno fisiologico</b> (quanto e come lavora l'organismo); ② le <b>caratteristiche del movimento</b>; ③ la <b>situazione</b> in cui si svolge l'attività.",
      "Per l'allenatore è una <b>guida</b>: gli dice quali cambiamenti <b>strutturali, metabolici e funzionali</b> deve provocare nell'atleta.",
    ] },
    { t: "p", testo: "<i>Fonte: dispensa pp. 1-2.</i>" },

    // ---------------------------------------------------------------- 3
    { t: "sez", testo: "3. La base dell'allenamento: l'adattamento" },
    { t: "box", tipo: "facile", titolo: "Detto semplice", righe: [
      "Il corpo vuole stare tranquillo, in equilibrio. Se lo \"disturbi\" con uno sforzo grosso, si stanca; poi, mentre si riprende, si rinforza un po' più di prima, per essere pronto la volta dopo. Questo \"un po' più di prima\" è la <b>supercompensazione</b>, ed è il motivo per cui allenarsi funziona.",
    ] },
    { t: "box", tipo: "memo", titolo: "Da sapere", righe: [
      "La <b>base biologica</b> dell'allenamento è l'<b>adattamento</b>.",
      "<b>Omeostasi</b>: come ogni sistema biologico, il corpo tende a mantenere, con ambiente esterno costante, un <b>equilibrio delle funzioni organiche a riposo</b>.",
    ] },
    { t: "p", testo: "<b>Stimoli normali.</b> Gli stimoli e le sollecitazioni della vita di tutti i giorni alterano un po' l'equilibrio; l'organismo reagisce con i suoi <b>sistemi di regolazione</b> e riporta tutto allo stato normale." },
    { t: "p", testo: "<b>Stimoli intensi o attività insolite.</b> L'equilibrio viene alterato molto e compare un'<b>instabilità dovuta all'affaticamento</b>, che può durare parecchio. In questo caso gli adattamenti successivi:" },
    { t: "es", col: 1, righe: [
      ["•", "<b>aumentano la stabilità</b> dell'organismo;"],
      ["•", "<b>alzano le potenzialità di base</b>;"],
      ["•", "<b>allargano i margini di tolleranza</b> nel caso in cui l'agente stressante si ripresenti."],
    ] },
    { t: "box", tipo: "memo", righe: [
      "Gli adattamenti ottenuti possono avere effetti <b>immediati</b>, <b>permanenti</b> e <b>cumulativi</b> (cioè che si sommano allenamento dopo allenamento).",
    ] },
    { t: "p", testo: "Nella dispensa c'è anche un'immagine di Charles Darwin con una frase sull'evoluzione: a sopravvivere non è la specie più forte né la più intelligente, ma quella <b>più predisposta al cambiamento</b>. Il collegamento: anche l'atleta migliora perché il suo corpo sa <b>adattarsi</b>." },
    { t: "box", tipo: "occhio", titolo: "Occhio", righe: [
      "La frase è molto diffusa con il nome di Darwin, ma nei suoi libri non c'è con queste parole: è una sintesi moderna del suo pensiero. Se la citi, meglio dire \"frase attribuita a Darwin\".",
    ] },

    { t: "sez", testo: "3.1 La supercompensazione" },
    { t: "box", tipo: "memo", titolo: "Definizione", righe: [
      "La <b>supercompensazione</b> è il processo per cui, a uno <b>stimolo allenante di forza adeguata</b>, l'organismo risponde con una <b>reazione costruttiva o ricostruttiva che supera il livello di prestazione che c'era prima dello stimolo</b>.",
      "È il processo fondamentale che riassume l'adattamento: è la capacità di affrontare gli agenti stressanti con <b>risposte di adattamento intense</b>. Il corpo non si limita a <b>\"riparare il danno subito\"</b>, ma si prepara ad affrontare con <b>difese più forti</b> il ritorno dello stesso stimolo.",
    ] },
    { t: "p", testo: "<b>Il grafico carico – tempo – livello di prestazione</b> (dispensa pp. 2-3) mostra cosa succede dopo <b>una</b> seduta:" },
    { t: "p", testo: fig.supercompensazione() },
    { t: "tab", intest: ["Fase", "Cosa succede"], larghezze: ["28%", "72%"], righe: [
      ["<b>Livello iniziale</b> (L1)", "il livello di prestazione prima dell'allenamento."],
      ["<b>Carico → Dispendio</b>", "durante la seduta (volume e intensità degli esercizi) le capacità funzionali <b>si riducono</b> a causa dell'allenamento: è la fatica. La curva scende fino al punto più basso (EP)."],
      ["<b>Ristoro</b> (recupero)", "le capacità funzionali non sono ancora del tutto ripristinate: è il <b>periodo di recupero</b>, la curva risale."],
      ["<b>Supercompensazione</b>", "la curva supera il livello iniziale: è l'<b>effetto dell'allenamento</b> e il <b>momento giusto per riallenarsi</b>."],
      ["<b>Ritorno al livello iniziale</b>", "se lo stimolo <b>non viene rinnovato</b>, l'organismo torna ai livelli di prima dell'allenamento."],
    ] },
    { t: "p", testo: "<b>Ripetere lo stimolo al momento giusto</b> (cioè durante la supercompensazione) permette, allenamento dopo allenamento, di migliorare la prestazione rispetto al livello iniziale: ogni seduta parte da un gradino più alto (dispensa p. 3)." },
    { t: "p", testo: fig.scalini() },

    { t: "sez", testo: "3.2 Quando dare il carico successivo" },
    { t: "box", tipo: "facile", titolo: "Detto semplice", righe: [
      "Se ti alleni di nuovo quando sei ancora stanco, scendi sempre di più. Se aspetti troppo, il corpo \"si dimentica\" dello stimolo e torni al punto di partenza. Bisogna colpire nel momento in cui sei appena sopra il livello di prima.",
    ] },
    { t: "p", testo: "Una <b>distribuzione sbagliata dei carichi</b> può rendere l'allenamento <b>inutile</b> o perfino <b>dannoso</b>: per questo bisogna studiare bene <b>quando</b> collocare i carichi nel tempo." },
    { t: "p", testo: fig.recupero() },
    { t: "tab", intest: ["Recupero", "Risultato"], larghezze: ["30%", "70%"], righe: [
      ["<b>troppo breve</b> (stimolo troppo presto)", "manca il tempo per recuperare: la curva delle prestazioni <b>scende</b>, il rendimento diminuisce (grafico b)."],
      ["<b>troppo lungo</b> (stimolo troppo lontano)", "non ci sono adattamenti, perché l'organismo <b>\"perde la memoria\"</b> dello stimolo: nessun cambiamento (grafico a)."],
      ["<b>giusto</b>", "lo stimolo arriva nella supercompensazione: il rendimento <b>cresce</b> (grafico c)."],
    ] },

    { t: "sez", testo: "3.3 L'eterocronismo" },
    { t: "box", tipo: "memo", titolo: "Definizione", righe: [
      "I <b>tempi con cui compaiono gli adattamenti</b> biologici sono <b>diversi</b> secondo il tipo di adattamento: alcuni hanno una supercompensazione abbastanza rapida, altri diventano significativi solo dopo molti giorni. Questa dinamica si chiama <b>ETEROCRONISMO</b> (dal greco: \"tempi diversi\"), e conoscerla è fondamentale per programmare l'allenamento.",
    ] },
    { t: "p", testo: "Eterocronismi dei principali meccanismi energetici (tabella della dispensa p. 4):" },
    { t: "tab", intest: ["Funzione biologica", "Indirizzo allenante", "Tempo di supercompensazione", "Tempo di \"ricordo\""], righe: [
      ["Fosfocreatina", "forza-velocità", "circa 30 min", "— (non indicato)"],
      ["Metabolismo del glicogeno", "resistenza", "2-3 ore", "7-10 giorni"],
      ["Metabolismo delle proteine", "trofismo muscolare (crescita del muscolo)", "36-48 ore", "20-30 giorni"],
      ["Enzimi del ciclo di Krebs", "potenza aerobica", "— (non indicato)", "20-40 giorni"],
    ] },
    { t: "box", tipo: "facile", titolo: "Come si legge", righe: [
      "<b>Supercompensazione</b> = dopo quanto tempo quella funzione è già \"più forte di prima\". <b>Ricordo</b> = per quanto tempo il corpo conserva l'adattamento se non si allena: oltre, \"perde la memoria\" dello stimolo.",
      "Esempio: il lavoro sulle proteine (massa muscolare) dà effetto dopo 36-48 ore e il corpo lo conserva per 20-30 giorni.",
    ] },

    { t: "sez", testo: "3.4 L'esempio dell'abbronzatura" },
    { t: "p", testo: "La dispensa (p. 4) spiega la sequenza <b>stress → reazione → adattamento</b> con l'abbronzatura:" },
    { t: "tab", intest: ["Allenamento", "Abbronzatura"], larghezze: ["35%", "65%"], righe: [
      ["stato di riposo", "pelle bianca, \"a riposo\""],
      ["agente stressante (stimolo)", "i raggi del sole, uno stimolo molto forte"],
      ["fatica: la capacità cala", "la pelle diventa rossa e sensibile: la resistenza diminuisce"],
      ["recupero + stimolo ripetuto", "dopo il giusto recupero si torna al sole"],
      ["adattamento (supercompensazione)", "la pelle crea una \"difesa al sole\": il colore bruno, cioè l'abbronzatura"],
      ["stimolo non ripetuto", "il corpo torna piano piano allo stato iniziale, con il colore roseo naturale"],
    ] },
    { t: "p", testo: "Perché l'effetto sia <b>ottimale e stabile</b>, lo stimolo deve avere le giuste caratteristiche di <b>intensità, durata, volume e densità</b> (sezione 4)." },
    { t: "p", testo: "<i>Fonte: dispensa pp. 2-4.</i>" },

    // ---------------------------------------------------------------- 4
    { t: "sez", testo: "4. Gli stimoli dell'allenamento" },
    { t: "box", tipo: "facile", titolo: "Detto semplice", righe: [
      "Lo stimolo è l'esercizio. Per descriverlo bastano quattro domande: <b>quanto forte</b> (intensità), <b>quanto dura ogni ripetizione</b> (durata), <b>quanto lavoro in tutto</b> (volume), <b>quanto riposo tra una ripetizione e l'altra</b> (densità).",
    ] },
    { t: "p", testo: "Gli stimoli dell'allenamento sono gli <b>esercizi fisici o sportivi</b>: sono il <b>mezzo con cui si somministra il carico fisico</b>. Ogni stimolo si descrive con quattro parametri:" },
    { t: "tab", intest: ["Parametro", "Che cos'è", "Come si misura"], larghezze: ["17%", "50%", "33%"], righe: [
      ["<b>Intensità</b>", "la <b>forza del singolo stimolo</b>: l'impegno richiesto", "velocità media, tempo impiegato, distanza percorsa, resistenza superata"],
      ["<b>Durata</b>", "quanto dura l'azione del <b>singolo stimolo</b> motorio o di una <b>serie</b> di stimoli", "tempo o distanza percorsa"],
      ["<b>Volume</b>", "la durata complessiva o il <b>numero di stimoli nella seduta</b>", "tempo o distanza percorsa"],
      ["<b>Densità</b>", "il <b>rapporto tra stimoli e tempi di recupero</b> in un unico blocco di allenamento", "valori di tempo o percentuali"],
    ] },
    { t: "box", tipo: "facile", titolo: "Esempio (inventato per capire)", righe: [
      "Seduta di 6 × 200 m in 35 s con 2 min di recupero: <b>intensità</b> = correre i 200 m in 35 s; <b>durata</b> = 35 s per ripetizione; <b>volume</b> = 6 ripetizioni, cioè 1200 m; <b>densità</b> = 35 s di lavoro ogni 2 min di recupero.",
    ] },
    { t: "p", testo: "<i>Fonte: dispensa pp. 4-5.</i>" },

    // ---------------------------------------------------------------- 5
    { t: "sez", testo: "5. I meccanismi energetici" },
    { t: "box", tipo: "facile", titolo: "Detto semplice", righe: [
      "Il muscolo ha una sola \"moneta\" per pagare il movimento: l'<b>ATP</b>. Ne ha poca, quindi deve ricaricarla di continuo con tre \"caricabatterie\": uno <b>velocissimo ma piccolissimo</b> (alattacido, ~10 s), uno <b>medio che lascia scorie</b> (lattacido, poco meno di 1 min), uno <b>lento ma quasi infinito</b> che usa l'ossigeno (aerobico).",
    ] },
    { t: "p", testo: "Dal punto di vista fisiologico, gli obiettivi dell'allenamento si raggiungono con esercitazioni che sviluppano le qualità richieste in quel momento. Per sapere <b>a quale intensità</b> e <b>per quanto tempo</b> lavorare per stimolare un certo sistema energetico si usa il <b>grafico intensità – tempo – potenza erogata</b>, che mostra quando entra in funzione ogni sistema in base alla <b>durata</b> e all'<b>intensità</b> dello sforzo." },
    { t: "p", testo: fig.meccanismi() },
    { t: "p", testo: "Legenda della dispensa: <b>linea continua</b> = anaerobico alattacido (demolizione del CP), <b>puntini</b> = anaerobico lattacido (glicolisi anaerobica), <b>tratteggio</b> = aerobico. All'inizio c'è un brevissimo tratto di demolizione dell'ATP già presente nel muscolo." },

    { t: "sez", testo: "5.1 L'ATP e le reazioni" },
    { t: "box", tipo: "memo", titolo: "Da sapere", righe: [
      "L'<b>ATP</b> (<b>adenosin-tri-fosfato</b>) è l'<b>unica molecola energetica che il muscolo può usare</b>. I tre sistemi energetici servono a produrla (sintetizzarla).",
      "<b>Consumo dell'energia pronta</b>: $\\text{ATP} \\rightarrow \\text{ADP} + \\text{P} + \\text{ENERGIA}$",
      "L'energia è racchiusa nel <b>legame chimico</b> tra la molecola di adenosina e il fosfato: quando il legame si rompe, l'ATP perde un fosfato, diventa ADP e libera energia, usata dai muscoli. L'energia estratta dagli alimenti ricarica poi le scorte di ATP (ADP + P → ATP).",
    ] },
    { t: "tab", intest: ["Sistema", "Reazione (come nella dispensa)"], larghezze: ["35%", "65%"], righe: [
      ["anaerobico alattacido", "$\\text{CP} \\rightarrow \\text{ATP} + \\text{C} + \\text{P}$ <br>(il CP si ricostruisce poi attraverso il sistema aerobico)"],
      ["anaerobico lattacido", "$\\text{glucosio} \\rightarrow \\text{ATP} + \\text{acido lattico}$"],
      ["aerobico", "$\\text{zuccheri/grassi} + \\text{O}_2 \\rightarrow \\text{ATP} + \\text{H}_2\\text{O} + \\text{CO}_2$"],
    ] },
    { t: "box", tipo: "occhio", titolo: "Occhio alla reazione del CP", righe: [
      "La dispensa scrive \"CP = ATP + C + P\", che è una scrittura semplificata. Il senso: il <b>creatinfosfato</b> (CP) si spezza in <b>creatina</b> (C) e <b>fosfato</b> (P) e la sua energia serve a rifare ATP. Scritta per bene sarebbe $\\text{CP} + \\text{ADP} \\rightarrow \\text{ATP} + \\text{C}$. In verifica va bene la forma della dispensa; la frase \"(attraverso il sistema aerobico)\" si riferisce alla <b>ricostruzione</b> del CP dopo lo sforzo.",
    ] },

    { t: "sez", testo: "5.2 I tre sistemi uno per uno" },
    { t: "box", tipo: "memo", titolo: "Anaerobico alattacido", righe: [
      "È il <b>primo</b> ad attivarsi. Usa il <b>creatinfosfato (CP)</b>, una molecola capace di accumulare energia.",
      "Quando durante l'esercizio l'ATP comincia a consumarsi, il CP si scinde e passa la sua energia all'ATP, che così resta a un <b>livello costante</b> nel muscolo.",
      "Il CP si <b>ricostruisce a sforzo finito</b>, a spese del meccanismo <b>aerobico</b>.",
      "Dura <b>pochi secondi (circa 10\")</b> perché le riserve di CP nel muscolo sono limitate, ma dà <b>grande potenza</b>.",
      "Lavora <b>senza ossigeno</b> (anaerobico) e <b>senza accumulo di acido lattico</b> (alattacido).",
    ] },
    { t: "box", tipo: "memo", titolo: "Anaerobico lattacido", righe: [
      "Entra in gioco quando lo sforzo <b>continua nel tempo ad alta intensità</b>.",
      "Produce ATP scindendo il <b>glucosio</b> conservato nel muscolo come <b>glicogeno</b>.",
      "La scissione avviene <b>senza ossigeno</b> (non c'è tempo di trasportarlo) ed è quindi <b>incompleta</b>: resta un prodotto intermedio, l'<b>acido lattico</b>.",
      "L'acido lattico <b>inibisce</b> la contrazione: l'atleta deve rallentare o fermarsi.",
      "Rispetto all'alattacido ha <b>meno potenza</b> e <b>più capacità</b>: prestazioni meno intense ma più lunghe, <b>poco meno di 1 minuto</b>.",
    ] },
    { t: "box", tipo: "memo", titolo: "Aerobico", righe: [
      "Lavora quando l'attività è di <b>intensità minore</b> e c'è <b>ossigeno</b>.",
      "Il glucosio o i grassi vengono \"distrutti\" <b>completamente</b>: si ottengono energia, <b>acqua</b> e <b>anidride carbonica</b>.",
      "Permette sforzi di <b>lunga durata</b> ma di intensità non molto alta: <b>molta capacità e poca potenza</b>.",
    ] },
    { t: "box", tipo: "memo", titolo: "Capacità e potenza", righe: [
      "Ogni sistema energetico si divide in due aspetti:",
      "<b>Capacità</b> = la <b>quantità di energia</b> che il sistema può fornire <b>nel tempo</b> (quanto a lungo dura: il \"serbatoio\").",
      "<b>Potenza</b> = la <b>quantità di energia</b> che il sistema può fornire <b>nell'unità di tempo</b> (quanto velocemente la dà: il \"rubinetto\").",
    ] },
    { t: "p", testo: "<b>Riassunto da imparare a confronto:</b>" },
    { t: "tab", intest: ["", "Alattacido", "Lattacido", "Aerobico"], righe: [
      ["Ossigeno", "no", "no", "sì"],
      ["Combustibile", "creatinfosfato (CP)", "glucosio (glicogeno muscolare)", "zuccheri e grassi"],
      ["Prodotti", "creatina e fosfato", "acido lattico", "acqua e anidride carbonica"],
      ["Durata", "circa 10\"", "poco meno di 1 minuto", "lunga durata"],
      ["Potenza", "<b>grande</b>", "minore", "poca"],
      ["Capacità", "piccola (riserve limitate)", "maggiore", "<b>molta</b>"],
      ["Linea nel grafico", "continua", "puntini", "tratteggio"],
      ["Sport tipo (esempi miei)", "100 m, salto, lancio", "400 m", "maratona, ciclismo su strada"],
    ] },
    { t: "box", tipo: "occhio", titolo: "Occhio ai numeri", righe: [
      "Il testo dice <b>circa 10\"</b> per l'alattacido, ma nel grafico la curva del CP scende fino a circa 30-35 s, perché il CP continua a contribuire, sempre meno, anche dopo i primi secondi. In verifica scrivi il valore del testo: <b>circa 10\"</b> a piena potenza.",
    ] },

    { t: "sez", testo: "5.3 La frequenza cardiaca per controllare l'allenamento" },
    { t: "p", testo: "La <b>frequenza cardiaca</b> e quella <b>respiratoria</b> crescono in proporzione allo sforzo fisico: a uno sforzo massimale corrispondono frequenze massimali, e viceversa. Per questo il <b>controllo della frequenza cardiaca</b> (in pulsazioni al minuto, <b>pp/1'</b>) è il metodo <b>più sicuro e più facile</b> per controllare l'allenamento." },
    { t: "p", testo: "I valori di riferimento sono <b>del tutto individuali</b>: dipendono, tra l'altro, dallo <b>stato di salute</b>, dallo <b>stato di allenamento</b> e dall'<b>età</b>." },
    { t: "box", tipo: "memo", titolo: "Formula empirica", righe: [
      "$$\\text{FC}_{max} = 220 - \\text{età}$$",
      "Per sapere la frequenza giusta durante un esercizio, si prende la <b>percentuale di sforzo</b> richiesta da quell'esercizio: $\\text{FC}_{allenamento} = \\%\\ \\text{sforzo} \\times \\text{FC}_{max}$.",
    ] },
    { t: "p", testo: "<b>Tabella delle zone di frequenza cardiaca</b> (dispensa p. 8):" },
    { t: "tab", intest: ["Zona", "% FCmax", "Effetti", "Consigliato per", "Durata"], larghezze: ["14%", "11%", "45%", "18%", "12%"], righe: [
      ["<b>5</b> Massima intensità", "90-100%", "intensità altissima; migliora la prestazione massima, la velocità e la velocità massima di sprint", "resistenza anaerobica, potenza muscolare", "0-2 min"],
      ["<b>4</b> Zona anaerobica", "80-89%", "migliora la resistenza alle alte velocità e le prestazioni massime; alza la propria <b>soglia anaerobica</b>", "allenamento della potenza, miglioramento delle massime prestazioni", "2-10 min"],
      ["<b>3</b> Zona aerobica", "70-79%", "migliora la condizione aerobica e ritarda la fatica da acido lattico; dilata i vasi sanguigni, aumenta la capacità polmonare, rinforza il cuore → allenamenti più lunghi", "resistenza", "10-40 min"],
      ["<b>2</b> Controllo del peso", "60-69%", "il corpo usa meglio grassi e carboidrati come fonti di energia; prepara ad allenamenti più intensi", "dimagrimento", "40-80 min"],
      ["<b>1</b> Intensità moderata", "50-59%", "migliora la circolazione, aiuta ad avere un cuore sano e a recuperare dopo allenamenti intensi", "riscaldamento e defaticamento", "a lungo"],
      ["<b>0</b> Riposo", "&lt; 50%", "riposo", "—", "molto a lungo"],
    ] },
    { t: "box", tipo: "passi", titolo: "Esempio svolto: ragazzo di 18 anni", righe: [
      "$\\text{FC}_{max} = 220 - 18 = 202$ pp/1'",
      "Zona 3 (aerobica, 70-79%): $0{,}70 \\times 202 \\approx 141$ e $0{,}79 \\times 202 \\approx 160$ → <b>141-160 pp/1'</b>",
      "Zona 2: 121-139 pp/1' · Zona 4: 162-180 pp/1' · Zona 5: 182-202 pp/1' · Zona 1: 101-119 pp/1'",
    ] },
    { t: "p", testo: "<i>Fonte: dispensa pp. 5-8.</i>" },

    // ---------------------------------------------------------------- 6
    { t: "sez", testo: "6. La programmazione" },
    { t: "box", tipo: "facile", titolo: "Detto semplice", righe: [
      "Programmare è fare il piano: <b>cosa</b> voglio ottenere, <b>con cosa</b> e <b>in quanto tempo</b>. Il piano grande (la stagione) si spezza in pezzi sempre più piccoli, come anno → mesi → settimane → giorni: macrociclo → mesociclo → microciclo → seduta.",
    ] },
    { t: "box", tipo: "memo", titolo: "Definizione", righe: [
      "<b>Programmare</b> significa esprimere ciò che si vuole fare, fissare gli <b>obiettivi</b>, i <b>mezzi</b> e il <b>tempo</b> necessario per raggiungerli.",
    ] },
    { t: "p", testo: "Nel distribuire i carichi di lavoro contano due <b>principi fondamentali dell'insegnamento</b>:" },
    { t: "tab", larghezze: ["22%", "78%"], righe: [
      ["<b>Progressione</b>", "gli esercizi sono all'inizio <b>facili</b>, sia come impegno fisico (condizionale) sia come coordinazione, e diventano <b>difficili poco alla volta</b>."],
      ["<b>Adeguatezza</b>", "gli esercizi sono <b>adatti agli allievi</b>: né troppo difficili né troppo facili."],
    ] },
    { t: "p", testo: "<b>Quanto dura una programmazione:</b>" },
    { t: "tab", intest: ["Tipo di pianificazione", "Durata"], righe: [
      ["a <b>lunghissimo termine</b>", "tutta la vita sportiva dell'atleta"],
      ["<b>poliennale</b>", "qualche anno, ad esempio un <b>quadriennio olimpico</b>"],
      ["<b>annuale</b> (stagionale)", "una stagione"],
    ] },
    { t: "box", tipo: "memo", titolo: "Periodizzazione", righe: [
      "La <b>periodizzazione</b> stabilisce come, in un periodo relativamente <b>breve</b> (un anno, qualche mese), i carichi cambiano ed evolvono in base agli <b>obiettivi fissati</b> e allo <b>sviluppo delle caratteristiche di ogni atleta</b>, dando una <b>collocazione nel tempo</b> a tutti i parametri dell'allenamento.",
      "L'obiettivo della pianificazione ad alto livello è arrivare ai <b>migliori risultati nel momento giusto</b>: quel momento coincide con lo <b>stato di forma sportiva</b>, il risultato di tutto il processo di preparazione.",
    ] },
    { t: "p", testo: "<b>Livelli di struttura</b> (tabella colorata della dispensa p. 9, dal più grande al più piccolo):" },
    { t: "tab", intest: ["Livello", "Durata", "Che cos'è"], larghezze: ["18%", "26%", "56%"], righe: [
      ["<b>Megaciclo</b>", "2 o 3 stagioni sportive", "solo nella tabella: il livello più ampio"],
      ["<b>Macrociclo</b>", "una stagione sportiva (in un anno ce ne possono essere uno o più)", "una <b>grande tappa della preparazione</b>, che di solito si chiude con una <b>competizione importante</b>; è di solito la massima unità di tempo della programmazione"],
      ["<b>Mesociclo</b>", "da 3 a 6 settimane (testo) · da 2 a 6 settimane (tabella)", "periodo intermedio in cui si divide il macrociclo; <b>tappa relativamente completa</b> che sviluppa <b>una qualità o un'attitudine particolare</b>"],
      ["<b>Microciclo</b>", "da 3-4 a 10-14 giorni; il più comune è di <b>7 giorni</b>", "un <b>gruppo di sedute</b> su più giorni che affronta un problema corrispondente a una tappa della preparazione"],
      ["<b>Seduta</b>", "un allenamento (o una partita)", "l'<b>unità fondamentale</b> della programmazione"],
    ] },
    { t: "p", testo: "<b>Il macrociclo.</b> È una grande tappa della preparazione che di solito finisce con una competizione importante. Secondo lo sport e la disciplina, in un anno ci possono essere <b>uno o più macrocicli</b>." },
    { t: "p", testo: "<b>Il mesociclo.</b> Per organizzare, seguire e controllare meglio lo sviluppo della condizione fisica e della forma, il macrociclo si divide in <b>mesocicli</b>, periodi intermedi di preparazione (formazioni strutturali del processo di allenamento) lunghi da <b>tre a sei settimane</b>. Ogni mesociclo è una <b>tappa relativamente completa</b> che assicura lo sviluppo di <b>una qualità o di un'attitudine particolare</b>. Il tipo di mesociclo cambia secondo gli <b>obiettivi a breve termine</b> e l'<b>indirizzo prevalente</b> dell'allenamento." },
    { t: "p", testo: "<b>Il microciclo.</b> Gli obiettivi di un mesociclo si raggiungono combinando più microcicli: ognuno può lavorare su <b>una</b> delle qualità obiettivo, oppure fare una <b>preparazione integrale</b> (tutte insieme). Un microciclo è un <b>gruppo di sedute distribuite su più giorni</b>, pensato per affrontare nel suo insieme un problema che corrisponde a una tappa della preparazione. Dura da <b>3-4 a 10-14 giorni</b>, ma il più frequente è quello da <b>7 giorni</b>, perché si adatta meglio al ritmo di vita degli atleti." },
    { t: "box", tipo: "occhio", titolo: "Occhio: la dispensa dà due durate per il mesociclo", righe: [
      "Nel testo (p. 9) il mesociclo dura da <b>3 a 6 settimane</b>; nella tabella colorata della stessa pagina da <b>2 a 6</b>. Nel testo, poi, il macrociclo è \"la massima espressione temporale\", mentre la tabella mette sopra anche il <b>megaciclo</b> (2-3 stagioni). In verifica conviene usare il testo (3-6 settimane) e, se serve, citare il megaciclo come livello più ampio della tabella. Se puoi, chiedi al prof quale valore vuole.",
    ] },

    { t: "sez", testo: "6.1 La seduta di allenamento" },
    { t: "p", testo: "La singola seduta è l'<b>unità fondamentale</b> della programmazione. Ogni seduta ha un <b>obiettivo specifico</b> e contiene anche una serie di esercitazioni \"<b>parallele</b>\" (di contorno). Si divide in <b>tre parti</b>:" },
    { t: "tab", intest: ["Parte", "A cosa serve"], larghezze: ["26%", "74%"], righe: [
      ["<b>1. Riscaldamento</b> (attivazione)", "va adattato allo sforzo che verrà dopo; \"scalda\" i muscoli e prepara l'allievo sia <b>fisiologicamente</b> sia <b>psicologicamente</b>."],
      ["<b>2. Fase centrale</b>", "il <b>lavoro principale</b>: l'esercitazione che sviluppa l'obiettivo specifico con stimoli precisi."],
      ["<b>3. Defaticamento</b>", "si torna <b>piano piano allo stato di riposo</b> con esercizi defaticanti e rilassanti, per smaltire la fatica in modo attivo."],
    ] },
    { t: "p", testo: "<i>Fonte: dispensa pp. 8-10.</i>" },

    // ---------------------------------------------------------------- 7
    { t: "salto" },
    { t: "sez", testo: "7. Domande tipiche da verifica scritta" },
    { t: "p", testo: "Prova a rispondere a parole tue, poi controlla la sezione indicata." },
    { t: "es", col: 1, righe: [
      ["1", "Dai la definizione di allenamento e indicane l'obiettivo. (§1)"],
      ["2", "Che cos'è la metodologia dell'allenamento? Fai un esempio di sport per ogni tipo di obiettivo (condizionale, senso-motorio, cognitivo). (§2)"],
      ["3", "Che cos'è il modello di prestazione e come si ricava? (§2)"],
      ["4", "Spiega omeostasi e adattamento. Che effetti possono avere gli adattamenti? (§3)"],
      ["5", "Definisci la supercompensazione e descrivi le fasi del grafico carico-tempo-livello di prestazione. (§3.1)"],
      ["6", "Cosa succede se il carico successivo arriva troppo presto o troppo tardi? (§3.2)"],
      ["7", "Che cos'è l'eterocronismo? Fai due esempi con i tempi della tabella. (§3.3)"],
      ["8", "Spiega l'esempio dell'abbronzatura collegandolo all'allenamento. (§3.4)"],
      ["9", "Quali sono i parametri dello stimolo? Definiscili e di' come si misurano. (§4)"],
      ["10", "Che cos'è l'ATP e perché è importante? Scrivi la reazione del suo consumo. (§5.1)"],
      ["11", "Descrivi i tre meccanismi energetici: combustibile, ossigeno, prodotti, durata, potenza e capacità. (§5.2)"],
      ["12", "Differenza tra capacità e potenza di un sistema energetico. (§5.2)"],
      ["13", "Perché si usa la frequenza cardiaca per controllare l'allenamento? Calcola la FCmax e la zona aerobica per un 18enne. (§5.3)"],
      ["14", "Cosa significa programmare? Spiega i principi di progressione e adeguatezza. (§6)"],
      ["15", "Che cos'è la periodizzazione? Descrivi macrociclo, mesociclo, microciclo con le durate. (§6)"],
      ["16", "Quali sono le tre parti di una seduta di allenamento e a cosa servono? (§6.1)"],
    ] },
    { t: "box", tipo: "occhio", titolo: "Riepilogo dei punti dubbi della dispensa", righe: [
      "p. 6: la reazione del CP è scritta in forma semplificata (\"CP = ATP + C + P\") e c'è un refuso: \"aeobico\" → <b>aerobico</b>.",
      "pp. 5-6: alattacido \"circa 10\"\" nel testo, ma nel grafico la curva del CP arriva a circa 30-35 s.",
      "p. 9: mesociclo 3-6 settimane nel testo e 2-6 nella tabella; il megaciclo compare solo nella tabella.",
      "p. 2: la frase dell'immagine è attribuita a Darwin ma non è una sua citazione testuale.",
    ] },
  ],
};
