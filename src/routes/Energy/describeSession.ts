import { formatClock, formatClockOrWeekday } from '@/utils/formatClock';

import { ChargePlan } from './useChargePlan';

/** "di 03:45 – 05:15", or until when it charges if it already does. */
export const describeWindow = ({
  window,
  isActive,
}: Pick<ChargePlan, 'window' | 'isActive'>) => {
  if (!window) {
    return null;
  }
  return isActive
    ? `Nu tot ${formatClock(window.endsAt)}`
    : `${formatClockOrWeekday(window.startsAt)} – ${formatClock(window.endsAt)}`;
};

/** "76% → 100%" */
export const describeLevels = ({
  plannedBatteryLevel,
  targetLevel,
}: Pick<ChargePlan, 'plannedBatteryLevel' | 'targetLevel'>) =>
  plannedBatteryLevel === null || targetLevel === null
    ? null
    : `${Math.round(plannedBatteryLevel)}% → ${Math.round(targetLevel)}%`;

/** "di 03:45 – 05:15 · 76% → 100%" for the popup's subtitle. */
export const describeSession = (plan: ChargePlan) =>
  [describeWindow(plan), describeLevels(plan)].filter(Boolean).join(' · ');
