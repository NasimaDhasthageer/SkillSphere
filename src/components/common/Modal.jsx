import { X } from 'lucide-react';

export function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl border border-border-subtle bg-white p-6 shadow-xl dark:border-navy-light dark:bg-navy-dark">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-navy-dark dark:text-white">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-text-muted hover:bg-surface-soft hover:text-navy-dark dark:hover:bg-navy-light dark:hover:text-white"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
