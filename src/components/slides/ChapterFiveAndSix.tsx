import { BookOpen, Building2, CheckCircle2, Cpu, ExternalLink, Globe2, Leaf, Newspaper, Play, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';
import { CurrencyMode, formatFinancialValue } from '../../data/deckUtils';
import { SlideDefinition } from '../../data/slides';
import { MEDIA } from '../../data/media';
import { REFERENCE_GROUPS } from '../../data/sources';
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
  currency: CurrencyMode;
  onCurrencyChange: (mode: CurrencyMode) => void;
  onJump: (index: number) => void;
  onStartIntro: () => void;
}

export function renderChapterFiveAndSix(props: SlideProps) {
  switch (props.slide.id) {
    case 21:
      return <Slide21CpGroupNumbers {...props} />;
    case 22:
      return <Slide22Cpf2024 {...props} />;
    case 23:
      return <Slide23CpAll2024 {...props} />;
    case 24:
      return <Slide24AxtraAndTrue {...props} />;
    case 25:
      return <Slide25ForbesWealth {...props} />;
    case 26:
      return <Slide26Comparison {...props} />;
    case 27:
      return <Slide27FutureSmartFarm {...props} />;
    case 28:
      return <Slide28FiveLessons {...props} />;
    case 29:
      return <Slide29SummaryMap {...props} />;
    case 30:
      return <Slide30Closing {...props} />;
    default:
      return null;
  }
}

