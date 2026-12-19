import { useState } from 'react';
import { ArrowDownRight, MessageSquare } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';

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
  const featuredMug = PRODUCTS[1];
  const featuredNotebook = PRODUCTS[2];

  return (
    <section
      id="home"
      className="w-full paper-surface border-b border-plum/15 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left editorial headline column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs font-mono text-mocha">
                <span>Editorial Issue 02</span>
                <span aria-hidden="true">·</span>
                <span>Independent Inconvenience</span>
                <span aria-hidden="true">·</span>
                <span>Pune &amp; Nowhere</span>
              </div>

              <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] font-bold tracking-tight text-plum">
                Shopping made unnecessarily complicated.
              </h1>

              <p className="text-lg sm:text-xl text-plum/80 max-w-xl leading-relaxed">
                We sell things. You lose patience. Everybody wins. Browse six
                genuinely good-looking objects wrapped in deeply questionable
                interaction design.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onExploreProducts}
                  onMouseEnter={() => setCtaHovered(true)}
                  onMouseLeave={() => setCtaHovered(false)}
                  className="inline-flex items-center gap-2 bg-coral hover:bg-coral-deep text-plum hover:text-cream-light border-2 border-plum sticker-shadow font-display font-semibold text-sm sm:text-base px-6 py-3 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {ctaHovered
                      ? 'Proceed at your own risk'
                      : 'Browse Unnecessary Things'}
                  </span>
                  <ArrowDownRight className="w-4 h-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={onOpenBot}
                  className="inline-flex items-center gap-2 text-sm font-medium text-plum hover:text-mocha underline underline-offset-4 decoration-teal decoration-2 px-3 py-2 cursor-pointer whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>Ask Regret Bot</span>
                </button>
              </div>
            </div>

            {/* Clean inline metadata strip */}
            <div className="pt-8 border-t border-plum/15 grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <p className="font-display text-2xl font-bold text-plum tabular-nums">
                  06
                </p>
                <p className="text-xs text-mocha mt-1">Questionable items</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-plum tabular-nums">
                  ₹0
                </p>
                <p className="text-xs text-mocha mt-1">Final checkout bill</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-plum tabular-nums">
                  3 Steps
                </p>
                <p className="text-xs text-mocha mt-1">Of emotional audit</p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={onTriggerPopup}
                  className="text-left group cursor-pointer"
                >
                  <p className="font-display text-2xl font-bold text-plum group-hover:text-coral-deep transition-colors tabular-nums">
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
                <div className="relative flex-1 min-h-[280px] rounded-xl overflow-hidden border-2 border-plum bg-cream-deep sticker-shadow">
                  <img
                    src={featuredHoodie.image}
                    alt={featuredHoodie.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum/85 via-plum/35 to-transparent p-4 sm:p-5">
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
                <div className="flex-1 min-h-[135px] rounded-xl overflow-hidden border-2 border-plum bg-cream-deep">
                  <img
                    src={featuredMug.image}
                    alt={featuredMug.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-h-[135px] rounded-xl overflow-hidden border-2 border-plum bg-cream-deep">
                  <img
                    src={featuredNotebook.image}
                    alt={featuredNotebook.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Playful rotated reaction sticker */}
              <div
                style={{ '--sticker-rot': '-4deg' } as React.CSSProperties}
                className="animate-float-slow hidden sm:block absolute -top-4 right-6 bg-mustard text-plum border-2 border-plum sticker-shadow-sm px-3.5 py-2 rounded-sm -rotate-3 pointer-events-none select-none"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wide">
                  Aata kay pahije?
                </p>
              </div>

              {/* Subtle hand-drawn SVG squiggle doodle */}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 28"
                className="hidden sm:block absolute -bottom-3 left-8 w-28 h-7 text-teal pointer-events-none"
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
