// Domande della parte B e brani della parte C, con le soluzioni (usate da esercizi.js e soluzioni.js).
// B: [numero, citazione, dove, figure attese, effetto, due figure?]
// Le citazioni sono controllate contro testi.json da controlla.js.

const B = [
  ["B1", "«Sempre caro mi fu quest’ermo colle»", "L'infinito, v. 1", ["anastrofe"], "l'ordine invertito mette in risalto l'affetto («caro») per il luogo"],
  ["B2", "«e fango è il mondo»", "A se stesso, v. 10", ["metafora"], "il mondo è vile e sporco come il fango: disprezzo totale"],
  ["B3", "«Sotto l’ali dormono i nidi, / come gli occhi sotto le ciglia»", "Il gelsomino notturno, vv. 7-8", ["similitudine", "metonimia"], "«come»: gli uccellini sotto le ali come gli occhi sotto le palpebre; «nidi» sta per gli uccellini (contenente per contenuto)", true],
  ["B4", "«le sudate carte»", "A Silvia, v. 16", ["ipallage"], "a sudare è il poeta che studia, non le carte"],
  ["B5", "«voci di tenebra azzurra»", "La mia sera, v. 36", ["sinestesia"], "udito (voci) e vista (tenebra azzurra): il suono delle campane si fonde con il buio della notte"],
  ["B6", "«È l’estate, / fredda, dei morti»", "Novembre, vv. 11-12", ["ossimoro", "enjambement"], "estate fredda: una primavera apparente che è morte; la spezzatura isola «fredda»", true],
  ["B7", "«Ahi come, / come passata sei»", "A Silvia, vv. 52-53", ["anadiplosi"], "«come» chiude un verso e apre il successivo: il rimpianto si allunga"],
  ["B8", "«s’allenta, si spegne. / Sola una nota / ancor trema, si spegne, / risorge, trema, si spegne»", "La pioggia nel pineto, vv. 76-79", ["epifora", "climax"], "«si spegne» a fine verso; i verbi scendono di intensità (climax discendente) come il canto che muore", true],
  ["B9", "«Posa per sempre. Assai / palpitasti»", "A se stesso, vv. 6-7", ["antitesi", "enjambement"], "riposo contro affanno; «Assai / palpitasti» spezzato dal verso", true],
  ["B10", "«Gemmea l’aria, il sole così chiaro»", "Novembre, v. 1", ["chiasmo"], "aggettivo-nome / nome-aggettivo (ABBA): gli aggettivi luminosi agli estremi"],
  ["B11", "«c’è un breve gre gre di ranelle»", "La mia sera, v. 4", ["onomatopea"], "pura: il verso delle rane"],
  ["B12", "«là sola una casa bisbiglia»", "Il gelsomino notturno, v. 6", ["metonimia"], "la casa sta per le persone che ci parlano piano (anche personificazione)"],
  ["B13", "«La figlia dell’aria / è muta; ma la figlia / del limo lontana, / la rana»", "La pioggia nel pineto, vv. 89-92", ["perifrasi"], "la cicala e la rana indicate con un giro di parole"],
  ["B14", "«portava due bambole, in dono...»", "X agosto, v. 16", ["reticenza"], "i puntini: il dolore non lascia finire il discorso"],
  ["B15", "«Che fai tu, luna, in ciel?»", "Canto notturno, v. 1", ["apostrofe"], "il pastore si rivolge alla luna, l'unica che può ascoltarlo (anche domanda senza risposta)"],
  ["B16", "«e mi sovvien l’eterno, / e le morte stagioni, e la presente / e viva»", "L'infinito, vv. 11-13", ["polisindeto", "antitesi"], "le «e» allargano il pensiero nel tempo; stagioni morte contro presente vivo", true],
  ["B17", "«quella infinita tempesta, / finita in un rivo canoro»", "La mia sera, vv. 17-18", ["paronomasia"], "infinita / finita: suono quasi uguale, senso opposto"],
  ["B18", "«sì gran pianto / nel concavo cielo sfavilla»", "X agosto, vv. 3-4", ["metafora"], "le stelle cadenti sono il pianto del cielo"],
  ["B19", "«lo aspettano, aspettano, in vano»", "X agosto, v. 18", ["iterazione"], "la ripetizione allunga un'attesa inutile"],
  ["B20", "«odi il martel picchiare, odi la sega»", "Il sabato del villaggio, v. 33", ["anafora"], "«odi» all'inizio dei due membri: i rumori del lavoro notturno"],
  ["B21", "«l’odorino amaro»", "Novembre, v. 3", ["sinestesia"], "olfatto (odorino) e gusto (amaro)"],
  ["B22", "«Ritornava una rondine al tetto»", "X agosto, v. 5", ["sineddoche"], "il tetto (parte) per la casa, il nido (tutto)"],
  ["B23", "«interminati / spazi di là da quella, e sovrumani / silenzi»", "L'infinito, vv. 4-6", ["iperbato", "enjambement"], "aggettivi separati dai nomi; i versi scavalcano: lo spazio si dilata", true],
  ["B24 ★", "«corre via, corre, anela, / varca torrenti e stagni, / cade, risorge»", "Canto notturno, vv. 28-30", ["climax", "asindeto"], "verbi sempre più faticosi, uniti solo da virgole: la corsa affannosa della vita", true],
];