function Slide21CpGroupNumbers({ slide, tokens, currency, onCurrencyChange }: SlideProps) {
  const entities = [
    { name: 'CP Group รวมเครือ (2023)', billionThb: 3320, color: '#C81E2B' },
    { name: 'CP ALL (2024)', billionThb: 987.8, color: '#F5BC2E' },
    { name: 'CPF (2024)', billionThb: 580.7, color: '#0F513D' },
    { name: 'CP Axtra (2024, ~ประมาณ)', billionThb: 510, color: '#334155' },
    { name: 'True Corp บริการ (2024)', billionThb: 165.9, color: '#7A1019' },
  ];

  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#C81E2B" opacity={0.12} position="top-right" />
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <SlideHeader
          id={slide.id}
          chapterTitle={slide.chapterTitle}
          title={slide.title}
          subtitle="กดสลับดูตัวเลขเป็นเงินบาท (THB) หรือดอลลาร์ (USD) ได้ทันที"
          tokens={tokens}
        />
        <div className="inline-flex rounded-full bg-[#E2E8F0] p-1 shrink-0 self-start sm:self-end" role="group" aria-label="สลับสกุลเงิน">
          <button
            type="button"
            onClick={() => onCurrencyChange('THB')}
            className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              currency === 'THB' ? 'bg-[#0B111C] text-[#F5BC2E]' : 'text-[#475569]'
            }`}
          >
            THB (บาท)
          </button>
          <button
            type="button"
            onClick={() => onCurrencyChange('USD')}
            className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              currency === 'USD' ? 'bg-[#C81E2B] text-white' : 'text-[#475569]'
            }`}
          >
            USD (≈35฿)
          </button>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3 my-3">
        <div className="rounded-[1.5rem] bg-[#0B111C] text-white p-4">
          <div className="text-xs text-[#CBD5E1]">รายได้รวมเครือ</div>
          <div className="font-mono-num text-xl sm:text-2xl font-bold text-[#F5BC2E] mt-1">
            {formatFinancialValue(3320, currency)}
          </div>
          <div className="text-[11px] text-[#94A3B8]">ปี 2023 (~$100B)</div>
        </div>
        <div className="rounded-[1.5rem] bg-white p-4 shadow-sm">
          <div className="text-xs text-[#475569]">รายได้ต่างประเทศ</div>
          <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#C81E2B] mt-1">60%+</div>
          <div className="text-[11px] text-[#64748B]">มาจากนอกประเทศไทย</div>
        </div>
        <div className="rounded-[1.5rem] bg-[#E2EFEA] p-4">
          <div className="text-xs text-[#0F513D]">พนักงานทั่วโลก</div>
          <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#0F513D] mt-1">~450K</div>
          <div className="text-[11px] text-[#0F513D]">450,000–460,000 คน</div>
        </div>
        <div className="rounded-[1.5rem] overflow-hidden shadow-sm relative min-h-[82px]">
          <OrganicPhoto
            src={MEDIA.bangkokCbd}
            alt="ย่านธุรกิจกรุงเทพมหานคร"
            className="w-full h-full"
            imgClassName="object-cover object-center"
            caption="ลงทุน 21 ประเทศทั่วโลก"
          />
        </div>
      </div>

      <div className="relative z-10 rounded-[1.5rem] bg-white p-4 sm:p-5 space-y-2.5 shadow-sm">
        {entities.map((item) => {
          const pct = Math.max(7, Math.round((item.billionThb / 3320) * 100));
          return (
            <div key={item.name} className="flex flex-col gap-1 sm:grid sm:grid-cols-12 sm:items-center sm:gap-3">
              <div className="flex items-center justify-between gap-2 sm:col-span-4">
                <span className="text-xs sm:text-sm font-bold text-[#0B1220] truncate">{item.name}</span>
                <span className="sm:hidden font-mono-num text-xs font-bold text-[#0B1220] whitespace-nowrap shrink-0">
                  {formatFinancialValue(item.billionThb, currency)}
                </span>
              </div>
              <div className="sm:col-span-5 h-4 rounded-full bg-[#EEF2F7] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${pct}%`, backgroundColor: item.color }}
                />
              </div>
              <div className="hidden sm:block sm:col-span-3 text-right font-mono-num text-xs sm:text-sm font-bold text-[#0B1220] whitespace-nowrap">
                {formatFinancialValue(item.billionThb, currency)}
              </div>
            </div>
          );
        })}
        <div className="text-[11px] text-[#64748B] pt-0.5">
          * รายได้รวมทั้งเครือเป็นยอดรวมก่อนตัดรายการระหว่างบริษัทย่อยบางส่วน
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide22Cpf2024({ slide, tokens, currency, onCurrencyChange }: SlideProps) {
  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#F5BC2E" opacity={0.14} position="top-right" />
      <div className="relative z-10 flex items-end justify-between gap-3 flex-wrap">
        <SlideHeader
          id={slide.id}
          chapterTitle={slide.chapterTitle}
          title={slide.title}
          subtitle="ธุรกิจอาหารครบวงจรที่เป็น “ครัวของโลก” กระจายฐานผลิตกว่า 17 ประเทศ"
          tokens={tokens}
        />
        <button
          type="button"
          onClick={() => onCurrencyChange(currency === 'THB' ? 'USD' : 'THB')}
          className="rounded-full bg-white text-[#0B2B24] px-4 py-2 text-xs sm:text-sm font-bold cursor-pointer hover:bg-[#F5BC2E] transition-colors"
        >
          สลับหน่วย: {currency === 'THB' ? 'THB → USD' : 'USD → THB'}
        </button>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center my-auto pt-2">
        <div className="lg:col-span-7 grid grid-cols-2 gap-3.5 sm:gap-4">
          <div className="rounded-[1.5rem] bg-white text-[#0B1220] p-5">
            <div className="text-xs font-bold text-[#64748B]">รายได้รวมปี 2024</div>
            <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#0F513D] mt-1.5">
              {formatFinancialValue(580.7, currency)}
            </div>
            <div className="text-xs text-[#64748B] mt-0.5">580,747 ล้านบาท</div>
          </div>
          <div className="rounded-[1.5rem] bg-[#F5BC2E] text-[#0B111C] p-5">
            <div className="text-xs font-bold text-[#3D2E0A]">กำไรสุทธิปี 2024</div>
            <div className="font-mono-num text-2xl sm:text-3xl font-bold mt-1.5">
              {formatFinancialValue(19.6, currency)}
            </div>
            <div className="text-xs font-semibold text-[#3D2E0A] mt-0.5">พลิกฟื้นแข็งแกร่ง</div>
          </div>
          <div className="rounded-[1.5rem] bg-[#071E19] p-5">
            <div className="text-xs text-[#C5E3DA]">ฐานการผลิตโดยตรง</div>
            <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#F5BC2E] mt-1.5">17 ประเทศ</div>
            <div className="text-xs text-[#C5E3DA] mt-0.5">ไทย เวียดนาม จีน อินเดีย UK</div>
          </div>
          <div className="rounded-[1.5rem] bg-[#123E35] p-5">
            <div className="text-xs text-[#C5E3DA]">ส่งออก &amp; พนักงาน</div>
            <div className="font-mono-num text-2xl sm:text-3xl font-bold text-white mt-1.5">50+ ประเทศ</div>
            <div className="text-xs text-[#C5E3DA] mt-0.5">~330,000–350,000 คน</div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="aspect-[4/3.2] rounded-[2rem] overflow-hidden ring-4 ring-[#F5BC2E] shadow-2xl">
            <OrganicPhoto
              src={MEDIA.chickenFarm}
              alt="ฟาร์มเลี้ยงไก่มาตรฐานอุตสาหกรรม"
              className="w-full h-full"
              imgClassName="object-cover object-center"
              caption="ระบบการผลิตอาหารและปศุสัตว์ครบวงจร"
            />
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide23CpAll2024({ slide, tokens, currency }: SlideProps) {
  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#8F121B" opacity={0.12} position="bottom-left" />
      <SlideHeader
        id={slide.id}
        chapterTitle={slide.chapterTitle}
        title={slide.title}
        subtitle="ปี 2024 เปิดสาขาใหม่เฉลี่ยวันละเกือบ 2 ร้าน (ทุกประมาณ 12.5 ชั่วโมง)"
        tokens={tokens}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center my-auto pt-2">
        <div className="lg:col-span-5">
          <div className="aspect-[4/3.2] rounded-[2rem] overflow-hidden ring-4 ring-white shadow-2xl">
            <OrganicPhoto
              src={MEDIA.sevenBangkok}
              alt="ร้าน 7-Eleven กรุงเทพมหานคร"
              className="w-full h-full"
              imgClassName="object-cover object-[72%_center]"
              caption="7-Eleven สาขาทั่วประเทศไทย"
            />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="rounded-[1.5rem] bg-white p-5 shadow-md">
              <div className="text-xs font-bold text-[#64748B]">รายได้รวม CP ALL (2024)</div>
              <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#0B1220] mt-1.5">
                {formatFinancialValue(987.8, currency)}
              </div>
              <div className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#0F513D] mt-1">
                <TrendingUp className="w-4 h-4" /> โต +7.2% จากปีก่อน
              </div>
            </div>
            <div className="rounded-[1.5rem] bg-[#8F121B] text-white p-5 shadow-md">
              <div className="text-xs text-[#FCE2E0]">กำไรสุทธิ (2024)</div>
              <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#F5BC2E] mt-1.5">
                {formatFinancialValue(25.35, currency)}
              </div>
              <div className="text-xs sm:text-sm font-bold text-white mt-1">โตแรง +37.1% จากปีก่อน</div>
            </div>
          </div>

          <div className="rounded-[1.5rem] bg-[#0B111C] text-white p-5 shadow-xl">
            <div className="flex flex-wrap items-center justify-between text-xs sm:text-sm text-[#CBD5E1] mb-2.5 gap-2">
              <span>จำนวนสาขา 7-Eleven ทั้งหมด</span>
              <span className="font-mono-num text-[#F5BC2E] font-bold">เพิ่ม +700 สาขาในปีเดียว</span>
            </div>
            <div className="space-y-2.5">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>สิ้นปี 2023</span>
                  <span className="font-mono-num font-bold">14,545 สาขา</span>
                </div>
                <div className="h-3.5 rounded-full bg-[#1C2A40] overflow-hidden">
                  <div className="h-full rounded-full bg-[#CBD5E1]" style={{ width: '92%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-bold text-[#F5BC2E]">สิ้นปี 2024</span>
                  <span className="font-mono-num font-bold text-[#F5BC2E]">15,245 สาขา</span>
                </div>
                <div className="h-3.5 rounded-full bg-[#1C2A40] overflow-hidden">
                  <div className="h-full rounded-full bg-[#F5BC2E]" style={{ width: '98%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide24AxtraAndTrue({ slide, tokens, currency }: SlideProps) {
  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#0F513D" opacity={0.12} position="top-right" />
      <SlideHeader
        id={slide.id}
        chapterTitle={slide.chapterTitle}
        title={slide.title}
        subtitle="อีก 2 เสาหลักสำคัญของเครือ: ค้าส่ง–ค้าปลีกใหญ่ และโครงข่ายมือถือดิจิทัล"
        tokens={tokens}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch my-auto pt-3">
        <div className="rounded-[1.75rem] bg-white overflow-hidden shadow-xl flex flex-col justify-between">
          <div className="aspect-[16/6.5]">
            <OrganicPhoto
              src={MEDIA.lotusStore}
              alt="ร้านค้าปลีกโลตัสในประเทศไทย"
              className="w-full h-full"
              imgClassName="object-cover object-center"
            />
          </div>
          <div className="p-5 sm:p-6">
            <div className="text-xs font-bold text-[#0F513D]">CP AXTRA · MAKRO &amp; LOTUS’S</div>
            <h3 className="font-display text-xl sm:text-2xl font-bold mt-1 text-[#0B1220]">ค้าส่ง–ค้าปลีกขนาดใหญ่</h3>
            <p className="text-xs sm:text-sm text-[#475569] mt-1.5 leading-snug">
              ขายของปริมาณมากและหมุนเงินสดเร็วให้ทั้งร้านอาหาร โรงแรม และครอบครัวทั่วประเทศ
            </p>
            <div className="grid grid-cols-2 gap-4 mt-4 pt-3.5 border-t border-[#0B1220]/10">
              <div>
                <div className="text-[11px] text-[#64748B]">รายได้ (ประมาณ)</div>
                <div className="font-mono-num text-xl font-bold text-[#0B1220]">
                  {formatFinancialValue(510, currency)}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#64748B]">กำไรสุทธิ (2024)</div>
                <div className="font-mono-num text-xl font-bold text-[#0F513D]">
                  {formatFinancialValue(10.8, currency)} <span className="text-xs">(+23.5%)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[1.75rem] bg-[#0B111C] text-white overflow-hidden shadow-xl flex flex-col justify-between">
          <div className="aspect-[16/6.5]">
            <OrganicPhoto
              src={MEDIA.telecomSky}
              alt="โครงข่ายเสาสัญญาณโทรคมนาคม"
              className="w-full h-full"
              imgClassName="object-cover object-center"
            />
          </div>
          <div className="p-5 sm:p-6">
            <div className="text-xs font-bold text-[#F5BC2E]">TRUE CORP · หลังรวม DTAC</div>
            <h3 className="font-display text-xl sm:text-2xl font-bold mt-1">โทรคมนาคม &amp; ดิจิทัล</h3>
            <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1.5 leading-snug">
              ฐานลูกค้าราว 55 ล้านเลขหมาย หลังควบรวมปี 2023 ช่วยลดต้นทุนซ้ำซ้อนและพลิกกลับมามีกำไร
            </p>
            <div className="grid grid-cols-2 gap-4 mt-4 pt-3.5 border-t border-white/15">
              <div>
                <div className="text-[11px] text-[#CBD5E1]">รายได้บริการ (2024)</div>
                <div className="font-mono-num text-xl font-bold text-[#F5BC2E]">
                  {formatFinancialValue(165.9, currency)}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#CBD5E1]">กำไรปกติ (2024)</div>
                <div className="font-mono-num text-xl font-bold text-[#6EE7B7]">
                  {formatFinancialValue(9.9, currency)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide25ForbesWealth({ slide, tokens }: SlideProps) {
  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#F5BC2E" opacity={0.14} position="bottom-right" />
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto">
        <div className="lg:col-span-7 space-y-4">
          <SlideHeader
            id={slide.id}
            chapterTitle={slide.chapterTitle}
            title="Forbes 2025: ผลลัพธ์ของความสม่ำเสมอ 104 ปี"
            subtitle="สร้างธุรกิจทีละก้าวและไม่หยุดพัฒนา จนเติบโตทบต้นต่อเนื่องข้ามศตวรรษ"
            tokens={tokens}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-[1.5rem] bg-[#141E2E] p-5 ring-1 ring-[#F5BC2E]/25">
              <div className="text-xs text-[#F5BC2E] font-bold">ธนินท์ เจียรวนนท์ · Forbes 2025</div>
              <div className="font-mono-num text-3xl sm:text-4xl font-bold text-white mt-1.5">$15.2B</div>
              <div className="text-xs sm:text-sm text-[#CBD5E1] mt-1">อันดับ #1 ไทย · ~#141 ของโลก</div>
            </div>
            <div className="rounded-[1.5rem] bg-[#7A1019] p-5">
              <div className="text-xs text-[#FCE2E0] font-bold">ตระกูลเจียรวนนท์รวม</div>
              <div className="font-mono-num text-3xl sm:text-4xl font-bold text-white mt-1.5">~$35.7B</div>
              <div className="text-xs sm:text-sm text-[#F7C948] mt-1">สั่งสมยาวนานกว่า 104 ปี</div>
            </div>
          </div>

          <div className="rounded-[1.5rem] bg-[#141E2E] p-5 ring-1 ring-white/12">
            <div className="font-display text-base sm:text-lg font-bold text-[#F5BC2E]">
              บทเรียนจากตัวเลขนี้คืออะไร?
            </div>
            <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed mt-1.5">
              ความมั่งคั่งระดับนี้ไม่ได้เกิดจากการเก็งกำไรชั่วข้ามคืน แต่เกิดจากการนำกำไรกลับไปลงทุนสร้างงาน สร้างโรงงาน และขยายไปประเทศใหม่ๆ ต่อเนื่องยาวนานกว่า 4 รุ่น
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[390px] aspect-[4/3.2] rounded-[2rem] overflow-hidden ring-4 ring-[#F5BC2E] shadow-2xl relative bg-[#1D1508]">
            <OrganicPhoto
              src={MEDIA.dhaninCoins}
              alt="ธนินท์ เจียรวนนท์ กับกองเหรียญทอง"
              className="w-full h-full"
              imgClassName="object-cover object-[56%_8%] scale-[1.42] origin-[56%_12%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#090C12]/80 via-[#090C12]/25 to-transparent"
            />
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide26Comparison({ slide, tokens }: SlideProps) {
  const rows = [
    { dim: 'เป้าหมายแรก', old: 'คิดถึงกำไรบริษัทก่อน', cp: 'ประเทศ → ประชาชน → บริษัท' },
    { dim: 'เรื่องค่าแรง', old: 'กดค่าแรงให้ต่ำที่สุด', cp: 'ใช้เทคโนโลยีช่วย ให้รายได้สูงขึ้น' },
    { dim: 'เมื่อเกิดวิกฤต', old: 'หยุดนิ่งรอสถานการณ์ดีขึ้น', cp: 'ลดหนี้ไว แล้วกล้าลงทุนตอนตลาดกลัว' },
    { dim: 'การขยายตลาด', old: 'รอให้คนอื่นทำสำเร็จก่อน', cp: 'กล้าเข้าไปบุกเบิกก่อนใคร (เสิ่นเจิ้น 0001)' },
    { dim: 'เมื่อชนะแล้ว', old: 'พอใจและหยุดพัฒนา', cp: 'ดีใจได้วันเดียว แล้วตั้งโจทย์ใหม่ต่อ' },
  ];

  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#C81E2B" opacity={0.12} position="top-right" />
      <div className="flex items-center justify-between gap-4">
        <SlideHeader
          id={slide.id}
          chapterTitle={slide.chapterTitle}
          title={slide.title}
          subtitle="เปรียบเทียบแบบเข้าใจง่าย 5 ข้อที่ทำให้ผลลัพธ์ต่างกันชัดเจน"
          tokens={tokens}
        />
        <div className="hidden md:block w-24 h-16 rounded-xl overflow-hidden shrink-0 ring-2 ring-white shadow-sm">
          <OrganicPhoto
            src={MEDIA.dhaninInterview}
            alt="ธนินท์ เจียรวนนท์"
            className="w-full h-full"
            imgClassName="object-cover object-[52%_18%] scale-[1.2]"
          />
        </div>
      </div>

      <div className="relative z-10 my-auto pt-3 space-y-2.5">
        <div className="hidden sm:grid grid-cols-12 px-5 text-xs font-bold text-[#64748B]">
          <div className="col-span-3">หัวข้อ</div>
          <div className="col-span-4">วิธีคิดแบบเดิม</div>
          <div className="col-span-5 text-[#C81E2B]">วิธีคิดแบบ ธนินท์ เจียรวนนท์</div>
        </div>
        {rows.map((r) => (
          <div
            key={r.dim}
            className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-2 items-center rounded-[1.25rem] bg-white px-5 py-3 shadow-sm"
          >
            <div className="sm:col-span-3 font-display font-bold text-sm sm:text-base text-[#0B1220]">{r.dim}</div>
            <div className="sm:col-span-4 text-xs sm:text-sm text-[#64748B]">{r.old}</div>
            <div className="sm:col-span-5 flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0F513D]">
              <CheckCircle2 className="w-4 h-4 text-[#C81E2B] shrink-0" />
              <span>{r.cp}</span>
            </div>
          </div>
        ))}
      </div>
    </SlideFrame>
  );
}

function Slide27FutureSmartFarm({ slide, tokens }: SlideProps) {
  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#F5BC2E" opacity={0.14} position="bottom-left" />
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto">
        <div className="lg:col-span-6">
          <SlideHeader
            id={slide.id}
            chapterTitle={slide.chapterTitle}
            title={slide.title}
            subtitle="นำ AI เซ็นเซอร์ และพลังงานสะอาด มาช่วยผลิตอาหารเลี้ยงโลกอย่างยั่งยืน"
            tokens={tokens}
          />
          <div className="mt-5 space-y-3.5">
            <div className="flex items-start gap-3.5 rounded-[1.5rem] bg-[#071E19] p-4 sm:p-5">
              <Cpu className="w-6 h-6 text-[#F5BC2E] shrink-0 mt-0.5" />
              <div>
                <div className="font-display text-lg font-bold text-white">AI &amp; Smart Farm</div>
                <p className="text-xs sm:text-sm text-[#C5E3DA] mt-1 leading-snug">
                  ใช้ข้อมูลเรียลไทม์ควบคุมอาหาร น้ำ และอุณหภูมิ ลดของเสียและได้ผลผลิตคุณภาพสม่ำเสมอ
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5 rounded-[1.5rem] bg-[#123E35] p-4 sm:p-5">
              <Leaf className="w-6 h-6 text-[#F5BC2E] shrink-0 mt-0.5" />
              <div>
                <div className="font-display text-lg font-bold text-white">พลังงานสะอาด &amp; สิ่งแวดล้อม</div>
                <p className="text-xs sm:text-sm text-[#C5E3DA] mt-1 leading-snug">
                  ลดการปล่อยคาร์บอนในโรงงานและขนส่ง เพื่อธุรกิจอาหารที่ยั่งยืนในศตวรรษที่ 2
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[16/10.5] rounded-[2rem] overflow-hidden ring-4 ring-[#F5BC2E] shadow-2xl">
            <OrganicPhoto
              src={MEDIA.greenhouse}
              alt="โรงเรือนไฮโดรโปนิกส์อัจฉริยะ"
              className="w-full h-full"
              imgClassName="object-cover object-center"
              caption="โรงเรือนเกษตรควบคุมสภาพแวดล้อมด้วยเทคโนโลยี"
            />
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide28FiveLessons({ slide, tokens }: SlideProps) {
  const lessons = [
    { num: '01', title: 'ให้คนอื่นได้ก่อน', desc: 'ถ้าคู่ค้าและลูกค้ารอด เราจะเติบโตได้นานกว่า' },
    { num: '02', title: 'กล้ามองพื้นที่ใหม่', desc: 'ไม่ยึดติดกับความสำเร็จหรือตลาดเดิมเพียงอย่างเดียว' },
    { num: '03', title: 'เตรียมเงินสดสำรอง', desc: 'เก็บแรงไว้รับมือเหตุการณ์ไม่คาดฝันเสมอ' },
    { num: '04', title: 'ทำเรื่องยากให้ง่าย', desc: 'อธิบายให้ใครฟังก็เข้าใจและทำตามได้ทันที' },
    { num: '05', title: 'ดีใจแค่วันเดียว', desc: 'ตื่นเช้ามาพัฒนาตัวเองให้ดีกว่าเมื่อวานทุกวัน' },
  ];

  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#8F121B" opacity={0.12} position="top-right" />
      <div className="flex items-center justify-between gap-4">
        <SlideHeader
          id={slide.id}
          chapterTitle={slide.chapterTitle}
          title={slide.title}
          subtitle="5 ข้อคิดที่ใช้ได้จริงทันที ทั้งเรื่องเรียน การทำงาน และธุรกิจ"
          tokens={tokens}
        />
        <div className="hidden md:block w-16 h-16 rounded-full overflow-hidden shrink-0 ring-3 ring-white shadow-md">
          <OrganicPhoto
            src={MEDIA.dhaninWide}
            alt="ธนินท์ เจียรวนนท์"
            className="w-full h-full"
            imgClassName="object-cover object-[center_20%]"
          />
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 my-auto pt-3">
        {lessons.map((l, idx) => (
          <div
            key={l.num}
            className={`rounded-[1.5rem] p-5 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 shadow-md ${
              idx % 2 === 0 ? 'bg-white text-[#0B1220]' : 'bg-[#0B111C] text-white'
            }`}
          >
            <div>
              <div className={`font-mono-num text-3xl font-bold ${idx % 2 === 0 ? 'text-[#8F121B]' : 'text-[#F5BC2E]'}`}>
                {l.num}
              </div>
              <h3 className="font-display text-lg font-bold mt-3 leading-snug">{l.title}</h3>
            </div>
            <p className={`text-xs sm:text-sm mt-3 leading-snug ${idx % 2 === 0 ? 'text-[#475569]' : 'text-[#CBD5E1]'}`}>
              {l.desc}
            </p>
          </div>
        ))}
      </div>
    </SlideFrame>
  );
}

function Slide29SummaryMap({ slide, tokens }: SlideProps) {
  return (
    <SlideFrame tokens={tokens}>
      <CurvedCornerAccent color="#0F513D" opacity={0.1} position="bottom-left" />
      <SlideHeader
        id={slide.id}
        chapterTitle={slide.chapterTitle}
        title="สรุปทั้งเรื่องในหน้าเดียว"
        subtitle="ไล่เรียงจากจุดเริ่มต้น → วิธีคิด → การลงมือทำ → ผลลัพธ์วันนี้"
        tokens={tokens}
        align="center"
      />

      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-auto pt-3 items-stretch">
        <div className="rounded-[1.5rem] bg-white p-5 shadow-md flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold text-[#C81E2B]">1. จุดเริ่มต้น</div>
            <div className="font-display text-xl font-bold mt-1">ร้านเจียไต๋จึง 1921</div>
            <ul className="text-xs sm:text-sm text-[#475569] mt-2.5 space-y-1">
              <li>• เยาวราช กรุงเทพฯ</li>
              <li>• ซัวเถา (1950s) &amp; ฮ่องกง</li>
              <li>• เรียนรู้หน้างานจริง</li>
            </ul>
          </div>
          <div className="w-full h-14 rounded-xl overflow-hidden mt-3">
            <img src={MEDIA.yaowarat} alt="เยาวราช" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="rounded-[1.5rem] bg-[#0B2B24] text-white p-5 shadow-md flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold text-[#F5BC2E]">2. วิธีคิด</div>
            <div className="font-display text-xl font-bold mt-1">หลักการแกนกลาง</div>
            <ul className="text-xs sm:text-sm text-[#C5E3DA] mt-2.5 space-y-1">
              <li>• ปรัชญา 3 ประโยชน์</li>
              <li>• ค่านิยม 6 ประการ</li>
              <li>• ทฤษฎี “สองสูง”</li>
            </ul>
          </div>
          <Sparkles className="w-7 h-7 text-[#F5BC2E] mt-3" />
        </div>

        <div className="rounded-[1.5rem] bg-[#7A1019] text-white p-5 shadow-md flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold text-[#F7C948]">3. ลงมือทำ</div>
            <div className="font-display text-xl font-bold mt-1">ฝ่าวิกฤตจริง</div>
            <ul className="text-xs sm:text-sm text-[#FCE2E0] mt-2.5 space-y-1">
              <li>• เสิ่นเจิ้น 0001 (1979)</li>
              <li>• ฝ่าวิกฤตต้มยำกุ้ง 1997</li>
              <li>• 7-Eleven, Lotus’s, True</li>
            </ul>
          </div>
          <ShieldCheck className="w-7 h-7 text-[#F7C948] mt-3" />
        </div>

        <div className="rounded-[1.5rem] bg-[#0B111C] text-white p-5 shadow-md flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold text-[#F5BC2E]">4. ผลลัพธ์วันนี้</div>
            <div className="font-display text-xl font-bold mt-1">อาณาจักร 104 ปี</div>
            <ul className="text-xs sm:text-sm text-[#CBD5E1] mt-2.5 space-y-1">
              <li>• ~3.32 ล้านล้าน฿ / ปี</li>
              <li>• 450,000+ คน / 21 ประเทศ</li>
              <li>• Forbes #1 ไทย ($15.2B)</li>
            </ul>
          </div>
          <CpLogoMark size="md" className="mt-3" />
        </div>
      </div>
    </SlideFrame>
  );
}

function Slide30Closing({ slide, tokens, onJump, onStartIntro }: SlideProps) {
  const iconByGroup = {
    filings: Building2,
    media: Newspaper,
    book: BookOpen,
    history: Globe2,
  };

  return (
    <SlideFrame tokens={tokens} fullBleed className="justify-between">
      <img
        src={MEDIA.shanghaiPudong}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-18"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0A0E16]/95 via-[#1C0A10]/93 to-[#4A0912]/92"
      />

      <div className="relative z-10 flex flex-col justify-between h-full px-6 py-4 sm:px-9 sm:py-5 lg:px-10 lg:py-5">
        {/* Top Row: Heading + CP logo */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono-num text-[11px] font-bold text-[#F5BC2E]">
              30 / 30 · {slide.chapterTitle}
            </div>
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-white mt-0.5 leading-tight">
              แหล่งข้อมูลอ้างอิง &amp; บทส่งท้าย
            </h2>
            <p className="text-xs text-[#CBD5E1] mt-0.5">
              คลิกทุกรายการเพื่อเปิดเว็บไซต์รายงานและบทความต้นทางในแท็บใหม่ได้ทันที
            </p>
          </div>
          <CpLogoMark size="sm" />
        </div>

        {/* 2x2 Clickable External Sources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 my-auto py-2">
          {REFERENCE_GROUPS.map((group) => {
            const Icon = iconByGroup[group.id];
            return (
              <div
                key={group.id}
                className="rounded-[1.15rem] bg-white/7 backdrop-blur-md p-3 ring-1 ring-white/14"
              >
                <div className="flex items-center gap-2 text-[#F5BC2E] mb-1.5">
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <h3 className="font-display text-xs sm:text-[13px] font-bold text-white">
                    {group.title}
                  </h3>
                </div>
                <ul className="space-y-1">
                  {group.items.map((link) => (
                    <li key={link.url}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-2 rounded-lg bg-white/4 hover:bg-white/12 px-2.5 py-1.5 transition-colors ring-1 ring-white/6 hover:ring-[#F5BC2E]/50"
                      >
                        <div className="min-w-0 flex items-baseline gap-1.5">
                          <span className="text-[11px] sm:text-xs font-semibold text-white group-hover:text-[#FCE181] leading-snug truncate">
                            {link.label}
                          </span>
                          <span className="hidden xl:inline text-[10px] text-[#CBD5E1]/65 truncate shrink-0 max-w-[170px]">
                            · {link.note}
                          </span>
                        </div>
                        <ExternalLink className="w-3 h-3 text-[#F5BC2E] shrink-0 opacity-75 group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Footer Quote + Action buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-white/14">
          <div className="text-xs text-[#FCE2E0] max-w-xl">
            <strong className="text-[#F5BC2E]">ขอบคุณที่รับฟัง:</strong>{' '}
            {slide.subtitle}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onJump(0);
                onStartIntro();
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C81E2B] text-white px-4 py-1.5 text-xs font-bold hover:bg-[#E02433] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              เล่นฉากเปิดใหม่
            </button>
            <button
              type="button"
              onClick={() => onJump(0)}
              className="rounded-full bg-[#F5BC2E] text-[#0B111C] px-4 py-1.5 text-xs font-bold hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
            >
              กลับหน้าปก (01)
            </button>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
