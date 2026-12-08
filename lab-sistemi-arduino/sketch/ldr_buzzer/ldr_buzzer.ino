// Allarme crepuscolare: fotoresistore (LDR) + buzzer. Al buio il buzzer suona.
// LDR tra 5 V e A0, resistenza da 10 kOhm tra A0 e massa: più luce = valore letto più alto.
#define LDR A0
#define BUZZER 6
#define FREQUENZA 2000      // Hz
#define SOGLIA_BUIO 300     // valore ADC (0-1023) sotto il quale è buio
#define ISTERESI 30         // l'allarme si spegne solo sopra SOGLIA_BUIO + ISTERESI

bool allarme = false;

void setup() {
  Serial.begin(9600);
  pinMode(BUZZER, OUTPUT);
}

void loop() {
  int luce = analogRead(LDR);                    // 0-1023, cioè 0-5 V
  Serial.println(luce);
  if (!allarme && luce < SOGLIA_BUIO) {
    allarme = true;
  } else if (allarme && luce > SOGLIA_BUIO + ISTERESI) {
    allarme = false;
  }
  if (allarme) {
    tone(BUZZER, FREQUENZA);
  } else {
    noTone(BUZZER);
  }
  delay(100);
}
