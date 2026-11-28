// Mission Control entry point: wires the budget picker, the search and
// filter controls, and the briefing toggles to the plan and render code.

import { DEALS, MISSIONS } from "./deals.js";
import { buildPlan } from "./plan.js";
import { applyFilters, renderDashboard, renderFiltered, renderPlan } from "./render.js";

const $ = (id) => document.getElementById(id);

const state = {
  budget: 500,
  mode: "plan", // "plan" (mission view) or "browse" (search + filters)
  query: "",
  store: "All stores",
  category: "All categories",
  minDiscount: 0,
  sort: "plan",
};

function fillSelect(el, values) {
  el.innerHTML = values.map((v) => `<option>${v}</option>`).join("");
}

function render() {
  if (state.mode === "plan") {
    const plan = buildPlan(state.budget);
    renderDashboard(plan, $("dashboard"));
    renderPlan(plan, $("results"));
  } else {
    $("dashboard").innerHTML = `<p class="dash-mission">Browsing all ${DEALS.length} checked deals — switch back to Mission to build a budget plan.</p>`;
    const list = applyFilters(state);
    renderFiltered(list, $("results"), "");
    const count = $("count");
    if (count) count.textContent = `${list.length} of ${DEALS.length} deals`;
  }
}

function setMode(mode) {
  state.mode = mode;
  $("tab-plan").classList.toggle("active", mode === "plan");
  $("tab-browse").classList.toggle("active", mode === "browse");
  $("filters").hidden = mode !== "browse";
  $("budget-row").hidden = mode !== "plan";
  render();
}

function init() {
  // Shareable mission links: ?view=browse, ?budget=1000 — so a plan can
  // be opened (and screenshotted) in exactly the state it was shared.
  const params = new URLSearchParams(location.search);
  const sharedBudget = Number(params.get("budget"));
  if (MISSIONS.some((m) => m.budget === sharedBudget)) state.budget = sharedBudget;
  const budgetRow = $("budget-row");
  MISSIONS.forEach((m) => {
    const b = document.createElement("button");
    b.className = "budget-btn" + (m.budget === state.budget ? " active" : "");
    b.textContent = m.label;
    b.setAttribute("aria-pressed", String(m.budget === state.budget));
    b.addEventListener("click", () => {
      state.budget = m.budget;
      budgetRow.querySelectorAll(".budget-btn").forEach((x) => {
        x.classList.remove("active");
        x.setAttribute("aria-pressed", "false");
      });
      b.classList.add("active");
      b.setAttribute("aria-pressed", "true");
      render();
    });
    budgetRow.appendChild(b);
  });

  fillSelect($("store"), ["All stores", ...new Set(DEALS.map((d) => d.store))]);
  fillSelect($("category"), ["All categories", ...new Set(DEALS.map((d) => d.category))]);

  $("tab-plan").addEventListener("click", () => setMode("plan"));
  $("tab-browse").addEventListener("click", () => setMode("browse"));
  $("search").addEventListener("input", (e) => { state.query = e.target.value; render(); });
  $("store").addEventListener("change", (e) => { state.store = e.target.value; render(); });
  $("category").addEventListener("change", (e) => { state.category = e.target.value; render(); });
  $("discount").addEventListener("change", (e) => { state.minDiscount = Number(e.target.value); render(); });
  $("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });

  $("results").addEventListener("click", (e) => {
    const btn = e.target.closest(".brief-btn");
    if (!btn) return;
    const panel = document.getElementById("brief-" + btn.dataset.brief);
    const open = panel.hidden;
    panel.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Hide briefing" : "Mission briefing";
  });

  if (params.get("view") === "browse") setMode("browse");
  else render();
}

document.addEventListener("DOMContentLoaded", init);
