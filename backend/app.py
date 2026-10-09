
from datetime import datetime
from threading import Lock
import time

import serial
from flask import Flask, jsonify, request

app = Flask(__name__)

REQUEST_THRESHOLD = 15
PORT = "COM7"
BAUD_RATE = 115200
HARDWARE_TIMEOUT = 15

state_lock = Lock()
hardware_lock = Lock()

device_status = {
    "device": "ESP32-01",
    "request_rate": 0,
    "threshold": REQUEST_THRESHOLD,
    "status": "SAFE",
    "alert": "CLEARED",
    "relay": "INACTIVE",
    "isolation": "NONE",
    "mode": "IDLE",
}

events = []
next_event_id = 1


def record_event(message):
    global next_event_id

    with state_lock:
        events.insert(0, {
            "id": next_event_id,
            "message": message,
            "timestamp": datetime.now().astimezone().strftime(
                "%d %b %Y, %I:%M:%S %p"
            ),
        })
        next_event_id += 1
        del events[50:]


def update_status(**changes):
    with state_lock:
        device_status.update(changes)
        return device_status.copy()


@app.route("/")
def home():
    return jsonify({
        "message": "IoT Botnet Detection Backend is Running"
    })


@app.route("/api/status", methods=["GET"])
def get_status():
    with state_lock:
        return jsonify(device_status.copy())


@app.route("/api/events", methods=["GET"])
def get_events():
    with state_lock:
        return jsonify(events.copy())


@app.route("/api/simulate", methods=["POST"])
def simulate_traffic():
    data = request.get_json(silent=True) or {}
    scenario = data.get("scenario")

    if scenario not in ("normal", "attack"):
        return jsonify({
            "error": "Scenario must be 'normal' or 'attack'."
        }), 400

    request_rate = 10 if scenario == "normal" else 30
    detected_attack = request_rate > REQUEST_THRESHOLD

    result_status = update_status(
        device="ESP32-01",
        request_rate=request_rate,
        threshold=REQUEST_THRESHOLD,
        status="ATTACK" if detected_attack else "SAFE",
        alert="ACTIVE" if detected_attack else "CLEARED",
        relay="INACTIVE",
        isolation="NONE",
        mode="SIMULATION",
    )

    record_event(f"{scenario.title()} traffic simulation started")
    record_event(
        "Suspicious activity detected"
        if detected_attack
        else "Traffic analysed: system safe"
    )

    return jsonify({
        "message": "Simulation completed.",
        "scenario": scenario,
        "request_rate": request_rate,
        "result": "ATTACK" if detected_attack else "NORMAL",
        "status": result_status,
    })


@app.route("/api/hardware", methods=["POST"])
def control_hardware():
    data = request.get_json(silent=True) or {}
    scenario = data.get("scenario")

    if scenario not in ("normal", "attack"):
        return jsonify({
            "error": "Scenario must be 'normal' or 'attack'."
        }), 400

    # Prevent concurrent commands from using the same serial port.
    if not hardware_lock.acquire(blocking=False):
        return jsonify({
            "error": "A hardware command is already in progress."
        }), 409

    request_rate = 10 if scenario == "normal" else 30
    detected_attack = request_rate > REQUEST_THRESHOLD
    command = "ATTACK" if detected_attack else "NORMAL"

    update_status(
        device="ESP32-01",
        request_rate=request_rate,
        threshold=REQUEST_THRESHOLD,
        status="ATTACK" if detected_attack else "SAFE",
        alert="ACTIVE" if detected_attack else "CLEARED",
        relay="INACTIVE",
        isolation="NONE",
        mode="HARDWARE",
    )

    record_event(f"Hardware {scenario} command requested")

    try:
        with serial.Serial(PORT, BAUD_RATE, timeout=0.2) as esp32:
            # Opening the serial port may reset the ESP32.
            time.sleep(2)
            esp32.reset_input_buffer()

            esp32.write((command + "\n").encode("utf-8"))
            esp32.flush()

            record_event(f"Command sent to ESP32: {command}")

            deadline = time.monotonic() + HARDWARE_TIMEOUT
            messages = []
            isolated = False
            safe_confirmed = False

            while time.monotonic() < deadline:
                line = esp32.readline().decode(
                    "utf-8", errors="ignore"
                ).strip()

                if not line:
                    continue

                messages.append(line)
                record_event(f"ESP32: {line}")

                if "DEVICE ISOLATED" in line:
                    isolated = True

                if "STATUS: SAFE" in line:
                    safe_confirmed = True

            if detected_attack and isolated:
                final_status = update_status(
                    status="ISOLATED",
                    alert="CLEARED",
                    relay="ACTIVE",
                    isolation="AUTOMATIC",
                    mode="HARDWARE",
                )
                record_event("Physical device isolation confirmed")

                return jsonify({
                    "message": "ESP32 confirmed automatic isolation.",
                    "scenario": scenario,
                    "messages": messages,
                    "status": final_status,
                })

            if not detected_attack and safe_confirmed:
                final_status = update_status(
                    status="SAFE",
                    alert="CLEARED",
                    relay="INACTIVE",
                    isolation="NONE",
                    mode="HARDWARE",
                )
                record_event("ESP32 confirmed safe state")

                return jsonify({
                    "message": "ESP32 confirmed safe state.",
                    "scenario": scenario,
                    "messages": messages,
                    "status": final_status,
                })

            # Do not claim that a physical action succeeded without
            # receiving its expected confirmation.
            record_event("Hardware response not confirmed")

            return jsonify({
                "error": "Expected ESP32 confirmation was not received.",
                "messages": messages,
                "status": device_status.copy(),
            }), 504

    except (serial.SerialException, OSError) as error:
        record_event(f"Hardware connection failed: {error}")
        return jsonify({
            "error": (
                f"Could not communicate with the ESP32 on {PORT}. "
                "Check the USB connection and close Arduino Serial Monitor."
            )
        }), 503

    finally:
        hardware_lock.release()


if __name__ == "__main__":
    app.run(debug=True, use_reloader=False)