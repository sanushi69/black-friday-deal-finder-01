// Rendering for DealSleuth: the deal grid, the deal detail view and the
// cross-store comparison. Every price, link and check time comes from deals.js.
import { DEALS, COMPARE, CATEGORIES, STORES, CHECKED_DAY } from './deals.js';
import { discountPct, savedAmount, verdictFor, money, applyFilters, statsFor, SORTS } from './filters.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function dealCard(d) {
  const v = verdictFor(d);
  const pct = discountPct(d);
  return '' +
    '<article class="card" data-id="' + esc(d.id) + '">' +
    '<div class="card-top"><span class="store">' + esc(d.store) + '</span>' +
    '<span class="verdict verdict-' + v.level + '">' + esc(v.label) + '</span></div>' +
    '<h3><a href="#/deal/' + esc(d.id) + '">' + esc(d.product) + '</a></h3>' +
    '<p class="cat">' + esc(d.category) + '</p>' +
    '<div class="prices"><span class="sale">' + money(d.sale) + '</span>' +
    '<span class="usual">' + money(d.usual) + '</span>' +
    '<span class="pct">−' + pct + '%</span></div>' +
    '<p class="saved">You save ' + money(savedAmount(d)) + ' · ' + esc(v.why) + '</p>' +
    '<p class="note">' + esc(d.note) + '</p>' +
    '<p class="checked">Checked ' + esc(d.checked) + ' · ' + esc(d.source) + '</p>' +
    '<a class="cta" href="' + esc(d.url) + '" target="_blank" rel="noopener">View at ' + esc(d.store) + ' →</a>' +
    '</article>';
}

export function renderGrid(list, gridEl, countEl) {
  gridEl.innerHTML = list.map(dealCard).join('') ||
    '<p class="empty">No deals match those filters. Loosen the discount or clear the search.</p>';
  countEl.textContent = list.length + (list.length === 1 ? ' deal' : ' deals');
}

export function renderStats(statsEl) {
  const s = statsFor(DEALS);
  statsEl.innerHTML =
    '<div class="stat"><b>' + s.count + '</b><span>verified deals</span></div>' +
    '<div class="stat"><b>' + s.avgPct + '%</b><span>average discount</span></div>' +
    '<div class="stat"><b>$' + s.totalSaved.toLocaleString('en-US') + '</b><span>total savings if you bought one of each</span></div>' +
    '<div class="stat"><b>−' + s.bestPct + '%</b><span>biggest single cut</span></div>';
}

export function renderChips(container, items, active, label) {
  container.innerHTML = items.map((it) =>
    '<button type="button" class="chip' + (it === active ? ' active' : '') + '" data-value="' + esc(it) + '">' + esc(it) + '</button>'
  ).join('');
  container.setAttribute('aria-label', label);
}

export function renderSort(selectEl) {
  selectEl.innerHTML = Object.entries(SORTS).map(([k, v]) =>
    '<option value="' + k + '">' + esc(v.label) + '</option>').join('');
}

export function renderCompare(el) {
  const rows = COMPARE.rows.map((r) =>
    '<tr><td>' + esc(r.store) + '</td><td>' + money(r.price) + '</td><td>' + money(r.usual) + '</td>' +
    '<td>−' + Math.round((1 - r.price / r.usual) * 100) + '%</td></tr>').join('');
  el.innerHTML =
    '<h2>Same product, four stores</h2>' +
    '<p>' + esc(COMPARE.product) + ' — checked ' + esc(CHECKED_DAY) + '. ' + esc(COMPARE.note) + '</p>' +
    '<table><thead><tr><th>Store</th><th>Sale price</th><th>Usual price</th><th>Off</th></tr></thead><tbody>' + rows + '</tbody></table>';
}

export function renderDetail(d, el) {
  const v = verdictFor(d);
  const pct = discountPct(d);
  const others = DEALS.filter((x) => x.category === d.category && x.id !== d.id).slice(0, 3);
  el.innerHTML =
    '<p class="back"><a href="#/">← All deals</a></p>' +
    '<article class="detail">' +
    '<div class="card-top"><span class="store">' + esc(d.store) + '</span>' +
    '<span class="verdict verdict-' + v.level + '">' + esc(v.label) + '</span></div>' +
    '<h2>' + esc(d.product) + '</h2>' +
    '<p class="cat">' + esc(d.category) + ' · ' + esc(d.store) + '</p>' +
    '<div class="prices big"><span class="sale">' + money(d.sale) + '</span>' +
    '<span class="usual">' + money(d.usual) + '</span>' +
    '<span class="pct">−' + pct + '%</span></div>' +
    '<p class="saved">You save ' + money(savedAmount(d)) + ' (' + pct + '% off the usual price).</p>' +
    '<h3>Why this verdict</h3><p>' + esc(v.why) + '. ' + esc(d.note) + '</p>' +
    '<h3>How we checked it</h3>' +
    '<p>Price read ' + esc(d.checked) + ' on ' + esc(d.source) + '. ' +
    (d.linkKind === 'product' ? 'The button below opens the exact product page at the store.' : 'The button below opens the store’s own search for this exact product.') +
    ' Prices can change — the store’s page is the final word.</p>' +
    '<a class="cta big" href="' + esc(d.url) + '" target="_blank" rel="noopener">View at ' + esc(d.store) + ' →</a>' +
    '</article>' +
    (others.length ? '<h3>More ' + esc(d.category) + ' deals</h3><div class="grid small">' + others.map(dealCard).join('') + '</div>' : '');
}
