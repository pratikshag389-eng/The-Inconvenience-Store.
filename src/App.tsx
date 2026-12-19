import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { ChaosRoomPage } from './components/ChaosRoomPage';
import { CheckoutModal } from './components/CheckoutModal';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { DramaticPopup, SecretModal, ToastStack } from './components/Overlays';
import { ProductsSection } from './components/ProductsSection';
import { RegretBot } from './components/RegretBot';
import { ShoppingBagSection } from './components/ShoppingBagSection';
import { SiteFooter } from './components/SiteFooter';
import { SupportPage } from './components/SupportPage';
import { COUPONS, DRAMATIC_POPUPS, PRODUCTS } from './data/catalog';
import type {
  BotMood,
  CartItem,
  CheckoutStep,
  CompletedOrder,
  DramaticPopupData,
  PageId,
  Product,
  ToastItem,
} from './types/store';

const STORAGE_KEY = 'inconvenience_store_state_v1';
const VALID_PAGES: PageId[] = ['home', 'shop', 'bag', 'support', 'about', 'chaos'];

interface PersistedState {
  cart: CartItem[];
  couponCode: string | null;
  rageLevel: number;
  secretUnlocked: boolean;
}

function readPageFromHash(): PageId {
  const cleaned = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (cleaned === 'products') return 'shop';
  if (VALID_PAGES.includes(cleaned as PageId)) {
    return cleaned as PageId;
  }
  return 'home';
}

function loadPersistedState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { cart: [], couponCode: null, rageLevel: 8, secretUnlocked: false };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const safeCart = Array.isArray(parsed.cart)
      ? parsed.cart.filter(
          (item): item is CartItem =>
            typeof item?.productId === 'string' &&
            PRODUCTS.some((p) => p.id === item.productId) &&
            typeof item?.quantity === 'number' &&
            item.quantity > 0
        )
      : [];
    const safeCoupon =
      typeof parsed.couponCode === 'string' && COUPONS[parsed.couponCode]
        ? parsed.couponCode
        : null;
    const safeRage =
      typeof parsed.rageLevel === 'number'
        ? Math.min(100, Math.max(0, Math.round(parsed.rageLevel)))
        : 8;
    return {
      cart: safeCart,
      couponCode: safeCoupon,
      rageLevel: safeRage,
      secretUnlocked: Boolean(parsed.secretUnlocked),
    };
  } catch {
    return { cart: [], couponCode: null, rageLevel: 8, secretUnlocked: false };
  }
}

