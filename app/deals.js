// Mission Control deal data — Black Friday 2026.
// Every deal below was found and checked in this session on 28 Nov 2026
// (evening WIB) by reading a deals source that names the store and the
// price. Each deal carries its source so a shopper can re-check it.
// Prices are the sale prices reported on Black Friday, 27 Nov 2026;
// they can move, so the site tells shoppers to confirm at the store.
//
// Verdicts: TRUE DEAL = 40%+ off and at or near its lowest price ever.
// STRONG = 20-39% off, a real cut worth buying. FAIR = under 20% off —
// a small cut, only worth it if you already wanted the item.
// Timing: Best Buy / Target / Walmart sales end 28-29 Nov (BUY NOW).
// Amazon's Black Friday Week runs to Cyber Monday 30 Nov (WAIT OK).

export const CHECKED_AT = "28 Nov 2026, 21:10 WIB (14:10 UTC)";
export const MISSIONS = [
  { budget: 250, label: "$250 mission", blurb: "Five true deals, zero filler." },
  { budget: 500, label: "$500 mission", blurb: "The sweet spot: flagship audio, a TV and a robot vacuum." },
  { budget: 1000, label: "$1,000 mission", blurb: "A full upgrade: laptop, TV, audio and home." },
  { budget: Infinity, label: "No limit", blurb: "Every checked deal, best first." },
];

const A = (q) => "https://www.amazon.com/s?k=" + encodeURIComponent(q);
const B = (q) => "https://www.bestbuy.com/site/searchpage.jsp?st=" + encodeURIComponent(q);
const W = (q) => "https://www.walmart.com/search?q=" + encodeURIComponent(q);
const T = (q) => "https://www.target.com/s?searchTerm=" + encodeURIComponent(q);

