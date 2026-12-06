/**
 * Оставляет в массиве только те значения, которых нет в чёрном списке.
 *
 * @param {string[]} items
 * @param {string[]} blackList
 * @returns {string[]}
 */
export default function filter(items, blackList) {
  return items.filter((item) => !blackList.includes(item));
}
