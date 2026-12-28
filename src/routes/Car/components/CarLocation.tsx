import { useEntity } from '@hakit/core';
import { PiMapPin } from 'react-icons/pi';
import { z } from 'zod';

import { describeLocation } from '../utils/describeLocation';
import { Stat } from './StatusPanel';

/** The distance is calculated here, so the position never leaves the house. */
export const CarLocation = () => {
  const tracker = useEntity('device_tracker.tesla_model_3_location');
  const home = useEntity('zone.home');

  return (
    <Stat
      label="Locatie"
      value={
        <span className="flex items-center gap-1.5 text-sm">
          <PiMapPin size={16} className="shrink-0" />
          {describeLocation({
            zone: tracker.state,
            position: parseCoordinates(tracker.attributes),
            home: parseCoordinates(home.attributes),
          })}
        </span>
      }
    />
  );
};

const coordinatesSchema = z.object({
  latitude: z.number(),
  longitude: z.number(),
});

const parseCoordinates = (attributes: unknown) =>
  coordinatesSchema.safeParse(attributes).data ?? null;
