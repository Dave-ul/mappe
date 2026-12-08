// Display a 7 segmenti a catodo comune: a ogni pressione del pulsante il numero sale (0-9, poi torna a 0).
// Il LED lampeggia per confermare ogni pressione.
#define PULSANTE 9
#define LED 10
#define ANTIRIMBALZO 50     // ms per far finire i rimbalzi del pulsante
#define LAMPO 100           // ms di accensione del LED

const byte PIN_SEGMENTI[7] = {2, 3, 4, 5, 6, 7, 8};   // segmenti a, b, c, d, e, f, g
const byte CIFRE[10] = {    // bit 0 = a ... bit 6 = g; 1 = segmento acceso
  0b0111111,  // 0
  0b0000110,  // 1
  0b1011011,  // 2
  0b1001111,  // 3
  0b1100110,  // 4
  0b1101101,  // 5
  0b1111101,  // 6
  0b0000111,  // 7
  0b1111111,  // 8
  0b1101111   // 9
};
int numero = 0;
int statoPrecedente = HIGH;

void mostra(int cifra) {
  for (int s = 0; s < 7; s++) {
    digitalWrite(PIN_SEGMENTI[s], bitRead(CIFRE[cifra], s));   // anodo comune: !bitRead(...)
  }
}

void setup() {
  for (int s = 0; s < 7; s++) {
    pinMode(PIN_SEGMENTI[s], OUTPUT);
  }
  pinMode(PULSANTE, INPUT_PULLUP);   // pulsante verso massa: premuto = LOW
  pinMode(LED, OUTPUT);
  mostra(numero);
}

void loop() {
  int stato = digitalRead(PULSANTE);
  if (stato == LOW && statoPrecedente == HIGH) {   // fronte: il pulsante è appena stato premuto
    delay(ANTIRIMBALZO);
    if (digitalRead(PULSANTE) == LOW) {
      numero = (numero + 1) % 10;
      mostra(numero);
      digitalWrite(LED, HIGH);
      delay(LAMPO);
      digitalWrite(LED, LOW);
    }
  }
  statoPrecedente = stato;
}
