// Hearth — one render function per view. Each view reads only the helpers in
// data.js, so every page shows the same figures for the same month.
import {
  CATEGORIES, MONTH, state, money, totalIncome, totalSpent, spentByCategory,
  totalBudget, categoryLabel, categoryColor, unpaidBills, nextBill, fmtDate,
  LAST_MONTH,
} from './data.js';
import { barChart, donutChart, escapeHtml } from './charts.js';

function progressBar(spent, budget) {
  const pct = budget > 0 ? Math.min(100, (spent / budget) * 100) : 0;
  const over = spent > budget;
  return `<div class="bar" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100">
    <div class="bar-fill ${over ? 'over' : ''}" style="width:${pct}%"></div>
  </div>`;
}

function txRow(t) {
  const sign = t.kind === 'income' ? '+' : '−';
  return `<tr>
    <td>${fmtDate(t.date)}</td>
    <td>${escapeHtml(t.desc)}</td>
    <td><span class="chip" style="--chip:${categoryColor(t.cat)}">${categoryLabel(t.cat)}</span></td>
    <td class="num ${t.kind}">${sign}${money(t.amount)}</td>
    <td><button class="btn tiny danger" data-action="delete-tx" data-id="${t.id}" aria-label="Delete ${escapeHtml(t.desc)}">Delete</button></td>
  </tr>`;
}

export function renderDashboard() {
  const income = totalIncome();
  const spent = totalSpent();
  const saved = 1500; // moved to goals this month: $800 emergency + $400 Japan + $300 car
  const left = income - spent - saved;
  const byCat = spentByCategory();
  const rows = CATEGORIES.map((c) => ({ label: c.label, value: byCat[c.id], color: c.color }))
    .sort((a, b) => b.value - a.value).slice(0, 6);
  const upcoming = unpaidBills().slice().sort((a, b) => a.due.localeCompare(b.due)).slice(0, 3);
  const recent = state.transactions.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  const bill = nextBill();
  return `
  <section class="hero">
    <div>
      <p class="eyebrow">${MONTH} · Maya &amp; Tom Alvarez</p>
      <h1>Good evening, Alvarez household.</h1>
      <p class="lede">You have <strong>${money(left)}</strong> left to budget this month, and the next bill
      ${bill ? `is <strong>${escapeHtml(bill.name)}</strong> — ${money(bill.amount)} due ${fmtDate(bill.due)}` : 'is paid up'}.</p>
    </div>
    <div class="hero-card">
      <span class="hero-label">Savings rate</span>
      <strong class="hero-big">${Math.round((saved / income) * 100)}%</strong>
      <span class="hero-sub">${money(saved)} moved to goals in November</span>
    </div>
  </section>

  <section class="stats" aria-label="Month summary">
    <div class="stat"><span>Income</span><strong class="income">${money(income)}</strong><small>4 paydays · on track</small></div>
    <div class="stat"><span>Spent</span><strong>${money(spent)}</strong><small>${Math.round((spent / totalBudget()) * 100)}% of ${money(totalBudget())} budgeted</small></div>
    <div class="stat"><span>Saved to goals</span><strong class="income">${money(saved)}</strong><small>Emergency · Japan · Car</small></div>
    <div class="stat"><span>Left to budget</span><strong>${money(left)}</strong><small>Unassigned, safe to spend</small></div>
  </section>

  <section class="grid-2">
    <div class="card">
      <div class="card-head"><h2>Where the money went</h2><a class="link" href="#/reports">Full report →</a></div>
      ${barChart(rows)}
    </div>
    <div class="card">
      <div class="card-head"><h2>Budgets to watch</h2><a class="link" href="#/budgets">All budgets →</a></div>
      ${CATEGORIES.map((c) => {
        const s = byCat[c.id];
        const b = state.budgets[c.id];
        return `<div class="budget-row">
          <div class="budget-top"><span>${c.label}</span><span><strong>${money(s)}</strong> of ${money(b)}</span></div>
          ${progressBar(s, b)}
        </div>`;
      }).slice(0, 5).join('')}
      <p class="note">Transport is over its usual pace — the $420 brake repair landed on Nov 17. <a class="link" href="#/transactions">See it →</a></p>
    </div>
  </section>

  <section class="grid-2">
    <div class="card">
      <div class="card-head"><h2>Upcoming bills</h2><a class="link" href="#/bills">All bills →</a></div>
      ${upcoming.length ? `<ul class="bill-list">${upcoming.map((b) => `
        <li><span><strong>${escapeHtml(b.name)}</strong><small>Due ${fmtDate(b.due)} · ${b.recurring}</small></span>
        <span class="num">${money(b.amount)}</span></li>`).join('')}</ul>`
        : '<p class="note">All bills are paid. Nothing due before December.</p>'}
    </div>
    <div class="card">
      <div class="card-head"><h2>Recent activity</h2><a class="link" href="#/transactions">All transactions →</a></div>
      <table class="tx"><tbody>${recent.map(txRow).join('')}</tbody></table>
    </div>
  </section>`;
}

