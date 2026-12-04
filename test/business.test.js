const { test } = require('node:test');
const assert = require('node:assert/strict');
const f = require('../src');

const d = (y, m, day, h = 0, min = 0) => new Date(y, m - 1, day, h, min);
const same = (actual, expected) => assert.equal(actual.getTime(), expected.getTime());

test('locale: french month, german day, french gap', () => {
  assert.equal(f.frenchMonth(d(2024, 8, 20)), 'août 2024');
  assert.equal(f.germanDay(d(2024, 3, 5)), 'Dienstag 5. März');
  assert.equal(f.frenchGap(d(2024, 1, 1), d(2024, 3, 15)), '2 mois');
});

test('shift: due date, next working day, renewal, month end', () => {
  same(f.dueDate(d(2024, 1, 20), 30), d(2024, 2, 19));
  same(f.nextWorkingDay(d(2024, 1, 19)), d(2024, 1, 22));
  same(f.renewalDate(d(2024, 1, 31), 1), d(2024, 2, 29));
  same(f.monthEnd(d(2024, 2, 10)), d(2024, 2, 29));
});

test('age: years, days late, overdue, planned, month length', () => {
  assert.equal(f.ageOn(d(1990, 6, 15), d(2024, 6, 14)), 33);
  assert.equal(f.daysLate(d(2024, 1, 10), d(2024, 1, 13)), 3);
  assert.equal(f.daysLate(d(2024, 1, 10), d(2024, 1, 9)), 0);
  assert.equal(f.isOverdue(d(2024, 1, 10), d(2024, 1, 11)), true);
  assert.equal(f.isPlanned(d(2999, 1, 1)), true);
  assert.equal(f.monthLength(d(2024, 2, 1)), 29);
});

test('report: invoice lines, working days, invoices in a period, title', () => {
  const january = { start: d(2024, 1, 1), end: d(2024, 1, 31) };
  assert.equal(f.invoiceLine({ number: 7, due: d(2024, 1, 10), paid: null }, d(2024, 1, 25)), '#7 due 10 Jan 2024: open for 15 days');
  assert.equal(f.invoiceLine({ number: 8, due: d(2024, 1, 10), paid: d(2024, 1, 9) }, d(2024, 1, 25)), '#8 due 10 Jan 2024: paid 09 Jan');
  assert.equal(f.workingDays(january), 23);
  assert.deepEqual(f.invoicesIn([{ number: 1, due: d(2024, 1, 5) }, { number: 2, due: d(2024, 2, 5) }], january).map((i) => i.number), [1]);
  assert.equal(f.reportTitle(january), 'Report 1 Jan to 31 Jan 2024 (23 working days)');
});
