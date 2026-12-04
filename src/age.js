const { differenceInYears, differenceInCalendarDays, isBefore, isFuture, getDaysInMonth } = require('date-fns');

const ageOn = (birth, on) => differenceInYears(on, birth);

const daysLate = (due, paid) => Math.max(0, differenceInCalendarDays(paid, due));

const isOverdue = (due, today) => isBefore(due, today);

const isPlanned = (date) => isFuture(date);

const monthLength = (date) => getDaysInMonth(date);

module.exports = { ageOn, daysLate, isOverdue, isPlanned, monthLength };
