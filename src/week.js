const { startOfWeek, getISOWeek, getISOYear, startOfISOYear } = require('date-fns');

const mondayOf = (date) => startOfWeek(date, { weekStartsOn: 1 });

const weekCode = (date) => `${getISOYear(date)}-W${String(getISOWeek(date)).padStart(2, '0')}`;

const firstDayOfWeekYear = (date) => startOfISOYear(date);

module.exports = { mondayOf, weekCode, firstDayOfWeekYear };
