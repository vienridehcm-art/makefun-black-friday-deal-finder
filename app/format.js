// Small formatting helpers: money, discounts and check times.
// Every number shown on the site comes from these, so a discount on screen
// always matches the two prices it was computed from.

export const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);

export const saved = (d) => d.was - d.price;

export const shortDate = (iso) =>
  new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }) + ' UTC';

export const VERDICTS = {
  'record-low': { label: 'Record low', cls: 'v-record', blurb: 'Lowest price the sources have seen' },
  strong: { label: 'Strong deal', cls: 'v-strong', blurb: '40% or more off the usual price' },
  good: { label: 'Good deal', cls: 'v-good', blurb: 'A real cut, 20–39% off' },
  'small-cut': { label: 'Small cut', cls: 'v-small', blurb: 'Under 20% off — listed only when the cut is rare' },
};

export const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
