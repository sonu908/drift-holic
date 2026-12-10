import { CURRENCY, LOCALE } from '@/constants/site';

export const displayDate = (timestamp) => new Date(timestamp).toLocaleDateString(LOCALE, {
  year: 'numeric',
  month: 'long',
  day: 'numeric'
});

const moneyFormat = new Intl.NumberFormat(LOCALE, {
  style: 'currency',
  currency: CURRENCY,
  maximumFractionDigits: 0
});

export const displayMoney = (n) => moneyFormat.format(Number(n) || 0);

// Returns the sum as a number (rounded to 2 decimals).
export const calculateTotal = (arr) => {
  if (!arr || arr.length === 0) return 0;

  const total = arr.reduce((acc, val) => acc + Number(val), 0);

  return Math.round(total * 100) / 100;
};

export const discountPercent = (price, originalPrice) => {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
};

// ---- Basket drawer (toggled through a class on <body>) ----
const BASKET_OPEN = 'is-basket-open';

export const openBasket = () => document.body.classList.add(BASKET_OPEN);
export const closeBasket = () => document.body.classList.remove(BASKET_OPEN);

// ---- Toast notifications ----
export const displayActionMessage = (msg, status = 'info') => {
  const statusClass = {
    success: 'toast-success',
    error: 'toast-error'
  }[status] || 'toast-info';

  const div = document.createElement('div');
  const span = document.createElement('span');

  div.className = `toast ${statusClass}`;
  div.setAttribute('role', 'status');
  span.className = 'toast-msg';
  span.textContent = msg;
  div.appendChild(span);

  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  document.body.appendChild(div);

  setTimeout(() => div.remove(), 3000);
};
