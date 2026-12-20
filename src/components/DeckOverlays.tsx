import { useState } from 'react';
import {
  Bookmark,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  Grid3X3,
  Keyboard,
  Layers,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Printer,
  Search,
  StickyNote,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { CHAPTERS, SlideDefinition } from '../data/slides';
import {
  TRANSITION_MODES,
  TransitionMode,
  filterSlidesByQuery,
  formatSlideNumber,
  getNextTransitionMode,
  getProgressPercent,
  getTransitionLabel,
} from '../data/deckUtils';
import { getThemeTokens } from './SlidePrimitives';
import { SLIDE_SOUND_STYLES, SlideSoundStyle, playSlideTick } from '../utils/soundFx';

interface DeckControlsProps {
  currentIndex: number;
  totalSlides: number;
  isPlaying: boolean;
  autoPlaySec: 3 | 5 | 8;
  isFullscreen: boolean;
  soundEnabled: boolean;
  soundStyle: SlideSoundStyle;
  transitionMode: TransitionMode;
  notesOpen: boolean;
  dockOpen: boolean;
  zenMode: boolean;
  isBookmarked: boolean;
  bookmarkCount: number;
  onPrev: () => void;
  onNext: () => void;
  onJump: (index: number) => void;
  onTogglePlay: () => void;
  onChangeAutoPlaySec: (sec: 3 | 5 | 8) => void;
  onToggleSound: () => void;
  onChangeSoundStyle: (style: SlideSoundStyle) => void;
  onOpenGrid: () => void;
  onToggleNotes: () => void;
  onToggleDock: () => void;
  onToggleZen: () => void;
  onToggleBookmark: () => void;
  onOpenShortcuts: () => void;
  onToggleFullscreen: () => void;
  onChangeTransition: (mode: TransitionMode) => void;
  onPrint: () => void;
}

export function FloatingDeckDock({
  currentIndex,
  totalSlides,
  isPlaying,
  autoPlaySec,
  isFullscreen,
  soundEnabled,
  soundStyle,
  transitionMode,
  notesOpen,
  dockOpen,
  zenMode,
  isBookmarked,
  bookmarkCount,
  onPrev,
  onNext,
  onJump,
  onTogglePlay,
  onChangeAutoPlaySec,
  onToggleSound,
  onChangeSoundStyle,
  onOpenGrid,
  onToggleNotes,
  onToggleDock,
  onToggleZen,
  onToggleBookmark,
  onOpenShortcuts,
  onToggleFullscreen,
  onChangeTransition,
  onPrint,
}: DeckControlsProps) {
  const progress = getProgressPercent(currentIndex, totalSlides);
  const [txMenuOpen, setTxMenuOpen] = useState(false);
  const [soundMenuOpen, setSoundMenuOpen] = useState(false);

  const closeMenus = () => {
    setTxMenuOpen(false);
    setSoundMenuOpen(false);
  };

  return (
    <>
      {/* Subtle whisper-thin bottom pull-handle when dock is tucked down */}
      {!dockOpen && (
        <div className="no-print fixed bottom-1.5 inset-x-0 z-40 flex justify-center pointer-events-none">
          <button
            type="button"
            onClick={onToggleDock}
            aria-label="เปิดแถบควบคุมด้านล่าง"
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#0E1525]/72 hover:bg-[#0E1525]/96 backdrop-blur-md text-[#E2E8F0] hover:text-[#F5BC2E] px-4 py-1 text-[11px] font-medium ring-1 ring-white/14 hover:ring-[#F5BC2E]/50 shadow-lg transition-all duration-200 cursor-pointer"
          >
            <ChevronUp className="w-3.5 h-3.5 text-[#F5BC2E]" />
            <span>แถบควบคุม</span>
            <span className="font-mono-num text-[#F5BC2E] font-bold">
              {formatSlideNumber(currentIndex)} / {totalSlides}
            </span>
          </button>
        </div>
      )}

      {/* Slide-up / slide-down main control dock */}
      <nav
        aria-label="แถบควบคุมสไลด์"
        aria-hidden={!dockOpen}
        className={`no-print fixed bottom-2 inset-x-0 z-40 flex flex-col items-center gap-1.5 px-3 pointer-events-none transition-all duration-300 ease-out ${
          dockOpen ? 'translate-y-0 opacity-100' : 'translate-y-[calc(100%+20px)] opacity-0'
        }`}
      >
        {dockOpen && soundMenuOpen && (
          <div
            role="menu"
            aria-label="เลือกเสียงการเลื่อนสไลด์"
            className="pointer-events-auto flex flex-wrap items-center justify-center gap-1 rounded-full bg-[#0F172A]/96 backdrop-blur-xl px-2.5 py-1.5 shadow-2xl ring-1 ring-[#F5BC2E]/30 anim-rise"
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => onToggleSound()}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                !soundEnabled ? 'bg-[#C81E2B] text-white' : 'text-[#CBD5E1] hover:bg-white/10 hover:text-white'
              }`}
            >
              {soundEnabled ? 'ปิดเสียง' : 'เปิดเสียง'}
            </button>
            <span className="w-px h-4 bg-white/15 mx-0.5" aria-hidden="true" />
            {SLIDE_SOUND_STYLES.map((st) => {
              const active = soundEnabled && st.id === soundStyle;
              return (
                <button
                  key={st.id}
                  type="button"
                  role="menuitem"
                  title={st.desc}
                  onClick={() => {
                    onChangeSoundStyle(st.id);
                    if (!soundEnabled) onToggleSound();
                    playSlideTick(true, 1, st.id);
                  }}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active ? 'bg-[#F5BC2E] text-[#0B111C]' : 'text-[#CBD5E1] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {st.label}
                </button>
              );
            })}
            <span className="w-px h-4 bg-white/15 mx-0.5" aria-hidden="true" />
            <div className="flex items-center gap-1">
              {([3, 5, 8] as const).map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => onChangeAutoPlaySec(sec)}
                  title={`ความเร็วเล่นอัตโนมัติ ${sec} วินาที/หน้า`}
                  className={`rounded-full px-2.5 py-1 font-mono-num text-[11px] font-semibold cursor-pointer transition-colors ${
                    autoPlaySec === sec ? 'bg-white/20 text-[#F5BC2E]' : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {sec}วิ
                </button>
              ))}
            </div>
          </div>
        )}

        {dockOpen && txMenuOpen && (
          <div
            role="menu"
            aria-label="เลือกเอฟเฟกต์เปลี่ยนสไลด์"
            className="pointer-events-auto flex items-center gap-1 rounded-full bg-[#0F172A]/96 backdrop-blur-xl px-2 py-1.5 shadow-2xl ring-1 ring-[#F5BC2E]/30 anim-rise"
          >
            {TRANSITION_MODES.map((m) => {
              const active = m.id === transitionMode;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onChangeTransition(m.id);
                    setTxMenuOpen(false);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active ? 'bg-[#F5BC2E] text-[#0B111C]' : 'text-[#CBD5E1] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        )}

        <div className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-[#0E1525]/94 backdrop-blur-xl text-[#F8FAFC] px-2.5 py-1.5 shadow-[0_18px_48px_rgba(0,0,0,0.6)] ring-1 ring-white/15 max-w-full overflow-x-auto">
          <button
            type="button"
            onClick={onPrev}
            disabled={currentIndex <= 0}
            aria-label="สไลด์ก่อนหน้า"
            className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10 hover:bg-[#F5BC2E] hover:text-[#0B111C] disabled:opacity-35 transition-colors shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 px-1 shrink-0">
            <span className="font-mono-num text-xs font-bold whitespace-nowrap">
              {formatSlideNumber(currentIndex)}
              <span className="text-white/45 font-normal"> / {totalSlides}</span>
            </span>
            <label className="sr-only" htmlFor="slide-scrubber">
              เลื่อนไปยังสไลด์
            </label>
            <input
              id="slide-scrubber"
              type="range"
              min={1}
              max={totalSlides}
              value={currentIndex + 1}
              onChange={(e) => onJump(Number(e.target.value) - 1)}
              className="hidden sm:block w-24 md:w-32 accent-[#F5BC2E] cursor-pointer"
            />
            <span className="hidden lg:inline font-mono-num text-[11px] text-[#F5BC2E] w-8 text-right">
              {progress}%
            </span>
          </div>

          <button
            type="button"
            onClick={onNext}
            disabled={currentIndex >= totalSlides - 1}
            aria-label="สไลด์ถัดไป"
            className="w-8 h-8 rounded-full flex items-center justify-center bg-[#C81E2B] hover:bg-[#E02433] disabled:opacity-35 transition-colors shrink-0 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <span className="w-px h-4 bg-white/16 mx-0.5 shrink-0" aria-hidden="true" />

          <button
            type="button"
            onClick={onOpenGrid}
            aria-label="ดูภาพรวมทั้งหมด 30 สไลด์"
            title="สารบัญ 30 สไลด์ (กด G)"
            className="inline-flex items-center gap-1 rounded-full px-2.5 h-8 text-xs font-medium bg-white/8 hover:bg-white/18 transition-colors shrink-0 cursor-pointer whitespace-nowrap"
          >
            <Grid3X3 className="w-3.5 h-3.5 text-[#F5BC2E]" />
            <span className="hidden md:inline">สารบัญ</span>
          </button>

          <button
            type="button"
            onClick={onToggleBookmark}
            aria-label={isBookmarked ? 'เอาออกจากหน้าโปรด' : 'บันทึกหน้านี้ไว้ดูซ้ำ'}
            title={bookmarkCount > 0 ? `บันทึกหน้าโปรด (${bookmarkCount} หน้า)` : 'บันทึกหน้าโปรด (กด B)'}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
              isBookmarked ? 'bg-[#F5BC2E] text-[#0B111C]' : 'bg-white/8 text-white/80 hover:bg-white/18'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => {
              setTxMenuOpen((v) => !v);
              setSoundMenuOpen(false);
            }}
            onDoubleClick={() => onChangeTransition(getNextTransitionMode(transitionMode))}
            aria-label={`เอฟเฟกต์เปลี่ยนสไลด์ ตอนนี้คือ ${getTransitionLabel(transitionMode)}`}
            aria-expanded={txMenuOpen}
            title="เลือกเอฟเฟกต์เปลี่ยนสไลด์ 3D"
            className={`hidden sm:inline-flex items-center gap-1 rounded-full px-2.5 h-8 text-xs font-medium transition-colors shrink-0 cursor-pointer whitespace-nowrap ${
              txMenuOpen ? 'bg-[#F5BC2E] text-[#0B111C]' : 'bg-white/8 hover:bg-white/18'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{getTransitionLabel(transitionMode)}</span>
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'หยุดเล่นอัตโนมัติ' : 'เล่นสไลด์อัตโนมัติ'}
            title={`เล่นอัตโนมัติ (${autoPlaySec} วิ/หน้า)`}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
              isPlaying ? 'bg-[#F5BC2E] text-[#0B111C]' : 'bg-white/8 hover:bg-white/18'
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
          </button>

          <button
            type="button"
            onClick={() => {
              setSoundMenuOpen((v) => !v);
              setTxMenuOpen(false);
            }}
            aria-label="เลือกเสียงการเลื่อนสไลด์หรือปิดเสียง"
            aria-expanded={soundMenuOpen}
            title="เปลี่ยนเสียง / ความเร็วเล่นอัตโนมัติ"
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
              soundMenuOpen
                ? 'bg-[#F5BC2E] text-[#0B111C]'
                : soundEnabled
                  ? 'bg-white/8 text-[#F5BC2E] hover:bg-white/18'
                  : 'bg-white/8 text-white/45 hover:bg-white/18'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={onToggleNotes}
            aria-label="เปิดหรือปิดโน้ตผู้บรรยาย"
            title="โน้ตผู้บรรยาย (กด N)"
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
              notesOpen ? 'bg-[#F5BC2E] text-[#0B111C]' : 'bg-white/8 hover:bg-white/18'
            }`}
          >
            <StickyNote className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleZen}
            aria-label={zenMode ? 'ออกจากโหมดอ่านเต็มตา' : 'โหมดอ่านเต็มตา (ซ่อนแถบทั้งหมด)'}
            title="โหมดอ่านเต็มตา (กด Z)"
            className={`hidden sm:flex w-8 h-8 rounded-full items-center justify-center transition-colors shrink-0 cursor-pointer ${
              zenMode ? 'bg-[#F5BC2E] text-[#0B111C]' : 'bg-white/8 hover:bg-white/18'
            }`}
          >
            {zenMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={onOpenShortcuts}
            aria-label="ดูคีย์ลัดทั้งหมด"
            title="คีย์ลัดทั้งหมด (กด ?)"
            className="hidden lg:flex w-8 h-8 rounded-full items-center justify-center bg-white/8 hover:bg-white/18 transition-colors shrink-0 cursor-pointer"
          >
            <Keyboard className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'ออกจากเต็มหน้าจอ' : 'เต็มหน้าจอ'}
            title="เต็มหน้าจอ (กด F)"
            className="hidden md:flex w-8 h-8 rounded-full items-center justify-center bg-white/8 hover:bg-white/18 transition-colors shrink-0 cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={onPrint}
            aria-label="พิมพ์หรือบันทึกเป็น PDF"
            title="พิมพ์ / PDF"
            className="hidden xl:flex w-8 h-8 rounded-full items-center justify-center bg-white/8 hover:bg-white/18 transition-colors shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
          </button>

          <span className="w-px h-4 bg-white/16 mx-0.5 shrink-0" aria-hidden="true" />

          <button
            type="button"
            onClick={() => {
              closeMenus();
              onToggleDock();
            }}
            aria-label="ซ่อนแถบควบคุมด้านล่าง"
            title="ซ่อนแถบควบคุมด้านล่าง (กด D)"
            className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-[#C81E2B] px-2.5 h-8 text-[11px] font-semibold transition-colors shrink-0 cursor-pointer whitespace-nowrap"
          >
            <ChevronDown className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">ซ่อนแถบ</span>
          </button>
        </div>
      </nav>
    </>
  );
}

interface OverviewGridProps {
  open: boolean;
  slides: SlideDefinition[];
  currentIndex: number;
  bookmarks: number[];
  onClose: () => void;
  onSelect: (index: number) => void;
}

export function OverviewGridDrawer({
  open,
  slides,
  currentIndex,
  bookmarks,
  onClose,
  onSelect,
}: OverviewGridProps) {
  const [query, setQuery] = useState('');
  const [chapterFilter, setChapterFilter] = useState<number | null>(null);
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);

  if (!open) return null;

  const baseFiltered = filterSlidesByQuery(slides, query, chapterFilter);
  const filtered = onlyBookmarks ? baseFiltered.filter((s) => bookmarks.includes(s.id)) : baseFiltered;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ภาพรวม 30 สไลด์"
      className="no-print fixed inset-0 z-50 bg-[#070B12]/94 backdrop-blur-xl flex flex-col p-4 md:p-8"
    >
      <div className="max-w-7xl w-full mx-auto flex flex-col h-full">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/12">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
              สารบัญภาพรวม 30 สไลด์
            </h2>
            <p className="text-xs md:text-sm text-[#CBD5E1] mt-0.5">
              คลิกสไลด์ใดก็ได้เพื่อเปิดทันที · แสดง {filtered.length} จาก {slides.length} หน้า
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ค้นหาเลขหน้า หรือหัวข้อ..."
                aria-label="ค้นหาสไลด์"
                className="rounded-full bg-[#151E2E] text-white placeholder:text-[#94A3B8] pl-10 pr-4 py-2 text-sm outline-none ring-1 ring-white/15 focus:ring-[#F5BC2E] w-52 sm:w-64"
              />
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="ปิดหน้าต่างสารบัญ"
              className="w-10 h-10 rounded-full bg-white/10 text-white hover:bg-[#C81E2B] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto py-3.5 shrink-0 deck-scroll">
          <button
            type="button"
            onClick={() => {
              setChapterFilter(null);
              setOnlyBookmarks(false);
            }}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              chapterFilter === null && !onlyBookmarks
                ? 'bg-[#F5BC2E] text-[#0B111C]'
                : 'bg-[#151E2E] text-[#CBD5E1] hover:bg-[#1E2B42]'
            }`}
          >
            ทั้งหมด (30)
          </button>
          <button
            type="button"
            onClick={() => setOnlyBookmarks((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              onlyBookmarks
                ? 'bg-[#C81E2B] text-white'
                : 'bg-[#151E2E] text-[#F5BC2E] hover:bg-[#1E2B42]'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${onlyBookmarks ? 'fill-white' : ''}`} />
            หน้าโปรด ({bookmarks.length})
          </button>
          {CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                setOnlyBookmarks(false);
                setChapterFilter(ch.id);
              }}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                chapterFilter === ch.id && !onlyBookmarks
                  ? 'bg-[#F5BC2E] text-[#0B111C]'
                  : 'bg-[#151E2E] text-[#CBD5E1] hover:bg-[#1E2B42]'
              }`}
            >
              บทที่ {ch.id}: {ch.shortTitle} ({ch.range})
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 overflow-y-auto pb-8 deck-scroll pr-1">
          {filtered.map((s) => {
            const idx = s.id - 1;
            const tokens = getThemeTokens(s.theme);
            const active = idx === currentIndex;
            const saved = bookmarks.includes(s.id);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  onSelect(idx);
                  onClose();
                }}
                className={`text-left rounded-[1.2rem] p-3.5 flex flex-col justify-between aspect-[16/10] transition-all cursor-pointer ${tokens.bg} ${tokens.text} ${
                  active
                    ? 'ring-[3px] ring-[#F5BC2E] scale-[1.02] shadow-xl'
                    : 'opacity-90 hover:opacity-100 hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className={`font-mono-num font-bold ${tokens.accent}`}>
                    {String(s.id).padStart(2, '0')}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {saved && <Bookmark className={`w-3.5 h-3.5 fill-current ${tokens.accent}`} />}
                    <span className={`text-[10px] truncate max-w-[70%] ${tokens.muted}`}>
                      บทที่ {s.chapterId}
                    </span>
                  </div>
                </div>
                <div className="font-display text-xs sm:text-[13px] font-bold leading-snug line-clamp-2">
                  {s.title}
                </div>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="col-span-full py-16 text-center text-[#CBD5E1] text-sm">
              {onlyBookmarks
                ? 'ยังไม่มีหน้าโปรด กดไอคอนรูปบุ๊กมาร์กในแถบควบคุมเพื่อบันทึกหน้าสำคัญ'
                : `ไม่พบสไลด์ที่ตรงกับคำค้นหา “${query}”`}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function NotesPanel({
  open,
  slide,
  onClose,
}: {
  open: boolean;
  slide: SlideDefinition;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <aside
      aria-label="โน้ตสำหรับผู้บรรยาย"
      className="no-print fixed top-12 right-3 sm:right-5 z-40 w-[calc(100%-1.5rem)] max-w-sm rounded-[1.4rem] bg-[#0E1525]/96 backdrop-blur-xl text-[#F8FAFC] p-5 shadow-2xl ring-1 ring-[#F5BC2E]/30 anim-rise"
    >
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/12">
        <div className="flex items-center gap-2 text-xs font-bold text-[#F5BC2E]">
          <StickyNote className="w-4 h-4" />
          <span>โน้ตพูดสไลด์ {String(slide.id).padStart(2, '0')} / 30</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดโน้ตผู้บรรยาย"
          className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#C81E2B] flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="font-display text-sm font-bold mt-3 text-white">{slide.title}</div>
      <p className="text-xs sm:text-[13px] text-[#CBD5E1] leading-relaxed mt-2">{slide.notes}</p>
      <div className="text-[11px] text-[#94A3B8] mt-3 pt-2.5 border-t border-white/10">
        ← / → เปลี่ยนหน้า · D ซ่อน/เปิดแถบ · B หน้าโปรด · Z เต็มตา · ? คีย์ลัด
      </div>
    </aside>
  );
}

export function ShortcutsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  const rows = [
    { key: '← / →', desc: 'เลื่อนไปยังสไลด์ก่อนหน้า / ถัดไป' },
    { key: 'D', desc: 'ซ่อน หรือ แสดงแถบควบคุมด้านล่าง' },
    { key: 'Z', desc: 'โหมดอ่านเต็มตา (ซ่อนแถบบนและล่างทั้งหมด)' },
    { key: 'B', desc: 'บันทึก / เอาออกจากรายการหน้าโปรด' },
    { key: 'G', desc: 'เปิดสารบัญภาพรวมทั้ง 30 สไลด์' },
    { key: 'N', desc: 'เปิดโน้ตคำอธิบายเพิ่มเติมสำหรับผู้บรรยาย' },
    { key: 'F', desc: 'เข้าสู่หรือออกจากโหมดเต็มหน้าจอ' },
    { key: '?', desc: 'เปิดหน้าต่างรวมคีย์ลัดนี้' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="คีย์ลัดทั้งหมด"
      onClick={onClose}
      className="no-print fixed inset-0 z-50 bg-[#05080F]/82 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-[1.5rem] bg-[#0E1525] text-white p-6 ring-1 ring-[#F5BC2E]/35 shadow-2xl anim-rise"
      >
        <div className="flex items-center justify-between pb-3 border-b border-white/12">
          <div className="flex items-center gap-2 font-display text-lg font-bold">
            <Keyboard className="w-5 h-5 text-[#F5BC2E]" />
            <span>คีย์ลัดทั้งหมด</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างคีย์ลัด"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#C81E2B] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <ul className="divide-y divide-white/8 mt-2">
          {rows.map((r) => (
            <li key={r.key} className="flex items-center justify-between gap-4 py-2.5 text-sm">
              <span className="text-[#CBD5E1]">{r.desc}</span>
              <kbd className="font-mono-num text-xs font-bold text-[#F5BC2E] bg-white/10 px-2.5 py-1 rounded-md shrink-0">
                {r.key}
              </kbd>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
