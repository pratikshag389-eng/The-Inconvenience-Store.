export type PageId =
  | 'home'
  | 'shop'
  | 'bag'
  | 'support'
  | 'about'
  | 'chaos';

export type AvailabilityStatus =
  | 'Probably Available'
  | 'Mentally Out of Stock'
  | 'Depends On Our Mood';

export type MoodTag = 'Confused' | 'Delusional' | 'Emotionally Attached';

export type ProductCategory =
  | "Things You Don't Need"
  | 'Wearable Regret'
  | 'Desk Disappointment';

export type SortOption =
  | 'default'
  | 'least-popular'
  | 'most-confusing'
  | 'regret'
  | 'alpha-backwards'
  | 'emotional-damage';

export type PriceFilter =
  | 'all'
  | 'between'
  | 'too-much'
  | 'suspicious';

export type StickerExpression =
  | 'shocked'
  | 'crying'
  | 'evil-grin'
  | 'side-eye'
  | 'laughing'
  | 'confused'
  | 'deadpan'
  | 'celebration'
  | 'angry'
  | 'suspicious'
  | 'overexcited'
  | 'disappointed'
  | 'relieved'
  | 'fainting';

export interface StickerReaction {
  id: number;
  expression: StickerExpression;
  quote: string;
  caption: string;
  comicWord?: string;
  isEdgePeek?: boolean;
}

export type SoundIntensity = 'low' | 'medium' | 'maximum';

export interface SoundSettings {
  enabled: boolean;
  volume: number; // 0 to 1
  intensity: SoundIntensity;
}

export type DramaticMomentKind =
  | 'survival-shopping'
  | 'invalid-coupon'
  | 'last-removed'
  | 'order-complete'
  | 'wait-for-it';

export interface DramaticMoment {
  id: number;
  kind: DramaticMomentKind;
  headline: string;
  subline: string;
  kicker: string;
  expression: StickerExpression;
  tone: 'navy' | 'coral' | 'mustard' | 'teal';
  confetti?: boolean;
  revealHeadline?: string;
  revealSubline?: string;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  price: number;
  description: string;
  longNote: string;
  badge: string;
  sticker: string;
  image: string;
  imageAlt: string;
  artKey?: string;
  featuredNavy?: boolean;
  accentHex: string;
  availability: AvailabilityStatus;
  mood: MoodTag;
  category: ProductCategory;
  popularityRank: number;
  confusionScore: number;
  regretScore: number;
  emotionalDamage: number;
  addMessage: string;
  loadingMessage: string;
  botReaction: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CouponDefinition {
  code: string;
  label: string;
  type: 'flat' | 'percent';
  value: number;
  message: string;
}

export type BotMood =
  | 'bored'
  | 'judging'
  | 'shocked'
  | 'suspicious'
  | 'smug'
  | 'celebrating';

export type CheckoutStep = 0 | 1 | 2 | 3 | 4; // 0 closed, 1-3 steps, 4 receipt

export interface CompletedOrder {
  orderId: string;
  customerName: string;
  customerEmail: string;
  items: Array<{
    product: Product;
    quantity: number;
  }>;
  subtotal: number;
  discount: number;
  couponCode: string | null;
  payable: number;
  timestamp: string;
}

export interface ToastItem {
  id: number;
  message: string;
  tone: 'default' | 'warning' | 'success' | 'sass';
}

export interface DramaticPopupData {
  id: string;
  kicker: string;
  title: string;
  body: string;
  primaryLabel: string;
  secondaryLabel: string;
  tone: 'mustard' | 'coral' | 'teal' | 'lilac';
}

export interface RageTier {
  label: string;
  rangeText: string;
  colorHex: string;
  textHex: string;
  comment: string;
}
