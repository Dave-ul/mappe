// Spiegazione completa di integratore, derivatore, comparatori e trigger di Schmitt (Elettronica, interrogazione 19/12/2026).
// Fonti: Mirandola, Elettrotecnica ed Elettronica vol. 2, cap. 6, par. 2.10-2.11 e 3.1-3.2 (pp. 255-273); quaderno Saber 23/11.
// Inventario in inventario.tsv, formule ed esempi controllati da verifica.py, figure da disegna.py.
const svg = (nome, alto) => `<img src="img/${nome}.svg" style="height:${alto}mm;max-width:100%;object-fit:contain;display:block;margin:1.5mm auto">`;
const facile = (righe, titolo = "Detto semplice") => ({ t: "box", tipo: "facile", titolo, righe });
const memo = (titolo, righe) => ({ t: "box", tipo: "memo", titolo, righe });
const occhio = (titolo, righe) => ({ t: "box", tipo: "occhio", titolo, righe });
const passi = (titolo, righe) => ({ t: "box", tipo: "passi", titolo, righe });
const p = (testo) => ({ t: "p", testo });
const fonti = (testo) => ({ t: "p", testo: `<i>Fonti: ${testo}</i>` });

module.exports = {
  titolo: "Integratore, derivatore, comparatori e trigger di Schmitt",
  blocchi: [
    { t: "titolo", testo: "Integratore, derivatore, comparatori e trigger di Schmitt",
      sotto: "Elettronica · libro Mirandola vol. 2, cap. 6, pp. 255-273 + appunti del 23/11 · per l'interrogazione del 19/12 · bordo spesso = da sapere a memoria" },

    { t: "sez", testo: "0 · Prima di cominciare: tre cose che servono" },
    { t: "due", sx: [
      p("<b>Amplificatore invertente.</b> Con l'impedenza $Z_1$ in ingresso e $Z_2$ nella retroazione il guadagno è $G=-Z_2/Z_1$. Con due resistenze era $-R_2/R_1$: qui al posto di una resistenza mettiamo un condensatore, e la formula resta la stessa."),
      p("<b>Impedenza del condensatore</b> nel dominio di Laplace: $Z_C=\\dfrac{1}{sC}$; in frequenza ($s\\to j\\omega$) diventa $\\dfrac{1}{j\\omega C}$. A bassa frequenza è enorme (il condensatore è un circuito aperto), ad alta frequenza è quasi zero (è un cortocircuito)."),
      p("<b>Cortocircuito virtuale</b> (CCV): con la retroazione negativa $v_+=v_-$ (CCV a) e nei due ingressi non entra corrente (CCV b). Vale per integratore e derivatore, che sono circuiti <b>lineari</b>; non vale per comparatori e trigger, che sono <b>non lineari</b>."),
    ], dx: [
      memo("Da ricordare", [
        "$$G=-\\frac{Z_2}{Z_1}$$",
        "$$Z_C=\\frac{1}{sC}=\\frac{1}{j\\omega C}$$",
        "dividere per $s$ = integrare nel tempo",
        "moltiplicare per $s$ = derivare nel tempo",
      ]),
      facile(["Il condensatore è una porta che si apre con la frequenza: chiusa in continua, spalancata alle frequenze alte."]),
    ] },

    // ---------------- INTEGRATORE ----------------
    { t: "sez", testo: "1 · L'integratore invertente non limitato (par. 2.10)" },
    { t: "due", sx: [
      p("Un <b>integratore</b> dà in uscita un segnale che, istante per istante, è proporzionale all'<b>area</b> sotto il grafico dell'ingresso, contata da un istante iniziale fino a quel momento."),
      p("Schema (fig. 24 del libro): è un invertente con la resistenza $R$ in ingresso e il <b>condensatore</b> $C$ nella retroazione, al posto di $R_2$. L'ingresso $+$ è a massa."),
      p(svg("integratore", 33)),
      memo("Uscita dell'integratore (6.25)", [
        "$$v_o(t)=-\\frac{1}{RC}\\int v_i(t)\\,dt$$",
        "condensatore inizialmente scarico",
        "$R$ in Ω, $C$ in F, $RC$ in s",
      ]),
    ], dx: [
      facile(["Il condensatore è un secchio e la corrente è l'acqua che entra: il livello (la tensione) dipende da tutta l'acqua entrata finora, cioè dall'area sotto la curva della corrente. Il segno meno arriva dalla configurazione invertente."]),
      passi("Da dove viene (dimostrazione del libro)", [
        "1. è un invertente: $G=-Z_2/Z_1$ con $Z_1=R$",
        "2. $Z_2=\\dfrac{1}{sC}$",
        "3. $G(s)=\\dfrac{V_o}{V_i}=-\\dfrac{1}{s}\\cdot\\dfrac{1}{RC}$ (6.26)",
        "4. $V_o=-\\dfrac{1}{s}\\cdot\\dfrac{1}{RC}V_i$",
        "5. dividere per $s$ una trasformata = integrare nel tempo, quindi si torna alla 6.25",
      ]),
    ] },
    { t: "due", sx: [
      p("<b>Cosa succede con i segnali tipici:</b>"),
      p("• <b>Ingresso continuo</b> $V_i$: l'uscita è una <b>rampa</b>, cresce (con segno meno) in modo lineare nel tempo:"),
      memo("Ingresso costante (6.27)", ["$$v_o(t)=-\\frac{V_i\\,t}{RC}$$"]),
      p("Perché: la tensione continua fa passare in $R$ una <b>corrente costante</b> $V_i/R$; per il CCV (b) questa corrente non entra nell'operazionale e va tutta nel condensatore, che si carica in modo lineare."),
      p("• <b>Onda quadra</b> in ingresso: a ogni semiperiodo l'ingresso è costante, quindi l'uscita è un tratto di rampa, che sale e scende: esce un'<b>onda triangolare</b>."),
      p("• L'ingresso $-$ è a <b>massa virtuale</b> (CCV a), quindi la tensione ai capi del condensatore coincide (a meno del segno) con l'uscita: se il condensatore parte già carico a $V_c$, anche l'uscita parte da quel valore."),
    ], dx: [
      occhio("Il difetto del non limitato", [
        "Se l'ingresso ha un <b>valor medio diverso da zero</b>, o se ci sono (negli op-amp reali) <b>correnti di polarizzazione</b> e <b>tensione di offset</b>, il condensatore continua a caricarsi: dopo un po' l'uscita va in <b>saturazione</b> anche senza segnale.",
      ]),
      p("Si vede bene in frequenza: con $s\\to j\\omega$"),
      memo("Risposta in frequenza (6.28)", [
        "$$G(j\\omega)=-\\frac{1}{j\\omega}\\cdot\\frac{1}{RC}$$",
        "$|G|=\\dfrac{1}{\\omega RC}$: per $\\omega=0$ il guadagno è <b>infinito</b>",
        "argomento costante: $+90°$",
      ]),
      p("Guadagno infinito in continua = qualunque componente continua satura l'uscita. L'argomento di $+90°$ (compreso il meno dell'invertente) fa uscire una sinusoide <b>ritardata di un quarto di periodo</b> rispetto all'ingresso, se la frequenza non è troppo bassa: un <b>coseno</b> in ingresso diventa un <b>seno</b> in uscita."),
    ] },
    { t: "p", testo: "<i>Fonti: libro pp. 255-256.</i>" },

    { t: "sez", testo: "2 · L'integratore limitato e i diagrammi di Bode" },
    { t: "due", sx: [
      p("Per non avere guadagno infinito alle basse frequenze si mette una resistenza $R_P$ <b>in parallelo al condensatore</b> (fig. 25)."),
      p(svg("integratore_limitato", 33)),
      p("In continua ($\\omega=0$) il condensatore è un circuito aperto: resta un invertente con guadagno $-R_P/R$, cioè <b>limitato</b> dal rapporto delle resistenze e non più infinito."),
      memo("Integratore limitato (6.29, 6.30)", [
        "$$G(j\\omega)=\\frac{Z_2}{Z_1}=-\\frac{R_P}{R}\\cdot\\frac{1}{1+j\\omega R_PC}$$",
        "$Z_2$ = parallelo di $R_P$ e $C$, $Z_1=R$",
        "$$\\omega_t=\\frac{1}{R_PC}\\qquad f_t=\\frac{1}{2\\pi R_PC}$$",
      ]),
    ], dx: [
      facile(["$R_P$ è un piccolo buco nel secchio: l'acqua che arriva piano piano (la continua) esce dal buco invece di riempirlo, così il secchio non trabocca mai (niente saturazione)."]),
      p(svg("bode_integratore", 68)),
    ] },
    { t: "due", sx: [
      p("<b>Come leggere i Bode (fig. 26):</b>"),
      p("• <b>non limitato</b> (6.28): un <b>polo nell'origine</b> ($\\omega=0$): il modulo scende sempre di $-20$ dB/dec; la fase è costante a $+90°$ (contando anche il meno dell'invertente);"),
      p("• <b>limitato</b> (6.29): un polo in $\\omega_p=1/(R_PC)$: è un <b>passa basso del 1° ordine</b>, con pulsazione di taglio uguale a quella del polo. Prima del taglio il modulo è piatto a $20\\log(R_P/R)$, dopo scende a $-20$ dB/dec. La fase passa da $+180°$ a $+90°$ in <b>due decadi</b> centrate sul taglio (da $0{,}1f_t$ a $10f_t$)."),
      p("Per $\\omega$ sopra $10\\,\\omega_t$ i due diagrammi coincidono: facendo il limite della 6.29 per $\\omega\\to\\infty$ si ritrova la 6.28."),
    ], dx: [
      memo("Regola d'uso", [
        "il limitato integra davvero solo se lo spettro dell'ingresso sta tutto <b>sopra</b> $10\\,\\omega_t$",
      ]),
      p("<b>A cosa serve l'integratore:</b>"),
      p("• fare l'operazione di integrazione nei <b>sistemi di calcolo analogico</b>;<br>• trasformare onde <b>rettangolari in triangolari</b>."),
    ] },
    { t: "p", testo: "<i>Fonti: libro pp. 256-258, fig. 25-26.</i>" },

    { t: "sez", testo: "3 · Esempio 11: da onda quadra a onda triangolare" },
    { t: "due", sx: [
      p("<b>Testo.</b> Progettare un circuito che ricavi un'onda triangolare da un'onda quadra con $f_i=10$ kHz e ampiezza $V_i=2\\,V_{pp}$. Per $f=0$ il guadagno deve essere limitato a $5{,}6$. Calcolare l'ampiezza della triangolare."),
      passi("Soluzione passo per passo", [
        "1. integratore limitato, perché l'integrale di una quadra è una triangolare",
        "2. $|G(f=0)|=R_P/R=5{,}6$: scelgo $R=10$ kΩ e $R_P=56$ kΩ",
        "3. per integrare bene il taglio deve stare almeno 10 volte sotto la minima frequenza del segnale (la fondamentale, 10 kHz): scelgo $f_t=500$ Hz",
        "4. $C=\\dfrac{1}{2\\pi R_Pf_t}=\\dfrac{1}{2\\pi\\cdot 56\\cdot10^3\\cdot500}=5{,}7$ nF",
        "5. picco della triangolare con la 6.27, con $V_{ip}=1$ V (picco della quadra) e $\\Delta t$ = un quarto di periodo = 25 µs:",
        "$$V_{op}=\\frac{V_{ip}\\,\\Delta t}{RC}=\\frac{1\\cdot25\\cdot10^{-6}}{10\\cdot10^3\\cdot5{,}7\\cdot10^{-9}}=0{,}44\\ \\text{V}$$",
      ]),
    ], dx: [
      p(svg("esempio11", 44)),
      p("Il circuito della fig. 27A ha $R=10$ kΩ, $R_P=56$ kΩ, $C=5{,}7$ nF. Nel grafico: quando l'ingresso vale $+1$ V l'uscita scende (segno meno), quando vale $-1$ V sale."),
      occhio("Errore del libro", ["Il risultato è scritto «0,44 mV»: il conto dà <b>0,44 V</b>, ed è quello che mostra anche la figura 27B (±0,44 sulla scala in volt)."]),
    ] },
    { t: "p", testo: "<i>Fonti: libro p. 258, esempio 11 e fig. 27.</i>" },

    // ---------------- DERIVATORE ----------------
    { t: "sez", testo: "4 · Il derivatore invertente non limitato (par. 2.11)" },
    { t: "due", sx: [
      p("Un <b>derivatore</b> dà in uscita un segnale che in ogni istante è proporzionale alla <b>derivata</b> dell'ingresso."),
      p("La derivata è l'operazione inversa dell'integrale e dà la <b>pendenza</b> della curva in quell'istante. Quindi l'uscita è proporzionale alla <b>velocità</b> con cui cambia l'ingresso:"),
      p("• <b>rampa</b> a pendenza fissa in ingresso → <b>tensione costante</b> in uscita, proporzionale alla pendenza;<br>• <b>triangolare</b> (rampe che salgono e scendono) → <b>onda quadra</b>, che cambia livello quando la pendenza si inverte."),
      p("Schema (fig. 28): rispetto all'integratore si scambiano i posti: <b>condensatore in ingresso</b>, <b>resistenza nella retroazione</b>."),
      p(svg("derivatore", 33)),
    ], dx: [
      facile(["Il derivatore non guarda quanto vale l'ingresso, ma quanto in fretta cambia: è il tachimetro della tensione. Ingresso fermo = uscita zero; ingresso che sale veloce = uscita grande."]),
      memo("Uscita del derivatore (6.31)", [
        "$$v_o(t)=-RC\\,\\frac{dv_i}{dt}$$",
      ]),
      passi("Da dove viene (dimostrazione del libro)", [
        "1. invertente con $Z_1=\\dfrac{1}{sC}$ e $Z_2=R$",
        "2. $G(s)=-sRC$ (6.32)",
        "3. $V_o=-RCsV_i$ (6.33)",
        "4. moltiplicare per $s$ = derivare nel tempo: antitrasformando si ottiene la 6.31",
      ]),
      memo("Risposta in frequenza (6.34)", [
        "$$G(j\\omega)=-j\\omega RC$$",
        "il guadagno <b>cresce</b> con la frequenza",
      ]),
    ] },
    { t: "p", testo: "<i>Fonti: libro p. 259, fig. 28.</i>" },

    { t: "sez", testo: "5 · Il derivatore limitato e i diagrammi di Bode" },
    { t: "due", sx: [
      p("Dalla 6.34 il guadagno del non limitato va all'infinito quando sale la frequenza: il circuito diventa <b>molto sensibile al rumore</b> e ai disturbi ad alta frequenza."),
      p("Rimedio (fig. 29): una resistenza $R_S$ <b>in serie al condensatore</b>. Per $\\omega\\to\\infty$ il condensatore è un cortocircuito e resta un invertente con guadagno limitato a $-R/R_S$."),
      p(svg("derivatore_limitato", 33)),
      memo("Derivatore limitato (6.35, 6.36)", [
        "$$G(j\\omega)=\\frac{Z_2}{Z_1}=-\\frac{j\\omega RC}{1+j\\omega R_SC}$$",
        "$Z_2=R$, $Z_1$ = serie di $R_S$ e $C$",
        "$$\\omega_t=\\frac{1}{R_SC}\\qquad f_t=\\frac{1}{2\\pi R_SC}$$",
      ]),
    ], dx: [
      p(svg("bode_derivatore", 68)),
      facile(["$R_S$ è un limitatore di velocità: anche se il disturbo cambia velocissimo, l'uscita non può superare $R/R_S$ volte l'ingresso."]),
    ] },
    { t: "due", sx: [
      p("<b>Come leggere i Bode (fig. 30):</b>"),
      p("• <b>non limitato</b> (6.34): uno <b>zero nell'origine</b>: il modulo sale sempre di $+20$ dB/dec; la fase è costante a $-90°$ (contando il meno dell'invertente);"),
      p("• <b>limitato</b> (6.35): zero nell'origine e polo in $\\omega_p=1/(R_SC)$: è un <b>passa alto del 1° ordine</b>, con taglio uguale al polo. Dopo il taglio il modulo è piatto a $20\\log(R/R_S)$. La fase passa da $-90°$ a $-180°$ in due decadi centrate sul taglio."),
      p("Per $\\omega$ sotto $\\omega_t/10$ i due coincidono: il limite della 6.35 per $\\omega\\to0$ ridà la 6.34."),
    ], dx: [
      memo("Regola d'uso", [
        "il limitato deriva davvero solo se lo spettro dell'ingresso sta tutto <b>sotto</b> $\\omega_t/10$",
      ]),
      p("<b>A cosa serve il derivatore:</b><br>• fare l'operazione di derivazione nei sistemi di calcolo analogico;<br>• trasformare le forme d'onda: <b>triangolari in rettangolari</b> (vedi occhio)."),
      occhio("Svista del libro (p. 261)", ["Tra gli usi del derivatore il libro ripete «convertire onde rettangolari in onde triangolari», copiato dall'integratore. Il derivatore fa il contrario: da triangolare a rettangolare (lo dice il libro stesso a p. 259)."]),
    ] },
    { t: "p", testo: "<i>Fonti: libro pp. 260-261, fig. 29-30.</i>" },

    { t: "sez", testo: "6 · Derivare e integrare i segnali di prova (fig. 31)" },
    { t: "due", sx: [
      p(svg("segnali_prova", 60)),
    ], dx: [
      p("La figura del libro mette in fila i segnali di prova (con circuiti <b>non invertenti</b>, cioè senza il segno meno):"),
      p("• derivando una <b>triangolare</b> si ottiene una <b>quadra</b>; integrando la quadra si torna alla triangolare;"),
      p("• derivando una <b>quadra</b> si ottiene, a ogni fronte, un <b>impulso</b> di ampiezza che tende all'infinito e durata che tende a zero (positivo sul fronte di salita, negativo su quello di discesa);"),
      p("• derivando una <b>sinusoide</b> si ottiene una <b>cosinusoide</b> (stessa forma, spostata di un quarto di periodo); integrando la cosinusoide si torna alla sinusoide."),
      facile(["Derivare = guardare la pendenza. La triangolare ha due sole pendenze (su e giù): ecco la quadra. La quadra è piatta tranne che nei salti, dove la pendenza è enorme: ecco gli impulsi."]),
    ] },
    { t: "p", testo: "<i>Fonti: libro p. 261, fig. 31.</i>" },

    { t: "sez", testo: "7 · Esempio 12: derivatore limitato con triangolare e sinusoide" },
    { t: "due", sx: [
      p("<b>Testo.</b> Derivatore limitato della fig. 32A con $R_S=22$ kΩ, $C=1{,}5$ nF, $R=47$ kΩ. Trovare l'uscita con: 1) triangolare $V_i=2\\,V_p$, $f=50$ Hz; 2) sinusoide $V_i=0{,}7\\,V_{eff}$, $f=300$ Hz. Calcolare il guadagno in alta frequenza."),
      passi("Taglio del circuito", [
        "$$f_t=\\frac{1}{2\\pi R_SC}=\\frac{1}{2\\pi\\cdot22\\cdot10^3\\cdot1{,}5\\cdot10^{-9}}=4{,}8\\ \\text{kHz}$$",
        "deriva bene fino a $f_t/10=480$ Hz; le parti importanti dello spettro di entrambi i segnali stanno sotto: si comporta da derivatore ideale",
      ]),
      passi("1) Triangolare", [
        "uso la 6.31; in un semiperiodo (0,01 s) l'ingresso fa un'escursione di 4 V (picco-picco)",
        "$$\\frac{dv_i}{dt}=\\frac{4}{0{,}01}=400\\ \\text{V/s}$$",
        "semiperiodo in salita: $v_o=-RC\\cdot400=-47\\cdot10^3\\cdot1{,}5\\cdot10^{-9}\\cdot400=-28$ mV",
        "in discesa, per simmetria: $v_o=+28$ mV → esce un'onda quadra (fig. 32B)",
      ]),
    ], dx: [
      p(svg("esempio12", 44)),
      passi("2) Sinusoide", [
        "dalla 6.34: $V_o=-j\\omega RC\\,V_i$",
        "$$|V_o|=\\omega RC|V_i|$$",
        "$$=2\\pi\\cdot300\\cdot47\\cdot10^3\\cdot$$",
        "$$\\cdot1{,}5\\cdot10^{-9}\\cdot0{,}7=93\\ \\text{mV}_{eff}$$",
        "è sfasata di 90° in ritardo rispetto all'ingresso (fig. 32C: 700 mV in ingresso, 93 mV in uscita)",
      ]),
      passi("Guadagno in alta frequenza", [
        "sopra il taglio il condensatore è un corto: $G(\\omega\\to\\infty)=-\\dfrac{R}{R_S}=-2{,}1$",
      ]),
    ] },
    { t: "p", testo: "<i>Fonti: libro p. 262, esempio 12 e fig. 32.</i>" },

    // ---------------- COMPARATORI ----------------
    { t: "sez", testo: "8 · Circuiti non lineari e comparatore a singola soglia (par. 3, 3.1)" },
    { t: "due", sx: [
      p("Le applicazioni <b>non lineari</b> dell'operazionale lo usano <b>ad anello aperto</b> oppure con <b>retroazione positiva</b> (una parte dell'uscita torna sull'ingresso $+$): il guadagno diventa ancora più grande di quello, già enorme, ad anello aperto."),
      p("Conseguenze: l'uscita può valere solo i due livelli di <b>saturazione</b> $+V_{sat}$ e $-V_{sat}$, e gli ingressi <b>non</b> si possono considerare in cortocircuito virtuale."),
      memo("Comparatore", [
        "dà in uscita un livello ALTO o BASSO a seconda del confronto tra l'ingresso e una o più tensioni di riferimento (<b>soglie</b>)",
      ]),
      p("<b>Comparatore a singola soglia</b> (fig. 33): è l'operazionale ad anello aperto. Con $v_d=v_+-v_-$:"),
      memo("Caratteristica", [
        "$v_d>0$, cioè $v_+>v_-$ → $v_o=+V_{sat}$",
        "$v_d<0$, cioè $v_+<v_-$ → $v_o=-V_{sat}$",
      ]),
    ], dx: [
      p(svg("comparatore", 30)),
      p(svg("comparatore_car", 34)),
      p("Mettendo una tensione di riferimento $V_{REF}$ su un ingresso e il segnale sull'altro, l'uscita dice se il segnale ha superato o no il riferimento."),
      facile(["È una bilancia a due piatti: non dice quanto pesa ciascun piatto, dice solo quale scende. L'uscita è tutta su o tutta giù."]),
    ] },
    { t: "due", sx: [
      p("<b>Come si produce $V_{REF}$</b> (fig. 34): con un generatore di tensione; con un <b>partitore</b> di resistenze alimentato da un generatore; con un <b>potenziometro</b>; con uno stabilizzatore a <b>Zener</b> (resistenza $R_Z$ e diodo); con appositi circuiti integrati; oppure usando un'altra tensione variabile da confrontare con il segnale."),
    ], dx: [
      p("Come nell'esempio 13, un comparatore serve anche a <b>squadrare</b> un segnale che ha fronti poco ripidi: in uscita i fronti diventano netti."),
    ] },
    { t: "p", testo: "<i>Fonti: libro pp. 263-264, fig. 33-34.</i>" },

    { t: "sez", testo: "9 · Esempio 13: comparatore con soglia regolabile" },
    { t: "due", sx: [
      p("<b>Testo.</b> Rivelare, con livello ALTO in uscita, quando il segnale supera $V_{REF}=3$ V; alimentazione $\\pm V_{CC}=\\pm12$ V. Disegnare l'uscita con la sinusoide della fig. 35B. Poi rendere regolabile la soglia tra 3 e 5 V."),
      passi("Soluzione", [
        "1. segnale sul $+$, $V_{REF}$ sul $-$ preso da un partitore su $+V_{CC}$ (fig. 35A); il $-$ non assorbe corrente, quindi il partitore è a vuoto:",
        "$$V_{REF}=\\frac{R_1}{R_1+R_2}V_{CC}=3\\ \\text{V}$$",
        "2. scelgo $R_1=10$ kΩ e ricavo $R_2=30$ kΩ",
        "3. uscita (fig. 35C): $+V_{sat}$ quando la sinusoide è sopra 3 V, $-V_{sat}$ quando è sotto",
        "4. per regolare tra 3 e 5 V metto un potenziometro in serie a $R_1$; tutto inserito deve dare 5 V:",
        "$$V_{REF}=\\frac{R_1+R_{pot}}{R_1+R_{pot}+R_2}V_{CC}=5\\ \\text{V}\\Rightarrow R_{pot}=11{,}5\\ \\text{k}\\Omega$$",
        "5. con il valore commerciale di 10 kΩ il massimo resta un po' sotto i 5 V",
      ]),
    ], dx: [
      occhio("Arrotondamento", ["Il conto esatto dà $R_{pot}=80/7\\approx11{,}4$ kΩ; il libro scrive 11,5. Non cambia la scelta di 10 kΩ."]),
      facile(["Il partitore fa da righello: decide a che altezza sta l'asticella. Il potenziometro permette di alzarla o abbassarla."]),
    ] },
    { t: "p", testo: "<i>Fonti: libro p. 264, esempio 13 e fig. 35.</i>" },

    { t: "sez", testo: "10 · Comparatori integrati: l'LM339" },
    { t: "due", sx: [
      p("Gli operazionali normali non sono ottimi per pilotare circuiti digitali:"),
      p("• la corrente massima d'uscita di solito non basta per una porta logica: servirebbe un <b>buffer</b>;<br>• l'uscita cambia livello piuttosto lentamente (lo <b>slew rate</b>);<br>• i livelli ALTO e BASSO sono le tensioni di saturazione, che dipendono dall'alimentazione."),
      p("Per questo esistono <b>comparatori integrati</b>, fatti per lavorare in saturazione (e quindi non usabili come amplificatori lineari)."),
      p("L'<b>LM339</b> contiene <b>quattro comparatori</b> (quad comparators). Lo stadio d'uscita è a <b>collettore aperto</b> (open collector): va completato con una resistenza di <b>pull-up</b> esterna verso un'alimentazione positiva, anche diversa da quella del comparatore. Così il livello alto si adatta alla famiglia logica da pilotare."),
    ], dx: [
      memo("LM339: caratteristiche", [
        "$V_{CC}\\le18$ V con alimentazione duale, $V_{CC}\\le36$ V con alimentazione singola",
        "$R_{pu}=200\\div2000$ Ω (resistenza di pull-up)",
        "$I_{sink}=16$ mA (corrente massima d'uscita a livello BASSO)",
      ]),
      { t: "tab", intest: ["pin", "funzione", "pin", "funzione"], larghezze: ["13%", "37%", "13%", "37%"], righe: [
        ["1", "out 1", "14", "out 3"], ["2", "out 2", "13", "out 4"], ["3", "$V_{CC}$", "12", "GND"],
        ["4", "in 1−", "11", "in 4+"], ["5", "in 1+", "10", "in 4−"], ["6", "in 2−", "9", "in 3+"], ["7", "in 2+", "8", "in 3−"],
      ] },
      p("Pin-out come nella fig. 36B (low power, low offset voltage)."),
    ] },
    { t: "p", testo: "<i>Fonti: libro p. 265, fig. 36.</i>" },

    { t: "sez", testo: "11 · Il comparatore a finestra" },
    { t: "due", sx: [
      p("Il <b>comparatore a finestra</b> (window comparator) dice se una tensione sta <b>dentro un intervallo</b> delimitato da due soglie, $V_{TL}$ (bassa) e $V_{TH}$ (alta)."),
      p("Con l'LM339 (fig. 37A) si usano due comparatori:"),
      p("• le due uscite open collector sono collegate a <b>un solo</b> pull-up: è una funzione <b>WIRED-AND</b>, l'uscita è ALTA solo se tutti e due i transistor d'uscita sono interdetti;<br>• le soglie $V_{TL}$ e $V_{TH}$ si fissano con due partitori;<br>• solo con $V_{TL}<v_i<V_{TH}$ l'uscita è ALTA (5 V); se $v_i<V_{TL}$ o $v_i>V_{TH}$ uno dei due transistor è saturo e l'uscita è BASSA ($V_{CEsat}\\approx0{,}2$ V)."),
      p(svg("finestra", 36)),
    ], dx: [
      passi("Esempio 14", [
        "testo: soglie $V_{TL}=2$ V e $V_{TH}=4$ V, alimentazione singola $V_{CC}=12$ V, uscita a livello TTL",
        "$$V_{TL}=\\frac{R_2}{R_1+R_2}V_{CC}=2\\ \\text{V}$$",
        "$$V_{TH}=\\frac{R_4}{R_3+R_4}V_{CC}=4\\ \\text{V}$$",
        "scelgo $R_2=R_4=10$ kΩ e ricavo $R_1=50$ kΩ, $R_3=20$ kΩ",
        "gli ingressi dei comparatori hanno resistenza altissima, quindi i partitori restano a vuoto",
        "con il pull-up a 5 V l'uscita va da $V_{CEsat}$ a 5 V: livelli TTL rispettati",
      ]),
      facile(["È il cartello «altezza minima e massima» delle giostre: passi solo se non sei né troppo basso né troppo alto."]),
    ] },
    { t: "p", testo: "<i>Fonti: libro pp. 265-266, fig. 37, esempio 14.</i>" },

    // ---------------- SCHMITT ----------------
    { t: "sez", testo: "12 · Perché serve l'isteresi: il trigger di Schmitt" },
    { t: "due", sx: [
      p("Il comparatore a una soglia ha due difetti (fig. 38):"),
      p("• la caratteristica ha comunque una piccola <b>zona lineare</b>: quando l'ingresso è vicino alla soglia l'uscita passa per valori intermedi, e i <b>tempi di transizione</b> dipendono da quanto velocemente l'ingresso attraversa la soglia;"),
      p("• se sull'ingresso c'è un <b>disturbo</b>, vicino alla soglia l'uscita non commuta una volta sola ma fa una serie di <b>commutazioni multiple</b>; si ferma (alta o bassa) solo quando la distanza tra ingresso e soglia supera l'ampiezza del disturbo."),
      p("Il rimedio è il <b>comparatore con isteresi</b>, detto <b>trigger di Schmitt</b>: un operazionale con <b>reazione positiva</b>, cioè un partitore che riporta sull'ingresso $+$ una parte dell'uscita."),
    ], dx: [
      p(svg("disturbo", 50)),
      facile(["È il termostato di casa: accende la caldaia sotto i 19 °C e la spegne sopra i 21 °C. Se usasse una soglia sola (20 °C), con la temperatura che balla attorno a 20 la caldaia si accenderebbe e spegnerebbe in continuazione."]),
    ] },
    { t: "due", sx: [
      p("Il trigger ha <b>due soglie</b>, $V_T^+$ (superiore) e $V_T^-$ (inferiore). Nella caratteristica della fig. 39A:"),
      p("• con l'uscita BASSA, commuta ad ALTA quando $v_i$ supera la soglia superiore $V_T^+$;<br>• per tornare BASSA non basta scendere sotto $V_T^+$: l'ingresso deve arrivare alla soglia inferiore $V_T^-$;<br>• l'uscita torna ALTA quando l'ingresso risale sopra $V_T^+$, e così via."),
      memo("Isteresi", [
        "$$V_H=V_T^+-V_T^-$$",
        "nessuna commutazione multipla se l'ampiezza massima del disturbo è <b>minore</b> di $V_H$",
      ]),
    ], dx: [
      p("Con un ingresso rumoroso (fig. 39B) l'uscita commuta <b>una volta sola</b> quando il segnale sale oltre $V_T^+$, anche se il disturbo attraversa quella soglia più volte; la commutazione successiva arriva solo quando l'ingresso scende sotto $V_T^-$."),
      p("In più i <b>tempi di commutazione</b> non dipendono più dalla velocità dell'ingresso (lo si vede nel funzionamento qui sotto)."),
      memo("I quattro tipi", [
        "<b>invertente</b> o <b>non invertente</b>",
        "soglie <b>simmetriche</b> o <b>non simmetriche</b> rispetto allo zero",
      ]),
    ] },
    { t: "p", testo: "<i>Fonti: libro pp. 267-268, fig. 38-39.</i>" },

    { t: "sez", testo: "13 · Trigger di Schmitt invertente a soglie simmetriche" },
    { t: "due", sx: [
      p("Schema (fig. 40A): il segnale $v_i$ entra nel <b>$-$</b>; sul <b>$+$</b> c'è il partitore fatto da $R_2$ (dall'uscita al $+$) e $R_1$ (dal $+$ a massa)."),
      p(svg("schmitt_inv", 38)),
      passi("Funzionamento", [
        "1. uscita ALTA ($+V_{sat}$): il partitore porta sul $+$ la tensione $V_T^+$ (6.37); l'ingresso è più basso, $v_i<V_T^+$",
        "2. $v_i$ sale fino a $V_T^+$: l'operazionale entra in zona lineare, la tensione differenziale si annulla e $v_o$ comincia a scendere",
        "3. scendendo $v_o$, scende anche $v_+$: la tensione differenziale $v_d=v_+-v_-$ diventa negativa e l'uscita va <b>di colpo</b> a $-V_{sat}$ (è la reazione positiva che accelera)",
        "4. ora sul $+$ c'è $V_T^-$ (6.38): per tornare ALTA l'ingresso deve scendere fin lì",
      ]),
    ], dx: [
      memo("Soglie e isteresi (6.37, 6.38, 6.39)", [
        "$$V_T^+=V_{sat}\\frac{R_1}{R_1+R_2}\\qquad V_T^-=-V_{sat}\\frac{R_1}{R_1+R_2}$$",
        "$$V_H=V_T^+-V_T^-=2V_{sat}\\frac{R_1}{R_1+R_2}$$",
      ]),
      p(svg("car_inv", 44)),
      p("Le due soglie hanno <b>lo stesso modulo e segno opposto</b>. Invertente = a sinistra l'uscita è ALTA, a destra è BASSA. I tempi di commutazione dipendono solo dalle caratteristiche dell'operazionale (slew rate), non dal segnale."),
    ] },
    { t: "p", testo: "<i>Fonti: libro pp. 268-269, fig. 40.</i>" },

    { t: "sez", testo: "14 · Trigger di Schmitt invertente a soglie non simmetriche" },
    { t: "due", sx: [
      p("Per spostare il <b>valore medio</b> delle soglie si collega $R_1$ non a massa ma a una tensione $V_R$ (fig. 41A). Ogni soglia è la somma degli effetti di $V_R$ e dell'uscita ($v_o=\\pm V_{sat}$, sovrapposizione):"),
      p(svg("schmitt_inv_vr", 38)),
      memo("Soglie con VR (6.40, 6.41)", [
        "$$V_T^+=V_{sat}\\frac{R_1}{R_1+R_2}+V_R\\frac{R_2}{R_1+R_2}$$",
        "$$V_T^-=-V_{sat}\\frac{R_1}{R_1+R_2}+V_R\\frac{R_2}{R_1+R_2}$$",
        "$$V_{TM}=\\frac{V_T^++V_T^-}{2}=V_R\\frac{R_2}{R_1+R_2}$$",
        "isteresi invariata: la 6.39",
      ]),
    ], dx: [
      p("In pratica le soglie si <b>spostano</b> tutte e due della quantità $V_{TM}$, e la distanza tra loro resta la stessa. Se $R_1\\ll R_2$ l'isteresi è piccola e $V_{TM}$ coincide quasi con $V_R$."),
      p("<b>$V_R$ senza un generatore apposta</b> (fig. 41C): si ricava dall'alimentazione $V_{CC}$ con un partitore $R_1'$-$R_1''$. Sostituendo la parte a sinistra dei morsetti A e B con il suo equivalente di <b>Thévenin</b> si torna allo schema della fig. 41A:"),
      memo("Partitore per VR (6.42, 6.43)", [
        "$$V_R=V_{CC}\\frac{R_1''}{R_1'+R_1''}\\qquad R_1=R_1'/\\!/R_1''$$",
      ]),
      facile(["$V_R$ sposta tutta la finestra delle soglie a destra o a sinistra, come far scorrere un cursore; la larghezza della finestra (l'isteresi) la decidono solo $R_1$ e $R_2$."]),
    ] },
    { t: "p", testo: "<i>Fonti: libro pp. 269-270, fig. 41.</i>" },

    { t: "sez", testo: "15 · Esempio 15: soglie spostate con il partitore" },
    { t: "due", sx: [
      p("<b>Testo.</b> Disegnare la caratteristica del trigger della fig. 42A, con le tensioni di saturazione uguali a quelle di alimentazione, $\\pm V_{sat}=\\pm V_{CC}=\\pm12$ V (succede negli operazionali più recenti, detti <b>rail to rail output</b>). Componenti: $R_1'=10$ kΩ, $R_1''=2{,}7$ kΩ, $R_2=27$ kΩ."),
      passi("Soluzione", [
        "1. Thévenin (6.42, 6.43): $V_R=12\\cdot\\dfrac{2{,}7}{10+2{,}7}=2{,}5$ V, $R_1=10/\\!/2{,}7=2{,}1$ kΩ",
        "2. valore medio (6.41): $V_{TM}=V_R\\dfrac{R_2}{R_1+R_2}=2{,}3$ V",
        "3. isteresi (6.39): $V_H=2V_{sat}\\dfrac{R_1}{R_1+R_2}=1{,}7$ V",
        "4. soglie: $V_T^-=V_{TM}-\\dfrac{V_H}{2}=1{,}45$ V e $V_T^+=V_{TM}+\\dfrac{V_H}{2}=3{,}15$ V",
      ]),
    ], dx: [
      p(svg("car_es15", 44)),
      occhio("Arrotondamenti del libro", ["Senza arrotondare: $V_R=2{,}55$ V, $V_{TM}=2{,}36$ V, $V_H=1{,}75$ V, soglie $1{,}49$ V e $3{,}24$ V. Il libro arrotonda a ogni passaggio e ottiene 1,45 e 3,15 V: all'interrogazione vanno bene tutti e due, se dici che hai arrotondato."]),
    ] },
    { t: "p", testo: "<i>Fonti: libro pp. 270-271, esempio 15 e fig. 42.</i>" },

    { t: "sez", testo: "16 · Trigger di Schmitt non invertente a soglie simmetriche" },
    { t: "due", sx: [
      p("Schema (fig. 43A): il segnale entra nel <b>$+$</b> attraverso $R_1$; $R_2$ va dal $+$ all'uscita; il <b>$-$ è a massa</b>."),
      p(svg("schmitt_noninv", 36)),
      memo("Soglie e isteresi (6.44, 6.45)", [
        "$$V_T^-=-V_{sat}\\frac{R_1}{R_2}\\qquad V_T^+=+V_{sat}\\frac{R_1}{R_2}$$",
        "$$V_H=2V_{sat}\\frac{R_1}{R_2}$$",
      ]),
      p(svg("car_noninv", 44)),
    ], dx: [
      passi("Da dove viene (dimostrazione del libro)", [
        "1. sovrapposizione degli effetti di $v_i$ e di $v_o$ sul $+$:",
        "$$v_+=v_i\\frac{R_2}{R_1+R_2}+v_o\\frac{R_1}{R_1+R_2}$$",
        "2. la commutazione avviene quando $v_+$ passa per zero (il $-$ è a massa)",
        "3. uscita ALTA ($v_o=+V_{sat}$): cerco la $v_i$ che annulla $v_+$:",
        "$$0=V_T^-\\frac{R_2}{R_1+R_2}+V_{sat}\\frac{R_1}{R_1+R_2}\\Rightarrow V_T^-=-V_{sat}\\frac{R_1}{R_2}$$",
        "4. allo stesso modo con $v_o=-V_{sat}$ si trova $V_T^+=+V_{sat}\\dfrac{R_1}{R_2}$",
      ]),
      p("Non invertente = a sinistra l'uscita è BASSA, a destra è ALTA (sale quando $v_i$ supera $V_T^+$)."),
      occhio("Appunti del 23/11: quale trigger?", [
        "Nel quaderno c'è «Trigger di Schmitt» con $V_T^{\\pm}=\\pm V_{sat}\\dfrac{R_1}{R_2}$ e $V_H=V_T^+-V_T^-=V_{sat}\\dfrac{R_1}{R_2}+V_{sat}\\dfrac{R_1}{R_2}=2V_{sat}\\dfrac{R_1}{R_2}$.",
        "Sono le formule del <b>non invertente</b>. Nell'<b>invertente</b> al denominatore c'è $R_1+R_2$. Chiedi al prof quale schema ha disegnato in classe, così sai a quale si riferiscono.",
      ]),
    ] },
    { t: "p", testo: "<i>Fonti: libro p. 271, fig. 43; quaderno 23/11 pp. 1-2.</i>" },

    { t: "sez", testo: "17 · Trigger non invertente a soglie non simmetriche ed esempio 16" },
    { t: "due", sx: [
      p("Per spostare il valore medio delle soglie del non invertente basta mettere sul <b>$-$</b> una tensione $v_-=V_R$ (fig. 44A):"),
      p(svg("schmitt_noninv_vr", 36)),
      memo("Valore medio (6.46)", [
        "$$V_{TM}=V_R\\left(1+\\frac{R_1}{R_2}\\right)$$",
        "isteresi invariata: la 6.45",
        "soglie: $V_T^\\pm=V_{TM}\\pm\\dfrac{V_H}{2}$",
      ]),
      occhio("Solo con saturazione simmetrica", ["$V_{TM}\\pm\\frac{V_H}{2}$ vale se l'uscita satura a $+V_{sat}$ e $-V_{sat}$ uguali. Con $+V_{sat1}$ e $-V_{sat2}$ diverse usa le due formule separate: $V_T^+=V_{TM}+V_{sat2}\\frac{R_1}{R_2}$ e $V_T^-=V_{TM}-V_{sat1}\\frac{R_1}{R_2}$.", "Il centro qui è $V_R\\left(1+\\frac{R_1}{R_2}\\right)$, non $V_R$: nell'invertente invece è $V_R\\frac{R_2}{R_1+R_2}$."]),
      p("Le soglie traslano di $V_{TM}$. $V_R$ si ricava dall'alimentazione con un partitore, come nell'esempio 16."),
    ], dx: [
      passi("Esempio 16: interruttore crepuscolare", [
        "testo: accendere la luce quando la luce naturale scende sotto una certa intensità, che per il sensore di luminosità corrisponde a 3 V; immunità ai disturbi fino a 0,3 $V_{pp}$; $\\pm V_{sat}=\\pm V_{CC}=\\pm15$ V; resistenza d'uscita del sensore trascurabile",
        "1. trigger non invertente con $V_R$ da un partitore, per avere $V_{TM}=3$ V; isteresi $V_H=0{,}3$ V",
        "2. dalla 6.45: $\\dfrac{R_1}{R_2}=\\dfrac{V_H}{2V_{sat}}=0{,}01$ → $R_2=100$ kΩ, $R_1=1$ kΩ",
        "3. dalla 6.46: $V_R=V_{TM}\\dfrac{R_2}{R_1+R_2}=2{,}97\\approx3$ V",
        "4. partitore da $+V_{CC}$, a vuoto perché il $-$ non assorbe corrente: $V_R=V_{CC}\\dfrac{R_A}{R_A+R_B}=3$ V → $R_A=10$ kΩ, $R_B=40$ kΩ",
      ]),
      p(svg("car_es16", 40)),
      p("Nella caratteristica (fig. 45B) le soglie sono a $3\\pm0{,}15$ V; nel disegno qui sopra l'isteresi è ingrandita per leggerla."),
    ] },
    { t: "p", testo: "<i>Fonti: libro p. 272, fig. 44-45, esempio 16.</i>" },

    { t: "sez", testo: "18 · I limitatori (par. 3.2)" },
    { t: "due", sx: [
      p(svg("limitatore_1", 33)),
      p(svg("onde_limitatore_1", 28)),
      p("Il <b>limitatore a una soglia</b> (fig. 46A) è un invertente con, in parallelo a $R_2$, uno <b>Zener</b> e un diodo in serie (montati in versi opposti). La tensione ai capi di $R_2$, se l'operazionale non è saturo, è uguale a $v_o$:"),
      memo("Limitatore (6.47, 6.48)", [
        "se $v_o<V_Z+V_F$: diodi interdetti, è un invertente: $v_o=-v_i\\dfrac{R_2}{R_1}$",
        "se $v_o>V_Z+V_F$: i diodi conducono e l'uscita resta fissa a $V_o=V_Z+V_F$",
        "$V_F\\approx0{,}7$ V (diodo in diretta)",
      ]),
    ], dx: [
      p(svg("limitatore_2", 33)),
      p(svg("onde_limitatore_2", 28)),
      p("Il <b>limitatore a due soglie</b> (fig. 47) funziona allo stesso modo, ma con due Zener ($V_{Z1}$, $V_{Z2}$) taglia sia sopra ($V_{Z1}+V_F$) sia sotto ($-(V_{Z2}+V_F)$)."),
      p("Nei grafici del libro l'uscita è disegnata con guadagno $R_2/R_1$ unitario; invertendo i diodi cambia il segno delle soglie. Nei grafici qui sopra l'uscita (blu) è invertita rispetto all'ingresso, come fa davvero l'invertente."),
      occhio("Limiti", ["I diodi entrano in conduzione gradualmente vicino alla soglia, e i livelli dipendono dagli Zener e da $V_F$: questi limitatori non vanno bene per segnali di piccola ampiezza."]),
      facile(["È un soffitto: finché l'uscita è bassa nessuno se ne accorge, quando arriva al soffitto si ferma lì."]),
    ] },
    { t: "p", testo: "<i>Fonti: libro p. 273, fig. 46-47.</i>" },

    { t: "salto" },
    { t: "sez", testo: "19 · Tutte le formule in una tabella" },
    { t: "tab", intest: ["circuito", "formula", "n. libro"], larghezze: ["30%", "55%", "15%"], righe: [
      ["integratore", "$v_o=-\\frac{1}{RC}\\int v_i\\,dt$, $G(s)=-\\frac{1}{sRC}$", "6.25-6.26"],
      ["integratore, ingresso costante", "$v_o=-\\frac{V_it}{RC}$", "6.27"],
      ["integratore limitato", "$G=-\\frac{R_P}{R}\\frac{1}{1+j\\omega R_PC}$, $\\omega_t=\\frac{1}{R_PC}$", "6.29-6.30"],
      ["derivatore", "$v_o=-RC\\frac{dv_i}{dt}$, $G(s)=-sRC$", "6.31-6.32"],
      ["derivatore limitato", "$G=-\\frac{j\\omega RC}{1+j\\omega R_SC}$, $\\omega_t=\\frac{1}{R_SC}$", "6.35-6.36"],
      ["Schmitt invertente", "$V_T^\\pm=\\pm V_{sat}\\frac{R_1}{R_1+R_2}$, $V_H=2V_{sat}\\frac{R_1}{R_1+R_2}$", "6.37-6.39"],
      ["invertente con $V_R$", "$V_{TM}=V_R\\frac{R_2}{R_1+R_2}$", "6.41"],
      ["partitore per $V_R$", "$V_R=V_{CC}\\frac{R_1''}{R_1'+R_1''}$, $R_1=R_1'/\\!/R_1''$", "6.42-6.43"],
      ["Schmitt non invertente", "$V_T^\\pm=\\pm V_{sat}\\frac{R_1}{R_2}$, $V_H=2V_{sat}\\frac{R_1}{R_2}$", "6.44-6.45"],
      ["non invertente con $V_R$", "$V_{TM}=V_R\\left(1+\\frac{R_1}{R_2}\\right)$", "6.46"],
      ["limitatore", "$v_o=-v_i\\frac{R_2}{R_1}$ fino a $V_o=V_Z+V_F$", "6.47-6.48"],
    ] },

    { t: "sez", testo: "20 · Domande tipiche (rispondi a voce, poi controlla)" },
    { t: "p", testo: "1. Disegna l'integratore e scrivi la sua uscita. Perché il segno meno?<br>2. Che cosa esce da un integratore se entra una tensione continua? E un'onda quadra?<br>3. Perché l'integratore non limitato va in saturazione? Come si risolve?<br>4. Disegna i Bode dell'integratore limitato: dove sta il polo, che pendenza ha, come va la fase?<br>5. Sopra quale frequenza il limitato integra davvero?<br>6. Disegna il derivatore e scrivi la sua uscita. Che cosa esce se entra una triangolare?<br>7. Perché il derivatore non limitato è sensibile al rumore? A cosa serve $R_S$?<br>8. Bode del derivatore limitato: zero, polo, pendenze, fase.<br>9. Che differenza c'è tra un circuito lineare e uno non lineare con l'operazionale? Vale il cortocircuito virtuale nel comparatore?<br>10. Come funziona un comparatore a singola soglia? Come si ottiene $V_{REF}$?<br>11. Perché si usano comparatori integrati come l'LM339? A cosa serve il pull-up?<br>12. Come funziona il comparatore a finestra? Cos'è il WIRED-AND?<br>13. Quali sono i due difetti del comparatore a una soglia? Come li risolve il trigger di Schmitt?<br>14. Disegna il trigger invertente a soglie simmetriche, spiega il funzionamento e ricava soglie e isteresi.<br>15. Che cosa cambia nel non invertente? Ricava $V_T^-$ con la sovrapposizione.<br>16. Come si spostano le soglie? Che cosa succede all'isteresi?<br>17. Come dimensioni un trigger per un interruttore crepuscolare (esempio 16)?" },

    { t: "sez", testo: "21 · Correzioni al libro e agli appunti" },
    { t: "tab", intest: ["dove", "cosa c'è scritto", "giusto"], larghezze: ["22%", "39%", "39%"], righe: [
      ["libro p. 258, esempio 11", "$V_{op}=0{,}44$ mV", "$0{,}44$ V (lo conferma la fig. 27B)"],
      ["libro p. 261, usi del derivatore", "convertire onde rettangolari in triangolari", "triangolari in rettangolari (quello è l'integratore)"],
      ["libro p. 264, esempio 13", "$R_{pot}=11{,}5$ kΩ", "$11{,}4$ kΩ (arrotondamento, la scelta di 10 kΩ non cambia)"],
      ["libro p. 270, esempio 15", "$V_T^-=1{,}45$ V, $V_T^+=3{,}15$ V", "senza arrotondare $1{,}49$ e $3{,}24$ V"],
      ["quaderno 23/11", "«trigger di Schmitt» con $\\pm V_{sat}R_1/R_2$", "sono le soglie del non invertente; nell'invertente $R_1/(R_1+R_2)$"],
    ] },
    { t: "p", testo: "<i>Formule ed esempi controllati con sympy: 56 controlli su 56 (verifica.py). Le figure sono rifatte, non copiate dal libro.</i>" },
  ],
};
