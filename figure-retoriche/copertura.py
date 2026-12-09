"""Inventario delle fonti e controllo di copertura della spiegazione sulle figure retoriche.
Uso: python3 -I copertura.py <spiegazione.pdf>  → scrive inventario.tsv e stampa le righe coperte."""
import csv, pathlib, subprocess, sys

QUI = pathlib.Path(__file__).parent
# (fonte, tipo, contenuto, parola chiave cercata nel PDF)
VOCI = []
DISPENSA = ["rima", "assonanza", "consonanza", "allitterazione", "onomatopea", "primaria", "secondaria", "poliptoto",
            "figura etimologica", "paronomasia", "similitudine", "metafora", "allegoria", "personificazione", "sineddoche",
            "metonimia", "litote", "ironia", "perifrasi", "eufemismo", "iperbole", "antitesi", "ossimoro", "sinestesia",
            "ipallage", "preterizione", "anadiplosi", "anafora", "epifora", "iperbato", "anastrofe", "climax",
            "enjambement", "chiasmo", "parallelismo", "enumerazione", "asindeto", "polisindeto"]
VOCI += [("dispensa del prof 7 pp.", "definizione + esempio", d, d) for d in DISPENSA]
VOCI += [("dispensa del prof 7 pp.", "esempio", e, e) for e in [
    "serate tra chiacchiere e risate", "la capra campa", "fai il pieno", "Tre tigri contro tre tigri", "scrosciare dell'acqua",
    "ticchettava", "Signore e signori", "vivere la vita", "fischi per fiaschi", "azzurri come il mare", "perdo nel tuo sorriso",
    "rimboccarci le maniche", "quercia sedeva", "respiro della notte", "tante facce", "due birre", "Queen", "non è andata male",
    "davvero un genio", "primo re di Roma", "se n'è andato", "milione di volte", "vita o di morte", "falsa verità",
    "piacevole dolore", "luce fredda", "sguardo sospettoso", "non ti dico come tratta", "Per me si va", "Paradiso XIV",
    "verde cappello", "di conoscerti ebbi la", "arrabbiato, infuriato", "Sta' zitto", "fatal quïete", "il sole splende",
    "giubbotto", "pomeriggi assolati", "né punirti", "tre categorie", "fonetica", "semantica"]]
VOCI += [("mappa dell'utente 1 p.", "definizione breve", "rima: accento tonico (errore)", "accento tonico"),
         ("mappa dell'utente 1 p.", "definizione breve", "anadiplosi: enfatizzare ripetendo (errore)", "enfatizzare ripetendo")]
VOCI += [(f"libro p. {p}", "scheda Illuminare le figure", c, k) for p, c, k in [
    ("355", "onomatopea: pura e normalizzata, chiù, fru fru, bong, crash, tintinnio", "tintinnio"),
    ("379", "sinestesia: fredde luci (Montale), voci di tenebra azzurra, silenzio assordante", "tenebra azzurra"),
    ("454", "epifora: si spegne (Pioggia vv. 75-79)", "si spegne"),
    ("455", "iterazione/geminatio: Ascolta, ascolta; a poco a poco; facile facile; esercizio: altra iterazione", "facile facile"),
    ("80 vol. Leopardi", "apostrofe: Garzoncello scherzoso, cambio di destinatario", "Garzoncello"),
    ("100 vol. Leopardi", "antitesi: Posa / Palpitasti", "palpitasti"),
    ("105 vol. Leopardi", "perifrasi: dura nutrice; Colui che regge l'universo; esercizio Sterminator Vesevo", "Vesevo"),
    ("350", "rima inclusiva arte : carte", "carte"),
]]
VOCI += [("libro, domande", "domanda sulle figure", c, k) for c, k in [
    ("Ultimo canto di Saffo: Spettacol molle → sinestesia", "Spettacol molle"),
    ("L'infinito vv. 13-15: figura di significato (metafora)", "naufragar"),
    ("Dialogo Natura e Islandese: ora c'insidii ora ci minacci...", "insidii"),
]]
VOCI += [("appunti Saber 4/11 e 6/11 (in Spiegazione Decadentismo)", "analisi di Novembre", c, k) for c, k in [
    ("zeugma: sembra regge vuoto il cielo e cavo il terreno", "zeugma"), ("ipallage: un cader fragile", "cader fragile"),
    ("rima orti : morti", "orti"), ("allitterazione /s/: sibilo", "sibilo"), ("chiasmo v. 1", "Gemmea")]]
TESTI = ["L'infinito", "A Silvia", "Il sabato del villaggio", "Canto notturno", "A se stesso", "Novembre", "X agosto",
         "Il gelsomino notturno", "La mia sera", "La pioggia nel pineto"]
VOCI += [("testi studiati (ClasseViva 17/9-17/11)", "poesia per poesia", t, t) for t in TESTI]
VOCI += [("analisi già fatte", "figure in più nei testi", f, f) for f in [
    "analogia", "apostrofe", "reticenza", "fonosimbolismo", "iterazione", "epanalessi", "antonomasia", "accumulazione",
    "zeugma", "anticlimax", "rima interna", "interrogativa retorica"]]

def norm(s):
    return " ".join(s.replace("’", "'").replace("­", "").split()).lower()

testo = norm(subprocess.run(["pdftotext", sys.argv[1], "-"], capture_output=True, text=True, check=True).stdout)
mancanti = []
with open(QUI / "inventario.tsv", "w", newline="") as f:
    w = csv.writer(f, delimiter="\t")
    w.writerow(["fonte", "tipo", "contenuto", "parola_chiave", "stato"])
    for fonte, tipo, cont, chiave in VOCI:
        ok = norm(chiave) in testo
        w.writerow([fonte, tipo, cont, chiave, "fatto" if ok else "MANCA"])
        if not ok:
            mancanti.append(f"{fonte}: {chiave}")
print(f"{len(VOCI) - len(mancanti)}/{len(VOCI)} righe dell'inventario trovate nel PDF")
for m in mancanti:
    print("MANCA", m)
sys.exit(1 if mancanti else 0)
