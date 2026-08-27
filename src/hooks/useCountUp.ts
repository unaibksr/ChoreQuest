import { useEffect, useState } from 'react';

export function useCountUp(target: number, duration = 600): number {
  const [value, setValue] = useState(target);
  const [from, setFrom] = useState(target);

  useEffect(() => {
    if (target === from) {
      setValue(target);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(from + (target - from) * eased));
      if (t < 1) raf = requestAnimationFrame(step);
      else setFrom(target);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, from, duration]);

  return value;
}
