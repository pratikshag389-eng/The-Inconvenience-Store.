import { RotateCcw } from 'lucide-react';

interface AboutAndFooterProps {
  onResetStore: () => void;
  onTriggerPopup: () => void;
}

export function AboutAndFooter({ onResetStore, onTriggerPopup }: AboutAndFooterProps) {
  return (
    <>
      <section
        id="about"
        className="w-full paper-surface border-b border-plum/15 py-16 lg:py-24"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono text-xs text-mocha uppercase tracking-wider">
                Section 03 · About Our Bad Decisions
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-plum leading-tight">
                We believe shopping should take 3 minutes. We decided to make it
                take 30.
              </h2>
              <p className="text-base sm:text-lg text-plum/80 leading-relaxed max-w-xl">
                We are an imaginary store with very real commitment issues. Every
                dropdown, warning popup, and reluctant button was handcrafted to
                test your patience while remaining 100% functional from browsing to
                your final ₹0 receipt.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-6 lg:pt-8">
              <div className="bg-cream-light border-2 border-plum rounded-xl p-5 space-y-2">
                <p className="font-mono text-xs text-mocha">Policy 01</p>
                <h3 className="font-display text-lg font-bold text-plum">Returns</h3>
                <p className="text-sm text-plum/75 leading-relaxed">
                  You cannot return things you never actually paid for. Nice try.
                </p>
              </div>
              <div className="bg-cream-light border-2 border-plum rounded-xl p-5 space-y-2">
                <p className="font-mono text-xs text-mocha">Policy 02</p>
                <h3 className="font-display text-lg font-bold text-plum">Shipping</h3>
                <p className="text-sm text-plum/75 leading-relaxed">
                  Free forever because setting up shipping math sounded exhausting.
                </p>
              </div>
              <div className="bg-cream-light border-2 border-plum rounded-xl p-5 space-y-2">
                <p className="font-mono text-xs text-mocha">Policy 03</p>
                <h3 className="font-display text-lg font-bold text-plum">Support</h3>
                <p className="text-sm text-plum/75 leading-relaxed">
                  Open Thursdays from 2:13 AM to 2:14 AM, mood permitting.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full bg-plum text-cream py-14">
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
                Navigate (Slowly)
              </p>
              <ul className="space-y-2 text-sm text-cream/85">
                <li>
                  <a href="#home" className="hover:text-mustard transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-mustard transition-colors">
                    Products
                  </a>
                </li>
                <li>
                  <a href="#bag" className="hover:text-mustard transition-colors">
                    Shopping Bag
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-mustard transition-colors">
                    About Our Bad Decisions
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-cream/55">
                Useful Actions (Surprisingly)
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onResetStore}
                  className="inline-flex items-center gap-2 border border-cream/30 hover:border-mustard hover:text-mustard px-4 py-2 rounded-md text-xs font-mono transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Entire Store</span>
                </button>
                <button
                  type="button"
                  onClick={onTriggerPopup}
                  className="inline-flex items-center gap-2 border border-cream/30 hover:border-coral hover:text-coral px-4 py-2 rounded-md text-xs font-mono transition-colors cursor-pointer"
                >
                  <span>Summon Dramatic Popup</span>
                </button>
              </div>
              <p className="text-xs text-cream/55 pt-1">
                Tip: Try clicking the store logo in the header five times.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-cream/55 font-mono">
            <span>© {new Date().getFullYear()} THE INCONVENIENCE STORE™. Zero items sold.</span>
            <span>No real payments · ₹0 guaranteed</span>
          </div>
        </div>
      </footer>
    </>
  );
}
