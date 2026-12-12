// Mappa di Sistemi Automatici (A4 verticale fronte-retro, nero + blu, forme miste): trasformata e antitrasformata
// di Laplace (G1, G2), funzioni di trasferimento e risposte (H1). Tutte le formule e parole di contenuto_mappa.js
// (versione a riquadri, sostituita) e, dal 2026-12-09, quelle della spiegazione completa (spiegazione.js e le sue parti),
// senza dimostrazioni né esempi. Grafici nero e blu da img_mappa.py. Dalla radice del repo:
// node genera_albero.js sistemi-laplace ~/Documenti/Scuola/Mappe/Sistemi\ Automatici/Mappa_sistemi_laplace.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

const facciate = [
  {
    centro: "Sistemi · trasformata e antitrasformata di Laplace<br><small>trasformata · antitrasformata</small>",
    rami: [
      { n: 1, h: "Cos'è e perché", forma: "riquadro", foglie: [
        { t: "$F(s)=\\mathcal{L}\\{f(t)\\}=\\int_0^{\\infty}f(t)\\,e^{-st}\\,dt$" },
        { t: "$s=\\alpha+j\\omega$ · biunivoca · $f(t)=\\mathcal{L}^{-1}\\{F(s)\\}$ antitrasformata" },
        { t: "derivo → $\\times s$ · integro → $\\div s$ · eq. differenziale → eq. algebrica" },
        { t: "integro da 0: $f(t)$ per $t<0$ non conta" },
      ] },
      { n: 2, h: "Percorso indiretto", forma: "catena", foglie: [
        { t: "problema in $t$" }, { t: "$\\mathcal{L}$" }, { t: "algebra in $s$" }, { t: "$\\mathcal{L}^{-1}$" }, { t: "soluzione in $t$" },
      ] },
      { n: 3, h: "Tabella minima", foglie: [
        { t: tab(["$f(t)$", "$F(s)$"], [
          ["$1$ gradino", "$\\frac1s$"],
          ["$t$ rampa (45°)", "$\\frac1{s^2}$"],
          ["$t^2$", "$\\frac2{s^3}$"],
          ["$t^n$", "$\\frac{n!}{s^{n+1}}$, $n!=n(n-1)\\cdots1$"],
          ["$\\delta(t)$ impulso (area 1)", "$1$"],
          ["$e^{kt}$", "$\\frac{1}{s-k}$"],
          ["$\\sin\\omega t$", "$\\frac{\\omega}{s^2+\\omega^2}$"],
          ["$\\cos\\omega t$", "$\\frac{s}{s^2+\\omega^2}$"],
          ["$\\frac{e^{-at}-e^{-bt}}{b-a}$", "$\\frac{1}{(s+a)(s+b)}$"],
        ]) },
        { t: "Eulero: $\\sin\\alpha=\\frac{e^{j\\alpha}-e^{-j\\alpha}}{2j}$ · $\\cos\\alpha=\\frac{e^{j\\alpha}+e^{-j\\alpha}}{2}$" },
        { t: "$e^{\\pm j\\alpha}=\\cos\\alpha\\pm j\\sin\\alpha$" },
      ] },
      { n: 4, h: "Teoremi", foglie: [
        { t: tab(null, [
          ["linearità", "$k_1f_1+k_2f_2$ → $k_1F_1+k_2F_2$"],
          ["traslazione in $s$", "$f(t)\\,e^{kt}$ → $F(s-k)$: trasformo senza $e^{kt}$, poi $s-k$ al posto di $s$"],
          ["ritardo", "$f(t-k)$ → $e^{-ks}F(s)$: ritardo di $k$ secondi"],
          ["derivata", "$sF-f(0)$"],
          ["2ª", "$s^2F-sf(0)-f'(0)$"],
          ["integrale", "$\\frac{F(s)}{s}$"],
          ["per $t$", "$t\\,f(t)$ → $-\\frac{dF}{ds}$"],
        ]) },
        { t: "valore finale (regime): $\\lim_{t\\to\\infty}f(t)=\\lim_{s\\to0}sF(s)$" },
        { t: "valore iniziale: $\\lim_{t\\to0}f(t)=\\lim_{s\\to\\infty}sF(s)$" },
      ] },
      { n: 5, h: "Equazione differenziale (RC)", forma: "passi", foglie: [
        { t: "equazione: $\\tau\\,\\frac{dv_C}{dt}+v_C=E$" },
        { t: "trasformo (linearità + derivata)" },
        { t: "algebra: $V_C(s)=\\frac{E}{s\\,(\\tau s+1)}$" },
        { t: "fratti semplici, antitrasformo: $E\\left(1-e^{-t/\\tau}\\right)$" },
      ] },
      { n: 6, h: "Fratti semplici", foglie: [
        { t: "un fratto per ogni fattore del denominatore, una costante sopra" },
        { t: "polo $p$ → $\\frac{A}{s-p}$ · polo doppio → $\\frac{A}{(s-p)^2}+\\frac{A_1}{s-p}$" },
        { t: "polo di grado $n$ → $n$ fratti, dal grado $n$ fino a 1" },
        { t: "poli complessi: stesso metodo, poi Eulero" },
      ] },
      { n: 7, h: "Due metodi", largo: true, forma: "confronto", colonne: [
        { h: "sistema", foglie: [
          { t: "m.c.m. → stessi coefficienti di $s^0, s^1,\\dots$ → sistema" },
          { t: "numeratori uguali per ogni $s$ → coefficienti uguali grado per grado" },
          { t: "vale sempre" },
        ] },
        { h: "residui", foglie: [
          { t: "$A=\\left[U(s)\\,(s-p)^n\\right]_{s=p}$ (grado massimo $n$)" },
          { t: "grado $n-k$: derivo $k$ volte, divido per $k!$ · o un $s$ comodo" },
          { t: "comodi con poli semplici; multipli → misto: residui per il grado massimo, poi un $s$ comodo" },

        ] },
      ] },
      { n: 8, h: "Vedo → antitrasformo", largo: true, foglie: [
        { t: tab(["$U(s)$", "$\\frac{A}{s}$", "$\\frac{A}{s^2}$", "$\\frac{A}{s-p}$", "$\\frac{A}{(s-p)^2}$", "$\\frac{1}{1+\\tau s}$", "$\\frac{\\omega}{(s+a)^2+\\omega^2}$"], [
          ["$u(t)$", "$A$", "$A\\,t$", "$A\\,e^{pt}$", "$A\\,t\\,e^{pt}$", "$\\frac1\\tau e^{-t/\\tau}$", "$e^{-at}\\sin\\omega t$"],
        ]) },
      ] },
    ],
  },
  {
    centro: "Sistemi · funzioni di trasferimento e risposte<br><small>funzione di trasferimento · risposte</small>",
    rami: [
      { n: 1, h: "Cos'è e come si calcola", foglie: [
        { t: "$G(s)=\\frac{U(s)}{I(s)}$ · $U=G\\,I$ (c.i. nulle)" },
        { t: "legame differenziale → algebrico → blocco $I(s)\\to\\boxed{G(s)}\\to U(s)$" },
        { t: tab(["", "nel tempo", "in $s$"], [
          ["R", "$v=R\\,i$", "$R$"],
          ["C", "$i=C\\,\\frac{dv}{dt}$", "$\\frac1{sC}$"],
          ["L", "$v=L\\,\\frac{di}{dt}$", "$sL$"],
        ]) },
        { t: "partitore, paralleli → divido per l'ingresso" },
        { t: "RC: $G=\\frac{1}{1+\\tau s}$, $\\tau=RC$" },
      ] },
      { n: 2, h: "Poli e zeri", foglie: [
        { t: "poli $p$: radici del denominatore" },
        { t: "zeri $z$: radici del numeratore" },
        { t: "$(s+2)$ → $p=-2$: segno cambiato" },
        { t: "oltre il 2° grado: Ruffini (divisori del termine noto)" },
      ] },
      { n: 3, h: "Due forme", largo: true, forma: "confronto", colonne: [
        { h: "poli e zeri", foglie: [
          { t: "$\\mu\\,\\frac{(s-z_1)\\cdots}{s^g\\,(s-p_1)\\cdots}$" },
          { t: "coefficiente di $s$ = 1" },
        ] },
        { h: "costanti di tempo", foglie: [
          { t: "$K\\,\\frac{(1+T_1s)\\cdots}{s^g\\,(1+\\tau_1s)\\cdots}$" },
          { t: "termine noto = 1; $K$ guadagno statico ($K\\neq\\mu$)" },
        ] },
        { h: "⇄", foglie: [
          { t: "$p=-\\frac1\\tau$ · $z=-\\frac1T$" },
          { t: "$g$ = n° di poli nulli" },
        ] },
      ] },
      { n: 4, h: "Passi", forma: "catena", foglie: [
        { t: "$G(s)$" }, { t: "$I(s)$ $=\\mathcal{L}\\{i(t)\\}$" }, { t: "$U=G\\cdot I$" }, { t: "$u(t)=\\mathcal{L}^{-1}\\{U\\}$" },
        { t: "impulso $I=1$ ($U=G$) · gradino $\\frac{A}{s}$ · rampa $\\frac1{s^2}$" },
      ] },
      { n: 5, h: "Primo ordine $\\frac{1}{1+\\tau s}$", foglie: [
        { t: tab(["ingresso", "uscita"], [
          ["gradino $E$", "$E\\left(1-e^{-t/\\tau}\\right)$"],
          ["rampa $t$", "$t-\\tau+\\tau e^{-t/\\tau}$ · insegue con ritardo $\\tau$"],
        ]) },
        { t: "$\\tau$: la tangente nell'origine incontra l'asintoto in $t=\\tau$" },
      ] },
      { n: 7, h: "Gradino e rampa", foglie: [
        { img: "mappa_gradino_rc.svg", alto: 23 },
        { img: "mappa_rampa_rc.svg", alto: 23 },
      ] },
      { n: 6, h: "Analogie", da: "RC", foglie: [
        { t: tab(["elettrico", "idraulico", "termico"], [
          ["tensione $v$", "altezza $h$", "temperatura $\\theta$"],
          ["corrente $i$", "portata $q$", "flusso di calore"],
          ["$C$", "$C_I$ (base)", "$C_T$"],
          ["$R$", "$R_I$ (valvola)", "$R_T$"],
        ]) },
      ] },
      { n: 8, h: "Sistemi idraulici e termici", da: "RC", largo: true, foglie: [
        { t: tab(["sistema", "$G(s)$", "risposta", "come"], [
          ["serbatoio semplice, corpo che si scalda", "$\\frac{1}{1+\\tau s}$", "$h_i\\left(1-e^{-t/\\tau}\\right)$", "carica di C"],
          ["afflusso costante $q_i$, flusso di calore", "$\\frac{1}{sC}$", "$\\frac{q_i}{C}\\,t$", "carica a corrente costante"],
          ["svuotamento, raffreddamento", "", "$h_0\\,e^{-t/\\tau}$", "scarica di C"],
        ]) },
        { t: "$q=C\\frac{dh}{dt}$ · $R=\\frac{h_i-h_u}{q}$ · $\\tau=RC$ (termici: $C_T$, $R_T$)" },
      ] },
    ],
  },
];

facciate.legenda = "Sistemi · Laplace, funzioni di trasferimento, risposte";
module.exports = facciate;
