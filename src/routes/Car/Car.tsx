import { clsx } from 'clsx';
import { Suspense, useCallback, useState } from 'react';

import { CarScene } from './components/CarScene';
import { ConfirmDialog } from './components/ConfirmDialog';
import { QuickControls } from './components/QuickControls';
import { SceneErrorBoundary } from './components/SceneErrorBoundary';
import { StatusPanel } from './components/StatusPanel';
import { TeslaModel } from './components/TeslaModel';
import { useCarState } from './useCarState';

type Confirmation = 'unlock' | 'openFrunk';

const Car = () => {
  const { status, parts, hotspots, controls } = useCarState();
  const [isModelReady, setIsModelReady] = useState(false);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const handleReady = useCallback(() => setIsModelReady(true), []);
  const closeConfirmation = useCallback(() => setConfirmation(null), []);

  const { lock } = controls;

  return (
    <div className="relative h-full w-full">
      <div className="fixed inset-0 bg-[#161718]">
        {/* A faint beam of light that falls on the car from the upper left. */}
        <div className="absolute inset-0 bg-[conic-gradient(from_136deg_at_28%_-85%,transparent,rgb(226_232_255/6.5%)_14deg,rgb(226_232_255/6%)_21deg,transparent_45deg)] mask-linear-[to_bottom,black_25%,transparent_60%]" />
        <div
          className={clsx(
            'absolute inset-0 transition-opacity duration-1000',
            isModelReady ? 'opacity-100' : 'opacity-0'
          )}
        >
          <SceneErrorBoundary>
            <CarScene
              view={
                status.chargeState === 'unplugged' ? 'overview' : 'chargePort'
              }
            >
              <Suspense fallback={null}>
                <TeslaModel
                  parts={parts}
                  hotspots={{
                    ...hotspots,
                    frunk: {
                      ...hotspots.frunk,
                      toggle: () => setConfirmation('openFrunk'),
                    },
                  }}
                  chargeState={status.chargeState}
                  onReady={handleReady}
                />
              </Suspense>
            </CarScene>
          </SceneErrorBoundary>
        </div>
        {/* The floor fades out towards the controls. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-[#161718] from-35% to-transparent" />
      </div>

      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-6">
        <div className="pointer-events-auto self-start">
          <StatusPanel status={status} isLocked={lock.isActive} />
        </div>
        <div className="pointer-events-auto self-center">
          <QuickControls
            controls={{
              ...controls,
              lock: {
                ...lock,
                toggle: lock.isActive
                  ? () => setConfirmation('unlock')
                  : lock.toggle,
              },
            }}
            connection={status.connection}
          />
        </div>
      </div>

      <ConfirmDialog
        open={confirmation === 'unlock'}
        title="Auto ontgrendelen?"
        description="Alle deuren gaan van het slot."
        confirmLabel="Ontgrendelen"
        onConfirm={lock.toggle}
        onClose={closeConfirmation}
      />
      <ConfirmDialog
        open={confirmation === 'openFrunk'}
        title="Frunk openen?"
        description="De frunk kun je alleen met de hand weer sluiten."
        confirmLabel="Openen"
        onConfirm={hotspots.frunk.toggle}
        onClose={closeConfirmation}
      />
    </div>
  );
};

export { Car };
