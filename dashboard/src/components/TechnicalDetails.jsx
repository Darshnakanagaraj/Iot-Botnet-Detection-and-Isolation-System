import { useState } from 'react';
import './TechnicalDetails.css';

export default function TechnicalDetails({ data }) {
  const [open, setOpen] = useState(false);

  const rows = [
    { key: 'Request rate',       val: `${data.request_rate} req/s` },
    { key: 'Detection threshold',val: `${data.threshold} req/s` },
    { key: 'Alert status',       val: data.alert },
    { key: 'Relay status',       val: data.relay },
    { key: 'Isolation mode',     val: data.isolation },
    { key: 'Device status',      val: data.status },
  ];

  return (
    <div className="tech-card">
      <button className="tech-toggle" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span>Technical details</span>
        <svg
          className={`toggle-chevron ${open ? 'open' : ''}`}
          viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div className="tech-body">
          <p className="tech-note">
            Raw values from <code>GET /api/status</code>
          </p>
          <div className="tech-rows">
            {rows.map(r => (
              <div key={r.key} className="tech-row">
                <span className="tech-key">{r.key}</span>
                <span className="tech-val">{r.val}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
