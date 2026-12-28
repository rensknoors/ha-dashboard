import { useSyncExternalStore } from 'react';

import { getPartyNow } from './partyClock';
import { usePartyPaused } from './partyPause';
import { SOBER, getPartyPhase, getSecondsToMidnight } from './schedule';

const TICK_MS = 200;

const subscribe = (onChange: () => void) => {
  const intervalId = setInterval(onChange, TICK_MS);
  return () => clearInterval(intervalId);
};

/** The phase by the clock, even while the effects are paused. */
export const useScheduledPhase = () =>
  useSyncExternalStore(subscribe, () => getPartyPhase(getPartyNow()));

/** The phase to show. Only re-renders when the party moves on to its next phase. */
export const usePartyPhase = () => {
  const phase = useScheduledPhase();
  return usePartyPaused() ? SOBER : phase;
};

export const useSecondsToMidnight = () =>
  useSyncExternalStore(subscribe, () => getSecondsToMidnight(getPartyNow()));
