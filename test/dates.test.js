const { test } = require('node:test');
const assert = require('node:assert/strict');
const f = require('../src');

const d = (y, m, day, h = 0, min = 0) => new Date(y, m - 1, day, h, min);
const same = (actual, expected) => assert.equal(actual.getTime(), expected.getTime());

test('format: day, invoice stamp, long day, quarter, unix seconds', () => {
  assert.equal(f.isoDay(d(2024, 1, 15)), '2024-01-15');
  assert.equal(f.invoiceStamp(d(2024, 3, 5, 9, 7)), '05/03/2024 09:07');
  assert.equal(f.longDay(d(2024, 2, 1)), 'Thursday, February 1st 2024');
  assert.equal(f.quarterLabel(d(2024, 8, 20)), 'Q3 2024');
  assert.equal(f.unixSeconds(new Date(Date.UTC(2024, 0, 1))), '1704067200');
});

test('parse: a written day becomes a local date', () => {
  same(f.readDay('2024-01-15'), d(2024, 1, 15));
  assert.equal(f.isRealDay('2024-02-28'), true);
  assert.equal(f.isRealDay('nope'), false);
});

test('ranges: billing period, clashes, days of a period', () => {
  const january = { start: d(2024, 1, 1), end: d(2024, 1, 31) };
  assert.equal(f.inBillingPeriod(d(2024, 1, 15), january), true);
  assert.equal(f.inBillingPeriod(d(2024, 2, 1), january), false);
  assert.equal(f.bookingsClash({ start: d(2024, 1, 1), end: d(2024, 1, 10) }, { start: d(2024, 1, 5), end: d(2024, 1, 12) }), true);
  assert.equal(f.bookingsClash({ start: d(2024, 1, 1), end: d(2024, 1, 4) }, { start: d(2024, 1, 5), end: d(2024, 1, 12) }), false);
  const days = f.daysOf({ start: d(2024, 2, 27), end: d(2024, 3, 1) });
  assert.equal(days.length, 4);
  same(days[2], d(2024, 2, 29));
  same(days[3], d(2024, 3, 1));
});

test('distance: words, suffix, strict', () => {
  assert.equal(f.sinceText(d(2024, 1, 1), d(2024, 3, 15)), '2 months');
  assert.equal(f.sinceTextWithSuffix(d(2024, 1, 1), d(2024, 1, 4)), 'in 3 days');
  assert.equal(f.exactGap(d(2024, 1, 1), d(2024, 1, 1, 5, 30)), '5 hours');
});

test('week: monday, week code, first day of the week year', () => {
  same(f.mondayOf(d(2024, 1, 18)), d(2024, 1, 15));
  assert.equal(f.weekCode(d(2024, 12, 30)), '2025-W01');
  assert.equal(f.weekCode(d(2021, 1, 3)), '2020-W53');
  same(f.firstDayOfWeekYear(d(2021, 1, 3)), d(2019, 12, 30));
});

test('pick: latest, earliest, nearest slot', () => {
  same(f.latestOf(d(2024, 1, 1), d(2024, 5, 1), d(2023, 5, 1)), d(2024, 5, 1));
  same(f.earliestOf(d(2024, 1, 1), d(2024, 5, 1), d(2023, 5, 1)), d(2023, 5, 1));
  const slots = [d(2024, 1, 1), d(2024, 1, 12), d(2024, 2, 1)];
  same(f.nearestSlot(d(2024, 1, 10), slots), d(2024, 1, 12));
  assert.equal(f.nearestSlotIndex(d(2024, 1, 10), slots), 1);
});
