// Mappa di Storia: dopoguerra italiano e fascismo, crisi del 1929, regime fascista. 1 foglio A4 fronte-retro, da ricopiare a mano.
// Solo date, parole chiave, catene causa → effetto e tabelle; niente frasi pronte né rimandi (criteri della skill mappe-studio).
// Fatti presi dalla spiegazione (cap7_*.js, cap8_*.js, cap9_*.js), errori delle fonti già corretti.
// Dalla radice del repo: node genera_mappa.js storia-fascismo ~/Documenti/Scuola/Mappe/Storia/Mappa_dopoguerra_crisi29_regime_fascista.pdf

const nw = (t) => `<span style="white-space:nowrap">${t}</span>`;

const facciate = [
  {
    titolo: "Dopoguerra, fascismo, crisi del '29 · 1/2",
    sezioni: [
      {
        titolo: "Italia 1919-1921: dopoguerra e partiti nuovi",
        box: [
          {
            mem: true, h: "Chi è scontento → che cosa vuole", w: 3,
            tab: [
              ["contadini Sud", "la terra promessa in guerra"],
              ["operai", "8 ore, salari contro l'inflazione"],
              ["ceto medio", "impoverito dall'inflazione"],
              ["reduci, mutilati", "lavoro, vita normale"],
            ],
          },
          {
            mem: true, h: "Vittoria mutilata", w: 3,
            flow: ["patto di Londra non rispettato: niente Dalmazia né Fiume", "12/9/1919 D'Annunzio occupa Fiume",
              "12/11/1920 Rapallo: Fiume città-Stato", "dic. 1920 «Natale di sangue»"],
          },
          {
            mem: true, h: "Partiti nuovi e biennio rosso", w: 6,
            tab: [
              [nw("gen. 1919"), "PPI (cattolici) · 23/3/1919 Fasci di combattimento (Milano, piazza San Sepolcro)"],
              [nw("nov. 1919"), "elezioni con il proporzionale: primi i socialisti, poi i popolari"],
              [nw("1919-1920"), "biennio rosso: scioperi, fabbriche occupate al Nord, terre occupate al Sud → paura di industriali e agrari"],
              [nw("21/1/1921"), "Livorno: nasce il PCd'I · 1922 PSU"],
            ],
          },
        ],
      },
      {
        titolo: "Crisi del 1929 e New Deal",
        box: [
          {
            mem: true, h: "Catena", w: 6,
            flow: ["anni Venti: boom e speculazione in Borsa", "sovrapproduzione: salari fermi",
              "24/10/1929 giovedì nero", "fallimenti, disoccupazione", "prestiti USA ritirati → crisi mondiale"],
          },
          {
            mem: true, h: "Hoover → Roosevelt", w: 3,
            tab: [
              ["Hoover (liberismo)", "pareggio di bilancio, dollaro stabile, dazi"],
              ["Roosevelt (Keynes)", "eletto nov. 1932: spesa pubblica, Stato che interviene, dollaro svalutato"],
            ],
          },
          {
            mem: true, h: "New Deal (1933)", w: 3,
            tab: [
              ["Emergency Banking Act", "Federal Reserve = Banca centrale"],
              ["AAA", "prezzi agricoli, eccedenze"],
              ["NIRA", "lavori pubblici, quote"],
              ["TVA", "elettricità dal Tennessee"],
              [nw("1935 Social Security Act"), "primo Stato sociale"],
            ],
          },
          {
            mem: true, h: "Nel mondo", w: 6,
            tab: [
              ["Europa", "1931 sterlina svalutata, Commonwealth · Germania autoritaria, Giappone militarista"],
              ["periferie", "1930 marcia del sale (Gandhi) → 1935 Indian Government Act · 1936-38 rivolta araba in Palestina · 1930 Vargas (Brasile), populismi"],
            ],
          },
        ],
      },
    ],
  },
  {
    titolo: "Il regime fascista · 2/2",
    sezioni: [
      {
        titolo: "1921-1925: dal fascismo agrario alla dittatura",
        box: [
          {
            mem: true, h: "Catena", w: 6,
            flow: ["squadrismo agrario", "nov. 1921 PNF", "27-28/10/1922 marcia su Roma",
              "30/10/1922 Mussolini capo del governo", "dic. 1922 pieni poteri, Gran Consiglio", "1923 MVSN, legge Acerbo",
              "1924 elezioni: Lista nazionale 65%", "10/6/1924 Matteotti ucciso → Aventino", "3/1/1925 discorso della responsabilità"],
          },
        ],
      },
      {
        titolo: "La dittatura",
        box: [
          {
            mem: true, h: "Leggi fascistissime e repressione", w: 6,
            tab: [
              [nw("24/12/1925"), "capo del governo responsabile solo davanti al re"],
              [nw("31/1/1926"), "il governo fa le leggi (legislativo + esecutivo)"],
              [nw("4/2/1926"), "podestà nominato al posto del sindaco"],
              [nw("3/4/1926"), "niente sciopero; solo il sindacato fascista"],
              [nw("fine 1926"), "attentato di Bologna (31/10) → partito unico, stampa chiusa, Tribunale speciale, pena di morte, confino"],
              [nw("1927-1930"), "1927 OVRA · 1928 Gran Consiglio organo supremo · 1929 plebiscito 98% · 1930 Codice Rocco"],
            ],
          },
        ],
      },
      {
        titolo: "Consenso ed economia",
        box: [
          {
            mem: true, h: "Consenso", w: 3,
            tab: [
              ["duce", "culto del capo, romanità"],
              ["media", "radio EIAR, Istituto Luce, Minculpop"],
              ["scuola", "riforma Gentile (1923)"],
              ["giovani", "ONB → 1937 GIL"],
              ["donne", "mogli e madri"],
              ["Chiesa", "11/2/1929 Patti lateranensi: trattato, convenzione finanziaria, concordato"],
            ],
          },
          {
            mem: true, h: "Economia", w: 3,
            flow: [nw("1922-25 liberismo"), "1925 inflazione → protezionismo, battaglia del grano, bonifica", "1926-27 Quota 90",
              "1927 Carta del Lavoro → corporativismo", "1931 IMI, 1933 IRI", "1936 sanzioni → autarchia"],
          },
        ],
      },
      {
        titolo: "Politica estera e razzismo",
        box: [
          {
            mem: true, h: "Politica estera e leggi razziali", w: 6,
            tab: [
              [nw("1924-1925"), "Fiume all'Italia · patto di Locarno"],
              [nw("1923-1932"), "Libia riconquistata (Omar al-Mukhtar impiccato, 1931)"],
              [nw("apr. 1935"), "Stresa con Francia e Gran Bretagna (Austria)"],
              [nw("1935-1936"), "Etiopia (gas) → sanzioni della Società delle Nazioni · 9/5/1936 impero"],
              [nw("ott. 1936"), "Asse Roma-Berlino · 1938 Monaco · apr. 1939 Albania"],
              [nw("1938-1939"), "Manifesto degli scienziati razzisti → 6/10/1938 Dichiarazione sulla razza → ebrei fuori da scuole, esercito, enti pubblici; niente matrimoni misti"],
            ],
          },
        ],
      },
    ],
  },
];
facciate.legenda = "⇐ si collega a";
facciate.scala = 1.45;
module.exports = facciate;
