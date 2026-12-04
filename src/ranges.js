const { isWithinInterval, areIntervalsOverlapping, eachDayOfInterval } = require('date-fns');

const inBillingPeriod = (date, period) => isWithinInterval(date, { start: period.start, end: period.end });

const bookingsClash = (a, b) => areIntervalsOverlapping({ start: a.start, end: a.end }, { start: b.start, end: b.end });

const daysOf = (period) => eachDayOfInterval({ start: period.start, end: period.end });

module.exports = { inBillingPeriod, bookingsClash, daysOf };
