const { max, min, closestTo, closestIndexTo } = require('date-fns');

const latestOf = (a, b, c) => max([a, b, c]);

const earliestOf = (a, b, c) => min([a, b, c]);

const nearestSlot = (wanted, slots) => closestTo(wanted, slots);

const nearestSlotIndex = (wanted, slots) => closestIndexTo(wanted, slots);

module.exports = { latestOf, earliestOf, nearestSlot, nearestSlotIndex };
