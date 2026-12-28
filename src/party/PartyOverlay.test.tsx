import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { PartyOverlay, usePartyTakeover } from './PartyOverlay';
import { syncWithTv } from './partyClock';

const callService = vi.fn();

vi.mock('@hakit/core', () => ({
  useHass: (select: (state: object) => unknown) =>
    select({ helpers: { callService } }),
}));
vi.mock('./Fireworks', () => ({ default: () => null }));
vi.mock('./partyClock', () => ({ syncWithTv: vi.fn() }));
vi.mock('./usePartyPhase', () => ({
  useScheduledPhase: () => ({ kind: 'countdown', level: 5 }),
  useSecondsToMidnight: () => 42,
}));

const Takeover = () => <PartyOverlay {...usePartyTakeover()} />;

describe('PartyOverlay', () => {
  afterEach(cleanup);

  it('syncs the tablet and the show without closing the countdown', () => {
    render(<Takeover />);
    fireEvent.click(screen.getByRole('button'));

    expect(syncWithTv).toHaveBeenCalledWith(10);
    expect(callService).toHaveBeenCalledWith({
      domain: 'script',
      service: 'turn_on',
      target: { entity_id: 'script.nye_sync' },
    });
    expect(screen.getByText('42')).toBeTruthy();
  });

  it('closes on a tap anywhere else', () => {
    render(<Takeover />);
    fireEvent.click(screen.getByText('42'));

    expect(screen.queryByText('42')).toBeNull();
  });
});
