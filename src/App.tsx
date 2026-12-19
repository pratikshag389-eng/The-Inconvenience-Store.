import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { ChaosRoomPage } from './components/ChaosRoomPage';
import { CheckoutModal } from './components/CheckoutModal';
import { DramaticMomentOverlay } from './components/DramaticMomentOverlay';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { DramaticPopup, SecretModal, ToastStack } from './components/Overlays';
import {
  GLITCH_MESSAGES,
  SystemGlitchAlert,
  type GlitchErrorBanner,
} from './components/GlitchSystem';
import { ProductsSection } from './components/ProductsSection';
import { RegretBot } from './components/RegretBot';
import {
  FloatingStickerPopup,
  STICKER_COLLECTION,
  STICKER_MAP,
} from './components/ReactionStickers';
import { ShoppingBagSection } from './components/ShoppingBagSection';
import { SiteFooter } from './components/SiteFooter';
import { SoundControl } from './components/SoundControl';
import { SupportPage } from './components/SupportPage';
import { COUPONS, DRAMATIC_POPUPS, PRODUCTS } from './data/catalog';
import {
  playRandomFunnySound,
  playSoundEffect,
  unlockAudioContext,
  type SoundEffectId,
} from './lib/soundEffects';
import type {
  BotMood,
  CartItem,
  CheckoutStep,
  CompletedOrder,
  DramaticMoment,
  DramaticPopupData,
  PageId,
  Product,
  SoundIntensity,
  SoundSettings,
  StickerExpression,
  StickerReaction,
  ToastItem,
} from './types/store';

const STORAGE_KEY = 'inconvenience_store_state_v1';
const VALID_PAGES: PageId[] = ['home', 'shop', 'bag', 'support', 'about', 'chaos'];

interface PersistedState {
  cart: CartItem[];
  couponCode: string | null;
  rageLevel: number;
  secretUnlocked: boolean;
  soundVolume?: number;
  soundIntensity?: SoundIntensity;
}

