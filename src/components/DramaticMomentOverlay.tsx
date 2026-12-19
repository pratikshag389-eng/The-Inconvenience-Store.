import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import type { DramaticMoment } from '../types/store';
import { FaceSticker } from './ReactionStickers';

interface DramaticMomentOverlayProps {
  moment: DramaticMoment | null;
  onDismiss: () => void;
  onReveal?: () => void;
}

const CONFETTI_COLORS = ['#E9BE55', '#E88B78', '#73AAA0', '#FAF4EC', '#B7A0D0', '#A8B878'];

function ConfettiBurst() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 42 }, (_, idx) => ({
        id: idx,
        left: `${(idx * 2.4 + (idx % 5) * 1.3) % 100}%`,
        color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
        delay: `${(idx % 9) * 0.08}s`,
        duration: `${2.2 + (idx % 5) * 0.32}s`,
        width: idx % 3 === 0 ? 10 : 8,
        height: idx % 2 === 0 ? 16 : 9,
      })),
    []
  );

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[65] pointer-events-none overflow-hidden"
    >
      {pieces.map((p) => (
        <span
          key={p.id}
          className="animate-confetti-fall absolute top-0 rounded-[2px] border border-navy/25"
          style={
            {
              left: p.left,
              width: p.width,
              height: p.height,
              backgroundColor: p.color,
              '--confetti-delay': p.delay,
              '--confetti-dur': p.duration,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

/**
 * Brief, dismissible, high-drama reaction overlays with oversized Anton typography,
 * animated face stickers, and optional confetti bursts. Never freezes the site.
 */
export function DramaticMomentOverlay({
  moment,
  onDismiss,
  onReveal,
}: DramaticMomentOverlayProps) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setRevealed(false);
    if (!moment || moment.kind !== 'wait-for-it') return;
    const t = window.setTimeout(() => {
      setRevealed(true);
      onReveal?.();
    }, 1500);
    return () => window.clearTimeout(t);
  }, [moment, onReveal]);

  if (!moment) return null;

  const isWaiting = moment.kind === 'wait-for-it' && !revealed;
  const displayHeadline =
    moment.kind === 'wait-for-it' && revealed && moment.revealHeadline
      ? moment.revealHeadline
      : moment.headline;
  const displaySubline =
    moment.kind === 'wait-for-it' && revealed && moment.revealSubline
      ? moment.revealSubline
      : moment.subline;

  const cardToneClass =
    moment.tone === 'coral'
      ? 'bg-coral text-navy border-navy'
      : moment.tone === 'mustard'
        ? 'bg-mustard text-navy border-navy'
        : moment.tone === 'teal'
          ? 'bg-teal text-navy border-navy'
          : 'bg-navy text-cream border-cream';

  const kickerClass =
    moment.tone === 'navy'
      ? 'bg-mustard text-navy border-navy'
      : 'bg-navy text-cream border-navy';

  const animClass =
    moment.kind === 'invalid-coupon'
      ? 'animate-dramatic-shake'
      : moment.kind === 'wait-for-it' && revealed
        ? 'animate-stretch-pop'
        : 'animate-dramatic-slam';

  return (
    <>
      {moment.confetti && <ConfettiBurst />}
      <div
        key={`${moment.id}-${revealed ? 'rev' : 'init'}`}
        role="alertdialog"
        aria-live="assertive"
        onClick={onDismiss}
        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-navy/55 backdrop-blur-[2px] cursor-pointer"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`${animClass} ${cardToneClass} relative w-full max-w-xl border-4 rounded-2xl p-6 sm:p-9 shadow-[10px_10px_0_#172D50] text-center space-y-5 cursor-default`}
        >
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss dramatic reaction"
            className="absolute top-3.5 right-3.5 p-1.5 rounded-full bg-cream-light text-navy border-2 border-navy hover:bg-mustard transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex flex-col items-center gap-3">
            <span
              className={`${kickerClass} inline-block font-mono text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm border-2 -rotate-1`}
            >
              {isWaiting ? 'Dramatic Pause' : moment.kicker}
            </span>

            <div className="animate-sticker-pop">
              <FaceSticker
                expression={isWaiting ? 'suspicious' : moment.expression}
                size={96}
              />
            </div>
          </div>

          <h2 className="font-poster uppercase text-4xl sm:text-6xl leading-[0.98] tracking-wide">
            {displayHeadline}
          </h2>

          <p
            className={`text-sm sm:text-base font-medium max-w-md mx-auto leading-relaxed ${
              moment.tone === 'navy' ? 'text-cream/85' : 'text-navy/85'
            }`}
          >
            {displaySubline}
          </p>

          <div className="pt-1 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={onDismiss}
              className={`font-display text-xs sm:text-sm font-bold px-5 py-2.5 rounded-md border-2 transition-colors cursor-pointer ${
                moment.tone === 'navy'
                  ? 'bg-cream-light text-navy border-cream hover:bg-mustard'
                  : 'bg-navy text-cream border-navy hover:bg-cream-light hover:text-navy'
              }`}
            >
              {moment.kind === 'order-complete'
                ? 'Frame This Moment'
                : isWaiting
                  ? 'Skip Suspense'
                  : 'Okay Bro, Moving On'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
