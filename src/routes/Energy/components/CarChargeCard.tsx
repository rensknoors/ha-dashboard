import { ReactNode, useState } from 'react';
import { BiCar, BiTimeFive } from 'react-icons/bi';
import { BsLightningChargeFill } from 'react-icons/bs';

import { formatClock, formatWeekdayClock } from '@/utils/formatClock';
import { formatCurrency } from '@/utils/formatCurrency';
import { getDayKey } from '@/utils/getDayKey';

import { ChargeCostEstimate } from '../estimateChargeCost';
import { ChargePlan } from '../useChargePlan';
import { ChargeCostDialog } from './ChargeCostDialog';
import { MetricCard } from './MetricCard';

interface CarChargeCardProps {
  plan: ChargePlan;
  estimate: ChargeCostEstimate | null;
}

const formatStart = (date: Date) =>
  getDayKey(date) === getDayKey(new Date())
    ? formatClock(date)
    : formatWeekdayClock(date);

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
      value: formatStart(window.startsAt),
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

export const CarChargeCard = ({ plan, estimate }: CarChargeCardProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const content = getContent(plan);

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
          estimate
            ? `${content.sublabel} · ${formatCurrency(estimate.cost)}`
            : content.sublabel
        }
        onClick={estimate ? () => setIsOpen(true) : undefined}
      />
      {estimate && (
        <ChargeCostDialog
          open={isOpen}
          plan={plan}
          estimate={estimate}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
};
