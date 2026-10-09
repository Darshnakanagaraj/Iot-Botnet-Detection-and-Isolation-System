import './DeviceCard.css';

const STATE_LABEL = {
  ISOLATED: 'Isolated',
  SAFE:     'Protected',
  ATTACK:   'Under Attack',
};

const STATE_SUB = {
  ISOLATED: 'Automatic protection activated.',
  SAFE:     'No threats detected.',
  ATTACK:   'Suspicious activity in progress.',
};

export default function DeviceCard({ device = 'ESP32-01', status = 'ISOLATED' }) {
  const label = STATE_LABEL[status] ?? status;
  const sub   = STATE_SUB[status]   ?? '';
  const cls   = status === 'SAFE' ? 'state-safe' : status === 'ATTACK' ? 'state-attack' : 'state-isolated';

  return (
    <div className="device-card">
      <div className="device-left">
        <div className="device-name-row">
          <span className="device-name">{device}</span>
          <span className="device-type">IoT Security Controller</span>
        </div>
        <div className={`device-state ${cls}`}>
          <span className="state-indicator" />
          <span className="state-label">{label}</span>
        </div>
        <p className="device-sub">{sub}</p>
      </div>
      <div className="device-right">
        <span className="last-event-label">Last event</span>
        <span className="last-event-value">—</span>
        <p className="last-event-note">Available when backend provides event timestamps</p>
      </div>
    </div>
  );
}
