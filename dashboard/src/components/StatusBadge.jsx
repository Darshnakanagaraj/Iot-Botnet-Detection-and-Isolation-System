import './StatusBadge.css';

/**
 * variant: 'isolated' | 'safe' | 'attack' | 'active' | 'inactive' | 'neutral'
 */
export default function StatusBadge({ label, variant = 'neutral' }) {
  return (
    <span className={`status-badge status-badge--${variant}`}>
      {label}
    </span>
  );
}
