// Aiuti comuni ai pezzi della spiegazione di Laplace e f.d.t. (le immagini sono in sistemi-laplace/img/).
const img = (nome, alto) => `<img src="img/${nome}.svg" style="height:${alto}mm;max-width:100%;object-fit:contain;display:block;margin:2mm auto">`;
const facile = (righe, titolo = "Detto semplice") => ({ t: "box", tipo: "facile", titolo, righe });
const occhio = (righe, titolo = "Occhio") => ({ t: "box", tipo: "occhio", titolo, righe });
const memo = (righe, titolo) => ({ t: "box", tipo: "memo", titolo, righe });
const passi = (titolo, righe) => ({ t: "box", tipo: "passi", titolo, righe });
module.exports = { img, facile, occhio, memo, passi };
