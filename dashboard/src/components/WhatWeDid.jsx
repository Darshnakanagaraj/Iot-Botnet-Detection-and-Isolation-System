import './WhatWeDid.css';

export default function WhatWeDid({ relay = 'ACTIVE', isolation = 'AUTOMATIC', status = 'ISOLATED', alert = 'CLEARED' }) {
  return (
    <div className="section-card">
      <h2 className="section-heading">What did we do?</h2>
      <p className="section-narrative">
        Automatic isolation was activated after the response window expired.
        The device has been disconnected from the network to prevent further activity.
      </p>

      <div className="protection-rows">
        <div className="prow">
          <span className="prow-key">Protection</span>
          <span className="prow-val">{isolation.charAt(0) + isolation.slice(1).toLowerCase()}</span>
        </div>
        <div className="prow">
          <span className="prow-key">Relay</span>
          <span className="prow-val">{relay.charAt(0) + relay.slice(1).toLowerCase()}</span>
        </div>
        <div className="prow">
          <span className="prow-key">Device</span>
          <span className={`prow-badge ${status === 'ISOLATED' ? 'badge-isolated' : 'badge-safe'}`}>
            {status.charAt(0) + status.slice(1).toLowerCase()}
          </span>
        </div>
      </div>

      <div className="alert-clarification">
        <span className="clarify-icon">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </span>
        <p>
          The alert has been <strong>cleared</strong>, but the device remains <strong>isolated</strong>.
          Clearing an alert does not restore the device — the relay stays active until you manually restore it.
        </p>
      </div>

      <div className="restore-area">
        <button className="restore-btn" disabled title="Restore functionality will be available in a future update">
          Restore device
        </button>
        <span className="restore-note">Manual restore — not yet available</span>
      </div>
    </div>
  );
}
