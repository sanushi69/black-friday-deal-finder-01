// Mission planning: turn the checked deals into a buy-plan for a budget.
//
// The plan has three phases, in buy order:
//   Phase 1 GRAB FIRST — TRUE DEAL verdicts, best discount first.
//   Phase 2 SOLID BUYS — STRONG verdicts, biggest saving first.
//   Phase 3 IF BUDGET LEFT — FAIR verdicts, plus anything the budget
//   could not fit. Nothing is hidden: over-budget items stay visible,
//   tagged with how far over budget they land.
//
// A deal is "in the mission" while the running total stays within the
// budget. The meter, the totals and the per-deal running spend all come
// from this one function, so the dashboard and the list can never
// disagree.

import { DEALS, discountPct, savedAmount } from "./deals.js";

export const PHASES = [
  { key: "grab", title: "Phase 1 — Grab first", note: "True deals. These go first, and the Best Buy ones end tonight." },
  { key: "solid", title: "Phase 2 — Solid buys", note: "Real cuts worth buying once the true deals are in the bag." },
  { key: "leftover", title: "Phase 3 — If budget is left", note: "Small cuts, or deals the budget could not fit. Buy only if you already wanted them." },
];

const VERDICT_PHASE = { "TRUE DEAL": "grab", STRONG: "solid", FAIR: "leftover" };

function phaseOrder(d) {
  return VERDICT_PHASE[d.verdict] || "leftover";
}

function sortWithinPhase(a, b) {
  const pa = phaseOrder(a), pb = phaseOrder(b);
  if (pa !== pb) return PHASES.findIndex((p) => p.key === pa) - PHASES.findIndex((p) => p.key === pb);
  if (pa === "grab") return discountPct(b) - discountPct(a);
  return savedAmount(b) - savedAmount(a);
}

export function buildPlan(budget) {
  const ordered = [...DEALS].sort(sortWithinPhase);
  let running = 0;
  const items = ordered.map((d) => {
    const fits = running + d.sale <= budget;
    const inMission = fits;
    if (inMission) running += d.sale;
    return { deal: d, phase: phaseOrder(d), inMission, runningAfter: running, overBy: fits ? 0 : Math.round((running + d.sale - budget) * 100) / 100 };
  });
  const chosen = items.filter((i) => i.inMission);
  const totalSpend = chosen.reduce((s, i) => s + i.deal.sale, 0);
  const totalSaved = chosen.reduce((s, i) => s + savedAmount(i.deal), 0);
  const totalUsual = chosen.reduce((s, i) => s + i.deal.usual, 0);
  return {
    budget,
    items,
    chosenCount: chosen.length,
    totalSpend: Math.round(totalSpend * 100) / 100,
    totalSaved: Math.round(totalSaved * 100) / 100,
    totalUsual: Math.round(totalUsual * 100) / 100,
    remaining: Math.round((budget - totalSpend) * 100) / 100,
    pctUsed: budget === Infinity ? 0 : Math.min(100, Math.round((totalSpend / budget) * 100)),
  };
}

export function filterDeals({ query, store, category, minDiscount }) {
  const q = (query || "").trim().toLowerCase();
  return DEALS.filter((d) => {
    if (q && !(d.product + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    if (store && store !== "All stores" && d.store !== store) return false;
    if (category && category !== "All categories" && d.category !== category) return false;
    if (minDiscount && discountPct(d) < minDiscount) return false;
    return true;
  });
}

export function sortDeals(list, sortKey) {
  const out = [...list];
  if (sortKey === "discount") out.sort((a, b) => discountPct(b) - discountPct(a));
  else if (sortKey === "saving") out.sort((a, b) => savedAmount(b) - savedAmount(a));
  else if (sortKey === "price-low") out.sort((a, b) => a.sale - b.sale);
  else if (sortKey === "price-high") out.sort((a, b) => b.sale - a.sale);
  else out.sort(sortWithinPhase);
  return out;
}
