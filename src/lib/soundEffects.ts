import type { SoundIntensity, SoundSettings } from '../types/store';

export type SoundEffectId =
  | 'cashRegister'
  | 'laugh'
  | 'cry'
  | 'sadViolin'
  | 'suspense'
  | 'recordScratch'
  | 'boing'
  | 'pop'
  | 'errorBuzzer'
  | 'gasp'
  | 'celebration'
  | 'disappointment'
  | 'glitch'
  | 'drumroll';

const RANDOM_FUNNY_POOL: SoundEffectId[] = [
  'laugh',
  'boing',
  'recordScratch',
  'gasp',
  'disappointment',
  'drumroll',
  'cry',
  'errorBuzzer',
  'sadViolin',
];

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!sharedCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      sharedCtx = new AudioCtx();
    } catch {
      return null;
    }
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

function intensityScale(intensity: SoundIntensity): {
  gain: number;
  pitchMult: number;
  timeMult: number;
} {
  switch (intensity) {
    case 'low':
      return { gain: 0.45, pitchMult: 0.96, timeMult: 0.85 };
    case 'maximum':
      return { gain: 1.25, pitchMult: 1.06, timeMult: 1.15 };
    case 'medium':
    default:
      return { gain: 0.85, pitchMult: 1, timeMult: 1 };
  }
}

export function unlockAudioContext(): void {
  getAudioContext();
}

export function playRandomFunnySound(settings: SoundSettings): SoundEffectId | null {
  if (!settings.enabled || settings.volume <= 0) return null;
  const pick =
    RANDOM_FUNNY_POOL[Math.floor(Math.random() * RANDOM_FUNNY_POOL.length)];
  playSoundEffect(pick, settings);
  return pick;
}

/**
 * Original synthesized Web Audio API meme-style sound effects.
 * Never autoplays; strictly respects settings.enabled and user gestures.
 */
