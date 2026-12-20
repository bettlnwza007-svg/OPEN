import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSlideIndex,
  stepSlideIndex,
  parseSlideFromHash,
  formatSlideHash,
  formatSlideNumber,
  getProgressPercent,
  convertBillionThb,
  formatFinancialValue,
  getTransitionClass,
  getNextTransitionMode,
  getTransitionLabel,
  filterSlidesByQuery,
  calcMarginPercent,
  calcUnitCostIndex,
  calcCompoundValue,
  calcCagrPercent,
  calcHoursPerNewStore,
} from './deckUtils';

test('clampSlideIndex keeps indices safely inside bounds', () => {
  assert.equal(clampSlideIndex(-5, 30), 0);
  assert.equal(clampSlideIndex(0, 30), 0);
  assert.equal(clampSlideIndex(14, 30), 14);
  assert.equal(clampSlideIndex(99, 30), 29);
  assert.equal(clampSlideIndex(Number.NaN, 30), 0);
  assert.equal(clampSlideIndex(3, 0), 0);
});

test('stepSlideIndex moves forward and backward without overflowing', () => {
  assert.equal(stepSlideIndex(0, -1, 30), 0);
  assert.equal(stepSlideIndex(0, 1, 30), 1);
  assert.equal(stepSlideIndex(29, 1, 30), 29);
  assert.equal(stepSlideIndex(10, -3, 30), 7);
});

test('hash parsing and formatting round-trip 1-based slide numbers', () => {
  assert.equal(parseSlideFromHash('#slide=1', 30), 0);
  assert.equal(parseSlideFromHash('#slide=25', 30), 24);
  assert.equal(parseSlideFromHash('#slide=999', 30), 29);
  assert.equal(parseSlideFromHash('#invalid', 30), 0);
  assert.equal(formatSlideHash(0, 30), '#slide=1');
  assert.equal(formatSlideHash(24, 30), '#slide=25');
});

test('formatSlideNumber zero-pads single digits', () => {
  assert.equal(formatSlideNumber(0), '01');
  assert.equal(formatSlideNumber(8), '09');
  assert.equal(formatSlideNumber(29), '30');
});

test('getProgressPercent reflects 1..30 progress accurately', () => {
  assert.equal(getProgressPercent(0, 30), 3);
  assert.equal(getProgressPercent(14, 30), 50);
  assert.equal(getProgressPercent(29, 30), 100);
});

test('financial conversion and formatting handle THB and USD clearly', () => {
  assert.equal(convertBillionThb(350, 'THB'), 350);
  assert.equal(convertBillionThb(350, 'USD'), 10);
  assert.equal(formatFinancialValue(3320, 'THB'), '3.32 ล้านล้าน฿');
  assert.equal(formatFinancialValue(987.8, 'THB'), '987.8 พันล้าน฿');
  assert.equal(formatFinancialValue(580.7, 'USD'), '$16.59B');
});

test('dual-layer transition helpers cycle modes and build enter/exit classes', () => {
  assert.equal(getTransitionClass('cube', 1, 'enter'), 'tx-cube-enter-next');
  assert.equal(getTransitionClass('cube', 1, 'exit'), 'tx-cube-exit-next');
  assert.equal(getTransitionClass('portal', -1, 'enter'), 'tx-portal-enter-prev');
  assert.equal(getTransitionClass('stack', -1, 'exit'), 'tx-stack-exit-prev');
  assert.equal(getNextTransitionMode('cube'), 'portal');
  assert.equal(getNextTransitionMode('stack'), 'cube');
  assert.equal(getTransitionLabel('depth'), 'มิติลึก');
});

test('filterSlidesByQuery filters by chapter and Thai text', () => {
  const sample = [
    { id: 1, chapterId: 1, chapterTitle: 'รากเหง้า', title: 'หน้าปก ธนินท์', subtitle: '4 ยุคชีวิต' },
    { id: 12, chapterId: 3, chapterTitle: 'โครงสร้างความคิด', title: 'ปรัชญา 3 ประโยชน์', subtitle: 'ประเทศ ประชาชน บริษัท' },
    { id: 23, chapterId: 5, chapterTitle: 'ตัวเลขการเงิน', title: 'CP ALL 2024', subtitle: '15,245 สาขา' },
  ];
  assert.equal(filterSlidesByQuery(sample, '3 ประโยชน์', null).length, 1);
  assert.equal(filterSlidesByQuery(sample, '', 5)[0].id, 23);
  assert.equal(filterSlidesByQuery(sample, '99', null).length, 0);
});

test('financial helpers compute exact verified figures', () => {
  assert.equal(calcMarginPercent(25346, 987794), 2.57);
  assert.equal(calcMarginPercent(19600, 580747), 3.37);
  assert.equal(calcMarginPercent(9900, 165900), 5.97);
  assert.equal(calcUnitCostIndex(2, 4), 50);
  assert.equal(calcCompoundValue(100, 10, 2), 121);
  assert.equal(calcCagrPercent(1, 2, 10), 7.18);
  assert.equal(calcHoursPerNewStore(700), 12.5);
});
