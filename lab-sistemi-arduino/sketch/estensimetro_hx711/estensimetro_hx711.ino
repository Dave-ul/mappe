// Cella di carico (4 estensimetri a ponte) + modulo HX711, letto senza librerie
#define DT 3            // dati dell'HX711
#define SCK 2           // clock dell'HX711
#define FATTORE 420.0   // conteggi per grammo: si trova con un peso noto

long tara = 0;

long leggiHX711() {
  while (digitalRead(DT) == HIGH) {}      // aspetta che il dato sia pronto
  long valore = 0;
  for (int i = 0; i < 24; i++) {          // 24 bit, dal piu' significativo
    digitalWrite(SCK, HIGH);
    delayMicroseconds(1);
    valore = (valore << 1) | digitalRead(DT);
    digitalWrite(SCK, LOW);
    delayMicroseconds(1);
  }
  digitalWrite(SCK, HIGH);                // 25esimo impulso: canale A, guadagno 128
  delayMicroseconds(1);
  digitalWrite(SCK, LOW);
  if (valore & 0x800000) valore |= 0xFF000000;  // numero negativo (complemento a 2)
  return valore;
}

long media(int n) {
  long somma = 0;
  for (int i = 0; i < n; i++) somma += leggiHX711();
  return somma / n;
}

void setup() {
  pinMode(DT, INPUT);
  pinMode(SCK, OUTPUT);
  digitalWrite(SCK, LOW);
  Serial.begin(9600);
  tara = media(10);                       // a vuoto: questo valore vale 0 g
}

void loop() {
  float grammi = (media(5) - tara) / FATTORE;
  Serial.print("Peso: ");
  Serial.print(grammi, 1);
  Serial.println(" g");
  delay(500);
}