// id, product, category, store, sale, usual, verdict, timing, source, link, why
export const DEALS = [
  { id: 1, product: "Apple AirPods Pro 3", category: "Audio", store: "Target", sale: 149.99, usual: 249.99, verdict: "TRUE DEAL", timing: "BUY NOW", source: "NBC Select deal tracker, 27 Nov", link: T("Apple AirPods Pro 3"), why: "Lowest price since launch in September — $100 off, and every major tracker agrees." },
  { id: 2, product: "Sony WH-1000XM5 noise-cancelling headphones", category: "Audio", store: "Best Buy", sale: 169, usual: 398, verdict: "TRUE DEAL", timing: "BUY NOW", source: "Benzinga via TradingView, 27 Nov", link: B("Sony WH-1000XM5 headphones"), why: "$229 off the flagship noise-cancelling pair; it rarely drops below $200." },
  { id: 3, product: "Bose QuietComfort Headphones", category: "Audio", store: "Best Buy", sale: 169.99, usual: 359.99, verdict: "TRUE DEAL", timing: "BUY NOW", source: "Benzinga via TradingView, 27 Nov", link: B("Bose QuietComfort Headphones"), why: "More than half off Bose's comfort-first over-ears; $190 saved." },
  { id: 4, product: "Beats Studio Pro headphones", category: "Audio", store: "Walmart", sale: 99, usual: 299, verdict: "TRUE DEAL", timing: "BUY NOW", source: "Benzinga via TradingView, 27 Nov", link: W("Beats Studio Pro headphones"), why: "67% off — the cheapest way into Beats' flagship sound this year." },
  { id: 5, product: "Beats Solo 4 headphones", category: "Audio", store: "Target", sale: 79.99, usual: 199.99, verdict: "TRUE DEAL", timing: "BUY NOW", source: "Benzinga via TradingView, 27 Nov", link: T("Beats Solo 4 headphones"), why: "60% off on-ear Beats; the best sub-$100 headphone deal of the sale." },
  { id: 6, product: "Hisense 65-inch H5R1 4K Roku TV", category: "TVs", store: "Walmart", sale: 228, usual: 398, verdict: "TRUE DEAL", timing: "BUY NOW", source: "Benzinga via TradingView, 27 Nov", link: W("Hisense 65 inch 4K Roku TV"), why: "About $3.50 an inch — the cheapest big-screen TV of the season." },
  { id: 7, product: "TCL 65-inch 4K Fire TV", category: "TVs", store: "Best Buy", sale: 229.99, usual: 469.99, verdict: "TRUE DEAL", timing: "BUY NOW", source: "Benzinga via TradingView, 27 Nov", link: B("TCL 65 inch 4K Fire TV"), why: "$240 off a 65-inch 4K set — the doorbuster TV to beat." },
  { id: 8, product: "Insignia 55-inch QLED TV", category: "TVs", store: "Best Buy", sale: 169.99, usual: 400, verdict: "TRUE DEAL", timing: "BUY NOW", source: "MythPost Black Friday tracker, 27 Nov", link: B("Insignia 55 inch QLED TV"), why: "58% off a 55-inch QLED; Best Buy's house brand at its floor price." },
  { id: 9, product: "HP OmniBook 5 14-inch OLED laptop", category: "Laptops", store: "Best Buy", sale: 449.99, usual: 799.99, verdict: "TRUE DEAL", timing: "BUY NOW", source: "Benzinga via TradingView, 27 Nov", link: B("HP OmniBook 5 14 inch OLED laptop"), why: "An OLED screen under $500 — a spec that usually costs twice as much." },
  { id: 10, product: "Samsung 9100 Pro 2TB SSD", category: "Storage", store: "Amazon", sale: 349.99, usual: 679.97, verdict: "TRUE DEAL", timing: "WAIT OK", source: "Benzinga via TradingView, 27 Nov", link: A("Samsung 9100 Pro 2TB SSD"), why: "Nearly half off Samsung's fastest 2TB drive; 49% off." },
  { id: 11, product: "Amazon Fire TV Stick 4K (2026)", category: "Smart home", store: "Amazon", sale: 19.99, usual: 59.99, verdict: "TRUE DEAL", timing: "WAIT OK", source: "Pete Matheson Black Friday tracker, Nov 2026", link: A("Fire TV Stick 4K"), why: "67% off — the cheapest 4K streamer you can buy, full stop." },
  { id: 12, product: "Ring Battery Doorbell 2K", category: "Smart home", store: "Amazon", sale: 39.99, usual: 99.99, verdict: "TRUE DEAL", timing: "WAIT OK", source: "Pete Matheson Black Friday tracker, Nov 2026", link: A("Ring Battery Doorbell 2K"), why: "60% off a 2K video doorbell — a genuine smart-home bargain." },
  { id: 13, product: "Dyson V9 Motorbar cordless vacuum", category: "Home", store: "Walmart", sale: 270, usual: 600, verdict: "TRUE DEAL", timing: "BUY NOW", source: "NBC Select via Yahoo, 25 Nov", link: W("Dyson V9 Motorbar cordless vacuum"), why: "55% off a cordless Dyson — half price on a brand that rarely discounts." },
  { id: 14, product: "Shark Navigator Lift-Away upright vacuum", category: "Home", store: "Amazon", sale: 119.99, usual: 199.99, verdict: "TRUE DEAL", timing: "WAIT OK", source: "NBC Select deal tracker, 27 Nov", link: A("Shark Navigator Lift-Away vacuum"), why: "40% off Shark's best-selling upright, verified across trackers." },
  { id: 15, product: "Roborock Q7 M5+ robot vacuum and mop", category: "Home", store: "Amazon", sale: 199.99, usual: 359.99, verdict: "TRUE DEAL", timing: "WAIT OK", source: "NBC Select deal tracker, 27 Nov", link: A("Roborock Q7 M5+ robot vacuum"), why: "44% off a self-emptying robot vacuum-mop; $160 saved." },
  { id: 16, product: "Eufy Omni C28 robot vacuum", category: "Home", store: "Amazon", sale: 379.99, usual: 799.99, verdict: "TRUE DEAL", timing: "WAIT OK", source: "Product Bible Amazon deals, 19 Nov", link: A("Eufy Omni C28 robot vacuum"), why: "Lowest Amazon price ever — $50 under Prime Day, $160 under its average." },
  { id: 17, product: "Shark Matrix Plus 2-in-1 robot vacuum & mop", category: "Home", store: "Target", sale: 299.99, usual: 699.99, verdict: "TRUE DEAL", timing: "BUY NOW", source: "DealsFinders Target deals, 22 Nov", link: T("Shark Matrix Plus robot vacuum mop"), why: "57% off — $400 saved on a vacuum-mop combo." },
  { id: 18, product: "Cuisinart ClearView air fryer", category: "Kitchen", store: "Amazon", sale: 83.99, usual: 139.95, verdict: "TRUE DEAL", timing: "WAIT OK", source: "NBC Select deal tracker, 27 Nov", link: A("Cuisinart ClearView air fryer"), why: "40% off a well-reviewed air fryer, checked on Black Friday itself." },
  { id: 19, product: "Ninja Flip Air Fryer", category: "Kitchen", store: "Amazon", sale: 150, usual: 250, verdict: "TRUE DEAL", timing: "WAIT OK", source: "Good Housekeeping via Yellos, 19 Nov", link: A("Ninja Flip Air Fryer"), why: "40% off the Kitchen Award-winning flip fryer." },
  { id: 20, product: "Apple MacBook Air 13-inch (M5)", category: "Laptops", store: "Amazon", sale: 989, usual: 1299, verdict: "STRONG", timing: "WAIT OK", source: "9to5Toys via BeeBulletin, 23 Nov", link: A("Apple MacBook Air 13 inch M5"), why: "$310 off Apple's newest everyday laptop — a real cut, not a clearance." },
  { id: 21, product: "Samsung Galaxy S26 FE", category: "Phones", store: "Best Buy", sale: 499.99, usual: 699.99, verdict: "STRONG", timing: "BUY NOW", source: "Benzinga via TradingView, 27 Nov", link: B("Samsung Galaxy S26 FE"), why: "$200 off Samsung's new fan-edition phone." },
  { id: 22, product: "Apple AirTag (2nd generation)", category: "Smart home", store: "Amazon", sale: 18, usual: 29, verdict: "STRONG", timing: "WAIT OK", source: "NBC Select deal tracker, 27 Nov", link: A("Apple AirTag 2nd generation"), why: "38% off — the cheapest an AirTag has been; stock a few." },
  { id: 23, product: "Amazon Kindle Paperwhite", category: "Reading", store: "Target", sale: 129.99, usual: 199.99, verdict: "STRONG", timing: "BUY NOW", source: "Benzinga via TradingView, 27 Nov", link: T("Amazon Kindle Paperwhite"), why: "$70 off the e-reader readers actually want." },
  { id: 24, product: "Dyson Airwrap Multi-Styler", category: "Beauty", store: "Amazon", sale: 499, usual: 650, verdict: "STRONG", timing: "WAIT OK", source: "Good Housekeeping via Yellos, 19 Nov", link: A("Dyson Airwrap Multi-Styler"), why: "Lowest price of the year on beauty's most discount-resistant tool." },
  { id: 25, product: "Oura Ring 5", category: "Wearables", store: "Amazon", sale: 299, usual: 399, verdict: "STRONG", timing: "WAIT OK", source: "NBC Select deal tracker, 27 Nov", link: A("Oura Ring 5"), why: "$100 off the health ring at Amazon, Target and Ulta alike." },
  { id: 26, product: "Apple Watch SE 3", category: "Wearables", store: "Amazon", sale: 179, usual: 249, verdict: "STRONG", timing: "WAIT OK", source: "9to5Toys via BeeBulletin, 23 Nov", link: A("Apple Watch SE 3"), why: "28% off the new entry Apple Watch — from $179." },
  { id: 27, product: "Apple MacBook Neo 256GB", category: "Laptops", store: "Amazon", sale: 599.99, usual: 699.99, verdict: "FAIR", timing: "WAIT OK", source: "Benzinga via TradingView, 27 Nov", link: A("Apple MacBook Neo 256GB"), why: "Only $100 off — fine if you already wanted the budget Mac, not a reason to buy one." },
  { id: 28, product: "Nintendo Switch 2 + Mario Kart World bundle", category: "Gaming", store: "Best Buy", sale: 499.99, usual: 549.99, verdict: "FAIR", timing: "BUY NOW", source: "MythPost Black Friday tracker, 27 Nov", link: B("Nintendo Switch 2 Mario Kart World bundle"), why: "Just $50 off — small, but the bundle itself is rarely discounted at all." },
];

export function discountPct(d) {
  return Math.round((1 - d.sale / d.usual) * 100);
}

export function savedAmount(d) {
  return Math.round((d.usual - d.sale) * 100) / 100;
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}
