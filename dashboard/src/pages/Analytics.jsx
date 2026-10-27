import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ReferenceLine, ResponsiveContainer,
} from 'recharts';
import { useStatus }       from '../hooks/useStatus';
import { useRateHistory }  from '../hooks/useRateHistory';
import PageHeader          from '../components/layout/PageHeader';
import StatusBadge         from '../components/StatusBadge';
import './Analytics.css';

function StatCard({ label, value, unit }) {
  return (
    <div className="stat-card">
      <span className="stat-label">{label}</span>
      <span className="stat-value">
        {value}
        {unit && <span className="stat-unit"> {unit}</span>}
      </span>
    </div>
  );
}

export default function Analytics() {
  const { data, connection } = useStatus();
  const history              = useRateHistory(data);

  const activity = data.request_rate > data.threshold ? 'SUSPICIOUS' : 'NORMAL';
  const variant  = activity === 'SUSPICIOUS' ? 'attack' : 'safe';

  return (
    <div className="page">
      <PageHeader
        title="Traffic Analytics"
        subtitle="Request rate history accumulated from live backend polling"
        connection={connection}
      />

      <div className="analytics-stats">
        <StatCard label="Current rate"      value={data.request_rate} unit="req/s" />
        <StatCard label="Threshold"         value={data.threshold}    unit="req/s" />
        <div className="stat-card">
          <span className="stat-label">Activity</span>
          <StatusBadge label={activity} variant={variant} />
        </div>
        <StatCard label="Data points"       value={history.length}    unit="samples" />
      </div>

      <div className="section-card">
        <h2 className="section-heading">Request rate over time</h2>
        <p className="section-narrative">
          Samples are collected every 2 seconds from <code>/api/status</code>.
          Run a simulation or hardware test to generate data.
        </p>

        {history.length === 0 ? (
          <div className="chart-empty">
            <p>No data yet — run a simulation or hardware test to populate the chart.</p>
          </div>
        ) : (
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={history} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.06)" />
                <XAxis
                  dataKey="time"
                  tick={{ fontSize: 10, fill: 'rgba(15,23,42,0.4)' }}
                  tickLine={false}
                  axisLine={{ stroke: 'rgba(15,23,42,0.1)' }}
                  interval="preserveStartEnd"
                />
                <YAxis
                  tick={{ fontSize: 10, fill: 'rgba(15,23,42,0.4)' }}
                  tickLine={false}
                  axisLine={false}
                  width={32}
                />
                <Tooltip
                  contentStyle={{
                    background: '#fff',
                    border: '1px solid rgba(15,23,42,0.1)',
                    borderRadius: 6,
                    fontSize: 12,
                    boxShadow: '0 2px 8px rgba(15,23,42,0.08)',
                  }}
                  labelStyle={{ color: 'rgba(15,23,42,0.5)', marginBottom: 2 }}
                  itemStyle={{ color: '#0F172A', fontWeight: 600 }}
                  formatter={v => [`${v} req/s`, 'Rate']}
                />
                <ReferenceLine
                  y={data.threshold}
                  stroke="#06B6D4"
                  strokeDasharray="4 3"
                  strokeWidth={1.5}
                  label={{ value: 'Threshold', position: 'insideTopRight', fontSize: 10, fill: '#06B6D4' }}
                />
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="#0F172A"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: '#0F172A' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
