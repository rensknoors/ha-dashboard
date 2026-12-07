import { clsx } from 'clsx';
import { ReactNode } from 'react';

import { Dialog } from '@/components/atoms/Dialog/Dialog';
import { formatCents } from '@/utils/formatCents';
import { formatClock, formatWeekdayClock } from '@/utils/formatClock';
import { formatCurrency } from '@/utils/formatCurrency';
import { getDayKey } from '@/utils/getDayKey';
import { getTariffColor } from '@/utils/getTariffColor';

import { CHARGE_EFFICIENCY, ChargeCostEstimate } from '../estimateChargeCost';
import { ChargePlan } from '../useChargePlan';

interface ChargeCostDialogProps {
  open: boolean;
  plan: ChargePlan;
  estimate: ChargeCostEstimate;
  onClose: () => void;
}

const kwhFormat = new Intl.NumberFormat('nl-NL', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const formatKwh = (value: number) => `${kwhFormat.format(value)} kWh`;

/** Below this the solar share rounds away; say so instead of "0,0 kWh". */
const MIN_SOLAR_KWH = 0.05;

const formatStart = (date: Date) =>
  getDayKey(date) === getDayKey(new Date())
    ? formatClock(date)
    : formatWeekdayClock(date);

const SectionTitle = ({ children }: { children: ReactNode }) => (
  <h3 className="text-mist-muted text-xs font-semibold tracking-[0.12em] uppercase">
    {children}
  </h3>
);

const BreakdownRow = ({
  label,
  hint,
  kwh,
  amount,
  isTotal = false,
}: {
  label: string;
  hint?: string;
  kwh: string;
  amount?: string;
  isTotal?: boolean;
}) => (
  <div
    className={clsx(
      'grid grid-cols-[1fr_6rem_5.5rem] items-baseline gap-3 py-1.5',
      isTotal && 'mt-1 border-t border-white/10 pt-3 font-semibold'
    )}
  >
    <span>
      {label}
      {hint && <span className="text-mist-muted text-sm"> · {hint}</span>}
    </span>
    <span className="text-mist-muted text-right">{kwh}</span>
    <span className="text-right">{amount ?? ''}</span>
  </div>
);

export const ChargeCostDialog = ({
  open,
  plan,
  estimate,
  onClose,
}: ChargeCostDialogProps) => {
  const { window, isActive, plannedBatteryLevel, targetLevel } = plan;
  const lossPercent = Math.round((1 - CHARGE_EFFICIENCY) * 100);
  const saving =
    estimate.costIfNow === null ? null : estimate.costIfNow - estimate.cost;

  const when = window
    ? isActive
      ? `Nu tot ${formatClock(window.endsAt)}`
      : `${formatStart(window.startsAt)} – ${formatClock(window.endsAt)}`
    : null;
  const levels =
    plannedBatteryLevel === null || targetLevel === null
      ? null
      : `${Math.round(plannedBatteryLevel)}% → ${Math.round(targetLevel)}%`;

  return (
    <Dialog
      open={open}
      title="Laadkosten Tesla"
      subtitle={[when, levels].filter(Boolean).join(' · ')}
      onClose={onClose}
      className="w-[36rem]"
    >
      <div className="flex min-h-0 flex-col gap-5 overflow-y-auto text-base tabular-nums">
        <div className="bg-surface-elevated rounded-tile flex items-end justify-between gap-4 px-5 py-4">
          <div className="flex flex-col gap-1">
            <span className="text-mist-muted text-sm">
              {isActive ? 'Nog te betalen' : 'Geschatte kosten'}
            </span>
            <span className="text-5xl leading-none font-bold tracking-tight">
              {formatCurrency(estimate.cost)}
            </span>
          </div>
          <div className="flex flex-col items-end gap-1 text-right">
            <span>gem. {formatCents(estimate.averagePrice)}/kWh</span>
            {saving !== null && Math.abs(saving) >= 0.01 && (
              <span
                className={clsx(
                  'rounded-full px-2.5 py-0.5 text-sm font-semibold',
                  saving > 0
                    ? 'bg-chip-green text-chip-green-fg'
                    : 'bg-chip-amber text-chip-amber-fg'
                )}
              >
                {formatCurrency(Math.abs(saving))}{' '}
                {saving > 0 ? 'goedkoper' : 'duurder'} dan nu laden
              </span>
            )}
          </div>
        </div>

        <section className="flex flex-col gap-1">
          <SectionTitle>Stroomprijs per uur</SectionTitle>
          <div className="text-mist-muted grid grid-cols-[1fr_6rem_6.5rem_5.5rem] gap-3 pt-2 text-sm">
            <span>Tijd</span>
            <span className="text-right">Geladen</span>
            <span className="text-right">Prijs</span>
            <span className="text-right">Kosten</span>
          </div>
          {estimate.hours.map((hour) => (
            <div
              key={hour.startsAt.getTime()}
              className="grid grid-cols-[1fr_6rem_6.5rem_5.5rem] items-center gap-3 border-t border-white/5 py-2"
            >
              <span>
                {formatClock(hour.startsAt)} – {formatClock(hour.endsAt)}
              </span>
              <span className="text-mist-muted text-right">
                {formatKwh(hour.kwh)}
              </span>
              <span className="flex items-center justify-end gap-2">
                <span
                  aria-hidden
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: getTariffColor(hour.averagePrice) }}
                />
                {formatCents(hour.averagePrice)}
              </span>
              <span className="text-right">{formatCurrency(hour.cost)}</span>
            </div>
          ))}
        </section>

        <section className="flex flex-col">
          <SectionTitle>Opbouw</SectionTitle>
          <BreakdownRow
            label="In de accu"
            kwh={formatKwh(estimate.batteryKwh)}
          />
          <BreakdownRow
            label="Laadverlies"
            hint={`${lossPercent}%`}
            kwh={`+ ${formatKwh(estimate.lossKwh)}`}
          />
          <BreakdownRow
            label="Zonnestroom"
            hint={
              estimate.solarKwh < MIN_SOLAR_KWH
                ? 'geen zon verwacht'
                : 'schatting'
            }
            kwh={
              estimate.solarKwh < MIN_SOLAR_KWH
                ? '—'
                : `− ${formatKwh(estimate.solarKwh)}`
            }
            amount={
              estimate.solarSaving >= 0.005
                ? `− ${formatCurrency(estimate.solarSaving)}`
                : undefined
            }
          />
          <BreakdownRow
            label="Van het net"
            kwh={formatKwh(estimate.gridKwh)}
            amount={formatCurrency(estimate.cost)}
            isTotal
          />
        </section>

        <p className="text-mist-muted text-sm leading-relaxed">
          Zonneplan-prijzen per kwartier, incl. belastingen. Zonnestroom is een
          schatting en kost niets.
        </p>
      </div>
    </Dialog>
  );
};
