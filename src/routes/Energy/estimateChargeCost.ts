import { ChargePlanWindow } from './parseChargePlan';
import { TariffPoint } from './types';

const QUARTER_MS = 15 * 60 * 1000;
const QUARTER_HOURS = 0.25;

/** Matches `laadrendement` in the HA automation: 10% is lost while charging. */
export const CHARGE_EFFICIENCY = 0.9;

export interface ChargeCostInput {
  window: ChargePlanWindow;
  /** Quarter-hour prices incl. tax, €/kWh. */
  points: TariffPoint[];
  batteryLevel: number;
  targetLevel: number;
  batteryCapacityKwh: number;
  chargePowerKw: number;
  /** Estimated solar power in kW at a moment; 0 when unknown. */
  getSolarKw: (at: Date) => number;
  now: Date;
}

export interface ChargeCostHour {
  startsAt: Date;
  endsAt: Date;
  kwh: number;
  solarKwh: number;
  /** Average grid price in this hour, weighted by the kWh charged. */
  averagePrice: number;
  cost: number;
}

export interface ChargeCostEstimate {
  /** kWh that ends up in the battery. */
  batteryKwh: number;
  /** kWh lost as heat while charging. */
  lossKwh: number;
  /** kWh drawn by the charger: battery + loss. */
  totalKwh: number;
  solarKwh: number;
  gridKwh: number;
  /** What the solar kWh would have cost from the grid in the same quarters. */
  solarSaving: number;
  /** Cost of the grid kWh. */
  cost: number;
  /** Grid cost per grid kWh. */
  averagePrice: number;
  hours: ChargeCostHour[];
  /** Cost when charging would start right now instead; null when unknown. */
  costIfNow: number | null;
}

interface QuarterCost {
  startsAt: Date;
  kwh: number;
  solarKwh: number;
  price: number;
}

const findPrice = (points: TariffPoint[], at: Date) =>
  points.find((point) => point.startsAt.getTime() === at.getTime())?.price;

/**
 * Spreads `totalKwh` over consecutive quarters from `startsAt` at full charge
 * power, so the last quarter only takes what is left. Returns null when a
 * quarter has no known price.
 */
const costQuarters = (
  startsAt: Date,
  quarterCount: number,
  totalKwh: number,
  { points, chargePowerKw, getSolarKw }: ChargeCostInput
): QuarterCost[] | null => {
  const quarters: QuarterCost[] = [];
  let remaining = totalKwh;

  for (let index = 0; index < quarterCount && remaining > 1e-6; index += 1) {
    const quarterStart = new Date(startsAt.getTime() + index * QUARTER_MS);
    const price = findPrice(points, quarterStart);
    if (price === undefined) {
      return null;
    }

    const kwh = Math.min(chargePowerKw * QUARTER_HOURS, remaining);
    const solarKw = getSolarKw(
      new Date(quarterStart.getTime() + QUARTER_MS / 2)
    );
    const solarKwh = Math.min(Math.max(0, solarKw) * QUARTER_HOURS, kwh);

    quarters.push({ startsAt: quarterStart, kwh, solarKwh, price });
    remaining -= kwh;
  }

  return quarters;
};

const sumCost = (quarters: QuarterCost[]) =>
  quarters.reduce(
    (total, quarter) =>
      total + (quarter.kwh - quarter.solarKwh) * quarter.price,
    0
  );

const groupByHour = (quarters: QuarterCost[]): ChargeCostHour[] => {
  const hours: ChargeCostHour[] = [];

  for (const quarter of quarters) {
    const hourStart = new Date(quarter.startsAt);
    // Whole-hour offsets (Europe/Amsterdam) keep UTC hours on local hours.
    hourStart.setUTCMinutes(0, 0, 0);
    const gridKwh = quarter.kwh - quarter.solarKwh;
    const quarterEnd = new Date(quarter.startsAt.getTime() + QUARTER_MS);
    const last = hours[hours.length - 1] as ChargeCostHour | undefined;

    if (last && last.startsAt.getTime() === hourStart.getTime()) {
      last.kwh += quarter.kwh;
      last.solarKwh += quarter.solarKwh;
      last.cost += gridKwh * quarter.price;
      last.endsAt = quarterEnd;
      continue;
    }

    hours.push({
      startsAt: hourStart,
      endsAt: quarterEnd,
      kwh: quarter.kwh,
      solarKwh: quarter.solarKwh,
      averagePrice: 0,
      cost: gridKwh * quarter.price,
    });
  }

  return hours.map((hour, index) => {
    const gridKwh = hour.kwh - hour.solarKwh;
    // The first hour starts where charging starts, not on the full hour.
    const startsAt = index === 0 ? quarters[0].startsAt : hour.startsAt;
    return {
      ...hour,
      startsAt,
      averagePrice: gridKwh > 0 ? hour.cost / gridKwh : 0,
    };
  });
};

/**
 * Estimates what the planned charge session costs, with the same energy
 * maths as the HA automation "Tesla - laadplan berekenen". A session that
 * already runs only counts the quarters that are still to come.
 */
export const estimateChargeCost = (
  input: ChargeCostInput
): ChargeCostEstimate | null => {
  const { window, batteryLevel, targetLevel, batteryCapacityKwh, now } = input;

  const batteryKwh =
    (Math.max(targetLevel - batteryLevel, 0) / 100) * batteryCapacityKwh;
  if (batteryKwh <= 0) {
    return null;
  }

  const currentQuarter = new Date(
    Math.floor(now.getTime() / QUARTER_MS) * QUARTER_MS
  );
  const startsAt =
    window.startsAt < currentQuarter ? currentQuarter : window.startsAt;
  const quarterCount = Math.round(
    (window.endsAt.getTime() - startsAt.getTime()) / QUARTER_MS
  );
  if (quarterCount <= 0) {
    return null;
  }

  // A short emergency window cannot deliver everything that is needed.
  const neededKwh = batteryKwh / CHARGE_EFFICIENCY;
  const totalKwh = Math.min(
    neededKwh,
    quarterCount * input.chargePowerKw * QUARTER_HOURS
  );

  const quarters = costQuarters(startsAt, quarterCount, totalKwh, input);
  if (!quarters || quarters.length === 0) {
    return null;
  }

  const solarKwh = quarters.reduce((total, q) => total + q.solarKwh, 0);
  const gridKwh = totalKwh - solarKwh;
  const cost = sumCost(quarters);
  const solarSaving = quarters.reduce(
    (total, quarter) => total + quarter.solarKwh * quarter.price,
    0
  );

  const nowQuarters =
    startsAt.getTime() === currentQuarter.getTime()
      ? null
      : costQuarters(currentQuarter, quarterCount, totalKwh, input);

  return {
    batteryKwh: totalKwh * CHARGE_EFFICIENCY,
    lossKwh: totalKwh * (1 - CHARGE_EFFICIENCY),
    totalKwh,
    solarKwh,
    gridKwh,
    solarSaving,
    cost,
    averagePrice: gridKwh > 0 ? cost / gridKwh : 0,
    hours: groupByHour(quarters),
    costIfNow: nowQuarters ? sumCost(nowQuarters) : null,
  };
};
