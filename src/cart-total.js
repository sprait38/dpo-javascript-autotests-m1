const MINUS_300 = 'ДАРИМ300';
const MINUS_15_PERCENT = 'СКИДКА15';

const BULK_DISCOUNT_QUANTITY = 10; // количество товаров для скидки 5%
const BULK_DISCOUNT_RATE = 0.05;

const OVER_LIMIT_AMOUNT = 50000; // порог, выше которого считается скидка 20%
const OVER_LIMIT_RATE = 0.2;

const PROMO_15_MIN_AMOUNT = 20000; // минимальная сумма для промокода на 15%
const PROMO_15_RATE = 0.15;

/**
 * Считает итоговую сумму корзины с учётом скидок и промокодов.
 *
 * Скидки применяются в таком порядке:
 *  1. промокод ДАРИМ300 — минус 300 из суммы;
 *  2. скидка 5%, если товаров 10 и больше;
 *  3. скидка 20% на сумму превышения порога в 50 000;
 *  4. промокод СКИДКА15 — минус 15%, если сумма после шагов выше стала 20 000 и больше.
 *
 * Итог не может быть меньше нуля.
 *
 * @param {number} subtotal сумма корзины до скидок
 * @param {number} count количество товаров
 * @param {string} [promoCode] промокод
 * @returns {number} итоговая сумма корзины
 */
export default function calculate(subtotal, count, promoCode) {
  let total = subtotal;

  if (promoCode === MINUS_300) {
    total -= 300;
  }

  if (count >= BULK_DISCOUNT_QUANTITY) {
    total -= total * BULK_DISCOUNT_RATE;
  }

  if (total > OVER_LIMIT_AMOUNT) {
    total -= (total - OVER_LIMIT_AMOUNT) * OVER_LIMIT_RATE;
  }

  if (promoCode === MINUS_15_PERCENT && total >= PROMO_15_MIN_AMOUNT) {
    total -= total * PROMO_15_RATE;
  }

  return Math.max(0, total);
}
