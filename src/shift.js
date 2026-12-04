const addDays = require('date-fns/add_days');
const addMonths = require('date-fns/add_months');
const isWeekend = require('date-fns/is_weekend');
const lastDayOfMonth = require('date-fns/last_day_of_month');

const dueDate = (invoiceDate, days) => addDays(invoiceDate, days);

const nextWorkingDay = (date) => {
  const next = addDays(date, 1);
  return isWeekend(next) ? nextWorkingDay(next) : next;
};

const renewalDate = (start, months) => addMonths(start, months);

const monthEnd = (date) => lastDayOfMonth(date);

module.exports = { dueDate, nextWorkingDay, renewalDate, monthEnd };
