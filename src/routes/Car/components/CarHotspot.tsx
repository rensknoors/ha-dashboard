import { Html } from '@react-three/drei';
import { clsx } from 'clsx';
import { PiCaretDownBold, PiCaretUpBold, PiSpinnerGap } from 'react-icons/pi';

import { CarHotspot as CarHotspotState, HotspotPart } from '../types';

interface CarHotspotProps extends CarHotspotState {
  part: HotspotPart;
  position: [number, number, number];
}

/**
 * Shows the state of a part ("Dicht"), with an icon for what a tap does. It
 * floats above the part on a thin line, so it does not cover the car.
 */
export const CarHotspot = ({
  part,
  position,
  isOpen,
  isPending,
  canToggle,
  toggle,
}: CarHotspotProps) => {
  const label = LABELS[part];
  const state = isOpen ? 'Open' : 'Dicht';
  const action = isOpen ? 'sluiten' : 'openen';

  return (
    <Html position={position} zIndexRange={[20, 10]}>
      <div className="flex -translate-x-1/2 -translate-y-full flex-col items-center">
        <button
          type="button"
          onClick={toggle}
          disabled={!canToggle || isPending}
          aria-label={
            canToggle ? `${label} ${action}, nu ${state}` : `${label}: ${state}`
          }
          className={clsx(
            'group flex h-11 items-center whitespace-nowrap focus-visible:outline-none',
            canToggle && !isPending ? 'cursor-pointer' : 'cursor-default'
          )}
        >
          <span
            className={clsx(
              'flex h-8 items-center gap-2 rounded-full pr-2 pl-3 text-[13px] font-semibold backdrop-blur-md transition-colors duration-200',
              'group-focus-visible:ring-mist/40 group-focus-visible:ring-2',
              isOpen ? 'bg-nav-active text-ink' : 'text-mist bg-black/60',
              canToggle && !isPending && 'group-active:scale-95'
            )}
          >
            <span>{label}</span>
            <span className="opacity-60">{state}</span>
            <HotspotIcon
              isOpen={isOpen}
              isPending={isPending}
              canToggle={canToggle}
            />
          </span>
        </button>
        <span
          className={clsx(
            '-mt-1.5 w-px bg-gradient-to-b from-white/50 to-white/0',
            LINE_HEIGHTS[part]
          )}
        />
      </div>
    </Html>
  );
};

const HotspotIcon = ({
  isOpen,
  isPending,
  canToggle,
}: Pick<CarHotspotState, 'isOpen' | 'isPending' | 'canToggle'>) => {
  if (isPending) {
    return <PiSpinnerGap className="animate-spin" size={14} />;
  }
  if (!canToggle) {
    return null;
  }
  return isOpen ? <PiCaretDownBold size={13} /> : <PiCaretUpBold size={13} />;
};

const LABELS: Record<HotspotPart, string> = {
  frunk: 'Frunk',
  trunk: 'Kofferbak',
  chargePort: 'Laadpoort',
};

// Different heights, so the trunk and charge port do not touch from behind.
const LINE_HEIGHTS: Record<HotspotPart, string> = {
  frunk: 'h-10',
  trunk: 'h-16',
  chargePort: 'h-10',
};
