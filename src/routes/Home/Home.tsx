import { CurrentDate } from '@/components/atoms/CurrentDate/CurrentDate';
import { Time } from '@/components/atoms/Time/Time';
import { WeatherCard } from '@/components/atoms/WeatherCard/WeatherCard';
import { CalendarCard } from '@/components/molecules/CalendarCard/CalendarCard';
import { GraphCard } from '@/components/molecules/GraphCard/GraphCard';
import { LightCard } from '@/components/molecules/LightCard/LightCard';
import { MediaCard } from '@/components/molecules/MediaCard/MediaCard';
import { useActiveMediaPlayer } from '@/hooks/useActiveMediaPlayer';
import { useLowBatteryNotification } from '@/hooks/useLowBatteryNotification';
import { getLightLabels } from '@/party/texts';
import { usePartyPhase } from '@/party/usePartyPhase';

const Home = () => {
  useLowBatteryNotification();

  const activeMediaPlayer = useActiveMediaPlayer();
  const lightLabels = getLightLabels(usePartyPhase());

  return (
    <div className="flex h-full w-full gap-6">
      <div className="flex flex-1 flex-col justify-center">
        <div className="centered-row py-8">
          <Time />
        </div>
        <div className="centered-row">
          <CurrentDate />
        </div>
        <div className="centered-row py-4">
          <WeatherCard />
        </div>
        <div className="centered-row py-4">
          <CalendarCard />
        </div>
      </div>

      {/* The room and light cards keep their own height; the media card takes
          whatever is left, so the column always ends exactly at the bottom. */}
      <div className="grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)_auto] gap-6">
        <div className="grid grid-cols-2 gap-6">
          <GraphCard
            entity="sensor.living_room_temperature"
            label="Woonkamer"
          />
          <GraphCard entity="sensor.bedroom_temperature" label="Slaapkamer" />
        </div>

        <MediaCard player={activeMediaPlayer} />

        <div className="grid grid-cols-2 gap-6">
          <LightCard entity="light.kitchen_group" label={lightLabels.kitchen} />
          <LightCard
            entity="light.living_room_group"
            label={lightLabels.livingRoom}
          />
          <LightCard
            entity="light.christmas_tree"
            label={lightLabels.christmasTree}
          />
          <LightCard entity="light.garden_group" label={lightLabels.garden} />
        </div>
      </div>
    </div>
  );
};

export { Home };
