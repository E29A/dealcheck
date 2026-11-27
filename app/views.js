// HTML for each page, built from the deal data. Every value is escaped before it goes
// into the page. One file, one job: turning deals into markup.

import { iconFor } from "./icons.js";

export const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const usd = (n) =>
  `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
export const savings = (d) => d.was - d.price;
export const day = (iso) =>
  new Date(iso).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }) + " UTC";

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const VERDICT_LABEL = { "new-low": "NEW LOW", strong: "STRONG DEAL", routine: "ROUTINE SALE" };

export function verdictBadge(d) {
  return `<span class="verdict verdict-${d.verdict}" title="${escape(d.evidence)}">${VERDICT_LABEL[d.verdict]}</span>`;
}

/** One deal card: icon, title, store, prices, verdict, check line, store link. */
export function card(d) {
  return `<article class="card">
  <div class="card-top">
    <span class="cat-icon cat-${slug(d.category)}">${iconFor(d.category)}</span>
    <span class="cat-name">${escape(d.category)}</span>
    <span class="pct">−${percentOff(d)}%</span>
  </div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  ${d.note ? `<p class="note">${escape(d.note)}</p>` : ""}
  <p class="store">at <strong>${escape(d.store)}</strong></p>
  <p class="prices"><span class="now">${usd(d.price)}</span> <s>${usd(d.was)}</s> <span class="save">save ${usd(savings(d))}</span></p>
  <p class="verdict-line">${verdictBadge(d)} <span class="evidence">${escape(d.evidence)}</span></p>
  <p class="checked">Checked ${day(d.checked)} · ${escape(d.source)}</p>
  <p class="actions"><a class="store-link" href="${escape(d.url)}" rel="noopener" target="_blank">View at ${escape(d.store)} ↗</a> <a class="details" href="#/deal/${encodeURIComponent(d.id)}">Details</a></p>
</article>`;
}

/** The filter bar: search, category chips, store select, discount filter, sort. */
export function filtersBar(state, counts) {
  const cats = Object.keys(counts.categories).sort();
  const chip = (c) =>
    `<button type="button" class="chip${state.category === c ? " active" : ""}" data-category="${escape(c)}">${escape(c)} <span>${counts.categories[c]}</span></button>`;
  const storeOpts = ["", ...counts.stores]
    .map((s) => `<option value="${escape(s)}"${state.store === s ? " selected" : ""}>${s === "" ? "All stores" : escape(s)}</option>`)
    .join("");
  const discOpts = [
    ["0", "Any discount"],
    ["40", "40% off or more"],
    ["50", "50% off or more"],
    ["60", "60% off or more"],
  ]
    .map(([v, l]) => `<option value="${v}"${String(state.minDiscount) === v ? " selected" : ""}>${l}</option>`)
    .join("");
  const sortOpts = [
    ["discount", "Biggest discount first"],
    ["savings", "Biggest saving first"],
    ["price", "Lowest price first"],
    ["az", "Name A–Z"],
  ]
    .map(([v, l]) => `<option value="${v}"${state.sort === v ? " selected" : ""}>${l}</option>`)
    .join("");
  return `<section class="filters" aria-label="Search and filters">
  <p class="search-row"><label class="sr-only" for="q">Search deals</label><input id="q" type="search" value="${escape(state.q)}" placeholder="Try “LEGO”, “TV”, “headphones”…"></p>
  <p class="chips" role="group" aria-label="Category"><button type="button" class="chip${state.category === "" ? " active" : ""}" data-category="">All <span>${counts.total}</span></button>${cats.map(chip).join("")}</p>
  <p class="selects">
    <label>Store <select id="store">${storeOpts}</select></label>
    <label>Discount <select id="mindisc">${discOpts}</select></label>
    <label>Sort <select id="sort">${sortOpts}</select></label>
  </p>
