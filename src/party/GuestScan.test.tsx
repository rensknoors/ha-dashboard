import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { GuestScan } from './GuestScan';
import { PartyPhase } from './schedule';

let screensaver: 'on' | 'off';
let phase: PartyPhase;

vi.mock('@hakit/core', () => ({ useEntity: () => ({ state: screensaver }) }));
vi.mock('./usePartyPhase', () => ({ usePartyPhase: () => phase }));

const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe('GuestScan', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    screensaver = 'on';
    phase = { kind: 'drunk', level: 3 };
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('scans when the tablet wakes up, then disappears', () => {
    const { rerender } = render(<GuestScan />);
    expect(screen.queryByRole('status')).toBeNull();

    screensaver = 'off';
    rerender(<GuestScan />);
    expect(screen.getByText('Analyse bezig…')).toBeTruthy();

    advance(3_000);
    expect(screen.queryByText('Analyse bezig…')).toBeNull();
    expect(screen.getByRole('status')).toBeTruthy();

    advance(7_000);
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('waits for the cooldown before scanning again', () => {
    screensaver = 'off';
    const { rerender } = render(<GuestScan />);
    const wakeAgain = () => {
      screensaver = 'on';
      rerender(<GuestScan />);
      screensaver = 'off';
      rerender(<GuestScan />);
    };

    advance(60_000);
    wakeAgain();
    expect(screen.queryByRole('status')).toBeNull();

    advance(4 * 60_000);
    wakeAgain();
    expect(screen.getByRole('status')).toBeTruthy();
  });

  it('stays quiet outside the drunk phase', () => {
    phase = { kind: 'sober', level: 0 };
    screensaver = 'off';
    render(<GuestScan />);
    expect(screen.queryByRole('status')).toBeNull();
  });
});
