import { useStatus } from '../hooks/useStatus';
import { useEvents } from '../hooks/useEvents';
import PageHeader        from '../components/layout/PageHeader';
import SimulationControls from './SimulationControls';
import ActivityPanel     from '../components/ActivityPanel';
import './Simulation.css';

export default function Simulation() {
  const { data, connection, refresh: refreshStatus } = useStatus();
  const { events, refresh: refreshEvents }           = useEvents();

  return (
    <div className="page">
      <PageHeader
        title="Simulation"
        subtitle="Test the detection engine in software or send commands to the physical ESP32"
        connection={connection}
      />

      <SimulationControls
        onStatusUpdate={refreshStatus}
        onEventsUpdate={refreshEvents}
        connection={connection}
      />

      <ActivityPanel events={events.slice(0, 8)} />
    </div>
  );
}