export function renderTransactions(filter = {}) {
  const q = (filter.q ?? '').toLowerCase();
  const cat = filter.cat ?? 'all';
  const kind = filter.kind ?? 'all';
  let list = state.transactions.slice().sort((a, b) => b.date.localeCompare(a.date));
  if (cat !== 'all') list = list.filter((t) => t.cat === cat || (cat === 'income' && t.kind === 'income'));
  if (kind !== 'all') list = list.filter((t) => t.kind === kind);
  if (q) list = list.filter((t) => t.desc.toLowerCase().includes(q));
  const shownSpent = list.filter((t) => t.kind === 'expense').reduce((s, t) => s + t.amount, 0);
  const shownIncome = list.filter((t) => t.kind === 'income').reduce((s, t) => s + t.amount, 0);
  return `
  <section class="page-head">
    <div><p class="eyebrow">${MONTH}</p><h1>Transactions</h1>
    <p class="lede">${list.length} shown · ${money(shownIncome)} in · ${money(shownSpent)} out.</p></div>
  </section>

  <section class="card">
    <form id="add-tx" class="form-grid" autocomplete="off">
      <label>Date <input type="date" name="date" value="2026-11-29" required></label>
      <label>Description <input type="text" name="desc" placeholder="e.g. Weekly shop — Aldi" required maxlength="80"></label>
      <label>Category <select name="cat">${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}</select></label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <label>Type <select name="kind"><option value="expense">Expense</option><option value="income">Income</option></select></label>
      <button class="btn primary" type="submit">Add transaction</button>
    </form>
    <p class="note" id="add-tx-msg" role="status"></p>
  </section>

  <section class="card">
    <div class="filters">
      <input type="search" id="tx-search" placeholder="Search transactions…" value="${escapeHtml(filter.q ?? '')}" aria-label="Search transactions">
      <select id="tx-cat" aria-label="Filter by category">
        <option value="all">All categories</option>
        ${CATEGORIES.map((c) => `<option value="${c.id}" ${cat === c.id ? 'selected' : ''}>${c.label}</option>`).join('')}
        <option value="income" ${cat === 'income' ? 'selected' : ''}>Income</option>
      </select>
      <select id="tx-kind" aria-label="Filter by type">
        <option value="all" ${kind === 'all' ? 'selected' : ''}>Income &amp; expenses</option>
        <option value="expense" ${kind === 'expense' ? 'selected' : ''}>Expenses only</option>
        <option value="income" ${kind === 'income' ? 'selected' : ''}>Income only</option>
      </select>
    </div>
    <table class="tx">
      <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${list.length ? list.map(txRow).join('') : '<tr><td colspan="5" class="empty">No transactions match. Try clearing the search or filters.</td></tr>'}</tbody>
    </table>
  </section>`;
}

