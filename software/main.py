
import serial
import time
import requests

# ========================================
# CONFIGURATION
# ========================================

PORT = "COM7"
BAUD_RATE = 115200

REQUEST_THRESHOLD = 15

BACKEND_URL = "http://127.0.0.1:5000/api/status"


# ========================================
# START SYSTEM
# ========================================

print("========================================")
print("     IOT BOTNET DETECTION SYSTEM")
print("========================================")
print()

print("Connecting to ESP32...")

try:
    esp32 = serial.Serial(PORT, BAUD_RATE, timeout=1)
    time.sleep(2)

    print("ESP32 connected successfully!")
    print()

except serial.SerialException as error:
    print("ESP32 connection failed:", error)
    exit()


# ========================================
# READ ESP32 STARTUP MESSAGES
# ========================================

while esp32.in_waiting:

    message = esp32.readline().decode(errors="ignore").strip()

    if message:
        print("ESP32:", message)


# ========================================
# TRAFFIC SIMULATION
# ========================================

print("Starting traffic simulation...")
print()

request_count = 30
time_window = 1

print(f"Requests detected : {request_count}")
print(f"Time window       : {time_window} second")

request_rate = request_count / time_window

print(f"Request rate      : {request_rate:.2f} requests/sec")


# ========================================
# BOTNET DETECTION
# ========================================

print()
print("----------------------------------------")
print("        BOTNET DETECTION ENGINE")
print("----------------------------------------")

print(f"Requests detected : {request_count}")
print(f"Time window       : {time_window} second")
print(f"Request rate      : {request_rate:.2f} requests/sec")
print(f"Threshold         : {REQUEST_THRESHOLD} requests/sec")


if request_rate > REQUEST_THRESHOLD:

    result = "ATTACK"

    print()
    print("!!! ATTACK DETECTED !!!")
    print("Suspicious network activity detected.")

else:

    result = "NORMAL"

    print()
    print("SYSTEM STATUS: SAFE")
    print("Normal network activity detected.")


print("----------------------------------------")
print()

print("Detection Result:", result)


# ========================================
# UPDATE BACKEND - INITIAL STATUS
# ========================================

backend_data = {

    "device": "ESP32-01",

    "request_rate": request_rate,

    "threshold": REQUEST_THRESHOLD,

    "status": "ATTACK" if result == "ATTACK" else "SAFE",

    "alert": "ACTIVE" if result == "ATTACK" else "CLEARED",

    "relay": "INACTIVE",

    "isolation": "NONE"
}


try:

    response = requests.post(
        BACKEND_URL,
        json=backend_data
    )

    print()
    print("Backend Response:")
    print(response.json())

except requests.exceptions.RequestException as error:

    print()
    print("Backend connection failed:", error)


# ========================================
# SEND RESULT TO ESP32
# ========================================

print()
print("Sending result to ESP32...")

esp32.write((result + "\n").encode())

print()
print("ESP32 Response:")


# ========================================
# WAIT FOR ESP32 RESPONSE
# ========================================

isolation_complete = False

start_time = time.time()

while time.time() - start_time < 15:

    if esp32.in_waiting:

        message = esp32.readline().decode(
            errors="ignore"
        ).strip()

        if message:

            print("ESP32:", message)

            # Detect isolation confirmation
            if "DEVICE ISOLATED" in message:

                isolation_complete = True

    time.sleep(0.1)


# ========================================
# UPDATE BACKEND AFTER ISOLATION
# ========================================

if result == "ATTACK" and isolation_complete:

    final_status = {

        "device": "ESP32-01",

        "request_rate": request_rate,

        "threshold": REQUEST_THRESHOLD,

        "status": "ISOLATED",

        "alert": "CLEARED",

        "relay": "ACTIVE",

        "isolation": "AUTOMATIC"
    }


    try:

        final_response = requests.post(
            BACKEND_URL,
            json=final_status
        )

        print()
        print("Backend Updated:")
        print(final_response.json())

    except requests.exceptions.RequestException as error:

        print()
        print("Final backend update failed:", error)


# ========================================
# FINAL RESULT
# ========================================

print()

if result == "ATTACK" and isolation_complete:

    print("========================================")
    print("       DEVICE ISOLATED SUCCESSFULLY")
    print("========================================")
    print()

    print("Alert indicators cleared.")
    print("Normal status LED is ON.")
    print("Relay remains active.")
    print("Device remains isolated.")


elif result == "NORMAL":

    print("========================================")
    print("             SYSTEM SAFE")
    print("========================================")


else:

    print("========================================")
    print("       ISOLATION STATUS UNKNOWN")
    print("========================================")


# ========================================
# END PROGRAM
# ========================================

print()
print("Press ENTER to end the Python program.")

input()

esp32.close()

print()
print("Python program ended.")

