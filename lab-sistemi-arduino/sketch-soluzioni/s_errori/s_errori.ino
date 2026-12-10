#define TRIG 8
#define ECHO 9

void setup() {
  pinMode(TRIG, OUTPUT);            // 1: era INPUT
  pinMode(ECHO, INPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);            // 2: era delay(10), cioe' 10 ms
  digitalWrite(TRIG, LOW);
  long t = pulseIn(ECHO, HIGH);     // 3: era LOW
  float d = t * 0.017;              // 4: era 0.034, manca la divisione per 2
  Serial.println(d);
  delay(60);                        // 5: mancava la pausa tra due misure
}
