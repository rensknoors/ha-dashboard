import { fireEvent, render, screen } from '@testing-library/react';

import { LowBatteries } from './LowBatteries';

let sensors: Record<string, [name: string, state: string]> = {};

// Same filter as the real one, which needs a Home Assistant connection.
vi.mock('@hakit/core', () => ({
  useLowDevices: ({ blacklist }: { blacklist: string[] }) =>
    Object.entries(sensors)
      .filter(([id, [, state]]) => {
        const isExcluded = blacklist.some((part) => id.includes(part));
        return Number(state) <= 20 && !isExcluded;
      })
      .map(([entity_id, [friendly_name, state]]) => ({
        entity_id,
        state,
        attributes: { friendly_name },
      })),
}));

const getRows = () =>
  screen.getAllByRole('listitem').map((row) => row.textContent);

test('stays away while no battery needs replacing', () => {
  sensors = {
    'sensor.bathroom_sensor_battery': ['Bathroom sensor Battery', '76.0'],
    'sensor.pixel_9_battery_level': ['Pixel 9 Battery level', '5'],
    'sensor.tesla_model_3_battery_level': ['Tesla Model 3 Battery level', '9'],
  };
  render(<LowBatteries />);

  expect(screen.queryByRole('button')).toBeNull();
});

test('counts the low batteries and lists them, the emptiest first', () => {
  sensors = {
    'sensor.bathroom_sensor_battery': ['Bathroom sensor Battery', '18.0'],
    'sensor.kantoor_dimmer_battery_level': ['Kantoor dimmer Battery', '7'],
    'sensor.voordeur_battery_percentage': ['Voordeur Battery percentage', '12'],
  };
  render(<LowBatteries />);

  fireEvent.click(
    screen.getByRole('button', { name: '3 batterijen bijna leeg' })
  );

  expect(getRows()).toEqual([
    'Kantoor dimmer7%',
    'Voordeur12%',
    'Bathroom sensor18%',
  ]);
});

test('opens from the corner and closes on a tap next to it', () => {
  sensors = {
    'sensor.kantoor_dimmer_battery_level': ['Kantoor dimmer Battery', '7'],
  };
  render(<LowBatteries />);
  const toggle = screen.getByRole('button', { name: '1 batterij bijna leeg' });
  expect(toggle.getAttribute('aria-expanded')).toBe('false');

  fireEvent.click(toggle);
  expect(toggle.getAttribute('aria-expanded')).toBe('true');

  fireEvent.click(screen.getByTestId('low-batteries-backdrop'));
  expect(toggle.getAttribute('aria-expanded')).toBe('false');
});

test('does not reopen by itself when another battery runs low', () => {
  const low = {
    'sensor.kantoor_dimmer_battery_level': ['Kantoor dimmer Battery', '7'],
  } satisfies typeof sensors;
  sensors = low;
  const { rerender } = render(<LowBatteries />);
  fireEvent.click(screen.getByRole('button'));

  sensors = {};
  rerender(<LowBatteries />);
  sensors = low;
  rerender(<LowBatteries />);

  expect(screen.getByRole('button').getAttribute('aria-expanded')).toBe(
    'false'
  );
});
