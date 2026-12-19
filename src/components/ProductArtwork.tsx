interface ProductArtworkProps {
  artKey: string;
  alt: string;
}

/**
 * Clean studio-lit flat-lay typographic product mockups (non-cartoon) used for
 * the final 3 extended items while 20/23 items use direct studio photographs.
 */
export function ProductArtwork({ artKey, alt }: ProductArtworkProps) {
  if (artKey === 'fake-journal') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full relative flex items-center justify-center bg-[#EBE1D2] overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(circle at 22% 18%, rgba(255,255,255,0.65), transparent 58%)',
        }}
      >
        <div className="relative w-44 h-52 rounded-[4px_10px_10px_4px] bg-olive border-r-[6px] border-[#8c9d5c] shadow-[14px_18px_28px_rgba(23,45,80,0.22)] flex flex-col justify-between p-5 -rotate-3">
          <div className="absolute inset-y-0 left-0 w-4 bg-black/10 rounded-l-[4px]" />
          <div className="absolute inset-y-0 right-5 w-2.5 bg-coral shadow-inner" />
          <div className="pl-2 space-y-1">
            <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-navy/70">
              Hardcover · 192 Pages
            </p>
            <p className="font-display text-lg font-bold leading-tight text-navy">
              Fake Productivity Journal
            </p>
          </div>
          <div className="pl-2 border-t border-navy/20 pt-2">
            <p className="font-mono text-[8px] text-navy/80">☑ Look very busy</p>
            <p className="font-mono text-[8px] text-navy/45">☐ Actually start</p>
          </div>
        </div>
      </div>
    );
  }

  if (artKey === 'panic-kit') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full relative flex items-center justify-center bg-[#EAE0D0] overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(circle at 75% 22%, rgba(255,255,255,0.7), transparent 55%)',
        }}
      >
        <div className="relative w-60 h-44 rounded-lg bg-[#CF6B57] p-3 shadow-[14px_18px_30px_rgba(23,45,80,0.24)] rotate-2">
          <div className="w-full h-full rounded bg-cream-light border border-black/10 p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-navy/15 pb-2">
              <span className="font-mono text-[9px] font-semibold text-navy tracking-wider">
                BOX NO. 11:58 PM
              </span>
              <span className="font-mono text-[8px] px-1.5 py-0.5 bg-mustard text-navy rounded-sm font-bold">
                URGENT
              </span>
            </div>
            <div className="space-y-1">
              <p className="font-display text-xl font-bold leading-none text-navy">
                Assignment Panic Kit
              </p>
              <p className="font-mono text-[9px] text-mocha">
                Highlighter · Sticky notes · Blind optimism
              </p>
            </div>
            <div className="flex gap-1.5">
              <div className="h-2.5 flex-1 rounded-sm bg-mustard" />
              <div className="h-2.5 flex-1 rounded-sm bg-teal" />
              <div className="h-2.5 flex-1 rounded-sm bg-navy" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className="w-full h-full relative flex items-center justify-center bg-[#ECE2D4] overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.7), transparent 58%)',
      }}
    >
      <div className="relative w-44 h-52 rounded-[3px_10px_10px_3px] bg-mustard border-r-[6px] border-[#C99A2E] shadow-[14px_18px_28px_rgba(23,45,80,0.22)] flex flex-col justify-between p-5 rotate-2">
        <div className="absolute -left-2 inset-y-4 flex flex-col justify-between" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
            <span key={idx} className="w-4 h-1.5 rounded-full bg-navy shadow-sm" />
          ))}
        </div>
        <div className="pl-3 pt-1">
          <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-navy/70">
            Executive Edition
          </p>
        </div>
        <div className="pl-3 space-y-0.5">
          <p className="font-display text-xl font-bold leading-none text-navy">
            CEO OF
          </p>
          <p className="font-display text-xl font-bold leading-none text-coral-deep">
            NOTHING
          </p>
          <p className="font-mono text-[8px] text-navy/70 pt-1">
            Grid Notebook · 0 KPIs
          </p>
        </div>
        <div className="pl-3 border-t border-navy/20 pt-2">
          <p className="font-mono text-[8px] text-navy/65">Est. Whenever</p>
        </div>
      </div>
    </div>
  );
}
