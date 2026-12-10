// Leopardi, parte G: Canto notturno di un pastore errante dell'Asia (libro pp. 87-96; OCR pagine 85-94).
const facile = (...righe) => ({ t: "box", tipo: "facile", titolo: "Detto semplice", righe });
const memo = (titolo, ...righe) => ({ t: "box", tipo: "memo", titolo, righe });

module.exports = [
  { t: "sez", testo: "8 · Canto notturno di un pastore errante dell'Asia (pp. 87-96)" },
  memo("Scheda",
    "<b>ultimo dei canti pisano-recanatesi</b>; manoscritto datato «<b>22 ottobre 1829 - 9 aprile 1830</b>» (più di cinque mesi, varianti e strofe spostate); pubblicato nel <b>1831</b>",
    "spunto: recensione (settembre 1826) sul «<b>Journal des Savants</b>» del viaggio del barone <b>Meyendorff</b> tra i nomadi <b>Kirghisi</b> dell'Asia centrale; nello <i>Zibaldone</i> (4400, 3 ottobre 1828, in francese) Leopardi annota che i pastori passano la notte seduti su un sasso a guardare la luna e a improvvisare parole tristi su melodie tristi",
    "metro: <b>canzone libera</b>, sei strofe disuguali (<b>20 + 18 + 22 + 44 + 28 + 11</b>), endecasillabi e settenari irregolari, rime senza schema; unico elemento fisso: ogni strofa finisce con una parola in <b>-ale</b> che rima con un verso precedente",
    "immagine: <b>Antonio Bertè</b> (2006): verde, blu, ombre nere, un uomo-fantasma e la luna uno di fronte all'altra",
    "parole: <i>paga</i> appagata; <i>riandare i sempiterni calli</i> ripercorrere gli eterni sentieri del cielo; <i>prendere a schivo</i> venire a noia; <i>vaga</i> desiderosa; <i>mirar</i> contemplare",
  ),
  facile("Un pastore nomade, di notte, fa domande alla <b>luna</b>: che senso ha la vita? perché si nasce per soffrire? La luna non risponde. Lui sa solo che «a me la vita è male». Invidia il <b>gregge</b> che non conosce la noia, sogna di volare via, ma conclude che per tutti i viventi «è funesto a chi nasce il dì natale»."),
  { t: "tab", larghezze: ["14%", "86%"], intest: ["strofa", "contenuto"], righe: [
    ["1 (20 vv.)", "«Che fai tu, luna, in ciel? dimmi, che fai, / Silenziosa luna?»: la vita della luna somiglia a quella del pastore (sorge, va, si posa); domanda finale: a che serve la vita al pastore, e a lei la sua?"],
    ["2 (18 vv.)", "similitudine del <b>vecchierel bianco, infermo</b> che corre con un peso sulle spalle tra monti, sassi, torrenti, tempeste: «Cade, risorge, e più e più s'affretta», fino all'«Abisso orrido, immenso» dove dimentica tutto: così è la vita mortale"],
    ["3 (22 vv.)", "l'uomo nasce a fatica ed è rischio di morte; per prima cosa prova pena e tormento; i genitori lo devono <b>consolare</b> dell'essere nato; perché dare la vita per poi consolarne? «Ma tu mortal non sei, / E forse del mio dir poco ti cale»"],
    ["4 (44 vv.)", "la luna forse capisce che cosa sia morire, perché esista tutto: «Mille cose sai tu, mille discopri, / Che son celate al semplice pastore»; davanti all'«aria infinita» e al «profondo / Infinito seren» si chiede «ed io che sono?»; «Questo io conosco e sento»: qualche bene sarà per altri, «<b>a me la vita è male</b>»"],
    ["5 (28 vv.)", "il <b>gregge</b> riposa beato senza noia; il pastore, se si siede all'ombra, prova «un fastidio» e «uno spron» (la noia, il <b>tedio</b>); «Dimmi: perché giacendo / A bell'agio, ozioso, / S'appaga ogni animale; / Me, s'io giaccio in riposo, il tedio assale?»"],
    ["6 (11 vv.)", "«Forse s'avess'io l'ale / Da volar su le nubi, / E noverar le stelle ad una ad una, / O come il tuono errar di giogo in giogo» sarebbe più felice; ma «forse erra dal vero» il suo pensiero: in qualunque forma o stato, «dentro covile o cuna, / <b>È funesto a chi nasce il dì natale</b>»"],
  ] },
  memo("Analisi",
    "orizzonte <b>radicalmente negativo</b>: il protagonista ingenuo, vicino alla natura, dimostra che Leopardi ha superato l'idea che i primitivi fossero meno infelici; stesse conclusioni del <i>Dialogo della Natura e di un Islandese</i> (1824): la natura è nemica di tutti i viventi",
    "tono non sarcastico ma <b>ipotetico e interrogativo</b>; la conoscenza viene dai <b>sensi</b> («Questo io conosco e sento», v. 100); il pastore non si rassegna e insiste a credere che la luna conosca un senso («tu forse intendi», «Tu sai, tu certo», «Mille cose sai tu»)",
    "<b>certezze</b> del pastore: la vita è corsa affannosa verso la morte, perdita del corpo («Scolorar del sembiante») e delle persone care; la nascita è una sventura (i genitori devono «consolar», «fargli core», «reggere»); «a me la vita è male» (v. 104); anche senza desiderio né dolore c'è la <b>noia</b> (vv. 118-119)",
    "la luna è interpellata come una fanciulla divina, come facevano gli antichi («Vergine luna», «Intatta luna», «eterna peregrina», «Giovinetta immortal», «candida luna»), ma non le chiede aiuto: vuole <b>risposte</b>; nessuna speranza ultraterrena, perciò le domande sono urgenti",
    "<b>la luna tace</b>; le domande tornano a ondate («dimmi», vv. 1, 16, 18); il pastore suppone che la luna non si curi di lui ma sappia ciò che lui ignora",
    "secondo <b>interlocutore impossibile</b>: il <b>gregge</b>; somiglianza apparente (riposano) ma gli animali sembrano appagati e senza noia",
    "sesta strofa: rappresentazione sognata della <b>felicità</b> (ali, tuono, contare le stelle), pari al «naufragar» dell'<i>Infinito</i>; poi il ritorno alla terra (rima «vero / pensiero», vv. 139-140) e l'ipotesi più nera, attenuata solo da «Forse»",
    "movimento <b>alto-basso</b>: l'alto è l'infinito («aria infinita», «Solitudine immensa», «stanza smisurata e superba») e l'evasione; il basso è l'esperienza: caduta continua («Cade, risorge») fino all'«Abisso orrido, immenso»; il gregge sembrava salvarsi, ma alla fine l'infelicità si estende a <b>tutti i viventi</b>",
    "la noia non è «mal comune»: appartiene agli spiriti elevati; i cani sdraiati non la sentono (<i>Zibaldone</i> 4306, 15 maggio 1828)",
    "seconda strofa rapida e precipitosa: <b>polisindeto</b>, ripetizioni, aggettivi e verbi ravvicinati; quarta strofa piena di parole del vago e dell'indefinito",
    "<i>Zibaldone</i> 4258 (21 marzo 1827): non possiamo giudicare i fini dell'universo; ma per noi e per tutte le creature, che si distruggono e soffrono, è cattivo; «lo ammiro per la sua <b>pravità</b> e deformità»",
    "lessico: <b>tedio</b> (lat. <i>taedere</i>, provare noia): noia, fastidio e insofferenza profondi (vv. 112 e 132)",
  ),
];
