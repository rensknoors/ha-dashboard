import { act, render, screen } from '@testing-library/react';
import { useEffect } from 'react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';

import { PersistentCar } from './PersistentCar';

const { onMount, onUnmount } = vi.hoisted(() => ({
  onMount: vi.fn(),
  onUnmount: vi.fn(),
}));

vi.mock('./Car', () => ({
  Car: ({ isActive }: { isActive: boolean }) => {
    useEffect(() => {
      onMount();
      return onUnmount;
    }, []);
    return <div data-testid="car">{isActive ? 'active' : 'waiting'}</div>;
  },
}));

const renderAt = (path: string) => {
  const router = createMemoryRouter(
    [{ path: '*', element: <PersistentCar /> }],
    {
      initialEntries: [path],
    }
  );
  render(<RouterProvider router={router} />);
  return router;
};

describe('PersistentCar', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    vi.clearAllMocks();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should build the car in the background, but not right away', async () => {
    renderAt('/');
    await act(() => vi.advanceTimersByTimeAsync(1000));
    expect(screen.queryByTestId('car')).toBeNull();

    await act(() => vi.advanceTimersByTimeAsync(10_000));
    expect(screen.getByTestId('car').textContent).toBe('waiting');
    expect(screen.getByTestId('car').parentElement?.className).toContain(
      'invisible'
    );
  });

  it('should show the car right away when its screen is open', async () => {
    renderAt('/car');
    await act(() => vi.advanceTimersByTimeAsync(0));

    expect(screen.getByTestId('car').textContent).toBe('active');
    expect(screen.getByTestId('car').parentElement?.className).not.toContain(
      'invisible'
    );
  });

  it('should keep the car when leaving and coming back', async () => {
    const router = renderAt('/car');
    await act(() => vi.advanceTimersByTimeAsync(0));

    await act(() => router.navigate('/'));
    expect(screen.getByTestId('car').textContent).toBe('waiting');

    await act(() => router.navigate('/car'));
    expect(screen.getByTestId('car').textContent).toBe('active');
    expect(onMount).toHaveBeenCalledTimes(1);
    expect(onUnmount).not.toHaveBeenCalled();
  });
});
