import { useStatus }      from '../hooks/useStatus';
import PageHeader          from '../components/layout/PageHeader';
import DeviceCard          from '../components/DeviceCard';
import StatusBadge         from '../components/StatusBadge';
import TechnicalDetails    from '../components/TechnicalDetails';
import './DeviceMonitoring.css';

function badgeVariant(val) {
  if (!val) return 'neutral';
  const v = val.toUpperCase();
  if (v === 'ISOLATED') return 'isolated';
  if (v === 'SAFE')     return 'safe';
  if (v === 'ATTACK')   return 'attack';
  if (v === 'ACTIVE')   return 'active';
  if (v === 'INACTIVE') return 'inactive';
  return 'neutral';
}

export default function DeviceMonitoring() {
  const { data, connection } = useStatus();

  const rows = [
    { label: 'Device ID',       value: data.device,       badge: false },
    { label: 'Device Status',   value: data.status,       badge: true  },
    { label: 'Alert',           value: data.alert,        badge: false },
    { label: 'Relay',           value: data.relay,        badge: true  },
    { label: 'Isolation Mode',  value: data.isolation,    badge: false },
    { label: 'Operating Mode',  value: data.mode,         badge: false },
    { label: 'Request Rate',    value: `${data.request_rate} req/s`, badge: false },
    { label: 'Threshold',       value: `${data.threshold} req/s`,   badge: false },
  ];

  return (
    <div className="page">
      <PageHeader
        title="Device Monitoring"
        subtitle="Live status of all registered IoT devices"
        connection={connection}
      />

      <DeviceCard device={data.device} status={data.status} />

      <div className="section-card">
        <h2 className="section-heading">Device parameters</h2>
        <div className="dm-table">
          {rows.map(r => (
            <div key={r.label} className="dm-row">
              <span className="dm-label">{r.label}</span>
              {r.badge
                ? <StatusBadge label={r.value} variant={badgeVariant(r.value)} />
                : <span className="dm-value">{r.value}</span>
              }
            </div>
          ))}
        </div>
      </div>

      <TechnicalDetails data={data} />
    </div>
  );
}
