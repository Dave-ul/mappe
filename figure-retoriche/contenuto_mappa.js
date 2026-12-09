// Mappa di Italiano: le figure retoriche (verifica del 15/12/2026). 1 foglio A4 fronte-retro, da ricopiare a mano.
// Definizioni brevi da figure.js (stesse fonti della spiegazione); niente esempi né rimandi, come chiede la skill mappe-studio.
const figure = require("./figure.js");

const righe = (fam) => figure.filter((f) => f.fam === fam).map((f) => [`<b>${f.nome}</b>`, f.breve]);

const facciate = [
  {
    titolo: "Figure retoriche · 1/2",
    sezioni: [
      {
        titolo: "Tre famiglie",
        box: [
          {
            mem: true, h: "Che cosa guardo", w: 6,
            tab: [
              ["<b>suono</b>", "come <b>suonano</b> le parole (fonetica)"],
              ["<b>significato</b>", "che cosa <b>vogliono dire</b>: senso spostato (semantica)"],
              ["<b>posizione</b>", "<b>ordine</b> e <b>ripetizione</b> delle parole nella frase e nel verso"],
            ],
          },
        ],
      },
      {
        titolo: "Suono",
        box: [{ mem: true, h: "Figure di suono", w: 6, tab: righe("suono") }],
      },
      {
        titolo: "Significato",
        box: [{ mem: true, h: "Paragoni e scambi di parole", w: 6, tab: righe("significato").slice(0, 9) }, {
          mem: true, h: "Vedo → è", w: 6,
          tab: [
            ["paragone con «come»", "similitudine · senza → metafora · testo intero → allegoria"],
            ["scambio di parole", "legame logico → metonimia · quantità → sineddoche"],
            ["parola ripetuta", "inizio → anafora · fine → epifora · fine→inizio → anadiplosi · di fila → iterazione"],
          ],
        }],
      },
    ],
  },
  {
    titolo: "Figure retoriche · 2/2",
    sezioni: [
      {
        titolo: "Significato",
        box: [{ mem: true, h: "Opposti, sensi, tono", w: 6, tab: righe("significato").slice(9) }, {
          mem: true, h: "Vedo → è", w: 6,
          tab: [
            ["opposti", "in una sola espressione → ossimoro · in parti diverse → antitesi"],
            ["frase che si ferma", "fingo di tacere ma dico → preterizione · taccio davvero (...) → reticenza"],
          ],
        }],
      },
      {
        titolo: "Posizione",
        box: [{ mem: true, h: "Ordine e ripetizione", w: 6, tab: righe("posizione") }],
      },
    ],
  },
];
facciate.legenda = "⇐ si collega a";
facciate.scala = 1.45;
module.exports = facciate;
