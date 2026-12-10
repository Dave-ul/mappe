// Soluzioni di esercizi.js (Sistemi Automatici), controllate con sympy da verifica.py (45/45).
// Dalla radice del repo: node genera_doc.js sistemi-esercizi/soluzioni.js ~/Documenti/Scuola/Fonti/Sistemi\ Automatici/Spiegazioni/Soluzioni_laplace_bode.pdf
const tab = (intest, righe) => ({ t: "tab", intest, righe });
module.exports = {
  titolo: "Soluzioni · Laplace, f.d.t., Bode",
  blocchi: [
    { t: "titolo", testo: "Soluzioni: Laplace, funzioni di trasferimento, secondo ordine, Bode", sotto: "Correggi con una penna di un altro colore · risultati controllati con sympy" },

    { t: "sez", testo: "A · Domande" },
    { t: "sol", n: "A1", righe: ["Le equazioni differenziali nel tempo diventano equazioni <b>algebriche</b> in $s$: trasformo, risolvo con l'algebra, antitrasformo (fratti semplici e tabella). Derivare diventa moltiplicare per $s$, integrare dividere per $s$."] },
    { t: "sol", n: "A2", righe: ["$G(s)=\\frac{U(s)}{I(s)}$ con condizioni iniziali nulle: dipende solo dal sistema. <b>Zeri</b>: radici del numeratore; <b>poli</b>: radici del denominatore (decidono la stabilità: tutti con parte reale negativa). Forma <b>poli-zeri</b> $K'\\frac{(s-z_1)\\cdots}{(s-p_1)\\cdots}$ e forma a <b>costanti di tempo</b> $K\\frac{(1+sT_1)\\cdots}{(1+s\\tau_1)\\cdots}$."] },
    { t: "sol", n: "A3", righe: ["$f(0^+)=\\lim_{s\\to\\infty}sF(s)$; $f(\\infty)=\\lim_{s\\to0}sF(s)$, solo se il limite nel tempo esiste (poli di $sF$ con parte reale negativa)."] },
    { t: "sol", n: "A4", righe: ["$\\omega_n$: pulsazione naturale (rapidità), $\\xi$: smorzamento. $\\xi>1$: due poli reali distinti, nessuna oscillazione; $\\xi=1$: polo reale doppio, critico; $0<\\xi<1$: poli complessi coniugati $-\\xi\\omega_n\\pm j\\omega_n\\sqrt{1-\\xi^2}$, risposta oscillante smorzata ($\\xi=0$: oscillazione permanente)."] },
    { t: "sol", n: "A5", righe: ["Con i logaritmi il <b>prodotto</b> dei fattori diventa una <b>somma</b>: ogni fattore si disegna da solo e si sommano i grafici; la scala log mostra molte decadi di frequenza in poco spazio."] },
    { t: "sol", n: "A6", righe: ["Modulo: 0 dB fino a $1/\\tau$, poi −20 dB/dec; errore massimo alla pulsazione d'angolo: 3 dB. Fase: 0° fino a $0{,}1/\\tau$, −45°/dec, −90° da $10/\\tau$; a $1/\\tau$ vale −45° (lì coincide con la reale)."] },

    { t: "sez", testo: "B · Trasformate e antitrasformate" },
    { t: "sol", n: "1", righe: ["a) $\\frac3s$ &nbsp; b) $\\frac{2}{s^2}$ &nbsp; c) $\\frac{1}{s+4}$ &nbsp; d) $\\frac{10}{s^2+4}$ &nbsp; e) $\\frac{1}{(s+1)^2}$ (traslazione in $s$) &nbsp; f) $\\frac{s+2}{(s+2)^2+9}$ &nbsp; g) $\\frac4s-\\frac{3}{s+2}$ (linearità)"] },
    { t: "sol", n: "2", righe: [
      "a) $\\frac{A}{s}+\\frac{B}{s+3}$: $A=\\frac63=2$, $B=\\frac{6}{-3}=-2$ → $2-2e^{-3t}$",
      "b) $A=\\frac{-1+5}{-1+2}=4$ (in $s=-1$), $B=\\frac{-2+5}{-2+1}=-3$ (in $s=-2$) → $4e^{-t}-3e^{-2t}$",
      "c) $2\\cdot\\frac{2}{s^2+2^2}$ → $2\\sin2t$ &nbsp; d) $t\\,e^{-2t}$",
      "e) residui: in 0: $\\frac{10}{1\\cdot5}=2$; in −1: $\\frac{10}{(-1)(4)}=-2{,}5$; in −5: $\\frac{10}{(-5)(-4)}=0{,}5$ → $2-2{,}5e^{-t}+0{,}5e^{-5t}$",
    ] },
    { t: "sol", n: "3", righe: ["Finale: $\\lim_{s\\to0}\\frac{10(s+2)}{s+5}=4$; iniziale: $\\lim_{s\\to\\infty}\\frac{10(s+2)}{s+5}=10$. Antitrasformata: $4+6e^{-5t}$: a $t=0$ vale 10, a $\\infty$ vale 4 ✓"] },

    { t: "sez", testo: "C · Funzioni di trasferimento" },
    { t: "sol", n: "4", righe: [
      "a) partitore: $G=\\frac{1/(sC)}{R+1/(sC)}=\\frac{1}{1+sRC}$; $\\tau=RC=10^4\\cdot10^{-5}=0{,}1$ s",
      "b) $V_u=\\frac5s\\cdot\\frac{1}{1+0{,}1s}$ → $v_u=5\\left(1-e^{-10t}\\right)$; a $\\tau$: $5\\cdot0{,}632=3{,}16$ V; a $5\\tau$: 4,97 V (a regime)",
      "c) $V_u=\\frac{2}{s^2}\\cdot\\frac{1}{1+0{,}1s}$ → $v_u=2\\left(t-0{,}1+0{,}1e^{-10t}\\right)$; a regime insegue la rampa in ritardo di $\\tau$: errore $2\\tau=0{,}2$ V",
    ] },
    { t: "sol", n: "5", righe: ["Zero $-2$; poli $0$, $-5$, $-10$. $G=\\frac{10\\cdot2\\,(1+s/2)}{s\\cdot5(1+s/5)\\cdot10(1+s/10)}=0{,}4\\,\\frac{1+0{,}5s}{s(1+0{,}2s)(1+0{,}1s)}$: $K=0{,}4$, $T=0{,}5$ s, $\\tau_1=0{,}2$ s, $\\tau_2=0{,}1$ s; polo nell'origine (tipo 1)."] },
    { t: "sol", n: "6", righe: [
      "a) $\\omega_n=\\sqrt{25}=5$ rad/s; $2\\xi\\omega_n=6$ → $\\xi=0{,}6$; poli $-3\\pm j4$: <b>sottosmorzato</b>, oscilla smorzandosi",
      "$M_{max}\\%=100\\,e^{-\\pi\\cdot0{,}6/0{,}8}=9{,}48$ %; $T_P=\\frac{\\pi}{5\\cdot0{,}8}=0{,}785$ s; $T_S=\\frac{3}{0{,}6\\cdot5}=1$ s; $K=1$: con un gradino di 2 il valore finale è 2; a $\\omega_n$: $|G|=\\frac{1}{2\\xi}=0{,}83$",
      "b) $\\omega_n=4$; $\\xi=\\frac{10}{8}=1{,}25>1$: poli reali $-2$ e $-8$, <b>sovrasmorzato</b>, niente oscillazioni",
    ] },

    { t: "sez", testo: "D · Regime sinusoidale e Bode" },
    { t: "sol", n: "7", righe: [
      "a) $G=\\frac{1000\\cdot2\\,(1+s/2)}{10\\cdot100\\,(1+s/10)(1+s/100)}=2\\,\\frac{1+s/2}{(1+s/10)(1+s/100)}$; $20\\log2=6$ dB; zero 2, poli 10 e 100",
      "b) 6 dB fino a 2; +20 dB/dec da 2 a 10 (sale di $20\\log5=14$ dB → 20 dB); orizzontale a 20 dB da 10 a 100; −20 dB/dec dopo 100 (0 dB a 1000)",
    ] },
    tab(["ω (rad/s)", "0,2", "1", "10", "20", "100", "1000"], [["fase asintotica", "0°", "+31°", "+31°", "+18°", "−45°", "−90°"], ["pendenza dopo", "+45°/dec", "0", "−45°/dec", "−90°/dec", "−45°/dec", "0"]]),
    { t: "sol", n: "", righe: ["c) zero: +45°/dec da 0,2 a 20; polo 10: −45°/dec da 1 a 100; polo 100: −45°/dec da 10 a 1000; i tratti si sommano (tabella) &nbsp; d) veri: a $\\omega=2$ 8,9 dB (3 dB sopra la spezzata) e +33°; a $\\omega=30$ 19,2 dB e −2°"] },
    { t: "sol", n: "8", righe: ["Polo nullo: −20 dB/dec che a $\\omega=1$ vale $20\\log10=20$ dB; incontra 0 dB a $\\omega=10$, dove inizia il polo: da lì −40 dB/dec (−40 dB a 100). Fase: −90° fino a 1, −45°/dec fino a 100, poi −180°. A $\\omega=10$ veri: −3 dB e −135°."] },
    { t: "sol", n: "9", righe: ["$G(j10)=\\frac{1}{1+j}$: $|G|=0{,}707$, $\\angle G=-45°$ → $v_u=7{,}07\\sin(10t-45°)$ (stessa frequenza, ampiezza × |G|, fasi sommate)."] },
  ],
};
