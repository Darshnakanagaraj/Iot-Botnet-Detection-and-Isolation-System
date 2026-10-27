import { useEffect, useRef, useState } from 'react';

const MAX_POINTS = 60;

/**
 * Accumulates { time, rate } samples from the live status object.
 * Only appends a new point when request_rate actually changes or
 * when the mode is SIMULATION / HARDWARE (i.e. a test is running).
 */
export function useRateHistory(data) {
  const [history, setHistory] = useState([]);
  const lastRate = useRef(null);

  useEffect(() => {
    const rate = data.request_rate;
    if (rate === lastRate.current) return;
    lastRate.current = rate;

    setHistory(prev => {
      const next = [
        ...prev,
        { time: new Date().toLocaleTimeString(), rate },
      ];
      return next.length > MAX_POINTS ? next.slice(-MAX_POINTS) : next;
    });
  }, [data.request_rate]);

  return history;
}
