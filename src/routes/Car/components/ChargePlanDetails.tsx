import { clsx } from 'clsx';
import { useState } from 'react';
import { PiCaretRightBold, PiClock } from 'react-icons/pi';

import { ChargeCostDialog } from '@/routes/Energy/components/ChargeCostDialog';
import {
  describeLevels,
  describeSession,
  describeWindow,
} from '@/routes/Energy/describeSession';
import { useChargeCost } from '@/routes/Energy/useChargeCost';
import { ChargePlan, useChargePlan } from '@/routes/Energy/useChargePlan';
import { useTariffForecast } from '@/routes/Energy/useTariffForecast';
import { formatCurrency } from '@/utils/formatCurrency';

import { Stat } from './StatusPanel';

interface ChargePlanDetailsProps {
  /** Off while another screen is open. */
  isActive: boolean;
}

/** When Home Assistant suggests to charge; a tap shows what that costs. */
export const ChargePlanDetails = ({ isActive }: ChargePlanDetailsProps) => {
  const plan = useChargePlan();
  const { points } = useTariffForecast();
  const estimate = useChargeCost(plan, points);
  const [isOpen, setIsOpen] = useState(false);

  // Close for good, so it can't pop back up on its own later.
  if (isOpen && (!estimate || !isActive)) {
    setIsOpen(false);
  }

  const details = (
    <Stat
      label="Laadplan"
      value={
        <span className="flex flex-col gap-1">
          <span className="flex items-center gap-1.5 text-sm">
            <PiClock size={16} className="shrink-0" />
            {describeWindow(plan) ?? describeNoWindow(plan)}
            {estimate ? (
              <span className="ml-auto flex items-center gap-1">
                {formatCurrency(estimate.cost)}
                <PiCaretRightBold size={12} className="text-mist-muted" />
              </span>
            ) : null}
          </span>
          {plan.window ? <PlanHint plan={plan} /> : null}
        </span>
      }
    />
  );

  return estimate ? (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="focus-visible:ring-mist/40 -m-2 cursor-pointer rounded-xl p-2 text-left transition-colors focus-visible:ring-2 focus-visible:outline-none active:bg-white/5"
      >
        {details}
      </button>
      <ChargeCostDialog
        open={isOpen}
        subtitle={describeSession(plan)}
        isActive={plan.isActive}
        estimate={estimate}
        onClose={() => setIsOpen(false)}
      />
    </>
  ) : (
    details
  );
};

const PlanHint = ({ plan }: { plan: ChargePlan }) => {
  const levels = describeLevels(plan);
  const blocker = getBlocker(plan);
  return (
    <span className="text-mist-muted flex gap-3 pl-5.5 text-xs">
      {levels ? <span>{levels}</span> : null}
      {blocker ? (
        <span className={clsx(plan.isHome && 'text-sun')}>{blocker}</span>
      ) : null}
    </span>
  );
};

/** Why the car would not charge if the window started now. */
const getBlocker = ({ isHome, isPluggedIn }: ChargePlan) => {
  if (!isHome) {
    return 'niet thuis';
  }
  return isPluggedIn ? null : 'kabel los';
};

const describeNoWindow = ({ batteryLevel, targetLevel }: ChargePlan) =>
  batteryLevel !== null && targetLevel !== null && batteryLevel >= targetLevel
    ? 'Niet nodig, accu vol'
    : 'Nog geen plan';
