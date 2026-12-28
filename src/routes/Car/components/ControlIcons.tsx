import { ReactNode } from 'react';

// Drawn after the icons in the Tesla app, which no icon set has.

const Icon = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    className="size-8"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.9}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    {children}
  </svg>
);

export const LockIcon = ({ isLocked }: { isLocked: boolean }) => (
  <Icon>
    <path
      d={
        isLocked
          ? 'M7.6 10.5V6.6a4.4 4.4 0 0 1 8.8 0v3.9'
          : 'M7.6 10.5V6.6a4.4 4.4 0 0 1 8.5-1.5'
      }
    />
    <rect
      x={4.2}
      y={9.6}
      width={15.6}
      height={12.2}
      rx={2.2}
      fill="currentColor"
      stroke="none"
    />
  </Icon>
);

export const FanIcon = () => (
  <Icon>
    {[0, 90, 180, 270].map((angle) => (
      <path
        key={angle}
        d="M11.4 2.3v8.2a.9.9 0 0 1-.9.9c-2.9 0-4.8-2.2-4.8-4.9s2-5.1 4.8-5.1a.9.9 0 0 1 .9.9Z"
        transform={`rotate(${angle} 12 12)`}
        fill="currentColor"
        stroke="none"
      />
    ))}
  </Icon>
);

export const DefrostIcon = () => (
  <Icon>
    <path d="M2.6 19.4c6.2-1.6 12.6-1.6 18.8 0L18.6 6.2c-4.4-1.2-8.8-1.2-13.2 0Z" />
    <path d="M8.6 15.4c-1.2-1.1 1.2-2.2 0-3.3s1.2-2.2 0-3.3" />
    <path d="M12 15.4c-1.2-1.1 1.2-2.2 0-3.3s1.2-2.2 0-3.3" />
    <path d="M15.4 15.4c-1.2-1.1 1.2-2.2 0-3.3s1.2-2.2 0-3.3" />
  </Icon>
);

export const SentryIcon = ({ isActive }: { isActive: boolean }) => (
  <Icon>
    <circle cx={12} cy={12} r={9.4} />
    <circle
      cx={12}
      cy={12}
      r={5.8}
      className={isActive ? 'fill-danger' : 'fill-current'}
      stroke="none"
    />
  </Icon>
);

export const FartIcon = () => (
  <Icon>
    <path d="M7.4 8.6a4.3 4.3 0 1 1 8.1-2.4" />
    <path d="M12.6 7.9a5.3 5.3 0 1 1 2.9 9.9a4.15 4.15 0 1 1-8.1-2.1" />
    <path d="m3.4 10 6.1-1.1M3.4 13.9 9.5 15" />
  </Icon>
);
