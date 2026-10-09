
import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import DeviceCard from './components/DeviceCard';
import WhatHappened from './components/WhatHappened';
import WhatWeDid from './components/WhatWeDid';
import ActivityPanel from './components/ActivityPanel';
import TechnicalDetails from './components/TechnicalDetails';
import './App.css';

const DEFAULT_DATA = {
  alert: 'CLEARED',
  device: 'ESP32-01',
  isolation: 'NONE',
  relay: 'INACTIVE',
  request_rate: 0,
  status: 'SAFE',
  threshold: 15,
  mode: 'IDLE',
};

export default function App() {
  const [data, setData] = useState(DEFAULT_DATA);
  const [connection, setConnection] = useState('connecting');
  const [busy, setBusy] = useState(false);
  const [busyAction, setBusyAction] = useState('');
  const [feedback, setFeedback] = useState('');
  const [events, setEvents] = useState([]);

  const refreshStatus = useCallback(async () => {
    try {
      const response = await fetch('/api/status');
      if (!response.ok) throw new Error('Status request failed');

      const result = await response.json();
      setData((previous) => ({ ...previous, ...result }));
      setConnection('online');
    } catch {
      setConnection('offline');
    }
  }, []);

  const refreshEvents = useCallback(async () => {
    try {
      const response = await fetch('/api/events');
      if (response.ok) setEvents(await response.json());
    } catch {
      // Retry during the next refresh.
    }
  }, []);

  useEffect(() => {
    refreshStatus();
    refreshEvents();

    const interval = setInterval(() => {
      refreshStatus();
      refreshEvents();
    }, 2000);

    return () => clearInterval(interval);
  }, [refreshStatus, refreshEvents]);

  async function simulateTraffic(scenario) {
    setBusy(true);
    setBusyAction('simulation');
    setFeedback('');

    try {
      const response = await fetch('/api/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenario }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Simulation failed');
      }

      setData((previous) => ({ ...previous, ...result.status }));
      await refreshEvents();

      setFeedback(
        scenario === 'attack'
          ? 'Software simulation: attack detected. No physical isolation was performed.'
          : 'Software simulation: normal traffic detected.'
      );
    } catch (error) {
      setFeedback(`Error: ${error.message}`);
    } finally {
      setBusy(false);
      setBusyAction('');
    }
  }

  async function testHardware(scenario) {
    if (scenario === 'attack') {
      const confirmed = window.confirm(
        'This test will activate the physical alert indicators and, after 10 seconds, activate the relay for automatic isolation. Continue only if this is your safe, low-voltage demonstration setup.'
      );

      if (!confirmed) return;
    }

    setBusy(true);
    setBusyAction(scenario);
    setFeedback(
      scenario === 'attack'
        ? 'Sending attack command to ESP32. Waiting for the hardware response...'
        : 'Sending normal command to ESP32...'
    );

    try {
      const response = await fetch('/api/hardware', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenario }),
      });

      const result = await response.json();

      if (result.status) {
        setData((previous) => ({ ...previous, ...result.status }));
      }

      await refreshEvents();

      if (!response.ok) {
        throw new Error(
          result.error || 'Hardware command was not confirmed.'
        );
      }

      setFeedback(result.message);
      await refreshStatus();
    } catch (error) {
      setFeedback(`Hardware test: ${error.message}`);
      await refreshStatus();
      await refreshEvents();
    } finally {
      setBusy(false);
      setBusyAction('');
    }
  }

  return (
    <div className="app">
      <Header systemOnline={connection === 'online'} />

      <main className="main">
        {connection !== 'online' && (
          <p role="status">
            {connection === 'connecting'
              ? 'Connecting to backend...'
              : 'Backend unavailable. Start Flask to continue.'}
          </p>
        )}

        <section className="section-card">
          <h2 className="section-heading">Traffic simulation</h2>
          <p className="section-narrative">
            Software-only testing of normal and suspicious request rates.
            These buttons do not send commands to the physical ESP32.
          </p>

          <div className="simulation-actions">
            <button
              type="button"
              disabled={busy || connection !== 'online'}
              onClick={() => simulateTraffic('normal')}
            >
              Simulate Normal Traffic
            </button>

            <button
              type="button"
              disabled={busy || connection !== 'online'}
              onClick={() => simulateTraffic('attack')}
            >
              Simulate Attack
            </button>
          </div>
        </section>

        <section className="section-card">
          <h2 className="section-heading">Physical hardware test</h2>
          <p className="section-narrative">
            Send commands to the ESP32 over USB serial. The hardware test
            requires the ESP32 to be connected on COM7 and the Arduino
            Serial Monitor to be closed.
          </p>

          <p className="section-narrative">
            Warning: the attack test activates the alert indicators and
            automatically activates the relay after a 10-second wait.
          </p>

          <div className="simulation-actions">
            <button
              type="button"
              disabled={busy || connection !== 'online'}
              onClick={() => testHardware('normal')}
            >
              {busyAction === 'normal'
                ? 'Testing hardware...'
                : 'Test Hardware — Normal'}
            </button>

            <button
              type="button"
              disabled={busy || connection !== 'online'}
              onClick={() => testHardware('attack')}
            >
              {busyAction === 'attack'
                ? 'Waiting for ESP32...'
                : 'Test Hardware — Attack'}
            </button>
          </div>

          {feedback && (
            <p role="status" aria-live="polite">
              {feedback}
            </p>
          )}
        </section>

        <DeviceCard device={data.device} status={data.status} />

        <div className="two-col">
          <WhatHappened
            requestRate={data.request_rate}
            threshold={data.threshold}
          />

          <WhatWeDid
            relay={data.relay}
            isolation={data.isolation}
            status={data.status}
            alert={data.alert}
          />
        </div>

        <ActivityPanel events={events} />

        <TechnicalDetails data={data} />
      </main>

      <footer className="footer">
        <span>IoT Botnet Detection &amp; Prevention System</span>
        <span className="sep">·</span>
        <span>{data.device}</span>
      </footer>
    </div>
  );
}