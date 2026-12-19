import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bomb,
  Gift,
  HeartCrack,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { SoundEffectId } from '../lib/soundEffects';
import type { BotMood, StickerExpression } from '../types/store';
import { FaceSticker } from './ReactionStickers';

export type FragileMode = 'crack' | 'split' | 'vanish' | 'burst' | 'sticker' | 'glitch';

export type FakeButtonKind =
  | 'dont-click'
  | 'continue'
  | 'free-gift'
  | 'skip'
  | 'submit'
  | 'fix-website';

export type ButtonPersonality =
  | 'dramatic'
  | 'lazy'
  | 'confused'
  | 'overconfident'
  | 'emotional'
  | 'attention-seeking'
  | 'broken';

interface LocalReaction {
  id: number;
  expression: StickerExpression;
  text: string;
}

interface SharedFeedbackProps {
  onPlayEffect?: (effect: SoundEffectId) => void;
  onBotSpeak?: (message: string, mood: BotMood) => void;
  onBumpRage?: (delta: number) => void;
  onNotify?: (message: string, tone?: 'default' | 'warning' | 'success' | 'sass') => void;
}

const FRAGMENT_SPECS = [
  { fx: '-48px', fy: '-42px', frot: '-190deg', bg: '#E88B78', w: 12, h: 9 },
  { fx: '52px', fy: '-38px', frot: '210deg', bg: '#E9BE55', w: 11, h: 11 },
  { fx: '-32px', fy: '40px', frot: '160deg', bg: '#73AAA0', w: 14, h: 8 },
  { fx: '44px', fy: '34px', frot: '-220deg', bg: '#172D50', w: 10, h: 10 },
  { fx: '0px', fy: '-54px', frot: '140deg', bg: '#B7A0D0', w: 9, h: 12 },
  { fx: '-62px', fy: '6px', frot: '-120deg', bg: '#E9BE55', w: 10, h: 7 },
  { fx: '64px', fy: '4px', frot: '175deg', bg: '#A8B878', w: 12, h: 8 },
  { fx: '14px', fy: '48px', frot: '260deg', bg: '#E88B78', w: 9, h: 9 },
];

function LocalStickerBurst({ reaction }: { reaction: LocalReaction | null }) {
  if (!reaction) return null;
  return (
    <div
      key={reaction.id}
      aria-live="polite"
      className="animate-local-sticker absolute left-1/2 -top-24 z-30 pointer-events-none flex items-center gap-1.5 bg-cream-light border-2 border-navy rounded-xl px-2.5 py-1.5 sticker-shadow-sm whitespace-nowrap"
    >
      <FaceSticker expression={reaction.expression} size={38} />
      <span className="font-poster uppercase text-sm tracking-wide text-navy pr-1">
        {reaction.text}
      </span>
    </div>
  );
}

function ComicFragments() {
  return (
    <span aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-visible">
      {FRAGMENT_SPECS.map((frag, idx) => (
        <span
          key={idx}
          className="animate-fragment-burst absolute left-1/2 top-1/2 rounded-[2px] border border-navy"
          style={
            {
              width: frag.w,
              height: frag.h,
              backgroundColor: frag.bg,
              '--fx': frag.fx,
              '--fy': frag.fy,
              '--frot': frag.frot,
            } as React.CSSProperties
          }
        />
      ))}
    </span>
  );
}

interface FragileButtonProps extends SharedFeedbackProps {
  mode: FragileMode;
  label: string;
  brokenText: string;
  stickerText: string;
  stickerExpression: StickerExpression;
  toneClass?: string;
  compact?: boolean;
  onBreak?: () => void;
}

const FRAGILE_TONES: Record<FragileMode, string> = {
  crack: 'bg-coral text-navy hover:bg-mustard',
  split: 'bg-mustard text-navy hover:bg-coral',
  vanish: 'bg-navy text-cream hover:bg-coral hover:text-navy',
  burst: 'bg-teal text-navy hover:bg-mustard',
  sticker: 'bg-lilac text-navy hover:bg-mustard',
  glitch: 'bg-plum text-cream hover:bg-coral hover:text-navy',
};

