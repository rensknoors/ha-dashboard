import { useEffect, useState } from 'react';

import { getNow } from '@/party/partyClock';
import { getDateText } from '@/party/texts';
import { usePartyPhase } from '@/party/usePartyPhase';

const CurrentDate = () => {
  const [currentDate, setCurrentDate] = useState<Date>(getNow);
  const partyPhase = usePartyPhase();

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentDate(getNow());
    }, 60000); // Update every minute

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  const formattedDate = currentDate.toLocaleDateString('nl', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <span className="text-mist-muted text-2xl font-medium">
      {getDateText(formattedDate, partyPhase)}
    </span>
  );
};

export { CurrentDate };
