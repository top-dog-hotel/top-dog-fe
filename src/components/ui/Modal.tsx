'use client';

import { useEffect, useRef, type ReactNode } from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  className: string;
  closeLabel: string;
  labelledBy?: string;
  label?: string;
  children: ReactNode;
}

/** Базовое модальное окно на нативном <dialog>: фокус, Esc и клик по фону закрывают. */
export function Modal({ open, onClose, className, closeLabel, labelledBy, label, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const openRef = useRef(open);

  useEffect(() => {
    openRef.current = open;
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Нативное событие close приходит и когда окно закрыли программно (переход к другому окну).
  // Сообщаем наверх только о закрытии пользователем (Esc), иначе сбросим только что открытое окно.
  const handleNativeClose = () => {
    if (openRef.current) onClose();
  };

  const handleBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target !== e.currentTarget) return;
    const r = e.currentTarget.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onClose();
  };

  return (
    <dialog ref={ref} className={className} aria-labelledby={labelledBy} aria-label={label} onClose={handleNativeClose} onClick={handleBackdrop}>
      <button type="button" className="close-dialog" aria-label={closeLabel} onClick={onClose}>
        ×
      </button>
      {open ? children : null}
    </dialog>
  );
}
