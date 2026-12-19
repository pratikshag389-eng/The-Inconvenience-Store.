import { useMemo, useState } from 'react';
import { AlertTriangle, Package, RotateCcw, ShoppingBag, Shuffle } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { BrokenImageIcon } from './GlitchSystem';
import { ProductArtwork } from './ProductArtwork';
import { FaceSticker } from './ReactionStickers';
import type {
  AvailabilityStatus,
  MoodTag,
  PriceFilter,
  Product,
  ProductCategory,
  SortOption,
} from '../types/store';

interface ProductsSectionProps {
  quantities: Record<string, number>;
  glitchActive?: boolean;
  onAddToBag: (product: Product) => void;
  onFilterChaos: (message: string, rageBump?: number) => void;
}

const SORT_NOTES: Record<SortOption, string> = {
  default: 'Default order. Chosen by rolling an imaginary die.',
  'least-popular': 'Starting with the item our own team ignores most.',
  'most-confusing': 'Highest confusion score first. You asked for this.',
  regret: 'Ranked by post-purchase sigh intensity.',
  'alpha-backwards': 'Because A to Z was far too helpful.',
  'emotional-damage': 'Maximum drama, neatly sorted from top left.',
};

interface ProductCardProps {
  product: Product;
  inBagQty: number;
  index: number;
  glitchActive: boolean;
  onAddToBag: (product: Product) => void;
}

