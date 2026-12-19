import { useEffect, useState } from 'react';
import { ChevronRight, Menu, ShoppingBag, X } from 'lucide-react';
import { ANNOUNCEMENTS, getRageTier } from '../data/catalog';
import type { PageId } from '../types/store';

interface HeaderProps {
  currentPage: PageId;
  bagCount: number;
  rageLevel: number;
  logoClickCount: number;
  onNavigate: (page: PageId) => void;
  onLogoClick: () => void;
  onResetRage: () => void;
}

const NAV_ITEMS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'support', label: 'Support' },
  { id: 'about', label: 'About' },
  { id: 'chaos', label: 'Chaos Room' },
];

export function Header({
  currentPage,
  bagCount,
  rageLevel,
  logoClickCount,
  onNavigate,
  onLogoClick,
  onResetRage,
}: HeaderProps) {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [bagHovered, setBagHovered] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!bannerVisible) return;
    const timer = window.setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [bannerVisible]);

  const tier = getRageTier(rageLevel);

  const handleNav = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <div className="sticky top-0 z-40 w-full">
      {bannerVisible && (
        <div className="w-full bg-navy text-cream border-b border-navy-soft">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-9 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono text-[11px] uppercase tracking-wider text-mustard whitespace-nowrap shrink-0">
                Notice
              </span>
              <p className="text-xs text-cream truncate">
                {ANNOUNCEMENTS[announcementIdx]}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length)
                }
                aria-label="Next announcement"
                className="text-cream/80 hover:text-mustard transition-colors p-1 cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setBannerVisible(false)}
                aria-label="Dismiss announcement"
                className="text-cream/80 hover:text-coral transition-colors p-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      <header className="w-full bg-cream-light/95 backdrop-blur-sm border-b-2 border-navy/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
          <button
            type="button"
            onClick={onLogoClick}
            title={
              logoClickCount > 0 && logoClickCount < 5
                ? `${5 - logoClickCount} more clicks for nothing special`
                : 'Definitely just a regular logo'
            }
            className="font-display text-sm sm:text-lg font-bold tracking-tight text-navy whitespace-nowrap shrink-0 cursor-pointer hover:text-mocha transition-colors text-left"
          >
            THE INCONVENIENCE STORE™
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-plum/80"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors underline-offset-4 decoration-2 ${
                    active
                      ? 'text-plum font-semibold underline decoration-coral'
                      : 'hover:text-plum hover:underline decoration-teal'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('bag')}
              onMouseEnter={() => setBagHovered(true)}
              onMouseLeave={() => setBagHovered(false)}
              className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'bag'
                  ? 'bg-coral text-plum border-2 border-plum'
                  : 'bg-plum text-cream hover:bg-mocha border-2 border-plum'
              }`}
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">
                {bagHovered && bagCount === 0
                  ? 'Empty Bag'
                  : bagHovered && bagCount > 0
                    ? 'Inspect Regrets'
                    : 'The Bag'}
              </span>
              <span className="font-mono tabular-nums bg-mustard text-plum text-xs font-semibold px-1.5 py-0.5 rounded-sm leading-none">
                {bagCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-md border-2 border-plum bg-cream text-plum cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Tablet/Mobile slide-down nav */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-plum/15 bg-cream-light px-4 py-3 flex flex-wrap gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium cursor-pointer transition-colors ${
                    active
                      ? 'bg-plum text-cream'
                      : 'bg-cream border border-plum/30 text-plum hover:bg-mustard/50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      <div className="w-full bg-cream-deep/90 border-b border-plum/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-1.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <span className="font-mono text-[11px] font-semibold text-plum whitespace-nowrap shrink-0">
              Rage Meter
            </span>
            <div
              role="progressbar"
              aria-valuenow={rageLevel}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Customer rage meter"
              className="w-24 sm:w-44 md:w-56 h-2.5 bg-cream-light border border-plum/25 rounded-sm overflow-hidden shrink-0"
            >
              <div
                className="h-full transition-transform duration-300 origin-left"
                style={{
                  transform: `scaleX(${Math.max(0.02, rageLevel / 100)})`,
                  backgroundColor: tier.colorHex,
                }}
              />
            </div>
            <span className="font-mono text-xs font-semibold tabular-nums text-plum shrink-0">
              {rageLevel}%
            </span>
            <span className="hidden sm:inline text-xs font-medium text-mocha truncate">
              — {tier.label}
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden lg:inline text-xs text-plum/65">
              {tier.comment}
            </span>
            {rageLevel >= 50 && (
              <button
                type="button"
                onClick={onResetRage}
                className="font-mono text-[11px] underline underline-offset-2 text-plum hover:text-coral-deep transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Take a deep breath
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
