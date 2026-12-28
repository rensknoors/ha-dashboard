import { clsx } from 'clsx';
import { ReactNode } from 'react';
import {
  PiLightningFill,
  PiLockSimple,
  PiLockSimpleOpen,
  PiPlugFill,
  PiSteeringWheelFill,
} from 'react-icons/pi';

import { Card } from '@/components/atoms/Card/Card';
import { formatClock } from '@/utils/formatClock';
import { formatDecimal } from '@/utils/formatDecimal';

import { CarConnection, CarStatus } from '../types';

interface StatusPanelProps {
  status: CarStatus;
  isLocked: boolean;
  /** Extra rows below the car's own status. */
  children?: ReactNode;
}

export const StatusPanel = ({
  status,
  isLocked,
  children,
}: StatusPanelProps) => (
  <Card className="bg-surface/70 flex w-70 flex-col gap-5 backdrop-blur-md">
    <div className="flex items-center justify-between">
      <h1 className="text-xl font-semibold tracking-tight">Model 3</h1>
      <ConnectionBadge connection={status.connection} />
    </div>

    <BatteryStatus status={status} />

    <div className="grid grid-cols-3 gap-3 text-sm">
      <Stat
        label="Slot"
        value={
          <span className="flex items-center gap-1">
            {isLocked ? (
              <PiLockSimple size={14} />
            ) : (
              <PiLockSimpleOpen size={14} />
            )}
            {isLocked ? 'Dicht' : 'Open'}
          </span>
        }
      />
      <Stat
        label="Binnen"
        value={formatTemperature(status.insideTemperature)}
      />
      <Stat
        label="Buiten"
        value={formatTemperature(status.outsideTemperature)}
      />
    </div>

    {children}
  </Card>
);

const BatteryStatus = ({ status }: { status: CarStatus }) => {
  const level = status.batteryLevel ?? 0;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <span className="text-5xl leading-none font-bold tracking-tight tabular-nums">
          {status.batteryLevel === null ? '—' : `${Math.round(level)}%`}
        </span>
        <span className="text-mist-muted text-lg font-semibold tabular-nums">
          {status.range === null
            ? '—'
            : `${formatDecimal(status.range, { decimals: 0 })} km`}
        </span>
      </div>

      <div className="bg-surface-elevated h-2 overflow-hidden rounded-full">
        <div
          className={clsx(
            'h-full rounded-full transition-[width] duration-700',
            getBarColor(level, status.chargeState === 'charging')
          )}
          style={{ width: `${level}%` }}
        />
      </div>

      {status.chargeState === 'charging' ? (
        <div className="text-tariff-low flex items-center gap-1 text-sm font-semibold">
          <PiLightningFill size={14} />
          {getChargingLabel(status)}
        </div>
      ) : null}
      {status.chargeState === 'pluggedIn' ? (
        <div className="text-rain flex items-center gap-1 text-sm font-semibold">
          <PiPlugFill size={14} />
          Ingestoken · laadt niet
        </div>
      ) : null}
      {status.drivingSpeed === null ? null : (
        <div className="flex items-center gap-1 text-sm font-semibold tabular-nums">
          <PiSteeringWheelFill size={14} />
          {`${formatDecimal(status.drivingSpeed, { decimals: 0 })} km/u`}
          {/* The car only reports every few minutes. */}
          {status.updatedAt ? (
            <span className="text-mist-muted ml-auto text-xs">
              om {formatClock(status.updatedAt)}
            </span>
          ) : null}
        </div>
      )}
    </div>
  );
};

export const Stat = ({ label, value }: { label: string; value: ReactNode }) => (
  <div className="flex flex-col gap-1">
    <span className="text-mist-muted text-[11px] font-semibold tracking-[0.12em] uppercase">
      {label}
    </span>
    <span className="font-semibold tabular-nums">{value}</span>
  </div>
);

const ConnectionBadge = ({ connection }: { connection: CarConnection }) => (
  <span className="text-mist-muted flex items-center gap-1.5 text-xs font-semibold">
    <span className={clsx('size-2 rounded-full', CONNECTION_DOT[connection])} />
    {CONNECTION_LABEL[connection]}
  </span>
);

const getChargingLabel = ({ chargerPower, fullyChargedAt }: CarStatus) =>
  [
    'Laden',
    chargerPower === null
      ? null
      : `${formatDecimal(chargerPower, { decimals: 1 })} kW`,
    fullyChargedAt === null ? null : `vol om ${formatClock(fullyChargedAt)}`,
  ]
    .filter(Boolean)
    .join(' · ');

const getBarColor = (level: number, isCharging: boolean) => {
  if (isCharging) {
    return 'bg-tariff-low animate-pulse';
  }
  return level <= LOW_BATTERY_LEVEL ? 'bg-danger' : 'bg-mist';
};

const formatTemperature = (value: number | null) =>
  value === null ? '—' : `${formatDecimal(value, { decimals: 0 })}°`;

const LOW_BATTERY_LEVEL = 20;

const CONNECTION_LABEL: Record<CarConnection, string> = {
  online: 'Online',
  asleep: 'Slaapt',
  unavailable: 'Offline',
};

const CONNECTION_DOT: Record<CarConnection, string> = {
  online: 'bg-tariff-low',
  asleep: 'bg-mist-muted',
  unavailable: 'bg-danger',
};
