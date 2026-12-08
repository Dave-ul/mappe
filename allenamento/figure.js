// Figure SVG della spiegazione di metodologia dell'allenamento, con le curve calcolate da funzioni.
// Rifanno i grafici della dispensa (pp. 2, 3, 4, 5) senza ritagliarli.

const W = 680;
const NERO = "#222";
const BLU = "#1f5fa8";
const ROSSO = "#c0392b";
const VERDE = "#2e8b57";
const GRIGIO = "#888";

function punti(f, t0, t1, n, x, y) {
  const pp = [];
  for (let i = 0; i <= n; i++) {
    const t = t0 + ((t1 - t0) * i) / n;
    pp.push(`${x(t).toFixed(1)},${y(f(t)).toFixed(1)}`);
  }
  return pp.join(" ");
}

const testo = (x, y, s, extra = "") =>
  `<text x="${x}" y="${y}" font-size="12" font-family="sans-serif" fill="${NERO}" ${extra}>${s}</text>`;
const linea = (x1, y1, x2, y2, extra = "") =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${NERO}" stroke-width="1" ${extra}/>`;
const svg = (h, corpo) =>
  `<div style="text-align:center;margin:6px 0"><svg width="${W}" height="${h}" viewBox="0 0 ${W} ${h}" xmlns="http://www.w3.org/2000/svg">` +
  `<defs><marker id="fr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="${NERO}"/></marker></defs>` +
  `${corpo}</svg></div>`;

// Una seduta: carico, dispendio, ristoro, supercompensazione, ritorno (dispensa pp. 2-3).
function supercompensazione() {
  const x = (t) => 34 + t * 62; // t da 0 a 10
  const y0 = 120;
  const y = (v) => y0 - v * 70;
  const f = (t) => {
    if (t <= 4) return -Math.sin((Math.PI * t) / 4);
    if (t <= 6) return 0.45 * Math.sin((Math.PI * (t - 4)) / 2);
    return 0.12 * Math.sin((Math.PI * (t - 6)) / 1.5) * Math.exp(-(t - 6) / 1.5);
  };
  const gobba = `${x(4)},${y0} ` + punti(f, 4, 6, 40, x, y) + ` ${x(6)},${y0}`;
  const divisori = [2, 4, 6].map((t) => linea(x(t), 22, x(t), 205, `stroke-dasharray="4 3" stroke="${GRIGIO}"`)).join("");
  return svg(275,
    linea(x(0), y0, x(10) + 10, y0, `marker-end="url(#fr)"`) + testo(x(10) + 2, y0 - 6, "t") +
    testo(8, y0 + 4, "L1") +
    `<rect x="${x(0)}" y="26" width="${x(2) - x(0)}" height="10" fill="#555"/>` +
    testo(x(0), 52, "CARICO: volume e") + testo(x(0), 66, "intensità degli esercizi") +
    divisori +
    `<polygon points="${gobba}" fill="#f6d365" stroke="none"/>` +
    `<polyline points="${punti(f, 0, 10, 300, x, y)}" fill="none" stroke="${BLU}" stroke-width="2.5"/>` +
    `<circle cx="${x(2)}" cy="${y(-1)}" r="3.5" fill="${ROSSO}"/>` + testo(x(2) - 8, y(-1) + 16, "EP (punto più basso)", `text-anchor="end"`) +
    testo(x(4) + 4, 40, "effetto") + testo(x(4) + 4, 54, "dell'allenamento") +
    testo(x(0) + 4, 222, "DISPENDIO (fatica)", `font-size="10"`) + testo(x(2) + 4, 222, "RISTORO (recupero)", `font-size="10"`) +
    testo(x(4) + 4, 222, "SUPERCOMPENSAZIONE", `font-size="10"`) + testo(x(6) + 4, 252, "RITORNO al livello iniziale", `font-size="10"`) +
    testo(x(4) + 4, 238, "= momento di riallenarsi", `font-style="italic" font-size="10"`) +
    testo(x(6) + 4, 266, "se lo stimolo non viene ripetuto", `font-style="italic" font-size="10"`));
}

// Tre allenamenti ripetuti al momento giusto: il livello sale a scalini (dispensa p. 3).
function scalini() {
  const x = (t) => 150 + t * 50; // t da 0 a 9
  const y = (v) => 200 - v * 45;
  const L = [0, 1, 2, 3];
  const liscio = (s) => s * s * (3 - 2 * s);
  const f = (t) => {
    const k = Math.min(Math.floor(t / 3), 2);
    const u = t - 3 * k;
    if (u < 1) return L[k] - 0.8 * Math.sin(Math.PI * u);
    if (u < 2) return L[k] + (L[k + 1] - L[k]) * liscio(u - 1);
    return L[k + 1];
  };
  const etichette = ["LIVELLO INIZIALE", "DOPO 1 ALLENAMENTO", "DOPO 2 ALLENAMENTI", "DOPO 3 ALLENAMENTI"];
  const livelli = L.map((v, i) =>
    linea(x(0), y(v), x(9), y(v), `stroke-dasharray="3 3" stroke="${GRIGIO}"`) + testo(4, y(v) + 4, etichette[i], `font-size="10"`)).join("");
  const stimoli = [0, 3, 6].map((t, i) =>
    linea(x(t), 245, x(t), 230, `marker-end="url(#fr)" stroke="${ROSSO}"`) + testo(x(t) - 6, 260, `${i + 1}°`, `fill="${ROSSO}"`)).join("");
  return svg(265,
    linea(x(0), 240, x(0), 20, `marker-end="url(#fr)"`) + testo(x(0) + 6, 26, "livello di preparazione") +
    linea(x(0), 240, x(9) + 10, 240, `marker-end="url(#fr)"`) + testo(x(9) - 60, 234, "tempo (giorni)") +
    livelli + stimoli +
    `<polyline points="${punti(f, 0, 9, 360, x, y)}" fill="none" stroke="${BLU}" stroke-width="2.5"/>` +
    testo(x(6.4), y(3) - 10, "LIVELLO FINALE → miglioramento"));
}

