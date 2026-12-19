import { X } from 'lucide-react';
import type { StickerExpression, StickerReaction } from '../types/store';

export interface StickerMeta {
  id: StickerExpression;
  label: string;
  bg: string;
  accent: string;
  defaultQuote: string;
  altQuote: string;
}

export const STICKER_COLLECTION: StickerMeta[] = [
  {
    id: 'shocked',
    label: 'Shocked',
    bg: '#E88B78',
    accent: '#FAF4EC',
    defaultQuote: 'AREY BAAPRE!',
    altQuote: 'Respectfully, WHAT?',
  },
  {
    id: 'crying',
    label: 'Crying',
    bg: '#73AAA0',
    accent: '#FAF4EC',
    defaultQuote: 'Bas kar bhai!',
    altQuote: 'Main toh thak gaya.',
  },
  {
    id: 'evil-grin',
    label: 'Evil Grin',
    bg: '#B7A0D0',
    accent: '#E9BE55',
    defaultQuote: 'Hehe. Welcome to checkout.',
    altQuote: 'No turning back now.',
  },
  {
    id: 'side-eye',
    label: 'Sarcastic Side-Eye',
    bg: '#E9BE55',
    accent: '#FAF4EC',
    defaultQuote: 'Bro, seriously?',
    altQuote: 'Yeh kya decision tha?',
  },
  {
    id: 'laughing',
    label: 'Laughing w/ Tears',
    bg: '#A8B878',
    accent: '#FAF4EC',
    defaultQuote: 'Not again!',
    altQuote: 'Budget left the chat.',
  },
  {
    id: 'confused',
    label: 'Confused',
    bg: '#B7A0D0',
    accent: '#FAF4EC',
    defaultQuote: 'KAY KARTOY RE?',
    altQuote: 'I have three questions.',
  },
  {
    id: 'deadpan',
    label: 'Deadpan',
    bg: '#E8D9C5',
    accent: '#754A40',
    defaultQuote: 'Wow. Groundbreaking.',
    altQuote: 'Okay sure, whatever.',
  },
  {
    id: 'celebration',
    label: 'Celebration',
    bg: '#A8B878',
    accent: '#E9BE55',
    defaultQuote: '₹0 legend unlocked!',
    altQuote: 'Party in the empty cart!',
  },
  {
    id: 'angry',
    label: 'Dramatic Angry',
    bg: '#E88B78',
    accent: '#E9BE55',
    defaultQuote: 'Thamba zara!',
    altQuote: 'Speak to my router!',
  },
  {
    id: 'suspicious',
    label: 'Suspicious',
    bg: '#E9BE55',
    accent: '#73AAA0',
    defaultQuote: 'Wait a second...',
    altQuote: 'Did that coupon work?',
  },
  {
    id: 'overexcited',
    label: 'Overexcited',
    bg: '#73AAA0',
    accent: '#E9BE55',
    defaultQuote: 'OOOH shiny regret!',
    altQuote: 'Best worst click today!',
  },
  {
    id: 'disappointed',
    label: 'Disappointed',
    bg: '#754A40',
    accent: '#F4E8D8',
    defaultQuote: 'Main toh thak gaya.',
    altQuote: 'Expected nothing, still sighed.',
  },
  {
    id: 'relieved',
    label: 'Relieved',
    bg: '#A8B878',
    accent: '#FAF4EC',
    defaultQuote: 'Phew! Wallet survived.',
    altQuote: 'Smart exit, honestly.',
  },
  {
    id: 'fainting',
    label: 'Dramatic Fainting',
    bg: '#B7A0D0',
    accent: '#E88B78',
    defaultQuote: 'DOKYALA TAAP!',
    altQuote: 'CEO ki halat kharab hai.',
  },
];

export const STICKER_MAP: Record<StickerExpression, StickerMeta> = STICKER_COLLECTION.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<StickerExpression, StickerMeta>
);

const NAVY = '#172D50';

interface FaceStickerProps {
  expression: StickerExpression;
  size?: number;
  className?: string;
}

/**
 * Original chunky die-cut vinyl face sticker illustration with thick #172D50 navy outlines.
 */
