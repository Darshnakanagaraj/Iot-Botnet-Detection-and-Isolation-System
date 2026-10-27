import './PageHeader.css';

export default function PageHeader({ title, subtitle, connection }) {
  return (
    <div className="page-header">
      <div>
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {connection && (
        <div className={`conn-badge ${connection}`}>
          <span className="conn-dot" />
          {connection === 'online'     ? 'Backend online'     :
           connection === 'connecting' ? 'Connecting…'        :
                                         'Backend offline'}
        </div>
      )}
    </div>
  );
}
