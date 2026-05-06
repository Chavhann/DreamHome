import React, { useEffect } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

const ModalShell = ({ open, onClose, title, description, label, maxWidth = 'max-w-3xl', children }) => {
  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const originalOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const hasHeader = Boolean(title || description);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-slate-900/30" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={label || title || 'Dialog'}
        className={`modal-panel relative z-10 w-full ${maxWidth}`}
      >
        {hasHeader ? (
          <div className="flex items-start justify-between gap-4 border-b border-[color:var(--dh-border)] px-6 py-5">
            <div>
              {title && <h2 className="text-xl font-semibold text-[color:var(--dh-ink)]">{title}</h2>}
              {description && <p className="mt-2 text-sm text-[color:var(--dh-muted)]">{description}</p>}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[color:var(--dh-border)] text-[color:var(--dh-muted)] transition hover:bg-slate-50 hover:text-[color:var(--dh-ink)]"
            >
              <XMarkIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[color:var(--dh-border)] bg-white text-[color:var(--dh-muted)] transition hover:bg-slate-50 hover:text-[color:var(--dh-ink)]"
          >
            <XMarkIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        <div className={hasHeader ? 'p-6' : 'p-6 pt-14'}>{children}</div>
      </div>
    </div>
  );
};

export default ModalShell;
