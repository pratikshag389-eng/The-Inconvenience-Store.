import { AlertTriangle, X } from 'lucide-react';

export interface GlitchErrorBanner {
  id: number;
  code: string;
  title: string;
  detail: string;
}

export const GLITCH_MESSAGES: Array<Omit<GlitchErrorBanner, 'id'>> = [
  {
    code: 'ERR_404_PATIENCE',
    title: 'Server sighed too loudly.',
    detail: 'One product photo pretended to break for dramatic effect. Relax, it is back.',
  },
  {
    code: 'IMG_MOOD_SWING',
    title: 'Product image stepped out for chai.',
    detail: 'Returning in 1.2 seconds because our manager stared at it.',
  },
  {
    code: 'CSS_INTERN_ALERT',
    title: 'Someone bumped the styling cable.',
    detail: 'Nothing is actually broken. We just enjoy mild chaos.',
  },
  {
    code: 'WARN_099_REGRET',
    title: 'Cart confidence dropped to 12%.',
    detail: 'All items are still safely inside your bag. Unfortunately.',
  },
];

/**
 * Original broken-image illustration displayed momentarily during glitch flickers.
 */
export function BrokenImageIcon({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 68"
      className={className}
      role="img"
      aria-label="Temporary fake broken image icon"
    >
      <rect
        x="4"
        y="4"
        width="72"
        height="58"
        rx="8"
        fill="#FAF4EC"
        stroke="#172D50"
        strokeWidth="4"
        strokeDasharray="8 4"
      />
      <path
        d="M16 48 L30 32 L40 42 L50 28 L64 48 Z"
        fill="#E88B78"
        stroke="#172D50"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="28" cy="20" r="6" fill="#E9BE55" stroke="#172D50" strokeWidth="3" />
      <path
        d="M42 2 L36 22 L46 26 L34 64"
        stroke="#172D50"
        strokeWidth="4.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface SystemGlitchAlertProps {
  glitch: GlitchErrorBanner | null;
  onDismiss: () => void;
}

export function SystemGlitchAlert({ glitch, onDismiss }: SystemGlitchAlertProps) {
  if (!glitch) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-modal-pop fixed top-36 left-4 sm:left-8 z-40 max-w-sm w-[calc(100vw-2rem)] bg-cream-light border-2 border-navy rounded-xl overflow-hidden sticker-shadow"
    >
      <div className="bg-coral border-b-2 border-navy px-4 py-2 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-navy">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
          <span>{glitch.code}</span>
        </span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss fake system error"
          className="text-navy hover:text-cream-light cursor-pointer p-0.5"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="p-4 flex items-start gap-3">
        <BrokenImageIcon className="w-12 h-11 shrink-0" />
        <div className="space-y-1 min-w-0">
          <p className="font-display text-sm font-bold text-navy leading-tight">
            {glitch.title}
          </p>
          <p className="text-xs text-mocha leading-snug">{glitch.detail}</p>
        </div>
      </div>
    </div>
  );
}
