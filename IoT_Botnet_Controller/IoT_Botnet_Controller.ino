#include <Wire.h>
#include <LiquidCrystal_AIP31068_I2C.h>

#define LED_SAFE    13
#define LED_ATTACK  14
#define BUZZER      25
#define RELAY       26

#define RESPONSE_TIME 10000

LiquidCrystal_AIP31068_I2C lcd(0x3E, 16, 2);

void showLCD(const char* line1, const char* line2) {
  lcd.clear();

  lcd.setCursor(0, 0);
  lcd.print(line1);

  lcd.setCursor(0, 1);
  lcd.print(line2);
}

void setup() {
  Serial.begin(115200);

  Wire.begin(21, 22);
  lcd.begin(16, 2);

  pinMode(LED_SAFE, OUTPUT);
  pinMode(LED_ATTACK, OUTPUT);
  pinMode(BUZZER, OUTPUT);
  pinMode(RELAY, OUTPUT);

  // Initial safe state
  digitalWrite(LED_SAFE, HIGH);
  digitalWrite(LED_ATTACK, LOW);
  digitalWrite(BUZZER, LOW);
  digitalWrite(RELAY, HIGH);

  showLCD("IoT SECURITY", "SYSTEM SAFE");

  Serial.println("ESP32 IoT Security Controller Ready");
  Serial.println("Waiting for detection result...");
}

void loop() {

  if (Serial.available()) {

    String command = Serial.readStringUntil('\n');
    command.trim();
    command.toUpperCase();

    // ---------------- NORMAL ----------------
    if (command == "NORMAL") {

      digitalWrite(LED_SAFE, HIGH);
      digitalWrite(LED_ATTACK, LOW);
      digitalWrite(BUZZER, LOW);
      digitalWrite(RELAY, HIGH);

      showLCD("IoT SECURITY", "SYSTEM SAFE");

      Serial.println("STATUS: SAFE");
    }

    // ---------------- ATTACK ----------------
    else if (command == "ATTACK") {

      digitalWrite(LED_SAFE, LOW);
      digitalWrite(LED_ATTACK, HIGH);
      digitalWrite(BUZZER, HIGH);

      showLCD("WARNING!", "ATTACK DETECTED");

      Serial.println("ATTACK DETECTED");
      Serial.println("ALERT ACTIVATED");
      Serial.println("USER RESPONSE WINDOW: 10 SECONDS");

      unsigned long startTime = millis();

      while (millis() - startTime < RESPONSE_TIME) {
        delay(100);
      }

      // ---------------- AUTOMATIC ISOLATION ----------------

      Serial.println("NO RESPONSE RECEIVED");
      Serial.println("AUTOMATIC ISOLATION ACTIVATED");

      digitalWrite(RELAY, LOW);

      Serial.println("DEVICE ISOLATED");

      digitalWrite(LED_ATTACK, LOW);
      digitalWrite(BUZZER, LOW);
      digitalWrite(LED_SAFE, HIGH);

      showLCD("DEVICE ISOLATED", "AUTO PROTECTION");

      Serial.println("ALERT CLEARED");
      Serial.println("DEVICE REMAINS ISOLATED");
    }
  }
}