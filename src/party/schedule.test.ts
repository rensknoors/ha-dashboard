import { describe, expect, it } from 'vitest';

import { getPartyPhase, getSecondsToMidnight } from './schedule';

describe('getPartyPhase', () => {
  it.each([
    ['2026-12-31T20:59:59', 'sober', 0],
    ['2026-12-31T21:00:00', 'drunk', 1],
    ['2026-12-31T22:59:59', 'drunk', 3],
    ['2026-12-31T23:58:59', 'drunk', 5],
    ['2026-12-31T23:59:00', 'countdown', 5],
    ['2026-12-31T23:59:59.999', 'countdown', 5],
    ['2027-01-01T00:00:00', 'fireworks', 5],
    ['2027-01-01T00:29:59', 'fireworks', 5],
    ['2027-01-01T00:30:00', 'afterparty', 5],
    ['2027-01-01T04:00:00', 'sober', 0],
    ['2027-12-31T23:59:30', 'sober', 0],
  ])('at %s the dashboard is %s (level %i)', (time, kind, level) => {
    expect(getPartyPhase(new Date(time))).toEqual({ kind, level });
  });
});

describe('getSecondsToMidnight', () => {
  it.each([
    ['2026-12-31T23:59:00', 60],
    ['2026-12-31T23:59:50', 10],
    ['2026-12-31T23:59:59.500', 1],
    ['2027-01-01T00:00:00', 0],
    ['2027-01-01T00:01:00', 0],
  ])('at %s it is %i', (time, seconds) => {
    expect(getSecondsToMidnight(new Date(time))).toBe(seconds);
  });
});