export function FragileButton({
  mode,
  label,
  brokenText,
  stickerText,
  stickerExpression,
  toneClass,
  compact = false,
  onBreak,
  onPlayEffect,
  onBotSpeak,
  onBumpRage,
  onNotify,
}: FragileButtonProps) {
  const [phase, setPhase] = useState<'intact' | 'breaking' | 'broken'>('intact');
  const [reaction, setReaction] = useState<LocalReaction | null>(null);
  const reactionIdRef = useRef(1);

  const fireReaction = (expression: StickerExpression, text: string) => {
    const id = reactionIdRef.current++;
    setReaction({ id, expression, text });
    window.setTimeout(() => {
      setReaction((prev) => (prev?.id === id ? null : prev));
    }, 2500);
  };

  const handleClick = () => {
    if (phase !== 'intact') return;
    setPhase('breaking');
    onBumpRage?.(6);
    onBreak?.();

    if (mode === 'glitch') {
      onPlayEffect?.('recordScratch');
    } else if (mode === 'vanish') {
      onPlayEffect?.('gasp');
    } else if (mode === 'sticker') {
      onPlayEffect?.('boing');
    } else {
      onPlayEffect?.('errorBuzzer');
    }

    fireReaction(stickerExpression, stickerText);
    onBotSpeak?.(brokenText, mode === 'sticker' ? 'smug' : 'shocked');
    onNotify?.(brokenText, 'warning');

    const delay = mode === 'crack' || mode === 'vanish' ? 420 : mode === 'split' ? 500 : 380;
    window.setTimeout(() => {
      setPhase('broken');
    }, delay);
  };

  const handleRepair = () => {
    setPhase('intact');
    onPlayEffect?.('pop');
    onNotify?.('Button duct-taped back together.', 'success');
  };

  const baseTone = toneClass ?? FRAGILE_TONES[mode];

  return (
    <div className="relative inline-flex flex-col items-center gap-1.5">
      <LocalStickerBurst reaction={reaction} />

      {phase === 'broken' ? (
        <div className="flex flex-col items-center gap-1.5">
          {mode === 'sticker' ? (
            <button
              type="button"
              onClick={handleRepair}
              title="Click to repair button"
              className="animate-sticker-pop inline-flex items-center gap-2 bg-cream-light border-2 border-navy rounded-xl px-3 py-1.5 sticker-shadow-sm cursor-pointer"
            >
              <FaceSticker expression={stickerExpression} size={36} />
              <span className="font-mono text-[11px] font-bold text-navy">
                {brokenText}
              </span>
            </button>
          ) : (
            <div
              className={`border-2 border-dashed border-navy/60 bg-cream-deep/80 rounded-md text-center ${
                compact ? 'px-3 py-1.5' : 'px-4 py-2.5'
              }`}
            >
              <p className="font-mono text-[11px] font-bold text-coral-deep leading-snug">
                {brokenText}
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={handleRepair}
            className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-navy/75 hover:text-navy underline underline-offset-2 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Repair button</span>
          </button>
        </div>
      ) : mode === 'split' && phase === 'breaking' ? (
        <div className="relative inline-flex items-center">
          <span
            className={`animate-split-left inline-flex items-center border-2 border-r-0 border-navy rounded-l-md font-display font-bold ${baseTone} ${
              compact ? 'pl-3 pr-1.5 py-2 text-xs' : 'pl-4 pr-2 py-2.5 text-sm'
            }`}
          >
            {label.slice(0, Math.ceil(label.length / 2))}
          </span>
          <span
            className={`animate-split-right inline-flex items-center border-2 border-l-0 border-navy rounded-r-md font-display font-bold ${baseTone} ${
              compact ? 'pr-3 pl-1.5 py-2 text-xs' : 'pr-4 pl-2 py-2.5 text-sm'
            }`}
          >
            {label.slice(Math.ceil(label.length / 2))}
          </span>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className={`relative inline-flex items-center justify-center gap-2 border-2 border-navy rounded-md font-display font-bold sticker-shadow-sm transition-transform cursor-pointer whitespace-nowrap hover:-translate-y-0.5 active:translate-y-0.5 ${baseTone} ${
            compact ? 'px-3.5 py-2 text-xs' : 'px-5 py-2.5 text-sm'
          } ${
            phase === 'breaking' && (mode === 'crack' || mode === 'vanish')
              ? 'animate-crack-shake'
              : phase === 'breaking' && mode === 'glitch'
                ? 'animate-glitch'
                : ''
          }`}
        >
          {/* Fracture SVG lines shown on crack break */}
          {phase === 'breaking' && mode === 'crack' && (
            <svg
              aria-hidden="true"
              viewBox="0 0 120 40"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <path
                d="M42 0 L48 14 L38 22 L52 40 M76 0 L70 18 L82 26 L72 40"
                stroke="#172D50"
                strokeWidth="3"
                fill="none"
                strokeLinejoin="round"
              />
            </svg>
          )}
          {phase === 'breaking' && mode === 'burst' && <ComicFragments />}
          {mode === 'burst' && <Bomb className="w-3.5 h-3.5 shrink-0" />}
          {mode === 'glitch' && <AlertTriangle className="w-3.5 h-3.5 shrink-0" />}
          {mode === 'crack' && <HeartCrack className="w-3.5 h-3.5 shrink-0" />}
          <span>{label}</span>
        </button>
      )}
    </div>
  );
}

interface FakeButtonProps extends SharedFeedbackProps {
  kind: FakeButtonKind;
  compact?: boolean;
  onTriggerChaosSite?: () => void;
  onActionComplete?: () => void;
}

export function FakeButton({
  kind,
  compact = false,
  onTriggerChaosSite,
  onActionComplete,
  onPlayEffect,
  onBotSpeak,
  onBumpRage,
  onNotify,
}: FakeButtonProps) {
  const [step, setStep] = useState(0);
  const [reaction, setReaction] = useState<LocalReaction | null>(null);
  const [skipOffset, setSkipOffset] = useState({ x: 0, y: 0 });
  const [skipDodges, setSkipDodges] = useState(0);
  const reactionIdRef = useRef(1);

  const fireReaction = (expression: StickerExpression, text: string) => {
    const id = reactionIdRef.current++;
    setReaction({ id, expression, text });
    window.setTimeout(() => {
      setReaction((prev) => (prev?.id === id ? null : prev));
    }, 2600);
  };

  const handleSkipHover = () => {
    if (kind !== 'skip' || skipDodges >= 2) return;
    setSkipOffset(skipDodges === 0 ? { x: 26, y: -8 } : { x: -24, y: 6 });
    setSkipDodges((n) => n + 1);
  };

  const handleClick = () => {
    onBumpRage?.(4);
    switch (kind) {
      case 'dont-click': {
        if (step === 0) {
          setStep(1);
          onPlayEffect?.('errorBuzzer');
          fireReaction('angry', 'WHO GAVE YOU PERMISSION?');
          onBotSpeak?.("I literally wrote Click Me just to test your trust issues.", 'judging');
        } else if (step === 1) {
          setStep(2);
          onPlayEffect?.('laugh');
          fireReaction('laughing', 'HAHAHAHA!');
          onNotify?.('Respect the rebellion. Still zero reward.', 'sass');
        } else {
          setStep(0);
          onPlayEffect?.('pop');
          fireReaction('deadpan', 'I EXPECTED BETTER.');
        }
        break;
      }
      case 'continue': {
        if (step === 0) {
          setStep(1);
          onPlayEffect?.('suspense');
          fireReaction('suspicious', 'ARE YOU REALLY SURE?');
          onNotify?.('Just checking your commitment. Click once more.', 'default');
        } else {
          setStep(0);
          onPlayEffect?.('celebration');
          fireReaction('celebration', 'YOU DID IT. SOMEHOW.');
          onNotify?.('Fine, you continued to absolutely nowhere.', 'success');
          onActionComplete?.();
        }
        break;
      }
      case 'free-gift': {
        setStep((s) => s + 1);
        onPlayEffect?.('disappointment');
        fireReaction('deadpan', 'Your gift is disappointment.');
        onBotSpeak?.('Congratulations! You claimed 100% pure disappointment.', 'smug');
        onNotify?.('Free gift unlocked: Disappointment (₹0 MRP).', 'warning');
        break;
      }
      case 'skip': {
        setSkipOffset({ x: 0, y: 0 });
        setSkipDodges(0);
        onPlayEffect?.('boing');
        fireReaction('confused', 'WHAT WAS THE PURPOSE?');
        onNotify?.('Okay fine, you caught Skip. Nothing was skipped.', 'default');
        onActionComplete?.();
        break;
      }
      case 'submit': {
        if (step === 0) {
          setStep(1);
          onPlayEffect?.('pop');
          fireReaction('laughing', 'Your confidence is impressive.');
          onNotify?.('Your confidence is impressive. Proceeding anyway...', 'sass');
          window.setTimeout(() => {
            setStep(0);
            onPlayEffect?.('celebration');
            onActionComplete?.();
          }, 950);
        }
        break;
      }
      case 'fix-website': {
        onPlayEffect?.('recordScratch');
        fireReaction('shocked', 'OH NO! MADE IT WORSE!');
        onBotSpeak?.('Bold move assuming I knew how to fix this website.', 'shocked');
        onNotify?.('Fix Website applied: 200% extra chaos for 3 seconds.', 'warning');
        onTriggerChaosSite?.();
        break;
      }
    }
  };

  let label = 'Click Me';
  let tone = 'bg-mustard text-navy hover:bg-coral';
  let icon = <Sparkles className="w-3.5 h-3.5 shrink-0" />;

  if (kind === 'dont-click') {
    label =
      step === 0
        ? 'Click Me'
        : step === 1
          ? "I SAID DON'T CLICK ME!"
          : 'Okay seriously, stop.';
    tone = step === 0 ? 'bg-coral text-navy' : 'bg-navy text-mustard';
    icon = <ShieldAlert className="w-3.5 h-3.5 shrink-0" />;
  } else if (kind === 'continue') {
    label = step === 0 ? 'Continue' : 'Are you REALLY sure?';
    tone = step === 0 ? 'bg-teal text-navy' : 'bg-mustard text-navy';
    icon = <Sparkles className="w-3.5 h-3.5 shrink-0" />;
  } else if (kind === 'free-gift') {
    label = step === 0 ? 'Free Gift' : 'Claim Disappointment Again';
    tone = 'bg-olive text-navy hover:bg-mustard';
    icon = <Gift className="w-3.5 h-3.5 shrink-0" />;
  } else if (kind === 'skip') {
    label = skipDodges >= 2 ? 'Fine, Skip' : 'Skip';
    tone = 'bg-cream text-navy hover:bg-lilac/60';
    icon = <RotateCcw className="w-3.5 h-3.5 shrink-0" />;
  } else if (kind === 'submit') {
    label = step === 1 ? 'Confidence noted...' : 'Submit';
    tone = 'bg-navy text-cream hover:bg-teal hover:text-navy';
    icon = <Sparkles className="w-3.5 h-3.5 shrink-0" />;
  } else if (kind === 'fix-website') {
    label = 'Fix Website';
    tone = 'bg-coral-deep text-cream hover:bg-mustard hover:text-navy';
    icon = <Wrench className="w-3.5 h-3.5 shrink-0" />;
  }

  return (
    <div className="relative inline-flex items-center">
      <LocalStickerBurst reaction={reaction} />
      <button
        type="button"
        onMouseEnter={handleSkipHover}
        onClick={handleClick}
        style={
          kind === 'skip'
            ? { transform: `translate(${skipOffset.x}px, ${skipOffset.y}px)` }
            : undefined
        }
        className={`inline-flex items-center justify-center gap-2 border-2 border-navy rounded-md font-display font-bold sticker-shadow-sm transition-all duration-150 cursor-pointer whitespace-nowrap ${tone} ${
          compact ? 'px-3.5 py-2 text-xs' : 'px-5 py-2.5 text-sm'
        }`}
      >
        {icon}
        <span>{label}</span>
      </button>
    </div>
  );
}

const CONFUSED_LABELS = [
  'Maybe Click?',
  'Is This Save?',
  'Buy Milk?',
  'Undo Life',
  'Ask Later',
  'Submit... No.',
];

interface PersonalityButtonProps extends SharedFeedbackProps {
  personality: ButtonPersonality;
}

const PERSONALITY_META: Record<
  ButtonPersonality,
  { initial: string; tag: string; tone: string }
> = {
  dramatic: {
    initial: 'Dramatic Button',
    tag: 'Drama Queen',
    tone: 'bg-coral text-navy',
  },
  lazy: {
    initial: 'Lazy Button',
    tag: 'Takes its time',
    tone: 'bg-cream-deep text-navy',
  },
  confused: {
    initial: 'Confused Button',
    tag: 'Identity crisis',
    tone: 'bg-lilac text-navy',
  },
  overconfident: {
    initial: 'Overconfident Button',
    tag: 'Ego: 100%',
    tone: 'bg-mustard text-navy',
  },
  emotional: {
    initial: 'Emotional Button',
    tag: 'Fragile feelings',
    tone: 'bg-teal text-navy',
  },
  'attention-seeking': {
    initial: 'Notice Me',
    tag: 'Needs validation',
    tone: 'bg-olive text-navy',
  },
  broken: {
    initial: 'Broken Button',
    tag: 'Always recovering',
    tone: 'bg-navy text-cream',
  },
};

export function PersonalityButton({
  personality,
  onPlayEffect,
  onBotSpeak,
  onBumpRage,
  onNotify,
}: PersonalityButtonProps) {
  const meta = PERSONALITY_META[personality];
  const [label, setLabel] = useState(meta.initial);
  const [busy, setBusy] = useState(false);
  const [glitching, setGlitching] = useState(false);
  const [nudgeVisible, setNudgeVisible] = useState(false);
  const [reaction, setReaction] = useState<LocalReaction | null>(null);
  const reactionIdRef = useRef(1);

  const fireReaction = (expression: StickerExpression, text: string) => {
    const id = reactionIdRef.current++;
    setReaction({ id, expression, text });
    window.setTimeout(() => {
      setReaction((prev) => (prev?.id === id ? null : prev));
    }, 2500);
  };

  useEffect(() => {
    if (personality !== 'attention-seeking') return;
    const t = window.setInterval(() => {
      setNudgeVisible(true);
      window.setTimeout(() => setNudgeVisible(false), 2400);
    }, 9500);
    return () => window.clearInterval(t);
  }, [personality]);

  const handleClick = () => {
    onBumpRage?.(3);
    switch (personality) {
      case 'dramatic':
        setGlitching(true);
        onPlayEffect?.('gasp');
        fireReaction('shocked', 'WHAT JUST HAPPENED?!');
        onBotSpeak?.('OH MY GODDD! You pressed the button like it owed you money.', 'shocked');
        onNotify?.('THIS BUTTON IS NOW WRITING AN AUTOBIOGRAPHY ABOUT THAT CLICK.', 'warning');
        window.setTimeout(() => setGlitching(false), 500);
        break;
      case 'lazy':
        if (busy) return;
        setBusy(true);
        setLabel('Ugh, fine... 1 sec');
        onPlayEffect?.('pop');
        window.setTimeout(() => {
          setBusy(false);
          setLabel('Done. Need a nap.');
          fireReaction('deadpan', 'TOO MUCH WORK.');
          onNotify?.('Lazy Button finally replied after stretching.', 'default');
          window.setTimeout(() => setLabel(meta.initial), 2000);
        }, 900);
        break;
      case 'confused': {
        const next =
          CONFUSED_LABELS[Math.floor(Math.random() * CONFUSED_LABELS.length)];
        setLabel(next);
        onPlayEffect?.('boing');
        fireReaction('confused', 'WHAT WAS THE PURPOSE?');
        break;
      }
      case 'overconfident':
        onPlayEffect?.('celebration');
        fireReaction('celebration', 'YOU DID IT. SOMEHOW.');
        onNotify?.('Standing ovation! Literally nobody clicks like you.', 'success');
        setLabel('Legend Confirmed');
        window.setTimeout(() => setLabel(meta.initial), 1800);
        break;
      case 'emotional':
        onPlayEffect?.('cry');
        fireReaction('crying', 'MY BUTTON!');
        onBotSpeak?.('Arey baapre, it is sobbing now. Apologize gently.', 'judging');
        setLabel('Too hard, bro :(');
        window.setTimeout(() => setLabel(meta.initial), 2000);
        break;
      case 'attention-seeking':
        setNudgeVisible(false);
        onPlayEffect?.('laugh');
        fireReaction('overexcited', 'FINALLY! HIIII!');
        onNotify?.('Thank you for validating this button emotionally.', 'sass');
        break;
      case 'broken':
        if (busy) return;
        setBusy(true);
        setGlitching(true);
        setLabel('ERR_0xNOPE...');
        onPlayEffect?.('glitch');
        fireReaction('shocked', 'BUTTON MALFUNCTION!');
        window.setTimeout(() => {
          setGlitching(false);
          setLabel('Wait... I am okay!');
          onPlayEffect?.('pop');
          window.setTimeout(() => {
            setBusy(false);
            setLabel(meta.initial);
          }, 1500);
        }, 900);
        break;
    }
  };

  return (
    <div className="relative flex flex-col items-start gap-2 bg-cream border-2 border-navy/25 rounded-xl p-4">
      <LocalStickerBurst reaction={reaction} />
      {nudgeVisible && (
        <span className="animate-bounce absolute -top-3 right-3 font-mono text-[10px] font-bold bg-navy text-mustard px-2 py-0.5 rounded-full border border-navy">
          psst... click me!
        </span>
      )}
      <span className="font-mono text-[10px] uppercase tracking-wider text-mocha">
        {meta.tag}
      </span>
      <button
        type="button"
        onClick={handleClick}
        className={`w-full inline-flex items-center justify-center border-2 border-navy rounded-md px-4 py-2.5 font-display text-sm font-bold sticker-shadow-sm transition-transform cursor-pointer hover:-translate-y-0.5 ${meta.tone} ${
          glitching ? 'animate-glitch' : ''
        }`}
      >
        {label}
      </button>
    </div>
  );
}

interface InteractiveButtonLabProps extends SharedFeedbackProps {
  onTriggerChaosSite: () => void;
}

export function InteractiveButtonLab({
  onTriggerChaosSite,
  onPlayEffect,
  onBotSpeak,
  onBumpRage,
  onNotify,
}: InteractiveButtonLabProps) {
  const shared: SharedFeedbackProps = {
    onPlayEffect,
    onBotSpeak,
    onBumpRage,
    onNotify,
  };

  return (
    <section className="bg-cream-light border-2 border-navy rounded-xl p-6 sm:p-8 space-y-10 sticker-shadow">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-navy/15 pb-5">
        <div>
          <p className="font-mono text-xs text-navy uppercase tracking-wider">
            Interactive Lab · Zero Reliable Buttons
          </p>
          <h2 className="font-dramatic text-3xl sm:text-4xl font-extrabold text-navy mt-1">
            Fragile, Fake &amp; Personality Buttons
          </h2>
        </div>
        <p className="font-note text-xl font-bold text-coral-deep -rotate-2">
          go ahead, break one...
        </p>
      </div>

      {/* 1. Fragile Buttons */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-xl font-bold text-navy">
            01. Fragile Buttons — Click and Break
          </h3>
          <span className="font-mono text-[11px] text-mocha">
            6 break modes · Repairable
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 bg-cream border-2 border-navy/20 rounded-xl p-5 pt-9">
          <div className="flex flex-col items-center gap-2 text-center">
            <FragileButton
              mode="crack"
              label="Crack Me"
              brokenText="BRO BRO BRO! YOU BROKE IT!"
              stickerText="MY BUTTON!"
              stickerExpression="crying"
              {...shared}
            />
            <span className="font-mono text-[10px] text-mocha">
              Fractures &amp; collapses
            </span>
          </div>
          <div className="flex flex-col items-center gap-2 text-center">
            <FragileButton
              mode="split"
              label="Split Decision"
              brokenText="AREY BAAPRE! BUTTON GELA!"
              stickerText="WHAT JUST HAPPENED?!"
              stickerExpression="shocked"
              {...shared}
            />
            <span className="font-mono text-[10px] text-mocha">
              Splits cleanly in half
            </span>
          </div>
          <div className="flex flex-col items-center gap-2 text-center">
            <FragileButton
              mode="vanish"
              label="Safe Checkout"
              brokenText="404: BUTTON NOT FOUND."
              stickerText="KAY KARTOY RE?"
              stickerExpression="confused"
              {...shared}
            />
            <span className="font-mono text-[10px] text-mocha">
              Shakes violently &amp; disappears
            </span>
          </div>
          <div className="flex flex-col items-center gap-2 text-center">
            <FragileButton
              mode="burst"
              label="Self-Destruct"
              brokenText="CONGRATULATIONS. YOU DESTROYED OUR WEBSITE."
              stickerText="HAHAHAHA!"
              stickerExpression="laughing"
              {...shared}
            />
            <span className="font-mono text-[10px] text-mocha">
              Bursts into comic fragments
            </span>
          </div>
          <div className="flex flex-col items-center gap-2 text-center">
            <FragileButton
              mode="sticker"
              label="Serious Button"
              brokenText="KAY KARTOY RE?"
              stickerText="WHO GAVE YOU PERMISSION?"
              stickerExpression="shocked"
              {...shared}
            />
            <span className="font-mono text-[10px] text-mocha">
              Morphs into a reaction sticker
            </span>
          </div>
          <div className="flex flex-col items-center gap-2 text-center">
            <FragileButton
              mode="glitch"
              label="Official Support"
              brokenText="THE BUTTON HAS RESIGNED."
              stickerText="I EXPECTED BETTER."
              stickerExpression="deadpan"
              {...shared}
            />
            <span className="font-mono text-[10px] text-mocha">
              Glitches &amp; quits its job
            </span>
          </div>
        </div>
      </div>

      {/* 2. Fake Buttons */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-xl font-bold text-navy">
            02. Fake Buttons — Certified Trust Issues
          </h3>
          <span className="font-mono text-[11px] text-mocha">
            6 misleading behaviors
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-5 bg-navy/5 border-2 border-navy/20 rounded-xl p-6 pt-9">
          <FakeButton kind="dont-click" {...shared} />
          <FakeButton kind="continue" {...shared} />
          <FakeButton kind="free-gift" {...shared} />
          <FakeButton kind="skip" {...shared} />
          <FakeButton kind="submit" {...shared} />
          <FakeButton
            kind="fix-website"
            onTriggerChaosSite={onTriggerChaosSite}
            {...shared}
          />
        </div>
      </div>

      {/* 3. Personality Buttons */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-xl font-bold text-navy">
            03. Button Personality System
          </h3>
          <span className="font-mono text-[11px] text-mocha">
            7 emotional profiles
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <PersonalityButton personality="dramatic" {...shared} />
          <PersonalityButton personality="lazy" {...shared} />
          <PersonalityButton personality="confused" {...shared} />
          <PersonalityButton personality="overconfident" {...shared} />
          <PersonalityButton personality="emotional" {...shared} />
          <PersonalityButton personality="attention-seeking" {...shared} />
          <PersonalityButton personality="broken" {...shared} />
        </div>
      </div>
    </section>
  );
}
