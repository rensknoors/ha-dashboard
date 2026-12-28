import { useEffect, useState } from 'react';

import { getNow } from '@/party/partyClock';
import { getClockSlip } from '@/party/texts';
import { usePartyPhase } from '@/party/usePartyPhase';

const Time = () => {
  const [currentTime, setCurrentTime] = useState(getNow);
  const clockSlip = getClockSlip(currentTime, usePartyPhase());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTime(getNow());
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  const hours = currentTime.getHours().toString().padStart(2, '0');
  const minutes = currentTime.getMinutes().toString().padStart(2, '0');

  const formattedTime = `${hours}:${minutes}`;

  return (
    <span className="party-clock text-8xl leading-none font-bold tracking-tight">
      {/* A slip keeps the height of the time, so nothing below it jumps. */}
      {clockSlip ? (
        <span className="flex h-24 items-center text-5xl">{clockSlip}</span>
      ) : (
        formattedTime
      )}
    </span>
  );
};

export { Time };
