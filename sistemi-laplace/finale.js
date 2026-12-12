// Domande tipiche e correzioni al libro (§23-24).
module.exports = [
  { t: "sez", testo: "23 · Domande tipiche" },
  { t: "tab", intest: ["domanda", "dove guardare"], larghezze: ["55%", "45%"], righe: [
    ["Cos'è la trasformata di Laplace e perché si usa?", "§1: operatore, due domini, esempio dei logaritmi"],
    ["Trasformate dei segnali tipici (gradino, rampa, impulso, seno)", "§2: tabella minima"],
    ["Enuncia un teorema (linearità, traslazione, ritardo, derivata, valore finale…)", "§3"],
    ["Ricava una trasformata nuova dai teoremi", "§4 ed es. 7-9 del §7"],
    ["Risolvi un'equazione differenziale con Laplace", "§5 (circuito RC), es. 10 del §7, Xcos al §8"],
    ["Antitrasforma con i fratti semplici (sistema, residui, misto)", "§9, §10, esercizi al §12, Scilab al §13"],
    ["Cos'è la funzione di trasferimento? Come si calcola?", "§14: impedenze $R$, $\\frac1{sC}$, $sL$"],
    ["Poli, zeri, forma poli-zeri e forma costanti di tempo", "§15"],
    ["Come si calcola la risposta di un sistema?", "§16: quattro passi"],
    ["Serbatoio, piscina, raffreddamento: cosa c'entrano con l'RC?", "§17 e es. 7-12 del §19"],
    ["Quanto vale $v_C$ dopo $3\\tau$ e $5\\tau$? Tempo di salita?", "§20"],
    ["Come si simula una f.d.t. (LabVIEW, Scilab, Xcos)?", "§21"],
    ["Differenze tra condensatore e induttore", "§22"],
  ] },

  { t: "sez", testo: "24 · Correzioni al libro" },
  { t: "p", testo: "Errori di stampa trovati rifacendo i conti; qui nella spiegazione ci sono già le versioni giuste.<br>• <b>p. 426, es. 2b</b>: l'ultimo termine del risultato è stampato $+\\frac{8}{(s+\\frac1\\tau)^3}$; il segno giusto è meno, perché viene da $-4t^2e^{-t/\\tau}$.<br>• <b>p. 436, es. 2</b>: il risultato è stampato «$2^{e-2t}$»: è $-2e^{-2t}$.<br>• <b>p. 439, scheda 1</b>: accanto a $B_1$ c'è «$s=0$» invece di $s=-2$ (il risultato 0,125 è giusto); la seconda equazione è scritta $A_2+A_3=0{,}375$, ma è $A_2-A_3=0{,}375$ (con $s=-1$ il segno di $A_3$ cambia).<br>• <b>p. 450, esempio 1</b>: scrive $I_R=\\frac{V_R}{R}=V_i\\,\\frac{s\\frac LR}{2s\\frac LR+1}$, ma quello è $V_R$: manca il fattore $\\frac1R$. Giusto: $G=\\frac{I_R}{V_i}=\\frac1R\\cdot\\frac{s\\frac LR}{2s\\frac LR+1}$ (una corrente diviso una tensione si misura in siemens).<br>• <b>p. 470, scheda 1</b>: scrive $1-0{,}0679$ per $5\\tau$; $e^{-5}=0{,}0067$, quindi $1-0{,}0067=0{,}993$.<br>• <b>p. 472, scheda 2</b>: nei dati $C=10$ mF, ma con $\\tau=2$ ms e $R_3+R_1\\parallel R_2=200$ Ω serve $C=10$ µF.<br>• <b>p. 474, scheda 2</b>: chiama «teorema del valore iniziale» anche quello del valore finale ($s\\to0$)." },
];
