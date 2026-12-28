import { describeLocation } from './describeLocation';

const home = { latitude: 52, longitude: 5 };
// One degree of latitude is about 111 km.
const near = { latitude: 52.04, longitude: 5 };
const far = { latitude: 52.2, longitude: 5 };

describe('describeLocation', () => {
  it('should say when the car is home', () => {
    expect(describeLocation({ zone: 'home', position: home, home })).toBe(
      'Thuis'
    );
  });

  it('should give the distance when the car is away', () => {
    expect(describeLocation({ zone: 'not_home', position: near, home })).toBe(
      '4,4 km van huis'
    );
    expect(describeLocation({ zone: 'not_home', position: far, home })).toBe(
      '22 km van huis'
    );
  });

  it('should name a known place', () => {
    expect(describeLocation({ zone: 'Werk', position: far, home })).toBe(
      'Werk · 22 km van huis'
    );
  });

  it('should cope with missing data', () => {
    expect(describeLocation({ zone: 'not_home', position: null, home })).toBe(
      'Niet thuis'
    );
    expect(describeLocation({ zone: 'unknown', position: null, home })).toBe(
      'Onbekend'
    );
  });
});
