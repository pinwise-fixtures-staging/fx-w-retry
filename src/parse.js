const { parse, isValid } = require('date-fns');

/** Reads a day written as 2024-01-15 into a local date. */
const readDay = (text) => parse(text);

const isRealDay = (text) => isValid(parse(text));

module.exports = { readDay, isRealDay };
