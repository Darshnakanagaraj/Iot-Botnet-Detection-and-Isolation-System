
from datetime import datetime
from threading import Lock

from flask import Flask, jsonify, request

app = Flask(__name__)

REQUEST_THRESHOLD = 15
state_lock = Lock()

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


def record_event(message):
    events.insert(0, {
        "id": len(events) + 1,
        "message": message,
        "timestamp": datetime.now().astimezone().strftime(
            "%d %b %Y, %I:%M:%S %p"
        ),
    })
    del events[50:]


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

    if scenario == "normal":
        request_count = 10
        time_window = 1
    else:
        request_count = 30
        time_window = 1

    request_rate = request_count / time_window
    detected_attack = request_rate > REQUEST_THRESHOLD

    with state_lock:
        device_status.update({
            "device": "ESP32-01",
            "request_rate": request_rate,
            "threshold": REQUEST_THRESHOLD,
            "status": "ATTACK" if detected_attack else "SAFE",
            "alert": "ACTIVE" if detected_attack else "CLEARED",
            "relay": "INACTIVE",
            "isolation": "NONE",
            "mode": "SIMULATION",
        })

        record_event(
            f"{scenario.title()} traffic simulation started"
        )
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
        "status": device_status.copy(),
    })


if __name__ == "__main__":
    app.run(debug=True, use_reloader=False)