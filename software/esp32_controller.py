import serial
import time

PORT = "COM7"
BAUD_RATE = 115200

print("Connecting to ESP32...")

esp32 = serial.Serial(PORT, BAUD_RATE, timeout=1)

time.sleep(2)

print("ESP32 connected successfully!")
print()

# Read ESP32 startup messages
while esp32.in_waiting:
    message = esp32.readline().decode(errors="ignore").strip()
    if message:
        print("ESP32:", message)

command = input("Enter command (NORMAL/ATTACK): ").strip().upper()

if command in ["NORMAL", "ATTACK"]:

    esp32.write((command + "\n").encode())

    print()
    print(f"Sent to ESP32: {command}")
    print()
    print("ESP32 Response:")

    # Give ESP32 time to process the command
    time.sleep(2)

    # Read ESP32 responses
    while esp32.in_waiting:
        message = esp32.readline().decode(errors="ignore").strip()
        if message:
            print("ESP32:", message)

else:
    print("Invalid command.")

esp32.close()

print()
print("Connection closed.")