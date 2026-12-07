import { ChargePlanWindow } from './parseChargePlan';
import { TariffPoint } from './types';

const QUARTER_MS = 15 * 60 * 1000;
const HOUR_MS = 60 * 60 * 1000;

/** Leftover kWh below this is floating-point noise, not another quarter. */
const KWH_EPSILON = 1e-6;

/** Matches `laadrendement` in the HA automation: 10% is lost while charging. */
export const CHARGE_EFFICIENCY = 0.9;

export interface ChargeCostInput {
  window: ChargePlanWindow;
  /** Quarter-hour prices, €/kWh. */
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
  /** kWh bought from the grid in this hour; solar is left out. */
  gridKwh: number;
  /** Average grid price in this hour, weighted by the kWh bought. */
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
  /** Cost of the grid kWh, incl. tax. */
  cost: number;
  /** The part of `cost` that is the bare energy price; null when unknown. */
  energyCost: number | null;
  /** The part of `cost` that is energy tax and VAT; null when unknown. */
  taxCost: number | null;
  /** Grid cost per grid kWh. */
  averagePrice: number;
  hours: ChargeCostHour[];
  /** What waiting for the plan saves compared to charging right now. */
  savingVsNow: number | null;
}

interface QuarterCost {
  startsAt: Date;
  gridKwh: number;
  solarKwh: number;
  price: number;
  taxExcludedPrice: number | null;
}

const sumBy = <T>(items: T[], value: (item: T) => number) =>
  items.reduce((total, item) => total + value(item), 0);

/**
 * Spreads `totalKwh` over consecutive quarters from `startsAt` at full charge
 * power, so the last quarter only takes what is left. Time before `now` in a
 * quarter cannot be used any more. Returns null when a quarter has no price.
 */
const costQuarters = (
  startsAt: Date,
  endsAt: Date,
  totalKwh: number,
  { points, chargePowerKw, getSolarKw, now }: ChargeCostInput
): QuarterCost[] | null => {
  const quarters: QuarterCost[] = [];
  let remaining = totalKwh;

  for (
    let quarterStart = startsAt.getTime();
    quarterStart < endsAt.getTime() && remaining > KWH_EPSILON;
    quarterStart += QUARTER_MS
  ) {
    const point = points.find(
      (candidate) => candidate.startsAt.getTime() === quarterStart
    );
    if (!point) {
      return null;
    }

    const usableHours =
      (quarterStart + QUARTER_MS - Math.max(quarterStart, now.getTime())) /
      HOUR_MS;
    const kwh = Math.min(chargePowerKw * usableHours, remaining);
    const solarKw = getSolarKw(new Date(quarterStart + QUARTER_MS / 2));
    const solarKwh = Math.min(Math.max(0, solarKw) * usableHours, kwh);

    quarters.push({
      startsAt: point.startsAt,
      gridKwh: kwh - solarKwh,
      solarKwh,
      price: point.price,
      taxExcludedPrice: point.taxExcludedPrice,
    });
    remaining -= kwh;
  }

  return quarters;
};

const sumCost = (quarters: QuarterCost[]) =>
  sumBy(quarters, (quarter) => quarter.gridKwh * quarter.price);

const groupByHour = (quarters: QuarterCost[]): ChargeCostHour[] => {
  const hours: ChargeCostHour[] = [];

  for (const quarter of quarters) {
    const hourStart = new Date(quarter.startsAt);
    // Whole-hour offsets (Europe/Amsterdam) keep UTC hours on local hours.
    hourStart.setUTCMinutes(0, 0, 0);
    const quarterEnd = new Date(quarter.startsAt.getTime() + QUARTER_MS);
    const last = hours[hours.length - 1] as ChargeCostHour | undefined;

    if (last && last.startsAt.getTime() === hourStart.getTime()) {
      last.gridKwh += quarter.gridKwh;
      last.cost += quarter.gridKwh * quarter.price;
      last.endsAt = quarterEnd;
      continue;
    }

    hours.push({
      startsAt: hourStart,
      endsAt: quarterEnd,
      gridKwh: quarter.gridKwh,
      averagePrice: 0,
      cost: quarter.gridKwh * quarter.price,
    });
  }

  return hours.map((hour, index) => ({
    ...hour,
    // The first hour starts where charging starts, not on the full hour.
    startsAt: index === 0 ? quarters[0].startsAt : hour.startsAt,
    // Fall back to the plain price when solar covers the whole hour.
    averagePrice:
      hour.gridKwh > KWH_EPSILON
        ? hour.cost / hour.gridKwh
        : (quarters.find((q) => q.startsAt >= hour.startsAt)?.price ?? 0),
  }));
};

/**
 * Estimates what the planned charge session costs, with the same energy
 * maths as the HA automation "Tesla - laadplan berekenen". A session that
 * already runs only counts the time that is still to come.
 */
export const estimateChargeCost = (
  input: ChargeCostInput
): ChargeCostEstimate | null => {
  const {
    window,
    batteryLevel,
    targetLevel,
    batteryCapacityKwh,
    chargePowerKw,
    now,
  } = input;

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
  const usableMs =
    window.endsAt.getTime() - Math.max(startsAt.getTime(), now.getTime());
  if (usableMs <= 0) {
    return null;
  }

  // A short emergency window cannot deliver everything that is needed.
  const totalKwh = Math.min(
    batteryKwh / CHARGE_EFFICIENCY,
    (chargePowerKw * usableMs) / HOUR_MS
  );

  const quarters = costQuarters(startsAt, window.endsAt, totalKwh, input);
  if (!quarters || quarters.length === 0) {
    return null;
  }

  const solarKwh = sumBy(quarters, (quarter) => quarter.solarKwh);
  const gridKwh = totalKwh - solarKwh;
  const cost = sumCost(quarters);
  const hasTaxSplit = quarters.every(
    (quarter) => quarter.taxExcludedPrice !== null
  );
  const energyCost = hasTaxSplit
    ? sumBy(quarters, (q) => q.gridKwh * (q.taxExcludedPrice ?? 0))
    : null;

  const durationMs = window.endsAt.getTime() - startsAt.getTime();
  const nowQuarters =
    startsAt.getTime() === currentQuarter.getTime()
      ? null
      : costQuarters(
          currentQuarter,
          new Date(currentQuarter.getTime() + durationMs + QUARTER_MS),
          totalKwh,
          input
        );

  return {
    batteryKwh: totalKwh * CHARGE_EFFICIENCY,
    lossKwh: totalKwh * (1 - CHARGE_EFFICIENCY),
    totalKwh,
    solarKwh,
    gridKwh,
    solarSaving: sumBy(quarters, (quarter) => quarter.solarKwh * quarter.price),
    cost,
    energyCost,
    taxCost: energyCost === null ? null : cost - energyCost,
    averagePrice: gridKwh > 0 ? cost / gridKwh : 0,
    hours: groupByHour(quarters),
    savingVsNow: nowQuarters ? sumCost(nowQuarters) - cost : null,
  };
};