const WAIT_FOR_IT_REVEALS = [
  {
    headline: 'CEO HAS LOST IT.',
    subline: 'He tried adding a 4th checkout step just for the dramatic tension.',
  },
  {
    headline: 'YEH KYA SCENE HAI?',
    subline: 'Our server briefly forgot we do not actually sell anything.',
  },
  {
    headline: 'THIS IS NOT A DRILL.',
    subline: 'Actually yes, it is. Nobody ordered the hoodie yet.',
  },
  {
    headline: 'DOKYALA TAAP!',
    subline: 'The intern rotated the pricing database by 90 degrees.',
  },
  {
    headline: 'CEO KI HALAT KHARAB HAI.',
    subline: 'Please send chai, biscuits, and one working coupon code.',
  },
];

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

  const [stickerReaction, setStickerReaction] = useState<StickerReaction | null>(null);
  const stickerIdRef = useRef(1);
  const stickerTimerRef = useRef<number | null>(null);

  const [glitchBanner, setGlitchBanner] = useState<GlitchErrorBanner | null>(null);
  const [glitchActive, setGlitchActive] = useState(false);
  const glitchIdRef = useRef(1);

  // Sound is ALWAYS OFF by default — never autoplays on load
  const [soundSettings, setSoundSettings] = useState<SoundSettings>({
    enabled: false,
    volume: 0.7,
    intensity: 'medium',
  });
  const soundRef = useRef(soundSettings);
  useEffect(() => {
    soundRef.current = soundSettings;
  }, [soundSettings]);

  const [activeMoment, setActiveMoment] = useState<DramaticMoment | null>(null);
  const momentIdRef = useRef(1);
  const momentTimerRef = useRef<number | null>(null);
  const survivalTriggeredRef = useRef(false);

  const [chaosSiteActive, setChaosSiteActive] = useState(false);
  const chaosTimerRef = useRef<number | null>(null);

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

  const triggerChaosSite = useCallback(() => {
    setChaosSiteActive(true);
    setGlitchActive(true);
    bumpRage(8);
    if (chaosTimerRef.current) {
      window.clearTimeout(chaosTimerRef.current);
    }
    chaosTimerRef.current = window.setTimeout(() => {
      setChaosSiteActive(false);
      setGlitchActive(false);
    }, 2800);
  }, [bumpRage]);

  const botSpeak = useCallback((message: string, mood: BotMood) => {
    setBotMessage(message);
    setBotMood(mood);
  }, []);

  const playSound = useCallback((effect: SoundEffectId) => {
    playSoundEffect(effect, soundRef.current);
  }, []);

  const showDramaticMoment = useCallback(
    (payload: Omit<DramaticMoment, 'id'>, durationMs = 3600) => {
      const id = momentIdRef.current++;
      if (momentTimerRef.current) {
        window.clearTimeout(momentTimerRef.current);
      }
      setActiveMoment({ id, ...payload });
      if (durationMs > 0) {
        momentTimerRef.current = window.setTimeout(() => {
          setActiveMoment((prev) => (prev?.id === id ? null : prev));
        }, durationMs);
      }
    },
    []
  );

  const triggerSticker = useCallback(
    (
      expression: StickerExpression,
      quote?: string,
      caption?: string,
      isEdgePeek = false,
      comicWord?: string
    ) => {
      const meta = STICKER_MAP[expression] ?? STICKER_MAP.confused;
      const id = stickerIdRef.current++;
      if (stickerTimerRef.current) {
        window.clearTimeout(stickerTimerRef.current);
      }
      setStickerReaction({
        id,
        expression,
        quote: quote ?? meta.defaultQuote,
        caption: caption ?? meta.label,
        comicWord,
        isEdgePeek,
      });
      stickerTimerRef.current = window.setTimeout(
        () => {
          setStickerReaction((prev) => (prev?.id === id ? null : prev));
        },
        isEdgePeek ? 5200 : 3600
      );
    },
    []
  );

  const navigate = useCallback(
    (page: PageId) => {
      setCurrentPage(page);
      window.location.hash = `#/${page}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (page === 'bag') {
        botSpeak("Let's review your questionable decisions.", 'suspicious');
        triggerSticker('side-eye', 'Bro, seriously?', 'Inspecting your bag');
      } else if (page === 'support') {
        botSpeak('Nobody knows anything here. Welcome!', 'smug');
        triggerSticker('deadpan', 'Nobody knows anything.', 'Support desk');
      } else if (page === 'chaos') {
        botSpeak('Finally, the fun part. Good luck.', 'celebrating');
        triggerSticker('confused', 'KAY KARTOY RE?', 'Entered Chaos Room');
      } else if (page === 'about') {
        botSpeak('Yes, our CEO is genuinely that confused.', 'bored');
        triggerSticker('disappointed', 'Main toh thak gaya.', 'Reading our excuses');
      } else if (page === 'shop') {
        botSpeak('Try not to buy the hoodie. Actually, try it.', 'judging');
      }
    },
    [botSpeak, triggerSticker]
  );

  const triggerDramaticPopup = useCallback(() => {
    const popup = DRAMATIC_POPUPS[popupCursorRef.current % DRAMATIC_POPUPS.length];
    popupCursorRef.current += 1;
    setActivePopup(popup);
    bumpRage(6);
    playSound('pop');
    botSpeak('Management would like a quick awkward word with you.', 'suspicious');
    triggerSticker('angry', 'Thamba zara!', 'Management alert', false, 'BAAPRE!');
  }, [bumpRage, botSpeak, triggerSticker, playSound]);

  const triggerGlitch = useCallback(() => {
    const template = GLITCH_MESSAGES[glitchIdRef.current % GLITCH_MESSAGES.length];
    const id = glitchIdRef.current++;
    setGlitchActive(true);
    setGlitchBanner({ id, ...template });
    bumpRage(5);
    playSound('recordScratch');
    botSpeak('Uh oh. The intern unplugged the CSS again.', 'shocked');
    triggerSticker('shocked', 'AREY BAAPRE!', template.code, false, 'OH NO!');
    window.setTimeout(() => setGlitchActive(false), 1600);
    window.setTimeout(() => {
      setGlitchBanner((prev) => (prev?.id === id ? null : prev));
    }, 4400);
  }, [bumpRage, botSpeak, triggerSticker, playSound]);

  const triggerWaitForIt = useCallback(() => {
    const reveal =
      WAIT_FOR_IT_REVEALS[Math.floor(Math.random() * WAIT_FOR_IT_REVEALS.length)];
    playSound('suspense');
    showDramaticMoment(
      {
        kind: 'wait-for-it',
        kicker: 'Incoming Announcement',
        headline: 'WAIT FOR IT...',
        subline: 'Brace yourself. Something completely unnecessary is about to drop.',
        revealHeadline: reveal.headline,
        revealSubline: reveal.subline,
        expression: 'fainting',
        tone: 'navy',
      },
      5000
    );
  }, [playSound, showDramaticMoment]);

  const handlePlayMysterySound = useCallback(() => {
    if (!soundRef.current.enabled) {
      unlockAudioContext();
      setSoundSettings((prev) => {
        const next = { ...prev, enabled: true };
        soundRef.current = next;
        playRandomFunnySound(next);
        return next;
      });
      pushToast('Sound turned ON! Mystery chaos deployed.', 'sass');
    } else {
      const picked = playRandomFunnySound(soundRef.current);
      if (picked) {
        pushToast(`Mystery sound deployed: ${picked}`, 'sass');
      }
    }
    triggerSticker('overexcited', 'BHAI, BAS KAR!', 'Mystery sound button', false, 'BOOM!');
  }, [pushToast, triggerSticker]);

  // Occasional rare automatic fake technical glitch (~48s, non-blocking)
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (checkoutStep === 0 && !activePopup && !secretModalOpen && !activeMoment) {
        triggerGlitch();
      }
    }, 48000);
    return () => window.clearInterval(timer);
  }, [checkoutStep, activePopup, secretModalOpen, activeMoment, triggerGlitch]);

  // Occasional "WAIT FOR IT..." dramatic reveal (~72s, non-blocking)
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (checkoutStep === 0 && !activePopup && !secretModalOpen && !activeMoment) {
        triggerWaitForIt();
      }
    }, 72000);
    return () => window.clearInterval(timer);
  }, [checkoutStep, activePopup, secretModalOpen, activeMoment, triggerWaitForIt]);

  // Periodic random sticker peeking from screen edge while staying on the site
  useEffect(() => {
    const peekTimer = window.setInterval(() => {
      if (checkoutStep === 0 && !activePopup && !secretModalOpen) {
        const pick =
          STICKER_COLLECTION[Math.floor(Math.random() * STICKER_COLLECTION.length)];
        triggerSticker(pick.id, pick.altQuote, 'Just checking on you', true);
      }
    }, 32000);
    return () => window.clearInterval(peekTimer);
  }, [checkoutStep, activePopup, secretModalOpen, triggerSticker]);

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
    playSound('cashRegister');
    pushToast(product.addMessage, 'sass');

    if (newCount >= 3 && !survivalTriggeredRef.current) {
      survivalTriggeredRef.current = true;
      botSpeak('Bro is genuinely shopping for survival right now.', 'celebrating');
      playSound('laugh');
      showDramaticMoment(
        {
          kind: 'survival-shopping',
          kicker: 'Cart Overload · 3+ Items',
          headline: 'BRO IS SHOPPING FOR SURVIVAL.',
          subline: 'AREY BAAPRE! Budget officially left the building. Regret Bot is laughing.',
          expression: 'laughing',
          tone: 'navy',
        },
        3400
      );
    } else if (newCount > 3) {
      botSpeak('Budget? Never heard of her?', 'shocked');
      playSound('laugh');
      triggerSticker('laughing', 'Not again!', `${newCount} items in bag`, false, 'OH MY GODDD!');
    } else if (newCount > 1) {
      botSpeak(product.botReaction, 'judging');
      triggerSticker('laughing', 'Yeh kya decision tha?', product.name, false, 'BRO WHAT?!');
    } else {
      botSpeak(product.botReaction, 'judging');
      triggerSticker('shocked', 'AREY BAAPRE!', product.name, false, 'BAAPRE!');
    }
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    const nextCart = cart
      .map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity + delta }
          : item
      )
      .filter((item) => item.quantity > 0);
    const nextCount = nextCart.reduce((s, i) => s + i.quantity, 0);
    setCart(nextCart);

    if (nextCount < 3) {
      survivalTriggeredRef.current = false;
    }

    if (delta > 0) {
      bumpRage(4);
      playSound('cashRegister');
      pushToast(`More problems added (${product?.name ?? 'item'}).`, 'default');
      botSpeak('Doubling down on a questionable choice. Respect.', 'smug');
      triggerSticker('laughing', 'Bas kar bhai!', 'Quantity increased', false, 'BOLD!');
    } else if (nextCount === 0) {
      bumpRage(2);
      playSound('sadViolin');
      botSpeak('Itna bhi kya gussa? Empty cart again.', 'judging');
      showDramaticMoment(
        {
          kind: 'last-removed',
          kicker: 'Final Item Abandoned',
          headline: 'ITNA BHI KYA GUSSA?',
          subline: 'Your bag is officially empty. Even the cardboard box is crying.',
          expression: 'crying',
          tone: 'teal',
        },
        3400
      );
    } else {
      bumpRage(-2);
      playSound('sadViolin');
      pushToast('Slightly less regret recorded.', 'success');
      botSpeak('Growth! Tiny, reversible growth.', 'celebrating');
      triggerSticker('crying', 'Leaving me already?', 'Quantity lowered', false, 'OUCH!');
    }
  };

  const handleRemoveItem = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    const nextCart = cart.filter((item) => item.productId !== productId);
    const nextCount = nextCart.reduce((s, i) => s + i.quantity, 0);
    setCart(nextCart);
    if (nextCount < 3) {
      survivalTriggeredRef.current = false;
    }
    bumpRage(3);
    playSound('sadViolin');
    pushToast(
      `Removed ${product?.name ?? 'item'}. Your conscience feels lighter.`,
      'warning'
    );
    if (nextCount === 0) {
      botSpeak('Itna bhi kya gussa? Come back soon.', 'judging');
      showDramaticMoment(
        {
          kind: 'last-removed',
          kicker: 'Final Item Abandoned',
          headline: 'ITNA BHI KYA GUSSA?',
          subline: 'Not a single questionable decision left in your bag.',
          expression: 'crying',
          tone: 'teal',
        },
        3400
      );
    } else {
      botSpeak('Smart retreat. Do not look back.', 'smug');
      triggerSticker('crying', 'Main toh thak gaya.', 'Item removed', false, 'SAD!');
    }
  };

  const handleApplyCoupon = (rawCode: string): { ok: boolean; message: string } => {
    const clean = rawCode.trim().toUpperCase();
    if (!clean) {
      bumpRage(4);
      playSound('errorBuzzer');
      return {
        ok: false,
        message: 'You typed literally nothing. Bold coupon attempt.',
      };
    }
    const found = COUPONS[clean];
    if (!found) {
      bumpRage(7);
      playSound('errorBuzzer');
      botSpeak(`"${clean}" is not real. Try REGRET100, WHYNOT, or NOREFUNDS.`, 'judging');
      showDramaticMoment(
        {
          kind: 'invalid-coupon',
          kicker: 'ERR_FAKE_COUPON · 403',
          headline: 'NICE TRY. KYA CHAL RAHA HAI?',
          subline: `"${clean}" is completely imaginary. Our deadpan department is unimpressed.`,
          expression: 'deadpan',
          tone: 'coral',
        },
        3400
      );
      return {
        ok: false,
        message: `Even our confused system knows "${clean}" is fake.`,
      };
    }
    setCouponCode(found.code);
    bumpRage(3);
    playSound('celebration');
    pushToast(found.message, 'success');
    botSpeak(`Applied ${found.code}. Our imaginary CFO is crying.`, 'celebrating');
    triggerSticker('suspicious', 'Wait... that worked?', `${found.code} accepted`, false, 'WAIT WHAT?!');
    return { ok: true, message: found.message };
  };

  const handleStartCheckout = () => {
    if (cart.length === 0) {
      playSound('errorBuzzer');
      pushToast('You cannot checkout with dreams alone.', 'warning');
      botSpeak('Add something first. I need material to judge.', 'judging');
      triggerSticker('deadpan', 'Respectfully, WHAT?', 'Empty bag', false, 'NOPE!');
      return;
    }
    setCheckoutStep(1);
    bumpRage(10);
    playSound('suspense');
    botSpeak('Already? We just met.', 'shocked');
    triggerSticker('evil-grin', 'Hehe. Welcome to checkout.', 'Step 1 of 3', false, 'DUN DUN!');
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
    playSound('celebration');
    pushToast('Order emotionally processed. Payable: ₹0.', 'success');
    botSpeak('I hope you enjoyed absolutely nothing.', 'celebrating');
    showDramaticMoment(
      {
        kind: 'order-complete',
        kicker: 'Fake Degree Conferred · ₹0 Paid',
        headline: 'CONGRATULATIONS! TUMNE TIME WASTE KARNE MEIN DEGREE LE LI.',
        subline: 'Your ₹0 receipt is ready behind this banner. Pure main character energy.',
        expression: 'celebration',
        tone: 'mustard',
        confetti: true,
      },
      6200
    );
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
    <div
      className={`min-h-screen w-full flex flex-col bg-cream text-plum ${
        chaosSiteActive ? 'chaos-site-active' : ''
      }`}
    >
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
            onTriggerChaosSite={triggerChaosSite}
            onPlayEffect={playSound}
            onBotSpeak={botSpeak}
            onBumpRage={bumpRage}
            onNotify={pushToast}
          />
        )}

        {currentPage === 'shop' && (
          <ProductsSection
            quantities={quantities}
            glitchActive={glitchActive}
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
            onPlayEffect={playSound}
            onBotSpeak={botSpeak}
            onBumpRage={bumpRage}
            onNotify={pushToast}
          />
        )}

        {currentPage === 'support' && (
          <SupportPage
            onBumpRage={bumpRage}
            onNotify={pushToast}
            onBotSpeak={botSpeak}
            onPlayEffect={playSound}
          />
        )}

        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}

        {currentPage === 'chaos' && (
          <ChaosRoomPage
            onBumpRage={bumpRage}
            onNotify={pushToast}
            onBotSpeak={botSpeak}
            onTriggerSticker={(expr, quote, caption, comicWord) =>
              triggerSticker(expr, quote, caption, false, comicWord)
            }
            onTriggerGlitch={triggerGlitch}
            onPlayMysterySound={handlePlayMysterySound}
            onPlayEffect={playSound}
            onTriggerChaosSite={triggerChaosSite}
          />
        )}
      </main>

      <SiteFooter
        onNavigate={navigate}
        onResetStore={handleResetStore}
        onTriggerPopup={triggerDramaticPopup}
        onTriggerGlitch={triggerGlitch}
        onTriggerWaitForIt={triggerWaitForIt}
        onPlayMysterySound={handlePlayMysterySound}
        onTriggerChaosSite={triggerChaosSite}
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
          const wasActive = checkoutStep >= 1 && checkoutStep <= 3;
          setCheckoutStep(0);
          botSpeak('Escaped the checkout maze. For now.', 'smug');
          if (wasActive) {
            triggerSticker('relieved', 'Phew! Wallet survived.', 'Checkout cancelled');
          }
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

      <FloatingStickerPopup
        reaction={stickerReaction}
        onDismiss={() => setStickerReaction(null)}
      />

      <SystemGlitchAlert
        glitch={glitchBanner}
        onDismiss={() => setGlitchBanner(null)}
      />

      <DramaticMomentOverlay
        moment={activeMoment}
        onDismiss={() => setActiveMoment(null)}
        onReveal={() => playSound('drumroll')}
      />

      <SoundControl
        settings={soundSettings}
        onToggleEnabled={() => {
          setSoundSettings((prev) => {
            const nextEnabled = !prev.enabled;
            if (nextEnabled) {
              unlockAudioContext();
              const next = { ...prev, enabled: true };
              soundRef.current = next;
              playSoundEffect('pop', next, true);
              pushToast('Meme sound effects ON. Aata majha vel!', 'success');
              return next;
            }
            pushToast('Meme sound effects muted.', 'default');
            return { ...prev, enabled: false };
          });
        }}
        onChangeVolume={(volume) =>
          setSoundSettings((prev) => ({ ...prev, volume }))
        }
        onChangeIntensity={(intensity) =>
          setSoundSettings((prev) => ({ ...prev, intensity }))
        }
        onPreviewSound={(effect) => {
          unlockAudioContext();
          playSoundEffect(effect, soundRef.current, true);
        }}
      />

      <RegretBot
        open={botOpen}
        mood={botMood}
        message={botMessage}
        bagCount={totalBagCount}
        rageLevel={rageLevel}
        onToggle={() => {
          setBotOpen((prev) => !prev);
          playSound('pop');
        }}
        onSpeak={botSpeak}
        onPlayEffect={playSound}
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
