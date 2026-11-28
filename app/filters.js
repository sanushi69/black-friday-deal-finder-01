// Filtering, sorting and the "is it really a deal?" verdict for DealSleuth.
// Verdict bands are honest by design: a small cut is labelled a routine sale,
// never dressed up as a bargain.
export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savedAmount(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

export function verdictFor(deal) {
  const pct = discountPct(deal);
  if (pct >= 40) return { label: 'True deal', level: 'true', why: pct + '% off — a deep, genuine cut' };
  if (pct >= 20) return { label: 'Strong deal', level: 'strong', why: pct + '% off — well worth it' };
  if (pct >= 10) return { label: 'Fair price', level: 'fair', why: pct + '% off — a decent cut, not a steal' };
  return { label: 'Routine sale', level: 'routine', why: 'Only ' + pct + '% off — a small cut, consider waiting' };
}

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export const SORTS = {
  'biggest-pct': { label: 'Biggest % off', fn: (a, b) => discountPct(b) - discountPct(a) },
  'biggest-save': { label: 'Biggest $ saved', fn: (a, b) => savedAmount(b) - savedAmount(a) },
  'lowest-price': { label: 'Lowest price', fn: (a, b) => a.sale - b.sale },
  'highest-price': { label: 'Highest price', fn: (a, b) => b.sale - a.sale },
};

export function applyFilters(deals, state) {
  const q = state.query.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (state.minDiscount > 0 && discountPct(d) < state.minDiscount) return false;
    if (state.verdict !== 'All' && verdictFor(d).label !== state.verdict) return false;
    if (q && !(d.product + ' ' + d.store + ' ' + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  out = out.slice().sort(SORTS[state.sort].fn);
  return out;
}

export function statsFor(deals) {
  if (!deals.length) return { count: 0, avgPct: 0, totalSaved: 0, bestPct: 0 };
  const pcts = deals.map(discountPct);
  return {
    count: deals.length,
    avgPct: Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length),
    totalSaved: Math.round(deals.reduce((a, d) => a + savedAmount(d), 0)),
    bestPct: Math.max(...pcts),
  };
}
