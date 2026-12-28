import { clsx } from 'clsx';
import { Suspense, useCallback, useState } from 'react';

import { CarLocation } from './components/CarLocation';
import { CarScene, CarView } from './components/CarScene';
import { ChargePlanDetails } from './components/ChargePlanDetails';
import { ConfirmDialog } from './components/ConfirmDialog';
import { QuickControls } from './components/QuickControls';
import { SceneErrorBoundary } from './components/SceneErrorBoundary';
import { StatusPanel } from './components/StatusPanel';
import { TeslaModel } from './components/TeslaModel';
import { CarStatus } from './types';
import { useCarState } from './useCarState';

type Confirmation = 'unlock' | 'openFrunk';

interface CarProps {
  /** Off while another screen is open; the scene then waits, ready to show. */
  isActive: boolean;
}

const Car = ({ isActive }: CarProps) => {
  const { status, parts, hotspots, controls } = useCarState();
  const [isModelReady, setIsModelReady] = useState(false);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const handleReady = useCallback(() => setIsModelReady(true), []);
  const closeConfirmation = useCallback(() => setConfirmation(null), []);

  const { lock } = controls;
  const isDriving = status.drivingSpeed !== null;

  // The car left while the question was still open.
  if (isDriving && confirmation) {
    setConfirmation(null);
  }

  return (
    <div className="relative h-full w-full">
      <div className="fixed inset-0 bg-[#161718]">
        {/* A faint beam of light that falls on the car from the upper left. */}
        <div
          className={clsx(
            'absolute inset-0 transition-opacity duration-1000',
            isDriving ? 'opacity-0' : 'opacity-100',
            'bg-[conic-gradient(from_136deg_at_28%_-85%,transparent,rgb(226_232_255/6.5%)_14deg,rgb(226_232_255/6%)_21deg,transparent_45deg)] mask-linear-[to_bottom,black_25%,transparent_60%]'
          )}
        />
        <div
          className={clsx(
            'absolute inset-0 transition-opacity duration-300',
            isModelReady ? 'opacity-100' : 'opacity-0'
          )}
        >
          <SceneErrorBoundary>
            <CarScene
              isActive={isActive || !isModelReady}
              view={getView(status)}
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
                  drivingSpeed={status.drivingSpeed}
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
          <StatusPanel status={status} isLocked={lock.isActive}>
            <CarLocation />
            <ChargePlanDetails isActive={isActive} />
          </StatusPanel>
        </div>
        <div className="pointer-events-auto self-center">
          <QuickControls
            isDisabled={isDriving}
            controls={{
              ...controls,
              lock: {
                ...lock,
                toggle: lock.isActive
                  ? () => setConfirmation('unlock')
                  : lock.toggle,
              },
            }}
          />
        </div>
      </div>

      <ConfirmDialog
        open={isActive && confirmation === 'unlock'}
        title="Auto ontgrendelen?"
        description="Alle deuren gaan van het slot."
        confirmLabel="Ontgrendelen"
        onConfirm={lock.toggle}
        onClose={closeConfirmation}
      />
      <ConfirmDialog
        open={isActive && confirmation === 'openFrunk'}
        title="Frunk openen?"
        description="De frunk kun je alleen met de hand weer sluiten."
        confirmLabel="Openen"
        onConfirm={hotspots.frunk.toggle}
        onClose={closeConfirmation}
      />
    </div>
  );
};

const getView = ({ drivingSpeed, chargeState }: CarStatus): CarView => {
  if (drivingSpeed !== null) {
    return 'driving';
  }
  return chargeState === 'unplugged' ? 'overview' : 'chargePort';
};

export { Car };
