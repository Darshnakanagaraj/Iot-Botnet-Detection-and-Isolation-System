import { useStatus } from '../hooks/useStatus';
import PageHeader    from '../components/layout/PageHeader';
import './Settings.css';

function SettingRow({ label, value, note }) {
  return (
    <div className="setting-row">
      <div className="setting-left">
        <span className="setting-label">{label}</span>
        {note && <span className="setting-note">{note}</span>}
      </div>
      <span className="setting-value">{value}</span>
    </div>
  );
}

export default function Settings() {
  const { data, connection } = useStatus();

  return (
    <div className="page">
      <PageHeader
        title="Settings"
        subtitle="System configuration — read only at this stage"
        connection={connection}
      />

      <div className="section-card">
        <h2 className="section-heading">Backend</h2>
        <div className="settings-table">
          <SettingRow label="API base URL"    value="http://127.0.0.1:5000" note="Flask development server" />
          <SettingRow label="Status endpoint" value="GET /api/status"       />
          <SettingRow label="Events endpoint" value="GET /api/events"       />
          <SettingRow label="Simulate"        value="POST /api/simulate"    />
          <SettingRow label="Hardware"        value="POST /api/hardware"    />
          <SettingRow label="Poll interval"   value="2 seconds"             />
        </div>
      </div>

      <div className="section-card">
        <h2 className="section-heading">Hardware</h2>
        <div className="settings-table">
          <SettingRow label="Serial port"       value="COM7"                          note="USB connection to ESP32" />
          <SettingRow label="Baud rate"         value="115200"                        />
          <SettingRow label="Hardware timeout"  value="15 seconds"                    note="Maximum wait for ESP32 response" />
          <SettingRow label="Response window"   value="10 seconds"                    note="Automatic isolation delay on ESP32" />
          <SettingRow label="Device ID"         value={data.device}                   />
        </div>
      </div>

      <div className="section-card">
        <h2 className="section-heading">Detection</h2>
        <div className="settings-table">
          <SettingRow label="Detection threshold" value={`${data.threshold} req/s`} note="Requests above this rate trigger an alert" />
          <SettingRow label="Current mode"        value={data.mode}                  />
        </div>
      </div>

      <div className="settings-notice">
        <p>
          Configuration changes require editing <code>backend/app.py</code> and
          restarting the Flask server. Write controls will be added in a future update.
        </p>
      </div>
    </div>
  );
}
