import './WhatHappened.css';

export default function WhatHappened({ requestRate = 30, threshold = 15 }) {
  const ratio = Math.min((requestRate / (threshold * 2)) * 100, 100);

  return (
    <div className="section-card">
      <h2 className="section-heading">What happened?</h2>
      <p className="section-narrative">
        Suspicious network activity was detected. The device was sending requests at a rate
        significantly above the safe threshold.
      </p>

      <div className="metric-pair">
        <div className="metric">
          <span className="metric-label">Current activity</span>
          <span className="metric-value">{requestRate} <span className="metric-unit">requests/sec</span></span>
        </div>
        <div className="metric-divider" />
        <div className="metric">
          <span className="metric-label">Detection threshold</span>
          <span className="metric-value">{threshold} <span className="metric-unit">requests/sec</span></span>
        </div>
      </div>

      <div className="rate-bar-wrap">
        <div className="rate-bar-track">
          <div className="rate-bar-threshold" style={{ left: `${(threshold / (threshold * 2)) * 100}%` }} />
          <div className="rate-bar-fill" style={{ width: `${ratio}%` }} />
        </div>
        <div className="rate-bar-labels">
          <span>0</span>
          <span className="threshold-tick-label" style={{ left: `${(threshold / (threshold * 2)) * 100}%` }}>
            Threshold
          </span>
          <span>{threshold * 2}</span>
        </div>
      </div>
    </div>
  );
}
