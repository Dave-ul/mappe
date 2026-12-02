#!/usr/bin/env bash
# OCR permanente di un libro catturato a doppie: ogni doppia_NNNN.png diventa due file pPAGINA.txt in <libro>/OCR/pagine.
# Uso: strumenti/ocr_libro.sh "<cartella libro>" <prima doppia> <ultima doppia> <pagina sinistra della doppia 1>
# Esempio (Una grande esperienza di sé, Screenshot/ rinumerata 0001-0258): pagina sinistra = 2N-14 -> base -12
# Salta le pagine già fatte, così si può rilanciare.
set -euo pipefail
LIBRO="$1"; DA="$2"; A="$3"; BASE="$4"
OUT="$LIBRO/OCR/pagine"; TMP=$(mktemp -d); mkdir -p "$OUT"
trap 'rm -rf "$TMP"' EXIT
for n in $(seq "$DA" "$A"); do
  f=$(printf "%s/Screenshot/doppia_%04d.png" "$LIBRO" "$n")
  [ -f "$f" ] || { echo "manca $f" >&2; continue; }
  L=$((BASE + 2*(n-1))); R=$((L+1))
  [ -f "$OUT/p$L.txt" ] && [ -f "$OUT/p$R.txt" ] && continue
  magick "$f" -crop 50%x100% +repage -resize 300% -colorspace Gray "$TMP/h_%d.png"
  tesseract "$TMP/h_0.png" "$OUT/p$L" -l ita --psm 3 >/dev/null 2>&1
  tesseract "$TMP/h_1.png" "$OUT/p$R" -l ita --psm 3 >/dev/null 2>&1
done
echo "OCR in $OUT: $(ls "$OUT" | wc -l) pagine"
