// Display ad ANODO comune (segmenti a..g sui pin 2..8), pulsante con pull-down esterno sul pin 9:
// a ogni pressione il numero SCENDE di 1 (dopo lo 0 torna a 9)
const byte PIN_SEGMENTI[7] = {2, 3, 4, 5, 6, 7, 8};
const byte CIFRE[10] = {
  0b0111111, 0b0000110, 0b1011011, 0b1001111, 0b1100110,
  0b1101101, 0b1111101, 0b0000111, 0b1111111, 0b1101111
};
#define PULSANTE 9

int numero = 9;
int statoPrima = LOW;

void mostra(int cifra) {
  for (int s = 0; s < 7; s++) {
    digitalWrite(PIN_SEGMENTI[s], !bitRead(CIFRE[cifra], s));  // anodo comune: acceso = LOW
  }
}

void setup() {
  for (int s = 0; s < 7; s++) pinMode(PIN_SEGMENTI[s], OUTPUT);
  pinMode(PULSANTE, INPUT);          // pull-down esterno: premuto = HIGH
  mostra(numero);
}

void loop() {
  int stato = digitalRead(PULSANTE);
  if (stato == HIGH && statoPrima == LOW) {   // fronte di salita
    delay(50);                                // antirimbalzo
    if (digitalRead(PULSANTE) == HIGH) {
      numero = (numero + 9) % 10;
      mostra(numero);
    }
  }
  statoPrima = stato;
}
