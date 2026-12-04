const { distanceInWords, distanceInWordsStrict } = require('date-fns');

const sinceText = (from, to) => distanceInWords(from, to);

const sinceTextWithSuffix = (from, to) => distanceInWords(from, to, { addSuffix: true });

const exactGap = (from, to) => distanceInWordsStrict(from, to);

module.exports = { sinceText, sinceTextWithSuffix, exactGap };
