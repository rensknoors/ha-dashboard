import { ChargeState } from '../types';

interface ChargeSensors {
  /** `sensor.tesla_model_3_charging` */
  charging: string;
  /** `binary_sensor.tesla_model_3_charge_cable` */
  cable: string;
}

export const getChargeState = ({
  charging,
  cable,
}: ChargeSensors): ChargeState => {
  if (charging === 'charging') {
    return 'charging';
  }
  if (cable === 'on') {
    return 'pluggedIn';
  }
  // Without a cable reading, the charging sensor still tells the two apart.
  const isCableKnown = cable === 'off';
  return !isCableKnown && PLUGGED_IN_STATES.has(charging)
    ? 'pluggedIn'
    : 'unplugged';
};

const PLUGGED_IN_STATES = new Set([
  'starting',
  'stopped',
  'complete',
  'no_power',
]);