export function renderBudgets() {
  const byCat = spentByCategory();
  const totalB = totalBudget();
  const totalS = totalSpent();
  return `
  <section class="page-head">
    <div><p class="eyebrow">${MONTH}</p><h1>Budgets</h1>
    <p class="lede">${money(totalS)} spent of ${money(totalB)} budgeted · ${Math.round((totalS / totalB) * 100)}% used, with 1 day left in the month.</p></div>
  </section>
  <section class="budget-grid">
    ${CATEGORIES.map((c) => {
      const s = byCat[c.id];
      const b = state.budgets[c.id];
      const left = b - s;
      const status = left < 0 ? `<span class="tag over">Over by ${money(-left)}</span>`
        : left < b * 0.15 ? `<span class="tag warn">Only ${money(left)} left</span>`
        : `<span class="tag ok">${money(left)} left</span>`;
      return `<article class="card budget-card">
        <div class="card-head"><h2>${c.label}</h2>${status}</div>
        <p class="big-num">${money(s)} <small>of ${money(b)}</small></p>
        ${progressBar(s, b)}
        <form class="budget-edit" data-cat="${c.id}">
          <label>Monthly limit ($) <input type="number" name="limit" min="0" step="5" value="${b}" required></label>
          <button class="btn" type="submit">Update limit</button>
        </form>
      </article>`;
    }).join('')}
  </section>
  <p class="note">Limits are yours to change — updating one re-computes the dashboard, the progress bars and the report instantly.</p>`;
}

export function renderBills() {
  const unpaid = unpaidBills();
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const paidTotal = state.bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  const sorted = state.bills.slice().sort((a, b) => a.due.localeCompare(b.due));
  return `
  <section class="page-head">
    <div><p class="eyebrow">${MONTH}</p><h1>Bills &amp; reminders</h1>
    <p class="lede">${unpaid.length} unpaid · ${money(unpaidTotal)} still due · ${money(paidTotal)} paid this month.</p></div>
  </section>
  <section class="card">
    <table class="tx">
      <thead><tr><th>Due</th><th>Bill</th><th>Repeats</th><th class="num">Amount</th><th>Status</th><th></th></tr></thead>
      <tbody>${sorted.map((b) => `<tr class="${b.paid ? 'paid' : 'due'}">
        <td>${fmtDate(b.due)}</td>
        <td><strong>${escapeHtml(b.name)}</strong></td>
        <td>${b.recurring}</td>
        <td class="num">${money(b.amount)}</td>
        <td>${b.paid ? '<span class="tag ok">Paid</span>' : '<span class="tag warn">Due</span>'}</td>
        <td>${b.paid
          ? `<button class="btn tiny" data-action="unpay-bill" data-id="${b.id}">Mark unpaid</button>`
          : `<button class="btn tiny primary" data-action="pay-bill" data-id="${b.id}">Mark paid</button>`}</td>
      </tr>`).join('')}</tbody>
    </table>
    <p class="note">Marking a bill paid updates the totals above and the dashboard's "next bill" line right away. Nothing here is a reminder you cannot act on.</p>
  </section>`;
}

export function renderGoals() {
  return `
  <section class="page-head">
    <div><p class="eyebrow">Saving on purpose</p><h1>Savings goals</h1>
    <p class="lede">${money(state.goals.reduce((s, g) => s + g.saved, 0))} saved across ${state.goals.length} goals. Add money with one tap — it comes out of this month's leftover.</p></div>
  </section>
  <section class="budget-grid">
    ${state.goals.map((g) => {
      const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
      return `<article class="card goal-card">
        <div class="card-head"><h2>${escapeHtml(g.name)}</h2><span class="tag ok">${pct}%</span></div>
        <p class="big-num">${money(g.saved)} <small>of ${money(g.target)}</small></p>
        ${progressBar(g.saved, g.target)}
        <p class="note">${escapeHtml(g.note)} · ${money(g.target - g.saved)} to go.</p>
        <div class="goal-actions">
          <button class="btn" data-action="add-goal" data-id="${g.id}" data-amount="50">+ $50</button>
          <button class="btn" data-action="add-goal" data-id="${g.id}" data-amount="100">+ $100</button>
          <button class="btn" data-action="add-goal" data-id="${g.id}" data-amount="250">+ $250</button>
        </div>
      </article>`;
    }).join('')}
  </section>
  <section class="card">
    <h2>Start a new goal</h2>
    <form id="add-goal" class="form-grid" autocomplete="off">
      <label>Goal name <input type="text" name="name" placeholder="e.g. New sofa" required maxlength="60"></label>
      <label>Target amount ($) <input type="number" name="target" min="1" step="1" placeholder="1000" required></label>
      <label>Saved so far ($) <input type="number" name="saved" min="0" step="1" value="0" required></label>
      <label>Why this goal? <input type="text" name="note" placeholder="e.g. Replace the broken one" maxlength="80"></label>
      <button class="btn primary" type="submit">Add goal</button>
    </form>
    <p class="note" id="add-goal-msg" role="status"></p>
  </section>`;
}

