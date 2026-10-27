import { useStatus } from '../hooks/useStatus';
import { useEvents } from '../hooks/useEvents';
import PageHeader    from '../components/layout/PageHeader';
import DeviceCard    from '../components/DeviceCard';
import WhatHappened  from '../components/WhatHappened';
import WhatWeDid     from '../components/WhatWeDid';
import ActivityPanel from '../components/ActivityPanel';
import TechnicalDetails from '../components/TechnicalDetails';
import './Overview.css';

export default function Overview() {
  const { data, connection } = useStatus();
  const { events }           = useEvents();

  return (
    <div className="page">
      <PageHeader
        title="Overview"
        subtitle="Current security status of your IoT devices"
        connection={connection}
      />

      <DeviceCard device={data.device} status={data.status} />

      <div className="overview-two-col">
        <WhatHappened requestRate={data.request_rate} threshold={data.threshold} />
        <WhatWeDid
          relay={data.relay}
          isolation={data.isolation}
          status={data.status}
          alert={data.alert}
        />
      </div>

      <ActivityPanel events={events.slice(0, 6)} />
      <TechnicalDetails data={data} />
    </div>
  );
}
