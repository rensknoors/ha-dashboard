import { useEntity } from '@hakit/core';
import { useEffect, useRef, useSyncExternalStore } from 'react';

let isPaused = false;
const listeners = new Set<() => void>();

const setPaused = (paused: boolean) => {
  isPaused = paused;
  listeners.forEach((onChange) => onChange());
};

export const togglePartyPause = () => setPaused(!isPaused);

const subscribe = (onChange: () => void) => {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
};

export const usePartyPaused = () =>
  useSyncExternalStore(subscribe, () => isPaused);

/**
 * Brings the effects back once the tablet has slept. This compares the time of the last change
 * instead of the state, because the page can miss the sleep itself and only see the wake-up.
 */
export const useResumePartyAfterSleep = () => {
  const lastChanged = useEntity('switch.xiaomi_21051182g_screensaver_active', {
    returnNullIfNotFound: true,
  })?.last_changed;
  const seen = useRef(lastChanged);

  useEffect(() => {
    if (!lastChanged || lastChanged === seen.current) return;
    seen.current = lastChanged;
    setPaused(false);
  }, [lastChanged]);
};
