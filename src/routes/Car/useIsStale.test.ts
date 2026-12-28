import { act, renderHook } from '@testing-library/react';

import { useIsStale } from './useIsStale';

const MAX_AGE_MS = 60_000;

describe('useIsStale', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should turn stale by itself and recover with a new moment', () => {
    const { result, rerender } = renderHook(
      ({ moment }) => useIsStale(moment, MAX_AGE_MS),
      { initialProps: { moment: new Date() } }
    );
    expect(result.current).toBe(false);

    act(() => vi.advanceTimersByTime(MAX_AGE_MS + 1));
    expect(result.current).toBe(true);

    rerender({ moment: new Date() });
    expect(result.current).toBe(false);
  });

  it('should be stale right away for an old moment', () => {
    const { result } = renderHook(() =>
      useIsStale(new Date(Date.now() - MAX_AGE_MS), MAX_AGE_MS)
    );
    expect(result.current).toBe(true);
  });

  it('should not be stale without a moment', () => {
    const { result } = renderHook(() => useIsStale(null, MAX_AGE_MS));
    expect(result.current).toBe(false);
  });
});
