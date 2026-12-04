const { isWithinRange, areRangesOverlapping, eachDay } = require('date-fns');

const inBillingPeriod = (date, period) => isWithinRange(date, period.start, period.end);

const bookingsClash = (a, b) => areRangesOverlapping(a.start, a.end, b.start, b.end);

const daysOf = (period) => eachDay(period.start, period.end);

module.exports = { inBillingPeriod, bookingsClash, daysOf };
