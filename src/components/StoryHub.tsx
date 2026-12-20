import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CHAPTERS } from '../data/slides';
import { MEDIA } from '../data/media';
import { REFERENCE_GROUPS } from '../data/sources';
import { CpLogoMark } from './SlidePrimitives';

interface StoryHubProps {
  soundEnabled: boolean;
  visitedChapters: number[];
  onToggleSound: () => void;
  onStartPrologue: () => void;
  onOpenChapter: (chapterId: number) => void;
  onOpenSlide: (slideIndex: number) => void;
  onOpenGrid: () => void;
}

const CHAPTER_CARD_META: Record<
  number,
  { image: string; imgPos: string; teaser: string; readTime: string; tag: string }
> = {
  1: {
    image: MEDIA.yaowarat,
    imgPos: 'object-center',
    teaser: 'จากเด็กชายร้านเจียไต๋จึง เรียนข้ามทะเล 3 ดินแดน สู่วัย 30 ปี',
    readTime: '2 นาที',
    tag: 'จุดเริ่มต้น',
  },
  2: {
    image: MEDIA.shenzhen,
    imgPos: 'object-center',
    teaser: 'เสิ่นเจิ้น 0001 วิกฤตต้มยำกุ้ง 1997 และดีลระดับเอเชีย',
    readTime: '3 นาที',
    tag: 'จุดเปลี่ยน',
  },
  3: {
    image: MEDIA.smartDrone,
    imgPos: 'object-center',
    teaser: 'หลัก 3 ประโยชน์ ค่านิยม 6 ข้อ และทฤษฎี “สองสูง”',
    readTime: '2 นาที',
    tag: 'วิธีคิด',
  },
  4: {
    image: MEDIA.dhaninInterview,
    imgPos: 'object-[52%_18%]',
    teaser: 'สูตรฝ่าวิกฤต 4 ขั้น และการส่งต่อผู้นำรุ่นที่ 2',
    readTime: '2 นาที',
    tag: 'การแก้เกม',
  },
  5: {
    image: MEDIA.chickenFarm,
    imgPos: 'object-center',
    teaser: 'งบจริง CP Group · CPF · CP ALL · True · Forbes 2025',
    readTime: '2 นาที',
    tag: 'ข้อมูลการเงิน',
  },
  6: {
    image: MEDIA.shanghaiPudong,
    imgPos: 'object-center',
    teaser: '5 ข้อคิดสู่คนรุ่นใหม่ อนาคตสมาร์ตฟาร์ม และแหล่งอ้างอิง',
    readTime: '2 นาที',
    tag: 'บทสรุป',
  },
};

const QUICK_STATS = [
  { value: '3.32 ล้านล้าน฿', label: 'รายได้รวมเครือ (2023)', targetSlide: 20 },
  { value: '15,245', label: 'สาขา 7-Eleven (2024)', targetSlide: 22 },
  { value: '$15.2B', label: 'Forbes 2025 (#1 ไทย)', targetSlide: 24 },
  { value: '450,000+', label: 'พนักงานใน 21 ประเทศ', targetSlide: 20 },
] as const;

/**
 * Calm, museum-editorial single-page story hub on warm archival paper (#F6F2EB).
 * Designed like an inviting interactive monograph: generous whitespace, unboxed metadata,
 * crisp photography plates, and instant click-through into any of the 6 chapters (30 slides).
 */
