import { X } from 'lucide-react';
import type { DramaticPopupData, ToastItem } from '../types/store';

interface ToastStackProps {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}

export function ToastStack({ toasts, onDismiss }: ToastStackProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-20 left-4 sm:bottom-22 sm:left-6 z-40 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] sm:w-auto pointer-events-none"
    >
      {toasts.map((toast) => {
        const bgClass =
          toast.tone === 'success'
            ? 'bg-olive text-plum'
            : toast.tone === 'warning'
              ? 'bg-coral text-plum'
              : toast.tone === 'sass'
                ? 'bg-mustard text-plum'
                : 'bg-plum text-cream';

        return (
          <div
            key={toast.id}
            className={`animate-toast-in pointer-events-auto flex items-start justify-between gap-3 px-4 py-3 rounded-lg border-2 border-plum sticker-shadow-sm text-xs sm:text-sm font-medium ${bgClass}`}
          >
            <span className="leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="opacity-70 hover:opacity-100 shrink-0 cursor-pointer pt-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

interface DramaticPopupProps {
  popup: DramaticPopupData | null;
  onClose: () => void;
  onPrimary: () => void;
}

export function DramaticPopup({ popup, onClose, onPrimary }: DramaticPopupProps) {
  if (!popup) return null;

  const headerBg =
    popup.tone === 'coral'
      ? 'bg-coral'
      : popup.tone === 'teal'
        ? 'bg-teal'
        : popup.tone === 'lilac'
          ? 'bg-lilac'
          : 'bg-mustard';

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/65 backdrop-blur-[1px]"
    >
      <div className="animate-modal-pop w-full max-w-md bg-cream-light border-2 border-navy rounded-xl overflow-hidden sticker-shadow">
        <div className={`${headerBg} border-b-2 border-navy px-5 py-3 flex items-center justify-between gap-3`}>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-navy">
            {popup.kicker}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close popup"
            className="text-navy hover:text-mocha p-0.5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <h3 className="font-poster uppercase text-3xl sm:text-4xl text-navy leading-[1.02] tracking-wide">
            {popup.title}
          </h3>
          <p className="text-sm text-plum/85 leading-relaxed">{popup.body}</p>
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={onPrimary}
              className="flex-1 bg-navy hover:bg-coral text-cream hover:text-navy border-2 border-navy font-display text-sm font-semibold px-4 py-2.5 rounded-md transition-colors cursor-pointer"
            >
              {popup.primaryLabel}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-cream hover:bg-cream-deep border-2 border-navy text-navy font-display text-sm font-semibold px-4 py-2.5 rounded-md transition-colors cursor-pointer"
            >
              {popup.secondaryLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface SecretModalProps {
  open: boolean;
  onClose: () => void;
}

export function SecretModal({ open, onClose }: SecretModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/70"
    >
      <div className="animate-modal-pop w-full max-w-md bg-cream-light border-2 border-navy rounded-xl overflow-hidden sticker-shadow">
        <div className="bg-lilac border-b-2 border-navy px-5 py-3 flex items-center justify-between">
          <span className="font-mono text-xs font-semibold text-navy uppercase tracking-wider">
            Secret Discovered · 5/5 Clicks
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close secret message"
            className="text-navy hover:text-mocha cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6 space-y-4 text-center">
          <h3 className="font-poster uppercase text-3xl text-navy leading-[1.05] tracking-wide">
            Congratulations! You found something useful. We are disappointed.
          </h3>
          <p className="text-sm text-mocha">
            Here is a completely real imaginary coupon code:{' '}
            <span className="font-mono font-bold text-navy">REGRET100</span>.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="w-full bg-mustard hover:bg-coral border-2 border-navy text-navy font-display text-sm font-bold px-4 py-2.5 rounded-md sticker-shadow-sm transition-colors cursor-pointer"
          >
            Back to being mildly annoyed
          </button>
        </div>
      </div>
    </div>
  );
}
