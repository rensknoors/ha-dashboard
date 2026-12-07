import { ReactNode } from 'react';
import { BiCalendar, BiMap, BiRepeat, BiTime } from 'react-icons/bi';

import { Dialog } from '@/components/atoms/Dialog/Dialog';

import { EventDescription } from './EventDescription';
import { AgendaEvent } from './buildAgenda';

interface EventDialogProps {
  /** The event to show; null keeps the dialog closed. */
  event: AgendaEvent | null;
  title: string;
  onClose: () => void;
}

const Detail = ({
  icon,
  children,
}: {
  icon: ReactNode;
  children: ReactNode;
}) => (
  <div className="flex items-start gap-3">
    <span className="text-mist-muted mt-0.5 shrink-0">{icon}</span>
    <span className="min-w-0 break-words">{children}</span>
  </div>
);

export const EventDialog = ({ event, title, onClose }: EventDialogProps) => (
  <Dialog open={event !== null} title={title} onClose={onClose}>
    {event && (
      <>
        <div className="flex flex-col gap-2.5">
          <Detail icon={<BiTime size={18} />}>
            <span className="inline-block first-letter:uppercase">
              {event.detailWhen}
            </span>
          </Detail>
          {event.location && (
            <Detail icon={<BiMap size={18} />}>{event.location}</Detail>
          )}
          {event.calendar && (
            <Detail icon={<BiCalendar size={18} />}>{event.calendar}</Detail>
          )}
          {event.isRecurring && (
            <Detail icon={<BiRepeat size={18} />}>Terugkerend</Detail>
          )}
        </div>

        {event.description && (
          <div className="text-mist/80 min-h-0 overflow-y-auto border-t border-white/10 pt-5 leading-relaxed">
            <EventDescription description={event.description} />
          </div>
        )}
      </>
    )}
  </Dialog>
);
