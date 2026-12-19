import { useState } from 'react';
import { X } from 'lucide-react';
import type { BotMood } from '../types/store';

import type { SoundEffectId } from '../lib/soundEffects';

interface RegretBotProps {
  open: boolean;
  mood: BotMood;
  message: string;
  bagCount: number;
  rageLevel: number;
  onToggle: () => void;
  onSpeak: (text: string, mood: BotMood) => void;
  onPlayEffect: (effect: SoundEffectId) => void;
}

function BotFace({ mood }: { mood: BotMood }) {
  const eyeLeft =
    mood === 'judging'
      ? <line x1="16" y1="21" x2="24" y2="21" stroke="#302633" strokeWidth="3" strokeLinecap="round" />
      : mood === 'shocked'
        ? <circle cx="20" cy="21" r="4" fill="#302633" />
        : mood === 'suspicious'
          ? <circle cx="22" cy="21" r="3" fill="#302633" />
          : <circle cx="20" cy="21" r="3" fill="#302633" />;

  const eyeRight =
    mood === 'judging'
      ? <line x1="36" y1="21" x2="44" y2="21" stroke="#302633" strokeWidth="3" strokeLinecap="round" />
      : mood === 'shocked'
        ? <circle cx="40" cy="21" r="4" fill="#302633" />
        : mood === 'suspicious'
          ? <circle cx="42" cy="21" r="3" fill="#302633" />
          : <circle cx="40" cy="21" r="3" fill="#302633" />;

  const mouth =
    mood === 'celebrating'
      ? <path d="M22 33 Q30 41 38 33" stroke="#302633" strokeWidth="3" fill="none" strokeLinecap="round" />
      : mood === 'shocked'
        ? <ellipse cx="30" cy="34" rx="5" ry="6" fill="#302633" />
        : mood === 'smug'
          ? <path d="M22 34 Q31 37 39 31" stroke="#302633" strokeWidth="3" fill="none" strokeLinecap="round" />
          : mood === 'judging'
            ? <line x1="22" y1="35" x2="38" y2="33" stroke="#302633" strokeWidth="3" strokeLinecap="round" />
            : <path d="M23 35 Q30 31 37 35" stroke="#302633" strokeWidth="3" fill="none" strokeLinecap="round" />;

  const bodyFill =
    mood === 'shocked'
      ? '#E88B78'
      : mood === 'celebrating'
        ? '#A8B878'
        : mood === 'judging'
          ? '#E9BE55'
          : '#73AAA0';

  return (
    <svg viewBox="0 0 60 54" className="w-11 h-10 shrink-0" aria-hidden="true">
      <line x1="30" y1="2" x2="30" y2="9" stroke="#302633" strokeWidth="3" strokeLinecap="round" />
      <circle cx="30" cy="4" r="3" fill="#E88B78" stroke="#302633" strokeWidth="2" />
      <rect
        x="6"
        y="9"
        width="48"
        height="38"
        rx="11"
        fill={bodyFill}
        stroke="#302633"
        strokeWidth="3"
      />
      <rect
        x="11"
        y="14"
        width="38"
        height="27"
        rx="7"
        fill="#FAF4EC"
        stroke="#302633"
        strokeWidth="2"
      />
      {eyeLeft}
      {eyeRight}
      {mouth}
    </svg>
  );
}

