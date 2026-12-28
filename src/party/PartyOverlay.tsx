import { useHass } from '@hakit/core';
import { MouseEvent, useEffect, useState } from 'react';

import { FireworksShow, loadFireworks } from './FireworksShow';
import { syncWithTv } from './partyClock';
import { MIDNIGHT, PartyPhase } from './schedule';
import { useScheduledPhase, useSecondsToMidnight } from './usePartyPhase';

const FINAL_SECONDS = 10;

/**
 * Around midnight the party takes over the screen, also when the other effects are paused.
 * Dismissing it brings the dashboard back until the next takeover.
 */
export const usePartyTakeover = () => {
  const { kind } = useScheduledPhase();
  const [dismissed, setDismissed] = useState<PartyPhase['kind']>();

  // Fetch the fireworks early, so midnight does not depend on the wifi.
  const isPartyNight = kind === 'drunk' || kind === 'countdown';
  useEffect(() => {
    if (isPartyNight) loadFireworks().catch(() => undefined);
  }, [isPartyNight]);

  const isTakeover = kind === 'countdown' || kind === 'fireworks';
  return {
    takeover: isTakeover && dismissed !== kind ? kind : undefined,
    dismiss: () => setDismissed(kind),
  };
};

export const PartyOverlay = ({
  takeover,
  dismiss,
}: ReturnType<typeof usePartyTakeover>) =>
  takeover && (
    <div
      className="bg-canvas fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden text-center"
      onClick={dismiss}
    >
      {takeover === 'countdown' ? <Countdown /> : <NewYear />}
    </div>
  );

const Countdown = () => {
  const seconds = useSecondsToMidnight();
  const isFinal = seconds <= FINAL_SECONDS;

  return (
    <div className="flex flex-col items-center gap-6">
      <span
        key={isFinal ? seconds : 'waiting'}
        className={
          isFinal
            ? 'party-pop text-sun text-[34rem] leading-none font-extrabold tabular-nums'
            : 'text-[18rem] leading-none font-bold tabular-nums'
        }
      >
        {seconds}
      </span>
      {!isFinal && (
        <span className="text-mist-muted text-4xl font-medium">
          Pak je glas en verzamel je vrienden
        </span>
      )}
      <SyncButton />
    </div>
  );
};

/** For when the countdown turns out not to match the one on TV. */
const SyncButton = () => {
  const callService = useHass((state) => state.helpers.callService);

  const sync = (event: MouseEvent) => {
    // A tap anywhere else closes the countdown.
    event.stopPropagation();
    syncWithTv(FINAL_SECONDS);
    void callService({
      domain: 'script',
      service: 'turn_on',
      target: { entity_id: 'script.nye_sync' },
    });
  };

  return (
    <button
      type="button"
      className="bg-panel text-ink rounded-bento absolute right-8 bottom-8 px-8 py-5 text-2xl font-medium"
      onClick={sync}
    >
      Tik als de tv op {FINAL_SECONDS} staat
    </button>
  );
};

const NewYear = () => (
  <>
    <FireworksShow />
    <div className="party-pop pointer-events-none relative">
      <p className="text-6xl font-bold tracking-tight">Gelukkig nieuwjaar!</p>
      <p className="text-sun text-[16rem] leading-none font-extrabold tracking-tight">
        {MIDNIGHT.getFullYear()}
      </p>
    </div>
  </>
);
