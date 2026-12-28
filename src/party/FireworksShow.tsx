import { Suspense, lazy } from 'react';

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { SceneErrorBoundary } from '@/routes/Car/components/SceneErrorBoundary';

export const loadFireworks = () => import('./Fireworks');
const Fireworks = lazy(loadFireworks);

/** Fills its parent with fireworks. Opaque, so anything else goes on top. */
export const FireworksShow = () => {
  if (usePrefersReducedMotion()) return null;

  return (
    <div className="absolute inset-0">
      <SceneErrorBoundary>
        <Suspense fallback={null}>
          <Fireworks />
        </Suspense>
      </SceneErrorBoundary>
    </div>
  );
};
