import { MIDNIGHT } from './schedule';

/**
 * Turns the `?party=23:45` (or `23:59:45`) rehearsal parameter into a clock offset. Times from
 * noon onwards fall on New Year's Eve, earlier ones on New Year's Day.
 */
export const getRehearsalOffset = (search: string, realNow: Date) => {
  const match = /^([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/.exec(
    new URLSearchParams(search).get('party') ?? ''
  );
  if (!match) return 0;

  const [hours, minutes] = [Number(match[1]), Number(match[2])];
  const start = new Date(MIDNIGHT);
  if (hours >= 12) start.setDate(start.getDate() - 1);
  start.setHours(hours, minutes, Number(match[3] ?? 0));

  return start.getTime() - realNow.getTime();
};

// Read once at startup: navigating to another screen drops the parameter.
const offset = getRehearsalOffset(window.location.search, new Date());

export const isRehearsal = offset !== 0;

/** The current time, or the simulated time during a rehearsal. */
export const getNow = () => new Date(Date.now() + offset);

let tvDelay = 0;

/** Sets how many seconds the TV runs behind, so the countdown matches the one on TV. */
export const setTvDelay = (seconds: number) => {
  tvDelay = Number.isFinite(seconds) ? seconds * 1000 : 0;
};

/** The time by which the party runs: midnight falls when it does on TV. */
export const getPartyNow = () => new Date(getNow().getTime() - tvDelay);

/** Corrects the delay at the moment the TV shows this many seconds to midnight. */
export const syncWithTv = (secondsToMidnight: number) => {
  tvDelay =
    getNow().getTime() - (MIDNIGHT.getTime() - secondsToMidnight * 1000);
};
