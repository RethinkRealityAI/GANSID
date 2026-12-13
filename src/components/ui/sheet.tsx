'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * A modal on the native <dialog>: focus is trapped, Esc closes, focus goes
 * back to whatever opened it, and the page behind stops scrolling. Clicking
 * the dimmed backdrop closes it too.
 */
export function Sheet({
  open,
  onClose,
  labelledBy,
  children,
  className = '',
  variant = 'sheet',
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
  className?: string;
  variant?: 'sheet' | 'lightbox';
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.classList.add('dialog-open');
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onDialogClose = () => {
      document.documentElement.classList.remove('dialog-open');
      closeRef.current();
    };
    d.addEventListener('close', onDialogClose);
    return () => {
      d.removeEventListener('close', onDialogClose);
      document.documentElement.classList.remove('dialog-open');
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      className={`sheet ${variant === 'lightbox' ? 'lightbox' : ''}`}
      onClick={(e) => {
        // A click that lands on the dialog itself (not its panel) is the backdrop.
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      {open && <div className={`sheet-panel ${className}`}>{children}</div>}
    </dialog>
  );
}

export function CloseButton({ onClick, light = false, label = 'Close' }: { onClick: () => void; light?: boolean; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`grid size-11 shrink-0 place-items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
        light ? 'glass-dark text-white hover:bg-white/15 focus-visible:outline-white' : 'bg-ink/6 text-ink hover:bg-ink/12 focus-visible:outline-ink'
      }`}
    >
      <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <path d="m3.5 3.5 9 9M12.5 3.5l-9 9" />
      </svg>
    </button>
  );
}
