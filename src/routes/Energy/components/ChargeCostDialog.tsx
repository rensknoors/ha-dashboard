import { clsx } from 'clsx';
import { ReactNode } from 'react';

import { Dialog } from '@/components/atoms/Dialog/Dialog';
import { formatCents } from '@/utils/formatCents';
import { formatClock } from '@/utils/formatClock';
import { formatCurrency } from '@/utils/formatCurrency';
import { getTariffColor } from '@/utils/getTariffColor';

import { CHARGE_EFFICIENCY, ChargeCostEstimate } from '../estimateChargeCost';

interface ChargeCostDialogProps {
  open: boolean;
  /** When and how far the car charges, e.g. "di 03:45 – 05:15 · 76% → 100%". */
  subtitle: string;
  /** The session already runs, so the estimate covers what is left. */
  isActive: boolean;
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

/** Amounts that round to € 0,00 are not worth a line. */
const MIN_SHOWN_EUR = 0.005;

const SectionTitle = ({ children }: { children: ReactNode }) => (
  <h3 className="text-mist-muted text-sm font-semibold tracking-[0.1em] uppercase">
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
  subtitle,
  isActive,
  estimate,
  onClose,
}: ChargeCostDialogProps) => {
  const lossPercent = Math.round((1 - CHARGE_EFFICIENCY) * 100);
  const saving = estimate.savingVsNow;
  const hasSolar = estimate.solarKwh >= MIN_SOLAR_KWH;

  return (
    <Dialog
      open={open}
      title="Laadkosten Tesla"
      subtitle={subtitle}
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
            {saving !== null && Math.abs(saving) >= MIN_SHOWN_EUR && (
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
            <span className="text-right">Van het net</span>
            <span className="text-right">Prijs incl. btw</span>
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
                {formatKwh(hour.gridKwh)}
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
            hint={hasSolar ? 'schatting, gratis' : 'geen zon verwacht'}
            kwh={hasSolar ? `− ${formatKwh(estimate.solarKwh)}` : '—'}
            amount={
              estimate.solarSaving >= MIN_SHOWN_EUR
                ? `− ${formatCurrency(estimate.solarSaving)}`
                : undefined
            }
          />
          {estimate.energyCost !== null && estimate.taxCost !== null && (
            <>
              <BreakdownRow
                label="Stroom"
                hint="kale prijs"
                kwh=""
                amount={formatCurrency(estimate.energyCost)}
              />
              <BreakdownRow
                label="Belastingen"
                hint="energiebelasting en btw"
                kwh=""
                amount={formatCurrency(estimate.taxCost)}
              />
            </>
          )}
          <BreakdownRow
            label="Van het net"
            kwh={formatKwh(estimate.gridKwh)}
            amount={formatCurrency(estimate.cost)}
            isTotal
          />
        </section>
      </div>
    </Dialog>
  );
};
