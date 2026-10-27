import { useCallback, useEffect, useState } from 'react';
import { api } from '../lib/api';

export function useEvents(intervalMs = 2000) {
  const [events, setEvents] = useState([]);

  const refresh = useCallback(async () => {
    try {
      const result = await api.getEvents();
      setEvents(result);
    } catch {
      // Silently retry on next interval.
    }
  }, []);

  useEffect(() => {
    refresh();
    const id = setInterval(refresh, intervalMs);
    return () => clearInterval(id);
  }, [refresh, intervalMs]);

  return { events, refresh };
}
