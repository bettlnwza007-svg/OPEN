export interface ReferenceLink {
  label: string;
  note: string;
  url: string;
}

export interface ReferenceGroup {
  id: 'filings' | 'media' | 'book' | 'history';
  title: string;
  items: ReferenceLink[];
}

export const REFERENCE_GROUPS: ReferenceGroup[] = [
  {
    id: 'filings',
    title: 'รายงานประจำปี & นักลงทุนสัมพันธ์ (ทางการ)',
    items: [
      {
        label: 'CP ALL — Annual Report & Form 56-1 One Report',
        note: 'รายได้ 987,794 ลบ. · 15,245 สาขา (2024)',
        url: 'https://www.cpall.co.th/en/investor/news-and-publications/annual-report-and-form-56-1',
      },
      {
        label: 'CPF Worldwide — Publications & Annual Reports',
        note: 'รายได้ 580,747 ลบ. · ฐานผลิต 17 ประเทศ',
        url: 'https://www.cpfworldwide.com/en/publications/annual_report',
      },
      {
        label: 'CP Axtra — Investor Relations (Makro & Lotus’s)',
        note: 'งบการเงินและข้อมูลค้าส่ง–ค้าปลีก 2024',
        url: 'https://www.cpaxtra.com/en/investor-relations/ir-home',
      },
      {
        label: 'True Corporation — ข้อมูลองค์กรและบริการ',
        note: 'ผลการดำเนินงานหลังควบรวม True–dtac',
        url: 'https://www.true.th/',
      },
    ],
  },
  {
    id: 'media',
    title: 'สื่อธุรกิจและการจัดอันดับระดับโลก',
    items: [
      {
        label: 'Forbes — Profile: Dhanin Chearavanont',
        note: 'ทำเนียบมหาเศรษฐี 2025 ($15.2B · #1 ไทย)',
        url: 'https://www.forbes.com/profile/dhanin-chearavanont/',
      },
      {
        label: 'Forbes — Profile: Chearavanont Brothers',
        note: 'ภาพรวมความมั่งคั่งตระกูลเจียรวนนท์',
        url: 'https://www.forbes.com/profile/chearavanont-brothers/',
      },
      {
        label: 'Nikkei Asia — Thai telecoms regulator allows True–DTAC merger',
        note: 'รายงานดีลควบรวมโทรคมนาคม $7.3B',
        url: 'https://asia.nikkei.com/Business/Telecommunication/Thai-telecoms-regulator-allows-7.3bn-True-DTAC-merger',
      },
    ],
  },
  {
    id: 'book',
    title: 'หนังสืออัตชีวประวัติ & แนวคิดผู้นำ',
    items: [
      {
        label: 'สำนักพิมพ์มติชน — “ความสำเร็จ ดีใจได้วันเดียว”',
        note: 'อัตชีวประวัติ ธนินท์ เจียรวนนท์ (พ.ศ. 2562)',
        url: 'https://www.matichonbook.com/',
      },
      {
        label: 'SE-ED — ค้นหาหนังสือ “ความสำเร็จ ดีใจได้วันเดียว”',
        note: 'ข้อมูลหนังสือแนวคิด 3 ประโยชน์และทฤษฎีสองสูง',
        url: 'https://www.se-ed.com/',
      },
    ],
  },
  {
    id: 'history',
    title: 'ประวัติองค์กร & แหล่งข้อมูลสาธารณะ',
    items: [
      {
        label: 'Charoen Pokphand Group — Official Global Website',
        note: 'ประวัติการก่อตั้งตั้งแต่ร้านเจียไต๋จึง ปี 1921',
        url: 'https://www.cpgroupglobal.com/',
      },
      {
        label: 'Wikipedia — Dhanin Chearavanont',
        note: 'ลำดับเหตุการณ์สำคัญ 2482–ปัจจุบัน',
        url: 'https://en.wikipedia.org/wiki/Dhanin_Chearavanont',
      },
      {
        label: 'Wikipedia — Charoen Pokphand',
        note: 'ภาพรวมโครงสร้างธุรกิจและการขยายสู่ต่างประเทศ',
        url: 'https://en.wikipedia.org/wiki/Charoen_Pokphand',
      },
    ],
  },
];
