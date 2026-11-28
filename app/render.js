// Rendering: the mission dashboard, the phased buy-plan and deal cards.
// One function renders the whole plan from a buildPlan() result, so the
// meter, the totals and the cards always agree with each other.

import { CHECKED_AT, MISSIONS, discountPct, money, savedAmount } from "./deals.js";
import { PHASES, buildPlan, filterDeals, sortDeals } from "./plan.js";

const VERDICT_CLASS = { "TRUE DEAL": "v-true", STRONG: "v-strong", FAIR: "v-fair" };

export function verdictBadge(d) {
  return `<span class="badge ${VERDICT_CLASS[d.verdict]}">${d.verdict}</span>`;
}

export function timingBadge(d) {
  const cls = d.timing === "BUY NOW" ? "t-now" : "t-wait";
  const note = d.timing === "BUY NOW" ? "sale ends 28–29 Nov" : "runs to Cyber Mon 30 Nov";
  return `<span class="badge ${cls}" title="${note}">${d.timing} · ${note}</span>`;
}

export function dealCard(item, index) {
  const d = item.deal;
  const over = !item.inMission;
  return `<article class="deal ${over ? "over" : ""}" data-id="${d.id}">
    <div class="deal-top">
      <span class="deal-rank">#${index + 1}</span>
      ${verdictBadge(d)}
      ${timingBadge(d)}
    </div>
    <h3>${d.product}</h3>
    <p class="deal-meta">${d.store} · ${d.category}</p>
    <p class="deal-price"><span class="sale">${money(d.sale)}</span>
      <span class="usual">${money(d.usual)}</span>
      <span class="pct">−${discountPct(d)}%</span></p>
    <p class="deal-save">You save ${money(savedAmount(d))}${item.runningAfter == null ? "" : ` · running total ${money(item.runningAfter)}`}</p>
    <p class="deal-why">${d.why}</p>
    <p class="deal-source">Checked ${CHECKED_AT} · Source: ${d.source}</p>
    ${over ? `<p class="deal-over">Over budget by ${money(item.overBy)} — buy only if you raise the mission budget.</p>` : ""}
    <p class="deal-actions"><a class="store-link" href="${d.link}" target="_blank" rel="noopener">View at ${d.store} ↗</a>
    <button class="brief-btn" data-brief="${d.id}" aria-expanded="false">Mission briefing</button></p>
    <div class="brief" id="brief-${d.id}" hidden>
      <p><strong>Why it is a deal:</strong> ${d.why}</p>
      <p><strong>Evidence:</strong> ${d.source}; sale ${money(d.sale)} against a usual ${money(d.usual)} — a ${discountPct(d)}% cut, saving ${money(savedAmount(d))}.</p>
      <p><strong>Timing:</strong> ${d.timing === "BUY NOW" ? "buy now — this store's sale ends 28–29 Nov." : "no rush — Amazon's sale runs to Cyber Monday, 30 Nov, and the price may hold."}</p>
      <p><strong>Before you pay:</strong> confirm the price on the store page; prices move during the sale.</p>
    </div>
  </article>`;
}

export function renderDashboard(plan, el) {
  const mission = MISSIONS.find((m) => m.budget === plan.budget);
  const budgetLabel = plan.budget === Infinity ? "No limit" : money(plan.budget);
  el.innerHTML = `
    <p class="dash-mission">${mission ? mission.label : ""} — ${mission ? mission.blurb : ""}</p>
    <div class="meter" role="img" aria-label="Budget used ${plan.pctUsed} percent">
      <div class="meter-fill" style="width:${plan.pctUsed}%"></div>
    </div>
    <dl class="dash-stats">
      <div><dt>Budget</dt><dd>${budgetLabel}</dd></div>
      <div><dt>Plan costs</dt><dd>${money(plan.totalSpend)}</dd></div>
      <div><dt>You save</dt><dd class="save">${money(plan.totalSaved)}</dd></div>
      <div><dt>Deals in plan</dt><dd>${plan.chosenCount} of ${plan.items.length}</dd></div>
      <div><dt>Left over</dt><dd>${plan.budget === Infinity ? "—" : money(plan.remaining)}</dd></div>
    </dl>
    <p class="dash-note">Best Buy's sale ends tonight, 28 Nov at 23:59 CT — every Best Buy deal in this plan is marked BUY NOW. Amazon runs to Cyber Monday, 30 Nov. All prices checked ${CHECKED_AT}.</p>`;
}

export function renderPlan(plan, el) {
  let html = "";
  for (const phase of PHASES) {
    const items = plan.items.filter((i) => i.phase === phase.key);
    if (!items.length) continue;
    const inPlan = items.filter((i) => i.inMission).length;
    html += `<section class="phase"><h2>${phase.title} <span class="phase-count">${inPlan}/${items.length} in plan</span></h2><p class="phase-note">${phase.note}</p><div class="deals">`;
    items.forEach((item, k) => {
      const rank = plan.items.indexOf(item);
      html += dealCard(item, rank);
    });
    html += `</div></section>`;
  }
  el.innerHTML = html;
}

export function renderFiltered(list, el, emptyNote) {
  if (!list.length) {
    el.innerHTML = `<p class="empty">${emptyNote || "No deals match those filters. Loosen the search or the discount bar."}</p>`;
    return;
  }
  el.innerHTML = `<div class="deals">${list.map((d) => dealCard({ deal: d, inMission: true, runningAfter: null, overBy: 0 }, list.indexOf(d))).join("")}</div>`;
}

export function applyFilters(state) {
  const list = sortDeals(filterDeals(state), state.sort);
  return list;
}
