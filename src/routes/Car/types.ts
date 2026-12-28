export type AnimatedPart =
  | 'frunk'
  | 'trunk'
  | 'frontLeftDoor'
  | 'frontRightDoor'
  | 'rearLeftDoor'
  | 'rearRightDoor';

export type HotspotPart = 'frunk' | 'trunk' | 'chargePort';

export interface PartState {
  isOpen: boolean;
  isPending: boolean;
}

export type CarConnection = 'online' | 'asleep' | 'unavailable';

export type ChargeState = 'unplugged' | 'pluggedIn' | 'charging';

export interface CarStatus {
  connection: CarConnection;
  batteryLevel: number | null;
  range: number | null;
  chargeState: ChargeState;
  chargerPower: number | null;
  fullyChargedAt: Date | null;
  insideTemperature: number | null;
  outsideTemperature: number | null;
  /** In km/h; null while the car is parked. */
  drivingSpeed: number | null;
  /** When the car last reported where it is. */
  updatedAt: Date | null;
}

export interface CarToggle {
  isActive: boolean;
  isPending: boolean;
  toggle: () => void;
}

export interface CarControls {
  lock: CarToggle;
  climate: CarToggle;
  defrost: CarToggle;
  sentry: CarToggle;
  playFart: () => void;
  wake: () => void;
}

export interface CarHotspot extends PartState {
  canToggle: boolean;
  toggle: () => void;
}

export interface CarState {
  status: CarStatus;
  parts: Record<AnimatedPart, PartState>;
  hotspots: Record<HotspotPart, CarHotspot>;
  controls: CarControls;
}
