import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useAuth }         from './hooks/useAuth';
import Sidebar             from './components/layout/Sidebar';
import Login               from './pages/Login';
import Overview            from './pages/Overview';
import Simulation          from './pages/Simulation';
import DeviceMonitoring    from './pages/DeviceMonitoring';
import Analytics           from './pages/Analytics';
import EventLogs           from './pages/EventLogs';
import Settings            from './pages/Settings';
import './App.css';

function AppLayout({ onLogout }) {
  return (
    <div className="app-shell">
      <Sidebar onLogout={onLogout} />
      <div className="app-content">
        <Outlet />
      </div>
    </div>
  );
}

function ProtectedRoute({ authed, children }) {
  return authed ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const { authed, login, logout } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<Login onLogin={login} />} />

      <Route
        element={
          <ProtectedRoute authed={authed}>
            <AppLayout onLogout={logout} />
          </ProtectedRoute>
        }
      >
        <Route index                element={<Navigate to="/overview" replace />} />
        <Route path="/overview"     element={<Overview />} />
        <Route path="/simulation"   element={<Simulation />} />
        <Route path="/devices"      element={<DeviceMonitoring />} />
        <Route path="/analytics"    element={<Analytics />} />
        <Route path="/events"       element={<EventLogs />} />
        <Route path="/settings"     element={<Settings />} />
        <Route path="*"             element={<Navigate to="/overview" replace />} />
      </Route>
    </Routes>
  );
}
