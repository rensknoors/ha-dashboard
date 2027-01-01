import { clsx } from 'clsx';
import { useId, useState } from 'react';
import { BiChevronDown, BiSolidBatteryLow } from 'react-icons/bi';

import { LowBattery, useLowBatteries } from '@/hooks/useLowBatteries';

/** Sits in the bottom left corner, only while a battery needs replacing. */
export const LowBatteries = () => {
  const batteries = useLowBatteries();

  // Unmounting also closes the panel, so it can't pop up by itself next time.
  return batteries.length > 0 && <BatteryPanel batteries={batteries} />;
};

/** A small pill that grows out of the corner into the full list. */
const BatteryPanel = ({ batteries }: { batteries: LowBattery[] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const listId = useId();
  const noun = batteries.length === 1 ? 'batterij' : 'batterijen';

  const close = () => setIsOpen(false);

  return (
    <>
      {/* Catches the tap that closes the panel, so it doesn't switch a light. */}
      {isOpen && (
        <div
          data-testid="low-batteries-backdrop"
          className="fixed inset-0 z-30"
          onClick={close}
        />
      )}

      {/* The shadow is on the outside, as the panel itself is clipped. */}
      <div
        className={clsx(
          'pointer-events-none fixed bottom-6 left-6 z-30 transition-[filter] duration-300',
          isOpen && 'drop-shadow-[0_16px_32px_rgb(0_0_0/70%)]'
        )}
        onKeyDown={(event) => event.key === 'Escape' && close()}
      >
        {/* Always at full size; the clip shows only the pill while closed. */}
        <div
          className={clsx(
            'bg-surface-elevated pointer-events-auto flex w-88 flex-col transition-[clip-path] duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none',
            isOpen
              ? '[clip-path:inset(0_0_0_0_round_1.75rem)]'
              : '[clip-path:inset(calc(100%_-_2.75rem)_calc(100%_-_4rem)_0_0_round_1.375rem)]'
          )}
        >
          <ul
            id={listId}
            inert={!isOpen}
            className={clsx(
              'max-h-[calc(100vh-8rem)] divide-y divide-white/10 overflow-y-auto px-5 pt-3 transition-opacity duration-300 motion-reduce:transition-none',
              !isOpen && 'opacity-0'
            )}
          >
            {batteries.map(({ id, name, level }) => (
              <li
                key={id}
                className="flex items-center justify-between gap-4 py-3"
              >
                <span className="min-w-0 break-words">{name}</span>
                <span className="font-bold tabular-nums">{level}%</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={listId}
            aria-label={`${batteries.length} ${noun} bijna leeg`}
            className="focus-visible:ring-mist/40 flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full pr-4 pl-3 font-semibold focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset"
            onClick={() => setIsOpen(!isOpen)}
          >
            <BiSolidBatteryLow size={22} className="text-danger shrink-0" />
            <span className="tabular-nums">{batteries.length}</span>
            {/* Hidden while closed, or its first letter peeks into the pill. */}
            <span
              className={clsx(
                'transition-opacity duration-200 motion-reduce:transition-none',
                !isOpen && 'opacity-0'
              )}
            >
              {noun} bijna leeg
            </span>
            <BiChevronDown size={22} className="text-mist-muted ml-auto" />
          </button>
        </div>
      </div>
    </>
  );
};
