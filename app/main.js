// DealSleuth bootstrap: wires search, filters, sort and hash routing together.
// State lives in one object; every change re-renders the grid from deals.js.
import { DEALS, CATEGORIES, STORES } from './deals.js';
import { applyFilters } from './filters.js';
import { renderGrid, renderStats, renderChips, renderSort, renderCompare, renderDetail } from './render.js';

const state = {
  query: '', category: 'All', store: 'All',
  minDiscount: 0, verdict: 'All', sort: 'biggest-pct',
};

const grid = document.getElementById('grid');
const count = document.getElementById('count');
const stats = document.getElementById('stats');
const compare = document.getElementById('compare');
const listView = document.getElementById('list-view');
const detailView = document.getElementById('detail-view');
const search = document.getElementById('search');
const sort = document.getElementById('sort');
const minDiscount = document.getElementById('min-discount');
const discountLabel = document.getElementById('discount-label');

function refresh() {
  renderGrid(applyFilters(DEALS, state), grid, count);
  document.querySelector('.count-row h2').textContent =
    state.category === 'All' ? 'All deals' : state.category + ' deals';
  discountLabel.textContent = state.minDiscount === 0 ? 'Any discount' : 'At least ' + state.minDiscount + '% off';
}

function route() {
  const hash = location.hash;
  const dealMatch = hash.match(/^#\/deal\/([\w-]+)$/);
  const catMatch = hash.match(/^#\/category\/(.+)$/);
  if (dealMatch) {
    const deal = DEALS.find((d) => d.id === dealMatch[1]);
    if (deal) {
      listView.hidden = true;
      detailView.hidden = false;
      renderDetail(deal, detailView);
      window.scrollTo(0, 0);
      document.title = deal.product + ' — DealSleuth';
      return;
    }
  }
  if (catMatch) {
    // Shareable filtered view, e.g. #/category/TVs — the same filter the
    // category chips apply, so a link shows the filtered grid directly.
    const name = decodeURIComponent(catMatch[1]);
    if (CATEGORIES.includes(name)) state.category = name;
  }
  detailView.hidden = true;
  listView.hidden = false;
  document.title = 'DealSleuth — Black Friday Deal Finder';
  renderChips(document.getElementById('cats'), CATEGORIES, state.category, 'Filter by category');
  renderChips(document.getElementById('stores'), STORES, state.store, 'Filter by store');
  refresh();
}

renderStats(stats);
renderCompare(compare);
renderSort(sort);
renderChips(document.getElementById('cats'), CATEGORIES, state.category, 'Filter by category');
renderChips(document.getElementById('stores'), STORES, state.store, 'Filter by store');

document.getElementById('cats').addEventListener('click', (e) => {
  const b = e.target.closest('.chip');
  if (!b) return;
  state.category = b.dataset.value;
  history.replaceState(null, '', '#/category/' + encodeURIComponent(state.category));
  renderChips(document.getElementById('cats'), CATEGORIES, state.category, 'Filter by category');
  refresh();
});
document.getElementById('stores').addEventListener('click', (e) => {
  const b = e.target.closest('.chip');
  if (!b) return;
  state.store = b.dataset.value;
  renderChips(document.getElementById('stores'), STORES, state.store, 'Filter by store');
  refresh();
});

search.addEventListener('input', () => { state.query = search.value; refresh(); });
sort.addEventListener('change', () => { state.sort = sort.value; refresh(); });
minDiscount.addEventListener('input', () => { state.minDiscount = Number(minDiscount.value); refresh(); });
document.getElementById('verdict-all').addEventListener('click', () => { state.verdict = 'All'; refresh(); });
document.getElementById('verdict-true').addEventListener('click', () => { state.verdict = 'True deal'; refresh(); });

window.addEventListener('hashchange', route);
route();
