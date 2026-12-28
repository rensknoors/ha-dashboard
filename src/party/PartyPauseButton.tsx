import clsx from 'clsx';

import { togglePartyPause, usePartyPaused } from './partyPause';
import { useScheduledPhase } from './usePartyPhase';

/** A champagne bottle that turns the effects off until the tablet has slept. */
export const PartyPauseButton = () => {
  const { kind } = useScheduledPhase();
  const isPaused = usePartyPaused();

  if (kind === 'sober') return null;

  return (
    <button
      type="button"
      aria-label="Feesteffecten"
      aria-pressed={!isPaused}
      className={clsx(
        'fixed bottom-4 left-5 z-20 flex h-16 w-14 items-center justify-center transition-opacity',
        isPaused && 'opacity-40 grayscale'
      )}
      onClick={togglePartyPause}
    >
      <svg
        viewBox="0 0 32 64"
        className={clsx('h-14', !isPaused && 'rotate-12')}
      >
        <path
          d="M12 14h8v12c0 5 7 7 7 16v17a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V42c0-9 7-11 7-16Z"
          fill="#2f7d4f"
          stroke="#0b0b0d"
          strokeWidth="1.5"
        />
        <path d="M12 9h8v14h-8Z" fill="#f5c451" />
        <path d="M11 3a3 3 0 0 1 3-2h4a3 3 0 0 1 3 2l-1 7h-8Z" fill="#d9a07a" />
        <path d="M5 43h22v12H5Z" fill="#fff3d6" />
        <path
          d="m16 45 1.2 2.7 2.8.3-2.1 1.9.6 2.8-2.5-1.5-2.5 1.5.6-2.8-2.1-1.9 2.8-.3Z"
          fill="#dc4b8b"
        />
      </svg>
    </button>
  );
};
