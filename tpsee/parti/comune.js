// Aiuti comuni alle parti della spiegazione di TPSEE.
const img = (nome, alto) => `<img src="img/${nome}.svg" style="height:${alto}mm;max-width:100%;object-fit:contain;display:block;margin:2mm auto">`;
const img2 = (nome, alto) => `<img src="../tpsee2/img/${nome}.svg" style="height:${alto}mm;max-width:100%;object-fit:contain;display:block;margin:2mm auto">`;
const facile = (righe, titolo = "Detto semplice") => ({ t: "box", tipo: "facile", titolo, righe });
// codice Arduino in un riquadro grigio: l'HTML viene protetto, il $ non c'è negli sketch
const pre = (s) => `<pre style="font-size:8.5pt;line-height:1.25;background:#f6f6f6;border:1px solid #ddd;border-radius:2mm;padding:2mm;white-space:pre-wrap;margin:1mm 0">${s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</pre>`;
const fonti = (testo) => ({ t: "p", testo: `<span style="font-size:9pt;color:#555">Fonti: ${testo}</span>` });

module.exports = { img, img2, facile, pre, fonti };
