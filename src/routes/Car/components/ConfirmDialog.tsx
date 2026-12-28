import { ReactNode } from 'react';

import { Dialog } from '@/components/atoms/Dialog/Dialog';

interface ConfirmDialogProps {
  open: boolean;
  title: ReactNode;
  description: ReactNode;
  confirmLabel: string;
  onConfirm: () => void;
  onClose: () => void;
}

export const ConfirmDialog = ({
  open,
  title,
  description,
  confirmLabel,
  onConfirm,
  onClose,
}: ConfirmDialogProps) => (
  <Dialog
    open={open}
    title={title}
    subtitle={description}
    onClose={onClose}
    className="w-[26rem]"
  >
    <div className="grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={onClose}
        className="bg-surface-elevated text-mist h-14 cursor-pointer rounded-2xl text-lg font-semibold active:scale-[0.98]"
      >
        Annuleren
      </button>
      <button
        type="button"
        onClick={() => {
          onConfirm();
          onClose();
        }}
        className="bg-nav-active text-ink h-14 cursor-pointer rounded-2xl text-lg font-semibold active:scale-[0.98]"
      >
        {confirmLabel}
      </button>
    </div>
  </Dialog>
);
