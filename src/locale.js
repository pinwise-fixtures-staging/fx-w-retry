const { format, formatDistance } = require('date-fns');
const { fr, de } = require('date-fns/locale');

const frenchMonth = (date) => format(date, 'MMMM yyyy', { locale: fr });

const germanDay = (date) => format(date, 'EEEE d. MMMM', { locale: de });

const frenchGap = (from, to) => formatDistance(to, from, { locale: fr });

module.exports = { frenchMonth, germanDay, frenchGap };
