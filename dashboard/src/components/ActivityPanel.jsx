import './ActivityPanel.css';

const STATIC_EVENTS = [
  { id: 1, message: 'Suspicious activity detected' },
  { id: 2, message: 'Alert issued' },
  { id: 3, message: 'Response window expired' },
  { id: 4, message: 'Automatic isolation activated' },
  { id: 5, message: 'Device isolated' },
];

export default function ActivityPanel({ events = STATIC_EVENTS }) {
  return (
    <div className="section-card">
      <h2 className="section-heading">Security activity</h2>
      <p className="section-narrative" style={{ marginBottom: 20 }}>
        Chronological record of this security event. Timestamps will appear when the backend provides event data.
      </p>
      <ol className="timeline">
        {events.map((ev, idx) => (
          <li key={ev.id} className={`tl-item ${idx === events.length - 1 ? 'tl-last' : ''}`}>
            <div className="tl-marker">
              <span className="tl-dot" />
              {idx < events.length - 1 && <span className="tl-line" />}
            </div>
            <div className="tl-content">
              <span className="tl-msg">{ev.message}</span>
              {ev.timestamp
                ? <span className="tl-time">{ev.timestamp}</span>
                : <span className="tl-time tl-time-empty">—</span>
              }
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
