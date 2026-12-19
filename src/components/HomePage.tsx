import { ArrowRight, FlaskConical, Headphones, Info, ShoppingBag, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { TICKER_ITEMS } from '../data/siteContent';
import type { SoundEffectId } from '../lib/soundEffects';
import type { BotMood, PageId, Product } from '../types/store';
import { FakeButton, FragileButton } from './ChaoticButtons';
import { HeroSection } from './HeroSection';
import { ProductArtwork } from './ProductArtwork';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onAddToBag: (product: Product) => void;
  onOpenBot: () => void;
  onTriggerPopup: () => void;
  onTriggerChaosSite: () => void;
  onPlayEffect: (effect: SoundEffectId) => void;
  onBotSpeak: (message: string, mood: BotMood) => void;
  onBumpRage: (delta: number) => void;
  onNotify: (message: string, tone?: 'default' | 'warning' | 'success' | 'sass') => void;
}

export function HomePage({
  onNavigate,
  onAddToBag,
  onOpenBot,
  onTriggerPopup,
  onTriggerChaosSite,
  onPlayEffect,
  onBotSpeak,
  onBumpRage,
  onNotify,
}: HomePageProps) {
  const featured = [
    PRODUCTS[0],
    PRODUCTS.find((p) => p.id === 'sticker-pack') ?? PRODUCTS[1],
    PRODUCTS.find((p) => p.id === 'desk-mat') ?? PRODUCTS[2],
  ];
  const trending = [
    PRODUCTS.find((p) => p.id === 'attendance-hoodie') ?? PRODUCTS[3],
    PRODUCTS.find((p) => p.id === 'socks') ?? PRODUCTS[4],
    PRODUCTS.find((p) => p.id === 'planner') ?? PRODUCTS[5],
    PRODUCTS.find((p) => p.id === 'keychain') ?? PRODUCTS[6],
  ];

  return (
    <div className="w-full">
      {/* Dramatic Hero Section with "ENTER AT YOUR OWN RISK" */}
      <HeroSection
        onExploreProducts={() => onNavigate('shop')}
        onOpenBot={onOpenBot}
        onTriggerPopup={onTriggerPopup}
      />

      {/* Smooth scrolling announcement ticker in Navy Blue */}
      <div
        aria-label="Store announcements ticker"
        className="w-full bg-navy text-cream border-b-2 border-navy overflow-hidden py-3"
      >
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-10 font-mono text-xs tracking-wider uppercase"
            >
              <span className={idx % 2 === 0 ? 'text-mustard' : 'text-cream'}>
                {item}
              </span>
              <span aria-hidden="true" className="text-coral">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Welcome note from REGRET BOT */}
      <section className="w-full bg-cream-deep/60 border-b border-navy/15 py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="bg-cream-light border-2 border-navy rounded-xl p-6 sm:p-10 sticker-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="font-mono text-xs text-navy uppercase tracking-wider">
                Welcome Message · From Your Least Supportive Employee
              </p>
              <h2 className="font-dramatic text-3xl sm:text-5xl font-extrabold text-navy leading-[1.02]">
                &ldquo;Oh. Another customer. Welcome to the Problem.&rdquo;
              </h2>
              <p className="text-sm sm:text-base text-plum/80 max-w-2xl leading-relaxed">
                I am <span className="font-semibold text-navy">REGRET BOT</span>.
                My job is to stand in the corner and watch you navigate six pages
                of questionable design decisions just to buy absolutely nothing.
                Take your time. Or don&apos;t.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:flex-col gap-3">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-coral hover:bg-navy text-navy hover:text-cream-light border-2 border-navy sticker-shadow-sm font-display text-sm font-bold px-5 py-3.5 rounded-md transition-colors cursor-pointer"
              >
                <span>ENTER AT YOUR OWN RISK</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onOpenBot}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-cream hover:bg-mustard/50 text-navy border-2 border-navy font-display text-sm font-semibold px-5 py-3 rounded-md transition-colors cursor-pointer"
              >
                <span>Talk to Regret Bot</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="w-full bg-cream border-b border-navy/15 py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="font-mono text-xs text-mocha uppercase tracking-wider">
                Featured Regrets
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy">
                Objects our staff refuses to recommend
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex items-center gap-2 font-display text-sm font-semibold text-navy hover:text-coral-deep underline underline-offset-4 cursor-pointer self-start sm:self-auto"
            >
              <span>Visit The Shop (All {PRODUCTS.length})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featured.map((product) => (
              <article
                key={product.id}
                className="flex flex-col bg-cream-light border-2 border-navy rounded-xl overflow-hidden sticker-shadow transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] bg-cream-deep border-b-2 border-navy overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 font-mono text-[11px] font-semibold bg-mustard text-navy px-2 py-0.5 border border-navy rounded-sm">
                    {product.sticker}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-bold text-navy">
                        {product.name}
                      </h3>
                      <span className="font-mono font-semibold tabular-nums text-navy shrink-0">
                        ₹{product.price}
                      </span>
                    </div>
                    <p className="text-sm text-mocha">{product.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onAddToBag(product)}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-navy hover:bg-coral text-cream hover:text-navy border-2 border-navy py-2.5 px-4 rounded-md text-xs font-display font-semibold cursor-pointer transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Quick Regret</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('shop')}
                      className="border-2 border-navy bg-cream hover:bg-teal/40 text-navy px-3.5 py-2.5 rounded-md text-xs font-mono font-medium cursor-pointer transition-colors"
                    >
                      Inspect
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Unnecessary Purchases */}
      <section className="w-full paper-surface border-b border-navy/15 py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-10">
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-xs text-mocha uppercase tracking-wider">
              Trending Unnecessary Purchases
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy">
              What everyone else is pretending they needed
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trending.map((product) => (
              <div
                key={product.id}
                className="bg-cream-light border-2 border-navy rounded-xl p-4 flex flex-col justify-between gap-4 sticker-shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="w-20 aspect-[4/3] rounded-md overflow-hidden border border-navy bg-cream-deep shrink-0">
                    {product.artKey ? (
                      <ProductArtwork artKey={product.artKey} alt={product.imageAlt} />
                    ) : (
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] text-mocha">{product.code}</p>
                    <h3 className="font-display text-sm font-bold text-navy truncate">
                      {product.name}
                    </h3>
                    <p className="font-mono text-sm font-semibold tabular-nums text-navy mt-0.5">
                      ₹{product.price}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="w-full border border-navy/40 hover:border-navy hover:bg-mustard/40 rounded-md py-2 text-xs font-mono font-medium text-navy cursor-pointer transition-colors"
                >
                  Open in The Shop →
                </button>
              </div>
            ))}
          </div>

          {/* Playful Fragile & Fake Button Teaser */}
          <div className="bg-cream-light border-2 border-navy rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sticker-shadow">
            <div className="space-y-1.5 max-w-md">
              <p className="font-mono text-xs text-coral-deep uppercase tracking-wider">
                Handle With Zero Care
              </p>
              <h3 className="font-dramatic text-2xl sm:text-3xl font-extrabold text-navy">
                Buttons with trust issues.
              </h3>
              <p className="text-sm text-plum/80">
                Try breaking one, claiming a free disappointment, or letting
                &ldquo;Fix Website&rdquo; make things worse.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-3 lg:pt-0">
              <FragileButton
                mode="split"
                label="Click Carefully"
                brokenText="AREY BAAPRE! BUTTON GELA!"
                stickerText="MY BUTTON!"
                stickerExpression="crying"
                onPlayEffect={onPlayEffect}
                onBotSpeak={onBotSpeak}
                onBumpRage={onBumpRage}
                onNotify={onNotify}
              />
              <FakeButton
                kind="free-gift"
                onPlayEffect={onPlayEffect}
                onBotSpeak={onBotSpeak}
                onBumpRage={onBumpRage}
                onNotify={onNotify}
              />
              <FakeButton
                kind="fix-website"
                onTriggerChaosSite={onTriggerChaosSite}
                onPlayEffect={onPlayEffect}
                onBotSpeak={onBotSpeak}
                onBumpRage={onBumpRage}
                onNotify={onNotify}
              />
            </div>
          </div>

          {/* Explore Other Pages */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('support')}
              className="text-left bg-teal/25 hover:bg-teal/40 border-2 border-navy rounded-xl p-6 space-y-2 transition-colors cursor-pointer"
            >
              <Headphones className="w-6 h-6 text-navy" />
              <h3 className="font-display text-xl font-bold text-navy">
                Customer Support
              </h3>
              <p className="text-sm text-plum/80">
                Nobody knows anything. Chat with Regret Bot or demand the manager.
              </p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="text-left bg-lilac/30 hover:bg-lilac/45 border-2 border-navy rounded-xl p-6 space-y-2 transition-colors cursor-pointer"
            >
              <Info className="w-6 h-6 text-navy" />
              <h3 className="font-display text-xl font-bold text-navy">
                About Us
              </h3>
              <p className="text-sm text-plum/80">
                Meet our extremely confused CEO and our company timeline of mistakes.
              </p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('chaos')}
              className="text-left bg-mustard/35 hover:bg-mustard/55 border-2 border-navy rounded-xl p-6 space-y-2 transition-colors cursor-pointer"
            >
              <FlaskConical className="w-6 h-6 text-navy" />
              <h3 className="font-display text-xl font-bold text-navy flex items-center gap-2">
                <span>The Chaos Room</span>
                <Sparkles className="w-4 h-4" />
              </h3>
              <p className="text-sm text-plum/80">
                14 animated face stickers, mystery sound button, excuses &amp; luck test.
              </p>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
