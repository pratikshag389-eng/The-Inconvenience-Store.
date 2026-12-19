import { useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import { COUPONS, PRODUCTS } from '../data/catalog';
import { FakeButton } from './ChaoticButtons';
import { ProductArtwork } from './ProductArtwork';
import type { SoundEffectId } from '../lib/soundEffects';
import type { BotMood, CartItem, CouponDefinition } from '../types/store';

interface ShoppingBagSectionProps {
  cart: CartItem[];
  appliedCoupon: CouponDefinition | null;
  subtotal: number;
  discount: number;
  total: number;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onApplyCoupon: (code: string) => { ok: boolean; message: string };
  onRemoveCoupon: () => void;
  onStartCheckout: () => void;
  onBrowseProducts: () => void;
  onPlayEffect: (effect: SoundEffectId) => void;
  onBotSpeak: (message: string, mood: BotMood) => void;
  onBumpRage: (delta: number) => void;
  onNotify: (message: string, tone?: 'default' | 'warning' | 'success' | 'sass') => void;
}

export function ShoppingBagSection({
  cart,
  appliedCoupon,
  subtotal,
  discount,
  total,
  onUpdateQty,
  onRemoveItem,
  onApplyCoupon,
  onRemoveCoupon,
  onStartCheckout,
  onBrowseProducts,
  onPlayEffect,
  onBotSpeak,
  onBumpRage,
  onNotify,
}: ShoppingBagSectionProps) {
  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [checkoutHovered, setCheckoutHovered] = useState(false);

  const enrichedCart = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter((entry): entry is { productId: string; quantity: number; product: (typeof PRODUCTS)[number] } => entry !== null);

  const totalUnits = enrichedCart.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onApplyCoupon(couponInput);
    setCouponFeedback(res);
    if (res.ok) {
      setCouponInput('');
    }
  };

  return (
    <section
      id="bag"
      className="w-full bg-cream-deep/65 border-b border-navy/15 py-16 lg:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="font-mono text-xs text-navy uppercase tracking-wider">
              Page 03 · The Bag — Your Financial Mistakes
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-navy">
              Your Shopping Bag
            </h1>
          </div>
          <p className="text-sm text-plum/75 max-w-md">
            Review every questionable decision before entering our three-step
            checkout maze. Available imaginary codes:{' '}
            <span className="font-mono font-medium text-navy">
              {Object.keys(COUPONS).join(', ')}
            </span>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Bag Items Column */}
          <div className="lg:col-span-8">
            {enrichedCart.length === 0 ? (
              <div className="bg-cream-light border-2 border-navy rounded-xl p-10 sm:p-14 text-center space-y-5 sticker-shadow">
                <div className="w-16 h-16 mx-auto rounded-full bg-navy border-2 border-navy flex items-center justify-center">
                  <ShoppingBag className="w-7 h-7 text-mustard" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-display text-2xl font-bold text-navy">
                    Your bag is emptier than your weekend plans.
                  </h2>
                  <p className="text-sm text-mocha max-w-md mx-auto">
                    You cannot checkout with dreams alone. Head to The Shop and
                    convince at least one product to join you.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onBrowseProducts}
                  className="inline-flex items-center gap-2 bg-navy text-cream hover:bg-coral hover:text-navy border-2 border-navy px-6 py-3 rounded-md font-display text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Go pick a regret</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="bg-cream-light border-2 border-navy rounded-xl overflow-hidden sticker-shadow divide-y-2 divide-navy/15">
                {enrichedCart.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center"
                  >
                    <div className="w-full sm:w-28 aspect-[4/3] rounded-lg overflow-hidden border-2 border-navy bg-cream-deep shrink-0">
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

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-mocha font-mono">
                        <span>{product.code}</span>
                        <span aria-hidden="true">·</span>
                        <span>₹{product.price} each</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-plum">
                        {product.name}
                      </h3>
                      <p className="text-xs text-plum/70">{product.description}</p>

                      {/* Unnecessarily complicated quantity controls */}
                      <div className="pt-3 flex flex-wrap items-center gap-4">
                        <div className="flex flex-col gap-1">
                          <span className="font-mono text-[10px] text-mocha uppercase tracking-wider">
                            Number of questionable decisions
                          </span>
                          <div className="inline-flex items-center border-2 border-plum rounded-md bg-cream overflow-hidden">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, -1)}
                              aria-label={`Less regret for ${product.name}`}
                              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-plum hover:bg-coral/40 transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <Minus className="w-3.5 h-3.5" />
                              <span>Less regret</span>
                            </button>
                            <span className="font-mono text-sm font-bold tabular-nums px-3.5 py-2 border-x-2 border-plum bg-cream-light text-plum">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, 1)}
                              aria-label={`More problems for ${product.name}`}
                              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-plum hover:bg-teal/40 transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>More problems</span>
                            </button>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-mocha hover:text-coral-deep underline underline-offset-2 mt-4 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Admit mistake</span>
                        </button>
                      </div>
                    </div>

                    <div className="sm:text-right shrink-0 w-full sm:w-auto flex sm:flex-col justify-between items-center sm:items-end border-t sm:border-t-0 border-plum/10 pt-3 sm:pt-0">
                      <span className="text-xs text-mocha font-mono">Line total</span>
                      <span className="font-mono text-xl font-semibold tabular-nums text-plum">
                        ₹{product.price * quantity}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Summary & Coupon Column */}
          <aside className="lg:col-span-4 lg:sticky lg:top-36 bg-cream-light border-2 border-plum rounded-xl p-6 space-y-6 sticker-shadow">
            <div className="flex items-center justify-between border-b border-plum/15 pb-4">
              <h3 className="font-display text-xl font-bold text-plum">
                Order Summary
              </h3>
              <span className="font-mono text-xs text-mocha tabular-nums">
                {totalUnits} {totalUnits === 1 ? 'item' : 'items'}
              </span>
            </div>

            {/* Coupon form */}
            <form onSubmit={handleCouponSubmit} className="space-y-2.5">
              <label
                htmlFor="coupon-code"
                className="font-mono text-[11px] font-semibold text-plum flex items-center gap-1.5"
              >
                <Tag className="w-3.5 h-3.5" />
                <span>Imaginary Coupon Code</span>
              </label>
              <div className="flex gap-2">
                <input
                  id="coupon-code"
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="REGRET100"
                  className="flex-1 min-w-0 bg-cream border border-plum/40 focus:border-plum rounded-md px-3 py-2 font-mono text-sm text-plum placeholder:text-plum/35 uppercase"
                />
                <button
                  type="submit"
                  className="bg-teal hover:bg-teal-deep text-plum hover:text-cream-light border-2 border-plum rounded-md px-4 py-2 font-display text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Apply
                </button>
              </div>
              {couponFeedback && (
                <p
                  className={`text-xs font-medium leading-snug ${
                    couponFeedback.ok ? 'text-teal-deep' : 'text-coral-deep'
                  }`}
                >
                  {couponFeedback.message}
                </p>
              )}
              {appliedCoupon && (
                <div className="flex items-center justify-between gap-2 bg-olive/25 border border-olive rounded-md px-3 py-2 text-xs">
                  <span className="font-mono font-semibold text-plum">
                    {appliedCoupon.code} applied
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onRemoveCoupon();
                      setCouponFeedback({
                        ok: false,
                        message: 'Coupon removed. Generosity revoked.',
                      });
                    }}
                    className="underline text-mocha hover:text-plum cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              )}
            </form>

            <div className="pt-2 flex items-center justify-between gap-3 border-t border-plum/10">
              <span className="font-mono text-[10px] uppercase text-mocha">
                Bonus Perk?
              </span>
              <FakeButton
                kind="free-gift"
                compact
                onPlayEffect={onPlayEffect}
                onBotSpeak={onBotSpeak}
                onBumpRage={onBumpRage}
                onNotify={onNotify}
              />
            </div>

            {/* Totals breakdown */}
            <div className="space-y-3 pt-4 border-t border-plum/15 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-plum/75">Subtotal</span>
                <span className="font-mono font-medium tabular-nums text-plum">
                  ₹{subtotal}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-plum/75">Shipping</span>
                <span className="font-mono font-medium text-teal-deep">
                  FREE (No clue how)
                </span>
              </div>
              {discount > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-plum/75">
                    Discount ({appliedCoupon?.code})
                  </span>
                  <span className="font-mono font-medium tabular-nums text-teal-deep">
                    −₹{discount}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between pt-3 border-t-2 border-plum">
                <span className="font-display text-base font-bold text-plum">
                  Estimated Total
                </span>
                <span className="font-mono text-2xl font-bold tabular-nums text-plum">
                  ₹{total}
                </span>
              </div>
              <p className="text-[11px] font-mono text-mocha">
                Spoiler: After three stressful popups, payable becomes ₹0.
              </p>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                disabled={enrichedCart.length === 0}
                onClick={onStartCheckout}
                onMouseEnter={() => setCheckoutHovered(true)}
                onMouseLeave={() => setCheckoutHovered(false)}
                className={`w-full py-3.5 px-5 rounded-md border-2 border-plum font-display text-sm font-bold transition-colors flex items-center justify-center gap-2 ${
                  enrichedCart.length === 0
                    ? 'bg-cream-deep text-plum/40 border-plum/30 cursor-not-allowed'
                    : checkoutHovered
                      ? 'bg-coral text-plum sticker-shadow-sm cursor-pointer'
                      : 'bg-mustard text-plum sticker-shadow-sm cursor-pointer'
                }`}
              >
                <span>
                  {enrichedCart.length === 0
                    ? 'Checkout Disabled'
                    : checkoutHovered
                      ? 'Enter the danger zone'
                      : 'I HAVE MADE ENOUGH BAD DECISIONS'}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              {enrichedCart.length === 0 && (
                <p className="text-[11px] text-center font-mono text-mocha">
                  You cannot checkout with dreams alone.
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
