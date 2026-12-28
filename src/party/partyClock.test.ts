import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  getPartyNow,
  getRehearsalOffset,
  setTvDelay,
  syncWithTv,
} from './partyClock';

const REAL_NOW = new Date('2026-12-28T11:30:00');

const rehearse = (search: string) =>
  new Date(REAL_NOW.getTime() + getRehearsalOffset(search, REAL_NOW));

describe('getRehearsalOffset', () => {
  it('puts evening times on New Year’s Eve', () => {
    expect(rehearse('?party=23:45')).toEqual(new Date('2026-12-31T23:45:00'));
  });

  it('accepts seconds', () => {
    expect(rehearse('?party=23:59:45')).toEqual(
      new Date('2026-12-31T23:59:45')
    );
  });

  it('puts early times on New Year’s Day', () => {
    expect(rehearse('?party=00:10')).toEqual(new Date('2027-01-01T00:10:00'));
  });

  it.each(['', '?party=', '?party=25:00', '?party=23:60', '?other=23:45'])(
    'uses the real time for "%s"',
    (search) => {
      expect(rehearse(search)).toEqual(REAL_NOW);
    }
  );
});

describe('getPartyNow', () => {
  afterEach(() => {
    setTvDelay(0);
    vi.useRealTimers();
  });

  it('runs behind by the TV delay', () => {
    vi.useFakeTimers({ now: new Date('2027-01-01T00:00:30') });
    setTvDelay(30);
    expect(getPartyNow()).toEqual(new Date('2027-01-01T00:00:00'));
  });

  it('follows the TV when someone syncs it', () => {
    vi.useFakeTimers({ now: new Date('2027-01-01T00:00:27') });
    setTvDelay(30);
    syncWithTv(10);
    expect(getPartyNow()).toEqual(new Date('2026-12-31T23:59:50'));
  });

  it('ignores a delay that is not available', () => {
    vi.useFakeTimers({ now: REAL_NOW });
    setTvDelay(Number('unavailable'));
    expect(getPartyNow()).toEqual(REAL_NOW);
  });
});
