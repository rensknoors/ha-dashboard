import { parseNumber } from '@/utils/parseNumber';

interface DriveSensors {
  /** `sensor.shift_state` */
  gear: string;
  /** `sensor.speed`, in km/h. */
  speed: string;
}

/** Speed in km/h, or null while the car is parked or its gear is unknown. */
export const getDrivingSpeed = ({ gear, speed }: DriveSensors) =>
  DRIVING_GEARS.has(gear.toLowerCase())
    ? Math.abs(parseNumber(speed) ?? 0)
    : null;

// Neutral too: that is a car that rolls, or waits with the driver in it.
const DRIVING_GEARS = new Set(['d', 'r', 'n']);