export function FaceSticker({ expression, size = 76, className = '' }: FaceStickerProps) {
  const meta = STICKER_MAP[expression] ?? STICKER_MAP.confused;
  const strokeLight = expression === 'disappointed' ? '#F4E8D8' : NAVY;

  const renderFeatures = () => {
    switch (expression) {
      case 'shocked':
        return (
          <>
            <path d="M25 27 Q32 21 39 27" stroke={NAVY} strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <path d="M51 27 Q58 21 65 27" stroke={NAVY} strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <circle cx="32" cy="39" r="7" fill="#FAF4EC" stroke={NAVY} strokeWidth="3.5" />
            <circle cx="32" cy="39" r="2.6" fill={NAVY} />
            <circle cx="58" cy="39" r="7" fill="#FAF4EC" stroke={NAVY} strokeWidth="3.5" />
            <circle cx="58" cy="39" r="2.6" fill={NAVY} />
            <ellipse cx="45" cy="59" rx="9" ry="11" fill={NAVY} />
            <path d="M40 64 Q45 60 50 64" stroke="#E88B78" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          </>
        );
      case 'crying':
        return (
          <>
            <path d="M24 31 L38 35" stroke={NAVY} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M66 31 L52 35" stroke={NAVY} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M26 42 Q32 36 38 42" stroke={NAVY} strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <path d="M52 42 Q58 36 64 42" stroke={NAVY} strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <path d="M28 45 L24 63 Q27 68 31 63 L31 45 Z" fill="#FAF4EC" stroke={NAVY} strokeWidth="2.5" />
            <path d="M59 45 L59 63 Q63 68 66 63 L62 45 Z" fill="#FAF4EC" stroke={NAVY} strokeWidth="2.5" />
            <path d="M35 61 Q45 50 55 61" stroke={NAVY} strokeWidth="4" fill="none" strokeLinecap="round" />
          </>
        );
      case 'evil-grin':
        return (
          <>
            <path d="M23 30 L39 36" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
            <path d="M67 30 L51 36" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
            <circle cx="32" cy="42" r="4" fill={NAVY} />
            <circle cx="58" cy="42" r="4" fill={NAVY} />
            <path d="M26 55 Q45 73 64 55 Q45 60 26 55 Z" fill="#FAF4EC" stroke={NAVY} strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M40 58 L40 64 M50 58 L50 64" stroke={NAVY} strokeWidth="2.5" />
          </>
        );
      case 'side-eye':
        return (
          <>
            <line x1="23" y1="30" x2="39" y2="30" stroke={NAVY} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M51 31 Q58 24 66 28" stroke={NAVY} strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <ellipse cx="32" cy="41" rx="7" ry="5" fill="#FAF4EC" stroke={NAVY} strokeWidth="3" />
            <circle cx="36" cy="41" r="2.8" fill={NAVY} />
            <ellipse cx="58" cy="41" rx="7" ry="5" fill="#FAF4EC" stroke={NAVY} strokeWidth="3" />
            <circle cx="62" cy="41" r="2.8" fill={NAVY} />
            <path d="M35 59 L56 56" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
          </>
        );
      case 'laughing':
        return (
          <>
            <path d="M25 39 L36 33 L36 42" stroke={NAVY} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M65 39 L54 33 L54 42" stroke={NAVY} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M22 44 C15 47 16 55 23 51 Z" fill="#73AAA0" stroke={NAVY} strokeWidth="2.5" />
            <path d="M68 44 C75 47 74 55 67 51 Z" fill="#73AAA0" stroke={NAVY} strokeWidth="2.5" />
            <path d="M27 52 Q45 73 63 52 Z" fill={NAVY} stroke={NAVY} strokeWidth="3" strokeLinejoin="round" />
            <path d="M35 61 Q45 55 55 61" stroke="#E88B78" strokeWidth="4" fill="none" strokeLinecap="round" />
          </>
        );
      case 'confused':
        return (
          <>
            <path d="M23 31 Q31 24 39 29" stroke={NAVY} strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <path d="M51 34 L66 28" stroke={NAVY} strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="32" cy="41" r="5" fill={NAVY} />
            <circle cx="58" cy="41" r="3.2" fill={NAVY} />
            <path d="M31 60 Q38 54 45 60 Q52 66 59 58" stroke={NAVY} strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <text x="64" y="23" fontSize="14" fontWeight="800" fill={NAVY} fontFamily="Space Grotesk, sans-serif">?</text>
          </>
        );
      case 'deadpan':
        return (
          <>
            <line x1="25" y1="38" x2="39" y2="38" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
            <line x1="51" y1="38" x2="65" y2="38" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
            <line x1="33" y1="58" x2="57" y2="58" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
          </>
        );
      case 'celebration':
        return (
          <>
            <path d="M24 39 Q31 29 38 39" stroke={NAVY} strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M52 39 Q59 29 66 39" stroke={NAVY} strokeWidth="4" fill="none" strokeLinecap="round" />
            <circle cx="23" cy="48" r="5" fill="#E88B78" opacity="0.7" />
            <circle cx="67" cy="48" r="5" fill="#E88B78" opacity="0.7" />
            <path d="M28 52 Q45 71 62 52 Z" fill="#FAF4EC" stroke={NAVY} strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M18 22 L21 15 L24 22 L30 24 L24 26 L21 32 L18 26 L12 24 Z" fill="#E9BE55" stroke={NAVY} strokeWidth="2" />
            <path d="M70 18 L72 13 L74 18 L79 20 L74 22 L72 27 L70 22 L65 20 Z" fill="#E88B78" stroke={NAVY} strokeWidth="2" />
          </>
        );
      case 'angry':
        return (
          <>
            <path d="M22 29 L39 38" stroke={NAVY} strokeWidth="4.5" strokeLinecap="round" />
            <path d="M68 29 L51 38" stroke={NAVY} strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="32" cy="44" r="3.6" fill={NAVY} />
            <circle cx="58" cy="44" r="3.6" fill={NAVY} />
            <path d="M31 62 Q45 50 59 62" stroke={NAVY} strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M64 16 L68 21 L73 17 M68 21 L67 27" stroke={NAVY} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        );
      case 'suspicious':
        return (
          <>
            <path d="M24 31 L39 35" stroke={NAVY} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M51 33 Q58 27 66 32" stroke={NAVY} strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <rect x="25" y="39" width="14" height="5" rx="2.5" fill="#FAF4EC" stroke={NAVY} strokeWidth="2.5" />
            <circle cx="35" cy="41.5" r="2" fill={NAVY} />
            <rect x="51" y="39" width="14" height="5" rx="2.5" fill="#FAF4EC" stroke={NAVY} strokeWidth="2.5" />
            <circle cx="61" cy="41.5" r="2" fill={NAVY} />
            <path d="M33 59 Q43 56 54 61" stroke={NAVY} strokeWidth="3.5" fill="none" strokeLinecap="round" />
          </>
        );
      case 'overexcited':
        return (
          <>
            <path d="M32 30 L34.5 36 L41 36.5 L36 40.5 L37.5 47 L32 43.5 L26.5 47 L28 40.5 L23 36.5 L29.5 36 Z" fill="#E9BE55" stroke={NAVY} strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M58 30 L60.5 36 L67 36.5 L62 40.5 L63.5 47 L58 43.5 L52.5 47 L54 40.5 L49 36.5 L55.5 36 Z" fill="#E9BE55" stroke={NAVY} strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M29 53 Q45 73 61 53 Z" fill="#FAF4EC" stroke={NAVY} strokeWidth="3.5" strokeLinejoin="round" />
          </>
        );
      case 'disappointed':
        return (
          <>
            <path d="M24 35 L39 31" stroke={strokeLight} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M66 35 L51 31" stroke={strokeLight} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M27 44 Q32 48 37 44" stroke={strokeLight} strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <path d="M53 44 Q58 48 63 44" stroke={strokeLight} strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <path d="M34 62 Q45 55 56 62" stroke={strokeLight} strokeWidth="3.5" fill="none" strokeLinecap="round" />
          </>
        );
      case 'relieved':
        return (
          <>
            <path d="M24 39 Q31 44 38 39" stroke={NAVY} strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <path d="M52 39 Q59 44 66 39" stroke={NAVY} strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <path d="M34 55 Q45 64 56 55" stroke={NAVY} strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <path d="M69 27 C72 20 75 27 72 30 C69 31 67 29 69 27 Z" fill="#FAF4EC" stroke={NAVY} strokeWidth="2.5" />
          </>
        );
      case 'fainting':
        return (
          <>
            <path d="M26 35 L36 45 M36 35 L26 45" stroke={NAVY} strokeWidth="3.8" strokeLinecap="round" />
            <path d="M54 35 L64 45 M64 35 L54 45" stroke={NAVY} strokeWidth="3.8" strokeLinecap="round" />
            <path d="M34 58 Q45 52 56 58" stroke={NAVY} strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <path d="M47 57 C47 67 57 67 55 57 Z" fill="#E88B78" stroke={NAVY} strokeWidth="2.5" strokeLinejoin="round" />
            <circle cx="20" cy="22" r="4" fill="#E9BE55" stroke={NAVY} strokeWidth="2" />
            <circle cx="71" cy="20" r="3" fill="#FAF4EC" stroke={NAVY} strokeWidth="2" />
          </>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 90 90"
      className={`shrink-0 select-none ${className}`}
      role="img"
      aria-label={`${meta.label} face sticker`}
    >
      {/* Die-cut cream rim */}
      <circle cx="45" cy="45" r="42" fill="#FAF4EC" stroke={NAVY} strokeWidth="2" />
      {/* Offset subtle inner shadow */}
      <circle cx="45" cy="45" r="36" fill={meta.bg} stroke={NAVY} strokeWidth="4" />
      {/* Top glossy highlight dot */}
      <path
        d="M27 21 Q34 15 44 15"
        stroke="#FAF4EC"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.65"
        fill="none"
      />
      {renderFeatures()}
    </svg>
  );
}

interface FloatingStickerPopupProps {
  reaction: StickerReaction | null;
  onDismiss: () => void;
}

/**
 * Appears temporarily near the bottom-right mascot OR peeks from the screen edge.
 */
export function FloatingStickerPopup({
  reaction,
  onDismiss,
}: FloatingStickerPopupProps) {
  if (!reaction) return null;

  if (reaction.isEdgePeek) {
    return (
      <div
        key={reaction.id}
        className="animate-edge-peek fixed top-36 right-0 z-30 flex items-center gap-2 pr-3 pl-2 py-2 bg-cream-light border-y-2 border-l-2 border-navy rounded-l-2xl shadow-[-4px_4px_0_#172D50] pointer-events-auto"
      >
        <FaceSticker expression={reaction.expression} size={56} />
        <div className="max-w-[150px] pr-1">
          <p className="font-display text-xs font-bold text-navy leading-tight">
            {reaction.quote}
          </p>
          <p className="font-mono text-[10px] text-mocha leading-tight mt-0.5">
            {reaction.caption}
          </p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss peeking sticker"
          className="text-navy/60 hover:text-navy cursor-pointer p-0.5"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div
      key={reaction.id}
      className="animate-sticker-pop fixed bottom-24 right-4 sm:right-8 z-30 pointer-events-none flex items-end gap-2 max-w-[330px]"
    >
      <div className="relative bg-cream-light border-2 border-navy rounded-xl px-3.5 py-2.5 sticker-shadow-sm">
        {reaction.comicWord && (
          <span className="animate-dramatic-slam absolute -top-5 -left-2 font-poster text-base tracking-wide uppercase bg-navy text-mustard px-2 py-0.5 rounded-sm border border-navy -rotate-3 whitespace-nowrap">
            {reaction.comicWord}
          </span>
        )}
        <p className="font-dramatic text-xs sm:text-sm font-extrabold text-navy leading-tight">
          {reaction.quote}
        </p>
        <p className="font-mono text-[10px] text-mocha mt-0.5 leading-snug">
          {reaction.caption}
        </p>
      </div>
      <FaceSticker expression={reaction.expression} size={70} className="animate-wiggle" />
    </div>
  );
}
