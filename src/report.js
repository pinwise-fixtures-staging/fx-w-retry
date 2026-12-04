const { format, formatDistance, isWithinInterval, eachDayOfInterval, isWeekend } = require('date-fns');

/** One line per invoice for the monthly report. */
const invoiceLine = (invoice, today) => {
  const due = format(invoice.due, 'dd MMM yyyy');
  const state = invoice.paid ? `paid ${format(invoice.paid, 'dd MMM')}` : `open for ${formatDistance(today, invoice.due)}`;
  return `#${invoice.number} due ${due}: ${state}`;
};

const workingDays = (period) => eachDayOfInterval({ start: period.start, end: period.end }).filter((d) => !isWeekend(d)).length;

const invoicesIn = (invoices, period) => invoices.filter((i) => isWithinInterval(i.due, { start: period.start, end: period.end }));

const reportTitle = (period) => `Report ${format(period.start, 'd MMM')} to ${format(period.end, 'd MMM yyyy')} (${workingDays(period)} working days)`;

module.exports = { invoiceLine, workingDays, invoicesIn, reportTitle };
