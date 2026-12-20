import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { MEDIA } from '../data/media';
import { playPrologueCue } from '../utils/soundFx';
import {
  PROLOGUE_AUDIO_SRCS,
  pauseActiveNarration,
  playPrologueClip,
  preloadPrologueAudio,
  resumeActiveNarration,
  setActiveNarrationMuted,
  setActiveNarrationRate,
  stopNarration,
} from '../utils/voiceNarration';

interface OpeningCurtainProps {
  active: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onFinish: () => void;
}

interface PrologueChapter {
  year: string;
  eraTag: string;
  headline: string;
  story: string;
  highlight: string;
  image: string;
  imagePos: string;
  audioSrc: string;
  grayscale?: boolean;
}

const PROLOGUE_CHAPTERS: PrologueChapter[] = [
  {
    year: '1921',
    eraTag: 'ปฐมบท · เยาวราช',
    headline: 'ร้านเมล็ดพันธุ์ “เจียไต๋จึง”',
    story: 'เริ่มต้นด้วยคำสัญญาเดียว — เมล็ดพันธุ์ทุกซองต้องปลูกขึ้นจริง',
    highlight: 'พ.ศ. 2464 · ความซื่อสัตย์คือทุนแรก',
    image: MEDIA.yaowarat,
    imagePos: 'object-center',
    audioSrc: PROLOGUE_AUDIO_SRCS[0],
  },
  {
    year: '1950s',
    eraTag: 'วัยเยาว์ · ซัวเถา — ฮ่องกง',
    headline: 'ข้ามทะเลไปเห็นโลกก่อนใคร',
    story: 'เกิดปี 2482 เรียนที่ซัวเถาและฮ่องกง เข้าใจการค้าโลกตั้งแต่ยังหนุ่ม',
    highlight: 'มองเห็นโอกาสจาก 3 ดินแดน',
    image: MEDIA.shantou1950s,
    imagePos: 'object-center',
    audioSrc: PROLOGUE_AUDIO_SRCS[1],
    grayscale: true,
  },
  {
    year: '1979',
    eraTag: 'จุดเปลี่ยน · เสิ่นเจิ้น',
    headline: 'ใบอนุญาตลงทุนฉบับแรก “0001”',
    story: 'กล้าบุกจีนเป็นรายแรก ก่อนขยายสู่ 7-Eleven เกษตรสมัยใหม่ และเทเลคอม',
    highlight: 'พลิกเครือซีพีสู่เวทีเอเชีย',
    image: MEDIA.shenzhen,
    imagePos: 'object-center',
    audioSrc: PROLOGUE_AUDIO_SRCS[2],
  },
  {
    year: '2025',
    eraTag: 'วันนี้ · 104 ปีแห่งวิสัยทัศน์',
    headline: 'ธนินท์ เจียรวนนท์',
    story: 'ผ่านวิกฤตสู่ 21 ประเทศ พนักงาน 450,000+ คน กดเลือกบทที่สนใจได้เลย',
    highlight: 'รายได้ ~3.32 ล้านล้าน฿ · 3 ประโยชน์',
    image: MEDIA.dhaninStudioDark,
    imagePos: 'object-[68%_14%]',
    audioSrc: PROLOGUE_AUDIO_SRCS[3],
  },
];

const FALLBACK_CHAPTER_MS = 7000;

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const s = Math.floor(sec);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/**
 * Fullscreen biographical opening prologue powered by studio-grade Thai MP3 narration
 * (pre-rendered with Gemini TTS) with real currentTime/duration sync, instant pause/resume,
 * live muting, and 1.0x / 1.25x speed selection.
 */
