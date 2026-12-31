import { useLowDevices } from '@hakit/core';

/** Partial entity IDs of devices that get charged anyway, so a low battery is no news. */
const RECHARGEABLE = [
  'iphone',
  'pixel_',
  'galaxy_watch',
  'xiaomi_',
  'tesla_',
  'saros_',
  'roborock_',
];

/** What Home Assistant adds to the device name for its battery sensor. */
const SENSOR_SUFFIX = / (battery( level| percentage)?|power)$/i;

export interface LowBattery {
  id: string;
  name: string;
  level: number;
}

/** Batteries that need replacing soon, the emptiest first. */
export const useLowBatteries = (): LowBattery[] =>
  useLowDevices({ blacklist: RECHARGEABLE })
    .map(({ entity_id, state, attributes }) => ({
      id: entity_id,
      name: (attributes.friendly_name ?? entity_id).replace(SENSOR_SUFFIX, ''),
      level: Math.round(Number(state)),
    }))
    .sort((a, b) => a.level - b.level);