</section>`;
}

/** The list page: hero, summary, filters, the deal grid. */
export function list(deals, state, counts) {
  const shown = deals.length;
  return `<section class="hero">
  <h1>Black Friday 2026, checked live</h1>
  <p class="lede">Every deal below was found and price-checked by this site's maker on
  <strong>Nov 27, 2026</strong> — sale price, usual price, store link and the source that
  showed the price. No copied listings, no guessed discounts.</p>
  <div class="stats" role="group" aria-label="Summary"><div><strong>${counts.total}</strong><span>deals</span></div><div><strong>${counts.stores.length}</strong><span>stores</span></div><div><strong>${usd(counts.totalSave)}</strong><span>total savings</span></div><div><strong>${counts.newLows}</strong><span>new low</span></div></div>
</section>
${filtersBar(state, counts)}
<p class="count-line" role="status">Showing <strong>${shown}</strong> of ${counts.total} deals${state.q ? ` for “${escape(state.q)}”` : ""}${state.category ? ` in ${escape(state.category)}` : ""}${state.store ? ` at ${escape(state.store)}` : ""}${state.minDiscount > 0 ? ` at ${state.minDiscount}% off or more` : ""}.</p>
${shown === 0 ? '<p class="empty">No deal matches. Clear a filter or try another search.</p>' : `<div class="grid">${deals.map(card).join("")}</div>`}
<section class="how">
  <h2>How to read a verdict</h2>
  <ul>
    <li><span class="verdict verdict-new-low">NEW LOW</span> — a source says this is the lowest price ever. Only one deal earns it.</li>
    <li><span class="verdict verdict-strong">STRONG DEAL</span> — a deep cut or a big dollar saving, backed by the named source.</li>
    <li><span class="verdict verdict-routine">ROUTINE SALE</span> — a real sale, but a modest cut. We say so instead of dressing it up.</li>
  </ul>
  <p>Prices were checked Nov 27, 2026 at 1:00 PM UTC from the source named on each deal. The price at checkout is final, and deals can sell out.</p>
</section>`;
}

/** One deal, in full: prices, verdict and its evidence, cross-store comparison, source. */
export function deal(d) {
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="detail-top">
    <span class="cat-icon big cat-${slug(d.category)}">${iconFor(d.category)}</span>
    <div>
      <p class="cat-name">${escape(d.category)} · at <strong>${escape(d.store)}</strong></p>
      <h1>${escape(d.title)}</h1>
      ${d.note ? `<p class="note">${escape(d.note)}</p>` : ""}
    </div>
    <span class="pct big">−${percentOff(d)}%</span>
  </div>
  <dl class="facts">
    <div><dt>Sale price</dt><dd class="now big">${usd(d.price)}</dd></div>
    <div><dt>Usual price</dt><dd><s>${usd(d.was)}</s></dd></div>
    <div><dt>You save</dt><dd>${usd(savings(d))} (${percentOff(d)}% off)</dd></div>
    <div><dt>Verdict</dt><dd>${verdictBadge(d)}<br><span class="evidence">${escape(d.evidence)}</span></dd></div>
    <div><dt>Checked</dt><dd>${day(d.checked)}</dd></div>
    <div><dt>Price read in</dt><dd>${escape(d.source)}</dd></div>
  </dl>
  ${
    d.alsoAt
      ? `<section class="compare"><h2>Same product, another store</h2>
  <p><strong>${escape(d.alsoAt.store)}: ${usd(d.alsoAt.price)}</strong> — ${escape(d.alsoAt.note)}.
  This deal (${usd(d.price)} at ${escape(d.store)}) is ${d.alsoAt.price > d.price ? `${usd(d.alsoAt.price - d.price)} cheaper` : d.alsoAt.price < d.price ? `${usd(d.price - d.alsoAt.price)} dearer` : "the same price"}.</p></section>`
      : ""
  }
  <p class="actions"><a class="store-link big" href="${escape(d.url)}" rel="noopener" target="_blank">View at ${escape(d.store)} ↗</a></p>
  <p class="fine">The price at checkout is final. This page checked the price at the time above; the store may change it or sell out.</p>
</article>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
