// DealCheck: every deal and a page for each, on hash routes. The deals are in data.js, so
// the site needs no network to show them; each deal links out to its store.
//
//   #/            the list, with search, category chips, store and discount filters, sort
//   #/deal/<id>   one deal, in full
//
// window.__shotReady is false while a page renders and true once it is on screen, so a
// screenshot script knows when to capture.

import { deals, categories, stores } from "./data.js";
import { card, deal, list, missing, percentOff, savings } from "./views.js";

const app = document.getElementById("app");

const state = { q: "", category: "", store: "", minDiscount: 0, sort: "discount" };

const counts = {
  total: deals.length,
  stores,
  categories: Object.fromEntries(categories.map((c) => [c, deals.filter((d) => d.category === c).length])),
  // Site summary, always over the full set — never the current filter.
  totalSave: deals.reduce((s, d) => s + savings(d), 0),
  newLows: deals.filter((d) => d.verdict === "new-low").length,
};

function applyFilters() {
  const q = state.q.trim().toLowerCase();
  const shown = deals.filter((d) => {
    if (q !== "" && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.category !== "" && d.category !== state.category) return false;
    if (state.store !== "" && d.store !== state.store) return false;
    if (percentOff(d) < state.minDiscount) return false;
    return true;
  });
  const by = {
    discount: (a, b) => percentOff(b) - percentOff(a) || savings(b) - savings(a),
    savings: (a, b) => savings(b) - savings(a) || percentOff(b) - percentOff(a),
    price: (a, b) => a.price - b.price || percentOff(b) - percentOff(a),
    az: (a, b) => a.title.localeCompare(b.title),
  }[state.sort];
  return shown.sort(by);
}

/** Refresh only the grid and the count line, keeping the search box and its focus. */
function refreshGrid() {
  const shown = applyFilters();
  const line = app.querySelector(".count-line");
  if (line) {
    line.innerHTML = `Showing <strong>${shown.length}</strong> of ${counts.total} deals${state.q ? ` for “${state.q}”` : ""}${state.category ? ` in ${state.category}` : ""}${state.store ? ` at ${state.store}` : ""}${state.minDiscount > 0 ? ` at ${state.minDiscount}% off or more` : ""}.`;
  }
  const grid = app.querySelector(".grid");
  const empty = app.querySelector(".empty");
  if (shown.length === 0) {
    if (grid) grid.outerHTML = '<p class="empty">No deal matches. Clear a filter or try another search.</p>';
  } else if (empty) {
    empty.outerHTML = `<div class="grid">${shown.map(card).join("")}</div>`;
  } else if (grid) {
    grid.innerHTML = shown.map(card).join("");
  }
}

function bindFilters() {
  const q = app.querySelector("#q");
  if (q) {
    q.addEventListener("input", () => {
      state.q = q.value;
      refreshGrid();
    });
  }
  for (const chip of app.querySelectorAll(".chip")) {
    chip.addEventListener("click", () => {
      state.category = chip.dataset.category;
      render();
    });
  }
  const store = app.querySelector("#store");
  if (store) store.addEventListener("change", () => { state.store = store.value; render(); });
  const disc = app.querySelector("#mindisc");
  if (disc) disc.addEventListener("change", () => { state.minDiscount = Number(disc.value); render(); });
  const sort = app.querySelector("#sort");
  if (sort) sort.addEventListener("change", () => { state.sort = sort.value; render(); });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | DealCheck`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = "DealCheck — Black Friday 2026, checked live";
    app.innerHTML = list(applyFilters(), state, counts);
    bindFilters();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
