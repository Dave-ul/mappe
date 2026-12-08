// Sensore di parcheggio: HC-SR04 + buzzer passivo. Più l'ostacolo è vicino, più i bip sono fitti.
#define TRIGGER 8
#define ECHO 9
#define BUZZER 6
#define FREQUENZA 1000          // Hz del bip
#define DISTANZA_ALLARME 100    // cm: sotto questa distanza il buzzer comincia a suonare
#define DISTANZA_CONTINUO 10    // cm: sotto questa il suono è continuo
#define TIMEOUT_ECO 30000       // us: oltre circa 5 m pulseIn rinuncia e restituisce 0

float Misura(int trg, int echo)
{
  digitalWrite(trg, LOW);
  delayMicroseconds(2);
  digitalWrite(trg, HIGH);
  delayMicroseconds(10);
  digitalWrite(trg, LOW);
  unsigned long durata = pulseIn(echo, HIGH, TIMEOUT_ECO);
  return 0.017 * durata;        // 0 = nessuna eco
}

void setup() {
  Serial.begin(9600);
  pinMode(TRIGGER, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(BUZZER, OUTPUT);
}

void loop() {
  float d = Misura(TRIGGER, ECHO);
  Serial.println(d);
  if (d > 0 && d < DISTANZA_CONTINUO) {
    tone(BUZZER, FREQUENZA);                     // molto vicino: suono continuo
    delay(60);
  } else if (d > 0 && d < DISTANZA_ALLARME) {
    int pausa = map((int)d, DISTANZA_CONTINUO, DISTANZA_ALLARME, 50, 500);
    tone(BUZZER, FREQUENZA, 50);                 // bip da 50 ms
    delay(50 + pausa);                           // pausa proporzionale alla distanza
  } else {
    noTone(BUZZER);                              // lontano o nessuna eco: silenzio
    delay(60);
  }
}
