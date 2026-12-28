import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { PartyBackdrop } from './PartyBackdrop';
import { getPartyPhase } from './schedule';

let now: string;
let screensaver: 'on' | 'off' = 'off';

vi.mock('@hakit/core', () => ({ useEntity: () => ({ state: screensaver }) }));
vi.mock('./FireworksShow', () => ({
  FireworksShow: () => <div data-testid="fireworks" />,
}));
vi.mock('./usePartyPhase', () => ({
  usePartyPhase: () => getPartyPhase(new Date(now)),
}));

const getFillAt = (time: string) => {
  now = time;
  render(<PartyBackdrop />);
  const fill = screen
    .getByTestId('party-backdrop')
    .style.getPropertyValue('--fill');
  cleanup();
  return parseInt(fill, 10);
};

describe('PartyBackdrop', () => {
  afterEach(cleanup);

  it('fills the glass towards midnight', () => {
    const fills = ['21:30', '22:00', '22:30', '23:00', '23:30'].map((time) =>
      getFillAt(`2026-12-31T${time}:00`)
    );
    expect(fills).toEqual([...fills].sort((a, b) => a - b));
    expect(new Set(fills).size).toBe(5);
  });

  it('is at most half full once the fireworks start, and then runs out', () => {
    expect(getFillAt('2027-01-01T00:01:00')).toBeLessThanOrEqual(50);
    expect(getFillAt('2027-01-01T01:00:00')).toBeLessThanOrEqual(50);
    expect(getFillAt('2027-01-01T05:00:00')).toBeLessThan(10);
  });

  it('keeps the fireworks going after midnight while the tablet is awake', () => {
    now = '2027-01-01T01:00:00';
    render(<PartyBackdrop />);
    expect(screen.queryByTestId('fireworks')).toBeTruthy();
    cleanup();

    screensaver = 'on';
    render(<PartyBackdrop />);
    expect(screen.queryByTestId('fireworks')).toBeNull();
  });

  it('stays away on any other day', () => {
    now = '2026-12-30T22:00:00';
    render(<PartyBackdrop />);
    expect(screen.queryByTestId('party-backdrop')).toBeNull();
  });
});
