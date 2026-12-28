import { formatDecimal } from '@/utils/formatDecimal';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

interface Location {
  /** State of the HA device tracker: "home", "not_home" or the zone's name. */
  zone: string;
  position: Coordinates | null;
  home: Coordinates | null;
}

/** "Thuis", "Werk · 23 km van huis" or "4,2 km van huis". */
export const describeLocation = ({ zone, position, home }: Location) => {
  if (zone === 'home') {
    return 'Thuis';
  }
  if (zone === 'unavailable' || zone === 'unknown') {
    return 'Onbekend';
  }
  const name = zone === 'not_home' ? null : zone;
  const distance =
    position && home
      ? `${formatDistance(getDistanceKm(position, home))}`
      : null;
  return [name, distance].filter(Boolean).join(' · ') || 'Niet thuis';
};

const formatDistance = (km: number) =>
  `${formatDecimal(km, { decimals: km < 10 ? 1 : 0 })} km van huis`;

/** As the crow flies (haversine). */
const getDistanceKm = (from: Coordinates, to: Coordinates) => {
  const latitude = toRadians(to.latitude - from.latitude);
  const longitude = toRadians(to.longitude - from.longitude);
  const a =
    Math.sin(latitude / 2) ** 2 +
    Math.cos(toRadians(from.latitude)) *
      Math.cos(toRadians(to.latitude)) *
      Math.sin(longitude / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a));
};

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

const EARTH_RADIUS_KM = 6371;
