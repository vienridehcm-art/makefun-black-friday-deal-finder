// HTML for every page, built from the deal data. Every value is escaped
// before it goes into the page. Deal cards show everything a shopper needs
// at a glance: product, store, sale price, usual price, discount, dollars
// saved, the verdict badge, when it was checked and where, and the link
// out to the store.

import { usd, percentOff, saved, shortDate, VERDICTS, escape } from './format.js';
import { CATEGORIES, STORES, CHECKED_LABEL } from './data.js';

const verdictBadge = (d) => {
  const v = VERDICTS[d.verdict];
  return `<span class="verdict ${v.cls}" title="${escape(v.blurb)}">${escape(v.label)}</span>`;
};

export function dealCard(d) {
  return `<article class="card">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="prices"><span class="sale">${usd(d.price)}</span> <s class="was">${usd(d.was)}</s> <span class="off">−${percentOff(d)}%</span></p>
  <p class="save">You save ${usd(saved(d))}</p>
  <p class="verdict-row">${verdictBadge(d)}</p>
  <p class="checked">Checked ${escape(CHECKED_LABEL)} · ${escape(d.source)}</p>
  <a class="shop" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a>
</article>`;
}

export function dealRows(deals) {
  if (deals.length === 0) return '<li class="empty">No deal matches those filters. Try clearing the search or lowering the discount.</li>';
  return deals.map((d) => `<li>${dealCard(d)}</li>`).join('');
}

function options(values, current, allLabel) {
  const all = `<option value="All"${current === 'All' ? ' selected' : ''}>${escape(allLabel)}</option>`;
  return all + values.map((v) => `<option value="${escape(v)}"${v === current ? ' selected' : ''}>${escape(v)}</option>`).join('');
}

export function list(deals, state, total) {
  const cats = options(CATEGORIES, state.category, 'All categories');
  const stores = options(STORES, state.store, 'All stores');
  return `<section class="hero">
  <h2>Real Black Friday deals, checked today</h2>
  <p>${total.deals} deals at ${total.stores} stores · biggest cut ${total.best}% off · every price read on ${escape(CHECKED_LABEL)} from a source that names the store. Prices can change — confirm at checkout.</p>
</section>
<form class="controls" id="controls" onsubmit="return false">
  <label>Search <input id="q" type="search" placeholder="Try “AirPods”, “TV”, “Dyson”…" value="${escape(state.query)}"></label>
  <label>Category <select id="category">${cats}</select></label>
  <label>Store <select id="store">${stores}</select></label>
  <label>Discount <select id="minoff">
    <option value="0"${state.minOff === 0 ? ' selected' : ''}>Any discount</option>
    <option value="25"${state.minOff === 25 ? ' selected' : ''}>25% off or more</option>
    <option value="40"${state.minOff === 40 ? ' selected' : ''}>40% off or more</option>
    <option value="50"${state.minOff === 50 ? ' selected' : ''}>50% off or more</option>
  </select></label>
  <label>Sort <select id="sort">
    <option value="discount"${state.sort === 'discount' ? ' selected' : ''}>Biggest discount first</option>
    <option value="saving"${state.sort === 'saving' ? ' selected' : ''}>Biggest saving ($) first</option>
    <option value="priceAsc"${state.sort === 'priceAsc' ? ' selected' : ''}>Lowest price first</option>
    <option value="priceDesc"${state.sort === 'priceDesc' ? ' selected' : ''}>Highest price first</option>
  </select></label>
</form>
<p class="result-count" id="result-count" aria-live="polite"></p>
<ul class="deals" id="deal-list">${dealRows(deals)}</ul>
<section class="how">
  <h2>How a deal gets on this page</h2>
  <ol>
    <li>We read the price at the store, or in a deals roundup that names the store, on 28 Nov 2026.</li>
    <li>We show the store's own usual price next to the sale price, and the discount is computed from those two numbers — never from a made-up “was” price.</li>
    <li>Each deal carries a verdict: <b>Record low</b> (sources call it the lowest yet), <b>Strong deal</b> (40%+ off), <b>Good deal</b> (20–39% off) or <b>Small cut</b> (under 20%, listed only when the cut is rare, like the Switch 2).</li>
    <li>Store links open the store's search for the exact product, so you land on the real listing.</li>
  </ol>
</section>`;
}

export function deal(d) {
  const v = VERDICTS[d.verdict];
  const also = (d.alsoAt || [])
    .map((a) => `<li>${escape(a.store)}: <b>${usd(a.price)}</b>${a.price > d.price ? ` (${usd(a.price - d.price)} more)` : a.price < d.price ? ` (${usd(d.price - a.price)} less)` : ' (same price)'}</li>`)
    .join('');
  return `<p class="back"><a href="#/">← All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h2>${escape(d.title)}</h2>
  <p class="prices big"><span class="sale">${usd(d.price)}</span> <s class="was">${usd(d.was)}</s> <span class="off">−${percentOff(d)}%</span></p>
  <p class="save big">You save ${usd(saved(d))} off the store's usual price of ${usd(d.was)}.</p>
  <p class="verdict-row">${verdictBadge(d)} <span class="evidence">${escape(d.evidence)}</span></p>
  ${also ? `<h3>Same product elsewhere</h3><ul class="also">${also}</ul>` : ''}
  <h3>Where this price was read</h3>
  <p>Checked ${shortDate(d.checked)} · Source: ${escape(d.source)}. Prices move during Black Friday — the store's page is the final word.</p>
  <a class="shop big" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a>
</article>`;
}

export function missing() {
  return '<p class="back"><a href="#/">← All deals</a></p><p>No such deal on this page.</p>';
}
