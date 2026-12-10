// Lampione automatico: LDR verso 5 V e 10 kOhm verso massa su A0, LED sul pin 10
#define LDR A0
#define LED 10
#define BUIO 300    // sotto: accende
#define LUCE 330    // sopra: spegne (isteresi)

bool acceso = false;

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int valore = analogRead(LDR);
  Serial.println(valore);
  if (!acceso && valore < BUIO) acceso = true;
  if (acceso && valore > LUCE) acceso = false;
  digitalWrite(LED, acceso ? HIGH : LOW);
  delay(100);
}
