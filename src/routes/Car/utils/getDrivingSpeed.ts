import { parseNumber } from '@/utils/parseNumber';

interface DriveSensors {
  /** `sensor.tesla_model_3_shift_state`; undefined while it is disabled. */
  gear: string | undefined;
  /** `sensor.tesla_model_3_speed`, in km/h. */
  speed: string | undefined;
}

/** Speed in km/h, or null while the car is parked or its gear is unknown. */
export const getDrivingSpeed = ({ gear, speed }: DriveSensors) =>
  gear !== undefined && DRIVING_GEARS.has(gear.toLowerCase())
    ? Math.abs(parseNumber(speed) ?? 0)
    : null;

// Neutral too: that is a car that rolls, or waits with the driver in it.
const DRIVING_GEARS = new Set(['d', 'r', 'n']);
