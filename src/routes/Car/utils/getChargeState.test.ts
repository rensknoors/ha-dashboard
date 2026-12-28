import { getChargeState } from './getChargeState';

describe('getChargeState', () => {
  it.each([
    ['charging', 'on', 'charging'],
    ['stopped', 'on', 'pluggedIn'],
    ['complete', 'on', 'pluggedIn'],
    ['disconnected', 'off', 'unplugged'],
    // The cable sensor can lag behind the charging sensor.
    ['charging', 'off', 'charging'],
    ['stopped', 'off', 'unplugged'],
    // No cable reading: fall back to the charging sensor.
    ['stopped', 'unavailable', 'pluggedIn'],
    ['complete', 'unknown', 'pluggedIn'],
    ['disconnected', 'unknown', 'unplugged'],
    ['unavailable', 'unavailable', 'unplugged'],
  ])(
    'reads charging "%s" and cable "%s" as %s',
    (charging, cable, expected) => {
      expect(getChargeState({ charging, cable })).toBe(expected);
    }
  );
});
