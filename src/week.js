const { startOfWeek, getISOWeek, getISOWeekYear, startOfISOWeekYear } = require('date-fns');

const mondayOf = (date) => startOfWeek(date, { weekStartsOn: 1 });

const weekCode = (date) => `${getISOWeekYear(date)}-W${String(getISOWeek(date)).padStart(2, '0')}`;

const firstDayOfWeekYear = (date) => startOfISOWeekYear(date);

module.exports = { mondayOf, weekCode, firstDayOfWeekYear };
