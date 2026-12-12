// Mappa d'esame di Storia (A4 verticale fronte-retro, nero + blu, forme miste): belle époque (cap. 1), Prima guerra
// mondiale (cap. 4), Rivoluzione russa (cap. 5) di "Noi di ieri, noi di domani" vol. 3. Date e parole chiave della
// spiegazione completa e dell'inventario: linee del tempo, catene, confronti, tabelle. Da ricopiare a mano.
// Dalla radice del repo: node genera_albero.js storia-1-4-5 ~/Documenti/Scuola/Mappe/Storia/Mappa_belle_epoque_guerra_rivoluzione_russa.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

module.exports = [
  {
    centro: "Belle époque (1890-1914)<br><small>crescita · società di massa · crisi delle certezze · politica di massa · ombre</small>",
    rami: [
      { n: 1, h: "Crescita: catena", forma: "catena", foglie: [
        { t: "Seconda rivoluzione industriale" }, { t: "fine Grande Depressione (1873-1896)" }, { t: "acciaio, elettricità, petrolio" }, { t: "scambi, ferrovie" },
      ] },
      { n: 2, h: "Invenzioni", forma: "tempo", foglie: [
        { l: "1876", t: "motore a scoppio (Otto; Benz, Daimler)" },
        { l: "1879", t: "tram elettrico" },
        { l: "1889", t: "Torre Eiffel, esposizione di Parigi" },
        { l: "1895", t: "raggi X (Röntgen), radio (Marconi), cinema (Lumière)" },
        { l: "1903", t: "aereo (Wright)" },
      ] },
      { n: 3, h: "Popolazione e migrazioni", foglie: [
        { t: "Europa 188 → 400 milioni nell'Ottocento · <b>transizione demografica</b>" },
        { t: "crisi agraria: sovrapproduzione + grano americano" },
        { t: "emigrazione: ≈ 1 milione/anno; Italia 1884-1913 ≈ 11,4 milioni" },
        { t: "mete: Usa, Canada, Australia, Argentina, Brasile" },
      ] },
      { n: 4, h: "Società di massa", forma: "gruppo", foglie: [
        { t: "urbanizzazione" }, { t: "ceto medio, terziario" }, { t: "mass media" }, { t: "tempo libero, turismo, sport" }, { t: "grandi magazzini, pubblicità" },
      ] },
      { n: 5, h: "Produzione di massa", forma: "confronto", colonne: [
        { h: "taylorismo (1911)", foglie: [{ t: "«one man, one job»" }, { t: "incentivi, niente pause" }] },
        { h: "fordismo (1913)", foglie: [{ t: "catena di montaggio" }, { t: "Modello T, salari alti" }] },
      ] },
      { n: 6, h: "Concentrazione", foglie: [
        { t: "<b>trust</b>, <b>cartelli</b> → oligopolio, monopolio" },
        { t: "protezionismo (anni '80) → multinazionali" },
      ] },
      { n: 7, h: "Crisi delle certezze", largo: true, foglie: [
        { t: tab(["chi", "che cosa"], [
          ["Becquerel 1896 · M. Curie", "radioattività · radio, polonio · Nobel 1903 e 1911"],
          ["Planck 1900 · Einstein 1905/1915", "quanti · relatività, massa = energia"],
          ["Freud", "psicoanalisi, inconscio"],
          ["Bergson · Picasso · Munch", "tempo soggettivo · cubismo · <i>Angoscia</i>"],
          ["Proust, Kafka, Joyce, Svevo, Pirandello", "anonimato, solitudine, scissione dell'io"],
        ]) },
        { t: "→ crisi del <b>Positivismo</b>" },
      ] },
      { n: 8, h: "Suffragio universale maschile", forma: "tempo", foglie: [
        { l: "1848", t: "Francia" }, { l: "1898", t: "Norvegia" }, { l: "1907", t: "Austria-Ungheria, Svezia" }, { l: "1912", t: "<b>Italia</b>" }, { l: "1918", t: "Gran Bretagna" },
      ] },
      { n: 9, h: "Partiti", forma: "confronto", colonne: [
        { h: "tradizionale", foglie: [{ t: "élite di notabili" }] },
        { h: "di massa", foglie: [{ t: "ideologia, sezioni, iscritti" }] },
      ] },
      { n: 10, h: "Socialisti e sindacati", foglie: [
        { t: "SPD 1890 (da 1863) · Laburisti 1900" },
        { t: "<b>Seconda Internazionale 1889</b>" },
        { t: "rivoluzionari (Kautsky) / riformisti (Bernstein)" },
        { t: "1° maggio (Chicago 1886) · 8 ore · Bismarck: assicurazioni" },
      ] },
      { n: 11, h: "Chiesa", forma: "tempo", foglie: [
        { l: "1891", t: "<i>Rerum Novarum</i> (Leone XIII): interclassismo" },
        { l: "1903", t: "Pio X" },
        { l: "1907", t: "<i>Pascendi</i>: contro il modernismo" },
      ] },
      { n: 12, h: "Donne", foglie: [
        { t: "«angelo del focolare» · parità salariale, professioni" },
        { t: "WSPU 1903, Pankhurst: <b>suffragette</b>" },
        { t: "voto: Nuova Zelanda 1893 … Italia 1945" },
      ] },
      { n: 13, h: "Ombre", forma: "gruppo", foglie: [
        { t: "nazionalismo aggressivo" }, { t: "antisemitismo" }, { t: "darwinismo sociale" }, { t: "Gobineau, Haeckel" }, { t: "eugenetica" }, { t: "«missione civilizzatrice»" },
      ] },
    ],
  },
  {
    centro: "Prima guerra mondiale (1914-1918)<br><small>cause · fronti · guerra nuova · Italia · svolta del 1917 · fine</small>",
    rami: [
      { n: 14, h: "Cause", forma: "confronto", largo: true, colonne: [
        { h: "economiche", foglie: [{ t: "competizione anglo-tedesca (<i>Weltpolitik</i>, flotta)" }, { t: "competizione coloniale (crisi marocchine 1905, 1911)" }] },
        { h: "politiche", foglie: [{ t: "<b>revanscismo</b> francese (Alsazia-Lorena 1870)" }, { t: "Balcani: Austria vs Russia (panslavismo); Bosnia annessa 1908" }, { t: "crisi dell'impero ottomano" }] },
      ] },
      { n: 15, h: "Scoppio", forma: "tempo", foglie: [
        { l: "28/6/1914", t: "Sarajevo: Princip (Mlada Bosna) uccide Francesco Ferdinando" },
        { l: "28/7", t: "Austria → Serbia; Russia mobilita" },
        { l: "1/8 · 3/8", t: "Germania → Russia · → Francia" },
        { l: "agosto", t: "Belgio invaso → Gran Bretagna" },
      ] },
      { n: 16, h: "Schieramenti", forma: "confronto", colonne: [
        { h: "Intesa", foglie: [{ t: "Francia, GB, Russia" }, { t: "+ Giappone, Italia 1915, Portogallo, Romania 1916, Usa 1917" }] },
        { h: "Imperi centrali", foglie: [{ t: "Germania, Austria-Ungheria" }, { t: "+ ottomani 1914, Bulgaria 1915" }] },
      ] },
      { n: 17, h: "1914-1916: fronti", foglie: [
        { t: tab(["fronte", "battaglie"], [
          ["occidentale", "Marna 1914, Fiandre · Verdun, Somme 1916"],
          ["orientale", "Leopoli · Tannenberg, laghi Masuri"],
          ["Medio Oriente", "Gallipoli (Mustafa Kemal)"],
          ["mare", "blocco navale · Jutland 1916 · U-Boot"],
          ["italiano", "11 battaglie dell'Isonzo · Strafexpedition 1916 (Asiago)"],
        ]) },
      ] },
      { n: 18, h: "Guerra nuova", forma: "catena", foglie: [
        { t: "movimento" }, { t: "<b>posizione</b>, trincea" }, { t: "<b>logoramento</b>" },
      ] },
      { n: 19, h: "Caratteri", forma: "gruppo", foglie: [
        { t: "di massa (60 milioni)" }, { t: "industriale" }, { t: "mitragliatrice, artiglieria" }, { t: "gas (Ypres 1915)" }, { t: "carri armati, aerei" }, { t: "fronte interno, propaganda" }, { t: "donne in fabbrica" }, { t: "shell-shock" }, { t: "civili colpiti (Lusitania 1915)" },
      ] },
      { n: 20, h: "Italia: dalla neutralità alla guerra", largo: true, foglie: [
        { t: tab(["interventisti", "neutralisti"], [
          ["nazionalisti (Marinetti, D'Annunzio), industria pesante", "giolittiani"],
          ["democratici: Salvemini, Battisti → terre irredente", "cattolici: Benedetto XV, «inutile strage»"],
          ["liberali conservatori: Salandra, Sonnino, «Corriere»", "socialisti"],
          ["Mussolini (<i>Popolo d'Italia</i>)", ""],
        ]) },
        { t: "<b>26/4/1915</b> patto di Londra: Trentino, Alto Adige, Trieste, Istria, Dalmazia (no Fiume) → «radiose giornate» → <b>24/5/1915</b> in guerra" },
      ] },
      { n: 21, h: "1917: svolta", forma: "gruppo", foglie: [
        { t: "ammutinamenti, decimazione" }, { t: "scioperi (Torino)" }, { t: "Usa in guerra (6/4)" }, { t: "Russia esce" }, { t: "<b>Caporetto</b> (24/10)" },
      ] },
      { n: 22, h: "1918: fine", forma: "tempo", foglie: [
        { l: "3/3", t: "Brest-Litovsk" },
        { l: "giugno", t: "Piave (Diaz, ragazzi del '99)" },
        { l: "8-12/8", t: "Amiens" },
        { l: "ottobre", t: "Vittorio Veneto" },
        { l: "4/11", t: "armistizio Austria" },
        { l: "11/11", t: "armistizio Germania · 13 milioni di morti" },
        { l: "1918-1920", t: "spagnola: ≈ 50 milioni di morti" },
      ] },
    ],
  },
  {
    centro: "La pace e il nuovo assetto<br><small>14 punti · conferenza di Parigi · trattati · Medio Oriente</small>",
    rami: [
      { n: 23, h: "Fronte interno", forma: "gruppo", foglie: [
        { t: "ministeri, commesse" }, { t: "disciplina militare" }, { t: "prestiti di guerra" }, { t: "razionamento, requisizioni" }, { t: "propaganda" }, { t: "donne: fabbriche, medici, tram" },
      ] },
      { n: 24, h: "Usa in guerra: perché", foglie: [
        { t: "sottomarini contro i mercantili americani" }, { t: "forniture all'Intesa da proteggere" }, { t: "compensa l'uscita della Russia" },
      ] },
      { n: 25, h: "Caporetto → Vittorio Veneto", forma: "catena", foglie: [
        { t: "Caporetto: ≈ 300.000 prigionieri, ritirata al Piave" }, { t: "Orlando, <b>Diaz</b> al posto di Cadorna, terra promessa ai contadini" }, { t: "Piave regge" }, { t: "Vittorio Veneto: ½ milione di prigionieri, Trento e Trieste" },
      ] },
      { n: 26, h: "Wilson: 14 punti (1918)", forma: "gruppo", foglie: [
        { t: "libero commercio" }, { t: "autodeterminazione dei popoli" }, { t: "Società delle Nazioni" },
      ] },
      { n: 27, h: "Società delle Nazioni (1919)", foglie: [
        { t: "senza esercito: solo <b>sanzioni</b>" }, { t: "Germania esclusa · Usa fuori (isolazionismo)" },
      ] },
      { n: 28, h: "Parigi (18/1/1919)", forma: "confronto", colonne: [
        { h: "Wilson", foglie: [{ t: "pace «senza vincitori»" }] },
        { h: "Clemenceau, Lloyd George", foglie: [{ t: "pace <b>punitiva</b>" }] },
      ] },
      { n: 29, h: "Trattati", largo: true, foglie: [
        { t: tab(["trattato", "con", "chiavi"], [
          ["Brest-Litovsk 1918", "Russia", "perde Ucraina, Polonia, baltici, Finlandia"],
          ["<b>Versailles</b> 28/6/1919", "Germania", "Alsazia-Lorena, Renania smilitarizzata, corridoio di Danzica, colonie in mandato, niente flotta e aviazione, colpa e riparazioni"],
          ["Saint-Germain 1919", "Austria", "Cecoslovacchia, Serbi-Croati-Sloveni; Italia: Trentino, Alto Adige, Trieste, Istria (no Dalmazia)"],
          ["Neuilly 1919", "Bulgaria", "Tracia, Dobrugia, Macedonia"],
          ["Trianon 1920", "Ungheria", "Transilvania alla Romania"],
          ["Sèvres 1920", "ottomani", "solo Anatolia, mandati"],
          ["Losanna 1923", "Turchia", "Repubblica turca, scambio di popolazioni"],
        ]) },
      ] },
      { n: 30, h: "Fine di 4 imperi", forma: "gruppo", foglie: [
        { t: "russo" }, { t: "austro-ungarico" }, { t: "tedesco → repubblica" }, { t: "ottomano → Turchia" },
      ] },
      { n: 31, h: "Turchia di Atatürk", foglie: [
        { t: "Ankara, vittoria sui greci 1922" }, { t: "Stato laico: niente poligamia e velo, alfabeto latino, calendario gregoriano" },
      ] },
      { n: 32, h: "Medio Oriente", forma: "tempo", foglie: [
        { l: "1915-1916", t: "Husain-McMahon: Stato arabo promesso" },
        { l: "1916", t: "<b>Sykes-Picot</b>: Siria, Libano → Francia; Iraq → GB" },
        { l: "1917", t: "<b>Balfour</b>: Palestina «focolare nazionale» ebraico" },
        { l: "dopo 1920", t: "mandati → instabilità" },
      ] },
      { n: 33, h: "Stato etnico → ", forma: "catena", foglie: [
        { t: "autodeterminazione" }, { t: "spostamenti di popoli" }, { t: "deportazioni" }, { t: "<b>genocidio armeno</b> 1915 (≈ 1,2 su 1,8 milioni)" },
      ] },
    ],
  },
  {
    centro: "Rivoluzione russa (1917-1924)<br><small>febbraio · ottobre · regime · guerra civile · NEP · URSS</small>",
    rami: [
      { n: 34, h: "Partiti", largo: true, foglie: [
        { t: tab(["partito", "idee"], [
          ["cadetti (KD)", "liberali, Duma"],
          ["socialdemocratici (1903)", "<b>bolscevichi</b>: rivoluzionari di professione · <b>menscevichi</b>: moderati"],
          ["socialisti rivoluzionari", "contadini, socialismo agrario"],
        ]) },
      ] },
      { n: 35, h: "1917", forma: "tempo", largo: true, foglie: [
        { l: "23-27/2", t: "Pietrogrado: donne, operai Putilov, soldati" },
        { l: "3/3", t: "fine dei Romanov → governo provvisorio (L'vov) + soviet: <b>doppio potere</b>" },
        { l: "3/4", t: "Lenin: <b>tesi di aprile</b>" },
        { l: "3-4/7", t: "insurrezione fallita, Lenin in Finlandia" },
        { l: "agosto", t: "<b>Kornilov</b> contro il governo di Kerenskij → fermato dai bolscevichi" },
        { l: "24-25/10", t: "Palazzo d'Inverno: presa del potere" },
      ] },
      { n: 36, h: "Tesi di aprile", forma: "gruppo", foglie: [
        { t: "pace subito" }, { t: "terra ai contadini" }, { t: "tutto il potere ai soviet" }, { t: "rivoluzione senza fase borghese" },
      ] },
      { n: 37, h: "Febbraio: catena", forma: "catena", foglie: [
        { t: "sconfitte, fame" }, { t: "protesta l'8 marzo (23/2 giuliano)" }, { t: "soldati con gli insorti" }, { t: "abdicazione" },
      ] },
      { n: 38, h: "Doppio potere", forma: "confronto", colonne: [
        { h: "governo provvisorio", foglie: [{ t: "liberali, borghesia" }, { t: "guerra come prima" }] },
        { h: "soviet", foglie: [{ t: "SR, menscevichi; operai, contadini, soldati" }, { t: "solo guerra difensiva" }] },
      ] },
      { n: 39, h: "Marx / Lenin", forma: "confronto", colonne: [
        { h: "Marx", foglie: [{ t: "rivoluzione nei paesi capitalisti avanzati" }] },
        { h: "Lenin", foglie: [{ t: "Russia contadina, presa violenta del potere (guardie rosse)" }] },
      ] },
      { n: 40, h: "Regime", foglie: [
        { t: "decreti sulla <b>pace</b> e sulla <b>terra</b>" },
        { t: "nazionalizzazioni · 8 ore · Consiglio dei commissari del popolo" },
        { t: "<b>Ceka</b> · Costituente sciolta (bolscevichi 25%, SR 58%)" },
        { t: "Costituzione 1918 · <b>dittatura del proletariato</b>" },
        { t: "donne: divorzio, parità, maternità, aborto 1920, Ženotdel" },
        { t: "Agit-Prop: Majakovskij, Rodčenko" },
      ] },
      { n: 41, h: "Komintern (1919)", foglie: [
        { t: "Terza Internazionale · 21 punti (1920)" }, { t: "→ divisione comunisti / socialisti" },
      ] },
      { n: 42, h: "Guerra civile 1918-1920", forma: "confronto", colonne: [
        { h: "bianchi", foglie: [{ t: "generali zaristi + Intesa (anche Italia)" }, { t: "pogrom, divisi, contro i contadini" }] },
        { h: "rossi", foglie: [{ t: "Armata rossa (Trotskij), leva obbligatoria" }, { t: "zar fucilato 1918" }] },
      ] },
      { n: 43, h: "Secessioni", foglie: [
        { t: "indipendenti: Finlandia, baltici, Polonia (Riga 1921)" }, { t: "riprese: Caucaso, Bielorussia, Ucraina 1922" },
      ] },
      { n: 44, h: "Economia", forma: "confronto", colonne: [
        { h: "comunismo di guerra", foglie: [{ t: "requisizioni, lavoro militarizzato" }, { t: "→ carestia, mercato nero, Kronštadt 1921" }] },
        { h: "NEP (1921)", foglie: [{ t: "eccedenze vendibili, mercato" }, { t: "→ crescita" }] },
      ] },
      { n: 45, h: "URSS", forma: "tempo", foglie: [
        { l: "1922", t: "Stalin segretario · 30/12 nasce l'<b>URSS</b>" },
        { l: "1924", t: "Costituzione · morte di Lenin → Stalin vs Trotskij" },
      ] },
      { n: 46, h: "Poteri nell'URSS", foglie: [
        { t: tab(null, [["Congresso dei soviet", "legislativo"], ["Commissari del popolo", "esecutivo"], ["Corte suprema", "giudiziario"], ["<b>Partito</b>: Comitato centrale, Politburo", "decide davvero"]]) },
      ] },
      { n: 47, h: "Contro la Chiesa", foglie: [
        { t: "1918 separazione Stato-Chiesa, beni sequestrati" }, { t: "clero ucciso e deportato (metropolita Beniamino 1922)" },
      ] },
    ],
  },
];