export function StoryHub({
  soundEnabled,
  visitedChapters,
  onToggleSound,
  onStartPrologue,
  onOpenChapter,
  onOpenSlide,
  onOpenGrid,
}: StoryHubProps) {
  const [refsOpen, setRefsOpen] = useState(false);

  useEffect(() => {
    if (!refsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setRefsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [refsOpen]);

  const completedCount = visitedChapters.length;

  return (
    <div className="relative h-screen w-screen overflow-y-auto deck-scroll bg-[#F6F2EB] text-[#181615]">
      {/* Minimal 3-Zone Museum Editorial Top Bar */}
      <header className="sticky top-0 z-30 bg-[#F6F2EB]/92 backdrop-blur-md border-b border-[#181615]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-6">
          <div className="flex items-center gap-2.5 shrink-0">
            <CpLogoMark size="sm" />
            <span className="font-display font-bold text-[15px] tracking-tight text-[#181615] whitespace-nowrap">
              ธนินท์ เจียรวนนท์
            </span>
          </div>

          <nav aria-label="นำทางหลัก" className="hidden md:flex items-center gap-7 text-xs font-medium text-[#57504A]">
            <button
              type="button"
              onClick={() => document.getElementById('chapters-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-[#181615] transition-colors cursor-pointer whitespace-nowrap"
            >
              สารบัญ 6 บท
            </button>
            <button
              type="button"
              onClick={onOpenGrid}
              className="hover:text-[#181615] transition-colors cursor-pointer whitespace-nowrap"
            >
              ดูทั้ง 30 หน้า
            </button>
            <button
              type="button"
              onClick={() => setRefsOpen(true)}
              className="hover:text-[#181615] transition-colors cursor-pointer whitespace-nowrap"
            >
              แหล่งอ้างอิง
            </button>
            <span className="text-[#7E766E] tabular-nums whitespace-nowrap">
              อ่านแล้ว {completedCount}/6 บท
            </span>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'ปิดเสียงบรรยายและเสียงประกอบ' : 'เปิดเสียงบรรยายและเสียงประกอบ'}
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#57504A] hover:text-[#181615] hover:bg-[#181615]/6 transition-colors cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={onStartPrologue}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#181615] hover:bg-[#A61B26] text-[#F6F2EB] px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>ฟังฉากเปิด</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-6 pb-8 sm:pt-7 sm:pb-10 flex flex-col gap-6 sm:gap-7">
        {/* HERO: Asymmetric Editorial Split on Warm Paper */}
        <section
          aria-label="บทนำ ธนินท์ เจียรวนนท์"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch pb-6 border-b border-[#181615]/12"
        >
          {/* Left Editorial Title Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div>
              <div className="text-xs font-medium tracking-[0.04em] text-[#7E766E]">
                อัตชีวประวัติเชิงโต้ตอบ · พ.ศ. 2464–2568 · อ่านเองได้ทุกหน้า
              </div>
              <h1 className="font-display balance text-[clamp(2.15rem,4vw,3.5rem)] font-bold leading-[1.12] tracking-tight text-[#181615] mt-2">
                จากร้านเมล็ดพันธุ์เยาวราช สู่ผู้นำอาณาจักร 21 ประเทศ
              </h1>
              <p className="text-sm sm:text-base text-[#4A443E] leading-[1.7] mt-3 max-w-xl">
                เจาะลึกเส้นทางชีวิต วิธีคิด “3 ประโยชน์” การตัดสินใจฝ่าวิกฤตปี 1997
                และตัวเลขการเงินจริงของเครือเจริญโภคภัณฑ์ — กดเลือกบทที่สนใจได้ทันทีโดยไม่ต้องรอคนบรรยาย
              </p>
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onStartPrologue}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#A61B26] hover:bg-[#8E1620] text-[#FBF9F5] px-6 py-2.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>เปิดฉากเกริ่นประวัติ (เสียงบรรยาย)</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenChapter(1)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#181615] hover:text-[#A61B26] border-b border-[#181615]/35 hover:border-[#A61B26] pb-0.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>เริ่มอ่านบทที่ 1</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Clean unboxed editorial key metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#181615]/10">
                {QUICK_STATS.map((stat) => (
                  <button
                    key={stat.label}
                    type="button"
                    onClick={() => onOpenSlide(stat.targetSlide)}
                    className="group text-left cursor-pointer"
                  >
                    <div className="font-mono-num text-base sm:text-lg font-bold text-[#181615] group-hover:text-[#A61B26] transition-colors">
                      {stat.value}
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#6B635B] mt-0.5">
                      {stat.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Gallery Portrait Plate */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <figure className="relative overflow-hidden rounded-[1.25rem] bg-[#0E0D0C] aspect-[16/10] lg:aspect-auto lg:h-[300px]">
              <img
                src={MEDIA.dhaninStudioDark}
                alt="ธนินท์ เจียรวนนท์ ประธานอาวุโสเครือเจริญโภคภัณฑ์"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[68%_10%] scale-[1.24]"
              />
              {/* Bottom editorial scrim conceals faint corner mark cleanly */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(to_top,#0E0D0C_0%,#0E0D0C_34%,rgba(14,13,12,0.82)_60%,transparent_100%)]"
              />
              <figcaption className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-[#E8E2D8]">
                <span className="font-medium">ธนินท์ เจียรวนนท์</span>
                <span className="font-mono-num text-[#E5B342]">1939 — 2025</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* CHAPTER INDEX: 6 Open Borderless Gallery Plates (3×2) */}
        <section id="chapters-section" aria-label="สารบัญ 6 บท">
          <div className="flex items-baseline justify-between gap-4 mb-4">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#181615]">
              เลือกบทที่อยากอ่าน
            </h2>
            <button
              type="button"
              onClick={onOpenGrid}
              className="text-xs font-medium text-[#6B635B] hover:text-[#A61B26] transition-colors cursor-pointer whitespace-nowrap"
            >
              ดูภาพรวมทั้ง 30 สไลด์ →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-6">
            {CHAPTERS.map((ch) => {
              const meta = CHAPTER_CARD_META[ch.id];
              const visited = visitedChapters.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onOpenChapter(ch.id)}
                  className="group text-left flex flex-col gap-2.5 cursor-pointer"
                >
                  <div className="relative overflow-hidden rounded-[0.9rem] bg-[#E8E2D8] aspect-[16/9]">
                    <img
                      src={meta.image}
                      alt={ch.title}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${meta.imgPos} transition-transform duration-500 ease-out group-hover:scale-[1.05]`}
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-[11px] text-[#6B635B]">
                      <span className="font-mono-num font-semibold text-[#A61B26]">
                        0{ch.id}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{meta.tag}</span>
                      <span aria-hidden="true">·</span>
                      <span>{meta.readTime}</span>
                      {visited && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-0.5 text-[#14532D] font-semibold">
                            <Check className="w-3 h-3" /> อ่านแล้ว
                          </span>
                        </>
                      )}
                    </div>

                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-[#181615] group-hover:text-[#A61B26] transition-colors">
                        {ch.title}
                      </h3>
                      <ArrowRight className="w-4 h-4 text-[#7E766E] shrink-0 transition-transform group-hover:translate-x-1 group-hover:text-[#A61B26]" />
                    </div>

                    <p className="text-xs sm:text-[13px] text-[#57504A] leading-snug">
                      {meta.teaser}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Quiet Single-Line Sources Footer */}
        <footer className="pt-4 border-t border-[#181615]/12 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-[#6B635B]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span className="font-semibold text-[#181615]">แหล่งอ้างอิงหลัก:</span>
            {REFERENCE_GROUPS.flatMap((g) => g.items.slice(0, 1)).map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#A61B26] underline underline-offset-4 decoration-[#181615]/20 hover:decoration-[#A61B26] transition-colors"
              >
                <span>{item.label.split('—')[0].trim()}</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setRefsOpen(true)}
            className="inline-flex items-center gap-1 font-semibold text-[#181615] hover:text-[#A61B26] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>ดูลิงก์อ้างอิงทั้งหมด (12 แหล่ง)</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </footer>
      </main>

      {/* Warm Editorial References Modal */}
      {refsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="แหล่งข้อมูลอ้างอิงทั้งหมด"
          className="fixed inset-0 z-50 bg-[#181615]/55 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setRefsOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto deck-scroll rounded-[1.5rem] bg-[#FBF9F5] text-[#181615] p-6 sm:p-7 shadow-2xl border border-[#181615]/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#181615]/12">
              <div>
                <div className="text-xs font-medium text-[#A61B26]">
                  ข้อมูลที่ตรวจสอบแล้ว · เปิดดูต้นทางได้จริง
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold mt-0.5 text-[#181615]">
                  แหล่งข้อมูลอ้างอิงทั้งหมด (12 แหล่ง)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setRefsOpen(false)}
                className="rounded-full bg-[#181615]/8 hover:bg-[#181615] hover:text-[#FBF9F5] px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer shrink-0"
              >
                ปิด ✕
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
              {REFERENCE_GROUPS.map((group) => (
                <div key={group.id} className="space-y-2">
                  <h3 className="font-display text-xs sm:text-sm font-bold text-[#A61B26] pb-1.5 border-b border-[#181615]/10">
                    {group.title}
                  </h3>
                  <ul className="divide-y divide-[#181615]/8">
                    {group.items.map((link) => (
                      <li key={link.url}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-start justify-between gap-3 py-2.5 transition-colors"
                        >
                          <div className="min-w-0">
                            <div className="text-xs sm:text-[13px] font-semibold text-[#181615] group-hover:text-[#A61B26] leading-snug">
                              {link.label}
                            </div>
                            <div className="text-[11px] text-[#6B635B] mt-0.5">{link.note}</div>
                          </div>
                          <ExternalLink className="w-3.5 h-3.5 text-[#7E766E] group-hover:text-[#A61B26] shrink-0 mt-0.5" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
