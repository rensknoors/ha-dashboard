import { Outlet, useLocation } from 'react-router-dom';

import { SideBar } from '@/components/organisms/Sidebar/Sidebar';
import { PartyBackdrop } from '@/party/PartyBackdrop';
import { PartyOverlay } from '@/party/PartyOverlay';
import { PartyPauseButton } from '@/party/PartyPauseButton';
import { useResumePartyAfterSleep } from '@/party/partyPause';
import { usePartyPhase } from '@/party/usePartyPhase';
import { useTvDelay } from '@/party/useTvDelay';

import { PersistentCar } from './Car/PersistentCar';
import { ROUTES } from './routes';

const Root = () => {
  useTvDelay();
  useResumePartyAfterSleep();
  const { kind, level } = usePartyPhase();
  // The car has real controls, so that screen stays sober.
  const isCar = useLocation().pathname === ROUTES.CAR;

  return (
    <>
      {!isCar && <PartyBackdrop />}
      <div
        className="flex h-[700px] max-h-screen w-screen justify-center gap-6 p-6"
        data-party={isCar ? undefined : kind}
        data-drunk={level > 0 && !isCar ? level : undefined}
      >
        <SideBar />
        <div className="relative flex h-full w-full items-center">
          <Outlet />
          <PersistentCar />
        </div>
      </div>
      {!isCar && <PartyPauseButton />}
      <PartyOverlay />
    </>
  );
};

export { Root };
