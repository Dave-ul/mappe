// Mappa d'esame della metodologia dell'allenamento (Scienze motorie, dispensa del prof di 10 pagine): parole chiave
// e tabelle della spiegazione (inventario.tsv), senza esempi svolti né frasi pronte.
// Dalla radice del repo: node genera_albero.js allenamento ~/Documenti/Scuola/Mappe/Scienze\ motorie/Mappa_metodologia_allenamento.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

module.exports = [
  {
    centro: "Metodologia dell'allenamento<br><small>adattamento · supercompensazione · carico</small>",
    rami: [
      { n: 1, h: "Allenamento", forma: "riquadro", foglie: [
        { t: "ripetizione <b>sistematica</b> di esercizi" },
        { t: "→ modificazioni strutturali, metaboliche, funzionali" },
        { t: "obiettivo: <b>stato di forma</b> ottimale alla competizione" },
      ] },
      { n: 2, h: "Caratteri", forma: "gruppo", foglie: [
        { t: "lungo e complesso" }, { t: "sistematico" }, { t: "globale" }, { t: "fisico e mentale" }, { t: "base scientifica e medica" },
      ] },
      { n: 3, h: "Cosa sviluppa", forma: "gruppo", foglie: [
        { t: "salute" }, { t: "educazione" }, { t: "sviluppo armonioso" }, { t: "tecnica e tattica" }, { t: "qualità specifiche" },
      ] },
      { n: 4, h: "Fattori della prestazione", foglie: [
        { t: tab(["fattore", "sport"], [
          ["condizionali: forza", "sollevamento pesi"],
          ["condizionali: resistenza", "maratona"],
          ["condizionali: velocità", "100 m"],
          ["senso-motori, abilità", "ginnastica artistica"],
          ["cognitivi (strategia, tattica)", "giochi di situazione"],
        ]) },
        { t: "<b>modello di prestazione</b>: impegno fisiologico, movimento, situazione → guida l'allenatore" },
        { t: "<b>metodologia</b>: principi comuni e metodi per alzare la prestazione" },
      ] },
      { n: 5, h: "Adattamento", forma: "catena", foglie: [
        { t: "<b>omeostasi</b>" }, { t: "stimolo intenso" }, { t: "instabilità (fatica)" }, { t: "riparazione + difese" }, { t: "più stabilità, potenzialità, tolleranza" },
      ] },
      { n: 6, h: "Stimoli", forma: "confronto", colonne: [
        { h: "quotidiani", foglie: [{ t: "i sistemi di regolazione mantengono l'omeostasi" }] },
        { h: "intensi", foglie: [{ t: "instabilità da affaticamento → adattamento" }] },
      ] },
      { n: 7, h: "Effetti", forma: "gruppo", foglie: [
        { t: "immediati" }, { t: "permanenti" }, { t: "cumulativi" },
      ] },
      { n: 8, h: "Supercompensazione", forma: "passi", foglie: [
        { t: "livello iniziale L1" },
        { t: "<b>carico → dispendio</b>: la capacità scende fino a EP (fatica)" },
        { t: "<b>ristoro</b>: recupero, la curva risale" },
        { t: "<b>supercompensazione</b>: sopra L1 → momento di riallenarsi" },
        { t: "senza nuovo stimolo: <b>ritorno</b> a L1" },
      ] },
      { n: 9, h: "Quando ridare il carico", foglie: [
        { t: tab(["recupero", "risultato"], [
          ["troppo breve", "prestazione scende"],
          ["troppo lungo", "«perde la memoria»: niente"],
          ["giusto (in supercompensazione)", "prestazione cresce"],
        ]) },
      ] },
      { n: 10, h: "Eterocronismo", largo: true, foglie: [
        { t: tab(["funzione", "indirizzo", "supercompensazione", "ricordo"], [
          ["fosfocreatina", "forza-velocità", "≈ 30 min", "—"],
          ["glicogeno", "resistenza", "2-3 ore", "7-10 giorni"],
          ["proteine", "trofismo muscolare", "36-48 ore", "20-30 giorni"],
          ["enzimi ciclo di Krebs", "potenza aerobica", "—", "20-40 giorni"],
        ]) },
        { t: "tempi di recupero diversi per ogni funzione" },
      ] },
      { n: 11, h: "Il carico", largo: true, foglie: [
        { t: tab(["parametro", "cos'è", "si misura con"], [
          ["<b>intensità</b>", "forza del singolo stimolo", "velocità, tempo, distanza, resistenza"],
          ["<b>durata</b>", "singolo stimolo o serie", "tempo, distanza"],
          ["<b>volume</b>", "numero di stimoli nella seduta", "tempo, distanza"],
          ["<b>densità</b>", "stimoli / recuperi", "tempi o %"],
        ]) },
        { t: "stimoli = esercizi, mezzo del carico fisico" },
      ] },
    ],
  },
  {
    centro: "Energia e programmazione<br><small>ATP · tre sistemi · frequenza cardiaca · cicli</small>",
    rami: [
      { n: 12, h: "ATP", forma: "riquadro", foglie: [
        { t: "adenosin-tri-fosfato: unica molecola usata dai muscoli" },
        { t: "ATP → ADP + P + energia" },
        { t: "gli alimenti ricostruiscono l'ATP" },
      ] },
      { n: 13, h: "Reazioni", foglie: [
        { t: "alattacido: CP → ATP + C + P" },
        { t: "lattacido: glucosio → ATP + acido lattico" },
        { t: "aerobico: zuccheri/grassi + O₂ → ATP + H₂O + CO₂" },
      ] },
      { n: 14, h: "Tre sistemi energetici", largo: true, foglie: [
        { t: tab(["", "alattacido", "lattacido", "aerobico"], [
          ["ossigeno", "no", "no", "sì"],
          ["combustibile", "creatinfosfato", "glicogeno (glucosio)", "zuccheri e grassi"],
          ["prodotti", "C e P", "acido lattico", "H₂O e CO₂"],
          ["durata", "≈ 10″", "< 1 minuto", "lunga"],
          ["potenza", "<b>grande</b>", "minore", "poca"],
          ["capacità", "piccola", "maggiore", "<b>molta</b>"],
        ]) },
        { t: "alattacido: per primo, CP ricostruito dall'aerobico · lattacido: demolizione incompleta, l'acido lattico inibisce · aerobico: demolizione completa" },
        { t: "<b>potenza</b> = energia nell'unità di tempo · <b>capacità</b> = energia totale disponibile" },
      ] },
      { n: 15, h: "Controllo: frequenza cardiaca", forma: "riquadro", largo: true, foglie: [
        { t: "FC e FR ∝ sforzo · pp/1′ · valori individuali" },
        { t: "$\\text{FC}_{max}=220-\\text{età}$ &nbsp;&nbsp; $\\text{FC}_{all}=\\%\\,\\text{sforzo}\\times\\text{FC}_{max}$" },
      ] },
      { n: 16, h: "Zone di FC", largo: true, foglie: [
        { t: tab(["zona", "% FCmax", "consigliata per", "durata"], [
          ["5 massima", "90-100", "resistenza anaerobica, potenza muscolare, sprint", "0-2 min"],
          ["4 anaerobica", "80-89", "potenza, soglia anaerobica, prestazioni massime", "2-10 min"],
          ["3 aerobica", "70-79", "resistenza: cuore, polmoni, vasi, ritarda l'acido lattico", "10-40 min"],
          ["2 controllo del peso", "60-69", "dimagrimento: usa grassi e carboidrati", "40-80 min"],
          ["1 moderata", "50-59", "riscaldamento, defaticamento, circolazione", "a lungo"],
          ["0 riposo", "< 50", "—", "—"],
        ]) },
      ] },
      { n: 17, h: "Programmare", forma: "gruppo", foglie: [
        { t: "obiettivi" }, { t: "mezzi" }, { t: "tempo" }, { t: "<b>progressione</b>: da facile a difficile" }, { t: "<b>adeguatezza</b>: adatto agli allievi" },
      ] },
      { n: 18, h: "Durata del piano", foglie: [
        { t: "lunghissimo termine: vita sportiva" },
        { t: "poliennale: quadriennio olimpico" },
        { t: "annuale: stagione" },
        { t: "<b>periodizzazione</b>: carichi nel tempo → forma al momento giusto" },
      ] },
      { n: 19, h: "Cicli", forma: "catena", foglie: [
        { t: "<b>megaciclo</b> 2-3 stagioni" }, { t: "<b>macrociclo</b> stagione, finisce con una gara importante" }, { t: "<b>mesociclo</b> 3-6 sett. (tabella 2-6), una qualità" }, { t: "<b>microciclo</b> 3-4 ÷ 10-14 giorni, di solito 7" }, { t: "<b>seduta</b> unità fondamentale" },
      ] },
      { n: 20, h: "Seduta", forma: "passi", foglie: [
        { t: "<b>riscaldamento</b>: fisico e psicologico, adatto allo sforzo" },
        { t: "<b>fase centrale</b>: obiettivo specifico + esercitazioni parallele" },
        { t: "<b>defaticamento</b>: ritorno attivo al riposo" },
      ] },
    ],
  },
];
