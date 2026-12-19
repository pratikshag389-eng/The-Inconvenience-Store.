import { useState } from 'react';
import { SlidersHorizontal, Volume2, VolumeX, X } from 'lucide-react';
import type { SoundEffectId } from '../lib/soundEffects';
import type { SoundIntensity, SoundSettings } from '../types/store';

interface SoundControlProps {
  settings: SoundSettings;
  onToggleEnabled: () => void;
  onChangeVolume: (volume: number) => void;
  onChangeIntensity: (intensity: SoundIntensity) => void;
  onPreviewSound: (effect: SoundEffectId) => void;
}

const INTENSITY_OPTIONS: Array<{ value: SoundIntensity; label: string }> = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'maximum', label: 'Maximum' },
];

const QUICK_PREVIEWS: Array<{ id: SoundEffectId; label: string }> = [
  { id: 'laugh', label: 'Laugh' },
  { id: 'recordScratch', label: 'Scratch' },
  { id: 'suspense', label: 'Suspense' },
  { id: 'boing', label: 'Boing' },
  { id: 'drumroll', label: 'Drumroll' },
  { id: 'gasp', label: 'Gasp' },
];

export function SoundControl({
  settings,
  onToggleEnabled,
  onChangeVolume,
  onChangeIntensity,
  onPreviewSound,
}: SoundControlProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 flex flex-col items-start gap-2.5 max-w-[calc(100vw-8rem)]">
      {expanded && (
        <div className="animate-modal-pop w-72 max-w-[calc(100vw-2rem)] bg-navy text-cream border-2 border-cream rounded-xl overflow-hidden sticker-shadow">
          <div className="px-4 py-3 border-b border-cream/15 flex items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold text-mustard uppercase tracking-wider">
                Meme Sound Lab
              </p>
              <p className="text-[11px] text-cream/65">
                Original synthesized SFX · OFF by default
              </p>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Close sound controls"
              className="text-cream/75 hover:text-mustard cursor-pointer p-0.5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-4">
            {/* Master toggle */}
            <button
              type="button"
              onClick={onToggleEnabled}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-md border-2 font-display text-xs font-bold transition-colors cursor-pointer ${
                settings.enabled
                  ? 'bg-mustard text-navy border-mustard hover:bg-coral hover:border-coral'
                  : 'bg-cream/10 text-cream border-cream/30 hover:border-mustard'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                {settings.enabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
                <span>{settings.enabled ? 'SOUND ON' : 'SOUND OFF'}</span>
              </span>
              <span className="font-mono text-[10px] uppercase">
                {settings.enabled ? 'Live' : 'Muted'}
              </span>
            </button>

            {/* Volume slider */}
            <label className="block space-y-1.5">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-cream/80">Volume</span>
                <span className="text-mustard tabular-nums">
                  {Math.round(settings.volume * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={Math.round(settings.volume * 100)}
                onChange={(e) => onChangeVolume(Number(e.target.value) / 100)}
                aria-label="Sound volume"
                className="w-full accent-[#E9BE55] cursor-pointer"
              />
            </label>

            {/* Intensity selector */}
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] text-cream/80">
                Meme Sound Intensity
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {INTENSITY_OPTIONS.map((opt) => {
                  const active = settings.intensity === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onChangeIntensity(opt.value)}
                      className={`py-1.5 px-2 rounded-md font-mono text-[11px] font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-coral text-navy border-coral'
                          : 'bg-cream/5 text-cream/80 border-cream/25 hover:border-mustard'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick preview pad */}
            <div className="space-y-1.5 pt-1 border-t border-cream/15">
              <p className="font-mono text-[10px] text-cream/60 uppercase">
                Quick Test
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {QUICK_PREVIEWS.map((btn) => (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => onPreviewSound(btn.id)}
                    className="py-1.5 px-2 rounded-md bg-cream/10 hover:bg-teal hover:text-navy border border-cream/20 font-mono text-[10px] font-medium text-cream transition-colors cursor-pointer"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="inline-flex items-center rounded-full border-2 border-navy bg-cream-light sticker-shadow-sm overflow-hidden">
        <button
          type="button"
          onClick={onToggleEnabled}
          aria-pressed={settings.enabled}
          aria-label={settings.enabled ? 'Mute meme sound effects' : 'Enable meme sound effects'}
          className={`inline-flex items-center gap-2 pl-3.5 pr-3 py-2 font-mono text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
            settings.enabled
              ? 'bg-mustard text-navy hover:bg-coral'
              : 'bg-cream-light text-navy hover:bg-cream-deep'
          }`}
        >
          {settings.enabled ? (
            <Volume2 className="w-3.5 h-3.5 shrink-0" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 shrink-0" />
          )}
          <span>{settings.enabled ? 'SOUND ON' : 'SOUND OFF'}</span>
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label="Open sound settings"
          className="px-2.5 py-2 border-l-2 border-navy bg-navy text-cream hover:bg-coral hover:text-navy transition-colors cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
