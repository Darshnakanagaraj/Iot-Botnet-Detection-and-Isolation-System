import './Header.css';

export default function Header({ systemOnline = true }) {
  return (
    <header className="header">
      <div>
        <span className="header-title">IoT Security</span>
        <span className="header-sub">Your connected devices</span>
      </div>
      <div className={`header-status ${systemOnline ? 'on' : 'off'}`}>
        <span className="dot" />
        System {systemOnline ? 'Online' : 'Offline'}
      </div>
    </header>
  );
}
