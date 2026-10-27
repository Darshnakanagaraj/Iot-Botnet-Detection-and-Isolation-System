import { useState }   from 'react';
import { useEvents }  from '../hooks/useEvents';
import PageHeader     from '../components/layout/PageHeader';
import './EventLogs.css';

export default function EventLogs() {
  const { events } = useEvents();
  const [filter, setFilter] = useState('');

  const filtered = filter.trim()
    ? events.filter(e => e.message.toLowerCase().includes(filter.toLowerCase()))
    : events;

  return (
    <div className="page">
      <PageHeader
        title="Event Logs"
        subtitle="Full chronological record of all security events"
      />

      <div className="logs-toolbar">
        <input
          className="logs-filter"
          type="search"
          placeholder="Filter events…"
          value={filter}
          onChange={e => setFilter(e.target.value)}
          aria-label="Filter events"
        />
        <span className="logs-count">
          {filtered.length} {filtered.length === 1 ? 'event' : 'events'}
        </span>
      </div>

      <div className="section-card logs-card">
        {filtered.length === 0 ? (
          <p className="logs-empty">
            {events.length === 0
              ? 'No events yet. Run a simulation or hardware test to generate events.'
              : 'No events match the current filter.'}
          </p>
        ) : (
          <ol className="logs-list">
            {filtered.map((ev, idx) => (
              <li key={ev.id ?? idx} className="log-row">
                <span className="log-index">{filtered.length - idx}</span>
                <span className="log-msg">{ev.message}</span>
                <span className="log-time">{ev.timestamp ?? '—'}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
