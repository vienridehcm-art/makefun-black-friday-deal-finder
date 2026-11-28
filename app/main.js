// TrueDeal Friday: the list, with search and filters, and one page per deal,
// on hash routes. The deals live in data.js, so the site needs no network
// to show them; each deal links out to its store.
//
//   #/            the list, with search, category, store, discount and sort
//   #/deal/<id>   one deal, with its verdict and cross-store prices
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals, CHECKED_LABEL } from './data.js';
import { applyFilters, counts } from './filters.js';
import { deal, list, missing, dealRows } from './views.js';

const app = document.getElementById('app');
const total = counts(deals);

const state = { query: '', category: 'All', store: 'All', minOff: 0, sort: 'discount' };

function renderList() {
  const shown = applyFilters(deals, state);
  app.innerHTML = list(shown, state, total);
  const count = document.getElementById('result-count');
  count.textContent = `Showing ${shown.length} of ${deals.length} deals`;
  const listEl = document.getElementById('deal-list');
  const q = document.getElementById('q');
  const rerender = () => {
    const next = applyFilters(deals, state);
    listEl.innerHTML = dealRows(next);
    count.textContent = `Showing ${next.length} of ${deals.length} deals`;
  };
  q.addEventListener('input', () => {
    state.query = q.value;
    rerender();
  });
  document.getElementById('category').addEventListener('change', (e) => {
    state.category = e.target.value;
    rerender();
  });
  document.getElementById('store').addEventListener('change', (e) => {
    state.store = e.target.value;
    rerender();
  });
  document.getElementById('minoff').addEventListener('change', (e) => {
    state.minOff = Number(e.target.value);
    rerender();
  });
  document.getElementById('sort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    rerender();
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | TrueDeal Friday`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = 'TrueDeal Friday — Real Black Friday deals, checked today';
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
