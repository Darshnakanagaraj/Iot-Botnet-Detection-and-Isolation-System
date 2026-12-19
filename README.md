# IoT Botnet Detection and Isolation System

An end-to-end IoT security project for detecting botnet activity and isolating compromised nodes, combining an ESP32 controller, a Python backend, and a React monitoring dashboard.

## Live Demo
- Dashboard: https://iot-botnet-detection-and-isolation.vercel.app/

## Architecture
- **Controller (`IoT_Botnet_Controller` / C++):** ESP32-side device logic and isolation handling.
- **Backend (`backend` / Python):** Detection pipeline, APIs, and telemetry processing.
- **Dashboard (`dashboard` / React, JavaScript, CSS):** Web UI for monitoring alerts and node status.
- **Utilities (`software`):** Supporting scripts and tooling.

## Repository Structure
- `IoT_Botnet_Controller/` — ESP32 controller code
- `backend/` — Python backend service
- `dashboard/` — React web dashboard
- `software/` — Supporting scripts
- `.vscode/` — Editor configuration

## Setup & Usage
1. Clone the repository:
   ```bash
   git clone [https://github.com/Darshnakanagaraj/Iot-Botnet-Detection-and-Isolation-System.git](https://github.com/Darshnakanagaraj/Iot-Botnet-Detection-and-Isolation-System.git)
   cd Iot-Botnet-Detection-and-Isolation-System
