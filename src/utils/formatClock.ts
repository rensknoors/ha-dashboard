import { getDayKey } from './getDayKey';

const timeZone = import.meta.env.VITE_TIMEZONE ?? 'Europe/Amsterdam';

const clockFormat = new Intl.DateTimeFormat('nl-NL', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  timeZone,
});

const weekdayClockFormat = new Intl.DateTimeFormat('nl-NL', {
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  timeZone,
});

export const formatClock = (date: Date) => clockFormat.format(date);

export const formatWeekdayClock = (date: Date) =>
  weekdayClockFormat.format(date);

/** Just the time for today, with the weekday for any other day. */
export const formatClockOrWeekday = (date: Date) =>
  getDayKey(date) === getDayKey(new Date())
    ? formatClock(date)
    : formatWeekdayClock(date);
