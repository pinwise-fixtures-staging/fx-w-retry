const format = require('date-fns/format');

const isoDay = (date) => format(date, 'YYYY-MM-DD');

const invoiceStamp = (date) => format(date, 'DD/MM/YYYY HH:mm');

const longDay = (date) => format(date, 'dddd, MMMM Do YYYY');

const quarterLabel = (date) => format(date, '[Q]Q YYYY');

const unixSeconds = (date) => format(date, 'X');

module.exports = { isoDay, invoiceStamp, longDay, quarterLabel, unixSeconds };
