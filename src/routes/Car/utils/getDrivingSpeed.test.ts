import { getDrivingSpeed } from './getDrivingSpeed';

describe('getDrivingSpeed', () => {
  it.each([
    ['d', '39', 39],
    ['D', '39.4', 39.4],
    ['r', '4', 4],
    // Waiting at a traffic light.
    ['d', '0', 0],
    ['d', 'unknown', 0],
    ['p', '0', null],
    ['unavailable', 'unavailable', null],
    ['unknown', '39', null],
    // Home Assistant leaves both sensors out until they are enabled.
    [undefined, undefined, null],
  ])('reads gear "%s" and speed "%s" as %s', (gear, speed, expected) => {
    expect(getDrivingSpeed({ gear, speed })).toBe(expected);
  });
});
