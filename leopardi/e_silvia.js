// Leopardi, parte E: A Silvia (libro pp. 63-69; OCR pagine 61-67). Testo completo e parafrasi nel docx
// Fonti/Italiano/Spiegazioni/Leopardi e Verga - parafrasi commento figure.docx.
const facile = (...righe) => ({ t: "box", tipo: "facile", titolo: "Detto semplice", righe });
const memo = (titolo, ...righe) => ({ t: "box", tipo: "memo", titolo, righe });

module.exports = [
  { t: "sez", testo: "6 · A Silvia (pp. 63-69)" },
  memo("Scheda",
    "scritta a <b>Pisa</b> il <b>19-20 aprile 1828</b>, in due giorni; <b>canti pisano-recanatesi</b>; pubblicata nel <b>1831</b>",
    "Silvia è forse <b>Teresa Fattorini</b>, figlia del cocchiere di casa Leopardi, morta di <b>tubercolosi</b> a 21 anni nel <b>1818</b>; negli <i>Appunti e Ricordi</i> (1819, progetto di romanzo autobiografico) Leopardi dice di conoscerla poco, ma di sentire la sua morte simile al proprio destino; lo colpivano il suo <b>canto</b> udito dalle finestre e la famiglia che cenava allegramente mentre lei stava male; l'identificazione non è indispensabile: la morte della ragazza serve a riflettere sulle <b>illusioni</b> e sul destino dell'uomo",
    "metro: <b>prima canzone libera</b> dei <i>Canti</i> (poi detta «leopardiana»): endecasillabi e settenari senza schema, rime libere; <b>sei strofe</b> di lunghezza variabile; unico elemento fisso: l'ultimo verso di ogni strofa è un <b>settenario</b> che rima con un verso precedente; i versi iniziali delle strofe sono settenari tranne nella quinta",
    "parole: <i>rimembri</i> ricordi; <i>fuggitivi</i> che sfuggono gli sguardi per pudore; <i>il limitare di gioventù salivi</i> stavi per entrare nella giovinezza; <i>opre femminili</i> tessitura; <i>vago avvenir</i> futuro bello e indeterminato; <i>menare il giorno</i> trascorrere la giornata",
  ),
  facile("Il poeta chiede a Silvia se ricorda quando era giovane, cantava e lavorava al telaio sognando il futuro. Anche lui, studiando, la ascoltava e sperava. Poi Silvia muore di malattia «prima che l'erbe inaridisse il verno»; poco dopo muore anche la <b>speranza</b> del poeta. Silvia e la speranza diventano una cosa sola. Colpevole è la <b>natura</b>, che promette e non mantiene."),
  { t: "tab", larghezze: ["14%", "86%"], intest: ["strofa", "contenuto"], righe: [
    ["1", "domanda a Silvia se ricorda il tempo in cui la bellezza splendeva nei suoi occhi lieti e saliva verso il confine della giovinezza (domanda impossibile: Silvia è morta)"],
    ["2", "le stanze e le vie risuonavano del suo canto mentre tesseva, contenta del futuro; era il «<b>maggio odoroso</b>»"],
    ["3", "il poeta lasciava gli «studi leggiadri» e le «sudate carte», ascoltava dai balconi (<i>veroni</i>) la voce e la mano veloce di Silvia, guardava il cielo, le vie, il mare e il monte: «Lingua mortal non dice / Quel ch'io sentiva in seno» (<b>ineffabilità</b>)"],
    ["4", "«Che pensieri soavi, / Che speranze, che cori, o Silvia mia!»; ora un dolore «acerbo e sconsolato»; apostrofe: «O natura, o natura, / Perché non rendi poi / Quel che prometti allor? perché di tanto / Inganni i figli tuoi?»"],
    ["5", "Silvia muore di un «chiuso morbo» prima dell'inverno («pria che l'erbe inaridisse il verno»), senza vedere la giovinezza, senza lodi dei capelli e degli occhi, senza parlare d'amore con le compagne: serie di <b>negazioni</b>"],
    ["6", "muore anche la speranza del poeta («Anche peria fra poco / La speranza mia dolce»); «Questo è quel mondo?... Questa la sorte dell'umane genti?»; la speranza caduta indica «la fredda morte ed una tomba ignuda»"],
  ] },
  memo("Analisi",
    "<b>poesia della fine</b>: fine della vita e fine della speranza coincidono; la soglia tra adolescenza e giovinezza («il limitare / Di gioventù salivi») è il momento della disillusione; la vita poi è un <b>precipitare</b> verso la morte",
    "<b>protesta</b> contro la natura, ormai (1828) <b>madre crudele</b> che inganna i suoi figli",
    "<b>due storie parallele</b>: Silvia tesse e canta, il poeta studia e ascolta (forte «io» all'inizio della terza strofa, parallelo al «tu»); il «tu» è un <b>dialogo impossibile</b>, segno di destini condivisi; il contatto è una <b>voce lontana</b>, fonte d'immaginazione; sfondo: il <b>paesaggio del borgo</b> degli idilli",
    "quarta strofa: «mia» e «ci» uniscono io e tu; quinta tutta su Silvia (negazioni: «non vedevi», «Non ti molceva il core», «Né teco le compagne»); sesta parallela per il poeta («Anche peria», «Anche negaro»); poi <b>innalzamento tragico</b>: «Ahi», «come / Come», domande sdegnate",
    "<b>Silvia-speranza</b>: nella sesta strofa il «tu» («Cara compagna dell'età mia nova») sembra Silvia ma è la speranza («Mia lacrimata speme!»); la speranza personificata e la ragazza si confondono; immagine finale di una fredda <b>statua sepolcrale</b>",
    "<b>architettura</b>: sviluppo narrativo discendente ma anche <b>circolare</b>: per <b>Pier Vincenzo Mengaldo</b> (2012) «mortale» al v. 2 è già un presagio di morte; «I grandi poeti sono anche grandi architetti»",
    "<b>lessico</b> opposto: prima bellezza e attesa («beltà», «ridenti», «lieta», «quiete», «canto», «contenta», «leggiadri», «sereno», «soavi»), poi infelicità e morte («acerbo», «sconsolato», «sventura», «inganni», «morbo», «perivi», «lacrimata», «misera», «cadesti», «morte», «tomba»); <b>parole auliche</b> («opre», «veroni», «ostello», «speme») con <b>parole quotidiane</b> («occhi ridenti», «quiete stanze», «Cara compagna»): tono elevato e semplice",
    "<b>tempi verbali</b>: prima l'<b>imperfetto</b> (indefinitezza del ricordo); poi tempi passati vari alternati al <b>presente</b> della riflessione («mi preme», «tornami a dolere», «non rendi», «inganni»)",
    "la <b>rimembranza</b> qui non consola, riapre ferite; eppure il lettore ricorda soprattutto le prime tre strofe, la gioia della prima età",
    "<b>due stagioni</b> simboliche: il maggio (giovinezza, speranza) e l'inverno (morte prematura); la fatica nei due giovani: «sudate carte», «faticosa tela»",
    "<b>speranza / speme</b> (lat. <i>spes</i>): due volte «speranza» (vv. 29, 50) e due «speme» (vv. 32, 55), con epiteti opposti «dolce» e «lacrimata»",
    "<b>Stefano Agosti</b> (1971): i suoni rafforzano il senso; «<b>salivi</b>» è l'<b>anagramma</b> perfetto di «Silvia» e dà le rime («fuggitivi», «schivi»); il «tu» è disseminato in «gioventù», «perpetuo»: «libido vocativa»",
  ),
];
