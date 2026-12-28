import { useEffect, useState } from 'react';

import { PartyFace } from '@/party/PartyFace';
import { getNow } from '@/party/partyClock';
import { getClockSlip } from '@/party/texts';
import { usePartyPhase } from '@/party/usePartyPhase';

const Time = () => {
  const [currentTime, setCurrentTime] = useState(getNow);
  const partyPhase = usePartyPhase();
  const clockSlip = getClockSlip(currentTime, partyPhase);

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
      <PartyFace />
      {/* A slip keeps the height of the time, so nothing below it jumps. */}
      {clockSlip ? (
        <span className="flex h-24 items-center text-5xl">{clockSlip}</span>
      ) : partyPhase.level > 0 ? (
        [...formattedTime].map((character, index) => (
          <span key={index} className="party-digit">
            {character}
          </span>
        ))
      ) : (
        formattedTime
      )}
    </span>
  );
};

export { Time };