// Effetti della durata del recupero: troppo lungo, troppo breve, giusto (dispensa p. 4).
function recupero() {
  const ciclo = (u) => (u < 1 ? -Math.sin(Math.PI * u) : u < 2 ? 0.4 * Math.sin(Math.PI * (u - 1)) : 0);
  const pannelli = [
    { nome: "a) intervallo troppo lungo (ampio): nessun cambiamento", periodo: 4, m: 0, y0: 40 },
    { nome: "b) intervallo troppo breve (scarso): il rendimento diminuisce", periodo: 1, m: -0.22, y0: 30 },
    { nome: "c) intervallo ottimale: il rendimento cresce", periodo: 2, m: 0.2, y0: 82 },
  ];
  let corpo = "";
  pannelli.forEach((p, i) => {
    const top = 5 + i * 112;
    const y0 = top + p.y0;
    const x = (t) => 30 + t * 62; // t da 0 a 10
    const y = (v) => y0 - v * 20;
    const f = (t) => p.m * t + ciclo(t % p.periodo);
    corpo += testo(30, top + 12, p.nome, `font-weight="bold"`) +
      linea(x(0), y0, x(10), y0, `stroke="${GRIGIO}"`) +
      linea(x(0), y(0), x(10), y(p.m * 10), `stroke="${ROSSO}" stroke-dasharray="5 3" marker-end="url(#fr)"`) +
      `<polyline points="${punti(f, 0, 10, 400, x, y)}" fill="none" stroke="${BLU}" stroke-width="2"/>`;
  });
  return svg(340, corpo);
}

// Percentuale di energia fornita dai tre meccanismi in funzione della durata (dispensa p. 5).
function meccanismi() {
  const x = (s) => 70 + s * 5.4; // secondi da 0 a 100
  const y = (p) => 250 - p * 2.1;
  const atp = (s) => 95 * Math.max(0, 1 - s / 3);
  const cp = (s) => 90 * Math.sqrt(Math.max(0, 1 - ((s - 3) / 33) ** 2));
  const glic = (s) => 76 * Math.exp(-(((s - 48) / 26) ** 2));
  const aer = (s) => 3 + 77 / (1 + Math.exp(-(s - 62) / 10));
  const assi = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90].map((s) => linea(x(s), 250, x(s), 255) + testo(x(s) - 6, 270, s)).join("") +
    [50, 100].map((p) => linea(65, y(p), 70, y(p)) + testo(35, y(p) + 4, p)).join("");
  return svg(285,
    linea(70, 250, 70, 15, `marker-end="url(#fr)"`) + linea(70, 250, x(100), 250, `marker-end="url(#fr)"`) +
    testo(78, 22, "% di energia prodotta") + testo(x(100) - 20, 244, "[s]") + assi +
    `<polyline points="${punti(atp, 0, 3, 20, x, y)}" fill="none" stroke="${NERO}" stroke-width="2"/>` +
    `<polyline points="${punti(cp, 3, 36, 120, x, y)}" fill="none" stroke="${ROSSO}" stroke-width="2.5"/>` +
    `<polyline points="${punti(glic, 4, 100, 200, x, y)}" fill="none" stroke="${VERDE}" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round"/>` +
    `<polyline points="${punti(aer, 2, 100, 200, x, y)}" fill="none" stroke="${BLU}" stroke-width="2.5" stroke-dasharray="9 5"/>` +
    testo(x(1), y(100), "ATP", `font-size="11"`) +
    testo(x(13), y(70), "demolizione del CP", `fill="${ROSSO}"`) + testo(x(13), y(62), "(anaerobico alattacido)", `fill="${ROSSO}" font-size="10"`) +
    testo(x(62), y(48), "glicolisi anaerobica", `fill="${VERDE}"`) + testo(x(62), y(41), "(anaerobico lattacido)", `fill="${VERDE}" font-size="10"`) +
    testo(x(68), y(90), "via aerobica", `fill="${BLU}"`) +
    testo(x(60), 282, "durata del carico", `font-size="11"`));
}

module.exports = { supercompensazione, scalini, recupero, meccanismi };
