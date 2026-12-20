/**
 * Studio-quality Thai narration player powered by pre-rendered Gemini TTS MP3 clips.
 * Provides smooth, stutter-free playback with real progress tracking, instant pause/resume,
 * live muting, and playback speed control.
 */

export const PROLOGUE_AUDIO_SRCS = [
  '/assets/audio/prologue-0.mp3',
  '/assets/audio/prologue-1.mp3',
  '/assets/audio/prologue-2.mp3',
  '/assets/audio/prologue-3.mp3',
] as const;

let activeAudio: HTMLAudioElement | null = null;
let preloadedAudio: Map<string, HTMLAudioElement> = new Map();

export function preloadPrologueAudio(index?: number): void {
  if (typeof window === 'undefined') return;
  const targets =
    typeof index === 'number'
      ? [PROLOGUE_AUDIO_SRCS[index]].filter(Boolean)
      : [...PROLOGUE_AUDIO_SRCS];

  for (const src of targets) {
    if (!preloadedAudio.has(src)) {
      const el = new Audio();
      el.preload = 'auto';
      el.src = src;
      preloadedAudio.set(src, el);
    }
  }
}

export function stopNarration(): void {
  if (!activeAudio) return;
  try {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio.onplay = null;
    activeAudio.onpause = null;
    activeAudio.onended = null;
    activeAudio.ontimeupdate = null;
    activeAudio.onerror = null;
  } catch {
    // Ignore media teardown edge cases
  }
  activeAudio = null;
}

export interface NarrationHandlers {
  muted: boolean;
  rate?: number;
  onPlay?: () => void;
  onPause?: () => void;
  onProgress?: (percent: number, currentTime: number, duration: number) => void;
  onEnd?: () => void;
  onAutoplayBlocked?: () => void;
  onError?: () => void;
}

/**
 * Starts smooth playback for a prologue audio clip and returns the underlying HTMLAudioElement.
 */
export function playPrologueClip(src: string, handlers: NarrationHandlers): HTMLAudioElement | null {
  stopNarration();
  if (typeof window === 'undefined') return null;

  const audio = preloadedAudio.get(src) ?? new Audio(src);
  if (!preloadedAudio.has(src)) {
    audio.preload = 'auto';
    preloadedAudio.set(src, audio);
  }

  audio.currentTime = 0;
  audio.muted = handlers.muted;
  audio.playbackRate = handlers.rate ?? 1.0;

  audio.onplay = () => {
    if (activeAudio === audio) handlers.onPlay?.();
  };
  audio.onpause = () => {
    if (activeAudio === audio && !audio.ended) handlers.onPause?.();
  };
  audio.ontimeupdate = () => {
    if (activeAudio !== audio) return;
    if (audio.duration && Number.isFinite(audio.duration) && audio.duration > 0) {
      const pct = Math.min(100, (audio.currentTime / audio.duration) * 100);
      handlers.onProgress?.(pct, audio.currentTime, audio.duration);
    }
  };
  audio.onended = () => {
    if (activeAudio === audio) {
      handlers.onProgress?.(100, audio.duration || 0, audio.duration || 0);
      handlers.onEnd?.();
    }
  };
  audio.onerror = () => {
    if (activeAudio === audio) handlers.onError?.();
  };

  activeAudio = audio;

  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch((err: unknown) => {
      if (activeAudio !== audio) return;
      const name = err && typeof err === 'object' && 'name' in err ? String((err as { name: string }).name) : '';
      if (name === 'NotAllowedError') {
        handlers.onAutoplayBlocked?.();
      } else if (name !== 'AbortError') {
        handlers.onError?.();
      }
    });
  }

  return audio;
}

export function pauseActiveNarration(): void {
  if (!activeAudio) return;
  try {
    activeAudio.pause();
  } catch {
    // Ignore pause edge cases
  }
}

export function resumeActiveNarration(): Promise<void> {
  if (!activeAudio) return Promise.resolve();
  try {
    return activeAudio.play() ?? Promise.resolve();
  } catch {
    return Promise.resolve();
  }
}

export function setActiveNarrationMuted(muted: boolean): void {
  if (!activeAudio) return;
  activeAudio.muted = muted;
}

export function setActiveNarrationRate(rate: number): void {
  if (!activeAudio) return;
  activeAudio.playbackRate = rate;
}
