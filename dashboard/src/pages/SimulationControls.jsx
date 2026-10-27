import { useState } from 'react';
import { api } from '../lib/api';
import './SimulationControls.css';

export default function SimulationControls({ onStatusUpdate, onEventsUpdate, connection }) {
  const [busy,       setBusy]       = useState(false);
  const [busyAction, setBusyAction] = useState('');
  const [simFeedback,  setSimFeedback]  = useState('');
  const [hwFeedback,   setHwFeedback]   = useState('');
  const [simVariant,   setSimVariant]   = useState('');   // 'ok' | 'warn' | ''
  const [hwVariant,    setHwVariant]    = useState('');

  async function refreshEvents() {
    try {
      const events = await api.getEvents();
      onEventsUpdate?.(events);
    } catch { /* silent */ }
  }

  async function simulateTraffic(scenario) {
    setBusy(true);
    setBusyAction(`sim-${scenario}`);
    setSimFeedback('');
    setSimVariant('');

    try {
      const result = await api.simulate(scenario);
      onStatusUpdate?.(result.status);
      await refreshEvents();
      setSimFeedback(
        scenario === 'attack'
          ? 'Attack simulation complete. No physical hardware was involved.'
          : 'Normal traffic simulation complete.'
      );
      setSimVariant('ok');
    } catch (err) {
      setSimFeedback(`Error: ${err.message}`);
      setSimVariant('warn');
    } finally {
      setBusy(false);
      setBusyAction('');
    }
  }

  async function testHardware(scenario) {
    if (scenario === 'attack') {
      const confirmed = window.confirm(
        'This will activate the physical alert indicators on the ESP32 and, after 10 seconds, activate the relay for automatic isolation.\n\nContinue only if this is your safe, low-voltage demonstration setup.'
      );
      if (!confirmed) return;
    }

    setBusy(true);
    setBusyAction(`hw-${scenario}`);
    setHwFeedback(
      scenario === 'attack'
        ? 'Command sent to ESP32. Waiting up to 15 seconds for hardware response…'
        : 'Sending NORMAL command to ESP32…'
    );
    setHwVariant('');

    try {
      const result = await api.hardware(scenario);
      onStatusUpdate?.(result.status);
      await refreshEvents();
      setHwFeedback(result.message);
      setHwVariant('ok');
    } catch (err) {
      setHwFeedback(`Hardware: ${err.message}`);
      setHwVariant('warn');
    } finally {
      setBusy(false);
      setBusyAction('');
    }
  }

  const offline = connection !== 'online';

  return (
    <div className="sim-grid">
      {/* Software simulation */}
      <div className="sim-section">
        <div className="sim-section-header">
          <div className="sim-section-badge software">Software</div>
          <h2 className="sim-section-title">Traffic Simulation</h2>
        </div>
        <p className="sim-section-desc">
          Runs the detection engine in software only. Does not send any command
          to the physical ESP32 or activate any hardware.
        </p>
        <div className="sim-actions">
          <button
            className="sim-btn sim-btn--secondary"
            disabled={busy || offline}
            onClick={() => simulateTraffic('normal')}
          >
            {busyAction === 'sim-normal' ? 'Running…' : 'Simulate Normal Traffic'}
          </button>
          <button
            className="sim-btn sim-btn--primary"
            disabled={busy || offline}
            onClick={() => simulateTraffic('attack')}
          >
            {busyAction === 'sim-attack' ? 'Running…' : 'Simulate Attack'}
          </button>
        </div>
        {simFeedback && (
          <p className={`sim-feedback sim-feedback--${simVariant}`} role="status" aria-live="polite">
            {simFeedback}
          </p>
        )}
      </div>

      {/* Physical hardware */}
      <div className="sim-section">
        <div className="sim-section-header">
          <div className="sim-section-badge hardware">Hardware</div>
          <h2 className="sim-section-title">Physical Hardware Test</h2>
        </div>
        <p className="sim-section-desc">
          Sends a command to the ESP32 over USB serial on <strong>COM7</strong>.
          Close Arduino Serial Monitor before running. The attack test activates
          the relay after a 10-second response window.
        </p>
        <div className="sim-actions">
          <button
            className="sim-btn sim-btn--secondary"
            disabled={busy || offline}
            onClick={() => testHardware('normal')}
          >
            {busyAction === 'hw-normal' ? 'Waiting for ESP32…' : 'Test Hardware — Normal'}
          </button>
          <button
            className="sim-btn sim-btn--primary"
            disabled={busy || offline}
            onClick={() => testHardware('attack')}
          >
            {busyAction === 'hw-attack' ? 'Waiting for ESP32…' : 'Test Hardware — Attack'}
          </button>
        </div>
        {hwFeedback && (
          <p className={`sim-feedback sim-feedback--${hwVariant}`} role="status" aria-live="polite">
            {hwFeedback}
          </p>
        )}
      </div>
    </div>
  );
}
