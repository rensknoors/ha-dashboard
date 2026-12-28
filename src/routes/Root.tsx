import { Outlet } from 'react-router-dom';

import { SideBar } from '@/components/organisms/Sidebar/Sidebar';

import { PersistentCar } from './Car/PersistentCar';

const Root = () => {
  return (
    <div className="flex h-[700px] max-h-screen w-screen justify-center gap-6 p-6">
      <SideBar />
      <div className="relative flex h-full w-full items-center">
        <Outlet />
        <PersistentCar />
      </div>
    </div>
  );
};

export { Root };