export function playSoundEffect(
  effect: SoundEffectId,
  settings: SoundSettings,
  force = false
): void {
  if ((!settings.enabled && !force) || settings.volume <= 0) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const { gain: intGain, pitchMult, timeMult } = intensityScale(settings.intensity);
  const master = ctx.createGain();
  master.gain.value = Math.min(0.65, Math.max(0.02, settings.volume * 0.42 * intGain));
  master.connect(ctx.destination);

  const now = ctx.currentTime;

  switch (effect) {
    case 'cashRegister': {
      // Bright metallic drawer + double bell ding
      const notes = [1320 * pitchMult, 1760 * pitchMult];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const over = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'sine';
        over.type = 'triangle';
        const start = now + idx * 0.09;
        osc.frequency.setValueAtTime(freq, start);
        over.frequency.setValueAtTime(freq * 2.02, start);
        env.gain.setValueAtTime(0.001, start);
        env.gain.linearRampToValueAtTime(0.42, start + 0.01);
        env.gain.exponentialRampToValueAtTime(0.001, start + 0.36 * timeMult);
        osc.connect(env);
        over.connect(env);
        env.connect(master);
        osc.start(start);
        over.start(start);
        osc.stop(start + 0.4 * timeMult);
        over.stop(start + 0.4 * timeMult);
      });
      break;
    }

    case 'laugh': {
      // Playful cartoon ha-ha-ha bouncy vocal bursts
      const hops = settings.intensity === 'maximum' ? 6 : 4;
      for (let i = 0; i < hops; i++) {
        const t = now + i * 0.115;
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const env = ctx.createGain();
        osc.type = 'sawtooth';
        const base = (390 - i * 18) * pitchMult;
        osc.frequency.setValueAtTime(base * 1.15, t);
        osc.frequency.exponentialRampToValueAtTime(base * 0.78, t + 0.09);
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1100, t);
        filter.Q.value = 3.2;
        env.gain.setValueAtTime(0.001, t);
        env.gain.linearRampToValueAtTime(0.65, t + 0.018);
        env.gain.exponentialRampToValueAtTime(0.001, t + 0.095);
        osc.connect(filter);
        filter.connect(env);
        env.connect(master);
        osc.start(t);
        osc.stop(t + 0.105);
      }
      break;
    }

    case 'cry': {
      // Dramatic cartoon wah-wah-wah descending sob
      for (let i = 0; i < 3; i++) {
        const t = now + i * 0.22 * timeMult;
        const osc = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const env = ctx.createGain();
        osc.type = 'triangle';
        const top = (640 - i * 75) * pitchMult;
        osc.frequency.setValueAtTime(top, t);
        osc.frequency.linearRampToValueAtTime(top * 0.72, t + 0.2 * timeMult);
        lfo.frequency.value = 11;
        lfoGain.gain.value = 26;
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        env.gain.setValueAtTime(0.001, t);
        env.gain.linearRampToValueAtTime(0.55, t + 0.03);
        env.gain.exponentialRampToValueAtTime(0.001, t + 0.22 * timeMult);
        osc.connect(env);
        env.connect(master);
        osc.start(t);
        lfo.start(t);
        osc.stop(t + 0.24 * timeMult);
        lfo.stop(t + 0.24 * timeMult);
      }
      break;
    }

    case 'sadViolin': {
      // Short dramatic mournful vibrato phrase
      const notes = [
        { f: 440, d: 0.24 },
        { f: 415.3, d: 0.24 },
        { f: 392, d: 0.28 },
        { f: 349.2, d: 0.42 },
      ];
      let cursor = now;
      notes.forEach(({ f, d }) => {
        const dur = d * timeMult;
        const osc = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const lp = ctx.createBiquadFilter();
        const env = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f * pitchMult, cursor);
        lfo.frequency.value = 6.2;
        lfoGain.gain.value = 7;
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(1400, cursor);
        env.gain.setValueAtTime(0.001, cursor);
        env.gain.linearRampToValueAtTime(0.32, cursor + 0.05);
        env.gain.exponentialRampToValueAtTime(0.001, cursor + dur);
        osc.connect(lp);
        lp.connect(env);
        env.connect(master);
        osc.start(cursor);
        lfo.start(cursor);
        osc.stop(cursor + dur + 0.02);
        lfo.stop(cursor + dur + 0.02);
        cursor += dur * 0.92;
      });
      break;
    }

    case 'suspense': {
      // Dramatic minor sting / boom
      const freqs = [110, 130.81, 155.56, 207.65];
      const dur = 0.72 * timeMult;
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const lp = ctx.createBiquadFilter();
        const env = ctx.createGain();
        osc.type = idx === 0 ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(f * pitchMult, now);
        osc.frequency.linearRampToValueAtTime(f * 0.96 * pitchMult, now + dur);
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(900, now);
        lp.frequency.exponentialRampToValueAtTime(220, now + dur);
        env.gain.setValueAtTime(0.001, now);
        env.gain.linearRampToValueAtTime(0.28, now + 0.05);
        env.gain.exponentialRampToValueAtTime(0.001, now + dur);
        osc.connect(lp);
        lp.connect(env);
        env.connect(master);
        osc.start(now);
        osc.stop(now + dur + 0.04);
      });
      break;
    }

    case 'recordScratch': {
      // Classic vinyl scritch-scratch sweep
      const dur = 0.34 * timeMult;
      const noise = ctx.createBufferSource();
      noise.buffer = createNoiseBuffer(ctx, dur);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 5;
      bp.frequency.setValueAtTime(2400, now);
      bp.frequency.exponentialRampToValueAtTime(340, now + dur * 0.45);
      bp.frequency.exponentialRampToValueAtTime(1900, now + dur * 0.72);
      bp.frequency.exponentialRampToValueAtTime(180, now + dur);
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.001, now);
      env.gain.linearRampToValueAtTime(0.95, now + 0.02);
      env.gain.exponentialRampToValueAtTime(0.001, now + dur);
      noise.connect(bp);
      bp.connect(env);
      env.connect(master);
      noise.start(now);
      noise.stop(now + dur);
      break;
    }

    case 'boing': {
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const env = ctx.createGain();
      const dur = 0.42 * timeMult;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(180 * pitchMult, now);
      osc.frequency.exponentialRampToValueAtTime(480 * pitchMult, now + 0.14);
      osc.frequency.exponentialRampToValueAtTime(260 * pitchMult, now + dur);
      lfo.frequency.value = 18;
      lfoGain.gain.value = 55;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      env.gain.setValueAtTime(0.001, now);
      env.gain.linearRampToValueAtTime(0.7, now + 0.02);
      env.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(env);
      env.connect(master);
      osc.start(now);
      lfo.start(now);
      osc.stop(now + dur + 0.02);
      lfo.stop(now + dur + 0.02);
      break;
    }

    case 'pop': {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340 * pitchMult, now);
      osc.frequency.exponentialRampToValueAtTime(980 * pitchMult, now + 0.07);
      env.gain.setValueAtTime(0.001, now);
      env.gain.linearRampToValueAtTime(0.6, now + 0.008);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(env);
      env.connect(master);
      osc.start(now);
      osc.stop(now + 0.12);
      break;
    }

    case 'errorBuzzer': {
      // Comedy double flat game-show buzzer
      [0, 0.18].forEach((offset) => {
        const t = now + offset;
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const env = ctx.createGain();
        osc1.type = 'sawtooth';
        osc2.type = 'square';
        osc1.frequency.setValueAtTime(142 * pitchMult, t);
        osc2.frequency.setValueAtTime(151 * pitchMult, t);
        env.gain.setValueAtTime(0.001, t);
        env.gain.linearRampToValueAtTime(0.32, t + 0.015);
        env.gain.setValueAtTime(0.28, t + 0.11);
        env.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
        osc1.connect(env);
        osc2.connect(env);
        env.connect(master);
        osc1.start(t);
        osc2.start(t);
        osc1.stop(t + 0.16);
        osc2.stop(t + 0.16);
      });
      break;
    }

    case 'gasp': {
      // Quick breathy startled inhale
      const dur = 0.28 * timeMult;
      const noise = ctx.createBufferSource();
      noise.buffer = createNoiseBuffer(ctx, dur);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 2.6;
      bp.frequency.setValueAtTime(650, now);
      bp.frequency.exponentialRampToValueAtTime(2200, now + dur * 0.65);
      bp.frequency.exponentialRampToValueAtTime(900, now + dur);
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.001, now);
      env.gain.linearRampToValueAtTime(0.85, now + dur * 0.55);
      env.gain.exponentialRampToValueAtTime(0.001, now + dur);
      noise.connect(bp);
      bp.connect(env);
      env.connect(master);
      noise.start(now);
      noise.stop(now + dur);
      break;
    }

    case 'celebration': {
      // Bright uplifting fanfare chime arpeggio
      const arp = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      arp.forEach((f, idx) => {
        const t = now + idx * 0.07;
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(f * pitchMult, t);
        env.gain.setValueAtTime(0.001, t);
        env.gain.linearRampToValueAtTime(0.38, t + 0.015);
        env.gain.exponentialRampToValueAtTime(0.001, t + 0.45 * timeMult);
        osc.connect(env);
        env.connect(master);
        osc.start(t);
        osc.stop(t + 0.48 * timeMult);
      });
      break;
    }

    case 'disappointment': {
      // Classic comedy sad trombone slide (4 notes)
      const notes = [311.13, 293.66, 277.18, 261.63];
      notes.forEach((f, idx) => {
        const t = now + idx * 0.19;
        const dur = idx === 3 ? 0.45 * timeMult : 0.17;
        const osc = ctx.createOscillator();
        const lp = ctx.createBiquadFilter();
        const env = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f * pitchMult, t);
        if (idx === 3) {
          osc.frequency.linearRampToValueAtTime(f * 0.88 * pitchMult, t + dur);
        }
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(950, t);
        env.gain.setValueAtTime(0.001, t);
        env.gain.linearRampToValueAtTime(0.3, t + 0.02);
        env.gain.exponentialRampToValueAtTime(0.001, t + dur);
        osc.connect(lp);
        lp.connect(env);
        env.connect(master);
        osc.start(t);
        osc.stop(t + dur + 0.02);
      });
      break;
    }

    case 'glitch': {
      // Short digital square-wave stutter
      [0, 0.045, 0.09, 0.13].forEach((offset, idx) => {
        const t = now + offset;
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime((idx % 2 === 0 ? 920 : 280) * pitchMult, t);
        env.gain.setValueAtTime(0.26, t);
        env.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
        osc.connect(env);
        env.connect(master);
        osc.start(t);
        osc.stop(t + 0.045);
      });
      break;
    }

    case 'drumroll': {
      // Comic snare roll followed by bright cymbal splash
      const taps = 10;
      for (let i = 0; i < taps; i++) {
        const t = now + i * 0.05;
        const noise = ctx.createBufferSource();
        noise.buffer = createNoiseBuffer(ctx, 0.045);
        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 1100;
        const env = ctx.createGain();
        env.gain.setValueAtTime(0.22 + i * 0.025, t);
        env.gain.exponentialRampToValueAtTime(0.001, t + 0.042);
        noise.connect(hp);
        hp.connect(env);
        env.connect(master);
        noise.start(t);
        noise.stop(t + 0.045);
      }
      // Final punch splash
      const splashT = now + taps * 0.05 + 0.02;
      const splash = ctx.createBufferSource();
      splash.buffer = createNoiseBuffer(ctx, 0.45);
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 3200;
      const sEnv = ctx.createGain();
      sEnv.gain.setValueAtTime(0.55, splashT);
      sEnv.gain.exponentialRampToValueAtTime(0.001, splashT + 0.42);
      splash.connect(hp);
      hp.connect(sEnv);
      sEnv.connect(master);
      splash.start(splashT);
      splash.stop(splashT + 0.45);
      break;
    }
  }
}
