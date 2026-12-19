import { RotateCcw } from 'lucide-react';
import type { PageId } from '../types/store';

interface SiteFooterProps {
  onNavigate: (page: PageId) => void;
  onResetStore: () => void;
  onTriggerPopup: () => void;
  onTriggerGlitch: () => void;
  onTriggerWaitForIt: () => void;
  onPlayMysterySound: () => void;
  onTriggerChaosSite: () => void;
}

export function SiteFooter({
  onNavigate,
  onResetStore,
  onTriggerPopup,
  onTriggerGlitch,
  onTriggerWaitForIt,
  onPlayMysterySound,
  onTriggerChaosSite,
}: SiteFooterProps) {
  return (
    <footer className="w-full bg-navy text-cream py-14 border-t-4 border-coral">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-cream/15">
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-xl font-bold tracking-tight text-cream">
              THE INCONVENIENCE STORE™
            </p>
            <p className="text-sm text-cream/75 max-w-sm leading-relaxed">
              Shopping made unnecessarily complicated. Built for Beauty and the
              Bug (BUG_02 — WORST_UI).
            </p>
            <p className="font-mono text-xs text-mustard">
              Tumcha decision, aamchi headache.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-cream/55">
              All 6 Pages
            </p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-cream/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-mustard transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="hover:text-mustard transition-colors cursor-pointer"
                >
                  The Shop
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('bag')}
                  className="hover:text-mustard transition-colors cursor-pointer"
                >
                  The Bag
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('support')}
                  className="hover:text-mustard transition-colors cursor-pointer"
                >
                  Support
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-mustard transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('chaos')}
                  className="hover:text-mustard transition-colors cursor-pointer"
                >
                  Chaos Room
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-cream/55">
              Useful Actions (Surprisingly)
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={onResetStore}
                className="inline-flex items-center gap-2 border border-cream/30 hover:border-mustard hover:text-mustard px-3.5 py-2 rounded-md text-xs font-mono transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Store</span>
              </button>
              <button
                type="button"
                onClick={onTriggerPopup}
                className="inline-flex items-center gap-2 border border-cream/30 hover:border-coral hover:text-coral px-3.5 py-2 rounded-md text-xs font-mono transition-colors cursor-pointer"
              >
                <span>Dramatic Popup</span>
              </button>
              <button
                type="button"
                onClick={onTriggerGlitch}
                className="inline-flex items-center gap-2 border border-mustard/60 hover:bg-mustard hover:text-navy text-mustard px-3.5 py-2 rounded-md text-xs font-mono transition-colors cursor-pointer"
              >
                <span>Trigger Glitch</span>
              </button>
              <button
                type="button"
                onClick={onTriggerWaitForIt}
                className="inline-flex items-center gap-2 border border-teal/70 hover:bg-teal hover:text-navy text-teal px-3.5 py-2 rounded-md text-xs font-mono transition-colors cursor-pointer"
              >
                <span>Wait For It...</span>
              </button>
              <button
                type="button"
                onClick={onPlayMysterySound}
                className="inline-flex items-center gap-2 border border-coral/70 hover:bg-coral hover:text-navy text-coral px-3.5 py-2 rounded-md text-xs font-mono transition-colors cursor-pointer"
              >
                <span>Mystery Sound</span>
              </button>
              <button
                type="button"
                onClick={onTriggerChaosSite}
                className="inline-flex items-center gap-2 border border-lilac/70 hover:bg-lilac hover:text-navy text-lilac px-3.5 py-2 rounded-md text-xs font-mono transition-colors cursor-pointer"
              >
                <span>Fix Website</span>
              </button>
            </div>
            <p className="text-xs text-cream/55 pt-1">
              Tip: Click THE INCONVENIENCE STORE™ logo five times.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-cream/55 font-mono">
          <span>
            © {new Date().getFullYear()} THE INCONVENIENCE STORE™. Zero items
            sold.
          </span>
          <span>No real payments · ₹0 guaranteed</span>
        </div>
      </div>
    </footer>
  );
}
