import { useState } from 'react';
import { Dices, RefreshCw, Sparkles, Wand2 } from 'lucide-react';
import {
  EXCUSES,
  GENERATOR_ADJECTIVES,
  GENERATOR_ITEMS,
  GENERATOR_SLOGANS,
  UNLUCKY_VERDICTS,
} from '../data/siteContent';
import type { BotMood } from '../types/store';

interface ChaosRoomPageProps {
  onBumpRage: (amount: number) => void;
  onNotify: (message: string, tone?: 'default' | 'warning' | 'success' | 'sass') => void;
  onBotSpeak: (message: string, mood: BotMood) => void;
}

interface GeneratedProduct {
  name: string;
  price: number;
  slogan: string;
  code: string;
}

interface LuckRoll {
  score: number;
  title: string;
  detail: string;
  color: string;
}

function makeRandomProduct(): GeneratedProduct {
  const adj =
    GENERATOR_ADJECTIVES[Math.floor(Math.random() * GENERATOR_ADJECTIVES.length)];
  const item =
    GENERATOR_ITEMS[Math.floor(Math.random() * GENERATOR_ITEMS.length)];
  const slogan =
    GENERATOR_SLOGANS[Math.floor(Math.random() * GENERATOR_SLOGANS.length)];
  const price = 149 + Math.floor(Math.random() * 16) * 50;
  const code = `CH-${Math.floor(100 + Math.random() * 899)}`;
  return { name: `The ${adj} ${item}`, price, slogan, code };
}

