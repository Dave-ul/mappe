// Esercizi di Elettronica: op-amp lineari (spiegazione opamp) e integratore, derivatore, comparatori, Schmitt,
// limitatori (spiegazione integratore-schmitt). Risultati controllati da verifica.py; soluzioni in soluzioni.js.
// Dalla radice del repo: node genera_doc.js elettronica-esercizi/esercizi.js ~/Documenti/Scuola/Fonti/Elettronica/Spiegazioni/Esercizi_opamp_trigger.pdf
module.exports = {
  titolo: "Esercizi · Op-amp, integratore, derivatore, trigger",
  blocchi: [
    { t: "titolo", testo: "Esercizi di Elettronica: amplificatore operazionale, integratore, derivatore, comparatori e trigger di Schmitt",
      sotto: "Per le interrogazioni del 19/12 · Usa le due mappe (op-amp e integratore/trigger) · Soluzioni in Soluzioni_opamp_trigger.pdf" },
    { t: "p", testo: "Disegna sempre lo schema, scrivi la formula prima di mettere i numeri e controlla che l'uscita non superi $\\pm V_{sat}$." },

    { t: "sez", testo: "A · Domande (rispondi a voce, poi scrivi)" },
    { t: "es", col: 1, righe: [
      ["A1", "Che cos'è il cortocircuito virtuale? Quando vale e quando no?"],
      ["A2", "Perché l'integratore non limitato satura anche con ingresso nullo? Come si rimedia?"],
      ["A3", "Perché il derivatore non limitato è sensibile al rumore? Come si limita?"],
      ["A4", "Che differenza c'è tra un comparatore a una soglia e un trigger di Schmitt? Che problemi risolve l'isteresi?"],
      ["A5", "Che cosa sono slew rate, CMRR e prodotto guadagno-banda?"],
      ["A6", "Perché il comparatore LM339 ha bisogno di una resistenza di pull-up? Che cosa vuol dire WIRED-AND?"],
    ] },

    { t: "sez", testo: "B · Op-amp lineari" },
    { t: "es", col: 1, righe: [
      ["1", "Non invertente con $R_1=10$ kΩ (verso massa) e $R_f=47$ kΩ, $V_{sat}=\\pm13$ V. a) Guadagno. b) Uscita con $v_i=0{,}5$ V. c) E con $v_i=3$ V? d) Fino a che $v_i$ resta lineare?"],
      ["2", "Invertente con $R_i=4{,}7$ kΩ e $R_f=47$ kΩ; $v_i=0{,}8\\sin\\omega t$. Guadagno, uscita, sfasamento e resistenza d'ingresso."],
      ["3", "Sommatore invertente: $R_1=R_2=10$ kΩ, $R_3=20$ kΩ, $R_f=20$ kΩ; $v_1=1$ V, $v_2=-0{,}5$ V, $v_3=2$ V. Calcola $v_o$."],
      ["4", "Differenziale a uno stadio con $R_1=R_3=10$ kΩ e $R_2=R_4=100$ kΩ; $v_1=2{,}00$ V sul −, $v_2=2{,}10$ V sul +. a) $v_o$. b) Con CMRR = 80 dB quanto vale il guadagno di modo comune?"],
      ["5", "Op-amp con slew rate 0,5 V/µs. a) Massima frequenza di una sinusoide di 10 V di picco senza distorsione. b) Massima ampiezza a 20 kHz."],
      ["6", "Op-amp con GBP = 1 MHz: banda con guadagno 20 e con guadagno 100."],
    ] },

    { t: "sez", testo: "C · Integratore e derivatore" },
    { t: "es", col: 1, righe: [
      ["7", "Integratore non limitato con $R=10$ kΩ e $C=100$ nF, C scarico, ingresso continuo di 1 V da $t=0$, $V_{sat}=\\pm12$ V. a) Pendenza dell'uscita. b) $v_o$ dopo 5 ms. c) Dopo quanto satura?"],
      ["8", "Integratore limitato: $R=10$ kΩ, $R_P=100$ kΩ, $C=10$ nF. a) Guadagno in continua (anche in dB). b) Frequenza di taglio. c) Da che frequenza integra davvero? d) Disegna il Bode del modulo."],
      ["9", "Derivatore con $R=10$ kΩ, $C=10$ nF; ingresso triangolare di 4 Vpp a 1 kHz. a) Pendenza dell'ingresso. b) Forma e ampiezza dell'uscita. c) Lo si limita con $R_S=1$ kΩ: frequenza di taglio, guadagno ad alta frequenza, e il segnale a 1 kHz viene ancora derivato?"],
    ] },

    { t: "sez", testo: "D · Comparatori, trigger di Schmitt, limitatori" },
    { t: "es", col: 1, righe: [
      ["10", "Comparatore con $v_i$ sul + e $V_{REF}$ sul − ricavata da 12 V con 30 kΩ verso +12 V e 10 kΩ verso massa; $V_{sat}=\\pm12$ V. a) $V_{REF}$. b) Uscita con $v_i=2$ V e $v_i=5$ V. c) Disegna la caratteristica."],
      ["11", "Schmitt invertente a soglie simmetriche: $V_{sat}=\\pm12$ V, $R_1=10$ kΩ, $R_2=47$ kΩ. Soglie, isteresi e caratteristica."],
      ["12", "Schmitt non invertente a soglie simmetriche: $V_{sat}=\\pm13$ V, $R_1=10$ kΩ, $R_2=100$ kΩ. a) Soglie e isteresi. b) Progetto: con $V_{sat}=\\pm12$ V e $R_2=100$ kΩ, quanto deve valere $R_1$ per $V_H=1$ V? Scegli un valore commerciale."],
      ["13", "Schmitt invertente con $V_R=2$ V: $V_{sat}=\\pm12$ V, $R_1=2{,}2$ kΩ, $R_2=22$ kΩ. Calcola $V_{TM}$, $V_H$, $V_{T+}$, $V_{T-}$."],
      ["14", "Schmitt non invertente con $V_R=3$ V sul −: $V_{sat}=\\pm15$ V, $R_1=1$ kΩ, $R_2=100$ kΩ. Calcola $V_{TM}$, $V_H$ e le due soglie. Basta per disturbi di 0,2 Vpp?"],
      ["15", "Limitatore a una soglia: invertente con $R_1=10$ kΩ, $R_2=100$ kΩ, Zener 4,7 V e diodo ($V_F=0{,}7$ V) in parallelo a $R_2$, che limitano l'uscita positiva. a) Livello di limitazione. b) Uscita con $v_i=0{,}3$ V, $-0{,}3$ V, $-1$ V. c) Da che $v_i$ comincia a limitare?"],
      ["16", "Comparatore a finestra con LM339, pull-up a 5 V, $V_{TL}=2$ V, $V_{TH}=4$ V. a) Uscita con $v_i=1$, 3, 5 V. b) La soglia di 4 V si fa con un partitore da 12 V con 10 kΩ verso massa: quanto vale l'altra resistenza?"],
    ] },
  ],
};
