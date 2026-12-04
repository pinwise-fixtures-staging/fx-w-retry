const { format } = require('date-fns');

const isoDay = (date) => format(date, 'yyyy-MM-dd');

const invoiceStamp = (date) => format(date, 'dd/MM/yyyy HH:mm');

const longDay = (date) => format(date, 'EEEE, MMMM do yyyy');

const quarterLabel = (date) => format(date, "'Q'Q yyyy");

const unixSeconds = (date) => format(date, 't');

module.exports = { isoDay, invoiceStamp, longDay, quarterLabel, unixSeconds };