export function renderReports() {
  const byCat = spentByCategory();
  const spent = totalSpent();
  const income = totalIncome();
  const rows = CATEGORIES.map((c) => ({
    label: c.label, value: byCat[c.id], color: c.color,
    last: LAST_MONTH.byCategory[c.id],
  })).sort((a, b) => b.value - a.value);
  const top = state.transactions.filter((t) => t.kind === 'expense')
    .slice().sort((a, b) => b.amount - a.amount).slice(0, 5);
  const delta = spent - LAST_MONTH.spent;
  return `
  <section class="page-head">
    <div><p class="eyebrow">November vs October 2026</p><h1>Monthly report</h1>
    <p class="lede">You spent ${money(Math.abs(delta))} ${delta >= 0 ? 'more' : 'less'} than October (${money(LAST_MONTH.spent)}).
    Income is up ${money(income - LAST_MONTH.income)} on last month.</p></div>
  </section>

  <section class="grid-2">
    <div class="card">
      <div class="card-head"><h2>Share of spending</h2><span class="tag ok">Nov 2026</span></div>
      <div class="donut-wrap">
        ${donutChart(rows.filter((r) => r.value > 0).slice(0, 7))}
        <ul class="legend">${rows.slice(0, 7).map((r) => `<li><i style="background:${r.color}"></i>${r.label} — ${money(r.value)} (${Math.round((r.value / spent) * 100)}%)</li>`).join('')}</ul>
      </div>
    </div>
    <div class="card">
      <div class="card-head"><h2>Biggest single expenses</h2><span class="tag">Top 5</span></div>
      <table class="tx"><tbody>${top.map((t) => `<tr>
        <td>${fmtDate(t.date)}</td><td>${escapeHtml(t.desc)}</td>
        <td class="num">${money(t.amount)}</td></tr>`).join('')}</tbody></table>
      <p class="note">The $420 brake repair is the month's biggest single cost — without it, transport would be the cheapest category after personal.</p>
    </div>
  </section>

  <section class="card">
    <h2>Category change vs October</h2>
    <table class="tx">
      <thead><tr><th>Category</th><th class="num">October</th><th class="num">November</th><th class="num">Change</th><th></th></tr></thead>
      <tbody>${rows.map((r) => {
        const d = r.value - r.last;
        const cls = d > 0 ? 'expense' : 'income';
        const sign = d > 0 ? '+' : '−';
        return `<tr><td>${r.label}</td><td class="num">${money(r.last)}</td><td class="num">${money(r.value)}</td>
          <td class="num ${cls}">${sign}${money(Math.abs(d))}</td>
          <td>${d > 50 ? '<span class="tag warn">Watch</span>' : d < -50 ? '<span class="tag ok">Improved</span>' : '<span class="tag">Steady</span>'}</td></tr>`;
      }).join('')}</tbody>
    </table>
    <p class="note">Transport jumped because of the one-off repair; groceries and dining are both down on October. Savings rate: ${Math.round((1500 / income) * 100)}% of income went to goals.</p>
  </section>`;
}
