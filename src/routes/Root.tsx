import { Outlet, useLocation } from 'react-router-dom';

import { SideBar } from '@/components/organisms/Sidebar/Sidebar';
import { GuestScan } from '@/party/GuestScan';
import { PartyOverlay } from '@/party/PartyOverlay';
import { usePartyPhase } from '@/party/usePartyPhase';
import { useTvDelay } from '@/party/useTvDelay';

import { PersistentCar } from './Car/PersistentCar';
import { ROUTES } from './routes';

const Root = () => {
  useTvDelay();
  const { level } = usePartyPhase();
  // The car has real controls, so that screen stays sober.
  const isCar = useLocation().pathname === ROUTES.CAR;

  return (
    <>
      <div
        className="flex h-[700px] max-h-screen w-screen justify-center gap-6 p-6"
        data-drunk={level > 0 && !isCar ? level : undefined}
      >
        <SideBar />
        <div className="relative flex h-full w-full items-center">
          <Outlet />
          <PersistentCar />
        </div>
      </div>
      {!isCar && <GuestScan />}
      <PartyOverlay />
    </>
  );
};

export { Root };
