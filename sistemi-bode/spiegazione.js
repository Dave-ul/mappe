// Spiegazione completa dei diagrammi di Bode (Sistemi Automatici, verifica del 20/12/2026).
// Fonti: libro di Sistemi, modulo I (unità I1 pp. 520-521, I2 pp. 528-531, I3 pp. 543-547) e modulo L
// (unità L1 pp. 556-564, L2 pp. 578-586) nella scansione "vettori e diagrammi di bode.pdf"; dispensa di G. Borghi
// sui numeri complessi e la frequenza complessa; quaderno Saber del 29/9, 1/10 e 29/10.
// Inventario in inventario.tsv, conti in verifica.py, figure da disegna.py (calcolate con bode.py).
const svg = (nome, alto) => `<img src="img/${nome}.svg" style="height:${alto}mm;max-width:100%;object-fit:contain;display:block;margin:1.5mm auto">`;
const facile = (righe, titolo = "Detto semplice") => ({ t: "box", tipo: "facile", titolo, righe });
const memo = (titolo, righe) => ({ t: "box", tipo: "memo", titolo, righe });
const occhio = (titolo, righe) => ({ t: "box", tipo: "occhio", titolo, righe });
const passi = (titolo, righe) => ({ t: "box", tipo: "passi", titolo, righe });
const p = (testo) => ({ t: "p", testo });
const fonti = (testo) => ({ t: "p", testo: `<i>Fonti: ${testo}</i>` });
const LEGENDA = "Nei grafici: <b style='color:#1f5fa8'>blu</b> = diagramma asintotico (quello che si disegna a mano), <b style='color:#b03030'>rosso tratteggiato</b> = curva reale, grigio = termini elementari da sommare; ○ = zero, × = polo.";

