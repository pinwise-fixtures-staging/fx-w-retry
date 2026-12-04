const { formatDistance, formatDistanceStrict } = require('date-fns');

const sinceText = (from, to) => formatDistance(to, from);

const sinceTextWithSuffix = (from, to) => formatDistance(to, from, { addSuffix: true });

const exactGap = (from, to) => formatDistanceStrict(to, from, { roundingMethod: 'floor' });

module.exports = { sinceText, sinceTextWithSuffix, exactGap };
