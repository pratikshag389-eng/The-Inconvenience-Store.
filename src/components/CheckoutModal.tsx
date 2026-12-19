import { useEffect, useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { LOADING_MESSAGES, PRODUCTS } from '../data/catalog';
import type {
  CartItem,
  CheckoutStep,
  CompletedOrder,
  CouponDefinition,
} from '../types/store';

interface CheckoutModalProps {
  step: CheckoutStep;
  cart: CartItem[];
  appliedCoupon: CouponDefinition | null;
  subtotal: number;
  discount: number;
  total: number;
  customerName: string;
  customerEmail: string;
  acceptedReality: boolean;
  completedOrder: CompletedOrder | null;
  onChangeName: (value: string) => void;
  onChangeEmail: (value: string) => void;
  onChangeAccepted: (value: boolean) => void;
  onGoToStep: (step: CheckoutStep) => void;
  onCompleteOrder: () => void;
  onClose: () => void;
  onResetStore: () => void;
  onBumpRage: (amount: number) => void;
}

export function CheckoutModal({
  step,
  cart,
  appliedCoupon,
  subtotal,
  discount,
  total,
  customerName,
  customerEmail,
  acceptedReality,
  completedOrder,
  onChangeName,
  onChangeEmail,
  onChangeAccepted,
  onGoToStep,
  onCompleteOrder,
  onClose,
  onResetStore,
  onBumpRage,
}: CheckoutModalProps) {
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [checkboxError, setCheckboxError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);
  const [cancelHover, setCancelHover] = useState(false);
  const [confirmHover, setConfirmHover] = useState(false);

  useEffect(() => {
    if (step === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !processing) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [step, processing, onClose]);

  useEffect(() => {
    if (step !== 2) {
      setNameError(null);
      setEmailError(null);
      setCheckboxError(null);
    }
    setCancelHover(false);
    setConfirmHover(false);
  }, [step]);

  if (step === 0) return null;

  const enrichedCart = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter((entry): entry is { productId: string; quantity: number; product: (typeof PRODUCTS)[number] } => entry !== null);

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;

    if (!customerName.trim()) {
      setNameError('We need to know who to blame.');
      valid = false;
    } else {
      setNameError(null);
    }

    if (customerEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
      setEmailError('Even our confused system understood that this email is incorrect.');
      valid = false;
    } else {
      setEmailError(null);
    }

    if (!acceptedReality) {
      setCheckboxError('Please admit you probably do not need these.');
      valid = false;
    } else {
      setCheckboxError(null);
    }

    if (!valid) {
      onBumpRage(6);
      return;
    }

    onBumpRage(8);
    onGoToStep(3);
  };

  const handlePlaceOrder = () => {
    if (processing) return;
    setProcessing(true);
    setProgress(15);
    setLoadingMsgIdx(0);

    window.setTimeout(() => {
      setProgress(48);
      setLoadingMsgIdx(2);
    }, 350);

    window.setTimeout(() => {
      setProgress(82);
      setLoadingMsgIdx(4);
    }, 750);

    window.setTimeout(() => {
      setProgress(100);
      setProcessing(false);
      onCompleteOrder();
    }, 1150);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-plum/75 backdrop-blur-[2px] overflow-y-auto"
    >
      <div className="animate-modal-pop relative w-full max-w-2xl bg-cream-light border-2 border-navy rounded-xl overflow-hidden sticker-shadow my-auto">
        {/* Top bar (steps 1-3) */}
        {step < 4 && (
          <div className="bg-navy text-cream px-6 py-4 flex items-center justify-between gap-4 border-b-2 border-navy">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono text-xs text-mustard uppercase tracking-wider shrink-0">
                Checkout · Step {step} of 3
              </span>
              <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
                {[1, 2, 3].map((idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 w-8 rounded-full transition-colors ${
                      idx <= step ? 'bg-coral' : 'bg-cream/25'
                    }`}
                  />
                ))}
              </div>
            </div>
            <button
              type="button"
              disabled={processing}
              onClick={onClose}
              aria-label="Close checkout"
              className="text-cream/80 hover:text-mustard transition-colors p-1 cursor-pointer disabled:opacity-40"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* STEP 1 */}
        {step === 1 && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-xs text-mocha">
                Step 1 · Confirm Your Questionable Decisions
              </p>
              <h2
                id="checkout-modal-title"
                className="font-display text-2xl sm:text-4xl font-bold text-plum leading-tight"
              >
                WAIT. YOU WANT TO BUY THESE?
              </h2>
              <p className="text-sm text-plum/75">
                Last gentle reminder that these items are fictional and our
                checkout process is intentionally annoying.
              </p>
            </div>

            <div className="bg-cream border border-plum/30 rounded-lg divide-y divide-plum/15 max-h-56 overflow-y-auto">
              {enrichedCart.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="px-4 py-3 flex items-center justify-between gap-4 text-sm"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-plum truncate">{product.name}</p>
                    <p className="font-mono text-xs text-mocha">
                      Qty: {quantity} × ₹{product.price}
                    </p>
                  </div>
                  <span className="font-mono font-semibold tabular-nums text-plum shrink-0">
                    ₹{product.price * quantity}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-sm pt-2 border-t border-plum/15">
              <span className="text-mocha">
                Order subtotal {appliedCoupon ? `(incl. ${appliedCoupon.code})` : ''}
              </span>
              <span className="font-mono text-lg font-bold tabular-nums text-plum">
                ₹{total}
              </span>
            </div>

            {/* Intentionally awkward order: Confirm pushed right / subtle, Cancel bold left */}
            <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                onMouseEnter={() => setCancelHover(true)}
                onMouseLeave={() => setCancelHover(false)}
                className="px-5 py-3 rounded-md border-2 border-plum bg-cream-deep hover:bg-coral/40 text-plum font-display text-sm font-semibold transition-colors cursor-pointer"
              >
                {cancelHover ? 'Giving up already?' : 'Cancel'}
              </button>

              <button
                type="button"
                onClick={() => {
                  onBumpRage(7);
                  onGoToStep(2);
                }}
                onMouseEnter={() => setConfirmHover(true)}
                onMouseLeave={() => setConfirmHover(false)}
                className="px-6 py-3 rounded-md border-2 border-plum bg-mustard hover:bg-coral text-plum font-display text-sm font-bold sticker-shadow-sm transition-colors cursor-pointer"
              >
                {confirmHover ? 'Continue if you must' : 'Confirm'}
              </button>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <form onSubmit={handleStep2Submit} className="p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-xs text-mocha">
                Step 2 · Final Emotional Verification
              </p>
              <h2
                id="checkout-modal-title"
                className="font-display text-2xl sm:text-4xl font-bold text-plum leading-tight"
              >
                ARE YOU ABSOLUTELY, RIDICULOUSLY SURE?
              </h2>
              <p className="text-sm text-plum/75">
                No card numbers or payment info required. We only collect your
                name so we can print it dramatically on a ₹0 receipt.
              </p>
            </div>

            <div className="space-y-4">
              <label className="block space-y-1.5">
                <span className="font-mono text-xs font-semibold text-plum">
                  Customer Name *
                </span>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => {
                    onChangeName(e.target.value);
                    if (nameError) setNameError(null);
                  }}
                  placeholder="Enter your name (for historical blame)"
                  className="w-full bg-cream border-2 border-plum/40 focus:border-plum rounded-md px-3.5 py-2.5 text-sm text-plum placeholder:text-plum/40"
                />
                {nameError && (
                  <span className="block text-xs font-medium text-coral-deep">
                    {nameError}
                  </span>
                )}
              </label>

              <label className="block space-y-1.5">
                <span className="font-mono text-xs font-semibold text-plum">
                  Email (Optional — we will never email you)
                </span>
                <input
                  type="text"
                  value={customerEmail}
                  onChange={(e) => {
                    onChangeEmail(e.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  placeholder="you@example.com"
                  className="w-full bg-cream border-2 border-plum/40 focus:border-plum rounded-md px-3.5 py-2.5 text-sm text-plum placeholder:text-plum/40"
                />
                {emailError && (
                  <span className="block text-xs font-medium text-coral-deep">
                    {emailError}
                  </span>
                )}
              </label>

              <label className="flex items-start gap-3 p-3.5 rounded-md border-2 border-plum/30 bg-cream cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptedReality}
                  onChange={(e) => {
                    onChangeAccepted(e.target.checked);
                    if (checkboxError) setCheckboxError(null);
                  }}
                  className="mt-1 h-4 w-4 accent-[#302633] shrink-0 cursor-pointer"
                />
                <span className="text-sm text-plum leading-snug">
                  I understand that I am buying things I probably don't need.
                </span>
              </label>
              {checkboxError && (
                <p className="text-xs font-medium text-coral-deep -mt-2">
                  {checkboxError}
                </p>
              )}
            </div>

            {/* Swapped visual positions of Confirm and Cancel on Step 2! */}
            <div className="pt-2 space-y-2">
              <p className="font-mono text-[11px] text-mocha">
                Warning: We swapped the Confirm and Cancel positions here just to keep you alert.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-md border-2 border-plum bg-teal hover:bg-teal-deep text-plum hover:text-cream-light font-display text-sm font-bold sticker-shadow-sm transition-colors cursor-pointer"
                >
                  Confirm &amp; Continue
                </button>
                <button
                  type="button"
                  onClick={() => onGoToStep(1)}
                  className="px-5 py-3 rounded-md border-2 border-plum bg-cream-deep hover:bg-coral/40 text-plum font-display text-sm font-semibold transition-colors cursor-pointer"
                >
                  Cancel (Go back to Step 1)
                </button>
              </div>
            </div>
          </form>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-xs text-mocha">
                Step 3 · The Final Decision
              </p>
              <h2
                id="checkout-modal-title"
                className="font-display text-2xl sm:text-4xl font-bold text-plum leading-tight"
              >
                THERE IS NO TURNING BACK. (Actually, there is.)
              </h2>
              <p className="text-sm text-plum/75">
                Signed off for{' '}
                <span className="font-semibold text-plum">{customerName}</span>.
                Double-check your imaginary financial impact below.
              </p>
            </div>

            <div className="bg-cream border-2 border-plum/25 rounded-lg p-4 space-y-2.5 text-sm">
              {enrichedCart.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="text-plum truncate">
                    {product.name}{' '}
                    <span className="font-mono text-xs text-mocha">× {quantity}</span>
                  </span>
                  <span className="font-mono tabular-nums text-plum shrink-0">
                    ₹{product.price * quantity}
                  </span>
                </div>
              ))}
              <div className="pt-2.5 mt-2.5 border-t border-plum/20 space-y-1.5">
                <div className="flex justify-between text-mocha">
                  <span>Original Subtotal</span>
                  <span className="font-mono tabular-nums">₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-teal-deep">
                    <span>Coupon Discount ({appliedCoupon?.code})</span>
                    <span className="font-mono tabular-nums">−₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between text-teal-deep">
                  <span>Because This Store Is Fictional</span>
                  <span className="font-mono tabular-nums">−₹{total}</span>
                </div>
                <div className="flex justify-between pt-2 border-t-2 border-plum items-baseline">
                  <span className="font-display font-bold text-base text-plum">
                    Payable Amount
                  </span>
                  <span className="font-mono text-3xl font-bold tabular-nums text-plum">
                    ₹0
                  </span>
                </div>
              </div>
            </div>

            {processing ? (
              <div className="space-y-2.5 py-2">
                <div className="w-full h-3 bg-cream-deep border-2 border-plum rounded-sm overflow-hidden">
                  <div
                    className="h-full bg-coral transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between font-mono text-xs text-plum">
                  <span>{LOADING_MESSAGES[loadingMsgIdx]}</span>
                  <span className="tabular-nums font-semibold">{progress}%</span>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 items-center">
                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  className="sm:col-span-8 px-6 py-3.5 rounded-md border-2 border-plum bg-coral hover:bg-mustard text-plum font-display text-sm sm:text-base font-bold sticker-shadow-sm transition-colors cursor-pointer"
                >
                  Place My Extremely Unnecessary Order
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="sm:col-span-4 px-4 py-3.5 rounded-md border-2 border-plum bg-cream-deep hover:bg-plum hover:text-cream text-plum font-display text-sm font-semibold transition-colors cursor-pointer"
                >
                  Cancel Everything
                </button>
              </div>
            )}
          </div>
        )}

        {/* STEP 4: FAKE RECEIPT */}
        {step === 4 && completedOrder && (
          <div className="bg-cream-light">
            <div className="bg-teal border-b-2 border-plum px-6 py-4 flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-plum">
                <Check className="w-4 h-4" />
                <span>Order Status: Emotionally Processed</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close receipt"
                className="text-plum hover:text-mocha p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2 border-b-2 border-dashed border-plum/30 pb-5">
                <p className="font-mono text-xs text-mocha">
                  Official Receipt · {completedOrder.orderId}
                </p>
                <h2
                  id="checkout-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-plum leading-tight"
                >
                  CONGRATULATIONS. YOU HAVE BOUGHT ABSOLUTELY NOTHING.
                </h2>
                <p className="text-sm text-plum/80">
                  Prepared for{' '}
                  <span className="font-semibold text-plum">
                    {completedOrder.customerName}
                  </span>
                  {completedOrder.customerEmail
                    ? ` (${completedOrder.customerEmail})`
                    : ''}
                  {' · '}
                  <span className="font-mono text-xs text-mocha">
                    {completedOrder.timestamp}
                  </span>
                </p>
              </div>

              <div className="space-y-2.5 text-sm">
                {completedOrder.items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between gap-4"
                  >
                    <span className="text-plum">
                      {product.name}{' '}
                      <span className="font-mono text-xs text-mocha">
                        × {quantity}
                      </span>
                    </span>
                    <span className="font-mono tabular-nums text-plum">
                      ₹{product.price * quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t-2 border-dashed border-plum/30 pt-4 space-y-1.5 text-sm">
                <div className="flex justify-between text-mocha">
                  <span>Original Subtotal</span>
                  <span className="font-mono tabular-nums">
                    ₹{completedOrder.subtotal}
                  </span>
                </div>
                {completedOrder.discount > 0 && (
                  <div className="flex justify-between text-teal-deep">
                    <span>
                      Discount ({completedOrder.couponCode})
                    </span>
                    <span className="font-mono tabular-nums">
                      −₹{completedOrder.discount}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-plum font-bold pt-2 border-t-2 border-plum items-baseline">
                  <span className="font-display text-lg">Final Payable Amount</span>
                  <span className="font-mono text-3xl tabular-nums">₹0</span>
                </div>
              </div>

              <div className="bg-mustard/35 border border-plum/30 rounded-lg p-4 text-center">
                <p className="font-display text-sm font-semibold text-plum">
                  &ldquo;Thank you for shopping with us. Your wallet is safe.
                  Your time is not.&rdquo;
                </p>
                <p className="font-mono text-[11px] text-mocha mt-1">
                  No real order was placed. No payment was requested.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={onResetStore}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border-2 border-plum bg-plum hover:bg-mocha text-cream font-display text-sm font-bold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>RESET STORE</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-3.5 rounded-md border-2 border-plum bg-cream hover:bg-cream-deep text-plum font-display text-sm font-semibold transition-colors cursor-pointer"
                >
                  Keep admiring receipt
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
