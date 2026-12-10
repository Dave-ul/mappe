// Verga, parte N: visione d'insieme (libro pp. 216-217; doppia 115) e appunti di classe (Saber 1, 2, 7, 13 ottobre).
const memo = (titolo, ...righe) => ({ t: "box", tipo: "memo", titolo, righe });
const occhio = (titolo, ...righe) => ({ t: "box", tipo: "occhio", titolo, righe });

module.exports = [
  { t: "sez", testo: "18 · Visione d'insieme e appunti di classe (pp. 216-217)" },
  memo("Visione d'insieme",
    "<b>figura e idee</b>: da giovane unità nazionale + difesa dei proprietari terrieri del Sud; attratto dalle città del Centro-Nord, ma la Sicilia nutre la sua ispirazione; conta sul successo editoriale per vivere; opere tradizionali (mondane e passionali) e opere veriste (impersonalità); pessimismo: legge dell'utile e progresso senza benefici",
    "<b>luoghi</b>: <b>Catania</b> (nascita, infanzia, giovinezza, ultimi decenni); <b>Firenze</b> 1869-1871, capitale, società intellettuale elegante; <b>Milano</b> dal 1871 fino al <b>1893</b>, centro economico più avanzato, dove scrive tutte le grandi opere veriste; <b>Médan</b>, dove Zola lo riceve nel 1882",
    "nel 1893 il risarcimento di Mascagni gli permette una vita agiata in Sicilia; ultimi anni in un isolamento voluto",
    "<i>Mastro-don Gesualdo</i>: narratore non corale ma voce anonima con mentalità vicina al protagonista, con frequenti e stranianti cambi di punto di vista; lingua adeguata all'ambiente più elevato",
  ),
  memo("Appunti di classe (Saber)",
    "<b>1/10</b>: tabella Naturalismo / Verismo: metodo scientifico sì / sì; migliorare la società sì / no; proletariato <b>urbano</b> / <b>rurale</b>; <b>determinismo sociale</b> / «<b>ideale dell'ostrica</b>»; Zola / Verga e Capuana; Zola: idee socialiste, la famiglia proletaria come esempio (padre alcolizzato → il figlio prende da lui: determinismo, l'individuo è determinato dalla società); <b>mimesi</b>; caso Dreyfus; discorso indiretto libero",
    "<b>2/10</b>: Verga = mimesi, dialetti, «eclissi» dell'autore; Verismo contro Positivismo; opere: <i>Malavoglia</i>, <i>Vita dei campi</i>, <i>Mastro-don Gesualdo</i>, <i>Novelle rusticane</i>; <i>Nedda</i> = anticipazione verista ma l'autore è presente; <i>Rosso Malpelo</i> = prima novella verista",
    "<b>7/10</b>: <i>I Malavoglia</i> = il romanzo verista per eccellenza; soprannome della famiglia Toscano, per dispetto o per ironia: li dicono sfaticati, in realtà sono grandi lavoratori; Aci Trezza; «padron» = proprietario (della Provvidenza); dal 1863, 15 anni fino alla fine; albero: padron 'Ntoni → Bastianazzo + Maruzza → 'Ntoni, Mena, Luca, Alessi, Lia; ciclo dei Vinti: 5 romanzi, scritti solo <i>Malavoglia</i> e <i>Mastro-don Gesualdo</i>",
    "<b>13/10</b>: <i>Mastro-don Gesualdo</i> → Isabella → duca di Leyra",
  ),
  occhio("Errori del quaderno",
    "2/10: «1878 → <i>Nedda</i>» è sbagliato: <i>Nedda</i> è del <b>1874</b>",
    "2/10: «1880 → <i>Rosso Malpelo</i>» è sbagliato: <i>Rosso Malpelo</i> è del <b>1878</b> (nel 1880 esce la raccolta <i>Vita dei campi</i> che la contiene)",
  ),
  occhio("Testi del libro non fatti in classe",
    "<i>Libertà</i> (pp. 195-201, Bronte 1860) e i passi delle palestre non sono stati letti in classe: parafrasi e commento sono nel docx «Leopardi e Verga - parafrasi commento figure»",
  ),
];
