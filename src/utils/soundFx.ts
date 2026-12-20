export type SlideSoundStyle = 'silk' | 'chrono' | 'crystal';

export const SLIDE_SOUND_STYLES: { id: SlideSoundStyle; label: string; desc: string }[] = [
  { id: 'silk', label: 'ซิลค์สไลด์', desc: 'เสียงลมเบาๆ + ก้องนุ่มล้ำยุค' },
  { id: 'chrono', label: 'กลไกนาฬิกา', desc: 'เสียงเฟืองหรูหรา กระชับคมชัด' },
  { id: 'crystal', label: 'คริสตัลไชม์', desc: 'เสียงแก้วใสกังวาน สะอาดสบายหู' },
];

let sharedCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtor();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

/**
 * Generates and caches a short soft noise buffer for realistic airy whoosh & mechanical textures.
 */
function getSoftNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) return noiseBuffer;
  const length = Math.floor(ctx.sampleRate * 0.45);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  // Pink-ish smoothed noise so whooshes sound warm and cinematic, never harsh
  let last = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.06 * white) / 1.06;
    data[i] = last * 3.1;
  }
  noiseBuffer = buffer;
  return buffer;
}

/**
 * Rich keynote opening harmonic chord (C major 9 pad swell + sub warmth + subtle shimmer).
 */
export function playOpeningChord(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.18, now + 0.45);
  master.gain.exponentialRampToValueAtTime(0.085, now + 1.8);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);
  master.connect(ctx.destination);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(240, now);
  filter.frequency.exponentialRampToValueAtTime(2400, now + 1.3);
  filter.frequency.exponentialRampToValueAtTime(780, now + 3.0);
  filter.connect(master);

  const freqs = [65.41, 98.0, 146.83, 164.81, 196.0, 246.94, 329.63];
  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    osc.type = idx < 2 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(f, now);
    osc.detune.setValueAtTime((idx % 2 === 0 ? 1 : -1) * 4.5, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(idx < 2 ? 0.3 : 0.13, now);
    osc.connect(g);
    g.connect(filter);

    osc.start(now + idx * 0.04);
    osc.stop(now + 3.3);
  });

  // Soft velvet whoosh opening curtain texture
  const noise = ctx.createBufferSource();
  noise.buffer = getSoftNoiseBuffer(ctx);
  const nFilter = ctx.createBiquadFilter();
  nFilter.type = 'bandpass';
  nFilter.frequency.setValueAtTime(320, now);
  nFilter.frequency.exponentialRampToValueAtTime(1400, now + 0.4);
  nFilter.Q.value = 1.6;
  const nGain = ctx.createGain();
  nGain.gain.setValueAtTime(0.0001, now);
  nGain.gain.exponentialRampToValueAtTime(0.075, now + 0.14);
  nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.44);
  noise.connect(nFilter);
  nFilter.connect(nGain);
  nGain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.45);
}

/**
 * Gentle ascending atmospheric cue when advancing scenes inside the biographical opening prologue.
 */
export function playPrologueCue(enabled: boolean, chapterIndex: number): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  // Warm pentatonic chord progression across 4 eras (1921 -> 1950s -> 1979 -> 2025)
  const chords = [
    [130.81, 196.0, 261.63], // C - origin
    [146.83, 220.0, 293.66], // D - journey
    [164.81, 246.94, 329.63], // E - expansion
    [196.0, 293.66, 392.0, 493.88], // G - global empire
  ];
  const notes = chords[Math.max(0, Math.min(chords.length - 1, chapterIndex))];
  const now = ctx.currentTime;

  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = i === 0 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, now + i * 0.06);

    gain.gain.setValueAtTime(0.0001, now + i * 0.06);
    gain.gain.exponentialRampToValueAtTime(i === 0 ? 0.06 : 0.038, now + i * 0.06 + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 1.55);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + i * 0.06);
    osc.stop(now + i * 0.06 + 1.65);
  });
}

/**
 * Refined multi-layered slide transition sound with 3 selectable cinema styles.
 */
export function playSlideTick(
  enabled: boolean,
  direction: 1 | -1 = 1,
  style: SlideSoundStyle = 'silk'
): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  if (style === 'silk') {
    // 1. Soft directional air whoosh (bandpass-swept pink noise)
    const noise = ctx.createBufferSource();
    noise.buffer = getSoftNoiseBuffer(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.9;
    const fromHz = direction >= 0 ? 420 : 1280;
    const toHz = direction >= 0 ? 1560 : 380;
    filter.frequency.setValueAtTime(fromHz, now);
    filter.frequency.exponentialRampToValueAtTime(toHz, now + 0.18);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, now);
    nGain.gain.exponentialRampToValueAtTime(0.065, now + 0.045);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.21);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.22);

    // 2. Warm subtle harmonic tail
    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.type = 'sine';
    const note = direction >= 0 ? 523.25 : 392.0; // C5 forward / G4 back
    osc.frequency.setValueAtTime(note, now + 0.03);
    oGain.gain.setValueAtTime(0.0001, now + 0.03);
    oGain.gain.exponentialRampToValueAtTime(0.022, now + 0.055);
    oGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.23);
    osc.connect(oGain);
    oGain.connect(ctx.destination);
    osc.start(now + 0.03);
    osc.stop(now + 0.25);
    return;
  }

  if (style === 'chrono') {
    // Luxury mechanical double-click detent (like a Swiss watch crown turning)
    const freqs = direction >= 0 ? [1250, 1680] : [1420, 980];
    freqs.forEach((f, idx) => {
      const t = now + idx * 0.038;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.exponentialRampToValueAtTime(f * 0.42, t + 0.028);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(idx === 0 ? 0.052 : 0.03, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.034);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.04);
    });
    return;
  }

  // 'crystal' — clean dual-tone glass bell harmonic shimmer
  const base = direction >= 0 ? 783.99 : 587.33; // G5 / D5
  [1, 1.5].forEach((ratio, idx) => {
    const t = now + idx * 0.022;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(base * ratio, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(idx === 0 ? 0.034 : 0.016, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.36);
  });
}

/**
 * Subtle watchmaker click when rotating the cover era dial.
 */
export function playDialClick(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(980, now);
  osc.frequency.exponentialRampToValueAtTime(520, now + 0.038);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.035, now + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.055);
}
