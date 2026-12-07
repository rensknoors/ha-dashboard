import { clsx } from 'clsx';
import { ReactNode } from 'react';

import { Card, CardVariant } from '@/components/atoms/Card/Card';
import { IconBadge } from '@/components/atoms/IconBadge/IconBadge';

const mutedText: Record<CardVariant, string> = {
  surface: 'text-mist-muted',
  panel: 'text-ink-muted',
};

const iconTone: Record<CardVariant, string | undefined> = {
  surface: undefined,
  panel: 'bg-ink/8 text-ink',
};

interface MetricCardProps {
  className?: string;
  icon: ReactNode;
  label: string;
  /** Small, subtle status shown next to the label. */
  indicator?: string;
  value: ReactNode;
  sublabel?: ReactNode;
  variant?: CardVariant;
  onClick?: () => void;
}

export const MetricCard = ({
  className,
  icon,
  label,
  indicator,
  value,
  sublabel,
  variant = 'surface',
  onClick,
}: MetricCardProps) => (
  <Card
    variant={variant}
    onClick={onClick}
    className={clsx('flex items-center gap-4 px-4 py-3', className)}
  >
    <IconBadge size={28} className={iconTone[variant]}>
      {icon}
    </IconBadge>
    <div className="flex min-w-0 flex-col gap-1">
      <div
        className={`${mutedText[variant]} flex items-baseline gap-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase`}
      >
        <span>{label}</span>
        {indicator ? (
          <span className="truncate text-[10px] font-medium tracking-normal normal-case opacity-70">
            · {indicator}
          </span>
        ) : null}
      </div>
      <div className="text-2xl leading-tight font-bold tracking-tight tabular-nums">
        {value}
      </div>
      {sublabel ? (
        <div className={`${mutedText[variant]} text-xs`}>{sublabel}</div>
      ) : null}
    </div>
  </Card>
);
