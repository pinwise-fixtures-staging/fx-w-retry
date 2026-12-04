const { parseISO, isValid } = require('date-fns');

/** Reads a day written as 2024-01-15 into a local date. */
const readDay = (text) => parseISO(text);

const isRealDay = (text) => isValid(parseISO(text));

module.exports = { readDay, isRealDay };
