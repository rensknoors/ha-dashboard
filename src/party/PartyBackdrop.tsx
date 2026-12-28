import { useEntity } from '@hakit/core';
import { CSSProperties } from 'react';

import { FireworksShow } from './FireworksShow';
import { isRehearsal } from './partyClock';
import { PartyPhase } from './schedule';
import { usePartyPhase } from './usePartyPhase';

/** How full the screen is with champagne, in percent, per level of drunkenness. */
const FILL_BY_LEVEL = [0, 14, 32, 52, 72, 92] as const;
/** After midnight there is room above the champagne for the fireworks. */
const FILL_AFTER_MIDNIGHT = 45;
const LAST_SIP = 7;

const BUBBLE_COUNT = 26;

/** Spread evenly but not in a visible pattern, and the same on every render. */
const BUBBLES = Array.from({ length: BUBBLE_COUNT }, (_, index) => ({
  '--x': `${(index * 61.8) % 100}%`,
  '--size': `${8 + ((index * 7) % 5) * 5}px`,
  '--duration': `${5 + ((index * 5) % 7)}s`,
  '--delay': `${-((index * 3.7) % 11)}s`,
})) as CSSProperties[];

const isAfterMidnight = ({ kind }: PartyPhase) =>
  kind === 'fireworks' || kind === 'afterparty';

const getFill = (phase: PartyPhase) => {
  if (phase.kind === 'hangover') return LAST_SIP;
  return isAfterMidnight(phase)
    ? FILL_AFTER_MIDNIGHT
    : FILL_BY_LEVEL[phase.level];
};

/** The tablet is a glass that fills up towards midnight, behind everything else. */
export const PartyBackdrop = () => {
  const phase = usePartyPhase();
  const fill = getFill(phase);

  if (fill === 0) return null;

  return (
    <div
      aria-hidden
      data-testid="party-backdrop"
      data-level={phase.level}
      className="party-backdrop"
      style={{ '--fill': `${fill}%` } as CSSProperties}
    >
      {isAfterMidnight(phase) && <LateFireworks />}
      {phase.level >= 3 && (
        <div className="party-disco">
          <span />
          <span />
          <span />
          <span />
        </div>
      )}
      <div className="party-champagne">
        <span className="party-wave party-wave-back" />
        <span className="party-wave" />
        <div className="party-liquid">
          {phase.kind !== 'hangover' &&
            BUBBLES.map((style, index) => (
              <span key={index} className="party-bubble" style={style} />
            ))}
        </div>
      </div>
    </div>
  );
};

/** Goes on for hours, so it rests while nobody is looking at the tablet. */
const LateFireworks = () => {
  const screensaver = useEntity('switch.xiaomi_21051182g_screensaver_active', {
    returnNullIfNotFound: true,
  });
  const isAsleep = screensaver?.state === 'on' && !isRehearsal;
  return isAsleep ? null : <FireworksShow />;
};
