import { useState } from 'react';
import { Compass, Flame, Globe2, Landmark, Play, ShieldAlert, TrendingUp, Volume2 } from 'lucide-react';
import { FOUR_ERAS_DATA, MEGA_DEALS, SlideDefinition } from '../../data/slides';
import { MEDIA } from '../../data/media';
import { playDialClick } from '../../utils/soundFx';
import {
  CpLogoMark,
  CurvedCornerAccent,
  OrganicPhoto,
  SlideFrame,
  SlideHeader,
  ThemeTokens,
} from '../SlidePrimitives';

interface SlideProps {
  slide: SlideDefinition;
  tokens: ThemeTokens;
  soundEnabled: boolean;
  onStartIntro: () => void;
  onNext: () => void;
  onJump: (index: number) => void;
}

export function renderChapterOneAndTwo(props: SlideProps) {
  switch (props.slide.id) {
    case 1:
      return <Slide01Cover {...props} />;
    case 2:
      return <Slide02FourEras {...props} />;
    case 3:
      return <Slide03Roots1921 {...props} />;
    case 4:
      return <Slide04ChildAndYouth {...props} />;
    case 5:
      return <Slide05Age30 {...props} />;
    case 6:
      return <Slide06Poultry1978 {...props} />;
    case 7:
      return <Slide07Shenzhen0001 {...props} />;
    case 8:
      return <Slide08Diversify1989 {...props} />;
    case 9:
      return <Slide09Crisis1997 {...props} />;
    case 10:
      return <Slide10MegaDeals {...props} />;
    default:
      return null;
  }
}

const COVER_ERAS = [
  {
    year: '1921',
    title: 'ร้านเมล็ดพันธุ์เยาวราช',
    stat: 'พ.ศ. 2464',
    detail: 'จุดเริ่มต้นเล็กๆ ที่สอนว่า “ความซื่อสัตย์มาก่อนกำไร”',
    ringDeg: 0,
  },
  {
    year: '1979',
    title: 'เสิ่นเจิ้น ใบอนุญาต 0001',
    stat: 'รายแรกในจีน',
    detail: 'กล้าเข้าลงทุนในวันที่คนทั้งโลกยังลังเล',
    ringDeg: 90,
  },
  {
    year: '1997',
    title: 'ฝ่าวิกฤตต้มยำกุ้ง',
    stat: 'รอด & คัมแบ็ก',
    detail: 'ตัดขายสินทรัพย์เพื่อรักษาหลัก แล้วรอ 23 ปีซื้อคืน',
    ringDeg: 180,
  },
  {
    year: '2025',
    title: 'อาณาจักร 21 ประเทศ',
    stat: '3.32 ล้านล้าน฿',
    detail: 'พนักงานกว่า 450,000 คน กับปรัชญา “3 ประโยชน์”',
    ringDeg: 270,
  },
] as const;

/**
 * UNPRECEDENTED CELESTIAL TIME-DIAL COVER
 * Pure obsidian void + seamless studio portrait fading directly out of darkness
 * + slow counter-rotating golden astrolabe rings + interactive live Era Dial (1921–2025)
 * + dedicated "เปิดฉากนำเสนอ (พร้อมเสียง)" keynote reveal trigger.
 */