export function OpeningCurtain({
  active,
  soundEnabled,
  onToggleSound,
  onFinish,
}: OpeningCurtainProps) {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [audioFailed, setAudioFailed] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<1 | 1.25 | 1.5>(1);
  const [progress, setProgress] = useState(0);
  const [timeLabel, setTimeLabel] = useState('0:00 / 0:00');

  const advanceTimerRef = useRef<number | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);
  const soundEnabledRef = useRef(soundEnabled);
  const rateRef = useRef(playbackRate);

  soundEnabledRef.current = soundEnabled;
  rateRef.current = playbackRate;

  const clearTimers = () => {
    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    if (fallbackTimerRef.current) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  };

  // Preload all 4 narration MP3s as soon as the prologue opens
  useEffect(() => {
    if (!active) {
      stopNarration();
      clearTimers();
      setIsSpeaking(false);
      return;
    }
    preloadPrologueAudio();
    setStep(0);
    setPaused(false);
    setProgress(0);
    setTimeLabel('0:00 / 0:00');
    setAutoplayBlocked(false);
    setAudioFailed(false);

    return () => {
      stopNarration();
      clearTimers();
    };
  }, [active]);

  // Live mute toggle without restarting the current sentence
  useEffect(() => {
    setActiveNarrationMuted(!soundEnabled);
  }, [soundEnabled]);

  // Live speed toggle without restarting the current sentence
  useEffect(() => {
    setActiveNarrationRate(playbackRate);
  }, [playbackRate]);

  // Start clip when scene changes (NOT when muting or changing speed!)
  useEffect(() => {
    if (!active) return;

    clearTimers();
    setProgress(0);
    setTimeLabel('0:00 / 0:00');
    setAutoplayBlocked(false);
    setAudioFailed(false);
    setPaused(false);

    const chapter = PROLOGUE_CHAPTERS[step];
    if (step > 0) {
      playPrologueCue(soundEnabledRef.current, step);
    }

    const goNextAuto = () => {
      advanceTimerRef.current = window.setTimeout(() => {
        if (step < PROLOGUE_CHAPTERS.length - 1) {
          setStep((s) => s + 1);
        } else {
          stopNarration();
          onFinish();
        }
      }, 240);
    };

    playPrologueClip(chapter.audioSrc, {
      muted: !soundEnabledRef.current,
      rate: rateRef.current,
      onPlay: () => {
        setIsSpeaking(true);
        setAutoplayBlocked(false);
      },
      onPause: () => {
        setIsSpeaking(false);
      },
      onProgress: (pct, cur, dur) => {
        setProgress(pct);
        setTimeLabel(`${formatTime(cur)} / ${formatTime(dur)}`);
      },
      onEnd: () => {
        setIsSpeaking(false);
        setProgress(100);
        goNextAuto();
      },
      onAutoplayBlocked: () => {
        setIsSpeaking(false);
        setAutoplayBlocked(true);
      },
      onError: () => {
        setIsSpeaking(false);
        setAudioFailed(true);
        fallbackTimerRef.current = window.setTimeout(() => {
          setProgress(100);
          goNextAuto();
        }, FALLBACK_CHAPTER_MS);
      },
    });

    return () => {
      clearTimers();
      stopNarration();
    };
  }, [active, step, onFinish]);

  // Keyboard shortcuts inside prologue
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        stopNarration();
        clearTimers();
        onFinish();
      } else if (e.key === ' ') {
        e.preventDefault();
        togglePause();
      } else if (e.key === 'ArrowRight') {
        if (step < PROLOGUE_CHAPTERS.length - 1) goStep(step + 1);
      } else if (e.key === 'ArrowLeft') {
        if (step > 0) goStep(step - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!active) return null;

  const current = PROLOGUE_CHAPTERS[step];
  const isLast = step === PROLOGUE_CHAPTERS.length - 1;

  const goStep = (next: number) => {
    clearTimers();
    stopNarration();
    const clamped = Math.max(0, Math.min(PROLOGUE_CHAPTERS.length - 1, next));
    setStep(clamped);
    setProgress(0);
    setPaused(false);
  };

  const togglePause = () => {
    if (paused || autoplayBlocked) {
      setPaused(false);
      setAutoplayBlocked(false);
      resumeActiveNarration().catch(() => {
        setAutoplayBlocked(true);
      });
    } else {
      setPaused(true);
      pauseActiveNarration();
    }
  };

  const handleClose = () => {
    stopNarration();
    clearTimers();
    onFinish();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ฉากเปิดเกริ่นประวัติ ธนินท์ เจียรวนนท์"
      className="fixed inset-0 z-[100] bg-[#0B0A09] text-[#F9F6F0] overflow-hidden flex flex-col justify-between"
    >
      {/* Crossfading background photography with gentle Ken Burns drift */}
      {PROLOGUE_CHAPTERS.map((ch, idx) => {
        const visible = idx === step;
        return (
          <div
            key={ch.year}
            aria-hidden="true"
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src={ch.image}
              alt=""
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover ${ch.imagePos} transition-transform duration-[16000ms] ease-out ${
                visible ? 'scale-[1.08]' : 'scale-100'
              } ${ch.grayscale ? 'grayscale contrast-110' : ''} ${idx === 3 ? 'opacity-82' : 'opacity-58'}`}
            />
          </div>
        );
      })}

      {/* Warm cinema scrim (ensures crisp legibility and conceals bottom-left photo mark) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0B0A09]/96 via-[#0B0A09]/76 to-[#0B0A09]/34"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_top,#0B0A09_0%,#0B0A09_14%,rgba(11,10,9,0.68)_28%,transparent_58%,rgba(11,10,9,0.62)_100%)]"
      />

      {/* Top Bar */}
      <div className="relative z-10 px-6 sm:px-12 pt-5 sm:pt-7 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#E5B342] bg-[#F9C232] shrink-0">
              <img
                src={MEDIA.cpLogo}
                alt="CP"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-[1.08]"
              />
            </div>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-medium text-[#F3EDE3] flex items-center gap-2">
                <span>
                  ฉากเปิด · บทที่{' '}
                  <strong className="font-mono-num text-[#E5B342]">
                    {step + 1} / {PROLOGUE_CHAPTERS.length}
                  </strong>
                </span>
                {soundEnabled && isSpeaking && (
                  <span
                    className="hidden sm:inline-flex items-end gap-[2px] h-3.5"
                    aria-label="กำลังบรรยายเสียงภาษาไทย"
                  >
                    <span className="voice-bar" style={{ animationDelay: '0ms' }} />
                    <span className="voice-bar" style={{ animationDelay: '160ms' }} />
                    <span className="voice-bar" style={{ animationDelay: '320ms' }} />
                  </span>
                )}
              </div>
              <div className="text-[11px] text-[#C9C1B4] truncate">
                {autoplayBlocked
                  ? 'กดปุ่ม “ฟังเสียงบรรยาย” ด้านล่างเพื่อเริ่มเล่น'
                  : audioFailed
                    ? 'โหลดเสียงไม่สำเร็จ · เลื่อนฉากอัตโนมัติแทน'
                    : !soundEnabled
                      ? 'ปิดเสียงอยู่ · แถบเวลายังเดินต่อเนื่อง'
                      : paused
                        ? 'พักไว้ชั่วคราว'
                        : `กำลังบรรยายเสียงภาษาไทย · ${timeLabel}`}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setPlaybackRate((r) => (r === 1 ? 1.25 : r === 1.25 ? 1.5 : 1))}
              title="ปรับความเร็วเสียงบรรยาย"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 px-3 h-9 font-mono-num text-xs font-semibold text-[#F3EDE3] transition-colors cursor-pointer"
            >
              {playbackRate.toFixed(playbackRate === 1 ? 1 : playbackRate === 1.5 ? 1 : 2)}×
            </button>
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'ปิดเสียงบรรยาย' : 'เปิดเสียงบรรยาย'}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                soundEnabled ? 'bg-[#E5B342]/20 text-[#E5B342] ring-1 ring-[#E5B342]/45' : 'bg-white/10 text-white/55'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="rounded-full bg-white/14 hover:bg-[#E5B342] hover:text-[#0B0A09] px-4 h-9 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              ข้ามเข้าอ่าน →
            </button>
          </div>
        </div>

        {/* 4 hairline chapter progress bars driven directly by real audio playback */}
        <div className="grid grid-cols-4 gap-2.5 max-w-xl" role="group" aria-label="เลือกฉากเกริ่นประวัติ">
          {PROLOGUE_CHAPTERS.map((ch, idx) => {
            const fillWidth = idx < step ? '100%' : idx === step ? `${progress}%` : '0%';
            return (
              <button
                key={ch.year}
                type="button"
                onClick={() => goStep(idx)}
                className="text-left group cursor-pointer"
              >
                <div className="h-[3px] rounded-full bg-white/20 overflow-hidden">
                  <div
                    className="h-full bg-[#E5B342] transition-[width] duration-150 linear"
                    style={{ width: fillWidth }}
                  />
                </div>
                <div
                  className={`font-mono-num text-[11px] mt-1.5 transition-colors ${
                    idx === step ? 'text-[#E5B342] font-bold' : 'text-white/48 group-hover:text-white/85'
                  }`}
                >
                  {ch.year}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Center Editorial Narrative */}
      <div
        key={`prologue-text-${step}`}
        className="relative z-10 px-6 sm:px-12 lg:px-16 my-auto max-w-3xl anim-rise"
      >
        <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#E5B342] font-medium tracking-wide">
          <span className="font-mono-num text-base sm:text-lg font-bold">{current.year}</span>
          <span aria-hidden="true" className="text-white/35">·</span>
          <span>{current.eraTag}</span>
        </div>

        <h2 className="font-display balance text-[clamp(2.1rem,4.6vw,4rem)] font-bold leading-[1.12] text-white mt-3">
          {current.headline}
        </h2>

        <p className="text-sm sm:text-base lg:text-lg text-[#E6DFD5] leading-[1.7] mt-4 max-w-2xl">
          {current.story}
        </p>

        <div className="mt-6 pt-3 border-t border-white/20 inline-block text-xs sm:text-sm font-medium text-[#E5B342]">
          {current.highlight}
        </div>

        {autoplayBlocked && (
          <div className="mt-6">
            <button
              type="button"
              onClick={togglePause}
              className="inline-flex items-center gap-2 rounded-full bg-[#E5B342] hover:bg-[#F3C85D] text-[#0B0A09] px-5 py-2.5 text-sm font-bold cursor-pointer transition-colors"
            >
              <Play className="w-4 h-4 fill-[#0B0A09]" />
              <span>กดเพื่อฟังเสียงบรรยาย</span>
            </button>
          </div>
        )}
      </div>

      {/* Bottom Playback Controls */}
      <div className="relative z-10 px-6 sm:px-12 pb-6 sm:pb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => goStep(step - 1)}
            disabled={step === 0}
            aria-label="ฉากก่อนหน้า"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/22 disabled:opacity-30 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={togglePause}
            aria-label={paused || autoplayBlocked ? 'เล่นต่อ' : 'พักเสียงชั่วคราว'}
            className="inline-flex items-center gap-2 rounded-full bg-white/14 hover:bg-white/24 px-4 h-10 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            {paused || autoplayBlocked ? (
              <Play className="w-4 h-4 fill-white" />
            ) : (
              <Pause className="w-4 h-4" />
            )}
            <span>{paused || autoplayBlocked ? 'เล่นต่อ' : 'พักเสียง'}</span>
          </button>
          <span className="font-mono-num text-xs text-white/60 ml-1 hidden sm:inline">
            {timeLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={() => (isLast ? handleClose() : goStep(step + 1))}
          className="inline-flex items-center gap-2 rounded-full bg-[#A61B26] hover:bg-[#C2222F] text-white px-6 h-11 text-sm font-semibold transition-colors cursor-pointer"
        >
          <span>{isLast ? 'เข้าสู่บทที่ 1' : 'ฉากถัดไป'}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
