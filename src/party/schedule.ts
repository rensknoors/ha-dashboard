export type PartyPhase = {
  kind:
    'sober' | 'drunk' | 'countdown' | 'fireworks' | 'afterparty' | 'hangover';
  /** How drunk the dashboard is, from 0 (sober) to 5 (wasted). */
  level: 0 | 1 | 2 | 3 | 4 | 5;
};

export const MIDNIGHT = new Date('2027-01-01T00:00:00');

export const SOBER: PartyPhase = { kind: 'sober', level: 0 };

/** Local times, in chronological order. Each phase lasts until the next one. */
const SCHEDULE: { from: Date; phase: PartyPhase }[] = [
  {
    from: new Date('2026-12-31T21:30:00'),
    phase: { kind: 'drunk', level: 1 },
  },
  {
    from: new Date('2026-12-31T22:00:00'),
    phase: { kind: 'drunk', level: 2 },
  },
  {
    from: new Date('2026-12-31T22:30:00'),
    phase: { kind: 'drunk', level: 3 },
  },
  {
    from: new Date('2026-12-31T23:00:00'),
    phase: { kind: 'drunk', level: 4 },
  },
  {
    from: new Date('2026-12-31T23:30:00'),
    phase: { kind: 'drunk', level: 5 },
  },
  {
    from: new Date('2026-12-31T23:59:00'),
    phase: { kind: 'countdown', level: 5 },
  },
  { from: MIDNIGHT, phase: { kind: 'fireworks', level: 5 } },
  {
    from: new Date('2027-01-01T00:05:00'),
    phase: { kind: 'afterparty', level: 5 },
  },
  {
    from: new Date('2027-01-01T04:00:00'),
    phase: { kind: 'hangover', level: 0 },
  },
  { from: new Date('2027-01-01T12:00:00'), phase: SOBER },
];

/** Returns the same object for the whole phase, so it is safe as a snapshot. */
export const getPartyPhase = (now: Date): PartyPhase =>
  SCHEDULE.filter(({ from }) => from <= now).pop()?.phase ?? SOBER;

export const getSecondsToMidnight = (now: Date) =>
  Math.max(0, Math.ceil((MIDNIGHT.getTime() - now.getTime()) / 1000));
