import { useState } from 'react';
import { ArrowDownRight, MessageSquare } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { FaceSticker } from './ReactionStickers';

interface HeroSectionProps {
  onExploreProducts: () => void;
  onOpenBot: () => void;
  onTriggerPopup: () => void;
}

export function HeroSection({
  onExploreProducts,
  onOpenBot,
  onTriggerPopup,
}: HeroSectionProps) {
  const [ctaHovered, setCtaHovered] = useState(false);

  const featuredHoodie = PRODUCTS[0];
  const featuredSocks = PRODUCTS.find((p) => p.id === 'socks') ?? PRODUCTS[1];
  const featuredTee = PRODUCTS.find((p) => p.id === 'tshirt') ?? PRODUCTS[2];

  return (
    <section
      id="home"
      className="w-full paper-surface border-b-2 border-navy/20 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left editorial headline column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs font-mono text-navy">
                <span>Editorial Issue 02</span>
                <span aria-hidden="true">·</span>
                <span>23 Unnecessary Goods</span>
                <span aria-hidden="true">·</span>
                <span>Pune &amp; Nowhere</span>
              </div>

              <div className="relative">
                <span className="hidden sm:inline-block font-note text-xl font-bold text-coral-deep -rotate-6 mb-1 select-none">
                  yes, this is actually a store...
                </span>
                <h1 className="font-dramatic text-[clamp(2.85rem,5.8vw,5.15rem)] leading-[0.96] font-extrabold tracking-tight text-navy">
                  Shopping made{' '}
                  <span className="inline-block font-poster uppercase tracking-wide text-coral-deep -rotate-1">
                    unnecessarily
                  </span>{' '}
                  complicated.
                </h1>
              </div>

              <p className="text-lg sm:text-xl text-plum/85 max-w-xl leading-relaxed">
                We sell things. You lose patience. Everybody wins. Explore 23
                fictional campus objects guarded by dramatic buttons, 14
                animated face stickers, and completely optional meme sound effects.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onExploreProducts}
                  onMouseEnter={() => setCtaHovered(true)}
                  onMouseLeave={() => setCtaHovered(false)}
                  className="inline-flex items-center gap-2 bg-navy hover:bg-coral text-cream-light hover:text-navy border-2 border-navy sticker-shadow font-display font-semibold text-sm sm:text-base px-6 py-3 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {ctaHovered
                      ? 'Seriously, turn back now'
                      : 'ENTER AT YOUR OWN RISK'}
                  </span>
                  <ArrowDownRight className="w-4 h-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={onOpenBot}
                  className="inline-flex items-center gap-2 text-sm font-medium text-navy hover:text-mocha underline underline-offset-4 decoration-teal decoration-2 px-3 py-2 cursor-pointer whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>Ask Regret Bot</span>
                </button>
              </div>
            </div>

            {/* Clean inline metadata strip */}
            <div className="pt-8 border-t border-navy/20 grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <p className="font-display text-2xl font-bold text-navy tabular-nums">
                  {PRODUCTS.length}
                </p>
                <p className="text-xs text-mocha mt-1">Questionable items</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-navy tabular-nums">
                  14
                </p>
                <p className="text-xs text-mocha mt-1">Reaction stickers</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-navy tabular-nums">
                  ₹0
                </p>
                <p className="text-xs text-mocha mt-1">Final checkout bill</p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={onTriggerPopup}
                  className="text-left group cursor-pointer"
                >
                  <p className="font-display text-2xl font-bold text-navy group-hover:text-coral-deep transition-colors tabular-nums">
                    100%
                  </p>
                  <p className="text-xs text-mocha underline decoration-dotted underline-offset-2 mt-1">
                    Zero refunds policy
                  </p>
                </button>
              </div>
            </div>
          </div>

          {/* Right editorial showcase collage */}
          <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[460px] lg:min-h-full">
            <div className="relative w-full h-full grid grid-cols-12 gap-4 items-stretch">
              <div className="col-span-8 flex flex-col">
                <div className="relative flex-1 min-h-[280px] rounded-xl overflow-hidden border-2 border-navy bg-navy sticker-shadow">
                  <img
                    src={featuredHoodie.image}
                    alt={featuredHoodie.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/95 via-navy/45 to-transparent p-4 sm:p-5">
                    <p className="font-mono text-[11px] text-mustard">
                      Featured Regret · {featuredHoodie.code}
                    </p>
                    <p className="font-display text-base sm:text-lg font-semibold text-cream-light">
                      {featuredHoodie.name} — ₹{featuredHoodie.price}
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-span-4 flex flex-col gap-4">
                <div className="flex-1 min-h-[135px] rounded-xl overflow-hidden border-2 border-navy bg-cream-deep">
                  <img
                    src={featuredSocks.image}
                    alt={featuredSocks.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-h-[135px] rounded-xl overflow-hidden border-2 border-navy bg-cream-deep">
                  <img
                    src={featuredTee.image}
                    alt={featuredTee.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Playful rotated reaction sticker + original face mascot */}
              <div
                style={{ '--sticker-rot': '-4deg' } as React.CSSProperties}
                className="animate-float-slow hidden sm:flex items-center gap-2 absolute -top-5 right-3 bg-mustard text-navy border-2 border-navy sticker-shadow-sm pl-3 pr-2 py-1.5 rounded-lg -rotate-3 pointer-events-none select-none"
              >
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wide leading-tight">
                    Aata kay pahije?
                  </p>
                  <p className="text-[10px] text-navy/80">Respectfully, why?</p>
                </div>
                <FaceSticker expression="side-eye" size={38} />
              </div>

              {/* Subtle hand-drawn SVG squiggle doodle */}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 28"
                className="hidden sm:block absolute -bottom-3 left-8 w-28 h-7 text-navy pointer-events-none"
                fill="none"
              >
                <path
                  d="M2 18C18 4 30 24 46 12C62 0 74 22 90 10C102 2 110 16 118 12"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
