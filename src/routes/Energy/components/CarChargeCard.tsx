import { ReactNode, useState } from 'react';
import { BiCar, BiTimeFive } from 'react-icons/bi';
import { BsLightningChargeFill } from 'react-icons/bs';

import { formatClock, formatClockOrWeekday } from '@/utils/formatClock';
import { formatCurrency } from '@/utils/formatCurrency';

import { ChargeCostEstimate } from '../estimateChargeCost';
import { ChargePlan } from '../useChargePlan';
import { ChargeCostDialog } from './ChargeCostDialog';
import { MetricCard } from './MetricCard';

interface CarChargeCardProps {
  plan: ChargePlan;
  estimate: ChargeCostEstimate | null;
}

const getContent = ({
  window,
  isActive,
  batteryLevel,
  targetLevel,
}: ChargePlan): { icon: ReactNode; value: string; sublabel: string } => {
  if (window && isActive) {
    return {
      icon: <BsLightningChargeFill size={14} />,
      value: 'Laden',
      sublabel: `tot ${formatClock(window.endsAt)}`,
    };
  }

  if (window) {
    return {
      icon: <BiTimeFive size={14} />,
      value: formatClockOrWeekday(window.startsAt),
      sublabel: `tot ${formatClock(window.endsAt)}`,
    };
  }

  if (
    batteryLevel !== null &&
    targetLevel !== null &&
    batteryLevel >= targetLevel
  ) {
    return {
      icon: <BiCar size={14} />,
      value: 'Accu vol',
      sublabel: 'Geen laadvenster nodig',
    };
  }

  return {
    icon: <BiCar size={14} />,
    value: 'Geen plan',
    sublabel: 'Nog geen laadvenster',
  };
};

const getIndicator = ({ isHome, isPluggedIn }: ChargePlan) => {
  if (!isHome) {
    return 'niet thuis';
  }
  if (!isPluggedIn) {
    return 'kabel los';
  }
  return undefined;
};

/** "di 03:45 – 05:15 · 76% → 100%" for the popup's subtitle. */
const describeSession = ({
  window,
  isActive,
  plannedBatteryLevel,
  targetLevel,
}: ChargePlan) => {
  const when = window
    ? isActive
      ? `Nu tot ${formatClock(window.endsAt)}`
      : `${formatClockOrWeekday(window.startsAt)} – ${formatClock(window.endsAt)}`
    : null;
  const levels =
    plannedBatteryLevel === null || targetLevel === null
      ? null
      : `${Math.round(plannedBatteryLevel)}% → ${Math.round(targetLevel)}%`;
  return [when, levels].filter(Boolean).join(' · ');
};

export const CarChargeCard = ({ plan, estimate }: CarChargeCardProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const content = getContent(plan);

  // Close for good when the estimate goes away, so it can't pop back up on
  // its own once a new estimate arrives.
  if (isOpen && !estimate) {
    setIsOpen(false);
  }

  return (
    <>
      <MetricCard
        className="border-0"
        variant="panel"
        label={
          plan.batteryLevel === null ? 'Tesla' : `Tesla ${plan.batteryLevel}%`
        }
        indicator={getIndicator(plan)}
        {...content}
        sublabel={
          estimate ? (
            <>
              {content.sublabel} ·{' '}
              <span className="text-ink font-semibold">
                {formatCurrency(estimate.cost)}
              </span>
            </>
          ) : (
            content.sublabel
          )
        }
        onClick={estimate ? () => setIsOpen(true) : undefined}
      />
      {estimate && (
        <ChargeCostDialog
          open={isOpen}
          subtitle={describeSession(plan)}
          isActive={plan.isActive}
          estimate={estimate}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
};
