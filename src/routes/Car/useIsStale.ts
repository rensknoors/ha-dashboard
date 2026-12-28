import { useEffect, useState } from 'react';

/** Whether a moment is longer ago than the given age; updates by itself. */
export const useIsStale = (moment: Date | null, maxAgeMs: number) => {
  const [now, setNow] = useState(Date.now);
  const expiresAt = moment ? moment.getTime() + maxAgeMs : null;

  useEffect(() => {
    if (expiresAt === null) {
      return;
    }
    const timer = setTimeout(
      () => setNow(Date.now()),
      Math.max(expiresAt - Date.now(), 0) + 1
    );
    return () => clearTimeout(timer);
  }, [expiresAt]);

  return expiresAt !== null && now >= expiresAt;
};
