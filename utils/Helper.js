/**
 * Helper
 * General-purpose utility functions shared across test specs / page objects.
 */

/**
 * Strip currency symbols and parse a price string like "$29.99" to a float.
 * @param {string} priceText
 * @returns {number}
 */
function parsePrice(priceText) {
  return parseFloat(priceText.replace(/[^0-9.]/g, ''));
}

/**
 * Check if an array is sorted in ascending order.
 * @param {number[]|string[]} arr
 */
function isSortedAscending(arr) {
  const copy = [...arr];
  const sorted = [...arr].sort((a, b) => (a > b ? 1 : a < b ? -1 : 0));
  return JSON.stringify(copy) === JSON.stringify(sorted);
}

/**
 * Generate a unique string, handy for dynamic test data (emails, names, etc).
 * @param {string} prefix
 */
function uniqueString(prefix = 'test') {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
}

/**
 * Simple sleep helper. Prefer Playwright's own waits, use only when there's
 * truly no event/locator to wait on.
 * @param {number} ms
 */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = { parsePrice, isSortedAscending, uniqueString, sleep };
