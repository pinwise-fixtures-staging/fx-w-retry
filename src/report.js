const { format, distanceInWords, isWithinRange, eachDay, isWeekend } = require('date-fns');

/** One line per invoice for the monthly report. */
const invoiceLine = (invoice, today) => {
  const due = format(invoice.due, 'DD MMM YYYY');
  const state = invoice.paid ? `paid ${format(invoice.paid, 'DD MMM')}` : `open for ${distanceInWords(invoice.due, today)}`;
  return `#${invoice.number} due ${due}: ${state}`;
};

const workingDays = (period) => eachDay(period.start, period.end).filter((d) => !isWeekend(d)).length;

const invoicesIn = (invoices, period) => invoices.filter((i) => isWithinRange(i.due, period.start, period.end));

const reportTitle = (period) => `Report ${format(period.start, 'D MMM')} to ${format(period.end, 'D MMM YYYY')} (${workingDays(period)} working days)`;

module.exports = { invoiceLine, workingDays, invoicesIn, reportTitle };
