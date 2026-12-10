// Leopardi, parte F: Il sabato del villaggio (libro pp. 75-80; OCR pagine 73-78).
const facile = (...righe) => ({ t: "box", tipo: "facile", titolo: "Detto semplice", righe });
const memo = (titolo, ...righe) => ({ t: "box", tipo: "memo", titolo, righe });
const occhio = (titolo, ...righe) => ({ t: "box", tipo: "occhio", titolo, righe });

module.exports = [
  { t: "sez", testo: "7 · Il sabato del villaggio (pp. 75-80)" },
  memo("Scheda",
    "scritta subito dopo <i>La quiete dopo la tempesta</i>, con cui forma un <b>dittico</b>; manoscritto datato «<b>29 settembre 1829</b>» (Recanati, canti pisano-recanatesi); pubblicata nei <i>Canti</i> del <b>1831</b>",
    "idea portante, da <b>Rousseau</b> annotato nello <i>Zibaldone</i> (21 aprile 1829): «Non si è felici se non prima di essere felici»",
    "metro: <b>canzone libera</b>, quattro strofe molto diverse (<b>30 + 7 + 5 + 9</b> versi), endecasillabi e settenari in numero quasi uguale, rime irregolari",
    "«un mazzolin di <b>rose e di viole</b>»: fiori di stagioni diverse (viole a marzo, rose a maggio); <b>Pascoli</b> (1896) lo accusa di un «errore di indeterminatezza», ma Leopardi non cerca la realtà oggettiva e dà valore poetico all'indefinito",
    "immagine: <b>Antonio Bertè</b>, <i>Il sabato del villaggio</i> (2006): solo lo zappatore che torna a casa alla luce della luna, case dai colori fiabeschi",
  ),
  facile("Sabato sera al villaggio: tutti si preparano felici alla festa di domani (la ragazza con i fiori, la vecchietta, i bambini, lo zappatore, il falegname). Ma domenica sarà triste, perché si penserà al lavoro di lunedì. Il <b>sabato</b> è come la <b>fanciullezza</b>: la gioia sta nell'<b>attesa</b>. Il poeta dice al bambino di godersela e non aggiunge altro."),
  { t: "tab", larghezze: ["14%", "86%"], intest: ["strofa", "contenuto"], righe: [
    ["1 (30 vv.)", "tramonto: la <b>donzelletta</b> torna dalla campagna con il fascio d'erba e il mazzolino; la <b>vecchierella</b> fila sulla scala e racconta della sua giovinezza; la <b>squilla</b> (campana) annuncia la festa; i <b>fanciulli</b> gridano sulla piazzuola; lo <b>zappatore</b> torna fischiando"],
    ["2 (7 vv.)", "di notte il <b>legnaiuolo</b> (falegname) lavora alla lucerna: «Odi il martel picchiare, odi la sega»"],
    ["3 (5 vv.)", "il sabato è il giorno più gradito, pieno di speme e di gioia; «Diman tristezza e noia / Recheran l'ore, ed al travaglio usato / Ciascuno in suo pensier farà ritorno»"],
    ["4 (9 vv.)", "apostrofe al «<b>Garzoncello scherzoso</b>»: la sua età è come un giorno che precede «la festa di tua vita» (la giovinezza); «Godi, fanciullo mio»; «Altro dirti non vo'»; che la festa, anche se tarda, «non ti sia grave»"],
  ] },
  memo("Analisi",
    "poesia del <b>piacere dell'attesa</b>: l'attesa coincide con la speranza; anche da adulti l'illusione rinasce e crea un'allegria vana ma condivisa",
    "prima e seconda strofa (più di metà della poesia) = blocco <b>descrittivo</b>: rassegna dei personaggi umili da un <b>punto di osservazione privilegiato</b>, esterno e interno, attento alla luce e ai suoni",
    "paesaggio: aria, sereno, ombre, colli, tetti, luna; <b>suoni</b> in posizione dominante e <b>domestici</b>: chiacchiere della vecchierella, squilla, grida dei fanciulli, fischio dello zappatore, martello e sega",
    "terza e quarta strofa = <b>riflessione</b>, sviluppo della <b>teoria del piacere</b>: il piacere non si vive mai nel presente, solo come ricordo o speranza",
    "confronto con <i>La quiete dopo la tempesta</i>: lì due lunghe strofe dimostrano che la vita è dolore e il piacere è solo uscita da un pericolo; qui la riflessione è risolta in <b>tre versi</b> (vv. 40-42): il poeta non vuole guastare l'illusione",
    "<b>reticenza</b> finale («Altro dirti non vo'»): non dice al ragazzo quello che sa, gli augura che duri la «beata incoscienza» («Stato soave, / Stagion lieta è cotesta»)",
    "pochissimo <b>lessico negativo</b>: solo «tristezza e noia», «travaglio»; <b>litote</b> finale «non ti sia grave»: proposito di leggerezza; <b>diminutivi affettivi</b> (donzelletta, mazzolin, vecchierella, piazzuola, garzoncello)",
    "delicatezza per i bambini: nei <i>Ricordi d'infanzia</i> Giacomo piange per la condizione umana tenendo in braccio il fratellino <b>Pietruccio</b>, e la madre lo considera matto",
    "<i>Zibaldone</i> 76: la somma felicità è vivere quietamente con una speranza «riposata e certa» di un futuro migliore; questo «<b>divino stato</b>» l'ha provato a 16-17 anni, negli studi, e non lo proverà più",
    "«<b>festa</b>» (lat. <i>festus</i>) cinque volte: giorno festivo (vv. 7, 12, 21) e senso figurato di tempo gioioso, la giovinezza (vv. 47, 50); in tutti i casi gioia ingannevole",
    "<b>apostrofe</b>: il discorso, rivolto prima a un «tu» impersonale (vv. 22 e 33), si volge al fanciullo: contrasto tra l'inesperienza e la consapevolezza amara del poeta",
  ),
  occhio("Da non confondere", "<i>Il sabato del villaggio</i> (attesa, riflessione brevissima, tono lieve) e <i>La quiete dopo la tempesta</i> (piacere = «uscir di pena», riflessione lunga e sarcastica) sono un dittico dello stesso settembre 1829. In classe è stato fatto il <i>Sabato</i>."),
];
