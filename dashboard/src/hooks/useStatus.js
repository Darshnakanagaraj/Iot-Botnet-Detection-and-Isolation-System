import { useCallback, useEffect, useState } from 'react';
import { api } from '../lib/api';

const DEFAULT = {
  alert:        'CLEARED',
  device:       'ESP32-01',
  isolation:    'NONE',
  relay:        'INACTIVE',
  request_rate: 0,
  status:       'SAFE',
  threshold:    15,
  mode:         'IDLE',
};

export function useStatus(intervalMs = 2000) {
  const [data,       setData]       = useState(DEFAULT);
  const [connection, setConnection] = useState('connecting');

  const refresh = useCallback(async () => {
    try {
      const result = await api.getStatus();
      setData(prev => ({ ...prev, ...result }));
      setConnection('online');
    } catch {
      setConnection('offline');
    }
  }, []);

  useEffect(() => {
    refresh();
    const id = setInterval(refresh, intervalMs);
    return () => clearInterval(id);
  }, [refresh, intervalMs]);

  return { data, connection, refresh };
}
