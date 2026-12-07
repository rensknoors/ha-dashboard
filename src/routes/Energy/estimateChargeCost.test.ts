import { describe, expect, it } from 'vitest';

import { ChargeCostInput, estimateChargeCost } from './estimateChargeCost';
import { TariffPoint } from './types';

const QUARTER_MS = 15 * 60 * 1000;
const start = new Date('2026-12-08T02:00:00Z');

const at = (quarter: number) =>
  new Date(start.getTime() + quarter * QUARTER_MS);

const pointsFrom = (prices: number[]): TariffPoint[] =>
  prices.map((price, index) => ({
    startsAt: at(index),
    label: '',
    price,
    day: 'tomorrow',
  }));

const baseInput = (
  overrides: Partial<ChargeCostInput> = {}
): ChargeCostInput => ({
  window: { startsAt: at(0), endsAt: at(4) },
  // 0.20 for the first hour, 0.40 for the second.
  points: pointsFrom([0.2, 0.2, 0.2, 0.2, 0.4, 0.4, 0.4, 0.4]),
  // 9 kWh into the battery = 10 kWh from the charger.
  batteryLevel: 50,
  targetLevel: 59,
  batteryCapacityKwh: 100,
  chargePowerKw: 10,
  getSolarKw: () => 0,
  now: new Date('2026-12-07T20:00:00Z'),
  ...overrides,
});

describe('estimateChargeCost', () => {
  it('prices the kWh of the plan, including charge loss', () => {
    const estimate = estimateChargeCost(baseInput());

    expect(estimate?.totalKwh).toBeCloseTo(10);
    expect(estimate?.batteryKwh).toBeCloseTo(9);
    expect(estimate?.lossKwh).toBeCloseTo(1);
    expect(estimate?.cost).toBeCloseTo(2);
    expect(estimate?.averagePrice).toBeCloseTo(0.2);
    expect(estimate?.hours).toHaveLength(1);
  });

  it('only charges the last quarter with what is left', () => {
    const estimate = estimateChargeCost(
      baseInput({
        window: { startsAt: at(2), endsAt: at(6) },
        batteryLevel: 50,
        // 8.1 kWh into the battery = 9 kWh: 2.5 + 2.5 + 2.5 + 1.5.
        targetLevel: 58.1,
      })
    );

    expect(estimate?.cost).toBeCloseTo(2.5 * 0.2 * 2 + 2.5 * 0.4 + 1.5 * 0.4);
    expect(estimate?.hours[0].kwh).toBeCloseTo(5);
    expect(estimate?.hours[1].kwh).toBeCloseTo(4);
    expect(estimate?.hours[0].startsAt).toEqual(at(2));
    expect(estimate?.hours[1].averagePrice).toBeCloseTo(0.4);
  });

  it('takes solar kWh off the grid cost', () => {
    const estimate = estimateChargeCost(baseInput({ getSolarKw: () => 2 }));

    expect(estimate?.solarKwh).toBeCloseTo(2);
    expect(estimate?.gridKwh).toBeCloseTo(8);
    expect(estimate?.cost).toBeCloseTo(1.6);
    expect(estimate?.solarSaving).toBeCloseTo(0.4);
  });

  it('caps the energy at what a short window can deliver', () => {
    const estimate = estimateChargeCost(
      baseInput({ window: { startsAt: at(0), endsAt: at(2) } })
    );

    expect(estimate?.totalKwh).toBeCloseTo(5);
  });

  it('counts only the quarters left in a running session', () => {
    const estimate = estimateChargeCost(
      baseInput({
        window: { startsAt: at(0), endsAt: at(8) },
        now: new Date(at(4).getTime() + 60_000),
      })
    );

    expect(estimate?.cost).toBeCloseTo(4);
    expect(estimate?.costIfNow).toBeNull();
  });

  it('compares with charging right now', () => {
    const estimate = estimateChargeCost(
      baseInput({
        window: { startsAt: at(4), endsAt: at(8) },
        now: at(0),
      })
    );

    expect(estimate?.cost).toBeCloseTo(4);
    expect(estimate?.costIfNow).toBeCloseTo(2);
  });

  it('returns null when the battery is already at target', () => {
    expect(
      estimateChargeCost(baseInput({ batteryLevel: 80, targetLevel: 80 }))
    ).toBeNull();
  });

  it('returns null when a quarter has no price', () => {
    expect(
      estimateChargeCost(baseInput({ points: pointsFrom([0.2, 0.2]) }))
    ).toBeNull();
  });
});
