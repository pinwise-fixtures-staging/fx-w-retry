const { addDays, addMonths, isWeekend, lastDayOfMonth } = require('date-fns');

const dueDate = (invoiceDate, days) => addDays(invoiceDate, days);

const nextWorkingDay = (date) => {
  const next = addDays(date, 1);
  return isWeekend(next) ? nextWorkingDay(next) : next;
};

const renewalDate = (start, months) => addMonths(start, months);

const monthEnd = (date) => lastDayOfMonth(date);

module.exports = { dueDate, nextWorkingDay, renewalDate, monthEnd };