export function ChaosRoomPage({
  onBumpRage,
  onNotify,
  onBotSpeak,
}: ChaosRoomPageProps) {
  const [excuse, setExcuse] = useState(EXCUSES[0]);
  const [product, setProduct] = useState<GeneratedProduct>(() => makeRandomProduct());

  const [rolling, setRolling] = useState(false);
  const [rollProgress, setRollProgress] = useState(0);
  const [currentRoll, setCurrentRoll] = useState<LuckRoll | null>(null);
  const [history, setHistory] = useState<LuckRoll[]>([]);

  // Reluctant Button Lab state
  const [dodgeOffset, setDodgeOffset] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [dodgesRemaining, setDodgesRemaining] = useState(2);
  const [caughtCount, setCaughtCount] = useState(0);

  const rollExcuse = () => {
    const next = EXCUSES[Math.floor(Math.random() * EXCUSES.length)];
    setExcuse(next);
    onBumpRage(2);
    onNotify('New emergency excuse ready.', 'default');
  };

  const rollProduct = () => {
    const created = makeRandomProduct();
    setProduct(created);
    onBumpRage(3);
    onBotSpeak(`Behold: ${created.name}. Completely useless.`, 'suspicious');
  };

  const testLuck = () => {
    if (rolling) return;
    setRolling(true);
    setRollProgress(20);
    window.setTimeout(() => setRollProgress(62), 240);
    window.setTimeout(() => setRollProgress(91), 500);
    window.setTimeout(() => {
      const score = Math.floor(Math.random() * 101);
      const verdict =
        UNLUCKY_VERDICTS.find((v) => score >= v.min && score <= v.max) ??
        UNLUCKY_VERDICTS[1];
      const result: LuckRoll = {
        score,
        title: verdict.title,
        detail: verdict.detail,
        color: verdict.color,
      };
      setCurrentRoll(result);
      setHistory((prev) => [result, ...prev].slice(0, 5));
      setRollProgress(100);
      setRolling(false);
      onBumpRage(score >= 70 ? 10 : 4);
      onBotSpeak(`Unluckiness score: ${score}%. ${verdict.title}.`, score >= 70 ? 'shocked' : 'smug');
      onNotify(`You scored ${score}% unlucky: ${verdict.title}.`, 'sass');
    }, 760);
  };

  const handleReluctantHover = () => {
    if (dodgesRemaining <= 0) return;
    const x = dodgesRemaining === 2 ? 42 : -42;
    const y = dodgesRemaining === 2 ? -10 : 8;
    setDodgeOffset({ x, y });
    setDodgesRemaining((d) => d - 1);
  };

  const handleCatchButton = () => {
    setDodgeOffset({ x: 0, y: 0 });
    setDodgesRemaining(2);
    setCaughtCount((c) => c + 1);
    onBumpRage(5);
    onNotify('Fine, you caught the button. Feel accomplished?', 'success');
    onBotSpeak(`Patience wins. Total button captures: ${caughtCount + 1}.`, 'celebrating');
  };

  return (
    <div className="w-full paper-surface border-b border-plum/15 py-14 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-12">
        <div className="space-y-3 max-w-2xl">
          <p className="font-mono text-xs text-mocha uppercase tracking-wider">
            Page 06 · The Chaos Room — Secret Experiments
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-plum leading-tight">
            Zero productivity. Pure experimental inconvenience.
          </h1>
          <p className="text-sm sm:text-base text-plum/80 leading-relaxed">
            Welcome to the lab where we test excuses, invent campus merchandise
            that should not exist, and scientifically estimate your misfortune.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* 1. Random Excuse Generator */}
          <section className="bg-cream-light border-2 border-plum rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6 sticker-shadow">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs text-mocha uppercase">
                  Experiment 01 · Excuse Machine
                </p>
                <RefreshCw className="w-4 h-4 text-teal-deep" />
              </div>
              <h2 className="font-display text-2xl font-bold text-plum">
                Random Excuse Generator
              </h2>
              <blockquote className="bg-cream border-2 border-plum/30 rounded-lg p-5 text-base font-medium text-plum leading-relaxed min-h-[104px] flex items-center">
                &ldquo;{excuse}&rdquo;
              </blockquote>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={rollExcuse}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-teal hover:bg-teal-deep text-plum hover:text-cream-light border-2 border-plum py-3 px-4 rounded-md font-display text-sm font-bold cursor-pointer transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Generate Excuse</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(excuse).catch(() => {});
                  onNotify('Excuse copied (or mentally memorized).', 'success');
                }}
                className="px-4 py-3 rounded-md border-2 border-plum bg-cream hover:bg-mustard/50 text-xs font-mono font-semibold text-plum cursor-pointer"
              >
                Copy Excuse
              </button>
            </div>
          </section>

          {/* 2. Random Product Generator */}
          <section className="bg-cream-light border-2 border-plum rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6 sticker-shadow">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs text-mocha uppercase">
                  Experiment 02 · Merch Inventor
                </p>
                <Wand2 className="w-4 h-4 text-coral-deep" />
              </div>
              <h2 className="font-display text-2xl font-bold text-plum">
                Random Product Generator
              </h2>
              <div className="bg-lilac/25 border-2 border-plum/40 rounded-lg p-5 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-mocha">
                  <span>{product.code}</span>
                  <span>Unlikely Merch</span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <p className="font-display text-xl font-bold text-plum leading-snug">
                    {product.name}
                  </p>
                  <span className="font-mono text-lg font-bold tabular-nums text-plum shrink-0">
                    ₹{product.price}
                  </span>
                </div>
                <p className="text-sm text-plum/80">{product.slogan}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={rollProduct}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-mustard hover:bg-coral text-plum border-2 border-plum py-3 px-4 rounded-md font-display text-sm font-bold cursor-pointer transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>Invent Another Mistake</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onNotify(
                    `Pretended to add "${product.name}" to your imagination.`,
                    'sass'
                  )
                }
                className="px-4 py-3 rounded-md border-2 border-plum bg-cream hover:bg-teal/40 text-xs font-mono font-semibold text-plum cursor-pointer"
              >
                Fake Add
              </button>
            </div>
          </section>

          {/* 3. How Unlucky Are You? */}
          <section className="lg:col-span-2 bg-plum text-cream border-2 border-plum rounded-xl p-6 sm:p-8 space-y-6 sticker-shadow">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="font-mono text-xs text-mustard uppercase">
                  Experiment 03 · Scientific Misfortune Audit
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-cream">
                  How Unlucky Are You?
                </h2>
              </div>
              <button
                type="button"
                disabled={rolling}
                onClick={testLuck}
                className="inline-flex items-center justify-center gap-2 bg-coral hover:bg-mustard text-plum border-2 border-cream px-6 py-3.5 rounded-md font-display text-sm font-bold transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
              >
                <Dices className="w-4 h-4" />
                <span>{rolling ? `Calculating ${rollProgress}%...` : 'Test My Unluckiness'}</span>
              </button>
            </div>

            {rolling && (
              <div className="w-full h-3 bg-cream/20 rounded-sm overflow-hidden">
                <div
                  className="h-full bg-mustard transition-all duration-200"
                  style={{ width: `${rollProgress}%` }}
                />
              </div>
            )}

            {currentRoll ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-8 bg-cream-light text-plum border-2 border-plum rounded-xl p-6 space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-bold">
                      {currentRoll.title}
                    </h3>
                    <span className="font-mono text-4xl font-bold tabular-nums">
                      {currentRoll.score}%
                    </span>
                  </div>
                  <div className="w-full h-3 bg-cream-deep border border-plum rounded-sm overflow-hidden">
                    <div
                      className="h-full transition-all duration-300"
                      style={{
                        width: `${currentRoll.score}%`,
                        backgroundColor: currentRoll.color,
                      }}
                    />
                  </div>
                  <p className="text-sm text-mocha">{currentRoll.detail}</p>
                </div>

                <div className="lg:col-span-4 space-y-2">
                  <p className="font-mono text-[11px] uppercase text-cream/65">
                    Recent Rolls
                  </p>
                  <div className="space-y-1.5">
                    {history.map((item, idx) => (
                      <div
                        key={`${item.score}-${idx}`}
                        className="flex items-center justify-between text-xs bg-cream/10 px-3 py-2 rounded-md font-mono"
                      >
                        <span className="truncate text-cream/90">{item.title}</span>
                        <span className="tabular-nums text-mustard shrink-0 ml-2">
                          {item.score}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-cream/75 border-t border-cream/15 pt-4">
                Press the button above to let our completely unscientific random
                number generator judge your campus destiny.
              </p>
            )}
          </section>

          {/* 4. Bonus: The Reluctant Button Lab */}
          <section className="lg:col-span-2 bg-cream-light border-2 border-plum rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <p className="font-mono text-xs text-mocha uppercase">
                Experiment 04 · Mildly Evasive Interaction
              </p>
              <h2 className="font-display text-2xl font-bold text-plum">
                The Reluctant Button
              </h2>
              <p className="text-sm text-plum/80">
                It dodges twice out of sheer stubbornness, then gives in. Times
                captured: <span className="font-mono font-bold tabular-nums">{caughtCount}</span>.
              </p>
            </div>
            <div className="py-4 px-8 flex items-center justify-center">
              <button
                type="button"
                onMouseEnter={handleReluctantHover}
                onClick={handleCatchButton}
                style={{
                  transform: `translate(${dodgeOffset.x}px, ${dodgeOffset.y}px)`,
                }}
                className="bg-coral hover:bg-mustard text-plum border-2 border-plum sticker-shadow-sm px-6 py-3 rounded-md font-display text-sm font-bold transition-transform duration-150 cursor-pointer whitespace-nowrap"
              >
                {dodgesRemaining === 0 ? 'Okay fine, click me' : 'Claim Free Nothing'}
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
