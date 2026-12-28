import { clsx } from 'clsx';
import { ComponentType, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

import { ROUTES } from '../routes';

type CarScreen = ComponentType<{ isActive: boolean }>;

/**
 * Building the 3D scene takes seconds on a tablet. So this builds it once in the
 * background and then keeps it: leaving the Tesla screen only hides it.
 */
export const PersistentCar = () => {
  const isActive = useLocation().pathname === ROUTES.CAR;
  const [isWanted, setIsWanted] = useState(isActive);
  const [screen, setScreen] = useState<{ Car: CarScreen } | null>(null);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsWanted(true), WARM_UP_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (screen || !(isActive || isWanted)) {
      return;
    }
    let isCurrent = true;
    import('./Car')
      .then(({ Car }) => isCurrent && setScreen({ Car }))
      // A failed warm-up should not take down the other screens. Opening this
      // screen tries again.
      .catch((reason: unknown) => isCurrent && isActive && setError(reason));
    return () => {
      isCurrent = false;
    };
  }, [isActive, isWanted, screen]);

  if (error) {
    throw error;
  }

  return screen ? (
    <div className={clsx('absolute inset-0', !isActive && 'invisible')}>
      <screen.Car isActive={isActive} />
    </div>
  ) : null;
};

// Leaves the first screen the time to load and settle.
const WARM_UP_DELAY_MS = 4000;
