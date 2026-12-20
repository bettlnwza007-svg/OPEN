export type CurrencyMode = 'THB' | 'USD';
export type TransitionMode = 'cube' | 'portal' | 'depth' | 'stack';

export const THB_PER_USD = 35;

export const TRANSITION_MODES: readonly { id: TransitionMode; label: string }[] = [
  { id: 'cube', label: '3D พลิกมิติ' },
  { id: 'portal', label: 'เปิดม่านแสง' },
  { id: 'depth', label: 'มิติลึก' },
  { id: 'stack', label: 'สแต็กการ์ด' },
] as const;

export function getNextTransitionMode(current: TransitionMode): TransitionMode {
  const idx = TRANSITION_MODES.findIndex((m) => m.id === current);
  return TRANSITION_MODES[(idx + 1) % TRANSITION_MODES.length].id;
}

export function getTransitionLabel(mode: TransitionMode): string {
  return TRANSITION_MODES.find((m) => m.id === mode)?.label ?? '3D พลิกมิติ';
}

export function clampSlideIndex(index: number, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  if (!Number.isFinite(index)) return 0;
  const rounded = Math.trunc(index);
  if (rounded < 0) return 0;
  if (rounded >= totalSlides) return totalSlides - 1;
  return rounded;
}

export function stepSlideIndex(current: number, delta: number, totalSlides: number): number {
  return clampSlideIndex(current + delta, totalSlides);
}

export function parseSlideFromHash(hash: string, totalSlides: number): number {
  if (!hash || totalSlides <= 0) return 0;
  const match = hash.match(/slide=(\d+)/i);
  if (!match) return 0;
  const oneBased = Number.parseInt(match[1], 10);
  if (!Number.isFinite(oneBased)) return 0;
  return clampSlideIndex(oneBased - 1, totalSlides);
}

export function formatSlideHash(index: number, totalSlides: number): string {
  const safe = clampSlideIndex(index, totalSlides);
  return `#slide=${safe + 1}`;
}

export function formatSlideNumber(index: number): string {
  const num = Math.max(1, Math.trunc(index) + 1);
  return num.toString().padStart(2, '0');
}

export function getProgressPercent(index: number, totalSlides: number): number {
  if (totalSlides <= 1) return 100;
  const safe = clampSlideIndex(index, totalSlides);
  return Math.round(((safe + 1) / totalSlides) * 100);
}

export function convertBillionThb(billionThb: number, mode: CurrencyMode): number {
  if (!Number.isFinite(billionThb)) return 0;
  return mode === 'THB' ? billionThb : Number((billionThb / THB_PER_USD).toFixed(2));
}

export function formatFinancialValue(billionThb: number, mode: CurrencyMode): string {
  const val = convertBillionThb(billionThb, mode);
  if (mode === 'THB') {
    if (val >= 1000) {
      return `${(val / 1000).toFixed(2)} ล้านล้าน฿`;
    }
    return `${val.toLocaleString('en-US', { maximumFractionDigits: 1 })} พันล้าน฿`;
  }
  return `$${val.toLocaleString('en-US', { maximumFractionDigits: 2 })}B`;
}

export function getTransitionClass(
  mode: TransitionMode,
  direction: 1 | -1,
  phase: 'enter' | 'exit' = 'enter'
): string {
  const dir = direction >= 0 ? 'next' : 'prev';
  return `tx-${mode}-${phase}-${dir}`;
}

export function filterSlidesByQuery<T extends { id: number; title: string; subtitle: string; chapterTitle: string }>(
  slides: readonly T[],
  query: string,
  chapterId: number | null
): T[] {
  const q = query.trim().toLowerCase();
  return slides.filter((s) => {
    const matchesChapter = chapterId === null || (s as { chapterId?: number }).chapterId === chapterId;
    if (!matchesChapter) return false;
    if (!q) return true;
    return (
      String(s.id).includes(q) ||
      s.title.toLowerCase().includes(q) ||
      s.subtitle.toLowerCase().includes(q) ||
      s.chapterTitle.toLowerCase().includes(q)
    );
  });
}

export function calcMarginPercent(netProfit: number, revenue: number): number {
  if (!Number.isFinite(netProfit) || !Number.isFinite(revenue) || revenue <= 0) return 0;
  return Number(((netProfit / revenue) * 100).toFixed(2));
}

export function calcUnitCostIndex(wageMultiplier: number, outputMultiplier: number): number {
  if (!Number.isFinite(wageMultiplier) || !Number.isFinite(outputMultiplier) || outputMultiplier <= 0) {
    return 100;
  }
  return Number(((wageMultiplier / outputMultiplier) * 100).toFixed(1));
}

export function calcCompoundValue(principal: number, ratePercent: number, years: number): number {
  if (!Number.isFinite(principal) || !Number.isFinite(ratePercent) || !Number.isFinite(years) || years < 0) {
    return principal;
  }
  return Number((principal * Math.pow(1 + ratePercent / 100, years)).toFixed(2));
}

export function calcCagrPercent(startVal: number, endVal: number, years: number): number {
  if (
    !Number.isFinite(startVal) ||
    !Number.isFinite(endVal) ||
    !Number.isFinite(years) ||
    startVal <= 0 ||
    endVal <= 0 ||
    years <= 0
  ) {
    return 0;
  }
  return Number(((Math.pow(endVal / startVal, 1 / years) - 1) * 100).toFixed(2));
}

export function calcHoursPerNewStore(storesPerYear: number): number {
  if (!Number.isFinite(storesPerYear) || storesPerYear <= 0) return 0;
  return Number(((365 * 24) / storesPerYear).toFixed(1));
}