module.exports = {
  titolo: "Diagrammi di Bode",
  blocchi: [
    { t: "titolo", testo: "Diagrammi di Bode: dalla sinusoide al tracciamento di modulo e fase",
      sotto: "Sistemi Automatici · libro moduli I e L (pp. 520-586) + dispensa Borghi + appunti del 29/9, 1/10 e 29/10 · per la verifica del 20/12 · bordo spesso = da sapere a memoria" },

    { t: "sez", testo: "0 · Perché servono i diagrammi di Bode" },
    { t: "due", sx: [
      p("Moltissimi sistemi lavorano con segnali <b>sinusoidali</b> o che si possono scomporre in sinusoidi: le <b>telecomunicazioni</b>, la tensione della <b>presa di casa</b> (sinusoide a 50 Hz), i <b>sistemi di controllo</b>, un impianto <b>Hi-Fi</b>. Il libro apre il modulo I proprio con questi esempi («Per cominciare»)."),
      p("Se a un sistema lineare diamo in ingresso una sinusoide, in uscita esce una sinusoide <b>della stessa frequenza</b>, ma con un'altra ampiezza e un'altra fase. Quanto cambiano ampiezza e fase dipende dalla frequenza: questa dipendenza è la <b>risposta in frequenza</b>."),
      p("I <b>diagrammi di Bode</b> la disegnano con due grafici: il <b>modulo</b> (di quanto il sistema amplifica o attenua) e la <b>fase</b> (di quanto sposta la sinusoide), tutti e due in funzione della pulsazione $\\omega$."),
    ], dx: [
      facile(["Un amplificatore Hi-Fi dovrebbe alzare tutte le note allo stesso modo. Il diagramma di Bode del modulo ti mostra subito se alza i bassi meno degli acuti, o se taglia le frequenze troppo alte: è la «pagella» del sistema, frequenza per frequenza."]),
      memo("Il percorso di questa spiegazione", [
        "1. sinusoide → 2. vettore che la rappresenta → 3. frequenza complessa",
        "4. funzione di trasferimento $G(j\\omega)$",
        "5-9. diagramma del modulo (in dB)",
        "10-12. diagramma della fase (in gradi)",
        "13-14. secondo ordine e super-approssimati",
      ]),
    ] },
    fonti("libro p. 520 («Per cominciare»), p. 547, p. 556."),

    // ---------------- I1 ----------------
    { t: "sez", testo: "1 · La sinusoide (unità I1)" },
    { t: "due", sx: [
      p("Una <b>sinusoide</b> nasce da un punto $P$ che gira a velocità costante su una circonferenza di raggio unitario (moltiplicato per l'ampiezza): la sua altezza, istante per istante, disegna la curva. Un giro completo è un <b>ciclo</b>. La tensione $v(t)$ è una <b>funzione del tempo</b>."),
      p(svg("sinusoide", 52)),
      p("I quattro <b>parametri</b> della sinusoide:"),
      p("• <b>ampiezza</b> $A$: il valore di picco (massimo), in V se è una tensione;<br>• <b>periodo</b> $T$: il tempo di un ciclo completo, in secondi;<br>• <b>frequenza</b> $f$: quanti cicli fa in un secondo, in hertz (Hz), $f=1/T$;<br>• <b>fase</b> $\\varphi$: di quanto la sinusoide è in <b>anticipo</b> rispetto all'istante $t=0$ (nel grafico lo spostamento in tempo è $\\varphi/\\omega$)."),
    ], dx: [
      memo("Sinusoide", [
        "$$v(t)=A\\,\\text{sen}(2\\pi f t+\\varphi)=A\\,\\text{sen}(\\omega t+\\varphi)$$",
        "$$f=\\frac{1}{T}\\qquad \\omega=2\\pi f\\qquad f=\\frac{\\omega}{2\\pi}$$",
        "$A$ in V, $T$ in s, $f$ in Hz, $\\omega$ (<b>pulsazione</b>) in rad/s, $\\varphi$ in rad",
      ]),
      p("<b>Esempio 1 (libro).</b> Una sinusoide con periodo $T_1=1$ s ha frequenza $f_1=1/T_1=1$ Hz; una con $T_2=0{,}5$ s ha $f_2=2$ Hz: fa due cicli nel tempo in cui l'altra ne fa uno."),
      p(svg("periodi", 36)),
      facile(["La pulsazione $\\omega$ è la frequenza «misurata in giri di angolo»: un ciclo è un angolo di $2\\pi$ radianti, quindi in un secondo il punto percorre $2\\pi f$ radianti."]),
    ] },
    fonti("libro pp. 520-521 (unità I1, fig. del punto P, esempio 1)."),

    // ---------------- I2 ----------------
    { t: "sez", testo: "2 · Rappresentare una sinusoide con un vettore (unità I2)" },
    { t: "due", sx: [
      p("In un <b>circuito lineare</b> tutte le tensioni e le correnti hanno la <b>stessa frequenza</b> della sorgente: scriverla ogni volta è <b>ridondante</b>. Di ogni sinusoide basta ricordare due numeri, l'ampiezza e la fase, e due numeri sono proprio un <b>vettore</b>:"),
      p("• <b>ampiezza</b> della sinusoide = <b>lunghezza</b> (modulo) del vettore;<br>• <b>sfasamento</b> della sinusoide = <b>fase</b> (angolo) del vettore."),
      p("Il vettore si disegna nel <b>piano di Gauss</b>: asse orizzontale dei numeri reali (Re), asse verticale degli immaginari (Im). Lo si può descrivere in due modi:"),
      p("• <b>coordinate cartesiane</b>: parte reale $\\text{Re}(V)$ e parte immaginaria $\\text{Im}(V)$;<br>• <b>coordinate polari</b>: modulo $|V|$ e fase $\\angle V=\\varphi$."),
      p(svg("gauss", 52)),
    ], dx: [
      memo("Da polari a cartesiane e ritorno", [
        "$$\\text{Re}(V)=|V|\\cos\\varphi\\qquad \\text{Im}(V)=|V|\\,\\text{sen}\\,\\varphi$$",
        "$$|V|=\\sqrt{\\text{Re}^2+\\text{Im}^2}\\qquad \\angle V=\\text{arctg}\\frac{\\text{Im}}{\\text{Re}}$$",
        "$$V=\\text{Re}+j\\,\\text{Im}=|V|(\\cos\\varphi+j\\,\\text{sen}\\,\\varphi)$$",
        "l'ultima è la <b>forma trigonometrica</b>; $j$ è l'unità immaginaria",
      ]),
      memo("Operazioni", [
        "<b>somma</b>: si sommano le parti reali e le parti immaginarie",
        "<b>prodotto</b>: si moltiplicano i moduli e si <b>sommano</b> le fasi",
        "<b>rapporto</b>: si dividono i moduli e si <b>sottraggono</b> le fasi",
      ]),
      p("<b>Esempio 1 (dimostrazione della somma).</b> Il libro mostra che sommare due sinusoidi della stessa frequenza nel tempo dà lo stesso risultato che sommare i vettori: per questo si può lavorare solo con i vettori."),
      p("<b>Esempio 3 (dimostrazione del prodotto).</b> Moltiplicando le due forme trigonometriche e usando le <b>formule di addizione</b> di seno e coseno, esce un vettore con modulo $|V_1||V_2|$ e fase $\\varphi_1+\\varphi_2$."),
    ] },
    { t: "due", sx: [
      passi("Esempio 2 del libro: sommare due sinusoidi", [
        "$v_1=10\\,\\text{sen}(2t+\\pi/4)$, $v_2=10\\,\\text{sen}(2t+\\pi/6)$",
        "1. $\\text{Re}_1=10\\cos\\frac{\\pi}{4}=7{,}07$, $\\text{Im}_1=10\\,\\text{sen}\\frac{\\pi}{4}=7{,}07$",
        "2. $\\text{Re}_2=10\\cos\\frac{\\pi}{6}=8{,}66$, $\\text{Im}_2=10\\,\\text{sen}\\frac{\\pi}{6}=5$",
        "3. $\\text{Re}=7{,}07+8{,}66=15{,}73$, $\\text{Im}=7{,}07+5=12{,}07$",
        "4. $|V|=\\sqrt{247{,}43+145{,}68}=19{,}83$",
        "5. $\\angle V=\\text{arctg}\\frac{12{,}07}{15{,}73}=\\text{arctg}\\,0{,}767=0{,}654$ rad",
        "6. $v=19{,}83\\,\\text{sen}(2t+0{,}654)$",
      ]),
    ], dx: [
      p(svg("somma", 52)),
      facile(["Sommare due sinusoidi punto per punto nel tempo è lungo. Con i vettori basta mettere le frecce una dopo l'altra (regola del parallelogramma): la freccia risultante ti dà subito ampiezza e fase della somma."]),
    ] },
    fonti("libro pp. 528-531 (unità I2, esempi 1-3)."),

    // ---------------- Borghi ----------------
    { t: "sez", testo: "3 · Numeri complessi e frequenza complessa (dispensa Borghi)" },
    { t: "due", sx: [
      p("La dispensa dell'ing. Gianni Borghi riprende i vettori dal punto di vista dei <b>numeri complessi</b>, il tipo di numero <b>più generale</b> (i reali sono il caso con parte immaginaria nulla)."),
      p("Un numero complesso $C=a+jb$ è un punto del piano di Gauss. Ha <b>modulo</b> $|C|=\\sqrt{a^2+b^2}$ e fase $\\varphi=\\text{arctg}\\,(b/a)$: è la <b>visione vettoriale</b> del numero."),
      p("Le sue due <b>componenti</b> sono vettori: $A$ sull'asse reale ($|A|=a$, fase 0) e $B$ sull'asse immaginario ($|B|=b$, fase $\\pi/2$)."),
      memo("Forma esponenziale (Eulero)", [
        "$$C=|C|\\cos\\varphi+j|C|\\,\\text{sen}\\,\\varphi=|C|\\,e^{j\\varphi}$$",
        "$e^{j\\varphi}$ è il <b>versore</b>: un vettore lungo 1 con fase $\\varphi$",
      ]),
      p("<b>Vettore rotante.</b> Se la fase cresce nel tempo, $\\varphi=\\varphi(t)$, il versore gira; la velocità con cui gira è $\\omega=d\\varphi/dt$. Con $\\omega$ costante $\\varphi=\\omega t$ e la <b>proiezione</b> sull'asse immaginario vale $b=C\\,\\text{sen}\\,\\omega t$: una sinusoide. Un giro è $\\omega T=2\\pi$, quindi $\\omega=2\\pi/T=2\\pi f$."),
      p("Se il vettore gira in senso <b>orario</b> ($\\omega'=-\\omega$) la proiezione è $-C\\,\\text{sen}\\,\\omega t$: la sinusoide in <b>opposizione di fase</b>."),
    ], dx: [
      memo("Riassumendo", [
        "$C\\,e^{j\\omega t}$ ↔ sinusoide di ampiezza $C$ e frequenza $f=\\dfrac{\\omega}{2\\pi}$",
      ]),
      memo("Frequenza complessa $s$", [
        "$$s=a+j\\omega\\qquad e^{st}=e^{at}\\cdot e^{j\\omega t}$$",
        "$s$ = <b>frequenza complessa</b>, $\\omega$ = <b>frequenza armonica</b>",
        "$e^{st}$ è il <b>modello esponenziale</b> con cui si descrive ogni segnale",
      ]),
      p("Il fattore $e^{at}$ fa crescere ($a>0$) o calare ($a<0$) l'ampiezza; il fattore $e^{j\\omega t}$ fa oscillare. Secondo dove sta $s$ nel piano:"),
      p(svg("frequenza_complessa", 62)),
      p("• $s=j\\omega$: sinusoide pura; $s=-j\\omega$: in opposizione di fase;<br>• $s=a+j\\omega$ con $a>0$: sinusoide <b>divergente</b>; $s=-a+j\\omega$: sinusoide <b>smorzata</b>;<br>• $s=a$ reale positivo: <b>esponenziale crescente</b> (non armonico, non oscilla); $s=-a$: esponenziale decrescente;<br>• $s=0$: costante."),
      facile(["Nella trasformata di Laplace si usa $s$; nei diagrammi di Bode si guardano solo le sinusoidi pure, quindi si mette $s=j\\omega$ (parte reale nulla)."]),
    ] },
    fonti("dispensa G. Borghi (2008), 18 diapositive."),

    // ---------------- I3 ----------------
    { t: "sez", testo: "4 · Regime sinusoidale e funzione di trasferimento (unità I3)" },
    { t: "due", sx: [
      p("Un sistema lineare in <b>regime sinusoidale</b> (passato il transitorio) riceve $v_I=A_I\\,\\text{sen}(\\omega t+\\varphi_I)$ e restituisce $v_U=A_U\\,\\text{sen}(\\omega t+\\varphi_U)$: <b>stessa frequenza</b> ($f_U=f_I$), ampiezza e fase diverse. Si studia con l'<b>analisi vettoriale</b>, associando $A\\leftrightarrow|V|$ e $\\varphi\\leftrightarrow\\angle V$."),
      memo("Funzione di trasferimento (f.d.t.)", [
        "$$\\bar G(j\\omega)=\\frac{\\bar V_U}{\\bar V_I}\\qquad \\bar V_U=\\bar V_I\\cdot\\bar G(j\\omega)$$",
        "$$|V_U|=|V_I|\\cdot|G|\\qquad \\angle V_U=\\angle V_I+\\angle G$$",
        "è un <b>vettore</b>; «$j\\omega$» ricorda che dipende dalla pulsazione",
      ]),
      p("La f.d.t. è il <b>modello matematico</b> che si scrive dentro il blocco dello schema. Vale per sistemi elettrici, ma anche <b>meccanici, termici, idraulici</b>. Nei circuiti si usano le impedenze: $R$, $\\dfrac{1}{j\\omega C}$, $j\\omega L$."),
      p("Le due regole su $|V_U|$ e $\\angle V_U$ vengono dalla regola del <b>prodotto</b> di vettori (moduli moltiplicati, fasi sommate)."),
    ], dx: [
      p(svg("rc", 30)),
      p("<b>Circuito RC</b> (partitore tra $R$ e $C$, uscita ai capi di $C$):"),
      memo("F.d.t. del circuito RC", [
        "$$G(j\\omega)=\\frac{\\frac{1}{j\\omega C}}{R+\\frac{1}{j\\omega C}}=\\frac{1}{1+j\\omega RC}$$",
      ]),
      passi("Esempio 1 del libro (5 passi)", [
        "dati: $v_i=10\\,\\text{sen}(2t)$, $C=0{,}5$ mF, $R=1$ kΩ",
        "1. $\\omega=2$ rad/s, $\\omega RC=2\\cdot0{,}5\\cdot10^{-3}\\cdot10^3=1$",
        "2. $G(j2)=\\dfrac{1}{1+j1}$",
        "3. $|G|=\\dfrac{1}{\\sqrt2}=0{,}707$, $\\angle G=0-45°=-45°$",
        "4. $|V_U|=10\\cdot0{,}707=7{,}07$ V, $\\angle V_U=0-45°=-45°$",
        "5. $v_U=7{,}07\\,\\text{sen}(2t-\\pi/4)$",
      ]),
    ] },
    { t: "due", sx: [
      p("<b>Risposta in frequenza</b>: è l'andamento di $G(j\\omega)$ quando $\\omega$ va da $0$ a $\\infty$. Si rappresenta con i <b>diagrammi di Bode</b> (modulo e fase in due grafici separati) o con il diagramma di <b>Nyquist</b> (un solo grafico nel piano di Gauss)."),
      p("Esempio del libro: in un <b>amplificatore</b> il modulo è l'<b>amplificazione</b>; è costante nella banda centrale e <b>cala</b> alle frequenze basse e alle frequenze alte."),
    ], dx: [
      facile(["La f.d.t. è una «macchina» che per ogni frequenza ti dice due cose: per quanto moltiplicare l'ampiezza e di quanto spostare la fase. Il diagramma di Bode è il disegno di questa macchina."]),
    ] },
    fonti("libro pp. 543-547 (unità I3, circuito RC, esempio 1)."),

    // ---------------- L1 ----------------
    { t: "sez", testo: "5 · Il diagramma del modulo: scala semilogaritmica e decibel (unità L1)" },
    { t: "due", sx: [
      p("Le <b>basi teoriche</b>: si disegnano il <b>modulo</b> $|G(j\\omega)|$ e la <b>fase</b> $\\angle G(j\\omega)$ in funzione di $\\omega$, con <b>regole grafiche</b> semplici invece di calcolare punto per punto."),
      p("<b>Scala semilogaritmica</b>: l'ordinata è <b>lineare</b>, l'ascissa ($\\omega$) è <b>logaritmica</b>. Sull'asse orizzontale ogni <b>decade</b> ($10^0, 10^1, 10^2, 10^3, 10^4$…) occupa lo stesso spazio, perché i loro logaritmi sono $0, 1, 2, 3$…; dentro ogni decade le suddivisioni $2, 3, \\dots, 9$ si stringono verso destra."),
      p("Sulla scala logaritmica <b>non ci sono frequenze negative</b>, e $\\omega=0$ sta a $-\\infty$: il grafico non parte mai da zero, ma dalla decade più piccola che serve."),
      memo("Decibel", [
        "$$|G|_{dB}=20\\log_{10}|G|$$",
        "esempio: $|G|=10\\to20$ dB; $100\\to40$ dB; $1\\to0$ dB",
      ]),
    ], dx: [
      memo("Sommabilità (perché i logaritmi)", [
        "$$\\log(a\\cdot b)=\\log a+\\log b\\qquad \\log\\frac{1}{m}=-\\log m$$",
        "il diagramma di un <b>prodotto</b> è la <b>somma</b> dei diagrammi; un fattore al denominatore si disegna capovolto",
      ]),
      p("Ogni f.d.t. si scompone in prodotti e rapporti di tre <b>funzioni elementari</b>, quindi il suo diagramma in dB è la somma di tre tipi di diagrammi:"),
      p("$$20\\log|K|\\qquad 20\\log|j\\omega|\\qquad 20\\log|1+j\\omega T|$$"),
      memo("F.d.t. generalizzata (forma di Bode)", [
        "$$\\bar G(j\\omega)=\\frac{K\\prod_{i=1}^{m}(1+j\\omega T_i)}{(j\\omega)^g\\prod_{k=1}^{n-g}(1+j\\omega\\tau_k)}$$",
        "$g$ = numero dei <b>poli nulli</b>; $m$ costanti di tempo $T$ al numeratore, $n-g$ costanti $\\tau$ al denominatore",
        "$$|G|_{dB}=20\\log|K|+\\sum 20\\log|1+j\\omega T_i|$$",
        "$$-\\,g\\cdot20\\log\\omega-\\sum 20\\log|1+j\\omega\\tau_k|$$",
      ]),
      facile(["Il logaritmo trasforma le moltiplicazioni in somme: invece di moltiplicare tanti pezzi della f.d.t., disegni ogni pezzo da solo e poi sommi le altezze. Come diceva il prof il 29/9: «log/dB per sommare invece di moltiplicare»."]),
    ] },
    fonti("libro pp. 556-558; quaderno 29/9."),

    { t: "sez", testo: "6 · Le tre funzioni elementari del modulo" },
    { t: "due", sx: [
      p("<b>1) Costante $K$.</b> $20\\log|K|$ non dipende da $\\omega$: è una <b>retta orizzontale</b>. Con $K=100$ è a 40 dB."),
      p(svg("el_K", 42)),
      p("<b>2) Termine $j\\omega$.</b> $20\\log|j\\omega|=20\\log\\omega$: in scala logaritmica è una <b>retta</b> che passa per <b>0 dB a $\\omega=1$</b> e sale di <b>20 dB per decade</b> (20 dB/dec)."),
      { t: "tab", intest: ["$\\omega$", "$10^{-2}$", "$10^{-1}$", "$10^0$", "$10^1$", "$10^2$"], righe: [
        ["$20\\log\\omega$ (dB)", "−40", "−20", "0", "20", "40"],
      ] },
      p(svg("el_jw_db", 42)),
    ], dx: [
      p("<b>3) Termine $1+j\\omega T$.</b> $|1+j\\omega T|=\\sqrt{1+\\omega^2T^2}$. Si approssima con una <b>spezzata</b> di due semirette che si incontrano alla <b>pulsazione d'angolo</b> $\\omega=1/T$:"),
      p("• per $\\omega\\ll1/T$: $\\approx1$, cioè <b>0 dB</b> (orizzontale);<br>• per $\\omega\\gg1/T$: $\\approx\\omega T$, cioè una retta che sale di <b>20 dB/dec</b>."),
      passi("Dimostrazione con $T=0{,}1$ ($1/T=10$)", [
        "$\\omega=0{,}01/T$ e $0{,}1/T$: $20\\log\\sqrt{1+0{,}01}\\approx0$ dB",
        "$\\omega=1/T$: $20\\log\\sqrt2=3$ dB ($\\approx0$)",
        "$\\omega=10/T$: $20\\log\\sqrt{101}\\approx20$ dB",
        "$\\omega=100/T$: $\\approx40$ dB",
      ]),
      p(svg("el_zero_db", 42)),
      p("La curva reale (rossa) tende <b>asintoticamente</b> alle due semirette; l'<b>errore massimo</b> è proprio alla pulsazione d'angolo e vale 3 dB. Per questo i diagrammi a spezzata si chiamano <b>diagrammi asintotici</b> o <b>approssimati</b>."),
    ] },
    { t: "p", testo: LEGENDA },
    fonti("libro pp. 558-560."),

    { t: "sez", testo: "7 · Regole del modulo e tracciamento veloce (esempi 1-2)" },
    { t: "due", sx: [
      passi("Regole (par. 1.2)", [
        "1. scrivi $G$ in forma di Bode e leggi $K$, le costanti $T$ (numeratore) e $\\tau$ (denominatore)",
        "2. calcola $|K|_{dB}=20\\log|K|$",
        "3. <b>zero</b>: $z=\\left|-\\dfrac{1}{T}\\right|$; <b>polo</b>: $p=\\left|-\\dfrac{1}{\\tau}\\right|$ (reciproco della costante cambiato di segno, si usa il valore assoluto)",
        "4. segna sull'asse $\\omega$ gli zeri con un <b>cerchietto</b> e i poli con una <b>crocetta</b>",
        "5. disegna ogni diagramma elementare: lo zero sale di +20 dB/dec dopo $z$; il polo è lo <b>speculare</b> (denominatore): scende di −20 dB/dec dopo $p$",
        "6. <b>somma</b> i diagrammi; le pendenze si contano in multipli: +1 = +20, −1 = −20, +2 = +40, −2 = −40 dB/dec",
      ]),
      p(svg("el_polo_db", 40)),
    ], dx: [
      passi("Esempio 1: $\\bar G=100\\dfrac{1+j\\omega10^{-1}}{1+j\\omega}$", [
        "$K=100\\to40$ dB; $T=0{,}1\\to z=10$; $\\tau=1\\to p=1$",
        "fino a $\\omega=1$: orizzontale a 40 dB",
        "da 1 a 10: il polo fa scendere di −20 dB/dec → arriva a 20 dB",
        "da 10: lo zero compensa il polo → orizzontale a 20 dB",
      ]),
      p(svg("es1_db", 46)),
      memo("Tracciamento veloce", [
        "si parte da sinistra all'altezza $|K|_{dB}$",
        "a ogni <b>zero</b> la pendenza aumenta di +20 dB/dec, a ogni <b>polo</b> diminuisce di 20 dB/dec",
        "zeri o poli <b>coincidenti</b> moltiplicano la variazione (polo doppio: −40)",
      ]),
    ] },
    { t: "due", sx: [
      passi("Esempio 2: $\\bar G=\\dfrac{10(1+j\\omega)}{(1+j\\omega10^{-1})^2(1+j\\omega10^{-2})}$", [
        "$K=10\\to20$ dB; $z=1$; $p_1=10$ <b>doppio</b>; $p_3=100$",
        "fino a 1: orizzontale a 20 dB",
        "da 1 a 10: +20 dB/dec → 40 dB a $\\omega=10$",
        "da 10 a 100: $+20-40=-20$ dB/dec → 20 dB a $\\omega=100$",
        "da 100: $-20-20=-40$ dB/dec",
      ]),
    ], dx: [
      p(svg("es2_db", 46)),
    ] },
    fonti("libro pp. 560-562 (par. 1.2, esempi 1-2)."),

    { t: "sez", testo: "8 · Zeri e poli nulli, casi concreti (esempi 3-4)" },
    { t: "due", sx: [
      p("Se nella f.d.t. c'è un termine $j\\omega$ da solo (<b>zero nullo</b>, cioè in $\\omega=0$) o $1/j\\omega$ (<b>polo nullo</b>), il diagramma <b>non parte orizzontale</b>:"),
      p("• $K\\cdot j\\omega$: retta a <b>+20 dB/dec</b> che passa per $20\\log|K|$ a $\\omega=1$;<br>• $K/j\\omega$: retta a <b>−20 dB/dec</b> che passa per $20\\log|K|$ a $\\omega=1$."),
      p("Per disegnarla si segna il punto $(\\omega=1;\\ |K|_{dB})$ e si traccia la retta con la pendenza giusta, <b>tratteggiata</b> fino all'asse $\\omega=1$ se il grafico parte più a destra. Nelle figure $K=10$ (in grigio la retta con $K=1$): a sinistra $K\\cdot j\\omega$, a destra $K/j\\omega$."),
      p("<b>Casi concreti</b>: zeri e poli possono stare <b>ovunque</b>, non solo su potenze di 10. Si sceglie la <b>scala</b> delle frequenze in modo da inquadrare tutti i punti d'angolo (di solito bastano 4 decadi) e quella dei dB in modo da vedere bene il grafico; per riportare le pendenze esatte aiutano le <b>squadre</b>."),
    ], dx: [
      p(svg("nullo_zero", 40)),
      p(svg("nullo_polo", 40)),
    ] },
    { t: "due", sx: [
      passi("Esempio 3: $\\bar G=\\dfrac{10(1+j\\omega)(1+j\\omega10^{-1})}{j\\omega(1+j\\omega10)}$", [
        "$K=10\\to20$ dB; polo nullo; $z_1=1$, $z_2=10$; $p=0{,}1$",
        "parte a −20 dB/dec, passando (prolungata) per 20 dB a $\\omega=1$: a 0,01 vale 60 dB",
        "da 0,1 il polo: −40 dB/dec → 40 dB a 0,1, 0 dB a 1",
        "da 1 il primo zero: −20 dB/dec → −20 dB a 10",
        "da 10 il secondo zero: orizzontale a −20 dB",
      ]),
      p(svg("es3_db", 46)),
    ], dx: [
      passi("Esempio 4: $\\bar G=\\dfrac{5j\\omega(1+25j\\omega)(1+0{,}5j\\omega)}{1+100j\\omega}$", [
        "$K=5\\to20\\log5=14$ dB; zero nullo; $z_1=1/25=0{,}04$; $z_2=1/0{,}5=2$; $p=1/100=0{,}01$",
        "parte a +20 dB/dec passando per 14 dB a $\\omega=1$: a 0,01 vale $14-40=-26$ dB",
        "da 0,01 il polo: orizzontale a −26 dB",
        "da 0,04: +20 dB/dec → circa 8 dB a $\\omega=2$",
        "da 2: +40 dB/dec",
      ]),
      p(svg("es4_db", 46)),
    ] },
    fonti("libro pp. 562-564 (esempi 3-4)."),

    // ---------------- quaderno modulo ----------------
    { t: "sez", testo: "9 · In classe: dalla forma (a + s) alla forma di Bode (29/9 e 1/10)" },
    { t: "due", sx: [
      p("In classe la f.d.t. si scrive con la variabile $s$ di Laplace e fattori del tipo $(a+s)$; per Bode si mette $s=j\\omega$. Il prof ha cominciato dal circuito RC: $G(s)=\\dfrac{1}{1+\\tau s}$ con $\\tau=RC$, quindi"),
      memo("RC nel quaderno (29/9)", [
        "$$G(j\\omega)=\\frac{1}{1+j\\omega RC}\\qquad |G|=\\frac{1}{\\sqrt{1+\\omega^2R^2C^2}}$$",
        "$$|G|_{dB}=20\\log1-20\\log\\sqrt{1+\\omega^2R^2C^2}$$",
        "$$=-10\\log(1+\\omega^2R^2C^2)$$",
      ]),
      p(svg("q29_9_rc", 40)),
      passi("Dalla forma $(a+s)$ alla forma di Bode", [
        "1. raccogli la costante in ogni fattore: $(a+s)=a\\left(1+\\dfrac{s}{a}\\right)$",
        "2. $K$ = costante davanti × costanti dei fattori del numeratore ÷ costanti dei fattori del denominatore",
        "3. ogni $(a+s)$ dà la pulsazione d'angolo $a$: zero se sta sopra, polo se sta sotto",
        "4. una $s$ da sola è uno zero nullo (sopra) o un polo nullo (sotto); $s^2$ conta doppio",
      ]),
    ], dx: [
      passi("29/9: $G(s)=\\dfrac{100(10+s)}{(1+s)(100+s)}$", [
        "$K=\\dfrac{100\\cdot10}{1\\cdot100}=10\\to20$ dB",
        "zero $z=10$; poli $p=1$ e $p=100$",
        "20 dB fino a 1; −20 dB/dec fino a 10 (0 dB); orizzontale a 0 dB fino a 100; poi −20 dB/dec",
      ]),
      p(svg("q29_9_db", 46)),
      occhio("Errore del quaderno (29/9)", ["Nel quaderno il tratto iniziale è disegnato alla quota «100»: ma 100 è il coefficiente, non $K$. La forma di Bode dà $K=10$, cioè 20 dB (controllato con sympy)."]),
    ] },
    { t: "due", sx: [
      passi("1/10 a) $G(s)=\\dfrac{100}{(10+s)^2}$", [
        "$K=100/10^2=1\\to0$ dB; polo <b>doppio</b> a 10",
        "0 dB fino a 10, poi −40 dB/dec",
      ]),
      p(svg("q1_10_a", 40)),
      passi("1/10 b) $G(s)=\\dfrac{100(10+s)}{s(100+s)}$", [
        "$K=100\\cdot10/100=10\\to20$ dB; polo nullo; $z=10$; $p=100$",
        "−20 dB/dec passando per 20 dB a $\\omega=1$; orizzontale a 0 dB tra 10 e 100; poi −20 dB/dec",
      ]),
      p(svg("q1_10_b", 40)),
    ], dx: [
      passi("1/10 c) $G(s)=\\dfrac{1000\\,s(10+s)}{(1+s)(100+s)}$", [
        "$K=1000\\cdot10/100=100\\to40$ dB; zero nullo; $z=10$; $p=1$ e $100$",
        "<b>con $s$</b> (blu): +20 dB/dec fino a 40 dB a 1; orizzontale fino a 10; +20 fino a 60 dB a 100; poi orizzontale",
        "<b>con $s^2$</b> (verde, il «2» aggiunto nel quaderno): pendenze +40, +20, +40, +20 dB/dec",
      ]),
      p(svg("q1_10_c", 48)),
      passi("1/10 e) $G(s)=\\dfrac{10(10+s)}{s^2(1+s)(100+s)}$", [
        "$K=10\\cdot10/100=1\\to0$ dB; <b>due</b> poli nulli; $z=10$; $p=1$ e $100$",
        "pendenze: −40 (fino a 1), −60 (1-10), −40 (10-100), −60 dB/dec (da 100)",
      ]),
      p(svg("q1_10_e", 40)),
    ] },
    p("L'esercizio <b>1/10 d)</b>, con il trinomio $s^2+6s+25$ al denominatore, è un secondo ordine: è svolto nella sezione 13."),
    { t: "p", testo: LEGENDA },
    fonti("quaderno Saber 29/9 e 1/10."),

    // ---------------- L2 ----------------
    { t: "sez", testo: "10 · Il diagramma della fase: le funzioni elementari (unità L2)" },
    { t: "due", sx: [
      p("<b>Per cominciare</b> (libro): lo sfasamento tra due segnali uguali è come due atleti che corrono alla stessa velocità ma partono da posizioni diverse: in ogni istante la distanza tra loro, cioè lo sfasamento, è la stessa. Lo sfasamento dei segnali elettrici serve per esempio nei <b>sintetizzatori</b> di suoni (variando la fase si ottengono suoni diversi) e nei <b>motori in corrente alternata</b>, fatti girare da segnali sfasati."),
      p("Anche la fase si disegna in <b>scala semilogaritmica</b>: $\\omega$ logaritmica in ascissa, gradi in scala lineare in ordinata. Vale la <b>sommabilità</b>: la fase di un prodotto è la somma delle fasi, quella di un rapporto è la differenza (regole dei vettori, sezione 2)."),
      memo("Fasi elementari", [
        "$\\angle K=0°$ (con $K>0$)",
        "$\\angle j\\omega=+90°$ per ogni $\\omega$; $\\angle\\dfrac{1}{j\\omega}=-90°$",
        "$\\angle(1+j\\omega T)=\\text{arctg}(\\omega T)$",
      ]),
      memo("Fase della f.d.t. generalizzata", [
        "$$\\angle G=\\angle K+\\sum\\angle(1+j\\omega T_i)$$",
        "$$-\\,g\\cdot\\angle j\\omega-\\sum\\angle(1+j\\omega\\tau_k)$$",
        "i termini possibili sono solo tre: $\\angle K$, $\\angle j\\omega$, $\\angle(1+j\\omega T)$; il denominatore entra col segno meno",
      ]),
      p("$K$ è un numero reale: ha <b>fase nulla</b>, quindi una costante moltiplicativa non cambia il diagramma della fase. $j\\omega$ ha <b>solo parte immaginaria</b>: per ogni $\\omega$ dà 90°."),
      p(svg("el_jw_fase", 40)),
    ], dx: [
      p("<b>Termine $1+j\\omega T$</b>: approssimato con <b>tre tratti</b>:"),
      p("• <b>0°</b> fino a una decade prima della pulsazione d'angolo ($0{,}1/T$);<br>• retta a <b>+45°/dec</b> da $0{,}1/T$ a $10/T$ (passa per 45° a $1/T$);<br>• <b>90°</b> da una decade dopo ($10/T$) in poi."),
      { t: "tab", intest: ["$\\omega$", "$0{,}1/T$", "$1/T$", "$10/T$", "$100/T$"], righe: [
        ["arctg $\\omega T$ reale", "5,7°", "45°", "84,3°", "89,4°"],
        ["asintotico", "0°", "45°", "90°", "90°"],
      ] },
      p(svg("el_zero_fase", 42)),
      p("Dimostrazione del libro: a $1/T$ la fase è $\\angle(1+j)=45°$; a $10/T$ e $100/T$ la parte reale è trascurabile rispetto all'immaginaria, quindi $\\approx90°$; a $0{,}1/T$ e $0{,}01/T$ è trascurabile l'immaginaria, quindi $\\approx0°$."),
      p("La curva reale coincide con la spezzata solo a $\\omega=1/T$ e le si avvicina molto presto; ai due spigoli l'errore è di 5,7°. Il polo $\\dfrac{1}{1+j\\omega\\tau}$ dà la figura speculare (da 0° a −90°, −45°/dec):"),
      p(svg("el_polo_fase", 40)),
    ] },
    fonti("libro pp. 578-580 (unità L2, par. 2.1)."),

    { t: "sez", testo: "11 · Regole e tracciamento veloce della fase (esempi 1-4)" },
    { t: "due", sx: [
      passi("Regole (par. 2.2)", [
        "1. zeri $z=|-1/T|$ e poli $p=|-1/\\tau|$, come per il modulo",
        "2. ogni <b>zero</b> dà +45°/dec da $z/10$ a $10z$, poi +90°",
        "3. ogni <b>polo</b> dà −45°/dec da $p/10$ a $10p$, poi −90°",
        "4. si sommano i diagrammi",
      ]),
      passi("Esempio 1: $\\bar G=100\\dfrac{1+j\\omega10^{-1}}{1+j\\omega}$", [
        "polo $p=1$: −45°/dec da 0,1 a 10; zero $z=10$: +45°/dec da 1 a 100",
        "0° fino a 0,1; −45°/dec fino a −45° a $\\omega=1$",
        "da 1 a 10 i due si compensano: orizzontale a −45°",
        "da 10 a 100 resta solo lo zero: +45°/dec, torna a 0°",
      ]),
      p(svg("es1_fase", 46)),
    ], dx: [
      memo("Tracciamento veloce (esempio 2)", [
        "il grafico parte da sinistra a 0° (se non ci sono zeri o poli nulli)",
        "ogni volta che un diagramma elementare cambia pendenza, il totale cambia della stessa pendenza",
        "i cambi di pendenza sono <b>relativi</b>: si sommano a quella che c'è già",
      ]),
      p("Nell'esempio 2 il libro riprende la stessa f.d.t. e segue i <b>punti</b> dove cambia la pendenza: a 0,1 deviazione verso il basso (tratto A), a 1 verso l'alto (B, orizzontale), a 10 di nuovo verso l'alto (C, sale), a 100 verso il basso (D, orizzontale a 0°)."),
      memo("Zeri e poli nulli", [
        "ogni <b>zero nullo</b> dà un contributo costante di <b>+90°</b>",
        "ogni <b>polo nullo</b> dà <b>−90°</b>",
        "il grafico parte da lì invece che da 0°",
      ]),
    ] },
    { t: "due", sx: [
      passi("Esempio 3: $\\bar G=\\dfrac{j\\omega}{(1+j\\omega10^{-1})(1+j\\omega10^{-2})}$", [
        "zero nullo → parte da +90°; $\\tau_1=0{,}1\\to p_1=10$; $\\tau_2=0{,}01\\to p_2=100$",
        "a $10^0$ prima deviazione verso il basso: −45°/dec (45° a 10)",
        "a 10 seconda deviazione: −90°/dec (−45° a 100)",
        "a 100 deviazione verso l'alto: di nuovo −45°/dec",
        "a $10^3$: orizzontale a −90°",
      ]),
      p(svg("es3_fase", 54)),
    ], dx: [
      p("<b>Casi concreti</b>: come per il modulo si sceglie la scala delle frequenze in modo da inquadrare la zona dove il grafico cambia, e la scala delle fasi in modo da ingrandirlo senza tagliarne pezzi; per le pendenze si usano due squadre."),
      passi("Esempio 4: $\\bar G=\\dfrac{1}{(1+j\\omega10^2)(1+j\\omega3{,}33)}$", [
        "$\\tau_1=100\\to p_1=0{,}01$; $\\tau_2=3{,}33\\to p_2=0{,}3$",
        "0° fino a 0,001; −45°/dec da 0,001",
        "−90°/dec da 0,03 (inizia anche il secondo polo)",
        "−45°/dec da 0,1 (il primo polo ha finito)",
        "−180° da 3",
        "il grafico sta quasi tutto sotto $\\omega=1$ e a fasi negative",
      ]),
      p(svg("es4_fase", 50)),
    ] },
    { t: "p", testo: LEGENDA },
    fonti("libro pp. 580-584 (par. 2.2, esempi 1-4)."),

    { t: "sez", testo: "12 · In classe: la fase (29/10)" },
    { t: "due", sx: [
      p("Il prof è ripartito dal circuito RC: $G(s)=\\dfrac{1}{1+\\tau s}=\\dfrac{1}{1+RCs}$."),
      memo("Fase del circuito RC", [
        "$$\\angle G=0-\\text{arctg}\\,(\\omega RC)$$",
        "$\\omega\\gg1/RC$: $\\to-90°$",
        "$\\omega=1/RC$: $-45°$",
        "$\\omega\\ll1/RC$: $\\to0°$",
      ]),
      p(svg("q29_10_rc", 40)),
      passi("29/10 A) $G(s)=\\dfrac{100(s+1)}{s(s+10)}$ (non svolto nel quaderno)", [
        "$K=100/10=10\\to20$ dB; polo nullo; $z=1$; $p=10$",
        "<b>modulo</b>: −20 dB/dec per 20 dB a 1; orizzontale a 20 dB da 1 a 10; poi −20 dB/dec",
        "<b>fase</b>: −90° fino a 0,1; +45°/dec fino a −45° a 1; orizzontale fino a 10; −45°/dec fino a −90° a 100",
      ]),
    ], dx: [
      passi("29/10 B) $G(s)=\\dfrac{s(100+s)}{(1+s)(1000+s)}$ (non svolto nel quaderno)", [
        "$K=100/1000=0{,}1\\to-20$ dB; zero nullo; $z=100$; $p=1$ e $1000$",
        "<b>modulo</b>: +20 dB/dec per −20 dB a 1; orizzontale a −20 dB da 1 a 100; +20 dB/dec fino a 0 dB a 1000; poi orizzontale",
        "<b>fase</b>: +90° fino a 0,1; −45°/dec fino a 0° a 10; +45°/dec fino a 45° a 100; orizzontale fino a 1000; −45°/dec fino a 0° a $10^4$",
      ]),
      p(svg("q29_10_b_db", 44)),
      p(svg("q29_10_b_fase", 44)),
    ] },
    { t: "p", testo: LEGENDA },
    { t: "due", sx: [p(svg("q29_10_a_db", 44))], dx: [p(svg("q29_10_a_fase", 44))] },
    p("Sopra: modulo e fase dell'esercizio A."),
    fonti("quaderno Saber 29/10."),

    // ---------------- secondo ordine ----------------
    { t: "sez", testo: "13 · Bode per i sistemi del secondo ordine (par. 2.3)" },
    { t: "due", sx: [
      p("Un sistema del secondo ordine ha al denominatore un trinomio che, con poli complessi, si scrive con la <b>pulsazione naturale</b> $\\omega_n$ e il <b>coefficiente di smorzamento</b> $\\xi$:"),
      memo("Polo doppio del secondo ordine", [
        "$$G(s)=\\frac{\\omega_n^2}{s^2+2\\xi\\omega_n s+\\omega_n^2}$$",
        "$$G(j\\omega)=\\frac{1}{1+2\\xi j\\frac{\\omega}{\\omega_n}-\\frac{\\omega^2}{\\omega_n^2}}$$",
        "asintotico: 0 dB fino a $\\omega_n$, poi <b>−40 dB/dec</b>",
        "fase: 0° fino a $\\omega_n/10$, −90° a $\\omega_n$, −180° da $10\\omega_n$",
      ]),
      p("Con $\\xi<1$ il diagramma del modulo ha un <b>picco di risonanza</b> vicino a $\\omega_n$ (a $\\omega_n$ il modulo vale $\\dfrac{1}{2\\xi}$). Il grafico del libro è un polo doppio con $\\omega_n=1$; qui le curve rosse sono per $\\xi=1;\\ 0{,}5;\\ 0{,}3;\\ 0{,}15;\\ 0{,}05$:"),
      p(svg("secondo_db", 46)),
    ], dx: [
      p(svg("secondo_fase", 46)),
      p("Il libro disegna la fase <b>approssimata</b> con $\\xi=1$ (da 0° a −180° tra 0,1 e 10, cioè −90°/dec) e le varianti reali con $\\xi<1$."),
      memo("Al diminuire di $\\xi$ (con $\\omega_n=1$)", [
        "il modulo ha <b>picchi di risonanza</b> sempre più alti; per $\\xi\\to0$ il modulo tende a $\\infty$",
        "la fase tende a <b>squadrarsi</b>: passa da 0 a −180° sempre più bruscamente; per $\\xi\\to0$ ha una <b>discontinuità</b> in $\\omega_n$",
      ]),
      facile(["Uno smorzamento piccolo è come un'altalena spinta al ritmo giusto: alla sua frequenza naturale oscilla tantissimo (il picco), lontano da lì quasi non si muove."]),
    ] },
    { t: "due", sx: [
      passi("1/10 d) $G(s)=\\dfrac{100(1+s)}{s^2+6s+25}$ (non svolto nel quaderno)", [
        "$\\omega_n^2=25\\to\\omega_n=5$; $2\\xi\\omega_n=6\\to\\xi=0{,}6$",
        "$K=100/25=4\\to12$ dB; zero $z=1$; polo doppio complesso a 5",
        "<b>modulo</b>: 12 dB fino a 1; +20 dB/dec fino a circa 26 dB a 5; poi $+20-40=-20$ dB/dec",
        "<b>fase</b>: zero +45°/dec da 0,1 a 10; secondo ordine −90°/dec da 0,5 a 50",
        "con $\\xi=0{,}6$ il picco di risonanza è appena accennato",
      ]),
    ], dx: [
      occhio("Nel libro", ["A p. 585 l'asse verticale del grafico della fase approssimata è etichettato $|G(j\\omega)|_{dB}$: è una svista, sono <b>gradi</b> di fase (−90, −180, −270)."]),
    ] },
    { t: "due", sx: [p(svg("q1_10_d", 44))], dx: [p(svg("q1_10_d_fase", 44))] },
    fonti("libro pp. 584-585 (par. 2.3); quaderno 1/10 d. Per il secondo ordine nel tempo vedi la spiegazione sui sistemi del secondo ordine."),

    { t: "sez", testo: "14 · Diagrammi di Bode super-approssimati (par. 2.4)" },
    { t: "due", sx: [
      p("Modulo e fase reali sono curve che cambiano lentamente e in modo <b>smussato</b>. I diagrammi di Bode, a prezzo di una piccola approssimazione, le trasformano in <b>spezzate</b> facili da disegnare a mano. Le regole note:"),
      p("• <b>modulo</b>: zero/polo danno un innalzamento/abbassamento di <b>20 dB/dec</b> alla pulsazione d'angolo;<br>• <b>fase</b>: zero/polo danno una pendenza di <b>+45°/dec o −45°/dec</b> da una decade prima a una decade dopo la pulsazione d'angolo."),
      p("Nei <b>super-approssimati</b> l'approssimazione della fase è spinta al limite: pendenze <b>verticali</b>, cioè uno zero/polo dà un <b>salto di +90° o −90°</b> esattamente alla sua radice. Si usano per analisi <b>ampiamente qualitative</b> della risposta in frequenza."),
      passi("Esempio 5: $G(s)=\\dfrac{1+0{,}001s}{1+0{,}1s}$", [
        "$T=0{,}001\\to z=1000$; $\\tau=0{,}1\\to p=10$",
        "modulo: 0 dB, −20 dB/dec da 10, −40 dB a 1000, poi orizzontale",
        "fase (approssimazione normale): 0° fino a 1, −45°/dec fino a −90° a 100, +45°/dec fino a 0° a $10^4$: una «V»",
      ]),
    ], dx: [
      p(svg("es5_db", 42)),
      p(svg("es5_fase", 42)),
      p("<b>Esempio 6</b> (stessa f.d.t., super-approssimato): il modulo è uguale, la fase scende di colpo a −90° a $\\omega=10$ e risale di colpo a 0° a $\\omega=1000$."),
      p(svg("es6_fase", 42)),
    ] },
    fonti("libro pp. 585-586 (par. 2.4, esempi 5-6)."),

    // ---------------- riepilogo ----------------
    { t: "salto" },
    { t: "sez", testo: "15 · Tutto in una tabella" },
    { t: "tab", intest: ["termine", "modulo (asintotico)", "fase (asintotica)"], larghezze: ["22%", "39%", "39%"], righe: [
      ["$K>0$", "orizzontale a $20\\log K$", "0°"],
      ["$j\\omega$ (zero nullo)", "+20 dB/dec, 0 dB a $\\omega=1$", "+90° costante"],
      ["$1/j\\omega$ (polo nullo)", "−20 dB/dec, 0 dB a $\\omega=1$", "−90° costante"],
      ["$(j\\omega)^{\\pm g}$", "$\\pm g\\cdot20$ dB/dec", "$\\pm g\\cdot90°$"],
      ["$1+j\\omega T$ (zero $z=1/T$)", "0 dB fino a $z$, poi +20 dB/dec; errore 3 dB in $z$", "0° fino a $z/10$, +45°/dec, +90° da $10z$"],
      ["$\\dfrac{1}{1+j\\omega\\tau}$ (polo $p=1/\\tau$)", "0 dB fino a $p$, poi −20 dB/dec", "0° fino a $p/10$, −45°/dec, −90° da $10p$"],
      ["polo doppio complesso ($\\omega_n,\\xi$)", "0 dB fino a $\\omega_n$, poi −40 dB/dec; picco se $\\xi$ piccolo", "0° fino a $\\omega_n/10$, −90°/dec, −180° da $10\\omega_n$"],
      ["super-approssimato", "come sopra", "salto di ±90° alla pulsazione d'angolo"],
    ] },
    { t: "tab", intest: ["formula", "significato"], larghezze: ["45%", "55%"], righe: [
      ["$v(t)=A\\,\\text{sen}(\\omega t+\\varphi)$, $\\omega=2\\pi f$, $f=1/T$", "sinusoide"],
      ["$|V|=\\sqrt{\\text{Re}^2+\\text{Im}^2}$, $\\angle V=\\text{arctg}\\frac{\\text{Im}}{\\text{Re}}$", "da cartesiane a polari"],
      ["$s=a+j\\omega$, $e^{st}=e^{at}e^{j\\omega t}$", "frequenza complessa"],
      ["$\\bar G=\\bar V_U/\\bar V_I$, $|V_U|=|V_I||G|$, $\\angle V_U=\\angle V_I+\\angle G$", "funzione di trasferimento"],
      ["$G_{RC}=\\frac{1}{1+j\\omega RC}$, $\\angle G=-\\text{arctg}\\,\\omega RC$", "circuito RC"],
      ["$|G|_{dB}=20\\log|G|$", "decibel"],
      ["$z=|-1/T|$, $p=|-1/\\tau|$; $(a+s)\\to a(1+s/a)$", "zeri e poli; dalla forma di classe a quella di Bode"],
    ] },

    { t: "sez", testo: "16 · Domande tipiche (rispondi a voce, poi controlla)" },
    { t: "p", testo: "1. Quali sono i parametri di una sinusoide? Che relazione c'è tra $f$, $T$ e $\\omega$?<br>2. Perché in un circuito lineare una sinusoide si può rappresentare con un vettore? Che cosa diventano ampiezza e fase?<br>3. Come si passa da coordinate cartesiane a polari e viceversa? Come si sommano, moltiplicano e dividono due vettori?<br>4. Che cos'è la frequenza complessa $s$? Che segnale dà $e^{st}$ con $s$ immaginario puro, con parte reale negativa, con $s$ reale?<br>5. Che cos'è la funzione di trasferimento in regime sinusoidale? Ricava quella del circuito RC e calcola l'uscita dell'esempio 1.<br>6. Che cos'è la risposta in frequenza? Come si può rappresentare?<br>7. Perché si usano la scala semilogaritmica e i decibel?<br>8. Disegna modulo e fase delle tre funzioni elementari. Dove è massimo l'errore dell'asintotico e quanto vale?<br>9. Come si trovano zeri e poli dalle costanti di tempo? Che pendenza danno su modulo e fase?<br>10. Come cambia il diagramma se ci sono zeri o poli nulli?<br>11. Porta $G(s)=\\frac{100(10+s)}{(1+s)(100+s)}$ in forma di Bode e disegna modulo e fase.<br>12. Che cosa succede ai diagrammi di un secondo ordine al diminuire di $\\xi$?<br>13. Che differenza c'è tra diagrammi approssimati e super-approssimati? Quando si usano?" },

    { t: "sez", testo: "17 · Correzioni al libro e agli appunti" },
    { t: "tab", intest: ["dove", "cosa c'è scritto", "giusto"], larghezze: ["22%", "39%", "39%"], righe: [
      ["quaderno 29/9, esercizio $\\frac{100(10+s)}{(1+s)(100+s)}$", "tratto iniziale disegnato alla quota «100»", "$K=10$, quindi 20 dB (100 è il coefficiente, non il guadagno in forma di Bode)"],
      ["quaderno 1/10 c)", "$s$ al numeratore, poi un «2» aggiunto in verde", "sono due esercizi diversi: con $s$ pendenze +20/0/+20/0, con $s^2$ +40/+20/+40/+20 (tutti e due nella sezione 9); chiedi al prof quale era quello giusto"],
      ["libro p. 580, fase di $1+j\\omega T$", "a $10/T$ «≈ 90°»", "valore reale 84,3° (e 5,7° a $0{,}1/T$): l'approssimazione sbaglia di 5,7° agli spigoli"],
      ["libro p. 585, grafico della fase del secondo ordine", "asse etichettato $|G(j\\omega)|_{dB}$", "è la fase $\\angle G(j\\omega)$, in gradi"],
    ] },
    { t: "p", testo: "<i>Formule ed esempi controllati con sympy e calcolo numerico: 85 controlli su 85 (verifica.py). I grafici sono calcolati, non copiati dal libro.</i>" },
  ],
};
