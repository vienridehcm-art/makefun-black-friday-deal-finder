// Search, filter and sort. One pure function takes the deals and the
// current controls and returns the deals to show, in order. The list view
// calls it on every keystroke and every control change.

import { percentOff, saved } from './format.js';

export function applyFilters(deals, { query = '', category = 'All', store = 'All', minOff = 0, sort = 'discount' } = {}) {
  const q = query.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (category !== 'All' && d.category !== category) return false;
    if (store !== 'All' && d.store !== store) return false;
    if (percentOff(d) < minOff) return false;
    if (q !== '' && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const by = {
    discount: (a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a),
    saving: (a, b) => saved(b) - saved(a) || percentOff(b) - percentOff(a),
    priceAsc: (a, b) => a.price - b.price || percentOff(b) - percentOff(a),
    priceDesc: (a, b) => b.price - a.price || percentOff(b) - percentOff(a),
  };
  return out.sort(by[sort] || by.discount);
}

export function counts(deals) {
  const stores = new Set(deals.map((d) => d.store)).size;
  const best = deals.reduce((m, d) => Math.max(m, percentOff(d)), 0);
  return { deals: deals.length, stores, best };
}
