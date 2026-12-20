import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';
import { CHAPTERS, SLIDES } from './data/slides';
import {
  CurrencyMode,
  TransitionMode,
  formatSlideHash,
  getProgressPercent,
  getTransitionClass,
  parseSlideFromHash,
  stepSlideIndex,
} from './data/deckUtils';
import { CpLogoMark, getThemeTokens } from './components/SlidePrimitives';
import { renderChapterOneAndTwo } from './components/slides/ChapterOneAndTwo';
import { renderChapterThreeAndFour } from './components/slides/ChapterThreeAndFour';
import { renderChapterFiveAndSix } from './components/slides/ChapterFiveAndSix';
import {
  FloatingDeckDock,
  NotesPanel,
  OverviewGridDrawer,
  ShortcutsModal,
} from './components/DeckOverlays';
import { OpeningCurtain } from './components/OpeningCurtain';
import { StoryHub } from './components/StoryHub';
import { SlideSoundStyle, playOpeningChord, playSlideTick } from './utils/soundFx';
import { stopNarration } from './utils/voiceNarration';

interface ExitingState {
  index: number;
  direction: 1 | -1;
  mode: TransitionMode;
  seq: number;
}

const VISITED_STORAGE_KEY = 'dhanin_hub_visited_chapters_v1';
const BOOKMARKS_STORAGE_KEY = 'dhanin_bookmarks_v1';

