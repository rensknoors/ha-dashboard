import { useEntity } from '@hakit/core';
import { useEffect, useRef, useState } from 'react';

import { usePageVisible } from '@/routes/Car/usePageVisible';

import { SCAN_VERDICTS } from './texts';
import { usePartyPhase } from './usePartyPhase';

const COOLDOWN_MS = 4 * 60_000;
const ANALYSIS_MS = 2_500;
const VISIBLE_MS = 9_000;

/** "Scans" whoever wakes the tablet. Never intercepts touches. */
export const GuestScan = () => {
  const { kind } = usePartyPhase();
  const isPageVisible = usePageVisible();
  const screensaver = useEntity('switch.xiaomi_21051182g_screensaver_active', {
    returnNullIfNotFound: true,
  });
  const isActive =
    kind === 'drunk' && isPageVisible && screensaver?.state !== 'on';

  const lastScanAt = useRef(-Infinity);
  const nextVerdict = useRef(Math.floor(Math.random() * SCAN_VERDICTS.length));
  const [verdict, setVerdict] = useState<string>();
  const [isAnalysing, setIsAnalysing] = useState(true);

  useEffect(() => {
    if (!isActive || Date.now() - lastScanAt.current < COOLDOWN_MS) return;

    lastScanAt.current = Date.now();
    setIsAnalysing(true);
    setVerdict(SCAN_VERDICTS[nextVerdict.current++ % SCAN_VERDICTS.length]);
  }, [isActive]);

  useEffect(() => {
    if (!verdict) return;

    const analysis = setTimeout(() => setIsAnalysing(false), ANALYSIS_MS);
    const hide = setTimeout(() => setVerdict(undefined), VISIBLE_MS);
    return () => {
      clearTimeout(analysis);
      clearTimeout(hide);
    };
  }, [verdict]);

  if (!verdict || kind !== 'drunk') return null;

  return (
    <div
      role="status"
      className="party-pop bg-panel text-ink rounded-bento pointer-events-none fixed inset-x-0 top-8 z-50 mx-auto w-full max-w-xl overflow-hidden px-8 py-6 shadow-2xl"
    >
      <p className="text-ink-muted text-lg font-medium">Gast gedetecteerd</p>
      <p className="min-h-16 text-2xl leading-8 font-bold text-balance">
        {isAnalysing ? 'Analyse bezig…' : verdict}
      </p>
      {isAnalysing && <span aria-hidden className="party-scanline" />}
    </div>
  );
};
