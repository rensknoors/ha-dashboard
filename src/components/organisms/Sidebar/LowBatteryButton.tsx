import { useState } from 'react';
import { BiSolidBatteryLow } from 'react-icons/bi';

import { Badge } from '@/components/atoms/Badge/Badge';
import { Dialog } from '@/components/atoms/Dialog/Dialog';
import { LowBattery, useLowBatteries } from '@/hooks/useLowBatteries';

/** Only there when a battery needs replacing; a tap shows which ones. */
export const LowBatteryButton = () => {
  const batteries = useLowBatteries();

  // Unmounting also closes the list, so it can't pop up by itself next time.
  return batteries.length > 0 && <BatteryList batteries={batteries} />;
};

const BatteryList = ({ batteries }: { batteries: LowBattery[] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const noun = batteries.length === 1 ? 'batterij' : 'batterijen';

  return (
    <>
      <button
        type="button"
        aria-label={`${batteries.length} ${noun} bijna leeg`}
        className="text-danger focus-visible:ring-mist/40 relative flex size-11 cursor-pointer items-center justify-center rounded-2xl focus-visible:ring-2 focus-visible:outline-none"
        onClick={() => setIsOpen(true)}
      >
        <BiSolidBatteryLow size={24} />
        <Badge
          text={String(batteries.length)}
          className="bg-danger absolute -top-1 -right-1 text-white"
        />
      </button>

      <Dialog
        open={isOpen}
        title="Batterijen bijna leeg"
        onClose={() => setIsOpen(false)}
      >
        <ul className="min-h-0 divide-y divide-white/10 overflow-y-auto">
          {batteries.map(({ id, name, level }) => (
            <li
              key={id}
              className="flex items-center justify-between gap-4 py-3 text-lg"
            >
              <span className="min-w-0 break-words">{name}</span>
              <span className="font-bold tabular-nums">{level}%</span>
            </li>
          ))}
        </ul>
      </Dialog>
    </>
  );
};