export default function App() {
  const totalSlides = SLIDES.length;

  const [viewMode, setViewMode] = useState<'hub' | 'reader'>(() => {
    if (typeof window !== 'undefined' && /^#slide=\d+$/i.test(window.location.hash)) {
      return 'reader';
    }
    return 'hub';
  });

  const [currentIndex, setCurrentIndex] = useState<number>(() =>
    typeof window !== 'undefined' ? parseSlideFromHash(window.location.hash, totalSlides) : 0
  );
  const [visitedChapters, setVisitedChapters] = useState<number[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(VISITED_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((n) => typeof n === 'number') : [];
    } catch {
      return [];
    }
  });
  const [bookmarks, setBookmarks] = useState<number[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((n) => typeof n === 'number') : [];
    } catch {
      return [];
    }
  });

  const [direction, setDirection] = useState<1 | -1>(1);
  const [transitionMode, setTransitionMode] = useState<TransitionMode>('cube');
  const [transitionSeq, setTransitionSeq] = useState(0);
  const [exiting, setExiting] = useState<ExitingState | null>(null);
  const [currency, setCurrency] = useState<CurrencyMode>('THB');
  const [gridOpen, setGridOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [dockOpen, setDockOpen] = useState(false); // Starts tucked cleanly down so nothing distracts the eye
  const [zenMode, setZenMode] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoPlaySec, setAutoPlaySec] = useState<3 | 5 | 8>(5);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [introActive, setIntroActive] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [soundStyle, setSoundStyle] = useState<SlideSoundStyle>('silk');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const wheelLockRef = useRef<number>(0);
  const exitTimerRef = useRef<number | null>(null);

  const markChapterVisited = useCallback((chapterId: number) => {
    setVisitedChapters((prev) => {
      if (prev.includes(chapterId)) return prev;
      const next = [...prev, chapterId];
      try {
        window.localStorage.setItem(VISITED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota issues
      }
      return next;
    });
  }, []);

  const toggleBookmark = useCallback((slideId: number) => {
    setBookmarks((prev) => {
      const next = prev.includes(slideId) ? prev.filter((id) => id !== slideId) : [...prev, slideId];
      try {
        window.localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota issues
      }
      return next;
    });
  }, []);

  const transitionTo = useCallback(
    (nextRaw: number) => {
      setCurrentIndex((prev) => {
        const next = Math.max(0, Math.min(totalSlides - 1, Math.trunc(nextRaw)));
        if (next === prev) return prev;
        const dir: 1 | -1 = next > prev ? 1 : -1;
        setDirection(dir);
        playSlideTick(soundEnabled, dir, soundStyle);
        setTransitionSeq((seq) => {
          const nextSeq = seq + 1;
          setExiting({ index: prev, direction: dir, mode: transitionMode, seq: nextSeq });
          if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
          exitTimerRef.current = window.setTimeout(() => {
            setExiting((curr) => (curr && curr.seq === nextSeq ? null : curr));
          }, 420);
          return nextSeq;
        });
        return next;
      });
    },
    [totalSlides, transitionMode, soundEnabled, soundStyle]
  );

  useEffect(() => {
    if (viewMode === 'reader') {
      markChapterVisited(SLIDES[currentIndex].chapterId);
    }
  }, [viewMode, currentIndex, markChapterVisited]);

  const openChapter = useCallback(
    (chapterId: number) => {
      const ch = CHAPTERS.find((c) => c.id === chapterId);
      const startIndex = ch ? Number.parseInt(ch.range.split('–')[0], 10) - 1 : 0;
      markChapterVisited(chapterId);
      setViewMode('reader');
      setCurrentIndex(startIndex);
      setDirection(1);
      setZenMode(false);
      playSlideTick(soundEnabled, 1, soundStyle);
    },
    [markChapterVisited, soundEnabled, soundStyle]
  );

  const openSlideFromHub = useCallback(
    (slideIndex: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, slideIndex));
      markChapterVisited(SLIDES[clamped].chapterId);
      setViewMode('reader');
      setCurrentIndex(clamped);
      setZenMode(false);
      playSlideTick(soundEnabled, 1, soundStyle);
    },
    [totalSlides, markChapterVisited, soundEnabled, soundStyle]
  );

  const returnToHub = useCallback(() => {
    stopNarration();
    setIsPlaying(false);
    setNotesOpen(false);
    setGridOpen(false);
    setShortcutsOpen(false);
    setZenMode(false);
    setViewMode('hub');
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  const handleStartIntro = useCallback(() => {
    setIntroActive(true);
    playOpeningChord(soundEnabled);
  }, [soundEnabled]);

  const handleFinishIntro = useCallback(() => {
    stopNarration();
    setIntroActive(false);
    if (viewMode === 'hub') {
      openChapter(1);
    } else if (currentIndex === 0) {
      setCurrentIndex(1);
    }
  }, [viewMode, currentIndex, openChapter]);

  const jumpTo = useCallback(
    (nextIndex: number) => {
      setViewMode('reader');
      transitionTo(nextIndex);
    },
    [transitionTo]
  );

  const goNext = useCallback(() => {
    transitionTo(stepSlideIndex(currentIndex, 1, totalSlides));
  }, [transitionTo, currentIndex, totalSlides]);

  const goPrev = useCallback(() => {
    transitionTo(stepSlideIndex(currentIndex, -1, totalSlides));
  }, [transitionTo, currentIndex, totalSlides]);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
      stopNarration();
    };
  }, []);

  useEffect(() => {
    if (viewMode !== 'reader') return;
    const hash = formatSlideHash(currentIndex, totalSlides);
    if (window.location.hash !== hash) {
      window.history.replaceState(null, '', hash);
    }
  }, [viewMode, currentIndex, totalSlides]);

  useEffect(() => {
    const onHashChange = () => {
      if (/^#slide=\d+$/i.test(window.location.hash)) {
        const next = parseSlideFromHash(window.location.hash, totalSlides);
        setViewMode('reader');
        transitionTo(next);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [totalSlides, transitionTo]);

  useEffect(() => {
    if (!isPlaying || viewMode !== 'reader') return;
    const timer = window.setInterval(() => {
      if (currentIndex >= totalSlides - 1) {
        setIsPlaying(false);
        return;
      }
      transitionTo(currentIndex + 1);
    }, autoPlaySec * 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, autoPlaySec, viewMode, currentIndex, totalSlides, transitionTo]);

  useEffect(() => {
    const handleFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', handleFs);
    return () => document.removeEventListener('fullscreenchange', handleFs);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      stageRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA');

      if (e.key === 'Escape') {
        if (introActive) return;
        setGridOpen(false);
        setNotesOpen(false);
        setShortcutsOpen(false);
        setZenMode(false);
        return;
      }
      if (inInput || gridOpen || introActive || viewMode !== 'reader') return;

      const lower = e.key.toLowerCase();
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && target?.tagName !== 'BUTTON')) {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        jumpTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        jumpTo(totalSlides - 1);
      } else if (lower === 'g') {
        setGridOpen((v) => !v);
      } else if (lower === 'n') {
        setNotesOpen((v) => !v);
      } else if (lower === 'd') {
        setDockOpen((v) => !v);
      } else if (lower === 'z') {
        setZenMode((v) => {
          if (!v) setDockOpen(false);
          return !v;
        });
      } else if (lower === 'b') {
        toggleBookmark(SLIDES[currentIndex].id);
      } else if (e.key === '?') {
        setShortcutsOpen((v) => !v);
      } else if (lower === 'f') {
        toggleFullscreen();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, jumpTo, totalSlides, gridOpen, introActive, viewMode, currentIndex, toggleFullscreen, toggleBookmark]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || window.innerWidth < 1024 || gridOpen) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: Number((-ny * 1.1).toFixed(2)), ry: Number((nx * 1.4).toFixed(2)) });
  };

  const handlePointerLeave = () => setTilt({ rx: 0, ry: 0 });

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (gridOpen || viewMode !== 'reader' || window.innerWidth < 1024) return;
    const target = e.target as HTMLElement | null;
    const scrollable = target?.closest('.overflow-y-auto') as HTMLElement | null;
    if (scrollable && scrollable.scrollHeight > scrollable.clientHeight + 4) {
      const atTop = scrollable.scrollTop <= 1;
      const atBottom = scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 1;
      if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) return;
    }

    if (Math.abs(e.deltaY) < 42 && Math.abs(e.deltaX) < 42) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 480) return;
    wheelLockRef.current = now;
    const dominant = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (dominant > 0) goNext();
    else goPrev();
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || gridOpen || viewMode !== 'reader') return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 55) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const renderSlideByIndex = (idx: number) => {
    const s = SLIDES[idx];
    const t = getThemeTokens(s.theme);
    if (s.id <= 10) {
      return renderChapterOneAndTwo({
        slide: s,
        tokens: t,
        soundEnabled,
        onStartIntro: handleStartIntro,
        onNext: goNext,
        onJump: jumpTo,
      });
    }
    if (s.id <= 20) {
      return renderChapterThreeAndFour({ slide: s, tokens: t });
    }
    return renderChapterFiveAndSix({
      slide: s,
      tokens: t,
      currency,
      onCurrencyChange: setCurrency,
      onJump: jumpTo,
      onStartIntro: handleStartIntro,
    });
  };

  const slide = SLIDES[currentIndex];
  const tokens = getThemeTokens(slide.theme);
  const progress = getProgressPercent(currentIndex, totalSlides);
  const enterClass = transitionSeq > 0 ? getTransitionClass(transitionMode, direction, 'enter') : '';
  const exitClass = exiting ? getTransitionClass(exiting.mode, exiting.direction, 'exit') : '';
  const isBookmarked = bookmarks.includes(slide.id);

  return (
    <div ref={stageRef} className="relative h-screen w-screen overflow-hidden bg-[#05080F] text-[#F5F7FA]">
      {viewMode === 'hub' ? (
        <StoryHub
          soundEnabled={soundEnabled}
          visitedChapters={visitedChapters}
          onToggleSound={() => setSoundEnabled((v) => !v)}
          onStartPrologue={handleStartIntro}
          onOpenChapter={openChapter}
          onOpenSlide={openSlideFromHub}
          onOpenGrid={() => setGridOpen(true)}
        />
      ) : (
        <div
          onWheel={handleWheel}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative h-full w-full overflow-hidden flex flex-col bg-[#070B12] bg-museum-grid"
        >
          {/* Ambient Aura behind slide */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-all duration-700"
            style={{
              background: `radial-gradient(circle at 50% 48%, ${tokens.glowHex}, transparent 66%)`,
            }}
          />

          {/* Top Progress Hairline */}
          <div className="no-print relative z-10 h-[3px] w-full bg-white/10 shrink-0">
            <div
              className="h-full bg-gradient-to-r from-[#C81E2B] via-[#F5BC2E] to-[#F5BC2E] transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Single sleek compact header row (combines title indicator to maximize slide height!) */}
          {!zenMode && (
            <header className="no-print relative z-10 flex items-center justify-between gap-3 px-3 sm:px-5 py-1.5 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={returnToHub}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-[#F5BC2E] hover:text-[#05080F] px-3 py-1 text-xs font-bold text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>หน้าหลัก</span>
                </button>
                <div className="hidden sm:flex items-center gap-2 min-w-0 text-[11px] text-[#CBD5E1]">
                  <CpLogoMark size="sm" className="!w-6 !h-6" />
                  <span className="font-mono-num text-[#F5BC2E] font-bold shrink-0">
                    {String(slide.id).padStart(2, '0')}/{totalSlides}
                  </span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span className="truncate max-w-[200px] xl:max-w-[260px] text-white font-medium">
                    {slide.title}
                  </span>
                </div>
              </div>

              <nav aria-label="บททั้ง 6" className="hidden lg:flex items-center gap-4 text-[11px] font-medium shrink-0">
                {CHAPTERS.map((ch) => {
                  const active = slide.chapterId === ch.id;
                  const firstSlideIndex = Number.parseInt(ch.range.split('–')[0], 10) - 1;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => jumpTo(firstSlideIndex)}
                      className={`cursor-pointer transition-colors whitespace-nowrap pb-0.5 ${
                        active
                          ? 'text-[#F5BC2E] border-b border-[#F5BC2E]'
                          : 'text-[#CBD5E1] hover:text-white'
                      }`}
                    >
                      {ch.shortTitle}
                    </button>
                  );
                })}
              </nav>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => jumpTo(29)}
                  className="hidden sm:inline-block text-[11px] font-medium text-[#CBD5E1] hover:text-[#F5BC2E] transition-colors whitespace-nowrap cursor-pointer"
                >
                  แหล่งอ้างอิง
                </button>
                <button
                  type="button"
                  onClick={() => setGridOpen(true)}
                  className="text-[11px] font-bold text-[#F5BC2E] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                >
                  สารบัญ 30 หน้า
                </button>
              </div>
            </header>
          )}

          {/* Exit Zen Mode floating button */}
          {zenMode && (
            <button
              type="button"
              onClick={() => setZenMode(false)}
              className="no-print fixed top-3 right-3 z-50 rounded-full bg-[#0E1525]/80 hover:bg-[#F5BC2E] hover:text-[#0B111C] text-white px-3.5 py-1.5 text-xs font-semibold ring-1 ring-white/20 backdrop-blur-md transition-colors cursor-pointer"
            >
              ออกจากโหมดเต็มตา (Z)
            </button>
          )}

          {/* Quiet Edge Side Navigation Chevrons (easy clicking even when dock is tucked down) */}
          <button
            type="button"
            onClick={goPrev}
            disabled={currentIndex <= 0}
            aria-label="ย้อนกลับ 1 สไลด์"
            className="no-print hidden md:flex fixed left-2 top-1/2 -translate-y-1/2 z-30 w-9 h-12 rounded-full items-center justify-center bg-[#0B111C]/42 hover:bg-[#0B111C]/92 text-white/75 hover:text-[#F5BC2E] ring-1 ring-white/15 backdrop-blur-sm disabled:opacity-0 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={currentIndex >= totalSlides - 1}
            aria-label="ถัดไป 1 สไลด์"
            className="no-print hidden md:flex fixed right-2 top-1/2 -translate-y-1/2 z-30 w-9 h-12 rounded-full items-center justify-center bg-[#0B111C]/42 hover:bg-[#0B111C]/92 text-white/75 hover:text-[#F5BC2E] ring-1 ring-white/15 backdrop-blur-sm disabled:opacity-0 transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* LARGER FULL-STAGE 3D DUAL-LAYER SLIDE CANVAS */}
          <main
            className={`relative z-10 flex-1 min-h-0 flex items-center justify-center px-2 sm:px-4 pt-1 deck-perspective transition-[padding] duration-300 ${
              zenMode ? 'pb-2.5' : dockOpen ? 'pb-[66px]' : 'pb-9'
            }`}
          >
            <div
              className="relative w-full h-full max-w-[1560px] transition-transform duration-300 ease-out"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              {exiting && (
                <div
                  key={`exit-${exiting.index}-${exiting.seq}`}
                  aria-hidden="true"
                  className={`slide-layer-base pointer-events-none absolute inset-0 rounded-[1.35rem] sm:rounded-[1.85rem] overflow-hidden shadow-[0_28px_72px_rgba(0,0,0,0.62)] ring-1 ring-white/10 ${exitClass}`}
                >
                  {renderSlideByIndex(exiting.index)}
                </div>
              )}

              <div
                key={`enter-${slide.id}-${transitionSeq}`}
                data-testid="active-slide"
                data-slide-id={slide.id}
                data-transition-mode={transitionMode}
                className={`slide-layer-base relative w-full h-full rounded-[1.35rem] sm:rounded-[1.85rem] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.68)] ring-1 ring-white/15 ${enterClass}`}
              >
                {renderSlideByIndex(currentIndex)}
              </div>
            </div>
          </main>

          {!zenMode && (
            <FloatingDeckDock
              currentIndex={currentIndex}
              totalSlides={totalSlides}
              isPlaying={isPlaying}
              autoPlaySec={autoPlaySec}
              isFullscreen={isFullscreen}
              soundEnabled={soundEnabled}
              soundStyle={soundStyle}
              transitionMode={transitionMode}
              notesOpen={notesOpen}
              dockOpen={dockOpen}
              zenMode={zenMode}
              isBookmarked={isBookmarked}
              bookmarkCount={bookmarks.length}
              onPrev={goPrev}
              onNext={goNext}
              onJump={jumpTo}
              onTogglePlay={() => setIsPlaying((p) => !p)}
              onChangeAutoPlaySec={setAutoPlaySec}
              onToggleSound={() => setSoundEnabled((v) => !v)}
              onChangeSoundStyle={setSoundStyle}
              onOpenGrid={() => setGridOpen(true)}
              onToggleNotes={() => setNotesOpen((v) => !v)}
              onToggleDock={() => setDockOpen((v) => !v)}
              onToggleZen={() => {
                setDockOpen(false);
                setZenMode(true);
              }}
              onToggleBookmark={() => toggleBookmark(slide.id)}
              onOpenShortcuts={() => setShortcutsOpen(true)}
              onToggleFullscreen={toggleFullscreen}
              onChangeTransition={setTransitionMode}
              onPrint={() => window.print()}
            />
          )}

          <NotesPanel open={notesOpen} slide={slide} onClose={() => setNotesOpen(false)} />
          <ShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
        </div>
      )}

      <OverviewGridDrawer
        open={gridOpen}
        slides={SLIDES}
        currentIndex={currentIndex}
        bookmarks={bookmarks}
        onClose={() => setGridOpen(false)}
        onSelect={jumpTo}
      />

      <OpeningCurtain
        active={introActive}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((v) => !v)}
        onFinish={handleFinishIntro}
      />
    </div>
  );
}