export function RegretBot({
  open,
  mood,
  message,
  bagCount,
  rageLevel,
  onToggle,
  onSpeak,
  onPlayEffect,
}: RegretBotProps) {
  const [bubbleDismissed, setBubbleDismissed] = useState(false);

  const handlePrompt = (kind: 'advice' | 'roast' | 'coupon' | 'why') => {
    setBubbleDismissed(false);
    if (kind === 'advice') {
      onSpeak('Close the tab. Go drink water. Still here? Fine, try the mug.', 'judging');
      onPlayEffect('cry');
    } else if (kind === 'roast') {
      if (bagCount === 0) {
        onSpeak('Your cart is empty. Honestly, the smartest move you have made all day.', 'smug');
        onPlayEffect('laugh');
      } else if (bagCount >= 3) {
        onSpeak(`You have ${bagCount} items. Budget? Never heard of her.`, 'shocked');
        onPlayEffect('laugh');
      } else {
        onSpeak(`${bagCount} item(s) in the bag and a ${rageLevel}% rage score. Iconic.`, 'suspicious');
        onPlayEffect('laugh');
      }
    } else if (kind === 'coupon') {
      onSpeak('Try REGRET100, WHYNOT, or NOREFUNDS. You still pay ₹0 at the end.', 'smug');
      onPlayEffect('pop');
    } else {
      onSpeak('They coded me with 400 lines of sarcasm and zero empathy. Aata bas pan kar!', 'bored');
      onPlayEffect('cry');
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5 max-w-[calc(100vw-2rem)]">
      {open ? (
        <div className="animate-modal-pop w-80 max-w-full bg-cream-light border-2 border-plum rounded-xl overflow-hidden sticker-shadow">
          <div className="bg-plum text-cream px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="font-mono text-xs font-semibold text-mustard uppercase tracking-wider">
                Regret Bot
              </span>
              <span className="font-mono text-[10px] text-cream/60">
                Mood: {mood}
              </span>
            </div>
            <button
              type="button"
              onClick={onToggle}
              aria-label="Close Regret Bot panel"
              className="text-cream/80 hover:text-mustard cursor-pointer p-0.5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-4">
            <div className="flex items-start gap-3">
              <BotFace mood={mood} />
              <div className="bg-cream border border-plum/30 rounded-lg p-3 text-xs text-plum leading-relaxed flex-1">
                {message}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handlePrompt('advice')}
                className="text-left px-3 py-2 rounded-md border border-plum/40 bg-cream hover:bg-mustard/50 text-xs font-medium text-plum transition-colors cursor-pointer"
              >
                Ask for advice
              </button>
              <button
                type="button"
                onClick={() => handlePrompt('roast')}
                className="text-left px-3 py-2 rounded-md border border-plum/40 bg-cream hover:bg-coral/40 text-xs font-medium text-plum transition-colors cursor-pointer"
              >
                Roast my cart
              </button>
              <button
                type="button"
                onClick={() => handlePrompt('coupon')}
                className="text-left px-3 py-2 rounded-md border border-plum/40 bg-cream hover:bg-teal/40 text-xs font-medium text-plum transition-colors cursor-pointer"
              >
                Coupon hint?
              </button>
              <button
                type="button"
                onClick={() => handlePrompt('why')}
                className="text-left px-3 py-2 rounded-md border border-plum/40 bg-cream hover:bg-lilac/40 text-xs font-medium text-plum transition-colors cursor-pointer"
              >
                Why are you like this?
              </button>
            </div>
          </div>
        </div>
      ) : (
        !bubbleDismissed && (
          <div className="hidden sm:flex items-center gap-2 max-w-[260px] bg-cream-light border-2 border-plum rounded-lg px-3 py-2 sticker-shadow-sm">
            <p className="text-xs text-plum leading-snug">{message}</p>
            <button
              type="button"
              onClick={() => setBubbleDismissed(true)}
              aria-label="Hide Regret Bot message"
              className="text-mocha hover:text-plum shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )
      )}

      <button
        type="button"
        onClick={() => {
          setBubbleDismissed(false);
          onToggle();
        }}
        aria-expanded={open}
        aria-label={open ? 'Minimize Regret Bot' : 'Open Regret Bot'}
        className="inline-flex items-center gap-2 bg-cream-light hover:bg-mustard border-2 border-plum rounded-full pl-2.5 pr-4 py-1.5 sticker-shadow-sm transition-colors cursor-pointer"
      >
        <BotFace mood={mood} />
        <span className="font-mono text-xs font-semibold text-plum whitespace-nowrap">
          REGRET BOT
        </span>
      </button>
    </div>
  );
}