export default function App() {
  const initial = useMemo(() => loadPersistedState(), []);

  const [currentPage, setCurrentPage] = useState<PageId>(() => readPageFromHash());
  const [cart, setCart] = useState<CartItem[]>(initial.cart);
  const [couponCode, setCouponCode] = useState<string | null>(initial.couponCode);
  const [rageLevel, setRageLevel] = useState<number>(initial.rageLevel);
  const [secretUnlocked, setSecretUnlocked] = useState<boolean>(initial.secretUnlocked);

  const [logoClickCount, setLogoClickCount] = useState(0);
  const [secretModalOpen, setSecretModalOpen] = useState(false);

  const [checkoutStep, setCheckoutStep] = useState<CheckoutStep>(0);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [acceptedReality, setAcceptedReality] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(null);

  const [botOpen, setBotOpen] = useState(false);
  const [botMood, setBotMood] = useState<BotMood>('bored');
  const [botMessage, setBotMessage] = useState('Oh. Another customer.');

  const [activePopup, setActivePopup] = useState<DramaticPopupData | null>(null);
  const popupCursorRef = useRef(0);
  const dwellTriggeredRef = useRef(false);

  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastIdRef = useRef(1);

  // Sync browser back/forward with hash routes
  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(readPageFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Persist cart, coupon, rage meter across refreshes
  useEffect(() => {
    try {
      const payload: PersistedState = {
        cart,
        couponCode,
        rageLevel,
        secretUnlocked,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
  }, [cart, couponCode, rageLevel, secretUnlocked]);

  const pushToast = useCallback(
    (message: string, tone: ToastItem['tone'] = 'default') => {
      const id = toastIdRef.current++;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3800);
    },
    []
  );

  const bumpRage = useCallback((delta: number) => {
    setRageLevel((prev) => Math.min(100, Math.max(0, prev + delta)));
  }, []);

  const botSpeak = useCallback((message: string, mood: BotMood) => {
    setBotMessage(message);
    setBotMood(mood);
  }, []);

  const navigate = useCallback(
    (page: PageId) => {
      setCurrentPage(page);
      window.location.hash = `#/${page}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (page === 'bag') {
        botSpeak("Let's review your questionable decisions.", 'suspicious');
      } else if (page === 'support') {
        botSpeak('Nobody knows anything here. Welcome!', 'smug');
      } else if (page === 'chaos') {
        botSpeak('Finally, the fun part. Good luck.', 'celebrating');
      } else if (page === 'about') {
        botSpeak('Yes, our CEO is genuinely that confused.', 'bored');
      } else if (page === 'shop') {
        botSpeak('Try not to buy the hoodie. Actually, try it.', 'judging');
      }
    },
    [botSpeak]
  );

  const triggerDramaticPopup = useCallback(() => {
    const popup = DRAMATIC_POPUPS[popupCursorRef.current % DRAMATIC_POPUPS.length];
    popupCursorRef.current += 1;
    setActivePopup(popup);
    bumpRage(6);
    botSpeak('Management would like a quick awkward word with you.', 'suspicious');
  }, [bumpRage, botSpeak]);

  // One gentle, dismissible dwell popup after 22s (never on arrival)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!dwellTriggeredRef.current && checkoutStep === 0 && !secretModalOpen) {
        dwellTriggeredRef.current = true;
        setActivePopup(DRAMATIC_POPUPS[0]);
        botSpeak('Still reading? Bold commitment.', 'suspicious');
      }
    }, 22000);
    return () => window.clearTimeout(timer);
  }, [checkoutStep, secretModalOpen]);

  // Derived totals
  const quantities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cart) {
      map[item.productId] = item.quantity;
    }
    return map;
  }, [cart]);

  const totalBagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        return sum + (product ? product.price * item.quantity : 0);
      }, 0),
    [cart]
  );

  const appliedCoupon = couponCode ? COUPONS[couponCode] ?? null : null;

  const discount = useMemo(() => {
    if (!appliedCoupon || subtotal <= 0) return 0;
    if (appliedCoupon.type === 'percent') {
      return Math.round((subtotal * appliedCoupon.value) / 100);
    }
    return Math.min(subtotal, appliedCoupon.value);
  }, [appliedCoupon, subtotal]);

  const total = Math.max(0, subtotal - discount);

  const handleLogoClick = () => {
    const next = logoClickCount + 1;
    setLogoClickCount(next);
    if (next === 5) {
      setSecretUnlocked(true);
      setSecretModalOpen(true);
      setLogoClickCount(0);
      botSpeak('You clicked the logo five times. Are you okay?', 'shocked');
      bumpRage(5);
    } else if (next >= 2) {
      pushToast(`That was click ${next} of 5. Nothing suspicious here.`, 'sass');
    } else {
      navigate('home');
    }
  };

  const handleAddToBag = (product: Product) => {
    let newCount = totalBagCount + 1;
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        const updated = prev.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        newCount = updated.reduce((s, i) => s + i.quantity, 0);
        return updated;
      }
      const updated = [...prev, { productId: product.id, quantity: 1 }];
      newCount = updated.reduce((s, i) => s + i.quantity, 0);
      return updated;
    });

    bumpRage(9);
    pushToast(product.addMessage, 'sass');

    if (newCount > 3) {
      botSpeak('Budget? Never heard of her?', 'shocked');
    } else {
      botSpeak(product.botReaction, 'judging');
    }
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );

    if (delta > 0) {
      bumpRage(4);
      pushToast(`More problems added (${product?.name ?? 'item'}).`, 'default');
      botSpeak('Doubling down on a questionable choice. Respect.', 'smug');
    } else {
      bumpRage(-2);
      pushToast('Slightly less regret recorded.', 'success');
      botSpeak('Growth! Tiny, reversible growth.', 'celebrating');
    }
  };

  const handleRemoveItem = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setCart((prev) => prev.filter((item) => item.productId !== productId));
    bumpRage(3);
    pushToast(
      `Removed ${product?.name ?? 'item'}. Your conscience feels lighter.`,
      'warning'
    );
    botSpeak('Smart retreat. Do not look back.', 'smug');
  };

  const handleApplyCoupon = (rawCode: string): { ok: boolean; message: string } => {
    const clean = rawCode.trim().toUpperCase();
    if (!clean) {
      bumpRage(4);
      return {
        ok: false,
        message: 'You typed literally nothing. Bold coupon attempt.',
      };
    }
    const found = COUPONS[clean];
    if (!found) {
      bumpRage(7);
      botSpeak(`"${clean}" is not real. Try REGRET100, WHYNOT, or NOREFUNDS.`, 'judging');
      return {
        ok: false,
        message: `Even our confused system knows "${clean}" is fake.`,
      };
    }
    setCouponCode(found.code);
    bumpRage(3);
    pushToast(found.message, 'success');
    botSpeak(`Applied ${found.code}. Our imaginary CFO is crying.`, 'celebrating');
    return { ok: true, message: found.message };
  };

  const handleStartCheckout = () => {
    if (cart.length === 0) {
      pushToast('You cannot checkout with dreams alone.', 'warning');
      botSpeak('Add something first. I need material to judge.', 'judging');
      return;
    }
    setCheckoutStep(1);
    bumpRage(10);
    botSpeak('Already? We just met.', 'shocked');
  };

  const handleCompleteOrder = () => {
    const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase();
    const numPart = Math.floor(1000 + Math.random() * 9000);
    const items = cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        return product ? { product, quantity: item.quantity } : null;
      })
      .filter((entry): entry is { product: Product; quantity: number } => entry !== null);

    setCompletedOrder({
      orderId: `INC-${numPart}-${randomPart}`,
      customerName: customerName.trim() || 'Valued Victim',
      customerEmail: customerEmail.trim(),
      items,
      subtotal,
      discount,
      couponCode,
      payable: 0,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });

    setCheckoutStep(4);
    setRageLevel(100);
    pushToast('Order emotionally processed. Payable: ₹0.', 'success');
    botSpeak('I hope you enjoyed absolutely nothing.', 'celebrating');
  };

  const handleResetStore = () => {
    setCart([]);
    setCouponCode(null);
    setRageLevel(0);
    setLogoClickCount(0);
    setCheckoutStep(0);
    setCustomerName('');
    setCustomerEmail('');
    setAcceptedReality(false);
    setCompletedOrder(null);
    setActivePopup(null);
    setSecretModalOpen(false);
    botSpeak('Fresh slate. Ready to lose your patience again?', 'bored');
    pushToast('Store reset. All questionable decisions erased.', 'success');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    navigate('home');
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-cream text-plum">
      <Header
        currentPage={currentPage}
        bagCount={totalBagCount}
        rageLevel={rageLevel}
        logoClickCount={logoClickCount}
        onNavigate={navigate}
        onLogoClick={handleLogoClick}
        onResetRage={() => {
          setRageLevel(12);
          pushToast('Deep breath accepted. Rage lowered to 12%.', 'success');
          botSpeak('Calmness looks suspicious on you.', 'smug');
        }}
      />

      <main className="flex-1 w-full">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onAddToBag={handleAddToBag}
            onOpenBot={() => {
              setBotOpen(true);
              botSpeak('You summoned me. Proceed at your own emotional risk.', 'judging');
            }}
            onTriggerPopup={triggerDramaticPopup}
          />
        )}

        {currentPage === 'shop' && (
          <ProductsSection
            quantities={quantities}
            onAddToBag={handleAddToBag}
            onFilterChaos={(message, rageBump = 3) => {
              bumpRage(rageBump);
              pushToast(message, 'default');
            }}
          />
        )}

        {currentPage === 'bag' && (
          <ShoppingBagSection
            cart={cart}
            appliedCoupon={appliedCoupon}
            subtotal={subtotal}
            discount={discount}
            total={total}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onApplyCoupon={handleApplyCoupon}
            onRemoveCoupon={() => setCouponCode(null)}
            onStartCheckout={handleStartCheckout}
            onBrowseProducts={() => navigate('shop')}
          />
        )}

        {currentPage === 'support' && (
          <SupportPage
            onBumpRage={bumpRage}
            onNotify={pushToast}
            onBotSpeak={botSpeak}
          />
        )}

        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}

        {currentPage === 'chaos' && (
          <ChaosRoomPage
            onBumpRage={bumpRage}
            onNotify={pushToast}
            onBotSpeak={botSpeak}
          />
        )}
      </main>

      <SiteFooter
        onNavigate={navigate}
        onResetStore={handleResetStore}
        onTriggerPopup={triggerDramaticPopup}
      />

      <CheckoutModal
        step={checkoutStep}
        cart={cart}
        appliedCoupon={appliedCoupon}
        subtotal={subtotal}
        discount={discount}
        total={total}
        customerName={customerName}
        customerEmail={customerEmail}
        acceptedReality={acceptedReality}
        completedOrder={completedOrder}
        onChangeName={setCustomerName}
        onChangeEmail={setCustomerEmail}
        onChangeAccepted={setAcceptedReality}
        onGoToStep={setCheckoutStep}
        onCompleteOrder={handleCompleteOrder}
        onClose={() => {
          setCheckoutStep(0);
          botSpeak('Escaped the checkout maze. For now.', 'smug');
        }}
        onResetStore={handleResetStore}
        onBumpRage={bumpRage}
      />

      <DramaticPopup
        popup={activePopup}
        onClose={() => setActivePopup(null)}
        onPrimary={() => {
          setActivePopup(null);
          navigate('shop');
          pushToast('Chaos selected. Taking you to questionable goods.', 'sass');
        }}
      />

      <SecretModal
        open={secretModalOpen}
        onClose={() => setSecretModalOpen(false)}
      />

      <RegretBot
        open={botOpen}
        mood={botMood}
        message={botMessage}
        bagCount={totalBagCount}
        rageLevel={rageLevel}
        onToggle={() => setBotOpen((prev) => !prev)}
        onSpeak={botSpeak}
      />

      <ToastStack
        toasts={toasts}
        onDismiss={(id) =>
          setToasts((prev) => prev.filter((item) => item.id !== id))
        }
      />
    </div>
  );
}
