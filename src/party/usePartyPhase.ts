import { useSyncExternalStore } from 'react';

import { getPartyNow } from './partyClock';
import { getPartyPhase, getSecondsToMidnight } from './schedule';

const TICK_MS = 200;

const subscribe = (onChange: () => void) => {
  const intervalId = setInterval(onChange, TICK_MS);
  return () => clearInterval(intervalId);
};

/** Only re-renders when the party moves on to its next phase. */
export const usePartyPhase = () =>
  useSyncExternalStore(subscribe, () => getPartyPhase(getPartyNow()));

export const useSecondsToMidnight = () =>
  useSyncExternalStore(subscribe, () => getSecondsToMidnight(getPartyNow()));
