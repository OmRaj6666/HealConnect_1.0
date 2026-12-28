#include "secrets.h"

#include <ESP8266WiFi.h>
#include <BlynkSimpleEsp8266.h>
#include <Wire.h>

#include "MAX30105.h"
#include "spo2_algorithm.h"

#include <DHT.h>
#include <OneWire.h>
#include <DallasTemperature.h>


char ssid[] = WIFI_SSID;
char pass[] = WIFI_PASSWORD;


BlynkTimer timer;
MAX30105 particleSensor;


// MAX30102 Buffers
#define BUFFER_SIZE 100

uint32_t irBuffer[BUFFER_SIZE];
uint32_t redBuffer[BUFFER_SIZE];

int32_t spo2;
int8_t validSPO2;

int32_t heartRate;
int8_t validHeartRate;

float BPM = 0;
float SpO2 = 0;


// DHT22
#define DHTPIN D5
#define DHTTYPE DHT22

DHT dht(DHTPIN, DHTTYPE);

float roomTemp;
float humidity;


// DS18B20
#define ONE_WIRE_BUS D6

OneWire oneWire(ONE_WIRE_BUS);
DallasTemperature sensors(&oneWire);

float bodyTemp;


// Send data to Blynk
void sendToBlynk()
{

Blynk.virtualWrite(V0, BPM);
Blynk.virtualWrite(V1, SpO2);
Blynk.virtualWrite(V2, bodyTemp);
Blynk.virtualWrite(V3, roomTemp);
Blynk.virtualWrite(V4, humidity);

}


void setup()
{

Serial.begin(115200);

Wire.begin(D2, D1);


// Connect WiFi
WiFi.begin(ssid, pass);

Serial.print("Connecting WiFi");

while (WiFi.status() != WL_CONNECTED)
{
delay(500);
Serial.print(".");
}

Serial.println("\nConnected");


// Start Blynk
Blynk.begin(BLYNK_AUTH_TOKEN, ssid, pass);


// MAX30102 setup
if (!particleSensor.begin(Wire))
{
Serial.println("MAX30102 not found");
while (1);
}

particleSensor.setup();
particleSensor.setPulseAmplitudeRed(0x0A);
particleSensor.setPulseAmplitudeGreen(0);


// DHT22 start
dht.begin();


// DS18B20 start
sensors.begin();


// Blynk timer
timer.setInterval(2000L, sendToBlynk);

}


void loop()
{

Blynk.run();
timer.run();


// Read DHT22
roomTemp = dht.readTemperature();
humidity = dht.readHumidity();


// Read DS18B20
sensors.requestTemperatures();
bodyTemp = sensors.getTempCByIndex(0);


// Read MAX30102
for (byte i = 0; i < BUFFER_SIZE; i++)
{
while (particleSensor.available() == false)
particleSensor.check();

redBuffer[i] = particleSensor.getRed();
irBuffer[i] = particleSensor.getIR();

particleSensor.nextSample();
}


maxim_heart_rate_and_oxygen_saturation(
irBuffer,
BUFFER_SIZE,
redBuffer,
&spo2,
&validSPO2,
&heartRate,
&validHeartRate);


if (validHeartRate)
BPM = heartRate;

if (validSPO2)
SpO2 = spo2;


// Serial monitor output
Serial.print("BPM:");
Serial.print(BPM);

Serial.print(" SpO2:");
Serial.print(SpO2);

Serial.print(" BodyTemp:");
Serial.print(bodyTemp);

Serial.print(" RoomTemp:");
Serial.print(roomTemp);

Serial.print(" Humidity:");
Serial.println(humidity);


delay(2000);

}