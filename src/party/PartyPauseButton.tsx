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
        'fixed bottom-4 left-5 z-20 flex h-20 w-14 items-center justify-center transition-opacity',
        isPaused && 'opacity-40 grayscale'
      )}
      onClick={togglePartyPause}
    >
      <Bottle className={clsx('h-20', !isPaused && 'rotate-6')} />
    </button>
  );
};

const Bottle = ({ className }: { className: string }) => (
  <svg viewBox="0 0 48 140" className={className}>
    <defs>
      <linearGradient id="bottle-glass">
        <stop offset="0" stopColor="#07150d" />
        <stop offset="0.2" stopColor="#2b6843" />
        <stop offset="0.34" stopColor="#174229" />
        <stop offset="0.75" stopColor="#0c2417" />
        <stop offset="0.93" stopColor="#1f5033" />
        <stop offset="1" stopColor="#06110b" />
      </linearGradient>
      <linearGradient id="bottle-foil">
        <stop offset="0" stopColor="#6d4a14" />
        <stop offset="0.25" stopColor="#f3dc9a" />
        <stop offset="0.45" stopColor="#c4943c" />
        <stop offset="0.8" stopColor="#8d621f" />
        <stop offset="1" stopColor="#c9a052" />
      </linearGradient>
      <linearGradient id="bottle-label">
        <stop offset="0" stopColor="#b3a888" />
        <stop offset="0.25" stopColor="#f7f1e0" />
        <stop offset="0.65" stopColor="#e6dcc3" />
        <stop offset="1" stopColor="#9c9072" />
      </linearGradient>
    </defs>
    <path
      d="M18 40C18 58 5 62 5 84V132Q5 138 11 138H37Q43 138 43 132V84C43 62 30 58 30 40Z"
      fill="url(#bottle-glass)"
    />
    {/* The foil runs down the neck and ends in a slanted edge. */}
    <path
      d="M17.5 12H30.5V44Q31 50 33 54L24 60 15 54Q17 50 17.5 44Z"
      fill="url(#bottle-foil)"
    />
    <path d="M17 11Q16.5 3 24 3T31 11L31.5 17H16.5Z" fill="url(#bottle-foil)" />
    <path d="M16.5 17H31.5V19.5H16.5Z" fill="#5b3d10" opacity="0.7" />
    <path d="M5 88Q24 92 43 88V120Q24 124 5 120Z" fill="url(#bottle-label)" />
    <path
      d="M5 91Q24 95 43 91M5 117Q24 121 43 117"
      fill="none"
      stroke="#a67c2d"
      strokeWidth="0.9"
    />
    <path
      d="M15 102.5Q24 104 33 102.5M18 107.5Q24 108.5 30 107.5"
      fill="none"
      stroke="#3b3426"
      strokeWidth="1.5"
    />
    <path
      d="M10.5 84C11 70 17 66 20 58"
      fill="none"
      stroke="#d9f2e2"
      strokeLinecap="round"
      strokeWidth="1.6"
      opacity="0.55"
    />
  </svg>
);