function Slide01Cover({ slide, tokens, soundEnabled, onStartIntro, onJump }: SlideProps) {
  const [eraIdx, setEraIdx] = useState(3);
  const era = COVER_ERAS[eraIdx];

  return (
    <SlideFrame tokens={tokens} fullBleed className="justify-between bg-[#05070B]">
      {/* Studio Portrait melting seamlessly into pure obsidian void */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={MEDIA.dhaninStudioDark}
          alt="ธนินท์ เจียรวนนท์"
          referrerPolicy="no-referrer"
          className="absolute right-[-6%] sm:right-[-2%] lg:right-[0%] bottom-[-6%] h-[96%] sm:h-[108%] w-auto max-w-none object-cover object-top select-none opacity-92"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 68% 78% at 58% 44%, #000 42%, rgba(0,0,0,0.45) 70%, transparent 98%)',
            maskImage:
              'radial-gradient(ellipse 68% 78% at 58% 44%, #000 42%, rgba(0,0,0,0.45) 70%, transparent 98%)',
          }}
        />
        {/* Extra smooth left + bottom obsidian fade so text has 100% contrast & hides lower-left corner */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#05070B] via-[#05070B]/78 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-transparent to-[#05070B]/45" />
      </div>

      {/* Celestial Orbital Astrolabe Rings behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] lg:right-[14%] top-1/2 -translate-y-1/2 w-[380px] h-[380px] sm:w-[540px] sm:h-[540px] flex items-center justify-center opacity-70"
      >
        <div className="absolute inset-0 rounded-full border border-[#F5BC2E]/18 anim-orbit" />
        <div className="absolute inset-[10%] rounded-full border border-dashed border-white/12 anim-orbit-rev" />
        <div
          className="absolute inset-[-4%] rounded-full border-t-2 border-[#F5BC2E]/65 transition-transform duration-700 ease-out"
          style={{ transform: `rotate(${era.ringDeg}deg)` }}
        />
      </div>

      {/* Foreground Gallery Composition */}
      <div className="relative z-10 flex flex-col justify-between h-full px-6 py-5 sm:px-10 sm:py-6 lg:px-12 lg:py-7">
        {/* Quiet top editorial line */}
        <div className="flex items-center justify-between gap-4 anim-rise">
          <div className="flex items-center gap-3">
            <CpLogoMark size="md" />
            <div className="leading-tight">
              <div className="text-sm font-bold text-white tracking-wide">เครือเจริญโภคภัณฑ์</div>
              <div className="text-[11px] text-[#F5BC2E]/90">เรื่องเล่าภาวะผู้นำ · 104 ปีแห่งวิสัยทัศน์</div>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-3 text-xs font-mono-num text-white/70">
            <span>1921 — 2025</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onJump(29)}
              className="hover:text-[#F5BC2E] transition-colors cursor-pointer"
            >
              แหล่งอ้างอิง →
            </button>
          </div>
        </div>

        {/* Asymmetric Sculptural Hero Typography */}
        <div className="my-auto py-2 max-w-2xl">
          <div className="text-xs sm:text-sm text-[#F5BC2E] font-medium tracking-[0.14em] anim-rise">
            บทเรียนชีวิต · วิธีคิด · ตัวเลขจริง
          </div>

          <h1 className="font-display balance text-[clamp(2.6rem,5.9vw,5.1rem)] font-bold leading-[1.03] tracking-tight text-white mt-2 anim-rise-delay-1">
            ธนินท์
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FCE181] via-[#F5BC2E] to-[#D99518] mt-1">
              เจียรวนนท์
            </span>
          </h1>

          {/* Live changing Era Insight line controlled by the dial below */}
          <div className="mt-4 pt-3.5 border-t border-white/15 max-w-md anim-rise-delay-2">
            <div className="flex items-baseline gap-3">
              <span className="font-mono-num text-lg sm:text-xl font-bold text-[#F5BC2E]">{era.year}</span>
              <span className="font-display text-base sm:text-lg font-bold text-white">{era.title}</span>
            </div>
            <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1 leading-relaxed">
              {era.detail} <span className="text-[#F5BC2E] font-semibold">· {era.stat}</span>
            </p>
          </div>

          {/* Primary Opening Scene trigger + Silent Jump */}
          <div className="flex flex-wrap items-center gap-3 mt-5 anim-rise-delay-3">
            <button
              type="button"
              onClick={onStartIntro}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C81E2B] to-[#E02837] text-white px-7 py-3.5 text-sm sm:text-base font-bold shadow-[0_14px_40px_rgba(200,30,43,0.46)] hover:scale-[1.02] transition-all cursor-pointer whitespace-nowrap ring-1 ring-[#F5BC2E]/40"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>เปิดฉากนำเสนอ</span>
              <Volume2 className="w-4 h-4 text-[#F5BC2E]" />
            </button>
            <button
              type="button"
              onClick={() => onJump(1)}
              className="inline-flex items-center gap-2 rounded-full bg-white/8 backdrop-blur-md text-white/90 px-5 py-3.5 text-sm font-medium hover:bg-white/16 transition-colors cursor-pointer whitespace-nowrap ring-1 ring-white/18"
            >
              <span>ข้ามไปหน้า 2</span>
            </button>
          </div>
        </div>

        {/* Bottom Interactive Celestial Time Dial (1921 · 1979 · 1997 · 2025) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/12 anim-rise-delay-3">
          <div className="flex items-center gap-1.5 sm:gap-2" role="group" aria-label="หมุนดูช่วงเวลาสำคัญ">
            {COVER_ERAS.map((item, idx) => {
              const active = idx === eraIdx;
              return (
                <button
                  key={item.year}
                  type="button"
                  onClick={() => {
                    setEraIdx(idx);
                    playDialClick(soundEnabled);
                  }}
                  className={`rounded-full px-3.5 sm:px-4 py-1.5 font-mono-num text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#F5BC2E] text-[#05070B] shadow-[0_0_20px_rgba(245,188,46,0.45)]'
                      : 'text-[#94A3B8] hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.year}
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex items-center gap-6 text-xs text-[#CBD5E1]">
            <span><strong className="font-mono-num text-white">30</strong> สไลด์</span>
            <span><strong className="font-mono-num text-white">21</strong> ประเทศ</span>
            <span><strong className="font-mono-num text-[#F5BC2E]">~450K</strong> พนักงาน</span>
          </div>
        </div>
      </div>

      <div className="sr-only">{slide.subtitle}</div>
    </SlideFrame>
  );
}

function Slide02FourEras({ slide, tokens }: SlideProps) {
  const [activeIdx, setActiveIdx] = useState(3);
  const photoMap = [MEDIA.yaowarat, MEDIA.shantou1950s, MEDIA.chickenFarm, MEDIA.dhaninWide];
  const imgPosMap = [
    'object-cover object-center',
    'object-cover object-center grayscale contrast-110',
    'object-cover object-center',
    'object-cover object-[center_20%]',
  ];
  const active = FOUR_ERAS_DATA[activeIdx];

  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#0F513D" opacity={0.12} position="top-right" />
      <SlideHeader
        id={slide.id}
        chapterTitle={slide.chapterTitle}
        title={slide.title}
        subtitle={slide.subtitle}
        tokens={tokens}
      />

      <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 my-3 items-stretch">
        {FOUR_ERAS_DATA.map((era, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={era.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`group text-left flex flex-col cursor-pointer transition-all duration-300 ${
                isSelected ? '-translate-y-1' : 'opacity-85 hover:opacity-100'
              }`}
            >
              <div
                className={`relative aspect-[4/3.1] w-full overflow-hidden rounded-[1.5rem] transition-all duration-300 ${
                  isSelected
                    ? 'ring-4 ring-[#C81E2B] shadow-[0_14px_30px_rgba(200,30,43,0.22)]'
                    : 'ring-2 ring-white shadow-sm'
                }`}
              >
                <OrganicPhoto
                  src={photoMap[idx]}
                  alt={era.headline}
                  className="w-full h-full"
                  imgClassName={imgPosMap[idx]}
                />
              </div>
              <div className="mt-2 px-0.5">
                <div className="text-[11px] font-semibold text-[#C81E2B]">{era.years}</div>
                <div className="font-display text-sm sm:text-base font-bold leading-snug text-[#0B1220]">
                  {era.age}
                </div>
                <div className="text-xs text-[#475569]">{era.location}</div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="relative z-10 rounded-[1.5rem] bg-[#0B111C] text-white px-5 py-4 sm:px-7 sm:py-5 shadow-xl flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-7">
        <div className="shrink-0 flex items-center gap-3.5">
          <div className="w-16 h-16 rounded-full bg-[#F5BC2E] text-[#0B111C] flex items-center justify-center font-mono-num text-sm font-bold shrink-0">
            {active.stat}
          </div>
          <div>
            <div className="text-xs text-[#CBD5E1]">{active.statLabel}</div>
            <div className="font-display text-lg sm:text-xl font-bold text-white">{active.headline}</div>
          </div>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm text-[#E2E8F0] flex-1">
          {active.bullets.map((b, i) => (
            <li key={i} className="leading-snug">
              <span className="font-mono-num text-[#F5BC2E] font-bold mr-1">0{i + 1}.</span>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </SlideFrame>
  );
}

function Slide03Roots1921({ slide, tokens }: SlideProps) {
  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#F5BC2E" opacity={0.18} position="bottom-right" />
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center my-auto">
        <div className="lg:col-span-5 relative flex justify-center">
          <div className="w-full max-w-[360px] aspect-[4/3.6] rounded-[2rem] overflow-hidden ring-4 ring-[#F5BC2E]/75 shadow-2xl">
            <OrganicPhoto
              src={MEDIA.yaowarat}
              alt="ถนนเยาวราช กรุงเทพมหานคร"
              className="w-full h-full"
              imgClassName="object-cover object-center"
              caption="ถนนเยาวราช จุดเริ่มต้นร้านเจียไต๋จึง"
            />
          </div>
          <div className="absolute -bottom-3 right-3 rounded-full bg-[#F5BC2E] text-[#0B111C] px-5 py-2 shadow-xl">
            <span className="font-mono-num text-xl font-bold">1921</span>
            <span className="text-xs ml-1.5 font-bold">พ.ศ. 2464</span>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center">
          <SlideHeader
            id={slide.id}
            chapterTitle={slide.chapterTitle}
            title="จุดเริ่มต้น: ร้านเมล็ดพันธุ์ “เจียไต๋จึง”"
            subtitle="ก่อนจะมีอาณาจักรแสนล้าน ทุกอย่างเริ่มจากร้านเล็กๆ ที่สอนบทเรียนสำคัญ 3 ข้อ"
            tokens={tokens}
          />

          <div className="mt-5 space-y-4">
            {[
              {
                num: '01',
                title: 'ซื่อสัตย์มาก่อนกำไร',
                desc: 'พิมพ์ชื่อ “เจียไต๋” บนซองและรับประกันปลูกขึ้นจริง ถ้าไม่งอกยินดีเปลี่ยนให้ทันที',
              },
              {
                num: '02',
                title: 'ขายของที่คนต้องกินทุกวัน',
                desc: 'เริ่มจากต้นน้ำอาหาร (เมล็ดพันธุ์) แล้วค่อยๆ ขยายสู่อาหารสัตว์ เนื้อสัตว์ และร้านสะดวกซื้อ',
              },
              {
                num: '03',
                title: 'ลูกค้าต้องรอดก่อน เราถึงอยู่ได้',
                desc: '“ถ้าเกษตรกรปลูกแล้วขาดทุน ร้านเราก็ขายต่อไม่ได้” จึงต้องช่วยดูแลจนลูกค้ามีกำไรจริง',
              },
            ].map((item) => (
              <div key={item.num} className="flex items-start gap-4 pb-3.5 border-b border-[#F5BC2E]/18 last:border-b-0">
                <span className="font-mono-num text-2xl sm:text-3xl font-bold text-[#F5BC2E] shrink-0">
                  {item.num}
                </span>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-sm sm:text-[15px] text-[#CBD5E1] leading-snug mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide04ChildAndYouth({ slide, tokens }: SlideProps) {
  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#0F513D" opacity={0.12} position="top-right" />
      <SlideHeader
        id={slide.id}
        chapterTitle={slide.chapterTitle}
        title={slide.title}
        subtitle="ออกไปเห็นโลกกว้างตั้งแต่ยังไม่ถึง 25 ปี ทำให้เข้าใจตลาดถึง 3 แห่งพร้อมกัน"
        tokens={tokens}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center my-auto pt-2">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
          <div className="flex flex-col gap-2">
            <div className="aspect-[4/3] rounded-[1.5rem] overflow-hidden shadow-lg ring-3 ring-white">
              <OrganicPhoto
                src={MEDIA.shantou1950s}
                alt="เมืองซัวเถา ทศวรรษ 1950"
                className="w-full h-full"
                imgClassName="object-cover object-center grayscale contrast-110"
              />
            </div>
            <div>
              <div className="text-xs text-[#C81E2B] font-semibold">ซัวเถา · ทศวรรษ 1950s</div>
              <div className="font-display text-base sm:text-lg font-bold text-[#0B1220]">เรียนจีนที่ซัวเถา–กวางเจา</div>
              <div className="text-xs sm:text-sm text-[#475569]">เข้าใจภาษาและวิธีคิดคนจีนลึกซึ้ง</div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="aspect-[4/3] rounded-[1.5rem] overflow-hidden shadow-lg ring-3 ring-[#F5BC2E]">
              <OrganicPhoto
                src={MEDIA.hkHarbour}
                alt="อ่าวฮ่องกงยามค่ำคืน"
                className="w-full h-full"
                imgClassName="object-cover object-center"
              />
            </div>
            <div>
              <div className="text-xs text-[#0F513D] font-semibold">ฮ่องกง · ศูนย์กลางการค้า</div>
              <div className="font-display text-base sm:text-lg font-bold text-[#0B1220]">เรียนการค้าที่ฮ่องกง</div>
              <div className="text-xs sm:text-sm text-[#475569]">เข้าใจระบบการเงินและการค้าระดับโลก</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[1.75rem] bg-[#0B111C] text-white p-5 sm:p-6 shadow-xl">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#F5BC2E] mb-3.5">
              <Compass className="w-4 h-4" />
              <span>ข้อได้เปรียบ 3 ดินแดน</span>
            </div>
            <div className="space-y-3.5">
              {[
                { city: 'กรุงเทพฯ (2482)', note: 'เข้าใจคนไทยและเกษตรกรจริง', step: '01' },
                { city: 'ซัวเถา–กวางเจา (2495)', note: 'พูดจีนคล่อง รู้วัฒนธรรมแผ่นดินใหญ่', step: '02' },
                { city: 'ฮ่องกง (2500s)', note: 'เปิดหูเปิดตาเรื่องเงินทุนและการค้าระหว่างประเทศ', step: '03' },
              ].map((s) => (
                <div key={s.step} className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F5BC2E] text-[#0B111C] shrink-0 flex items-center justify-center font-mono-num text-sm font-bold">
                    {s.step}
                  </div>
                  <div>
                    <div className="font-display font-bold text-base text-white">{s.city}</div>
                    <div className="text-xs sm:text-sm text-[#CBD5E1]">{s.note}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-white/15 text-xs sm:text-sm text-[#F5BC2E] font-medium">
              รู้ครบทั้งไทย–จีน–สากล จึงกล้าเข้าไปบุกเบิกตลาดจีนเป็นคนแรกๆ
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide05Age30({ slide, tokens }: SlideProps) {
  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#8F121B" opacity={0.14} position="bottom-left" />
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center my-auto">
        <div className="lg:col-span-6">
          <div className="font-mono-num text-[clamp(3rem,6vw,5rem)] font-bold leading-none text-[#8F121B]">
            วัย 30 ปี
          </div>
          <SlideHeader
            id={slide.id}
            chapterTitle={slide.chapterTitle}
            title={slide.title}
            subtitle="กล้าเปลี่ยนจากร้านค้าครอบครัว มาเป็นธุรกิจเกษตรสมัยใหม่เต็มตัว"
            tokens={tokens}
          />

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="rounded-[1.5rem] bg-white p-4 sm:p-5 shadow-md">
              <div className="font-mono-num text-xl font-bold text-[#0B1220]">พ.ศ. 2507</div>
              <div className="font-display font-bold text-base mt-1 text-[#8F121B]">ลงมือทำเองทุกจุด</div>
              <p className="text-xs sm:text-sm text-[#334155] mt-1 leading-snug">
                ลงพื้นที่คุยกับเกษตรกรตรงๆ เพื่อเข้าใจปัญหาหน้างานจริง
              </p>
            </div>
            <div className="rounded-[1.5rem] bg-[#0B111C] text-white p-4 sm:p-5 shadow-md">
              <div className="font-mono-num text-xl font-bold text-[#F5BC2E]">พ.ศ. 2512</div>
              <div className="font-display font-bold text-base mt-1">ผู้จัดการทั่วไป</div>
              <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1 leading-snug">
                รับตำแหน่งสูงสุดในเครือซีพี พลิกสู่ระบบโรงงานและเทคโนโลยี
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-[440px] aspect-[4/3.1] rounded-[2rem] overflow-hidden shadow-2xl ring-4 ring-white">
            <OrganicPhoto
              src={MEDIA.bangkokCbd}
              alt="กรุงเทพมหานครยามอาทิตย์อัสดง"
              className="w-full h-full"
              imgClassName="object-cover object-center"
              caption="ศูนย์กลางธุรกิจกรุงเทพฯ จุดขยายเครือซีพีสู่ระดับสากล"
            />
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide06Poultry1978({ slide, tokens }: SlideProps) {
  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#F5BC2E" opacity={0.14} position="top-right" />
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <SlideHeader
          id={slide.id}
          chapterTitle={slide.chapterTitle}
          title="1978: ปฏิวัติเลี้ยงไก่ ช่วยเกษตรกรลดเสี่ยง"
          subtitle="จับมือผู้เชี่ยวชาญจากสหรัฐฯ นำเทคโนโลยีฟาร์มสมัยใหม่เข้ามาในไทยเป็นครั้งแรก"
          tokens={tokens}
        />
        <div className="font-mono-num text-3xl font-bold text-[#F5BC2E] shrink-0">1978</div>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center my-auto pt-2">
        <div className="lg:col-span-5">
          <div className="aspect-[4/3] rounded-[1.75rem] overflow-hidden ring-3 ring-[#F5BC2E]/80 shadow-2xl">
            <OrganicPhoto
              src={MEDIA.chickenFarm}
              alt="ฟาร์มไก่ระบบอุตสาหกรรม"
              className="w-full h-full"
              imgClassName="object-cover object-center"
              caption="ฟาร์มสัตว์ปีกระบบมาตรฐาน ลดความเสี่ยงให้เกษตรกร"
            />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {[
            { num: '01', title: 'ก่อนปี 1978', desc: 'เกษตรกรเลี้ยงเอง ขายเอง ถ้าไก่เป็นโรคหรือราคาตกก็ขาดทุนหมดตัว' },
            { num: '02', title: 'เปลี่ยนระบบใหม่ (เกษตรพันธสัญญา)', desc: 'ซีพีจัดหาพันธุ์ไก่ดี อาหารสัตว์ และสัตวแพทย์ พร้อมรับประกันราคารับซื้อ' },
            { num: '03', title: 'ผลลัพธ์ระดับประเทศ', desc: 'เกษตรกรมีรายได้มั่นคง และไทยก้าวขึ้นมาเป็นผู้ส่งออกเนื้อไก่แถวหน้าของโลก' },
          ].map((step) => (
            <div key={step.num} className="rounded-[1.25rem] bg-[#123E35] px-5 py-3.5 flex items-start gap-3.5">
              <span className="font-mono-num text-xl font-bold text-[#F5BC2E] shrink-0">{step.num}</span>
              <div>
                <div className="font-display text-base sm:text-lg font-bold text-white">{step.title}</div>
                <p className="text-xs sm:text-sm text-[#C5E3DA] leading-snug mt-0.5">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide07Shenzhen0001({ slide, tokens }: SlideProps) {
  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#F7C948" opacity={0.16} position="top-right" />
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto">
        <div className="lg:col-span-6">
          <SlideHeader
            id={slide.id}
            chapterTitle={slide.chapterTitle}
            title={slide.title}
            subtitle="กล้าเข้าไปลงทุนเป็นบริษัทต่างชาติรายแรก ในวันที่คนอื่นยังไม่มั่นใจ"
            tokens={tokens}
          />

          <div className="mt-4 rounded-[1.75rem] bg-white text-[#0B1220] p-5 sm:p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#0B1220]/10 pb-2.5 text-xs sm:text-sm font-bold">
              <span className="flex items-center gap-1.5 text-[#8F121B]">
                <Globe2 className="w-4 h-4" />
                เขตเศรษฐกิจพิเศษเสิ่นเจิ้น · จีน
              </span>
              <span className="font-mono-num">ค.ศ. 1979</span>
            </div>
            <div className="flex items-baseline gap-4 mt-3.5">
              <span className="font-mono-num text-[clamp(2.8rem,5vw,4.2rem)] font-bold text-[#8F121B] leading-none">
                0001
              </span>
              <div>
                <div className="font-display text-lg sm:text-xl font-bold">ใบทะเบียนต่างชาติฉบับแรก</div>
                <div className="text-xs sm:text-sm text-[#475569]">หลังจีนเปิดประเทศเพียง 1 ปี</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4 pt-3.5 border-t border-[#0B1220]/10">
              <div>
                <div className="font-mono-num text-xl sm:text-2xl font-bold text-[#0B1220]">~$15M</div>
                <div className="text-xs text-[#475569]">ทุนเริ่มต้นบุกเบิกจีน</div>
              </div>
              <div>
                <div className="font-mono-num text-xl sm:text-2xl font-bold text-[#0F513D]">60%+</div>
                <div className="text-xs text-[#475569]">รายได้ต่างประเทศวันนี้</div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-3">
          <div className="aspect-[16/10] rounded-[1.75rem] overflow-hidden shadow-2xl ring-4 ring-[#F7C948]">
            <OrganicPhoto
              src={MEDIA.shenzhen}
              alt="มหานครเสิ่นเจิ้น ประเทศจีน"
              className="w-full h-full"
              imgClassName="object-cover object-center"
              caption="มหานครเสิ่นเจิ้น จากหมู่บ้านชาวประมงสู่ศูนย์กลางเศรษฐกิจโลก"
            />
          </div>
          <p className="text-xs sm:text-sm text-[#FCE2E0] leading-snug px-1">
            <strong className="text-[#F7C948]">ข้อคิดสำคัญ:</strong> คนที่มองเห็นโอกาสก่อนใคร มักได้เปรียบทั้งต้นทุนและความไว้วางใจจากรัฐบาลท้องถิ่น
          </p>
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide08Diversify1989({ slide, tokens }: SlideProps) {
  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#C81E2B" opacity={0.12} position="bottom-right" />
      <SlideHeader
        id={slide.id}
        chapterTitle={slide.chapterTitle}
        title={slide.title}
        subtitle="ไม่วางไข่ไว้ในตะกร้าใบเดียว — ขยายจากเกษตรสู่ร้านสะดวกซื้อและมือถือ"
        tokens={tokens}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch my-auto pt-2">
        <div className="lg:col-span-5 rounded-[1.75rem] bg-[#0B111C] text-white p-5 sm:p-6 flex flex-col justify-between shadow-xl">
          <div>
            <div className="font-mono-num text-3xl font-bold text-[#F5BC2E]">1989</div>
            <h3 className="font-display text-xl sm:text-2xl font-bold mt-1.5">7-Eleven สาขาแรก</h3>
            <p className="text-sm sm:text-[15px] text-[#CBD5E1] leading-snug mt-2">
              เปิดที่พัฒน์พงศ์ ทั้งที่หลายคนไม่เชื่อว่าคนไทยจะเดินเข้าร้านติดแอร์ตลอด 24 ชม.
            </p>
          </div>
          <div className="mt-5 pt-3.5 border-t border-white/15 flex items-baseline justify-between">
            <span className="text-xs text-[#CBD5E1]">ถึงสิ้นปี 2024</span>
            <span className="font-mono-num text-xl sm:text-2xl font-bold text-[#F5BC2E]">15,245 สาขา</span>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="aspect-[16/7.6] rounded-[1.75rem] overflow-hidden shadow-lg ring-3 ring-white">
            <OrganicPhoto
              src={MEDIA.sevenBangkok}
              alt="ร้าน 7-Eleven กรุงเทพมหานคร"
              className="w-full h-full"
              imgClassName="object-cover object-[72%_center]"
              caption="เครือข่ายร้านสะดวกซื้อ 7-Eleven ทั่วประเทศไทย"
            />
          </div>

          <div className="rounded-[1.5rem] bg-[#EEF2F7] p-4 sm:p-5 flex items-center justify-between gap-4">
            <div>
              <div className="font-mono-num text-lg sm:text-xl font-bold text-[#C81E2B]">1990 · TelecomAsia (True)</div>
              <div className="font-display text-sm sm:text-base font-bold text-[#0B1220] mt-0.5">
                วางสายโทรศัพท์ 2 ล้านเลขหมาย — ขยายสู่ธุรกิจสื่อสารและดิจิทัล
              </div>
            </div>
            <Flame className="w-8 h-8 text-[#C81E2B] shrink-0 hidden sm:block" />
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide09Crisis1997({ slide, tokens }: SlideProps) {
  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#E02D3A" opacity={0.18} position="top-right" />
      <SlideHeader
        id={slide.id}
        chapterTitle={slide.chapterTitle}
        title="1997: วิกฤตต้มยำกุ้ง “ตัดนิ้วเพื่อรักษาชีวิต”"
        subtitle="เมื่อค่าเงินบาทอ่อนตัวจาก 25 เป็นกว่า 50 บาทต่อดอลลาร์ หนี้ต่างประเทศก็พุ่งเป็น 2 เท่าทันที"
        tokens={tokens}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center my-auto pt-2">
        <div className="lg:col-span-7 space-y-3">
          <div className="rounded-[1.5rem] bg-[#141E2E] p-4 sm:p-5 ring-1 ring-[#F5BC2E]/22">
            <svg viewBox="0 0 600 185" className="w-full h-auto" role="img" aria-label="กราฟเส้นทางวิกฤต 1997 และการฟื้นตัว">
              <defs>
                <linearGradient id="crisisGradClean" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F5BC2E" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#F5BC2E" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              <line x1="25" y1="160" x2="580" y2="160" stroke="#FFFFFF" strokeOpacity="0.18" strokeDasharray="5 5" />
              <path d="M35 90 C110 70, 160 150, 225 147 C305 143, 360 88, 445 55 C500 36, 538 28, 570 22 L570 160 L35 160 Z" fill="url(#crisisGradClean)" />
              <path d="M35 90 C110 70, 160 150, 225 147 C305 143, 360 88, 445 55 C500 36, 538 28, 570 22" fill="none" stroke="#F5BC2E" strokeWidth="4" strokeLinecap="round" />

              <circle cx="35" cy="90" r="6" fill="#FFFFFF" />
              <text x="35" y="74" fill="#FFFFFF" fontSize="13" fontWeight="700">1994</text>

              <circle cx="225" cy="147" r="8" fill="#E02D3A" stroke="#FFFFFF" strokeWidth="2" />
              <text x="160" y="126" fill="#FCA5A5" fontSize="14" fontWeight="700">1997 หนี้พุ่ง 2 เท่า</text>

              <circle cx="400" cy="74" r="6" fill="#F5BC2E" />
              <text x="358" y="56" fill="#F5BC2E" fontSize="13" fontWeight="700">2013 Makro</text>

              <circle cx="555" cy="25" r="8" fill="#10B981" stroke="#F5BC2E" strokeWidth="2" />
              <text x="415" y="18" fill="#6EE7B7" fontSize="13" fontWeight="700">2020 ซื้อ Lotus’s คืน</text>
            </svg>
          </div>
          <div className="rounded-[1.25rem] bg-[#1C2A40] px-5 py-3 text-xs sm:text-sm text-[#E2E8F0]">
            ตัวอย่างเข้าใจง่าย: เดิมกู้ $100 ต้องคืน 2,500 บาท → พอวิกฤต ต้องคืน <strong className="text-[#F5BC2E]">5,000+ บาท</strong>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3.5">
          <div className="aspect-[16/8.5] rounded-[1.5rem] overflow-hidden ring-2 ring-[#F5BC2E]/50 shadow-xl">
            <OrganicPhoto
              src={MEDIA.lotusStore}
              alt="ร้านค้าปลีกโลตัสในประเทศไทย"
              className="w-full h-full"
              imgClassName="object-cover object-center"
              caption="โลตัส ธุรกิจที่ตัดขายปี 1997 และซื้อคืนปี 2020"
            />
          </div>
          <div className="rounded-[1.5rem] bg-[#7A1019] p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs text-[#F7C948] font-bold">
              <ShieldAlert className="w-4 h-4" />
              <span>การตัดสินใจที่เจ็บแต่รอด</span>
            </div>
            <p className="text-xs sm:text-sm text-white mt-1.5 leading-snug">
              ยอมขายหุ้น <strong>75%</strong> ใน Lotus ให้ Tesco เพื่อปลดหนี้และรักษาธุรกิจอาหารหลัก แล้วอีก 23 ปีต่อมาก็ค่อยซื้อกลับคืนมา!
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide10MegaDeals({ slide, tokens }: SlideProps) {
  const [selectedId, setSelectedId] = useState<string>(MEGA_DEALS[0].id);
  const selected = MEGA_DEALS.find((d) => d.id === selectedId) ?? MEGA_DEALS[0];
  const dealPhotos: Record<string, string> = {
    'ping-an': MEDIA.shanghaiPudong,
    makro: MEDIA.containerPort,
    lotus: MEDIA.lotusStore,
    'true-dtac': MEDIA.telecomSky,
  };

  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#0F513D" opacity={0.12} position="top-right" />
      <SlideHeader
        id={slide.id}
        chapterTitle={slide.chapterTitle}
        title={slide.title}
        subtitle="คลิกแต่ละดีลเพื่อดูเรื่องราวและมูลค่าการลงทุนสำคัญ"
        tokens={tokens}
      />

      <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5 mt-3">
        {MEGA_DEALS.map((deal) => {
          const active = deal.id === selected.id;
          return (
            <button
              key={deal.id}
              type="button"
              onClick={() => setSelectedId(deal.id)}
              className={`text-left rounded-[1.5rem] p-4 transition-all duration-300 cursor-pointer ${
                active
                  ? 'text-white shadow-xl -translate-y-1'
                  : 'bg-white text-[#0B1220] hover:bg-[#F8FAFC] shadow-sm'
              }`}
              style={active ? { backgroundColor: deal.color } : undefined}
            >
              <div className={`font-mono-num text-xs font-bold ${active ? 'text-[#F5BC2E]' : 'text-[#C81E2B]'}`}>
                {deal.year} · {deal.tag}
              </div>
              <div className="font-display text-base sm:text-lg font-bold mt-1.5 leading-snug">{deal.title}</div>
              <div className={`font-mono-num text-lg sm:text-xl font-bold mt-2 ${active ? 'text-white' : 'text-[#0B1220]'}`}>
                {deal.valueText}
              </div>
            </button>
          );
        })}
      </div>

      <div className="relative z-10 mt-4 rounded-[1.75rem] bg-[#0B111C] text-white overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-4 aspect-[16/9] lg:aspect-auto min-h-[145px]">
          <OrganicPhoto
            src={dealPhotos[selected.id]}
            alt={selected.title}
            className="w-full h-full"
            imgClassName="object-cover object-center"
          />
        </div>
        <div className="lg:col-span-8 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-xs font-mono-num text-[#F5BC2E] font-bold">
              {selected.id === 'ping-an' ? <Landmark className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
              <span>ดีลปี {selected.year}</span>
            </div>
            <div className="font-display text-xl sm:text-2xl font-bold mt-1">{selected.title}</div>
            <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed mt-1.5">{selected.insight}</p>
          </div>
          <div className="text-left sm:text-right shrink-0">
            <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#F5BC2E]">{selected.valueText}</div>
            <div className="text-xs text-[#CBD5E1]">{selected.subText}</div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
