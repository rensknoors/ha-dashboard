import { clsx } from 'clsx';
import { ReactElement } from 'react';
import { PiPowerBold, PiSpinnerGapBold } from 'react-icons/pi';

import { CarControls } from '../types';
import {
  DefrostIcon,
  FanIcon,
  FartIcon,
  LockIcon,
  SentryIcon,
} from './ControlIcons';

interface QuickControlsProps {
  controls: CarControls;
  isDisabled: boolean;
}

export const QuickControls = ({ controls, isDisabled }: QuickControlsProps) => {
  const { lock, climate, defrost, sentry } = controls;

  return (
    <fieldset
      disabled={isDisabled}
      aria-label="Bediening"
      className="flex items-center gap-8 transition-opacity duration-500 disabled:opacity-30"
    >
      <ControlButton
        icon={<PiPowerBold className="size-8" />}
        label="Wekken"
        onClick={controls.wake}
      />
      <ControlButton
        icon={<LockIcon isLocked={lock.isActive} />}
        label={lock.isActive ? 'Ontgrendelen' : 'Vergrendelen'}
        // Locked is the resting state, so an unlocked car is what stands out.
        isHighlighted={!lock.isActive}
        isPending={lock.isPending}
        onClick={lock.toggle}
      />
      <ControlButton
        icon={<FanIcon />}
        label="Klimaat"
        isPressed={climate.isActive}
        isHighlighted={climate.isActive}
        isPending={climate.isPending}
        onClick={climate.toggle}
      />
      <ControlButton
        icon={<DefrostIcon />}
        label="Ontdooien"
        isPressed={defrost.isActive}
        isHighlighted={defrost.isActive}
        isPending={defrost.isPending}
        onClick={defrost.toggle}
      />
      <ControlButton
        icon={<SentryIcon isActive={sentry.isActive} />}
        label="Sentry"
        isPressed={sentry.isActive}
        isHighlighted={sentry.isActive}
        isPending={sentry.isPending}
        onClick={sentry.toggle}
      />
      <ControlButton
        icon={<FartIcon />}
        label="Scheet"
        onClick={controls.playFart}
      />
    </fieldset>
  );
};

interface ControlButtonProps {
  icon: ReactElement;
  label: string;
  /** Only for switches; leave out for buttons that do one thing. */
  isPressed?: boolean;
  isHighlighted?: boolean;
  isPending?: boolean;
  onClick: () => void;
}

const ControlButton = ({
  icon,
  label,
  isPressed,
  isHighlighted = false,
  isPending = false,
  onClick,
}: ControlButtonProps) => (
  <button
    type="button"
    aria-label={label}
    aria-pressed={isPressed}
    onClick={onClick}
    disabled={isPending}
    className={clsx(
      'flex size-16 items-center justify-center rounded-full transition duration-500',
      'active:text-mist active:scale-90 active:duration-75',
      'focus-visible:ring-mist/40 focus-visible:ring-2 focus-visible:outline-none',
      isHighlighted ? 'text-mist' : 'text-mist-muted'
    )}
  >
    {isPending ? <PiSpinnerGapBold className="size-8 animate-spin" /> : icon}
  </button>
);
