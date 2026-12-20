import { useState } from 'react';
import { Award, Layers, RefreshCw, Sparkles, Users, Zap } from 'lucide-react';
import { CORE_VALUES_6, SlideDefinition, THREE_BENEFITS } from '../../data/slides';
import { MEDIA } from '../../data/media';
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
}

export function renderChapterThreeAndFour(props: SlideProps) {
  switch (props.slide.id) {
    case 11:
      return <Slide11Archetype {...props} />;
    case 12:
      return <Slide12ThreeBenefits {...props} />;
    case 13:
      return <Slide13CoreValues {...props} />;
    case 14:
      return <Slide14TwoHighsSimple {...props} />;
    case 15:
      return <Slide15Simplification {...props} />;
    case 16:
      return <Slide16OneDaySuccess {...props} />;
    case 17:
      return <Slide17CrisisPlaybook {...props} />;
    case 18:
      return <Slide18PeopleManagement {...props} />;
    case 19:
      return <Slide19WinWinFranchise {...props} />;
    case 20:
      return <Slide20Succession2017 {...props} />;
    default:
      return null;
  }
}

function Slide11Archetype({ slide, tokens }: SlideProps) {
  const traits = [
    {
      num: '01',
      title: 'มองไกลข้ามทศวรรษ',
      desc: 'กล้าเข้าจีน 1979 · เปิด 7-Eleven 1989 · ทำมือถือ 1990',
      icon: Sparkles,
      bg: 'bg-[#EEF2F7]',
      color: 'text-[#C81E2B]',
      dark: false,
    },
    {
      num: '02',
      title: 'อยู่กับความจริง',
      desc: 'ดูตัวเลขต้นทุนและกำไรจริง ไม่เพ้อฝันหรือตัดสินใจตามอารมณ์',
      icon: Layers,
      bg: 'bg-[#E2EFEA]',
      color: 'text-[#0F513D]',
      dark: false,
    },
    {
      num: '03',
      title: 'กล้าเสี่ยงอย่างมีแผน',
      desc: 'กล้าช้อนซื้อในช่วงวิกฤต แต่มีแผนสำรองปกป้องธุรกิจหลักเสมอ',
      icon: Zap,
      bg: 'bg-[#FEF3C7]',
      color: 'text-[#92400E]',
      dark: false,
    },
    {
      num: '04',
      title: 'โตไปด้วยกันทั้งระบบ',
      desc: 'ดึงเกษตรกร คู่ค้า แฟรนไชส์ และลูกค้าให้ได้ประโยชน์ร่วมกัน',
      icon: Users,
      bg: 'bg-[#0B111C]',
      color: 'text-[#F5BC2E]',
      dark: true,
    },
  ];

  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#C81E2B" opacity={0.12} position="top-right" />
      <SlideHeader
        id={slide.id}
        chapterTitle={slide.chapterTitle}
        title={slide.title}
        subtitle="สรุปบุคลิกความเป็นผู้นำ 4 ด้านที่รวมอยู่ในตัว ธนินท์ เจียรวนนท์"
        tokens={tokens}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center my-auto pt-2">
        <div className="lg:col-span-4 flex flex-col items-center justify-center order-first lg:order-2">
          <div className="w-40 h-40 sm:w-52 sm:h-52 rounded-full overflow-hidden ring-[6px] ring-[#F5BC2E] shadow-2xl">
            <OrganicPhoto
              src={MEDIA.dhaninInterview}
              alt="ธนินท์ เจียรวนนท์ ขณะให้สัมภาษณ์"
              className="w-full h-full"
              imgClassName="object-cover object-[52%_18%] scale-[1.22]"
            />
          </div>
          <div className="mt-3 text-center">
            <div className="font-display text-lg font-bold text-[#0B1220]">“นักคิดใหญ่ที่ทำจริง”</div>
            <div className="text-xs text-[#475569]">ธนินท์ เจียรวนนท์ · ประธานอาวุโสเครือซีพี</div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-3.5 order-2 lg:order-1">
          {traits.slice(0, 2).map((t) => {
            const Icon = t.icon;
            return (
              <div key={t.num} className={`rounded-[1.5rem] p-5 ${t.bg}`}>
                <div className="flex items-center justify-between">
                  <span className={`font-mono-num text-xs font-bold ${t.color}`}>{t.num}</span>
                  <Icon className={`w-4 h-4 ${t.color}`} />
                </div>
                <div className="font-display text-lg font-bold mt-1.5 text-[#0B1220]">{t.title}</div>
                <p className="text-xs sm:text-sm text-[#334155] mt-1 leading-snug">{t.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-4 space-y-3.5 order-3">
          {traits.slice(2, 4).map((t) => {
            const Icon = t.icon;
            return (
              <div key={t.num} className={`rounded-[1.5rem] p-5 ${t.bg}`}>
                <div className="flex items-center justify-between">
                  <span className={`font-mono-num text-xs font-bold ${t.color}`}>{t.num}</span>
                  <Icon className={`w-4 h-4 ${t.color}`} />
                </div>
                <div className={`font-display text-lg font-bold mt-1.5 ${t.dark ? 'text-white' : 'text-[#0B1220]'}`}>
                  {t.title}
                </div>
                <p className={`text-xs sm:text-sm mt-1 leading-snug ${t.dark ? 'text-[#CBD5E1]' : 'text-[#334155]'}`}>
                  {t.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide12ThreeBenefits({ slide, tokens }: SlideProps) {
  const [activeRing, setActiveRing] = useState(0);
  const current = THREE_BENEFITS[activeRing];

  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#F5BC2E" opacity={0.14} position="bottom-left" />
      <SlideHeader
        id={slide.id}
        chapterTitle={slide.chapterTitle}
        title={slide.title}
        subtitle="กฎเหล็กในการตัดสินใจทุกครั้ง: ประเทศได้ก่อน → ประชาชนได้ต่อมา → บริษัทได้เป็นลำดับสุดท้าย"
        tokens={tokens}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto pt-2">
        <div className="lg:col-span-5 flex items-center justify-center">
          <div className="relative w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] flex items-center justify-center">
            <button
              type="button"
              onClick={() => setActiveRing(0)}
              aria-label="ประโยชน์ต่อประเทศชาติ"
              className={`absolute inset-0 rounded-full flex items-start justify-center pt-5 transition-all duration-300 cursor-pointer ${
                activeRing === 0 ? 'ring-[5px] ring-white scale-[1.03]' : 'opacity-90 hover:opacity-100'
              }`}
              style={{ backgroundColor: THREE_BENEFITS[0].color }}
            >
              <span className="font-display font-bold text-sm sm:text-base text-[#0B111C]">1. ประเทศชาติ</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveRing(1)}
              aria-label="ประโยชน์ต่อประชาชน"
              className={`absolute inset-[19%] rounded-full flex items-start justify-center pt-5 transition-all duration-300 cursor-pointer shadow-lg ${
                activeRing === 1 ? 'ring-[5px] ring-white scale-[1.04]' : 'hover:scale-[1.02]'
              }`}
              style={{ backgroundColor: THREE_BENEFITS[1].color }}
            >
              <span className="font-display font-bold text-sm sm:text-base text-white">2. ประชาชน</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveRing(2)}
              aria-label="ประโยชน์ต่อบริษัท"
              className={`absolute inset-[38%] rounded-full flex flex-col items-center justify-center text-center transition-all duration-300 cursor-pointer shadow-xl ${
                activeRing === 2 ? 'ring-[5px] ring-[#F5BC2E] scale-[1.06]' : 'hover:scale-[1.03]'
              }`}
              style={{ backgroundColor: '#0B111C' }}
            >
              <span className="font-display font-bold text-xs sm:text-sm text-[#F5BC2E]">3. บริษัท</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3.5">
          <div className="flex flex-wrap gap-2">
            {THREE_BENEFITS.map((item, idx) => (
              <button
                key={item.en}
                type="button"
                onClick={() => setActiveRing(idx)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeRing === idx
                    ? 'bg-[#F5BC2E] text-[#0B111C] shadow-md'
                    : 'bg-[#071E19] text-[#C5E3DA] hover:bg-[#123E35]'
                }`}
              >
                0{idx + 1}. {item.label.replace('ประโยชน์ต่อ', '')}
              </button>
            ))}
          </div>

          <div className="rounded-[1.75rem] bg-white text-[#0B1220] p-5 sm:p-6 shadow-2xl grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-8">
              <div className="text-xs font-bold text-[#C81E2B]">{current.ring}</div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold mt-1">{current.label}</h3>
              <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed mt-2">{current.detail}</p>
              <div className="mt-3 pt-2.5 border-t border-[#0B1220]/10 text-xs sm:text-sm font-semibold text-[#0F513D]">
                {current.example}
              </div>
            </div>
            <div className="sm:col-span-4 aspect-[4/3] sm:aspect-[3/3.6] rounded-2xl overflow-hidden shadow-md">
              <OrganicPhoto
                src={MEDIA.dhaninWide}
                alt="ธนินท์ เจียรวนนท์"
                className="w-full h-full"
                imgClassName="object-cover object-[center_20%]"
              />
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide13CoreValues({ slide, tokens }: SlideProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = CORE_VALUES_6[activeIdx];

  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#0F513D" opacity={0.12} position="top-right" />
      <SlideHeader
        id={slide.id}
        chapterTitle={slide.chapterTitle}
        title={slide.title}
        subtitle="คลิกแต่ละข้อเพื่อดูค่านิยมที่หล่อหลอมพนักงานกว่า 450,000 คนทั่วโลก"
        tokens={tokens}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center my-auto pt-2">
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {CORE_VALUES_6.map((val, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={val.num}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`text-left p-4 transition-all duration-300 cursor-pointer rounded-[1.35rem] ${
                  isActive
                    ? 'bg-[#C81E2B] text-white shadow-xl -translate-y-1'
                    : 'bg-white text-[#0B1220] hover:bg-[#F8FAFC] shadow-sm'
                }`}
              >
                <div className={`font-mono-num text-sm font-bold ${isActive ? 'text-[#F5BC2E]' : 'text-[#C81E2B]'}`}>
                  {val.num}
                </div>
                <div className="font-display text-base sm:text-[17px] font-bold mt-1.5 leading-snug">{val.title}</div>
                <div className={`text-[11px] mt-0.5 ${isActive ? 'text-white/85' : 'text-[#64748B]'}`}>{val.en}</div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[1.75rem] bg-[#0B111C] text-white overflow-hidden shadow-2xl">
            <div className="aspect-[16/7.5] relative">
              <OrganicPhoto
                src={MEDIA.containerPort}
                alt="ท่าเรือส่งออกสินค้าเครือข่ายการค้าโลก"
                className="w-full h-full"
                imgClassName="object-cover object-center"
              />
              <div className="absolute top-3 right-3">
                <CpLogoMark size="sm" />
              </div>
            </div>
            <div className="p-5 sm:p-6">
              <div className="font-mono-num text-sm font-bold text-[#F5BC2E]">{active.num} / 06</div>
              <h3 className="font-display text-2xl font-bold mt-1">{active.title}</h3>
              <p className="text-sm text-[#CBD5E1] leading-relaxed mt-2">{active.detail}</p>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

/**
 * Easy-to-present interactive comparison for "Two Highs" (NO scary equations!)
 */
function Slide14TwoHighsSimple({ slide, tokens }: SlideProps) {
  const presets = [
    {
      id: 'old',
      label: 'วิธีเดิม',
      sub: 'กดค่าแรงต่ำ ใช้คนเยอะ',
      salary: '10,000 ฿',
      output: '100 ชิ้น / วัน',
      costPerUnit: '100 ฿ / ชิ้น',
      barWidth: '100%',
      barColor: '#64748B',
      summary: 'จ่ายเงินเดือนน้อย แต่ทำของได้ช้า ต้นทุนต่อชิ้นเลยแพงที่สุด',
    },
    {
      id: 'machine',
      label: 'ใช้เครื่องจักรช่วย',
      sub: 'ขึ้นเงินเดือน + มีเครื่องมือดี',
      salary: '15,000 ฿',
      output: '250 ชิ้น / วัน',
      costPerUnit: '60 ฿ / ชิ้น',
      barWidth: '60%',
      barColor: '#D99518',
      summary: 'พนักงานได้เงินเดือนสูงขึ้น 1.5 เท่า แต่ต้นทุนต่อชิ้นลดลงถึง 40%!',
    },
    {
      id: 'tech',
      label: 'ใช้เทคโนโลยี + AI',
      sub: 'รายได้สูง + ประสิทธิภาพสูงสุด',
      salary: '20,000 ฿',
      output: '400 ชิ้น / วัน',
      costPerUnit: '50 ฿ / ชิ้น',
      barWidth: '50%',
      barColor: '#0F513D',
      summary: 'จ่ายเงินเดือนสูงขึ้น 2 เท่า แต่ทำของได้เยอะขึ้น 4 เท่า → ต้นทุนถูกลงครึ่งหนึ่ง!',
    },
  ];

  const [activeId, setActiveId] = useState('tech');
  const active = presets.find((p) => p.id === activeId) ?? presets[2];

  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#8F121B" opacity={0.12} position="top-right" />
      <SlideHeader
        id={slide.id}
        chapterTitle={slide.chapterTitle}
        title="ทฤษฎี “สองสูง” เข้าใจง่ายใน 10 วินาที"
        subtitle="ทำไมจ่ายเงินเดือนแพงขึ้น + ใช้เทคโนโลยีดีขึ้น → ของถึงถูกลงกว่าเดิม?"
        tokens={tokens}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center my-auto pt-2">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="เลือกเปรียบเทียบวิธีทำงาน">
            {presets.map((p) => {
              const isAct = p.id === active.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveId(p.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all cursor-pointer ${
                    isAct
                      ? 'bg-[#0B111C] text-[#F5BC2E] shadow-lg'
                      : 'bg-white/90 text-[#0B1220] hover:bg-white'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>

          <div className="rounded-[1.75rem] bg-white text-[#0B1220] p-5 sm:p-6 shadow-xl space-y-4">
            <div>
              <div className="text-xs font-semibold text-[#64748B]">{active.sub}</div>
              <div className="font-display text-xl sm:text-2xl font-bold text-[#0B1220] mt-0.5">{active.label}</div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-[#F1F5F9] p-3">
                <div className="text-[11px] text-[#475569]">รายได้พนักงาน</div>
                <div className="font-mono-num text-base sm:text-lg font-bold text-[#0B1220] mt-0.5">{active.salary}</div>
              </div>
              <div className="rounded-2xl bg-[#F1F5F9] p-3">
                <div className="text-[11px] text-[#475569]">ผลงานที่ได้</div>
                <div className="font-mono-num text-base sm:text-lg font-bold text-[#0F513D] mt-0.5">{active.output}</div>
              </div>
              <div className="rounded-2xl bg-[#0B111C] p-3 text-white">
                <div className="text-[11px] text-[#CBD5E1]">ต้นทุนต่อชิ้น</div>
                <div className="font-mono-num text-base sm:text-lg font-bold text-[#F5BC2E] mt-0.5">{active.costPerUnit}</div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-[#475569] mb-1">
                <span>เปรียบเทียบต้นทุนต่อชิ้น (ยิ่งสั้น ยิ่งถูก!)</span>
                <span className="font-mono-num font-bold text-[#0B1220]">{active.costPerUnit}</span>
              </div>
              <div className="h-5 rounded-full bg-[#E2E8F0] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500 ease-out"
                  style={{ width: active.barWidth, backgroundColor: active.barColor }}
                />
              </div>
            </div>

            <p className="text-sm font-semibold text-[#0F513D]">{active.summary}</p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="aspect-[4/3.3] rounded-[2rem] overflow-hidden shadow-2xl ring-4 ring-white">
            <OrganicPhoto
              src={MEDIA.smartDrone}
              alt="โดรนเกษตรอัจฉริยะเหนือแปลงนา"
              className="w-full h-full"
              imgClassName="object-cover object-center"
              caption="เทคโนโลยีโดรนเกษตร ช่วยเพิ่มผลผลิตและลดต้นทุนแรงงานต่อหน่วย"
            />
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide15Simplification({ slide, tokens }: SlideProps) {
  const examples = [
    {
      from: 'ฟาร์มเดิมดูแลยาก เกิดโรคง่าย รายได้ไม่แน่นอน',
      to: 'ทำคู่มือมาตรฐาน + คุมสภาพแวดล้อม + ประกันราคา',
      tag: 'เกษตรสมัยใหม่',
      photo: MEDIA.smartDrone,
    },
    {
      from: 'ร้านโชห่วยของขาดบ่อย สต็อกล้น จดมือผิดพลาด',
      to: '7-Eleven เติมสินค้าอัตโนมัติจากยอดขายจริงทุกวัน',
      tag: 'ค้าปลีกใกล้บ้าน',
      photo: MEDIA.lotusStore,
      pos: 'object-center',
    },
    {
      from: 'ดีลข้ามชาติซับซ้อนหลายภาษาและหลายผลประโยชน์',
      to: 'ใช้เกณฑ์เดียวตัดสิน: “3 ประโยชน์” ครบจบทุกโต๊ะ',
      tag: 'การเจรจาระดับโลก',
      photo: MEDIA.shanghaiPudong,
    },
  ];

  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#F5BC2E" opacity={0.14} position="top-right" />
      <SlideHeader
        id={slide.id}
        chapterTitle={slide.chapterTitle}
        title={slide.title}
        subtitle="ยิ่งระบบใหญ่ ยิ่งต้องย่อขั้นตอนให้ทุกคนเข้าใจและทำตามได้ทันที"
        tokens={tokens}
      />

      <div className="relative z-10 space-y-3.5 my-auto pt-2">
        {examples.map((ex, i) => (
          <div
            key={ex.tag}
            className="rounded-[1.5rem] bg-[#141E2E] p-3.5 sm:p-4 grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center ring-1 ring-white/10"
          >
            <div className="md:col-span-2 aspect-[16/9] md:aspect-[4/3] rounded-xl overflow-hidden">
              <OrganicPhoto
                src={ex.photo}
                alt={ex.tag}
                className="w-full h-full"
                imgClassName={`object-cover ${ex.pos ?? 'object-center'}`}
              />
            </div>
            <div className="md:col-span-4">
              <div className="text-[11px] font-mono-num text-[#94A3B8]">ปัญหาเดิม · 0{i + 1}</div>
              <div className="text-sm sm:text-[15px] text-[#E2E8F0] mt-0.5">{ex.from}</div>
            </div>
            <div className="md:col-span-6 md:pl-4 md:border-l md:border-white/10">
              <div className="text-[11px] font-semibold text-[#F5BC2E]">{ex.tag} → ย่อให้ง่าย</div>
              <div className="font-display text-base sm:text-lg font-bold text-white mt-0.5">{ex.to}</div>
            </div>
          </div>
        ))}
      </div>
    </SlideFrame>
  );
}

function Slide16OneDaySuccess({ slide, tokens }: SlideProps) {
  return (
    <SlideFrame tokens={tokens} className="justify-center">
      <CurvedCornerAccent color="#F7C948" opacity={0.18} position="top-right" />
      <CurvedCornerAccent color="#0B111C" opacity={0.2} position="bottom-left" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center my-auto">
        <div className="lg:col-span-7">
          <div className="font-mono-num text-xs sm:text-sm font-bold text-[#F7C948]">16 / 30 · คลังคำคม &amp; วิธีแก้เกม</div>
          <blockquote className="font-display balance text-[clamp(2.2rem,4.6vw,4rem)] font-bold leading-[1.12] text-white mt-3">
            “ความสำเร็จ
            <span className="block text-[#F7C948]">ดีใจได้วันเดียว”</span>
          </blockquote>
          <p className="text-sm sm:text-base lg:text-lg text-[#FCE2E0] leading-relaxed mt-4 max-w-xl">
            วันนี้เราเก่ง พรุ่งนี้ก็มีคนเก่งกว่าได้เสมอ ถ้าหยุดเรียนรู้เมื่อไหร่ คู่แข่งก็พร้อมแซงเราทันที
          </p>
          <div className="mt-6 pt-4 border-t border-white/20 grid grid-cols-3 gap-4 max-w-md">
            <div>
              <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#F7C948]">8 ปี</div>
              <div className="text-xs text-[#FCE2E0]">เวลาเขียนหนังสือ</div>
            </div>
            <div>
              <div className="font-mono-num text-2xl sm:text-3xl font-bold text-white">2562</div>
              <div className="text-xs text-[#FCE2E0]">ปีที่เปิดตัว</div>
            </div>
            <div>
              <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#F7C948]">50+ ปี</div>
              <div className="text-xs text-[#FCE2E0]">บทเรียนจริง</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center">
          <div className="w-[78%] max-w-[300px] aspect-[3/3.85] mask-arch overflow-hidden ring-4 ring-[#F7C948] shadow-2xl">
            <OrganicPhoto
              src={MEDIA.dhaninPortrait}
              alt="ธนินท์ เจียรวนนท์"
              className="w-full h-full"
              imgClassName="object-cover object-top"
              caption="ธนินท์ เจียรวนนท์ · เจ้าของแนวคิด “ดีใจได้วันเดียว”"
            />
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide17CrisisPlaybook({ slide, tokens }: SlideProps) {
  const steps = [
    { num: '01', title: 'ตั้งสติ ดูความจริง', desc: 'แยกข่าวลือออกจากตัวเลขเงินสดจริง ไม่ตัดสินใจด้วยความกลัว' },
    { num: '02', title: 'เงินสดคือออกซิเจน', desc: 'ชะลอโครงการรองที่ไม่จำเป็น เพื่อให้ธุรกิจหลักหายใจต่อได้' },
    { num: '03', title: 'กล้าตัดส่วนที่ฉุดรั้ง', desc: 'ยอมขายสินทรัพย์ที่ดีในวันที่หนี้บีบ เหมือนดีล Lotus ปี 1997' },
    { num: '04', title: 'ลงทุนตอนตลาดกลัว', desc: 'ขยายกิจการและช้อนซื้อเมื่อคู่แข่งอ่อนแรงและราคาถูกลง' },
  ];

  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#C81E2B" opacity={0.12} position="bottom-right" />
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-8">
          <SlideHeader
            id={slide.id}
            chapterTitle={slide.chapterTitle}
            title={slide.title}
            subtitle="4 ขั้นตอนรับมือวิกฤตที่พิสูจน์แล้วทั้งต้มยำกุ้ง 1997 และโควิด-19"
            tokens={tokens}
          />
        </div>
        <div className="lg:col-span-4 aspect-[16/7] rounded-2xl overflow-hidden shadow-md ring-2 ring-white hidden lg:block">
          <OrganicPhoto
            src={MEDIA.bangkokCbd}
            alt="ย่านธุรกิจกรุงเทพมหานครยามอาทิตย์อัสดง"
            className="w-full h-full"
            imgClassName="object-cover object-center"
          />
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-auto pt-3">
        {steps.map((s, idx) => (
          <div
            key={s.num}
            className={`rounded-[1.5rem] p-5 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 shadow-md ${
              idx === 3 ? 'bg-[#C81E2B] text-white' : 'bg-white text-[#0B1220]'
            }`}
          >
            <div>
              <div className={`font-mono-num text-3xl font-bold ${idx === 3 ? 'text-[#F5BC2E]' : 'text-[#C81E2B]'}`}>
                {s.num}
              </div>
              <h3 className="font-display text-lg font-bold mt-3 leading-snug">{s.title}</h3>
              <p className={`text-xs sm:text-sm mt-2 leading-snug ${idx === 3 ? 'text-[#FCE2E0]' : 'text-[#475569]'}`}>
                {s.desc}
              </p>
            </div>
            <div className={`mt-4 pt-2.5 border-t text-[11px] font-semibold ${
              idx === 3 ? 'border-white/25 text-[#F5BC2E]' : 'border-[#0B1220]/10 text-[#0F513D]'
            }`}>
              พิสูจน์แล้วในสนามจริง
            </div>
          </div>
        ))}
      </div>
    </SlideFrame>
  );
}

function Slide18PeopleManagement({ slide, tokens }: SlideProps) {
  const scenarios = [
    {
      id: 'price',
      tag: 'ด่านที่ 1 · แข่งขัน',
      question: 'คู่แข่งลดราคาสินค้าตัดหน้า ยอดขายเริ่มร่วง',
      normalMind: 'รีบลดราคาตามเพื่อแย่งลูกค้าคืน แม้กำไรหายจนขาดทุน',
      dhaninMind: 'ไม่แข่งลดราคาเปล่าๆ แต่ใช้เทคโนโลยีเพิ่มคุณภาพ & ลดต้นทุนต่อชิ้นให้ดีกว่า',
      steps: ['มองต้นทุนทั้งระบบ', 'ยกระดับคุณภาพสินค้า', 'ชวนคู่ค้าโตไปด้วยกัน'],
      outcome: 'ชนะระยะยาวโดยไม่ทำลายตลาด และลูกค้ายังเชื่อใจแบรนด์',
    },
    {
      id: 'ethics',
      tag: 'ด่านที่ 2 · คัดคน',
      question: 'พนักงานทำยอดเก่งมาก แต่แอบทุจริตเล็กๆ น้อยๆ',
      normalMind: 'หลับตาข้างหนึ่ง เพราะกลัวยอดขายเดือนนี้หาย',
      dhaninMind: 'ตัดสินใจหยุดทันที — “คนดีต้องมาก่อนคนเก่ง” เพราะความซื่อสัตย์สร้างใหม่ไม่ได้',
      steps: ['ยึดคุณธรรมเป็นเกณฑ์', 'ปกป้องทีมที่ซื่อสัตย์', 'สร้างวัฒนธรรมโปร่งใส'],
      outcome: 'องค์กรยืนหยัดข้ามรุ่นได้เพราะคนในทีมไว้ใจซึ่งกันและกัน',
    },
    {
      id: 'crisis',
      tag: 'ด่านที่ 3 · วิกฤต',
      question: 'เศรษฐกิจซบเซา ทุกคนหยุดลงทุนและเก็บตัว',
      normalMind: 'รอให้เศรษฐกิจฟื้นเต็มที่แล้วค่อยเริ่มขยับตามคนอื่น',
      dhaninMind: 'รักษาเงินสดในมือให้แน่น ตัดส่วนที่อ่อน แล้วกล้าลงมือก่อนตอนต้นทุนถูก',
      steps: ['แยกข่าวลือจากตัวเลข', 'ตัดส่วนรองเพื่อรักษาแกน', 'ขยับก่อนในวันที่คนกลัว'],
      outcome: 'ได้เปรียบทั้งทำเล ต้นทุน และความพร้อมเมื่อตลาดกลับมาฟื้นตัว',
    },
  ];

  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const [mindMode, setMindMode] = useState<'normal' | 'dhanin'>('dhanin');
  const active = scenarios[activeScenarioIdx];

  return (
    <SlideFrame tokens={tokens} className="justify-between">
      {/* Rich decorative golden compass rings & subtle glow */}
      <CurvedCornerAccent color="#0F513D" opacity={0.14} position="top-right" />
      <CurvedCornerAccent color="#C81E2B" opacity={0.1} position="bottom-left" />

      <div className="relative z-10 flex items-end justify-between gap-4">
        <SlideHeader
          id={slide.id}
          chapterTitle={slide.chapterTitle}
          title={slide.title}
          subtitle={slide.subtitle}
          tokens={tokens}
        />
        <div className="hidden xl:flex items-center gap-1.5 text-xs font-semibold text-[#0F513D] shrink-0 pb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>หน้าไฮไลต์ · กดสลับเพื่อทดลองคิดได้จริง</span>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch my-auto pt-4 flex-1 max-h-[600px] min-h-0">
        {/* LEFT COLUMN: Matching Mentoring Photography + 2 People Principles */}
        <div className="lg:col-span-5 flex flex-col gap-3.5 min-h-0">
          <div className="relative rounded-[1.5rem] overflow-hidden shadow-[0_20px_48px_rgba(11,18,32,0.24)] ring-2 ring-white aspect-[16/9.5] lg:aspect-auto lg:flex-1 lg:min-h-[260px]">
            <OrganicPhoto
              src={MEDIA.mentorTeam}
              alt="ผู้บริหารอาวุโสให้คำปรึกษาทีมผู้บริหารรุ่นใหม่รอบโต๊ะประชุม"
              className="w-full h-full"
              imgClassName="object-cover object-center"
              caption="สร้าง “เถ้าแก่น้อย” ให้อำนาจทีมตัดสินใจจริงและเรียนรู้ร่วมกัน"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[1.25rem] bg-[#0B111C] text-white p-3.5 sm:p-4 shadow-lg flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-bold text-[#F5BC2E]">หลักที่ 1</div>
                <h3 className="font-display text-sm sm:text-base font-bold mt-0.5 leading-snug">
                  คิดแบบ “เถ้าแก่น้อย”
                </h3>
                <p className="text-[11px] sm:text-xs text-[#CBD5E1] mt-1 leading-snug">
                  กระจายอำนาจให้คิดและลงมือเหมือนเจ้าของร้านเอง
                </p>
              </div>
              <div className="mt-2 pt-2 border-t border-white/12 flex items-center gap-1.5 text-[11px] font-semibold text-[#F5BC2E]">
                <RefreshCw className="w-3.5 h-3.5 shrink-0" />
                <span>พลาดเล็กได้ · โตไว</span>
              </div>
            </div>

            <div className="rounded-[1.25rem] bg-white text-[#0B1220] p-3.5 sm:p-4 shadow-lg ring-1 ring-[#0B1220]/8 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-bold text-[#C81E2B]">หลักที่ 2</div>
                <h3 className="font-display text-sm sm:text-base font-bold mt-0.5 leading-snug">
                  ดี มาก่อน เก่ง
                </h3>
                <p className="text-[11px] sm:text-xs text-[#475569] mt-1 leading-snug">
                  คนเก่งที่ไม่ซื่อสัตย์ยิ่งอันตราย จึงคัดคุณธรรมเป็นข้อแรก
                </p>
              </div>
              <div className="mt-2 pt-2 border-t border-[#0B1220]/10 flex items-center gap-1.5 text-[11px] font-semibold text-[#0F513D]">
                <Award className="w-3.5 h-3.5 shrink-0" />
                <span>ซื่อสัตย์ = ยั่งยืน</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive “คิดแบบธนินท์” Simulator */}
        <div className="lg:col-span-7 rounded-[1.6rem] bg-[#0C1524] text-white shadow-[0_24px_60px_rgba(11,18,32,0.34)] ring-1 ring-[#F5BC2E]/30 overflow-hidden flex flex-col justify-between">
          {/* Header Banner with Bespoke Compass Strategy Photo */}
          <div className="relative px-5 py-4 flex items-center justify-between gap-4 overflow-hidden border-b border-white/12">
            <img
              src={MEDIA.strategyBoard}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-32"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0C1524] via-[#0C1524]/88 to-[#0C1524]/55"
            />
            <div className="relative z-10">
              <div className="text-[11px] font-bold text-[#F5BC2E] tracking-wide">
                เข็มทิศตัดสินใจ · Interactive
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight mt-0.5">
                ลอง “คิดแบบธนินท์” ใน 3 สถานการณ์
              </h3>
            </div>
            <div className="relative z-10 shrink-0 hidden sm:block">
              <CpLogoMark size="sm" />
            </div>
          </div>

          <div className="p-4 sm:p-5 flex flex-col justify-between gap-3.5 flex-1">
            {/* 3 Scenario Selector Tabs */}
            <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="เลือกสถานการณ์ฝึกคิด">
              {scenarios.map((sc, idx) => {
                const selected = idx === activeScenarioIdx;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setActiveScenarioIdx(idx);
                      setMindMode('dhanin');
                    }}
                    className={`rounded-xl px-3 py-2 text-left transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#F5BC2E] text-[#0B111C] shadow-md'
                        : 'bg-white/8 text-[#CBD5E1] hover:bg-white/14 hover:text-white'
                    }`}
                  >
                    <div className="text-[11px] font-bold truncate">{sc.tag}</div>
                  </button>
                );
              })}
            </div>

            {/* Scenario Prompt */}
            <div className="rounded-xl bg-white/6 px-4 py-2.5 ring-1 ring-white/10">
              <div className="text-[11px] text-[#94A3B8]">สถานการณ์สมมติ</div>
              <div className="font-display text-sm sm:text-base font-bold text-white mt-0.5">
                “{active.question}”
              </div>
            </div>

            {/* Toggle: คิดแบบทั่วไป vs คิดแบบธนินท์ */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setMindMode('normal')}
                className={`rounded-xl p-3 sm:p-3.5 text-left transition-all cursor-pointer ring-1 ${
                  mindMode === 'normal'
                    ? 'bg-[#1E293B] ring-white/45 text-white'
                    : 'bg-white/4 ring-white/10 text-[#94A3B8] hover:bg-white/8'
                }`}
              >
                <div className="text-[11px] font-semibold">คิดแบบทั่วไป (ตั้งรับ)</div>
                <p className="text-xs sm:text-[13px] mt-1 leading-snug">{active.normalMind}</p>
              </button>

              <button
                type="button"
                onClick={() => setMindMode('dhanin')}
                className={`rounded-xl p-3 sm:p-3.5 text-left transition-all cursor-pointer ring-1 ${
                  mindMode === 'dhanin'
                    ? 'bg-gradient-to-br from-[#8E1620] to-[#5B0C13] ring-[#F5BC2E] text-white shadow-lg'
                    : 'bg-white/4 ring-[#F5BC2E]/25 text-[#E2E8F0] hover:bg-white/8'
                }`}
              >
                <div className="text-[11px] font-bold text-[#F5BC2E]">
                  คิดแบบธนินท์ (รุกกลับ) ✓
                </div>
                <p className="text-xs sm:text-[13px] mt-1 leading-snug">{active.dhaninMind}</p>
              </button>
            </div>

            {/* 3-Step Formula + Outcome */}
            <div className="pt-2.5 border-t border-white/12 flex flex-col gap-2">
              <div className="grid grid-cols-3 gap-2">
                {active.steps.map((st, idx) => (
                  <div
                    key={st}
                    className={`rounded-lg px-2.5 py-2 text-center transition-colors ${
                      mindMode === 'dhanin' ? 'bg-[#F5BC2E]/14 text-[#FCE181]' : 'bg-white/5 text-[#94A3B8]'
                    }`}
                  >
                    <span className="font-mono-num text-[10px] font-bold block opacity-80">
                      ขั้นที่ {idx + 1}
                    </span>
                    <span className="text-[11px] sm:text-xs font-semibold leading-tight block mt-0.5">
                      {st}
                    </span>
                  </div>
                ))}
              </div>
              <div className="text-xs sm:text-[13px] text-[#E2E8F0]">
                <strong className="text-[#F5BC2E]">ผลลัพธ์:</strong>{' '}
                {mindMode === 'dhanin'
                  ? active.outcome
                  : 'แก้ปัญหาได้เพียงชั่วคราว แต่เสียความได้เปรียบและความเชื่อใจในระยะยาว'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide19WinWinFranchise({ slide, tokens }: SlideProps) {
  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#F5BC2E" opacity={0.14} position="bottom-right" />
      <SlideHeader
        id={slide.id}
        chapterTitle={slide.chapterTitle}
        title={slide.title}
        subtitle="เกือบครึ่งหนึ่งของร้าน 7-Eleven เป็นของพันธมิตรรายย่อยที่เติบโตไปพร้อมกัน"
        tokens={tokens}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto pt-2">
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 flex items-center justify-center">
            <svg viewBox="0 0 220 220" className="w-full h-full -rotate-90" role="img" aria-label="สัดส่วนร้านบริษัท 51% และแฟรนไชส์ 49%">
              <circle cx="110" cy="110" r="82" fill="none" stroke="#071E19" strokeWidth="30" />
              <circle cx="110" cy="110" r="82" fill="none" stroke="#F5BC2E" strokeWidth="30" strokeDasharray="262.7 515.2" />
              <circle cx="110" cy="110" r="82" fill="none" stroke="#FFFFFF" strokeWidth="30" strokeDasharray="252.5 515.2" strokeDashoffset="-262.7" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <div className="font-mono-num text-3xl font-bold text-[#F5BC2E]">15,245</div>
              <div className="text-xs text-[#C5E3DA] font-semibold">สาขาสิ้นปี 2024</div>
            </div>
          </div>
          <div className="flex items-center gap-5 mt-3 text-xs sm:text-sm font-semibold">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#F5BC2E]" /> บริษัท ~51%
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-white" /> แฟรนไชส์ ~49%
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-[1.75rem] bg-white text-[#0B1220] overflow-hidden shadow-xl grid grid-cols-1 sm:grid-cols-12 items-stretch">
            <div className="sm:col-span-5 aspect-[16/9] sm:aspect-auto">
              <OrganicPhoto
                src={MEDIA.sevenBangkok}
                alt="ร้าน 7-Eleven กรุงเทพมหานคร"
                className="w-full h-full"
                imgClassName="object-cover object-[72%_center]"
              />
            </div>
            <div className="sm:col-span-7 p-5">
              <div className="font-display text-lg font-bold text-[#0F513D]">พลังแฟรนไชส์ (~7,470 สาขา)</div>
              <p className="text-xs sm:text-sm text-[#334155] leading-relaxed mt-1.5">
                เปิดโอกาสให้ผู้ประกอบการรายย่อยกว่า <strong>7,000+ ราย</strong> เป็นเจ้าของสาขาและดูแลลูกค้าในชุมชนทั่วประเทศ
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="rounded-[1.5rem] bg-[#071E19] p-4 sm:p-5">
              <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#F5BC2E]">+700 สาขา</div>
              <div className="text-xs text-[#C5E3DA] mt-0.5">ขยายเพิ่มในปี 2024</div>
            </div>
            <div className="rounded-[1.5rem] bg-[#123E35] p-4 sm:p-5">
              <div className="font-mono-num text-2xl sm:text-3xl font-bold text-white">~2 สาขา/วัน</div>
              <div className="text-xs text-[#C5E3DA] mt-0.5">เปิดใหม่เฉลี่ยทุก 12.5 ชม.</div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide20Succession2017({ slide, tokens }: SlideProps) {
  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#F5BC2E" opacity={0.14} position="top-right" />
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center my-auto">
        <div className="lg:col-span-5 grid grid-cols-2 gap-3.5 items-end">
          <div className="flex flex-col gap-1.5">
            <div className="aspect-[3/3.8] mask-arch overflow-hidden ring-3 ring-[#F5BC2E] shadow-2xl">
              <OrganicPhoto
                src={MEDIA.dhaninPortrait}
                alt="ธนินท์ เจียรวนนท์"
                className="w-full h-full"
                imgClassName="object-cover object-top"
              />
            </div>
            <div className="text-center">
              <div className="text-[11px] text-[#F5BC2E] font-bold">ประธานอาวุโส</div>
              <div className="font-display text-sm font-bold">ธนินท์</div>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 pb-3">
            <div className="aspect-[3/3.8] mask-arch overflow-hidden ring-3 ring-white shadow-2xl">
              <OrganicPhoto
                src={MEDIA.suphachai}
                alt="ศุภชัย เจียรวนนท์ ซีอีโอเครือซีพี"
                className="w-full h-full"
                imgClassName="object-cover object-top"
              />
            </div>
            <div className="text-center">
              <div className="text-[11px] text-[#CBD5E1] font-bold">CEO เครือซีพี</div>
              <div className="font-display text-sm font-bold">ศุภชัย</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <SlideHeader
            id={slide.id}
            chapterTitle={slide.chapterTitle}
            title={slide.title}
            subtitle="ส่งต่อไม้ผลัดในปี 2560 (วัย 78 ปี) ในวันที่องค์กรแข็งแรงที่สุด"
            tokens={tokens}
          />

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="rounded-[1.5rem] bg-[#141E2E] p-4 sm:p-5 ring-1 ring-[#F5BC2E]/22">
              <div className="text-xs sm:text-sm text-[#F5BC2E] font-bold">ประธานกรรมการ · สุภกิณห์</div>
              <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1.5 leading-snug">
                ดูแลทิศทางกลยุทธ์และการลงทุนระดับโลก สร้างความต่อเนื่องระยะยาว
              </p>
            </div>
            <div className="rounded-[1.5rem] bg-[#7A1019] p-4 sm:p-5">
              <div className="text-xs sm:text-sm text-[#F7C948] font-bold">CEO · ศุภชัย เจียรวนนท์</div>
              <p className="text-xs sm:text-sm text-[#FCE2E0] mt-1.5 leading-snug">
                เร่งด้านดิจิทัล โทรคมนาคม (True–dtac) และความยั่งยืนด้านสิ่งแวดล้อม
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-baseline gap-4 pt-4 border-t border-white/15">
            <span className="font-mono-num text-4xl font-bold text-[#F5BC2E] shrink-0">48 ปี</span>
            <p className="text-sm sm:text-[15px] text-[#E2E8F0]">
              ระยะเวลาที่นำองค์กรด้วยตัวเอง ก่อนส่งมอบให้ทายาทสานต่ออย่างมั่นคง
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
