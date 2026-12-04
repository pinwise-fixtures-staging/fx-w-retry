const format = require('date-fns/format');
const distanceInWords = require('date-fns/distance_in_words');
const fr = require('date-fns/locale/fr');
const de = require('date-fns/locale/de');

const frenchMonth = (date) => format(date, 'MMMM YYYY', { locale: fr });

const germanDay = (date) => format(date, 'dddd D. MMMM', { locale: de });

const frenchGap = (from, to) => distanceInWords(from, to, { locale: fr });

module.exports = { frenchMonth, germanDay, frenchGap };