function ProductCard({ product, inBagQty, index, glitchActive, onAddToBag }: ProductCardProps) {
  const [stage, setStage] = useState<'idle' | 'confirm' | 'loading'>('idle');
  const [hovered, setHovered] = useState(false);
  const [progress, setProgress] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [cardGlitching, setCardGlitching] = useState(false);

  const subtleOffset =
    index % 3 === 1 ? 'lg:translate-y-4' : index % 3 === 2 ? 'lg:translate-y-1' : '';

  const isNavy = Boolean(product.featuredNavy);
  const showFakeBroken = cardGlitching || (glitchActive && index % 4 === 1);

  const handleImagePeekGlitch = () => {
    if (cardGlitching) return;
    setCardGlitching(true);
    window.setTimeout(() => setCardGlitching(false), 1150);
  };

  const handleAction = () => {
    if (stage === 'loading') return;

    if (stage === 'idle') {
      setStage('confirm');
      return;
    }

    setStage('loading');
    setProgress(18);
    window.setTimeout(() => setProgress(56), 200);
    window.setTimeout(() => setProgress(88), 450);
    window.setTimeout(() => {
      setProgress(100);
      onAddToBag(product);
      setStage('idle');
      setProgress(0);
      setJustAdded(true);
      window.setTimeout(() => setJustAdded(false), 1800);
    }, 680);
  };

  let buttonText = 'Add to Bag';
  if (stage === 'idle' && hovered) {
    buttonText = 'Why do you want this?';
  } else if (stage === 'confirm') {
    buttonText = 'Are you emotionally prepared?';
  } else if (stage === 'loading') {
    buttonText = `${progress}% — Holding...`;
  }

  return (
    <article
      className={`group flex flex-col border-2 border-navy rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-1 sticker-shadow ${
        isNavy ? 'bg-navy text-cream' : 'bg-cream-light text-plum'
      } ${showFakeBroken ? 'animate-glitch' : ''} ${subtleOffset}`}
    >
      {/* Image or studio mockup frame */}
      <button
        type="button"
        onClick={handleImagePeekGlitch}
        title="Click to pretend this photo broke"
        className="relative aspect-[4/3] w-full bg-cream-deep overflow-hidden border-b-2 border-navy block text-left cursor-pointer"
      >
        {product.artKey ? (
          <ProductArtwork artKey={product.artKey} alt={product.imageAlt} />
        ) : !imgError ? (
          <img
            src={product.image}
            alt={product.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-cream-deep text-navy">
            <Package className="w-10 h-10 mb-2 opacity-70" />
            <p className="font-display font-semibold text-base">{product.name}</p>
            <p className="font-mono text-xs text-mocha mt-1">{product.code}</p>
          </div>
        )}

        {showFakeBroken && (
          <div className="absolute inset-0 bg-cream-light/95 flex flex-col items-center justify-center gap-2 p-4 text-center z-10">
            <BrokenImageIcon className="w-14 h-12" />
            <p className="font-mono text-[11px] font-bold text-navy">
              IMG_404: Brief coffee break
            </p>
            <p className="text-[10px] text-mocha">Reloading photo dramatically...</p>
          </div>
        )}

        {/* Single crisp editorial sticker */}
        <span
          className="absolute top-3 left-3 font-mono text-[11px] font-semibold px-2.5 py-1 rounded-sm border border-navy shadow-[2px_2px_0_#172D50]"
          style={{
            backgroundColor:
              product.accentHex === '#302633' ? '#E9BE55' : product.accentHex,
            color: '#172D50',
          }}
        >
          {product.sticker}
        </span>

        {inBagQty > 0 && (
          <span className="absolute bottom-3 right-3 font-mono text-[11px] font-semibold tabular-nums bg-navy text-mustard border border-cream-light px-2.5 py-1 rounded-sm">
            In bag: {inBagQty}
          </span>
        )}
      </button>

      {/* Content */}
      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-5">
        <div className="space-y-3">
          <div
            className={`flex items-center justify-between gap-2 text-xs ${
              isNavy ? 'text-mustard' : 'text-mocha'
            }`}
          >
            <span className="font-mono">{product.code}</span>
            <span>{product.category}</span>
          </div>

          <div className="flex items-start justify-between gap-3">
            <h3
              className={`font-display text-xl font-bold leading-snug ${
                isNavy ? 'text-cream' : 'text-navy'
              }`}
            >
              {product.name}
            </h3>
            <span
              className={`font-mono text-lg font-semibold tabular-nums shrink-0 ${
                isNavy ? 'text-mustard' : 'text-navy'
              }`}
            >
              ₹{product.price}
            </span>
          </div>

          <p
            className={`text-sm leading-relaxed ${
              isNavy ? 'text-cream/90' : 'text-plum/85'
            }`}
          >
            {product.description}
          </p>

          <p
            className={`text-xs leading-relaxed ${
              isNavy ? 'text-cream/70' : 'text-mocha'
            }`}
          >
            {product.longNote}
          </p>

          <div
            className={`pt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs border-t ${
              isNavy
                ? 'text-cream/75 border-cream/15'
                : 'text-plum/70 border-navy/10'
            }`}
          >
            <span>{product.badge}</span>
            <span aria-hidden="true">·</span>
            <span>{product.availability}</span>
            <span aria-hidden="true">·</span>
            <span>Mood: {product.mood}</span>
          </div>
        </div>

        {/* Multi-step Add to Bag with mini reaction sticker pop */}
        <div className="relative space-y-2 pt-1">
          {justAdded && (
            <div className="animate-sticker-pop pointer-events-none absolute -top-12 right-2 flex items-center gap-1 bg-mustard border-2 border-navy rounded-lg px-2 py-1 sticker-shadow-sm z-20">
              <FaceSticker expression={inBagQty > 1 ? 'laughing' : 'shocked'} size={30} />
              <span className="font-mono text-[10px] font-bold text-navy whitespace-nowrap">
                {inBagQty > 1 ? 'Not again!' : 'AREY BAAPRE!'}
              </span>
            </div>
          )}

          <button
            type="button"
            disabled={stage === 'loading'}
            onClick={handleAction}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className={`relative w-full py-3 px-4 rounded-md border-2 font-display text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer overflow-hidden ${
              stage === 'confirm'
                ? 'bg-mustard text-navy border-navy hover:bg-coral'
                : stage === 'loading'
                  ? 'bg-cream-deep text-navy border-navy cursor-wait'
                  : hovered
                    ? 'bg-coral text-navy border-navy'
                    : isNavy
                      ? 'bg-cream-light text-navy border-cream-light hover:bg-mustard'
                      : 'bg-navy text-cream border-navy hover:bg-mocha'
            }`}
          >
            {stage === 'loading' && (
              <span
                className="absolute inset-y-0 left-0 bg-teal/55 transition-all duration-200"
                style={{ width: `${progress}%` }}
                aria-hidden="true"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-2">
              {showFakeBroken ? (
                <AlertTriangle className="w-4 h-4 shrink-0 text-coral-deep" />
              ) : (
                <ShoppingBag className="w-4 h-4 shrink-0" />
              )}
              <span>{buttonText}</span>
            </span>
          </button>

          <div className="min-h-[18px] flex items-center justify-between gap-2 text-[11px] font-mono">
            {stage === 'loading' ? (
              <span className={isNavy ? 'text-mustard truncate' : 'text-teal-deep truncate'}>
                {product.loadingMessage}
              </span>
            ) : stage === 'confirm' ? (
              <>
                <span className={isNavy ? 'text-cream/85' : 'text-mocha'}>
                  Click again to commit.
                </span>
                <button
                  type="button"
                  onClick={() => setStage('idle')}
                  className={`underline cursor-pointer shrink-0 ${
                    isNavy ? 'text-mustard hover:text-coral' : 'text-navy hover:text-coral-deep'
                  }`}
                >
                  Never mind
                </button>
              </>
            ) : (
              <span className={isNavy ? 'text-cream/60' : 'text-plum/55'}>
                {inBagQty > 0
                  ? 'Still confident about this?'
                  : 'Double-confirmation required.'}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProductsSection({
  quantities,
  glitchActive = false,
  onAddToBag,
  onFilterChaos,
}: ProductsSectionProps) {
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [availabilityFilter, setAvailabilityFilter] = useState<'all' | AvailabilityStatus>('all');
  const [moodFilter, setMoodFilter] = useState<'all' | MoodTag>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | ProductCategory>('all');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [recommended, setRecommended] = useState<Product | null>(null);

  const pickRandomRecommendation = () => {
    const pool = recommended
      ? PRODUCTS.filter((p) => p.id !== recommended.id)
      : PRODUCTS;
    const choice = pool[Math.floor(Math.random() * pool.length)];
    setRecommended(choice);
    onFilterChaos(`We randomly blamed "${choice.name}" on your destiny.`, 3);
  };

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter((product) => {
      if (priceFilter === 'between' && (product.price < 250 || product.price > 700)) {
        return false;
      }
      if (priceFilter === 'too-much' && product.price < 500) {
        return false;
      }
      if (priceFilter === 'suspicious' && product.price >= 400) {
        return false;
      }
      if (availabilityFilter !== 'all' && product.availability !== availabilityFilter) {
        return false;
      }
      if (moodFilter !== 'all' && product.mood !== moodFilter) {
        return false;
      }
      if (categoryFilter !== 'all' && product.category !== categoryFilter) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'least-popular':
        sorted.sort((a, b) => a.popularityRank - b.popularityRank);
        break;
      case 'most-confusing':
        sorted.sort((a, b) => b.confusionScore - a.confusionScore);
        break;
      case 'regret':
        sorted.sort((a, b) => b.regretScore - a.regretScore);
        break;
      case 'alpha-backwards':
        sorted.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'emotional-damage':
        sorted.sort(
          (a, b) =>
            b.emotionalDamage +
            ((b.price + shuffleSeed * 37) % 5) -
            (a.emotionalDamage + ((a.price + shuffleSeed * 37) % 5))
        );
        break;
      default:
        break;
    }

    return sorted;
  }, [sortBy, priceFilter, availabilityFilter, moodFilter, categoryFilter, shuffleSeed]);

  const hasActiveFilter =
    sortBy !== 'default' ||
    priceFilter !== 'all' ||
    availabilityFilter !== 'all' ||
    moodFilter !== 'all' ||
    categoryFilter !== 'all';

  const resetFilters = () => {
    setSortBy('default');
    setPriceFilter('all');
    setAvailabilityFilter('all');
    setMoodFilter('all');
    setCategoryFilter('all');
    onFilterChaos('Filters cleared. Now everything is back in your way.', 2);
  };

  return (
    <section
      id="products"
      className="w-full bg-cream border-b border-plum/15 py-14 lg:py-20"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs text-mocha uppercase tracking-wider">
              Page 02 · The Shop — Things You Absolutely Don&apos;t Need
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-plum">
              {PRODUCTS.length} campus essentials you definitely did not wake up needing.
            </h1>
          </div>
          <div className="flex flex-col items-start lg:items-end gap-3">
            <p className="text-sm sm:text-base text-plum/75 max-w-md lg:text-right leading-relaxed">
              Every product is photographed nicely and guarded by a button that
              asks you twice before letting you commit.
            </p>
            <button
              type="button"
              onClick={pickRandomRecommendation}
              className="inline-flex items-center gap-2 bg-mustard hover:bg-coral text-plum border-2 border-plum sticker-shadow-sm px-4 py-2.5 rounded-md font-display text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Shuffle className="w-4 h-4 shrink-0" />
              <span>Recommend Something Bad</span>
            </button>
          </div>
        </div>

        {recommended && (
          <div className="bg-lilac/30 border-2 border-plum rounded-xl p-5 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-20 aspect-[4/3] rounded-md overflow-hidden border-2 border-navy bg-cream-deep shrink-0">
                {recommended.artKey ? (
                  <ProductArtwork artKey={recommended.artKey} alt={recommended.imageAlt} />
                ) : (
                  <img
                    src={recommended.image}
                    alt={recommended.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-semibold text-mocha uppercase">
                  Randomly Forced Recommendation
                </p>
                <p className="font-display text-lg font-bold text-plum truncate">
                  {recommended.name} — ₹{recommended.price}
                </p>
                <p className="text-xs text-plum/80">
                  {recommended.botReaction}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onAddToBag(recommended)}
                className="inline-flex items-center gap-2 bg-plum hover:bg-mocha text-cream px-4 py-2.5 rounded-md text-xs font-display font-semibold cursor-pointer whitespace-nowrap"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Fine, Add It</span>
              </button>
              <button
                type="button"
                onClick={() => setRecommended(null)}
                className="px-3 py-2.5 rounded-md border border-plum/40 hover:border-plum text-xs font-mono text-plum cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* Deliberately unhelpful sort & filter toolbar */}
        <div className="bg-cream-light border-2 border-plum rounded-xl p-5 sm:p-6 mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-plum/15">
            <div>
              <h3 className="font-display text-base font-bold text-plum">
                Deliberately Unhelpful Controls
              </h3>
              <p className="text-xs text-mocha mt-0.5">
                {SORT_NOTES[sortBy]}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs text-plum tabular-nums">
                Showing {filteredProducts.length} of {PRODUCTS.length} regrets
              </span>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-plum hover:text-coral-deep underline underline-offset-2 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset confusion
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] font-semibold text-plum">
                Sort by
              </span>
              <select
                value={sortBy}
                onChange={(e) => {
                  const next = e.target.value as SortOption;
                  setSortBy(next);
                  setShuffleSeed((s) => s + 1);
                  onFilterChaos(`Sorted by "${next.replace('-', ' ')}". Bold strategy.`, 4);
                }}
                className="w-full bg-cream border border-plum/40 focus:border-plum rounded-md px-3 py-2.5 text-sm text-plum cursor-pointer"
              >
                <option value="default">No Order Whatsoever</option>
                <option value="least-popular">Least Popular</option>
                <option value="most-confusing">Most Confusing</option>
                <option value="regret">Products You'll Regret</option>
                <option value="alpha-backwards">Alphabetically Backwards</option>
                <option value="emotional-damage">Random Emotional Damage</option>
              </select>
              <span className="text-[11px] text-mocha">
                Not guaranteed to make sense.
              </span>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] font-semibold text-plum">
                Price
              </span>
              <select
                value={priceFilter}
                onChange={(e) => {
                  setPriceFilter(e.target.value as PriceFilter);
                  onFilterChaos('Budget filter updated. Denial remains free.', 3);
                }}
                className="w-full bg-cream border border-plum/40 focus:border-plum rounded-md px-3 py-2.5 text-sm text-plum cursor-pointer"
              >
                <option value="all">Any Questionable Amount</option>
                <option value="between">Somewhere Between Cheap &amp; Expensive</option>
                <option value="too-much">Mildly Financial Mistake (₹500+)</option>
                <option value="suspicious">Suspiciously Affordable (&lt;₹400)</option>
              </select>
              <span className="text-[11px] text-mocha">
                Final checkout is still ₹0.
              </span>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] font-semibold text-plum">
                Availability
              </span>
              <select
                value={availabilityFilter}
                onChange={(e) => {
                  setAvailabilityFilter(e.target.value as 'all' | AvailabilityStatus);
                  onFilterChaos('Stock checked by squinting at an empty shelf.', 3);
                }}
                className="w-full bg-cream border border-plum/40 focus:border-plum rounded-md px-3 py-2.5 text-sm text-plum cursor-pointer"
              >
                <option value="all">Show All Moods of Stock</option>
                <option value="Probably Available">Probably Available</option>
                <option value="Mentally Out of Stock">Mentally Out of Stock</option>
                <option value="Depends On Our Mood">Depends On Our Mood</option>
              </select>
              <span className="text-[11px] text-mocha">
                Warehouse vibes vary daily.
              </span>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] font-semibold text-plum">
                Mood
              </span>
              <select
                value={moodFilter}
                onChange={(e) => {
                  setMoodFilter(e.target.value as 'all' | MoodTag);
                  onFilterChaos('Ah yes, shopping by emotional forecast.', 3);
                }}
                className="w-full bg-cream border border-plum/40 focus:border-plum rounded-md px-3 py-2.5 text-sm text-plum cursor-pointer"
              >
                <option value="all">All Unstable Moods</option>
                <option value="Confused">Confused</option>
                <option value="Delusional">Delusional</option>
                <option value="Emotionally Attached">Emotionally Attached</option>
              </select>
              <span className="text-[11px] text-mocha">
                Matches your browser tabs.
              </span>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] font-semibold text-plum">
                Category
              </span>
              <select
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value as 'all' | ProductCategory);
                  onFilterChaos('Category narrowed. Regret remains broad.', 3);
                }}
                className="w-full bg-cream border border-plum/40 focus:border-plum rounded-md px-3 py-2.5 text-sm text-plum cursor-pointer"
              >
                <option value="all">Everything Unnecessary</option>
                <option value="Things You Don't Need">Things You Don't Need</option>
                <option value="Wearable Regret">Wearable Regret</option>
                <option value="Desk Disappointment">Desk Disappointment</option>
              </select>
              <span className="text-[11px] text-mocha">
                Scientifically unhelpful labels.
              </span>
            </label>
          </div>
        </div>

        {/* Product grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-cream-light border-2 border-dashed border-plum/40 rounded-xl py-16 px-6 text-center space-y-4">
            <p className="font-display text-2xl font-bold text-plum">
              Congratulations. You filtered everything out.
            </p>
            <p className="text-sm text-mocha max-w-md mx-auto">
              Not even our most confused product survived that combination.
              Honestly, your wallet would be proud.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 bg-mustard text-plum border-2 border-plum sticker-shadow-sm px-5 py-2.5 rounded-md font-display text-sm font-semibold cursor-pointer hover:bg-coral transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Bring back the bad decisions
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 pb-6 items-stretch">
            {filteredProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                inBagQty={quantities[product.id] ?? 0}
                index={idx}
                glitchActive={glitchActive}
                onAddToBag={onAddToBag}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
