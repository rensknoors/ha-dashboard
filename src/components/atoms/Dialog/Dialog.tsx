import { clsx } from 'clsx';
import { ReactNode, useEffect, useRef } from 'react';
import { BiX } from 'react-icons/bi';

interface DialogProps {
  open: boolean;
  title: ReactNode;
  /** Small line under the title. */
  subtitle?: ReactNode;
  onClose: () => void;
  className?: string;
  children: ReactNode;
}

export const Dialog = ({
  open,
  title,
  subtitle,
  onClose,
  className,
  children,
}: DialogProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // The native dialog brings the backdrop, focus trap and Escape handling,
  // but it only opens as a modal through its own method.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      // A tap on the backdrop lands on the dialog element itself.
      onClick={(click) => {
        if (click.target === click.currentTarget) {
          onClose();
        }
      }}
      className={clsx(
        'rounded-bento border-surface-border bg-surface text-mist m-auto w-[32rem] max-w-[calc(100vw-3rem)] border p-0 shadow-[0_32px_64px_-24px_rgb(0_0_0/80%)] backdrop:bg-black/60 backdrop:backdrop-blur-sm',
        className
      )}
    >
      {open && (
        <div className="flex max-h-[calc(100vh-6rem)] flex-col gap-5 p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 flex-col gap-1">
              <h2 className="text-2xl leading-tight font-bold tracking-tight">
                {title}
              </h2>
              {subtitle && (
                <div className="text-mist-muted text-base">{subtitle}</div>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Sluiten"
              className="bg-surface-elevated text-mist-muted -mt-1 -mr-1 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors active:bg-white/15"
            >
              <BiX size={24} />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
};