// C: [testo in testi.json, primo verso, ultimo verso, titolo del riquadro, soluzioni]
const BRANI = [
  ["novembre", 1, 12, "C1 · Pascoli, Novembre", [
    "v. 1 «Gemmea l’aria, il sole così chiaro»: <b>chiasmo</b> (aggettivi agli estremi) e frase nominale",
    "vv. 1-4 rime <b>chiaro : amaro</b>, <b>fiore : cuore</b>; vv. 10-12 <b>orti : morti</b> (luoghi della vita in rima con la morte)",
    "v. 3 «l’odorino amaro»: <b>sinestesia</b> olfatto + gusto",
    "v. 4 «senti nel cuore...»: <b>reticenza</b>, l'illusione resta sospesa",
    "vv. 5-7 «Ma secco è il pruno, e le stecchite piante [...] e vuoto il cielo, e cavo»: <b>polisindeto</b> e <b>antitesi</b> con la prima strofa («Ma»)",
    "vv. 5-8 secco, segnano, sereno, sembra: <b>allitterazione</b> della /s/ (suono secco, un sibilo; <b>fonosimbolismo</b>)",
    "v. 6 «di nere trame segnano il sereno»: <b>metafora</b> (i rami come trame nere sul cielo)",
    "vv. 7-8 un solo verbo, «sembra», regge «vuoto il cielo» e «cavo [...] il terreno»: <b>zeugma</b>; «al piè sonante»: <b>ipallage</b> (suona il terreno)",
    "v. 11 «di foglie un cader fragile»: <b>ipallage</b> (fragili sono le foglie) e <b>anastrofe</b>",
    "vv. 11-12 «l’estate, / fredda, dei morti»: <b>ossimoro</b> rafforzato dall'<b>enjambement</b>",
  ]],
  ["x_agosto", 13, 24, "C2 · Pascoli, X agosto (vv. 13-24)", [
    "vv. 13-14 «Anche un uomo tornava al suo nido: / l’uccisero»: <b>parallelismo</b> con i vv. 5-6 (la rondine) ed <b>epanalessi</b> di «l’uccisero»; «nido» = casa: <b>metafora</b>",
    "v. 15 «negli aperti occhi un grido»: <b>sinestesia</b> vista + udito",
    "v. 16 «portava due bambole, in dono...»: <b>reticenza</b>",
    "v. 18 «lo aspettano, aspettano»: <b>iterazione</b>",
    "v. 19 «immobile, attonito»: <b>asindeto</b>",
    "vv. 19-20 «addita / le bambole»: <b>enjambement</b> (il gesto verso il cielo resta sospeso)",
    "v. 21 «E tu, Cielo»: <b>apostrofe</b> e personificazione del Cielo",
    "v. 22 «sereni, infinito, immortale»: <b>enumerazione per asindeto</b>",
    "v. 23 «d’un pianto di stelle»: <b>metafora</b> (le stelle cadenti = lacrime)",
    "v. 24 «quest’atomo opaco del Male»: <b>perifrasi</b> (e metafora) per la Terra",
  ]],
  ["mia_sera", 33, 40, "C3 · Pascoli, La mia sera (vv. 33-40)", [
    "v. 33 «Don... Don...»: <b>onomatopea</b> pura (le campane)",
    "vv. 33-35 «Dormi!» ripetuto quattro volte a breve distanza: <b>epanalessi</b> (ripetizione), ritmo di ninna nanna",
    "vv. 33-35 «dicono», «cantano», «sussurrano», «bisbigliano»: <b>climax discendente</b> (anticlimax): la voce scende fino al sonno",
    "vv. 33-36 le campane «dicono», «cantano»: <b>personificazione</b>",
    "v. 36 «voci di tenebra azzurra»: <b>sinestesia</b> udito + vista (scheda del libro)",
    "v. 37 «Mi sembrano canti di culla»: <b>similitudine</b> («sembrano»)",
    "v. 39 «sentivo mia madre... poi nulla...»: <b>reticenza</b>, il ricordo sfuma nel sonno",
  ]],
  ["silvia", 52, 63, "C4 · Leopardi, A Silvia (vv. 52-63)", [
    "vv. 52-53 «Ahi come, / come passata sei»: <b>anadiplosi</b>",
    "vv. 53-55 «cara compagna dell’età mia nova, / mia lacrimata speme!»: <b>apostrofe</b> alla speranza, che diventa una persona (<b>personificazione</b>)",
    "vv. 56-59 «Questo è quel mondo? [...] questa la sorte dell’umane genti?»: <b>interrogative retoriche</b>",
    "vv. 56-59 «Questo», «questi», «questa»: <b>anafora</b> (con poliptoto)",
    "v. 57 «i diletti, l’amor, l’opre, gli eventi»: <b>enumerazione per asindeto</b>",
    "v. 60 «All’apparir del vero»: la verità che appare come una figura (<b>metafora</b>)",
    "v. 61 «tu, misera, cadesti»: la speranza cade come Silvia (<b>personificazione</b>)",
    "vv. 61-63 la speranza indica «la fredda morte ed una tomba ignuda»: <b>personificazione</b>; «tomba ignuda» (spoglia, senza ornamenti)",
  ]],
];

module.exports = { B, BRANI };
