import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly title: string;
  readonly subtitle?: string;
  readonly children: ReactNode;
}

/**
 * Accessible Dialog primitive:
 * - Locks body scroll while open
 * - Closes on Escape key or backdrop click
 * - Restores focus to the triggering element on unmount
 */
export function Modal({ isOpen, onClose, title, subtitle, children }: ModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fg-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#020214]/82 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#7CC4FA]/30 bg-[#080A2B] shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
        <header className="flex items-start justify-between gap-4 border-b border-[#7CC4FA]/15 px-6 py-5">
          <div>
            <h3
              id="fg-modal-title"
              className="text-xl font-bold text-[#E4F1FF] sm:text-2xl"
            >
              {title}
            </h3>
            {subtitle ? (
              <p className="mt-1 font-mono text-xs text-[#7CC4FA]">{subtitle}</p>
            ) : null}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg border border-[#7CC4FA]/20 p-2 text-[#9BB8DB] transition hover:border-[#E4F1FF]/40 hover:bg-[#7CC4FA]/10 hover:text-[#E4F1FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7CC4FA] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </header>
        <div className="overflow-y-auto px-6 py-6">{children}</div>
      </div>
    </div>
  );
}
