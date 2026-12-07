import { useMemo } from 'react';

import { ChargeCostEstimate, estimateChargeCost } from './estimateChargeCost';
import { TariffPoint } from './types';
import { ChargePlan } from './useChargePlan';
import { useSolarForecast } from './useSolarForecast';

/** What the planned charge session costs; null without a plan or prices. */
export const useChargeCost = (
  plan: ChargePlan,
  points: TariffPoint[]
): ChargeCostEstimate | null => {
  const { getSolarKw } = useSolarForecast();
  const {
    window,
    plannedBatteryLevel,
    targetLevel,
    batteryCapacityKwh,
    chargePowerKw,
  } = plan;

  return useMemo(() => {
    if (
      !window ||
      plannedBatteryLevel === null ||
      targetLevel === null ||
      batteryCapacityKwh === null ||
      chargePowerKw === null
    ) {
      return null;
    }

    return estimateChargeCost({
      window,
      points,
      batteryLevel: plannedBatteryLevel,
      targetLevel,
      batteryCapacityKwh,
      chargePowerKw,
      getSolarKw,
      now: new Date(),
    });
  }, [
    window,
    points,
    plannedBatteryLevel,
    targetLevel,
    batteryCapacityKwh,
    chargePowerKw,
    getSolarKw,
  ]);
};
