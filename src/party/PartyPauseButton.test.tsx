import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { PartyPauseButton } from './PartyPauseButton';
import { useResumePartyAfterSleep } from './partyPause';
import { usePartyPhase } from './usePartyPhase';

let lastChanged: string | undefined;

vi.mock('@hakit/core', () => ({
  useEntity: () => lastChanged && { last_changed: lastChanged },
}));

const Dashboard = () => {
  useResumePartyAfterSleep();
  return (
    <>
      <p>{usePartyPhase().kind}</p>
      <PartyPauseButton />
    </>
  );
};

describe('PartyPauseButton', () => {
  beforeEach(() => {
    vi.useFakeTimers({ now: new Date('2026-12-31T22:00:00') });
    lastChanged = '21:50';
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('turns the effects off until the tablet has slept', () => {
    const { rerender } = render(<Dashboard />);
    expect(screen.queryByText('drunk')).toBeTruthy();

    fireEvent.click(screen.getByRole('button'));
    expect(screen.queryByText('sober')).toBeTruthy();

    // Losing the connection for a moment is not a nap.
    lastChanged = undefined;
    rerender(<Dashboard />);
    lastChanged = '21:50';
    rerender(<Dashboard />);
    act(() => vi.advanceTimersByTime(60_000));
    expect(screen.queryByText('sober')).toBeTruthy();

    lastChanged = '22:02';
    rerender(<Dashboard />);
    expect(screen.queryByText('drunk')).toBeTruthy();
  });

  it('turns them back on with a second tap', () => {
    render(<Dashboard />);
    fireEvent.click(screen.getByRole('button'));
    fireEvent.click(screen.getByRole('button'));
    expect(screen.queryByText('drunk')).toBeTruthy();
  });

  it('is only there during the party', () => {
    vi.setSystemTime(new Date('2026-12-31T21:29:00'));
    render(<Dashboard />);
    expect(screen.queryByRole('button')).toBeNull();
  });
});
