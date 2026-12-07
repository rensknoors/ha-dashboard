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
    // A quarter of every price is tax.
    taxExcludedPrice: price * 0.75,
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
    expect(estimate?.hours[0].gridKwh).toBeCloseTo(5);
    expect(estimate?.hours[1].gridKwh).toBeCloseTo(4);
    expect(estimate?.hours[0].startsAt).toEqual(at(2));
    expect(estimate?.hours[1].averagePrice).toBeCloseTo(0.4);
  });

  it('takes solar kWh off the grid cost', () => {
    const estimate = estimateChargeCost(baseInput({ getSolarKw: () => 2 }));

    expect(estimate?.solarKwh).toBeCloseTo(2);
    expect(estimate?.gridKwh).toBeCloseTo(8);
    expect(estimate?.cost).toBeCloseTo(1.6);
    expect(estimate?.solarSaving).toBeCloseTo(0.4);
    // The hour table adds up: grid kWh × price = cost.
    expect(estimate?.hours[0].gridKwh).toBeCloseTo(8);
    expect(estimate?.hours[0].averagePrice).toBeCloseTo(0.2);
  });

  it('splits the cost into energy price and tax', () => {
    const estimate = estimateChargeCost(baseInput());

    expect(estimate?.energyCost).toBeCloseTo(1.5);
    expect(estimate?.taxCost).toBeCloseTo(0.5);
  });

  it('leaves the tax split out when a price lacks it', () => {
    const points = pointsFrom([0.2, 0.2, 0.2, 0.2]).map((point) => ({
      ...point,
      taxExcludedPrice: null,
    }));
    const estimate = estimateChargeCost(baseInput({ points }));

    expect(estimate?.cost).toBeCloseTo(2);
    expect(estimate?.energyCost).toBeNull();
    expect(estimate?.taxCost).toBeNull();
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
        now: at(4),
      })
    );

    expect(estimate?.cost).toBeCloseTo(4);
    expect(estimate?.savingVsNow).toBeNull();
  });

  it('does not bill the part of the current quarter that is over', () => {
    const estimate = estimateChargeCost(
      baseInput({
        window: { startsAt: at(0), endsAt: at(1) },
        // 10 minutes left of a 15-minute quarter at 10 kW: 1.67 kWh.
        now: new Date(at(0).getTime() + 5 * 60_000),
      })
    );

    expect(estimate?.totalKwh).toBeCloseTo(10 / 6);
    expect(estimate?.cost).toBeCloseTo((10 / 6) * 0.2);
  });

  it('compares with charging right now', () => {
    const estimate = estimateChargeCost(
      baseInput({
        window: { startsAt: at(4), endsAt: at(8) },
        now: at(0),
      })
    );

    expect(estimate?.cost).toBeCloseTo(4);
    expect(estimate?.savingVsNow).toBeCloseTo(-2);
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
