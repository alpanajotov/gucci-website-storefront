"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** A panel from the right edge. Esc, the backdrop and the close button dismiss it. */
export function Drawer({
  open,
  onClose,
  label,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  title?: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Never leave a modal open behind a page that Next.js has hidden.
  useEffect(() => {
    const dialog = ref.current;
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      // The close event arrives late; ignore it if the drawer has reopened.
      onClose={() => !ref.current?.open && onClose()}
      onClick={(event) => event.target === ref.current && onClose()}
      className="mr-0 ml-auto h-dvh max-h-none w-full max-w-md bg-paper p-0 text-ink backdrop:bg-scrim"
    >
      <div className="flex h-full flex-col">
        <div className="flex h-header shrink-0 items-center justify-between gap-4 px-gutter">
          <div className="type-heading">{title}</div>
          <button type="button" onClick={onClose} aria-label={`Close ${label.toLowerCase()}`} className="btn-icon -mr-3">
            <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.25" aria-hidden>
              <path d="M1 1l14 14M15 1L1 15" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
